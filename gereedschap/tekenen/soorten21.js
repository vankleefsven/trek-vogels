// Eenentwintigste groep, op de akker: fazant, patrijs, kwartel, gele kwikstaart en graspieper.
// Achtergrond: rijp graan onder een zomerlucht, met klaprozen en korenbloemen, ver uit focus.
function graan(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.44;
  zaad = 211;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#cfdde0'],
    [0.6, '#e9ebdf'],
    [1, '#f5ead0']
  ]);
  const zon = c.createRadialGradient(B * 0.7, h * 0.4, 0, B * 0.7, h * 0.4, B * 0.6);
  zon.addColorStop(0, 'rgba(255,248,222,.95)');
  zon.addColorStop(1, 'rgba(255,248,222,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h);
  c.filter = `blur(${11 * s}px)`;
  for (let i = 0; i < 34; i++) {
    c.fillStyle = css(hex(['#9fb08c', '#b0bd98', '#8fa381'][(R() * 3) | 0]), rr(0.25, 0.55));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, h - rr(0, 16) * s, rr(26, 80) * s, rr(8, 32) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#ead28f'],
    [0.35, '#dcbe74'],
    [1, '#b8964f']
  ]);
  c.filter = `blur(${10 * s}px)`;
  for (let i = 0; i < 90; i++) {
    c.fillStyle = css(hex(['#e9d79c', '#d9c98c', '#c3c596'][(R() * 3) | 0]), rr(0.4, 0.8));
    c.beginPath();
    c.ellipse(rr(-30, 830) * s, h + rr(-7, 9) * s, rr(20, 60) * s, rr(5, 12) * s, 0, 0, 7);
    c.fill();
  }
  c.lineCap = 'round';
  for (const [n, b, y0, a] of [
    [240, 6, 0, 0.3],
    [170, 9, 0.3, 0.36]
  ]) {
    c.filter = `blur(${b * s}px)`;
    for (let i = 0; i < n; i++) {
      const x = rr(-20, 820),
        y = h + (y0 + R() * (1 - y0)) * (H2 - h),
        l = rr(30, 90);
      c.strokeStyle = css(hex(['#f6e4ac', '#c79d50', '#e8c878', '#a98443'][(R() * 4) | 0]), rr(a * 0.4, a));
      c.lineWidth = rr(5, 13) * s;
      c.beginPath();
      c.moveTo(x * s, y);
      c.lineTo((x + rr(-9, 9)) * s, y - l * s);
      c.stroke();
    }
  }
  c.filter = `blur(${7 * s}px)`;
  for (let i = 0; i < 34; i++) {
    const t = R(),
      y = h + 16 * s + t * (H2 - h);
    c.fillStyle = css(hex(['#d8543a', '#df6a48', '#5d7cc0', '#f6f0dc'][(R() * 4) | 0]), rr(0.35, 0.75));
    c.beginPath();
    c.arc(rr(0, 800) * s, y, (4 + t * 13) * rr(0.6, 1.1) * s, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const WK = SOORT.wittekwikstaart,
    LW = SOORT.leeuwerik;
  /* ---------- planten ---------- */
  const STRO = ['#d9bb72', '#c9a75c', '#e6cd8c', '#b99650', '#a9a35c'];
  const aar = (c, x, y, h, s, l = 62) => {
    // korenaar op een licht gebogen halm
    const P = [
        [x, y],
        [x + s * 0.3, y - h * 0.55],
        [x + s, y - h]
      ],
      u = lijn(P, 0, 40),
      n = u.length - 1;
    buis(c, P, 3.4, 2.4, hex('#c6a75e'));
    const a = Math.atan2(u[n][1] - u[n - 3][1], u[n][0] - u[n - 3][0]);
    c.save();
    c.translate(...u[n]);
    c.rotate(a);
    for (let i = 0; i < 9; i++)
      for (const q of [-1, 1]) {
        const t = (i / 8) * l,
          b = 5.6 * (1 - (i / 8) * 0.45);
        c.strokeStyle = 'rgba(226,200,132,.85)';
        c.lineWidth = 0.9;
        c.beginPath();
        c.moveTo(t + 6, q * b);
        c.quadraticCurveTo(t + 26, q * (b + 6), t + 46, q * (b + 13));
        c.stroke();
        c.save();
        c.translate(t, q * b * 0.75);
        c.rotate(q * 0.42);
        const g = c.createLinearGradient(0, -5, 0, 5);
        g.addColorStop(0, '#f1db9e');
        g.addColorStop(1, '#b98f47');
        c.fillStyle = g;
        c.shadowColor = 'rgba(80,52,16,.4)';
        c.shadowBlur = 2 * K;
        c.beginPath();
        c.ellipse(4, 0, 8.4, 4.2, 0, 0, 7);
        c.fill();
        c.restore();
      }
    c.restore();
  };
  const klaproos = (c, x, y, h, s, r = 21) => {
    const X = x + s,
      Y = y - h;
    buis(
      c,
      [
        [x, y],
        [x + s * 0.2, y - h * 0.6],
        [X, Y]
      ],
      3,
      2.2,
      hex('#7f8f4c')
    );
    for (const [a, m, k] of [
      [-2.5, 1, '#b7301f'],
      [-0.6, 1, '#c23624'],
      [-1.55, 1.05, '#d9452e'],
      [1.57, 0.74, '#e2583c']
    ]) {
      c.save();
      c.translate(X, Y);
      c.rotate(a);
      const g = c.createRadialGradient(0, 0, 1, r * 0.5, 0, r * 1.1);
      g.addColorStop(0, '#5a1510');
      g.addColorStop(0.3, k);
      g.addColorStop(1, css(mix(hex(k), [255, 214, 190], 0.22)));
      c.fillStyle = g;
      c.shadowColor = 'rgba(70,16,10,.35)';
      c.shadowBlur = 3 * K;
      c.beginPath();
      c.ellipse(r * 0.52 * m, 0, r * 0.62 * m, r * 0.74, 0, 0, 7);
      c.fill();
      c.restore();
    }
    c.fillStyle = '#2c1c18';
    c.beginPath();
    c.arc(X, Y + 1, r * 0.2, 0, 7);
    c.fill();
  };
  const korenbloem = (c, x, y, h, s, r = 15) => {
    const X = x + s,
      Y = y - h;
    buis(
      c,
      [
        [x, y],
        [x + s * 0.2, y - h * 0.6],
        [X, Y]
      ],
      2.8,
      2,
      hex('#8a9a68')
    );
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * 6.28;
      c.save();
      c.translate(X, Y);
      c.rotate(a);
      c.fillStyle = i % 2 ? '#4a6cc0' : '#5f82d2';
      c.shadowColor = 'rgba(20,28,70,.35)';
      c.shadowBlur = 2 * K;
      c.beginPath();
      c.moveTo(2, -1);
      c.lineTo(r, -r * 0.34);
      c.lineTo(r * 0.86, 0);
      c.lineTo(r, r * 0.34);
      c.lineTo(2, 1);
      c.fill();
      c.restore();
    }
    c.fillStyle = '#39346e';
    c.beginPath();
    c.arc(X, Y, r * 0.3, 0, 7);
    c.fill();
  };
  // grond: donkere aarde met kluiten en stoppels
  const grond = (c, y) => {
    zandbult(c, [
      [-20, y + 8],
      [200, y - 4],
      [420, y + 2],
      [620, y - 6],
      [820, y + 6]
    ]);
    c.save();
    c.globalCompositeOperation = 'multiply';
    const g = c.createLinearGradient(0, y - 20, 0, 780);
    g.addColorStop(0, 'rgba(206,176,140,0)');
    g.addColorStop(0.2, 'rgba(196,164,128,.55)');
    g.addColorStop(1, 'rgba(150,118,86,.75)');
    c.fillStyle = g;
    c.fillRect(-10, y + 14, 820, 780 - y);
    c.restore();
  };
  const poten2 = (a, b, w) => (c, kl) => {
    stelt(c, a, kl, w, { ver: 1, teen: 1.1 });
    stelt(c, b, kl, w * 1.05, { teen: 1.1 });
  };
  /* ---------- veertekening ---------- */
  // lichte lansvormige strepen met donkere randen, langs de veerrichting
  const lans = (c, e, { vak: P, n, kl, rand, lang = 34, br = 4.4, los = 22 }) => {
    const inn = stuk(P),
      X = P.map(p => p[0]),
      Y = P.map(p => p[1]),
      L = [];
    for (let i = 0; L.length < n && i < n * 60; i++) {
      const x = rr(Math.min(...X), Math.max(...X)),
        y = rr(Math.min(...Y), Math.max(...Y));
      if (inn(x, y) && L.every(q => Math.hypot(q[0] - x, q[1] - y) > los)) L.push([x, y]);
    }
    for (const [x, y] of L) {
      const [dx, dy] = e.richting(x, y),
        l = lang * rr(0.8, 1.15),
        b = br * rr(0.85, 1.15);
      c.save();
      c.translate(x, y);
      c.rotate(Math.atan2(dy, dx) + rr(-0.05, 0.05));
      for (const [k, w, a] of [
        [rand, b * 1.9, 0.8],
        [kl, b, 0.96]
      ]) {
        c.fillStyle = css(hex(k), a);
        c.beginPath();
        c.moveTo(-l / 2, 0);
        c.quadraticCurveTo(-l * 0.1, -w, l / 2, 0);
        c.quadraticCurveTo(-l * 0.1, w, -l / 2, 0);
        c.fill();
      }
      c.restore();
    }
  };
  // staart van losse lange pennen
  const waaier = (L, van) => (c, S, q) => {
    const a = q(S.staart.kl),
      r = q(S.staart.rand);
    for (const [x, y, b, bo, f = 1] of L(S))
      pen(c, van, [x, y], bo, b, {
        links: a.map(v => v * f),
        rechts: a.map(v => v * 0.88 * f),
        rand: r,
        randr: r,
        randdik: 0.22,
        punt: 0.5,
        spits: 1.3,
        begin: 0.12,
        schaduw: 0.34,
        kleurT: S.staart.kleurT
      });
  };
  /* ---------- vormen ---------- */
  const FA = { s: [272, 320], t: [520, 446], b: [350, 484], h: [184, 182], n: [208, 296] },
    PA = { s: [300, 300], t: [600, 452], b: [380, 508], h: [222, 192], n: [240, 306] },
    KW = { s: [304, 312], t: [588, 470], b: [390, 520], h: [228, 240], n: [226, 330] },
    vorm = (g, x) => ({ broek: 0, decor: graan, geo: g, richt: steltricht(g.h, g.n, g.s, g.t, g.b), knip: 0.5, ...x });
  Object.assign(SOORT, {
    fazant: vorm(FA, {
      romp: [
        [142, 196],
        [146, 164],
        [164, 143],
        [192, 138],
        [217, 151],
        [229, 178],
        [234, 214],
        [246, 250],
        [280, 280],
        [338, 298],
        [402, 328],
        [460, 372],
        [506, 418],
        [524, 446],
        [502, 468],
        [452, 494],
        [390, 512],
        [326, 512],
        [264, 490],
        [218, 448],
        [190, 394],
        [182, 338],
        [184, 286],
        [180, 246],
        [160, 222]
      ],
      oog: [180, 178, 7.8],
      boven: [
        [98, 210],
        [104, 190],
        [120, 177],
        [142, 172],
        [152, 184],
        [146, 199],
        [118, 201]
      ],
      beneden: [
        [105, 209],
        [120, 202],
        [148, 199],
        [150, 210],
        [134, 214],
        [114, 213]
      ],
      mond: [
        [101, 208],
        [120, 201.6],
        [158, 195]
      ],
      basis: [143, 172, 212],
      vleugel: [
        [278, 330],
        [506, 446]
      ],
      wdik: 1.44,
      rugrand: 44,
      staart: { van: [480, 430], naar: [700, 560] },
      staartf: waaier(
        S =>
          S.kort
            ? [
                [596, 566, 11, 4, 0.8],
                [622, 562, 11, 2, 0.86],
                [652, 560, 11, 0, 0.92],
                [676, 552, 11, -2]
              ].map(([x, y, ...q]) => [484 + (x - 484) * S.kort, 446 + (y - 446) * S.kort, ...q])
            : [
                [596, 590, 12, 6, 0.78],
                [650, 600, 12, 6, 0.84],
                [700, 610, 12.5, 6, 0.9],
                [742, 610, 12.5, 4, 0.95],
                [784, 612, 13, 2]
              ],
        [470, 434]
      ),
      zit: c => {
        aar(c, 690, 700, 330, 24);
        aar(c, 742, 700, 400, 18);
        aar(c, 64, 700, 300, -16);
        aar(c, 24, 700, 380, 14);
        klaproos(c, 708, 700, 240, -22);
        grond(c, 676);
      },
      voet: poten2(
        [
          [386, 500],
          [400, 584],
          [382, 684]
        ],
        [
          [322, 500],
          [336, 588],
          [306, 690]
        ],
        12
      ),
      voor: c => {
        gras(
          c,
          [
            [-10, 200, 774, 60, 120],
            [560, 810, 774, 70, 120],
            [240, 560, 778, 40, 54]
          ],
          STRO
        );
        korenbloem(c, 96, 770, 134, 12);
        korenbloem(c, 612, 770, 104, -10, 13);
      },
      kleed: {}
    }),
    patrijs: vorm(PA, {
      romp: [
        [172, 208],
        [175, 172],
        [196, 149],
        [226, 143],
        [255, 158],
        [269, 188],
        [278, 226],
        [306, 252],
        [360, 268],
        [430, 298],
        [498, 342],
        [556, 392],
        [598, 440],
        [610, 466],
        [580, 488],
        [530, 514],
        [470, 540],
        [400, 552],
        [330, 546],
        [268, 516],
        [222, 466],
        [196, 402],
        [188, 338],
        [194, 280],
        [193, 242]
      ],
      oog: [212, 188, 8.8],
      boven: [
        [130, 218],
        [136, 200],
        [154, 187],
        [176, 182],
        [186, 194],
        [180, 209],
        [150, 211]
      ],
      beneden: [
        [137, 217],
        [152, 212],
        [182, 209],
        [184, 219],
        [168, 223],
        [147, 222]
      ],
      mond: [
        [133, 216],
        [152, 211.6],
        [192, 205]
      ],
      basis: [176, 182, 221],
      vleugel: [
        [298, 312],
        [582, 470]
      ],
      wdik: 1.5,
      rugrand: 44,
      staart: { van: [540, 440], naar: [648, 520] },
      staartf: waaier(
        () => [
          [606, 560, 15, 6, 0.84],
          [628, 548, 15, 4, 0.9],
          [648, 532, 15, 2, 0.95],
          [662, 514, 15, 0]
        ],
        [530, 446]
      ),
      zit: c => {
        aar(c, 704, 700, 320, 22);
        aar(c, 754, 700, 400, 10);
        aar(c, 58, 700, 330, -14);
        aar(c, 96, 700, 236, -10);
        klaproos(c, 742, 700, 220, -26);
        grond(c, 640);
      },
      voet: poten2(
        [
          [440, 536],
          [452, 588],
          [436, 648]
        ],
        [
          [366, 540],
          [378, 592],
          [354, 654]
        ],
        12
      ),
      voor: c => {
        gras(
          c,
          [
            [-10, 220, 774, 66, 124],
            [580, 810, 774, 66, 124],
            [260, 580, 778, 40, 50]
          ],
          STRO
        );
        korenbloem(c, 110, 770, 140, 10);
        korenbloem(c, 652, 770, 118, -12, 13);
      },
      kleed: {}
    }),
    kwartel: vorm(KW, {
      romp: [
        [180, 256],
        [184, 222],
        [206, 200],
        [238, 194],
        [268, 207],
        [288, 234],
        [328, 258],
        [390, 278],
        [460, 314],
        [522, 366],
        [570, 422],
        [594, 464],
        [578, 492],
        [530, 522],
        [470, 546],
        [400, 558],
        [330, 552],
        [268, 524],
        [222, 474],
        [196, 414],
        [187, 350],
        [186, 300]
      ],
      oog: [222, 238, 9.2],
      boven: [
        [142, 262],
        [150, 248],
        [166, 239],
        [186, 236],
        [195, 246],
        [188, 257],
        [160, 259]
      ],
      beneden: [
        [147, 262.6],
        [162, 259.4],
        [190, 257],
        [192, 265],
        [174, 268],
        [156, 267]
      ],
      mond: [
        [145, 261.4],
        [162, 259],
        [198, 254]
      ],
      basis: [185, 236, 267],
      vleugel: [
        [302, 322],
        [574, 474]
      ],
      wdik: 1.5,
      rugrand: 46,
      staart: { van: [540, 446], naar: [620, 500] },
      staartf: waaier(
        () => [
          [598, 530, 12, 4, 0.84],
          [612, 514, 12, 2, 0.92],
          [620, 498, 12, 0]
        ],
        [530, 450]
      ),
      zit: c => {
        aar(c, 672, 700, 360, 26);
        aar(c, 724, 700, 460, 16);
        aar(c, 770, 700, 350, -8);
        aar(c, 74, 700, 420, -14);
        aar(c, 30, 700, 330, 10);
        aar(c, 120, 700, 300, -20);
        klaproos(c, 690, 700, 260, 20);
        klaproos(c, 60, 700, 230, 24, 17);
        grond(c, 632);
      },
      voet: poten2(
        [
          [440, 540],
          [448, 586],
          [434, 640]
        ],
        [
          [366, 546],
          [376, 590],
          [352, 646]
        ],
        10.4
      ),
      voor: c => {
        gras(
          c,
          [
            [-10, 260, 774, 90, 160],
            [540, 810, 774, 90, 160],
            [220, 600, 778, 60, 80]
          ],
          STRO
        );
        korenbloem(c, 150, 770, 150, 8);
        korenbloem(c, 632, 770, 140, 10, 13);
      },
      kleed: {}
    }),
    gelekwikstaart: {
      ...WK,
      decor: graan,
      zit: c => {
        aar(c, 640, 760, 330, 30);
        aar(c, 716, 760, 430, 14);
        aar(c, 764, 760, 300, -10);
        aar(c, 60, 760, 340, -18);
        klaproos(c, 690, 760, 250, -20);
        korenbloem(c, 100, 770, 220, -14);
        paal(c, 290, 602, 250);
      },
      voor: c =>
        gras(
          c,
          [
            [-10, 170, 774, 60, 120],
            [430, 810, 774, 80, 120]
          ],
          STRO
        ),
      kleed: {}
    },
    graspieper: {
      ...LW,
      decor: graan,
      romp: slank(LW.romp, 0.9),
      staart: { van: [456, 466], naar: [688, 676], dik: 0.92 },
      zit: c => {
        aar(c, 690, 700, 330, 24);
        aar(c, 746, 700, 420, 8);
        aar(c, 56, 700, 320, -14);
        klaproos(c, 726, 700, 230, -18);
        zandbult(c, [
          [-20, 676],
          [160, 636],
          [330, 614],
          [520, 632],
          [820, 672]
        ]);
        gras(
          c,
          [
            [600, 800, 690, 40, 130],
            [-10, 90, 690, 24, 110]
          ],
          STRO
        );
      },
      voor: undefined,
      kleed: {}
    }
  });
  /* ---------- fazant ---------- */
  const KRAAG = [
      [180, 262],
      [204, 274],
      [232, 268],
      [252, 250],
      [268, 268],
      [246, 292],
      [208, 300],
      [180, 290]
    ],
    LEL = [
      [152, 178],
      [160, 162],
      [180, 156],
      [202, 162],
      [208, 180],
      [200, 200],
      [184, 214],
      [166, 212],
      [154, 198]
    ],
    KOPF = [
      [138, 200],
      [142, 160],
      [164, 138],
      [194, 133],
      [220, 148],
      [234, 178],
      [240, 214],
      [252, 250],
      [226, 272],
      [196, 272],
      [178, 256],
      [172, 228],
      [152, 216]
    ],
    BORSTF = [
      [184, 300],
      [220, 304],
      [262, 290],
      [272, 330],
      [282, 390],
      [270, 440],
      [236, 456],
      [204, 418],
      [184, 356]
    ],
    FLANKF = [
      [270, 400],
      [300, 420],
      [360, 450],
      [430, 470],
      [410, 500],
      [340, 506],
      [282, 490],
      [246, 456]
    ],
    band = (kl, n, d) => t => (t > 0.08 && t < 0.95 && Math.sin(t * n) > d ? hex(kl) : null);
  Object.assign(SOORT.fazant.kleed, {
    m: {
      dons: 0.8,
      veld: velden(FA, {
        kruin: '#5c6b4c',
        nek: '#1f4c4a',
        wang: '#22464c',
        hals: '#1c3c52',
        borst: '#b4592c',
        rug: '#b06a34',
        flank: '#d39a4a',
        buik: '#4a3324',
        stuit: '#8f8f62'
      }),
      vlek: [
        [
          KOPF,
          (x, y) =>
            mix(mix(hex('#17504a'), hex('#2a3f78'), klem((x - 160) / 80 + Math.sin(y * 0.05) * 0.3)), hex('#6d7a52'), klem((166 - y) / 22) * 0.9),
          3
        ],
        [KRAAG, '#f8f5ec', 2.4],
        [LEL, '#c9302a', 2.2]
      ],
      snavel: ['#e6dbb4', '#a99b74'],
      ondersnavel: ['#ded2aa', '#a2946e'],
      borstel: '#2c5048',
      poot: '#837c74',
      onder: '#5a3a26',
      oog: { iris: '#d98a2c', om: '#8c1f1c', ring: '#e8b06a', ringa: 0.5 },
      staart: { kl: '#b98f56', rand: '#c79a72', kleurT: band('#3a2618', 78, 0.72) },
      w: {
        ...gewoon('#a9a294', '#7d6a50', '#d9cdb4', {
          groot: { links: '#a08e72', rechts: '#8d7a5e', rand: '#6d3420', randdik: 0.36 },
          hand: { links: '#8c7658', rechts: '#74603f', rand: '#d8c398', randdik: 0.2, kleurT: band('#d9c69c', 60, 0.6) },
          arm: { links: '#8c7656', rechts: '#75603f', rand: '#cdb78a', randdik: 0.3 },
          tert: { links: '#7a5636', rechts: '#6a482c', rand: '#d8b478', randr: '#d8b478', randdik: 0.3 }
        }),
        flank: 0.8
      },
      na: (c, e) => {
        bandjes(c, BORSTF, { kl: '#2b1a24', romp: SOORT.fazant.romp, n: 74, stap: 19, br: 22, dik: 4, bol: 9, richting: e.richting, a: 0.85 });
        bandjes(c, BORSTF, { kl: '#e89a58', romp: SOORT.fazant.romp, n: 90, stap: 16, br: 15, dik: 3, bol: 7, richting: e.richting, a: 0.4 });
        bandjes(c, FLANKF, { kl: '#2c1a18', romp: SOORT.fazant.romp, n: 26, stap: 26, br: 24, dik: 11, bol: 8, richting: e.richting, a: 0.95 });
        // glans op de hals
        for (let i = 0; i < 260; i++) {
          const x = rr(186, 244),
            y = rr(164, 262);
          if (e.M && e.M.in(x, y) > 3 && y > 214 - (x - 186) * 0.6)
            pluk(c, x, y, Math.atan2(...[...e.richting(x, y)].reverse()), 9, hex(R() < 0.5 ? '#3f8a78' : '#5263b4'), 0.5, 0.7, 3, 0.2);
        }
        // knobbels op de rode lel
        for (let i = 0; i < 90; i++) {
          const x = rr(152, 206),
            y = rr(158, 212);
          if (!stuk(LEL)(x, y) || Math.hypot(x - 180, y - 178) < 12) continue;
          c.fillStyle = css(hex(R() < 0.5 ? '#ea6a56' : '#8e1a1a'), 0.55);
          c.beginPath();
          c.arc(x, y, rr(0.9, 1.9), 0, 7);
          c.fill();
        }
      },
      over: c =>
        dekveren(c, FA, {
          lang: 44,
          br: 11,
          rijen: 6,
          u: [-0.06, 0.62],
          v: [-46, 26],
          kl: u =>
            u < 0.3
              ? ['#c97a3a', '#3a2018', 0.2, t => (t > 0.3 && t < 0.62 ? hex('#ecd9b0') : null)]
              : ['#8b7a52', R() < 0.5 ? '#c9b48a' : '#a9623a', 0.26, t => (t > 0.34 && t < 0.56 ? hex('#4f6a4c') : null)]
        }),
      schild: c => {
        // oorpluimpje op de achterkop
        for (let i = 0; i < 6; i++) {
          const h = -0.42 + i * 0.09,
            x = 206 + i * 1.2,
            y = 158 + i * 2;
          pen(c, [x, y], [x + Math.cos(h) * 32, y + Math.sin(h) * 32], 5, 3.6, {
            links: hex('#1f4c4c'),
            rechts: hex('#24365e'),
            rand: hex('#2f6660'),
            randr: hex('#2f6660'),
            randdik: 0.2,
            punt: 0.2,
            spits: 1.1,
            schaduw: 0.14
          });
        }
      }
    }
  });
  const hen = o => ({
    dons: o.dons || 0.84,
    veld: velden(FA, {
      kruin: '#8d7353',
      nek: '#a98d68',
      wang: '#c9b08a',
      hals: '#c4a87e',
      borst: '#c9ae84',
      rug: '#96794f',
      flank: '#cdb48a',
      buik: '#dcc9a4',
      stuit: '#a98d63'
    }),
    snavel: ['#a89a80', '#6f6350'],
    ondersnavel: ['#bcae92', '#83765f'],
    borstel: '#bfa57c',
    poot: '#8c8478',
    onder: '#c4a87c',
    mondhoek: o.mondhoek,
    kort: o.kort || 1,
    oog: { iris: '#6b4426', om: '#8a704e', ring: '#ecdcb8', ringa: 0.8 },
    staart: { kl: '#ab8a5c', rand: '#d8c094', kleurT: band('#4a3522', 62, 0.62) },
    w: {
      ...gewoon('#a88a62', '#6f583c', '#e2cda2', {
        hand: { links: '#7d6546', rechts: '#6a5438', rand: '#cdb688', randdik: 0.2, kleurT: band('#cdb688', 56, 0.7) },
        tert: { links: '#6b4f34', rechts: '#5c432b', rand: '#e2cda2', randr: '#e2cda2', randdik: 0.34 }
      }),
      flank: 0.8
    },
    na: (c, e) => {
      strepen7(
        c,
        [
          [150, 214],
          [146, 160],
          [170, 138],
          [214, 148],
          [236, 214],
          [256, 262],
          [200, 290],
          [184, 250]
        ],
        { n: 260, richting: e.richting, lang: 9, kl: '#5e4630', a: 0.6, br: 1 }
      );
      bandjes(c, BORSTF, { kl: '#5c4028', romp: SOORT.fazant.romp, n: o.n || 60, stap: 21, br: 19, dik: 5, bol: 8, richting: e.richting, a: 0.7 });
      bandjes(c, FLANKF, { kl: '#6a4a2e', romp: SOORT.fazant.romp, n: 34, stap: 24, br: 26, dik: 6, bol: 9, richting: e.richting, a: 0.72 });
    },
    over: c =>
      dekveren(c, FA, {
        lang: 44,
        br: 11.4,
        rijen: 6,
        u: [-0.06, 0.62],
        v: [-46, 28],
        kl: () => ['#5f452e', R() < 0.4 ? '#b98a5c' : '#e0ca9c', 0.34]
      })
  });
  SOORT.fazant.kleed.v = hen({});
  SOORT.fazant.kleed.j = hen({ dons: 1.1, kort: 0.66, n: 80, mondhoek: '#efcb72' });
  /* ---------- patrijs ---------- */
  const GEZ = [
      [168, 214],
      [174, 184],
      [184, 166],
      [208, 160],
      [236, 170],
      [250, 190],
      [240, 200],
      [228, 214],
      [226, 238],
      [206, 252],
      [184, 246]
    ],
    HOEF = [
      [262, 470],
      [292, 440],
      [330, 436],
      [366, 458],
      [388, 500],
      [380, 536],
      [348, 546],
      [348, 510],
      [326, 484],
      [304, 494],
      [300, 530],
      [270, 512]
    ],
    BORSTP = [
      [192, 262],
      [236, 252],
      [280, 262],
      [292, 320],
      [306, 390],
      [330, 440],
      [280, 480],
      [230, 460],
      [198, 400],
      [188, 330]
    ],
    FLANKP = [
      [312, 420],
      [350, 430],
      [420, 462],
      [500, 494],
      [560, 486],
      [530, 512],
      [470, 536],
      [410, 540],
      [372, 500]
    ],
    BUIKP = [
      [240, 470],
      [300, 452],
      [360, 470],
      [430, 520],
      [410, 552],
      [330, 548],
      [270, 518]
    ];
  const patrijs = o => ({
    dons: o.dons || 0.84,
    veld: velden(PA, {
      kruin: o.kruin,
      nek: o.nek,
      wang: o.wang,
      hals: o.borst,
      borst: o.borst,
      rug: o.rug,
      flank: o.flank,
      buik: o.buik,
      stuit: '#b98d5e'
    }),
    vlek: [...(o.gez ? [[GEZ, o.gez, 4, 0.96]] : []), [BUIKP, o.buik, 6, 0.9], ...(o.hoef ? [[HOEF, o.hoef, 4, o.hoefa || 1]] : [])],
    snavel: ['#9aa09a', '#5f655f'],
    ondersnavel: ['#aab0a8', '#6d736c'],
    borstel: o.gez || o.wang,
    poot: o.poot || '#9a9284',
    onder: o.buik,
    mondhoek: o.mondhoek,
    oog: { iris: '#5a3420', om: mixh(o.gez || o.wang, '#6a3a20', 0.4), ring: o.gez ? '#c8583c' : '#efe0c0', ringa: 0.7 },
    staart: { kl: '#b5622f', rand: '#d79a68' },
    w: {
      ...gewoon(o.dek, '#7d684c', '#dcc79c', {
        midden: { links: o.dek, rechts: o.dek, rand: '#7c4a2c', randdik: 0.3 },
        groot: { links: o.dek, rechts: '#94795a', rand: '#7c4a2c', randdik: 0.3 },
        hand: { links: '#83705a', rechts: '#6f5d48', rand: '#d8c6a0', randdik: 0.2, kleurT: band('#d8c6a0', 58, 0.66) }
      }),
      flank: 0.7
    },
    na: (c, e) => {
      if (o.golf)
        bandjes(c, BORSTP, { kl: '#5b5a58', romp: SOORT.patrijs.romp, n: 340, stap: 9, br: 13, dik: 1.8, bol: 3, richting: e.richting, a: o.golf });
      if (o.golf)
        bandjes(c, FLANKP, {
          kl: '#6b6660',
          romp: SOORT.patrijs.romp,
          n: 160,
          stap: 9,
          br: 13,
          dik: 1.8,
          bol: 3,
          richting: e.richting,
          a: o.golf * 0.8
        });
      if (o.baan)
        for (const [x, y, b] of [
          [352, 430, 30],
          [392, 452, 38],
          [434, 474, 40],
          [476, 490, 36],
          [516, 498, 28]
        ])
          for (let i = 0; i < 110; i++) {
            const f = rr(-1, 1),
              u = -7 * f * f,
              h = 0.5;
            pluk(
              c,
              x + Math.cos(h) * u - Math.sin(h) * f * b,
              y + Math.sin(h) * u + Math.cos(h) * f * b,
              h,
              rr(12, 17) * (1 - 0.35 * f * f),
              hex(o.baan),
              0.85,
              0.9,
              4,
              0.18
            );
          }
      if (o.streep) {
        lans(c, e, { vak: BORSTP, n: 70, kl: '#f0e2c0', rand: o.streep, lang: 26, br: 3, los: 20 });
        lans(c, e, { vak: FLANKP, n: 30, kl: '#f0e2c0', rand: o.streep, lang: 34, br: 3.6, los: 24 });
      }
      strepen7(
        c,
        [
          [184, 160],
          [204, 142],
          [240, 148],
          [266, 182],
          [274, 222],
          [250, 226],
          [246, 190],
          [226, 166]
        ],
        { n: 110, richting: e.richting, lang: 9, kl: '#5a4a36', a: 0.6, br: 1 }
      );
    },
    over: (c, e) => {
      dekveren(c, PA, {
        lang: 46,
        br: 12,
        rijen: 6,
        u: [-0.04, 0.6],
        v: [-42, 32],
        kl: () => [o.schub, o.zoom, 0.26, t => (t > 0.5 && t < 0.66 ? hex('#7c4a2c') : null)]
      });
      lans(c, e, {
        vak: [
          [320, 300],
          [380, 310],
          [470, 366],
          [540, 420],
          [520, 440],
          [440, 410],
          [360, 370],
          [318, 338]
        ],
        n: 26,
        kl: '#f3e6c6',
        rand: '#6a4c32',
        lang: 34,
        br: 2.4,
        los: 25
      });
    }
  });
  Object.assign(SOORT.patrijs.kleed, {
    m: patrijs({
      kruin: '#8a7858',
      nek: '#a29a88',
      wang: '#cf7c3e',
      gez: '#d57c3a',
      borst: '#aeb0ad',
      rug: '#998568',
      flank: '#b9b6ac',
      buik: '#f0eadc',
      hoef: '#5e2c1a',
      golf: 0.62,
      baan: '#94481f',
      dek: '#a58c68',
      schub: '#97825f',
      zoom: '#c9b48c'
    }),
    v: patrijs({
      kruin: '#8c7b60',
      nek: '#a59c8a',
      wang: '#cf9258',
      gez: '#d79a62',
      borst: '#b1aea5',
      rug: '#988566',
      flank: '#bcb6a8',
      buik: '#f1eadb',
      hoef: '#9a6a4c',
      hoefa: 0.42,
      golf: 0.5,
      baan: '#a5633c',
      dek: '#a48d6c',
      schub: '#957f5e',
      zoom: '#cbb78f'
    }),
    j: patrijs({
      dons: 1.1,
      kruin: '#93805c',
      nek: '#b39e76',
      wang: '#c9b48a',
      borst: '#c4ae84',
      rug: '#9b855c',
      flank: '#cbb78e',
      buik: '#ebdfc4',
      streep: '#6a5236',
      dek: '#a38a60',
      schub: '#8a7350',
      zoom: '#d8c497',
      poot: '#b59a66',
      mondhoek: '#efcb72'
    })
  });
  /* ---------- kwartel ---------- */
  const BORSTK = [
      [186, 296],
      [226, 290],
      [276, 268],
      [292, 330],
      [304, 392],
      [316, 440],
      [280, 480],
      [228, 460],
      [198, 400],
      [187, 344]
    ],
    FLANKK = [
      [300, 416],
      [350, 434],
      [420, 468],
      [500, 500],
      [550, 494],
      [520, 520],
      [460, 542],
      [390, 548],
      [330, 520],
      [290, 470]
    ],
    KEELK = [
      [188, 268],
      [206, 266],
      [226, 278],
      [230, 306],
      [214, 322],
      [192, 318],
      [184, 292]
    ],
    HALSB = [
      [182, 324],
      [214, 328],
      [240, 308],
      [246, 280],
      [262, 282],
      [260, 314],
      [226, 346],
      [184, 344]
    ];
  const kwartel = o => ({
    dons: o.dons || 0.86,
    veld: velden(KW, {
      kruin: o.kruin,
      nek: o.nek,
      wang: o.wang,
      hals: o.borst,
      borst: o.borst,
      rug: o.rug,
      flank: o.flank,
      buik: o.buik,
      stuit: o.rug
    }),
    vlek: [[KEELK, o.keel, 4], ...(o.halsband ? [[HALSB, '#f1e5cb', 5, 0.8]] : [])],
    snavel: ['#7a716a', '#4b443f'],
    ondersnavel: ['#a79c90', '#756b61'],
    borstel: o.wang,
    poot: '#d0a98a',
    onder: o.buik,
    mondhoek: o.mondhoek,
    oog: { iris: '#4a2c1a', om: '#7a603e', ring: '#f1e4c6', ringa: 0.8 },
    staart: { kl: '#8a6d49', rand: '#e2cda0' },
    w: {
      ...gewoon(o.dek, '#6d573c', '#dcc598', {
        hand: { links: '#77624a', rechts: '#64523c', rand: '#d8c49a', randdik: 0.2, kleurT: band('#d3bd90', 58, 0.66) }
      }),
      flank: 0.8
    },
    na: (c, e) => {
      // lichte wenkbrauw en kruinstreep, donkere kruin ertussen
      const veeg = (P, kl, n, d, a, l = 11) => {
        const u = lijn(P, 0, 30);
        for (let i = 0; i < n; i++) {
          const j = (R() * (u.length - 1)) | 0,
            h = Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]);
          pluk(c, u[j][0] + rr(-2, 2), u[j][1] + rr(-d, d), h, l * rr(0.7, 1.2), hex(kl), a, 0.8, 3, 0.2);
        }
      };
      veeg(
        [
          [196, 218],
          [222, 206],
          [252, 210],
          [280, 236],
          [306, 262]
        ],
        o.kap,
        300,
        7,
        0.8
      );
      veeg(
        [
          [192, 230],
          [214, 219],
          [244, 222],
          [268, 244],
          [286, 274]
        ],
        '#f6ecd4',
        260,
        3.4,
        0.95
      );
      veeg(
        [
          [204, 246],
          [232, 252],
          [254, 266],
          [262, 288]
        ],
        o.oorstreep,
        120,
        3,
        0.75
      );
      if (o.anker)
        veeg(
          [
            [200, 270],
            [204, 292],
            [216, 312],
            [240, 312],
            [252, 292]
          ],
          o.anker,
          240,
          4.6,
          0.92
        );
      if (o.vlekjes) stippen2(c, o.vlekjes);
      lans(c, e, { vak: BORSTK, n: o.anker ? 34 : 16, kl: '#f6ead0', rand: mixh(o.borst, '#8a5c34', 0.6), lang: 30, br: 2.6, los: 24 });
      lans(c, e, { vak: FLANKK, n: 26, kl: '#f8eed8', rand: o.rand, lang: 62, br: 5, los: 27 });
    },
    over: (c, e) => {
      dekveren(c, KW, {
        lang: 46,
        br: 12,
        rijen: 6,
        u: [-0.04, 0.62],
        v: [-44, 32],
        kl: () => [o.schub, '#cdb184', 0.2, t => (Math.sin(t * 22) > 0.6 ? hex('#c9a877') : null)]
      });
      for (const P of [
        [
          [306, 272],
          [360, 290],
          [430, 326],
          [500, 376],
          [548, 424]
        ],
        [
          [300, 304],
          [350, 326],
          [420, 364],
          [486, 412]
        ]
      ]) {
        const u = lijn(P, 0, 40);
        for (let i = 2; i < u.length - 4; i += 9) {
          const a = u[i],
            b = u[Math.min(u.length - 1, i + 4)],
            h = Math.atan2(b[1] - a[1], b[0] - a[0]);
          pen(c, a, [a[0] + Math.cos(h) * 60, a[1] + Math.sin(h) * 60], 2, 6.2, {
            links: hex('#f4e6c4'),
            rechts: hex('#ead7ae'),
            rand: hex('#3a2a1c'),
            randr: hex('#3a2a1c'),
            randdik: 0.42,
            punt: 0.2,
            spits: 1.2,
            schaduw: 0.3
          });
        }
      }
    }
  });
  const stippen2 = (c, kl) => {
    const L = [],
      inn = stuk(BORSTK);
    for (let i = 0; i < 2400 && L.length < 62; i++) {
      const x = rr(188, 306),
        y = rr(316, 430);
      if (inn(x, y) && L.every(p => Math.hypot(p[0] - x, p[1] - y) > 13)) L.push([x, y]);
    }
    for (const [x, y] of L) for (let j = 0; j < 4; j++) pluk(c, x + rr(-2, 2), y + rr(-2, 2), 1.4, rr(6, 9), hex(kl), 0.8, 1, 4, 0.4);
  };
  Object.assign(SOORT.kwartel.kleed, {
    m: kwartel({
      kruin: '#6b523a',
      kap: '#4a3626',
      nek: '#94765a',
      wang: '#c9a77c',
      keel: '#e6d2ac',
      halsband: 1,
      anker: '#2f211a',
      oorstreep: '#6d4c30',
      borst: '#cf9f6c',
      rug: '#8b6e4c',
      flank: '#cfa270',
      buik: '#f1e4c8',
      dek: '#a88a62',
      schub: '#6b5136',
      rand: '#6d4426'
    }),
    v: kwartel({
      kruin: '#6f573e',
      kap: '#54402c',
      nek: '#967a5c',
      wang: '#d3b88f',
      keel: '#f3e8cf',
      oorstreep: '#7d6044',
      borst: '#dcbf92',
      rug: '#8c7150',
      flank: '#d6b88a',
      buik: '#f3e8d0',
      dek: '#a98d66',
      schub: '#6d543a',
      rand: '#6f4c30',
      vlekjes: '#4f3826'
    }),
    j: kwartel({
      dons: 1.12,
      kruin: '#77603f',
      kap: '#63503a',
      nek: '#a08660',
      wang: '#dcc49a',
      keel: '#f5ecd6',
      oorstreep: '#917650',
      borst: '#e2caa0',
      rug: '#957b56',
      flank: '#dcc49a',
      buik: '#f5ecd8',
      dek: '#b0966c',
      schub: '#79613f',
      rand: '#80613e',
      vlekjes: '#6b5236',
      mondhoek: '#efcb72'
    })
  });
  /* ---------- gele kwikstaart ---------- */
  const WANGG = [
      [144, 170],
      [156, 150],
      [184, 148],
      [214, 146],
      [244, 160],
      [258, 186],
      [240, 206],
      [212, 196],
      [186, 180],
      [158, 176]
    ],
    BRAUW = [
      [152, 138],
      [172, 124],
      [204, 114],
      [238, 124],
      [256, 142],
      [234, 134],
      [204, 126],
      [180, 134],
      [158, 146]
    ];
  const geel = o => ({
    dons: o.dons || 0.94,
    veld: deelveld({ kruin: o.kap, nek: o.nek, rug: o.rug, stuit: o.stuit, keel: o.keel, borst: o.borst, buik: o.buik, flank: o.flank }),
    vlek: [[BRAUW, o.brauw, 3, 0.96], [WANGG, o.wang, 4, 0.94], ...(o.bef ? [[SIKKEL2, o.bef, 6, 0.7]] : [])],
    onder: o.buik,
    snavel: o.snavel || ['#3a393c', '#19181b'],
    borstel: o.wang,
    oog: { om: '#4a4a4c', iris: '#2a1c18', ring: '#e9e6d8', ringa: 0.6 },
    wingschaduw: 0.42,
    mondhoek: o.mondhoek,
    w: gewoon(o.rug, '#46423c', o.rand, {
      midden: { links: '#4d4940', rechts: '#4d4940', rand: o.rand, kleurT: na(0.66, hex(o.rand), null) },
      groot: { links: '#46423b', rechts: '#46423b', rand: o.rand, randdik: 0.36, kleurT: na(0.8, hex(o.rand), null) },
      tert: { links: '#413d36', rechts: '#413d36', rand: o.rand, randr: o.rand, randdik: 0.3 },
      hand: { rand: '#a9a48e', randdik: 0.14 }
    }),
    staart: { kl: '#292725', buiten: '#f5f3ed', rand: '#4d4a40' }
  });
  const SIKKEL2 = [
    [136, 226],
    [160, 246],
    [194, 246],
    [228, 214],
    [250, 206],
    [246, 232],
    [222, 262],
    [186, 280],
    [152, 272],
    [138, 250]
  ];
  Object.assign(SOORT.gelekwikstaart.kleed, {
    m: geel({
      kap: '#8495a3',
      nek: '#7f8f92',
      wang: '#718291',
      brauw: '#faf7ee',
      rug: '#8a9453',
      stuit: '#97a05a',
      keel: '#f3dc52',
      borst: '#f1cf24',
      buik: '#f4d638',
      flank: '#eac92a',
      rand: '#ece4b6'
    }),
    v: geel({
      kap: '#989a80',
      nek: '#969777',
      wang: '#8d8f79',
      brauw: '#f6efd6',
      rug: '#90926a',
      stuit: '#9b9c6c',
      keel: '#f7f0d4',
      borst: '#f0dc8a',
      buik: '#f3dc68',
      flank: '#eddb8c',
      rand: '#eee6c6'
    }),
    j: geel({
      dons: 1.14,
      kap: '#9b9078',
      nek: '#9a8f76',
      wang: '#83775f',
      brauw: '#f3e8cc',
      rug: '#978c70',
      stuit: '#a09676',
      keel: '#f4ead0',
      borst: '#efe2c2',
      buik: '#f3e7b8',
      flank: '#ebdfc0',
      rand: '#eadfc2',
      bef: '#6a5a44',
      snavel: ['#7a6e62', '#3e3731'],
      mondhoek: '#efcf8a'
    })
  });
  /* ---------- graspieper ---------- */
  const pieper = o => ({
    dons: o.dons || 1,
    veld: deelveld({ kruin: o.kruin, rug: o.rug, keel: o.keel, borst: o.borst, flank: o.flank, buik: o.buik }),
    vlek: [
      [
        [
          [156, 160],
          [186, 152],
          [226, 150],
          [252, 168],
          [246, 194],
          [214, 198],
          [180, 184],
          [156, 174]
        ],
        o.wang,
        6,
        0.7
      ]
    ],
    na: (c, e) => {
      strepen(c, e, {
        vak: [134, 196, 300, 380],
        n: 78,
        kl: o.streep,
        lang: 18,
        a: 0.6,
        dik: 3,
        waar: (x, y) => y > 214 + Math.max(0, x - 180) * 0.6
      });
      strepen(c, e, {
        vak: [190, 380, 420, 480],
        n: o.fn || 26,
        kl: o.streep,
        lang: 26,
        a: 0.5,
        dik: o.fd || 3,
        waar: (x, y) => y < 500 - (420 - x) * 0.14
      });
      strepen(c, e, { vak: [150, 84, 276, 134], n: 80, kl: o.streep, lang: 11, a: 0.5, dik: 2, waar: (x, y) => y < 132 });
      // baardstreep
      for (let i = 0; i < 90; i++) {
        const q = R();
        pluk(c, 160 + q * 54, 188 + q * 34 + rr(-2.4, 2.4), 0.6, rr(6, 10), hex(o.streep), 0.7, 0.8, 3, 0.2);
      }
    },
    over: (c, e) => {
      if (o.schub)
        druppels(c, e, {
          vak: [170, 80, 476, 450],
          n: 260,
          kl: '#ecdcae',
          rand: '#4c4028',
          los: (x, y) => (y < 150 ? 12 : 18),
          maat: (x, y) => (y < 150 ? 5 : 8),
          waar: (x, y) => e.buiten(x, y) && (y < 50 + x * 0.62 || x > 390) && !(x < 262 && y > 122)
        });
      else
        strepen(c, e, {
          vak: [170, 78, 480, 440],
          n: 260,
          kl: o.streep,
          lang: 17,
          a: 0.5,
          dik: 2,
          waar: (x, y) => e.buiten(x, y) && (y < 46 + x * 0.62 || x > 390) && !(x < 262 && y > 122)
        });
    },
    onder: o.buik,
    snavel: ['#6d6052', '#3f362d'],
    ondersnavel: ['#d3b27a', '#a4854f'],
    borstel: o.wang,
    oog: { iris: '#2c1c13', om: '#6b5f46', ring: '#f4ead0', ringa: 0.9 },
    poot: '#d3997c',
    wingschaduw: 0.42,
    mondhoek: o.mondhoek,
    w: gewoon(o.dek, '#4c4334', o.rand, {
      midden: { links: '#4c4332', rechts: '#40382a', rand: o.rand, randdik: 0.4 },
      tert: { links: '#4c4332', rechts: '#40382a', rand: o.rand, randr: o.rand, randdik: 0.32 }
    }),
    staart: { kl: '#443b2f', buiten: '#f5f0e2', rand: '#98895f' }
  });
  Object.assign(SOORT.graspieper.kleed, {
    m: pieper({
      kruin: '#98895f',
      rug: '#96875d',
      keel: '#f4ecd6',
      wang: '#a99a72',
      borst: '#eadbb2',
      flank: '#e6d8b0',
      buik: '#f7f2e4',
      streep: '#3f3424',
      dek: '#8f8058',
      rand: '#dccb9c'
    }),
    j: pieper({
      dons: 1.12,
      kruin: '#a08e60',
      rug: '#9c8a5c',
      keel: '#f6efda',
      wang: '#b7a57a',
      borst: '#efe1ba',
      flank: '#ecdfbb',
      buik: '#f8f3e6',
      streep: '#574832',
      dek: '#93835a',
      rand: '#e9d8aa',
      schub: 1,
      mondhoek: '#efcb72'
    })
  });
  Object.assign(HULP6, { pieper });
  Object.assign(HULP6, { geel, hen21: hen, lans21: lans, poten21: poten2, FA21: FA });
}
