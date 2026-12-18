/*
  KOPPELSPEL: PLEKKEN (verborgen, alleen na de code)
  ------------------------------------------------------------
  Een checklist met plekken, gedeeld en live via de database. Geen keuze
  één telefoon/online: we zien allebei dezelfde lijst.
  De vaste plekken staan versleuteld in geheim.js (prive/plekken.json).
  In de database (koppel/plekken/{id}) staat per afgevinkte of eigen plek
  één versleutelde tekst: { t: plek, eigen: 1 (alleen eigen plekken), af: datum of 0 }.
  Vaste plek uitvinken = die regel weg. Eigen plek weghalen = die regel weg.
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

    // Per tekst: is hij af, en welke regels horen erbij
    function staat(t) {
      const ids = Object.keys(regels).filter((id) => regels[id].t === t);
      const af = ids.map((id) => regels[id].af).filter(Boolean);
      return { ids, af: af.length ? Math.min(...af) : 0 };
    }
    function vink(t, eigen) {
      const s = staat(t);
      if (eigen) {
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
      const open = alleTeksten().filter((x) => !staat(x.t).af);
      if (!open.length) { ctx.api.toast('Alles al gedaan?! Voeg er maar een toe 😂'); return; }
      gekozen = open[Math.floor(Math.random() * open.length)].t;
      teken();
      requestAnimationFrame(() => scherm.querySelector('.pk-gekozen')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    });

    // Eigen plek toevoegen
    const form = el('form', 'pk-nieuw');
    const invoer = el('input', 'pk-invoer');
    invoer.type = 'text';
    invoer.maxLength = 80;
    invoer.placeholder = 'Eigen plek toevoegen';
    invoer.autocomplete = 'off';
    invoer.setAttribute('aria-label', 'Eigen plek');
    const voegToe = knop('knop pk-voeg', 'Toevoegen', () => {});
    voegToe.type = 'submit';
    form.append(invoer, voegToe);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const t = invoer.value.trim().replace(/\s+/g, ' ');
      if (!t) return;
      if (alleTeksten().some((x) => x.t.toLowerCase() === t.toLowerCase())) { ctx.api.toast('Die staat er al op 😁'); return; }
      voegToe.disabled = true;
      try { await schrijf({ t, eigen: 1, af: 0 }); invoer.value = ''; ctx.api.toast('Toegevoegd 👍'); } catch (err) { fout(); }
      voegToe.disabled = false;
    });

    scherm.append(kop, kiesKnop, filters, lijst, form, ctx.stopKnop('Terug'));
    wortel.append(scherm);

    function eigenTeksten() {
      const gezien = new Set();
      return Object.values(regels).filter((r) => r.eigen && !gezien.has(r.t) && gezien.add(r.t)).map((r) => ({ t: r.t, eigen: true }));
    }
    function alleTeksten() {
      const vast = groepen().flatMap((g) => g.plekken.map((t) => ({ t })));
      return vast.concat(eigenTeksten());
    }

    function rij(item) {
      const s = staat(item.t);
      const r = el('div', 'pk-rij' + (s.af ? ' af' : '') + (gekozen === item.t ? ' pk-gekozen' : ''));
      const b = knop('pk-plek', null, () => { if (gekozen === item.t && !s.af) gekozen = null; vink(item.t, item.eigen); });
      b.setAttribute('aria-pressed', String(Boolean(s.af)));
      b.append(el('span', 'pk-vink', s.af ? '✓' : ''), el('span', 'pk-tekst', item.t));
      if (s.af) b.append(el('span', 'pk-datum', datum(s.af)));
      r.append(b);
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
      const af = alle.filter((x) => staat(x.t).af).length;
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
      const past = (item) => filter === 'alles' || (filter === 'af') === Boolean(staat(item.t).af);
      const delen = groepen().map((g) => ({ naam: g.naam, items: g.plekken.map((t) => ({ t })) }));
      delen.push({ naam: 'Eigen plekken', items: eigenTeksten(), eigen: true });
      delen.forEach((g) => {
        const items = g.items.filter(past);
        if (!items.length && !(g.eigen && filter === 'alles')) return;
        const blok = el('div', 'pk-groep');
        const gaf = g.items.filter((x) => staat(x.t).af).length;
        const h = el('div', 'pk-groep-kop');
        h.append(el('span', '', g.naam), el('span', 'pk-groep-tel', g.items.length ? `${gaf}/${g.items.length}` : ''));
        blok.append(h);
        items.forEach((item) => blok.append(rij(item)));
        if (g.eigen && !g.items.length) blok.append(el('p', 'pk-leeg', 'Nog geen eigen plekken. Verzin er maar een 😁'));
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
        teken();
      };
      ref.on('value', luister);
    }).catch(() => {
      if (!bezig) return;
      lijst.textContent = '';
      lijst.append(el('p', 'dw-wacht', 'Geen verbinding. Probeer het zo nog eens 🥲'));
    });

    return () => {
      bezig = false;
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
