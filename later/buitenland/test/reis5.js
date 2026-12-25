// Schermbeelden van de trekroutes: kop, wereldbol, keuze en de kaart onderaan. Maakt test/reis-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], err = [];
  await Promise.all([['light', 402, 874], ['dark', 390, 797], ['light', 320, 568]].map(async ([kl, w, h], n) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, colorScheme: kl, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await c.newPage(); p.setDefaultTimeout(8000);
    p.on('pageerror', e => err.push(e.stack.slice(0, 300))); await p.addInitScript(() => { localStorage['trek-v1'] ||= '{"ob":1,"piep":false}' }); await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route');
    const foto = x => p.screenshot({ path: `${__dirname}/reis-${n}-${x}.png` }); await p.waitForTimeout(700); await foto(0);
    await p.click('.routekn'); await p.waitForTimeout(3200); await foto(1); await p.click('[data-a=reiskeus][data-w=rosse]'); await p.waitForTimeout(3500); await foto(2);
    await p.click('.dicht-k'); await p.evaluate(() => scrollTo(0, 1e6)); await p.waitForTimeout(1500); await foto(3);
    await p.evaluate(() => { D.nieuweDag = ''; welkom(0) }); await p.waitForTimeout(1500); await foto(4);
    await p.evaluate(() => { R = { reis: 'n', volg: 'e1l' }; klaarVerder() }); await p.waitForTimeout(3600); await foto(5); await p.evaluate(() => { R = { reis: 's', volg: '' }; klaarVerder() }); await p.waitForTimeout(2500); await foto(6);
  }));
  console.log('fouten', err); await b.close();
})();
