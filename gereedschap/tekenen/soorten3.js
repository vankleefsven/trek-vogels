// Derde groep: boomklever, staartmees, grote bonte specht, spreeuw en gaai. Zelfde opzet als soorten.js en soorten2.js.
// een vlak met eigen veren over alles heen
const veren = (c, P, kl, r, o = {}) => {
  const L = lijn(P, 1),
    X = L.map(p => p[0]),
    Y = L.map(p => p[1]);
  vacht(c, {
    m: masker(L, W, H),
    kleur: typeof kl === 'function' ? kl : () => hex(kl),
    richting: () => r,
    lang: 17,
    aantal: 1500,
    vlak: 1,
    vak: [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)],
    a: 0.65,
    breed: 0.45,
    haren: 5,
    waaier: 0.22,
    ...o
  });
};
// een teen die om schors grijpt: P loopt van enkel naar nagel, r is de richting van de nagel
function graai(c, P, kl, w, [a, b]) {
  const [x, y] = P[P.length - 1];
  buis(
    c,
    [
      [x - a * 2, y - b * 2],
      [x + a * 9 - b * 2, y + b * 9 + a * 2],
      [x + a * 15 + b * 3, y + b * 15 + 5]
    ],
    w * 0.6,
    0.6,
    kl.map(v => v * 0.45)
  );
  buis(c, P, w, w * 0.72, kl);
}
const groef = (c, a, b, d) => {
  c.strokeStyle = css(hex(R() < 0.62 ? '#43382e' : '#b3a48f'), rr(0.25, 0.7));
  c.lineWidth = rr(0.6, 2.4);
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(...a);
  c.quadraticCurveTo(...b, ...d);
  c.stroke();
};
// brede wisselende kleurbanden over een pen: [[tot, kleur], …] herhaald per om
const ring = (om, B) => t => {
  const m = ((((t + rr(-0.004, 0.004)) % om) + om) % om) / om;
  for (const [tot, k] of B) if (m < tot) return k;
  return null;
};
// witte vlekjes op één vlag van de slagpennen
const spat = (om, dik, k) => (t, s) => (s > 0 && t > 0.2 && t < 0.93 && ((t + rr(-0.005, 0.005)) % om) / om < dik ? k : null);
const klevervleugel = (a, b, d, r) => ({
  laag: 4,
  klein: [
    [205, 205, a],
    [250, 185, a],
    [295, 190, a]
  ],
  midden: { links: a, rechts: b, rand: r },
  groot: { links: a, rechts: b, rand: r },
  arm: { links: b, rechts: d, rand: r, randdik: 0.4 },
  tert: { links: b, rechts: a, rand: r, randr: r, randdik: 0.22 },
  hand: { links: d, rechts: '#2e3138', rand: b, randdik: 0.26 },
  duim: { links: d, rand: b }
});
const klever = (boven, wang, borst, flank, streep, dons) => ({
  dons,
  veld: [
    [190, 180, boven, 1.3],
    [260, 176, boven, 1.4],
    [360, 206, boven, 1.4],
    [460, 226, boven, 1.4],
    [560, 280, boven, 1.3],
    [180, 270, wang, 1.3],
    [230, 290, wang, 1.4],
    [270, 300, mixh(wang, borst, 0.4), 1],
    [210, 350, borst, 1.3],
    [280, 350, borst, 1.4],
    [300, 400, borst, 1.2],
    [380, 380, mixh(borst, flank, 0.35), 1.2],
    [430, 400, flank, 1.4],
    [490, 370, flank, 1.4],
    [550, 345, flank, 1.2]
  ],
  vlek: [
    [
      [
        [146, 236],
        [176, 216],
        [206, 206],
        [240, 206],
        [280, 222],
        [340, 250],
        [372, 268],
        [352, 286],
        [306, 278],
        [270, 258],
        [238, 240],
        [206, 236],
        [176, 240],
        [156, 248]
      ],
      streep,
      3
    ],
    [
      [
        [176, 244],
        [206, 240],
        [236, 246],
        [266, 262],
        [286, 282],
        [262, 302],
        [220, 312],
        [184, 296],
        [162, 268]
      ],
      wang,
      4,
      0.9
    ]
  ],
  onder: mixh(flank, '#f1ebdf', 0.25),
  na: (c, e) => stippen(c, e, { vak: [480, 330, 590, 392], n: 13, los: 15, maat: 7, kl: '#f3ece0', waar: (x, y) => y > 338 }),
  snavel: ['#59616b', '#23272d'],
  ondersnavel: ['#8b939b', '#5a626b'],
  onderpunt: '#30353c',
  borstel: streep,
  oog: { om: streep, iris: '#2c1a14', ring: '#54504e' },
  wingschaduw: 0.4
});
const mixh = (a, b, t) =>
  '#' +
  mix(hex(a), hex(b), t)
    .map(v => Math.round(v).toString(16).padStart(2, '0'))
    .join('');
