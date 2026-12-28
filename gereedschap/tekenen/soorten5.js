// Vijfde en zevende groep: houtduif, Turkse tortel, kauw, sijs, zwarte kraai, witte kwikstaart, boerenzwaluw, tjiftjaf, zwartkop en goudhaan. Zelfde opzet als soorten.js t/m soorten4.js.
// een vogel slanker of voller maken zonder de kop te raken: k = dikte dwars op de as van a naar b
const slank = (P, k, a = [200, 150], b = [490, 470]) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]),
    ux = (b[0] - a[0]) / L,
    uy = (b[1] - a[1]) / L;
  return P.map(([x, y]) => {
    const u = (x - a[0]) * ux + (y - a[1]) * uy,
      v = -(x - a[0]) * uy + (y - a[1]) * ux,
      f = 1 - (1 - k) * wis(0.02, 0.4, u / L);
    return [a[0] + u * ux - v * f * uy, a[1] + u * uy + v * f * ux];
  });
};
// vaste ankers voor een zittende vogel: kleur per deel van het lijf
const deelveld = o => [
  [185, 95, o.kruin, 1.3],
  [235, 105, o.kruin, 1.3],
  [275, 155, o.nek || o.kruin, 1.2],
  [322, 200, o.rug, 1.4],
  [375, 255, o.rug, 1.4],
  [422, 325, o.rug, 1.4],
  [456, 392, o.rug, 1.3],
  [480, 448, o.stuit || o.rug, 1.2],
  [145, 200, o.keel || o.borst, 1.3],
  [150, 265, o.borst, 1.4],
  [205, 245, o.borst, 1.2],
  [165, 335, o.borst, 1.3],
  [215, 335, o.borst, 1.2],
  [205, 405, mixh(o.borst, o.buik, 0.4), 1.2],
  [260, 410, o.flank || o.buik, 1.2],
  [270, 465, o.buik, 1.3],
  [335, 495, o.buik, 1.3],
  [405, 505, o.buik, 1.2]
];
// gewone vleugel: a = dekveren, d = slagpennen, r = rand; o past een veergroep aan
const gewoon = (a, d, r, o = {}) => ({
  klein: [
    [205, 205, a],
    [250, 185, a],
    [295, 190, a]
  ],
  midden: { links: a, rechts: mixh(a, d, 0.3), rand: mixh(a, r, 0.5), ...o.midden },
  groot: { links: mixh(a, d, 0.3), rechts: mixh(a, d, 0.5), rand: r, randdik: 0.3, ...o.groot },
  arm: { links: mixh(a, d, 0.6), rechts: d, rand: r, randdik: 0.36, ...o.arm },
  tert: { links: mixh(a, d, 0.5), rechts: mixh(a, d, 0.7), rand: r, randr: r, randdik: 0.3, ...o.tert },
  hand: typeof o.hand === 'function' ? o.hand : { links: d, rechts: mixh(d, '#141210', 0.3), rand: mixh(d, r, 0.6), randdik: 0.24, ...o.hand },
  duim: { links: mixh(a, d, 0.5), rand: r, ...o.duim }
});
const klimop = (c, L) => {
  for (const [x, y, s, h, k] of L) {
    c.save();
    c.translate(x, y);
    c.rotate(h);
    c.scale(s, s);
    const kl = hex(k),
      g = c.createLinearGradient(-20, -20, 20, 26);
    g.addColorStop(0, css(mix(kl, [240, 246, 210], 0.3)));
    g.addColorStop(1, css(kl.map(v => v * 0.7)));
    c.shadowColor = 'rgba(24,30,10,.4)';
    c.shadowBlur = 5 * K;
    c.shadowOffsetY = 3 * K;
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, 34);
    c.quadraticCurveTo(-8, 18, -30, 18);
    c.quadraticCurveTo(-24, 4, -30, -10);
    c.quadraticCurveTo(-14, -10, -10, -18);
    c.quadraticCurveTo(-4, -26, 0, -36);
    c.quadraticCurveTo(4, -26, 10, -18);
    c.quadraticCurveTo(14, -10, 30, -10);
    c.quadraticCurveTo(24, 4, 30, 18);
    c.quadraticCurveTo(8, 18, 0, 34);
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = css(mix(kl, [250, 252, 220], 0.62), 0.8);
    c.lineWidth = 1.2;
    for (const [a, b] of [
      [0, -32],
      [-24, -7],
      [24, -7],
      [-22, 14],
      [22, 14]
    ]) {
      c.beginPath();
      c.moveTo(0, 18);
      c.quadraticCurveTo(a * 0.4, b * 0.2 + 6, a, b);
      c.stroke();
    }
    c.restore();
  }
};
// verweerde balk met nerf en noesten
function balk(c, x0, y0, b, h, kl, staand) {
  c.save();
  c.shadowColor = 'rgba(40,28,14,.4)';
  c.shadowBlur = 7 * K;
  c.shadowOffsetY = 4 * K;
  const g = staand ? c.createLinearGradient(x0, 0, x0 + b, 0) : c.createLinearGradient(0, y0, 0, y0 + h);
  [
    [0, 1.16],
    [0.2, 1.02],
    [0.7, 0.84],
    [1, 0.6]
  ].forEach(([p, f]) => g.addColorStop(p, css(kl.map(v => v * f))));
  c.fillStyle = g;
  c.fillRect(x0, y0, b, h);
  c.restore();
  c.save();
  c.beginPath();
  c.rect(x0, y0, b, h);
  c.clip();
  for (let i = 0; i < (staand ? 260 : 420); i++) {
    c.strokeStyle = css(R() < 0.6 ? kl.map(v => v * 0.45) : mix(kl, [255, 248, 230], 0.5), rr(0.06, 0.32));
    c.lineWidth = rr(0.4, 1.8);
    c.beginPath();
    const l = rr(40, 190);
    if (staand) {
      const x = rr(x0, x0 + b),
        y = rr(y0 - 20, y0 + h);
      c.moveTo(x, y);
      c.quadraticCurveTo(x + rr(-4, 4), y + l / 2, x + rr(-2, 2), y + l);
    } else {
      const x = rr(x0 - 40, x0 + b),
        y = rr(y0, y0 + h);
      c.moveTo(x, y);
      c.quadraticCurveTo(x + l / 2, y + rr(-4, 4), x + l, y + rr(-2, 2));
    }
    c.stroke();
  }
  for (const [x, y] of staand
    ? [[x0 + b * 0.4, y0 + 90]]
    : [
        [x0 + b * 0.16, y0 + h * 0.55],
        [x0 + b * 0.78, y0 + h * 0.4]
      ])
    for (let i = 7; i > 0; i--) {
      c.strokeStyle = css(
        kl.map(v => v * 0.4),
        0.5
      );
      c.lineWidth = 1;
      c.beginPath();
      c.ellipse(x, y, i * 2.6, i * 1.3, 0, 0, 7);
      c.stroke();
    }
  for (let i = 0; i < 420; i++) {
    const x = rr(x0, x0 + b),
      y = y0 + R() ** 2.2 * h;
    if (Math.sin(x * 0.021 + 2) < 0.2) continue;
    c.fillStyle = css(hex(['#a9ad8c', '#c9b25a', '#8f9b78'][(R() * 3) | 0]), 0.55);
    c.beginPath();
    c.arc(x, y, rr(0.8, 3), 0, 7);
    c.fill();
  }
  c.restore();
}
// gemetselde schoorsteen met een rand
function schoorsteen(c) {
  const steen = (x, y, b, h) => {
    const k = hex(['#a4583f', '#b0664a', '#96503b', '#a86048', '#8e4b38'][(R() * 5) | 0]),
      g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, css(mix(k, [255, 236, 214], 0.2)));
    g.addColorStop(1, css(k.map(v => v * 0.78)));
    c.fillStyle = g;
    c.fillRect(x, y, b, h);
    for (let i = 0; i < 46; i++) {
      c.fillStyle = css(R() < 0.5 ? [60, 30, 22] : [240, 210, 186], rr(0.05, 0.26));
      c.beginPath();
      c.arc(rr(x, x + b), rr(y, y + h), rr(0.5, 2.2), 0, 7);
      c.fill();
    }
  };
  c.save();
  c.shadowColor = 'rgba(40,24,14,.45)';
  c.shadowBlur = 10 * K;
  c.fillStyle = '#c9bca6';
  c.fillRect(110, 626, 470, 160);
  c.restore();
  c.save();
  c.beginPath();
  c.rect(110, 626, 470, 160);
  c.clip();
  for (let r = 0; r < 4; r++) for (let i = -1; i < 7; i++) steen(110 + i * 86 + (r % 2) * 43, 662 + r * 34, 80, 28);
  const s = c.createLinearGradient(110, 0, 580, 0);
  s.addColorStop(0, 'rgba(255,240,214,.14)');
  s.addColorStop(0.6, 'rgba(0,0,0,0)');
  s.addColorStop(1, 'rgba(40,20,14,.36)');
  c.fillStyle = s;
  c.fillRect(110, 626, 470, 160);
  c.restore();
  c.save();
  c.shadowColor = 'rgba(40,24,14,.5)';
  c.shadowBlur = 8 * K;
  c.shadowOffsetY = 5 * K;
  const g = c.createLinearGradient(0, 590, 0, 652);
  g.addColorStop(0, '#d8cfbd');
  g.addColorStop(0.3, '#b9ae9a');
  g.addColorStop(1, '#837967');
  c.fillStyle = g;
  c.beginPath();
  c.roundRect(76, 592, 538, 56, 5);
  c.fill();
  c.restore();
  c.save();
  c.beginPath();
  c.rect(76, 592, 538, 56);
  c.clip();
  for (let i = 0; i < 1500; i++) {
    c.fillStyle = css(R() < 0.55 ? [70, 62, 50] : [255, 250, 236], rr(0.05, 0.3));
    c.beginPath();
    c.arc(rr(76, 614), rr(592, 648), rr(0.4, 2.2), 0, 7);
    c.fill();
  }
  for (let i = 0; i < 420; i++) {
    const x = rr(76, 614),
      y = 592 + R() ** 2 * 40;
    if (Math.sin(x * 0.03) < 0.1) continue;
    c.fillStyle = css(hex(['#c9a43c', '#9aa06a', '#d8bf62'][(R() * 3) | 0]), 0.6);
    c.beginPath();
    c.arc(x, y, rr(0.8, 3), 0, 7);
    c.fill();
  }
  c.restore();
}
// elzenprop: klein kegeltje met schubben
const prop = (c, x, y, h, l) => {
  c.save();
  c.translate(x, y);
  c.rotate(h);
  buis(
    c,
    [
      [-16, -3],
      [-8, 0],
      [0, 0]
    ],
    2,
    2.4,
    hex('#6a5844')
  );
  c.shadowColor = 'rgba(30,20,10,.4)';
  c.shadowBlur = 4 * K;
  c.shadowOffsetY = 2 * K;
  c.fillStyle = '#4c3a2a';
  c.beginPath();
  c.ellipse(l / 2, 0, l / 2, l * 0.34, 0, 0, 7);
  c.fill();
  c.shadowColor = 'transparent';
  for (let i = 0; i < 7; i++)
    for (let j = -2; j <= 2; j++) {
      const px = l * (0.1 + i * 0.13),
        py = j * l * 0.13 * Math.sin(Math.PI * (0.16 + i * 0.12));
      c.strokeStyle = css(hex(i % 2 ? '#8b6d4c' : '#a08058'), 0.85);
      c.lineWidth = 1.3;
      c.beginPath();
      c.arc(px, py, l * 0.075, -1.2, 1.2);
      c.stroke();
    }
  c.restore();
};
// sparrentak: twijg met naalden aan alle kanten
const spar = (c, P, w, n = 420, l = 30) => {
  const u = lijn(P, 0, 40),
    m = u.length - 1;
  const zet = (s0, s1, d) => {
    for (let i = 0; i < n; i++) {
      const j = (R() * m) | 0,
        a = u[Math.min(m, j + 1)],
        b = u[Math.max(0, j - 1)],
        h = Math.atan2(a[1] - b[1], a[0] - b[0]),
        s = R() < 0.5 ? -1 : 1,
        q = h + s * rr(s0, s1),
        L = l * rr(0.7, 1.1),
        k = hex(['#4f7043', '#64864f', '#7a9a5c', '#3f5f3a'][(R() * 4) | 0]).map(v => v * d);
      c.strokeStyle = css(k, 0.95);
      c.lineWidth = rr(1.6, 2.7);
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(...u[j]);
      c.quadraticCurveTo(
        u[j][0] + Math.cos(q) * L * 0.6,
        u[j][1] + Math.sin(q) * L * 0.6,
        u[j][0] + Math.cos(q + 0.12 * s) * L,
        u[j][1] + Math.sin(q - 0.12 * s) * L
      );
      c.stroke();
    }
  };
  zet(0.7, 1.4, 0.8);
  tak(c, P, w, w * 0.5, hex('#8a6c4c'));
  zet(0.35, 1.15, 1.02);
};

