// Algemene zangvogel op een tak, naar links kijkend. Elke soort in soorten.js geeft vorm (omtrek, kop, snavel, vleugel, staart) en kleden.
// Volgorde: staart, romp met vacht, losse vlekken, vleugel van onder naar boven, kop, snavel, poten. Maten in 800 x 760.
const wis = (a, b, x) => {
  const t = klem((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
// een vlak met een vloeiende rand; .in zegt of een punt erin ligt
function stuk(P) {
  const k = new OffscreenCanvas(W, H),
    c = k.getContext('2d');
  pad(c, lijn(P, 1));
  c.fill();
  const d = c.getImageData(0, 0, W, H).data;
  return (x, y) => d[(klem(y | 0, 0, H - 1) * W + klem(x | 0, 0, W - 1)) * 4 + 3] > 127;
}
// tekent iets dat rond de baardman is ontworpen op een andere plek: van a-b naar p-q, met dikte dwars op de as
function plaats(c, [a, b], [p, q], dik, f) {
  const h0 = Math.atan2(b[1] - a[1], b[0] - a[0]),
    h1 = Math.atan2(q[1] - p[1], q[0] - p[0]),
    s = Math.hypot(q[0] - p[0], q[1] - p[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]);
  c.save();
  c.translate(...p);
  c.rotate(h1);
  c.scale(s, s * dik);
  c.rotate(-h0);
  c.translate(-a[0], -a[1]);
  f();
  c.restore();
}
const VLEUGEL = [
    [199, 215],
    [388, 488]
  ],
  STAART = [
    [404, 470],
    [716, 716]
  ];
function vogel(c, V, S) {
  zaad = V.zaad || 77;
  c.lineJoin = 'round';
  const q = k => (typeof k === 'string' ? hex(k) : k),
    wit = [250, 247, 240],
    romp = lijn(V.romp, 1),
    M = masker(romp, W, H);
  const X = V.romp.map(p => p[0]),
    Y = V.romp.map(p => p[1]),
    x0 = Math.min(...X),
    x1 = Math.max(...X),
    y0 = Math.min(...Y),
    y1 = Math.max(...Y),
    vak = [x0 - 6, y0 - 6, x1 + 6, y1 + 6];
  const op = (x, y) => [x0 + ((x - 91) / 355) * (x1 - x0), y0 + ((y - 35) / 467) * (y1 - y0)];
  // ---- staart
  const T = { n: 5, lang: 1, dik: 1, ...V.staart, ...S.staart };
  if (V.staartf) V.staartf(c, S, q);
  else
    plaats(c, STAART, [T.van, T.naar], T.dik, () => {
      const st = q(T.kl),
        rd = q(T.rand || T.kl),
        bu = q(T.buiten || T.kl);
      [
        [[404, 484], [700, 742], 8],
        [[407, 480], [712, 738], 6]
      ].forEach(([a, b, k], i) =>
        pen(c, a, b, k, 11, {
          links: bu,
          rechts: mix(st, bu, i ? 0.1 : 0.4),
          rand: bu,
          randr: rd,
          randdik: 0.35,
          punt: 0.88,
          schaduw: 0.3,
          kleurT: T.buitenT || T.kleurT
        })
      );
      for (const [a, b, k, d] of [
        [[411, 474], [716, 730], 4, 0.14],
        [[414, 464], [718, 722], 2, 0.05],
        [[417, 454], [T.vork ? 700 : 720, T.vork ? 700 : 714], 0, 0.1],
        [[422, 444], [T.vork ? 716 : 720, T.vork ? 698 : 704], -4, 0]
      ])
        pen(c, a, b, k, 11, {
          links: st.map(v => v * (1 - d * 1.4)),
          rechts: st.map(v => v * (1 - d)),
          rand: rd,
          randr: rd,
          randdik: 0.16,
          punt: 0.88,
          spits: 1.8,
          schacht: st.map(v => v * 0.45),
          schaduw: 0.36,
          kleurT: T.kleurT
        });
    });
  // ---- kleur: vloeiende ondergrond met daaroverheen de vlekken van de soort (de laatste wint)
  const basis = veld(
      S.veld.map(([x, y, k, r]) => [x, y, q(k), r || 1]),
      4.5
    ),
    vlek = (S.vlek || []).map(([P, k, zacht = 3, waas = 1]) => [
      stuk(P),
      typeof k === 'function'
        ? k
        : (() => {
            const w = q(k);
            return () => w;
          })(),
      zacht,
      waas
    ]);
  const kleur = (x, y) => {
    let k = basis(x, y);
    for (const [inn, f, z, waas] of vlek) if (inn(x + rr(-z, z), y + rr(-z, z))) k = waas === 1 ? f(x, y) : mix(k, f(x, y), waas);
    return k;
  };
  const richting = V.richt
    ? veld(V.richt, 2.5)
    : veld(
        [
          [115, 85, [0.5, -0.9]],
          [130, 60, [0.8, -0.6]],
          [175, 45, [1, 0]],
          [235, 65, [0.8, 0.6]],
          [160, 95, [0.95, 0.3]],
          [190, 120, [0.75, 0.66]],
          [270, 110, [0.6, 0.8]],
          [320, 200, [0.45, 0.89]],
          [360, 320, [0.42, 0.9]],
          [410, 420, [0.65, 0.76]],
          [108, 130, [0.25, 0.97]],
          [120, 180, [0.15, 0.99]],
          [108, 250, [0.2, 0.98]],
          [150, 230, [0.4, 0.92]],
          [130, 330, [0.5, 0.87]],
          [200, 330, [0.5, 0.87]],
          [190, 420, [0.75, 0.66]],
          [260, 460, [0.92, 0.4]],
          [280, 380, [0.6, 0.8]],
          [360, 485, [0.97, 0.25]],
          [410, 480, [0.85, 0.5]]
        ].map(([x, y, r]) => [...op(x, y), r]),
        2.5
      );
  c.save();
  pad(c, romp);
  c.fillStyle = css(basis((x0 + x1) / 2, (y0 + y1) / 2));
  c.fill();
  c.clip();
  for (let y = y0; y < y1; y += 3)
    for (let x = x0; x < x1; x += 3)
      if (M.in(x, y) || M.in(x + 3, y + 3) || M.in(x + 3, y)) {
        const l = M.licht(x, y);
        let k = kleur(x, y);
        k =
          l > 0
            ? mix(k, [255, 252, 244], l * 0.22)
            : mix(
                k,
                k.map(v => v * 0.48),
                -l * 0.5
              );
        c.fillStyle = css(k);
        c.fillRect(x, y, 3.6, 3.6);
      }
  c.restore();
  const [ox, oy, or] = V.oog,
    dons = S.dons || 1,
    lang = (x, y) => (5 + wis(20, 190, Math.hypot(x - ox, y - oy)) * 11 + wis(330, 520, y) * 5) * dons;
  vacht(c, { m: M, kleur, richting, lang, aantal: 9500, vak, a: 0.5, breed: 0.7, haren: 5, waaier: 0.42, schaduw: 0.3 });
  vacht(c, {
    m: M,
    kleur,
    richting,
    lang: (x, y) => lang(x, y) * 0.8,
    aantal: 17000,
    vak,
    a: 0.62,
    breed: 0.36,
    haren: 5,
    waaier: 0.3,
    schaduw: 0.3
  });
  vacht(c, {
    m: M,
    kleur: (x, y) => mix(kleur(x, y), [255, 250, 240], 0.2),
    richting,
    lang: 21 * dons,
    aantal: 380,
    vak: [x0, y0 + 190, x1 - 110, y1],
    a: 0.38,
    breed: 0.3,
    haren: 6,
    waaier: 0.24,
    schaduw: 0.3
  });
  if (S.na) S.na(c, { M, richting, kleur, pluk, op });
  // broekveren en onderstaart
  const br = V.broek || [330, 505];
  for (let i = 0; i < 260 && V.broek !== 0; i++) {
    const x = br[0] - 8 + (R() + R() - 1) * 34,
      y = br[1] + rr(-10, 10);
    pluk(
      c,
      x,
      y,
      1.9 + (br[0] - 8 - x) * 0.012 + rr(-0.2, 0.2),
      rr(10, 19),
      (f => kleur(x, y - 12).map((v, j) => v * [0.84, 0.8, 0.76][j] * f))(rr(0.92, 1.08)),
      0.45,
      0.36,
      5,
      0.22
    );
  }
  const O = S.ondervorm || V.onder;
  if (O && S.onder)
    vacht(c, {
      m: masker(lijn(O, 1), W, H),
      kleur: () => q(S.onder),
      richting: () => V.onderr || [0.82, 0.57],
      lang: 19,
      aantal: 1700,
      vlak: 1,
      vak: [Math.min(...O.map(p => p[0])), Math.min(...O.map(p => p[1])), Math.max(...O.map(p => p[0])), Math.max(...O.map(p => p[1]))],
      a: 0.6,
      breed: 0.45,
      haren: 5,
      waaier: 0.2
    });
  // schaduw onder de vleugel; een kuiken (geen S.w) heeft nog geen vleugelpennen
  const [s, t] = V.vleugel,
    dx = t[0] - s[0],
    dy = t[1] - s[1];
  if (!S.w) {
    if (S.over) S.over(c, { M, richting, kleur, buiten: () => true });
    kraal(c, V.oog, S.oog || {}, q);
    bek(c, V, S, q);
    if (S.schild) S.schild(c);
    return;
  }
  c.save();
  pad(c, romp);
  c.clip();
  c.filter = `blur(${8 * K}px)`;
  c.globalCompositeOperation = 'multiply';
  c.fillStyle = `rgba(92,64,44,${S.wingschaduw || 0.5})`;
  pad(
    c,
    lijn(
      [
        [s[0] - 8, s[1] + 34],
        [s[0] + dx * 0.25 - 14, s[1] + dy * 0.45],
        [s[0] + dx * 0.7 - 12, s[1] + dy * 0.86],
        [t[0], t[1] + 6],
        [s[0] + dx * 0.6, s[1] + dy * 0.5],
        [s[0] + dx * 0.3, s[1] + dy * 0.1]
      ],
      1
    )
  );
  c.fill();
  c.restore();
  // de vleugel blijft binnen de rug; alleen de punt steekt eronderuit
  c.save();
  const L0 = Math.hypot(dx, dy),
    nx = dy / L0,
    ny = -dx / L0,
    punt = (u, v) => [s[0] + dx * u + nx * v, s[1] + dy * u + ny * v],
    kn = V.knip || 1, // hoe ver de punt buiten de rug mag
    kv = V.knipvan || 0.56, // waar de punt begint, bij heel lange vleugels eerder
    knip = new Path2D();
  for (const P of [
    lijn(
      V.romp.map(([x, y]) => [x, y]),
      1
    ),
    [punt(kv, 60 * kn), punt(0.8, 88 * kn), punt(1.12, 62 * kn), punt(1.12, -80), punt(kv, -80)]
  ]) {
    P.forEach((p, i) => (i ? knip.lineTo(...p) : knip.moveTo(...p)));
    knip.closePath();
  }
  c.clip(knip);
  vleugel(c, V, S.w, q);
  c.restore();
  // rug- en flankveren vallen over de randen van de vleugel
  const F = S.w.flank ?? 1,
    langs = (x, y) => {
      const L = Math.hypot(dx, dy),
        u = ((x - s[0]) * dx + (y - s[1]) * dy) / L / L,
        v = ((x - s[0]) * dy - (y - s[1]) * dx) / L;
      return [u, v];
    };
  const schaal = (Math.hypot(dx, dy) / 332) * (V.wdik || 1.42),
    rd = (V.rugrand || 58) * schaal;
  vacht(c, {
    m: M,
    kleur,
    richting,
    lang: 18,
    aantal: 3800,
    vak,
    a: 0.62,
    breed: 0.42,
    haren: 5,
    waaier: 0.24,
    waar: (x, y) => {
      const [u, v] = langs(x, y);
      return u > -0.12 && u < 0.7 && v > rd - 4 - u * 22 * schaal && v < rd + 75;
    }
  });
  if (F)
    vacht(c, {
      m: M,
      kleur,
      richting,
      lang: 20,
      aantal: 1500 * F,
      vak,
      a: 0.6,
      breed: 0.42,
      haren: 5,
      waaier: 0.26,
      waar: (x, y) => {
        const [u, v] = langs(x, y);
        return u > -0.05 && u < 0.6 && v < -20 * schaal && v > -46 * schaal;
      }
    });
  vacht(c, {
    m: M,
    kleur,
    richting,
    lang: 17,
    aantal: 1100,
    vak,
    a: 0.6,
    breed: 0.42,
    haren: 5,
    waaier: 0.28,
    waar: (x, y) => {
      const [u, v] = langs(x, y),
        g = 0.02 - 0.05 * Math.cos((v / rd) * 1.6);
      return u > g - 0.14 && u < g && v > -34 * schaal && v < rd + 20;
    }
  });
  if (S.over)
    S.over(c, {
      M,
      richting,
      kleur,
      langs,
      schaal,
      buiten: (x, y) => {
        const [u, v] = langs(x, y);
        return u < -0.06 || v > rd * 0.9 || v < -36 * schaal;
      }
    });
  kraal(c, V.oog, S.oog || {}, q);
  bek(c, V, S, q);
  if (S.schild) S.schild(c); // bles, kuif of iets anders dat over kop en snavel valt
}
/** Vleugel in de maten van de baardman; plaats() zet hem op zijn plek. Elke groep krijgt kleur via o = { l, r, rand, randr, kleurT, ... }. */
function vleugel(c, V, w, q) {
  const o = (a, i) => {
    const x = { ...(typeof a === 'function' ? a(i) : a) };
    if (x.kleurT) x.schachtTot ??= 0.6;
    for (const k of ['links', 'rechts', 'rand', 'randr', 'schacht']) if (typeof x[k] === 'string') x[k] = hex(x[k]);
    return x;
  };
  plaats(c, VLEUGEL, V.vleugel, V.wdik || 1.42, () => {
    [
      [[236, 292], [392, 492], 12],
      [[230, 288], [386, 486], 13],
      [[224, 282], [376, 482], 14],
      [[218, 276], [364, 474], 15],
      [[212, 268], [350, 462], 15],
      [[207, 260], [334, 444], 15]
    ].forEach(([a, b, k], i) => pen(c, a, b, k, 7.8, { randdik: 0.3, punt: 0.88, schaduw: 0.3, ...o(w.hand, i) }));
    for (let i = 0; i < 6; i++)
      pen(c, [218 + i * 7, 262 - i * 5], [350 + i * 5, 440 - i * 9], 12 - i, 8.8, { randdik: 0.3, punt: 0.86, schaduw: 0.28, ...o(w.arm, i) });
    [
      [[262, 236], [384, 432], 8, 11],
      [[272, 226], [380, 398], 6, 11.5],
      [[282, 218], [368, 358], 5, 11]
    ].forEach(([a, b, k, d], i) => pen(c, a, b, k, d, { randdik: 0.3, punt: 0.8, schaduw: 0.4, ...o(w.tert, i) }));
    [
      [[199, 226], [236, 290], 5],
      [[196, 222], [225, 274], 4],
      [[195, 219], [214, 256], 3]
    ].forEach(([a, b, k], i) => pen(c, a, b, k, 6, { randdik: 0.22, punt: 0.7, schaduw: 0.3, ...o(w.duim || w.hand, i) }));
    for (let i = 0; i < 9; i++)
      pen(c, [205 + i * 8.4, 234 - i * 5], [246 + i * 9.4, 308 - i * 8], 5, 8.8, { randdik: 0.2, punt: 0.72, schaduw: 0.32, ...o(w.groot, i) });
    for (let i = 0; i < 7; i++)
      pen(c, [203 + i * 11, 213 - i * 4], [225 + i * 12, 259 - i * 7], 3, 9.4, { randdik: 0.2, punt: 0.6, schaduw: 0.28, ...o(w.midden, i) });
    const lg = w.laag || 0,
      m = masker(
        lijn(
          [
            [194, 204],
            [212, 182],
            [250, 172],
            [292, 176],
            [304, 194],
            [272, 212 - lg],
            [236, 224 - lg],
            [204, 230 - lg]
          ],
          1
        ),
        W,
        H
      ),
      A = w.klein.map(([x, y, k]) => [x, y, q(k)]);
    vacht(c, {
      m,
      kleur: veld(A, 4),
      richting: () => [0.56, 0.83],
      lang: 14,
      aantal: 1300,
      vlak: 1,
      vak: [188, 165, 310, 238],
      a: 0.7,
      breed: 0.55,
      haren: 5
    });
  });
}
function kraal(c, [x, y, r], o, q) {
  const iris = q(o.iris || '#3a2519'),
    om = q(o.om || '#2a201a');
  c.save();
  c.translate(x, y);
  c.scale(r / 7.4, r / 7.4);
  for (let i = 0; i < 64; i++) {
    const h = (i / 64) * 6.283;
    pluk(c, Math.cos(h) * 9.6, Math.sin(h) * 9.2, h + 0.5, 4, om, 0.5, 0.45, 3, 0.3);
  }
  c.fillStyle = css(om.map(v => v * 0.6));
  c.beginPath();
  c.ellipse(0, 0, 10.2, 9.6, 0, 0, 7);
  c.fill();
  if (o.ring) {
    c.strokeStyle = css(q(o.ring), o.ringa || 0.75);
    c.lineWidth = o.ringw || 1.1;
    c.beginPath();
    c.ellipse(0, 0, 9.7, 9.1, 0, 0, 7);
    c.stroke();
  }
  const g = c.createRadialGradient(0, 2, 2, 0, 0, 8.4);
  g.addColorStop(0, css(mix(iris, [170, 110, 70], 0.35)));
  g.addColorStop(0.7, css(iris));
  g.addColorStop(1, css(iris.map(v => v * 0.4)));
  c.fillStyle = g;
  c.beginPath();
  c.arc(0, 0, 8.3, 0, 7);
  c.fill();
  c.fillStyle = '#080506';
  c.beginPath();
  c.arc(0, 0, 5.6, 0, 7);
  c.fill();
  c.fillStyle = 'rgba(12,6,5,.4)';
  c.beginPath();
  c.arc(0, 0, 8.2, Math.PI * 1.05, Math.PI * 1.95);
  c.quadraticCurveTo(0, -3.4, -8, -1);
  c.fill();
  c.fillStyle = 'rgba(255,255,255,.95)';
  c.beginPath();
  c.ellipse(-2.5, -3.2, 1.7, 1.25, -0.6, 0, 7);
  c.fill();
  c.fillStyle = 'rgba(200,220,240,.38)';
  c.beginPath();
  c.ellipse(2.4, 3.6, 2.6, 1.2, -0.6, 0, 7);
  c.fill();
  c.restore();
}
// snavel: V.boven en V.beneden zijn omtrekken, V.mond de lijn ertussen, punt links
function bek(c, V, S, q) {
  const [a, b] = S.snavel.map(q),
    punt = S.punt ? q(S.punt) : null,
    onder = S.ondersnavel ? S.ondersnavel.map(q) : [a, b],
    doos = P => {
      const x = P.map(p => p[0]),
        y = P.map(p => p[1]);
      return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)];
    };
  const vorm = (P, k1, k2, k3, punt) => {
    const [l, t, r, d] = doos(P),
      g = c.createLinearGradient(0, t, 0, d);
    g.addColorStop(0, css(k1));
    g.addColorStop(0.5, css(k2));
    g.addColorStop(1, css(k3));
    c.save();
    c.shadowColor = 'rgba(30,15,8,.3)';
    c.shadowBlur = 3 * K;
    c.shadowOffsetY = K;
    c.fillStyle = g;
    pad(c, lijn(P, 1, 10));
    c.fill();
    c.restore();
    c.save();
    pad(c, lijn(P, 1, 10));
    c.clip();
    if (punt) {
      const p = c.createLinearGradient(l, 0, l + (r - l) * 0.5, 0);
      p.addColorStop(0, css(punt));
      p.addColorStop(1, css(punt, 0));
      c.fillStyle = p;
      c.fillRect(l - 5, t - 5, r - l + 10, d - t + 10);
    }
    for (let i = 0; i < 60; i++) {
      c.strokeStyle = css(R() < 0.5 ? b.map(v => v * 0.6) : [255, 250, 240], rr(0.04, 0.13));
      c.lineWidth = rr(0.3, 0.8);
      const y = rr(t, d),
        x = rr(l, r);
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + rr(10, 30), y - rr(0, 4));
      c.stroke();
    }
    c.restore();
  };
  vorm(V.beneden, mix(onder[0], onder[1], 0.35), mix(onder[0], onder[1], 0.6), onder[1], S.onderpunt ? q(S.onderpunt) : punt);
  vorm(V.boven, mix(a, [255, 250, 236], 0.3), a, mix(a, b, 0.65), punt);
  if (S.basiskl) {
    // andere kleur aan de voet van de ondersnavel, zoals bij de spreeuw
    const [l, , r] = doos(V.beneden),
      g = c.createLinearGradient(r, 0, r - (r - l) * 0.55, 0);
    g.addColorStop(0, css(q(S.basiskl)));
    g.addColorStop(0.5, css(q(S.basiskl), 0.75));
    g.addColorStop(1, css(q(S.basiskl), 0));
    c.fillStyle = g;
    pad(c, lijn(V.beneden, 1, 10));
    c.fill();
  }
  c.strokeStyle = css(
    b.map(v => v * 0.42),
    0.85
  );
  c.lineWidth = 1.1;
  c.lineCap = 'round';
  pad(c, lijn(V.mond, 0), 0);
  c.stroke();
  if (S.mondhoek) {
    const [x, y] = V.mond[V.mond.length - 1];
    c.lineCap = 'round';
    for (const [w, a] of [
      [5.5, 0.55],
      [3.4, 0.95]
    ]) {
      c.strokeStyle = css(q(S.mondhoek), a);
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(x + 1, y + 0.5);
      c.quadraticCurveTo(x - 7, y + 1, x - 16, y + 2.4);
      c.stroke();
    }
  }
  const [l, t] = doos(V.boven),
    [, , r] = doos(V.boven);
  c.strokeStyle = 'rgba(255,255,255,.42)';
  c.lineWidth = 1.7;
  pad(
    c,
    lijn(
      V.boven.filter((p, i) => i >= 1 && i <= 3).map(([x, y]) => [x + 2, y + 4.5]),
      0
    ),
    0
  );
  c.stroke();
  // borstelveertjes over de snavelbasis
  const f = S.borstel ? q(S.borstel) : [40, 32, 28],
    [bx, by0, by1] = V.basis;
  for (let i = 0; i < 170; i++) {
    const y = rr(by0, by1),
      m = (y - (by0 + by1) / 2) / (by1 - by0);
    pluk(
      c,
      bx + 5 + rr(-2, 9) + (1 - 4 * m * m) * 4,
      y,
      Math.PI + m * 1.1 + rr(-0.35, 0.35),
      rr(3, 8),
      mix(
        f,
        f.map(v => v * 0.8),
        R()
      ),
      0.42,
      0.42,
      4,
      0.24
    );
  }
}
/* ---------- tak, blad en poten ---------- */
// een tak met schors; P = middenlijn, w0 en w1 de dikte
function tak(c, P, w0, w1, kl, o = {}) {
  const u = lijn(P, 0, 40),
    n = u.length - 1,
    L = [],
    M = [];
  let ruis = 0;
  const nor = i => {
      const a = u[Math.min(n, i + 1)],
        b = u[Math.max(0, i - 1)],
        h = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
      return [-(a[1] - b[1]) / h, (a[0] - b[0]) / h];
    },
    dik = i => (w0 + (w1 - w0) * (i / n)) / 2;
  const kn = (o.knoop || []).map(k => k * n);
  u.forEach((p, i) => {
    ruis = ruis * 0.86 + rr(-0.5, 0.5);
    const w = dik(i) * (1 + kn.reduce((s, k) => s + 0.24 * Math.exp(-(((i - k) / 5) ** 2)), 0)) + ruis,
      [a, b] = nor(i);
    L.push([p[0] - a * w, p[1] - b * w]);
    M.unshift([p[0] + a * w, p[1] + b * w]);
  });
  c.save();
  c.shadowColor = 'rgba(40,24,12,.35)';
  c.shadowBlur = 5 * K;
  c.shadowOffsetY = 3 * K;
  c.fillStyle = css(kl);
  pad(c, [...L, ...M]);
  c.fill();
  c.restore();
  c.save();
  pad(c, [...L, ...M]);
  c.clip();
  // rond: licht boven, donker onder
  for (let s = -10; s <= 10; s++) {
    const f = s / 10;
    c.strokeStyle = css(f < -0.2 ? mix(kl, [255, 246, 226], 0.34 * (1 - Math.abs(f + 0.5))) : kl.map(v => v * (1 - 0.6 * wis(-0.3, 1, f))), 0.75);
    c.lineWidth = Math.max(w0, w1) / 14 + 1.4;
    pad(
      c,
      u.map((p, i) => {
        const [a, b] = nor(i);
        return [p[0] + a * dik(i) * f * 1.05, p[1] + b * dik(i) * f * 1.05];
      }),
      0
    );
    c.stroke();
  }
  // schors: korte groeven langs de tak
  for (let i = 0; i < 1500; i++) {
    const j = (R() * n) | 0,
      f = rr(-1, 1),
      [a, b] = nor(j),
      l = 2 + ((R() * 9) | 0),
      d = dik(j) * f;
    c.strokeStyle = css(R() < 0.6 ? kl.map(v => v * 0.45) : mix(kl, [255, 244, 220], 0.5), rr(0.08, 0.34));
    c.lineWidth = rr(0.4, 1.6);
    c.beginPath();
    c.moveTo(u[j][0] + a * d, u[j][1] + b * d);
    const e = Math.min(n, j + l);
    c.lineTo(u[e][0] + a * (d + rr(-1.5, 1.5)), u[e][1] + b * (d + rr(-1.5, 1.5)));
    c.stroke();
  }
  // mos of korstmos aan de bovenkant
  if (o.mos)
    for (let i = 0; i < 2600 * (o.veel || 1); i++) {
      const j = (R() * n) | 0,
        f = -1 + R() ** 1.7 * 1.1,
        [a, b] = nor(j),
        g = Math.sin(j * 0.11 + 1) + Math.sin(j * 0.037) > (o.grens ?? 0.1);
      if (!g) continue;
      const d = dik(j) * f,
        k = o.mos[(R() * o.mos.length) | 0];
      const lf = rr(0.8, 1.12);
      c.fillStyle = css(
        hex(k).map(v => v * lf),
        0.75
      );
      c.beginPath();
      c.arc(u[j][0] + a * d + rr(-7, 7), u[j][1] + b * d + rr(-2, 2), rr(0.7, 2.3), 0, 7);
      c.fill();
    }
  c.restore();
  if (o.mos && o.pluizig)
    for (let i = 0; i < 900; i++) {
      const j = (R() * n) | 0;
      if (Math.sin(j * 0.11 + 1) + Math.sin(j * 0.037) <= (o.grens ?? 0.1)) continue;
      const [a, b] = nor(j);
      pluk(
        c,
        u[j][0] - a * dik(j) * rr(0.7, 1.02),
        u[j][1] - b * dik(j) * rr(0.7, 1.02),
        -1.57 + rr(-0.7, 0.7),
        rr(3, 9),
        hex(o.mos[(R() * o.mos.length) | 0]),
        0.7,
        0.5,
        3,
        0.5
      );
    }
}
// eivormig blad met nerven
function loof(c, [x, y], hoek, lang, breed, kl, o = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(hoek);
  const b = breed,
    l = lang,
    om = () => {
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(l * 0.18, -b, l * 0.68, -b * 0.95, l, 0);
      c.bezierCurveTo(l * 0.68, b * 0.95, l * 0.18, b, 0, 0);
    };
  c.shadowColor = 'rgba(30,30,10,.32)';
  c.shadowBlur = 5 * K;
  c.shadowOffsetY = 3 * K;
  const g = c.createLinearGradient(0, -b, 0, b);
  g.addColorStop(0, css(mix(kl, [250, 250, 200], 0.28)));
  g.addColorStop(0.49, css(kl));
  g.addColorStop(0.51, css(kl.map(v => v * 0.82)));
  g.addColorStop(1, css(kl.map(v => v * 0.68)));
  c.fillStyle = g;
  om();
  c.fill();
  c.shadowColor = 'transparent';
  om();
  c.clip();
  for (let i = 1; i < 9; i++)
    for (const s of [1, -1]) {
      const t = i / 9;
      c.strokeStyle = css(mix(kl, [255, 255, 220], 0.45), 0.55);
      c.lineWidth = 0.8;
      c.beginPath();
      c.moveTo(l * t * 0.92, 0);
      c.quadraticCurveTo(l * (t + 0.1), s * b * 0.5, l * (t + 0.2), s * b);
      c.stroke();
    }
  for (let i = 0; i < 160; i++) {
    c.fillStyle = css(R() < 0.5 ? kl.map(v => v * 0.6) : [255, 255, 220], 0.09);
    c.beginPath();
    c.arc(rr(0, l), rr(-b, b), rr(0.6, 3), 0, 7);
    c.fill();
  }
  c.strokeStyle = css(mix(kl, [255, 255, 220], 0.5), 0.9);
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(l, 0);
  c.stroke();
  c.restore();
  buis(
    c,
    [
      [x, y],
      [x - Math.cos(hoek) * 7, y - Math.sin(hoek) * 7],
      [x - Math.cos(hoek) * 15, y - Math.sin(hoek) * 15]
    ],
    2.4,
    2.8,
    mix(kl, [90, 60, 30], 0.6)
  );
}
const klauw = (c, P, kl, w) => {
  const [x, y] = P[P.length - 1],
    [u, v] = P[P.length - 2],
    h = Math.hypot(x - u, y - v),
    a = (x - u) / h,
    b = (y - v) / h;
  buis(
    c,
    [
      [x - a, y - b],
      [x + a * 5 - b, y + b * 5 + 2],
      [x + a * 5, y + b * 6 + 8]
    ],
    w * 0.52,
    0.5,
    kl.map(v => v * 0.35)
  );
  buis(c, P, w, w * 0.7, kl);
};
/** Een poot: loopbeen van de broek naar de tak, drie voortenen eroverheen, een achterteen. */
function poot(c, [x0, y0], [x1, y1], kl, w = 9, ver = 0) {
  const k = ver ? kl.map(v => v * 0.72) : kl;
  klauw(
    c,
    [
      [x1 + 2, y1 - 2],
      [x1 + 16, y1 - 3],
      [x1 + 27, y1 + 6]
    ],
    k,
    w * 0.8
  );
  for (const [dx, dy, e] of [
    [-34, 10, 18],
    [-26, 15, 24],
    [-13, 19, 27]
  ])
    klauw(
      c,
      [
        [x1, y1 - 3],
        [x1 + dx * 0.55, y1 - 4 + dy * 0.1],
        [x1 + dx, y1 + dy * 0.6],
        [x1 + dx - 2, y1 + e]
      ],
      k,
      w * 0.82
    );
  buis(
    c,
    [
      [x0, y0],
      [(x0 + x1) / 2 + 2, (y0 + y1) / 2],
      [x1, y1 - 2]
    ],
    w * 1.12,
    w * 0.92,
    k
  );
}
/** Alles bij elkaar: tak achter, vogel, poten. */
function plaatVan(id, kleed) {
  const S = SOORT[id].kleed[kleed],
    V = { ...SOORT[id], ...S.vorm }, // een kleed mag een eigen vorm hebben, zoals een kortere snavel
    k = document.createElement('canvas');
  k.width = W * K;
  k.height = H * K;
  const c = k.getContext('2d');
  c.scale(K, K);
  if (V.groot) {
    const [f, x, y] = V.groot; // hele plaat vergroot rond een punt
    c.translate(x, y);
    c.scale(f, f);
    c.translate(-x, -y);
  }
  if (V.draai) {
    const [h, x, y] = V.draai; // hele plaat gekanteld, bijvoorbeeld de boomklever met de kop omlaag
    c.translate(x, y);
    c.rotate((h * Math.PI) / 180);
    c.translate(-x, -y);
  }
  if (V.schuif) c.translate(...V.schuif);
  zaad = 5;
  V.zit(c);
  const kl = hex(S.poot || V.poot || '#555555');
  zaad = 9;
  if (V.voet) V.voet(c, kl, V);
  else {
    const [a, b] = V.poten;
    poot(c, ...b, kl, V.pootw || 9, 1);
    poot(c, ...a, kl, V.pootw || 9);
  }
  vogel(c, V, S);
  if (V.voor) {
    zaad = 11;
    V.voor(c);
  }
  return k;
}
