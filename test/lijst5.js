// Zet alle soorten op de levenslijst en meldt elke naam die uit zijn tegel loopt.
// Gebruik: node lijst5.js. Maakt test/lijst-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], err = [], uit = [];
  await Promise.all([[402, 874, 96, 34], [390, 844, 47, 34], [375, 667, 20, 0], [320, 568, 20, 0]].map(async ([w, h, bo, on]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await c.newPage(); p.setDefaultTimeout(8000);
    p.on('pageerror', e => err.push(e.message));
    await p.addInitScript(([bo, on]) => {
      localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false });
      document.addEventListener('DOMContentLoaded', () => { if (bo > 90) document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } });
    }, [bo, on]);
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route'); await p.waitForFunction(() => ROUTES.every(r => geladen(r.id)));
    await p.evaluate(() => { D.z = VOGELS.map((v, i) => ({ id: 'z' + i, sp: v.id, t: Date.now() - i * 9e6, pl: '', no: '', kl: '' })); tab = 'lijst'; toon(true); });
    await p.waitForTimeout(600);
    const n = await p.evaluate(() => { const f = [], l = [...document.querySelectorAll('.tegels button')]; for (const t of l) { const b = t.querySelector('b'), r = document.createRange(); r.selectNodeContents(b); if (r.getBoundingClientRect().right > t.getBoundingClientRect().right - 6) f.push(b.textContent.replace(/\u00ad/g, '')); } return [l.length, f]; });
    uit.push(`${w}: ${n[0]} tegels, naam te breed: ${n[1].length} ${n[1].join(', ')}`);
    await p.screenshot({ path: `${__dirname}/lijst-${w}.png` });
  }));
  console.log(uit.sort().join('\n')); console.log('fouten', err); await b.close();
})();
