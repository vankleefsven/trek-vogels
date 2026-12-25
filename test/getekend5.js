// Alleen getekende vogels: geen enkele foto, elke les loopt met elk antwoord, fout getikt komt terug, de stippen kunnen uit. Maakt test/ge-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(),
    { defaultBrowserType, ...ip } = devices['iPhone 13'];
  let fout = 0;
  const T = (n, ok, x = '') => {
    if (!ok) fout++;
    console.log(ok ? 'goed' : 'FOUT', n, x);
  };
  const maak = async (w, h, d = { ob: 1, piep: false }) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: 'block' }),
      p = await c.newPage();
    p.setDefaultTimeout(9000);
    p.on('pageerror', e => T('script ' + w, 0, e.stack.slice(0, 300)));
    p.on('response', r => r.status() >= 400 && T('bestand', 0, r.url()));
    await p.addInitScript(d => (localStorage['trek-v1'] ||= JSON.stringify(d)), d);
    await p.goto('http://localhost:8099/trek/');
    await p.waitForSelector('.route');
    return p;
  };
  await Promise.all(
    [
      (async () => {
        const p = await maak(390, 760);
        const g = await p.evaluate(() => ({
          foto: Object.entries(FOTOS)
            .filter(([i, k]) => !PLATEN[i] || Object.values(k).some(f => f.l !== 'eigen tekening'))
            .map(x => x[0]),
          zonder: VOGELS.filter(v => !PLATEN[v.id] || !KORT[v.id] || !PLATEN[v.v]).map(v => v.id),
          les: LESSEN.map(l => l.ids.length).join(''),
          pad: PAD.length,
          uniek: new Set(PAD.map(k => k.id)).size,
          tekst: document.body.innerText.match(/foto/gi)
        }));
        T('alles getekend', !g.foto.length && !g.zonder.length, JSON.stringify(g));
        T('zeven hoofdstukken van vijf', g.les === '5555555' && g.pad === 33 && g.uniek === 33);
        // honderd keer elk plan: elke vraag volledig, alle antwoorden bestaan
        const r = await p.evaluate(() => {
          const m = {},
            t = {};
          for (let n = 0; n < 40; n++)
            for (const k of PAD) {
              speelKnoop(k.id);
              for (const s of Q.st) {
                t[s.t] = (t[s.t] || 0) + 1;
                const slecht =
                  !BIJ[s.sp] ||
                  (s.o && s.o.some(x => x == null)) ||
                  (['plaat', 'naam', 'flits', 'latijn', 'geluid', 'feit', 'wie', 'dichtbij', 'stel'].includes(s.t) &&
                    (s.o.length !== 4 || new Set(s.o).size !== 4 || !s.o.includes(s.sp))) ||
                  (s.t === 'feit' && !s.f) ||
                  (s.t === 'wist' && !BIJ[s.sp].ft[s.n]) ||
                  (s.t === 'tik' && !detail(s.sp, s.kl, s.d)?.vak) ||
                  (['kop', 'kleed'].includes(s.t) && !PLATEN[s.sp].kl[s.juist]);
                if (slecht) m[k.id + s.t] = JSON.stringify(s);
              }
              Q = null;
            }
          dicht();
          return { m, t };
        });
        T('alle vragen volledig', !Object.keys(r.m).length, JSON.stringify(r.m).slice(0, 400));
        console.log(JSON.stringify(r.t));
        // een fout getikt detail komt terug met hetzelfde detail
        T(
          'fout getikt komt terug',
          await p.evaluate(() => {
            start({ soort: 'les', knoop: 'ntuinl', titel: 'x', ids: ['roodborst'], st: [vraagTik('roodborst', 'm', 0)] });
            Q.gek = '790 10';
            antwoord(false);
            const s = Q.st.at(-1);
            const ok = s.t === 'tik' && s.d === 0 && s.kl === 'm' && s.her === 1 && Q.st.length === 3;
            dicht();
            return ok;
          })
        );
        await p.evaluate(() => DOE.instellingen());
        T('bronnen zonder foto', !/foto/i.test((await p.locator('.bronblok').innerText()) + (await p.locator('.bronblok').textContent())));
        for (const t of ['spotten', 'lijst', 'welke']) {
          await p.evaluate(t => (DOE.sluit(), DOE.tab(t)), t);
          await p.waitForTimeout(400);
          const x = await p.evaluate(() => (document.body.innerText.match(/.{0,30}foto.{0,30}/gi) || []).join('|'));
          T('geen foto in tekst: ' + t, !x, x);
        }
        const im = await p.evaluate(() => [...document.images].map(i => i.src.split('/').pop()).filter(s => !PLATEN[s.split('-')[0]]));
        T('elk beeld is een tekening', !im.length, im.join());
      })(),
      (async () => {
        // stippen uit en aan, ook na herstart en bij de volgende vogel
        const p = await maak(402, 874);
        await p.evaluate(() => soort('houtduif'));
        await p.waitForTimeout(1300);
        await p.click('.pl-stippen');
        await p.waitForTimeout(1200);
        const uit = () =>
          p.evaluate(
            () =>
              [...document.querySelectorAll('.pl-stip')].every(e => +getComputedStyle(e).opacity === 0) &&
              document.querySelector('.pl-stippen').getAttribute('aria-pressed') === 'false'
          );
        for (let i = 0; i < 20 && !(await uit()); i++) await p.waitForTimeout(200); T('stippen uit', await uit());
        await p.screenshot({ path: __dirname + '/ge-kaal.png' });
        await p.reload();
        await p.waitForSelector('.route');
        await p.evaluate(() => soort('fuut'));
        await p.waitForTimeout(1000);
        T('blijft uit', await uit());
        await p.click('.pl-tekst .vooruit');
        T('bladeren kan nog', await p.evaluate(() => PL.d === 0));
        await p.waitForTimeout(700);
        await p.click('.pl-stippen');
        await p.locator('.pl-vlak').click();
        await p.waitForTimeout(700);
        T('weer aan', !(await uit()));
        await p.locator('.pl-stip').first().click();
        T('stip zoomt in', await p.evaluate(() => PL.d === 0));
      })(),
      ...[
        [402, 874],
        [375, 667],
        [320, 568]
      ].map(async ([w, h]) => {
        // elke nieuwe vogel past in beeld
        const p = await maak(w, h),
          over = [];
        const ids = await p.evaluate(() => VOGELS.map(v => v.id));
        for (const id of ids) {
          const o = await p.evaluate(id => {
            start({ soort: 'oefen', titel: 'Les', ids: [id], st: [K(id)] });
            const q = document.querySelector('.quiz .qin');
            return [q.scrollHeight - q.clientHeight, document.querySelector('.pl-doek').offsetWidth];
          }, id);
          if (o[0] > 2 || o[1] < 170) over.push(id + o);
        }
        T('nieuwe vogel past ' + w, !over.length, over.join(' '));
      })
    ].map(x => x.catch(e => T('test', 0, e.message.slice(0, 300))))
  );
  console.log('fouten', fout);
  await b.close();
})();
