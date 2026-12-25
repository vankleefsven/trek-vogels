// Staat overal waar een land voorkomt de juiste vlag, en past het nog? Maakt test/vl-*.png.
const { chromium, devices } = require('playwright');
const KLEUR = { n: '#a2001d', e: '#ffda44', m: '#d80027', s: '#496e2d', ak: '#0052b4', nz: '#0052b4', on: '#d80027', cr: '#0052b4', in: '#ff9811', za: '#ffda44' };
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13']; let fout = 0;
  await Promise.all([[402, 874, 96, 34, 4, 'light'], [402, 874, 96, 34, 1, 'dark'], [320, 568, 20, 0, 4, 'dark'], [375, 667, 20, 0, 1, 'light']].map(async ([w, h, bo, on, n, cs]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 1.5, colorScheme: cs }), p = await c.newPage(); p.setDefaultTimeout(9000); p.on('pageerror', e => (fout++, console.log('FOUT', e.message)));
    await p.addInitScript(([bo, on, n]) => {
      const r = ['grutto', 'amoervalk', 'rosse', 'kolibrie'].slice(0, n), t = Date.now();
      if (!localStorage['trek-v1']) localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, route: r[0], routes: r, z: [{ id: 'a', t: t - 9e7, n: 1, sp: 'grutto', u: 'q' }, { id: 'b', t: t - 9e7, n: 2, sp: 'kievit', u: 'q' }, { id: 'c', t: t - 9e7, n: 1, eigen: 'Merel', u: 'q' }], uit: [{ id: 'q', t: t - 9e7, e: t - 8.8e7, land: 'n', pl: '' }] });
      document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } });
    }, [bo, on, n]);
    const foto = async naam => {
      await p.waitForTimeout(1100); await p.screenshot({ path: `${__dirname}/vl-${w}-${n}-${naam}.png` });
      const r = await p.evaluate(() => ({ breed: document.documentElement.scrollWidth - innerWidth, n: [...document.querySelectorAll('svg.vlag')].filter(e => e.getBoundingClientRect().width).length, scheef: [...document.querySelectorAll('svg.vlag')].filter(e => { const q = e.getBoundingClientRect(); return Math.abs(q.width - q.height) > 0.6 || (q.width && q.width < 12); }).length, over: [...document.querySelectorAll('.landen span,.k-w span,.chips button,.stopkop small,.routelijn li,.ringen li')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map(e => e.textContent).slice(0, 4) }));
      const mis = r.breed > 0 || r.scheef || !r.n || r.over.length; if (mis) fout++; console.log(w, cs, naam, JSON.stringify(r), mis ? 'FOUT' : 'ok');
    };
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route'); await p.waitForTimeout(1300); await foto('leren');
    await p.evaluate(() => document.querySelector('[data-a=reizen]').click()); await foto('reizen'); await p.evaluate(() => document.querySelector('.dicht-k')?.click()); await p.waitForTimeout(400);
    await p.locator('#nav [data-w=spotten]').click(); await p.waitForTimeout(500); await foto('spotten');
    await p.evaluate(() => scrollTo(0, 1e5)); await foto('eerder');
    await p.evaluate(() => { scrollTo(0, 0); document.querySelector('[data-a=opstap]').click(); }); await foto('heen'); await p.evaluate(() => document.querySelector('.dicht-k').click()); await p.waitForTimeout(400);
    await p.evaluate(() => document.querySelector('.hulp').click()); await foto('waar');
    await p.evaluate(() => document.querySelector('.terugkn').click()); await p.waitForTimeout(300); await p.locator('#nav [data-w=lijst]').click(); await foto('lijst');
    await p.evaluate(() => document.querySelector('.tegels [data-w=grutto]').click()); await p.waitForTimeout(700); await p.evaluate(() => document.querySelector('#jaar').scrollIntoView()); await foto('soort');
  }));
  // hoort bij elke stop de vlag van het juiste land?
  const p = await b.newPage(); await p.goto('http://localhost:8099/trek/'); await p.waitForTimeout(600);
  const m = await p.evaluate(K => STOPS.filter(s => !VLAGGEN[s.r]?.includes(K[s.r])).map(s => s.r), KLEUR); if (m.length) fout++; console.log('verkeerde of ontbrekende vlag:', m.join() || 'geen', '| fouten', fout); await b.close();
})();
