// Gebruik: npm i postcss postcss-selector-parser, dan node css-opruimen.js <in.css> <uit.css> <alle js- en paginabestanden>. Daarna altijd test/stijl.js draaien.
// Verwijdert declaraties die nooit meer gelden: zelfde selector, zelfde @-regel, later opnieuw gezet. En selectors waarvan de klasse nergens voorkomt.
const postcss = require('postcss'),
  sp = require('postcss-selector-parser'),
  fs = require('fs');
const [, , in_, uit, ...bron] = process.argv,
  root = postcss.parse(fs.readFileSync(in_, 'utf8')),
  tekst = bron.map(f => fs.readFileSync(f, 'utf8')).join('\n');
const ctx = n => {
  const l = [];
  for (let p = n.parent; p && p.type !== 'root'; p = p.parent) l.push(p.type === 'atrule' ? `@${p.name} ${p.params}` : p.selector);
  return l.join('|');
};
const inKeyframes = r => r.parent.type === 'atrule' && /keyframes$/.test(r.parent.name);
let nSel = 0,
  nDecl = 0,
  nRule = 0;
// 1. klassen die nergens voorkomen
const komtVoor = c => new RegExp(`(^|[^a-zA-Z0-9_-])${c.replace(/[-]/g, '\\-')}(?![a-zA-Z0-9_-])`).test(tekst) || /^(th-|t-|k-|qk-|w-|s-)/.test(c);
const dood = new Set();
root.walkRules(r => {
  if (inKeyframes(r)) return;
  const houd = r.selectors.filter(s => {
    let ok = true;
    sp(a =>
      a.walkClasses(c => {
        let p = c.parent,
          not = false;
        while (p) {
          if (p.type === 'pseudo' && [':not', ':is', ':where', ':has'].includes(p.value)) not = true;
          p = p.parent;
        }
        if (!not && !komtVoor(c.value)) {
          ok = false;
          dood.add(c.value);
        }
      })
    ).processSync(s);
    return ok;
  });
  if (!houd.length) {
    r.remove();
    nRule++;
  } else if (houd.length < r.selectors.length) {
    nSel += r.selectors.length - houd.length;
    r.selectors = houd;
  }
});
// 2. later opnieuw gezet voor precies dezelfde selector
const kort = {
  margin: /^margin-/,
  padding: /^padding-/,
  border: /^border-(?!radius|image|collapse|spacing)/,
  background: /^background-/,
  font: /^(font-|line-height$)/,
  inset: /^(top|right|bottom|left|inset-)/,
  animation: /^animation-/,
  transition: /^transition-/,
  'border-radius': /^border-.*-radius$/,
  overflow: /^overflow-/,
  grid: /^grid-/,
  flex: /^flex-(grow|shrink|basis)$/,
  gap: /^(row|column)-gap$/,
  outline: /^outline-(?!offset)/,
  'text-decoration': /^text-decoration-/,
  'padding-block': /^padding-(top|bottom)$/,
  'padding-inline': /^padding-(left|right)$/,
  'margin-block': /^margin-(top|bottom)$/,
  'margin-inline': /^margin-(left|right)$/
};
const later = new Map(),
  regels = [];
root.walkRules(r => {
  if (!inKeyframes(r)) regels.push(r);
});
for (const r of regels.reverse()) {
  const k = ctx(r),
    sel = r.selectors.map(s => k + '§' + s.replace(/\s+/g, ' '));
  const eigen = [];
  for (const d of [...r.nodes].reverse()) {
    if (d.type !== 'decl') continue;
    const over = s => (later.get(s) || []).some(x => (x.p === d.prop || kort[x.p]?.test(d.prop)) && (x.i || !d.important));
    if (sel.every(over)) {
      d.remove();
      nDecl++;
    } else eigen.push({ p: d.prop, i: !!d.important });
  }
  for (const s of sel) later.set(s, [...(later.get(s) || []), ...eigen]);
  if (!r.nodes.some(n => n.type === 'decl')) {
    r.remove();
    nRule++;
  }
}
root.walkAtRules(a => {
  if (a.nodes && !a.nodes.length) a.remove();
});
// 3. keyframes die niemand gebruikt, en dubbele
const kf = new Map();
root.walkAtRules(/keyframes$/, a => {
  if (kf.has(a.params)) kf.get(a.params).remove();
  kf.set(a.params, a);
});
const alles = (() => {
  let t = tekst;
  root.walkDecls(/animation/, d => (t += ' ' + d.value));
  return t;
})();
for (const [n, a] of kf)
  if (!new RegExp(`\\b${n}\\b`).test(alles)) {
    a.remove();
    console.log('keyframes weg', n);
  }
fs.writeFileSync(uit, root.toString().replace(/\n{2,}/g, '\n'));
console.log({ nSel, nDecl, nRule }, 'klassen zonder gebruik:', [...dood].join(' '));
