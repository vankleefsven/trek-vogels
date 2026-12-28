// Tweeenvijftigste groep, gasten in het duingras: grote pieper, duinpieper, roodkeelpieper, citroenkwikstaart en roze spreeuw.
// Achtergrond: een duinvallei op een zachte ochtend, met lamsoor in bloei.
function duinvallei(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 5211;
  const kim = 0.56 * H2;
  let g = c.createLinearGradient(0, 0, 0, kim);
  g.addColorStop(0, '#c3d3d6');
  g.addColorStop(0.55, '#e9e2d0');
  g.addColorStop(1, '#f6dcbc');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.filter = `blur(${22 * s}px)`;
  for (let i = 0; i < 20; i++) {
    c.fillStyle = `rgba(255,248,236,${rr(0.24, 0.5)})`;
    c.beginPath();
    c.ellipse(rr(0, 800) * s, rr(0.05, 0.36) * H2, rr(80, 200) * s, rr(10, 26) * s, 0, 0, 7);
    c.fill();
  }
  // duinenrijen
  const rij = (y, h, kl, f, w) => {
    c.filter = `blur(${w * s}px)`;
    c.fillStyle = kl;
    c.beginPath();
    c.moveTo(-20 * s, H2);
    for (let x = -20; x <= 820; x += 10) c.lineTo(x * s, y * H2 - (Math.sin(x * 0.009 + f) * h + Math.sin(x * 0.023 + f * 2) * h * 0.4) * s);
    c.lineTo(820 * s, H2);
    c.closePath();
    c.fill();
  };
  rij(0.5, 26, '#d5cdac', 0.6, 12);
  rij(0.55, 22, '#c2bf92', 2.4, 10);
  rij(0.61, 16, '#aab07e', 4.1, 8);
  g = c.createLinearGradient(0, 0.62 * H2, 0, H2);
  g.addColorStop(0, 'rgba(158,168,114,0)');
  g.addColorStop(0.4, '#9ea872');
  g.addColorStop(1, '#8a9562');
  c.filter = 'none';
  c.fillStyle = g;
  c.fillRect(0, 0.62 * H2, B, 0.38 * H2);
  // lamsoor als paarse waas
  for (let i = 0; i < 130; i++) {
    const t = R();
    c.filter = `blur(${(5 + t * 5) * s}px)`;
    c.fillStyle = css(hex(['#b79ac0', '#c9aecb', '#a98bb6', '#d9c58c'][(R() * 4) | 0]), rr(0.3, 0.6));
    c.beginPath();
    c.ellipse(rr(-10, 810) * s, H2 * (0.64 + t * 0.32), (10 + t * 26) * s, (4 + t * 9) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { pieper, geel, maat39 } = HULP6,
    GP = SOORT.graspieper,
    GK = SOORT.gelekwikstaart,
    SP = SOORT.spreeuw;
  const STRO = ['#b9b478', '#a3a867', '#cbbf88', '#929a5c'];
  // takje lamsoor
  const lamsoor = (c, x, y, h, over) => {
    const st = hex('#8f8f62');
    buis(
      c,
      [
        [x, y],
        [x + over * 0.4, y - h * 0.5],
        [x + over, y - h]
      ],
      4.4,
      2.4,
      st
    );
    for (let i = 0; i < 7; i++) {
      const t = 0.55 + i * 0.07,
        px = x + over * t,
        py = y - h * t,
        z = i % 2 ? 1 : -1,
        l = 46 - i * 4;
      buis(
        c,
        [
          [px, py],
          [px + z * l * 0.5, py - 10],
          [px + z * l, py - 22]
        ],
        2.4,
        1.4,
        st
      );
      for (let j = 0; j < 9; j++) {
        const q = 0.3 + (j / 8) * 0.75;
        c.fillStyle = css(hex(['#b194c0', '#c6acd2', '#9d7fb0'][(R() * 3) | 0]));
        c.beginPath();
        c.ellipse(px + z * l * q + rr(-2, 2), py - 22 * q - rr(2, 8), rr(3, 5), rr(3.4, 5.6), rr(-0.5, 0.5), 0, 7);
        c.fill();
      }
    }
  };
  const GROND = {
    decor: duinvallei,
    zit: c => {
      zaad = 5221;
      lamsoor(c, 700, 690, 250, 26);
      lamsoor(c, 762, 690, 320, -8);
      lamsoor(c, 44, 690, 230, -10);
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
          [600, 800, 690, 40, 120],
          [-10, 90, 690, 24, 110]
        ],
        STRO
      );
    },
    voor: undefined
  };
  const eind = V => V.boven.reduce((a, b) => (b[0] > a[0] ? b : a));
  const bek = (V, f, g) => {
    const [x, y] = eind(V);
    return maat39(V, [x, y + 8], f, g);
  };
  Object.assign(SOORT, {
    grotepieper: { ...GP, ...bek(GP, 1.06, 0.84), ...GROND, romp: slank(GP.romp, 1.03), kleed: {} },
    duinpieper: { ...GP, ...bek(GP, 1, 0.66), ...GROND, romp: slank(GP.romp, 1), kleed: {} },
    roodkeelpieper: { ...GP, ...bek(GP, 0.92, 0.68), ...GROND, kleed: {} },
    citroenkwikstaart: {
      ...GK,
      decor: duinvallei,
      zit: c => {
        zaad = 5222;
        lamsoor(c, 660, 800, 300, 22);
        lamsoor(c, 748, 800, 400, -10);
        lamsoor(c, 60, 800, 330, -8);
        paal(c, 290, 602, 250);
      },
      voor: c =>
        gras(
          c,
          [
            [-10, 170, 774, 60, 110],
            [430, 810, 774, 80, 110]
          ],
          STRO
        ),
      kleed: {}
    },
    rozespreeuw: {
      ...SP,
      // een pluizige kuif in de nek
      romp: SP.romp.map(([x, y]) => (y < 215 && x > 260 ? [x + (y < 170 ? 24 : 4), y + (y < 130 ? -8 : 2)] : [x, y])),
      ...bek(SP, 0.78, 1.16),
      decor: duinvallei,
      kleed: {}
    }
  });
  // lichte wenkbrauw van snavel tot achter het oog
  const brauw =
    (kl, dik = 3, n = 240) =>
    c => {
      for (let i = 0; i < n; i++) {
        const t = R();
        pluk(
          c,
          150 + t * 104,
          126 - Math.sin(t * 2.2) * 15 + t * 24 + rr(-dik, dik) * (0.4 + Math.sin(t * 3)),
          0.02 + t * 0.6,
          rr(8, 14),
          hex(kl),
          0.85,
          0.9,
          3,
          0.14
        );
      }
    };
  const teugel = kl => c => {
    for (let i = 0; i < 90; i++) {
      const t = R();
      pluk(c, 146 + t * 30, 148 - t * 5 + rr(-2, 2), 0.05, rr(6, 9), hex(kl), 0.75, 0.7, 3, 0.2);
    }
  };
  // losse streepjes op de borst
  const krans =
    (kl, n, a = 0.6) =>
    c => {
      for (let i = 0; i < n; i++) {
        const t = R();
        pluk(c, 146 + t * 96, 262 + Math.sin(t * 3) * 30 + rr(-24, 24), 1.1 + rr(-0.2, 0.2), rr(10, 16), hex(kl), a, 1.4, 3, 0.16);
      }
    };
  const met =
    (...F) =>
    (c, e) =>
      F.forEach(f => f && f(c, e));
  /* ---------- grote pieper ---------- */
  const groot = o => {
    const k = pieper(o);
    k.na = met(krans(o.streep, o.n, 0.62), brauw(o.brauw), c => {
      // donker randje onder de wang en een baardstreep
      for (let i = 0; i < 110; i++) {
        const q = R();
        pluk(c, 158 + q * 52, 190 + q * 36 + rr(-2.2, 2.2), 0.6, rr(6, 10), hex(o.streep), 0.72, 0.9, 3, 0.2);
      }
    });
    k.snavel = ['#6b5a4a', '#41352b'];
    k.poot = '#cf9f7c';
    return k;
  };
  Object.assign(SOORT.grotepieper.kleed, {
    m: groot({
      kruin: '#93805f',
      rug: '#94805d',
      keel: '#f8f2e2',
      wang: '#c0a67c',
      borst: '#e8cfa2',
      flank: '#e5bf8c',
      buik: '#f8f3e7',
      streep: '#46382a',
      brauw: '#f6ecd4',
      dek: '#8b7655',
      rand: '#dfc598',
      n: 120
    }),
    j: groot({
      kruin: '#7f6c50',
      rug: '#7d6a4e',
      keel: '#f8f3e5',
      wang: '#b39a74',
      borst: '#ead6b0',
      flank: '#e6c89c',
      buik: '#f8f4ea',
      streep: '#3f3226',
      brauw: '#f7eeda',
      dek: '#75624a',
      rand: '#efdfbe',
      schub: 1,
      n: 170
    })
  });
  /* ---------- duinpieper ---------- */
  const duin = o => {
    const k = pieper(o);
    k.na = met(o.n && krans(o.streep, o.n, 0.5), brauw(o.brauw, 3.6, 280), teugel('#5a4735'), c => {
      for (let i = 0; i < 70; i++) {
        const q = R();
        pluk(c, 160 + q * 48, 192 + q * 32 + rr(-1.6, 1.6), 0.6, rr(6, 9), hex(o.streep), 0.55, 0.8, 3, 0.2);
      }
    });
    if (!o.schub) k.over = undefined;
    k.snavel = ['#7a6552', '#4a3b2f'];
    k.poot = '#d8ac84';
    // de donkere rij in de vleugel valt op
    k.w = gewoon(o.dek, '#6a5b45', o.rand, {
      midden: { links: '#4a3d2e', rechts: '#3f3427', rand: '#f0dfbd', randdik: 0.3 },
      tert: { links: '#6d5c45', rechts: '#5f503c', rand: o.rand, randr: o.rand, randdik: 0.34 }
    });
    return k;
  };
  Object.assign(SOORT.duinpieper.kleed, {
    m: duin({
      kruin: '#b39c74',
      rug: '#b7a07a',
      keel: '#f9f3e4',
      wang: '#c9b48c',
      borst: '#f0e0bf',
      flank: '#f0e2c4',
      buik: '#faf5e9',
      streep: '#7a6448',
      brauw: '#f9f2de',
      dek: '#ab946e',
      rand: '#e8d5ac'
    }),
    j: duin({
      kruin: '#a08a66',
      rug: '#9c8662',
      keel: '#f9f3e5',
      wang: '#c2ad86',
      borst: '#efe1c3',
      flank: '#efe3c8',
      buik: '#faf6eb',
      streep: '#6a553c',
      brauw: '#f8f0dc',
      dek: '#98835f',
      rand: '#ecdcb6',
      schub: 1,
      n: 60
    })
  });
  /* ---------- roodkeelpieper ---------- */
  const rood = o => {
    const k = pieper(o),
      na = k.na;
    if (o.rood)
      k.vlek = [
        [
          [
            [128, 176],
            [142, 156],
            [172, 146],
            [206, 148],
            [240, 158],
            [256, 186],
            [250, 220],
            [224, 254],
            [184, 268],
            [146, 252],
            [130, 214]
          ],
          o.rood,
          9,
          0.92
        ]
      ];
    k.na = met(
      na,
      o.rood &&
        (c => {
          // de keel zelf blijft vrij van strepen
          for (let i = 0; i < 520; i++) {
            const a = R() * 6.283,
              r = Math.sqrt(R());
            pluk(
              c,
              182 + Math.cos(a) * 44 * r,
              206 + Math.sin(a) * 42 * r,
              1 + rr(-0.3, 0.3),
              rr(9, 15),
              hex(mixh(o.rood, '#e0a684', R() * 0.3)),
              0.7,
              0.9,
              4,
              0.18
            );
          }
        }),
      brauw(o.brauw, 3, 200)
    );
    k.over = met(k.over, (c, e) => {
      // twee lichte strepen over de rug
      for (const d of [0, 34])
        for (let i = 0; i < 60; i++) {
          const t = i / 59;
          const x = 296 + d * 0.8 + t * 112,
            y = 206 - d * 0.5 + t * 150;
          if (e.M.in(x + 8, y) < 0.95) continue;
          pluk(c, x, y, 0.94 + rr(-0.05, 0.05), rr(14, 20), hex('#ecdcb4'), 0.8, 1.2, 3, 0.12);
        }
    });
    return k;
  };
  Object.assign(SOORT.roodkeelpieper.kleed, {
    m: rood({
      kruin: '#8d7657',
      rug: '#80704f',
      keel: '#c8704c',
      wang: '#c0694a',
      borst: '#eccfa8',
      flank: '#eadab6',
      buik: '#f8f2e4',
      streep: '#33291d',
      rood: '#c4694a',
      brauw: '#d08a68',
      dek: '#7d6c4c',
      rand: '#e0cd9e',
      fn: 44,
      fd: 4
    }),
    j: rood({
      kruin: '#85744f',
      rug: '#7f6e4c',
      keel: '#f7efda',
      wang: '#a3906a',
      borst: '#f1e4c6',
      flank: '#efe1c2',
      buik: '#f9f5ea',
      streep: '#2f261b',
      brauw: '#f3e8cc',
      dek: '#7a6948',
      rand: '#e6d6ac',
      fn: 58,
      fd: 4.6
    })
  });
  /* ---------- citroenkwikstaart ---------- */
  const citroen = o => {
    const k = geel(o);
    k.vlek = [...(o.kop ? [] : k.vlek), ...(o.kraag ? [[KRAAGC, o.kraag, 5, 0.96]] : [])];
    if (!o.kop)
      k.na = c => {
        // de gele wenkbrauw loopt helemaal om de wang heen
        for (let i = 0; i < 200; i++) {
          const a = -0.9 + R() * 2.6;
          pluk(c, 190 + Math.cos(a) * 50 + rr(-3, 3), 168 + Math.sin(a) * 34 + rr(-3, 3), a + 1.5, rr(8, 13), hex(o.brauw), 0.85, 0.9, 3, 0.18);
        }
      };
    k.w = gewoon(o.rug, '#4a4a4a', o.rand, {
      midden: { links: '#565656', rechts: '#4c4c4c', rand: '#f8f6ef', randdik: 0.6 },
      groot: { links: '#4a4a4a', rechts: '#424242', rand: '#f8f6ef', randdik: 0.6 },
      tert: { links: '#3d3c3b', rechts: '#353433', rand: '#f2f0e8', randr: '#f2f0e8', randdik: 0.3 },
      hand: { rand: '#a9a9a4', randdik: 0.14 }
    });
    k.poot = '#2a2726';
    return k;
  };
  const KRAAGC = [
    [246, 128],
    [268, 146],
    [290, 186],
    [312, 236],
    [296, 270],
    [262, 280],
    [232, 268],
    [240, 244],
    [252, 214],
    [254, 176]
  ];
  Object.assign(SOORT.citroenkwikstaart.kleed, {
    m: citroen({
      kop: 1,
      kap: '#f3d83c',
      nek: '#efd238',
      wang: '#f5dc42',
      brauw: '#f5dc42',
      rug: '#8b9093',
      stuit: '#7d8285',
      keel: '#f5da3a',
      borst: '#f3d530',
      buik: '#f4d940',
      flank: '#e6d47a',
      rand: '#dcdcd6',
      kraag: '#232224'
    }),
    v: citroen({
      kap: '#a3a07c',
      nek: '#97978a',
      wang: '#a5a184',
      brauw: '#f0d653',
      rug: '#93979a',
      stuit: '#888c8f',
      keel: '#f2dc72',
      borst: '#f1dc7c',
      buik: '#f3e6a8',
      flank: '#dfd9bf',
      rand: '#dcdcd6'
    })
  });
  /* ---------- roze spreeuw ---------- */
  const KAP = [
    [104, 210],
    [118, 150],
    [140, 116],
    [170, 94],
    [208, 84],
    [248, 94],
    [280, 122],
    [304, 162],
    [322, 196],
    [300, 226],
    [262, 236],
    [240, 268],
    [216, 304],
    [176, 316],
    [140, 300],
    [118, 256]
  ];
  const ZWARTK = [
    [400, 440],
    [470, 420],
    [520, 480],
    [520, 530],
    [430, 540],
    [386, 520]
  ];
  Object.assign(SOORT.rozespreeuw.kleed, {
    m: {
      dons: 0.9,
      veld: deelveld({
        kruin: '#25212c',
        nek: '#2a2532',
        rug: '#e2a79c',
        stuit: '#d99c92',
        keel: '#221e29',
        borst: '#e6aca0',
        flank: '#e6ada2',
        buik: '#e9b3a8'
      }),
      vlek: [
        [KAP, (x, y) => mix(hex('#221e28'), hex('#4a3366'), klem(0.5 + Math.sin(x * 0.05 - y * 0.04) * 0.5) * 0.6), 6, 1],
        [ZWARTK, '#2b2730', 9, 0.9]
      ],
      over: c => {
        // afhangende kuif
        for (let i = 0; i < 150; i++) {
          const t = R();
          pluk(
            c,
            206 + t * 62,
            92 + t * 26 + rr(-3, 3),
            0.62 + t * 0.4 + rr(-0.08, 0.08),
            rr(34, 62),
            hex(R() < 0.7 ? '#26212d' : '#4c3a63'),
            0.85,
            1.3,
            5,
            0.1
          );
        }
      },
      onder: '#3a333c',
      snavel: ['#e6b09a', '#c98a78'],
      ondersnavel: ['#d9a08c', '#8a5a52'],
      borstel: '#25212c',
      oog: { om: '#1f1a24', iris: '#3a2116', ring: '#3d3348' },
      poot: '#d29a86',
      wingschaduw: 0.5,
      w: spreeuwvleugel('#2a2a31', '#212127', '#4a5a5c', { klein: '#2a3040', midden: { links: '#2c3a40', rechts: '#232e34', rand: '#4c6666' } }),
      staart: { kl: '#27262c', buiten: '#2f2e35', rand: '#4a5258' }
    },
    j: {
      dons: 1.08,
      veld: deelveld({
        kruin: '#c3b092',
        nek: '#bfac8e',
        rug: '#bba88a',
        stuit: '#d3c2a4',
        keel: '#f4ecdc',
        borst: '#ddcdb0',
        flank: '#e0d2b8',
        buik: '#efe5d2'
      }),
      na: (c, e) => strepen(c, e, { vak: [150, 260, 320, 430], n: 70, kl: '#b39e7e', lang: 16, a: 0.34 }),
      onder: '#efe5d2',
      snavel: ['#ecc257', '#c9963a'],
      ondersnavel: ['#efcb68', '#d3a248'],
      mondhoek: '#f0d070',
      borstel: '#cdbb9c',
      oog: { om: '#6a5a46', iris: '#3a2a1e', ring: '#efe4cc' },
      poot: '#d8a084',
      wingschaduw: 0.42,
      w: spreeuwvleugel('#7d6d58', '#66584a', '#e0cfae'),
      staart: { kl: '#6d5f4e', buiten: '#7a6b58', rand: '#cbb896' }
    }
  });
}
