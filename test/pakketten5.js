// Speelt de overstap naar vogelpakketten na: site en telefoon op een oude versie, dan de nieuwe zip er met de hand overheen. De pakketten komen van een
// nagespeeld GitHub (poort 8097, zie trek-proef.php). Gebruik: node pakketten5.js <map oude plugin> <map nieuwe plugin> <map van WordPress>
const { chromium, devices } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path');
const [, , OUD, NIEUW, WP] = process.argv, P = WP + '/wp-content/plugins/trek-vogels', M = WP + '/wp-content/uploads/trek-media', U = 'http://localhost:8099/trek/', wacht = ms => new Promise(k => setTimeout(k, ms));
let fout = 0, stuk = true, gehaald = [];
const ok = (n, x) => (x ? console.log('goed', n) : (fout++, console.log('FOUT', n)));
const opzij = d => fs.existsSync(d) && fs.renameSync(d, `${require('os').tmpdir()}/trek-opzij-${path.basename(d)}-${Date.now()}`);
(async () => {
  const hub = http.createServer((q, a) => {
    const f = path.join(__dirname, '..', q.url.split('?')[0]); gehaald.push(path.basename(f));
    // het derde pakket komt de eerste keer verminkt aan
    if (stuk && gehaald.length === 3) { stuk = false; a.writeHead(200); return a.end('kapot'); }
    if (!fs.existsSync(f)) { a.writeHead(404); return a.end(); }
    setTimeout(() => { a.writeHead(200); fs.createReadStream(f).pipe(a); }, 250);
  }).listen(8097);
  opzij(M); opzij(P); fs.cpSync(OUD, P, { recursive: true }); await wacht(2500);
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], c = await b.newContext({ ...ip }), p = await c.newPage();
  p.on('pageerror', e => ok(e.message, 0));
  const versie = () => p.evaluate(() => TREK.v), klaar = async () => { for (let i = 0; i < 60 && !(await p.evaluate(() => off.t && off.n >= off.t)); i++) await wacht(700); return p.evaluate(() => off.n); };
  await p.goto(U); await p.evaluate(() => (localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, pad: { tuinl: 3 } }))); await p.reload(); await p.waitForSelector('.route');
  const n0 = await klaar(), v0 = await versie(); console.log('telefoon op', v0, 'met', n0, 'bestanden');
  // de nieuwe zip erover, zoals WordPress dat doet: oude map weg, nieuwe ervoor in de plaats
  opzij(P); fs.cpSync(NIEUW, P, { recursive: true }); await wacht(2500);
  const n = await b.newContext({ ...ip }), q = await n.newPage(), r = await q.goto(U);
  ok('nieuwe bezoeker: wachtpagina met 503', r.status() === 503 && /De vogels komen eraan/.test(await q.content())); await wacht(600); await q.screenshot({ path: __dirname + '/_wacht.png' });
  await p.reload(); await p.waitForSelector('.route'); ok('telefoon houdt zolang de oude app: ' + (await versie()), (await versie()) === v0);
  await p.evaluate(() => DOE.soort('kerkuil')); await wacht(1200); ok('met tekening', await p.evaluate(() => [...document.querySelectorAll('.vel .pl-doek img')].every(i => i.naturalWidth)));
  const lijst = Object.keys(JSON.parse(fs.readFileSync(NIEUW + '/app/pakketten.txt'))), t = Date.now();
  await n.close();
  for (;;) { const s = (await fetch(U)).status; if (s === 200) break; if (Date.now() - t > 170e3) { ok('pakketten op tijd', 0); break; } await wacht(3000); }
  console.log('pakketten binnen na', Math.round((Date.now() - t) / 1000), 's,', gehaald.length, 'keer opgehaald');
  ok('alle pakketten staan er', lijst.every(x => fs.existsSync(M + '/' + x)) && fs.readdirSync(M).filter(x => x !== '.htaccess').length === lijst.length); ok('kapot pakket opnieuw gehaald, de rest een keer', gehaald.length === lijst.length + 1);
  let net = 0; p.on('request', x => x.url().includes('/trek-media/') && !x.serviceWorker() && net++); let sw = 0; c.on('request', x => x.serviceWorker() && x.url().includes('/trek-media/') && sw++);
  await p.goto(U); await wacht(4000); await p.reload(); await p.waitForSelector('.route'); const n1 = await klaar();
  ok('nieuwe versie ' + (await versie()), (await versie()) !== v0); ok(`telefoon heeft alles: ${n1}`, n1 === n0); ok(`niets opnieuw gedownload (${sw})`, sw === 0); ok('voortgang bewaard', await p.evaluate(() => D.pad.tuinl === 3));
  await c.setOffline(true); await p.reload(); await p.waitForSelector('.route'); await p.evaluate(() => DOE.soort('grotestern')); await wacht(1200);
  ok('zonder internet tekening en geluid', await p.evaluate(async () => [...document.querySelectorAll('.vel .pl-doek img')].every(i => i.naturalWidth) && (await (await fetch(geluidSrc('grotestern'))).blob()).size > 4e3));
  await b.close(); hub.close(); console.log('fouten', fout); process.exit(fout ? 1 : 0);
})().catch(e => { console.log('FOUT', e.message.slice(0, 400)); process.exit(1); });
