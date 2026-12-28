// Veertiende groep, op de vijver: knobbelzwaan, grauwe gans, nijlgans, kuifeend en aalscholver.
// Geen nieuwe achtergrond: allemaal op `water`.
{
  const { lijf, golfjes, spiegelw, FLANK, kuiken, KLEINBEK, gevlekt, eend } = HULP6;
  const WE = SOORT.wildeeend,
    tint = (kl, a, b) => {
      const q = rr(a, b);
      return hex(kl).map(v => Math.min(252, v * q));
    };
  // veren van een groot lijf: elke veer met een lichte rand, in nette rijen
  const pannen = (c, e, P, o) => schub(c, P, { maat: o.maat || 26, donker: o.donker, licht: o.licht, hart: 1, richting: e.richting });
  // rijen veren: alleen de lichte zoom van elke veer
  const randen = (c, e, P, kl, m) => {
    const inn = stuk(P),
      X = P.map(p => p[0]),
      Y = P.map(p => p[1]);
    let rij = 0;
    for (let y = Math.min(...Y); y < Math.max(...Y); y += m * 0.62, rij++)
      for (let x = Math.min(...X) + (rij % 2) * m * 0.5; x < Math.max(...X); x += m) {
        if (!inn(x, y) || e.M.in(x, y) < 0.9) continue;
        const [a, b] = e.richting(x, y),
          h = Math.atan2(b, a);
        for (let i = 0; i < 26; i++) {
          const v = rr(-1, 1),
            q = m * 0.46,
            px = x + Math.cos(h) * q * (1 - v * v * 0.8) - Math.sin(h) * v * q * 0.96,
            py = y + Math.sin(h) * q * (1 - v * v * 0.8) + Math.cos(h) * v * q * 0.96;
          pluk(c, px, py, h + v * 0.5, rr(5, 9), tint(kl, 0.92, 1.04), 0.5, 0.5, 3, 0.2);
        }
      }
  };
  const RUG = [
    [320, 392],
    [420, 384],
    [540, 396],
    [640, 422],
    [700, 450],
    [660, 500],
    [560, 520],
    [440, 512],
    [330, 480],
    [300, 430]
  ];
  const ZIJ = [
    [214, 470],
    [300, 446],
    [420, 474],
    [540, 498],
    [620, 508],
    [580, 556],
    [470, 596],
    [330, 598],
    [240, 576]
  ];
  const GANSHALS = [
      [176, 160],
      [174, 132],
      [190, 106],
      [222, 94],
      [256, 102],
      [278, 128],
      [284, 164],
      [280, 210],
      [281, 260],
      [292, 310],
      [318, 346],
      [372, 366],
      [450, 374],
      [540, 386],
      [620, 408],
      [690, 434],
      [720, 452],
      [700, 486],
      [650, 528],
      [570, 572],
      [460, 602],
      [330, 604],
      [232, 586],
      [176, 544],
      [152, 486],
      [156, 428],
      [176, 370],
      [196, 312],
      [206, 260],
      [206, 214],
      [198, 186],
      [184, 174]
    ],
    dunner = (P, f, m = 244) =>
      P.map(([x, y]) => (y < 320 && y > 180 ? [m + (x - m) * (1 - (1 - f) * wis(180, 220, y) * (1 - wis(270, 320, y))), y] : [x, y]));
  const GANS = {
    ...WE,
    romp: GANSHALS,
    oog: [222, 134, 9.4],
    boven: [
      [88, 198],
      [92, 180],
      [116, 160],
      [146, 139],
      [172, 119],
      [184, 121],
      [191, 146],
      [182, 170],
      [146, 187],
      [112, 203],
      [95, 208]
    ],
    beneden: [
      [108, 205],
      [146, 189],
      [182, 172],
      [178, 185],
      [148, 199],
      [118, 210]
    ],
    mond: [
      [96, 206],
      [146, 188],
      [194, 166]
    ],
    basis: [180, 120, 184],
    vleugel: [
      [312, 404],
      [690, 452]
    ],
    wdik: 1.5,
    staart: { van: [650, 452], naar: [786, 446], dik: 1.4 },
    richt: zwemricht(224, 140, 244, 270)
  };
  // de veld-punten van een eend, met de kop omhoog
  const hoog = (o, kx = 222, ky = 130) =>
    lijf(o).map(([x, y, k, r], i) =>
      i < 3 ? [[kx - 20, ky - 20][0], [ky - 24, ky, ky + 40][i], k, r] : i === 3 ? [244, 250, k, 1.3] : [x, y, k, r]
    );

  /* ---------- knobbelzwaan ---------- */
  const ZWAAN = {
    ...WE,
    romp: [
      [212, 152],
      [212, 126],
      [230, 104],
      [262, 95],
      [295, 105],
      [316, 132],
      [328, 172],
      [330, 216],
      [320, 262],
      [304, 306],
      [304, 340],
      [334, 360],
      [410, 350],
      [490, 342],
      [580, 356],
      [658, 386],
      [722, 418],
      [758, 440],
      [738, 480],
      [690, 524],
      [610, 568],
      [500, 602],
      [370, 606],
      [270, 588],
      [210, 542],
      [184, 482],
      [182, 422],
      [200, 366],
      [234, 312],
      [264, 262],
      [277, 218],
      [268, 184],
      [240, 174],
      [222, 168]
    ],
    oog: [240, 134, 8.4],
    boven: [
      [120, 206],
      [124, 190],
      [148, 170],
      [178, 146],
      [204, 122],
      [220, 122],
      [226, 146],
      [214, 164],
      [178, 186],
      [146, 208],
      [128, 215]
    ],
    beneden: [
      [142, 211],
      [178, 189],
      [214, 166],
      [212, 178],
      [180, 200],
      [152, 217]
    ],
    mond: [
      [130, 214],
      [178, 188],
      [222, 160]
    ],
    basis: [214, 122, 180],
    vleugel: [
      [330, 398],
      [726, 440]
    ],
    wdik: 1.75,
    staart: { van: [690, 462], naar: [792, 456], dik: 1.4 },
    richt: zwemricht(250, 140, 286, 260)
  };
  // zwarte huid tussen oog en snavel, met de knobbel
  const knobbel =
    (g, kl = '#201d1d') =>
    c => {
      const k = hex(kl);
      c.save();
      c.fillStyle = css(k);
      pad(
        c,
        lijn(
          [
            [236, 128],
            [222, 122],
            [206, 120],
            [196, 131],
            [205, 142],
            [214, 158],
            [216, 170],
            [224, 160],
            [229, 144]
          ],
          1
        )
      );
      c.fill();
      if (g) {
        const [x, y, r] = [207, 118, g],
          s = c.createRadialGradient(x - r * 0.35, y - r * 0.5, 0, x, y, r * 1.15);
        s.addColorStop(0, '#6d6868');
        s.addColorStop(0.35, '#37322f');
        s.addColorStop(1, '#151313');
        c.shadowColor = 'rgba(0,0,0,.4)';
        c.shadowBlur = 5 * K;
        c.fillStyle = s;
        c.beginPath();
        c.ellipse(x, y, r, r * 0.86, -0.7, 0, 7);
        c.fill();
      }
      c.restore();
      c.fillStyle = 'rgba(25,20,20,.9)';
      c.beginPath();
      c.ellipse(166, 170, 7, 3.4, -0.66, 0, 7);
      c.fill();
    };
  const zwaan = o => ({
    dons: 1,
    veld: hoog({ kop: o.kop, borst: o.wit, rug: o.wit, flank: o.wit, hals: o.hals }, 256, 130),
    na: (c, e) => {
      pannen(c, e, RUG, { maat: 30, donker: o.naad, licht: o.licht });
      golfjes(c, FLANK, o.naad, 260, 0.24);
    },
    onder: o.wit,
    snavel: o.snavel,
    punt: o.punt || '#5a3524',
    borstel: o.kop,
    oog: { om: '#1d1a1a', iris: '#2c1a14', ring: '#1d1a1a' },
    schild: knobbel(o.knobbel, o.huid),
    wingschaduw: 0.3,
    w: gewoon(o.wit, o.wit, o.licht, {
      klein: { links: o.wit, rechts: o.naad, rand: o.licht, randdik: 0.2 },
      midden: { links: o.wit, rechts: o.naad, rand: o.licht, randdik: 0.24 },
      groot: { links: o.wit, rechts: o.naad, rand: o.licht, randdik: 0.22 },
      tert: { links: o.wit, rechts: o.naad, rand: o.licht, randr: o.licht, randdik: 0.2 },
      arm: { links: o.wit, rechts: o.naad, rand: o.licht, randdik: 0.2 },
      hand: { links: o.wit, rechts: o.naad, rand: o.licht, randdik: 0.2 }
    }),
    staart: { kl: o.wit, rand: o.licht, buiten: o.wit }
  });

  /* ---------- grauwe gans en nijlgans ---------- */
  const halsgroef = (c, e, kl, a = 0.4) => {
    // schuine groeven in de hals
    for (let i = 0; i < 420; i++) {
      const t = R(),
        x = 206 + t * 78,
        y = 196 + R() * 160,
        r = Math.sin(x * 0.42 + y * 0.12);
      if (r > 0.35 && e.M.in(x, y) > 0.9) pluk(c, x, y, 1.25 + rr(-0.12, 0.12), rr(12, 20), hex(kl), a, 0.5, 3, 0.14);
    }
  };
  const nagelpunt = (kl, x, y) => c => {
    c.fillStyle = css(hex(kl));
    c.beginPath();
    c.ellipse(x, y, 10, 8, -0.7, 0, 7);
    c.fill();
  };

  /* ---------- kuifeend ---------- */
  const kuif = (c, L, kl, licht) => {
    for (let i = 0; i < L.n; i++) {
      const t = i / (L.n - 1),
        x = 270 + t * 24 + rr(-3, 3),
        y = 176 + t * 26 + rr(-3, 3),
        l = L.l * rr(0.72, 1);
      buis(
        c,
        [
          [x, y],
          [x + l * 0.36, y + l * 0.16 + t * 6],
          [x + l * 0.52, y + l * 0.56],
          [x + l * 0.5 + rr(-6, 6), y + l]
        ],
        6.4,
        0.6,
        mix(hex(kl), hex(licht), R() * 0.6)
      );
    }
  };
  const VOET = (c, x, y, kl, s = 1) => {
    // korte poot met zwemvlies over de rand van de paal
    const k = hex(kl);
    buis(
      c,
      [
        [x + 6, y - 74],
        [x + 2, y - 30],
        [x, y - 4]
      ],
      17 * s,
      12 * s,
      k
    );
    c.save();
    c.shadowColor = 'rgba(20,14,8,.45)';
    c.shadowBlur = 5 * K;
    c.shadowOffsetY = 3 * K;
    c.fillStyle = css(k.map(v => v * 1.08));
    c.beginPath();
    c.moveTo(x + 10, y - 10);
    c.quadraticCurveTo(x - 30, y - 4, x - 52 * s, y + 12);
    c.quadraticCurveTo(x - 34 * s, y + 12, x - 26 * s, y + 24);
    c.quadraticCurveTo(x - 12 * s, y + 16, x + 2 * s, y + 28);
    c.quadraticCurveTo(x + 8, y + 14, x + 20 * s, y + 18);
    c.quadraticCurveTo(x + 20, y, x + 10, y - 10);
    c.fill();
    c.restore();
    for (const [dx, dy] of [
      [-52, 12],
      [-26, 24],
      [2, 28],
      [20, 18]
    ]) {
      buis(
        c,
        [
          [x + 4, y - 6],
          [x + dx * 0.5 * s, y + dy * 0.36],
          [x + dx * s, y + dy]
        ],
        7 * s,
        4.4 * s,
        k.map(v => Math.min(255, v * 1.5 + 14))
      );
      buis(
        c,
        [
          [x + dx * s, y + dy],
          [x + dx * s - 5, y + dy + 5],
          [x + dx * s - 5, y + dy + 12]
        ],
        4,
        0.8,
        [22, 20, 20]
      );
    }
  };
  const SCHOLVER = {
    decor: water,
    broek: 0,
    knip: 0.5,
    romp: [
      [194, 120],
      [197, 94],
      [220, 74],
      [254, 68],
      [286, 80],
      [303, 108],
      [307, 150],
      [308, 200],
      [322, 240],
      [362, 276],
      [412, 332],
      [454, 404],
      [478, 474],
      [482, 528],
      [462, 566],
      [418, 582],
      [360, 576],
      [300, 546],
      [250, 496],
      [214, 434],
      [201, 372],
      [210, 312],
      [230, 260],
      [240, 212],
      [234, 172],
      [214, 146]
    ],
    oog: [230, 106, 9.4],
    boven: [
      [58, 124],
      [60, 108],
      [84, 100],
      [136, 98],
      [184, 91],
      [198, 94],
      [203, 114],
      [194, 124],
      [138, 119],
      [96, 119],
      [76, 122],
      [68, 138],
      [60, 132]
    ],
    beneden: [
      [82, 124],
      [138, 122],
      [194, 126],
      [190, 140],
      [140, 133],
      [96, 130]
    ],
    mond: [
      [74, 121],
      [138, 120.5],
      [216, 126]
    ],
    basis: [196, 92, 142],
    vleugel: [
      [340, 282],
      [548, 640]
    ],
    wdik: 1.3,
    staart: { van: [456, 520], naar: [560, 716], dik: 1.24 },
    richt: [
      [210, 80, [0.7, -0.5]],
      [254, 76, [1, 0.1]],
      [294, 110, [0.4, 0.9]],
      [230, 140, [0.7, 0.7]],
      [276, 200, [0.05, 1]],
      [250, 300, [-0.1, 1]],
      [320, 280, [0.4, 0.92]],
      [220, 400, [0.12, 0.99]],
      [300, 420, [0.3, 0.95]],
      [380, 380, [0.5, 0.86]],
      [280, 500, [0.6, 0.8]],
      [380, 540, [0.7, 0.7]],
      [450, 480, [0.5, 0.86]]
    ],
    zit: c => {
      rietkant(
        c,
        [
          [706, 190, 10, 14],
          [748, 110, 11, 22],
          [60, 220, 10, -10]
        ],
        600
      );
      rimpels(c, 600, 740, 40);
      paal(c, 344, 612, 214, { kl: '#85796a' });
    },
    voor: c => {
      plomp(c, 96, 716, 58, 0.3, '#7f9a4e');
      plomp(c, 716, 716, 66, 2.8, '#6f8d47');
    },
    voet: (c, kl) => {
      VOET(c, 396, 610, '#2b2a2b', 0.94);
      VOET(c, 318, 614, '#343233');
    }
  };
  const scholver = o => ({
    dons: 0.8,
    veld: [
      [230, 90, o.kop, 1.3],
      [280, 100, o.kop, 1.3],
      [276, 200, o.kop, 1.3],
      [250, 290, o.borst, 1.4],
      [230, 390, o.borst, 1.4],
      [300, 440, o.buik, 1.5],
      [330, 520, o.buik, 1.5],
      [400, 550, o.buik2 || o.buik, 1.3],
      [360, 320, o.rug, 1.4],
      [430, 430, o.rug, 1.4],
      [466, 510, o.rug, 1.3]
    ],
    na: (c, e) => {
      if (o.glans)
        for (let i = 0; i < 900; i++) {
          const x = rr(196, 480),
            y = rr(190, 580);
          if (e.M.in(x, y) > 0.9 && Math.sin(x * 0.03 - y * 0.02) > 0.1)
            pluk(c, x, y, 1.3 + rr(-0.3, 0.3), rr(8, 15), hex(o.glans), 0.24, 0.5, 4, 0.2);
        }
      if (o.sier)
        for (let i = 0; i < 260; i++) {
          const x = rr(222, 306),
            y = rr(76, 250);
          if (e.M.in(x, y) > 0.7 && !(x < 250 && y < 150))
            pluk(c, x, y, 1.2 + rr(-0.4, 0.4), rr(9, 18), hex('#f2efe6'), 0.62 * (1 - y / 300), 0.5, 2, 0.1);
        }
      // wang en keel
      for (let i = 0; i < 620; i++) {
        const a = rr(-0.35, 1.9),
          r = rr(0, 1) ** 0.6,
          x = 212 + Math.cos(a) * r * 44,
          y = 132 + Math.sin(a) * r * 34;
        if (e.M.in(x, y) > 0.7) pluk(c, x, y, 0.9 + rr(-0.4, 0.4), rr(7, 13), tint(o.wang, 0.93, 1), 0.8, 0.5, 4, 0.2);
      }
      if (o.dij)
        for (let i = 0; i < 1500; i++) {
          const a = rr(0, 6.3),
            r = R() ** 0.6,
            x = 398 + Math.cos(a) * r * 44,
            y = 524 + Math.sin(a) * r * 40;
          if (e.M.in(x, y) > 0.6) pluk(c, x, y, 1.1 + rr(-0.3, 0.3), rr(9, 17), tint('#f6f3ea', 0.95, 1), 0.8, 0.5, 4, 0.2);
        }
    },
    over: c =>
      dekveren(
        c,
        { s: [344, 276], t: [548, 620] },
        { lang: 56, br: 17, rijen: 6, u: [-0.05, 0.46], v: [-42, 42], kl: () => [o.dek, o.zoom, 0.26, null] }
      ),
    snavel: o.snavel || ['#b9b2a2', '#716a5e'],
    punt: '#3b3734',
    borstel: o.huid,
    oog: { om: o.huid, iris: o.iris, ring: '#5b8f86' },
    schild: c => {
      // kale gele huid bij de mondhoek
      for (let i = 0; i < 520; i++) {
        const a = rr(0, 6.3),
          r = R() ** 0.6,
          x = 204 + Math.cos(a) * r * 17,
          y = 130 + Math.sin(a) * r * 13;
        pluk(c, x, y, rr(0, 3), rr(3, 6), tint(o.huid, 0.9, 1.05), 0.75, 0.8, 3, 0.5);
      }
    },
    wingschaduw: 0.44,
    w: gewoon(o.dek, o.slag, o.zoom, {
      midden: { links: o.dek, rechts: o.dek, rand: o.zoom, randdik: 0.26 },
      groot: { links: o.dek, rechts: o.dek, rand: o.zoom, randdik: 0.26 },
      tert: { links: o.dek, rechts: o.dek, rand: o.zoom, randr: o.zoom, randdik: 0.24 }
    }),
    staart: { kl: o.slag, rand: mixh(o.slag, '#6d7074', 0.3), buiten: o.slag }
  });

  const water14 = eend({ bloem: 752 });
  Object.assign(SOORT, {
    knobbelzwaan: { ...ZWAAN, ...water14, kleed: {} },
    grauwegans: { ...GANS, ...eend({ bloem: 58 }), kleed: {} },
    nijlgans: { ...GANS, romp: dunner(GANSHALS, 0.82), ...eend(), kleed: {} },
    kuifeend: { ...WE, ...KLEINBEK(0.8), ...eend({ bloem: 752 }), kleed: {} },
    aalscholver: { ...SCHOLVER, kleed: {} }
  });
  const zwanen = { wit: '#f3f0e8', naad: '#d6d2c8', licht: '#fdfcf8', kop: '#f5ecd2', hals: '#f5efde' };
  Object.assign(SOORT.knobbelzwaan.kleed, {
    m: zwaan({ ...zwanen, snavel: ['#ee8a45', '#c25a22'], knobbel: 19 }),
    v: zwaan({ ...zwanen, snavel: ['#ec9252', '#bf6330'], knobbel: 11 }),
    j: kuiken({
      kl: k => '#cfcbc4',
      streep: '#b9b4ac',
      vlek: '#dedad3',
      snavel: ['#6c6a6c', '#403f42'],
      punt: '#2f2d2f',
      borstel: '#c9c5be',
      ring: '#a5a09a',
      bek: {},
      x: { vlek: [] }
    })
  });
  const gans = o => ({
    dons: 0.92,
    veld: hoog({ kop: o.kop, borst: o.borst, rug: o.rug, flank: o.flank, stuit: o.rug, hals: o.hals }),
    vlek: [
      [
        [
          [600, 520],
          [660, 470],
          [716, 456],
          [700, 490],
          [640, 540],
          [570, 576]
        ],
        '#f4f1e8',
        6,
        1
      ]
    ],
    na: (c, e) => {
      halsgroef(c, e, o.groef, 0.36);
      golfjes(c, FLANK, o.donker, 420, 0.3);
      randen(c, e, ZIJ, o.licht, 34);
      randen(c, e, RUG, o.licht, 30);
      if (o.buik)
        for (let i = 0; i < 34; i++) {
          const x = rr(220, 470),
            y = rr(530, 560);
          for (let j = 0; j < 5; j++) pluk(c, x + rr(-5, 5), y, rr(-0.2, 0.3), rr(10, 18), hex('#453a30'), 0.5, 0.8, 3, 0.2);
        }
    },
    onder: '#f4f1e8',
    snavel: o.snavel,
    punt: o.punt,
    borstel: o.kop,
    oog: { om: o.oogom, iris: '#3a2115', ring: o.ring },
    wingschaduw: 0.36,
    w: gewoon(o.dek, '#4d443b', o.licht, {
      klein: { links: '#a9a9a4', rechts: '#94948f', rand: '#cfcec6', randdik: 0.2 },
      midden: { links: o.dek, rechts: o.dek, rand: o.licht, randdik: 0.22 },
      groot: { links: o.dek, rechts: o.dek, rand: o.licht, randdik: 0.22 },
      tert: { links: o.dek, rechts: o.dek, rand: o.licht, randr: o.licht, randdik: 0.18 }
    }),
    staart: { kl: '#6d6257', rand: '#f3f0e6', buiten: '#f3f0e6' }
  });
  Object.assign(SOORT.grauwegans.kleed, {
    m: gans({
      kop: '#a89882',
      hals: '#a5957f',
      borst: '#b0a28c',
      rug: '#83776a',
      flank: '#8f8374',
      groef: '#6f6150',
      donker: '#5d5146',
      licht: '#d9cdb8',
      dek: '#76695b',
      snavel: ['#ef9a5a', '#cd6e38'],
      punt: '#f2e6d4',
      oogom: '#c98a5c',
      ring: '#d9875a',
      buik: 1
    }),
    j: kuiken({
      kl: k => (parseInt(k.slice(1, 3), 16) > 0x99 ? '#dcc877' : '#8a7d4c'),
      streep: '#7f7446',
      vlek: '#e6d58a',
      snavel: ['#6d6a62', '#434139'],
      punt: '#d6cbb4',
      borstel: '#d8c472',
      ring: '#a8985a',
      bek: {}
    })
  });
  const nijl = o => ({
    dons: 0.88,
    veld: hoog({ kop: o.kop, borst: o.borst, rug: o.rug, flank: o.flank, stuit: '#4a3a30', hals: o.kop }),
    vlek: [
      // bruin masker rond het oog
      ...(o.masker
        ? [
            [
              [
                [186, 132],
                [200, 112],
                [226, 106],
                [252, 118],
                [258, 142],
                [240, 162],
                [212, 162],
                [192, 150]
              ],
              o.masker,
              4,
              0.95
            ],
            [
              [
                [196, 304],
                [240, 312],
                [296, 296],
                [306, 322],
                [250, 340],
                [186, 332]
              ],
              o.masker,
              7,
              0.75
            ],
            [
              [
                [196, 452],
                [226, 436],
                [256, 450],
                [262, 486],
                [236, 508],
                [202, 494]
              ],
              '#6b3f28',
              7,
              0.9
            ]
          ]
        : []),
      [
        [
          [600, 520],
          [660, 470],
          [716, 456],
          [700, 490],
          [640, 540],
          [570, 576]
        ],
        '#d8b483',
        6,
        0.9
      ]
    ],
    na: (c, e) => {
      golfjes(c, FLANK, '#8a7458', 700, 0.4);
      golfjes(c, RUG, '#5f4a38', 420, 0.32);
    },
    onder: '#d8b483',
    snavel: o.snavel,
    punt: o.punt,
    borstel: o.masker || o.kop,
    oog: { om: o.masker || '#6b5948', iris: o.iris, ring: '#6b3f28' },
    wingschaduw: 0.36,
    w: spiegelw('#8b5a38', '#2b2624', '#b98a5c', '#2f7a5c', {
      klein: { links: o.schouder, rechts: '#dcd6ca', rand: '#fbf9f3', randdik: 0.2 },
      midden: { links: o.schouder, rechts: '#dcd6ca', rand: '#fbf9f3', randdik: 0.2, kleurT: t => (t > 0.8 && t < 0.88 ? hex('#2b2624') : null) },
      groot: { links: '#94603b', rechts: '#7c4e2f', rand: '#b98a5c', randdik: 0.14 },
      tert: { links: '#a0643a', rechts: '#86502c', rand: '#c08e5e', randr: '#c08e5e', randdik: 0.12 }
    }),
    staart: { kl: '#2b2624', rand: '#4a3f38', buiten: '#2b2624' }
  });
  Object.assign(SOORT.nijlgans.kleed, {
    m: nijl({
      kop: '#ddcfb8',
      borst: '#cdb692',
      rug: '#9a7c5c',
      flank: '#cbb795',
      masker: '#7a4527',
      snavel: ['#e79a94', '#c06a66'],
      punt: '#5a3a34',
      iris: '#ee9a2e',
      schouder: '#f4f0e6'
    }),
    j: kuiken({
      kl: k => (parseInt(k.slice(1, 3), 16) > 0x99 ? '#f0e8d8' : '#7b5f45'),
      streep: '#65492f',
      vlek: '#f2ebdc',
      snavel: ['#9a7f78', '#6a524d'],
      punt: '#4f3b37',
      borstel: '#e6dac4',
      ring: '#b59a78',
      bek: {}
    })
  });
  const KOPZW = [
    [150, 150],
    [320, 150],
    [322, 322],
    [250, 330],
    [186, 320],
    [150, 290]
  ];
  Object.assign(SOORT.kuifeend.kleed, {
    m: {
      dons: 0.82,
      veld: lijf({ kop: '#23202c', borst: '#1d1c21', rug: '#232227', flank: '#f3f1ea', stuit: '#1b1a1e' }),
      vlek: [
        [
          KOPZW,
          (x, y) =>
            mix(mix(hex('#1c1b24'), hex('#4b3a6d'), klem(0.5 + Math.sin(x * 0.034 + y * 0.022) * 0.55)), hex('#1f4a48'), klem((y - 250) / 80) * 0.4),
          3,
          1
        ],
        [
          [
            [150, 390],
            [240, 380],
            [282, 420],
            [276, 480],
            [240, 560],
            [190, 560],
            [140, 490]
          ],
          '#1c1b20',
          4,
          1
        ],
        [
          [
            [262, 492],
            [300, 462],
            [420, 468],
            [560, 496],
            [606, 516],
            [576, 560],
            [470, 604],
            [320, 604],
            [236, 580]
          ],
          '#f7f5ef',
          5,
          1
        ],
        [
          [
            [606, 440],
            [700, 440],
            [716, 470],
            [660, 530],
            [600, 560],
            [596, 500]
          ],
          '#1b1a1e',
          5,
          1
        ]
      ],
      na: c => golfjes(c, FLANK, '#d2cfc6', 260, 0.4),
      onder: '#1b1a1e',
      snavel: ['#9db4c4', '#6a8296'],
      punt: '#1e2024',
      borstel: '#24212d',
      oog: { om: '#1f1c27', iris: '#f2c52e', ring: '#3d3354' },
      schild: c => kuif(c, { n: 15, l: 108 }, '#1f1c28', '#4d4066'),
      wingschaduw: 0.3,
      w: spiegelw('#26252a', '#232126', '#3d3b43', '#f1efe8', {
        midden: { links: '#2a292f', rechts: '#1f1e23', rand: '#44424b', randdik: 0.12 },
        groot: { links: '#2a292f', rechts: '#1f1e23', rand: '#44424b', randdik: 0.12 }
      }),
      staart: { kl: '#1f1e22', rand: '#3a383f', buiten: '#1f1e22' }
    },
    v: {
      dons: 0.84,
      veld: lijf({ kop: '#54382a', borst: '#6a4832', rug: '#49352a', flank: '#93704f', stuit: '#453127' }),
      na: (c, e) => {
        golfjes(c, FLANK, '#6a4a33', 620, 0.4);
        randen(c, e, ZIJ, '#b8966e', 30);
        // licht vlekje aan de snavelbasis
        for (let i = 0; i < 120; i++) {
          const x = rr(172, 186),
            y = rr(236, 286);
          if (e.M.in(x, y) > 0.7) pluk(c, x, y, 0.8 + rr(-0.3, 0.3), rr(5, 9), hex('#c9b090'), 0.4, 0.5, 4, 0.2);
        }
      },
      onder: '#8d7156',
      snavel: ['#8a9aa6', '#5d6c79'],
      punt: '#1e2024',
      borstel: '#5a3c2c',
      oog: { om: '#3f2a20', iris: '#e2b43a', ring: '#7c5a42' },
      schild: c => kuif(c, { n: 9, l: 48 }, '#46301f', '#6f4e38'),
      wingschaduw: 0.32,
      w: spiegelw('#54402f', '#3a2c23', '#7b6048', '#efece3'),
      staart: { kl: '#46342a', rand: '#6a5140', buiten: '#46342a' }
    },
    j: kuiken({
      kl: k => (parseInt(k.slice(1, 3), 16) > 0x99 ? '#a88a5e' : '#4d3a2b'),
      streep: '#432f22',
      vlek: '#c2a470',
      snavel: ['#5f6469', '#3c4045'],
      punt: '#25272a',
      borstel: '#8a6d4a',
      ring: '#8f744d',
      bek: {}
    })
  });
  const zwart = {
    kop: '#20242a',
    borst: '#1f242b',
    buik: '#1e2329',
    rug: '#2a2a2a',
    dek: '#6b5a40',
    zoom: '#17191c',
    slag: '#24272b',
    glans: '#31506a',
    wang: '#f4f1e8',
    huid: '#e2ab35',
    iris: '#2f9c7c'
  };
  Object.assign(SOORT.aalscholver.kleed, {
    m: scholver({ ...zwart, sier: 1, dij: 1 }),
    w: scholver({ ...zwart, dek: '#625544', wang: '#e9e3d4', glans: '#2a4356' }),
    j: scholver({
      kop: '#5b4a3a',
      borst: '#a89780',
      buik: '#e6ddcb',
      buik2: '#6d5a47',
      rug: '#5d4b3b',
      dek: '#75614b',
      zoom: '#43352a',
      slag: '#3f342b',
      wang: '#d9cdb8',
      huid: '#dcae55',
      iris: '#5f7a72'
    })
  });
  Object.assign(HULP6, { GANS, GANSHALS, dunner, hoog, randen, RUG14: RUG, ZIJ14: ZIJ });
  Object.assign(HULP6, { zwaan14: zwaan });
}
