// Zeventiende groep, diep in het bos: zwarte specht, groene specht, koekoek, havik en vuurgoudhaan.
// Achtergrond: hoge stammen met ochtendlicht ertussen en varens eronder, ver uit focus.
function woud(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 83;
  const g = c.createLinearGradient(0, 0, 0, H2);
  [
    [0, '#c3cfae'],
    [0.4, '#e6e6c6'],
    [0.7, '#d3d3a4'],
    [1, '#8f9c68']
  ].forEach(([p, q]) => g.addColorStop(p, q));
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.62, H2 * 0.3, 0, B * 0.62, H2 * 0.3, B * 0.62);
  zon.addColorStop(0, 'rgba(255,248,220,.95)');
  zon.addColorStop(1, 'rgba(255,248,220,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, H2);
  // drie rijen stammen: hoe verder, hoe lichter
  for (const [n, w0, w1, L, a, bl] of [
    [15, 12, 24, ['#b9bd98', '#c4c2a0'], 0.6, 8],
    [9, 24, 40, ['#9d9674', '#a99a78', '#948f6c'], 0.62, 8],
    [5, 44, 66, ['#8a7658', '#7c6e52'], 0.6, 10]
  ]) {
    c.filter = `blur(${bl * s}px)`;
    for (let i = 0; i < n; i++) {
      const x = ((i + rr(0.15, 0.85)) / n) * 860 - 30,
        w = rr(w0, w1),
        q = rr(-14, 14);
      c.fillStyle = css(hex(L[(R() * L.length) | 0]), a);
      c.beginPath();
      c.moveTo((x - w / 2) * s, -40);
      c.lineTo((x + w / 2) * s, -40);
      c.lineTo((x + w * 0.62 + q) * s, H2 * 0.9);
      c.lineTo((x - w * 0.62 + q) * s, H2 * 0.9);
      c.fill();
    }
  }
  // bladerdak
  c.filter = `blur(${15 * s}px)`;
  for (let i = 0; i < 90; i++) {
    c.fillStyle = css(hex(['#8fa066', '#a9b67c', '#7d9158', '#c6cb94'][(R() * 4) | 0]), rr(0.2, 0.5));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, rr(-30, 170) * R() * s, rr(26, 66) * s, rr(16, 36) * s, 0, 0, 7);
    c.fill();
  }
  // varens en mos op de grond
  c.filter = `blur(${11 * s}px)`;
  for (let i = 0; i < 150; i++) {
    const y = rr(590, 790);
    c.fillStyle = css(hex(['#7b8f4e', '#93a35e', '#6b7f45', '#b0b473', '#8d7a4e'][(R() * 5) | 0]), rr(0.25, 0.55));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, y * s, rr(24, 70) * s, rr(9, 24) * s, rr(-0.5, 0.5), 0, 7);
    c.fill();
  }
  // lichtbanen
  c.filter = `blur(${22 * s}px)`;
  for (const [x, w] of [
    [330, 60],
    [470, 90],
    [640, 50]
  ]) {
    c.fillStyle = 'rgba(255,248,214,.2)';
    c.beginPath();
    c.moveTo((x + 180) * s, -30);
    c.lineTo((x + 180 + w) * s, -30);
    c.lineTo((x + w * 1.6 - 60) * s, H2);
    c.lineTo((x - 60) * s, H2);
    c.fill();
  }
  c.filter = 'none';
  c.fillStyle = 'rgba(255,250,232,.08)';
  c.fillRect(0, 0, B, H2);
  return k;
}
{
  const GB = SOORT.grotebontespecht,
    GH = SOORT.goudhaan,
    SP = SOORT.sperwer,
    { sper, rijen, broek12, vlekjes12, frons } = HULP6;
  // bandjes en vlekjes blijven binnen de omtrek van het lijf
  const binnen = (P, f) => (c, e) => {
    c.save();
    pad(c, lijn(P, 1));
    c.clip();
    f(c, e);
    c.restore();
  };
  const HAVIKROMP = slank(SP.romp, 1.16, [270, 120], [490, 470]),
    KOEKROMP = slank(SP.romp, 0.94, [270, 130], [490, 470]);
  const stip = (c, e, o) => {
    // dwarse vlekjes op een jonge specht
    for (let i = 0, n = 0; n < o.n && i < o.n * 40; i++) {
      const x = rr(o.vak[0], o.vak[2]),
        y = rr(o.vak[1], o.vak[3]);
      if (e.M.in(x, y) < 0.8 || (o.waar && !o.waar(x, y))) continue;
      n++;
      const [a, b] = e.richting(x, y),
        h = Math.atan2(b, a) + (o.dwars ? 1.57 : 0);
      for (let j = 0; j < 6; j++)
        pluk(c, x + rr(-1.5, 1.5), y + rr(-1.5, 1.5), h + rr(-0.2, 0.2), rr(0.7, 1.1) * o.lang, hex(o.kl), o.a || 0.6, 0.5, 4, 0.14);
    }
  };
  /* ---------- zwarte specht ---------- */
  const zwart = o => ({
    dons: o.dons || 0.9,
    veld: [
      [300, 90, o.z, 1.2],
      [360, 110, o.z, 1.3],
      [410, 210, o.b, 1.5],
      [450, 300, o.b, 1.5],
      [440, 420, o.b, 1.4],
      [400, 500, o.z, 1.3],
      [250, 210, o.k, 1.2],
      [245, 300, o.o, 1.4],
      [256, 400, o.o, 1.4],
      [300, 330, o.o, 1.3],
      [318, 520, o.o, 1.1]
    ],
    vlek: [[o.kap, (x, y) => mix(hex(o.rood), hex(o.rood2), klem((y - 84) / 60)), 3]],
    onder: o.o,
    snavel: ['#ece3cc', '#8d877c'],
    punt: '#4b4a4d',
    ondersnavel: ['#d3c9b2', '#7b766d'],
    borstel: o.z,
    oog: { om: '#0f0f12', iris: o.iris || '#efe8cc', ring: '#55555c' },
    wingschaduw: 0.4,
    w: zwartwit(o.v, o.v, o.dof),
    staart: { kl: o.v, buiten: o.v, rand: o.dof }
  });
  const KAPM = [
      [243, 128],
      [252, 108],
      [272, 86],
      [302, 74],
      [336, 76],
      [366, 94],
      [386, 120],
      [396, 152],
      [380, 152],
      [358, 126],
      [326, 108],
      [292, 106],
      [264, 116]
    ],
    KAPV = [
      [344, 80],
      [368, 96],
      [388, 122],
      [397, 154],
      [380, 154],
      [360, 128],
      [340, 110]
    ];
  /* ---------- groene specht ---------- */
  const MASKER = [
      [244, 140],
      [252, 122],
      [276, 112],
      [306, 110],
      [324, 122],
      [328, 142],
      [314, 156],
      [286, 160],
      [260, 158],
      [246, 152]
    ],
    BAARD = [
      [246, 160],
      [268, 162],
      [300, 170],
      [330, 178],
      [336, 192],
      [316, 200],
      [284, 194],
      [258, 182]
    ],
    ROOD = [
      [258, 165],
      [280, 168],
      [306, 176],
      [324, 183],
      [320, 192],
      [294, 189],
      [270, 180]
    ];
  const groen = o => ({
    dons: o.dons || 0.94,
    veld: [
      [300, 90, o.rug, 1],
      [380, 170, o.nek, 1.3],
      [410, 220, o.rug, 1.5],
      [450, 300, o.rug, 1.5],
      [452, 380, o.rug, 1.4],
      [440, 440, o.stuit, 1.5],
      [404, 506, o.stuit, 1.4],
      [340, 160, o.wang, 1.2],
      [256, 196, o.keel, 1.2],
      [250, 230, o.buik, 1.2],
      [245, 300, o.buik, 1.4],
      [256, 400, o.buik, 1.4],
      [300, 330, o.buik, 1.3],
      [318, 520, o.onder, 1.2]
    ],
    vlek: [
      [KAPM, (x, y) => (R() < o.grijs ? hex('#7d8074') : mix(hex(o.rood), hex('#a51d1a'), klem((y - 84) / 80))), 3],
      [MASKER, o.masker, 4, o.waas || 1],
      [BAARD, o.masker, 3, o.waas || 1],
      ...(o.baard ? [[ROOD, o.baard, 2.4]] : [])
    ],
    na: (c, e) => {
      if (!o.stip) {
        // vage bandjes op de flank
        stip(c, e, { vak: [262, 420, 360, 540], n: 26, lang: 9, kl: '#7f8a5c', a: 0.3, dwars: 1 });
        return;
      }
      stip(c, e, { vak: [236, 180, 340, 520], n: 170, lang: 10, kl: '#4d5236', a: 0.62, dwars: 1, waar: (x, y) => y > 200 });
      stip(c, e, { vak: [252, 150, 372, 210], n: 60, lang: 9, kl: '#4a4c3c', a: 0.6 });
      stip(c, e, { vak: [380, 180, 460, 440], n: 44, lang: 9, kl: '#eef0d6', a: 0.66 });
    },
    over: c => {
      if (!o.stip) return;
      for (const [x, y] of [
        [346, 262],
        [368, 280],
        [388, 262],
        [352, 306],
        [380, 322],
        [402, 306],
        [364, 350],
        [392, 366],
        [414, 350],
        [376, 396]
      ])
        for (let j = 0; j < 7; j++) pluk(c, x + rr(-3, 3), y + rr(-3, 3), 1.35, rr(8, 13), hex('#eef0d6'), 0.7, 0.6, 4, 0.2);
    },
    onder: o.onder,
    snavel: ['#8b8f8c', '#3f4444'],
    ondersnavel: ['#bdb38c', '#6b6a58'],
    borstel: o.masker,
    oog: { om: '#17150f', iris: o.iris || '#eef1ea', ring: '#3b3a30' },
    wingschaduw: 0.36,
    w: {
      klein: [
        [205, 205, o.rug],
        [250, 185, o.rug],
        [295, 190, o.rug]
      ],
      midden: { links: o.vl, rechts: o.vl, rand: o.rand },
      groot: { links: o.vl, rechts: o.vl, rand: o.rand },
      arm: { links: o.vl, rechts: mixh(o.vl, '#2f3222', 0.4), rand: o.rand, randdik: 0.24 },
      tert: { links: o.vl, rechts: o.vl, rand: o.rand, randr: o.rand, randdik: 0.22 },
      hand: { links: '#3b3a30', rechts: '#2b2a24', rand: '#6f7350', randdik: 0.16, kleurT: spat(0.13, 0.36, hex('#e8e8cf')) },
      duim: { links: '#4b4d38', rand: o.rand }
    },
    staart: { kl: '#4d5038', buiten: '#5c6042', rand: '#8a8f5c', kleurT: t => (Math.sin(t * 46) > 0.72 ? hex('#3f4230') : null) }
  });
  /* ---------- koekoek ---------- */
  const KOE = {
    boven: [
      [196, 149],
      [204, 139],
      [219, 130.5],
      [238, 125.5],
      [245, 131],
      [241, 139],
      [219, 142],
      [205, 146]
    ],
    beneden: [
      [201, 149.5],
      [219, 143.5],
      [241, 140],
      [242, 147],
      [227, 151],
      [212, 152]
    ],
    mond: [
      [197, 149],
      [219, 142.6],
      [252, 137]
    ],
    basis: [238, 122, 150]
  };
  const BUIKK = [
    [250, 300],
    [300, 276],
    [326, 306],
    [350, 370],
    [398, 436],
    [452, 484],
    [410, 510],
    [354, 506],
    [308, 482],
    [272, 440],
    [250, 384],
    [240, 326]
  ];
  const koek = o => ({
    dons: 0.96,
    veld: [
      [250, 100, o.kop, 1.2],
      [300, 96, o.kop, 1.2],
      [262, 140, o.wang || o.kop, 1.1],
      [320, 150, o.kop, 1.2],
      [246, 190, o.borst, 1.2],
      [250, 236, o.borst, 1.3],
      [296, 210, o.borst, 1.2],
      [246, 262, o.borst, 1.1],
      [296, 262, o.borst, 1.1],
      [256, 312, o.buik, 1.4],
      [300, 322, o.buik, 1.3],
      [286, 410, o.buik, 1.3],
      [340, 484, o.buik, 1.4],
      [430, 510, o.buik, 1.4],
      [380, 210, o.rug, 1.4],
      [440, 290, o.rug, 1.4],
      [480, 380, o.rug, 1.4],
      [500, 450, o.rug, 1.3]
    ],
    vlek: o.vlek || [],
    na: binnen(KOEKROMP, (c, e) => {
      rijen(c, BUIKK, { kl: o.band, stap: 21, br: 40, dik: 4.4, bol: 2, a: 0.8, helling: -0.12, richting: e.richting, M: e.M });
      if (o.borstband)
        rijen(
          c,
          [
            [240, 172],
            [286, 172],
            [320, 214],
            [330, 300],
            [250, 320],
            [236, 270]
          ],
          { kl: o.borstband, stap: o.bstap || 19, br: 34, dik: o.bdik || 4, bol: 2, a: o.ba || 0.5, helling: -0.12, richting: e.richting, M: e.M }
        );
      if (o.kopband) stip(c, e, { vak: [246, 88, 340, 180], n: 90, lang: 10, kl: o.kopband, a: 0.5, dwars: 1 });
    }),
    over: (c, e) => {
      if (!o.jong) return;
      dekveren(
        c,
        { s: [322, 200], t: [540, 570] },
        {
          lang: 50,
          br: 13.4,
          rijen: 6,
          u: [-0.05, 0.42],
          v: [-38, 40],
          kl: () => [o.rug, '#e6dcc8', 0.16, t => (Math.sin(t * 17) > 0.5 ? hex('#a5714a') : null)]
        }
      );
    },
    snavel: ['#5f6066', '#26272b'],
    ondersnavel: ['#c9ab4a', '#5a5648'],
    borstel: o.kop,
    mondhoek: '#e0b84a',
    oog: { iris: o.iris, om: mixh(o.kop, '#1a120c', 0.4), ring: '#e4bd45', ringa: 0.95, ringw: 1.9 },
    wingschaduw: 0.44,
    w: gewoon(o.rug, o.slag, o.zoom, {
      hand: {
        links: o.slag,
        rechts: mixh(o.slag, '#101014', 0.25),
        rand: o.zoom,
        randdik: 0.14,
        kleurT: o.jong ? t => (Math.sin(t * 30) > 0.6 ? hex('#8d5f3d') : null) : null
      },
      arm: o.jong ? { kleurT: t => (Math.sin(t * 26) > 0.6 ? hex('#a5714a') : null) } : {}
    }),
    staart: {
      kl: o.staart,
      buiten: mixh(o.staart, '#20222a', 0.2),
      rand: o.zoom,
      kleurT: (t, z) => (t > 0.955 ? hex('#f2efe6') : Math.abs(z) < 0.3 && Math.sin(t * 40) > 0.8 ? hex('#ece8dc') : null)
    }
  });
  // stevige dennentak
  const dentak = (c, y, w) => {
    tak(
      c,
      [
        [-20, y + 34],
        [150, y + 8],
        [340, y],
        [560, y - 6],
        [820, y - 44]
      ],
      w,
      w * 0.66,
      hex('#8a6a4e'),
      { mos: ['#a9ad8c', '#c3c5a2', '#8f9b78'], grens: 0.62, knoop: [0.16, 0.72] }
    );
    for (const P of [
      [
        [690, y - 26],
        [730, y - 96],
        [782, y - 140]
      ],
      [
        [720, y - 30],
        [764, y + 22],
        [806, y + 48]
      ],
      [
        [96, y + 16],
        [54, y - 50],
        [10, y - 82]
      ]
    ])
      spar(c, P, 8, 300, 34);
  };
  const SPEK = { decor: woud };
  Object.assign(SOORT, {
    zwartespecht: { ...GB, ...snavelmaat(GB, [254, 142], 1.22), basis: [250, 121, 168], ...SPEK, oog: [298, 132, 9.8], poot: '#5d6066', kleed: {} },
    groenespecht: { ...GB, ...snavelmaat(GB, [254, 142], 1), basis: [250, 123, 165], ...SPEK, oog: [296, 134, 9.4], poot: '#7b8276', kleed: {} },
    koekoek: {
      ...SP,
      ...KOE,
      decor: woud,
      romp: KOEKROMP,
      oog: [266, 128, 10.4],
      vleugel: [
        [316, 206],
        [566, 612]
      ],
      wdik: 1.1,
      staart: { van: [466, 462], naar: [664, 730], dik: 1.1 },
      zit: c => {
        tak(
          c,
          [
            [-20, 642],
            [140, 606],
            [330, 592],
            [560, 582],
            [820, 542]
          ],
          34,
          22,
          hex('#7d6b57'),
          { mos: ['#a9ad8c', '#c3c5a2', '#8f9b78'], grens: 0.5, knoop: [0.2, 0.7] }
        );
        for (const [x, y, h, l] of [
          [110, 602, -2.1, 46],
          [128, 606, -1.2, 54],
          [96, 614, -2.7, 40],
          [150, 610, 1.2, 46],
          [716, 552, -1.8, 52],
          [734, 548, -0.9, 56],
          [760, 544, -1.4, 46],
          [740, 554, 1.4, 44]
        ])
          loof(c, [x, y], h, l, l * 0.46, hex(['#8fa552', '#7c9447', '#a3b264'][(R() * 3) | 0]));
      },
      voet: (c, kl) => {
        for (const [P, ver] of [
          [
            [
              [398, 486],
              [402, 540],
              [388, 578]
            ],
            1
          ],
          [
            [
              [344, 486],
              [346, 544],
              [328, 584]
            ],
            0
          ]
        ]) {
          stelt(c, P, kl, 10, { ver, gras: 1 });
          poot(c, [P[2][0], P[2][1] - 12], P[2], kl, 9.4, ver);
        }
      },
      kleed: {}
    },
    havik: {
      ...SP,
      decor: woud,
      romp: HAVIKROMP,
      wdik: 1.34,
      staart: { van: [470, 466], naar: [640, 706], dik: 1.3 },
      zit: c => dentak(c, 654, 58),
      voet: (c, kl) => {
        for (const [P, ver] of [
          [
            [
              [406, 494],
              [412, 574],
              [398, 632]
            ],
            1
          ],
          [
            [
              [342, 494],
              [346, 578],
              [328, 638]
            ],
            0
          ]
        ]) {
          stelt(c, P, kl, 17, { ver, gras: 1 });
          poot(c, [P[2][0], P[2][1] - 14], P[2], kl, 13, ver);
        }
      },
      kleed: {}
    },
    vuurgoudhaan: { ...GH, decor: woud, kleed: {} }
  });
  Object.assign(SOORT.zwartespecht.kleed, {
    m: zwart({ z: '#17181d', b: '#1e2129', k: '#1d1e24', o: '#24242a', v: '#1a1c22', dof: '#3f4450', rood: '#d8332a', rood2: '#b01f1c', kap: KAPM }),
    v: zwart({ z: '#1b1b1f', b: '#24252a', k: '#222226', o: '#29282c', v: '#201f23', dof: '#464750', rood: '#d23029', rood2: '#ab201d', kap: KAPV }),
    j: zwart({
      dons: 1.06,
      z: '#262423',
      b: '#2e2c2c',
      k: '#383533',
      o: '#393634',
      v: '#2b2928',
      dof: '#4c4947',
      rood: '#b85446',
      rood2: '#96403a',
      kap: KAPM,
      iris: '#b9b2a2'
    })
  });
  Object.assign(SOORT.groenespecht.kleed, {
    m: groen({
      rug: '#7d9443',
      nek: '#8d9f58',
      wang: '#a9b585',
      keel: '#d3d8b6',
      buik: '#cbd2aa',
      onder: '#c3cc98',
      stuit: '#dccb3c',
      rood: '#d3302a',
      grijs: 0.05,
      masker: '#1d1c18',
      baard: '#cf2d27',
      vl: '#75893f',
      rand: '#a3b264'
    }),
    v: groen({
      rug: '#7f9447',
      nek: '#8f9f5c',
      wang: '#abb588',
      keel: '#d5d9ba',
      buik: '#cdd3ae',
      onder: '#c5cd9c',
      stuit: '#dac93e',
      rood: '#cf302a',
      grijs: 0.08,
      masker: '#1f1e1a',
      vl: '#778a43',
      rand: '#a5b268'
    }),
    j: groen({
      dons: 1.06,
      rug: '#7e8f50',
      nek: '#96a16c',
      wang: '#c0c5a2',
      keel: '#dcdec6',
      buik: '#d8dabd',
      onder: '#d0d4b0',
      stuit: '#d3c65a',
      rood: '#bb4a3e',
      grijs: 0.3,
      masker: '#53543f',
      waas: 0.55,
      vl: '#76874b',
      rand: '#b4bd80',
      stip: 1,
      iris: '#b7bbb2'
    })
  });
  Object.assign(SOORT.koekoek.kleed, {
    m: koek({
      kop: '#93a0ab',
      borst: '#a4afb8',
      buik: '#f3f0e8',
      rug: '#7b8894',
      slag: '#5a636d',
      zoom: '#97a3ad',
      staart: '#4c525b',
      band: '#4d5157',
      iris: '#e59a2c'
    }),
    v: koek({
      kop: '#98a1a8',
      wang: '#a8a8a2',
      borst: '#c4ab8c',
      buik: '#f2ece0',
      rug: '#818a92',
      slag: '#5f656c',
      zoom: '#9ca4ab',
      staart: '#53565d',
      band: '#55534f',
      borstband: '#6b6258',
      ba: 0.42,
      iris: '#d9a44a'
    }),
    j: koek({
      jong: 1,
      kop: '#6d6158',
      borst: '#e2d8c6',
      buik: '#efe7d8',
      rug: '#5e554f',
      slag: '#4a433f',
      zoom: '#d8ccb6',
      staart: '#4b4541',
      band: '#4a433d',
      borstband: '#4a433d',
      ba: 0.8,
      bdik: 5.4,
      kopband: '#3a332e',
      iris: '#4a3324',
      vlek: [
        [
          [
            [298, 88],
            [316, 96],
            [332, 122],
            [330, 144],
            [314, 134],
            [300, 110]
          ],
          '#f4f0e6',
          3
        ]
      ]
    })
  });
  const HV = o => {
    const S = hv(o),
      f = S.na;
    return { ...S, na: binnen(HAVIKROMP, f) };
  };
  const hv = o =>
    sper({
      ...o,
      vlek: [
        // brede lichte wenkbrauw boven een donkere wang
        [
          [
            [240, 112],
            [262, 104],
            [292, 104],
            [318, 122],
            [326, 140],
            [306, 132],
            [280, 116],
            [256, 114]
          ],
          o.brauw,
          3
        ],
        [
          [
            [242, 122],
            [270, 126],
            [300, 130],
            [324, 144],
            [328, 168],
            [306, 172],
            [282, 154],
            [250, 144]
          ],
          o.masker,
          4
        ]
      ]
    });
  Object.assign(SOORT.havik.kleed, {
    m: HV({
      kruin: '#454f59',
      nek: '#5a656f',
      wang: '#59636c',
      masker: '#3e464f',
      brauw: '#f3efe6',
      keel: '#f1ede4',
      borst: '#efebe2',
      buik: '#f3f0e8',
      rug: '#5d6973',
      zoom: '#808b94',
      slag: '#454e57',
      staart: '#76808a',
      stband: '#3a424b',
      broek: '#f3f0e8',
      band: '#6b727a',
      stap: 11,
      br: 34,
      dik: 3.8,
      keelstreep: '#8a8f94',
      iris: '#e9862a',
      wenk: '#f6f2ea'
    }),
    j: HV({
      kruin: '#6d4f38',
      nek: '#94714e',
      wang: '#a5855f',
      masker: '#7d5c40',
      brauw: '#ead9b8',
      keel: '#f0e0c2',
      borst: '#edd3ab',
      buik: '#f0dcb8',
      rug: '#6b4f3b',
      zoom: '#c39a6a',
      zd: 0.26,
      slag: '#4d3a2e',
      staart: '#94795e',
      stband: '#4a3629',
      broek: '#f0dcb8',
      band: '#6b4630',
      broekband: 0.14,
      bs: 26,
      keelstreep: '#6d4a33',
      iris: '#ecd25c',
      wenk: '#efe0c2',
      wit: 1,
      na: (c, e) => {
        strepen(c, e, { vak: [234, 160, 300, 206], n: 60, kl: '#6d4a33', lang: 12, a: 0.4, dik: 2 });
        vlekjes12(
          c,
          [
            [234, 204],
            [280, 196],
            [310, 232],
            [326, 300],
            [350, 372],
            [400, 440],
            [452, 486],
            [410, 516],
            [350, 512],
            [300, 486],
            [262, 440],
            [240, 380],
            [230, 320],
            [230, 262]
          ],
          { kl: '#5f3c28', n: 74, br: 25, stap: 34, lang: 27, dik: 5.4, a: 0.75, richting: e.richting, M: e.M }
        );
      }
    })
  });
  // vuurgoudhaan: witte wenkbrauw, zwarte oogstreep en een bronzen schoudervlek
  const vuur = (b, o) => ({
    ...b,
    veld: deelveld({
      kruin: o.rug,
      nek: o.nek,
      rug: o.rug,
      stuit: o.rug,
      keel: o.buik,
      borst: o.buik,
      buik: o.buik,
      flank: mixh(o.buik, o.rug, 0.16)
    }),
    vlek: [
      [
        [
          [232, 178],
          [262, 176],
          [290, 196],
          [288, 222],
          [262, 226],
          [238, 208]
        ],
        o.brons,
        8,
        o.bw
      ],
      [
        [
          [152, 164],
          [172, 160],
          [204, 162],
          [240, 168],
          [250, 188],
          [222, 204],
          [184, 200],
          [158, 184]
        ],
        o.wang,
        6,
        0.9
      ],
      [
        [
          [146, 150],
          [156, 132],
          [176, 118],
          [206, 114],
          [238, 124],
          [262, 146],
          [252, 152],
          [226, 138],
          [198, 132],
          [174, 138],
          [158, 150]
        ],
        o.brauw,
        2.6,
        o.ba
      ],
      [
        [
          [148, 160],
          [166, 148],
          [190, 141],
          [216, 144],
          [242, 154],
          [250, 163],
          [226, 160],
          [196, 157],
          [168, 160]
        ],
        o.streep,
        2.4,
        o.ba
      ]
    ],
    oog: { om: '#1c1914', iris: '#1c1310', ring: '#6f6a58', ringa: 0.4 }
  });
  const V0 = {
    rug: '#7f9238',
    nek: '#8c9a55',
    wang: '#c4c1ae',
    buik: '#efeadb',
    brauw: '#fbf8ee',
    streep: '#1d1b18',
    brons: '#c49a3c',
    bw: 0.85,
    ba: 1
  };
  Object.assign(SOORT.vuurgoudhaan.kleed, {
    m: vuur(GH.kleed.m, V0),
    v: vuur(GH.kleed.v, { ...V0, rug: '#84934a', nek: '#909b60', brons: '#b99a52', bw: 0.7 }),
    j: vuur(GH.kleed.j, {
      ...V0,
      rug: '#878f5a',
      nek: '#93986d',
      wang: '#c3bda8',
      brauw: '#ece5d0',
      streep: '#5b5644',
      brons: '#a59660',
      bw: 0.5,
      ba: 0.75
    })
  });
}
