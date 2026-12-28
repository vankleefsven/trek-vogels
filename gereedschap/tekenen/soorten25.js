// Vijfentwintigste groep, langs beek en muur: oeverzwaluw, zwarte roodstaart, tuinfluiter, rietzanger en grote gele kwikstaart.
// Achtergrond: een beek onder een oud stenen bruggetje, met varens en bomen erlangs.
function beek(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 733;
  const g = c.createLinearGradient(0, 0, 0, H2);
  for (const [p, q] of [
    [0, '#dce6dc'],
    [0.34, '#e6e8cf'],
    [0.56, '#c3cba2'],
    [0.64, '#a9b7a2'],
    [1, '#7f9a94']
  ])
    g.addColorStop(p, q);
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.5, H2 * 0.2, 0, B * 0.5, H2 * 0.2, B * 0.6);
  zon.addColorStop(0, 'rgba(255,250,226,.95)');
  zon.addColorStop(1, 'rgba(255,250,226,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, H2);
  // bladerdak in de verte
  c.filter = `blur(${24 * s}px)`;
  for (let i = 0; i < 80; i++) {
    const kant = R() < 0.5,
      x = kant ? rr(-60, 250) : rr(560, 860);
    c.fillStyle = css(hex(['#a9b87a', '#93a86c', '#bfc78c', '#7f9763'][(R() * 4) | 0]), rr(0.2, 0.5));
    c.beginPath();
    c.ellipse(x * s, rr(-0.02, 0.6) * H2, rr(30, 80) * s, rr(20, 50) * s, 0, 0, 7);
    c.fill();
  }
  // het bruggetje: één boog van grijze steen, met zijn spiegelbeeld
  const water = 0.63 * H2;
  const brug = (sp, a) => {
    c.save();
    c.translate(0, water);
    c.scale(1, sp);
    c.fillStyle = css(hex('#a49c8b'), a);
    c.beginPath();
    c.moveTo(-20 * s, 0);
    c.lineTo(-20 * s, -84 * s);
    c.quadraticCurveTo(400 * s, -196 * s, 820 * s, -84 * s);
    c.lineTo(820 * s, 0);
    c.lineTo(610 * s, 0);
    c.bezierCurveTo(600 * s, -146 * s, 200 * s, -146 * s, 190 * s, 0);
    c.fill();
    c.restore();
  };
  c.filter = `blur(${7 * s}px)`;
  brug(1, 0.72);
  c.filter = `blur(${3.4 * s}px)`;
  for (let i = 0; i < 90; i++) {
    const x = rr(-10, 810),
      top = -84 - 56 * (1 - ((x - 400) / 420) ** 2),
      bin = x > 195 && x < 605 ? -110 * Math.sqrt(Math.max(0, 1 - ((x - 400) / 208) ** 2)) : 0,
      y = rr(top + 6, bin - 6);
    c.fillStyle = css(hex(['#8d8676', '#b9b19e', '#99a07c', '#c6bfad'][(R() * 4) | 0]), rr(0.18, 0.42));
    c.fillRect((x - 12) * s, water + y * s, rr(16, 30) * s, rr(6, 10) * s);
  }
  // water
  const w = c.createLinearGradient(0, water, 0, H2);
  w.addColorStop(0, '#b9c7b4');
  w.addColorStop(0.5, '#8fa9a2');
  w.addColorStop(1, '#6f908c');
  c.filter = `blur(${4 * s}px)`;
  c.fillStyle = w;
  c.fillRect(-20 * s, water, 840 * s, H2);
  c.filter = `blur(${10 * s}px)`;
  brug(-0.8, 0.34);
  c.filter = `blur(${2.4 * s}px)`;
  for (let i = 0; i < 90; i++) {
    const y = water + R() ** 1.2 * (H2 - water),
      d = (y - water) / (H2 - water);
    c.strokeStyle = R() < 0.62 ? `rgba(242,248,238,${rr(0.14, 0.42)})` : `rgba(66,92,88,${rr(0.1, 0.26)})`;
    c.lineWidth = rr(1, 2.6) * (0.6 + d) * s;
    const x = rr(-60, 800) * s,
      l = rr(30, 130) * (0.6 + d) * s;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + l / 2, y + rr(-4, 4) * s, x + l, y);
    c.stroke();
  }
  // begroeiing op de oevers
  c.filter = `blur(${8 * s}px)`;
  for (let i = 0; i < 70; i++) {
    const kant = R() < 0.5,
      x = kant ? rr(-30, 150) : rr(660, 830);
    c.fillStyle = css(hex(['#7f9558', '#97a865', '#6d864f', '#b0b670'][(R() * 4) | 0]), rr(0.3, 0.62));
    c.beginPath();
    c.ellipse(x * s, water + rr(-22, 26) * s, rr(16, 44) * s, rr(8, 22) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { RIETZIT, rietlijn, vorkje, roodst, braam18, MASK18, gras18, geel } = HULP6,
    BZ = SOORT.boerenzwaluw,
    RS = SOORT.gekraagderoodstaart,
    ZK = SOORT.zwartkop,
    KK = SOORT.karekiet,
    WK = SOORT.wittekwikstaart;
  // een richel van oude baksteen met mos
  const RICHEL = c => {
    const kl = ['#a9674c', '#b5785a', '#9b5d46', '#bd8566', '#8f5642'];
    c.fillStyle = '#b7ab98';
    c.fillRect(-10, 606, 820, 170);
    for (let r = 0; r < 4; r++)
      for (let i = -1; i < 8; i++) {
        const x = i * 122 + (r % 2) * 61 - 20 + rr(-2, 2),
          y = 604 + r * 44,
          b = 114 + rr(-3, 3);
        const k = hex(kl[(R() * 5) | 0]),
          g = c.createLinearGradient(0, y, 0, y + 38);
        g.addColorStop(
          0,
          css(
            k.map(v => Math.min(255, v * 1.16)),
            1
          )
        );
        g.addColorStop(0.2, css(k, 1));
        g.addColorStop(
          1,
          css(
            k.map(v => v * 0.76),
            1
          )
        );
        c.fillStyle = g;
        c.beginPath();
        c.roundRect(x, y, b, 38, 5);
        c.fill();
        for (let j = 0; j < 60; j++) {
          c.fillStyle = R() < 0.5 ? `rgba(60,34,26,${rr(0.08, 0.26)})` : `rgba(240,214,190,${rr(0.08, 0.26)})`;
          c.fillRect(x + rr(3, b - 5), y + rr(3, 34), rr(1, 3), rr(1, 2.4));
        }
      }
    for (let i = 0; i < 1500; i++) {
      const p = (R() * 6) | 0,
        x = [40, 150, 420, 560, 660, 770][p] + (R() + R() - 1) * 66;
      pluk(
        c,
        x,
        606 + rr(-2, 10),
        -1.57 + rr(-0.7, 0.7),
        rr(5, 12),
        hex(['#7c8c45', '#96a354', '#667838', '#aeb566'][(R() * 4) | 0]),
        0.9,
        1,
        3,
        0.2
      );
    }
  };
  // zandwand met een wortel waarop de zwaluw rust
  const WORTEL = c => {
    const zand = c.createLinearGradient(0, 640, 0, 770);
    zand.addColorStop(0, '#d9bd8a');
    zand.addColorStop(1, '#b8955f');
    c.fillStyle = zand;
    c.beginPath();
    c.moveTo(-10, 664);
    c.bezierCurveTo(180, 640, 300, 672, 460, 654);
    c.bezierCurveTo(600, 640, 700, 664, 810, 648);
    c.lineTo(810, 780);
    c.lineTo(-10, 780);
    c.fill();
    for (let i = 0; i < 900; i++) {
      c.fillStyle = R() < 0.5 ? `rgba(120,88,48,${rr(0.1, 0.4)})` : `rgba(250,232,196,${rr(0.1, 0.4)})`;
      c.fillRect(rr(0, 800), rr(668, 760), rr(1.4, 4), rr(1, 2.6));
    }
    // nestgangen
    for (const [x, y, r] of [
      [96, 716, 24],
      [566, 712, 25],
      [706, 722, 22]
    ]) {
      const g = c.createRadialGradient(x, y + 3, 2, x, y, r);
      g.addColorStop(0, '#3a2818');
      g.addColorStop(0.8, '#5b4026');
      g.addColorStop(1, 'rgba(120,88,52,0)');
      c.fillStyle = g;
      c.beginPath();
      c.ellipse(x, y, r * 1.2, r * 0.8, 0, 0, 7);
      c.fill();
    }
    tak(
      c,
      [
        [-20, 604],
        [180, 582],
        [360, 576],
        [560, 590],
        [820, 566]
      ],
      15,
      10,
      hex('#8a7358'),
      { mos: ['#a9ad8c', '#8b9a52'], grens: 0.86 }
    );
    tak(
      c,
      [
        [590, 590],
        [660, 626],
        [690, 664]
      ],
      8,
      4,
      hex('#8a7358')
    );
  };
  Object.assign(SOORT, {
    oeverzwaluw: {
      ...BZ,
      decor: beek,
      romp: slank(BZ.romp, 0.98),
      vleugel: [
        [232, 250],
        [590, 574]
      ],
      wdik: 1.14,
      staartf: vorkje(0.9),
      poot: '#4c3c34',
      zit: WORTEL,
      kleed: {}
    },
    zwarteroodstaart: { ...RS, decor: beek, romp: slank(RS.romp, 1.02), zit: RICHEL, poot: '#2f2a28', kleed: {} },
    tuinfluiter: {
      ...ZK,
      decor: beek,
      romp: slank(ZK.romp, 1.06),
      staart: { van: [456, 464], naar: [648, 646], dik: 1 },
      zit: braam18,
      poot: '#7d776f',
      kleed: {}
    },
    rietzanger: {
      ...KK,
      decor: beek,
      romp: slank(KK.romp, 1.06),
      staart: { ...KK.staart, naar: [650, 660] },
      poot: '#a98c6c',
      zit: RIETZIT,
      kleed: {}
    },
    grotegelekwikstaart: {
      ...WK,
      decor: beek,
      staart: { van: [452, 456], naar: [748, 720], dik: 0.74 },
      poot: '#b08c78',
      zit: c => {
        kei(
          c,
          [
            [40, 790],
            [70, 690],
            [150, 626],
            [280, 602],
            [430, 610],
            [540, 660],
            [590, 790]
          ],
          hex('#96938a')
        );
        for (let i = 0; i < 700; i++) {
          const x = 300 + (R() + R() - 1) * 190,
            y = 604 + ((x - 300) / 200) ** 2 * 34 + rr(-2, 8);
          pluk(c, x, y, -1.57 + rr(-0.8, 0.8), rr(4, 10), hex(['#7c8c45', '#96a354', '#667838'][(R() * 3) | 0]), 0.7, 1, 3, 0.2);
        }
        // wit schuim waar het water langs de steen stroomt
        for (let i = 0; i < 90; i++) {
          const l = R() < 0.5,
            x = l ? rr(-10, 80) : rr(556, 800);
          c.strokeStyle = `rgba(250,253,250,${rr(0.3, 0.8)})`;
          c.lineWidth = rr(1, 3);
          const y = rr(700, 756);
          c.beginPath();
          c.moveTo(x, y);
          c.quadraticCurveTo(x + 16, y + rr(-6, 6), x + rr(24, 60), y + rr(-3, 3));
          c.stroke();
        }
      },
      kleed: {}
    }
  });
  /* ---------- oeverzwaluw ---------- */
  const oever = o => ({
    dons: o.dons || 0.86,
    veld: deelveld({
      kruin: o.bruin,
      nek: o.bruin,
      rug: o.bruin,
      stuit: o.bruin,
      keel: o.wit,
      borst: o.wit,
      buik: o.wit,
      flank: mixh(o.wit, o.bruin, 0.16)
    }),
    vlek: [
      // bruine kop tot onder het oog
      [
        [
          [138, 158],
          [146, 118],
          [172, 90],
          [212, 80],
          [254, 92],
          [284, 124],
          [306, 168],
          [292, 210],
          [262, 214],
          [230, 192],
          [196, 176],
          [160, 168]
        ],
        o.bruin,
        4
      ],
      [
        [
          [132, 172],
          [160, 174],
          [196, 182],
          [226, 198],
          [220, 220],
          [184, 232],
          [146, 230],
          [130, 206]
        ],
        o.keel || o.wit,
        4
      ],
      // de borstband
      [
        [
          [128, 238],
          [164, 246],
          [206, 240],
          [244, 214],
          [286, 208],
          [276, 258],
          [236, 280],
          [186, 288],
          [146, 282],
          [130, 266]
        ],
        o.band,
        5,
        0.96
      ]
    ],
    onder: o.wit,
    snavel: ['#34302e', '#171413'],
    borstel: o.bruin,
    mondhoek: o.mondhoek,
    oog: { om: mixh(o.bruin, '#20160f', 0.5), iris: '#2c1c17', ring: mixh(o.bruin, '#fff4e0', 0.3), ringa: 0.5 },
    wingschaduw: 0.36,
    w: gewoon(o.bruin, '#4a3f38', o.rand, {
      arm: { rand: o.rand, randdik: 0.2 },
      tert: { rand: o.rand, randr: o.rand, randdik: 0.24 },
      hand: { links: '#4a3f38', rand: '#6c5e53', randdik: 0.14 }
    }),
    staart: { kl: '#4f433a', punt: [604, 596] }
  });
  Object.assign(SOORT.oeverzwaluw.kleed, {
    m: oever({ bruin: '#85705c', wit: '#f8f4ea', band: '#8b7560', rand: '#a08a74' }),
    j: oever({ dons: 1.04, bruin: '#8a745e', wit: '#f6eede', keel: '#f0dfc4', band: '#97806a', rand: '#e0c6a0', mondhoek: '#efcf7a' })
  });
  /* ---------- zwarte roodstaart ---------- */
  Object.assign(SOORT.zwarteroodstaart.kleed, {
    m: (() => {
      const k = roodst({
        kop: '#4c4f55',
        rug: '#4f5258',
        stuit: '#c25f2e',
        keel: '#1d1c1e',
        borst: '#232224',
        flank: '#4a4a4e',
        buik: '#8f8d8b',
        masker: '#1c1b1d',
        ring: '#3a3636',
        ringa: 0.4,
        dek: '#46464a',
        rand: '#77767a',
        staart: '#c55a2a',
        midden: '#4c2c20',
        vlek: [[MASK18, '#1d1c1e', 4]]
      });
      // het witte vlak in de vleugel
      k.w.tert = { ...k.w.tert, rand: '#f1eee6', randr: '#f1eee6', randdik: 0.3 };
      k.w.arm = { ...(k.w.arm || {}), rand: '#dcd9d2', randdik: 0.24 };
      return k;
    })(),
    v: roodst({
      kop: '#857a70',
      rug: '#80756b',
      stuit: '#b9653a',
      keel: '#968b80',
      borst: '#8f847a',
      flank: '#978c81',
      buik: '#b0a69a',
      dek: '#6f655c',
      rand: '#978a7c',
      staart: '#bd5e30',
      midden: '#5a3a2a'
    }),
    j: roodst({
      dons: 1.12,
      kop: '#83766a',
      rug: '#7e7165',
      stuit: '#b9673e',
      keel: '#a09282',
      borst: '#998b7c',
      flank: '#a09283',
      buik: '#b8ab9b',
      dek: '#6f645a',
      rand: '#b09a80',
      staart: '#bb6236',
      midden: '#61402e',
      mondhoek: '#efcb72',
      spikkel: { licht: '#b8a68e', donker: '#5c5046' }
    })
  });
  /* ---------- tuinfluiter ---------- */
  const tuinf = o => {
    const k = gras18({ ...o, roest: o.dek });
    return { ...k, w: gewoon(o.dek, '#5a4e42', o.rand), staart: { kl: mixh(o.dek, '#54483c', 0.35), rand: o.rand } };
  };
  Object.assign(SOORT.tuinfluiter.kleed, {
    m: tuinf({
      kop: '#95866e',
      rug: '#91826a',
      keel: '#e9dec8',
      borst: '#e2d5bd',
      flank: '#d8c8ab',
      buik: '#f1eadb',
      dek: '#8b7a61',
      rand: '#b3a287',
      iris: '#3d2b1f'
    }),
    j: tuinf({
      dons: 1.1,
      kop: '#9b8768',
      rug: '#978264',
      keel: '#ecdfc2',
      borst: '#e6d6b4',
      flank: '#dcc9a2',
      buik: '#f3ead4',
      dek: '#927c5c',
      rand: '#c6ae84',
      iris: '#33241b',
      mondhoek: '#efcb72'
    })
  });
  /* ---------- rietzanger ---------- */
  const WENK = [
      [150, 150],
      [170, 132],
      [200, 122],
      [236, 126],
      [268, 150],
      [276, 166],
      [250, 158],
      [222, 142],
      [196, 137],
      [172, 144]
    ],
    KAPR = [
      [150, 136],
      [166, 110],
      [200, 92],
      [240, 94],
      [274, 118],
      [296, 156],
      [276, 152],
      [240, 122],
      [202, 114],
      [170, 126]
    ];
  const riet25 = o => {
    const b = KK.kleed.m;
    return {
      ...b,
      dons: o.dons || 0.94,
      veld: deelveld({ kruin: o.rug, nek: o.rug, rug: o.rug, stuit: o.stuit, keel: '#f7f1e2', borst: o.borst, flank: o.flank, buik: o.buik }),
      vlek: [
        [KAPR, o.kap, 4, 0.94],
        [WENK, '#f6ecd2', 2.6, 1],
        [b.vlek[0][0], mixh(o.rug, o.borst, 0.3), 7, 0.85]
      ],
      na: (c, e) => {
        // donkere teugel en streep achter het oog
        rietlijn(
          c,
          [
            [156, 156],
            [178, 148],
            [206, 148],
            [240, 158],
            [262, 172]
          ],
          4,
          230,
          '#4a3a2a',
          0.75,
          9
        );
        strepen(c, e, { vak: [160, 84, 290, 150], n: 50, kl: '#3b2f23', lang: 11, a: 0.5, waar: (x, y) => y < 128 + Math.max(0, x - 232) * 0.6 });
      },
      over: (c, e) => {
        strepen(c, e, { vak: [262, 170, 450, 370], n: 80, kl: '#54442f', lang: 17, a: 0.45, waar: (x, y) => e.buiten(x, y) && y < x * 0.94 - 60 });
        if (o.spat) strepen(c, e, { vak: [140, 232, 250, 330], n: 70, kl: '#7a6248', lang: 9, a: 0.6, waar: (x, y) => e.buiten(x, y) });
      },
      onder: o.buik,
      mondhoek: o.mondhoek,
      w: gewoon(o.dek, '#4d4034', o.rand, {
        midden: { links: '#55463a', rechts: '#55463a', rand: o.rand, randdik: 0.26 },
        groot: { links: '#55463a', rechts: '#55463a', rand: o.rand, randdik: 0.28 },
        tert: { links: '#4b3e33', rechts: '#4b3e33', rand: o.rand, randr: o.rand, randdik: 0.24 }
      }),
      staart: { kl: '#6a5743', rand: '#927a5b' }
    };
  };
  Object.assign(SOORT.rietzanger.kleed, {
    m: riet25({
      rug: '#94805d',
      kap: '#5b4936',
      stuit: '#b08a54',
      borst: '#efe2c4',
      flank: '#e6d1a4',
      buik: '#f6efdd',
      dek: '#8a7452',
      rand: '#bda67c'
    }),
    j: riet25({
      dons: 1.08,
      rug: '#a48b5e',
      kap: '#66523a',
      stuit: '#bb935a',
      borst: '#f0dfb6',
      flank: '#e8d096',
      buik: '#f7eed2',
      dek: '#987f56',
      rand: '#d3b983',
      spat: 1,
      mondhoek: '#efcb72'
    })
  });
  /* ---------- grote gele kwikstaart ---------- */
  const KEELG = [
      [134, 178],
      [160, 182],
      [190, 190],
      [218, 206],
      [214, 232],
      [186, 252],
      [154, 250],
      [136, 224]
    ],
    SNOR = [
      [146, 172],
      [178, 178],
      [212, 192],
      [240, 212],
      [234, 224],
      [206, 208],
      [176, 194],
      [146, 186]
    ],
    ggk = (o, keel) => {
      const k = geel({ rand: '#c9ccc4', ...o });
      k.vlek = [...k.vlek.slice(0, 2), ...(keel ? [[KEELG, keel, 4, 0.98]] : []), [SNOR, '#fbf9f1', 2.6, 0.98]];
      k.w = gewoon(o.dek, '#34322f', '#5f5e5a', {
        midden: { links: o.dek, rechts: o.dek, rand: mixh(o.dek, '#ffffff', 0.22) },
        groot: { links: '#3a3835', rechts: '#3a3835', rand: o.vr || '#8a8b88', randdik: 0.2 },
        tert: { links: '#33312e', rechts: '#33312e', rand: '#f1eedd', randr: '#f1eedd', randdik: 0.22 },
        hand: { rand: '#55534f', randdik: 0.14 }
      });
      return k;
    };
  Object.assign(SOORT.grotegelekwikstaart.kleed, {
    m: ggk(
      {
        kap: '#7d8890',
        nek: '#7f8a91',
        wang: '#707b83',
        brauw: '#fbf9f1',
        rug: '#848e93',
        stuit: '#c9c640',
        keel: '#1d1c1e',
        borst: '#f2d533',
        buik: '#f4dc4c',
        flank: '#f1dc78',
        dek: '#7d878c'
      },
      '#1d1c1e'
    ),
    v: ggk({
      kap: '#8b9192',
      nek: '#8c9293',
      wang: '#7f8586',
      brauw: '#f6f1e2',
      rug: '#8f9594',
      stuit: '#c6c254',
      keel: '#f6f1e2',
      borst: '#f0e08a',
      buik: '#f3dd68',
      flank: '#efe6c0',
      dek: '#868c8b'
    }),
    j: ggk({
      dons: 1.12,
      kap: '#96948a',
      nek: '#96948a',
      wang: '#8b897e',
      brauw: '#f2e8d2',
      rug: '#97958a',
      stuit: '#c4bd62',
      keel: '#f4ecd8',
      borst: '#eeddb8',
      buik: '#f2e29a',
      flank: '#eee3c6',
      dek: '#8f8d82',
      vr: '#cdb890',
      snavel: ['#7a6e62', '#3e3731'],
      mondhoek: '#efcf8a'
    })
  });
  Object.assign(HULP6, { riet25 });
}
