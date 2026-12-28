// Alleen Nederland in de app: verdwijnen er geen waarnemingen, en kloppen alle schermen zonder landkeuze? Maakt test/nl-*.png.
const AANTAL = require('../trek-vogels/app/vogels.js').length;
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13']; let fout = 0;
  const T = (n, ok, x = '') => { if (!ok) fout++; console.log(ok ? 'goed' : 'FOUT', n, x); };
  await Promise.all([['licht', 402, 874], ['donker', 320, 568]].map(async ([naam, w, h]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 1, colorScheme: naam === 'donker' ? 'dark' : 'light', serviceWorkers: 'block' }), p = await c.newPage();
    p.on('pageerror', e => T(naam + ' script', 0, e.message)); p.on('response', r => { if (r.status() >= 400) T(naam + ' bestand', 0, r.url()); });
    await p.addInitScript(() => { const t = Date.now(); localStorage['trek-v1'] ||= JSON.stringify({ ob: 1, piep: false, route: 'rosse', routes: ['rosse', 'kolibrie'], land: 'e', pad: { n1l: 3, e1l: 2 }, l: { scharrelaar: { n: 3, d: 1 }, grutto: { n: 3, d: t + 1e9 } },
      uit: [{ id: 'u1', t: t - 9e7, e: t - 8e7, land: 'e', pl: '' }],
      z: [{ id: 'z1', sp: 'scharrelaar', t: t - 9e7, n: 2, u: 'u1', pl: '', no: 'boven de rivier', kl: '' }, { id: 'z2', sp: 'kea', t: t - 8e8, n: 1, pl: '', no: '', kl: '' }, { id: 'z3', sp: 'ooievaar', t: t - 7e8, n: 1, pl: '', no: '', kl: '' }, { id: 'z4', sp: 'grutto', t: t - 6e8, n: 1, pl: '', no: '', kl: '' }] }); });
    const foto = async n => { await p.waitForTimeout(700); await p.screenshot({ path: `${__dirname}/nl-${n}-${naam}.png` }); const br = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); T(`${naam} ${n} past`, br <= 0, br); };
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route'); await foto('leren');
    const d = await p.evaluate(() => ({ n: VOGELS.length, les: hier().length, z: D.z.map(z => [z.sp || '', z.eigen || '', z.no].join('/')), land: D.land, route: D.route, routes: D.routes.length, leer: D.l.scharrelaar?.n, hfd: document.querySelectorAll('.route').length, reis: !!document.querySelector('[data-a=reizen]') }));
    T(naam + ' alle vogels, de baardman niet in de lessen', d.n === AANTAL && d.les === AANTAL - 1, d.n + ' ' + d.les);
    T(naam + ' waarnemingen bewaard', d.z.join() === '/Scharrelaar/boven de rivier,/Kea/,ooievaar//,grutto//', d.z.join());
    T(naam + ' oude route weg', d.land === 'n' && d.route === 'grutto' && !d.routes && d.hfd === 1 && !d.reis); T(naam + ' geleerd bewaard', d.leer === 3);
    await p.evaluate(() => document.querySelectorAll('.deel')[4].scrollIntoView({ block: 'start' })); await foto('hoofdstuk5');
    await p.evaluate(() => DOE.tab('lijst')); await foto('lijst'); T(naam + ' vier soorten', /4/.test(await p.locator('.lijstkop h1 em').innerText())); await p.click('[data-w=open]'); await p.waitForTimeout(300); T(naam + ' kaart', (await p.locator('.gezienkaart h2').innerText()) === '2 van ' + AANTAL);
    await p.click('[data-a=lijstf][data-w=open]'); await foto('open');
    await p.evaluate(() => DOE.tab('spotten')); await foto('spotten'); T(naam + ' oud uitstapje', /Spanje/.test(await p.locator('.uitjes').innerText()));
    await p.click('[data-a=opstap]'); await p.waitForTimeout(500); T(naam + ' meteen op pad', await p.evaluate(() => !!D.nu && D.nu.land === 'n')); await foto('oppad');
    await p.evaluate(() => DOE.tab('welke')); await foto('welke'); T(naam + ' geen plekvraag', /groot/.test(await p.locator('.vraagkop h1').innerText()));
    for (const s of ['blauwereiger', 'boomkruiper', 'fuut']) { await p.evaluate(s => DOE.soort(s), s); await foto(s); await p.evaluate(() => DOE.sluit()); }
    // een back-up van voor deze versie houdt zijn buitenlandse vogels
    await p.evaluate(() => importeer(new File([JSON.stringify({ app: 'trek', d: { l: {}, z: [{ id: 'zb1', sp: 'valegier', t: 1e12, n: 1 }], uit: [], routes: ['rosse'] } })], 'a.json'))); await p.waitForTimeout(400);
    T(naam + ' back-up', await p.evaluate(() => D.z.some(z => z.eigen === 'Vale gier' && !z.sp)));
    await p.evaluate(() => welkom()); await p.waitForTimeout(1600); await foto('welkom');
    // elke knoop van het pad start zonder fout
    const pad = await p.evaluate(() => { dicht(); let n = 0; for (const k of PAD) { speelKnoop(k.id); if (Q?.st.length > 2) n++; dicht(); } return [n, PAD.length]; }); T(naam + ' alle lessen', pad[0] === pad[1], pad.join());
  })); console.log('fouten', fout); await b.close();
})();
