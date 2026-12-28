// Eenendertigste groep, jagers van het open land: zeearend, blauwe kiekendief, wespendief, rode wouw en velduil.
// Achtergrond: een weids landschap onder een avondlucht met lange wolken.
function openland(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.62;
  zaad = 3107;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#93aebc'],
    [0.42, '#c5cec6'],
    [0.74, '#efdcb6'],
    [1, '#f6cf9c']
  ]);
  // lange, dunne wolken die naar de horizon toe warmer worden
  for (let i = 0; i < 46; i++) {
    const t = R(),
      y = h * (0.06 + t * 0.86);
    c.filter = `blur(${(14 - t * 8) * s}px)`;
    c.fillStyle = css(hex(t < 0.4 ? '#eef0ea' : t < 0.72 ? '#f8e9cc' : '#eeb489'), rr(0.24, 0.6));
    c.beginPath();
    c.ellipse(rr(-60, 860) * s, y, rr(80, 260) * (1.1 - t * 0.3) * s, rr(5, 15) * (1.1 - t * 0.6) * s, rr(-0.04, 0.02), 0, 7);
    c.fill();
  }
  // verre bosrand in twee lagen
  for (const [y, kl, a, b] of [
    [8, ['#a9b2a2', '#b6b8a2'], 0.75, 8],
    [2, ['#87967c', '#7a8b72'], 0.7, 5]
  ]) {
    c.filter = `blur(${b * s}px)`;
    for (let i = 0; i < 60; i++) {
      c.fillStyle = css(hex(kl[i % 2]), a * rr(0.6, 1));
      c.beginPath();
      c.ellipse(rr(-40, 840) * s, h - y * s, rr(24, 70) * s, rr(6, 20) * s, 0, 0, 7);
      c.fill();
    }
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#cdb985'],
    [0.3, '#b5a868'],
    [1, '#87894f']
  ]);
  c.save();
  c.beginPath();
  c.rect(0, h, B, H2);
  c.clip();
  // banen gras en een slootje dat de lucht spiegelt
  c.filter = `blur(${7 * s}px)`;
  for (let i = 0; i < 70; i++) {
    const t = R() ** 1.2;
    c.fillStyle = css(hex(['#d9c48c', '#9d9c5c', '#c4b071', '#8f9658'][(R() * 4) | 0]), rr(0.2, 0.5));
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + (6 + t * 300) * s, (40 + t * 160) * s, (2 + t * 12) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = `blur(${3 * s}px)`;
  c.fillStyle = 'rgba(243,216,174,.85)';
  c.beginPath();
  c.moveTo(470 * s, h);
  c.bezierCurveTo(500 * s, h + 40 * s, 380 * s, h + 70 * s, 600 * s, h + 130 * s);
  c.bezierCurveTo(740 * s, h + 180 * s, 800 * s, h + 190 * s, 860 * s, h + 200 * s);
  c.lineTo(860 * s, h + 156 * s);
  c.bezierCurveTo(740 * s, h + 140 * s, 660 * s, h + 110 * s, 560 * s, h + 80 * s);
  c.bezierCurveTo(470 * s, h + 50 * s, 520 * s, h + 24 * s, 480 * s, h);
  c.fill();
  c.filter = `blur(${2.4 * s}px)`;
  for (let i = 0; i < 700; i++) {
    const t = R() ** 0.8,
      x = rr(-10, 810),
      y = h + (8 + t * 300) * s,
      l = (6 + t * 26) * s;
    c.strokeStyle = css(hex(['#dcc88f', '#a7a25c', '#7f8748'][(R() * 3) | 0]), 0.36);
    c.lineWidth = (0.8 + t * 1.8) * s;
    c.beginPath();
    c.moveTo(x * s, y);
    c.lineTo((x + rr(-6, 6)) * s, y - l);
    c.stroke();
  }
  c.restore();
  c.filter = 'none';
  return k;
}
{
  const { buiz12, dief8, oor13, basis12 } = HULP6,
    BZ = SOORT.buizerd,
    KD = SOORT.kiekendief,
    RU = SOORT.ransuil;
  const snav = (V, [bx, by], f, g, dy = 0) => {
    const q = ([x, y]) => [bx + (x - bx) * f, by + (y - by) * g + dy];
    return {
      boven: V.boven.map(q),
      beneden: V.beneden.map(q),
      mond: V.mond.map(q),
      basis: [V.basis[0], by + (V.basis[1] - by) * g + dy, by + (V.basis[2] - by) * g + dy]
    };
  };
  const GRAS = ['#b7a35c', '#a4a05a', '#c8b06c', '#8f9450'];
  const voor = c =>
    gras(
      c,
      [
        [-10, 250, 776, 56, 130],
        [500, 810, 776, 56, 130]
      ],
      GRAS
    );
  Object.assign(SOORT, {
    zeearend: {
      ...BZ,
      ...snav(BZ, [228, 128], 1.5, 1.42, 4),
      decor: openland,
      staart: { van: [476, 486], naar: [606, 676], dik: 1.36 },
      voor,
      kleed: {}
    },
    blauwekiekendief: { ...KD, decor: openland, zit: c => paal(c, 366, 662, 178, { kl: '#8f8672' }), voor, kleed: {} },
    wespendief: {
      ...BZ,
      ...snav(BZ, [228, 128], 0.86, 0.84),
      decor: openland,
      staart: { van: [482, 480], naar: [664, 726], dik: 1.06 },
      voor,
      kleed: {}
    },
    rodewouw: { ...BZ, ...snav(BZ, [228, 128], 1, 0.94), decor: openland, staart: { van: [480, 480], naar: [612, 634], dik: 0.92 }, voor, kleed: {} },
    velduil: { ...RU, decor: openland, zit: c => paal(c, 330, 596, 236, { kl: '#93897a' }), voor, kleed: {} }
  });
  /* ---------- zeearend ---------- */
  const arend = o => {
    const k = buiz12({
      dwars: null,
      licht: 0,
      kruin: o.kop,
      nek: o.nek,
      wang: o.kop,
      keel: o.kop,
      borst: o.borst,
      borst2: o.buik,
      buik: o.buik,
      buik2: o.buik,
      rug: o.rug,
      zoom: o.zoom,
      slag: '#33281f',
      broek: o.broek,
      kopstreep: o.streep,
      lengte: o.lengte,
      frons: o.frons,
      iris: o.iris,
      staart: o.staart,
      st: { kl: o.staart, buiten: o.staart, rand: o.rand, kleurT: o.vlekstaart ? t => (Math.sin(t * 31) > 0.5 ? hex('#5b4635') : null) : null }
    });
    k.snavel = o.snavel;
    k.ondersnavel = o.snavel;
    k.punt = o.punt;
    k.schild = c => {
      HULP6.huid(o.washuid)(c, [217, 122, 14, 13, -0.35]);
      HULP6.frons(c, [252, 119, 11.6], o.frons);
    };
    return k;
  };
  Object.assign(SOORT.zeearend.kleed, {
    m: arend({
      kop: '#cbb491',
      nek: '#b99c74',
      borst: '#9b7c59',
      buik: '#6d523b',
      rug: '#6b5139',
      zoom: '#a98c66',
      broek: '#5d4532',
      streep: '#8a6b4a',
      lengte: '#4a3626',
      frons: '#8a6d4c',
      iris: '#e6cf7c',
      staart: '#f4f0e6',
      rand: '#ffffff',
      snavel: ['#ecc552', '#c99a34'],
      punt: '#d3a640',
      washuid: '#ecc552'
    }),
    j: arend({
      kop: '#57412f',
      nek: '#5d4633',
      borst: '#86684a',
      buik: '#735840',
      rug: '#5f4733',
      zoom: '#a88660',
      broek: '#5a4331',
      streep: '#38281c',
      lengte: '#38281c',
      frons: '#3d2c1f',
      iris: '#4a3322',
      staart: '#8d7961',
      rand: '#5b4635',
      vlekstaart: 1,
      snavel: ['#5d5a58', '#2c2a2b'],
      punt: '#1b1a1c',
      washuid: '#a79a6e'
    })
  });
  /* ---------- blauwe kiekendief ---------- */
  const WITSTUIT = [
    [476, 440],
    [508, 430],
    [534, 470],
    [546, 508],
    [520, 520],
    [492, 488]
  ];
  Object.assign(SOORT.blauwekiekendief.kleed, {
    m: dief8({
      kruin: '#a5aeb6',
      nek: '#a3acb4',
      wang: '#aab3ba',
      keel: '#b3bbc1',
      borst: '#b7bfc5',
      borst2: '#e9eae8',
      buik: '#f7f5ef',
      rug: '#98a2ab',
      broek: '#f6f4ee',
      masker: '#8d979f',
      ma: 0.36,
      iris: '#f0c52c',
      om: '#6f787f',
      vlek: [[WITSTUIT, '#f8f6f0', 4]],
      w: gewoon('#9aa4ad', '#7e8992', '#c3cacf', {
        arm: { links: '#a3adb5', rechts: '#8e99a2', rand: '#c5ccd0', randdik: 0.18 },
        hand: { links: '#24242a', rechts: '#17171c', rand: '#45464e', randdik: 0.14 }
      }),
      staart: { kl: '#b5bdc3', buiten: '#dfe2e3', rand: '#eceeec' }
    }),
    v: dief8({
      kruin: '#7a5f45',
      nek: '#8a6d50',
      wang: '#8d7154',
      keel: '#e2d3b8',
      borst: '#dcc8a6',
      borst2: '#e3d2b4',
      buik: '#eadcc2',
      rug: '#6d543d',
      broek: '#e2cfae',
      streep: '#5b4230',
      sn: 560,
      sa: 0.72,
      masker: '#54402e',
      ma: 0.62,
      iris: '#d9a93a',
      om: '#4b3828',
      vlek: [
        [
          [
            [300, 128],
            [318, 150],
            [306, 178],
            [276, 190],
            [252, 186],
            [276, 174],
            [294, 156]
          ],
          '#eadbbd',
          5,
          0.8
        ],
        [WITSTUIT, '#f6f1e4', 4]
      ],
      w: gewoon('#735a42', '#46352a', '#b3946c', { klein: 0, hand: { links: '#4d3b2e', rechts: '#392c23', rand: '#8a7156', randdik: 0.16 } }),
      staart: { kl: '#b39c7c', buiten: '#c2ac8a', rand: '#e2d2b4', kleurT: t => (Math.sin(t * 30) > 0.3 ? hex('#5b4634') : null) }
    })
  });
  for (const v of ['m', 'v'])
    SOORT.blauwekiekendief.kleed[v].w.klein =
      v === 'm'
        ? [
            [205, 205, '#a3adb5'],
            [250, 185, '#9ea8b1'],
            [295, 190, '#98a2ab']
          ]
        : [
            [205, 205, '#b99a6e'],
            [250, 185, '#8a6d50'],
            [295, 190, '#725941']
          ];
  /* ---------- wespendief ---------- */
  const wesp = o => {
    const k = buiz12(o);
    k.snavel = ['#4b4d52', '#2a2b30'];
    k.schild = c => HULP6.huid(o.washuid)(c, [219, 124, 9, 7, -0.35]);
    k.oog = { iris: o.iris, om: mixh(o.wang, '#1a120c', 0.36), ring: '#d9c26a', ringa: 0.5 };
    k.staart = {
      kl: '#8f7a64',
      buiten: '#9a866f',
      rand: '#cdb99a',
      kleurT: t => (t > 0.86 && t < 0.96 ? hex('#33271e') : Math.abs(t - 0.34) < 0.05 || Math.abs(t - 0.18) < 0.04 ? hex('#43342a') : null)
    };
    return k;
  };
  Object.assign(SOORT.wespendief.kleed, {
    m: wesp({
      kruin: '#8b9298',
      nek: '#7d7873',
      wang: '#969da2',
      keel: '#c9cac6',
      borst: '#e6dccb',
      borst2: '#f0e8d9',
      buik: '#f1eadc',
      buik2: '#ece2d0',
      rug: '#61503f',
      zoom: '#8f7a62',
      slag: '#3a2e25',
      broek: '#e2d3ba',
      kopstreep: '#777e84',
      dwars: '#7a573c',
      borststreep: '#7a573c',
      frons: '#7b8288',
      iris: '#f2c62c',
      washuid: '#5c5f64',
      staart: '#8f7a64'
    }),
    v: wesp({
      kruin: '#7a5b41',
      nek: '#73553d',
      wang: '#80624a',
      keel: '#c0a27c',
      borst: '#a98058',
      borst2: '#dcc3a0',
      buik: '#e2cdae',
      buik2: '#d9c09c',
      rug: '#58412f',
      zoom: '#8a6c4e',
      slag: '#38291f',
      broek: '#b08a62',
      kopstreep: '#4b3626',
      dwars: '#6f4a30',
      borststreep: '#5a3b26',
      frons: '#664a34',
      iris: '#f0c22e',
      washuid: '#6a6457',
      staart: '#8f7a64'
    })
  });
  /* ---------- rode wouw ---------- */
  const wouw = o => {
    const k = buiz12({
      dwars: null,
      licht: 0,
      kruin: o.kop,
      nek: o.nek,
      wang: o.kop,
      keel: o.keel,
      borst: o.borst,
      borst2: o.buik,
      buik: o.buik,
      buik2: o.buik,
      rug: o.rug,
      zoom: o.zoom,
      slag: '#2c2320',
      broek: o.broek,
      kopstreep: o.streep,
      lengte: o.lengte,
      frons: '#a39c92',
      iris: o.iris,
      staart: o.staart,
      w: {
        klein: 0,
        midden: { links: o.dek, rechts: mixh(o.dek, '#3a2418', 0.4), rand: o.zoom, randdik: 0.24 },
        hand: { links: '#2b2422', rechts: '#1d1817', rand: '#5a463a', randdik: 0.14 }
      }
    });
    const na = k.na,
      over = k.over;
    k.na = (c, e) => {
      na(c, e);
      strepen(c, e, { vak: [214, 60, 380, 230], n: 330, kl: o.streep, lang: 20, a: 0.6, dik: 2.6 });
    };
    k.over = (c, e) => {
      over(c, e);
      // de diepe vork: een paar lange buitenste staartveren naast de kortere middelste
      for (const [a, b, w] of o.vork || [
        [[516, 484], [668, 640], 15],
        [[514, 490], [692, 664], 15],
        [[510, 496], [716, 690], 15],
        [[498, 508], [612, 676], 15],
        [[494, 512], [620, 706], 15],
        [[488, 516], [626, 736], 15]
      ])
        pen(c, a, b, 7, w, {
          links: hex(o.staart),
          rechts: hex(mixh(o.staart, '#6d3a1e', 0.3)),
          rand: hex(mixh(o.staart, '#ffe2b8', 0.36)),
          randdik: 0.12,
          punt: 0.3,
          spits: 0.9,
          schaduw: 0.3
        });
    };
    k.snavel = ['#5a5a5c', '#2b2b2f'];
    k.staart = { kl: o.staart, buiten: o.staart, rand: mixh(o.staart, '#ffe2b8', 0.36) };
    return k;
  };
  Object.assign(SOORT.rodewouw.kleed, {
    m: wouw({
      kop: '#dcd8cf',
      nek: '#c9b9a2',
      keel: '#e2ddd3',
      borst: '#b5673a',
      buik: '#b8653a',
      rug: '#6d4a35',
      dek: '#8d5635',
      zoom: '#c98a5a',
      broek: '#b0603a',
      streep: '#5a5049',
      lengte: '#4f2d1c',
      iris: '#efdc9a',
      staart: '#c56c36'
    }),
    j: wouw({
      kop: '#d2bc9a',
      nek: '#b99a74',
      keel: '#e2d0b2',
      borst: '#c39a6c',
      buik: '#cba77c',
      rug: '#6a4e39',
      dek: '#87603f',
      zoom: '#dcb98c',
      broek: '#c08f60',
      streep: '#8a6a4c',
      lengte: '#e8d3ae',
      iris: '#6a4a30',
      staart: '#b87345'
    })
  });
  /* ---------- velduil ---------- */
  const veld = o =>
    oor13({
      n: 104,
      br: 18,
      stap: 34,
      lang: 34,
      dik: 2,
      zij: 0,
      schouder: 1,
      oorrand: '#dfbf88',
      os: 0.4,
      pluim: [
        [268, 66, -1.7, 34],
        [304, 66, -1.44, 34]
      ],
      ...o,
      g: {
        kl: '#e2cda4',
        om: '#1f1713',
        omr: 26,
        omz: 20,
        rand: '#5a4531',
        rand2: '#f3e8d0',
        rk: 0.7,
        brauw: '#f6eedc',
        bn: 230,
        bb: 6,
        bl: 34,
        snor: '#f6eedc',
        iris: '#f3d53c',
        ...o.g
      }
    });
  Object.assign(SOORT.velduil.kleed, {
    m: veld({
      kruin: '#b0926a',
      nek: '#b3946a',
      borst: '#d9bd8f',
      buik: '#f0e2c6',
      rug: '#a3835a',
      zoom: '#dfc292',
      slag: '#5a4531',
      streep: '#4b3625'
    }),
    v: veld({
      kruin: '#a3825a',
      nek: '#a5835a',
      borst: '#cda672',
      buik: '#e6cb9e',
      rug: '#93714b',
      zoom: '#cfa873',
      slag: '#4f3b29',
      streep: '#3d2a1c',
      n: 130,
      g: { kl: '#d3b483' }
    })
  });
  void basis12;
  Object.assign(HULP6, { wouw31: wouw, snav31: snav });
}
