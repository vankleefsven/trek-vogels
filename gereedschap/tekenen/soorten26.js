// Zesentwintigste groep, langs de kust: stormmeeuw, kleine en grote mantelmeeuw, grote stern en zwarte stern.
// Achtergrond: de branding met duinen in de verte.
function branding(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 907;
  const zee = 0.6 * H2,
    g = c.createLinearGradient(0, 0, 0, zee);
  g.addColorStop(0, '#bcd0d8');
  g.addColorStop(0.55, '#dbe5e2');
  g.addColorStop(1, '#f3ead6');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  // wolken
  c.filter = `blur(${20 * s}px)`;
  for (let i = 0; i < 26; i++) {
    c.fillStyle = `rgba(255,253,246,${rr(0.24, 0.6)})`;
    c.beginPath();
    c.ellipse(rr(-60, 860) * s, rr(0.05, 0.42) * H2, rr(50, 150) * s, rr(8, 24) * s, 0, 0, 7);
    c.fill();
  }
  // duinen met helmgras aan de rechterkant
  c.filter = `blur(${5 * s}px)`;
  for (const [kl, dy, x0] of [
    ['#d9cdb0', -58, 330],
    ['#cfc09b', -34, 480]
  ]) {
    c.fillStyle = kl;
    c.beginPath();
    c.moveTo(x0 * s, zee + 2);
    c.bezierCurveTo((x0 + 120) * s, zee + (dy + 20) * s, (x0 + 170) * s, zee + dy * s, (x0 + 260) * s, zee + (dy + 8) * s);
    c.bezierCurveTo((x0 + 330) * s, zee + (dy + 14) * s, (x0 + 380) * s, zee + (dy - 16) * s, 840 * s, zee + (dy - 6) * s);
    c.lineTo(840 * s, zee + 2);
    c.fill();
  }
  c.filter = `blur(${2.4 * s}px)`;
  for (let i = 0; i < 260; i++) {
    const x = rr(560, 820),
      y = zee - rr(8, 52) * s * ((x - 480) / 340);
    c.strokeStyle = css(hex(['#93a06a', '#a8ad78', '#7f8c5a'][(R() * 3) | 0]), rr(0.3, 0.7));
    c.lineWidth = rr(1, 2) * s;
    c.beginPath();
    c.moveTo(x * s, y);
    c.quadraticCurveTo((x + 3) * s, y - 10 * s, (x + rr(-4, 12)) * s, y - rr(12, 22) * s);
    c.stroke();
  }
  // de zee, met rollende golven
  const w = c.createLinearGradient(0, zee, 0, H2);
  w.addColorStop(0, '#9fb9bd');
  w.addColorStop(0.5, '#86a7aa');
  w.addColorStop(1, '#b9c4b6');
  c.filter = `blur(${2 * s}px)`;
  c.fillStyle = w;
  c.fillRect(-10, zee, B + 20, H2);
  for (let r = 0; r < 9; r++) {
    const d = r / 8,
      y = zee + (8 + d ** 1.3 * 280) * s;
    c.filter = `blur(${(2 + d * 3) * s}px)`;
    // donkere golfrug
    c.strokeStyle = `rgba(84,116,122,${0.2 + d * 0.16})`;
    c.lineWidth = (3 + d * 14) * s;
    c.beginPath();
    for (let x = -20; x <= 820; x += 20) c.lineTo(x * s, y + Math.sin(x * 0.013 + r * 2.1) * (2 + d * 8) * s);
    c.stroke();
    // schuimrand
    c.filter = `blur(${(1.4 + d * 1.6) * s}px)`;
    for (let i = 0; i < 46; i++) {
      const x = rr(-20, 820);
      if (Math.sin(x * 0.011 + r * 3.7) < -0.25) continue;
      c.fillStyle = `rgba(252,252,246,${rr(0.3, 0.8)})`;
      c.beginPath();
      c.ellipse(
        x * s,
        y + (Math.sin(x * 0.013 + r * 2.1) * (2 + d * 8) - 3 - d * 5) * s,
        rr(8, 24) * (0.5 + d) * s,
        rr(1, 3) * (0.6 + d) * s,
        0,
        0,
        7
      );
      c.fill();
    }
  }
  c.filter = 'none';
  return k;
}
{
  const { meeuw, stip16, spikkel16, KOPZ16, meeuwpoot, stern, VI9, KAPV9 } = HULP6,
    KM = SOORT.kokmeeuw,
    ZM = SOORT.zilvermeeuw,
    VD = SOORT.visdief,
    WIT = '#f6f3eb',
    // een oude houten strandpaal met zeepokken en wier
    strandpaal = (x, y, w) => c => {
      paal(c, x, y, w, { kl: '#86796a' });
      for (let i = 0; i < 260; i++) {
        const px = x + (R() + R() - 1) * w * 0.48,
          py = rr(y + 92, 770);
        c.fillStyle = R() < 0.6 ? `rgba(232,226,210,${rr(0.4, 0.9)})` : `rgba(90,82,72,${rr(0.3, 0.7)})`;
        c.beginPath();
        c.ellipse(px, py, rr(1.6, 4.6), rr(1.4, 3.8), 0, 0, 7);
        c.fill();
      }
      for (let i = 0; i < 700; i++)
        pluk(
          c,
          x + (R() + R() - 1) * w * 0.5,
          y + rr(120, 220),
          1.57 + rr(-0.3, 0.3),
          rr(8, 22),
          hex(['#5f6b3a', '#727c40', '#4f5a34'][(R() * 3) | 0]),
          0.7,
          1.2,
          3,
          0.2
        );
    };
  Object.assign(SOORT, {
    stormmeeuw: { ...KM, decor: branding, zit: strandpaal(420, 562, 250), kleed: {} },
    kleinemantelmeeuw: { ...ZM, decor: branding, zit: strandpaal(420, 562, 260), kleed: {} },
    grotemantelmeeuw: {
      ...ZM,
      decor: branding,
      wdik: 1.18,
      ...meeuwpoot(1.12, 566),
      zit: c => {
        // basaltblokken van een strekdam
        for (const [x, w, y, kl] of [
          [60, 300, 640, '#6f7276'],
          [720, 330, 632, '#676a6e'],
          [410, 470, 566, '#7b7e81']
        ])
          kei(
            c,
            [
              [x - w / 2, 800],
              [x - w * 0.47, y + 60],
              [x - w * 0.4, y + 10],
              [x - w * 0.16, y],
              [x + w * 0.24, y + 2],
              [x + w * 0.43, y + 14],
              [x + w * 0.48, y + 70],
              [x + w / 2, 800]
            ],
            hex(kl)
          );
      },
      kleed: {}
    },
    grotestern: {
      ...VD,
      decor: branding,
      boven: VD.boven.map(([x, y]) => (x < 170 ? [x - (170 - x) * 0.12, y + (170 - x) * 0.05] : [x, y])),
      beneden: VD.beneden.map(([x, y]) => (x < 170 ? [x - (170 - x) * 0.12, y + (170 - x) * 0.05] : [x, y])),
      mond: VD.mond.map(([x, y]) => (x < 170 ? [x - (170 - x) * 0.12, y + (170 - x) * 0.05] : [x, y])),
      zit: strandpaal(420, 508, 250),
      kleed: {}
    },
    zwartestern: {
      ...VD,
      decor: branding,
      boven: VD.boven.map(([x, y]) => (x < 190 ? [x + (190 - x) * 0.34, y - (190 - x) * 0.06] : [x, y])),
      beneden: VD.beneden.map(([x, y]) => (x < 190 ? [x + (190 - x) * 0.34, y - (190 - x) * 0.06] : [x, y])),
      mond: VD.mond.map(([x, y]) => (x < 190 ? [x + (190 - x) * 0.34, y - (190 - x) * 0.06] : [x, y])),
      zit: strandpaal(420, 508, 230),
      kleed: {}
    }
  });
  const ROMPJ = [
    [216, 290],
    [300, 330],
    [420, 400],
    [560, 420],
    [420, 440],
    [300, 410],
    [230, 340]
  ];
  // een verloop over de snavelpunt; g = kokmeeuw- of sternsnavel
  const snavelpunt = (S, x0, x1, kl) => c => {
    for (const P of [S.boven, S.beneden]) {
      c.save();
      pad(c, lijn(P, 1, 10));
      c.clip();
      const g = c.createLinearGradient(x0, 0, x1, 0);
      g.addColorStop(0, css(hex(kl), 1));
      g.addColorStop(0.7, css(hex(kl), 0.96));
      g.addColorStop(1, css(hex(kl), 0));
      c.fillStyle = g;
      c.fillRect(x0 - 20, 190, x1 - x0 + 20, 100);
      c.restore();
    }
  };
  const mantelj = o =>
    meeuw({
      dons: 0.92,
      dek: o.dek,
      boeg: o.rug,
      rug: o.rug,
      schub: o.schub,
      rand: o.rand,
      armrand: o.rand,
      kop: o.kop,
      hals: o.hals,
      borst: o.borst,
      buik: o.buik,
      hand: '#2b2522',
      handrand: '#51463c',
      st: '#eae3d4',
      stband: '#352b26',
      na: (c, e) => {
        spikkel16(KOPZ16, o.vlekje, o.n || 340, 0.5)(c, e);
        spikkel16(ROMPJ, o.vlekje, 420, 0.5)(c, e);
      },
      snavel: ['#2f2a29', '#191616'],
      iris: '#2f2119',
      ring: '#8f8170',
      poot: '#c79c90'
    });
  // donkere mantel: ook de onderrug donker, zodat hij niet vergrijst
  const mantel = o => {
    const k = meeuw(o);
    k.veld = velden(ZM.geo, { kruin: WIT, nek: WIT, wang: WIT, hals: WIT, borst: WIT, rug: o.rug, flank: WIT, buik: WIT, stuit: o.rug });
    return k;
  };
  /* ---------- stormmeeuw ---------- */
  Object.assign(SOORT.stormmeeuw.kleed, {
    m: meeuw({
      rug: '#a3abb3',
      rand: '#ced4d7',
      snavel: ['#dccb62', '#b3a544'],
      iris: '#2a1b14',
      om: '#c0503a',
      ring: '#c0503a',
      ringw: 1.8,
      poot: '#c2bb62',
      spiegel: 1
    }),
    j: meeuw({
      dons: 0.92,
      rug: '#a5abb0',
      dek: '#8d7a63',
      boeg: '#9b8a74',
      rand: '#e2d5bd',
      armrand: '#e4d8c0',
      hand: '#2f2825',
      handrand: '#5b4e42',
      st: '#f1ede4',
      stband: '#2f2724',
      kop: '#f1ece0',
      borst: '#f1ebde',
      na: (c, e) => {
        spikkel16(KOPZ16, '#8a7862', 260, 0.5)(c, e);
        spikkel16(ROMPJ, '#a08f78', 160, 0.36)(c, e);
      },
      snavel: ['#d8a591', '#a9786a'],
      schild: snavelpunt(KM, 112, 150, '#221c1b'),
      iris: '#2a1b14',
      ring: '#8a7d70',
      poot: '#cfa594'
    })
  });
  /* ---------- kleine mantelmeeuw ---------- */
  Object.assign(SOORT.kleinemantelmeeuw.kleed, {
    m: mantel({
      rug: '#565d65',
      rand: '#7f868d',
      snavel: ['#f0c03a', '#d09a24'],
      iris: '#efe2a6',
      om: '#c8442e',
      ring: '#cf4a30',
      ringw: 2,
      poot: '#eebf3c',
      spiegel: 1,
      schild: stip16
    }),
    j: mantelj({
      rug: '#5d4e42',
      dek: '#544639',
      schub: '#463a30',
      rand: '#c4ac88',
      kop: '#b9a78e',
      hals: '#ab9880',
      borst: '#a18d75',
      buik: '#b8a68c',
      vlekje: '#5f4d3d'
    })
  });
  /* ---------- grote mantelmeeuw ---------- */
  Object.assign(SOORT.grotemantelmeeuw.kleed, {
    m: mantel({
      rug: '#33363b',
      rand: '#54585e',
      snavel: ['#ecc65a', '#cba23e'],
      iris: '#c9b98a',
      om: '#b8503a',
      ring: '#c0563e',
      ringw: 1.9,
      poot: '#e0b4a8',
      spiegel: 1,
      schild: stip16
    }),
    j: mantelj({
      rug: '#77685a',
      dek: '#6d5e50',
      schub: '#4f4237',
      rand: '#e4d9c4',
      kop: '#efe8da',
      hals: '#e9e0d0',
      borst: '#e6dccb',
      buik: '#ece4d6',
      vlekje: '#84725e',
      n: 240
    })
  });
  /* ---------- grote stern ---------- */
  const kuif26 = kl => (c, e) => {
    // ruige veertjes die in de nek uitsteken
    for (let i = 0; i < 90; i++) {
      const t = R(),
        x = 288 + t * 40,
        y = 206 + t * 44;
      pluk(
        c,
        x + rr(-5, 4),
        y + rr(-4, 5),
        0.62 + rr(-0.34, 0.24),
        rr(18, 36),
        hex(kl).map(v => v * rr(0.86, 1.2)),
        0.94,
        1.3,
        4,
        0.16
      );
    }
  };
  Object.assign(SOORT.grotestern.kleed, {
    m: (() => {
      const k = stern({
        kap: '#17171a',
        rug: '#c3c8cb',
        rand: '#e2e5e4',
        borst: '#f4f1ea',
        snavel: ['#26211f', '#141112'],
        poot: '#26221f',
        stl: 0.6
      });
      k.punt = k.onderpunt = '#ecc65a';
      k.schild = snavelpunt(SOORT.grotestern, 66, 100, '#efcb5c');
      const na = k.na;
      k.na = (c, e) => {
        na && na(c, e);
        kuif26('#19191c')(c, e);
      };
      return k;
    })(),
    j: (() => {
      const k = stern({
        winter: 1,
        kap: '#3a3532',
        rug: '#bdbdb8',
        rand: '#dcd6c8',
        borst: '#f5f2ea',
        schub: 1,
        snavel: ['#332c2a', '#1b1716'],
        poot: '#37302c',
        stl: 0.5
      });
      return k;
    })()
  });
  /* ---------- zwarte stern ---------- */
  const ANUS = [
    [560, 372],
    [620, 372],
    [690, 394],
    [660, 418],
    [596, 424],
    [548, 432],
    [534, 404]
  ];
  Object.assign(SOORT.zwartestern.kleed, {
    m: (() => {
      const zw = '#26262a',
        k = stern({ kap: '#1a1a1d', rug: '#7d8489', rand: '#9aa1a5', borst: '#36373b', snavel: ['#1f1b1c', '#121011'], poot: '#5a2a26', stl: 0.42 });
      k.veld = velden(VI9, { kruin: zw, nek: '#2b2b2f', wang: zw, hals: zw, borst: '#2a2a2e', rug: '#7d8489', flank: '#4a4c51', buik: '#36373b' });
      k.vlek = [
        [KAPV9, '#1a1a1d', 5],
        [ANUS, '#f3f1ea', 6, 0.96]
      ];
      k.st = '#989da1';
      k.stbuiten = '#7b8085';
      return k;
    })(),
    j: (() => {
      const k = stern({
        winter: 1,
        kap: '#2c2826',
        rug: '#8e8983',
        rand: '#c9baa2',
        borst: '#f5f2ea',
        boeg: '#5b5550',
        schub: 1,
        snavel: ['#2c2625', '#171313'],
        poot: '#a8705c',
        stl: 0.34
      });
      // de donkere vlek opzij van de borst
      k.vlek = [
        ...k.vlek,
        [
          [
            [262, 300],
            [292, 286],
            [318, 306],
            [316, 344],
            [292, 366],
            [268, 344]
          ],
          '#6f665f',
          7,
          0.9
        ]
      ];
      k.st = '#b5b4b0';
      return k;
    })()
  });
  Object.assign(HULP6, { mantelj26: mantelj, strandpaal26: strandpaal, snavelpunt26: snavelpunt });
}
