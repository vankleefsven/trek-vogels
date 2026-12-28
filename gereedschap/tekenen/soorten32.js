// Tweeendertigste groep, langs de vloedlijn: steenloper, kanoet, drieteenstrandloper, zilverplevier en goudplevier.
// Achtergrond: zee met lage branding die op het strand uitrolt.
function vloedlijn(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.4;
  zaad = 3209;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#a9c6d2'],
    [0.6, '#d2dfde'],
    [1, '#f0ebdc']
  ]);
  for (let i = 0; i < 40; i++) {
    const t = R(),
      y = h * (0.1 + t * 0.8);
    c.filter = `blur(${(15 - t * 8) * s}px)`;
    c.fillStyle = css(hex(R() < 0.7 ? '#fbf9f0' : '#dfe3de'), rr(0.24, 0.6));
    c.beginPath();
    c.ellipse(rr(-60, 860) * s, y, rr(60, 190) * (1.1 - t * 0.4) * s, rr(7, 20) * (1.1 - t * 0.6) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  // zee, natte strook en droog zand
  const strand = h + (H2 - h) * 0.46;
  vul(h, strand + 4, [
    [0, '#7fa6b2'],
    [0.6, '#98bcbf'],
    [1, '#c3d6cf']
  ]);
  vul(strand, H2, [
    [0, '#cfd0bd'],
    [0.16, '#d6c8a6'],
    [1, '#c9b388']
  ]);
  c.save();
  c.beginPath();
  c.rect(0, h, B, H2);
  c.clip();
  c.filter = `blur(${1.6 * s}px)`;
  for (let i = 0; i < 260; i++) {
    const t = R() ** 1.4;
    c.fillStyle = R() < 0.5 ? `rgba(240,248,244,${rr(0.12, 0.4)})` : `rgba(58,98,112,${rr(0.08, 0.24)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + (2 + t * 150) * s, (8 + t * 70) * rr(0.5, 1.2) * s, (0.6 + t * 2.4) * s, 0, 0, 7);
    c.fill();
  }
  // golfkammen met schuim
  for (const [y, d, a] of [
    [0.14, 4, 0.6],
    [0.24, 7, 0.75],
    [0.36, 11, 0.9]
  ]) {
    const y0 = h + (H2 - h) * y,
      f = rr(0, 6);
    const golf = x => y0 + Math.sin(x * 0.011 + f) * d * 0.8 * s + Math.sin(x * 0.027 + f * 2) * d * 0.4 * s;
    c.filter = `blur(${3 * s}px)`;
    c.strokeStyle = 'rgba(66,110,122,.34)';
    c.lineWidth = d * 1.5 * s;
    c.beginPath();
    for (let x = -20; x <= 820; x += 12) c.lineTo(x * s, golf(x) - d * 0.9 * s);
    c.stroke();
    c.filter = `blur(${1.8 * s}px)`;
    for (let i = 0; i < 300; i++) {
      const x = rr(-20, 820);
      c.fillStyle = `rgba(255,255,250,${a * rr(0.3, 0.8)})`;
      c.beginPath();
      c.ellipse(x * s, golf(x) + rr(-0.4, 0.8) * d * s, rr(4, 16) * s, d * rr(0.2, 0.55) * s, 0, 0, 7);
      c.fill();
    }
  }
  // uitlopend water op het natte zand
  c.filter = `blur(${2.4 * s}px)`;
  for (let j = 0; j < 2; j++) {
    c.strokeStyle = `rgba(255,255,250,${0.75 - j * 0.3})`;
    c.lineWidth = (4 - j * 1.4) * s;
    c.beginPath();
    for (let x = -20; x <= 820; x += 10) c.lineTo(x * s, strand + (8 + j * 34 + Math.sin(x * 0.014 + j * 2) * 10 + Math.sin(x * 0.04) * 3) * s);
    c.stroke();
  }
  c.filter = `blur(${1.2 * s}px)`;
  for (let i = 0; i < 1500; i++) {
    c.fillStyle = css(hex(['#a89068', '#efe2c2', '#bca57c'][(R() * 3) | 0]), rr(0.12, 0.36));
    c.fillRect(rr(0, 800) * s, strand + rr(30, 330) * s, rr(1, 4) * s, rr(0.8, 2) * s);
  }
  c.restore();
  c.filter = 'none';
  return k;
}
{
  const { strepen7, strandl9, ST9, plev9, BO9 } = HULP6,
    SL = SOORT.strandloper,
    BB = SOORT.bontbek;
  const snav = (V, [bx, by], f, g, wip = 0) => {
    const q = ([x, y]) => {
      const t = Math.max(0, (bx - x) / 110);
      return [bx + (x - bx) * f, by + (y - by) * f * g - wip * t * t];
    };
    return { boven: V.boven.map(q), beneden: V.beneden.map(q), mond: V.mond.map(q) };
  };
  const ZAND = [
    [-20, 690],
    [170, 664],
    [400, 640],
    [620, 656],
    [820, 676]
  ];
  const schelpen = c => {
    slik(c, ZAND);
    kokkel(c, 640, 704, 26, 0.4);
    kokkel(c, 150, 712, 20, -0.5, '#d9b98c');
    kokkel(c, 712, 730, 17, 0.9, '#efe0c0');
  };
  // basaltblok met wier en zeepokken
  const blok = c => {
    zaad = 66;
    const P = lijn(
      [
        [-30, 700],
        [60, 664],
        [220, 652],
        [430, 650],
        [600, 658],
        [720, 690],
        [840, 700],
        [840, 820],
        [-30, 820]
      ],
      1,
      10
    );
    const g = c.createLinearGradient(0, 640, 0, 780);
    g.addColorStop(0, '#8b9092');
    g.addColorStop(0.3, '#6d7376');
    g.addColorStop(1, '#4a4f53');
    c.save();
    pad(c, P);
    c.fillStyle = g;
    c.fill();
    c.clip();
    for (let i = 0; i < 3600; i++) {
      c.fillStyle = css(hex(['#3b4044', '#a9aeab', '#5d6365'][(R() * 3) | 0]), rr(0.1, 0.36));
      c.fillRect(rr(-20, 820), rr(640, 790), rr(1, 4), rr(1, 2.4));
    }
    for (let i = 0; i < 70; i++) {
      const x = rr(0, 800),
        y = rr(672, 780),
        r = rr(3, 7);
      c.fillStyle = css(hex('#d9d5c6'), 0.85);
      c.beginPath();
      c.ellipse(x, y, r, r * 0.7, 0, 0, 7);
      c.fill();
      c.fillStyle = css(hex('#6b655a'), 0.8);
      c.beginPath();
      c.ellipse(x, y - 0.5, r * 0.36, r * 0.24, 0, 0, 7);
      c.fill();
    }
    c.restore();
    for (const x0 of [40, 120, 660, 742])
      for (let i = 0; i < 16; i++) {
        const x = x0 + rr(-44, 44),
          b = rr(-26, 26),
          l = rr(40, 90);
        buis(
          c,
          [
            [x, 676 + rr(0, 20)],
            [x + b * 0.4, 700 + l * 0.4],
            [x + b, 700 + l]
          ],
          rr(4, 8),
          2,
          hex(['#6d7a3c', '#87893f', '#596832'][(R() * 3) | 0])
        );
      }
  };
  const korter = d => (c, kl) => {
    stelt(
      c,
      [
        [470, 494],
        [490, 566 - d * 0.5],
        [470, 650]
      ],
      kl,
      13.4,
      { ver: 1, teen: 0.95 }
    );
    stelt(
      c,
      [
        [402, 498],
        [418, 574 - d * 0.5],
        [392, 662]
      ],
      kl,
      14
    );
  };
  const plv = { ...BB, ...snav(BB, [172, 214], 0.94, 0.86), decor: vloedlijn, kleed: {} };
  Object.assign(SOORT, {
    steenloper: { ...SL, ...snav(SL, [206, 238], 0.6, 1.1, 14), decor: vloedlijn, zit: blok, voet: korter(6), voor: undefined, kleed: {} },
    kanoet: { ...SL, ...snav(SL, [206, 238], 0.72, 1.02, 8), decor: vloedlijn, zit: schelpen, kleed: {} },
    drieteenstrandloper: { ...SL, ...snav(SL, [206, 238], 0.58, 0.96, 8), decor: vloedlijn, zit: schelpen, kleed: {} },
    zilverplevier: { ...plv, ...snav(BB, [172, 214], 1.12, 1) },
    goudplevier: { ...plv }
  });
  SOORT.zilverplevier.kleed = {};
  SOORT.goudplevier.kleed = {};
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
  const stip = (c, P, n, kl, r) => {
    const inn = stuk(P),
      X = P.map(p => p[0]),
      Y = P.map(p => p[1]);
    for (let i = 0, t = 0; i < n && t < n * 14; t++) {
      const x = rr(Math.min(...X), Math.max(...X)),
        y = rr(Math.min(...Y), Math.max(...Y));
      if (!inn(x, y)) continue;
      i++;
      const q = r * rr(0.7, 1.3);
      c.fillStyle = css(hex(Array.isArray(kl) ? kl[(R() * kl.length) | 0] : kl), rr(0.75, 1));
      c.beginPath();
      c.ellipse(x, y, q * 1.25, q * 0.8, 0.5, 0, 7);
      c.fill();
    }
  };
  /* ---------- steenloper ---------- */
  // brede borstvlek die als een slab om de keel loopt
  const SLAB = [
    [222, 262],
    [240, 254],
    [252, 270],
    [246, 296],
    [264, 308],
    [290, 292],
    [306, 262],
    [322, 268],
    [330, 320],
    [346, 366],
    [360, 400],
    [330, 424],
    [290, 416],
    [256, 380],
    [238, 330],
    [226, 292]
  ];
  const steenl = o => {
    const k = strandl9({ ...o, sn: o.sn || 60, sa: 0.3, brauw: o.wang });
    k.vlek = [
      [
        [
          [196, 226],
          [206, 196],
          [234, 172],
          [268, 168],
          [300, 186],
          [320, 220],
          [322, 262],
          [300, 252],
          [270, 236],
          [240, 236],
          [212, 246]
        ],
        o.wang,
        4,
        0.96
      ],
      [SLAB, o.slab, 3, 0.98]
    ];
    k.poot = o.poot;
    k.snavel = ['#3a3533', '#1b1818'];
    const na = k.na,
      over = k.over;
    k.na = (c, e) => {
      na(c, e);
      if (o.mask) {
        // streep van het oog naar de borst en strepen op de kruin
        veeg(
          c,
          [
            [208, 228],
            [226, 226],
            [240, 236],
            [244, 256]
          ],
          4.4,
          420,
          o.slab,
          0.9,
          9,
          1
        );
        veeg(
          c,
          [
            [256, 218],
            [262, 240],
            [250, 262]
          ],
          3.6,
          260,
          o.slab,
          0.86,
          9,
          1
        );
        for (let i = 0; i < 90; i++) pluk(c, rr(216, 300), 178 + rr(-8, 14), 0.2 + rr(-0.2, 0.4), rr(9, 14), hex(o.slab), 0.6, 1, 3, 0.2);
      } else for (let i = 0; i < 260; i++) pluk(c, rr(208, 312), rr(174, 250), 0.5 + rr(-0.3, 0.3), rr(7, 12), hex(o.slab), 0.4, 1, 3, 0.2);
    };
    k.over = (c, e) => {
      over(c, e);
      if (o.baan)
        veren(
          c,
          [
            [330, 290],
            [372, 296],
            [470, 346],
            [560, 396],
            [540, 410],
            [440, 376],
            [350, 334]
          ],
          o.baan,
          [0.85, 0.5],
          { lang: 22, aantal: 700, a: 0.5 }
        );
    };
    return k;
  };
  Object.assign(SOORT.steenloper.kleed, {
    m: steenl({
      kruin: '#efe9dc',
      nek: '#e6ded0',
      wang: '#f6f1e6',
      hals: '#f3eee3',
      borst: '#f1ece0',
      rug: '#8d4a24',
      flank: '#f8f5ec',
      buik: '#fbf9f2',
      dek: '#a55a2c',
      slag: '#3d3029',
      rand: '#d08a52',
      schub: '#2a1f1b',
      zoom: '#c9793f',
      zd: 0.3,
      vuur: '#c56a30',
      vuurn: 0.7,
      streep: '#2a2220',
      slab: '#1d1a1b',
      mask: 1,
      poot: '#ee7a2a'
    }),
    w: steenl({
      kruin: '#7d7062',
      nek: '#85786a',
      wang: '#a89c8c',
      hals: '#d9d2c5',
      borst: '#efeade',
      rug: '#6b5d4f',
      flank: '#f8f5ec',
      buik: '#fbf9f2',
      dek: '#74665a',
      slag: '#453a33',
      rand: '#a59684',
      schub: '#5a4d42',
      zoom: '#96877a',
      zd: 0.18,
      streep: '#4a3f37',
      slab: '#40372f',
      poot: '#e5803a'
    })
  });
  /* ---------- kanoet ---------- */
  const kan = o => {
    const k = strandl9(o);
    k.poot = o.poot;
    return k;
  };
  const GEB = { kl: '#8b857c', romp: SL.romp, n: 60, stap: 20, br: 14, dik: 6, bol: 3, pijl: 4, a: 0.6 };
  Object.assign(SOORT.kanoet.kleed, {
    m: kan({
      kruin: '#8f6a4a',
      nek: '#b07a52',
      wang: '#c0683a',
      hals: '#c26a3b',
      borst: '#c56d3d',
      rug: '#5d4a3c',
      flank: '#c77748',
      buik: '#d9a27a',
      dek: '#857668',
      slag: '#48403a',
      rand: '#cdbfab',
      schub: '#2c2420',
      zoom: '#d8c4a6',
      zd: 0.24,
      vuur: '#c0774a',
      vuurn: 0.34,
      streep: '#5a3522',
      sn: 70,
      sa: 0.3,
      brauw: '#d08a5c',
      poot: '#5d5a4a'
    }),
    w: (() => {
      const k = kan({
        kruin: '#9a958c',
        nek: '#a29d94',
        wang: '#cfcbc2',
        hals: '#dcd8cf',
        borst: '#e4e0d7',
        rug: '#96928a',
        flank: '#f1eee7',
        buik: '#f9f7f1',
        dek: '#9d9990',
        slag: '#5a5650',
        rand: '#d6d2c9',
        schub: '#8d8981',
        zoom: '#cfcbc2',
        zd: 0.16,
        streep: '#7d786f',
        sn: 420,
        sa: 0.44,
        brauw: '#f3f0e8',
        poot: '#80825f'
      });
      const na = k.na;
      k.na = (c, e) => {
        na(c, e);
        bandjes(
          c,
          [
            [280, 380],
            [330, 400],
            [400, 440],
            [500, 456],
            [570, 452],
            [500, 480],
            [400, 490],
            [320, 470],
            [280, 430]
          ],
          { ...GEB, richting: e.richting }
        );
      };
      return k;
    })()
  });
  /* ---------- drieteenstrandloper ---------- */
  Object.assign(SOORT.drieteenstrandloper.kleed, {
    w: (() => {
      const k = kan({
        kruin: '#c9c9c5',
        nek: '#d3d3cf',
        wang: '#f4f3ee',
        hals: '#f8f7f2',
        borst: '#fbfaf5',
        rug: '#c0c1be',
        flank: '#fcfbf7',
        buik: '#fdfcf8',
        dek: '#c6c7c4',
        slag: '#4a4948',
        rand: '#f1f0ec',
        schub: '#bcbdba',
        zoom: '#e9e9e5',
        zd: 0.2,
        streep: '#8f8f8c',
        sn: 50,
        sa: 0.2,
        brauw: '#fbfaf5',
        poot: '#1f1c1c'
      });
      const over = k.over;
      k.over = (c, e) => {
        over(c, e);
        // de zwarte vlek bij de schouder
        veren(
          c,
          [
            [328, 308],
            [350, 286],
            [368, 300],
            [372, 336],
            [386, 372],
            [366, 380],
            [340, 346]
          ],
          '#2b292a',
          [0.4, 0.92],
          { lang: 18, aantal: 760, a: 0.86 }
        );
      };
      return k;
    })(),
    m: kan({
      kruin: '#a2683e',
      nek: '#b0744a',
      wang: '#c07f50',
      hals: '#c4875a',
      borst: '#cf9e76',
      rug: '#5d4433',
      flank: '#fbf9f3',
      buik: '#fdfcf8',
      dek: '#8f8071',
      slag: '#453b34',
      rand: '#d9ccb8',
      schub: '#2a211c',
      zoom: '#d9b48a',
      zd: 0.26,
      vuur: '#b8693a',
      vuurn: 0.6,
      streep: '#3f2a1e',
      sn: 820,
      sa: 0.66,
      brauw: '#d9a67c',
      poot: '#1f1c1c'
    })
  });
  /* ---------- zilverplevier en goudplevier ---------- */
  const ZWARTP = [
      [168, 236],
      [170, 214],
      [186, 200],
      [204, 188],
      [228, 192],
      [246, 214],
      [252, 246],
      [254, 284],
      [268, 326],
      [292, 372],
      [332, 424],
      [392, 464],
      [464, 492],
      [520, 514],
      [480, 552],
      [410, 566],
      [340, 556],
      [280, 516],
      [236, 456],
      [212, 392],
      [200, 330],
      [196, 280],
      [186, 250]
    ],
    RUGP = [
      [306, 262],
      [370, 282],
      [450, 318],
      [540, 362],
      [620, 398],
      [640, 424],
      [560, 430],
      [440, 392],
      [340, 340],
      [300, 300]
    ];
  const plever = o => {
    const k = plev9({
      rug: o.rug,
      slag: o.slag,
      rand: o.rand,
      masker: o.masker,
      band: o.borst,
      smal: 1,
      snavel: ['#332d2a', '#1b1817'],
      poot: o.poot
    });
    k.veld = velden(BO9, { kruin: o.kruin, nek: o.nek, wang: o.wang, hals: o.hals, borst: o.borst, rug: o.rug, flank: o.flank, buik: o.buik });
    k.vlek = o.zwart ? [[ZWARTP, o.zwart, 3, 0.99]] : [];
    k.borstel = o.zwart || o.wang;
    k.oog = { iris: '#20130d', om: o.zwart || '#4a3d31', ring: '#e6dcc8', ringa: 0.6, ringw: 1.2 };
    k.na = (c, e) => {
      if (o.zwart) {
        // brede witte band van het voorhoofd langs de hals naar de flank
        veeg(
          c,
          [
            [170, 202],
            [190, 184],
            [222, 176],
            [250, 190],
            [264, 226],
            [268, 280],
            [286, 332],
            [316, 382],
            [364, 428],
            [430, 462]
          ],
          8,
          2600,
          o.wit,
          0.95,
          15,
          1
        );
        veeg(
          c,
          [
            [410, 454],
            [460, 470],
            [510, 474]
          ],
          6,
          300,
          o.wit,
          0.4,
          14,
          1
        );
      } else {
        veeg(
          c,
          [
            [180, 206],
            [204, 184],
            [232, 180],
            [258, 196]
          ],
          4,
          360,
          o.brauw,
          0.8,
          10
        );
        strepen7(
          c,
          [
            [198, 250],
            [216, 230],
            [250, 236],
            [268, 262],
            [300, 300],
            [320, 350],
            [330, 400],
            [290, 420],
            [240, 380],
            [206, 320]
          ],
          { n: 520, richting: e.richting, lang: 11, kl: o.streep, a: 0.44, br: 1 }
        );
      }
      stip(
        c,
        [
          [196, 170],
          [216, 160],
          [240, 166],
          [254, 190],
          [262, 222],
          [276, 254],
          [266, 262],
          [248, 214],
          [226, 182]
        ],
        56,
        o.stip,
        2.3
      );
    };
    k.staart = { kl: '#efe9dc', rand: '#d9cfbb', buiten: '#f3efe6', kleurT: t => (Math.sin(t * 46) > 0.2 ? hex('#4a4038') : null) };
    k.over = c => {
      dekveren(c, BO9, { lang: 48, br: 12, v: [-34, 32], kl: () => [mixs(o.rug, o.donker, R() * 0.8), o.rand, 0.14] });
      stip(c, RUGP, 400, o.stip, 3.1);
    };
    return k;
  };
  Object.assign(SOORT.zilverplevier.kleed, {
    m: plever({
      kruin: '#b9b7b0',
      nek: '#a8a6a0',
      wang: '#1d1b1d',
      hals: '#1d1b1d',
      borst: '#1d1b1d',
      rug: '#56524e',
      donker: '#26221f',
      flank: '#f6f4ee',
      buik: '#faf8f3',
      slag: '#3a3430',
      rand: '#c9c7c0',
      masker: '#1d1b1d',
      zwart: '#1b191b',
      wit: '#faf8f2',
      stip: ['#f4f2ec', '#dedcd5'],
      poot: '#4a4a4c'
    }),
    w: plever({
      kruin: '#9b968d',
      nek: '#a39e95',
      wang: '#d2cdc3',
      hals: '#dcd7cd',
      borst: '#e2ddd3',
      rug: '#8a857d',
      donker: '#66615a',
      flank: '#f4f1ea',
      buik: '#f9f7f1',
      slag: '#4a443f',
      rand: '#c6c1b7',
      masker: '#8a857d',
      brauw: '#f1ede4',
      streep: '#7d776d',
      stip: ['#efece4', '#dcd8ce'],
      poot: '#5d5d5e'
    })
  });
  Object.assign(SOORT.goudplevier.kleed, {
    m: plever({
      kruin: '#7a6134',
      nek: '#8a6d38',
      wang: '#1f1b1a',
      hals: '#1f1b1a',
      borst: '#1f1b1a',
      rug: '#5d4a2a',
      donker: '#2a2116',
      flank: '#f3eee0',
      buik: '#f7f3e8',
      slag: '#3f342a',
      rand: '#b99a4c',
      masker: '#1f1b1a',
      zwart: '#1d1918',
      wit: '#f9f6ec',
      wit2: '#f3ecd8',
      stip: ['#e2b43c', '#edc95a', '#d6a22e'],
      poot: '#5a5a5c'
    }),
    w: plever({
      kruin: '#8a7040',
      nek: '#a08650',
      wang: '#cdb888',
      hals: '#d6c396',
      borst: '#d9c79c',
      rug: '#74603a',
      donker: '#4b3d25',
      flank: '#ece2c8',
      buik: '#f7f2e4',
      slag: '#4a3d2f',
      rand: '#c0a45c',
      masker: '#8a7040',
      brauw: '#eadfb8',
      streep: '#7f6636',
      stip: ['#dcb752', '#e8cb74', '#cda640'],
      poot: '#6b6b6a'
    })
  });
  void ST9;
  Object.assign(HULP6, { snav32: snav, schelpen32: schelpen, veeg32: veeg });
}
