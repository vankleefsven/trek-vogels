// Negenenveertigste groep, exoten in het park: zwarte zwaan, Indische gans, flamingo, grote alexanderparkiet en rosse stekelstaart.
// Achtergrond: dezelfde parkvijver als in groep zesenveertig, maar in de lente, met bloesem.
function lentevijver(B, H2) {
  return parkvijver(B, H2, 1);
}
{
  const {
      lijf,
      golfjes,
      FLANK,
      zijde28,
      schouder28,
      KOP28,
      KONT28,
      kopvorm28,
      pennen22,
      zwaan14,
      GANSHALS,
      dunner,
      grijs24,
      hals24,
      bek24,
      laag24,
      park16,
      RING16,
      stork8,
      OO8,
      maat39
    } = HULP6,
    WE = SOORT.wildeeend,
    KZ = SOORT.knobbelzwaan,
    GG = SOORT.grauwegans,
    OO = SOORT.ooievaar,
    HB = SOORT.parkiet;
  // losse bloesemblaadjes op het water
  const bloesem = c => {
    zaad = 4931;
    for (let i = 0; i < 34; i++) {
      const x = rr(10, 790),
        y = rr(610, 780),
        r = rr(7, 13);
      c.save();
      c.translate(x, y);
      c.scale(1, 0.46);
      c.rotate(rr(0, 6.28));
      c.shadowColor = 'rgba(40,60,60,.35)';
      c.shadowBlur = 3 * K;
      c.shadowOffsetY = 2 * K;
      c.fillStyle = ['#f7dde0', '#f3c7cf', '#fbeceb'][(R() * 3) | 0];
      c.beginPath();
      c.moveTo(0, r);
      c.bezierCurveTo(-r * 1.2, r * 0.2, -r * 0.8, -r, 0, -r * 0.55);
      c.bezierCurveTo(r * 0.8, -r, r * 1.2, r * 0.2, 0, r);
      c.fill();
      c.restore();
    }
  };
  const PARK = {
    decor: lentevijver,
    zit: c => {
      zaad = 4932;
      rietkant(
        c,
        [
          [746, 200, 10, 18],
          [780, 270, 9, 8],
          [22, 280, 9, -10]
        ],
        520
      );
      rimpels(c, 440, 580, 60);
    },
    voor: c => {
      zaad = 4933;
      spiegel(c, 562, { lijf: [176, 706], midden: [430, 300] });
      bloesem(c);
    }
  };
  const IF = 0.96;
  Object.assign(SOORT, {
    zwartezwaan: { ...KZ, ...PARK, kleed: {} },
    indischegans: { ...bek24(hals24({ ...GG, romp: dunner(GANSHALS, 0.88) }, IF), 0.78, 0.82), ...PARK, kleed: {} },
    flamingo: {
      ...OO,
      decor: lentevijver,
      romp: [
        [212, 122],
        [212, 98],
        [226, 80],
        [250, 76],
        [270, 88],
        [278, 112],
        [272, 144],
        [260, 180],
        [256, 216],
        [270, 246],
        [308, 258],
        [366, 256],
        [430, 272],
        [490, 306],
        [544, 356],
        [582, 410],
        [592, 440],
        [566, 456],
        [506, 464],
        [440, 464],
        [366, 448],
        [304, 412],
        [260, 358],
        [232, 296],
        [218, 238],
        [218, 194],
        [230, 158],
        [232, 138]
      ],
      oog: [240, 106, 7.4],
      boven: [
        [138, 196],
        [134, 176],
        [140, 146],
        [156, 122],
        [182, 106],
        [212, 96],
        [220, 106],
        [214, 118],
        [190, 124],
        [170, 140],
        [158, 164],
        [150, 188],
        [144, 200]
      ],
      beneden: [
        [148, 198],
        [152, 188],
        [160, 164],
        [172, 141],
        [191, 125],
        [214, 119],
        [220, 130],
        [206, 142],
        [190, 160],
        [174, 186],
        [160, 200]
      ],
      mond: [
        [147, 198],
        [159, 163],
        [171, 140],
        [190, 124.6],
        [222, 116]
      ],
      basis: [214, 98, 132],
      vleugel: [
        [312, 282],
        [620, 476]
      ],
      staart: { van: [540, 420], naar: [608, 470], dik: 1.3 },
      zit: () => {},
      voet: (c, kl) => {
        stelt(
          c,
          [
            [462, 456],
            [484, 590],
            [470, 748]
          ],
          kl,
          12.4,
          { ver: 1, gras: 1 }
        );
        stelt(
          c,
          [
            [406, 456],
            [420, 594],
            [398, 752]
          ],
          kl,
          13,
          { gras: 1 }
        );
      },
      voor: c => {
        // kringen in het ondiepe water
        zaad = 4934;
        c.save();
        for (const [x, y] of [
          [398, 716],
          [470, 712]
        ]) {
          const g = c.createLinearGradient(0, y - 4, 0, y + 60);
          g.addColorStop(0, 'rgba(122,156,156,.72)');
          g.addColorStop(1, 'rgba(104,138,142,.95)');
          c.fillStyle = g;
          c.beginPath();
          c.ellipse(x, y + 46, 40, 48, 0, 0, 7);
          c.fill();
          for (let i = 0; i < 4; i++) {
            c.strokeStyle = `rgba(246,248,236,${0.75 - i * 0.16})`;
            c.lineWidth = 2.4 - i * 0.4;
            c.beginPath();
            c.ellipse(x, y + i * 2, 20 + i * 22, 5 + i * 5, 0, 0, 7);
            c.stroke();
          }
        }
        c.restore();
        bloesem(c);
      },
      kleed: {}
    },
    alexanderparkiet: { ...HB, ...maat39(HB, [156, 160], 1.24, 1.06), decor: lentevijver, kleed: {} },
    stekelstaart: {
      ...WE,
      ...PARK,
      romp: kopvorm28(WE.romp, [
        [
          [206, 166],
          [204, 170]
        ],
        [
          [246, 162],
          [250, 160]
        ],
        [
          [282, 178],
          [292, 176]
        ],
        [
          [302, 210],
          [318, 212]
        ],
        [
          [306, 248],
          [326, 262]
        ],
        [
          [300, 290],
          [324, 306]
        ],
        [
          [304, 330],
          [326, 340]
        ]
      ]),
      // brede, holle snavel
      boven: WE.boven.map(([x, y]) => [178 - (178 - x) * 0.88, y + (x > 80 && x < 165 && y < 275 ? 9 : 0)]),
      beneden: WE.beneden.map(([x, y]) => [178 - (178 - x) * 0.88, y + 2]),
      mond: WE.mond.map(([x, y]) => [178 - (178 - x) * 0.88, y]),
      vleugel: [
        [312, 420],
        [610, 452]
      ],
      onder: undefined,
      staartf: (c, S, q) =>
        pennen22(c, S, q, [
          [618, 470, 742, 352, 11, 8, 0.86],
          [616, 466, 726, 334, 11, 8, 0.92],
          [612, 462, 708, 320, 11, 8, 1],
          [606, 458, 688, 310, 11, 8, 1.06],
          [600, 456, 668, 306, 10, 8, 1.12]
        ]),
      kleed: {}
    }
  });
  /* ---------- zwarte zwaan ---------- */
  const ZS = SOORT.zwartezwaan;
  const zwartz = o => {
    const k = zwaan14({ wit: o.kl, naad: o.naad, licht: o.licht, kop: o.kop, hals: o.kop, snavel: o.snavel, knobbel: 0 });
    k.oog = { om: o.kop, iris: o.iris, ring: o.ring };
    k.punt = o.punt;
    k.schild = c => {
      // witte band vlak voor de punt van de snavel
      for (const P of [ZS.boven, ZS.beneden]) {
        c.save();
        pad(c, lijn(P, 1, 10));
        c.clip();
        c.strokeStyle = o.band;
        c.lineWidth = 8;
        c.beginPath();
        c.moveTo(136, 168);
        c.quadraticCurveTo(152, 190, 154, 222);
        c.stroke();
        c.restore();
      }
    };
    k.over = c => {
      // gekrulde schouderveren
      for (let i = 0; i < 13; i++) {
        const t = i / 12;
        pen(c, [452 + t * 150, 366 + t * 26], [520 + t * 168, 372 + t * 44 - Math.sin(t * 9) * 12], 16, 13, {
          links: hex(o.kl),
          rechts: hex(o.naad),
          rand: hex(o.licht),
          randr: hex(o.licht),
          randdik: 0.18,
          punt: 0.4,
          spits: 1.4,
          schaduw: 0.4
        });
      }
    };
    return k;
  };
  Object.assign(ZS.kleed, {
    m: zwartz({
      kl: '#2b2a2c',
      naad: '#171618',
      licht: '#5a585c',
      kop: '#242325',
      snavel: ['#d23a2c', '#a02419'],
      punt: '#c2352a',
      band: 'rgba(250,240,232,.96)',
      iris: '#b5301f',
      ring: '#5a3a36'
    }),
    j: zwartz({
      kl: '#6d655e',
      naad: '#4f4842',
      licht: '#a69c91',
      kop: '#7a726a',
      snavel: ['#a35a4e', '#6f3a33'],
      punt: '#7a4a42',
      band: 'rgba(226,206,196,.7)',
      iris: '#3a2a22',
      ring: '#948a80'
    })
  });
  /* ---------- Indische gans ---------- */
  const q = P => P.map(laag24(IF));
  const WITK = q([
      [168, 186],
      [168, 138],
      [184, 108],
      [214, 92],
      [246, 96],
      [268, 116],
      [276, 146],
      [272, 176],
      [254, 200],
      [224, 212],
      [194, 200]
    ]),
    BAR1 = q([
      [222, 120],
      [232, 104],
      [250, 94],
      [268, 104],
      [276, 122],
      [262, 128],
      [246, 120],
      [232, 124]
    ]),
    BAR2 = q([
      [256, 150],
      [270, 144],
      [286, 146],
      [288, 158],
      [276, 164],
      [260, 162]
    ]),
    STREEPH = q([
      [226, 196],
      [246, 196],
      [254, 240],
      [258, 290],
      [268, 336],
      [250, 344],
      [238, 296],
      [232, 244]
    ]),
    NEKD = q([
      [262, 206],
      [278, 194],
      [288, 222],
      [292, 268],
      [304, 318],
      [286, 340],
      [268, 306],
      [264, 250]
    ]);
  const indisch = o => {
    const k = grijs24({
      f: IF,
      kop: o.kop,
      hals: o.hals,
      borst: '#c5c8c6',
      rug: '#b9bfc1',
      flank: o.flank,
      groef: o.groef,
      donker: '#7d8078',
      licht: '#f1f0ea',
      dek: '#b3babd',
      snavel: ['#eeae4a', '#d08a2c'],
      punt: '#2a2526',
      borstel: o.kop,
      oogom: '#3a322c',
      ring: o.kop,
      vlek: [
        [NEKD, o.nek, 7, 0.96],
        [STREEPH, '#f6f4ec', 3, 1],
        [WITK, '#f8f6ef', 4, 1],
        ...(o.bar
          ? [
              [BAR1, o.bar, 3, 1],
              [BAR2, o.bar, 3, 1]
            ]
          : [[BAR1.map(([x, y]) => [x + 6, y - 2]), o.nek, 8, 0.85]])
      ]
    });
    return k;
  };
  Object.assign(SOORT.indischegans.kleed, {
    m: indisch({ kop: '#f8f6ef', hals: '#7f8480', nek: '#3a3a3a', flank: '#a99f92', groef: '#5f625e', bar: '#201e20' }),
    j: indisch({ kop: '#f3f0e6', hals: '#a3a8a4', nek: '#8b8c88', flank: '#c3c2ba', groef: '#8a8c86' })
  });
  /* ---------- flamingo ---------- */
  const FO = SOORT.flamingo;
  const flam = o => {
    const k = stork8({ wit: o.kl, zwart: '#1f1c1f', glans: '#4a4448', snavel: o.snavel, poot: o.poot, bef: 0 });
    k.veld = velden(OO8, { kruin: o.kop, nek: o.kop, wang: o.kop, hals: o.hals, borst: o.kl, rug: o.kl, flank: o.buik, buik: o.buik });
    k.na = undefined;
    k.onder = o.buik;
    k.borstel = o.naakt;
    k.oog = { iris: o.iris, om: o.naakt, ring: o.naakt, ringw: 2.4, ringa: 1 };
    k.schild = c => {
      // zwarte punt voorbij de knik
      for (const P of [FO.boven, FO.beneden]) {
        c.save();
        pad(c, lijn(P, 1, 10));
        c.clip();
        const g = c.createLinearGradient(178, 128, 150, 172);
        g.addColorStop(0, 'rgba(28,24,26,0)');
        g.addColorStop(0.34, 'rgba(28,24,26,.96)');
        g.addColorStop(1, 'rgba(20,17,19,1)');
        c.fillStyle = g;
        c.fillRect(120, 90, 110, 120);
        c.restore();
      }
    };
    const v = (a, b, r, d = 0.24) => ({ links: a, rechts: b, rand: r, randr: r, randdik: d });
    k.w = {
      klein: [
        [205, 205, o.fel],
        [250, 185, o.fel],
        [295, 190, o.kl]
      ],
      midden: v(o.fel, o.fel2, o.rand),
      groot: v(o.fel, o.fel2, o.rand),
      arm: v('#2b2629', '#1c191b', '#4a4448', 0.16),
      tert: v(o.kl, o.schaduw, o.rand),
      hand: v('#242023', '#171517', '#4a4448', 0.14),
      duim: { links: o.fel, rand: o.rand },
      flank: 0
    };
    k.staart = { kl: o.kl, rand: o.rand };
    k.over = c =>
      dekveren(c, OO8, { lang: 64, br: 15, rijen: 6, u: [-0.06, 0.6], v: [-30, 34], kl: () => [mixs(o.kl, o.schaduw, R() * 0.4), o.rand, 0.2] });
    return k;
  };
  Object.assign(FO.kleed, {
    m: flam({
      kl: '#f4d6d2',
      kop: '#f3cfca',
      hals: '#f2ccc7',
      buik: '#f3d3cd',
      schaduw: '#e6b6b2',
      rand: '#fbebe7',
      fel: '#e5727c',
      fel2: '#d65c68',
      naakt: '#eeb4ae',
      snavel: ['#eb9a9c', '#d97f84'],
      iris: '#efdc9a',
      poot: '#e07f8a'
    }),
    j: flam({
      kl: '#cfc4b8',
      kop: '#cabfb4',
      hals: '#cbc1b6',
      buik: '#ddd6cc',
      schaduw: '#a79a8d',
      rand: '#e8e1d7',
      fel: '#a8988a',
      fel2: '#897a6e',
      naakt: '#b5aba2',
      snavel: ['#b3b1b0', '#8b898a'],
      iris: '#5a4534',
      poot: '#7d7672'
    })
  });
  /* ---------- grote alexanderparkiet ---------- */
  // wijnrode vlek op de schouder
  const schouder = kl => c => {
    for (let i = 0; i < 620; i++) {
      const a = R() * 6.283,
        r = R() ** 0.8 * 1.25;
      pluk(
        c,
        296 + Math.cos(a) * 20 * r + Math.sin(a) * 20 * r,
        292 + Math.sin(a) * 40 * r,
        1.0 + rr(-0.2, 0.2),
        rr(13, 22),
        hex(R() < 0.6 ? kl : mixh(kl, '#d06a5c', 0.35)),
        0.88,
        1,
        4,
        0.18
      );
    }
  };
  const ROZE = c => {
    // brede roze band in de nek
    for (let i = 0; i < 520; i++) {
      const t = R();
      pluk(
        c,
        252 + t * 50,
        196 - t * 26 + rr(-9, 9),
        0.95 + rr(-0.2, 0.2),
        rr(11, 18),
        hex(['#e0808a', '#d9707e', '#eaa0a2'][(R() * 3) | 0]),
        0.85,
        0.8,
        4,
        0.18
      );
    }
  };
  const alex = o => {
    const k = park16(o);
    k.schild = c => {
      if (o.ringen) {
        RING16(c);
        ROZE(c);
      }
      schouder(o.rood)(c);
    };
    return k;
  };
  Object.assign(SOORT.alexanderparkiet.kleed, {
    m: alex({
      ringen: 1,
      rood: '#8e2f34',
      groen: '#8fb254',
      nek: '#93ab84',
      rug: '#74984a',
      borst: '#95b45e',
      buik: '#b0c676',
      rand: '#9bb866',
      staart: '#5a9590',
      lang: 0.9,
      snavel: ['#d2402f', '#9c231b'],
      ondersnavel: ['#c43c2e', '#8c2019'],
      ring: '#d9774a'
    }),
    v: alex({
      rood: '#97403f',
      groen: '#93b45a',
      rug: '#789a4d',
      borst: '#99b764',
      buik: '#b4c87c',
      rand: '#a0ba6c',
      staart: '#649688',
      lang: 0.84,
      snavel: ['#cf4636', '#9a2a21'],
      ondersnavel: ['#c04234', '#8a261e'],
      ring: '#d9834f'
    })
  });
  /* ---------- rosse stekelstaart ---------- */
  const PETS = [
      [170, 204],
      [182, 182],
      [206, 164],
      [250, 154],
      [294, 172],
      [322, 210],
      [332, 262],
      [322, 312],
      [300, 316],
      [298, 268],
      [276, 230],
      [240, 216],
      [204, 216],
      [178, 226]
    ],
    WANG = [
      [170, 240],
      [182, 224],
      [214, 226],
      [254, 226],
      [282, 246],
      [292, 282],
      [272, 312],
      [230, 316],
      [196, 306],
      [174, 278]
    ];
  const stekel = o => ({
    dons: 0.9,
    veld: lijf({ kop: o.pet, borst: o.borst, rug: o.rug, flank: o.flank, stuit: o.rug }),
    vlek: [
      [KOP28, o.pet, 4, 1],
      [WANG, o.wang, 4, 1],
      [PETS, o.pet, 3, 1],
      [KONT28, o.kont, 6, 0.95]
    ],
    na: c => {
      golfjes(c, FLANK, o.golf, 900, 0.36);
      if (o.streep)
        for (let i = 0; i < 420; i++) {
          const t = R();
          pluk(c, 180 + t * 112, 264 + t * 14 + rr(-7, 7), 0.12 + rr(-0.14, 0.14), rr(9, 16), hex(o.streep), 0.72, 0.8, 4, 0.18);
        }
    },
    over: c => {
      zijde28(c, o.flank, o.golf, 0.34);
      schouder28(
        c,
        [
          [o.rug, mixh(o.rug, '#1d110c', 0.24), o.zoom],
          [mixh(o.rug, o.zoom, 0.16), o.rug, o.zoom]
        ],
        9
      );
    },
    snavel: o.snavel,
    punt: o.punt,
    borstel: o.wang,
    oog: { om: o.pet, iris: '#2b1a12', ring: mixh(o.pet, o.wang, 0.3) },
    wingschaduw: 0.34,
    w: gewoon(o.dek, mixh(o.dek, '#1d1512', 0.36), o.zoom, {}),
    staart: { kl: o.staart, rand: mixh(o.staart, '#c9b09a', 0.3), buiten: o.staart }
  });
  Object.assign(SOORT.stekelstaart.kleed, {
    m: stekel({
      pet: '#1f1c1e',
      wang: '#faf7ef',
      borst: '#9a4a2a',
      rug: '#94482a',
      flank: '#a6532f',
      kont: '#d9d2c6',
      golf: '#6e331d',
      zoom: '#bd7048',
      dek: '#6b4634',
      snavel: ['#7fb6dc', '#4d8fc0'],
      punt: '#4a88b6',
      staart: '#2b2322'
    }),
    v: stekel({
      pet: '#4a392f',
      wang: '#cfc0aa',
      streep: '#57453a',
      borst: '#8d7864',
      rug: '#5f4d40',
      flank: '#8a7564',
      kont: '#cdc2b2',
      golf: '#54433a',
      zoom: '#94806c',
      dek: '#57463a',
      snavel: ['#7f868c', '#565c62'],
      punt: '#4a4f55',
      staart: '#3a2f2a'
    })
  });
}