const HULP5 = {};
const DUIF = [
  [126, 120],
  [132, 88],
  [156, 67],
  [189, 64],
  [214, 80],
  [230, 112],
  [250, 152],
  [294, 192],
  [352, 234],
  [406, 292],
  [448, 358],
  [478, 422],
  [488, 460],
  [464, 490],
  [412, 510],
  [344, 516],
  [270, 502],
  [204, 464],
  [154, 404],
  [126, 332],
  [116, 262],
  [118, 202],
  [126, 158]
];
const duif = o => ({
  oog: [170, 106, 8.8],
  boven: [
    [82, 139],
    [88, 126],
    [104, 120],
    [116, 113],
    [131, 112],
    [138, 120],
    [133, 130],
    [104, 131.5],
    [92, 133]
  ],
  beneden: [
    [89, 137],
    [104, 133],
    [133, 129],
    [134, 138],
    [118, 141],
    [100, 140.5]
  ],
  mond: [
    [88, 135.5],
    [104, 132.4],
    [140, 128]
  ],
  basis: [132, 113, 144],
  vleugel: [
    [222, 262],
    [520, 524]
  ],
  wdik: 1.5,
  staart: { van: [458, 462], naar: [682, 678], dik: 1.16 },
  onder: [
    [398, 508],
    [450, 494],
    [488, 492],
    [530, 524],
    [566, 562],
    [520, 552],
    [468, 530]
  ],
  broek: [330, 512],
  poten: [
    [
      [336, 512],
      [326, 588]
    ],
    [
      [290, 502],
      [266, 592]
    ]
  ],
  poot: '#c9596a',
  pootw: 11,
  ...o
});
const klein = SOORT.heggenmus,
  klein0 = {
    oog: klein.oog,
    basis: [150, 151, 178],
    vleugel: klein.vleugel,
    wdik: 1.46,
    onder: klein.onder,
    broek: klein.broek,
    poten: klein.poten,
    pootw: 7.6
  };
const FIJN = {
  boven: [
    [101, 169],
    [115, 162],
    [133, 156.6],
    [149, 153],
    [155, 159],
    [151, 166],
    [120, 169]
  ],
  beneden: [
    [105, 170.8],
    [120, 169.8],
    [151, 165.4],
    [152, 171],
    [136, 174.4],
    [116, 173.4]
  ],
  mond: [
    [101, 170.8],
    [120, 170],
    [156, 163]
  ]
};

