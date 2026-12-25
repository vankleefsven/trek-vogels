// Blijven de tafereeltjes staan wat je ook aantikt? Tikt op de molen, op lessen, ernaast en op de knoppen van de lijst, en kijkt of het doek gevuld blijft.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(),
    { defaultBrowserType, ...ip } = devices['iPhone 13'];
  let fout = 0,
    n = 0;
  const mis = (...x) => (fout++, console.log('FOUT', ...x));
  const doe = async cs => {
    const c = await b.newContext({ ...ip, viewport: { width: 402, height: 874 }, colorScheme: cs, serviceWorkers: 'block' }),
      p = await c.newPage();
    p.setDefaultTimeout(8000);
    p.on('pageerror', e => mis(e.message));
    const start = async d => {
      await p.goto('http://localhost:8099/trek/');
      await p.evaluate(d => (localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, ...d })), d);
      await p.reload();
      await p.waitForSelector('.route');
      await p.waitForTimeout(700);
    };
    const kijk = async (wat, moet = 1) => {
      await p.waitForTimeout(350);
      const r = await p.evaluate(() =>
        [...document.querySelectorAll('[data-tafereel]')].map(e => {
          const d = e.getContext('2d').getImageData(0, 0, e.width, e.height).data;
          let k = 0;
          for (let i = 3; i < d.length; i += 4) k += d[i] > 0;
          return [e.dataset.tafereel, Math.round((k / d.length) * 400)];
        })
      );
      n++;
      if ((moet && !r.length) || r.some(x => x[1] < 15)) mis(cs, wat, JSON.stringify(r));
    };
    const dicht = () => p.evaluate(() => document.querySelector('#laag').firstChild && dicht());
    await start({});
    await kijk('begin');
    const m = await p.locator('.stopkop .tafereel').boundingBox(),
      tik = () => p.touchscreen.tap(m.x + 40, m.y + 40);
    await tik();
    await kijk('tik op de molen');
    for (let i = 0; i < 5; i++) {
      await p.evaluate(i => document.querySelectorAll('[data-a=knoop]')[i].click(), i);
      await kijk('les ' + i + ' open');
      await p.evaluate(() => scrollTo(0, 0));
      await p.waitForTimeout(200);
      await tik();
      await kijk('les ' + i + ' weggetikt');
    }
    for (const [naam, open] of [
      ['spiekbriefje', () => DOE.gidsje('ntuin')],
      ['les', () => speelKnoop('ntuinl')],
      ['instellingen', () => DOE.instellingen()]
    ]) {
      await p.evaluate(open);
      await p.waitForTimeout(300);
      await dicht();
      await kijk('na ' + naam);
    }
    for (const t of ['spotten', 'lijst', 'leren', 'lijst']) {
      await p.evaluate(t => DOE.tab(t), t);
      await kijk('scherm ' + t, t !== 'spotten');
    }
    for (const z of [[], [{ id: 'a', sp: 'merel', t: Date.now(), pl: '', no: '', kl: '' }]]) {
      await start({ z });
      await p.evaluate(() => DOE.tab('lijst'));
      await p.waitForTimeout(300);
      for (let i = 0; i < 8; i++) {
        const w = await p.evaluate(i => {
          const x = [...document.querySelectorAll('#app button')].filter(x => x.dataset.a !== 'tab')[i];
          if (!x) return '';
          x.click();
          return x.dataset.a + ' ' + (x.dataset.w || '');
        }, i);
        if (!w) break;
        await kijk('lijst: ' + w, 0);
        await dicht();
        await kijk('lijst na: ' + w, 0);
      }
    }
    await c.close();
  };
  await Promise.all(['dark', 'light'].map(doe)).catch(e => mis(e.message.slice(0, 300)));
  console.log(n, 'keer gekeken, fouten', fout);
  await b.close();
})();
