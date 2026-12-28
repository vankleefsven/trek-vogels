// Negenentwintigste groep, op doorreis: witgat, oeverloper, groenpootruiter, kleine plevier en regenwulp.
// Achtergrond: een ondiepe plas in een drassig weiland, onder een lucht met stapelwolken.
function plasdras(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.46;
  zaad = 2907;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#bcd3dc'],
    [0.6, '#dfe6dc'],
    [1, '#f3ead2']
  ]);
  // stapelwolken: bollen met een vlakke onderkant
  const wolk = (x, y, r, sp, a) => {
    for (let i = 0; i < 26; i++) {
      const t = rr(-1, 1),
        b = r * rr(0.24, 0.5) * (1.1 - Math.abs(t) * 0.7);
      c.fillStyle = css(hex(R() < 0.7 ? '#fffdf4' : '#e6e4da'), a * rr(0.4, 0.8));
      c.beginPath();
      c.ellipse((x + t * r) * s, y + sp * (-R() * r * 0.42 * (1 - Math.abs(t) * 0.6) + 0) * s, b * s, b * 0.72 * s, 0, 0, 7);
      c.fill();
    }
  };
  c.filter = `blur(${11 * s}px)`;
  const W = [
    [150, 0.42, 130],
    [470, 0.3, 90],
    [690, 0.55, 160]
  ];
  for (const [x, y, r] of W) wolk(x, h * y, r, 1, 0.8);
  c.filter = `blur(${6 * s}px)`;
  for (let i = 0; i < 70; i++) {
    c.fillStyle = css(hex(['#a9b98a', '#94a97c', '#bfc79b'][(R() * 3) | 0]), rr(0.3, 0.6));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, h - rr(-2, 16) * s, rr(20, 60) * s, rr(5, 16) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#d8e2d8'],
    [0.4, '#b9d0d0'],
    [1, '#92b3b4']
  ]);
  c.save();
  c.beginPath();
  c.rect(0, h, B, H2);
  c.clip();
  c.filter = `blur(${16 * s}px)`;
  for (const [x, y, r] of W) wolk(x, h + (h - h * y) * 0.7, r, -1, 0.5);
  // eilandjes van gras en slik
  c.filter = `blur(${5 * s}px)`;
  for (let i = 0; i < 24; i++) {
    const t = R() ** 1.2,
      y = h + (6 + t * 300) * s,
      x = rr(-60, 860),
      r = (40 + t * 130) * rr(0.6, 1.2);
    c.fillStyle = css(hex(['#a8a978', '#8fa468', '#b9a983'][(R() * 3) | 0]), rr(0.4, 0.75));
    c.beginPath();
    c.ellipse(x * s, y, r * s, (3 + t * 12) * s, 0, 0, 7);
    c.fill();
    for (let j = 0; j < 16; j++) {
      c.strokeStyle = css(hex(R() < 0.5 ? '#8ea35c' : '#b8bd7c'), 0.6);
      c.lineWidth = rr(1.6, 3) * (0.6 + t) * s;
      const a = x + rr(-0.8, 0.8) * r;
      c.beginPath();
      c.moveTo(a * s, y);
      c.lineTo((a + rr(-6, 6)) * s, y - rr(10, 26) * (0.5 + t) * s);
      c.stroke();
    }
  }
  c.filter = `blur(${2.2 * s}px)`;
  for (let i = 0; i < 110; i++) {
    const t = R() ** 1.3;
    c.fillStyle = R() < 0.65 ? `rgba(250,252,244,${rr(0.14, 0.44)})` : `rgba(74,112,116,${rr(0.06, 0.18)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + (8 + t * 400) * s, (20 + t * 100) * rr(0.5, 1.2) * s, (0.8 + t * 3) * s, 0, 0, 7);
    c.fill();
  }
  c.restore();
  c.filter = 'none';
  return k;
}
{
  const { tureluur7, wulp7, wulpm7, TU7, plev9 } = HULP6,
    TL = SOORT.tureluur,
    BO = SOORT.bontbek,
    WP = SOORT.wulp;
  // modderige oever met keitjes, y = hoogte van de bovenkant bij x
  const OEVER =
    (Y, z, stenen = 90) =>
    c => {
      zaad = z;
      c.save();
      c.beginPath();
      c.moveTo(-20, 800);
      for (let x = -20; x <= 820; x += 10) c.lineTo(x, Y(x));
      c.lineTo(820, 800);
      c.closePath();
      const g = c.createLinearGradient(0, Y(420), 0, 770);
      g.addColorStop(0, '#cdb993');
      g.addColorStop(0.35, '#ab9470');
      g.addColorStop(1, '#816d52');
      c.fillStyle = g;
      c.fill();
      c.clip();
      for (let i = 0; i < 5200; i++) {
        c.fillStyle = css(hex(['#6f5c44', '#e6d6b2', '#8d7857', '#b7a27b'][(R() * 4) | 0]), rr(0.1, 0.42));
        c.fillRect(rr(-10, 810), rr(Y(420) - 10, 780), rr(1, 3.4), rr(0.8, 1.8));
      }
      // natte plekken met lucht erin
      for (let i = 0; i < 9; i++) {
        const x = rr(0, 800),
          y = Y(x) + rr(50, 190);
        c.fillStyle = `rgba(206,222,218,${rr(0.24, 0.5)})`;
        c.beginPath();
        c.ellipse(x, y, rr(40, 110), rr(4, 11), rr(-0.05, 0.05), 0, 7);
        c.fill();
      }
      const L = [];
      for (let i = 0; i < stenen; i++) {
        const x = rr(-10, 810),
          d = R(),
          y = Y(x) + 8 + d * 230;
        L.push([x, y, (5 + d * 17) * rr(0.55, 1.2)]);
      }
      L.sort((a, b) => a[1] - b[1]);
      for (const [x, y, r] of L) {
        const kl = hex(['#a7a294', '#8d8a80', '#c6b99f', '#9a8772', '#d5cdba', '#7f8486'][(R() * 6) | 0]);
        c.save();
        c.translate(x, y);
        c.rotate(rr(-0.3, 0.3));
        c.shadowColor = 'rgba(52,38,20,.5)';
        c.shadowBlur = 5 * K;
        c.shadowOffsetY = 3 * K;
        const q = c.createRadialGradient(-r * 0.3, -r * 0.3, 0, 0, 0, r * 1.1);
        q.addColorStop(0, css(mix(kl, [255, 252, 240], 0.45)));
        q.addColorStop(0.6, css(kl));
        q.addColorStop(1, css(kl.map(v => v * 0.7)));
        c.fillStyle = q;
        c.beginPath();
        c.ellipse(0, 0, r, r * rr(0.52, 0.72), 0, 0, 7);
        c.fill();
        c.restore();
      }
      c.restore();
      c.strokeStyle = 'rgba(244,236,214,.5)';
      c.lineWidth = 2;
      c.beginPath();
      for (let x = -20; x <= 820; x += 10) c.lineTo(x, Y(x));
      c.stroke();
    };
  const hoog = (y, z, n) => OEVER(x => y + ((x - 430) / 400) ** 2 * 44 + Math.sin(x * 0.021) * 4, z, n);
  // pollen gras aan de randen
  const POL = c => {
    zaad = 12;
    for (const [x0, y0, n] of [
      [40, 770, 34],
      [752, 770, 40]
    ])
      for (let i = 0; i < n; i++) {
        const x = x0 + rr(-60, 60),
          l = rr(70, 170),
          b = rr(-50, 50);
        buis(
          c,
          [
            [x, y0],
            [x + b * 0.3, y0 - l * 0.6],
            [x + b, y0 - l]
          ],
          rr(3, 5.4),
          0.7,
          hex(['#8fa65a', '#75904a', '#a9b56c'][(R() * 3) | 0])
        );
      }
  };
  const poten = (dy, w) => (c, kl) => {
    for (const [P, o] of [
      [
        [
          [476, 430],
          [494, 536 + dy * 0.5],
          [476, 668 + dy]
        ],
        { ver: 1 }
      ],
      [
        [
          [420, 430],
          [434, 540 + dy * 0.5],
          [410, 674 + dy]
        ],
        {}
      ]
    ])
      stelt(c, P, kl, w, o);
  };
  // snavel van de tureluur korter, dunner of licht opgewipt
  const bek = (f, wip = 0, dun = 1) => {
    const g = ([x, y]) => {
      const t = Math.max(0, (214 - x) / 160),
        m = 160 + t * 54;
      return [214 - (214 - x) * f, 160 + (m + (y - m) * dun - 160) * f - wip * t * t];
    };
    return { boven: TL.boven.map(g), beneden: TL.beneden.map(g), mond: TL.mond.map(g) };
  };
  Object.assign(SOORT, {
    witgat: { ...TL, ...bek(0.78, 0, 0.92), decor: plasdras, zit: hoog(630, 3), voet: poten(-34, 12.6), voor: POL, poot: undefined, kleed: {} },
    oeverloper: {
      ...TL,
      ...bek(0.62, 0, 0.9),
      decor: plasdras,
      romp: TL.romp.map(([x, y]) => [x > 640 ? x + 10 : x, y]),
      staart: { van: [600, 356], naar: [762, 436], dik: 1.5 },
      vleugel: [
        [346, 254],
        [672, 384]
      ],
      zit: hoog(572, 8),
      voet: poten(-92, 12),
      voor: POL,
      kleed: {}
    },
    groenpootruiter: { ...TL, ...bek(1.04, 26, 1.06), decor: plasdras, zit: hoog(668, 5), voet: poten(4, 14), voor: POL, kleed: {} },
    kleineplevier: { ...BO, decor: plasdras, zit: hoog(604, 14, 130), voor: POL, kleed: {} },
    regenwulp: {
      ...WP,
      ...snavelmaat(WP, [282, 104], 0.74, 0.96),
      decor: plasdras,
      zit: hoog(676, 21),
      voet: (c, kl) => {
        stelt(
          c,
          [
            [500, 448],
            [514, 556],
            [494, 684]
          ],
          kl,
          14,
          { ver: 1 }
        );
        stelt(
          c,
          [
            [444, 444],
            [454, 560],
            [426, 692]
          ],
          kl,
          14.6
        );
      },
      voor: POL,
      kleed: {}
    }
  });
  const VOORT = [
      [206, 160],
      [222, 128],
      [262, 112],
      [300, 140],
      [318, 196],
      [330, 250],
      [330, 330],
      [300, 360],
      [262, 320],
      [246, 262],
      [246, 214],
      [226, 186]
    ],
    // witte stipjes op rug en vleugel, zoals peperkorrels
    stipjes = (c, n, kl, r, P) => {
      const inn = stuk(P);
      for (let i = 0, t = 0; i < n && t < n * 14; t++) {
        const x = rr(300, 700),
          y = rr(200, 420);
        if (!inn(x, y)) continue;
        i++;
        c.fillStyle = css(hex(kl), rr(0.7, 0.98));
        c.beginPath();
        c.ellipse(x, y, r * rr(0.7, 1.2), r * rr(0.6, 1), 0.5, 0, 7);
        c.fill();
      }
    },
    RUGT = [
      [324, 206],
      [420, 226],
      [500, 256],
      [600, 316],
      [680, 370],
      [650, 386],
      [540, 370],
      [430, 340],
      [360, 296],
      [326, 250]
    ],
    WENKT = [
      [212, 142],
      [226, 130],
      [242, 128],
      [248, 136],
      [232, 140],
      [218, 150]
    ],
    // witte buik, scherp afgesneden van de borst
    BUIK = [
      [256, 330],
      [300, 356],
      [350, 350],
      [430, 372],
      [540, 392],
      [640, 388],
      [690, 396],
      [610, 414],
      [540, 436],
      [470, 450],
      [396, 446],
      [330, 418],
      [280, 374]
    ];
  void VOORT;
  const loper = (o, extra) => {
    const k = tureluur7(o),
      over = k.over;
    k.punt = k.onderpunt = o.punt || '#2a2523';
    k.vlek = [[BUIK, '#fbf9f2', 5, 0.98], ...(o.wenk ? [[WENKT, o.wenk, 2.4, 0.95]] : []), ...(o.vlek || [])];
    k.over = (c, e) => {
      over(c, e);
      extra && extra(c, e);
    };
    return k;
  };
  /* ---------- witgat ---------- */
  const wg = {
    kruin: '#4b4137',
    nek: '#574b3f',
    wang: '#7d7062',
    hals: '#a89a88',
    borst: '#b8ab99',
    rug: '#3f372f',
    flank: '#f6f3ea',
    buik: '#fbf9f2',
    dek: '#443b33',
    slag: '#2b2521',
    rand: '#5b5046',
    schub: '#41382f',
    zoom: '#574c41',
    zd: 0.1,
    streep: '#40362d',
    sn: 760,
    sa: 0.62,
    wenk: '#f6f1e4',
    snavel: ['#6a6a58', '#3a3830'],
    poot: '#7d8a66'
  };
  Object.assign(SOORT.witgat.kleed, {
    m: loper(wg, c => stipjes(c, 210, '#f0e9da', 1.9, RUGT)),
    j: loper(
      {
        ...wg,
        kruin: '#5a4c3e',
        wang: '#8d7d6a',
        borst: '#c0b09a',
        rug: '#4c4136',
        dek: '#50453a',
        schub: '#4d4236',
        zoom: '#6a5b4a',
        sn: 460,
        sa: 0.44,
        poot: '#8a9270'
      },
      c => stipjes(c, 170, '#d9b98a', 2.2, RUGT)
    )
  });
  /* ---------- oeverloper ---------- */
  const ov = {
    kruin: '#7d6c54',
    nek: '#85745c',
    wang: '#a59680',
    hals: '#b9ab94',
    borst: '#bfb19a',
    rug: '#7f6e56',
    flank: '#fbf9f2',
    buik: '#fdfbf5',
    dek: '#826f56',
    slag: '#53473a',
    rand: '#a08c70',
    schub: '#7d6b52',
    zoom: '#94805f',
    zd: 0.12,
    tand: 0.35,
    tandkl: '#4a3d2e',
    streep: '#6b5a45',
    sn: 520,
    sa: 0.42,
    wenk: '#f3ebda',
    snavel: ['#8a7d66', '#5b5042'],
    punt: '#3a322a',
    poot: '#a3a070',
    vlek: []
  };
  // het witte haakje tussen borst en vleugel
  const HAAK = c =>
    veren(
      c,
      [
        [322, 360],
        [334, 300],
        [336, 256],
        [346, 232],
        [358, 246],
        [354, 300],
        [366, 346],
        [386, 372],
        [350, 380]
      ],
      '#fdfbf5',
      [0.1, 0.99],
      { lang: 18, aantal: 900, a: 0.92 }
    );
  Object.assign(SOORT.oeverloper.kleed, {
    m: loper(ov, HAAK),
    j: loper(
      {
        ...ov,
        rug: '#87755b',
        dek: '#8a775c',
        schub: '#7d6a50',
        zoom: '#dcc497',
        zd: 0.22,
        tand: 0.7,
        tandkl: '#4a3c2c',
        sn: 300,
        sa: 0.3,
        poot: '#aaa57a'
      },
      HAAK
    )
  });
  /* ---------- groenpootruiter ---------- */
  const gp = {
    kruin: '#a7a39a',
    nek: '#aeaaa1',
    wang: '#d6d3ca',
    hals: '#e2dfd6',
    borst: '#eceae3',
    rug: '#8b8a84',
    flank: '#f9f8f3',
    buik: '#fdfcf8',
    dek: '#8d8c87',
    slag: '#4b4a48',
    rand: '#c1bfb8',
    schub: '#7f7e79',
    zoom: '#c9c7c0',
    zd: 0.16,
    tand: 0.5,
    tandkl: '#2f2d2b',
    streep: '#45423e',
    sn: 900,
    sa: 0.62,
    snavel: ['#8a948e', '#4a504c'],
    poot: '#8fa07a'
  };
  Object.assign(SOORT.groenpootruiter.kleed, {
    m: loper(gp),
    w: loper({
      ...gp,
      kruin: '#b7b4ac',
      hals: '#efede6',
      borst: '#f8f7f2',
      rug: '#9d9c97',
      dek: '#a09f9a',
      schub: '#979691',
      zoom: '#d5d3cd',
      tand: 0,
      sn: 240,
      sa: 0.34
    })
  });
  /* ---------- kleine plevier ---------- */
  const kp = o => {
    const k = plev9(o);
    k.oog = { iris: '#23150f', om: o.ring, ring: o.ring, ringa: 1, ringw: 4.4 };
    return k;
  };
  Object.assign(SOORT.kleineplevier.kleed, {
    m: kp({
      rug: '#a28b6e',
      slag: '#574a3d',
      rand: '#bfa988',
      masker: '#1a1819',
      kap: '#1c1a1b',
      band: '#19171a',
      smal: 1,
      ring: '#f2c62e',
      snavel: ['#3a322e', '#1f1b1a'],
      poot: '#c9a088'
    }),
    j: kp({
      rug: '#9b8262',
      slag: '#574a3c',
      rand: '#dcc396',
      zoom: '#dec79a',
      zd: 0.2,
      masker: '#83694d',
      band: '#8f7452',
      smal: 1,
      gat: 1,
      bz: 5,
      ring: '#dcbf62',
      snavel: ['#4a3f38', '#2a2421'],
      poot: '#c4a184'
    })
  });
  /* ---------- regenwulp ---------- */
  const rw = o => {
    const k = wulp7({
      ...wulpm7,
      kruin: '#5b4836',
      nek: '#917a5c',
      rug: '#7a644a',
      dek: '#806a4f',
      schub: '#43342a',
      zoom: '#b0966e',
      zd: 0.24,
      ...o
    });
    const over = k.over;
    k.over = (c, e) => {
      over(c, e);
      // donkere kruin met een lichte middenstreep, lichte wenkbrauw en een streep door het oog
      const streep = (P, w, n, kl, a, l = 9) => rietlijnen(c, P, w, n, kl, a, l);
      streep(
        [
          [290, 92],
          [308, 74],
          [336, 66],
          [360, 82],
          [368, 108]
        ],
        7,
        620,
        '#43342a',
        0.85
      );
      streep(
        [
          [292, 86],
          [310, 67],
          [336, 60],
          [358, 72]
        ],
        1.8,
        130,
        '#cbb28a',
        0.85
      );
      streep(
        [
          [288, 100],
          [306, 88],
          [330, 86],
          [354, 98]
        ],
        3.2,
        300,
        '#efe3c9',
        0.92
      );
      streep(
        [
          [284, 108],
          [300, 105],
          [306, 105]
        ],
        2.4,
        110,
        '#4b3a2c',
        0.8,
        7
      );
      streep(
        [
          [324, 105],
          [344, 110],
          [358, 118]
        ],
        2.6,
        120,
        '#5d4937',
        0.7,
        8
      );
    };
    k.snavel = ['#4a3f39', '#2a2321'];
    k.poot = '#8b949a';
    return k;
  };
  const rietlijnen = (c, P, w, n, kl, a, l) => {
    const u = lijn(P, 0, 30);
    for (let i = 0; i < n; i++) {
      const j = (R() * (u.length - 2)) | 0;
      pluk(
        c,
        u[j][0] + rr(-1, 1),
        u[j][1] + rr(-w, w),
        Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]),
        rr(0.7, 1.2) * l,
        hex(kl),
        a,
        0.7,
        3,
        0.2
      );
    }
  };
  void TU7;
  Object.assign(SOORT.regenwulp.kleed, {
    m: rw({}),
    j: rw({ schub: '#4b3a2c', zoom: '#d9bb86', zd: 0.3, wang: '#d9c19a', hals: '#d9c097', borst: '#dcc59b', sn: 760 })
  });
  Object.assign(HULP6, { loper29: loper, bek29: bek, hoog29: hoog, poten29: poten, POL29: POL, stipjes29: stipjes, RUGT29: RUGT });
}
