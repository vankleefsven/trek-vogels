// Drieëntwintigste groep, dubbelgangers: glanskop, matkop, holenduif, roek en boompieper.
// Achtergrond: een open berkenbos aan de rand van de hei.
function berken(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.8;
  zaad = 331;
  const g = c.createLinearGradient(0, 0, 0, H2);
  for (const [p, q] of [
    [0, '#dfe7de'],
    [0.45, '#eef0dc'],
    [0.78, '#dcdcb4'],
    [1, '#a9a272']
  ])
    g.addColorStop(p, q);
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.62, H2 * 0.24, 0, B * 0.62, H2 * 0.24, B * 0.66);
  zon.addColorStop(0, 'rgba(255,250,224,.95)');
  zon.addColorStop(1, 'rgba(255,250,224,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, H2);
  // blad in de verte
  c.filter = `blur(${26 * s}px)`;
  for (let i = 0; i < 70; i++) {
    const y = R() ** 1.6 * 0.66;
    c.fillStyle = css(hex(['#c9c982', '#b3bd77', '#dfcf83', '#a4b27a'][(R() * 4) | 0]), rr(0.16, 0.44));
    c.beginPath();
    c.ellipse(rr(-60, 860) * s, y * H2, rr(30, 90) * s, rr(20, 56) * s, 0, 0, 7);
    c.fill();
  }
  // stammen: ver en vaag, daarna dichterbij
  for (const [n, w0, w1, bl, a] of [
    [15, 7, 13, 6, 0.5],
    [6, 18, 30, 5, 0.72]
  ])
    for (let i = 0; i < n; i++) {
      const x = ((i + rr(0.15, 0.85)) / n) * 860 - 30,
        w = rr(w0, w1),
        sch = rr(-16, 16);
      c.filter = `blur(${bl * s}px)`;
      const v = c.createLinearGradient((x - w / 2) * s, 0, (x + w / 2) * s, 0);
      v.addColorStop(0, `rgba(196,192,176,${a})`);
      v.addColorStop(0.4, `rgba(250,248,238,${a})`);
      v.addColorStop(1, `rgba(178,172,154,${a})`);
      c.fillStyle = v;
      c.beginPath();
      c.moveTo((x - w * 0.36 + sch) * s, -10);
      c.lineTo((x + w * 0.36 + sch) * s, -10);
      c.lineTo((x + w * 0.56) * s, h + 26 * s);
      c.lineTo((x - w * 0.56) * s, h + 26 * s);
      c.fill();
      c.filter = `blur(${bl * 0.6 * s}px)`;
      for (let j = 0; j < 16; j++) {
        const y = R() * h;
        c.fillStyle = `rgba(74,66,56,${a * rr(0.25, 0.7)})`;
        c.beginPath();
        c.ellipse((x + sch * (1 - y / h) + rr(-0.3, 0.3) * w) * s, y, rr(0.14, 0.4) * w * s, rr(1.4, 4) * s, rr(-0.2, 0.2), 0, 7);
        c.fill();
      }
    }
  // hei en gras onderaan
  c.filter = `blur(${11 * s}px)`;
  for (let i = 0; i < 90; i++) {
    c.fillStyle = css(hex(['#a98a9c', '#b7a46c', '#97a066', '#c2a0ae', '#8f9558'][(R() * 5) | 0]), rr(0.25, 0.6));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, rr(0.8, 1.04) * H2, rr(24, 70) * s, rr(7, 18) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = `blur(${5 * s}px)`;
  for (let i = 0; i < 26; i++) {
    c.fillStyle = `rgba(255,252,226,${rr(0.14, 0.42)})`;
    c.beginPath();
    c.arc(rr(0, 800) * s, rr(0, 0.7) * H2, rr(3, 12) * s, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { pig, zwart } = HULP5,
    { pieper } = HULP6,
    PM = SOORT.pimpelmees,
    KR = SOORT.zwartekraai,
    GEEL = ['#cdb84f', '#b8b456', '#dcc35c', '#a3ac58'],
    // berkenblaadjes aan een twijgje: [x, y, hoek, lengte]
    blad = (c, L) => L.forEach(([x, y, a, l], i) => loof(c, [x, y], a, l, l * 0.62, hex(GEEL[i % 4]))),
    twijg = (c, P, a = 4.4, b = 2.2) => buis(c, P, a, b, hex('#7a5b48')),
    zijtakken = c => {
      twijg(c, [
        [820, 392],
        [744, 350],
        [690, 268]
      ]);
      twijg(
        c,
        [
          [744, 350],
          [706, 356],
          [668, 392]
        ],
        3,
        1.8
      );
      twijg(c, [
        [-20, 440],
        [34, 400],
        [66, 318]
      ]);
      blad(c, [
        [690, 268, -1.5, 40],
        [712, 300, -0.5, 38],
        [724, 322, -2.4, 36],
        [668, 392, 2.3, 38],
        [708, 356, 1.4, 36],
        [764, 360, 1, 38],
        [66, 318, -1.3, 38],
        [54, 350, -0.2, 36],
        [38, 394, 0.7, 38]
      ]);
    },
    berk = (c, P, a, b) => {
      tak(c, P, a, b, hex('#c9c1b1'), { mos: ['#a9ad8c', '#c3c5a2', '#8b9a52'], grens: 0.86 });
      // donkere streepjes in de bast
      const u = lijn(P, 0, 40);
      for (let i = 0; i < 46; i++) {
        const q = R(),
          j = Math.min(u.length - 2, (q * (u.length - 1)) | 0),
          w = (a + (b - a) * q) * 0.36,
          y = u[j][1] + rr(-w, w);
        c.fillStyle = `rgba(62,52,44,${rr(0.3, 0.75)})`;
        c.beginPath();
        c.ellipse(u[j][0] + rr(-6, 6), y, rr(1.2, 3), rr(4, 10), rr(-0.15, 0.15), 0, 7);
        c.fill();
      }
    },
    MEESZIT = c => {
      zijtakken(c);
      berk(
        c,
        [
          [-20, 632],
          [150, 612],
          [330, 602],
          [540, 598],
          [820, 566]
        ],
        46,
        34
      );
      twijg(
        c,
        [
          [600, 596],
          [664, 646],
          [742, 672]
        ],
        5,
        2.4
      );
      blad(c, [
        [742, 672, 0.4, 40],
        [712, 662, 1.5, 38],
        [674, 650, 2.1, 36],
        [690, 654, -0.5, 36]
      ]);
    },
    DIKZIT = c => {
      zijtakken(c);
      berk(
        c,
        [
          [-20, 632],
          [150, 610],
          [330, 608],
          [540, 598],
          [820, 562]
        ],
        60,
        46
      );
    };
  Object.assign(SOORT, {
    glanskop: { ...PM, decor: berken, poot: '#737f8b', zit: MEESZIT, kleed: {} },
    matkop: {
      ...PM,
      decor: berken,
      romp: PM.romp.map(([x, y]) => [x + (y < 330 && x > 240 ? 7 * klem((330 - y) / 100) : 0), y]),
      poot: '#737f8b',
      zit: MEESZIT,
      kleed: {}
    },
    holenduif: {
      ...SOORT.houtduif,
      decor: berken,
      romp: slank(DUIF, 0.92),
      poot: '#c4606a',
      staart: { van: [456, 462], naar: [660, 652], dik: 1.1 },
      zit: DIKZIT,
      kleed: {}
    },
    roek: {
      ...KR,
      decor: berken,
      // steil voorhoofd en een spitsere snavel dan de zwarte kraai
      romp: KR.romp.map(([x, y]) => (y < 90 && x < 230 ? [x - 6, y - 10] : x < 125 && y < 120 ? [x + 1, y - 6] : [x, y])),
      boven: [
        [30, 184],
        [46, 166],
        [70, 148],
        [98, 131],
        [120, 123],
        [131, 133],
        [127, 148],
        [86, 164],
        [52, 178]
      ],
      beneden: [
        [38, 182],
        [86, 165.4],
        [127, 147],
        [130, 160],
        [106, 170],
        [72, 178]
      ],
      mond: [
        [36, 182],
        [86, 164.6],
        [138, 143]
      ],
      zit: DIKZIT,
      kleed: {}
    },
    boompieper: {
      ...SOORT.graspieper,
      decor: berken,
      staart: { van: [456, 466], naar: [680, 668], dik: 0.92 },
      zit: c => {
        zijtakken(c);
        berk(
          c,
          [
            [-20, 676],
            [160, 656],
            [330, 650],
            [540, 648],
            [820, 622]
          ],
          62,
          50
        );
      },
      kleed: {}
    }
  });
  /* ---------- glanskop en matkop ---------- */
  const KAP = [
      [126, 164],
      [134, 118],
      [164, 82],
      [212, 66],
      [262, 78],
      [298, 110],
      [318, 156],
      [330, 196],
      [308, 204],
      [288, 180],
      [262, 164],
      [232, 158],
      [204, 160],
      [176, 162],
      [150, 170]
    ],
    KAPM = [
      ...KAP.slice(0, 7),
      [338, 200],
      [362, 236],
      [340, 246],
      [314, 214],
      [290, 184],
      [262, 167],
      [232, 160],
      [204, 162],
      [176, 163],
      [150, 170]
    ],
    WANG = [
      [146, 178],
      [176, 164],
      [206, 162],
      [234, 160],
      [264, 168],
      [290, 188],
      [306, 222],
      [288, 250],
      [246, 262],
      [204, 256],
      [178, 230],
      [156, 206]
    ],
    OOR = [
      [252, 178],
      [278, 188],
      [304, 220],
      [290, 250],
      [256, 262],
      [246, 230]
    ],
    BEFG = [
      [126, 176],
      [152, 180],
      [166, 194],
      [164, 212],
      [146, 224],
      [124, 214]
    ],
    BEFM = [
      [126, 176],
      [152, 180],
      [176, 198],
      [184, 226],
      [166, 250],
      [140, 250],
      [122, 224]
    ];
  const mees = o => ({
    dons: o.dons || 1,
    veld: deelveld({ kruin: o.zwart, nek: o.rug, rug: o.rug, stuit: o.stuit, keel: o.wit, borst: o.borst, flank: o.flank, buik: o.buik }),
    vlek: [
      [WANG, o.wit, 6],
      ...(o.oor ? [[OOR, o.oor, 12, 0.6]] : []),
      [o.bef, o.zwart, 4, o.befa ?? 1],
      [o.kap, (x, y) => mix(hex(o.zwart), hex(o.glans), klem(0.5 + Math.sin(x * 0.05 + y * 0.03) * 0.5) * klem((150 - y) / 60)), 4]
    ],
    onder: o.buik,
    snavel: ['#3a3a3d', '#161618'],
    borstel: o.zwart,
    mondhoek: o.mondhoek,
    oog: { om: o.zwart, iris: '#33211a', ring: '#4a4542' },
    wingschaduw: 0.4,
    w: gewoon(o.rug, '#5a5148', o.rand, {
      midden: { links: o.rug, rechts: mixh(o.rug, '#5a5148', 0.2), rand: mixh(o.rug, o.rand, 0.4), randdik: 0.16 },
      groot: { links: mixh(o.rug, '#5a5148', 0.2), rechts: mixh(o.rug, '#5a5148', 0.36), rand: o.rand, randdik: 0.18 },
      arm: { rand: o.paneel || o.rand, randdik: o.paneel ? 0.56 : 0.26 },
      tert: { rand: o.paneel || o.rand, randr: o.paneel || o.rand, randdik: o.paneel ? 0.46 : 0.2 }
    }),
    staart: { kl: '#6a6056', rand: o.rand }
  });
  Object.assign(SOORT.glanskop.kleed, {
    m: mees({
      zwart: '#121216',
      glans: '#46587c',
      kap: KAP,
      bef: BEFG,
      wit: '#f6f3ec',
      oor: '#d9cdbb',
      rug: '#927d65',
      stuit: '#a08c72',
      borst: '#e9e2d5',
      flank: '#e2d7c5',
      buik: '#ede7dc',
      rand: '#ab977c'
    }),
    j: mees({
      dons: 1.12,
      zwart: '#38352f',
      glans: '#4d4a43',
      kap: KAP,
      bef: BEFG,
      befa: 0.8,
      wit: '#f2ede0',
      oor: '#dcd3c0',
      rug: '#93866f',
      stuit: '#a0937c',
      borst: '#ece6d8',
      flank: '#e3d9c6',
      buik: '#efeadf',
      rand: '#b0a189',
      mondhoek: '#efcf6a'
    })
  });
  Object.assign(SOORT.matkop.kleed, {
    m: mees({
      zwart: '#26231f',
      glans: '#332f2a',
      kap: KAPM,
      bef: BEFM,
      wit: '#faf8f3',
      rug: '#8c7a64',
      stuit: '#9d8a71',
      borst: '#eadfcd',
      flank: '#e2cfae',
      buik: '#ebdfca',
      rand: '#a6937a',
      paneel: '#d6c6aa'
    }),
    j: mees({
      dons: 1.12,
      zwart: '#3f3a34',
      glans: '#4b463f',
      kap: KAPM,
      bef: BEFM,
      befa: 0.8,
      wit: '#f6f2e8',
      rug: '#91816b',
      stuit: '#a08f77',
      borst: '#ece3d2',
      flank: '#e0cba9',
      buik: '#eee5d4',
      rand: '#ad9b83',
      paneel: '#dccfb6',
      mondhoek: '#efcf6a'
    })
  });
  /* ---------- holenduif ---------- */
  const bandje = t => (t > 0.5 && t < 0.74 ? hex('#26282d') : null),
    holen = o => {
      const g = w => ({ links: w, rechts: mixh(w, '#6b727c', 0.2), rand: mixh(w, '#c3c8ce', 0.4), randdik: 0.14 });
      return pig(o.rug, o.kop, o.borst, o.buik, {
        glans: o.glans,
        stuit: '#a2abb6',
        snavel: o.snavel,
        punt: o.punt,
        iris: '#2a1c18',
        ring: '#8a939c',
        om: '#6b7480',
        w: gewoon(o.dek, '#33353b', '#aeb4bc', {
          midden: g(o.dek),
          groot: { ...g(o.dek), kleurT: (t, s) => bandje(t) },
          tert: {
            links: o.dek,
            rechts: mixh(o.dek, '#6b727c', 0.3),
            rand: '#b4bac2',
            randr: '#b4bac2',
            randdik: 0.12,
            kleurT: t => (t > 0.56 && t < 0.72 ? hex('#26282d') : null)
          },
          arm: { links: '#9098a2', rechts: '#6f7680', rand: '#33353b', randdik: 0.16, kleurT: t => (t > 0.84 ? hex('#26282d') : null) }
        }),
        staart: { kl: '#828a95', rand: '#9aa1ab', kleurT: t => (t > 0.76 ? hex('#26282d') : null) }
      });
    };
  Object.assign(SOORT.holenduif.kleed, {
    m: holen({
      rug: '#868f9b',
      kop: '#7d8896',
      borst: '#a9909a',
      buik: '#a9b0ba',
      dek: '#929ba7',
      glans: ['#3f9a78', '#7d6f9c'],
      snavel: ['#e8cf8a', '#c9707a'],
      punt: '#ecd79c'
    }),
    j: holen({ rug: '#8b8f96', kop: '#878c94', borst: '#a59a98', buik: '#adb1b7', dek: '#969ba3', snavel: ['#a89c90', '#837871'], punt: '#a39789' })
  });
  /* ---------- roek ---------- */
  const KAAL = [
      [118, 170],
      [112, 140],
      [122, 112],
      [140, 104],
      [152, 118],
      [156, 140],
      [152, 162],
      [146, 184],
      [130, 188]
    ],
    broek = (c, kl, gl) => {
      // losse veren rond de poten: de 'broek'
      for (const [x, y, n] of [
        [330, 494, 90],
        [280, 480, 90]
      ])
        for (let i = 0; i < n; i++) {
          const q = R();
          pluk(c, x + rr(-26, 24) * (1 - q * 0.5), y + q * 34, 1.65 + rr(-0.25, 0.25), rr(20, 34), hex(R() < 0.24 ? gl : kl), 0.85, 1, 4, 0.2);
        }
    };
  Object.assign(SOORT.roek.kleed, {
    m: zwart('#1b1a1f', {
      glans: '#5d5687',
      glans2: '#46557c',
      g: 0.17,
      iris: '#3a2820',
      ring: '#36373d',
      vr: '#3d4160',
      borstel: '#c9c3b8',
      snavel: ['#77736f', '#3a393c'],
      vlek: [[KAAL, '#d6d0c5', 5, 1]],
      over: c => broek(c, '#1b1a1f', '#3d4160')
    }),
    j: zwart('#26231f', {
      glans: '#57534a',
      g: 0.12,
      dons: 1.1,
      iris: '#5a4a40',
      ring: '#4b463f',
      vr: '#484239',
      snavel: ['#4d4a47', '#262423'],
      mondhoek: '#d99a8c',
      over: c => broek(c, '#26231f', '#484239')
    })
  });
  /* ---------- boompieper ---------- */
  // stevige strepen op de borst, heel dunne op de flank
  const gestreept = (o, poot) => {
    const k = pieper(o),
      na = k.na;
    return {
      ...k,
      poot,
      na: (c, e) => {
        na(c, e);
        strepen(c, e, {
          vak: [138, 222, 262, 400],
          n: 84,
          kl: o.streep,
          lang: 24,
          a: 0.72,
          dik: 4,
          waar: (x, y) => y > 226 + Math.max(0, x - 170) * 0.8
        });
        // lichte wenkbrauw en een licht vlekje achter de wang
        for (let i = 0; i < 150; i++) {
          const q = R();
          pluk(c, 172 + q * 84, 124 - Math.sin(q * 3) * 5 + q * 12 + rr(-3, 3), 0.2, rr(8, 13), hex('#f0e2bd'), 0.75 * (1 - q * 0.5), 0.8, 3, 0.2);
        }
        for (let i = 0; i < 40; i++) pluk(c, 256 + rr(-6, 6), 172 + rr(-7, 7), 0.8, rr(6, 9), hex('#f0e2bd'), 0.6, 0.8, 3, 0.2);
      }
    };
  };
  Object.assign(SOORT.boompieper.kleed, {
    m: gestreept(
      {
        kruin: '#94805a',
        rug: '#93815a',
        keel: '#f7efdb',
        wang: '#a8946a',
        borst: '#ecd29a',
        flank: '#ece0c0',
        buik: '#faf7ec',
        streep: '#33281c',
        fn: 60,
        fd: 1,
        dek: '#8d7a53',
        rand: '#e6d3a4'
      },
      '#dba392'
    ),
    j: gestreept(
      {
        dons: 1.12,
        kruin: '#a08c62',
        rug: '#a08c64',
        keel: '#f8f1df',
        wang: '#b7a47a',
        borst: '#f0deb2',
        flank: '#efe4c6',
        buik: '#faf6ea',
        streep: '#4e4130',
        fn: 60,
        fd: 1,
        dek: '#95835d',
        rand: '#eedcb0',
        schub: 1,
        mondhoek: '#efcb72'
      },
      '#dcae9c'
    )
  });
  Object.assign(HULP6, { holen23: holen });
}
