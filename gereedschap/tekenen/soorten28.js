// Achtentwintigste groep, winter op het water: nonnetje, grote zaagbek, brilduiker, topper en dodaars.
// Achtergrond: een plas in de vorst, met berijpte bomen, sneeuw op de oever en schotsen ijs.
function vorst(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.42;
  zaad = 2811;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#b9cbd8'],
    [0.55, '#dbe2e4'],
    [1, '#f3e6dc']
  ]);
  const zon = c.createRadialGradient(B * 0.3, h * 0.66, 0, B * 0.3, h * 0.66, B * 0.5);
  zon.addColorStop(0, 'rgba(255,248,232,1)');
  zon.addColorStop(0.1, 'rgba(255,244,226,.8)');
  zon.addColorStop(1, 'rgba(255,240,222,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h);
  c.lineCap = 'round';
  // verre bosrand onder de rijp
  c.filter = `blur(${8 * s}px)`;
  for (let i = 0; i < 80; i++) {
    c.fillStyle = css(hex(['#b7c3c9', '#c9d2d4', '#a9b7bf'][(R() * 3) | 0]), rr(0.25, 0.55));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, h - rr(6, 40) * s, rr(18, 52) * s, rr(10, 30) * s, 0, 0, 7);
    c.fill();
  }
  // berijpte bomen
  const boom = (x, y, l, a, w, d) => {
    if (d > 6 || l < 5) return;
    const x2 = x + Math.cos(a) * l,
      y2 = y + Math.sin(a) * l;
    c.strokeStyle = d < 2 ? 'rgba(128,132,136,.55)' : `rgba(236,241,243,${0.42 + d * 0.05})`;
    c.lineWidth = w * s;
    c.beginPath();
    c.moveTo(x * s, y);
    c.lineTo(x2 * s, y + (y2 - y) * s);
    c.stroke();
    for (const q of [-1, 0.15, 1]) boom(x2, y + (y2 - y) * s, l * rr(0.62, 0.8), a + q * rr(0.24, 0.5), w * 0.66, d + 1);
  };
  c.filter = `blur(${2.6 * s}px)`;
  for (const [x, m] of [
    [70, 1.15],
    [560, 0.8],
    [690, 1.2]
  ])
    boom(x, h, 44 * m, -1.57, 9 * m, 0);
  // besneeuwde oever
  c.filter = `blur(${4 * s}px)`;
  for (let i = 0; i < 40; i++) {
    c.fillStyle = `rgba(250,252,252,${rr(0.5, 0.9)})`;
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, h - rr(-2, 7) * s, rr(40, 110) * s, rr(3, 8) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#cfdde0'],
    [0.3, '#9fbac3'],
    [1, '#5f8492']
  ]);
  c.save();
  c.beginPath();
  c.rect(0, h, B, H2);
  c.clip();
  c.filter = `blur(${2.4 * s}px)`;
  for (let i = 0; i < 260; i++) {
    const y = R() ** 1.4,
      l = (20 + y * 120) * rr(0.5, 1.2);
    c.fillStyle = R() < 0.6 ? `rgba(246,250,250,${rr(0.1, 0.4)})` : `rgba(48,82,98,${rr(0.05, 0.18)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + (10 + y * (H2 / s - h / s)) * s, l * s, (1 + y * 3.6) * s, 0, 0, 7);
    c.fill();
  }
  // dun ijs langs de oever en losse schotsen
  c.filter = `blur(${2 * s}px)`;
  for (let i = 0; i < 26; i++) {
    const t = i < 16 ? R() * 0.16 : rr(0.2, 0.42),
      x = i < 16 ? rr(-40, 840) : R() < 0.5 ? rr(-60, 130) : rr(690, 860),
      y = h + (6 + t * 430) * s,
      r = (30 + t * 160) * rr(0.6, 1.2),
      n = 7;
    c.beginPath();
    for (let j = 0; j < n; j++) {
      const a = (j / n) * 6.283 + rr(-0.2, 0.2);
      c.lineTo(x * s + Math.cos(a) * r * s, y + Math.sin(a) * r * 0.16 * s);
    }
    c.closePath();
    c.fillStyle = `rgba(240,247,249,${rr(0.5, 0.86)})`;
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,.7)';
    c.lineWidth = 1.4 * s;
    c.stroke();
  }
  c.restore();
  c.filter = 'none';
  return k;
}
{
  const { lijf, golfjes, spiegelw, FLANK, KLEINBEK, rietlijn } = HULP6,
    WE = SOORT.wildeeend;
  // berijpt riet en een ijsschots op de voorgrond
  const RIJP = L => c => {
    zaad = 58;
    rietkant(c, L, 520);
    for (const [x, top, , h] of L)
      for (let i = 0; i < 60; i++) {
        const t = R();
        c.fillStyle = `rgba(252,254,255,${rr(0.5, 0.95)})`;
        c.beginPath();
        c.arc(x + h * t + rr(-6, 1), 520 + (top - 520) * t, rr(0.8, 2.2), 0, 7);
        c.fill();
      }
    rimpels(c, 440, 580, 60);
  };
  const SCHOTS = (c, x, y, r, z) => {
    zaad = z;
    const n = 9,
      P = [...Array(n)].map((_, i) => {
        const a = (i / n) * 6.283 + rr(-0.16, 0.16);
        return [x + Math.cos(a) * r * rr(0.86, 1.1), y + Math.sin(a) * r * 0.24];
      });
    const vorm = dy => {
      c.beginPath();
      P.forEach(([a, b]) => c.lineTo(a, b + dy));
      c.closePath();
    };
    vorm(9);
    c.fillStyle = 'rgba(132,172,186,.85)';
    c.fill();
    vorm(0);
    const g = c.createLinearGradient(0, y - r * 0.24, 0, y + r * 0.24);
    g.addColorStop(0, '#fbfdfd');
    g.addColorStop(1, '#d6e6ea');
    c.fillStyle = g;
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,.95)';
    c.lineWidth = 1.6;
    c.stroke();
    c.save();
    c.clip();
    for (let i = 0; i < 7; i++) {
      c.strokeStyle = `rgba(150,186,198,${rr(0.2, 0.5)})`;
      c.lineWidth = rr(0.7, 1.6);
      c.beginPath();
      const a = x + rr(-r, r),
        b = y + rr(-r, r) * 0.2;
      c.moveTo(a, b);
      c.lineTo(a + rr(-50, 50), b + rr(-9, 9));
      c.lineTo(a + rr(-90, 90), b + rr(-16, 16));
      c.stroke();
    }
    c.restore();
  };
  const WINTER = {
    decor: vorst,
    zit: RIJP([
      [706, 210, 10, 14],
      [744, 130, 11, 26],
      [778, 250, 9, 10],
      [24, 260, 10, -8],
      [60, 340, 8, -14]
    ]),
    voor: c => {
      spiegel(c, 562, { lijf: [176, 706], midden: [430, 300] });
      SCHOTS(c, 92, 706, 76, 5);
      SCHOTS(c, 704, 716, 92, 9);
    }
  };
  // punten van de kop verschuiven: [oud, nieuw]
  const kopvorm = (R0, L) =>
    R0.map(p => {
      const q = L.find(([a]) => a[0] === p[0] && a[1] === p[1]);
      return q ? q[1] : p;
    });
  // lange, smalle snavel met een haakje: van een zaagbek
  const ZAAG = f => {
    const g = ([x, y]) => [176 - (176 - x) * f, 254 + (y - 254) * (0.6 + 0.4 * f)];
    return {
      boven: [
        [56, 290],
        [54, 276],
        [68, 268],
        [104, 262],
        [142, 250],
        [166, 236],
        [180, 236],
        [184, 254],
        [172, 264],
        [120, 275],
        [76, 281],
        [64, 292]
      ].map(g),
      beneden: [
        [74, 283],
        [120, 276.6],
        [172, 265.4],
        [170, 275],
        [134, 283],
        [92, 288]
      ].map(g),
      mond: [
        [66, 283.6],
        [120, 275.8],
        [190, 261]
      ].map(g),
      basis: [174, 236, 276]
    };
  };
  Object.assign(SOORT, {
    nonnetje: {
      ...WE,
      ...ZAAG(0.62),
      ...WINTER,
      romp: kopvorm(WE.romp, [
        [
          [246, 162],
          [250, 158]
        ],
        [
          [282, 178],
          [294, 172]
        ],
        [
          [302, 210],
          [318, 208]
        ],
        [
          [306, 248],
          [314, 250]
        ]
      ]),
      kleed: {}
    },
    grotezaagbek: {
      ...WE,
      ...ZAAG(1),
      ...WINTER,
      romp: kopvorm(WE.romp, [
        [
          [174, 190],
          [172, 196]
        ],
        [
          [206, 166],
          [202, 172]
        ],
        [
          [246, 162],
          [246, 164]
        ],
        [
          [282, 178],
          [292, 174]
        ],
        [
          [302, 210],
          [326, 206]
        ],
        [
          [306, 248],
          [334, 246]
        ],
        [
          [300, 290],
          [312, 290]
        ]
      ]),
      kleed: {}
    },
    brilduiker: {
      ...WE,
      ...KLEINBEK(0.62),
      ...WINTER,
      romp: kopvorm(WE.romp, [
        [
          [206, 166],
          [204, 158]
        ],
        [
          [246, 162],
          [246, 134]
        ],
        [
          [282, 178],
          [286, 156]
        ],
        [
          [302, 210],
          [312, 206]
        ],
        [
          [306, 248],
          [316, 252]
        ],
        [
          [300, 290],
          [302, 294]
        ]
      ]),
      kleed: {}
    },
    topper: { ...WE, ...KLEINBEK(0.92), ...WINTER, kleed: {} },
    dodaars: {
      ...SOORT.fuut,
      romp: [
        [182, 322],
        [184, 290],
        [204, 264],
        [238, 252],
        [272, 260],
        [296, 284],
        [306, 318],
        [312, 350],
        [342, 372],
        [402, 378],
        [474, 380],
        [548, 392],
        [604, 418],
        [634, 446],
        [642, 478],
        [622, 528],
        [562, 574],
        [470, 599],
        [360, 599],
        [270, 582],
        [214, 546],
        [190, 498],
        [188, 446],
        [202, 402],
        [202, 370],
        [190, 348]
      ].map(([x, y]) => [x > 330 ? 330 + (x - 330) * 0.84 : x, x > 330 && y < 470 ? y - Math.sin(((x - 330) / 312) * 3.14) * 16 : y]),
      oog: [228, 312, 9.8],
      boven: [
        [112, 346],
        [130, 333],
        [156, 323],
        [178, 315],
        [192, 316],
        [197, 330],
        [188, 338],
        [148, 342]
      ],
      beneden: [
        [118, 348],
        [148, 343],
        [188, 339],
        [187, 349],
        [164, 353],
        [138, 352]
      ],
      mond: [
        [114, 347],
        [148, 342.6],
        [202, 333]
      ],
      basis: [190, 315, 350],
      vleugel: [
        [330, 424],
        [566, 466]
      ],
      wdik: 1.34,
      richt: zwemricht(236, 310, 250, 400),
      voor: c => {
        spiegel(c, 560, { lijf: [196, 592], midden: [390, 240], a: 0.5 });
        plomp(c, 90, 700, 60, 0.3, '#7f9a4e');
        plomp(c, 700, 726, 64, 2.7, '#6f8d47');
      },
      kleed: {}
    }
  });
  const KOP = [
      [140, 130],
      [345, 130],
      [345, 322],
      [250, 332],
      [186, 322],
      [150, 290]
    ],
    KONT = [
      [598, 470],
      [628, 438],
      [690, 444],
      [712, 460],
      [690, 498],
      [640, 540],
      [596, 556]
    ],
    BORST = [
      [180, 322],
      [250, 334],
      [312, 326],
      [330, 366],
      [318, 420],
      [276, 480],
      [234, 560],
      [160, 560],
      [140, 480],
      [146, 410]
    ],
    ZIJ = [
      [240, 462],
      [300, 448],
      [390, 458],
      [480, 478],
      [566, 494],
      [576, 520],
      [520, 534],
      [420, 536],
      [320, 530],
      [250, 508]
    ],
    RUG = [
      [290, 360],
      [400, 378],
      [560, 398],
      [650, 424],
      [600, 440],
      [440, 424],
      [300, 414]
    ];
  const zijde = (c, kl, golf, a = 0.42) => {
      veren(c, ZIJ, kl, [0.99, 0.08], { lang: 22, aantal: 2300, a: 0.74 });
      if (golf) golfjes(c, ZIJ, golf, 900, a);
    },
    // schouderveren die over de vleugel vallen
    schouder = (c, L, n = 9, y0 = 398) => {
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
    },
    glans = (a, b) => (x, y) => mix(hex(a), hex(b), klem(0.5 + Math.sin(x * 0.03 + y * 0.024) * 0.5));
  // losse, spitse veertjes op het achterhoofd
  const kuif = (c, L, kl, n = 120, l = [16, 30]) => {
    for (let i = 0; i < n; i++) {
      const [x, y, h] = L[(R() * L.length) | 0];
      pluk(c, x + rr(-8, 8), y + rr(-8, 8), h + rr(-0.22, 0.22), rr(...l), hex(kl[(R() * kl.length) | 0]), 0.85, 0.6, 4, 0.16);
    }
  };
  const grijsbeest = o => ({
    dons: 0.86,
    veld: lijf({ kop: o.kop, hals: o.borst, borst: o.borst, rug: o.rug, flank: o.flank, stuit: o.stuit || o.rug }),
    vlek: o.vlek,
    na: (c, e) => {
      strepen(c, e, { vak: [240, 440, 610, 590], n: 150, kl: mixh(o.flank, '#4a4e55', 0.4), lang: 22, a: 0.3 });
      o.na && o.na(c, e);
    },
    over: c => {
      zijde(c, o.flank);
      o.over && o.over(c);
    },
    onder: o.onder || '#eceae4',
    snavel: o.snavel,
    ondersnavel: o.ondersnavel || o.snavel,
    punt: o.punt,
    onderpunt: o.punt,
    schild: o.schild,
    borstel: o.kop,
    oog: { om: mixh(o.kop, '#1c1614', 0.5), iris: o.iris, ring: mixh(o.kop, '#efe6da', 0.3) },
    wingschaduw: 0.3,
    w: spiegelw(o.rug, mixh(o.rug, '#26282d', 0.45), mixh(o.rug, '#e4e4e2', 0.35), '#f3f2ec', o.wo || {}),
    staart: { kl: mixh(o.rug, '#3a3c42', 0.4), rand: mixh(o.rug, '#d8d8d6', 0.4), buiten: o.rug }
  });
  /* ---------- nonnetje ---------- */
  const MASKER = [
    [160, 236],
    [180, 212],
    [206, 200],
    [234, 204],
    [246, 226],
    [234, 250],
    [204, 258],
    [172, 262]
  ];
  Object.assign(SOORT.nonnetje.kleed, {
    m: {
      dons: 0.86,
      veld: lijf({ kop: '#f7f6f1', borst: '#f6f5f0', rug: '#2a2b30', flank: '#e6e7e5', stuit: '#8d9298' }),
      vlek: [
        [BORST.map(([x, y]) => [x, y]), '#f7f6f1', 4, 1],
        [MASKER, '#191a1e', 2.2, 1],
        [RUG, '#1f2025', 4, 1],
        [KONT, '#8b9097', 6, 1]
      ],
      na: c => {
        golfjes(c, FLANK, '#8e949a', 1500, 0.42);
      },
      over: c => {
        zijde(c, '#eceeec', '#8e949a', 0.4);
        schouder(
          c,
          [
            ['#f8f8f5', '#e4e6e6', '#ffffff'],
            ['#f8f8f5', '#dfe2e3', '#ffffff'],
            ['#2a2b31', '#1c1d22', '#565960']
          ],
          8
        );
      },
      schild: c => {
        // zwarte streep langs het achterhoofd, onder de witte kuif
        rietlijn(
          c,
          [
            [262, 222],
            [288, 232],
            [304, 252],
            [300, 280]
          ],
          4.4,
          420,
          '#1b1c20',
          0.92,
          13
        );
        // twee dunne zwarte lijnen op de zijborst
        for (const L of [
          [
            [312, 350],
            [282, 378],
            [262, 412],
            [254, 450]
          ],
          [
            [330, 372],
            [308, 400],
            [296, 430],
            [292, 460]
          ]
        ])
          rietlijn(c, L, 2.2, 300, '#1b1c20', 0.9, 11);
        kuif(
          c,
          [
            [270, 172, 0.35],
            [286, 180, 0.6],
            [298, 194, 0.85]
          ],
          ['#fbfaf6', '#ffffff', '#e9eaea'],
          110,
          [14, 24]
        );
      },
      onder: '#8b9097',
      snavel: ['#7f8890', '#4f575f'],
      punt: '#3a4046',
      borstel: '#191a1e',
      oog: { om: '#101115', iris: '#2a1512', ring: '#3a3b42' },
      wingschaduw: 0.3,
      w: spiegelw('#33343a', '#1c1d22', '#62656c', '#f5f4ef', {
        midden: { links: '#f4f4f0', rechts: '#dfe2e2', rand: '#ffffff', randdik: 0.16 },
        tert: { links: '#8d9298', rechts: '#6d7279', rand: '#c3c7ca', randr: '#c3c7ca', randdik: 0.14 }
      }),
      staart: { kl: '#7a7f86', rand: '#b9bdc1', buiten: '#7a7f86' }
    },
    v: grijsbeest({
      kop: '#8f4a2b',
      borst: '#b3b4b3',
      rug: '#6d7076',
      flank: '#a9abac',
      vlek: [
        [
          [
            [166, 262],
            [196, 250],
            [232, 246],
            [270, 256],
            [296, 276],
            [300, 316],
            [260, 332],
            [196, 330],
            [176, 292]
          ],
          '#f7f4ec',
          3,
          1
        ],
        [
          [
            [160, 236],
            [184, 210],
            [212, 204],
            [222, 220],
            [204, 240],
            [168, 256]
          ],
          '#3c241c',
          5,
          0.85
        ]
      ],
      schild: c =>
        kuif(
          c,
          [
            [284, 182, 0.7],
            [300, 204, 1],
            [306, 226, 1.25]
          ],
          ['#96502f', '#7f4026', '#a55c38'],
          90,
          [12, 22]
        ),
      snavel: ['#7f8890', '#4f575f'],
      punt: '#3a4046',
      iris: '#2a1512',
      wo: { midden: { links: '#e9e9e5', rechts: '#cfd1d1', rand: '#f7f7f4', randdik: 0.16 } }
    })
  });
  /* ---------- grote zaagbek ---------- */
  Object.assign(SOORT.grotezaagbek.kleed, {
    m: {
      dons: 0.84,
      veld: lijf({ kop: '#15382f', borst: '#f6ede2', rug: '#25262a', flank: '#f4ece2', stuit: '#9ea3a7' }),
      vlek: [
        [KOP, glans('#0d2420', '#1c4a3b'), 3, 1],
        [BORST, '#f7eee4', 3, 1],
        [
          [
            [320, 360],
            [420, 372],
            [540, 392],
            [610, 410],
            [580, 432],
            [440, 420],
            [330, 408]
          ],
          '#1c1d21',
          4,
          1
        ],
        [KONT, '#a3a8ac', 7, 1]
      ],
      over: c => {
        zijde(c, '#f6eee4');
        schouder(
          c,
          [
            ['#24252a', '#191a1e', '#44474d'],
            ['#2b2c31', '#1d1e22', '#4b4e55']
          ],
          7,
          388
        );
      },
      schild: c =>
        kuif(
          c,
          [
            [296, 190, 0.7],
            [312, 212, 0.95],
            [318, 240, 1.3]
          ],
          ['#0f2823', '#183f33', '#0c1f1b'],
          110,
          [12, 22]
        ),
      onder: '#a3a8ac',
      snavel: ['#d0402c', '#9c2a1e'],
      punt: '#241b1a',
      borstel: '#11302a',
      oog: { om: '#0d211d', iris: '#2b1512', ring: '#2a5146' },
      wingschaduw: 0.3,
      w: spiegelw('#f3ece2', '#d8d4cc', '#ffffff', '#f5f4ef', {
        midden: { links: '#f7f1e8', rechts: '#e6e0d6', rand: '#ffffff', randdik: 0.16 },
        groot: { links: '#f5efe6', rechts: '#e2dcd2', rand: '#ffffff', randdik: 0.16 },
        hand: { links: '#2d2e33', rechts: '#1d1e22', rand: '#54575d', randdik: 0.14 },
        tert: { links: '#f3ede4', rechts: '#d9d5cd', rand: '#2a2b30', randr: '#2a2b30', randdik: 0.16 }
      }),
      staart: { kl: '#8b9095', rand: '#c0c4c7', buiten: '#8b9095' }
    },
    v: grijsbeest({
      kop: '#8a4527',
      borst: '#c9cac8',
      rug: '#8b9197',
      flank: '#b4b8ba',
      vlek: [
        [KOP, (x, y) => mix(hex('#9a5130'), hex('#73371f'), klem((x - 200) / 120)), 3, 1],
        [
          [
            [172, 280],
            [196, 272],
            [214, 284],
            [212, 312],
            [192, 318],
            [178, 304]
          ],
          '#f3ece0',
          3,
          1
        ],
        [
          [
            [190, 330],
            [250, 338],
            [300, 332],
            [306, 352],
            [250, 372],
            [186, 372]
          ],
          '#e6e5e1',
          6,
          0.9
        ]
      ],
      schild: c =>
        kuif(
          c,
          [
            [298, 190, 0.6],
            [314, 210, 0.75],
            [320, 236, 0.95],
            [314, 262, 1.2]
          ],
          ['#8d4729', '#73371f', '#a25a38'],
          190,
          [18, 36]
        ),
      snavel: ['#cc4430', '#982c20'],
      punt: '#2c201e',
      iris: '#33180f'
    })
  });
  /* ---------- brilduiker ---------- */
  const WITVLEK = [
    [178, 250],
    [188, 236],
    [204, 236],
    [212, 250],
    [208, 268],
    [194, 276],
    [180, 270]
  ];
  Object.assign(SOORT.brilduiker, { oog: [224, 214, 9.8] });
  Object.assign(SOORT.brilduiker.kleed, {
    m: {
      dons: 0.84,
      veld: lijf({ kop: '#16332c', borst: '#f7f6f1', rug: '#1f2024', flank: '#f6f5f0', stuit: '#2a2b2f' }),
      vlek: [
        [KOP, glans('#0d221e', '#1d4c3c'), 3, 1],
        [WITVLEK, '#fbfaf6', 1.6, 1],
        [BORST, '#f8f7f2', 3, 1],
        [RUG, '#1c1d21', 4, 1],
        [KONT, '#232428', 5, 1]
      ],
      over: c => {
        zijde(c, '#f8f7f2');
        schouder(
          c,
          [
            ['#fbfaf6', '#eceae4', '#ffffff'],
            ['#24252a', '#17181c', '#3a3c42']
          ],
          10,
          392
        );
        rietlijn(
          c,
          [
            [330, 462],
            [420, 470],
            [510, 484],
            [580, 498]
          ],
          3,
          260,
          '#2a2b30',
          0.6,
          16
        );
      },
      onder: '#26272b',
      snavel: ['#3b4046', '#24282d'],
      punt: '#15171a',
      onderpunt: '#15171a',
      borstel: '#11302a',
      oog: { om: '#0d211d', iris: '#f0c02e', ring: '#24584a' },
      wingschaduw: 0.3,
      w: spiegelw('#26272c', '#17181c', '#494c52', '#f7f6f1', {
        midden: { links: '#f7f6f1', rechts: '#e3e3de', rand: '#ffffff', randdik: 0.16 },
        groot: { links: '#f5f4ef', rechts: '#dddcd7', rand: '#2a2b30', randdik: 0.12 }
      }),
      staart: { kl: '#2d2e33', rand: '#5d6066', buiten: '#2d2e33' }
    },
    v: grijsbeest({
      kop: '#5d3a29',
      borst: '#a6a8a9',
      rug: '#5f6368',
      flank: '#9da0a2',
      vlek: [
        [KOP, (x, y) => mix(hex('#6b4431'), hex('#4c2e20'), klem((x - 200) / 110)), 3, 1],
        [
          [
            [184, 324],
            [250, 334],
            [306, 328],
            [312, 344],
            [250, 358],
            [182, 350]
          ],
          '#f1efe9',
          4,
          0.95
        ]
      ],
      snavel: ['#4b4f55', '#30343a'],
      punt: '#d9a63c',
      iris: '#efd06a',
      wo: { midden: { links: '#d5d6d5', rechts: '#b9bbbc', rand: '#eeeeeb', randdik: 0.16 } }
    })
  });
  /* ---------- topper ---------- */
  Object.assign(SOORT.topper.kleed, {
    m: {
      dons: 0.82,
      veld: lijf({ kop: '#17302c', borst: '#1b1b1e', rug: '#c9cbca', flank: '#f6f5f0', stuit: '#1c1c1f' }),
      vlek: [
        [KOP, glans('#101719', '#1c3f35'), 3, 1],
        [BORST, '#1a1a1d', 4, 1],
        [KONT, '#1c1c1f', 5, 1]
      ],
      na: c => golfjes(c, RUG, '#4d5156', 1500, 0.6),
      over: c => {
        zijde(c, '#f7f6f1');
        schouder(
          c,
          [
            ['#d5d7d6', '#c2c5c5', '#eceded'],
            ['#cdd0cf', '#bbbebf', '#e6e8e7']
          ],
          9,
          392
        );
      },
      onder: '#1c1c1f',
      snavel: ['#a3b8c9', '#7b93a7'],
      punt: '#7b93a7',
      schild: c => {
        c.fillStyle = '#1c1f23';
        c.beginPath();
        c.ellipse(82, 288, 5, 7.6, 0.5, 0, 7);
        c.fill();
      },
      borstel: '#16232a',
      oog: { om: '#101a1c', iris: '#f0c02e', ring: '#2a4f4a' },
      wingschaduw: 0.3,
      w: spiegelw('#b9bcbc', '#5c6065', '#dcdedd', '#f5f4ef'),
      staart: { kl: '#232326', rand: '#4a4b50', buiten: '#232326' }
    },
    v: grijsbeest({
      kop: '#5a3d2c',
      borst: '#6b4a36',
      rug: '#77695d',
      flank: '#a08a76',
      stuit: '#5a493c',
      vlek: [
        [
          [
            [164, 206],
            [182, 196],
            [198, 214],
            [202, 246],
            [204, 278],
            [188, 292],
            [170, 286],
            [160, 244]
          ],
          '#f4efe5',
          2.6,
          1
        ]
      ],
      na: c => golfjes(c, FLANK, '#6b5a4c', 900, 0.3),
      over: c => golfjes(c, ZIJ, '#6b5a4c', 600, 0.3),
      onder: '#5a493c',
      snavel: ['#8b9cab', '#67798a'],
      punt: '#67798a',
      schild: c => {
        c.fillStyle = '#1c1f23';
        c.beginPath();
        c.ellipse(82, 288, 5, 7.6, 0.5, 0, 7);
        c.fill();
      },
      iris: '#e6b93a'
    })
  });
  /* ---------- dodaars ---------- */
  const dod = o => ({
    dons: 1.24,
    veld: [
      [210, 280, o.kruin, 1.3],
      [250, 270, o.kruin, 1.3],
      [290, 300, o.nek, 1.2],
      [300, 350, o.nek, 1.2],
      [216, 350, o.wang, 1.3],
      [250, 360, o.wang, 1.3],
      [220, 420, o.hals, 1.3],
      [220, 500, o.borst, 1.4],
      [270, 520, o.flank, 1.3],
      [360, 410, o.rug, 1.4],
      [480, 420, o.rug, 1.4],
      [580, 440, o.rug, 1.4],
      [380, 520, o.flank, 1.4],
      [500, 540, o.flank, 1.4],
      [612, 500, o.kont, 1.4]
    ],
    vlek: o.vlek,
    na: (c, e) => strepen(c, e, { vak: [250, 440, 610, 590], n: 190, kl: o.streep, lang: 22, a: 0.4 }),
    over: (c, e) => {
      veren(
        c,
        [
          [240, 478],
          [320, 462],
          [420, 472],
          [520, 488],
          [564, 498],
          [540, 556],
          [430, 586],
          [290, 574]
        ],
        o.flank,
        [0.98, 0.12],
        { lang: 26, aantal: 1700, a: 0.6 }
      );
      strepen(c, e, { vak: [250, 470, 556, 586], n: 130, kl: o.streep, lang: 24, a: 0.36 });
      // donzig achterste
      for (let i = 0; i < 420; i++) {
        const t = R();
        pluk(
          c,
          528 + t * 54 + rr(-10, 6),
          424 + t * 90 + rr(-16, 20),
          rr(-0.5, 0.5),
          rr(18, 34),
          hex(R() < 0.6 ? o.kont : mixh(o.kont, '#ffffff', 0.4)),
          0.6,
          0.5,
          5,
          0.4
        );
      }
    },
    schild: c => {
      // lichte mondhoek
      c.fillStyle = o.hoek;
      c.beginPath();
      c.moveTo(178, 333);
      c.quadraticCurveTo(196, 322, 210, 333);
      c.quadraticCurveTo(212, 348, 198, 352);
      c.quadraticCurveTo(184, 350, 178, 333);
      c.fill();
    },
    snavel: o.snavel,
    ondersnavel: o.onder,
    punt: '#d8d2c4',
    borstel: o.kruin,
    oog: { om: mixh(o.kruin, '#120d0b', 0.4), iris: '#4a2318', ring: mixh(o.kruin, '#b5916f', 0.3) },
    wingschaduw: 0.28,
    w: gewoon(o.rug, mixh(o.rug, '#1c1613', 0.4), mixh(o.rug, '#a58c74', 0.4))
  });
  Object.assign(SOORT.dodaars.kleed, {
    m: dod({
      kruin: '#2a211d',
      nek: '#33271f',
      wang: '#8a3a22',
      hals: '#7d3521',
      borst: '#4f3a2d',
      flank: '#6d5442',
      rug: '#3d3029',
      kont: '#b9a48c',
      streep: '#33261e',
      hoek: '#efe08a',
      snavel: ['#2c2725', '#171413'],
      onder: ['#2c2725', '#171413'],
      vlek: [
        [
          [
            [196, 344],
            [214, 332],
            [246, 332],
            [276, 344],
            [286, 380],
            [270, 428],
            [226, 440],
            [198, 420],
            [204, 384]
          ],
          '#93401f',
          6,
          1
        ]
      ]
    }),
    w: dod({
      kruin: '#5f4c3c',
      nek: '#7a6550',
      wang: '#d8bf9c',
      hals: '#d9c09c',
      borst: '#cdb391',
      flank: '#c9ae8b',
      rug: '#64513f',
      kont: '#e8dcc6',
      streep: '#8d7356',
      hoek: '#e6d9b0',
      snavel: ['#6d5e50', '#463b31'],
      onder: ['#d3b88c', '#b09468']
    })
  });
  Object.assign(HULP6, { dod28: dod });
  Object.assign(HULP6, {
    ZAAG28: ZAAG,
    kopvorm28: kopvorm,
    grijsbeest28: grijsbeest,
    glans28: glans,
    kuif28: kuif,
    zijde28: zijde,
    schouder28: schouder,
    KOP28: KOP,
    KONT28: KONT,
    BORST28: BORST
  });
}
