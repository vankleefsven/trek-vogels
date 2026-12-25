// Neemt een filmpje op van de baardman in de app (iPhone-formaat), voor een voorbeeld in de chat. De tijd loopt in de pagina TRAAG keer langzamer, zodat elk beeldje scherp en op tijd is.
// Gebruik: node film.js <map voor de beeldjes> [url], met SCENE (stappen als json) en KAART (waar het begint, bijvoorbeeld .tuin)
const { chromium, devices } = require('playwright'), fs = require('fs');
const [map, url = 'http://localhost:8098/trek/'] = process.argv.slice(2), TRAAG = 5, FPS = 25, KAART = process.env.KAART || '.plaatkaart';
(async () => {
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'];
  const c = await b.newContext({ ...ip, viewport: { width: 402, height: 874 }, deviceScaleFactor: 1.8, colorScheme: 'light' }), p = await c.newPage();
  await p.addInitScript(T => {
    localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false });
    const nu = performance.now.bind(performance), datum = Date.now.bind(Date), d0 = datum(), raf = requestAnimationFrame.bind(window), st = setTimeout.bind(window);
    window.__t = 1; let basis = 0, van = nu(); const klok = () => basis + (nu() - van) / window.__t;
    window.__tempo = n => { basis = klok(); van = nu(); window.__t = n; };
    performance.now = klok; Date.now = () => d0 + klok(); window.requestAnimationFrame = f => raf(() => f(klok())); window.setTimeout = (f, t = 0, ...a) => st(f, t * window.__t, ...a);
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.classList.add('waas'); for (const e of [document.documentElement, document.body]) { e.style.setProperty('--boven', '96px'); e.style.setProperty('--veilig', '34px'); }
      // laat zien waar er wordt getikt
      const s = document.createElement('style'); s.textContent = '#vinger{position:fixed;z-index:99999;width:46px;height:46px;margin:-23px;border-radius:50%;background:#2b221633;border:2px solid #fff9;opacity:0;pointer-events:none}#vinger.tik{animation:vinger .55s}@keyframes vinger{30%{opacity:1;scale:.8}to{opacity:0;scale:1.25}}'; document.head.append(s);
      const v = document.createElement('i'); v.id = 'vinger'; document.body.append(v);
      addEventListener('pointerdown', e => { v.style.left = e.clientX + 'px'; v.style.top = e.clientY + 'px'; v.className = ''; v.offsetWidth; v.className = 'tik'; }, true);
    });
  }, TRAAG);
  await p.goto(url); await p.waitForSelector(KAART); await p.waitForTimeout(1200);
  await p.evaluate(k => document.querySelector(k).scrollIntoView({ block: 'center' }), KAART); await p.waitForTimeout(900);
  const cdp = await c.newCDPSession(p); await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 / TRAAG }); await p.evaluate(T => __tempo(T), TRAAG);
  if (process.env.LES) { await p.evaluate(() => (DOE.oefenplaat('baardman'), (Q.st = [vraagTik('baardman', 'm', 0), vraagKleed('baardman', 'v'), vraagKop('baardman', 'w')]), quiz())); }
  let n = 0; const stap = (1000 / FPS) * TRAAG; let klaar = Date.now();
  const film = async ms => { for (let i = 0; i < Math.round((ms / 1000) * FPS); i++) { const w = klaar - Date.now(); if (w > 0) await new Promise(r => setTimeout(r, w)); else klaar = Date.now(); klaar += stap; const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 }); fs.writeFileSync(`${map}/${String(n++).padStart(5, '0')}.jpg`, Buffer.from(r.data, 'base64')); } };
  const tik = async (sel, i = 0) => { const r = await p.locator(sel).nth(i).boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); };
  for (const [w, ...a] of JSON.parse(process.env.SCENE)) {
    if (w === 'film') await film(a[0]); else if (w === 'tik') await tik(...a);
    else if (w === 'plek') { const r = await p.locator('.pl-tik').boundingBox(); await p.mouse.click(r.x + (a[0] / 800) * r.width, r.y + (a[1] / 760) * r.height); }
    else if (w === 'juist') { const j = await p.evaluate(() => Q.st[Q.i].juist); await tik(`.opties [data-w=${j}]`); }
    else if (w === 'rol') { await p.evaluate(([y, ms]) => { const v = document.querySelector('.vel'), van = v.scrollTop, t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / ms), e = k * k * (3 - 2 * k); v.scrollTop = van + y * e; k < 1 && requestAnimationFrame(f); }; requestAnimationFrame(f); }, a); }

  }
  console.log(n, 'beeldjes'); await b.close();
})();
