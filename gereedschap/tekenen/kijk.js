// Snel bekijken: node kijk.js <uit.png> vink:m vink:v ...   Zet de tekeningen naast elkaar op de achtergrond van de app. BREED=eigen breedte, VAK=x,y,b (eenheden) zoomt in.
const { chromium } = require('playwright'),
  fs = require('fs'),
  lees = f => fs.readFileSync(`${__dirname}/${f}`, 'utf8');
(async () => {
  const [uit, ...wat] = process.argv.slice(2),
    breed = +process.env.BREED || 640,
    [vx, vy, vb] = (process.env.VAK || '0,0,800').split(',').map(Number),
    b = await chromium.launch();
  const beeld = await Promise.all(
    wat.map(async w => {
      const p = await b.newPage();
      p.on('pageerror', e => console.log(w, e.message));
      await p.setContent('<body></body>');
      await p.addScriptTag({
        content: [
          'veer.js',
          'baardman.js',
          'zanger.js',
          'soorten.js',
          'soorten2.js',
          'soorten3.js',
          'soorten4.js',
          'soorten5.js',
          'soorten6.js',
          'soorten7.js',
          'soorten8.js',
          'soorten9.js',
          'soorten10.js',
          'soorten11.js',
          'soorten12.js',
          'soorten13.js', 'soorten14.js', 'soorten15.js', 'soorten16.js', 'soorten17.js', 'soorten18.js', 'soorten19.js', 'soorten20.js', 'soorten21.js', 'soorten22.js', 'soorten23.js', 'soorten24.js', 'soorten25.js', 'soorten26.js', 'soorten27.js', 'soorten28.js', 'soorten29.js', 'soorten30.js', 'soorten31.js', 'soorten32.js', 'soorten33.js', 'soorten34.js', 'soorten35.js', 'soorten36.js', 'soorten37.js', 'soorten38.js', 'soorten39.js', 'soorten40.js', 'soorten41.js', 'soorten42.js', 'soorten43.js', 'soorten44.js', 'soorten45.js', 'soorten46.js', 'soorten47.js', 'soorten48.js', 'soorten49.js', 'soorten50.js', 'soorten51.js', 'soorten52.js', 'soorten53.js', 'soorten54.js', 'soorten55.js', 'soorten56.js', 'soorten57.js', 'soorten58.js', 'soorten59.js', 'soorten60.js',
          'decor.js'
        ]
          .map(lees)
          .join('\n')
      });
      const [id, k] = w.split(':'),
        u = await p.evaluate(
          ([id, k, n, vx, vy, vb]) => {
            const s = n / vb,
              d = document.createElement('canvas');
            d.width = n;
            d.height = Math.round(n * 0.95);
            const c = d.getContext('2d');
            c.imageSmoothingQuality = 'high';
            c.drawImage((SOORT[id]?.decor || tuin)(1000, 950), 0, 0, d.width, d.height);
            c.drawImage(id === 'baardman' ? plaat(k) : plaatVan(id, k), -vx * s, -vy * s, 800 * s, 760 * s);
            return d.toDataURL('image/png');
          },
          [id, k, breed, vx, vy, vb]
        );
      await p.close();
      return u;
    })
  );
  const p = await b.newPage({ viewport: { width: Math.min(3, wat.length) * breed, height: 100 } });
  await p.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap">${beeld.map(u => `<img src="${u}" width="${breed}">`).join('')}`);
  await p.waitForTimeout(200);
  await p.screenshot({ path: uit, fullPage: true });
  await b.close();
})();
