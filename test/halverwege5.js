// Vlak na het uploaden kan een server een paar tellen de oude PHP met de nieuwe app-bestanden mengen. Herstelt een telefoon die precies dan opent?
// Gebruik: node halverwege5.js <map oude plugin> <map nieuwe plugin> <plugin in WordPress>
const { chromium, devices } = require('playwright'), fs = require('fs');
const [, , OUD, NIEUW, DOEL] = process.argv, U = 'http://localhost:8099/trek/', wacht = ms => new Promise(k => setTimeout(k, ms));
(async () => {
  const zet = async (van, wat = '') => { fs.cpSync(van + wat, DOEL + wat, { recursive: true }); await wacht(3000); for (let i = 0; i < 3; i++) await fetch(U); };
  await zet(OUD);
  const b = await chromium.launch(), { defaultBrowserType, ...ip } = devices['iPhone 13'], c = await b.newContext({ ...ip }), p = await c.newPage(); let goed = false;
  const staat = () => p.evaluate(() => (typeof D === 'undefined' ? 'app start niet' : TREK.v + (document.querySelector('.route') ? '' : ' zonder scherm'))), open = async n => { await p.goto(U); await wacht(3500); const s = await staat(); console.log(n, '->', s); return s; };
  await open('oud'); await p.evaluate(() => (localStorage['trek-v1'] = JSON.stringify({ ob: 1, piep: false }))); await open('oud nog eens');
  await zet(NIEUW, '/app'); await open('gemengd'); await open('gemengd nog eens');
  await zet(NIEUW); const V = fs.readFileSync(NIEUW + '/trek-vogels.php', 'utf8').match(/Version: (.+)/)[1];
  for (let i = 1; i <= 3 && !goed; i++) goed = (await open('hersteld, keer ' + i)) === V;
  const l = await p.evaluate(async () => { DOE.soort('grutto'); await new Promise(k => setTimeout(k, 1500)); return [...document.querySelectorAll('.vel .pl-doek img')].every(i => i.naturalWidth); }).catch(() => false);
  console.log(goed && l ? 'goed telefoon herstelt vanzelf' : 'FOUT telefoon blijft hangen'); await b.close(); process.exit(goed && l ? 0 : 1);
})();
