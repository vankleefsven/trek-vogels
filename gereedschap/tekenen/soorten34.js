// Vierendertigste groep, zomergasten: bijeneter, hop, draaihals, zomertortel en grauwe klauwier.
// Achtergrond: warme heuvel met bloeiend gras en een heg in de verte.
function zomerheuvel(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.62;
  zaad = 3411;
  const g = c.createLinearGradient(0, 0, 0, h + 10);
  [
    [0, '#a8cbd6'],
    [0.55, '#dbe6dc'],
    [1, '#f6ecd0']
  ].forEach(([p, q]) => g.addColorStop(p, q));
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  for (let i = 0; i < 34; i++) {
    const t = R();
    c.filter = `blur(${(16 - t * 7) * s}px)`;
    c.fillStyle = css(hex('#fdfaf0'), rr(0.2, 0.55));
    c.beginPath();
    c.ellipse(rr(-60, 860) * s, h * (0.12 + t * 0.6), rr(50, 170) * (1.1 - t * 0.4) * s, rr(8, 22) * (1.1 - t * 0.5) * s, 0, 0, 7);
    c.fill();
  }
  // heuvels en heg
  const heuvel = (y, d, f, kl, bl) => {
    c.filter = `blur(${bl * s}px)`;
    c.fillStyle = kl;
    c.beginPath();
    c.moveTo(-40 * s, H2 + 40);
    for (let x = -40; x <= 840; x += 20) c.lineTo(x * s, (y + Math.sin(x * f + y) * d) * (H2 / 760));
    c.lineTo(840 * s, H2 + 40);
    c.fill();
  };
  heuvel(446, 14, 0.008, '#a9ba95', 8);
  c.filter = `blur(${8 * s}px)`;
  for (let i = 0; i < 150; i++) {
    const x = rr(-30, 830);
    c.fillStyle = css(hex(['#7f9763', '#6d8757', '#94a873', '#5f7a50'][(R() * 4) | 0]), rr(0.35, 0.7));
    c.beginPath();
    c.ellipse(x * s, (478 - Math.abs(Math.sin(x * 0.013)) * 26 + rr(-14, 12)) * (H2 / 760), rr(16, 34) * s, rr(12, 24) * s, 0, 0, 7);
    c.fill();
  }
  heuvel(500, 10, 0.006, '#c9c27c', 6);
  // bloeiend gras: klaprozen, margrieten en korenbloemen, ver uit focus
  for (let i = 0; i < 620; i++) {
    const t = R() ** 0.8,
      y = (506 + t * 250) * (H2 / 760);
    c.filter = i % 40 ? c.filter : `blur(${(3 + (i / 620) * 5) * s}px)`;
    c.fillStyle = css(hex(['#b5b566', '#d8cd86', '#9fa856', '#c7bd70', '#8f9c50'][(R() * 5) | 0]), rr(0.22, 0.5));
    c.beginPath();
    c.ellipse(rr(-30, 830) * s, y, rr(5, 16) * (0.5 + t) * s, rr(12, 34) * (0.5 + t) * s, rr(-0.24, 0.24), 0, 7);
    c.fill();
  }
  c.filter = `blur(${5 * s}px)`;
  for (let i = 0; i < 120; i++) {
    const t = R();
    c.fillStyle = css(hex(['#d8523a', '#e46a4a', '#fbf6e6', '#7d8fc4', '#f0c64a'][(R() * 5) | 0]), rr(0.5, 0.85));
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, (520 + t * 220) * (H2 / 760), (4 + t * 10) * s, (3.4 + t * 8) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { pig } = HULP5,
    SP = SOORT.spreeuw,
    TT = SOORT.turksetortel;
  const veeg = (c, P, w, n, kl, a, l = 10, d = 0.9) => {
    const u = lijn(P, 0, 30);
    for (let i = 0; i < n; i++) {
      const j = (R() * (u.length - 2)) | 0;
      pluk(
        c,
        u[j][0] + rr(-w, w),
        u[j][1] + rr(-w, w),
        Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]),
        rr(0.7, 1.3) * l,
        hex(Array.isArray(kl) ? kl[(R() * kl.length) | 0] : kl),
        a,
        d,
        3,
        0.2
      );
    }
  };
  const HOUT = hex('#8a7460'),
    MOS = ['#c2b36a', '#a9ad7c', '#d3c68c'];
  const stok = (c, b = 19) =>
    tak(
      c,
      [
        [-90, 634],
        [140, 614],
        [330, 606],
        [540, 600],
        [860, 566]
      ],
      b,
      b * 0.72,
      HOUT,
      { mos: MOS, grens: 0.5, knoop: [0.24, 0.68] }
    );
  // doorntakje met rozenbottels
  const doorn = c => {
    stok(c, 15);
    buis(
      c,
      [
        [610, 596],
        [690, 520],
        [744, 420]
      ],
      7,
      3,
      HOUT
    );
    buis(
      c,
      [
        [120, 616],
        [60, 560],
        [20, 500]
      ],
      6,
      3,
      HOUT
    );
    for (const [x, y, a] of [
      [424, 604, 1.4],
      [520, 598, -1.4],
      [650, 556, -2.6],
      [700, 506, -0.4],
      [728, 456, -2.7],
      [90, 590, -1.2],
      [48, 545, 2.9],
      [200, 610, 1.7],
      [600, 590, 1.5]
    ])
      buis(
        c,
        [
          [x, y],
          [x + Math.cos(a) * 15, y + Math.sin(a) * 15],
          [x + Math.cos(a) * 27, y + Math.sin(a) * 27 + 2]
        ],
        5,
        0.7,
        hex('#6a4a3a')
      );
    [
      [740, 424, -1, 46],
      [716, 480, -2.6, 44],
      [690, 524, 0.3, 46],
      [26, 510, -2, 44],
      [60, 566, -2.6, 42],
      [752, 420, -0.1, 42]
    ].forEach(([x, y, a, l], i) => loof(c, [x, y], a, l, l * 0.56, hex(['#8fa552', '#7c9447', '#a3b264'][i % 3])));
  };
  const blad = (c, L) => L.forEach(([x, y, a, l], i) => loof(c, [x, y], a, l, l * 0.58, hex(['#9bb04e', '#84993f', '#b3c168'][i % 3])));
  const BASIS = [140, 150, 190];
  Object.assign(SOORT, {
    bijeneter: {
      ...SP,
      decor: zomerheuvel,
      schuif: [44, 0],
      romp: slank(SP.romp, 0.92),
      oog: [184, 146, 9.6],
      boven: [
        [4, 236],
        [36, 204],
        [78, 176],
        [118, 156],
        [142, 149],
        [150, 160],
        [144, 170],
        [92, 184],
        [44, 212]
      ],
      beneden: [
        [8, 238],
        [46, 213],
        [94, 185],
        [144, 169],
        [142, 180],
        [118, 184],
        [80, 200],
        [40, 222]
      ],
      mond: [
        [6, 237],
        [45, 212.4],
        [93, 184.4],
        [152, 167]
      ],
      basis: BASIS,
      vleugel: [
        [232, 270],
        [540, 566]
      ],
      staart: { van: [452, 470], naar: [640, 654], dik: 1 },
      poot: '#7a5f54',
      pootw: 9,
      zit: c => {
        stok(c, 17);
        blad(c, [
          [720, 584, -1.2, 54],
          [752, 580, 1.2, 50],
          [90, 618, -2.2, 52]
        ]);
      },
      kleed: {}
    },
    hop: {
      ...SP,
      decor: zomerheuvel,
      schuif: [44, 26],
      romp: slank(SP.romp, 0.93),
      oog: [182, 148, 9.2],
      boven: [
        [-14, 246],
        [26, 208],
        [74, 177],
        [116, 158],
        [142, 152],
        [150, 162],
        [144, 170],
        [90, 187],
        [36, 217]
      ],
      beneden: [
        [-10, 248],
        [38, 218],
        [92, 188],
        [144, 169],
        [140, 178],
        [116, 184],
        [78, 200],
        [32, 227]
      ],
      mond: [
        [-12, 247],
        [37, 217.4],
        [91, 187.4],
        [152, 168]
      ],
      basis: BASIS,
      vleugel: [
        [226, 268],
        [534, 556]
      ],
      wdik: 1.42,
      poot: '#77706c',
      pootw: 9.6,
      zit: c => {
        stok(c, 21);
        blad(c, [
          [716, 582, 1.3, 54],
          [80, 620, 2.2, 50]
        ]);
      },
      kleed: {}
    },
    draaihals: {
      ...SP,
      decor: zomerheuvel,
      schuif: [20, 0],
      romp: slank(SP.romp, 0.9),
      oog: [184, 146, 9],
      boven: [
        [72, 181],
        [98, 168],
        [122, 156],
        [142, 151],
        [150, 161],
        [144, 171],
        [108, 180]
      ],
      beneden: [
        [77, 183],
        [108, 181],
        [144, 171],
        [142, 181],
        [122, 185],
        [98, 187]
      ],
      mond: [
        [74, 182],
        [108, 180.4],
        [150, 169]
      ],
      basis: BASIS,
      staart: { van: [450, 472], naar: [682, 700], dik: 1.12 },
      poot: '#9a7f66',
      pootw: 9.6,
      zit: c => {
        stok(c, 26);
        blad(c, [
          [722, 580, -1.1, 50],
          [100, 616, 2.1, 52],
          [750, 578, 1, 48]
        ]);
      },
      kleed: {}
    },
    zomertortel: {
      ...TT,
      decor: zomerheuvel,
      poot: '#c45a68',
      zit: c => {
        stok(c, 30);
        blad(c, [
          [730, 580, -1.2, 58],
          [764, 574, 0.8, 52],
          [70, 620, -2.3, 54]
        ]);
      },
      kleed: {}
    },
    grauweklauwier: {
      ...SP,
      decor: zomerheuvel,
      schuif: [16, 0],
      romp: slank(SP.romp, 0.95),
      oog: [186, 147, 10],
      boven: [
        [88, 190],
        [87, 178],
        [96, 166],
        [114, 155],
        [138, 148],
        [149, 158],
        [145, 171],
        [112, 178],
        [99, 180]
      ],
      beneden: [
        [100, 181],
        [112, 179.4],
        [145, 171],
        [143, 183],
        [126, 189],
        [108, 188]
      ],
      mond: [
        [98, 180.4],
        [112, 178.8],
        [152, 169]
      ],
      basis: [140, 148, 190],
      vleugel: [
        [236, 270],
        [512, 530]
      ],
      staart: { van: [454, 474], naar: [676, 690], dik: 1.02 },
      poot: '#4a4346',
      pootw: 10,
      zit: doorn,
      kleed: {}
    }
  });
  /* ---------- bijeneter ---------- */
  const eter = o => ({
    dons: o.dons || 0.92,
    veld: deelveld({ kruin: o.kruin, nek: o.kruin, rug: o.goud, stuit: o.goud, keel: o.keel, borst: o.turk, flank: o.turk, buik: o.turk }),
    vlek: [
      [
        [
          [122, 160],
          [128, 136],
          [140, 118],
          [152, 122],
          [156, 142],
          [146, 156]
        ],
        o.voor,
        5,
        0.95
      ],
      [
        [
          [126, 178],
          [150, 176],
          [184, 176],
          [216, 184],
          [226, 204],
          [212, 224],
          [180, 232],
          [146, 228],
          [126, 212]
        ],
        o.keel,
        4,
        1
      ]
    ],
    na: (c, e) => {
      // zwart masker door het rode oog en een smalle zwarte band onder de keel
      veeg(
        c,
        [
          [140, 166],
          [164, 156],
          [192, 150],
          [222, 158],
          [240, 174]
        ],
        5,
        620,
        '#17161a',
        0.95,
        11,
        1.1
      );

      veeg(
        c,
        [
          [136, 148],
          [158, 134],
          [188, 130],
          [216, 140]
        ],
        2.4,
        200,
        o.licht,
        0.8,
        9
      );
      void e;
    },
    over: c => {
      veeg(
        c,
        [
          [126, 216],
          [152, 230],
          [184, 234],
          [214, 226],
          [232, 202],
          [240, 178]
        ],
        2.6,
        460,
        '#1b1a1e',
        o.band,
        9,
        1
      );
      veeg(
        c,
        [
          [206, 160],
          [224, 163],
          [242, 178]
        ],
        3.6,
        260,
        '#17161a',
        0.95,
        11,
        1.1
      );
      // twee verlengde middelste staartveren
      if (o.punt)
        for (const [x, y] of [
          [628, 640],
          [618, 650]
        ])
          pen(c, [x - 40, y - 46], [x + 52, y + 56], 1, 9, {
            links: hex(o.groen),
            rechts: hex(mixh(o.groen, '#1f3a30', 0.4)),
            rand: hex(mixh(o.groen, '#bfe0c0', 0.3)),
            randr: hex(o.groen),
            randdik: 0.12,
            punt: 0.3,
            spits: 2.4,
            schaduw: 0.2
          });
      // gouden schouderveren over de kastanjebruine rug
      veren(
        c,
        [
          [286, 200],
          [318, 214],
          [372, 276],
          [420, 348],
          [444, 410],
          [420, 404],
          [366, 330],
          [312, 266]
        ],
        o.goud2,
        [0.6, 0.8],
        { lang: 26, aantal: 1300, a: 0.7 }
      );
    },
    onder: o.onder,
    snavel: ['#3a393d', '#131316'],
    borstel: '#1a191d',
    oog: { om: '#17161a', iris: o.iris, ring: '#2e2a2c' },
    wingschaduw: 0.4,
    w: {
      klein: [
        [205, 205, o.groen],
        [250, 185, o.kruin],
        [295, 190, o.kruin]
      ],
      midden: { links: o.kruin, rechts: mixh(o.kruin, '#5a2c18', 0.3), rand: mixh(o.kruin, '#e3a15a', 0.4), randdik: 0.2 },
      groot: { links: o.kruin, rechts: mixh(o.kruin, '#5a2c18', 0.3), rand: '#d08a4c', randdik: 0.2 },
      arm: { links: o.groen, rechts: o.blauw, rand: '#d0a060', randdik: 0.2 },
      tert: { links: o.groen, rechts: o.blauw, rand: mixh(o.groen, '#d8e6b8', 0.4), randr: mixh(o.groen, '#d8e6b8', 0.4), randdik: 0.18 },
      hand: {
        links: o.blauw,
        rechts: mixh(o.blauw, '#14343c', 0.4),
        rand: mixh(o.blauw, '#c2ecec', 0.4),
        randdik: 0.2,
        kleurT: t => (t > 0.86 ? hex('#1d2a30') : null)
      },
      duim: { links: o.blauw, rand: o.groen }
    },
    staart: { kl: o.groen, rand: mixh(o.groen, '#bfe0c0', 0.4), buiten: o.blauw }
  });
  Object.assign(SOORT.bijeneter.kleed, {
    m: eter({
      kruin: '#8f4522',
      goud: '#c98a3e',
      goud2: '#e6b65a',
      keel: '#f4cf3a',
      turk: '#4fa9ae',
      onder: '#63b5b6',
      voor: '#e9f0dc',
      licht: '#bfe3da',
      iris: '#b3271c',
      band: 0.95,
      punt: 1,
      groen: '#4f8f6c',
      blauw: '#3c93a0'
    }),
    j: eter({
      dons: 1.06,
      kruin: '#8c6a3e',
      goud: '#8f9a5a',
      goud2: '#a9ac6a',
      keel: '#eed98a',
      turk: '#86bdb4',
      onder: '#94c4ba',
      voor: '#e6eadb',
      licht: '#cfe0d2',
      iris: '#6b3a26',
      band: 0.6,
      groen: '#6c9a72',
      blauw: '#5a9ca0'
    })
  });
  /* ---------- hop ---------- */
  const kam = (c, o) => {
    // waaier van lange kuifveren met zwarte punten
    const V = [];
    for (let i = 0; i < 11; i++) {
      const t = i / 10,
        a = -2.5 + t * 2.3;
      V.push([146 + t * 92, 128 - Math.sin(t * 2.6) * 22 + t * 18, a, o.l * (0.74 + Math.sin(Math.PI * (0.12 + t * 0.76)) * 0.36)]);
    }
    for (const [x, y, a, l] of V)
      pen(c, [x, y], [x + Math.cos(a) * l, y + Math.sin(a) * l], 0.8, 13, {
        links: hex(o.kl),
        rechts: hex(mixh(o.kl, '#8a4f2c', 0.24)),
        rand: hex(mixh(o.kl, '#f6d9b0', 0.4)),
        randr: hex(o.kl),
        randdik: 0.16,
        punt: 0.55,
        spits: 1.3,
        schaduw: 0.22,
        kleurT: t => (t > 0.79 ? hex('#17161a') : t > 0.7 ? hex(o.wit) : null)
      });
  };
  const hopv = o => ({
    dons: o.dons || 0.92,
    veld: deelveld({ kruin: o.kl, nek: o.kl, rug: o.rug, stuit: '#f1ece0', keel: o.keel, borst: o.borst, flank: o.flank, buik: '#f4ede0' }),
    vlek: [],
    schild: c => kam(c, o),
    na: (c, e) => {
      veeg(
        c,
        [
          [146, 164],
          [164, 156],
          [178, 152]
        ],
        2,
        90,
        '#6b3f26',
        0.5,
        8
      );
      strepen(c, e, { vak: [250, 420, 400, 512], n: 46, kl: '#6b5848', lang: 24, a: 0.4 });
    },
    onder: '#f6f0e4',
    snavel: ['#5a5350', '#2b2726'],
    ondersnavel: ['#a88a78', '#4a413d'],
    borstel: o.keel,
    oog: { om: mixh(o.kl, '#5a3018', 0.4), iris: '#2c1a12', ring: mixh(o.kl, '#f6e2c0', 0.5) },
    wingschaduw: 0.4,
    w: (() => {
      const band = (a, b) => t => (Math.sin(t * a + b) > 0.1 ? hex(o.wit) : null),
        z = { links: '#1c1b1f', rechts: '#17161a', rand: '#35333a', randdik: 0.1 };
      return {
        klein: [
          [205, 205, o.rug],
          [250, 185, o.rug],
          [295, 190, o.rug]
        ],
        midden: { ...z, kleurT: t => (t > 0.62 ? hex(o.wit) : null) },
        groot: { ...z, kleurT: t => (t > 0.66 ? hex(o.wit) : null) },
        arm: { ...z, kleurT: band(17, 1.2) },
        tert: { ...z, rand: o.wit, randr: o.wit, randdik: 0.14, kleurT: t => (Math.sin(t * 15) > 0.62 ? hex(o.wit) : null) },
        hand: { ...z, kleurT: t => (t > 0.62 && t < 0.76 ? hex(o.wit) : null) },
        duim: { links: '#1c1b1f', rand: o.wit }
      };
    })(),
    staart: {
      kl: '#1a191d',
      rand: '#302e34',
      buiten: '#1a191d',
      kleurT: t => (t > 0.42 && t < 0.62 ? hex(o.wit) : null),
      buitenT: t => (t > 0.42 && t < 0.62 ? hex(o.wit) : null)
    }
  });
  Object.assign(SOORT.hop.kleed, {
    m: hopv({ kl: '#dc9a62', rug: '#c79a72', keel: '#e2ab7a', borst: '#e0a878', flank: '#ecd2b4', wit: '#f8f4ea', l: 108 }),
    j: hopv({ dons: 1.08, kl: '#c99a70', rug: '#b0906f', keel: '#d6b18a', borst: '#d3ab84', flank: '#e6d3ba', wit: '#f2ead8', l: 74 })
  });
  /* ---------- draaihals ---------- */
  const draai = o => ({
    dons: o.dons || 0.9,
    veld: deelveld({ kruin: o.grijs, nek: o.grijs, rug: o.grijs, stuit: o.grijs, keel: o.keel, borst: o.borst, flank: o.flank, buik: o.buik }),
    vlek: [],
    na: (c, e) => {
      const B = slank(SP.romp, 0.9);
      // fijne dwarsgolfjes op keel, borst en flank
      bandjes(
        c,
        [
          [124, 186],
          [160, 190],
          [214, 204],
          [236, 250],
          [220, 320],
          [240, 390],
          [290, 440],
          [360, 490],
          [300, 500],
          [230, 462],
          [180, 400],
          [148, 330],
          [132, 250]
        ],
        { kl: o.streep, romp: B, n: 190, stap: 13, br: 17, dik: 2.8, bol: 2, pijl: 1, richting: e.richting, a: 0.7 }
      );
    },
    over: (c, e) => {
      // grijs gespikkelde schors op kop en rug
      for (let i = 0; i < 2600; i++) {
        const x = rr(140, 440),
          y = rr(94, 430);
        if (e.M.in(x, y) < 0.7 || y > 190 + (x - 190) * 1.35 || (x < 210 && y > 168)) continue;
        const [a, b] = e.richting(x, y);
        pluk(c, x, y, Math.atan2(b, a) + (R() < 0.5 ? 1.57 : 0), rr(5, 9), hex(R() < 0.6 ? '#5c5046' : '#e2dccf'), 0.5, 0.8, 3, 0.2);
      }
      // donkere band van de kruin over nek en rug, en een oogstreep
      veeg(
        c,
        [
          [204, 98],
          [240, 116],
          [272, 156],
          [306, 206],
          [352, 262],
          [396, 322]
        ],
        6.4,
        1000,
        ['#3b2d24', '#54402f'],
        0.8,
        14,
        1.1
      );
      veeg(
        c,
        [
          [148, 160],
          [176, 152],
          [212, 160],
          [246, 190],
          [262, 226]
        ],
        4.4,
        520,
        ['#5a3f2a', '#6f4d31'],
        0.8,
        11,
        1
      );
      veeg(
        c,
        [
          [146, 148],
          [170, 136],
          [200, 138],
          [230, 156]
        ],
        2.6,
        200,
        o.keel,
        0.75,
        9
      );
      veeg(
        c,
        [
          [300, 262],
          [360, 340],
          [430, 430]
        ],
        3.4,
        420,
        ['#3b2d24', '#4b392b'],
        0.7,
        15,
        1
      );
    },
    onder: o.buik,
    snavel: ['#8d7a66', '#54473c'],
    borstel: o.keel,
    oog: { om: '#5a4535', iris: '#7a4a2a', ring: '#e6dcc6' },
    wingschaduw: 0.4,
    w: gewoon(o.dek, '#5a4433', o.rand, {
      midden: { kleurT: t => (t > 0.8 ? hex('#e6d6b4') : t > 0.66 ? hex('#2f231b') : null) },
      groot: { kleurT: t => (t > 0.86 ? hex('#e0cda6') : t > 0.72 ? hex('#33261d') : null) },
      hand: { links: '#5a4232', rechts: '#46342a', rand: '#b08a62', randdik: 0.14, kleurT: t => (Math.sin(t * 34) > 0.3 ? hex('#c39a6c') : null) }
    }),
    staart: {
      kl: '#a59c90',
      rand: '#c6bdb0',
      buiten: '#b1a89b',
      kleurT: t => (Math.sin(t * 22) > 0.72 ? hex('#4a3b30') : null),
      buitenT: t => (Math.sin(t * 22) > 0.72 ? hex('#4a3b30') : null)
    }
  });
  Object.assign(SOORT.draaihals.kleed, {
    m: draai({
      grijs: '#a89e92',
      keel: '#e3c793',
      borst: '#e6d3ae',
      flank: '#ece0c6',
      buik: '#f2ebda',
      streep: '#5c4836',
      dek: '#94735a',
      rand: '#c9ad86'
    }),
    j: draai({
      dons: 1.06,
      grijs: '#a3978a',
      keel: '#dfcba6',
      borst: '#e2d3b6',
      flank: '#e8decb',
      buik: '#efe8d9',
      streep: '#7b6856',
      dek: '#8f7560',
      rand: '#cdb694'
    })
  });
  /* ---------- zomertortel ---------- */
  const schub = o => ({ links: o.kern, rechts: o.kern2, rand: o.rand, randr: o.rand, randdik: 0.46 });
  const tortel = o =>
    pig(o.rug, o.kop, o.borst, o.buik, {
      stuit: o.stuit,
      snavel: ['#5a4b4c', '#2e2729'],
      punt: '#2a2426',
      iris: o.iris,
      ring: o.ring,
      om: mixh(o.kop, '#5a4a4a', 0.3),
      onder: '#f4f1ea',
      w: gewoon(o.rand, '#564a44', o.rand, {
        midden: schub(o),
        groot: { ...schub(o), randdik: 0.36 },
        tert: schub(o),
        arm: { links: '#8f949c', rechts: '#767b84', rand: '#a9aeb5', randdik: 0.2 },
        hand: { links: '#54484a', rechts: '#443a3a', rand: '#8f7f72', randdik: 0.14 }
      }),
      staart: {
        kl: '#4b4344',
        rand: '#6b6060',
        buiten: '#4b4344',
        kleurT: t => (t > 0.86 ? hex('#f3efe6') : null),
        buitenT: t => (t > 0.8 ? hex('#f3efe6') : null)
      },
      over: c => {
        if (!o.hals) return;
        // zwart-wit gestreept vlekje op de hals
        const P = [
          [214, 172],
          [240, 164],
          [262, 172],
          [266, 192],
          [246, 204],
          [220, 198]
        ];
        veren(c, P, '#1f1c20', [0.5, 0.86], { lang: 11, aantal: 900, a: 0.92 });
        for (const y of [-11, 0, 11])
          veeg(
            c,
            [
              [216, 184 + y * 0.8],
              [240, 179 + y],
              [262, 183 + y * 0.8]
            ],
            1.3,
            170,
            '#f3f1ec',
            0.95,
            9,
            1
          );
      }
    });
  Object.assign(SOORT.zomertortel.kleed, {
    m: tortel({
      rug: '#9a8a84',
      kop: '#98a3b0',
      borst: '#d3a2a4',
      buik: '#eee6e2',
      stuit: '#8b939d',
      iris: '#e08a2c',
      ring: '#c4566a',
      kern: '#2c2422',
      kern2: '#241d1c',
      rand: '#c97f42',
      hals: 1
    }),
    j: tortel({
      rug: '#9c8b7c',
      kop: '#a79a90',
      borst: '#c4ac9c',
      buik: '#ebe4da',
      stuit: '#94908c',
      iris: '#6b4a34',
      ring: '#b8a59a',
      kern: '#5a4a40',
      kern2: '#4d3f37',
      rand: '#c5a37c',
      hals: 0
    })
  });
  /* ---------- grauwe klauwier ---------- */
  const klauw = o => ({
    dons: o.dons || 0.92,
    veld: deelveld({ kruin: o.kruin, nek: o.kruin, rug: o.rug, stuit: o.stuit, keel: '#f7f3ea', borst: o.borst, flank: o.flank, buik: '#f4eee4' }),
    vlek: [],
    na: (c, e) => {
      if (o.schub)
        bandjes(
          c,
          [
            [140, 226],
            [220, 236],
            [244, 300],
            [268, 370],
            [330, 440],
            [380, 490],
            [310, 500],
            [240, 468],
            [186, 408],
            [152, 330]
          ],
          { kl: o.schub, romp: slank(SP.romp, 0.95), n: 120, stap: 17, br: 17, dik: 3, bol: 6, pijl: 1, richting: e.richting, a: 0.66 }
        );
      veeg(
        c,
        [
          [146, 142],
          [170, 128],
          [200, 130],
          [226, 146]
        ],
        2.2,
        200,
        o.brauw,
        0.75,
        9
      );
      veeg(
        c,
        [
          [142, 162],
          [166, 154],
          [194, 150],
          [222, 158],
          [246, 176]
        ],
        o.mw,
        760,
        o.masker,
        0.95,
        12,
        1.1
      );
    },
    onder: '#f4eee4',
    snavel: o.snavel,
    borstel: o.masker,
    mondhoek: o.mondhoek,
    oog: { om: o.masker, iris: '#3a2418', ring: o.ring },
    wingschaduw: 0.4,
    w: gewoon(
      o.dek,
      '#4a3a32',
      o.rand,
      o.band
        ? {
            midden: { kleurT: t => (t > 0.76 && t < 0.86 ? hex('#4b3626') : null) },
            tert: { kleurT: t => (t > 0.8 && t < 0.88 ? hex('#4b3626') : null) }
          }
        : {}
    ),
    staart: o.staart
  });
  Object.assign(SOORT.grauweklauwier.kleed, {
    m: klauw({
      kruin: '#a3abb5',
      rug: '#a35c36',
      stuit: '#9aa3ad',
      borst: '#f0cfc6',
      flank: '#efc8be',
      brauw: '#eef0ee',
      masker: '#17161a',
      mw: 6.6,
      ring: '#33302f',
      snavel: ['#3a383c', '#141316'],
      dek: '#a85e36',
      rand: '#c98a5e',
      staart: { kl: '#1c1a1d', rand: '#38343a', buiten: '#f3efe6', buitenT: t => (t > 0.68 ? hex('#1c1a1d') : null) }
    }),
    v: klauw({
      kruin: '#9c7c62',
      rug: '#8f6244',
      stuit: '#94735a',
      borst: '#efe4d0',
      flank: '#eadac2',
      brauw: '#e6d8bf',
      masker: '#6f4a32',
      mw: 5,
      ring: '#d9c8ac',
      snavel: ['#6b5f58', '#36302e'],
      dek: '#8e6245',
      rand: '#c39a74',
      schub: '#8a6a50',
      staart: { kl: '#7a4f36', rand: '#a4795a', buiten: '#e2d3ba', buitenT: t => (t > 0.7 ? hex('#7a4f36') : null) }
    })
  });
  Object.assign(HULP6, { klauw34: klauw });
}
