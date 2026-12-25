// De landkeuze met grote vlaggen: bij "Waar ga je heen?" en bij "Waar ben je?", met een route (4 landen) en met meer. Maakt test/land-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13']; let fout = 0; const mis = (...x) => (fout++, console.log('FOUT', ...x));
  await Promise.all([[402, 874, 96, 34, 'dark'], [402, 874, 96, 34, 'light'], [320, 568, 20, 0, 'light']].map(async ([w, h, bo, on, cs]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 2, colorScheme: cs }), p = await c.newPage(), n = `${w}-${cs}`; p.setDefaultTimeout(12000); p.on('pageerror', e => mis(n, e.message));
    await p.addInitScript(([bo, on]) => { localStorage['trek-v1'] ||= JSON.stringify({ ob: 1, piep: false }); document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } }); }, [bo, on]);
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route');
    const kijk = async (naam, aantal) => {
      await p.waitForTimeout(900); await p.screenshot({ path: `${__dirname}/land-${n}-${naam}.png` });
      const r = await p.evaluate(() => { const k = [...document.querySelectorAll('.keus button[data-w]')].filter(e => e.querySelector('.bolvlag')); return { n: k.length, vlag: k.every(e => e.querySelector('.bolvlag .vlag')), foto: k.some(e => e.querySelector('img')), rond: k.every(e => { const r = e.querySelector('.bolvlag').getBoundingClientRect(); return Math.abs(r.width - r.height) < 1 && r.width > 44; }), past: k.every(e => e.scrollWidth <= e.clientWidth + 1), start: document.querySelector('.plak .kn')?.getBoundingClientRect().bottom <= innerHeight }; });
      console.log(n, naam, JSON.stringify(r)); if (r.n < aantal || !r.vlag || r.foto || !r.rond || !r.past || (naam === 'heen' && !r.start)) mis(n, naam);
    };
    await p.evaluate(() => opstapBlad()); await kijk('heen', 4);
    await p.locator('.keus [data-w=s]').click(); if (await p.evaluate(() => D.land) !== 's') mis(n, 'kiezen'); await p.evaluate(() => DOE.sluit());
    await p.evaluate(() => haalGebied('amoervalk')).catch(() => p.evaluate(() => DOE.reizen('amoervalk')).then(() => p.waitForTimeout(700)).then(() => p.locator('.plak .kn').click()));
    await p.waitForFunction(() => landen().length > 4); await p.waitForTimeout(500); await p.evaluate(() => opstapBlad()); await kijk('meer', 5);
  }));
  console.log('fouten', fout); await b.close();
})();
