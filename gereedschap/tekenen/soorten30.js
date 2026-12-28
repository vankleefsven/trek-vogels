// Dertigste groep, verstopt in het riet: roerdomp, purperreiger, waterral, snor en grote karekiet.
// Achtergrond: een rietkraag in de ochtendnevel.
function ochtendriet(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.6;
  zaad = 3011;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#f0e0c0'],
    [0.55, '#f7e6c0'],
    [1, '#efd9ae']
  ]);
  // lage zon in de nevel
  const zon = c.createRadialGradient(560 * s, h * 0.42, 0, 560 * s, h * 0.42, 330 * s);
  zon.addColorStop(0, 'rgba(255,250,226,.95)');
  zon.addColorStop(0.14, 'rgba(255,246,212,.8)');
  zon.addColorStop(1, 'rgba(255,240,200,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h);
  // drie lagen riet, van ver naar dichtbij
  for (const [n, top, w, vaag, kl, a] of [
    [150, 0.44, 3, 7, ['#d8c08c', '#cdb780', '#e0cb9c'], 0.55],
    [110, 0.3, 4, 5, ['#c0a566', '#b3a068', '#cbb27a'], 0.5],
    [60, 0.12, 5, 3.4, ['#a78c50', '#98905a', '#b89c60'], 0.42]
  ]) {
    c.filter = `blur(${vaag * s}px)`;
    for (let i = 0; i < n; i++) {
      const x = rr(-30, 830),
        y = h * (top + rr(0, 0.3)),
        b = rr(-22, 22);
      c.strokeStyle = css(hex(kl[(R() * 3) | 0]), a * rr(0.6, 1.2));
      c.lineWidth = w * rr(0.7, 1.4) * s;
      c.beginPath();
      c.moveTo(x * s, h + 6 * s);
      c.quadraticCurveTo((x + b * 0.2) * s, (y + h) / 2, (x + b) * s, y);
      c.stroke();
      if (R() < 0.5) {
        c.fillStyle = css(hex('#9c7a4c'), a);
        c.beginPath();
        c.ellipse((x + b) * s, y, w * 1.6 * s, w * 6 * s, b * 0.012, 0, 7);
        c.fill();
      }
    }
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#e6d3a8'],
    [0.35, '#c9c4a0'],
    [1, '#93a593']
  ]);
  c.save();
  c.beginPath();
  c.rect(0, h, B, H2);
  c.clip();
  c.filter = `blur(${7 * s}px)`;
  for (let i = 0; i < 80; i++) {
    c.fillStyle = css(hex(['#b39a5e', '#a08f58', '#c6b07a'][(R() * 3) | 0]), rr(0.1, 0.32));
    c.fillRect(rr(-10, 810) * s, h, rr(3, 9) * s, rr(40, 200) * s);
  }
  c.filter = `blur(${2.4 * s}px)`;
  for (let i = 0; i < 100; i++) {
    const t = R() ** 1.3;
    c.fillStyle = R() < 0.65 ? `rgba(255,250,228,${rr(0.14, 0.42)})` : `rgba(92,104,78,${rr(0.06, 0.18)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + (6 + t * 310) * s, (20 + t * 100) * rr(0.5, 1.2) * s, (0.8 + t * 3) * s, 0, 0, 7);
    c.fill();
  }
  c.restore();
  // nevel boven het water
  c.filter = `blur(${18 * s}px)`;
  for (let i = 0; i < 16; i++) {
    c.fillStyle = `rgba(255,247,226,${rr(0.18, 0.4)})`;
    c.beginPath();
    c.ellipse(rr(0, 800) * s, h + rr(-34, 20) * s, rr(90, 220) * s, rr(8, 22) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { rietz15, rietlijn, reiger6 } = HULP6,
    BR = SOORT.blauwereiger,
    ZR = SOORT.grotezilverreiger,
    WH = SOORT.waterhoen,
    KK = SOORT.karekiet;
  const lijnen = (c, P, w, n, kl, a, l = 9, d = 0.8) => {
    const u = lijn(P, 0, 30);
    for (let i = 0; i < n; i++) {
      const j = (R() * (u.length - 2)) | 0;
      pluk(
        c,
        u[j][0] + rr(-w, w) * 0.7,
        u[j][1] + rr(-w, w) * 0.7,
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
  // snavel vanaf de basis korter of dikker maken, en verschuiven
  const snav = (V, [bx, by], f, g, dx = 0, dy = 0) => {
    const q = ([x, y]) => [bx + (x - bx) * f + dx, by + (y - by) * g + dy];
    return {
      boven: V.boven.map(q),
      beneden: V.beneden.map(q),
      mond: V.mond.map(q),
      basis: [V.basis[0] + dx, by + (V.basis[1] - by) * g + dy, by + (V.basis[2] - by) * g + dy]
    };
  };
  const DOMP = [
    [148, 152],
    [158, 128],
    [184, 112],
    [220, 110],
    [252, 122],
    [280, 150],
    [302, 190],
    [324, 226],
    [356, 254],
    [402, 272],
    [454, 300],
    [506, 342],
    [556, 392],
    [594, 440],
    [608, 466],
    [586, 488],
    [530, 494],
    [460, 490],
    [390, 478],
    [332, 456],
    [282, 424],
    [240, 380],
    [210, 328],
    [195, 280],
    [188, 234],
    [182, 198],
    [168, 180]
  ];
  Object.assign(SOORT, {
    roerdomp: {
      ...BR,
      ...snav(BR, [162, 134], 0.8, 1, 0, 28),
      decor: ochtendriet,
      romp: DOMP,
      oog: [187, 145, 8],
      staart: { van: [556, 462], naar: [640, 512], dik: 1.5 },
      poot: '#9aa564',
      kleed: {}
    },
    purperreiger: { ...ZR, decor: ochtendriet, poot: '#a98a4a', kleed: {} },
    waterral: {
      ...WH,
      decor: ochtendriet,
      oog: [199, 170, 8.6],
      boven: [
        [62, 232],
        [82, 212],
        [112, 194],
        [146, 181],
        [162, 180],
        [167, 191],
        [160, 200],
        [122, 208],
        [90, 222]
      ],
      beneden: [
        [67, 232.4],
        [91, 222.6],
        [122, 208.6],
        [160, 201],
        [159, 210],
        [128, 216],
        [98, 227]
      ],
      mond: [
        [64, 232],
        [91, 222.4],
        [122, 208.4],
        [170, 197]
      ],
      basis: [161, 181, 211],
      staart: { van: [566, 340], naar: [660, 288], dik: 1.1 },
      band: '#a8745c',
      kleed: {}
    },
    snor: { ...KK, ...snav(KK, [150, 158], 0.94, 0.96), decor: ochtendriet, poot: '#a5886e', kleed: {} },
    groterekarekiet: { ...KK, ...snav(KK, [150, 158], 1.12, 1.3), decor: ochtendriet, poot: '#8d7f76', kleed: {} }
  });
  /* ---------- roerdomp ---------- */
  const domp = o => {
    const k = reiger6({
      kruin: o.kruin,
      kop: o.kop,
      hals: o.hals,
      rug: o.rug,
      buik: o.buik,
      streep: o.streep,
      sa: 0,
      pluim: o.pluim,
      kuif: [],
      snavel: o.snavel,
      punt: '#6f6a48',
      om: '#8e9a5a',
      ring: '#b5b878',
      slag: '#6d4c2c',
      vr: o.rand,
      duim: o.duim,
      poot: '#9aa564'
    });
    k.dons = 1.1;
    k.vlek = [
      [
        [
          [160, 124],
          [184, 108],
          [222, 106],
          [256, 122],
          [284, 154],
          [270, 158],
          [240, 138],
          [206, 126],
          [172, 128]
        ],
        o.pet,
        5,
        0.94
      ]
    ];
    // brede bruine strepen langs de voorkant van de hals, met lichte banen ertussen
    k.na = c => {
      for (const [P, w, n] of [
        [
          [
            [190, 214],
            [200, 280],
            [226, 350],
            [270, 420],
            [320, 458]
          ],
          5,
          560
        ],
        [
          [
            [208, 214],
            [222, 280],
            [252, 344],
            [298, 404],
            [350, 446]
          ],
          5,
          560
        ],
        [
          [
            [230, 220],
            [246, 280],
            [280, 336],
            [330, 390],
            [390, 440]
          ],
          4.4,
          460
        ]
      ])
        lijnen(c, P, w, n, o.streep, 0.62, 17, 1);
      // fijne donkere golfjes op hals en flank
      const inn = stuk(DOMP);
      for (let i = 0, t = 0; i < 620 && t < 9000; t++) {
        const x = rr(200, 580),
          y = rr(150, 480);
        if (!inn(x, y)) continue;
        i++;
        const a = x < 300 ? -0.55 : -0.95;
        const l = rr(5, 10);
        pluk(c, x - Math.cos(a) * l * 0.5, y - Math.sin(a) * l * 0.5, a + rr(-0.35, 0.35), l, hex(o.donker), rr(0.3, 0.62), 1.1, 3, 0.2);
      }
    };
    k.borstel = o.kop;
    k.wingschaduw = 0.36;
    k.w = gewoon(o.dek, o.slagkl, o.rand, {
      groot: { links: o.dek, rechts: mixh(o.dek, '#3a2415', 0.3), rand: o.rand, randdik: 0.18 },
      hand: { links: '#a5713c', rechts: '#7b4f28', rand: '#c99a5c', randdik: 0.16 },
      duim: { links: o.dek, rand: o.rand }
    });
    k.over = (c, e) => {
      // losse borstveren
      for (let i = 0; i < 15; i++) {
        const t = i / 14;
        pen(c, [214 + t * 60, 322 + t * 66], [240 + t * 72 + rr(-6, 6), 400 + t * 66 + rr(-8, 8)], rr(-6, 6), 8, {
          links: hex(o.pluim),
          rechts: hex(mixh(o.pluim, '#7a5630', 0.3)),
          rand: hex('#f3e2bb'),
          randdik: 0.14,
          punt: 0.2,
          spits: 1.1,
          schaduw: 0.2
        });
        lijnen(
          c,
          [
            [216 + t * 60, 330 + t * 66],
            [228 + t * 66, 366 + t * 66],
            [238 + t * 72, 392 + t * 66]
          ],
          1.6,
          40,
          o.streep,
          0.6,
          10
        );
      }
      for (const P of [
        [
          [262, 380],
          [318, 430],
          [390, 462],
          [450, 474]
        ],
        [
          [290, 376],
          [344, 420],
          [410, 448],
          [476, 462]
        ],
        [
          [318, 380],
          [380, 416],
          [450, 438],
          [510, 452]
        ]
      ])
        lijnen(c, P, 4, 300, o.streep, 0.5, 15, 1);
      // grillige donkere vlekken op rug en vleugel
      const inn = stuk([
        [320, 262],
        [400, 276],
        [470, 312],
        [540, 376],
        [592, 442],
        [560, 470],
        [470, 450],
        [380, 420],
        [310, 370],
        [296, 300]
      ]);
      for (let i = 0, t = 0; i < 250 && t < 6000; t++) {
        const x = rr(290, 600),
          y = rr(256, 474);
        if (!inn(x, y)) continue;
        i++;
        const a = 0.62 + rr(-0.24, 0.24),
          l = rr(9, 19);
        for (let j = 0; j < 3; j++) pluk(c, x + rr(-2, 2), y + rr(-2, 2), a, l, hex(o.zwart), rr(0.45, 0.76), rr(1.2, 2.2), 3, 0.25);
        if (R() < 0.7) pluk(c, x + 4, y - 5, a + rr(-1.4, -0.9), rr(6, 12), hex(o.zwart), 0.6, 1.4, 3, 0.2);
      }
    };
    k.schild = c => {
      lijnen(
        c,
        [
          [158, 128],
          [182, 114],
          [218, 112],
          [250, 126],
          [274, 150]
        ],
        6,
        900,
        o.pet,
        0.9,
        13,
        1
      );
      // donkere snorstreep vanaf de snavel
      lijnen(
        c,
        [
          [166, 172],
          [192, 180],
          [220, 196],
          [240, 216]
        ],
        4,
        330,
        o.pet,
        0.86,
        10
      );
    };
    k.staart = { kl: o.dek, rand: o.zwart };
    return k;
  };
  const dompm = {
    kruin: '#a97f46',
    kop: '#c79e60',
    hals: '#d6b377',
    rug: '#b98f52',
    buik: '#e6cc97',
    streep: '#7d5029',
    pluim: '#dcbd84',
    snavel: ['#c3b978', '#8f8a52'],
    rand: '#d9b679',
    duim: '#a5743c',
    pet: '#2b2320',
    donker: '#6b4726',
    zwart: '#2e2119',
    dek: '#b98d50',
    slagkl: '#8a5c30'
  };
  Object.assign(SOORT.roerdomp.kleed, {
    m: domp(dompm),
    j: domp({ ...dompm, kruin: '#b08a55', kop: '#cfab71', hals: '#dbbd87', pet: '#5a4230', zwart: '#4a3524', donker: '#86602f', dek: '#c0975c' })
  });
  /* ---------- purperreiger ---------- */
  const HALSP = [
    [196, 74],
    [226, 92],
    [234, 130],
    [226, 176],
    [226, 218],
    [240, 262],
    [274, 296]
  ];
  const purper = o => {
    const k = reiger6({
      kruin: o.kruin,
      kop: o.kop,
      hals: o.hals,
      rug: o.rug,
      buik: o.buik,
      streep: o.streep,
      sa: 0,
      pluim: o.pluim,
      sier: 0,
      kuifkl: '#1b1a20',
      kuif: o.kuif,
      snavel: o.snavel,
      punt: o.punt,
      om: '#c9b250',
      ring: '#dccb7a',
      slag: o.slag,
      vr: o.vr,
      duim: o.duim,
      poot: o.poot
    });
    k.borstel = o.kop;
    k.na = c => {
      if (o.lijn) {
        lijnen(c, HALSP, 2.6, 900, '#1d1b22', 0.86, 12, 1);
        lijnen(
          c,
          [
            [166, 82],
            [186, 86],
            [204, 98],
            [216, 112]
          ],
          2.6,
          220,
          '#1d1b22',
          0.86,
          9
        );
      }
      // rijtje streepjes langs de voorkant van de hals
      lijnen(
        c,
        [
          [210, 130],
          [207, 180],
          [212, 230],
          [224, 280],
          [250, 334]
        ],
        4,
        o.lijn ? 170 : 240,
        o.streep,
        0.66,
        14,
        1
      );
      if (o.schouder)
        veren(
          c,
          [
            [262, 300],
            [290, 312],
            [304, 350],
            [296, 398],
            [270, 380],
            [250, 340]
          ],
          o.schouder,
          [0.5, 0.86],
          { lang: 20, aantal: 800, a: 0.7 }
        );
    };
    const over = k.over;
    k.over = (c, e) => {
      over(c, e);
      if (o.lijn)
        for (let i = 0; i < 12; i++) {
          const t = i / 11;
          pen(c, [336 + t * 120, 300 + t * 46], [436 + t * 130, 376 + t * 80 + rr(-10, 10)], rr(-8, 8), 5, {
            links: hex(i % 2 ? '#b9785a' : '#a8a3a8'),
            rechts: hex(i % 2 ? '#94573f' : '#87838c'),
            rand: hex('#d8b7a0'),
            randdik: 0.2,
            punt: 0.2,
            spits: 1.1,
            schaduw: 0.26
          });
        }
    };
    return k;
  };
  Object.assign(SOORT.purperreiger.kleed, {
    m: purper({
      kruin: '#24222a',
      kop: '#c98a5c',
      hals: '#c27a4c',
      rug: '#77747e',
      buik: '#5a3a38',
      streep: '#2a2126',
      pluim: '#d9b79c',
      lijn: 1,
      schouder: '#8c3f2c',
      kuif: [
        [
          [
            [178, 50],
            [204, 48],
            [232, 62],
            [258, 92],
            [282, 122]
          ],
          6
        ],
        [
          [
            [190, 52],
            [216, 58],
            [240, 80],
            [262, 112]
          ],
          5
        ]
      ],
      snavel: ['#d9a94c', '#a87a34'],
      punt: '#7d5f30',
      slag: '#57545e',
      vr: '#97939c',
      duim: '#7a3b2c',
      poot: '#a98a4a'
    }),
    j: purper({
      kruin: '#8b5a38',
      kop: '#cf9d6c',
      hals: '#d0a071',
      rug: '#94704e',
      buik: '#e6d3b4',
      streep: '#6b452c',
      pluim: '#e6cda6',
      schouder: '#b57a4c',
      kuif: [],
      snavel: ['#cfae66', '#8f7644'],
      punt: '#5d5038',
      slag: '#6b5440',
      vr: '#d3a878',
      duim: '#a5744a',
      poot: '#a7935c'
    })
  });
  /* ---------- waterral ---------- */
  const FL = [
    [270, 356],
    [330, 352],
    [420, 372],
    [510, 384],
    [566, 378],
    [540, 432],
    [470, 468],
    [390, 484],
    [320, 470],
    [280, 420]
  ];
  const ral = o => ({
    dons: o.dons || 0.92,
    vorm: o.vorm,
    veld: [
      [190, 134, o.kruin, 1.4],
      [236, 140, o.kruin, 1.3],
      [196, 190, o.kop, 1.3],
      [196, 240, o.hals, 1.3],
      [180, 300, o.borst, 1.4],
      [220, 380, o.borst, 1.3],
      [262, 240, o.nek, 1.1],
      [330, 276, o.rug, 1.4],
      [450, 290, o.rug, 1.4],
      [560, 330, o.rug, 1.4],
      [330, 400, o.flank, 1.4],
      [440, 430, o.flank, 1.4],
      [540, 400, o.flank, 1.2],
      [320, 470, o.buik, 1.3],
      [430, 480, o.buik, 1.2]
    ],
    vlek: [
      [
        [
          [154, 160],
          [168, 134],
          [194, 118],
          [226, 120],
          [252, 138],
          [264, 170],
          [246, 176],
          [228, 156],
          [204, 146],
          [176, 152]
        ],
        o.kruin,
        6,
        0.95
      ],
      ...(o.vlek || [])
    ],
    na: c => {
      lijnen(
        c,
        [
          [162, 172],
          [180, 168],
          [192, 168]
        ],
        2.6,
        120,
        o.teugel,
        0.7,
        8
      );
      // zwarte streepjes op kruin en nek
      for (let i = 0; i < 150; i++) {
        const t = R();
        pluk(c, 186 + t * 84 + rr(-8, 8), 128 + t * t * 86 + rr(-8, 10), 0.3 + t * 0.9, rr(9, 15), hex(o.pet || o.zwart), 0.62, 1.2, 3, 0.2);
      }
    },
    over: c => {
      // zwart met witte banden op de flank
      const inn = stuk(FL);
      veren(c, FL, o.band, [0.98, 0.18], { lang: 20, aantal: 2400, a: 0.88 });
      for (let i = 0; i < 15; i++) {
        const x = 282 + i * 20;
        for (let j = 0; j < 90; j++) {
          const y = rr(344, 486),
            xx = x + (y - 410) * -0.2 + Math.sin(y * 0.09) * 3 + rr(-1.6, 1.6);
          if (inn(xx, y)) pluk(c, xx, y, 1.2 + rr(-0.3, 0.3), rr(6, 11), hex(o.wit), 0.8, 1.3, 3, 0.2);
        }
      }
      dekveren(c, { s: [280, 262], t: [600, 352] }, { lang: 50, br: 12, rijen: 6, v: [-30, 34], kl: () => [o.zwart, o.rug, 0.42, null] });
    },
    onder: '#f1ebdc',
    snavel: o.snavel,
    ondersnavel: o.snavel,
    punt: o.punt,
    onderpunt: o.punt,
    borstel: o.kop,
    oog: { om: mixh(o.kop, '#1d1a1a', 0.4), iris: o.iris, ring: o.ring },
    wingschaduw: 0.36,
    w: gewoon(o.rug, '#3a2d20', o.vr, { groot: { links: '#33281d', rechts: '#2a2018', rand: o.rug, randdik: 0.36 } }),
    staart: { kl: '#3a2d20', rand: o.rug, buiten: '#f0ede4' },
    poot: o.poot
  });
  Object.assign(HULP6, { ral30: ral, FL30: FL });
  Object.assign(SOORT.waterral.kleed, {
    m: ral({
      kruin: '#6b5434',
      kop: '#6c7684',
      hals: '#707b89',
      borst: '#6f7a88',
      nek: '#6f5a3c',
      rug: '#8d6f45',
      flank: '#4a4a4c',
      buik: '#7d7468',
      teugel: '#2b2a2e',
      zwart: '#241c15',
      band: '#26231f',
      wit: '#f1ece0',
      snavel: ['#d8402c', '#a92c1e'],
      punt: '#5a3027',
      iris: '#c4301f',
      ring: '#5a606a',
      vr: '#a5865a',
      poot: '#a8745c'
    }),
    j: ral({
      vorm: { band: '#a28468' },
      dons: 1.06,
      kruin: '#75603f',
      kop: '#b3a488',
      hals: '#c3b598',
      borst: '#b6a688',
      nek: '#7d6747',
      rug: '#95774d',
      flank: '#8f8068',
      buik: '#cbbd9f',
      teugel: '#5a4a38',
      zwart: '#2c231a',
      band: '#5a4a38',
      wit: '#e6d9bd',
      snavel: ['#a8674a', '#6d4a38'],
      punt: '#4a3930',
      iris: '#8a5a2c',
      ring: '#b8a98c',
      vr: '#ad8f62',
      poot: '#a28468',
      vlek: [
        [
          [
            [160, 206],
            [190, 208],
            [208, 236],
            [200, 280],
            [174, 284],
            [160, 246]
          ],
          '#e3d8c0',
          9,
          0.85
        ]
      ]
    })
  });
  /* ---------- snor ---------- */
  const snorv = (rug, borst, o) => {
    const k = rietz15(rug, mixh(rug, '#5a4632', 0.1), borst, mixh(borst, rug, 0.26), '#efe6d3', o);
    const na = k.na;
    k.na = c => {
      na(c);
      for (let i = 0; i < 46; i++) pluk(c, rr(150, 214), rr(218, 292), 1.3 + rr(-0.2, 0.2), rr(6, 10), hex(rug), 0.3, 1, 3, 0.2);
    };
    k.staart = {
      kl: mixh(rug, '#4a3a2c', 0.36),
      rand: mixh(rug, '#4a3a2c', 0.1),
      kleurT: t => (Math.sin(t * 74) > 0.72 ? hex(mixh(rug, '#4a3a2c', 0.52)) : null)
    };
    return k;
  };
  Object.assign(SOORT.snor.kleed, {
    m: snorv('#7a6248', '#e0d2b8', { iris: '#3f2c1e' }),
    j: snorv('#866a49', '#e4d2ae', { dons: 1.08, mondhoek: '#efcb72', iris: '#33241a' })
  });
  /* ---------- grote karekiet ---------- */
  const groot = (rug, stuit, borst, flank, o) => {
    const k = rietz15(rug, stuit, borst, flank, '#f3ecdc', o);
    const na = k.na;
    k.na = c => {
      na(c);
      // duidelijke wenkbrauw en donkere teugel
      lijnen(
        c,
        [
          [154, 146],
          [172, 134],
          [194, 127],
          [222, 128],
          [244, 137]
        ],
        3,
        420,
        '#f1e6cc',
        0.85,
        10
      );
      lijnen(
        c,
        [
          [152, 158],
          [170, 152],
          [186, 148]
        ],
        2.8,
        190,
        mixh(rug, '#241a12', 0.62),
        0.74,
        9
      );
      if (o.keel)
        for (let i = 0; i < 70; i++) pluk(c, rr(152, 206), rr(206, 268), 1.35 + rr(-0.2, 0.2), rr(7, 13), hex('#9a917f'), 0.42, 0.9, 3, 0.2);
    };
    k.snavel = ['#54463a', '#2c241e'];
    k.ondersnavel = ['#c99d78', '#8a6a50'];
    return k;
  };
  Object.assign(SOORT.groterekarekiet.kleed, {
    m: groot('#87694a', '#a0764a', '#ece0c8', '#e0cba4', { keel: 1, iris: '#4e3420' }),
    j: groot('#95714a', '#b07c48', '#f0dfbd', '#e8cd9a', { dons: 1.08, mondhoek: '#efcb72', iris: '#33241a' })
  });
  void rietlijn;
}
