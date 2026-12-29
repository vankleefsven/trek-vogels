// Achtenveertigste groep, zeldzame zangers in de herfst: bladkoning, roodmus, roodkopklauwier, grauwe gors en ortolaan.
// Achtergrond: duinen op een waddeneiland, met duindoorn vol oranje bessen en laag licht.
function doornduin(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    v = H2 / 760;
  zaad = 4807;
  const g = c.createLinearGradient(0, 0, 0, 0.7 * H2);
  g.addColorStop(0, '#b9cdd3');
  g.addColorStop(0.6, '#e2e2d4');
  g.addColorStop(1, '#f4e6c8');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  for (let i = 0; i < 30; i++) {
    const t = R();
    c.filter = `blur(${(17 - t * 7) * s}px)`;
    c.fillStyle = css(hex('#fbf6ea'), rr(0.2, 0.5));
    c.beginPath();
    c.ellipse(rr(-60, 860) * s, (50 + t * 250) * v, rr(60, 190) * (1.1 - t * 0.4) * s, rr(8, 20) * s, 0, 0, 7);
    c.fill();
  }
  const duin = (y, d, f, a, b, bl) => {
    c.filter = `blur(${bl * s}px)`;
    const q = c.createLinearGradient(0, (y - d) * v, 0, (y + 200) * v);
    q.addColorStop(0, a);
    q.addColorStop(1, b);
    c.fillStyle = q;
    c.beginPath();
    c.moveTo(-40 * s, H2 + 40);
    for (let x = -40; x <= 840; x += 16) c.lineTo(x * s, (y + Math.sin(x * f + y) * d + Math.sin(x * f * 2.6) * d * 0.3) * v);
    c.lineTo(840 * s, H2 + 40);
    c.fill();
  };
  // struiken met een waas van oranje bessen
  const struik = (y, n, r, bl, bes) => {
    c.filter = `blur(${bl * s}px)`;
    for (let i = 0; i < n; i++) {
      const x = rr(-30, 830);
      c.fillStyle = css(hex(['#8f9a78', '#a3a886', '#7d8a68', '#b0ae88'][(R() * 4) | 0]), rr(0.4, 0.75));
      c.beginPath();
      c.ellipse(x * s, (y + Math.sin(x * 0.017) * 18 + rr(-16, 14)) * v, rr(0.6, 1.2) * r * s, rr(0.5, 0.9) * r * s, 0, 0, 7);
      c.fill();
    }
    for (let i = 0; i < bes; i++) {
      const x = rr(-30, 830);
      c.fillStyle = css(hex(['#e08a34', '#d9782a', '#eda24a'][(R() * 3) | 0]), rr(0.4, 0.8));
      c.beginPath();
      c.arc(x * s, (y + Math.sin(x * 0.017) * 18 + rr(-20, 14)) * v, rr(0.1, 0.24) * r * s, 0, 7);
      c.fill();
    }
  };
  duin(404, 26, 0.008, '#e9d9b4', '#d6c79a', 9);
  struik(430, 90, 26, 8, 60);
  duin(486, 20, 0.0104, '#dfcfa2', '#c3b682', 7);
  struik(540, 130, 40, 9, 110);
  duin(640, 18, 0.007, '#c9bd88', '#a8a26c', 9);
  c.filter = 'none';
  return k;
}
{
  const { fluit33, klauw34, gors10, KOPG10, kneu18, maat39 } = HULP6,
    FL = SOORT.fluiter,
    KN = SOORT.kneu,
    GK = SOORT.grauweklauwier,
    GG = SOORT.geelgors,
    HOUT = hex('#8a8272');
  // tak van de duindoorn: grijs hout, smalle zilvergroene blaadjes en trossen oranje bessen
  const smalblad = (c, x, y, h, l) => {
    c.save();
    c.translate(x, y);
    c.rotate(h);
    c.shadowColor = 'rgba(40,44,30,.3)';
    c.shadowBlur = 3 * K;
    const g = c.createLinearGradient(0, -4, 0, 4),
      a = R() < 0.35;
    g.addColorStop(0, a ? '#c9cdb0' : '#96a27a');
    g.addColorStop(1, a ? '#a3aa88' : '#76855c');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(l * 0.45, -6.4, l, 0);
    c.quadraticCurveTo(l * 0.45, 6.4, 0, 0);
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(232,236,214,.6)';
    c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(2, 0);
    c.lineTo(l * 0.9, 0);
    c.stroke();
    c.restore();
  };
  const bes = (c, x, y, r) => {
    const g = c.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r);
    g.addColorStop(0, '#fbc87c');
    g.addColorStop(0.4, '#ec9434');
    g.addColorStop(1, '#b85d18');
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(x, y, r * 0.92, r, 0.2, 0, 7);
    c.fill();
    c.fillStyle = 'rgba(80,40,14,.8)';
    c.beginPath();
    c.arc(x + r * 0.2, y + r * 0.72, 1.1, 0, 7);
    c.fill();
  };
  const twijg = (c, L, w0, w1, blad, bessen) => {
    buis(c, L, w0, w1, HOUT);
    const u = lijn(L, 0, 20);
    for (let i = 0; i < blad; i++) {
      const j = (R() * (u.length - 3)) | 0,
        [x, y] = u[j],
        h = Math.atan2(u[j + 1][1] - y, u[j + 1][0] - x);
      smalblad(c, x, y, h + (R() < 0.5 ? 1 : -1) * rr(0.4, 1), rr(36, 58));
    }
    for (const t of bessen) {
      const [x, y] = u[Math.min(u.length - 1, (t * (u.length - 1)) | 0)];
      for (let i = 0; i < 13; i++) bes(c, x + rr(-19, 19), y + rr(-13, 15), rr(6.4, 8.6));
    }
  };
  const duindoorn = c => {
    zaad = 4811;
    buis(
      c,
      [
        [-20, 640],
        [150, 616],
        [330, 604],
        [540, 590],
        [820, 540]
      ],
      22,
      13,
      HOUT
    );
    twijg(
      c,
      [
        [96, 622],
        [60, 540],
        [44, 440]
      ],
      8,
      3,
      13,
      [0.2, 0.55]
    );
    twijg(
      c,
      [
        [676, 568],
        [730, 480],
        [752, 372]
      ],
      8,
      3,
      14,
      [0.18, 0.5, 0.78]
    );
    twijg(
      c,
      [
        [610, 584],
        [690, 640],
        [780, 668]
      ],
      7,
      3,
      11,
      [0.4, 0.75]
    );
    twijg(
      c,
      [
        [170, 616],
        [90, 668],
        [10, 690]
      ],
      7,
      3,
      11,
      [0.45, 0.8]
    );
    // doorns
    for (const [x, y, a] of [
      [230, 610, 1.4],
      [470, 596, 1.7],
      [560, 588, -1.3],
      [180, 612, -1.7]
    ])
      buis(
        c,
        [
          [x, y],
          [x + Math.cos(a) * 13, y + Math.sin(a) * 13],
          [x + Math.cos(a) * 27, y + Math.sin(a) * 27]
        ],
        5,
        0.8,
        HOUT
      );
  };
  const ZIT = { decor: doornduin, zit: duindoorn, voor: undefined };
  Object.assign(SOORT, {
    bladkoning: { ...FL, ...ZIT, poot: '#b08a72', kleed: {} },
    roodmus: { ...KN, ...ZIT, ...maat39(KN, [KN.basis[0], (KN.basis[1] + KN.basis[2]) / 2], 1.06, 1.2), poot: '#8a6a5c', kleed: {} },
    roodkopklauwier: { ...GK, ...ZIT, poot: '#3f3a3c', kleed: {} },
    grauwegors: { ...GG, ...ZIT, ...maat39(GG, [GG.basis[0], (GG.basis[1] + GG.basis[2]) / 2], 1.12, 1.22), kleed: {} },
    ortolaan: { ...GG, ...ZIT, kleed: {} }
  });
  /* ---------- bladkoning ---------- */
  const bladk = o => {
    const k = fluit33(o),
      punt = t => (t > 0.7 ? hex(o.band) : null);
    k.w = gewoon(mixh(o.rug, '#6e6a44', 0.3), '#4a4836', o.rand, {
      midden: { links: '#6a6c48', rechts: '#5a5b3f', rand: o.rand, randdik: 0.16, kleurT: punt },
      groot: { links: '#5a5b40', rechts: '#474836', rand: o.rand, randdik: 0.16, kleurT: punt },
      tert: { links: '#403f33', rechts: '#36352b', rand: o.band, randr: o.band, randdik: 0.28 },
      hand: { links: '#4d4c3a', rechts: '#35342a', rand: o.rand, randdik: 0.2 }
    });
    k.snavel = ['#5d5248', '#3a332e'];
    return k;
  };
  Object.assign(SOORT.bladkoning.kleed, {
    m: bladk({
      rug: '#8b9662',
      stuit: '#98a36c',
      keel: '#f3f1e2',
      borst: '#f2efde',
      flank: '#e6e4c6',
      brauw: '#f4eebc',
      wang: '#c3c192',
      rand: '#a9b06e',
      band: '#f3eec6'
    }),
    j: bladk({
      dons: 0.96,
      rug: '#8f9460',
      stuit: '#9ba26c',
      keel: '#f4f0dc',
      borst: '#f1ecd2',
      flank: '#e8e2bc',
      brauw: '#f2e8ac',
      wang: '#c8c08c',
      rand: '#b3b26e',
      band: '#f6eebc'
    })
  });
  /* ---------- roodmus ---------- */
  const RM = SOORT.roodmus;
  Object.assign(RM.kleed, {
    m: (() => {
      const k = kneu18({
        kop: '#b83230',
        nek: '#a0423a',
        rug: '#7d5848',
        stuit: '#b8403a',
        keel: '#c93a36',
        borst: '#cc4a44',
        flank: '#dfa693',
        buik: '#f1e6da',
        streep: '#8f4a3e',
        sn: 26,
        dek: '#6f5446',
        rand: '#b08a78',
        rugstreep: '#4b322a'
      });
      k.vlek = [];
      const na = k.na;
      k.na = (c, e) => {
        na(c, e);
        // donkerder veeg door het oog
        for (let i = 0; i < 150; i++) {
          const t = R();
          pluk(c, 158 + t * 96, 164 + t * 12 + rr(-6, 6), 0.2 + rr(-0.2, 0.2), rr(8, 13), hex('#7a2a28'), 0.36, 0.7, 3, 0.2);
        }
      };
      k.w = gewoon('#6f5446', '#40332c', '#a8816f', {
        midden: { links: '#5f473b', rechts: '#4d3a31', rand: '#c99a8a', randdik: 0.34 },
        groot: { links: '#5f473b', rechts: '#4a382f', rand: '#c99a8a', randdik: 0.26 },
        tert: { links: '#503d33', rechts: '#3e302a', rand: '#c4a08e', randr: '#c4a08e', randdik: 0.3 }
      });
      k.snavel = ['#8f8074', '#5a4e46'];
      k.staart = { kl: '#4a3a33', buiten: '#5a463d', rand: '#a07a6a' };
      return k;
    })(),
    v: (() => {
      const k = kneu18({
        kop: '#968a72',
        rug: '#8c7f66',
        stuit: '#988b70',
        keel: '#e4dcc8',
        borst: '#ddd2b9',
        flank: '#d8ccb1',
        buik: '#f1ebdc',
        streep: '#6b5d47',
        sn: 230,
        sa: 0.6,
        kruinstreep: '#5f5340',
        dek: '#85775e',
        rand: '#c9bd9f',
        rugstreep: '#5a4d3a'
      });
      k.vlek = [];
      k.w = gewoon('#85775e', '#463c30', '#b3a688', {
        midden: { links: '#6a5d49', rechts: '#574b3b', rand: '#e2d8bc', randdik: 0.36 },
        groot: { links: '#6a5d49', rechts: '#54493a', rand: '#e2d8bc', randdik: 0.26 },
        tert: { links: '#564a3b', rechts: '#443a2f', rand: '#cfc3a4', randr: '#cfc3a4', randdik: 0.3 }
      });
      k.snavel = ['#8f8578', '#5a5249'];
      k.staart = { kl: '#544839', buiten: '#62553f', rand: '#a3957a' };
      return k;
    })()
  });
  /* ---------- roodkopklauwier ---------- */
  const PET = [
      [176, 108],
      [196, 92],
      [226, 90],
      [258, 108],
      [284, 142],
      [306, 188],
      [322, 236],
      [306, 252],
      [278, 226],
      [254, 184],
      [236, 156],
      [208, 138],
      [182, 130]
    ],
    VOORK = [
      [138, 146],
      [142, 116],
      [164, 90],
      [190, 82],
      [204, 98],
      [204, 134],
      [170, 142],
      [150, 152]
    ];
  const roodkop = o => {
    const k = klauw34(o);
    k.veld = deelveld({ kruin: o.pet, nek: o.pet, rug: o.rug, stuit: '#f1ede4', keel: '#f8f4eb', borst: o.borst, flank: o.flank, buik: '#f7f3ea' });
    k.vlek = [
      [PET, o.pet, 5, 1],
      [VOORK, o.masker, 3, 1],
      ...(o.teugel
        ? [
            [
              [
                [142, 150],
                [156, 138],
                [172, 136],
                [172, 150],
                [156, 160]
              ],
              '#efe6d6',
              5,
              0.9
            ]
          ]
        : [])
    ];
    const na = k.na;
    k.na = (c, e) => {
      na(c, e);
      // masker loopt breed de hals in
      for (let i = 0; i < 520; i++) {
        const t = R();
        pluk(c, 228 + t * 52, 166 + t * 74 + rr(-15, 15), 0.95 + rr(-0.2, 0.2), rr(12, 20), hex(o.masker), 0.85, 0.8, 4, 0.16);
      }
    };
    // brede witte schoudervlek
    k.schild = c => {
      for (let i = 0; i < 8; i++) {
        const t = i / 7;
        pen(c, [292 + t * 64, 246 + t * 46], [364 + t * 88, 356 + t * 74], 5, 12, {
          links: hex(o.schouder),
          rechts: hex(mixh(o.schouder, '#b9b2a6', 0.3)),
          rand: hex('#ffffff'),
          randr: hex(mixh(o.schouder, '#b9b2a6', 0.2)),
          randdik: 0.14,
          punt: 0.4,
          spits: 1.4,
          schaduw: 0.3
        });
      }
    };
    k.w = gewoon(o.dek, '#1f1c1e', o.rand, {
      hand: { links: '#242123', rechts: '#1a181a', rand: o.rand, randdik: 0.12, kleurT: t => (t < 0.4 ? hex('#f4f0e6') : null) },
      tert: { links: o.dek, rechts: o.dek, rand: o.zoom, randr: o.zoom, randdik: 0.18 }
    });
    return k;
  };
  Object.assign(SOORT.roodkopklauwier.kleed, {
    m: roodkop({
      pet: '#a34d28',
      kruin: '#a34d28',
      rug: '#232023',
      stuit: '#f1ede4',
      borst: '#f8f3e8',
      flank: '#f4ead9',
      brauw: '#17161a',
      masker: '#17161a',
      mw: 9,
      ring: '#33302f',
      snavel: ['#3a383c', '#141316'],
      dek: '#262326',
      rand: '#4a4548',
      zoom: '#8f8678',
      schouder: '#f8f5ec',
      staart: { kl: '#1c1a1d', rand: '#38343a', buiten: '#f3efe6', buitenT: t => (t > 0.86 ? hex('#1c1a1d') : null) }
    }),
    v: roodkop({
      teugel: 1,
      pet: '#ab6440',
      kruin: '#ab6440',
      rug: '#5b4c43',
      stuit: '#eee7da',
      borst: '#f4ecdc',
      flank: '#eee0c8',
      brauw: '#4a3c35',
      masker: '#42362f',
      mw: 7,
      ring: '#8a7a6a',
      snavel: ['#4a4442', '#231f1f'],
      dek: '#4a3f38',
      rand: '#7a6a5c',
      zoom: '#b39f86',
      schub: '#c3ab8c',
      schouder: '#f0e9da',
      staart: { kl: '#352d29', rand: '#5b4e46', buiten: '#eee7da', buitenT: t => (t > 0.86 ? hex('#352d29') : null) }
    })
  });
  /* ---------- grauwe gors ---------- */
  const grauw = o => {
    const k = gors10({ ...o, ksa: 0.62, ka: 0.9 });
    k.snavel = ['#a89a78', '#7d7054'];
    k.ondersnavel = ['#e0cc94', '#b8a064'];
    k.oog = { iris: '#1d130d', om: mixh(o.kop, '#3a2d18', 0.5), ring: mixh(o.kop, '#fff8e8', 0.5), ringa: 0.7 };
    k.w = gewoon(o.dek, '#4d4236', o.rand, {
      midden: { links: '#5a4a3a', rechts: '#4a3d30', rand: o.rand, randdik: 0.4 },
      tert: { links: '#544536', rechts: '#44382c', rand: o.rand, randr: o.rand, randdik: 0.34 },
      hand: { links: '#4d4236', rechts: '#3a3128', rand: o.rand, randdik: 0.2 }
    });
    // geen wit in de staart
    k.staart = { kl: '#5a4c3e', buiten: '#74644f', rand: '#a8957a' };
    const na = k.na;
    k.na = (c, e) => {
      na(c, e);
      // donkere vlek midden op de borst
      for (let i = 0; i < 90; i++) pluk(c, 178 + rr(-18, 18), 292 + rr(-20, 24), 1.3 + rr(-0.2, 0.2), rr(12, 20), hex('#4f3f2f'), 0.5, 1, 4, 0.2);
    };
    return k;
  };
  Object.assign(SOORT.grauwegors.kleed, {
    m: grauw({
      kop: '#b3a387',
      nek: '#a5947a',
      rug: '#95836a',
      stuit: '#a08d72',
      borst: '#ddd0b6',
      flank: '#dccdb1',
      buik: '#efe7d5',
      onder: '#ece3d0',
      kstreep: '#5a4a38',
      kn: 240,
      bstreep: '#5b4a37',
      bn: 420,
      ba: 0.66,
      fstreep: '#6b5842',
      streep: '#4a3c2d',
      dek: '#8c7a60',
      rand: '#cdbb9a'
    }),
    j: grauw({
      kop: '#bfa87e',
      nek: '#b09a74',
      rug: '#9c8460',
      stuit: '#a8906a',
      borst: '#e3d0a6',
      flank: '#dfcda4',
      buik: '#f1e6ca',
      onder: '#ece0c2',
      kstreep: '#54432e',
      kn: 300,
      bstreep: '#54432e',
      bn: 500,
      ba: 0.62,
      fstreep: '#66523a',
      streep: '#3f3224',
      dek: '#907752',
      rand: '#e0ca9c'
    })
  });
  /* ---------- ortolaan ---------- */
  const KEELO = [
      [140, 186],
      [160, 196],
      [186, 214],
      [204, 236],
      [196, 262],
      [168, 262],
      [146, 236],
      [136, 208]
    ],
    SNOR = [
      [156, 180],
      [180, 190],
      [206, 204],
      [230, 212],
      [236, 224],
      [212, 222],
      [184, 208],
      [160, 194]
    ];
  const orto = o => {
    const k = gors10({ ...o, ksa: o.ksa || 0.12, kn: o.kn || 60 });
    k.vlek = [
      [KOPG10, o.kop, 7, 1],
      [
        [
          [140, 226],
          [176, 224],
          [226, 232],
          [262, 250],
          [262, 300],
          [226, 330],
          [178, 326],
          [148, 290]
        ],
        o.band,
        10,
        0.94
      ],
      [KEELO, o.geel, 4, 1],
      [SNOR, o.geel, 3, 0.96]
    ];
    const na = k.na;
    k.na = (c, e) => {
      na(c, e);
      // grijsgroene streep tussen snor en keel
      for (let i = 0; i < 240; i++) {
        const t = R();
        pluk(c, 150 + t * 62, 194 + t * 34 + rr(-3, 3), 0.55 + rr(-0.14, 0.14), rr(8, 13), hex(o.snor), 0.8, 0.8, 3, 0.18);
      }
    };
    k.snavel = ['#d9917a', '#b06a56'];
    k.ondersnavel = ['#e3a48e', '#bd7c68'];
    k.oog = { iris: '#26180f', om: mixh(o.kop, '#3a3a30', 0.4), ring: '#f1e08e', ringa: 1, ringw: 2.6 };
    k.poot = '#cf9a84';
    return k;
  };
  Object.assign(SOORT.ortolaan.kleed, {
    m: orto({
      kop: '#8d9784',
      nek: '#8b927c',
      rug: '#97714c',
      stuit: '#a3805a',
      borst: '#c98d5e',
      band: '#8f9a86',
      flank: '#cf9464',
      buik: '#d9a071',
      onder: '#dfae84',
      geel: '#efe08c',
      snor: '#7d8872',
      kstreep: '#6b745f',
      bstreep: '#a86a42',
      bn: 40,
      ba: 0.2,
      fstreep: '#a86a42',
      streep: '#3a2a1e',
      dek: '#8f6c49',
      rand: '#cda47a'
    }),
    v: orto({
      kop: '#9b977c',
      nek: '#98917a',
      rug: '#93775a',
      stuit: '#a0866a',
      borst: '#d3a880',
      band: '#aaa386',
      flank: '#d6ae88',
      buik: '#e2bf9c',
      onder: '#e4c8a8',
      geel: '#eee2ac',
      snor: '#7d765c',
      kstreep: '#5a523e',
      ksa: 0.5,
      kn: 170,
      bstreep: '#5f533e',
      bn: 170,
      ba: 0.56,
      fstreep: '#8f6a4a',
      streep: '#3f3125',
      dek: '#8a7054',
      rand: '#cfb492'
    })
  });
  Object.assign(HULP6, { bladk48: bladk });
}
