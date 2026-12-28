// Zevende groep, in de wei: grutto, kievit, tureluur, scholekster en wulp. Steltlopers op een weipaal of in het gras.
// Achtergrond: lage horizon met een boomrand, daarvoor bloeiend grasland, ver uit focus.
function wei(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.5;
  zaad = 31;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#e4ebdf'],
    [0.6, '#f1eed8'],
    [1, '#ece6c0']
  ]);
  const zon = c.createRadialGradient(B * 0.74, h * 0.45, 0, B * 0.74, h * 0.45, B * 0.6);
  zon.addColorStop(0, 'rgba(255,248,220,.95)');
  zon.addColorStop(1, 'rgba(255,248,220,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h);
  c.filter = `blur(${12 * s}px)`;
  for (let i = 0; i < 26; i++) {
    c.fillStyle = css(hex(['#a9b98c', '#b9c49a', '#9db085'][(R() * 3) | 0]), rr(0.25, 0.55));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, h - rr(0, 14) * s, rr(30, 90) * s, rr(8, 30) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#c9cf97'],
    [0.3, '#b4c280'],
    [1, '#8ea45c']
  ]);
  c.filter = `blur(${7 * s}px)`;
  c.fillStyle = 'rgba(206,222,214,.75)'; // een sloot in de verte
  c.fillRect(-20, h + 34 * s, B + 40, 9 * s);
  for (let i = 0; i < 150; i++) {
    const t = R() ** 1.4,
      y = h + 12 * s + t * (H2 - h);
    c.fillStyle = css(hex(['#dcdc9c', '#7f9a50', '#c5b66e', '#98ae62'][(R() * 4) | 0]), rr(0.1, 0.34));
    c.beginPath();
    c.ellipse(rr(-30, 830) * s, y, (20 + t * 90) * rr(0.5, 1.2) * s, (3 + t * 16) * s, 0, 0, 7);
    c.fill();
  }
  // boterbloemen, pinksterbloemen en zuring als vlekjes
  for (let i = 0; i < 70; i++) {
    const t = R(),
      y = h + 24 * s + t * (H2 - h);
    c.fillStyle = css(hex(['#f0d14c', '#f4e9ee', '#c98a68', '#f3dc74'][(R() * 4) | 0]), rr(0.3, 0.75));
    c.beginPath();
    c.arc(rr(0, 800) * s, y, (2.5 + t * 8) * rr(0.6, 1.1) * s, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  vul(0, H2, [
    [0, 'rgba(255,250,236,.22)'],
    [0.6, 'rgba(255,250,236,.08)'],
    [1, 'rgba(60,84,36,.16)']
  ]);
  return k;
}
// grashalmen: L = [x0, x1, y (voet), aantal, hoogte]
const gras = (c, L, tint = ['#7d9a4c', '#93ab5a', '#6c8a42', '#a9b768', '#b7b06c']) => {
  for (const [x0, x1, y, n, hg] of L)
    for (let i = 0; i < n; i++) {
      const x = rr(x0, x1),
        l = hg * rr(0.45, 1.1),
        s = rr(-0.42, 0.42) * l,
        kl = hex(tint[(R() * tint.length) | 0]).map(v => v * rr(0.84, 1.1)),
        w = rr(1.6, 3.6),
        g = c.createLinearGradient(0, y, 0, y - l);
      g.addColorStop(0, css(kl.map(v => v * 0.66)));
      g.addColorStop(1, css(mix(kl, [250, 248, 206], 0.24)));
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(x - w, y + 8);
      c.quadraticCurveTo(x - w * 0.6 + s * 0.2, y - l * 0.6, x + s, y - l);
      c.quadraticCurveTo(x + w * 0.9 + s * 0.2, y - l * 0.55, x + w, y + 8);
      c.fill();
    }
};
const zuring = (c, x, y, h, s) => {
  const L = [
    [x, y],
    [x + s * 0.4, y - h * 0.5],
    [x + s, y - h]
  ];
  buis(c, L, 4.4, 2.6, hex('#9a7a4c'));
  for (let i = 0; i < 90; i++) {
    const t = rr(0.5, 1),
      px = x + s * t * t * 0.6 + s * 0.4 * t + rr(-1, 1) * (1.15 - t) * 22,
      py = y - h * t - rr(0, 6);
    c.fillStyle = css(hex(['#b9694a', '#c98260', '#a4563e', '#d29a74'][(R() * 4) | 0]), 0.92);
    c.beginPath();
    c.ellipse(px, py, rr(2, 4), rr(2, 3.6), rr(0, 3), 0, 7);
    c.fill();
  }
};
const boterbloem = (c, x, y, h, s, r = 12) => {
  buis(
    c,
    [
      [x, y],
      [x + s * 0.3, y - h * 0.5],
      [x + s, y - h]
    ],
    3.4,
    2.4,
    hex('#8aa050')
  );
  for (let i = 0; i < 5; i++) {
    const a = -1.57 + i * 1.257;
    c.save();
    c.translate(x + s, y - h);
    c.scale(1, 0.72);
    c.rotate(a);
    const g = c.createLinearGradient(0, 0, r, 0);
    g.addColorStop(0, '#d9a312');
    g.addColorStop(1, '#f7dc4e');
    c.fillStyle = g;
    c.shadowColor = 'rgba(90,60,0,.35)';
    c.shadowBlur = 2 * K;
    c.beginPath();
    c.ellipse(r * 0.62, 0, r * 0.62, r * 0.5, 0, 0, 7);
    c.fill();
    c.restore();
  }
  bes(c, x + s, y - h, r * 0.26, hex('#b98c1c'));
};
// verweerde weipaal: kop met scheuren, daaronder nerf en korstmos
function paal(c, x, y, w, o = {}) {
  const kl = hex(o.kl || '#a59b88'),
    l = x - w / 2,
    r = x + w / 2,
    g = c.createLinearGradient(l, 0, r, 0),
    om = () => {
      c.beginPath();
      c.moveTo(l, y + 8);
      c.lineTo(l - 3, 780);
      c.lineTo(r + 3, 780);
      c.lineTo(r, y + 6);
      c.closePath();
    };
  [
    [0, 0.6],
    [0.16, 0.95],
    [0.4, 1.12],
    [0.72, 0.84],
    [1, 0.48]
  ].forEach(([p, f]) => g.addColorStop(p, css(kl.map(v => v * f))));
  c.fillStyle = g;
  om();
  c.fill();
  c.save();
  om();
  c.clip();
  for (let i = 0; i < 900; i++) {
    const a = rr(l, r),
      b = rr(y, 770),
      n = rr(14, 90);
    c.strokeStyle = css(R() < 0.6 ? [62, 52, 40] : [246, 238, 218], rr(0.05, 0.26));
    c.lineWidth = rr(0.4, 1.7);
    c.beginPath();
    c.moveTo(a, b);
    c.quadraticCurveTo(a + rr(-2, 2), b + n * 0.5, a + rr(-3, 3), b + n);
    c.stroke();
  }
  for (let i = 0; i < 7; i++) {
    const a = l + w * (0.1 + i * 0.13) + rr(-5, 5),
      n = rr(60, 190);
    c.fillStyle = 'rgba(44,34,24,.62)';
    c.beginPath();
    c.moveTo(a - rr(1.4, 3), y);
    c.quadraticCurveTo(a + rr(-3, 3), y + n * 0.6, a + rr(-4, 4), y + n);
    c.quadraticCurveTo(a + 3, y + n * 0.5, a + rr(1.4, 3), y);
    c.fill();
  }
  for (let i = 0; i < 900; i++) {
    const a = rr(l, r),
      b = y + R() ** 1.8 * 200;
    if (Math.sin(a * 0.06 + 2) + Math.sin(b * 0.05 + a * 0.02) < 0.6) continue;
    c.fillStyle = css(hex(['#c9c58a', '#b9bf9a', '#d8c26a', '#a9b388'][(R() * 4) | 0]), 0.7);
    c.beginPath();
    c.arc(a, b, rr(0.8, 2.8), 0, 7);
    c.fill();
  }
  c.restore();
  // zaagvlak
  c.save();
  c.beginPath();
  c.ellipse(x, y + 6, w / 2 + 1, w * 0.105, 0, 0, 7);
  const t = c.createLinearGradient(l, y - 10, r, y + 20);
  t.addColorStop(0, css(mix(kl, [255, 250, 236], 0.5)));
  t.addColorStop(1, css(mix(kl, [255, 250, 236], 0.12)));
  c.fillStyle = t;
  c.shadowColor = 'rgba(40,28,16,.4)';
  c.shadowBlur = 4 * K;
  c.shadowOffsetY = 2 * K;
  c.fill();
  c.shadowColor = 'transparent';
  c.clip();
  for (let i = 1; i < 9; i++) {
    c.strokeStyle = `rgba(84,68,48,${rr(0.16, 0.4)})`;
    c.lineWidth = rr(0.7, 1.6);
    c.beginPath();
    c.ellipse(x + 8, y + 6, (w / 18) * i, w * 0.0125 * i, 0, 0, 7);
    c.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const a = rr(0, 6.28);
    c.strokeStyle = 'rgba(52,40,28,.55)';
    c.lineWidth = rr(0.8, 2);
    c.beginPath();
    c.moveTo(x + 8, y + 6);
    c.lineTo(x + Math.cos(a) * w * 0.5, y + 6 + Math.sin(a) * w * 0.1);
    c.stroke();
  }
  c.restore();
}
/** Lange poot: scheen uit de buikveren, gewricht, loopbeen en drie voortenen. P = [heup, gewricht, voet]. */
function stelt(c, [a, b, v], kl, w, o = {}) {
  const k = o.ver ? kl.map(q => q * 0.76) : kl,
    [x, y] = v,
    t = o.teen || 1;
  if (!o.gras) {
    buis(
      c,
      [
        [x + 2, y - 4],
        [x + 12 * t, y - 1],
        [x + 20 * t, y + 5]
      ],
      w * 0.7,
      w * 0.4,
      k
    );
    for (const [dx, dy] of [
      [-30, 13],
      [-46, 5],
      [-40, -4]
    ]) {
      buis(
        c,
        [
          [x + 1, y - 3],
          [x + dx * 0.5 * t, y - 5 + dy * 0.45],
          [x + dx * t, y + dy]
        ],
        w * 0.86,
        w * 0.58,
        k
      );
      buis(
        c,
        [
          [x + dx * t + 1, y + dy - 1],
          [x + dx * t - 4, y + dy],
          [x + dx * t - 8, y + dy + 3]
        ],
        w * 0.44,
        0.6,
        k.map(q => q * 0.34)
      );
    }
  }
  buis(c, [b, [(b[0] + x) / 2 - 1.5, (b[1] + y) / 2], [x, y - 1]], w, w * 0.94, k);
  buis(c, [a, [(a[0] + b[0]) / 2 + 2, (a[1] + b[1]) / 2], b], w * 1.5, w * 1.04, k);
  c.save();
  c.translate(...b);
  const g = c.createLinearGradient(-w * 0.7, 0, w * 0.7, 0);
  g.addColorStop(0, css(mix(k, [255, 250, 240], 0.22)));
  g.addColorStop(0.45, css(k));
  g.addColorStop(1, css(k.map(q => q * 0.62)));
  c.fillStyle = g;
  c.beginPath();
  c.ellipse(0, 0, w * 0.62, w * 0.86, 0, 0, 7);
  c.fill();
  c.restore();
}
// veerrichting van een staande steltloper: kop h, halsvoet n, schouder s, staartpunt t, buik b
const steltricht = (h, n, s, t, b) => [
  [h[0] - 26, h[1], [0.75, 0.3]],
  [h[0], h[1] - 34, [1, 0.05]],
  [h[0] + 34, h[1] - 10, [0.62, 0.78]],
  [h[0] + 6, h[1] + 34, [0.5, 0.86]],
  [(h[0] + n[0]) / 2, (h[1] + n[1]) / 2 + 12, [0.06, 1]],
  [n[0] - 26, n[1], [0.05, 1]],
  [n[0] + 34, n[1] - 8, [0.5, 0.86]],
  [s[0], s[1], [0.86, 0.5]],
  [(s[0] + t[0]) / 2, (s[1] + t[1]) / 2, [t[0] - s[0], t[1] - s[1]].map(v => v / Math.hypot(t[0] - s[0], t[1] - s[1]))],
  [t[0], t[1], [0.94, 0.34]],
  [n[0] + 4, n[1] + 90, [0.36, 0.93]],
  [b[0], b[1], [0.93, 0.36]],
  [b[0] - 90, b[1] - 36, [0.66, 0.75]],
  [(b[0] + t[0]) / 2, (b[1] + t[1]) / 2 + 10, [0.99, 0.02]]
];
// dwarsbandjes: korte zachte boogjes, dwars op de veerrichting. pijl maakt er een pijlpunt van
function bandjes(c, P, o) {
  const inn = stuk(P),
    X = P.map(p => p[0]),
    Y = P.map(p => p[1]),
    kl = hex(o.kl),
    L = [];
  for (let i = 0; L.length < o.n && i < o.n * 60; i++) {
    const x = rr(Math.min(...X), Math.max(...X)),
      y = rr(Math.min(...Y), Math.max(...Y));
    if (inn(x, y) && L.every(q => Math.hypot((q[0] - x) / o.br, (q[1] - y) / o.stap) > 0.8)) L.push([x, y]);
  }
  c.save();
  if (o.romp) {
    pad(c, lijn(o.romp, 1));
    c.clip();
  }
  for (const [x, y] of L) {
    const [dx, dy] = o.richting(x, y),
      b = o.br * rr(0.42, 0.66),
      a = (o.a || 0.85) * rr(0.7, 1),
      p = (o.pijl || 0) * rr(0.8, 1.2);
    c.save();
    c.translate(x, y);
    c.rotate(Math.atan2(dy, dx) + rr(-0.12, 0.12));
    for (let i = 0; i < 46; i++) {
      const f = rr(-1, 1),
        l = o.dik * rr(0.7, 1.25) * (1 - 0.7 * f * f),
        u = (o.bol ?? 5) * -f * f - p * Math.abs(f);
      c.strokeStyle = css(
        kl.map(q => q * rr(0.8, 1.2)),
        a * rr(0.5, 0.9)
      );
      c.lineWidth = rr(0.8, 1.7);
      c.beginPath();
      c.moveTo(u, f * b);
      c.lineTo(u + l, f * b * 1.02 + rr(-0.5, 0.5));
      c.stroke();
    }
    c.restore();
  }
  c.restore();
}
// losse lange veren van een kuif: L = [[punten, dikte], ...]
function kuifveren(c, L, kl) {
  for (const [P, w] of L) {
    const u = lijn(P, 0, 30),
      n = u.length - 1;
    for (let j = 0; j < 9; j++) {
      const f = j / 8 - 0.5;
      c.strokeStyle = css(
        hex(kl).map(v => v * rr(0.8, 1.5)),
        0.95
      );
      c.lineCap = 'round';
      for (let i = 0; i < n; i += 2) {
        const a = u[i],
          b = u[Math.min(n, i + 2)],
          q = i / n,
          d = w * Math.sin(Math.PI * Math.min(1, 0.25 + q * 0.75)) ** 0.7,
          h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
          nx = -(b[1] - a[1]) / h,
          ny = (b[0] - a[0]) / h;
        c.lineWidth = Math.max(0.5, (w / 7) * (1.1 - q));
        c.beginPath();
        c.moveTo(a[0] + nx * d * f, a[1] + ny * d * f);
        c.lineTo(b[0] + nx * d * f, b[1] + ny * d * f);
        c.stroke();
      }
    }
  }
}
// snavel langer of korter maken rond de basis; recht < 1 maakt een kromme snavel rechter
const snavelmaat = (V, [bx, by], f, recht = 1) =>
  Object.fromEntries(
    ['boven', 'beneden', 'mond'].map(k => [
      k,
      V[k].map(([x, y]) => {
        if (x > bx) return [x, y];
        const d = (bx - x) * f;
        return [bx - d, by + (y - by) * f * (recht === 1 ? 1 : 1 - (1 - recht) * klem((bx - x) / 200))];
      })
    ])
  );
// rug- en schouderveren: losse pennen met donker hart en lichte zoom, van achter naar voren
function dekveren(c, { s, t }, o) {
  const L = Math.hypot(t[0] - s[0], t[1] - s[1]),
    ux = (t[0] - s[0]) / L,
    uy = (t[1] - s[1]) / L,
    V = [];
  const [u0, u1] = o.u || [-0.02, 0.52],
    [v0, v1] = o.v || [-38, 34],
    n = o.rijen || 6;
  for (let i = 0; i < n; i++)
    for (let u = u0 + (i % 2) * 0.035; u < u1; u += 0.074) {
      const f = i / (n - 1), // 0 = bovenrand van de rug
        v = v0 + (v1 - v0) * f + rr(-2, 2);
      // onderaan en achteraan minder ver, zodat de vleugelpunt vrij blijft
      if (u > u1 - Math.abs(f - 0.35) * 0.2) continue;
      V.push([u + rr(-0.012, 0.012), v, f]);
    }
  V.sort((a, b) => b[0] - a[0]);
  for (const [u, v, f] of V) {
    const g = 0.74 + klem(u / 0.5) * 0.5,
      l = (o.lang || 50) * g * rr(0.92, 1.1),
      x = s[0] + ux * u * L - uy * v,
      y = s[1] + uy * u * L + ux * v,
      h = Math.atan2(uy, ux) + (0.3 - f) * 0.24 + rr(-0.05, 0.05),
      k = o.kl(u, f),
      m = rr(0.88, 1.1),
      don = hex(k[0]).map(q => q * m),
      ra = hex(k[1]).map(q => q * rr(0.94, 1.05));
    pen(c, [x, y], [x + Math.cos(h) * l, y + Math.sin(h) * l], rr(-2, 3), (o.br || 10.5) * g, {
      links: don,
      rechts: don.map(q => q * 0.86),
      rand: ra,
      randr: ra,
      randdik: k[2] || 0.24,
      punt: 0.42,
      spits: 1.5,
      begin: 0.2,
      schaduw: 0.3,
      kleurT: k[3]
    });
  }
}
// lengtestreepjes: donkere schachtstrepen op kop, hals en borst
function strepen7(c, P, o) {
  const inn = stuk(P),
    X = P.map(p => p[0]),
    Y = P.map(p => p[1]);
  for (let i = 0, t = 0; i < o.n && t < o.n * 12; t++) {
    const x = rr(Math.min(...X), Math.max(...X)),
      y = rr(Math.min(...Y), Math.max(...Y));
    if (!inn(x, y)) continue;
    i++;
    const [dx, dy] = o.richting(x, y);
    pluk(c, x, y, Math.atan2(dy, dx), o.lang * rr(0.7, 1.2), hex(o.kl), o.a || 0.75, o.br || 0.9, 3, 0.1);
  }
}
// snavel slanker: trekt boven- en onderrand naar de mondlijn, aan de basis blijft hij even dik
const slank7 = (V, bx, f) => {
  const m = V.mond,
    lijny = x => {
      for (let i = 0; i < m.length - 1; i++)
        if (x <= m[i + 1][0]) return m[i][1] + (m[i + 1][1] - m[i][1]) * klem((x - m[i][0]) / (m[i + 1][0] - m[i][0] || 1), -1, 1);
      return m[m.length - 1][1];
    },
    doe = P => P.map(([x, y]) => (x >= bx ? [x, y] : [x, lijny(x) + (y - lijny(x)) * (1 + (f - 1) * klem((bx - x) / 50 + 0.35))]));
  return { boven: doe(V.boven), beneden: doe(V.beneden), mond: m };
};
const LICHT = '#f6f2e8',
  mixs = (a, b, f) =>
    '#' +
    mix(hex(a), hex(b), f)
      .map(v => Math.round(v).toString(16).padStart(2, '0'))
      .join('');
// kleurankers van een staande steltloper: zelfde punten als steltricht
const velden = (g, o) => {
  const { h, n, s, t, b } = g,
    tus = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
  return [
    [h[0] + 4, h[1] - 30, o.kruin, 1.2],
    [h[0] + 34, h[1] + 4, o.nek || o.hals, 1.1],
    [h[0] - 14, h[1] + 26, o.wang, 1.1],
    [h[0] + 14, h[1] + 24, o.wang, 1.1],
    [...tus(h, n, 0.55), o.hals, 1.3],
    [n[0] - 22, n[1], o.borst, 1.3],
    [n[0] - 14, n[1] + 46, o.borst, 1.2],
    [n[0] + 44, n[1] - 16, o.nek || o.rug, 1],
    [s[0] + 20, s[1] - 10, o.rug, 1.4],
    [...tus(s, t, 0.4), o.rug, 1.5],
    [...tus(s, t, 0.75), o.rug, 1.4],
    [n[0] + 34, n[1] + 108, o.flank || o.buik, 1.2],
    [b[0] - 60, b[1] - 4, o.flank || o.buik, 1.2],
    [b[0], b[1] + 10, o.buik, 1.4],
    [b[0] + 100, b[1] + 4, o.buik, 1.3],
    [...tus(b, t, 0.72), o.stuit || o.buik, 1.2]
  ];
};
/* ---------- vormen ---------- */
{
  const G = { s: [352, 206], t: [724, 350], b: [440, 372], h: [282, 92], n: [296, 214] },
    KI = { s: [308, 292], t: [668, 448], b: [360, 470], h: [214, 196], n: [240, 300] },
    TU = { s: [350, 244], t: [720, 392], b: [430, 420], h: [256, 144], n: [276, 250] },
    SC = { s: [340, 262], t: [712, 334], b: [400, 416], h: [250, 188], n: [266, 278] },
    WU = { s: [372, 238], t: [722, 440], b: [450, 432], h: [324, 100], n: [326, 236] },
    basis = (g, x) => ({ broek: 0, decor: wei, geo: g, richt: steltricht(g.h, g.n, g.s, g.t, g.b), knip: 0.5, ...x });
  Object.assign(SOORT, {
    grutto: basis(G, {
      romp: [
        [238, 104],
        [250, 74],
        [276, 56],
        [306, 58],
        [328, 80],
        [334, 114],
        [340, 148],
        [366, 170],
        [420, 182],
        [486, 204],
        [556, 240],
        [630, 286],
        [700, 330],
        [722, 350],
        [694, 360],
        [620, 366],
        [548, 384],
        [484, 402],
        [416, 398],
        [348, 370],
        [296, 326],
        [264, 276],
        [256, 226],
        [264, 184],
        [268, 152],
        [252, 134]
      ],
      oog: [270, 98, 7.6],
      boven: [
        [30, 200],
        [90, 170],
        [160, 135],
        [222, 101],
        [242, 93],
        [252, 104],
        [246, 115],
        [160, 146],
        [90, 178]
      ],
      beneden: [
        [37, 200],
        [92, 178],
        [162, 146],
        [246, 115],
        [250, 126],
        [226, 131],
        [160, 154],
        [92, 184]
      ],
      mond: [
        [33, 200],
        [92, 178],
        [162, 146],
        [252, 112]
      ],
      basis: [242, 94, 132],
      vleugel: [
        [350, 214],
        [716, 354]
      ],
      wdik: 1.16,
      rugrand: 44,
      staart: { van: [640, 326], naar: [748, 372], dik: 1.5 },
      zit: c => paal(c, 420, 660, 250),
      voet: (c, kl) => {
        stelt(
          c,
          [
            [486, 384],
            [506, 508],
            [474, 660]
          ],
          kl,
          12,
          { ver: 1 }
        );
        stelt(
          c,
          [
            [430, 384],
            [444, 512],
            [402, 666]
          ],
          kl,
          12.6
        );
      },
      voor: c =>
        gras(c, [
          [-10, 270, 764, 70, 120],
          [560, 810, 764, 70, 130],
          [250, 580, 772, 46, 60]
        ]),
      kleed: {}
    }),
    kievit: basis(KI, {
      romp: [
        [166, 208],
        [172, 178],
        [194, 158],
        [224, 154],
        [250, 170],
        [262, 200],
        [268, 236],
        [296, 262],
        [350, 280],
        [420, 304],
        [500, 344],
        [580, 392],
        [650, 434],
        [664, 452],
        [620, 466],
        [550, 478],
        [480, 500],
        [410, 512],
        [340, 502],
        [278, 470],
        [232, 420],
        [204, 362],
        [198, 304],
        [204, 262],
        [192, 238]
      ],
      oog: [202, 198, 9],
      boven: [
        [112, 228],
        [128, 214],
        [150, 203],
        [170, 198],
        [180, 208],
        [174, 219],
        [140, 224]
      ],
      beneden: [
        [116, 229],
        [142, 224],
        [176, 219],
        [178, 228],
        [160, 232],
        [134, 233]
      ],
      mond: [
        [114, 228.4],
        [142, 224],
        [186, 215]
      ],
      basis: [170, 200, 232],
      vleugel: [
        [306, 306],
        [656, 452]
      ],
      wdik: 1.24,
      rugrand: 44,
      staart: { van: [560, 426], naar: [716, 486], dik: 2.1 },
      zit: c =>
        gras(c, [
          [-10, 810, 748, 241, 128],
          [200, 560, 740, 80, 98]
        ]),
      voet: (c, kl) => {
        stelt(
          c,
          [
            [420, 494],
            [434, 558],
            [420, 672]
          ],
          kl,
          13,
          { ver: 1, gras: 1 }
        );
        stelt(
          c,
          [
            [364, 494],
            [374, 560],
            [356, 676]
          ],
          kl,
          13.6,
          { gras: 1 }
        );
      },
      voor: c => {
        zuring(c, 706, 760, 210, 26);
        zuring(c, 748, 766, 150, 14);
        gras(c, [
          [-10, 810, 768, 276, 130],
          [-10, 200, 764, 69, 198],
          [600, 810, 764, 69, 188],
          [300, 480, 750, 190, 150]
        ]);
        boterbloem(c, 78, 764, 150, 14);
        boterbloem(c, 132, 764, 104, -10, 10);
        boterbloem(c, 616, 764, 112, 12, 11);
      },
      kleed: {}
    }),
    tureluur: basis(TU, {
      romp: [
        [206, 158],
        [216, 126],
        [242, 106],
        [274, 106],
        [300, 126],
        [310, 160],
        [320, 192],
        [350, 212],
        [410, 224],
        [480, 246],
        [560, 288],
        [640, 334],
        [706, 376],
        [716, 392],
        [680, 402],
        [610, 412],
        [540, 432],
        [470, 446],
        [400, 442],
        [336, 416],
        [284, 372],
        [252, 318],
        [242, 266],
        [246, 226],
        [244, 200],
        [222, 184]
      ],
      oog: [246, 148, 8.6],
      boven: [
        [54, 214],
        [100, 192],
        [150, 168],
        [196, 150],
        [214, 148],
        [222, 160],
        [214, 170],
        [150, 184],
        [100, 201]
      ],
      beneden: [
        [60, 214.6],
        [102, 201],
        [152, 184],
        [216, 170],
        [220, 180],
        [198, 186],
        [152, 194],
        [104, 207]
      ],
      mond: [
        [57, 214],
        [102, 201],
        [152, 184],
        [224, 168]
      ],
      basis: [212, 150, 184],
      vleugel: [
        [346, 254],
        [704, 396]
      ],
      wdik: 1.2,
      rugrand: 44,
      staart: { van: [620, 366], naar: [736, 414], dik: 1.5 },
      zit: c => paal(c, 440, 670, 220, { kl: '#998f7e' }),
      voet: (c, kl) => {
        stelt(
          c,
          [
            [476, 430],
            [494, 536],
            [476, 668]
          ],
          kl,
          14,
          { ver: 1 }
        );
        stelt(
          c,
          [
            [420, 430],
            [434, 540],
            [410, 674]
          ],
          kl,
          14.6
        );
      },
      voor: c => {
        zuring(c, 108, 766, 220, -20);
        gras(c, [
          [-10, 300, 766, 80, 120],
          [570, 810, 766, 80, 120],
          [300, 580, 774, 40, 50]
        ]);
        boterbloem(c, 676, 766, 130, 16);
        boterbloem(c, 726, 766, 92, -8, 10);
      },
      kleed: {}
    }),
    scholekster: basis(SC, {
      romp: [
        [194, 206],
        [202, 170],
        [230, 146],
        [266, 144],
        [296, 162],
        [316, 190],
        [350, 212],
        [420, 226],
        [500, 248],
        [580, 280],
        [660, 314],
        [708, 334],
        [664, 356],
        [600, 378],
        [530, 408],
        [460, 430],
        [390, 436],
        [324, 418],
        [270, 382],
        [236, 334],
        [224, 288],
        [222, 252],
        [206, 232]
      ],
      oog: [240, 190, 9.4],
      boven: [
        [26, 300],
        [66, 268],
        [116, 232],
        [172, 200],
        [200, 192],
        [212, 206],
        [206, 220],
        [120, 256],
        [68, 284]
      ],
      beneden: [
        [32, 303],
        [70, 284],
        [122, 256],
        [208, 220],
        [212, 232],
        [190, 242],
        [122, 271],
        [70, 294]
      ],
      mond: [
        [29, 301.4],
        [70, 284],
        [122, 256],
        [216, 217]
      ],
      basis: [205, 194, 234],
      vleugel: [
        [338, 272],
        [700, 344]
      ],
      wdik: 1.16,
      rugrand: 42,
      staart: { van: [610, 330], naar: [752, 356], dik: 1.9 },
      zit: c => paal(c, 400, 596, 290, { kl: '#aaa191' }),
      voet: (c, kl) => {
        stelt(
          c,
          [
            [460, 420],
            [482, 494],
            [464, 594]
          ],
          kl,
          17,
          { ver: 1 }
        );
        stelt(
          c,
          [
            [394, 420],
            [410, 502],
            [380, 602]
          ],
          kl,
          18
        );
      },
      voor: c => {
        gras(c, [
          [-10, 250, 766, 80, 120],
          [560, 810, 766, 80, 140],
          [240, 580, 774, 40, 46]
        ]);
        boterbloem(c, 90, 766, 140, 12);
        boterbloem(c, 694, 766, 156, 14);
        boterbloem(c, 742, 766, 100, -8, 10);
      },
      kleed: {}
    }),
    wulp: basis(WU, {
      romp: [
        [284, 112],
        [294, 80],
        [318, 62],
        [346, 64],
        [366, 84],
        [370, 116],
        [368, 152],
        [384, 186],
        [426, 212],
        [488, 244],
        [560, 296],
        [634, 358],
        [700, 414],
        [718, 438],
        [684, 446],
        [612, 444],
        [548, 456],
        [482, 464],
        [412, 448],
        [352, 408],
        [310, 354],
        [290, 294],
        [292, 236],
        [308, 188],
        [314, 158],
        [298, 142]
      ],
      oog: [314, 104, 7.6],
      boven: [
        [92, 262],
        [104, 226],
        [134, 182],
        [180, 142],
        [236, 114],
        [282, 102],
        [294, 112],
        [288, 122],
        [240, 129],
        [188, 154],
        [142, 191],
        [110, 232]
      ],
      beneden: [
        [96, 260],
        [112, 232],
        [144, 191],
        [190, 154],
        [242, 129],
        [290, 122],
        [292, 132],
        [244, 140],
        [194, 164],
        [150, 199],
        [116, 238]
      ],
      mond: [
        [93, 261],
        [111, 232],
        [143, 191],
        [189, 154],
        [241, 129],
        [298, 119]
      ],
      basis: [284, 102, 136],
      vleugel: [
        [368, 258],
        [704, 440]
      ],
      wdik: 1.2,
      rugrand: 44,
      staart: { van: [626, 398], naar: [740, 462], dik: 1.6 },
      zit: c =>
        gras(c, [
          [-10, 810, 750, 200, 90],
          [280, 640, 742, 60, 60]
        ]),
      voet: (c, kl) => {
        stelt(
          c,
          [
            [500, 448],
            [514, 562],
            [494, 720]
          ],
          kl,
          14,
          { ver: 1, gras: 1 }
        );
        stelt(
          c,
          [
            [444, 444],
            [454, 566],
            [424, 728]
          ],
          kl,
          14.6,
          { gras: 1 }
        );
      },
      voor: c => {
        gras(c, [
          [-10, 810, 768, 240, 92],
          [-10, 220, 764, 60, 150],
          [610, 810, 764, 60, 140],
          [390, 540, 750, 70, 62]
        ]);
        zuring(c, 60, 766, 190, -14);
        boterbloem(c, 150, 766, 128, 12);
        boterbloem(c, 668, 766, 142, 12);
        boterbloem(c, 724, 766, 98, -10, 10);
      },
      kleed: {}
    })
  });
  Object.assign(SOORT.kievit, snavelmaat(SOORT.kievit, [172, 212], 0.84));
  Object.assign(SOORT.kievit, slank7(SOORT.kievit, 176, 0.78));
  Object.assign(SOORT.tureluur, slank7(SOORT.tureluur, 218, 0.66));
  Object.assign(SOORT.scholekster, slank7(SOORT.scholekster, 208, 0.74));
  Object.assign(SOORT.wulp, slank7(SOORT.wulp, 290, 0.68));
  /* ---------- kleden ---------- */
  // kleurankers op de vaste plekken van de vorm
  const KRUING = [
      [246, 80],
      [262, 60],
      [290, 53],
      [316, 64],
      [330, 90],
      [334, 118],
      [318, 104],
      [298, 84],
      [270, 78]
    ],
    BUIKG = [
      [300, 262],
      [340, 296],
      [380, 330],
      [450, 352],
      [540, 356],
      [590, 366],
      [540, 384],
      [480, 398],
      [410, 392],
      [346, 364],
      [298, 322],
      [272, 276]
    ],
    grutto = o => ({
      dons: 0.86,
      veld: velden(G, o),
      vlek: [[KRUING, o.kruin, 3, 0.85]],
      snavel: o.snavel,
      punt: o.punt,
      onderpunt: o.punt,
      oog: { iris: '#2c1c14', om: o.om || '#5a3a24', ring: '#efe0c4', ringa: 0.6 },
      borstel: o.hals,
      poot: o.poot || '#4a4742',
      staart: { kl: '#1f1b1a', rand: '#3a3330', buiten: '#26211f', kleurT: t => (t < 0.72 ? hex('#f3efe6') : null) },
      w: { ...gewoon(o.dek, o.slag, o.rand, { hand: { links: '#2a2422', rechts: '#1c1817', rand: '#57493e', randdik: 0.2 } }), flank: 0.7 },
      na: (c, e) => {
        strepen7(c, KRUING, { n: 260, richting: e.richting, lang: 9, kl: o.streep, a: 0.5, br: 0.7 });
        for (let i = 0; i < 90; i++) pluk(c, rr(240, 262), 101 + rr(-3, 3), 0.1, rr(5, 9), hex(o.streep), 0.45, 0.6, 3, 0.2);
        for (let i = 0; i < 90; i++) {
          const x = rr(248, 300);
          pluk(c, x, 86 + rr(-2, 2) + (x - 270) ** 2 * 0.004, 0.14, rr(6, 11), hex(o.brauw), 0.6, 0.6, 3, 0.2);
        }
        if (o.band)
          bandjes(c, BUIKG, {
            kl: o.band,
            romp: SOORT.grutto.romp,
            n: o.bandn || 90,
            stap: 13,
            br: 30,
            dik: 6,
            richting: e.richting,
            a: o.banda || 0.85
          });
      },
      over: c => dekveren(c, G, { kl: (u, f) => (o.vuur && R() < 0.32 ? ['#1f1815', o.vuur, 0.3] : [o.schub, o.zoom, o.zd || 0.22]) })
    });
  Object.assign(SOORT.grutto.kleed, {
    m: grutto({
      kruin: '#8a4a28',
      nek: '#c0693a',
      wang: '#d08450',
      hals: '#c8683a',
      borst: '#c4623a',
      rug: '#7c6550',
      flank: '#e6cdb2',
      buik: '#f4efe4',
      dek: '#8b7560',
      slag: '#4a3e35',
      rand: '#c9b69c',
      schub: '#5d4a3b',
      zoom: '#b79f83',
      vuur: '#c97c4a',
      streep: '#3c2418',
      brauw: '#f0d3ac',
      band: '#33241c',
      snavel: ['#ec9a3e', '#d2742c'],
      punt: '#2a2220'
    }),
    v: grutto({
      kruin: '#8f6848',
      nek: '#bd8c66',
      wang: '#d2a985',
      hals: '#c48f69',
      borst: '#c08c68',
      rug: '#85705b',
      flank: '#ead9c4',
      buik: '#f5f1e7',
      dek: '#94806b',
      slag: '#51453b',
      rand: '#cbb9a0',
      schub: '#6b5847',
      zoom: '#bfa98d',
      streep: '#4a3224',
      brauw: '#f1dec2',
      band: '#5a4334',
      banda: 0.6,
      bandn: 34,
      snavel: ['#e89a5a', '#cf7a48'],
      punt: '#2c2422'
    }),
    j: grutto({
      kruin: '#8c6e4e',
      nek: '#cfa67c',
      wang: '#e3c49c',
      hals: '#dcb488',
      borst: '#ddb78e',
      rug: '#7b6650',
      flank: '#eddcc2',
      buik: '#f6f1e6',
      dek: '#8d7760',
      slag: '#4a3f35',
      rand: '#d9bf98',
      schub: '#54443a',
      zoom: '#e0bf92',
      zd: 0.3,
      streep: '#4c3626',
      brauw: '#f6e6cb',
      snavel: ['#dd9a86', '#b97064'],
      punt: '#2c2422'
    })
  });
  // de snavel van een vrouwtje is langer
  SOORT.grutto.kleed.v.vorm = snavelmaat(SOORT.grutto, [222, 100], 1.11);

  /* kievit */
  const KRUINK = [
      [164, 204],
      [172, 176],
      [194, 157],
      [224, 152],
      [252, 170],
      [258, 186],
      [238, 180],
      [214, 183],
      [190, 192]
    ],
    KEELK = [
      [168, 214],
      [186, 212],
      [208, 224],
      [226, 246],
      [236, 270],
      [210, 286],
      [196, 262],
      [186, 236],
      [168, 228]
    ],
    BEFK = [
      [200, 262],
      [226, 256],
      [262, 262],
      [292, 282],
      [300, 312],
      [290, 352],
      [264, 384],
      [236, 400],
      [212, 376],
      [196, 320]
    ],
    kievit = o => ({
      dons: 0.86,
      veld: velden(KI, {
        kruin: o.zwart,
        nek: o.wang,
        wang: o.wang,
        hals: o.wang,
        borst: o.zwart,
        rug: o.rug,
        flank: LICHT,
        buik: LICHT,
        stuit: '#c97a40'
      }),
      vlek: [
        [KRUINK, o.zwart, 2.4],
        ...(o.keel ? [[KEELK, o.keel, 2.4]] : []),
        [
          [
            [296, 352],
            [340, 356],
            [420, 392],
            [500, 432],
            [560, 458],
            [540, 480],
            [480, 500],
            [410, 512],
            [340, 502],
            [282, 470],
            [250, 410]
          ],
          LICHT,
          4
        ],
        [BEFK, o.zwart, 2.6]
      ],
      snavel: ['#2c2a2a', '#171515'],
      oog: { iris: '#21140f', om: '#3a332c', ring: '#efe9dc', ringa: 0.4 },
      borstel: o.keel || o.wang,
      poot: o.poot,
      onder: o.roest || '#b8703f',
      ondervorm: [
        [548, 474],
        [596, 462],
        [648, 460],
        [676, 466],
        [640, 476],
        [586, 486]
      ],
      onderr: [0.96, 0.2],
      staart: { kl: '#1b1a1c', rand: '#e9e2d2', buiten: '#f3efe6', kleurT: t => (t < 0.66 ? hex('#f5f1e8') : null) },
      w: {
        ...gewoon(o.dek, o.slag, o.rand, {
          hand: { links: '#1c1b1f', rechts: '#121114', rand: '#3c3a40', randdik: 0.18 },
          arm: { links: '#20242a', rechts: '#15171b', rand: '#39424a' }
        }),
        flank: 1
      },
      na: (c, e) => {
        // streep onder en achter het oog
        for (let i = 0; i < 150; i++) {
          const q = R(),
            x = 178 + q * 74;
          pluk(
            c,
            x,
            212 + q * 8 - Math.sin(q * 3.1) * 7 + rr(-2.4, 2.4),
            0.12,
            rr(5, 10),
            hex(o.zwart),
            (o.streep || 0.85) * (1 - q * 0.45),
            0.7,
            3,
            0.2
          );
        }
        if (o.spikkel)
          for (let i = 0; i < o.spikkel; i++) {
            const q = R();
            pluk(c, 190 + q * 36 + rr(-10, 10), 226 + q * 74 + rr(-6, 8), 1.3, rr(5, 9), hex('#f4efe4'), 0.92, 1.1, 3, 0.3);
          }
      },
      over: c =>
        dekveren(c, KI, {
          lang: 54,
          br: 12.4,
          v: [-34, 32],
          kl: (u, f) => {
            if (u < 0.2 && f > 0.5) return [o.schouder, o.zoom || mixs(o.schouder, '#ffffff', 0.12), o.zd || 0.12];
            const k = mixs(o.groen, u > 0.3 ? o.brons : '#2c6a70', R() * 0.5);
            return [k, o.zoom || mixs(k, '#ffffff', 0.13), o.zd || 0.12];
          }
        }),
      schild: c => kuifveren(c, o.kuif, o.zwart)
    }),
    KUIF = [
      [
        [
          [206, 160],
          [240, 154],
          [276, 128],
          [306, 88],
          [318, 44]
        ],
        9
      ],
      [
        [
          [216, 160],
          [252, 158],
          [292, 138],
          [326, 104],
          [344, 72]
        ],
        8
      ],
      [
        [
          [222, 164],
          [256, 164],
          [288, 154],
          [312, 136]
        ],
        7
      ]
    ],
    korter = f => KUIF.map(([P, w]) => [P.map(([x, y], i) => [P[0][0] + (x - P[0][0]) * (i ? f : 1), P[0][1] + (y - P[0][1]) * (i ? f : 1)]), w]);
  Object.assign(SOORT.kievit.kleed, {
    m: kievit({
      zwart: '#17171b',
      wang: '#f1ede3',
      keel: '#18181c',
      rug: '#33604c',
      dek: '#2f5f52',
      slag: '#24343a',
      rand: '#4b7a6a',
      schouder: '#5b3c63',
      groen: '#2f6249',
      brons: '#55603a',
      kuif: KUIF,
      poot: '#a2493c'
    }),
    v: kievit({
      zwart: '#26242a',
      wang: '#eee7d9',
      keel: '#2a282c',
      spikkel: 110,
      rug: '#43664f',
      dek: '#40685a',
      slag: '#2f3b3e',
      rand: '#65866f',
      schouder: '#5c4659',
      groen: '#41694f',
      brons: '#666843',
      zoom: '#7f9170',
      zd: 0.1,
      streep: 0.7,
      kuif: korter(0.66),
      poot: '#9c5145'
    }),
    j: kievit({
      zwart: '#3a332f',
      wang: '#ecd6b0',
      rug: '#4d644f',
      dek: '#4c6655',
      slag: '#37413f',
      rand: '#cdb184',
      schouder: '#4f5a4c',
      groen: '#4a6850',
      brons: '#666545',
      zoom: '#d8bb8a',
      zd: 0.2,
      streep: 0.55,
      kuif: korter(0.38),
      poot: '#8c6a5c'
    })
  });

  /* tureluur */
  const VOORT = [
      [222, 130],
      [250, 108],
      [284, 110],
      [306, 144],
      [316, 190],
      [366, 216],
      [390, 280],
      [440, 340],
      [420, 384],
      [340, 380],
      [286, 356],
      [250, 306],
      [242, 256],
      [246, 206],
      [232, 184]
    ],
    BUIKT = [
      [290, 330],
      [340, 338],
      [400, 384],
      [480, 398],
      [570, 402],
      [600, 412],
      [540, 430],
      [470, 442],
      [400, 438],
      [336, 412],
      [290, 372]
    ],
    tureluur = o => ({
      dons: 0.84,
      veld: velden(TU, o),
      snavel: o.snavel,
      punt: '#231d1c',
      onderpunt: '#231d1c',
      oog: { iris: '#2b1a12', om: '#5a4a3a', ring: '#f6f0e2', ringa: 0.9, ringw: 1.7 },
      borstel: o.wang,
      poot: o.poot,
      staart: { kl: '#e9e2d4', rand: '#cfc4b0', kleurT: t => (Math.sin(t * 58) > 0.1 ? hex('#4d4037') : null) },
      w: {
        ...gewoon(o.dek, o.slag, o.rand, { hand: { links: '#3a302a', rechts: '#29211d', rand: '#7a6a58', randdik: 0.16 } }),
        flank: 0.8
      },
      na: (c, e) => {
        strepen7(c, VOORT, { n: o.sn, richting: e.richting, lang: o.sl || 12, kl: o.streep, a: o.sa, br: 1.2 });
        if (o.vlekjes)
          bandjes(c, BUIKT, {
            kl: o.streep,
            romp: SOORT.tureluur.romp,
            n: o.vlekjes,
            stap: 17,
            br: 17,
            dik: 7,
            bol: 3,
            pijl: 3,
            richting: e.richting,
            a: 0.66
          });
        for (let i = 0; i < 70; i++) pluk(c, rr(216, 238), 152 + rr(-2.6, 2.6), 0.1, rr(5, 9), hex(o.streep), 0.55, 0.6, 3, 0.2);
        for (let i = 0; i < 80; i++) pluk(c, rr(218, 250), 136 + rr(-2, 2), -0.05, rr(5, 9), hex('#f3ebdb'), o.brauw || 0.55, 0.6, 3, 0.2);
      },
      over: (c, e) => {
        strepen7(
          c,
          [
            [300, 200],
            [330, 206],
            [372, 226],
            [366, 270],
            [384, 318],
            [430, 352],
            [400, 372],
            [340, 350],
            [306, 300],
            [296, 250]
          ],
          { n: (o.sn || 1040) * 0.3, richting: e.richting, lang: 12, kl: o.streep, a: o.sa || 0.74, br: 1.2 }
        );
        dekveren(c, TU, {
          lang: 46,
          br: 10,
          rijen: 7,
          v: [-40, 38],
          kl: () => {
            const p = rr(0, 6);
            return [o.schub, o.zoom, o.zd || 0.16, o.tand && R() < o.tand ? q => (Math.sin(q * 24 + p) > 0.35 ? hex(o.tandkl) : null) : null];
          }
        });
      }
    });
  Object.assign(SOORT.tureluur.kleed, {
    m: tureluur({
      kruin: '#7b6650',
      nek: '#8a7560',
      wang: '#bba88f',
      hals: '#c5b49b',
      borst: '#d9ccb8',
      rug: '#7c6852',
      flank: '#e9e0d0',
      buik: '#f4efe4',
      dek: '#87735c',
      slag: '#52453a',
      rand: '#ab987d',
      schub: '#75614c',
      zoom: '#a08b70',
      tand: 0.6,
      tandkl: '#33281f',
      streep: '#3a2c22',
      sn: 860,
      sa: 0.72,
      vlekjes: 70,
      snavel: ['#ea5a34', '#c23c22'],
      poot: '#e5532b'
    }),
    w: tureluur({
      kruin: '#8b7c6c',
      nek: '#988a7a',
      wang: '#b8ab9b',
      hals: '#bfb3a3',
      borst: '#c9beaf',
      rug: '#8c7d6d',
      flank: '#e9e3d8',
      buik: '#f6f3ea',
      dek: '#928373',
      slag: '#5d5248',
      rand: '#b5a897',
      schub: '#897a6a',
      zoom: '#b1a392',
      zd: 0.13,
      streep: '#5d5046',
      sn: 220,
      sa: 0.3,
      snavel: ['#e36a44', '#bf4e34'],
      poot: '#e4683c'
    }),
    j: tureluur({
      kruin: '#735b42',
      nek: '#8c7355',
      wang: '#cbb594',
      hals: '#d4c0a0',
      borst: '#ddcdb1',
      rug: '#705a43',
      flank: '#efe6d6',
      buik: '#f7f2e8',
      dek: '#7a644b',
      slag: '#4d4034',
      rand: '#d6bb8a',
      schub: '#5f4b38',
      zoom: '#dfc292',
      zd: 0.26,
      streep: '#4a3828',
      sn: 560,
      sa: 0.5,
      vlekjes: 26,
      snavel: ['#c9745a', '#8d4a3c'],
      poot: '#eea044'
    })
  });

  /* scholekster */
  const WITS = [
      [238, 346],
      [272, 356],
      [300, 336],
      [312, 300],
      [326, 284],
      [340, 300],
      [356, 316],
      [430, 334],
      [530, 354],
      [620, 350],
      [690, 334],
      [724, 344],
      [620, 400],
      [470, 452],
      [330, 432],
      [256, 386]
    ],
    scholekster = o => ({
      dons: 0.82,
      veld: velden(SC, {
        kruin: o.zwart,
        nek: o.zwart,
        wang: o.zwart,
        hals: o.zwart,
        borst: o.zwart,
        rug: o.rug,
        flank: LICHT,
        buik: LICHT,
        stuit: LICHT
      }),
      vlek: [[WITS, LICHT, 2], ...(o.kraag ? [[KRAAG, '#f2eee4', 2.6, 0.95]] : [])],
      snavel: o.snavel,
      punt: o.punt,
      onderpunt: o.punt,
      oog: { iris: o.iris, om: '#1d1a1a', ring: o.ring, ringa: 1, ringw: 2.4 },
      borstel: o.zwart,
      poot: o.poot,
      staart: { kl: '#19181a', rand: '#33302f', buiten: '#201e1f', kleurT: t => (t < 0.6 ? hex('#f5f1e8') : null) },
      w: {
        ...gewoon(o.dek, o.slag, o.rand, {
          groot: { links: '#f5f2ea', rechts: '#e6e1d6', rand: '#fbf9f3', randdik: 0.2 },
          hand: { links: '#1d1b1c', rechts: '#121112', rand: '#3b3737', randdik: 0.16 }
        }),
        flank: 0
      },
      over: c => dekveren(c, SC, { lang: 52, br: 11.6, v: [-38, 28], kl: () => [mixs(o.rug, '#000000', R() * 0.15), o.zoom, o.zd || 0.12] })
    }),
    KRAAG = [
      [214, 238],
      [236, 236],
      [268, 238],
      [292, 224],
      [304, 232],
      [292, 250],
      [262, 262],
      [230, 258],
      [212, 250]
    ];
  Object.assign(SOORT.scholekster.kleed, {
    m: scholekster({
      zwart: '#1b1a1d',
      rug: '#211f22',
      dek: '#252326',
      slag: '#1a191b',
      rand: '#413d3f',
      zoom: '#3b383b',
      snavel: ['#ee6a2c', '#d23f1c'],
      punt: '#eda04a',
      iris: '#c3281c',
      ring: '#e8542c',
      poot: '#dc8078'
    }),
    w: scholekster({
      zwart: '#1e1c1f',
      rug: '#272427',
      dek: '#2b282a',
      slag: '#1e1c1e',
      rand: '#4a4544',
      zoom: '#454040',
      kraag: 1,
      snavel: ['#e66a34', '#c04526'],
      punt: '#a8643c',
      iris: '#b82c20',
      ring: '#df5632',
      poot: '#d58a82'
    }),
    j: scholekster({
      zwart: '#2b2522',
      rug: '#4a3d33',
      dek: '#4d4036',
      slag: '#352c26',
      rand: '#7d6752',
      zoom: '#846d56',
      zd: 0.18,
      snavel: ['#cf7a4c', '#94553a'],
      punt: '#33241d',
      iris: '#5c2a1c',
      ring: '#a2643c',
      poot: '#b3a19b'
    })
  });

  /* wulp */
  const HALSW = [
      [300, 84],
      [324, 64],
      [352, 72],
      [366, 100],
      [368, 150],
      [410, 206],
      [420, 270],
      [470, 350],
      [440, 396],
      [370, 384],
      [330, 372],
      [302, 330],
      [290, 280],
      [296, 226],
      [312, 176],
      [304, 142],
      [290, 122]
    ],
    FLANKW = [
      [330, 330],
      [376, 340],
      [420, 384],
      [500, 412],
      [570, 424],
      [560, 446],
      [490, 456],
      [416, 442],
      [356, 404]
    ],
    wulp = o => ({
      dons: 0.86,
      veld: velden(WU, o),
      snavel: ['#4a3c36', '#2b2220'],
      ondersnavel: ['#c08a7a', '#6a4a42'],
      onderpunt: '#2c2320',
      punt: '#241c1a',
      oog: { iris: '#2b1a12', om: '#6a543c', ring: '#f3e9d4', ringa: 0.9, ringw: 1.6 },
      borstel: o.wang,
      poot: '#7d888e',
      staart: { kl: '#e6dac4', rand: '#cdbd9f', kleurT: t => (Math.sin(t * 52) > 0.2 ? hex('#54432f') : null) },
      w: {
        ...gewoon(o.dek, o.slag, o.rand, {
          hand: { links: '#3a2f27', rechts: '#271f1a', rand: '#8a745a', randdik: 0.16 }
        }),
        flank: 0.8
      },
      na: (c, e) => {
        strepen7(c, HALSW, { n: o.sn || 1040, richting: e.richting, lang: 13, kl: o.streep, a: 0.74, br: 1.2 });
        bandjes(c, FLANKW, { kl: o.streep, romp: SOORT.wulp.romp, n: 62, stap: 22, br: 15, dik: 11, bol: 2, pijl: 8, richting: e.richting, a: 0.78 });
      },
      over: (c, e) => {
        strepen7(
          c,
          [
            [350, 170],
            [376, 182],
            [412, 212],
            [398, 262],
            [412, 316],
            [462, 370],
            [430, 392],
            [372, 362],
            [336, 310],
            [332, 240]
          ],
          { n: (o.sn || 1040) * 0.3, richting: e.richting, lang: 12, kl: o.streep, a: o.sa || 0.74, br: 1.2 }
        );
        dekveren(c, WU, {
          lang: 52,
          br: 10.6,
          rijen: 7,
          v: [-44, 40],
          kl: () => {
            const p = rr(0, 6);
            return [o.schub, o.zoom, o.zd || 0.3, (q, s) => (Math.sin(q * 21 + p) > 0.62 ? mix(hex(o.schub), hex(o.zoom), 0.72) : null)];
          }
        });
      }
    }),
    wulpm = {
      kruin: '#96805f',
      nek: '#a8916e',
      wang: '#d2bf9e',
      hals: '#d3bf9d',
      borst: '#d9c7a7',
      rug: '#8d7657',
      flank: '#eadfc9',
      buik: '#f5f1e6',
      dek: '#947d5e',
      slag: '#57462f',
      rand: '#cbb28a',
      schub: '#4d3c2b',
      zoom: '#c3a87f',
      streep: '#443323'
    };
  Object.assign(SOORT.wulp.kleed, {
    m: wulp(wulpm),
    v: wulp(wulpm),
    j: wulp({
      ...wulpm,
      wang: '#dcc49a',
      hals: '#dcc297',
      borst: '#dfc79c',
      flank: '#eedfc3',
      zoom: '#dcbd8a',
      schub: '#453525',
      sn: 760
    })
  });
  {
    const V = snavelmaat(SOORT.wulp, [282, 104], 1.26);
    SOORT.wulp.kleed.v.vorm = slank7(V, 290, 0.82);
  }
  SOORT.wulp.kleed.j.vorm = snavelmaat(SOORT.wulp, [282, 104], 0.66, 0.8);
  Object.assign(HULP6, { tureluur7: tureluur, wulp7: wulp, wulpm7: wulpm, TU7: TU, WU7: WU, snavelmaat7: snavelmaat, strepen7 });
}
