// Past elke vraag van Herkennen in één beeld? Schermen met de echte veilige randen van de telefoon. Maakt test/keuze-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(),
    { defaultBrowserType, ...ip } = devices['iPhone 13'];
  await Promise.all(
    [
      [402, 874, 62, 34],
      [402, 874, 96, 34],
      [430, 932, 96, 34],
      [390, 844, 47, 34],
      [375, 667, 20, 0]
    ].map(async ([w, h, bo, on]) => {
      const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: 'block' }),
        p = await c.newPage();
      p.on('pageerror', e => console.log(e.message));
      await p.addInitScript(
        ([bo, on, w]) => {
          localStorage['trek-v1'] ||= w === 430 ? '{"ob":1,"piep":false,"route":"kolibrie","routes":["rosse","kolibrie"]}' : '{"ob":1,"piep":false}';
          document.addEventListener('DOMContentLoaded', () => {
            if (bo > 90) document.documentElement.classList.add('waas');
            for (const e of [document.documentElement, document.body]) {
              e.style.setProperty('--boven', bo + 'px');
              e.style.setProperty('--veilig', on + 'px');
            }
          });
        },
        [bo, on, w]
      );
      await p.goto('http://localhost:8099/trek/');
      await p.waitForSelector('.route');
      await p.click('#nav [data-w=spotten]');
      await p.waitForTimeout(400);
      await p.evaluate(() => [...document.querySelectorAll('button')].find(b => b.textContent.includes('Welke vogel')).click());
      for (let i = 0; i < 6; i++) {
        await p.waitForTimeout(800);
        await p.evaluate(() => scrollTo(0, 0));
        const r = await p
          .evaluate(() => {
            const k = [...document.querySelectorAll('.vraag button')],
              n = document.querySelector('#nav').getBoundingClientRect().top;
            return [document.querySelector('.keus').className, k.length, Math.round(Math.max(...k.map(x => x.getBoundingClientRect().bottom)) - n)];
          })
          .catch(e => ['geen keus']);
        console.log(w + 'x' + h + ' ' + bo, i + 1, r.join(' '), r[2] > 0 ? 'STEEKT ERONDER' : 'past');
        await p.screenshot({ path: `${__dirname}/keuze-${w}-${bo}-${i + 1}.png` });
        if (
          !(await p.evaluate(() => {
            const n = [...document.querySelectorAll('.vraag button')].find(b => b.textContent.includes('Weet ik niet'));
            n && n.click();
            return !!n;
          }))
        )
          break;
      }
    })
  );
  await b.close();
})();
