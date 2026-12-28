// Dertiende groep, uilen: kerkuil, bosuil, steenuil, ransuil en oehoe. Lijf van opzij, gezicht naar je toe.
// Achtergrond: schemering boven een bosrand, met de maan en de eerste sterren.
function schemer(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.7;
  zaad = 71;
  const g = c.createLinearGradient(0, 0, 0, H2);
  [
    [0, '#2f4a58'],
    [0.3, '#52707a'],
    [0.52, '#93a096'],
    [0.66, '#d8bd96'],
    [0.72, '#d9ab7c'],
    [0.78, '#8b8468'],
    [1, '#3f4a3c']
  ].forEach(([p, q]) => g.addColorStop(p, q));
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  for (let i = 0; i < 46; i++) {
    const y = R() ** 1.6 * 300;
    c.fillStyle = `rgba(255,250,232,${rr(0.2, 0.75) * (1 - y / 340)})`;
    c.beginPath();
    c.arc(rr(0, 800) * s, y * s, rr(0.7, 1.7) * s, 0, 7);
    c.fill();
  }
  // maan met een zachte kring
  const [mx, my, mr] = [664 * s, 128 * s, 44 * s],
    w = c.createRadialGradient(mx, my, mr * 0.7, mx, my, mr * 5);
  w.addColorStop(0, 'rgba(255,240,206,.5)');
  w.addColorStop(1, 'rgba(255,240,206,0)');
  c.fillStyle = w;
  c.fillRect(0, 0, B, H2);
  c.filter = `blur(${1.6 * s}px)`;
  const m = c.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, 0, mx, my, mr);
  m.addColorStop(0, '#fffaf0');
  m.addColorStop(1, '#f2e2bf');
  c.fillStyle = m;
  c.beginPath();
  c.arc(mx, my, mr, 0, 7);
  c.fill();
  c.fillStyle = 'rgba(196,178,142,.34)';
  for (const [x, y, r] of [
    [-14, -8, 11],
    [10, 6, 14],
    [-4, 20, 8],
    [18, -18, 7]
  ]) {
    c.beginPath();
    c.arc(mx + x * s, my + y * s, r * s, 0, 7);
    c.fill();
  }
  // sluierwolken in het laatste licht
  c.filter = `blur(${15 * s}px)`;
  for (let i = 0; i < 20; i++) {
    c.fillStyle = css(hex(['#e8cda6', '#c6b8a2', '#f0d5a8'][(R() * 3) | 0]), rr(0.12, 0.34));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, rr(280, 480) * s, rr(80, 210) * s, rr(5, 15) * s, 0, 0, 7);
    c.fill();
  }
  // bosranden: hoe dichterbij, hoe donkerder
  for (const [y, q, kl, n, wa] of [
    [0, 44, '#7d8a78', 70, 9],
    [34, 60, '#566552', 80, 8],
    [86, 74, '#38473a', 80, 9]
  ]) {
    c.filter = `blur(${wa * s}px)`;
    for (let i = 0; i < n; i++) {
      const x = rr(-40, 840),
        t = q * (0.7 + 0.5 * Math.sin(x * 0.011 + y) + 0.25 * Math.sin(x * 0.034 + y));
      c.fillStyle = css(
        hex(kl).map(v => v * rr(0.9, 1.12)),
        rr(0.4, 0.8)
      );
      c.beginPath();
      c.ellipse(x * s, h + (y + 14 - t * rr(0.2, 1)) * s, rr(20, 46) * s, rr(18, 44) * s, 0, 0, 7);
      c.fill();
    }
    c.fillStyle = css(hex(kl), 0.85);
    c.fillRect(-20, h + (y + 16) * s, B + 40, H2);
  }
  c.filter = 'none';
  return k;
}
{
  // een tint lichter of donkerder, met dezelfde factor voor elk kanaal
  const tint = (kl, a, b, f = 1) => {
    const q = rr(a, b) * f;
    return (typeof kl === 'string' ? hex(kl) : kl).map(v => Math.min(251, v * q));
  };
  const UILR = [
    [180, 170, [-0.9, 0.35]],
    [200, 90, [-0.72, -0.6]],
    [280, 48, [0, -1]],
    [360, 84, [0.7, -0.6]],
    [394, 170, [0.8, 0.55]],
    [200, 250, [-0.1, 1]],
    [290, 280, [0.02, 1]],
    [380, 250, [0.4, 0.92]],
    [210, 360, [0.1, 1]],
    [300, 380, [0.12, 0.99]],
    [260, 480, [0.42, 0.9]],
    [340, 480, [0.3, 0.95]],
    [430, 540, [0.55, 0.83]],
    [440, 320, [0.5, 0.86]],
    [500, 440, [0.5, 0.86]]
  ];
  const UIL = {
    decor: schemer,
    schuif: [0, 32],
    broek: 0,
    knip: 0.72,
    rugrand: 46,
    romp: [
      [178, 172],
      [184, 112],
      [220, 68],
      [282, 50],
      [344, 64],
      [386, 108],
      [398, 166],
      [404, 212],
      [434, 262],
      [474, 330],
      [504, 400],
      [516, 460],
      [506, 510],
      [468, 544],
      [408, 562],
      [340, 560],
      [280, 536],
      [236, 488],
      [208, 424],
      [196, 356],
      [192, 296],
      [190, 250],
      [180, 212]
    ],
    oog: [326, 168, 20],
    boven: [
      [262, 196],
      [270, 186],
      [280, 190],
      [276, 206]
    ],
    beneden: [
      [264, 200],
      [272, 198],
      [276, 206]
    ],
    mond: [
      [263, 198],
      [276, 200]
    ],
    basis: [276, 190, 204],
    vleugel: [
      [384, 246],
      [566, 668]
    ],
    wdik: 1.16,
    staart: { van: [470, 500], naar: [556, 688], dik: 1.16 },
    richt: UILR
  };
  // bevederde poot met een paar tenen om de tak
  const pootje = (c, x0, y0, x, y, kl, o = {}) => {
    const w = o.w || 30,
      nagel = o.nagel || '#2a2523';
    for (const [dx, l] of [
      [-0.62, 24],
      [-0.12, 30],
      [0.42, 24]
    ]) {
      const px = x + dx * w;
      buis(
        c,
        [
          [px + 3, y - 12],
          [px - 3, y + 2],
          [px - 3, y + l * 0.72]
        ],
        w * 0.4,
        w * 0.26,
        hex(o.teen || kl)
      );
      buis(
        c,
        [
          [px - 3, y + l * 0.66],
          [px - 7, y + l],
          [px - 3, y + l + 12]
        ],
        w * 0.17,
        0.8,
        hex(nagel)
      );
    }
    for (let i = 0; i < 520; i++) {
      const t = R() ** 0.8,
        v = rr(-1, 1),
        b = w * (0.95 - t * 0.34);
      pluk(
        c,
        x0 + (x - x0) * t + v * b,
        y0 + (y - y0) * t - 4,
        1.57 + v * 0.25,
        rr(12, 22),
        tint(kl, 0.86, 1.04, 1 - Math.abs(v) * 0.18),
        0.7,
        0.6,
        4,
        0.2
      );
    }
  };
  const poten = (a, b, o) => (c, kl) => {
    pootje(c, ...b, mixh(o.kl, '#2a221c', 0.28), o);
    pootje(c, ...a, o.kl, o);
  };
  /** Gezicht recht naar voren: sluier, wenkbrauwen, snavel en ogen. Alles rond het midden m, maten in o. */
  const gezicht = (c, o) => {
    const [cx, cy] = o.m,
      f = o.f || 1,
      ex = o.ex || 44,
      ey = o.ey || 0,
      vorm = lijn(
        o.vorm.map(([x, y]) => [cx + x * f, cy + y * f]),
        1
      ),
      inn = stuk(o.vorm.map(([x, y]) => [cx + x * f, cy + y * f])),
      OG = [
        [cx - ex * f, cy + ey * f],
        [cx + ex * f, cy + ey * f]
      ];
    c.save();
    c.shadowColor = 'rgba(40,24,14,.42)';
    c.shadowBlur = 12 * K;
    pad(c, vorm);
    c.fillStyle = css(hex(o.kl));
    c.fill();
    c.restore();
    // stijve randveertjes van de sluier
    vorm.forEach(([x, y], i) => {
      if (i % 2) return;
      const h = Math.atan2(y - cy, x - cx);
      for (let j = 0; j < 3; j++)
        pluk(
          c,
          x + rr(-3, 3),
          y + rr(-3, 3),
          h + rr(-0.2, 0.2),
          rr(9, 16) * f,
          hex(R() < (o.rk ?? 0.75) ? o.rand : o.rand2 || o.kl),
          0.75,
          0.8,
          4,
          0.24
        );
    });
    // stralende veertjes rond elk oog
    const P = [];
    for (let i = 0; i < 5200; i++) {
      const x = cx + rr(-125, 125) * f,
        y = cy + rr(-125, 125) * f;
      if (!inn(x, y)) continue;
      const e = x < cx ? 0 : 1,
        d = Math.hypot(x - OG[e][0], y - OG[e][1]) / f;
      P.push([x, y, e, d]);
    }
    P.sort((a, b) => b[3] - a[3]);
    for (const [x, y, e, d] of P) {
      const h = Math.atan2(y - OG[e][1], x - OG[e][0]),
        t = klem(d / 90),
        ring = o.ringen ? 0.5 + 0.5 * Math.sin(d * o.ringen) : 0,
        k0 = mix(hex(o.om), hex(o.kl), klem((d - (o.omr || 22)) / (o.omz || 26))),
        k1 = mix(k0, hex(o.ringkl || o.kl), ring * 0.55);
      pluk(c, x, y, h + rr(-0.12, 0.12), rr(9, 17) * f, tint(mix(k1, hex(o.rand), klem((t - 0.82) * 2) * 0.4), 0.93, 1.04), 0.62, 0.45, 4, 0.18);
    }
    // neusrug en wenkbrauwen
    const brauw = (z, kl, n, l, b) => {
      for (let i = 0; i < n; i++) {
        const t = R(),
          x = cx + z * (5 + t * l * 0.82) * f,
          y = cy + (16 - t * 58 - Math.sin(t * 3) * 6) * f + rr(-b, b);
        pluk(c, x, y, z > 0 ? -0.75 - t * 0.1 : -Math.PI + 0.75 + t * 0.1, rr(11, 20) * f, hex(kl), 0.75, 0.6, 4, 0.16);
      }
    };
    if (o.brauw) for (const z of [-1, 1]) brauw(z, o.brauw, o.bn || 200, o.bl || 60, o.bb || 6);
    if (o.neus)
      for (let i = 0; i < 200; i++) {
        const t = R();
        pluk(
          c,
          cx + rr(-1, 1) * (3 + t * 6) * f,
          cy + (-46 + t * 70) * f,
          1.57 + rr(-0.2, 0.2),
          rr(9, 15) * f,
          tint(o.neus, 0.94, 1.02),
          0.7,
          0.5,
          4,
          0.16
        );
      }
    // snavel: smal en haakvormig, met borstels ernaast
    const by = cy + (o.by ?? 30) * f,
      bl = (o.bl2 || 34) * f,
      bw = (o.bw || 11) * f,
      g = c.createLinearGradient(cx - bw, 0, cx + bw, 0);
    g.addColorStop(0, css(mix(hex(o.snavel), [255, 250, 236], 0.42)));
    g.addColorStop(0.5, css(hex(o.snavel)));
    g.addColorStop(1, css(hex(o.snavel).map(v => v * 0.6)));
    c.save();
    c.shadowColor = 'rgba(40,24,14,.5)';
    c.shadowBlur = 5 * K;
    c.shadowOffsetY = 2 * K;
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(cx - bw, by - 4 * f);
    c.quadraticCurveTo(cx, by - 13 * f, cx + bw, by - 4 * f);
    c.bezierCurveTo(cx + bw * 1.05, by + bl * 0.45, cx + bw * 0.5, by + bl * 0.8, cx, by + bl);
    c.bezierCurveTo(cx - bw * 0.5, by + bl * 0.8, cx - bw * 1.05, by + bl * 0.45, cx - bw, by - 4 * f);
    c.fill();
    c.restore();
    c.strokeStyle = 'rgba(255,255,255,.4)';
    c.lineWidth = 2 * f;
    c.beginPath();
    c.moveTo(cx - bw * 0.35, by);
    c.quadraticCurveTo(cx - bw * 0.42, by + bl * 0.4, cx - bw * 0.1, by + bl * 0.72);
    c.stroke();
    for (const z of [-1, 1])
      for (let i = 0; i < 110; i++) {
        const t = R();
        pluk(
          c,
          cx + z * (bw * 0.8 + rr(0, 9) * f),
          by + (-10 + t * 24) * f,
          z > 0 ? 1.15 - t * 0.5 : Math.PI - 1.15 + t * 0.5,
          rr(12, 22) * f,
          tint(o.snor || o.kl, 0.93, 1.03),
          0.7,
          0.5,
          4,
          0.2
        );
      }
    // ogen
    const r = (o.or || 19) * f;
    for (const [x, y] of OG)
      kraal(c, [x, y, r], { iris: o.iris, om: o.lid || '#2a1d16', ring: o.lid || '#2a1d16', ringa: 0.9, ringw: 1 }, q =>
        typeof q === 'string' ? hex(q) : q
      );
    // ooglid: iets half dicht maakt de blik rustig
    if (o.dicht)
      for (const [x, y] of OG) {
        c.save();
        c.beginPath();
        c.arc(x, y, r * 1.22, 0, 7);
        c.clip();
        for (let i = 0; i < 120; i++)
          pluk(
            c,
            x + rr(-1.3, 1.3) * r,
            y - r * rr(1.0 - o.dicht, 1.35),
            1.57 + rr(-0.5, 0.5),
            r * 0.3,
            tint(o.lidkl || o.kl, 0.8, 0.95),
            0.9,
            0.7,
            4,
            0.3
          );
        c.restore();
      }
  };
  // twee ronde schijven tegen elkaar, met een deuk boven en onder
  const SCHIJF = [
      [0, -58],
      [-34, -80],
      [-78, -66],
      [-104, -18],
      [-96, 36],
      [-62, 72],
      [-22, 80],
      [0, 72],
      [22, 80],
      [62, 72],
      [96, 36],
      [104, -18],
      [78, -66],
      [34, -80]
    ],
    HART = [
      [0, -56],
      [-30, -84],
      [-70, -82],
      [-100, -44],
      [-98, 4],
      [-72, 50],
      [-34, 86],
      [0, 102],
      [34, 86],
      [72, 50],
      [98, 4],
      [100, -44],
      [70, -82],
      [30, -84]
    ],
    PLAT = [
      [0, -44],
      [-36, -60],
      [-82, -48],
      [-106, -10],
      [-96, 34],
      [-60, 60],
      [0, 66],
      [60, 60],
      [96, 34],
      [106, -10],
      [82, -48],
      [36, -60]
    ];
  // lengtestreep met korte zijbandjes: het schorspatroon van een uil
  const visgraat = (c, P, o) => {
    const inn = stuk(P),
      X = P.map(p => p[0]),
      Y = P.map(p => p[1]),
      L = [];
    for (let i = 0; i < 9000 && L.length < o.n; i++) {
      const x = rr(Math.min(...X), Math.max(...X)),
        y = rr(Math.min(...Y), Math.max(...Y));
      if (inn(x, y) && o.M.in(x, y) > 0.9 && L.every(q => Math.hypot((q[0] - x) / o.br, (q[1] - y) / o.stap) > 1)) L.push([x, y]);
    }
    for (const [x, y] of L.sort((a, b) => a[1] - b[1])) {
      const [a, b] = o.richting(x, y),
        h = Math.atan2(b, a),
        l = o.lang * rr(0.85, 1.15);
      for (let j = 0; j < 7; j++) pluk(c, x + rr(-1, 1) * o.dik, y + rr(-2, 2), h, l * rr(0.8, 1.05), hex(o.kl), o.a || 0.72, o.dik * 0.42, 3, 0.08);
      for (let j = 0; j < (o.zij ?? 3); j++) {
        const t = (j + 0.6) / ((o.zij ?? 3) + 0.4),
          px = x + a * l * t,
          py = y + b * l * t;
        for (const z of [-1, 1]) {
          const zl = (o.zl || 11) * rr(0.6, 1.2) * (1 - t * 0.3);
          for (let q = 0; q < 4; q++) pluk(c, px, py + rr(-0.8, 0.8), h + z * rr(1.25, 1.75), zl, hex(o.kl), (o.a || 0.72) * 0.5, 0.45, 2, 0.12);
        }
      }
    }
  };
  const BUIK = [
    [186, 262],
    [240, 278],
    [310, 284],
    [366, 262],
    [384, 330],
    [420, 420],
    [470, 500],
    [440, 552],
    [350, 558],
    [280, 534],
    [234, 484],
    [206, 420],
    [192, 340]
  ];
  // rijen vlekken op rug en vleugel
  const spikkels = (c, L, kl, o = {}) => {
    for (const [x, y, r] of L) {
      if (o.donker)
        for (let i = 0; i < 5; i++) pluk(c, x + rr(-1, 1), y + r * 0.9, 0.95 + rr(-0.5, 0.5), r * 1.5, hex(o.donker), 0.7, r * 0.2, 3, 0.4);
      for (let i = 0; i < 9; i++)
        pluk(
          c,
          x + rr(-0.35, 0.35) * r,
          y + rr(-0.4, 0.4) * r,
          0.95 + rr(-0.35, 0.35),
          r * rr(1, 1.7),
          tint(kl, 0.95, 1.02),
          0.75,
          r * 0.16,
          4,
          0.34
        );
    }
  };
  const uveld = o => [
    [220, 90, o.kruin, 1.2],
    [290, 66, o.kruin, 1.2],
    [360, 110, o.kruin, 1.2],
    [390, 180, o.nek || o.kruin, 1.2],
    [190, 180, o.kruin, 1],
    [210, 270, o.borst, 1.3],
    [300, 290, o.borst, 1.3],
    [220, 360, o.borst, 1.2],
    [300, 380, o.buik, 1.3],
    [250, 470, o.buik, 1.3],
    [340, 500, o.buik, 1.4],
    [430, 540, o.buik, 1.3],
    [430, 270, o.rug, 1.4],
    [470, 360, o.rug, 1.4],
    [505, 450, o.rug, 1.3]
  ];
  const schors =
    (a, b, n = 16, p = 0) =>
    t =>
      Math.sin(t * n + p) > 0.25 ? hex(b) : Math.sin(t * n * 2.7 + p) > 0.7 ? mix(hex(a), hex(b), 0.5) : null;
  // de zitplaats iets hoger, zodat de uil diep in zijn veren op zijn tenen zit
  const hoger = (c, f) => {
    c.save();
    c.translate(0, -36);
    f(c);
    c.restore();
  };
  const balk = c => {
    // oude eiken balk van een schuur
    zaad = 31;
    const g = c.createLinearGradient(0, 636, 0, 752);
    [
      [0, '#a58f74'],
      [0.12, '#8d7558'],
      [0.7, '#6b563f'],
      [1, '#463627']
    ].forEach(([p, q]) => g.addColorStop(p, q));
    c.save();
    c.shadowColor = 'rgba(20,14,8,.5)';
    c.shadowBlur = 12 * K;
    c.shadowOffsetY = 6 * K;
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-20, 640);
    c.lineTo(820, 632);
    c.lineTo(820, 768);
    c.lineTo(-20, 772);
    c.closePath();
    c.fill();
    c.restore();
    c.save();
    c.beginPath();
    c.rect(-20, 634, 840, 150);
    c.clip();
    for (let i = 0; i < 900; i++) {
      const x = rr(-60, 800),
        y = rr(640, 752),
        l = rr(40, 220);
      c.strokeStyle = css(R() < 0.62 ? [48, 34, 22] : [214, 192, 158], rr(0.06, 0.3));
      c.lineWidth = rr(0.5, 2);
      c.beginPath();
      c.moveTo(x, y);
      c.bezierCurveTo(x + l * 0.3, y + rr(-3, 3), x + l * 0.6, y + rr(-3, 3), x + l, y - l * 0.008);
      c.stroke();
    }
    for (const [x, y, l] of [
      [90, 690, 210],
      [430, 712, 260],
      [610, 670, 170]
    ]) {
      c.fillStyle = 'rgba(30,20,12,.72)';
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + l * 0.5, y - 5, x + l, y - 2);
      c.quadraticCurveTo(x + l * 0.5, y + 4, x, y);
      c.fill();
    }
    c.restore();
  };
  const rots = c => {
    zaad = 37;
    const P = [
      [-140, 720],
      [60, 672],
      [150, 660],
      [250, 646],
      [380, 642],
      [500, 650],
      [610, 640],
      [700, 662],
      [940, 664]
    ];
    c.save();
    c.beginPath();
    c.moveTo(-140, 860);
    P.forEach(p => c.lineTo(...p));
    c.lineTo(940, 860);
    c.closePath();
    const g = c.createLinearGradient(0, 640, 0, 770);
    g.addColorStop(0, '#d2c19a');
    g.addColorStop(0.3, '#ab976f');
    g.addColorStop(1, '#6d5f48');
    c.fillStyle = g;
    c.shadowColor = 'rgba(20,14,8,.5)';
    c.shadowBlur = 10 * K;
    c.fill();
    c.shadowColor = 'transparent';
    c.clip();
    for (let i = 0; i < 2300; i++) {
      c.fillStyle = css(hex(['#efe0ba', '#7c6b4e', '#c0aa7e', '#5f523e', '#98a070'][(R() * 5) | 0]), rr(0.08, 0.34));
      c.beginPath();
      c.ellipse(rr(-130, 930), rr(640, 850), rr(1, 9), rr(0.7, 3.4), rr(-0.2, 0.2), 0, 7);
      c.fill();
    }
    for (let i = 0; i < 34; i++) {
      let x = rr(-100, 880),
        y = rr(662, 800);
      c.strokeStyle = `rgba(52,40,26,${rr(0.3, 0.7)})`;
      c.lineWidth = rr(1, 3);
      c.beginPath();
      c.moveTo(x, y);
      for (let j = 0; j < 5; j++) c.lineTo((x += rr(8, 30)), (y += rr(-9, 12)));
      c.stroke();
    }
    c.restore();
  };
  // dennentak met bosjes naalden
  const naalden = (c, L) => {
    for (const [x, y, h, n = 46, l = 62] of L)
      for (let i = 0; i < n; i++) {
        const t = R(),
          a = h + rr(-0.95, 0.95),
          px = x + Math.cos(h) * t * 34,
          py = y + Math.sin(h) * t * 34;
        pluk(c, px, py, a, l * rr(0.7, 1.1), hex(['#5f7a4a', '#76905a', '#4c6640', '#8ea468'][(R() * 4) | 0]), 0.85, 1, 2, 0.05);
      }
  };
  const pluim = (c, L, o) => {
    // oorpluimen: een waaier van lange veren
    for (const [x, y, a, l] of L)
      for (let i = 0; i < 6; i++) {
        const h = a + (i - 2.5) * 0.045,
          q = l * (1 - Math.abs(i - 2.2) * 0.11);
        pen(
          c,
          [x + (i - 2.5) * 5 * (o.s || 1), y + 16 + Math.abs(i - 2.5) * 2],
          [x + (i - 2.5) * 3 + Math.cos(h) * q, y + Math.sin(h) * q],
          (i - 2.5) * 1.6,
          7.6 * (o.s || 1),
          {
            links: hex(o.kl),
            rechts: hex(o.kl).map(v => v * 0.8),
            rand: hex(o.rand),
            randr: hex(o.rand),
            randdik: 0.32,
            punt: 0.36,
            spits: 1.4,
            schaduw: 0.4
          }
        );
        for (let j = 0; j < 26; j++)
          pluk(
            c,
            x + rr(-19, 19) * (o.s || 1),
            y + rr(8, 30),
            a + rr(-0.3, 0.3),
            rr(14, 26),
            tint(R() < 0.6 ? o.voet : o.kl, 0.85, 1.05),
            0.7,
            0.6,
            4,
            0.2
          );
      }
  };
  Object.assign(SOORT, {
    kerkuil: {
      ...UIL,
      zit: c => hoger(c, balk),
      voet: poten([276, 536, 280, 600], [368, 546, 366, 598], { kl: '#efe2c8', teen: '#c9a58c', w: 25 }),
      kleed: {}
    },
    bosuil: {
      ...UIL,
      romp: UIL.romp.map(([x, y]) => [300 + (x - 300) * 1.06, y]),
      zit: c0 =>
        hoger(c0, c => {
          tak(
            c,
            [
              [-20, 690],
              [170, 652],
              [380, 646],
              [600, 654],
              [820, 620]
            ],
            66,
            48,
            hex('#6f5f4c'),
            { mos: ['#8b9a5a', '#a4b070', '#74864a'], grens: 0, pluizig: 1, knoop: [0.24, 0.7] }
          );
          klimop(c, [
            [90, 690, 1.05, 0.3, '#5f7a42'],
            [138, 712, 0.86, -0.4, '#6f8a4a'],
            [44, 716, 0.9, 0.8, '#54703c'],
            [690, 676, 1.1, -0.3, '#5f7a42'],
            [742, 652, 0.9, 0.5, '#748d4e'],
            [648, 700, 0.84, 0.2, '#54703c']
          ]);
        }),
      voet: poten([280, 540, 284, 604], [372, 546, 372, 604], { kl: '#d9c7a4', teen: '#c2ab88', w: 29 }),
      kleed: {}
    },
    steenuil: {
      ...UIL,
      groot: [0.9, 330, 660],
      romp: [
        [176, 178],
        [180, 122],
        [216, 84],
        [282, 70],
        [348, 80],
        [390, 118],
        [402, 174],
        [406, 220],
        [430, 272],
        [464, 336],
        [488, 400],
        [498, 456],
        [488, 506],
        [452, 540],
        [398, 558],
        [336, 556],
        [280, 534],
        [238, 490],
        [210, 430],
        [198, 362],
        [192, 300],
        [188, 254],
        [178, 216]
      ],
      staart: { van: [462, 500], naar: [540, 676], dik: 1.1 },
      vleugel: [
        [384, 254],
        [546, 630]
      ],
      wdik: 1.16,
      zit: c0 => hoger(c0, c => paal(c, 330, 654, 236, { kl: '#8f7f6a' })),
      voet: poten([284, 532, 286, 616], [366, 536, 366, 612], { kl: '#efe4cc', teen: '#d8c39a', w: 21 }),
      kleed: {}
    },
    ransuil: {
      ...UIL,
      groot: [0.9, 330, 700],
      romp: UIL.romp.map(([x, y]) => [300 + (x - 300) * (y > 230 ? 0.93 : 0.96), y]),
      zit: c0 =>
        hoger(c0, c => {
          naalden(c, [
            [60, 640, -2.4],
            [130, 640, -1.9],
            [700, 600, -1.2],
            [770, 590, -0.8]
          ]);
          tak(
            c,
            [
              [-60, 676],
              [160, 660],
              [380, 652],
              [600, 640],
              [860, 590]
            ],
            48,
            30,
            hex('#7e6450'),
            { knoop: [0.2, 0.44, 0.76] }
          );
          naalden(c, [
            [30, 690, 2.2],
            [104, 690, 1.7],
            [168, 676, 2],
            [660, 660, 1.2],
            [738, 640, 0.9],
            [812, 610, 0.5]
          ]);
        }),
      voet: poten([286, 532, 290, 604], [366, 538, 366, 602], { kl: '#dfc08c', teen: '#cfae80', w: 23 }),
      kleed: {}
    },
    oehoe: {
      ...UIL,
      groot: [0.9, 330, 700],
      romp: UIL.romp.map(([x, y]) => [300 + (x - 300) * (y > 230 ? 1.14 : 1.08), y]),
      zit: c => hoger(c, rots),
      voet: poten([272, 532, 274, 608], [384, 540, 384, 606], { kl: '#d3ac74', teen: '#c49d6c', w: 37 }),
      kleed: {}
    }
  });
  const KUIK = {
    // donzig jong, breder en zonder slagpennen
    romp: [
      [186, 222],
      [190, 164],
      [224, 122],
      [286, 104],
      [350, 118],
      [390, 160],
      [400, 218],
      [420, 270],
      [456, 336],
      [478, 410],
      [482, 480],
      [462, 540],
      [416, 574],
      [340, 584],
      [264, 576],
      [208, 546],
      [180, 484],
      [174, 410],
      [184, 340],
      [194, 284]
    ],
    oog: [326, 218, 18],
    boven: [
      [262, 246],
      [270, 236],
      [280, 240],
      [276, 256]
    ],
    beneden: [
      [264, 250],
      [272, 248],
      [276, 256]
    ],
    mond: [
      [263, 248],
      [276, 250]
    ],
    basis: [276, 240, 254],
    staartf: () => {},
    richt: UILR.map(([x, y, r]) => [x, y + 46, r])
  };
  const donzig = o => ({
    vorm: KUIK,
    dons: o.dons || 1.7,
    veld: uveld({ kruin: o.kl, borst: o.kl, buik: o.kl2 || o.kl, rug: o.rug || o.kl }).map(([x, y, k, r]) => [x, y + 46, k, r]),
    na: (c, e) => {
      if (o.band)
        for (let y = 296, j = 0; y < 580; y += 17, j++)
          for (let i = 0; i < 150; i++) {
            const x = rr(178, 480),
              py = y + Math.sin(x * 0.045 + ((j * 31) % 7)) * 6 + rr(-4, 4);
            if (e.M.in(x, py) > 0.8 && Math.sin(x * 0.06 + ((j * 7919) % 13)) > -0.55)
              pluk(c, x, py, 1.4 + rr(-0.4, 0.4), rr(9, 18), hex(o.band), o.ba || 0.34, 0.6, 4, 0.3);
          }
    },
    snavel: ['#c9b48a', '#a08d68'],
    borstel: o.kl,
    schild: c => {
      if (o.pluim)
        for (const [x, z] of [
          [214, -1],
          [356, 1]
        ])
          for (let i = 0; i < 170; i++) {
            const v = rr(-1, 1);
            pluk(
              c,
              x + v * 15,
              140 + rr(-8, 8),
              -1.57 + z * 0.3 - v * 0.42 + rr(-0.12, 0.12),
              rr(18, 30) + 20 * (1 - Math.abs(v)),
              tint(o.pluim, 0.85, 1.1),
              0.6,
              0.6,
              4,
              0.2
            );
          }
      gezicht(c, { m: [285, 220], ...o.g });
    }
  });
  /* ---------- kerkuil ---------- */
  const kerk = o => ({
    dons: 0.9,
    veld: uveld(o),
    na: (c, e) => {
      const L = [],
        inn = stuk(BUIK);
      for (let i = 0; i < 6000 && L.length < o.stippen; i++) {
        const x = rr(190, 470),
          y = rr(276, 550);
        if (inn(x, y) && e.M.in(x, y) > 0.9 && L.every(q => Math.hypot(q[0] - x, q[1] - y) > 21)) L.push([x, y]);
      }
      for (const [x, y] of L) for (let j = 0; j < 4; j++) pluk(c, x, y + rr(-1, 1), 1.3 + rr(-0.4, 0.4), rr(4, 7), hex('#5b4534'), 0.75, 1.1, 3, 0.3);
    },
    over: c => {
      dekveren(
        c,
        { s: [392, 240], t: [568, 640] },
        {
          lang: 50,
          br: 14,
          rijen: 6,
          u: [-0.05, 0.44],
          v: [-40, 42],
          kl: () => [
            R() < 0.34 ? '#9c9a94' : o.rug,
            '#e9c98c',
            0.12,
            t => (Math.sin(t * 40 + R() * 3) > 0.5 ? mix(hex(o.rug), hex('#8f8d88'), 0.5) : null)
          ]
        }
      );
      const L = [];
      for (let i = 0; i < 40; i++) {
        const u = rr(0.02, 0.62),
          v = rr(-30, 36);
        L.push([392 + 176 * u + v * 0.9, 240 + 400 * u - v * 0.4, 2.8]);
      }
      spikkels(c, L, '#fbf6ea', { donker: '#3b3029' });
      for (let i = 0; i < 260; i++) {
        const a = rr(-2.9, 0.4),
          x = 288 + Math.cos(a) * rr(96, 112),
          y = 158 + Math.sin(a) * rr(94, 106);
        pluk(c, x, y, a + 0.3, rr(4, 8), hex(R() < 0.5 ? '#a19c94' : '#6b5a4a'), 0.5, 0.7, 3, 0.3);
      }
    },
    snavel: ['#efdcc4', '#c9ab8c'],
    borstel: '#f6efe2',
    schild: c =>
      gezicht(c, {
        m: [286, 166],
        f: 1.04,
        vorm: HART,
        kl: '#f8f3e8',
        om: '#c9a27c',
        omr: 17,
        omz: 16,
        rand: '#b9854c',
        rand2: '#8b6238',
        rk: 0.7,
        neus: '#f3e6d2',
        snavel: '#eccdb2',
        snor: '#f8f3ea',
        ex: 41,
        ey: -4,
        or: 14.5,
        iris: '#24160f',
        lid: '#3a261b',
        by: 32,
        bl2: 30,
        bw: 9
      }),
    wingschaduw: 0.4,
    w: gewoon(o.rug, '#c89a5a', '#ecd2a0', {
      arm: { links: '#d9ae6c', rechts: '#c39553', rand: '#f0dcb4', randdik: 0.2, kleurT: t => (Math.sin(t * 26) > 0.72 ? hex('#8d7a64') : null) },
      hand: { links: '#d3a563', rechts: '#b98a4b', rand: '#efdab0', randdik: 0.18, kleurT: t => (Math.sin(t * 26) > 0.66 ? hex('#7d6a56') : null) }
    }),
    staart: { kl: '#e0b878', buiten: '#f0e0c2', rand: '#f6ead2', kleurT: t => (Math.sin(t * 34) > 0.75 ? hex('#8d7a64') : null) }
  });
  Object.assign(SOORT.kerkuil.kleed, {
    m: kerk({ kruin: '#d3a665', nek: '#cfa161', borst: '#f8f3e9', buik: '#f6f1e6', rug: '#d8a862', stippen: 34 }),
    v: kerk({ kruin: '#c8975a', nek: '#c39154', borst: '#ecd0a0', buik: '#f1dfc0', rug: '#c9954f', stippen: 88 }),
    j: donzig({
      kl: '#f4eee2',
      kl2: '#efe8da',
      rug: '#eee5d4',
      dons: 1.9,
      g: {
        f: 0.9,
        vorm: HART,
        kl: '#f6efe3',
        om: '#c8a88a',
        omr: 15,
        omz: 16,
        rand: '#d9c3a0',
        rand2: '#c4a67c',
        rk: 0.6,
        neus: '#f0e2ce',
        snavel: '#e6c6ac',
        snor: '#f6f0e6',
        ex: 40,
        ey: -2,
        or: 14,
        iris: '#24160f',
        lid: '#4a3528',
        by: 30,
        bl2: 34,
        bw: 10
      }
    })
  });
  /* ---------- bosuil ---------- */
  const bos = o => ({
    dons: 1.24,
    veld: uveld(o),
    na: (c, e) => {
      visgraat(c, BUIK, { n: 84, br: 21, stap: 40, lang: 50, dik: 1.9, zij: 5, zl: 12, kl: o.streep, a: 0.6, richting: e.richting, M: e.M });
      strepen(c, e, { vak: [196, 54, 396, 130], n: 150, kl: o.streep, lang: 18, a: 0.5, dik: 3 });
    },
    over: c => {
      dekveren(
        c,
        { s: [392, 240], t: [568, 640] },
        { lang: 52, br: 14.6, rijen: 6, u: [-0.05, 0.44], v: [-42, 44], kl: () => [o.rug, o.zoom, 0.16, schors(o.rug, o.streep, 15, R() * 2)] }
      );
      spikkels(
        c,
        [
          [372, 270, 9],
          [384, 306, 10],
          [398, 342, 10],
          [414, 378, 10],
          [430, 412, 9.4],
          [446, 446, 9]
        ],
        '#f4ecd9',
        { donker: o.streep }
      );
    },
    snavel: ['#d8cc9c', '#a99c6c'],
    borstel: o.g.kl,
    schild: c =>
      gezicht(c, {
        m: [288, 168],
        f: 1.02,
        vorm: SCHIJF,
        omr: 18,
        omz: 26,
        ringen: 0.62,
        brauw: o.brauw,
        bb: 5,
        bl: 36,
        bn: 260,
        snavel: '#d3c48c',
        ex: 45,
        ey: -4,
        or: 20,
        iris: '#21140e',
        lid: '#4a3226',
        by: 26,
        bl2: 32,
        bw: 10.5,
        dicht: 0.12,
        ...o.g
      }),
    wingschaduw: 0.48,
    w: gewoon(o.rug, o.slag, o.zoom, {
      midden: { links: o.rug, rechts: o.rug, rand: o.zoom, randdik: 0.16, kleurT: schors(o.rug, o.streep, 14) },
      groot: {
        links: o.rug,
        rechts: o.rug,
        rand: o.zoom,
        randdik: 0.16,
        kleurT: t => (t > 0.76 && t < 0.92 ? hex('#efe5cf') : Math.sin(t * 15) > 0.3 ? hex(o.streep) : null)
      },
      tert: { links: o.rug, rechts: o.rug, rand: o.zoom, randr: o.zoom, randdik: 0.16, kleurT: schors(o.rug, o.streep, 20, 1) },
      arm: { links: o.zoom, rechts: o.rug, rand: o.zoom, randdik: 0.14, kleurT: t => (Math.sin(t * 28) > 0 ? hex(o.streep) : null) },
      hand: { links: o.zoom, rechts: o.rug, rand: o.zoom, randdik: 0.14, kleurT: t => (Math.sin(t * 26) > -0.1 ? hex(o.streep) : null) }
    }),
    staart: { kl: o.rug, buiten: o.zoom, rand: o.zoom, kleurT: t => (Math.sin(t * 40) > 0.3 ? hex(o.streep) : null) }
  });
  Object.assign(SOORT.bosuil.kleed, {
    m: bos({
      kruin: '#7a5334',
      nek: '#855c3a',
      borst: '#d9bc90',
      buik: '#e6d3b0',
      rug: '#8a5f3c',
      zoom: '#c39a68',
      slag: '#4d3524',
      streep: '#3f2a1c',
      brauw: '#efe2c6',
      g: { kl: '#c8a273', om: '#a87f55', rand: '#4a3020', rand2: '#dcc49a', ringkl: '#8f6640', snor: '#efe0c2' }
    }),
    w: bos({
      kruin: '#6d675f',
      nek: '#78726a',
      borst: '#cfc9bd',
      buik: '#dedacf',
      rug: '#7b746a',
      zoom: '#b3aca0',
      slag: '#45403a',
      streep: '#38332e',
      brauw: '#f1eee5',
      g: { kl: '#b9b3a7', om: '#968f84', rand: '#403a34', rand2: '#d6d1c6', ringkl: '#827b70', snor: '#ebe7dd' }
    }),
    j: donzig({
      kl: '#cbbfa8',
      kl2: '#d3c8b2',
      rug: '#b5a78e',
      band: '#7d6c55',
      ba: 0.4,
      g: {
        f: 0.86,
        vorm: SCHIJF,
        kl: '#b7a88f',
        om: '#8f7e66',
        omr: 16,
        omz: 24,
        ringen: 0.6,
        ringkl: '#8a7960',
        rand: '#6b5a46',
        rand2: '#d6cbb6',
        brauw: '#e2d8c4',
        bb: 5,
        bn: 130,
        snavel: '#d3c48c',
        snor: '#e0d5c0',
        ex: 45,
        ey: -4,
        or: 20,
        iris: '#21140e',
        lid: '#6b4a3a',
        by: 26,
        bl2: 34,
        bw: 11,
        dicht: 0.16
      }
    })
  });
  /* ---------- steenuil ---------- */
  const steen = o => ({
    dons: 1,
    veld: uveld(o),
    na: (c, e) => {
      vlekken(c, BUIK, { n: o.n, br: 25, stap: 36, lang: 34, dik: 6.4, kl: o.streep, a: 0.6, ...e });
      if (o.kruinstip)
        for (let i = 0; i < 90; i++) {
          const x = rr(196, 392),
            y = rr(76, 134);
          if (e.M.in(x, y) > 0.8) for (let j = 0; j < 3; j++) pluk(c, x, y, rr(-2.4, -0.8), rr(5, 9), hex('#f0e6d2'), 0.7, 0.8, 3, 0.2);
        }
    },
    over: c => {
      dekveren(c, { s: [392, 250], t: [552, 612] }, { lang: 48, br: 14, rijen: 6, u: [-0.05, 0.44], v: [-40, 40], kl: () => [o.rug, o.zoom, 0.12] });
      const L = [];
      for (let i = 0; i < 46; i++) {
        const u = (Math.floor(i / 6) + (i % 2) * 0.5) * 0.074,
          v = -36 + (i % 6) * 15;
        L.push([396 + 160 * u + v * 0.9 + rr(-4, 4), 262 + 362 * u - v * 0.38 + rr(-4, 4), o.sp || 5.6]);
      }
      spikkels(
        c,
        L.filter(([x, y]) => x < 398 + (y - 262) * 0.62),
        o.stip || '#f3ead6'
      );
    },
    snavel: ['#d9d49a', '#aaa468'],
    borstel: o.g.kl,
    schild: c =>
      gezicht(c, {
        m: [288, 176],
        f: 1,
        vorm: PLAT,
        omr: 20,
        omz: 20,
        brauw: '#f6f0e2',
        bn: 320,
        bb: 6,
        bl: 92,
        snavel: '#d2cc84',
        ex: 46,
        ey: 2,
        or: 20,
        iris: '#f2d338',
        lid: '#33261d',
        by: 24,
        bl2: 30,
        bw: 11,
        snor: '#f3ecdc',
        ...o.g
      }),
    wingschaduw: 0.46,
    w: gewoon(o.rug, o.slag, o.zoom, {
      groot: { links: o.rug, rechts: o.rug, rand: o.zoom, randdik: 0.12, kleurT: t => (t > 0.7 && t < 0.9 ? hex('#efe4cd') : null) },
      midden: { links: o.rug, rechts: o.rug, rand: o.zoom, randdik: 0.12, kleurT: t => (t > 0.6 && t < 0.84 ? hex('#efe4cd') : null) },
      arm: { links: o.slag, rechts: o.slag, rand: o.zoom, randdik: 0.12, kleurT: t => (Math.sin(t * 26) > 0.62 ? hex('#dfcfb0') : null) },
      hand: {
        links: o.slag,
        rechts: mixh(o.slag, '#181310', 0.3),
        rand: o.zoom,
        randdik: 0.12,
        kleurT: t => (Math.sin(t * 26) > 0.62 ? hex('#d8c6a4') : null)
      }
    }),
    staart: { kl: o.rug, buiten: o.rug, rand: o.zoom, kleurT: t => (Math.sin(t * 34) > 0.6 ? hex('#dccba8') : null) }
  });
  const vlekken = (c, P, o) => {
    const inn = stuk(P),
      L = [];
    for (let i = 0; i < 9000 && L.length < o.n; i++) {
      const x = rr(190, 470),
        y = rr(284, 548);
      if (inn(x, y) && o.M.in(x, y) > 0.9 && L.every(q => Math.hypot((q[0] - x) / o.br, (q[1] - y) / o.stap) > 1)) L.push([x, y]);
    }
    for (const [x, y] of L) {
      const [a, b] = o.richting(x, y);
      for (let j = 0; j < 16; j++)
        pluk(c, x + rr(-1, 1) * o.dik, y + rr(-6, 6), Math.atan2(b, a) + rr(-0.1, 0.1), o.lang * rr(0.6, 1), tint(o.kl, 0.9, 1.1), o.a, 1.1, 3, 0.12);
    }
  };
  Object.assign(SOORT.steenuil.kleed, {
    m: steen({
      kruin: '#735a44',
      nek: '#7a614a',
      borst: '#efe5d1',
      buik: '#f2eadb',
      rug: '#745a43',
      zoom: '#957a5e',
      slag: '#4f3d2f',
      streep: '#7a5d44',
      n: 44,
      kruinstip: 1,
      g: { kl: '#d8c8ac', om: '#a58c70', rand: '#6b523d', rand2: '#e8dcc4' }
    }),
    j: steen({
      kruin: '#8f7c69',
      nek: '#8f7c69',
      borst: '#e9dfcc',
      buik: '#efe7d8',
      rug: '#8a7460',
      zoom: '#a38f7a',
      slag: '#665445',
      streep: '#a08b74',
      n: 34,
      sp: 4,
      stip: '#e4d8c2',
      g: { kl: '#dccfb8', om: '#b3a088', rand: '#8a745e', rand2: '#e6dcc8', iris: '#e6d06a', bn: 220 }
    })
  });
  /* ---------- ransuil en oehoe ---------- */
  const oor = o => ({
    dons: o.dons || 1.1,
    veld: uveld(o),
    na: (c, e) => {
      visgraat(c, BUIK, {
        n: o.n,
        br: o.br,
        stap: o.stap,
        lang: o.lang,
        dik: o.dik,
        zij: o.zij,
        zl: 11,
        kl: o.streep,
        a: 0.7,
        richting: e.richting,
        M: e.M
      });
      if (o.fijn)
        for (let y = 380; y < 556; y += 9)
          for (let i = 0; i < 60; i++) {
            const x = rr(200, 470),
              py = y + Math.sin(x * 0.05) * 4;
            if (e.M.in(x, py) > 0.9) pluk(c, x, py, rr(-0.3, 0.3), rr(7, 13), hex(o.fijn), 0.36, 0.5, 2, 0.1);
          }
      if (o.keel)
        for (let i = 0; i < 260; i++) {
          const a = rr(0.35, 2.75);
          pluk(
            c,
            286 + Math.cos(a) * rr(88, 112),
            196 + Math.sin(a) * rr(84, 106),
            1.5 + rr(-0.3, 0.3),
            rr(14, 24),
            tint('#f6eedd', 0.95, 1.01),
            0.7,
            0.6,
            4,
            0.2
          );
        }
      strepen(c, e, { vak: [200, 54, 396, 126], n: 130, kl: o.streep, lang: 15, a: 0.55, dik: 3 });
    },
    over: c => {
      dekveren(
        c,
        { s: [392, 240], t: [568, 640] },
        { lang: 52, br: 14.6, rijen: 6, u: [-0.05, 0.44], v: [-42, 44], kl: () => [o.rug, o.zoom, 0.2, schors(o.rug, o.streep, 13, R() * 2.4)] }
      );
      if (o.schouder)
        spikkels(
          c,
          [
            [376, 276, 7.6],
            [388, 312, 8],
            [402, 348, 8],
            [418, 384, 8],
            [434, 418, 7.4]
          ],
          '#f3e8cf',
          { donker: o.streep }
        );
    },
    snavel: ['#4a4644', '#2a2726'],
    borstel: o.g.kl,
    schild: c => {
      pluim(c, o.pluim, { kl: o.streep, rand: o.oorrand, s: o.os, voet: o.kruin });
      gezicht(c, {
        m: [286, 170],
        f: 1.02,
        vorm: SCHIJF,
        omr: 20,
        omz: 26,
        snavel: '#3a3634',
        ex: 45,
        ey: -4,
        or: 19.5,
        lid: '#1c1411',
        by: 24,
        bl2: 32,
        bw: 10.5,
        ...o.g
      });
    },
    wingschaduw: 0.48,
    w: gewoon(o.rug, o.slag, o.zoom, {
      midden: { links: o.rug, rechts: o.rug, rand: o.zoom, randdik: 0.18, kleurT: schors(o.rug, o.streep, 13) },
      groot: { links: o.rug, rechts: o.rug, rand: o.zoom, randdik: 0.18, kleurT: schors(o.rug, o.streep, 14, 1) },
      tert: { links: o.rug, rechts: o.rug, rand: o.zoom, randr: o.zoom, randdik: 0.18, kleurT: schors(o.rug, o.streep, 20, 1) },
      arm: { links: o.zoom, rechts: o.rug, rand: o.zoom, randdik: 0.16, kleurT: t => (Math.sin(t * 28) > 0.1 ? hex(o.streep) : null) },
      hand: { links: o.zoom, rechts: o.rug, rand: o.zoom, randdik: 0.16, kleurT: t => (Math.sin(t * 25) > 0 ? hex(o.streep) : null) }
    }),
    staart: { kl: o.zoom, buiten: o.zoom, rand: o.zoom, kleurT: t => (Math.sin(t * 44) > 0.4 ? hex(o.streep) : null) }
  });
  Object.assign(HULP6, { oor13: oor });
  Object.assign(SOORT.ransuil.kleed, {
    m: oor({
      kruin: '#9a7a54',
      nek: '#a37f55',
      borst: '#dcb277',
      buik: '#e8cb9a',
      rug: '#97754f',
      zoom: '#cfa56c',
      slag: '#4a3827',
      streep: '#35261b',
      n: 76,
      br: 22,
      stap: 42,
      lang: 54,
      dik: 2.4,
      zij: 5,
      schouder: 1,
      oorrand: '#d9ad6e',
      os: 0.92,
      pluim: [
        [232, 80, -1.76, 116],
        [334, 78, -1.38, 116]
      ],
      g: {
        kl: '#d9a561',
        om: '#6b4a30',
        omr: 14,
        omz: 22,
        rand: '#2f2119',
        rand2: '#efe2c6',
        rk: 0.72,
        brauw: '#f2e8d2',
        bn: 260,
        bb: 6,
        bl: 38,
        snor: '#f0e5ce',
        iris: '#ee8f1f'
      }
    }),
    j: donzig({
      kl: '#c9b999',
      kl2: '#d6c8aa',
      rug: '#a9977a',
      band: '#7a674e',
      ba: 0.42,
      pluim: '#8d7a60',
      g: {
        f: 0.86,
        vorm: SCHIJF,
        kl: '#5b4535',
        om: '#33251d',
        omr: 18,
        omz: 34,
        rand: '#3a2b22',
        rand2: '#8d775e',
        brauw: '#d8cbb0',
        bn: 150,
        bb: 5,
        bl: 50,
        snavel: '#3a3634',
        snor: '#cdbfa4',
        ex: 45,
        ey: -4,
        or: 19,
        iris: '#e8952c',
        lid: '#1c1411',
        by: 24,
        bl2: 32,
        bw: 10.5
      }
    })
  });
  Object.assign(SOORT.oehoe.kleed, {
    m: oor({
      dons: 1.3,
      kruin: '#8a6640',
      nek: '#94703f',
      borst: '#d09a55',
      buik: '#dcb67c',
      rug: '#8d673f',
      zoom: '#cb9a5c',
      slag: '#3d2d20',
      streep: '#241912',
      n: 54,
      br: 26,
      stap: 46,
      lang: 58,
      dik: 4.6,
      zij: 0,
      fijn: '#5f4227',
      keel: 1,
      oorrand: '#b98a50',
      os: 1.15,
      pluim: [
        [214, 84, -2.12, 122],
        [352, 82, -1.02, 122]
      ],
      g: {
        f: 1.06,
        kl: '#c39a66',
        om: '#8d6a44',
        omr: 22,
        omz: 28,
        rand: '#2a1d15',
        rand2: '#d9b880',
        rk: 0.7,
        brauw: '#e6d6b6',
        bn: 230,
        bb: 5,
        bl: 38,
        snor: '#efe4cc',
        iris: '#f0861a',
        or: 22,
        bl2: 36,
        bw: 12.5
      }
    }),
    j: donzig({
      kl: '#c9ad82',
      kl2: '#d3ba92',
      rug: '#b3946a',
      band: '#7d5f40',
      ba: 0.4,
      g: {
        f: 0.9,
        vorm: SCHIJF,
        kl: '#b99a70',
        om: '#7d6144',
        omr: 20,
        omz: 26,
        rand: '#5b4430',
        rand2: '#d8c09a',
        brauw: '#dccba8',
        bn: 150,
        bb: 5,
        bl: 52,
        snavel: '#3a3634',
        snor: '#e2d3b4',
        ex: 45,
        ey: -4,
        or: 21,
        iris: '#ee9a34',
        lid: '#1c1411',
        by: 24,
        bl2: 36,
        bw: 12
      }
    })
  });
}
