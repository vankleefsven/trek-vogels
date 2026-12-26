// Elfde groep, plas-dras: kemphaan, slobeend, wintertaling, steltkluut en casarca.
// Geen nieuwe achtergrond: de eenden zwemmen op `water`, de steltlopers staan bij `moeras`.
{
  const { lijf, golfjes, spiegelw, FLANK } = HULP6;
  // een hele vorm kleiner of groter maken rond een punt
  const maat11 = (V, f, [px, py]) => {
    const p = ([x, y, ...r]) => [px + (x - px) * f, py + (y - py) * f, ...r.map(v => (typeof v === 'number' ? v * f : v))],
      L = P => P.map(p),
      uit = { ...V };
    for (const k of ['romp', 'boven', 'beneden', 'mond', 'vleugel']) uit[k] = L(V[k]);
    uit.oog = p(V.oog);
    uit.basis = [p([V.basis[0], 0])[0], p([0, V.basis[1]])[1], p([0, V.basis[2]])[1]];
    uit.staart = { ...V.staart, van: p(V.staart.van), naar: p(V.staart.naar), dik: V.staart.dik * f };
    uit.richt = V.richt.map(([x, y, r]) => [...p([x, y]), r]);
    if (V.geo) uit.geo = Object.fromEntries(Object.entries(V.geo).map(([k, v]) => [k, p(v)]));
    return uit;
  };
  const WE = SOORT.wildeeend,
    TUR = SOORT.tureluur,
    GRU = SOORT.grutto;

  /* ---------- eenden ---------- */
  const eend = (o = {}) => ({
      zit: c => {
        rietkant(
          c,
          o.riet || [
            [706, 170, 10, 14],
            [742, 90, 11, 26],
            [776, 210, 10, 10],
            [24, 250, 10, -8],
            [58, 330, 8, -14]
          ],
          520
        );
        rimpels(c, 440, 580, 60);
      },
      voor: c => {
        spiegel(c, 562, { lijf: [176, 706], midden: [430, 300] });
        plomp(c, 92, 712, 58, 0.3, '#7f9a4e');
        plomp(c, 706, 706, 70, 2.8, '#6f8d47');
        if (o.bloem) plompbloem(c, o.bloem, 690, 0.94);
      }
    }),
    gevlekt = o => ({
      // bruin gevlekt vrouwtje
      vorm: { onder: 0 },
      dons: 0.84,
      veld: lijf({ kop: o.kop, borst: o.borst, rug: o.rug, flank: o.flank, stuit: o.stuit }),
      vlek: [
        [
          [
            [160, 206],
            [180, 178],
            [214, 162],
            [252, 164],
            [286, 184],
            [300, 214],
            [270, 202],
            [236, 190],
            [200, 194],
            [170, 216]
          ],
          o.kruin,
          6,
          0.8
        ],
        [
          [
            [170, 238],
            [196, 224],
            [226, 222],
            [262, 226],
            [292, 236],
            [262, 240],
            [226, 236],
            [196, 240],
            [172, 250]
          ],
          o.kruin,
          3,
          o.oa ?? 0.8
        ]
      ],
      na: (c, e) => {
        strepen(c, e, { vak: [150, 160, 330, 400], n: 420, kl: o.kruin, lang: 8, a: 0.38, dik: 2 });
        schub(
          c,
          [
            [156, 420],
            [180, 366],
            [300, 350],
            [420, 392],
            [600, 420],
            [700, 460],
            [640, 528],
            [560, 574],
            [430, 598],
            [300, 598],
            [200, 566],
            [152, 490]
          ],
          { maat: o.maat || 21, donker: o.donker, licht: o.licht, hart: 1, richting: e.richting }
        );
      },
      over: (c, e) => {
        schub(
          c,
          [
            [238, 450],
            [310, 440],
            [400, 458],
            [500, 482],
            [566, 498],
            [560, 530],
            [440, 540],
            [320, 530],
            [246, 500]
          ],
          { maat: (o.maat || 21) + 3, donker: o.donker, licht: o.licht, hart: 1, richting: e.richting }
        );
        strepen(c, e, { vak: [226, 236, 300, 372], n: 130, kl: o.kruin, lang: 9, a: 0.42, dik: 2, waar: x => x < 296 });
        if (o.over) o.over(c, e);
      },
      onder: o.licht,
      snavel: o.snavel,
      ondersnavel: o.ondersnavel,
      punt: o.punt,
      onderpunt: o.onderpunt,
      borstel: o.kop,
      oog: { om: o.kruin, iris: o.iris || '#2c1a14', ring: '#d9c39c' },
      wingschaduw: 0.34,
      w: spiegelw(o.dek, '#4b3b2c', o.licht, o.spiegel, {
        midden: { rand: o.licht, randdik: 0.4 },
        groot: { rand: o.licht, randdik: 0.36 },
        tert: { rand: o.licht, randr: o.licht, randdik: 0.3 }
      }),
      staart: { kl: '#a98f69', rand: '#e2d2b0', buiten: '#e2d2b0' }
    });
  const SLOB = {
    boven: [
      [24, 318],
      [26, 298],
      [50, 283],
      [88, 272],
      [128, 254],
      [158, 236],
      [174, 235],
      [181, 254],
      [172, 273],
      [134, 291],
      [96, 305],
      [62, 318],
      [36, 325]
    ],
    beneden: [
      [44, 324],
      [96, 307],
      [134, 293],
      [172, 274],
      [168, 286],
      [138, 300],
      [100, 314],
      [64, 327]
    ],
    mond: [
      [34, 324],
      [62, 317.6],
      [96, 306],
      [134, 292],
      [186, 268]
    ],
    basis: [170, 233, 286]
  };
  const KLEINBEK = (f, y = 0) => ({
    ...Object.fromEntries(
      ['boven', 'beneden', 'mond'].map(k => [
        k,
        WE[k].map(([x, y0]) => (x > 172 ? [x, y0 + y] : [172 - (172 - x) * f, 258 + (y0 - 258) * (0.82 + (f - 0.7) * 0.3) + y]))
      ])
    ),
    basis: [170, 236, 280]
  });
  // hals en kop hoger
  const rek = (V, f) => {
    const g = ([x, y, ...r]) => [x, y < 350 ? 350 - (350 - y) * f : y, ...r],
      d = (350 - 250) * (f - 1),
      s = ([x, y]) => [x, y - d];
    return {
      romp: V.romp.map(p => g(p)),
      oog: [V.oog[0], g(V.oog)[1], V.oog[2]],
      boven: V.boven.map(s),
      beneden: V.beneden.map(s),
      mond: V.mond.map(s),
      basis: [V.basis[0], V.basis[1] - d, V.basis[2] - d],
      richt: V.richt.map(g)
    };
  };

  Object.assign(SOORT, {
    slobeend: { ...WE, ...SLOB, ...eend({ bloem: 752 }), kleed: {} },
    wintertaling: { ...WE, ...KLEINBEK(0.76), ...eend(), kleed: {} },
    casarca: { ...WE, ...rek({ ...WE, ...KLEINBEK(0.72) }, 1.24), ...eend({ bloem: 58 }), kleed: {} }
  });

  const KUIF = SOORT.wildeeend.kleed.j,
    kuiken = o => ({
      ...KUIF,
      vorm: {
        ...KUIF.vorm,
        ...o.bek,
        voor: c => {
          spiegel(c, 562, { lijf: [240, 520], midden: [385, 180] });
          plomp(c, 92, 712, 58, 0.3, '#7f9a4e');
          plomp(c, 706, 706, 70, 2.8, '#6f8d47');
        }
      },
      veld: KUIF.veld.map(([x, y, k, r]) => [x, y, o.kl(k), r]),
      vlek: KUIF.vlek.map(([P, k, z, w], i) => [P, i < 2 ? o.streep : o.vlek, z, w]),
      snavel: o.snavel,
      punt: o.punt,
      borstel: o.borstel,
      oog: { om: o.streep, iris: '#231611', ring: o.ring },
      ...o.x
    });
  const geel = k => parseInt(k.slice(1, 3), 16) > 0x99;

  Object.assign(SOORT.slobeend.kleed, {
    m: {
      dons: 0.84,
      veld: lijf({ kop: '#1f4b42', borst: '#f4f1e8', rug: '#2f2d2c', flank: '#96492a', stuit: '#1d2a26' }),
      vlek: [
        [
          [
            [150, 150],
            [320, 150],
            [322, 322],
            [250, 330],
            [186, 320],
            [150, 290]
          ],
          (x, y) =>
            mix(mix(hex('#173a35'), hex('#2c7a5c'), klem(0.5 + Math.sin(x * 0.03 + y * 0.022) * 0.5)), hex('#263a6b'), klem((y - 250) / 90) * 0.45),
          3,
          1
        ],
        [
          [
            [180, 316],
            [250, 330],
            [306, 320],
            [330, 350],
            [330, 392],
            [300, 440],
            [262, 500],
            [214, 556],
            [170, 546],
            [140, 480],
            [146, 420]
          ],
          '#f7f4ec',
          4,
          1
        ],
        [
          [
            [250, 470],
            [300, 440],
            [420, 440],
            [560, 470],
            [592, 500],
            [576, 552],
            [520, 580],
            [400, 606],
            [270, 598],
            [214, 570]
          ],
          '#9a4a28',
          7,
          1
        ],
        [
          [
            [586, 470],
            [612, 460],
            [640, 470],
            [640, 520],
            [610, 552],
            [580, 552]
          ],
          '#f5f2ea',
          6,
          1
        ],
        [
          [
            [634, 430],
            [680, 438],
            [712, 458],
            [700, 500],
            [648, 540],
            [630, 510]
          ],
          '#1c2725',
          5,
          1
        ]
      ],
      na: c => golfjes(c, FLANK, '#7a361b', 500, 0.3),
      over: (c, e) => {
        veren(
          c,
          [
            [238, 462],
            [300, 446],
            [390, 458],
            [480, 478],
            [560, 496],
            [574, 520],
            [520, 536],
            [420, 540],
            [320, 534],
            [250, 512]
          ],
          (x, y) => mix(hex('#9c4c29'), hex('#7f3a1f'), klem(rr(-0.4, 1))),
          [0.99, 0.08],
          { lang: 22, aantal: 2400, a: 0.72 }
        );
        // lange schouderveren: zwart, wit en lichtblauw
        for (let i = 0; i < 9; i++) {
          const t = i / 8;
          pen(c, [330 + t * 96, 398 + t * 20], [470 + t * 110, 440 + t * 22 + (i % 3) * 9], 4, 8.6, {
            links: hex(['#f4f2ea', '#2a2b2c', '#a9c6d6'][i % 3]),
            rechts: hex(['#e2dfd5', '#1c1d1e', '#8fb1c4'][i % 3]),
            rand: hex(['#ffffff', '#4a4d4f', '#cfe0e8'][i % 3]),
            randdik: 0.14,
            punt: 0.3,
            spits: 1.1,
            schaduw: 0.3
          });
        }
      },
      onder: '#1d2725',
      snavel: ['#4a4a4e', '#232326'],
      punt: '#1b1b1d',
      borstel: '#1c4038',
      oog: { om: '#173a32', iris: '#e6b62c', ring: '#2c6a55' },
      wingschaduw: 0.3,
      w: spiegelw('#3b3a39', '#393532', '#6a6966', '#2c7257', {
        klein: [
          [205, 205, '#9dbdd0'],
          [250, 185, '#8fb1c6'],
          [295, 190, '#4b4f52']
        ],
        midden: { links: '#9dbdd0', rechts: '#86a9bf', rand: '#bcd2de' }
      }),
      staart: { kl: '#d9d5cb', rand: '#f8f6f0', buiten: '#f3f0e8' }
    },
    v: gevlekt({
      kop: '#bda079',
      kruin: '#5b4630',
      borst: '#ad8a5c',
      rug: '#7d6243',
      flank: '#b4946a',
      stuit: '#8f7352',
      donker: '#5f472e',
      licht: '#d6bb8e',
      dek: '#6f583e',
      spiegel: '#35705a',
      snavel: ['#8f7a5c', '#6a5a46'],
      ondersnavel: ['#d9813c', '#b5622a'],
      punt: '#6f6350',
      onderpunt: '#d9813c',
      oa: 0.6,
      iris: '#4a3020',
      maat: 23
    }),
    j: kuiken({
      kl: k => (geel(k) ? mixh(k, '#d6b26a', 0.35) : mixh(k, '#54432e', 0.5)),
      streep: '#4f3d28',
      vlek: '#dcbd70',
      snavel: ['#8a7663', '#5f5146'],
      punt: '#b08f7a',
      borstel: '#d2b064',
      ring: '#94783c',
      bek: {
        boven: [
          [120, 374],
          [124, 358],
          [148, 346],
          [180, 336],
          [212, 320],
          [226, 321],
          [232, 337],
          [222, 347],
          [186, 359],
          [152, 372],
          [130, 378]
        ],
        beneden: [
          [136, 377],
          [186, 361],
          [222, 348],
          [218, 359],
          [192, 369],
          [158, 379]
        ],
        mond: [
          [128, 377],
          [152, 371.5],
          [186, 360],
          [234, 343]
        ],
        basis: [224, 317, 361]
      }
    })
  });
  const BANDG = [
    [182, 214],
    [204, 200],
    [236, 196],
    [270, 204],
    [298, 230],
    [312, 268],
    [300, 300],
    [276, 296],
    [262, 262],
    [238, 240],
    [206, 236],
    [186, 232]
  ];
  Object.assign(SOORT.wintertaling.kleed, {
    m: {
      dons: 0.84,
      veld: lijf({ kop: '#8a4326', borst: '#e2d2b2', rug: '#a9a9a6', flank: '#bdbcb7', stuit: '#26272a' }),
      vlek: [
        [
          [
            [150, 150],
            [320, 150],
            [322, 316],
            [250, 330],
            [186, 322],
            [150, 290]
          ],
          '#8f4527',
          3,
          1
        ],
        [BANDG.map(([x, y]) => [x + (x > 240 ? 5 : -3), y + (y > 240 ? 6 : -6)]), '#e6cf92', 2, 0.95],
        [BANDG, (x, y) => mix(hex('#1f5a44'), hex('#2f8f69'), klem(0.5 + Math.sin(x * 0.05 + y * 0.03) * 0.5)), 2, 1],
        [
          [
            [180, 320],
            [250, 332],
            [310, 318],
            [330, 372],
            [300, 430],
            [250, 480],
            [200, 540],
            [160, 540],
            [140, 480],
            [146, 420]
          ],
          '#e0cda8',
          6,
          1
        ],
        [
          [
            [590, 474],
            [628, 440],
            [690, 446],
            [712, 460],
            [690, 496],
            [640, 536],
            [592, 548]
          ],
          '#1f2023',
          4,
          1
        ],
        [
          [
            [616, 470],
            [660, 456],
            [694, 466],
            [676, 494],
            [636, 512],
            [614, 506]
          ],
          '#f1d978',
          3,
          1
        ]
      ],
      na: (c, e) => {
        golfjes(c, FLANK, '#5f5f5d', 1900, 0.42);
        golfjes(
          c,
          [
            [290, 372],
            [400, 390],
            [560, 408],
            [640, 424],
            [600, 440],
            [440, 420],
            [300, 410]
          ],
          '#5f5f5d',
          700,
          0.4
        );
        for (let i = 0; i < 90; i++) {
          const x = rr(156, 296),
            y = rr(346, 520);
          if (e.M.in(x, y) > 0.6 && x + (y - 346) * 0.5 < 320) {
            c.fillStyle = css(hex('#4a3a2c'), 0.72);
            c.beginPath();
            c.ellipse(x, y, rr(3, 4.6), rr(3.6, 5.6), 0.5, 0, 7);
            c.fill();
          }
        }
      },
      over: c => {
        veren(
          c,
          [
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
          ],
          '#c2c1bc',
          [0.99, 0.08],
          { lang: 22, aantal: 2200, a: 0.72 }
        );
        golfjes(
          c,
          [
            [250, 462],
            [390, 464],
            [560, 496],
            [560, 524],
            [400, 530],
            [260, 506]
          ],
          '#5f5f5d',
          900,
          0.42
        );
        for (const [y, k, w] of [
          [0, '#1f2023', 8],
          [9, '#f8f5ec', 9]
        ])
          buis(
            c,
            [
              [318, 424 + y],
              [420, 436 + y],
              [520, 452 + y],
              [578, 466 + y]
            ],
            w,
            w * 0.6,
            hex(k)
          ); // witte streep langs de vleugel
      },
      onder: '#1f2023',
      snavel: ['#55575c', '#2b2c30'],
      punt: '#222326',
      borstel: '#7a3a20',
      oog: { om: '#1c4435', iris: '#2c1a14', ring: '#e6cf92', ringa: 0.6 },
      wingschaduw: 0.3,
      w: spiegelw('#a09d96', '#5b544d', '#c9c6be', '#2f8f63'),
      staart: { kl: '#8f8a80', rand: '#c9c6be', buiten: '#c9c6be' }
    },
    v: gevlekt({
      kop: '#b59970',
      kruin: '#54412c',
      borst: '#a98659',
      rug: '#73593d',
      flank: '#b39269',
      stuit: '#8c714f',
      donker: '#543f29',
      licht: '#cfb184',
      dek: '#685138',
      spiegel: '#2f8a60',
      snavel: ['#77706a', '#4c4844'],
      ondersnavel: ['#c08a62', '#8f684c'],
      punt: '#4a4744',
      maat: 17,
      over: c =>
        veren(
          c,
          [
            [606, 494],
            [640, 482],
            [684, 466],
            [690, 473],
            [650, 492],
            [612, 503]
          ],
          '#e9dab6',
          [0.95, -0.3],
          { lang: 14, aantal: 160, a: 0.7 }
        )
    }),
    j: kuiken({
      kl: k => (geel(k) ? mixh(k, '#c9b47c', 0.45) : mixh(k, '#40331f', 0.55)),
      streep: '#3f3120',
      vlek: '#d8c07c',
      snavel: ['#7a7470', '#4c4845'],
      punt: '#a98a80',
      borstel: '#c9ae6a',
      ring: '#8d7a48',
      bek: Object.fromEntries(
        ['boven', 'beneden', 'mond'].map(k => [k, KUIF.vorm[k].map(([x, y]) => (x > 214 ? [x, y] : [216 - (216 - x) * 0.72, 342 + (y - 342) * 0.8]))])
      )
    })
  });
  const casar = o => ({
    dons: 0.84,
    veld: lijf({ kop: o.kop, borst: o.borst, rug: o.rug, flank: o.flank, stuit: '#1d1c1e' }).map(([x, y, k, r]) => [
      x,
      y < 350 ? 350 - (350 - y) * 1.24 : y,
      k,
      r
    ]),
    vlek: [
      [
        [
          [160, 200],
          [178, 172],
          [206, 166],
          [214, 200],
          [200, 232],
          [168, 230]
        ],
        o.gezicht,
        14,
        0.85
      ],
      [
        [
          [186, 286],
          [250, 300],
          [306, 280],
          [326, 330],
          [310, 370],
          [230, 366],
          [180, 340]
        ],
        mixh(o.kop, o.borst, 0.55),
        16,
        0.8
      ],
      ...(o.ring
        ? [
            [
              [
                [180, 316],
                [220, 330],
                [268, 330],
                [308, 314],
                [312, 326],
                [268, 343],
                [220, 343],
                [180, 329]
              ],
              '#1d1a1b',
              2,
              1
            ]
          ]
        : []),
      [
        [
          [640, 432],
          [680, 438],
          [712, 458],
          [704, 480],
          [668, 490],
          [640, 470]
        ],
        '#1b1a1d',
        4,
        1
      ]
    ],
    na: (c, e) => strepen(c, e, { vak: [150, 370, 640, 590], n: 260, kl: o.glans, lang: 22, a: 0.16 }),
    over: (c, e) => {
      veren(
        c,
        [
          [236, 452],
          [300, 440],
          [390, 452],
          [480, 472],
          [560, 490],
          [574, 514],
          [520, 528],
          [420, 530],
          [320, 524],
          [250, 502]
        ],
        o.flank,
        [0.99, 0.08],
        { lang: 24, aantal: 2400, a: 0.7 }
      );
      strepen(c, e, { vak: [240, 446, 570, 530], n: 90, kl: o.glans, lang: 22, a: 0.2 });
    },
    onder: '#1d1c1e',
    snavel: ['#3d3a3c', '#1b191b'],
    punt: '#141214',
    borstel: o.gezicht,
    oog: { om: mixh(o.gezicht, '#3a2418', 0.5), iris: '#24150f', ring: o.gezicht, ringa: 0.5 },
    wingschaduw: 0.3,
    w: gewoon(o.dek, o.dek, o.rand, {
      arm: {
        links: o.dek,
        rechts: mixh(o.dek, '#5b2c12', 0.25),
        rand: o.rand,
        randdik: 0.2,
        kleurT: t => (t > 0.84 ? hex('#2b6a4c') : t > 0.78 ? hex('#1d1c1e') : null)
      },
      hand: { links: '#232124', rechts: '#151416', rand: '#4a474c', randdik: 0.14 },
      klein: [
        [205, 205, '#f6f1e6'],
        [250, 185, '#f4eee0'],
        [295, 190, o.dek]
      ]
    }),
    staart: { kl: '#1f1d20', rand: '#3f3c40', buiten: '#1f1d20' }
  });
  Object.assign(SOORT.casarca.kleed, {
    m: casar({
      kop: '#e3b06c',
      gezicht: '#efcf9c',
      borst: '#cf7631',
      rug: '#c56d2c',
      flank: '#d17a35',
      glans: '#f0b070',
      dek: '#c97232',
      rand: '#e8ac70',
      ring: 1
    }),
    v: casar({
      kop: '#eacb98',
      gezicht: '#f8f1e2',
      borst: '#cb7a38',
      rug: '#bf6e30',
      flank: '#cf803e',
      glans: '#f0b87c',
      dek: '#c47437',
      rand: '#e8b27c'
    }),
    j: {
      ...kuiken({
        kl: k => (geel(k) ? '#f2eee4' : '#4b443f'),
        streep: '#38322e',
        vlek: '#f4f0e6',
        snavel: ['#8a7f7a', '#57504d'],
        punt: '#6f6663',
        borstel: '#e6dfd2',
        ring: '#cfc7b8',
        bek: {}
      })
    }
  });
  SOORT.casarca.kleed.j.vlek = [
    [
      [
        [224, 296],
        [248, 262],
        [292, 246],
        [330, 262],
        [350, 300],
        [346, 344],
        [326, 320],
        [290, 292],
        [250, 290]
      ],
      '#3b3531',
      5,
      0.95
    ],
    [
      [
        [396, 446],
        [420, 440],
        [440, 456],
        [420, 470],
        [400, 464]
      ],
      '#f4f0e6',
      6,
      0.95
    ],
    [
      [
        [490, 470],
        [514, 466],
        [526, 486],
        [506, 498],
        [488, 488]
      ],
      '#f4f0e6',
      6,
      0.9
    ]
  ];

  /* ---------- steltkluut ---------- */
  const SK0 = maat11(
      {
        ...GRU,
        ...snavelmaat(GRU, [240, 104], 0.72),
        staart: { van: [630, 326], naar: [738, 368], dik: 1.6 },
        vleugel: [
          [350, 214],
          [716, 356]
        ]
      },
      0.8,
      [340, 120]
    ),
    SK = SK0.geo;
  SOORT.steltkluut = {
    ...SK0,
    ...slank7(SK0, SK0.basis[0], 0.62),
    decor: moeras,
    oog: [SK0.oog[0], SK0.oog[1], 7.4],
    wdik: 1.2,
    rugrand: 44,
    knip: 0.5,
    schuif: [10, 6],
    zit: c => {
      riet8(
        c,
        [
          [716, 170, 10, 14],
          [752, 90, 11, 22],
          [780, 220, 9, 8],
          [40, 230, 10, -10],
          [72, 330, 8, -12]
        ],
        640
      );
      rimpels(c, 560, 690, 60);
    },
    voet: (c, kl) => {
      for (const [P, f] of [
        [
          [
            [452, 330],
            [476, 506],
            [454, 730]
          ],
          0.76
        ],
        [
          [
            [404, 330],
            [420, 512],
            [392, 736]
          ],
          1
        ]
      ]) {
        const k = kl.map(v => v * f);
        buis(c, [P[1], [(P[1][0] + P[2][0]) / 2 - 2, 620], P[2]], 9.4, 9.4, k);
        buis(c, [P[0], [(P[0][0] + P[1][0]) / 2 + 3, 420], P[1]], 12, 9.6, k);
        bes(c, P[1][0], P[1][1], 7.4, k);
      }
    },
    voor: c => {
      spiegel(c, 690, { lijf: [380, 420], midden: [430, 60], a: 0.42, diep: 110, n: 50 });
      for (const [x, y, w] of [
        [394, 690, 20],
        [455, 687, 18]
      ])
        for (const [r, a] of [
          [1, 0.9],
          [1.7, 0.5],
          [2.6, 0.3]
        ]) {
          c.strokeStyle = `rgba(255,254,242,${a})`;
          c.lineWidth = 2;
          c.beginPath();
          c.ellipse(x, y, w * r, 4.6 * r, 0, 0, 7);
          c.stroke();
        }
    },
    kleed: {}
  };
  const pk = L => L.map(([x, y]) => [340 + (x - 340) * 0.8, 120 + (y - 120) * 0.8]),
    KRS = pk([
      [262, 66],
      [280, 54],
      [306, 58],
      [328, 82],
      [336, 116],
      [340, 148],
      [326, 150],
      [314, 120],
      [296, 100],
      [276, 92]
    ]),
    stelk = o => ({
      dons: 0.84,
      veld: velden(SK, {
        kruin: '#f7f4ec',
        wang: '#f7f4ec',
        hals: '#f7f4ec',
        borst: '#f8f5ee',
        nek: '#f4f0e8',
        rug: o.rug,
        flank: '#f7f4ec',
        buik: '#f5f1e8',
        stuit: '#f3efe6'
      }),
      vlek: o.kruin ? [[KRS, o.kruin, 6, o.ka]] : [],
      snavel: ['#3a3638', '#161415'],
      oog: { iris: o.iris, om: '#6a5550', ring: '#c9a8a0', ringa: 0.5 },
      borstel: '#e9e4da',
      poot: o.poot,
      wingschaduw: 0.36,
      onder: '#f7f4ec',
      ondervorm: pk([
        [560, 372],
        [620, 352],
        [690, 340],
        [724, 342],
        [680, 364],
        [610, 384]
      ]),
      onderr: [0.97, 0.2],
      staart: { kl: '#e6e2da', rand: '#f6f3eb' },
      w: { ...gewoon(o.dek, o.slag, o.rand, { hand: { links: o.slag, rechts: '#121113', rand: '#4a464a', randdik: 0.12 } }), flank: 0 },
      over: c =>
        dekveren(c, SK, {
          lang: 44,
          br: 10.5,
          rijen: 6,
          u: [-0.03, 0.62],
          v: [-26, 30],
          kl: () => [mixs(o.dek, o.glans, R() * 0.3), o.zoom, o.zd || 0.14]
        })
    });
  Object.assign(SOORT.steltkluut.kleed, {
    m: stelk({
      rug: '#1d2023',
      dek: '#1b1f21',
      glans: '#2f5a50',
      slag: '#1a1a1d',
      rand: '#3c4448',
      zoom: '#39464a',
      iris: '#a5262a',
      poot: '#de7888',
      kruin: '#5b5a5e',
      ka: 0.8
    }),
    v: stelk({
      rug: '#5b4636',
      dek: '#594535',
      glans: '#7a6048',
      slag: '#211e20',
      rand: '#7d6650',
      zoom: '#7d6650',
      iris: '#97262a',
      poot: '#de7e8c'
    }),
    j: stelk({
      rug: '#75604a',
      dek: '#6f5a46',
      glans: '#8a7358',
      slag: '#332b27',
      rand: '#cdb795',
      zoom: '#d9c4a2',
      zd: 0.26,
      iris: '#5a3224',
      poot: '#cf9a98',
      kruin: '#8d7a66',
      ka: 0.75
    })
  });

  /* ---------- kemphaan ---------- */
  const KE = TUR.geo,
    KEV = maat11({ ...TUR, ...snavelmaat(TUR, [214, 158], 0.6) }, 0.9, [440, 660]),
    kemp = o => ({
      dons: o.dons || 0.88,
      vorm: o.vorm,
      veld: velden(o.geo || KE, o),
      vlek: o.vlek || [],
      snavel: o.snavel,
      punt: o.punt,
      onderpunt: o.punt,
      oog: { iris: '#2a1912', om: o.om, ring: '#e8dcc6', ringa: 0.6 },
      borstel: o.gezicht || o.wang,
      poot: o.poot,
      onder: '#f4efe5',
      ondervorm: o.ondervorm || [
        [560, 424],
        [610, 410],
        [670, 402],
        [708, 400],
        [668, 418],
        [606, 432]
      ],
      onderr: [0.97, 0.2],
      staart: { kl: '#8d7a66', rand: '#d6c6ab' },
      w: { ...gewoon(o.dek, o.slag, o.rand, { hand: { links: '#3a302a', rechts: '#2a231f', rand: '#7d6b58', randdik: 0.16 } }), flank: 0.8 },
      na: o.na,
      over: c => {
        dekveren(c, o.geo || KE, {
          lang: o.vl || 50,
          br: o.vb || 11,
          rijen: 7,
          v: o.v || [-40, 40],
          kl: () =>
            o.wit && R() < 0.1 ? ['#efe6d6', '#c9b89c', 0.2] : o.vuur && R() < 0.35 ? ['#2a201b', o.vuur, 0.34] : [o.schub, o.zoom, o.zd || 0.28]
        });
        if (o.kraag) o.kraag(c);
      },
      schild: o.schild
    });
  // kraag en oorpluimen: lagen losse veren rond hals en kop
  const kraag11 = (k1, k2, pl) => c => {
    for (const [n, r0, r1, l0, l1, K2] of [
      [150, 30, 66, 96, 132, k1],
      [130, 18, 52, 74, 104, k2],
      [90, 8, 40, 52, 78, k1]
    ])
      for (let i = 0; i < n; i++) {
        const h = 0.18 + (i / n) * 2.75 + rr(-0.06, 0.06),
          r = rr(r0, r1),
          x = 276 + Math.cos(h) * r * 0.9,
          y = 190 + Math.sin(h) * r * 0.74,
          l = rr(l0, l1) * (h > 1.1 && h < 2.6 ? 1.06 : 0.92),
          kl = hex(K2[(R() * K2.length) | 0]).map(
            (
              lf => v =>
                Math.min(250, v * lf)
            )(rr(0.86, 1.12))
          );
        pen(c, [x, y], [x + Math.cos(h) * l, y + Math.sin(h) * l], rr(-7, 7), 9, {
          links: kl,
          rechts: kl.map(v => v * 0.84),
          rand: mix(kl, [255, 250, 240], 0.2),
          randr: mix(kl, [255, 250, 240], 0.12),
          randdik: 0.18,
          punt: 0.4,
          spits: 1.2,
          schaduw: 0.3
        });
      }
    for (let i = 0; i < 74; i++) {
      const t = i / 73,
        h = -0.62 + t * 1.85 + rr(-0.05, 0.05),
        l = rr(52, 82),
        kl = hex(pl[(R() * pl.length) | 0]).map(
          (
            lf => v =>
              Math.min(250, v * lf)
          )(rr(0.88, 1.06))
        ),
        x = 270 + t * 16 + rr(-4, 4),
        y = 120 + t * 44;
      pen(c, [x, y], [x + Math.cos(h) * l, y + Math.sin(h) * l], rr(-9, 5), 7.4, {
        links: kl,
        rechts: kl.map(v => v * 0.86),
        rand: mix(kl, [255, 250, 240], 0.22),
        randr: mix(kl, [255, 250, 240], 0.14),
        randdik: 0.18,
        punt: 0.36,
        spits: 1.2,
        schaduw: 0.28
      });
    }
  };
  const KOPN = {
    ...snavelmaat(TUR, [214, 158], 0.6),
    zit: c => {
      oever(c, [
        [-20, 690],
        [180, 668],
        [420, 652],
        [640, 662],
        [820, 684]
      ]);
      gras(c, [
        [620, 810, 700, 40, 130],
        [-10, 90, 700, 24, 110]
      ]);
    },
    voor: c => {
      gras(c, [
        [-10, 180, 786, 36, 90],
        [600, 810, 786, 44, 110]
      ]);
    },
    decor: moeras
  };
  SOORT.kemphaan = {
    ...TUR,
    ...KOPN,
    voet: (c, kl) => {
      stelt(
        c,
        [
          [476, 430],
          [494, 536],
          [476, 668]
        ],
        kl,
        14,
        { ver: 1 }
      );
      stelt(
        c,
        [
          [410, 432],
          [424, 542],
          [398, 676]
        ],
        kl,
        14.6
      );
    },
    kleed: {}
  };
  Object.assign(SOORT.kemphaan.kleed, {
    m: kemp({
      kruin: '#8a5a38',
      nek: '#7a4d30',
      wang: '#c08a58',
      hals: '#2c211d',
      borst: '#2a211e',
      rug: '#5c4534',
      flank: '#efe8da',
      buik: '#f6f2e8',
      dek: '#8c7157',
      slag: '#4d4036',
      rand: '#d2bd9a',
      schub: '#4a372a',
      zoom: '#c39a68',
      vuur: '#c9874a',
      wit: 1,
      om: '#7a4a2c',
      gezicht: '#d08a4a',
      poot: '#dc7f3c',
      snavel: ['#de8a44', '#b0622c'],
      punt: '#4a2f22',
      vlek: [
        [
          [
            [210, 140],
            [236, 128],
            [250, 150],
            [244, 172],
            [216, 176]
          ],
          '#d58f50',
          4,
          0.9
        ],
        [
          [
            [300, 300],
            [400, 330],
            [440, 400],
            [380, 430],
            [300, 380],
            [262, 320]
          ],
          '#30251f',
          14,
          0.94
        ]
      ],
      kraag: kraag11(['#2b211e', '#3a2b25', '#1f1917'], ['#3a2a22', '#5b3a26', '#2b211e'], ['#efe4cf', '#e2cfae', '#f6efe0'])
    }),
    v: kemp({
      geo: KEV.geo,
      vl: 45,
      vb: 10,
      v: [-36, 36],
      vorm: {
        ...KEV,
        zit: KOPN.zit,
        voor: KOPN.voor,
        voet: (c, kl) => {
          stelt(
            c,
            [
              [472, 454],
              [488, 550],
              [472, 668]
            ],
            kl,
            12.4,
            { ver: 1 }
          );
          stelt(
            c,
            [
              [413, 456],
              [426, 554],
              [402, 676]
            ],
            kl,
            13
          );
        }
      },
      ondervorm: [
        [548, 448],
        [593, 435],
        [647, 428],
        [681, 426],
        [645, 442],
        [589, 455]
      ],
      kruin: '#8a7156',
      nek: '#a58c6e',
      wang: '#c9b08c',
      hals: '#bfa480',
      borst: '#b89c78',
      rug: '#7b6650',
      flank: '#efe6d6',
      buik: '#f7f3ea',
      dek: '#94806a',
      slag: '#54483d',
      rand: '#d8c8ac',
      schub: '#4d3d30',
      zoom: '#cdb48c',
      om: '#6b5640',
      poot: '#c08a56',
      snavel: ['#6b5a4c', '#443830'],
      punt: '#2c2420',
      na: (c, e) =>
        bandjes(
          c,
          [
            [292, 210],
            [330, 250],
            [360, 330],
            [390, 400],
            [340, 420],
            [292, 370],
            [272, 300],
            [276, 250]
          ].map(([x, y]) => [x, y + 20]),
          { n: 60, br: 17, stap: 14, dik: 6, kl: '#4a392c', a: 0.62, richting: e.richting }
        )
    }),
    j: kemp({
      geo: KEV.geo,
      vl: 45,
      vb: 10.6,
      v: [-36, 36],
      vorm: {
        ...KEV,
        zit: KOPN.zit,
        voor: KOPN.voor,
        voet: (c, kl) => {
          stelt(
            c,
            [
              [472, 454],
              [488, 550],
              [472, 668]
            ],
            kl,
            12.4,
            { ver: 1 }
          );
          stelt(
            c,
            [
              [413, 456],
              [426, 554],
              [402, 676]
            ],
            kl,
            13
          );
        }
      },
      ondervorm: [
        [548, 448],
        [593, 435],
        [647, 428],
        [681, 426],
        [645, 442],
        [589, 455]
      ],
      kruin: '#8d6c48',
      nek: '#c39c6c',
      wang: '#dcb384',
      hals: '#deb586',
      borst: '#ddb283',
      rug: '#6f5a45',
      flank: '#ecd6b4',
      buik: '#f6efe2',
      dek: '#8c7558',
      slag: '#4f4337',
      rand: '#ecd3a6',
      schub: '#3d2f25',
      zoom: '#efd4a4',
      zd: 0.32,
      om: '#7a5c3c',
      poot: '#8d8f5c',
      snavel: ['#5b5048', '#3a332e'],
      punt: '#28231f'
    })
  });
  Object.assign(HULP6, { kuiken, KLEINBEK, gevlekt, eend });
}
