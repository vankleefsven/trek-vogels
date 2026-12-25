// Vergelijkt twee stylesheets: is de berekende stijl van elk element op elk scherm precies gelijk? Duurt een paar minuten, DEEL=0 kiest één schermmaat. Gebruik: node stijl.js <voor.css> <na.css>
const { chromium, devices } = require('playwright'),
  fs = require('fs');
const [voor, na] = process.argv.slice(2, 4).map(f => fs.readFileSync(f, 'utf8'));
(async () => {
  const b = await chromium.launch(),
    { defaultBrowserType, ...ip } = devices['iPhone 13'],
    fout = new Map(),
    err = [];
  let n = 0;
  await Promise.all(
    [
      [390, 844, 'light'],
      [320, 568, 'dark'],
      [1024, 768, 'light']
    ]
      .filter((_, i) => !process.env.DEEL || process.env.DEEL.includes(i))
      .map(async ([w, h, kl]) => {
        const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, colorScheme: kl, deviceScaleFactor: 1, serviceWorkers: 'block' }),
          p = await c.newPage();
        p.setDefaultTimeout(15000);
        p.on('pageerror', e => err.push(e.message));
        await p.addInitScript(() => {
          localStorage['trek-v1'] = JSON.stringify({
            ob: 1,
            piep: false,
            pad: { ntuinl: 3, ntuink: 2 },
            l: { roodborst: { n: 3, d: 9e15 } },
            z: ['merel', 'fuut', 'gaai'].map((sp, i) => ({ id: 'z' + i, sp, t: Date.now() - i * 9e7, pl: 'Texel', no: '', kl: 'm' }))
          });
        });
        await p.goto('http://localhost:8099/trek/');
        await p.waitForSelector('.route');
        await p.evaluate(
          ([v, n]) => {
            for (const l of document.querySelectorAll('link[rel=stylesheet]')) l.disabled = true;
            for (const [i, t] of [
              ['A', v],
              ['B', n]
            ]) {
              const s = document.createElement('style');
              s.id = 'st' + i;
              s.textContent = t.replace(/url\((?!data:|["']?data:)["']?([^)"']+)/g, (m, u) => `url(${TREK.app}${u}`);
              document.head.append(s);
              s.disabled = i === 'B';
            }
          },
          [voor, na]
        );
        await p.evaluate(async () => {
          for (const x of ['A', 'B']) {
            stA.disabled = x === 'B';
            stB.disabled = x === 'A';
            document.body.offsetHeight;
            await Promise.all([...document.fonts].map(f => f.load()));
            await document.fonts.ready;
          }
          stA.disabled = false;
          stB.disabled = true;
        }); // beide lettertypen eerst binnen
        const meet = async waar => {
          await p.waitForTimeout(60);
          const r = await p.evaluate(() => {
            const lees = x => {
              stA.disabled = x === 'B';
              stB.disabled = x === 'A';
              document.body.offsetHeight;
              for (const a of document.getAnimations()) {
                a.pause();
                a.currentTime = 0;
              }
              const uit = [];
              for (const e of document.body.querySelectorAll('*')) {
                if (e.closest('defs')) continue;
                for (const ps of [null, '::before', '::after']) {
                  const s = getComputedStyle(e, ps);
                  if (ps && s.content === 'none') {
                    uit.push([e, ps, 'none']);
                    continue;
                  }
                  const o = {};
                  for (const k of s) if (k[0] !== '-' || k.startsWith('-webkit')) o[k] = s.getPropertyValue(k);
                  uit.push([e, ps, o]);
                }
              }
              return uit;
            };
            const a = lees('A'),
              z = lees('B'),
              f = [];
            lees('A');
            if (a.length !== z.length) f.push('aantal');
            a.forEach(([e, ps, o], i) => {
              const q = z[i][2];
              if (o === q) return;
              const ks = Object.keys(o === 'none' ? q : o).filter(k => o[k] !== q[k]);
              if (ks.length)
                f.push(
                  `${e.tagName}.${e.className.baseVal ?? e.className}${ps || ''}: ` +
                    ks
                      .slice(0, 3)
                      .map(k => `${k} ${String(o[k]).slice(0, 50)} > ${String(q[k]).slice(0, 50)}`)
                      .join(', ')
                );
            });
            return { f, n: a.length };
          });
          n += r.n;
          for (const x of r.f) fout.has(x) || fout.set(x, `${waar} ${w}`);
        };
        const doe = async (waar, f, a) => {
          await p.evaluate(f, a).catch(e => err.push(waar + e.message.slice(0, 120)));
          await meet(waar);
        };
        await meet('leren');
        await doe('wolk', () => document.querySelector('.slang button')?.click());
        await doe('reizen', () => reizen());
        await doe('instel', () => {
          dicht();
          instellingen();
        }).catch(() => {});
        await doe('dicht', () => dicht());
        for (const t of ['spotten', 'lijst', 'welke']) await doe(t, t => DOE.tab(t), t);
        for (const i of [1, 2, 3, 4]) await doe('welke' + i, () => (document.querySelector('.keus button') || document.body).click());
        await doe('soort', () => soort('scharrelaar'));
        await doe('kijk', () => DOE.kijk('scharrelaar m'));
        await doe('kijkdicht', () => DOE.kijkdicht());
        await doe('waarn', () => {
          dicht();
          DOE.waarn?.('z0');
        });
        await doe('uitje', () => {
          dicht();
          DOE.tab('spotten');
          DOE.opstap();
        });
        await doe('veld', () => DOE.opstapnu());
        await doe('klaar', () => DOE.uitklaar());
        await doe('dicht2', () => dicht());
        for (const T of ['ntuinl', 'ntuinm', 'ntuind', 'ntuinu', 'nstadl']) {
          await doe(T, k => speelKnoop(k), T);
          for (let i = 0; i < 9 && (await p.locator('.quiz:not(.einde)').count()); i++) {
            await meet(T + i);
            await p.evaluate(() => {
              const $ = s => document.querySelector(s);
              if ($('[data-a=verder]')) return;
              const st = Q.st[Q.i],
                kl = s => $(s)?.click();
              if(PLV.includes(st.t)){if(st.t==='tik'){const v=detail(st.sp,st.kl,st.d).vak[0];Q.gek=Math.round(v[0])+' '+Math.round(v[1]);quiz()}else document.querySelector('.opties [data-w="'+st.juist+'"]').click()}else if (st.t === 'paren')
                for (const x of st.l) {
                  kl(`[data-w="l${x}"]`);
                  kl(`[data-w="r${x}"]`);
                }
              else if (st.t === 'volgorde') st.o.forEach(x => kl(`[data-a=rij][data-w="${x}"]`));
              else if (st.t === 'drie' || st.t === 'spel') document.querySelectorAll('.woorden button').forEach((x, i) => i < 3 && x.click());
              else kl('.opties button');
              kl('[data-a=controleer]');
            });
            await meet(T + i + 'na');
            await p.evaluate(() => document.querySelector('[data-a=verder]')?.click());
          }
          await meet(T + 'eind');
          await doe(T + 'streak', () => klaarVerder());
          await p.evaluate(() => dicht());
        }
        await doe('welkom', () => welkom(0));
        await doe('welkom1', () => document.querySelector('[data-a=welkom]')?.click());
      })
  );
  console.log(n, 'elementen vergeleken, verschillen:', fout.size);
  for (const [k, v] of [...fout].slice(0, 25)) console.log(v, '|', k);
  console.log('fouten', [...new Set(err)].slice(0, 6));
  await b.close();
})();
