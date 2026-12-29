// Zestiende groep, boven de stad: kokmeeuw, zilvermeeuw, gierzwaluw, huiszwaluw en halsbandparkiet.
// Achtergrond: daken en een gracht in avondlicht, ver uit focus.
function stad(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.62;
  zaad = 71;
  const g = c.createLinearGradient(0, 0, 0, H2);
  [
    [0, '#cfdcdc'],
    [0.34, '#ece7d6'],
    [0.6, '#f2dfc2'],
    [1, '#d9c7a4']
  ].forEach(([p, q]) => g.addColorStop(p, q));
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.74, h * 0.6, 0, B * 0.74, h * 0.6, B * 0.6);
  zon.addColorStop(0, 'rgba(255,246,220,.95)');
  zon.addColorStop(1, 'rgba(255,246,220,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, H2);
  c.filter = `blur(${20 * s}px)`;
  for (let i = 0; i < 14; i++) {
    c.fillStyle = `rgba(255,253,246,${rr(0.2, 0.5)})`;
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, rr(20, 260) * s, rr(60, 170) * s, rr(8, 24) * s, 0, 0, 7);
    c.fill();
  }
  // twee rijen gevels: trapgevels, klokgevels en puntdaken
  const huis = (x, b, y, t, kl) => {
    c.fillStyle = kl;
    c.beginPath();
    c.moveTo(x * s, H2);
    c.lineTo(x * s, y * s);
    if (t === 0) {
      c.lineTo((x + b / 2) * s, (y - b * 0.62) * s);
    } else if (t === 1) {
      for (let i = 0; i < 4; i++) {
        c.lineTo((x + (i * b) / 8) * s, (y - i * 17) * s);
        c.lineTo((x + ((i + 1) * b) / 8) * s, (y - i * 17) * s);
      }
      c.lineTo((x + b / 2) * s, (y - 62) * s);
      for (let i = 3; i >= 0; i--) {
        c.lineTo((x + b - ((i + 1) * b) / 8) * s, (y - i * 17) * s);
        c.lineTo((x + b - (i * b) / 8) * s, (y - i * 17) * s);
      }
    } else {
      c.quadraticCurveTo((x + b * 0.26) * s, (y - 6) * s, (x + b * 0.3) * s, (y - 44) * s);
      c.quadraticCurveTo((x + b * 0.5) * s, (y - 78) * s, (x + b * 0.7) * s, (y - 44) * s);
      c.quadraticCurveTo((x + b * 0.74) * s, (y - 6) * s, (x + b) * s, y * s);
    }
    c.lineTo((x + b) * s, y * s);
    c.lineTo((x + b) * s, H2);
    c.closePath();
    c.fill();
  };
  c.filter = `blur(${9 * s}px)`;
  for (let x = -60, i = 0; x < 840; i++) {
    const b = rr(66, 110);
    huis(x, b, rr(440, 486), i % 3, css(hex(['#d8c3a4', '#cdb498', '#dccdb2'][i % 3]), 0.85));
    x += b;
  }
  c.filter = `blur(${7 * s}px)`;
  for (let x = -90, i = 1; x < 840; i++) {
    const b = rr(82, 128),
      y = rr(520, 566);
    huis(x, b, y, i % 3, css(hex(['#b88f74', '#a8806a', '#c3a384', '#9d8a78'][i % 4]), 0.9));
    // ramen met avondlicht
    for (let r = 0; r < 3; r++)
      for (let q = 0; q < 2; q++) {
        c.fillStyle = R() < 0.4 ? 'rgba(255,232,176,.75)' : 'rgba(96,84,76,.4)';
        c.fillRect((x + b * (0.2 + q * 0.38)) * s, (y + 24 + r * 60) * s, b * 0.2 * s, 32 * s);
      }
    x += b;
  }
  // boomkruinen langs de kade
  c.filter = `blur(${11 * s}px)`;
  for (let i = 0; i < 70; i++) {
    const x = rr(-30, 830);
    if (Math.sin(x * 0.014) < 0) continue;
    c.fillStyle = css(hex(['#93a077', '#7f8f69', '#a9b184'][(R() * 3) | 0]), rr(0.3, 0.6));
    c.beginPath();
    c.ellipse(x * s, rr(610, 740) * s, rr(20, 46) * s, rr(18, 40) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  const w = c.createLinearGradient(0, 0, 0, H2);
  w.addColorStop(0, 'rgba(255,250,236,.1)');
  w.addColorStop(1, 'rgba(120,92,64,.12)');
  c.fillStyle = w;
  c.fillRect(0, 0, B, H2);
  return k;
}
{
  const VD = SOORT.visdief,
    BZ = SOORT.boerenzwaluw,
    G = { s: [330, 280], t: [660, 404], b: [420, 430], h: [238, 214], n: [256, 304] },
    WIT = '#f6f3eb',
    tint = (kl, a, b) => {
      const q = rr(a, b);
      return hex(kl).map(v => Math.min(252, v * q));
    };
  const vlak = (P, kl, n, r = 0.95) => [P, kl, n, r];
  // bakstenen muurtje met een dekplaat van zandsteen
  const steen = (c, x, y, b, h, kl) => {
    const g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, css(mix(hex(kl), [255, 246, 226], 0.22)));
    g.addColorStop(1, css(hex(kl).map(v => v * 0.78)));
    c.fillStyle = g;
    c.beginPath();
    c.roundRect(x, y, b, h, 3.5);
    c.fill();
  };
  const BAKSTEEN = ['#a8664a', '#9a5a42', '#b57454', '#a1614a'];
  const vlekjes = (c, x0, y0, x1, y1, n) => {
    for (let i = 0; i < n; i++) {
      c.fillStyle = css(hex(['#8d8064', '#f1e8d0', '#a99c7e', '#b8bb8a'][(R() * 4) | 0]), rr(0.08, 0.36));
      c.beginPath();
      c.ellipse(rr(x0, x1), rr(y0, y1), rr(0.6, 5), rr(0.5, 2.2), 0, 0, 7);
      c.fill();
    }
  };
  const muurtje = (c, y) => {
    zaad = 21;
    c.fillStyle = '#b8a88e';
    c.fillRect(-10, y + 58, 830, 200);
    for (let r = 0; r < 5; r++) for (let i = -1; i < 9; i++) steen(c, i * 104 + (r % 2) * 52, y + 62 + r * 30, 99, 26, BAKSTEEN[(R() * 4) | 0]);
    c.save();
    c.shadowColor = 'rgba(40,26,14,.45)';
    c.shadowBlur = 10 * K;
    c.shadowOffsetY = 5 * K;
    steen(c, -20, y, 850, 54, '#cbbd9f');
    c.restore();
    vlekjes(c, -10, y + 2, 810, y + 52, 900);
  };
  /* ---------- meeuwen ---------- */
  const zwem = (c, x, y, kl, s) => {
    const p = hex(kl);
    c.save();
    c.shadowColor = 'rgba(40,26,14,.4)';
    c.shadowBlur = 5 * K;
    c.shadowOffsetY = 3 * K;
    c.fillStyle = css(p.map(v => v * 0.86));
    c.beginPath();
    c.moveTo(x, y - 8 * s);
    c.lineTo(x - 50 * s, y + 6 * s);
    c.quadraticCurveTo(x - 30 * s, y + 4 * s, x - 22 * s, y + 13 * s);
    c.quadraticCurveTo(x - 4 * s, y + 5 * s, x + 14 * s, y + 13 * s);
    c.closePath();
    c.fill();
    c.restore();
    for (const [dx, dy] of [
      [-50, 6],
      [-22, 13],
      [14, 13]
    ])
      buis(
        c,
        [
          [x, y - 7 * s],
          [x + dx * 0.55 * s, y + dy * 0.36 * s],
          [x + dx * s, y + dy * s]
        ],
        5.4 * s,
        3 * s,
        p
      );
  };
  const meeuwpoot = (o, y, kl2) => ({
    voet: (c, kl) => {
      const rand = '#' + kl.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
      for (const [x, w, v] of [
        [446, 11, 0.84],
        [388, 12.6, 1]
      ]) {
        const d = kl.map(q => q * v);
        buis(
          c,
          [
            [x + 6, 420],
            [x + 12, (430 + y) / 2],
            [x, y - 5]
          ],
          w,
          w * 0.86,
          d
        );
        zwem(c, x, y, v < 1 ? '#' + d.map(q => Math.round(q).toString(16).padStart(2, '0')).join('') : rand, o);
      }
    }
  });
  const kortstaart = (c, S, q) => {
    const wit = q(S.st || WIT),
      o = { links: wit, rechts: wit.map(v => v * 0.94), rand: wit.map(v => v * 0.9), randdik: 0.12, schaduw: 0.3, punt: 0.86, spits: 2 };
    for (const [e, b] of [
      [[712, 462], -3],
      [[718, 446], -5],
      [[720, 430], -7]
    ])
      pen(c, [560, 384], e, b, 15, { ...o, kleurT: t => (S.stband && t > 0.8 && t < 0.95 ? hex(S.stband) : null) });
  };
  const meeuw = o => ({
    dons: o.dons || 0.84,
    st: o.st,
    stband: o.stband,
    veld: velden(G, {
      kruin: o.kop || WIT,
      nek: o.nek || o.kop || WIT,
      wang: o.kop || WIT,
      hals: o.hals || WIT,
      borst: o.borst || WIT,
      rug: o.rug,
      flank: o.borst || WIT,
      buik: o.buik || o.borst || WIT
    }),
    vlek: o.vlek || [],
    na: o.na,
    schild: o.schild,
    snavel: o.snavel,
    punt: o.punt,
    onderpunt: o.punt,
    oog: { iris: o.iris || '#2a1a12', om: o.om || '#3a3230', ring: o.ring || '#8b7f76', ringa: 0.9, ringw: o.ringw || 1.2 },
    borstel: o.kop || WIT,
    poot: o.poot,
    wingschaduw: 0.34,
    w: {
      klein: o.boeg
        ? [
            [205, 205, o.boeg],
            [250, 185, o.boeg],
            [295, 190, o.rug]
          ]
        : [
            [205, 205, o.rug],
            [250, 185, o.rug],
            [295, 190, o.rug]
          ],
      midden: { links: o.dek || o.rug, rechts: o.dek || mixh(o.rug, '#7e858c', 0.2), rand: o.rand },
      groot: { links: o.dek || o.rug, rechts: o.dek || mixh(o.rug, '#7e858c', 0.24), rand: o.rand },
      arm: { links: o.dek || mixh(o.rug, '#8a9097', 0.3), rechts: o.dek || '#959ba1', rand: o.armrand || '#f3f2ec', randdik: 0.3 },
      tert: { links: o.dek || o.rug, rechts: o.dek || o.rug, rand: o.armrand || '#f3f2ec', randr: o.armrand || '#f3f2ec', randdik: 0.24 },
      hand: i => ({
        links: o.hand || '#1d1d20',
        rechts: '#17171a',
        rand: o.handrand || '#2a2a2e',
        randdik: 0.12,
        kleurT: o.spiegel ? q => (q > (i % 2 ? 0.95 : 0.975) ? hex('#f6f4ee') : null) : null
      }),
      duim: { links: o.boeg || o.rug, rand: o.rand },
      flank: 1.6
    },
    over: o.schub
      ? c =>
          dekveren(c, G, {
            lang: 50,
            br: 13,
            rijen: 6,
            v: [-34, 30],
            u: [-0.02, 0.56],
            kl: () => [mixs(o.schub, o.rug, R() * 0.3), o.rand, 0.34]
          })
      : null
  });
  // spikkels in lijnen, voor kop en borst van jonge meeuwen en de winterkop
  const spikkel =
    (P, kl, n, a = 0.5) =>
    (c, e) =>
      strepen7(c, P, { n, richting: e.richting, lang: 15, kl, a, br: 1.3 });
  const KAPK = [
    [182, 238],
    [186, 206],
    [208, 182],
    [240, 174],
    [272, 186],
    [286, 212],
    [282, 246],
    [262, 272],
    [232, 280],
    [206, 272],
    [190, 258]
  ];
  const ROMPM = VD.romp;
  /* ---------- zwaluwen ---------- */
  const gier = o => ({
    dons: o.dons || 0.78,
    veld: deelveld({ kruin: o.kop, nek: o.rug, rug: o.rug, keel: o.keel, borst: o.borst, buik: o.borst, flank: o.borst }),
    vlek: [
      vlak(
        [
          [138, 170],
          [160, 172],
          [188, 184],
          [200, 206],
          [186, 230],
          [160, 238],
          [140, 226],
          [134, 196]
        ],
        o.keel,
        7,
        0.9
      ),
      ...(o.voorhoofd
        ? [
            vlak(
              [
                [138, 160],
                [142, 132],
                [158, 112],
                [174, 116],
                [170, 138],
                [158, 154]
              ],
              o.voorhoofd,
              6,
              0.8
            )
          ]
        : [])
    ],
    na: (c, e) => strepen(c, e, { vak: [180, 84, 330, 260], n: 80, kl: o.glans, lang: 12, a: 0.2 }),
    over: (c, e) => {
      strepen(c, e, { vak: [250, 120, 500, 460], n: 120, kl: o.glans, lang: 17, a: 0.2, waar: (x, y) => e.buiten(x, y) && y < x * 0.9 + 10 });
      if (o.schub)
        for (let i = 0; i < 420; i++) {
          const x = rr(140, 470),
            y = rr(110, 470);
          if (e.M.in(x, y) < 0.9 || Math.sin(x * 0.5 + y * 0.2) + Math.sin(y * 0.44 - x * 0.12) < 0.5) continue;
          const [a, b] = e.richting(x, y);
          pluk(c, x, y, Math.atan2(b, a) + 1.57, 6, hex(o.schub), 0.5, 0.8, 3, 0.3);
        }
    },
    onder: o.borst,
    snavel: ['#2f2a29', '#141213'],
    borstel: o.kop,
    oog: { om: mixh(o.kop, '#0e0c0c', 0.5), iris: '#1f1512', ring: '#5d544c' },
    wingschaduw: 0.36,
    w: gewoon(o.rug, o.vl, o.rand, {
      arm: { rand: o.rand, randdik: o.rd || 0.16 },
      groot: { rand: o.rand, randdik: o.rd || 0.18 },
      tert: { rand: o.rand, randr: o.rand, randdik: o.rd || 0.16 },
      hand: { links: o.vl, rand: o.rand, randdik: o.rd || 0.12 }
    }),
    staart: { kl: o.vl, punt: o.punt || [560, 604] }
  });
  const vorkje =
    (r = 1) =>
    (c, S, q) => {
      const T = S.staart,
        k = q(T.kl),
        [lx, ly] = T.punt;
      for (const [e, b, bo] of [
        [[lx - 24 * r, ly - 34 * r], 12, 2],
        [[lx - 36 * r, ly - 16 * r], 12, 4],
        [[lx, ly], 13, 6],
        [[lx - 34 * r, ly + 26 * r], 13, 10]
      ])
        pen(c, [454, 462], e, bo, b, {
          links: k,
          rechts: k.map(x => x * 0.8),
          rand: k.map(x => x * 1.2 + 6),
          randdik: 0.12,
          punt: 0.7,
          spits: 1.4,
          schaduw: 0.36
        });
    };
  const GDRAAI = [31, 320, 330],
    MUUR = c => {
      // terug naar rechtop: de muur staat recht, de vogel hangt schuin
      c.save();
      c.translate(GDRAAI[1], GDRAAI[2]);
      c.rotate((-GDRAAI[0] * Math.PI) / 180);
      c.translate(-GDRAAI[1], -GDRAAI[2]);
      zaad = 21;
      c.save();
      c.shadowColor = 'rgba(40,26,14,.5)';
      c.shadowBlur = 14 * K;
      c.shadowOffsetX = 5 * K;
      c.fillStyle = '#b8a88e';
      c.fillRect(-300, -200, 486, 1300);
      c.restore();
      for (let r = 0; r < 34; r++) {
        const kort = r % 2;
        for (let i = 0; i < 5; i++) {
          const b = i ? 124 : kort ? 60 : 124,
            x = 182 - b - (i ? (kort ? 64 : 128) + (i - 1) * 128 : 0);
          steen(c, x, -190 + r * 36, b, 32, BAKSTEEN[(R() * 4) | 0]);
        }
      }
      vlekjes(c, -300, -190, 182, 1000, 1600);
      // donker gat onder een losse steen: de ingang van het nest
      const g = c.createLinearGradient(60, 0, 186, 0);
      g.addColorStop(0, '#1b1412');
      g.addColorStop(1, '#3a2a22');
      c.fillStyle = g;
      c.beginPath();
      c.roundRect(60, 98, 128, 32, 4);
      c.fill();
      c.restore();
    };
  /* ---------- halsbandparkiet ---------- */
  const PDRAAI = [20, 300, 300];
  const HB = {
    ...SOORT.tjiftjaf,
    decor: stad,
    groot: [0.8, 330, 150],
    draai: PDRAAI,
    romp: slank(
      [
        [132, 160],
        [134, 118],
        [162, 82],
        [212, 68],
        [262, 80],
        [292, 116],
        [306, 158],
        [336, 206],
        [384, 262],
        [424, 328],
        [452, 392],
        [470, 446],
        [474, 474],
        [452, 494],
        [404, 508],
        [340, 512],
        [280, 498],
        [226, 460],
        [184, 402],
        [158, 340],
        [144, 280],
        [138, 230],
        [132, 196]
      ],
      0.94
    ),
    oog: [198, 140, 11],
    boven: [
      [112, 208],
      [101, 188],
      [102, 162],
      [116, 140],
      [138, 130],
      [156, 136],
      [158, 160],
      [138, 168],
      [122, 178],
      [116, 192]
    ],
    beneden: [
      [122, 194],
      [126, 182],
      [140, 171],
      [158, 164],
      [160, 184],
      [148, 196],
      [132, 199]
    ],
    mond: [
      [118, 188],
      [124, 178],
      [140, 169],
      [166, 164]
    ],
    basis: [154, 132, 188],
    wdik: 1.3,
    vleugel: [
      [236, 270],
      [560, 580]
    ],
    knip: 0.8,
    staartf: (c, S, q) => {
      const a = q(S.staart.kl),
        r = q(S.staart.rand),
        L = S.staart.lang || 1;
      for (const [x, y, b, bo] of [
        [560, 640, 14, 4],
        [600, 690, 14, 6],
        [576, 716, 14, 12],
        [650, 760, 13, 6],
        [700, 826, 12, 8]
      ])
        pen(c, [446, 456], [446 + (x - 446) * L, 456 + (y - 456) * L], bo, b, {
          links: a,
          rechts: a.map(v => v * 0.84),
          rand: r,
          randdik: 0.3,
          punt: 0.3,
          spits: 1,
          schaduw: 0.34
        });
    },
    onder: SOORT.tjiftjaf.onder,
    broek: [326, 506],
    poten: [
      [
        [330, 500],
        [322, 572]
      ],
      [
        [280, 490],
        [262, 592]
      ]
    ],
    poot: '#9a9388',
    pootw: 12,
    zit: c => {
      const hout = hex('#8a7a66');
      tak(
        c,
        [
          [-160, 726],
          [80, 660],
          [262, 606],
          [420, 556],
          [700, 440],
          [1000, 330]
        ],
        50,
        36,
        hout,
        { knoop: [0.3, 0.62], mos: ['#b9b48c', '#a9ad8c'], grens: 1 }
      );
      tak(
        c,
        [
          [620, 470],
          [700, 360],
          [720, 240],
          [700, 120]
        ],
        18,
        7,
        hout
      );
      tak(
        c,
        [
          [40, 668],
          [-10, 560],
          [10, 460]
        ],
        16,
        7,
        hout
      );
      for (const [p, h, l, b, k] of [
        [[700, 124], -1.5, 96, 30, '#8ea650'],
        [[712, 190], -0.4, 104, 32, '#7f9644'],
        [[716, 256], -2.7, 96, 30, '#96ac58'],
        [[700, 356], 0.1, 104, 32, '#8ea650'],
        [[10, 462], -1.3, 92, 30, '#8ea650'],
        [[2, 520], -2.4, 90, 28, '#7f9644'],
        [[10, 590], -0.5, 90, 28, '#96ac58'],
        [[860, 384], -1.4, 110, 32, '#7f9644'],
        [[800, 404], 1.1, 100, 30, '#8ea650'],
        [[140, 648], 1.2, 104, 30, '#7f9644']
      ])
        loof(c, p, h, l, b, hex(k));
    },
    kleed: {}
  };
  const park = o => ({
    dons: o.dons || 0.88,
    veld: deelveld({ kruin: o.groen, nek: o.nek || o.groen, rug: o.rug, stuit: o.rug, keel: o.groen, borst: o.borst, flank: o.borst, buik: o.buik }),
    vlek: o.vlek || [],
    schild: o.schild,
    na: o.na,
    onder: o.buik,
    snavel: o.snavel,
    ondersnavel: o.ondersnavel,
    borstel: o.groen,
    oog: { om: '#8a7f6e', iris: o.iris || '#e6dcc0', ring: o.ring, ringa: 1, ringw: 2 },
    poot: '#9a9388',
    wingschaduw: 0.36,
    w: gewoon(o.rug, o.vl || '#5d7f3c', o.rand, {
      midden: { links: o.rug, rechts: o.rug, rand: o.rand, randdik: 0.2 },
      groot: { links: o.rug, rechts: o.rug, rand: o.rand, randdik: 0.2 },
      tert: { links: o.rug, rechts: o.rug, rand: o.rand, randr: o.rand, randdik: 0.18 },
      hand: { links: o.vl || '#5d7f3c', rechts: '#4a4c3c', rand: o.rand, randdik: 0.18 }
    }),
    staart: { kl: o.staart, rand: '#a9b45a', lang: o.lang }
  });
  Object.assign(SOORT, {
    kokmeeuw: {
      ...VD,
      decor: stad,
      geo: G,
      schuif: [-24, 46],
      romp: ROMPM,
      oog: [228, 218, 9.4],
      boven: [
        [117.3, 259],
        [124.2, 248.1],
        [156.9, 233],
        [187.8, 222.9],
        [199.9, 230.4],
        [197.3, 240.5],
        [162, 248.1],
        [132.8, 254]
      ],
      beneden: [
        [122.5, 259],
        [137.9, 254.5],
        [162, 248.9],
        [198.1, 241],
        [200.7, 248.9],
        [184.4, 254.8],
        [158.6, 259],
        [136.2, 261.5]
      ],
      mond: [
        [119, 259],
        [137.9, 254],
        [162, 248.6],
        [206.7, 236.3]
      ],
      basis: [197, 223, 254],
      vleugel: [
        [318, 302],
        [752, 452]
      ],
      wdik: 1.02,
      zit: c => paal(c, 420, 562, 250, { kl: '#8f8472' }),
      ...meeuwpoot(0.86, 560),
      staartf: kortstaart,
      voor: undefined,
      kleed: {}
    },
    zilvermeeuw: {
      ...VD,
      decor: stad,
      geo: G,
      schuif: [-24, 40],
      romp: ROMPM.map(([x, y], i) => (i < 5 ? [x - 4, y - 4] : i > 12 && i < 20 ? [x - 4, y + 12] : [x, y])),
      oog: [230, 212, 9],
      boven: [
        [112.6, 262.6],
        [111, 250.8],
        [122.7, 240.4],
        [154.6, 230.1],
        [186.6, 218.2],
        [200, 225.6],
        [198.3, 239],
        [159.7, 248.6],
        [131.1, 253],
        [119.4, 256.7]
      ],
      beneden: [
        [122.7, 256.7],
        [137.8, 253.5],
        [159.7, 249.8],
        [198.3, 239.7],
        [201.7, 250.8],
        [183.2, 258.2],
        [159.7, 264.9],
        [141.2, 267.1],
        [127.8, 262.6]
      ],
      mond: [
        [119.4, 256.7],
        [136.2, 253],
        [159.7, 249.3],
        [210.1, 236]
      ],
      basis: [196, 218, 257],
      vleugel: [
        [314, 300],
        [742, 452]
      ],
      wdik: 1.12,
      zit: c => muurtje(c, 556),
      ...meeuwpoot(1.02, 566),
      staartf: kortstaart,
      voor: undefined,
      kleed: {}
    },
    gierzwaluw: {
      ...BZ,
      decor: stad,
      groot: [0.86, 330, 60],
      draai: GDRAAI,
      schuif: [50, -8],
      romp: slank(BZ.romp, 0.98),
      oog: [186, 146, 11],
      boven: [
        [126, 168],
        [132, 162],
        [142, 158],
        [154, 156],
        [160, 160],
        [156, 165.4],
        [138, 167]
      ],
      beneden: [
        [128, 169],
        [138, 168],
        [156, 165.4],
        [157, 170],
        [144, 172.6],
        [132, 171.6]
      ],
      mond: [
        [126.6, 168.4],
        [138, 167.6],
        [176, 166]
      ],
      basis: [152, 154, 177],
      vleugel: [
        [226, 244],
        [650, 700]
      ],
      wdik: 1.02,
      knip: 0.8,
      knipvan: 0.4,
      staartf: vorkje(1),
      broek: 0,
      zit: MUUR,
      voet: () => {},
      voor: c => {
        // korte teentjes met scherpe nagels in de voeg
        for (const [x, y] of [
          [276, 464],
          [304, 488]
        ])
          for (let i = 0; i < 4; i++) {
            const h = 2.2 + i * 0.36;
            buis(
              c,
              [
                [x, y],
                [x + Math.cos(h) * 12, y + Math.sin(h) * 9],
                [x + Math.cos(h) * 23, y + Math.sin(h) * 20]
              ],
              5.4,
              1.6,
              hex('#4a3d38')
            );
          }
      },
      kleed: {}
    },
    huiszwaluw: {
      ...BZ,
      decor: stad,
      romp: slank(BZ.romp, 1.08),
      vleugel: [
        [232, 250],
        [574, 566]
      ],
      wdik: 1.16,
      staartf: vorkje(1.1),
      poot: '#ece1d4',
      pootw: 11,
      kleed: {}
    },
    parkiet: HB
  });
  const meeuwm = '#aab1b7';
  const OREN = [
    [252, 226],
    [268, 218],
    [282, 230],
    [280, 250],
    [264, 256],
    [252, 244]
  ];
  const WENKEN = c => {
    // onderbroken witte ring om het oog
    c.strokeStyle = '#f7f4ec';
    c.lineWidth = 2.6;
    c.lineCap = 'round';
    for (const [a, b] of [
      [-0.9, 0.9],
      [0.95, 1.9]
    ]) {
      c.beginPath();
      c.ellipse(228, 218, 14, 13.4, 0, a, b);
      c.stroke();
    }
  };
  Object.assign(SOORT.kokmeeuw.kleed, {
    m: meeuw({
      rug: '#b9bfc3',
      rand: '#dde0e0',
      vlek: [vlak(KAPK, (x, y) => mix(hex('#4a2c20'), hex('#6a4230'), klem((210 - y) / 40)), 4)],
      schild: WENKEN,
      snavel: ['#a8352a', '#6e1c18'],
      om: '#33201a',
      ring: '#5b3a2c',
      poot: '#b23a2e'
    }),
    w: meeuw({
      rug: '#b9bfc3',
      rand: '#dde0e0',
      vlek: [
        vlak(OREN, '#4a4644', 6, 0.85),
        vlak(
          [
            [222, 186],
            [244, 178],
            [264, 186],
            [262, 198],
            [240, 194],
            [226, 198]
          ],
          '#a9a7a4',
          8,
          0.35
        )
      ],
      snavel: ['#d2503a', '#a5301f'],
      punt: '#2a1a18',
      ring: '#8b8480',
      poot: '#cf4a36'
    }),
    j: meeuw({
      rug: '#bbbfc0',
      rand: '#ded7c6',
      dek: '#8d7355',
      boeg: '#a58a66',
      schub: '#8d7355',
      vlek: [
        vlak(OREN, '#5d5048', 6, 0.8),
        vlak(
          [
            [222, 186],
            [244, 178],
            [266, 188],
            [270, 206],
            [244, 200],
            [226, 200]
          ],
          '#b09674',
          8,
          0.5
        )
      ],
      snavel: ['#dca27c', '#bb7a58'],
      punt: '#2f2322',
      stband: '#2f2724',
      armrand: '#e9dcc0',
      poot: '#d99a78'
    })
  });
  const stip = c => {
    // rode vlek op de ondersnavel
    for (let i = 0; i < 160; i++) {
      const a = rr(0, 6.3),
        r = R() ** 0.5;
      pluk(c, 142 + Math.cos(a) * r * 10, 260 + Math.sin(a) * r * 4.4, rr(0, 3), 4, hex('#d8402c'), 0.7, 0.8, 3, 0.4);
    }
  };
  const KOPZ = [
    [186, 216],
    [206, 180],
    [244, 172],
    [280, 194],
    [306, 234],
    [330, 262],
    [300, 330],
    [250, 330],
    [214, 280],
    [206, 262]
  ];
  Object.assign(SOORT.zilvermeeuw.kleed, {
    m: meeuw({
      rug: meeuwm,
      rand: '#d5d9da',
      snavel: ['#efc23e', '#cf9a26'],
      iris: '#efe0a0',
      om: '#d9963e',
      ring: '#e29a3c',
      ringw: 2,
      poot: '#dba59c',
      spiegel: 1,
      schild: stip
    }),
    w: meeuw({
      rug: meeuwm,
      rand: '#d5d9da',
      na: spikkel(KOPZ, '#8a7762', 330, 0.55),
      snavel: ['#e2bb52', '#bb8f36'],
      iris: '#efe0a0',
      om: '#c08a4a',
      ring: '#cf9550',
      ringw: 1.8,
      poot: '#dba59c',
      spiegel: 1,
      schild: stip
    }),
    j: meeuw({
      dons: 0.92,
      kop: '#cfc0a6',
      hals: '#cdbca0',
      borst: '#c6b498',
      buik: '#cdbda2',
      rug: '#8a745a',
      dek: '#7d674e',
      boeg: '#8a745a',
      schub: '#66523f',
      rand: '#d9c8a8',
      armrand: '#dccbac',
      hand: '#362c26',
      handrand: '#6b5a48',
      st: '#e2d8c4',
      stband: '#41342b',
      na: (c, e) => {
        spikkel(KOPZ, '#7a664f', 360, 0.5)(c, e);
        spikkel(
          [
            [216, 290],
            [300, 330],
            [420, 400],
            [560, 420],
            [420, 440],
            [300, 410],
            [230, 340]
          ],
          '#7a664f',
          420,
          0.5
        )(c, e);
      },
      snavel: ['#4b4340', '#221d1c'],
      iris: '#3a271c',
      ring: '#9a8a74',
      poot: '#c99a90'
    })
  });
  Object.assign(SOORT.gierzwaluw.kleed, {
    m: gier({ kop: '#4a4039', rug: '#443a34', borst: '#4d433c', keel: '#cfc6b8', glans: '#7a6a5c', vl: '#342c28', rand: '#64584e' }),
    j: gier({
      dons: 0.86,
      kop: '#51473f',
      rug: '#463d37',
      borst: '#50463f',
      keel: '#ece5d8',
      voorhoofd: '#d9d0c1',
      glans: '#7f7062',
      vl: '#38302b',
      rand: '#cfc5b4',
      rd: 0.14,
      schub: '#c9bfae',
      punt: [548, 588]
    })
  });
  const huis = o => ({
    dons: o.dons || 0.86,
    veld: deelveld({ kruin: o.blauw, rug: o.blauw, stuit: '#f7f4ec', keel: '#f7f4ec', borst: o.wit, buik: o.wit, flank: o.wit }),
    vlek: [
      vlak(
        [
          [136, 158],
          [150, 154],
          [184, 164],
          [214, 178],
          [244, 192],
          [246, 170],
          [282, 176],
          [262, 220],
          [230, 250],
          [180, 250],
          [140, 236],
          [134, 190]
        ],
        o.wit,
        4
      ),
      vlak(
        [
          [136, 160],
          [144, 118],
          [172, 90],
          [212, 80],
          [254, 92],
          [284, 124],
          [306, 168],
          [286, 188],
          [250, 184],
          [214, 170],
          [182, 160],
          [152, 156]
        ],
        o.blauw,
        3
      ),
      vlak(
        [
          [426, 344],
          [470, 376],
          [500, 430],
          [510, 476],
          [480, 494],
          [452, 460],
          [430, 410]
        ],
        '#f7f4ec',
        4
      )
    ],
    na: (c, e) => strepen(c, e, { vak: [170, 80, 330, 200], n: 90, kl: o.glans, lang: 12, a: o.g, waar: (x, y) => y < 60 + x * 0.42 }),
    over: (c, e) =>
      strepen(c, e, { vak: [250, 120, 440, 350], n: 110, kl: o.glans, lang: 17, a: o.g * 0.8, waar: (x, y) => e.buiten(x, y) && y < x * 0.9 + 10 }),
    onder: o.wit,
    snavel: ['#34313a', '#17151a'],
    borstel: o.blauw,
    mondhoek: o.mondhoek,
    oog: { om: mixh(o.blauw, '#101014', 0.4), iris: '#2c1c17', ring: '#3a4560' },
    wingschaduw: 0.36,
    w: gewoon(o.dek, '#35343a', o.rand, {
      klein: 0,
      arm: { rand: o.rand, randdik: 0.18 },
      tert: { rand: o.tr || o.rand, randr: o.tr || o.rand, randdik: 0.22 },
      hand: { links: '#35343a', rand: '#55535a', randdik: 0.14 }
    }),
    schild: c => {
      // witte stuit, boven de gevouwen vleugels
      const inn = stuk([
        [446, 372],
        [476, 386],
        [502, 436],
        [508, 478],
        [486, 480],
        [462, 440]
      ]);
      for (let i = 0; i < 2600; i++) {
        const x = rr(440, 512),
          y = rr(366, 484);
        if (inn(x, y)) pluk(c, x, y, 1.05 + rr(-0.2, 0.2), rr(10, 18), tint('#f7f4ec', 0.93, 1), 0.7, 0.6, 4, 0.2);
      }
    },
    staart: { kl: '#2c2d38', punt: o.punt || [610, 604] }
  });
  Object.assign(SOORT.huiszwaluw.kleed, {
    m: huis({ blauw: '#26304f', wit: '#f8f5ee', glans: '#5470b0', g: 0.3, dek: '#33343f', rand: '#5b5e6c' }),
    j: huis({
      dons: 1.04,
      blauw: '#3f4149',
      wit: '#f1ece1',
      glans: '#6f7686',
      g: 0.16,
      dek: '#45434a',
      rand: '#6b6870',
      tr: '#f3eee2',
      mondhoek: '#efcf7a',
      punt: [592, 588]
    })
  });
  for (const k in SOORT.huiszwaluw.kleed)
    SOORT.huiszwaluw.kleed[k].w.klein = [
      [205, 205, k === 'm' ? '#2f3650' : '#45464e'],
      [250, 185, k === 'm' ? '#2f3650' : '#45464e'],
      [295, 190, k === 'm' ? '#2a3350' : '#42434b']
    ];
  const RING = c => {
    // zwarte kin die smal om de hals loopt, met roze erachter
    const lijntje = (P, w, n, kl, l = 11) => {
      const u = lijn(P, 0, 30);
      for (let i = 0; i < n; i++) {
        const j = (R() * (u.length - 2)) | 0,
          t = j / u.length;
        pluk(
          c,
          u[j][0] + rr(-1, 1),
          u[j][1] + rr(-1, 1) * w * (1 - t * 0.62),
          Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]),
          rr(0.7, 1.2) * l,
          tint(kl, 0.94, 1.05),
          0.85,
          0.7,
          3,
          0.2
        );
      }
    };
    lijntje(
      [
        [200, 226],
        [240, 238],
        [276, 232],
        [304, 204],
        [314, 172]
      ],
      8,
      620,
      '#dc8a96'
    );
    lijntje(
      [
        [146, 196],
        [168, 216],
        [204, 226],
        [246, 226],
        [278, 208],
        [296, 180]
      ],
      11,
      900,
      '#24221f'
    );
    lijntje(
      [
        [160, 146],
        [174, 142],
        [188, 140]
      ],
      2.4,
      110,
      '#24221f',
      7
    );
  };
  Object.assign(SOORT.parkiet.kleed, {
    m: park({
      groen: '#94bb52',
      nek: '#8fb07a',
      rug: '#7fa646',
      borst: '#9cc05c',
      buik: '#b3cc70',
      rand: '#a6c468',
      staart: '#5f9a86',
      lang: 0.84,
      schild: RING,
      snavel: ['#cf4436', '#94251f'],
      ondersnavel: ['#4a3431', '#2a1e1d'],
      ring: '#d9774a'
    }),
    v: park({
      groen: '#96bb56',
      rug: '#80a549',
      borst: '#9ec062',
      buik: '#b5cd76',
      rand: '#a8c56c',
      staart: '#6a9c80',
      lang: 0.78,
      snavel: ['#cf4a3a', '#982a22'],
      ondersnavel: ['#4e3734', '#2d201f'],
      ring: '#d9834f'
    }),
    j: park({
      dons: 1,
      groen: '#a5c062',
      rug: '#8caa52',
      borst: '#adc66e',
      buik: '#c2d184',
      rand: '#b7ca7c',
      staart: '#7ba078',
      lang: 0.56,
      snavel: ['#dd9a86', '#b8705f'],
      ondersnavel: ['#c08a7a', '#8d5e52'],
      ring: '#b9b3a0',
      iris: '#6a5a4a'
    })
  });
  Object.assign(HULP6, { vorkje, meeuw, stip16: stip, spikkel16: spikkel, KOPZ16: KOPZ, meeuwpoot, muurtje16: muurtje });
  Object.assign(HULP6, { KAPK16: KAPK, WENKEN16: WENKEN });
  Object.assign(HULP6, { gier16: gier });
  Object.assign(HULP6, { park16: park, RING16: RING });
}
