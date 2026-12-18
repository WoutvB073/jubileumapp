/*
  beheer.js — Kaarten beheren (Koppelspellen, alleen na de code)
  ------------------------------------------------------------
  Kaarten toevoegen, zoeken, aanpassen en verwijderen voor alle vijf de
  spellen, ook de vaste kaarten. Alles gaat versleuteld de database in en is
  meteen op allebei de telefoons hetzelfde (zie kaarten.js).
*/
(function () {
  'use strict';

  const SPELLEN = [['dow', 'Doen of waarheid'], ['rad', 'Het Rad'], ['zjl', 'Zou je liever'], ['standjes', 'Standjes'], ['plekken', 'Plekken']];
  const TIJDEN = [0, 10, 15, 20, 30, 45, 60, 120, 180, 300, 600];
  const PER_KEER = 30;
  const tijdTekst = (s) => (!s ? 'Geen timer' : s < 60 ? `${s} seconden` : s === 60 ? '1 minuut' : `${s / 60} minuten`);
  const netjes = (s) => s.trim().replace(/\s+/g, ' ');

  function open(ctx) {
    const { el, knop, wortel, NIVEAUS } = ctx;
    let bezig = true;
    let zoek = '';
    let alleen = '';          // spel-filter ('' = alle)
    let toon = PER_KEER;
    let zeker = null;         // kaart die op "Zeker?" staat
    let scherm = 'lijst';     // of 'form'

    const naamVan = (spel) => SPELLEN.find(([id]) => id === spel)[1];
    const plekGroepen = () => (Kluis.inhoud() || {}).plekken || [];
    const dateSoorten = () => ctx.api.content.koppel.rad.soorten;
    const sleutel = (k) => `${k.g}:${k.id}`;
    const tekstVan = (k) => (typeof k.r === 'string' ? Kaarten.lees(k.r).tekst : `${k.r.n}: ${k.r.u}`);
    const fout = () => ctx.api.toast('Dat lukte even niet. Heb je internet? 🥲');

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
    function waar(k) {
      const o = ontleed(k.g);
      const delen = [naamVan(o.spel)];
      if (o.niveau !== undefined) delen.push(NIVEAUS[o.niveau]);
      if (o.spel === 'dow') delen.push(o.soort === 'w' ? 'Waarheid' : 'Doen');
      if (o.spel === 'rad' && !o.niveau) delen.push(o.deel === 'x' ? 'Extra regel' : dateSoorten()[o.deel].naam);
      if (o.spel === 'plekken') delen.push(plekGroepen()[o.deel].naam);
      if (typeof k.r === 'string') {
        const { wie, tijd } = Kaarten.lees(k.r);
        if (wie) delen.push(wie === 'W' ? 'alleen Wout' : 'alleen Davinia');
        if (tijd) delen.push(tijdTekst(tijd));
      }
      return delen.join(' · ');
    }

    /* ---------- lijst met zoekveld ---------- */
    const vak = el('div', 'kb-lijst');
    function toonLijst() {
      scherm = 'lijst';
      wortel.textContent = '';
      const s = el('div', 'os-scherm kp-scherm kb-scherm');
      const invoer = el('input', 'pk-invoer kb-zoek');
      invoer.type = 'search';
      invoer.placeholder = 'Zoek op een woord';
      invoer.autocomplete = 'off';
      invoer.setAttribute('autocorrect', 'off');
      invoer.setAttribute('autocapitalize', 'off');
      invoer.setAttribute('aria-label', 'Zoek een kaart');
      invoer.value = zoek;
      invoer.addEventListener('input', () => { zoek = invoer.value; toon = PER_KEER; zeker = null; tekenLijst(); });
      const filter = keuzelijst([['', 'Alle spellen'], ...SPELLEN], alleen, (v) => { alleen = v; toon = PER_KEER; zeker = null; tekenLijst(); }, 'Welk spel');
      const balk = el('div', 'kb-balk');
      balk.append(invoer, filter);
      s.append(
        el('h3', 'sier kb-titel', 'Kaarten beheren'),
        knop('knop kb-nieuw', '+ Kaart toevoegen', () => toonForm(null)),
        balk, vak, ctx.stopKnop('Terug'),
      );
      wortel.append(s);
      tekenLijst();
    }

    function tekenLijst() {
      if (!bezig || scherm !== 'lijst') return;
      vak.textContent = '';
      const woord = zoek.trim().toLowerCase();
      const alle = Kaarten.groepen()
        .filter((g) => !alleen || g.split('-')[0] === alleen)
        .flatMap((g) => Kaarten.lijst(g))
        .filter((k) => !woord || tekstVan(k).toLowerCase().includes(woord));
      vak.append(el('p', 'kb-aantal', alle.length === 1 ? '1 kaart' : `${alle.length} kaarten`));
      alle.slice(0, toon).forEach((k) => {
        const r = el('div', 'kb-kaart');
        const weg = knop('kb-knop' + (zeker === sleutel(k) ? ' zeker' : ''), zeker === sleutel(k) ? 'Zeker?' : 'Verwijderen', async () => {
          if (zeker !== sleutel(k)) { zeker = sleutel(k); tekenLijst(); return; }
          zeker = null;
          weg.disabled = true;
          try { await Kaarten.haalWeg(k); ctx.api.toast('Verwijderd 👍'); } catch (e) { console.warn(e); fout(); tekenLijst(); }
        });
        const knoppen = el('div', 'kb-knoppen');
        knoppen.append(knop('kb-knop', 'Aanpassen', () => toonForm(k)), weg);
        r.append(el('p', 'kb-tekst', tekstVan(k)), el('p', 'kb-waar', waar(k)), knoppen);
        vak.append(r);
      });
      if (alle.length > toon) vak.append(knop('knop zacht', 'Meer laten zien', () => { toon += PER_KEER; tekenLijst(); }));
    }

    /* ---------- toevoegen of aanpassen ---------- */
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

    let laatst = { spel: 'dow', niveau: 1, soort: 'd', deel: '0' };   // onthoudt je vorige keuze
    function toonForm(kaart) {
      scherm = 'form';
      const f = Object.assign({ niveau: 1, soort: 'd', deel: '0', wie: null, tijd: 0, tekst: '', tweede: '' }, kaart ? ontleed(kaart.g) : laatst);
      if (kaart) {
        if (typeof kaart.r !== 'string') { f.tekst = kaart.r.n; f.tweede = kaart.r.u; }
        else if (f.spel === 'zjl') [f.tekst, f.tweede] = kaart.r.split(' | ');
        else Object.assign(f, Kaarten.lees(kaart.r));
      }
      const zet = (x) => { Object.assign(f, x); tekenForm(kaart, f); };
      f.zet = zet;
      tekenForm(kaart, f);
      window.scrollTo(0, 0);
    }

    function tekenForm(kaart, f) {
      wortel.textContent = '';
      const s = el('div', 'os-scherm kp-scherm kb-scherm');
      const form = el('form', 'kb-form');
      const deel = (label, ...dingen) => { const d = el('div', 'kb-deel'); d.append(el('span', 'kb-label', label), ...dingen); form.append(d); };
      const dubbel = f.spel === 'zjl' || f.spel === 'standjes';
      const metWie = f.spel === 'dow' || (f.spel === 'rad' && f.niveau > 0);

      deel('Spel', keuzelijst(SPELLEN, f.spel, (v) => f.zet({ spel: v, deel: '0' }), 'Spel'));
      if (['dow', 'rad', 'zjl'].includes(f.spel)) deel('Niveau', pillen(NIVEAUS.map((n, i) => [i, n]), f.niveau, (v) => f.zet({ niveau: v })));
      if (f.spel === 'dow') deel('Soort', pillen([['w', 'Waarheid'], ['d', 'Doen']], f.soort, (v) => f.zet({ soort: v })));
      if (f.spel === 'rad' && !f.niveau) {
        deel('Soort date', keuzelijst([...dateSoorten().map((x, i) => [i, x.naam]), ['x', 'Extra regel']], f.deel, (v) => f.zet({ deel: v }), 'Soort date'));
      }
      if (f.spel === 'plekken') deel('Groep', keuzelijst(plekGroepen().map((x, i) => [i, x.naam]), f.deel, (v) => f.zet({ deel: v }), 'Groep'));
      if (metWie) {
        deel('Voor wie', pillen([[null, 'Allebei'], ['W', 'Wout'], ['D', 'Davinia']], f.wie, (v) => f.zet({ wie: v })));
        const tijden = TIJDEN.includes(f.tijd) ? TIJDEN : [...TIJDEN, f.tijd].sort((a, b) => a - b);
        deel('Timer', keuzelijst(tijden.map((t) => [t, tijdTekst(t)]), f.tijd, (v) => f.zet({ tijd: Number(v) }), 'Timer'));
      }

      // Tekstvakken, met knopjes om namen in te voegen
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
        deel(label, t);
        return t;
      };
      if (f.spel === 'zjl') { tekstvak('Keuze 1', 'tekst', 120, 2); tekstvak('Keuze 2', 'tweede', 120, 2); }
      else if (f.spel === 'standjes') { tekstvak('Naam', 'tekst', 60, 1); tekstvak('Uitleg', 'tweede', 300, 3); }
      else tekstvak(f.spel === 'plekken' ? 'Plek' : 'Tekst', 'tekst', f.spel === 'plekken' ? 80 : 300, 3);

      const invoegen = (stuk) => {
        const t = laatsteVak;
        const van = t.selectionStart;
        t.focus();
        t.setRangeText(stuk, van, t.selectionEnd, 'end');
        t.dispatchEvent(new Event('input'));
      };
      const namen = el('div', 'kb-namen');
      (metWie ? [['{A}', '{A} · aan de beurt'], ['{B}', '{B} · de ander']] : [['Wout', '+ Wout'], ['Davinia', '+ Davinia']]).forEach(([stuk, t]) => {
        const b = knop('kb-naam', t, () => invoegen(stuk));
        b.addEventListener('pointerdown', (e) => e.preventDefault());   // toetsenbord blijft open
        namen.append(b);
      });
      form.append(namen);

      const proef = el('p', 'kb-voorbeeld');
      const voorbeeld = () => {
        const wie = f.wie === 'D' ? 'davinia' : 'wout';
        proef.textContent = metWie && /\{[AB]\}/.test(f.tekst) ? `Is ${ctx.NAMEN[wie]} aan de beurt, dan staat er: ${Kaarten.metNamen(netjes(f.tekst), wie)}` : '';
      };
      form.append(proef);
      voorbeeld();

      const bewaar = knop('knop', kaart ? 'Opslaan' : 'Toevoegen', () => {});
      bewaar.type = 'submit';
      form.append(bewaar, knop('uno-wissel', 'Terug', toonLijst));
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        // {A} en {B} alleen waar iemand aan de beurt is; | scheidt de twee keuzes
        const schoon = (x) => { const t = netjes(x); return metWie ? t : t.replace(/\{A\}/g, 'Wout').replace(/\{B\}/g, 'Davinia'); };
        const een = schoon(f.tekst);
        const twee = schoon(f.tweede);
        if (!een || (dubbel && !twee)) { ctx.api.toast('Er mist nog tekst 😁'); return; }
        const g = groepVan(f);
        const r = f.spel === 'standjes' ? { n: een, u: twee }
          : f.spel === 'zjl' ? `${een.replace(/\|/g, '/')} | ${twee.replace(/\|/g, '/')}`
          : metWie ? Kaarten.maak({ wie: f.wie, tijd: f.tijd, tekst: een }) : een;
        const gelijk = (k) => (f.spel === 'standjes' ? k.r.n.toLowerCase() === een.toLowerCase() : k.r.toLowerCase() === r.toLowerCase());
        if ((Kaarten.lijst(g) || []).some((k) => gelijk(k) && !(kaart && kaart.g === g && kaart.id === k.id))) { ctx.api.toast('Die is er al 😁'); return; }
        bewaar.disabled = true;
        try {
          if (kaart) await Kaarten.pasAan(kaart, g, r);
          else await Kaarten.voeg(g, r);
        } catch (err) { console.warn(err); fout(); bewaar.disabled = false; return; }
        if (!bezig) return;
        laatst = { spel: f.spel, niveau: f.niveau, soort: f.soort, deel: f.deel };
        ctx.api.toast(kaart ? 'Aangepast 👍' : 'Toegevoegd 👍');
        if (kaart) toonLijst();
        else toonForm(null);
      });
      s.append(el('h3', 'sier kb-titel', kaart ? 'Kaart aanpassen' : 'Kaart toevoegen'), form);
      wortel.append(s);
    }

    toonLijst();
    const stopLuister = Kaarten.bijWijziging(tekenLijst);
    return () => { bezig = false; stopLuister(); };
  }

  Koppel.beheer = { id: 'beheer', modi: false, verborgen: true, open };
})();
