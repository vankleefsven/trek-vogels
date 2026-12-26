// Houdt de telefoon geen oude beelden vast? Speelt eerst in een oude app op een server die alles een jaar laat bewaren (zoals de echte), zet dan
// de nieuwe erover en vergelijkt elk beeld en geluid dat de app dan krijgt met het bestand. Gebruik: node bewaard5.js <oude plugin> <nieuwe plugin> <plugin in WordPress>
const { chromium, devices } = require('playwright'), fs = require('fs'), http = require('http'), { createHash } = require('crypto');
const [, , OUD, NIEUW, DOEL] = process.argv, zet = async van => { fs.cpSync(van, DOEL, { recursive: true }); await new Promise(k => setTimeout(k, 3500)); for (let i = 0; i < 2; i++) await (await fetch(U)).text(); };
const U = 'http://localhost:8099/trek/';
(async () => {
  // doorgeefluik: zelfde site, maar met de bewaartijd van de echte server
  const luik = http.createServer((q, a) => {
    const r = http.request({ port: 8099, host: 'localhost', path: q.url, method: q.method, headers: { ...q.headers, host: 'localhost:8099' } }, n => {
      const h = { ...n.headers }; if (/\.(webp|mp3)/.test(q.url)) h['cache-control'] = 'public, max-age=31557600';
      a.writeHead(n.statusCode, h); n.pipe(a);
    });
    r.on('error', () => a.destroy()); q.pipe(r);
  }).listen(8098);
  await zet(OUD);
  const b = await chromium.launch({ args: ['--host-resolver-rules=MAP localhost:8099 127.0.0.1:8098'] }), { defaultBrowserType, ...ip } = devices['iPhone 13'], c = await b.newContext({ ...ip }), p = await c.newPage(); let fout = 0;
  const ok = (n, x) => (x ? console.log('goed', n) : (fout++, console.log('FOUT', n)));
  p.on('pageerror', e => ok(e.message, 0));
  await p.goto(U); await p.evaluate(() => (localStorage['trek-v1'] = JSON.stringify({ v: 1, ob: 1, piep: false }))); await p.reload(); await p.waitForTimeout(1500);
  const versie = () => p.evaluate(() => document.querySelector('script[src*="app.js"]').src.split('v=')[1]);
  // alles wat de oude app van een vogel kan tonen, komt zo in het geheugen van de telefoon
  const haal = () => p.evaluate(async () => {
    const l = [...new Set(VOGELS.flatMap(v => [...Object.keys(FOTOS[v.id] || {}).flatMap(k => [src(v, k), src(v, k, 1)]), ...(typeof lagenVan === 'function' && PLATEN[v.id] ? lagenVan(v.id) : []), ...(v.snd ? [typeof geluidSrc === 'function' ? geluidSrc(v.id) : `${TREK.app}geluid/${v.id}.mp3`] : [])]))], uit = [];
    const een = async () => { let u; while ((u = l.shift())) { const r = await fetch(u), h = await crypto.subtle.digest('SHA-256', await r.arrayBuffer()); uit.push([u, [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join(''), r.headers.get('cache-control')]); } };
    await Promise.all([een(), een(), een(), een()]); return uit;
  });
  const o = await haal(); console.log('oud', await versie(), o.length, 'bestanden'); ok('server laat een jaar bewaren', o.every(x => /31557600/.test(x[2])));
  await zet(NIEUW);
  await p.goto(U); await p.waitForTimeout(4000); await p.reload(); await p.waitForTimeout(2000);
  const n = await haal(), mis = n.filter(([u, h]) => createHash('sha256').update(fs.readFileSync(`${__dirname}/../media/${u.includes('.mp3') ? 'geluid' : 'fotos'}/${u.split('?')[0].split('/').pop()}`)).digest('hex') !== h).map(x => x[0]);
  console.log('nieuw', await versie(), n.length, 'bestanden'); ok('nieuwe versie draait', await versie() === fs.readFileSync(`${NIEUW}/trek-vogels.php`, 'utf8').match(/Version: (.+)/)[1]); ok(`geen oude beelden of geluiden (${mis.length}) ${mis.slice(0, 6).join(' ')}`, !mis.length);
  await p.evaluate(() => DOE.soort('grutto')); await p.waitForTimeout(1200); await p.screenshot({ path: __dirname + '/_bewaard.png' });
  console.log('fouten', fout); await b.close(); luik.close();
})().catch(e => { console.log('FOUT', e.message.slice(0, 300)); process.exit(1); });
