// De uitslag van Herkennen: twijfelachtig, zeker en geen match, licht en donker, met de randen van de telefoon. Maakt test/treffer-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'];
  const gev = { ara: ['kolibrie', { w: 'cr', maat: 3, g: null, b: 'haak', c: ['rood', 'geel'], h: 'bos' }], twijfel: ['', { w: 'n', maat: 2, g: ['prikt'], b: null, c: ['bruin'], h: 'weide' }], niets: ['', { w: 'n', maat: 0, g: ['paraplu'], b: 'haak', c: ['roze'], h: 'berg' }] };
  await Promise.all([[402, 874, 96, 'light'], [402, 874, 96, 'dark'], [320, 568, 20, 'light']].map(async ([w, h, bo, cs]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, colorScheme: cs, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await c.newPage(); p.on('pageerror', e => console.log('FOUT', e.message));
    for (const [n, [rt, a]] of Object.entries(gev)) {
      await p.goto('http://localhost:8099/trek/'); await p.evaluate(rt => (localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, ...(rt ? { route: rt, routes: [rt] } : {}) })), rt); await p.reload(); await p.waitForSelector('.route'); await p.waitForTimeout(400);
      await p.evaluate(([bo, a]) => { for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', bo > 90 ? '34px' : '0px'); } DOE.tab('spotten'); DOE.tab('welke'); Object.assign(ant, a); toon(true); }, [bo, a]);
      await p.waitForTimeout(1500); await p.screenshot({ path: `${__dirname}/treffer-${w}-${cs}-${n}.png` });
      console.log(w, cs, n, await p.evaluate(() => { const n = document.querySelector('#nav').getBoundingClientRect().top, k = document.querySelector('.treffer .acties'); return [document.querySelector('h1').textContent, document.querySelector('.treffer b')?.textContent, k ? Math.round(k.getBoundingClientRect().bottom - n) : '-']; }));
    }
  }));
  await b.close();
})();
