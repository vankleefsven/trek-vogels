// De baardman in vier kleden. Bouw en veerpartijen naar foto's en beschrijving; niets is overgetrokken of uit een foto overgenomen.
const K = 2.6, W = 800, H = 760;
const KLEED = {
  m: { kop: '#a9b4c2', kruin: '#97a4b4', wang: '#bcc5ce', nek: '#b3b6b9', rug: '#c5813f', stuit: '#cf9557', keel: '#fbfaf6', borst: '#e2cdc9', buik: '#f3e9da', flank: '#d39049', baard: 1, onder: '#17130f', snavel: '#f2a01c', snavel2: '#c96f0c', iris: '#eba63a', dek: '#c9803c', schouder: '#f1e8d3', staart: '#c47b39', staart2: '#8f5426', slag: '#29211c', teugel: 0, mantel: 0 },
  v: { kop: '#b99a76', kruin: '#ab8860', wang: '#c9b7a1', nek: '#b99a78', rug: '#bb8650', stuit: '#c99662', keel: '#f7f3ec', borst: '#e4d3c2', buik: '#f1e4d0', flank: '#d3a068', baard: 0, onder: '#dcb685', snavel: '#ec9a2a', snavel2: '#bd6a14', iris: '#d99a45', dek: '#c08045', schouder: '#ecdfc5', staart: '#bd8146', staart2: '#8b5a30', slag: '#30261f', teugel: 0, mantel: 0.32 },
  jm: { kop: '#c99f62', kruin: '#bd9155', wang: '#d6b57e', nek: '#cda468', rug: '#cc9a56', stuit: '#d3a666', keel: '#f3e6cb', borst: '#e6cb9c', buik: '#f0debb', flank: '#d9ae6d', baard: 0, onder: '#ddb981', snavel: '#f0a025', snavel2: '#c8720f', iris: '#b7a684', dek: '#c89049', schouder: '#eed9ae', staart: '#bf8744', staart2: '#6d4524', slag: '#221b17', teugel: 1, mantel: 1 },
  jv: { kop: '#c2996a', kruin: '#b58a59', wang: '#d0b084', nek: '#c69f70', rug: '#c4945a', stuit: '#cda16a', keel: '#f1e4cd', borst: '#e2c8a0', buik: '#eedcbe', flank: '#d4a970', baard: 0, onder: '#d9b685', snavel: '#6b5846', snavel2: '#3f3229', iris: '#a59a86', dek: '#bd8a50', schouder: '#e9d5b0', staart: '#b98549', staart2: '#6a4629', slag: '#251e1a', teugel: 0.55, mantel: 1 }
};
function baardman(c, soort) {
  const S = KLEED[soort], q = k => hex(S[k]), jong = soort[0] === 'j'; zaad = 77;
  c.lineJoin = 'round';
  const romp = lijn([[113, 95], [111, 76], [128, 51], [164, 35], [210, 36], [248, 56], [274, 90], [304, 126], [336, 184], [358, 252], [378, 322], [402, 386], [432, 420], [446, 462], [430, 494], [380, 502], [306, 500], [238, 486], [180, 448], [138, 392], [106, 330], [91, 268], [92, 214], [100, 170], [103, 140], [110, 118]], 1);
  const M = masker(romp, W, H);
  // ---- staart, onder de romp
  const st = q('staart'), s2 = q('staart2'), wit = [250, 247, 240], zw = [30, 23, 19];
  const buitens = [[[404, 478], [560, 618], 10], [[406, 474], [604, 652], 7], [[408, 468], [648, 684], 4]];
  buitens.forEach(([a, b, k], i) => pen(c, a, b, k, 9.5, { links: jong ? zw : i < 1 ? wit : mix(wit, zw, 0.15 + i * 0.12), rechts: jong ? mix(zw, s2, 0.3) : i ? mix(zw, s2, 0.2) : wit, rand: wit, randr: mix(st, wit, 0.35), randdik: jong ? 0.2 : 0.42, punt: 0.86, schaduw: 0.3 }));
  for (const [a, b, k, d] of [[[412, 458], [688, 706], 2, 0], [[416, 450], [716, 716], 0, 0.12], [[421, 440], [742, 722], -3, 0.02], [[426, 430], [750, 716], -7, 0]]) pen(c, a, b, k, 10, { links: jong && d === 0 && b[0] < 700 ? mix(s2, zw, 0.6) : mix(st, s2, 0.28 + d), rechts: mix(st, s2, d), rand: mix(st, wit, 0.1), randr: mix(st, wit, 0.05), schacht: mix(s2, zw, 0.35), randdik: 0.2, punt: 0.84, spits: 1.7, schaduw: 0.34 });
  // ---- ver been en stengel worden buiten deze functie getekend
  // ---- romp: grondkleur en dan de vacht
  const kleur = veld([
    [135, 62, q('kruin')], [175, 48, q('kruin'), 1.2], [225, 62, q('kruin')], [150, 78, q('kop')], [190, 90, q('kop'), 1.3], [235, 95, q('kop')], [190, 125, q('wang'), 1.2], [172, 150, q('wang')], [222, 135, q('nek')], [252, 110, q('nek')], [205, 168, q('wang')],
    [275, 118, q('rug')], [262, 150, q('rug')], [300, 160, q('rug'), 1.4], [235, 180, mix(q('rug'), q('borst'), 0.25)], [320, 230, q('rug'), 1.4], [345, 310, q('rug'), 1.3], [380, 385, q('stuit'), 1.3], [410, 430, q('stuit'), 1.2],
    [108, 125, q('keel')], [112, 150, q('keel'), 1.2], [118, 180, q('keel')], [140, 185, mix(q('keel'), q('borst'), 0.5)], [108, 225, q('borst'), 1.1], [150, 215, q('borst'), 1.3], [125, 280, q('borst'), 1.2], [185, 240, mix(q('borst'), q('flank'), 0.45)],
    [165, 310, mix(q('borst'), q('flank'), 0.4)], [215, 300, q('flank'), 1.3], [255, 380, q('flank'), 1.4], [205, 370, mix(q('flank'), q('buik'), 0.35)], [310, 440, q('flank'), 1.3], [160, 392, q('buik')], [205, 432, q('buik'), 1.2], [250, 462, q('buik'), 1.2], [282, 474, mix(q('buik'), q('flank'), 0.3)],
    [330, 499, q('onder'), 0.8], [368, 499, q('onder'), 1.15], [408, 494, q('onder'), 1.1], [335, 468, q('flank'), 1.3], [375, 466, mix(q('flank'), q('stuit'), 0.5), 1.4], [415, 458, q('stuit'), 1.4]
  ], 4.5);
  const richting = veld([[115, 85, [0.5, -0.9]], [130, 60, [0.8, -0.6]], [175, 45, [1, 0]], [235, 65, [0.8, 0.6]], [160, 95, [0.95, 0.3]], [190, 120, [0.75, 0.66]], [270, 110, [0.6, 0.8]], [320, 200, [0.38, 0.93]], [360, 320, [0.35, 0.94]], [410, 420, [0.65, 0.76]], [108, 130, [0.25, 0.97]], [120, 180, [0.15, 0.99]], [108, 250, [0.2, 0.98]], [150, 230, [0.4, 0.92]], [130, 330, [0.5, 0.87]], [200, 330, [0.5, 0.87]], [190, 420, [0.75, 0.66]], [260, 460, [0.92, 0.4]], [280, 380, [0.6, 0.8]], [360, 485, [0.97, 0.25]], [410, 480, [0.85, 0.5]]], 2.5);
  c.save(); pad(c, romp); c.fillStyle = '#b08a60'; c.fill(); c.clip(); for (let y = 0; y < H; y += 3) for (let x = 60; x < 460; x += 3) if (M.in(x, y) || M.in(x + 3, y + 3) || M.in(x + 3, y)) { const l = M.licht(x, y); let k = kleur(x, y); k = l > 0 ? mix(k, [255, 252, 244], l * 0.25) : mix(k, k.map(v => v * 0.48), -l * 0.55); c.fillStyle = css(k); c.fillRect(x, y, 3.6, 3.6); } c.restore();
  const kopDeel = (x, y) => (x - 185) ** 2 / 105 ** 2 + (y - 100) ** 2 / 85 ** 2 < 1, lang = (x, y) => (kopDeel(x, y) ? 5 + (Math.hypot(x - 115, y - 95) / 150) * 8 : 11 + klem((y - 150) / 300) * 9) * (jong ? 1.12 : 1);
  vacht(c, { m: M, kleur, richting, lang, aantal: 9000, vak: [80, 25, 450, 510], a: 0.5, breed: 0.7, haren: 5, waaier: 0.42 });
  vacht(c, { m: M, kleur, richting, lang: (x, y) => lang(x, y) * 0.8, aantal: 15000, vak: [80, 25, 450, 510], a: 0.62, breed: 0.36, haren: 5, waaier: 0.3 });
  // losse langere veertjes op buik en flank
  vacht(c, { m: M, kleur: (x, y) => mix(kleur(x, y), [255, 250, 240], 0.22), richting, lang: 21, aantal: 420, vak: [110, 200, 340, 490], a: 0.4, breed: 0.3, haren: 6, waaier: 0.24 });
  vacht(c, { m: masker(lijn([[396, 388], [432, 420], [452, 446], [444, 478], [420, 480], [392, 450]], 1), W, H), kleur: (x, y) => mix(kleur(x, y), q('stuit'), klem((x - 400) / 40)), richting: () => [0.78, 0.62], lang: (x, y) => 14 + (x - 390) * 0.4, aantal: 700, vak: [385, 380, 456, 485], a: 0.5, breed: 0.4, haren: 5, waaier: 0.16, schaduw: 0.4 });
  for (let i = 0; i < 260; i++) { const x = rr(258, 306), y = 482 + rr(-14, 12); pluk(c, x, y, 1.9 + (300 - x) * 0.004 + rr(-0.15, 0.15), rr(10, 19), mix(kleur(x, y - 10).map(v => v * 0.9), [255, 246, 230], R() * 0.12), 0.5, 0.36, 5, 0.22); }
  c.save(); c.filter = `blur(${7 * K}px)`; c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(120,70,40,.55)'; pad(c, lijn([[196, 236], [226, 300], [300, 412], [372, 494], [382, 486], [330, 380], [250, 240]], 1)); c.fill(); c.restore();
  // onderstaartdekveren lopen spits uit onder de staart
  vacht(c, { m: masker(lijn([[300, 497], [345, 492], [392, 489], [428, 496], [456, 515], [474, 534], [452, 532], [420, 521], [384, 512], [336, 508]], 1), W, H), kleur: () => q('onder').map(v => v * 0.96), richting: () => [0.9, 0.42], lang: 17, aantal: 1500, vlak: 1, vak: [298, 486, 480, 538], a: 0.6, breed: 0.45, haren: 5, waaier: 0.18, schaduw: 0.25 });
  // ---- zwarte rug van jonge vogels, vage streepjes bij de vrouw
  if (S.mantel) { const n = jong ? 2000 : 60; for (let i = 0; i < n; i++) { const t = R(), x = 292 + t * 66 + (R() + R() - 1) * 23 * (jong ? Math.sin(Math.PI * (0.12 + t * 0.8)) : 1), y = 142 + t * 190 + rr(-6, 6); if (M.in(x, y) > 0.5) { const [a, b] = richting(x, y); pluk(c, x, y, Math.atan2(b, a), rr(10, 17), mix(zw, [70, 48, 30], R() * 0.4), jong ? 0.75 : 0.6, 0.5, 5, 0.22); } } }
  // ---- vleugel, van onder naar boven
  const sl = q('slag'), dek = q('dek'), sch = q('schouder');
  // handpennen: donker met brede witte buitenrand
  [[[236, 292], [388, 486], 12], [[230, 288], [380, 488], 13], [[224, 282], [371, 484], 14], [[218, 276], [362, 478], 15], [[212, 268], [350, 466], 15], [[207, 260], [336, 448], 15]].forEach(([a, b, k], i) => pen(c, a, b, k, 7.6, { links: i > 2 ? wit : mix(sl, wit, 0.12), rechts: sl, rand: wit, randr: mix(sl, wit, 0.25), randdik: 0.6 - i * 0.02, punt: 0.88, schacht: mix(sl, [0, 0, 0], 0.3), schaduw: 0.3 }));
  // armpennen: roestbruine buitenvlag, vormt het warme vlak
  for (let i = 0; i < 6; i++) pen(c, [218 + i * 7, 262 - i * 5], [350 + i * 5, 440 - i * 9], 12 - i, 8.8, { links: jong ? mix(dek, sl, 0.5) : dek, rechts: mix(sl, dek, 0.12), rand: jong ? mix(dek, wit, 0.2) : mix(dek, wit, 0.12), randr: mix(sl, wit, 0.1), randdik: 0.3, punt: 0.86, schacht: sl, schaduw: 0.26 });
  // tertials: zwart hart, lichte en roestbruine zoom
  [[[262, 236], [384, 432], 8, 10.5], [[272, 226], [380, 398], 6, 10.5], [[282, 220], [370, 362], 5, 9.5]].forEach(([a, b, k, w], i) => pen(c, a, b, k, w, { links: mix(sl, [0, 0, 0], 0.2), rechts: mix(sl, dek, 0.1), rand: i ? mix(sch, dek, 0.35) : mix(dek, wit, 0.1), randr: sch, randdik: 0.36, punt: 0.8, schacht: [18, 12, 10], schaduw: 0.4 }));
  // grote dekveren
  for (let i = 0; i < 7; i++) pen(c, [206 + i * 9, 232 - i * 4.5], [244 + i * 10, 300 - i * 7], 5, 7.8, { links: jong ? mix(sl, dek, 0.12) : mix(dek, wit, 0.04), rechts: jong ? sl : mix(dek, sl, 0.22), rand: jong ? sch : mix(dek, wit, 0.22), randdik: jong ? 0.22 : 0.18, punt: 0.7, schaduw: 0.28 });
  // duimvleugel en handdekveren: zwart vlekje met witte zoom
  [[[199, 226], [232, 282], 5], [[196, 222], [222, 268], 4], [[195, 219], [212, 252], 3]].forEach(([a, b, k]) => pen(c, a, b, k, 5.6, { links: sl, rechts: mix(sl, [0, 0, 0], 0.3), rand: mix(wit, sl, 0.1), randr: sl, randdik: 0.22, punt: 0.7, schaduw: 0.3 }));
  // kleine dekveren: vacht over de schouder
  const schM = masker(lijn([[196, 208], [214, 184], [250, 178], [288, 196], [300, 222], [270, 236], [236, 238], [206, 236]], 1), W, H), schK = veld([[205, 210, mix(q('rug'), q('borst'), 0.3)], [235, 190, q('rug')], [220, 225, jong ? sl : dek], [255, 220, jong ? sl : dek], [285, 205, q('rug')]], 4);
  vacht(c, { m: schM, kleur: schK, richting: () => [0.52, 0.85], lang: 13, aantal: 900, vak: [190, 170, 305, 245], a: 0.75, breed: 0.55, haren: 5 });
  // lichte schouderveren: de crèmekleurige baan
  const banM = masker(lijn([[240, 198], [264, 194], [294, 211], [320, 246], [342, 294], [361, 352], [367, 382], [355, 364], [333, 318], [305, 272], [274, 238], [247, 218]], 1), W, H);
  vacht(c, { m: banM, kleur: veld([[245, 200, mix(sch, q('rug'), 0.35)], [280, 220, sch, 1.4], [320, 275, sch, 1.4], [355, 345, mix(sch, wit, 0.4), 1.2]], 4), richting: veld([[240, 200, [0.75, 0.65]], [300, 235, [0.6, 0.8]], [360, 360, [0.3, 0.95]]], 3), lang: 23, aantal: 1500, vak: [225, 180, 375, 390], a: 0.5, breed: 0.34, haren: 6, waaier: 0.13, schaduw: 0.3 });
  // rugveren vallen over de bovenrand van de vleugel
  vacht(c, { m: M, kleur, richting, lang: 17, aantal: 700, vak: [262, 130, 390, 390], a: 0.6, breed: 0.42, haren: 5, waaier: 0.24, waar: (x, y) => { const g = 296 + (y - 190) * 0.42; return x > g + 4 && x < g + 28 && !(S.mantel === 1 && y < 330); } });
  // ---- teugel van jonge vogels
  if (S.teugel) for (let i = 0; i < 900 * S.teugel; i++) { const t = R(), x = 113 + t * 34 + rr(-2, 2), y = 100 - t * 9 + rr(-1, 1) * (3.5 + 11 * Math.sin(Math.PI * klem(t * 0.75 + 0.15))) * (S.teugel < 1 ? 0.72 : 1); pluk(c, x, y, -0.15 + rr(-0.3, 0.3), rr(4, 8), S.teugel < 1 ? [66, 54, 46] : [20, 15, 13], 0.62, 0.45, 3, 0.3); }
  // ---- baardstreep: lange losse veren die vanaf de teugel naar beneden hangen
  if (S.baard) for (let laag = 0; laag < 3; laag++) for (let i = 0; i < 620; i++) {
    const t = R() ** 0.8, y0 = 82 + t * 86, bl = t < 0.3 ? 116 + t * 8 : 118 + (t - 0.3) * 19, br = t < 0.16 ? 140 + t * 90 : 156 - (t - 0.16) ** 1.5 * 24, x = bl + (br - bl) * R(), y = y0 + (t < 0.2 ? Math.abs(x - 134) * 0.35 : 0), g = laag === 2 ? [46, 44, 52] : [15, 12, 13];
    pluk(c, x, y, Math.PI / 2 + 0.05 - (x - 134) * 0.0065, rr(16, 32) * (1 - t * 0.1), g, laag === 2 ? 0.35 : 0.8, 0.5, laag === 2 ? 2 : 4, 0.1);
  }
  oog(c, S, jong); snavel(c, S);
}
function oog(c, S, jong) {
  const [x, y] = [152, 90]; c.save(); c.translate(x, y); c.scale(0.92, 0.92);
  for (let i = 0; i < 60; i++) { const h = (i / 60) * 6.283; pluk(c, Math.cos(h) * 9.6, Math.sin(h) * 9.2, h + 0.5, 4, mix(hex(S.kop), [40, 30, 28], S.baard || S.teugel ? 0.75 : 0.3), 0.55, 0.45, 3, 0.3); }
  c.fillStyle = S.baard ? '#1b1413' : '#3a2a20'; c.beginPath(); c.ellipse(0, 0, 10.4, 9.8, 0, 0, 7); c.fill();
  c.strokeStyle = css(mix(hex(S.kop), [255, 240, 220], 0.3), S.baard ? 0.35 : 0.7); c.lineWidth = 0.8; c.beginPath(); c.ellipse(0, 0, 9.9, 9.3, 0, 0, 7); c.stroke();
  const ir = hex(S.iris), g = c.createRadialGradient(0, 1.5, 2, 0, 0, 8.4); g.addColorStop(0, css(mix(ir, [255, 240, 190], 0.4))); g.addColorStop(0.6, css(ir)); g.addColorStop(1, css(ir.map(v => v * 0.45))); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 8.1, 0, 7); c.fill();
  for (let i = 0; i < 90; i++) { const h = R() * 6.283; c.strokeStyle = css(R() < 0.5 ? ir.map(v => v * 0.6) : mix(ir, [255, 245, 210], 0.6), 0.4); c.lineWidth = 0.3; c.beginPath(); c.moveTo(Math.cos(h) * 4.4, Math.sin(h) * 4.4); c.lineTo(Math.cos(h) * 7.6, Math.sin(h) * 7.6); c.stroke(); }
  c.fillStyle = '#0a0708'; c.beginPath(); c.arc(0, 0, jong ? 5.3 : 4.6, 0, 7); c.fill();
  c.fillStyle = 'rgba(20,10,8,.35)'; c.beginPath(); c.arc(0, 0, 8.1, Math.PI * 1.05, Math.PI * 1.95); c.quadraticCurveTo(0, -3.4, -8, -1); c.fill();
  c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.ellipse(-2.3, -3, 1.5, 1.1, -0.6, 0, 7); c.fill(); c.fillStyle = 'rgba(200,220,240,.4)'; c.beginPath(); c.ellipse(2.4, 3.2, 2.2, 1.1, -0.6, 0, 7); c.fill(); c.restore();
}
function snavel(c, S) {
  const a = hex(S.snavel), b = hex(S.snavel2), vorm = (P, g) => { c.save(); pad(c, lijn(P, 1, 10)); c.fillStyle = g; c.shadowColor = 'rgba(30,15,8,.3)'; c.shadowBlur = 3 * K; c.shadowOffsetY = K; c.fill(); c.restore(); };
  let g = c.createLinearGradient(0, 104, 0, 118); g.addColorStop(0, css(mix(a, b, 0.3))); g.addColorStop(1, css(b)); vorm([[75, 108], [92, 107.5], [117, 106], [118, 111], [107, 115], [92, 113]], g);
  g = c.createLinearGradient(90, 86, 94, 110); g.addColorStop(0, css(mix(a, [255, 246, 214], 0.55))); g.addColorStop(0.45, css(a)); g.addColorStop(1, css(mix(a, b, 0.7))); vorm([[69, 109.5], [81, 100], [97, 93.5], [115, 90.5], [120, 98], [118, 106], [96, 108], [79, 109]], g);
  c.strokeStyle = css(b.map(v => v * 0.5), 0.85); c.lineWidth = 0.9; c.beginPath(); c.moveTo(69, 109.4); c.quadraticCurveTo(96, 109.2, 119, 105); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(84, 100); c.quadraticCurveTo(96, 94.8, 108, 93.6); c.stroke();
  c.fillStyle = css(b.map(v => v * 0.45), 0.8); c.beginPath(); c.ellipse(108, 98.5, 2.6, 0.9, -0.2, 0, 7); c.fill();
  for (let i = 0; i < 70; i++) pluk(c, rr(115, 122), rr(89, 115), rr(-2.75, -3.6), rr(3, 8), S.baard ? mix(hex(S.kop), [30, 26, 28], R() * 0.8) : S.teugel === 1 ? [40, 30, 24] : hex(S.kop).map(v => v * 0.9), 0.55, 0.3, 2, 0.2);
}
const POOT = [34, 29, 31];
const teen = (c, P, kl = POOT) => { const [x, y] = P[P.length - 1], [u, v] = P[P.length - 2], h = Math.hypot(x - u, y - v), a = (x - u) / h, b = (y - v) / h; buis(c, [[x - a, y - b], [x + a * 4 - b * 0.5, y + b * 4 + 1.5], [x + a * 5.5, y + b * 5.5 + 6]], 3.6, 0.5, [15, 12, 13]); buis(c, P, 7, 4.6, kl); };
function poten(c, voor) {
  if (!voor) {
    teen(c, [[86, 352], [74, 372], [60, 388], [46, 392]]); teen(c, [[84, 350], [66, 357], [50, 368], [38, 372]]); teen(c, [[86, 350], [68, 344], [50, 346], [31, 353]]); buis(c, [[182, 408], [138, 378], [86, 350]], 9.4, 7.4, POOT); return;
  }
  teen(c, [[222, 570], [216, 592], [202, 608], [187, 613]]); teen(c, [[220, 568], [202, 577], [186, 590], [174, 594]]); teen(c, [[221, 567], [204, 562], [186, 566], [168, 574]]); buis(c, [[298, 486], [262, 528], [221, 568]], 9.8, 7.4, POOT);
}
function plaat(soort) {
  const k = document.createElement('canvas'); k.width = W * K; k.height = H * K; const c = k.getContext('2d'); c.scale(K, K); zaad = 5;
  blad(c, [[62, 372], [20, 470], [22, 600], [74, 742]], 11, hex('#a9a862')); stengel(c, [-6, 262], [300, 760], 25);
  c.save(); c.shadowColor = 'rgba(40,24,12,.4)'; c.shadowBlur = 4 * K; c.shadowOffsetX = 2 * K; c.shadowOffsetY = 3 * K; poten(c, 0); poten(c, 1); c.restore();
  baardman(c, soort);
  return k;
}
