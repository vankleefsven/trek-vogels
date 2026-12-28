// Zesenveertigste groep, bijzonder op het water: mandarijneend, ijseend, witoogeend, kleine rietgans en roodhalsgans.
// Achtergrond: een parkvijver in de herfst, met goudgele bomen die in het water spiegelen.
function parkvijver(B, H2, lente) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = 0.42 * H2;
  zaad = 4603;
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, lente ? '#bcd6de' : '#dfe3d6');
  g.addColorStop(1, lente ? '#edf0da' : '#f3e4c0');
  c.fillStyle = g;
  c.fillRect(0, 0, B, h + 2);
  const KLEUR = lente
    ? ['#9dbb6a', '#86a95a', '#b4c97e', '#76995a', '#eec3cb', '#e3a9b6']
    : ['#d9a24a', '#c98a3c', '#e3bb62', '#a9a458', '#8f9a58', '#b8703a'];
  // boomkronen, met hun spiegelbeeld in het water
  const kronen = (spiegel, waas) => {
    c.filter = `blur(${waas * s}px)`;
    zaad = 4611;
    for (let i = 0; i < 170; i++) {
      const x = rr(-60, 860),
        q = 130 + 60 * Math.sin(x * 0.011) + 34 * Math.sin(x * 0.031),
        d = rr(0, 1) ** 0.8 * q,
        a = rr(16, 48),
        b = rr(12, 34),
        kl = hex(KLEUR[(R() * KLEUR.length) | 0]);
      c.fillStyle = css(spiegel ? mix(kl, [96, 118, 112], 0.36) : mix(kl, [240, 226, 190], 0.18), spiegel ? 0.34 : 0.5);
      c.beginPath();
      c.ellipse(x * s, spiegel ? h + d * 1.1 * s : h - d * s, a * s, b * (spiegel ? 1.3 : 1) * s, 0, 0, 7);
      c.fill();
    }
    c.filter = 'none';
  };
  kronen(0, 11);
  const w = c.createLinearGradient(0, h, 0, H2);
  w.addColorStop(0, lente ? '#a3b893' : '#a7a57e');
  w.addColorStop(0.3, '#8fa09a');
  w.addColorStop(1, '#5f7f84');
  c.fillStyle = w;
  c.fillRect(0, h, B, H2);
  c.save();
  c.beginPath();
  c.rect(0, h, B, H2);
  c.clip();
  kronen(1, 15);
  c.restore();
  // oever: een zachte donkere rand met gras
  c.filter = `blur(${6 * s}px)`;
  for (let i = 0; i < 130; i++) {
    c.fillStyle = css(hex(['#7d8450', '#94955a', '#6b7448'][(R() * 3) | 0]), rr(0.4, 0.8));
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + rr(-8, 5) * s, rr(12, 40) * s, rr(4, 11) * s, 0, 0, 7);
    c.fill();
  }
  // rimpels
  for (let i = 0; i < 150; i++) {
    const d = R();
    c.filter = `blur(${(2 + d * 3) * s}px)`;
    c.fillStyle = css(R() < 0.6 ? [238, 226, 188] : [74, 98, 100], rr(0.08, 0.3));
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + (16 + d * 330) * s, rr(24, 90) * (0.4 + d) * s, rr(1, 3.4) * (0.5 + d) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const {
      lijf,
      golfjes,
      spiegelw,
      FLANK,
      KLEINBEK,
      kopvorm28,
      kuif28,
      zijde28,
      schouder28,
      glans28,
      KOP28,
      KONT28,
      BORST28,
      ZEE35,
      grijs24,
      zwartg24,
      hals24,
      bek24,
      laag24,
      KRAAGR24,
      spikkel22,
      pennen22
    } = HULP6,
    WE = SOORT.wildeeend,
    GG = SOORT.grauwegans;
  // drijvende herfstbladeren
  const HERFST = [
    [84, 690, 0.4, '#d9983a'],
    [150, 742, 2.6, '#b8602e'],
    [664, 704, 1.2, '#e0b04a'],
    [742, 672, 2.2, '#c47a34'],
    [604, 752, 0.2, '#c99a3e'],
    [34, 640, 1.9, '#c98a3c']
  ];
  const drijfblad = (c, [x, y, h, kl]) => {
    c.save();
    c.translate(x, y);
    c.scale(1, 0.44);
    c.rotate(h);
    c.shadowColor = 'rgba(30,44,44,.4)';
    c.shadowBlur = 6 * K;
    c.shadowOffsetY = 3 * K;
    const l = 34,
      g = c.createLinearGradient(-l, 0, l, 0);
    g.addColorStop(0, css(hex(kl).map(v => v * 0.82)));
    g.addColorStop(1, css(mix(hex(kl), [255, 236, 180], 0.3)));
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-l, 0);
    c.bezierCurveTo(-l * 0.4, -l * 0.8, l * 0.5, -l * 0.6, l, 0);
    c.bezierCurveTo(l * 0.5, l * 0.6, -l * 0.4, l * 0.8, -l, 0);
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(96,56,24,.55)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-l * 1.3, 0);
    c.lineTo(l * 0.9, 0);
    for (let i = -2; i < 3; i++) {
      c.moveTo(i * 10, 0);
      c.lineTo(i * 10 + 10, -11);
      c.moveTo(i * 10, 0);
      c.lineTo(i * 10 + 10, 11);
    }
    c.stroke();
    c.restore();
  };
  const PARK = {
    decor: parkvijver,
    zit: c => {
      zaad = 77;
      rietkant(
        c,
        [
          [744, 180, 10, 18],
          [778, 260, 9, 8],
          [24, 270, 9, -10]
        ],
        520
      );
      rimpels(c, 440, 580, 60);
    },
    voor: c => {
      zaad = 78;
      spiegel(c, 562, { lijf: [176, 706], midden: [430, 300] });
      for (const b of HERFST) drijfblad(c, b);
    }
  };
  const FR = 0.88,
    FH = 0.78;
  Object.assign(SOORT, {
    mandarijneend: {
      ...WE,
      ...KLEINBEK(0.62),
      ...PARK,
      romp: kopvorm28(WE.romp, [
        [
          [246, 162],
          [248, 156]
        ],
        [
          [282, 178],
          [302, 178]
        ],
        [
          [302, 210],
          [342, 222]
        ],
        [
          [306, 248],
          [360, 276]
        ],
        [
          [300, 290],
          [330, 312]
        ]
      ]),
      kleed: {}
    },
    ijseend: {
      ...WE,
      ...KLEINBEK(0.62),
      ...ZEE35,
      staartf: (c, S, q) => {
        pennen22(c, S, q, [
          [630, 470, 734, 472, 13, 3, 0.9],
          [630, 462, 742, 456, 13, 2, 0.95],
          [630, 456, 738, 440, 13, 0]
        ]);
        if (S.pijl)
          pennen22(c, { staart: { kl: '#1f1d1f', rand: '#3f3b3d' } }, q, [
            [640, 452, 772, 338, 9, 14],
            [640, 446, 768, 296, 8, 18, 1.15]
          ]);
      },
      kleed: {}
    },
    witoogeend: {
      ...WE,
      ...KLEINBEK(0.86),
      ...PARK,
      romp: kopvorm28(WE.romp, [
        [
          [206, 166],
          [206, 162]
        ],
        [
          [246, 162],
          [246, 146]
        ],
        [
          [282, 178],
          [284, 168]
        ]
      ]),
      kleed: {}
    },
    kleinerietgans: {
      ...bek24(hals24({ ...GG, romp: GG.romp.map(([x, y]) => [x < 300 && y < 330 ? 238 + (x - 238) * 0.95 : x, y]) }, FR), 0.7, 0.82),
      ...PARK,
      kleed: {}
    },
    roodhalsgans: {
      ...bek24(hals24({ ...GG, romp: GG.romp.map(([x, y]) => [x < 300 && y < 330 ? 238 + (x - 238) * 1.02 : x, y]) }, FH), 0.44, 0.54),
      ...PARK,
      kleed: {}
    }
  });
  /* ---------- mandarijneend ---------- */
  const zeil = (c, x0, y0, x1, y1, bocht, b) => {
    pen(c, [x0, y0], [x1, y1], bocht, b, {
      links: hex('#e08a34'),
      rechts: hex('#c8702a'),
      rand: hex('#f6e6c8'),
      randr: hex('#3a2c3a'),
      randdik: 0.14,
      punt: 0.36,
      spits: 1.5,
      begin: 0.4,
      schaduw: 0.45,
      kleurT: t => (t > 0.9 ? hex('#b45a26') : null)
    });
  };
  Object.assign(SOORT.mandarijneend.kleed, {
    m: {
      dons: 0.86,
      veld: lijf({ kop: '#cc7a3a', borst: '#4b2549', rug: '#4a5650', flank: '#d9ab6c', stuit: '#5a5248' }),
      vlek: [
        [BORST28, glans28('#4b2349', '#2f1c40'), 4, 1],
        [KONT28, '#f4f0e6', 5, 1],
        // twee witte strepen achter de borst
        [
          [
            [266, 334],
            [286, 338],
            [288, 400],
            [264, 462],
            [228, 540],
            [208, 556],
            [206, 540],
            [238, 460],
            [260, 396]
          ],
          '#1f1b22',
          3,
          1
        ],
        [
          [
            [248, 336],
            [264, 336],
            [260, 398],
            [236, 462],
            [206, 540],
            [192, 540],
            [216, 460],
            [242, 394]
          ],
          '#f7f3ea',
          2,
          1
        ],
        [
          [
            [274, 346],
            [288, 350],
            [292, 404],
            [272, 466],
            [242, 540],
            [228, 540],
            [254, 462],
            [274, 402]
          ],
          '#f7f3ea',
          2,
          1
        ],
        // kruin: groen voorhoofd dat koperrood naar achteren loopt
        [
          [
            [172, 206],
            [186, 178],
            [212, 162],
            [250, 154],
            [304, 176],
            [344, 222],
            [362, 278],
            [340, 292],
            [306, 246],
            [266, 212],
            [220, 200],
            [184, 212]
          ],
          (x, y) => mix(hex('#2c5a48'), mix(hex('#8f3f22'), hex('#3a2a50'), klem((x - 310) / 40)), klem((x - 214) / 46)),
          3,
          1
        ],
        // brede witte wenkbrauw tot in de kuif
        [
          [
            [186, 214],
            [216, 200],
            [260, 208],
            [300, 240],
            [338, 288],
            [328, 304],
            [290, 276],
            [254, 250],
            [226, 240],
            [200, 238],
            [184, 232]
          ],
          '#faf6ec',
          3,
          1
        ]
      ],
      na: c => {
        golfjes(c, FLANK, '#8a5f34', 1500, 0.42);
        // oranje bakkebaarden
        for (let i = 0; i < 620; i++) {
          const t = R(),
            x = 192 + t * 104 + rr(-10, 10),
            y = 248 + t * 62 + rr(-16, 16) * (0.6 + t);
          pluk(c, x, y, 0.72 + rr(-0.14, 0.14), rr(20, 40), hex(['#c9632a', '#de8a44', '#efb072', '#b85222'][(R() * 4) | 0]), 0.85, 0.7, 4, 0.12);
        }
      },
      over: c => {
        zijde28(c, '#d9ab6c', '#8a5f34', 0.4);
        schouder28(
          c,
          [
            ['#3f4b46', '#2c3633', '#6b7a70'],
            ['#4b4a5e', '#33344a', '#74758e']
          ],
          8
        );
      },
      schild: c => {
        // de twee oranje zeilen op de rug
        zeil(c, 560, 446, 640, 296, -26, 40);
        zeil(c, 508, 448, 566, 286, -28, 44);
      },
      onder: '#f4f0e6',
      snavel: ['#dc4a34', '#b0301f'],
      punt: '#f0d9c4',
      borstel: '#c06a34',
      oog: { om: '#f4ecdc', iris: '#2b1a12', ring: '#f8f2e4' },
      wingschaduw: 0.34,
      w: spiegelw('#5b5f58', '#3f4440', '#8a8f86', '#2f6a78'),
      staart: { kl: '#4a4a44', rand: '#7d7a70', buiten: '#4a4a44' }
    },
    v: {
      dons: 0.9,
      veld: lijf({ kop: '#8d8d8b', borst: '#8f7f6c', rug: '#6f6557', flank: '#9b8a74', stuit: '#6b6154' }),
      vlek: [
        [KONT28, '#f1ece0', 6, 1],
        [
          [
            [168, 240],
            [196, 248],
            [222, 272],
            [222, 306],
            [196, 318],
            [176, 288]
          ],
          '#f1ece0',
          7,
          0.9
        ]
      ],
      na: (c, e) => {
        spikkel22(c, e, [150, 372, 330, 580], '#efe4cd', 150, 4.6, 0.85);
        // witte bril met een streep naar achteren
        for (let i = 0; i < 330; i++) {
          const t = R();
          if (t < 0.45) {
            const a = R() * 6.283;
            pluk(c, 216 + Math.cos(a) * 14.5, 222 + Math.sin(a) * 14, a + 1.57, rr(4, 8), hex('#fbf8f0'), 0.9, 0.7, 3, 0.2);
          } else pluk(c, 230 + (t - 0.45) * 96, 224 + (t - 0.45) * 42 + rr(-2, 2), 0.42, rr(8, 12), hex('#fbf8f0'), 0.85, 0.6, 3, 0.14);
        }
        kuif28(
          c,
          [
            [318, 236, 1.0],
            [334, 262, 1.1],
            [322, 292, 1.2]
          ],
          ['#7d7d7c', '#969694'],
          90
        );
      },
      over: c => {
        zijde28(c, '#9b8a74');
        zaad = 91;
        const inn = stuk(FLANK);
        for (let i = 0, j = 0; j < 60 && i < 900; i++) {
          const x = rr(250, 570),
            y = rr(462, 530);
          if (!inn(x, y)) continue;
          j++;
          for (let q = 0; q < 8; q++) pluk(c, x + rr(-4, 4), y + rr(-3, 3), 0.2, rr(8, 13), hex('#efe4cd'), 0.8, 1, 3, 0.2);
        }
        schouder28(
          c,
          [
            ['#6f6557', '#574e43', '#9b8f7e'],
            ['#776c5e', '#5d5448', '#a39786']
          ],
          9
        );
      },
      onder: '#f1ece0',
      snavel: ['#8a8482', '#5d5856'],
      punt: '#d9cfc6',
      borstel: '#f1ece0',
      oog: { om: '#fbf8f0', iris: '#2b1a12', ring: '#fbf8f0', ringa: 0.95 },
      wingschaduw: 0.34,
      w: spiegelw('#6f6557', '#544b40', '#9b8f7e', '#2f6a78'),
      staart: { kl: '#5b5246', rand: '#8a7f6f', buiten: '#5b5246' }
    }
  });
  /* ---------- ijseend ---------- */
  const IJ = SOORT.ijseend;
  Object.assign(IJ.kleed, {
    m: {
      dons: 0.88,
      veld: lijf({ kop: '#f4f1ea', borst: '#2c2523', rug: '#f1eee6', flank: '#eceae4', stuit: '#3a3230' }),
      vlek: [
        [BORST28, '#2b2422', 5, 1],
        [KONT28, '#f4f1ea', 5, 1],
        [
          [
            [172, 210],
            [198, 200],
            [232, 202],
            [250, 222],
            [246, 250],
            [220, 262],
            [186, 260],
            [170, 240]
          ],
          '#b9aca0',
          7,
          0.95
        ],
        [
          [
            [238, 244],
            [270, 240],
            [292, 262],
            [288, 304],
            [262, 318],
            [240, 296],
            [232, 268]
          ],
          '#3b2f2b',
          6,
          1
        ]
      ],
      na: c => golfjes(c, FLANK, '#b9b6af', 500, 0.3),
      over: c => {
        zijde28(c, '#efede7', '#b9b6af', 0.3);
        // lange, wit met grijze schouderveren
        schouder28(
          c,
          [
            ['#f4f2ec', '#d9d7d0', '#fdfcf8'],
            ['#dcdad4', '#bdbab3', '#f6f4ee']
          ],
          9
        );
      },
      schild: c => {
        // roze band over de donkere snavel
        c.save();
        pad(c, lijn(IJ.boven, 1, 10));
        c.clip();
        const X = IJ.boven.map(p => p[0]),
          a = Math.min(...X),
          b = Math.max(...X),
          g = c.createLinearGradient(a + (b - a) * 0.16, 0, a + (b - a) * 0.8, 0);
        g.addColorStop(0, 'rgba(236,140,150,0)');
        g.addColorStop(0.24, 'rgba(236,140,150,.96)');
        g.addColorStop(0.72, 'rgba(228,126,138,.96)');
        g.addColorStop(1, 'rgba(228,126,138,0)');
        c.fillStyle = g;
        c.fillRect(a, 200, b - a, 140);
        c.restore();
      },
      onder: '#f4f1ea',
      snavel: ['#3a3537', '#1f1c1d'],
      punt: '#1c191a',
      borstel: '#b9aca0',
      oog: { om: '#a89a8e', iris: '#a0592a', ring: '#e6dfd4' },
      wingschaduw: 0.4,
      w: gewoon('#3a2f2b', '#2b2321', '#5b4c45', {}),
      staart: { kl: '#e6e3dc', rand: '#faf8f2', buiten: '#f4f1ea' },
      pijl: 1
    },
    v: {
      dons: 0.92,
      veld: lijf({ kop: '#f1ede4', borst: '#a89684', rug: '#6d5646', flank: '#d9d2c6', stuit: '#5f4c3f' }),
      vlek: [
        [KONT28, '#f4f1ea', 5, 1],
        [
          [
            [176, 196],
            [204, 168],
            [246, 160],
            [282, 178],
            [298, 206],
            [270, 204],
            [236, 194],
            [204, 200]
          ],
          '#5b4a3f',
          5,
          0.96
        ],
        [
          [
            [240, 246],
            [270, 244],
            [290, 264],
            [284, 300],
            [260, 310],
            [242, 290]
          ],
          '#6b574a',
          7,
          0.94
        ]
      ],
      na: c => golfjes(c, FLANK, '#a89c8e', 700, 0.36),
      over: c => {
        zijde28(c, '#dbd5ca', '#a89c8e', 0.34);
        schouder28(
          c,
          [
            ['#6b5243', '#4a3a31', '#b38a66'],
            ['#745a4a', '#514036', '#c09872']
          ],
          9
        );
      },
      onder: '#f4f1ea',
      snavel: ['#7f8486', '#53575a'],
      punt: '#2b2c2e',
      borstel: '#e6dfd2',
      oog: { om: '#d9d0c2', iris: '#7a4a2a', ring: '#f4efe4' },
      wingschaduw: 0.36,
      w: gewoon('#5a473b', '#3f322b', '#8a6f5b', {}),
      staart: { kl: '#6b5a4d', rand: '#a89684', buiten: '#e6dfd2' }
    }
  });
  /* ---------- witoogeend ---------- */
  const witoog = o => ({
    dons: 0.84,
    veld: lijf({ kop: o.kop, borst: o.borst, rug: o.rug, flank: o.flank, stuit: o.rug }),
    vlek: [
      [KOP28, (x, y) => mix(hex(o.kop), hex(o.kop2), klem((x - 190) / 130) * 0.6 + klem((y - 260) / 80) * 0.3), 3, 1],
      [KONT28, '#fbf8f1', 4, 1]
    ],
    na: c => golfjes(c, FLANK, o.golf, 700, 0.34),
    over: c => {
      zijde28(c, o.flank, o.golf, 0.34);
      schouder28(
        c,
        [
          [o.rug, mixh(o.rug, '#120e0c', 0.3), o.zoom],
          [mixh(o.rug, o.zoom, 0.12), o.rug, o.zoom]
        ],
        9
      );
    },
    onder: '#fbf8f1',
    snavel: o.snavel,
    punt: '#1b1b1f',
    borstel: o.kop,
    oog: { om: o.kop2, iris: o.iris, ring: o.ring, ringa: o.ringa },
    wingschaduw: 0.36,
    w: spiegelw(o.rug, mixh(o.rug, '#120e0c', 0.3), o.zoom, '#f1ede4'),
    staart: { kl: o.rug, rand: o.zoom, buiten: o.rug }
  });
  Object.assign(SOORT.witoogeend.kleed, {
    m: witoog({
      kop: '#7d3520',
      kop2: '#55241a',
      borst: '#7a3722',
      rug: '#2f2623',
      flank: '#85452c',
      golf: '#5a2c1c',
      zoom: '#57453b',
      snavel: ['#6f7d8b', '#4a5561'],
      iris: '#f6f2e8',
      ring: '#5b281b',
      ringa: 0.6
    }),
    v: witoog({
      kop: '#6b4736',
      kop2: '#4d3329',
      borst: '#6a4a38',
      rug: '#3a2e28',
      flank: '#775542',
      golf: '#55392b',
      zoom: '#6b5648',
      snavel: ['#646d75', '#444c54'],
      iris: '#3d2519',
      ring: '#7d5b48',
      ringa: 0.7
    })
  });
  /* ---------- kleine rietgans ---------- */
  // roze band over de zwarte snavel, binnen de vorm van de snavel zelf
  const roze = kl => c => {
    const V = SOORT.kleinerietgans,
      X = V.boven.map(p => p[0]),
      a = Math.min(...X),
      b = Math.max(...X),
      k = hex(kl);
    c.save();
    pad(c, lijn([...V.boven, ...V.beneden.slice().reverse()], 1, 8));
    c.clip();
    const g = c.createLinearGradient(a + (b - a) * 0.17, 0, a + (b - a) * 0.6, 0);
    g.addColorStop(0, css(k, 0));
    g.addColorStop(0.18, css(k, 0.96));
    g.addColorStop(0.82, css(k, 0.96));
    g.addColorStop(1, css(k, 0));
    c.fillStyle = g;
    c.fillRect(a, V.basis[1] - 40, b - a, 160);
    c.restore();
  };
  const KR = {
    f: FR,
    kop: '#5d4736',
    hals: '#7a6250',
    borst: '#c0a383',
    rug: '#8d9091',
    flank: '#8a7766',
    groef: '#4a382c',
    donker: '#5f5146',
    licht: '#ded5c5',
    dek: '#868d92',
    snavel: ['#3a3532', '#1d1a19'],
    punt: '#1d1a19',
    borstel: '#4b392d'
  };
  Object.assign(SOORT.kleinerietgans.kleed, {
    m: grijs24({ ...KR, schild: roze('#ea7f8c') }),
    j: grijs24({
      ...KR,
      kop: '#6b5544',
      hals: '#85705d',
      borst: '#b39a7e',
      rug: '#85837d',
      dek: '#7f807d',
      flank: '#8f7e6c',
      licht: '#c9bfae',
      schild: roze('#d3989a')
    })
  });
  /* ---------- roodhalsgans ---------- */
  const PL = P => P.map(laag24(FH));
  const HALSW = PL([
      [186, 214],
      [214, 204],
      [250, 218],
      [262, 270],
      [274, 318],
      [306, 344],
      [344, 380],
      [338, 432],
      [300, 478],
      [232, 516],
      [150, 510],
      [128, 440],
      [150, 372],
      [180, 330],
      [194, 270]
    ]),
    HALSR = PL([
      [190, 224],
      [214, 214],
      [240, 226],
      [251, 274],
      [262, 326],
      [294, 352],
      [328, 386],
      [322, 426],
      [288, 466],
      [228, 500],
      [156, 496],
      [138, 436],
      [160, 374],
      [190, 332],
      [203, 270]
    ]),
    WANGW = PL([
      [214, 158],
      [236, 138],
      [264, 142],
      [276, 172],
      [262, 204],
      [234, 212],
      [212, 192]
    ]),
    WANGR = PL([
      [224, 164],
      [240, 150],
      [258, 154],
      [265, 174],
      [254, 194],
      [236, 200],
      [222, 186]
    ]),
    VLEKW = PL([
      [172, 144],
      [186, 126],
      [200, 130],
      [202, 152],
      [190, 172],
      [176, 170]
    ]);
  const roodhals = o => ({
    ...zwartg24({
      f: FH,
      zwart: o.zwart,
      glans: '#2f2c33',
      borst: o.rood,
      rug: o.zwart,
      flank: o.zwart,
      donker: '#0f0e10',
      licht: o.licht,
      dek: o.zwart,
      rd: 0.16,
      kraag: KRAAGR24,
      randen: 0,
      vlek: [
        [HALSW, '#f8f4ea', 3, 1],
        [HALSR, o.rood, 3, 1],
        [o.jong ? WANGR : WANGW, '#f8f4ea', 2, 1],
        [
          o.jong
            ? PL([
                [232, 168],
                [246, 160],
                [256, 174],
                [246, 190],
                [232, 184]
              ])
            : WANGR,
          o.rood,
          2,
          1
        ],
        [VLEKW, '#f8f4ea', 3, 1]
      ]
    }),
    over: c => {
      // witte streep langs de flank
      const u = lijn(
        [
          [318, 470],
          [420, 496],
          [520, 508],
          [612, 500]
        ],
        0,
        30
      );
      for (let i = 0; i < 900; i++) {
        const j = (R() * (u.length - 2)) | 0;
        pluk(c, u[j][0], u[j][1] + rr(-9, 9), 0.2 + rr(-0.12, 0.12), rr(12, 22), hex('#f8f4ea'), 0.85, 0.8, 4, 0.14);
      }
    }
  });
  Object.assign(SOORT.roodhalsgans.kleed, {
    m: roodhals({ zwart: '#1b191b', rood: '#a33d20', licht: '#8d8780' }),
    j: roodhals({ jong: 1, zwart: '#2a2523', rood: '#a8573a', licht: '#c9c1b4' })
  });
}
