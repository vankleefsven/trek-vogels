// Zevenenvijftigste groep, storm op open zee: noordse, vale en grauwe pijlstormvogel, stormvogeltje en vaal stormvogeltje.
// Achtergrond: zware zee onder een donkere lucht, met een streep licht aan de horizon.
function zwarezee(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = 0.5 * H2;
  zaad = 5711;
  let g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#7d8b95');
  g.addColorStop(0.6, '#a9b3b6');
  g.addColorStop(1, '#ddd6c2');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  // rollende wolken
  for (let i = 0; i < 34; i++) {
    const y = rr(-0.02, 0.4) * H2;
    c.filter = `blur(${rr(18, 34) * s}px)`;
    c.fillStyle = css(hex(['#5f6e79', '#6f7e88', '#c9cdca', '#8f9ca4'][(R() * 4) | 0]), rr(0.25, 0.5));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, y, rr(90, 220) * s, rr(16, 40) * s, rr(-0.1, 0.1), 0, 7);
    c.fill();
  }
  // regen in de verte
  c.filter = `blur(${12 * s}px)`;
  for (let i = 0; i < 9; i++) {
    c.strokeStyle = 'rgba(96,110,120,.28)';
    c.lineWidth = rr(12, 34) * s;
    const x = rr(480, 780) * s;
    c.beginPath();
    c.moveTo(x, 0.14 * H2);
    c.lineTo(x - 50 * s, h);
    c.stroke();
  }
  // de zee
  c.filter = 'none';
  g = c.createLinearGradient(0, h, 0, H2);
  g.addColorStop(0, '#8b9da3');
  g.addColorStop(0.25, '#5f7a84');
  g.addColorStop(1, '#2f4b58');
  c.fillStyle = g;
  c.fillRect(0, h, B, H2 - h);
  // golven met schuimkoppen
  for (let r = 0; r < 9; r++) {
    const y = h + (H2 - h) * (0.02 + (r / 9) ** 1.5 * 0.98),
      a = (3 + r * 3.4) * s;
    c.filter = `blur(${(2 + r * 0.7) * s}px)`;
    c.fillStyle = css(hex(r % 2 ? '#48646f' : '#6d8790'), 0.5);
    c.beginPath();
    c.moveTo(-20, y + a * 3);
    for (let x = -20; x <= B + 20; x += 12 * s) c.lineTo(x, y - a * Math.abs(Math.sin((x / s) * (0.011 - r * 0.0006) + r * 1.9)));
    c.lineTo(B + 20, y + a * 3);
    c.fill();
    c.filter = `blur(${(1.4 + r * 0.4) * s}px)`;
    for (let i = 0; i < 8; i++) {
      c.fillStyle = `rgba(240,245,244,${rr(0.25, 0.65)})`;
      c.beginPath();
      c.ellipse(rr(-10, 810) * s, y - a * rr(0.2, 0.9), rr(8, 20 + r * 5) * s, rr(1.4, 2.4 + r * 0.4) * s, rr(-0.12, 0.12), 0, 7);
      c.fill();
    }
  }
  c.filter = 'none';
  return k;
}
{
  const { lijf, golfjes, FLANK, zijde28, ZEE35, maat39, vorkje } = HULP6,
    SV = SOORT.stormvogel,
    ZEE = { ...ZEE35, decor: zwarezee },
    // kop lager op de hals dan bij een eend
    laag =
      d =>
      ([x, y]) => [x, y + d * klem((410 - y) / 120)],
    P0 = [178, 254];
  void vorkje;
  // f = lengte, g = hoogte van de snavel
  const vorm57 = (f, g, d, o = {}) => {
    const V = { ...SV, ...ZEE, ...maat39(SV, P0, f, g) },
      T = laag(d);
    return {
      ...V,
      romp: V.romp.map(T),
      boven: V.boven.map(T),
      beneden: V.beneden.map(T),
      mond: V.mond.map(T),
      oog: [V.oog[0], V.oog[1] + d, V.oog[2]],
      basis: [V.basis[0], V.basis[1] + d, V.basis[2] + d],
      vleugel: [
        [292, 414],
        [768, 446]
      ],
      wdik: 1.24,
      bekmaat: [f, g, d],
      kleed: {},
      ...o
    };
  };
  Object.assign(SOORT, {
    noordsepijlstormvogel: vorm57(1.06, 0.6, 50, { poot: '#c9a7a0' }),
    valepijlstormvogel: vorm57(1.06, 0.62, 48),
    grauwepijlstormvogel: vorm57(1.16, 0.66, 54),
    stormvogeltje: vorm57(0.6, 0.52, 62, { staart: { van: [640, 456], naar: [740, 452], dik: 1.2 } }),
    vaalstormvogeltje: vorm57(0.7, 0.56, 60, {
      staartf: (c, S, q) => {
        const o = { links: q('#3a3330'), rechts: q('#292423'), rand: q('#5a504a'), randdik: 0.12, schaduw: 0.3, punt: 0.8, spits: 0.9 };
        for (const [e, b] of [
          [[774, 418], -8],
          [[762, 436], -4],
          [[738, 452], 0],
          [[764, 474], 5],
          [[778, 492], 9]
        ])
          pen(c, [612, 452], e, b, 15, o);
      }
    })
  });
  // buisneus: een kokertje boven op de snavel, zo groot als de snavel zelf
  const buisje =
    ([f, g, d], kl, gat) =>
    c => {
      const [bx, by] = [178 - 27 * 0.88, 254 + (222 - 238) * 1.02];
      c.save();
      c.translate(P0[0], P0[1] + d);
      c.scale(f, g);
      c.translate(-P0[0], -P0[1]);
      c.shadowColor = 'rgba(20,24,28,.45)';
      c.shadowBlur = 4 * K;
      c.fillStyle = kl;
      c.beginPath();
      c.moveTo(bx + 14, by - 9);
      c.quadraticCurveTo(bx - 6, by - 8, bx - 16, by + 3);
      c.lineTo(bx - 15, by + 14);
      c.quadraticCurveTo(bx - 4, by + 9, bx + 14, by + 4);
      c.closePath();
      c.fill();
      c.shadowColor = 'transparent';
      c.fillStyle = gat;
      c.beginPath();
      c.ellipse(bx - 15.4, by + 8, 2.4, 5, 0.1, 0, 7);
      c.fill();
      c.strokeStyle = 'rgba(200,208,212,.45)';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(bx + 10, by - 6);
      c.quadraticCurveTo(bx - 4, by - 5, bx - 13, by + 3);
      c.stroke();
      c.restore();
    };
  // lichte voorkant: van de kin langs de hals tot aan het water
  const VOORKANT = [
      [172, 266],
      [204, 264],
      [236, 272],
      [252, 302],
      [246, 350],
      [240, 400],
      [262, 460],
      [262, 560],
      [150, 560],
      [160, 440],
      [186, 370],
      [190, 316],
      [176, 290]
    ],
    ONDERSTAART = [
      [600, 470],
      [650, 462],
      [706, 456],
      [690, 484],
      [640, 516],
      [600, 520]
    ];
  const pijl = (id, o) => ({
    dons: o.dons || 0.84,
    veld: lijf({ kop: o.kop, borst: o.borst, rug: o.rug, flank: o.flank, stuit: o.stuit || o.rug, hals: o.hals }),
    vlek: [
      ...(o.voor ? [[VOORKANT.map(laag(SOORT[id].bekmaat[2])), o.voor, o.zacht || 7, 0.96]] : []),
      ...(o.onderstaart ? [[ONDERSTAART, o.onderstaart, 8, 0.95]] : [])
    ],
    na: c => {
      golfjes(c, FLANK, o.golf, 320, 0.26);
      if (o.vuil)
        for (let i = 0; i < 700; i++)
          pluk(c, rr(200, 640), rr(410, 560), 0.2 + rr(-0.3, 0.3), rr(12, 22), hex(R() < 0.5 ? o.vuil : o.flank), 0.32, 0.9, 4, 0.18);
      o.stuitje && o.stuitje(c);
      if (o.wang)
        for (let i = 0; i < 240; i++) {
          const t = R();
          pluk(
            c,
            190 + t * 82,
            262 + SOORT[id].bekmaat[2] + t * 26 + rr(-9, 9),
            0.4 + rr(-0.2, 0.2),
            rr(8, 14),
            hex(R() < 0.5 ? o.wang : o.voor),
            0.5,
            0.8,
            3,
            0.18
          );
        }
    },
    over: c => zijde28(c, o.flank, o.golf, 0.18),
    schild: c => {
      buisje(SOORT[id].bekmaat, o.buis, '#121214')(c);
      o.top && o.top(c);
    },
    onder: o.onder || o.flank,
    snavel: o.snavel,
    ondersnavel: o.ondersnavel || o.snavel,
    punt: o.punt || o.snavel[1],
    borstel: o.kop,
    oog: { om: mixh(o.kop, '#0f0d0c', 0.4), iris: '#17110f', ring: o.ring || mixh(o.kop, '#a8a29a', 0.4), ringa: 0.6 },
    wingschaduw: 0.34,
    w: gewoon(o.dek, o.slag, o.rand, {
      ...(o.paneel
        ? {
            midden: { links: o.paneel, rechts: mixh(o.paneel, o.dek, 0.3), rand: o.paneelrand, randdik: 0.3 },
            groot: { links: o.paneel, rechts: mixh(o.paneel, o.dek, 0.4), rand: o.paneelrand, randdik: 0.34 }
          }
        : {}),
      hand: { links: o.slag, rechts: mixh(o.slag, '#0c0b0b', 0.3), rand: o.rand, randdik: 0.1 }
    }),
    staart: { kl: o.slag, rand: o.rand, buiten: o.slag }
  });
  const twee = (id, o, j) => Object.assign(SOORT[id].kleed, { m: pijl(id, o), j: pijl(id, { ...o, ...j }) });
  /* ---------- noordse pijlstormvogel: zwart en wit ---------- */
  twee(
    'noordsepijlstormvogel',
    {
      kop: '#2f2d2e',
      hals: '#353233',
      rug: '#2d2b2d',
      borst: '#f4f2ec',
      voor: '#f6f4ee',
      wang: '#54504f',
      flank: '#f3f1ea',
      golf: '#cfccc4',
      onderstaart: '#f6f4ee',
      dek: '#343133',
      slag: '#1f1d1f',
      rand: '#4a4648',
      snavel: ['#6b6e74', '#2c2d31'],
      buis: '#4b4d53'
    },
    { rand: '#5e5957', dek: '#3b3737', kop: '#383535', dons: 0.94 }
  );
  /* ---------- vale pijlstormvogel: vaalbruin met een vuile buik ---------- */
  twee(
    'valepijlstormvogel',
    {
      kop: '#6a5c50',
      hals: '#73655a',
      rug: '#65584d',
      borst: '#b5a693',
      voor: '#b9ab99',
      wang: '#8a7b6c',
      zacht: 14,
      flank: '#c5b8a6',
      golf: '#8f8171',
      vuil: '#8b7c6c',
      onderstaart: '#81725f',
      dek: '#6b5d51',
      slag: '#3f3631',
      rand: '#8b7b6b',
      snavel: ['#77716c', '#37322f'],
      buis: '#55504b'
    },
    { dek: '#75675a', rand: '#a39280', dons: 0.94 }
  );
  /* ---------- grauwe pijlstormvogel: helemaal donker ---------- */
  twee(
    'grauwepijlstormvogel',
    {
      kop: '#463c36',
      hals: '#4b413a',
      rug: '#423833',
      borst: '#4e443d',
      flank: '#554a42',
      golf: '#3b322d',
      dek: '#4a3f38',
      slag: '#29221f',
      rand: '#6b5d52',
      snavel: ['#5a585a', '#232224'],
      buis: '#3d3b3d'
    },
    { dek: '#544840', rand: '#85756a', dons: 0.94 }
  );
  /* ---------- stormvogeltjes ---------- */
  // de witte stuit loopt door tot op de flank
  const stuitje =
    (kl, streep, f = 1) =>
    c => {
      // een witte band van de rug tot laag op de flank, half onder de vleugel
      for (let i = 0; i < 1700; i++) {
        const t = R(),
          u = R() * 2 - 1,
          br = (40 - t * 16) * f;
        pluk(c, 634 - t * 14 + u * br, 424 + t * 88 + u * u * 8, 0.3 + rr(-0.2, 0.2), rr(12, 22), hex(kl), 0.85, 1, 4, 0.16);
      }
      if (streep)
        for (let i = 0; i < 130; i++) {
          const t = R();
          pluk(c, 624 + t * 6 + rr(-3, 3), 440 + t * 56, 1.4 + rr(-0.12, 0.12), rr(10, 18), hex(streep), 0.6, 0.9, 3, 0.16);
        }
    };
  twee(
    'stormvogeltje',
    {
      kop: '#2f2a29',
      hals: '#2f2a29',
      rug: '#2a2625',
      borst: '#332d2b',
      flank: '#352f2d',
      golf: '#231f1e',
      dek: '#332d2b',
      slag: '#1b1817',
      rand: '#4c4440',
      snavel: ['#3c393a', '#171617'],
      buis: '#2a2829',
      stuitje: stuitje('#f6f3ec', null)
    },
    { dek: '#3d3633', rand: '#8a7f77', dons: 0.92 }
  );
  twee(
    'vaalstormvogeltje',
    {
      kop: '#4b4240',
      hals: '#4d4442',
      rug: '#443c3a',
      borst: '#514744',
      flank: '#554b47',
      golf: '#3a3230',
      dek: '#4b423f',
      slag: '#282220',
      rand: '#6a5e58',
      paneel: '#8f7f72',
      paneelrand: '#b8a797',
      snavel: ['#434042', '#1a1819'],
      buis: '#312e30',
      stuitje: stuitje('#efebe3', '#6a5f59', 0.9)
    },
    { paneel: '#a08f80', paneelrand: '#cbbaa8', dek: '#534945', dons: 0.92 }
  );
}
