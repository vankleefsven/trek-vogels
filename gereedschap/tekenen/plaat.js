const { chromium } = require('playwright'), fs = require('fs');
const font = process.argv[2], f64 = fs.readFileSync(font).toString('base64'), img = s => 'data:image/png;base64,' + fs.readFileSync(`${__dirname}/b-${s}.png`).toString('base64');
// punt in vogelmaten -> plek op de plaat
const vogel = (s, x, y, b, labels) => {
  const f = b / 800, u = `<img src="${img(s)}" style="left:${x}px;top:${y}px;width:${b}px">`;
  return u + '<svg width="1200" height="1940">' + labels.map(([px, py, lx, ly]) => { const a = x + px * f, c = y + py * f; return `<path d="M${a} ${c}L${lx} ${ly}" stroke="#4a3b2a" stroke-width="1.4" fill="none"/><circle cx="${a}" cy="${c}" r="5.5" fill="#fffaf0" stroke="#4a3b2a" stroke-width="2"/>`; }).join('') + '</svg>' + labels.map(([, , lx, ly, kant, kop, tekst]) => `<div class="l ${kant}" style="${kant === 'r' ? `left:${lx + 10}px` : kant === 'l' ? `right:${1200 - lx + 10}px` : `left:${lx - 100}px`};top:${kant === 'o' ? ly + 6 : ly - 13}px"><b>${kop}</b>${tekst ? `<span>${tekst}</span>` : ''}</div>`).join('');
};
const kop = (s, i, n, t) => { const f = 1.02, d = 236, x = 66 + i * 277; return `<div class="k" style="left:${x}px"><div class="c" style="width:${d}px;height:${d}px"><img src="${img(s)}" style="left:${-44 * f}px;top:${-14 * f + 14}px;width:${800 * f}px"></div><b>${n}</b><span>${t}</span></div>`; };
const html = `<style>@font-face{font-family:M;src:url(data:font/woff2;base64,${f64});font-weight:200 800}
*{box-sizing:border-box;margin:0}body{width:1200px;height:1940px;position:relative;overflow:hidden;font-family:M;color:#33281c;background:#f6eedc}
img{position:absolute;display:block}svg{position:absolute;left:0;top:0}h1{position:absolute;left:66px;top:52px;font-size:68px;font-weight:800;letter-spacing:-2.4px;line-height:1}
h1+p{position:absolute;left:70px;top:128px;font-size:22px;font-weight:500;color:#7a6750;font-style:italic}
h2{position:absolute;font-size:27px;font-weight:800;letter-spacing:-.6px}h2 small{display:block;font-size:17px;font-weight:500;color:#7a6750;letter-spacing:0;margin-top:3px}
.l{position:absolute;width:232px;line-height:1.32}.l b,.k b{display:block;font-size:20px;font-weight:750;letter-spacing:-.3px}.l span,.k span{display:block;font-size:17px;font-weight:500;color:#6d5b46;margin-top:2px}.l.l{}.l.r{text-align:left}.l.links{text-align:right}
.v{position:absolute;left:36px;right:36px;border-radius:34px;background:#fdf8ec}
.k{position:absolute;top:1500px;width:236px;text-align:center;line-height:1.3}.c{position:relative;overflow:hidden;border-radius:50%;background:#efe4cb;box-shadow:0 0 0 5px #fff,0 8px 26px #6b4a2030;margin-bottom:18px}.voet{position:absolute;left:66px;right:66px;top:1868px;text-align:center;font-size:19px;font-weight:500;color:#6d5b46}</style>
<h1>Baardman</h1><p>Panurus biarmicus</p>
<h2 style="left:70px;top:196px">Volwassen man</h2>
${vogel('m', 178, 196, 800, [[225, 62, 700, 190, 'r', 'Blauwgrijze kop', ''], [140, 118, 716, 270, 'r', 'Baardstreep', 'Hangt vanaf het oog naar beneden. Alleen de man heeft hem.'], [330, 268, 762, 414, 'r', 'Lichte baan', 'Roomwit boven de vleugel, met zwart ernaast.'], [655, 640, 905, 700, 'r', 'Lange staart', 'Kaneelbruin, met wit langs de randen.'], [410, 512, 600, 842, 'o', 'Zwarte onderstaart', 'Bij de vrouw is die licht.']])}
<div class="v" style="top:930px;height:476px"></div>
<h2 style="left:70px;top:958px">Volwassen vrouw<small>Geen baardstreep,<br>lichte onderstaart</small></h2><h2 style="left:438px;top:958px">Jonge man<small>Zwarte rug, zwarte zijkanten<br>aan de staart</small></h2><h2 style="left:808px;top:958px">Jonge vrouw<small>Net zo getekend, maar met<br>een donkere snavel</small></h2>
${vogel('v', 62, 1062, 340, [])}${vogel('jm', 430, 1062, 340, [])}${vogel('jv', 800, 1062, 340, [])}
<h2 style="left:70px;top:1440px">Kijk naar de kop</h2>
${kop('m', 0, 'Man', 'Zwarte baardstreep, oranje snavel')}${kop('v', 1, 'Vrouw', 'Zandbruin, geen zwart')}${kop('jm', 2, 'Jonge man', 'Zwarte vlek voor het oog, oranje snavel')}${kop('jv', 3, 'Jonge vrouw', 'Kleinere, doffe vlek, donkere snavel')}<p class="voet">Aan het eind van de zomer wisselen jonge vogels al hun veren. In oktober lijken ze op hun ouders.</p>`;
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 1940 }, deviceScaleFactor: 2 }); await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); await p.screenshot({ path: __dirname + '/baardman-plaat.png' }); await b.close(); })();
