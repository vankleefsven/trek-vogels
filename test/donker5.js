// Bekijkt de levenslijst en Trekroutes in donker op de maat van de echte telefoon. Maakt test/donker-*.png.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [w, h, bo, on] of [[402, 874, 96, 34]]) {
    const { defaultBrowserType, ...ip } = devices['iPhone 13'];
    const c = await b.newContext({ ...ip, viewport: { width: w, height: h }, deviceScaleFactor: 1, colorScheme: 'dark' }),
      p = await c.newPage();
    await p.addInitScript(
      ([bo, on]) => {
        const s = [
          'amoervalk',
          'vorkstaartscharrelaar',
          'neushoornvogel',
          'malachiethoningzuiger',
          'secretarisvogel',
          'zwartvoetpinguin',
          'stanleykraan',
          'paradijsmonarch'
        ];
        localStorage['trek-v1'] = JSON.stringify({
          ob: 1,
          piep: false,
          route: 'amoervalk',
          routes: ['amoervalk'],
          z: s.map((sp, i) => ({ id: 'z' + i, sp, t: Date.now() - i * 9e6, pl: '', no: '', kl: '' }))
        });
        document.addEventListener('DOMContentLoaded', () => {
          document.documentElement.style.setProperty('--boven', bo + 'px');
          document.documentElement.style.setProperty('--veilig', on + 'px');
          document.documentElement.classList.add('waas');
        });
      },
      [bo, on]
    );
    await p.goto('http://localhost:8099/trek/');
    await p.waitForSelector('.route');
    await p.waitForFunction(() => BIJ.amoervalk);
    await p.evaluate(() => (TAB ? 0 : 0)).catch(() => {});
    await p.evaluate(() => document.querySelector('[data-w=lijst],[data-tab=lijst]')?.click());
    await p.locator('text=Levenslijst').last().click();
    await p.waitForTimeout(700);
    await p.screenshot({ path: `donker-${w}-1.png` });
    await p.mouse.wheel(0, 420);
    await p.waitForTimeout(500);
    await p.screenshot({ path: `donker-${w}-2.png` });
    await p.locator('text=Leren').last().click();
    await p.waitForTimeout(400);
    await p.evaluate(() => DOE.reizen('amoervalk'));
    await p.waitForTimeout(900);
    await p.screenshot({ path: `donker-${w}-3.png` });
  }
  await b.close();
})();
