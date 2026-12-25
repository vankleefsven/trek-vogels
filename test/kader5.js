// Staat elke vogel helemaal in zijn kader? Loopt alle vogels na op de uitslag van Herkennen, bij een waarneming, op de lijst en na een uitstapje. Gebruikt gereedschap/vogelvak.json. Maakt test/ka-*.png.
const { chromium, devices } = require('playwright'),
  VAK = require('../gereedschap/vogelvak.json');
(async () => {
  const b = await chromium.launch(),
    { defaultBrowserType, ...ip } = devices['iPhone 13'];
  let fout = 0,
    n = 0;
  const mis = (...x) => (fout++, console.log('FOUT', ...x));
  await Promise.all(
    [
      [402, 874, 62, 34, 'dark'],
      [320, 568, 20, 0, 'light'],
      [430, 932, 62, 34, 'light']
    ].map(async ([w, h, bo, on, cs]) => {
      const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, colorScheme: cs, deviceScaleFactor: 2, serviceWorkers: 'block' }),
        p = await c.newPage();
      p.setDefaultTimeout(9000);
      p.on('pageerror', e => mis(w, e.message));
      p.on('response', r => r.status() >= 400 && mis(r.url()));
      await p.addInitScript(
        ([bo, on]) => {
          document.addEventListener('DOMContentLoaded', () => {
            document.documentElement.classList.add('waas');
            for (const e of [document.documentElement, document.body]) {
              e.style.setProperty('--boven', bo + 'px');
              e.style.setProperty('--veilig', on + 'px');
            }
          });
        },
        [bo, on]
      );
      await p.goto('http://localhost:8099/trek/');
      await p.evaluate(
        () =>
          (localStorage['trek-v1'] = JSON.stringify({
            ob: 1,
            piep: false,
            uit: [{ t: 1766e9, e: 1766e9 + 36e5, pl: '' }],
            z: VOGELS.map((v, i) => ({ id: 'z' + i, sp: v.id, t: 1766e9 + i * 1e3, n: 1, pl: '', no: '', kl: '' }))
          }))
      );
      await p.reload();
      await p.waitForSelector('.route');
      const meet = async waar => {
        await p.waitForFunction(() => [...document.images].every(i => i.loading === 'lazy' || i.complete));
        const r = await p.evaluate(VAK => {
          const uit = [];
          let n = 0;
          for (const i of document.images) {
            const m = i.src.match(/fotos\/(.+?)-([a-z])(-s)?\.webp/),
              e = { width: i.offsetWidth, height: i.offsetHeight };
            if (!m || !e.width) continue;
            n++;
            const v = VAK[m[1] + '-' + m[2]],
              s = Math.max(e.width, e.height),
              [px, py] = getComputedStyle(i).objectPosition.split(' ').map(parseFloat),
              ox = ((s - e.width) * px) / 100,
              oy = ((s - e.height) * py) / 100,
              k = [ox / s - v[0] / 100, oy / s - v[1] / 100, v[2] / 100 - (ox + e.width) / s, v[3] / 100 - (oy + e.height) / s],
              a = Math.max(...k);
            if (a > 0.035)
              uit.push(
                m[1] +
                  ' ' +
                  (i.closest('[class]')?.className || i.parentNode.tagName) +
                  ' ' +
                  e.width +
                  'x' +
                  e.height +
                  ' ' +
                  Math.round(a * 100) +
                  '%'
              );
          }
          return { uit, n };
        }, VAK);
        n += r.n;
        for (const x of new Set(r.uit)) mis(w, waar, x);
      };
      await p.evaluate(() => {
        DOE.tab('spotten');
        DOE.tab('welke');
        Object.assign(ant, { maat: 3, g: null, b: null, c: ['grijs'], h: 'water' });
        toon(true);
      });
      await p.waitForTimeout(1500);
      await p.screenshot({ path: `${__dirname}/ka-${w}-uitslag.png` });
      await meet('uitslag');
      console.log(
        w,
        await p.evaluate(() =>
          [
            document.querySelector('.treffer b').innerText,
            'ruimte onder de knoppen',
            Math.round(
              document.querySelector('#nav').getBoundingClientRect().top - document.querySelector('.treffer .acties').getBoundingClientRect().bottom
            )
          ].join(' ')
        )
      );
      for (const id of await p.evaluate(() => VOGELS.map(v => v.id))) {
        const o = await p.evaluate(id => {
          document.querySelector('.treffer').outerHTML = treffer({ v: BIJ[id], waarom: ['formaat', 'gedrag', 'snavel', 'kleur', 'leefgebied'] });
          document.querySelector('.treffer b').style.overflowWrap = 'normal';
          const k = document.querySelector('.treffer'),
            i = k.querySelector('img').getBoundingClientRect(),
            t = k.querySelector('b').getBoundingClientRect(),
            q = k.querySelector('b');
          return { over: t.left < i.right - 1, breed: q.scrollWidth > q.clientWidth + 1 || document.documentElement.scrollWidth > innerWidth };
        }, id);
        if (o.over || o.breed) mis(w, id, JSON.stringify(o));
        await meet('treffer');
        if (id === 'grotebontespecht' || id === 'boerenzwaluw') {
          await p.waitForTimeout(1100);
          await p.locator('.treffer').screenshot({ path: `${__dirname}/ka-${w}-${id}.png` });
        }
      }
      for (const id of await p.evaluate(() => D.z.map(z => z.id))) {
        await p.evaluate(id => DOE.waarn(id), id);
        await meet('waarneming');
      }
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${__dirname}/ka-${w}-waarn.png` });
      await p.evaluate(() => DOE.sluit());
      for (const t of ['lijst', 'spotten']) {
        await p.evaluate(t => DOE.tab(t), t);
        await p.waitForTimeout(300);
        await meet(t);
      }
      await c.close();
    })
  ).catch(e => mis(e.message.slice(0, 300)));
  console.log(n, 'beelden gemeten');
  console.log('fouten', fout);
  await b.close();
})();
