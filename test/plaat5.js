// De getekende baardman: plaat, details, kleden, koppen, oefening en de kaart in het leerpad. Maakt test/pl-*.png.
const AANTAL = require('../trek-vogels/app/vogels.js').length;
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13']; let fout = 0; const mis = (...x) => (fout++, console.log('FOUT', ...x));
  const S = [[402, 874, 96, 34, 'light'], [402, 874, 96, 34, 'dark'], [375, 667, 20, 0, 'light'], [320, 568, 20, 0, 'dark']].filter((x, i) => !process.env.EEN || i == process.env.EEN - 1);
  await Promise.all(S.map(async ([w, h, bo, on, cs]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 2, colorScheme: cs }), p = await c.newPage(), n = `${w}-${cs}`; p.setDefaultTimeout(25000); p.on('pageerror', e => mis(n, e.stack.slice(0, 300))); p.on('response', r => r.status() >= 400 && mis(n, r.status(), r.url()));
    await p.addInitScript(([bo, on]) => {
      if (!localStorage['trek-v1']) localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, z: [{ id: 'a', t: Date.now() - 9e7, n: 1, eigen: 'Baardman' }] });
      document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } });
    }, [bo, on]);
    const s = async (naam, t = 1000) => { await p.waitForTimeout(t); await p.screenshot({ path: `${__dirname}/pl-${n}-${naam}.png` }); };
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route'); await p.waitForTimeout(900);
    const d = await p.evaluate(() => ({ les: LESSEN.some(l => l.ids.includes('baardman')), hier: hier().length, eigen: D.z[0].sp, afl: VOGELS.some(v => v.id !== 'baardman' && rond(v).some(x => x.id === 'baardman')) })); if (d.les || d.hier !== AANTAL - 1 || d.eigen !== 'baardman' || d.afl) mis(n, 'gegevens', JSON.stringify(d));
    await p.evaluate(() => document.querySelector('.plaatkaart').scrollIntoView({ block: 'center' })); await s('0kaart'); await p.click('.plaatkaart'); await s('1heel', 1800);
    const m = await p.evaluate(() => { const r = e => document.querySelector(e).getBoundingClientRect(), q = [...document.querySelectorAll('.pl-stip')].map(e => e.getBoundingClientRect()); let kort = 999; q.forEach((a, i) => q.forEach((c, j) => { if (j > i) kort = Math.min(kort, Math.hypot(a.x - c.x, a.y - c.y)); })); return { tekst: Math.round(innerHeight - r('.pl-tekst').bottom), stippen: Math.round(kort), vorm: +(r('.pl-doek').width / r('.pl-doek').height).toFixed(3), breed: [...document.querySelectorAll('.plaat>*,.pl-koppen *')].filter(e => !e.closest('.pl-uit') && e.getBoundingClientRect().right > innerWidth).length, knop: [...document.querySelectorAll('.pl-kl button')].filter(e => e.scrollWidth > e.clientWidth).length }; }); console.log(n, JSON.stringify(m)); if (m.tekst < 0 || m.stippen < 32 || Math.abs(m.vorm - 1.053) > 0.01 || m.breed > 0 || m.knop) mis(n, 'maat');
    await p.locator('.pl-stip').nth(0).click(); await s('2baard', 1500); const hoog = await p.evaluate(() => document.querySelector('.pl-tekst').offsetHeight);
    for (const [i, k] of ['v', 'j', 'w'].entries()) { await p.locator(`.pl-kl [data-w=${k}]`).click(); await s(`3${i}${k}`, 900); }
    await p.locator('.pl-kl [data-w=m]').click();
    // elk detail in elk kleed: springt de tekstkaart niet, en staat de ring in beeld?
    for (const k of ['m', 'v', 'j', 'w']) for (let i = 0; i < 6; i++) { const r = await p.evaluate(([k, i]) => { plaatZet({ k, d: i }); const q = document.querySelector('.pl-ring'); return { h: document.querySelector('.pl-tekst').offsetHeight, l: parseFloat(q.style.left), t: parseFloat(q.style.top) }; }, [k, i]); if (Math.abs(r.h - hoog) > 2 || r.l < 5 || r.l > 95 || r.t < 5 || r.t > 95) mis(n, 'detail', k, i, JSON.stringify(r), hoog); }
    await p.evaluate(() => plaatZet({ k: 'm', d: 4 })); await s('4onder', 1500); await p.click('.vooruit'); await s('5staart', 1500); await p.click('.vooruit'); if (await p.evaluate(() => PL.d) !== -1) mis(n, 'rond');
    await p.locator('.pl-stip').nth(3).click(); await p.waitForTimeout(900); await p.locator('.pl-vlak').click(); if (await p.evaluate(() => PL.d) !== -1) mis(n, 'uitzoomen');
    await p.evaluate(() => document.querySelector('.pl-koppen').closest('.blok').scrollIntoView()); await p.evaluate(() => document.querySelector('.vel').scrollBy(0, -170)); await s('6koppen');
    await p.locator('.pl-koppen button').nth(3).click(); await p.waitForFunction(() => PL.k + PL.d + (document.querySelector('.vel').scrollTop < 5) === 'w0true', null, { timeout: 6000 }).catch(() => mis(n, 'kop')); await p.waitForTimeout(1300);
    await p.evaluate(() => document.querySelector('[data-a=oefenplaat]').click()); await p.waitForTimeout(500);
    for (let i = 0; i < 8; i++) {
      const st = await p.evaluate(() => ({ t: Q.st[Q.i].t, j: Q.st[Q.i].juist, v: Q.st[Q.i].t === 'tik' && detail(Q.st[Q.i].sp, Q.st[Q.i].kl, Q.st[Q.i].d).vak[0] })), goed = i !== 5 && i !== 2;
      if (i < 4 || i === 5) await s(`7${i}${st.t}`, 700);
      if (st.t === 'tik') { const r = await p.locator('.pl-tik').boundingBox(), [x, y] = goed ? st.v : [700, 80]; await p.mouse.click(r.x + (x / 800) * r.width, r.y + (y / 760) * r.height); } else await p.locator(goed ? `.opties [data-w=${st.j}]` : `.opties button:not([data-w=${st.j}])`).first().click();
      const over = await p.evaluate(() => { const q = document.querySelector('.quiz .qin'); return q.scrollHeight - q.clientHeight; }); if (over > 2) mis(n, 'vraag past niet', st.t, over);
      await p.click('[data-a=controleer]'); await p.waitForTimeout(700); if (await p.evaluate(() => Q.ok) !== goed) mis(n, 'antwoord', st.t, goed); if (i < 4 || i === 5) await s(`8${i}${st.t}`, 700);
      const o2 = await p.evaluate(() => { const q = document.querySelector('.quiz .qin'); return q.scrollHeight - q.clientHeight; }); if (o2 > 2) console.log(n, 'na het nakijken scrolt', st.t, o2);
      await p.click('.qvoet [data-a=verder]');
    }
    await s('9klaar', 1500); if (!(await p.evaluate(() => geleerd('baardman')))) mis(n, 'niet geleerd'); while (await p.locator('[data-a=klaarverder]').count()) { await p.click('[data-a=klaarverder]'); await p.waitForTimeout(400); } if (!(await p.locator('#plaat').count())) mis(n, 'niet terug op de plaat');
  }));
  console.log('fouten', fout); await b.close();
})();