Object.assign(SOORT, {
  houtduif: {
    romp: DUIF,
    ...duif({}),
    zit: c => {
      tak(
        c,
        [
          [-20, 626],
          [150, 606],
          [330, 606],
          [540, 596],
          [820, 560]
        ],
        58,
        44,
        hex('#7d6e5c'),
        { knoop: [0.3, 0.7], mos: ['#8b9a52', '#a9ad8c', '#c3c5a2'], grens: 0.7 }
      );
      tak(
        c,
        [
          [600, 590],
          [670, 500],
          [700, 400],
          [690, 320]
        ],
        18,
        7,
        hex('#7d6e5c')
      );
      buis(
        c,
        [
          [-10, 660],
          [80, 600],
          [160, 640],
          [230, 610]
        ],
        4,
        3,
        hex('#6d5a40')
      );
      buis(
        c,
        [
          [700, 400],
          [728, 350],
          [716, 280]
        ],
        4,
        2.6,
        hex('#6d5a40')
      );
      buis(
        c,
        [
          [640, 600],
          [700, 640],
          [760, 700]
        ],
        4,
        3,
        hex('#6d5a40')
      );
      klimop(c, [
        [40, 640, 1.05, 0.3, '#4c7040'],
        [104, 590, 0.9, -0.5, '#5d8349'],
        [150, 652, 0.95, 0.7, '#547a45'],
        [214, 632, 0.7, -0.2, '#6b9053'],
        [704, 336, 0.95, 0.4, '#547a45'],
        [728, 392, 0.85, -0.6, '#4c7040'],
        [676, 440, 0.8, 0.9, '#5d8349'],
        [716, 282, 0.7, 0, '#6b9053'],
        [690, 640, 0.95, -0.3, '#4c7040'],
        [748, 690, 1, 0.5, '#5d8349'],
        [760, 606, 0.8, 0.1, '#6b9053']
      ]);
    },
    kleed: {}
  },
  turksetortel: {
    romp: slank(DUIF, 0.9),
    ...duif({
      poot: '#a8434f',
      pootw: 9.5,
      vleugel: [
        [224, 258],
        [516, 516]
      ],
      wdik: 1.42,
      staart: { van: [456, 460], naar: [706, 700], dik: 1 }
    }),
    zit: c => {
      balk(c, 618, 560, 78, 230, hex('#9a8a74'), 1);
      balk(c, -20, 586, 850, 62, hex('#a3937c'));
      c.fillStyle = '#5b5148';
      for (const [x, y] of [
        [640, 606],
        [674, 628]
      ]) {
        c.beginPath();
        c.arc(x, y, 4.6, 0, 7);
        c.fill();
      }
      tak(
        c,
        [
          [-10, 760],
          [50, 690],
          [70, 600],
          [46, 500]
        ],
        9,
        4,
        hex('#7c6a50')
      );
      for (const [p, h] of [
        [[46, 500], -1.7],
        [[52, 540], -0.5],
        [[62, 570], -2.7],
        [[72, 630], -0.3],
        [[62, 660], -2.9],
        [[40, 700], -0.2]
      ])
        loof(c, p, h, 54, 21, hex(R() < 0.5 ? '#6f8f45' : '#86a354'));
    },
    kleed: {}
  },
  kauw: {
    romp: [
      [106, 150],
      [113, 112],
      [138, 84],
      [174, 74],
      [211, 82],
      [238, 106],
      [258, 142],
      [290, 184],
      [338, 228],
      [386, 284],
      [426, 348],
      [454, 406],
      [464, 442],
      [442, 468],
      [394, 484],
      [332, 490],
      [264, 478],
      [206, 442],
      [160, 386],
      [131, 322],
      [115, 262],
      [108, 212],
      [105, 178]
    ],
    oog: [160, 132, 10],
    boven: [
      [66, 165],
      [76, 149],
      [96, 139],
      [116, 136],
      [125, 145],
      [121, 156],
      [94, 162]
    ],
    beneden: [
      [73, 167],
      [94, 163.4],
      [121, 155],
      [123, 166],
      [104, 171.5],
      [86, 171.5]
    ],
    mond: [
      [67, 166],
      [94, 162.7],
      [130, 152]
    ],
    basis: [119, 136, 169],
    vleugel: [
      [214, 250],
      [494, 512]
    ],
    wdik: 1.46,
    staart: { van: [438, 446], naar: [632, 646], dik: 1.08 },
    onder: [
      [376, 482],
      [424, 468],
      [460, 464],
      [498, 492],
      [530, 524],
      [488, 516],
      [440, 500]
    ],
    broek: [312, 480],
    poten: [
      [
        [318, 484],
        [306, 590]
      ],
      [
        [268, 470],
        [240, 592]
      ]
    ],
    poot: '#33313a',
    pootw: 10.5,
    zit: schoorsteen,
    kleed: {}
  },
  sijs: {
    romp: slank(klein.romp, 0.97),
    ...klein0,
    boven: [
      [96, 172],
      [112, 158],
      [133, 149],
      [151, 146],
      [158, 156],
      [153, 166],
      [120, 171]
    ],
    beneden: [
      [101, 174],
      [120, 172],
      [153, 165.6],
      [154, 176],
      [136, 181],
      [114, 178.6]
    ],
    mond: [
      [97, 173],
      [120, 171.6],
      [159, 163]
    ],
    basis: [150, 147, 182],
    staart: { van: [458, 468], naar: [628, 622], vork: 1 },
    poot: '#6d5046',
    zit: c => {
      tak(
        c,
        [
          [-20, 640],
          [160, 604],
          [330, 598],
          [540, 606],
          [820, 560]
        ],
        26,
        18,
        hex('#6f6055'),
        { knoop: [0.3, 0.64], mos: ['#a9ad8c', '#c3c5a2'], grens: 0.9 }
      );
      tak(
        c,
        [
          [560, 602],
          [640, 530],
          [690, 440],
          [700, 330]
        ],
        12,
        5,
        hex('#6f6055')
      );
      tak(
        c,
        [
          [90, 616],
          [60, 540],
          [30, 470]
        ],
        9,
        4,
        hex('#6f6055')
      );
      tak(
        c,
        [
          [640, 590],
          [700, 650],
          [720, 720]
        ],
        9,
        4,
        hex('#6f6055')
      );
      for (const [x, y, h, l] of [
        [694, 400, 0.4, 34],
        [676, 470, 2.6, 34],
        [700, 340, -0.9, 32],
        [652, 520, 0.3, 36],
        [40, 500, 2.8, 32],
        [60, 546, 0.2, 34],
        [716, 690, 0.4, 36],
        [690, 640, 2.4, 32],
        [716, 730, 1.8, 32]
      ])
        prop(c, x, y, h, l);
      for (const [x, y, l, b] of [
        [704, 330, 84, 6],
        [690, 440, 78, -6],
        [30, 474, 80, 5],
        [724, 560, 78, 6],
        [744, 580, 70, 5],
        [84, 616, 76, -4]
      ])
        katje(c, x, y, l, b);
    },
    kleed: {}
  },
  zwartekraai: {
    romp: [
      [112, 142],
      [121, 109],
      [147, 84],
      [184, 74],
      [220, 82],
      [248, 106],
      [272, 144],
      [306, 188],
      [356, 234],
      [404, 292],
      [442, 356],
      [470, 418],
      [480, 452],
      [458, 478],
      [408, 494],
      [342, 500],
      [272, 488],
      [212, 452],
      [164, 394],
      [134, 328],
      [118, 266],
      [112, 214],
      [110, 176]
    ],
    oog: [172, 128, 9.4],
    boven: [
      [42, 172],
      [52, 152],
      [74, 135],
      [100, 123],
      [120, 121],
      [131, 133],
      [127, 148],
      [88, 160],
      [58, 165]
    ],
    beneden: [
      [52, 171],
      [88, 161.6],
      [127, 147],
      [130, 163],
      [108, 170],
      [76, 173.6]
    ],
    mond: [
      [50, 169.6],
      [88, 160.8],
      [138, 143]
    ],
    basis: [125, 120, 170],
    vleugel: [
      [218, 254],
      [530, 540]
    ],
    wdik: 1.42,
    staart: { van: [454, 456], naar: [680, 688], dik: 1.18 },
    onder: [
      [392, 490],
      [440, 476],
      [474, 474],
      [516, 504],
      [552, 542],
      [506, 530],
      [456, 510]
    ],
    broek: [326, 490],
    poten: [
      [
        [330, 494],
        [318, 586]
      ],
      [
        [280, 482],
        [252, 592]
      ]
    ],
    poot: '#2c2b32',
    pootw: 12,
    zit: c => {
      tak(
        c,
        [
          [-20, 600],
          [150, 610],
          [320, 608],
          [530, 618],
          [820, 580]
        ],
        54,
        40,
        hex('#85786a'),
        { knoop: [0.26, 0.6, 0.8], mos: ['#c9b25a', '#a9ad8c', '#d8c67c'], grens: 0.4, veel: 1.4 }
      );
      tak(
        c,
        [
          [600, 606],
          [680, 540],
          [740, 430],
          [750, 320]
        ],
        20,
        8,
        hex('#85786a'),
        { mos: ['#c9b25a', '#a9ad8c'], grens: 0.6 }
      );
      tak(
        c,
        [
          [704, 500],
          [660, 420],
          [664, 350]
        ],
        11,
        5,
        hex('#85786a')
      );
      tak(
        c,
        [
          [70, 610],
          [44, 690],
          [60, 780]
        ],
        18,
        12,
        hex('#85786a'),
        { mos: ['#c9b25a'], grens: 0.6 }
      );
      tak(
        c,
        [
          [60, 596],
          [30, 520],
          [44, 440]
        ],
        11,
        5,
        hex('#85786a')
      );
      tak(
        c,
        [
          [745, 400],
          [790, 350],
          [800, 290]
        ],
        8,
        4,
        hex('#85786a')
      );
    },
    kleed: {}
  },
  wittekwikstaart: {
    romp: slank(klein.romp, 0.86),
    ...klein0,
    ...FIJN,
    wdik: 1.3,
    vleugel: [
      [230, 262],
      [494, 500]
    ],
    staart: { van: [452, 456], naar: [742, 736], dik: 0.78 },
    poten: [
      [
        [322, 494],
        [306, 604]
      ],
      [
        [280, 482],
        [244, 608]
      ]
    ],
    broek: [320, 492],
    poot: '#2f2c2e',
    pootw: 7.4,
    zit: c =>
      kei(
        c,
        [
          [-60, 640],
          [60, 610],
          [220, 600],
          [380, 604],
          [520, 640],
          [600, 690],
          [640, 800],
          [-60, 800]
        ],
        hex('#a39a8c')
      ),
    kleed: {}
  },
  boerenzwaluw: {
    romp: slank(
      [
        [140, 152],
        [147, 118],
        [172, 92],
        [211, 81],
        [249, 91],
        [276, 118],
        [296, 156],
        [330, 198],
        [380, 246],
        [426, 308],
        [464, 378],
        [492, 440],
        [500, 472],
        [474, 488],
        [420, 500],
        [352, 506],
        [288, 498],
        [230, 466],
        [184, 412],
        [156, 350],
        [142, 290],
        [138, 238],
        [137, 196]
      ],
      0.82
    ),
    oog: [190, 142, 9.6],
    boven: [
      [116, 165],
      [125, 157.5],
      [139, 153],
      [153, 151.5],
      [160, 157],
      [156, 163.4],
      [132, 165.6]
    ],
    beneden: [
      [118, 166.6],
      [132, 166.6],
      [156, 162.4],
      [157, 168.6],
      [141, 172],
      [125, 170.4]
    ],
    mond: [
      [116.6, 165.6],
      [132, 166],
      [170, 161]
    ],
    basis: [153, 151, 175],
    vleugel: [
      [232, 250],
      [598, 594]
    ],
    wdik: 1.12,
    knip: 0.42,
    onder: 0,
    broek: [318, 488],
    poten: [
      [
        [322, 490],
        [314, 560]
      ],
      [
        [288, 482],
        [266, 562]
      ]
    ],
    poot: '#4a3a38',
    pootw: 6.4,
    staartf: (c, S, q) => {
      const T = S.staart,
        k = q(T.kl);
      const [lx, ly] = T.punt;
      for (const [e, b, bo, v] of [
        [[640, 640], 11, 2, 0],
        [[624, 656], 11, 4, 0],
        [[lx, ly], 10, 14, 1],
        [[lx - 40 * T.r, ly + 34 * T.r], 10, 24, 1]
      ])
        pen(c, [454, 462], e, bo, b, {
          links: k,
          rechts: k.map(x => x * 0.8),
          rand: k.map(x => x * 1.2 + 6),
          randdik: 0.14,
          punt: v ? 0.42 : 0.86,
          spits: v ? 0.55 : 2,
          schaduw: 0.36,
          kleurT: (t, s) => (t > T.vlek[0] && t < T.vlek[1] && s < 0 ? [244, 240, 230] : null)
        });
    },
    zit: c => {
      for (const [dy, k, w] of [[0, '#6b6a66', 11]]) {
        const P = [
          [-20, 556 + dy],
          [200, 570 + dy],
          [420, 576 + dy],
          [620, 572 + dy],
          [820, 556 + dy]
        ];
        tak(c, P, w, w, hex(k));
        const u = lijn(P, 0, 30);
        for (let i = 2; i < u.length - 2; i += 3) {
          c.strokeStyle = 'rgba(30,28,26,.5)';
          c.lineWidth = 1.6;
          c.beginPath();
          c.moveTo(u[i][0] - 5, u[i][1] - 5);
          c.lineTo(u[i][0] + 5, u[i][1] + 5);
          c.stroke();
        }
      }
    },
    kleed: {}
  },
  tjiftjaf: {
    romp: slank(klein.romp, 0.92),
    ...klein0,
    ...FIJN,
    wdik: 1.34,
    vleugel: [
      [230, 264],
      [486, 500]
    ],
    staart: { van: [454, 462], naar: [650, 644], dik: 0.92 },
    poot: '#3c3230',
    pootw: 6.6,
    zit: c => {
      tak(
        c,
        [
          [-20, 622],
          [150, 604],
          [330, 598],
          [540, 580],
          [820, 520]
        ],
        24,
        16,
        hex('#8a7a4c'),
        { knoop: [0.3, 0.6] }
      );
      tak(
        c,
        [
          [540, 580],
          [640, 610],
          [740, 690]
        ],
        10,
        5,
        hex('#8a7a4c')
      );
      tak(
        c,
        [
          [600, 566],
          [660, 470],
          [690, 350]
        ],
        10,
        5,
        hex('#8a7a4c')
      );
      tak(
        c,
        [
          [110, 608],
          [64, 540],
          [44, 440]
        ],
        9,
        4,
        hex('#8a7a4c')
      );
      for (const [p, h, l] of [
        [[690, 350], -1.4, 74],
        [[684, 390], -0.3, 70],
        [[676, 424], -2.5, 66],
        [[660, 470], -0.2, 74],
        [[640, 506], -2.7, 60],
        [[44, 440], -1.6, 72],
        [[52, 490], -2.6, 58],
        [[60, 530], -0.5, 64],
        [[740, 690], 0.6, 70],
        [[700, 650], -0.3, 66],
        [[660, 622], 1.6, 62],
        [[760, 540], -1.2, 60],
        [[84, 574], -2.9, 58]
      ])
        loof(c, p, h, l, 13, hex(R() < 0.5 ? '#8fae52' : '#a3bd62'));
    },
    kleed: {}
  },
  zwartkop: {
    romp: slank(klein.romp, 0.95),
    ...klein0,
    ...FIJN,
    boven: [
      [96, 170],
      [112, 160],
      [131, 152],
      [149, 148],
      [156, 157],
      [151, 166],
      [118, 170]
    ],
    beneden: [
      [100, 172],
      [118, 171],
      [151, 165.4],
      [152, 175],
      [134, 179],
      [113, 177]
    ],
    mond: [
      [97, 171],
      [118, 170.6],
      [157, 163]
    ],
    staart: { van: [456, 464], naar: [652, 646] },
    poot: '#6a6a70',
    pootw: 8,
    zit: c => {
      tak(
        c,
        [
          [-20, 590],
          [150, 602],
          [330, 600],
          [540, 596],
          [820, 630]
        ],
        24,
        17,
        hex('#7c4f48'),
        { knoop: [0.3, 0.66] }
      );
      tak(
        c,
        [
          [560, 598],
          [650, 540],
          [710, 440],
          [720, 340]
        ],
        12,
        5,
        hex('#7c4f48')
      );
      tak(
        c,
        [
          [120, 600],
          [70, 520],
          [50, 420]
        ],
        10,
        5,
        hex('#7c4f48')
      );
      tak(
        c,
        [
          [600, 604],
          [660, 670],
          [690, 750]
        ],
        10,
        5,
        hex('#7c4f48')
      );
      for (const [x, y] of [
        [90, 582],
        [420, 588],
        [500, 586],
        [690, 490],
        [60, 470]
      ])
        buis(
          c,
          [
            [x, y],
            [x + 5, y - 8],
            [x + 14, y - 12]
          ],
          6,
          0.8,
          hex('#99594d')
        );
      for (const [p, h, l, b, k] of [
        [[720, 340], -1.3, 74, 30, '#5f8241'],
        [[716, 390], -0.2, 78, 32, '#6f9049'],
        [[704, 440], -2.6, 70, 29, '#5f8241'],
        [[670, 520], 0, 80, 33, '#5f8241'],
        [[50, 420], -1.7, 72, 30, '#6f9049'],
        [[56, 470], -2.8, 62, 26, '#5f8241'],
        [[76, 530], -0.5, 68, 28, '#6f9049'],
        [[640, 646], 2.7, 70, 29, '#5f8241']
      ])
        loof(c, p, h, l, b, hex(k));
      const braam = (x, y, r, k) => {
        for (const [a, b] of [
          [0, -0.9],
          [-0.8, -0.4],
          [0.8, -0.4],
          [-0.9, 0.4],
          [0.9, 0.4],
          [0, 0],
          [-0.45, 0.95],
          [0.45, 0.95],
          [0, 1.4]
        ])
          bes(c, x + a * r, y + b * r, r * 0.56, k);
      };
      for (const [x, y, k] of [
        [684, 700, '#2b2230'],
        [716, 664, '#2b2230'],
        [652, 736, '#9a2f38'],
        [738, 716, '#2b2230'],
        [736, 520, '#2b2230'],
        [768, 548, '#9a2f38']
      ])
        braam(x, y, 15, hex(k));
    },
    kleed: {}
  },
  goudhaan: {
    romp: slank(
      [
        [134, 160],
        [141, 122],
        [168, 92],
        [210, 80],
        [251, 90],
        [280, 118],
        [302, 156],
        [338, 196],
        [390, 246],
        [436, 312],
        [468, 380],
        [488, 436],
        [490, 466],
        [464, 492],
        [412, 510],
        [346, 517],
        [280, 507],
        [220, 474],
        [174, 420],
        [146, 356],
        [134, 294],
        [130, 240],
        [130, 198]
      ],
      1.02
    ),
    ...klein0,
    oog: [192, 146, 12.4],
    boven: [
      [113, 169],
      [123, 163],
      [137, 159],
      [150, 156.5],
      [155, 161],
      [152, 166.6],
      [129, 168.8]
    ],
    beneden: [
      [116, 170.4],
      [129, 169.6],
      [152, 166],
      [153, 171],
      [139, 174],
      [125, 172.8]
    ],
    mond: [
      [113.6, 169.6],
      [129, 169.2],
      [157, 164]
    ],
    basis: [150, 154, 177],
    wdik: 1.5,
    staart: { van: [456, 466], naar: [610, 610], vork: 1, dik: 0.94 },
    poot: '#7a5a48',
    pootw: 7.4,
    zit: c => {
      spar(
        c,
        [
          [820, 470],
          [730, 420],
          [640, 330]
        ],
        9,
        260,
        30
      );
      spar(
        c,
        [
          [-20, 520],
          [40, 470],
          [70, 380]
        ],
        9,
        240,
        30
      );
      spar(
        c,
        [
          [620, 610],
          [690, 670],
          [770, 700]
        ],
        9,
        260,
        30
      );
      spar(
        c,
        [
          [100, 616],
          [60, 680],
          [0, 730]
        ],
        9,
        220,
        30
      );
      tak(
        c,
        [
          [-20, 620],
          [150, 606],
          [330, 600],
          [540, 602],
          [820, 580]
        ],
        22,
        15,
        hex('#8a6c4c'),
        { knoop: [0.3, 0.66], mos: ['#a9ad8c'], grens: 1 }
      );
      spar(
        c,
        [
          [520, 602],
          [640, 596],
          [820, 582]
        ],
        10,
        330,
        30
      );
      spar(
        c,
        [
          [-20, 620],
          [70, 612],
          [150, 606]
        ],
        10,
        200,
        28
      );
    },
    kleed: {}
  }
});
{
  const lk = (P, k, z, a) => [P, k, z, a];
  // ---- duiven
  const pig = (g, kop, borst, buik, o) => ({
    dons: 0.86,
    veld: deelveld({ kruin: kop, nek: kop, rug: g, stuit: o.stuit || g, keel: mixh(kop, borst, 0.25), borst, buik, flank: mixh(borst, buik, 0.4) }),
    vlek: [
      ...(o.glans
        ? [
            lk(
              [
                [206, 130],
                [236, 128],
                [262, 170],
                [282, 214],
                [252, 238],
                [222, 214],
                [206, 172]
              ],
              (x, y) => mix(hex(o.glans[0]), hex(o.glans[1]), klem((x - 206) / 56)),
              9,
              0.62
            )
          ]
        : [])
    ],
    na: o.na,
    over: o.over,
    onder: o.onder || buik,
    snavel: o.snavel,
    punt: o.punt,
    basiskl: null,
    borstel: mixh(kop, '#ffffff', 0.1),
    oog: { om: o.om || mixh(kop, '#333333', 0.35), iris: o.iris, ring: o.ring, ringw: 1.6 },
    wingschaduw: 0.4,
    w: o.w,
    staart: o.staart
  });
  const halsvlek =
    (P, k, r, n = 1500) =>
    (c, e) =>
      veren(c, P, k, r, { lang: 15, aantal: n, a: 0.75 });
  const vleugelwit = c =>
    veren(
      c,
      [
        [222, 300],
        [234, 294],
        [262, 328],
        [300, 376],
        [340, 416],
        [368, 440],
        [360, 449],
        [324, 424],
        [278, 384],
        [242, 338]
      ],
      '#f8f5ee',
      [0.7, 0.71],
      { lang: 24, aantal: 1100, a: 0.75 }
    );
  Object.assign(SOORT.houtduif.kleed, {
    m: pig('#8b929b', '#858e9b', '#c2a0a4', '#d3ccca', {
      glans: ['#6f9f86', '#9a7b9e'],
      stuit: '#9ba3ac',
      snavel: ['#eac57e', '#d08a5e'],
      punt: '#ecd79c',
      iris: '#e8dfa0',
      ring: '#c98f86',
      w: gewoon('#8a8f97', '#3f4147', '#a2a6ac', { hand: { rand: '#d9d7d0', randdik: 0.16 } }),
      staart: { kl: '#7d838c', rand: '#959ba3', kleurT: t => (t > 0.76 ? hex('#33343a') : null) },
      over: (c, e) => {
        halsvlek(
          [
            [228, 158],
            [246, 156],
            [264, 180],
            [270, 208],
            [254, 218],
            [238, 200],
            [228, 180]
          ],
          '#fbfaf5',
          [0.55, 0.83]
        )(c, e);
        vleugelwit(c);
      }
    }),
    j: pig('#94979c', '#92969d', '#c0aaa5', '#d6d0cc', {
      stuit: '#a0a5ab',
      snavel: ['#b7a596', '#8d7d74'],
      punt: '#a29488',
      iris: '#8d8f86',
      ring: '#a8a09a',
      w: gewoon('#91949a', '#46474c', '#b0b1b2', { midden: { rand: '#b9b3aa', randdik: 0.3 }, hand: { rand: '#d9d7d0', randdik: 0.16 } }),
      staart: { kl: '#82868d', rand: '#999da3', kleurT: t => (t > 0.76 ? hex('#3a3a3f') : null) },
      over: c => vleugelwit(c)
    })
  });
  const band = sterk => c => {
    if (sterk > 0.5)
      veren(
        c,
        [
          [204, 176],
          [226, 170],
          [250, 158],
          [262, 148],
          [270, 164],
          [256, 180],
          [232, 192],
          [206, 196]
        ],
        '#f6f2ea',
        [0.5, 0.86],
        { lang: 11, aantal: 700, a: 0.55 }
      );
    veren(
      c,
      [
        [205, 181],
        [228, 175],
        [252, 163],
        [263, 154],
        [268, 163],
        [255, 176],
        [232, 186],
        [206, 191]
      ],
      sterk > 0.5 ? '#1c1b1f' : '#8d8479',
      [0.5, 0.86],
      { lang: 9, aantal: sterk > 0.5 ? 900 : 260, a: sterk > 0.5 ? 0.85 : 0.35 }
    );
  };
  Object.assign(SOORT.turksetortel.kleed, {
    m: pig('#b3a592', '#c9bdb0', '#d4c2ba', '#ddd4cc', {
      stuit: '#b0a695',
      snavel: ['#4b4a4e', '#26262a'],
      punt: '#222226',
      iris: '#9c2a22',
      ring: '#ece6dc',
      om: '#a8998a',
      onder: '#c3bfbd',
      w: gewoon('#b5a795', '#5d544d', '#c5b8a6', { groot: { links: '#b2aba3', rechts: '#a39d97' }, hand: { rand: '#b3a797', randdik: 0.2 } }),
      staart: { kl: '#a89b89', rand: '#c0b4a3', buiten: '#b8ada0', buitenT: t => (t > 0.6 ? hex('#ece7de') : null) },
      over: band(1)
    }),
    j: pig('#b2a591', '#c4b8a8', '#cfc1b3', '#dad1c6', {
      stuit: '#b0a695',
      snavel: ['#6d6862', '#403d3a'],
      iris: '#5b4030',
      ring: '#d9d0c2',
      om: '#a1937f',
      onder: '#c6c0ba',
      w: gewoon('#b2a48f', '#61574d', '#d2c4ac', { midden: { rand: '#d9ccb6', randdik: 0.34 }, groot: { rand: '#d6c9b3', randdik: 0.3 } }),
      staart: { kl: '#a89b89', rand: '#c6baa8', buiten: '#b8ada0', buitenT: t => (t > 0.6 ? hex('#e6e0d5') : null) },
      over: band(0.2)
    })
  });
  // ---- kraaien
  const zwart = (z, o) => ({
    dons: o.dons || 0.9,
    veld: deelveld({ kruin: o.kruin || z, nek: o.nek || z, rug: o.rug || z, borst: o.borst || z, keel: o.keel || z, buik: o.buik || z }),
    vlek: o.vlek || [],
    na: (c, e) => {
      strepen(c, e, { vak: [100, 66, 330, 300], n: 200, kl: o.glans, lang: 17, a: (o.g || 0.15) * 0.5 });
      o.na && o.na(c, e);
    },
    over: (c, e) => {
      strepen(c, e, {
        vak: [220, 130, 480, 430],
        n: 90,
        kl: o.glans2 || o.glans,
        lang: 22,
        a: (o.g || 0.15) * 0.8,
        waar: (x, y) => e.buiten(x, y) && y < x * 0.9 + 20
      });
      o.over && o.over(c, e);
    },
    onder: o.buik || z,
    snavel: o.snavel || ['#3b3b42', '#141418'],
    borstel: o.borstel || z,
    oog: { om: z, iris: o.iris, ring: o.ring, ringw: o.ringw },
    wingschaduw: 0.4,
    w: gewoon(o.va || z, mixh(z, '#0c0c10', 0.3), o.vr, { midden: { rand: mixh(z, o.vr, 0.5) } }),
    staart: { kl: mixh(z, o.vr, 0.14), rand: o.vr },
    mondhoek: o.mondhoek
  });
  Object.assign(SOORT.kauw.kleed, {
    m: zwart('#2b2b31', {
      kruin: '#1f1f26',
      nek: '#85868b',
      keel: '#26262c',
      borst: '#3f3f46',
      buik: '#44444a',
      rug: '#33343b',
      glans: '#5f6a86',
      iris: '#dfe6e4',
      ring: '#17171b',
      vr: '#4b5570',
      vlek: [
        [
          [
            [204, 118],
            [232, 104],
            [262, 136],
            [284, 178],
            [268, 214],
            [232, 226],
            [208, 200],
            [200, 160]
          ],
          '#8c8d91',
          9,
          0.92
        ],
        [
          [
            [196, 176],
            [226, 214],
            [216, 246],
            [182, 232],
            [178, 200]
          ],
          '#6c6d73',
          10,
          0.7
        ],
        [
          [
            [108, 150],
            [116, 108],
            [142, 82],
            [176, 74],
            [208, 84],
            [226, 104],
            [204, 116],
            [182, 118],
            [160, 150],
            [140, 172],
            [118, 178]
          ],
          '#1b1b22',
          5,
          0.92
        ]
      ]
    }),
    j: zwart('#38352f', {
      kruin: '#2b2a29',
      nek: '#5f5d59',
      borst: '#46433e',
      buik: '#4a4742',
      rug: '#3d3a35',
      glans: '#66645f',
      g: 0.1,
      dons: 1.1,
      iris: '#7f9db0',
      ring: '#2a2826',
      vr: '#5a564e',
      snavel: ['#55524f', '#2a2826'],
      mondhoek: '#e3a08e',
      vlek: [
        [
          [
            [208, 118],
            [232, 106],
            [262, 138],
            [282, 178],
            [266, 212],
            [234, 222],
            [212, 198]
          ],
          '#66645f',
          12,
          0.7
        ]
      ]
    })
  });
  Object.assign(SOORT.zwartekraai.kleed, {
    m: zwart('#1d1d22', { glans: '#4d5a66', glans2: '#5b5478', iris: '#3a2820', ring: '#36373d', vr: '#434b62', borstel: '#2a2a30' }),
    j: zwart('#2e2a25', {
      glans: '#5b544a',
      g: 0.12,
      dons: 1.12,
      iris: '#7f98a8',
      ring: '#4b463f',
      vr: '#4d463c',
      snavel: ['#55524d', '#2b2927'],
      mondhoek: '#e59a92'
    })
  });
  // ---- sijs
  const sw = (a, d, geel, r) =>
    gewoon(a, d, r, {
      midden: { links: d, rechts: d, rand: mixh(a, geel, 0.5), kleurT: na(0.72, hex(geel), null) },
      groot: { links: d, rechts: d, rand: mixh(d, a, 0.5), kleurT: na(0.66, hex(geel), null) },
      hand: i => ({ links: d, rechts: mixh(d, '#0e0d0c', 0.3), rand: geel, randdik: 0.2, kleurT: (q, s) => (q < 0.44 ? hex(geel) : null) })
    });
  const sij = (kop, rug, borst, buik, str, o) => ({
    dons: o.dons || 1,
    veld: deelveld({ kruin: o.kruin || kop, nek: kop, rug, stuit: o.stuit, keel: borst, borst, flank: mixh(borst, buik, 0.75), buik }),
    vlek: o.vlek || [],
    na: (c, e) => {
      strepen(c, e, { vak: [150, 300, 400, 512], n: o.fl, kl: str, lang: 20, a: 0.5, waar: (x, y) => y > o.van + (x - 180) * 0.4 });
      if (o.kopstr) strepen(c, e, { vak: [150, 84, 290, 170], n: 90, kl: str, lang: 9, a: 0.42, dik: 2 });
      if (o.borststr) strepen(c, e, { vak: [138, 190, 260, 400], n: 100, kl: str, lang: 16, a: 0.45 });
    },
    over: (c, e) => rugstreep(c, e, { vak: [280, 170, 470, 420], n: o.rn || 60, donker: str, licht: o.licht, lang: 20, a: 0.38, waar: e.buiten }),
    onder: '#eeeee0',
    snavel: ['#c9b6a2', '#8f7d70'],
    punt: '#6a5b52',
    borstel: o.borstel || kop,
    oog: { om: mixh(kop, '#2a2a1c', 0.5), iris: '#2a1d18', ring: o.ring },
    wingschaduw: 0.42,
    w: o.w,
    staart: { kl: '#26251f', buiten: o.geel, rand: '#6d6e4c', buitenT: t => (t > 0.62 ? hex('#26251f') : null) },
    mondhoek: o.mondhoek
  });
  HULP5.sij = sij;
  Object.assign(SOORT.sijs.kleed, {
    m: sij('#b9b23c', '#7f8746', '#d5c839', '#f1efdf', '#3e4128', {
      stuit: '#cbc242',
      fl: 46,
      van: 400,
      licht: '#a3a458',
      ring: '#d8cf6a',
      geel: '#ecd136',
      borstel: '#24241c',
      w: sw('#7d8547', '#24241f', '#ecd237', '#a9a862'),
      vlek: [
        [
          [
            [150, 146],
            [156, 112],
            [180, 92],
            [212, 84],
            [246, 94],
            [266, 114],
            [262, 130],
            [232, 118],
            [200, 118],
            [176, 128],
            [162, 146]
          ],
          '#22231d',
          5,
          0.95
        ],
        [
          [
            [196, 136],
            [224, 134],
            [250, 150],
            [258, 178],
            [240, 196],
            [214, 190],
            [198, 168]
          ],
          '#8f8f3c',
          8,
          0.6
        ],
        [
          [
            [144, 174],
            [162, 176],
            [168, 192],
            [156, 204],
            [142, 196]
          ],
          '#24241e',
          4,
          0.9
        ]
      ]
    }),
    v: sij('#a3a071', '#87855c', '#d6d093', '#f2f0e6', '#4b4932', {
      stuit: '#c0bb5a',
      fl: 100,
      van: 330,
      kopstr: 1,
      borststr: 0,
      licht: '#b3ac80',
      ring: '#d9d5a4',
      geel: '#e2c93f',
      w: sw('#86835b', '#2b2a24', '#e4cf55', '#b5ae84'),
      vlek: [
        [
          [
            [194, 128],
            [226, 126],
            [252, 140],
            [246, 150],
            [222, 140],
            [198, 138]
          ],
          '#cfc874',
          6,
          0.6
        ]
      ]
    }),
    j: sij('#9f9574', '#8a7f5d', '#d3caa4', '#f0ecdf', '#4a4230', {
      dons: 1.14,
      stuit: '#b7ad68',
      fl: 130,
      van: 290,
      kopstr: 1,
      borststr: 1,
      rn: 90,
      licht: '#bfb086',
      ring: '#d6cda8',
      geel: '#d9c24a',
      mondhoek: '#e6c98a',
      w: sw('#8b805e', '#302c25', '#dfca6a', '#bfb088')
    })
  });
  // ---- witte kwikstaart
  const kwik = (kap, rug, wang, borst, buik, o) => ({
    dons: o.dons || 0.94,
    veld: deelveld({ kruin: kap, nek: o.nek || kap, rug, stuit: o.stuit || rug, keel: o.keel, borst: buik, buik, flank: o.flank }),
    vlek: [
      [
        [
          [136, 176],
          [140, 140],
          [150, 112],
          [176, 100],
          [200, 106],
          [214, 128],
          [232, 146],
          [250, 170],
          [246, 206],
          [222, 222],
          [200, 200],
          [176, 186],
          [150, 184]
        ],
        wang,
        4,
        0.95
      ],
      ...(o.bef ? [[o.bef, borst, 5, 0.94]] : [])
    ],
    over: o.over,
    onder: '#f6f4ee',
    snavel: o.snavel || ['#3a393c', '#19181b'],
    borstel: wang,
    oog: { om: o.om || '#4a474a', iris: '#2a1c18', ring: mixh(wang, '#ffffff', 0.2) },
    wingschaduw: 0.42,
    w: gewoon(rug, '#3b3b3e', '#eceae3', {
      midden: { links: '#4a4a4d', rechts: '#4a4a4d', rand: rug, kleurT: na(0.6, hex(o.streep || '#f3f1ea'), null) },
      groot: { links: '#434346', rechts: '#434346', rand: '#e9e7e0', randdik: 0.36, kleurT: na(0.76, hex(o.streep || '#f3f1ea'), null) },
      tert: { links: '#3f3f42', rechts: '#3f3f42', rand: '#f1efe8', randr: '#f1efe8', randdik: 0.28 },
      hand: { rand: '#b7b5b0', randdik: 0.14 }
    }),
    staart: { kl: '#242427', buiten: '#f5f3ed', rand: '#3a3a3e' },
    mondhoek: o.mondhoek
  });
  const BEF = [
      [146, 176],
      [170, 184],
      [198, 198],
      [226, 224],
      [236, 262],
      [216, 300],
      [184, 318],
      [152, 308],
      [136, 262],
      [134, 210]
    ],
    SIKKEL = [
      [136, 226],
      [160, 246],
      [194, 246],
      [228, 214],
      [250, 206],
      [246, 236],
      [222, 270],
      [186, 290],
      [152, 282],
      [138, 256]
    ];
  Object.assign(SOORT.wittekwikstaart.kleed, {
    m: kwik('#1e1e22', '#9a9ca0', '#fbfaf6', '#1c1c20', '#f8f6f1', { nek: '#2a2a2e', keel: '#1c1c20', flank: '#d3d3d1', bef: BEF, stuit: '#86888c' }),
    w: kwik('#5a5b60', '#a3a5a8', '#f7f5ef', '#2a2a2e', '#f8f6f1', {
      nek: '#8d8f93',
      keel: '#f8f6f1',
      flank: '#d6d5d2',
      bef: SIKKEL,
      stuit: '#8b8d91'
    }),
    j: kwik('#9d9a92', '#a7a49c', '#e6e1d4', '#77736b', '#f3f0e8', {
      dons: 1.14,
      nek: '#a29f97',
      keel: '#efeade',
      flank: '#d8d4ca',
      bef: SIKKEL,
      stuit: '#94918a',
      om: '#6d6860',
      streep: '#e9e3d4',
      snavel: ['#6d655f', '#3a3532'],
      mondhoek: '#efcf8a'
    })
  });
  // ---- boerenzwaluw
  const zwal = (blauw, rood, buik, o) => ({
    dons: o.dons || 0.84,
    veld: deelveld({ kruin: blauw, rug: blauw, keel: rood, borst: buik, buik, flank: buik }),
    vlek: [
      [
        [
          [136, 168],
          [140, 138],
          [154, 114],
          [176, 106],
          [182, 120],
          [172, 138],
          [176, 160],
          [196, 182],
          [198, 206],
          [176, 220],
          [148, 218],
          [138, 196]
        ],
        rood,
        4,
        0.95
      ],
      [
        [
          [134, 214],
          [160, 222],
          [190, 216],
          [212, 198],
          [240, 214],
          [234, 246],
          [204, 262],
          [166, 264],
          [138, 248]
        ],
        o.borst,
        5,
        0.94
      ],
      [
        [
          [176, 134],
          [206, 122],
          [240, 140],
          [246, 180],
          [222, 198],
          [196, 180],
          [178, 158]
        ],
        blauw,
        6,
        0.9
      ]
    ],
    na: (c, e) => strepen(c, e, { vak: [176, 80, 330, 260], n: 90, kl: o.glans, lang: 13, a: o.g }),
    over: (c, e) =>
      strepen(c, e, { vak: [250, 120, 500, 460], n: 130, kl: o.glans, lang: 17, a: o.g * 0.8, waar: (x, y) => e.buiten(x, y) && y < x * 0.9 + 10 }),
    onder: buik,
    snavel: ['#3b383c', '#19171a'],
    borstel: rood,
    oog: { om: mixh(blauw, '#101014', 0.4), iris: '#2c1c17', ring: o.ring || '#3a4560' },
    wingschaduw: 0.36,
    w: gewoon(blauw, o.vl || '#2f2e33', o.glans, {
      groot: { rand: mixh(blauw, o.glans, 0.6) },
      arm: { rand: mixh('#2f2e33', o.glans, 0.4), randdik: 0.2 },
      tert: { rand: mixh('#2f2e33', o.glans, 0.5), randr: '#3d3c42', randdik: 0.2 },
      hand: { links: o.vl || '#2f2e33', rand: '#4c4a50', randdik: 0.14 }
    }),
    staart: { kl: mixh(blauw, '#2a2a30', 0.4), ...o.staart },
    mondhoek: o.mondhoek
  });
  Object.assign(SOORT.boerenzwaluw.kleed, {
    m: zwal('#26304f', '#9c4527', '#f1e2cb', {
      borst: '#222b47',
      glans: '#5470b0',
      g: 0.3,
      staart: { punt: [752, 708], r: 0.85, vlek: [0.42, 0.52] }
    }),
    v: zwal('#2a324b', '#a0502f', '#f5ecdd', {
      borst: '#2a324a',
      glans: '#5a719f',
      g: 0.22,
      staart: { punt: [712, 704], r: 0.85, vlek: [0.46, 0.56] }
    }),
    j: zwal('#3a3c47', '#c4906c', '#f6f1e6', {
      dons: 1.06,
      borst: '#5a514c',
      glans: '#666f86',
      g: 0.16,
      vl: '#38353a',
      ring: '#5a5a62',
      mondhoek: '#eecb7a',
      staart: { punt: [662, 660], r: 0.7, vlek: [0.6, 0.72] }
    })
  });
  // ---- tjiftjaf en fitis
  const lover = (rug, borst, buik, wenk, streep, o) => ({
    vorm: o.vorm,
    dons: 0.98,
    veld: deelveld({ kruin: rug, nek: rug, rug, stuit: o.stuit, keel: o.keel || borst, borst, buik, flank: o.flank || borst }),
    vlek: [
      [
        [
          [158, 142],
          [174, 131],
          [204, 127],
          [238, 138],
          [252, 150],
          [226, 148],
          [198, 140],
          [172, 146]
        ],
        wenk,
        4,
        o.ws
      ],
      [
        [
          [150, 158],
          [170, 146],
          [196, 144],
          [226, 150],
          [240, 160],
          [220, 164],
          [196, 160],
          [170, 160]
        ],
        streep,
        4,
        0.75
      ],
      [
        [
          [200, 164],
          [230, 160],
          [252, 176],
          [248, 202],
          [222, 208],
          [202, 192]
        ],
        o.wang || mixh(rug, borst, 0.5),
        8,
        0.75
      ]
    ],
    onder: o.onder || buik,
    snavel: o.snavel,
    ondersnavel: o.ondersnavel,
    borstel: mixh(rug, borst, 0.3),
    oog: { om: mixh(rug, '#2a2418', 0.4), iris: '#2c1d16', ring: mixh(wenk, '#ffffff', 0.25) },
    wingschaduw: 0.4,
    w: gewoon(rug, o.vl, o.vr),
    staart: { kl: mixh(rug, o.vl, 0.5), rand: o.vr },
    poot: o.poot,
    over: o.over
  });
  Object.assign(SOORT.tjiftjaf.kleed, {
    m: lover('#7f7b58', '#ddd5b4', '#efead9', '#d3cb9c', '#5f5a40', {
      stuit: '#8a8759',
      ws: 0.7,
      flank: '#d3c8a2',
      vl: '#4b4638',
      vr: '#96925f',
      snavel: ['#4a4038', '#241f1c'],
      poot: '#3a302d'
    }),
    n: lover('#848756', '#e7dd99', '#f6f2de', '#eee29a', '#5d5c3a', {
      stuit: '#929656',
      ws: 0.95,
      flank: '#e2d99c',
      wang: '#c9c27c',
      vl: '#4a4734',
      vr: '#a3a45c',
      snavel: ['#8a6c50', '#4c3a2c'],
      ondersnavel: ['#d2a578', '#a87c58'],
      poot: '#c69a72',
      vorm: {
        vleugel: [
          [230, 264],
          [512, 526]
        ]
      }
    })
  });
  // ---- zwartkop
  const kap = (k, rug, keel, borst, buik, o) => ({
    dons: 0.98,
    veld: deelveld({ kruin: k, nek: o.nek, rug, stuit: rug, keel, borst, buik, flank: o.flank }),
    vlek: [
      [
        [
          [142, 158],
          [146, 128],
          [168, 100],
          [208, 84],
          [246, 94],
          [270, 120],
          [262, 134],
          [234, 132],
          [206, 130],
          [178, 136],
          [158, 148]
        ],
        k,
        3,
        0.97
      ],
      [
        [
          [148, 164],
          [176, 146],
          [204, 144],
          [238, 146],
          [268, 142],
          [284, 176],
          [262, 214],
          [220, 222],
          [180, 214],
          [150, 196]
        ],
        o.wang,
        7,
        0.85
      ]
    ],
    onder: buik,
    snavel: ['#5d5c62', '#2e2d31'],
    ondersnavel: ['#8f9098', '#5a5a60'],
    onderpunt: '#3a393d',
    borstel: o.wang,
    oog: { om: '#4b4542', iris: '#6a3a26', ring: mixh(o.wang, '#ffffff', 0.35) },
    wingschaduw: 0.42,
    w: gewoon(rug, '#4c463e', o.vr),
    staart: { kl: mixh(rug, '#4c463e', 0.45), rand: o.vr }
  });
  Object.assign(SOORT.zwartkop.kleed, {
    m: kap('#1d1c1f', '#807d74', '#b9bbbb', '#b5b6b5', '#e4e2dc', { nek: '#94958f', wang: '#a5a7a7', flank: '#bdbab0', vr: '#9a968a' }),
    v: kap('#96532f', '#8a7e6b', '#cfc8bb', '#c5bcab', '#e8e2d6', { nek: '#9b917f', wang: '#b3aa9b', flank: '#c4b79f', vr: '#a5987f' })
  });
  // ---- goudhaan
  const goud = (rug, wang, buik, kruin, o) => ({
    dons: o.dons || 1.12,
    veld: deelveld({
      kruin: rug,
      nek: mixh(rug, wang, 0.4),
      rug,
      stuit: o.stuit || rug,
      keel: mixh(wang, buik, 0.4),
      borst: buik,
      buik,
      flank: mixh(buik, rug, 0.22)
    }),
    vlek: [
      [
        [
          [148, 176],
          [152, 146],
          [172, 126],
          [206, 122],
          [240, 132],
          [262, 160],
          [252, 194],
          [216, 206],
          [178, 200],
          [154, 192]
        ],
        wang,
        7,
        0.9
      ],
      [
        [
          [172, 150],
          [178, 132],
          [194, 126],
          [210, 132],
          [216, 148],
          [208, 162],
          [192, 166],
          [178, 162]
        ],
        mixh(wang, '#f6f3e6', 0.7),
        5,
        0.85
      ]
    ],
    over: (c, e) => {
      if (!kruin) return;
      const zw = [
          [156, 128],
          [166, 108],
          [188, 92],
          [216, 88],
          [246, 100],
          [268, 124],
          [262, 130],
          [236, 116],
          [208, 108],
          [184, 114],
          [168, 128]
        ],
        ge = [
          [162, 112],
          [178, 95],
          [206, 83],
          [236, 88],
          [262, 108],
          [270, 122],
          [246, 104],
          [214, 96],
          [186, 101],
          [168, 114]
        ];
      veren(c, zw, '#22201c', [0.9, 0.36], { lang: 12, aantal: 900, a: 0.75 });
      veren(c, ge, (x, y) => mix(hex('#f0cf36'), hex(kruin), klem((y < 90 + Math.abs(x - 214) * 0.24 ? 1 : 0.1) * 1)), [0.93, 0.3], {
        lang: 13,
        aantal: 900,
        a: 0.8
      });
    },
    onder: buik,
    snavel: ['#3a342f', '#1a1715'],
    borstel: mixh(wang, '#5a5340', 0.4),
    oog: { om: '#4a4434', iris: '#1c1310', ring: '#f1eddd', ringa: 0.5 },
    wingschaduw: 0.42,
    w: gewoon(rug, '#38352c', '#b5b46a', {
      midden: { links: '#55523c', rechts: '#55523c', rand: rug, kleurT: na(0.62, hex('#f4f0df'), null) },
      groot: { links: '#2c2a24', rechts: '#2c2a24', rand: '#6a6748', kleurT: na(0.7, hex('#f4f0df'), null) },
      arm: { links: '#2c2a24', kleurT: (t, s) => (t < 0.5 ? hex('#26241f') : null) },
      tert: { rand: '#e9e4cc', randr: '#e9e4cc' }
    }),
    staart: { kl: '#565239', rand: '#a5a564' },
    mondhoek: o.mondhoek
  });
  Object.assign(SOORT.goudhaan.kleed, {
    m: goud('#84874f', '#b3ad93', '#e5dfca', '#ee7c1c', { stuit: '#8f9252' }),
    v: goud('#8a8b57', '#b8b29a', '#e6e1cf', '#f2d541', { stuit: '#93955a' }),
    j: goud('#8c8a62', '#b5ad95', '#e4dcc7', null, { dons: 1.26, mondhoek: '#ecca86' })
  });
  Object.assign(HULP5, { pig, zwart, halsvlek, lover });
}
