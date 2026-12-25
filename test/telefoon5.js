// Speelt lessen en opent alle bladen op de maat van de echte telefoon (402x874, brede balk boven, streepje onder)
// en meldt elk plaatje of elke knop die bij binnenkomst half buiten beeld valt. Gebruik: LES=ntuinl,ntuind ROUTE=… node telefoon5.js
const { chromium, devices } = require('playwright');
const MATEN = [[402, 874, 96, 34], [390, 844, 47, 34], [375, 812, 50, 34]];
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], err = [], meld = new Map();
  const half = () => {
    const uit = [], q = document.querySelector('.quiz:not(.einde) .qin'), v = document.querySelector('.vel'), k = document.querySelector('.qvoet,.plak');
    const doos = q || v; if (!doos) return uit;
    const d = doos.getBoundingClientRect(), onder = Math.min(innerHeight, d.bottom, k && k.getBoundingClientRect().height ? k.getBoundingClientRect().top : 1e9);
    for (const e of doos.querySelectorAll('img,button,li')) { const r = e.getBoundingClientRect(); if (e.closest('.pl-uit,.pl-doek')) continue; if (r.width > 20 && r.top < onder - 3 && r.bottom > onder + 3 && q) uit.push((e.className || e.tagName) + ' ' + Math.round(r.bottom - onder) + 'px'); }
    if (k) { const x = [...k.querySelectorAll('.kn')].pop()?.getBoundingClientRect(); if (x && x.bottom > innerHeight - 4) uit.push('knop onder de rand ' + Math.round(x.bottom - innerHeight) + 'px'); }
    return uit;
  };
  await Promise.all(MATEN.map(async ([w, h, bo, on]) => {
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await c.newPage(); p.setDefaultTimeout(6000);
    p.on('pageerror', e => err.push(e.message));
    await p.addInitScript(([bo, on, R]) => {
      localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false, ...(R ? { route: R, routes: [R] } : {}), z: ['merel', 'fuut', 'gaai', 'ijsvogel'].map((sp, i) => ({ id: 'z' + i, sp, t: Date.now() - i * 9e7, pl: 'Workum', no: '', kl: '', u: i < 3 ? 'u1' : '' })), uit: [{ id: 'u1', t: Date.now() - 9e7, e: Date.now() - 8e7, land: 'n', pl: '' }] });
      document.addEventListener('DOMContentLoaded', () => { if (bo > 90) document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', bo + 'px'); e.style.setProperty('--veilig', on + 'px'); } });
    }, [bo, on, process.env.ROUTE]);
    await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route');
    const kijk = async n => { for (const x of await p.evaluate(half)) { const k = `${w}x${h} ${n}: ${x}`; if (!meld.has(k)) { meld.set(k, 1); await p.screenshot({ path: `${__dirname}/tel-${w}-${n.replace(/\W+/g, '-')}.png` }); } } };
    if (!process.env.LES) for (const [n, f] of Object.entries({ streak: "DOE.streakblad()", opstap: "DOE.opstap()", waarn: "DOE.waarn('z1')", uitje: "DOE.uitje('u1')", instel: "DOE.instel?.()||DOE.meer?.()", soort: "soort('merel')" })) {
      await p.evaluate(f => { try { eval(f); } catch (e) { return e.message; } }, f).then(x => x && console.log(n, x)); await p.waitForTimeout(900); await kijk(n); await p.keyboard.press('Escape'); await p.waitForTimeout(450);
    }
    for (const l of (process.env.LES || 'ntuinl,ntuind').split(',')) {
      await p.evaluate(l => speelKnoop(l), l);
      for (let i = 0; i < 70 && (await p.locator('.quiz:not(.einde)').count()); i++) {
        await p.waitForTimeout(650); const t = await p.evaluate(() => Q.st[Q.i].t); await kijk(l + ' ' + t);
        await p.evaluate(() => {
          const st = Q.st[Q.i], kl = s => document.querySelector(s)?.click(), kaal = t => t.toLowerCase().replace(/[\s-]/g, ''); if (Q.fase !== 'kies' || GEENVRAAG.includes(st.t)) return;
          if(PLV.includes(st.t)){if(st.t==='tik'){const v=detail(st.sp,st.kl,st.d).vak[0];Q.gek=Math.round(v[0])+' '+Math.round(v[1]);quiz()}else document.querySelector('.opties [data-w="'+st.juist+'"]').click()}else if (st.t === 'paren') for (const x of st.l) { kl(`[data-w="l${x}"]`); kl(`[data-w="r${x}"]`); }
          else if (st.t === 'volgorde') for (const x of [...st.o].sort((a, b) => BIJ[a].cm - BIJ[b].cm)) kl(`[data-a=rij][data-w="${x}"]`);
          else if (st.t === 'drie') st.o.forEach((x, i) => st.goed.includes(x) && kl(`[data-a=leg][data-w="${i}"]`));
          else if (st.t === 'spel') { const z = (r, v) => { if (!r) return []; for (const i of v) { const s = kaal(st.o[i]); if (r.startsWith(s)) { const q = z(r.slice(s.length), v.filter(j => j !== i)); if (q) return [i, ...q]; } } return null; }; (z(kaal(BIJ[st.sp].nl), st.o.map((x, i) => i)) || []).forEach(i => kl(`.woorden [data-w="${i}"]`)); }
          else kl(`.opties [data-w="${st.t === 'klopt' ? (st.waar ? 'ja' : 'nee') : st.sp}"]`);
        });
        if (await p.locator('[data-a=controleer]').count()) { await p.click('[data-a=controleer]'); await p.waitForTimeout(1000); await kijk(l + ' ' + t + ' na'); }
        await p.click('[data-a=verder]');
      }
      await p.evaluate(() => DOE.tab('leren')); await p.waitForTimeout(300);
    }
  }));
  console.log('half buiten beeld:', meld.size); for (const k of meld.keys()) console.log(k); console.log('fouten', [...new Set(err)]); await b.close();
})();
