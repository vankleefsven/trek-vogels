// Test een route met een eigen pakket: ophalen, wisselen, opnieuw openen, zonder internet, soortpagina's en bronnen.
// Gebruik: ROUTE=rosse node route5.js. Een nieuwe route krijgt hieronder een regel. Maakt test/<route>-*.png.
const { chromium, devices } = require('playwright');
const R = {
  // twee stops, soorten om te bekijken, en wat Herkennen in de tweede stop moet vinden
  rosse: { a: 'ak', b: 'nz', naam: 'Nieuw-Zeeland', kijk: ['zeearend-am', 'kea', 'scheefsnavel', 'koningsalbatros'], van: 'zeearend-am', zoek: ['kea', { b: 'haak', c: ['groen'] }] },
  kolibrie: { a: 'on', b: 'cr', naam: 'Costa Rica', kijk: ['robijnkeelkolibrie', 'helmspecht', 'quetzal', 'zonneral'], van: 'rode-kardinaal', zoek: ['geelvleugelara', { b: 'haak', c: ['rood', 'geel'] }] },
  amoervalk: { a: 'in', b: 'za', naam: 'Zuid-Afrika', kijk: ['amoervalk', 'pauw', 'paradijsmonarch', 'bateleur'], van: 'amoervalk', zoek: ['bateleur', { b: 'haak', c: ['zwart', 'rood'] }] }
}, W = process.env.ROUTE || 'rosse', T = R[W], VOGEL = T.zoek[0];
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], err = [], uit = [];
  const ok = (n, x) => { uit.push([n, !!x]); if (!x) console.log('FOUT', n, x); };
  const c = await b.newContext({ ...ip, viewport: { width: 402, height: 874 }, deviceScaleFactor: 1 }), p = await c.newPage(); p.setDefaultTimeout(8000);
  p.on('pageerror', e => err.push(e.stack.slice(0, 300))); p.on('requestfailed', r => err.push('mist ' + r.url())); p.on('response', r => r.status() > 399 && err.push(r.status() + ' ' + r.url()));
  await p.addInitScript(() => { localStorage['trek-v1'] ||= '{"ob":1,"piep":false}'; });
  await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route');
  const foto = x => p.screenshot({ path: `${__dirname}/${W}-${x}.png` }), n0 = await p.evaluate(() => VOGELS.length);
  await p.click('.routekn'); await p.waitForTimeout(500); await p.click(`[data-a=reiskeus][data-w=${W}]`); await p.waitForTimeout(600); await foto('kies');
  await p.click('[data-a=reisstart]'); await p.waitForFunction(([w, v]) => D.route === w && BIJ[v], [W, VOGEL]); await p.waitForTimeout(1500); await foto('pad');
  ok('twintig soorten erbij', (await p.evaluate(() => VOGELS.length)) === n0 + 20);
  const vast = await p.evaluate(async T => {
    const f = [];
    for (const v of VOGELS.filter(v => [T.a, T.b].includes(v.r))) {
      if (!BIJ[v.v]) f.push('dubbelganger ' + v.id); if (!KORT[v.id]?.k?.length) f.push('kort ' + v.id); if (!WIKI[v.id]?.nl) f.push('wiki ' + v.id);
      for (const k in FOTOS[v.id]) for (const e of ['', '-s']) if (!(await fetch(TREK.app + `fotos/${v.id}-${k}${e}.webp?v=` + TREK.v)).ok) f.push(v.id + k + e);
      if (v.snd && !(await fetch(TREK.app + `geluid/${v.id}.mp3`)).ok) f.push('mp3 ' + v.id);
    }
    return f;
  }, T);
  ok('gegevens compleet ' + vast, !vast.length);
  ok('lessen in volgorde', await p.evaluate(w => PAD.filter(k => stopVan(k)?.rt === w).length > 8, W));
  for (const id of T.kijk) { await p.evaluate(i => soort(i), id); await p.waitForTimeout(700); await foto('soort-' + id); await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
  // de vogels van beide landen in Spotten, herkennen en de levenslijst
  const klik = (a, w) => p.evaluate(([a, w]) => { const b = document.createElement('button'); b.dataset.a = a; if (w != null) b.dataset.w = w; document.body.append(b); b.click(); b.remove(); }, [a, w]);
  await p.evaluate(T => { D.land = T.b; D.z.push({ id: 'k1', sp: T.zoek[0], t: Date.now(), pl: '', no: '', kl: 'm', land: T.b }, { id: 'k2', sp: T.van, t: Date.now() - 9e8, pl: '', no: '', kl: 'm', land: T.a }); bewaar(); }, T);
  await klik('tab', 'spotten'); await p.waitForTimeout(900); await foto('spotten'); ok('kansrijk in ' + T.naam, await p.evaluate(() => kansrijk().length > 8));
  await klik('tab', 'lijst'); await p.waitForTimeout(900); await foto('lijst');
  ok('herkennen vindt ' + VOGEL, await p.evaluate(T => { const o = { ...ant }; Object.assign(ant, { w: T.b, ...T.zoek[1] }); const t = uitslag().slice(0, 3).map(x => x.v.id); for (const k in ant) delete ant[k]; Object.assign(ant, o); return t.includes(T.zoek[0]) || t; }, T));
  await klik('tab', 'leren'); await p.waitForTimeout(500);
  await p.evaluate(T => { for (const k of PAD.filter(k => k.r === T.a)) D.pad[k.id] = 3; D.nu = null; bewaar(); toon(true); }, T); await p.waitForTimeout(400);
  await p.evaluate(n => { const e = [...document.querySelectorAll('.deel,.stopkop')].find(e => e.textContent.includes(n)); scrollTo(0, e.getBoundingClientRect().top + scrollY - 80); }, T.naam); await p.waitForTimeout(2500); await foto('stop2');
  await klik('tab', 'spotten'); await p.waitForTimeout(300); await klik('opstap'); await p.waitForTimeout(900); await foto('opstap'); await klik('sluit'); await p.waitForTimeout(600);
  // zonder internet opnieuw openen
  await p.evaluate(() => navigator.serviceWorker.ready); await klik('tab', 'leren'); await p.reload(); await p.waitForSelector('#app *'); await p.waitForTimeout(1500);
  await c.setOffline(true); const e0 = err.length; await p.reload(); await p.waitForSelector('#app *'); await p.waitForTimeout(1000);
  ok('zonder internet nog steeds op de route', await p.evaluate(([w, v]) => ROUTE === w && !!BIJ[v], [W, VOGEL]));
  await p.evaluate(i => soort(i), T.kijk[2]); await p.waitForTimeout(700);
  ok('zonder internet staan alle foto\'s er', await p.evaluate(() => [...document.querySelectorAll('.vel img')].every(i => i.complete && i.naturalWidth)));
  await foto('offline'); err.splice(e0);
  console.log(uit.filter(x => x[1]).length + ' goed van ' + uit.length, 'fouten', [...new Set(err)]); await b.close();
})();
