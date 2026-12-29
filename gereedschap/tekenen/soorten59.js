// Negenenvijftigste groep, zeldzaam achter de dijk: klein waterhoen, kleinst waterhoen, Temmincks strandloper, steppekiekendief en kleinste jager.
// Achtergrond: een ondiepe plas achter een groene dijk, vroeg op een meiochtend.
function dijkplas(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = 0.5 * H2;
  zaad = 5911;
  let g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#a9c4cc');
  g.addColorStop(0.55, '#d3ddd3');
  g.addColorStop(1, '#f6e6c4');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  for (let i = 0; i < 14; i++) {
    c.filter = `blur(${rr(12, 26) * s}px)`;
    c.fillStyle = `rgba(255,250,238,${rr(0.3, 0.6)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, rr(0.05, 0.36) * H2, rr(60, 170) * s, rr(8, 20) * s, 0, 0, 7);
    c.fill();
  }
  // de dijk
  c.filter = `blur(${5 * s}px)`;
  g = c.createLinearGradient(0, h - 60 * s, 0, h + 16 * s);
  g.addColorStop(0, '#a9bb72');
  g.addColorStop(1, '#7f9a56');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(-20, h + 20 * s);
  c.lineTo(-20, h - 42 * s);
  c.quadraticCurveTo(0.3 * B, h - 58 * s, 0.56 * B, h - 46 * s);
  c.quadraticCurveTo(0.8 * B, h - 36 * s, B + 20, h - 50 * s);
  c.lineTo(B + 20, h + 20 * s);
  c.fill();
  // paaltjes en schapen op de dijk
  c.filter = `blur(${2.6 * s}px)`;
  for (let i = 0; i < 9; i++) {
    c.fillStyle = 'rgba(96,88,66,.6)';
    c.fillRect((40 + i * 92) * s, h - 66 * s, 4 * s, 20 * s);
  }
  for (const [x, y] of [
    [120, -34],
    [168, -30],
    [640, -28],
    [706, -32],
    [742, -26]
  ]) {
    c.fillStyle = '#f4eee0';
    c.beginPath();
    c.ellipse(x * s, h + y * s, 15 * s, 9 * s, 0, 0, 7);
    c.fill();
    c.fillStyle = '#6a6052';
    c.beginPath();
    c.ellipse((x - 16) * s, h + (y - 2) * s, 5 * s, 4 * s, 0, 0, 7);
    c.fill();
  }
  // water met spiegeling
  c.filter = 'none';
  g = c.createLinearGradient(0, h + 10 * s, 0, H2);
  g.addColorStop(0, '#a8b88c');
  g.addColorStop(0.16, '#d9d9bd');
  g.addColorStop(0.5, '#b9ccc6');
  g.addColorStop(1, '#8aa5a4');
  c.fillStyle = g;
  c.fillRect(0, h + 10 * s, B, H2);
  for (let i = 0; i < 90; i++) {
    const t = R();
    c.filter = `blur(${rr(1, 3) * s}px)`;
    c.fillStyle = css(hex(R() < 0.6 ? '#f7f3e2' : '#8fa79c'), rr(0.2, 0.5));
    c.beginPath();
    c.ellipse(rr(-10, 810) * s, h + (22 + t * 340) * s, rr(14, 30 + t * 60) * s, rr(1, 1.6 + t * 2) * s, 0, 0, 7);
    c.fill();
  }
  // pollen riet en biezen aan de kanten
  for (let i = 0; i < 260; i++) {
    const l = i % 2,
      x = l ? rr(-20, 130) : rr(670, 820),
      y = h + rr(20, 90) * s,
      len = rr(40, 130) * s;
    if (i % 40 === 0) c.filter = `blur(${rr(2.4, 4.4) * s}px)`;
    c.strokeStyle = css(hex(['#8ca35c', '#a4b36e', '#c4b67c', '#738c4c'][(R() * 4) | 0]), rr(0.4, 0.8));
    c.lineWidth = rr(2, 5) * s;
    c.beginPath();
    c.moveTo(x * s, y);
    c.quadraticCurveTo((x + 3) * s, y - len * 0.6, (x + rr(-14, 18)) * s, y - len);
    c.stroke();
  }
  c.filter = 'none';
  return k;
}
{
  const { ral30, snav31, ks38, dief8, jager39 } = HULP6,
    PH = SOORT.porseleinhoen,
    KS = SOORT.kleinestrandloper,
    GK = SOORT.grauwekiekendief,
    KJ = SOORT.kleinejager;
  Object.assign(SOORT, {
    kleinwaterhoen: { ...PH, decor: dijkplas, band: '#8f9a56', kleed: {} },
    kleinstwaterhoen: { ...PH, ...snav31(PH, [163, 196], 0.9, 0.9), decor: dijkplas, band: '#a79a86', kleed: {} },
    temmincksstrandloper: { ...KS, decor: dijkplas, kleed: {} },
    steppekiekendief: { ...GK, decor: dijkplas, kleed: {} },
    kleinstejager: {
      ...KJ,
      decor: dijkplas,
      zit: c => paal(c, 392, 580, 190, { kl: '#8f8474' }),
      staartf: (c, S, q) => {
        const o = { links: q('#4b4540'), rechts: q('#393430'), rand: q('#6f6860'), randdik: 0.12, schaduw: 0.3, punt: 0.7, spits: 1.4 };
        for (const [e, b] of [
          [[704, 462], -3],
          [[710, 446], -5]
        ])
          pen(c, [560, 384], e, b, 14, o);
        // twee heel lange, soepele linten
        if (S.lang)
          for (const [m, e, b] of [
            [[690, 440], [782, 604], -26],
            [[700, 430], [794, 580], -28]
          ]) {
            pen(c, [580, 390], m, -4, 7.4, { ...o, punt: 1, spits: 1 });
            pen(c, [m[0] - 26, m[1] - 12], e, b, 6.6, { ...o, punt: 0.3, spits: 1 });
          }
      },
      kleed: {}
    }
  });
  /* ---------- klein waterhoen ---------- */
  const klein = o => {
    const k = ral30(o),
      over = k.over;
    k.over = (c, e) => {
      over(c, e);
      if (o.schoon)
        // de flank is effen, alleen helemaal achteraan zitten een paar lichte bandjes
        veren(
          c,
          [
            [262, 352],
            [320, 338],
            [400, 344],
            [470, 360],
            [478, 420],
            [440, 486],
            [340, 490],
            [280, 440]
          ],
          (x, y) => mix(hex(o.flank), hex(o.schoon), klem((y - 380) / 110) * 0.6 + rr(0, 0.2)),
          [0.96, 0.26],
          { lang: 24, aantal: 2200, a: 0.96 }
        );
      if (o.wittik)
        // witte krabbels op de rug
        for (let i = 0; i < o.wittik; i++) {
          const t = R(),
            x = 300 + t * 270,
            y = 270 + t * 66 + rr(-26, 26);
          for (let j = 0; j < 4; j++) pluk(c, x + rr(-2, 2), y + rr(-2, 2), 0.3 + rr(-0.5, 0.5), rr(6, 11), hex('#f5f1e6'), 0.9, 1.1, 3, 0.2);
        }
    };
    k.onder = o.onder;
    k.staart = { kl: '#54422f', rand: '#93744c', buiten: o.onder };
    return k;
  };
  const roodbasis = [
    [
      [148, 178],
      [168, 176],
      [170, 206],
      [154, 212]
    ],
    '#cf4a2c',
    3,
    0.85
  ];
  Object.assign(SOORT.kleinwaterhoen.kleed, {
    m: klein({
      kruin: '#6f5a3e',
      kop: '#7d8b98',
      hals: '#7b8996',
      borst: '#7d8a96',
      nek: '#7d6748',
      rug: '#94754c',
      flank: '#7f8a93',
      schoon: '#8e8f8c',
      buik: '#93968f',
      teugel: '#5b656e',
      pet: '#4a3b2a',
      zwart: '#2a2119',
      band: '#6b6a64',
      wit: '#cfcbbf',
      onder: '#6a6458',
      snavel: ['#a5b04a', '#7c8a38'],
      punt: '#8c9a40',
      iris: '#c8402a',
      ring: '#c25a3c',
      vr: '#c29f6c',
      poot: '#8f9a56',
      wittik: 14,
      vlek: [roodbasis]
    }),
    v: klein({
      kruin: '#7a6242',
      kop: '#b3b1ab',
      hals: '#dcc39c',
      borst: '#dcbf92',
      nek: '#8a7050',
      rug: '#9c7c52',
      flank: '#d8ba8e',
      schoon: '#dcc6a2',
      buik: '#dfc9a6',
      teugel: '#a29d92',
      pet: '#54432f',
      zwart: '#2e241b',
      band: '#8f7a5a',
      wit: '#ece2cc',
      onder: '#85745a',
      snavel: ['#a5b04a', '#7c8a38'],
      punt: '#8c9a40',
      iris: '#bf4a30',
      ring: '#c25a3c',
      vr: '#c9a672',
      poot: '#8f9a56',
      wittik: 16,
      vlek: [
        roodbasis,
        [
          [
            [166, 208],
            [200, 212],
            [212, 238],
            [204, 262],
            [180, 258],
            [170, 234]
          ],
          '#f3ecdc',
          8,
          0.9
        ]
      ]
    })
  });
  /* ---------- kleinst waterhoen ---------- */
  Object.assign(SOORT.kleinstwaterhoen.kleed, {
    m: klein({
      kruin: '#8a5c36',
      kop: '#74879a',
      hals: '#72859a',
      borst: '#758899',
      nek: '#8f6038',
      rug: '#a06a3a',
      flank: '#5a4f48',
      buik: '#8a9097',
      teugel: '#56667a',
      pet: '#4a3322',
      zwart: '#241a13',
      band: '#2b2522',
      wit: '#f6f3ea',
      onder: '#3a332d',
      snavel: ['#86964a', '#5f7034'],
      punt: '#6b7a3a',
      iris: '#c23a24',
      ring: '#b85a40',
      vr: '#c08a54',
      poot: '#a79a86',
      wittik: 60
    }),
    j: klein({
      dons: 1.04,
      kruin: '#8a6440',
      kop: '#cbb591',
      hals: '#e6dac2',
      borst: '#e2d0ae',
      nek: '#946d46',
      rug: '#a37446',
      flank: '#a58c68',
      buik: '#ece2ce',
      teugel: '#a3875f',
      pet: '#54402c',
      zwart: '#2c2119',
      band: '#7d654a',
      wit: '#f4eddd',
      onder: '#7a6850',
      snavel: ['#94925c', '#6b6a42'],
      punt: '#6f6d46',
      iris: '#7d6a3c',
      ring: '#c7b48e',
      vr: '#c79a64',
      poot: '#a89c88',
      wittik: 46
    })
  });
  /* ---------- Temmincks strandloper ---------- */
  Object.assign(SOORT.temmincksstrandloper.kleed, {
    m: ks38({
      kruin: '#7b6d59',
      nek: '#8c7f6b',
      wang: '#998b75',
      hals: '#a4967f',
      borst: '#ab9d86',
      rug: '#80725c',
      flank: '#fbf9f2',
      buik: '#fdfcf8',
      dek: '#897b66',
      slag: '#4d453b',
      rand: '#b3a58b',
      schub: '#3b3128',
      zoom: '#b99a6e',
      zd: 0.18,
      vuur: '#a9764a',
      vuurn: 0.16,
      streep: '#574a3a',
      sn: 360,
      sa: 0.42,
      brauw: '#b9ac96',
      poot: '#b8a75c'
    }),
    j: ks38({
      kruin: '#85786a',
      nek: '#968a78',
      wang: '#a2957f',
      hals: '#afa28b',
      borst: '#b9ac94',
      rug: '#8a7d6a',
      flank: '#fbf9f3',
      buik: '#fdfcf8',
      dek: '#93866f',
      slag: '#4f473d',
      rand: '#d9c9a6',
      schub: '#5a4d3e',
      zoom: '#dcc9a0',
      zd: 0.14,
      streep: '#6f6250',
      sn: 90,
      sa: 0.26,
      brauw: '#c2b59e',
      poot: '#b0a25e'
    })
  });
  /* ---------- steppekiekendief ---------- */
  const bleek = dief8({
    kruin: '#c1c7ca',
    nek: '#bcc3c7',
    wang: '#dfe1df',
    keel: '#eceae4',
    borst: '#eeede7',
    borst2: '#f3f1eb',
    buik: '#f7f5ee',
    rug: '#a3acb2',
    stuit: '#b9c0c4',
    broek: '#f6f4ed',
    masker: '#a9b1b6',
    ma: 0.2,
    iris: '#f0c52c',
    om: '#8d979d',
    w: gewoon('#a6afb5', '#8f999f', '#c9cfd2', {
      klein: [
        [205, 205, '#b0b8bd'],
        [250, 185, '#aab3b9'],
        [295, 190, '#a3acb2']
      ],
      arm: { links: '#b0b9be', rechts: '#9ba5ab', rand: '#cdd3d5', randdik: 0.16 },
      // smalle zwarte wig in de vleugelpunt
      hand: { links: '#a0a9af', rechts: '#8d979d', rand: '#c3c9cc', randdik: 0.14, kleurT: t => (t > 0.34 ? hex('#26262b') : null) }
    }),
    staart: { kl: '#c3cace', buiten: '#ecebe5', rand: '#dde1e2' }
  });
  const KRAAG = [
      [262, 176],
      [286, 166],
      [306, 168],
      [322, 186],
      [306, 206],
      [276, 226],
      [246, 236],
      [226, 228],
      [240, 212],
      [258, 196]
    ],
    NEKDONKER = [
      [312, 178],
      [336, 200],
      [342, 232],
      [316, 254],
      [276, 262],
      [244, 256],
      [250, 240],
      [286, 228],
      [312, 206]
    ],
    steppev = dief8({
      kruin: '#6b513b',
      nek: '#7f634a',
      wang: '#5b4433',
      keel: '#efe0c4',
      borst: '#e2cba6',
      borst2: '#ecdab8',
      buik: '#f1e3c8',
      rug: '#604a3a',
      broek: '#efdfc2',
      streep: '#7a5236',
      sn: 340,
      sa: 0.6,
      masker: '#33251b',
      ma: 0.8,
      iris: '#e6bc3c',
      om: '#f4ebd8',
      vlek: [
        [
          [
            [228, 98],
            [252, 88],
            [278, 98],
            [276, 108],
            [252, 104],
            [234, 110]
          ],
          '#f6eedc',
          4,
          0.95
        ],
        [
          [
            [226, 134],
            [252, 134],
            [262, 142],
            [246, 150],
            [228, 148]
          ],
          '#f3e9d5',
          4,
          0.9
        ],
        [
          [
            [262, 134],
            [286, 122],
            [306, 132],
            [308, 158],
            [288, 178],
            [262, 170],
            [254, 152]
          ],
          '#3d2c20',
          5,
          0.95
        ],
        [KRAAG, '#f4e9d2', 4, 0.95],
        [NEKDONKER, '#5a4333', 7, 0.8]
      ],
      w: gewoon('#5f4a3b', '#3b2e26', '#a5865f', {
        klein: [
          [205, 205, '#93734f'],
          [250, 185, '#70573f'],
          [295, 190, '#5f4a3b']
        ],
        hand: { links: '#41332b', rechts: '#302621', rand: '#7d654e', randdik: 0.16 }
      }),
      staart: { kl: '#a08a69', buiten: '#bb9f78', rand: '#e2d2b4', kleurT: t => (Math.sin(t * 28) > 0.3 ? hex('#4f3c2e') : null) }
    });
  Object.assign(SOORT.steppekiekendief.kleed, { m: bleek, v: steppev });
  /* ---------- kleinste jager ---------- */
  const PETK = [
    [180, 236],
    [186, 204],
    [208, 180],
    [240, 171],
    [274, 184],
    [288, 208],
    [280, 226],
    [252, 224],
    [226, 224],
    [204, 232],
    [190, 242]
  ];
  Object.assign(SOORT.kleinstejager.kleed, {
    m: (() => {
      const k = jager39({
        rug: '#7f7a74',
        dek: '#7b766f',
        schub: '#6f6a64',
        rand: '#a19b92',
        arm: '#4b4641',
        kop: '#f4ecd6',
        nek: '#f0e0b4',
        hals: '#f7f1e2',
        borst: '#f6f3ea',
        buik: '#d9d5cd',
        licht: '#8f8a82',
        n: 40
      });
      k.vlek = [[PETK, '#26221f', 4, 1]];
      k.lang = 1;
      k.borstel = '#26221f';
      k.na = c => {
        for (let i = 0; i < 280; i++) pluk(c, rr(228, 296), rr(236, 290), 0.9 + rr(-0.3, 0.3), rr(9, 16), hex('#efd98e'), 0.42, 0.7, 3, 0.2);
      };
      k.w = { ...k.w, hand: () => ({ links: '#35302c', rechts: '#272321', rand: '#57514b', randdik: 0.12 }) };
      k.poot = '#6f7a84';
      return k;
    })(),
    j: (() => {
      const k = jager39({
        rug: '#6a625a',
        dek: '#645c54',
        schub: '#544c45',
        rand: '#cfc4b2',
        arm: '#5a524b',
        kop: '#b3aa9c',
        nek: '#b9b0a2',
        hals: '#a59c8f',
        borst: '#a89f93',
        buik: '#d6d0c4',
        licht: '#e4ddcf',
        n: 260
      });
      const na = k.na;
      k.na = (c, e) => {
        na && na(c, e);
        // fijne, koele bandjes op de flank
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
          { kl: '#6a625a', romp: SOORT.kleinstejager.romp, n: 70, stap: 18, br: 14, dik: 6, bol: 3, pijl: 2, richting: e.richting, a: 0.55 }
        );
      };
      k.poot = '#8d9aa5';
      return k;
    })()
  });
}
