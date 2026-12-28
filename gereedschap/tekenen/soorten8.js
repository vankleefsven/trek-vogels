// Achtste groep, in en langs het riet: blauwborst, bruine kiekendief, lepelaar, watersnip en ooievaar.
// Achtergrond: een rietkraag met pluimen, ver uit focus, met ondiep water en natte oever ervoor.
function moeras(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.66;
  zaad = 37;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#e9eee0'],
    [0.4, '#eee6c4'],
    [1, '#cdbf88']
  ]);
  const zon = c.createRadialGradient(B * 0.3, h * 0.2, 0, B * 0.3, h * 0.2, B * 0.62);
  zon.addColorStop(0, 'rgba(255,248,222,.95)');
  zon.addColorStop(1, 'rgba(255,248,222,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h);
  // drie lagen riet: hoe dichterbij, hoe scherper en groener
  c.lineCap = 'round';
  for (const [n, waas, y0, l0, kl, a, w] of [
    [90, 15, 0.98, 330, ['#cdbb80', '#b9b474', '#d8c890'], 0.4, 13],
    [120, 8, 1, 390, ['#b9a765', '#9fa75f', '#d3c085', '#8d9b55'], 0.34, 7],
    [46, 4.5, 1.02, 470, ['#a99a58', '#8a9c50', '#cbb878'], 0.36, 5]
  ]) {
    c.filter = `blur(${waas * s}px)`;
    for (let i = 0; i < n; i++) {
      const x = rr(-30, 830),
        l = l0 * rr(0.62, 1.08) * (0.86 + 0.16 * Math.sin(x * 0.009 + n)),
        b = rr(-34, 34),
        k2 = hex(kl[(R() * kl.length) | 0]),
        y = h * y0;
      c.strokeStyle = css(k2, a * rr(0.6, 1.3));
      c.lineWidth = w * rr(0.6, 1.2) * s;
      c.beginPath();
      c.moveTo(x * s, y);
      c.quadraticCurveTo((x + b * 0.3) * s, y - l * 0.6 * s, (x + b) * s, y - l * s);
      c.stroke();
      if (i % 3 === 0) {
        // pluim
        c.fillStyle = css(hex(['#a5835a', '#8d6f4e', '#bda074'][(R() * 3) | 0]), a * 1.2);
        c.beginPath();
        c.ellipse((x + b * 1.15) * s, y - (l + 20) * s, 9 * s, 34 * s, b * 0.012, 0, 7);
        c.fill();
      }
      if (i % 2) {
        const r = R() < 0.5 ? -1 : 1,
          q = rr(0.3, 0.75);
        c.beginPath();
        c.moveTo((x + b * q * q) * s, y - l * q * s);
        c.quadraticCurveTo((x + r * 40) * s, y - (l * q + 60) * s, (x + r * 84) * s, y - (l * q + rr(-10, 50)) * s);
        c.stroke();
      }
    }
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#aaa871'],
    [0.2, '#a3b596'],
    [0.6, '#8fae9c'],
    [1, '#7a9a78']
  ]);
  c.save();
  c.beginPath();
  c.rect(0, h, B, H2);
  c.clip();
  c.filter = `blur(${9 * s}px)`;
  for (let i = 0; i < 44; i++) {
    c.fillStyle = css(hex(['#8f9a5c', '#c4b77c', '#7c9460'][(R() * 3) | 0]), rr(0.12, 0.36));
    c.fillRect(rr(-20, 820) * s, h, rr(6, 24) * s, rr(30, 130) * s);
  }
  c.filter = `blur(${3 * s}px)`;
  for (let i = 0; i < 130; i++) {
    const y = R() ** 1.4;
    c.fillStyle = R() < 0.6 ? `rgba(255,252,232,${rr(0.08, 0.34)})` : `rgba(58,84,64,${rr(0.06, 0.18)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + 6 * s + y * (H2 - h), (24 + y * 100) * rr(0.5, 1.2) * s, (1 + y * 4) * s, 0, 0, 7);
    c.fill();
  }
  c.restore();
  c.filter = `blur(${5 * s}px)`;
  c.fillStyle = 'rgba(96,98,54,.4)';
  c.fillRect(-20, h - 4 * s, B + 40, 9 * s);
  c.filter = 'none';
  vul(0, H2, [
    [0, 'rgba(255,250,236,.2)'],
    [0.6, 'rgba(255,250,236,.06)'],
    [1, 'rgba(60,80,40,.14)']
  ]);
  return k;
}
// scherp riet naast de vogel: L = [[x voet, top y, dikte, overhellen, pluim], ...]
const riet8 = (c, L, voet = 790) => {
  for (const [x, top, w, h, pluim] of L) {
    const kl = hex(['#c6b27a', '#b7b06e', '#cdb988'][(R() * 3) | 0]);
    stengel(c, [x, voet], [x + h, top], w, kl);
    for (const [f, s, l] of [
      [0.36, 1, 92],
      [0.56, -1, 104],
      [0.74, 1, 84]
    ]) {
      const q = 1 - f,
        px = x + h * q,
        py = voet - (voet - top) * q,
        z = s * (h < 0 ? -1 : 1);
      blad(
        c,
        [
          [px, py],
          [px + z * l * 0.42, py - l * 0.62],
          [px + z * l, py - l * 0.34]
        ],
        6.4,
        hex(R() < 0.5 ? '#94a35a' : '#a9b069')
      );
    }
    if (pluim)
      for (let i = 0; i < 210; i++) {
        const t = R(),
          s = rr(-1, 1);
        pluk(
          c,
          x + h + s * 16 * Math.sin(Math.PI * Math.min(1, t * 0.8 + 0.12)) + t * 7,
          top + 12 - t * 78,
          -1.57 + s * 0.6 + 0.2,
          rr(12, 26),
          hex(['#8b6b4c', '#a5845c', '#765a42', '#bd9d72'][(R() * 4) | 0]),
          0.62,
          0.8,
          3,
          0.3
        );
      }
  }
};
// natte oever: een lage bult modder met glans, plukjes en steeltjes
function oever(c, P) {
  const u = lijn(P, 0, 30);
  c.save();
  c.beginPath();
  c.moveTo(-20, 800);
  u.forEach(p => c.lineTo(...p));
  c.lineTo(820, 800);
  c.closePath();
  const y0 = Math.min(...P.map(p => p[1])),
    g = c.createLinearGradient(0, y0, 0, 780);
  g.addColorStop(0, '#a08c68');
  g.addColorStop(0.25, '#7d6b4c');
  g.addColorStop(1, '#554a35');
  c.fillStyle = g;
  c.shadowColor = 'rgba(40,34,20,.4)';
  c.shadowBlur = 6 * K;
  c.fill();
  c.shadowColor = 'transparent';
  c.clip();
  for (let i = 0; i < 1500; i++) {
    const x = rr(-10, 810),
      y = rr(y0, 780);
    c.fillStyle = css(hex(['#c0ab82', '#5b4c34', '#8d7a58', '#3f3626', '#d8c9a4'][(R() * 5) | 0]), rr(0.12, 0.42));
    c.beginPath();
    c.ellipse(x, y, rr(2, 13), rr(0.8, 3), rr(-0.15, 0.15), 0, 7);
    c.fill();
  }
  for (let i = 0; i < 24; i++) {
    lens(c, rr(0, 800), rr(y0 + 20, 760), rr(20, 70), rr(2, 6), [226, 232, 214], rr(0.16, 0.4));
  }
  c.restore();
}
// smal wilgenblad met grijze onderkant
const wilg = (c, L) => {
  for (const [x, y, h, l] of L) loof(c, [x, y], h, l, l * 0.13, hex(R() < 0.5 ? '#8ea05a' : '#a3b079'));
};
// een lepelsnavel langs de lijn a (kop) -> b (punt), breed[i] = halve breedte op plek t
const lepel = (a, b, maat = 1) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]),
    ux = (b[0] - a[0]) / L,
    uy = (b[1] - a[1]) / L,
    pt = (t, v) => [a[0] + ux * L * t - uy * v, a[1] + uy * L * t + ux * v],
    B = [
      [0, 15],
      [0.14, 13],
      [0.34, 9.6],
      [0.56, 8.6],
      [0.72, 12],
      [0.84, 18.6],
      [0.93, 18],
      [0.985, 10]
    ];
  return {
    pt,
    boven: [...B.map(([t, v]) => pt(t, v * maat)), pt(1, 0), ...[...B].reverse().map(([t]) => pt(t, -1.5))],
    beneden: [...B.map(([t, v]) => pt(t * 0.985, -v * maat)), pt(0.985, 0), ...[...B].reverse().map(([t]) => pt(t * 0.985, 1))],
    mond: [pt(0.96, 0), pt(0.6, 0.6), pt(0.3, 0), pt(-0.06, 0)]
  };
};
{
  const SN = { s: [350, 288], t: [676, 428], b: [440, 508], h: [250, 226], n: [280, 316] },
    OO = { s: [330, 262], t: [610, 450], b: [430, 452], h: [240, 100], n: [276, 226] },
    LE = { s: [330, 276], t: [640, 432], b: [440, 462], h: [226, 124], n: [254, 270] },
    KD = { s: [330, 190], t: [560, 480], b: [330, 500], h: [264, 116], n: [270, 214] },
    BB = SOORT.heggenmus,
    LB = lepel([196, 126], [84, 318]),
    LJ = lepel([196, 126], [96, 298], 0.94);
  Object.assign(SOORT, {
    blauwborst: {
      romp: [
        [138, 152],
        [146, 118],
        [172, 92],
        [210, 82],
        [246, 92],
        [270, 120],
        [288, 158],
        [322, 200],
        [372, 250],
        [418, 316],
        [452, 386],
        [474, 440],
        [476, 464],
        [450, 484],
        [402, 498],
        [342, 504],
        [280, 494],
        [226, 462],
        [184, 408],
        [158, 344],
        [146, 284],
        [140, 232],
        [136, 192]
      ],
      oog: [190, 142, 11],
      ...FIJN,
      boven: [
        [95, 170.4],
        [111, 161.4],
        [131, 153.6],
        [150, 149],
        [156, 157],
        [152, 166],
        [119, 169.4]
      ],
      beneden: [
        [99, 171.8],
        [119, 170.2],
        [152, 165.6],
        [153, 172],
        [134, 175.6],
        [114, 174.4]
      ],
      mond: [
        [96, 171.2],
        [119, 170.2],
        [158, 163]
      ],
      basis: [151, 149, 178],
      vleugel: [
        [230, 266],
        [482, 506]
      ],
      wdik: 1.4,
      staart: { van: [442, 458], naar: [644, 640], dik: 1.06 },
      onder: [
        [384, 498],
        [432, 484],
        [464, 482],
        [498, 508],
        [530, 542],
        [488, 534],
        [444, 516]
      ],
      broek: [320, 494],
      poten: [
        [
          [322, 498],
          [306, 604]
        ],
        [
          [280, 486],
          [244, 612]
        ]
      ],
      poot: '#4f4238',
      pootw: 8,
      decor: moeras,
      zit: c => {
        riet8(c, [
          [700, 96, 13, 26, 1],
          [762, 210, 11, 10],
          [28, 330, 10, -16]
        ]);
        tak(
          c,
          [
            [-20, 668],
            [130, 632],
            [310, 616],
            [520, 634],
            [820, 566]
          ],
          34,
          22,
          hex('#7c6f58'),
          { knoop: [0.24, 0.6], mos: ['#b3b583', '#c9c79c'], grens: 1.1 }
        );
        tak(
          c,
          [
            [560, 630],
            [620, 690],
            [650, 780]
          ],
          12,
          8,
          hex('#8a7a5c')
        );
        tak(
          c,
          [
            [96, 640],
            [66, 560],
            [70, 470]
          ],
          10,
          5,
          hex('#8a7a5c')
        );
        wilg(c, [
          [70, 474, -1.4, 92],
          [68, 520, -2.4, 84],
          [66, 556, -0.7, 80],
          [80, 604, -2.7, 74],
          [592, 660, 0.5, 90],
          [630, 706, 0.9, 86],
          [622, 694, 2.5, 80],
          [560, 626, 2.2, 70],
          [742, 588, 0.7, 84]
        ]);
      },
      kleed: {}
    },
    kiekendief: {
      decor: moeras,
      romp: [
        [214, 128],
        [220, 98],
        [242, 76],
        [274, 68],
        [304, 80],
        [324, 106],
        [336, 140],
        [362, 176],
        [406, 218],
        [452, 274],
        [490, 334],
        [518, 400],
        [536, 454],
        [530, 488],
        [494, 514],
        [440, 536],
        [378, 540],
        [320, 520],
        [278, 478],
        [250, 418],
        [236, 352],
        [231, 288],
        [232, 236],
        [236, 196],
        [228, 166],
        [218, 148]
      ],
      oog: [251, 116, 10.8],
      boven: [
        [187, 163],
        [181, 150],
        [186, 132],
        [199, 119],
        [216, 113],
        [227, 119],
        [226, 132],
        [207, 137],
        [195, 146]
      ],
      beneden: [
        [195, 148.6],
        [208, 139.6],
        [226, 134],
        [229, 142],
        [215, 149],
        [203, 152]
      ],
      mond: [
        [194, 146],
        [208, 138],
        [240, 134]
      ],
      basis: [221, 112, 146],
      vleugel: [
        [312, 196],
        [600, 612]
      ],
      wdik: 1.22,
      rugrand: 50,
      knip: 0.72,
      staart: { van: [494, 478], naar: [668, 716], dik: 1.06 },
      broek: 0,
      poot: '#dfae34',
      zit: c => {
        riet8(c, [
          [90, 150, 13, -26, 1],
          [36, 260, 11, -14],
          [724, 120, 13, 22, 1],
          [768, 250, 11, 8]
        ]);
        paal(c, 366, 662, 178, { kl: '#978a74' });
      },
      voet: (c, kl) => {
        for (const [P, ver] of [
          [
            [
              [420, 512],
              [420, 600],
              [410, 662]
            ],
            1
          ],
          [
            [
              [352, 510],
              [354, 604],
              [340, 668]
            ],
            0
          ]
        ])
          stelt(c, P, kl, 15, { ver, teen: 0.86 });
      },
      voor: c =>
        gras(
          c,
          [
            [-10, 290, 772, 60, 150],
            [460, 810, 772, 60, 150],
            [250, 500, 780, 30, 70]
          ],
          ['#a9a862', '#93a35a', '#c0b478', '#7f9450']
        ),
      kleed: {}
    },
    lepelaar: {
      decor: moeras,
      broek: 0,
      geo: LE,
      richt: steltricht(LE.h, LE.n, LE.s, LE.t, LE.b),
      romp: [
        [180, 132],
        [188, 100],
        [214, 80],
        [246, 82],
        [270, 104],
        [278, 138],
        [272, 176],
        [264, 212],
        [272, 242],
        [304, 258],
        [360, 260],
        [430, 278],
        [504, 312],
        [570, 356],
        [624, 404],
        [648, 434],
        [630, 454],
        [572, 464],
        [496, 476],
        [416, 476],
        [344, 454],
        [288, 414],
        [250, 362],
        [228, 306],
        [220, 256],
        [224, 212],
        [230, 176],
        [220, 156],
        [196, 150]
      ],
      oog: [218, 118, 7.8],
      ...LB,
      basis: [194, 110, 150],
      vleugel: [
        [318, 296],
        [640, 470]
      ],
      wdik: 1.24,
      rugrand: 56,
      knip: 0.6,
      staart: { van: [580, 428], naar: [682, 478], dik: 1.5 },
      zit: c => {
        riet8(
          c,
          [
            [716, 90, 13, 24, 1],
            [764, 190, 11, 14],
            [30, 380, 10, -12]
          ],
          640
        );
        rimpels(c, 520, 660, 60);
      },
      voet: (c, kl) => {
        for (const [P, f] of [
          [
            [
              [486, 466],
              [510, 566],
              [488, 712]
            ],
            0.74
          ],
          [
            [
              [414, 466],
              [430, 572],
              [404, 720]
            ],
            1
          ]
        ]) {
          const k = kl.map(v => v * f);
          buis(c, [P[1], [(P[1][0] + P[2][0]) / 2 - 2, 640], P[2]], 13, 13, k);
          buis(c, [P[0], [(P[0][0] + P[1][0]) / 2 + 3, 520], P[1]], 18, 14, k);
          bes(c, P[1][0], P[1][1], 9.4, k);
        }
      },
      poot: '#26252a',
      voor: c => {
        spiegel(c, 656, { lijf: [398, 418], midden: [450, 60], a: 0.46, diep: 130, n: 60 });
        for (const [x, y, w] of [
          [414, 656, 24],
          [498, 652, 22]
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
      },
      kleed: {}
    },
    watersnip: {
      decor: moeras,
      broek: 0,
      geo: SN,
      richt: steltricht(SN.h, SN.n, SN.s, SN.t, SN.b),
      romp: [
        [194, 234],
        [202, 200],
        [228, 174],
        [262, 168],
        [294, 182],
        [314, 212],
        [334, 240],
        [380, 258],
        [440, 272],
        [510, 300],
        [580, 342],
        [644, 392],
        [682, 424],
        [664, 440],
        [606, 456],
        [540, 480],
        [470, 502],
        [396, 508],
        [328, 488],
        [276, 446],
        [246, 392],
        [234, 340],
        [232, 296],
        [218, 266],
        [202, 252]
      ],
      oog: [250, 210, 10.6],
      boven: [
        [44, 398],
        [84, 344],
        [132, 286],
        [180, 234],
        [198, 218],
        [208, 228],
        [204, 242],
        [138, 298],
        [90, 354]
      ],
      beneden: [
        [48, 400],
        [92, 355],
        [140, 299],
        [205, 242],
        [210, 254],
        [192, 262],
        [144, 308],
        [94, 362]
      ],
      mond: [
        [45, 399.6],
        [91, 354.6],
        [139, 298.6],
        [214, 236]
      ],
      basis: [204, 222, 262],
      vleugel: [
        [330, 316],
        [670, 452]
      ],
      wdik: 1.2,
      rugrand: 44,
      knip: 0.6,
      staart: { van: [580, 408], naar: [714, 470], dik: 1.6 },
      zit: c => {
        riet8(
          c,
          [
            [744, 160, 12, 20, 1],
            [786, 270, 10, 8],
            [36, 180, 11, -18]
          ],
          700
        );
        oever(c, [
          [-20, 676],
          [160, 652],
          [380, 630],
          [600, 646],
          [820, 662]
        ]);
        gras(
          c,
          [
            [560, 810, 680, 44, 130],
            [-10, 130, 676, 24, 110]
          ],
          ['#94a35a', '#7f9450', '#b3ad68']
        );
      },
      voet: (c, kl) => {
        stelt(
          c,
          [
            [470, 494],
            [492, 566],
            [472, 650]
          ],
          kl,
          12,
          { ver: 1, teen: 1.1 }
        );
        stelt(
          c,
          [
            [404, 498],
            [420, 572],
            [392, 660]
          ],
          kl,
          12.6,
          { teen: 1.15 }
        );
      },
      voor: c =>
        gras(
          c,
          [
            [-10, 270, 772, 60, 104],
            [530, 810, 772, 66, 130],
            [270, 540, 782, 30, 60]
          ],
          ['#94a35a', '#7f9450', '#b3ad68', '#6d8846']
        ),
      kleed: {}
    },
    ooievaar: {
      decor: moeras,
      broek: 0,
      geo: OO,
      richt: steltricht(OO.h, OO.n, OO.s, OO.t, OO.b),
      romp: [
        [198, 106],
        [208, 78],
        [232, 62],
        [260, 66],
        [280, 86],
        [286, 118],
        [284, 156],
        [290, 194],
        [314, 226],
        [364, 246],
        [424, 272],
        [484, 312],
        [540, 362],
        [584, 412],
        [600, 440],
        [576, 458],
        [510, 466],
        [440, 464],
        [372, 446],
        [314, 410],
        [270, 358],
        [246, 302],
        [238, 246],
        [240, 192],
        [238, 152],
        [220, 134],
        [204, 124]
      ],
      oog: [234, 97, 8],
      boven: [
        [44, 186],
        [92, 160],
        [146, 131],
        [196, 101],
        [210, 99],
        [214, 110],
        [208, 119],
        [148, 145],
        [94, 170]
      ],
      beneden: [
        [50, 186.6],
        [94, 171],
        [148, 146],
        [208, 119.6],
        [212, 130],
        [194, 136],
        [150, 154],
        [98, 175]
      ],
      mond: [
        [46, 186.4],
        [94, 170.6],
        [148, 145.6],
        [222, 114]
      ],
      basis: [210, 100, 136],
      vleugel: [
        [314, 280],
        [632, 486]
      ],
      wdik: 1.5,
      rugrand: 60,
      knip: 0.95,
      staart: { van: [540, 420], naar: [622, 470], dik: 1.7 },
      zit: c => {
        riet8(
          c,
          [
            [716, 110, 13, 22, 1],
            [768, 220, 11, 10],
            [26, 330, 11, -14]
          ],
          690
        );
        gras(c, [[-10, 810, 762, 190, 104]], ['#94a35a', '#7f9450', '#b3ad68', '#6d8846']);
      },
      voet: (c, kl) => {
        stelt(
          c,
          [
            [470, 456],
            [488, 580],
            [470, 752]
          ],
          kl,
          14,
          { ver: 1, gras: 1 }
        );
        stelt(
          c,
          [
            [404, 456],
            [416, 584],
            [396, 758]
          ],
          kl,
          14.6,
          { gras: 1 }
        );
      },
      voor: c => {
        gras(
          c,
          [
            [-10, 810, 770, 190, 82],
            [340, 540, 768, 110, 92],
            [-10, 220, 770, 50, 150],
            [600, 810, 770, 50, 150]
          ],
          ['#94a35a', '#7f9450', '#b3ad68', '#6d8846']
        );
        boterbloem(c, 118, 766, 128, 12, 11);
        boterbloem(c, 170, 766, 92, -8, 10);
        boterbloem(c, 654, 766, 112, 10, 11);
      },
      kleed: {}
    }
  });
  SOORT.lepelaar.pt = LB.pt;

  /* blauwborst */
  const KEEL = [
      [134, 172],
      [152, 176],
      [178, 182],
      [206, 196],
      [226, 224],
      [232, 258],
      [222, 286],
      [196, 302],
      [166, 306],
      [138, 300],
      [128, 240]
    ],
    ZWARTB = [
      [130, 292],
      [166, 304],
      [200, 298],
      [226, 276],
      [240, 284],
      [226, 310],
      [198, 324],
      [166, 326],
      [134, 318]
    ],
    WITB = [
      [132, 316],
      [166, 326],
      [200, 322],
      [230, 304],
      [238, 310],
      [212, 332],
      [180, 338],
      [140, 334]
    ],
    ROEST = [
      [138, 330],
      [172, 337],
      [206, 332],
      [240, 308],
      [250, 322],
      [240, 350],
      [212, 370],
      [184, 372],
      [152, 362]
    ],
    roeststaart = {
      kl: '#4a3a2e',
      buiten: '#5a4433',
      rand: '#8a705a',
      kleurT: t => (t + rr(-0.03, 0.03) < 0.56 ? hex('#c0622f') : null),
      buitenT: t => (t + rr(-0.03, 0.03) < 0.62 ? hex('#c76a34') : null)
    },
    borst8 = o => ({
      dons: o.dons || 0.96,
      veld: deelveld({ kruin: o.rug, nek: o.rug, rug: o.rug, stuit: o.stuit || o.rug, keel: o.keel, borst: o.borst, flank: o.flank, buik: o.buik }),
      vlek: o.vlek || [],
      na: (c, e) => {
        // lichte wenkbrauw van de snavel tot achter het oog
        for (let i = 0; i < 220 && o.brauw; i++) {
          const t = R();
          pluk(c, 152 + t * 84, 142 - Math.sin(t * 2.6) * 20 + t * 4 + rr(-3.4, 3.4), -0.4 + t * 0.9, rr(7, 12), hex(o.brauw), 0.72, 0.7, 3, 0.2);
        }
        for (let i = 0; i < 90; i++) {
          const t = R();
          pluk(c, 152 + t * 30, 153 - t * 6 + rr(-3, 3), -0.1, rr(5, 9), hex(o.teugel || '#3b3029'), 0.6, 0.7, 3, 0.2);
        }
        if (o.na) o.na(c, e);
      },
      over: (c, e) => {
        strepen(c, e, {
          vak: [180, 76, 480, 430],
          n: o.rn || 60,
          kl: mixh(o.rug, '#2b1f16', 0.5),
          lang: 13,
          a: 0.3,
          dik: 2,
          waar: (x, y) => e.buiten(x, y) && y < 60 + x * 0.62
        });
        if (o.over) o.over(c, e);
      },
      onder: o.onder || '#efe3d2',
      snavel: o.snavel || ['#3b342f', '#1b1715'],
      ondersnavel: o.ondersnavel,
      borstel: mixh(o.rug, '#2a211a', 0.4),
      oog: { om: mixh(o.rug, '#2a211a', 0.4), iris: '#2c1c14', ring: '#d9cbb4' },
      poot: o.poot,
      wingschaduw: 0.4,
      w: gewoon(o.dek || o.rug, o.slag || '#4a3d32', o.rand || '#a08a70'),
      staart: roeststaart,
      mondhoek: o.mondhoek
    });
  Object.assign(SOORT.blauwborst.kleed, {
    m: borst8({
      rug: '#7e6b58',
      keel: '#2c63c4',
      borst: '#e9e0d2',
      flank: '#d8c8b2',
      buik: '#f1ebdf',
      brauw: '#f0e6d2',
      teugel: '#2a2422',
      vlek: [
        [ROEST, '#bd5a2c', 5],
        [WITB, '#f0e8da', 3],
        [ZWARTB, '#1c1a20', 3],
        [KEEL, (x, y) => mix(hex('#2a5fc6'), hex('#1f46a4'), klem((x - 150) / 90) * 0.7 + rr(-0.1, 0.1)), 3]
      ],
      na: c => {
        // zilverwitte ster
        for (let i = 0; i < 260; i++) {
          const h = rr(0, 6.28),
            r = Math.sqrt(R());
          pluk(c, 172 + Math.cos(h) * r * 15, 236 + Math.sin(h) * r * 17, 1.4, rr(7, 13), hex('#f8f5ee'), 0.86, 0.8, 4, 0.3);
        }
        for (let i = 0; i < 120; i++) pluk(c, rr(140, 222), rr(182, 292), 1.35, rr(7, 12), hex('#6ba0ea'), 0.34, 0.6, 3, 0.2);
      }
    }),
    v: borst8({
      rug: '#83705d',
      keel: '#f2e9d8',
      borst: '#ece2d1',
      flank: '#d9cab4',
      buik: '#f2ecdf',
      brauw: '#efe4ce',
      over: c => {
        // baardstreep en een krans van donkere vlekken over de borst
        for (let i = 0; i < 520; i++) {
          const t = R(),
            krans = i > 170,
            u = rr(-1, 1),
            x = krans ? 186 + u * 50 : 156 + t * 74,
            y = krans ? 298 - (u > 0 ? u * u * 62 : u * u * -4) + rr(-19, 19) * (1 - Math.abs(u) * 0.3) : 184 + t * t * 62 + rr(-4, 4),
            vol = krans ? Math.sin(x * 0.42 + y * 0.12) + Math.sin(y * 0.36 - x * 0.05) : Math.sin(t * 34) + 0.5;
          if (vol < (krans ? -0.1 : 0)) continue;
          pluk(c, x + rr(-3, 3), y, 1.3, rr(8, 13), hex(R() < 0.6 ? '#3a2e24' : '#6b5947'), 0.62, 0.8, 3, 0.24);
        }
        for (let i = 0; i < 70; i++) pluk(c, rr(146, 214), 266 + rr(-22, 14), 1.35, rr(7, 11), hex('#8ba4c8'), 0.24, 0.7, 3, 0.2);
      }
    }),
    j: borst8({
      dons: 1.12,
      rug: '#5d4a38',
      keel: '#dfc8a0',
      borst: '#cdb288',
      flank: '#d8c4a2',
      buik: '#efe6d4',
      teugel: '#5a4634',
      poot: '#a5806c',
      snavel: ['#6d584a', '#3a2d26'],
      ondersnavel: ['#c79c80', '#8a6a56'],
      mondhoek: '#ecc27a',
      rand: '#c49a62',
      over: (c, e) => {
        const onder = (x, y) => x < 320 - (330 - y) * 0.42 && y > 180;
        druppels(c, e, {
          vak: [130, 170, 340, 450],
          n: 300,
          kl: '#ecd6a6',
          rand: '#5a432c',
          los: () => 14,
          maat: (x, y) => 10 - klem((y - 330) / 160) * 4,
          waar: (x, y) => onder(x, y) && y < 420 && e.buiten(x, y)
        });
        druppels(c, e, {
          vak: [135, 80, 470, 440],
          n: 330,
          kl: '#d9b276',
          rand: '#33241a',
          los: (x, y) => (y < 180 ? 10 : 15),
          maat: (x, y) => (y < 180 && x < 280 ? 5.6 : 8),
          waar: (x, y) => !onder(x, y) && e.buiten(x, y) && Math.hypot(x - 190, y - 142) > 19 && !(x < 168 && y > 146 && y < 184)
        });
      }
    })
  });

  /* bruine kiekendief */
  const KAP = [
      [200, 118],
      [212, 84],
      [238, 60],
      [276, 52],
      [312, 68],
      [334, 104],
      [340, 140],
      [318, 138],
      [292, 118],
      [262, 98],
      [232, 100]
    ],
    KEELD = [
      [206, 142],
      [226, 146],
      [254, 156],
      [272, 178],
      [270, 204],
      [246, 214],
      [224, 204],
      [216, 170]
    ],
    SCHOUDER = [
      [270, 236],
      [300, 206],
      [338, 200],
      [356, 222],
      [330, 246],
      [300, 272],
      [276, 278]
    ],
    dief = o => ({
      dons: 1.18,
      veld: [
        [250, 70, o.kruin, 1.3],
        [306, 92, o.kruin, 1.2],
        [330, 140, o.nek, 1.2],
        [240, 130, o.wang, 1.1],
        [290, 130, o.wang, 1.1],
        [236, 180, o.keel, 1.2],
        [280, 190, o.nek, 1.1],
        [236, 250, o.borst, 1.3],
        [270, 290, o.borst, 1.3],
        [240, 340, o.borst2 || o.borst, 1.2],
        [280, 400, o.buik, 1.3],
        [320, 480, o.buik, 1.4],
        [420, 520, o.buik, 1.4],
        [380, 210, o.rug, 1.4],
        [440, 280, o.rug, 1.4],
        [490, 370, o.rug, 1.4],
        [526, 460, o.stuit || o.rug, 1.3]
      ],
      vlek: o.vlek || [],
      na: (c, e) => {
        if (o.streep)
          strepen(c, e, {
            vak: [214, 60, 420, 440],
            n: o.sn || 330,
            kl: o.streep,
            lang: 21,
            a: o.sa || 0.5,
            dik: 3,
            waar: (x, y) => y < 190 || x < 330
          });
        // de oogstreek van een kiekendief is donker, met een lichte rand om het gezicht
        for (let i = 0; i < 260; i++) {
          const t = R();
          pluk(c, 238 + t * 70, 120 + t * 24 + rr(-9, 9) * (0.6 + t * 0.7), 0.4 + t * 0.4, rr(9, 16), hex(o.masker), o.ma || 0.5, 0.7, 4, 0.24);
        }
      },
      over: (c, e) => {
        // bevederde broek
        vacht(c, {
          m: masker(
            lijn(
              [
                [290, 462],
                [350, 476],
                [440, 492],
                [480, 506],
                [458, 552],
                [432, 584],
                [404, 566],
                [380, 596],
                [344, 594],
                [316, 554]
              ],
              1
            ),
            W,
            H
          ),
          kleur: (x, y) => hex(o.broek).map(v => v * (1 - klem((y - 540) / 260) * 0.3)),
          richting: () => [0.1, 0.99],
          lang: 26,
          aantal: 2300,
          vlak: 1,
          vak: [286, 458, 486, 600],
          a: 0.66,
          breed: 0.6,
          haren: 5,
          waaier: 0.2
        });
      },
      snavel: ['#cfae4c', '#8d7a45'],
      punt: '#17171c',
      ondersnavel: ['#4a4640', '#26252a'],
      borstel: o.wang,
      oog: { iris: o.iris, om: o.om || mixh(o.wang, '#1a120c', 0.45), ring: '#d9b944', ringa: 0.7, ringw: 1.3 },
      wingschaduw: 0.5,
      w: o.w,
      staart: o.staart
    });
  Object.assign(HULP6, { dief8: dief });
  Object.assign(SOORT.kiekendief.kleed, {
    m: dief({
      kruin: '#dcc598',
      nek: '#d2b685',
      wang: '#d0b07a',
      keel: '#e4cfa2',
      borst: '#d9b67c',
      borst2: '#c08a52',
      buik: '#8a4c2b',
      rug: '#5d4433',
      broek: '#8b4d2c',
      streep: '#6f4526',
      masker: '#7b5a3c',
      ma: 0.42,
      iris: '#f0c52c',
      om: '#7d6544',
      vlek: [[SCHOUDER, '#dcc08c', 9, 0.6]],
      w: {
        klein: [
          [205, 205, '#6b4e39'],
          [250, 185, '#664a36'],
          [295, 190, '#5d4433']
        ],
        midden: { links: '#63493a', rechts: '#553d2f', rand: '#8b6d55' },
        groot: { links: '#a1a5a6', rechts: '#929698', rand: '#bcbfbf', randdik: 0.2 },
        arm: { links: '#9ca0a2', rechts: '#8b9093', rand: '#b8bcbc', randdik: 0.2 },
        tert: { links: '#6a5040', rechts: '#5c4436', rand: '#92745a', randr: '#92745a' },
        hand: { links: '#232227', rechts: '#17161a', rand: '#45434a', randdik: 0.16 },
        duim: { links: '#a3a7a8', rand: '#bfc2c2' }
      },
      staart: { kl: '#a3a7a8', buiten: '#b3b6b6', rand: '#c4c6c5' }
    }),
    v: dief({
      kruin: '#ecd7a2',
      nek: '#6b4a33',
      wang: '#5b3d2a',
      keel: '#ead5a0',
      borst: '#5a3b28',
      buik: '#573827',
      rug: '#4f3425',
      broek: '#5d3c29',
      masker: '#3d281b',
      ma: 0.7,
      iris: '#a5682c',
      vlek: [
        [KAP, '#ecd8a4', 5],
        [KEELD, '#ead6a2', 6],
        [SCHOUDER, '#e4c98f', 11, 0.85]
      ],
      na: 0,
      w: gewoon('#563a29', '#38261b', '#7d5a40', { klein: 0 }),
      staart: { kl: '#6a4731', buiten: '#7b553a', rand: '#96704f' }
    }),
    j: dief({
      kruin: '#d39748',
      nek: '#40291d',
      wang: '#38241a',
      keel: '#cf9446',
      borst: '#3b261b',
      buik: '#38241a',
      rug: '#33211a',
      broek: '#3d271c',
      masker: '#261710',
      ma: 0.75,
      iris: '#2e1b12',
      vlek: [
        [KAP, '#d49848', 5],
        [KEELD, '#cf9244', 6]
      ],
      w: gewoon('#38251b', '#241812', '#7a5134', { klein: 0 }),
      staart: { kl: '#442d20', buiten: '#4d3425', rand: '#7a5638' }
    })
  });
  for (const k of ['v', 'j'])
    SOORT.kiekendief.kleed[k].w.klein = [
      [205, 205, k === 'v' ? '#d6b881' : '#3a261c'],
      [250, 185, k === 'v' ? '#6b4b34' : '#38251b'],
      [295, 190, k === 'v' ? '#523626' : '#35231a']
    ];

  /* lepelaar */
  const WIT8 = '#f5f2ea',
    wittevleugel = (o = {}) => ({
      ...gewoon('#f4f1ea', '#dcd9d2', '#ffffff', {
        groot: { links: '#f3f0e8', rechts: '#e2dfd8', rand: '#ffffff', randdik: 0.3 },
        arm: { links: '#f1eee6', rechts: '#dddad3', rand: '#ffffff', randdik: 0.3 },
        tert: { links: '#f4f1e9', rechts: '#e4e1da', rand: '#ffffff', randr: '#ffffff' },
        hand: { links: '#efece4', rechts: '#d9d6cf', rand: '#ffffff', randdik: 0.3 },
        ...o
      }),
      flank: 0
    }),
    lep = o => ({
      dons: 0.9,
      veld: velden(LE, { kruin: WIT8, nek: WIT8, wang: WIT8, hals: WIT8, borst: WIT8, rug: '#f3f0e8', flank: '#efece4', buik: '#ece8df' }),
      vlek: o.vlek || [],
      snavel: o.snavel,
      onderpunt: o.punt,
      punt: o.punt,
      borstel: o.gezicht || WIT8,
      oog: { iris: o.iris, om: o.om || '#8d8778', ring: '#d9d2c0', ringa: 0.5 },
      poot: o.poot,
      wingschaduw: 0.24,
      staart: { kl: '#f2efe7', rand: '#ffffff', buiten: '#f7f5ee' },
      w: wittevleugel(o.w),
      over: c => {
        if (o.kuif)
          for (const [P, w] of [
            [
              [
                [252, 90],
                [288, 98],
                [322, 134],
                [342, 192],
                [346, 226]
              ],
              12
            ],
            [
              [
                [258, 96],
                [288, 110],
                [314, 148],
                [326, 200],
                [328, 236]
              ],
              12
            ],
            [
              [
                [262, 104],
                [286, 124],
                [304, 160],
                [308, 214]
              ],
              11
            ],
            [
              [
                [264, 114],
                [280, 136],
                [290, 166],
                [290, 200]
              ],
              10
            ]
          ]) {
            const u = lijn(P, 0, 26),
              n = u.length - 2;
            for (let i = 0; i < 300; i++) {
              const j = Math.floor(n * R() ** 0.86),
                q = j / n,
                h = Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]),
                v = rr(-1, 1) * w * Math.sin(Math.PI * klem(0.3 + q * 0.66)),
                f = rr(0.86, 1.04);
              pluk(
                c,
                u[j][0] - Math.sin(h) * v,
                u[j][1] + Math.cos(h) * v,
                h,
                rr(24, 40) * (1 - q * 0.4),
                mix(hex('#f8f1da'), hex('#dfc27a'), klem(q * 0.7 + rr(0, 0.35))).map(x => x * f),
                0.8,
                0.75,
                3,
                0.08
              );
            }
          }
      },
      schild: c => {
        const p = (o.lang || LB).pt;
        if (o.streepje) for (let i = 0; i < 40; i++) pluk(c, 196 + rr(0, 14), 120 + rr(-1.6, 1.6), -0.1, rr(3, 7), hex('#2a2626'), 0.7, 0.5, 2, 0.2);
        // ribbels over de snavel en de gele punt
        c.save();
        c.lineCap = 'round';
        for (let i = 0; i < 22; i++) {
          const t = 0.08 + i * 0.031,
            b = (t < 0.4 ? 11 - t * 8 : t < 0.62 ? 7.4 : 7.4 + (t - 0.62) * 44) * 0.86;
          c.strokeStyle = o.ribbel;
          c.lineWidth = 1.2;
          c.beginPath();
          c.moveTo(...p(t, b));
          c.quadraticCurveTo(...p(t + 0.02, 0), ...p(t, -b));
          c.stroke();
        }
        if (o.geel) {
          // de punt van de lepel is geel en vloeit rafelig over in het zwart
          const P = [];
          for (let i = 0; i <= 12; i++) {
            const h = (i / 12) * Math.PI;
            P.push(p(0.9 + Math.sin(h) * 0.094, Math.cos(h) * 14.6));
          }
          P.push(p(0.875, -9), p(0.862, 0), p(0.875, 9));
          const [gx, gy] = p(0.9, 4);
          const g = c.createRadialGradient(gx, gy, 1, gx, gy, 26);
          g.addColorStop(0, '#f4c85a');
          g.addColorStop(0.6, '#e2a52e');
          g.addColorStop(1, '#b87a1c');
          c.fillStyle = g;
          pad(c, lijn(P, 1, 8));
          c.fill();
          for (let i = 0; i < 60; i++) {
            const v = rr(-13, 13),
              [x0, y0] = p(0.872 + rr(-0.02, 0.01), v),
              [x1, y1] = p(0.9 + rr(-0.01, 0.03), v * 0.9);
            c.strokeStyle = `rgba(32,28,30,${rr(0.3, 0.8)})`;
            c.lineWidth = rr(0.8, 2);
            c.beginPath();
            c.moveTo(x0, y0);
            c.lineTo(x1, y1);
            c.stroke();
          }
        }
        c.restore();
      }
    });
  Object.assign(SOORT.lepelaar.kleed, {
    m: lep({
      kuif: 1,
      geel: 1,
      streepje: 1,
      snavel: ['#37353a', '#19181c'],
      punt: '#1c1b1f',
      ribbel: 'rgba(150,146,150,.42)',
      iris: '#a8321f',
      poot: '#26252a',
      vlek: [
        [
          [
            [212, 250],
            [246, 252],
            [282, 268],
            [306, 298],
            [312, 326],
            [290, 330],
            [262, 322],
            [234, 312],
            [214, 290]
          ],
          '#e9bd62',
          17,
          0.78
        ],
        [
          [
            [188, 138],
            [204, 140],
            [214, 152],
            [206, 160],
            [190, 154]
          ],
          '#eba93c',
          3,
          0.9
        ]
      ]
    }),
    w: lep({
      geel: 1,
      streepje: 1,
      snavel: ['#3b393d', '#1e1d21'],
      punt: '#201f23',
      ribbel: 'rgba(150,146,150,.4)',
      iris: '#a8321f',
      poot: '#2a292d'
    }),
    j: {
      ...lep({
        lang: LJ,
        snavel: ['#d3a69a', '#a87a70'],
        punt: '#b98a80',
        ribbel: 'rgba(120,80,74,.3)',
        iris: '#6b4a34',
        poot: '#5a5450',
        w: { hand: { links: '#2b292b', rechts: '#1c1b1d', rand: '#55524f', randdik: 0.16 } }
      }),
      vorm: { boven: LJ.boven, beneden: LJ.beneden, mond: LJ.mond }
    }
  });

  /* watersnip */
  const HALSS = [
      [214, 256],
      [240, 256],
      [286, 252],
      [316, 262],
      [318, 320],
      [316, 380],
      [344, 440],
      [320, 460],
      [276, 430],
      [248, 380],
      [236, 320]
    ],
    FLANKS = [
      [300, 380],
      [340, 400],
      [400, 440],
      [470, 462],
      [560, 456],
      [620, 446],
      [560, 476],
      [470, 498],
      [396, 504],
      [334, 484],
      [300, 450]
    ],
    kopstreep = (c, L, kl, a = 0.8) => {
      for (const [P, w, n] of L) {
        const u = lijn(P, 0, 30);
        for (let i = 0; i < n; i++) {
          const j = (R() * (u.length - 2)) | 0,
            t = j / u.length,
            q = w * Math.sin(Math.PI * klem(0.12 + t * 0.8));
          pluk(
            c,
            u[j][0] + rr(-1, 1),
            u[j][1] + rr(-q, q),
            Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]),
            rr(7, 12),
            hex(kl),
            a,
            0.7,
            3,
            0.18
          );
        }
      }
    };
  Object.assign(HULP6, { HALSS8: HALSS, FLANKS8: FLANKS, kopstreep8: kopstreep, bandjes8: bandjes });
  Object.assign(SOORT.watersnip.kleed, {
    m: {
      dons: 0.86,
      veld: velden(SN, {
        kruin: '#3a2a1d',
        nek: '#a88256',
        wang: '#d9bd8c',
        hals: '#c39c68',
        borst: '#c7a06b',
        rug: '#4b3524',
        flank: '#efe6d4',
        buik: '#f6f1e6',
        stuit: '#8a6238'
      }),
      snavel: ['#a98a64', '#7a5f45'],
      punt: '#33261d',
      onderpunt: '#33261d',
      oog: { iris: '#21140d', om: '#5b4530', ring: '#f1e4c6', ringa: 0.85, ringw: 1.6 },
      borstel: '#8a6a45',
      poot: '#8d9464',
      staart: {
        kl: '#3a2a20',
        rand: '#ecdcb8',
        buiten: '#8b5c34',
        kleurT: t => (t > 0.62 && t < 0.86 ? hex('#b86a34') : t > 0.86 && t < 0.92 ? hex('#2b1f18') : null)
      },
      w: {
        ...gewoon('#8a6b4a', '#4b3828', '#dcc08e', { hand: { links: '#3a2d23', rechts: '#281e18', rand: '#8b7050', randdik: 0.18 } }),
        flank: 0.7
      },
      na: (c, e) => {
        strepen7(c, HALSS, { n: 620, richting: e.richting, lang: 13, kl: '#4c3420', a: 0.7, br: 1.3 });
        bandjes(c, FLANKS, { kl: '#4a3626', romp: SOORT.watersnip.romp, n: 70, stap: 21, br: 27, dik: 8, bol: 4, richting: e.richting, a: 0.8 });
        // kop: donkere kruin met een lichte middenstreep, lichte wenkbrauw, donkere oogstreep en wang
        kopstreep(
          c,
          [
            [
              [
                [196, 214],
                [222, 194],
                [256, 184],
                [290, 196],
                [312, 224]
              ],
              5,
              330
            ]
          ],
          '#ecd9ae',
          0.9
        );
        kopstreep(
          c,
          [
            [
              [
                [198, 230],
                [226, 216],
                [250, 212],
                [278, 220],
                [304, 238]
              ],
              4.6,
              260
            ],
            [
              [
                [206, 250],
                [232, 244],
                [260, 244],
                [284, 252]
              ],
              4,
              190
            ]
          ],
          '#3b2819',
          0.86
        );
      },
      over: c => {
        dekveren(c, SN, {
          lang: 52,
          br: 11.4,
          rijen: 7,
          v: [-42, 38],
          kl: (u, f) => {
            const p = rr(0, 6);
            return ['#33241a', '#8c5c34', 0.24, q => (Math.sin(q * 19 + p) > 0.55 ? hex('#a56a38') : null)];
          }
        });
        // vier goudgele strepen over de rug: rijen brede buitenvlaggen
        const { s, t } = SN,
          L = Math.hypot(t[0] - s[0], t[1] - s[1]),
          ux = (t[0] - s[0]) / L,
          uy = (t[1] - s[1]) / L;
        for (const [v0, v1, u0, u1] of [
          [-30, -34, -0.02, 0.66],
          [10, 0, 0, 0.72]
        ])
          for (let u = u1; u > u0; u -= 0.072) {
            const v = v0 + (v1 - v0) * u,
              x = s[0] + ux * u * L - uy * v,
              y = s[1] + uy * u * L + ux * v,
              h = Math.atan2(uy, ux) - 0.02;
            pen(c, [x, y], [x + Math.cos(h) * 54, y + Math.sin(h) * 54], 1, 8.4, {
              links: hex('#e9c983'),
              rechts: hex('#3a281b'),
              rand: hex('#f6e3b2'),
              randr: hex('#7a5232'),
              randdik: 0.3,
              punt: 0.5,
              spits: 1.4,
              schaduw: 0.28
            });
          }
      }
    },
    j: {
      vorm: {
        romp: [
          [238, 312],
          [244, 278],
          [268, 252],
          [304, 244],
          [338, 256],
          [360, 284],
          [372, 316],
          [410, 330],
          [462, 344],
          [510, 372],
          [544, 412],
          [556, 456],
          [540, 500],
          [496, 530],
          [434, 544],
          [370, 534],
          [318, 506],
          [286, 462],
          [272, 414],
          [268, 372],
          [254, 344]
        ],
        oog: [290, 294, 12.4],
        boven: [
          [150, 386],
          [178, 352],
          [210, 318],
          [240, 296],
          [250, 306],
          [246, 320],
          [214, 338],
          [182, 366]
        ],
        beneden: [
          [154, 387],
          [183, 367],
          [215, 339],
          [247, 320],
          [250, 332],
          [234, 338],
          [218, 348],
          [186, 374]
        ],
        mond: [
          [152, 386.6],
          [182.5, 366.6],
          [214.5, 338.6],
          [258, 314]
        ],
        basis: [246, 298, 336],
        geo: { s: [390, 340], t: [540, 430], b: [430, 520], h: [298, 300], n: [316, 390] },
        richt: steltricht([298, 300], [316, 390], [390, 340], [540, 430], [430, 520]),
        staartf: () => {},
        voet: (c, kl) => {
          stelt(
            c,
            [
              [462, 524],
              [484, 588],
              [466, 652]
            ],
            kl,
            14,
            { ver: 1, teen: 1.2 }
          );
          stelt(
            c,
            [
              [392, 526],
              [408, 594],
              [384, 662]
            ],
            kl,
            14.6,
            { teen: 1.25 }
          );
        }
      },
      dons: 1.5,
      veld: velden(
        { s: [390, 340], t: [540, 430], b: [430, 520], h: [298, 300], n: [316, 390] },
        { kruin: '#5a2f1b', nek: '#74401f', wang: '#a8652f', hals: '#9a5a2b', borst: '#a5642f', rug: '#5b301c', flank: '#8a4e28', buik: '#b37a45' }
      ),
      vlek: [
        [
          [
            [240, 300],
            [262, 262],
            [300, 246],
            [336, 256],
            [356, 280],
            [330, 280],
            [300, 270],
            [268, 282],
            [250, 306]
          ],
          '#2c1a12',
          6,
          0.8
        ]
      ],
      na: (c, e) => {
        // zwarte vlekken in het dons met zilverwitte puntjes erop
        const inn = stuk(e.M ? SOORT.watersnip.kleed.j.vorm.romp : []);
        const P = [];
        for (let i = 0; i < 9000 && P.length < 150; i++) {
          const x = rr(270, 556),
            y = rr(250, 520);
          if (
            !inn(x, y) ||
            y > 330 + (x - 270) * 0.6 + 40 - rr(0, 40) ||
            Math.hypot(x - 290, y - 294) < 26 ||
            P.some(p => Math.hypot(p[0] - x, p[1] - y) < 13)
          )
            continue;
          P.push([x, y]);
        }
        for (let i = 0; i < 3400; i++) {
          const x = rr(320, 550),
            y = rr(310, 500);
          if (inn(x, y) && Math.sin(x * 0.055 + y * 0.02) + Math.sin(y * 0.07 - x * 0.012) > 0.05 && y < 340 + (x - 270) * 0.72) {
            const [a, b] = e.richting(x, y);
            pluk(c, x, y, Math.atan2(b, a), rr(14, 24), hex('#1f120c'), 0.36, 0.7, 4, 0.34);
          }
        }
        for (const [x, y] of P) {
          const [a, b] = e.richting(x, y);
          for (let j = 0; j < 4; j++) pluk(c, x + rr(-1.6, 1.6), y + rr(-1.6, 1.6), Math.atan2(b, a), rr(4, 8), hex('#f0e5d0'), 0.72, 0.7, 5, 0.34);
        }
        kopstreep(
          c,
          [
            [
              [
                [244, 322],
                [264, 312],
                [282, 312]
              ],
              4,
              120
            ],
            [
              [
                [262, 344],
                [290, 336],
                [316, 344]
              ],
              4,
              130
            ]
          ],
          '#22130c',
          0.8
        );
        kopstreep(
          c,
          [
            [
              [
                [248, 296],
                [272, 274],
                [304, 268],
                [334, 280]
              ],
              3.6,
              170
            ]
          ],
          '#efe2cc',
          0.84
        );
      },
      snavel: ['#7d6a5a', '#4a3d34'],
      punt: '#2a211c',
      onderpunt: '#2a211c',
      oog: { iris: '#1e120c', om: '#3a2316', ring: '#d9b98c', ringa: 0.6 },
      borstel: '#7a4526',
      poot: '#8e8f70'
    }
  });

  /* ooievaar */
  const stork = o => ({
    dons: 0.96,
    veld: velden(OO, { kruin: o.wit, nek: o.wit, wang: o.wit, hals: o.wit, borst: o.wit, rug: o.wit, flank: '#efece4', buik: '#ebe7de' }),
    snavel: o.snavel,
    punt: o.punt,
    onderpunt: o.punt,
    borstel: o.wit,
    oog: { iris: '#3a2a20', om: '#1c1a1b', ring: '#2a2728', ringw: 2.2, ringa: 0.9 },
    poot: o.poot,
    wingschaduw: 0.34,
    staart: { kl: '#f2efe7', rand: '#ffffff' },
    w: {
      klein: [
        [205, 205, '#f4f1ea'],
        [250, 185, '#f4f1ea'],
        [295, 190, '#f4f1ea']
      ],
      midden: { links: '#f4f1e9', rechts: '#e6e3dc', rand: '#ffffff' },
      groot: { links: o.zwart, rechts: mixh(o.zwart, '#000000', 0.3), rand: o.glans, randdik: 0.22 },
      arm: { links: o.zwart, rechts: mixh(o.zwart, '#000000', 0.3), rand: o.glans, randdik: 0.24 },
      tert: { links: o.zwart, rechts: mixh(o.zwart, '#000000', 0.2), rand: o.glans, randr: o.glans, randdik: 0.2 },
      hand: { links: o.zwart, rechts: mixh(o.zwart, '#000000', 0.35), rand: o.glans, randdik: 0.2 },
      duim: { links: o.zwart, rand: o.glans },
      flank: 0
    },
    na: (c, e) => {
      // kaal zwart randje om het oog, uitlopend naar de snavel
      for (let i = 0; i < 90; i++) {
        const t = R();
        pluk(c, 214 + t * 22, 104 - t * 5 + rr(-3, 3), -0.2, rr(4, 7), hex('#1f1c1d'), 0.7, 0.6, 3, 0.2);
      }
    },
    over: c => {
      // lange borstveren
      if (o.bef)
        for (let i = 0; i < 17; i++) {
          const t = i / 16;
          pen(c, [244 + t * 56, 224 + t * 60], [262 + t * 62 + rr(-8, 8), 330 + t * 66 + rr(-12, 12)], rr(-8, 8), 5.4, {
            links: hex('#f6f4ed'),
            rechts: hex('#dedbd3'),
            rand: hex('#ffffff'),
            randdik: 0.22,
            punt: 0.2,
            spits: 1.1,
            schaduw: 0.24
          });
        }
      // witte schouderveren over het zwart
      dekveren(c, OO, { lang: 58, br: 14, rijen: 6, u: [-0.06, 0.42], v: [-26, 42], kl: () => ['#fbf9f3', '#ffffff', 0.2] });
    }
  });
  Object.assign(SOORT.ooievaar.kleed, {
    m: stork({ wit: '#f6f3ec', zwart: '#1d1c22', glans: '#46425a', snavel: ['#e2452e', '#b92f1f'], poot: '#cf4a36', bef: 1 }),
    j: stork({ wit: '#f2eee5', zwart: '#2f2823', glans: '#5d5046', snavel: ['#a5604a', '#6f3b2f'], punt: '#241d1c', poot: '#b0705c' })
  });
  Object.assign(HULP6, { stork8: stork, OO8: OO });
}
SOORT.watersnip.kleed.j.vorm = { ...SOORT.watersnip.kleed.j.vorm, ...snavelmaat(SOORT.watersnip.kleed.j.vorm, [246, 312], 0.8) };
