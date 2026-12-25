// De soortpagina helemaal doorgescrold. Gebruik: V=visarend node soort5.js <map>
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'];
  const c = await b.newContext({ ...ip, viewport: { width: 402, height: 874 }, deviceScaleFactor: 1 }), p = await c.newPage(); p.on('pageerror', e => console.log('FOUT', e.message));
  await p.addInitScript(() => {
    localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, route: 'amoervalk', routes: ['amoervalk', 'grutto'], z: [] });
    document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', '96px'); e.style.setProperty('--veilig', '34px'); } });
  });
  await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route'); await p.waitForTimeout(1500);
  await p.evaluate(v => soort(v), process.env.V || 'visarend'); await p.waitForTimeout(1300);
  for (let i = 0; i < 5; i++) { await p.evaluate(i => document.querySelector('.vel').scrollTo(0, i * 680), i); await p.waitForTimeout(700); await p.screenshot({ path: `${process.argv[2] || __dirname}/sp-${process.env.V}-${i}.png` }); }
  await b.close();
})();
