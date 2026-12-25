// Slotscherm van een les met lange feitjes en missers: past alles boven de knop? Maakt test/einde-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'];
  for (const [w, h, bo, on, R] of [[402, 874, 96, 34, 'grutto'], [390, 844, 47, 34, 'kolibrie'], [375, 667, 20, 0, 'rosse']]) {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await c.newPage(); p.on('pageerror', e => console.log('FOUT', e.message));
    await p.addInitScript(([bo, on, R]) => { localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, ...(R === 'grutto' ? {} : { route: R, routes: [R] }) }); document.addEventListener('DOMContentLoaded', () => { if (bo > 90) document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } }); }, [bo, on, R]);
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route'); let erg = -999;
    for (let i = 0; i < 12; i++) {
      await p.evaluate(i => { const l = hier(), v = l[(i * 5) % l.length], st = maakVraag(v, 'plaat'); start({ knoop: PAD[0].id, titel: 'Les 1', st: [st], vol: 0, soort: 'les', ids: [v.id] }); Object.assign(Q, { ids: [v.id], goed: 7, n: 8, top: 5, fout: l.slice(i, i + 4).map(x => x.id) }); quizKlaar(); }, i).catch(e => console.log(e.message.split('\n')[0]));
      await p.waitForTimeout(60);
      const o = await p.evaluate(() => { const q = document.querySelector('.einde .qin'); return q ? q.scrollHeight - q.clientHeight : -1; }); if (o > erg) { erg = o; await p.waitForTimeout(1500); await p.screenshot({ path: `${__dirname}/einde-${w}.png` }); }
    }
    console.log(w, h, 'grootste overloop', erg);
  }
  await b.close();
})();
