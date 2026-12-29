// Achtenvijftigste groep, in de ruigte: dwerggors, bosgors, ijsgors, Siberische boompieper en waterrietzanger.
// Achtergrond: een ruig veld achter de duinen in oktober, met vaalgele pluimen en een hoge, bleke lucht.
function ruigteveld(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = 0.52 * H2;
  zaad = 5811;
  let g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#b9cbd0');
  g.addColorStop(0.6, '#d9dcd0');
  g.addColorStop(1, '#efe3c6');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  for (let i = 0; i < 12; i++) {
    c.filter = `blur(${rr(18, 30) * s}px)`;
    c.fillStyle = `rgba(252,248,236,${rr(0.25, 0.55)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, rr(0.04, 0.36) * H2, rr(80, 180) * s, rr(12, 28) * s, 0, 0, 7);
    c.fill();
  }
  // duinenrij in de verte
  for (const [y, a, kl, f] of [
    [0.5, 26, '#c9c4a6', 9],
    [0.54, 18, '#b8ae84', 7]
  ]) {
    c.filter = `blur(${f * s}px)`;
    c.fillStyle = kl;
    c.beginPath();
    c.moveTo(-20, H2);
    for (let x = -20; x <= 820; x += 20) c.lineTo(x * s, y * H2 - (Math.sin(x * 0.012 + y * 40) + Math.sin(x * 0.027)) * a * 0.5 * s);
    c.lineTo(B + 20, H2);
    c.fill();
  }
  c.filter = 'none';
  g = c.createLinearGradient(0, 0.56 * H2, 0, H2);
  g.addColorStop(0, 'rgba(196,176,120,0)');
  g.addColorStop(0.25, '#c0a96e');
  g.addColorStop(1, '#8f7c4c');
  c.fillStyle = g;
  c.fillRect(0, 0.56 * H2, B, H2);
  // struiken
  for (let i = 0; i < 40; i++) {
    const l = i % 2;
    c.filter = `blur(${rr(7, 12) * s}px)`;
    c.fillStyle = css(hex(['#7f7f4e', '#97895a', '#a8733c', '#6f7548'][(R() * 4) | 0]), rr(0.35, 0.65));
    c.beginPath();
    c.ellipse((l ? rr(-20, 170) : rr(620, 820)) * s, rr(0.5, 0.62) * H2, rr(20, 54) * s, rr(14, 34) * s, 0, 0, 7);
    c.fill();
  }
  // vaal gras en pluimen
  for (let i = 0; i < 460; i++) {
    const t = R(),
      x = rr(-20, 820),
      y = (0.6 + t * 0.44) * H2,
      l = (26 + t * 90) * s;
    c.filter = i % 60 === 0 ? `blur(${(2 + t * 4) * s}px)` : c.filter;
    c.strokeStyle = css(hex(['#d9c48a', '#c7ad6c', '#a8935a', '#e6d6a6'][(R() * 4) | 0]), rr(0.3, 0.7));
    c.lineWidth = (1.4 + t * 2.6) * s;
    c.beginPath();
    c.moveTo(x * s, y);
    c.quadraticCurveTo((x + 6) * s, y - l * 0.6, (x + rr(4, 26)) * s, y - l);
    c.stroke();
  }
  c.filter = 'none';
  return k;
}
{
  const { gors10, KOPG10, lijntje10, pieper, riet25, rietlijn, maat39 } = HULP6,
    GG = SOORT.geelgors,
    RK = SOORT.roodkeelpieper,
    BP = SOORT.boompieper,
    RZ = SOORT.rietzanger,
    GROND = { zit: RK.zit, voor: RK.voor, poten: RK.poten, pootw: RK.pootw, schuif: RK.schuif, decor: ruigteveld },
    P0 = [GG.basis[0], (GG.basis[1] + GG.basis[2]) / 2];
  Object.assign(SOORT, {
    dwerggors: { ...GG, ...maat39(GG, P0, 0.96, 0.84), ...GROND, kleed: {} },
    bosgors: { ...GG, ...maat39(GG, P0, 1.04, 0.94), decor: ruigteveld, kleed: {} },
    ijsgors: { ...GG, ...maat39(GG, P0, 1, 1), ...GROND, kleed: {} },
    siberischeboompieper: { ...BP, decor: ruigteveld, kleed: {} },
    waterrietzanger: { ...RZ, decor: ruigteveld, kleed: {} }
  });
  // vlakken op de kop
  const ZIJKRUIN = [
      [150, 126],
      [166, 104],
      [192, 90],
      [222, 90],
      [252, 106],
      [276, 136],
      [270, 146],
      [240, 122],
      [208, 112],
      [178, 118],
      [156, 134]
    ],
    MIDDEN = [
      [158, 110],
      [178, 92],
      [206, 82],
      [236, 85],
      [262, 102],
      [276, 122],
      [248, 104],
      [214, 94],
      [184, 100],
      [164, 116]
    ],
    WENKB = [
      [146, 138],
      [168, 124],
      [206, 118],
      [240, 128],
      [270, 150],
      [280, 172],
      [262, 162],
      [234, 144],
      [204, 136],
      [172, 138],
      [150, 148]
    ],
    WANGG = [
      [168, 150],
      [200, 148],
      [234, 154],
      [262, 172],
      [262, 196],
      [234, 206],
      [198, 198],
      [172, 176]
    ],
    KEELG = [
      [134, 184],
      [160, 190],
      [188, 206],
      [212, 224],
      [204, 252],
      [172, 260],
      [146, 242],
      [132, 212]
    ],
    NEKG = [
      [262, 132],
      [288, 162],
      [312, 208],
      [306, 250],
      [276, 250],
      [264, 214],
      [270, 176]
    ];
  /* ---------- dwerggors ---------- */
  const dwerg = o => {
    const k = gors10({ ...o, ksa: 0.1, kn: 20 }),
      na = k.na;
    k.vlek = [
      [KOPG10, o.licht, 7, 1],
      [WANGG, o.wang, 5, 1],
      [WENKB, o.wenk, 4, 0.9],
      [ZIJKRUIN, o.zwart, 3, 0.95],
      [KEELG, o.licht, 5, 0.9]
    ];
    k.na = (c, e) => {
      na(c, e);
      // dun zwart randje achter en onder de wang
      lijntje10(
        c,
        [
          [238, 152],
          [264, 172],
          [264, 198],
          [236, 210],
          [204, 204]
        ],
        2.4,
        240,
        '#33261c',
        0.8,
        9
      );
      // baardstreep
      lijntje10(
        c,
        [
          [164, 194],
          [192, 214],
          [220, 232]
        ],
        2.6,
        110,
        '#4a382a',
        0.6,
        10
      );
    };
    const over = k.over;
    k.over = (c, e) => {
      over && over(c, e);
      veren(c, MIDDEN, o.wang, [0.93, 0.3], { lang: 12, aantal: 700, a: 0.8 });
    };
    k.snavel = ['#6f675f', '#3d3732'];
    k.ondersnavel = ['#9a8f86', '#665d55'];
    k.oog = { iris: '#22150e', om: '#4a3222', ring: '#f8f0e0', ringa: 1, ringw: 2.6 };
    k.poot = '#c79a86';
    k.staart = { kl: '#4a3d33', buiten: '#f1ede2', rand: '#a18a68' };
    k.w = gewoon(o.dek, '#4a3c30', o.rand, {
      midden: { links: '#4b3a2b', rechts: '#3f3024', rand: o.rand, randdik: 0.42, kleurT: t => (t > 0.84 ? hex('#efe2c6') : null) },
      groot: { links: '#5a4735', rechts: '#4a392b', rand: o.rand, randdik: 0.36, kleurT: t => (t > 0.88 ? hex('#ecdcbc') : null) },
      tert: { links: '#473729', rechts: '#3a2d22', rand: '#b98a5c', randr: '#b98a5c', randdik: 0.36 },
      hand: { links: '#4a3c30', rechts: '#362b23', rand: '#c0a784', randdik: 0.2 }
    });
    return k;
  };
  Object.assign(SOORT.dwerggors.kleed, {
    m: dwerg({
      kop: '#a65a34',
      licht: '#f1e5cd',
      wang: '#a4562f',
      wenk: '#b8683e',
      zwart: '#2a201a',
      nek: '#a08a6c',
      rug: '#94795a',
      stuit: '#9a8468',
      borst: '#f4ecdc',
      flank: '#eee2cc',
      buik: '#fbf8f0',
      onder: '#faf6ec',
      kstreep: '#33261c',
      bstreep: '#3b2c20',
      bn: 260,
      ba: 0.75,
      fstreep: '#4a382a',
      streep: '#3a2b1f',
      dek: '#8c7152',
      rand: '#cdb08a'
    }),
    j: dwerg({
      kop: '#b07a50',
      licht: '#efe0c2',
      wang: '#ae7348',
      wenk: '#dcbf92',
      zwart: '#4a392b',
      nek: '#a48e70',
      rug: '#9a8060',
      stuit: '#a08a6c',
      borst: '#f1e6d0',
      flank: '#eaddc2',
      buik: '#faf6ec',
      onder: '#f8f3e6',
      kstreep: '#4a392b',
      bstreep: '#4c3a2b',
      bn: 280,
      ba: 0.62,
      fstreep: '#5a4736',
      streep: '#453426',
      dek: '#927757',
      rand: '#d6bb94'
    })
  });
  /* ---------- bosgors ---------- */
  const BAND = [
      [148, 262],
      [184, 268],
      [232, 270],
      [268, 292],
      [264, 330],
      [226, 350],
      [184, 340],
      [152, 306]
    ],
    bos = o => {
      const k = gors10({ ...o, ksa: 0.1, kn: 20 }),
        na = k.na;
      k.vlek = [
        [KOPG10, o.kop, 7, 1],
        [KEELG, o.licht, 4, 1],
        [BAND, o.band, 9, o.banda],
        [NEKG, o.nekkl, 7, 0.9],
        // brede, lichte streep achter het oog
        [
          [
            [214, 126],
            [236, 126],
            [264, 144],
            [282, 172],
            [270, 178],
            [246, 158],
            [222, 144]
          ],
          o.licht,
          3,
          1
        ]
      ];
      k.na = (c, e) => {
        na(c, e);
        lijntje10(
          c,
          [
            [162, 190],
            [190, 212],
            [222, 230]
          ],
          3,
          130,
          o.kop,
          0.7,
          10
        );
        // roestbruine vlekken op de flank
        strepen(c, e, { vak: [236, 330, 430, 500], n: 90, kl: o.fvlek, lang: 24, a: 0.75, dik: 4 });
        // licht vlekje achter op de wang
        for (let i = 0; i < 60; i++) pluk(c, 252 + rr(-7, 7), 184 + rr(-6, 6), 0.8 + rr(-0.3, 0.3), rr(6, 10), hex(o.licht), 0.8, 0.8, 3, 0.2);
      };
      k.schild = c => {
        // puntig kuifje
        for (let i = 0; i < 22; i++) {
          const t = i / 21,
            x0 = 204 + t * 46,
            y0 = 92 + t * t * 20,
            q = -0.9 + t * 0.9,
            l = (20 + 16 * Math.sin(0.5 + t * 2.3)) * rr(0.84, 1.1);
          pen(c, [x0, y0], [x0 + Math.cos(q) * l, y0 + Math.sin(q) * l], 4, 4, {
            links: hex(o.kop),
            rechts: hex(mixh(o.kop, '#8a6a4c', 0.2)),
            rand: hex(mixh(o.kop, '#b08c66', 0.4)),
            randr: hex(mixh(o.kop, '#b08c66', 0.4)),
            randdik: 0.4,
            punt: 0.25,
            spits: 1.1,
            schaduw: 0.2
          });
        }
      };
      k.snavel = ['#6a625c', '#37322e'];
      k.ondersnavel = ['#dba692', '#b27e6c'];
      k.oog = { iris: '#22150e', om: mixh(o.kop, '#120e0c', 0.3), ring: mixh(o.kop, '#8a7a68', 0.4), ringa: 0.5 };
      k.poot = '#cf9f8c';
      k.w = gewoon(o.dek, '#4a3a2e', o.rand, {
        midden: { links: '#5a3d2b', rechts: '#4a3224', rand: o.rand, randdik: 0.3, kleurT: t => (t > 0.76 ? hex('#f8f1e2') : null) },
        groot: { links: '#54402f', rechts: '#443326', rand: o.rand, randdik: 0.34, kleurT: t => (t > 0.84 ? hex('#f3e9d6') : null) },
        tert: { links: '#3f3025', rechts: '#33271e', rand: '#b5713f', randr: '#b5713f', randdik: 0.38 },
        hand: { links: '#4a3c30', rechts: '#362b23', rand: '#c2a27c', randdik: 0.2 }
      });
      return k;
    };
  Object.assign(SOORT.bosgors.kleed, {
    m: bos({
      kop: '#221c1a',
      licht: '#fbf8f0',
      band: '#a04a28',
      banda: 0.95,
      nekkl: '#a5512d',
      nek: '#a5512d',
      rug: '#9a5f3a',
      stuit: '#a55a33',
      borst: '#f4ece0',
      flank: '#f3e9dc',
      buik: '#fcfaf4',
      onder: '#fbf8f0',
      fvlek: '#a4502c',
      kstreep: '#221c1a',
      bstreep: '#a04a28',
      bn: 40,
      ba: 0.3,
      fstreep: '#a4502c',
      streep: '#33241a',
      dek: '#94603e',
      rand: '#d0a678'
    }),
    v: bos({
      kop: '#6f553c',
      licht: '#f0e2c6',
      band: '#b0714a',
      banda: 0.7,
      nekkl: '#a8714a',
      nek: '#a8714a',
      rug: '#94704c',
      stuit: '#a06a44',
      borst: '#f2e6d2',
      flank: '#f0e3cc',
      buik: '#fbf7ee',
      onder: '#f8f2e4',
      fvlek: '#a5633c',
      kstreep: '#3f3023',
      bstreep: '#8f5a38',
      bn: 150,
      ba: 0.5,
      fstreep: '#a5633c',
      streep: '#3f3022',
      dek: '#8f6c4a',
      rand: '#d2b088'
    })
  });
  /* ---------- ijsgors ---------- */
  const BEFIJ = [
      [134, 178],
      [160, 176],
      [196, 184],
      [226, 206],
      [250, 246],
      [256, 296],
      [226, 322],
      [182, 314],
      [148, 276],
      [132, 224]
    ],
    ZWARTGEZ = [
      [140, 158],
      [152, 122],
      [178, 94],
      [214, 84],
      [250, 98],
      [264, 122],
      [236, 126],
      [216, 138],
      [228, 158],
      [240, 182],
      [226, 206],
      [180, 202],
      [146, 190]
    ],
    STREEP = [
      [208, 132],
      [234, 126],
      [258, 140],
      [268, 176],
      [270, 220],
      [282, 262],
      [264, 276],
      [250, 236],
      [246, 196],
      [236, 160],
      [218, 144]
    ],
    ijs = o => {
      const k = gors10({ ...o, ksa: 0.12, kn: 30 }),
        na = k.na;
      k.vlek = o.vlek;
      k.na = (c, e) => {
        na(c, e);
        strepen(c, e, { vak: [236, 350, 430, 500], n: 80, kl: o.fvlek, lang: 26, a: 0.7, dik: 4 });
        o.extra && o.extra(c, e);
      };
      k.snavel = ['#e8bd52', '#cc9834'];
      k.ondersnavel = ['#eec766', '#d4a340'];
      k.punt = k.onderpunt = '#3a302a';
      k.oog = { iris: '#1f140f', om: o.oogom, ring: o.ring, ringa: 0.6 };
      k.poot = '#3a302b';
      k.w = gewoon(o.dek, '#43372d', o.rand, {
        midden: { links: '#3f3126', rechts: '#33281f', rand: o.rand, randdik: 0.4, kleurT: t => (t > 0.86 ? hex('#efe2c8') : null) },
        // roodbruin paneel
        groot: { links: '#9a5a36', rechts: '#84492b', rand: '#b87a50', randdik: 0.3, kleurT: t => (t > 0.86 ? hex('#efe2c8') : null) },
        tert: { links: '#33281f', rechts: '#2a201a', rand: '#a8623a', randr: '#a8623a', randdik: 0.4 },
        hand: { links: '#40342b', rechts: '#2f2620', rand: '#c6ab84', randdik: 0.2 }
      });
      k.staart = { kl: '#362c25', buiten: '#e9e0cf', rand: '#a78c66' };
      return k;
    };
  Object.assign(SOORT.ijsgors.kleed, {
    m: ijs({
      kop: '#1f1b1a',
      nek: '#a4512c',
      rug: '#8f7352',
      stuit: '#93795a',
      borst: '#f7f3ea',
      flank: '#f5efe3',
      buik: '#fcfaf4',
      onder: '#fbf8f0',
      fvlek: '#241e1b',
      kstreep: '#1f1b1a',
      bstreep: '#241e1b',
      bn: 40,
      ba: 0.3,
      fstreep: '#241e1b',
      streep: '#2e231a',
      dek: '#8a6a4a',
      rand: '#d6b88e',
      oogom: '#151211',
      ring: '#4a403a',
      vlek: [
        [KOPG10, '#1f1b1a', 6, 1],
        [NEKG, '#a4502b', 6, 1],
        [BEFIJ, '#1f1b1a', 5, 1],
        [ZWARTGEZ, '#1f1b1a', 3, 1],
        [STREEP, '#f8f4ea', 3, 1]
      ]
    }),
    w: ijs({
      kop: '#c79c6c',
      nek: '#b0734a',
      rug: '#94785a',
      stuit: '#9a8264',
      borst: '#f1e6d2',
      flank: '#efe3cc',
      buik: '#fbf8ef',
      onder: '#f9f4e8',
      fvlek: '#4a392b',
      kstreep: '#33271d',
      bstreep: '#3b2d22',
      bn: 190,
      ba: 0.62,
      fstreep: '#4a392b',
      streep: '#33271d',
      dek: '#8c6f50',
      rand: '#d8bd96',
      oogom: '#5a432f',
      ring: '#f2e4ca',
      vlek: [
        [KOPG10, '#d3ab7a', 6, 1],
        [WANGG, '#c99c68', 6, 0.9],
        [ZIJKRUIN, '#4a382a', 5, 0.85],
        [KEELG, '#f4ead6', 5, 0.95],
        [NEKG, '#b06f45', 7, 0.8]
      ],
      extra: c => {
        // donkere hoekjes om de wang
        lijntje10(
          c,
          [
            [236, 152],
            [264, 172],
            [264, 198],
            [236, 210],
            [200, 202]
          ],
          3.4,
          280,
          '#33271d',
          0.8,
          9
        );
        lijntje10(
          c,
          [
            [160, 194],
            [188, 216],
            [224, 238],
            [246, 262]
          ],
          4,
          200,
          '#33271d',
          0.7,
          11
        );
      }
    })
  });
  /* ---------- Siberische boompieper ---------- */
  const sib = o => {
    const k = pieper(o),
      na = k.na;
    k.na = (c, e) => {
      na && na(c, e);
      // brede wenkbrauw: oranjegeel bij de snavel, wit achter het oog
      for (let i = 0; i < 420; i++) {
        const t = R(),
          x = 152 + t * 112,
          y = 138 - Math.sin(t * 2.6) * 17 + t * 16 + rr(-4.4, 4.4);
        pluk(c, x, y, 0.05 + t * 0.5, rr(8, 13), hex(t < 0.36 ? o.oranje : '#fbf7ea'), 0.9, 0.9, 3, 0.16);
      }
      // donkere rand erboven
      for (let i = 0; i < 190; i++) {
        const t = R();
        pluk(c, 158 + t * 110, 128 - Math.sin(t * 2.6) * 19 + t * 14 + rr(-1.8, 1.8), 0.05 + t * 0.5, rr(8, 12), hex('#3d3a24'), 0.7, 0.8, 3, 0.16);
      }
      // wit vlekje achter op de wang, met een zwart vlekje eronder
      for (let i = 0; i < 90; i++) pluk(c, 256 + rr(-7, 7), 170 + rr(-5, 5), 0.8 + rr(-0.3, 0.3), rr(6, 10), hex('#fbf6e6'), 0.9, 0.9, 3, 0.2);
      for (let i = 0; i < 90; i++) pluk(c, 258 + rr(-7, 7), 188 + rr(-5, 5), 0.8 + rr(-0.3, 0.3), rr(6, 10), hex('#33301f'), 0.85, 0.9, 3, 0.2);
    };
    // de rug is maar vaag gestreept
    k.over = pieper({ ...o, streep: mixh(o.rug, '#3a3622', 0.42) }).over;
    k.poot = '#d7a596';
    return k;
  };
  Object.assign(SOORT.siberischeboompieper.kleed, {
    m: sib({
      kruin: '#7d7d50',
      rug: '#84845a',
      keel: '#fbf5e4',
      wang: '#a29a6a',
      borst: '#f5e2b4',
      flank: '#f2e8cc',
      buik: '#fdfaf1',
      streep: '#26211a',
      oranje: '#e9b46a',
      dek: '#7d7d54',
      rand: '#c9c596',
      fn: 64,
      fd: 4.6
    }),
    j: sib({
      dons: 1.04,
      kruin: '#86835a',
      rug: '#8d8a62',
      keel: '#fbf4e2',
      wang: '#aaa074',
      borst: '#f3e0b8',
      flank: '#f1e6cc',
      buik: '#fcf8ee',
      streep: '#332c22',
      oranje: '#e6bd80',
      dek: '#85835c',
      rand: '#d2cb9e',
      fn: 58,
      fd: 4.2
    })
  });
  /* ---------- waterrietzanger ---------- */
  const water = o => {
    const k = riet25(o),
      over = k.over;
    k.over = (c, e) => {
      over(c, e);
      // geelwitte streep midden over de kruin
      veren(
        c,
        [
          [160, 108],
          [180, 92],
          [208, 82],
          [238, 86],
          [264, 104],
          [280, 128],
          [250, 106],
          [214, 96],
          [186, 101],
          [166, 114]
        ],
        o.strook,
        [0.93, 0.3],
        { lang: 12, aantal: 800, a: 0.9 }
      );
      // twee lichte banen over een zwart gestreepte rug
      strepen(c, e, {
        vak: [262, 170, 460, 380],
        n: 150,
        kl: '#2f261b',
        lang: 24,
        a: 0.72,
        dik: 4,
        waar: (x, y) => e.buiten(x, y) && y < x * 0.94 - 56
      });
      for (const d of [0, 32])
        for (let i = 0; i < 110; i++) {
          const t = i / 109,
            x = 292 + d * 0.8 + t * 120,
            y = 204 - d * 0.5 + t * 158;
          if (e.M.in(x + 8, y) < 0.95) continue;
          pluk(c, x + rr(-1.5, 1.5), y, 0.94 + rr(-0.05, 0.05), rr(14, 20), hex(o.strook), 0.9, 1.3, 3, 0.12);
        }
    };
    const na = k.na;
    k.na = (c, e) => {
      na(c, e);
      if (o.borststreep) strepen(c, e, { vak: [150, 250, 320, 450], n: 90, kl: '#6a5638', lang: 15, a: 0.6, dik: 1.6 });
    };
    k.poot = '#d6a688';
    k.w = gewoon(o.dek, '#44382b', o.rand, {
      midden: { links: '#43372a', rechts: '#382e23', rand: o.rand, randdik: 0.34 },
      groot: { links: '#43372a', rechts: '#382e23', rand: o.rand, randdik: 0.36 },
      tert: { links: '#33291f', rechts: '#2b2219', rand: o.strook, randr: o.strook, randdik: 0.3 }
    });
    return k;
  };
  void rietlijn;
  Object.assign(SOORT.waterrietzanger.kleed, {
    m: water({
      rug: '#b09a62',
      kap: '#2f261c',
      stuit: '#b8944e',
      borst: '#f3e6bc',
      flank: '#efdcaa',
      buik: '#faf5e2',
      dek: '#9d8654',
      rand: '#dcc68c',
      strook: '#f1dc98',
      borststreep: 1
    }),
    j: water({
      dons: 1.06,
      rug: '#bfa25e',
      kap: '#382c1f',
      stuit: '#c49a4e',
      borst: '#f6e6b0',
      flank: '#f1dc9c',
      buik: '#fbf4da',
      dek: '#a88c52',
      rand: '#e6cc88',
      strook: '#f5dd88',
      mondhoek: '#efcb72'
    })
  });
}
