// Veertigste groep, op de winterzee: roodkeelduiker, kuifduiker, roodhalsfuut, middelste zaagbek en zwarte zee-eend.
// Achtergrond: de zee van groep vijfendertig op een koude, heldere ochtend.
function winterzee(B, H2) {
  const k = openzee(B, H2),
    c = k.getContext('2d'),
    s = B / 800;
  zaad = 4011;
  c.globalCompositeOperation = 'multiply';
  const g = c.createLinearGradient(0, 0, 0, H2);
  g.addColorStop(0, '#d9d3e6');
  g.addColorStop(0.5, '#ffe6da');
  g.addColorStop(0.54, '#cfdbe6');
  g.addColorStop(1, '#b9cbdc');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.globalCompositeOperation = 'source-over';
  c.filter = `blur(${26 * s}px)`;
  const z = c.createRadialGradient(610 * s, 0.44 * H2, 0, 610 * s, 0.44 * H2, 250 * s);
  z.addColorStop(0, 'rgba(255,236,208,.95)');
  z.addColorStop(1, 'rgba(255,226,206,0)');
  c.fillStyle = z;
  c.fillRect(0, 0, B, 0.53 * H2);
  c.filter = `blur(${3 * s}px)`;
  for (let i = 0; i < 60; i++) {
    const t = R();
    c.fillStyle = `rgba(255,234,212,${rr(0.16, 0.46)})`;
    c.beginPath();
    c.ellipse((610 + rr(-1, 1) * (24 + t * 110)) * s, H2 * (0.535 + t * 0.4), rr(12, 50) * (0.4 + t) * s, (1 + t * 3) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const {
      lijf,
      golfjes,
      spiegelw,
      rietlijn,
      ZEE35,
      ZAAG28,
      kopvorm28,
      grijsbeest28,
      glans28,
      kuif28,
      zijde28,
      schouder28,
      KOP28,
      KONT28,
      BORST28,
      futen6,
      dod28,
      FLANK
    } = HULP6,
    FU = SOORT.fuut,
    GF = SOORT.geoordefuut,
    WE = SOORT.wildeeend,
    WATER = { ...ZEE35, decor: winterzee };
  // de fuut met een kortere hals: alles boven 420 zakt; f = lengte, d = dikte van de hals
  const hals = (f, d = 1) => {
    const p = ([x, y, ...r]) => [y < 420 ? 238 + (x - 238) * (d + (1 - d) * klem((y - 330) / 90)) : x, y < 420 ? 420 - (420 - y) * f : y, ...r];
    return p;
  };
  const fuutvorm = (f, d, bek) => {
    const h = hals(f, d),
      o = h([214, 140]),
      // de snavel schuift mee met de kop, zonder te vervormen
      dx = h([183, 156])[0] - 183,
      dy = o[1] - 140,
      q = ([x, y]) => bek([x, y]).map((v, i) => v + (i ? dy : dx));
    return {
      ...FU,
      ...WATER,
      romp: FU.romp.map(h),
      richt: FU.richt.map(h),
      oog: [o[0], o[1], 8.8],
      boven: FU.boven.map(q),
      beneden: FU.beneden.map(q),
      mond: FU.mond.map(q),
      basis: [q([180, 142])[0], q([180, 142])[1], q([180, 174])[1]],
      kleed: {},
      dy,
      h
    };
  };
  Object.assign(SOORT, {
    // rechte onderkant, iets opgewipt
    roodkeelduiker: fuutvorm(0.84, 1.16, ([x, y]) => [186 - (186 - x) * 0.96, y - Math.max(0, 180 - x) ** 1.4 * 0.05]),
    kuifduiker: {
      ...GF,
      ...WATER,
      boven: GF.boven.map(([x, y]) => [194 - (194 - x) * 0.82, y]),
      beneden: GF.beneden.map(([x, y]) => [194 - (194 - x) * 0.82, y]),
      mond: GF.mond.map(([x, y]) => [194 - (194 - x) * 0.82, y]),
      kleed: {}
    },
    roodhalsfuut: fuutvorm(0.8, 1.1, ([x, y]) => [186 - (186 - x) * 0.92, 158 + (y - 158) * 1.06]),
    middelstezaagbek: {
      ...WE,
      ...ZAAG28(1.04),
      ...WATER,
      romp: kopvorm28(WE.romp, [
        [
          [174, 190],
          [172, 200]
        ],
        [
          [206, 166],
          [202, 178]
        ],
        [
          [246, 162],
          [248, 170]
        ],
        [
          [282, 178],
          [284, 182]
        ]
      ]),
      kleed: {}
    },
    zwartezeeeend: {
      ...WE,
      ...HULP6.KLEINBEK(0.84),
      ...WATER,
      staart: { van: [640, 458], naar: [768, 418], dik: 0.9 },
      kleed: {}
    }
  });
  const RK = SOORT.roodkeelduiker,
    RH = SOORT.roodhalsfuut,
    lap = (V, P) => P.map(V.h);
  const HALSV = [
    [184, 170],
    [206, 172],
    [232, 176],
    [240, 214],
    [240, 270],
    [246, 330],
    [250, 380],
    [232, 420],
    [208, 410],
    [200, 380],
    [200, 320],
    [196, 250],
    [188, 204]
  ];
  // algemene duiker: kop, voorhals, nek, borst, rug en flank
  const duiker = (V, o) => {
    const k = futen6({ kruin: o.kruin, nek: o.nek, rug: o.rug, flank: o.flank, fl: o.fl, vr: o.vr, snavel: o.snavel, vlek: o.vlek });
    k.veld = [
      [200, 110, o.kruin, 1.3],
      [240, 112, o.kruin, 1.3],
      [200, 170, o.wang, 1.3],
      [240, 170, o.wang, 1.2],
      [262, 230, o.nek, 1.3],
      [266, 330, o.nek, 1.3],
      [210, 260, o.hals, 1.4],
      [212, 380, o.hals, 1.4],
      [220, 480, o.borst, 1.4],
      [300, 430, o.rug, 1.2],
      [420, 446, o.rug, 1.4],
      [560, 460, o.rug, 1.4],
      [680, 510, o.rug, 1.4],
      [300, 530, o.flank, 1.4],
      [440, 550, o.flank, 1.4],
      [580, 556, o.flank, 1.3]
    ].map(([x, y, a, b]) => [...V.h([x, y]), a, b]);
    k.over = (c, e) => {
      veren(
        c,
        [
          [244, 500],
          [320, 490],
          [420, 504],
          [540, 530],
          [600, 546],
          [560, 576],
          [420, 586],
          [290, 574]
        ],
        o.flank,
        [0.99, 0.05],
        { lang: 24, aantal: 1700, a: 0.5 }
      );
      strepen(c, e, { vak: [260, 490, 590, 584], n: 110, kl: o.fl, lang: 26, a: 0.36 });
      o.over && o.over(c, e);
    };
    k.na = o.na;
    k.schild = o.schild;
    k.punt = o.punt;
    k.borstel = o.borstel || o.wang;
    k.oog = o.oog;
    if (o.effen) k.w = gewoon(o.rug, mixh(o.rug, '#1c1714', 0.4), o.vr, {});
    return k;
  };
  const strepenlijn = (c, L, w, n, kl, a) => L.forEach(P => rietlijn(c, P, w, n, kl, a, 10));
  // witte spikkels op de rug van de roodkeelduiker in de winter
  const spikkels = c => {
    for (let i = 0; i < 330; i++) {
      const t = R(),
        x = 300 + t * 380,
        y = 440 + t * 62 + (R() + R() - 1) * 42;
      c.save();
      c.translate(x, y);
      c.rotate(0.7);
      c.fillStyle = css(hex('#f4f2ea'), rr(0.7, 0.95));
      c.fillRect(0, 0, rr(4, 7), rr(1.6, 2.4));
      c.rotate(-1.2);
      c.fillRect(0, 0, rr(4, 7), rr(1.6, 2.4));
      c.restore();
    }
  };
  Object.assign(RK.kleed, {
    m: duiker(RK, {
      kruin: '#8b9096',
      wang: '#9a9fa4',
      nek: '#8d9298',
      hals: '#9b9fa3',
      borst: '#f1eee6',
      effen: 1,
      rug: '#5b524b',
      flank: '#a39a8f',
      fl: '#6b625a',
      vr: '#7d736a',
      snavel: ['#4a4a4e', '#27272a'],
      oog: { om: '#5a2a24', iris: '#b5301f', ring: '#a56a60' },
      vlek: [
        [
          lap(RK, [
            [200, 214],
            [224, 204],
            [242, 236],
            [248, 300],
            [252, 360],
            [238, 402],
            [214, 404],
            [204, 370],
            [203, 300],
            [200, 250]
          ]),
          '#8e2f1f',
          4,
          1
        ]
      ],
      na: c =>
        strepenlijn(
          c,
          [0, 1, 2, 3].map(i =>
            lap(RK, [
              [246 + i * 5, 118 + i * 3],
              [258 + i * 4, 170],
              [256 + i * 4, 240],
              [260 + i * 5, 320],
              [272 + i * 6, 380]
            ])
          ),
          1.4,
          240,
          '#eceae4',
          0.75
        )
    }),
    w: duiker(RK, {
      kruin: '#8d8d8e',
      wang: '#f6f3ec',
      nek: '#a7a6a4',
      hals: '#f9f7f1',
      borst: '#faf8f2',
      effen: 1,
      rug: '#6d6a68',
      flank: '#dcd8d0',
      fl: '#96918a',
      vr: '#a5a19b',
      snavel: ['#a3a6aa', '#6f7378'],
      oog: { om: '#6b2f28', iris: '#a8321f', ring: '#d8c9be' },
      vlek: [
        [
          lap(RK, [
            [182, 128],
            [204, 100],
            [240, 94],
            [268, 118],
            [276, 170],
            [272, 240],
            [280, 330],
            [262, 330],
            [256, 240],
            [252, 160],
            [234, 124],
            [204, 122]
          ]),
          '#8c8c8d',
          5,
          0.9
        ],
        [lap(RK, HALSV), '#faf8f2', 5, 0.95]
      ],
      over: spikkels
    })
  });
  /* ---------- roodhalsfuut ---------- */
  const PETR = [
      [176, 132],
      [194, 100],
      [228, 90],
      [262, 102],
      [280, 130],
      [282, 176],
      [264, 172],
      [250, 146],
      [214, 142],
      [188, 150]
    ],
    WANGR = [
      [186, 156],
      [212, 148],
      [248, 150],
      [262, 176],
      [252, 204],
      [220, 212],
      [196, 200],
      [184, 180]
    ],
    geelbasis = c => {
      // gele voet aan de donkere snavel
      for (const P of [RH.boven, RH.beneden]) {
        c.save();
        pad(c, lijn(P, 1, 10));
        c.clip();
        const g = c.createLinearGradient(138, 0, 188, 0);
        g.addColorStop(0, 'rgba(232,190,64,0)');
        g.addColorStop(0.6, 'rgba(232,190,64,.95)');
        g.addColorStop(1, 'rgba(238,200,76,1)');
        c.fillStyle = g;
        c.fillRect(110, 100, 90, 200);
        c.restore();
      }
    };
  Object.assign(RH.kleed, {
    m: duiker(RH, {
      kruin: '#1d1a1c',
      wang: '#c9c8c6',
      nek: '#7a2f1c',
      hals: '#97391f',
      borst: '#9a4327',
      rug: '#463d38',
      flank: '#a08a78',
      fl: '#5e4a3d',
      vr: '#6f6258',
      snavel: ['#322d2c', '#191615'],
      oog: { om: '#2b1d19', iris: '#4b2015', ring: '#6b5a50' },
      borstel: '#b9b7b4',
      vlek: [
        [lap(RH, PETR), '#1b181a', 3, 1],
        [lap(RH, WANGR).map(([x, y]) => [221 + (x - 221) * 1.12, y + (y > 290 ? 5 : 0)]), '#f4f1ea', 3, 1],
        [lap(RH, WANGR), '#c3c2c1', 4, 1]
      ],
      schild: geelbasis
    }),
    w: duiker(RH, {
      kruin: '#3f3a38',
      wang: '#dcd8d1',
      nek: '#8b8580',
      hals: '#b9b2a9',
      borst: '#d9d4cb',
      rug: '#5d5650',
      flank: '#c3bcb2',
      fl: '#857d74',
      vr: '#8d857c',
      snavel: ['#5a5450', '#35302e'],
      oog: { om: '#3a2c26', iris: '#4b2418', ring: '#a59a90' },
      borstel: '#d0cbc3',
      vlek: [
        [lap(RH, PETR), '#3d3735', 6, 0.95],
        [lap(RH, WANGR), '#e2ded7', 7, 0.9]
      ],
      schild: geelbasis
    })
  });
  /* ---------- kuifduiker ---------- */
  const horens = c => {
    // gouden band van de snavel door het oog naar het achterhoofd
    for (let i = 0; i < 520; i++) {
      const t = R();
      pluk(
        c,
        204 + t * 72,
        298 - t * 26 + rr(-1, 1) * (4 + t * 9),
        -0.34 - t * 0.12 + rr(-0.14, 0.14),
        rr(12, 24) * (0.8 + t * 0.6),
        hex(['#eeb03a', '#dd8c28', '#f6cb62', '#c8761f'][(R() * 4) | 0]),
        0.86,
        0.8,
        4,
        0.14
      );
    }
    // het oog weer vrijmaken
    const [x, y] = SOORT.kuifduiker.oog;
    for (const [r, kl] of [
      [11.6, '#a5331f'],
      [9.6, '#dc3a1e'],
      [5, '#140d0c']
    ]) {
      c.fillStyle = kl;
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
    }
    c.fillStyle = 'rgba(255,255,255,.9)';
    c.beginPath();
    c.arc(x - 3, y - 3.4, 2.2, 0, 7);
    c.fill();
  };
  const punt = c => {
    // witte snavelpunt
    const V = SOORT.kuifduiker;
    for (const P of [V.boven, V.beneden]) {
      c.save();
      pad(c, lijn(P, 1, 10));
      c.clip();
      c.fillStyle = 'rgba(240,234,222,.95)';
      c.fillRect(80, 280, 48, 60);
      c.restore();
    }
  };
  const kuifd = (o, zomer) => {
    const k = dod28(o);
    k.schild = c => {
      zomer && horens(c);
      punt(c);
    };
    k.punt = undefined;
    k.oog = { ...k.oog, iris: '#dc3a1e', ring: '#a5331f' };
    return k;
  };
  Object.assign(SOORT.kuifduiker.kleed, {
    m: kuifd(
      {
        kruin: '#1a1819',
        nek: '#1b191a',
        wang: '#1d1a1b',
        hals: '#8f3d20',
        borst: '#98432a',
        flank: '#97452a',
        rug: '#2c2726',
        kont: '#b79a80',
        streep: '#5e2817',
        hoek: '#1c1a1b',
        snavel: ['#2f2b2c', '#171415'],
        onder: ['#2f2b2c', '#171415'],
        vlek: [
          [
            [
              [200, 346],
              [240, 356],
              [290, 356],
              [300, 400],
              [276, 440],
              [226, 452],
              [196, 430],
              [202, 390]
            ],
            '#93401f',
            5,
            1
          ]
        ]
      },
      1
    ),
    w: kuifd({
      kruin: '#242122',
      nek: '#3b3737',
      wang: '#f6f3ec',
      hals: '#f3f0e8',
      borst: '#f1ede5',
      flank: '#c9c4bb',
      rug: '#3a3534',
      kont: '#efebe2',
      streep: '#7a746d',
      hoek: '#f6f3ec',
      snavel: ['#6d6f73', '#45474b'],
      onder: ['#8a8c90', '#5f6165'],
      vlek: [
        [
          [
            [196, 306],
            [232, 304],
            [270, 306],
            [282, 326],
            [264, 350],
            [226, 356],
            [200, 342]
          ],
          '#faf8f2',
          3,
          1
        ]
      ]
    })
  });
  /* ---------- middelste zaagbek ---------- */
  const RING = [
      [184, 316],
      [240, 326],
      [306, 316],
      [312, 352],
      [240, 368],
      [170, 356]
    ],
    piek =
      (kl, n = 150) =>
      c =>
        kuif28(
          c,
          [
            [286, 188, -0.1],
            [300, 204, 0.12],
            [304, 226, 0.3],
            [306, 250, 0.52]
          ],
          kl,
          n,
          [26, 54]
        );
  Object.assign(SOORT.middelstezaagbek.kleed, {
    m: {
      dons: 0.84,
      veld: lijf({ kop: '#15382f', borst: '#b27a4e', rug: '#232428', flank: '#b9b9b6', stuit: '#a3a5a6' }),
      vlek: [
        [KOP28, glans28('#0d2420', '#1c4a3b'), 3, 1],
        [BORST28, '#b57f54', 4, 1],
        [RING, '#f6f3ea', 3, 1],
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
        [KONT28, '#a9aaaa', 7, 1]
      ],
      na: (c, e) =>
        strepen7(
          c,
          BORST28.map(([x, y]) => [236 + (x - 236) * 0.8, 450 + (y - 450) * 0.8]),
          { n: 260, richting: e.richting, lang: 14, kl: '#4d2f1c', a: 0.6, br: 1.7 }
        ),
      over: c => {
        zijde28(c, '#c3c3c0', '#77787a');
        // zwart schildje met witte ruiten bij de schouder
        veren(
          c,
          [
            [282, 392],
            [322, 382],
            [340, 420],
            [330, 470],
            [296, 480],
            [276, 440]
          ],
          '#1b1b1f',
          [0.4, 0.92],
          { lang: 20, aantal: 900, a: 0.92 }
        );
        for (const [x, y, r] of [
          [296, 408, 0.3],
          [318, 418, 0.4],
          [292, 436, 0.3],
          [316, 446, 0.5],
          [302, 462, 0.4]
        ]) {
          c.save();
          c.translate(x, y);
          c.rotate(r);
          c.fillStyle = '#f6f3ea';
          c.beginPath();
          c.ellipse(0, 0, 9.6, 6, 0, 0, 7);
          c.fill();
          c.restore();
        }
        schouder28(
          c,
          [
            ['#24252a', '#191a1e', '#44474d'],
            ['#2b2c31', '#1d1e22', '#4b4e55']
          ],
          7,
          388
        );
      },
      schild: piek(['#0f2823', '#183f33', '#0c1f1b']),
      onder: '#a9aaaa',
      snavel: ['#d2402c', '#9c2a1e'],
      punt: '#7a2219',
      borstel: '#11302a',
      oog: { om: '#0d211d', iris: '#c5301e', ring: '#2a5146' },
      wingschaduw: 0.3,
      w: spiegelw('#f3ece2', '#d8d4cc', '#ffffff', '#f5f4ef', {
        midden: { links: '#f7f1e8', rechts: '#e6e0d6', rand: '#ffffff', randdik: 0.16 },
        groot: { links: '#f5efe6', rechts: '#e2dcd2', rand: '#2a2b30', randdik: 0.16 },
        hand: { links: '#2d2e33', rechts: '#1d1e22', rand: '#54575d', randdik: 0.14 },
        tert: { links: '#f3ede4', rechts: '#d9d5cd', rand: '#2a2b30', randr: '#2a2b30', randdik: 0.16 }
      }),
      staart: { kl: '#7d7f82', rand: '#b7b9ba', buiten: '#7d7f82' }
    },
    v: grijsbeest28({
      kop: '#a3633f',
      borst: '#c2b8ab',
      rug: '#857c74',
      flank: '#a69d94',
      vlek: [
        [KOP28, (x, y) => mix(hex('#ad6b45'), hex('#8a5233'), klem((x - 200) / 120)), 8, 0.95],
        [
          [
            [172, 268],
            [200, 280],
            [226, 300],
            [220, 340],
            [186, 346],
            [168, 310]
          ],
          '#dccbb6',
          9,
          0.8
        ]
      ],
      schild: piek(['#9a5a38', '#b0704a', '#84492c'], 130),
      snavel: ['#c4493a', '#8f2f23'],
      punt: '#6d241b',
      iris: '#a83a26',
      onder: '#cdc6bc'
    })
  });
  /* ---------- zwarte zee-eend ---------- */
  const ZZ = SOORT.zwartezeeeend;
  Object.assign(ZZ.kleed, {
    m: {
      dons: 0.86,
      veld: lijf({ kop: '#1b1a1e', borst: '#1e1d21', rug: '#232226', flank: '#222125', stuit: '#1d1c20' }),
      vlek: [],
      na: c => golfjes(c, FLANK, '#37353b', 500, 0.4),
      over: c => {
        zijde28(c, '#242327');
        schouder28(
          c,
          [
            ['#29282d', '#1c1b1f', '#3d3b42'],
            ['#2d2c31', '#1f1e22', '#423f47']
          ],
          9
        );
      },
      schild: c => {
        // zwarte knobbel met een gele vlek op de snavel
        c.save();
        pad(c, lijn(ZZ.boven, 1, 10));
        c.clip();
        const X = ZZ.boven.map(p => p[0]),
          Y = ZZ.boven.map(p => p[1]),
          x = Math.min(...X) + (Math.max(...X) - Math.min(...X)) * 0.55,
          y = Math.min(...Y) + (Math.max(...Y) - Math.min(...Y)) * 0.4,
          g = c.createRadialGradient(x, y, 2, x, y, 26);
        g.addColorStop(0, '#f8c63c');
        g.addColorStop(0.72, '#eba62a');
        g.addColorStop(1, 'rgba(235,166,42,0)');
        c.fillStyle = g;
        c.beginPath();
        c.ellipse(x, y, 27, 15, -0.5, 0, 7);
        c.fill();
        c.restore();
      },
      onder: '#1d1c20',
      snavel: ['#2b292d', '#141316'],
      punt: '#141316',
      borstel: '#1b1a1e',
      oog: { om: '#151418', iris: '#2b1a12', ring: '#d9a23a' },
      wingschaduw: 0.4,
      w: gewoon('#27262a', '#1a191d', '#3b3940', {}),
      staart: { kl: '#1d1c20', rand: '#38363c', buiten: '#1d1c20' }
    },
    v: {
      dons: 0.92,
      veld: lijf({ kop: '#cdbfae', borst: '#5d4c3f', rug: '#4f4138', flank: '#5f4e42', stuit: '#4a3c33' }),
      vlek: [
        [
          [
            [150, 226],
            [166, 180],
            [200, 150],
            [256, 146],
            [300, 176],
            [316, 226],
            [310, 300],
            [290, 300],
            [284, 246],
            [250, 226],
            [200, 226],
            [170, 238]
          ],
          '#3f322b',
          4,
          1
        ]
      ],
      na: c => golfjes(c, FLANK, '#8b7767', 700, 0.4),
      over: c => {
        zijde28(c, '#645346', '#8b7767', 0.4);
        schouder28(
          c,
          [
            ['#55463c', '#43362e', '#7d6a5b'],
            ['#5b4b40', '#483a31', '#846f60']
          ],
          9
        );
      },
      onder: '#4d4038',
      snavel: ['#4b4645', '#2b2827'],
      punt: '#1e1b1b',
      borstel: '#8a7a6b',
      oog: { om: '#30261f', iris: '#3a2217', ring: '#8a7866' },
      wingschaduw: 0.36,
      w: gewoon('#54463c', '#3d312a', '#7a6758', {}),
      staart: { kl: '#41352d', rand: '#6d5b4d', buiten: '#41352d' }
    }
  });
}
