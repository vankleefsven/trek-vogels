// De getekende tuinvogels: plaat, elk detail in elk kleed, koppen en de oefening. SOORT=vink,merel voor een deel. Met FOTO=1 maakt hij test/tu-*.png, dat duurt veel langer.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13']; let fout = 0; const mis = (...x) => (fout++, console.log('FOUT', ...x));
  const maten = [[402, 874, 96, 34, 'light'], [320, 568, 20, 0, 'dark']], alle = ['roodborst', 'koolmees', 'vink', 'goudvink', 'putter', 'pimpelmees', 'merel', 'huismus', 'winterkoning', 'ijsvogel', 'boomklever', 'staartmees', 'grotebontespecht', 'spreeuw', 'gaai', 'boomkruiper', 'zanglijster', 'groenling', 'heggenmus', 'ekster', 'houtduif', 'turksetortel', 'kauw', 'sijs', 'zwartekraai', 'wildeeend', 'meerkoet', 'waterhoen', 'fuut', 'blauwereiger', 'wittekwikstaart', 'boerenzwaluw', 'tjiftjaf', 'zwartkop', 'goudhaan', 'grutto', 'kievit', 'tureluur', 'scholekster', 'wulp', 'blauwborst', 'kiekendief', 'lepelaar', 'watersnip', 'ooievaar', 'kluut', 'rosse', 'bontbek', 'strandloper', 'visdief'], soorten = process.env.SOORT ? process.env.SOORT.split(',') : alle, werk = maten.flatMap(m => soorten.map(s => [m, s]));
  const doe = async ([[w, h, bo, on, cs], id]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 2, colorScheme: cs }), p = await c.newPage(), n = `${id}-${w}`; p.setDefaultTimeout(9000); p.on('pageerror', e => mis(n, e.stack.slice(0, 300))); p.on('response', r => r.status() >= 400 && mis(n, r.status(), r.url()));
    await p.addInitScript(([bo, on]) => {
      if (!localStorage['trek-v1']) localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false });
      document.addEventListener('DOMContentLoaded', () => { document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } });
    }, [bo, on]);
    const s = async (naam, t = 900) => { await p.waitForTimeout(t); if (process.env.FOTO) await p.screenshot({ path: `${__dirname}/tu-${n}-${naam}.png` }); };
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route'); await p.waitForTimeout(700);
    const d = await p.evaluate(id => ({ les: LESSEN.some(l => l.ids.includes(id)), hier: hier().length, afl: VOGELS.some(v => v.id !== id && rond(v).some(x => x.id === id)) }), id); if (!d.les || d.hier !== 50 || !d.afl) mis(n, 'gegevens', JSON.stringify(d));
    await p.evaluate(id => DOE.soort(id), id); await s('1heel', 1500);
    const kl = await p.evaluate(() => Object.keys(PLATEN[PL.id].kl));
    if (await p.evaluate(() => document.querySelector('.noot').textContent.toLowerCase().includes(BIJ[PL.id].nl.toLowerCase()))) mis(n, 'vergelijkt met zichzelf');
    await p.waitForFunction(() => !document.querySelector('.vel').getAnimations().length, null, { polling: 200, timeout: 30000 }); // het blad moet klaar zijn met omhoog schuiven, ook op een drukke machine
    const m = await p.evaluate(() => { const r = e => document.querySelector(e).getBoundingClientRect(), q = [...document.querySelectorAll('.pl-stip')].map(e => e.getBoundingClientRect()); let kort = 999; q.forEach((a, i) => q.forEach((c, j) => { if (j > i) kort = Math.min(kort, Math.hypot(a.x - c.x, a.y - c.y)); })); return { tekst: Math.round(innerHeight - r('.pl-tekst').bottom), stippen: Math.round(kort), breed: [...document.querySelectorAll('.plaat>*,.pl-koppen *')].filter(e => !e.closest('.pl-uit') && e.getBoundingClientRect().right > innerWidth).length, knop: [...document.querySelectorAll('.pl-kl button')].filter(e => e.scrollWidth > e.clientWidth).length }; }); console.log(n, JSON.stringify(m)); if (m.tekst < 0 || m.stippen < 32 || m.breed || m.knop) mis(n, 'maat', JSON.stringify(m));
    const hoog = await p.evaluate(() => document.querySelector('.pl-tekst').offsetHeight);
    for (const k of kl) for (let i = 0; i < 6; i++) { const r = await p.evaluate(([k, i]) => { plaatZet({ k, d: i }); const q = document.querySelector('.pl-ring'); return { h: document.querySelector('.pl-tekst').offsetHeight, l: parseFloat(q.style.left), t: parseFloat(q.style.top) }; }, [k, i]); if (Math.abs(r.h - hoog) > 2 || r.l < 5 || r.l > 95 || r.t < 5 || r.t > 95) mis(n, 'detail', k, i, JSON.stringify(r), hoog); if (w > 400) { await p.waitForTimeout(1100); if (process.env.FOTO) await p.locator('#plaat').screenshot({ path: `${__dirname}/tu-${n}-d${k}${i}.png` }); } }
    await p.evaluate(() => document.querySelector('.pl-koppen').closest('.blok').scrollIntoView()); await p.evaluate(() => document.querySelector('.vel').scrollBy(0, -170)); await s('2koppen', 700);
    await p.evaluate(() => document.querySelector('[data-a=oefenplaat]').click()); await p.waitForTimeout(500); const n8 = await p.evaluate(() => Q.st.length);
    for (let i = 0; i < n8; i++) {
      const st = await p.evaluate(() => ({ t: Q.st[Q.i].t, j: Q.st[Q.i].juist, v: Q.st[Q.i].t === 'tik' && detail(Q.st[Q.i].sp, Q.st[Q.i].kl, Q.st[Q.i].d).vak[0] })), goed = i !== 5 && i !== 2;
      if (st.t === 'tik') { const r = await p.locator('.pl-tik').boundingBox(), [x, y] = goed ? st.v : [740, 60]; await p.mouse.click(r.x + (x / 800) * r.width, r.y + (y / 760) * r.height); } else await p.locator(goed ? `.opties [data-w=${st.j}]` : `.opties button:not([data-w=${st.j}])`).first().click();
      const over = await p.evaluate(() => { const q = document.querySelector('.quiz .qin'); return q.scrollHeight - q.clientHeight; }); if (over > 2) mis(n, 'vraag past niet', st.t, over);
      await p.click('[data-a=controleer]'); await p.waitForTimeout(600); if (await p.evaluate(() => Q.ok) !== goed) mis(n, 'antwoord', st.t, goed); if (w > 400) await s(`q${i}${st.t}`, 500);
      const o2 = await p.evaluate(() => { const q = document.querySelector('.quiz .qin'); return q.scrollHeight - q.clientHeight; }); if (o2 > 2) console.log(n, 'na het nakijken scrolt', st.t, o2);
      await p.click('.qvoet [data-a=verder]');
    }
    await p.waitForTimeout(900); if (!(await p.evaluate(id => geleerd(id), id))) mis(n, 'niet geleerd'); while (await p.locator('[data-a=klaarverder]').count()) { await p.click('[data-a=klaarverder]'); await p.waitForTimeout(400); } if (!(await p.locator('#plaat').count())) mis(n, 'niet terug op de plaat');
    for (const g of id === soorten[0] ? ['tuin', 'sloot', 'bos', 'park', 'stad', 'water', 'zang'] : []) { await p.evaluate(() => DOE.sluit?.()); await p.evaluate(g => DOE.oefengroep('n' + g), g); await p.waitForTimeout(500); const q = await p.evaluate(() => [Q.st.length, new Set(Q.st.map(x => x.sp)).size]); if (q[0] !== 10 || q[1] !== 5) mis(n, 'mix', q); }
    await c.close();
  };
  await Promise.all([0, 1, 2, 3].map(async () => { for (let x; (x = werk.shift()); ) await doe(x).catch(e => mis(x[1], x[0][0], e.message.slice(0, 300))); }));
  console.log('fouten', fout); await b.close();
})();
