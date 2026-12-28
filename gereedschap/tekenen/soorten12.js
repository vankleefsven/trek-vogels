// Twaalfde groep, roofvogels: buizerd, torenvalk, sperwer, slechtvalk en visarend.
// Achtergrond: graanveld onder een hoge lucht, met houtwallen in de verte, ver uit focus.
function akker(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.62;
  zaad = 67;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#b9cfd6'],
    [0.45, '#d9e2dc'],
    [0.8, '#f1ead6'],
    [1, '#f3e2c4']
  ]);
  // stapelwolken met een warme onderkant
  for (const [x, y, m] of [
    [610, 120, 1.15],
    [150, 230, 0.95],
    [430, 330, 0.7],
    [760, 350, 0.62]
  ])
    for (let i = 0; i < 26; i++) {
      const a = rr(-1, 1),
        q = 1 - Math.abs(a);
      c.filter = `blur(${rr(9, 18) * s}px)`;
      c.fillStyle = css(R() < 0.72 ? [255, 253, 246] : [226, 214, 198], rr(0.16, 0.42));
      c.beginPath();
      c.ellipse((x + a * 150 * m) * s, (y - q * rr(-16, 62) * m) * s, rr(26, 58) * m * s, rr(14, 32) * m * s, 0, 0, 7);
      c.fill();
    }
  // houtwallen: hoe verder, hoe blauwer
  for (const [y, g, L, a, w] of [
    [2, 22, ['#a9b9b0', '#b6c3b6'], 0.5, 7],
    [10, 34, ['#8ea184', '#9dae8a', '#7f957c'], 0.5, 6]
  ]) {
    c.filter = `blur(${w * s}px)`;
    for (let i = 0; i < 90; i++) {
      const x = rr(-40, 840),
        q = g * (0.7 + 0.5 * Math.sin(x * 0.014 + y) + 0.3 * Math.sin(x * 0.037));
      c.fillStyle = css(hex(L[(R() * L.length) | 0]), rr(a * 0.5, a));
      c.beginPath();
      c.ellipse(x * s, h + (y - q * rr(0.1, 0.9)) * s, rr(14, 38) * s, rr(10, 26) * s, 0, 0, 7);
      c.fill();
    }
  }
  c.filter = 'none';
  c.save();
  c.beginPath();
  c.rect(0, h + 8 * s, B, H2);
  c.clip();
  vul(h, H2, [
    [0, '#d9cf9a'],
    [0.2, '#e0c888'],
    [1, '#b99a58']
  ]);
  // banen van het veld en wazige halmen
  for (let i = 0; i < 520; i++) {
    const t = R() ** 1.3,
      y = h + (12 + t * 330) * s;
    c.filter = `blur(${(3 + t * 6) * s}px)`;
    c.fillStyle = css(hex(['#ecd9a0', '#c8a963', '#d7bd7a', '#a98c4e', '#b7b06c', '#f2e4b8'][(R() * 6) | 0]), rr(0.18, 0.44));
    c.beginPath();
    c.ellipse(rr(-30, 830) * s, y, (14 + t * 46) * rr(0.5, 1.2) * s, (3 + t * 20) * rr(0.6, 1.1) * s, 0, 0, 7);
    c.fill();
  }
  c.restore();
  c.filter = 'none';
  vul(0, H2, [
    [0, 'rgba(255,250,236,.10)'],
    [0.6, 'rgba(255,250,236,.06)'],
    [1, 'rgba(84,58,24,.16)']
  ]);
  return k;
}
{
  // graanhalmen met een aar op de voorgrond
  const halmen = (c, L) => {
    for (const [x, y, h, k] of L) {
      const kl = hex(['#c9a75a', '#b9984c', '#d8bb74'][(R() * 3) | 0]);
      buis(
        c,
        [
          [x, y],
          [x + k * 0.3, y - h * 0.55],
          [x + k, y - h]
        ],
        3.2,
        2,
        kl
      );
      const r = Math.atan2(-h * 0.45, k * 0.7),
        ux = Math.cos(r),
        uy = Math.sin(r);
      for (let i = 0; i < 12; i++)
        for (const z of [-1, 1]) {
          const t = i / 12,
            px = x + k + ux * t * 58 - uy * z * 4.4 * (1.1 - t * 0.5),
            py = y - h + uy * t * 58 + ux * z * 4.4 * (1.1 - t * 0.5);
          pluk(c, px, py, r + z * 0.16, rr(34, 52), mix(kl, [255, 244, 206], 0.45), 0.55, 0.3, 2, 0.05);
          c.save();
          c.translate(px, py);
          c.rotate(r + z * 0.34);
          const g = c.createLinearGradient(0, -4, 0, 4);
          g.addColorStop(0, css(mix(kl, [255, 246, 214], 0.55)));
          g.addColorStop(1, css(kl.map(v => v * 0.74)));
          c.fillStyle = g;
          c.beginPath();
          c.ellipse(0, 0, 8.4, 3.7, 0, 0, 7);
          c.fill();
          c.restore();
        }
    }
  };
  // kleurankers van een rechtop zittende roofvogel
  const rveld = o => [
      [250, 74, o.kruin, 1.2],
      [300, 88, o.kruin, 1.2],
      [328, 142, o.nek, 1.2],
      [242, 132, o.wang, 1.1],
      [290, 132, o.wang, 1.1],
      [236, 178, o.keel, 1.2],
      [282, 192, o.nek, 1],
      [236, 240, o.borst, 1.3],
      [276, 290, o.borst, 1.3],
      [240, 346, o.borst2 || o.borst, 1.2],
      [286, 410, o.buik, 1.3],
      [330, 484, o.buik, 1.4],
      [430, 520, o.buik2 || o.buik, 1.4],
      [380, 210, o.rug, 1.4],
      [440, 280, o.rug, 1.4],
      [490, 370, o.rug, 1.4],
      [526, 450, o.stuit || o.rug, 1.3]
    ],
    VOOR = [
      [232, 214],
      [270, 206],
      [304, 236],
      [322, 300],
      [352, 380],
      [404, 450],
      [470, 494],
      [440, 536],
      [370, 542],
      [306, 516],
      [260, 462],
      [230, 390],
      [218, 300]
    ];
  // donkere wenkbrauw die iets over het oog valt: de strenge blik van een roofvogel
  const frons = (c, [x, y, r], kl, licht) => {
    for (let i = 0; i < 150; i++) {
      const t = R();
      pluk(
        c,
        x - r * 1.5 + t * r * 3.2,
        y - r * (0.86 - (t - 0.35) * 0.35) + rr(-2.6, 0.6),
        0.16 + rr(-0.08, 0.08),
        rr(6, 11),
        hex(kl),
        0.8,
        0.6,
        3,
        0.14
      );
    }
    if (licht)
      for (let i = 0; i < 46; i++) {
        const t = R();
        pluk(c, x - r * 1.4 + t * r * 2.8, y - r * (1.2 - (t - 0.35) * 0.3) + rr(-1.4, 1), 0.14, rr(6, 10), hex(licht), 0.6, 0.5, 3, 0.14);
      }
  };
  // bevederde broek over het begin van de poten
  const broek = (c, P, kl, n = 2300, e) => {
    const X = P.map(p => p[0]),
      Y = P.map(p => p[1]),
      y0 = Math.min(...Y),
      y1 = Math.max(...Y);
    vacht(c, {
      m: masker(lijn(P, 1), W, H),
      kleur: (x, y) => {
        const k = hex(kl).map(v => v * (1 - klem((y - y0 - 40) / (y1 - y0) / 1.6) * 0.3)),
          f = klem((y - y0 - (x - Math.min(...X)) * 0.2) / 60);
        return f < 1 && e && e.M.in(x, y) > 0.5 ? mix(e.kleur(x, y), k, f) : k;
      },
      richting: () => [0.1, 0.99],
      lang: 24,
      aantal: n,
      vlak: 1,
      vak: [Math.min(...X), y0, Math.max(...X), y1],
      a: 0.66,
      breed: 0.6,
      haren: 5,
      waaier: 0.2
    });
  };
  // nette rijen dwarsbandjes, zoals bij sperwer en slechtvalk
  const rijen = (c, P, o) => {
    const inn = stuk(P),
      X = P.map(p => p[0]),
      Y = P.map(p => p[1]),
      kl = hex(o.kl);
    let j = 0;
    for (let y = Math.min(...Y); y < Math.max(...Y) + (Math.max(...X) - Math.min(...X)) * Math.max(0, -(o.helling || 0)); y += o.stap, j++)
      for (let x = Math.min(...X) + (j % 2) * o.br * 0.5; x < Math.max(...X); x += o.br) {
        const px = x + rr(-3, 3),
          py = y + (x - Math.min(...X)) * (o.helling || 0) + rr(-2, 2);
        if (!inn(px, py) || (o.M && o.M.in(px, py) < 0.9)) continue;
        const [dx, dy] = o.richting(px, py),
          b = o.br * rr(0.46, 0.6),
          f = rr(0.8, 1.15);
        c.save();
        c.translate(px, py);
        c.rotate(Math.atan2(dy, dx) + (o.kantel || 0) + rr(-0.08, 0.08));
        for (let i = 0; i < 46; i++) {
          const q = rr(-1, 1),
            l = o.dik * rr(0.7, 1.25) * (1 - 0.55 * q * q),
            u = -(o.bol ?? 5) * q * q;
          c.strokeStyle = css(
            kl.map(v => v * f * rr(0.86, 1.14)),
            (o.a || 0.8) * rr(0.45, 0.95)
          );
          c.lineWidth = rr(0.8, 1.7);
          c.beginPath();
          c.moveTo(u, q * b);
          c.lineTo(u + l, q * b + rr(-0.5, 0.5));
          c.stroke();
        }
        c.restore();
      }
  };
  // losse donkere druppels in de lengte, zoals op de borst van een torenvalk
  const vlekjes = (c, P, o) => {
    const inn = stuk(P),
      X = P.map(p => p[0]),
      Y = P.map(p => p[1]),
      L = [];
    for (let i = 0; i < 9000 && L.length < o.n; i++) {
      const x = rr(Math.min(...X), Math.max(...X)),
        y = rr(Math.min(...Y), Math.max(...Y));
      if (inn(x, y) && (!o.M || o.M.in(x, y) > 0.9) && L.every(q => Math.hypot((q[0] - x) / o.br, (q[1] - y) / o.stap) > 1)) L.push([x, y]);
    }
    for (const [x, y] of L) {
      const [a, b] = o.richting(x, y),
        h = Math.atan2(b, a),
        l = (typeof o.lang === 'function' ? o.lang(x, y) : o.lang) * rr(0.8, 1.2);
      for (let j = 0; j < 7; j++) pluk(c, x + rr(-1, 1) * o.dik, y + rr(-1.5, 1.5), h, l * rr(0.7, 1.1), hex(o.kl), o.a || 0.7, o.dik * 0.42, 3, 0.1);
    }
  };
  const banden =
    (kl, n, d = 0.3, eind) =>
    t =>
      eind && t > 0.9 ? hex(eind) : Math.sin(t * n * 6.283) > 1 - d * 2 ? hex(kl) : null;
  const haak = (o = {}) => ({
      boven: [
        [187, 163],
        [181, 150],
        [186, 132],
        [199, 119],
        [216, 113],
        [227, 119],
        [226, 132],
        [207, 137],
        [195, 146]
      ],
      beneden: [
        [195, 148.6],
        [208, 139.6],
        [226, 134],
        [229, 142],
        [215, 149],
        [203, 152]
      ],
      mond: [
        [194, 146],
        [208, 138],
        [240, 134]
      ],
      basis: [221, 112, 146],
      ...o
    }),
    schuif = (V, dx, dy) => ({
      boven: V.boven.map(([x, y]) => [x + dx, y + dy]),
      beneden: V.beneden.map(([x, y]) => [x + dx, y + dy]),
      mond: V.mond.map(([x, y]) => [x + dx, y + dy]),
      basis: [221 + dx, 112 + dy, 146 + dy]
    }),
    // valkensnavel: kort, meteen gekromd, met een tandje
    valk = {
      boven: [
        [202, 160],
        [198, 146],
        [202, 130],
        [212, 119],
        [226, 115],
        [234, 122],
        [232, 136],
        [218, 139],
        [212, 145],
        [208, 143]
      ],
      beneden: [
        [208, 148],
        [218, 141],
        [232, 138],
        [234, 147],
        [222, 153],
        [213, 154]
      ],
      mond: [
        [208, 146],
        [217, 140],
        [246, 139]
      ],
      basis: [229, 113, 150]
    };
  const huid = o => (c, p) => {
    // gele washuid rond het neusgat
    const [x, y, l, b, h] = p;
    c.save();
    c.translate(x, y);
    c.rotate(h);
    const g = c.createLinearGradient(0, -b, 0, b);
    g.addColorStop(0, css(mix(hex(o), [255, 250, 220], 0.4)));
    g.addColorStop(1, css(hex(o).map(v => v * 0.78)));
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(0, 0, l, b, 0, 0, 7);
    c.fill();
    c.fillStyle = 'rgba(40,26,14,.8)';
    c.beginPath();
    c.ellipse(-l * 0.1, 0, l * 0.2, b * 0.24, -0.5, 0, 7);
    c.fill();
    c.restore();
  };
  const BUIZ = {
      romp: [
        [212, 142],
        [215, 110],
        [235, 84],
        [270, 71],
        [308, 80],
        [334, 108],
        [350, 144],
        [380, 176],
        [428, 218],
        [476, 276],
        [514, 340],
        [540, 406],
        [550, 458],
        [538, 496],
        [498, 526],
        [438, 548],
        [372, 550],
        [308, 528],
        [260, 482],
        [230, 416],
        [215, 346],
        [211, 282],
        [215, 226],
        [224, 188],
        [221, 164]
      ],
      vleugel: [
        [326, 204],
        [606, 612]
      ],
      wdik: 1.3,
      staart: { van: [506, 484], naar: [656, 690], dik: 1.2 }
    },
    VALK = {
      romp: [
        [222, 138],
        [226, 104],
        [246, 80],
        [276, 70],
        [306, 80],
        [327, 107],
        [338, 140],
        [360, 176],
        [398, 220],
        [440, 280],
        [474, 344],
        [498, 406],
        [508, 452],
        [500, 484],
        [466, 508],
        [418, 522],
        [364, 520],
        [312, 498],
        [272, 456],
        [246, 400],
        [232, 338],
        [228, 278],
        [232, 228],
        [240, 194],
        [234, 164]
      ],
      vleugel: [
        [318, 196],
        [604, 640]
      ],
      wdik: 1.14,
      staart: { van: [476, 470], naar: [656, 730], dik: 1.04 }
    };
  const voet2 = (A, B, w, teen) => (c, kl) => {
      stelt(c, B, kl, w, { ver: 1, teen });
      stelt(c, A, kl, w, { teen });
    },
    grijp = (A, B, w) => (c, kl) => {
      poot(c, ...B, kl, w, 1);
      poot(c, ...A, kl, w);
    },
    basis12 = x => ({ decor: akker, rugrand: 50, knip: 0.72, broek: 0, poot: '#e0b13a', ...x });
  const BR = [
    [286, 462],
    [350, 478],
    [440, 492],
    [484, 506],
    [462, 556],
    [436, 590],
    [406, 570],
    [382, 600],
    [342, 598],
    [312, 554]
  ];
  Object.assign(SOORT, {
    buizerd: basis12({
      ...BUIZ,
      ...haak(),
      oog: [252, 119, 11.6],
      zit: c => {
        halmen(c, [
          [60, 790, 300, -18],
          [104, 790, 240, 14],
          [742, 790, 280, 20],
          [694, 790, 210, -10]
        ]);
        paal(c, 372, 664, 196, { kl: '#94887a' });
      },
      voet: voet2(
        [
          [350, 520],
          [354, 606],
          [342, 670]
        ],
        [
          [424, 522],
          [426, 602],
          [416, 664]
        ],
        16,
        0.92
      ),
      voor: c =>
        gras(
          c,
          [
            [-10, 250, 776, 50, 130],
            [500, 810, 776, 50, 130]
          ],
          ['#b7a35c', '#a4a05a', '#c8b06c', '#8f9450']
        ),
      kleed: {}
    }),
    torenvalk: basis12({
      ...VALK,
      ...valk,
      oog: [256, 118, 12.4],
      zit: c => {
        halmen(c, [
          [70, 790, 230, -14],
          [736, 790, 220, 18]
        ]);
        paal(c, 356, 640, 150, { kl: '#a0917c' });
      },
      voet: voet2(
        [
          [346, 500],
          [346, 588],
          [336, 646]
        ],
        [
          [404, 500],
          [404, 584],
          [396, 640]
        ],
        12.5,
        0.76
      ),
      voor: c =>
        gras(
          c,
          [
            [-10, 260, 776, 50, 140],
            [480, 810, 776, 50, 120]
          ],
          ['#b7a35c', '#a4a05a', '#c8b06c', '#8f9450']
        ),
      kleed: {}
    }),
    sperwer: basis12({
      romp: [
        [226, 142],
        [231, 112],
        [250, 90],
        [277, 82],
        [303, 91],
        [321, 116],
        [332, 148],
        [356, 184],
        [394, 230],
        [434, 288],
        [468, 346],
        [492, 400],
        [502, 442],
        [492, 474],
        [456, 497],
        [408, 510],
        [356, 506],
        [310, 482],
        [274, 440],
        [251, 384],
        [240, 324],
        [236, 270],
        [240, 224],
        [245, 194],
        [237, 166]
      ],
      vleugel: [
        [316, 204],
        [548, 580]
      ],
      wdik: 1.18,
      staart: { van: [466, 462], naar: [650, 712], dik: 1.12 },
      ...schuif(snavelmaat(haak(), [226, 126], 0.76), 11, 6),
      oog: [259, 125, 11.4],
      zit: c => {
        tak(
          c,
          [
            [-20, 700],
            [140, 664],
            [330, 650],
            [560, 640],
            [820, 600]
          ],
          46,
          30,
          hex('#7d6b57'),
          { mos: ['#a9ad8c', '#c3c5a2', '#8f9b78'], grens: 0.6, knoop: [0.2, 0.7] }
        );
        for (const [x, y, h, l] of [
          [110, 660, -2.1, 40],
          [128, 664, -1.2, 46],
          [96, 672, -2.7, 34],
          [716, 610, -1.8, 44],
          [734, 606, -0.9, 48],
          [760, 602, -1.4, 40]
        ])
          loof(c, [x, y], h, l, l * 0.36, hex(R() < 0.5 ? '#8f9d58' : '#a9a75f'));
      },
      voet: (c, kl) => {
        for (const [P, ver] of [
          [
            [
              [402, 488],
              [410, 570],
              [396, 632]
            ],
            1
          ],
          [
            [
              [346, 488],
              [350, 574],
              [332, 638]
            ],
            0
          ]
        ]) {
          stelt(c, P, kl, 11, { ver, gras: 1 });
          poot(c, [P[2][0], P[2][1] - 14], P[2], kl, 9.6, ver);
        }
      },
      kleed: {}
    }),
    slechtvalk: basis12({
      ...BUIZ,
      ...VALK,
      romp: [...VALK.romp.slice(0, 7), ...BUIZ.romp.slice(7, 22).map(([x, y]) => [x - 6, y]), [226, 192], [231, 164]],
      vleugel: [
        [322, 200],
        [618, 640]
      ],
      wdik: 1.28,
      staart: { van: [500, 484], naar: [640, 712], dik: 1.14 },
      ...snavelmaat(valk, [234, 128], 1.12),
      basis: valk.basis,
      oog: [256, 117, 12.6],
      zit: c => {
        // rand van een toren: lagen baksteen met een zandstenen dekplaat
        zaad = 21;
        const steen = (x, y, b, h, kl) => {
          const g = c.createLinearGradient(0, y, 0, y + h);
          g.addColorStop(0, css(mix(hex(kl), [255, 246, 226], 0.22)));
          g.addColorStop(1, css(hex(kl).map(v => v * 0.78)));
          c.fillStyle = g;
          c.beginPath();
          c.roundRect(x, y, b, h, 3.5);
          c.fill();
        };
        c.fillStyle = '#b8a88e';
        c.fillRect(-10, 706, 830, 80);
        for (let r = 0; r < 2; r++)
          for (let i = -1; i < 9; i++)
            steen(i * 104 + (r % 2) * 52, 710 + r * 30, 99, 26, ['#a8664a', '#9a5a42', '#b57454', '#a1614a'][(R() * 4) | 0]);
        c.save();
        c.shadowColor = 'rgba(40,26,14,.45)';
        c.shadowBlur = 10 * K;
        c.shadowOffsetY = 5 * K;
        steen(-20, 648, 850, 58, '#cbbd9f');
        c.restore();
        for (let i = 0; i < 900; i++) {
          c.fillStyle = css(hex(['#8d8064', '#f1e8d0', '#a99c7e', '#b8bb8a'][(R() * 4) | 0]), rr(0.08, 0.36));
          c.beginPath();
          c.ellipse(rr(-10, 810), rr(650, 704), rr(0.6, 5), rr(0.5, 2.2), 0, 0, 7);
          c.fill();
        }
      },
      voet: voet2(
        [
          [344, 520],
          [346, 600],
          [334, 660]
        ],
        [
          [418, 522],
          [418, 598],
          [408, 656]
        ],
        16,
        1.02
      ),
      kleed: {}
    }),
    visarend: basis12({
      ...BUIZ,
      decor: moeras,
      romp: [
        [212, 142],
        [216, 110],
        [236, 84],
        [268, 74],
        [306, 80],
        [336, 102],
        [356, 134],
        [376, 174],
        [418, 218],
        [462, 276],
        [500, 340],
        [526, 404],
        [536, 452],
        [524, 486],
        [486, 512],
        [430, 532],
        [368, 532],
        [308, 510],
        [264, 466],
        [236, 404],
        [222, 338],
        [218, 278],
        [221, 226],
        [228, 190],
        [222, 166]
      ],
      vleugel: [
        [322, 204],
        [626, 660]
      ],
      wdik: 1.22,
      staart: { van: [494, 474], naar: [622, 694], dik: 1.04 },
      ...snavelmaat(haak(), [226, 128], 1.1),
      basis: haak().basis,
      oog: [251, 118, 11.6],
      poot: '#c3ccc8',
      zit: c => {
        tak(
          c,
          [
            [820, 760],
            [610, 706],
            [380, 664],
            [160, 650],
            [40, 690]
          ],
          60,
          26,
          hex('#a79d8d'),
          { knoop: [0.3, 0.66] }
        );
        tak(
          c,
          [
            [176, 654],
            [130, 590],
            [118, 500]
          ],
          20,
          8,
          hex('#a79d8d')
        );
        tak(
          c,
          [
            [676, 724],
            [724, 640],
            [736, 560]
          ],
          22,
          9,
          hex('#9d9383')
        );
      },
      voet: (c, kl) => {
        for (const [P, ver] of [
          [
            [
              [414, 510],
              [418, 596],
              [406, 660]
            ],
            1
          ],
          [
            [
              [342, 510],
              [346, 594],
              [330, 652]
            ],
            0
          ]
        ]) {
          stelt(c, P, kl, 16, { ver, gras: 1 });
          poot(c, [P[2][0], P[2][1] - 14], P[2], kl, 13, ver);
        }
      },
      kleed: {}
    })
  });
  /* ---------- buizerd ---------- */
  const buiz = o => ({
    dons: 1.16,
    veld: rveld(o),
    vlek: o.vlek || [],
    na: (c, e) => {
      strepen(c, e, { vak: [214, 66, 400, 210], n: 240, kl: o.kopstreep, lang: 17, a: 0.42, dik: 3 });
      if (o.dwars) {
        rijen(
          c,
          [
            [236, 356],
            [300, 330],
            [346, 380],
            [404, 450],
            [478, 494],
            [440, 542],
            [370, 546],
            [306, 522],
            [260, 470],
            [234, 404]
          ],
          { kl: o.dwars, stap: 24, br: 34, dik: 10, bol: 4, a: 0.9, helling: -0.4, richting: e.richting, M: e.M }
        );
        rijen(
          c,
          [
            [214, 214],
            [262, 206],
            [300, 236],
            [310, 290],
            [276, 306],
            [216, 296]
          ],
          { kl: o.borststreep, stap: 24, br: 34, dik: 13, bol: 9, a: 0.5, richting: e.richting, M: { in: (x, y) => (x > 226 ? e.M.in(x, y) : 0) } }
        );
      } else
        vlekjes(
          c,
          o.licht
            ? [
                [224, 226],
                [284, 222],
                [318, 300],
                [300, 350],
                [240, 360],
                [220, 300]
              ]
            : VOOR,
          { n: o.licht ? 20 : 105, br: 17, stap: 30, lang: 27, dik: 3.6, kl: o.lengte, a: 0.62, richting: e.richting, M: e.M }
        );
    },
    over: (c, e) => {
      broek(c, BR, o.broek, 2300, e);
      if (!o.licht) rijen(c, BR, { kl: o.dwars || o.lengte, stap: 17, br: 26, dik: 6, bol: 5, a: 0.4, richting: () => [0.1, 0.99] });
      dekveren(
        c,
        { s: [334, 196], t: [600, 590] },
        {
          lang: 54,
          br: 15,
          rijen: 7,
          u: [-0.05, 0.38],
          v: [-44, 46],
          kl: () => (o.licht && R() < 0.26 ? ['#b39a78', '#efe2c9', 0.3] : [o.rug, o.zoom, 0.2])
        }
      );
    },
    snavel: ['#5a5d63', '#33353b'],
    punt: '#1a1b20',
    ondersnavel: ['#4a4a4c', '#26272b'],
    borstel: o.wang,
    schild: c => {
      huid('#e8bd3f')(c, [217, 124, 11, 9.6, -0.35]);
      frons(c, [252, 119, 11.6], o.frons, o.wenk);
    },
    oog: { iris: o.iris, om: mixh(o.wang, '#1a120c', 0.4), ring: '#c9a95a', ringa: 0.5 },
    wingschaduw: 0.5,
    w: gewoon(o.rug, o.slag, o.zoom, { hand: { links: '#2f251f', rechts: '#211a17', rand: '#5b4a3c', randdik: 0.14 }, ...o.w }),
    staart: { kl: o.staart, buiten: o.staart, rand: '#cdb99a', kleurT: banden('#463528', 8, 0.28, '#39291e'), ...o.st }
  });
  Object.assign(SOORT.buizerd.kleed, {
    m: buiz({
      kruin: '#6d5039',
      nek: '#694c36',
      wang: '#73553c',
      keel: '#a68a68',
      borst: '#73543b',
      borst2: '#e5d5b8',
      buik: '#e4d6bb',
      buik2: '#dccbab',
      rug: '#54402f',
      zoom: '#8f7152',
      slag: '#3b2c21',
      broek: '#8a6a4b',
      kopstreep: '#3f2d20',
      dwars: '#76543a',
      borststreep: '#4a3424',
      frons: '#4a3525',
      iris: '#4a2c18',
      staart: '#a58d6f',
      vlek: [
        [
          [
            [214, 306],
            [262, 316],
            [308, 300],
            [330, 336],
            [300, 366],
            [250, 372],
            [214, 350]
          ],
          '#eadcc0',
          12,
          0.8
        ]
      ]
    }),
    w: buiz({
      licht: 1,
      kruin: '#e8dcc4',
      nek: '#b99f7e',
      wang: '#efe5d0',
      keel: '#f4ecda',
      borst: '#f3ead8',
      buik: '#f5eede',
      rug: '#6b533e',
      zoom: '#cdb594',
      slag: '#4a382a',
      broek: '#efe4cd',
      kopstreep: '#87694a',
      lengte: '#7b5b3e',
      frons: '#8d6e4f',
      wenk: '#f6eedd',
      iris: '#5a3a20',
      staart: '#d6c5a8',
      w: { midden: { links: '#d9c6a6', rechts: '#8f7354', rand: '#f0e4cc' } },
      vlek: [
        [
          [
            [236, 112],
            [262, 124],
            [292, 130],
            [324, 134],
            [326, 150],
            [292, 146],
            [262, 140],
            [240, 134]
          ],
          '#8d6d4c',
          7,
          0.6
        ]
      ]
    }),
    j: buiz({
      kruin: '#8b6c4c',
      nek: '#7d5f43',
      wang: '#94765a',
      keel: '#d9c5a2',
      borst: '#dcc8a6',
      buik: '#e6d7bb',
      rug: '#5d4734',
      zoom: '#b8946a',
      slag: '#413124',
      broek: '#d3bb95',
      kopstreep: '#4a3626',
      lengte: '#6d4c33',
      frons: '#5d4530',
      iris: '#b9a276',
      staart: '#ab9374',
      st: { kleurT: banden('#4f3c2d', 9, 0.3) }
    })
  });
  /* ---------- torenvalk ---------- */
  const baard = (c, L, kl) => {
    // baardstreep onder het oog
    const u = lijn(L, 0, 26);
    for (let i = 0; i < 420; i++) {
      const j = (R() * (u.length - 2)) | 0,
        t = j / u.length,
        h = Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]),
        v = rr(-1, 1) * kl[1] * Math.sin(Math.PI * klem(0.24 + t * 0.7));
      pluk(c, u[j][0] - Math.sin(h) * v, u[j][1] + Math.cos(h) * v, h, rr(8, 14), hex(kl[0]), kl[2] || 0.6, 0.6, 3, 0.14);
    }
  };
  const ROOD = [
    [210, 214],
    [270, 200],
    [310, 236],
    [326, 300],
    [350, 376],
    [400, 440],
    [450, 484],
    [420, 510],
    [360, 514],
    [312, 492],
    [272, 450],
    [248, 396],
    [234, 330],
    [230, 270]
  ];
  const toren = o => ({
    dons: 0.96,
    veld: rveld(o),
    vlek: o.vlek || [],
    na: (c, e) => {
      strepen(c, e, { vak: [228, 74, 336, 180], n: 150, kl: o.kopstreep, lang: 13, a: o.ka || 0.4, dik: 2, waar: (x, y) => y < 108 || x > 290 });
      baard(
        c,
        [
          [250, 134],
          [243, 158],
          [240, 190]
        ],
        [o.baard, 7.5, 0.8]
      );
      vlekjes(c, ROOD, {
        n: o.vn ?? 70,
        br: o.vb || 19,
        stap: o.vs || 30,
        lang: (x, y) => (y < 330 ? o.vl || 17 : o.vl2 || 13),
        dik: o.vd || 3,
        kl: o.vk || '#33241b',
        a: 0.72,
        richting: e.richting,
        M: e.M
      });
    },
    over: (c, e) => {
      broek(
        c,
        [
          [300, 456],
          [350, 470],
          [418, 480],
          [450, 494],
          [430, 540],
          [404, 566],
          [384, 552],
          [364, 574],
          [332, 572],
          [312, 532]
        ],
        o.broek,
        1700,
        e
      );
      dekveren(
        c,
        { s: [326, 190], t: [590, 600] },
        {
          lang: 48,
          br: 13,
          rijen: 6,
          u: [-0.05, 0.4],
          v: [-38, 40],
          kl: () => [
            o.rug,
            o.zoom,
            0.12,
            o.dwars
              ? t => (Math.sin(t * 15 + 1) > 0.3 ? hex(o.dwars) : null)
              : o.effen
                ? null
                : (t, s) => (t > 0.62 && t < 0.86 ? hex('#2a1c16') : null)
          ]
        }
      );
    },
    snavel: ['#8e9aa8', '#5b6673'],
    punt: '#23262d',
    ondersnavel: ['#c9b06a', '#77787a'],
    borstel: o.wang,
    schild: c => huid(o.huid || '#eec23c')(c, [224, 124, 8.6, 7.6, -0.4]),
    oog: { iris: '#2a1810', om: '#e6bb3e', ring: '#f0cb52', ringa: 0.95, ringw: 1.8 },
    wingschaduw: 0.46,
    w: gewoon(o.rug, o.slag, o.zoom, {
      midden: { links: o.rug, rechts: o.rug, rand: o.zoom, randdik: 0.12, kleurT: o.wT },
      groot: { links: o.rug, rechts: o.rug, rand: o.zoom, randdik: 0.12, kleurT: o.wT },
      tert: { links: o.rug, rechts: o.rug, rand: o.zoom, randr: o.zoom, randdik: 0.12, kleurT: o.wT },
      arm: { links: o.arm || '#5b4034', rechts: '#3a2b26', rand: o.zoom, randdik: 0.14, kleurT: o.aT },
      hand: { links: '#352b29', rechts: '#262020', rand: '#75675c', randdik: 0.12 },
      duim: { links: '#3a2e2b', rand: '#7d6c5e' }
    }),
    staart: o.staart
  });
  Object.assign(SOORT.torenvalk.kleed, {
    m: toren({
      kruin: '#8794a3',
      nek: '#8592a1',
      wang: '#a7aeb2',
      keel: '#efe3cb',
      borst: '#e9cfa6',
      buik: '#edd8b4',
      buik2: '#f0dfc2',
      rug: '#b4673d',
      zoom: '#cf8a5e',
      slag: '#3a2d29',
      stuit: '#93a0ae',
      broek: '#e2b57c',
      kopstreep: '#4d5866',
      baard: '#4c5058',
      wT: t => (t > 0.6 && t < 0.86 ? hex('#2a1c16') : null),
      aT: t => (t < 0.5 ? hex('#a85f39') : null),
      staart: { kl: '#93a1b0', buiten: '#a3aeb9', rand: '#c5ccd1', kleurT: t => (t > 0.95 ? hex('#f1ece0') : t > 0.82 ? hex('#1f1d22') : null) }
    }),
    v: toren({
      kruin: '#b27a4c',
      nek: '#ad7547',
      wang: '#cfa878',
      keel: '#f0e2c6',
      borst: '#e8cca0',
      buik: '#eed9b5',
      rug: '#a9683f',
      zoom: '#c98f60',
      dwars: '#3b271c',
      slag: '#3a2d29',
      broek: '#e6c392',
      kopstreep: '#4b2f1e',
      ka: 0.7,
      baard: '#5a4030',
      vn: 84,
      vb: 17,
      vl: 21,
      wT: t => (Math.sin(t * 17 + 0.6) > 0.2 ? hex('#3b271c') : null),
      aT: t => (Math.sin(t * 24) > 0 ? hex('#a9683f') : null),
      staart: {
        kl: '#b0764a',
        buiten: '#c08a5c',
        rand: '#d9b083',
        kleurT: t => (t > 0.96 ? hex('#efe2c8') : t > 0.85 ? hex('#33231b') : Math.sin(t * 60) > 0.35 ? hex('#4a3123') : null)
      }
    }),
    j: toren({
      kruin: '#bd8650',
      nek: '#b57d4b',
      wang: '#dcbb8a',
      keel: '#f4e8cf',
      borst: '#efd8ae',
      buik: '#f3e3c3',
      rug: '#b2713f',
      zoom: '#e0b07a',
      dwars: '#3f2a1d',
      slag: '#3a2d29',
      broek: '#efd5a8',
      kopstreep: '#4b2f1e',
      ka: 0.75,
      baard: '#6b4c36',
      vn: 74,
      vb: 18,
      vs: 34,
      vl: 34,
      vd: 4,
      huid: '#d9cf9a',
      wT: t => (t > 0.86 ? hex('#ecc894') : Math.sin(t * 15 + 0.6) > 0.1 ? hex('#3f2a1d') : null),
      aT: t => (Math.sin(t * 24) > 0 ? hex('#b2713f') : null),
      staart: {
        kl: '#b87d4c',
        buiten: '#c99463',
        rand: '#e2be90',
        kleurT: t => (t > 0.96 ? hex('#f3e6cc') : t > 0.86 ? hex('#3a281e') : Math.sin(t * 54) > 0.2 ? hex('#50362a') : null)
      }
    })
  });
  /* ---------- sperwer ---------- */
  const sper = o => ({
    dons: 0.94,
    veld: rveld(o),
    vlek: o.vlek || [],
    na: (c, e) => {
      if (o.na) return o.na(c, e);
      strepen(c, e, { vak: [234, 160, 300, 206], n: 60, kl: o.keelstreep, lang: 12, a: 0.36, dik: 2 });
      rijen(
        c,
        [
          [236, 204],
          [276, 196],
          [306, 230],
          [322, 296],
          [346, 368],
          [396, 436],
          [452, 484],
          [410, 508],
          [354, 504],
          [308, 480],
          [272, 438],
          [248, 382],
          [236, 320],
          [234, 262]
        ],
        {
          kl: o.band,
          stap: o.stap || 13,
          br: o.br || 36,
          dik: o.dik || 5.4,
          bol: o.bol ?? 5,
          a: o.a || 0.86,
          helling: -0.4,
          richting: e.richting,
          M: e.M
        }
      );
    },
    over: (c, e) => {
      broek(
        c,
        [
          [302, 450],
          [350, 466],
          [410, 474],
          [440, 486],
          [428, 526],
          [410, 556],
          [388, 540],
          [366, 566],
          [336, 562],
          [312, 524]
        ],
        o.broek,
        1500,
        e
      );
      rijen(
        c,
        [
          [302, 450],
          [410, 474],
          [440, 486],
          [410, 556],
          [366, 566],
          [336, 562],
          [312, 524]
        ],
        { kl: o.band, stap: o.bs || 12, br: 22, dik: 4, bol: 3, a: o.broekband ?? 0.5, richting: () => [0.1, 0.99] }
      );
      dekveren(
        c,
        { s: [322, 200], t: [540, 570] },
        {
          lang: 50,
          br: 13.4,
          rijen: 6,
          u: [-0.05, 0.4],
          v: [-38, 40],
          kl: () => [o.rug, o.zoom, o.zd || 0.12, o.wit ? t => (t < 0.32 && R() < 0.4 ? hex('#e6ddcb') : null) : null]
        }
      );
    },
    snavel: ['#646c78', '#3b4049'],
    punt: '#1d1f25',
    ondersnavel: ['#545962', '#30333a'],
    borstel: o.wang,
    schild: c => {
      huid('#e6c84a')(c, [230, 131.5, 8, 6.6, -0.35]);
      frons(c, [259, 125, 11.4], o.kruin, o.wenk);
    },
    oog: { iris: o.iris, om: mixh(o.wang, '#1a120c', 0.45), ring: '#e2c04a', ringa: 0.9, ringw: 1.5 },
    wingschaduw: 0.44,
    w: gewoon(o.rug, o.slag, o.zoom, {
      hand: {
        links: o.slag,
        rechts: mixh(o.slag, '#101014', 0.3),
        rand: o.zoom,
        randdik: 0.12,
        kleurT: t => (t < 0.8 && Math.sin(t * 34) > 0.62 ? mix(hex(o.slag), [20, 18, 20], 0.4) : null)
      }
    }),
    staart: {
      kl: o.staart,
      buiten: mixh(o.staart, '#e8e2d6', 0.2),
      rand: o.zoom,
      kleurT: t => (t > 0.965 ? hex('#ded7c8') : [0.24, 0.46, 0.68, 0.88].some(q => Math.abs(t - q) < 0.042) ? hex(o.stband) : null)
    }
  });
  Object.assign(SOORT.sperwer.kleed, {
    m: sper({
      kruin: '#5a6b7b',
      nek: '#5d6e7e',
      wang: '#c0764a',
      keel: '#e6c4a4',
      borst: '#f0dfcb',
      buik: '#f3e8d8',
      buik2: '#f6f0e4',
      rug: '#5b6b7a',
      zoom: '#7f8e9b',
      slag: '#434e5a',
      staart: '#6d7a86',
      stband: '#3b434d',
      broek: '#efd8c0',
      band: '#c2703c',
      keelstreep: '#b2744c',
      iris: '#ee9a22',
      wenk: '#7f8d99'
    }),
    v: sper({
      kruin: '#6b625a',
      nek: '#6f665e',
      wang: '#9b8f80',
      keel: '#ece4d4',
      borst: '#efe8da',
      buik: '#f3ede1',
      rug: '#6e6660',
      zoom: '#94897e',
      slag: '#4d4640',
      staart: '#857b70',
      stband: '#453d37',
      broek: '#efe8da',
      band: '#6f665e',
      keelstreep: '#7d7268',
      iris: '#f0c52c',
      wenk: '#f1ebdf'
    }),
    j: sper({
      kruin: '#6e5541',
      nek: '#775b44',
      wang: '#a88a68',
      keel: '#efe2c9',
      borst: '#efe2cb',
      buik: '#f2e8d5',
      rug: '#6b5341',
      zoom: '#b98357',
      zd: 0.24,
      slag: '#4b3a2f',
      staart: '#8a725c',
      stband: '#443329',
      broek: '#efe0c6',
      band: '#86593a',
      stap: 21,
      br: 32,
      dik: 9,
      bol: -8,
      a: 0.8,
      keelstreep: '#6d4a33',
      iris: '#e6d271',
      wenk: '#eadfc9',
      wit: 1
    })
  });
  /* ---------- slechtvalk ---------- */
  const slecht = o => ({
    dons: 1,
    veld: rveld(o),
    vlek: [
      [
        // kap met een brede baardstreep
        [
          [222, 128],
          [228, 96],
          [250, 72],
          [280, 64],
          [312, 78],
          [334, 108],
          [348, 150],
          [340, 186],
          [324, 178],
          [312, 150],
          [288, 137],
          [269, 141],
          [265, 168],
          [254, 196],
          [242, 188],
          [238, 158],
          [234, 136]
        ],
        o.kap,
        4,
        0.96
      ],
      ...(o.vlek || [])
    ],
    na: (c, e) => {
      if (o.lengte) {
        strepen(c, e, { vak: [228, 66, 336, 150], n: 120, kl: '#c9a878', lang: 13, a: 0.3, dik: 2, waar: (x, y) => y < 104 });
        vlekjes(c, VOOR, { n: 104, br: 17, stap: 32, lang: 33, dik: 4.2, kl: o.lengte, a: 0.74, richting: e.richting, M: e.M });
      } else {
        vlekjes(
          c,
          [
            [226, 226],
            [280, 214],
            [310, 260],
            [320, 310],
            [280, 326],
            [226, 316]
          ],
          { n: 34, br: 19, stap: 22, lang: 10, dik: 2, kl: '#4a4a4e', a: 0.6, richting: e.richting, M: e.M }
        );
        rijen(
          c,
          [
            [220, 316],
            [290, 322],
            [330, 320],
            [352, 380],
            [404, 446],
            [476, 492],
            [440, 542],
            [370, 546],
            [306, 524],
            [258, 476],
            [228, 408]
          ],
          { kl: '#4b4c53', stap: 15, br: 33, dik: 5, bol: 5, a: 0.8, helling: -0.4, richting: e.richting, M: e.M }
        );
      }
    },
    over: (c, e) => {
      broek(
        c,
        BR.map(([x, y]) => [x - 6, y - 2]),
        o.broek,
        2300,
        e
      );
      if (!o.lengte)
        rijen(
          c,
          BR.map(([x, y]) => [x - 6, y - 2]),
          { kl: '#56575e', stap: 13, br: 24, dik: 4, bol: 3, a: 0.55, richting: () => [0.1, 0.99] }
        );
      else
        vlekjes(
          c,
          BR.map(([x, y]) => [x - 6, y - 2]),
          { n: 36, br: 15, stap: 20, lang: 18, dik: 2.6, kl: o.lengte, a: 0.6, richting: () => [0.1, 0.99] }
        );
      dekveren(
        c,
        { s: [330, 194], t: [606, 610] },
        {
          lang: 52,
          br: 14.6,
          rijen: 6,
          u: [-0.05, 0.38],
          v: [-44, 46],
          kl: () => [o.rug, o.zoom, o.zd || 0.13, o.lengte ? null : t => (Math.sin(t * 17 + 1) > 0.35 ? mix(hex(o.rug), [28, 30, 38], 0.42) : null)]
        }
      );
    },
    snavel: ['#8492a2', '#4f5a68'],
    punt: '#1d2027',
    ondersnavel: ['#b9a562', '#5f656d'],
    borstel: o.kap,
    schild: c => huid(o.huid)(c, [224, 124.5, 9.6, 8.4, -0.4]),
    oog: { iris: '#24150e', om: o.oogom, ring: o.oogom, ringa: 0.95, ringw: 2 },
    poot: o.poot,
    wingschaduw: 0.5,
    w: gewoon(o.rug, o.slag, o.zoom, {
      midden: { links: o.rug, rechts: o.rug, rand: o.zoom, randdik: o.zd || 0.14, kleurT: o.wT },
      groot: { links: o.rug, rechts: mixh(o.rug, o.slag, 0.4), rand: o.zoom, randdik: o.zd || 0.14, kleurT: o.wT },
      hand: { links: o.slag, rechts: mixh(o.slag, '#0c0c10', 0.35), rand: mixh(o.slag, o.zoom, 0.6), randdik: 0.12 }
    }),
    staart: {
      kl: o.staart,
      buiten: o.staart,
      rand: o.zoom,
      kleurT: t => (t > 0.96 ? hex('#e9e2d2') : Math.sin(t * 52) > 0.35 ? mix(hex(o.staart), [26, 26, 32], 0.55) : null)
    }
  });
  Object.assign(SOORT.slechtvalk.kleed, {
    m: slecht({
      kruin: '#33363f',
      nek: '#4a505a',
      wang: '#f0ebdf',
      keel: '#f6f2e8',
      borst: '#f3e9d9',
      buik: '#efe9de',
      buik2: '#e8e5de',
      kap: '#2f323b',
      rug: '#616c79',
      zoom: '#8a94a0',
      slag: '#363b45',
      stuit: '#7b8794',
      staart: '#75808d',
      broek: '#ece7dc',
      huid: '#edc33e',
      oogom: '#edc33e',
      poot: '#e2b437',
      wT: t => (Math.sin(t * 17 + 0.6) > 0.4 ? hex('#434b57') : null)
    }),
    j: slecht({
      kruin: '#5b4635',
      nek: '#5d4837',
      wang: '#e9d8b8',
      keel: '#f1e4c8',
      borst: '#ead5ae',
      buik: '#edddbd',
      kap: '#4b382b',
      rug: '#58463a',
      zoom: '#b28c64',
      zd: 0.2,
      slag: '#372c27',
      staart: '#66523f',
      broek: '#ead6b2',
      lengte: '#4c3627',
      huid: '#9fb0b4',
      oogom: '#a9b9bb',
      poot: '#c9bb72'
    })
  });
  /* ---------- visarend ---------- */
  const vis = o => ({
    dons: 1.2,
    veld: rveld(o),
    vlek: [
      [
        // donkere streep door het oog, omlaag langs de nek
        [
          [228, 118],
          [250, 104],
          [276, 108],
          [306, 122],
          [332, 140],
          [356, 166],
          [372, 200],
          [346, 214],
          [326, 186],
          [300, 158],
          [270, 142],
          [246, 136]
        ],
        o.streep,
        5,
        0.94
      ]
    ],
    na: (c, e) => {
      strepen(c, e, { vak: [232, 74, 340, 112], n: 46, kl: '#5a4433', lang: 14, a: 0.5, dik: 2 });
      vlekjes(
        c,
        [
          [220, 224],
          [262, 214],
          [304, 238],
          [314, 286],
          [280, 306],
          [240, 302],
          [218, 272]
        ],
        { n: o.bn, br: 13, stap: 19, lang: 20, dik: 3.4, kl: '#8a6a4a', a: o.ba, richting: e.richting, M: e.M }
      );
    },
    over: (c, e) => {
      broek(
        c,
        BR.map(([x, y]) => [x - 10, y - 14]),
        '#f1ebdd',
        2300,
        e
      );
      dekveren(
        c,
        { s: [334, 196], t: [610, 620] },
        { lang: 54, br: 14.6, rijen: 6, u: [-0.05, 0.38], v: [-42, 44], kl: () => [o.rug, o.zoom, o.zd || 0.1] }
      );
      // korte, rafelige kuif
      for (let i = 0; i < 90; i++) {
        const t = R();
        pluk(
          c,
          318 + t * 40,
          96 + t * 62 + rr(-6, 6),
          0.55 + t * 0.35 + rr(-0.12, 0.12),
          rr(18, 32),
          hex(R() < 0.6 ? '#f0e7d4' : '#6b523d'),
          0.7,
          0.7,
          4,
          0.16
        );
      }
    },
    snavel: ['#4a4d55', '#2b2d34'],
    punt: '#15161a',
    borstel: '#d9cdb6',
    schild: c => {
      huid('#93a1ab')(c, [216, 123, 11, 8.4, -0.35]);
      frons(c, [251, 118, 11.6], '#4b3828', '#f2eadb');
    },
    oog: { iris: o.iris, om: '#33251b', ring: '#33251b', ringa: 0.6 },
    wingschaduw: 0.5,
    w: gewoon(o.rug, '#33261d', o.zoom, {
      midden: { links: o.rug, rechts: o.rug, rand: o.zoom, randdik: o.zd || 0.1 },
      groot: { links: o.rug, rechts: '#47362a', rand: o.zoom, randdik: o.zd || 0.12 },
      arm: { links: '#4a392c', rechts: '#36291f', rand: o.zoom, randdik: o.zd || 0.12 },
      hand: { links: '#2b211b', rechts: '#1d1714', rand: '#54443a', randdik: 0.12 }
    }),
    staart: {
      kl: '#7a6350',
      buiten: '#8d7762',
      rand: '#d9cbb2',
      kleurT: t => (t > 0.95 ? hex('#e9dfca') : Math.sin(t * 44) > 0.3 ? hex('#4a392c') : null)
    }
  });
  const VISK = {
    kruin: '#f4eee0',
    nek: '#f0e8d8',
    wang: '#f7f2e6',
    keel: '#f9f5ec',
    borst: '#f8f3e8',
    buik: '#f7f2e8',
    buik2: '#f1ebdf',
    streep: '#4b382a',
    rug: '#59442f'
  };
  Object.assign(SOORT.visarend.kleed, {
    m: vis({ ...VISK, rug: '#5b4634', zoom: '#7b6550', iris: '#f0c32c', bn: 16, ba: 0.34 }),
    v: vis({ ...VISK, rug: '#5b4634', zoom: '#7b6550', iris: '#f0c32c', bn: 54, ba: 0.62 }),
    j: vis({ ...VISK, borst: '#f6ecd8', rug: '#59442f', zoom: '#ecdcb8', zd: 0.26, iris: '#e08a2e', bn: 38, ba: 0.46 })
  });
  Object.assign(HULP6, {
    sper,
    rijen,
    broek12: broek,
    frons,
    huid,
    vlekjes12: vlekjes,
    basis12,
    rveld,
    slecht12: slecht,
    buiz12: buiz,
    toren12: toren,
    banden12: banden,
    HALM12: halmen
  });
}
