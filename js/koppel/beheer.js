/*
  beheer.js — Kaarten beheren (Koppelspellen, alleen na de code)
  ------------------------------------------------------------
  Kaarten zoeken, filteren, swipen, toevoegen (één of een hele lijst),
  aanpassen en verwijderen voor alle vijf de spellen, ook de vaste kaarten.
  Alles gaat versleuteld de database in en is meteen op allebei de telefoons
  hetzelfde (zie kaarten.js). De kaartenmaker staat in maker.js.
  Welke kaarten je bij het swipen hield, onthoudt je eigen telefoon
  (alleen een kenmerk, geen tekst).
*/
(function () {
  'use strict';

  const SPELLEN = [['dow', 'Doen of waarheid'], ['rad', 'Het Rad'], ['zjl', 'Zou je liever'], ['standjes', 'Standjes'], ['plekken', 'Plekken']];
  const NIVEAUS = ['Soft', 'Hot', 'Hard', 'Extreem'];
  const WIE = [[null, 'Allebei'], ['W', 'Wout'], ['D', 'Davinia']];
  const TIJDEN = [0, 10, 15, 20, 30, 45, 60, 120, 180, 300, 600];
  const PER_KEER = 30;
  const MAX = { dow: 300, rad: 300, zjl: 250, standjes: 360, plekken: 80 };
  const GEHOUDEN = 'jubileum.koppel.gehouden';
  // De zoekwoorden van "Na te kijken" (gecodeerd, zodat ze niet zomaar leesbaar op GitHub staan)
  const NAKIJKEN = atob('dG9ldGplLHZlcndlbixoYW5kd2VyayxvcmFhbCxvcmFsZSxnZW5pZXRlbix1aXR6aWNodCxhYW5kYWNodCx6byB2ZXIsbGFnZXIgZGFuLHN0b3V0LHN0cmFmamUsaWV0cyB2aWVzLHNlbnN1ZSxkb2V0IGhldCxuZWVtdCxnYWF0IHZlcmRlcixvbmRldWdlbmQsdWl0IGRlIGhhbmQsZGUgbW9uZCxzcGVlbHRqZSxiaWxsZW4=').split(',');

  /* ---------- hulpjes (ook voor maker.js) ---------- */
  const el = (tag, klasse, tekst) => {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (tekst != null) e.textContent = tekst;
    return e;
  };
  const knop = (klasse, tekst, actie) => {
    const k = el('button', klasse, tekst);
    k.type = 'button';
    k.addEventListener('click', actie);
    return k;
  };
  const netjes = (s) => s.trim().replace(/\s+/g, ' ');
  const tijdTekst = (s) => (!s ? 'Geen timer' : s < 60 ? `${s} seconden` : s === 60 ? '1 minuut' : `${String(s / 60).replace('.', ',')} minuten`);
  const aantal = (n) => (n === 1 ? '1 kaart' : `${n} kaarten`);

  function keuzelijst(opties, waarde, opKies, label) {
    const s = el('select', 'kb-keuze');
    s.setAttribute('aria-label', label);
    opties.forEach(([v, t]) => { const o = el('option', '', t); o.value = String(v); s.append(o); });
    s.value = String(waarde);
    s.addEventListener('change', () => opKies(s.value));
    return s;
  }
  function pillen(opties, waarde, opKies) {
    const rij = el('div', 'kb-pillen');
    opties.forEach(([v, t]) => {
      const b = knop('kb-pil' + (v === waarde ? ' aan' : ''), t, () => opKies(v));
      b.setAttribute('aria-pressed', String(v === waarde));
      rij.append(b);
    });
    return rij;
  }
  function deel(form, label, ...dingen) {
    const d = el('div', 'kb-deel');
    d.append(el('span', 'kb-label', label), ...dingen);
    form.append(d);
    return d;
  }
  // Knopjes die een stukje tekst invoegen waar de cursor staat
  function invoegknoppen(stukken, vak) {
    const rij = el('div', 'kb-namen');
    stukken.forEach(([stuk, t]) => {
      const b = knop('kb-naam', t, () => {
        const v = vak();
        v.focus();
        v.setRangeText(stuk, v.selectionStart, v.selectionEnd, 'end');
        v.dispatchEvent(new Event('input'));
      });
      b.addEventListener('pointerdown', (e) => e.preventDefault());   // toetsenbord blijft open
      rij.append(b);
    });
    return rij;
  }
  // Opzij vegen: opWeg('links' | 'rechts') nadat het kaartje weg is geschoven
  function veeg(kaart, opWeg) {
    let begin = null;
    let dx = 0;
    let bezig = false;
    kaart.classList.add('kb-veeg');
    const zet = (x, soepel) => {
      kaart.style.transition = soepel ? 'transform 0.2s ease, opacity 0.2s ease' : 'none';
      kaart.style.transform = x ? `translateX(${x}px) rotate(${x / 28}deg)` : '';
      kaart.classList.toggle('naar-links', x < -30);
      kaart.classList.toggle('naar-rechts', x > 30);
    };
    function gooi(kant) {
      if (kaart.dataset.weg) return;
      kaart.dataset.weg = '1';
      zet(kant === 'links' ? -innerWidth : innerWidth, true);
      kaart.style.opacity = '0';
      setTimeout(() => opWeg(kant), 180);
    }
    kaart.addEventListener('pointerdown', (e) => {
      if (kaart.dataset.weg || e.button > 0) return;
      begin = { x: e.clientX, y: e.clientY };
      dx = 0;
      bezig = false;
    });
    kaart.addEventListener('pointermove', (e) => {
      if (!begin) return;
      dx = e.clientX - begin.x;
      if (!bezig) {
        if (Math.abs(dx) < 8) return;
        if (Math.abs(e.clientY - begin.y) > Math.abs(dx)) { begin = null; return; }
        bezig = true;
        try { kaart.setPointerCapture(e.pointerId); } catch (err) { /* niets */ }
      }
      zet(dx, false);
    });
    const los = (e) => {
      if (!begin) return;
      begin = null;
      if (bezig && e.type === 'pointerup' && Math.abs(dx) > 80) gooi(dx < 0 ? 'links' : 'rechts');
      else zet(0, true);
    };
    kaart.addEventListener('pointerup', los);
    kaart.addEventListener('pointercancel', los);
    return gooi;
  }

  /* ---------- groepen en kaarten ---------- */
  const naamVan = (spel) => SPELLEN.find(([id]) => id === spel)[1];
  const plekGroepen = () => (Kluis.inhoud() || {}).plekken || [];
  const dateSoorten = () => CONTENT.koppel.rad.soorten;
  const sleutel = (k) => `${k.g}:${k.id}`;
  const tekstVan = (k) => (typeof k.r === 'string' ? Kaarten.lees(k.r).tekst : `${k.r.n}: ${k.r.u}`);
  // Uit welke groep: { spel, niveau, soort, deel }
  function ontleed(g) {
    const [spel, a, b] = g.split('-');
    if (spel === 'dow') return { spel, soort: a, niveau: Number(b) };
    if (spel === 'rad') return { spel, niveau: Number(a), deel: b === undefined ? '0' : b };
    if (spel === 'zjl') return { spel, niveau: Number(a) };
    if (spel === 'plekken') return { spel, deel: a };
    return { spel };
  }
  function groepVan(f) {
    if (f.spel === 'dow') return `dow-${f.soort}-${f.niveau}`;
    if (f.spel === 'rad') return f.niveau ? `rad-${f.niveau}` : `rad-0-${f.deel}`;
    if (f.spel === 'zjl') return `zjl-${f.niveau}`;
    if (f.spel === 'plekken') return `plekken-${f.deel}`;
    return 'standjes';
  }
  // Is er iemand aan de beurt, en kan er dus een naam en een timer bij?
  const metBeurt = (f) => f.spel === 'dow' || (f.spel === 'rad' && f.niveau > 0);
  const wieVan = (k) => (metBeurt(ontleed(k.g)) && Kaarten.lees(k.r).wie) || 'A';
  function waar(k) {
    const o = ontleed(k.g);
    const delen = [naamVan(o.spel)];
    if (o.niveau !== undefined) delen.push(NIVEAUS[o.niveau]);
    if (o.spel === 'dow') delen.push(o.soort === 'w' ? 'Waarheid' : 'Doen');
    if (o.spel === 'rad' && !o.niveau) delen.push(o.deel === 'x' ? 'Extra regel' : dateSoorten()[o.deel].naam);
    if (o.spel === 'plekken') delen.push(plekGroepen()[o.deel].naam);
    if (metBeurt(o)) {
      const { wie, tijd } = Kaarten.lees(k.r);
      if (wie) delen.push(wie === 'W' ? 'alleen Wout' : 'alleen Davinia');
      if (tijd) delen.push(tijdTekst(tijd));
    }
    return delen.join(' · ');
  }
  // Dezelfde kaart (hoofdletters tellen niet); standjes op naam
  const gelijk = (a, b) => (typeof a === 'string' ? a : a.n).toLowerCase() === (typeof b === 'string' ? b : b.n).toLowerCase();
  // De kaart zoals hij nu is (ook als hij net is aangepast); null = weg
  function nuVan(k) {
    const x = Kaarten.zoek(k.g, k.id);
    return (x && (Kaarten.lijst(x.g) || []).find((y) => y.id === x.id)) || null;
  }

  function gehouden() {
    try { return new Set(JSON.parse(localStorage.getItem(GEHOUDEN)) || []); } catch (e) { return new Set(); }
  }
  function bewaarGehouden(s) {
    try { localStorage.setItem(GEHOUDEN, JSON.stringify([...s])); } catch (e) { /* niets */ }
  }

  // Het filter en je vorige keuze blijven staan zolang de Koppelspellen open zijn
  const LEEG = { zoek: '', spel: '', niveau: '', soort: '', wie: '', nakijken: false };
  let filter = Object.assign({}, LEEG);
  let laatst = { spel: 'dow', niveau: 1, soort: 'd', deel: '0', wie: null };
  Kluis.bijWijziging(() => { if (!Kluis.open()) filter = Object.assign({}, LEEG); });

  function gefilterd(nakijken) {
    const woord = filter.zoek.trim().toLowerCase();
    return Kaarten.groepen().filter((g) => {
      const o = ontleed(g);
      return (!filter.spel || o.spel === filter.spel)
        && (filter.niveau === '' || o.niveau === Number(filter.niveau))
        && (!filter.soort || o.soort === filter.soort);
    }).flatMap((g) => Kaarten.lijst(g)).filter((k) => {
      if (filter.wie && wieVan(k) !== filter.wie) return false;
      if (!woord && !nakijken) return true;
      const t = tekstVan(k).toLowerCase();
      return (!woord || t.includes(woord)) && (!nakijken || NAKIJKEN.some((w) => t.includes(w)));
    });
  }

  function open(ctx) {
    const { wortel } = ctx;
    let bezig = true;
    let toon = PER_KEER;
    let zeker = null;         // kaart die op "Zeker?" staat
    let opWijziging = null;   // wat het open scherm doet als er een kaart verandert
    const fout = (e) => { console.warn(e); ctx.api.toast('Dat lukte even niet. Heb je internet? 🥲'); };

    function nieuwScherm(titel, bijWijziging) {
      opWijziging = bijWijziging || null;
      wortel.textContent = '';
      const s = el('div', 'os-scherm kp-scherm kb-scherm');
      s.append(el('h3', 'sier kb-titel', titel));
      wortel.append(s);
      return s;
    }

    /* ---------- lijst met zoekveld en filters ---------- */
    function toonLijst() {
      const vak = el('div', 'kb-lijst');
      const s = nieuwScherm('Kaarten beheren', () => tekenLijst());
      const menu = el('div', 'kb-menu');
      menu.append(
        knop('knop', '+ Kaart toevoegen', () => toonForm(null)),
        knop('knop zacht', '+ Meerdere', toonMeer),
        knop('knop zacht', 'Kaartenmaker', () => Koppel.maker({ ctx, nieuwScherm, terug: toonLijst, fout })),
      );
      const invoer = el('input', 'pk-invoer kb-zoek');
      invoer.type = 'search';
      invoer.placeholder = 'Zoek op een woord';
      invoer.autocomplete = 'off';
      invoer.setAttribute('autocorrect', 'off');
      invoer.setAttribute('autocapitalize', 'off');
      invoer.setAttribute('aria-label', 'Zoek een kaart');
      invoer.value = filter.zoek;
      const zet = (x) => { Object.assign(filter, x); toon = PER_KEER; zeker = null; tekenLijst(); };
      invoer.addEventListener('input', () => zet({ zoek: invoer.value }));
      const filters = el('div', 'kb-filters');
      const nakijk = knop('kb-schakel', '', () => zet({ nakijken: !filter.nakijken }));
      const tel = el('p', 'kb-aantal');
      const swipe = knop('knop kb-swipeknop', '', () => toonSwipe());
      const wis = knop('uno-wissel kb-midden', 'Filters wissen', () => { invoer.value = ''; zet(LEEG); });
      s.append(menu, invoer, filters, nakijk, tel, swipe, wis, vak, ctx.stopKnop('Terug'));

      function tekenLijst() {
        if (!bezig) return;
        // Doen/Waarheid hoort alleen bij Doen of waarheid
        if (filter.spel && filter.spel !== 'dow') filter.soort = '';
        filters.textContent = '';
        filters.append(
          keuzelijst([['', 'Alle spellen'], ...SPELLEN], filter.spel, (v) => zet({ spel: v }), 'Filter spel'),
          keuzelijst([['', 'Alle niveaus'], ...NIVEAUS.map((n, i) => [i, n])], filter.niveau, (v) => zet({ niveau: v }), 'Filter niveau'),
        );
        if (!filter.spel || filter.spel === 'dow') {
          filters.append(keuzelijst([['', 'Beide soorten'], ['d', 'Alleen Doen'], ['w', 'Alleen Waarheid']], filter.soort, (v) => zet({ soort: v }), 'Filter soort'));
        }
        filters.append(keuzelijst([['', 'Voor wie: alles'], ['W', 'Voor Wout'], ['D', 'Voor Davinia'], ['A', 'Voor allebei']], filter.wie, (v) => zet({ wie: v }), 'Filter voor wie'));

        const alle = gefilterd(filter.nakijken);
        nakijk.textContent = `🔎 Na te kijken (${filter.nakijken ? alle.length : gefilterd(true).length})`;
        nakijk.classList.toggle('aan', filter.nakijken);
        nakijk.setAttribute('aria-pressed', String(filter.nakijken));
        tel.textContent = aantal(alle.length);
        const al = gehouden();
        const over = alle.filter((k) => !al.has(Kaarten.kenmerk(k))).length;   // wat je al hield, komt niet terug
        swipe.textContent = over ? `Swipen (nog ${over})` : 'Swipen: alles gehad ✅';
        swipe.hidden = !alle.length;
        wis.hidden = !Object.keys(LEEG).some((x) => filter[x] !== LEEG[x]);

        vak.textContent = '';
        alle.slice(0, toon).forEach((k) => {
          const r = el('div', 'kb-kaart');
          const isZeker = zeker === sleutel(k);
          const weg = knop('kb-knop' + (isZeker ? ' zeker' : ''), isZeker ? 'Zeker?' : 'Verwijderen', async () => {
            if (!isZeker) { zeker = sleutel(k); tekenLijst(); return; }
            zeker = null;
            weg.disabled = true;
            try { await Kaarten.haalWeg(k); ctx.api.toast('Verwijderd 👍'); } catch (e) { fout(e); tekenLijst(); }
          });
          const knoppen = el('div', 'kb-knoppen');
          knoppen.append(knop('kb-knop', 'Aanpassen', () => toonForm(k)), weg);
          r.append(el('p', 'kb-tekst', tekstVan(k)), el('p', 'kb-waar', waar(k)), knoppen);
          vak.append(r);
        });
        if (alle.length > toon) vak.append(knop('knop zacht', 'Meer laten zien', () => { toon += PER_KEER; tekenLijst(); }));
      }
      tekenLijst();
    }

    /* ---------- swipen ---------- */
    // stand.rij = wat nog komt (de eerste ligt boven), stand.terug = wat er ongedaan kan
    function toonSwipe(verder) {
      const stand = verder || { rij: gefilterd(filter.nakijken), terug: [], weg: 0, houd: 0 };
      if (!verder) { const al = gehouden(); stand.rij = stand.rij.filter((k) => !al.has(Kaarten.kenmerk(k))); }
      let nu = null;
      const s = nieuwScherm('Swipen', () => {
        if (!nu) return;
        const x = nuVan(nu);
        if (!x || x.r !== nu.r) teken();
      });
      const vak = el('div', 'kb-swipe');
      s.append(vak, knop('uno-wissel kb-midden', 'Terug naar de lijst', () => { toonLijst(); window.scrollTo(0, 0); }));
      window.scrollTo(0, 0);

      function kies(kant) {
        const k = nu;
        if (!k) return;
        nu = null;
        stand.rij.shift();
        if (kant === 'rechts') {
          const al = gehouden();
          const merk = Kaarten.kenmerk(k);
          al.add(merk);
          bewaarGehouden(al);
          stand.houd++;
          stand.terug.push({ k, doe: async () => { const x = gehouden(); x.delete(merk); bewaarGehouden(x); stand.houd--; } });
        } else {
          stand.weg++;
          const klus = Kaarten.haalWeg(k);
          const stap = { k, doe: async () => { await (await klus)(); stand.weg--; } };
          stand.terug.push(stap);
          klus.catch((e) => {
            // Niet gelukt: de kaart is er nog, dus deze swipe telt niet
            fout(e);
            stand.weg--;
            stand.terug = stand.terug.filter((x) => x !== stap);
            stand.rij.push(k);
            if (bezig && vak.isConnected && !nu) teken();
          });
        }
        teken();
      }
      async function ongedaan(b) {
        const stap = stand.terug.pop();
        if (!stap) return;
        b.disabled = true;
        nu = null;   // intussen niet swipen
        try {
          await stap.doe();
          // Wachten tot de kaart echt terug is
          for (let i = 0; i < 40 && !nuVan(stap.k); i++) await new Promise((r) => setTimeout(r, 50));
          stand.rij.unshift(stap.k);
        } catch (e) { fout(e); stand.terug.push(stap); }
        if (bezig && vak.isConnected) teken();
      }

      function teken() {
        // Kaarten die intussen weg zijn overslaan, aangepaste kaarten verversen
        while (stand.rij.length && !nuVan(stand.rij[0])) stand.rij.shift();
        if (stand.rij.length) stand.rij[0] = nuVan(stand.rij[0]);
        nu = stand.rij[0] || null;
        vak.textContent = '';
        const terugKnop = knop('kb-knop', '↩ Ongedaan maken', () => ongedaan(terugKnop));
        terugKnop.disabled = !stand.terug.length;
        if (!nu) {
          const klaar = el('div', 'kb-form kb-klaar');
          const al = gehouden();
          const inFilter = gefilterd(filter.nakijken).filter((k) => al.has(Kaarten.kenmerk(k)));
          klaar.append(el('p', 'kb-groot', 'Klaar ✅'), el('p', 'kb-waar', `${stand.weg} weg, ${stand.houd} gehouden`), terugKnop);
          if (inFilter.length) {
            klaar.append(knop('uno-wissel', `${aantal(inFilter.length)} die je hield opnieuw bekijken`, () => {
              const x = gehouden();
              inFilter.forEach((k) => x.delete(Kaarten.kenmerk(k)));
              bewaarGehouden(x);
              toonSwipe();
            }));
          }
          vak.append(klaar);
          return;
        }
        const kaart = el('div', 'kb-swipekaart');
        kaart.append(
          el('span', 'kb-stempel links', 'Weg'), el('span', 'kb-stempel rechts', 'Houden'),
          el('p', 'kb-groot', tekstVan(nu)), el('p', 'kb-waar', waar(nu)),
        );
        const gooi = veeg(kaart, kies);
        const knoppen = el('div', 'kb-knoppen');
        knoppen.append(knop('kb-knop', '← Weg', () => gooi('links')), knop('kb-knop', 'Houden →', () => gooi('rechts')));
        const onder = el('div', 'kb-knoppen');
        onder.append(terugKnop, knop('kb-knop', 'Aanpassen', () => { if (nu) toonForm(nu, () => toonSwipe(stand)); }));
        vak.append(el('p', 'kb-aantal', `Nog ${aantal(stand.rij.length)}`), kaart, knoppen, onder);
      }
      teken();
    }

    /* ---------- toevoegen of aanpassen ---------- */
    // De keuzes bovenaan: spel, niveau, soort, voor wie, timer. Geeft terug of er iemand aan de beurt is.
    function keuzes(form, f, zet) {
      deel(form, 'Spel', keuzelijst(SPELLEN, f.spel, (v) => zet({ spel: v, deel: '0' }), 'Spel'));
      if (['dow', 'rad', 'zjl'].includes(f.spel)) deel(form, 'Niveau', pillen(NIVEAUS.map((n, i) => [i, n]), f.niveau, (v) => zet({ niveau: v })));
      if (f.spel === 'dow') deel(form, 'Soort', pillen([['w', 'Waarheid'], ['d', 'Doen']], f.soort, (v) => zet({ soort: v })));
      if (f.spel === 'rad' && !f.niveau) {
        deel(form, 'Soort date', keuzelijst([...dateSoorten().map((x, i) => [i, x.naam]), ['x', 'Extra regel']], f.deel, (v) => zet({ deel: v }), 'Soort date'));
      }
      if (f.spel === 'plekken') deel(form, 'Groep', keuzelijst(plekGroepen().map((x, i) => [i, x.naam]), f.deel, (v) => zet({ deel: v }), 'Groep'));
      if (!metBeurt(f)) return false;
      deel(form, 'Voor wie', pillen(WIE, f.wie, (v) => zet({ wie: v })));
      const tijden = TIJDEN.includes(f.tijd) ? TIJDEN : [...TIJDEN, f.tijd].sort((a, b) => a - b);
      deel(form, 'Timer', keuzelijst(tijden.map((t) => [t, tijdTekst(t)]), f.tijd, (v) => zet({ tijd: Number(v) }), 'Timer'));
      return true;
    }
    const invoegen = (metWie) => (metWie ? [['{A}', '{A} · aan de beurt'], ['{B}', '{B} · de ander']] : [['Wout', '+ Wout'], ['Davinia', '+ Davinia']]);
    // {A} en {B} alleen waar iemand aan de beurt is; anders meteen de namen
    const schoon = (f, x) => { const t = netjes(x); return metBeurt(f) ? t : t.replace(/\{A\}/g, 'Wout').replace(/\{B\}/g, 'Davinia'); };
    const onthoud = (f) => { laatst = { spel: f.spel, niveau: f.niveau, soort: f.soort, deel: f.deel, wie: f.wie }; };

    function toonForm(kaart, terug = toonLijst) {
      const f = Object.assign({ tijd: 0, tekst: '', tweede: '' }, laatst, kaart ? Object.assign({ wie: null }, ontleed(kaart.g)) : null);
      if (kaart) {
        if (typeof kaart.r !== 'string') { f.tekst = kaart.r.n; f.tweede = kaart.r.u; }
        else if (f.spel === 'zjl') [f.tekst, f.tweede] = kaart.r.split(' | ');
        else Object.assign(f, Kaarten.lees(kaart.r));
      }
      tekenForm(kaart, f, terug);
      window.scrollTo(0, 0);
    }

    function tekenForm(kaart, f, terug) {
      const s = nieuwScherm(kaart ? 'Kaart aanpassen' : 'Kaart toevoegen');
      const form = el('form', 'kb-form');
      const dubbel = f.spel === 'zjl' || f.spel === 'standjes';
      const metWie = keuzes(form, f, (x) => { Object.assign(f, x); tekenForm(kaart, f, terug); });

      const proef = el('p', 'kb-voorbeeld');
      const voorbeeld = () => {
        const wie = f.wie === 'D' ? 'davinia' : 'wout';
        proef.textContent = metWie && /\{[AB]\}/.test(f.tekst) ? `Is ${ctx.NAMEN[wie]} aan de beurt, dan staat er: ${Kaarten.metNamen(netjes(f.tekst), wie)}` : '';
      };
      let laatsteVak = null;
      const tekstvak = (label, veld, max, rijen) => {
        const t = el('textarea', 'kb-tekstvak');
        t.rows = rijen;
        t.maxLength = max;
        t.value = f[veld];
        t.setAttribute('aria-label', label);
        t.addEventListener('input', () => { f[veld] = t.value; voorbeeld(); });
        t.addEventListener('focus', () => { laatsteVak = t; });
        if (!laatsteVak) laatsteVak = t;
        deel(form, label, t);
      };
      if (f.spel === 'zjl') { tekstvak('Keuze 1', 'tekst', 120, 2); tekstvak('Keuze 2', 'tweede', 120, 2); }
      else if (f.spel === 'standjes') { tekstvak('Naam', 'tekst', 60, 1); tekstvak('Uitleg', 'tweede', 300, 3); }
      else tekstvak(f.spel === 'plekken' ? 'Plek' : 'Tekst', 'tekst', f.spel === 'plekken' ? 80 : 300, 3);
      form.append(invoegknoppen(invoegen(metWie), () => laatsteVak), proef);
      voorbeeld();

      const bewaar = knop('knop', kaart ? 'Opslaan' : 'Toevoegen', () => {});
      bewaar.type = 'submit';
      form.append(bewaar, knop('uno-wissel', 'Terug', () => terug()));
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const een = schoon(f, f.tekst);
        const twee = schoon(f, f.tweede);
        if (!een || (dubbel && !twee)) { ctx.api.toast('Er mist nog tekst 😁'); return; }
        const g = groepVan(f);
        const r = f.spel === 'standjes' ? { n: een, u: twee }
          : f.spel === 'zjl' ? `${een.replace(/\|/g, '/')} | ${twee.replace(/\|/g, '/')}`
          : metWie ? Kaarten.maak({ wie: f.wie, tijd: f.tijd, tekst: een }) : een;
        if ((Kaarten.lijst(g) || []).some((k) => gelijk(k.r, r) && !(kaart && kaart.g === g && kaart.id === k.id))) { ctx.api.toast('Die is er al 😁'); return; }
        bewaar.disabled = true;
        try {
          if (kaart) await Kaarten.pasAan(kaart, g, r);
          else await Kaarten.voeg(g, r);
        } catch (err) { fout(err); bewaar.disabled = false; return; }
        if (!bezig) return;
        ctx.api.toast(kaart ? 'Aangepast 👍' : 'Toegevoegd 👍');
        if (kaart) { terug(); return; }
        onthoud(f);
        toonForm(null);
      });
      s.append(form);
    }

    /* ---------- meerdere tegelijk ---------- */
    // Eén kaart per regel; '60|...' = timer, 'W:' of 'D:' vooraan = alleen voor Wout of Davinia
    function leesLijst(f) {
      const g = groepVan(f);
      const uit = { kaarten: [], dubbel: 0, mis: [] };
      const al = (Kaarten.lijst(g) || []).map((k) => k.r);
      f.lijst.split('\n').forEach((regel, i) => {
        // Streepjes, bolletjes en nummers van een geplakte lijst tellen niet mee
        const t = schoon(f, regel.replace(/^\s*(?:[-*•–]|\d+[.)])\s+/, ''));
        if (!t) return;
        let r = t;
        if (metBeurt(f)) {
          const k = Kaarten.lees(t);
          let tekst = netjes(k.tekst);
          if (!tekst) { uit.mis.push(i + 1); return; }
          if (f.spel === 'dow' && f.vooraan && !/^(\{A\}|Wout|Davinia)\s*[:,]/.test(tekst)) tekst = `{A}: ${tekst}`;
          const eigenTijd = /^(?:[WD]:)?\d+\|/.test(t);
          r = Kaarten.maak({ wie: k.wie || f.wie, tijd: eigenTijd ? k.tijd : f.tijd, tekst });
        } else if (f.spel === 'zjl') {
          const d = t.split('|').map(netjes);
          if (d.length !== 2 || !d[0] || !d[1]) { uit.mis.push(i + 1); return; }
          r = d.join(' | ');
        } else if (f.spel === 'standjes') {
          const m = /^([^:|]{1,60})[:|]\s*(.+)$/.exec(t);
          if (!m) { uit.mis.push(i + 1); return; }
          r = { n: netjes(m[1]), u: netjes(m[2]) };
        }
        if (t.length > MAX[f.spel]) { uit.mis.push(i + 1); return; }
        if (al.some((x) => gelijk(x, r))) { uit.dubbel++; return; }
        al.push(r);
        uit.kaarten.push({ g, r });
      });
      return uit;
    }

    function toonMeer() {
      tekenMeer(Object.assign({ tijd: 0, lijst: '', vooraan: true }, laatst));
      window.scrollTo(0, 0);
    }
    function tekenMeer(f) {
      const s = nieuwScherm('Meerdere toevoegen', () => bij());
      const form = el('form', 'kb-form');
      const zet = (x) => { Object.assign(f, x); tekenMeer(f); };
      const metWie = keuzes(form, f, zet);
      if (f.spel === 'dow') deel(form, 'Zet {A}: vooraan als dat mist', pillen([[true, 'Ja'], [false, 'Nee']], f.vooraan, (v) => zet({ vooraan: v })));
      const uitleg = f.spel === 'zjl' ? 'Eén kaart per regel: keuze 1 | keuze 2'
        : f.spel === 'standjes' ? 'Eén kaart per regel: naam: uitleg'
        : metWie ? 'Eén kaart per regel. Met 60| vooraan krijgt die kaart een timer van 60 seconden.'
        : 'Eén kaart per regel.';
      const t = el('textarea', 'kb-tekstvak kb-plak');
      t.rows = 8;
      t.value = f.lijst;
      t.setAttribute('aria-label', 'Lijst');
      t.addEventListener('input', () => { f.lijst = t.value; bij(); });
      deel(form, uitleg, t);
      form.append(invoegknoppen(invoegen(metWie), () => t));
      const info = el('p', 'kb-voorbeeld');
      const ok = knop('knop', '', () => {});
      ok.type = 'submit';
      let gelezen = null;
      let bewaren = false;
      function bij() {
        if (!bezig || bewaren) return;
        gelezen = leesLijst(f);
        const d = [];
        if (gelezen.dubbel) d.push(`${gelezen.dubbel} ${gelezen.dubbel === 1 ? 'staat' : 'staan'} er al in, die sla ik over.`);
        if (gelezen.mis.length) d.push(`Niet goed te lezen of te lang: regel ${gelezen.mis.slice(0, 8).join(', ')}${gelezen.mis.length > 8 ? '…' : ''}.`);
        info.textContent = d.join(' ');
        ok.textContent = gelezen.kaarten.length ? `${aantal(gelezen.kaarten.length)} toevoegen` : 'Toevoegen';
        ok.disabled = !gelezen.kaarten.length;
      }
      bij();
      form.append(info, ok, knop('uno-wissel', 'Terug', toonLijst));
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const { kaarten } = gelezen;
        if (!kaarten.length || bewaren) return;
        bewaren = true;
        ok.disabled = true;
        try { await Kaarten.voegVeel(kaarten); } catch (err) { fout(err); bewaren = false; bij(); return; }
        if (!bezig) return;
        onthoud(f);
        ctx.api.toast(`${aantal(kaarten.length)} toegevoegd 👍`);
        toonLijst();
        window.scrollTo(0, 0);
      });
      s.append(form);
    }

    toonLijst();
    const stopLuister = Kaarten.bijWijziging(() => { if (bezig && opWijziging) opWijziging(); });
    return () => { bezig = false; stopLuister(); };
  }

  Koppel.beheer = { id: 'beheer', modi: false, verborgen: true, open };
  self.KaartKit = { NIVEAUS, WIE, TIJDEN, el, knop, netjes, tijdTekst, aantal, keuzelijst, pillen, deel, invoegknoppen, veeg, gelijk };
})();
