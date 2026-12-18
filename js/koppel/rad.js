/*
  KOPPELSPEL: HET RAD
  ------------------------------------------------------------
  Draaien aan een rad of gooien met drie dobbelstenen (zelf kiezen).
  Soft: het rad kiest een soort date, daarna een idee en soms een extra
  regel. Hot/Hard/Extreem: het rad kiest een plek (8 vakken uit de plekken
  van dat niveau), daarna wie, een actie en soms een tijd. Bij de stenen
  bepaalt de eerste steen wie (1-3 Wout, 4-6 Davinia). Een actie met 'W:' of
  'D:' ervoor komt alleen als Wout of Davinia hem doet.
  Via de database gaan alleen nummers (vakken, keuzes, draaihoek).
*/
(function () {
  'use strict';

  const STAPEL = 'jubileum.stapel.koppel-rad-';
  const DRAAITIJD = 4200;
  const ROLTIJD = 900;
  let laatsteK = null;     // laatst getoonde worp
  let getoondeHoek = 0;    // waar het rad nu staat
  let onthulTot = 0;       // tot wanneer de uitkomst nog verborgen blijft
  let klok = null;

  const ander = (n) => (n === 'wout' ? 'davinia' : 'wout');
  const willekeurig = (n) => Math.floor(Math.random() * n);

  // 'W:' / 'D:' vooraan een actie = alleen voor Wout / Davinia
  const { lees, metNamen } = Kaarten;
  const tijdTekst = (s) => (s < 60 ? `${s} seconden` : s === 60 ? '1 minuut' : `${s / 60} minuten`);

  function trek(lijst, sleutel, past = () => true) {
    const mijn = lijst.filter((x) => past(x.r)).map((x) => x.id);
    if (!mijn.length) return -1;
    let weg;
    try { weg = new Set(JSON.parse(localStorage.getItem(STAPEL + sleutel)) || []); } catch (e) { weg = new Set(); }
    let over = mijn.filter((id) => !weg.has(id));
    if (!over.length) {
      weg = new Set([...weg].filter((id) => !mijn.includes(id)));
      over = mijn;
    }
    const i = over[willekeurig(over.length)];
    weg.add(i);
    try { localStorage.setItem(STAPEL + sleutel, JSON.stringify(lijst.every((x) => weg.has(x.id)) ? [] : [...weg])); } catch (e) { /* niets */ }
    return i;
  }
  function hussel(l) {
    for (let i = l.length - 1; i > 0; i--) { const j = willekeurig(i + 1); [l[i], l[j]] = [l[j], l[i]]; }
    return l;
  }

  /* ---------- draaien of gooien ---------- */
  function draai(ctx) {
    const n = ctx.stand.niveau;
    const soft = n === 0 ? ctx.inhoud(0) : null;
    const geheim = n > 0 ? ctx.geheim() : null;
    if (n === 0 ? !soft : !geheim || !geheim[n]) return null;
    // Alles kiezen vóór de transactie (stapels lopen per telefoon)
    const stenen = [1 + willekeurig(6), 1 + willekeurig(6), 1 + willekeurig(6)];
    const worp = { n, stenen };
    if (n === 0) {
      worp.vakken = soft.soorten.map((_, i) => i).slice(0, 8);
      worp.vak = willekeurig(worp.vakken.length);
      worp.item = trek(ctx.kaarten(`rad-0-${worp.vak}`), `0-${worp.vak}`);
      const extra = ctx.kaarten('rad-0-x');
      worp.extra = extra.length && Math.random() < 0.55 ? extra[willekeurig(extra.length)].id : -1;
    } else {
      const plekken = geheim.plekken.map((p, i) => [p, i]).filter(([p]) => p.n <= n).map(([, i]) => i);
      worp.vakken = hussel(plekken).slice(0, 8);
      worp.vak = willekeurig(worp.vakken.length);
      worp.tijd = Math.random() < 0.6 ? willekeurig(geheim.tijden.length) : -1;
      worp.wie = stenen[0] <= 3 ? 'wout' : 'davinia';
      const letter = worp.wie === 'wout' ? 'W' : 'D';
      worp.item = trek(ctx.kaarten(`rad-${n}`), String(n), (r) => !lees(r).wie || lees(r).wie === letter);
    }
    if (worp.item === -1) return null;   // alles weggehaald
    return ctx.zet((s) => {
      if (s.fase !== 'rad') return undefined;
      const k = (s.k || 0) + 1;
      const oud = s.hoek || 0;
      const midden = (worp.vak + 0.5) * (360 / worp.vakken.length);
      const doel = ((-midden - oud) % 360 + 360) % 360;
      const speling = (Math.random() - 0.5) * (300 / worp.vakken.length) * 0.6;
      s.hoek = Math.round(oud + 360 * 5 + doel + speling);
      s.worp = Object.assign({}, worp, { k, hoek: s.hoek });
      s.k = k;
      return s;
    });
  }

  /* ---------- tekenen ---------- */
  function radSvg(labels, niveau) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '-100 -100 200 200');
    svg.setAttribute('class', 'rd-schijf');
    const stuk = 360 / labels.length;
    const punt = (hoek, r) => [Math.sin((hoek * Math.PI) / 180) * r, -Math.cos((hoek * Math.PI) / 180) * r];
    labels.forEach((label, i) => {
      const [x0, y0] = punt(i * stuk, 96);
      const [x1, y1] = punt((i + 1) * stuk, 96);
      const vak = document.createElementNS(ns, 'path');
      vak.setAttribute('d', `M0 0 L${x0.toFixed(2)} ${y0.toFixed(2)} A96 96 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`);
      vak.setAttribute('class', `rd-vak rd-v${niveau}-${i % 2}`);
      svg.append(vak);
      const t = document.createElementNS(ns, 'text');
      t.setAttribute('transform', `rotate(${(i + 0.5) * stuk - 90}) translate(58 0)`);
      t.setAttribute('class', 'rd-label');
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('dominant-baseline', 'central');
      t.textContent = label;
      svg.append(t);
    });
    const rand = document.createElementNS(ns, 'circle');
    rand.setAttribute('r', '96');
    rand.setAttribute('class', 'rd-rand');
    svg.append(rand);
    for (let i = 0; i < labels.length; i++) {
      const [x, y] = punt(i * stuk, 96);
      const lampje = document.createElementNS(ns, 'circle');
      lampje.setAttribute('cx', x.toFixed(2));
      lampje.setAttribute('cy', y.toFixed(2));
      lampje.setAttribute('r', '3.2');
      lampje.setAttribute('class', 'rd-lampje');
      svg.append(lampje);
    }
    return svg;
  }

  function steen(waarde, rolt) {
    const s = document.createElement('div');
    s.className = 'yz-steen rd-steen' + (rolt ? ' rolt' : '');
    s.dataset.waarde = String(waarde);
    for (let i = 0; i < 9; i++) s.append(document.createElement('i'));
    return s;
  }

  function uitkomst(ctx, worp) {
    const { el, NAMEN } = ctx;
    const kaart = el('div', `rd-uitkomst rd-u${worp.n}`);
    // Weggehaald: het rad is klaar voor een nieuwe worp
    ctx.houdWeg(kaart, () => Kaarten.zoek(worp.n === 0 ? `rad-0-${worp.vak}` : `rad-${worp.n}`, worp.item),
      () => ctx.zet((s) => { if (!s.worp || s.worp.k !== worp.k) return undefined; s.worp = null; return s; }));
    if (worp.n === 0) {
      const soft = ctx.inhoud(0);
      const soort = soft.soorten[worp.vak];
      const idee = Kaarten.zoek(`rad-0-${worp.vak}`, worp.item);
      const extra = worp.extra === -1 ? null : Kaarten.zoek('rad-0-x', worp.extra);
      kaart.append(el('span', 'rd-chip', soort.naam), el('p', 'rd-tekst', idee ? idee.r : Kaarten.mist()));
      if (extra) kaart.append(el('p', 'rd-extra', '+ ' + extra.r));
      return kaart;
    }
    const g = ctx.geheim();
    if (!g || !g[worp.n]) { kaart.append(el('p', 'rd-tekst', 'Even wachten…')); return kaart; }
    const gevonden = Kaarten.zoek(`rad-${worp.n}`, worp.item);
    if (!gevonden) { kaart.append(el('p', 'rd-tekst', Kaarten.mist())); return kaart; }
    const actie = lees(gevonden.r);
    const vul = (t) => metNamen(t, worp.wie);
    const plek = g.plekken[worp.vakken[worp.vak]];
    const kop = el('div', 'rd-chips');
    kop.append(el('span', 'rd-chip', `${NAMEN[worp.wie]} → ${NAMEN[ander(worp.wie)]}`), el('span', 'rd-chip', `📍 ${plek.k}`));
    kaart.append(kop, el('p', 'rd-tekst', `${vul(actie.tekst).replace(/[.,\s]+$/, '')}, ${plek.l}.`));
    if (actie.tijd) kaart.append(el('p', 'rd-extra', `⏱ ${tijdTekst(actie.tijd)}`));
    else if (worp.tijd >= 0) kaart.append(el('p', 'rd-extra', `⏱ ${vul(g.tijden[worp.tijd])}`));
    return kaart;
  }

  function teken(ctx) {
    clearTimeout(klok);
    const { stand: s, el, knop } = ctx;
    ctx.wortel.textContent = '';
    const scherm = el('div', 'os-scherm kp-scherm rd-scherm');
    scherm.append(ctx.naamBalk());

    if (s.fase === 'niveau') {
      const k = el('div', 'quiz-uitslag-kaart dw-start');
      k.append(
        el('h3', 'sier', 'Het Rad'),
        el('p', 'quiz-slot', 'Draai aan het rad of gooi met de stenen, en doe wat eruit komt. Zonder plan zitten is er niet meer bij 😁'),
        ctx.niveauKiezer({ mix: false, opKies: (n) => ctx.zet((st) => { st.niveau = n; st.fase = 'rad'; st.worp = null; return st; }) }),
      );
      scherm.append(k, ctx.stopKnop());
      ctx.wortel.append(scherm);
      return;
    }

    const n = s.niveau;
    const modus = s.modus || 'rad';
    // Rad of stenen
    const keuze = el('div', 'rd-modus');
    [['rad', '🎡 Rad'], ['dobbel', '🎲 Stenen']].forEach(([m, t]) => {
      const b = knop('rd-modus-knop' + (modus === m ? ' aan' : ''), t, () => ctx.zet((st) => { st.modus = m; return st; }));
      keuze.append(b);
    });
    scherm.append(keuze);

    const worp = s.worp && s.worp.n === n ? s.worp : null;
    const nieuw = worp && worp.k !== laatsteK;
    if (nieuw) {
      laatsteK = worp.k;
      onthulTot = Date.now() + (modus === 'rad' ? DRAAITIJD : ROLTIJD);
    }

    const toneel = el('div', `rd-toneel rd-t${n}`);
    if (modus === 'rad') {
      // Labels: Soft = soorten, anders de plekken van deze worp (of een voorproefje)
      let labels;
      if (n === 0) labels = ctx.inhoud(0).soorten.slice(0, 8).map((x) => x.naam);
      else {
        const g = ctx.geheim();
        const vakken = worp ? worp.vakken : g ? g.plekken.map((p, i) => [p, i]).filter(([p]) => p.n <= n).slice(0, 8).map(([, i]) => i) : [];
        labels = g ? vakken.map((i) => g.plekken[i].k) : vakken.map(() => '?');
      }
      const houder = el('div', 'rd-rad');
      const svg = radSvg(labels, n);
      const hoek = worp ? worp.hoek : s.hoek || 0;
      if (nieuw) {
        svg.style.transform = `rotate(${getoondeHoek}deg)`;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          svg.style.transition = `transform ${DRAAITIJD}ms cubic-bezier(0.15, 0.7, 0.2, 1)`;
          svg.style.transform = `rotate(${hoek}deg)`;
        }));
      } else svg.style.transform = `rotate(${hoek}deg)`;
      getoondeHoek = hoek;
      houder.append(svg, el('div', 'rd-wijzer'), el('div', 'rd-hart', '♥'));
      toneel.append(houder);
    } else {
      const stenen = el('div', 'rd-stenen');
      (worp ? worp.stenen : [2, 2, 5]).forEach((w) => stenen.append(steen(w, nieuw)));
      toneel.append(stenen);
      if (n > 0) toneel.append(el('p', 'rd-uitleg', 'Eerste steen 1-3: Wout · 4-6: Davinia'));
    }
    scherm.append(toneel);

    // De uitkomst, na het draaien of rollen
    const plek = el('div', 'rd-plek');
    const toon = () => { plek.textContent = ''; if (worp) plek.append(uitkomst(ctx, worp)); };
    const wacht = onthulTot - Date.now();
    if (worp && wacht > 0) {
      plek.append(el('p', 'rd-spanning', modus === 'rad' ? 'Draaien…' : 'Rollen…'));
      // Na het draaien de uitkomst in beeld brengen (op een kleine telefoon staat hij onder het rad)
      klok = setTimeout(() => { toon(); plek.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, wacht);
    } else toon();
    scherm.append(plek);

    const actie = knop('knop rd-draai', modus === 'rad' ? (worp ? 'Nog een keer draaien' : 'Draai aan het rad') : (worp ? 'Nog een keer gooien' : 'Gooi de stenen'), () => {
      if (Date.now() < onthulTot) return;
      draai(ctx);
    });
    scherm.append(actie);

    const onder = el('div', 'dw-onder');
    if (Kluis.open()) onder.append(knop('uno-wissel', `Niveau: ${ctx.NIVEAUS[n]} · wisselen`, () => ctx.zet((st) => { st.fase = 'niveau'; st.worp = null; return st; })));
    onder.append(ctx.stopKnop());
    scherm.append(onder);
    ctx.wortel.append(scherm);
  }

  Koppel.spel({
    id: 'rad',
    titel: 'Het Rad',
    sub: 'Draaien of gooien',
    icoon: '🎡',
    intro: 'Draai aan het rad of gooi met de stenen, en doe wat eruit komt.',
    nieuwPotje: () => ({ fase: 'niveau', niveau: 0, modus: 'rad', worp: null, k: 0 }),
    teken,
    druk: () => Date.now() < onthulTot,
    stop() { clearTimeout(klok); laatsteK = null; getoondeHoek = 0; onthulTot = 0; },
  });
})();
