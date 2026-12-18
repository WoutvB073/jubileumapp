/*
  KOPPELSPEL: PLEKKEN (verborgen, alleen na de code)
  ------------------------------------------------------------
  Een checklist met plekken, gedeeld en live via de database. Geen keuze
  één telefoon/online: we zien allebei dezelfde lijst.
  De vaste plekken staan versleuteld in geheim.js (prive/plekken.json). Wat
  we toevoegen of aanpassen staat tussen de andere plekken (zie kaarten.js).
  In de database (koppel/plekken/{id}) staat per afgevinkte plek één
  versleutelde tekst: { t: plek, af: datum }. Uitvinken = die regel weg.
  Van vóór "Kaarten beheren" kunnen er nog regels met eigen: 1 zijn: die
  staan onder Eigen plekken.
*/
(function () {
  'use strict';

  const PAD = 'koppel/plekken';
  const MAAND = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
  const datum = (ms) => { const d = new Date(ms); return `${d.getDate()} ${MAAND[d.getMonth()]}`; };

  function open(ctx) {
    const { el, knop, wortel } = ctx;
    let bezig = true;
    let ref = null;
    let luister = null;
    let regels = {};          // id → { t, eigen, af }
    let filter = 'alles';
    let gekozen = null;       // tekst van de "kies er een"-plek
    let weg = null;           // eigen plek die op "Weg?" staat
    let ronde = 0;

    const groepen = () => (ctx.geheim() || []);

    /* ---------- database ---------- */
    async function schrijf(obj, id) {
      const db = (await Online.start()).db;
      const tekst = await Kluis.versleutel(obj);
      const r = id ? db.ref(`${PAD}/${id}`) : db.ref(PAD).push();
      await r.set(tekst);
    }
    async function haalWeg(ids) {
      const db = (await Online.start()).db;
      await Promise.all(ids.map((id) => db.ref(`${PAD}/${id}`).remove()));
    }
    const fout = () => ctx.api.toast('Dat lukte even niet. Heb je internet? 🥲');

    // Per plek: is hij af, en welke regels horen erbij (ook onder een vorige naam)
    function staat(item) {
      const namen = [item.t, ...(item.oud || [])];
      const ids = Object.keys(regels).filter((id) => namen.includes(regels[id].t));
      const af = ids.map((id) => regels[id].af).filter(Boolean);
      return { ids, af: af.length ? Math.min(...af) : 0 };
    }
    function vink(item) {
      const { t } = item;
      const s = staat(item);
      if (item.eigen) {
        const id = s.ids[0];
        return schrijf({ t, eigen: 1, af: s.af ? 0 : Date.now() }, id).catch(fout);
      }
      if (s.af) return haalWeg(s.ids).catch(fout);
      return schrijf({ t, af: Date.now() }).catch(fout);
    }

    /* ---------- tekenen ---------- */
    wortel.textContent = '';
    const scherm = el('div', 'os-scherm kp-scherm pk-scherm');
    const kop = el('div', 'pk-kop');
    const lijst = el('div', 'pk-lijst');
    lijst.append(el('p', 'dw-wacht', 'Even laden…'));
    const filters = el('div', 'pk-filters');
    const filterKnoppen = [['alles', 'Alles'], ['open', 'Nog te doen'], ['af', 'Gedaan']].map(([f, t]) => {
      const b = knop('pk-filter', t, () => { filter = f; teken(); });
      b.dataset.f = f;
      filters.append(b);
      return b;
    });
    const kiesKnop = knop('knop zacht pk-kies', '🎲 Kies er een voor ons', () => {
      const open = alleTeksten().filter((x) => !staat(x).af);
      if (!open.length) { ctx.api.toast('Alles al gedaan?! Voeg er maar een toe 😂'); return; }
      gekozen = open[Math.floor(Math.random() * open.length)].t;
      teken();
      requestAnimationFrame(() => scherm.querySelector('.pk-gekozen')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    });

    // Eigen plek toevoegen
    const form = el('form', 'pk-nieuw');
    const inGroep = el('select', 'kb-keuze');
    inGroep.setAttribute('aria-label', 'Bij welke groep');
    groepen().forEach((g, i) => { const o = el('option', '', g.naam); o.value = String(i); inGroep.append(o); });
    const invoer = el('input', 'pk-invoer');
    invoer.type = 'text';
    invoer.maxLength = 80;
    invoer.placeholder = 'Plek toevoegen';
    invoer.autocomplete = 'off';
    invoer.setAttribute('aria-label', 'Plek');
    const voegToe = knop('knop pk-voeg', 'Toevoegen', () => {});
    voegToe.type = 'submit';
    form.append(inGroep, invoer, voegToe);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const t = invoer.value.trim().replace(/\s+/g, ' ');
      if (!t) return;
      if (alleTeksten().some((x) => x.t.toLowerCase() === t.toLowerCase())) { ctx.api.toast('Die staat er al op 😁'); return; }
      voegToe.disabled = true;
      try { await Kaarten.voeg(`plekken-${inGroep.value}`, t); invoer.value = ''; ctx.api.toast('Toegevoegd 👍'); } catch (err) { fout(); }
      voegToe.disabled = false;
    });

    scherm.append(kop, kiesKnop, filters, lijst, form, ctx.stopKnop('Terug'));
    wortel.append(scherm);

    function eigenTeksten() {
      const gezien = new Set();
      return Object.values(regels).filter((r) => r.eigen && !gezien.has(r.t) && gezien.add(r.t)).map((r) => ({ t: r.t, eigen: true }));
    }
    const inDeGroep = (i) => (ctx.kaarten(`plekken-${i}`) || []).map((k) => ({ t: k.r, oud: k.oud, kaart: k }));
    function alleTeksten() {
      return groepen().flatMap((_, i) => inDeGroep(i)).concat(eigenTeksten());
    }

    function rij(item) {
      const s = staat(item);
      const r = el('div', 'pk-rij' + (s.af ? ' af' : '') + (gekozen === item.t ? ' pk-gekozen' : ''));
      const b = knop('pk-plek', null, () => { if (gekozen === item.t && !s.af) gekozen = null; vink(item); });
      b.setAttribute('aria-pressed', String(Boolean(s.af)));
      b.append(el('span', 'pk-vink', s.af ? '✓' : ''), el('span', 'pk-tekst', item.t));
      if (s.af) b.append(el('span', 'pk-datum', datum(s.af)));
      r.append(b);
      if (item.kaart) ctx.houdWeg(b, () => item.kaart);
      if (item.eigen) {
        const x = knop('pk-weg' + (weg === item.t ? ' zeker' : ''), weg === item.t ? 'Weg?' : '×', () => {
          if (weg !== item.t) { weg = item.t; teken(); return; }
          weg = null;
          haalWeg(s.ids).catch(fout);
        });
        x.setAttribute('aria-label', 'Plek weghalen');
        r.append(x);
      }
      return r;
    }

    function teken() {
      if (!bezig) return;
      const alle = alleTeksten();
      const af = alle.filter((x) => staat(x).af).length;
      self.__plekken = { regels, af, totaal: alle.length };   // voor tests
      kop.textContent = '';
      const balk = el('div', 'pk-balk');
      const vul = el('div', 'pk-vul');
      vul.style.width = `${alle.length ? (af / alle.length) * 100 : 0}%`;
      balk.append(vul);
      const over = alle.length - af;
      const zin = af === 0 ? 'Nog niks afgevinkt. Wat doen we hier eigenlijk 😂'
        : over === 0 ? 'Allemaal gedaan. Respect 🫡'
        : af < 10 ? 'Mooi begin 😁'
        : af < alle.length / 2 ? `Nog ${over} te gaan. Geen haast 😘`
        : `Meer dan de helft al 😍`;
      kop.append(el('div', 'pk-icoon', '📍'), el('h3', 'sier', 'Plekken'), el('p', 'pk-teller', `${af} van ${alle.length}`), balk, el('p', 'pk-zin', zin));
      filterKnoppen.forEach((b) => b.classList.toggle('aan', b.dataset.f === filter));

      lijst.textContent = '';
      const past = (item) => filter === 'alles' || (filter === 'af') === Boolean(staat(item).af);
      const delen = groepen().map((g, i) => ({ naam: g.naam, items: inDeGroep(i) }));
      delen.push({ naam: 'Eigen plekken', items: eigenTeksten() });
      delen.forEach((g) => {
        const items = g.items.filter(past);
        if (!items.length) return;
        const blok = el('div', 'pk-groep');
        const gaf = g.items.filter((x) => staat(x).af).length;
        const h = el('div', 'pk-groep-kop');
        h.append(el('span', '', g.naam), el('span', 'pk-groep-tel', g.items.length ? `${gaf}/${g.items.length}` : ''));
        blok.append(h);
        items.forEach((item) => blok.append(rij(item)));
        lijst.append(blok);
      });
    }

    /* ---------- live ---------- */
    Online.start().then(({ db }) => {
      if (!bezig) return;
      ref = db.ref(PAD);
      luister = async (snap) => {
        const mijn = ++ronde;
        const ruw = snap.val() || {};
        const uit = {};
        await Promise.all(Object.entries(ruw).map(async ([id, tekst]) => {
          const o = await Kluis.ontsleutel(tekst);
          if (o && typeof o.t === 'string') uit[id] = { t: o.t, eigen: Boolean(o.eigen), af: Number(o.af) || 0 };
        }));
        if (!bezig || mijn !== ronde) return;
        regels = uit;
        geladen = true;
        teken();
      };
      ref.on('value', luister);
    }).catch(() => {
      if (!bezig) return;
      lijst.textContent = '';
      lijst.append(el('p', 'dw-wacht', 'Geen verbinding. Probeer het zo nog eens 🥲'));
    });

    let geladen = false;
    const stopKaarten = Kaarten.bijWijziging(() => { if (geladen) teken(); });

    return () => {
      bezig = false;
      stopKaarten();
      if (ref && luister) ref.off('value', luister);
      delete self.__plekken;
    };
  }

  Koppel.spel({
    id: 'plekken',
    titel: 'Plekken',
    sub: 'Onze checklist',
    icoon: '📍',
    verborgen: true,
    modi: false,
    open,
  });
})();
