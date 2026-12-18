/*
  versleutel.mjs — zet de 18+-teksten van de Koppelspellen versleuteld in de app
  ------------------------------------------------------------
  Bron:  prive/*.json   (leesbaar, staat NIET in git: zie .gitignore). Eén bestand
         per spel: prive/dow.json wordt inhoud.dow, prive/plekken.json inhoud.plekken, enz.
  Doel:  js/koppel/geheim.js     (onleesbaar, gaat wel naar GitHub)

  Gebruik (in de projectmap, met Node 18 of nieuwer). De pincode komt uit een
  omgevingsvariabele, zodat hij nergens in een bestand terechtkomt:
    PowerShell:  $env:KOPPEL_PIN = '......'; node tools/versleutel.mjs; Remove-Item Env:KOPPEL_PIN
    Git Bash:    KOPPEL_PIN=...... node tools/versleutel.mjs

  Het zout uit het bestaande geheim.js wordt hergebruikt: dan blijft de
  sleutel hetzelfde en zijn de versleutelde lijsten in de database (plekken,
  standjes) nog te lezen. Een andere pincode kiezen maakt die lijsten
  onleesbaar.
*/
import fs from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

const BRON = 'prive';
const DOEL = 'js/koppel/geheim.js';
const ITER = 600000;

const pin = process.env.KOPPEL_PIN;
if (!pin) {
  console.error('Geen pincode: zet hem in de omgevingsvariabele KOPPEL_PIN (zie bovenin dit bestand).');
  process.exit(1);
}
const inhoud = {};
for (const f of fs.readdirSync(BRON).filter((x) => x.endsWith('.json')).sort()) {
  inhoud[f.replace(/\.json$/, '')] = JSON.parse(fs.readFileSync(`${BRON}/${f}`, 'utf8'));
}

let zout;
try {
  const oud = /"zout":\s*"([^"]+)"/.exec(fs.readFileSync(DOEL, 'utf8'));
  zout = Buffer.from(oud[1], 'base64');
} catch (e) {
  zout = Buffer.from(crypto.getRandomValues(new Uint8Array(16)));
  console.log('Nieuw zout gemaakt.');
}

const basis = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']);
const sleutel = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', salt: zout, iterations: ITER, hash: 'SHA-256' },
  basis, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'],
);
// Een andere code dan eerst? Dan stoppen: de lijsten in de database zouden
// onleesbaar worden. Echt een nieuwe code: zet ook KOPPEL_NIEUW=1.
if (fs.existsSync(DOEL) && !process.env.KOPPEL_NIEUW) {
  const oud = JSON.parse(/self\.KOPPEL_GEHEIM = ([\s\S]*);/.exec(fs.readFileSync(DOEL, 'utf8'))[1]);
  try {
    await crypto.subtle.decrypt({ name: 'AES-GCM', iv: Buffer.from(oud.iv, 'base64') }, sleutel, Buffer.from(oud.data, 'base64'));
  } catch (e) {
    console.error('Dit is niet dezelfde code als eerst. Er is niets veranderd.');
    process.exit(1);
  }
}
const iv = crypto.getRandomValues(new Uint8Array(12));
const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, sleutel, new TextEncoder().encode(JSON.stringify(inhoud)));

// Controle: weer ontsleutelen en vergelijken
const terug = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, sleutel, data);
if (new TextDecoder().decode(terug) !== JSON.stringify(inhoud)) throw new Error('controle mislukt');

const geheim = {
  zout: zout.toString('base64'),
  iter: ITER,
  iv: Buffer.from(iv).toString('base64'),
  data: Buffer.from(data).toString('base64'),
};
fs.mkdirSync('js/koppel', { recursive: true });
fs.writeFileSync(DOEL, `// Versleuteld met tools/versleutel.mjs. Niet met de hand aanpassen.\nself.KOPPEL_GEHEIM = ${JSON.stringify(geheim, null, 1)};\n`);

const tel = (x) => (Array.isArray(x) ? x.length : x && typeof x === 'object' ? Object.values(x).reduce((a, y) => a + tel(y), 0) : 0);
console.log(`Klaar: ${tel(inhoud)} teksten versleuteld in ${DOEL} (${Math.round(fs.statSync(DOEL).size / 1024)} kB).`);
