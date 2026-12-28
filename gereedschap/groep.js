// Zet een groep getekende vogels in de app: node gereedschap/groep.js <gegevens.js>
// De gegevens (vogels, geluid, platen, verhaal) staan in één bestand; zie de velden hieronder. Elke vogel krijgt precies zes details.
'use strict';
const fs = require('fs'),
  path = require('path'),
  A = path.join(__dirname, '../trek-vogels/app/');
const { MAG } = require('./keur.js');
const G = require(path.resolve(process.argv[2])),
  I = Object.keys(G.platen),
  q = x => JSON.stringify(x);
const lees = f => fs.readFileSync(A + f, 'utf8'),
  schrijf = (f, t) => fs.writeFileSync(A + f, t);
const stop = m => {
  throw new Error(m);
};
const zet = (f, paren) => {
  let t = lees(f);
  for (const [a, b] of paren) {
    if (t.split(a).length !== 2) stop(`${f}: ${a}`);
    t = t.replace(a, () => b);
  }
  schrijf(f, t);
};
for (const id of I) {
  const v = G.vogels[id],
    p = G.platen[id];
  if (!v) stop(id + ': geen vogel');
  for (const k of ['nl', 'sci', 'cm', 'b', 'h', 'c', 'g', 'm', 'j', 's', 'ft', 'v', 'vt', 'p', 'k'])
    if (v[k] === undefined || v[k] === '') stop(`${id}: ${k} ontbreekt`);
  for (const k in MAG) for (const x of [v[k]].flat()) if (!MAG[k].includes(x)) stop(`${id}: ${k} "${x}" kent de app niet`);
  if (p.d.length !== 6) stop(id + ': geen zes details');
  for (const k of Object.keys(p.kl)) {
    if (!p.kop[k] || !p.heel[k]) stop(`${id} ${k}: kop of heel`);
    const P = p.d.map(x => ({ ...x, ...((x.bij || {})[k] || {}) }));
    P.forEach((x, i) => {
      if (!x.t[k]) stop(`${id} ${k} ${x.n}: tekst`);
      P.forEach((y, j) => {
        if (i < j && Math.hypot(x.p[0] - y.p[0], x.p[1] - y.p[1]) < 88) stop(`${id} ${k}: ${x.n} en ${y.n} te dicht bij elkaar`);
      });
    });
  }
}
// een tekst over de vrouw vraagt om een beeld van de vrouw, en een over het jong om een beeld van het jong
// (ziet een jong er precies zo uit als een volwassen vogel, zet dan jongGelijk: 1 bij de plaat)
for (const i of I) for (const [veld, k] of [['f', 'v'], ['j', 'j']]) if (k !== 'j' || !G.platen[i].jongGelijk) if (!!G.vogels[i][veld] !== !!G.platen[i].kl[k]) stop(`${i}: tekst ${veld} en kleed ${k} horen bij elkaar`);
// vogels.js
let V = lees('vogels.js');
const e = V.lastIndexOf('}\n];');
if (e < 0 || I.some(id => V.includes(`id:"${id}"`))) stop('vogels.js');
V =
  V.slice(0, e + 1) +
  ',\n' +
  I.map(id => {
    const v = G.vogels[id];
    return `{id:${q(id)},nl:${q(v.nl)},sci:${q(v.sci)},r:'n',w:'n',cm:${v.cm},b:${q(v.b)},h:${q(v.h)},c:${q(v.c)},g:${q(v.g)},\nm:${q(v.m)},f:${q(v.f || '')},j:${q(v.j)},kt:"",\ns:${q(v.s)},ft:${q(v.ft)},v:${q(v.v)},vt:${q(v.vt)},\np:${q(v.p)},pf:${q(v.f ? v.pf || 0 : 0)},pj:${q(v.pj || 0)},k:${q(v.k)}}`;
  }).join(',\n') +
  V.slice(e + 1);
schrijf('vogels.js', V);
// fotos.js: korte gegevens per vogel
let F = lees('fotos.js');
const erin = (naam, o) => {
  const i = F.indexOf(naam + '={');
  if (i < 0) stop(naam);
  let j = i + naam.length + 1;
  for (let s = 0, d = 0; ; j++) {
    const c = F[j];
    if (s) {
      if (c === '\\') j++;
      else if (c === '"') s = 0;
    } else if (c === '"') s = 1;
    else if (c === '{') d++;
    else if (c === '}' && !--d) break;
  }
  const r = q(o).slice(1, -1);
  if (r) F = F.slice(0, j) + ',' + r + F.slice(j);
};
const t = { a: 'Trek', l: 'eigen tekening', p: '', w: 1200, h: 1200, x: 50, y: 50 },
  per = (f, l = I) => Object.fromEntries(l.map(i => [i, f(i)]));
