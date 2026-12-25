// Blijft de voortgang heel bij een update? Speelt eerst in de oude app (map met de uitgepakte zip), zet dan de nieuwe erover en vergelijkt. Gebruik: node overstap5.js <map oude plugin> <map nieuwe plugin> <plugin in WordPress>
const AANTAL = require('../trek-vogels/app/vogels.js').length;
const { chromium, devices } = require('playwright'), fs = require('fs');
const [, , OUD, NIEUW, DOEL] = process.argv, zet = van => fs.cpSync(van, DOEL, { recursive: true });
(async () => {
  zet(OUD);
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], c = await b.newContext({ ...ip }), p = await c.newPage(); let fout = 0;
  p.on('pageerror', e => (fout++, console.log('FOUT', e.message)));
  const ok = (n, x) => (x ? console.log('goed', n) : (fout++, console.log('FOUT', n)));
  const versie = () => p.evaluate(() => document.querySelector('script[src*="app.js"]').src.split('v=')[1]);
  const lees = () => p.evaluate(() => JSON.parse(localStorage['trek-v1']));
  for (let i = 0; i < 2; i++) await (await fetch('http://localhost:8099/trek/')).text(); // de site even laten wennen aan de andere bestanden
  await p.goto('http://localhost:8099/trek/'); await p.waitForTimeout(2500); await p.reload(); await p.waitForTimeout(1500);
  await p.evaluate(() => {
    const t = Date.now(), dag = new Date(t).toISOString().slice(0, 10), stap = { h: 3, t: t + 9e7 }; // zoals versie 5.3.2 het opslaat
    localStorage['trek-v1'] = JSON.stringify({ v: 1, ob: 1, piep: false, gps: false, plek: '', land: 'n', nu: null, uit: [], rust: {}, dag: { [dag]: 3 }, str: { n: 4, last: dag, best: 9, vrij: 1 }, l: { grutto: stap, kievit: stap }, pad: { n1l: 3, n1d: 2 },
      z: [{ id: 'a1', sp: 'grutto', t: t - 9e8, pl: 'Workum', no: 'eigen notitie', kl: 'm' }, { id: 'a2', eigen: 'Huismus', t: t - 8e8, pl: '', no: '', kl: '' }] });
  });
  await p.reload(); await p.waitForTimeout(1500);
  ok('oude app werkt offline', await p.evaluate(() => Promise.race([navigator.serviceWorker.ready.then(() => true), new Promise(k => setTimeout(k, 9000))]))); await p.reload(); await p.waitForTimeout(2500);
  const v0 = await versie(), d0 = await lees(); console.log('oud', v0, Object.keys(d0).join(' '));
  zet(NIEUW);
  await p.goto('http://localhost:8099/trek/'); await p.waitForTimeout(4000); await p.reload(); await p.waitForTimeout(2500);
  const d1 = await lees(), z1 = await p.evaluate(() => D.z); console.log(JSON.stringify(z1)); console.log('nieuw', await versie());
  ok('nieuwe code draait', await p.evaluate(n => typeof HOOFD !== 'undefined' && VOGELS.length === n, AANTAL));
  ok('lessen', JSON.stringify(d0.pad) === JSON.stringify(d1.pad)); ok('streak', d1.str.best === 9 && d1.str.n === 4); ok('geleerde vogels', JSON.stringify(d0.l) === JSON.stringify(d1.l)); ok('waarnemingen', z1.length === 2 && z1[0].sp === 'grutto' && z1[0].no === 'eigen notitie' && z1[0].t === d0.z[0].t && z1[1].sp === 'huismus');
  ok('op de gruttoroute', await p.evaluate(() => ROUTE === 'grutto'));
  await p.locator('#nav [data-w=lijst]').click(); await p.waitForTimeout(800); ok('lijst toont twee soorten', (await p.locator('.lijstkop em').textContent()) === '2');
  console.log('fouten', fout); await b.close();
})();
