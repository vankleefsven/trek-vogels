// Hoeveel rekentijd kost de app per beeld (script, opmaak, indeling), los van de videokaart? Onder de 4 ms is ruim soepel.
const { chromium, devices } = require('playwright'); (async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'];
  for (const tab of ['leren', 'spotten', 'lijst']) {
    const c = await b.newContext({ ...ip, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await c.newPage(), cd = await c.newCDPSession(p);
    await p.addInitScript(() => { localStorage['trek-v1'] = '{"ob":1}' }); await p.goto('http://localhost:8099/trek/#' + tab); await p.waitForSelector('#nav button'); await p.waitForTimeout(6000);
    await cd.send('Performance.enable'); const m = async () => Object.fromEntries((await cd.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
    for (const [wat, stap] of [['stil', 0], ['scrollen', 14]]) {
      const a = await m(), n = await p.evaluate(stap => new Promise(k => { let n = 0; const t0 = performance.now(), t = () => { scrollBy(0, stap); n++; performance.now() - t0 < 3000 ? requestAnimationFrame(t) : k(n) }; requestAnimationFrame(t) }), stap), z = await m(), d = k => ((z[k] - a[k]) * 1000 / n).toFixed(2);
      console.log(tab, wat, n, 'beelden | script', d('ScriptDuration'), 'opmaak', d('RecalcStyleDuration'), 'indeling', d('LayoutDuration'), 'alles', d('TaskDuration'), 'ms per beeld');
    } await c.close();
  } await b.close();
})();
