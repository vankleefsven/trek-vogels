// Vierde groep: zanglijster, groenling, heggenmus, ekster en boomkruiper. Zelfde opzet als soorten.js, soorten2.js en soorten3.js.
// hartvormige donkere borstvlekken, punt naar boven, zoals bij lijsters
function harten(c, e, o) {
  const P = [];
  for (let i = 0; i < 9000 && P.length < o.n; i++) {
    const x = rr(o.vak[0], o.vak[2]),
      y = rr(o.vak[1], o.vak[3]);
    if (e.M.in(x, y) < 0.6 || (o.waar && !o.waar(x, y)) || P.some(p => Math.hypot(p[0] - x, (p[1] - y) * 0.8) < o.los(x, y))) continue;
    P.push([x, y]);
  }
  for (const [x, y] of P) {
    const [a, b] = e.richting(x, y),
      h = Math.atan2(b, a),
      g = o.maat(x, y);
    for (let j = 0; j < 9; j++)
      pluk(c, x + rr(-g, g) * 0.2, y + rr(-g, g) * 0.14, h + rr(-0.5, 0.5), g * rr(0.8, 1.15), hex(o.kl), o.a || 0.62, 0.62, 4, 0.34);
  }
}
// licht langs de lengte van de veren, met een donkere rand ernaast: gestreepte rug
const rugstreep = (c, e, o) => {
  strepen(c, e, { n: o.n, kl: o.donker, lang: o.lang, a: o.a || 0.5, dik: 4, vak: o.vak, waar: o.waar });
  if (o.licht) strepen(c, e, { n: o.n * 0.6, kl: o.licht, lang: o.lang * 0.75, a: 0.4, dik: 2, vak: o.vak, waar: o.waar });
};
// platte veldkei
function kei(c, P, kl) {
  const v = lijn(P, 1),
    ys = v.map(p => p[1]),
    xs = v.map(p => p[0]),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys),
    x0 = Math.min(...xs),
    x1 = Math.max(...xs);
  c.save();
  c.shadowColor = 'rgba(40,34,22,.4)';
  c.shadowBlur = 9 * K;
  c.shadowOffsetY = 4 * K;
  const g = c.createLinearGradient(0, y0, 0, Math.min(y1, y0 + 190));
  [
    [0, mix(kl, [255, 250, 236], 0.42)],
    [0.25, kl],
    [0.65, kl.map(q => q * 0.74)],
    [1, kl.map(q => q * 0.5)]
  ].forEach(([p, q]) => g.addColorStop(p, css(q)));
  c.fillStyle = g;
  pad(c, v);
  c.fill();
  c.restore();
  c.save();
  pad(c, v);
  c.clip();
  for (let i = 0; i < 5200; i++) {
    c.fillStyle = css(R() < 0.55 ? kl.map(q => q * 0.42) : [255, 250, 234], rr(0.05, 0.3));
    c.beginPath();
    c.ellipse(rr(x0, x1), rr(y0, y1), rr(0.4, 3), rr(0.4, 1.8), rr(-0.4, 0.4), 0, 7);
    c.fill();
  }
  for (let i = 0; i < 9; i++) {
    const x = rr(x0, x1),
      y = rr(y0 + 30, y1);
    for (let j = 0; j < 5; j++) {
      c.strokeStyle = css(
        kl.map(q => q * 0.4),
        rr(0.1, 0.34)
      );
      c.lineWidth = rr(0.5, 2);
      c.beginPath();
      c.moveTo(x, y + j);
      c.quadraticCurveTo(x + 50, y + rr(-8, 14), x + rr(80, 150), y + rr(-4, 26));
      c.stroke();
    }
  }
  for (const [mx, my, r, n, k] of [
    [120, 640, 74, 700, ['#8b9a52', '#a9b27a', '#74843f']],
    [690, 650, 90, 800, ['#8b9a52', '#a9b27a', '#74843f']],
    [430, 690, 40, 260, ['#c9b25a', '#d8c67c']]
  ])
    for (let i = 0; i < n; i++) {
      const a = rr(0, 6.3),
        q = r * Math.sqrt(R());
      c.fillStyle = css(hex(k[(R() * k.length) | 0]), 0.6);
      c.beginPath();
      c.arc(mx + Math.cos(a) * q * 1.5, my + Math.sin(a) * q * 0.5, rr(0.8, 2.8), 0, 7);
      c.fill();
    }
  c.restore();
}
// huisje van een tuinslak: geel met bruine banden
function slak(c, x, y, r, h, gat) {
  c.save();
  c.translate(x, y);
  c.rotate(h);
  c.scale(r / 30, r / 30);
  c.save();
  c.shadowColor = 'rgba(40,26,10,.45)';
  c.shadowBlur = 6 * K;
  c.shadowOffsetY = 3 * K;
  c.fillStyle = '#d8b456';
  c.beginPath();
  c.arc(0, 0, 30, 0, 7);
  c.moveTo(20, -20);
  c.bezierCurveTo(46, -10, 48, 18, 30, 29);
  c.quadraticCurveTo(10, 34, -4, 30);
  c.fill();
  c.restore();
  c.save();
  c.beginPath();
  c.arc(0, 0, 30, 0, 7);
  c.moveTo(20, -20);
  c.bezierCurveTo(46, -10, 48, 18, 30, 29);
  c.quadraticCurveTo(10, 34, -4, 30);
  c.clip();
  const g = c.createRadialGradient(-8, -12, 2, 0, 0, 44);
  g.addColorStop(0, '#f6e3a0');
  g.addColorStop(0.6, '#dcb757');
  g.addColorStop(1, '#a87f30');
  c.fillStyle = g;
  c.fillRect(-50, -50, 110, 110);
  const spiraal = (f, w, kl) => {
    c.strokeStyle = kl;
    c.lineWidth = w;
    c.lineCap = 'round';
    c.beginPath();
    for (let t = 0; t < 15.2; t += 0.1) {
      const q = 33 * f * Math.exp(-0.17 * t),
        a = 0.75 - t;
      t ? c.lineTo(Math.cos(a) * q, Math.sin(a) * q) : c.moveTo(Math.cos(a) * q, Math.sin(a) * q);
    }
    c.stroke();
  };
  spiraal(0.98, 1.6, 'rgba(96,62,18,.75)');
  spiraal(0.84, 2.6, 'rgba(92,52,20,.82)');
  spiraal(0.72, 1.5, 'rgba(92,52,20,.7)');
  for (let i = 0; i < 46; i++) {
    const a = i / 7.3;
    c.strokeStyle = 'rgba(120,84,30,.22)';
    c.lineWidth = 0.6;
    c.beginPath();
    c.moveTo(Math.cos(a) * 8, Math.sin(a) * 8);
    c.lineTo(Math.cos(a + 0.3) * 44, Math.sin(a + 0.3) * 44);
    c.stroke();
  }
  c.fillStyle = 'rgba(255,252,230,.5)';
  c.beginPath();
  c.ellipse(-11, -15, 8, 4, -0.7, 0, 7);
  c.fill();
  if (gat) {
    c.fillStyle = '#43301a';
    c.beginPath();
    for (const [i, [a, b]] of [
      [2, 4],
      [12, -4],
      [20, 3],
      [30, 2],
      [33, 14],
      [24, 18],
      [21, 28],
      [10, 24],
      [6, 30],
      [-2, 20],
      [4, 13]
    ].entries())
      i ? c.lineTo(a, b) : c.moveTo(a, b);
    c.closePath();
    c.fill();
    c.strokeStyle = '#f3e2ab';
    c.lineWidth = 1.6;
    c.stroke();
  }
  c.restore();
  c.restore();
}
const scherf = (c, x, y, h, l) => {
  c.save();
  c.translate(x, y);
  c.rotate(h);
  c.shadowColor = 'rgba(40,26,10,.4)';
  c.shadowBlur = 3 * K;
  c.shadowOffsetY = 1.5 * K;
  c.fillStyle = '#e2c268';
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(l * 0.5, -l * 0.42);
  c.lineTo(l, -l * 0.1);
  c.quadraticCurveTo(l * 0.6, l * 0.24, 0, 0);
  c.fill();
  c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(92,52,20,.8)';
  c.lineWidth = 1.8;
  c.beginPath();
  c.moveTo(l * 0.12, -l * 0.08);
  c.quadraticCurveTo(l * 0.5, -l * 0.02, l * 0.86, -l * 0.16);
  c.stroke();
  c.restore();
};
// langwerpige rozenbottel
function bottel(c, x, y, h, l) {
  c.save();
  c.translate(x, y);
  c.rotate(h);
  buis(
    c,
    [
      [-26, -2],
      [-12, 1],
      [0, 0]
    ],
    2.4,
    3,
    hex('#7a6a3e')
  );
  const g = c.createLinearGradient(0, -l * 0.36, 0, l * 0.36);
  g.addColorStop(0, '#ef7a4c');
  g.addColorStop(0.45, '#cf3420');
  g.addColorStop(1, '#7c150f');
  c.fillStyle = g;
  c.shadowColor = 'rgba(40,16,8,.35)';
  c.shadowBlur = 5 * K;
  c.shadowOffsetY = 3 * K;
  c.beginPath();
  c.moveTo(0, 0);
  c.bezierCurveTo(l * 0.12, -l * 0.42, l * 0.8, -l * 0.42, l, -l * 0.07);
  c.lineTo(l, l * 0.07);
  c.bezierCurveTo(l * 0.8, l * 0.42, l * 0.12, l * 0.42, 0, 0);
  c.fill();
  c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(255,238,222,.62)';
  c.beginPath();
  c.ellipse(l * 0.42, -l * 0.18, l * 0.18, l * 0.05, -0.08, 0, 7);
  c.fill();
  for (let i = 0; i < 8; i++) pluk(c, l, 0, rr(-0.9, 0.9), 8, hex('#4c3a20'), 0.85, 0.6, 2, 0.2);
  c.restore();
}
// hangend katje van een hazelaar
function katje(c, x, y, l, b) {
  const as = t => [x + b * t * t, y + l * t];
  buis(
    c,
    [
      [x - 2, y - 9],
      [x, y - 3],
      [x, y + 4]
    ],
    2.4,
    2.6,
    hex('#7d6a48')
  );
  for (let t = 0; t < 1; t += 0.012)
    for (const s of [-1, 0, 1]) {
      const [px, py] = as(t),
        w = 7.5 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.1)) ** 0.5;
      pluk(
        c,
        px + s * w * 0.62 + rr(-1, 1),
        py,
        1.57 - s * 0.7 + rr(-0.2, 0.2),
        7,
        hex(['#d9bd52', '#c9a83f', '#e7d27a', '#a98a34'][(R() * 4) | 0]).map(v => v * (s > 0 ? 0.82 : s < 0 ? 1.04 : 1)),
        0.8,
        1.1,
        3,
        0.4
      );
    }
}
Object.assign(SOORT, {
  zanglijster: {
    romp: [
      [122, 152],
      [131, 114],
      [160, 85],
      [202, 74],
      [242, 85],
      [270, 112],
      [292, 150],
      [324, 194],
      [376, 244],
      [424, 310],
      [464, 384],
      [494, 446],
      [500, 474],
      [476, 498],
      [424, 515],
      [358, 522],
      [290, 512],
      [226, 478],
      [172, 420],
      [138, 352],
      [124, 288],
      [120, 230],
      [119, 192]
    ],
    oog: [181, 140, 11],
    boven: [
      [74, 172],
      [92, 157],
      [114, 147],
      [137, 143],
      [145, 153],
      [141, 165],
      [104, 169]
    ],
    beneden: [
      [80, 173.5],
      [104, 170],
      [141, 164],
      [143, 175],
      [122, 180],
      [98, 178.5]
    ],
    mond: [
      [75, 172.8],
      [104, 169.4],
      [147, 162]
    ],
    basis: [139, 143, 182],
    vleugel: [
      [232, 268],
      [508, 520]
    ],
    staart: { van: [466, 474], naar: [668, 664], dik: 1.04 },
    onder: [
      [398, 514],
      [450, 500],
      [488, 495],
      [524, 520],
      [560, 556],
      [516, 548],
      [470, 532]
    ],
    broek: [336, 510],
    poten: [
      [
        [336, 514],
        [322, 600]
      ],
      [
        [290, 502],
        [258, 606]
      ]
    ],
    poot: '#cf9f86',
    pootw: 10,
    zit: c => {
      kei(
        c,
        [
          [-60, 660],
          [40, 620],
          [190, 600],
          [380, 598],
          [560, 612],
          [720, 640],
          [860, 690],
          [860, 860],
          [-60, 860]
        ],
        hex('#a39a88')
      );
      slak(c, 712, 634, 36, -0.12, 1);
      slak(c, 92, 604, 25, 0.5, 0);
      for (const [x, y, h, l] of [
        [560, 634, 0.2, 26],
        [600, 652, 2.6, 22],
        [660, 646, -0.4, 24],
        [520, 612, 1, 16],
        [622, 672, -0.8, 18]
      ])
        scherf(c, x, y, h, l);
    },
    kleed: {}
  },
  groenling: {
    romp: [
      [124, 156],
      [132, 116],
      [164, 84],
      [210, 70],
      [258, 82],
      [292, 114],
      [314, 152],
      [346, 196],
      [398, 250],
      [442, 318],
      [474, 388],
      [494, 444],
      [494, 476],
      [464, 502],
      [404, 520],
      [330, 524],
      [254, 506],
      [192, 460],
      [150, 392],
      [128, 320],
      [119, 254],
      [118, 204]
    ],
    oog: [186, 140, 10.5],
    boven: [
      [74, 178],
      [90, 155],
      [114, 139],
      [142, 133],
      [152, 148],
      [149, 167],
      [112, 174]
    ],
    beneden: [
      [82, 180.5],
      [112, 175],
      [149, 166],
      [152, 184],
      [134, 195],
      [108, 192]
    ],
    mond: [
      [76, 179.4],
      [112, 174.4],
      [154, 163]
    ],
    basis: [147, 134, 193],
    vleugel: [
      [232, 266],
      [504, 516]
    ],
    wdik: 1.48,
    staart: { van: [464, 470], naar: [646, 636], vork: 1, dik: 1.06 },
    onder: [
      [396, 518],
      [450, 502],
      [486, 494],
      [522, 516],
      [558, 552],
      [518, 548],
      [470, 536]
    ],
    broek: [334, 512],
    poten: [
      [
        [334, 517],
        [322, 590]
      ],
      [
        [288, 506],
        [262, 596]
      ]
    ],
    poot: '#cf9c86',
    pootw: 9.5,
    zit: c => {
      tak(
        c,
        [
          [-20, 640],
          [160, 606],
          [330, 602],
          [540, 616],
          [820, 580]
        ],
        34,
        22,
        hex('#7b6b4d'),
        { knoop: [0.26, 0.6] }
      );
      tak(
        c,
        [
          [560, 612],
          [650, 550],
          [734, 500],
          [764, 420]
        ],
        14,
        6,
        hex('#7f7048')
      );
      tak(
        c,
        [
          [110, 614],
          [54, 540],
          [36, 450]
        ],
        12,
        5,
        hex('#7f7048')
      );
      tak(
        c,
        [
          [640, 600],
          [680, 650],
          [700, 720]
        ],
        9,
        5,
        hex('#7f7048')
      );
      for (const [x, y] of [
        [190, 594],
        [452, 602],
        [610, 584],
        [706, 584],
        [84, 578],
        [40, 490]
      ]) {
        const p = [
          [x, y],
          [x + 7, y - 9],
          [x + 17, y - 14]
        ];
        buis(c, p, 7, 0.8, hex('#8d5f45'));
      }
      for (const [p, h, l, b, k] of [
        [[764, 420], -1.4, 58, 20, '#6f8a40'],
        [[758, 446], -0.4, 54, 19, '#7d9849'],
        [[748, 470], -2.5, 52, 18, '#6f8a40'],
        [[36, 450], -1.8, 56, 20, '#6f8a40'],
        [[42, 480], -0.7, 50, 18, '#7d9849'],
        [[700, 720], 1, 50, 18, '#6f8a40'],
        [[60, 546], -2.7, 48, 17, '#7d9849']
      ])
        loof(c, p, h, l, b, hex(k));
      bottel(c, 716, 540, 1.2, 46);
      bottel(c, 664, 566, 1.9, 42);
      bottel(c, 676, 668, 2.2, 44);
      bottel(c, 74, 590, 1.9, 44);
      bottel(c, 736, 610, 1.4, 44);
    },
    kleed: {}
  },
  heggenmus: {
    romp: [
      [136, 156],
      [144, 122],
      [170, 94],
      [210, 83],
      [248, 93],
      [274, 119],
      [294, 156],
      [328, 198],
      [380, 246],
      [426, 310],
      [462, 380],
      [488, 440],
      [494, 468],
      [470, 492],
      [420, 508],
      [356, 515],
      [290, 506],
      [230, 474],
      [184, 420],
      [156, 356],
      [142, 294],
      [137, 240],
      [134, 198]
    ],
    oog: [189, 146, 10],
    boven: [
      [93, 172],
      [110, 162],
      [130, 154],
      [149, 150],
      [155, 159],
      [151, 168],
      [118, 171.5]
    ],
    beneden: [
      [98, 174],
      [118, 172.4],
      [151, 167.4],
      [152, 176],
      [134, 180],
      [112, 178]
    ],
    mond: [
      [94, 173],
      [118, 172],
      [156, 165]
    ],
    basis: [150, 151, 182],
    vleugel: [
      [230, 268],
      [496, 518]
    ],
    wdik: 1.46,
    staart: { van: [458, 468], naar: [656, 648], vork: 1 },
    onder: [
      [392, 508],
      [444, 494],
      [480, 490],
      [516, 512],
      [552, 548],
      [508, 540],
      [462, 526]
    ],
    broek: [330, 504],
    poten: [
      [
        [330, 508],
        [316, 588]
      ],
      [
        [284, 495],
        [256, 594]
      ]
    ],
    poot: '#b5775c',
    pootw: 9,
    zit: c => {
      tak(
        c,
        [
          [-20, 580],
          [150, 600],
          [330, 600],
          [540, 590],
          [820, 618]
        ],
        30,
        22,
        hex('#776758'),
        { knoop: [0.3, 0.66], mos: ['#a9ad8c', '#c3c5a2'], grens: 1.2 }
      );
      tak(
        c,
        [
          [540, 592],
          [630, 540],
          [712, 460],
          [744, 380]
        ],
        13,
        5,
        hex('#776758')
      );
      tak(
        c,
        [
          [640, 604],
          [700, 660],
          [770, 690]
        ],
        11,
        5,
        hex('#776758')
      );
      tak(
        c,
        [
          [100, 596],
          [56, 530],
          [40, 440]
        ],
        11,
        5,
        hex('#776758')
      );
      tak(
        c,
        [
          [210, 604],
          [190, 670],
          [206, 740]
        ],
        9,
        5,
        hex('#776758')
      );
      for (const [p, h, l, b, k] of [
        [[744, 380], -1.3, 70, 26, '#6d8a3e'],
        [[736, 412], -0.2, 74, 27, '#7f9c48'],
        [[720, 446], -2.6, 68, 25, '#6d8a3e'],
        [[690, 484], 0.1, 74, 27, '#6d8a3e'],
        [[650, 524], -2.2, 64, 24, '#7f9c48'],
        [[770, 690], 0.2, 66, 25, '#6d8a3e'],
        [[730, 676], -0.9, 68, 25, '#7f9c48'],
        [[704, 664], 1.6, 64, 24, '#6d8a3e'],
        [[40, 440], -1.7, 70, 26, '#7f9c48'],
        [[44, 474], -0.6, 66, 24, '#6d8a3e'],
        [[50, 510], -2.8, 62, 23, '#6d8a3e'],
        [[206, 740], 1.2, 60, 22, '#7f9c48'],
        [[196, 690], 2.7, 66, 24, '#6d8a3e'],
        [[194, 660], 0.4, 62, 23, '#7f9c48'],
        [[72, 556], 2.4, 60, 22, '#7f9c48']
      ])
        loof(c, p, h, l, b, hex(k));
    },
    kleed: {}
  },
  ekster: {
    romp: [
      [98, 142],
      [107, 106],
      [132, 78],
      [168, 66],
      [204, 73],
      [232, 97],
      [250, 132],
      [276, 172],
      [320, 214],
      [362, 268],
      [394, 330],
      [414, 378],
      [418, 404],
      [396, 424],
      [350, 436],
      [296, 442],
      [240, 434],
      [188, 406],
      [146, 360],
      [118, 306],
      [104, 254],
      [98, 204],
      [96, 172]
    ],
    oog: [152, 128, 9.4],
    boven: [
      [34, 158],
      [50, 138],
      [76, 125],
      [106, 121],
      [117, 133],
      [113, 148],
      [74, 153]
    ],
    beneden: [
      [42, 159],
      [74, 155],
      [113, 147],
      [115, 161],
      [96, 166],
      [64, 165]
    ],
    mond: [
      [35, 159],
      [74, 154.2],
      [122, 143]
    ],
    basis: [112, 121, 164],
    vleugel: [
      [200, 236],
      [438, 462]
    ],
    wdik: 1.4,
    knip: 0.7,
    onder: [
      [330, 434],
      [374, 424],
      [408, 416],
      [438, 440],
      [468, 474],
      [430, 468],
      [386, 452]
    ],
    broek: [278, 432],
    poten: [
      [
        [280, 438],
        [268, 520]
      ],
      [
        [236, 426],
        [208, 526]
      ]
    ],
    poot: '#34323a',
    pootw: 10.5,
    staartf: (c, S, q) => {
      // trapvormige staart: de buitenste pennen het kortst
      const T = S.staart,
        st = q(T.kl),
        G = T.glans.map(q),
        kl = t => {
          const v = klem((t - 0.18) / 0.8) * (G.length - 1),
            i = Math.min(G.length - 2, v | 0);
          return mix(G[i], G[i + 1], v - i);
        },
        L = T.lang || 1,
        van = [388, 392],
        naar = [752, 716],
        as = f => [van[0] + (naar[0] - van[0]) * f * L, van[1] + (naar[1] - van[1]) * f * L];
      for (const [f, dw, b] of [
        [0.52, -17, 11],
        [0.66, -13, 12],
        [0.78, -8, 13],
        [0.89, -2, 14],
        [0.96, 5, 14.5],
        [1, 11, 13]
      ]) {
        const [x, y] = as(f),
          nx = -0.665,
          ny = 0.747;
        pen(c, [van[0] - nx * dw * 0.4, van[1] - ny * dw * 0.4], [x - nx * dw, y - ny * dw], 3, b, {
          links: st,
          rechts: st.map(v => v * 0.8),
          rand: mix(st, G[1], 0.6),
          randdik: 0.14,
          punt: 0.9,
          spits: 2,
          schaduw: 0.42,
          kleurT: (t, s) => mix(st, kl(t), s > 0 ? T.sterk : T.sterk * 0.72)
        });
      }
    },
    zit: c => {
      tak(
        c,
        [
          [-20, 566],
          [140, 540],
          [300, 534],
          [520, 560],
          [820, 530]
        ],
        48,
        34,
        hex('#84735e'),
        { knoop: [0.2, 0.62], mos: ['#c9b25a', '#a9ad8c', '#b9bd9a'], grens: 0.8 }
      );
      tak(
        c,
        [
          [540, 556],
          [640, 480],
          [716, 380],
          [736, 280]
        ],
        15,
        5,
        hex('#84735e')
      );
      tak(
        c,
        [
          [130, 548],
          [84, 630],
          [72, 740]
        ],
        15,
        8,
        hex('#84735e')
      );
      tak(
        c,
        [
          [700, 404],
          [756, 370],
          [790, 320]
        ],
        8,
        4,
        hex('#84735e')
      );
      for (const [x, y, l, b] of [
        [718, 380, 74, 5],
        [734, 300, 82, -6],
        [754, 374, 78, 6],
        [788, 326, 70, 4],
        [664, 456, 66, -5],
        [78, 690, 60, 4],
        [92, 620, 72, 7],
        [676, 446, 74, 4]
      ])
        katje(c, x, y, l, b);
    },
    kleed: {}
  },
  boomkruiper: {
    draai: [72, 400, 380],
    schuif: [-22, 24],
    groot: [1.16, 330, 330],
    romp: [
      [198, 252],
      [207, 222],
      [230, 199],
      [264, 189],
      [304, 193],
      [352, 204],
      [410, 220],
      [468, 246],
      [514, 284],
      [530, 318],
      [508, 344],
      [466, 366],
      [406, 382],
      [342, 382],
      [286, 362],
      [244, 328],
      [215, 290],
      [201, 268]
    ],
    oog: [250, 232, 9.6],
    boven: [
      [112, 294],
      [126, 270],
      [150, 251],
      [180, 239.5],
      [206, 235],
      [212, 242],
      [206, 248],
      [178, 250],
      [150, 262],
      [128, 280]
    ],
    beneden: [
      [114, 295],
      [129, 281.5],
      [150, 264],
      [178, 251.5],
      [206, 248],
      [208, 255],
      [184, 257.5],
      [156, 268],
      [133, 284]
    ],
    mond: [
      [113, 294.4],
      [128.5, 281],
      [150, 263],
      [178, 250.8],
      [214, 246]
    ],
    basis: [203, 234, 259],
    richt: [
      [210, 200, [0.8, -0.55]],
      [260, 186, [1, 0.02]],
      [340, 200, [0.98, 0.2]],
      [440, 230, [0.93, 0.36]],
      [515, 285, [0.85, 0.5]],
      [205, 290, [0.4, 0.9]],
      [240, 350, [0.68, 0.73]],
      [320, 398, [0.97, 0.2]],
      [430, 390, [0.99, -0.12]],
      [500, 355, [0.95, -0.2]],
      [270, 250, [0.95, 0.3]],
      [310, 310, [0.9, 0.42]]
    ],
    vleugel: [
      [322, 264],
      [542, 344]
    ],
    wdik: 1.5,
    rugrand: 46,
    staart: { van: [490, 322], naar: [706, 424], dik: 1.02, vork: 1 },
    ondervorm: [
      [444, 370],
      [490, 350],
      [524, 342],
      [556, 368],
      [574, 392],
      [532, 386],
      [488, 378]
    ],
    onderr: [0.92, 0.4],
    broek: [366, 370],
    poot: '#a8927a',
    zit: c => {
      tak(
        c,
        [
          [-420, 522],
          [60, 516],
          [420, 520],
          [1260, 512]
        ],
        196,
        204,
        hex('#74665a'),
        { mos: ['#8b9a52', '#a9b27a', '#74843f', '#c4c49c'], grens: 0.2, veel: 3 }
      );
      for (let j = 0; j < 120; j++) {
        const x = rr(-420, 1150),
          y = rr(424, 616),
          l = rr(40, 120);
        for (let i = 0; i < 8; i++) groef(c, [x + rr(-8, 8), y + rr(-5, 5)], [x + l / 2, y + rr(-9, 9)], [x + l + rr(-14, 14), y + rr(-6, 6)]);
      }
    },
    voet: (c, kl, V) => {
      const na = V.nagel || 1,
        d = kl.map(v => v * 0.74);
      const voet = (heup, h, k, w) => {
        buis(c, [heup, [(heup[0] + h[0]) / 2 + 8, (heup[1] + h[1]) / 2], h], w * 1.15, w, k);
        for (const [P, r] of [
          [
            [h, [h[0] - 26, h[1] + 4], [h[0] - 54, h[1] + 14]],
            [-0.8, 0.6]
          ],
          [
            [h, [h[0] - 22, h[1] + 14], [h[0] - 44, h[1] + 32]],
            [-0.7, 0.75]
          ],
          [
            [h, [h[0] - 8, h[1] + 20], [h[0] - 20, h[1] + 44]],
            [-0.4, 0.92]
          ],
          [
            [h, [h[0] + 18 * na, h[1] + 8], [h[0] + 34 * na, h[1] + 18]],
            [0.8, 0.6]
          ]
        ])
          graai(c, P, k, w * 0.86, r);
      };
      voet([396, 372], [398, 414], d, 8.4);
      voet([338, 374], [314, 416], kl, 9);
    },
    kleed: {}
  }
});
{
  // ---- zanglijster
  const lv = (a, b, r, o = {}) => ({
    klein: [
      [205, 205, a],
      [250, 185, a],
      [295, 190, a]
    ],
    midden: { links: a, rechts: b, rand: mixh(a, r, 0.4), ...o.midden },
    groot: { links: a, rechts: b, rand: r, randdik: 0.2, ...o.groot },
    arm: { links: b, rechts: mixh(b, '#2a2119', 0.35), rand: mixh(a, r, 0.55), randdik: 0.36 },
    tert: { links: a, rechts: b, rand: mixh(a, r, 0.45), randdik: 0.24 },
    hand: { links: mixh(b, '#2a2119', 0.35), rechts: mixh(b, '#2a2119', 0.5), rand: mixh(a, r, 0.7), randdik: 0.28 },
    duim: { links: b, rand: r }
  });
  const lijster = (rug, borst, buik, vl, o = {}) => ({
    dons: o.dons || 0.98,
    veld: [
      [190, 95, rug, 1.3],
      [240, 110, rug, 1.3],
      [270, 150, rug, 1.3],
      [320, 200, rug, 1.4],
      [375, 260, rug, 1.4],
      [425, 330, rug, 1.4],
      [465, 400, rug, 1.3],
      [490, 455, rug, 1.2],
      [140, 200, mixh(borst, '#fbf4e4', 0.4), 1.2],
      [150, 260, borst, 1.3],
      [200, 250, borst, 1.3],
      [170, 340, borst, 1.2],
      [210, 350, mixh(borst, buik, 0.35), 1.2],
      [220, 420, buik, 1.3],
      [290, 420, mixh(borst, buik, 0.55), 1.1],
      [300, 485, buik, 1.4],
      [400, 505, buik, 1.3]
    ],
    vlek: [
      [
        [
          [126, 176],
          [146, 178],
          [166, 196],
          [176, 232],
          [164, 262],
          [142, 258],
          [128, 224]
        ],
        mixh(borst, '#fdf8ee', 0.75),
        5,
        0.85
      ],
      [
        [
          [184, 162],
          [212, 156],
          [240, 172],
          [250, 200],
          [232, 222],
          [204, 218],
          [186, 196]
        ],
        mixh(rug, borst, 0.6),
        6,
        0.85
      ],
      [
        [
          [162, 130],
          [184, 122],
          [206, 128],
          [208, 146],
          [196, 158],
          [174, 156],
          [160, 146]
        ],
        mixh(borst, '#fdf6e8', 0.35),
        4,
        0.7
      ]
    ],
    na: (c, e) => {
      harten(c, e, {
        vak: [120, 200, 400, 516],
        n: 190,
        kl: vl,
        los: (x, y) => 14 + klem((y - 230) / 260) * 8,
        maat: (x, y) => 9 + klem((y - 200) / 220) * 6,
        a: o.a,
        waar: (x, y) => y > 214 + Math.max(0, x - 180) * 0.7 && y < 498 && !(x < 210 && y < 250 && x > 176)
      });
      strepen(c, e, { vak: [146, 172, 176, 262], n: 24, kl: vl, lang: 12, a: 0.55, dik: 3, waar: (x, y) => Math.abs(x - 150 - (y - 172) * 0.2) < 8 }); // baardstreep
      strepen(c, e, { vak: [186, 158, 252, 224], n: 40, kl: mixh(rug, vl, 0.5), lang: 9, a: 0.42, dik: 2 });
    },
    onder: buik,
    snavel: o.snavel || ['#6d5a44', '#3a2e24'],
    ondersnavel: o.ondersnavel || ['#d9b36c', '#a8834a'],
    onderpunt: '#5c4a38',
    borstel: mixh(rug, borst, 0.35),
    oog: { om: mixh(rug, '#3a2a1c', 0.35), iris: '#33201a', ring: mixh(borst, '#fff8e8', 0.4), ringw: 1.5 },
    wingschaduw: 0.42,
    w: o.w,
    staart: { kl: mixh(rug, '#5d4a36', 0.25), buiten: mixh(rug, '#5d4a36', 0.15), rand: mixh(rug, '#c9b08a', 0.25) },
    over: o.over,
    mondhoek: o.mondhoek
  });
  Object.assign(SOORT.zanglijster.kleed, {
    m: lijster('#8a6c4a', '#ecd3a0', '#fbf6ea', '#33251a', { w: lv('#896b49', '#75593c', '#cfa66c') }),
    j: lijster('#80664a', '#efd7a8', '#faf3e4', '#4a3828', {
      dons: 1.16,
      a: 0.5,
      mondhoek: '#efc95a',
      snavel: ['#7a6850', '#4a3c30'],
      w: lv('#80654a', '#6b533b', '#dcae6c', {
        midden: { rand: '#e0b87c', randdik: 0.4, kleurT: na(0.84, [232, 194, 134], null) },
        groot: { rand: '#d9a964', kleurT: na(0.9, [232, 190, 126], null) }
      }),
      over: (c, e) => stippen(c, e, { vak: [210, 80, 490, 430], n: 74, los: 19, maat: 10, kl: '#e6bf82', waar: e.buiten })
    })
  });
  // ---- groenling
  const gv = (a, d, geel, r, t) => ({
    klein: [
      [205, 205, a],
      [250, 185, a],
      [295, 190, a]
    ],
    midden: { links: a, rechts: mixh(a, d, 0.25), rand: mixh(a, '#dfe0c8', 0.22) },
    groot: { links: mixh(a, d, 0.3), rechts: mixh(a, d, 0.45), rand: r, randdik: 0.36 },
    arm: { links: mixh(a, d, 0.62), rechts: d, rand: r, randdik: 0.42 },
    tert: { links: mixh(a, d, 0.55), rechts: mixh(a, d, 0.7), rand: r, randr: r, randdik: 0.36 },
    hand: i => ({
      links: d,
      rechts: mixh(d, '#141312', 0.3),
      rand: geel,
      randdik: i > 4 ? 0.62 : 0.5,
      kleurT: (q, s) => (q < 0.78 ? (s > 0 || q < 0.4 ? hex(geel) : null) : q > 0.97 ? hex(t) : null)
    }),
    duim: { links: geel, rechts: d, rand: geel, randdik: 0.6 }
  });
  const groen = (rug, kop, borst, flank, buik, wang, o) => ({
    dons: o.dons || 1,
    veld: [
      [190, 95, kop, 1.3],
      [250, 110, kop, 1.3],
      [280, 150, kop, 1.2],
      [320, 196, rug, 1.4],
      [370, 250, rug, 1.4],
      [415, 315, rug, 1.4],
      [448, 380, rug, 1.2],
      [474, 432, o.stuit, 1.4],
      [140, 210, borst, 1.3],
      [200, 230, borst, 1.2],
      [150, 300, borst, 1.4],
      [210, 320, borst, 1.3],
      [180, 390, borst, 1.3],
      [240, 420, flank, 1.3],
      [270, 460, flank, 1.1],
      [330, 490, buik, 1.2],
      [400, 508, buik, 1.3]
    ],
    vlek: [
      [
        [
          [196, 158],
          [226, 146],
          [258, 160],
          [276, 190],
          [270, 226],
          [240, 240],
          [208, 228],
          [192, 194]
        ],
        wang,
        8,
        0.8
      ],
      [
        [
          [136, 148],
          [152, 128],
          [178, 124],
          [184, 138],
          [168, 152],
          [154, 164],
          [142, 166]
        ],
        o.teugel,
        5,
        0.8
      ]
    ],
    na: o.na,
    over: o.over,
    onder: buik,
    snavel: o.snavel || ['#e8cdb8', '#c39c86'],
    punt: '#a37f6e',
    borstel: o.teugel,
    oog: { om: o.om, iris: '#33211a', ring: o.ring },
    wingschaduw: 0.42,
    w: o.w,
    staart: o.staart,
    mondhoek: o.mondhoek
  });
  const gs = (geel, d, r) => ({
    kl: d,
    buiten: geel,
    rand: r,
    buitenT: t => (t > 0.66 ? hex(d) : null),
    kleurT: (t, s) => (s > 0 && t < 0.5 ? mix(hex(d), hex(geel), 0.7) : null)
  });
  Object.assign(SOORT.groenling.kleed, {
    m: groen('#75794a', '#83875a', '#a09c4c', '#a3a05c', '#ece8d2', '#8d8f7c', {
      stuit: '#a9a94c',
      teugel: '#5d6638',
      om: '#59613a',
      ring: '#a9b070',
      w: gv('#87897a', '#383833', '#ecc92e', '#a5a68e', '#b9b5a0'),
      staart: gs('#ecca2e', '#3a3b35', '#8d9272')
    }),
    v: groen('#8b8262', '#8f8a6a', '#aaa47c', '#b0a888', '#eeeadb', '#98917a', {
      stuit: '#a2a45c',
      teugel: '#7b7455',
      om: '#6e6749',
      ring: '#c4bc98',
      w: gv('#8f8770', '#413c33', '#dfc545', '#b0a686', '#cdc5ae'),
      staart: gs('#dcc24a', '#433e35', '#958c70'),
      na: (c, e) => strepen(c, e, { vak: [150, 260, 330, 480], n: 60, kl: '#8b8260', lang: 18, a: 0.2 }),
      over: (c, e) => strepen(c, e, { vak: [270, 150, 460, 400], n: 60, kl: '#6b6246', lang: 18, a: 0.26, waar: e.buiten })
    }),
    j: groen('#8b7a58', '#948463', '#bcae82', '#c0b28a', '#eee7d4', '#9f9070', {
      dons: 1.14,
      stuit: '#a59a5c',
      teugel: '#85774f',
      om: '#6e6145',
      ring: '#cdbf98',
      mondhoek: '#e6c98a',
      snavel: ['#cdb298', '#98806a'],
      w: gv('#8f7f60', '#433b30', '#e0c548', '#c2a878', '#d6c49c'),
      staart: gs('#dcc24a', '#453d32', '#988a6a'),
      na: (c, e) => {
        strepen(c, e, { vak: [130, 210, 350, 500], n: 170, kl: '#6f6140', lang: 19, a: 0.42 });
        strepen(c, e, { vak: [180, 80, 290, 190], n: 80, kl: '#6d5f42', lang: 10, a: 0.4, dik: 2 });
      },
      over: (c, e) => strepen(c, e, { vak: [270, 140, 480, 430], n: 120, kl: '#5b4d34', lang: 20, a: 0.42, waar: e.buiten })
    })
  });
  // ---- heggenmus
  const hv = (a, d, r, l) => ({
    klein: [
      [205, 205, a],
      [250, 185, a],
      [295, 190, a]
    ],
    midden: { links: d, rechts: mixh(d, '#1a130e', 0.3), rand: r, randdik: 0.42, kleurT: na(0.88, hex(l), null) },
    groot: { links: d, rechts: mixh(d, '#1a130e', 0.2), rand: r, randdik: 0.44, kleurT: na(0.92, hex(l), null) },
    arm: { links: mixh(d, r, 0.2), rechts: d, rand: r, randdik: 0.38 },
    tert: { links: d, rechts: mixh(d, r, 0.2), rand: r, randr: r, randdik: 0.36 },
    hand: { links: mixh(d, r, 0.15), rechts: d, rand: mixh(r, '#c9b08a', 0.3), randdik: 0.26 },
    duim: { links: d, rand: r }
  });
  const heg = (grijs, wang, rug, flank, buik, o) => ({
    dons: o.dons || 1,
    veld: [
      [180, 110, mixh(grijs, wang, 0.45), 1.3],
      [225, 98, mixh(grijs, wang, 0.45), 1.3],
      [262, 126, mixh(grijs, wang, 0.4), 1.2],
      [280, 168, grijs, 1.1],
      [320, 205, rug, 1.4],
      [370, 252, rug, 1.4],
      [415, 318, rug, 1.4],
      [450, 384, rug, 1.3],
      [480, 444, mixh(rug, '#8f8468', 0.4), 1.2],
      [148, 200, grijs, 1.3],
      [160, 260, grijs, 1.4],
      [205, 240, grijs, 1.2],
      [170, 330, grijs, 1.3],
      [205, 320, mixh(grijs, flank, 0.35), 1],
      [200, 400, mixh(grijs, buik, 0.5), 1.2],
      [250, 400, flank, 1.2],
      [260, 460, buik, 1.2],
      [310, 470, flank, 1.1],
      [340, 500, buik, 1.2],
      [410, 502, flank, 1.1]
    ],
    vlek: [
      [
        [
          [198, 146],
          [226, 140],
          [254, 156],
          [264, 186],
          [246, 208],
          [216, 202],
          [198, 176]
        ],
        wang,
        6,
        0.85
      ],
      [
        [
          [160, 122],
          [186, 112],
          [218, 110],
          [250, 124],
          [270, 150],
          [254, 148],
          [226, 132],
          [196, 128],
          [170, 134]
        ],
        o.wenk,
        5,
        0.75
      ]
    ],
    na: (c, e) => {
      strepen(c, e, {
        vak: [180, 340, 400, 510],
        n: o.fl || 70,
        kl: o.str,
        lang: 22,
        a: o.fa || 0.36,
        dik: 4,
        waar: (x, y) => y > 330 + (x - 180) * 0.55 && x > 200
      });
      if (o.borst) strepen(c, e, { vak: [140, 200, 260, 420], n: 130, kl: o.str, lang: 15, a: 0.46 });
      strepen(c, e, { vak: [170, 84, 290, 150], n: 90, kl: mixh(wang, '#3a2c22', 0.4), lang: 9, a: 0.4, dik: 2 });
      strepen(c, e, { vak: [200, 144, 262, 206], n: 34, kl: mixh(wang, '#e9dcc4', 0.55), lang: 8, a: 0.42, dik: 2 });
    },
    over: (c, e) => rugstreep(c, e, { vak: [280, 170, 470, 420], n: 76, donker: '#2a1d14', licht: o.licht, lang: 26, a: 0.55, waar: e.buiten }),
    onder: mixh(buik, flank, 0.4),
    snavel: o.snavel || ['#4a413c', '#211c1a'],
    ondersnavel: o.ondersnavel,
    borstel: mixh(grijs, wang, 0.5),
    oog: { om: mixh(wang, '#2a1d14', 0.3), iris: o.iris, ring: mixh(grijs, '#e9e2d4', 0.45) },
    wingschaduw: 0.42,
    w: o.w,
    staart: { kl: '#5b4938', buiten: '#6a5642', rand: '#8f7658' },
    mondhoek: o.mondhoek
  });
  Object.assign(SOORT.heggenmus.kleed, {
    m: heg('#8c8c8b', '#8b7159', '#8c5d38', '#b08a62', '#d9d5cb', {
      wenk: '#959492',
      str: '#5f4228',
      licht: '#c0905c',
      iris: '#7a3520',
      w: hv('#865936', '#3c2b20', '#a8703f', '#e2c69a')
    }),
    j: heg('#b3a183', '#93795a', '#86623f', '#bfa47c', '#e6dcc6', {
      dons: 1.18,
      wenk: '#a08c6c',
      str: '#4b3724',
      fl: 90,
      fa: 0.5,
      borst: 1,
      licht: '#c39c68',
      iris: '#4a3022',
      mondhoek: '#eba08a',
      snavel: ['#6e5a4e', '#3a2e28'],
      ondersnavel: ['#c69a80', '#8a6a58'],
      w: hv('#80603f', '#3f3023', '#b07c4a', '#e6c48e')
    })
  });
  // ---- ekster
  const ev = (z, b1, b2, g) => ({
    klein: [
      [205, 205, z],
      [250, 185, z],
      [295, 190, z]
    ],
    midden: { links: z, rechts: z, rand: mixh(z, b1, 0.6) },
    groot: { links: mixh(z, b1, 0.55), rechts: mixh(z, b1, 0.35), rand: b1, randdik: 0.34 },
    arm: { links: mixh(z, b1, 0.8), rechts: mixh(z, b1, 0.4), rand: b2, randdik: 0.38 },
    tert: { links: mixh(z, b1, 0.7), rechts: mixh(z, b1, 0.5), rand: b2, randr: b2, randdik: 0.26 },
    hand: { links: mixh(z, g, 0.35), rechts: z, rand: mixh(z, g, 0.8), randdik: 0.3 },
    duim: { links: mixh(z, b1, 0.5), rand: b2 }
  });
  const ekst = (z, wit, blauw, o) => ({
    dons: o.dons || 0.9,
    veld: [
      [150, 90, z, 1.4],
      [200, 100, z, 1.4],
      [230, 140, z, 1.4],
      [130, 190, z, 1.4],
      [180, 200, z, 1.4],
      [120, 260, z, 1.4],
      [170, 270, z, 1.4],
      [290, 200, z, 1.3],
      [340, 250, z, 1.3],
      [380, 320, z, 1.3],
      [408, 390, z, 1.3],
      [200, 360, wit, 1.4],
      [240, 400, wit, 1.4],
      [300, 410, wit, 1.4],
      [340, 430, wit, 1.1],
      [396, 418, z, 1.4]
    ],
    vlek: [
      [
        [
          [90, 230],
          [130, 268],
          [180, 284],
          [232, 280],
          [262, 300],
          [330, 420],
          [310, 446],
          [240, 440],
          [186, 408],
          [142, 356],
          [112, 300]
        ],
        wit,
        4
      ],
      [
        [
          [90, 60],
          [220, 60],
          [262, 150],
          [250, 270],
          [226, 286],
          [186, 294],
          [148, 288],
          [118, 262],
          [92, 220]
        ],
        z,
        5
      ],
      [
        [
          [336, 440],
          [366, 418],
          [400, 400],
          [424, 404],
          [412, 432],
          [372, 444]
        ],
        z,
        5
      ]
    ],
    na: (c, e) => {
      strepen(c, e, { vak: [96, 66, 262, 280], n: 170, kl: blauw, lang: 16, a: o.g || 0.13, waar: (x, y) => y < 276 });
    },
    over: (c, e) => {
      veren(
        c,
        [
          [206, 222],
          [232, 196],
          [268, 196],
          [304, 224],
          [336, 266],
          [346, 298],
          [320, 300],
          [280, 278],
          [240, 256],
          [214, 244]
        ],
        (x, y) => hex(wit),
        [0.7, 0.71],
        { lang: 27, aantal: 2600, a: 0.7 }
      );
      strepen(c, e, {
        vak: [220, 190, 340, 300],
        n: 26,
        kl: '#b9b6b4',
        lang: 20,
        a: 0.2,
        dik: 3,
        waar: (x, y) => y < x * 0.98 + 10 && y > x * 0.9 - 30
      });
    },
    onder: z,
    snavel: o.snavel || ['#3a3b42', '#15151a'],
    borstel: z,
    oog: { om: z, iris: o.iris || '#2b1b15', ring: o.ring || '#34363f' },
    wingschaduw: 0.4,
    w: o.w,
    staart: o.staart,
    mondhoek: o.mondhoek
  });
  Object.assign(SOORT.ekster.kleed, {
    m: ekst('#17181d', '#f8f6f0', '#3d4a72', {
      w: ev('#17181d', '#2a4a78', '#48719d', '#2f6b62'),
      staart: { kl: '#17191e', glans: ['#1d4a44', '#2a7a63', '#2f6f7e', '#3f4f94', '#6a3f86'], sterk: 0.78 }
    }),
    j: ekst('#26241f', '#ece7dc', '#4c4e58', {
      dons: 1.1,
      g: 0.08,
      mondhoek: '#e59a92',
      iris: '#7d8a94',
      ring: '#56524e',
      snavel: ['#55524f', '#2a2826'],
      w: ev('#25241f', '#3a5272', '#587592', '#3f5a54'),
      staart: { kl: '#24231f', glans: ['#28403b', '#34594e', '#385560', '#414766', '#4c3f58'], sterk: 0.55, lang: 0.72 }
    })
  });
  // ---- boomkruiper
  const kv = (a, d, l, b) => ({
    laag: 2,
    klein: [
      [205, 205, a],
      [250, 185, a],
      [295, 190, a]
    ],
    midden: { links: d, rechts: mixh(d, a, 0.4), rand: a, kleurT: na(0.76, hex(l), null) },
    groot: { links: d, rechts: mixh(d, a, 0.4), rand: a, kleurT: na(0.8, hex(l), null) },
    arm: {
      links: mixh(d, a, 0.3),
      rechts: d,
      rand: a,
      kleurT: t => ((t += rr(-0.035, 0.035)), t > 0.36 && t < 0.54 ? hex(b) : t > 0.93 ? hex(l) : null)
    },
    tert: { links: d, rechts: mixh(d, a, 0.4), rand: a, randr: a, kleurT: na(0.9, hex(l), null) },
    hand: i => ({
      links: d,
      rechts: mixh(d, '#1a130e', 0.25),
      rand: a,
      randdik: 0.24,
      kleurT: t => ((t += rr(-0.03, 0.03)), t > 0.4 && t < 0.52 ? hex(b) : t > 0.95 ? hex(l) : null)
    }),
    duim: { links: d, rand: a }
  });
  const kruip = (rug, donker, licht, wit, flank, stuit, o) => ({
    vorm: o.vorm,
    dons: o.dons || 0.94,
    veld: [
      [220, 205, rug, 1.3],
      [270, 192, rug, 1.4],
      [340, 208, rug, 1.4],
      [410, 226, rug, 1.4],
      [470, 258, stuit, 1.4],
      [514, 298, stuit, 1.4],
      [206, 290, wit, 1.4],
      [240, 320, wit, 1.4],
      [270, 280, wit, 1.2],
      [260, 360, wit, 1.4],
      [330, 390, mixh(wit, flank, 0.35), 1.3],
      [350, 340, wit, 1.2],
      [410, 390, flank, 1.3],
      [470, 370, flank, 1.3],
      [505, 345, flank, 1.1]
    ],
    vlek: [
      [
        [
          [208, 232],
          [228, 214],
          [262, 207],
          [306, 218],
          [334, 240],
          [304, 238],
          [266, 224],
          [236, 226],
          [216, 238]
        ],
        o.brauw,
        2.5,
        o.wenk || 0.85
      ],
      [
        [
          [205, 240],
          [236, 230],
          [268, 232],
          [304, 246],
          [324, 268],
          [300, 272],
          [270, 258],
          [236, 247],
          [208, 248]
        ],
        mixh(rug, donker, 0.3),
        4,
        0.8
      ]
    ],
    na: (c, e) => {
      strepen(c, e, { vak: [206, 186, 340, 230], n: 60, kl: donker, lang: 11, a: 0.5, dik: 3, waar: (x, y) => y < 206 + (x - 206) * 0.1 });
      strepen(c, e, { vak: [206, 186, 340, 230], n: 60, kl: licht, lang: 9, a: 0.5, dik: 2, waar: (x, y) => y < 206 + (x - 206) * 0.1 });
      strepen(c, e, {
        vak: [230, 234, 330, 290],
        n: 30,
        kl: licht,
        lang: 8,
        a: 0.3,
        dik: 2,
        waar: (x, y) => y > 238 + (x - 230) * 0.2 && y < 252 + (x - 230) * 0.3
      });
    },
    over: (c, e) => {
      strepen(c, e, {
        vak: [280, 180, 500, 330],
        n: 80,
        kl: donker,
        lang: 22,
        a: 0.5,
        dik: 4,
        waar: (x, y) => e.buiten(x, y) && y < 330 && y < 214 + (x - 280) * 0.42
      });
      stippen(c, e, { vak: [280, 184, 480, 310], n: 46, los: 15, maat: 10, kl: licht, waar: (x, y) => e.buiten(x, y) && y < 208 + (x - 280) * 0.42 });
    },
    onder: mixh(flank, wit, 0.2),
    snavel: ['#5b4c40', '#2b221c'],
    ondersnavel: ['#d2b092', '#94755c'],
    onderpunt: '#6b5444',
    borstel: mixh(rug, wit, 0.3),
    oog: { om: mixh(donker, rug, 0.3), iris: '#2c1a12', ring: mixh(wit, rug, 0.3) },
    wingschaduw: 0.42,
    w: o.w,
    staart: { kl: '#7d6547', buiten: '#8a7152', rand: '#9f8562' }
  });
  Object.assign(SOORT.boomkruiper.kleed, {
    m: kruip('#7a6a55', '#33291f', '#d8c9a9', '#efe9dc', '#c4b193', '#93704d', {
      brauw: '#ddd2ba',
      wenk: 0.75,
      w: kv('#83705a', '#3f3227', '#e2d6bc', '#cfae78')
    }),
    // de taigaboomkruiper, zijn dubbelganger: witter, warmer bruin, kortere snavel en langere achternagel
    n: kruip('#8a6844', '#3a281a', '#ecdab2', '#fcfaf5', '#f1eadd', '#b0743f', {
      brauw: '#fbf8f0',
      wenk: 1,
      w: kv('#957148', '#422e1f', '#f4e9cf', '#e2bb78'),
      vorm: {
        nagel: 1.7,
        boven: [
          [131, 283],
          [142, 265],
          [161, 250],
          [184, 240],
          [206, 235],
          [212, 242],
          [206, 248.5],
          [183, 251],
          [161, 260],
          [143, 273]
        ],
        beneden: [
          [133, 284],
          [144, 274.5],
          [161, 261.5],
          [183, 252],
          [206, 248.5],
          [208, 255.5],
          [188, 258],
          [166, 265.5],
          [147, 277]
        ],
        mond: [
          [132, 283.4],
          [143.5, 274],
          [161, 261],
          [183, 251.6],
          [214, 246]
        ]
      }
    })
  });
}
