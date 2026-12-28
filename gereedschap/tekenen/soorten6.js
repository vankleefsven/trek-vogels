// Zesde groep, op en langs het water: wilde eend, meerkoet, waterhoen, fuut en blauwe reiger. Zelfde opzet als de andere soorten; het water komt er als laatste overheen.
const HULP6 = {};
const lens = (c, x, y, l, d, k, a) => {
  c.fillStyle = css(k, a);
  c.beginPath();
  c.moveTo(x - l, y);
  c.quadraticCurveTo(x, y - d, x + l, y);
  c.quadraticCurveTo(x, y + d, x - l, y);
  c.fill();
};
// rimpels op het open water achter en naast de vogel
const rimpels = (c, y0, y1, n) => {
  for (let i = 0; i < n; i++) {
    const t = R(),
      y = y0 + t * (y1 - y0),
      l = (12 + t * 52) * rr(0.5, 1.2);
    lens(c, rr(-10, 810), y, l, 0.8 + t * 2.6, R() < 0.62 ? [252, 250, 232] : [58, 92, 86], rr(0.14, 0.42));
  }
};
// alles onder de waterlijn verdwijnt, daarvoor in de plaats komt het spiegelbeeld met kringen
function spiegel(c, wl, o = {}) {
  const k = c.canvas,
    b = k.width,
    h = k.height,
    bron = document.createElement('canvas');
  bron.width = b;
  bron.height = h;
  bron.getContext('2d').drawImage(k, 0, 0);
  const golf = x => wl + Math.sin(x * 0.021 + 1) * 3 + Math.sin(x * 0.053) * 1.5,
    vlak = () => {
      c.beginPath();
      c.moveTo(-10, golf(-10));
      for (let x = 0; x <= 810; x += 6) c.lineTo(x, golf(x));
      c.lineTo(810, 800);
      c.lineTo(-10, 800);
      c.closePath();
    };
  c.save();
  c.globalCompositeOperation = 'destination-out';
  vlak();
  c.fill();
  c.restore();
  c.save();
  vlak();
  c.clip();
  c.setTransform(1, 0, 0, 1, 0, 0);
  for (let y = Math.floor((wl - 5) * K); y < h; y++) {
    const d = y / K - wl,
      sy = (wl - d * 1.12) * K;
    if (sy < 0) break;
    c.globalAlpha = (o.a || 0.56) * klem(1.05 - d / (o.diep || 210));
    c.drawImage(bron, 0, sy, b, 1, (Math.sin(d * 0.24) + 0.7 * Math.sin(d * 0.093 + 2)) * klem(1 + d * 0.075, 0, 10) * K, y, b, 1);
  }
  c.restore();
  c.save();
  c.globalCompositeOperation = 'source-atop';
  const g = c.createLinearGradient(0, wl, 0, 760);
  g.addColorStop(0, 'rgba(92,128,118,.16)');
  g.addColorStop(1, 'rgba(122,158,148,.55)');
  vlak();
  c.fillStyle = g;
  c.fill();
  c.restore();
  c.save();
  vlak();
  c.clip();
  const [cx, rx] = o.midden || [420, 300];
  for (let i = 0; i < 7; i++) {
    const r = rx + i * 30 + i * i * 5,
      a = 0.36 - i * 0.042;
    for (const [dy, kl, w] of [
      [0, [255, 253, 238], 2.6],
      [4.5, [54, 88, 82], 2]
    ]) {
      c.strokeStyle = css(kl, a * (dy ? 0.5 : 1));
      c.lineWidth = w - i * 0.15;
      c.beginPath();
      for (let h2 = 0.04; h2 < 3.1; h2 += 0.03) {
        const x = cx + Math.cos(h2) * r + Math.sin(h2 * 9 + i) * 3,
          y = wl - 2 + Math.sin(h2) * (14 + i * 17) + Math.sin(h2 * 23 + i * 2) * 1.4 + dy;
        Math.sin(h2 * 13 + i * 1.7) > -0.55 ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
    }
  }
  rimpels(c, wl + 14, 760, o.n || 90);
  c.restore();
  // lichtlijn waar het lijf het water raakt
  const [l, r] = o.lijf || [170, 700];
  for (const [dy, kl, w, a] of [
    [2.6, [40, 62, 58], 5, 0.36],
    [0, [255, 254, 244], 2.4, 0.85]
  ]) {
    c.strokeStyle = css(kl, a);
    c.lineWidth = w;
    c.lineCap = 'round';
    c.beginPath();
    for (let x = l; x <= r; x += 5) x === l ? c.moveTo(x, golf(x) + dy) : c.lineTo(x, golf(x) + dy);
    c.stroke();
  }
}
// drijvend blad van de gele plomp, met inkeping en nerven
const plomp = (c, x, y, r, h, k) => {
  c.save();
  c.translate(x, y);
  c.scale(1, 0.36);
  c.rotate(h);
  c.shadowColor = 'rgba(20,40,34,.5)';
  c.shadowBlur = 8 * K;
  c.shadowOffsetY = 6 * K;
  const kl = hex(k),
    g = c.createLinearGradient(-r, -r, r, r);
  g.addColorStop(0, css(mix(kl, [240, 248, 206], 0.4)));
  g.addColorStop(1, css(kl.map(v => v * 0.74)));
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(0, 0);
  c.arc(0, 0, r, 0.22, 6.06);
  c.closePath();
  c.fill();
  c.shadowColor = 'transparent';
  c.clip();
  c.strokeStyle = css(mix(kl, [250, 252, 214], 0.55), 0.6);
  c.lineWidth = 1.6;
  for (let i = 1; i < 14; i++) {
    const q = 0.22 + i * 0.417;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(Math.cos(q + 0.1) * r * 0.5, Math.sin(q + 0.1) * r * 0.5, Math.cos(q) * r, Math.sin(q) * r);
    c.stroke();
  }
  for (let i = 0; i < 120; i++) {
    c.fillStyle = css(R() < 0.5 ? [40, 60, 20] : [250, 252, 220], 0.12);
    c.beginPath();
    c.arc(rr(-r, r), rr(-r, r), rr(1, 4), 0, 7);
    c.fill();
  }
  c.restore();
};
const plompbloem = (c, x, y, s) => {
  buis(
    c,
    [
      [x, y + 34 * s],
      [x + 2, y + 18 * s],
      [x, y]
    ],
    5 * s,
    4 * s,
    hex('#7d8d4a')
  );
  for (const [a, b, r, k] of [
    [-13, -8, 11, '#e2b322'],
    [13, -8, 11, '#e2b322'],
    [0, -15, 12, '#f0c838'],
    [-7, -3, 10, '#f3d04c'],
    [7, -3, 10, '#f3d04c'],
    [0, 0, 9, '#f8dc66']
  ])
    bes(c, x + a * s, y + b * s, r * s, hex(k));
};
const rietkant = (c, L, wl) => {
  for (const [x, top, w, h] of L) stengel(c, [x, wl + 30], [x + h, top], w, hex(R() < 0.5 ? '#c6b27a' : '#aeb06e'));
  for (const [x, top, w, h] of L) {
    const s = h < 0 ? -1 : 1;
    blad(
      c,
      [
        [x + h * 0.35, wl - (wl - top) * 0.4],
        [x + 34 * s, wl - (wl - top) * 0.72],
        [x + 96 * s, wl - (wl - top) * 0.6]
      ],
      7,
      hex(R() < 0.5 ? '#94a35a' : '#a9b069')
    );
  }
};
// grotere dekveren met donker hart en lichte zoom, van achter naar voren gelegd
function schub(c, P, o) {
  const inn = stuk(P),
    X = P.map(p => p[0]),
    Y = P.map(p => p[1]),
    L = [],
    m = o.maat;
  let rij = 0;
  for (let y = Math.min(...Y); y < Math.max(...Y); y += m * 0.62, rij++)
    for (let x = Math.min(...X) + (rij % 2) * m * 0.6; x < Math.max(...X); x += m * 1.15) {
      const a = x + rr(-3, 3),
        b = y + rr(-2, 2);
      if (inn(a, b)) L.push([a, b]);
    }
  for (const [x, y] of L.sort((p, q) => q[0] - p[0])) {
    const [a, b] = o.richting(x, y),
      h = Math.atan2(b, a) + rr(-0.08, 0.08),
      l = m * rr(1.25, 1.55),
      w = m * rr(0.4, 0.5),
      f = rr(0.88, 1.1),
      d = hex(o.donker).map(v => v * f),
      r = hex(o.licht).map(v => v * f);
    c.save();
    c.translate(x, y);
    c.rotate(h);
    c.globalAlpha = o.a || 0.92;
    const vorm = (l, w) => {
      c.beginPath();
      c.moveTo(-l * 0.35, 0);
      c.bezierCurveTo(-l * 0.2, -w * 1.15, l * 0.5, -w * 1.2, l * 0.65, 0);
      c.bezierCurveTo(l * 0.5, w * 1.2, -l * 0.2, w * 1.15, -l * 0.35, 0);
    };
    c.shadowColor = 'rgba(30,18,10,.32)';
    c.shadowBlur = 3 * K;
    c.shadowOffsetX = K;
    c.shadowOffsetY = K;
    vorm(l, w);
    c.fillStyle = css(r);
    c.fill();
    c.shadowColor = 'transparent';
    vorm(l * 0.8, w * 0.72);
    c.fillStyle = css(d);
    c.fill();
    if (o.hart) {
      c.strokeStyle = css(r, 0.85);
      c.lineWidth = m * 0.075;
      c.beginPath();
      c.moveTo(-l * 0.05, -w * 0.4);
      c.quadraticCurveTo(l * 0.46, -w * 0.32, l * 0.34, 0);
      c.quadraticCurveTo(l * 0.46, w * 0.32, -l * 0.05, w * 0.4);
      c.stroke();
    }
    vorm(l, w);
    c.clip();
    for (let i = 0; i < 9; i++) {
      c.strokeStyle = css(R() < 0.5 ? [255, 246, 226] : [30, 18, 10], 0.12);
      c.lineWidth = 0.7;
      const v = rr(-w, w);
      c.beginPath();
      c.moveTo(-l * 0.3, v * 0.2);
      c.quadraticCurveTo(l * 0.2, v * 0.6, l * 0.6, v);
      c.stroke();
    }
    c.restore();
  }
}
// veerrichting van een zwemmende vogel: kop [hx, hy], hals [nx, ny]
const zwemricht = (hx, hy, nx, ny) => [
  [hx - 34, hy, [0.85, 0.35]],
  [hx, hy - 50, [1, 0.12]],
  [hx + 24, hy + 4, [0.9, 0.42]],
  [hx + 60, hy - 6, [0.35, 0.94]],
  [hx, hy + 44, [0.5, 0.86]],
  [nx - 34, ny, [0.1, 0.99]],
  [nx + 34, ny, [0.26, 0.96]],
  [175, 480, [0.42, 0.9]],
  [250, 460, [0.8, 0.55]],
  [330, 400, [0.93, 0.34]],
  [500, 400, [0.99, 0.12]],
  [650, 450, [0.97, 0.24]],
  [400, 520, [0.99, 0.08]],
  [260, 570, [0.9, 0.4]],
  [560, 560, [0.98, -0.12]]
];
const NATVOET = { voet: () => {}, broek: 0, decor: water };
Object.assign(SOORT, {
  wildeeend: {
    ...NATVOET,
    romp: [
      [163, 262],
      [160, 226],
      [174, 190],
      [206, 166],
      [246, 162],
      [282, 178],
      [302, 210],
      [306, 248],
      [300, 290],
      [304, 330],
      [334, 362],
      [392, 380],
      [470, 388],
      [550, 400],
      [620, 420],
      [680, 442],
      [704, 458],
      [690, 488],
      [640, 530],
      [570, 575],
      [460, 602],
      [330, 602],
      [230, 582],
      [175, 537],
      [152, 482],
      [156, 427],
      [178, 377],
      [197, 332],
      [191, 302],
      [174, 284]
    ],
    oog: [216, 222, 9.6],
    boven: [
      [72, 290],
      [84, 276],
      [112, 266],
      [140, 252],
      [160, 236],
      [174, 236],
      [180, 254],
      [172, 270],
      [130, 285],
      [92, 299],
      [76, 299]
    ],
    beneden: [
      [90, 299.5],
      [130, 287],
      [172, 271],
      [168, 283],
      [132, 296],
      [102, 304]
    ],
    mond: [
      [78, 299],
      [130, 286],
      [184, 266]
    ],
    basis: [170, 234, 284],
    vleugel: [
      [300, 412],
      [660, 452]
    ],
    wdik: 1.42,
    knip: 0.5,
    staart: { van: [640, 452], naar: [772, 432], dik: 1.3 },
    onder: [
      [610, 540],
      [650, 500],
      [690, 474],
      [730, 468],
      [738, 484],
      [700, 518],
      [650, 552]
    ],
    onderr: [0.97, -0.2],
    richt: zwemricht(220, 220, 240, 330),
    zit: c => {
      rietkant(
        c,
        [
          [706, 170, 10, 14],
          [742, 90, 11, 26],
          [776, 210, 10, 10],
          [24, 250, 10, -8],
          [58, 330, 8, -14]
        ],
        520
      );
      rimpels(c, 440, 580, 60);
    },
    voor: c => {
      spiegel(c, 562, { lijf: [176, 706], midden: [430, 300] });
      plomp(c, 86, 706, 62, 0.4, '#7f9a4e');
      plomp(c, 700, 716, 74, 2.6, '#6f8d47');
      plomp(c, 606, 742, 48, 1.2, '#8da85a');
      plompbloem(c, 752, 684, 1);
    },
    kleed: {}
  },
  meerkoet: {
    ...NATVOET,
    romp: [
      [166, 322],
      [164, 290],
      [177, 260],
      [204, 241],
      [237, 239],
      [263, 255],
      [277, 285],
      [281, 321],
      [293, 353],
      [331, 373],
      [391, 377],
      [461, 376],
      [541, 388],
      [611, 414],
      [667, 448],
      [692, 472],
      [674, 508],
      [622, 552],
      [542, 588],
      [432, 605],
      [312, 599],
      [226, 573],
      [180, 531],
      [163, 483],
      [169, 431],
      [185, 385],
      [183, 351]
    ],
    oog: [215, 292, 9.4],
    boven: [
      [100, 336],
      [116, 320],
      [138, 308],
      [160, 300],
      [176, 300],
      [180, 316],
      [174, 326],
      [134, 333]
    ],
    beneden: [
      [108, 338],
      [134, 334.6],
      [174, 327],
      [172, 338],
      [150, 345],
      [124, 343.6]
    ],
    mond: [
      [102, 337],
      [134, 334],
      [184, 324]
    ],
    basis: [174, 300, 340],
    vleugel: [
      [296, 404],
      [656, 470]
    ],
    wdik: 1.5,
    knip: 0.4,
    staart: { van: [630, 470], naar: [716, 486], dik: 1.3 },
    richt: zwemricht(220, 290, 236, 370),
    zit: c => {
      rietkant(
        c,
        [
          [690, 180, 10, 12],
          [728, 120, 11, 24],
          [764, 220, 10, 14],
          [30, 210, 10, -12],
          [66, 300, 8, -10]
        ],
        520
      );
      rimpels(c, 440, 580, 60);
    },
    voor: c => {
      spiegel(c, 556, { lijf: [176, 690], midden: [430, 290] });
      plomp(c, 690, 706, 66, 2.9, '#7f9a4e');
      plomp(c, 92, 724, 70, 0.2, '#6f8d47');
    },
    kleed: {}
  },
  waterhoen: {
    decor: water,
    broek: 0,
    romp: [
      [149, 196],
      [149, 164],
      [163, 134],
      [191, 117],
      [224, 118],
      [249, 136],
      [261, 167],
      [267, 201],
      [291, 233],
      [341, 257],
      [401, 271],
      [461, 283],
      [521, 301],
      [575, 327],
      [606, 350],
      [592, 384],
      [542, 432],
      [472, 471],
      [392, 491],
      [312, 485],
      [246, 455],
      [199, 409],
      [172, 353],
      [161, 297],
      [161, 245],
      [159, 218]
    ],
    oog: [197, 168, 9],
    boven: [
      [97, 209],
      [110, 196],
      [127, 186],
      [146, 180],
      [160, 180],
      [165, 192],
      [158, 201],
      [126, 206.6]
    ],
    beneden: [
      [103, 210.6],
      [126, 207.8],
      [158, 202],
      [157, 211],
      [138, 216.6],
      [116, 215.6]
    ],
    mond: [
      [98.6, 209.8],
      [126, 207.2],
      [168, 199]
    ],
    basis: [159, 181, 213],
    vleugel: [
      [262, 290],
      [602, 366]
    ],
    wdik: 1.42,
    knip: 0.5,
    staart: { van: [560, 344], naar: [684, 262], dik: 1.3 },
    onder: [
      [540, 398],
      [580, 358],
      [632, 312],
      [672, 284],
      [694, 292],
      [690, 324],
      [650, 368],
      [592, 412]
    ],
    onderr: [0.82, -0.57],
    richt: [
      [166, 168, [0.85, 0.35]],
      [198, 122, [1, 0.1]],
      [224, 172, [0.9, 0.42]],
      [256, 160, [0.35, 0.94]],
      [180, 240, [0.12, 0.99]],
      [250, 236, [0.4, 0.92]],
      [180, 350, [0.36, 0.93]],
      [260, 340, [0.8, 0.6]],
      [330, 280, [0.94, 0.34]],
      [480, 300, [0.97, 0.24]],
      [590, 350, [0.9, 0.4]],
      [420, 420, [0.99, 0.1]],
      [300, 460, [0.92, 0.38]],
      [520, 420, [0.97, -0.2]]
    ],
    zit: c => {
      rietkant(
        c,
        [
          [700, 80, 10, 16],
          [738, 170, 10, 20],
          [774, 60, 11, 14],
          [24, 300, 9, -10]
        ],
        600
      );
      const P = lijn(
        [
          [-40, 664],
          [90, 640],
          [260, 630],
          [430, 634],
          [600, 648],
          [840, 660],
          [840, 800],
          [-40, 800]
        ],
        1
      );
      c.save();
      c.shadowColor = 'rgba(40,30,16,.4)';
      c.shadowBlur = 10 * K;
      const g = c.createLinearGradient(0, 620, 0, 760);
      g.addColorStop(0, '#8d7857');
      g.addColorStop(0.4, '#735f43');
      g.addColorStop(1, '#594933');
      pad(c, P);
      c.fillStyle = g;
      c.fill();
      c.restore();
      c.save();
      pad(c, P);
      c.clip();
      for (let i = 0; i < 1500; i++) {
        c.fillStyle = css(R() < 0.55 ? [54, 42, 28] : [214, 196, 160], rr(0.06, 0.26));
        c.beginPath();
        c.ellipse(rr(-10, 810), rr(626, 762), rr(0.8, 7), rr(0.5, 2), 0, 0, 7);
        c.fill();
      }
      c.restore();
      for (let i = 0; i < 260; i++) {
        const x = R() < 0.5 ? rr(-10, 180) : rr(520, 810),
          y = 646 + rr(0, 60) + Math.abs(x - 400) * 0.02,
          l = rr(26, 74);
        pluk(c, x, y, -1.57 + rr(-0.5, 0.5), l, hex(['#7f9a4a', '#98ad5c', '#6b8740', '#b3b968'][(R() * 4) | 0]), 0.9, 1.5, 1, 0);
      }
    },
    voet: (c, kl, V) => {
      for (const [P, T, f] of [
        [
          [
            [432, 474],
            [446, 548],
            [440, 642]
          ],
          [
            [330, 654],
            [348, 676],
            [392, 690],
            [482, 652]
          ],
          0.78
        ],
        [
          [
            [352, 482],
            [368, 556],
            [344, 652]
          ],
          [
            [226, 660],
            [240, 686],
            [290, 704],
            [392, 664]
          ],
          1
        ]
      ]) {
        const k = kl.map(v => v * f),
          [x, y] = P[2];
        for (const [a, b] of T)
          klauw(
            c,
            [
              [x, y],
              [(x + a) / 2, (y + b) / 2 - 7],
              [a, b]
            ],
            k,
            7.4
          );
        buis(c, P, 12, 11, k);
        buis(
          c,
          [
            [P[0][0], P[0][1]],
            [P[0][0] + 4, P[0][1] + 18],
            [P[0][0] + 9, P[0][1] + 40]
          ],
          13,
          12,
          mix(hex(V.band || '#c9482e'), k, f < 1 ? 0.35 : 0.1)
        );
      }
    },
    poot: '#a0a545',
    kleed: {}
  },
  fuut: {
    ...NATVOET,
    romp: [
      [173, 150],
      [177, 121],
      [197, 100],
      [227, 94],
      [254, 104],
      [269, 130],
      [270, 162],
      [262, 202],
      [260, 252],
      [268, 312],
      [286, 372],
      [320, 412],
      [382, 432],
      [462, 437],
      [552, 447],
      [642, 471],
      [707, 503],
      [724, 522],
      [700, 557],
      [620, 587],
      [500, 601],
      [360, 599],
      [263, 583],
      [215, 547],
      [199, 499],
      [204, 441],
      [211, 381],
      [209, 311],
      [205, 251],
      [198, 206],
      [184, 178]
    ],
    oog: [214, 140, 8.8],
    boven: [
      [72, 176],
      [96, 162],
      [130, 150],
      [160, 142],
      [180, 141],
      [186, 152],
      [180, 162],
      [128, 169]
    ],
    beneden: [
      [80, 177.6],
      [128, 170.4],
      [180, 163],
      [180, 171],
      [156, 176],
      [116, 178.6]
    ],
    mond: [
      [74, 176.8],
      [128, 169.8],
      [192, 159]
    ],
    basis: [180, 142, 174],
    vleugel: [
      [300, 448],
      [680, 516]
    ],
    wdik: 1.16,
    knip: 0.3,
    staartf: () => {},
    richt: zwemricht(222, 138, 236, 280),
    zit: c => {
      rietkant(
        c,
        [
          [694, 150, 10, 16],
          [736, 70, 11, 22],
          [774, 190, 10, 10],
          [24, 200, 10, -10],
          [60, 290, 8, -14]
        ],
        520
      );
      rimpels(c, 440, 580, 60);
    },
    voor: c => {
      spiegel(c, 560, { lijf: [206, 708], midden: [460, 290], a: 0.5 });
      plomp(c, 90, 700, 60, 0.3, '#7f9a4e');
      plomp(c, 700, 726, 64, 2.7, '#6f8d47');
    },
    kleed: {}
  },
  blauwereiger: {
    decor: water,
    broek: 0,
    romp: [
      [148, 122],
      [159, 101],
      [186, 87],
      [217, 88],
      [241, 104],
      [251, 128],
      [246, 158],
      [238, 192],
      [241, 228],
      [260, 258],
      [292, 276],
      [336, 282],
      [388, 292],
      [442, 316],
      [497, 352],
      [549, 397],
      [591, 441],
      [608, 468],
      [586, 488],
      [530, 492],
      [460, 487],
      [390, 471],
      [335, 443],
      [288, 404],
      [252, 357],
      [220, 307],
      [203, 259],
      [199, 215],
      [204, 178],
      [197, 160],
      [169, 150]
    ],
    oog: [184, 120, 7.8],
    boven: [
      [22, 158],
      [60, 144],
      [104, 130],
      [140, 118],
      [158, 114],
      [168, 124],
      [162, 138],
      [90, 150]
    ],
    beneden: [
      [32, 159.6],
      [90, 151.4],
      [162, 139],
      [162, 149],
      [132, 155],
      [76, 160]
    ],
    mond: [
      [24, 158.8],
      [90, 150.8],
      [180, 135]
    ],
    basis: [158, 112, 152],
    vleugel: [
      [286, 334],
      [616, 502]
    ],
    wdik: 1.16,
    rugrand: 40,
    knip: 0.6,
    staart: { van: [556, 462], naar: [652, 520], dik: 1.5 },
    richt: [
      [170, 110, [0.9, 0.2]],
      [200, 90, [1, 0.1]],
      [226, 120, [0.8, 0.6]],
      [246, 140, [0.2, 0.98]],
      [220, 200, [0.05, 1]],
      [222, 280, [0.4, 0.92]],
      [262, 330, [0.6, 0.8]],
      [320, 300, [0.86, 0.5]],
      [420, 330, [0.85, 0.52]],
      [540, 430, [0.78, 0.62]],
      [380, 440, [0.92, 0.4]],
      [500, 480, [0.97, 0.2]]
    ],
    zit: c => {
      rietkant(
        c,
        [
          [680, 60, 11, 18],
          [722, 140, 10, 26],
          [764, 30, 12, 10],
          [22, 300, 10, -10],
          [58, 380, 8, -14]
        ],
        600
      );
      rimpels(c, 470, 660, 80);
    },
    voet: (c, kl) => {
      for (const [P, f] of [
        [
          [
            [470, 480],
            [490, 560],
            [480, 700]
          ],
          0.74
        ],
        [
          [
            [400, 474],
            [410, 566],
            [396, 710]
          ],
          1
        ]
      ]) {
        const k = kl.map(v => v * f);
        buis(c, [P[1], [P[1][0] - 4, 630], P[2]], 12, 12, k);
        buis(c, [P[0], [P[0][0] + 6, 520], P[1]], 17, 13, k);
        bes(c, P[1][0], P[1][1], 8.4, k);
      }
    },
    poot: '#8d7658',
    voor: c => {
      spiegel(c, 652, { lijf: [384, 410], midden: [440, 60], a: 0.46, diep: 130, n: 60 });
      for (const [x, y, w] of [
        [396, 652, 24],
        [482, 648, 22]
      ])
        for (const [r, a] of [
          [1, 0.9],
          [1.7, 0.5],
          [2.6, 0.3]
        ]) {
          c.strokeStyle = `rgba(255,254,242,${a})`;
          c.lineWidth = 2;
          c.beginPath();
          c.ellipse(x, y, w * r, 5 * r, 0, 0, 7);
          c.stroke();
        }
      plomp(c, 120, 720, 66, 0.4, '#7f9a4e');
      plomp(c, 680, 726, 72, 2.6, '#6f8d47');
      plompbloem(c, 206, 712, 0.9);
    },
    kleed: {}
  }
});
{
  const lijf = o => [
    [200, 190, o.kop, 1.4],
    [240, 190, o.kop, 1.4],
    [220, 250, o.kop, 1.3],
    [230, 320, o.hals || o.kop, 1.3],
    [200, 440, o.borst, 1.5],
    [180, 500, o.borst, 1.4],
    [260, 430, o.borst2 || o.borst, 1.2],
    [340, 400, o.rug, 1.3],
    [450, 410, o.rug, 1.4],
    [560, 420, o.rug, 1.4],
    [640, 450, o.stuit || o.rug, 1.4],
    [330, 500, o.flank, 1.4],
    [440, 520, o.flank, 1.5],
    [540, 530, o.flank, 1.4],
    [630, 510, o.stuit || o.flank, 1.3]
  ];
  // fijne golflijntjes op de flank van de woerd
  const golfjes = (c, P, kl, n, a) => {
    const inn = stuk(P),
      X = P.map(p => p[0]),
      Y = P.map(p => p[1]);
    for (let i = 0, t = 0; i < n && t < n * 9; t++) {
      const x = rr(Math.min(...X), Math.max(...X)),
        y = rr(Math.min(...Y), Math.max(...Y));
      if (!inn(x, y)) continue;
      i++;
      c.strokeStyle = css(hex(kl), a * rr(0.5, 1));
      c.lineWidth = rr(0.5, 1.1);
      c.beginPath();
      c.moveTo(x, y - 6);
      c.quadraticCurveTo(x + rr(2, 5), y, x + rr(-1, 1), y + 6);
      c.stroke();
    }
  };
  const spiegelw = (a, d, r, blauw, o = {}) =>
    gewoon(a, d, r, {
      arm: {
        links: blauw,
        rechts: mixh(blauw, '#191a26', 0.45),
        rand: mixh(blauw, '#7a86c4', 0.3),
        kleurT: t => (t > 0.95 ? hex('#f5f3ec') : t > 0.88 ? hex('#1d1c22') : t < 0.6 ? hex(d) : t < 0.645 ? hex('#1d1c22') : null)
      },
      ...o
    });
  const FLANK = [
    [210, 470],
    [262, 440],
    [330, 442],
    [420, 462],
    [520, 480],
    [596, 492],
    [586, 530],
    [520, 570],
    [420, 594],
    [300, 592],
    [226, 560]
  ];
  Object.assign(SOORT.wildeeend.kleed, {
    m: {
      dons: 0.84,
      veld: lijf({ kop: '#1f5b40', borst: '#5a3222', rug: '#8f8678', flank: '#cfccc4', stuit: '#1f2024' }),
      vlek: [
        [
          [
            [150, 150],
            [320, 150],
            [322, 330],
            [250, 334],
            [186, 322],
            [150, 290]
          ],
          (x, y) =>
            mix(
              mix(hex('#17503a'), hex('#2f8a5c'), klem(0.5 + Math.sin(x * 0.03 + y * 0.022) * 0.5)),
              hex('#2c3f7c'),
              klem((y - 250) / 90) * 0.6 + klem((x - 270) / 40) * 0.25
            ),
          3,
          1
        ],
        [
          [
            [180, 318],
            [230, 334],
            [304, 326],
            [316, 342],
            [280, 356],
            [222, 354],
            [180, 338]
          ],
          '#f5f2ea',
          3,
          1
        ],
        [
          [
            [176, 344],
            [220, 358],
            [290, 358],
            [320, 372],
            [300, 430],
            [250, 486],
            [200, 546],
            [160, 540],
            [140, 480],
            [146, 420]
          ],
          '#5f3423',
          6,
          1
        ],
        [
          [
            [596, 420],
            [660, 430],
            [712, 456],
            [700, 500],
            [640, 548],
            [590, 560],
            [580, 510],
            [600, 470]
          ],
          '#1c1d22',
          6,
          1
        ]
      ],
      na: c => golfjes(c, FLANK, '#77736b', 1500, 0.4),
      over: (c, e) => {
        veren(
          c,
          [
            [236, 446],
            [300, 436],
            [390, 452],
            [480, 474],
            [566, 490],
            [580, 516],
            [520, 530],
            [420, 528],
            [320, 520],
            [250, 500]
          ],
          '#d6d3cb',
          [0.99, 0.08],
          { lang: 22, aantal: 2400, a: 0.72 }
        );
        golfjes(
          c,
          [
            [250, 450],
            [390, 456],
            [560, 492],
            [560, 520],
            [400, 524],
            [260, 500]
          ],
          '#77736b',
          700,
          0.4
        );
        for (const [a, b, r] of [
          [660, 436, 19],
          [682, 441, 16]
        ]) {
          const P = [];
          for (let i = 0; i < 16; i++) {
            const h = 2.2 + i * 0.3,
              q = r * (1.25 - i * 0.045);
            P.push([a + 10 + Math.cos(h) * q, b - 18 + Math.sin(h) * q]);
          }
          buis(c, [[a - 34, b + 10], [a - 14, b + 6], ...P.slice(2)], 9, 3, hex('#1d2026'));
        }
      },
      onder: '#1f2024',
      snavel: ['#d9c04a', '#a68c2c'],
      punt: '#5d5226',
      borstel: '#1c4a36',
      oog: { om: '#173a2c', iris: '#2c1a14', ring: '#2c6a4c' },
      wingschaduw: 0.3,
      w: spiegelw('#a39b8d', '#5b5148', '#c4beb2', '#38497f'),
      staart: { kl: '#e9e6de', rand: '#f8f6f0', buiten: '#f3f0e8' }
    },
    v: {
      vorm: { onder: 0 },
      dons: 0.84,
      veld: lijf({ kop: '#b79a70', borst: '#a5804f', rug: '#7d6243', flank: '#b08e62', stuit: '#8d7150' }),
      vlek: [
        [
          [
            [160, 206],
            [180, 178],
            [214, 162],
            [252, 164],
            [286, 184],
            [300, 214],
            [270, 202],
            [236, 190],
            [200, 194],
            [170, 216]
          ],
          '#5a452e',
          5,
          0.85
        ],
        [
          [
            [170, 238],
            [196, 224],
            [226, 222],
            [262, 226],
            [292, 236],
            [262, 240],
            [226, 236],
            [196, 240],
            [172, 250]
          ],
          '#4a3826',
          3,
          0.85
        ],
        [
          [
            [164, 262],
            [190, 270],
            [206, 300],
            [204, 326],
            [186, 306]
          ],
          '#d6c09a',
          6,
          0.6
        ]
      ],
      na: (c, e) => {
        strepen(c, e, { vak: [150, 160, 330, 400], n: 420, kl: '#5a4229', lang: 9, a: 0.4, dik: 2 });
        schub(
          c,
          [
            [156, 420],
            [180, 366],
            [300, 350],
            [420, 392],
            [600, 420],
            [700, 460],
            [640, 528],
            [560, 574],
            [430, 598],
            [300, 598],
            [200, 566],
            [152, 490]
          ],
          { maat: 21, donker: '#5d4329', licht: '#c9a878', hart: 1, richting: e.richting }
        );
      },
      over: (c, e) =>
        schub(
          c,
          [
            [238, 450],
            [310, 440],
            [400, 458],
            [500, 482],
            [566, 498],
            [560, 530],
            [440, 540],
            [320, 530],
            [246, 500]
          ],
          { maat: 24, donker: '#5d4329', licht: '#d2b283', hart: 1, richting: e.richting }
        ),
      onder: '#c0a47a',
      snavel: ['#c07a3a', '#7b5630'],
      punt: '#8d6a3c',
      borstel: '#a98d64',
      oog: { om: '#4a3826', iris: '#2c1a14', ring: '#d9c39c' },
      wingschaduw: 0.34,
      w: spiegelw('#6d5439', '#4b3b2c', '#c6a678', '#3d4c84', {
        midden: { rand: '#c9a878', randdik: 0.4 },
        groot: { rand: '#c9a878', randdik: 0.36 },
        tert: { rand: '#c9a878', randr: '#c9a878', randdik: 0.3 }
      }),
      staart: { kl: '#a98f69', rand: '#d9c7a2', buiten: '#d9c7a2' }
    },
    j: {
      vorm: {
        romp: [
          [214, 336],
          [213, 300],
          [228, 266],
          [260, 245],
          [298, 243],
          [330, 260],
          [349, 292],
          [351, 330],
          [344, 362],
          [356, 388],
          [396, 402],
          [450, 408],
          [502, 424],
          [542, 452],
          [562, 482],
          [548, 520],
          [506, 562],
          [440, 594],
          [360, 602],
          [288, 590],
          [240, 556],
          [218, 508],
          [218, 456],
          [232, 414],
          [242, 384],
          [232, 362]
        ],
        oog: [268, 304, 12],
        boven: [
          [144, 362],
          [156, 350],
          [178, 342],
          [200, 330],
          [216, 320],
          [228, 322],
          [230, 336],
          [222, 346],
          [184, 356],
          [158, 367]
        ],
        beneden: [
          [158, 368],
          [184, 358],
          [222, 347],
          [218, 358],
          [190, 367],
          [168, 371]
        ],
        mond: [
          [147, 366],
          [184, 357],
          [232, 343]
        ],
        basis: [224, 318, 360],
        vleugel: [
          [330, 440],
          [470, 500]
        ],
        staartf: () => {},
        richt: zwemricht(276, 300, 290, 380).map(([x, y, r]) => (x > 300 && y > 380 ? [250 + (x - 175) * 0.62, y, r] : [x, y, r])),
        voor: c => {
          spiegel(c, 562, { lijf: [240, 520], midden: [385, 180] });
          plomp(c, 86, 706, 62, 0.4, '#7f9a4e');
          plomp(c, 700, 716, 74, 2.6, '#6f8d47');
          plompbloem(c, 752, 684, 1);
        }
      },
      dons: 1.5,
      veld: [
        [240, 340, '#e6c653', 1.3],
        [300, 340, '#e2c04f', 1.3],
        [280, 260, '#4a3a22', 1.4],
        [336, 290, '#4a3a22', 1.3],
        [250, 460, '#e4c65a', 1.5],
        [280, 540, '#e7cf74', 1.4],
        [370, 420, '#4d3c25', 1.4],
        [460, 430, '#4d3c25', 1.5],
        [530, 480, '#4d3c25', 1.4],
        [340, 480, '#8d7134', 1.1],
        [360, 550, '#e0c56a', 1.4],
        [450, 550, '#cfb155', 1.3]
      ],
      vlek: [
        [
          [
            [222, 278],
            [250, 250],
            [296, 240],
            [336, 258],
            [354, 300],
            [344, 330],
            [320, 296],
            [290, 278],
            [250, 280],
            [226, 296]
          ],
          '#46361f',
          5,
          0.95
        ],
        [
          [
            [224, 316],
            [250, 304],
            [284, 300],
            [322, 306],
            [346, 318],
            [318, 318],
            [284, 314],
            [250, 316],
            [228, 328]
          ],
          '#46361f',
          3,
          0.95
        ],
        [
          [
            [396, 446],
            [420, 440],
            [440, 456],
            [420, 470],
            [400, 464]
          ],
          '#e2c55a',
          6,
          0.9
        ],
        [
          [
            [490, 470],
            [514, 466],
            [526, 486],
            [506, 498],
            [488, 488]
          ],
          '#e2c55a',
          6,
          0.85
        ]
      ],
      snavel: ['#7d7468', '#4a443c'],
      punt: '#c98f7c',
      borstel: '#d9b94e',
      oog: { om: '#3a2c1a', iris: '#231611', ring: '#8d7134' }
    }
  });
  // ---- meerkoet
  const koet = (z, o) => ({
    dons: o.dons || 0.9,
    veld: lijf({ kop: o.kop || z, hals: o.hals || o.kop, borst: o.borst || z, borst2: o.borst2, rug: o.rug || z, flank: o.flank || z }).map(
      ([x, y, k, r]) => [x, y < 330 ? y + 80 : y, k, r]
    ),
    vlek: o.vlek || [],
    na: (c, e) => {
      strepen(c, e, { vak: [170, 380, 680, 590], n: 260, kl: o.glans, lang: 20, a: 0.12 });
    },
    over: (c, e) => {
      veren(
        c,
        [
          [230, 446],
          [300, 436],
          [400, 450],
          [520, 480],
          [590, 500],
          [560, 540],
          [420, 544],
          [300, 530],
          [236, 500]
        ],
        o.flank || z,
        [0.99, 0.08],
        { lang: 22, aantal: 2200, a: 0.6 }
      );
      strepen(c, e, { vak: [240, 446, 590, 560], n: 120, kl: o.glans, lang: 20, a: 0.16 });
    },
    snavel: o.snavel,
    punt: o.punt,
    borstel: o.kop || z,
    oog: { om: o.kop || z, iris: o.iris, ring: o.ring },
    wingschaduw: 0.34,
    w: gewoon(o.rug || z, mixh(o.rug || z, '#101014', 0.3), o.vr),
    staart: { kl: mixh(z, '#101014', 0.2), rand: o.vr },
    schild: o.schild
  });
  const bles = (P, k) => c => {
    const L = lijn(P, 1),
      g = c.createLinearGradient(P[0][0] - 20, P[0][1] - 40, P[0][0] + 30, P[0][1] + 20);
    g.addColorStop(0, css(mix(hex(k), [255, 255, 250], 0.4)));
    g.addColorStop(1, css(hex(k).map(v => v * 0.86)));
    c.save();
    c.shadowColor = 'rgba(10,10,14,.5)';
    c.shadowBlur = 4 * K;
    c.shadowOffsetX = K;
    pad(c, L);
    c.fillStyle = g;
    c.fill();
    c.restore();
    c.save();
    pad(c, L);
    c.clip();
    for (let i = 0; i < 60; i++) {
      c.fillStyle = css(R() < 0.5 ? [120, 90, 90] : [255, 255, 255], 0.1);
      c.beginPath();
      c.arc(P[0][0] + rr(-40, 40), P[0][1] + rr(-60, 40), rr(1, 4), 0, 7);
      c.fill();
    }
    c.restore();
  };
  const kuikenvorm = {
    romp: [
      [212, 350],
      [211, 316],
      [225, 286],
      [255, 267],
      [290, 266],
      [319, 282],
      [336, 312],
      [338, 346],
      [334, 374],
      [352, 394],
      [396, 404],
      [450, 412],
      [500, 430],
      [538, 458],
      [554, 486],
      [540, 524],
      [498, 564],
      [434, 594],
      [358, 601],
      [290, 588],
      [244, 556],
      [222, 510],
      [220, 462],
      [230, 424],
      [238, 396],
      [230, 374]
    ],
    oog: [262, 318, 10],
    boven: [
      [158, 356],
      [172, 344],
      [192, 336],
      [212, 330],
      [224, 332],
      [228, 344],
      [222, 352],
      [186, 357]
    ],
    beneden: [
      [165, 358],
      [186, 358],
      [222, 353],
      [220, 362],
      [200, 367],
      [178, 365]
    ],
    mond: [
      [160, 357],
      [186, 357.4],
      [230, 350]
    ],
    basis: [222, 330, 364],
    vleugel: [
      [330, 440],
      [470, 500]
    ],
    staartf: () => {},
    richt: zwemricht(268, 316, 282, 390).map(([x, y, r]) => (x > 300 && y > 380 ? [250 + (x - 175) * 0.62, y, r] : [x, y, r]))
  };
  Object.assign(SOORT.meerkoet.kleed, {
    m: koet('#35363b', {
      kop: '#1b1b20',
      hals: '#212126',
      glans: '#6d7280',
      vr: '#50535c',
      snavel: ['#f7f4ec', '#d8cfc6'],
      punt: '#e8e2da',
      iris: '#a5241c',
      ring: '#2c2c32',
      schild: bles(
        [
          [176, 302],
          [166, 298],
          [170, 276],
          [182, 254],
          [198, 246],
          [206, 256],
          [200, 278],
          [188, 300]
        ],
        '#f6f3eb'
      )
    }),
    j: koet('#6b655c', {
      dons: 1.06,
      kop: '#6f685d',
      hals: '#b9b2a4',
      borst: '#d2ccbf',
      borst2: '#a8a193',
      rug: '#5c574f',
      flank: '#878074',
      glans: '#a39c8f',
      vr: '#7d766b',
      snavel: ['#cfc6b8', '#9c9388'],
      punt: '#8d857a',
      iris: '#5c3a2a',
      ring: '#a59d8f',
      vlek: [
        [
          [
            [176, 330],
            [206, 316],
            [238, 318],
            [256, 346],
            [250, 420],
            [226, 470],
            [190, 500],
            [164, 480],
            [170, 430],
            [186, 384]
          ],
          '#d8d3c7',
          9,
          0.9
        ]
      ]
    }),
    k: {
      vorm: {
        ...kuikenvorm,
        voor: c => {
          spiegel(c, 562, { lijf: [240, 520], midden: [385, 180] });
          plomp(c, 690, 706, 66, 2.9, '#7f9a4e');
          plomp(c, 92, 724, 70, 0.2, '#6f8d47');
        }
      },
      dons: 1.7,
      veld: [
        [250, 300, '#c8502c', 1.4],
        [300, 300, '#c25a2e', 1.2],
        [250, 370, '#e08a3a', 1.4],
        [290, 380, '#d98a3e', 1.3],
        [250, 440, '#46423e', 1.3],
        [300, 450, '#33312f', 1.4],
        [400, 420, '#2f2d2c', 1.5],
        [500, 460, '#2f2d2c', 1.5],
        [360, 540, '#4b4743', 1.4],
        [460, 550, '#4b4743', 1.3]
      ],
      vlek: [
        [
          [
            [222, 296],
            [246, 272],
            [288, 264],
            [318, 282],
            [330, 306],
            [300, 304],
            [268, 298],
            [238, 308]
          ],
          '#5a4a72',
          6,
          0.55
        ]
      ],
      over: (c, e) => {
        for (let i = 0; i < 240; i++) {
          const x = rr(226, 344),
            y = rr(330, 440);
          if (e.M.in(x, y) > 0.5 || e.M.in(x + 8, y) > 0.5)
            pluk(
              c,
              x,
              y,
              Math.atan2(...e.richting(x, y).reverse()) + rr(-0.4, 0.4),
              rr(12, 26),
              hex(['#ee9a3c', '#e2622c', '#f2b85a'][(R() * 3) | 0]),
              0.6,
              0.45,
              3,
              0.4
            );
        }
        for (let i = 0; i < 120; i++) {
          const x = rr(340, 540),
            y = rr(396, 540);
          if (e.M.in(x, y) > 0.5) pluk(c, x, y, rr(-0.3, 0.7), rr(16, 30), hex('#8d8780'), 0.4, 0.4, 3, 0.3);
        }
      },
      snavel: ['#d8402c', '#a82a1e'],
      punt: '#f6f0e4',
      onderpunt: '#f6f0e4',
      borstel: '#c8442a',
      oog: { om: '#5a2a22', iris: '#2a1a16', ring: '#c8644a' },
      schild: bles(
        [
          [226, 334],
          [214, 330],
          [218, 312],
          [232, 296],
          [244, 294],
          [246, 308],
          [238, 326]
        ],
        '#d8402c'
      )
    }
  });
  // ---- waterhoen
  const hoen = o => ({
    dons: o.dons || 0.9,
    vorm: o.vorm,
    veld: [
      [190, 140, o.kop, 1.4],
      [230, 160, o.kop, 1.3],
      [200, 220, o.hals, 1.3],
      [180, 300, o.borst, 1.4],
      [220, 380, o.borst, 1.3],
      [260, 260, o.hals, 1.1],
      [330, 280, o.rug, 1.4],
      [450, 290, o.rug, 1.4],
      [560, 330, o.rug, 1.4],
      [330, 400, o.flank, 1.4],
      [440, 430, o.flank, 1.4],
      [540, 400, o.flank, 1.2],
      [320, 470, o.buik, 1.3],
      [430, 480, o.buik, 1.2]
    ],
    vlek: o.vlek || [],
    na: (c, e) => strepen(c, e, { vak: [160, 220, 560, 490], n: 180, kl: o.glans, lang: 19, a: 0.14 }),
    over: (c, e) => {
      veren(
        c,
        [
          [236, 330],
          [300, 336],
          [390, 362],
          [490, 390],
          [540, 404],
          [500, 440],
          [400, 440],
          [300, 414],
          [244, 376]
        ],
        o.flank,
        [0.98, 0.18],
        { lang: 20, aantal: 1900, a: 0.6 }
      );
      for (let i = 0; i < 9; i++)
        for (let j = 0; j < 12; j++)
          pluk(
            c,
            296 + i * 28 + rr(-8, 8),
            348 + i * 9 + rr(-5, 5) + (i % 2) * 5,
            0.22 + rr(-0.1, 0.1),
            rr(22, 38),
            hex(o.streep),
            0.7,
            0.7,
            4,
            0.12
          );
    },
    onder: '#f4f1e8',
    snavel: o.snavel,
    punt: o.punt,
    onderpunt: o.punt,
    borstel: o.kop,
    oog: { om: o.kop, iris: o.iris, ring: o.ring },
    wingschaduw: 0.36,
    w: gewoon(o.rug, mixh(o.rug, '#15120f', 0.45), o.vr),
    staart: { kl: mixh(o.rug, '#15120f', 0.45), rand: o.rug, buiten: '#f0ede4' },
    poot: o.poot,
    schild: o.schild
  });
  Object.assign(SOORT.waterhoen.kleed, {
    m: hoen({
      kop: '#26272d',
      hals: '#33363e',
      borst: '#474c57',
      flank: '#4a505b',
      buik: '#5b6069',
      rug: '#54442f',
      glans: '#7f8896',
      streep: '#f4f2ea',
      snavel: ['#d23a26', '#a5281a'],
      punt: '#efcf3c',
      iris: '#8d2c1c',
      ring: '#3a3c44',
      vr: '#7a6446',
      poot: '#a0a545',
      schild: bles(
        [
          [162, 180],
          [150, 178],
          [152, 158],
          [164, 136],
          [178, 126],
          [186, 134],
          [182, 154],
          [172, 176]
        ],
        '#d8402a'
      )
    }),
    j: hoen({
      dons: 1.08,
      kop: '#7a6a54',
      hals: '#8d7d66',
      borst: '#a59780',
      flank: '#8f806a',
      buik: '#c2b8a4',
      rug: '#6a553a',
      glans: '#b8a98f',
      streep: '#efe8d6',
      snavel: ['#8f8a5a', '#66603e'],
      punt: '#a39c62',
      iris: '#5a3c2a',
      ring: '#b8a98f',
      vr: '#8d7452',
      poot: '#8f9350',
      vorm: { band: '#8f9350' },
      vlek: [
        [
          [
            [156, 200],
            [184, 204],
            [206, 222],
            [200, 262],
            [172, 270],
            [158, 240]
          ],
          '#dcd3c0',
          9,
          0.85
        ]
      ]
    })
  });
  // ---- fuut
  const nek = (c, wit) =>
    veren(
      c,
      [
        [190, 196],
        [220, 200],
        [236, 250],
        [238, 320],
        [246, 390],
        [240, 460],
        [214, 500],
        [202, 470],
        [208, 400],
        [208, 310],
        [202, 240]
      ],
      wit,
      [0.1, 0.99],
      { lang: 18, aantal: 1500, a: 0.7 }
    );
  const futen = o => ({
    dons: 0.86,
    veld: [
      [200, 110, o.boven || o.kruin, 1.3],
      [240, 112, o.boven || o.kruin, 1.3],
      [200, 170, '#f6f1e6', 1.3],
      [240, 170, '#f4eee2', 1.2],
      [256, 250, o.nek, 1.3],
      [262, 330, o.nek, 1.3],
      [212, 260, '#f7f3ea', 1.4],
      [214, 380, '#f5f0e6', 1.4],
      [220, 480, '#f1ebdf', 1.4],
      [300, 430, o.rug, 1.2],
      [420, 446, o.rug, 1.4],
      [560, 460, o.rug, 1.4],
      [680, 510, o.rug, 1.4],
      [300, 520, o.flank, 1.4],
      [440, 540, o.flank, 1.4],
      [580, 550, o.flank, 1.3]
    ],
    vlek: o.vlek,
    na: (c, e) => strepen(c, e, { vak: [270, 470, 640, 590], n: 170, kl: o.fl, lang: 24, a: 0.3 }),
    over: (c, e) => {
      nek(c, '#f8f4ec');
      veren(
        c,
        [
          [244, 490],
          [320, 478],
          [420, 494],
          [540, 522],
          [600, 540],
          [560, 574],
          [420, 584],
          [290, 570]
        ],
        o.flank,
        [0.99, 0.05],
        { lang: 24, aantal: 2000, a: 0.62 }
      );
      strepen(c, e, { vak: [260, 484, 590, 584], n: 110, kl: o.fl, lang: 26, a: 0.36 });
      o.kraag && o.kraag(c);
    },
    schild: c => {
      const L = lijn(
        [
          [188, 156],
          [196, 151],
          [205, 146],
          [211, 142]
        ],
        0,
        16
      );
      for (const [x, y] of L)
        for (let j = 0; j < 5; j++) pluk(c, x + rr(-2, 2), y + rr(-3, 3), rr(-0.5, 0.2), rr(5, 9), hex('#251d1d'), 0.8, 0.5, 4, 0.25);
    },
    snavel: o.snavel,
    punt: '#e9dccb',
    borstel: '#e9e2d4',
    oog: { om: '#3a2c26', iris: '#b32a1c', ring: '#f3e6d6' },
    wingschaduw: 0.3,
    w: gewoon(o.rug, mixh(o.rug, '#1c1714', 0.4), o.vr, {
      arm: {
        links: mixh(o.rug, '#1c1714', 0.3),
        rechts: mixh(o.rug, '#1c1714', 0.4),
        rand: '#efe9dd',
        randdik: 0.2,
        kleurT: t => (t > 0.82 ? hex('#f4f0e6') : null)
      }
    })
  });
  const teugel = [
    [178, 146],
    [196, 138],
    [212, 134],
    [216, 144],
    [198, 150],
    [182, 156]
  ];
  const kraag = c => {
    for (const [n, k, r0, l, a] of [
      [620, ['#241a18', '#2e2220'], [44, 62], [18, 30], 0.72],
      [900, ['#b2592a', '#c46c34', '#9c4a22'], [26, 48], [18, 28], 0.62]
    ])
      for (let i = 0; i < n; i++) {
        const h = rr(-0.22, 1.72),
          r = rr(...r0),
          x = 224 + Math.cos(h) * r * 1.05,
          y = 150 + Math.sin(h) * r;
        pluk(c, x, y, h * 0.72 + 0.32 + rr(-0.15, 0.15), rr(...l), hex(k[(R() * k.length) | 0]), a, 0.55, 4, 0.2);
      }
    for (const [x0, h0] of [
      [236, -0.62],
      [252, -0.28]
    ])
      for (let i = 0; i < 210; i++) {
        const t = R();
        pluk(
          c,
          x0 + Math.cos(h0) * t * 26 + rr(-9, 9),
          104 + Math.sin(h0) * t * 26 + rr(-6, 10),
          h0 + rr(-0.2, 0.2),
          rr(16, 32),
          hex(R() < 0.7 ? '#211a1a' : '#3a2c28'),
          0.7,
          0.5,
          4,
          0.18
        );
      }
    for (let i = 0; i < 240; i++) pluk(c, rr(198, 236), rr(152, 182), rr(0.2, 1), rr(9, 15), hex('#fbf6ec'), 0.55, 0.45, 4, 0.3);
  };
  Object.assign(SOORT.fuut.kleed, {
    m: futen({
      kruin: '#262021',
      nek: '#5a4a42',
      rug: '#5b4c42',
      flank: '#b58d6c',
      fl: '#7d5236',
      vr: '#8d7a68',
      snavel: ['#d9808a', '#a4525a'],
      vlek: [
        [
          [
            [176, 124],
            [198, 98],
            [240, 92],
            [272, 116],
            [270, 134],
            [240, 126],
            [210, 122],
            [184, 134]
          ],
          '#231d1e',
          4,
          0.96
        ],
        [teugel, '#2a2122', 2.5, 0.9]
      ],
      kraag
    }),
    w: futen({
      kruin: '#3a3433',
      boven: '#f4efe5',
      nek: '#8f8780',
      rug: '#6b625a',
      flank: '#cfc6b8',
      fl: '#97897a',
      vr: '#9c9186',
      snavel: ['#eab0b2', '#cc8488'],
      vlek: [
        [
          [
            [184, 114],
            [206, 96],
            [242, 92],
            [270, 114],
            [276, 160],
            [262, 150],
            [246, 122],
            [216, 112],
            [192, 114]
          ],
          '#39322f',
          4,
          0.95
        ],
        [teugel, '#3a302e', 2.5, 0.85]
      ]
    }),
    j: {
      vorm: {
        ...kuikenvorm,
        romp: kuikenvorm.romp.map(([x, y]) => (y < 400 ? [x + (y < 380 ? -6 : 0), y - (400 - y) * 0.34] : [x, y])),
        oog: [256, 290, 9.6],
        boven: [
          [146, 338],
          [166, 324],
          [190, 314],
          [208, 308],
          [220, 310],
          [224, 322],
          [218, 330],
          [180, 336]
        ],
        beneden: [
          [153, 340],
          [180, 337.4],
          [218, 331],
          [216, 340],
          [196, 345],
          [168, 344]
        ],
        mond: [
          [148, 339],
          [180, 336.8],
          [228, 328]
        ],
        basis: [217, 308, 342],
        voor: c => {
          spiegel(c, 562, { lijf: [240, 520], midden: [385, 180] });
          plomp(c, 90, 700, 60, 0.3, '#7f9a4e');
          plomp(c, 700, 726, 64, 2.7, '#6f8d47');
        }
      },
      dons: 1.45,
      veld: [
        [250, 260, '#efe9dc', 1.4],
        [300, 280, '#efe9dc', 1.4],
        [250, 360, '#f3eee2', 1.4],
        [260, 460, '#e6dfd2', 1.4],
        [400, 430, '#6f665d', 1.5],
        [500, 460, '#6f665d', 1.4],
        [340, 520, '#d5cdbf', 1.4],
        [450, 550, '#c2b9ab', 1.3]
      ],
      over: (c, e) => {
        const S2 = [
          [
            [226, 270],
            [252, 246],
            [292, 240],
            [324, 262],
            [336, 310],
            [346, 370],
            [372, 410]
          ],
          [
            [238, 278],
            [264, 262],
            [296, 264],
            [314, 292],
            [318, 340],
            [322, 392],
            [346, 430],
            [420, 442],
            [510, 462]
          ],
          [
            [262, 306],
            [284, 320],
            [294, 352],
            [296, 396],
            [306, 446],
            [350, 474],
            [430, 484],
            [500, 500]
          ],
          [
            [222, 304],
            [236, 326],
            [254, 344],
            [266, 376],
            [268, 420],
            [278, 470],
            [320, 512]
          ],
          [
            [356, 404],
            [420, 414],
            [480, 428],
            [536, 462]
          ]
        ];
        for (const P of S2) {
          const u = lijn(P, 0, 30);
          u.forEach((p, i) => {
            const q = u[Math.min(u.length - 1, i + 1)],
              o = u[Math.max(0, i - 1)],
              h = Math.atan2(q[1] - o[1], q[0] - o[0]);
            for (let j = 0; j < 7; j++) {
              const x = p[0] + rr(-5, 5),
                y = p[1] + rr(-5, 5);
              if (e.M.in(x, y) > 0.5) pluk(c, x, y, h + rr(-0.2, 0.2), rr(9, 16), hex(R() < 0.7 ? '#2b2524' : '#4a403c'), 0.75, 0.5, 4, 0.2);
            }
          });
        }
      },
      snavel: ['#d8b4aa', '#8f716c'],
      punt: '#f4ece0',
      borstel: '#e2dacb',
      oog: { om: '#2b2524', iris: '#4a2a20', ring: '#e8e0d2' }
    }
  });
  // ---- blauwe reiger
  const reiger = o => ({
    dons: o.dons || 0.94,
    veld: [
      [180, 98, o.kruin, 1.3],
      [226, 110, o.kop, 1.3],
      [180, 142, o.kop, 1.2],
      [220, 200, o.hals, 1.4],
      [220, 270, o.hals, 1.4],
      [250, 320, o.hals, 1.3],
      [320, 300, o.rug, 1.4],
      [420, 330, o.rug, 1.4],
      [520, 400, o.rug, 1.4],
      [590, 460, o.rug, 1.3],
      [320, 400, o.buik, 1.4],
      [420, 450, o.buik, 1.4],
      [520, 480, o.buik, 1.2]
    ],
    vlek: o.vlek,
    na: (c, e) => {
      for (let i = 0; i < 150; i++) {
        const t = R(),
          y = 170 + t * 190,
          x = 207 + Math.sin((y - 170) * 0.012) * 6 + t * t * 44 + rr(-5, 9);
        pluk(c, x, y, 1.45 - t * 0.5, rr(11, 20), hex(o.streep), o.sa || 0.75, 0.9, 3, 0.12);
      }
    },
    over: (c, e) => {
      for (let i = 0; i < 16; i++) {
        const t = i / 15;
        pen(c, [232 + t * 52, 318 + t * 64], [262 + t * 60 + rr(-8, 8), 408 + t * 62 + rr(-10, 10)], rr(-8, 8), 4.6, {
          links: hex(o.pluim),
          rechts: hex(o.pluim).map(v => v * 0.86),
          rand: hex('#ffffff'),
          randdik: 0.2,
          punt: 0.2,
          spits: 1.1,
          schaduw: 0.22
        });
      }
      if (o.sier)
        for (let i = 0; i < 13; i++) {
          const t = i / 12;
          pen(c, [330 + t * 120, 296 + t * 44], [430 + t * 130, 372 + t * 80 + rr(-10, 10)], rr(-8, 8), 5, {
            links: hex('#dfe2e2'),
            rechts: hex('#c2c7ca'),
            rand: hex('#f6f6f2'),
            randdik: 0.24,
            punt: 0.2,
            spits: 1.1,
            schaduw: 0.26
          });
        }
    },
    schild: c => {
      for (const [L, w] of o.kuif) {
        const u = lijn(L, 0, 24);
        u.forEach((p, i) => {
          const q = u[Math.min(u.length - 1, i + 1)],
            b = u[Math.max(0, i - 1)],
            t = i / u.length;
          for (let j = 0; j < 5; j++)
            pluk(
              c,
              p[0] + rr(-1, 1) * w * (1 - t),
              p[1] + rr(-1, 1) * w * (1 - t),
              Math.atan2(q[1] - b[1], q[0] - b[0]) + rr(-0.1, 0.1),
              rr(10, 18),
              hex(o.kuifkl),
              0.8,
              0.6,
              3,
              0.12
            );
        });
      }
    },
    snavel: o.snavel,
    punt: o.punt,
    borstel: o.kop,
    oog: { om: o.om, iris: '#e2c23c', ring: o.ring },
    wingschaduw: 0.4,
    w: gewoon(o.rug, o.slag, o.vr, {
      groot: { links: mixh(o.rug, '#ffffff', 0.12), rechts: o.rug },
      hand: { links: '#26272d', rechts: '#1b1c21', rand: '#3f424b' },
      duim: { links: o.duim, rand: o.duim }
    }),
    staart: { kl: mixh(o.rug, '#5b6068', 0.3), rand: o.vr },
    poot: o.poot
  });
  Object.assign(SOORT.blauwereiger.kleed, {
    m: reiger({
      kruin: '#f7f4ec',
      kop: '#f6f3eb',
      hals: '#ebe6dc',
      rug: '#8f969e',
      buik: '#eeebe4',
      streep: '#23242c',
      pluim: '#f2efe8',
      sier: 1,
      kuifkl: '#1d1e26',
      kuif: [
        [
          [
            [178, 100],
            [208, 96],
            [240, 106],
            [270, 134],
            [306, 172],
            [334, 196]
          ],
          7
        ],
        [
          [
            [196, 98],
            [228, 102],
            [256, 124],
            [284, 160],
            [308, 194]
          ],
          5
        ]
      ],
      snavel: ['#e2b266', '#c07f3c'],
      punt: '#a8773e',
      om: '#8d8a5c',
      ring: '#c9c08a',
      slag: '#6a7078',
      vr: '#aab0b6',
      duim: '#1f2027',
      poot: '#8d7658',
      vlek: [
        [
          [
            [300, 330],
            [330, 340],
            [420, 420],
            [480, 470],
            [440, 480],
            [370, 450],
            [310, 400]
          ],
          '#2a2b33',
          9,
          0.4
        ]
      ]
    }),
    j: reiger({
      dons: 1.06,
      kruin: '#7d8086',
      kop: '#b9b8b4',
      hals: '#b0aca5',
      rug: '#84878b',
      buik: '#d6d2ca',
      streep: '#4a4a4f',
      sa: 0.62,
      pluim: '#cfccc5',
      kuifkl: '#55575e',
      kuif: [
        [
          [
            [196, 98],
            [226, 100],
            [250, 116],
            [270, 138]
          ],
          6
        ]
      ],
      snavel: ['#a3946c', '#5c564c'],
      punt: '#5a5349',
      om: '#77765a',
      ring: '#a5a488',
      slag: '#66696e',
      vr: '#a09d96',
      duim: '#5b5d63',
      poot: '#7d7564',
      vlek: [
        [
          [
            [160, 104],
            [184, 90],
            [218, 88],
            [244, 106],
            [250, 126],
            [222, 116],
            [190, 108],
            [166, 116]
          ],
          '#6f7279',
          5,
          0.85
        ]
      ]
    })
  });
  // ook voor de andere eenden
  Object.assign(HULP6, { lijf, golfjes, spiegelw, FLANK, reiger6: reiger });
  Object.assign(HULP6, { futen6: futen });
}
