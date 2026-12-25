// Controleert van elke soort dat de lettergrepen samen precies de naam vormen, en dat elke soort drie korte kenmerken heeft. Gebruik: node namen.js
const fs = require('fs'), vm = require('vm'), A = __dirname + '/../trek-vogels/app/', fout = [];
const kaal = t => t.toLowerCase().replace(/[\s-]/g, '');
const c = { window: {} }; c.globalThis = c; vm.createContext(c);
vm.runInContext(['vogels.js', 'uitleg.js'].map(f => fs.readFileSync(A + f, 'utf8')).join('\n') + ';this.V=VOGELS;this.K=KORT;this.L=leesKort;', c);
const P = [[c.V, c.K]]; c.TREKGEBIED = p => P.push([p.vogels, c.L(p.kort)]);
for (const f of fs.readdirSync(A).filter(f => /^gebied-/.test(f))) vm.runInContext(fs.readFileSync(A + f, 'utf8'), c);
let n = 0;
for (const [V, K] of P) for (const v of V) {
  n++; const k = K[v.id];
  if (!k || k.k.length !== 3) fout.push(v.id + ': kenmerken');
  else if (k.n && kaal(k.n.join('')) !== kaal(v.nl)) fout.push(`${v.id}: ${k.n.join('')} is niet ${v.nl}`);
  if (k && new Set(k.k).size < 3) fout.push(v.id + ': dubbel kenmerk');
}
console.log(n, 'soorten, fouten', fout);
