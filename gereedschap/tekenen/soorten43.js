// Drieënveertigste groep, in het struweel: braamsluiper, Cetti's zanger, graszanger, buidelmees en Europese kanarie.
// Achtergrond: dichte struiken in de vroege ochtendzon.
function struweel(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 4311;
  const g = c.createLinearGradient(0, 0, 0, H2);
  for (const [t, kl] of [
    [0, '#dfe8c8'],
    [0.5, '#cfdcb0'],
    [1, '#a9bd86']
  ])
    g.addColorStop(t, kl);
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  // bladerdek in lagen, met een open plek waar het licht doorheen valt
  for (const [n, waas, r0, kl, a] of [
    [90, 26, 74, ['#a9c083', '#bccf95', '#96b070'], 0.6],
    [120, 14, 44, ['#8dab66', '#a5bd78', '#7d9b58'], 0.5],
    [90, 8, 26, ['#7b9a55', '#93ae68', '#b2c583'], 0.42]
  ]) {
    c.filter = `blur(${waas * s}px)`;
    for (let i = 0; i < n; i++) {
      const x = rr(-40, 840),
        y = rr(-0.05, 1.05) * H2,
        d = Math.hypot((x - 500) / 330, (y / H2 - 0.34) / 0.36);
      if (d < 1 && R() > d * 0.7) continue;
      c.fillStyle = css(hex(kl[(R() * 3) | 0]), a * rr(0.6, 1.3));
      c.beginPath();
      c.ellipse(x * s, y, r0 * rr(0.5, 1.3) * s, r0 * rr(0.35, 0.8) * s, rr(-1, 1), 0, 7);
      c.fill();
    }
  }
  const zon = c.createRadialGradient(B * 0.63, H2 * 0.32, 0, B * 0.63, H2 * 0.32, B * 0.44);
  zon.addColorStop(0, 'rgba(255,250,218,.9)');
  zon.addColorStop(1, 'rgba(255,250,218,0)');
  c.filter = 'none';
  c.fillStyle = zon;
  c.fillRect(0, 0, B, H2);
  // lichtvlekken
  c.filter = `blur(${3.4 * s}px)`;
  for (let i = 0; i < 46; i++) {
    const r = rr(5, 20);
    c.fillStyle = `rgba(255,252,222,${rr(0.14, 0.42)})`;
    c.beginPath();
    c.arc(rr(0, 800) * s, rr(0, 1) * H2, r * s, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { gras18, rietz15, riet25, zwmees15, rietlijn, RIETZIT } = HULP6,
    { sij } = HULP5,
    GM = SOORT.grasmus,
    NG = SOORT.nachtegaal,
    RZ = SOORT.rietzanger,
    ZM = SOORT.zwartemees,
    SJ = SOORT.sijs,
    MEI = SOORT.ringmus.zit;
  const kleiner = L => L.map(([x, y]) => [154 - (154 - x) * 0.74, 164 + (y - 164) * 0.92]);
  Object.assign(SOORT, {
    braamsluiper: { ...GM, decor: struweel, zit: MEI, staart: { van: [456, 464], naar: [648, 652], dik: 1 }, poot: '#565a60', kleed: {} },
    cettiszanger: { ...NG, decor: struweel, zit: GM.zit, staart: { van: [446, 458], naar: [642, 640], dik: 1.42 }, poot: '#b08a72', kleed: {} },
    graszanger: { ...RZ, decor: struweel, zit: RIETZIT, staart: { ...RZ.staart, naar: [596, 604], dik: 1.2 }, poot: '#d0a184', kleed: {} },
    buidelmees: {
      ...ZM,
      decor: struweel,
      zit: RIETZIT,
      staart: { van: [444, 470], naar: [642, 646], vork: 1, dik: 0.94 },
      poot: '#3b4046',
      kleed: {}
    },
    kanarie: {
      ...SJ,
      boven: kleiner(SJ.boven),
      beneden: kleiner(SJ.beneden),
      mond: kleiner(SJ.mond),
      decor: struweel,
      zit: SOORT.gekraagderoodstaart.zit,
      poot: '#8a6a5a',
      kleed: {}
    }
  });
  /* ---------- braamsluiper ---------- */
  const OOR = [
      [150, 152],
      [176, 144],
      [208, 146],
      [244, 160],
      [266, 182],
      [250, 204],
      [216, 198],
      [186, 180],
      [156, 170]
    ],
    braams = o => {
      const k = gras18(o);
      k.vlek = [...k.vlek, [OOR, o.oor, 5, 0.9]];
      k.oog = { om: mixh(o.oor, '#1c1a1a', 0.5), iris: '#3b2a20', ring: o.oor, ringa: 0.4 };
      k.snavel = ['#55575b', '#2b2c2f'];
      k.ondersnavel = ['#8a8c90', '#4c4e52'];
      return k;
    };
  Object.assign(SOORT.braamsluiper.kleed, {
    m: braams({
      kop: '#8f979c',
      oor: '#5f656a',
      rug: '#988b7a',
      keel: '#fcfaf5',
      borst: '#f3ede4',
      flank: '#e4d8c9',
      buik: '#f8f4ec',
      roest: '#ab9d89',
      iris: '#3b2a20'
    }),
    j: braams({
      dons: 1.1,
      kop: '#9a9b97',
      oor: '#74756f',
      rug: '#a39178',
      keel: '#fbf7ee',
      borst: '#f1e8d9',
      flank: '#e4d6bf',
      buik: '#f8f2e6',
      roest: '#b8a68a',
      iris: '#33251c',
      mondhoek: '#efcb72'
    })
  });
  /* ---------- Cetti's zanger ---------- */
  const cetti = o => {
    const k = rietz15(o.rug, o.stuit, o.borst, o.flank, o.buik, o);
    k.veld = deelveld({ kruin: o.rug, nek: o.rug, rug: o.rug, stuit: o.stuit, keel: '#f0ebe2', borst: o.borst, flank: o.flank, buik: o.buik });
    k.vlek = [
      [
        [
          [198, 160],
          [232, 154],
          [260, 172],
          [256, 204],
          [226, 212],
          [198, 194]
        ],
        o.wang,
        8,
        0.85
      ]
    ];
    k.na = c => {
      // grijswitte wenkbrauw, met een donkere streep eronder
      rietlijn(
        c,
        [
          [154, 150],
          [176, 130],
          [206, 122],
          [236, 132],
          [256, 148]
        ],
        3.4,
        240,
        '#e6dfd2',
        0.85,
        10
      );
      rietlijn(
        c,
        [
          [156, 162],
          [178, 152],
          [214, 154],
          [240, 164]
        ],
        3,
        130,
        mixh(o.rug, '#1f120b', 0.5),
        0.7,
        9
      );
    };
    k.w = gewoon(o.rug, '#4a3226', mixh(o.rug, '#c98a58', 0.4));
    k.onder = mixh(o.flank, o.rug, 0.4);
    k.staart = { kl: mixh(o.rug, '#4a2a1a', 0.3), rand: mixh(o.rug, '#c98a58', 0.3) };
    return k;
  };
  Object.assign(SOORT.cettiszanger.kleed, {
    m: cetti({ rug: '#7f4b2d', stuit: '#8d512e', wang: '#8f7462', borst: '#d5cbbe', flank: '#b39a84', buik: '#ebe4d8', iris: '#33211a' }),
    j: cetti({
      dons: 1.1,
      rug: '#8a583a',
      stuit: '#985e3a',
      wang: '#a1826c',
      borst: '#d9cdb9',
      flank: '#bda288',
      buik: '#ede4d2',
      iris: '#2d1e17',
      mondhoek: '#efcb72'
    })
  });
  /* ---------- graszanger ---------- */
  const grasz = o => {
    const k = riet25(o);
    k.vlek = [
      [
        [
          [170, 122],
          [204, 112],
          [246, 134],
          [262, 168],
          [250, 204],
          [212, 212],
          [172, 196],
          [158, 160]
        ],
        o.gezicht,
        9,
        0.9
      ]
    ];
    k.na = (c, e) => {
      strepen(c, e, {
        vak: [150, 78, 290, 150],
        n: 150,
        kl: '#3a2c1e',
        lang: 13,
        a: 0.72,
        dik: 4,
        waar: (x, y) => y < 124 + Math.max(0, x - 226) * 0.7
      });
    };
    k.over = (c, e) => {
      // zwarte strepen met zandkleurige banen op de rug
      for (const [kl, n, d, a] of [
        ['#efd7a4', 150, 5, 0.7],
        ['#33271b', 210, 5, 0.8]
      ])
        strepen(c, e, { vak: [256, 150, 470, 400], n, kl, lang: 26, a, dik: d, waar: (x, y) => e.buiten(x, y) && y < x * 0.94 - 50 });
    };
    k.staart = {
      kl: '#8a6e48',
      rand: '#c7a672',
      kleurT: t => (t > 0.93 ? hex('#f7f1e2') : t > 0.78 ? hex('#33271b') : null),
      buitenT: t => (t > 0.9 ? hex('#f7f1e2') : t > 0.7 ? hex('#33271b') : null)
    };
    return k;
  };
  Object.assign(SOORT.graszanger.kleed, {
    m: grasz({
      rug: '#b8935c',
      kap: '#5b4936',
      gezicht: '#ecd6aa',
      stuit: '#c98f4c',
      borst: '#f3e3bf',
      flank: '#e6c287',
      buik: '#faf4e4',
      dek: '#a5834f',
      rand: '#e6c68c'
    }),
    j: grasz({
      dons: 1.08,
      rug: '#c09c62',
      kap: '#66523a',
      gezicht: '#f0dba6',
      stuit: '#cd9653',
      borst: '#f5e6b4',
      flank: '#e8c987',
      buik: '#faf2d6',
      dek: '#ab8a55',
      rand: '#ecd094',
      mondhoek: '#efcb72'
    })
  });
  /* ---------- buidelmees ---------- */
  const MASKB = [
      [146, 156],
      [158, 128],
      [184, 118],
      [214, 126],
      [246, 146],
      [264, 174],
      [250, 196],
      [220, 192],
      [190, 178],
      [160, 176]
    ],
    KOPB = [
      [136, 196],
      [142, 140],
      [170, 100],
      [212, 86],
      [254, 102],
      [282, 142],
      [288, 188],
      [262, 226],
      [206, 244],
      [156, 236]
    ],
    MANTELB = [
      [286, 190],
      [330, 206],
      [400, 270],
      [440, 336],
      [400, 340],
      [330, 290],
      [286, 246]
    ];
  const buidel = o => {
    const k = zwmees15({
      dons: o.dons,
      zwart: o.kop,
      glans: o.kop,
      wit: o.kop,
      rug: o.rug,
      stuit: o.stuit,
      borst: o.borst,
      flank: o.flank,
      buik: o.buik,
      streep: o.rand
    });
    k.vlek = [[KOPB, o.kop, 6, 1], ...(o.masker ? [[MASKB, o.masker, 3, 1]] : []), [MANTELB, o.rug, 9, 1]];
    if (o.vlekjes) k.na = (c, e) => strepen(c, e, { vak: [150, 240, 300, 400], n: 70, kl: '#b3683e', lang: 16, a: 0.5, dik: 5 });
    k.snavel = ['#6f757b', '#35393e'];
    k.borstel = o.masker || o.kop;
    k.oog = { om: o.masker || '#5b4c40', iris: '#2c1a13', ring: o.masker ? '#4a4648' : '#d9cbb6' };
    k.mondhoek = o.mondhoek;
    k.w = gewoon(o.rug, '#4a4038', o.rand, {
      midden: { links: o.rug, rechts: o.rug, rand: mixh(o.rug, '#e0a878', 0.4), randdik: 0.24 },
      groot: { links: mixh(o.rug, '#5a2a14', 0.4), rechts: mixh(o.rug, '#3a1a0c', 0.4), rand: o.rand, randdik: 0.3 },
      tert: { links: '#3f342c', rechts: '#342a24', rand: o.rand, randr: o.rand, randdik: 0.4 }
    });
    k.staart = { kl: '#4a4038', rand: o.rand };
    return k;
  };
  Object.assign(SOORT.buidelmees.kleed, {
    m: buidel({
      kop: '#cfd1d0',
      masker: '#1b191b',
      rug: '#9c5230',
      stuit: '#b08a68',
      borst: '#eddcc6',
      flank: '#e3c6a4',
      buik: '#f3e8d8',
      rand: '#e0c6a0',
      vlekjes: 1
    }),
    j: buidel({
      dons: 1.12,
      kop: '#c3a98c',
      rug: '#b0875f',
      stuit: '#bda080',
      borst: '#ecdcc2',
      flank: '#e2cba8',
      buik: '#f3e8d4',
      rand: '#dcc49e',
      mondhoek: '#efcf6a'
    })
  });
  /* ---------- Europese kanarie ---------- */
  const kan = (kop, rug, borst, buik, o) => {
    const k = sij(kop, rug, borst, buik, o.str, {
      van: 330,
      fl: 220,
      borststr: o.bs,
      kopstr: 1,
      licht: o.licht,
      ring: o.licht,
      w: undefined,
      rn: 130,
      ...o
    });
    k.snavel = ['#8d857a', '#5d564d'];
    k.ondersnavel = ['#b5aa9a', '#847a6c'];
    k.punt = undefined;
    k.w = gewoon(o.dek, '#3f3a2b', o.rand, {
      midden: { links: '#575034', rechts: '#4a442c', rand: o.rand, randdik: 0.4 },
      groot: { links: '#4f492f', rechts: '#423d28', rand: o.rand, randdik: 0.4 }
    });
    k.staart = { kl: '#3f3a2b', buiten: '#4a442f', rand: o.rand };
    return k;
  };
  const GEZG = [
    [142, 142],
    [160, 106],
    [190, 90],
    [214, 92],
    [206, 112],
    [186, 126],
    [214, 134],
    [262, 152],
    [286, 200],
    [262, 226],
    [246, 196],
    [214, 206],
    [180, 216],
    [150, 200]
  ];
  Object.assign(SOORT.kanarie.kleed, {
    m: kan('#a8a03c', '#8d8748', '#ecda3c', '#f6f2de', {
      str: '#4a4528',
      stuit: '#e9d63a',
      licht: '#c3bb62',
      dek: '#7d7844',
      rand: '#c9c27a',
      vlek: [[GEZG, '#f0de3e', 5, 0.98]]
    }),
    v: kan('#a39c62', '#918a62', '#e4dc92', '#f5f1e2', {
      str: '#4a4430',
      stuit: '#dcd062',
      licht: '#c6bf8c',
      bs: 1,
      dek: '#827b58',
      rand: '#cbc298',
      vlek: [[GEZG, '#e0d77e', 7, 0.8]]
    })
  });
}
