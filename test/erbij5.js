// De knop "Vogel toevoegen" in de levenslijst blijft boven het menu: leeg, met 1 en met veel vogels, bovenaan, halverwege en onderaan, in beide lijsten.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13']; let fout = 0; const mis = (...x) => (fout++, console.log('FOUT', ...x));
  await Promise.all([[402, 874, 96, 34, 'dark'], [402, 874, 96, 34, 'light'], [320, 568, 20, 0, 'light']].map(async ([w, h, bo, on, cs]) => { for (const aantal of [0, 1, 20]) {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 2, colorScheme: cs }), p = await c.newPage(), n = `${w}-${cs}-${aantal}`; p.setDefaultTimeout(12000); p.on('pageerror', e => mis(n, e.message));
    await p.addInitScript(([bo, on]) => { localStorage['trek-v1'] ||= JSON.stringify({ ob: 1, piep: false }); document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } }); }, [bo, on]);
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route');
    await p.evaluate(n => { for (const v of VOGELS.slice(0, n)) DOE.ooit(v.id); }, aantal); await p.waitForTimeout(400); await p.evaluate(() => { while (typeof blad !== 'undefined' && blad) dicht(); }).catch(() => {}); await p.locator('#nav [data-w=lijst]').click(); await p.waitForTimeout(700);
    for (const f of ['gezien', 'open']) { await p.locator(`[data-a=lijstf][data-w=${f}]`).click(); await p.waitForTimeout(400);
      for (const d of [0, 0.5, 1]) {
        await p.evaluate(d => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * d), d); await p.waitForTimeout(250);
        const r = await p.evaluate(() => { const k = document.querySelector('.erbijknop .kn').getBoundingClientRect(), n = document.querySelector('#nav').getBoundingClientRect(), t = document.elementFromPoint(k.x + k.width / 2, k.y + k.height / 2); return { ruimte: Math.round(n.top - k.bottom), boven: Math.round(k.top), raak: !!t?.closest('[data-a=erbij]'), einde: Math.round(n.top - [...document.querySelectorAll('.tegels button,.rijen li')].reduce((m, e) => Math.max(m, e.getBoundingClientRect().bottom), 0)) }; });
        if (await p.evaluate(() => +getComputedStyle(document.querySelector('#voet')).zIndex >= +getComputedStyle(document.querySelector('.erbijknop')).zIndex)) mis(n, 'vervaging ligt over de knop');
        if (r.ruimte < 6 || !r.raak || r.boven < 0 || (d === 1 && r.einde < 60 && (f === 'open' || aantal))) mis(n, f, d, JSON.stringify(r));
        if (d < 1) await p.screenshot({ path: `${__dirname}/erbij-${n}-${f}-${d}.png` });
      } }
    await p.locator('.erbijknop .kn').click(); await p.waitForSelector('#erbijl'); await c.close(); } }));
  console.log('fouten', fout); await b.close();
})();
