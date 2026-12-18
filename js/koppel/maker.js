/*
  maker.js — Kaartenmaker (onderdeel van Kaarten beheren, alleen na de code)
  ------------------------------------------------------------
  Wout en Davinia vullen zelf lijstjes in: handelingen (per niveau, en per
  persoon die het doet) en spullen. De app zet die in sjablonen, samen met de
  standjes, plekken en tijden die er al zijn. Eerst een voorbeeld van 10
  kaarten: wegvegen wat je niet wilt, de rest in één keer toevoegen.

  Database (versleuteld, zie kaarten.js):
    koppel/lijstjes/{id}  = { s: 'handeling', n: niveau, w: 'W' | 'D', t } of { s: 'spullen', t }
    koppel/sjablonen/{id} = { t }
  Een kaart met een handeling is altijd alleen voor degene bij wie hij in het
  lijstje staat. Er staan hier bewust geen handelingen in, alleen lege plekken.
*/
(function () {
  'use strict';

  const { NIVEAUS, WIE, el, knop, netjes, tijdTekst, aantal, pillen, deel, invoegknoppen, veeg, gelijk } = KaartKit;
  const PLEKKEN = ['handeling', 'standje', 'tijd', 'plek', 'spullen'];   // de lege plekken in een sjabloon
  const HOEVEEL = 10;
  const MAX_KAART = 300;

  const SJABLONEN = [
    '{A}: [handeling] bij {B}, [tijd] lang.',
    '{A}: [handeling] bij {B}, [plek].',
    '{A}: [handeling] bij {B}, [plek], [tijd] lang.',
    '{A}: [handeling] bij {B} met [spullen].',
    '{A}: [handeling] bij {B} met [spullen], [tijd] lang.',
    '{A}: [handeling] bij {B} met [spullen], [plek].',
    '{A}: [handeling] bij {B}, zo langzaam mogelijk.',
    '{A}: [handeling] bij {B}, zonder iets te zeggen.',
    '{A}: [handeling] bij {B}, terwijl {B} de ogen dicht heeft.',
    '{A}: [handeling] bij {B}, met muziek aan, [tijd] lang.',
    '{A}: [handeling] bij {B}. {B} zegt wanneer je stopt.',
    '{A}: [handeling] bij {B}. {B} zegt wat er anders moet.',
    '{A}: eerst [handeling] bij {B}, daarna [handeling].',
    '{A}: eerst [handeling] bij {B}, [tijd] lang. Daarna [handeling].',
    '{A}: [handeling], [handeling] en [handeling] bij {B}, achter elkaar.',
    '{A}: kies zelf: [handeling] of [handeling] bij {B}.',
    '{A}: {B} kiest wat je doet: [handeling] of [handeling].',
    '{A}: gooi een dobbelsteen. Zoveel minuten [handeling] bij {B}.',
    '{A}: eerst [handeling] bij {B}, daarna [standje].',
    '{A}: [standje] met {B}, [tijd] lang.',
    '{A}: [standje] met {B}, [plek].',
    '{A}: [standje] met {B}, en {B} bepaalt het tempo.',
    '{A}: [standje] met {B}, en jij bepaalt het tempo.',
    '{A}: {B} kiest: [standje] of [standje].',
  ];

  const lijstjes = Kaarten.kluisLijst('lijstjes', (o) => typeof o.t === 'string' && (o.s === 'spullen' || (o.s === 'handeling' && (o.w === 'W' || o.w === 'D') && Number.isInteger(o.n))));
  const sjablonen = Kaarten.kluisLijst('sjablonen', (o) => typeof o.t === 'string');
  let bij = null;   // hertekenen als er een lijstje verandert (hier of op de andere telefoon)
  [lijstjes, sjablonen].forEach((l) => l.bijWijziging(() => { if (bij) bij(); }));

  let keuze = { spel: 'dow', niveau: 1, wie: null };

  /* ---------- kaarten maken ---------- */
  const uit = (lijst) => Object.entries(lijst.regels()).map(([id, o]) => Object.assign({ id }, o));
  const handelingen = (n, w) => uit(lijstjes).filter((x) => x.s === 'handeling' && x.n === n && x.w === w);
  const spullen = () => uit(lijstjes).filter((x) => x.s === 'spullen');
  const soorten = (t) => (t.match(/\[[^\]]*\]/g) || []).map((x) => x.slice(1, -1));
  const alleSjablonen = () => [...SJABLONEN, ...uit(sjablonen).map((x) => x.t)];
  // Het rad kiest zelf al een plek en een tijd, en plakt die achter de zin
  const pastBij = (spel, t) => spel !== 'rad' || (!/\[(plek|tijd)\]/.test(t) && !/[.!?]\s/.test(t));
  const groep = (k) => (k.spel === 'rad' ? `rad-${k.niveau}` : `dow-d-${k.niveau}`);

  function voorraad(niveau, w) {
    const rad = (Kluis.inhoud() || {}).rad || {};
    const klein = (t) => t[0].toLowerCase() + t.slice(1);
    const namen = (Kaarten.lijst('standjes') || []).map((k) => k.r.n);
    // De checklist met plekken doet mee vanaf Hard, net als buiten bij Het Rad
    const checklist = niveau > 1 ? Kaarten.groepen().filter((g) => g.startsWith('plekken-')).flatMap((g) => Kaarten.lijst(g)).map((k) => k.r) : [];
    return {
      handeling: handelingen(niveau, w).map((x) => x.t),
      spullen: spullen().map((x) => x.t),
      standje: niveau > 0 ? namen.map(klein) : [],
      plek: (rad.plekken || []).filter((p) => p.n <= Math.max(1, niveau)).map((p) => p.l).concat(checklist.map(klein)),
      tijd: rad.tijden || [],
    };
  }
  const seconden = (t) => {
    const m = /^(\d+) (seconden|minuut|minuten)$/.exec(t);
    return m ? Number(m[1]) * (m[2] === 'seconden' ? 1 : 60) : 0;
  };
  const kies = (l) => l[Math.floor(Math.random() * l.length)];

  // Eén sjabloon invullen: dezelfde lege plek twee keer = twee verschillende dingen
  function vul(sjabloon, v) {
    const gehad = new Set();
    let tijd = 0;
    const pak = (soort) => {
      const x = kies(v[soort].filter((t) => !gehad.has(soort + t)));
      gehad.add(soort + x);
      return x;
    };
    let t = sjabloon.replace(/\[tijd\]( lang)?/g, (_, lang) => {
      const x = pak('tijd');
      tijd = tijd || seconden(x);
      return x + (lang && /^\d/.test(x) ? lang : '');   // niet "tot … lang"
    });
    t = t.replace(/\[(handeling|standje|plek|spullen)\]/g, (_, soort) => pak(soort));
    return { tekst: netjes(t), tijd };
  }
  const kan = (t, v) => PLEKKEN.every((p) => soorten(t).filter((x) => x === p).length <= v[p].length);

  // Tot 10 nieuwe kaarten die er nog niet zijn
  function maak(k, nietDeze = []) {
    const personen = k.wie ? [k.wie] : ['W', 'D'];
    const v = { W: voorraad(k.niveau, 'W'), D: voorraad(k.niveau, 'D') };
    const opties = alleSjablonen().filter((t) => pastBij(k.spel, t))
      .flatMap((t) => personen.filter((w) => kan(t, v[w])).map((w) => ({ t, w })));
    const sjabs = [...new Set(opties.map((o) => o.t))];
    const g = groep(k);
    const al = (Kaarten.lijst(g) || []).map((x) => x.r).concat(nietDeze);
    const kaarten = [];
    for (let i = 0; sjabs.length && i < 400 && kaarten.length < HOEVEEL; i++) {
      const t = kies(sjabs);
      const { w } = kies(opties.filter((o) => o.t === t));
      const { tekst, tijd } = vul(t, v[w]);
      // Zonder handeling mag hij voor ons allebei, tenzij je één persoon koos
      const r = Kaarten.maak({ wie: soorten(t).includes('handeling') ? w : k.wie, tijd, tekst });
      if (r.length > MAX_KAART || al.some((x) => gelijk(x, r))) continue;
      al.push(r);
      kaarten.push({ g, r });
    }
    return kaarten;
  }

  /* ---------- schermen ---------- */
  Koppel.maker = function ({ ctx, nieuwScherm, terug, fout }) {
    lijstjes.begin();
    sjablonen.begin();
    const weg = () => { bij = null; terug(); window.scrollTo(0, 0); };
    const scherm = (titel) => { bij = null; const s = nieuwScherm(titel); window.scrollTo(0, 0); return s; };
    // Alleen hertekenen zolang dit scherm er nog staat
    const volg = (s, teken) => { bij = () => { if (s.isConnected) teken(); else bij = null; }; teken(); };

    function start() {
      const s = scherm('Kaartenmaker');
      const vak = el('div', 'kb-form');
      const rijen = el('div', 'kb-lijst');
      s.append(vak, rijen, knop('uno-wissel kb-midden', 'Terug naar de lijst', weg));
      volg(s, () => {
        const zet = (x) => { Object.assign(keuze, x); bij(); };
        vak.textContent = '';
        deel(vak, 'Voor welk spel', pillen([['dow', 'Doen of waarheid'], ['rad', 'Het Rad']], keuze.spel, (v) => zet({ spel: v, niveau: v === 'rad' ? Math.max(1, keuze.niveau) : keuze.niveau })));
        deel(vak, 'Niveau', pillen(NIVEAUS.map((n, i) => [i, n]).slice(keuze.spel === 'rad' ? 1 : 0), keuze.niveau, (v) => zet({ niveau: v })));
        deel(vak, 'Wie doet het', pillen(WIE, keuze.wie, (v) => zet({ wie: v })));
        const mist = (keuze.wie ? [keuze.wie] : ['W', 'D']).filter((w) => !handelingen(keuze.niveau, w).length);
        if (lijstjes.geladen() && mist.length) {
          vak.append(el('p', 'kb-voorbeeld', `Nog geen handelingen bij ${NIVEAUS[keuze.niveau]} voor ${mist.map((w) => (w === 'W' ? 'Wout' : 'Davinia')).join(' en ')}. Vul ze hieronder in, dan heb je meer keus.`));
        }
        vak.append(knop('knop', 'Maak kaarten', () => voorbeeld()));

        rijen.textContent = '';
        const rij = (titel, sub, actie) => {
          const b = knop('kb-kaart kb-rij', null, actie);
          b.append(el('span', 'kb-tekst', titel), el('span', 'kb-waar', sub));
          rijen.append(b);
        };
        const tel = (n) => (n === 1 ? '1 ding' : `${n} dingen`);
        rij('Wat Wout bij Davinia doet', `${NIVEAUS[keuze.niveau]}: ${tel(handelingen(keuze.niveau, 'W').length)}`, () => lijstje('handeling', 'W'));
        rij('Wat Davinia bij Wout doet', `${NIVEAUS[keuze.niveau]}: ${tel(handelingen(keuze.niveau, 'D').length)}`, () => lijstje('handeling', 'D'));
        rij('Spullen', tel(spullen().length), () => lijstje('spullen'));
        const eigen = uit(sjablonen).length;
        rij('Sjablonen', `${SJABLONEN.length} vaste, ${eigen} van onszelf`, toonSjablonen);
      });
    }

    /* ---------- een lijstje invullen ---------- */
    // Regels met een kruisje: eerst "Weg?", dan pas weg
    function regel(houder, tekst, opWeg) {
      const r = el('div', 'kb-kaart kb-regel');
      r.append(el('span', 'kb-tekst', tekst));
      if (opWeg) {
        const x = knop('pk-weg', '×', async () => {
          if (!x.classList.contains('zeker')) { x.classList.add('zeker'); x.textContent = 'Weg?'; return; }
          x.disabled = true;
          try { await opWeg(); } catch (e) { fout(e); x.disabled = false; }
        });
        x.setAttribute('aria-label', 'Weghalen');
        r.append(x);
      }
      houder.append(r);
    }

    function lijstje(soort, w) {
      const s = scherm(soort === 'spullen' ? 'Spullen' : w === 'W' ? 'Wat Wout bij Davinia doet' : 'Wat Davinia bij Wout doet');
      const items = () => (soort === 'spullen' ? spullen() : handelingen(keuze.niveau, w));
      const form = el('form', 'kb-form');
      const niveauVak = el('div');
      if (soort === 'handeling') form.append(niveauVak);
      const t = el('textarea', 'kb-tekstvak');
      t.rows = 4;
      t.setAttribute('aria-label', 'Nieuw');
      deel(form, 'Eén per regel', t);
      form.append(el('p', 'kb-voorbeeld', soort === 'spullen'
        ? 'Zo dat het past in: “met …”. Bijvoorbeeld: een veertje.'
        : `Zo dat het past in: “${w === 'W' ? 'Wout: … bij Davinia' : 'Davinia: … bij Wout'}”. Bijvoorbeeld: voeten masseren.`));
      const ok = knop('knop', 'Toevoegen', () => {});
      ok.type = 'submit';
      form.append(ok);
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const al = new Set(items().map((x) => x.t.toLowerCase()));
        const nieuw = [];
        t.value.split('\n').forEach((r) => {
          const x = netjes(r.replace(/^\s*(?:[-*•–]|\d+[.)])\s+/, '')).replace(/[.,;]+$/, '').slice(0, 120);
          if (!x || al.has(x.toLowerCase())) return;
          al.add(x.toLowerCase());
          nieuw.push(soort === 'spullen' ? { s: soort, t: x } : { s: soort, n: keuze.niveau, w, t: x });
        });
        if (!nieuw.length) { ctx.api.toast(t.value.trim() ? 'Die staat er al 😁' : 'Er mist nog tekst 😁'); return; }
        ok.disabled = true;
        try { await lijstjes.voegVeel(nieuw); t.value = ''; ctx.api.toast('Toegevoegd 👍'); } catch (err) { fout(err); }
        ok.disabled = false;
      });
      const vak = el('div', 'kb-lijst');
      s.append(form, vak, knop('uno-wissel kb-midden', 'Terug', start));
      volg(s, () => {
        if (soort === 'handeling') {
          niveauVak.textContent = '';
          deel(niveauVak, 'Niveau', pillen(NIVEAUS.map((n, i) => [i, n]), keuze.niveau, (v) => { keuze.niveau = v; bij(); }));
        }
        vak.textContent = '';
        items().forEach((x) => regel(vak, x.t, () => lijstjes.weg(x.id)));
      });
    }

    /* ---------- sjablonen ---------- */
    function toonSjablonen() {
      const s = scherm('Sjablonen');
      const form = el('form', 'kb-form');
      const t = el('textarea', 'kb-tekstvak');
      t.rows = 3;
      t.maxLength = 200;
      t.setAttribute('aria-label', 'Nieuw sjabloon');
      deel(form, 'Nieuw sjabloon', t);
      form.append(invoegknoppen([['{A}', '{A} · aan de beurt'], ['{B}', '{B} · de ander'], ...PLEKKEN.map((p) => [`[${p}]`, `[${p}]`])], () => t));
      const ok = knop('knop', 'Toevoegen', () => {});
      ok.type = 'submit';
      form.append(ok);
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const x = netjes(t.value);
        const p = soorten(x);
        const vreemd = p.find((y) => !PLEKKEN.includes(y));
        if (vreemd !== undefined) { ctx.api.toast(`[${vreemd}] ken ik niet. Gebruik de knopjes 😁`); return; }
        if (!p.length) { ctx.api.toast('Er moet minstens één lege plek in, zoals [handeling] 😁'); return; }
        if (alleSjablonen().some((y) => y.toLowerCase() === x.toLowerCase())) { ctx.api.toast('Die is er al 😁'); return; }
        ok.disabled = true;
        try { await sjablonen.zet(null, { t: x }); t.value = ''; ctx.api.toast('Toegevoegd 👍'); } catch (err) { fout(err); }
        ok.disabled = false;
      });
      const vak = el('div', 'kb-lijst');
      s.append(form, vak, knop('uno-wissel kb-midden', 'Terug', start));
      volg(s, () => {
        vak.textContent = '';
        const eigen = uit(sjablonen);
        if (eigen.length) vak.append(el('p', 'kb-aantal', 'Van onszelf'));
        eigen.forEach((x) => regel(vak, x.t, () => sjablonen.weg(x.id)));
        vak.append(el('p', 'kb-aantal', 'Vaste sjablonen'));
        SJABLONEN.forEach((x) => regel(vak, x));
      });
    }

    /* ---------- voorbeeld van 10 kaarten ---------- */
    function voorbeeld(vorige = []) {
      const kaarten = maak(keuze, vorige);
      if (!kaarten.length) { ctx.api.toast('Daar kan ik nog niks van maken. Vul eerst de lijstjes in 😁'); return; }
      const s = scherm('Voorbeeld');
      const tel = el('p', 'kb-aantal');
      const vak = el('div', 'kb-lijst kb-voorbeelden');
      const ok = knop('knop', '', async () => {
        if (!kaarten.length) return;
        ok.disabled = true;
        try { await Kaarten.voegVeel(kaarten); } catch (e) { fout(e); ok.disabled = false; return; }
        ctx.api.toast(`${aantal(kaarten.length)} toegevoegd 👍`);
        if (s.isConnected) start();
      });
      const telBij = () => {
        tel.textContent = kaarten.length ? `${aantal(kaarten.length)}. Veeg weg wat je niet wilt.` : 'Alles weggeveegd';
        ok.textContent = `${aantal(kaarten.length)} toevoegen`;
        ok.hidden = !kaarten.length;
      };
      const getoond = kaarten.map((k) => k.r);
      kaarten.slice().forEach((k) => {
        const { wie, tijd, tekst } = Kaarten.lees(k.r);
        const r = el('div', 'kb-kaart kb-regel');
        const binnen = el('div', 'kb-binnen');
        binnen.append(
          el('span', 'kb-tekst', Kaarten.metNamen(tekst, wie === 'D' ? 'davinia' : 'wout')),
          el('span', 'kb-waar', [wie ? `alleen ${wie === 'W' ? 'Wout' : 'Davinia'}` : 'voor allebei', tijd ? tijdTekst(tijd) : ''].filter(Boolean).join(' · ')),
        );
        const gooi = veeg(r, () => {
          if (ok.disabled) return;
          r.remove();
          kaarten.splice(kaarten.indexOf(k), 1);
          telBij();
        });
        const x = knop('pk-weg', '×', () => { if (!ok.disabled) gooi('links'); });
        x.setAttribute('aria-label', 'Niet toevoegen');
        r.append(binnen, x);
        vak.append(r);
      });
      telBij();
      s.append(tel, vak, ok, knop('knop zacht', '10 andere', () => voorbeeld(vorige.concat(getoond).slice(-60))), knop('uno-wissel kb-midden', 'Terug', start));
    }

    start();
  };
  Koppel.maker.SJABLONEN = SJABLONEN;
})();
