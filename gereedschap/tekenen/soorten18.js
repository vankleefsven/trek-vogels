// Achttiende groep, in de heg: ringmus, kneu, grasmus, gekraagde roodstaart en nachtegaal.
// Achtergrond: bloeiende meidoornheg langs een akker, ver uit focus.
function heg(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 97;
  const g = c.createLinearGradient(0, 0, 0, H2);
  [
    [0, '#c9dbdc'],
    [0.36, '#e9ecd9'],
    [0.6, '#dfe3b4'],
    [1, '#a9b878']
  ].forEach(([p, q]) => g.addColorStop(p, q));
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.24, H2 * 0.16, 0, B * 0.24, H2 * 0.16, B * 0.7);
  zon.addColorStop(0, 'rgba(255,250,226,.95)');
  zon.addColorStop(1, 'rgba(255,250,226,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, H2);
  // akker in de verte
  c.filter = `blur(${14 * s}px)`;
  for (const [y, h, kl] of [
    [420, 60, '#d8d49a'],
    [470, 50, '#c3c988'],
    [520, 70, '#b4c07c']
  ]) {
    c.fillStyle = css(hex(kl), 0.7);
    c.fillRect(-40, y * s, B + 80, h * s);
  }
  // heg: ronde struiken, dichterbij groter en donkerder
  for (const [n, y0, y1, r, L, a, bl] of [
    [90, 360, 470, 34, ['#a9b98a', '#b7c494', '#9cae7c'], 0.45, 13],
    [120, 500, 700, 52, ['#7f9a58', '#93ab66', '#6d8a4c', '#a7b874'], 0.5, 15]
  ]) {
    c.filter = `blur(${bl * s}px)`;
    for (let i = 0; i < n; i++) {
      const x = rr(-40, 840),
        w = Math.sin(x * 0.011 + y0) * 34;
      c.fillStyle = css(hex(L[(R() * L.length) | 0]), rr(a * 0.6, a));
      c.beginPath();
      c.ellipse(x * s, (rr(y0, y1) + w) * s, rr(0.6, 1.2) * r * s, rr(0.45, 0.9) * r * s, 0, 0, 7);
      c.fill();
    }
  }
  // bloesem als wazige lichtvlekken
  c.filter = `blur(${5 * s}px)`;
  for (let i = 0; i < 150; i++) {
    const x = rr(-20, 820),
      y = rr(420, 720) + Math.sin(x * 0.011 + 500) * 34;
    if (Math.sin(x * 0.021) + Math.sin(y * 0.03) < -0.2) continue;
    c.fillStyle = css(R() < 0.8 ? [255, 252, 242] : [246, 222, 214], rr(0.16, 0.5));
    c.beginPath();
    c.arc(x * s, y * s, rr(5, 15) * s, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  c.fillStyle = 'rgba(255,250,234,.08)';
  c.fillRect(0, 0, B, H2);
  return k;
}
{
  const HS = SOORT.huismus,
    SJ = SOORT.sijs,
    ZK = SOORT.zwartkop,
    BB = SOORT.blauwborst;
  /* ---------- takken ---------- */
  const bloem = (c, x, y, r, wit = '#fbf8ef') => {
    c.save();
    c.translate(x, y);
    c.rotate(rr(0, 6));
    c.shadowColor = 'rgba(40,40,20,.35)';
    c.shadowBlur = 3 * K;
    c.shadowOffsetY = 1.5 * K;
    for (let i = 0; i < 5; i++) {
      c.save();
      c.rotate((i * 6.283) / 5);
      const g = c.createRadialGradient(0, 0, 0, r * 0.6, 0, r);
      g.addColorStop(0, '#e6e2c4');
      g.addColorStop(0.5, wit);
      g.addColorStop(1, wit);
      c.fillStyle = g;
      c.beginPath();
      c.ellipse(r * 0.6, 0, r * 0.52, r * 0.44, 0, 0, 7);
      c.fill();
      c.restore();
    }
    c.shadowColor = 'transparent';
    for (let i = 0; i < 9; i++) {
      const h = rr(0, 6.28),
        q = rr(0.18, 0.5) * r;
      c.fillStyle = i % 3 ? '#c4775c' : '#d8c86a';
      c.beginPath();
      c.arc(Math.cos(h) * q, Math.sin(h) * q, r * 0.075, 0, 7);
      c.fill();
    }
    c.restore();
  };
  const twijg = (c, P, w, hout, blad, l, o = {}) => {
    tak(c, P, w, w * 0.4, hex(hout));
    const u = lijn(P, 0, 40),
      n = o.n || 7;
    for (let i = 1; i <= n; i++) {
      const j = Math.min(u.length - 2, Math.round((i / n) * (u.length - 2))),
        h = Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]) + (i % 2 ? 0.9 : -0.9) + rr(-0.2, 0.2);
      loof(c, u[j], i === n ? h * 0.6 : h, l * rr(0.8, 1.1), l * rr(0.42, 0.52), hex(blad[(R() * blad.length) | 0]));
    }
    for (const [x, y, r] of o.bloei || []) bloem(c, x, y, r, o.wit);
  };
  const zitje = o => c => {
    for (const t of o.achter || []) twijg(c, ...t);
    tak(c, o.P, o.w, o.w * 0.7, hex(o.hout), { knoop: [0.24, 0.66], mos: ['#b9b48c', '#a9ad8c', '#c3c5a2'], grens: o.mos || 0.9 });
    for (const t of o.voor || []) twijg(c, ...t);
  };
  const LIJN = [
      [-20, 640],
      [150, 610],
      [330, 602],
      [540, 598],
      [820, 556]
    ],
    GROEN = ['#7d9a4a', '#8fac58', '#6c8a40', '#a3b96a'];
  const meidoorn = zitje({
    P: LIJN,
    w: 28,
    hout: '#7d6d5c',
    achter: [
      [
        [
          [620, 590],
          [690, 500],
          [720, 380],
          [770, 290]
        ],
        11,
        '#7d6d5c',
        GROEN,
        40,
        {
          n: 9,
          bloei: [
            [676, 470, 19],
            [704, 446, 21],
            [668, 436, 18],
            [742, 330, 20],
            [764, 356, 18]
          ]
        }
      ],
      [
        [
          [110, 614],
          [60, 540],
          [40, 440]
        ],
        9,
        '#7d6d5c',
        GROEN,
        36,
        {
          n: 6,
          bloei: [
            [34, 446, 19],
            [58, 470, 18],
            [28, 480, 17]
          ]
        }
      ]
    ],
    voor: [
      [
        [
          [560, 604],
          [630, 660],
          [700, 690]
        ],
        8,
        '#7d6d5c',
        GROEN,
        34,
        {
          n: 5,
          bloei: [
            [690, 684, 19],
            [716, 700, 18]
          ]
        }
      ]
    ]
  });
  // braam: grotere bladeren, roze bloemen
  const braam = zitje({
    P: [
      [-20, 560],
      [140, 596],
      [330, 602],
      [540, 610],
      [820, 650]
    ],
    w: 19,
    hout: '#8a5a4c',
    mos: 2,
    achter: [
      [
        [
          [640, 620],
          [700, 540],
          [760, 480]
        ],
        9,
        '#8a5a4c',
        ['#5f8240', '#6f9349', '#7fa056'],
        66,
        {
          n: 5,
          wit: '#f6dfe2',
          bloei: [
            [700, 470, 27],
            [764, 440, 25]
          ]
        }
      ],
      [
        [
          [90, 580],
          [50, 500],
          [70, 410]
        ],
        8,
        '#8a5a4c',
        ['#5f8240', '#6f9349', '#7fa056'],
        58,
        { n: 5, wit: '#f6dfe2', bloei: [[74, 396, 25]] }
      ]
    ],
    voor: [
      [
        [
          [120, 594],
          [100, 650],
          [40, 690]
        ],
        7,
        '#8a5a4c',
        ['#5f8240', '#6f9349'],
        54,
        { n: 4 }
      ]
    ]
  });
  // brem: gele bloemen langs rechte groene stelen
  const brem = c => {
    const steel = (P, w) => {
      tak(c, P, w, w * 0.4, hex('#7f9150'));
      const u = lijn(P, 0, 40);
      for (let i = 3; i < u.length - 1; i += 2) {
        const z = (i >> 1) % 2 ? 1 : -1,
          x = u[i][0] + z * rr(7, 13),
          y = u[i][1] + rr(-4, 4);
        loof(c, u[i], -1.57 + z * 0.8, 17, 6, hex('#7f9a4e'));
        if (R() < 0.62) {
          c.save();
          c.translate(x, y);
          c.rotate(z * 0.5 + rr(-0.3, 0.3));
          c.shadowColor = 'rgba(60,46,8,.4)';
          c.shadowBlur = 3 * K;
          c.shadowOffsetY = 1.5 * K;
          for (const [dx, dy, a, b, kl] of [
            [0, -7, 8, 8.4, '#f0cf3e'],
            [-5, 3, 5, 7.6, '#e2b72c'],
            [5, 3, 5, 7.6, '#e8c034'],
            [0, 6, 4.4, 6.6, '#d9a822']
          ]) {
            c.fillStyle = kl;
            c.beginPath();
            c.ellipse(dx, dy, a, b, dx * 0.05, 0, 7);
            c.fill();
          }
          c.restore();
        }
      }
    };
    steel(
      [
        [640, 600],
        [690, 470],
        [724, 300]
      ],
      9
    );
    steel(
      [
        [700, 590],
        [752, 500],
        [790, 400]
      ],
      8
    );
    steel(
      [
        [70, 624],
        [44, 520],
        [52, 380]
      ],
      8
    );
    tak(c, LIJN, 24, 17, hex('#7c7550'), { knoop: [0.24, 0.66] });
    steel(
      [
        [600, 600],
        [670, 662],
        [760, 690]
      ],
      7
    );
  };
  /* ---------- ringmus ---------- */
  const KRUINR = [
      [130, 134],
      [152, 92],
      [206, 68],
      [256, 78],
      [292, 110],
      [308, 150],
      [312, 182],
      [292, 172],
      [262, 146],
      [224, 130],
      [184, 128],
      [150, 142]
    ],
    WANGR = [
      [172, 156],
      [206, 144],
      [250, 148],
      [288, 172],
      [312, 188],
      [310, 214],
      [280, 232],
      [236, 238],
      [196, 232],
      [170, 210],
      [162, 182]
    ],
    OORR = [
      [216, 170],
      [238, 162],
      [258, 174],
      [258, 198],
      [240, 210],
      [218, 198]
    ],
    BEFR = [
      [118, 172],
      [138, 156],
      [162, 146],
      [184, 140],
      [186, 152],
      [168, 166],
      [162, 186],
      [170, 208],
      [166, 226],
      [148, 226],
      [130, 200]
    ];
  const ring = o => ({
    ...HS.kleed.m,
    dons: o.dons || 1,
    veld: deelveld({ kruin: o.kruin, nek: o.nek, rug: o.rug, stuit: o.stuit, keel: o.borst, borst: o.borst, flank: o.flank, buik: o.buik }),
    vlek: [
      [WANGR, o.wit, 4],
      [KRUINR, o.kruin, 4],
      [OORR, o.zwart, 3, o.waas || 1],
      [BEFR, o.zwart, 3, o.waas || 1]
    ],
    onder: o.buik,
    snavel: o.snavel || ['#3b3c44', '#19191d'],
    borstel: o.zwart,
    mondhoek: o.mondhoek,
    oog: { om: '#2a1d18', iris: '#3a2418', ring: mixh(o.kruin, '#2a1d18', 0.4) },
    w: {
      ...HS.kleed.m.w,
      klein: [
        [205, 205, '#8a5030'],
        [250, 185, '#8d5432'],
        [295, 190, '#8f5936']
      ],
      groot: { links: '#2b211b', rechts: '#332720', rand: '#a8683a', randdik: 0.46, kleurT: na(0.82, hex('#efe6d2'), null) }
    }
  });
  /* ---------- kneu ---------- */
  const VOORHK = [
    [150, 140],
    [160, 112],
    [186, 92],
    [212, 88],
    [214, 104],
    [188, 120],
    [168, 142]
  ];
  const BORSTK = [
    [136, 232],
    [176, 226],
    [222, 238],
    [250, 280],
    [252, 334],
    [226, 376],
    [188, 366],
    [156, 326],
    [138, 280]
  ];
  const kneu = o => ({
    dons: o.dons || 1,
    veld: deelveld({ kruin: o.kop, nek: o.nek || o.kop, rug: o.rug, stuit: o.stuit, keel: o.keel, borst: o.borst, flank: o.flank, buik: o.buik }),
    vlek: [
      [
        // lichte vlek op de wang en rond het oog
        [
          [172, 172],
          [204, 164],
          [236, 172],
          [240, 194],
          [212, 206],
          [178, 198]
        ],
        mixh(o.kop, o.keel, 0.45),
        8,
        0.7
      ],
      ...(o.rood
        ? [
            [BORSTK, () => (R() < 0.3 ? hex(o.borst) : mix(hex(o.rood), hex('#e0685a'), R() * 0.5)), 9],
            [VOORHK, () => (R() < 0.12 ? hex(o.kop) : mix(hex(o.rood), hex('#d85a4c'), R() * 0.4)), 4]
          ]
        : [])
    ],
    na: (c, e) => {
      strepen7(
        c,
        [
          [140, 196],
          [190, 206],
          [240, 250],
          [280, 400],
          [390, 496],
          [280, 496],
          [200, 430],
          [150, 330]
        ],
        { n: o.sn, richting: e.richting, lang: 20, kl: o.streep, a: o.sa || 0.5, br: 1.3 }
      );
      if (o.kruinstreep) strepen(c, e, { vak: [160, 88, 280, 140], n: 60, kl: o.kruinstreep, lang: 11, a: 0.5, dik: 3 });
    },
    over: (c, e) =>
      strepen(c, e, {
        vak: [280, 160, 480, 420],
        n: o.rn || 46,
        kl: o.rugstreep,
        lang: 23,
        a: 0.42,
        dik: 3,
        waar: (x, y) => e.buiten(x, y) && x > 300
      }),
    onder: o.buik,
    snavel: ['#6f6a68', '#37322f'],
    ondersnavel: ['#8f8984', '#5a534f'],
    borstel: o.kop,
    mondhoek: o.mondhoek,
    oog: { om: mixh(o.kop, '#2a211c', 0.5), iris: '#2c1b13', ring: mixh(o.keel, '#ffffff', 0.2), ringa: 0.6 },
    wingschaduw: 0.42,
    w: gewoon(o.dek, '#40352e', o.rand, {
      hand: { links: '#3a322e', rechts: '#2a2421', rand: '#f0ebdf', randdik: 0.34 },
      tert: { links: '#4d3b2f', rechts: '#3c3029', rand: o.rand, randr: o.rand, randdik: 0.36 }
    }),
    staart: { kl: '#38302c', buiten: '#4a403a', rand: '#eee8db' }
  });
  /* ---------- grasmus ---------- */
  const gras18 = o => ({
    dons: o.dons || 1,
    veld: deelveld({
      kruin: o.kop,
      nek: mixh(o.kop, o.rug, 0.4),
      rug: o.rug,
      stuit: o.rug,
      keel: o.keel,
      borst: o.borst,
      flank: o.flank,
      buik: o.buik
    }),
    vlek: [
      [
        [
          [138, 164],
          [150, 118],
          [180, 90],
          [220, 82],
          [258, 98],
          [282, 134],
          [286, 172],
          [264, 200],
          [226, 200],
          [186, 186],
          [156, 176]
        ],
        o.kop,
        5,
        0.92
      ],
      [
        [
          [130, 182],
          [158, 184],
          [196, 198],
          [230, 210],
          [238, 230],
          [206, 252],
          [168, 252],
          [138, 226]
        ],
        o.keel,
        5,
        0.95
      ]
    ],
    onder: o.buik,
    snavel: ['#6b625c', '#37312d'],
    ondersnavel: ['#cfa98a', '#8d7564'],
    onderpunt: '#4a423c',
    borstel: o.kop,
    mondhoek: o.mondhoek,
    oog: { om: '#5a5048', iris: o.iris, ring: '#f3eee2', ringa: 0.85, ringw: 1.4 },
    wingschaduw: 0.42,
    w: gewoon(mixh(o.rug, o.roest, 0.3), '#4b4038', o.roest, {
      groot: { links: '#5a4a3c', rechts: '#4b3f35', rand: o.roest, randdik: 0.5 },
      arm: { links: '#4f4238', rechts: '#40362f', rand: o.roest, randdik: 0.52 },
      tert: { links: '#4b3e34', rechts: '#3f352d', rand: o.roest, randr: o.roest, randdik: 0.46 }
    }),
    staart: { kl: '#5b5148', buiten: '#f0ebdf', rand: '#8f8272' }
  });
  /* ---------- gekraagde roodstaart ---------- */
  const spikkel = (e, c, o) => {
    // lichte druppels met een donkere rand: onderkant groot, kop klein
    druppels(c, e, {
      vak: [122, 180, 340, 470],
      n: 260,
      los: () => 15,
      maat: (x, y) => 10 - klem((y - 330) / 150) * 3,
      kl: o.licht,
      rand: o.donker,
      waar: (x, y) => y > 190 && x < 340 && y < 450
    });
    druppels(c, e, {
      vak: [138, 78, 470, 440],
      n: 220,
      los: (x, y) => (y < 180 ? 12 : 20),
      maat: (x, y) => (y < 180 ? 5.6 : 8),
      kl: o.licht2 || o.licht,
      rand: o.donker,
      waar: (x, y) => Math.hypot(x - 190, y - 142) > 19 && (y < 190 || x > 290)
    });
  };
  const roodst = o => ({
    dons: o.dons || 1,
    veld: deelveld({ kruin: o.kop, nek: o.kop, rug: o.rug, stuit: o.stuit, keel: o.keel, borst: o.borst, flank: o.flank, buik: o.buik }),
    vlek: o.vlek || [],
    na: (c, e) => o.spikkel && spikkel(e, c, o.spikkel),
    onder: o.onder || o.buik,
    snavel: ['#3a3431', '#181514'],
    borstel: o.masker || o.kop,
    mondhoek: o.mondhoek,
    oog: { om: o.masker || '#4a3e35', iris: '#24160f', ring: o.ring || '#e9dfcb', ringa: o.ringa ?? 0.8, ringw: 1.3 },
    wingschaduw: 0.42,
    w: gewoon(o.dek, '#4d443d', o.rand),
    staart: {
      kl: o.staart,
      buiten: mixh(o.staart, '#e07a3c', 0.3),
      rand: mixh(o.staart, '#e89a5c', 0.4),
      kleurT: o.midden ? (t, z) => (Math.abs(z) < 0.2 ? hex(o.midden) : null) : undefined
    }
  });
  const MASK = [
      [132, 178],
      [142, 150],
      [160, 134],
      [190, 128],
      [220, 134],
      [246, 152],
      [260, 184],
      [252, 220],
      [222, 246],
      [184, 256],
      [150, 240],
      [134, 212]
    ],
    VOORH = [
      [144, 144],
      [154, 116],
      [176, 94],
      [204, 86],
      [226, 96],
      [222, 112],
      [196, 120],
      [172, 130],
      [156, 146]
    ];
  Object.assign(SOORT, {
    ringmus: { ...HS, decor: heg, romp: slank(HS.romp, 0.96), zit: meidoorn, poot: '#b58a6c', kleed: {} },
    kneu: { ...SJ, decor: heg, romp: slank(SJ.romp, 1.02), zit: brem, poot: '#7c5c4c', kleed: {} },
    grasmus: { ...ZK, decor: heg, zit: braam, staart: { van: [456, 464], naar: [676, 676], dik: 1 }, poot: '#b98f6c', kleed: {} },
    gekraagderoodstaart: {
      ...BB,
      decor: heg,
      zit: meidoorn,
      voet: undefined,
      voor: undefined,
      staart: { van: [444, 458], naar: [652, 664], dik: 1 },
      poot: '#3d3632',
      kleed: {}
    },
    nachtegaal: {
      ...BB,
      decor: heg,
      romp: slank(BB.romp, 1.05),
      zit: braam,
      voet: undefined,
      voor: undefined,
      staart: { van: [446, 458], naar: [662, 668], dik: 1.12 },
      poot: '#a98a6e',
      kleed: {}
    }
  });
  for (const i of ['gekraagderoodstaart', 'nachtegaal'])
    Object.assign(SOORT[i], {
      vleugel: SJ.vleugel,
      wdik: 1.42,
      onder: SJ.onder,
      broek: SJ.broek,
      poten: ZK.poten,
      pootw: 7.8,
      groot: undefined,
      draai: undefined,
      schuif: undefined
    });
  Object.assign(SOORT.ringmus.kleed, {
    m: ring({
      kruin: '#7d4127',
      nek: '#9a7a5c',
      rug: '#97683f',
      stuit: '#9a8467',
      borst: '#e2ddd2',
      flank: '#d6c6ab',
      buik: '#ebe6db',
      wit: '#f5f2ea',
      zwart: '#1b1817'
    }),
    j: ring({
      dons: 1.1,
      kruin: '#946246',
      nek: '#a08568',
      rug: '#a0764c',
      stuit: '#a48d70',
      borst: '#e3dac8',
      flank: '#d9c8ab',
      buik: '#ebe3d3',
      wit: '#e9e2d3',
      zwart: '#4d443f',
      waas: 0.75,
      snavel: ['#8d7a63', '#5a4c3e'],
      mondhoek: '#eac878'
    })
  });
  Object.assign(SOORT.kneu.kleed, {
    m: kneu({
      kop: '#97928b',
      rug: '#8f5b38',
      stuit: '#a08a70',
      keel: '#e3d9c6',
      borst: '#e2cdb2',
      flank: '#d6b48a',
      buik: '#efe7d8',
      rood: '#c43c34',
      streep: '#8d7560',
      sn: 40,
      dek: '#935c37',
      rand: '#b98558',
      rugstreep: '#5a3823'
    }),
    v: kneu({
      kop: '#9b8b74',
      rug: '#8d6b4a',
      stuit: '#a18b6e',
      keel: '#e6dbc6',
      borst: '#e0ccac',
      flank: '#d6bd96',
      buik: '#efe7d7',
      streep: '#6b5039',
      sn: 170,
      sa: 0.62,
      kruinstreep: '#5e4836',
      dek: '#8f6640',
      rand: '#bb9468',
      rugstreep: '#4a3323'
    }),
    j: kneu({
      dons: 1.12,
      kop: '#a8967a',
      rug: '#99764f',
      stuit: '#ab9473',
      keel: '#eadfc6',
      borst: '#e6d3b0',
      flank: '#dcc59c',
      buik: '#f0e7d2',
      streep: '#745a41',
      sn: 210,
      sa: 0.6,
      kruinstreep: '#6d5640',
      dek: '#9a7048',
      rand: '#c9a478',
      rugstreep: '#54402c',
      mondhoek: '#eac878'
    })
  });
  Object.assign(SOORT.grasmus.kleed, {
    m: gras18({
      kop: '#969a9b',
      rug: '#948064',
      keel: '#fbf9f2',
      borst: '#e9d5c8',
      flank: '#dfc9b2',
      buik: '#f3ede2',
      roest: '#b8713c',
      iris: '#b27c3e'
    }),
    v: gras18({
      kop: '#9f8f77',
      rug: '#978163',
      keel: '#f8f4ea',
      borst: '#e9dac3',
      flank: '#dfceb2',
      buik: '#f3ede0',
      roest: '#b6753f',
      iris: '#8d6238'
    }),
    j: gras18({
      dons: 1.1,
      kop: '#a58e6c',
      rug: '#9e8562',
      keel: '#f5efdf',
      borst: '#ead9bb',
      flank: '#e0cba6',
      buik: '#f3ebd8',
      roest: '#c0813f',
      iris: '#4a3322',
      mondhoek: '#efcb72'
    })
  });
  Object.assign(SOORT.gekraagderoodstaart.kleed, {
    m: roodst({
      kop: '#8f979e',
      rug: '#8b939a',
      stuit: '#c9622f',
      keel: '#1b1919',
      borst: '#d9733a',
      flank: '#e09a63',
      buik: '#f1e4d0',
      masker: '#1c1a1a',
      ring: '#3a3636',
      ringa: 0.5,
      dek: '#7d8186',
      rand: '#a39a8c',
      staart: '#c55a2a',
      midden: '#5a3524',
      vlek: [
        [MASK, '#1b1919', 4],
        [VOORH, '#f8f5ed', 3]
      ]
    }),
    v: roodst({
      kop: '#9c8b76',
      rug: '#96846e',
      stuit: '#c06a3a',
      keel: '#ede1cd',
      borst: '#e6c8a2',
      flank: '#e2bd90',
      buik: '#f3e9d8',
      dek: '#8d7b66',
      rand: '#b59e80',
      staart: '#c0602f',
      midden: '#63402c'
    }),
    j: roodst({
      dons: 1.12,
      kop: '#8f7a5f',
      rug: '#8a745a',
      stuit: '#bf6c3c',
      keel: '#d8c3a0',
      borst: '#d6bb92',
      flank: '#dcc39c',
      buik: '#efe3cc',
      dek: '#8b765b',
      rand: '#c9a878',
      staart: '#bd6433',
      midden: '#6b4630',
      mondhoek: '#efcb72',
      spikkel: { licht: '#efdcb4', donker: '#5a4531' }
    })
  });
  Object.assign(SOORT.nachtegaal.kleed, {
    m: roodst({
      kop: '#97704c',
      rug: '#8f6644',
      stuit: '#a0592f',
      keel: '#ece3d3',
      borst: '#d9ccb8',
      flank: '#cdb99c',
      buik: '#efe8db',
      dek: '#8c6241',
      rand: '#ae8157',
      staart: '#a4572c',
      ring: '#f0e7d6',
      ringa: 0.95
    }),
    j: roodst({
      dons: 1.12,
      kop: '#8f6d4b',
      rug: '#896545',
      stuit: '#a3613a',
      keel: '#dccbae',
      borst: '#d6c4a4',
      flank: '#d3bf9c',
      buik: '#efe5d1',
      dek: '#8a6545',
      rand: '#c39a68',
      staart: '#a86036',
      mondhoek: '#efcb72',
      spikkel: { licht: '#ecd3a4', donker: '#5c432e' }
    })
  });
  Object.assign(HULP6, { roodst, braam18: braam, MASK18: MASK, gras18 });
  Object.assign(HULP6, { kneu18: kneu, VOORHK18: VOORHK, BORSTK18: BORSTK });
}
