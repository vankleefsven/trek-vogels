// Maakt de bestanden voor de app: node lagen-zanger.js <map> [soort ...]. Per kleed een doorzichtige laag en vierkante beelden, en per soort het tuindecor.
const { chromium } = require('playwright'),
  fs = require('fs'),
  lees = f => fs.readFileSync(`${__dirname}/${f}`, 'utf8');
(async () => {
  const [uit, ...wat] = process.argv.slice(2),
    b = await chromium.launch(),
    code = [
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
      .join('\n');
  const nieuw = async () => {
    const p = await b.newPage();
    p.on('pageerror', e => {
      throw e;
    });
    await p.setContent('<body></body>');
    await p.addScriptTag({ content: code });
    return p;
  };
  const p0 = await nieuw(),
    werk = (await p0.evaluate(() => Object.entries(SOORT).flatMap(([id, s]) => Object.keys(s.kleed).map(k => [id, k])))).filter(
      ([id]) => !wat.length || wat.includes(id)
    );
  const schrijf = (naam, u) => {
    fs.writeFileSync(`${uit}/${naam}.webp`, Buffer.from(u.split(',')[1], 'base64'));
    fs.chmodSync(`${uit}/${naam}.webp`, 0o644);
  };
  for (const id of new Set(werk.map(w => w[0])))
    schrijf(`${id}-riet`, await p0.evaluate(id => (SOORT[id].decor || tuin)(1000, 950).toDataURL('image/webp', 0.8), id));
  await Promise.all(
    [0, 1, 2].map(async () => {
      const p = await nieuw();
      for (let w; (w = werk.shift());) {
        const [id, k] = w;
        const r = await p.evaluate(
          ([id, k]) => {
            const l = plaatVan(id, k),
              t = m => {
                const d = (SOORT[id].decor || tuin)(m, m),
                  c = d.getContext('2d'),
                  f = m / 780;
                c.imageSmoothingQuality = 'high';
                c.drawImage(l, 0, 20 * f, 800 * f, 760 * f);
                return d.toDataURL('image/webp', 0.86);
              };
            return [l.toDataURL('image/webp', 0.84), t(1200), t(480)];
          },
          [id, k]
        );
        schrijf(`${id}-${k}l`, r[0]);
        schrijf(`${id}-${k}`, r[1]);
        schrijf(`${id}-${k}-s`, r[2]);
      }
    })
  );
  await b.close();
})();
