// Vierenvijftigste groep, zangers langs de bosbeek: waterspreeuw, krekelzanger, orpheusspotvogel, sperwergrasmus en iberische tjiftjaf.
// Achtergrond: een snelle beek door een wilgenbos in mei, met zon tussen de stammen.
function bosbeek(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 5411;
  let g = c.createLinearGradient(0, 0, 0, H2);
  g.addColorStop(0, '#c9d3a6');
  g.addColorStop(0.45, '#dbdfb8');
  g.addColorStop(0.62, '#b9c594');
  g.addColorStop(1, '#8ea27a');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  // zonlicht door het blad
  c.filter = `blur(${30 * s}px)`;
  for (let i = 0; i < 16; i++) {
    c.fillStyle = `rgba(255,246,208,${rr(0.3, 0.6)})`;
    c.beginPath();
    c.ellipse(rr(180, 660) * s, rr(0.06, 0.46) * H2, rr(50, 130) * s, rr(40, 90) * s, 0, 0, 7);
    c.fill();
  }
  // stammen
  for (const [x, w, a, b] of [
    [70, 40, 0.55, 14],
    [176, 22, 0.36, 6],
    [262, 14, 0.24, -4],
    [560, 16, 0.24, 6],
    [648, 28, 0.38, -10],
    [752, 46, 0.55, -16]
  ]) {
    c.filter = `blur(${(9 - w * 0.08) * s}px)`;
    c.strokeStyle = css(hex('#7d7858'), a);
    c.lineWidth = w * s;
    c.beginPath();
    c.moveTo(x * s, 0.66 * H2);
    c.quadraticCurveTo((x + b * 1.6) * s, 0.3 * H2, (x - b) * s, -20 * s);
    c.stroke();
  }
  // bladerdak en struiken
  for (let i = 0; i < 150; i++) {
    const boven = i < 80,
      x = rr(-30, 830),
      rand = Math.abs(x - 410) / 410,
      y = boven ? rr(-0.04, 0.05 + rand * 0.22) : rr(0.6 - rand * 0.16, 0.66);
    c.filter = `blur(${rr(5, 11) * s}px)`;
    c.fillStyle = css(hex(['#8ba262', '#a3b674', '#7a9458', '#b7c584'][(R() * 4) | 0]), rr(0.4, 0.75));
    c.beginPath();
    c.ellipse(x * s, y * H2, rr(24, 60) * s, rr(14, 34) * s, rr(-0.5, 0.5), 0, 7);
    c.fill();
  }
  // de beek
  c.filter = `blur(${5 * s}px)`;
  g = c.createLinearGradient(0, 0.64 * H2, 0, H2);
  g.addColorStop(0, '#c4d3b8');
  g.addColorStop(0.4, '#94aea0');
  g.addColorStop(1, '#6d8c84');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(330 * s, 0.64 * H2);
  c.bezierCurveTo(240 * s, 0.72 * H2, 60 * s, 0.78 * H2, -40 * s, 0.9 * H2);
  c.lineTo(-40 * s, H2 + 20);
  c.lineTo(840 * s, H2 + 20);
  c.lineTo(840 * s, 0.88 * H2);
  c.bezierCurveTo(740 * s, 0.77 * H2, 560 * s, 0.72 * H2, 480 * s, 0.64 * H2);
  c.fill();
  for (let i = 0; i < 90; i++) {
    const t = R();
    c.filter = `blur(${rr(1.5, 4) * s}px)`;
    c.fillStyle = `rgba(250,252,240,${rr(0.2, 0.55)})`;
    c.beginPath();
    c.ellipse((405 + (R() - 0.5) * (150 + t * 720)) * s, (0.66 + t * 0.33) * H2, rr(10, 26 + t * 40) * s, rr(1.4, 3.6) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { gras18 } = HULP6,
    { lover } = HULP5,
    WK = SOORT.winterkoning,
    SN = SOORT.snor,
    SV = SOORT.spotvogel,
    GM = SOORT.grasmus,
    TJ = SOORT.tjiftjaf;
  const rond = (P, [bx, by], f, g) => P.map(([x, y]) => [bx + (x - bx) * f, by + (y - by) * g]);
  Object.assign(SOORT, {
    waterspreeuw: {
      ...WK,
      decor: bosbeek,
      romp: WK.romp.map(([x, y]) => [x > 420 ? 420 + (x - 420) * 1.1 : x, y > 420 ? 420 + (y - 420) * 1.12 : y]),
      boven: rond(WK.boven, [162, 252], 0.92, 0.94),
      beneden: rond(WK.beneden, [162, 252], 0.92, 0.94),
      mond: rond(WK.mond, [162, 252], 0.92, 0.94),
      staart: { van: [478, 320], naar: [620, 236], dik: 1.5 },
      onder: [
        [486, 360],
        [520, 346],
        [566, 300],
        [590, 286],
        [570, 330],
        [520, 384]
      ],
      poot: '#6d5a4e',
      pootw: 11,
      zit: SOORT.grotegelekwikstaart.zit,
      poten: [
        [
          [350, 500],
          [340, 604]
        ],
        [
          [292, 492],
          [270, 608]
        ]
      ],
      voor: undefined,
      kleed: {}
    },
    krekelzanger: { ...SN, decor: bosbeek, kleed: {} },
    orpheusspotvogel: {
      ...SV,
      romp: SOORT.karekiet.romp,
      vleugel: SOORT.karekiet.vleugel,
      staart: { van: [456, 464], naar: [648, 650], dik: 1.02 },
      decor: bosbeek,
      poot: '#a08a72',
      kleed: {}
    },
    sperwergrasmus: { ...GM, decor: bosbeek, romp: slank(GM.romp, 1.06), poot: '#8d8478', kleed: {} },
    iberischetjiftjaf: { ...TJ, decor: bosbeek, poot: '#54433a', kleed: {} }
  });
  /* ---------- waterspreeuw ---------- */
  const BEF = [
      [128, 262],
      [164, 262],
      [196, 268],
      [232, 284],
      [262, 318],
      [276, 360],
      [258, 396],
      [222, 410],
      [180, 392],
      [150, 340],
      [136, 296]
    ],
    dip = o => ({
      dons: o.dons || 0.9,
      veld: [
        [190, 190, o.kop, 1.4],
        [260, 190, o.kop, 1.3],
        [330, 210, o.rug, 1.4],
        [400, 236, o.rug, 1.4],
        [480, 300, o.rug, 1.4],
        [160, 240, o.kop, 1.1],
        [240, 240, o.kop, 1],
        [170, 300, o.bef, 1.3],
        [200, 360, o.bef, 1.3],
        [230, 430, o.band, 1.3],
        [290, 470, o.buik, 1.4],
        [360, 480, o.buik, 1.3],
        [440, 450, o.buik, 1.2],
        [490, 390, o.buik, 1.2],
        [300, 270, o.rug, 1]
      ],
      vlek: [[BEF, o.bef, 5, 0.97]],
      na: (c, e) => {
        if (o.band2)
          for (let i = 0; i < 420; i++) {
            const t = R();
            pluk(c, 186 + t * 92, 404 - t * 26 + rr(2, 34), 0.8 + rr(-0.2, 0.2), rr(12, 20), hex(o.band2), 0.6, 1.2, 4, 0.16);
          }
        if (o.schub)
          for (let i = 0; i < 260; i++) {
            const x = rr(150, 440),
              y = rr(290, 500);
            if (!e.M || e.M.in(x, y) < 6 || y < 250 + (x - 150) * 0.42) continue;
            pluk(c, x, y, 1.9 + rr(-0.3, 0.3), rr(8, 13), hex(o.schub), 0.6, 1.3, 3, 0.2);
          }
      },
      onder: o.buik,
      snavel: ['#3f3a38', '#1d1b1b'],
      ondersnavel: ['#4a4442', '#262322'],
      borstel: o.kop,
      mondhoek: o.mondhoek,
      oog: { om: mixh(o.kop, '#1d1512', 0.4), iris: '#3a2218', ring: o.ring || '#8d8076', ringa: 0.6 },
      wingschaduw: 0.42,
      w: gewoon(o.vl, '#2e2826', o.rand, { hand: { links: '#332c29', rechts: '#28221f', rand: o.rand, randdik: 0.12 } }),
      staart: { kl: o.vl, rand: o.rand }
    });
  Object.assign(SOORT.waterspreeuw.kleed, {
    m: dip({ kop: '#5d4335', rug: '#4a403b', bef: '#faf7f0', band: '#7a4429', band2: '#8a4a2a', buik: '#3a2f2b', vl: '#433a36', rand: '#5d524c' }),
    j: dip({
      dons: 1.08,
      kop: '#7d7a78',
      rug: '#75716e',
      bef: '#f1ede4',
      band: '#cfc8bc',
      buik: '#a8a096',
      schub: '#8a837b',
      vl: '#5f5955',
      rand: '#c4bcb0',
      mondhoek: '#e8cfa0',
      ring: '#dcd6ca'
    })
  });
  /* ---------- krekelzanger ---------- */
  const krekel = (rug, borst, streep, o) => {
    const b = SN.kleed[o.j ? 'j' : 'm'],
      k = { ...b };
    k.veld = deelveld({
      kruin: rug,
      nek: rug,
      rug,
      stuit: mixh(rug, '#8a7450', 0.2),
      keel: '#efe9d8',
      borst,
      flank: mixh(borst, rug, 0.4),
      buik: '#f0eadb'
    });
    k.vlek = [];
    k.na = (c, e) => {
      // vage wenkbrauw
      for (let i = 0; i < 130; i++) {
        const t = R();
        pluk(c, 154 + t * 78, 136 - Math.sin(t * 2.2) * 10 + t * 8 + rr(-2.4, 2.4), 0.05 + t * 0.35, rr(7, 11), hex('#cfc4a4'), 0.6, 0.8, 3, 0.16);
      }
      // wazige strepen op keel en borst
      strepen(c, e, { vak: [138, 186, 270, 372], n: 260, kl: mixh(streep, borst, 0.3), lang: 24, a: 0.42, dik: 2 });
    };
    k.over = undefined;
    k.onder = mixh(rug, '#a08c68', 0.3);
    k.snavel = ['#5f5344', '#352d25'];
    k.ondersnavel = ['#d2ab86', '#a27f60'];
    k.borstel = mixh(rug, borst, 0.4);
    k.oog = { om: mixh(rug, '#2a2016', 0.4), iris: '#33251a', ring: '#dcd2b8', ringa: 0.7 };
    k.poot = '#d0a084';
    k.w = gewoon(rug, mixh(rug, '#2e271e', 0.4), mixh(rug, '#c9b88c', 0.3), {
      hand: { links: '#544a3a', rechts: '#463d30', rand: '#cdbf9c', randdik: 0.14 }
    });
    k.staart = { kl: mixh(rug, '#4a3f2e', 0.34), rand: mixh(rug, '#4a3f2e', 0.1) };
    return k;
  };
  Object.assign(SOORT.krekelzanger.kleed, {
    m: krekel('#6e654a', '#d9d1b8', '#5b5138', {}),
    j: krekel('#7d6a48', '#e4d6b2', '#6d5a3a', { j: 1 })
  });
  /* ---------- orpheusspotvogel ---------- */
  const orf = (basis, o) => {
    const k = { ...basis };
    k.veld = deelveld({ kruin: o.rug, nek: o.rug, rug: o.rug, stuit: o.stuit, keel: o.borst, borst: o.borst, flank: o.flank, buik: o.buik });
    k.vlek = [
      [
        [
          [150, 146],
          [170, 128],
          [204, 118],
          [216, 126],
          [206, 142],
          [214, 166],
          [180, 176],
          [152, 168]
        ],
        o.teugel,
        6,
        0.85
      ]
    ];
    k.onder = o.buik;
    k.borstel = o.teugel;
    k.oog = { om: mixh(o.rug, '#2a2418', 0.3), iris: '#3d2c1e', ring: '#f2e9b4', ringa: 0.9 };
    k.ondersnavel = ['#eab088', '#cf926a'];
    k.w = gewoon(o.rug, '#5a5341', mixh(o.rug, '#cfc598', 0.3), {
      hand: { links: '#5c5442', rechts: '#4d4637', rand: mixh(o.rug, '#cfc598', 0.4), randdik: 0.14 }
    });
    k.staart = { kl: mixh(o.rug, '#54503c', 0.4), rand: mixh(o.rug, '#cfc598', 0.2) };
    return k;
  };
  Object.assign(SOORT.orpheusspotvogel.kleed, {
    m: orf(SV.kleed.m, { rug: '#8a8460', stuit: '#968e62', borst: '#f2df78', flank: '#eadb8c', buik: '#f3e8a8', teugel: '#e2d58c' }),
    j: orf(SV.kleed.j, { rug: '#958a6a', stuit: '#9d916c', borst: '#f3e8b0', flank: '#ebdfae', buik: '#f6efd2', teugel: '#e4d9ac' })
  });
  /* ---------- sperwergrasmus ---------- */
  const sperg = o => {
    const k = gras18(o);
    k.vlek = k.vlek.slice(0, o.keelvlek ? 2 : 1);
    if (!o.keelvlek)
      k.vlek.push([
        k.vlek[0][0].slice(0, 0).concat([
          [130, 184],
          [158, 186],
          [196, 200],
          [226, 214],
          [230, 234],
          [204, 250],
          [168, 250],
          [138, 224]
        ]),
        o.keel,
        6,
        0.9
      ]);
    k.na = (c, e) => {
      if (o.band)
        banden(c, e, {
          vak: [130, 196, 440, 520],
          n: o.n || 1500,
          om: 17,
          haaks: [0.86, 0.5],
          kl: o.band,
          a: o.ba || 0.6,
          waar: (x, y) => y > 200 && y > 250 - (x - 130) * 0.4 && (x < 250 || y > x * 1.1 - 30)
        });
    };
    k.oog = { om: '#4a4642', iris: o.iris, ring: o.ring, ringa: 0.8, ringw: 1.4 };
    k.snavel = ['#5a5552', '#2f2b2a'];
    k.w = gewoon(o.rug, '#514c49', o.rand, {
      midden: { links: '#5d5855', rechts: '#514c49', rand: o.streep, randdik: 0.5 },
      groot: { links: '#5d5855', rechts: '#4d4845', rand: o.streep, randdik: 0.4 },
      tert: { links: '#5a5551', rechts: '#4c4744', rand: o.streep, randr: o.streep, randdik: 0.26 }
    });
    k.staart = { kl: '#5f5b59', buiten: '#e9e5dc', rand: '#8f8a85', buitenT: t => (t < 0.62 ? hex('#5f5b59') : null) };
    return k;
  };
  Object.assign(SOORT.sperwergrasmus.kleed, {
    m: sperg({
      kop: '#858583',
      rug: '#8a8781',
      keel: '#e9e6df',
      borst: '#ebe7df',
      flank: '#dedad0',
      buik: '#f3f0e9',
      roest: '#a19b91',
      band: '#5a5652',
      iris: '#f0c53a',
      ring: '#4a4642',
      rand: '#a8a39a',
      streep: '#ece8df'
    }),
    j: sperg({
      dons: 1.08,
      kop: '#a3998a',
      rug: '#a29582',
      keel: '#f4efe4',
      borst: '#ebe1cf',
      flank: '#e2d5bd',
      buik: '#f5f0e5',
      roest: '#b5a78e',
      band: '#8a7e6c',
      ba: 0.16,
      n: 700,
      iris: '#4a3a2c',
      ring: '#efe8d8',
      rand: '#cbbfa8',
      streep: '#ece2cd',
      keelvlek: 1
    })
  });
  /* ---------- iberische tjiftjaf ---------- */
  Object.assign(SOORT.iberischetjiftjaf.kleed, {
    m: lover('#85875a', '#efe6ae', '#f7f4e8', '#eedf84', '#5a5938', {
      stuit: '#96995a',
      ws: 0.95,
      keel: '#f0e69c',
      flank: '#ece5c4',
      vl: '#4b4735',
      vr: '#a5a65e',
      snavel: ['#5f4c3c', '#30261f'],
      ondersnavel: ['#b98f68', '#7d6048'],
      poot: '#5a463a'
    }),
    j: lover('#8b8660', '#ece3bd', '#f5f0df', '#e6d998', '#625c40', {
      stuit: '#98935f',
      ws: 0.8,
      flank: '#e6dcbc',
      vl: '#50493a',
      vr: '#a59f6c',
      snavel: ['#6b5542', '#3a2d24'],
      ondersnavel: ['#c79c72', '#8f6e52'],
      poot: '#6a5244'
    })
  });
}
