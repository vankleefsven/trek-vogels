// Tweeënveertigste groep, sneeuw aan de kust: sneeuwgors, strandleeuwerik, frater, oeverpieper en grote barmsijs.
// Achtergrond: besneeuwde duinen met helmgras op een stille winterdag.
function sneeuwduin(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 4211;
  const g = c.createLinearGradient(0, 0, 0, H2);
  for (const [t, kl] of [
    [0, '#b4c6d6'],
    [0.42, '#dbe2e4'],
    [0.6, '#f3e6da'],
    [1, '#dfe6ea']
  ])
    g.addColorStop(t, kl);
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.7, H2 * 0.46, 0, B * 0.7, H2 * 0.46, B * 0.5);
  zon.addColorStop(0, 'rgba(255,238,214,.95)');
  zon.addColorStop(1, 'rgba(255,238,214,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, H2);
  // drie rijen duinen, elk scherper dan de vorige
  for (const [y, h, waas, kl, kl2, f] of [
    [0.6, 34, 9, '#cfdae2', '#e4e9ea', 0.008],
    [0.7, 44, 6, '#dde5ea', '#c6d3dd', 0.0062],
    [0.82, 40, 3.6, '#eef1f1', '#cbd8e1', 0.0075]
  ]) {
    const lijnY = x => y * H2 + (Math.sin(x * f + y * 20) * h + Math.sin(x * f * 2.3 + y * 9) * h * 0.4) * s;
    c.filter = `blur(${waas * s}px)`;
    const q = c.createLinearGradient(0, y * H2 - h * s, 0, y * H2 + 200 * s);
    q.addColorStop(0, kl);
    q.addColorStop(1, kl2);
    c.fillStyle = q;
    c.beginPath();
    c.moveTo(-40, H2 + 40);
    for (let x = -40; x <= 840; x += 16) c.lineTo(x * s, lijnY(x));
    c.lineTo(B + 40, H2 + 40);
    c.closePath();
    c.fill();
    // helmgras in pollen
    c.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const x0 = rr(-20, 820);
      for (let j = 0; j < 20; j++) {
        const x = x0 + rr(-16, 16),
          l = (60 + waas * -2) * rr(0.6, 1.3),
          b = rr(-26, 40);
        c.strokeStyle = css(hex(['#b9a874', '#a39a68', '#cdbd8c'][(R() * 3) | 0]), rr(0.3, 0.62));
        c.lineWidth = rr(1.6, 3.4) * s;
        c.beginPath();
        c.moveTo(x * s, lijnY(x) + 4 * s);
        c.quadraticCurveTo((x + b * 0.3) * s, lijnY(x) - l * 0.7 * s, (x + b) * s, lijnY(x) - l * s);
        c.stroke();
      }
    }
  }
  // vlokken, ver uit focus
  for (let i = 0; i < 90; i++) {
    const r = rr(1.6, 6.5);
    c.filter = `blur(${r * 0.5 * s}px)`;
    c.fillStyle = `rgba(255,255,255,${rr(0.5, 0.95)})`;
    c.beginPath();
    c.arc(rr(0, 800) * s, rr(0, 0.9) * H2, r * s, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { gors10, KOPG10, leeuw10, kneu18, VOORHK18, pieper, kuif28 } = HULP6,
    GG = SOORT.geelgors,
    LW = SOORT.leeuwerik,
    KN = SOORT.kneu,
    GP = SOORT.graspieper,
    SJ = SOORT.sijs;
  // zandheuveltje met sneeuw erop en sprieten die erdoorheen steken
  const SNEEUWZIT = c => {
    zaad = 77;
    gras(
      c,
      [
        [610, 800, 690, 40, 190],
        [-10, 96, 690, 26, 150]
      ],
      ['#c2b07a', '#a99c66', '#d6c794']
    );
    zandbult(c, [
      [-20, 676],
      [160, 636],
      [330, 614],
      [520, 632],
      [820, 672]
    ]);
    const top = lijn(
        [
          [-20, 676],
          [160, 636],
          [330, 614],
          [520, 632],
          [820, 672]
        ],
        0,
        40
      ),
      plek = (x0, x1, d) => {
        const P = top.filter(([x]) => x >= x0 && x <= x1);
        c.beginPath();
        P.forEach(([x, y], i) => c.lineTo(x, y - 5 * Math.sin((Math.PI * i) / (P.length - 1)) ** 0.5));
        P.slice()
          .reverse()
          .forEach(([x, y], i) =>
            c.lineTo(
              x,
              y + d * (0.86 + 0.14 * Math.sin(x * 0.045 + x0) + 0.08 * Math.sin(x * 0.11)) * Math.sin((Math.PI * i) / (P.length - 1)) ** 0.6 + 2
            )
          );
        c.closePath();
        const g = c.createLinearGradient(0, 600, 0, 760);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(1, '#ccd9e4');
        c.fillStyle = g;
        c.shadowColor = 'rgba(70,80,100,.35)';
        c.shadowBlur = 5 * K;
        c.shadowOffsetY = 2 * K;
        c.fill();
        c.shadowColor = 'transparent';
      };
    plek(-20, 214, 74);
    plek(352, 620, 46);
    plek(590, 820, 96);
    for (let i = 0; i < 240; i++) {
      c.fillStyle = `rgba(255,255,255,${rr(0.4, 0.95)})`;
      c.beginPath();
      c.arc(rr(-10, 810), rr(640, 790), rr(0.8, 3), 0, 7);
      c.fill();
    }
  };
  const SNEEUWVOOR = c => {
    zaad = 21;
    gras(
      c,
      [
        [400, 560, 790, 14, 70],
        [80, 200, 790, 10, 60]
      ],
      ['#c2b07a', '#a99c66', '#d6c794']
    );
  };
  // elzentak van de sijs, met een laagje sneeuw
  const SNEEUWTAK = c => {
    SJ.zit(c);
    zaad = 31;
    const u = lijn(
      [
        [-20, 640],
        [160, 604],
        [330, 598],
        [540, 606],
        [820, 560]
      ],
      0,
      80
    );
    c.save();
    c.shadowColor = 'rgba(70,80,100,.35)';
    c.shadowBlur = 4 * K;
    c.shadowOffsetY = 2 * K;
    for (const [a, b] of [
      [10, 92],
      [152, 238],
      [262, 330]
    ]) {
      const P = u.slice(a, b);
      if (P.length < 4) continue;
      c.beginPath();
      P.forEach(([x, y], i) => c.lineTo(x, y - 8 - 9 * Math.sin((Math.PI * i) / (P.length - 1)) ** 0.5 + Math.sin(i * 0.5) * 1.5));
      P.slice()
        .reverse()
        .forEach(([x, y]) => c.lineTo(x, y - 4));
      c.closePath();
      c.fillStyle = '#f7fafc';
      c.fill();
    }
    c.restore();
  };
  const slank42 = L => L.map(([x, y]) => [x, 168 + (y - 168) * 0.84]);
  const GROND = { decor: sneeuwduin, zit: SNEEUWZIT, voor: SNEEUWVOOR, poten: LW.poten, pootw: 8.4, schuif: [0, 10] };
  Object.assign(SOORT, {
    sneeuwgors: { ...GG, ...GROND, staart: { van: [456, 468], naar: [650, 646], vork: 1, dik: 1 }, poot: '#2c2827', kleed: {} },
    strandleeuwerik: { ...LW, ...GROND, poot: '#2f2a28', kleed: {} },
    frater: { ...KN, ...GROND, staart: { van: [458, 468], naar: [660, 660], vork: 1 }, poot: '#3a302c', kleed: {} },
    oeverpieper: { ...GP, boven: slank42(GP.boven), beneden: slank42(GP.beneden), mond: slank42(GP.mond), ...GROND, poot: '#4a3a32', kleed: {} },
    barmsijs: { ...KN, decor: sneeuwduin, zit: SNEEUWTAK, voor: undefined, poot: '#3a302c', kleed: {} }
  });
  /* ---------- sneeuwgors ---------- */
  const KRUIN = [
      [156, 122],
      [178, 94],
      [214, 82],
      [250, 94],
      [276, 126],
      [270, 146],
      [236, 116],
      [204, 108],
      [174, 122]
    ],
    WANG = [
      [206, 160],
      [236, 156],
      [262, 176],
      [254, 202],
      [224, 210],
      [204, 192]
    ],
    ZIJB = [
      [152, 250],
      [186, 262],
      [236, 268],
      [262, 300],
      [244, 332],
      [196, 306],
      [156, 284]
    ];
  const sgors = o => {
    const k = gors10({
      kop: o.kop,
      nek: o.nek,
      rug: o.rug,
      stuit: o.rug,
      borst: o.borst,
      flank: o.flank,
      buik: '#fbf9f3',
      onder: '#fbf9f3',
      kstreep: o.warm,
      ksa: 0.3,
      kn: 40,
      bstreep: o.warm,
      bn: 40,
      ba: 0.25,
      fstreep: '#e6d6bd',
      streep: o.streep,
      dek: o.dek,
      rand: o.rand
    });
    k.vlek = [
      [KOPG10, o.kop, 7, 1],
      [KRUIN, o.warm, 7, o.wa],
      [WANG, o.warm, 7, o.wa],
      [ZIJB, o.warm, 9, o.wa * 0.85]
    ];
    k.snavel = ['#e6ae3e', '#cf8f2c'];
    k.ondersnavel = ['#edbd58', '#d69a36'];
    k.punt = k.onderpunt = '#3a302a';
    k.poot = undefined;
    k.oog = { iris: '#1f1510', om: '#3a2c20', ring: '#f3e8d4', ringa: 0.6 };
    k.w = gewoon(o.dek, '#3a312b', o.rand, {
      klein: [
        [205, 205, o.wit],
        [250, 185, o.wit],
        [295, 190, o.wit]
      ],
      midden: { links: o.wit, rechts: o.wit, rand: '#ffffff', randdik: 0.2 },
      groot: { links: o.wit2, rechts: o.wit2, rand: '#fffdf8', randdik: 0.3 },
      arm: { links: o.wit2, rechts: o.wit2, rand: '#fffdf8', randdik: 0.3 },
      tert: { links: '#33291f', rechts: '#2a211a', rand: o.rand, randr: o.rand, randdik: 0.36 },
      hand: { links: '#26201c', rechts: '#1c1714', rand: '#efe6d6', randdik: 0.2 }
    });
    k.staart = { kl: '#2c2622', buiten: '#fbf8f0', rand: '#cdb896' };
    return k;
  };
  Object.assign(SOORT.sneeuwgors.kleed, {
    m: sgors({
      kop: '#f7efe0',
      warm: '#c98c50',
      wa: 0.86,
      nek: '#dcb98a',
      rug: '#b89a74',
      borst: '#fbf7ee',
      flank: '#f7efe0',
      streep: '#2f2620',
      dek: '#a88a66',
      rand: '#e2c8a0',
      wit: '#fbf9f3',
      wit2: '#f6f2e9'
    }),
    v: sgors({
      kop: '#efdfc6',
      warm: '#b8814c',
      wa: 0.95,
      nek: '#c9a57a',
      rug: '#a5865f',
      borst: '#f7efe0',
      flank: '#efe2cc',
      streep: '#3a2e25',
      dek: '#96775a',
      rand: '#d9ba8e',
      wit: '#cdb491',
      wit2: '#54463a'
    })
  });
  /* ---------- strandleeuwerik ---------- */
  const GEZICHT = [
      [140, 176],
      [148, 128],
      [176, 98],
      [214, 94],
      [246, 114],
      [262, 150],
      [258, 196],
      [232, 226],
      [186, 236],
      [146, 214]
    ],
    MASKS = [
      [143, 148],
      [166, 134],
      [190, 146],
      [214, 158],
      [228, 186],
      [218, 218],
      [198, 224],
      [184, 200],
      [168, 184],
      [144, 180]
    ],
    BEFS = [
      [138, 236],
      [168, 240],
      [206, 244],
      [246, 250],
      [262, 272],
      [240, 298],
      [196, 300],
      [152, 284],
      [138, 260]
    ],
    BANDK = [
      [160, 116],
      [180, 98],
      [208, 92],
      [234, 100],
      [246, 114],
      [226, 118],
      [198, 112],
      [172, 126]
    ];
  const strandl42 = o => {
    const k = leeuw10({
      kruin: o.rug,
      rug: o.rug,
      keel: o.geel,
      wang: o.geel,
      borst: '#f3ece0',
      flank: o.flank,
      buik: '#faf7ef',
      brauw: o.geel,
      streep: o.streep,
      dek: o.dek,
      slag: '#4a3f37',
      rand: o.rand,
      bn: 1
    });
    k.vlek = [
      [GEZICHT, o.geel, 5, 1],
      [BANDK, o.zwart, 3, o.za],
      [MASKS, o.zwart, 3, o.za],
      [BEFS, o.zwart, 4, o.za]
    ];
    k.na = undefined;
    k.poot = undefined;
    k.borstel = o.zwart;
    const schild = k.schild;
    k.schild = c => {
      schild && schild(c);
      // twee kleine, zwarte hoorntjes
      kuif28(
        c,
        [
          [238, 104, -0.42],
          [244, 108, -0.36]
        ],
        [o.zwart],
        o.hoorn,
        [16, 30]
      );
    };
    return k;
  };
  Object.assign(SOORT.strandleeuwerik.kleed, {
    m: strandl42({
      rug: '#b39a80',
      geel: '#f0d658',
      zwart: '#1d1a1a',
      za: 1,
      flank: '#e2cbb0',
      streep: '#5d4836',
      dek: '#a18566',
      rand: '#d9c09a',
      hoorn: 60
    }),
    v: strandl42({
      rug: '#a98f70',
      geel: '#ecd98c',
      zwart: '#4b4038',
      za: 0.9,
      flank: '#dfcaae',
      streep: '#4f3d2e',
      dek: '#977b5c',
      rand: '#d3b890',
      hoorn: 14
    })
  });
  /* ---------- frater ---------- */
  const fra = (o, snavel) => {
    const k = kneu18({
      nek: o.kop,
      stuit: '#c7a3a0',
      buik: '#f7f1e4',
      dek: '#8b6a48',
      rand: '#cfa877',
      rugstreep: '#3c2c1f',
      rn: 110,
      sn: 230,
      sa: 0.66,
      kruinstreep: '#4f3b29',
      ...o
    });
    k.vlek = [
      [
        [
          [140, 160],
          [168, 164],
          [212, 166],
          [246, 184],
          [240, 222],
          [204, 244],
          [160, 238],
          [138, 206]
        ],
        o.keel,
        8,
        0.95
      ]
    ];
    k.snavel = snavel;
    k.ondersnavel = snavel;
    k.w = gewoon('#8b6a48', '#3f332b', '#cfa877', {
      groot: { links: '#54422f', rechts: '#463626', rand: '#ecd2a4', randdik: 0.4, kleurT: t => (t > 0.84 ? hex('#f3e2c0') : null) },
      hand: { links: '#3a322e', rechts: '#2a2421', rand: '#f3eee2', randdik: 0.3 },
      tert: { links: '#4d3b2f', rechts: '#3c3029', rand: '#cfa877', randr: '#cfa877', randdik: 0.36 }
    });
    return k;
  };
  Object.assign(SOORT.frater.kleed, {
    m: fra({ kop: '#a5865f', rug: '#94744f', keel: '#dca566', borst: '#dfb886', flank: '#e2cba6', streep: '#54402e' }, ['#edc55a', '#d6a238']),
    w: fra({ kop: '#94775a', rug: '#836547', keel: '#d29a60', borst: '#d6b58c', flank: '#ddc8a8', streep: '#453425' }, ['#8f8a84', '#5c5752'])
  });
  /* ---------- oeverpieper ---------- */
  const op42 = o => {
    const k = pieper(o);
    k.poot = '#3f342d';
    k.snavel = ['#4a423b', '#2a2521'];
    k.ondersnavel = o.snav || ['#a08a6a', '#5a4c3e'];
    k.staart = { ...(k.staart || {}), kl: '#4d453b', buiten: '#b0a690', rand: '#7c725f' };
    return k;
  };
  Object.assign(SOORT.oeverpieper.kleed, {
    m: op42({
      kruin: '#7d7a72',
      rug: '#7b7768',
      stuit: '#7f7a66',
      keel: '#efe4d2',
      borst: '#e6cdb6',
      flank: '#d9cbb2',
      buik: '#eee4d2',
      wang: '#8b867a',
      streep: '#6a6152',
      dek: '#6f6a5b',
      slag: '#46403a',
      rand: '#aaa28c',
      fn: 14
    }),
    w: op42({
      kruin: '#6b6552',
      rug: '#6d6750',
      stuit: '#716a52',
      keel: '#e9dfc4',
      borst: '#d6caa8',
      flank: '#c9bd98',
      buik: '#e2d8bc',
      wang: '#7d7660',
      streep: '#423a2c',
      dek: '#625c48',
      slag: '#413b32',
      rand: '#9a9274',
      fn: 60,
      fd: 4
    })
  });
  /* ---------- grote barmsijs ---------- */
  const KIN = [
      [142, 178],
      [160, 178],
      [170, 192],
      [162, 210],
      [146, 206],
      [138, 194]
    ],
    ROZE = [
      [140, 226],
      [180, 222],
      [226, 240],
      [250, 286],
      [246, 330],
      [212, 354],
      [174, 334],
      [146, 288]
    ];
  const barm = o => {
    const k = kneu18({
      nek: o.kop,
      buik: '#fbf8f1',
      rugstreep: '#3d3026',
      rn: 110,
      sn: 60,
      sa: 0.6,
      kruinstreep: '#4a3b2e',
      streep: '#4d4035',
      ...o
    });
    k.vlek = [
      ...(o.roze ? [[ROZE, () => (R() < 0.34 ? hex(o.borst) : mix(hex(o.roze), hex('#e9a39c'), R() * 0.6)), 10, 0.95]] : []),
      [VOORHK18, () => mix(hex('#b8242a'), hex('#d8463f'), R() * 0.6), 4, 1],
      [KIN, '#1d1a1a', 4, 1]
    ];
    const na = k.na;
    k.na = (c, e) => {
      na && na(c, e);
      // strepen op de flank
      strepen(c, e, { vak: [240, 340, 430, 500], n: 90, kl: '#4d4035', lang: 24, a: 0.62, dik: 3 });
    };
    k.snavel = ['#ecc25a', '#d29a3a'];
    k.ondersnavel = ['#f0ce74', '#d8a546'];
    k.punt = '#5a4a36';
    k.w = gewoon(o.dek, '#3c322b', o.rand, {
      midden: { links: '#5a493a', rechts: '#4b3c30', rand: o.rand, randdik: 0.3, kleurT: t => (t > 0.8 ? hex('#f3ecdf') : null) },
      groot: { links: '#4d3e32', rechts: '#403329', rand: o.rand, randdik: 0.2, kleurT: t => (t > 0.72 ? hex('#f6f0e4') : null) },
      tert: { links: '#4a3b30', rechts: '#3a2e26', rand: '#e2d3b8', randr: '#e2d3b8', randdik: 0.3 }
    });
    k.staart = { kl: '#3a312b', buiten: '#4a3f37', rand: '#d6c8b0' };
    return k;
  };
  Object.assign(SOORT.barmsijs.kleed, {
    m: barm({
      kop: '#a3937e',
      rug: '#9b8770',
      stuit: '#d9c4bb',
      keel: '#f0e4d4',
      borst: '#f0dcd0',
      flank: '#f1e9dc',
      roze: '#dc7a78',
      dek: '#8f7a63',
      rand: '#d3bfa2'
    }),
    v: barm({
      kop: '#a08e76',
      rug: '#978169',
      stuit: '#d3c6b4',
      keel: '#efe6d6',
      borst: '#efe4d2',
      flank: '#f1e9dc',
      sn: 150,
      dek: '#8b765f',
      rand: '#d0ba9a'
    })
  });
  Object.assign(HULP6, { barm42: barm });
}
