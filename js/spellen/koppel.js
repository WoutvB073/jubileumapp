/*
  SPEL: KOPPELSPELLEN (één tegel met een keuzescherm)
  ------------------------------------------------------------
  Spelletjes voor ons tweeën, op één telefoon (om de beurt) of online (ieder
  op de eigen telefoon, via OnlineSpel: kamercode, verdergaan, plaagknop).
  Geen punten, geen stand, geen records.

  Zonder code is alleen Soft te zien. Titel bovenin 3 seconden ingedrukt
  houden → code. Daarna zijn de andere niveaus en spellen er (zie kluis.js).
  Weg uit de Koppelspellen = weer op slot.

  Een spel meldt zich aan met Koppel.spel({
    id, titel, sub, icoon, verborgen (alleen na de code), intro,
    modi: false                  (geen keuze één telefoon/online: eigen scherm)
    open(kctx)                   (alleen bij modi: false)
    nieuwPotje(begint) -> extra velden voor de stand
    teken(kctx)                  tekent het spel in kctx.wortel
  });
  kctx = de ctx van OnlineSpel (online) of een eigen versie (één telefoon),
  aangevuld met: lokaal, NIVEAUS, inhoud(niveau), beideOpen, niveauKiezer(),
  stopKnop(), naamBalk(), houdWeg(element, kaart, daarna).
*/
(function () {
  'use strict';

  const NAMEN = { wout: 'Wout', davinia: 'Davinia' };
  const NIVEAUS = ['Soft', 'Hot', 'Hard', 'Extreem'];
  const VOLGORDE = ['dow', 'rad', 'zjl', 'plekken', 'standjes'];
  const defs = {};
  const spelers = {};    // online: per spel een OnlineSpel-speler

  let api = null;
  let wortel = null;
  let actief = null;      // { def, stop(), opnieuw() } als er een spel open is
  let weg = [];           // op te ruimen luisteraars
  let hubOpen = false;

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
  const ander = (n) => (n === 'wout' ? 'davinia' : 'wout');

  function leeg() {
    wortel.textContent = '';
    window.scrollTo(0, 0);
  }

  /* ---------- het keuzescherm ---------- */
  function toonHub() {
    stopActief();
    hubOpen = true;
    leeg();
    const open = Kluis.open();
    const hub = el('div', 'kp-hub' + (open ? ' kp-open' : ''));
    hub.append(el('p', 'kp-intro', 'Spelletjes voor ons tweeën. Op één telefoon of ieder op je eigen telefoon.'));
    const lijst = el('div', 'kp-lijst');
    VOLGORDE.forEach((id) => {
      const d = defs[id];
      const info = d || STANDAARD[id];
      if (info.verborgen && !open) return;
      const k = knop('kp-kaart' + (info.verborgen ? ' kp-geheim' : ''), null, () => d && kiesSpel(d));
      k.append(el('span', 'kp-icoon', info.icoon), el('span', 'kp-titel', info.titel), el('span', 'kp-sub', d ? info.sub : 'binnenkort'));
      if (!d) k.disabled = true;
      lijst.append(k);
    });
    hub.append(lijst);
    if (open) {
      hub.append(knop('knop zacht kb-open', '✏️ Kaarten beheren', () => { hubOpen = false; startEigen(Koppel.beheer); }));
      Kaarten.begin();
    }
    if (open) hub.append(knop('uno-wissel kp-slot', '🔒 Weer op slot', () => Kluis.opSlot()));
    wortel.append(hub);
  }

  // Wat op het keuzescherm staat zolang een spel nog niet gebouwd is
  const STANDAARD = {
    dow: { titel: 'Doen of waarheid', sub: '', icoon: '🎭' },
    rad: { titel: 'Het Rad', sub: '', icoon: '🎡' },
    zjl: { titel: 'Zou je liever', sub: '', icoon: '🤔' },
    plekken: { titel: 'Plekken', sub: '', icoon: '📍', verborgen: true },
    standjes: { titel: 'Standjes', sub: '', icoon: '✨', verborgen: true },
  };

  function kiesSpel(d) {
    hubOpen = false;
    if (d.modi === false) return startEigen(d);
    leeg();
    const k = el('div', 'quiz-uitslag-kaart uno-start');
    k.append(
      el('h3', 'sier', d.titel),
      el('p', 'quiz-slot', d.intro),
      knop('knop', 'Op één telefoon', () => startLokaal(d)),
      knop('knop zacht', 'Online, ieder op je eigen telefoon', () => startOnline(d)),
      knop('uno-wissel', 'Terug', toonHub),
    );
    wortel.append(k);
  }

  function stopActief() {
    if (actief) {
      const a = actief;
      actief = null;
      try { a.stop(); } catch (e) { console.warn(e); }
    }
  }

  /* ---------- extra's voor elk spel ---------- */
  function inhoud(id, niveau) {
    if (!niveau) return (api.content.koppel || {})[id] || null;
    const g = Kluis.inhoud();
    return g && g[id] ? g[id][niveau] || null : null;
  }

  // Een kaart weghalen tijdens het spelen: 1 seconde ingedrukt houden (alleen na
  // de code, en nergens zichtbaar). kaart() = de kaart die er ligt, opWeg() = wat
  // er daarna moet gebeuren.
  let houdKlok = null;
  const houdLos = () => { clearTimeout(houdKlok); houdKlok = null; };
  ['pointerup', 'pointercancel'].forEach((n) => window.addEventListener(n, houdLos, true));
  function houdWeg(doel, kaart, opWeg) {
    if (!Kluis.open()) return;
    let begin = null;
    let gehouden = false;
    doel.classList.add('kp-houd');
    doel.__houd = { kaart, opWeg };
    doel.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      houdLos();
      gehouden = false;
      begin = { x: e.clientX, y: e.clientY };
      houdKlok = setTimeout(() => {
        houdKlok = null;
        const k = kaart();
        if (!k || !Kluis.open()) return;
        // Is het scherm intussen opnieuw getekend? Dan moet dezelfde kaart er nog liggen
        const nu = doel.isConnected ? doel : [...document.querySelectorAll('.kp-houd')].find((x) => {
          const y = x.__houd && x.__houd.kaart();
          return y && y.g === k.g && y.id === k.id;
        });
        if (!nu) return;
        gehouden = true;
        vraagWeg(k, nu.__houd.opWeg);
      }, 1000);
    });
    doel.addEventListener('pointermove', (e) => { if (houdKlok && begin && Math.hypot(e.clientX - begin.x, e.clientY - begin.y) > 12) houdLos(); });
    doel.addEventListener('contextmenu', (e) => e.preventDefault());
    // Na het indrukken telt loslaten niet als tik (bijvoorbeeld op een keuze)
    doel.addEventListener('click', (e) => { if (gehouden) { gehouden = false; e.preventDefault(); e.stopPropagation(); } }, true);
  }
  function vraagWeg(kaart, opWeg) {
    if (document.querySelector('.kp-pin')) return;
    const scherm = el('div', 'kp-pin kp-weg');
    const blok = el('div', 'kp-pin-kaart');
    const sluit = () => scherm.remove();
    const weg = knop('knop', 'Verwijder deze kaart', async () => {
      if (!weg.classList.contains('zeker')) { weg.classList.add('zeker'); weg.textContent = 'Zeker?'; return; }
      weg.disabled = true;
      try {
        await Kaarten.haalWeg(kaart);
        // Even wachten tot hij ook uit de stapel is
        for (let i = 0; i < 40 && (Kaarten.lijst(kaart.g) || []).some((x) => x.id === kaart.id); i++) await new Promise((r) => setTimeout(r, 50));
      } catch (e) {
        console.warn(e);
        if (api) api.toast('Dat lukte even niet. Heb je internet? 🥲');
        sluit();
        return;
      }
      sluit();
      if (!api) return;
      api.toast('Verwijderd 👍');
      if (actief && opWeg) opWeg();
    });
    blok.append(weg, knop('knop zacht', 'Annuleren', sluit));
    scherm.append(blok);
    // Het loslaten van het indrukken is nog geen tik op dit blok: eerst opnieuw drukken
    let gedrukt = false;
    scherm.addEventListener('pointerdown', () => { gedrukt = true; });
    scherm.addEventListener('click', (e) => {
      if (!gedrukt && e.detail > 0) { e.preventDefault(); e.stopPropagation(); }
      else if (e.target === scherm) sluit();
    }, true);
    document.body.append(scherm);
  }

  function vulAan(d, ctx, lokaal) {
    const s = ctx.stand || {};
    const open = s.open || {};
    const beideOpen = lokaal ? Kluis.open() : Kluis.open() && open.wout === true && open.davinia === true;
    return Object.assign(ctx, {
      lokaal, NIVEAUS, beideOpen, el, knop, ander, houdWeg,
      inhoud: (niveau) => inhoud(d.id, niveau),
      geheim: () => (Kluis.inhoud() || {})[d.id] || null,
      // Kaarten van een groep (zie kaarten.js). Onze eigen kaarten doen alleen mee
      // als iedereen die meedoet de code heeft, anders kan de ander ze niet lezen.
      kaarten: (groep) => Kaarten.lijst(groep, beideOpen),
      // Niveau kiezen: zonder code alleen een Begin-knop (Soft), met code
      // Soft t/m Extreem (+ Mix). Online pas als we allebei de code hebben.
      niveauKiezer({ mix, opKies, begin = 'Beginnen' }) {
        const blok = el('div', 'kp-niveaus');
        if (!Kluis.open()) {
          blok.append(knop('knop', begin, () => opKies(0)));
          return blok;
        }
        blok.append(el('p', 'kp-niveau-vraag', 'Welk niveau?'));
        const rij = el('div', 'kp-niveau-rij');
        const opties = NIVEAUS.map((n, i) => [i, n]);
        if (mix) opties.push([-1, 'Mix']);
        opties.forEach(([i, n]) => {
          const b = knop(`kp-niveau kp-n${i < 0 ? 'mix' : i}`, n, () => opKies(i));
          if (i !== 0 && !beideOpen) b.disabled = true;
          rij.append(b);
        });
        blok.append(rij);
        if (!beideOpen) blok.append(el('p', 'kp-wacht-code', `${NAMEN[ander(ctx.ik)]} moet de code nog invullen`));
        return blok;
      },
      // Welke niveaus doen mee bij Mix
      mixNiveaus: () => (beideOpen ? [0, 1, 2, 3] : [0]),
      naamBalk() {
        if (!lokaal) return ctx.bovenbalk();
        const b = el('div', 'uno-tegen os-boven kp-balk');
        b.append(el('div', 'uno-naam', 'Wout en Davinia · op één telefoon'));
        return b;
      },
      stopKnop(tekst = 'Stoppen') {
        return knop('uno-wissel kp-stop', tekst, () => {
          if (!lokaal) Online.onthoud('koppel-' + d.id, null);
          toonHub();
        });
      },
    });
  }

  // Online: de stand onthoudt wie de code heeft ingevuld (alleen true/false)
  function deelOpen(ctx) {
    const s = ctx.stand;
    if (!s || s.status !== 'spel') return;
    const nu = Kluis.open();
    if (Boolean((s.open || {})[ctx.ik]) === nu) return;
    ctx.zet((st) => {
      st.open = st.open || {};
      st.open[ctx.ik] = nu;
      return st;
    });
  }

  function tekenSpel(d, ctx, lokaal) {
    const k = vulAan(d, ctx, lokaal);
    if (!lokaal) deelOpen(k);
    // Verborgen spel online: pas beginnen als we allebei de code hebben
    if (d.verborgen && !k.beideOpen) {
      const w = el('div', 'quiz-uitslag-kaart uno-start');
      w.append(k.naamBalk());
      if (Kluis.open()) w.append(el('h3', 'sier', 'Even wachten'), el('p', 'quiz-slot', `${NAMEN[ander(k.ik)]} moet de code nog invullen.`));
      else w.append(el('p', 'quiz-slot', 'Even wachten…'));
      w.append(k.stopKnop());
      k.wortel.textContent = '';
      k.wortel.append(w);
      return;
    }
    d.teken(k);
  }

  function basisStand(d, begint) {
    return Object.assign({ status: 'spel', begint, beurt: begint, potje: 1, open: {} }, d.nieuwPotje ? d.nieuwPotje(begint) : {});
  }

  /* ---------- op één telefoon ---------- */
  function startLokaal(d) {
    stopActief();
    const begint = Math.random() < 0.5 ? 'wout' : 'davinia';
    let stand = basisStand(d, begint);
    let bezig = true;
    const ctx = () => ({
      stand, ik: stand.beurt, tegen: ander(stand.beurt), code: null, wortel, api, NAMEN,
      online: true, el, knop,
      nu: () => Date.now(),
      zet(fn) {
        const uit = fn(JSON.parse(JSON.stringify(stand)));
        if (uit !== undefined) { stand = uit; setTimeout(teken, 0); }
        return Promise.resolve({ committed: uit !== undefined, snapshot: { val: () => stand } });
      },
      opnieuw: () => teken(),
      naGebaar() {},
    });
    function teken() {
      if (!bezig) return;
      self.__koppelLokaal = stand;   // voor tests
      leeg();
      try { tekenSpel(d, ctx(), true); } catch (e) { console.error(e); api.toast('Dit spelletje doet even raar 🥲'); }
    }
    actief = { def: d, stop() { bezig = false; if (d.stop) d.stop(); }, opnieuw: teken };
    teken();
  }

  /* ---------- online ---------- */
  function startOnline(d) {
    stopActief();
    if (!self.Online || !self.OnlineSpel) { api.toast('De online verbinding kon niet laden.'); return; }
    const sp = spelers[d.id];
    let laatsteCtx = null;
    sp.__teken = (ctx) => { laatsteCtx = ctx; tekenSpel(d, ctx, false); };
    actief = {
      def: d,
      stop() { sp.stop(); },
      opnieuw() { if (laatsteCtx && laatsteCtx.opnieuw) laatsteCtx.opnieuw(); },
    };
    sp.start(wortel, Object.assign({}, api, { terug: toonHub }));
  }

  /* ---------- eigen scherm (Plekken) ---------- */
  function startEigen(d) {
    stopActief();
    leeg();
    const k = vulAan(d, { stand: {}, ik: null, wortel, api, NAMEN }, true);
    const stop = d.open(k) || (() => {});
    actief = { def: d, stop, opnieuw: () => { stop(); startEigen(d); } };
  }

  /* ---------- de code ---------- */
  function vraagCode() {
    if (document.querySelector('.kp-pin')) return;
    const scherm = el('div', 'kp-pin');
    const kaart = el('div', 'kp-pin-kaart');
    const invoer = el('input', 'kp-pin-invoer');
    invoer.type = 'text';
    invoer.inputMode = 'numeric';
    invoer.autocomplete = 'off';
    invoer.spellcheck = false;
    invoer.maxLength = 12;
    invoer.setAttribute('autocorrect', 'off');
    invoer.setAttribute('aria-label', 'Code');
    const melding = el('p', 'kp-pin-melding');
    const sluit = () => { invoer.blur(); scherm.remove(); };
    const ok = knop('knop', 'Openen', async () => {
      const code = invoer.value.trim();
      if (!code) return;
      ok.disabled = true;
      melding.textContent = '';
      const goed = await Kluis.ontgrendel(code);
      ok.disabled = false;
      if (goed) sluit();
      else { melding.textContent = 'Onjuiste code'; invoer.value = ''; invoer.focus(); }
    });
    invoer.addEventListener('keydown', (e) => { if (e.key === 'Enter') ok.click(); });
    kaart.append(el('h3', 'sier', 'Code'), invoer, melding, ok, knop('knop zacht', 'Annuleren', sluit));
    scherm.append(kaart);
    scherm.addEventListener('click', (e) => { if (e.target === scherm) sluit(); });
    document.body.append(scherm);
    setTimeout(() => invoer.focus(), 50);
  }

  // Titel bovenin 3 seconden ingedrukt houden. Geen zichtbare aanwijzing.
  function luisterNaarTitel() {
    const titel = document.getElementById('spel-titel');
    if (!titel) return;
    titel.classList.add('kp-titel-houd');
    let klok = null;
    const los = () => { clearTimeout(klok); klok = null; };
    const druk = (e) => {
      if (e.button > 0) return;
      los();
      klok = setTimeout(() => { klok = null; vraagCode(); }, 3000);
    };
    const geen = (e) => e.preventDefault();
    titel.addEventListener('pointerdown', druk);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => titel.addEventListener(t, los));
    titel.addEventListener('contextmenu', geen);
    weg.push(() => {
      los();
      titel.classList.remove('kp-titel-houd');
      titel.removeEventListener('pointerdown', druk);
      ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => titel.removeEventListener(t, los));
      titel.removeEventListener('contextmenu', geen);
    });
  }

  function opKluis() {
    if (!api) return;
    document.querySelectorAll('.kp-weg').forEach((p) => p.remove());
    if (hubOpen) return toonHub();
    if (!actief) return;
    // Op slot terwijl er een verborgen spel open is: terug naar het keuzescherm
    if (!Kluis.open() && actief.def.verborgen) return toonHub();
    actief.opnieuw();
  }

  // Een kaart toegevoegd, aangepast of verwijderd (hier of op de andere telefoon):
  // het open spel opnieuw tekenen, maar niet midden in een gebaar of het draaien
  let kaartKlok = null;
  function opKaarten() {
    clearTimeout(kaartKlok);
    if (!actief || actief.def.modi === false) return;   // Plekken en Beheren luisteren zelf
    if (actief.def.druk && actief.def.druk()) { kaartKlok = setTimeout(opKaarten, 500); return; }
    actief.opnieuw();
  }

  /* ---------- aanmelden ---------- */
  function spel(d) {
    defs[d.id] = d;
    if (d.modi === false || !self.OnlineSpel) return;
    const sp = OnlineSpel.maak({
      id: 'koppel-' + d.id,
      naam: d.titel,
      modus: 'vrij',
      zelf: true,
      intro: d.intro + ' Je speelt als {ik}.',
      wachtUitleg: `Koppelspellen, dan ${d.titel}, dan Online`,
      terug: () => toonHub(),
      nieuwPotje: (begint) => basisStand(d, begint),
      teken: (ctx) => sp.__teken && sp.__teken(ctx),
      bezigMetGebaar: d.bezigMetGebaar,
      stop: d.stop,
    });
    spelers[d.id] = sp;
  }

  Spellen.registreer({
    id: 'koppel',
    start(doel, spelApi) {
      api = spelApi;
      wortel = doel;
      luisterNaarTitel();
      weg.push(houdLos, Kluis.bijWijziging(opKluis), Kaarten.bijWijziging(opKaarten), () => clearTimeout(kaartKlok));
      toonHub();
    },
    stop() {
      stopActief();
      hubOpen = false;
      weg.forEach((f) => f());
      weg = [];
      document.querySelectorAll('.kp-pin').forEach((p) => p.remove());
      Kluis.opSlot();
      api = null;
    },
  });

  self.Koppel = { spel, NIVEAUS, NAMEN };
})();
