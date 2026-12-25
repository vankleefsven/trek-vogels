// De toets per hoofdstuk: halen slaat alleen dat hoofdstuk over, zakken slaat niets over, en de eindtoets geeft geen lessen cadeau. Maakt test/to-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(),
    { defaultBrowserType, ...ip } = devices['iPhone 13'];
  let fout = 0;
  const ok = (w, a, t) => (a ? 0 : (fout++, console.log('FOUT', w, t)));
  await Promise.all(
    [
      [402, 874, 62, 34, 'light'],
      [320, 568, 20, 0, 'dark'],
      [375, 667, 20, 0, 'light']
    ].map(async ([w, h, bo, on, cs]) => {
      const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, colorScheme: cs, deviceScaleFactor: 2, serviceWorkers: 'block' }),
        p = await c.newPage();
      p.setDefaultTimeout(9000);
      p.on('pageerror', e => ok(w, 0, e.message));
      const foto = n => p.screenshot({ path: `${__dirname}/to-${w}-${n}.png` });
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
      const vers = async d => {
        await p.goto('http://localhost:8099/trek/');
        await p.evaluate(d => (localStorage['trek-v1'] = JSON.stringify({ piep: false, ...d })), d);
        await p.reload();
        await p.waitForSelector('.route', { state: 'attached' });
        await p.waitForTimeout(500);
      };
      // speelt de open toets uit met n goede antwoorden; de vragen zelf staan in andere tests
      const speel = async n => {
        const v = await p.evaluate(() => ({ n: Q.n, t: Q.st.map(s => s.t), sp: Q.st.map(s => s.sp), ids: Q.ids }));
        await p.evaluate(n => {
          for (let i = 0; i < Q.st.length; i++) i < n ? Q.goed++ : Q.fout.push(Q.st[i].sp);
          quizKlaar();
        }, n);
        await p.waitForTimeout(900);
        return v;
      };
      const stand = () =>
        p.evaluate(() => {
          const d = JSON.parse(localStorage['trek-v1']);
          return {
            klaar: LESSEN.map(l => knopen(l.r + l.n).filter(knoopKlaar).length + '/' + knopen(l.r + l.n).length),
            geleerd: VOGELS.filter(v => geleerd(v.id)).length,
            eind: !!d.pad?.ntoets
          };
        });
      const past = async wat => {
        const r = await p.evaluate(() => {
          const l = [...document.querySelectorAll('.welkom button,.einde .qvoet button,.wolk button')].filter(x => x.offsetWidth);
          return [
            l.length,
            l
              .filter(x => {
                const r = x.getBoundingClientRect();
                return r.bottom > innerHeight + 1 || r.right > innerWidth || x.scrollWidth > x.clientWidth + 1;
              })
              .map(x => x.textContent),
            document.documentElement.scrollWidth - innerWidth
          ];
        });
        ok(w, r[0] && !r[1].length && r[2] <= 0, wat + ' past niet ' + JSON.stringify(r));
      };
      await vers({});
      for (let i = 0; i < 4 && !(await p.locator('[data-a=obtoets]').count()); i++) {
        await p.locator('.welkom .kn').first().click();
        await p.waitForTimeout(500);
      }
      await p.waitForTimeout(700);
      await past('beginscherm');
      await foto('begin');
      await p.locator('[data-a=obtoets]').click();
      await p.waitForSelector('.quiz');
      await p.waitForTimeout(400);
      await foto('vraag');
      let v = await speel(8);
      ok(
        w,
        v.n === 10 &&
          v.ids.length === 5 &&
          v.ids.every(i => v.sp.filter(x => x === i).length === 2) &&
          v.t.slice(5).every(t => ['tik', 'kleed', 'kop'].includes(t)),
        'tien vragen, elke vogel twee keer ' + JSON.stringify(v)
      );
      let s = await stand();
      console.log(w, 'gehaald', JSON.stringify(s));
      ok(
        w,
        s.klaar[0].split('/')[0] === s.klaar[0].split('/')[1] && s.klaar.slice(1).every(x => x[0] === '0') && s.geleerd === 5 && !s.eind,
        'alleen hoofdstuk 1 klaar'
      );
      await past('gehaald');
      await foto('gehaald');
      await p.locator('.einde [data-a=toetsje]').click();
      await p.waitForSelector('.quiz:not(.einde)');
      ok(w, (await p.evaluate(() => Q.hs)) === 'nsloot', 'volgende toets is hoofdstuk 2');
      await speel(7);
      s = await stand();
      ok(w, s.klaar[1][0] === '0', 'zakken slaat niets over ' + s.klaar[1]);
      ok(w, !(await p.locator('.einde [data-a=toetsje]').count()), 'gezakt: geen volgende toets');
      await foto('gezakt');
      for (let i = 0; i < 4 && (await p.locator('.einde').count()); i++) {
        await p.locator('.einde [data-a=klaarverder]').click();
        await p.waitForTimeout(700);
      }
      await p.waitForTimeout(700);
      ok(w, await p.locator('.wolk [data-a=toetsje][data-w=nsloot]').count(), 'pad gaat verder bij hoofdstuk 2');
      await foto('pad');
      await p.evaluate(() => DOE.gidsje('ntuin'));
      ok(w, !(await p.locator('.vel [data-a=toetsje]').count()), 'gehaald hoofdstuk: geen toets in spiekbriefje');
      await p.evaluate(() => DOE.gidsje('nbos'));
      await p.waitForTimeout(600);
      ok(w, await p.locator('.vel [data-a=toetsje]').count(), 'toets in spiekbriefje');
      await foto('spiek');
      await vers({ ob: 1 });
      await p.evaluate(() => speelKnoop('ntoets'));
      v = await speel(20);
      s = await stand();
      console.log(w, 'eindtoets', JSON.stringify(s));
      ok(w, v.n === 20 && s.eind && s.klaar.slice(0, -1).every(x => x[0] === '0') && s.geleerd === 0, 'eindtoets geeft geen lessen cadeau');
      await c.close();
    })
  ).catch(e => ok('', 0, e.message.slice(0, 400)));
  console.log('fouten', fout);
  await b.close();
})();
