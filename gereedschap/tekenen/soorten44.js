// Vierenveertigste groep, zeldzame rovers: zwarte wouw, grauwe kiekendief, ruigpootbuizerd, smelleken en roodpootvalk.
// Achtergrond: open bouwland met een regenlucht in de verte en laag licht over het veld.
function roofveld(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = 0.66 * H2;
  zaad = 4441;
  const verf = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    for (const [t, kl] of L) g.addColorStop(t, kl);
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  const vlekken = (n, waas, kl, maak) => {
    c.filter = `blur(${waas * s}px)`;
    for (let i = 0; i < n; i++) {
      const [x, y, a, b, al] = maak(i);
      c.fillStyle = css(hex(kl[(R() * kl.length) | 0]), al);
      c.beginPath();
      c.ellipse(x * s, y, a * s, b * s, 0, 0, 7);
      c.fill();
    }
    c.filter = 'none';
  };
  verf(0, h + 2, [
    [0, '#a9bcc8'],
    [0.5, '#cfd8d8'],
    [0.82, '#efe6d2'],
    [1, '#f4dfba']
  ]);
  // brede wolkenbanken met een lichte zoom
  vlekken(26, 24, ['#8fa3b2', '#a3b3bd'], () => [rr(-60, 860), rr(0.02, 0.26) * H2, rr(80, 190), rr(16, 40), rr(0.2, 0.42)]);
  vlekken(22, 18, ['#fbf4e4', '#f3ece0'], () => [rr(-60, 860), rr(0.2, 0.44) * H2, rr(60, 170), rr(6, 18), rr(0.3, 0.6)]);
  // regen die schuin uit de verste bui valt
  c.filter = `blur(${15 * s}px)`;
  for (let i = 0; i < 60; i++) {
    const x = rr(20, 330);
    c.strokeStyle = `rgba(143,163,178,${rr(0.03, 0.08)})`;
    c.lineWidth = rr(14, 40) * s;
    c.beginPath();
    c.moveTo(x * s, 0.2 * H2);
    c.lineTo((x - 40) * s, h);
    c.stroke();
  }
  c.filter = 'none';
  vlekken(80, 7, ['#8d9c8c', '#a1ab93', '#7f9187'], () => [rr(-40, 840), h - rr(0, 20) * s, rr(16, 44), rr(6, 20), rr(0.3, 0.6)]);
  verf(h, H2, [
    [0, '#d8c78c'],
    [0.3, '#b9b06a'],
    [1, '#8a8a4e']
  ]);
  // akkerranden die naar de horizon lopen
  c.filter = `blur(${7 * s}px)`;
  for (let i = -9; i < 18; i++) {
    c.strokeStyle = css(hex(i % 2 ? '#e3d49a' : '#8f9553'), 0.3);
    c.lineWidth = 16 * s;
    c.beginPath();
    c.moveTo((400 + (i - 4) * 26) * s, h + 4 * s);
    c.lineTo((400 + (i - 4) * 190) * s, H2 + 20 * s);
    c.stroke();
  }
  c.filter = 'none';
  vlekken(150, 5, ['#e8dba4', '#a5a55c', '#c9bb78', '#7d8449'], () => {
    const d = R();
    return [rr(-20, 820), h + d * 260 * s, rr(8, 26) * (0.6 + d), rr(3, 8) * (0.6 + d), rr(0.2, 0.5)];
  });
  return k;
}
{
  const { buiz12, dief8, toren12, HALM12, wouw31, snav31, vlekjes12, broek12, huid, banden12 } = HULP6,
    BZ = SOORT.buizerd,
    KD = SOORT.kiekendief,
    TV = SOORT.torenvalk;
  const voor = c =>
    gras(
      c,
      [
        [-10, 270, 776, 56, 150],
        [490, 810, 776, 56, 140]
      ],
      ['#b9b06a', '#a0a258', '#d0c080', '#86904c']
    );
  // een dode eik: grijze tak met korstmos en een afgebroken zijtak
  const dodetak = (dik, y) => c => {
    zaad = 441;
    const hout = hex('#8d8072');
    tak(
      c,
      [
        [650, y + 14],
        [712, y - 70],
        [726, y - 170],
        [770, y - 250]
      ],
      dik * 0.5,
      7,
      hout
    );
    tak(
      c,
      [
        [150, y + 10],
        [92, y - 60],
        [70, y - 130]
      ],
      dik * 0.4,
      6,
      hout
    );
    tak(
      c,
      [
        [-20, y + 46],
        [170, y + 14],
        [390, y],
        [600, y + 8],
        [820, y + 40]
      ],
      dik,
      dik * 0.8,
      hout,
      { knoop: [0.2, 0.55, 0.82] }
    );
    for (let i = 0; i < 240; i++) {
      const x = rr(-10, 810);
      c.fillStyle = css(hex(['#c9cda6', '#aab58c', '#dcd9b8'][(R() * 3) | 0]), rr(0.2, 0.6));
      c.beginPath();
      c.ellipse(x, y + 2 + ((x - 390) / 420) ** 2 * 42 + rr(-dik * 0.4, dik * 0.2), rr(1.4, 5), rr(1, 3), rr(-0.4, 0.4), 0, 7);
      c.fill();
    }
  };
  const klein = (V, f) => V.map(([x, y]) => (y > 200 ? [330 + (x - 330) * (f + (1 - f) * Math.max(0, 1 - (y - 200) / 60)), y] : [x, y]));
  Object.assign(SOORT, {
    zwartewouw: {
      ...BZ,
      ...snav31(BZ, [228, 128], 1, 0.94),
      decor: roofveld,
      staart: { van: [480, 480], naar: [642, 672], dik: 1.02 },
      zit: dodetak(44, 668),
      voor: undefined,
      kleed: {}
    },
    grauwekiekendief: {
      ...KD,
      decor: roofveld,
      romp: klein(KD.romp, 0.94),
      wdik: 1.14,
      zit: c => {
        HALM12(c, [
          [70, 790, 290, -16],
          [118, 790, 230, 12],
          [736, 790, 300, 20],
          [690, 790, 220, -10]
        ]);
        paal(c, 366, 662, 160, { kl: '#8f8474' });
      },
      voor,
      kleed: {}
    },
    ruigpootbuizerd: {
      ...BZ,
      ...snav31(BZ, [228, 128], 0.88, 0.88),
      decor: roofveld,
      zit: c => paal(c, 372, 664, 210, { kl: '#8b8070' }),
      voor,
      kleed: {}
    },
    smelleken: {
      ...TV,
      decor: roofveld,
      staart: { van: [476, 470], naar: [622, 684], dik: 1.06 },
      zit: c => paal(c, 356, 640, 170, { kl: '#948874' }),
      voor,
      kleed: {}
    },
    roodpootvalk: {
      ...TV,
      decor: roofveld,
      staart: { van: [476, 470], naar: [634, 700], dik: 1.0 },
      zit: dodetak(34, 646),
      voor: undefined,
      kleed: {}
    }
  });
  /* ---------- zwarte wouw ---------- */
  const ONDIEP = [
    [[512, 486], [656, 672], 15],
    [[508, 492], [672, 700], 15],
    [[498, 506], [632, 690], 15],
    [[492, 512], [636, 712], 15]
  ];
  Object.assign(SOORT.zwartewouw.kleed, {
    m: wouw31({
      vork: ONDIEP,
      kop: '#aea393',
      nek: '#8d7c69',
      keel: '#b9ad9c',
      borst: '#6d5241',
      buik: '#70503b',
      rug: '#4f3d31',
      dek: '#6b5341',
      zoom: '#8f7358',
      broek: '#6f4c37',
      streep: '#4a3d33',
      lengte: '#33231a',
      iris: '#e2cf93',
      staart: '#6d5441'
    }),
    j: wouw31({
      vork: ONDIEP,
      kop: '#a58c6e',
      nek: '#7e674f',
      keel: '#bda583',
      borst: '#86694d',
      buik: '#957555',
      rug: '#54402f',
      dek: '#6d543f',
      zoom: '#d2b48a',
      broek: '#87664a',
      streep: '#ead4ac',
      lengte: '#e3cba2',
      iris: '#4f3524',
      staart: '#745a45'
    })
  });
  /* ---------- grauwe kiekendief ---------- */
  const ROMPZIJ = [
    [240, 300],
    [300, 300],
    [334, 360],
    [380, 430],
    [450, 486],
    [410, 520],
    [330, 510],
    [276, 456],
    [244, 384]
  ];
  const grauwm = dief8({
    kruin: '#8a949d',
    nek: '#88929b',
    wang: '#939ca4',
    keel: '#9aa3aa',
    borst: '#9ba4ab',
    borst2: '#d7d8d6',
    buik: '#f1efe8',
    rug: '#7c8790',
    stuit: '#8d979f',
    broek: '#f1ede4',
    masker: '#747f88',
    ma: 0.36,
    iris: '#f0c52c',
    om: '#5f6970',
    w: gewoon('#7f8a93', '#6b767f', '#a7b0b6', {
      klein: [
        [205, 205, '#88939b'],
        [250, 185, '#838e96'],
        [295, 190, '#7c8790']
      ],
      arm: { links: '#8b959d', rechts: '#77828b', rand: '#a9b2b8', randdik: 0.16, kleurT: t => (t > 0.4 && t < 0.56 ? hex('#26262c') : null) },
      hand: { links: '#24242a', rechts: '#17171c', rand: '#45464e', randdik: 0.14 }
    }),
    staart: { kl: '#98a2aa', buiten: '#d6d8d6', rand: '#c3c9cc' }
  });
  const na0 = grauwm.na;
  grauwm.na = (c, e) => {
    na0(c, e);
    // roestbruine lengtestrepen op de witte buik
    vlekjes12(c, ROMPZIJ, { n: 62, br: 19, stap: 34, lang: 34, dik: 2.6, kl: '#b0673c', a: 0.8, richting: e.richting, M: e.M });
  };
  const over0 = grauwm.over;
  grauwm.over = (c, e) => {
    over0(c, e);
    vlekjes12(
      c,
      [
        [310, 480],
        [440, 496],
        [430, 560],
        [340, 580]
      ],
      { n: 14, br: 18, stap: 26, lang: 24, dik: 2, kl: '#b87048', a: 0.6, richting: () => [0.1, 0.99] }
    );
  };
  const grauwv = dief8({
    kruin: '#6f563f',
    nek: '#8d7155',
    wang: '#b3977a',
    keel: '#ead9bc',
    borst: '#dcc39d',
    borst2: '#e6d0ac',
    buik: '#ecdab8',
    rug: '#675040',
    broek: '#e6cda4',
    streep: '#8a5a38',
    sn: 420,
    sa: 0.6,
    masker: '#3f2e22',
    ma: 0.72,
    iris: '#e0b03a',
    om: '#f2e8d4',
    vlek: [
      [
        [
          [228, 98],
          [252, 88],
          [278, 98],
          [276, 108],
          [252, 104],
          [234, 110]
        ],
        '#f3e9d5',
        4,
        0.9
      ],
      [
        [
          [226, 134],
          [252, 134],
          [262, 142],
          [246, 150],
          [228, 148]
        ],
        '#f1e6d0',
        4,
        0.86
      ],
      [
        [
          [266, 134],
          [286, 124],
          [304, 134],
          [306, 158],
          [288, 174],
          [268, 166],
          [260, 150]
        ],
        '#4f3a2a',
        5,
        0.85
      ]
    ],
    w: gewoon('#6b5441', '#42332a', '#b0916a', {
      klein: [
        [205, 205, '#a5845c'],
        [250, 185, '#7e644b'],
        [295, 190, '#6b5441']
      ],
      hand: { links: '#483830', rechts: '#352a24', rand: '#846c54', randdik: 0.16 }
    }),
    staart: { kl: '#a8926f', buiten: '#c0a27a', rand: '#e2d2b4', kleurT: t => (Math.sin(t * 28) > 0.3 ? hex('#574332') : null) }
  });
  Object.assign(SOORT.grauwekiekendief.kleed, { m: grauwm, v: grauwv });
  /* ---------- ruigpootbuizerd ---------- */
  const BUIKVLEK = [
    [250, 350],
    [300, 330],
    [344, 372],
    [396, 440],
    [452, 486],
    [420, 528],
    [340, 520],
    [282, 476],
    [250, 420]
  ];
  const LOOP = [
    [
      [318, 520],
      [376, 520],
      [366, 600],
      [356, 652],
      [328, 652],
      [326, 600]
    ],
    [
      [396, 520],
      [448, 520],
      [440, 596],
      [430, 646],
      [402, 646],
      [402, 596]
    ]
  ];
  const ruig = o => {
    const k = buiz12({
      dwars: null,
      licht: 0,
      kopstreep: '#6d543e',
      frons: '#6b533d',
      wenk: '#f3ead6',
      ...o,
      vlek: [[BUIKVLEK, o.vlekkleur, 12, 0.96]]
    });
    const over = k.over;
    k.over = (c, e) => {
      // tot op de tenen bevederd
      for (const L of [LOOP[1], LOOP[0]]) broek12(c, L, o.broek, 900);
      over(c, e);
      for (const L of LOOP) vlekjes12(c, L, { n: 13, br: 12, stap: 20, lang: 13, dik: 1.7, kl: o.lengte, a: 0.5, richting: () => [0.05, 1] });
    };
    k.staart = {
      kl: '#f2ece0',
      buiten: '#f7f3ea',
      rand: '#ffffff',
      kleurT: t =>
        t > 0.96 ? hex('#efe8da') : t > (o.band || 0.8) ? hex(o.bandkleur || '#2f2620') : o.dun && Math.abs(t - 0.72) < 0.02 ? hex('#4a3b30') : null
    };
    return k;
  };
  Object.assign(SOORT.ruigpootbuizerd.kleed, {
    m: ruig({
      kruin: '#dccbb0',
      nek: '#c3aa88',
      wang: '#e2d3ba',
      keel: '#cdb898',
      borst: '#d9c5a3',
      borst2: '#d3bd98',
      buik: '#e9dcc4',
      buik2: '#efe5d2',
      rug: '#54453a',
      zoom: '#b9a184',
      slag: '#352b25',
      broek: '#d9c4a0',
      vlekkleur: '#4b382b',
      lengte: '#4f3a2b',
      iris: '#5a3a22',
      staart: '#f2ece0',
      dun: 1
    }),
    j: ruig({
      kruin: '#efe3cb',
      nek: '#dcc8a8',
      wang: '#f1e7d2',
      keel: '#f0e4cc',
      borst: '#f0e2c6',
      borst2: '#ead8b6',
      buik: '#f3e9d4',
      buik2: '#f5eedd',
      rug: '#5e4c3d',
      zoom: '#cdb590',
      slag: '#3b2f27',
      broek: '#ecdcba',
      vlekkleur: '#3c2b20',
      lengte: '#7b5f47',
      kopstreep: '#a58a6b',
      iris: '#cdbb93',
      staart: '#f2ece0',
      band: 0.7,
      bandkleur: '#7d6a58'
    })
  });
  /* ---------- smelleken ---------- */
  Object.assign(SOORT.smelleken.kleed, {
    m: toren12({
      kruin: '#66788b',
      nek: '#b57a4e',
      wang: '#c9a480',
      keel: '#f1e7d4',
      borst: '#e4b684',
      buik: '#e8c197',
      buik2: '#eccfa9',
      rug: '#66788b',
      zoom: '#8797a6',
      slag: '#363a42',
      stuit: '#7d8d9c',
      broek: '#dd9f66',
      kopstreep: '#2f3640',
      ka: 0.6,
      baard: '#8d8378',
      effen: 1,
      vn: 104,
      vb: 14,
      vs: 30,
      vl: 31,
      vl2: 26,
      vd: 1.9,
      vk: '#54382a',
      arm: '#5b6b7b',
      staart: { kl: '#788897', buiten: '#8a99a7', rand: '#b9c3cb', kleurT: t => (t > 0.95 ? hex('#efe9dc') : t > 0.8 ? hex('#1f2026') : null) }
    }),
    v: toren12({
      kruin: '#7d6550',
      nek: '#a48a6c',
      wang: '#bfa583',
      keel: '#f3ead6',
      borst: '#eadcc0',
      buik: '#efe3cb',
      rug: '#6f5a49',
      zoom: '#b3936c',
      slag: '#3b302a',
      stuit: '#7a6654',
      broek: '#ecdcbc',
      kopstreep: '#3f2e22',
      ka: 0.7,
      baard: '#7a6148',
      vn: 96,
      vb: 17,
      vs: 30,
      vl: 34,
      vl2: 28,
      vd: 3.4,
      vk: '#5a4230',
      aT: t => (Math.sin(t * 24) > 0.4 ? hex('#a98a62') : null),
      staart: {
        kl: '#54443a',
        buiten: '#5d4c40',
        rand: '#d9c5a2',
        kleurT: t => (t > 0.95 || [0.2, 0.42, 0.64, 0.84].some(q => Math.abs(t - q) < 0.03) ? hex('#dcc9a6') : null)
      }
    })
  });
  /* ---------- roodpootvalk ---------- */
  const roodm = toren12({
    kruin: '#535c69',
    nek: '#535c69',
    wang: '#58616d',
    keel: '#69727d',
    borst: '#6b747f',
    buik: '#6d7680',
    buik2: '#8a5a4a',
    rug: '#4c5562',
    zoom: '#66707c',
    slag: '#3d444f',
    stuit: '#4a525e',
    broek: '#b94f2c',
    kopstreep: '#3b424d',
    baard: '#4a525e',
    effen: 1,
    huid: '#e2653a',
    arm: '#4a525e',
    staart: { kl: '#2f343d', buiten: '#343a44', rand: '#4d5560' }
  });
  roodm.na = (c, e) => strepen(c, e, { vak: [228, 74, 336, 300], n: 90, kl: '#434b56', lang: 13, a: 0.3, dik: 2 });
  roodm.vlek = [
    [
      [
        [290, 478],
        [340, 462],
        [440, 478],
        [500, 462],
        [506, 484],
        [466, 508],
        [418, 526],
        [350, 520],
        [306, 500]
      ],
      '#b94f2c',
      9,
      0.95
    ]
  ];
  roodm.poot = '#dd5a34';
  roodm.snavel = ['#6c7680', '#3f4650'];
  roodm.ondersnavel = ['#e0764a', '#7a6058'];
  roodm.oog = { iris: '#2a1810', om: '#e0683e', ring: '#ea7446', ringa: 0.95, ringw: 1.8 };
  const roodv = toren12({
    kruin: '#d99a5a',
    nek: '#dba062',
    wang: '#f3e8d4',
    keel: '#f7efde',
    borst: '#e6ad6c',
    buik: '#e9b87c',
    buik2: '#efc894',
    rug: '#7b838c',
    zoom: '#a3aab0',
    dwars: '#3a3f47',
    slag: '#3a3a40',
    stuit: '#868e96',
    broek: '#ecbd84',
    kopstreep: '#b0743c',
    ka: 0.4,
    baard: '#2e2a2a',
    vn: 0,
    huid: '#e8893e',
    arm: '#6f7780',
    wT: t => (Math.sin(t * 17 + 0.6) > 0.3 ? hex('#3a3f47') : null),
    aT: t => (Math.sin(t * 24) > 0.3 ? hex('#3a3f47') : null),
    staart: {
      kl: '#8f979f',
      buiten: '#a0a7ad',
      rand: '#c3c8cb',
      kleurT: t => (t > 0.96 ? hex('#e8e2d4') : t > 0.87 ? hex('#2b2c32') : Math.sin(t * 60) > 0.4 ? hex('#3e434b') : null)
    }
  });
  const nav = roodv.na;
  roodv.na = (c, e) => {
    nav(c, e);
    // klein donker masker rond het oog
    for (let i = 0; i < 620; i++) {
      const t = R();
      pluk(
        c,
        232 + t * 66,
        114 + t * 14 + rr(-19, 19) * Math.sin(Math.PI * klem(0.15 + t * 0.8)),
        0.16,
        rr(7, 12),
        hex('#2e2a2a'),
        0.75,
        0.6,
        3,
        0.16
      );
    }
  };
  roodv.poot = '#e8823c';
  roodv.oog = { iris: '#2a1810', om: '#e8893e', ring: '#ee9a4c', ringa: 0.95, ringw: 1.8 };
  Object.assign(SOORT.roodpootvalk.kleed, { m: roodm, v: roodv });
  void [huid, banden12];
}