const zwartwit = (z, w, dof) => ({
  klein: [
    [205, 205, z],
    [250, 185, z],
    [295, 190, z]
  ],
  midden: { links: z, rechts: z, rand: dof },
  groot: { links: z, rechts: z, rand: dof },
  arm: { links: z, rechts: z, rand: dof, randdik: 0.2, kleurT: spat(0.2, 0.3, hex(w)) },
  tert: { links: z, rechts: z, rand: dof, randr: dof, randdik: 0.2, kleurT: spat(0.36, 0.24, hex(w)) },
  hand: { links: z, rechts: z, rand: dof, randdik: 0.2, kleurT: spat(0.13, 0.34, hex(w)) },
  duim: { links: z, rand: dof }
});
const specht = (z, wit, buik, rood, o) => ({
  dons: o.dons || 0.92,
  veld: [
    [300, 90, z, 1.2],
    [360, 110, z, 1.3],
    [410, 210, z, 1.5],
    [450, 300, z, 1.5],
    [440, 420, z, 1.4],
    [400, 500, z, 1.3],
    [250, 210, buik, 1.2],
    [245, 300, buik, 1.4],
    [256, 400, buik, 1.4],
    [300, 330, buik, 1.3],
    [300, 440, buik, 1.2],
    [318, 520, buik, 1.1]
  ],
  vlek: [
    [
      [
        [244, 132],
        [262, 100],
        [292, 78],
        [330, 74],
        [362, 92],
        [384, 124],
        [392, 160],
        [372, 168],
        [350, 140],
        [322, 116],
        [290, 112],
        [262, 122]
      ],
      z,
      3
    ],
    [
      [
        [244, 134],
        [258, 122],
        [290, 114],
        [324, 118],
        [350, 140],
        [360, 166],
        [344, 184],
        [312, 182],
        [280, 170],
        [254, 160]
      ],
      wit,
      3
    ],
    [
      [
        [352, 176],
        [378, 170],
        [398, 186],
        [404, 212],
        [388, 226],
        [364, 214],
        [350, 196]
      ],
      wit,
      4
    ],
    [
      [
        [250, 158],
        [276, 164],
        [308, 178],
        [338, 182],
        [368, 162],
        [380, 170],
        [356, 188],
        [354, 212],
        [344, 238],
        [330, 268],
        [310, 262],
        [312, 226],
        [298, 200],
        [270, 184],
        [250, 176]
      ],
      z,
      3
    ],
    [
      [
        [240, 116],
        [252, 106],
        [262, 112],
        [256, 130],
        [244, 138]
      ],
      mixh(wit, '#d9c39c', 0.5),
      2
    ],
    [
      [
        [262, 462],
        [292, 448],
        [330, 462],
        [372, 500],
        [386, 530],
        [350, 552],
        [308, 536],
        [276, 496]
      ],
      rood,
      7
    ],
    ...(o.vlek || [])
  ],
  onder: rood,
  snavel: ['#59606a', '#22262c'],
  borstel: mixh(wit, '#8d8472', 0.35),
  oog: { om: o.om || '#3a3230', iris: o.iris || '#7c2217', ring: '#8d8478' },
  wingschaduw: 0.35,
  w: zwartwit(z, wit, o.dof),
  over: c => {
    veren(
      c,
      [
        [330, 252],
        [352, 240],
        [374, 262],
        [388, 316],
        [388, 372],
        [370, 404],
        [350, 376],
        [336, 314]
      ],
      wit,
      [0.16, 0.98],
      { lang: 24, aantal: 2300 }
    );
    if (o.over) o.over(c);
  },
  staart: { kl: z, buiten: wit, rand: o.dof, buitenT: t => (t > 0.46 && (t % 0.17) / 0.17 < 0.42 ? hex(z) : null) }
});
const spreeuwvleugel = (a, b, r, o = {}) => ({
  klein: [
    [205, 205, o.klein || a],
    [250, 185, o.klein || a],
    [295, 190, o.klein || a]
  ],
  midden: { links: a, rechts: b, rand: r, randdik: 0.24, ...o.midden },
  groot: { links: a, rechts: b, rand: r, randr: r, randdik: 0.24 },
  arm: { links: a, rechts: b, rand: r, randdik: 0.3 },
  tert: { links: a, rechts: b, rand: r, randr: r, randdik: 0.22 },
  hand: { links: b, rechts: b, rand: r, randdik: 0.26 },
  duim: { links: b, rand: r }
});
const glans = [
  [180, 120, '#261f2e', 1.3],
  [230, 100, '#282033', 1.3],
  [160, 210, '#2a1f39', 1.3],
  [160, 280, '#2f203e', 1.3],
  [200, 250, '#252339', 1.2],
  [180, 360, '#1f2e31', 1.3],
  [230, 420, '#1d312f', 1.3],
  [300, 470, '#1f2a2a', 1.3],
  [400, 500, '#232327', 1.2],
  [310, 180, '#1f2f2e', 1.3],
  [350, 230, '#1d3732', 1.4],
  [400, 290, '#213431', 1.3],
  [440, 360, '#282636', 1.3],
  [480, 450, '#24282a', 1.3]
];
const BLAUW = [
  [0.3, [30, 33, 44]],
  [0.44, [190, 217, 236]],
  [0.7, [122, 178, 222]],
  [1, [66, 130, 196]]
];
Object.assign(SOORT, {
  boomklever: {
    draai: [-37, 392, 372],
    romp: [
      [148, 252],
      [156, 212],
      [182, 180],
      [224, 164],
      [270, 168],
      [318, 184],
      [376, 198],
      [444, 212],
      [510, 236],
      [564, 270],
      [592, 306],
      [580, 338],
      [540, 362],
      [480, 394],
      [410, 418],
      [338, 424],
      [272, 408],
      [216, 374],
      [176, 330],
      [154, 290]
    ],
    oog: [216, 221, 10.5],
    boven: [
      [58, 186],
      [92, 190],
      [130, 203],
      [158, 214],
      [168, 226],
      [160, 236],
      [110, 212]
    ],
    beneden: [
      [63, 190],
      [110, 214],
      [160, 236],
      [162, 248],
      [140, 246],
      [102, 222]
    ],
    mond: [
      [59, 188],
      [110, 213],
      [170, 238]
    ],
    basis: [158, 214, 252],
    richt: [
      [190, 180, [0.9, -0.4]],
      [260, 168, [1, 0.05]],
      [400, 205, [0.97, 0.2]],
      [520, 245, [0.9, 0.42]],
      [180, 260, [0.55, 0.82]],
      [170, 320, [0.4, 0.9]],
      [230, 340, [0.7, 0.7]],
      [300, 400, [0.92, 0.4]],
      [420, 400, [1, 0.02]],
      [520, 365, [0.96, -0.22]],
      [270, 240, [0.92, 0.36]],
      [300, 290, [0.88, 0.45]]
    ],
    vleugel: [
      [312, 262],
      [572, 318]
    ],
    wdik: 1.5,
    rugrand: 50,
    staart: { van: [548, 302], naar: [674, 334], dik: 2.1 },
    ondervorm: [
      [520, 350],
      [566, 326],
      [600, 322],
      [636, 336],
      [610, 352],
      [560, 364]
    ],
    onderr: [0.98, 0.14],
    broek: [350, 416],
    poten: [
      [
        [356, 414],
        [336, 464]
      ],
      [
        [300, 406],
        [258, 466]
      ]
    ],
    poot: '#8f7a64',
    pootw: 10,
    zit: c => {
      tak(
        c,
        [
          [-360, 536],
          [60, 526],
          [460, 534],
          [1160, 518]
        ],
        130,
        118,
        hex('#7c6d5d'),
        { knoop: [0.36, 0.62], mos: ['#8b9a52', '#a9b27a', '#c4c49c', '#74843f'], grens: 0.35, veel: 2 }
      );
      for (const [x, y, l] of [
        [150, 520, 90],
        [430, 556, 120],
        [640, 512, 100],
        [330, 498, 60],
        [760, 558, 90]
      ])
        for (let i = 0; i < 26; i++) groef(c, [x + rr(-6, 6), y + rr(-7, 7)], [x + l * 0.5, y + rr(-8, 8)], [x + l + rr(-20, 20), y + rr(-6, 6)]);
    },
    kleed: {
      m: {
        ...klever('#7f97ad', '#f5f0e5', '#e6ad72', '#a8542b', '#17171b'),
        w: klevervleugel('#7c94aa', '#6b8298', '#4a5561', '#9db1c2'),
        staart: { kl: '#768ea4', buiten: '#23252b', rand: '#90a5b7' }
      },
      v: {
        ...klever('#8a9cac', '#f5f0e5', '#eabb88', '#c58a5c', '#2f2823'),
        w: klevervleugel('#879aab', '#75889a', '#535c67', '#a5b5c2'),
        staart: { kl: '#8092a3', buiten: '#2e2e33', rand: '#99a9b6' }
      },
      j: {
        ...klever('#8f9ba4', '#f1ebdf', '#eccba6', '#d3a67e', '#5c5148', 1.14),
        poot: '#b59c86',
        snavel: ['#7d7f80', '#45484b'],
        w: { ...klevervleugel('#8c98a2', '#7a8690', '#5a6067', '#aab3b8'), groot: { links: '#8995a0', rechts: '#77838d', rand: '#c4b7a2' } },
        staart: { kl: '#84919b', buiten: '#3a3a3e', rand: '#9ca7ae' }
      }
    }
  },
  staartmees: {
    romp: [
      [122, 214],
      [130, 166],
      [160, 126],
      [206, 106],
      [258, 108],
      [304, 134],
      [340, 176],
      [374, 228],
      [404, 286],
      [420, 344],
      [414, 396],
      [384, 434],
      [334, 458],
      [274, 460],
      [214, 440],
      [168, 400],
      [138, 346],
      [122, 290],
      [118, 250]
    ],
    oog: [182, 192, 9.5],
    boven: [
      [104, 218],
      [112, 208],
      [124, 202],
      [138, 203],
      [142, 211],
      [138, 218],
      [118, 219]
    ],
    beneden: [
      [107, 220],
      [118, 220],
      [138, 218],
      [140, 225],
      [128, 228],
      [115, 225]
    ],
    mond: [
      [105, 219.4],
      [118, 219.6],
      [142, 216]
    ],
    basis: [134, 200, 230],
    vleugel: [
      [252, 300],
      [438, 468]
    ],
    wdik: 1.5,
    ondervorm: [
      [318, 456],
      [372, 440],
      [404, 424],
      [430, 448],
      [452, 482],
      [414, 486],
      [364, 476]
    ],
    onderr: [0.75, 0.66],
    broek: [288, 456],
    poten: [
      [
        [288, 458],
        [282, 548]
      ],
      [
        [244, 446],
        [226, 552]
      ]
    ],
    poot: '#4a3c34',
    pootw: 7,
    staartf: (c, S, q) => {
      const z = q(S.st[0]),
        w = q(S.st[1]),
        r = q(S.st[2]);
      for (const [a, b, k, n] of [
        [[384, 424], [566, 640], 10, 3],
        [[388, 418], [622, 676], 9, 2],
        [[392, 412], [668, 700], 7, 1],
        [[398, 406], [700, 716], 4, 0],
        [[404, 398], [716, 712], 0, 0],
        [[410, 390], [712, 700], -4, 0]
      ])
        pen(c, a, b, k, 10.5, {
          links: n ? w : z,
          rechts: n ? mix(z, w, 0.06) : z,
          rand: n ? w : r,
          randr: r,
          randdik: n ? 0.4 : 0.14,
          punt: 0.9,
          spits: 1.8,
          schaduw: 0.34,
          schacht: z.map(v => v * 0.6),
          kleurT: n ? na(0.93 - n * 0.03, w, null) : null
        });
    },
    zit: c => {
      tak(
        c,
        [
          [-20, 590],
          [160, 560],
          [360, 558],
          [560, 540],
          [820, 470]
        ],
        30,
        17,
        hex('#7d6a58'),
        { knoop: [0.24, 0.58], mos: ['#c9b25a', '#b9bd9a', '#a9ad8c'], grens: 0.9 }
      );
      tak(
        c,
        [
          [500, 546],
          [548, 470],
          [566, 380]
        ],
        11,
        5,
        hex('#7d6a58')
      );
      tak(
        c,
        [
          [90, 572],
          [58, 640],
          [50, 700]
        ],
        11,
        5,
        hex('#7d6a58')
      );
      for (const [p, h, l, b, k] of [
        [[566, 380], -1.4, 46, 15, '#93ab58'],
        [[560, 420], -0.3, 44, 15, '#86a04f'],
        [[536, 486], -0.4, 42, 14, '#9db45f'],
        [[544, 470], -2.6, 38, 13, '#93ab58'],
        [[50, 700], 1.4, 46, 15, '#86a04f'],
        [[56, 656], 2.6, 42, 14, '#93ab58'],
        [[68, 616], 0.7, 40, 14, '#9db45f'],
        [[740, 494], -1.0, 48, 16, '#93ab58'],
        [[700, 506], 0.9, 44, 15, '#86a04f']
      ])
        loof(c, p, h, l, b, hex(k));
    },
    kleed: {}
  },
  grotebontespecht: {
    schuif: [100, 0],
    romp: [
      [242, 144],
      [250, 106],
      [280, 77],
      [322, 70],
      [360, 88],
      [382, 122],
      [396, 166],
      [424, 214],
      [450, 280],
      [460, 350],
      [446, 420],
      [418, 480],
      [390, 528],
      [352, 552],
      [312, 536],
      [278, 492],
      [254, 430],
      [240, 360],
      [236, 295],
      [242, 240],
      [250, 205],
      [246, 174]
    ],
    oog: [298, 132, 9.5],
    boven: [
      [152, 158],
      [188, 143],
      [222, 131],
      [248, 124],
      [258, 136],
      [253, 148],
      [202, 155]
    ],
    beneden: [
      [156, 161.5],
      [202, 156.5],
      [253, 148],
      [256, 160],
      [236, 164],
      [198, 163]
    ],
    mond: [
      [153, 160],
      [202, 155.8],
      [262, 145]
    ],
    basis: [250, 124, 164],
    vleugel: [
      [334, 236],
      [390, 580]
    ],
    wdik: 1.34,
    knip: 0.35,
    rugrand: 62,
    richt: [
      [260, 90, [0.6, -0.8]],
      [310, 74, [1, 0]],
      [360, 100, [0.7, 0.7]],
      [390, 170, [0.35, 0.94]],
      [440, 280, [0.2, 0.98]],
      [450, 400, [-0.15, 0.99]],
      [400, 510, [-0.3, 0.95]],
      [290, 140, [0.95, 0.3]],
      [330, 170, [0.85, 0.5]],
      [250, 190, [0.3, 0.95]],
      [242, 300, [0.05, 1]],
      [260, 430, [0.2, 0.98]],
      [310, 330, [0.12, 0.99]],
      [320, 520, [0.3, 0.95]]
    ],
    staart: { van: [368, 510], naar: [226, 726], dik: 1.35 },
    ondervorm: [
      [296, 520],
      [330, 506],
      [360, 536],
      [346, 590],
      [318, 616],
      [306, 570]
    ],
    onderr: [-0.3, 0.95],
    broek: [350, 540],
    poot: '#6d7166',
    zit: c => {
      tak(
        c,
        [
          [42, -90],
          [50, 200],
          [42, 480],
          [54, 880]
        ],
        328,
        334,
        hex('#7a6a5a'),
        { mos: ['#8b9a52', '#a9b27a', '#74843f', '#c4c49c'], grens: 0.7, veel: 2 }
      );
      for (let j = 0; j < 66; j++) {
        const x = rr(-110, 172),
          y = rr(-20, 760),
          l = rr(40, 130);
        for (let i = 0; i < 7; i++) groef(c, [x + rr(-5, 5), y + rr(-9, 9)], [x + rr(-7, 7), y + l / 2], [x + rr(-5, 5), y + l + rr(-14, 14)]);
      }
    },
    voet: (c, kl) => {
      c.translate(6, 0);
      const d = kl.map(v => v * 0.72);
      buis(
        c,
        [
          [300, 400],
          [262, 396],
          [214, 372]
        ],
        11,
        9,
        d
      );
      for (const [P, r] of [
        [
          [
            [214, 372],
            [190, 350],
            [172, 322]
          ],
          [-0.6, -0.8]
        ],
        [
          [
            [214, 372],
            [184, 362],
            [158, 348]
          ],
          [-0.9, -0.3]
        ],
        [
          [
            [214, 372],
            [190, 388],
            [172, 408]
          ],
          [-0.8, 0.5]
        ]
      ])
        graai(c, P, d, 8.5, r);
      buis(
        c,
        [
          [296, 456],
          [258, 470],
          [208, 456]
        ],
        12,
        10,
        kl
      );
      for (const [P, r] of [
        [
          [
            [208, 456],
            [184, 432],
            [166, 402]
          ],
          [-0.6, -0.8]
        ],
        [
          [
            [208, 456],
            [176, 444],
            [148, 428]
          ],
          [-0.9, -0.3]
        ],
        [
          [
            [208, 456],
            [180, 468],
            [156, 484]
          ],
          [-0.9, 0.3]
        ],
        [
          [
            [208, 456],
            [194, 484],
            [178, 508]
          ],
          [-0.7, 0.6]
        ]
      ])
        graai(c, P, kl, 9.5, r);
      c.translate(-6, 0);
    },
    kleed: {
      m: specht('#1b1b20', '#f3eee2', '#ece2cd', '#c9281f', {
        dof: '#3c3c44',
        vlek: [
          [
            [
              [362, 98],
              [384, 116],
              [396, 146],
              [394, 168],
              [376, 166],
              [364, 142],
              [354, 118]
            ],
            '#c5241d',
            4
          ]
        ]
      }),
      v: specht('#1c1c21', '#f3eee2', '#ebe0ca', '#c42a22', { dof: '#3d3d45' }),
      j: specht('#2a2726', '#e9e2d2', '#ddd1bb', '#d98d7f', {
        dof: '#4b4642',
        dons: 1.06,
        iris: '#4a2b20',
        vlek: [
          [
            [
              [258, 100],
              [288, 80],
              [326, 76],
              [354, 92],
              [368, 116],
              [350, 122],
              [324, 106],
              [290, 102],
              [266, 110]
            ],
            '#c23a2c',
            4
          ]
        ],
        over: null
      })
    }
  },
  spreeuw: {
    romp: [
      [122, 160],
      [134, 124],
      [164, 99],
      [204, 89],
      [244, 97],
      [274, 122],
      [298, 160],
      [336, 204],
      [388, 258],
      [436, 326],
      [474, 398],
      [498, 454],
      [500, 482],
      [472, 504],
      [418, 518],
      [352, 522],
      [288, 509],
      [230, 475],
      [182, 420],
      [152, 358],
      [136, 294],
      [127, 236],
      [122, 194]
    ],
    oog: [182, 147, 9.5],
    boven: [
      [42, 190],
      [72, 173],
      [104, 159],
      [138, 151],
      [147, 161],
      [142, 172],
      [92, 184]
    ],
    beneden: [
      [47, 192],
      [92, 185],
      [142, 171],
      [142, 183],
      [122, 188],
      [86, 191]
    ],
    mond: [
      [43, 191],
      [92, 184.3],
      [148, 169]
    ],
    basis: [140, 152, 188],
    vleugel: [
      [232, 274],
      [520, 548]
    ],
    wdik: 1.34,
    knip: 0.45,
    staart: { van: [456, 474], naar: [634, 650], vork: 1, dik: 1.1 },
    onder: [
      [390, 516],
      [444, 500],
      [482, 496],
      [516, 520],
      [548, 556],
      [504, 548],
      [456, 534]
    ],
    broek: [334, 512],
    poten: [
      [
        [334, 516],
        [322, 594]
      ],
      [
        [288, 502],
        [258, 600]
      ]
    ],
    poot: '#b0644c',
    pootw: 10.5,
    zit: c => {
      tak(
        c,
        [
          [-20, 616],
          [200, 612],
          [440, 610],
          [820, 600]
        ],
        54,
        44,
        hex('#82735f'),
        { knoop: [0.18, 0.68], mos: ['#c9b25a', '#b9bd9a', '#a9ad8c'], grens: 0.8 }
      );
      tak(
        c,
        [
          [640, 602],
          [704, 520],
          [726, 430]
        ],
        13,
        6,
        hex('#82735f')
      );
      for (const [p, h, l, b, k] of [
        [[726, 430], -1.5, 64, 24, '#6f8a40'],
        [[720, 470], -0.2, 60, 22, '#7d9849'],
        [[706, 516], -2.6, 56, 21, '#6f8a40'],
        [[676, 556], 0.1, 58, 21, '#7d9849'],
        [[52, 600], -1.9, 64, 24, '#6f8a40'],
        [[86, 596], -0.9, 56, 21, '#7d9849']
      ])
        loof(c, p, h, l, b, hex(k));
    },
    kleed: {
      m: {
        dons: 0.86,
        veld: glans,
        na: (c, e) => {
          strepen(c, e, { vak: [122, 190, 230, 320], n: 90, kl: '#6d4590', lang: 17, a: 0.2 });
          strepen(c, e, { vak: [150, 330, 340, 500], n: 80, kl: '#2f7f6a', lang: 15, a: 0.17 });
        },
        over: (c, e) => {
          strepen(c, e, { vak: [280, 160, 480, 420], n: 90, kl: '#3a8d76', lang: 13, a: 0.17, waar: e.buiten });
          stippen(c, e, { vak: [290, 170, 480, 420], n: 34, los: 17, maat: 5, kl: '#c8a878', waar: e.buiten });
          stippen(c, e, { vak: [300, 400, 500, 520], n: 22, los: 17, maat: 5, kl: '#cfc3ae', waar: e.buiten });
        },
        onder: '#3a3836',
        snavel: ['#f2cd4a', '#d79a22'],
        ondersnavel: ['#eec64a', '#cf9626'],
        basiskl: '#7f93a8',
        borstel: '#2a2134',
        oog: { om: '#1f1a24', iris: '#3a2116', ring: '#3d3348' },
        wingschaduw: 0.55,
        w: spreeuwvleugel('#2d3136', '#232529', '#a8804f', { klein: '#234038', midden: { links: '#284740', rechts: '#1f3631', rand: '#b48f60' } }),
        staart: { kl: '#2c2f33', buiten: '#34363a', rand: '#a07c50' }
      },
      w: {
        veld: glans,
        na: (c, e) => {
          druppels(c, e, {
            vak: [122, 190, 330, 510],
            n: 210,
            kl: '#efe9dc',
            rand: '#201c28',
            los: () => 17,
            maat: () => 9,
            waar: (x, y) => y > 196 && x < 340
          });
        },
        over: (c, e) => {
          stippen(c, e, {
            vak: [130, 92, 300, 200],
            n: 70,
            los: 11,
            maat: 6,
            kl: '#d9c5a2',
            waar: (x, y) => Math.hypot(x - 182, y - 147) > 22 && e.buiten(x, y)
          });
          stippen(c, e, { vak: [280, 170, 500, 430], n: 80, los: 15, maat: 7, kl: '#d3ab73', waar: e.buiten });
          stippen(c, e, { vak: [310, 430, 500, 524], n: 34, los: 16, maat: 8, kl: '#efe9dc', waar: e.buiten });
        },
        onder: '#6b655c',
        snavel: ['#4e4a48', '#25211f'],
        borstel: '#4a4048',
        oog: { om: '#1f1a24', iris: '#3a2116', ring: '#5a4e58' },
        wingschaduw: 0.5,
        w: spreeuwvleugel('#33363a', '#27292c', '#c2935a', { klein: '#2b443c', midden: { links: '#2e463f', rechts: '#253a34', rand: '#cfa269' } }),
        staart: { kl: '#313438', buiten: '#3a3c40', rand: '#b98f5c' }
      },
      j: {
        dons: 1.1,
        veld: [
          [180, 120, '#8b7c6b', 1.3],
          [230, 100, '#87786a', 1.3],
          [150, 210, '#d8cdba', 1.2],
          [160, 290, '#a39483', 1.3],
          [180, 360, '#a59787', 1.3],
          [230, 420, '#a99c8c', 1.3],
          [300, 470, '#b5a999', 1.3],
          [400, 500, '#b8ad9e', 1.2],
          [310, 180, '#7f7061', 1.3],
          [350, 230, '#7a6b5c', 1.4],
          [400, 290, '#786a5b', 1.3],
          [440, 360, '#7c6e60', 1.3],
          [480, 450, '#877a6c', 1.3],
          [210, 200, '#94846f', 1.2]
        ],
        vlek: [
          [
            [
              [126, 150],
              [150, 144],
              [176, 142],
              [204, 148],
              [212, 160],
              [186, 162],
              [160, 164],
              [138, 172]
            ],
            '#63564a',
            5,
            0.75
          ]
        ],
        na: (c, e) => strepen(c, e, { vak: [150, 300, 340, 510], n: 120, kl: '#d9cebd', lang: 16, a: 0.4 }),
        onder: '#aea294',
        snavel: ['#5a504a', '#2f2926'],
        mondhoek: '#e2bd57',
        borstel: '#94836f',
        oog: { om: '#5a4c40', iris: '#4a3626', ring: '#a89781' },
        wingschaduw: 0.42,
        w: spreeuwvleugel('#6b5e52', '#574b41', '#b39a7a'),
        staart: { kl: '#62564b', buiten: '#6d6054', rand: '#a8927a' }
      }
    }
  },
  gaai: {
    romp: [
      [110, 152],
      [120, 108],
      [150, 74],
      [196, 58],
      [244, 64],
      [280, 92],
      [300, 134],
      [330, 184],
      [382, 236],
      [432, 304],
      [472, 380],
      [500, 444],
      [506, 476],
      [480, 500],
      [424, 514],
      [356, 521],
      [288, 510],
      [226, 476],
      [176, 420],
      [146, 356],
      [130, 292],
      [119, 236],
      [111, 192]
    ],
    oog: [174, 134, 11],
    boven: [
      [42, 166],
      [58, 146],
      [86, 133],
      [120, 131],
      [132, 143],
      [128, 158],
      [86, 161]
    ],
    beneden: [
      [50, 167],
      [86, 163],
      [128, 157],
      [130, 173],
      [108, 178],
      [74, 174]
    ],
    mond: [
      [43, 167],
      [86, 162],
      [138, 153]
    ],
    basis: [126, 131, 176],
    vleugel: [
      [226, 262],
      [502, 524]
    ],
    wdik: 1.46,
    knip: 0.5,
    staart: { van: [470, 470], naar: [726, 694], dik: 1.12 },
    onder: [
      [396, 512],
      [448, 498],
      [488, 494],
      [528, 518],
      [572, 556],
      [522, 546],
      [470, 531]
    ],
    broek: [334, 511],
    poten: [
      [
        [334, 516],
        [320, 598]
      ],
      [
        [284, 502],
        [252, 604]
      ]
    ],
    poot: '#a07c66',
    pootw: 12,
    zit: c => {
      tak(
        c,
        [
          [-20, 632],
          [180, 620],
          [420, 620],
          [820, 584]
        ],
        62,
        44,
        hex('#756655'),
        { knoop: [0.2, 0.7], mos: ['#8b9a52', '#a9b27a', '#74843f'], grens: 0.6, pluizig: 1 }
      );
      tak(
        c,
        [
          [620, 604],
          [694, 660],
          [724, 740]
        ],
        14,
        7,
        hex('#756655')
      );
      eik(c, [734, 560], -0.75, 104, '#7f8f3f');
      eik(c, [700, 664], 0.35, 98, '#8c9a47');
      eik(c, [64, 612], -2.2, 96, '#7f8f3f');
      eikel(c, 690, 690, 0.3);
      eikel(c, 726, 716, -0.25);
    },
    kleed: {}
  }
});
// eikenblad met ronde lobben, en een eikel in zijn napje
function eik(c, [x, y], hoek, l, kl) {
  const k = hex(kl),
    b = l * 0.3,
    om = [[0, 0]],
    n = 5;
  const rnd = s => {
    for (let i = 0; i < n; i++) {
      const t0 = 0.1 + i * 0.17,
        g = [0.5, 0.8, 1, 0.9, 0.62][i];
      om.push([l * t0, s * b * 0.3], [l * (t0 + 0.05), s * b * g], [l * (t0 + 0.12), s * b * g * 0.96]);
    }
  };
  rnd(-1);
  om.push([l, 0]);
  const v = om
    .slice(1, -1)
    .map(([a, d]) => [a, -d])
    .reverse();
  const P = lijn([...om, ...v], 1, 8);
  c.save();
  c.translate(x, y);
  c.rotate(hoek);
  c.shadowColor = 'rgba(30,30,10,.32)';
  c.shadowBlur = 5 * K;
  c.shadowOffsetY = 3 * K;
  const g = c.createLinearGradient(0, -b, 0, b);
  [
    [0, mix(k, [250, 250, 200], 0.26)],
    [0.49, k],
    [0.51, k.map(v => v * 0.84)],
    [1, k.map(v => v * 0.68)]
  ].forEach(([p, q]) => g.addColorStop(p, css(q)));
  c.fillStyle = g;
  pad(c, P);
  c.fill();
  c.shadowColor = 'transparent';
  c.save();
  c.clip();
  for (let i = 0; i < 240; i++) {
    c.fillStyle = css(R() < 0.5 ? k.map(v => v * 0.6) : [255, 255, 220], 0.09);
    c.beginPath();
    c.arc(rr(0, l), rr(-b, b), rr(0.6, 3), 0, 7);
    c.fill();
  }
  c.strokeStyle = css(mix(k, [255, 255, 220], 0.5), 0.75);
  c.lineWidth = 0.9;
  for (let i = 0; i < n; i++)
    for (const s of [1, -1]) {
      const t0 = 0.08 + i * 0.17;
      c.beginPath();
      c.moveTo(l * t0, 0);
      c.quadraticCurveTo(l * (t0 + 0.07), s * b * 0.3, l * (t0 + 0.11), s * b * 0.8);
      c.stroke();
    }
  c.restore();
  c.lineWidth = 1.7;
  c.strokeStyle = css(mix(k, [255, 255, 220], 0.5), 0.9);
  c.beginPath();
  c.moveTo(-10, 0);
  c.lineTo(l * 0.95, 0);
  c.stroke();
  c.restore();
}
function eikel(c, x, y, hoek) {
  c.save();
  c.translate(x, y);
  c.rotate(hoek);
  buis(
    c,
    [
      [0, -34],
      [2, -22],
      [0, -12]
    ],
    3,
    3.4,
    hex('#7d6a48')
  );
  const g = c.createLinearGradient(-13, 0, 13, 0);
  g.addColorStop(0, '#d2a557');
  g.addColorStop(0.35, '#b98336');
  g.addColorStop(1, '#6f4518');
  c.fillStyle = g;
  c.shadowColor = 'rgba(40,20,8,.35)';
  c.shadowBlur = 4 * K;
  c.shadowOffsetY = 2 * K;
  c.beginPath();
  c.moveTo(-13, -4);
  c.bezierCurveTo(-15, 18, -8, 30, 0, 36);
  c.bezierCurveTo(8, 30, 15, 18, 13, -4);
  c.fill();
  c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(255,244,214,.5)';
  c.beginPath();
  c.ellipse(-5.5, 10, 2, 9, 0.1, 0, 7);
  c.fill();
  c.fillStyle = '#80704e';
  c.beginPath();
  c.moveTo(-16, 0);
  c.bezierCurveTo(-17, -16, 17, -16, 16, 0);
  c.quadraticCurveTo(0, 5, -16, 0);
  c.fill();
  for (let i = 0; i < 70; i++) {
    c.fillStyle = css(hex(R() < 0.5 ? '#5a4c32' : '#b5a57e'), 0.7);
    c.beginPath();
    const a = rr(-14, 14);
    c.arc(a, rr(-10 + Math.abs(a) * 0.35, 1), 1.5, 0, 7);
    c.fill();
  }
  c.restore();
}
// staartmees: dons in wit, zwart en roze
{
  const vl = (z, r) => ({
    klein: [
      [205, 205, z],
      [250, 185, z],
      [295, 190, z]
    ],
    midden: { links: z, rechts: z, rand: '#4b4240' },
    groot: { links: z, rechts: z, rand: r },
    arm: { links: '#4a413d', rechts: z, rand: r, randdik: 0.42 },
    tert: { links: z, rechts: z, rand: r, randr: r, randdik: 0.42 },
    hand: { links: '#4a413d', rechts: z, rand: '#8b7e76', randdik: 0.24 },
    duim: { links: z, rand: '#5a504c' }
  });
  const streep = [
    [146, 176],
    [170, 160],
    [206, 148],
    [248, 150],
    [290, 172],
    [322, 206],
    [350, 250],
    [352, 286],
    [320, 280],
    [294, 238],
    [262, 204],
    [226, 186],
    [190, 176],
    [160, 188]
  ];
  const wit = '#f7f2e9',
    basis = [
      [180, 130, wit, 1.4],
      [250, 124, wit, 1.4],
      [150, 240, wit, 1.4],
      [200, 260, '#f4eee4', 1.3],
      [160, 320, '#f3ece2', 1.4],
      [210, 380, '#f0e6dc', 1.3],
      [270, 420, '#ecd5cb', 1.2],
      [330, 440, '#dcaa9e', 1.3],
      [390, 420, '#cf9489', 1.2],
      [310, 180, '#26211f', 1.1],
      [350, 230, '#221e1d', 1.4],
      [392, 300, '#2b2422', 1.1],
      [410, 360, '#57413c', 1.1]
    ];
  const roze = (kl, a) => c =>
    veren(
      c,
      [
        [282, 250],
        [308, 244],
        [342, 280],
        [376, 332],
        [396, 384],
        [386, 404],
        [358, 372],
        [322, 318],
        [290, 282]
      ],
      (x, y) => mix(hex(kl), hex(R() < 0.3 ? '#efe2d8' : '#8f5a50'), R() * 0.42),
      [0.62, 0.78],
      { lang: 26, aantal: 1500, a }
    );
  Object.assign(SOORT.staartmees.kleed, {
    m: {
      dons: 1.35,
      veld: basis,
      vlek: [[streep, '#24201f', 5]],
      na: (c, e) => strepen(c, e, { vak: [150, 215, 250, 262], n: 26, kl: '#b8aca3', lang: 12, a: 0.12 }),
      over: roze('#c58578', 0.62),
      onder: '#cd8d81',
      snavel: ['#3a3634', '#171514'],
      borstel: '#d9d2c6',
      oog: { om: '#3a312c', iris: '#241814', ring: '#e2a24a', ringw: 1.5, ringa: 0.95 },
      wingschaduw: 0.4,
      w: vl('#2c2725', '#e9e0d4'),
      st: ['#211e1e', '#f4efe6', '#453d3b']
    },
    n: {
      dons: 1.35,
      veld: [
        ...basis.slice(0, 9),
        [300, 160, wit, 1.5],
        [330, 196, '#f4eee4', 1.1],
        [356, 250, '#221e1d', 1.2],
        [392, 300, '#2b2422', 1.1],
        [410, 360, '#57413c', 1.1]
      ],
      over: roze('#c58578', 0.62),
      onder: '#cd8d81',
      snavel: ['#3a3634', '#171514'],
      borstel: '#e9e2d6',
      oog: { om: '#6d625a', iris: '#241814', ring: '#e2a24a', ringw: 1.5, ringa: 0.95 },
      wingschaduw: 0.4,
      w: vl('#2c2725', '#f0e8dc'),
      st: ['#211e1e', '#f4efe6', '#453d3b']
    },
    j: {
      dons: 1.4,
      veld: [
        [180, 130, '#ece5d9', 1.4],
        [250, 124, '#e9e1d4', 1.4],
        [150, 270, '#efe8dc', 1.4],
        [200, 290, '#ece4d8', 1.3],
        [160, 340, '#efe7db', 1.4],
        [210, 390, '#ece2d6', 1.3],
        [270, 430, '#e6d8cb', 1.2],
        [330, 440, '#dccabd', 1.3],
        [390, 420, '#c9b3a7', 1.2],
        [310, 180, '#3f3632', 1.1],
        [350, 230, '#3a312e', 1.4],
        [392, 300, '#40362f', 1.1],
        [410, 360, '#5d4c45', 1.1]
      ],
      vlek: [
        [
          [
            [134, 196],
            [158, 168],
            [204, 150],
            [248, 152],
            [292, 174],
            [326, 210],
            [352, 256],
            [340, 284],
            [300, 268],
            [262, 254],
            [222, 246],
            [184, 238],
            [150, 226]
          ],
          '#4d423c',
          9,
          0.9
        ]
      ],
      onder: '#d8c6b9',
      snavel: ['#4c4643', '#25211f'],
      borstel: '#8a7c70',
      oog: { om: '#40352f', iris: '#241814', ring: '#c9483a', ringw: 1.6, ringa: 0.95 },
      wingschaduw: 0.4,
      w: vl('#3a322e', '#e2d6c6'),
      st: ['#2f2927', '#efe7da', '#4f4540']
    }
  });
  const jw = r => ({
    laag: 4,
    klein: [
      [205, 205, r],
      [250, 185, r],
      [295, 190, r]
    ],
    midden: { links: '#8f6350', rechts: '#835645', rand: '#ab7d6a' },
    groot: i =>
      i < 4 ? { links: '#4f8fc8', rechts: '#4f8fc8', kleurT: ring(0.105, BLAUW) } : { links: '#1d1c1f', rechts: '#19181b', rand: '#35333a' },
    arm: { links: '#1c1b1e', rechts: '#1a191c', rand: '#39363c', randdik: 0.16, kleurT: t => (t < 0.72 ? [243, 239, 230] : null) },
    tert: i =>
      i === 2
        ? { links: '#7a3f2c', rechts: '#6c3626', rand: '#2a1a16', randr: '#93543d', randdik: 0.2, kleurT: na(0.86, [28, 22, 22], null) }
        : { links: '#1c1b1e', rechts: '#1f1d21', rand: '#3a373d', randdik: 0.2 },
    hand: { links: '#2b292c', rechts: '#1d1c1f', rand: '#cfcac0', randdik: 0.24 },
    duim: { links: '#4f8fc8', kleurT: ring(0.13, BLAUW) }
  });
  const g = (a, b, d, kr, o = {}) => ({
    dons: o.dons || 1.05,
    veld: [
      [190, 100, a, 1.2],
      [260, 110, a, 1.3],
      [230, 180, a, 1.3],
      [150, 210, '#ece2d4', 1.1],
      [150, 280, b, 1.3],
      [170, 350, b, 1.3],
      [230, 420, b, 1.3],
      [320, 480, mixh(b, '#efe6d8', 0.35), 1.2],
      [410, 504, '#f0e9dd', 1.2],
      [310, 180, a, 1.3],
      [350, 230, d, 1.4],
      [400, 290, d, 1.4],
      [440, 360, d, 1.2],
      [476, 420, '#f3eee4', 1.2],
      [492, 470, '#f5f1e9', 1.3]
    ],
    vlek: [
      [
        [
          [110, 140],
          [126, 102],
          [154, 72],
          [196, 56],
          [244, 62],
          [280, 94],
          [286, 122],
          [258, 116],
          [214, 106],
          [176, 110],
          [148, 122],
          [128, 142]
        ],
        kr,
        11,
        o.kroon || 0.9
      ],
      [
        [
          [122, 170],
          [142, 178],
          [156, 206],
          [170, 232],
          [160, 262],
          [136, 256],
          [122, 226],
          [114, 196]
        ],
        '#f0e8db',
        5,
        0.95
      ],
      [
        [
          [118, 160],
          [140, 156],
          [166, 170],
          [178, 196],
          [178, 224],
          [164, 240],
          [152, 222],
          [142, 196],
          [130, 180]
        ],
        '#17161a',
        3
      ]
    ],
    over: (c, e) =>
      strepen(c, e, {
        vak: [118, 60, 284, 134],
        n: o.n || 120,
        kl: '#1c1a1e',
        lang: 15,
        a: 0.55,
        dik: 2,
        waar: (x, y) => y < 124 - (x - 130) * 0.02 && R() < klem((292 - x) / 60) && Math.hypot(x - 174, y - 134) > 18
      }),
    onder: '#f4f0e8',
    snavel: o.snavel || ['#4b484a', '#1c1b1d'],
    borstel: '#8f7a6c',
    oog: { om: '#8a6a5c', iris: o.iris || '#a9c3d2', ring: '#c4a797' },
    wingschaduw: 0.42,
    w: jw(mixh(d, '#7d4a38', 0.18)),
    staart: { kl: '#1d1c1f', buiten: '#242226', rand: '#37353a' }
  });
  Object.assign(SOORT.gaai.kleed, {
    m: g('#c39a88', '#c9a392', '#b08a7a', '#efe7db'),
    j: g('#c08d77', '#c4927c', '#ad7c69', '#cda28f', { dons: 1.2, iris: '#8d9aa0', snavel: ['#807c7c', '#484547'], n: 55, kroon: 0.8 })
  });
}