erin(
  'FOTOS',
  per(i => ({ m: t, ...(G.platen[i].kl.v ? { v: t } : {}), ...(G.platen[i].kl.j ? { j: t } : {}) }))
);
erin(
  'GELUID',
  per(
    i => G.geluid[i],
    I.filter(i => G.geluid[i])
  )
);
erin(
  'RODELIJST',
  per(i => G.rodelijst[i] || stop(i + ': rode lijst'))
);
erin(
  'JAAR',
  per(i => (G.jaar[i] ? { n: G.jaar[i] } : stop(i + ': jaar')))
);
erin(
  'MAAT',
  per(i => G.maat[i] || ['', ''])
);
erin(
  'WIKI',
  per(i => ({ en: G.wiki[i] || stop(i + ': wiki') }))
);
schrijf('fotos.js', F);
// lessen: hoofdstuk, korte regels en verhaal
let U = lees('uitleg.js');
const [sl, naam] = G.hoofd,
  h = U.match(/\n    \['wad', 'Op het wad'[^\n]*\n(?:    \['[^\n]*\n)*/);
if (!h) stop('hoofdstukken');
if (U.includes(`\n    ['${sl}', `) || U.includes(`\n  n${sl}: {`) || U.includes(`', '${naam}', [`))
  stop('hoofdstuk bestaat al: ' + sl + ' / ' + naam);
U = U.replace(h[0], () => h[0].replace(/\n$/, `,\n    ['${sl}', '${naam}', [${I.map(i => `'${i}'`).join(', ')}]]\n`).replace(/,,/g, ','));
const kort = U.indexOf('`)', U.indexOf('visdief;Zwarte kap'));
if (kort < 0) stop('kort');
U = U.slice(0, kort) + '\n' + I.map(i => `${i};${G.kort[i] || stop(i + ': kort')}`).join('\n') + U.slice(kort);
const w = U.indexOf('  nwad: {'),
  eind = U.indexOf('\n};', w);
if (w < 0 || eind < 0) stop('verhaal');
U = U.slice(0, eind) + `,\n  n${sl}: ${q(G.verhaal)}` + U.slice(eind);
schrijf('uitleg.js', U);
// nog niet getekend -> weg; achtergrond, schetsblad en verrekijker
let W = lees('wereld.js');
for (const id of I) W = W.replace(new RegExp(`\\n  ${id}: '[^\\n]*`), '');
schrijf('wereld.js', W);
// decor: { achtergrond: [vogels] }, een bestaande achtergrond of de eerste vogel van de groep
let D = lees('plaat.js');
for (const [k, l] of Object.entries(G.decor)) {
  const s = l.map(i => `'${i}'`).join(', '),
    oud = D.match(new RegExp(`\\n  ${k}: \\[[^\\]]*`));
  D = oud ? D.replace(oud[0], () => oud[0].trimEnd() + ', ' + s) : D.replace('\n};\nconst rietVan', () => `,\n  ${k}: [${s}]\n};\nconst rietVan`);
  if (!D.includes(s)) stop('decor ' + k);
}
schrijf('plaat.js', D);
if (G.schets) zet('tafereel.js', [["'.split(", ` ${G.schets.join(' ')}'.split(`]]);
let R = lees('wandeling.js');
const r0 = R.indexOf('\n    };', R.indexOf('RICHT = {'));
if (r0 < 0) stop('RICHT');
schrijf(
  'wandeling.js',
  R.slice(0, r0) +
    Object.entries(G.richt || {})
      .map(([i, p]) => `,\n      ${i}: [${p.join(', ')}]`)
      .join('') +
    R.slice(r0)
);
// platen.js
const T = lees('platen.js'),
  z = T.lastIndexOf('}\n};');
if (z < 0 || I.some(i => T.includes(`\n  ${i}: {`))) stop('platen.js');
schrijf(
  'platen.js',
  T.slice(0, z + 1) +
    ',\n' +
    Object.entries(G.platen)
      .map(([id, p]) => {
        const { les, jongGelijk, ...r } = p;
        return `${id}: ${q(r).slice(0, -1)}, les: () => plaatRij('${id}', ${q(les)}) }`;
      })
      .join(',\n') +
    T.slice(z + 1)
);
// waar de vogel staat op het vierkante plaatje, in procenten
const pv = path.join(__dirname, 'vogelvak.json'),
  vv = JSON.parse(fs.readFileSync(pv, 'utf8'));
for (const id of I) for (const k of Object.keys(vv)) if (k.startsWith(id + '-')) delete vv[k];
for (const id of I)
  for (const k of Object.keys(G.platen[id].kl)) {
    const [a, b, c, d] = G.vak[`${id}-${k}`] || G.vak[id];
    vv[`${id}-${k}`] = [a / 8, (b + 20) / 8, c / 8, (d + 20) / 8].map(x => +x.toFixed(1));
  }
fs.writeFileSync(pv, JSON.stringify(vv));
console.log('erin:', I.join(' '));
