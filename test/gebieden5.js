// "Waar ga je heen?" en "Waar ben je?" met een en met vier routes: past het, en is de startknop meteen in beeld? Maakt test/ge-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13']; let fout = 0;
  await Promise.all([[402, 874, 96, 34, 4], [390, 844, 47, 34, 1], [375, 667, 20, 0, 4], [320, 568, 20, 0, 4]].map(async ([w, h, bo, on, n]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 1 }), p = await c.newPage(); p.setDefaultTimeout(6000); p.on('pageerror', e => (fout++, console.log('FOUT', e.message)));
    await p.addInitScript(([bo, on, n]) => {
      const r = ['grutto', 'amoervalk', 'rosse', 'kolibrie'].slice(0, n);
      if (!localStorage['trek-v1']) localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, route: r[0], routes: r, z: [] });
      document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } });
    }, [bo, on, n]);
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route'); await p.waitForTimeout(1500);
    await p.locator('#nav [data-w=spotten]').click(); await p.waitForTimeout(600); await p.click('[data-a=opstap]'); await p.waitForTimeout(1200); await p.waitForFunction(() => { const t = document.querySelector('[data-a=opstapnu]').getBoundingClientRect().bottom, s = window._t === t; window._t = t; return s && t <= innerHeight; }, null, { polling: 250 }).catch(() => {});
    const k = await p.evaluate(() => Math.round(innerHeight - document.querySelector('[data-a=opstapnu]').getBoundingClientRect().bottom)); await p.screenshot({ path: `${__dirname}/ge-${w}-${n}-op.png` });
    await p.locator('[data-a=land]').nth(1).click(); const kies = await p.locator('[data-a=land]').nth(1).getAttribute('aria-pressed');
    const over = await p.evaluate(() => { const v = document.querySelector('.vel'); return v.scrollHeight - v.clientHeight; });
    await p.click('.dicht-k'); await p.waitForTimeout(500); await p.evaluate(() => scrollTo(0, 0)); await p.locator('.hulp').first().click(); await p.waitForTimeout(1200); await p.screenshot({ path: `${__dirname}/ge-${w}-${n}-waar.png` });
    console.log(w, n + ' route(s)', 'ruimte onder startknop', k, '| gekozen', kies, '| scrolt', over); if (k < 0 || kies !== 'true') fout++;
  }));
  console.log('fouten', fout); await b.close();
})();
