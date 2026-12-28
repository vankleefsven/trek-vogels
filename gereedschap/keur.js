// Keurt de vogelgegevens van de app: node gereedschap/keur.js. Stopt met een fout als er iets niet klopt; uitgeven.py roept dit aan.
'use strict';
const fs = require('fs'),
  path = require('path'),
  vm = require('vm');
const A = path.join(__dirname, '../trek-vogels/app/'),
  B = path.join(__dirname, '../media/'),
  lees = f => fs.readFileSync(A + f, 'utf8');
const MAG = {
  h: ['weide', 'moeras', 'kust', 'akker', 'heide', 'stad', 'water', 'droog', 'rivier', 'bos', 'berg'],
  c: ['bruin', 'zwart', 'wit', 'grijs', 'oranje', 'rood', 'geel', 'groen', 'blauw', 'roze'],
  b: ['kegel', 'stevig', 'kort', 'dun', 'spits', 'lang', 'middel', 'dolk', 'krom', 'opgewipt', 'lepel', 'eend', 'zak', 'knik', 'haak'],
  g: 'prikt zwemt loopt rent uitkijk zweeft bidt duikt maait zingt grondzoeker luchtjager groep paraplu verstopt alarm balts'.split(' ')
};
module.exports = { MAG };
if (require.main === module) {
  const c = vm.createContext({});
  const { VOGELS, FOTOS } = vm.runInContext(`${lees('vogels.js')}\n${lees('fotos.js')}\n;({ VOGELS, FOTOS })`, c);
  const fout = [],
    ids = new Set(VOGELS.map(v => v.id));
  for (const v of VOGELS) {
    for (const k in MAG) for (const x of [v[k]].flat()) if (!MAG[k].includes(x)) fout.push(`${v.id}: ${k} "${x}" kent de app niet`);
    if (!ids.has(v.v)) fout.push(`${v.id}: lijkt op onbekende vogel ${v.v}`);
    const K = FOTOS[v.id] || {};
    if (!K.m) fout.push(`${v.id}: geen beeld`);
    if (!v.f && K.v) fout.push(`${v.id}: beeld van de vrouw zonder tekst`);
    for (const k in K)
      for (const s of ['', '-s']) if (!fs.existsSync(`${B}fotos/${v.id}-${k}${s}.webp`)) fout.push(`${v.id}-${k}${s}.webp ontbreekt`);
    if (v.snd !== undefined && !fs.existsSync(`${B}geluid/${v.id}.mp3`)) fout.push(`${v.id}: geluid ontbreekt`);
  }
  // een verhaal mag alleen een kleed tonen dat als los beeld bestaat, anders staat er 'Geen tekening'
  const UITLEG = vm.runInContext(`${lees('uitleg.js')}\n;UITLEG`, c);
  for (const u in UITLEG)
    for (const [id, kleed, , kop] of UITLEG[u].d || []) if (!FOTOS[id]?.[kleed]) fout.push(`verhaal ${u} "${kop}": geen los beeld van ${id}-${kleed}`);
  // elke achtergrond moet als los beeld bestaan
  const DECOR = vm.runInContext(`(${lees('plaat.js').match(/const DECOR = (\{[\s\S]*?\n\});/)[1]})`, c);
  for (const k of [...Object.keys(DECOR), 'baardman', 'roodborst']) if (!fs.existsSync(`${B}fotos/${k}-riet.webp`)) fout.push(`${k}-riet.webp ontbreekt`);
  if (fout.length) {
    console.error(fout.join('\n'));
    process.exit(1);
  }
  console.log(`keuring goed: ${VOGELS.length} vogels`);
}
