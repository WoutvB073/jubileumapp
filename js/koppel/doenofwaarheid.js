/*
  KOPPELSPEL: DOEN OF WAARHEID
  ------------------------------------------------------------
  Om de beurt kies je Doen of Waarheid en krijg je een kaart. "Gedaan" = de
  ander is aan de beurt, "Volgende" = een andere kaart (mag altijd). Kaarten
  met een tijd krijgen een timer. Niveau vooraf kiezen, of Mix.
  Kaarten komen pas terug als alle kaarten van dat niveau geweest zijn
  (per telefoon bijgehouden). Via de database gaan alleen nummers.
  Kaartvorm: zie content.js bij koppel.dow ('W:', 'D:', '30|'). In de tekst
  wordt {A} de naam van wie aan de beurt is, en {B} de naam van de ander.
*/
(function () {
  'use strict';

  const SOORT = { w: 'Waarheid', d: 'Doen' };
  const STAPEL = 'jubileum.stapel.koppel-dow-';
  let klok = null;
  let getoond = null;      // welke kaart al gemarkeerd is (k)
  let laatsteK = null;     // voor de omdraai-animatie

  function lees(kaart) {
    const m = /^(?:([WD]):)?(?:(\d+)\|)?([\s\S]*)$/.exec(kaart || '');
    return { wie: m[1] || null, tijd: m[2] ? Number(m[2]) : 0, tekst: m[3] };
  }
  const metNamen = (ctx, tekst, wie) => tekst
    .replace(/\{A\}/g, ctx.NAMEN[wie])
    .replace(/\{B\}/g, ctx.NAMEN[wie === 'wout' ? 'davinia' : 'wout']);
  function lijstVan(ctx, niveau, soort) {
    const d = ctx.inhoud(niveau);
    return d ? d[soort === 'w' ? 'waarheid' : 'doen'] || null : null;
  }

  /* ---------- stapel zonder herhaling ---------- */
  function gehad(sleutel) {
    try { return new Set(JSON.parse(localStorage.getItem(STAPEL + sleutel)) || []); } catch (e) { return new Set(); }
  }
  function bewaar(sleutel, lijst) {
    try { localStorage.setItem(STAPEL + sleutel, JSON.stringify(lijst)); } catch (e) { /* niets */ }
  }
  function trek(lijst, sleutel, wie) {
    const letter = wie === 'wout' ? 'W' : 'D';
    const past = (i) => { const w = lees(lijst[i]).wie; return !w || w === letter; };
    const weg = gehad(sleutel);
    let over = lijst.map((_, i) => i).filter((i) => !weg.has(i) && past(i));
    if (!over.length) {
      // Alles voor deze persoon geweest: die kaarten opnieuw (die van de ander blijven liggen)
      bewaar(sleutel, [...weg].filter((i) => lijst[i] !== undefined && !past(i)));
      over = lijst.map((_, i) => i).filter(past);
    }
    return over[Math.floor(Math.random() * over.length)];
  }
  function markeer(sleutel, i, totaal) {
    const weg = gehad(sleutel);
    weg.add(i);
    bewaar(sleutel, weg.size >= totaal ? [] : [...weg]);
  }

  /* ---------- zetten ---------- */
  function kies(ctx, soort) {
    const mix = ctx.mixNiveaus();
    return ctx.zet((s) => {
      if (s.fase !== 'kiezen' && s.fase !== 'kaart') return undefined;
      const n = s.niveau === -1 ? mix[Math.floor(Math.random() * mix.length)] : s.niveau;
      const lijst = lijstVan(ctx, n, soort);
      if (!lijst || !lijst.length) return undefined;
      const k = (s.k || 0) + 1;
      s.kaart = { s: soort, n, i: trek(lijst, `${soort}-${n}`, s.beurt), k };
      s.k = k;
      s.fase = 'kaart';
      s.timer = 0;
      return s;
    });
  }
  const gedaan = (ctx) => ctx.zet((s) => {
    if (s.fase !== 'kaart') return undefined;
    s.beurt = s.beurt === 'wout' ? 'davinia' : 'wout';
    s.fase = 'kiezen';
    s.kaart = null;
    s.timer = 0;
    return s;
  });
  const startTimer = (ctx) => ctx.zet((s) => { if (s.fase !== 'kaart') return undefined; s.timer = ctx.nu(); return s; });
  const niveauKiezen = (ctx) => ctx.zet((s) => { s.fase = 'niveau'; s.kaart = null; s.timer = 0; return s; });

  /* ---------- tekenen ---------- */
  function teken(ctx) {
    clearInterval(klok);
    const { stand: s, el, knop, NAMEN } = ctx;
    const mijn = ctx.lokaal || s.beurt === ctx.ik;
    ctx.wortel.textContent = '';
    const scherm = el('div', 'os-scherm kp-scherm dw-scherm');
    scherm.append(ctx.naamBalk());

    if (s.fase === 'niveau') {
      const k = el('div', 'quiz-uitslag-kaart dw-start');
      k.append(
        el('h3', 'sier', 'Doen of waarheid'),
        el('p', 'quiz-slot', 'Om de beurt kies je Doen of Waarheid. Geen zin of geen spullen in huis? Dan klik je gewoon door.'),
        ctx.niveauKiezer({
          mix: true,
          opKies: (n) => ctx.zet((st) => { st.niveau = n; st.fase = 'kiezen'; return st; }),
        }),
      );
      scherm.append(k, ctx.stopKnop());
      ctx.wortel.append(scherm);
      return;
    }

    // Wie is er aan de beurt
    const wie = NAMEN[s.beurt];
    const balk = el('div', 'uno-beurt dw-beurt' + (mijn ? ' mijn' : ''));
    balk.textContent = ctx.lokaal ? `${wie} is aan de beurt` : mijn ? 'Jij bent aan de beurt' : `${wie} is aan de beurt`;
    scherm.append(balk);

    if (s.fase === 'kiezen') {
      if (mijn) {
        const rij = el('div', 'dw-keuzes');
        const b1 = knop('dw-keuze dw-w', null, () => kies(ctx, 'w'));
        b1.append(el('span', 'dw-keuze-icoon', '💬'), el('span', '', 'Waarheid'));
        const b2 = knop('dw-keuze dw-d', null, () => kies(ctx, 'd'));
        b2.append(el('span', 'dw-keuze-icoon', '⚡'), el('span', '', 'Doen'));
        rij.append(b1, b2);
        scherm.append(rij);
      } else {
        scherm.append(el('p', 'dw-wacht', `${wie} kiest…`));
      }
    } else if (s.fase === 'kaart' && s.kaart) {
      const lijst = lijstVan(ctx, s.kaart.n, s.kaart.s);
      const kaart = lijst ? lees(lijst[s.kaart.i]) : null;
      if (lijst && getoond !== `${s.potje}:${s.kaart.k}`) {
        getoond = `${s.potje}:${s.kaart.k}`;
        markeer(`${s.kaart.s}-${s.kaart.n}`, s.kaart.i, lijst.length);
      }
      const nieuw = laatsteK !== s.kaart.k;
      laatsteK = s.kaart.k;
      const k = el('div', `dw-kaart dw-${s.kaart.s}${nieuw ? ' nieuw' : ''}`);
      const kop = el('div', 'dw-kop');
      kop.append(el('span', 'dw-soort', SOORT[s.kaart.s]));
      if (Kluis.open()) kop.append(el('span', `kp-label kp-n${s.kaart.n}`, ctx.NIVEAUS[s.kaart.n]));
      k.append(kop, el('p', 'dw-tekst', kaart ? metNamen(ctx, kaart.tekst, s.beurt) : 'Even wachten…'));
      // Timer
      if (kaart && kaart.tijd) {
        const tijd = el('div', 'dw-timer');
        if (!s.timer) {
          tijd.append(knop('dw-timer-knop', `⏱ Start ${kaart.tijd < 60 ? kaart.tijd + ' seconden' : kaart.tijd / 60 + (kaart.tijd === 60 ? ' minuut' : ' minuten')}`, () => startTimer(ctx)));
        } else {
          const getal = el('span', 'dw-timer-getal');
          const balkje = el('span', 'dw-timer-balk');
          const vul = el('i');
          balkje.append(vul);
          tijd.append(getal, balkje);
          let getrild = false;
          const bij = () => {
            const over = Math.max(0, kaart.tijd - (ctx.nu() - s.timer) / 1000);
            getal.textContent = over > 0 ? `${Math.ceil(over)}` : 'Tijd! ⏰';
            vul.style.width = `${(over / kaart.tijd) * 100}%`;
            tijd.classList.toggle('klaar', over <= 0);
            if (over <= 0) {
              clearInterval(klok);
              if (!getrild && navigator.vibrate) { getrild = true; navigator.vibrate(300); }
            }
          };
          bij();
          klok = setInterval(bij, 200);
        }
        k.append(tijd);
      }
      scherm.append(k);
      const knoppen = el('div', 'dw-knoppen');
      knoppen.append(knop('knop', 'Gedaan', () => gedaan(ctx)), knop('knop zacht', 'Volgende', () => kies(ctx, s.kaart.s)));
      scherm.append(knoppen);
    }

    // Niveau en stoppen
    const onder = el('div', 'dw-onder');
    if (Kluis.open()) onder.append(knop('uno-wissel', `Niveau: ${s.niveau === -1 ? 'Mix' : ctx.NIVEAUS[s.niveau]} · wisselen`, () => niveauKiezen(ctx)));
    onder.append(ctx.stopKnop());
    scherm.append(onder);
    ctx.wortel.append(scherm);
  }

  Koppel.spel({
    id: 'dow',
    titel: 'Doen of waarheid',
    sub: 'Om de beurt, kies maar',
    icoon: '🎭',
    intro: 'Om de beurt kies je Doen of Waarheid. Doorklikken mag altijd.',
    nieuwPotje: () => ({ fase: 'niveau', niveau: 0, kaart: null, timer: 0, k: 0 }),
    teken,
    stop() { clearInterval(klok); laatsteK = null; },
  });
})();
