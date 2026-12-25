// Maakt de bestanden voor de app: node lagen.js <map>. Vier losse lagen (doorzichtig), het rietdecor, en vierkante beelden met decor.
const { chromium } = require('playwright'), fs = require('fs'), lees = f => fs.readFileSync(`${__dirname}/${f}`, 'utf8');
const decor = `
// zacht rietland achter de vogel: lucht, waas en stengels op drie dieptes
function decor(B, H2) {
  const k = document.createElement('canvas'); k.width = B; k.height = H2; const c = k.getContext('2d'), s = B / 800; zaad = 41;
  const g = c.createLinearGradient(0, 0, B * 0.25, H2); [[0, '#eef0de'], [0.45, '#e3e2bf'], [0.8, '#cdcf9b'], [1, '#b3ba80']].forEach(([p, q]) => g.addColorStop(p, q)); c.fillStyle = g; c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.72, H2 * 0.16, 0, B * 0.72, H2 * 0.16, B * 0.62); zon.addColorStop(0, 'rgba(255,248,220,.95)'); zon.addColorStop(1, 'rgba(255,248,220,0)'); c.fillStyle = zon; c.fillRect(0, 0, B, H2);
  for (const [n, waas, dik, kl, a] of [[46, 15, 9, ['#a9ad6c', '#c2b67c', '#8f9a5c'], 0.4], [22, 9, 11, ['#8f9a58', '#c8b072', '#a78d52'], 0.42], [8, 15, 22, ['#7f8c4e', '#b99f62'], 0.42]]) {
    c.filter = 'blur(' + waas * s + 'px)'; c.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const x = rr(-60, 860), sch = rr(-90, 90), top = rr(-60, 330), q = hex(kl[(R() * kl.length) | 0]); c.strokeStyle = css(q, a * rr(0.6, 1)); c.lineWidth = dik * s * rr(0.6, 1.2);
      c.beginPath(); c.moveTo(x * s, (H2 / s + 60) * s); c.quadraticCurveTo((x + sch * 0.2) * s, 400 * s, (x + sch) * s, top * s); c.stroke();
      if (R() < 0.45) { c.lineWidth = dik * s * 2.1; c.strokeStyle = css(mix(q, [150, 110, 80], 0.5), a * 0.8); c.beginPath(); c.moveTo((x + sch) * s, top * s); c.quadraticCurveTo((x + sch * 1.2 + 14) * s, (top - 30) * s, (x + sch * 1.3 + 38) * s, (top - 44) * s); c.stroke(); }
    }
  }
  c.filter = 'none'; const v = c.createLinearGradient(0, 0, 0, H2); v.addColorStop(0, 'rgba(255,250,236,.38)'); v.addColorStop(0.55, 'rgba(255,250,236,.12)'); v.addColorStop(1, 'rgba(90,100,50,.12)'); c.fillStyle = v; c.fillRect(0, 0, B, H2); return k;
}`;
(async () => {
  const uit = process.argv[2], b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { throw e; }); await p.setContent('<body></body>');
  await p.addScriptTag({ content: lees('veer.js') + lees('baardman.js') + decor });
  const zet = async (naam, code) => { const u = await p.evaluate(code); fs.writeFileSync(`${uit}/${naam}.webp`, Buffer.from(u.split(',')[1], 'base64')); };
  await zet('baardman-riet', `decor(1000, 950).toDataURL('image/webp', .8)`);
  for (const [n, s] of [['m', 'm'], ['v', 'v'], ['j', 'jm'], ['w', 'jv']]) {
    await p.evaluate(`window.LAAG = plaat('${s}')`);
    await zet(`baardman-${n}l`, `LAAG.toDataURL('image/webp', .84)`);
    for (const [m, x] of [[1200, ''], [480, '-s']]) await zet(`baardman-${n}${x}`, `(() => { const k = decor(${m}, ${m}), c = k.getContext('2d'), f = ${m} / 780; c.imageSmoothingQuality = 'high'; c.drawImage(LAAG, 0, 20 * f, 800 * f, 760 * f); return k.toDataURL('image/webp', .86); })()`);
  }
  await b.close();
})();
