// Opent de echte site op iPhone-formaat en loopt de hoofdschermen langs. Verandert niets op de site. Gebruik: node live5.js <adres> <map voor beelden>
const { chromium, devices } = require('playwright');
(async () => {
  const [, , U, UIT] = process.argv, b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'];
  const c = await b.newContext({ ...ip, viewport: { width: 402, height: 874 }, deviceScaleFactor: 1 }), p = await c.newPage(); let fout = 0; p.setDefaultTimeout(15000);
  p.on('pageerror', e => (fout++, console.log('FOUT', e.message))); p.on('console', m => m.type() === 'error' && (fout++, console.log('console', m.text().slice(0, 250)))); p.on('response', r => r.status() >= 400 && (fout++, console.log(r.status(), r.url())));
  await p.addInitScript(() => { localStorage['trek-v1'] ||= JSON.stringify({ ob: 1, piep: false, z: [] }); });
  await p.goto(U); await p.waitForSelector('.route'); await p.waitForTimeout(2500); await p.screenshot({ path: UIT + '/live-1.png' });
  console.log('versie', await p.evaluate(() => TREK.v), 'vogels', await p.evaluate(() => VOGELS.length));
  await p.evaluate(() => DOE.reizen('amoervalk')); await p.waitForTimeout(1500); await p.screenshot({ path: UIT + '/live-2.png' });
  await p.locator('.plak .kn').click(); await p.waitForFunction(() => VOGELS.some(v => v.id === 'pauw')); await p.waitForTimeout(2500); await p.screenshot({ path: UIT + '/live-3.png' });
  console.log('na kiezen route', await p.evaluate(() => ROUTE), 'vogels', await p.evaluate(() => VOGELS.length));
  await p.locator('#nav [data-w=spotten]').click(); await p.waitForTimeout(1200); await p.screenshot({ path: UIT + '/live-4.png' });
  console.log('offline-werker', await p.evaluate(() => Promise.race([navigator.serviceWorker.ready.then(r => r.active.state), new Promise(k => setTimeout(() => k('niet klaar'), 15000))])));
  console.log('fouten', fout); await b.close();
})();
