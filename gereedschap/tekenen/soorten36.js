// Zesendertigste groep, op de stille hei: tapuit, boomleeuwerik, nachtzwaluw, klapekster en sprinkhaanzanger.
// Achtergrond: de hei van groep tien, in laat avondlicht met een bleke maan.
function avondhei(B, H2) {
  const k = hei(B, H2),
    c = k.getContext('2d'),
    s = B / 800;
  c.save();
  c.globalCompositeOperation = 'multiply';
  const g = c.createLinearGradient(0, 0, 0, H2);
  g.addColorStop(0, '#b9bfd6');
  g.addColorStop(0.45, '#f6d9bd');
  g.addColorStop(1, '#cdb3b6');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.restore();
  c.filter = `blur(${7 * s}px)`;
  c.fillStyle = 'rgba(255,248,228,.62)';
  c.beginPath();
  c.arc(640 * s, 0.17 * H2, 34 * s, 0, 7);
  c.fill();
  c.filter = 'none';
  return k;
}
{
  const { paap10, leeuw10, lijntje10, riet25, klauw34, meeuw, rietz15, spikkel16, KOPZ16 } = HULP6,
    LW = SOORT.leeuwerik,
    GK = SOORT.grauweklauwier,
    KM = SOORT.kokmeeuw,
    ZANDPOOT = [
      [
        [322, 498],
        [310, 628]
      ],
      [
        [280, 486],
        [246, 632]
      ]
    ];
  // dikke dode tak, waar de nachtzwaluw in de lengte op ligt
  const ligtak = c => {
    tak(
      c,
      [
        [-30, 474],
        [160, 466],
        [380, 454],
        [600, 462],
        [840, 438]
      ],
      64,
      44,
      hex('#7a6a5c'),
      { knoop: [0.22, 0.74], mos: ['#b6b896', '#cfcfb0'], grens: 0.8 }
    );
    tak(
      c,
      [
        [640, 454],
        [716, 400],
        [768, 300]
      ],
      16,
      6,
      hex('#7a6a5c')
    );
  };
  const nz = ([x, y, ...r]) => [x, y, ...r];
  Object.assign(SOORT, {
    echtetapuit: {
      ...SOORT.paapje,
      decor: avondhei,
      schuif: [6, 10],
      poten: ZANDPOOT,
      staart: { van: [444, 456], naar: [620, 612], dik: 1 },
      zit: LW.zit,
      voor: LW.voor,
      kleed: {}
    },
    boomleeuwerik: { ...LW, decor: avondhei, staart: { van: [456, 466], naar: [628, 616], dik: 0.96 }, kleed: {} },
    nachtzwaluw: {
      ...KM,
      decor: avondhei,
      schuif: [-10, 70],
      romp: KM.romp.map(nz),
      richt: KM.richt.map(nz),
      geo: Object.fromEntries(Object.entries(KM.geo).map(([a, b]) => [a, nz(b)])),
      oog: [220, 216, 12.6],
      boven: [
        [158, 248.0],
        [164, 238.0],
        [180, 230.0],
        [196, 228.0],
        [200, 238.0],
        [184, 244.0],
        [166, 248.0]
      ],
      beneden: [
        [162, 250.0],
        [184, 245.0],
        [200, 240.0],
        [198, 249.0],
        [182, 253.0]
      ],
      mond: [
        [160, 249.0],
        [184, 244.4],
        [214, 243.0]
      ],
      basis: [196, 226, 252],
      vleugel: KM.vleugel.map(nz),
      wdik: 1.2,
      zit: ligtak,
      voet: () => {},
      voor: c => struikhei(c, 90, 790, 130, 8, 62),
      kleed: {}
    },
    klapekster: {
      ...GK,
      decor: avondhei,
      staart: { ...GK.staart, naar: [GK.staart.naar[0] + 26, GK.staart.naar[1] + 26] },
      kleed: {}
    },
    sprinkhaanzanger: { ...SOORT.rietzanger, decor: avondhei, kleed: {} }
  });
  /* ---------- tapuit ---------- */
  const zwartwit = (k, zw) => {
    k.staart = {
      kl: zw,
      buiten: zw,
      rand: mixh(zw, '#8a8078', 0.3),
      kleurT: t => (t + rr(-0.03, 0.03) < 0.42 ? hex('#f7f4ec') : null),
      buitenT: t => (t + rr(-0.02, 0.02) < 0.66 ? hex('#f7f4ec') : null)
    };
    return k;
  };
  Object.assign(SOORT.echtetapuit.kleed, {
    m: zwartwit(
      paap10({
        rug: '#a4adb7',
        streep: '#959ea8',
        masker: '#1d1b1d',
        brauw: '#f7f3e9',
        borst: '#eecb98',
        flank: '#f3dfbe',
        buik: '#f8f2e4',
        dek: '#2a2627',
        slag: '#1e1b1c',
        rand: '#4a4444',
        stuit: '#f7f4ec'
      }),
      '#1e1b1c'
    ),
    v: zwartwit(
      paap10({
        rug: '#a3937f',
        streep: '#94836e',
        masker: '#7c664f',
        ma: 0.7,
        brauw: '#efe2c8',
        borst: '#e6c69a',
        flank: '#eedbbb',
        buik: '#f7efdf',
        dek: '#5b4b3e',
        slag: '#42372f',
        rand: '#a78f70',
        stuit: '#f4efe4'
      }),
      '#2c2522'
    )
  });
  /* ---------- boomleeuwerik ---------- */
  const boom = o => {
    const k = leeuw10(o),
      over = k.over;
    k.over = (c, e) => {
      over(c, e);
      // brede, lichte wenkbrauw die in de nek bijna samenkomt
      lijntje10(
        c,
        [
          [152, 146],
          [178, 128],
          [212, 122],
          [246, 136],
          [276, 164]
        ],
        5,
        420,
        o.brauw,
        0.9,
        11
      );
      // zwart-wit blokje aan de rand van de vleugel
    };
    k.schild = c => {
      k0 && k0(c);
      for (const [x, y, kl] of [
        [236, 306, '#f6efdd'],
        [246, 324, '#2b211a'],
        [258, 342, '#f6efdd']
      ])
        veren(
          c,
          [
            [x - 9, y - 9],
            [x + 12, y - 5],
            [x + 13, y + 9],
            [x - 7, y + 8]
          ],
          kl,
          [0.5, 0.86],
          { lang: 11, aantal: 160, a: 0.96 }
        );
    };
    const k0 = leeuw10(o).schild;
    return k;
  };
  Object.assign(SOORT.boomleeuwerik.kleed, {
    m: boom({
      kruin: '#a07c54',
      rug: '#b08c62',
      keel: '#f6eedc',
      wang: '#a9764a',
      borst: '#ecdcbc',
      flank: '#f1e6d0',
      buik: '#f9f4e8',
      brauw: '#faf4e4',
      streep: '#3c2c1f',
      dek: '#9b7a54',
      slag: '#4f4035',
      rand: '#dcbc8c',
      bn: 260,
      kuif: 1
    }),
    j: boom({
      kruin: '#96744e',
      rug: '#a5835c',
      keel: '#f6eedc',
      wang: '#b08a60',
      borst: '#eadcc0',
      flank: '#f1e7d4',
      buik: '#f9f4e8',
      brauw: '#f6ecd6',
      streep: '#47372a',
      dek: '#937452',
      slag: '#54453a',
      rand: '#ecd6ae',
      schub: 1
    })
  });
  /* ---------- nachtzwaluw ---------- */
  const NLIJF = [
      [210, 264],
      [290, 294],
      [400, 384],
      [560, 420],
      [500, 464],
      [380, 454],
      [280, 404],
      [220, 334]
    ],
    NKOP = KOPZ16.map(nz),
    NRUG = [
      [270, 226],
      [340, 254],
      [470, 304],
      [620, 364],
      [560, 374],
      [420, 334],
      [310, 294]
    ];
  const nacht = o => {
    const k = meeuw({
      dons: 0.96,
      kop: o.kop,
      hals: o.borst,
      borst: o.borst,
      buik: o.buik,
      rug: o.rug,
      dek: o.dek,
      schub: o.schub,
      rand: o.rand,
      armrand: o.rand,
      hand: '#4a3c32',
      handrand: '#9a8468',
      st: '#8c7a66',
      stband: '#40332a',
      snavel: ['#3b322d', '#1f1a18'],
      iris: '#1c1210',
      om: '#4a3b30',
      ring: '#b59a78',
      ringw: 1.6,
      poot: '#8a7464',
      na: (c, e) => {
        bandjes(c, NLIJF, { kl: o.schub, romp: KM.romp.map(nz), n: 170, stap: 13, br: 17, dik: 2.6, bol: 4, richting: e.richting, a: 0.7 });
        strepen7(c, NKOP, { n: 460, richting: e.richting, lang: 9, kl: o.schub, a: 0.6, br: 1.3 });
        strepen7(c, NKOP, { n: 260, richting: e.richting, lang: 8, kl: o.licht, a: 0.6, br: 1.3 });
      }
    });
    k.veld = velden(KM.geo, {
      kruin: o.kop,
      nek: o.kop,
      wang: o.kop,
      hals: o.borst,
      borst: o.borst,
      rug: o.rug,
      flank: o.buik,
      buik: o.buik,
      stuit: o.rug
    });
    const over = k.over;
    k.over = (c, e) => {
      over && over(c, e);
      strepen7(c, NRUG, { n: 60, richting: e.richting, lang: 30, kl: '#2f241d', a: 0.8, br: 2.6 });
      strepen7(c, NRUG, { n: 260, richting: e.richting, lang: 10, kl: o.licht, a: 0.5, br: 1.2 });
      // rij lichte vlekken op de schouder
      for (let i = 0; i < 7; i++) {
        const x = 312 + i * 29,
          y = 330 + i * 9;
        veren(
          c,
          [
            [x - 10, y - 6],
            [x + 12, y - 1],
            [x + 10, y + 8],
            [x - 9, y + 3]
          ],
          o.vlek,
          [0.94, 0.32],
          { lang: 12, aantal: 90, a: 0.95 }
        );
      }
    };
    k.schild = c => {
      // lichte baardstreep en stijve snorharen
      lijntje10(
        c,
        [
          [196, 256],
          [222, 268],
          [252, 276],
          [276, 272]
        ],
        3.4,
        240,
        '#efe4cc',
        0.92,
        10
      );
      c.strokeStyle = 'rgba(30,22,18,.8)';
      c.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.moveTo(196 + i * 2.6, 240 + i * 1.4);
        c.quadraticCurveTo(180 + i * 3, 248 + i * 3, 170 + i * 4, 260 + i * 3.4);
        c.stroke();
      }
    };
    if (o.wit)
      k.w.hand = i => ({
        links: '#3f332b',
        rechts: '#2c231e',
        rand: '#8a7459',
        randdik: 0.14,
        kleurT: t => (t > 0.62 && t < 0.72 ? hex('#f7f2e6') : null)
      });
    return k;
  };
  Object.assign(SOORT.nachtzwaluw.kleed, {
    m: nacht({
      kop: '#8f8272',
      borst: '#83705c',
      buik: '#b3997a',
      rug: '#8b7e6f',
      dek: '#7d6856',
      schub: '#3f3128',
      rand: '#c9ad84',
      licht: '#d8c8ac',
      vlek: '#ecd6a8',
      wit: 1
    }),
    v: nacht({
      kop: '#94836e',
      borst: '#8a745c',
      buik: '#bb9e7c',
      rug: '#917f6a',
      dek: '#836b55',
      schub: '#46362b',
      rand: '#cdae82',
      licht: '#dac7a6',
      vlek: '#e4c794'
    })
  });
  /* ---------- klapekster ---------- */
  const ekster = o => {
    const k = klauw34(o);
    k.w.hand = { links: '#242226', rechts: '#19171a', rand: '#48454a', randdik: 0.12, kleurT: t => (t < 0.34 ? hex('#f7f4ec') : null) };
    return k;
  };
  const vlekje = k => {
    // witte vlek aan de voet van de handpennen
    k.schild = c =>
      veren(
        c,
        [
          [356, 424],
          [392, 436],
          [424, 470],
          [416, 484],
          [384, 470],
          [356, 444]
        ],
        '#f7f4ec',
        [0.66, 0.75],
        { lang: 18, aantal: 420, a: 0.95 }
      );
    return k;
  };
  const EST = { kl: '#1d1b1f', rand: '#3c393e', buiten: '#f5f2ea', buitenT: t => (t < 0.56 ? hex('#1d1b1f') : null) };
  Object.assign(SOORT.klapekster.kleed, {
    m: vlekje(
      ekster({
        kruin: '#b3bac1',
        rug: '#aab2ba',
        stuit: '#c6cbd0',
        borst: '#f3f1ea',
        flank: '#eeece6',
        brauw: '#f6f4ee',
        masker: '#18171a',
        mw: 7.4,
        ring: '#39363a',
        snavel: ['#37353a', '#141316'],
        dek: '#242226',
        rand: '#6a676c',
        staart: EST
      })
    ),
    j: vlekje(
      ekster({
        dons: 1,
        kruin: '#b3b1ac',
        rug: '#aba9a4',
        stuit: '#c2beb6',
        borst: '#ece6da',
        flank: '#e6dfd2',
        brauw: '#eee9dd',
        masker: '#3a3432',
        mw: 6,
        ring: '#5a5350',
        snavel: ['#6d645d', '#37302d'],
        dek: '#3a3536',
        rand: '#b0a797',
        schub: '#a2988b',
        staart: EST
      })
    )
  });
  /* ---------- sprinkhaanzanger ---------- */
  const sprink = o => {
    const k = riet25(o);
    k.vlek = [k.vlek[2]];
    k.na = (c, e) => {
      lijntje10(
        c,
        [
          [156, 146],
          [178, 134],
          [206, 132],
          [232, 142]
        ],
        2.4,
        110,
        '#e9dcb8',
        0.6,
        9
      );
      strepen(c, e, { vak: [160, 84, 300, 150], n: 90, kl: '#4a3d28', lang: 10, a: 0.6, waar: (x, y) => y < 122 + Math.max(0, x - 232) * 0.6 });
      strepen(c, e, { vak: [140, 214, 240, 270], n: 34, kl: '#6b573c', lang: 8, a: 0.6 });
    };
    k.over = (c, e) =>
      strepen(c, e, {
        vak: [240, 130, 470, 400],
        n: 210,
        kl: '#40331f',
        lang: 18,
        a: 0.7,
        dik: 3,
        waar: (x, y) => e.buiten(x, y) && y < x * 0.94 - 50
      });
    k.staart = { kl: '#75643f', rand: '#978459' };
    return k;
  };
  Object.assign(SOORT.sprinkhaanzanger.kleed, {
    m: sprink({
      rug: '#93825a',
      kap: '#93825a',
      stuit: '#94815a',
      borst: '#e9dcbc',
      flank: '#d9c79c',
      buik: '#f3ebd6',
      dek: '#86754e',
      rand: '#b7a477'
    }),
    j: sprink({
      dons: 1.08,
      rug: '#a08a5c',
      kap: '#a08a5c',
      stuit: '#a18a5a',
      borst: '#eedfae',
      flank: '#e0cc92',
      buik: '#f5ebc8',
      dek: '#927d50',
      rand: '#c7b07c',
      mondhoek: '#efcb72'
    })
  });
}
