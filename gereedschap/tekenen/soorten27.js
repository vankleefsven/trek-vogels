// Zevenentwintigste groep, van riet tot strand: spotvogel, bosrietzanger, boomvalk, grote zilverreiger en dwergstern.
// Achtergrond: een warme zomeravond boven een ruig weiland, met wilgen in de verte.
function zomeravond(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 1213;
  const h = 0.62 * H2,
    g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#cbd9d6');
  g.addColorStop(0.5, '#ecdfc0');
  g.addColorStop(1, '#f5cf9a');
  c.fillStyle = g;
  c.fillRect(0, 0, B, h + 2);
  const zon = c.createRadialGradient(B * 0.74, h * 0.78, 0, B * 0.74, h * 0.78, B * 0.55);
  zon.addColorStop(0, 'rgba(255,244,210,1)');
  zon.addColorStop(0.12, 'rgba(255,236,188,.9)');
  zon.addColorStop(1, 'rgba(255,226,170,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h + 2);
  c.filter = `blur(${16 * s}px)`;
  for (let i = 0; i < 20; i++) {
    c.fillStyle = `rgba(255,246,226,${rr(0.2, 0.5)})`;
    c.beginPath();
    c.ellipse(rr(-60, 860) * s, rr(0.06, 0.4) * H2, rr(70, 180) * s, rr(5, 15) * s, 0, 0, 7);
    c.fill();
  }
  // bosrand en knotwilgen in de nevel
  c.filter = `blur(${9 * s}px)`;
  for (let i = 0; i < 90; i++) {
    const x = rr(-40, 840);
    c.fillStyle = css(hex(['#b3ae7e', '#a3a474', '#c4b684'][(R() * 3) | 0]), rr(0.3, 0.6));
    c.beginPath();
    c.ellipse(x * s, h - rr(0, 24) * s, rr(20, 50) * s, rr(8, 24) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = `blur(${5 * s}px)`;
  for (const [x, m] of [
    [60, 1.15],
    [170, 0.8],
    [640, 0.85],
    [742, 1.2]
  ]) {
    c.fillStyle = 'rgba(122,110,78,.7)';
    c.fillRect((x - 6 * m) * s, h - 62 * m * s, 12 * m * s, 64 * m * s);
    for (let i = 0; i < 26; i++) {
      c.fillStyle = css(hex(['#8f9a5e', '#a3a768', '#7d8a54'][(R() * 3) | 0]), rr(0.35, 0.7));
      c.beginPath();
      c.ellipse((x + rr(-34, 34) * m) * s, h - rr(56, 122) * m * s, rr(10, 24) * m * s, rr(10, 22) * m * s, 0, 0, 7);
      c.fill();
    }
  }
  // hoog gras en bloeiende ruigte
  c.filter = 'none';
  const w = c.createLinearGradient(0, h, 0, H2);
  w.addColorStop(0, '#cdbf80');
  w.addColorStop(0.35, '#a9ae68');
  w.addColorStop(1, '#7f9153');
  c.fillStyle = w;
  c.fillRect(0, h, B, H2);
  for (let r = 0; r < 6; r++) {
    const d = r / 5;
    c.filter = `blur(${(3 + d * 7) * s}px)`;
    for (let i = 0; i < 150; i++) {
      const x = rr(-20, 820),
        y = h + (d * 250 + rr(-10, 40)) * s,
        l = rr(16, 40) * (0.6 + d) * s;
      c.strokeStyle = css(hex(['#c5bd77', '#94a35c', '#dccb8b', '#738a4c'][(R() * 4) | 0]), rr(0.25, 0.6));
      c.lineWidth = rr(2, 5) * (0.6 + d) * s;
      c.beginPath();
      c.moveTo(x * s, y);
      c.quadraticCurveTo((x + rr(-4, 4)) * s, y - l / 2, (x + rr(-10, 10)) * s, y - l);
      c.stroke();
    }
    for (let i = 0; i < 34; i++) {
      c.fillStyle = css(hex(['#fbf0d2', '#efe0c4', '#c98fa6', '#f3e39a'][(R() * 4) | 0]), rr(0.3, 0.75));
      c.beginPath();
      c.ellipse(rr(-20, 820) * s, h + (d * 250 + rr(-30, 24)) * s, rr(4, 9) * (0.5 + d) * s, rr(3, 7) * (0.5 + d) * s, 0, 0, 7);
      c.fill();
    }
  }
  c.filter = 'none';
  return k;
}
{
  const { rietz15, rietlijn, slecht12, reiger6, stern, VI9, KAPV9, braam18 } = HULP6,
    KK = SOORT.karekiet,
    SV = SOORT.slechtvalk,
    BR = SOORT.blauwereiger,
    VD = SOORT.visdief,
    schuif = (L, f) => L.map(([x, y]) => f(x, y));
  /* ---------- aankleding ---------- */
  // een blad met gezaagde rand, van p naar q
  const netelblad = (c, x, y, h, l, kl) => {
    c.save();
    c.translate(x, y);
    c.rotate(h);
    c.shadowColor = 'rgba(40,50,20,.3)';
    c.shadowBlur = 5 * K;
    c.shadowOffsetY = 3 * K;
    const n = 9,
      br = t => Math.sin(Math.PI * Math.min(1, t * 1.06) ** 0.62) * l * 0.25;
    c.beginPath();
    c.moveTo(0, 0);
    for (const kant of [1, -1]) {
      const reeks = [...Array(n)].map((_, i) => (i + 0.5) / n);
      if (kant < 0) reeks.reverse();
      for (const t of reeks) {
        const a = [t * l, br(t) * kant],
          p = [(t + 0.05) * l, br(t) * kant * 1.16];
        if (kant > 0) (c.lineTo(...a), c.lineTo(...p));
        else (c.lineTo(...p), c.lineTo(...a));
      }
      if (kant > 0) c.lineTo(l, 0);
    }
    c.closePath();
    const g = c.createLinearGradient(0, -l * 0.25, 0, l * 0.25);
    g.addColorStop(0, css(mix(hex(kl), [240, 244, 190], 0.28)));
    g.addColorStop(0.5, kl);
    g.addColorStop(1, css(hex(kl).map(v => v * 0.72)));
    c.fillStyle = g;
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(236,242,196,.6)';
    c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(l * 0.94, 0);
    for (let i = 1; i < 6; i++)
      for (const kant of [1, -1]) {
        c.moveTo((i / 7) * l, 0);
        c.lineTo((i / 7 + 0.12) * l, br(i / 7 + 0.1) * kant * 0.86);
      }
    c.stroke();
    c.restore();
  };
  const netel = (c, x, y0, top, m, buig) => {
    const P = [
      [x, y0],
      [x + buig * 0.3, (y0 + top) / 2],
      [x + buig, top]
    ];
    buis(c, P, 7 * m, 4 * m, hex('#7d9150'));
    const u = lijn(P, 0, 30),
      stap = Math.max(3, Math.round((74 * m) / (Math.abs(y0 - top) / u.length)));
    for (let i = 2, r = 0; i < u.length - 1; i += stap, r++) {
      const t = i / u.length,
        l = (92 - t * 46) * m;
      // bloeitrosjes hangen in de oksels
      for (const kant of [-1, 1])
        for (let j = 0; j < 26; j++) {
          const v = R();
          c.fillStyle = css(hex(['#b9bf84', '#9fae68', '#cfcf9c'][(R() * 3) | 0]), rr(0.6, 0.95));
          c.beginPath();
          c.arc(u[i][0] + kant * (6 + v * 26 * m) + rr(-2, 2), u[i][1] + v * v * 26 * m + rr(-3, 3), rr(1.4, 2.8) * m, 0, 7);
          c.fill();
        }
      const kl = ['#5f8a42', '#6b9549', '#557c3b'][r % 3];
      if (r % 2) netelblad(c, u[i][0], u[i][1], 0.36, l * 0.62, kl);
      netelblad(c, u[i][0], u[i][1], Math.PI - 0.32, l, kl);
      netelblad(c, u[i][0], u[i][1], 0.3, l, kl);
    }
    const e = u.at(-1);
    for (const h of [-2.5, -0.6, -1.5]) netelblad(c, e[0], e[1] + 4, h, 34 * m, '#7ba354');
  };
  // moerasspirea: rode stengel met roomwitte pluimen
  const spirea = (c, x, y0, top, m, buig) => {
    buis(
      c,
      [
        [x, y0],
        [x + buig * 0.4, (y0 + top) / 2],
        [x + buig, top]
      ],
      6 * m,
      3 * m,
      hex('#9a6b52')
    );
    for (const [dx, dy] of [
      [0, 0],
      [-26, 22],
      [24, 26],
      [-10, 44],
      [38, 54]
    ]) {
      buis(
        c,
        [
          [x + buig * 0.9, top + 70 * m],
          [x + buig + dx * m * 0.6, top + (dy + 22) * m],
          [x + buig + dx * m, top + dy * m]
        ],
        2.4,
        1.4,
        hex('#8f8a56')
      );
      for (let i = 0; i < 130; i++) {
        const px = x + buig + (dx + (R() + R() - 1) * 27) * m,
          py = top + (dy + (R() + R() - 1) * 23) * m,
          r = rr(1.6, 3.7) * m;
        c.fillStyle = css(hex(['#fbf4dc', '#f3e8c6', '#e9dcb4', '#fffaf0'][(R() * 4) | 0]), 0.95);
        c.beginPath();
        c.arc(px, py, r, 0, 7);
        c.fill();
      }
    }
  };
  const RUIGTE = c => {
    zaad = 77;
    spirea(c, 700, 800, 250, 1.1, 22);
    netel(c, 772, 800, 390, 1.05, -10);
    spirea(c, 40, 800, 330, 0.95, -8);
    netel(c, 104, 800, 470, 0.86, 10);
    // een omgebogen, dorre stengel om op te zitten
    tak(
      c,
      [
        [-20, 652],
        [150, 620],
        [320, 606],
        [540, 604],
        [820, 580]
      ],
      18,
      13,
      hex('#a98d5c'),
      { knoop: [0.3, 0.62, 0.86] }
    );
    netelblad(c, 580, 604, 0.9, 70, '#6b9549');
    netelblad(c, 176, 618, 2.2, 62, '#5f8a42');
  };
  const DODETAK = c => {
    zaad = 31;
    const hout = hex('#8b7c6b');
    tak(
      c,
      [
        [600, 668],
        [690, 600],
        [736, 500],
        [790, 420]
      ],
      15,
      6,
      hout
    );
    tak(
      c,
      [
        [190, 676],
        [120, 610],
        [66, 590]
      ],
      12,
      4,
      hout
    );
    tak(
      c,
      [
        [-20, 700],
        [170, 676],
        [390, 662],
        [600, 668],
        [820, 710]
      ],
      34,
      27,
      hout,
      { knoop: [0.24, 0.56, 0.8] }
    );
    // korstmos
    for (let i = 0; i < 260; i++) {
      const x = rr(0, 800),
        y = 662 + ((x - 390) / 400) ** 2 * 38 + rr(-10, 14);
      c.fillStyle = css(hex(['#c9cf9a', '#a9b57a', '#e3dfb4'][(R() * 3) | 0]), rr(0.35, 0.8));
      c.beginPath();
      c.ellipse(x, y, rr(2, 6), rr(1.2, 3.2), rr(-0.4, 0.4), 0, 7);
      c.fill();
    }
  };
  const SCHELPEN = c => {
    zaad = 19;
    const Y = x => 508 + ((x - 420) / 400) ** 2 * 92 + Math.sin(x * 0.02) * 4;
    c.save();
    c.beginPath();
    c.moveTo(-20, 800);
    for (let x = -20; x <= 820; x += 10) c.lineTo(x, Y(x));
    c.lineTo(820, 800);
    c.closePath();
    const g = c.createLinearGradient(0, 500, 0, 760);
    g.addColorStop(0, '#eedfbd');
    g.addColorStop(0.4, '#dcc79c');
    g.addColorStop(1, '#bda478');
    c.fillStyle = g;
    c.fill();
    c.clip();
    for (let i = 0; i < 9000; i++) {
      const x = rr(-10, 810),
        y = rr(500, 780);
      c.fillStyle = css(hex(['#a88f63', '#fbf1d8', '#8f7a55', '#cfb98c'][(R() * 4) | 0]), rr(0.12, 0.5));
      c.fillRect(x, y, rr(1, 2.6), rr(1, 2));
    }
    // schelpen, groter naar voren
    for (let i = 0; i < 150; i++) {
      const d = R() ** 0.8,
        x = rr(-10, 810),
        y = Y(x) + 12 + d * 240,
        r = (5 + d * 15) * rr(0.6, 1.15),
        h = rr(-2.6, -0.5),
        kl = hex(['#f4ead8', '#e3cdb0', '#d8b69c', '#b9b3a8', '#f9f3e6', '#c79f86'][(R() * 6) | 0]);
      if (y < 545 && x > 300 && x < 500) continue;
      c.save();
      c.translate(x, y);
      c.rotate(h);
      c.shadowColor = 'rgba(90,66,34,.5)';
      c.shadowBlur = 4 * K;
      c.shadowOffsetY = 2 * K;
      c.beginPath();
      c.moveTo(-r * 0.85, 0);
      c.bezierCurveTo(-r * 0.6, -r * 0.95, r * 0.95, -r * 0.95, r, 0);
      c.bezierCurveTo(r * 0.95, r * 0.95, -r * 0.6, r * 0.95, -r * 0.85, 0);
      const q = c.createRadialGradient(-r * 0.7, 0, 0, -r * 0.7, 0, r * 1.8);
      q.addColorStop(0, css(kl.map(v => v * 0.78)));
      q.addColorStop(0.7, css(kl));
      q.addColorStop(1, css(mix(kl, [255, 252, 244], 0.4)));
      c.fillStyle = q;
      c.fill();
      c.shadowColor = 'transparent';
      c.strokeStyle = css(
        kl.map(v => v * 0.66),
        0.55
      );
      c.lineWidth = Math.max(0.7, r * 0.06);
      for (let j = -3; j <= 3; j++) {
        c.beginPath();
        c.moveTo(-r * 0.8, 0);
        c.quadraticCurveTo(0, j * r * 0.24, r * 0.92, j * r * 0.2);
        c.stroke();
      }
      c.restore();
    }
    c.restore();
    // helm aan de rand
    for (let i = 0; i < 46; i++) {
      const x = 730 + rr(-30, 60),
        y = Y(x) + rr(0, 30),
        l = rr(90, 210),
        b = rr(-70, 50);
      buis(
        c,
        [
          [x, y],
          [x + b * 0.3, y - l * 0.6],
          [x + b, y - l]
        ],
        rr(2.4, 4.4),
        0.7,
        hex(['#a5ad72', '#8b995c', '#c2bd84'][(R() * 3) | 0])
      );
    }
  };
  /* ---------- vormen ---------- */
  // spotvogel: hoekig voorhoofd en een hoge, puntige kruin
  const piek = ([x, y]) => {
    if (y > 150 || x > 300) return [x, y];
    const t = Math.exp(-(((x - 232) / 38) ** 2));
    return [x + t * 4, y - t * 17];
  };
  const wit = '#f7f6f1';
  // lange, dunne hals met een knik: alles boven de borst gaat omhoog en wordt smaller
  const nekmid = y => 222 - Math.sin(Math.max(0, Math.min(1, (y - 90) / 190)) * Math.PI) * 6,
    rek = ([x, y]) => {
      if (y > 262 || x > 262) return [x, y];
      const t = (262 - y) / 175,
        dun = y > 140 ? 0.74 + 0.26 * Math.max(0, (y - 225) / 37) : 0.86;
      return [nekmid(y) + (x - nekmid(y)) * dun + Math.sin(Math.min(1, t) * Math.PI) * 13, y - Math.min(1, t) * 50];
    },
    kopw = ([x, y]) => {
      const [a, b] = rek([184, 120]);
      return [a + (x - 184) * 0.86, b + (y - 120) * 0.8];
    };
  Object.assign(SOORT, {
    spotvogel: {
      ...KK,
      decor: zomeravond,
      romp: KK.romp.map(piek),
      staart: { van: [456, 464], naar: [640, 640], dik: 1.02 },
      vleugel: SOORT.fitis.vleugel,
      poot: '#7f8a96',
      zit: braam18,
      kleed: {}
    },
    bosrietzanger: { ...KK, decor: zomeravond, poot: '#c49a7c', zit: RUIGTE, kleed: {} },
    boomvalk: {
      ...SV,
      decor: zomeravond,
      romp: SV.romp.map(([x, y]) => [y > 200 ? 330 + (x - 330) * (0.93 + 0.07 * Math.max(0, 1 - (y - 200) / 60)) : x, y]),
      vleugel: [
        [322, 200],
        [636, 668]
      ],
      wdik: 1.16,
      staart: { van: [500, 484], naar: [626, 694], dik: 1 },
      zit: DODETAK,
      kleed: {}
    },
    grotezilverreiger: {
      ...BR,
      romp: BR.romp.map(rek),
      oog: [...kopw([184, 120]), 7.4],
      boven: BR.boven.map(kopw),
      beneden: BR.beneden.map(kopw),
      mond: BR.mond.map(kopw),
      basis: (() => {
        const a = kopw([158, 112]),
          b = kopw([158, 152]);
        return [a[0], a[1], b[1]];
      })(),
      poot: '#2c2826',
      kleed: {}
    },
    dwergstern: {
      ...VD,
      // kortere snavel en een ronder lijf
      boven: schuif(VD.boven, (x, y) => (x < 200 ? [200 - (200 - x) * 0.84, y + (200 - x) * -0.02] : [x, y])),
      beneden: schuif(VD.beneden, (x, y) => (x < 200 ? [200 - (200 - x) * 0.84, y + (200 - x) * -0.02] : [x, y])),
      mond: schuif(VD.mond, (x, y) => (x < 200 ? [200 - (200 - x) * 0.84, y + (200 - x) * -0.02] : [x, y])),
      vleugel: [
        [318, 300],
        [700, 438]
      ],
      zit: SCHELPEN,
      voor: undefined,
      kleed: {}
    }
  });
  /* ---------- spotvogel ---------- */
  const spot = o => {
    const k = rietz15(o.rug, o.stuit, o.borst, o.borst, o.buik, o);
    k.veld = deelveld({ kruin: o.rug, nek: o.rug, rug: o.rug, stuit: o.stuit, keel: o.borst, borst: o.borst, flank: o.flank, buik: o.buik });
    k.vlek = [
      // bleke teugel en wang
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
    k.na = undefined;
    k.onder = o.buik;
    k.snavel = ['#8b7a5e', '#4f4436'];
    k.ondersnavel = ['#eaa878', '#d08a5c'];
    k.borstel = o.teugel;
    k.oog = { om: mixh(o.rug, '#2a2a18', 0.3), iris: '#3d2c1e', ring: '#f2e9b4', ringa: 0.9 };
    k.w = gewoon(o.rug, '#54513c', mixh(o.rug, o.paneel, 0.42), {
      arm: { links: o.rug, rechts: '#5a573f', rand: o.paneel, randdik: 0.42 },
      tert: { links: mixh(o.rug, '#4b4836', 0.4), rechts: '#4f4b38', rand: o.paneel, randr: o.paneel, randdik: 0.3 }
    });
    k.staart = { kl: mixh(o.rug, '#54503c', 0.4), rand: mixh(o.rug, o.paneel, 0.3) };
    return k;
  };
  Object.assign(SOORT.spotvogel.kleed, {
    m: spot({ rug: '#87865c', stuit: '#93915f', borst: '#f0e287', flank: '#ebdc83', buik: '#f3e9a4', teugel: '#e4d98a', paneel: '#eee7b6' }),
    j: spot({
      dons: 1.08,
      rug: '#91896a',
      stuit: '#9b916c',
      borst: '#f1e8b0',
      flank: '#eadfa8',
      buik: '#f5efcd',
      teugel: '#e5dbab',
      paneel: '#ead9ac',
      mondhoek: '#f0cf5a'
    })
  });
  /* ---------- bosrietzanger ---------- */
  Object.assign(SOORT.bosrietzanger.kleed, {
    m: (() => {
      const k = rietz15('#8a7d5c', '#94855f', '#eee6cb', '#e6dbb9', '#f5f0e0', { iris: '#4a3a24' });
      k.w = gewoon('#8a7d5c', '#50483a', '#c3b791', { hand: { links: '#50483a', rechts: '#423b30', rand: '#e6dcc0', randdik: 0.26 } });
      k.ondersnavel = ['#e2b48a', '#bd9168'];
      return k;
    })(),
    j: (() => {
      const k = rietz15('#968057', '#a88b57', '#f0e2be', '#ead6a8', '#f6ecd4', { dons: 1.08, mondhoek: '#efcb72', iris: '#352a1e' });
      k.w = gewoon('#968057', '#54493a', '#cfb98a', { hand: { links: '#54493a', rechts: '#463d31', rand: '#ecdcb6', randdik: 0.28 } });
      k.ondersnavel = ['#e6bb90', '#c4976c'];
      return k;
    })()
  });
  /* ---------- boomvalk ---------- */
  // smalle baardstreep, en het wit van de keel loopt ver om de wang heen
  const KAPB = [
    [222, 122],
    [226, 94],
    [250, 72],
    [280, 64],
    [312, 78],
    [334, 108],
    [346, 150],
    [336, 180],
    [322, 164],
    [306, 144],
    [286, 136],
    [274, 140],
    [266, 160],
    [257, 190],
    [248, 184],
    [247, 156],
    [238, 134]
  ];
  const boom = o => {
    const k = slecht12(o);
    k.vlek[0] = [KAPB, o.kap, 3.4, 0.98];
    k.na = (c, e) => {
      // lange, spitse druppels in rijen over borst en buik
      HULP6.vlekjes12(
        c,
        [
          [226, 214],
          [270, 206],
          [304, 236],
          [322, 300],
          [352, 380],
          [396, 450],
          [430, 478],
          [380, 480],
          [306, 470],
          [250, 440],
          [230, 380],
          [221, 292]
        ],
        { n: 118, br: 15, stap: 27, lang: 34, dik: 2.7, kl: o.lengte, a: 0.8, richting: e.richting, M: e.M }
      );
    };
    const over = k.over;
    if (!o.gestreept)
      k.over = (c, e) => {
        over(c, e);
        // de rode broek is effen: nog een laag kleine veertjes over de streepjes
        HULP6.broek12(
          c,
          [
            [270, 440],
            [330, 452],
            [430, 480],
            [470, 512],
            [446, 556],
            [424, 588],
            [398, 566],
            [376, 598],
            [336, 594],
            [308, 552]
          ],
          o.broek,
          3400,
          e
        );
      };
    return k;
  };
  Object.assign(SOORT.boomvalk.kleed, {
    m: boom({
      kruin: '#3a3d45',
      nek: '#4d535d',
      wang: '#f4efe3',
      keel: '#f8f4ea',
      borst: '#f2e8d4',
      buik: '#efe2cb',
      buik2: '#d99a72',
      kap: '#33353d',
      rug: '#59626e',
      zoom: '#77818d',
      slag: '#30343d',
      stuit: '#66707d',
      staart: '#66707c',
      broek: '#b4532e',
      lengte: '#38302c',
      huid: '#e8c43c',
      oogom: '#e8c43c',
      poot: '#e5b838'
    }),
    j: boom({
      gestreept: 1,
      kruin: '#54473c',
      nek: '#5a4d41',
      wang: '#f0e2c4',
      keel: '#f5ead0',
      borst: '#eedcb6',
      buik: '#eeddb8',
      buik2: '#ead2a2',
      kap: '#463a31',
      rug: '#544a43',
      zoom: '#c9ab80',
      zd: 0.22,
      slag: '#342d2a',
      staart: '#5d5148',
      broek: '#e8cd9c',
      lengte: '#46362b',
      huid: '#a9b8b6',
      oogom: '#b3c0bb',
      poot: '#d6bd6a'
    })
  });
  /* ---------- grote zilverreiger ---------- */
  const zilver = o => {
    const k = reiger6({
      kruin: wit,
      kop: wit,
      hals: '#f1efe8',
      rug: '#f3f2ec',
      buik: '#eae8e1',
      streep: '#dcd9cf',
      sa: 0.35,
      pluim: '#fbfaf6',
      kuif: [],
      snavel: o.snavel,
      punt: o.punt,
      om: o.om,
      ring: o.ring,
      slag: '#dfe0dc',
      vr: '#ffffff',
      duim: '#f2f1eb',
      poot: o.poot
    });
    k.dons = 1.02;
    k.borstel = o.ring;
    k.w = gewoon('#f1f0ea', '#dcddd8', '#ffffff', {
      groot: { links: '#f5f4ef', rechts: '#e4e4de', rand: '#ffffff', randdik: 0.2 },
      hand: { links: '#e9e9e3', rechts: '#d3d5d0', rand: '#ffffff', randdik: 0.18 },
      duim: { links: '#f2f1eb', rand: '#ffffff' }
    });
    k.staart = { kl: '#e8e8e2', rand: '#ffffff' };
    k.na = undefined;
    const over = k.over;
    k.over = (c, e) => {
      over(c, e);
      if (!o.sier) return;
      // dunne, rafelige sierveren die over de rug en de staart hangen
      for (let i = 0; i < 26; i++) {
        const t = i / 25,
          a = [352 + t * 150, 300 + t * 70],
          b = [590 + rr(-20, 84), 500 + t * 34 + rr(-16, 46)],
          m = [(a[0] + b[0]) / 2 + 20, (a[1] + b[1]) / 2 - 34 + t * 26],
          u = lijn([a, m, b], 0, 34);
        u.forEach((p, j) => {
          const q = u[Math.min(u.length - 1, j + 1)],
            r = u[Math.max(0, j - 1)],
            h = Math.atan2(q[1] - r[1], q[0] - r[0]);
          for (const z of [-1, 1, 0])
            pluk(
              c,
              p[0],
              p[1],
              h + z * rr(0.2, 0.5),
              z ? rr(9, 20) : 15,
              hex(R() < 0.7 ? '#ffffff' : '#dfe1dc'),
              z ? 0.7 : 0.95,
              z ? 0.6 : 1.1,
              3,
              0.1
            );
        });
      }
    };
    // groengele huid tussen oog en snavel
    k.schild = c => {
      const [x, y] = kopw([168, 122]);
      for (let i = 0; i < 260; i++) {
        const t = R();
        c.fillStyle = css(hex(o.huid), rr(0.2, 0.5));
        c.beginPath();
        c.ellipse(x - 5 + t * 17, y + (R() + R() - 1) * (8 - t * 5) - 1, rr(1, 2.4), rr(0.8, 1.8), 0, 0, 7);
        c.fill();
      }
    };
    return k;
  };
  // m: het gewone kleed met een gele snavel; w: het broedkleed
  Object.assign(SOORT.grotezilverreiger.kleed, {
    w: zilver({
      sier: 1,
      snavel: ['#33302e', '#1b1918'],
      punt: '#171514',
      om: '#7d9a58',
      ring: '#a9c27a',
      huid: '#93b45e',
      poot: '#3a302b'
    }),
    m: zilver({ snavel: ['#f0bd45', '#d3932a'], punt: '#c98a2a', om: '#c9b250', ring: '#dccb7a', huid: '#d9c558', poot: '#2b2725' })
  });
  /* ---------- dwergstern ---------- */
  const VOORHOOFD = [
      [186, 230],
      [182, 200],
      [198, 176],
      [222, 164],
      [240, 176],
      [247, 197],
      [234, 205],
      [214, 211],
      [200, 221]
    ],
    TEUGEL = [
      [186, 219],
      [210, 210],
      [230, 207],
      [238, 222],
      [222, 231],
      [188, 233]
    ];
  // een zwart puntje aan de snavel, op de maat van deze kortere snavel
  const puntje = (kl, tot) => c => {
    const V = SOORT.dwergstern;
    for (const P of [V.boven, V.beneden]) {
      c.save();
      pad(c, lijn(P, 1, 10));
      c.clip();
      const g = c.createLinearGradient(96, 0, tot, 0);
      g.addColorStop(0, css(hex(kl), 1));
      g.addColorStop(0.6, css(hex(kl), 0.96));
      g.addColorStop(1, css(hex(kl), 0));
      c.fillStyle = g;
      c.fillRect(80, 190, tot - 80, 110);
      c.restore();
    }
  };
  Object.assign(SOORT.dwergstern.kleed, {
    m: (() => {
      const k = stern({
        kap: '#17171a',
        rug: '#b7bdc1',
        rand: '#dde1e1',
        borst: '#f6f3ec',
        snavel: ['#f1c23e', '#d69a26'],
        poot: '#eba83a',
        stl: 0.5
      });
      k.vlek = [
        [KAPV9, '#17171a', 2.4],
        [VOORHOOFD, '#f9f6ee', 2, 1],
        [TEUGEL, '#19191c', 2, 1]
      ];
      k.punt = k.onderpunt = '#1f1a1b';
      k.schild = puntje('#1d1819', 126);
      k.borstel = '#f4f0e6';
      return k;
    })(),
    j: (() => {
      const k = stern({
        winter: 1,
        kap: '#4a423c',
        rug: '#b5b2aa',
        rand: '#e2d6bd',
        borst: '#f7f3e9',
        boeg: '#6f6860',
        schub: 1,
        snavel: ['#6b5a46', '#3a302a'],
        poot: '#c99a55',
        stl: 0.36
      });
      k.schild = puntje('#241d1b', 150);
      return k;
    })()
  });
  Object.assign(HULP6, { zilver27: zilver });
}
