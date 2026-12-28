// Negenendertigste groep, meeuwen en hun neven: zwartkopmeeuw, dwergmeeuw, geelpootmeeuw, noordse stern en grote jager.
// Achtergrond: de branding van groep zesentwintig, vlak voor een bui.
function buienzee(B, H2) {
  const k = branding(B, H2),
    c = k.getContext('2d'),
    s = B / 800;
  zaad = 3911;
  c.globalCompositeOperation = 'multiply';
  const g = c.createLinearGradient(0, 0, 0, H2);
  g.addColorStop(0, '#9fadb9');
  g.addColorStop(0.4, '#d3d6d6');
  g.addColorStop(0.62, '#efe9da');
  g.addColorStop(1, '#cfd8d6');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.globalCompositeOperation = 'source-over';
  // buienwolk met regenslierten
  c.filter = `blur(${24 * s}px)`;
  for (let i = 0; i < 34; i++) {
    c.fillStyle = css(hex(R() < 0.6 ? '#7d8b98' : '#a7b1b8'), rr(0.16, 0.36));
    c.beginPath();
    c.ellipse(rr(-80, 520) * s, rr(-0.02, 0.24) * H2, rr(70, 190) * s, rr(18, 46) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = `blur(${7 * s}px)`;
  for (let i = 0; i < 40; i++) {
    const x = rr(-20, 330);
    c.strokeStyle = `rgba(126,142,154,${rr(0.06, 0.2)})`;
    c.lineWidth = rr(6, 18) * s;
    c.beginPath();
    c.moveTo(x * s, 0.2 * H2);
    c.lineTo((x - 50) * s, 0.59 * H2);
    c.stroke();
  }
  c.filter = 'none';
  return k;
}
{
  const { meeuw, stip16, spikkel16, KOPZ16, KAPK16, WENKEN16, meeuwpoot, stern, mantelj26, strandpaal26, snavelpunt26 } = HULP6,
    KM = SOORT.kokmeeuw,
    ZM = SOORT.zilvermeeuw,
    VD = SOORT.visdief;
  // snavel schalen vanaf de kop: f = lengte, g = dikte
  const maat = (V, [bx, by], f, g) => {
    const q = ([x, y]) => [bx + (x - bx) * f, by + (y - by) * f * g];
    return { boven: V.boven.map(q), beneden: V.beneden.map(q), mond: V.mond.map(q) };
  };
  Object.assign(SOORT, {
    zwartkopmeeuw: { ...KM, ...maat(KM, [200, 238], 0.96, 1.24), decor: buienzee, zit: strandpaal26(420, 562, 250), kleed: {} },
    dwergmeeuw: { ...KM, ...maat(KM, [200, 238], 0.72, 0.9), ...meeuwpoot(0.74, 560), decor: buienzee, zit: strandpaal26(420, 562, 220), kleed: {} },
    geelpootmeeuw: { ...ZM, decor: buienzee, zit: strandpaal26(420, 562, 270), kleed: {} },
    noordsestern: { ...VD, ...maat(VD, [184, 234], 0.8, 1), decor: buienzee, zit: strandpaal26(420, 500, 240), kleed: {} },
    grotejager: {
      ...ZM,
      ...maat(ZM, [200, 236], 0.96, 1.1),
      decor: buienzee,
      wdik: 1.2,
      zit: c =>
        slik(c, [
          [-20, 640],
          [170, 590],
          [400, 562],
          [620, 584],
          [820, 640]
        ]),
      kleed: {}
    }
  });
  // zwarte kap tot ver in de nek
  const KAPZ = [
    [180, 240],
    [184, 206],
    [206, 180],
    [240, 171],
    [276, 182],
    [298, 210],
    [306, 246],
    [292, 280],
    [262, 294],
    [230, 290],
    [204, 274],
    [188, 258]
  ];
  const lichtehand = (k, a, b, r) => {
    if (k.vlek.length && k.vlek[0][0] === KAPZ) k.borstel = '#1b1a1d';
    k.w = { ...k.w, hand: () => ({ links: a, rechts: b, rand: r, randdik: 0.16 }) };
    return k;
  };
  const MASKZ = [
    [240, 214],
    [262, 206],
    [288, 216],
    [300, 238],
    [286, 254],
    [260, 248],
    [244, 232]
  ];
  /* ---------- zwartkopmeeuw ---------- */
  const SPZ = SOORT.zwartkopmeeuw;
  Object.assign(SPZ.kleed, {
    m: (() => {
      const k = lichtehand(
          meeuw({
            rug: '#cbd0d3',
            rand: '#e6e8e8',
            vlek: [[KAPZ, '#19181b', 3.4, 1]],
            snavel: ['#d23a2a', '#a62419'],
            om: '#1c1a1c',
            ring: '#1c1a1c',
            poot: '#cc3a2a'
          }),
          '#f5f3ec',
          '#e6e5df',
          '#d9d8d2'
        ),
        punt = snavelpunt26(SPZ, 118, 142, '#e9b04a');
      k.schild = c => {
        // witte oogleden, donkere band en gele punt
        WENKEN16(c);
        for (const P of [SPZ.boven, SPZ.beneden]) {
          c.save();
          pad(c, lijn(P, 1, 10));
          c.clip();
          c.fillStyle = 'rgba(38,20,20,.86)';
          c.beginPath();
          c.ellipse(147, 252, 6.4, 24, 0.16, 0, 7);
          c.fill();
          c.restore();
        }
        punt(c);
      };
      return k;
    })(),
    w: lichtehand(
      meeuw({
        rug: '#cbd0d3',
        rand: '#e6e8e8',
        vlek: [[MASKZ, '#4b4949', 7, 0.8]],
        snavel: ['#b8483a', '#7d2a20'],
        punt: '#2a1a18',
        ring: '#a9a39c',
        poot: '#a8392c'
      }),
      '#f5f3ec',
      '#e6e5df',
      '#d9d8d2'
    ),
    j: meeuw({
      rug: '#c3c7c8',
      rand: '#e2d8c4',
      dek: '#7d6856',
      boeg: '#917c66',
      schub: '#8a7560',
      vlek: [[MASKZ, '#554b45', 7, 0.8]],
      snavel: ['#5b4a44', '#2f2624'],
      punt: '#1f1817',
      stband: '#2f2724',
      armrand: '#ece1c9',
      ring: '#a59a8e',
      poot: '#5d4a44'
    })
  });
  /* ---------- dwergmeeuw ---------- */
  Object.assign(SOORT.dwergmeeuw.kleed, {
    m: lichtehand(
      meeuw({
        rug: '#bcc3c8',
        rand: '#dcdfe0',
        vlek: [[KAPZ, '#1c1b1e', 3.4, 1]],
        borst: '#f6eee8',
        snavel: ['#4a2420', '#2a1412'],
        om: '#1d1b1d',
        ring: '#1d1b1d',
        poot: '#cf4430'
      }),
      '#c3c9cd',
      '#aab1b6',
      '#f6f4ee'
    ),
    j: meeuw({
      rug: '#aab0b3',
      rand: '#e4ddd0',
      dek: '#3f3732',
      boeg: '#4a413b',
      schub: '#5d534b',
      vlek: [
        [MASKZ, '#38322f', 6, 0.9],
        [
          [
            [208, 192],
            [226, 178],
            [252, 172],
            [276, 184],
            [262, 192],
            [236, 192],
            [218, 200]
          ],
          '#4f4843',
          6,
          0.8
        ]
      ],
      snavel: ['#2c2523', '#161211'],
      stband: '#28221f',
      armrand: '#efe8da',
      ring: '#8b8078',
      poot: '#c98a78'
    })
  });
  /* ---------- geelpootmeeuw ---------- */
  Object.assign(SOORT.geelpootmeeuw.kleed, {
    m: meeuw({
      rug: '#949da5',
      rand: '#c6cccf',
      snavel: ['#f2be34', '#d59a20'],
      iris: '#efe2a2',
      om: '#cf3c28',
      ring: '#d8432c',
      ringw: 2.4,
      poot: '#edbb38',
      spiegel: 1,
      schild: stip16
    }),
    j: mantelj26({
      rug: '#7d6b59',
      dek: '#6e5d4d',
      schub: '#5a4b3e',
      rand: '#d9c8aa',
      kop: '#efe8d9',
      hals: '#e2d7c3',
      borst: '#d9ccb6',
      buik: '#e6dccb',
      vlekje: '#7b6751',
      n: 260
    })
  });
  /* ---------- noordse stern ---------- */
  Object.assign(SOORT.noordsestern.kleed, {
    m: (() => {
      const k = stern({
        kap: '#17171a',
        rug: '#abb2b8',
        rand: '#d3d8da',
        borst: '#cfd3d5',
        snavel: ['#c42f26', '#94201a'],
        poot: '#c8382a',
        stl: 0.94
      });
      k.punt = k.onderpunt = '#8f1f1a';
      return k;
    })(),
    j: stern({
      winter: 1,
      kap: '#2a2524',
      rug: '#b3b5b4',
      rand: '#e0dacd',
      borst: '#f5f3ec',
      boeg: '#77726c',
      schub: 1,
      snavel: ['#3a2a28', '#1f1716'],
      poot: '#b8604a',
      stl: 0.7
    })
  });
  /* ---------- grote jager ---------- */
  const JR = [
      [214, 192],
      [250, 184],
      [292, 220],
      [340, 300],
      [410, 384],
      [500, 424],
      [430, 436],
      [340, 400],
      [270, 340],
      [230, 280]
    ],
    jager = o => {
      const k = meeuw({
        dons: 0.96,
        rug: o.rug,
        dek: o.dek,
        boeg: o.rug,
        schub: o.schub,
        rand: o.rand,
        armrand: o.arm,
        kop: o.kop,
        nek: o.nek,
        hals: o.hals,
        borst: o.borst,
        buik: o.buik,
        st: '#4a3a2f',
        na: (c, e) => {
          spikkel16(JR, o.licht, o.n, 0.6)(c, e);
          spikkel16(JR, '#3a2a20', 420, 0.44)(c, e);
        },
        snavel: ['#33302f', '#171515'],
        iris: '#2c1c14',
        om: '#2b211b',
        ring: '#5a4a3d',
        poot: '#2a2625'
      });
      // witte vlek onder aan de handpennen
      k.w = {
        ...k.w,
        hand: () => ({ links: '#2f2520', rechts: '#241c18', rand: '#4d3f34', randdik: 0.12, kleurT: q => (q < 0.52 ? hex('#efe8da') : null) })
      };
      return k;
    };
  Object.assign(SOORT.grotejager.kleed, {
    m: jager({
      rug: '#5d4837',
      dek: '#54402f',
      schub: '#4a3829',
      rand: '#b08d62',
      arm: '#7d6448',
      kop: '#54402f',
      nek: '#8a6c4a',
      hals: '#7d6144',
      borst: '#7a5f45',
      buik: '#7d644b',
      licht: '#cda874',
      n: 420
    }),
    j: jager({
      rug: '#54392a',
      dek: '#4d3526',
      schub: '#46301f',
      rand: '#8a5f40',
      arm: '#6a4a34',
      kop: '#463630',
      nek: '#5b4030',
      hals: '#74492f',
      borst: '#7c4e33',
      buik: '#80553a',
      licht: '#96613f',
      n: 160
    })
  });
  Object.assign(HULP6, { jager39: jager, maat39: maat });
}
