// Tweeëntwintigste groep, winterse eenden: smient, tafeleend, pijlstaart, krakeend en bergeend.
// Achtergrond: een plas in de vroege ochtend, met nevel boven het water en knotwilgen in de verte.
function ochtend(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.42;
  zaad = 227;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#cfd8dc'],
    [0.5, '#ecdfd2'],
    [1, '#f6d9b8']
  ]);
  const zon = c.createRadialGradient(B * 0.68, h * 0.72, 0, B * 0.68, h * 0.72, B * 0.5);
  zon.addColorStop(0, 'rgba(255,240,206,1)');
  zon.addColorStop(0.12, 'rgba(255,232,190,.85)');
  zon.addColorStop(1, 'rgba(255,232,190,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h);
  // knotwilgen en een bosrand, vervaagd door de nevel
  c.lineCap = 'round';
  c.filter = `blur(${7 * s}px)`;
  for (let i = 0; i < 60; i++) {
    c.fillStyle = css(hex(['#a9b0a0', '#b9b8a4', '#9fa79a'][(R() * 3) | 0]), rr(0.2, 0.5));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, h - rr(2, 22) * s, rr(20, 60) * s, rr(8, 22) * s, 0, 0, 7);
    c.fill();
  }
  for (const [x, m] of [
    [90, 1.1],
    [196, 0.8],
    [420, 0.7],
    [600, 0.95],
    [736, 1.2]
  ]) {
    c.filter = `blur(${4.6 * s}px)`;
    c.strokeStyle = 'rgba(122,114,98,.5)';
    c.lineWidth = 11 * m * s;
    c.beginPath();
    c.moveTo(x * s, h);
    c.lineTo(x * s, h - 56 * m * s);
    c.stroke();
    for (let i = 0; i < 17; i++) {
      const a = -1.57 + (i / 16 - 0.5) * 2.1 + rr(-0.1, 0.1),
        l = rr(40, 66) * m;
      c.strokeStyle = 'rgba(132,120,98,.42)';
      c.lineWidth = 2.6 * m * s;
      c.beginPath();
      c.moveTo(x * s, h - 58 * m * s);
      c.lineTo((x + Math.cos(a) * l) * s, h - (58 * m - Math.sin(a) * l) * s);
      c.stroke();
    }
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#ecd2b4'],
    [0.2, '#c9c6b8'],
    [0.55, '#9fb3b4'],
    [1, '#74929a']
  ]);
  // nevel, die ook de horizon verzacht
  c.filter = `blur(${8 * s}px)`;
  c.fillStyle = 'rgba(247,226,200,.85)';
  c.fillRect(-40, h - 7 * s, B + 80, 15 * s);
  c.filter = `blur(${16 * s}px)`;
  for (let i = 0; i < 26; i++) {
    c.fillStyle = `rgba(255,246,232,${rr(0.14, 0.4)})`;
    c.beginPath();
    c.ellipse(rr(-60, 860) * s, h + rr(-14, 34) * s, rr(80, 200) * s, rr(5, 15) * s, 0, 0, 7);
    c.fill();
  }
  c.save();
  c.beginPath();
  c.rect(0, h + 6 * s, B, H2);
  c.clip();
  c.filter = `blur(${2.6 * s}px)`;
  for (let i = 0; i < 230; i++) {
    const y = R() ** 1.4,
      l = (20 + y * 120) * rr(0.5, 1.2),
      x = R() < 0.45 ? 544 + rr(-1, 1) * (50 + y * 190) : rr(-20, 820);
    c.fillStyle = R() < 0.62 ? `rgba(255,238,208,${rr(0.1, 0.42)})` : `rgba(66,94,104,${rr(0.05, 0.17)})`;
    c.beginPath();
    c.ellipse(x * s, h + (10 + y * (H2 / s - h / s)) * s, l * s, (1 + y * 3.6) * s, 0, 0, 7);
    c.fill();
  }
  c.restore();
  c.filter = 'none';
  return k;
}
{
  const { lijf, golfjes, spiegelw, FLANK, kuiken, KLEINBEK, gevlekt } = HULP6,
    WE = SOORT.wildeeend;
  // hals en kop hoger: punten boven de borst schuiven mee
  const hoger = f => ({
      p: ([x, y, ...r]) => [x, y < 350 ? 350 - (350 - y) * f : y, ...r],
      d: (350 - 250) * (f - 1)
    }),
    rek = (V, f) => {
      const { p, d } = hoger(f),
        s = ([x, y]) => [x, y - d];
      return {
        romp: V.romp.map(p),
        oog: [V.oog[0], p(V.oog)[1], V.oog[2]],
        boven: V.boven.map(s),
        beneden: V.beneden.map(s),
        mond: V.mond.map(s),
        basis: [V.basis[0], V.basis[1] - d, V.basis[2] - d],
        richt: V.richt.map(p)
      };
    },
    plas = (riet = {}) => ({
      decor: ochtend,
      zit: c => {
        rietkant(
          c,
          riet.L || [
            [700, 190, 10, 14],
            [738, 110, 11, 24],
            [774, 230, 10, 10],
            [26, 240, 10, -8],
            [62, 330, 8, -14]
          ],
          520
        );
        rimpels(c, 440, 580, 60);
      },
      voor: c => {
        spiegel(c, 562, { lijf: [176, 706], midden: [430, 300] });
        if (riet.blad) {
          plomp(c, 92, 712, 56, 0.3, '#8f9a5a');
          plomp(c, 712, 708, 64, 2.8, '#a09a56');
        }
      }
    });
  const pennen = (c, S, q, L) => {
    const a = q(S.staart.kl),
      r = q(S.staart.rand);
    for (const [x0, y0, x, y, b, bo, f = 1] of L)
      pen(c, [x0, y0], [x, y], bo, b, {
        links: a.map(v => v * f),
        rechts: a.map(v => v * 0.86 * f),
        rand: r,
        randr: r,
        randdik: 0.24,
        punt: 0.5,
        spits: 1.3,
        begin: 0.12,
        schaduw: 0.34
      });
  };
  Object.assign(SOORT, {
    smient: { ...WE, ...KLEINBEK(0.66), ...plas(), kleed: {} },
    tafeleend: { ...WE, ...KLEINBEK(0.94), ...plas({ blad: 1 }), staart: { ...WE.staart, naar: [742, 462], dik: 1.1 }, kleed: {} },
    pijlstaart: {
      ...WE,
      ...rek({ ...WE, ...KLEINBEK(0.86) }, 1.3),
      ...plas({
        L: [
          [718, 230, 10, 14],
          [770, 300, 10, 10],
          [26, 240, 10, -8],
          [62, 330, 8, -14]
        ]
      }),
      staartf: (c, S, q) => {
        pennen(c, S, q, [
          [630, 470, 744, 474, 13, 3, 0.9],
          [630, 462, 758, 456, 13, 2, 0.95],
          [630, 456, 756, 440, 13, 0]
        ]);
        if (S.pijl)
          pennen(c, { staart: { kl: '#1d1d20', rand: '#3a3a40' } }, q, [
            [640, 452, 764, 384, 9, 5],
            [640, 446, 768, 360, 8, 6, 1.15]
          ]);
      },
      kleed: {}
    },
    krakeend: { ...WE, ...KLEINBEK(0.88), ...plas({ blad: 1 }), kleed: {} },
    bergeend: { ...WE, ...rek({ ...WE, ...KLEINBEK(0.9) }, 1.16), ...plas(), kleed: {} }
  });
  const KOP = [
      [150, 150],
      [320, 150],
      [322, 322],
      [250, 332],
      [186, 322],
      [150, 290]
    ],
    KONT = [
      [598, 470],
      [628, 438],
      [690, 444],
      [712, 460],
      [690, 498],
      [640, 540],
      [596, 556]
    ],
    KRANS = [
      [566, 480],
      [604, 470],
      [616, 500],
      [600, 552],
      [560, 566]
    ],
    BORST = [
      [180, 322],
      [250, 334],
      [312, 326],
      [328, 368],
      [300, 424],
      [252, 480],
      [204, 546],
      [160, 540],
      [140, 480],
      [146, 420]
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
    ],
    RUG = [
      [290, 372],
      [400, 390],
      [560, 408],
      [640, 424],
      [600, 440],
      [440, 420],
      [300, 410]
    ];
  // grijze flank die over de vleugelrand valt
  const zijde = (c, kl, golf, a = 0.42) => {
      veren(c, ZIJ, kl, [0.99, 0.08], { lang: 22, aantal: 2300, a: 0.74 });
      if (golf) golfjes(c, ZIJ, golf, 900, a);
    },
    schouder = (c, L, n = 9, y0 = 398) => {
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1),
          [a, b, r] = L[i % L.length];
        pen(c, [330 + t * 96, y0 + t * 20], [470 + t * 116, y0 + 42 + t * 22 + (i % 3) * 9], 4, 8.4, {
          links: hex(a),
          rechts: hex(b),
          rand: hex(r),
          randr: hex(r),
          randdik: 0.2,
          punt: 0.26,
          spits: 1.1,
          schaduw: 0.3
        });
      }
    },
    spikkel = (c, e, vak, kl, n, r, a = 0.8) => {
      for (let i = 0, t = 0; i < n && t < n * 12; t++) {
        const x = rr(vak[0], vak[2]),
          y = rr(vak[1], vak[3]);
        if (e.M.in(x, y) < 0.6 || Math.hypot(x - 216, y - 222) < 16) continue;
        i++;
        c.fillStyle = css(hex(kl), a * rr(0.6, 1));
        c.beginPath();
        c.ellipse(x, y, r * rr(0.7, 1.2), r * rr(0.9, 1.5), 0.4, 0, 7);
        c.fill();
      }
    };
  /* ---------- smient ---------- */
  Object.assign(SOORT.smient.kleed, {
    m: {
      dons: 0.84,
      veld: lijf({ kop: '#9c4a2a', borst: '#cb9a92', rug: '#adacaa', flank: '#bdbcb8', stuit: '#1f2022' }),
      vlek: [
        [KOP, (x, y) => mix(hex('#a34d2b'), hex('#7f3820'), klem((y - 230) / 100)), 3, 1],
        [
          [
            [162, 246],
            [166, 206],
            [186, 174],
            [220, 156],
            [256, 158],
            [262, 172],
            [234, 186],
            [208, 202],
            [192, 226],
            [184, 250]
          ],
          '#efd28c',
          4,
          1
        ],
        [BORST, (x, y) => mix(hex('#cf9d95'), hex('#dcc0b4'), klem((y - 460) / 90)), 6, 1],
        [KRANS, '#f7f4ec', 5, 1],
        [KONT, '#1f2022', 4, 1]
      ],
      na: (c, e) => {
        golfjes(c, FLANK, '#6a6a69', 1500, 0.4);
        golfjes(c, RUG, '#6a6a69', 640, 0.4);
        spikkel(c, e, [176, 200, 290, 300], '#4f2417', 60, 1.5, 0.5);
      },
      over: c => {
        zijde(c, '#c0bfbb', '#6a6a69');
        schouder(c, [
          ['#b5b4b1', '#9b9a98', '#e9e7e0'],
          ['#3a3a3b', '#2a2a2c', '#f1efe8']
        ]);
      },
      onder: '#1f2022',
      snavel: ['#8fa9ba', '#5f7a8e'],
      punt: '#1c1e22',
      borstel: '#c98a5a',
      oog: { om: '#6f3320', iris: '#2c1a14', ring: '#b9683f' },
      wingschaduw: 0.3,
      w: spiegelw('#b4b3b0', '#4a4542', '#d9d7d0', '#2b6a50', {
        klein: { links: '#f4f2ea', rechts: '#dedcd4', rand: '#ffffff', randdik: 0.2 },
        midden: { links: '#f6f4ec', rechts: '#e2e0d8', rand: '#ffffff', randdik: 0.2 }
      }),
      staart: { kl: '#4b4a4b', rand: '#d6d3ca', buiten: '#6b6a69' }
    },
    v: {
      ...gevlekt({
        kop: '#ae8762',
        kruin: '#5d4532',
        borst: '#a87d5c',
        rug: '#74583f',
        flank: '#b07f59',
        stuit: '#83664c',
        donker: '#6a4a32',
        licht: '#cda680',
        dek: '#6e553f',
        spiegel: '#4b5a50',
        snavel: ['#8ea2b0', '#61778a'],
        ondersnavel: ['#8ea2b0', '#61778a'],
        punt: '#1c1e22',
        onderpunt: '#1c1e22',
        oa: 0.35,
        iris: '#2c1a14',
        maat: 24
      })
    },
    j: kuiken({
      kl: k => (parseInt(k.slice(1, 3), 16) > 0x99 ? '#cf9a5e' : '#5a3f2a'),
      streep: '#4b3322',
      vlek: '#e0b67c',
      snavel: ['#7f8c96', '#56636e'],
      punt: '#33383d',
      borstel: '#c18a50',
      ring: '#a5743f',
      bek: {}
    })
  });
  /* ---------- tafeleend ---------- */
  Object.assign(SOORT.tafeleend.kleed, {
    m: {
      dons: 0.82,
      veld: lijf({ kop: '#8f3a22', borst: '#1c1b1d', rug: '#c4c4c2', flank: '#d0d0cd', stuit: '#1c1b1e' }),
      vlek: [
        [KOP, (x, y) => mix(hex('#a04427'), hex('#6f2a1a'), klem((x - 190) / 130) * 0.6 + klem((y - 260) / 80) * 0.4), 3, 1],
        [
          [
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
          '#1b1a1c',
          4,
          1
        ],
        [KONT, '#1c1b1e', 5, 1]
      ],
      na: c => {
        golfjes(c, FLANK, '#7f7f7e', 1700, 0.42);
        golfjes(c, RUG, '#7f7f7e', 760, 0.42);
      },
      over: c => zijde(c, '#d1d1ce', '#7f7f7e'),
      onder: '#1c1b1e',
      snavel: ['#a9bccb', '#7d96aa'],
      punt: '#1b1c20',
      borstel: '#6f2c1b',
      oog: { om: '#5f2417', iris: '#e0401f', ring: '#b3553a' },
      wingschaduw: 0.3,
      w: spiegelw('#c3c3c1', '#8b8b8a', '#dddcd8', '#b9bab9', {
        midden: { links: '#c6c6c4', rechts: '#b4b4b2', rand: '#dad9d5', randdik: 0.14 },
        groot: { links: '#c0c0be', rechts: '#aeaead', rand: '#d6d5d1', randdik: 0.14 },
        tert: { links: '#bfbfbd', rechts: '#a9a9a8', rand: '#d9d8d4', randr: '#d9d8d4', randdik: 0.12 }
      }),
      staart: { kl: '#3a393b', rand: '#6a696b', buiten: '#3a393b' }
    },
    v: {
      dons: 0.84,
      veld: lijf({ kop: '#8b6a50', borst: '#735440', rug: '#8f877c', flank: '#a69b8d', stuit: '#5c4c40' }),
      vlek: [
        [
          [
            [170, 246],
            [184, 238],
            [202, 262],
            [240, 292],
            [240, 324],
            [206, 326],
            [180, 300]
          ],
          '#c3a88d',
          7,
          0.85
        ],
        [
          [
            [160, 212],
            [180, 178],
            [214, 160],
            [256, 164],
            [290, 192],
            [270, 206],
            [232, 194],
            [196, 200],
            [172, 222]
          ],
          '#654836',
          7,
          0.85
        ]
      ],
      na: (c, e) => {
        golfjes(c, FLANK, '#6f655a', 1100, 0.36);
        golfjes(c, RUG, '#665c51', 560, 0.36);
        // lichte streep achter het oog
        for (let i = 0; i < 110; i++) {
          const t = R();
          pluk(c, 230 + t * 48, 226 + t * 16 + rr(-2, 2), 0.35, rr(6, 10), hex('#d9c4aa'), 0.7 * (1 - t * 0.6), 0.6, 3, 0.2);
        }
        spikkel(c, e, [180, 380, 280, 540], '#55402f', 50, 2.4, 0.3);
      },
      over: c => zijde(c, '#a99e90', '#6f655a', 0.32),
      onder: '#6b5949',
      snavel: ['#6f7780', '#474e56'],
      punt: '#1e2024',
      borstel: '#a88c72',
      oog: { om: '#5f4738', iris: '#5a3420', ring: '#d9c4aa', ringa: 0.9 },
      wingschaduw: 0.32,
      w: spiegelw('#8d8478', '#6b6259', '#b3aa9c', '#a9a8a3'),
      staart: { kl: '#5b4d42', rand: '#85766a', buiten: '#5b4d42' }
    },
    j: kuiken({
      kl: k => (parseInt(k.slice(1, 3), 16) > 0x99 ? '#cdb06a' : '#5d4a32'),
      streep: '#4a3a26',
      vlek: '#e2cc84',
      snavel: ['#5f666c', '#3c4247'],
      punt: '#25272a',
      borstel: '#bd9f5c',
      ring: '#96793f',
      bek: {}
    })
  });
  /* ---------- pijlstaart ---------- */
  const { p: PP } = hoger(1.3),
    pp = P => P.map(PP);
  const pvrouw = gevlekt({
    kop: '#b99a74',
    kruin: '#6f5740',
    borst: '#b49672',
    rug: '#83694f',
    flank: '#bda17c',
    stuit: '#99805f',
    donker: '#67503a',
    licht: '#dcc6a0',
    dek: '#7c6449',
    spiegel: '#6f5a40',
    snavel: ['#7f8b96', '#566270'],
    ondersnavel: ['#7f8b96', '#566270'],
    punt: '#33383f',
    onderpunt: '#33383f',
    oa: 0.12,
    iris: '#2c1a14',
    maat: 25
  });
  Object.assign(SOORT.pijlstaart.kleed, {
    m: {
      pijl: 1,
      dons: 0.82,
      veld: lijf({ kop: '#5b3b29', borst: '#f6f3ea', rug: '#a3a3a1', flank: '#b9b9b6', stuit: '#1d1d20' }),
      vlek: [
        [pp(KOP), (x, y) => mix(hex('#64412c'), hex('#472c1e'), klem((x - 200) / 110)), 3, 1],
        [
          [
            [176, 332],
            [196, 306],
            [226, 300],
            [250, 276],
            [262, 236],
            [272, 186],
            [282, 176],
            [287, 200],
            [286, 250],
            [292, 296],
            [322, 340],
            [326, 384],
            [300, 430],
            [254, 484],
            [206, 552],
            [160, 546],
            [138, 480],
            [146, 410]
          ],
          '#f9f6ee',
          3,
          1
        ],
        [KRANS, '#ecdcae', 5, 1],
        [KONT, '#1d1d20', 4, 1]
      ],
      na: c => {
        golfjes(c, FLANK, '#5b5b5b', 1900, 0.42);
        golfjes(c, RUG, '#5b5b5b', 820, 0.42);
      },
      over: c => {
        zijde(c, '#bcbcb9', '#5b5b5b');
        schouder(
          c,
          [
            ['#232326', '#17171a', '#e9dfc0'],
            ['#ddd3b4', '#c5bb9c', '#f4ecd2'],
            ['#2b2b2e', '#1d1d20', '#cfcabb']
          ],
          11
        );
      },
      onder: '#1d1d20',
      snavel: ['#93a9ba', '#64798c'],
      punt: '#24262b',
      borstel: '#56372a',
      oog: { om: '#402719', iris: '#3a2418', ring: '#7c5640' },
      wingschaduw: 0.3,
      w: spiegelw('#a2a2a0', '#5a5653', '#cfcdc6', '#3d7355', {
        midden: { links: '#a5a5a3', rechts: '#8f8f8d', rand: '#c5c4c0', randdik: 0.18 },
        groot: { links: '#9c9c9a', rechts: '#888886', rand: '#b98a5c', randdik: 0.3 }
      }),
      staart: { kl: '#8d8c8a', rand: '#e2dfd6' }
    },
    v: { ...pvrouw, vlek: pvrouw.vlek.map(([P, ...r]) => [pp(P), ...r]), staart: { kl: '#8d7557', rand: '#e0cda8' } },
    j: kuiken({
      kl: k => (parseInt(k.slice(1, 3), 16) > 0x99 ? '#dcd5c2' : '#6b6152'),
      streep: '#544a3d',
      vlek: '#ece6d4',
      snavel: ['#7b858f', '#545e68'],
      punt: '#3a4047',
      borstel: '#c9c0aa',
      ring: '#a39a84',
      bek: {}
    })
  });
  SOORT.pijlstaart.kleed.j.staart = { kl: '#6b6152', rand: '#8a7f6d', ...SOORT.pijlstaart.kleed.j.staart };
  /* ---------- krakeend ---------- */
  const krabbel = (c, e, P, kl, n, r, a) =>
    bandjes(c, P, { kl, n, stap: r * 0.8, br: r, dik: r * 0.24, bol: r * 0.45, richting: e.richting, a, romp: SOORT.krakeend.romp });
  Object.assign(SOORT.krakeend.kleed, {
    m: {
      dons: 0.84,
      veld: lijf({ kop: '#ab9a82', borst: '#8b8884', rug: '#8c867d', flank: '#a5a29c', stuit: '#1e1e20' }),
      vlek: [
        [
          [
            [160, 212],
            [180, 176],
            [214, 160],
            [256, 162],
            [292, 188],
            [304, 236],
            [290, 268],
            [268, 226],
            [232, 202],
            [196, 204],
            [172, 224]
          ],
          '#7d6a54',
          8,
          0.8
        ],
        [KONT, '#1e1e20', 4, 1]
      ],
      na: (c, e) => {
        spikkel(c, e, [166, 170, 306, 318], '#5a4a3a', 330, 1.5, 0.5);
        krabbel(c, e, BORST, '#2f2d2e', 300, 13, 0.72);
        krabbel(c, e, BORST, '#efece4', 240, 11, 0.55);
        golfjes(c, FLANK, '#55524f', 1700, 0.5);
        golfjes(c, RUG, '#55524f', 600, 0.42);
      },
      over: c => {
        zijde(c, '#a8a59f', '#55524f', 0.5);
        schouder(c, [
          ['#a08d74', '#8a7860', '#d6c5a8'],
          ['#8f8a82', '#7c776f', '#c9c0b0']
        ]);
      },
      onder: '#1e1e20',
      snavel: ['#4f5257', '#2b2d31'],
      punt: '#1b1c1f',
      borstel: '#a3917a',
      oog: { om: '#6a5946', iris: '#2c1a14', ring: '#cbbba2' },
      wingschaduw: 0.3,
      w: spiegelw('#97918a', '#5d5852', '#c4beb4', '#f5f3ec', {
        midden: { links: '#8c4a2c', rechts: '#743a22', rand: '#a8674a', randdik: 0.16 },
        groot: { links: '#2b2a2b', rechts: '#1e1d1f', rand: '#4a4849', randdik: 0.12 },
        tert: { links: '#9b958d', rechts: '#847e76', rand: '#c4beb4', randr: '#c4beb4', randdik: 0.16 }
      }),
      staart: { kl: '#8b867e', rand: '#d5cfc3', buiten: '#a9a49b' }
    },
    v: gevlekt({
      kop: '#c1a985',
      kruin: '#5a4734',
      borst: '#ab8d66',
      rug: '#7a6248',
      flank: '#b89a72',
      stuit: '#8f7656',
      donker: '#574430',
      licht: '#dcc59c',
      dek: '#6f5a42',
      spiegel: '#f3f1ea',
      snavel: ['#6b6152', '#47403a'],
      ondersnavel: ['#dd8a44', '#b9682c'],
      punt: '#3b3732',
      onderpunt: '#c97a3a',
      oa: 0.5,
      iris: '#2c1a14',
      maat: 23
    }),
    j: kuiken({
      kl: k => (parseInt(k.slice(1, 3), 16) > 0x99 ? '#e2cd92' : '#5f4d38'),
      streep: '#4d3c2a',
      vlek: '#ecdba6',
      snavel: ['#8a6f5a', '#5f4b3d'],
      punt: '#4b3d33',
      borstel: '#d6bf82',
      ring: '#a68d55',
      bek: {}
    })
  });
  /* ---------- bergeend ---------- */
  const { p: PB } = hoger(1.16),
    pb = P => P.map(PB),
    BANDB = [
      [140, 392],
      [186, 372],
      [262, 372],
      [340, 384],
      [384, 398],
      [372, 432],
      [306, 440],
      [262, 474],
      [222, 510],
      [176, 508],
      [142, 470]
    ];
  const berg = o => ({
    dons: 0.8,
    veld: lijf({ kop: '#1d3a34', borst: '#f7f5ee', rug: '#f5f3ec', flank: '#f6f4ed', stuit: '#f2efe6' }),
    vlek: [
      [
        pb(KOP),
        (x, y) =>
          mix(mix(hex('#17302c'), hex('#2a6350'), klem(0.5 + Math.sin(x * 0.034 + y * 0.022) * 0.5)), hex('#26365c'), klem((y - 250) / 90) * 0.35),
        3,
        1
      ],
      [
        [
          [180, 320],
          [250, 330],
          [320, 322],
          [350, 366],
          [330, 392],
          [240, 384],
          [140, 398],
          [150, 360]
        ],
        '#faf8f2',
        3,
        1
      ],
      [BANDB, o.band, 5, 1],
      [
        [
          [200, 556],
          [300, 566],
          [460, 572],
          [560, 566],
          [500, 604],
          [330, 612],
          [226, 590]
        ],
        '#3a3532',
        5,
        0.92
      ]
    ],
    over: c => {
      veren(c, ZIJ, '#f8f6ef', [0.99, 0.08], { lang: 22, aantal: 2300, a: 0.76 });
      golfjes(c, ZIJ, '#d8d4c8', 200, 0.4);
      schouder(
        c,
        [
          ['#262a2b', '#17191b', '#3f4647'],
          ['#1f2324', '#141617', '#363c3d']
        ],
        9,
        392
      );
    },
    na: (c, e) => {
      golfjes(c, FLANK, '#d8d4c8', 320, 0.4);
      if (o.wit) spikkel(c, e, [168, 196, 196, 290], '#f4f1e8', 46, 2.2, 0.85);
    },
    onder: '#c98a5c',
    snavel: ['#d8402f', '#a82a22'],
    ondersnavel: ['#d8402f', '#a82a22'],
    punt: '#8c2a22',
    borstel: '#1f3f38',
    oog: { om: '#17302c', iris: '#3a2018', ring: '#2f5e50' },
    wingschaduw: 0.26,
    w: spiegelw('#f3f1ea', '#1d1f20', '#ffffff', '#2f7a58', {
      klein: { links: '#f8f6f0', rechts: '#e6e3da', rand: '#ffffff', randdik: 0.2 },
      midden: { links: '#f8f6f0', rechts: '#e6e3da', rand: '#ffffff', randdik: 0.2 },
      groot: { links: '#f4f2eb', rechts: '#dedbd1', rand: '#ffffff', randdik: 0.2 },
      tert: { links: '#b0602f', rechts: '#944b22', rand: '#cc8350', randr: '#cc8350', randdik: 0.14 }
    }),
    staart: { kl: '#f3f0e8', rand: '#ffffff', buiten: '#f3f0e8', kleurT: t => (t > 0.86 ? hex('#232425') : null) },
    schild: o.knobbel
      ? c => {
          // rode knobbel op de snavel van de man
          const [x, y] = [169, 236 - (350 - 250) * 0.16],
            g = c.createRadialGradient(x - 6, y - 8, 1, x, y, 24);
          g.addColorStop(0, '#ff9a80');
          g.addColorStop(0.4, '#df4632');
          g.addColorStop(1, '#a5281f');
          c.fillStyle = g;
          c.shadowColor = 'rgba(60,10,8,.4)';
          c.shadowBlur = 4 * K;
          c.beginPath();
          c.ellipse(x, y, 14, 17, 0.5, 0, 7);
          c.fill();
          c.shadowColor = 'transparent';
        }
      : undefined
  });
  Object.assign(SOORT.bergeend.kleed, {
    m: berg({ band: '#b9652f', knobbel: 1 }),
    v: berg({ band: '#c07a48', wit: 1 }),
    j: kuiken({
      kl: k => (parseInt(k.slice(1, 3), 16) > 0x99 ? '#f3f0e8' : '#4f4a47'),
      streep: '#3d3835',
      vlek: '#f6f3ea',
      snavel: ['#a08c8a', '#6d5d5c'],
      punt: '#75625f',
      borstel: '#e9e4da',
      ring: '#cfc8ba',
      bek: {}
    })
  });
  SOORT.bergeend.kleed.j.vlek = SOORT.casarca.kleed.j.vlek;
  Object.assign(HULP6, { pennen22: pennen, spikkel22: spikkel });
}
