// Vijftigste groep, sterns boven de plas: witwangstern, witvleugelstern, reuzenstern, lachstern en grauwe franjepoot.
// Achtergrond: een grote plas in de zomer, met waterlelies.
function lelieplas(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 5011;
  const kim = 0.5 * H2;
  let g = c.createLinearGradient(0, 0, 0, kim);
  g.addColorStop(0, '#9fc3d3');
  g.addColorStop(0.6, '#cfdfda');
  g.addColorStop(1, '#f2ead0');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  // stapelwolken
  c.filter = `blur(${17 * s}px)`;
  for (const [x, y, m] of [
    [130, 0.2, 1],
    [520, 0.12, 0.8],
    [700, 0.28, 1.2]
  ])
    for (let i = 0; i < 16; i++) {
      c.fillStyle = `rgba(255,253,245,${rr(0.3, 0.62)})`;
      c.beginPath();
      c.ellipse((x + rr(-90, 90) * m) * s, y * H2 + rr(-22, 14) * m * s, rr(26, 62) * m * s, rr(14, 30) * m * s, 0, 0, 7);
      c.fill();
    }
  // bomenrij en riet aan de overkant
  c.filter = `blur(${10 * s}px)`;
  for (let i = 0; i < 70; i++) {
    const x = rr(-20, 820);
    c.fillStyle = css(hex(['#7d9a72', '#8ba67c', '#6f8d6a', '#9bb288'][(R() * 4) | 0]), 0.7);
    c.beginPath();
    c.ellipse(x * s, kim - rr(8, 30) * s, rr(20, 46) * s, rr(14, 34) * s, 0, 0, 7);
    c.fill();
  }
  c.fillStyle = '#b3b27c';
  c.fillRect(0, kim - 12 * s, B, 16 * s);
  // water
  c.filter = 'none';
  g = c.createLinearGradient(0, kim, 0, H2);
  g.addColorStop(0, '#c6d3bd');
  g.addColorStop(0.22, '#8fb0ae');
  g.addColorStop(1, '#5d8690');
  c.fillStyle = g;
  c.fillRect(0, kim, B, H2 - kim);
  c.filter = `blur(${8 * s}px)`;
  for (let i = 0; i < 60; i++) {
    const y = kim + R() ** 1.4 * (H2 - kim);
    c.fillStyle = css(hex(R() < 0.5 ? '#d9e4d2' : '#6d9096'), rr(0.1, 0.3));
    c.beginPath();
    c.ellipse(rr(0, 800) * s, y, rr(40, 130) * s, rr(2, 7) * s, 0, 0, 7);
    c.fill();
  }
  // lelieblad in de verte
  c.filter = `blur(${4 * s}px)`;
  for (let i = 0; i < 46; i++) {
    const t = R(),
      y = kim + (24 + t * 130) * s,
      r = 9 + t * 22;
    c.fillStyle = css(hex(['#7fa06a', '#8fae74', '#6c8f60'][(R() * 3) | 0]), 0.75);
    c.beginPath();
    c.ellipse((R() < 0.5 ? rr(-10, 300) : rr(500, 810)) * s, y, r * s, r * 0.3 * s, 0, 0, 7);
    c.fill();
    if (R() < 0.2) {
      c.fillStyle = 'rgba(255,252,240,.95)';
      c.beginPath();
      c.ellipse((R() < 0.5 ? rr(0, 290) : rr(510, 800)) * s, y - r * 0.3 * s, r * 0.36 * s, r * 0.26 * s, 0, 0, 7);
      c.fill();
    }
  }
  c.filter = 'none';
  return k;
}
{
  const { stern, VI9, KAPV9, strandpaal26, snavelpunt26, maat39, strandl9, ST9 } = HULP6,
    VD = SOORT.visdief,
    SL = SOORT.strandloper;
  // lelieblad met een inkeping, plat op het water
  const blad = (c, x, y, r, a, kl) => {
    c.save();
    c.translate(x, y);
    c.scale(1, 0.32);
    c.rotate(a);
    c.shadowColor = 'rgba(24,48,52,.45)';
    c.shadowBlur = 7 * K;
    c.shadowOffsetY = 4 * K;
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r),
      k = hex(kl);
    g.addColorStop(0, css(mix(k, [240, 240, 190], 0.28)));
    g.addColorStop(0.7, css(k));
    g.addColorStop(1, css(k.map(q => q * 0.82)));
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, r, 0.2, 6.08);
    c.closePath();
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(236,240,196,.34)';
    c.lineWidth = 1.6;
    for (let i = 1; i < 12; i++) {
      const b = 0.2 + (i / 12) * 5.88;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(Math.cos(b) * r * 0.9, Math.sin(b) * r * 0.9);
      c.stroke();
    }
    c.restore();
  };
  const lelie = (c, x, y, r) => {
    for (const [n, m, l] of [
      [9, 1, 0.34],
      [7, 0.72, 0.1]
    ])
      for (let i = 0; i < n; i++) {
        const a = Math.PI + (i / (n - 1)) * Math.PI,
          px = x + Math.cos(a) * r * m * 0.62,
          py = y - r * 0.1 + Math.sin(a) * r * m * 0.55;
        c.save();
        c.translate(px, py);
        c.rotate(a + Math.PI / 2);
        c.shadowColor = 'rgba(60,70,70,.35)';
        c.shadowBlur = 3 * K;
        const g = c.createLinearGradient(0, -r * 0.5, 0, r * 0.5);
        g.addColorStop(0, '#fffdf6');
        g.addColorStop(1, mixs('#f3e9d8', '#efc8c4', l));
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(0, -r * 0.56 * m);
        c.quadraticCurveTo(r * 0.26, 0, 0, r * 0.5 * m);
        c.quadraticCurveTo(-r * 0.26, 0, 0, -r * 0.56 * m);
        c.fill();
        c.restore();
      }
    c.fillStyle = '#e8bb45';
    c.beginPath();
    c.ellipse(x, y - r * 0.12, r * 0.2, r * 0.13, 0, 0, 7);
    c.fill();
  };
  const lelies = c => {
    zaad = 5021;
    blad(c, 96, 716, 74, 0.5, '#7c9f5c');
    blad(c, 212, 768, 66, 2.4, '#88ab66');
    blad(c, 664, 706, 70, 3.6, '#7c9f5c');
    blad(c, 760, 760, 78, 1.1, '#8aad68');
    blad(c, 590, 776, 52, 5.2, '#729556');
    lelie(c, 150, 706, 34);
    lelie(c, 712, 716, 30);
  };
  const PAAL = {
    decor: lelieplas,
    zit: c => {
      strandpaal26(420, 508, 236)(c);
      c.save();
      c.translate(0, -56);
      lelies(c);
      c.restore();
    }
  };
  // slikbankje langs de plas
  const slik = c => {
    lelies(c);
    c.save();
    c.shadowColor = 'rgba(28,48,52,.5)';
    c.shadowBlur = 10 * K;
    c.shadowOffsetY = 5 * K;
    const g = c.createLinearGradient(0, 636, 0, 716);
    g.addColorStop(0, '#a99a7e');
    g.addColorStop(0.45, '#8d7f68');
    g.addColorStop(1, '#5f5648');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(214, 688);
    c.bezierCurveTo(258, 652, 330, 646, 420, 640);
    c.bezierCurveTo(500, 634, 590, 652, 626, 684);
    c.bezierCurveTo(560, 712, 300, 718, 214, 688);
    c.fill();
    c.shadowColor = 'transparent';
    c.clip();
    for (let i = 0; i < 260; i++) {
      const y = rr(642, 708);
      c.fillStyle = css(hex(R() < 0.5 ? '#cdbf9f' : '#5a5042'), rr(0.14, 0.4));
      c.beginPath();
      c.ellipse(rr(220, 620), y, rr(2, 12), rr(0.8, 2.6), 0, 0, 7);
      c.fill();
    }
    c.restore();
    c.strokeStyle = 'rgba(244,248,236,.6)';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(206, 692);
    c.bezierCurveTo(300, 726, 560, 720, 634, 688);
    c.stroke();
  };
  Object.assign(SOORT, {
    witwangstern: { ...VD, ...maat39(VD, [184, 234], 0.74, 1.12), ...PAAL, kleed: {} },
    witvleugelstern: { ...VD, ...maat39(VD, [184, 234], 0.68, 1.04), ...PAAL, kleed: {} },
    reuzenstern: { ...VD, ...maat39(VD, [184, 234], 1.2, 1.44), ...PAAL, kleed: {} },
    lachstern: { ...VD, ...maat39(VD, [184, 234], 0.8, 1.42), ...PAAL, kleed: {} },
    grauwefranjepoot: { ...SL, ...maat39(SL, [206, 238], 0.84, 0.62), decor: lelieplas, zit: slik, voor: () => {}, kleed: {} }
  });
  const ANUS = [
    [560, 372],
    [620, 372],
    [690, 394],
    [660, 418],
    [596, 424],
    [548, 432],
    [534, 404]
  ];
  // streepjes door de winterpet
  const sleets = (c, e, kl, n = 240, a = 0.7) => strepen7(c, KAPV9, { n, richting: e.richting, lang: 10, kl, a, br: 1 });
  const met = (k, na) => {
    const oud = k.na;
    k.na = (c, e) => {
      oud && oud(c, e);
      na(c, e);
    };
    return k;
  };
  /* ---------- witwangstern ---------- */
  Object.assign(SOORT.witwangstern.kleed, {
    m: (() => {
      const k = stern({
        kap: '#17171a',
        rug: '#a3aaaf',
        rand: '#c6cbcd',
        borst: '#7d848a',
        snavel: ['#a8352c', '#7c211c'],
        poot: '#c23a2c',
        stl: 0.42
      });
      k.veld = velden(VI9, {
        kruin: '#17171a',
        nek: '#a9afb3',
        wang: '#f7f5ee',
        hals: '#c9cdce',
        borst: '#8e959a',
        rug: '#a3aaaf',
        flank: '#747b81',
        buik: '#5f666c'
      });
      k.vlek = [...k.vlek, [ANUS, '#f4f2eb', 6, 0.96]];
      return k;
    })(),
    w: met(
      stern({
        winter: 1,
        kap: '#33302f',
        rug: '#b0b5b8',
        rand: '#d3d6d6',
        borst: '#f5f2ea',
        snavel: ['#2c2625', '#171313'],
        poot: '#7a3a30',
        stl: 0.38
      }),
      (c, e) => sleets(c, e, '#8f8c88', 150, 0.5)
    )
  });
  /* ---------- witvleugelstern ---------- */
  Object.assign(SOORT.witvleugelstern.kleed, {
    m: (() => {
      const zw = '#1f1e21',
        k = stern({
          kap: '#19181b',
          rug: '#d5d9da',
          rand: '#f3f4f1',
          borst: '#242327',
          boeg: '#f7f6f1',
          snavel: ['#5a2422', '#2e1414'],
          poot: '#d0402e',
          stl: 0.32
        });
      k.veld = velden(VI9, { kruin: zw, nek: zw, wang: zw, hals: zw, borst: '#232226', rug: '#3a3a3f', flank: '#29282c', buik: '#242327' });
      k.vlek = [
        [KAPV9, '#19181b', 5],
        [ANUS, '#f7f5ee', 6, 0.98]
      ];
      k.st = '#f6f4ee';
      k.stbuiten = '#e2e2dd';
      k.over = c =>
        dekveren(c, VI9, {
          lang: 50,
          br: 11.6,
          rijen: 5,
          v: [-40, 6],
          u: [-0.02, 0.62],
          kl: u => {
            const kl = mixs('#38383d', '#9ba0a4', Math.max(0, u - 0.2) * 1.3);
            return [kl, mixs(kl, '#ffffff', 0.2), 0.14];
          }
        });
      return k;
    })(),
    w: (() => {
      const k = stern({
        winter: 1,
        kap: '#3a3736',
        rug: '#b9bdbf',
        rand: '#dcdedd',
        borst: '#f7f5ee',
        snavel: ['#2c2625', '#171313'],
        poot: '#a04a3c',
        stl: 0.3
      });
      // oorvlek achter het oog, als een koptelefoon
      k.vlek = [
        [
          [
            [244, 196],
            [266, 188],
            [286, 204],
            [292, 236],
            [282, 254],
            [262, 248],
            [256, 226]
          ],
          '#33302f',
          5,
          0.95
        ],
        [
          [
            [214, 190],
            [240, 176],
            [262, 184],
            [250, 200],
            [226, 204]
          ],
          '#77726e',
          9,
          0.6
        ]
      ];
      return k;
    })()
  });
  /* ---------- reuzenstern ---------- */
  const punt = k => {
    const [px] = SOORT.reuzenstern.boven.reduce((a, b) => (b[0] < a[0] ? b : a));
    k.punt = k.onderpunt = '#3a1f1c';
    k.schild = snavelpunt26(SOORT.reuzenstern, px + 26, px + 62, '#3b2320');
    return k;
  };
  Object.assign(SOORT.reuzenstern.kleed, {
    m: punt(stern({ kap: '#18181b', rug: '#b4babe', rand: '#d9dddd', borst: '#f6f3ec', snavel: ['#d8402a', '#a92a1b'], poot: '#262220', stl: 0.36 })),
    w: punt(
      met(
        stern({ kap: '#38363a', rug: '#b7bcbf', rand: '#dadddc', borst: '#f7f4ed', snavel: ['#d54e34', '#a83a26'], poot: '#2b2725', stl: 0.36 }),
        (c, e) => sleets(c, e, '#efece5', 420, 0.8)
      )
    )
  });
  /* ---------- lachstern ---------- */
  Object.assign(SOORT.lachstern.kleed, {
    m: (() => {
      const k = stern({
        kap: '#17171a',
        rug: '#c0c5c8',
        rand: '#dfe2e1',
        borst: '#f6f3ec',
        snavel: ['#2a2625', '#121011'],
        poot: '#252120',
        stl: 0.42
      });
      k.st = '#cfd2d2';
      return k;
    })(),
    w: (() => {
      const k = stern({
        kap: '#17171a',
        rug: '#c4c8ca',
        rand: '#e1e3e1',
        borst: '#f8f5ee',
        snavel: ['#2a2625', '#121011'],
        poot: '#252120',
        stl: 0.4
      });
      k.st = '#d3d5d4';
      k.borstel = '#f7f4ed';
      // smal masker: verder een witte kop
      k.vlek = [
        [
          [
            [212, 210],
            [232, 204],
            [262, 204],
            [290, 214],
            [298, 230],
            [280, 238],
            [254, 230],
            [230, 228],
            [214, 222]
          ],
          '#2b292b',
          5,
          0.92
        ]
      ];
      return met(k, (c, e) => sleets(c, e, '#8b8885', 70, 0.35));
    })()
  });
  /* ---------- grauwe franjepoot ---------- */
  const KEEL = [
      [194, 244],
      [216, 246],
      [240, 250],
      [262, 254],
      [264, 274],
      [246, 288],
      [220, 282],
      [202, 264]
    ],
    ROOD = [
      [286, 232],
      [306, 226],
      [326, 254],
      [326, 306],
      [300, 342],
      [262, 334],
      [236, 306],
      [232, 290],
      [260, 288],
      [276, 268]
    ],
    KAPF = [
      [196, 222],
      [208, 192],
      [234, 170],
      [268, 167],
      [300, 184],
      [318, 216],
      [300, 230],
      [284, 244],
      [262, 252],
      [226, 246],
      [200, 240]
    ];
  const franje = o => {
    const k = strandl9({
      kruin: o.kop,
      nek: o.kop,
      wang: o.kop,
      hals: o.rood,
      borst: o.borst,
      rug: o.rug,
      flank: '#c9cac6',
      buik: '#f5f2ea',
      dek: '#5f6266',
      slag: '#3b3d41',
      rand: '#b9bab6',
      schub: o.schub,
      zoom: '#7d7f80',
      zd: 0.12,
      vuur: o.goud,
      vuurn: o.gn,
      streep: '#3f4146',
      sn: 0,
      sa: 0.1,
      brauw: o.kop
    });
    k.vlek = [
      [KAPF, o.kop, 5, 1],
      [ROOD, o.rood, 6, 0.96],
      [KEEL, '#fbf8f0', 4, 1]
    ];
    k.borstel = o.kop;
    k.snavel = ['#232021', '#121011'];
    k.poot = '#4f5458';
    k.na = (c, e) => {
      // wit stipje boven het oog
      for (let i = 0; i < 46; i++) pluk(c, 232 + rr(-9, 9), 204 + rr(-3, 3), -0.1 + rr(-0.2, 0.2), rr(5, 9), hex('#f8f5ec'), 0.9, 0.7, 3, 0.2);
      // grijze vegen op de flank
      strepen7(
        c,
        [
          [330, 392],
          [400, 430],
          [500, 450],
          [500, 480],
          [400, 474],
          [320, 440]
        ],
        { n: 150, richting: e.richting, lang: 15, kl: '#83878b', a: 0.5, br: 1.2 }
      );
    };
    return k;
  };
  Object.assign(SOORT.grauwefranjepoot.kleed, {
    v: franje({ kop: '#4d5157', rood: '#b1532c', borst: '#6c7075', rug: '#4a4d52', schub: '#3c3f44', goud: '#d6a457', gn: 0.3 }),
    m: franje({ kop: '#6a6864', rood: '#b98662', borst: '#908d88', rug: '#5c5953', schub: '#4a4741', goud: '#cfa566', gn: 0.42 })
  });
}
