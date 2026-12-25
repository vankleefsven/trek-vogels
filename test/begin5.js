// Eerste keer openen en de instellingen, op de maat van de echte telefoon. Maakt test/be-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'];
  await Promise.all(['light', 'dark'].map(async cs => {
    const c = await b.newContext({ ...ip, viewport: { width: 402, height: 874 }, deviceScaleFactor: 1, colorScheme: cs }), p = await c.newPage(); p.setDefaultTimeout(6000); p.on('pageerror', e => console.log('FOUT', e.message));
    await p.addInitScript(() => document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', '96px'); e.style.setProperty('--veilig', '34px'); } }));
    const f = async n => { await p.waitForTimeout(1300); await p.screenshot({ path: `${__dirname}/be-${cs}-${n}.png` }); };
    await p.goto('http://localhost:8099/trek/'); await f(1); await p.click('[data-a=welkom]'); await f(2); await p.click('[data-a=welkom]'); await f(3);
    await p.evaluate(() => { localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, route: 'grutto', routes: ['grutto'], z: [] }); }); await p.reload(); await p.waitForSelector('.route');
    await p.locator('[data-a=instellingen]').first().click(); await f(4); await p.evaluate(() => document.querySelector('.vel').scrollTo(0, 9999)); await f(5);
  }));
  await b.close();
})();
