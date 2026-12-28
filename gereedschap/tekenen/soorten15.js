// Vijftiende groep, kleine zangers: rietgors, kleine karekiet, fitis, kuifmees en zwarte mees.
// Geen nieuwe achtergrond: de rietvogels op `moeras`, de andere drie op de gewone tuinachtergrond.
{
  const HM = SOORT.heggenmus,
    TJ = SOORT.tjiftjaf,
    PM = SOORT.pimpelmees,
    tint = (kl, a, b) => {
      const q = rr(a, b);
      return hex(kl).map(v => Math.min(252, v * q));
    };
  // een rij korte veertjes langs een lijn
  const lijntje = (c, P, w, n, kl, a = 0.8, l = 10) => {
    const u = lijn(P, 0, 30);
    for (let i = 0; i < n; i++) {
      const j = (R() * (u.length - 2)) | 0;
      pluk(
        c,
        u[j][0] + rr(-1, 1),
        u[j][1] + rr(-w, w),
        Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]),
        rr(0.7, 1.2) * l,
        hex(kl),
        a,
        0.7,
        3,
        0.2
      );
    }
  };
  /* ---------- zitplaatsen ---------- */
  // geknakte rietstengel met een paar rechte stengels eromheen
  const RIETZIT = c => {
    riet8(c, [
      [704, 90, 13, 24, 1],
      [764, 220, 11, 12],
      [30, 300, 11, -16, 1],
      [82, 430, 9, -10]
    ]);
    tak(
      c,
      [
        [-20, 640],
        [150, 616],
        [320, 606],
        [540, 604],
        [820, 566]
      ],
      21,
      16,
      hex('#c2a566'),
      { knoop: [0.22, 0.52, 0.8] }
    );
    for (const [x, y, h, l] of [
      [560, 602, -0.9, 150],
      [128, 618, -2.4, 130],
      [640, 594, 0.7, 120]
    ]) {
      const e = [x + Math.cos(h) * l, y + Math.sin(h) * l + 26];
      buis(c, [[x, y], [x + Math.cos(h) * l * 0.55, y + Math.sin(h) * l * 0.66], e], 6, 0.8, hex('#a8a45c'));
    }
  };
  const DENZIT = c => {
    const hout = hex('#8d6f55');
    for (const [P, w, n] of [
      [
        [
          [820, 440],
          [736, 400],
          [660, 300]
        ],
        9,
        230
      ],
      [
        [
          [-20, 470],
          [40, 430],
          [74, 330]
        ],
        9,
        210
      ],
      [
        [
          [600, 612],
          [680, 676],
          [776, 706]
        ],
        9,
        240
      ]
    ])
      spar(c, P, w, n, 38);
    tak(
      c,
      [
        [-20, 630],
        [150, 610],
        [330, 600],
        [540, 596],
        [820, 560]
      ],
      30,
      20,
      hout,
      { knoop: [0.28, 0.64], mos: ['#b9b48c', '#a9ad8c'], grens: 1 }
    );
    spar(
      c,
      [
        [560, 594],
        [680, 582],
        [820, 560]
      ],
      10,
      280,
      38
    );
    // dennenappel: schubben van onder naar boven, elke rij over de vorige
    const x0 = 100,
      y0 = 668;
    for (let r = 9; r >= 0; r--) {
      const v = r / 9,
        y = y0 - 40 + v * 78,
        b = 27 * Math.sin(0.42 + v * 2.3),
        m = 5 - (r % 2);
      for (let i = 0; i <= m; i++) {
        const u = i / m - 0.5,
          x = x0 + u * 2 * b * 0.86,
          kl = tint('#9a7350', 1.12 - Math.abs(u + 0.18) * 0.7, 1.2 - Math.abs(u + 0.18) * 0.7);
        c.save();
        c.translate(x, y);
        c.rotate(-u * 0.9);
        c.shadowColor = 'rgba(40,22,10,.6)';
        c.shadowBlur = 3 * K;
        c.shadowOffsetY = 2 * K;
        c.fillStyle = css(kl);
        c.beginPath();
        c.moveTo(-9, -8);
        c.quadraticCurveTo(-11, 7, 0, 11);
        c.quadraticCurveTo(11, 7, 9, -8);
        c.fill();
        c.shadowColor = 'transparent';
        c.fillStyle = css(mix(kl, [240, 214, 176], 0.5), 0.8);
        c.beginPath();
        c.ellipse(0, 5, 4.6, 2.6, 0, 0, 7);
        c.fill();
        c.restore();
      }
    }
  };
  /* ---------- rietgors ---------- */
  const KOPR = [
      [130, 160],
      [144, 112],
      [174, 84],
      [214, 78],
      [254, 92],
      [282, 126],
      [292, 168],
      [282, 204],
      [252, 220],
      [214, 218],
      [176, 206],
      [138, 196]
    ],
    BEF = [
      [130, 180],
      [164, 188],
      [206, 204],
      [232, 232],
      [232, 276],
      [208, 314],
      [176, 322],
      [146, 306],
      [132, 262],
      [126, 214]
    ],
    KRAAG = [
      [150, 186],
      [186, 194],
      [226, 206],
      [262, 206],
      [292, 178],
      [306, 188],
      [304, 224],
      [272, 250],
      [240, 256],
      [214, 234],
      [180, 212]
    ],
    WANGR = [
      [188, 152],
      [216, 146],
      [250, 154],
      [268, 176],
      [256, 200],
      [222, 204],
      [196, 188]
    ];
  const rietg = o => ({
    dons: o.dons || 0.98,
    veld: deelveld({ kruin: o.kop, nek: o.nek, rug: o.rug, stuit: o.stuit, keel: o.keel, borst: o.borst, flank: o.flank, buik: o.buik }),
    vlek: o.vlek,
    na: (c, e) => {
      if (o.na) o.na(c, e);
      strepen7(
        c,
        [
          [236, 300],
          [290, 400],
          [390, 496],
          [300, 500],
          [226, 440],
          [196, 360]
        ],
        { n: o.fn || 80, richting: e.richting, lang: 20, kl: o.fstreep || '#8a6a4c', a: 0.5, br: 1.1 }
      );
    },
    over: (c, e) => {
      strepen(c, e, {
        vak: [250, 150, 480, 430],
        n: 74,
        kl: o.streep,
        lang: 25,
        a: 0.6,
        dik: 4,
        waar: (x, y) => e.buiten(x, y) && (y < 30 + x * 0.62 || x > 390) && x > (o.sx || 300)
      });
      if (o.over) o.over(c, e);
    },
    onder: o.buik,
    snavel: o.snavel || ['#4a4541', '#23201f'],
    ondersnavel: o.ondersnavel || ['#6d6761', '#3d3936'],
    borstel: o.kop,
    mondhoek: o.mondhoek,
    oog: { iris: '#2a1a12', om: mixh(o.kop, '#17120f', 0.6), ring: o.ring || mixh(o.kop, '#6b6460', 0.4), ringa: 0.5 },
    poot: '#7b5b4c',
    wingschaduw: 0.42,
    w: gewoon(o.dek, '#40332a', o.rand, {
      midden: { links: '#4a382a', rechts: '#3d2e23', rand: o.rand, randdik: 0.44 },
      groot: { links: '#46352a', rechts: '#3a2c23', rand: o.rand, randdik: 0.42 },
      tert: { links: '#3f3027', rechts: '#322620', rand: '#b87a4a', randr: '#b87a4a', randdik: 0.42 },
      hand: { links: '#463930', rechts: '#332a24', rand: '#a98d6a', randdik: 0.2 }
    }),
    staart: { kl: '#352d28', buiten: '#f3efe6', rand: '#83715c' }
  });
  // vrouw en jong: bruin met strepen op de kop
  const kopstreep = o => (c, e) => {
    lijntje(
      c,
      [
        [158, 132],
        [184, 118],
        [220, 118],
        [254, 138],
        [276, 166]
      ],
      4.4,
      330,
      o.licht,
      0.78,
      11
    );
    lijntje(
      c,
      [
        [156, 192],
        [186, 206],
        [220, 212],
        [250, 204]
      ],
      4,
      260,
      o.licht,
      0.8,
      10
    );
    lijntje(
      c,
      [
        [148, 196],
        [168, 212],
        [196, 228],
        [222, 240]
      ],
      5,
      300,
      o.donker,
      0.72,
      11
    );
    lijntje(
      c,
      [
        [154, 128],
        [178, 100],
        [212, 90],
        [248, 104],
        [274, 136]
      ],
      5,
      200,
      o.donker,
      0.5,
      11
    );
    strepen7(
      c,
      [
        [140, 240],
        [200, 240],
        [250, 250],
        [262, 330],
        [232, 400],
        [176, 370],
        [146, 300]
      ],
      {
        n: o.bn || 150,
        richting: e.richting,
        lang: 18,
        kl: o.donker,
        a: 0.55,
        br: 1.2
      }
    );
  };
  Object.assign(SOORT, {
    rietgors: {
      ...HM,
      decor: moeras,
      romp: slank(HM.romp, 0.95),
      oog: [190, 144, 9.8],
      boven: [
        [104, 171],
        [115, 157],
        [133, 149],
        [150, 147],
        [156, 158],
        [152, 168],
        [124, 170]
      ],
      beneden: [
        [107, 173],
        [124, 171.4],
        [152, 167.4],
        [153, 180],
        [136, 184],
        [118, 180]
      ],
      mond: [
        [105, 172.2],
        [124, 171],
        [140, 171.6],
        [157, 164]
      ],
      basis: [150, 149, 184],
      vleugel: [
        [230, 266],
        [484, 508]
      ],
      staart: { van: [454, 466], naar: [672, 674], vork: 1, dik: 1.04 },
      poten: [
        [
          [330, 506],
          [316, 596]
        ],
        [
          [284, 494],
          [256, 600]
        ]
      ],
      pootw: 7.6,
      zit: RIETZIT,
      kleed: {}
    },
    karekiet: {
      ...TJ,
      decor: moeras,
      romp: slank(
        [
          [136, 158],
          [146, 130],
          [172, 104],
          [212, 90],
          [250, 98],
          [276, 122],
          [298, 158],
          [334, 200],
          [386, 250],
          [430, 316],
          [462, 384],
          [484, 440],
          [488, 468],
          [464, 492],
          [414, 508],
          [350, 514],
          [286, 504],
          [230, 470],
          [186, 412],
          [160, 348],
          [148, 288],
          [142, 236],
          [136, 196]
        ],
        0.86
      ),
      oog: [194, 146, 10],
      // lange, platte snavel
      boven: [
        [82, 168],
        [102, 159.4],
        [128, 153],
        [150, 149],
        [157, 157],
        [152, 165],
        [112, 167.6]
      ],
      beneden: [
        [86, 170],
        [112, 168.6],
        [152, 164.4],
        [153, 171.6],
        [134, 175],
        [108, 173.4]
      ],
      mond: [
        [82, 169.4],
        [112, 168.4],
        [158, 162]
      ],
      basis: [151, 149, 178],
      staart: { van: [456, 466], naar: [668, 676], dik: 0.98, vork: -0.6 },
      poten: [
        [
          [326, 504],
          [314, 596]
        ],
        [
          [282, 492],
          [254, 600]
        ]
      ],
      poot: '#8d7b68',
      zit: RIETZIT,
      kleed: {}
    },
    fitis: {
      ...TJ,
      vleugel: [
        [230, 264],
        [512, 526]
      ],
      poot: '#c69a72',
      kleed: {}
    },
    kuifmees: { ...PM, poot: '#6b6a5e', zit: DENZIT, kleed: {} },
    zwartemees: {
      ...SOORT.koolmees,
      romp: slank(SOORT.pimpelmees.romp, 0.97),
      oog: [192, 146, 10],
      ...FIJN,
      basis: [150, 151, 178],
      vleugel: PM.vleugel,
      onder: PM.onder,
      broek: PM.broek,
      poten: PM.poten,
      staart: { van: [444, 470], naar: [628, 628], vork: 1, dik: 0.94 },
      poot: '#6a727b',
      pootw: 8.6,
      zit: DENZIT,
      kleed: {}
    }
  });
  Object.assign(SOORT.rietgors.kleed, {
    m: rietg({
      kop: '#1f1b1b',
      nek: '#f3eee3',
      rug: '#9a6f49',
      stuit: '#9b938a',
      keel: '#1f1b1b',
      borst: '#e6dfd2',
      flank: '#ddd3c2',
      buik: '#efe9dd',
      streep: '#2e221a',
      dek: '#9b6a43',
      rand: '#cda677',
      fn: 70,
      vlek: [
        [KRAAG, '#f6f1e7', 5],
        [KOPR, (x, y) => mix(hex('#1b1818'), hex('#373234'), klem((128 - y) / 70)), 4],
        [BEF, '#1d1a1a', 5]
      ],
      na: c => {
        // witte baardstreep van de snavel naar de kraag
        lijntje(
          c,
          [
            [150, 184],
            [176, 196],
            [206, 208],
            [238, 220]
          ],
          5.4,
          420,
          '#f7f3ea',
          0.9,
          11
        );
      }
    }),
    v: rietg({
      kop: '#8f7150',
      nek: '#a48c6c',
      rug: '#94724e',
      stuit: '#a18a6e',
      keel: '#ece1cc',
      borst: '#e4d6bd',
      flank: '#dccbb0',
      buik: '#efe7d8',
      streep: '#33261c',
      dek: '#97693f',
      rand: '#cfae80',
      fn: 120,
      fstreep: '#7a5b40',
      ring: '#e6d8bb',
      vlek: [[WANGR, '#7f6244', 6, 0.9]],
      na: kopstreep({ licht: '#f0e4cb', donker: '#3b2b1f' })
    }),
    j: rietg({
      dons: 1.12,
      kop: '#a18560',
      nek: '#ab9471',
      rug: '#9a7c56',
      stuit: '#ab9170',
      keel: '#eadbb8',
      borst: '#e2cfa8',
      flank: '#dcc8a2',
      buik: '#efe5cd',
      streep: '#3b2c1f',
      dek: '#a07447',
      rand: '#d6b888',
      fn: 150,
      fstreep: '#6d5136',
      ring: '#e4d2aa',
      mondhoek: '#eac878',
      vlek: [[WANGR, '#86694a', 7, 0.8]],
      na: kopstreep({ licht: '#ecdab2', donker: '#46331f', bn: 250 })
    })
  });
  /* ---------- kleine karekiet ---------- */
  const rietz = (rug, stuit, borst, flank, buik, o = {}) => ({
    dons: o.dons || 0.94,
    veld: deelveld({ kruin: rug, nek: rug, rug, stuit, keel: '#f4eee0', borst, flank, buik }),
    vlek: [
      [
        [
          [200, 164],
          [232, 158],
          [258, 174],
          [254, 202],
          [226, 210],
          [202, 194]
        ],
        mixh(rug, borst, 0.36),
        8,
        0.8
      ]
    ],
    na: c => {
      // kort, vaag streepje voor het oog en een lichte oogring
      lijntje(
        c,
        [
          [158, 146],
          [172, 137],
          [186, 133],
          [200, 134]
        ],
        2.6,
        110,
        '#e8dabd',
        0.6,
        8
      );
      lijntje(
        c,
        [
          [156, 158],
          [170, 154],
          [184, 150]
        ],
        2.6,
        90,
        mixh(rug, '#2c2018', 0.5),
        0.5,
        8
      );
    },
    onder: buik,
    snavel: ['#6d5c4b', '#3a3028'],
    ondersnavel: ['#d2ab80', '#a88160'],
    borstel: mixh(rug, borst, 0.3),
    mondhoek: o.mondhoek,
    oog: { om: mixh(rug, '#2a2018', 0.3), iris: o.iris || '#4a3524', ring: '#ece0c6' },
    wingschaduw: 0.4,
    w: gewoon(rug, '#54463a', mixh(rug, '#e0c49a', 0.4)),
    staart: { kl: mixh(rug, '#54463a', 0.4), rand: mixh(rug, '#e0c49a', 0.3) }
  });
  Object.assign(SOORT.karekiet.kleed, {
    m: rietz('#8b7253', '#a27a4e', '#ede2cd', '#e6d6b8', '#f3ecdd'),
    j: rietz('#987550', '#b07e4a', '#eedcbb', '#e8d2a8', '#f4e9d2', { dons: 1.08, mondhoek: '#efcb72', iris: '#3b2b20' })
  });
  /* ---------- fitis ---------- */
  const N = TJ.kleed.n;
  Object.assign(SOORT.fitis.kleed, {
    m: {
      ...N,
      vorm: undefined,
      veld: deelveld({
        kruin: '#838259',
        nek: '#838259',
        rug: '#838259',
        stuit: '#8f9159',
        keel: '#ece3ae',
        borst: '#ebe3bb',
        flank: '#e6dfbe',
        buik: '#f5f1e2'
      }),
      vlek: [N.vlek[0], N.vlek[1], [N.vlek[2][0], '#c6c088', 8, 0.75]]
    },
    j: {
      ...N,
      vorm: undefined,
      dons: 1.08,
      veld: deelveld({
        kruin: '#868a52',
        nek: '#868a52',
        rug: '#868a52',
        stuit: '#969b54',
        keel: '#f0dd76',
        borst: '#efdc7c',
        flank: '#e6d582',
        buik: '#f3e8a6'
      }),
      vlek: [[N.vlek[0][0], '#f3df72', 4, 0.95], N.vlek[1], [N.vlek[2][0], '#d2c669', 8, 0.75]],
      onder: '#f2e6a0',
      mondhoek: '#f0cf5a'
    }
  });
  /* ---------- kuifmees ---------- */
  const kuifje = (c, n, l, o) => {
    // veren vanaf de kruin die samen naar achteren in een punt lopen: zwart met een witte zoom
    const top = [212 + l, 88 - l * 0.72];
    for (let r = 0; r < 5; r++)
      for (let i = 0; i < n; i++) {
        const t = klem(i / (n - 1) + rr(-0.03, 0.03)),
          x = 160 + t * 118,
          y = 112 - Math.sin(t * 2.5 + 0.4) * 34 + t * 26 + r * 3,
          d = [0.98, 0.8, 0.62, 0.44, 0.28][r] * rr(0.9, 1.05),
          ex = x + (top[0] - x) * d + (t - 0.5) * 22 * (1 - d) + rr(-2, 2),
          ey = y + (top[1] - y) * d + rr(-2, 2),
          P = [
            [x, y],
            [x + (ex - x) * 0.42 - 6 + t * 3, y + (ey - y) * 0.6 - 2],
            [ex, ey]
          ],
          u = lijn(P, 0, 12);
        // penseelstreken langs de veer, zodat de voet in het dons opgaat
        for (let q = 0; q < 34; q++) {
          const k = (R() * (u.length - 1)) | 0,
            h = Math.atan2(u[k + 1][1] - u[k][1], u[k + 1][0] - u[k][0]),
            v = rr(-1, 1),
            b = 4.6 * (1 - (k / u.length) * 0.6);
          pluk(
            c,
            u[k][0] - Math.sin(h) * v * b,
            u[k][1] + Math.cos(h) * v * b,
            h,
            rr(9, 15),
            Math.abs(v) < 0.56 ? hex(o.zwart) : tint(o.wit, 0.94, 1),
            0.85,
            0.9,
            3,
            0.16
          );
        }
      }
  };
  const kuifm = o => ({
    dons: o.dons || 1,
    veld: deelveld({ kruin: o.wit, nek: o.wit, rug: o.rug, stuit: o.rug, keel: o.zwart, borst: o.borst, flank: o.flank, buik: o.buik }),
    vlek: [
      // wit gezicht
      [
        [
          [132, 170],
          [142, 122],
          [170, 88],
          [214, 74],
          [258, 86],
          [288, 114],
          [302, 158],
          [298, 200],
          [264, 226],
          [212, 226],
          [164, 208],
          [138, 192]
        ],
        o.wit,
        4
      ],
      // zwarte bef
      [
        [
          [134, 178],
          [156, 184],
          [184, 200],
          [204, 220],
          [198, 244],
          [172, 254],
          [146, 246],
          [130, 216]
        ],
        o.zwart,
        4
      ],
      // band van de bef naar de nek
      [
        [
          [180, 214],
          [214, 234],
          [252, 232],
          [286, 212],
          [300, 166],
          [318, 160],
          [328, 208],
          [300, 252],
          [250, 270],
          [196, 262],
          [172, 244]
        ],
        o.zwart,
        3,
        o.band || 0.95
      ]
    ],
    na: (c, e) => {
      // boog door het oog en achter de wang langs
      lijntje(
        c,
        [
          [160, 158],
          [184, 148],
          [214, 146],
          [244, 152],
          [266, 172],
          [268, 198],
          [254, 214]
        ],
        4.4,
        620,
        o.zwart,
        0.9,
        10
      );
      // geschubd voorhoofd
      for (let r = 0; r < 5; r++)
        for (let i = 0; i < 7 + r * 2; i++) {
          const t = i / (6 + r * 2),
            x = 152 + r * 9 + t * (60 + r * 8),
            y = 134 - r * 9 - Math.sin(t * 2.2) * 15 - t * 6;
          if (e.M.in(x, y) < 0.8 || Math.hypot(x - 193, y - 146) < 17) continue;
          for (let j = 0; j < 5; j++) pluk(c, x + rr(-1.6, 1.6), y + rr(-1, 1), -0.7 + t * 0.7, rr(5, 8), hex(o.zwart), 0.75, 0.8, 3, 0.3);
        }
    },
    schild: c => kuifje(c, o.n, o.l, o),
    onder: o.buik,
    snavel: ['#3b3835', '#191716'],
    borstel: o.zwart,
    mondhoek: o.mondhoek,
    oog: { om: o.zwart, iris: o.iris || '#6b3a20', ring: '#4d4640', ringa: 0.5 },
    wingschaduw: 0.42,
    w: gewoon(o.rug, '#5a4d40', '#a48e70'),
    staart: { kl: '#75644f', rand: '#a18b6d' }
  });
  Object.assign(SOORT.kuifmees.kleed, {
    m: kuifm({ wit: '#f3efe5', zwart: '#232020', rug: '#917858', borst: '#ede4d2', flank: '#e6d3b3', buik: '#efe7d8', n: 13, l: 92 }),
    j: kuifm({
      dons: 1.12,
      wit: '#ece4d2',
      zwart: '#45403a',
      band: 0.7,
      rug: '#947e60',
      borst: '#ebe1cc',
      flank: '#e4d3b5',
      buik: '#ede5d3',
      n: 10,
      l: 56,
      iris: '#46301f',
      mondhoek: '#ecca7c'
    })
  });
  /* ---------- zwarte mees ---------- */
  const KAPZ = [
      [126, 168],
      [134, 118],
      [164, 84],
      [212, 68],
      [260, 78],
      [294, 108],
      [314, 152],
      [330, 196],
      [318, 226],
      [286, 246],
      [240, 256],
      [206, 256],
      [196, 280],
      [174, 292],
      [146, 280],
      [130, 238]
    ],
    WANGZ = [
      [154, 182],
      [178, 168],
      [208, 160],
      [240, 158],
      [264, 170],
      [276, 196],
      [268, 224],
      [240, 238],
      [206, 236],
      [176, 222]
    ],
    NEKZ = [
      [286, 118],
      [304, 134],
      [320, 170],
      [330, 206],
      [316, 214],
      [300, 180],
      [286, 148]
    ];
  const zwmees = o => ({
    dons: o.dons || 1,
    veld: deelveld({ kruin: o.zwart, nek: o.zwart, rug: o.rug, stuit: o.stuit, keel: o.zwart, borst: o.borst, flank: o.flank, buik: o.buik }),
    vlek: [
      [KAPZ, (x, y) => mix(hex(o.zwart), hex(o.glans), klem((132 - y) / 80)), 4],
      [WANGZ, o.wit, 4],
      [NEKZ, o.wit, 4]
    ],
    onder: o.buik,
    snavel: ['#36363a', '#151517'],
    borstel: o.zwart,
    mondhoek: o.mondhoek,
    oog: { om: o.zwart, iris: '#3a2419', ring: o.glans },
    wingschaduw: 0.42,
    w: gewoon(o.rug, '#454a50', '#8f979a', {
      midden: { links: o.rug, rechts: o.rug, rand: o.rug, kleurT: na(0.66, hex(o.streep), null) },
      groot: { links: '#5c646b', rechts: '#525a61', rand: '#8a9398', kleurT: na(0.76, hex(o.streep), null) }
    }),
    staart: { kl: '#5f676d', rand: '#8f979a' }
  });
  Object.assign(SOORT.zwartemees.kleed, {
    m: zwmees({
      zwart: '#17171b',
      glans: '#343b4c',
      wit: '#f8f6ef',
      rug: '#788087',
      stuit: '#97917f',
      borst: '#eee6d6',
      flank: '#e7d8bd',
      buik: '#f0e8da',
      streep: '#f7f5ee'
    }),
    j: zwmees({
      dons: 1.12,
      zwart: '#3f3f3b',
      glans: '#5a5b54',
      wit: '#efe6b4',
      rug: '#80857d',
      stuit: '#919078',
      borst: '#ede4bd',
      flank: '#dfd0a2',
      buik: '#efe7c8',
      streep: '#efe8c6',
      mondhoek: '#efcf6a'
    })
  });
  Object.assign(HULP6, { RIETZIT, rietlijn: lijntje, rietz15: rietz });
  Object.assign(HULP6, { zwmees15: zwmees });
}
