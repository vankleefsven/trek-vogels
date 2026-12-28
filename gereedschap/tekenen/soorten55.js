// Vijfenvijftigste groep, verrassingen in de vrieskou: dwerggans, sneeuwgans, taigarietgans, pontische meeuw en amerikaanse smient.
// Achtergrond: een plas met rijp op de knotwilgen, vlak na zonsopkomst.
function rijpochtend(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.55;
  zaad = 5511;
  let g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#a5b9cc');
  g.addColorStop(0.5, '#d3d4d8');
  g.addColorStop(0.82, '#f1d8ca');
  g.addColorStop(1, '#f6e2cc');
  c.fillStyle = g;
  c.fillRect(0, 0, B, h + 2);
  c.filter = `blur(${26 * s}px)`;
  c.fillStyle = 'rgba(255,238,206,.85)';
  c.beginPath();
  c.arc(600 * s, h - 46 * s, 62 * s, 0, 7);
  c.fill();
  // verre dijk met bomen vol rijp
  c.filter = `blur(${8 * s}px)`;
  c.fillStyle = 'rgba(176,186,194,.75)';
  c.fillRect(-20 * s, h - 20 * s, B + 40 * s, 26 * s);
  const wilg = (x, y, m, a) => {
    c.filter = `blur(${3.4 * s}px)`;
    c.lineCap = 'round';
    c.strokeStyle = css(hex('#8f8d8c'), a);
    c.lineWidth = 15 * m * s;
    c.beginPath();
    c.moveTo(x * s, y);
    c.lineTo((x + 3 * m) * s, y - 62 * m * s);
    c.stroke();
    for (let i = 0; i < 46; i++) {
      const q = -1.57 + rr(-1.15, 1.15),
        l = rr(44, 92) * m;
      c.strokeStyle = css(hex(R() < 0.66 ? '#eef0f0' : '#b5b6b8'), a * rr(0.5, 0.95));
      c.lineWidth = rr(1.4, 3.4) * m * s;
      c.beginPath();
      c.moveTo((x + 3 * m) * s, y - 60 * m * s);
      c.quadraticCurveTo(
        (x + Math.cos(q) * l * 0.6) * s,
        y - (60 * m - Math.sin(q) * l * 0.5) * s,
        (x + Math.cos(q) * l) * s,
        y - (60 * m - Math.sin(q) * l) * s
      );
      c.stroke();
    }
  };
  wilg(330, h - 4 * s, 0.5, 0.5);
  wilg(410, h - 4 * s, 0.55, 0.5);
  wilg(492, h - 3 * s, 0.6, 0.55);
  wilg(74, h + 4 * s, 1.25, 0.75);
  wilg(700, h + 4 * s, 1.15, 0.72);
  // water
  c.filter = 'none';
  g = c.createLinearGradient(0, h, 0, H2);
  g.addColorStop(0, '#ecdccd');
  g.addColorStop(0.2, '#c3ccd2');
  g.addColorStop(0.6, '#96abba');
  g.addColorStop(1, '#6f8b9e');
  c.fillStyle = g;
  c.fillRect(0, h, B, H2 - h);
  c.filter = `blur(${2.4 * s}px)`;
  for (let i = 0; i < 230; i++) {
    const y = R() ** 1.4,
      l = (18 + y * 120) * rr(0.5, 1.2);
    c.fillStyle = R() < 0.62 ? `rgba(255,246,236,${rr(0.12, 0.4)})` : `rgba(64,90,112,${rr(0.05, 0.17)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + (6 + y * (H2 / s - h / s)) * s, l * s, (1 + y * 3.4) * s, 0, 0, 7);
    c.fill();
  }
  // dunne nevel op het water
  c.filter = `blur(${18 * s}px)`;
  for (let i = 0; i < 9; i++) {
    c.fillStyle = `rgba(250,240,232,${rr(0.3, 0.55)})`;
    c.beginPath();
    c.ellipse(rr(0, 800) * s, h + rr(-8, 26) * s, rr(120, 260) * s, rr(6, 14) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const {
      grijs24,
      snavelband24,
      hals24,
      bek24,
      laag24,
      GANS,
      GANSHALS,
      dunner,
      golfjes,
      lijf,
      gevlekt,
      FLANK,
      spiegelw,
      zijde28,
      schouder28,
      KONT28,
      BORST28,
      KOP28,
      maat39,
      strandpaal26
    } = HULP6,
    ZM = SOORT.zilvermeeuw,
    SM = SOORT.smient;
  void KOP28;
  const RIJP = ['#c9c8ae', '#b7b591', '#d6d2bc', '#a9aa86'];
  const plas = () => ({
    decor: rijpochtend,
    zit: c => {
      rietkant(
        c,
        [
          [728, 230, 10, 12],
          [764, 180, 10, 18],
          [30, 250, 9, -8]
        ],
        520
      );
      rimpels(c, 440, 580, 60);
    },
    voor: c => {
      spiegel(c, 562, { lijf: [176, 706], midden: [430, 300] });
      zaad = 5521;
      gras(
        c,
        [
          [-10, 150, 776, 44, 84],
          [650, 810, 776, 44, 90]
        ],
        RIJP
      );
    }
  });
  const F = { dwerggans: 0.8, sneeuwgans: 0.98, taigarietgans: 1.07 };
  Object.assign(SOORT, {
    dwerggans: { ...bek24(hals24({ ...GANS, romp: dunner(GANSHALS, 0.94) }, F.dwerggans), 0.62, 0.76), ...plas(), kleed: {} },
    sneeuwgans: { ...bek24(hals24({ ...GANS, romp: dunner(GANSHALS, 0.98) }, F.sneeuwgans), 0.84, 1), ...plas(), kleed: {} },
    taigarietgans: { ...bek24(hals24({ ...GANS, romp: dunner(GANSHALS, 0.94) }, F.taigarietgans), 1.06, 0.92), ...plas(), kleed: {} },
    pontischemeeuw: { ...ZM, ...maat39(ZM, [200, 236], 1.04, 0.8), decor: rijpochtend, zit: strandpaal26(420, 562, 270), kleed: {} },
    amerikaansesmient: { ...SM, ...plas(), kleed: {} }
  });
  const pk = f => P => P.map(laag24(f));
  /* ---------- dwerggans ---------- */
  const KOLD = pk(F.dwerggans)([
    [172, 188],
    [170, 150],
    [176, 112],
    [196, 88],
    [222, 82],
    [236, 90],
    [226, 106],
    [210, 124],
    [203, 150],
    [204, 172],
    [196, 192],
    [184, 196]
  ]);
  const dwerg = o => {
    const k = grijs24({ f: F.dwerggans, ...o });
    k.oog = { ...k.oog, ring: '#f2bd2e', ringa: 1, ringw: 3.4 };
    return k;
  };
  Object.assign(SOORT.dwerggans.kleed, {
    m: dwerg({
      kop: '#7f6b57',
      hals: '#84715c',
      borst: '#978570',
      rug: '#6a5d51',
      flank: '#7b6e61',
      groef: '#54473a',
      donker: '#4c4238',
      licht: '#cfc3ae',
      dek: '#62574c',
      snavel: ['#f0909a', '#cf6a74'],
      punt: '#f6eee2',
      borstel: '#f7f4ec',
      buik: 1,
      vlek: [[KOLD, '#faf8f1', 4, 1]]
    }),
    j: dwerg({
      kop: '#79664f',
      hals: '#837058',
      borst: '#99876f',
      rug: '#6f6255',
      flank: '#817465',
      groef: '#5b4d3f',
      donker: '#53483d',
      licht: '#c5b9a3',
      dek: '#685c50',
      snavel: ['#e79a94', '#bf6f6c'],
      punt: '#4f453d',
      borstel: '#54463a'
    })
  });
  /* ---------- sneeuwgans ---------- */
  const sneeuw = o => {
    const k = grijs24({ f: F.sneeuwgans, ...o });
    const V = SOORT.sneeuwgans;
    k.w = gewoon(o.dek, o.dek, o.licht, {
      hand: { links: '#2a2827', rechts: '#1b1a1a', rand: '#4c4947', randdik: 0.12 },
      klein: { links: o.dek, rechts: o.dek, rand: o.licht, randdik: 0.2 }
    });
    k.staart = { kl: '#efece3', rand: '#ffffff', buiten: '#f7f5ee' };
    k.schild = c => {
      // donkere grijns langs de snavelrand
      const m = V.mond;
      c.save();
      c.lineCap = 'round';
      c.strokeStyle = o.grijns;
      c.lineWidth = 7;
      c.beginPath();
      c.moveTo(m[0][0] + 10, m[0][1] - 0.6);
      c.quadraticCurveTo(m[1][0], m[1][1] + 3, m[m.length - 1][0] - 10, m[m.length - 1][1] + 1);
      c.stroke();
      c.restore();
    };
    return k;
  };
  Object.assign(SOORT.sneeuwgans.kleed, {
    m: sneeuw({
      kop: '#f8f5ec',
      hals: '#f6f3ea',
      borst: '#f7f4eb',
      rug: '#f3f1e9',
      flank: '#f3f0e7',
      groef: '#cfcabd',
      donker: '#d6d2c6',
      licht: '#ffffff',
      dek: '#efece3',
      snavel: ['#ec98a0', '#cc6d78'],
      punt: '#f2e6da',
      borstel: '#f8f5ec',
      grijns: '#3a2626'
    }),
    j: sneeuw({
      kop: '#cfc9be',
      hals: '#cdc7bb',
      borst: '#dedad0',
      rug: '#b7b1a6',
      flank: '#dcd8ce',
      groef: '#a49e92',
      donker: '#a8a297',
      licht: '#efece4',
      dek: '#b3ada2',
      snavel: ['#a98a8c', '#7d6365'],
      punt: '#6a5a56',
      borstel: '#cfc9be',
      grijns: '#2e2222'
    })
  });
  /* ---------- taigarietgans ---------- */
  const TA = {
    f: F.taigarietgans,
    kop: '#58463a',
    hals: '#6d5a49',
    borst: '#a3917a',
    rug: '#6d5e50',
    flank: '#7d6d5d',
    groef: '#43352c',
    donker: '#4d4137',
    licht: '#dccfb8',
    dek: '#615347',
    snavel: ['#ef8f34', '#c96f22'],
    punt: '#26201d',
    borstel: '#4f3e32'
  };
  // zwarte snavelbasis en een zwarte rand onder
  const basis = kl => c => {
    const V = SOORT.taigarietgans,
      x1 = V.basis[0];
    c.save();
    c.beginPath();
    lijn([...V.boven, ...[...V.beneden].reverse()], 1).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    c.clip();
    const g = c.createLinearGradient(x1 - 50, 0, x1 + 4, 0);
    g.addColorStop(0, css(hex(kl), 0));
    g.addColorStop(0.3, css(hex(kl), 0.1));
    g.addColorStop(0.5, css(hex(kl), 0.96));
    g.addColorStop(1, css(hex(kl), 1));
    c.fillStyle = g;
    c.fillRect(x1 - 50, V.basis[1] - 40, 110, 120);
    c.restore();
  };
  void snavelband24;
  Object.assign(SOORT.taigarietgans.kleed, {
    m: grijs24({ ...TA, schild: basis('#26201d') }),
    j: grijs24({
      ...TA,
      kop: '#6b594a',
      hals: '#786654',
      borst: '#a99882',
      flank: '#857666',
      licht: '#cdc1ab',
      groef: '#574a3e',
      snavel: ['#d99c66', '#b0784a'],
      schild: basis('#3d342e')
    })
  });
  /* ---------- pontische meeuw ---------- */
  const PM = SOORT.geelpootmeeuw.kleed.m;
  const KOPJ = [
    [176, 236],
    [186, 200],
    [214, 172],
    [250, 170],
    [284, 194],
    [300, 240],
    [306, 300],
    [270, 330],
    [226, 320],
    [196, 280]
  ];
  Object.assign(SOORT.pontischemeeuw.kleed, {
    m: {
      ...PM,
      snavel: ['#e6cf78', '#c3a64c'],
      oog: { ...PM.oog, om: '#c98a4a', iris: '#3f2f20', ring: '#d07a48', ringw: 1.6 },
      poot: '#d8bfa6'
    },
    j: (() => {
      const b = SOORT.geelpootmeeuw.kleed.j,
        n = b.na;
      return {
        ...b,
        vlek: [...(b.vlek || []), [KOPJ, '#f6f3ea', 8, 1]],
        na: (c, e) => {
          n && n(c, e);
          for (let i = 0; i < 3000; i++) {
            const a = R() * 6.283,
              r = Math.sqrt(R());
            const x = 240 + Math.cos(a) * 60 * r,
              y = 240 + Math.sin(a) * 76 * r;
            if (Math.hypot(x - SOORT.zilvermeeuw.oog[0], y - SOORT.zilvermeeuw.oog[1]) < 16) continue;
            pluk(c, x, y, 0.9 + rr(-0.4, 0.4), rr(9, 15), hex('#f7f4ec'), 0.5, 0.9, 3, 0.2);
          }
          // sjaaltje van bruine streepjes in de nek
          for (let i = 0; i < 260; i++) {
            const t = R();
            pluk(c, 292 + t * 34 + rr(-9, 9), 262 + t * 66 + rr(-9, 9), 1 + rr(-0.2, 0.2), rr(9, 15), hex('#7a624a'), 0.66, 1.3, 3, 0.18);
          }
        },
        snavel: ['#3d3733', '#1f1c1b'],
        ondersnavel: ['#4a423c', '#262221'],
        poot: '#d6bba6'
      };
    })()
  });
  /* ---------- amerikaanse smient ---------- */
  const GROEN = [
      [206, 214],
      [222, 196],
      [250, 192],
      [276, 210],
      [294, 246],
      [306, 292],
      [310, 330],
      [286, 326],
      [272, 286],
      [252, 246],
      [228, 232]
    ],
    KRUINA = [
      [162, 246],
      [166, 206],
      [186, 174],
      [220, 156],
      [256, 158],
      [262, 172],
      [234, 186],
      [208, 202],
      [192, 226],
      [184, 250]
    ],
    WITF = [
      [540, 466],
      [606, 456],
      [636, 470],
      [628, 520],
      [596, 556],
      [540, 556],
      [526, 510]
    ],
    ZIJA = [
      [300, 420],
      [420, 440],
      [560, 460],
      [590, 510],
      [540, 580],
      [400, 600],
      [280, 580],
      [250, 500]
    ];
  const mk = SM.kleed.m;
  SOORT.amerikaansesmient.kleed = {
    m: {
      ...mk,
      veld: lijf({ kop: '#cdbfa6', borst: '#a67c70', rug: '#a8786a', flank: '#ad877a', stuit: '#1f2022' }),
      vlek: [
        [KRUINA, '#f6eed6', 4, 1],
        [GROEN, (x, y) => mix(hex('#2f6a4c'), hex('#1f3a34'), klem((x - 220) / 90)), 5, 1],
        [BORST28, '#a67c70', 6, 1],
        [ZIJA, '#ad877a', 8, 0.95],
        [WITF, '#f7f4ec', 5, 1],
        [KONT28, '#1f2022', 4, 1]
      ],
      na: (c, e) => {
        golfjes(c, FLANK, '#7a5348', 1500, 0.4);
        // fijne zwarte spikkels op wang en hals
        for (let i = 0; i < 900; i++) {
          const x = rr(176, 296),
            y = rr(196, 350);
          if (!e.M || e.M.in(x, y) < 0.5 || stuk(GROEN)(x, y) || stuk(KRUINA)(x, y)) continue;
          pluk(c, x, y, 0.9 + rr(-0.4, 0.4), rr(6, 10), hex('#4a433b'), 0.55, 1.4, 4, 0.2);
        }
      },
      over: c => {
        zijde28(c, '#b08a7d', '#7d564a', 0.34);
        schouder28(c, [
          ['#a87a6b', '#8f6456', '#e6d6cc'],
          ['#3a3a3b', '#2a2a2c', '#f1efe8']
        ]);
      },
      borstel: '#d8ccb4',
      oog: { om: '#2c4a3c', iris: '#2c1a14', ring: '#4c6a56' }
    },
    v: gevlekt({
      kop: '#c3b8a4',
      kruin: '#7d7262',
      borst: '#b9835f',
      rug: '#74604c',
      flank: '#c08a62',
      stuit: '#83705c',
      donker: '#5c4a3a',
      licht: '#d8b694',
      dek: '#6e5c4a',
      spiegel: '#4b5a50',
      snavel: ['#8ea2b0', '#61778a'],
      ondersnavel: ['#8ea2b0', '#61778a'],
      punt: '#1c1e22',
      onderpunt: '#1c1e22',
      oa: 0.4,
      iris: '#2c1a14',
      maat: 24
    })
  };
  void spiegelw;
}
