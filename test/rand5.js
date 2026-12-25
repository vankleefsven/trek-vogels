// Randen: bovenin een echt vast effen element (tegen de waas van iOS 26), onderin geen halve knoppen achter de menubalk.
// Schermen: 402x874 is de telefoon van de gebruiker; steeds met een lege app en met een app halverwege.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], err = [];
  const maten = [[402, 874, 96, 34, 'dark'], [402, 874, 96, 34, 'light'], [375, 667, 20, 0, 'dark'], [390, 844, 47, 34, 'light'], [430, 932, 96, 34, 'dark'], [320, 568, 20, 0, 'light']];
  const een = async ([w, h, bo, on, kl, st]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, colorScheme: kl, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await c.newPage();
    p.setDefaultTimeout(9000);
    p.on('pageerror', e => err.push(e.message));
    await p.addInitScript(([bo, on, st]) => {
      localStorage['trek-v1'] = JSON.stringify(st === 'leeg' ? { ob: 1, piep: false } : { ob: 1, piep: false, pad: { ntuinl: 3 }, l: { roodborst: { n: 3, d: 1 } }, z: ['blauwereiger', 'fuut', 'ijsvogel'].map((sp, i) => ({ id: 'za' + i, sp, t: Date.now() - i * 9e7, pl: '', no: '', kl: '' })) });
      document.addEventListener('DOMContentLoaded',()=>{if(bo>90)document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px') } });
    }, [bo, on, st]);
    await p.goto('http://localhost:8099/trek/');
    await p.waitForSelector('.route');
    for (const t of ['leren', 'spotten', 'lijst']) {
      await p.click(`#nav [data-w="${t}"]`);
      await p.evaluate(() => scrollTo(0, 0));
      await p.waitForTimeout(1100);
      const m = await p.evaluate(() => {
        const n = document.querySelector('#nav').getBoundingClientRect(), half = [];
        for (const e of document.querySelectorAll('#app button,#app .kn')) {
          const x = e.getBoundingClientRect();
          if (x.width && x.top < n.top - 2 && x.bottom > n.top + 2) half.push(`${e.textContent.trim().slice(0, 24) || e.className} ${Math.round(x.top)}-${Math.round(x.bottom)} balk ${Math.round(n.top)}`);
        }
        const el = document.elementFromPoint(innerWidth / 2, 3), s = getComputedStyle(el);
        return { half, rand: `${el.id} ${s.position} ${s.backgroundColor} ${el.offsetWidth}x${el.offsetHeight}` };
      });
      console.log(`${w}x${h} ${kl} ${st} ${t}`, m.half.length ? 'HALF ' + m.half.join(' | ') : 'goed', t === 'leren' ? m.rand : '');
      await p.screenshot({ path: `${__dirname}/r-${w}-${kl}-${st}-${t}.png` });
    }
    await c.close();
  };
  await Promise.all(maten.flatMap(m => ['leeg', 'bezig'].map(st => een([...m, st]))));
  console.log('fouten', err);
  await b.close();
})();
