// De drie tafereeltjes: bewegen, passen in beeld, stil bij rustige weergave en achter een blad. Maakt test/ta-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13']; let fout = 0; const T = (n, x, ...r) => (x ? console.log('goed', n) : (fout++, console.log('FOUT', n, ...r)));
  const een = async ([w, h, bo, on, cs, stil]) => {
    const n = `${w}-${cs}${stil ? '-stil' : ''}`, c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 2, colorScheme: cs, reducedMotion: stil ? 'reduce' : 'no-preference', serviceWorkers: 'block' }), p = await c.newPage(); p.setDefaultTimeout(9000);
    p.on('pageerror', e => T(n, 0, e.stack.slice(0, 300))); p.on('response', r => r.status() >= 400 && T(n, 0, r.status(), r.url()));
    await p.addInitScript(([bo, on]) => { localStorage['trek-v1'] ||= JSON.stringify({ ob: 1, piep: false }); document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } }); }, [bo, on]);
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route');
    const som = () => p.evaluate(() => { const k = document.querySelector('.tafereel'), d = k.getContext('2d').getImageData(0, 0, k.width, k.height).data; let s = 0; for (let i = 0; i < d.length; i += 52) s = (s * 31 + d[i]) | 0; return s; });
    for (const [naam, ga] of [['molen', () => p.evaluate(() => DOE.tab('leren'))], ['boek', () => p.evaluate(() => DOE.tab('lijst'))], ['verrekijker', () => p.click('[data-a=lijstf][data-w=open]')]]) {
      await ga(); await p.waitForTimeout(1300); T(n + ' ' + naam, (await p.locator('.tafereel').getAttribute('data-tafereel')) === naam);
      const a = await som(); await p.waitForTimeout(400); T(`${n} ${naam} ${stil ? 'staat stil' : 'beweegt'}`, ((await som()) === a) === !!stil);
      if (naam === 'boek') {
        const m = await p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(), k = r('.leeg .kn'), t = r('.boekje'); return { h: Math.round(t.height), vrij: Math.round(r('.erbijknop .kn').top - k.bottom), breed: document.documentElement.scrollWidth - innerWidth, boven: Math.round(t.top - r('.lijstkop').bottom) }; }); console.log(n, JSON.stringify(m)); T(n + ' alles in beeld', m.vrij >= 0 && m.breed <= 0 && m.h >= 118, JSON.stringify(m));
        T(n + ' handschrift', await p.evaluate(() => document.fonts.check('600 33px Caveat')));
      }
      await p.screenshot({ path: `${__dirname}/ta-${n}-${naam}.png` });
      if (!stil && w > 400 && naam !== 'boek') for (const t of [2, 6, 11]) { await p.evaluate(t => TAFEREEL.zet(t), t); await p.locator('.stopkop').first().screenshot({ path: `${__dirname}/ta-${cs}-${naam}${t}.png` }); }
      if (!stil && naam === 'boek') {
        const ms = await p.evaluate(() => { const t = performance.now(); for (let i = 0; i < 60; i++) TAFEREEL.zet(i / 5); return (performance.now() - t) / 60; }); console.log(n, 'ms per beeld', ms.toFixed(1)); T(n + ' vlot', ms < 14, ms);
        if (w > 400) for (const t of [0.8, 2.0, 2.5, 3.2, 5.6, 9.6, 11.1, 11.3, 11.5, 11.7, 11.9, 12.6]) { await p.evaluate(t => TAFEREEL.zet(t), t); await p.screenshot({ clip: { x: 0, y: 160, width: 402, height: 330 }, path: `${__dirname}/ta-${cs}-b${String(t).replace('.', '_')}.png` }); }
        await p.locator('.boekje').click(); await p.waitForTimeout(700); T(n + ' tik op het boekje', /Vogel toevoegen/.test(await p.locator('.vel h2').first().innerText())); await p.evaluate(() => DOE.sluit()); await p.waitForTimeout(500);
      }
    }
    await p.evaluate(() => welkom(2)); await p.waitForTimeout(1200); const q = () => p.evaluate(() => { const k = document.querySelector('.welkom>.tafereel'), d = k.getContext('2d').getImageData(0, 0, k.width, k.height).data; let s = 0; for (let i = 0; i < d.length; i += 52) s = (s * 31 + d[i]) | 0; return s; }), a1 = await q(); await p.waitForTimeout(400);
    T(`${n} polder ${stil ? 'staat stil' : 'beweegt'}`, ((await q()) === a1) === !!stil); const o = await p.evaluate(() => { const e = document.querySelector('.welkom'), l = [...e.querySelectorAll('.kn')].at(-1).getBoundingClientRect(); return [e.scrollHeight - e.clientHeight, Math.round(innerHeight - l.bottom)]; }); T(n + ' polder: alle knoppen in beeld', o[0] <= 0 && o[1] >= 0, o.join()); await p.screenshot({ path: `${__dirname}/ta-${n}-polder.png` });
    await c.close();
  };
  await Promise.all([[402, 874, 96, 34, 'light'], [402, 874, 96, 34, 'dark'], [320, 568, 20, 0, 'dark'], [375, 667, 20, 0, 'light', 1]].map(x => een(x).catch(e => T(x.join(), 0, e.message.slice(0, 300)))));
  console.log('fouten', fout); await b.close();
})();
