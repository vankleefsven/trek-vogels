// Twintigste groep, hoog in de bomen: wielewaal, appelvink, kruisbek, bonte vliegenvanger en grauwe vliegenvanger.
// Achtergrond: zonlicht door een bladerdak, ver uit focus.
function kroon(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 173;
  const g = c.createLinearGradient(0, 0, B * 0.7, H2);
  [
    [0, '#f1f3d8'],
    [0.4, '#dbe6b4'],
    [0.75, '#b4cb86'],
    [1, '#8fae68']
  ].forEach(([p, q]) => g.addColorStop(p, q));
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.34, H2 * 0.2, 0, B * 0.34, H2 * 0.2, B * 0.72);
  zon.addColorStop(0, 'rgba(255,252,228,.98)');
  zon.addColorStop(0.45, 'rgba(255,250,214,.5)');
  zon.addColorStop(1, 'rgba(255,250,214,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, H2);
  // bladpartijen aan de randen
  for (const [n, r, L, a, bl, rand] of [
    [120, 46, ['#a9c47a', '#bcd18c', '#98b768'], 0.4, 16, 0.24],
    [110, 38, ['#7fa352', '#93b463', '#6c9145'], 0.46, 12, 0.36]
  ]) {
    c.filter = `blur(${bl * s}px)`;
    for (let i = 0; i < n * 3; i++) {
      const x = rr(-30, 830),
        y = rr(-30, 790),
        d = Math.hypot((x - 330) / 430, (y - 300) / 400);
      if (d < 0.72 + rand * R()) continue;
      c.fillStyle = css(hex(L[(R() * L.length) | 0]), rr(a * 0.4, a));
      c.beginPath();
      c.ellipse(x * s, y * s, rr(0.6, 1.2) * r * s, rr(0.4, 0.8) * r * s, rr(0, 3), 0, 7);
      c.fill();
    }
  }
  // schuine takken
  c.filter = `blur(${10 * s}px)`;
  c.lineCap = 'round';
  for (const [x0, y0, x1, y1, w] of [
    [-20, 250, 230, 60, 13],
    [560, -20, 700, 330, 15],
    [700, 330, 840, 470, 11]
  ]) {
    c.strokeStyle = 'rgba(112,104,76,.34)';
    c.lineWidth = w * s;
    c.beginPath();
    c.moveTo(x0 * s, y0 * s);
    c.lineTo(x1 * s, y1 * s);
    c.stroke();
  }
  // lichtvlekken tussen het blad
  c.filter = `blur(${3 * s}px)`;
  for (let i = 0; i < 70; i++) {
    c.fillStyle = `rgba(255,255,236,${rr(0.1, 0.34)})`;
    c.beginPath();
    c.arc(rr(0, 800) * s, rr(0, 760) * s, rr(7, 24) * s, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const ZL = SOORT.zanglijster,
    GV = SOORT.goudvink,
    ZK = SOORT.zwartkop,
    SJ = SOORT.sijs,
    BB = SOORT.blauwborst,
    LIJN = [
      [-20, 642],
      [150, 612],
      [330, 604],
      [540, 600],
      [820, 558]
    ];
  /* ---------- takken ---------- */
  const kers = (c, x, y, r) => {
    const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    g.addColorStop(0, '#f08a74');
    g.addColorStop(0.4, '#c22a2c');
    g.addColorStop(1, '#6f1220');
    c.save();
    c.shadowColor = 'rgba(40,16,14,.45)';
    c.shadowBlur = 4 * K;
    c.shadowOffsetY = 2 * K;
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(x, y, r * 1.04, r, 0, 0, 7);
    c.fill();
    c.restore();
    c.fillStyle = 'rgba(255,255,255,.72)';
    c.beginPath();
    c.ellipse(x - r * 0.36, y - r * 0.42, r * 0.22, r * 0.13, -0.6, 0, 7);
    c.fill();
  };
  const kersen = (c, x, y, L) => {
    for (const [dx, dy, r] of L)
      buis(
        c,
        [
          [x, y],
          [x + dx * 0.35, y + dy * 0.5],
          [x + dx, y + dy - r]
        ],
        2.4,
        1.8,
        hex('#8a9a4e')
      );
    for (const [dx, dy, r] of L) kers(c, x + dx, y + dy, r);
  };
  const twijg = (c, P, w, hout, bladen, l, br, n = 7) => {
    tak(c, P, w, w * 0.4, hex(hout));
    const u = lijn(P, 0, 40);
    for (let i = 1; i <= n; i++) {
      const j = Math.min(u.length - 2, Math.round((i / n) * (u.length - 2))),
        h = Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]) + (i % 2 ? 0.85 : -0.85) + rr(-0.2, 0.2),
        m = l * rr(0.82, 1.1);
      loof(c, u[j], i === n ? h * 0.7 : h, m, m * br, hex(bladen[(R() * bladen.length) | 0]));
    }
  };
  // eikenblad: gegolfde rand
  const eik = (c, x, y, h, l, kl) => {
    c.save();
    c.translate(x, y);
    c.rotate(h);
    const k = hex(kl),
      B2 = [
        [0, 0],
        [0.16, 0.09],
        [0.26, 0.2],
        [0.36, 0.13],
        [0.48, 0.28],
        [0.58, 0.18],
        [0.72, 0.29],
        [0.82, 0.18],
        [0.94, 0.15],
        [1, 0]
      ].map(([a, b]) => [a * l, b * l]),
      om = [
        ...B2,
        ...B2.slice(1, -1)
          .reverse()
          .map(([a, b]) => [a, -b])
      ],
      g = c.createLinearGradient(0, -l * 0.3, 0, l * 0.3);
    g.addColorStop(0, css(mix(k, [250, 252, 214], 0.34)));
    g.addColorStop(1, css(k.map(v => v * 0.76)));
    c.shadowColor = 'rgba(24,34,10,.4)';
    c.shadowBlur = 5 * K;
    c.shadowOffsetY = 3 * K;
    c.fillStyle = g;
    pad(c, lijn(om, 1, 8));
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = css(mix(k, [250, 252, 220], 0.55), 0.75);
    c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(-6, 0);
    c.lineTo(l * 0.95, 0);
    c.stroke();
    c.lineWidth = 0.8;
    for (const [a, b] of [
      [0.26, 0.17],
      [0.48, 0.24],
      [0.72, 0.24]
    ])
      for (const q of [-1, 1]) {
        c.beginPath();
        c.moveTo((a - 0.12) * l, 0);
        c.lineTo(a * l, b * l * q);
        c.stroke();
      }
    c.restore();
  };
  const eikTak = c => {
    const G = ['#7f9f4c', '#94b25c', '#6d8c40', '#a6bd68'];
    for (const [P, w, L] of [
      [
        [
          [646, 590],
          [706, 490],
          [738, 370]
        ],
        10,
        [
          [738, 372, -1.5, 78],
          [730, 402, -0.3, 74],
          [724, 420, -2.5, 72],
          [704, 494, 0.1, 74],
          [694, 508, -2.7, 62]
        ]
      ],
      [
        [
          [100, 618],
          [52, 530],
          [48, 440]
        ],
        8,
        [
          [48, 442, -1.7, 72],
          [48, 476, -0.4, 60],
          [56, 540, 2.9, 60]
        ]
      ]
    ]) {
      tak(c, P, w, w * 0.45, hex('#7a6b58'));
      for (const [x, y, h, l] of L) eik(c, x, y, h, l, G[(R() * 4) | 0]);
    }
    tak(c, LIJN, 27, 18, hex('#7a6b58'), { knoop: [0.24, 0.66], mos: ['#a9ad8c', '#c3c5a2'], grens: 0.9 });
  };
  const vlieg = c => {
    // een mug die langs vliegt
    for (const [x, y, s, h] of [
      [44, 300, 1, -0.3],
      [662, 250, 0.8, 0.4]
    ]) {
      c.save();
      c.translate(x, y);
      c.rotate(h);
      c.scale(s, s);
      c.fillStyle = 'rgba(255,255,255,.62)';
      c.strokeStyle = 'rgba(70,64,54,.5)';
      c.lineWidth = 0.7;
      for (const [a, b] of [
        [-0.9, 15],
        [-2.2, 14]
      ]) {
        c.save();
        c.rotate(a);
        c.beginPath();
        c.ellipse(b * 0.6, 0, b * 0.6, 4, 0, 0, 7);
        c.fill();
        c.stroke();
        c.restore();
      }
      c.fillStyle = '#3d372f';
      c.beginPath();
      c.ellipse(0, 0, 7.4, 2.8, 0, 0, 7);
      c.fill();
      c.beginPath();
      c.arc(-7.6, 0, 2.8, 0, 7);
      c.fill();
      c.strokeStyle = 'rgba(61,55,47,.8)';
      for (const q of [-4, 0, 4]) {
        c.beginPath();
        c.moveTo(q, 2);
        c.quadraticCurveTo(q + 1, 8, q + 5, 11);
        c.stroke();
      }
      c.restore();
    }
  };
  // hangende sparrenkegel
  const kegel = (c, x, y, l, b, h = 0) => {
    c.save();
    c.translate(x, y);
    c.rotate(h);
    for (let r = 13; r >= 0; r--) {
      const v = r / 13,
        w = b * Math.sin(0.5 + v * 2.2),
        n = 4 + (r % 2);
      for (let i = 0; i <= n; i++) {
        const u = i / n - 0.5,
          licht = 1.16 - Math.abs(u + 0.2) * 0.8;
        c.save();
        c.translate(u * 2 * w * 0.8, v * l);
        c.rotate(-u * 0.7);
        c.shadowColor = 'rgba(40,20,8,.55)';
        c.shadowBlur = 3 * K;
        c.shadowOffsetY = 1.6 * K;
        c.fillStyle = css(hex('#ab7646').map(q => Math.min(250, q * licht * rr(0.92, 1.06))));
        c.beginPath();
        c.moveTo(-7.5, -8);
        c.quadraticCurveTo(-8.5, 6, 0, 11);
        c.quadraticCurveTo(8.5, 6, 7.5, -8);
        c.fill();
        c.shadowColor = 'transparent';
        c.strokeStyle = 'rgba(240,206,160,.5)';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(-5, 5);
        c.quadraticCurveTo(0, 10, 5, 5);
        c.stroke();
        c.restore();
      }
    }
    c.restore();
  };
  const sparTak = c => {
    const hout = hex('#84664c');
    for (const [P, w, n] of [
      [
        [
          [830, 330],
          [760, 340],
          [676, 386]
        ],
        8,
        240
      ],
      [
        [
          [-20, 420],
          [36, 440],
          [86, 500]
        ],
        8,
        200
      ]
    ])
      spar(c, P, w, n, 34);
    kegel(c, 742, 366, 104, 21, 0.06);
    kegel(c, 28, 462, 92, 19, -0.05);
    tak(c, LIJN, 30, 20, hout, { knoop: [0.28, 0.64], mos: ['#b9b48c', '#a9ad8c'], grens: 1 });
    spar(
      c,
      [
        [580, 596],
        [700, 582],
        [820, 556]
      ],
      9,
      260,
      34
    );
  };
  const kersTak = c => {
    const G = ['#6f9544', '#83a854', '#5f843a'];
    twijg(
      c,
      [
        [646, 590],
        [706, 480],
        [740, 350]
      ],
      11,
      '#7d5f52',
      G,
      66,
      0.44,
      6
    );
    twijg(
      c,
      [
        [104, 620],
        [54, 540],
        [44, 440]
      ],
      9,
      '#7d5f52',
      G,
      58,
      0.44,
      5
    );
    tak(c, LIJN, 30, 20, hex('#7d5f52'), { knoop: [0.22, 0.5, 0.7], mos: ['#b9b48c', '#a9ad8c'], grens: 1.2 });
    kersen(c, 720, 440, [
      [-22, 66, 15],
      [10, 74, 16]
    ]);
    kersen(c, 52, 470, [
      [-18, 58, 14],
      [12, 66, 15]
    ]);
    kersen(c, 650, 596, [
      [-4, 72, 15],
      [28, 64, 15],
      [58, 78, 16]
    ]);
  };
  const populier = c => {
    const G = ['#86ad4c', '#9bbd5c', '#74993f', '#b0c96e'];
    twijg(
      c,
      [
        [640, 592],
        [712, 480],
        [744, 330]
      ],
      11,
      '#8b8168',
      G,
      58,
      0.78,
      8
    );
    twijg(
      c,
      [
        [100, 620],
        [50, 530],
        [50, 420]
      ],
      9,
      '#8b8168',
      G,
      50,
      0.78,
      6
    );
    tak(c, LIJN, 28, 19, hex('#8b8168'), { knoop: [0.24, 0.66], mos: ['#c3c5a2', '#d2c98a'], grens: 0.8 });
    twijg(
      c,
      [
        [600, 604],
        [690, 664],
        [752, 680]
      ],
      7,
      '#8b8168',
      G,
      46,
      0.78,
      4
    );
  };
  /* ---------- vogels ---------- */
  Object.assign(SOORT, {
    wielewaal: {
      ...ZL,
      decor: kroon,
      romp: slank(ZL.romp, 1),
      zit: populier,
      staart: { van: [466, 474], naar: [668, 668], dik: 1.06 },
      poot: '#6d6a70',
      kleed: {}
    },
    appelvink: {
      ...GV,
      decor: kroon,
      romp: slank(GV.romp, 1.03),
      oog: [190, 138, 10.4],
      boven: [
        [79.0, 181.3],
        [89.5, 153.4],
        [110.4, 132.6],
        [141.7, 123.8],
        [153.9, 139.5],
        [152.1, 165.6],
        [113.8, 174.3]
      ],
      beneden: [
        [86.0, 183.9],
        [113.8, 175.7],
        [152.1, 165.1],
        [155.6, 184.8],
        [139.9, 198.7],
        [110.4, 196.9]
      ],
      mond: [
        [80.8, 182.5],
        [113.8, 174.8],
        [157.3, 163.0]
      ],
      basis: [149, 125, 195],
      zit: kersTak,
      staart: { van: [472, 474], naar: [622, 604], vork: 1, dik: 1.16 },
      poot: '#c08f7c',
      kleed: {}
    },
    kruisbek: {
      ...GV,
      decor: kroon,
      romp: slank(GV.romp, 0.98),
      oog: [190, 138, 9.8],
      // gekruiste punten: de bovensnavel buigt omlaag, de ondersnavel komt ernaast omhoog
      boven: [
        [84, 198],
        [86, 172],
        [102, 148],
        [126, 134],
        [146, 131],
        [155, 146],
        [152, 166],
        [122, 170],
        [102, 178]
      ],
      beneden: [
        [76, 160],
        [92, 172],
        [114, 175],
        [152, 165],
        [155, 182],
        [138, 193],
        [112, 193],
        [90, 183]
      ],
      mond: [
        [101, 178],
        [122, 171],
        [158, 163]
      ],
      basis: [150, 132, 191],
      zit: sparTak,
      staart: { van: [470, 472], naar: [642, 624], vork: 1.4, dik: 1.02 },
      poot: '#6f5c52',
      kleed: {}
    },
    bontevliegenvanger: { ...BB, decor: kroon, zit: eikTak, staart: { van: [446, 456], naar: [636, 640], dik: 0.96 }, poot: '#2d2a2b', kleed: {} },
    grauwevliegenvanger: {
      ...BB,
      decor: kroon,
      romp: slank(BB.romp, 0.97),
      zit: c => (eikTak(c), vlieg(c)),
      staart: { van: [446, 458], naar: [656, 662], dik: 1 },
      poot: '#3a3432',
      kleed: {}
    }
  });
  for (const i of ['bontevliegenvanger', 'grauwevliegenvanger'])
    Object.assign(SOORT[i], {
      voet: undefined,
      voor: undefined,
      vleugel: SJ.vleugel,
      wdik: 1.42,
      onder: SJ.onder,
      broek: SJ.broek,
      poten: ZK.poten,
      pootw: 7.4,
      groot: undefined,
      draai: undefined,
      schuif: undefined
    });
  const basis = o => ({
    dons: o.dons || 1,
    veld: deelveld({
      kruin: o.kop,
      nek: o.nek || o.kop,
      rug: o.rug,
      stuit: o.stuit || o.rug,
      keel: o.keel,
      borst: o.borst,
      flank: o.flank || o.borst,
      buik: o.buik
    }),
    vlek: o.vlek || [],
    na: o.na,
    over: o.over,
    onder: o.onder || o.buik,
    snavel: o.snavel,
    ondersnavel: o.ondersnavel,
    punt: o.punt,
    onderpunt: o.onderpunt,
    borstel: o.borstel || o.kop,
    mondhoek: o.mondhoek,
    oog: o.oog,
    wingschaduw: 0.42,
    w: o.w,
    staart: o.staart
  });
  /* wielewaal */
  const LEL = [
    [138, 166],
    [150, 150],
    [168, 138],
    [186, 134],
    [188, 146],
    [172, 156],
    [156, 168]
  ];
  const geelpunt = (geel, zwart, van) => t => (t > van ? hex(geel) : hex(zwart));
  const wiel = o =>
    basis({
      ...o,
      vlek: [[LEL, o.lel, 4, o.lela || 1]],
      snavel: o.snavel || ['#c06a55', '#8f4436'],
      na: o.streep
        ? (c, e) =>
            strepen(c, e, {
              vak: [124, 200, 380, 500],
              n: o.sn,
              kl: o.streep,
              lang: 21,
              a: 0.5,
              dik: 2.4,
              waar: (x, y) => y > 210 + Math.max(0, x - 180) * 0.7 && y < 486
            })
        : undefined,
      oog: { om: o.lel, iris: o.iris, ring: mixh(o.kop, o.lel, 0.5), ringa: 0.5 }
    });
  Object.assign(SOORT.wielewaal.kleed, {
    m: wiel({
      kop: '#efc21f',
      rug: '#ecbd1e',
      stuit: '#f0c526',
      keel: '#f2c928',
      borst: '#f1c726',
      buik: '#f3cf3c',
      lel: '#1b1917',
      iris: '#8a2a1c',
      w: gewoon('#201f1f', '#151415', '#39373a', {
        hand: { links: '#1c1b1c', rechts: '#121112', rand: '#e9dfae', randdik: 0.12 },
        duim: { links: '#f0c526', rand: '#f5d650' }
      }),
      staart: {
        kl: '#1a1919',
        buiten: '#1a1919',
        rand: '#2f2d2e',
        kleurT: geelpunt('#efc426', '#1a1919', 0.86),
        buitenT: geelpunt('#efc426', '#1a1919', 0.62)
      }
    }),
    v: wiel({
      kop: '#9da64c',
      rug: '#98a14a',
      stuit: '#c3bc3e',
      keel: '#e4e3cf',
      borst: '#e9e7d6',
      flank: '#e2dc8e',
      buik: '#f4f1e2',
      onder: '#e9d558',
      lel: '#6b6a45',
      lela: 0.7,
      iris: '#7a3020',
      streep: '#6b6852',
      sn: 90,
      w: gewoon('#8b9348', '#4b4a36', '#a9aa62', {
        hand: { links: '#4a4838', rechts: '#37362b', rand: '#b9b68a', randdik: 0.2 }
      }),
      staart: {
        kl: '#66683c',
        buiten: '#66683c',
        rand: '#8a8c50',
        kleurT: geelpunt('#dcc748', '#66683c', 0.88),
        buitenT: geelpunt('#dcc748', '#66683c', 0.7)
      }
    }),
    j: wiel({
      dons: 1.12,
      kop: '#a0a55a',
      rug: '#9b9f56',
      stuit: '#bdb650',
      keel: '#e6e2cc',
      borst: '#ebe7d4',
      flank: '#e4dc9c',
      buik: '#f4f0df',
      onder: '#e6d56c',
      lel: '#77744f',
      lela: 0.6,
      iris: '#3c2a1e',
      streep: '#5d5946',
      sn: 160,
      snavel: ['#7b6f66', '#463e39'],
      mondhoek: '#efcb72',
      w: gewoon('#949a55', '#54523e', '#c5c288', { groot: { rand: '#d8d29a', randdik: 0.36 } }),
      staart: {
        kl: '#6f7046',
        buiten: '#6f7046',
        rand: '#92935c',
        kleurT: geelpunt('#d8c65a', '#6f7046', 0.9),
        buitenT: geelpunt('#d8c65a', '#6f7046', 0.74)
      }
    })
  });
  /* appelvink */
  const TEUGEL = [
      [140, 130],
      [152, 122],
      [166, 128],
      [178, 138],
      [172, 152],
      [164, 168],
      [170, 186],
      [150, 190],
      [142, 170]
    ],
    BEFA = [
      [136, 194],
      [156, 184],
      [176, 194],
      [180, 216],
      [168, 236],
      [148, 234],
      [134, 216]
    ],
    NEKA = [
      [272, 104],
      [304, 134],
      [328, 176],
      [326, 214],
      [292, 236],
      [252, 244],
      [240, 226],
      [268, 206],
      [284, 176],
      [280, 140]
    ];
  const appel = o =>
    basis({
      ...o,
      vlek: [
        [NEKA, o.nekk, 8, 0.95],
        [TEUGEL, o.zwart, 3.4, o.za || 1],
        [BEFA, o.zwart, 4, o.za || 1]
      ],
      na: o.stip
        ? (c, e) =>
            druppels(c, e, {
              vak: [130, 250, 420, 500],
              n: 90,
              los: () => 21,
              maat: () => 7,
              kl: o.stip,
              rand: o.stip,
              waar: (x, y) => y > 262 + Math.max(0, x - 200) * 0.6 && y < 480
            })
        : undefined,
      borstel: o.zwart,
      oog: { om: mixh(o.kop, '#3a2418', 0.4), iris: o.iris, ring: mixh(o.kop, '#fff0d8', 0.3), ringa: 0.5 },
      w: gewoon(o.dek, '#22242c', '#4a5068', {
        midden: { links: '#f3efe6', rechts: '#ece6da', rand: '#fbf8f1' },
        groot: { links: mixh(o.dek, '#f3efe6', 0.6), rechts: mixh(o.dek, '#f3efe6', 0.5), rand: '#f3efe6', randdik: 0.3 },
        tert: { links: mixh(o.dek, '#6b3e24', 0.3), rechts: mixh(o.dek, '#4a2c1c', 0.5), rand: mixh(o.dek, '#d8a878', 0.4), randdik: 0.3 },
        arm: { links: o.arm, rechts: mixh(o.arm, '#14151c', 0.4), rand: o.armr, randdik: 0.34 },
        hand: { links: '#23252e', rechts: '#171820', rand: '#4d5570', randdik: 0.24, kleurT: t => (t > 0.4 && t < 0.56 ? [238, 234, 226] : null) }
      }),
      staart: {
        kl: '#7c5638',
        buiten: '#2a2523',
        rand: '#a07a58',
        kleurT: t => (t > 0.76 ? hex('#f7f3ea') : null),
        buitenT: t => (t > 0.66 ? hex('#f7f3ea') : null)
      }
    });
  Object.assign(SOORT.appelvink.kleed, {
    m: appel({
      kop: '#c37a3c',
      rug: '#7c4d30',
      stuit: '#b97a48',
      nek: '#a9a6a2',
      nekk: '#a9a8a6',
      keel: '#cda68a',
      borst: '#d3ab90',
      flank: '#d6b196',
      buik: '#f1e6da',
      zwart: '#191718',
      iris: '#a5673c',
      dek: '#7b4b30',
      arm: '#2a3048',
      armr: '#5a6890',
      snavel: ['#6f7d8c', '#3f4a58'],
      ondersnavel: ['#8b97a3', '#566271']
    }),
    v: appel({
      kop: '#b8895c',
      rug: '#81614a',
      stuit: '#ab8560',
      nek: '#aaa59c',
      nekk: '#aca8a1',
      keel: '#cdb39c',
      borst: '#d0b7a0',
      flank: '#d3bca6',
      buik: '#efe7dc',
      zwart: '#2b2624',
      za: 0.9,
      iris: '#9a6a48',
      dek: '#80604a',
      arm: '#8b8f98',
      armr: '#b0b4bc',
      snavel: ['#7b858f', '#4b545e'],
      ondersnavel: ['#949da5', '#616b75']
    }),
    j: appel({
      dons: 1.12,
      kop: '#b8995c',
      rug: '#8a6c4e',
      stuit: '#af9060',
      nek: '#b3a478',
      nekk: '#b5a67c',
      keel: '#e2cf86',
      borst: '#dfcfae',
      flank: '#ddccaa',
      buik: '#f1ead9',
      zwart: '#5f4c36',
      za: 0.6,
      iris: '#6b5340',
      stip: '#7a5e42',
      dek: '#89694c',
      arm: '#4d4f58',
      armr: '#868a94',
      snavel: ['#d0b078', '#93754a'],
      ondersnavel: ['#dcc294', '#a88a5c'],
      mondhoek: '#efcb72'
    })
  });
  /* kruisbek */
  const kruis = o =>
    basis({
      ...o,
      vlek: [
        [
          [
            [150, 138],
            [170, 130],
            [196, 128],
            [230, 146],
            [252, 172],
            [234, 190],
            [206, 170],
            [172, 158],
            [154, 154]
          ],
          o.wang,
          7,
          0.72
        ]
      ],
      na: (c, e) => {
        // losse donkere en lichte veertjes maken het kleed vlekkerig
        for (const [kl, a, n] of o.mot)
          strepen(c, e, { vak: [116, 80, 490, 500], n, kl, lang: 16, a, dik: 5, waar: (x, y) => Math.hypot(x - 190, y - 138) > 20 });
        if (o.streep) strepen(c, e, { vak: [116, 190, 420, 510], n: 240, kl: o.streep, lang: 19, a: 0.6, dik: 3 });
      },
      over: o.streep
        ? (c, e) =>
            strepen(c, e, {
              vak: [170, 76, 480, 430],
              n: 170,
              kl: o.streep,
              lang: 17,
              a: 0.55,
              dik: 3,
              waar: (x, y) => e.buiten(x, y) && Math.hypot(x - 190, y - 138) > 20
            })
        : undefined,
      snavel: ['#6a625c', '#322c29'],
      ondersnavel: ['#7e756e', '#443d39'],
      oog: { om: mixh(o.kop, '#2a1a14', 0.6), iris: '#2c1a12', ring: mixh(o.kop, '#fff0d8', 0.2), ringa: 0.5 },
      w: gewoon(o.dek, '#352c28', o.rand, { hand: { links: '#362e2a', rechts: '#27211e', rand: mixh('#352c28', o.rand, 0.5), randdik: 0.18 } }),
      staart: { kl: '#352c28', buiten: '#3d3430', rand: mixh('#352c28', o.rand, 0.6) }
    });
  Object.assign(SOORT.kruisbek.kleed, {
    m: kruis({
      kop: '#c4452f',
      rug: '#a5412f',
      stuit: '#d9543a',
      keel: '#cf5138',
      borst: '#cd4e36',
      flank: '#cc5a40',
      buik: '#e2c3b0',
      wang: '#8f3a2a',
      dek: '#6b3c30',
      rand: '#9a5a48',
      mot: [
        ['#7e2f22', 0.3, 260],
        ['#e8765a', 0.34, 260]
      ]
    }),
    v: kruis({
      kop: '#9a9a55',
      rug: '#868755',
      stuit: '#c6bd4a',
      keel: '#b9b670',
      borst: '#b9b566',
      flank: '#b4b072',
      buik: '#e4e0c8',
      wang: '#7a7a4c',
      dek: '#6d6a4a',
      rand: '#949364',
      mot: [
        ['#6a6a42', 0.34, 260],
        ['#d2cc7a', 0.34, 220]
      ]
    }),
    j: kruis({
      dons: 1.12,
      kop: '#a39c78',
      rug: '#948c6c',
      stuit: '#b9b06c',
      keel: '#cfc8a8',
      borst: '#d3ccac',
      flank: '#cfc8a6',
      buik: '#e9e4d0',
      wang: '#88805f',
      dek: '#787058',
      rand: '#b6ab88',
      mondhoek: '#efcb72',
      mot: [['#c9c08c', 0.3, 160]],
      streep: '#4f4633'
    })
  });
  /* vliegenvangers */
  const wit = (kl, van) => na(van, hex(kl), null);
  const bont = o =>
    basis({
      ...o,
      vlek: [
        ...(o.voorh
          ? [
              [
                [
                  [144, 144],
                  [152, 122],
                  [166, 108],
                  [180, 108],
                  [178, 122],
                  [164, 136],
                  [152, 148]
                ],
                o.voorh,
                3
              ]
            ]
          : []),
        ...(o.grens
          ? [
              [
                [
                  [138, 172],
                  [146, 124],
                  [172, 90],
                  [212, 80],
                  [250, 94],
                  [280, 134],
                  [300, 176],
                  [288, 200],
                  [252, 204],
                  [218, 186],
                  [184, 172],
                  [154, 172]
                ],
                o.kop,
                3.4,
                0.96
              ]
            ]
          : [])
      ].reverse(),
      snavel: ['#2f2c2c', '#151314'],
      oog: { om: o.oogom || o.kop, iris: '#21150f', ring: o.ring || '#4a4648', ringa: o.ringa || 0.5 },
      na: o.spik,
      w: gewoon(o.dek, o.slag, o.rand, {
        groot: { links: o.slag, rechts: o.slag, rand: o.rand, kleurT: wit(o.wit, o.van) },
        tert: { links: o.wit, rechts: o.slag, rand: o.wit, randr: o.wit, randdik: o.td },
        arm: { links: o.slag, rechts: o.slag, rand: o.rand, randdik: 0.2, kleurT: t => (t < 0.3 ? hex(o.wit) : null) }
      }),
      staart: { kl: o.slag, buiten: '#f4f0e7', rand: o.rand }
    });
  const spik20 = (li, do_) => (c, e) => {
    druppels(c, e, {
      vak: [122, 180, 340, 470],
      n: 220,
      los: () => 16,
      maat: (x, y) => 9 - klem((y - 330) / 150) * 3,
      kl: li,
      rand: do_,
      waar: (x, y) => y > 190 && x < 340 && y < 440
    });
    druppels(c, e, {
      vak: [138, 78, 470, 440],
      n: 200,
      los: (x, y) => (y < 180 ? 12 : 19),
      maat: (x, y) => (y < 180 ? 5.4 : 8),
      kl: li,
      rand: do_,
      waar: (x, y) => Math.hypot(x - 190, y - 142) > 19 && (y < 190 || x > 290)
    });
  };
  Object.assign(SOORT.bontevliegenvanger.kleed, {
    m: bont({
      kop: '#232123',
      rug: '#262426',
      stuit: '#4a4748',
      keel: '#fbf8f0',
      borst: '#fbf8f0',
      buik: '#fcfaf4',
      voorh: '#fcfaf3',
      grens: 1,
      dek: '#282628',
      slag: '#262324',
      rand: '#4a4547',
      wit: '#fbf8f0',
      van: 0.24,
      td: 0.5
    }),
    v: bont({
      kop: '#8c7a66',
      rug: '#8a7762',
      keel: '#f3ecdf',
      borst: '#ede2d0',
      buik: '#faf6ed',
      grens: 1,
      dek: '#83705b',
      slag: '#4e4238',
      rand: '#8a7762',
      wit: '#f6f0e3',
      van: 0.66,
      td: 0.34,
      oogom: '#5a4c3f',
      ring: '#e8dcc6',
      ringa: 0.7
    }),
    j: bont({
      dons: 1.12,
      kop: '#8c7860',
      rug: '#8b775e',
      keel: '#ebdfc8',
      borst: '#e6d7bc',
      buik: '#f7f1e4',
      grens: 1,
      dek: '#86725a',
      slag: '#55483c',
      rand: '#a58f70',
      wit: '#f1e6d0',
      van: 0.72,
      td: 0.32,
      oogom: '#5a4c3f',
      ring: '#e8dcc6',
      ringa: 0.7,
      mondhoek: '#efcb72',
      spik: spik20('#ead9b6', '#5d4c3a')
    })
  });
  const grauw = o =>
    basis({
      ...o,
      snavel: ['#403935', '#1c1817'],
      ondersnavel: ['#6b5f57', '#342d2a'],
      oog: { om: '#4f463d', iris: '#21150f', ring: '#e6dccb', ringa: 0.75 },
      na: (c, e) => {
        if (o.spik) o.spik(c, e);
        strepen(c, e, { vak: [150, 84, 276, 134], n: 80, kl: o.kstreep, lang: 12, a: 0.6, dik: 2.6, waar: (x, y) => y < 128 });
        strepen(c, e, {
          vak: [138, 196, 280, 400],
          n: o.bn,
          kl: o.bstreep,
          lang: 21,
          a: 0.5,
          dik: 3.4,
          waar: (x, y) => y > 204 + Math.max(0, x - 190) * 0.8
        });
      },
      w: gewoon(o.dek, '#4f473f', o.rand, { tert: { rand: o.rand, randr: o.rand, randdik: 0.36 }, arm: { rand: o.rand, randdik: 0.3 } }),
      staart: { kl: '#5d544a', buiten: '#6a6055', rand: '#8c8172' }
    });
  Object.assign(SOORT.grauwevliegenvanger.kleed, {
    m: grauw({
      kop: '#988c7d',
      rug: '#8f8374',
      keel: '#f1ebdf',
      borst: '#e8e0d2',
      flank: '#e3d9c8',
      buik: '#f7f3ea',
      dek: '#8a7e6f',
      rand: '#c5b8a2',
      kstreep: '#4c433a',
      bstreep: '#837565',
      bn: 110
    }),
    j: grauw({
      dons: 1.12,
      kop: '#94866f',
      rug: '#8d7f69',
      keel: '#efe5d0',
      borst: '#e9dcc2',
      flank: '#e4d6ba',
      buik: '#f6f0e2',
      dek: '#897b66',
      rand: '#d8c6a2',
      kstreep: '#5c4f40',
      bstreep: '#85745c',
      bn: 60,
      mondhoek: '#efcb72',
      spik: spik20('#efe0bf', '#5a4c3c')
    })
  });
}
