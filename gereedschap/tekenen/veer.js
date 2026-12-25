// Tekent een vogel veer voor veer op een canvas. Maten in eenheden (ongeveer 800 x 740), K = schaal.
'use strict';
let zaad = 7; const R = () => ((zaad = (zaad * 16807) % 2147483647) - 1) / 2147483646, rr = (a, b) => a + (b - a) * R();
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), css = (c, a = 1) => `rgba(${c.map(v => Math.max(0, Math.min(255, v)) | 0).join()},${a})`;
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
// vloeiende gesloten of open lijn door punten
function lijn(P, dicht, n = 14) {
  const u = [], L = P.length, g = i => (dicht ? P[(i + L) % L] : P[klem(i, 0, L - 1)]);
  for (let i = 0; i < (dicht ? L : L - 1); i++) for (let k = 0; k < n; k++) {
    const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    u.push([0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
  }
  if (!dicht) u.push(P[L - 1]);
  return u;
}
const pad = (c, u, dicht = 1) => { c.beginPath(); u.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); if (dicht) c.closePath(); };
// kleur- en richtingsveld: gewogen gemiddelde van ankers [x, y, waarde, straal]
const veld = (A, macht = 4) => (x, y) => { let s = 0, u = null; for (const [ax, ay, v, r = 1] of A) { const w = (r / (Math.hypot(x - ax, y - ay) + 1.5)) ** macht; s += w; u = u ? u.map((q, i) => q + v[i] * w) : v.map(q => q * w); } return u.map(q => q / s); };
function masker(vorm, W, H) {
  const k = new OffscreenCanvas(W, H), c = k.getContext('2d'); c.fillStyle = '#fff'; pad(c, vorm); c.fill();
  const d = c.getImageData(0, 0, W, H).data, m = new Float32Array(W * H); for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] / 255;
  const waas = (a, r) => { for (const [n, m2, s, t] of [[H, W, 1, W], [W, H, W, 1]]) { const b = new Float32Array(a.length); for (let i = 0; i < n; i++) { let q = 0; for (let j = -r; j <= r; j++) q += a[i * t + klem(j, 0, m2 - 1) * s]; for (let j = 0; j < m2; j++) { b[i * t + j * s] = q / (2 * r + 1); q += a[i * t + Math.min(m2 - 1, j + r + 1) * s] - a[i * t + Math.max(0, j - r) * s]; } } a = b; } return a; };
  let h = new Float32Array(W * H); for (const [r, g] of [[8, 0.12], [22, 0.3], [48, 0.58]]) { const b = waas(waas(m, r), r); for (let i = 0; i < h.length; i++) h[i] += b[i] * g; }
  const at = (a, x, y) => a[klem(y | 0, 0, H - 1) * W + klem(x | 0, 0, W - 1)];
  return { in: (x, y) => at(m, x, y), licht: (x, y) => { const gx = at(h, x + 4, y) - at(h, x - 4, y), gy = at(h, x, y + 4) - at(h, x, y - 4); return klem((gx * 0.45 + gy * 0.95) * 11, -1, 1); }, hoog: (x, y) => at(h, x, y) };
}
// een plukje dons: dunne haren die uitwaaieren
function pluk(c, x, y, hoek, lang, kl, a, breed = 0.55, n = 5, waaier = 0.32) {
  for (let i = 0; i < n; i++) {
    const h = hoek + (i / (n - 1 || 1) - 0.5) * waaier * 2 + rr(-0.09, 0.09), l = lang * rr(0.65, 1.1), dx = Math.cos(h), dy = Math.sin(h), b = breed * rr(0.6, 1.25), kr = rr(-0.12, 0.12) * l;
    c.fillStyle = css(kl.map(v => v * rr(0.93, 1.07)), a); c.beginPath(); c.moveTo(x - dy * b, y + dx * b); c.quadraticCurveTo(x + dx * l * 0.5 - dy * (b + kr), y + dy * l * 0.5 + dx * (b + kr), x + dx * l, y + dy * l); c.quadraticCurveTo(x + dx * l * 0.5 + dy * (b - kr), y + dy * l * 0.5 - dx * (b - kr), x + dy * b, y - dx * b); c.fill();
  }
}
// vacht: plukjes van achter naar voren, zodat elke veer over de volgende valt
function vacht(c, o) {
  const { m, kleur, richting, lang, aantal, vak: [x0, y0, x1, y1], a = 0.85, schaduw = 0.34, buiten = 0 } = o, P = [];
  for (let i = 0; P.length < aantal && i < aantal * 400; i++) { const x = rr(x0, x1), y = rr(y0, y1); if (m.in(x, y) > 0.5 && (!o.waar || o.waar(x, y))) P.push([x, y]); }
  const f = o.orde || ((x, y) => { const [ex, ey] = richting(x, y); return x * 0.6 + y * 0.8; }); P.sort((p, q) => f(...q) - f(...p));
  for (const [x, y] of P) {
    const [dx, dy] = richting(x, y), l = o.vlak ? -0.12 : m.licht(x, y), L = typeof lang === 'function' ? lang(x, y) : lang; let k = kleur(x, y);
    k = l > 0 ? mix(k, [255, 252, 244], l * 0.3) : mix(k, ((h, d) => k.map((v, i) => v * (d[i] + (h[i] - d[i]) * klem((k[1] - 110) / 110))))([0.72, 0.66, 0.62], [0.5, 0.45, 0.43]), -l * schaduw * 2.3);
    const j = rr(-1, 1); k = j > 0 ? mix(k, [255, 250, 240], j * 0.1) : mix(k, [60, 40, 30], -j * 0.09);
    pluk(c, x, y, Math.atan2(dy, dx), L * rr(0.8, 1.2), k, a, o.breed || 0.5, o.haren || 5, o.waaier || 0.3);
  }
}
// een hele pen: as, vlag links en rechts, baarden en schacht
function pen(c, [x0, y0], [x1, y1], bocht, breed, o) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, cx = (x0 + x1) / 2 - uy * bocht, cy = (y0 + y1) / 2 + ux * bocht, { links, rechts = links, rand = links, randr = rand, schacht, punt = 0.72, begin = 0.12, randdik = 0.26, spits = 2.2, lr = 1, schaduw = 0.35 } = o;
  const as = t => [(1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1], ri = t => { const a = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx), b = 2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy), h = Math.hypot(a, b); return [a / h, b / h]; };
  const w = t => breed * Math.min(1, (t / begin) ** 0.6) * (t > punt ? Math.sqrt(Math.max(0, 1 - ((t - punt) / (1 - punt)) ** spits)) : 1), kant = (t, s) => { const [x, y] = as(t), [a, b] = ri(t), q = w(t) * s * (s > 0 ? lr : 1); return [x - b * q, y + a * q]; };
  const om = []; for (let i = 0; i <= 40; i++) om.push(kant(i / 40, 1)); for (let i = 40; i >= 0; i--) om.push(kant(i / 40, -1));
  c.save(); if (schaduw) { c.shadowColor = `rgba(38,22,14,${schaduw})`; c.shadowBlur = 5 * K; c.shadowOffsetX = 1 * K; c.shadowOffsetY = 2 * K; } c.fillStyle = css(mix(links, rechts, 0.5)); pad(c, om); c.fill(); c.restore();
  c.save(); pad(c, om); c.clip(); c.lineCap = 'butt';
  for (let t = 0; t < 1; t += 0.42 / L) for (const s of [1, -1]) {
    const [x, y] = as(t), t2 = Math.min(1, t + (breed * 1.1) / L), [ex, ey] = kant(t2, s * 1.06), n = rr(0.9, 1.08), licht = 1 + 0.1 * s, tk = o.kleurT && o.kleurT(t, s), basis = (tk || (s > 0 ? links : rechts)).map(v => v * n * licht), kr = tk ? (o.randT ? mix(tk, s > 0 ? rand : randr, o.randT) : tk) : s > 0 ? rand : randr, rd = randdik * rr(0.85, 1.15), mx = x + (ex - x) * (1 - rd), my = y + (ey - y) * (1 - rd);
    c.lineWidth = rr(0.4, 0.75); c.strokeStyle = css(basis, 0.9); c.beginPath(); c.moveTo(x, y); c.lineTo(mx, my); c.stroke(); c.strokeStyle = css(kr.map(v => v * n), 0.92); c.beginPath(); c.moveTo(mx, my); c.lineTo(ex, ey); c.stroke();
  }
  c.restore(); c.strokeStyle = css(schacht || mix(links, [20, 12, 10], 0.55), 0.8); c.lineWidth = 0.75; c.beginPath(); c.moveTo(x0, y0); if (o.schachtTot) for (let t = 0; t < o.schachtTot; t += 0.05) c.lineTo(...as(t)); else c.quadraticCurveTo(cx, cy, ...as(0.97)); c.stroke();
}
// rietstengel met vezels, knoop en licht van linksboven
function stengel(c, a, b, w, kl = hex('#cbb27c')) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), h = Math.atan2(b[1] - a[1], b[0] - a[0]); c.save(); c.translate(...a); c.rotate(h);
  const g = c.createLinearGradient(0, -w / 2, 0, w / 2); [[0, 0.72], [0.18, 0.95], [0.42, 1.16], [0.7, 0.92], [1, 0.52]].forEach(([p, f]) => g.addColorStop(p, css(kl.map(v => v * f)))); c.fillStyle = g; c.fillRect(0, -w / 2, L, w);
  for (let i = 0; i < 260; i++) { const y = rr(-w / 2, w / 2), x = rr(0, L), l = rr(20, 160); c.strokeStyle = css(R() < 0.5 ? [110, 82, 44] : [250, 236, 196], rr(0.05, 0.2)); c.lineWidth = rr(0.25, 0.8); c.beginPath(); c.moveTo(x, y); c.lineTo(Math.min(L, x + l), y + rr(-0.4, 0.4)); c.stroke(); }
  for (const p of [0.31, 0.86]) { const x = L * p; const q = c.createLinearGradient(x - 9, 0, x + 9, 0); q.addColorStop(0, 'rgba(92,62,30,0)'); q.addColorStop(0.45, 'rgba(92,62,30,.55)'); q.addColorStop(0.55, 'rgba(255,240,204,.5)'); q.addColorStop(1, 'rgba(92,62,30,0)'); c.fillStyle = q; c.fillRect(x - 9, -w / 2 - 0.8, 18, w + 1.6); }
  c.restore();
}
// rietblad: lange schuine lans met nerven
function blad(c, P, w, kl) {
  const u = lijn(P, 0, 24), n = u.length - 1, L = [], M = []; const nor = i => { const q = u[Math.min(n, i + 1)], o = u[Math.max(0, i - 1)], h = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1; return [-(q[1] - o[1]) / h, (q[0] - o[0]) / h]; }, b = i => w * Math.sin(Math.PI * Math.min(1, (i / n) * 0.86 + 0.14)) ** 0.8;
  u.forEach((p, i) => { const [a, d] = nor(i); L.push([p[0] + a * b(i), p[1] + d * b(i)]); M.unshift([p[0] - a * b(i), p[1] - d * b(i)]); });
  c.save(); pad(c, [...L, ...M]); c.fillStyle = css(kl); c.fill(); c.clip(); pad(c, [...u, ...M]); c.fillStyle = css(kl.map(v => v * 0.86)); c.fill();
  for (let j = -9; j <= 9; j++) { c.strokeStyle = css(j % 3 ? kl.map(v => v * 0.8) : mix(kl, [255, 248, 214], 0.6), 0.5); c.lineWidth = j ? 0.4 : 1.1; pad(c, u.map((p, i) => { const [a, d] = nor(i); return [p[0] + (a * b(i) * j) / 9, p[1] + (d * b(i) * j) / 9]; }), 0); c.stroke(); }
  c.restore();
}
// poot of teen: buis met schubben
function buis(c, P, w0, w1, kl) {
  const u = lijn(P, 0, 18), n = u.length - 1, L = [], M = []; u.forEach((p, i) => { const q = u[Math.min(n, i + 1)], o = u[Math.max(0, i - 1)], h = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1, w = (w0 + (w1 - w0) * (i / n)) / 2, nx = -(q[1] - o[1]) / h, ny = (q[0] - o[0]) / h; L.push([p[0] + nx * w, p[1] + ny * w]); M.unshift([p[0] - nx * w, p[1] - ny * w]); });
  c.save(); pad(c, [...L, ...M]); c.fillStyle = css(kl); c.fill(); c.clip();
  u.forEach((p, i) => { if (i % 4 === 2) { c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(...L[i]); c.lineTo(...M[n - i]); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.13)'; c.beginPath(); c.moveTo(L[i][0] + 0.8, L[i][1] + 0.8); c.lineTo(M[n - i][0] + 0.8, M[n - i][1] + 0.8); c.stroke(); } });
  c.strokeStyle = 'rgba(210,214,226,.34)'; c.lineWidth = w0 * 0.28; pad(c, u.map(([x, y]) => [x - w0 * 0.12, y - w0 * 0.16]), 0); c.stroke(); c.restore();
}
