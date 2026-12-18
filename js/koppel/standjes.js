/*
  KOPPELSPEL: STANDJES-KRASKAART (verborgen, alleen na de code)
  ------------------------------------------------------------
  Een kraskaart: met je vinger krassen, eronder een standje met een korte
  uitleg (geen plaatjes). Daarna "Gedaan" (gaat in de verzameling) of
  "Nieuwe kaart". Op één telefoon of online (allebei dezelfde kaart,
  ieder krast op de eigen telefoon).
  De standjes staan versleuteld in geheim.js (prive/standjes.json), en wat we
  zelf toevoegen of aanpassen in de database (zie kaarten.js).
  De verzameling is gedeeld: koppel/standjes/{pushId} = versleuteld { t: naam, af: datum }.
  Via de kamer gaan alleen kaartnummers.
*/
(function () {
  'use strict';

  const PAD = 'koppel/standjes';
  const STAPEL = 'jubileum.stapel.koppel-standjes';
  const MAAND = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
  const datum = (ms) => { const d = new Date(ms); return `${d.getDate()} ${MAAND[d.getMonth()]}`; };

  let kras = null;          // { k, houder, canvas, klaar } van de kaart die nu ligt
  let krassen = false;      // vinger op het scherm
  let laatsteCtx = null;
  let verzameling = {};     // id → { t, af }
  let ref = null;
  let luister = null;
  let ronde = 0;
  let toonLijst = false;

  /* ---------- verzameling (database) ---------- */
  function luisterMee() {
    if (ref) return;
    Online.start().then(({ db }) => {
      if (ref || !laatsteCtx) return;
      ref = db.ref(PAD);
      luister = async (snap) => {
        const mijn = ++ronde;
        const ruw = snap.val() || {};
        const uit = {};
        await Promise.all(Object.entries(ruw).map(async ([id, tekst]) => {
          const o = await Kluis.ontsleutel(tekst);
          if (o && typeof o.t === 'string') uit[id] = { t: o.t, af: Number(o.af) || 0 };
        }));
        if (mijn !== ronde) return;
        verzameling = uit;
        hertekenen();
      };
      ref.on('value', luister);
    }).catch(() => {});
  }
  function gedaanNamen() {
    const m = new Map();
    Object.values(verzameling).forEach((r) => { if (!m.has(r.t) || r.af < m.get(r.t)) m.set(r.t, r.af); });
    return m;
  }
  // Wanneer gedaan (0 = nog niet); een standje kan intussen anders heten
  function gedaanOp(x, gedaan) {
    const tijden = [x.r.n, ...(x.oud || [])].map((n) => gedaan.get(n)).filter(Boolean);
    return tijden.length ? Math.min(...tijden) : 0;
  }
  async function zetInVerzameling(x) {
    const naam = x.r.n;
    if (gedaanOp(x, gedaanNamen())) return;
    const db = (await Online.start()).db;
    await db.ref(PAD).push().set(await Kluis.versleutel({ t: naam, af: Date.now() }));
  }
  function hertekenen() {
    if (!laatsteCtx) return;
    if (krassen) return;
    if (laatsteCtx.opnieuw) laatsteCtx.opnieuw();
  }

  /* ---------- kaart trekken ---------- */
  function trek(lijst) {
    let weg;
    try { weg = new Set(JSON.parse(localStorage.getItem(STAPEL)) || []); } catch (e) { weg = new Set(); }
    const gedaan = gedaanNamen();
    const alle = lijst.map((x) => x.id);
    const af = new Set(lijst.filter((x) => gedaanOp(x, gedaan)).map((x) => x.id));
    // Eerst wat we nog niet gedaan én nog niet gezien hebben, dan wat we nog niet gedaan hebben, dan alles
    let kies = alle.filter((i) => !weg.has(i) && !af.has(i));
    if (!kies.length) kies = alle.filter((i) => !af.has(i));
    if (!kies.length) kies = alle.filter((i) => !weg.has(i));
    if (!kies.length) { weg = new Set(); kies = alle; }
    const i = kies[Math.floor(Math.random() * kies.length)];
    weg.add(i);
    try { localStorage.setItem(STAPEL, JSON.stringify(alle.every((id) => weg.has(id)) ? [] : [...weg])); } catch (e) { /* niets */ }
    return i;
  }
  // Met 'na': alleen als die kaart er nog ligt (allebei de telefoons proberen het)
  function nieuweKaart(ctx, na) {
    const lijst = ctx.kaarten('standjes');
    if (!lijst || !lijst.length) return null;
    const i = trek(lijst);
    return ctx.zet((s) => {
      if (na !== undefined && (s.kaart ? s.kaart.k : 0) !== na) return undefined;
      const k = (s.k || 0) + 1;
      s.kaart = { i, k };
      s.k = k;
      return s;
    });
  }

  /* ---------- het kraslaagje ---------- */
  function maakKras(k, opKlaar) {
    const houder = document.createElement('div');
    houder.className = 'sk-laag';
    const canvas = document.createElement('canvas');
    canvas.className = 'sk-canvas';
    houder.append(canvas);
    const st = { k, houder, canvas, klaar: false };
    let c2 = null;
    let vorige = null;
    let stappen = 0;
    let schilfers = 0;

    function bedek() {
      const r = houder.getBoundingClientRect();
      if (!r.width) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      c2 = canvas.getContext('2d', { willReadFrequently: true });
      c2.scale(dpr, dpr);
      const g = c2.createLinearGradient(0, 0, r.width, r.height);
      g.addColorStop(0, '#e9c46a');
      g.addColorStop(0.45, '#f4d98b');
      g.addColorStop(0.55, '#d9a94e');
      g.addColorStop(1, '#f1cf7a');
      c2.fillStyle = g;
      c2.fillRect(0, 0, r.width, r.height);
      // Glinsters
      for (let i = 0; i < 70; i++) {
        c2.fillStyle = `rgba(255,255,255,${0.25 + Math.random() * 0.5})`;
        c2.beginPath();
        c2.arc(Math.random() * r.width, Math.random() * r.height, Math.random() * 1.8 + 0.4, 0, Math.PI * 2);
        c2.fill();
      }
      c2.fillStyle = 'rgba(110, 60, 20, 0.75)';
      c2.textAlign = 'center';
      c2.textBaseline = 'middle';
      c2.font = '800 24px Nunito, system-ui, sans-serif';
      c2.fillText('✨ Kras hier ✨', r.width / 2, r.height / 2 - 12);
      c2.font = '700 15px Nunito, system-ui, sans-serif';
      c2.fillText('met je vinger', r.width / 2, r.height / 2 + 18);
      c2.globalCompositeOperation = 'destination-out';
      c2.lineCap = 'round';
      c2.lineJoin = 'round';
      c2.lineWidth = 38;
      st.bedekt = true;
      return true;
    }
    st.bedek = bedek;

    function punt(e) {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    function schilfer(p) {
      if (schilfers > 14) return;
      schilfers++;
      const s = document.createElement('i');
      s.className = 'sk-schilfer';
      s.style.left = `${p.x}px`;
      s.style.top = `${p.y}px`;
      s.style.setProperty('--dx', `${(Math.random() - 0.5) * 60}px`);
      s.style.setProperty('--draai', `${Math.random() * 360}deg`);
      houder.append(s);
      setTimeout(() => { s.remove(); schilfers--; }, 700);
    }
    function hoeveelWeg() {
      const { width: w, height: h } = canvas;
      const d = c2.getImageData(0, 0, w, h).data;
      let weg = 0, n = 0;
      for (let i = 3; i < d.length; i += 4 * 23) { n++; if (d[i] < 40) weg++; }
      return n ? weg / n : 0;
    }
    function klaar() {
      if (st.klaar) return;
      st.klaar = true;
      krassen = false;   // anders wacht het hertekenen op het loslaten
      houder.classList.add('weg');
      if (navigator.vibrate) navigator.vibrate(30);
      setTimeout(opKlaar, 350);
    }
    function trek(e) {
      if (!c2 || st.klaar) return;
      const p = punt(e);
      c2.beginPath();
      c2.moveTo((vorige || p).x, (vorige || p).y);
      c2.lineTo(p.x + 0.01, p.y);
      c2.stroke();
      vorige = p;
      if (Math.random() < 0.35) schilfer(p);
      if (++stappen % 6 === 0 && hoeveelWeg() > 0.55) klaar();
    }
    canvas.addEventListener('pointerdown', (e) => {
      if (st.klaar) return;
      if (!c2 && !bedek()) return;
      krassen = true;
      canvas.setPointerCapture(e.pointerId);
      vorige = null;
      trek(e);
    });
    canvas.addEventListener('pointermove', (e) => { if (krassen) trek(e); });
    const los = () => {
      if (!krassen) return;
      krassen = false;
      vorige = null;
      if (c2 && !st.klaar && hoeveelWeg() > 0.55) klaar();
      if (laatsteCtx && laatsteCtx.naGebaar) laatsteCtx.naGebaar();
    };
    canvas.addEventListener('pointerup', los);
    canvas.addEventListener('pointercancel', los);
    return st;
  }

  /* ---------- tekenen ---------- */
  function teken(ctx) {
    laatsteCtx = ctx;
    luisterMee();
    const { stand: s, el, knop } = ctx;
    const lijst = ctx.kaarten('standjes');
    ctx.wortel.textContent = '';
    const scherm = el('div', 'os-scherm kp-scherm sk-scherm');
    scherm.append(ctx.naamBalk());
    const gedaan = gedaanNamen();
    const totaal = lijst ? lijst.length : 0;
    const telGedaan = lijst ? lijst.filter((x) => gedaanOp(x, gedaan)).length : 0;

    // Teller en verzameling
    const tel = knop('sk-teller', null, () => { toonLijst = !toonLijst; hertekenen(); });
    tel.append(el('span', 'sk-teller-tekst', `Verzameling: ${telGedaan} van ${totaal}`), el('span', 'sk-teller-pijl', toonLijst ? 'Kaart ↩' : 'Bekijken'));
    scherm.append(tel);

    if (toonLijst) {
      const blok = el('div', 'sk-verzameling');
      const rijen = (lijst || []).map((x) => [x, gedaanOp(x, gedaan)]).filter(([, af]) => af).sort((a, b) => b[1] - a[1]);
      if (!rijen.length) blok.append(el('p', 'pk-leeg', 'Nog leeg. Daar gaan we wat aan doen 😁'));
      rijen.forEach(([x, af]) => {
        const r = el('div', 'sk-rij');
        const tekst = el('div', 'sk-rij-tekst');
        tekst.append(el('strong', '', x.r.n), el('span', '', x.r.u));
        r.append(el('span', 'pk-vink', '✓'), tekst, el('span', 'pk-datum', datum(af)));
        blok.append(r);
      });
      scherm.append(blok, ctx.stopKnop());
      ctx.wortel.append(scherm);
      return;
    }

    const gevonden = s.kaart && lijst ? Kaarten.zoek('standjes', s.kaart.i) : null;
    if (!gevonden) {
      // Nog geen kaart, of hij is net verwijderd
      if (lijst && (!s.kaart || Kaarten.geladen())) nieuweKaart(ctx, s.kaart ? s.kaart.k : 0);
      scherm.append(el('p', 'dw-wacht', 'Even schudden…'));
      ctx.wortel.append(scherm);
      return;
    }

    const kaartInfo = gevonden.r;
    const alGedaan = gedaanOp(gevonden, gedaan);
    const kaart = el('div', 'sk-kaart');
    const onder = el('div', 'sk-onder');
    onder.append(el('span', 'sk-ster', '✨'), el('h3', 'sk-naam', kaartInfo.n), el('p', 'sk-uitleg', kaartInfo.u));
    if (alGedaan) onder.append(el('span', 'sk-al', `Al gedaan ✅ ${datum(alGedaan)}`));
    kaart.append(onder);

    // Kraslaagje: dezelfde kaart = hetzelfde laagje (zodat krassen niet verloren gaat)
    if (!kras || kras.k !== `${s.potje}:${s.kaart.k}`) {
      kras = maakKras(`${s.potje}:${s.kaart.k}`, () => hertekenen());
    }
    if (!kras.klaar) {
      kaart.append(kras.houder);
      if (!kras.bedekt) requestAnimationFrame(() => kras && !kras.bedekt && kras.bedek());
    }
    scherm.append(kaart);

    if (kras.klaar) {
      ctx.houdWeg(kaart, () => gevonden, () => nieuweKaart(ctx, s.kaart.k));
      const knoppen = el('div', 'sk-knoppen');
      const gedaanKnop = knop('knop', alGedaan ? 'Nog een keer gedaan ✅' : 'Gedaan ✅', async () => {
        gedaanKnop.disabled = true;
        try { await zetInVerzameling(gevonden); } catch (e) { ctx.api.toast('Dat lukte even niet. Heb je internet? 🥲'); gedaanKnop.disabled = false; return; }
        if (!alGedaan) ctx.api.toast('In de verzameling 😍');
        nieuweKaart(ctx);
      });
      knoppen.append(gedaanKnop, knop('knop zacht', 'Nieuwe kaart', () => nieuweKaart(ctx)));
      scherm.append(knoppen);
    } else {
      scherm.append(el('p', 'sk-hint', 'Kras de kaart open'));
    }

    const onderin = el('div', 'dw-onder');
    if (!kras.klaar) onderin.append(knop('uno-wissel', 'Andere kaart', () => nieuweKaart(ctx)));
    onderin.append(ctx.stopKnop());
    scherm.append(onderin);
    ctx.wortel.append(scherm);
  }

  Koppel.spel({
    id: 'standjes',
    titel: 'Standjes',
    sub: 'Kraskaart',
    icoon: '✨',
    verborgen: true,
    intro: 'Kras een kaart open. Gedaan? Dan gaat hij in onze verzameling.',
    nieuwPotje: () => ({ kaart: null, k: 0 }),
    bezigMetGebaar: () => krassen,
    druk: () => krassen,
    teken,
    stop() {
      if (ref && luister) ref.off('value', luister);
      ref = null; luister = null; laatsteCtx = null; kras = null; krassen = false; toonLijst = false; verzameling = {};
    },
  });
})();
