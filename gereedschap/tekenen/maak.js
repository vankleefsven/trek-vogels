const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('FOUT', e.message));
  await p.setContent('<body></body>'); await p.addScriptTag({ content: fs.readFileSync(__dirname + '/veer.js', 'utf8') + fs.readFileSync(__dirname + '/baardman.js', 'utf8') });
  for (const s of (process.argv[2] || 'm,v,jm,jv').split(',')) { const u = await p.evaluate(s => plaat(s).toDataURL('image/png'), s); fs.writeFileSync(`${__dirname}/b-${s}.png`, Buffer.from(u.split(',')[1], 'base64')); }
  await b.close();
})();
