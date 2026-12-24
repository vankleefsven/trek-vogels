// De lucht per stop: drie momenten van elke streek, licht en donker, plus de beeldsnelheid.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], err = [];
  await Promise.all(['light', 'dark'].map(async kl => {
    const c = await b.newContext({ ...ip, viewport: { width: 402, height: 874 }, colorScheme: kl, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await c.newPage();
    p.on('pageerror', e => { err.push(e.message); console.log(e.message) }); p.setDefaultTimeout(9000);
    await p.addInitScript(() => { localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false }); document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', '96px'); e.style.setProperty('--veilig', '34px') } }) });
    await p.goto('http://localhost:8099/trek/');
    await p.waitForSelector('.route');
    for (const s of ['n', 'e', 'm', 's']) {
      await p.evaluate(s => { const e = document.querySelector('.route.th-' + s); scrollTo(0, s === 'n' ? 0 : e.getBoundingClientRect().top + scrollY - 170) }, s);
      for (let i = 0; i < 2; i++) { await p.waitForTimeout(i ? 3500 : 2600); await p.screenshot({ path: `${__dirname}/g-${kl}-${s}${i}.png` }) }
    }
    // alleen de lucht, zonder inhoud
    await p.addStyleTag({ content: '#app,#nav,#kopje{visibility:hidden!important}' });
    for (const s of ['n', 'e', 'm', 's']) {
      await p.evaluate(s => { const e = document.querySelector('.route.th-' + s); scrollTo(0, s === 'n' ? 0 : e.getBoundingClientRect().top + scrollY - 170) }, s);
      await p.waitForTimeout(3000); await p.screenshot({ path: `${__dirname}/g-${kl}-${s}2.png` });
    }
    await c.close();
  }));
  console.log('fouten', err);
  await b.close();
})();
