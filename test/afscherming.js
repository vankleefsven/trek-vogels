// Laadt de app met de echte beveiligingskoppen en probeert er als kwaadwillend script uit te komen.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 402, height: 874 } }), p = await c.newPage(), m = [];
  p.setDefaultTimeout(9000); p.on('console', x => { if (/Content Security|Refused|violat/i.test(x.text())) m.push(x.text().slice(0, 230)) }); p.on('pageerror', e => m.push('fout ' + e.message));
  await p.addInitScript(() => { localStorage['trek-v1'] = '{"ob":1}' });
  const r = await p.goto('http://localhost:8099/trek/'); console.log(['content-security-policy', 'cross-origin-opener-policy', 'x-frame-options', 'permissions-policy'].map(k => r.headers()[k]).join(' | '));
  await p.waitForSelector('.route'); await p.click('#nav [data-w=spotten]'); await p.waitForTimeout(500); await p.click('#nav [data-w=lijst]'); await p.waitForTimeout(2500);
  const eigen = m.length; console.log('schendingen door de app zelf:', eigen, m);
  console.log('sw actief:', await p.evaluate(async () => !!(await navigator.serviceWorker.ready).active), 'opgeslagen:', await p.evaluate(async () => (await (await caches.open('trekmedia-2')).keys()).length), 'letter:', await p.evaluate(async () => { await document.fonts.ready; return document.fonts.check('700 16px Manrope') }));
  const probeer = u => p.evaluate(u => fetch(u).then(r => 'DOOR ' + r.status, () => 'geblokkeerd'), u);
  console.log('wp-admin', await probeer('/wp-admin/profile.php'), '| rest', await probeer('/wp-json/wp/v2/users'), '| elders', await probeer('https://commons.wikimedia.org/'));
  console.log('inline', await p.evaluate(() => { const s = document.createElement('script'); s.textContent = 'window.lek=1'; document.body.append(s); return window.lek ? 'DOOR' : 'geblokkeerd' }), '| onerror', await p.evaluate(() => new Promise(r => { document.body.insertAdjacentHTML('beforeend', '<img src=x onerror="window.lek2=1">'); setTimeout(() => r(window.lek2 ? 'DOOR' : 'geblokkeerd'), 500) })));
  // wp-admin in een nieuw venster: de app mag er niet bij kunnen
  await p.evaluate(() => { const k = document.createElement('button'); k.id = 'val'; k.style = 'position:fixed;inset:0;z-index:9999'; k.onclick = () => { window.w = window.open('/wp-login.php') }; document.body.append(k) });
  const [v] = await Promise.all([c.waitForEvent('page'), p.click('#val')]); await v.waitForLoadState(); await p.evaluate(() => document.querySelector('#val').remove());
  console.log('venster', v.url().split('/').pop(), await p.evaluate(() => { try { return w.closed ? 'afgesloten van de app' : 'DOOR ' + w.document.title } catch (e) { return 'afgesloten van de app' } })); await v.close();
  // een vervalste pagina in de opslag krijgt toch de beveiligingskoppen
  await p.evaluate(async () => { const n = (await caches.keys()).find(k => /^trek-\d/.test(k)), k = await caches.open(n); window.echt = await (await k.match('/trek/')).text(); sessionStorage.echt = window.echt; await k.put('/trek/', new Response('<title>nep</title><script>document.title="DOOR"</scr' + 'ipt>', { headers: { 'Content-Type': 'text/html' } })) });
  await c.setOffline(true); await p.reload(); await p.waitForTimeout(500); console.log('vervalste pagina:', await p.title() === 'nep' ? 'script geblokkeerd' : await p.title());
  await p.evaluate(async () => { const n = (await caches.keys()).find(k => /^trek-\d/.test(k)); await (await caches.open(n)).put('/trek/', new Response(sessionStorage.echt, { headers: { 'Content-Type': 'text/html' } })) });
  // zonder net opnieuw openen
  await c.setOffline(true); await p.reload(); await p.waitForSelector('#nav button'); await p.waitForSelector('.lijstkop'); console.log('zonder internet: opent');
  await b.close();
})();
