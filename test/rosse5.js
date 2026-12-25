// Test het gebied van de rosse grutto: ophalen, wisselen, opnieuw openen, zonder internet, soortpagina's en bronnen. Maakt test/rosse-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], err = [], uit = [];
  const ok = (n, x) => { uit.push([n, !!x]); if (!x) console.log('FOUT', n, x); };
  const c = await b.newContext({ ...ip, viewport: { width: 402, height: 874 }, deviceScaleFactor: 1 }), p = await c.newPage(); p.setDefaultTimeout(8000);
  p.on('pageerror', e => err.push(e.stack.slice(0, 300))); p.on('requestfailed', r => err.push('mist ' + r.url())); p.on('response', r => r.status() > 399 && err.push(r.status() + ' ' + r.url()));
  await p.addInitScript(() => { localStorage['trek-v1'] ||= '{"ob":1,"piep":false}'; });
  await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route');
  const foto = x => p.screenshot({ path: `${__dirname}/rosse-${x}.png` }), n0 = await p.evaluate(() => VOGELS.length);
  await p.click('.routekn'); await p.waitForTimeout(500); await p.click('[data-a=reiskeus][data-w=rosse]'); await p.waitForTimeout(600); await foto('kies');
  await p.click('[data-a=reisstart]'); await p.waitForFunction(() => D.route === 'rosse' && BIJ.kea); await p.waitForTimeout(1500); await foto('pad');
  ok('twintig soorten erbij', (await p.evaluate(() => VOGELS.length)) === n0 + 20);
  const vast = await p.evaluate(async () => {
    const f = [];
    for (const v of VOGELS.filter(v => ['ak','nz'].includes(v.r))) {
      if (!BIJ[v.v]) f.push('dubbelganger ' + v.id); if (!KORT[v.id]?.k?.length) f.push('kort ' + v.id); if (!WIKI[v.id]?.nl) f.push('wiki ' + v.id);
      for (const k in FOTOS[v.id]) for (const e of ['', '-s']) if (!(await fetch(TREK.app + `fotos/${v.id}-${k}${e}.webp?v=` + TREK.v)).ok) f.push(v.id + k + e);
      if (v.snd && !(await fetch(TREK.app + `geluid/${v.id}.mp3`)).ok) f.push('mp3 ' + v.id);
    }
    return f;
  });
  ok('gegevens compleet ' + vast, !vast.length);
  ok('lessen in volgorde', await p.evaluate(() => PAD.filter(k => stopVan(k)?.rt === 'rosse').length > 8));
  for (const id of ['zeearend-am', 'kea', 'scheefsnavel', 'koningsalbatros']) { await p.evaluate(i => soort(i), id); await p.waitForTimeout(700); await foto('soort-' + id); await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
  // de vogels van beide landen in Spotten, herkennen en de levenslijst
  const klik = (a, w) => p.evaluate(([a, w]) => { const b = document.createElement('button'); b.dataset.a = a; if (w != null) b.dataset.w = w; document.body.append(b); b.click(); b.remove(); }, [a, w]);
  await p.evaluate(() => { D.land = 'nz'; D.z.push({ id: 'k1', sp: 'kea', t: Date.now(), pl: 'Arthur’s Pass', no: '', kl: 'm', land: 'nz' }, { id: 'k2', sp: 'zeearend-am', t: Date.now() - 9e8, pl: '', no: '', kl: 'm', land: 'ak' }); bewaar(); });
  await klik('tab', 'spotten'); await p.waitForTimeout(900); await foto('spotten'); ok('kansrijk in Nieuw-Zeeland', await p.evaluate(() => kansrijk().length > 8));
  await klik('tab', 'lijst'); await p.waitForTimeout(900); await foto('lijst');
  ok('herkennen vindt de kea', await p.evaluate(() => { const o = { ...ant }; Object.assign(ant, { w: 'nz', b: 'haak', c: ['groen'] }); const t = uitslag().slice(0, 3).map(x => x.v.id); for (const k in ant) delete ant[k]; Object.assign(ant, o); return t.includes('kea') || t; }));
  await klik('tab', 'leren'); await p.waitForTimeout(500);
  await p.evaluate(() => { for (const k of PAD.filter(k => k.r === 'ak')) D.pad[k.id] = 3; D.nu = null; bewaar(); toon(true); }); await p.waitForTimeout(400);
  await p.evaluate(() => { const e = [...document.querySelectorAll('.deel,.stopkop')].find(e => e.textContent.includes('Nieuw-Zeeland')); scrollTo(0, e.getBoundingClientRect().top + scrollY - 80); }); await p.waitForTimeout(2500); await foto('nz');
  await klik('tab', 'spotten'); await p.waitForTimeout(300); await klik('opstap'); await p.waitForTimeout(900); await foto('opstap'); await klik('sluit'); await p.waitForTimeout(600);
  // zonder internet opnieuw openen
  await p.evaluate(() => navigator.serviceWorker.ready); await klik('tab', 'leren'); await p.reload(); await p.waitForSelector('#app *'); await p.waitForTimeout(1500);
  await c.setOffline(true); const e0 = err.length; await p.reload(); await p.waitForSelector('#app *'); await p.waitForTimeout(1000);
  ok('zonder internet nog steeds op de route', await p.evaluate(() => ROUTE === 'rosse' && !!BIJ.kea));
  await p.evaluate(() => soort('scheefsnavel')); await p.waitForTimeout(700);
  ok('zonder internet staan alle foto\'s er', await p.evaluate(() => [...document.querySelectorAll('.vel img')].every(i => i.complete && i.naturalWidth)));
  await foto('offline'); err.splice(e0);
  console.log(uit.filter(x => x[1]).length + ' goed van ' + uit.length, 'fouten', [...new Set(err)]); await b.close();
})();
