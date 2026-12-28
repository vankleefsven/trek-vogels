// Zevenenveertigste groep, bij de pier: noordse stormvogel, kleine jager, grote zee-eend, parelduiker en paarse strandloper.
// Achtergrond: de winterzee met een lange pier van stenen en een rood torentje op de kop.
function pierzee(B, H2) {
  const k = winterzee(B, H2),
    c = k.getContext('2d'),
    s = B / 800,
    h = 0.515 * H2;
  zaad = 4703;
  // grijzer weer
  c.globalCompositeOperation = 'multiply';
  c.fillStyle = '#dfe6ea';
  c.fillRect(0, 0, B, H2);
  c.globalCompositeOperation = 'source-over';
  c.filter = `blur(${3.4 * s}px)`;
  // toren op de kop
  const x = 170 * s,
    w = 13 * s,
    top = h - 96 * s;
  const rood = c.createLinearGradient(x - w, 0, x + w, 0);
  rood.addColorStop(0, '#8d3a2f');
  rood.addColorStop(0.5, '#b9564a');
  rood.addColorStop(1, '#85352b');
  c.fillStyle = rood;
  c.beginPath();
  c.moveTo(x - w, h);
  c.lineTo(x - w * 0.72, top);
  c.lineTo(x + w * 0.72, top);
  c.lineTo(x + w, h);
  c.fill();
  c.fillStyle = '#e9e4da';
  c.fillRect(x - w * 0.86, h - 62 * s, w * 1.72, 20 * s);
  c.fillStyle = '#5a4a48';
  c.fillRect(x - w * 0.9, top - 4 * s, w * 1.8, 5 * s);
  c.fillRect(x - w * 0.5, top - 20 * s, w, 17 * s);
  c.beginPath();
  c.arc(x, top - 20 * s, w * 0.56, Math.PI, 0);
  c.fill();
  // stenen van de pier: laag bij de kop, hoger naar rechts
  for (let i = 0; i < 520; i++) {
    const t = R(),
      X = 120 + t * 720,
      hoogte = 12 + t * 34,
      y = h + (9 - R() * hoogte) * s,
      v = rr(0.78, 1.12);
    c.fillStyle = css([92 * v, 98 * v, 104 * v], rr(0.5, 0.9));
    c.beginPath();
    c.ellipse(X * s, y, rr(6, 15) * s, rr(4, 9) * s, rr(-0.4, 0.4), 0, 7);
    c.fill();
  }
  // schuim tegen de stenen
  for (let i = 0; i < 90; i++) {
    c.fillStyle = `rgba(246,248,248,${rr(0.2, 0.7)})`;
    c.beginPath();
    c.ellipse(rr(110, 830) * s, h + rr(6, 16) * s, rr(8, 30) * s, rr(1.4, 4.4) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { lijf, golfjes, spiegelw, FLANK, zijde28, schouder28, ZEE35, jager39, maat39, duiker40, strepenlijn40, fuutvorm40, snav32, strandl9 } =
      HULP6,
    ZZ = SOORT.zwartezeeeend,
    WE = SOORT.wildeeend,
    ZM = SOORT.zilvermeeuw,
    SL = SOORT.strandloper,
    ZEE = { ...ZEE35, decor: pierzee };
  // grote, natte stenen van de pier met wier en zeepokken
  const STENEN = [
    [
      [-40, 690],
      [20, 634],
      [150, 622],
      [236, 664],
      [250, 740],
      [180, 820],
      [-40, 820]
    ],
    [
      [600, 700],
      [640, 636],
      [770, 612],
      [850, 640],
      [850, 820],
      [600, 820]
    ],
    [
      [180, 706],
      [250, 650],
      [400, 640],
      [560, 642],
      [640, 690],
      [668, 760],
      [640, 830],
      [170, 830]
    ]
  ];
  const stenen =
    (op = 0) =>
    c => {
      zaad = 4711;
      STENEN.forEach((P, i) => {
        const L = lijn(
            P.map(([x, y]) => [x, y > 800 ? y : y - op]),
            1,
            9
          ),
          y0 = Math.min(...P.map(p => p[1])) - op;
        c.save();
        c.shadowColor = 'rgba(20,28,34,.5)';
        c.shadowBlur = 16 * K;
        c.shadowOffsetY = 5 * K;
        pad(c, L);
        const g = c.createLinearGradient(0, y0, 0, y0 + 190);
        g.addColorStop(0, ['#8d9194', '#878b8f', '#9b9fa1'][i]);
        g.addColorStop(0.3, '#6d7276');
        g.addColorStop(1, '#43484d');
        c.fillStyle = g;
        c.fill();
        c.shadowColor = 'transparent';
        c.clip();
        // korrel van het steen
        for (let j = 0; j < 2600; j++) {
          const x = rr(-20, 820),
            y = rr(y0, 800);
          c.fillStyle = R() < 0.5 ? `rgba(226,230,230,${rr(0.05, 0.3)})` : `rgba(28,32,36,${rr(0.05, 0.3)})`;
          c.beginPath();
          c.ellipse(x, y, rr(0.8, 3.4), rr(0.6, 1.8), rr(-0.4, 0.4), 0, 7);
          c.fill();
        }
        // wier onderaan
        for (let j = 0; j < 520; j++) {
          const x = rr(-20, 820),
            y = rr(y0 + 84, 800),
            l = rr(10, 30);
          c.strokeStyle = css(hex(['#5f6a34', '#4b5530', '#7b7f3e', '#6a5a34'][(R() * 4) | 0]), rr(0.4, 0.85));
          c.lineWidth = rr(1.4, 3.4);
          c.beginPath();
          c.moveTo(x, y);
          c.quadraticCurveTo(x + rr(-7, 7), y + l * 0.5, x + rr(-8, 8), y + l);
          c.stroke();
        }
        // zeepokken
        for (let j = 0; j < 46; j++) {
          const x = rr(-20, 820),
            y = rr(y0 + 34, y0 + 110),
            r = rr(2.6, 5.4);
          c.fillStyle = 'rgba(224,220,208,.85)';
          c.beginPath();
          c.arc(x, y, r, 0, 7);
          c.fill();
          c.fillStyle = 'rgba(70,66,62,.8)';
          c.beginPath();
          c.arc(x, y, r * 0.36, 0, 7);
          c.fill();
        }
        c.restore();
        // natte glans langs de bovenrand
        c.save();
        pad(c, L);
        c.clip();
        pad(c, L);
        c.strokeStyle = 'rgba(236,242,244,.55)';
        c.lineWidth = 5;
        c.stroke();
        c.restore();
      });
    };
  // zware, spitse snavel van de grote zee-eend
  const SNAV =
    f =>
    ([x, y]) => [178 - (178 - x) * f, 260 + (y - 260) * 1.06];
  // de haaksnavel van een stormvogel, op de kop van een eend
  const HAAK = ([x, y]) => [178 - (199 - x) * 0.88, 254 + (y - 238) * 1.02];
  const RECHT = ([x, y]) => [186 - (186 - x) * 0.96, 158 + (y - 158) * 1.02 + (x < 150 ? (150 - x) * 0.02 : 0)];
  Object.assign(SOORT, {
    stormvogel: {
      ...WE,
      ...ZEE,
      boven: ZM.boven.map(HAAK),
      beneden: ZM.beneden.map(HAAK),
      mond: ZM.mond.map(HAAK),
      basis: [174, 234, 274],
      vleugel: [
        [300, 408],
        [716, 440]
      ],
      wdik: 1.4,
      staart: { van: [640, 458], naar: [746, 440], dik: 1.1 },
      kleed: {}
    },
    kleinejager: {
      ...ZM,
      ...maat39(ZM, [200, 236], 0.86, 0.84),
      decor: pierzee,
      zit: stenen(64),
      staartf: (c, S, q) => {
        const o = { links: q('#43372e'), rechts: q('#332a24'), rand: q('#6a5a4c'), randdik: 0.12, schaduw: 0.3, punt: 0.7, spits: 1.4 };
        for (const [e, b] of [
          [[712, 462], -3],
          [[718, 446], -5]
        ])
          pen(c, [560, 384], e, b, 14, o);
        // twee lange, spitse pennen in het midden
        if (S.lang)
          for (const [e, b] of [
            [[778, 492], -7],
            [[784, 478], -9]
          ])
            pen(c, [580, 392], e, b, 8.6, { ...o, punt: 0.4, spits: 1 });
      },
      kleed: {}
    },
    grotezeeeend: { ...ZZ, ...ZEE, boven: ZZ.boven.map(SNAV(1.06)), beneden: ZZ.beneden.map(SNAV(1.06)), mond: ZZ.mond.map(SNAV(1.06)), kleed: {} },
    parelduiker: { ...fuutvorm40(0.86, 1.22, RECHT), ...ZEE, kleed: {} },
    paarsestrandloper: { ...SL, ...snav32(SL, [206, 238], 0.92, 0.92, -3), decor: pierzee, zit: stenen(), kleed: {} }
  });
  /* ---------- noordse stormvogel ---------- */
  const SV = SOORT.stormvogel;
  const storm = o => ({
    dons: 0.84,
    veld: lijf({ kop: '#f6f3eb', borst: '#f6f3eb', rug: o.rug, flank: '#f1eee6', stuit: '#c9cbc9', hals: '#f3f0e8' }),
    vlek: [
      [
        [
          [272, 330],
          [310, 344],
          [350, 366],
          [420, 380],
          [420, 420],
          [330, 420],
          [286, 380]
        ],
        o.rug,
        9,
        0.9
      ]
    ],
    na: c => {
      golfjes(c, FLANK, '#c9c6bd', 300, 0.24);
      // donker vlekje voor het oog
      for (let i = 0; i < 120; i++) pluk(c, 200 + rr(-9, 7), 224 + rr(-7, 6), 0.3 + rr(-0.4, 0.4), rr(5, 9), hex('#4a4a4c'), 0.34, 0.7, 3, 0.2);
    },
    over: c => zijde28(c, '#f3f0e8', '#d3d0c7', 0.2),
    schild: c => {
      // buisneus boven op de snavel en een gele haak
      c.save();
      pad(c, lijn(SV.boven, 1, 10));
      c.clip();
      const g = c.createLinearGradient(100, 0, 178, 0);
      g.addColorStop(0, css(hex(o.geel), 1));
      g.addColorStop(0.3, css(hex(o.geel), 0.9));
      g.addColorStop(0.5, css(hex(o.geel), 0));
      c.fillStyle = g;
      c.fillRect(80, 200, 110, 100);
      c.restore();
      const [bx, by] = HAAK([172, 222]);
      c.save();
      c.shadowColor = 'rgba(30,34,38,.45)';
      c.shadowBlur = 4 * K;
      c.fillStyle = '#77848c';
      c.beginPath();
      c.moveTo(bx + 14, by - 9);
      c.quadraticCurveTo(bx - 12, by - 8, bx - 26, by + 2);
      c.lineTo(bx - 25, by + 13);
      c.quadraticCurveTo(bx - 8, by + 9, bx + 14, by + 4);
      c.closePath();
      c.fill();
      c.shadowColor = 'transparent';
      c.fillStyle = '#23262a';
      c.beginPath();
      c.ellipse(bx - 25.4, by + 7, 2.6, 5, 0.1, 0, 7);
      c.fill();
      c.strokeStyle = 'rgba(214,224,228,.7)';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(bx + 10, by - 6);
      c.quadraticCurveTo(bx - 10, by - 5, bx - 22, by + 3);
      c.stroke();
      c.restore();
    },
    onder: '#dfe0dc',
    snavel: ['#93a0a4', '#a3a88e'],
    punt: o.geel,
    borstel: '#f6f3eb',
    oog: { om: '#8a8a88', iris: '#1d1512', ring: '#dcd9d0' },
    wingschaduw: 0.34,
    w: gewoon(o.rug, '#5d666d', o.rand, {
      hand: { links: '#565d63', rechts: '#454b51', rand: '#7d868c', randdik: 0.14 }
    }),
    staart: { kl: '#c3c7c7', rand: '#e3e4e0', buiten: '#dfe0dc' }
  });
  Object.assign(SV.kleed, {
    m: storm({ rug: '#8f9aa2', rand: '#b9c1c5', geel: '#e2c04c' }),
    j: storm({ rug: '#97a2a9', rand: '#cbd1d3', geel: '#c9b166' })
  });
  /* ---------- kleine jager ---------- */
  const PETJ = [
      [180, 238],
      [186, 204],
      [208, 180],
      [240, 171],
      [274, 184],
      [290, 210],
      [284, 236],
      [256, 234],
      [226, 232],
      [204, 238],
      [190, 246]
    ],
    BAND = [
      [222, 372],
      [250, 340],
      [300, 330],
      [340, 372],
      [330, 420],
      [280, 430],
      [234, 416]
    ];
  Object.assign(SOORT.kleinejager.kleed, {
    m: (() => {
      const k = jager39({
        rug: '#4f443b',
        dek: '#4a3f37',
        schub: '#463b33',
        rand: '#75675a',
        arm: '#5f5347',
        kop: '#efe6cf',
        nek: '#ecdcb0',
        hals: '#f3ecda',
        borst: '#f1ece0',
        buik: '#f3efe5',
        licht: '#6d5f52',
        n: 60
      });
      k.vlek = [
        [BAND, '#a99a88', 14, 0.6],
        [PETJ, '#2e2723', 4, 1]
      ];
      k.lang = 1;
      k.borstel = '#2e2723';
      k.na = c => {
        // geelwitte wang
        for (let i = 0; i < 260; i++) pluk(c, rr(232, 292), rr(244, 292), 0.9 + rr(-0.3, 0.3), rr(9, 16), hex('#ead79e'), 0.4, 0.7, 3, 0.2);
      };
      k.w = {
        ...k.w,
        hand: () => ({ links: '#2b2420', rechts: '#211b18', rand: '#4a3f36', randdik: 0.12, kleurT: q => (q < 0.42 ? hex('#efe8da') : null) })
      };
      return k;
    })(),
    j: jager39({
      rug: '#5f4a38',
      dek: '#59432f',
      schub: '#4a3626',
      rand: '#c79a68',
      arm: '#9a7450',
      kop: '#8d7050',
      nek: '#9c7d5a',
      hals: '#977955',
      borst: '#a3835f',
      buik: '#ad8f6c',
      licht: '#d8b283',
      n: 380
    })
  });
  /* ---------- grote zee-eend ---------- */
  const GZ = SOORT.grotezeeeend;
  Object.assign(GZ.kleed, {
    m: {
      ...ZZ.kleed.m,
      vlek: [],
      na: c => {
        golfjes(c, FLANK, '#37353b', 500, 0.4);
        // wit komma'tje onder het oog
        for (let i = 0; i < 150; i++) {
          const t = R(),
            a = 2.5 - t * 2.1;
          pluk(
            c,
            217 + Math.cos(a) * 17,
            222 + Math.sin(a) * 14 - (t > 0.75 ? (t - 0.75) * 26 : 0),
            a + 4.7,
            rr(5, 9),
            hex('#fbfaf6'),
            0.95,
            0.8,
            3,
            0.2
          );
        }
      },
      schild: c => {
        // gele zijkant, donkere knobbel en rand
        for (const P of [GZ.boven, GZ.beneden]) {
          c.save();
          pad(c, lijn(P, 1, 10));
          c.clip();
          const X = P.map(p => p[0]),
            a = Math.min(...X),
            b = Math.max(...X),
            g = c.createLinearGradient(a, 0, b, 0);
          g.addColorStop(0, 'rgba(232,140,60,.95)');
          g.addColorStop(0.3, 'rgba(240,176,58,.98)');
          g.addColorStop(0.66, 'rgba(242,186,66,.98)');
          g.addColorStop(0.84, 'rgba(242,186,66,0)');
          c.fillStyle = g;
          c.fillRect(a, 180, b - a, 160);
          c.restore();
        }
        // donkere bovenrand
        c.save();
        pad(c, lijn(GZ.boven, 1, 10));
        c.clip();
        c.strokeStyle = 'rgba(27,25,29,.9)';
        c.lineWidth = 11;
        c.beginPath();
        GZ.boven.slice(1, 6).forEach(([x, y], i) => (i ? c.lineTo(x, y - 2) : c.moveTo(x, y - 2)));
        c.stroke();
        c.restore();
      },
      punt: '#d9583a',
      oog: { om: '#151418', iris: '#eef0ee', ring: '#3a383c' },
      w: spiegelw('#27262a', '#1a191d', '#3b3940', '#f6f4ee')
    },
    v: {
      ...ZZ.kleed.v,
      veld: lijf({ kop: '#4d3e35', borst: '#5b4a3e', rug: '#4a3d35', flank: '#5c4b40', stuit: '#46392f' }),
      vlek: [
        [
          [
            [176, 230],
            [194, 222],
            [206, 240],
            [200, 268],
            [184, 276],
            [174, 256]
          ],
          '#cdbba6',
          8,
          0.9
        ],
        [
          [
            [246, 230],
            [272, 226],
            [286, 244],
            [276, 264],
            [252, 264],
            [240, 248]
          ],
          '#cdbba6',
          8,
          0.9
        ]
      ],
      borstel: '#8a7664',
      oog: { om: '#30261f', iris: '#3a2217', ring: '#6d5b4d' },
      w: spiegelw('#4f4239', '#3a2f28', '#75645a', '#f3f0e8')
    }
  });
  /* ---------- parelduiker ---------- */
  const PD = SOORT.parelduiker,
    lap = P => P.map(PD.h);
  // rijen witte blokjes op de schouder
  const blokjes = c => {
    zaad = 4721;
    for (let r = 0; r < 5; r++)
      for (let i = 0; i < 10 - r; i++) {
        const x = 318 + i * 21 + r * 9,
          y = 434 + r * 12 + i * 4.4 + Math.abs(i - 4) * 0.7;
        c.save();
        c.translate(x, y);
        c.rotate(0.26);
        c.fillStyle = `rgba(248,246,240,${rr(0.86, 0.98)})`;
        c.fillRect(-7.4, -3.4, 14.6, 6.6 - r * 0.4);
        c.restore();
      }
  };
  Object.assign(PD.kleed, {
    m: duiker40(PD, {
      kruin: '#9a9fa3',
      wang: '#8f9499',
      nek: '#a4a9ac',
      hals: '#1d1c22',
      borst: '#f4f1ea',
      effen: 1,
      rug: '#24242a',
      flank: '#3a3a3f',
      fl: '#222228',
      vr: '#4a4a52',
      snavel: ['#2d2d31', '#17171a'],
      oog: { om: '#4f2a26', iris: '#a5301f', ring: '#7a6a68' },
      vlek: [
        [
          lap([
            [186, 176],
            [212, 180],
            [236, 200],
            [246, 250],
            [250, 310],
            [246, 346],
            [214, 350],
            [203, 300],
            [196, 240]
          ]),
          (x, y) => mix(hex('#17161c'), hex('#3c2a52'), klem(0.5 + Math.sin(x * 0.06 + y * 0.04) * 0.5) * 0.7),
          3,
          1
        ]
      ],
      na: c => {
        // witte strepen opzij van de hals en op de borst
        strepenlijn40(
          c,
          [0, 1, 2, 3].map(i =>
            lap([
              [250 + i * 7, 268 + i * 8],
              [250 + i * 7, 310],
              [246 + i * 8, 350],
              [240 + i * 12, 420],
              [226 + i * 13, 470]
            ])
          ),
          1.7,
          300,
          '#f8f6f0',
          0.9
        );
        strepenlijn40(
          c,
          [0, 1, 2, 3].map(i =>
            lap([
              [254 + i * 7, 306],
              [250 + i * 8, 352],
              [246 + i * 12, 420],
              [234 + i * 13, 470]
            ])
          ),
          1.5,
          220,
          '#24232a',
          0.9
        );
      },
      over: blokjes
    }),
    w: duiker40(PD, {
      kruin: '#6c6c6e',
      wang: '#8a8a8a',
      nek: '#7b7a7a',
      hals: '#f9f7f1',
      borst: '#faf8f2',
      effen: 1,
      rug: '#46433f',
      flank: '#5a5650',
      fl: '#3d3a36',
      vr: '#625e59',
      snavel: ['#8f959b', '#55595e'],
      punt: '#2d2f33',
      oog: { om: '#4f3a34', iris: '#7d2f22', ring: '#8f8a86' },
      vlek: [
        [
          lap([
            [176, 134],
            [200, 100],
            [240, 92],
            [270, 118],
            [280, 170],
            [276, 240],
            [286, 330],
            [262, 330],
            [252, 240],
            [244, 176],
            [220, 158],
            [190, 154]
          ]),
          '#6a6a6c',
          5,
          0.95
        ],
        [
          lap([
            [182, 168],
            [206, 166],
            [230, 176],
            [240, 214],
            [244, 270],
            [250, 330],
            [252, 380],
            [232, 420],
            [208, 410],
            [200, 380],
            [200, 320],
            [196, 250],
            [188, 204]
          ]),
          '#faf8f2',
          4,
          0.97
        ]
      ],
      over: c => {
        // witte vlek achter op de flank
        for (let i = 0; i < 700; i++) {
          const a = R() * 6.283,
            r = Math.sqrt(R());
          pluk(
            c,
            560 + Math.cos(a) * 62 * r,
            560 + Math.sin(a) * (15 + 5 * Math.sin(a * 5)) * r,
            0.05 + rr(-0.14, 0.14),
            rr(14, 24),
            hex('#f8f6ef'),
            0.85,
            0.9,
            4,
            0.16
          );
        }
      }
    })
  });
  /* ---------- paarse strandloper ---------- */
  const PS = SOORT.paarsestrandloper;
  const oranje = (kl, f) => c => {
    for (const P of [PS.boven, PS.beneden]) {
      c.save();
      pad(c, lijn(P, 1, 10));
      c.clip();
      const X = P.map(p => p[0]),
        a = Math.min(...X),
        b = Math.max(...X),
        g = c.createLinearGradient(a, 0, b, 0);
      g.addColorStop(0, css(hex(kl), 0));
      g.addColorStop(1 - f, css(hex(kl), 0));
      g.addColorStop(1 - f * 0.5, css(hex(kl), 0.95));
      g.addColorStop(1, css(hex(kl), 1));
      c.fillStyle = g;
      c.fillRect(a, 150, b - a, 200);
      c.restore();
    }
  };
  // donkere strepen langs de flank
  const flank = (c, e, n, a) =>
    bandjes(
      c,
      [
        [270, 400],
        [330, 420],
        [400, 452],
        [500, 462],
        [570, 456],
        [500, 492],
        [400, 502],
        [320, 482],
        [276, 440]
      ],
      { kl: '#55505a', romp: SL.romp, n, stap: 21, br: 13, dik: 9, bol: 3, pijl: 4, richting: e.richting, a }
    );
  const paars = o => {
    const k = strandl9(o),
      na = k.na;
    k.na = (c, e) => {
      na(c, e);
      flank(c, e, 62, 0.7);
    };
    k.poot = o.poot;
    k.schild = oranje('#dd8a34', o.or);
    k.borstel = '#d9d4cc';
    return k;
  };
  Object.assign(PS.kleed, {
    m: paars({
      kruin: '#5b4638',
      nek: '#8b7f76',
      wang: '#a79b90',
      hals: '#a89d94',
      borst: '#b1a69c',
      rug: '#43383a',
      flank: '#e6e1d8',
      buik: '#f4f1e9',
      dek: '#6a6266',
      slag: '#3a363c',
      rand: '#c9bfb4',
      schub: '#2a2428',
      zoom: '#d9c6a8',
      zd: 0.24,
      vuur: '#b0673a',
      vuurn: 0.4,
      streep: '#3f3532',
      sn: 720,
      sa: 0.6,
      brauw: '#d3c9bc',
      poot: '#c98a42',
      or: 0.4
    }),
    w: paars({
      kruin: '#57525c',
      nek: '#625d67',
      wang: '#6b6670',
      hals: '#716c75',
      borst: '#7d7881',
      rug: '#4c4752',
      flank: '#eae7e1',
      buik: '#f6f3ec',
      dek: '#66616b',
      slag: '#3b3840',
      rand: '#b3aeb3',
      schub: '#423d49',
      zoom: '#85808b',
      zd: 0.16,
      streep: '#4a4550',
      sn: 300,
      sa: 0.3,
      brauw: '#8d8892',
      poot: '#d99238',
      or: 0.62
    })
  });
}
