// Achtergrond voor de tuin- en bosvogels: zacht gebladerte met lichtvlekken, ver uit focus.
function tuin(B, H2) {
  const k = document.createElement('canvas'); k.width = B; k.height = H2; const c = k.getContext('2d'), s = B / 800; zaad = 23;
  const g = c.createLinearGradient(0, 0, B * 0.3, H2); [[0, '#eef0dc'], [0.4, '#dfe4c0'], [0.75, '#c6d09c'], [1, '#aabb82']].forEach(([p, q]) => g.addColorStop(p, q)); c.fillStyle = g; c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.7, H2 * 0.14, 0, B * 0.7, H2 * 0.14, B * 0.66); zon.addColorStop(0, 'rgba(255,248,222,.95)'); zon.addColorStop(1, 'rgba(255,248,222,0)'); c.fillStyle = zon; c.fillRect(0, 0, B, H2);
  // vage takken en bladmassa
  for (const [n, waas, r, kl, a] of [[26, 34, 90, ['#9db271', '#b8c48a', '#8aa463', '#cbbf86'], 0.5], [34, 15, 34, ['#93ab62', '#d6d79c', '#7f9a57', '#d8c27e'], 0.34]]) { c.filter = `blur(${waas * s}px)`; for (let i = 0; i < n; i++) { const x = rr(-40, 840), y = rr(0, 1) ** 0.6 * 820; c.fillStyle = css(hex(kl[(R() * kl.length) | 0]), a * rr(0.4, 1) * (0.45 + y / 1200)); c.beginPath(); c.ellipse(x * s, y * s, r * s * rr(0.6, 1.4), r * s * rr(0.5, 1), rr(0, 3), 0, 7); c.fill(); } }
  c.filter = `blur(${11 * s}px)`; c.lineCap = 'round'; for (const [a, b, d, w] of [[[840, 90], [560, 190], [430, 330], 15], [[-40, 420], [90, 330], [150, 170], 12], [[700, 780], [640, 560], [760, 330], 13]]) { c.strokeStyle = 'rgba(130,116,78,.26)'; c.lineWidth = w * s; c.beginPath(); c.moveTo(a[0] * s, a[1] * s); c.quadraticCurveTo(b[0] * s, b[1] * s, d[0] * s, d[1] * s); c.stroke(); }
  // lichtvlekken tussen de bladeren
  c.filter = `blur(${3.5 * s}px)`; for (let i = 0; i < 26; i++) { const x = rr(0, 800), y = rr(0, 560), r = rr(12, 36); c.fillStyle = `rgba(255,252,226,${rr(0.08, 0.24)})`; c.beginPath(); c.arc(x * s, y * s, r * s, 0, 7); c.fill(); }
  c.filter = 'none'; const v = c.createLinearGradient(0, 0, 0, H2); v.addColorStop(0, 'rgba(255,250,236,.3)'); v.addColorStop(0.55, 'rgba(255,250,236,.1)'); v.addColorStop(1, 'rgba(70,90,40,.14)'); c.fillStyle = v; c.fillRect(0, 0, B, H2); return k;
}
// Achtergrond voor de watervogels: vage oever met riet, daaronder stil water met licht erop.
function water(B, H2) {
  const k = document.createElement('canvas'); k.width = B; k.height = H2; const c = k.getContext('2d'), s = B / 800, h = H2 * 0.42; zaad = 29;
  const g = c.createLinearGradient(0, 0, 0, h); [[0, '#f2edd8'], [0.55, '#e3e2bd'], [1, '#b9c190']].forEach(([p, q]) => g.addColorStop(p, q)); c.fillStyle = g; c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.72, h * 0.3, 0, B * 0.72, h * 0.3, B * 0.6); zon.addColorStop(0, 'rgba(255,247,218,.95)'); zon.addColorStop(1, 'rgba(255,247,218,0)'); c.fillStyle = zon; c.fillRect(0, 0, B, h);
  c.filter = `blur(${20 * s}px)`; for (let i = 0; i < 30; i++) { c.fillStyle = css(hex(['#a3b071', '#c6c486', '#8fa566', '#cdb87a'][(R() * 4) | 0]), rr(0.25, 0.6)); c.beginPath(); c.ellipse(rr(-40, 840) * s, h + rr(-70, 6) * s, rr(50, 110) * s, rr(20, 56) * s, 0, 0, 7); c.fill(); }
  c.filter = `blur(${6 * s}px)`; c.lineCap = 'round'; for (let i = 0; i < 130; i++) { const x = rr(-20, 820), l = rr(50, 150) * (0.5 + 0.5 * Math.abs(Math.sin(x * 0.011 + 1))); c.strokeStyle = css(hex(['#a9a463', '#c8b878', '#8d9d5a', '#d9cc94'][(R() * 4) | 0]), rr(0.16, 0.42)); c.lineWidth = rr(3, 7) * s; c.beginPath(); c.moveTo(x * s, h + 6 * s); c.quadraticCurveTo((x + rr(-6, 6)) * s, h - l * 0.6 * s, (x + rr(-22, 22)) * s, h - l * s); c.stroke(); }
  c.filter = 'none'; const w = c.createLinearGradient(0, h, 0, H2); [[0, '#b7bf97'], [0.16, '#a9bca3'], [0.5, '#8dafa3'], [1, '#6b938d']].forEach(([p, q]) => w.addColorStop(p, q)); c.fillStyle = w; c.fillRect(0, h, B, H2 - h);
  c.save(); c.beginPath(); c.rect(0, h, B, H2); c.clip(); c.filter = `blur(${9 * s}px)`; for (let i = 0; i < 46; i++) { c.fillStyle = css(hex(['#93a266', '#c9c38c', '#7f9a68'][(R() * 3) | 0]), rr(0.1, 0.32)); c.fillRect(rr(-20, 820) * s, h, rr(6, 26) * s, rr(40, 170) * s); }
  c.filter = `blur(${2.6 * s}px)`; for (let i = 0; i < 210; i++) { const y = R() ** 1.5, l = (24 + y * 120) * rr(0.5, 1.2); c.fillStyle = R() < 0.6 ? `rgba(255,252,232,${rr(0.08, 0.32)})` : `rgba(52,84,80,${rr(0.05, 0.16)})`; c.beginPath(); c.ellipse(rr(-20, 820) * s, h + 6 * s + y * (H2 - h), l * s, (1 + y * 4.2) * s, 0, 0, 7); c.fill(); }
  c.restore(); c.filter = `blur(${4 * s}px)`; c.fillStyle = 'rgba(92,100,60,.34)'; c.fillRect(-20, h - 3 * s, B + 40, 7 * s); c.filter = 'none'; return k;
}
