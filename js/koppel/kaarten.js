/*
  kaarten.js — eigen, aangepaste en verwijderde kaarten van de Koppelspellen
  ------------------------------------------------------------
  De vaste kaarten staan in content.js (Soft) en versleuteld in geheim.js.
  Wat we zelf toevoegen, aanpassen of verwijderen (Kaarten beheren, zie
  beheer.js) komt daar als laagje overheen. Dat laagje staat in de database,
  koppel/kaarten/{id}, elk versleuteld met de sleutel van de pincode:
    { g: groep, r: kaart, v: kenmerk, weg: 1, oud: [vorige namen] }
  v = deze regel vervangt een vaste kaart (kenmerk van de oorspronkelijke
  tekst); met weg: 1 is die vaste kaart verwijderd.
  LET OP: verandert de vaste tekst zelf (content.js of prive/), dan klopt het
  kenmerk niet meer en is de vaste kaart weer terug.

  Groepen: 'dow-w-1' (Doen of waarheid, w/d, niveau), 'rad-2' (niveau),
  'rad-0-3' (Soft, soort date), 'rad-0-x' (Soft, extra regel), 'zjl-1',
  'standjes', 'plekken-0' (groep in de lijst).
  Een kaart is een tekst ('W:60|{A}: ...'), bij Standjes { n, u }.

  In het spel heeft een vaste kaart zijn nummer als id en een eigen kaart de
  sleutel uit de database. Zonder code doet dit laagje niet mee.
*/
(function () {
  'use strict';

  /* ---------- een versleutelde, gedeelde lijst in de database ---------- */
  // koppel/{naam}/{id} = versleuteld object. Live zolang de kluis open is.
  function kluisLijst(naam, geldig) {
    const PAD = 'koppel/' + naam;
    const luisteraars = new Set();
    let regels = {};             // id → object, op volgorde van toevoegen
    let ontcijferd = new Map();  // id → { tekst, o } (niet steeds opnieuw ontsleutelen)
    let ref = null;
    let luister = null;
    let ronde = 0;
    let geladen = false;
    const db = async () => (await Online.start()).db;

    function begin() {
      if (ref || !self.Online || !Kluis.open()) return;
      Online.start().then(({ db: d }) => {
        if (ref || !Kluis.open()) return;
        ref = d.ref(PAD);
        luister = async (snap) => {
          const mijn = ++ronde;
          const ruw = snap.val() || {};
          const nieuw = new Map();
          await Promise.all(Object.entries(ruw).map(async ([id, tekst]) => {
            const had = ontcijferd.get(id);
            const o = had && had.tekst === tekst ? had.o : await Kluis.ontsleutel(tekst);
            nieuw.set(id, { tekst, o: o && geldig(o) ? o : null });
          }));
          if (mijn !== ronde || !Kluis.open()) return;
          ontcijferd = nieuw;
          regels = {};
          [...nieuw.keys()].sort().forEach((id) => { if (nieuw.get(id).o) regels[id] = nieuw.get(id).o; });
          geladen = true;
          luisteraars.forEach((f) => { try { f(regels); } catch (e) { console.warn(e); } });
        };
        ref.on('value', luister, (e) => { console.warn(e); });
      }).catch(() => { /* geen internet: dan alleen de vaste kaarten */ });
    }
    function einde() {
      if (ref && luister) ref.off('value', luister);
      ref = luister = null;
      ronde++;
      regels = {};
      ontcijferd = new Map();
      geladen = false;
    }
    Kluis.bijWijziging(() => { if (!Kluis.open()) einde(); });

    return {
      begin,
      regels: () => regels,
      geladen: () => geladen,
      bijWijziging(fn) { luisteraars.add(fn); return () => luisteraars.delete(fn); },
      // Eén regel schrijven (zonder id: een nieuwe). Geeft de id terug.
      async zet(id, o) {
        const tekst = await Kluis.versleutel(o);
        const r = id ? (await db()).ref(`${PAD}/${id}`) : (await db()).ref(PAD).push();
        await r.set(tekst);
        return r.key;
      },
      // Veel nieuwe regels in één keer (alles of niets)
      async voegVeel(lijst) {
        const ref2 = (await db()).ref(PAD);
        const uit = {};
        for (const o of lijst) uit[ref2.push().key] = await Kluis.versleutel(o);
        if (lijst.length) await ref2.update(uit);
        return Object.keys(uit);
      },
      async weg(id) { await (await db()).ref(`${PAD}/${id}`).remove(); },
    };
  }

  const geldig = (o) => typeof o.g === 'string' && (o.weg || typeof o.r === 'string' || (o.r && typeof o.r.n === 'string' && typeof o.r.u === 'string'));
  const eigen = kluisLijst('kaarten', geldig);
  let vervangen = new Map();   // kenmerk → id van de regel die telt
  // Bij twee regels voor dezelfde vaste kaart telt de laatste
  eigen.bijWijziging((regels) => {
    vervangen = new Map();
    Object.entries(regels).forEach(([id, o]) => { if (o.v) vervangen.set(o.v, id); });
  });

  /* ---------- kaartvorm ---------- */
  // 'W:' / 'D:' = alleen als Wout / Davinia aan de beurt is, '60|' = timer in seconden
  function lees(kaart) {
    const m = /^(?:([WD]):)?(?:(\d+)\|)?([\s\S]*)$/.exec(kaart || '');
    return { wie: m[1] || null, tijd: m[2] ? Number(m[2]) : 0, tekst: m[3] };
  }
  const maak = ({ wie, tijd, tekst }) => `${wie ? wie + ':' : ''}${tijd ? tijd + '|' : ''}${tekst}`;
  // {A} = wie aan de beurt is, {B} = de ander
  const NAMEN = { wout: 'Wout', davinia: 'Davinia' };
  const metNamen = (tekst, wie) => tekst
    .replace(/\{A\}/g, NAMEN[wie])
    .replace(/\{B\}/g, NAMEN[wie === 'wout' ? 'davinia' : 'wout']);

  /* ---------- vaste kaarten ---------- */
  function basis(g) {
    const [spel, a, b] = g.split('-');
    const soft = (self.CONTENT && CONTENT.koppel) || {};
    const geheim = Kluis.inhoud() || {};
    const van = (n) => (n === '0' ? soft[spel] : (geheim[spel] || {})[n]);
    if (spel === 'dow') { const d = van(b); return d ? d[a === 'w' ? 'waarheid' : 'doen'] || null : null; }
    if (spel === 'zjl') return van(a) || null;
    if (spel === 'rad') {
      if (a !== '0') return (van(a) || {}).acties || null;
      if (b === 'x') return soft.rad.extra;
      return (soft.rad.soorten[b] || {}).ideeen || null;
    }
    if (spel === 'standjes') return geheim.standjes || null;
    if (spel === 'plekken') return ((geheim.plekken || [])[a] || {}).plekken || null;
    return null;
  }
  // Alle groepen die er nu zijn
  function groepen() {
    const uit = [];
    const geheim = Kluis.inhoud() || {};
    for (const n of [0, 1, 2, 3]) uit.push(`dow-w-${n}`, `dow-d-${n}`);
    CONTENT.koppel.rad.soorten.forEach((_, i) => uit.push(`rad-0-${i}`));
    uit.push('rad-0-x', 'rad-1', 'rad-2', 'rad-3', 'zjl-0', 'zjl-1', 'zjl-2', 'zjl-3', 'standjes');
    (geheim.plekken || []).forEach((_, i) => uit.push(`plekken-${i}`));
    return uit.filter((g) => basis(g));
  }

  function kenmerk(g, r) {
    const s = g + '\n' + (typeof r === 'string' ? r : `${r.n}\n${r.u}`);
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      a = Math.imul(a ^ c, 2654435761);
      b = Math.imul(b ^ c, 1597334677);
    }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }

  // De kaarten van een groep: [{ id, r, oud }]. metEigen = false: alleen de vaste.
  function lijst(g, metEigen = true) {
    const vast = basis(g);
    if (!vast) return null;
    const kaarten = vast.map((r, id) => ({ id, r, g }));
    if (!metEigen || !Kluis.open()) return kaarten;
    const uit = kaarten.filter((k) => !vervangen.has(kenmerk(g, k.r)));
    Object.entries(eigen.regels()).forEach(([id, o]) => {
      if (o.weg || o.g !== g || (o.v && vervangen.get(o.v) !== id)) return;
      uit.push({ id, r: o.r, g, oud: o.oud });
    });
    return uit;
  }
  // Eén kaart opzoeken (ook als hij intussen is aangepast); null = niet (meer) te vinden
  function zoek(g, id) {
    if (typeof id === 'string') {
      const o = eigen.regels()[id];
      return o && !o.weg ? { id, r: o.r, g: o.g, oud: o.oud } : null;
    }
    const r = (basis(g) || [])[id];
    if (r === undefined) return null;
    const nieuw = vervangen.get(kenmerk(g, r));
    return (nieuw && zoek(g, nieuw)) || { id, r, g };
  }

  /* ---------- wijzigen ---------- */
  const regelVan = (kaart) => (typeof kaart.id === 'string' ? eigen.regels()[kaart.id] : null);
  const voeg = (g, r) => eigen.zet(null, { g, r });
  const voegVeel = (kaarten) => eigen.voegVeel(kaarten.map(({ g, r }) => ({ g, r })));
  function pasAan(kaart, g, r) {
    const o = regelVan(kaart);
    // Vorige namen onthouden: zo blijft een afgevinkte plek of gedaan standje gedaan
    const naam = (x) => (typeof x === 'string' ? x : x.n);
    const nieuw = { g, r };
    if (g === 'standjes' || g.startsWith('plekken')) {
      nieuw.oud = [...new Set([...(kaart.oud || []), naam(kaart.r)])].filter((n) => n !== naam(r)).slice(-8);
    }
    const v = o ? o.v : kenmerk(kaart.g, kaart.r);
    if (v) nieuw.v = v;
    return eigen.zet(o ? kaart.id : null, nieuw);
  }
  // Verwijderen; geeft een functie terug die het weer ongedaan maakt
  async function haalWeg(kaart) {
    const o = regelVan(kaart);
    const v = o ? o.v : kenmerk(kaart.g, kaart.r);
    if (v) {
      const id = await eigen.zet(o ? kaart.id : null, { g: kaart.g, v, weg: 1 });
      return () => (o ? eigen.zet(kaart.id, o) : eigen.weg(id));
    }
    await eigen.weg(kaart.id);
    return () => eigen.zet(kaart.id, o);
  }

  Kluis.bijWijziging(() => { if (Kluis.open()) eigen.begin(); else vervangen = new Map(); });

  self.Kaarten = {
    lees, maak, metNamen, basis, groepen, lijst, zoek, voeg, voegVeel, pasAan, haalWeg, kluisLijst,
    kenmerk: (kaart) => kenmerk(kaart.g, kaart.r),
    begin: eigen.begin,
    geladen: eigen.geladen,
    // Tekst als een kaart niet te vinden is: nog aan het laden, of net verwijderd
    mist: () => (Kluis.open() && eigen.geladen() ? 'Deze kaart is net verwijderd. Pak een andere 👍' : 'Even wachten…'),
    bijWijziging: eigen.bijWijziging,
  };
})();
