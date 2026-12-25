// De bovenkant van de levenslijst met een en met vier routes: huidige route vooraan, eigen vogels meteen in beeld. Maakt test/lk-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13']; let fout = 0;
  await Promise.all([[402, 874, 96, 34, 'light', 4], [402, 874, 96, 34, 'dark', 4], [375, 667, 20, 0, 'light', 4], [402, 874, 96, 34, 'light', 1]].map(async ([w, h, bo, on, cs, n]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 1, colorScheme: cs }), p = await c.newPage(); p.on('pageerror', e => (fout++, console.log('FOUT', e.message)));
    await p.addInitScript(([bo, on, n]) => {
      const s = ['pauw', 'bateleur', 'kievit', 'grutto', 'quetzal', 'kea'], r = ['amoervalk', 'grutto', 'rosse', 'kolibrie'].slice(n === 1 ? 1 : 0, n === 1 ? 2 : 4);
      localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, route: r[0], routes: r, z: s.slice(n === 1 ? 2 : 0, n === 1 ? 4 : 6).map((sp, i) => ({ id: 'z' + i, sp, t: Date.now() - i * 9e6, pl: '', no: '', kl: '' })) });
      document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } });
    }, [bo, on, n]);
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route'); await p.waitForTimeout(1500); await p.locator('#nav [data-w=lijst]').click(); await p.waitForTimeout(1500);
    const m = await p.evaluate(() => { const u = document.querySelector('.ringen'), t = document.querySelector('.tegels button').getBoundingClientRect(), nav = document.querySelector('#nav').getBoundingClientRect().top; return { eerste: u.children[0].textContent, aantal: u.children.length, veegbaar: u.scrollWidth > u.clientWidth + 2, inBeeld: Math.round(nav - t.top), hoog: Math.round(t.height), pagina: document.documentElement.scrollWidth - innerWidth }; });
    console.log(w, cs, n + ' route(s)', JSON.stringify(m)); if (m.inBeeld < 90 || m.pagina > 0) fout++;
    await p.screenshot({ path: `${__dirname}/lk-${w}-${cs}-${n}.png` });
  }));
  console.log('fouten', fout); await b.close();
})();
