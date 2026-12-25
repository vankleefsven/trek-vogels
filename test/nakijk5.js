// Toont elke vraagsoort na een fout antwoord op de maat van de echte telefoon. Maakt test/na-*.png. KL=dark voor donker.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(),
    { defaultBrowserType, ...ip } = devices['iPhone 13'];
  const c = await b.newContext({
      ...ip,
      viewport: { width: 402, height: 874 },
      colorScheme: process.env.KL || 'light',
      deviceScaleFactor: 1,
      serviceWorkers: 'block'
    }),
    p = await c.newPage();
  p.on('pageerror', e => console.log('FOUT', e.message));
  await p.addInitScript(() => {
    localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, route: 'amoervalk', routes: ['amoervalk'] });
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.classList.add('waas');
      for (const e of [document.documentElement, document.body]) {
        e.style.setProperty('--boven', '96px');
        e.style.setProperty('--veilig', '34px');
      }
    });
  });
  await p.goto('http://localhost:8099/trek/');
  await p.waitForSelector('.route');
  let n = 0;
  for (const [t, fout, id] of [
    ['duel', 1, 'pauw'],
    ['plaat', 1, 'amoervalk'],
    ['wie', 0, 'bateleur'],
    ['drie', 1, 'secretarisvogel'],
    ['geluid', 1, 'kopersmid'],
    ['naam', 1, 'vorkstaartscharrelaar'],
    ['klopt', 1, 'zwartvoetpinguin'],
    ['spel', 1, 'paradijsmonarch']
  ]) {
    await p.evaluate(
      ([t, id]) => {
        const v = BIJ[id],
          st =
            t === 'duel'
              ? { t, sp: id, o: [id, 'glansfazant'], k: 'm', f: '' }
              : t === 'drie'
                ? vraagDrie(v)
                : t === 'wie'
                  ? vraagWie(v)
                  : t === 'spel'
                    ? vraagSpel(v)
                    : t === 'klopt'
                      ? vraagKlopt(v)
                      : maakVraag(v, t);
        start({ knoop: PAD[0].id, titel: 'Tuin en bosrand: les 1', st: [st, st], vol: 0 });
      },
      [t, id]
    );
    await p.waitForTimeout(700);
    await p.evaluate(fout => {
      const st = Q.st[Q.i];
      if (st.t === 'drie' || st.t === 'spel') for (const i of [0, 1, 2]) document.querySelector(`.woorden [data-a=leg][data-w="${i}"]`)?.click();
      else
        [...document.querySelectorAll('.opties button')]
          .find(b => (b.dataset.w === st.sp || b.dataset.w === (st.waar ? 'ja' : 'nee')) !== !!fout)
          .click();
    }, fout);
    await p.waitForTimeout(150);
    await p.click('[data-a=controleer]');
    await p.waitForTimeout(1200);
    console.log(
      t,
      await p.evaluate(() => {
        const q = document.querySelector('.qin');
        return ['over', q.scrollHeight - q.clientHeight, 'maat', Q.maat?.f.toFixed(2)].join(' ');
      })
    );
    await p.screenshot({ path: `${__dirname}/na-${++n}${t}.png` });
    await p.evaluate(() => {
      Q = null;
      DOE.tab('leren');
    });
    await p.waitForTimeout(250);
  }
  await b.close();
})();
