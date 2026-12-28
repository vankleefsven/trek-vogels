// Drieendertigste groep, onder oude beuken: raaf, houtsnip, fluiter, kleine en middelste bonte specht.
// Achtergrond: gladde beukenstammen met jong blad erboven en oud blad op de grond.
function beukenbos(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.66;
  zaad = 3307;
  const g = c.createLinearGradient(0, 0, 0, H2);
  [
    [0, '#d5e0a8'],
    [0.35, '#eef0c8'],
    [0.66, '#e6dfb4'],
    [1, '#c39b67']
  ].forEach(([p, q]) => g.addColorStop(p, q));
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.3, H2 * 0.34, 0, B * 0.3, H2 * 0.34, B * 0.6);
  zon.addColorStop(0, 'rgba(255,252,228,.95)');
  zon.addColorStop(1, 'rgba(255,252,228,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, H2);
  // bosgrond met oud blad
  c.filter = `blur(${7 * s}px)`;
  for (let i = 0; i < 380; i++) {
    const t = R() ** 0.8;
    c.fillStyle = css(hex(['#b9814a', '#a66f3e', '#cf9d62', '#8f6238', '#d9b178', '#9aa458'][(R() * 6) | 0]), rr(0.22, 0.5));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, h + (4 + t * 270) * s, (14 + t * 50) * s, (3 + t * 13) * s, rr(-0.2, 0.2), 0, 7);
    c.fill();
  }
  // gladde stammen, achteraan licht en vooraan zilvergrijs
  for (const [n, w0, w1, L, a, bl, voet] of [
    [13, 9, 18, ['#c3c6a6', '#cdcbad'], 0.7, 6, 0.02],
    [7, 22, 36, ['#a9ab95', '#b4b19a'], 0.75, 6, 0.08],
    [3, 56, 78, ['#8d918a', '#9a9a8c'], 0.8, 8, 0.2]
  ]) {
    c.filter = `blur(${bl * s}px)`;
    for (let i = 0; i < n; i++) {
      const x = ((i + rr(0.2, 0.8)) / n) * 880 - 40,
        w = rr(w0, w1),
        y = h + (H2 - h) * (voet + rr(0, 0.08)),
        q = rr(-8, 8);
      const G = c.createLinearGradient((x - w / 2) * s, 0, (x + w / 2) * s, 0),
        kl = L[(R() * L.length) | 0];
      G.addColorStop(0, css(mix(hex(kl), hex('#fbf6dc'), 0.45), a));
      G.addColorStop(0.5, css(hex(kl), a));
      G.addColorStop(1, css(mix(hex(kl), hex('#4c4f45'), 0.34), a));
      c.fillStyle = G;
      c.beginPath();
      c.moveTo((x - w / 2 + q) * s, -30);
      c.lineTo((x + w / 2 + q) * s, -30);
      c.quadraticCurveTo((x + w * 0.5) * s, y * 0.8, (x + w * 0.95) * s, y);
      c.lineTo((x - w * 0.95) * s, y);
      c.quadraticCurveTo((x - w * 0.5) * s, y * 0.8, (x - w / 2 + q) * s, -30);
      c.fill();
    }
  }
  // lagen jong blad
  for (const [n, y0, y1, bl, a] of [
    [90, -20, 240, 15, 0.42],
    [120, -30, 130, 9, 0.5]
  ]) {
    c.filter = `blur(${bl * s}px)`;
    for (let i = 0; i < n; i++) {
      c.fillStyle = css(hex(['#a9c25c', '#c3d67c', '#8fae4c', '#dbe59c'][(R() * 4) | 0]), a * rr(0.6, 1.2));
      c.beginPath();
      c.ellipse(rr(-40, 840) * s, (y0 + (y1 - y0) * R() ** 1.6) * s, rr(20, 62) * s, rr(8, 20) * s, rr(-0.2, 0.2), 0, 7);
      c.fill();
    }
  }
  c.filter = `blur(${20 * s}px)`;
  for (const [x, w] of [
    [120, 60],
    [300, 80],
    [520, 54]
  ]) {
    c.fillStyle = 'rgba(255,250,214,.24)';
    c.beginPath();
    c.moveTo((x - 60) * s, -30);
    c.lineTo((x - 60 + w) * s, -30);
    c.lineTo((x + 200 + w * 1.7) * s, H2);
    c.lineTo((x + 200) * s, H2);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const GB = SOORT.grotebontespecht,
    KR = SOORT.zwartekraai,
    SNIP = SOORT.watersnip,
    FT = SOORT.fitis,
    { zwart } = HULP5,
    { bandjes: bj = bandjes } = {};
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
        hex(kl),
        a,
        d,
        3,
        0.2
      );
    }
  };
  const BLADKL = ['#b5773e', '#c98f52', '#9a6234', '#d7a769', '#8a5a34'];
  // bosgrond: donkere aarde met beukenblad
  const bosgrond = c => {
    zaad = 71;
    const P = lijn(
      [
        [-30, 676],
        [160, 654],
        [400, 642],
        [620, 650],
        [830, 672],
        [830, 820],
        [-30, 820]
      ],
      1,
      10
    );
    c.save();
    pad(c, P);
    const g = c.createLinearGradient(0, 640, 0, 790);
    g.addColorStop(0, '#8a6440');
    g.addColorStop(1, '#533823');
    c.fillStyle = g;
    c.fill();
    c.restore();
    for (let i = 0; i < 230; i++) {
      const t = i / 230,
        x = rr(-20, 820),
        y = 654 + Math.abs(x - 400) * 0.03 + t * 116;
      loof(
        c,
        [x, y],
        rr(-0.5, 0.5) + (R() < 0.5 ? Math.PI : 0),
        rr(24, 40) * (0.6 + t * 0.6),
        rr(11, 17) * (0.6 + t * 0.6),
        mix(hex(BLADKL[(R() * 5) | 0]), hex('#4a321f'), (1 - t) * 0.25)
      );
    }
  };
  const beuk = (c, P, a, b) =>
    tak(c, P, a, b, hex('#9a9c92'), { mos: ['#8fa05a', '#a9b67c', '#c6c8a4'], grens: 0.72, veel: 0.8, knoop: [0.3, 0.74] });
  const blaadjes = (c, L) => L.forEach(([x, y, a, l], i) => loof(c, [x, y], a, l, l * 0.6, hex(['#9dbb4e', '#b5cd66', '#87a842', '#c6da80'][i % 4])));
  Object.assign(SOORT, {
    raaf: {
      ...KR,
      schuif: [40, 0],
      decor: beukenbos,
      romp: KR.romp.map(([x, y]) => (y < 100 && x < 260 ? [x, y - 3] : x < 140 && y > 180 && y < 280 ? [x - 9, y] : [x, y])),
      ...snavelmaat(KR, [132, 143], 1.24),
      boven: [
        [14, 187],
        [22, 158],
        [46, 134],
        [84, 117],
        [120, 112],
        [132, 128],
        [127, 149],
        [80, 163],
        [42, 171]
      ],
      beneden: [
        [30, 178],
        [80, 164.6],
        [127, 148],
        [131, 168],
        [104, 179],
        [62, 183]
      ],
      mond: [
        [28, 176],
        [80, 163.6],
        [140, 144]
      ],
      basis: [125, 112, 174],
      staart: { van: [454, 456], naar: [676, 684], dik: 1.3, vork: -1 },
      zit: c => {
        beuk(
          c,
          [
            [-90, 590],
            [150, 606],
            [320, 606],
            [530, 616],
            [820, 588]
          ],
          62,
          50
        );
        beuk(
          c,
          [
            [600, 600],
            [690, 520],
            [742, 410],
            [770, 260]
          ],
          22,
          8
        );
        blaadjes(c, [
          [742, 410, -0.4, 44],
          [752, 350, -2.6, 42],
          [770, 262, -1.4, 46],
          [766, 290, -0.3, 40],
          [716, 474, -2.7, 38]
        ]);
      },
      kleed: {}
    },
    houtsnip: {
      ...SNIP,
      decor: beukenbos,
      ...snavelmaat(SNIP, [206, 240], 0.86),
      romp: SNIP.romp.map(([x, y]) => (y > 440 ? [x, y + 16] : y < 180 ? [x + 2, y - 2] : [x, y])),
      oog: [272, 206, 11.6],
      zit: bosgrond,
      voor: undefined,
      voet: (c, kl) => {
        stelt(
          c,
          [
            [470, 508],
            [488, 584],
            [470, 656]
          ],
          kl,
          12,
          { ver: 1, teen: 1.05 }
        );
        stelt(
          c,
          [
            [404, 512],
            [418, 592],
            [392, 668]
          ],
          kl,
          12.6,
          { teen: 1.1 }
        );
      },
      kleed: {}
    },
    fluiter: {
      ...FT,
      decor: beukenbos,
      vleugel: [
        [230, 262],
        [540, 556]
      ],
      poot: '#c99a70',
      staart: { ...FT.staart, naar: [646, 654] },
      zit: c => {
        beuk(
          c,
          [
            [-20, 634],
            [150, 612],
            [330, 604],
            [540, 590],
            [820, 548]
          ],
          20,
          13
        );
        beuk(
          c,
          [
            [600, 584],
            [690, 630],
            [790, 640]
          ],
          6,
          3
        );
        blaadjes(c, [
          [100, 612, -2.2, 58],
          [124, 616, 1.5, 54],
          [70, 624, 2.6, 50],
          [690, 630, 1.2, 56],
          [740, 638, -0.5, 58],
          [786, 642, 0.4, 54],
          [716, 560, -1.6, 50],
          [752, 556, -0.7, 56]
        ]);
      },
      kleed: {}
    },
    kleinebontespecht: { ...GB, ...snavelmaat(GB, [254, 142], 0.66), basis: [250, 126, 163], decor: beukenbos, oog: [296, 134, 10.6], kleed: {} },
    middelstebontespecht: { ...GB, ...snavelmaat(GB, [254, 142], 0.86), basis: [250, 125, 163], decor: beukenbos, oog: [298, 134, 10], kleed: {} }
  });
  /* ---------- raaf ---------- */
  const baard = (z, gl) => (c, e) => {
    // lange, puntige keelveren
    for (let r = 0; r < 7; r++)
      for (let i = 0; i < 15; i++) {
        const t = i / 14,
          x = 116 + t * 78 + rr(-4, 4) + r * 3,
          y = 186 + r * 17 + t * 12 + rr(-4, 4);
        pluk(c, x, y, 1.75 - t * 0.55 + rr(-0.14, 0.14), rr(26, 42), hex(R() < 0.36 ? gl : z), 0.85, 2, 6, 0.12);
      }
  };
  const ravenbroek = (kl, gl) => c => {
    for (const [x, y] of [
      [330, 494],
      [280, 480]
    ])
      for (let i = 0; i < 100; i++) {
        const q = R();
        pluk(c, x + rr(-28, 26) * (1 - q * 0.5), y + q * 40, 1.65 + rr(-0.25, 0.25), rr(22, 36), hex(R() < 0.24 ? gl : kl), 0.85, 1, 4, 0.2);
      }
  };
  Object.assign(SOORT.raaf.kleed, {
    m: zwart('#17171c', {
      glans: '#4d5a86',
      glans2: '#5a4d80',
      g: 0.22,
      iris: '#2c1d18',
      ring: '#34363e',
      vr: '#3f4a70',
      snavel: ['#3a3a42', '#121215'],
      borstel: '#1c1c22',
      na: baard('#17171c', '#2a3047'),
      over: ravenbroek('#17171c', '#2a3047')
    }),
    j: zwart('#24211e', {
      glans: '#544f48',
      g: 0.12,
      dons: 1.1,
      iris: '#77808a',
      ring: '#4b463f',
      vr: '#474139',
      snavel: ['#4b4845', '#232120'],
      mondhoek: '#e0a090',
      na: baard('#24211e', '#4a443c'),
      over: ravenbroek('#24211e', '#474139')
    })
  });
  /* ---------- houtsnip ---------- */
  const SM = SNIP.kleed.m,
    SG = SNIP.geo,
    KRUINH = [
      [214, 188],
      [236, 170],
      [262, 164],
      [290, 174],
      [312, 200],
      [330, 232],
      [306, 224],
      [284, 200],
      [252, 188],
      [226, 198]
    ],
    ONDERH = [
      [222, 266],
      [262, 258],
      [312, 290],
      [330, 340],
      [340, 400],
      [420, 446],
      [520, 462],
      [600, 456],
      [540, 494],
      [470, 518],
      [396, 524],
      [328, 504],
      [276, 460],
      [246, 400],
      [234, 340]
    ];
  SOORT.houtsnip.kleed = {
    m: {
      ...SM,
      veld: velden(SG, {
        kruin: '#c39a63',
        nek: '#b88e5c',
        wang: '#d9ba86',
        hals: '#c9a573',
        borst: '#cbaa78',
        rug: '#7a5230',
        flank: '#dcc396',
        buik: '#dcc598',
        stuit: '#94602f'
      }),
      snavel: ['#c09a78', '#8c6a50'],
      poot: '#c3a08c',
      oog: { iris: '#1c100a', om: '#6b4f33', ring: '#eddcb8', ringa: 0.9, ringw: 1.8 },
      staart: { kl: '#3a271a', rand: '#d9d2c4', buiten: '#7d4f2a', kleurT: t => (t > 0.88 ? hex('#ded6c6') : null) },
      w: { ...gewoon('#a06c3c', '#5a3a22', '#dbb67c', { hand: { links: '#4b3524', rechts: '#33241a', rand: '#a87846', randdik: 0.2 } }), flank: 0.6 },
      na: (c, e) => {
        // dunne donkere golfjes over de hele onderkant
        bj(c, ONDERH, {
          kl: '#6b4729',
          romp: SOORT.houtsnip.romp,
          n: 210,
          stap: 15,
          br: 22,
          dik: 3.6,
          bol: 3,
          pijl: 2,
          richting: e.richting,
          a: 0.62
        });
        // drie brede dwarsbanden op de kruin
        for (const P of [
          [
            [226, 176],
            [234, 184],
            [242, 196]
          ],
          [
            [254, 162],
            [264, 172],
            [270, 188]
          ],
          [
            [284, 168],
            [292, 182],
            [296, 200]
          ],
          [
            [306, 190],
            [310, 204],
            [306, 220]
          ]
        ])
          veeg(c, P, 6.4, 420, '#2f1e13', 0.86, 9, 1.1);
        for (const P of [
          [
            [241, 168],
            [250, 180],
            [256, 194]
          ],
          [
            [272, 164],
            [280, 176],
            [284, 194]
          ],
          [
            [298, 180],
            [302, 194],
            [300, 212]
          ]
        ])
          veeg(c, P, 2, 130, '#e3c088', 0.8, 8, 1);
        // streep van snavel naar oog en een streep over de wang
        veeg(
          c,
          [
            [206, 230],
            [230, 222],
            [254, 214]
          ],
          2.8,
          170,
          '#3f2918',
          0.8,
          9
        );
        veeg(
          c,
          [
            [222, 250],
            [250, 246],
            [284, 240]
          ],
          2.4,
          140,
          '#5a3c24',
          0.7,
          9
        );
      },
      over: c => {
        // schutkleur als dood blad: roest, zwart en zilvergrijs
        dekveren(c, SG, {
          lang: 54,
          br: 14,
          rijen: 7,
          v: [-44, 42],
          kl: () => {
            const p = rr(0, 6),
              q = R();
            return [
              q < 0.24 ? '#2c1d14' : '#7d4d27',
              q < 0.24 ? '#a5622e' : '#d8b886',
              0.2,
              t => (Math.sin(t * 17 + p) > 0.35 ? hex('#2f1f15') : Math.sin(t * 17 + p) < -0.75 ? hex('#c98b4c') : null)
            ];
          }
        });
        const { s, t } = SG,
          L = Math.hypot(t[0] - s[0], t[1] - s[1]),
          ux = (t[0] - s[0]) / L,
          uy = (t[1] - s[1]) / L;
        for (const v of [-28, 14])
          for (let u = 0.66; u > 0; u -= 0.072) {
            const x = s[0] + ux * u * L - uy * v,
              y = s[1] + uy * u * L + ux * v,
              h = Math.atan2(uy, ux) - 0.02;
            pen(c, [x, y], [x + Math.cos(h) * 50, y + Math.sin(h) * 50], 1, 9, {
              links: hex('#c9b89c'),
              rechts: hex('#4a301d'),
              rand: hex('#e2d6bf'),
              randr: hex('#7a5232'),
              randdik: 0.26,
              punt: 0.5,
              spits: 1.4,
              schaduw: 0.28
            });
          }
      }
    }
  };
  {
    const J = SNIP.kleed.j,
      G2 = { s: [390, 340], t: [540, 430], b: [430, 520], h: [298, 300], n: [316, 390] };
    SOORT.houtsnip.kleed.j = {
      ...J,
      veld: velden(G2, {
        kruin: '#c08a52',
        nek: '#d6ae78',
        wang: '#e6c894',
        hals: '#e0be88',
        borst: '#e4c591',
        rug: '#b67c46',
        flank: '#dcb67e',
        buik: '#ead2a6'
      }),
      vlek: [],
      snavel: ['#b98f74', '#8a6754'],
      poot: '#c0a08e',
      na: (c, e) => {
        // brede roestbruine banen in zandkleurig dons
        for (const [P, w, n] of [
          [
            [
              [252, 286],
              [280, 258],
              [316, 254],
              [346, 272]
            ],
            8,
            520
          ],
          [
            [
              [372, 336],
              [430, 350],
              [500, 386],
              [546, 430]
            ],
            13,
            1100
          ],
          [
            [
              [362, 384],
              [420, 402],
              [480, 436],
              [520, 476]
            ],
            11,
            900
          ],
          [
            [
              [330, 350],
              [336, 396],
              [352, 436]
            ],
            8,
            420
          ]
        ])
          veeg(c, P, w, n, '#8a4f28', 0.62, 20, 1);
        veeg(
          c,
          [
            [244, 322],
            [264, 314],
            [282, 312]
          ],
          3,
          120,
          '#4b2c18',
          0.8,
          9
        );
        veeg(
          c,
          [
            [258, 344],
            [290, 338],
            [318, 346]
          ],
          3,
          130,
          '#6b4022',
          0.7,
          9
        );
        void e;
      }
    };
  }
  /* ---------- fluiter ---------- */
  const FN = FT.kleed.m;
  const fluit = o => ({
    ...FN,
    dons: o.dons || 0.92,
    veld: deelveld({ kruin: o.rug, nek: o.rug, rug: o.rug, stuit: o.stuit, keel: o.keel, borst: o.borst, flank: o.flank, buik: '#fbfaf4' }),
    vlek: [[FN.vlek[0][0], o.brauw, 4, 0.98], FN.vlek[1], [FN.vlek[2][0], o.wang, 8, 0.8]],
    onder: '#f8f6ec',
    mondhoek: o.mondhoek,
    w: gewoon(mixh(o.rug, '#6e6a44', 0.5), '#4d4a36', o.rand, { hand: { links: '#4d4a38', rechts: '#36342a', rand: o.rand, randdik: 0.18 } })
  });
  Object.assign(SOORT.fluiter.kleed, {
    m: fluit({
      rug: '#86974a',
      stuit: '#97aa4c',
      keel: '#f3e04c',
      borst: '#f6f0bd',
      flank: '#fbfaf2',
      brauw: '#f3df4e',
      wang: '#e4d85c',
      rand: '#bccb5a'
    }),
    j: fluit({
      dons: 1.06,
      rug: '#8b9b54',
      stuit: '#99a85a',
      keel: '#f2e790',
      borst: '#f5f0c6',
      flank: '#f7f4e8',
      brauw: '#efe392',
      wang: '#d9d492',
      rand: '#c0c680',
      mondhoek: '#f0cf5a'
    })
  });
  /* ---------- spechten ---------- */
  const fijn = (c, e, kl, n, vak, lang) => {
    // losse, dunne lengtestreepjes die niet te dicht bij elkaar staan
    const P = [];
    for (let i = 0; i < 9000 && P.length < n * 0.24; i++) {
      const x = rr(vak[0], vak[2]),
        y = rr(vak[1], vak[3]);
      if (e.M.in(x, y) < 0.9 || P.some(p => Math.hypot((p[0] - x) * 1.5, (p[1] - y) * 0.7) < 13)) continue;
      P.push([x, y]);
      const [a, b] = e.richting(x, y);
      for (let j = 0; j < 4; j++)
        pluk(c, x + rr(-1, 1), y + rr(-2, 2), Math.atan2(b, a) + rr(-0.06, 0.06), rr(0.8, 1.2) * lang, hex(kl), 0.42, 0.8, 2, 0.1);
    }
  };
  const PETK = [
    [262, 106],
    [286, 86],
    [322, 78],
    [354, 92],
    [366, 116],
    [346, 118],
    [320, 104],
    [290, 102],
    [270, 112]
  ];
  const kleine = o => {
    const k = specht(o.z, o.wit, o.buik, o.buik, { dof: o.dof, dons: o.dons, iris: '#4a261a', vlek: o.pet });
    k.onder = o.buik;
    k.na = (c, e) => {
      // fijne streepjes op borst en flank
      fijn(c, e, o.streep, 300, [250, 262, 344, 500], 11);
    };
    k.over = c => {
      // zwart-witte ladder over de rug in plaats van een witte schoudervlek
      for (let i = 0; i < 9; i++) {
        const y = 222 + i * 25;
        const x0 = 340 + i * 5,
          x1 = Math.min(436, 398 + i * 8) - Math.max(0, i - 5) * 9;
        for (let j = 0; j < 190; j++) {
          const t = R();
          const b = Math.sin(Math.PI * klem(0.1 + t * 0.85)) * 5;
          pluk(
            c,
            x0 + (x1 - x0) * t + rr(-3, 3),
            y - b + t * 13 + rr(-4, 4),
            1.3 + t * 0.2 + rr(-0.24, 0.24),
            rr(7, 12),
            hex(o.wit),
            0.8,
            1.1,
            4,
            0.2
          );
        }
      }
    };
    return k;
  };
  const ZPET = [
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
    '#1b1b20',
    3
  ];
  Object.assign(SOORT.kleinebontespecht.kleed, {
    m: kleine({ z: '#1b1b20', wit: '#f4f0e5', buik: '#ede3cd', dof: '#3c3c44', streep: '#4b3f34', pet: [ZPET, [PETK, '#d2362a', 4]] }),
    v: kleine({
      z: '#1c1c21',
      wit: '#f4f0e5',
      buik: '#ebe0c9',
      dof: '#3d3d45',
      streep: '#4b3f34',
      pet: [
        ZPET,
        [
          [
            [246, 134],
            [256, 112],
            [276, 96],
            [298, 92],
            [306, 104],
            [288, 112],
            [264, 122]
          ],
          '#ece0c6',
          4
        ]
      ]
    })
  });
  const ROODPET = [
    [250, 124],
    [264, 98],
    [292, 78],
    [330, 72],
    [362, 90],
    [384, 122],
    [392, 154],
    [374, 156],
    [354, 132],
    [324, 114],
    [290, 112],
    [262, 122]
  ];
  const midden = o => {
    const k = specht(o.z, o.wit, o.buik, o.anaal, { dof: o.dof, dons: o.dons, iris: o.iris, vlek: [] });
    const [, wang, nek, streep, voorh, stuit] = k.vlek;
    // zwarte halsstreep die de snavel en het achterhoofd niet raakt
    const HALS = [
      [304, 178],
      [330, 184],
      [350, 196],
      [356, 216],
      [346, 244],
      [330, 272],
      [310, 264],
      [312, 228],
      [300, 204]
    ];
    k.vlek = [
      [wang[0].concat(), o.wit, 3],
      [
        [
          [248, 158],
          [280, 168],
          [320, 182],
          [360, 168],
          [384, 160],
          [396, 190],
          [380, 200],
          [340, 196],
          [300, 196],
          [262, 186]
        ],
        o.wit,
        4
      ],
      nek,
      voorh,
      [HALS, o.z, 4],
      [ROODPET, (x, y) => mix(hex(o.rood), hex(o.rood2), klem((y - 80) / 70)), 3],
      [stuit[0], o.anaal, 16, 0.85]
    ];
    void streep;
    k.veld = k.veld.map(([x, y, kl, w]) => (y > 430 && x < 330 ? [x, y, o.roze, w] : [x, y, kl, w]));
    k.na = (c, e) => {
      fijn(c, e, o.streep, 380, [250, 262, 350, 500], 15);
      // rode kruinveren staan een beetje op
      for (let i = 0; i < 240; i++) {
        const t = R(),
          x = 262 + t * 118,
          y = 100 - Math.sin(t * 2.6) * 26 + t * 26;
        pluk(c, x, y, -0.5 + t * 1.5 + rr(-0.2, 0.2), rr(12, 20), hex(R() < 0.5 ? o.rood : o.rood2), 0.7, 1, 3, 0.2);
      }
    };
    return k;
  };
  Object.assign(SOORT.middelstebontespecht.kleed, {
    m: midden({
      z: '#1c1c21',
      wit: '#f4efe3',
      buik: '#f0e2bd',
      roze: '#eebfa6',
      anaal: '#e58f80',
      dof: '#3d3d45',
      iris: '#8a2c1f',
      rood: '#d8382c',
      rood2: '#b9251f',
      streep: '#3a2f28'
    }),
    j: midden({
      dons: 1.06,
      z: '#2a2726',
      wit: '#ebe4d4',
      buik: '#e9dcbf',
      roze: '#ead0b8',
      anaal: '#e6b3a2',
      dof: '#4b4642',
      iris: '#4a2b20',
      rood: '#c25a4a',
      rood2: '#a3463a',
      streep: '#5a4b3e'
    })
  });
  Object.assign(HULP6, { fluit33: fluit });
}
