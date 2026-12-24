const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], err = [];
  const maak = async kl => { const c = await b.newContext({ ...ip, viewport: { width: 402, height: 874 }, colorScheme: kl, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await c.newPage(); p.setDefaultTimeout(9000); p.on('pageerror', e => err.push(e.message)); await p.addInitScript(() => { localStorage['trek-v1'] = localStorage['trek-v1'] || JSON.stringify({ ob: 1, piep: false, z: [{ id: 'z1', eigen: 'Visarend', t: Date.now() - 9e8, pl: '', no: '', kl: '' }] }) }); await p.goto('http://localhost:8099/trek/'); await p.waitForSelector('.route'); return p };
  const I = 'ooievaar monniksgier kuifkoekoek vorkstaart rotslijster visarend kroonkraan slangenhals goliath nimmerzat'.split(' ');
  await Promise.all(['light', 'dark'].map(async (kl, n) => {
    const p = await maak(kl); if (!n) console.log('omgezet', await p.evaluate(() => { const z = JSON.parse(localStorage['trek-v1']).z[0]; return [z.sp, z.eigen] }));
    for (const id of I.slice(n * 5, n * 5 + 5)) { await p.evaluate(id => { const b = document.createElement('button'); b.dataset.a = 'soort'; b.dataset.w = id; document.body.append(b); b.click(); b.remove() }, id); await p.waitForTimeout(900); await p.screenshot({ path: `${__dirname}/nk-${id}.png` }); await p.evaluate(() => { const v = document.querySelector('.vel'); v.scrollTop = 620; (v.querySelector('.vin,.vel-in') || v).scrollTop = 620 }); await p.waitForTimeout(300); await p.screenshot({ path: `${__dirname}/nk-${id}2.png` }); await p.evaluate(() => { const b = document.createElement('button'); b.dataset.a = 'sluit'; document.body.append(b); b.click(); b.remove() }); await p.waitForTimeout(400) }
    for (const s of ['e', 's']) { await p.evaluate(s => { const h = document.querySelectorAll('.route.th-' + s + ' .hoofdstuk')[2]; scrollTo(0, h.getBoundingClientRect().top + scrollY - 190) }, s); await p.waitForTimeout(1500); await p.screenshot({ path: `${__dirname}/nk-${kl}-${s}.png` }) }
  }));
  // tekeningen
  const p = await maak('light'); await p.route('**/x', r => r.abort());
  await p.evaluate(I => { const e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;z-index:999;background:#fff;display:grid;grid-template-columns:repeat(5,1fr)'; e.id = 'tk'; document.body.append(e); const s = document.createElement('style'); s.textContent = '#tk svg{width:100%;height:auto}'; document.head.append(s); for (const i of I) e.insertAdjacentHTML('beforeend', '<div>' + vogel(VOGELS.find(v => v.id === i)) + '</div>') }, I); await p.setViewportSize({ width: 1100, height: 480 }); await p.screenshot({ path: `${__dirname}/nk-teken.png` });
  console.log('fouten', err); await b.close();
})();
