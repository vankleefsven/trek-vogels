// Eenenvijftigste groep, ver op zee: papegaaiduiker, kleine alk, ijsduiker, middelste jager en rosse franjepoot.
// Achtergrond: de open zee van groep vijfendertig, vroeg op een heldere dag, met een lage zon.
function vroegezee(B, H2) {
  const k = openzee(B, H2),
    c = k.getContext('2d'),
    s = B / 800;
  zaad = 5111;
  c.globalCompositeOperation = 'multiply';
  const g = c.createLinearGradient(0, 0, 0, H2);
  g.addColorStop(0, '#cfe3e6');
  g.addColorStop(0.5, '#fff0d8');
  g.addColorStop(0.54, '#c9e0de');
  g.addColorStop(1, '#a9c9cc');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.globalCompositeOperation = 'source-over';
  // zon links, met een glinsterend pad
  c.filter = `blur(${22 * s}px)`;
  const z = c.createRadialGradient(150 * s, 0.4 * H2, 0, 150 * s, 0.4 * H2, 270 * s);
  z.addColorStop(0, 'rgba(255,240,198,1)');
  z.addColorStop(0.3, 'rgba(255,232,190,.6)');
  z.addColorStop(1, 'rgba(255,228,196,0)');
  c.fillStyle = z;
  c.fillRect(0, 0, B, 0.53 * H2);
  c.filter = `blur(${2.6 * s}px)`;
  for (let i = 0; i < 90; i++) {
    const t = R();
    c.fillStyle = `rgba(255,244,214,${rr(0.2, 0.55)})`;
    c.beginPath();
    c.ellipse((150 + rr(-1, 1) * (20 + t * 120)) * s, H2 * (0.535 + t * 0.42), rr(10, 46) * (0.4 + t) * s, (1 + t * 3) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { ZEE35, auk35, HOOFD35, kopvorm28, maat39, duiker40, strepenlijn40, jager39, meeuwpoot, strandl9, fuutvorm40 } = HULP6,
    WE = SOORT.wildeeend,
    AL = SOORT.alk,
    ZM = SOORT.zilvermeeuw,
    SL = SOORT.strandloper,
    ZEE = { ...ZEE35, decor: vroegezee };
  Object.assign(SOORT, {
    papegaaiduiker: {
      ...AL,
      ...ZEE,
      romp: kopvorm28(WE.romp, [
        [
          [160, 226],
          [170, 226]
        ],
        [
          [174, 190],
          [180, 194]
        ],
        [
          [282, 178],
          [288, 174]
        ],
        [
          [302, 210],
          [322, 208]
        ],
        [
          [306, 248],
          [334, 252]
        ],
        [
          [300, 290],
          [330, 298]
        ]
      ]),
      oog: [232, 222, 9],
      boven: [
        [84, 284],
        [84, 262],
        [94, 234],
        [116, 210],
        [146, 196],
        [174, 196],
        [190, 210],
        [194, 240],
        [186, 264],
        [140, 275],
        [104, 283],
        [92, 291]
      ],
      beneden: [
        [96, 286],
        [140, 276],
        [186, 265],
        [186, 296],
        [164, 312],
        [130, 310],
        [106, 298]
      ],
      mond: [
        [86, 288],
        [140, 275.5],
        [196, 260]
      ],
      basis: [182, 200, 302],
      kleed: {}
    },
    kleinealk: {
      ...AL,
      ...ZEE,
      ...maat39(AL, [182, 250], 0.52, 0.94),
      romp: kopvorm28(WE.romp, [
        [
          [282, 178],
          [290, 178]
        ],
        [
          [302, 210],
          [318, 212]
        ],
        [
          [306, 248],
          [326, 254]
        ],
        [
          [300, 290],
          [322, 298]
        ]
      ]),
      kleed: {}
    },
    middelstejager: {
      ...ZM,
      ...maat39(ZM, [200, 236], 0.94, 1),
      decor: vroegezee,
      zit: SOORT.drieteenmeeuw.zit,
      ...meeuwpoot(1, 538),
      staartf: (c, S, q) => {
        const o = { links: q('#40352c'), rechts: q('#2f2722'), rand: q('#66574a'), randdik: 0.12, schaduw: 0.3, punt: 0.7, spits: 1.4 };
        for (const [e, b] of [
          [[712, 462], -3],
          [[718, 446], -5]
        ])
          pen(c, [560, 384], e, b, 14, o);
        // twee gedraaide lepels in het midden
        if (S.lang)
          for (const [e, b] of [
            [[780, 500], -7],
            [[790, 478], -9]
          ]) {
            pen(c, [580, 392], [e[0] - 30, e[1] - 14], b, 8, { ...o, punt: 0.5, spits: 1.4 });
            pen(c, [e[0] - 58, e[1] - 30], e, b * 0.3, 15, { ...o, punt: 0.55, spits: 0.7 });
          }
      },
      kleed: {}
    },
    rossefranjepoot: {
      ...SL,
      ...maat39(SL, [206, 238], 0.7, 0.96),
      decor: vroegezee,
      zit: () => {},
      voet: () => {},
      voor: c => {
        spiegel(c, 476, { lijf: [230, 640], midden: [420, 260] });
        zaad = 5131;
        for (let i = 0; i < 110; i++) {
          const y = rr(600, 780),
            x = rr(-10, 810);
          if (Math.sin(x * 0.016 + y * 0.05) < 0.25) continue;
          c.fillStyle = `rgba(250,252,250,${rr(0.2, 0.55)})`;
          c.beginPath();
          c.ellipse(x, y, rr(8, 30), rr(1, 3.2), rr(-0.06, 0.06), 0, 7);
          c.fill();
        }
      },
      kleed: {}
    }
  });
  // de ijsduiker heeft de bouw van de parelduiker, met een zwaardere snavel
  {
    const f = fuutvorm40(0.88, 1.34, ([x, y]) => [x, y]),
      V = SOORT.parelduiker,
      [bx, by] = V.boven.reduce((a, b) => (b[0] > a[0] ? b : a));
    SOORT.ijsduiker = { ...V, romp: f.romp, h: f.h, ...maat39(V, [bx, by + 10], 1.12, 1.36), decor: vroegezee, kleed: {} };
  }
  /* ---------- papegaaiduiker ---------- */
  const PP = SOORT.papegaaiduiker,
    GEZICHT = [
      [184, 222],
      [204, 200],
      [236, 194],
      [270, 206],
      [290, 236],
      [286, 270],
      [262, 298],
      [226, 306],
      [196, 300],
      [186, 262]
    ];
  const bek = o => c => {
    const boog = (x, kl, w, a = 1) => {
      c.strokeStyle = css(hex(kl), a);
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(x + 14, 186);
      c.quadraticCurveTo(x - 22, 250, x + 8, 320);
      c.stroke();
    };
    for (const P of [PP.boven, PP.beneden]) {
      c.save();
      pad(c, lijn(P, 1, 10));
      c.clip();
      c.globalAlpha = 0.94;
      // blauwgrijs vlak tegen de kop
      const g = c.createLinearGradient(130, 0, 200, 0);
      g.addColorStop(0, o.vlak);
      g.addColorStop(1, mixh(o.vlak, '#22262c', 0.4));
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(164, 180);
      c.quadraticCurveTo(130, 250, 156, 326);
      c.lineTo(220, 326);
      c.lineTo(220, 180);
      c.closePath();
      c.fill();
      c.globalAlpha = 1;
      boog(146, o.geel, 6.4);
      if (o.groef) {
        boog(126, o.groef, 3.4, 0.9);
        boog(108, o.groef, 3, 0.8);
      }
      boog(184, o.geel, 6, 0.95);
      c.restore();
    }
    // geel roosje in de mondhoek
    if (o.roos)
      for (let i = 0; i < 90; i++) {
        const a = R() * 6.283,
          r = Math.sqrt(R());
        c.fillStyle = css(hex(R() < 0.5 ? '#eda83a' : '#f0bf55'), 0.9);
        c.beginPath();
        c.arc(197 + Math.cos(a) * 8 * r, 264 + Math.sin(a) * 10 * r, 2.4, 0, 7);
        c.fill();
      }
    // grijs driehoekje boven het oog en een lijn erachter
    c.fillStyle = o.oogvlak;
    c.beginPath();
    c.moveTo(222, 211);
    c.lineTo(234, 198);
    c.lineTo(244, 212);
    c.closePath();
    c.fill();
    c.strokeStyle = o.oogvlak;
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(244, 226);
    c.quadraticCurveTo(266, 232, 282, 250);
    c.stroke();
  };
  const puffin = o => {
    const k = auk35({ kl: o.kl, snavel: o.snavel, schild: bek(o), vlek: [[GEZICHT, o.gezicht, 3, 1]] });
    k.borstel = o.gezicht;
    k.oog = { om: o.ring, iris: '#2a1a14', ring: o.ring, ringw: 2.6, ringa: 1 };
    return k;
  };
  Object.assign(PP.kleed, {
    m: puffin({
      kl: '#232226',
      gezicht: '#e9e6df',
      snavel: ['#e2582a', '#c23c1a'],
      vlak: '#5f6f7e',
      geel: '#efc95c',
      groef: '#f0b45a',
      roos: 1,
      ring: '#c9402a',
      oogvlak: '#5c6672'
    }),
    w: puffin({
      kl: '#29282b',
      gezicht: '#8d8b89',
      snavel: ['#c2673c', '#94482a'],
      vlak: '#4d5257',
      geel: '#a8906a',
      ring: '#5a4a46',
      oogvlak: '#46494e'
    })
  });
  /* ---------- kleine alk ---------- */
  const schouderlijnen = c => {
    // smalle witte streepjes op de schouder
    for (const [x, y] of [
      [424, 392],
      [452, 397],
      [480, 403],
      [508, 410]
    ])
      for (let i = 0; i < 26; i++) {
        const t = i / 25;
        pluk(c, x + t * 24, y + t * 20, 0.7 + rr(-0.05, 0.05), rr(9, 14), hex('#f6f4ec'), 0.9, 0.9, 3, 0.12);
      }
  };
  const stipje = c => {
    for (let i = 0; i < 26; i++) pluk(c, 218 + rr(-5, 5), 204 + rr(-2, 2), 0.1, rr(4, 6), hex('#f6f4ec'), 0.92, 0.7, 3, 0.2);
  };
  const kleintje = o => {
    const k = auk35(o),
      over = k.over;
    k.over = c => {
      over(c);
      schouderlijnen(c);
    };
    k.na = stipje;
    return k;
  };
  Object.assign(SOORT.kleinealk.kleed, {
    m: kleintje({
      kl: '#232225',
      snavel: ['#29282a', '#141315'],
      vlek: [
        [
          [
            [166, 270],
            [220, 270],
            [300, 280],
            [336, 310],
            [326, 360],
            [286, 392],
            [226, 404],
            [170, 392],
            [140, 350]
          ],
          '#262427',
          6,
          1
        ]
      ]
    }),
    w: kleintje({
      kl: '#29282b',
      snavel: ['#2c2b2d', '#161517'],
      winter: 1,
      vlek: [
        [
          [
            [286, 262],
            [316, 256],
            [342, 290],
            [338, 334],
            [312, 344],
            [296, 316]
          ],
          '#2c2a2d',
          7,
          0.94
        ]
      ]
    })
  });
  /* ---------- ijsduiker ---------- */
  const IJ = SOORT.ijsduiker,
    lap = P => P.map(IJ.h);
  // dambord over de hele rug
  const dambord = c => {
    zaad = 5141;
    for (let r = 0; r < 7; r++)
      for (let i = 0; i < 17 - r; i++) {
        const x = 304 + i * 20 + r * 9,
          y = 424 + r * 13 + i * 4.6 + Math.abs(i - 6) * 0.8,
          m = 1 - i * 0.03;
        c.save();
        c.translate(x, y);
        c.rotate(0.24);
        c.fillStyle = `rgba(248,246,240,${rr(0.84, 0.98)})`;
        c.fillRect(-5.6 * m, -3.6 * m, 11 * m, 7 * m);
        c.restore();
      }
  };
  Object.assign(IJ.kleed, {
    m: duiker40(IJ, {
      kruin: '#1f2224',
      wang: '#1f2325',
      nek: '#1d2223',
      hals: '#1c2122',
      borst: '#f5f2eb',
      effen: 1,
      rug: '#222226',
      flank: '#34343a',
      fl: '#222228',
      vr: '#46464e',
      snavel: ['#2a2a2e', '#141416'],
      oog: { om: '#4f2320', iris: '#b32a1c', ring: '#5a2a26' },
      vlek: [
        [
          lap([
            [176, 134],
            [200, 98],
            [240, 90],
            [272, 116],
            [284, 170],
            [282, 250],
            [286, 330],
            [270, 372],
            [226, 380],
            [200, 350],
            [196, 250],
            [184, 200]
          ]),
          (x, y) => mix(hex('#191c1e'), hex('#1f4a44'), klem(0.5 + Math.sin(x * 0.05 + y * 0.035) * 0.5) * 0.7),
          4,
          1
        ]
      ],
      na: c => {
        // halsband van witte streepjes
        const P = [];
        for (let i = 0; i < 11; i++) {
          const x = 215 + i * 5.9,
            y = 268 + Math.sin((i / 10) * 3.14) * 12;
          P.push(
            lap([
              [x, y],
              [x - 1, y + 20],
              [x - 1, y + 38]
            ])
          );
        }
        strepenlijn40(c, P, 1.7, 60, '#f8f6f0', 0.95);
      },
      over: dambord
    }),
    w: duiker40(IJ, {
      kruin: '#4f4a46',
      wang: '#6b6661',
      nek: '#524d49',
      hals: '#f7f4ec',
      borst: '#f9f6ef',
      effen: 1,
      rug: '#4a443f',
      flank: '#5a534c',
      fl: '#3d3833',
      vr: '#756c63',
      snavel: ['#a3a8aa', '#6a7074'],
      punt: '#4a4d50',
      oog: { om: '#5a3a32', iris: '#7d2f22', ring: '#efece4' },
      vlek: [
        [
          lap([
            [176, 134],
            [200, 98],
            [240, 90],
            [272, 116],
            [284, 170],
            [282, 240],
            [288, 330],
            [262, 336],
            [240, 330],
            [246, 290],
            [252, 240],
            [244, 180],
            [220, 160],
            [190, 156]
          ]),
          '#4d4844',
          6,
          0.96
        ],
        [
          lap([
            [182, 170],
            [206, 168],
            [230, 180],
            [240, 214],
            [244, 256],
            [228, 276],
            [240, 320],
            [250, 366],
            [230, 416],
            [206, 408],
            [198, 370],
            [200, 310],
            [196, 250],
            [188, 204]
          ]),
          '#f9f6ee',
          5,
          0.97
        ]
      ]
    })
  });
  /* ---------- middelste jager ---------- */
  const PETM = [
      [176, 246],
      [186, 204],
      [208, 180],
      [240, 170],
      [276, 184],
      [296, 212],
      [292, 242],
      [264, 244],
      [232, 246],
      [212, 262],
      [196, 262]
    ],
    BORSTB = [
      [212, 350],
      [250, 326],
      [306, 322],
      [350, 366],
      [340, 418],
      [286, 432],
      [232, 414]
    ];
  Object.assign(SOORT.middelstejager.kleed, {
    m: (() => {
      const k = jager39({
        rug: '#43382f',
        dek: '#3f342c',
        schub: '#3b3029',
        rand: '#64554a',
        arm: '#52463b',
        kop: '#efe6cf',
        nek: '#ecd9a4',
        hals: '#f1e9d4',
        borst: '#f1ece0',
        buik: '#f3efe5',
        licht: '#5f5246',
        n: 50
      });
      k.vlek = [[PETM, '#292320', 4, 1]];
      k.lang = 1;
      k.borstel = '#292320';
      k.snavel = ['#a88e76', '#7a6350'];
      k.punt = '#241f1c';
      k.na = (c, e) => {
        // geelwitte wang en een gebandeerde borst
        for (let i = 0; i < 300; i++) pluk(c, rr(226, 300), rr(254, 304), 0.9 + rr(-0.3, 0.3), rr(9, 16), hex('#ead391'), 0.45, 0.7, 3, 0.2);
        for (const n of [30, 24])
          bandjes(c, BORSTB, {
            kl: '#54463a',
            romp: SOORT.middelstejager.romp,
            n,
            stap: 17,
            br: 13,
            dik: 8,
            bol: 3,
            pijl: 2,
            richting: e.richting,
            a: 0.72
          });
      };
      k.w = {
        ...k.w,
        hand: () => ({ links: '#282220', rechts: '#1f1a18', rand: '#463b33', randdik: 0.12, kleurT: t => (t < 0.46 ? hex('#efe8da') : null) })
      };
      return k;
    })(),
    j: (() => {
      const k = jager39({
        rug: '#54463a',
        dek: '#4d4035',
        schub: '#41352b',
        rand: '#a58a6c',
        arm: '#8a7259',
        kop: '#7d6d5c',
        nek: '#83725f',
        hals: '#85745f',
        borst: '#8d7c67',
        buik: '#9a8a74',
        licht: '#b59d80',
        n: 260
      });
      k.snavel = ['#a3937f', '#7d6c5a'];
      k.punt = '#241f1c';
      const na = k.na;
      k.na = (c, e) => {
        na && na(c, e);
        bandjes(
          c,
          [
            [230, 350],
            [300, 340],
            [400, 420],
            [540, 440],
            [560, 470],
            [420, 480],
            [300, 460],
            [240, 420]
          ],
          { kl: '#5a4a3b', romp: SOORT.middelstejager.romp, n: 60, stap: 19, br: 14, dik: 7, bol: 3, pijl: 2, richting: e.richting, a: 0.5 }
        );
      };
      return k;
    })()
  });
  /* ---------- rosse franjepoot ---------- */
  const PETR = [
      [196, 236],
      [200, 206],
      [222, 180],
      [262, 167],
      [298, 182],
      [316, 214],
      [306, 232],
      [288, 208],
      [262, 196],
      [234, 198],
      [214, 214],
      [212, 240]
    ],
    WANGR = [
      [222, 214],
      [246, 202],
      [272, 206],
      [290, 226],
      [282, 248],
      [256, 254],
      [232, 246],
      [218, 230]
    ];
  const geelbek = c => {
    // gele snavel met een donkere punt
    for (const P of [SOORT.rossefranjepoot.boven, SOORT.rossefranjepoot.beneden]) {
      const x0 = Math.min(...P.map(p => p[0]));
      c.save();
      pad(c, lijn(P, 1, 10));
      c.clip();
      const g = c.createLinearGradient(x0, 0, x0 + 70, 0);
      g.addColorStop(0, '#1d1918');
      g.addColorStop(0.3, '#2a2320');
      g.addColorStop(0.5, 'rgba(226,170,58,.95)');
      g.addColorStop(1, 'rgba(236,186,76,.95)');
      c.fillStyle = g;
      c.fillRect(x0 - 4, 200, 160, 110);
      c.restore();
    }
  };
  Object.assign(SOORT.rossefranjepoot.kleed, {
    m: (() => {
      const k = strandl9({
        kruin: '#2a2523',
        nek: '#9a4526',
        wang: '#a34a28',
        hals: '#a84c29',
        borst: '#ad502c',
        rug: '#4a3a2c',
        flank: '#b05631',
        buik: '#a84c2a',
        dek: '#6d6a68',
        slag: '#3f3d3e',
        rand: '#c9c4ba',
        schub: '#2b2420',
        zoom: '#d9b27a',
        zd: 0.3,
        streep: '#5a2414',
        sn: 60,
        sa: 0.2,
        brauw: '#a34a28'
      });
      k.vlek = [
        [WANGR, '#f8f4ea', 4, 1],
        [PETR, '#262120', 4, 1]
      ];
      k.na = undefined;
      k.schild = geelbek;
      k.borstel = '#262120';
      return k;
    })(),
    w: (() => {
      const k = strandl9({
        kruin: '#f4f2ec',
        nek: '#c9ccce',
        wang: '#f8f6f0',
        hals: '#f6f4ee',
        borst: '#f6f4ee',
        rug: '#a3a9ae',
        flank: '#f3f1ea',
        buik: '#f8f6f0',
        dek: '#8d9398',
        slag: '#4a4e53',
        rand: '#e6e7e5',
        schub: '#a0a6ab',
        zoom: '#c6cacc',
        zd: 0.14,
        streep: '#8d9398',
        sn: 0,
        sa: 0.1,
        brauw: '#f8f6f0'
      });
      k.vlek = [
        [
          [
            [222, 218],
            [240, 210],
            [262, 214],
            [288, 230],
            [296, 246],
            [276, 250],
            [252, 238],
            [230, 236]
          ],
          '#28272a',
          4,
          0.96
        ],
        [
          [
            [262, 172],
            [288, 178],
            [312, 206],
            [318, 234],
            [300, 226],
            [286, 200]
          ],
          '#4a4a4d',
          7,
          0.8
        ]
      ];
      k.na = undefined;
      return k;
    })()
  });
}
