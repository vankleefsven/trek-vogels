// Tiende groep, op de heide: paapje, roodborsttapuit, veldleeuwerik, geelgors en kraanvogel.
// Achtergrond: bloeiende heide met een ven, berken en dennen in de verte, ver uit focus.
function hei(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.5;
  zaad = 53;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#dfe7e2'],
    [0.5, '#f1ead8'],
    [1, '#f0dcc4']
  ]);
  const zon = c.createRadialGradient(B * 0.24, h * 0.42, 0, B * 0.24, h * 0.42, B * 0.6);
  zon.addColorStop(0, 'rgba(255,248,226,.95)');
  zon.addColorStop(1, 'rgba(255,248,226,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h);
  c.filter = `blur(${20 * s}px)`;
  for (let i = 0; i < 14; i++) {
    c.fillStyle = `rgba(255,254,248,${rr(0.2, 0.5)})`;
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, rr(20, 220) * s, rr(60, 160) * s, rr(8, 22) * s, 0, 0, 7);
    c.fill();
  }
  // bosrand met dennen en berken
  c.filter = `blur(${9 * s}px)`;
  for (let i = 0; i < 90; i++) {
    const x = rr(-40, 840),
      g = 26 + 26 * Math.sin(x * 0.012 + 1) + 14 * Math.sin(x * 0.031);
    c.fillStyle = css(hex(['#93a088', '#7f9080', '#a8ad8c', '#8a9a7c'][(R() * 4) | 0]), rr(0.25, 0.55));
    c.beginPath();
    c.ellipse(x * s, h - g * rr(0.3, 1) * s, rr(14, 40) * s, rr(16, 40) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = `blur(${4.5 * s}px)`;
  for (const [x, l] of [
    [596, 150],
    [624, 176],
    [668, 138],
    [120, 104]
  ]) {
    c.strokeStyle = 'rgba(238,232,218,.75)';
    c.lineWidth = 6 * s;
    c.beginPath();
    c.moveTo(x * s, h);
    c.quadraticCurveTo((x + 5) * s, h - l * 0.5 * s, (x + rr(-8, 8)) * s, h - l * s);
    c.stroke();
    for (let i = 0; i < 40; i++) {
      const t = rr(0.35, 1.06);
      c.fillStyle = css(hex(['#b3b47c', '#9fab72', '#c9bd84'][(R() * 3) | 0]), rr(0.2, 0.45));
      c.beginPath();
      c.ellipse((x + rr(-30, 30) * (1.25 - t * 0.7)) * s, h - l * t * s, rr(7, 16) * s, rr(8, 18) * s, 0, 0, 7);
      c.fill();
    }
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#c3a9a8'],
    [0.3, '#b092a0'],
    [1, '#8a7168']
  ]);
  c.save();
  c.beginPath();
  c.rect(0, h, B, H2);
  c.clip();
  // ven
  c.filter = `blur(${6 * s}px)`;
  for (const [x, y, a, b] of [
    [250, 26, 210, 11],
    [330, 40, 150, 9]
  ]) {
    c.fillStyle = 'rgba(214,226,224,.9)';
    c.beginPath();
    c.ellipse(x * s, h + y * s, a * s, b * s, 0, 0, 7);
    c.fill();
  }
  // pollen heide en pijpenstrootje
  for (let i = 0; i < 330; i++) {
    const t = R() ** 1.25,
      y = h + (18 + t * 360) * s;
    if (y < h + 58 * s && R() < 0.7) continue;
    c.filter = `blur(${(4 + t * 7) * s}px)`;
    c.fillStyle = css(hex(['#b68aa6', '#a0748f', '#c49cb2', '#8d8a62', '#cdb98c', '#93705f', '#b893a0'][(R() * 7) | 0]), rr(0.2, 0.5));
    c.beginPath();
    c.ellipse(rr(-30, 830) * s, y, (18 + t * 70) * rr(0.6, 1.2) * s, (5 + t * 22) * rr(0.6, 1.1) * s, 0, 0, 7);
    c.fill();
  }
  c.restore();
  c.filter = `blur(${5 * s}px)`;
  c.fillStyle = 'rgba(120,112,86,.36)';
  c.fillRect(-20, h - 3 * s, B + 40, 8 * s);
  c.filter = 'none';
  vul(0, H2, [
    [0, 'rgba(255,250,236,.16)'],
    [0.6, 'rgba(255,250,236,.05)'],
    [1, 'rgba(70,46,40,.14)']
  ]);
  return k;
}
// scherpe struikheide: dunne houtige steeltjes met paarse klokjes
const struikhei = (c, x, y, h, n = 7, wijd = 60) => {
  for (let i = 0; i < n; i++) {
    const f = n > 1 ? i / (n - 1) - 0.5 : 0,
      l = h * rr(0.72, 1.05) * (1 - Math.abs(f) * 0.3),
      top = [x + f * wijd * 2 + rr(-8, 8), y - l],
      P = [[x + f * 16, y], [x + f * wijd * 0.7, y - l * 0.5], top],
      u = lijn(P, 0, 30);
    buis(c, P, 3, 1.3, hex('#7d5f4c'));
    u.forEach(([a, b], j) => {
      const t = j / (u.length - 1);
      if (t < 0.18) return;
      if (t < 0.6 || j % 3 === 0)
        for (const z of [-1, 1]) pluk(c, a, b, -1.57 + z * 0.7, rr(5, 9), hex(R() < 0.5 ? '#7c8a4e' : '#94985a'), 0.8, 0.5, 3, 0.3);
      if (t > 0.42)
        for (let q = 0; q < 2; q++) {
          const kl = hex(['#b0719a', '#c58fb2', '#9a5b85', '#d6a9c4'][(R() * 4) | 0]),
            px = a + rr(-6, 6) * (1.3 - t * 0.6),
            py = b + rr(-3, 3);
          c.fillStyle = css(kl.map(v => v * 0.72));
          c.beginPath();
          c.ellipse(px, py + 1, 2.9, 3.6, 0, 0, 7);
          c.fill();
          c.fillStyle = css(kl);
          c.beginPath();
          c.ellipse(px - 0.5, py, 2.4, 3, 0, 0, 7);
          c.fill();
        }
    });
  }
};
// veenpluis: steeltje met een wit pluisje
const veenpluis = (c, x, y, h, s = 0) => {
  buis(
    c,
    [
      [x, y],
      [x + s * 0.4, y - h * 0.5],
      [x + s, y - h]
    ],
    2.6,
    1.7,
    hex('#93a05e')
  );
  for (let i = 0; i < 170; i++) {
    const a = rr(0, 6.28),
      r = Math.sqrt(R()) * 11;
    pluk(
      c,
      x + s + Math.cos(a) * r * 0.8,
      y - h + Math.sin(a) * r,
      1.2 + rr(-1.4, 1.4),
      rr(9, 19),
      R() < 0.8 ? [252, 250, 243] : [214, 206, 190],
      0.6,
      0.6,
      4,
      0.5
    );
  }
};
// zandbult met steentjes, wortels en een graspol
function zandbult(c, P) {
  const u = lijn(P, 0, 30),
    y0 = Math.min(...P.map(p => p[1]));
  c.save();
  c.beginPath();
  c.moveTo(-20, 800);
  u.forEach(p => c.lineTo(...p));
  c.lineTo(820, 800);
  c.closePath();
  const g = c.createLinearGradient(0, y0, 0, 780);
  g.addColorStop(0, '#dcc69c');
  g.addColorStop(0.3, '#bda47b');
  g.addColorStop(1, '#8a7455');
  c.fillStyle = g;
  c.shadowColor = 'rgba(60,40,26,.4)';
  c.shadowBlur = 6 * K;
  c.fill();
  c.shadowColor = 'transparent';
  c.clip();
  for (let i = 0; i < 2600; i++) {
    c.fillStyle = css(hex(['#f0dfba', '#7f6a4c', '#b49a70', '#665238'][(R() * 4) | 0]), rr(0.12, 0.45));
    c.beginPath();
    c.ellipse(rr(-10, 810), rr(y0, 780), rr(0.6, 3.4), rr(0.5, 1.7), 0, 0, 7);
    c.fill();
  }
  for (let i = 0; i < 34; i++) {
    const x = rr(0, 800),
      y = rr(y0 + 14, 770),
      r = rr(3, 9),
      k = hex(['#a99c8b', '#c6b8a2', '#8d7f70'][(R() * 3) | 0]);
    c.fillStyle = 'rgba(70,50,32,.4)';
    c.beginPath();
    c.ellipse(x + 1, y + r * 0.4, r * 1.1, r * 0.55, 0, 0, 7);
    c.fill();
    const q = c.createLinearGradient(0, y - r * 0.6, 0, y + r * 0.6);
    q.addColorStop(0, css(mix(k, [255, 250, 236], 0.4)));
    q.addColorStop(1, css(k.map(v => v * 0.7)));
    c.fillStyle = q;
    c.beginPath();
    c.ellipse(x, y, r, r * 0.6, 0, 0, 7);
    c.fill();
  }
  c.restore();
}
{
  const B8 = SOORT.blauwborst,
    HM = SOORT.heggenmus,
    HEITAK = c => {
      tak(
        c,
        [
          [-20, 676],
          [130, 640],
          [310, 616],
          [520, 626],
          [820, 580]
        ],
        28,
        18,
        hex('#7d6a5a'),
        { knoop: [0.3, 0.62], mos: ['#b6b896', '#cfcfb0'], grens: 0.9 }
      );
      tak(
        c,
        [
          [560, 622],
          [640, 560],
          [700, 470]
        ],
        10,
        4,
        hex('#7d6a5a')
      );
      tak(
        c,
        [
          [96, 648],
          [60, 580],
          [52, 500]
        ],
        9,
        4,
        hex('#7d6a5a')
      );
    },
    HEIVOOR = c => {
      struikhei(c, 90, 790, 176, 8, 62);
      struikhei(c, 700, 790, 206, 9, 70);
      struikhei(c, 400, 800, 96, 7, 70);
      struikhei(c, 560, 800, 120, 6, 50);
      struikhei(c, 236, 800, 112, 6, 50);
    },
    chat = o => ({
      dons: o.dons || 0.96,
      veld: deelveld({ kruin: o.rug, nek: o.rug, rug: o.rug, stuit: o.stuit || o.rug, keel: o.keel, borst: o.borst, flank: o.flank, buik: o.buik }),
      vlek: o.vlek || [],
      na: (c, e) => {
        if (o.na) o.na(c, e);
      },
      over: (c, e) => {
        strepen(c, e, {
          vak: [o.x0 || 150, 74, 480, 440],
          n: o.rn || 150,
          kl: o.streep,
          lang: 15,
          a: o.sa || 0.5,
          dik: 3,
          waar: (x, y) => e.buiten(x, y) && (y < 50 + x * 0.62 || x > 390) && !(o.kaal && o.kaal(x, y))
        });
        if (o.wit)
          for (let i = 0; i < 170; i++) {
            const t = R();
            pluk(c, 306 + t * 44 + rr(-9, 9), 272 + t * 44 + rr(-9, 9), 0.86, rr(12, 20), hex(o.wit), 0.72, 0.8, 4, 0.2);
          }
        if (o.over) o.over(c, e);
      },
      onder: o.onder || o.buik,
      snavel: o.snavel || ['#38322f', '#181515'],
      ondersnavel: o.ondersnavel,
      borstel: o.borstel || o.streep,
      oog: { iris: '#2a1a12', om: o.om || o.streep, ring: o.ring || '#8d7a66', ringa: 0.5 },
      poot: o.poot || '#2b2626',
      wingschaduw: 0.4,
      w: gewoon(o.dek, o.slag, o.rand, { hand: { links: o.slag, rechts: '#1d1816', rand: o.rand, randdik: 0.16 } }),
      staart: o.staart,
      mondhoek: o.mondhoek
    }),
    lijntje = (c, P, w, n, kl, a = 0.8, l = 10) => {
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

  Object.assign(SOORT, {
    paapje: {
      ...B8,
      decor: hei,
      romp: B8.romp,
      oog: [190, 142, 10.4],
      staart: { van: [444, 456], naar: [604, 600], dik: 1 },
      wdik: 1.36,
      vleugel: [
        [230, 264],
        [492, 514]
      ],
      poten: [
        [
          [322, 498],
          [312, 602]
        ],
        [
          [280, 486],
          [252, 606]
        ]
      ],
      zit: HEITAK,
      voor: HEIVOOR,
      kleed: {}
    },
    tapuit: {
      ...B8,
      decor: hei,
      romp: slank(B8.romp, 1.05),
      oog: [190, 142, 10.6],
      staart: { van: [444, 456], naar: [600, 604], dik: 1 },
      wdik: 1.36,
      vleugel: [
        [230, 264],
        [480, 506]
      ],
      poten: [
        [
          [322, 502],
          [312, 602]
        ],
        [
          [280, 490],
          [252, 606]
        ]
      ],
      zit: HEITAK,
      voor: HEIVOOR,
      kleed: {}
    },
    leeuwerik: {
      ...HM,
      decor: hei,
      oog: [190, 144, 10],
      schuif: [0, 10],
      boven: [
        [92, 172],
        [108, 159],
        [130, 149],
        [150, 144],
        [156, 156],
        [152, 168],
        [118, 171.5]
      ],
      beneden: [
        [97, 174],
        [118, 172.4],
        [152, 167.4],
        [153, 178],
        [134, 183],
        [112, 179.6]
      ],
      mond: [
        [93, 173],
        [118, 172],
        [157, 165]
      ],
      basis: [150, 146, 183],
      vleugel: [
        [230, 266],
        [516, 526]
      ],
      staart: { van: [456, 466], naar: [664, 654], dik: 1 },
      poten: [
        [
          [330, 508],
          [310, 628]
        ],
        [
          [284, 495],
          [246, 632]
        ]
      ],
      pootw: 8.4,
      zit: c => {
        zandbult(c, [
          [-20, 676],
          [160, 636],
          [330, 614],
          [520, 632],
          [820, 672]
        ]);
        gras(
          c,
          [
            [600, 800, 690, 40, 150],
            [-10, 90, 690, 24, 120]
          ],
          ['#b7ad72', '#9aa35c', '#cbbd86']
        );
      },
      voor: c => {
        struikhei(c, 716, 790, 150, 8, 60);
        struikhei(c, 60, 790, 130, 7, 50);
        gras(
          c,
          [
            [380, 560, 782, 26, 70],
            [120, 240, 782, 18, 60]
          ],
          ['#b7ad72', '#9aa35c', '#cbbd86']
        );
      },
      kleed: {}
    },
    geelgors: {
      ...HM,
      decor: hei,
      romp: slank(HM.romp, 0.95),
      oog: [190, 144, 9.6],
      boven: [
        [98, 172],
        [112, 158],
        [132, 150],
        [150, 147],
        [156, 158],
        [152, 169],
        [122, 171]
      ],
      beneden: [
        [101, 174],
        [122, 172],
        [152, 168.4],
        [153, 181],
        [136, 186],
        [114, 181]
      ],
      mond: [
        [99, 173.4],
        [122, 171.6],
        [140, 172.6],
        [157, 164]
      ],
      basis: [150, 149, 186],
      vleugel: [
        [230, 266],
        [486, 510]
      ],
      staart: { van: [456, 468], naar: [682, 680], vork: 1, dik: 1.02 },
      poten: [
        [
          [330, 508],
          [314, 604]
        ],
        [
          [284, 495],
          [254, 608]
        ]
      ],
      pootw: 8,
      zit: HEITAK,
      voor: HEIVOOR,
      kleed: {}
    }
  });

  /* ---------- paapje ---------- */
  const BRAUWP = [
      [150, 128],
      [170, 116],
      [200, 110],
      [232, 118],
      [262, 144],
      [276, 172],
      [262, 172],
      [238, 146],
      [206, 128],
      [178, 128],
      [156, 142]
    ],
    MASKP = [
      [150, 142],
      [178, 130],
      [206, 130],
      [236, 146],
      [260, 174],
      [252, 196],
      [222, 204],
      [188, 190],
      [158, 168]
    ],
    BAARDP = [
      [150, 166],
      [184, 188],
      [218, 204],
      [250, 196],
      [262, 206],
      [240, 224],
      [204, 224],
      [168, 204],
      [148, 182]
    ],
    BORSTP = [
      [134, 184],
      [168, 204],
      [204, 224],
      [240, 224],
      [256, 250],
      [254, 320],
      [238, 384],
      [200, 400],
      [156, 344],
      [134, 270]
    ],
    paap = o =>
      chat({
        rug: o.rug,
        streep: o.streep,
        keel: o.borst,
        borst: o.borst,
        flank: o.flank,
        buik: o.buik,
        dek: o.dek,
        slag: o.slag,
        rand: o.rand,
        wit: o.wit,
        om: o.masker,
        stuit: o.stuit,
        rn: o.rn || 190,
        sa: 0.62,
        dons: o.dons,
        vlek: [
          [BORSTP, o.borst, 9, 0.85],
          [MASKP, o.masker, 3, o.ma || 1],
          [BRAUWP, o.brauw, 2.4],
          [BAARDP, o.brauw, 3]
        ],
        kaal: (x, y) => x < 266 && y > 104 + (x - 150) * 0.1 && y < 236,
        staart: {
          kl: '#3b3029',
          buiten: '#4a3d33',
          rand: '#8a7660',
          kleurT: t => (t + rr(-0.03, 0.03) < 0.5 ? hex('#efe9dc') : null),
          buitenT: t => (t + rr(-0.03, 0.03) < 0.58 ? hex('#f6f1e6') : null)
        },
        over: o.over,
        mondhoek: o.mondhoek,
        na: (c, e) => {
          lijntje(
            c,
            [
              [154, 134],
              [186, 119],
              [220, 120],
              [254, 146],
              [270, 168]
            ],
            5,
            260,
            o.brauw,
            0.7,
            11
          );
        }
      });
  Object.assign(SOORT.paapje.kleed, {
    m: paap({
      rug: '#8f7352',
      streep: '#33271d',
      masker: '#2f2722',
      brauw: '#f7f1e4',
      borst: '#e0a064',
      flank: '#eccfa4',
      buik: '#f7eedd',
      dek: '#6b5540',
      slag: '#3d3128',
      rand: '#c0a078',
      wit: '#f7f3ea',
      stuit: '#b18a5e'
    }),
    v: paap({
      rug: '#a08562',
      streep: '#4a3a2b',
      masker: '#8a7051',
      ma: 0.8,
      brauw: '#efe0c0',
      borst: '#e2bd8c',
      flank: '#efdab8',
      buik: '#f7efdf',
      dek: '#806a50',
      slag: '#4b3e32',
      rand: '#cfb48c',
      stuit: '#b59668'
    }),
    j: paap({
      rug: '#94785a',
      streep: '#44352a',
      masker: '#8b7256',
      ma: 0.7,
      brauw: '#ead8b4',
      borst: '#e0c094',
      flank: '#ecd8b6',
      buik: '#f5ecda',
      dek: '#7a644c',
      slag: '#4a3d31',
      rand: '#dcc090',
      stuit: '#ad8f66',
      dons: 1.06,
      mondhoek: '#ecc98a',
      over: (c, e) => {
        druppels(c, e, {
          vak: [140, 220, 300, 420],
          n: 90,
          kl: '#f3e2bf',
          rand: '#8a6a48',
          los: () => 17,
          maat: () => 6.4,
          waar: (x, y) => x < 292 - (400 - y) * 0.2 && e.buiten(x, y)
        });
        druppels(c, e, {
          vak: [200, 84, 470, 430],
          n: 150,
          kl: '#eed9b0',
          rand: '#4a382a',
          los: () => 17,
          maat: () => 6,
          waar: (x, y) => e.buiten(x, y) && y < 40 + x * 0.6 && !(x < 278 && y > 104)
        });
      }
    })
  });

  /* ---------- roodborsttapuit ---------- */
  const KOPT = [
      [134, 170],
      [148, 112],
      [178, 84],
      [214, 76],
      [252, 90],
      [276, 124],
      [286, 160],
      [268, 186],
      [244, 206],
      [214, 222],
      [176, 226],
      [140, 214]
    ],
    HALST = [
      [222, 222],
      [252, 202],
      [280, 178],
      [300, 186],
      [306, 222],
      [290, 254],
      [260, 272],
      [232, 262]
    ],
    BORSTT = [
      [132, 212],
      [170, 226],
      [216, 224],
      [236, 262],
      [264, 280],
      [268, 330],
      [252, 392],
      [206, 412],
      [160, 360],
      [134, 290]
    ],
    tap = o =>
      chat({
        rug: o.rug,
        streep: o.streep,
        keel: o.borst,
        borst: o.borst,
        flank: o.flank,
        buik: o.buik,
        dek: o.dek,
        slag: o.slag,
        rand: o.rand,
        wit: o.wit,
        om: o.kop,
        stuit: o.stuit,
        rn: 170,
        sa: 0.6,
        dons: o.dons,
        mondhoek: o.mondhoek,
        borstel: o.kop,
        ring: o.ring,
        vlek: [
          [BORSTT, o.borst, 9, 0.9],
          [KOPT, o.kop, o.kz || 3, o.ka || 1],
          [HALST, o.hals, o.hz || 5, o.ha || 1]
        ],
        kaal: (x, y) => x < 306 && y > 72 && y < 270 && !(o.ks && y < 170),
        staart: { kl: '#2f2723', buiten: '#3a302a', rand: '#6d5b4a' },
        over: o.over,
        na: o.na
      });
  Object.assign(SOORT.tapuit.kleed, {
    m: tap({
      rug: '#4a3a2e',
      streep: '#1d1714',
      kop: '#1c191a',
      hals: '#f6f2e8',
      borst: '#cf6a34',
      flank: '#e0a06a',
      buik: '#f1e0c6',
      dek: '#3f342c',
      slag: '#2b2420',
      rand: '#8d7356',
      wit: '#f7f3ea',
      stuit: '#c9b698'
    }),
    v: tap({
      rug: '#7d644b',
      streep: '#33281f',
      kop: '#54412f',
      ka: 0.9,
      kz: 6,
      hals: '#c9ae84',
      hz: 11,
      ha: 0.7,
      borst: '#cd8552',
      flank: '#deae7e',
      buik: '#efdfc6',
      dek: '#5b4a3b',
      slag: '#382e27',
      rand: '#a98d69',
      wit: '#ebe2d0',
      stuit: '#a4855e',
      ks: 1
    }),
    j: tap({
      rug: '#7f6850',
      streep: '#3b2f25',
      kop: '#75604a',
      ka: 0.8,
      kz: 9,
      hals: '#a48a68',
      hz: 12,
      ha: 0.5,
      borst: '#c89b6c',
      flank: '#dcbc92',
      buik: '#efe2ca',
      dek: '#6a5744',
      slag: '#3f342b',
      rand: '#c39f70',
      stuit: '#a4855e',
      ks: 1,
      dons: 1.1,
      mondhoek: '#ecc27a',
      over: (c, e) => {
        druppels(c, e, {
          vak: [136, 84, 470, 440],
          n: 330,
          kl: '#e4c594',
          rand: '#3f3024',
          los: (x, y) => (y < 190 && x < 280 ? 11 : 16),
          maat: (x, y) => (y < 190 && x < 280 ? 4.6 : 7),
          waar: (x, y) => e.buiten(x, y) && y < 330 + (x < 300 ? 60 : 0) && Math.hypot(x - 190, y - 142) > 19 && !(x < 166 && y > 144 && y < 184)
        });
      }
    })
  });

  /* ---------- veldleeuwerik ---------- */
  const BORSTL = [
      [136, 190],
      [176, 204],
      [222, 214],
      [262, 236],
      [262, 290],
      [246, 340],
      [206, 352],
      [164, 330],
      [140, 270]
    ],
    leeuw = o => ({
      dons: 0.96,
      veld: deelveld({ kruin: o.kruin, nek: o.rug, rug: o.rug, keel: o.keel, borst: o.borst, flank: o.flank, buik: o.buik }),
      vlek: [
        [
          [
            [152, 166],
            [186, 160],
            [226, 164],
            [250, 186],
            [236, 206],
            [196, 204],
            [160, 188]
          ],
          o.wang,
          7,
          0.7
        ]
      ],
      na: (c, e) => {
        lijntje(
          c,
          [
            [152, 146],
            [174, 130],
            [204, 122],
            [240, 134],
            [266, 162]
          ],
          4.6,
          260,
          o.brauw,
          0.75,
          11
        );
        lijntje(
          c,
          [
            [204, 148],
            [228, 158],
            [250, 178]
          ],
          3,
          80,
          o.streep,
          0.5,
          9
        );
        lijntje(
          c,
          [
            [154, 174],
            [178, 188],
            [206, 200]
          ],
          2.6,
          90,
          o.streep,
          0.55,
          8
        );
        strepen7(c, BORSTL, { n: o.bn || 210, richting: e.richting, lang: 15, kl: o.streep, a: 0.62, br: 1.1 });
        strepen7(
          c,
          [
            [250, 300],
            [300, 420],
            [340, 490],
            [280, 480],
            [230, 410]
          ],
          { n: 46, richting: e.richting, lang: 20, kl: o.streep, a: 0.3, br: 0.9 }
        );
      },
      over: (c, e) => {
        if (!o.schub)
          strepen(c, e, {
            vak: [166, 78, 480, 440],
            n: 430,
            kl: o.streep,
            lang: 17,
            a: 0.62,
            dik: 3,
            waar: (x, y) => e.buiten(x, y) && (y < 46 + x * 0.62 || x > 390) && !(x < 262 && y > 122)
          });
        else
          druppels(c, e, {
            vak: [160, 80, 476, 450],
            n: 300,
            kl: '#f2deb4',
            rand: '#4a3726',
            los: (x, y) => (y < 150 ? 12 : 17),
            maat: (x, y) => (y < 150 ? 5 : 8),
            waar: (x, y) => e.buiten(x, y) && (y < 50 + x * 0.62 || x > 390) && !(x < 262 && y > 122)
          });
        strepen7(
          c,
          [
            [190, 214],
            [222, 222],
            [230, 250],
            [216, 290],
            [232, 330],
            [226, 356],
            [192, 338],
            [184, 262]
          ],
          { n: o.schub ? 26 : 46, richting: e.richting, lang: 15, kl: o.streep, a: 0.62, br: 1.1 }
        );
      },
      schild:
        o.kuif &&
        (c => {
          // kort kuifje op de achterkruin
          for (let i = 0; i < 26; i++) {
            const t = i / 25,
              x0 = 200 + t * 56,
              y0 = 93 + t * t * 20,
              h = -0.98 + t * 0.95,
              l = (24 + 22 * Math.sin(0.5 + t * 2.3)) * rr(0.84, 1.1);
            pen(c, [x0, y0], [x0 + Math.cos(h) * l, y0 + Math.sin(h) * l], 4, 4, {
              links: hex('#5b4632'),
              rechts: hex('#7a6145'),
              rand: hex('#c3a679'),
              randr: hex('#c3a679'),
              randdik: 0.5,
              punt: 0.25,
              spits: 1.1,
              schaduw: 0.2
            });
          }
        }),
      onder: o.buik,
      snavel: ['#8a7a68', '#54473a'],
      ondersnavel: ['#d3b698', '#a98a6e'],
      borstel: o.wang,
      oog: { iris: '#2c1c13', om: '#6b5640', ring: '#efe0c4', ringa: 0.8 },
      poot: '#c49a80',
      wingschaduw: 0.42,
      mondhoek: o.mondhoek,
      w: gewoon(o.dek, o.slag, o.rand, {
        midden: { links: '#5a4735', rechts: '#4c3b2c', rand: o.rand, randdik: 0.4 },
        tert: { links: '#5a4735', rechts: '#4c3b2c', rand: o.rand, randr: o.rand, randdik: 0.34 }
      }),
      staart: { kl: '#4a3b2e', buiten: '#f4eee0', rand: '#b79a74', kleurT: null }
    });
  Object.assign(SOORT.leeuwerik.kleed, {
    m: leeuw({
      kruin: '#a98a62',
      rug: '#b0926a',
      keel: '#f1e6cf',
      wang: '#b89566',
      borst: '#e6d0a8',
      flank: '#eddfc4',
      buik: '#f7f1e3',
      brauw: '#f1e3c6',
      streep: '#443323',
      dek: '#a1845e',
      slag: '#56463a',
      rand: '#dcc090',
      kuif: 1
    }),
    j: leeuw({
      kruin: '#a2845c',
      rug: '#a98a62',
      keel: '#f3ead6',
      wang: '#c0a074',
      borst: '#ebd8b4',
      flank: '#f1e5cd',
      buik: '#f8f2e5',
      brauw: '#f2e6cc',
      streep: '#5a4430',
      dek: '#98794f',
      slag: '#56463a',
      rand: '#ecd5a6',
      schub: 1,
      bn: 120,
      mondhoek: '#ecc98a'
    })
  });

  /* ---------- geelgors ---------- */
  const KOPG = [
      [132, 158],
      [146, 112],
      [176, 86],
      [214, 80],
      [252, 94],
      [278, 126],
      [286, 164],
      [272, 200],
      [240, 222],
      [200, 228],
      [160, 218],
      [136, 196]
    ],
    gors = o => ({
      dons: 0.98,
      veld: deelveld({ kruin: o.kop, nek: o.nek, rug: o.rug, stuit: o.stuit, keel: o.kop, borst: o.borst, flank: o.flank, buik: o.buik }),
      vlek: [[KOPG, o.kop, 7, o.ka || 1]],
      na: (c, e) => {
        lijntje(
          c,
          [
            [164, 112],
            [196, 96],
            [232, 100],
            [264, 132]
          ],
          4,
          o.kn || 130,
          o.kstreep,
          o.ksa || 0.5,
          11
        );
        lijntje(
          c,
          [
            [204, 142],
            [232, 150],
            [256, 174]
          ],
          3.2,
          o.kn || 110,
          o.kstreep,
          o.ksa || 0.5,
          10
        );
        lijntje(
          c,
          [
            [156, 182],
            [184, 200],
            [214, 206],
            [248, 190]
          ],
          3,
          o.kn || 100,
          o.kstreep,
          (o.ksa || 0.5) * 0.8,
          9
        );
        strepen7(
          c,
          [
            [138, 226],
            [200, 236],
            [262, 244],
            [272, 330],
            [240, 420],
            [176, 380],
            [146, 300]
          ],
          { n: o.bn, richting: e.richting, lang: 18, kl: o.bstreep, a: o.ba, br: 1.3 }
        );
        strepen7(
          c,
          [
            [240, 330],
            [300, 430],
            [380, 500],
            [300, 496],
            [236, 440]
          ],
          { n: 90, richting: e.richting, lang: 21, kl: o.fstreep, a: 0.5, br: 1 }
        );
      },
      over: (c, e) =>
        strepen(c, e, {
          vak: [240, 130, 480, 420],
          n: 270,
          kl: o.streep,
          lang: 21,
          a: 0.62,
          dik: 3,
          waar: (x, y) => e.buiten(x, y) && (y < 30 + x * 0.62 || x > 390) && x > 262
        }),
      onder: o.onder,
      snavel: ['#8d95a0', '#59606b'],
      ondersnavel: ['#a9b1ba', '#7d858f'],
      borstel: o.kop,
      oog: { iris: '#26180f', om: mixh(o.kop, '#3a2d18', 0.6), ring: o.kop, ringa: 0.6 },
      poot: '#c99a7e',
      wingschaduw: 0.42,
      w: gewoon(o.dek, '#4a3c30', o.rand, {
        midden: { links: '#4b3a2b', rechts: '#3f3024', rand: o.rand, randdik: 0.42 },
        tert: { links: '#473729', rechts: '#3a2d22', rand: '#b0713e', randr: '#b0713e', randdik: 0.4 },
        hand: { links: '#4a3c30', rechts: '#362b23', rand: '#c3b25a', randdik: 0.22 }
      }),
      staart: { kl: '#3f342c', buiten: '#f1ede2', rand: '#9d8762' }
    });
  Object.assign(SOORT.geelgors.kleed, {
    m: gors({
      kop: '#f0cb35',
      nek: '#c3a848',
      rug: '#9b6f43',
      stuit: '#b0633a',
      borst: '#d9a94a',
      flank: '#dfae5c',
      buik: '#f1d768',
      onder: '#f0dc86',
      kstreep: '#6d6238',
      ksa: 0.55,
      bstreep: '#b06a34',
      bn: 260,
      ba: 0.42,
      fstreep: '#9d5c34',
      streep: '#3a2a1e',
      dek: '#94673f',
      rand: '#d0a872'
    }),
    v: gors({
      kop: '#c9b565',
      ka: 0.85,
      nek: '#a99a64',
      rug: '#94744e',
      stuit: '#ac6a42',
      borst: '#dccb88',
      flank: '#e0cf98',
      buik: '#efe2a8',
      onder: '#efe3b2',
      kstreep: '#574b30',
      kn: 260,
      ksa: 0.62,
      bstreep: '#6d5533',
      bn: 260,
      ba: 0.55,
      fstreep: '#6d5033',
      streep: '#3a2c20',
      dek: '#8c6a46',
      rand: '#cdb084'
    }),
    j: gors({
      kop: '#b3a26c',
      ka: 0.8,
      nek: '#a08f68',
      rug: '#8f7352',
      stuit: '#b58560',
      borst: '#d8c798',
      flank: '#dccba4',
      buik: '#ebe0bc',
      onder: '#ebe1c2',
      kstreep: '#4a3e2b',
      kn: 330,
      ksa: 0.62,
      bstreep: '#54432e',
      bn: 380,
      ba: 0.6,
      fstreep: '#5b4530',
      streep: '#33271d',
      dek: '#86694a',
      rand: '#d3b98e'
    })
  });

  /* ---------- kraanvogel ---------- */
  const OO = SOORT.ooievaar,
    KR = OO.geo;
  SOORT.kraanvogel = {
    ...OO,
    decor: hei,
    ...snavelmaat(OO, [212, 110], 0.6),
    staart: { van: [530, 420], naar: [610, 468], dik: 1.6 },
    zit: c => {
      gras(c, [[-10, 810, 762, 180, 112]], ['#b7ad72', '#a39a5c', '#cbbd86', '#8f9a58']);
    },
    voet: (c, kl) => {
      stelt(
        c,
        [
          [470, 456],
          [488, 588],
          [470, 752]
        ],
        kl,
        14.6,
        { ver: 1, gras: 1 }
      );
      stelt(
        c,
        [
          [404, 456],
          [416, 592],
          [396, 758]
        ],
        kl,
        15.4,
        { gras: 1 }
      );
    },
    voor: c => {
      gras(
        c,
        [
          [-10, 810, 770, 170, 84],
          [340, 540, 768, 90, 90]
        ],
        ['#b7ad72', '#a39a5c', '#cbbd86', '#8f9a58']
      );
      struikhei(c, 84, 790, 170, 8, 58);
      struikhei(c, 716, 790, 150, 8, 58);
      for (const [x, h, s] of [
        [196, 168, -8],
        [236, 132, 10],
        [600, 176, 10],
        [566, 128, -6],
        [640, 118, 8]
      ])
        veenpluis(c, x, 786, h, s);
    },
    kleed: {}
  };
  const ZWH = [
      [196, 106],
      [206, 82],
      [226, 66],
      [240, 78],
      [232, 104],
      [238, 124],
      [262, 150],
      [272, 190],
      [284, 226],
      [262, 262],
      [242, 262],
      [238, 216],
      [240, 176],
      [236, 146],
      [214, 134],
      [202, 122]
    ],
    WITH = [
      [238, 104],
      [252, 92],
      [272, 92],
      [286, 112],
      [288, 152],
      [294, 200],
      [316, 236],
      [296, 246],
      [276, 226],
      [268, 188],
      [258, 150],
      [240, 124]
    ],
    ROOD = [
      [240, 60],
      [256, 58],
      [272, 70],
      [280, 86],
      [268, 90],
      [254, 82],
      [242, 74]
    ],
    kraan = o => ({
      dons: 1,
      veld: velden(KR, {
        kruin: o.kop,
        nek: o.nek,
        wang: o.kop,
        hals: o.hals,
        borst: o.lijf,
        rug: o.rug || o.lijf,
        flank: o.lijf,
        buik: o.lijf2,
        stuit: o.lijf
      }),
      vlek: o.vlek || [],
      snavel: o.snavel,
      punt: '#5c5a4c',
      oog: { iris: o.iris, om: o.om, ring: '#7b6d60', ringa: 0.5 },
      borstel: o.om,
      poot: o.poot,
      wingschaduw: 0.36,
      w: {
        ...gewoon(o.dek, '#6d6f70', o.rand, {
          hand: { links: '#3f3f42', rechts: '#28282b', rand: '#6d6f73', randdik: 0.16 },
          arm: { links: '#7f8283', rechts: '#5e6062', rand: o.rand, randdik: 0.2 }
        }),
        flank: 0
      },
      staart: { kl: '#7d7f80', rand: '#a4a6a5' },
      na: o.na,
      over: c => {
        dekveren(c, KR, {
          lang: 58,
          br: 14,
          rijen: 7,
          u: [-0.04, 0.6],
          v: [-34, 44],
          kl: () => {
            const k = mixs(o.dek, o.bruin, R() < o.bk ? rr(0.4, 0.9) : R() * 0.16);
            return [k, mixs(k, '#ffffff', 0.24), 0.16];
          }
        });
        if (o.sier)
          for (let i = 0; i < 26; i++) {
            const t = i / 25,
              x = 486 + t * 76 - (i % 3) * 16,
              y = 356 + t * 62;
            pen(c, [x, y], [x + 128 - t * 66 + rr(-14, 14), y + 84 + (i % 4) * 20 + rr(-10, 10)], -34 + rr(-8, 6), 11, {
              links: hex(i % 3 ? '#8b8e8f' : '#5d5f62'),
              rechts: hex(i % 3 ? '#77797b' : '#3f4043'),
              rand: hex('#b4b6b5'),
              randdik: 0.14,
              punt: 0.3,
              spits: 1.1,
              schaduw: 0.34
            });
          }
      }
    });
  Object.assign(SOORT.kraanvogel.kleed, {
    m: kraan({
      kop: '#232326',
      nek: '#f1efe8',
      hals: '#232326',
      lijf: '#a7abac',
      lijf2: '#9da1a2',
      dek: '#a3a7a8',
      bruin: '#96785c',
      bk: 0.14,
      rand: '#c6c9c8',
      vlek: [
        [ZWH, '#222225', 3],
        [WITH, '#f4f2ec', 3],
        [ROOD, '#a8392d', 3, 0.92]
      ],
      snavel: ['#a7a48c', '#7c7a66'],
      iris: '#c0482c',
      om: '#1c1b1d',
      poot: '#3a383a',
      sier: 1
    }),
    j: kraan({
      kop: '#b08a66',
      nek: '#ad8a68',
      hals: '#b19377',
      lijf: '#a9a69f',
      lijf2: '#aaa69c',
      dek: '#a19d95',
      bruin: '#a97c54',
      bk: 0.55,
      rand: '#c9bba6',
      snavel: ['#b59a82', '#8d7462'],
      iris: '#5a3c28',
      om: '#6d543e',
      poot: '#5b5450'
    })
  });
  SOORT.kraanvogel.kleed.k = {
    ...SOORT.kluut.kleed.k,
    vorm: {
      ...SOORT.kluut.kleed.k.vorm,
      boven: [
        [178, 326],
        [196, 306],
        [220, 289],
        [242, 276],
        [251, 284],
        [247, 299],
        [218, 311],
        [194, 322]
      ],
      beneden: [
        [180, 328],
        [196, 323],
        [218, 312.6],
        [247, 300],
        [250, 311],
        [232, 318],
        [208, 325],
        [190, 330]
      ],
      mond: [
        [179, 327],
        [196, 322.4],
        [218, 312],
        [258, 296]
      ],
      zit: c => {
        zandbult(c, [
          [-20, 690],
          [170, 664],
          [400, 648],
          [620, 656],
          [820, 676]
        ]);
        gras(
          c,
          [
            [-10, 160, 700, 40, 150],
            [600, 810, 700, 50, 170]
          ],
          ['#b7ad72', '#a39a5c', '#cbbd86', '#8f9a58']
        );
      },
      voor: c => {
        gras(
          c,
          [
            [-10, 200, 780, 40, 110],
            [540, 810, 780, 50, 120]
          ],
          ['#b7ad72', '#a39a5c', '#cbbd86', '#8f9a58']
        );
        struikhei(c, 730, 792, 150, 8, 52);
        veenpluis(c, 120, 786, 170, -10);
        veenpluis(c, 160, 786, 120, 8);
      }
    },
    dons: 1.7,
    veld: velden(SOORT.kluut.kleed.k.vorm.geo, {
      kruin: '#b06e3c',
      nek: '#a9683a',
      wang: '#cf9a64',
      hals: '#c98f5a',
      borst: '#dcae7c',
      rug: '#99592f',
      flank: '#d3a474',
      buik: '#e6cba6'
    }),
    na: null,
    snavel: ['#c99a80', '#9a6a58'],
    oog: { iris: '#20140e', om: '#6b4226', ring: '#e8cfae', ringa: 0.6 },
    borstel: '#b5743f',
    poot: '#a58a84'
  };
  Object.assign(HULP6, { gors10: gors, KOPG10: KOPG });
  Object.assign(HULP6, { paap10: paap, leeuw10: leeuw, lijntje10: lijntje });
}
