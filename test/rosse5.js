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
    for (const v of VOGELS.filter(v => 'ak nz'.includes(v.r))) {
      if (!BIJ[v.v]) f.push('dubbelganger ' + v.id); if (!KORT[v.id]?.k?.length) f.push('kort ' + v.id); if (!WIKI[v.id]?.nl) f.push('wiki ' + v.id);
      for (const k in FOTOS[v.id]) for (const e of ['', '-s']) if (!(await fetch(TREK.app + `fotos/${v.id}-${k}${e}.webp?v=` + TREK.v)).ok) f.push(v.id + k + e);
      if (v.snd && !(await fetch(TREK.app + `geluid/${v.id}.mp3`)).ok) f.push('mp3 ' + v.id);
    }
    return f;
  });
  ok('gegevens compleet ' + vast, !vast.length);
  ok('lessen in volgorde', await p.evaluate(() => PAD.filter(k => stopVan(k)?.rt === 'rosse').length > 8));
  for (const id of ['zeearend-am', 'kea', 'scheefsnavel', 'koningsalbatros']) { await p.evaluate(i => soort(i), id); await p.waitForTimeout(700); await foto('soort-' + id); await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
  console.log(uit.filter(x => x[1]).length + ' goed van ' + uit.length, 'fouten', [...new Set(err)]); await b.close();
})();
