// Vijfendertigste groep, op open zee: eider, jan-van-gent, zeekoet, alk en drieteenmeeuw.
// Achtergrond: de Noordzee met rollende golven en windmolens aan de horizon.
function openzee(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 1135;
  const zee = 0.52 * H2,
    g = c.createLinearGradient(0, 0, 0, zee);
  g.addColorStop(0, '#aac3cf');
  g.addColorStop(0.6, '#d3e0df');
  g.addColorStop(1, '#f1e7d4');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.filter = `blur(${18 * s}px)`;
  for (let i = 0; i < 24; i++) {
    c.fillStyle = `rgba(255,253,246,${rr(0.24, 0.6)})`;
    c.beginPath();
    c.ellipse(rr(-60, 860) * s, rr(0.05, 0.4) * H2, rr(60, 170) * s, rr(8, 22) * s, 0, 0, 7);
    c.fill();
  }
  // windmolens, klein en ver weg
  c.filter = `blur(${2.2 * s}px)`;
  c.lineCap = 'round';
  for (const [x, h, a] of [
    [452, 74, 0.4],
    [520, 86, 1.3],
    [596, 78, 0.9],
    [668, 92, 0.1],
    [748, 82, 1.7]
  ]) {
    c.strokeStyle = 'rgba(122,146,156,.62)';
    c.lineWidth = 3.2 * s;
    c.beginPath();
    c.moveTo(x * s, zee + 2);
    c.lineTo(x * s, zee - h * s);
    c.stroke();
    c.lineWidth = 2.4 * s;
    for (let i = 0; i < 3; i++) {
      const q = a + i * 2.094;
      c.beginPath();
      c.moveTo(x * s, zee - h * s);
      c.lineTo((x + Math.sin(q) * h * 0.5) * s, zee - (h - Math.cos(q) * h * 0.5) * s);
      c.stroke();
    }
  }
  const w = c.createLinearGradient(0, zee, 0, H2);
  w.addColorStop(0, '#93b0b6');
  w.addColorStop(0.45, '#6f959c');
  w.addColorStop(1, '#5b838b');
  c.filter = `blur(${2 * s}px)`;
  c.fillStyle = w;
  c.fillRect(-10, zee, B + 20, H2);
  for (let r = 0; r < 12; r++) {
    const d = r / 11,
      y = zee + (8 + d ** 1.4 * 350) * s,
      golf = x => Math.sin(x * 0.012 + r * 2.3) * (2 + d * 13) * s;
    c.filter = `blur(${(2 + d * 4) * s}px)`;
    c.strokeStyle = `rgba(52,86,96,${0.2 + d * 0.2})`;
    c.lineWidth = (3 + d * 20) * s;
    c.beginPath();
    for (let x = -20; x <= 820; x += 20) c.lineTo(x * s, y + golf(x));
    c.stroke();
    c.strokeStyle = `rgba(196,220,220,${0.18 + d * 0.14})`;
    c.lineWidth = (2 + d * 9) * s;
    c.beginPath();
    for (let x = -20; x <= 820; x += 20) c.lineTo(x * s, y + golf(x) - (3 + d * 13) * s);
    c.stroke();
    c.filter = `blur(${(1.2 + d * 1.6) * s}px)`;
    for (let i = 0; i < 26; i++) {
      const x = rr(-20, 820);
      if (Math.sin(x * 0.012 + r * 2.3) > -0.2) continue;
      c.fillStyle = `rgba(250,252,248,${rr(0.25, 0.7)})`;
      c.beginPath();
      c.ellipse(x * s, y + golf(x) - (4 + d * 9) * s, rr(8, 24) * (0.5 + d) * s, rr(1, 3) * (0.6 + d) * s, 0, 0, 7);
      c.fill();
    }
  }
  c.filter = 'none';
  return k;
}
{
  const { lijf, golfjes, spiegelw, rietlijn, meeuw, meeuwpoot, spikkel16, KOPZ16 } = HULP6,
    WE = SOORT.wildeeend,
    KM = SOORT.kokmeeuw,
    ZM = SOORT.zilvermeeuw,
    WIT = '#f6f3eb';
  const ZEE = {
    decor: openzee,
    zit: () => {},
    voor: c => {
      spiegel(c, 562, { lijf: [176, 690], midden: [430, 290] });
      // schuimkopjes op de voorgrond
      zaad = 77;
      for (let i = 0; i < 130; i++) {
        const y = rr(640, 780),
          x = rr(-10, 810);
        if (Math.sin(x * 0.016 + y * 0.05) < 0.25) continue;
        c.fillStyle = `rgba(250,252,250,${rr(0.2, 0.6)})`;
        c.beginPath();
        c.ellipse(x, y, rr(8, 30), rr(1, 3.4), rr(-0.06, 0.06), 0, 7);
        c.fill();
      }
    }
  };
  const kopvorm = (V, L) =>
    V.map(p => {
      const q = L.find(([a]) => a[0] === p[0] && a[1] === p[1]);
      return q ? q[1] : p;
    });
  // gele stalen balk van een platform op zee
  const balk = c => {
    zaad = 31;
    c.save();
    c.translate(0, -24);
    const vlak = (x, y, b, h, a, z) => {
      const g = c.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, a);
      g.addColorStop(1, z);
      c.fillStyle = g;
      c.fillRect(x, y, b, h);
    };
    vlak(150, 620, 34, 200, '#c79a34', '#9c7626');
    vlak(612, 620, 34, 200, '#c79a34', '#9c7626');
    c.save();
    c.shadowColor = 'rgba(30,30,30,.4)';
    c.shadowBlur = 9 * K;
    c.shadowOffsetY = 5 * K;
    vlak(-20, 562, 850, 18, '#eec45a', '#d6a63c');
    c.restore();
    vlak(-20, 580, 850, 38, '#b98c2e', '#a67c28');
    vlak(-20, 618, 850, 14, '#d8a93e', '#b98c2e');
    for (let i = 0; i < 900; i++) {
      const x = rr(-10, 810),
        q = Math.sin(x * 0.021) + Math.sin(x * 0.053 + 2);
      if (q < 0.5) continue;
      c.fillStyle = css(hex(['#8a4a24', '#a3602e', '#6d3b20'][(R() * 3) | 0]), rr(0.15, 0.55));
      c.beginPath();
      c.ellipse(x, rr(566, 630), rr(0.8, 4), rr(0.8, 6), 0, 0, 7);
      c.fill();
    }
    for (let x = 30; x < 800; x += 92) {
      c.fillStyle = '#8b6720';
      c.beginPath();
      c.arc(x, 600, 6.4, 0, 7);
      c.fill();
      c.fillStyle = '#d9b050';
      c.beginPath();
      c.arc(x - 1.4, 598.4, 4.2, 0, 7);
      c.fill();
    }
    c.restore();
  };
  // hals en kop van de jan-van-gent: hoger en slanker dan een meeuw
  const op = ([x, y, ...r]) => [x, y - 54 * klem((330 - y) / 90), ...r],
    kop = ([x, y]) => [x - (x < 196 ? (196 - x) * 0.42 : 0), y - 54 + (x < 196 ? (x - 196) * 0.03 : 0)];
  Object.assign(SOORT, {
    eider: {
      ...WE,
      ...ZEE,
      romp: kopvorm(WE.romp, [
        [
          [160, 226],
          [166, 230]
        ],
        [
          [174, 190],
          [186, 198]
        ],
        [
          [206, 166],
          [214, 168]
        ],
        [
          [282, 178],
          [284, 172]
        ],
        [
          [302, 210],
          [312, 206]
        ]
      ]),
      oog: [224, 216, 9.2],
      boven: [
        [76, 302],
        [78, 288],
        [98, 272],
        [130, 248],
        [158, 222],
        [184, 202],
        [200, 208],
        [194, 238],
        [176, 268],
        [130, 288],
        [96, 303],
        [84, 308]
      ],
      beneden: [
        [94, 304],
        [130, 290],
        [174, 270],
        [172, 285],
        [136, 300],
        [104, 309]
      ],
      mond: [
        [86, 305],
        [130, 289],
        [188, 264]
      ],
      basis: [174, 214, 286],
      kleed: {}
    },
    janvangent: {
      ...ZM,
      decor: openzee,
      zit: SOORT.grotemantelmeeuw.zit,
      ...meeuwpoot(1.12, 566),
      geo: { ...ZM.geo, h: [240, 158], n: [262, 262] },
      schuif: [6, 60],
      romp: ZM.romp.map(op),
      oog: [230, 158, 9.6],
      boven: [
        [112, 258],
        [122, 243],
        [154, 228],
        [186, 216],
        [200, 224],
        [198, 239],
        [160, 250],
        [128, 257]
      ].map(kop),
      beneden: [
        [116, 259],
        [160, 251],
        [198, 240],
        [201, 251],
        [183, 260],
        [156, 262],
        [130, 262]
      ].map(kop),
      mond: [
        [113, 258.6],
        [160, 250.4],
        [212, 235]
      ].map(kop),
      basis: [196, 164, 204],
      richt: ZM.richt.map(op),
      wdik: 1.16,
      kleed: {}
    },
    zeekoet: {
      ...WE,
      ...ZEE,
      boven: [
        [66, 290],
        [92, 277],
        [128, 259],
        [158, 242],
        [178, 240],
        [184, 254],
        [172, 266],
        [120, 281]
      ],
      beneden: [
        [72, 291],
        [120, 282],
        [172, 267],
        [168, 280],
        [130, 291],
        [94, 294]
      ],
      mond: [
        [68, 290.6],
        [120, 281.5],
        [190, 261]
      ],
      basis: [174, 238, 280],
      vleugel: [
        [320, 412],
        [612, 462]
      ],
      wdik: 1.2,
      staart: { van: [650, 456], naar: [748, 452], dik: 1.1 },
      onder: [
        [620, 520],
        [650, 498],
        [684, 480],
        [700, 482],
        [684, 506],
        [650, 530]
      ],
      kleed: {}
    },
    drieteenmeeuw: { ...KM, decor: openzee, zit: balk, ...meeuwpoot(0.8, 538), kleed: {} }
  });
  SOORT.alk = {
    ...SOORT.zeekoet,
    romp: kopvorm(WE.romp, [
      [
        [282, 178],
        [286, 174]
      ],
      [
        [302, 210],
        [316, 208]
      ],
      [
        [306, 248],
        [322, 250]
      ],
      [
        [300, 290],
        [314, 292]
      ]
    ]),
    boven: [
      [92, 298],
      [84, 282],
      [90, 260],
      [112, 240],
      [144, 226],
      [174, 222],
      [186, 240],
      [174, 268],
      [130, 281],
      [106, 288],
      [98, 300]
    ],
    beneden: [
      [104, 290],
      [130, 282],
      [174, 269],
      [170, 288],
      [136, 302],
      [110, 304]
    ],
    mond: [
      [98, 292],
      [130, 281.5],
      [190, 261]
    ],
    basis: [172, 224, 288],
    staart: { van: [640, 454], naar: [764, 424], dik: 1.1 },
    kleed: {}
  };
  const BORST = [
      [180, 330],
      [250, 340],
      [306, 332],
      [330, 366],
      [318, 420],
      [276, 480],
      [234, 560],
      [160, 560],
      [140, 480],
      [146, 410]
    ],
    ZIJ = [
      [226, 462],
      [300, 440],
      [390, 452],
      [480, 474],
      [566, 490],
      [576, 520],
      [520, 540],
      [420, 544],
      [320, 538],
      [240, 520]
    ],
    KONT = [
      [560, 462],
      [628, 438],
      [690, 444],
      [712, 460],
      [690, 498],
      [640, 540],
      [570, 566]
    ],
    RUGD = [
      [306, 372],
      [400, 370],
      [560, 392],
      [660, 424],
      [716, 452],
      [700, 474],
      [640, 470],
      [500, 452],
      [360, 430]
    ],
    HOOFD = [
      [140, 130],
      [345, 130],
      [345, 330],
      [250, 344],
      [186, 330],
      [150, 290]
    ];
  const HOOFDV = [
      [200, 190],
      [240, 178],
      [276, 190],
      [294, 216],
      [296, 260],
      [288, 312],
      [230, 316],
      [208, 290],
      [200, 240]
    ],
    BORSTV = [
      [216, 350],
      [290, 344],
      [320, 380],
      [310, 430],
      [270, 480],
      [236, 550],
      [196, 530],
      [172, 480],
      [178, 420]
    ];
  const zijde = (c, kl, a = 0.74) => veren(c, ZIJ, kl, [0.99, 0.08], { lang: 22, aantal: 2300, a });
  const schouder = (c, L, n = 9, y0 = 398) => {
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1),
        [a, b, r] = L[i % L.length];
      pen(c, [326 + t * 100, y0 + t * 20], [472 + t * 118, y0 + 42 + t * 22 + (i % 3) * 7], 4, 8.8, {
        links: hex(a),
        rechts: hex(b),
        rand: hex(r),
        randr: hex(r),
        randdik: 0.16,
        punt: 0.28,
        spits: 1.1,
        schaduw: 0.3
      });
    }
  };
  /* ---------- eider ---------- */
  Object.assign(SOORT.eider.kleed, {
    m: {
      dons: 0.86,
      veld: lijf({ kop: '#f7f5ee', hals: '#f7f4ec', borst: '#f0d9c8', rug: '#f5f3ec', flank: '#1d1c20', stuit: '#1d1c20' }),
      vlek: [
        [ZIJ, '#1c1b1f', 5, 1],
        [
          [
            [214, 520],
            [330, 500],
            [600, 520],
            [580, 600],
            [330, 620],
            [220, 600]
          ],
          '#1c1b1f',
          7,
          1
        ],
        [KONT, '#1c1b1f', 5, 1],
        [
          [
            [240, 300],
            [262, 250],
            [280, 214],
            [314, 210],
            [320, 262],
            [310, 316],
            [270, 322]
          ],
          '#a9c79a',
          7,
          0.9
        ],
        [
          [
            [178, 214],
            [196, 180],
            [224, 160],
            [262, 156],
            [296, 176],
            [306, 206],
            [270, 212],
            [240, 210],
            [218, 226],
            [196, 238],
            [182, 240]
          ],
          '#17161a',
          2.6,
          1
        ]
      ],
      schild: c =>
        // witte scheiding achter op de zwarte kap
        rietlijn(
          c,
          [
            [262, 172],
            [282, 184],
            [298, 204]
          ],
          3.4,
          260,
          '#f3f3ea',
          0.9,
          12
        ),
      over: c => {
        zijde(c, '#1e1d21');
        schouder(
          c,
          [
            ['#fbfaf5', '#e9e8e2', '#ffffff'],
            ['#f8f6ef', '#e4e4de', '#ffffff']
          ],
          9
        );
      },
      onder: '#1c1b1f',
      snavel: ['#a9b18c', '#7d8568'],
      punt: '#cfd2bd',
      borstel: '#17161a',
      oog: { om: '#0f0e11', iris: '#2a1812', ring: '#3a383e' },
      wingschaduw: 0.3,
      w: spiegelw('#f4f2eb', '#1c1b1f', '#ffffff', '#1c1b1f', {
        midden: { links: '#f6f4ee', rechts: '#e6e5df', rand: '#ffffff', randdik: 0.16 },
        klein: [
          [205, 205, '#f6f4ee'],
          [250, 185, '#f6f4ee'],
          [295, 190, '#f1efe8']
        ],
        groot: { links: '#f6f4ee', rechts: '#e3e2dc', rand: '#ffffff', randdik: 0.16 },
        arm: { links: '#1f1e22', rechts: '#17161a', rand: '#3b393f', randdik: 0.12 },
        tert: { links: '#f4f2ea', rechts: '#e2e1da', rand: '#ffffff', randr: '#ffffff', randdik: 0.14 }
      }),
      staart: { kl: '#232126', rand: '#46434a', buiten: '#232126' }
    },
    v: {
      dons: 0.86,
      veld: lijf({ kop: '#96734f', hals: '#94714e', borst: '#8d6643', rug: '#70513a', flank: '#8b6646', stuit: '#6b4d37' }),
      na: (c, e) => {
        golfjes(c, BORSTV, '#33231a', 700, 0.7);
        strepen7(c, HOOFDV, { n: 300, richting: e.richting, lang: 13, kl: '#4b3424', a: 0.5, br: 1.2 });
      },
      over: c => {
        zijde(c, '#8f6a49');
        golfjes(c, ZIJ, '#2f2018', 1500, 0.8);
        schouder(
          c,
          [
            ['#4a3425', '#3a281d', '#b08860'],
            ['#543b2a', '#402c20', '#a67c55']
          ],
          9
        );
      },
      onder: '#5c4230',
      snavel: ['#7d8172', '#565a4e'],
      punt: '#a6a996',
      borstel: '#8a6846',
      oog: { om: '#3a281c', iris: '#2a1812', ring: '#bb9a74' },
      wingschaduw: 0.34,
      w: spiegelw('#5d4231', '#4a3426', '#ab835c', '#4a3628'),
      staart: { kl: '#4d382a', rand: '#8a6a4c', buiten: '#5a4231' }
    }
  });
  /* ---------- zeekoet en alk ---------- */
  const duiker = o => ({
    dons: 0.8,
    veld: lijf({ kop: o.kl, hals: o.winter ? WIT : o.kl, borst: WIT, rug: o.kl, flank: WIT, stuit: WIT }),
    vlek: [
      [BORST, WIT, 5, 1],
      [HOOFD, o.kl, 3.4, 1],
      [RUGD, o.kl, 4, 1],
      ...(o.winter
        ? [
            [
              [
                [150, 262],
                [186, 250],
                [214, 246],
                [246, 226],
                [286, 224],
                [296, 252],
                [288, 300],
                [292, 344],
                [250, 356],
                [176, 350],
                [150, 300]
              ],
              '#f7f5ee',
              4,
              1
            ]
          ]
        : []),
      ...(o.vlek || [])
    ],
    na: (c, e) => strepen(c, e, { vak: [240, 450, 600, 540], n: 60, kl: '#7d7672', lang: 26, a: 0.2 }),
    over: c => {
      zijde(c, '#f3f1ea', 0.8);
      if (o.streep) strepen7(c, ZIJ, { n: 34, richting: () => [0.98, 0.16], lang: 34, kl: '#857b74', a: 0.42, br: 1.3 });
      schouder(
        c,
        [
          [o.kl, mixh(o.kl, '#0c0b0c', 0.3), mixh(o.kl, '#b9aea4', 0.26)],
          [mixh(o.kl, '#0c0b0c', 0.12), mixh(o.kl, '#0c0b0c', 0.36), mixh(o.kl, '#b9aea4', 0.2)]
        ],
        9
      );
    },
    schild: o.schild,
    onder: WIT,
    snavel: o.snavel,
    borstel: o.kl,
    oog: { om: '#121011', iris: '#1d1412', ring: mixh(o.kl, '#9a8f86', 0.3) },
    wingschaduw: 0.34,
    w: spiegelw(o.kl, mixh(o.kl, '#0c0b0c', 0.3), mixh(o.kl, '#b9aea4', 0.2), o.kl, {
      arm: {
        links: o.kl,
        rechts: mixh(o.kl, '#0c0b0c', 0.3),
        rand: mixh(o.kl, '#b9aea4', 0.14),
        randdik: 0.1,
        kleurT: t => (t > 0.9 ? hex('#f5f3ec') : null)
      }
    }),
    staart: { kl: mixh(o.kl, '#0c0b0c', 0.2), rand: mixh(o.kl, '#b9aea4', 0.2), buiten: o.kl }
  });
  const oorlijn = kl => c =>
    rietlijn(
      c,
      [
        [234, 226],
        [256, 238],
        [274, 256],
        [280, 276]
      ],
      3.6,
      300,
      kl,
      0.92,
      12
    );
  Object.assign(SOORT.zeekoet.kleed, {
    m: duiker({ kl: '#4b3b33', snavel: ['#37322f', '#1d1a19'], streep: 1 }),
    w: duiker({ kl: '#54463e', snavel: ['#3a3532', '#1f1c1b'], streep: 1, winter: 1, schild: oorlijn('#3f332d') })
  });
  // witte streep dwars over de snavel van de alk, en een dunne lijn naar het oog
  const alkbek = lijn2 => c => {
    rietlijn(
      c,
      [
        [122, 238],
        [114, 262],
        [118, 298]
      ],
      3,
      260,
      '#f6f4ee',
      1,
      8
    );
    for (const x of [136, 148])
      rietlijn(
        c,
        [
          [x, 236],
          [x - 6, 256],
          [x - 4, 272]
        ],
        1.2,
        90,
        '#5b5654',
        0.8,
        6
      );
    if (lijn2)
      rietlijn(
        c,
        [
          [164, 226],
          [184, 218],
          [206, 218]
        ],
        2.6,
        220,
        '#f6f4ee',
        1,
        8
      );
  };
  Object.assign(SOORT.alk.kleed, {
    m: duiker({ kl: '#1f1d20', snavel: ['#242224', '#121113'], schild: alkbek(1) }),
    w: duiker({ kl: '#262326', snavel: ['#2a2729', '#151415'], winter: 1, schild: alkbek(0) })
  });
  /* ---------- jan-van-gent ---------- */
  const gent = o => c => {
    // zwarte huid tussen snavel en oog, en donkere naden op de snavel
    rietlijn(
      c,
      [
        [198, 166],
        [210, 160],
        [222, 160]
      ],
      2.6,
      200,
      o,
      0.95,
      7
    );
    rietlijn(
      c,
      [
        [198, 184],
        [208, 192],
        [216, 204]
      ],
      1.5,
      160,
      o,
      0.9,
      8
    );
    rietlijn(
      c,
      [
        [100, 192],
        [150, 180],
        [198, 170]
      ],
      1.2,
      240,
      '#5c6b76',
      0.7,
      8
    );
  };
  const VLIES = [
    [230, 240],
    [300, 250],
    [420, 360],
    [560, 420],
    [420, 450],
    [300, 420],
    [220, 340]
  ];
  Object.assign(SOORT.janvangent.kleed, {
    m: {
      ...meeuw({
        kop: '#ecc98c',
        nek: '#f0d6a6',
        hals: '#f4e6cc',
        rug: '#f4f2eb',
        dek: '#f6f4ee',
        rand: '#dddcd6',
        armrand: '#dcdbd5',
        hand: '#201d1e',
        handrand: '#3b3738',
        snavel: ['#bccad3', '#8fa2af'],
        iris: '#d5e4ea',
        om: '#1c2630',
        ring: '#6f9ab6',
        ringw: 2.6,
        poot: '#3a3c39',
        schild: gent('#1d2126')
      })
    },
    j: meeuw({
      dons: 0.9,
      kop: '#5b5049',
      hals: '#675b52',
      borst: '#7a6d62',
      buik: '#a3978a',
      rug: '#4d443e',
      dek: '#4a413c',
      schub: '#463d38',
      rand: '#cfc5b6',
      armrand: '#8d8176',
      hand: '#231f1e',
      handrand: '#3f3936',
      st: '#443b36',
      na: (c, e) => {
        for (const P of [KOPZ16.map(op), VLIES]) strepen7(c, P, { n: 420, richting: e.richting, lang: 5, kl: '#efe9dd', a: 0.8, br: 2 });
      },
      snavel: ['#6b7177', '#464b50'],
      iris: '#8fa0a8',
      om: '#1b1b1d',
      ring: '#6b7c88',
      poot: '#3a3837',
      schild: gent('#1d1c1e')
    })
  });
  /* ---------- drieteenmeeuw ---------- */
  const W3 = k => {
    // de zwarte band van de W loopt schuin over de vleugeldekveren
    k.w.midden = { links: '#2d2c2f', rechts: '#38373b', rand: '#5b5b60', randdik: 0.14 };
    return k;
  };
  Object.assign(SOORT.drieteenmeeuw.kleed, {
    m: meeuw({
      rug: '#97a2ad',
      rand: '#bcc5cc',
      snavel: ['#e0ce5a', '#bdaa3a'],
      iris: '#2a1b14',
      om: '#c0452f',
      ring: '#c0452f',
      ringw: 1.7,
      poot: '#2a2626'
    }),
    j: W3(
      meeuw({
        rug: '#a0a9b2',
        boeg: '#29282b',
        rand: '#c6cdd2',
        st: WIT,
        stband: '#232225',
        snavel: ['#2c292a', '#161415'],
        iris: '#1f1512',
        ring: '#5b5350',
        poot: '#3a3230',
        vlek: [
          [
            [
              [276, 232],
              [292, 240],
              [318, 276],
              [336, 300],
              [306, 304],
              [282, 276]
            ],
            '#29282b',
            5,
            1
          ],
          [
            [
              [246, 226],
              [266, 224],
              [270, 246],
              [252, 250]
            ],
            '#3b3a3e',
            5,
            0.95
          ]
        ]
      })
    )
  });
  Object.assign(HULP6, { ZEE35: ZEE, auk35: duiker, HOOFD35: HOOFD });
}
