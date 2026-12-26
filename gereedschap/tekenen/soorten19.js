// Negentiende groep, wintergasten: kramsvogel, koperwiek, grote lijster, pestvogel en keep.
// Achtergrond: besneeuwd veld met kale bomen in laag winterlicht, ver uit focus.
function winter(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 131;
  const g = c.createLinearGradient(0, 0, 0, H2);
  [
    [0, '#b9cbd8'],
    [0.34, '#dfe3e2'],
    [0.56, '#f3e6d6'],
    [0.66, '#eceae6'],
    [1, '#d3dce2']
  ].forEach(([p, q]) => g.addColorStop(p, q));
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  const zon = c.createRadialGradient(B * 0.74, H2 * 0.42, 0, B * 0.74, H2 * 0.42, B * 0.62);
  zon.addColorStop(0, 'rgba(255,238,212,.95)');
  zon.addColorStop(0.4, 'rgba(255,232,204,.4)');
  zon.addColorStop(1, 'rgba(255,232,204,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, H2);
  // bosrand in de verte
  c.filter = `blur(${13 * s}px)`;
  for (let i = 0; i < 130; i++) {
    const x = rr(-40, 840);
    c.fillStyle = css(hex(['#9fa9ae', '#b3b3ae', '#a59f98'][(R() * 3) | 0]), rr(0.16, 0.36));
    c.beginPath();
    c.ellipse(x * s, (rr(400, 486) + Math.sin(x * 0.013) * 24) * s, rr(16, 38) * s, rr(20, 44) * s, 0, 0, 7);
    c.fill();
  }
  // kale stammen
  c.filter = `blur(${8 * s}px)`;
  for (const [x, w, y] of [
    [60, 15, 520],
    [128, 9, 500],
    [610, 10, 498],
    [706, 17, 526],
    [768, 9, 506]
  ]) {
    c.strokeStyle = css(hex('#8f8a86'), 0.42);
    c.lineCap = 'round';
    const takje = (a, b, h, l, d) => {
      const e = a + Math.cos(h) * l,
        f = b + Math.sin(h) * l;
      c.lineWidth = d * s;
      c.beginPath();
      c.moveTo(a * s, b * s);
      c.lineTo(e * s, f * s);
      c.stroke();
      if (d > 2.4) for (const q of [-1, 1]) takje(e, f, h + q * rr(0.2, 0.55), l * rr(0.62, 0.8), d * 0.62);
    };
    takje(x, y, -1.57, 170, w);
  }
  // sneeuwveld met zachte golven
  c.filter = `blur(${12 * s}px)`;
  for (const [y, kl, a] of [
    [500, '#f6f2ec', 0.95],
    [560, '#e3e8ec', 0.9],
    [630, '#f1f2f1', 0.8],
    [700, '#d6dfe6', 0.8]
  ]) {
    c.fillStyle = css(hex(kl), a);
    c.beginPath();
    c.moveTo(-60, H2 + 60);
    for (let x = -60; x <= 860; x += 40) c.lineTo(x * s, (y + Math.sin(x * 0.009 + y) * 16) * s);
    c.lineTo(B + 60, H2 + 60);
    c.fill();
  }
  // vallende sneeuw
  c.filter = `blur(${2.4 * s}px)`;
  for (let i = 0; i < 90; i++) {
    c.fillStyle = `rgba(255,255,255,${rr(0.3, 0.85)})`;
    c.beginPath();
    c.arc(rr(0, 800) * s, rr(0, 760) * s, rr(1.6, 5) * s, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const ZL = SOORT.zanglijster,
    VK = SOORT.vink,
    HOUT = '#76675b';
  /* ---------- takken met sneeuw en bessen ---------- */
  const sneeuw = (c, P, dik, stukken) => {
    const u = lijn(P, 0, 60);
    for (const [a, b] of stukken) {
      const n0 = Math.round(a * (u.length - 1)),
        n1 = Math.round(b * (u.length - 1)),
        boven = [],
        onder = [];
      for (let i = n0; i <= n1; i++) {
        const t = (i - n0) / (n1 - n0),
          h = Math.sin(Math.min(1, t * 5) * 1.57) * Math.sin(Math.min(1, (1 - t) * 5) * 1.57),
          w = 1 + 0.22 * Math.sin(i * 0.31) + 0.14 * Math.sin(i * 0.83);
        boven.push([u[i][0], u[i][1] - dik * 0.42 - dik * 0.62 * h * w]);
        onder.push([u[i][0], u[i][1] - dik * 0.2 + dik * 0.16 * h * Math.sin(i * 0.47)]);
      }
      c.save();
      c.shadowColor = 'rgba(50,60,80,.4)';
      c.shadowBlur = 4 * K;
      c.shadowOffsetY = 2 * K;
      const g = c.createLinearGradient(0, boven[0][1] - dik, 0, boven[0][1] + dik);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.6, '#f3f6f9');
      g.addColorStop(1, '#c9d6e2');
      c.fillStyle = g;
      pad(c, [...boven, ...onder.reverse()]);
      c.fill();
      c.restore();
    }
  };
  const bes = (c, x, y, r, kl, o = {}) => {
    const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r),
      k = hex(kl);
    g.addColorStop(0, css(mix(k, [255, 236, 214], 0.5)));
    g.addColorStop(0.45, css(k));
    g.addColorStop(1, css(k.map(v => v * (o.licht ? 0.8 : 0.58))));
    c.save();
    c.shadowColor = 'rgba(40,16,14,.4)';
    c.shadowBlur = 3 * K;
    c.shadowOffsetY = 1.6 * K;
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
    c.restore();
    c.fillStyle = `rgba(255,255,255,${o.licht ? 0.9 : 0.62})`;
    c.beginPath();
    c.ellipse(x - r * 0.34, y - r * 0.4, r * 0.2, r * 0.14, -0.6, 0, 7);
    c.fill();
    if (!o.licht) {
      c.fillStyle = 'rgba(46,20,14,.8)';
      c.beginPath();
      c.arc(x + r * 0.24, y + r * 0.62, r * 0.17, 0, 7);
      c.fill();
    }
  };
  // tros aan een kort steeltje
  const tros = (c, x, y, n, r, kl, wit) => {
    const P = [];
    for (let i = 0; i < 400 && P.length < n; i++) {
      const h = rr(0, 6.28),
        q = Math.sqrt(R()) * r * 2.6,
        p = [x + Math.cos(h) * q * 1.1, y + r * 2 + Math.sin(h) * q * 0.86];
      if (P.every(z => Math.hypot(z[0] - p[0], z[1] - p[1]) > r * 1.35)) P.push(p);
    }
    c.strokeStyle = css(hex('#7a5646'), 0.9);
    c.lineWidth = 1.6;
    for (const p of P) {
      c.beginPath();
      c.moveTo(x, y - r * 1.6);
      c.quadraticCurveTo((x + p[0]) / 2, y - r * 0.4, p[0], p[1]);
      c.stroke();
    }
    for (const p of P.sort((a, b) => a[1] - b[1])) bes(c, p[0], p[1], r * rr(0.9, 1.08), kl);
    if (wit) {
      c.fillStyle = 'rgba(255,255,255,.96)';
      c.shadowColor = 'rgba(50,60,80,.35)';
      c.shadowBlur = 3 * K;
      c.beginPath();
      c.ellipse(x, y + r * 0.1, r * 2.3, r * 0.82, 0, Math.PI, 0);
      c.quadraticCurveTo(x + r * 1.2, y + r * 0.7, x, y + r * 0.4);
      c.quadraticCurveTo(x - r * 1.2, y + r * 0.8, x - r * 2.3, y + r * 0.1);
      c.fill();
      c.shadowColor = 'transparent';
    }
  };
  const LIJN = [
      [-20, 646],
      [150, 616],
      [330, 606],
      [540, 602],
      [820, 556]
    ],
    zijtak = (c, P, w, sn = [[0.3, 0.9]]) => {
      tak(c, P, w, w * 0.45, hex(HOUT));
      if (sn) sneeuw(c, P, w * 1.1, sn);
    };
  const hoofdtak = c => {
    tak(c, LIJN, 30, 20, hex(HOUT), { knoop: [0.22, 0.68], mos: ['#a9ad8c', '#c3c5a2'], grens: 1.1 });
    sneeuw(c, LIJN, 27, [
      [0, 0.17],
      [0.44, 0.62],
      [0.76, 1]
    ]);
  };
  const besZit = (kl, n, r, blad) => c => {
    zijtak(
      c,
      [
        [650, 588],
        [704, 500],
        [728, 390],
        [776, 300]
      ],
      11,
      [[0.68, 0.96]]
    );
    zijtak(
      c,
      [
        [96, 622],
        [52, 540],
        [40, 430]
      ],
      9,
      null
    );
    for (const [x, y, w] of [
      [742, 356, 1],
      [708, 482, 0],
      [38, 436, 1]
    ])
      tros(c, x, y, n, r, kl, w);
    if (blad)
      for (const [p, h, l, k] of [
        [[724, 414], 0.5, 46, '#b0703a'],
        [[56, 520], 2.6, 42, '#a8643a']
      ])
        loof(c, p, h, l, l * 0.42, hex(k));
    hoofdtak(c);
    zijtak(
      c,
      [
        [620, 598],
        [700, 640],
        [764, 640]
      ],
      8,
      null
    );
    tros(c, 762, 642, n - 3, r, kl, 0);
  };
  // maretak: gaffeltakjes met leerachtige bladeren en witte bessen
  const maretak = c => {
    zijtak(
      c,
      [
        [660, 584],
        [718, 470],
        [736, 330]
      ],
      15,
      [[0.3, 0.6]]
    );
    const gaffel = (x, y, h, l, d) => {
      const e = [x + Math.cos(h) * l, y + Math.sin(h) * l];
      buis(c, [[x, y], [(x + e[0]) / 2 + 1, (y + e[1]) / 2], e], 2.4 + d * 0.9, 2 + d * 0.8, hex('#98a24e'));
      if (d) for (const q of [-1, 1]) gaffel(e[0], e[1], h + q * rr(0.42, 0.7), l * rr(0.76, 0.92), d - 1);
      else {
        for (const q of [-1, 1]) loof(c, e, h + q * 0.5, rr(34, 42), rr(11, 13), hex(['#8a9a45', '#9aa850', '#7d8f40'][(R() * 3) | 0]));
        for (let i = 0; i < 2; i++) bes(c, e[0] + rr(-6, 6), e[1] + rr(-5, 5), rr(6, 7.4), '#f0eedb', { licht: 1 });
      }
    };
    for (const h of [-2.6, -1.9, -1.2, -0.5, 0.3]) gaffel(730, 356, h, 34, 2);
    hoofdtak(c);
    zijtak(
      c,
      [
        [110, 620],
        [60, 560],
        [30, 470]
      ],
      9,
      [[0.5, 0.9]]
    );
  };
  // beuk: bruin blad dat blijft hangen, en een open napje met nootjes
  const beuk = c => {
    zijtak(
      c,
      [
        [650, 586],
        [710, 490],
        [752, 370]
      ],
      10,
      [[0.2, 0.42]]
    );
    zijtak(
      c,
      [
        [100, 620],
        [58, 540],
        [44, 440]
      ],
      8,
      null
    );
    for (const [p, h, l, k] of [
      [[752, 372], -1.1, 60, '#b9793f'],
      [[738, 410], 0.3, 56, '#a96a38'],
      [[722, 452], -2.5, 54, '#c08a4e'],
      [[700, 506], 0.7, 54, '#b47442'],
      [[44, 442], -1.9, 56, '#b9793f'],
      [[50, 490], -0.5, 50, '#a96a38'],
      [[64, 548], 2.7, 50, '#c08a4e']
    ])
      loof(c, p, h, l, l * 0.52, hex(k));
    hoofdtak(c);
    zijtak(
      c,
      [
        [566, 606],
        [640, 664],
        [700, 672]
      ],
      7,
      null
    );
    c.save();
    c.translate(712, 682);
    for (const h of [-0.9, 0, 0.9]) {
      c.save();
      c.rotate(h);
      const g = c.createLinearGradient(-10, 0, 10, 0);
      g.addColorStop(0, '#a77a4e');
      g.addColorStop(1, '#6f4c30');
      c.fillStyle = g;
      c.shadowColor = 'rgba(40,20,10,.5)';
      c.shadowBlur = 4 * K;
      c.beginPath();
      c.moveTo(0, -4);
      c.quadraticCurveTo(-15, 14, -5, 36);
      c.quadraticCurveTo(0, 42, 5, 36);
      c.quadraticCurveTo(15, 14, 0, -4);
      c.fill();
      c.shadowColor = 'transparent';
      for (let i = 0; i < 26; i++) pluk(c, rr(-8, 8), rr(6, 32), rr(0.6, 2.5), rr(5, 9), hex('#c79c6c'), 0.8, 0.6, 2, 0.4);
      c.restore();
    }
    c.fillStyle = '#7b3f22';
    for (const x of [-9, 9]) {
      c.beginPath();
      c.moveTo(x, 4);
      c.lineTo(x - 7, 24);
      c.lineTo(x + 7, 24);
      c.fill();
    }
    c.restore();
  };
  /* ---------- lijsters ---------- */
  const streepje = (c, P, w, n, kl, a = 0.85, l = 11) => {
    const u = lijn(P, 0, 30);
    for (let i = 0; i < n; i++) {
      const j = (R() * (u.length - 2)) | 0,
        q = rr(0.92, 1.06);
      pluk(
        c,
        u[j][0] + rr(-1, 1),
        u[j][1] + rr(-w, w),
        Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]),
        rr(0.7, 1.2) * l,
        hex(kl).map(v => Math.min(252, v * q)),
        a,
        0.7,
        3,
        0.2
      );
    }
  };
  const jong19 = o => (c, e) => stippen(c, e, { vak: [210, 80, 490, 430], n: 80, los: 19, maat: 10, kl: o, waar: e.buiten });
  const lijst19 = o => ({
    dons: o.dons || 0.98,
    veld: deelveld({
      kruin: o.kop,
      nek: o.nek || o.kop,
      rug: o.rug,
      stuit: o.stuit || o.rug,
      keel: o.keel,
      borst: o.borst,
      flank: o.flank || o.borst,
      buik: o.buik
    }),
    vlek: o.vlek || [],
    na: o.na,
    over: o.over,
    onder: o.onder || o.buik,
    snavel: o.snavel,
    ondersnavel: o.ondersnavel || o.snavel,
    punt: o.punt,
    onderpunt: o.onderpunt || '#3f342b',
    borstel: o.borstel || o.kop,
    mondhoek: o.mondhoek,
    oog: { om: mixh(o.kop, '#2a2018', 0.5), iris: '#2e1b13', ring: o.ring || mixh(o.keel, '#ffffff', 0.2), ringw: 1.4, ringa: o.ringa || 0.8 },
    wingschaduw: 0.42,
    w: gewoon(o.dek, o.slag, o.rand, o.wo),
    staart: { kl: o.staart, buiten: o.staartb || mixh(o.staart, '#ffffff', 0.12), rand: mixh(o.staart, '#ffffff', 0.2), ...o.st }
  });
  const WANG = [
    [184, 162],
    [212, 154],
    [242, 168],
    [252, 198],
    [234, 220],
    [204, 216],
    [184, 194]
  ];
  Object.assign(SOORT, {
    kramsvogel: {
      ...ZL,
      decor: winter,
      romp: slank(ZL.romp, 1.03),
      zit: besZit('#c23a2a', 11, 10, 1),
      staart: { van: [466, 474], naar: [688, 684], dik: 1.06 },
      poot: '#4a3b33',
      kleed: {}
    },
    koperwiek: {
      ...ZL,
      decor: winter,
      romp: slank(ZL.romp, 0.97),
      zit: besZit('#a82a2c', 9, 12, 0),
      staart: { van: [462, 472], naar: [648, 648], dik: 1 },
      poot: '#b98f78',
      kleed: {}
    },
    grotelijster: {
      ...ZL,
      decor: winter,
      romp: slank(ZL.romp, 1.06),
      oog: [182, 138, 10.4],
      zit: maretak,
      staart: { van: [468, 474], naar: [696, 694], dik: 1.06 },
      poot: '#b99a72',
      kleed: {}
    },
    pestvogel: {
      ...ZL,
      decor: winter,
      romp: slank(SOORT.spreeuw.romp, 1.02),
      oog: [184, 149, 9.6],
      boven: [
        [98, 180],
        [108, 165],
        [126, 155],
        [146, 151],
        [153, 162],
        [149, 173],
        [122, 178]
      ],
      beneden: [
        [104, 182],
        [122, 179.4],
        [149, 172.4],
        [151, 182],
        [136, 187],
        [116, 186]
      ],
      mond: [
        [99, 181],
        [122, 178.6],
        [154, 170]
      ],
      basis: [146, 152, 188],
      vleugel: [
        [232, 272],
        [512, 534]
      ],
      zit: besZit('#d23a30', 13, 9.5, 0),
      staart: { van: [468, 480], naar: [630, 640], dik: 1.12 },
      poot: '#3b3534',
      kleed: {}
    },
    keep: { ...VK, decor: winter, zit: beuk, staart: { van: [462, 470], naar: [656, 648], vork: 1 }, poot: '#a07a68', kleed: {} }
  });
  /* kramsvogel */
  const PIJL = [
    [124, 206],
    [164, 206],
    [206, 236],
    [236, 280],
    [234, 340],
    [200, 356],
    [158, 334],
    [132, 280]
  ];
  const kram = o => ({
    na: (c, e) => {
      strepen(c, e, { vak: [128, 190, 240, 330], n: 90, kl: o.vl, lang: 15, a: 0.6, dik: 3, waar: (x, y) => y > 196 + Math.max(0, x - 180) * 0.6 });
      harten(c, e, {
        vak: [140, 320, 420, 512],
        n: 120,
        kl: o.vl,
        los: () => 19,
        maat: (x, y) => 12 + klem((y - 340) / 140) * 6,
        a: o.va || 0.62,
        waar: (x, y) => y > 316 && y > 230 + x * 0.42 && y < 500 && !(x < 250 && y > 440)
      });
      strepen(c, e, { vak: [150, 84, 280, 130], n: 34, kl: '#5d6063', lang: 11, a: 0.4, dik: 3 });
    }
  });
  const kramB = {
    kop: '#99a1a7',
    rug: '#7d5138',
    stuit: '#9aa2a8',
    keel: '#ecd6a4',
    borst: '#dfb26a',
    flank: '#eee0c4',
    buik: '#f8f4ea',
    snavel: ['#e0a63c', '#c08a30'],
    punt: '#4a3a2a',
    dek: '#7c4f36',
    slag: '#3c332e',
    rand: '#a27a58',
    staart: '#2a2524',
    vl: '#2b211b'
  };
  Object.assign(SOORT.kramsvogel.kleed, {
    m: lijst19({
      ...kramB,
      ...kram(kramB),
      vlek: [
        [PIJL, '#e0ae60', 8, 0.8],
        [
          [
            [146, 154],
            [158, 142],
            [174, 142],
            [174, 154],
            [160, 164]
          ],
          '#3d3a3a',
          4,
          0.8
        ]
      ]
    }),
    j: lijst19({
      ...kramB,
      ...kram({ vl: '#43352a', va: 0.5 }),
      dons: 1.14,
      kop: '#979389',
      rug: '#80604a',
      stuit: '#9a9a96',
      keel: '#eadcba',
      borst: '#e2c692',
      snavel: ['#8f7a56', '#5b4b38'],
      mondhoek: '#efc95a',
      dek: '#80604a',
      rand: '#b8946c',
      over: jong19('#dcbb8c'),
      vlek: [[PIJL, '#e4c48a', 8, 0.7]]
    })
  });
  /* koperwiek */
  const FL = [
      [192, 366],
      [228, 356],
      [262, 392],
      [318, 440],
      [376, 482],
      [352, 500],
      [296, 486],
      [240, 448],
      [204, 408]
    ],
    kopw = o => (c, e) => {
      strepen(c, e, {
        vak: [124, 196, 330, 500],
        n: o.n || 220,
        kl: o.vl,
        lang: 17,
        a: o.a || 0.62,
        dik: 4,
        waar: (x, y) => y > 200 + Math.max(0, x - 180) * 0.7 && y < 480 - Math.max(0, 220 - x) * 0.1 && !(x > 250 && y > 470)
      });
      // wenkbrauw en baardstreep
      streepje(
        c,
        [
          [152, 136],
          [176, 122],
          [206, 120],
          [238, 132],
          [264, 156]
        ],
        5.2,
        520,
        o.licht,
        0.92,
        12
      );
      streepje(
        c,
        [
          [150, 178],
          [172, 190],
          [198, 208],
          [222, 222]
        ],
        4.6,
        380,
        o.licht,
        0.9,
        11
      );
      streepje(
        c,
        [
          [142, 192],
          [160, 210],
          [184, 230]
        ],
        5.4,
        90,
        o.vl,
        0.42,
        10
      );
      streepje(
        c,
        [
          [150, 156],
          [166, 151],
          [176, 149]
        ],
        3,
        90,
        o.donker,
        0.66,
        8
      );
    };
  const kopB = {
    kop: '#6d553d',
    rug: '#745a40',
    keel: '#f0e4c8',
    borst: '#efe0c0',
    flank: '#efe2c8',
    buik: '#faf6ec',
    snavel: ['#5a4a3a', '#2f2620'],
    ondersnavel: ['#dcae54', '#a07c40'],
    dek: '#735940',
    slag: '#463a2f',
    rand: '#a58560',
    staart: '#5f4c39'
  };
  Object.assign(SOORT.koperwiek.kleed, {
    m: lijst19({
      ...kopB,
      vlek: [
        [WANG, '#6b533c', 6, 0.9],
        [FL, () => mix(hex('#b8522c'), hex('#cc6c3c'), R()), 7, 0.95]
      ],
      na: kopw({ vl: '#3a2a1c', licht: '#f8efd8', donker: '#35281d' })
    }),
    j: lijst19({
      ...kopB,
      dons: 1.14,
      kop: '#745e46',
      rug: '#7b6449',
      dek: '#7a6248',
      rand: '#c09d6e',
      snavel: ['#6d5c48', '#3f342a'],
      mondhoek: '#efc95a',
      vlek: [
        [WANG, '#735c43', 6, 0.85],
        [FL, () => mix(hex('#c88a58'), hex('#d9a274'), R()), 9, 0.8]
      ],
      na: kopw({ vl: '#4a3828', licht: '#f3e6c6', donker: '#4a3a2a', a: 0.5, n: 190 }),
      over: jong19('#dfbd86')
    })
  });
  /* grote lijster */
  const rond = o => (c, e) => {
    const P = [];
    for (let i = 0; i < 9000 && P.length < 230; i++) {
      const x = rr(116, 420),
        y = rr(200, 512),
        l = 15 + klem((y - 230) / 260) * 10;
      if (e.M.in(x, y) < 0.7 || y < 206 + Math.max(0, x - 180) * 0.7 || y > 500 || P.some(p => Math.hypot(p[0] - x, p[1] - y) < l)) continue;
      P.push([x, y]);
    }
    for (const [x, y] of P) {
      const g = 4.2 + klem((y - 200) / 220) * 3.4,
        [a, b] = e.richting(x, y),
        h = Math.atan2(b, a);
      for (let j = 0; j < 16; j++) {
        const q = rr(0, 6.28),
          d = Math.sqrt(R()) * g * 0.8;
        pluk(
          c,
          x + Math.cos(q) * d * 1.15 - a * g * 0.4,
          y + Math.sin(q) * d * 0.95 - b * g * 0.4,
          h + rr(-0.3, 0.3),
          g * 0.95,
          hex(o.vl),
          0.6,
          0.8,
          3,
          0.4
        );
      }
    }
    // zachte donkere vegen op de wang
    streepje(
      c,
      [
        [240, 164],
        [252, 184],
        [250, 212]
      ],
      6,
      60,
      o.vl,
      0.36,
      8
    );
  };
  const grB = {
    kop: '#8d826f',
    rug: '#8e816c',
    stuit: '#9c8f76',
    keel: '#f3ecdb',
    borst: '#f2e7cd',
    flank: '#f0e4ca',
    buik: '#faf6eb',
    snavel: ['#6b5b48', '#3a3026'],
    ondersnavel: ['#cfa868', '#94784a'],
    dek: '#8a7d68',
    slag: '#544a3e',
    rand: '#d6c8aa',
    staart: '#7d705d',
    staartb: '#8a7d6a',
    st: { buitenT: t => (t > 0.86 ? hex('#f6f1e4') : null) },
    ring: '#f6efde'
  };
  Object.assign(SOORT.grotelijster.kleed, {
    m: lijst19({ ...grB, vlek: [[WANG, '#d8ccb4', 7, 0.8]], na: rond({ vl: '#2c241d' }) }),
    j: lijst19({
      ...grB,
      dons: 1.14,
      kop: '#a0947e',
      rug: '#97896f',
      dek: '#938670',
      mondhoek: '#efc95a',
      vlek: [[WANG, '#ddd0b6', 7, 0.8]],
      na: rond({ vl: '#4a3e32' }),
      over: jong19('#f1e6cb')
    })
  });
  /* ---------- pestvogel ---------- */
  const kuifP = (c, o) => {
    // lange, zachte kruinveren die naar achteren vallen
    for (let i = 0; i < 1500; i++) {
      const t = R(),
        x = 160 + t * 112,
        y = 116 - Math.sin(t * 2.6 + 0.3) * 22 + t * 20,
        d = Math.pow(R(), 0.7),
        top = [276 + o.l * 0.66, 112 - o.l * 0.16],
        px = x + (top[0] - x) * d,
        py = y + (top[1] - y) * d - Math.sin(d * 3.14) * 12 + rr(-1, 1) * 10 * (1 - d),
        q = rr(0.88, 1.08) * (1 - d * 0.06);
      if (Math.hypot(px - 184, py - 149) < 21) continue;
      pluk(
        c,
        px,
        py,
        Math.atan2(top[1] - y, top[0] - x) + rr(-0.12, 0.12) + (0.5 - d) * -0.3,
        rr(12, 22) * (1 - d * 0.35),
        mix(hex(o.kop), hex(o.top), klem(d * 1.1)).map(v => Math.min(250, v * q)),
        0.8,
        0.7,
        4,
        0.18
      );
    }
  };
  const MASKER = [
      [136, 170],
      [144, 152],
      [162, 141],
      [186, 134],
      [214, 136],
      [244, 146],
      [262, 158],
      [240, 160],
      [214, 164],
      [190, 168],
      [164, 172],
      [146, 182]
    ],
    KEEL = [
      [128, 176],
      [150, 180],
      [176, 190],
      [196, 208],
      [194, 234],
      [170, 250],
      [144, 242],
      [128, 214]
    ];
  const pest = o => ({
    dons: 1.04,
    veld: deelveld({ kruin: o.kop, nek: o.nek, rug: o.rug, stuit: o.stuit, keel: o.kop, borst: o.borst, flank: o.flank, buik: o.buik }),
    vlek: [
      [
        [
          [140, 156],
          [152, 126],
          [178, 110],
          [206, 112],
          [190, 128],
          [166, 142]
        ],
        o.voorh,
        7,
        0.8
      ],
      [
        [
          [166, 184],
          [198, 176],
          [226, 184],
          [222, 206],
          [200, 206]
        ],
        o.voorh,
        8,
        0.6
      ],
      [KEEL, o.zwart, o.keelr || 4, o.keela || 1],
      [MASKER, o.zwart, 3]
    ],
    na: c => {
      streepje(
        c,
        [
          [196, 172],
          [212, 174],
          [226, 176]
        ],
        2,
        60,
        '#f4ede2',
        0.85,
        7
      );
    },
    schild: c => kuifP(c, o),
    onder: o.onder,
    snavel: ['#4b4644', '#211e1e'],
    ondersnavel: ['#7b746f', '#3b3635'],
    borstel: o.zwart,
    oog: { om: o.zwart, iris: '#3a1d14', ring: '#3a3433', ringa: 0.4 },
    wingschaduw: 0.42,
    w: gewoon(o.dek, '#3b393b', o.rand, {
      groot: { links: o.dek, rechts: mixh(o.dek, '#3b393b', 0.2), rand: o.dek },
      tert: { links: o.dek, rechts: mixh(o.dek, '#3b393b', 0.24), rand: o.rand, randdik: 0.2 },
      arm: { links: '#5d5856', rechts: '#474343', rand: '#6a6461', kleurT: t => (t > 0.88 ? hex(o.was) : t > 0.76 ? hex('#f7f3ea') : null) },
      hand: {
        links: '#363437',
        rechts: '#262427',
        rand: o.geel,
        randdik: 0.3,
        kleurT: (t, s) => (t > 0.86 && s > 0 ? hex(o.geel) : t > 0.94 ? hex(o.wit) : null)
      }
    }),
    staart: {
      kl: '#8c8482',
      buiten: '#8c8482',
      rand: '#9a9290',
      kleurT: t => (t > 0.86 + o.smal ? hex('#f0cf3c') : t > 0.56 ? hex('#2b292b') : null),
      buitenT: t => (t > 0.86 + o.smal ? hex('#f0cf3c') : t > 0.56 ? hex('#2b292b') : null)
    }
  });
  const pestB = {
    kop: '#bb8a70',
    top: '#a87c66',
    nek: '#b38a74',
    voorh: '#b86a42',
    rug: '#94796a',
    stuit: '#9a938f',
    borst: '#bd9a86',
    flank: '#b3a298',
    buik: '#b5aba4',
    onder: '#a85a34',
    zwart: '#1b191a',
    dek: '#8f7a6e',
    rand: '#a8968a',
    geel: '#f0cf3c',
    wit: '#f7f3ea',
    was: '#d2332c',
    l: 96,
    smal: 0
  };
  Object.assign(SOORT.pestvogel.kleed, {
    m: pest(pestB),
    j: pest({
      ...pestB,
      kop: '#b48d78',
      top: '#a5826f',
      borst: '#b89c8c',
      geel: '#efdf9c',
      was: '#f7f3ea',
      l: 74,
      smal: 0.05,
      keelr: 9,
      keela: 0.86,
      zwart: '#2b2726'
    })
  });
  /* ---------- keep ---------- */
  const KAP = [
      [130, 160],
      [138, 118],
      [166, 86],
      [208, 74],
      [250, 86],
      [280, 114],
      [300, 154],
      [334, 206],
      [318, 232],
      [286, 222],
      [252, 220],
      [214, 216],
      [178, 200],
      [146, 186]
    ],
    keep = o => ({
      dons: o.dons || 1,
      veld: deelveld({ kruin: o.kop, nek: o.nek, rug: o.rug, stuit: '#f6f2e8', keel: o.borst, borst: o.borst, flank: o.flank, buik: '#faf6ed' }),
      vlek: [
        [KAP, () => (R() < o.mengsel ? hex(o.licht) : mix(hex(o.kop), hex(o.kop2), R())), 5, 0.95],
        [
          [
            [274, 122],
            [300, 158],
            [330, 200],
            [316, 210],
            [286, 172]
          ],
          o.nek,
          9,
          0.75
        ]
      ],
      na: (c, e) => {
        druppels(c, e, {
          vak: [230, 380, 420, 506],
          n: 34,
          los: () => 21,
          maat: () => 6,
          kl: o.stip,
          rand: o.stip,
          waar: (x, y) => y > 250 + x * 0.5
        });
      },
      over: (c, e) => {
        strepen(c, e, { vak: [286, 176, 480, 420], n: 120, kl: o.rugs, lang: 22, a: 0.6, dik: 5, waar: (x, y) => e.buiten(x, y) });
        strepen(c, e, { vak: [296, 186, 480, 420], n: 60, kl: o.rand, lang: 16, a: 0.45, dik: 3, waar: (x, y) => e.buiten(x, y) });
      },
      onder: '#f4efe4',
      snavel: ['#e4b95c', '#b98f3e'],
      punt: '#2b2421',
      borstel: o.kop,
      mondhoek: o.mondhoek,
      oog: { om: mixh(o.kop, '#1c1614', 0.5), iris: '#2a1812', ring: mixh(o.kop, '#b59c80', 0.4), ringa: 0.6 },
      wingschaduw: 0.42,
      w: gewoon(o.schouder, '#2a2523', '#c98a4e', {
        midden: { links: '#f3eadb', rechts: '#efe2cc', rand: '#f8f3e8' },
        groot: { links: '#2f2926', rechts: '#262120', rand: '#7a5c44', kleurT: na(0.76, hex(o.streep), null) },
        tert: { links: '#2c2623', rechts: '#231e1c', rand: '#c78950', randr: '#c78950', randdik: 0.4 },
        arm: { links: '#322b28', rechts: '#26211f', rand: '#b98d5e', randdik: 0.3 },
        hand: { links: '#2f2927', rechts: '#231f1d', rand: '#d8cba6', randdik: 0.22 }
      }),
      staart: { kl: '#262120', buiten: '#3a3331', rand: '#7c6a5a' }
    });
  Object.assign(SOORT.keep.kleed, {
    m: keep({
      kop: '#2e2b2c',
      kop2: '#4c4541',
      mengsel: 0.3,
      licht: '#a88860',
      nek: '#8f8478',
      rug: '#6e543e',
      borst: '#e48a3c',
      flank: '#efc08c',
      schouder: '#e48a3c',
      streep: '#efb476',
      stip: '#3b302a',
      rugs: '#241e1c',
      rand: '#b98d5e'
    }),
    v: keep({
      kop: '#8a7660',
      kop2: '#75634f',
      mengsel: 0.2,
      licht: '#a99476',
      nek: '#aaa294',
      rug: '#7d654c',
      borst: '#e4aa70',
      flank: '#ecd0a8',
      schouder: '#d99a5c',
      streep: '#ecc79a',
      stip: '#5d4c3e',
      rugs: '#3a2e26',
      rand: '#bd9a6c'
    }),
    j: keep({
      dons: 1.1,
      kop: '#97836a',
      kop2: '#84715a',
      mengsel: 0.24,
      licht: '#b8a382',
      nek: '#b2a690',
      rug: '#8a7154',
      borst: '#e6c08c',
      flank: '#efdcb4',
      schouder: '#d3a66c',
      streep: '#efdcae',
      stip: '#72604c',
      rugs: '#4a3b2e',
      rand: '#c7a878',
      mondhoek: '#efcb72'
    })
  });
}
