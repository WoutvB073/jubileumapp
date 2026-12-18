/*
  KOPPELSPEL: ZOU JE LIEVER
  ------------------------------------------------------------
  Twee keuzes. Online kiezen we allebei tegelijk; op één telefoon om de
  beurt, met een doorgeefscherm, zodat de eerste keuze verborgen blijft.
  Daarna staan beide keuzes er, zonder goed of fout: alleen of we hetzelfde
  kozen of iets anders. Niveau kiezen of Mix.
  Vragen komen pas terug als alles van dat niveau geweest is.
  Via de database gaan alleen nummers en keuzes (0 of 1).
*/
(function () {
  'use strict';

  const STAPEL = 'jubileum.stapel.koppel-zjl-';
  const ZELFDE = 'Wout en Davinia kozen hetzelfde';
  const ANDERS = 'Wout en Davinia kozen iets anders';
  let getoond = null;
  let laatsteK = null;

  const ander = (n) => (n === 'wout' ? 'davinia' : 'wout');

  function gehad(n) {
    try { return new Set(JSON.parse(localStorage.getItem(STAPEL + n)) || []); } catch (e) { return new Set(); }
  }
  function bewaar(n, l) {
    try { localStorage.setItem(STAPEL + n, JSON.stringify(l)); } catch (e) { /* niets */ }
  }
  function trek(lijst, n) {
    const weg = gehad(n);
    let over = lijst.map((x) => x.id).filter((id) => !weg.has(id));
    if (!over.length) { bewaar(n, []); over = lijst.map((x) => x.id); }
    return over[Math.floor(Math.random() * over.length)];
  }
  function markeer(n, id, lijst) {
    const weg = gehad(n);
    weg.add(id);
    bewaar(n, lijst.every((x) => weg.has(x.id)) ? [] : [...weg]);
  }
  const lijstVan = (ctx, n) => ctx.kaarten(`zjl-${n}`);

  /* ---------- zetten ---------- */
  function nieuweVraag(ctx, alleenEerste) {
    const mix = ctx.mixNiveaus();
    return ctx.zet((s) => {
      if (s.fase !== 'vraag' || (alleenEerste && s.vraag)) return undefined;
      const n = s.niveau === -1 ? mix[Math.floor(Math.random() * mix.length)] : s.niveau;
      const lijst = lijstVan(ctx, n);
      if (!lijst || !lijst.length) return undefined;
      const k = (s.k || 0) + 1;
      s.vraag = { n, i: trek(lijst, n), k };
      s.k = k;
      s.keuze = {};
      s.door = false;
      if (k > 1) s.beurt = ander(s.beurt);   // op één telefoon kiest de ander nu eerst
      return s;
    });
  }
  function kies(ctx, wie, c) {
    const k = ctx.stand.vraag && ctx.stand.vraag.k;
    return ctx.zet((s) => {
      if (!s.vraag || s.vraag.k !== k) return undefined;
      s.keuze = s.keuze || {};
      if (s.keuze[wie] === 0 || s.keuze[wie] === 1) return undefined;
      s.keuze[wie] = c;
      return s;
    });
  }

  /* ---------- tekenen ---------- */
  function teken(ctx) {
    const { stand: s, el, knop, NAMEN } = ctx;
    ctx.wortel.textContent = '';
    const scherm = el('div', 'os-scherm kp-scherm zj-scherm');
    scherm.append(ctx.naamBalk());

    if (s.fase === 'niveau') {
      const k = el('div', 'quiz-uitslag-kaart dw-start');
      k.append(
        el('h3', 'sier', 'Zou je liever'),
        el('p', 'quiz-slot', 'Kies wat jij het liefst wilt. Er is geen goed of fout. Daarna zien we wat de ander koos.'),
        ctx.niveauKiezer({
          mix: true,
          opKies: (n) => ctx.zet((st) => { st.niveau = n; st.fase = 'vraag'; st.vraag = null; return st; }),
        }),
      );
      scherm.append(k, ctx.stopKnop());
      ctx.wortel.append(scherm);
      return;
    }
    // Nog geen vraag: meteen de eerste trekken
    if (!s.vraag) {
      nieuweVraag(ctx, true);
      scherm.append(el('p', 'dw-wacht', 'Even een vraag zoeken…'));
      ctx.wortel.append(scherm);
      return;
    }

    const lijst = lijstVan(ctx, s.vraag.n);
    const gevonden = lijst ? Kaarten.zoek(`zjl-${s.vraag.n}`, s.vraag.i) : null;
    const regel = gevonden ? gevonden.r : null;
    if (lijst && getoond !== `${s.potje}:${s.vraag.k}`) {
      getoond = `${s.potje}:${s.vraag.k}`;
      markeer(s.vraag.n, s.vraag.i, lijst);
    }
    const [a, b] = regel ? regel.split(' | ') : [Kaarten.mist(), '…'];
    const keuze = s.keuze || {};
    const gekozen = (n) => keuze[n] === 0 || keuze[n] === 1;
    const allebei = gekozen('wout') && gekozen('davinia');

    // Wie kiest er nu (op één telefoon), of voor wie is dit scherm (online)
    let wie = ctx.ik;
    let doorgeven = false;
    if (ctx.lokaal) {
      const eerste = s.beurt;
      if (!gekozen(eerste)) wie = eerste;
      else if (!s.door) doorgeven = true;
      else wie = ander(eerste);
    }

    const nieuw = laatsteK !== s.vraag.k;
    laatsteK = s.vraag.k;
    const kaart = el('div', 'zj-kaart' + (nieuw ? ' nieuw' : ''));
    const kop = el('div', 'dw-kop');
    kop.append(el('span', 'dw-soort', 'Zou je liever…'));
    if (Kluis.open()) kop.append(el('span', `kp-label kp-n${s.vraag.n}`, ctx.NIVEAUS[s.vraag.n]));
    kaart.append(kop);
    if (gevonden) ctx.houdWeg(kaart, () => gevonden, () => nieuweVraag(ctx));

    if (doorgeven) {
      const tweede = ander(s.beurt);
      kaart.append(
        el('p', 'zj-door', `${NAMEN[s.beurt]} heeft gekozen. Geef de telefoon aan ${NAMEN[tweede]} 🫡`),
        knop('knop zj-ikben', `Ik ben ${NAMEN[tweede]}`, () => ctx.zet((st) => { st.door = true; return st; })),
      );
      scherm.append(kaart);
    } else if (!allebei) {
      const mijnKeuze = gekozen(wie) ? keuze[wie] : null;
      kaart.append(el('p', 'zj-wie', `${NAMEN[wie]}, jij kiest`));
      const opties = el('div', 'zj-opties');
      [a, b].forEach((tekst, c) => {
        if (c === 1) opties.append(el('span', 'zj-of', 'of'));
        const o = knop('zj-optie' + (mijnKeuze === c ? ' gekozen' : ''), tekst, () => kies(ctx, wie, c));
        if (mijnKeuze !== null) o.disabled = true;
        opties.append(o);
      });
      kaart.append(opties);
      if (!ctx.lokaal) {
        const tegen = ander(ctx.ik);
        kaart.append(el('p', 'zj-status', mijnKeuze !== null ? `Wachten op ${NAMEN[tegen]}…` : gekozen(tegen) ? `${NAMEN[tegen]} heeft al gekozen` : `${NAMEN[tegen]} denkt na…`));
      }
      scherm.append(kaart);
    } else {
      // Allebei gekozen: laten zien
      const zelfde = keuze.wout === keuze.davinia;
      const opties = el('div', 'zj-opties');
      [a, b].forEach((tekst, c) => {
        if (c === 1) opties.append(el('span', 'zj-of', 'of'));
        const o = el('div', 'zj-optie zj-uitslag' + (keuze.wout === c || keuze.davinia === c ? ' gekozen' : ''));
        o.append(el('span', '', tekst));
        const namen = el('span', 'zj-namen');
        ['wout', 'davinia'].filter((n) => keuze[n] === c).forEach((n) => namen.append(el('span', `zj-naam zj-${n}`, NAMEN[n])));
        o.append(namen);
        opties.append(o);
      });
      kaart.append(opties, el('p', 'zj-samen', zelfde ? ZELFDE : ANDERS));
      scherm.append(kaart, knop('knop', 'Volgende vraag', () => nieuweVraag(ctx)));
    }

    const onder = el('div', 'dw-onder');
    if (!gekozen('wout') && !gekozen('davinia')) onder.append(knop('uno-wissel', 'Andere vraag', () => nieuweVraag(ctx)));
    if (Kluis.open()) onder.append(knop('uno-wissel', `Niveau: ${s.niveau === -1 ? 'Mix' : ctx.NIVEAUS[s.niveau]} · wisselen`, () => ctx.zet((st) => { st.fase = 'niveau'; st.vraag = null; return st; })));
    onder.append(ctx.stopKnop());
    scherm.append(onder);
    ctx.wortel.append(scherm);
  }

  Koppel.spel({
    id: 'zjl',
    titel: 'Zou je liever',
    sub: 'Wat kiest de ander?',
    icoon: '🤔',
    intro: 'Twee keuzes, en daarna zien we wat de ander koos.',
    nieuwPotje: () => ({ fase: 'niveau', niveau: 0, vraag: null, keuze: {}, door: false, k: 0 }),
    teken,
    stop() { laatsteK = null; },
  });
})();
