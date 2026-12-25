// Licht en donker: volgt de telefoon, of de eigen keuze. Klopt de stand al bij het openen, en blijft hij bewaard? Maakt test/th-*.png.
const { chromium, devices } = require('playwright');
const U = 'http://localhost:8099/trek/';
let fout = 0;
const T = (n, ok, x = '') => {
  if (!ok) fout++;
  console.log(ok ? 'goed' : 'FOUT', n, x);
};
async function een(b, ip, cs, w, h) {
  const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, colorScheme: cs }),
    p = await c.newPage(),
    n = `telefoon ${cs} ${w}:`,
    d = cs === 'dark',
    om = d ? 'light' : 'dark';
  p.setDefaultTimeout(9000);
  p.on('pageerror', e => T(n, false, e.message));
  await p.addInitScript(() => {
    localStorage['trek-v1'] ||= JSON.stringify({ ob: 1, piep: false });
    // de stand moet er zijn voordat er iets is getekend
    new MutationObserver((l, o) => {
      if (!document.body) return;
      o.disconnect();
      window.EERST = document.documentElement.classList.contains('donker');
    }).observe(document, { childList: true, subtree: true });
  });
  const stand = () => p.evaluate(() => ({ s: getComputedStyle(document.documentElement).colorScheme, klas: document.documentElement.classList.contains('donker'), eerst: EERST }));
  // wacht tot de stand er is (de overgang duurt langer op een druk systeem), hooguit 5 seconden
  const wordt = k => p.waitForFunction(k => document.documentElement.classList.contains('donker') === k, k, { timeout: 5000 }).catch(() => {});
  const foto = i => p.screenshot({ path: `${__dirname}/th-${cs}-${w}-${i}.png` });
  await p.goto(U);
  await p.waitForSelector('.route');
  let r = await stand();
  T(n + ' volgt telefoon', r.klas === d && r.eerst === d && r.s === cs, JSON.stringify(r));
  await p.click('[data-a=instellingen]');
  await p.waitForTimeout(700);
  await foto(0);
  const past = await p.evaluate(() => [...document.querySelectorAll('.themas button')].every(e => e.scrollWidth <= e.clientWidth && e.getBoundingClientRect().right < innerWidth) && document.querySelector('.themas [aria-pressed=true]').dataset.w === 'auto');
  T(n + ' past', past);
  const anders = d ? 'licht' : 'donker';
  await p.click(`[data-a=thema][data-w=${anders}]`);
  await wordt(!d);
  await p.waitForTimeout(700);
  r = await stand();
  T(n + ` kies ${anders}`, r.klas === !d && r.s === om);
  await foto(1);
  await p.reload();
  await p.waitForSelector('.route');
  r = await stand();
  T(n + ' bewaard en meteen goed', r.klas === !d && r.eerst === !d);
  await p.waitForTimeout(900);
  await foto(2);
  await p.emulateMedia({ colorScheme: om });
  await p.emulateMedia({ colorScheme: cs });
  T(n + ' eigen keuze wint', (await stand()).klas === !d);
  await p.click('[data-a=instellingen]');
  await p.click('[data-a=thema][data-w=auto]');
  await wordt(d);
  await p.waitForTimeout(500);
  T(n + ' terug naar telefoon', (await stand()).klas === d);
  await p.emulateMedia({ colorScheme: om });
  await wordt(!d);
  T(n + ' beweegt mee', (await stand()).klas === !d);
  await p.evaluate(() => {
    const o = JSON.parse(localStorage['trek-v1']);
    o.thema = '<b>';
    localStorage['trek-v1'] = JSON.stringify(o);
  });
  await p.reload();
  await p.waitForSelector('.route');
  T(n + ' rare waarde is telefoon', (await p.evaluate(() => document.documentElement.dataset.thema)) === 'auto');
}
(async () => {
  const b = await chromium.launch(),
    { defaultBrowserType, ...ip } = devices['iPhone 13'];
  await Promise.all([een(b, ip, 'light', 402, 874), een(b, ip, 'dark', 402, 874), een(b, ip, 'dark', 320, 568)]);
  console.log('fouten', fout);
  await b.close();
})();
