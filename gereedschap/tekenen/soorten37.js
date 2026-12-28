// Zevenendertigste groep, bijzondere gasten op de plas: kleine zwaan, wilde zwaan, krooneend, zomertaling en geoorde fuut.
// Achtergrond: het water van groep veertien, in ochtendmist.
function ochtendplas(B, H2) {
  const k = water(B, H2),
    c = k.getContext('2d'),
    s = B / 800;
  zaad = 3711;
  const g = c.createLinearGradient(0, 0, 0, H2);
  g.addColorStop(0, 'rgba(250,226,206,.55)');
  g.addColorStop(0.5, 'rgba(252,240,226,.62)');
  g.addColorStop(1, 'rgba(206,220,222,.18)');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.filter = `blur(${22 * s}px)`;
  for (let i = 0; i < 26; i++) {
    c.fillStyle = `rgba(255,250,242,${rr(0.16, 0.42)})`;
    c.beginPath();
    c.ellipse(rr(-80, 880) * s, rr(0.42, 0.68) * H2, rr(90, 240) * s, rr(8, 22) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { lijf, golfjes, spiegelw, FLANK, zwaan14, dod28, rietlijn } = HULP6,
    WZ = SOORT.knobbelzwaan;
  // rechte hals: de bocht eruit; f maakt de hals korter
  const recht = ([x, y]) => (y > 130 && y < 320 ? [x - 13 * Math.sin((3.14159 * (y - 130)) / 190), y] : [x, y]),
    kort =
      f =>
      ([x, y]) => [x, y < 350 ? 350 - (350 - y) * f : y],
    // rechte, schuine snavel zonder knobbel; l = lengte
    zbek = (l, dy) => {
      const g = ([x, y]) => [220 - (220 - x) * l, 146 + (y - 146) * l + dy];
      return {
        boven: [
          [122, 210],
          [122, 196],
          [146, 172],
          [178, 144],
          [204, 118],
          [222, 112],
          [228, 140],
          [214, 164],
          [178, 187],
          [146, 209],
          [130, 217]
        ].map(g),
        beneden: [
          [144, 212],
          [178, 190],
          [214, 167],
          [212, 179],
          [180, 201],
          [154, 218]
        ].map(g),
        mond: [
          [132, 216],
          [178, 189],
          [222, 162]
        ].map(g),
        basis: [214, 116 + dy, 180 + dy]
      };
    };
  const zwaanvorm = (f, l) => {
    const h = p => kort(f)(recht(p)),
      dy = (350 - 140) * (1 - f);
    return {
      ...WZ,
      decor: ochtendplas,
      // achterhoofd vloeiend in de nek
      romp: WZ.romp.map(([x, y]) => (x === 316 ? [320, 140] : x === 328 ? [324, 178] : [x, y])).map(h),
      richt: WZ.richt.map(([x, y, r]) => [...h([x, y]), r]),
      oog: [240, 134 + dy, 8.4],
      ...zbek(l, dy),
      kleed: {}
    };
  };
  Object.assign(SOORT, {
    kleinezwaan: { ...zwaanvorm(0.86, 0.84), schuif: [0, -14] },
    wildezwaan: zwaanvorm(1, 1.06),
    krooneend: { ...SOORT.tafeleend, decor: ochtendplas, kleed: {} },
    zomertaling: { ...SOORT.wintertaling, decor: ochtendplas, kleed: {} },
    geoordefuut: {
      ...SOORT.dodaars,
      decor: ochtendplas,
      romp: SOORT.dodaars.romp.map(([x, y]) => [x, y < 372 ? 372 - (372 - y) * 1.22 : y]),
      richt: SOORT.dodaars.richt.map(([x, y, r]) => [x, y < 372 ? 372 - (372 - y) * 1.22 : y, r]),
      oog: [226, 296, 9.4],
      boven: [
        [104, 316],
        [130, 310],
        [160, 303],
        [184, 298],
        [196, 300],
        [200, 312],
        [188, 320],
        [140, 319]
      ],
      beneden: [
        [108, 317.6],
        [140, 320.4],
        [188, 321],
        [186, 330],
        [160, 330],
        [130, 325]
      ],
      mond: [
        [105, 316.8],
        [140, 319.8],
        [204, 317]
      ],
      basis: [192, 298, 330],
      kleed: {}
    }
  });
  /* ---------- zwanen ---------- */
  // geel op de snavel; P is het vlak, binnen de snavel geknipt
  const geel = (V, P, kl, zacht) => c => {
    for (const Q of [V.boven, V.beneden]) {
      c.save();
      pad(c, lijn(Q, 1, 10));
      c.clip();
      if (zacht) c.filter = 'blur(3px)';
      const g = c.createLinearGradient(170, 0, 226, 60);
      g.addColorStop(0, kl[0]);
      g.addColorStop(1, kl[1]);
      c.fillStyle = g;
      pad(c, lijn(P, 1, 10));
      c.fill();
      c.restore();
    }
    // zwart rond de mondhoek en de dunne lijn naar het oog
    c.filter = 'none';
  };
  const wit = { wit: '#f5f2ea', naad: '#d8d4ca', licht: '#fdfcf8', kop: '#f6f0de', hals: '#f6f2e6' },
    grijs = { wit: '#cdc8c0', naad: '#aea79d', licht: '#e2ded7', kop: '#b9b2a8', hals: '#c0b9af' };
  const zw = (V, o, P, kl, zacht) => {
    const k = zwaan14({ ...o, snavel: ['#2b2829', '#141213'], punt: '#141213', knobbel: 0 });
    k.punt = '#141213';
    k.schild = geel(V, P, kl, zacht);
    return k;
  };
  const KZ = SOORT.kleinezwaan,
    WD = SOORT.wildezwaan,
    KP = [
      [240, 130],
      [212, 134],
      [190, 158],
      [186, 172],
      [198, 184],
      [214, 184],
      [240, 200]
    ],
    WP = [
      [240, 90],
      [206, 104],
      [172, 140],
      [142, 178],
      [140, 190],
      [156, 188],
      [178, 178],
      [206, 168],
      [240, 176]
    ];
  Object.assign(KZ.kleed, {
    m: zw(KZ, wit, KP, ['#f0c33c', '#f4cf52']),
    j: zw(
      KZ,
      grijs,
      KP.map(([x, y]) => [x - (x < 220 ? 22 : 0), y + (x < 220 ? 10 : 0)]),
      ['#d9a99c', '#dcb8aa'],
      1
    )
  });
  Object.assign(WD.kleed, { m: zw(WD, wit, WP, ['#f0bf34', '#f4cc4c']), j: zw(WD, grijs, WP, ['#dcb0a4', '#e2c6b8'], 1) });
  /* ---------- eenden ---------- */
  const KOP = [
      [140, 130],
      [345, 130],
      [345, 322],
      [250, 332],
      [186, 322],
      [150, 290]
    ],
    BORST = [
      [176, 324],
      [250, 334],
      [306, 330],
      [330, 366],
      [318, 420],
      [276, 480],
      [234, 560],
      [180, 560],
      [140, 490],
      [146, 410]
    ],
    BORSTV = [
      [216, 350],
      [290, 344],
      [320, 380],
      [310, 430],
      [270, 480],
      [236, 550],
      [196, 530],
      [172, 480],
      [178, 420]
    ],
    KONT = [
      [590, 474],
      [628, 440],
      [690, 446],
      [712, 460],
      [690, 496],
      [640, 536],
      [592, 548]
    ],
    ZIJ = [
      [240, 462],
      [300, 448],
      [390, 458],
      [480, 478],
      [566, 494],
      [576, 520],
      [520, 534],
      [420, 536],
      [320, 530],
      [250, 508]
    ];
  const zijde = (c, kl, golf, a = 0.42) => {
      veren(c, ZIJ, kl, [0.99, 0.08], { lang: 22, aantal: 2300, a: 0.74 });
      if (golf) golfjes(c, ZIJ, golf, 900, a);
    },
    schouder = (c, L, n = 9, y0 = 398, l = 0) => {
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1),
          [a, b, r] = L[i % L.length];
        pen(c, [326 + t * 100, y0 + t * 20], [472 + t * 118 + l, y0 + 42 + t * 22 + (i % 3) * 7 + l * 0.2], 4, 8.8, {
          links: hex(a),
          rechts: hex(b),
          rand: hex(r),
          randr: hex(r),
          randdik: 0.16,
          punt: 0.28,
          spits: 1.1,
          schaduw: 0.3
        });
      }
    };
  Object.assign(SOORT.krooneend.kleed, {
    m: {
      dons: 1,
      veld: lijf({ kop: '#cf6a28', borst: '#1c1b1d', rug: '#8a6d55', flank: '#efece4', stuit: '#1c1b1e' }),
      vlek: [
        [KOP, (x, y) => mix(hex('#eda04c'), hex('#b5501f'), klem((y - 160) / 130)), 3, 1],
        [BORST, '#1b1a1c', 4, 1],
        [KONT, '#1c1b1e', 5, 1]
      ],
      na: (c, e) => {
        // pluizige kruin
        for (let i = 0; i < 300; i++) {
          const t = R(),
            x = 196 + t * 92,
            y = 172 - Math.sin(t * 3.1) * 14 + rr(-4, 10);
          pluk(c, x, y, -1.2 + t * 1.5 + rr(-0.3, 0.3), rr(10, 20), hex(R() < 0.6 ? '#f2b264' : '#e08f3e'), 0.8, 0.7, 4, 0.2);
        }
      },
      over: c => {
        zijde(c, '#f1eee6');
        schouder(
          c,
          [
            ['#8f7158', '#79604b', '#a98b70'],
            ['#84684f', '#6f5743', '#a08268']
          ],
          9
        );
      },
      onder: '#1c1b1e',
      snavel: ['#e2483a', '#b92d25'],
      punt: '#e9a08e',
      borstel: '#c2602a',
      oog: { om: '#7c3518', iris: '#d23a22', ring: '#e59a5c' },
      wingschaduw: 0.3,
      w: spiegelw('#8a6d55', '#6a5342', '#ab8f76', '#f3f1ea', {}),
      staart: { kl: '#5c4c40', rand: '#8a7766', buiten: '#5c4c40' }
    },
    v: {
      dons: 0.92,
      veld: lijf({ kop: '#d8cfc0', borst: '#a58a6e', rug: '#8f7760', flank: '#b39a7e', stuit: '#d9d0c0' }),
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
            [286, 300],
            [284, 246],
            [250, 226],
            [200, 226],
            [170, 238]
          ],
          '#6e4a34',
          3.4,
          1
        ]
      ],
      na: c => golfjes(c, BORSTV, '#7d644c', 500, 0.4),
      over: c => {
        zijde(c, '#b59c80', '#86705a', 0.4);
        schouder(
          c,
          [
            ['#8d745c', '#765f4b', '#b39a80'],
            ['#836a53', '#6d5744', '#a98f75']
          ],
          9
        );
      },
      onder: '#e4dccd',
      snavel: ['#5a5254', '#393436'],
      punt: '#d98a78',
      borstel: '#6e4a34',
      oog: { om: '#4d3425', iris: '#6b2f1d', ring: '#b39a80' },
      wingschaduw: 0.3,
      w: spiegelw('#8c745d', '#6a5644', '#b1987e', '#efece4', {}),
      staart: { kl: '#77624f', rand: '#a58d74', buiten: '#77624f' }
    }
  });
  Object.assign(SOORT.zomertaling.kleed, {
    m: {
      dons: 0.84,
      veld: lijf({ kop: '#6e3b28', borst: '#8d5f42', rug: '#5b4a3e', flank: '#c9cac8', stuit: '#9a8068' }),
      vlek: [
        [KOP, '#743f2a', 3, 1],
        [
          [
            [150, 220],
            [170, 184],
            [204, 162],
            [250, 158],
            [286, 176],
            [300, 204],
            [262, 192],
            [226, 188],
            [196, 200],
            [168, 226]
          ],
          '#3f231b',
          4,
          0.95
        ],
        [
          [
            [198, 206],
            [222, 192],
            [254, 192],
            [284, 208],
            [304, 240],
            [308, 284],
            [296, 300],
            [290, 262],
            [272, 228],
            [246, 210],
            [222, 208],
            [204, 214]
          ],
          '#f9f6ee',
          2.4,
          1
        ],
        [BORST, '#94644a', 5, 1]
      ],
      na: (c, e) => {
        golfjes(c, BORSTV, '#4a2c1e', 900, 0.7);
        golfjes(c, FLANK, '#77787a', 1500, 0.42);
        strepen7(c, KONT, { n: 90, richting: e.richting, lang: 13, kl: '#5b432f', a: 0.6, br: 1.6 });
      },
      over: c => {
        zijde(c, '#cbccca', '#77787a');
        schouder(
          c,
          [
            ['#2a2624', '#3b3733', '#f3f1ea'],
            ['#8f9ba6', '#6d7780', '#f3f1ea'],
            ['#2a2624', '#4a4642', '#f3f1ea']
          ],
          9,
          404,
          44
        );
      },
      onder: '#d9c7ab',
      snavel: ['#4b4a4e', '#2d2c30'],
      punt: '#1d1c1f',
      borstel: '#5d3222',
      oog: { om: '#3a1f16', iris: '#3a1d12', ring: '#8d5a41' },
      wingschaduw: 0.3,
      w: spiegelw('#8a97a3', '#6d7882', '#b9c3cb', '#3c7f64', {}),
      staart: { kl: '#7a6a5a', rand: '#cdbfa8', buiten: '#8b7a68' }
    },
    v: {
      dons: 0.88,
      veld: lijf({ kop: '#b39a7a', borst: '#a98c6c', rug: '#6f5b49', flank: '#b09473', stuit: '#a58a6c' }),
      vlek: [
        [
          [
            [154, 214],
            [174, 180],
            [208, 160],
            [252, 158],
            [288, 178],
            [302, 206],
            [262, 194],
            [226, 188],
            [196, 200],
            [168, 224]
          ],
          '#5d4636',
          4,
          0.95
        ],
        [
          [
            [172, 258],
            [190, 246],
            [206, 252],
            [204, 268],
            [186, 276]
          ],
          '#f0e6d2',
          4,
          1
        ]
      ],
      na: (c, e) => {
        for (const L of [
          [
            [186, 232],
            [212, 222],
            [246, 222],
            [284, 236]
          ],
          [
            [200, 262],
            [230, 262],
            [262, 264],
            [288, 276]
          ]
        ])
          rietlijn(c, L, 4, 260, '#54402f', 0.8, 10);
        strepen7(c, BORSTV, { n: 200, richting: e.richting, lang: 15, kl: '#5a4534', a: 0.7, br: 3 });
      },
      over: (c, e) => {
        zijde(c, '#b39878');
        strepen7(c, ZIJ, { n: 110, richting: () => [0.98, 0.16], lang: 28, kl: '#5f4a38', a: 0.75, br: 4 });
        schouder(
          c,
          [
            ['#5d4a3a', '#4b3b2e', '#c9ae88'],
            ['#66523f', '#503f31', '#bea27c']
          ],
          9
        );
      },
      onder: '#e0d0b4',
      snavel: ['#626064', '#403f43'],
      punt: '#2a292c',
      borstel: '#a88e6e',
      oog: { om: '#4b392b', iris: '#3a1d12', ring: '#d8c5a4' },
      wingschaduw: 0.3,
      w: spiegelw('#7d7468', '#5f574e', '#b8a78f', '#6b6f5c', {}),
      staart: { kl: '#6f5b49', rand: '#bba486', buiten: '#7d6853' }
    }
  });
  /* ---------- geoorde fuut ---------- */
  const oortjes = c => {
    // waaier van gouden veertjes achter het oog
    for (let i = 0; i < 230; i++) {
      const t = R(),
        h = -0.5 + t * 1.5;
      pluk(
        c,
        238 + rr(-5, 6),
        300 + t * 12 + rr(-5, 5),
        h + rr(-0.12, 0.12),
        rr(30, 62) * (1 - Math.abs(t - 0.5) * 0.4),
        hex(['#f0b63a', '#e2932a', '#f7cf62', '#c97a22'][(R() * 4) | 0]),
        0.9,
        0.9,
        4,
        0.12
      );
    }
  };
  const fuutje = (o, oren) => {
    const k = dod28(o);
    k.schild = oren ? oortjes : undefined;
    k.punt = undefined;
    k.oog = { ...k.oog, iris: '#dc3a1e', ring: '#a5331f' };
    return k;
  };
  Object.assign(SOORT.geoordefuut.kleed, {
    m: fuutje(
      {
        kruin: '#1c1a1b',
        nek: '#1d1b1c',
        wang: '#1f1c1d',
        hals: '#1e1c1d',
        borst: '#231f1f',
        flank: '#8f4527',
        rug: '#2a2524',
        kont: '#b08a6c',
        streep: '#5a2a18',
        hoek: '#1c1a1b',
        snavel: ['#2c292a', '#151314'],
        onder: ['#2c292a', '#151314']
      },
      1
    ),
    w: fuutje({
      kruin: '#2b2829',
      nek: '#4a4645',
      wang: '#f0ede5',
      hals: '#a5a09a',
      borst: '#e6e2d9',
      flank: '#b7b1a8',
      rug: '#3b3736',
      kont: '#efebe2',
      streep: '#6f6963',
      hoek: '#f0ede5',
      snavel: ['#5c5e63', '#3b3c40'],
      onder: ['#7d7f84', '#55575b']
    })
  });
}
