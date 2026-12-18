/*
  kluis.js — het slot van de Koppelspellen
  ------------------------------------------------------------
  De 18+-teksten staan versleuteld in js/koppel/geheim.js (AES-GCM). De
  sleutel wordt met PBKDF2 uit de pincode afgeleid en staat nergens: niet in
  de code, niet in de database. Klopt de pincode, dan lukt het ontsleutelen;
  anders niet ("Onjuiste code").

  De sleutel en de ontsleutelde teksten staan alleen in het geheugen. Na
  Kluis.opSlot() (Koppelspellen dicht, app dicht of lang op de achtergrond)
  zijn ze weg.

  Met dezelfde sleutel worden de gedeelde lijsten in de database versleuteld
  (afgevinkte en eigen plekken, de verzameling standjes): daar staat alleen
  base64(iv + versleutelde tekst).

  Nieuwe teksten versleutelen: zie tools/versleutel.mjs.
*/
(function () {
  'use strict';

  let sleutel = null;
  let inhoud = null;
  const luisteraars = new Set();

  const naarB64 = (buf) => {
    const b = new Uint8Array(buf);
    let s = '';
    for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
    return btoa(s);
  };
  const vanB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

  async function afleiden(pin, zout, iter) {
    const basis = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: zout, iterations: iter, hash: 'SHA-256' },
      basis, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'],
    );
  }

  function meld() { luisteraars.forEach((f) => { try { f(); } catch (e) { console.warn(e); } }); }

  // true = goede pincode (alles open), false = fout
  async function ontgrendel(pin) {
    const g = self.KOPPEL_GEHEIM;
    if (!g || !self.crypto || !crypto.subtle) return false;
    try {
      const k = await afleiden(String(pin), vanB64(g.zout), g.iter);
      const platte = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: vanB64(g.iv) }, k, vanB64(g.data));
      inhoud = JSON.parse(new TextDecoder().decode(platte));
      sleutel = k;
      meld();
      return true;
    } catch (e) {
      return false;
    }
  }

  function opSlot() {
    if (!sleutel && !inhoud) return;
    sleutel = null;
    inhoud = null;
    meld();
  }

  // Voor de database: een object versleutelen tot één base64-tekst
  async function versleutel(obj) {
    if (!sleutel) throw new Error('op slot');
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, sleutel, new TextEncoder().encode(JSON.stringify(obj)));
    const uit = new Uint8Array(12 + data.byteLength);
    uit.set(iv, 0);
    uit.set(new Uint8Array(data), 12);
    return naarB64(uit);
  }

  // En terug; null als het niet lukt (op slot, of rommel)
  async function ontsleutel(tekst) {
    if (!sleutel || typeof tekst !== 'string') return null;
    try {
      const b = vanB64(tekst);
      const data = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, sleutel, b.subarray(12));
      return JSON.parse(new TextDecoder().decode(data));
    } catch (e) {
      return null;
    }
  }

  // App dicht (of naar de achtergrond en lang weg): weer op slot
  let wegSinds = 0;
  addEventListener('pagehide', opSlot);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) wegSinds = Date.now();
    else if (wegSinds && Date.now() - wegSinds > 5 * 60 * 1000) opSlot();
  });

  self.Kluis = {
    ontgrendel,
    opSlot,
    open: () => Boolean(sleutel),
    inhoud: () => inhoud,
    versleutel,
    ontsleutel,
    bijWijziging(fn) { luisteraars.add(fn); return () => luisteraars.delete(fn); },
  };
})();
