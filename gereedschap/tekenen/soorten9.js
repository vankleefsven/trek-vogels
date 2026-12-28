// Negende groep, op het wad: kluut, rosse grutto, bontbekplevier, bonte strandloper en visdief.
// Achtergrond: drooggevallen wad met geulen, in de verte een duinrand en een zwerm, ver uit focus.
function wad(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.47;
  zaad = 41;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#dbe6e4'],
    [0.55, '#eceadb'],
    [1, '#f3e6cb']
  ]);
  const zon = c.createRadialGradient(B * 0.68, h * 0.5, 0, B * 0.68, h * 0.5, B * 0.6);
  zon.addColorStop(0, 'rgba(255,247,222,.95)');
  zon.addColorStop(1, 'rgba(255,247,222,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h);
  // wolken
  c.filter = `blur(${20 * s}px)`;
  for (let i = 0; i < 18; i++) {
    c.fillStyle = `rgba(255,255,250,${rr(0.2, 0.5)})`;
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, rr(20, 260) * s, rr(60, 170) * s, rr(8, 24) * s, 0, 0, 7);
    c.fill();
  }
  // zwerm steltlopers in de verte
  c.filter = `blur(${2.4 * s}px)`;
  for (let i = 0; i < 90; i++) {
    const t = R(),
      x = 470 + t * 250 + rr(-30, 30),
      y = 150 + Math.sin(t * 5) * 34 + rr(-26, 26);
    c.fillStyle = `rgba(120,116,104,${rr(0.14, 0.34)})`;
    c.beginPath();
    c.ellipse(x * s, y * s, rr(3, 6) * s, rr(1, 2) * s, rr(-0.5, 0.5), 0, 7);
    c.fill();
  }
  // duinen
  c.filter = `blur(${8 * s}px)`;
  for (let i = 0; i < 30; i++) {
    const x = rr(-40, 520);
    c.fillStyle = css(hex(['#c3c0a0', '#aeb38e', '#d6cbaa'][(R() * 3) | 0]), rr(0.3, 0.6));
    c.beginPath();
    c.ellipse(x * s, h - rr(0, 6) * s, rr(40, 100) * s, rr(8, 28) * (1 - x / 640) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#d9dccf'],
    [0.22, '#d3cbb2'],
    [1, '#bda985']
  ]);
  c.save();
  c.beginPath();
  c.rect(0, h, B, H2);
  c.clip();
  // geulen met lucht erin
  c.filter = `blur(${7 * s}px)`;
  for (let i = 0; i < 40; i++) {
    const t = R() ** 1.3,
      y = h + 5 * s + t * (H2 - h);
    c.fillStyle = css(hex(['#c3dadb', '#a9c8cc', '#dfe8e0'][(R() * 3) | 0]), rr(0.45, 0.85));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, y, (60 + t * 170) * rr(0.6, 1.3) * s, (2 + t * 17) * rr(0.6, 1.1) * s, rr(-0.04, 0.04), 0, 7);
    c.fill();
  }
  // ribbels in het slik
  c.filter = `blur(${3.2 * s}px)`;
  for (let i = 0; i < 260; i++) {
    const t = R() ** 1.3,
      y = h + 6 * s + t * (H2 - h);
    c.fillStyle = R() < 0.5 ? `rgba(124,104,74,${rr(0.05, 0.16)})` : `rgba(255,248,226,${rr(0.08, 0.28)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, y, (16 + t * 80) * rr(0.5, 1.2) * s, (0.8 + t * 4) * s, 0, 0, 7);
    c.fill();
  }
  c.restore();
  c.filter = `blur(${4 * s}px)`;
  c.fillStyle = 'rgba(150,146,116,.35)';
  c.fillRect(-20, h - 2 * s, B + 40, 5 * s);
  c.filter = 'none';
  vul(0, H2, [
    [0, 'rgba(255,250,236,.16)'],
    [0.6, 'rgba(255,250,236,.05)'],
    [1, 'rgba(70,56,34,.14)']
  ]);
  return k;
}
// slikbult: nat zand met ribbels en glans
function slik(c, P) {
  const u = lijn(P, 0, 30),
    y0 = Math.min(...P.map(p => p[1])),
    top = x => {
      for (const p of u) if (p[0] >= x) return p[1];
      return u[u.length - 1][1];
    };
  c.save();
  c.beginPath();
  c.moveTo(-20, 800);
  u.forEach(p => c.lineTo(...p));
  c.lineTo(820, 800);
  c.closePath();
  const g = c.createLinearGradient(0, y0, 0, 780);
  g.addColorStop(0, '#dac9a4');
  g.addColorStop(0.3, '#c0ab84');
  g.addColorStop(1, '#97825f');
  c.fillStyle = g;
  c.shadowColor = 'rgba(60,46,26,.4)';
  c.shadowBlur = 6 * K;
  c.fill();
  c.shadowColor = 'transparent';
  c.clip();
  for (let r = 0; r < 9; r++) {
    // ribbels volgen de bult
    const dy = 9 + r * r * 1.5 + r * 4;
    for (let x = -10; x < 810; x += 3) {
      const g2 = klem(Math.sin(x * 0.017 + r * 2.3) + 0.55);
      const y = top(x) + dy + Math.sin(x * 0.021 + r * 1.7) * 5 + Math.sin(x * 0.06 + r) * 2;
      c.fillStyle = `rgba(112,92,62,${rr(0.05, 0.17) * g2})`;
      c.beginPath();
      c.ellipse(x, y + 3, 5, 1.6 + r * 0.2, 0, 0, 7);
      c.fill();
      c.fillStyle = `rgba(255,248,226,${rr(0.05, 0.2) * g2})`;
      c.beginPath();
      c.ellipse(x, y - 1, 5, 1.2, 0, 0, 7);
      c.fill();
    }
  }
  for (let i = 0; i < 1900; i++) {
    c.fillStyle = css(hex(['#ead9b4', '#7b6749', '#b49f79', '#5f4f38'][(R() * 4) | 0]), rr(0.12, 0.42));
    c.beginPath();
    c.arc(rr(-10, 810), rr(y0, 780), rr(0.5, 1.7), 0, 7);
    c.fill();
  }
  for (let i = 0; i < 12; i++) lens(c, rr(0, 800), rr(y0 + 26, 760), rr(26, 80), rr(2, 6), [222, 232, 226], rr(0.2, 0.42));
  c.restore();
}
// kokkel: waaier met ribben
const kokkel = (c, x, y, r, h, kl = '#e3cfa8') => {
  c.save();
  c.translate(x, y);
  c.rotate(h);
  c.scale(1, 0.72);
  const k = hex(kl),
    g = c.createRadialGradient(0, r * 0.5, r * 0.1, 0, 0, r * 1.2);
  g.addColorStop(0, css(k.map(v => v * 0.8)));
  g.addColorStop(0.7, css(mix(k, [255, 252, 240], 0.35)));
  g.addColorStop(1, css(k.map(v => v * 0.74)));
  const om = () => {
    c.beginPath();
    c.moveTo(-r * 0.2, r * 0.72);
    for (let i = 0; i <= 14; i++) {
      const a = 2.72 + (i / 14) * 3.98,
        q = r * (i % 2 ? 1 : 0.95);
      c.lineTo(Math.cos(a) * q, Math.sin(a) * q * 0.96);
    }
    c.lineTo(r * 0.2, r * 0.72);
    c.closePath();
  };
  c.shadowColor = 'rgba(50,36,18,.5)';
  c.shadowBlur = 4 * K;
  c.shadowOffsetY = 3 * K;
  c.fillStyle = g;
  om();
  c.fill();
  c.shadowColor = 'transparent';
  om();
  c.clip();
  for (let i = 0; i <= 14; i++) {
    const a = 2.72 + (i / 14) * 3.98;
    c.strokeStyle = 'rgba(110,80,46,.5)';
    c.lineWidth = r * 0.045;
    c.beginPath();
    c.moveTo(0, r * 0.7);
    c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    c.stroke();
  }
  for (const q of [0.55, 0.78]) {
    c.strokeStyle = 'rgba(150,104,62,.4)';
    c.lineWidth = r * 0.07;
    c.beginPath();
    c.ellipse(0, r * 0.1, r * q, r * q, 0, 3, 6.4);
    c.stroke();
  }
  c.restore();
};
// zandhoopje van een wadpier
const wadpier = (c, x, y, r) => {
  for (let i = 0; i < 26; i++) {
    const t = i / 26,
      a = i * 1.9,
      q = r * (1 - t) * rr(0.7, 1);
    buis(
      c,
      [
        [x + Math.cos(a) * q, y - t * r * 0.7 + Math.sin(a) * q * 0.3],
        [x + Math.cos(a + 0.7) * q, y - t * r * 0.7 - 2 + Math.sin(a + 0.7) * q * 0.34],
        [x + Math.cos(a + 1.5) * q, y - t * r * 0.7 + Math.sin(a + 1.5) * q * 0.3]
      ],
      r * 0.17,
      r * 0.13,
      hex(i % 3 ? '#8f7a59' : '#a8926c')
    );
  }
};
// zeekraal: vlezige, gelede takjes
const zeekraal = (c, x, y, h, s = 0) => {
  const tk = (a, b, w, d) => {
    const n = Math.max(3, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 13)),
      hk = Math.atan2(b[1] - a[1], b[0] - a[0]);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n,
        px = a[0] + (b[0] - a[0]) * t,
        py = a[1] + (b[1] - a[1]) * t,
        kl = mix(hex('#7f9a4e'), hex('#b8604a'), klem(t * 0.55 + rr(-0.3, 0.2)) * d);
      c.save();
      c.translate(px, py);
      c.rotate(hk);
      const g = c.createLinearGradient(0, -w, 0, w);
      g.addColorStop(0, css(mix(kl, [250, 250, 210], 0.4)));
      g.addColorStop(1, css(kl.map(v => v * 0.62)));
      c.fillStyle = g;
      c.beginPath();
      c.ellipse(0, 0, 8.4, w * (1 - t * 0.35), 0, 0, 7);
      c.fill();
      c.restore();
    }
  };
  for (const [t, z, l] of [
    [0.24, 1, 0.42],
    [0.34, -1, 0.44],
    [0.5, 1, 0.36],
    [0.6, -1, 0.32],
    [0.74, 1, 0.22]
  ]) {
    const p = [x + s * t, y - h * t];
    tk(p, [p[0] + z * h * l * 0.5, p[1] - h * l * 0.86], 4.4, 1);
  }
  tk([x, y + 6], [x + s, y - h], 5.4, 0.8);
};
{
  const KL = { s: [352, 206], t: [712, 346], b: [440, 372], h: [282, 92], n: [296, 214] },
    RO = { s: [350, 244], t: [720, 392], b: [430, 420], h: [256, 144], n: [276, 250] },
    BO = { s: [308, 292], t: [652, 444], b: [360, 470], h: [214, 196], n: [240, 300] },
    ST = { s: [350, 288], t: [676, 428], b: [440, 508], h: [250, 226], n: [280, 316] },
    VI = { s: [330, 280], t: [660, 404], b: [420, 430], h: [238, 214], n: [256, 304] },
    vorm9 = (g, x) => ({
      broek: 0,
      decor: wad,
      geo: g,
      richt: steltricht(g.h, g.n, g.s, g.t, g.b),
      knip: 0.5,
      rugrand: 44,
      wdik: 1.2,
      kleed: {},
      ...x
    }),
    WIT = '#f6f3eb',
    streep = (c, L, kl, a = 0.8) => {
      // rij plukjes langs een lijn: [punten, halve dikte, aantal]
      for (const [P, w, n] of L) {
        const u = lijn(P, 0, 30);
        for (let i = 0; i < n; i++) {
          const j = (R() * (u.length - 2)) | 0,
            q = w * Math.sin(Math.PI * klem(0.12 + (j / u.length) * 0.8));
          pluk(
            c,
            u[j][0] + rr(-1, 1),
            u[j][1] + rr(-q, q),
            Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]),
            rr(6, 11),
            hex(kl),
            a,
            0.7,
            3,
            0.18
          );
        }
      }
    };
  Object.assign(SOORT, {
    kluut: vorm9(KL, {
      romp: SOORT.grutto.romp,
      oog: [270, 98, 7.8],
      boven: [
        [38, 74],
        [66, 100],
        [106, 115],
        [158, 115],
        [212, 103],
        [240, 93],
        [251, 103],
        [246, 113],
        [158, 125],
        [104, 124],
        [62, 106]
      ],
      beneden: [
        [42, 78],
        [63, 107],
        [105, 125],
        [158, 126],
        [246, 114],
        [250, 122],
        [226, 125],
        [158, 133],
        [104, 131],
        [61, 111]
      ],
      mond: [
        [40, 76],
        [62.5, 106.5],
        [104.5, 124.6],
        [158, 125.6],
        [252, 111]
      ],
      basis: [242, 93, 124],
      vleugel: [
        [350, 214],
        [704, 352]
      ],
      staart: { van: [630, 326], naar: [738, 368], dik: 1.6 },
      zit: c => rimpels(c, 520, 670, 60),
      voet: (c, kl) => {
        for (const [P, f] of [
          [
            [
              [494, 384],
              [516, 520],
              [494, 730]
            ],
            0.74
          ],
          [
            [
              [426, 384],
              [440, 526],
              [412, 736]
            ],
            1
          ]
        ]) {
          const k = kl.map(v => v * f);
          buis(c, [P[1], [(P[1][0] + P[2][0]) / 2 - 2, 630], P[2]], 11.4, 11.4, k);
          buis(c, [P[0], [(P[0][0] + P[1][0]) / 2 + 3, 450], P[1]], 16, 12, k);
          bes(c, P[1][0], P[1][1], 8.4, k);
        }
      },
      voor: c => {
        spiegel(c, 676, { lijf: [400, 420], midden: [450, 60], a: 0.46, diep: 130, n: 50 });
        for (const [x, y, w] of [
          [419, 676, 23],
          [499, 672, 21]
        ])
          for (const [r, a] of [
            [1, 0.9],
            [1.7, 0.5],
            [2.6, 0.3]
          ]) {
            c.strokeStyle = `rgba(255,254,242,${a})`;
            c.lineWidth = 2;
            c.beginPath();
            c.ellipse(x, y, w * r, 5 * r, 0, 0, 7);
            c.stroke();
          }
      }
    }),
    rosse: vorm9(RO, {
      romp: SOORT.tureluur.romp,
      oog: [246, 148, 8.8],
      boven: [
        [24, 197],
        [66, 194],
        [118, 183],
        [176, 161],
        [200, 150],
        [214, 148],
        [222, 160],
        [214, 170],
        [118, 194],
        [66, 200]
      ],
      beneden: [
        [28, 200],
        [66, 204],
        [118, 194.5],
        [216, 170.6],
        [220, 180],
        [198, 185],
        [120, 201],
        [68, 209]
      ],
      mond: [
        [26, 198.6],
        [66, 203.5],
        [118, 194],
        [224, 168]
      ],
      basis: [212, 150, 183],
      vleugel: [
        [346, 254],
        [708, 398]
      ],
      staart: { van: [620, 366], naar: [734, 412], dik: 1.6 },
      zit: c => {
        slik(c, [
          [-20, 676],
          [180, 650],
          [420, 634],
          [640, 646],
          [820, 668]
        ]);
        wadpier(c, 170, 690, 26);
        wadpier(c, 640, 676, 20);
        kokkel(c, 700, 726, 22, 0.3);
        zeekraal(c, 742, 686, 120, 10);
        zeekraal(c, 776, 700, 92, 12);
      },
      voet: (c, kl) => {
        stelt(
          c,
          [
            [478, 430],
            [494, 530],
            [474, 640]
          ],
          kl,
          12.4,
          { ver: 1, teen: 0.95 }
        );
        stelt(
          c,
          [
            [420, 430],
            [434, 536],
            [408, 652]
          ],
          kl,
          13
        );
      },
      voor: c => {
        zeekraal(c, 50, 752, 118, -10);
        zeekraal(c, 92, 766, 84, 8);
        kokkel(c, 226, 742, 18, -0.5, '#d9b98c');
      }
    }),
    bontbek: vorm9(BO, {
      schuif: [0, 44],
      romp: SOORT.kievit.romp,
      oog: [204, 197, 12.4],
      boven: [
        [122, 230],
        [134, 216],
        [152, 206],
        [170, 199],
        [181, 208],
        [176, 220],
        [148, 226]
      ],
      beneden: [
        [127, 231.4],
        [148, 226.6],
        [177, 220],
        [180, 229],
        [162, 235],
        [142, 236]
      ],
      mond: [
        [125, 230.8],
        [148, 226.4],
        [186, 216]
      ],
      basis: [171, 201, 232],
      vleugel: [
        [306, 306],
        [648, 450]
      ],
      wdik: 1.24,
      staart: { van: [560, 424], naar: [690, 474], dik: 1.8 },
      zit: c => {
        slik(c, [
          [-20, 636],
          [200, 612],
          [400, 594],
          [620, 610],
          [820, 630]
        ]);
        kokkel(c, 610, 660, 30, 0.35);
        kokkel(c, 676, 686, 22, -0.4, '#d8b487');
        kokkel(c, 560, 698, 18, 0.9, '#efe0c0');
        wadpier(c, 120, 668, 24);
      },
      voet: (c, kl) => {
        stelt(
          c,
          [
            [420, 494],
            [434, 546],
            [418, 602]
          ],
          kl,
          13.4,
          { ver: 1, teen: 0.95 }
        );
        stelt(
          c,
          [
            [358, 494],
            [370, 550],
            [348, 614]
          ],
          kl,
          14
        );
      },
      voor: c => {
        zeekraal(c, 742, 722, 108, 8);
        zeekraal(c, 776, 728, 80, -6);
        kokkel(c, 214, 700, 20, -0.3, '#e6d4ae');
      }
    }),
    strandloper: vorm9(ST, {
      romp: SOORT.watersnip.romp,
      oog: [248, 212, 9],
      boven: [
        [82, 306],
        [102, 279],
        [134, 255],
        [170, 233],
        [197, 219],
        [208, 228],
        [204, 242],
        [138, 269],
        [108, 290]
      ],
      beneden: [
        [85, 307],
        [109, 291],
        [139, 270],
        [205, 242],
        [210, 253],
        [192, 258],
        [143, 278],
        [113, 296]
      ],
      mond: [
        [83, 306.6],
        [108.5, 290.6],
        [138.5, 269.6],
        [214, 237]
      ],
      basis: [204, 222, 260],
      vleugel: [
        [330, 316],
        [668, 452]
      ],
      knip: 0.6,
      staart: { van: [580, 408], naar: [704, 464], dik: 1.6 },
      zit: c => {
        slik(c, [
          [-20, 690],
          [170, 664],
          [400, 640],
          [620, 656],
          [820, 676]
        ]);
        wadpier(c, 150, 704, 24);
        kokkel(c, 640, 704, 26, 0.4);
        zeekraal(c, 744, 712, 110, 12);
      },
      voet: (c, kl) => {
        stelt(
          c,
          [
            [470, 494],
            [490, 566],
            [470, 650]
          ],
          kl,
          12,
          { ver: 1, teen: 0.95 }
        );
        stelt(
          c,
          [
            [402, 498],
            [418, 574],
            [392, 662]
          ],
          kl,
          12.6
        );
      },
      voor: c => {
        zeekraal(c, 44, 760, 116, -8);
        zeekraal(c, 82, 768, 80, 8);
        kokkel(c, 560, 752, 19, -0.5, '#d9b98c');
      }
    }),
    visdief: vorm9(VI, {
      schuif: [6, 74],
      romp: [
        [184, 236],
        [194, 202],
        [220, 181],
        [254, 180],
        [284, 198],
        [312, 232],
        [354, 260],
        [420, 274],
        [500, 294],
        [580, 324],
        [650, 364],
        [684, 394],
        [640, 412],
        [560, 424],
        [480, 436],
        [400, 436],
        [330, 418],
        [276, 384],
        [240, 336],
        [222, 292],
        [212, 262],
        [196, 252]
      ],
      oog: [230, 220, 9],
      boven: [
        [78, 268],
        [118, 246],
        [160, 228],
        [188, 219],
        [201, 229],
        [198, 241],
        [158, 249],
        [116, 259]
      ],
      beneden: [
        [82, 269.6],
        [118, 260],
        [158, 249.6],
        [199, 241],
        [202, 250],
        [184, 257],
        [156, 261],
        [118, 266]
      ],
      mond: [
        [80, 269],
        [118, 259.6],
        [158, 249.4],
        [208, 236]
      ],
      basis: [198, 220, 256],
      vleugel: [
        [318, 302],
        [732, 444]
      ],
      wdik: 0.98,
      knip: 1,
      zit: c => {
        paal(c, 420, 508, 250, { kl: '#8f8472' });
      },
      voet: (c, kl) => {
        stelt(
          c,
          [
            [452, 428],
            [462, 462],
            [446, 500]
          ],
          kl,
          11,
          { ver: 1, teen: 0.8 }
        );
        stelt(
          c,
          [
            [396, 428],
            [404, 466],
            [386, 508]
          ],
          kl,
          11.6,
          { teen: 0.82 }
        );
      },
      staartf: (c, S, q) => {
        const o = {
            links: q(S.st),
            rechts: q(S.st).map(v => v * 0.94),
            rand: q(S.stbuiten),
            randr: q(S.st),
            randdik: 0.3,
            schaduw: 0.28,
            punt: 0.3,
            spits: 1.1
          },
          f = S.stl;
        pen(c, [560, 380], [566 + 208 * f, 380 + 112 * f], -14, 11, o);
        pen(c, [566, 392], [566 + 186 * f, 392 + 114 * f], -12, 11, o);
        pen(c, [566, 398], [690, 456], -4, 14, { ...o, rand: q(S.st), punt: 0.7 });
      },
      voor: c => {
        // wieren en zeepokken op de paal
        for (let i = 0; i < 90; i++) {
          const x = rr(300, 540),
            y = rr(600, 700),
            r = rr(3, 8);
          if (Math.sin(x * 0.05) + Math.sin(y * 0.06 + 1) < 0.1) continue;
          bes(c, x, y, r, hex(R() < 0.5 ? '#d9d2c0' : '#bdb39c'));
          c.fillStyle = 'rgba(60,48,34,.7)';
          c.beginPath();
          c.arc(x, y, r * 0.32, 0, 7);
          c.fill();
        }
      }
    })
  });

  Object.assign(SOORT.kluut, slank7(SOORT.kluut, 246, 0.62));
  Object.assign(SOORT.rosse, slank7(SOORT.rosse, 218, 0.72));
  Object.assign(SOORT.strandloper, slank7(SOORT.strandloper, 206, 0.7));

  /* ---------- kluut ---------- */
  const KAP = [
      [232, 106],
      [242, 78],
      [270, 54],
      [306, 54],
      [332, 76],
      [340, 112],
      [346, 148],
      [372, 170],
      [402, 178],
      [384, 194],
      [350, 184],
      [326, 158],
      [314, 126],
      [298, 110],
      [274, 109],
      [252, 114]
    ],
    kluut = o => ({
      dons: 0.84,
      veld: velden(KL, { kruin: o.zwart, nek: o.zwart, wang: WIT, hals: WIT, borst: WIT, rug: o.rug || WIT, flank: '#f1eee6', buik: '#eeebe3' }),
      vlek: [
        [
          [
            [228, 112],
            [270, 108],
            [308, 116],
            [326, 156],
            [346, 184],
            [396, 192],
            [480, 210],
            [724, 340],
            [724, 420],
            [240, 420]
          ],
          o.wit || WIT,
          2
        ],
        [KAP, o.zwart, 2.4]
      ],
      snavel: ['#3a3637', '#1a1819'],
      oog: { iris: o.iris, om: '#141214', ring: '#6d655f', ringa: 0.8 },
      borstel: o.zwart,
      poot: '#98a6ae',
      staart: { kl: '#eceae4', rand: '#fbfaf5' },
      wingschaduw: 0.32,
      w: {
        klein: [
          [205, 205, WIT],
          [250, 185, WIT],
          [295, 190, WIT]
        ],
        midden: { links: o.zwart, rechts: o.zwart, rand: o.glans, randdik: 0.16 },
        groot: { links: '#f5f2ea', rechts: '#e4e1da', rand: '#ffffff' },
        arm: { links: '#f3f0e8', rechts: '#e2dfd8', rand: '#ffffff' },
        tert: { links: o.tert || '#f5f2ea', rechts: o.tert || '#e6e3dc', rand: '#ffffff', randr: '#ffffff' },
        hand: { links: o.zwart, rechts: '#121113', rand: o.glans, randdik: 0.18 },
        duim: { links: '#f1eee6', rand: '#ffffff' },
        flank: 0
      },
      over: c =>
        dekveren(c, KL, {
          lang: 56,
          br: 12,
          rijen: 7,
          v: [-40, 40],
          u: [-0.05, 0.56],
          kl: (u, f) => (f > 0.3 && f < 0.72 ? [o.zwart, o.glans, 0.16] : [o.schub || '#f8f6ef', '#ffffff', 0.2])
        })
    });
  Object.assign(SOORT.kluut.kleed, {
    m: kluut({ zwart: '#1b1a1d', glans: '#3f3c42', iris: '#6a2417' }),
    j: kluut({ zwart: '#4a3b31', glans: '#8b745c', iris: '#3a2418', wit: '#f3eee2', schub: '#d9c8ac', tert: '#cdb999', rug: '#e2d5bf' })
  });

  const GK = { s: [390, 320], t: [540, 410], b: [430, 500], h: [298, 280], n: [316, 370] },
    PK = SOORT.watersnip.kleed.j.vorm.romp.map(([x, y]) => [x, y - 20]);
  SOORT.kluut.kleed.k = {
    vorm: {
      romp: PK,
      oog: [290, 274, 12.6],
      boven: [
        [172, 262],
        [192, 282],
        [218, 288],
        [242, 276],
        [250, 285],
        [246, 298],
        [216, 300],
        [188, 290]
      ],
      beneden: [
        [175, 266],
        [189, 291],
        [216, 301],
        [247, 298],
        [250, 308],
        [234, 311],
        [214, 308],
        [186, 296]
      ],
      mond: [
        [173.5, 264],
        [188.5, 290.6],
        [216, 300.6],
        [258, 293]
      ],
      basis: [246, 278, 313],
      geo: GK,
      richt: steltricht(GK.h, GK.n, GK.s, GK.t, GK.b),
      staartf: () => {},
      zit: c => {
        slik(c, [
          [-20, 690],
          [170, 664],
          [400, 644],
          [620, 656],
          [820, 676]
        ]);
        kokkel(c, 620, 704, 26, 0.4);
        kokkel(c, 676, 730, 18, -0.5, '#d9b98c');
        wadpier(c, 150, 706, 24);
        zeekraal(c, 744, 712, 110, 12);
        zeekraal(c, 776, 724, 80, 8);
      },
      voet: (c, kl) => {
        stelt(
          c,
          [
            [462, 504],
            [484, 572],
            [466, 656]
          ],
          kl,
          15,
          { ver: 1, teen: 1 }
        );
        stelt(
          c,
          [
            [392, 506],
            [408, 578],
            [384, 666]
          ],
          kl,
          15.6,
          { teen: 1.05 }
        );
      },
      voor: c => {
        zeekraal(c, 44, 760, 104, -8);
        kokkel(c, 236, 750, 18, 0.2, '#efe0c0');
      }
    },
    dons: 1.5,
    veld: velden(GK, {
      kruin: '#a99a83',
      nek: '#b3a58e',
      wang: '#e6decd',
      hals: '#ddd3c0',
      borst: '#efe9db',
      rug: '#a3947c',
      flank: '#e6decd',
      buik: '#f6f2e8'
    }),
    na: (c, e) => {
      const inn = stuk(PK);
      for (let i = 0; i < 2600; i++) {
        const x = rr(300, 556),
          y = rr(226, 480);
        if (!inn(x, y) || y > 330 + (x - 330) * 0.62 || Math.sin(x * 0.075 + y * 0.03) + Math.sin(y * 0.09 - x * 0.02) < 0.5) continue;
        const [a, b] = e.richting(x, y);
        pluk(c, x, y, Math.atan2(b, a), rr(12, 20), hex('#3a3029'), 0.3, 0.7, 4, 0.34);
      }
      streep(
        c,
        [
          [
            [
              [250, 283],
              [270, 280],
              [282, 277]
            ],
            3.4,
            90
          ],
          [
            [
              [300, 274],
              [320, 272],
              [342, 280]
            ],
            3.4,
            90
          ]
        ],
        '#3a2f28',
        0.75
      );
    },
    snavel: ['#4a4546', '#262223'],
    oog: { iris: '#20140e', om: '#3a2f28', ring: '#e2d8c6', ringa: 0.6 },
    borstel: '#b9ab95',
    poot: '#97a2a6'
  };

  Object.assign(SOORT.kluut.kleed.k.vorm, slank7(SOORT.kluut.kleed.k.vorm, 250, 0.72));

  /* ---------- rosse grutto ---------- */
  const KRUINR = [
      [210, 146],
      [222, 118],
      [246, 104],
      [276, 106],
      [300, 128],
      [308, 156],
      [292, 146],
      [268, 126],
      [240, 126]
    ],
    VOORR = [
      [222, 150],
      [250, 170],
      [300, 150],
      [316, 190],
      [366, 216],
      [390, 280],
      [430, 340],
      [400, 380],
      [340, 380],
      [286, 356],
      [250, 306],
      [242, 256],
      [246, 206],
      [232, 184]
    ],
    rosse = o => ({
      dons: 0.86,
      veld: velden(RO, o),
      vlek: [[KRUINR, o.kruin, 9, 0.6]],
      snavel: o.snavel,
      punt: '#2a2120',
      onderpunt: '#2a2120',
      oog: { iris: '#2a1912', om: o.om, ring: '#efdfc2', ringa: 0.6 },
      borstel: o.hals,
      poot: '#4b4846',
      onder: o.stuit,
      ondervorm: [
        [560, 424],
        [610, 410],
        [670, 402],
        [708, 400],
        [668, 418],
        [606, 432]
      ],
      onderr: [0.97, 0.2],
      staart: { kl: '#efe8da', rand: '#dcd0bb', kleurT: t => (Math.sin(t * 50) > 0.1 ? hex('#5b4a3c') : null) },
      w: { ...gewoon(o.dek, o.slag, o.rand, { hand: { links: '#332a25', rechts: '#241d1a', rand: '#71604f', randdik: 0.16 } }), flank: 0.8 },
      na: (c, e) => {
        strepen7(c, KRUINR, { n: 230, richting: e.richting, lang: 9, kl: o.streep, a: 0.46, br: 0.8 });
        if (o.sn) strepen7(c, VOORR, { n: o.sn, richting: e.richting, lang: 11, kl: o.streep, a: o.sa, br: 0.9 });
        streep(
          c,
          [
            [
              [
                [214, 142],
                [240, 133],
                [268, 138],
                [288, 150]
              ],
              3,
              150
            ]
          ],
          o.brauw,
          0.6
        );
        streep(
          c,
          [
            [
              [
                [216, 156],
                [232, 153],
                [242, 151]
              ],
              2.4,
              60
            ]
          ],
          o.streep,
          0.5
        );
      },
      over: c =>
        dekveren(c, RO, {
          lang: 48,
          br: 10.4,
          rijen: 7,
          v: [-40, 38],
          kl: () => (o.vuur && R() < 0.4 ? ['#2c211b', o.vuur, 0.32] : [o.schub, o.zoom, o.zd || 0.28])
        })
    });
  Object.assign(SOORT.rosse.kleed, {
    m: rosse({
      kruin: '#7d4427',
      nek: '#a9552f',
      wang: '#b85a30',
      hals: '#b4552c',
      borst: '#b04f29',
      rug: '#5c4839',
      flank: '#b0522c',
      buik: '#ae512c',
      stuit: '#ab5230',
      dek: '#8c7a68',
      slag: '#51463d',
      rand: '#cbbda8',
      schub: '#3b2e26',
      zoom: '#b9a48a',
      vuur: '#c2713f',
      streep: '#33201a',
      brauw: '#cf8152',
      om: '#5a2c1a',
      snavel: ['#8a5a4c', '#5b3a32']
    }),
    v: rosse({
      kruin: '#8a735c',
      nek: '#a88f74',
      wang: '#cdb394',
      hals: '#cfae8c',
      borst: '#d3b18d',
      rug: '#7c6a57',
      flank: '#e8d8c1',
      buik: '#f3ecdf',
      stuit: '#efe5d5',
      dek: '#96866f',
      slag: '#5a4e43',
      rand: '#d2c4ae',
      schub: '#5a4a3c',
      zoom: '#c0ae95',
      streep: '#493729',
      sn: 380,
      sa: 0.42,
      brauw: '#efe0c6',
      om: '#6a523c',
      snavel: ['#c98d7c', '#8d5f54']
    }),
    j: rosse({
      kruin: '#7d6448',
      nek: '#b1946d',
      wang: '#dcc49c',
      hals: '#dcc094',
      borst: '#dfc59b',
      rug: '#6c5742',
      flank: '#f0e4cd',
      buik: '#f7f2e6',
      stuit: '#f4ecdc',
      dek: '#8f7a5e',
      slag: '#54473a',
      rand: '#e2caa0',
      schub: '#43362a',
      zoom: '#e3ca9c',
      zd: 0.32,
      streep: '#4a3727',
      sn: 640,
      sa: 0.5,
      brauw: '#f4e6c9',
      om: '#6a523a',
      snavel: ['#d79a86', '#a06a5c']
    })
  });
  SOORT.rosse.kleed.v.vorm = snavelmaat(SOORT.rosse, [214, 160], 1.1);
  SOORT.rosse.kleed.j.vorm = snavelmaat(SOORT.rosse, [214, 160], 0.88);

  /* ---------- bontbekplevier ---------- */
  const MASKER = [
      [162, 204],
      [174, 198],
      [198, 184],
      [228, 186],
      [256, 200],
      [268, 222],
      [256, 234],
      [232, 228],
      [206, 220],
      [184, 217],
      [166, 217]
    ],
    VOORH = [
      [164, 200],
      [168, 184],
      [180, 172],
      [194, 178],
      [192, 190],
      [178, 198]
    ],
    KRUINB = [
      [174, 176],
      [188, 158],
      [206, 152],
      [220, 160],
      [224, 176],
      [216, 187],
      [200, 186],
      [190, 178]
    ],
    KRAAGB = [
      [166, 218],
      [186, 219],
      [210, 224],
      [234, 232],
      [258, 236],
      [276, 238],
      [290, 254],
      [284, 268],
      [250, 270],
      [218, 268],
      [202, 258],
      [196, 240],
      [180, 230]
    ],
    BANDB = [
      [196, 262],
      [220, 270],
      [252, 270],
      [286, 264],
      [306, 262],
      [322, 280],
      [308, 304],
      [272, 322],
      [234, 330],
      [204, 326],
      [194, 296]
    ],
    BUIKB = [
      [190, 316],
      [236, 330],
      [280, 324],
      [318, 330],
      [380, 372],
      [470, 420],
      [580, 452],
      [650, 458],
      [600, 484],
      [480, 506],
      [400, 516],
      [320, 500],
      [260, 462],
      [210, 390]
    ],
    plev = o => ({
      dons: 0.84,
      veld: velden(BO, { kruin: o.rug, nek: o.rug, wang: WIT, hals: WIT, borst: WIT, rug: o.rug, flank: WIT, buik: WIT }),
      vlek: [
        [BUIKB, WIT, 3],
        [KRAAGB, WIT, 2],
        [MASKER, o.masker, 2.4],
        [VOORH, WIT, 2],
        ...(o.kap ? [[KRUINB, o.kap, 2.4]] : []),
        [o.smal ? SMAL : BANDB, o.band, o.bz || 2.6]
      ],
      snavel: o.snavel,
      punt: '#1d1a1a',
      onderpunt: '#1d1a1a',
      ondersnavel: o.snavel,
      oog: { iris: '#23150f', om: '#1d1816', ring: '#5a4a3c', ringa: 0.5, ringw: 1 },
      borstel: o.masker,
      poot: o.poot,
      staart: { kl: o.rug, rand: '#e9e1d1', buiten: '#f3efe6', kleurT: t => (t > 0.6 && t < 0.9 ? hex('#3a302a') : null) },
      w: { ...gewoon(o.rug, o.slag, o.rand, { hand: { links: '#2e2723', rechts: '#1f1a18', rand: '#5e5146', randdik: 0.18 } }), flank: 0.9 },
      na: c => {
        streep(
          c,
          [
            [
              [
                [206, 176],
                [224, 178],
                [246, 190]
              ],
              3,
              o.kap ? 110 : 190
            ]
          ],
          '#f7f3ea',
          0.85
        );
        if (o.gat)
          streep(
            c,
            [
              [
                [
                  [206, 300],
                  [240, 304],
                  [262, 300]
                ],
                14,
                150
              ]
            ],
            '#f3eee2',
            0.55
          );
      },
      over: c =>
        dekveren(c, BO, {
          lang: 52,
          br: 12,
          v: [-34, 32],
          kl: () => {
            const k = mixs(o.rug, o.rand, R() * 0.24);
            return [k, o.zoom || mixs(k, '#ffffff', 0.13), o.zd || 0.12];
          }
        })
    }),
    SMAL = [
      [196, 266],
      [220, 274],
      [252, 274],
      [288, 266],
      [308, 264],
      [318, 280],
      [300, 298],
      [262, 310],
      [228, 312],
      [202, 308],
      [194, 288]
    ];
  Object.assign(SOORT.bontbek.kleed, {
    m: plev({
      rug: '#958169',
      slag: '#51463c',
      rand: '#b9a68d',
      masker: '#1a1819',
      kap: '#1c1a1b',
      band: '#19171a',
      snavel: ['#f0912e', '#d9701c'],
      poot: '#ea8428'
    }),
    v: plev({
      rug: '#98856d',
      slag: '#554a40',
      rand: '#bba98f',
      masker: '#4b3b30',
      kap: '#3c312a',
      band: '#40332b',
      smal: 1,
      bz: 4,
      snavel: ['#e58c36', '#c86c24'],
      poot: '#e28434'
    }),
    j: plev({
      rug: '#8f7b62',
      slag: '#53473b',
      rand: '#d9c39b',
      zoom: '#dcc79f',
      zd: 0.2,
      masker: '#75614c',
      band: '#806b53',
      smal: 1,
      gat: 1,
      bz: 5,
      snavel: ['#5a4b42', '#332a26'],
      poot: '#bfa455'
    })
  });

  /* ---------- bonte strandloper ---------- */
  const HALSST = [
      [204, 250],
      [240, 250],
      [288, 250],
      [318, 262],
      [320, 320],
      [318, 380],
      [340, 424],
      [310, 438],
      [272, 420],
      [246, 376],
      [234, 320]
    ],
    KRUINS = [
      [196, 222],
      [208, 192],
      [234, 170],
      [268, 167],
      [300, 184],
      [318, 216],
      [300, 214],
      [272, 196],
      [238, 194],
      [212, 214]
    ],
    ZWART = [
      [286, 408],
      [330, 424],
      [380, 440],
      [450, 456],
      [528, 458],
      [574, 456],
      [540, 480],
      [470, 500],
      [396, 506],
      [332, 488],
      [292, 454]
    ],
    strandl = o => ({
      dons: 0.86,
      veld: velden(ST, o),
      vlek: [[KRUINS, o.kruin, 9, 0.7], ...(o.zwart ? [[ZWART, o.zwart, 7, 0.95]] : [])],
      snavel: ['#383230', '#191616'],
      oog: { iris: '#20130d', om: '#4a3b2e', ring: '#f1e8d6', ringa: 0.75, ringw: 1.4 },
      borstel: o.wang,
      poot: '#2b2727',
      staart: { kl: '#8b7d6e', rand: '#e6ddcd', buiten: '#d9d0c0' },
      w: { ...gewoon(o.dek, o.slag, o.rand, { hand: { links: '#332c28', rechts: '#231e1c', rand: '#75685a', randdik: 0.18 } }), flank: 0.8 },
      na: (c, e) => {
        strepen7(c, KRUINS, { n: 260, richting: e.richting, lang: 9, kl: o.streep, a: 0.5, br: 0.8 });
        strepen7(c, HALSST, { n: o.sn, richting: e.richting, lang: 11, kl: o.streep, a: o.sa, br: 1 });
        streep(
          c,
          [
            [
              [
                [204, 222],
                [226, 206],
                [254, 200],
                [290, 212]
              ],
              3.6,
              190
            ]
          ],
          o.brauw,
          0.72
        );
        streep(
          c,
          [
            [
              [
                [206, 234],
                [224, 224],
                [240, 216]
              ],
              2.6,
              90
            ]
          ],
          o.streep,
          0.6
        );
        if (o.vlek)
          bandjes(
            c,
            [
              [280, 380],
              [330, 400],
              [400, 440],
              [500, 456],
              [570, 452],
              [500, 480],
              [400, 490],
              [320, 470],
              [280, 430]
            ],
            { kl: '#3a2c22', romp: SOORT.strandloper.romp, n: 46, stap: 22, br: 14, dik: 11, bol: 3, pijl: 4, richting: e.richting, a: 0.78 }
          );
      },
      over: c =>
        dekveren(c, ST, {
          lang: 50,
          br: 11.6,
          rijen: 7,
          v: [-42, 38],
          kl: () => {
            const v = o.vuur && R() < o.vuurn;
            return v ? [o.schub, o.vuur, 0.42] : [o.schub, o.zoom, o.zd || 0.22];
          }
        })
    });
  Object.assign(SOORT.strandloper.kleed, {
    m: strandl({
      kruin: '#8a5532',
      nek: '#b3a48f',
      wang: '#d5cab6',
      hals: '#ddd3c1',
      borst: '#e4dccb',
      rug: '#7a4a2b',
      flank: '#f1ece0',
      buik: '#f4f0e6',
      dek: '#8f7f6c',
      slag: '#50463c',
      rand: '#d3c6b0',
      schub: '#231a16',
      zoom: '#cdb796',
      vuur: '#b9622f',
      vuurn: 0.72,
      streep: '#3b2d23',
      sn: 760,
      sa: 0.62,
      brauw: '#f1e8d6',
      zwart: '#1d191a'
    }),
    w: strandl({
      kruin: '#8d8479',
      nek: '#a0978b',
      wang: '#cbc4b8',
      hals: '#c9c1b5',
      borst: '#d6cfc3',
      rug: '#8c8378',
      flank: '#f4f1e9',
      buik: '#f7f4ec',
      dek: '#968d81',
      slag: '#5a534b',
      rand: '#cdc6ba',
      schub: '#7f766b',
      zoom: '#aaa196',
      zd: 0.14,
      streep: '#6b6258',
      sn: 420,
      sa: 0.34,
      brauw: '#f2eee4'
    }),
    j: strandl({
      kruin: '#8a6440',
      nek: '#c39c6c',
      wang: '#dcbd8e',
      hals: '#d9b684',
      borst: '#dec095',
      rug: '#4b3828',
      flank: '#f1e8d6',
      buik: '#f6f1e6',
      dek: '#8c765a',
      slag: '#4c4034',
      rand: '#dfc597',
      schub: '#33271d',
      zoom: '#efdcb4',
      zd: 0.24,
      vuur: '#c08347',
      vuurn: 0.4,
      streep: '#4b3624',
      sn: 560,
      sa: 0.5,
      brauw: '#f3e5c7',
      vlek: 1
    })
  });

  /* ---------- visdief ---------- */
  const KAPV = [
      [180, 224],
      [192, 198],
      [220, 178],
      [256, 177],
      [288, 198],
      [314, 232],
      [332, 254],
      [308, 258],
      [284, 244],
      [258, 232],
      [232, 230],
      [206, 231],
      [188, 233]
    ],
    KAPW = [
      [222, 212],
      [236, 186],
      [258, 178],
      [288, 198],
      [314, 232],
      [330, 252],
      [306, 256],
      [282, 244],
      [256, 234],
      [232, 230],
      [218, 224]
    ],
    stern = o => ({
      dons: 0.82,
      st: '#f3f1eb',
      stbuiten: '#8c9096',
      stl: o.stl || 1,
      veld: velden(VI, { kruin: WIT, nek: '#eceae5', wang: WIT, hals: '#f2f0ea', borst: o.borst, rug: o.rug, flank: o.borst, buik: o.borst }),
      vlek: [[o.winter ? KAPW : KAPV, o.kap, o.winter ? 5 : 2.4]],
      snavel: o.snavel,
      punt: '#1f1a1b',
      onderpunt: '#1f1a1b',
      oog: { iris: '#1d120e', om: '#151314', ring: '#77706a', ringa: 0.55 },
      schild:
        o.tip &&
        (c => {
          const V = SOORT.visdief;
          for (const P of [V.boven, V.beneden]) {
            c.save();
            pad(c, lijn(P, 1, 10));
            c.clip();
            const g = c.createLinearGradient(78, 0, 128, 0);
            g.addColorStop(0, '#1a1617');
            g.addColorStop(0.62, '#1f191a');
            g.addColorStop(1, 'rgba(31,25,26,0)');
            c.fillStyle = g;
            c.fillRect(70, 200, 70, 90);
            c.restore();
          }
        }),
      borstel: o.winter ? WIT : o.kap,
      poot: o.poot,
      wingschaduw: 0.34,
      w: {
        klein: o.boeg
          ? [
              [205, 205, o.boeg],
              [230, 196, o.boeg],
              [262, 184, o.rug],
              [295, 190, o.rug]
            ]
          : [
              [205, 205, o.rug],
              [250, 185, o.rug],
              [295, 190, o.rug]
            ],
        midden: { links: o.rug, rechts: mixh(o.rug, '#7e858c', 0.25), rand: o.rand },
        groot: { links: o.rug, rechts: mixh(o.rug, '#7e858c', 0.3), rand: o.rand },
        arm: { links: mixh(o.rug, '#8a9097', 0.3), rechts: '#959ba1', rand: '#eceeee', randdik: 0.26 },
        tert: { links: o.rug, rechts: mixh(o.rug, '#7e858c', 0.2), rand: o.rand, randr: o.rand, randdik: 0.22 },
        hand: { links: '#7c8288', rechts: '#5a5f65', rand: '#c6cbcd', randdik: 0.2 },
        duim: { links: o.boeg || o.rug, rand: o.rand },
        flank: 0.5
      },
      over: c =>
        dekveren(c, VI, {
          lang: 52,
          br: 11.6,
          rijen: 7,
          v: [-40, 32],
          u: [-0.02, 0.78],
          kl: u => {
            if (u < 0.56 && o.schub && R() < 0.72) return ['#6d5a48', '#e0cba6', 0.34];
            const k = mixs(o.rug, '#ffffff', R() * 0.08);
            return [k, o.schub ? '#e8d9bd' : mixs(k, '#ffffff', 0.24), 0.14];
          }
        })
    });
  Object.assign(SOORT.visdief.kleed, {
    m: stern({
      tip: 1,
      kap: '#17171a',
      rug: '#b2b8bd',
      rand: '#d8dcdd',
      borst: '#e2e3e2',
      snavel: ['#e4502c', '#bf3018'],
      poot: '#d8402a',
      stl: 0.85
    }),
    w: stern({
      winter: 1,
      kap: '#1f1e21',
      rug: '#b0b5ba',
      rand: '#d8dbdc',
      borst: '#f3f1ec',
      boeg: '#5c5f64',
      snavel: ['#33292a', '#1b1718'],
      poot: '#6b322b',
      stl: 0.74
    }),
    j: stern({
      tip: 1,
      winter: 1,
      kap: '#2b2523',
      rug: '#aeaeaa',
      rand: '#dcd3c1',
      borst: '#f3f0e8',
      boeg: '#575350',
      schub: 1,
      snavel: ['#d98a62', '#8a4f3c'],
      poot: '#df8a5a',
      stl: 0.62
    })
  });
  Object.assign(HULP6, { stern, VI9: VI, KAPV9: KAPV, vorm9, plev9: plev, strandl9: strandl, ST9: ST, BO9: BO });
}
