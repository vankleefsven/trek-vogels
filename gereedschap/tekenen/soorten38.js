// Achtendertigste groep, steltlopers op doortrek: zwarte ruiter, bosruiter, krombekstrandloper, kleine strandloper en strandplevier.
// Achtergrond: de ondiepe plas van groep negenentwintig, in het lage licht van een nazomeravond.
function nazomerplas(B, H2) {
  const k = plasdras(B, H2),
    c = k.getContext('2d'),
    s = B / 800;
  zaad = 3811;
  c.globalCompositeOperation = 'multiply';
  const g = c.createLinearGradient(0, 0, 0, H2);
  g.addColorStop(0, '#f3d9c0');
  g.addColorStop(0.46, '#ffe9bf');
  g.addColorStop(1, '#ead9bd');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.globalCompositeOperation = 'source-over';
  // baan van zonlicht op het water
  c.filter = `blur(${5 * s}px)`;
  for (let i = 0; i < 70; i++) {
    const t = R();
    c.fillStyle = `rgba(255,240,196,${rr(0.14, 0.44)})`;
    c.beginPath();
    c.ellipse((590 + rr(-1, 1) * (26 + t * 120)) * s, H2 * (0.48 + t * 0.42), rr(14, 52) * (0.5 + t) * s, (1 + t * 3.4) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { loper29, bek29, hoog29, poten29, POL29, stipjes29, RUGT29, snav32, strandl9, plev9, tureluur7 } = HULP6,
    TL = SOORT.tureluur,
    SL = SOORT.strandloper,
    BO = SOORT.bontbek;
  // stevige snavel van de strandloper korter of juist langer en gebogen
  const krom = (V, d) => {
    const q = ([x, y]) => {
      const t = Math.max(0, (206 - x) / 130);
      return [x, y + d * t * t];
    };
    return { boven: V.boven.map(q), beneden: V.beneden.map(q), mond: V.mond.map(q) };
  };
  Object.assign(SOORT, {
    zwarteruiter: { ...TL, ...bek29(1.2, -7, 0.84), decor: nazomerplas, zit: hoog29(668, 31), voet: poten29(4, 13), voor: POL29, kleed: {} },
    bosruiter: { ...TL, ...bek29(0.76, 0, 0.9), decor: nazomerplas, zit: hoog29(662, 33), voet: poten29(-2, 11.6), voor: POL29, kleed: {} },
    krombek: { ...SL, ...krom(snav32(SL, [206, 238], 1.12, 0.84, 0), 15), decor: nazomerplas, zit: hoog29(652, 35), voor: POL29, kleed: {} },
    kleinestrandloper: { ...SL, ...snav32(SL, [206, 238], 0.6, 0.76, 6), decor: nazomerplas, zit: hoog29(652, 37), voor: POL29, kleed: {} },
    strandplevier: { ...BO, ...snav32(BO, [172, 214], 1, 0.6), decor: nazomerplas, zit: hoog29(604, 39, 130), voor: POL29, kleed: {} }
  });
  /* ---------- zwarte ruiter ---------- */
  const rood = (V, kl) => c => {
    // rood op de onderste helft van de snavel, bij de kop
    c.save();
    pad(c, lijn(V.beneden, 1, 10));
    c.clip();
    const g = c.createLinearGradient(100, 0, 214, 0);
    g.addColorStop(0, css(hex(kl), 0));
    g.addColorStop(0.45, css(hex(kl), 1));
    g.addColorStop(1, css(hex(kl), 1));
    c.fillStyle = g;
    c.fillRect(20, 100, 220, 160);
    c.restore();
  };
  const ZR = SOORT.zwarteruiter;
  Object.assign(ZR.kleed, {
    m: (() => {
      const k = tureluur7({
          kruin: '#232124',
          nek: '#262427',
          wang: '#242225',
          hals: '#262427',
          borst: '#29272a',
          rug: '#2b292c',
          flank: '#2f2d30',
          buik: '#333033',
          dek: '#302d2f',
          slag: '#221f20',
          rand: '#8c8883',
          schub: '#2a282a',
          zoom: '#4a4748',
          zd: 0.1,
          streep: '#121113',
          sn: 300,
          sa: 0.4,
          brauw: 0.01,
          snavel: ['#2c2526', '#161213'],
          poot: '#7a2a25'
        }),
        over = k.over;
      k.oog = { ...k.oog, om: '#1a1819', ring: '#efeae0' };
      k.schild = rood(ZR, '#c23a2c');
      k.over = (c, e) => {
        over(c, e);
        stipjes29(c, 260, '#f3efe6', 3, RUGT29);
      };
      return k;
    })(),
    w: (() => {
      const k = loper29({
        kruin: '#8f8d8a',
        nek: '#a3a19d',
        wang: '#d5d2cb',
        hals: '#dedbd4',
        borst: '#e6e3dc',
        rug: '#93918d',
        flank: '#f5f3ec',
        buik: '#fbf9f4',
        dek: '#989692',
        slag: '#4f4d4b',
        rand: '#d9d7d0',
        schub: '#8f8d89',
        zoom: '#cbc9c3',
        zd: 0.18,
        tand: 0.3,
        tandkl: '#5e5b57',
        streep: '#7f7c77',
        sn: 240,
        sa: 0.3,
        wenk: '#fbf9f2',
        snavel: ['#33292a', '#1b1516'],
        poot: '#d9472e'
      });
      k.schild = rood(ZR, '#dc4a30');
      return k;
    })()
  });
  /* ---------- bosruiter ---------- */
  const WENKB = [
      [208, 146],
      [222, 131],
      [246, 124],
      [274, 130],
      [294, 146],
      [276, 142],
      [248, 136],
      [226, 144],
      [214, 153]
    ],
    bos = {
      kruin: '#574838',
      nek: '#8a7862',
      wang: '#b3a48f',
      hals: '#cbbfac',
      borst: '#d6ccbb',
      rug: '#5f4f3e',
      flank: '#f3efe5',
      buik: '#fbf9f2',
      dek: '#645443',
      slag: '#3a3029',
      rand: '#c9b897',
      schub: '#55463a',
      zoom: '#a8967a',
      zd: 0.18,
      tand: 0.5,
      tandkl: '#e6dbc2',
      streep: '#4e4032',
      sn: 760,
      sa: 0.56,
      wenk: '#f8f4e9',
      vlek: [[WENKB, '#f8f4e9', 2.4, 0.96]],
      snavel: ['#6b6a55', '#3a382f'],
      poot: '#b3aa62'
    };
  Object.assign(SOORT.bosruiter.kleed, {
    m: loper29(bos, c => stipjes29(c, 170, '#f3ecda', 3.6, RUGT29)),
    j: loper29(
      { ...bos, borst: '#cdbfa8', hals: '#c8b9a1', rug: '#6a5642', dek: '#6d5945', zoom: '#cbb082', sn: 420, sa: 0.42, poot: '#b9b07a' },
      c => stipjes29(c, 170, '#e2c390', 3.4, RUGT29)
    )
  });
  /* ---------- krombekstrandloper ---------- */
  const kan = o => {
    const k = strandl9(o);
    k.poot = o.poot;
    return k;
  };
  Object.assign(SOORT.krombek.kleed, {
    m: kan({
      kruin: '#7c4a30',
      nek: '#a4583a',
      wang: '#a94f30',
      hals: '#aa4e2f',
      borst: '#ad5232',
      rug: '#563a2c',
      flank: '#b05a3a',
      buik: '#c78d70',
      dek: '#877a6d',
      slag: '#48403a',
      rand: '#d3c6b2',
      schub: '#2c221d',
      zoom: '#d6c0a2',
      zd: 0.22,
      vuur: '#a9512f',
      vuurn: 0.4,
      streep: '#4e2517',
      sn: 160,
      sa: 0.34,
      brauw: '#c9805e',
      poot: '#2b2727'
    }),
    j: kan({
      kruin: '#7f6c56',
      nek: '#a8977f',
      wang: '#d8c8b0',
      hals: '#e3d3ba',
      borst: '#e9d8be',
      rug: '#7c6b58',
      flank: '#faf6ec',
      buik: '#fdfbf5',
      dek: '#8f7f6b',
      slag: '#4c433b',
      rand: '#e9dcc2',
      schub: '#7a6955',
      zoom: '#f0e4ca',
      zd: 0.24,
      streep: '#8c7860',
      sn: 220,
      sa: 0.3,
      brauw: '#fbf7ee',
      poot: '#2f2b2a'
    })
  });
  /* ---------- kleine strandloper ---------- */
  // twee witte banen over de rug, samen een V
  const VEE = (c, a) => {
    for (const P of [
      [
        [318, 262],
        [392, 274],
        [470, 300],
        [548, 340]
      ],
      [
        [336, 300],
        [404, 326],
        [474, 352],
        [540, 380]
      ]
    ])
      HULP6.veeg32(c, P, 3.4, 260, '#fbf6e8', a, 13, 1.1);
  };
  const ks = (o, a) => {
    const k = kan(o),
      over = k.over;
    k.over = (c, e) => {
      over(c, e);
      a && VEE(c, a);
    };
    return k;
  };
  Object.assign(SOORT.kleinestrandloper.kleed, {
    m: ks(
      {
        kruin: '#8a5534',
        nek: '#bd8a62',
        wang: '#cf9468',
        hals: '#e9d3b6',
        borst: '#e6c7a2',
        rug: '#5c412f',
        flank: '#fcfaf4',
        buik: '#fdfcf8',
        dek: '#7f6b57',
        slag: '#443a33',
        rand: '#d8b88d',
        schub: '#2d221c',
        zoom: '#cf8f58',
        zd: 0.26,
        vuur: '#c0703a',
        vuurn: 0.5,
        streep: '#5e3d28',
        sn: 420,
        sa: 0.5,
        brauw: '#f6e8d2',
        poot: '#1f1c1c'
      },
      0.44
    ),
    j: ks(
      {
        kruin: '#8f6242',
        nek: '#b5a186',
        wang: '#e2d3bb',
        hals: '#faf5ea',
        borst: '#f3e6d0',
        rug: '#5f4735',
        flank: '#fdfbf5',
        buik: '#fefdf9',
        dek: '#8a7762',
        slag: '#463c34',
        rand: '#ecd9b6',
        schub: '#3a2c23',
        zoom: '#ecd2a4',
        zd: 0.28,
        vuur: '#bf7a46',
        vuurn: 0.3,
        streep: '#7d6248',
        sn: 120,
        sa: 0.3,
        brauw: '#fdfaf2',
        poot: '#1f1c1c'
      },
      0.92
    )
  });
  /* ---------- strandplevier ---------- */
  const NEKR = [
    [212, 156],
    [232, 148],
    [262, 160],
    [282, 188],
    [290, 224],
    [276, 236],
    [258, 214],
    [236, 188],
    [218, 172]
  ];
  // alleen een vlek opzij van de borst, geen gesloten band
  const ZIJB = [
    [262, 278],
    [288, 264],
    [310, 262],
    [322, 280],
    [308, 304],
    [276, 316],
    [262, 302]
  ];
  const sp = o => {
    const k = plev9({ ...o, smal: 1, band: '#f7f3ea' });
    k.vlek = [...k.vlek, [NEKR, o.nekr, 5, 0.9], [ZIJB, o.band, 2.6, 1]];
    return k;
  };
  Object.assign(SOORT.strandplevier.kleed, {
    m: sp({
      rug: '#ab9880',
      slag: '#5a4e43',
      rand: '#cdbca3',
      masker: '#2a2423',
      kap: '#241f1f',
      band: '#221d1d',
      nekr: '#c58a5a',
      snavel: ['#2c2625', '#151212'],
      poot: '#4b4643'
    }),
    v: sp({
      rug: '#b09e87',
      slag: '#5e5348',
      rand: '#d3c4ad',
      masker: '#94806a',
      band: '#8d7860',
      nekr: '#b8a489',
      snavel: ['#352e2c', '#1b1716'],
      poot: '#5a5450'
    })
  });
  Object.assign(HULP6, { ks38: ks });
}
