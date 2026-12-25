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
