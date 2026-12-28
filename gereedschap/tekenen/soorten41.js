// Eenenveertigste groep, in de reigerhoek: kleine zilverreiger, koereiger, kwak, woudaap en zwarte ooievaar.
// Achtergrond: het moeras van groep acht, laat op de middag onder de bomen.
function reigerhoek(B, H2) {
  const k = moeras(B, H2),
    c = k.getContext('2d'),
    s = B / 800;
  zaad = 4111;
  c.globalCompositeOperation = 'multiply';
  const g = c.createLinearGradient(0, 0, B, H2);
  g.addColorStop(0, '#dfe8cf');
  g.addColorStop(1, '#bccdb0');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.globalCompositeOperation = 'source-over';
  // wilgentakken die van boven het beeld in hangen
  for (const [n, waas, l0, a] of [
    [46, 9, 330, 0.5],
    [34, 4, 250, 0.62]
  ]) {
    c.filter = `blur(${waas * s}px)`;
    for (let i = 0; i < n; i++) {
      const x = R() < 0.62 ? rr(470, 830) : rr(-30, 240),
        l = l0 * rr(0.4, 1.1),
        b = rr(-30, 30),
        kl = hex(['#8ea35f', '#a7b673', '#768e4f'][(R() * 3) | 0]);
      c.strokeStyle = css(kl, a);
      c.lineWidth = 2.4 * s;
      c.beginPath();
      c.moveTo(x * s, -10);
      c.quadraticCurveTo((x + b) * s, l * 0.5 * s, (x + b * 0.6) * s, l * s);
      c.stroke();
      for (let j = 0; j < 16; j++) {
        const t = rr(0.08, 1),
          px = x + b * (t < 0.5 ? t * 1.6 : 0.9 - t * 0.3),
          py = l * t,
          r = R() < 0.5 ? -1 : 1;
        c.fillStyle = css(kl, a * rr(0.7, 1.2));
        c.beginPath();
        c.ellipse((px + r * 9) * s, (py + 10) * s, 4 * s, 17 * s, -r * 0.5, 0, 7);
        c.fill();
      }
    }
  }
  c.filter = 'none';
  return k;
}
{
  const { reiger6, zilver27, stork8, OO8 } = HULP6,
    BR = SOORT.blauwereiger,
    ZR = SOORT.grotezilverreiger,
    RD = SOORT.roerdomp,
    OV = SOORT.ooievaar;
  // snavel vanaf de basis: f = lengte, g = dikte
  const maat = (V, [bx, by], f, g) => {
    const q = ([x, y]) => [bx + (x - bx) * f, by + (y - by) * g];
    return {
      boven: V.boven.map(q),
      beneden: V.beneden.map(q),
      mond: V.mond.map(q),
      basis: [V.basis[0], by + (V.basis[1] - by) * g, by + (V.basis[2] - by) * g]
    };
  };
  // een oever van gras en modder om op te staan
  const OEVER = kl => c => {
    zaad = 77;
    rietkant(
      c,
      [
        [716, 110, 11, 22],
        [768, 220, 10, 10],
        [28, 330, 10, -14]
      ],
      690
    );
    const g = c.createLinearGradient(0, 690, 0, 800);
    g.addColorStop(0, kl[0]);
    g.addColorStop(1, kl[1]);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-10, 716);
    c.bezierCurveTo(140, 690, 300, 700, 430, 694);
    c.bezierCurveTo(580, 688, 700, 706, 810, 690);
    c.lineTo(810, 810);
    c.lineTo(-10, 810);
    c.closePath();
    c.fill();
    for (let i = 0; i < 900; i++) {
      const x = rr(-10, 810),
        y = rr(708, 800);
      c.fillStyle = css(hex(kl[2 + ((R() * 3) | 0)]), rr(0.2, 0.6));
      c.beginPath();
      c.ellipse(x, y, rr(2, 9), rr(0.8, 2.4), 0, 0, 7);
      c.fill();
    }
    for (let i = 0; i < 150; i++) {
      const x = R() < 0.6 ? rr(520, 810) : rr(-10, 300);
      pluk(c, x, 704 + rr(-4, 90), -1.57 + rr(-0.4, 0.4), rr(16, 46), hex(['#8a9c50', '#a5ad5e', '#74893f'][(R() * 3) | 0]), 0.85, 2.2, 5, 0.2);
    }
  };
  const MODDER = OEVER(['#8f7c58', '#6f5f43', '#a8946c', '#5f5139', '#bba77e']),
    WEITJE = OEVER(['#8fa055', '#6d8142', '#a4b266', '#5f7439', '#b9bf78']);
  // poten op de oever; tenen in een eigen kleur kan
  const poten41 = (V, d, teen) => (c, kl) => {
    const t2 = teen && hex(teen);
    for (const [a, b, p, w, ver] of [
      [V[0], [V[0] + 20, 592], [V[0] + 6, 716], d, 1],
      [V[1], [V[1] + 10, 596], [V[1] - 6, 734], d * 1.04, 0]
    ]) {
      stelt(c, [[a, 470], b, p], kl, w, { ver, gras: teen ? 1 : 0, teen: 1.15 });
      if (!teen) continue;
      const k = ver ? t2.map(v => v * 0.82) : t2,
        [x, y] = p;
      for (const [dx, dy] of [
        [26, 6],
        [-34, 15],
        [-54, 6],
        [-46, -5]
      ])
        buis(
          c,
          [
            [x + 1, y - 3],
            [x + dx * 0.5, y - 5 + dy * 0.45],
            [x + dx, y + dy]
          ],
          w * 0.86,
          w * 0.5,
          k
        );
      buis(
        c,
        [
          [x + 1, y - 22],
          [x, y - 10],
          [x, y - 1]
        ],
        w * 0.98,
        w * 0.98,
        k
      );
    }
  };
  const schaduw41 = c => {
    c.fillStyle = 'rgba(40,40,20,.16)';
    c.filter = 'blur(6px)';
    c.beginPath();
    c.ellipse(440, 742, 190, 12, 0, 0, 7);
    c.fill();
    c.filter = 'none';
  };
  const op = (z, V, d, teen) => ({ zit: c => (z(c), schaduw41(c)), voor: () => {}, voet: poten41(V, d, teen) });
  const RB = [RD.basis[0], (RD.basis[1] + RD.basis[2]) / 2];
  Object.assign(SOORT, {
    kleinezilverreiger: {
      ...ZR,
      ...maat(ZR, [ZR.basis[0], (ZR.basis[1] + ZR.basis[2]) / 2], 0.92, 0.74),
      decor: reigerhoek,
      ...op(MODDER, [470, 400], 12, '#e8c23a'),
      kleed: {}
    },
    koereiger: { ...RD, ...maat(RD, RB, 0.72, 0.94), decor: reigerhoek, ...op(WEITJE, [470, 402], 14), poot: '#7d8552', kleed: {} },
    kwak: { ...RD, ...maat(RD, RB, 0.82, 1.2), decor: reigerhoek, ...op(MODDER, [470, 402], 15), poot: '#dcbf52', kleed: {} },
    woudaap: { ...RD, ...maat(RD, RB, 0.92, 0.9), decor: reigerhoek, ...op(MODDER, [470, 402], 14), poot: '#a9ad52', kleed: {} },
    zwarteooievaar: { ...OV, decor: reigerhoek, kleed: {} }
  });
  /* ---------- kleine zilverreiger ---------- */
  const [OX, OY] = ZR.oog;
  const nekveren = c => {
    // twee lange, dunne nekveren
    for (const [dx, dy, l] of [
      [54, -2, 128],
      [58, 8, 112]
    ]) {
      const u = lijn(
        [
          [OX + dx - 30, OY + dy - 12],
          [OX + dx + l * 0.3, OY + dy + l * 0.3],
          [OX + dx + l * 0.46, OY + dy + l]
        ],
        0,
        40
      );
      for (let i = 0; i < u.length - 1; i++)
        for (let j = 0; j < 3; j++)
          pluk(
            c,
            u[i][0] + rr(-1.4, 1.4),
            u[i][1] + rr(-1.4, 1.4),
            Math.atan2(u[i + 1][1] - u[i][1], u[i + 1][0] - u[i][0]),
            rr(8, 13),
            hex('#fbfaf5'),
            0.95,
            1,
            3,
            0.1
          );
    }
  };
  const klz = o => {
    const k = zilver27(o),
      schild = k.schild;
    k.schild = c => {
      schild(c);
      o.sier && nekveren(c);
    };
    return k;
  };
  Object.assign(SOORT.kleinezilverreiger.kleed, {
    m: klz({ sier: 1, snavel: ['#2b2a2c', '#141315'], punt: '#141315', om: '#8b98a0', ring: '#c9d0d2', huid: '#8fa3ad', poot: '#232124' }),
    w: klz({ snavel: ['#333133', '#19181a'], punt: '#19181a', om: '#9aa38a', ring: '#cfd2c2', huid: '#a5ac8c', poot: '#2a282a' })
  });
  /* ---------- koereiger ---------- */
  const wit = '#f6f4ec',
    oranje = '#dfa35c';
  const koe = o => {
    const k = zilver27({ snavel: o.snavel, punt: o.punt, om: o.huid, ring: '#e9dca0', huid: o.huid, poot: '#6f7a4e' });
    k.schild = undefined;
    k.borstel = wit;
    k.vlek = o.zomer
      ? [
          [
            [
              [166, 128],
              [186, 110],
              [220, 108],
              [256, 124],
              [288, 160],
              [276, 172],
              [242, 146],
              [206, 132],
              [176, 134]
            ],
            oranje,
            6,
            0.95
          ],
          [
            [
              [196, 292],
              [222, 300],
              [250, 340],
              [290, 392],
              [300, 430],
              [262, 402],
              [226, 356],
              [204, 324]
            ],
            oranje,
            8,
            0.95
          ]
        ]
      : [
          [
            [
              [172, 124],
              [196, 112],
              [226, 112],
              [246, 124],
              [220, 128],
              [190, 130]
            ],
            '#efd9b0',
            7,
            0.7
          ]
        ];
    k.over = c => {
      const f = o.zomer ? [oranje, '#d3924a', '#ebbb7c'] : ['#fbfaf5', '#efede5', '#ffffff'];
      // losse sierveren op de borst en over de rug
      for (let i = 0; i < 260; i++) {
        const t = R();
        pluk(c, 208 + t * 76 + rr(-8, 8), 312 + t * 84 + rr(-8, 8), 1.1 + rr(-0.2, 0.2), rr(26, 48), hex(f[(R() * 3) | 0]), 0.8, 0.8, 4, 0.12);
      }
      for (let i = 0; i < 420; i++) {
        const t = R();
        pluk(c, 344 + t * 170 + rr(-12, 12), 268 + t * 86 + rr(-8, 14), 0.66 + rr(-0.12, 0.12), rr(40, 78), hex(f[(R() * 3) | 0]), 0.7, 0.8, 4, 0.1);
      }
    };
    return k;
  };
  Object.assign(SOORT.koereiger.kleed, {
    m: koe({ zomer: 1, snavel: ['#ee9a3e', '#d9742a'], punt: '#d9a440', huid: '#d9b04a' }),
    w: koe({ snavel: ['#efbf4a', '#d39c30'], punt: '#d0962c', huid: '#cdb75c' })
  });
  /* ---------- kwak en woudaap ---------- */
  const PET = [
      [158, 134],
      [178, 112],
      [218, 107],
      [256, 121],
      [284, 152],
      [300, 190],
      [288, 194],
      [262, 166],
      [230, 144],
      [196, 134]
    ],
    MANTEL = [
      [318, 214],
      [360, 246],
      [430, 280],
      [520, 340],
      [584, 408],
      [560, 430],
      [480, 384],
      [400, 340],
      [340, 300],
      [310, 256]
    ];
  const kort = o => {
    const k = reiger6({
      kruin: o.kop,
      kop: o.kop,
      hals: o.hals,
      rug: o.rug,
      buik: o.buik,
      streep: '#c9c4ba',
      sa: 0,
      pluim: o.pluim,
      sier: 0,
      kuifkl: '#ffffff',
      kuif: o.kuif || [],
      snavel: o.snavel,
      punt: o.punt,
      om: o.om,
      ring: o.ring,
      slag: o.slag,
      vr: o.vr,
      duim: o.dek,
      poot: o.poot
    });
    k.borstel = o.kop;
    k.oog = { om: o.om, iris: o.iris, ring: o.ring };
    k.vlek = [[PET, o.pet, 4, 1], ...(o.mantel ? [[MANTEL, o.mantel, 6, 1]] : [])];
    k.w = gewoon(o.dek, o.slag, o.vr, {
      hand: { links: o.slag, rechts: mixh(o.slag, '#000000', 0.2), rand: o.vr, randdik: 0.16 },
      arm: { links: o.arm || o.slag, rechts: mixh(o.arm || o.slag, '#000000', 0.2), rand: o.vr, randdik: 0.16 },
      ...(o.wo || {})
    });
    k.staart = { kl: o.slag, rand: o.vr };
    k.na = o.na;
    const over = k.over;
    k.over = (c, e) => {
      over(c, e);
      if (o.mantel) {
        // schouderveren die over de vleugel vallen
        for (let i = 0; i < 26; i++) {
          const t = i / 25;
          pen(c, [336 + t * 150, 244 + t * 84 + (i % 2) * 14], [420 + t * 160, 300 + t * 100 + (i % 3) * 8], 6, 12, {
            links: hex(mixh(o.mantel, '#ffffff', 0.05)),
            rechts: hex(mixh(o.mantel, '#000000', 0.16)),
            rand: hex(o.mrand),
            randdik: 0.12,
            punt: 0.4,
            spits: 1.2,
            schaduw: 0.24
          });
        }
      }
      o.over && o.over(c, e);
    };
    return k;
  };
  const nekpluim = [
    [
      [
        [250, 126],
        [292, 168],
        [330, 224],
        [352, 290]
      ],
      3
    ],
    [
      [
        [252, 130],
        [286, 178],
        [316, 236],
        [330, 296]
      ],
      3
    ]
  ];
  // bruine strepen over hals en borst van jonge vogels
  const halsstrepen = (kl, n, a) => c => {
    // onderbroken strepen die met de hals mee naar de borst lopen
    for (let i = 0; i < 6; i++) {
      const t = i / 5,
        u = lijn(
          [
            [188 + t * 66, 196 - t * 8],
            [200 + t * 76, 262],
            [224 + t * 82, 330],
            [268 + t * 76, 396],
            [326 + t * 70, 446]
          ],
          0,
          40
        );
      for (let j = 1; j < u.length - 2; j++) {
        if (Math.sin(j * 0.5 + i * 2.1) < -0.2) continue;
        const h = Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]);
        for (let m = 0; m < n; m++) pluk(c, u[j][0] + rr(-1.7, 1.7), u[j][1] + rr(-3, 3), h + rr(-0.12, 0.12), rr(9, 17), hex(kl), a, 0.8, 4, 0.15);
      }
    }
  };
  const druppels = c => {
    // lichte druppels op rug en vleugel
    for (let i = 0; i < 130; i++) {
      const t = R(),
        x = 344 + t * 200,
        y = 262 + t * 142 + R() * (74 - t * 30);
      c.save();
      c.translate(x, y);
      c.rotate(0.66);
      c.fillStyle = css(hex('#f1e4c8'), rr(0.75, 0.98));
      c.beginPath();
      c.moveTo(-7, 0);
      c.quadraticCurveTo(4, -5, 8, 0);
      c.quadraticCurveTo(4, 5, -7, 0);
      c.fill();
      c.restore();
    }
  };
  Object.assign(SOORT.kwak.kleed, {
    m: kort({
      kop: '#f4f2ea',
      hals: '#dfe0dd',
      rug: '#a5abb1',
      buik: '#f1efe8',
      pluim: '#eceae3',
      pet: '#1c2027',
      mantel: '#252a32',
      mrand: '#434a55',
      dek: '#a9afb5',
      slag: '#8c939a',
      vr: '#c6cacd',
      kuif: nekpluim,
      snavel: ['#2d2c2f', '#161517'],
      punt: '#161517',
      om: '#7a857e',
      iris: '#c9261a',
      ring: '#a5b0a6',
      poot: '#dcbf52'
    }),
    j: kort({
      kop: '#b9a185',
      hals: '#d5c3a8',
      rug: '#7a624c',
      buik: '#ddcfb8',
      pluim: '#d8c7ac',
      pet: '#6d5643',
      dek: '#7d654e',
      slag: '#5f4c3c',
      vr: '#b29a7c',
      snavel: ['#8c8a5c', '#4d4a3a'],
      punt: '#35322b',
      om: '#9aa36b',
      iris: '#d98a2a',
      ring: '#c4c79a',
      poot: '#a3a35c',
      over: c => (halsstrepen('#6b523d', 5, 0.62)(c), druppels(c))
    })
  });
  const paneel = (a, b, r) => ({
    midden: { links: a, rechts: b, rand: r, randdik: 0.16 },
    groot: { links: a, rechts: b, rand: r, randdik: 0.16 }
  });
  Object.assign(SOORT.woudaap.kleed, {
    m: kort({
      kop: '#dcb98a',
      hals: '#e0c094',
      rug: '#e3c79c',
      buik: '#ecdcbd',
      pluim: '#e6cba0',
      pet: '#1b1e22',
      mantel: '#20242a',
      mrand: '#39404a',
      dek: '#e6cb9f',
      arm: '#26292e',
      slag: '#22252a',
      vr: '#3b3f46',
      wo: paneel('#ead2a9', '#dcc092', '#f3e4c6'),
      snavel: ['#e0b04a', '#c48a34'],
      punt: '#5a4a32',
      om: '#c9a24a',
      iris: '#e0a42a',
      ring: '#e6cf8a',
      poot: '#a9ad52'
    }),
    v: kort({
      kop: '#c79a68',
      hals: '#d9b688',
      rug: '#8a6442',
      buik: '#e3cda8',
      pluim: '#dcbc8e',
      pet: '#3a2f29',
      mantel: '#6b4a32',
      mrand: '#b08a60',
      dek: '#c9a474',
      arm: '#4a3a2e',
      slag: '#41342b',
      vr: '#7a6048',
      wo: paneel('#cfab7b', '#b98f5e', '#e3c79c'),
      snavel: ['#d3ab54', '#a87f38'],
      punt: '#4d4030',
      om: '#b9a052',
      iris: '#dba32e',
      ring: '#dcc98c',
      poot: '#a3a654',
      over: halsstrepen('#8a5f3a', 4, 0.55)
    })
  });
  /* ---------- zwarte ooievaar ---------- */
  const zo = o => {
    const k = stork8({ wit: o.zwart, zwart: o.vl, glans: o.glans, snavel: o.snavel, punt: o.punt, poot: o.poot });
    k.veld = velden(OO8, {
      kruin: o.zwart,
      nek: o.zwart,
      wang: o.zwart,
      hals: o.zwart,
      borst: o.zwart,
      rug: o.zwart,
      flank: '#f1eee6',
      buik: '#f4f1e9'
    });
    k.vlek = [
      [
        [
          [200, 90],
          [240, 60],
          [286, 90],
          [288, 180],
          [310, 226],
          [340, 280],
          [350, 340],
          [330, 380],
          [290, 372],
          [256, 320],
          [236, 250],
          [236, 160],
          [204, 126]
        ],
        (x, y) => mix(hex(o.zwart), hex(o.gloed), klem(0.5 + Math.sin(x * 0.05 + y * 0.034) * 0.5) * 0.7),
        5,
        1
      ]
    ];
    k.oog = { iris: '#2a1a14', om: o.huid, ring: o.huid, ringw: 5, ringa: 1 };
    k.na = c => {
      // rode huid tussen oog en snavel
      for (let i = 0; i < 150; i++) {
        const t = R();
        pluk(c, 212 + t * 24, 105 - t * 5 + rr(-5, 5), -0.2, rr(4, 7), hex(o.huid), 0.8, 0.7, 3, 0.2);
      }
    };
    const vul = { links: o.vl, rechts: mixh(o.vl, '#000000', 0.25), rand: o.glans, randdik: 0.2 };
    k.w = {
      ...k.w,
      klein: [
        [205, 205, o.vl],
        [250, 185, o.vl],
        [295, 190, o.vl]
      ],
      midden: vul
    };
    k.staart = { kl: o.vl, rand: o.glans };
    k.over = c =>
      dekveren(c, OO8, {
        lang: 58,
        br: 14,
        rijen: 6,
        u: [-0.06, 0.42],
        v: [-26, 42],
        kl: () => [mixs(o.vl, o.gloed, R() * 0.6), o.glans, 0.16]
      });
    return k;
  };
  Object.assign(SOORT.zwarteooievaar.kleed, {
    m: zo({ zwart: '#201f26', vl: '#24232b', gloed: '#2f4a40', glans: '#4a4460', huid: '#d63a28', snavel: ['#dd3f2c', '#ad2a1c'], poot: '#cf3f2d' }),
    j: zo({
      zwart: '#4a3d35',
      vl: '#43372f',
      gloed: '#54483c',
      glans: '#6f5f52',
      huid: '#9aa07a',
      snavel: ['#a3a27c', '#6f7055'],
      punt: '#5b5a45',
      poot: '#9da27c'
    })
  });
}
