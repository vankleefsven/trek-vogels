// Lucht en schermen: levende achtergrond, menu, eerste beeld passend maken, meldingen.
'use strict';
/* ---------- toestand en tekenen ---------- */
let tab = 'leren',
  zoek = '',
  lijstF = 'gezien',
  ant = {},
  vraagNu = null,
  Q = null,
  blad = null,
  toastT;
const uit = (h, el = $('#app')) => {
  el.innerHTML = h;
};
const TABS = { leren: ['Leren', IC.reis], spotten: ['Spotten', IC.spot], lijst: ['Levenslijst', IC.lijst] };
function nav() {
  const n = $('#nav'),
    nu = tab === 'welke' ? 'spotten' : tab;
  if (!n.firstChild)
    n.innerHTML =
      '<i class="glij"></i>' +
      Object.entries(TABS)
        .map(([k, [t, i]]) => `<button data-a="tab" data-w="${k}">${i}<span>${t}</span></button>`)
        .join('');
  n.style.setProperty('--n', Object.keys(TABS).indexOf(nu));
  $$('button', n).forEach(b => {
    const k = b.dataset.w;
    k === nu ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
    $('em', b)?.remove();
    if (k === 'spotten' && D.nu) b.insertAdjacentHTML('beforeend', '<em aria-label="Je bent aan het spotten"></em>');
  });
}
// De lucht kleurt mee met de plek op de route: Friesland, Extremadura, Marokko, Senegal.
// Een vliegende grutto, elk beeld opnieuw getekend: arm en hand bewegen los van elkaar, de hand sleept na.
function tekenVogel(c, x, y, g, fase, kracht, helling = 0, soort = 'grutto') {
  const [L, K, rust] =
    soort === 'pelikaan'
      ? [1.22, 1.5, 0.02]
      : soort === 'flamingo'
        ? [0.98, 1.02, 0.16]
        : soort === 'kraan'
          ? [1.16, 1.16, 0.2]
          : soort === 'ara'
            ? [0.92, 1.1, 0.3]
            : soort === 'valk'
              ? [1.2, 0.86, 0.1]
              : [1, 1, 0.66];
  const S = Math.sin,
    C = Math.cos,
    ph = fase + 0.35 * S(fase),
    wip = -S(ph - 0.5) * 0.035 * kracht;
  const arm = 0.16 + (rust - 0.16) * (1 - kracht) + 0.62 * kracht * S(ph),
    hand = arm - 0.1 + 0.62 * kracht * S(ph - 1.05),
    vouw = 1 - 0.34 * kracht * Math.max(0, C(ph - 0.35)),
    yw = 0.5,
    pt = soort === 'valk' ? 0.86 : 0.42; // een valk zie je schuin van onderen
  const P = (px, h, z) => [px * K * C(yw) - z * S(yw) * 0.9, -(h * C(pt)) + z * S(pt) * 0.55];
  c.save();
  c.translate(x, y + wip * g);
  c.rotate(helling);
  c.scale(g, g);
  const a = c.globalAlpha;
  const vleugel = k => {
    const z1 = 0.37 * L * C(arm),
      h1 = 0.37 * L * S(arm),
      z2 = z1 + 0.62 * L * vouw * C(hand),
      h2 = h1 + 0.62 * L * vouw * S(hand),
      zm = z1 + 0.34 * L * vouw * C(hand),
      hm = h1 + 0.34 * L * vouw * S(hand),
      b = 0.03;
    const v = [
      P(0.17, b, k * 0.04),
      P(0.21, b + h1, k * z1),
      P(0.13 - 0.05 * vouw, b + hm, k * zm),
      P(-0.16 - 0.12 * (1 - vouw), b + h2, k * z2),
      P(-0.14, b + hm * 0.98, k * zm * 0.97),
      P(-0.13, b + h1 * 0.95, k * z1),
      P(-0.17, b - 0.01, k * 0.04)
    ];
    c.beginPath();
    c.moveTo(...v[0]);
    c.quadraticCurveTo(...P(0.23, b + h1 * 0.55, k * z1 * 0.6), ...v[1]);
    c.quadraticCurveTo(...v[2], ...v[3]);
    c.quadraticCurveTo(...v[4], ...v[5]);
    c.quadraticCurveTo(...P(-0.15, b + h1 * 0.5, k * z1 * 0.5), ...v[6]);
    c.closePath();
    c.fill();
  };
  c.globalAlpha = a * 0.72;
  vleugel(1);
  c.globalAlpha = a;
  if (soort === 'flamingo' || soort === 'kraan') {
    c.beginPath();
    c.moveTo(0.2, -0.06);
    c.bezierCurveTo(0.4, -0.05, 0.55, 0.03, 0.8, 0.005);
    c.bezierCurveTo(0.86, -0.02, 0.93, -0.01, 0.94, 0.03);
    c.lineTo(0.955, 0.085);
    c.lineTo(0.92, 0.09);
    c.lineTo(0.89, 0.045);
    c.bezierCurveTo(0.8, 0.05, 0.6, 0.075, 0.42, 0.025);
    c.bezierCurveTo(0.3, 0.01, 0.25, 0.06, 0.12, 0.08);
    c.bezierCurveTo(-0.05, 0.1, -0.2, 0.06, -0.3, 0.015);
    c.lineTo(-0.92, 0.045);
    c.lineTo(-1, 0.075);
    c.lineTo(-1, 0.03);
    c.lineTo(-0.92, 0.02);
    c.lineTo(-0.3, -0.02);
    c.bezierCurveTo(-0.15, -0.075, 0.05, -0.09, 0.2, -0.06);
    c.closePath();
    c.fill();
  } else if (soort === 'ara') {
    c.beginPath();
    c.moveTo(0.5, 0.075);
    c.bezierCurveTo(0.56, 0.02, 0.54, -0.07, 0.44, -0.085);
    c.bezierCurveTo(0.34, -0.1, 0.26, -0.075, 0.14, -0.085);
    c.bezierCurveTo(0, -0.095, -0.15, -0.075, -0.3, -0.035);
    c.quadraticCurveTo(-0.8, -0.03, -1.35, 0.035);
    c.quadraticCurveTo(-0.85, 0.035, -0.32, 0.045);
    c.bezierCurveTo(-0.15, 0.09, 0.05, 0.12, 0.2, 0.095);
    c.bezierCurveTo(0.32, 0.075, 0.38, 0.055, 0.44, 0.04);
    c.quadraticCurveTo(0.49, 0.04, 0.5, 0.075);
    c.closePath();
    c.fill();
  } else if (soort === 'valk') {
    c.beginPath();
    c.moveTo(0.46, 0.035);
    c.quadraticCurveTo(0.47, -0.03, 0.39, -0.055);
    c.bezierCurveTo(0.28, -0.085, 0.16, -0.085, 0, -0.07);
    c.bezierCurveTo(-0.14, -0.055, -0.25, -0.035, -0.36, -0.028);
    c.lineTo(-0.7, -0.055);
    c.lineTo(-0.73, 0.045);
    c.lineTo(-0.36, 0.035);
    c.bezierCurveTo(-0.2, 0.075, 0.02, 0.105, 0.17, 0.085);
    c.bezierCurveTo(0.29, 0.07, 0.36, 0.05, 0.42, 0.022);
    c.closePath();
    c.fill();
  } else if (soort === 'pelikaan') {
    c.beginPath();
    c.moveTo(0.86, 0.05);
    c.lineTo(0.46, -0.02);
    c.bezierCurveTo(0.44, -0.1, 0.34, -0.12, 0.28, -0.06);
    c.bezierCurveTo(0.18, -0.1, 0.05, -0.12, -0.1, -0.1);
    c.bezierCurveTo(-0.25, -0.075, -0.35, -0.04, -0.5, -0.025);
    c.lineTo(-0.5, 0.025);
    c.bezierCurveTo(-0.3, 0.09, -0.05, 0.15, 0.15, 0.125);
    c.bezierCurveTo(0.27, 0.11, 0.33, 0.1, 0.42, 0.075);
    c.bezierCurveTo(0.56, 0.11, 0.7, 0.09, 0.86, 0.05);
    c.closePath();
    c.fill();
  } else {
    c.beginPath();
    c.moveTo(0.93, 0.035);
    c.lineTo(0.5, -0.012);
    c.bezierCurveTo(0.47, -0.065, 0.39, -0.07, 0.35, -0.035);
    c.bezierCurveTo(0.24, -0.05, 0.1, -0.095, -0.08, -0.075);
    c.bezierCurveTo(-0.24, -0.055, -0.33, -0.03, -0.45, -0.03);
    c.lineTo(-0.6, -0.012);
    c.lineTo(-0.6, 0.012);
    c.lineTo(-0.44, 0.022);
    c.bezierCurveTo(-0.25, 0.075, -0.02, 0.11, 0.14, 0.085);
    c.bezierCurveTo(0.28, 0.06, 0.36, 0.035, 0.42, 0.035);
    c.bezierCurveTo(0.46, 0.035, 0.49, 0.025, 0.51, 0.012);
    c.closePath();
    c.fill();
  }
  vleugel(-1);
  c.restore();
}
// Het landschap onder de lucht: per stop twee lagen, heel vaag. 1600 breed, op een telefoon zie je het midden.
const PANORAMA = (() => {
  const W = 1600,
    H = 260,
    f = n => Math.round(n * 10) / 10,
    golf = (y, d, s, n = 16) => {
      let p = `M0 ${H}V${y}`;
      for (let i = 0; i <= n; i++) {
        const x = (i * W) / n,
          yy = y + Math.sin(i * 1.7 + s) * d + Math.sin(i * 0.63 + s * 2) * d * 0.8;
        p += i ? `S${f(x - W / n / 2)} ${f(yy)} ${f(x)} ${f(yy)}` : `L0 ${f(yy)}`;
      }
      return p + `V${H}Z`;
    };
  const boom = (x, y, s) =>
    `M${x - s * 0.06} ${y}l${s * 0.02} ${-s * 0.5}h${s * 0.09}l${s * 0.03} ${s * 0.5}zM${x - s * 0.55} ${y - s * 0.42}c${-s * 0.12} ${-s * 0.22} ${s * 0.1} ${-s * 0.42} ${s * 0.3} ${-s * 0.38}c${s * 0.1} ${-s * 0.2} ${s * 0.5} ${-s * 0.18} ${s * 0.56} ${s * 0.02}c${s * 0.26} ${-s * 0.02} ${s * 0.36} ${s * 0.24} ${s * 0.22} ${s * 0.38}c${-s * 0.3} ${s * 0.1} ${-s * 0.8} ${s * 0.1} ${-s * 1.08} ${-s * 0.02}z`;
  const acacia = (x, y, s) =>
    `M${x - s * 0.04} ${y}l${s * 0.01} ${-s * 0.45}l${-s * 0.34} ${-s * 0.34}l${s * 0.05} ${-s * 0.02}l${s * 0.31} ${s * 0.26}l${s * 0.03} ${-s * 0.3}h${s * 0.04}l${s * 0.03} ${s * 0.28}l${s * 0.3} ${-s * 0.25}l${s * 0.05} ${s * 0.03}l${-s * 0.35} ${s * 0.36}l${s * 0.01} ${s * 0.43}zM${x - s * 0.8} ${y - s * 0.74}c${s * 0.1} ${-s * 0.18} ${s * 0.5} ${-s * 0.27} ${s * 0.82} ${-s * 0.25}c${s * 0.36} ${-s * 0.02} ${s * 0.7} ${s * 0.08} ${s * 0.8} ${s * 0.24}c${-s * 0.4} ${s * 0.08} ${-s * 1.2} ${s * 0.09} ${-s * 1.62} ${s * 0.01}z`;
  const spar = (x, y, s) => {
    let p = `M${f(x - s * 0.03)} ${y}v${f(-s * 0.12)}`;
    for (let i = 0; i < 5; i++) p += `H${f(x - s * (0.2 - i * 0.034))}L${f(x - s * (0.075 - i * 0.012))} ${f(y - s * (0.12 + (i + 1) * 0.165))}`;
    p += `L${f(x)} ${f(y - s * 1.06)}`;
    for (let i = 4; i >= 0; i--)
      p += `L${f(x + s * (0.075 - i * 0.012))} ${f(y - s * (0.12 + (i + 1) * 0.165))}L${f(x + s * (0.2 - i * 0.034))} ${f(y - s * (0.12 + i * 0.165))}`;
    return p + `H${f(x + s * 0.03)}V${y}z`;
  };
  // een koolboom: kale stam met bollen van zwaardbladeren
  const koolboom = (x, y, s) => {
    let p = `M${f(x - s * 0.035)} ${y}L${f(x - s * 0.02)} ${f(y - s * 0.55)}l${f(-s * 0.2)} ${f(-s * 0.2)}l${f(s * 0.04)} ${f(-s * 0.02)}l${f(s * 0.18)} ${f(s * 0.14)}V${f(y - s * 0.86)}h${f(s * 0.04)}V${f(y - s * 0.6)}l${f(s * 0.17)} ${f(-s * 0.12)}l${f(s * 0.03)} ${f(s * 0.03)}l${f(-s * 0.2)} ${f(s * 0.17)}L${f(x + s * 0.035)} ${y}z`;
    for (const [dx, dy, r] of [
      [-0.2, 0.76, 0.2],
      [0, 0.92, 0.24],
      [0.2, 0.74, 0.19]
    ])
      for (let i = 0; i < 15; i++) {
        const a = -0.35 + (i / 14) * 3.84,
          X = x + dx * s,
          Y = y - dy * s,
          c = Math.cos(a) * r * s,
          d = -Math.sin(a) * r * s;
        p += `M${f(X - d * 0.09)} ${f(Y + c * 0.09)}L${f(X + c)} ${f(Y + d + Math.abs(c) * 0.18)}L${f(X + d * 0.09)} ${f(Y - c * 0.09)}z`;
      }
    return p;
  };
  const riet = (n, x0, x1, y, hoog, zaad) => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + ((x1 - x0) * (i + toeval(i + zaad))) / n,
        h = hoog * (0.55 + 0.45 * toeval(i * 3 + zaad)),
        b = (toeval(i * 7 + zaad) - 0.35) * h * 0.22;
      s += `<path style="--d:${f(-toeval(i + zaad * 2) * 5)}s;transform-origin:${f(x)}px ${y}px" d="M${f(x - 1)} ${y}Q${f(x)} ${f(y - h * 0.6)} ${f(x + b)} ${f(y - h)}l${f(h * 0.07)} ${f(-h * 0.12)}q${f(h * 0.03)} ${f(h * 0.12)} ${f(-h * 0.03)} ${f(h * 0.27)}Q${f(x + 1.2)} ${f(y - h * 0.45)} ${f(x + 1.2)} ${y}z"/>`;
    }
    return s;
  };
  const veel = (fn, l) => l.map(a => fn(...a)).join('');
  // een palm: gebogen stam (b is hoe scheef hij staat) en zeven bladeren
  const palm = (x, y, s, b) => {
    const tx = x + b,
      ty = y - s * 0.78;
    let p = `M${f(x - s * 0.035)} ${y}Q${f(x + b * 0.2)} ${f(y - s * 0.45)} ${f(tx - s * 0.015)} ${f(ty)}h${f(s * 0.03)}Q${f(x + b * 0.2 + s * 0.05)} ${f(y - s * 0.45)} ${f(x + s * 0.045)} ${y}z`;
    for (const [dx, dy, k] of [
      [-0.46, 0.16, -0.16],
      [-0.4, -0.06, -0.2],
      [-0.2, -0.24, -0.16],
      [0.06, -0.28, -0.12],
      [0.28, -0.2, -0.17],
      [0.43, -0.02, -0.2],
      [0.42, 0.2, -0.15]
    ])
      p += `M${f(tx)} ${f(ty)}Q${f(tx + dx * s * 0.45)} ${f(ty + dy * s * 0.5 + k * s)} ${f(tx + dx * s)} ${f(ty + dy * s)}Q${f(tx + dx * s * 0.5)} ${f(ty + dy * s * 0.5 + k * s * 0.35)} ${f(tx)} ${f(ty + s * 0.035)}z`;
    return p;
  };
  // een pol bamboe: gebogen stengels met hangende bladeren
  const bamboe = (x, y, s) => {
    let p = '';
    for (let i = 0; i < 6; i++) {
      const k = (i - 2.5) / 2.5,
        h = s * (1 - 0.22 * Math.abs(k) - 0.1 * (i % 2)),
        px = q => x + k * s * (0.05 + 0.46 * q * q),
        py = q => y - h * (q - 0.16 * q * q * q * Math.abs(k));
      p += `M${f(px(0) - s * 0.011)} ${y}Q${f(px(0.5) - s * 0.013)} ${f(py(0.55))} ${f(px(1))} ${f(py(1))}Q${f(px(0.5) + s * 0.013)} ${f(py(0.5))} ${f(px(0) + s * 0.014)} ${y}z`;
      for (let j = 0; j < 7; j++) {
        const q = 0.42 + j * 0.095,
          z = j % 2 ? 1 : -1,
          l = s * (0.2 - 0.012 * j);
        p += `M${f(px(q))} ${f(py(q))}q${f(z * l * 0.55)} ${f(-l * 0.12)} ${f(z * l)} ${f(l * 0.42)}q${f(-z * l * 0.6)} ${f(-l * 0.2)} ${f(-z * l)} ${f(-l * 0.42)}z`;
      }
    }
    return p;
  };
  // terp met kerkje en stelpboerderij; bergrand met steeneiken; kustduinen met arganbomen; lagune met acacia's
  const kerk = 'M905 128v-40l11-13 11 13v13h34l6 9v18zM700 128l10-13h8l14-20h24l14 20h8l8 13z';
  return {
    in: [
      `<path d="M0 ${H}V112C15 107 61 93 90 84C118 74 141 57 170 58C198 58 232 85 260 88C287 90 306 78 330 72C353 65 374 46 400 48C425 49 452 79 480 82C507 84 532 69 560 60C587 50 612 24 640 26C667 27 696 60 720 70C743 79 757 85 780 82C802 78 828 54 850 50C871 45 884 50 905 56C925 61 947 86 970 84C992 81 1019 50 1040 42C1060 33 1066 24 1090 32C1113 39 1152 78 1180 84C1207 89 1227 71 1250 66C1272 60 1284 46 1310 50C1335 53 1372 81 1400 86C1427 90 1447 77 1470 74C1492 70 1507 60 1530 64C1552 67 1588 90 1600 96V${H}Z"/>`,
      `<path d="M0 ${H}V150C130 132 240 158 380 146 500 134 600 150 690 158 780 164 850 150 960 142 1100 134 1200 156 1330 148 1430 140 1520 150 1600 144V${H}Z${veel(
        bamboe,
        [
          [650, 162, 96],
          [708, 164, 60],
          [950, 156, 84],
          [290, 158, 100],
          [360, 156, 64],
          [1230, 158, 96],
          [1300, 158, 62],
          [1470, 152, 86]
        ]
      )}${veel(boom, [
        [612, 160, 40],
        [1000, 150, 46],
        [1040, 150, 32],
        [430, 150, 44],
        [1380, 154, 42]
      ])}"/>` + riet(18, 740, 900, 172, 28, 4)
    ],
    za: [
      `<path d="M0 ${H}V122C90 112 160 116 240 104 300 94 330 110 400 108 470 106 520 104 566 92 590 84 598 62 612 44L624 41 660 43 700 40 742 42 786 40 802 44C814 60 826 82 850 90 872 78 884 62 900 60 916 66 930 88 960 98 1060 110 1140 104 1220 100 1300 90 1340 108 1420 110 1500 108 1550 114 1600 112V${H}Z"/>`,
      `<path d="${golf(152, 3, 3)}${veel(acacia, [
        [664, 156, 62],
        [950, 156, 78],
        [1012, 158, 40],
        [260, 156, 70],
        [345, 158, 42],
        [1240, 156, 74],
        [1330, 158, 44],
        [1480, 156, 62]
      ])}"/>` +
        riet(26, 690, 910, 168, 34, 5) +
        riet(24, 380, 600, 168, 36, 2) +
        riet(22, 1050, 1200, 168, 34, 8)
    ],
    ak: [
      `<path d="M0 ${H}V120L70 92 118 104 190 58 232 82 262 70 330 112 392 88 440 100 520 52 556 66 610 24 648 44 676 34 742 86 790 70 838 92 900 48 936 66 968 54 1040 104 1108 80 1160 96 1240 46 1282 68 1330 58 1410 106 1480 84 1600 116V${H}Z"/>`,
      `<path d="${golf(150, 5, 1)}${veel(spar, [
        [622, 154, 58],
        [642, 156, 42],
        [664, 156, 66],
        [690, 156, 36],
        [905, 152, 50],
        [930, 154, 72],
        [952, 154, 44],
        [985, 152, 58],
        [1012, 152, 34],
        [280, 154, 60],
        [310, 154, 44],
        [345, 154, 66],
        [1210, 154, 62],
        [1240, 154, 44],
        [1290, 154, 56],
        [1430, 154, 60]
      ])}"/>` + riet(22, 700, 900, 160, 26, 5)
    ],
    nz: [
      `<path d="M0 ${H}V104L80 70 130 86 210 40 270 76 330 62 420 100 500 60 548 78 600 38 640 56 690 20 730 52 770 40 850 88 920 58 968 74 1030 36 1090 78 1170 60 1260 98 1330 64 1390 84 1470 50 1600 102V${H}Z"/>`,
      `<path d="${golf(156, 4, 6)}${veel(koolboom, [
        [640, 158, 70],
        [682, 160, 46],
        [930, 158, 84],
        [975, 160, 54],
        [270, 158, 74],
        [330, 160, 50],
        [1240, 158, 78],
        [1300, 160, 48],
        [1450, 158, 66]
      ])}"/>` +
        riet(22, 700, 900, 166, 34, 3) +
        riet(18, 380, 560, 166, 34, 6) +
        riet(18, 1040, 1200, 166, 34, 9)
    ],
    on: [
      `<path d="${golf(96, 9, 3)}${veel(
        (x, s) => boom(x, 104, s),
        [
          [610, 34],
          [652, 44],
          [700, 36],
          [742, 26],
          [905, 30],
          [944, 46],
          [992, 38],
          [250, 40],
          [300, 30],
          [410, 44],
          [1190, 42],
          [1250, 32],
          [1330, 46],
          [1450, 36]
        ]
      )}"/>`,
      `<path d="${golf(154, 3, 2)}${veel(spar, [
        [628, 158, 74],
        [652, 160, 50],
        [676, 158, 88],
        [702, 160, 44],
        [930, 158, 66],
        [956, 158, 92],
        [984, 160, 56],
        [240, 158, 80],
        [275, 160, 54],
        [1230, 158, 84],
        [1262, 160, 58],
        [1420, 158, 72]
      ])}"/>` +
        riet(20, 720, 900, 168, 40, 4) +
        riet(20, 330, 560, 168, 44, 8) +
        riet(20, 1040, 1200, 168, 42, 2)
    ],
    cr: [
      `<path d="M0 ${H}V112C120 96 220 108 330 98 430 90 500 96 590 84L706 34q10-9 20-6 8-5 16-1 10 0 17 7L880 86c90 10 160 0 250 10s180-6 270 6 140-4 200 6V${H}Z"/>`,
      `<path d="${golf(150, 6, 7)}${veel(palm, [
        [628, 158, 96, 12],
        [672, 160, 62, -8],
        [940, 158, 110, -14],
        [990, 160, 70, 10],
        [260, 158, 100, 14],
        [330, 160, 66, -8],
        [1230, 158, 104, 12],
        [1290, 160, 70, -10],
        [1460, 158, 92, 10]
      ])}"/>` +
        riet(18, 700, 900, 168, 30, 6) +
        riet(18, 380, 580, 168, 32, 3) +
        riet(18, 1050, 1200, 168, 30, 9)
    ],
    n: [
      `<path d="${golf(127, 1.5, 1)}${kerk}${veel(
        (x, s) => boom(x, 128, s),
        [
          [640, 20],
          [662, 26],
          [684, 19],
          [985, 24],
          [1004, 18],
          [330, 24],
          [352, 18],
          [1290, 26],
          [1316, 20]
        ]
      )}"/>`,
      `<path d="${golf(160, 3, 4)}"/>` +
        riet(26, 560, 760, 170, 74, 3) +
        riet(20, 900, 1060, 170, 62, 9) +
        riet(30, 60, 420, 170, 60, 5) +
        riet(30, 1180, 1560, 170, 64, 7)
    ],
    e: [
      `<path d="M0 ${H}V96L90 82 170 98 300 58 372 84 452 70 560 104 648 72 700 50 742 66 790 62 850 96 930 80 1010 102 1120 66 1190 88 1290 60 1400 92 1500 78 1600 98V${H}Z"/>`,
      `<path d="${golf(142, 9, 2)}${veel(
        (x, y, s) => boom(x, y, s),
        [
          [628, 146, 40],
          [700, 150, 27],
          [925, 144, 46],
          [985, 150, 30],
          [300, 146, 44],
          [430, 150, 30],
          [1220, 146, 42],
          [1360, 150, 34],
          [1480, 146, 46]
        ]
      )}"/>`
    ],
    m: [
      `<path d="M0 ${H}V112C120 96 210 100 330 78S520 104 640 92 800 62 900 84s210 20 320 0 260 0 380 18V${H}Z"/>`,
      `<path d="M0 ${H}V150C140 128 260 160 400 148S620 122 760 146s180 6 300-8 200 26 320 12 140-8 220-2V${H}Z${veel(
        (x, y, s) => boom(x, y, s),
        [
          [642, 136, 34],
          [948, 146, 40],
          [1015, 142, 26],
          [260, 152, 38],
          [1300, 152, 38]
        ]
      )}"/>` +
        riet(12, 700, 800, 150, 26, 2) +
        riet(12, 860, 930, 150, 24, 8)
    ],
    s: [
      `<path d="${golf(124, 1.5, 3)}${veel(
        (x, s) => acacia(x, 126, s),
        [
          [655, 40],
          [735, 26],
          [940, 48],
          [1010, 28],
          [250, 44],
          [420, 30],
          [1230, 46],
          [1420, 34]
        ]
      )}"/>`,
      `<path d="${golf(162, 2, 5)}"/>` +
        riet(22, 560, 690, 172, 60, 4) +
        riet(24, 880, 1060, 172, 70, 6) +
        riet(30, 60, 420, 172, 60, 2) +
        riet(30, 1180, 1560, 172, 62, 8)
    ]
  };
})();
const maanstand = (d = new Date()) => ((((d - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853) % 1) + 1) % 1;
function landschap() {
  const p = maanstand(),
    r = 30,
    k = Math.cos(p * 2 * Math.PI) * r,
    was = p < 0.5,
    u = new Date(),
    uur = u.getHours() + u.getMinutes() / 60,
    dag = Math.min(1, Math.max(0, (uur - 7) / 12));
  // de maan staat zoals hij vandaag echt staat, de zon waar hij rond dit uur hoort
  const maan = `M32 2A${r} ${r} 0 0 ${was ? 1 : 0} 32 62A${f1(Math.abs(k))} ${r} 0 0 ${was ? (k > 0 ? 0 : 1) : k > 0 ? 1 : 0} 32 2Z`;
  $('#lucht').insertAdjacentHTML(
    'beforeend',
    `<b class="zon" style="--x:${Math.round(12 + dag * 76)}%;--y:${Math.round(58 - Math.sin(dag * Math.PI) * 30)}%"></b><svg class="maan" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" opacity=".14"/><path d="${maan}"/><g fill="#5d5a44" opacity=".15"><circle cx="23" cy="22" r="8"/><circle cx="37" cy="19" r="6"/><circle cx="17" cy="35" r="7"/><circle cx="42" cy="28" r="4.500"/><circle cx="27" cy="33" r="4"/></g></svg>${Object.entries(
      PANORAMA
    )
      .map(
        ([s, l]) =>
          `<div class="land" data-r="${s}">${l.map((x, i) => `<svg class="l${i}" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice">${x}</svg>`).join('')}</div>`
      )
      .join('')}${zwerm()}`
  );
}
const f1 = n => Math.round(n * 10) / 10;
function toeval(n) {
  const x = Math.sin(n * 127.1) * 43758.5;
  return x - Math.floor(x);
}
// Elke stop heeft zijn eigen lucht. Alles volgt de klok en houdt geen stand bij, dus het vliegt door als het scherm wisselt.
const zwerm = (kl = '') => `<canvas class="zwerm ${kl}" aria-hidden="true"></canvas>`,
  zacht = (a, b, x) => {
    x = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
// Tik je op de lucht, dan wijken de vogels even uit.
let TIK = null,
  OPVLUCHT = -9;
addEventListener(
  'pointerdown',
  e => {
    TIK = { x: e.clientX, y: e.clientY, t: performance.now() / 1000 };
  },
  { passive: true }
);
function wijk(x, y, t, ver = 130) {
  if (!TIK) return [0, 0, 0];
  const d = t - TIK.t;
  if (d > 5 || d < 0) return [0, 0, 0];
  const dx = x - TIK.x,
    dy = y - TIK.y,
    r = Math.hypot(dx, dy) || 1,
    s = Math.exp(-((r / ver) ** 2)) * (1 - Math.exp(-d * 7)) * Math.exp(-d * 1.15);
  return [(dx / r) * s * 74, (dy / r) * s * 62 - s * 16, s];
}
// Een troep in linie. grutto: V; flamingo: golvend lint; pelikaan: om de beurt een paar slagen, dan zweven.
const AARD = {
  grutto: { gang: 1.15, slag: 13.5, stap: 1.62 },
  flamingo: { gang: 0.95, slag: 9.5, stap: 1.75 },
  pelikaan: { gang: 0.8, slag: 6.2, stap: 2.05 },
  kraan: { gang: 0.95, slag: 6.6, stap: 1.7 }
};
function troep(c, w, h, t, g, n, zaad, alfa, soort = 'grutto', pauze = 5) {
  const A = AARD[soort],
    v = g * A.gang + 10,
    lint = soort !== 'grutto',
    lang = lint ? n * g * A.stap : n * g * 0.95,
    duur = (w + lang + g * 2) / v,
    k = Math.floor(t / (duur + pauze)),
    p = t - k * (duur + pauze);
  if (p > duur) return;
  const kop = -g + p * v,
    y0 = h * (0.16 + 0.5 * toeval(k + zaad)) - (p / duur) * h * 0.07;
  for (let i = 0; i < n; i++) {
    const rang = lint ? i : Math.ceil(i / 2),
      kant = lint ? 0.16 : i % 2 ? 1 : -0.72,
      x = kop - rang * g * A.stap - toeval(i + zaad) * g * 0.4 + Math.sin(t * 0.31 + i * 2.1) * g * 0.16;
    if (x < -g * 1.4 || x > w + g * 1.4) continue;
    const y = y0 + kant * rang * g * 0.5 + (lint ? Math.sin(i * 0.55 - t * 0.8) * g * 0.34 : Math.sin(t * 0.43 + i * 1.3) * g * 0.12),
      [ux, uy, s] = wijk(x, y, t);
    let f = t * A.slag * (1 + 0.05 * Math.sin(i * 5)) + i * 1.9,
      kr = 0.78 + 0.2 * Math.sin(t * 0.37 + i);
    if (soort === 'pelikaan') {
      const b = (((t - i * 0.42) % 7.5) + 7.5) % 7.5;
      kr = zacht(0, 0.5, b) * (1 - zacht(2.6, 3.4, b));
      f = b * A.slag;
      kr = Math.max(kr, s);
    }
    c.globalAlpha = alfa;
    tekenVogel(
      c,
      x + ux,
      y + uy,
      g * (0.93 + toeval(i * 3 + zaad) * 0.14),
      f + s * 3,
      Math.min(1, kr + s * 0.4),
      -0.05 + 0.03 * Math.sin(t * 0.5 + i) - s * 0.25,
      soort
    );
  }
}
// Bonte strandlopers boven het wad: een wolk die rekt, vouwt en oplicht als ze samen draaien.
function strandlopers(c, w, h, t, alfa, n = 190) {
  const br = Math.min(w, 720),
    mx = w * 0.5 + Math.sin(t * 0.11) * w * 0.34 + Math.sin(t * 0.27 + 1) * w * 0.08,
    my = h * 0.44 + Math.sin(t * 0.17 + 2) * h * 0.17,
    rek = 1 + 0.55 * Math.sin(t * 0.23),
    B = br * 0.185 * rek,
    H = (br * 0.1) / Math.sqrt(rek),
    dr = 0.5 * Math.sin(t * 0.19);
  const plaats = (i, t) => {
    const a = toeval(i) * 6.283,
      r = Math.sqrt(toeval(i + 0.37)),
      z = toeval(i + 0.71) * 2 - 1;
    let u = Math.cos(a + t * 0.35) * r,
      v = Math.sin(a + t * 0.35) * r;
    u += 0.34 * Math.sin(v * 2.6 + t * 0.9) + 0.12 * Math.sin(z * 5 + t * 1.7);
    v += 0.46 * Math.sin(u * 2.1 - t * 0.75) + 0.2 * Math.cos(z * 4 + t * 1.1);
    const x = u * B,
      y = v * H + z * H * 0.3;
    return [mx + x * Math.cos(dr) - y * Math.sin(dr), my + x * Math.sin(dr) + y * Math.cos(dr), z];
  };
  for (let i = 0; i < n; i++) {
    const [x, y, z] = plaats(i, t),
      [x2, y2] = plaats(i, t + 0.06),
      [ux, uy] = wijk(x, y, t, 120),
      licht = Math.sin(((x - mx) / B) * 2.4 + ((y - my) / H) * 1.1 - t * 1.9),
      g = 3.7 + z,
      ri = Math.atan2(y2 - y, x2 - x + 0.35),
      sl = Math.sin(t * 26 + i * 2.3) * g * 0.55;
    c.globalAlpha = alfa * (0.42 + 0.58 * zacht(-0.5, 0.8, licht)) * (0.75 + 0.25 * z);
    c.save();
    c.translate(x + ux, y + uy);
    c.rotate(ri);
    c.beginPath();
    c.moveTo(g * 0.95, 0);
    c.lineTo(0, -g * 0.18);
    c.lineTo(-g * 0.35, -g * 0.35 - sl);
    c.lineTo(-g * 0.12, g * 0.06);
    c.lineTo(-g * 0.9, g * 0.05);
    c.closePath();
    c.fill();
    c.restore();
  }
}
// Een vale gier op een thermiekbel, schuin van onderen: brede vleugels in een vlakke V, gespreide vingers, korte staart.
const GIER = [
  [0.2, 0],
  [0.17, 0.07],
  [0.23, 0.2],
  [0.26, 0.42],
  [0.2, 0.62],
  [0.23, 0.8],
  [0.17, 0.79],
  [0.17, 0.93],
  [0.1, 0.86],
  [0.08, 1],
  [0.02, 0.88],
  [-0.03, 0.98],
  [-0.06, 0.84],
  [-0.12, 0.89],
  [-0.13, 0.72],
  [-0.2, 0.5],
  [-0.23, 0.28],
  [-0.16, 0.1],
  [-0.33, 0.09],
  [-0.36, 0]
];
function tekenGier(c, x, y, g, koers, hel) {
  const K = Math.cos(koers),
    S = Math.sin(koers),
    P = (f, z) => {
      const op = 0.24 * Math.abs(z) ** 1.4 + z * hel,
        q = f * 0.86;
      return [(q * K - z * S) * g, ((q * S + z * K) * 0.5 - op * 0.86) * g];
    };
  c.save();
  c.translate(x, y);
  c.beginPath();
  GIER.forEach(([f, z], i) => {
    const p = P(f, z);
    i ? c.lineTo(...p) : c.moveTo(...p);
  });
  for (let i = GIER.length - 2; i > 0; i--) c.lineTo(...P(GIER[i][0], -GIER[i][1]));
  c.closePath();
  c.fill();
  c.beginPath();
  c.ellipse(...P(0.235, 0), g * 0.065, g * 0.055, 0, 0, 7);
  c.fill();
  c.restore();
}
function gieren(c, w, h, t, alfa, g = 24, n = 5) {
  const T = 52,
    O = 33;
  for (let i = 0; i < n; i++) {
    const tt = t + 18 - i * 2.7,
      k = Math.floor(tt / T),
      p0 = tt - k * T,
      ri = toeval(k) > 0.5 ? 1 : -1,
      R = Math.min(w, 620) * 0.13 * (1 + 0.45 * toeval(i + k * 7)),
      cx = w * (0.3 + 0.4 * toeval(k * 3 + 1));
    const pl = p => {
      const q = p < O ? p : O + (1 - Math.exp(-(p - O) * 0.7)) / 0.7,
        a = q * 0.46 + i * 1.35,
        weg = Math.max(0, p - O);
      return [
        cx - w * 1.1 * Math.exp(-p / 2.6) * ri + Math.cos(a) * R * ri + ri * weg * weg * 2.6 + Math.sin(p * 0.1) * w * 0.05,
        Math.sin(a) * R,
        h * (0.72 - 0.36 * zacht(0, O + 4, p)) + weg * weg * 0.28 + i * 5
      ];
    };
    const [X, Z, Y] = pl(p0),
      [X2, Z2] = pl(p0 + 0.08),
      x = X,
      y = Y + Z * 0.46;
    if (x < -60 || x > w + 60) continue;
    const [ux, uy, s] = wijk(x, y, t);
    c.globalAlpha = alfa * zacht(0, 2, p0);
    tekenGier(
      c,
      x + ux,
      y + uy,
      g * (0.86 + 0.24 * toeval(i + 3)),
      Math.atan2(Z2 - Z, X2 - X),
      (p0 < O + 2 ? 0.42 : 0.42 * Math.exp(-(p0 - O - 2))) * ri + s * 0.3
    );
  }
}
// wat er per streek vliegt; in een les kleiner en stiller
// Albatrossen boven zee: omhoog tegen de wind in, omlaag met de wind mee, zonder een vleugelslag.
function albatrossen(c, w, h, t, alfa, g = 44, n = 3) {
  for (let i = 0; i < n; i++) {
    const T = 34 + i * 7,
      tt = t + i * 13.7,
      k = Math.floor(tt / T),
      p = (tt - k * T) / T,
      ri = toeval(k * 5 + i) > 0.5 ? 1 : -1,
      gr = g * [1, 0.62, 0.4][i % 3],
      fase = tt * (0.95 - i * 0.08),
      x = ri > 0 ? -gr * 2 + p * (w + gr * 4) : w + gr * 2 - p * (w + gr * 4),
      y = h * (0.5 + 0.16 * toeval(k + i * 3)) - Math.sin(fase) * h * 0.085,
      [ux, uy, s] = wijk(x, y, t),
      kant = Math.cos(fase) * 1.05 * ri + s * 0.5;
    c.save();
    c.translate(x + ux, y + uy);
    c.rotate(kant);
    c.scale(gr, gr);
    c.globalAlpha = alfa * (i ? 0.75 : 1);
    c.beginPath();
    for (const z of [1, -1]) {
      c.moveTo(0, -0.05);
      c.bezierCurveTo(z * 0.3, -0.13, z * 0.46, -0.16, z * 0.6, -0.12);
      c.quadraticCurveTo(z * 1.05, -0.03, z * 1.42, 0.13);
      c.quadraticCurveTo(z * 1.0, 0.03, z * 0.58, -0.045);
      c.quadraticCurveTo(z * 0.3, -0.03, 0, 0.06);
      c.closePath();
    }
    c.fill();
    c.beginPath();
    c.ellipse(0, 0.01, 0.1, 0.085, 0, 0, 7);
    c.fill();
    c.restore();
  }
}
// Kolibries: hangen stil bij een onzichtbare bloem, deinen wat, en schieten dan ineens weg.
function tekenKolibrie(c, x, y, g, t, vaart, ri) {
  const a = c.globalAlpha;
  c.save();
  c.translate(x, y);
  c.scale(ri * g, g);
  c.rotate(-0.62 + vaart * 0.5);
  // de vleugels gaan te snel voor het oog: je ziet een waas in de vorm van een waaier, met daarin de slag zelf
  for (const [r, z] of [
    [-2.0, 1],
    [-2.6, 0.6]
  ]) {
    const slag = Math.sin(t * 41 + r);
    c.save();
    c.translate(0.08, -0.05);
    c.rotate(r + 0.45);
    c.globalAlpha = a * z * 0.32;
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(0.35, -0.42, 0.72, -0.56, 0.84, -0.4);
    c.quadraticCurveTo(0.98, 0, 0.84, 0.4);
    c.bezierCurveTo(0.72, 0.56, 0.35, 0.42, 0, 0);
    c.fill();
    c.rotate(slag * 0.42);
    c.globalAlpha = a * z * 0.6;
    c.beginPath();
    c.moveTo(0, -0.05);
    c.bezierCurveTo(0.3, -0.17, 0.62, -0.13, 0.9, 0.02);
    c.bezierCurveTo(0.55, 0.1, 0.25, 0.1, 0, 0.05);
    c.fill();
    c.restore();
  }
  c.globalAlpha = a;
  c.beginPath();
  c.moveTo(1.02, -0.03);
  c.lineTo(0.5, -0.1);
  c.bezierCurveTo(0.47, -0.21, 0.3, -0.24, 0.22, -0.13);
  c.bezierCurveTo(0.08, -0.13, -0.12, -0.12, -0.3, -0.03);
  c.lineTo(-0.78, 0.01);
  c.lineTo(-0.7, 0.07);
  c.lineTo(-0.8, 0.13);
  c.lineTo(-0.3, 0.08);
  c.bezierCurveTo(-0.1, 0.17, 0.12, 0.15, 0.24, 0.05);
  c.bezierCurveTo(0.36, 0.05, 0.46, 0.0, 0.5, -0.055);
  c.closePath();
  c.fill();
  c.restore();
}
function kolibries(c, w, h, t, alfa, g = 24, n = 2) {
  for (let i = 0; i < n; i++) {
    const D = 3.1 + i * 0.7,
      tt = t + i * 9.3,
      k = Math.floor(tt / D),
      p = tt - k * D,
      // elke vijfde plek ligt buiten beeld, dan is het even stil
      plek = j => {
        const r = toeval(j * 3 + i * 17);
        return j % 5 === 4 ? [r > 0.5 ? w + g * 3 : -g * 3, h * 0.3] : [w * (0.08 + 0.84 * r), h * (0.2 + 0.52 * toeval(j * 7 + i * 5 + 2))];
      },
      [x1, y1] = plek(k),
      [x2, y2] = plek(k + 1),
      reis = 0.5,
      q = Math.max(0, (p - D + reis) / reis),
      e = q * q * (3 - 2 * q),
      stil = 1 - q,
      x = x1 + (x2 - x1) * e + Math.sin(tt * 1.7 + i) * 5 * stil,
      y = y1 + (y2 - y1) * e - Math.sin(Math.PI * e) * 16 + Math.sin(tt * 2.9 + i * 2) * 4 * stil,
      [ux, uy] = wijk(x, y, t),
      [x0] = plek(k - 1),
      // na aankomst kijkt hij eerst nog even dezelfde kant op en draait dan om
      draai = Math.min(1, Math.max(0, (p - 1.1) / 0.25)),
      ri = (x1 >= x0 ? 1 : -1) * (1 - draai) + (x2 >= x1 ? 1 : -1) * draai;
    c.globalAlpha = alfa * (i ? 0.75 : 1);
    tekenKolibrie(c, x + ux, y + uy, g * (i ? 0.72 : 1), tt, Math.sin(Math.PI * q), Math.abs(ri) < 0.12 ? 0.12 : ri);
  }
}
// Ara's vliegen per paar, vlak naast elkaar, met vlugge ondiepe slagen
function aras(c, w, h, t, alfa, g = 34) {
  for (let i = 0; i < 2; i++) {
    const T = 17 + i * 6,
      tt = t + i * 8.4 + 3,
      k = Math.floor(tt / T),
      p = ((tt - k * T) / T) * 1.5,
      ri = toeval(k * 3 + i) > 0.5 ? 1 : -1,
      gr = g * (i ? 0.55 : 1),
      y0 = h * (0.24 + 0.36 * toeval(k * 5 + i));
    if (p > 1) continue;
    for (let j = 0; j < 2; j++) {
      const x = -gr * 3 + p * (w + gr * 7) - j * gr * 1.35,
        y = y0 - p * h * 0.09 + Math.sin(tt * 0.9 + j) * 5 + j * gr * 0.5,
        X = ri > 0 ? x : w - x,
        [ux, uy, s] = wijk(X, y, t);
      c.save();
      c.globalAlpha = alfa * (i ? 0.65 : 1);
      c.translate(X + ux, y + uy);
      c.scale(ri, 1);
      tekenVogel(c, 0, 0, gr, tt * 13 + j * 1.9, 0.72, -0.07 + s * 0.3, 'ara');
      c.restore();
    }
  }
}
// Amoervalken jagen in de schemering met honderden op insecten: los door elkaar, zweven, een paar slagen, een bocht.
function valken(c, w, h, t, alfa, g = 24, n = 9) {
  const T = 46,
    gang = (tt, i) => {
      const p = (tt % T) / T,
        r = 0.5 + toeval(i * 3 + 1),
        b = Math.min(w, 700);
      return [
        -g * 4 + p * (w + g * 8) + Math.sin(tt * 0.42 * r + i * 2.1) * b * 0.2 + Math.sin(tt * 0.9 * r + i) * b * 0.05,
        h * (0.16 + 0.44 * toeval(i * 5 + 2)) + Math.cos(tt * 0.5 * r + i * 1.3) * h * 0.075 - Math.sin(tt * 1.1 * r + i) * h * 0.02
      ];
    };
  for (let i = 0; i < n; i++) {
    const tt = t + 11 + (i % 3) * 15.3 + i * 0.7,
      [x, y] = gang(tt, i),
      [x2, y2] = gang(tt + 0.12, i),
      gr = g * [1, 0.66, 0.44][i % 3] * (0.9 + 0.2 * toeval(i)),
      dx = (x2 - x) / 0.12,
      ri = Math.max(-1, Math.min(1, dx / 14)),
      slag = zacht(0.1, 0.6, Math.sin(tt * 1.1 + i * 2.4)),
      [ux, uy, s] = wijk(x, y, t);
    if (x < -gr * 3 || x > w + gr * 3 || x2 < x - w / 2) continue;
    c.save();
    c.globalAlpha = alfa * [1, 0.8, 0.62][i % 3];
    c.translate(x + ux, y + uy);
    c.scale(Math.abs(ri) < 0.14 ? 0.14 : ri, 1);
    tekenVogel(c, 0, 0, gr, tt * 15 + i, 0.12 + 0.78 * slag, Math.max(-0.4, Math.min(0.4, (y2 - y) / 0.12 / 70)) + s * 0.3, 'valk');
    c.restore();
  }
}
const LUCHT = {
  in(c, w, h, t, q) {
    valken(c, w, h, t, q ? 0.14 : 0.23, w > 700 ? 40 : q ? 23 : 30, q ? 6 : 14);
  },
  za(c, w, h, t, q) {
    troep(c, w, h, t + 13, w > 700 ? 46 : q ? 28 : 35, q ? 4 : 6, 7, q ? 0.13 : 0.19, 'kraan', 7);
    if (!q) valken(c, w, h * 0.8, t + 20, 0.14, w > 700 ? 24 : 18, 6);
  },
  on(c, w, h, t, q) {
    kolibries(c, w, h, t, q ? 0.15 : 0.24, w > 700 ? 36 : q ? 21 : 28, q ? 1 : 2);
    if (!q) troep(c, w, h * 0.6, t + 21, 16, 9, 9, 0.1, 'kraan', 12);
  },
  cr(c, w, h, t, q) {
    aras(c, w, h, t, q ? 0.14 : 0.22, w > 700 ? 46 : q ? 27 : 36);
    if (!q) kolibries(c, w, h, t + 5, 0.16, w > 700 ? 24 : 18, 1);
  },
  ak(c, w, h, t, q) {
    troep(c, w, h, t + 13, w > 700 ? 44 : q ? 27 : 34, q ? 5 : 8, 5, q ? 0.13 : 0.19, 'kraan', 6);
    if (!q) troep(c, w, h * 0.7, t + 47, 17, 9, 12, 0.11, 'kraan', 9);
  },
  nz(c, w, h, t, q) {
    albatrossen(c, w, h, t, q ? 0.13 : 0.2, w > 700 ? 62 : q ? 36 : 48, q ? 2 : 3);
    if (!q) troep(c, w, h * 0.6, t + 8, 20, 9, 14, 0.12, 'grutto', 11);
  },
  n(c, w, h, t, q) {
    if (q) troep(c, w, h * 0.8, t + 9, 30, 7, 1, 0.12);
    else {
      strandlopers(c, w, h, t, 0.5, w > 700 ? 380 : 260);
      troep(c, w, h * 0.7, t + 4, w > 700 ? 40 : 30, 7, 1, 0.13, 'grutto', 14);
    }
  },
  e(c, w, h, t, q) {
    gieren(c, w, h, t, q ? 0.13 : 0.2, w > 700 ? 34 : q ? 20 : 25, q ? 3 : 5);
  },
  m(c, w, h, t, q) {
    troep(c, w, h, t + 13, w > 700 ? 42 : q ? 26 : 33, q ? 6 : 9, 4, q ? 0.13 : 0.19, 'flamingo', 6);
    if (!q) troep(c, w, h * 0.7, t + 40, 15, 8, 8, 0.11, 'flamingo', 9);
  },
  s(c, w, h, t, q) {
    troep(c, w, h, t + 13, w > 700 ? 46 : q ? 28 : 37, q ? 4 : 6, 6, q ? 0.13 : 0.19, 'pelikaan', 6);
    if (!q) troep(c, w, h * 0.7, t + 50, 17, 7, 3, 0.11, 'pelikaan', 9);
  }
};
// een goed antwoord: een groepje vliegt op uit het gras
function opvlucht(c, w, h, d, soort) {
  if (d < 0 || d > 3.4) return;
  for (let i = 0; i < 6; i++) {
    const p = d - i * 0.09;
    if (p < 0) continue;
    const g = 23 + toeval(i + 5) * 9,
      x = w * (0.02 + 0.1 * i) + p * (70 + 30 * p) + Math.sin(i * 4) * 8,
      y = h * 0.8 - p * (150 + 26 * toeval(i)) - ((14 * i) % 31);
    c.globalAlpha = 0.24 * zacht(0, 0.25, p) * (1 - zacht(2.2, 3.2, p));
    tekenVogel(c, x, y, g, p * 19 + i, 1, -0.5 * Math.exp(-p * 0.7) - 0.08, soort);
  }
}
function maat(e) {
  const w = e.clientWidth,
    h = e.clientHeight,
    d = Math.min(2, devicePixelRatio || 1),
    c = e.getContext('2d');
  if (e.width !== Math.round(w * d) || e.height !== Math.round(h * d)) {
    e.width = Math.round(w * d);
    e.height = Math.round(h * d);
  }
  c.setTransform(d, 0, 0, d, 0, 0);
  c.clearRect(0, 0, w, h);
  if (!e.kl || performance.now() - e.kl[1] > 900) e.kl = [getComputedStyle(e).color, performance.now()];
  c.fillStyle = e.kl[0];
  return [c, w, h];
}
let STREEK = { nu: '', t: 0 },
  vorigY = 0,
  waai = 0,
  vorigB = 0,
  druk = 0,
  beurt = 0;
// Komt het toestel niet mee, dan gaat scrollen voor: de lucht tekent dan om het andere beeld.
function vlieg(nu) {
  druk += (Math.min(60, nu - vorigB) - druk) * 0.08;
  vorigB = nu;
  if (++beurt % (druk > 23 ? 2 : 1) === 0) teken(nu);
  if (!document.hidden) requestAnimationFrame(vlieg);
  else document.addEventListener('visibilitychange', () => requestAnimationFrame(vlieg), { once: true });
}
function teken(nu) {
  const t = nu / 1000,
    q = $('#laag .zwerm'),
    e = q || ($('.vel.groots') ? null : $('#lucht .zwerm'));
  if (e && !rustig()) {
    const [c, w, h] = maat(e);
    if (w) {
      e.t0 ??= t;
      if (e.classList.contains('feest')) {
        troep(c, w, h * 0.62, t - e.t0 + (w < 500 ? 0 : 3), 44, 11, 3, 0.34);
        troep(c, w, h, t - e.t0 + 4, 20, 9, 8, 0.2);
      } else {
        const s = LUCHT[document.body.dataset.th] ? document.body.dataset.th : 'n';
        if (STREEK.nu !== s) STREEK = { was: STREEK.nu, nu: s, t };
        const d = t - STREEK.t,
          wis = STREEK.was && d < 0.6;
        const y = scrollY;
        waai += ((y - vorigY) * 0.9 - waai) * 0.12;
        vorigY = y;
        c.save();
        c.translate(0, -Math.max(-40, Math.min(40, waai)));
        e.style.opacity = wis ? 1 - d / 0.6 : Math.min(1, STREEK.was ? (d - 0.6) / 1.2 : 1);
        LUCHT[wis ? STREEK.was : s](c, w, h, t, !!q);
        c.restore();
        if (q) opvlucht(c, w, h, t - OPVLUCHT, { m: 'flamingo', s: 'pelikaan', ak: 'kraan', cr: 'ara', in: 'valk', za: 'kraan' }[s] || 'grutto');
      }
    }
  }
  for (const v of $$('.vogeltje')) {
    v.t0 ??= t;
    const [c, w, h] = maat(v),
      a = t - v.t0,
      stil = rustig(),
      rem = Math.min(1, Math.max(0, (a - 1) / 0.7)),
      slag = 1 - rem * (1 - Math.max(0, Math.sin(a * 0.8 - 2)) ** 3 * 0.7);
    tekenVogel(c, w * 0.46, h * 0.56, w * 0.72, stil ? 1.3 : a * 17 - rem * a * 4, stil ? 1 : 0.2 + 0.8 * slag, -0.06);
  }
}
const rustig = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
// blokken onder de vouw komen op als je er bij bent
let KIJK;
function verschijn(doos, wortel = null) {
  KIJK?.disconnect();
  if (rustig() || !self.IntersectionObserver) return;
  KIJK = new IntersectionObserver(
    l => {
      for (const e of l)
        if (e.isIntersecting) {
          e.target.classList.remove('wacht');
          KIJK.unobserve(e.target);
        }
    },
    { root: wortel, rootMargin: '0px 0px -4% 0px' }
  );
  const h = innerHeight;
  for (const e of $$('.blok,.kern,.tegels button,.stopkop,.langs,.uitjes li,.rol,.feitrol li,.spiek>li,.rijen>li', doos)) {
    if (e.getBoundingClientRect().top > h) {
      e.classList.add('wacht');
      KIJK.observe(e);
    }
  }
}
// een nieuwe vogel vliegt naar je levenslijst
function vliegNaar(w) {
  const b = $(`[data-a=vink][data-w="${w}"]`),
    im = b?.closest('li')?.querySelector('img') || $('.galerij img'),
    doel = $('#nav [data-w=lijst]');
  if (!im || !doel || rustig() || !im.animate) return;
  const a = im.getBoundingClientRect(),
    z = doel.getBoundingClientRect(),
    k = im.cloneNode(),
    g = Math.min(a.width, 130);
  k.className = 'vliegt';
  k.style.cssText = `left:${a.left + a.width / 2 - g / 2}px;top:${Math.max(60, a.top + a.height / 2 - g / 2)}px;width:${g}px;height:${g}px`;
  document.body.append(k);
  const dx = z.left + z.width / 2 - (a.left + a.width / 2),
    dy = z.top + z.height / 2 - parseFloat(k.style.top) - g / 2;
  k.animate(
    [
      { transform: 'none', opacity: 1 },
      { transform: `translate(${dx * 0.12}px,${dy * 0.12 - 26}px) scale(.94)`, opacity: 1, offset: 0.3 },
      { transform: `translate(${dx}px,${dy}px) scale(.16)`, opacity: 0 }
    ],
    { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)' }
  ).onfinish = () => {
    k.remove();
    doel.classList.remove('plop');
    void doel.offsetWidth;
    doel.classList.add('plop');
  };
}
// getallen tellen op
function telOp() {
  if (rustig()) return;
  for (const e of $$('[data-tel]')) {
    const n = +e.dataset.tel,
      na = e.dataset.na || '',
      t0 = performance.now() + 300;
    e.textContent = '0' + na;
    const stap = t => {
      if (!e.isConnected) return;
      const p = Math.min(1, Math.max(0, (t - t0) / 800));
      e.textContent = Math.round(n * (1 - (1 - p) ** 3)) + na;
      if (p < 1) requestAnimationFrame(stap);
    };
    requestAnimationFrame(stap);
  }
}
// de titel blijft staan als de grote kop wegschuift
function kopbalk() {
  const k = $('#kopje'),
    t = $('.top:not(.veld) h1');
  k.classList.toggle('aan', !!t && t.getBoundingClientRect().bottom < parseFloat(getComputedStyle(k).paddingTop) + 16);
  if (t) {
    const x = t.textContent.trim();
    if (k.textContent !== x) k.textContent = x;
  }
  const st = $('.hier'),
    d = st?.closest('section,.route')?.querySelectorAll('.deel');
  if (st && d) {
    const y = st.getBoundingClientRect();
    st.classList.toggle(
      'weg',
      [...d].some(e => {
        const r = e.getBoundingClientRect();
        return r.top < y.bottom && r.bottom > y.top - 2;
      })
    );
  }
}
const thema = t => {
  for (const l of $$('.land')) l.classList.toggle('aan', l.dataset.r === (t === 'l' ? 'n' : t));
  if (document.body.dataset.th !== t) document.body.dataset.th = t;
};
function luchtje() {
  if (Q) return thema(Q.th || 'n');
  if (tab === 'lijst') return thema('l');
  if (tab !== 'leren') return thema(D.nu?.land || D.land);
  const m = innerHeight * 0.45,
    e = $$('.route').findLast(x => x.getBoundingClientRect().top < m);
  thema(e?.dataset.r || 'n');
}
let luchtW;
addEventListener(
  'scroll',
  () => {
    luchtW ||= requestAnimationFrame(() => {
      luchtW = 0;
      if (!Q) luchtje();
      kopbalk();
      const y = Math.min(1, scrollY / (document.documentElement.scrollHeight - innerHeight || 1)).toFixed(3);
      for (const g of $$('.land .l0,.land .l1')) g.style.setProperty('--sy', y);
    });
  },
  { passive: true }
);
// Het eerste beeld klopt op elk scherm: de foto geeft ruimte tot het belangrijkste er helemaal op staat.
const plek = (e, w) => {
    let y = 0;
    for (; e && e !== w; e = e.offsetParent) y += e.offsetTop;
    return y;
  },
  knel = (n, a, b) => Math.round(Math.min(b, Math.max(a, n)));
function pas() {
  const n = $('#nav'),
    grens = innerHeight - (n.offsetHeight + (parseFloat(getComputedStyle(n).bottom) || 0)) - 14,
    q = $('.quiz:not(.einde)'),
    g = $('.vel.groots .galerij'),
    t = $('.vel.groots .plaat');
  // getekende soort: de cijfers beginnen net onder de vouw, nooit half in beeld
  if (t && !q) {
    const v = $('.vel.groots'),
      k = $('.kern', v);
    k.style.marginTop = '';
    // op een kleine telefoon krimpt de tekening tot de knop, of anders de naam, heel in beeld staat
    const doek = $('.pl-doek', t);
    t.style.removeProperty('--doek');
    for (const e of [$('.acties', v), $('.lat', v)]) {
      const te = plek(e, v) + e.offsetHeight + 12 - v.clientHeight,
        b = doek.offsetWidth - te * 1.06;
      if (te > 0 && b < 235) continue;
      if (te > 0) t.style.setProperty('--doek', Math.floor(b) + 'px');
      break;
    }
    const rest = v.clientHeight - plek(k, v);
    if (rest > 0 && rest < k.offsetHeight + 8) k.style.marginTop = rest + parseFloat(getComputedStyle(k).marginTop) + 'px';
    return;
  }
  if (q) {
    const d = $('.qin', q),
      im = $('.toonstuk img', d);
    if (!im || q.dataset.na) return;
    im.style.height = '';
    const over = d.scrollHeight - d.clientHeight;
    if (over > 0) im.style.height = knel(im.offsetHeight - over - 4, 120, 900) + 'px';
    return;
  }
  if (g) {
    const v = $('.vel.groots'),
      k = $('.kern', v);
    g.style.removeProperty('--foto');
    if (k) {
      const b = $('button', g).offsetWidth,
        rest = v.clientHeight - plek(k, v) - k.offsetHeight;
      g.style.setProperty(
        '--foto',
        knel(b + (rest < 10 ? rest - 10 : rest > 13 && rest < 82 ? rest - 82 : 0), 200, Math.min(g.clientWidth, 620)) + 'px'
      );
    }
    return;
  }
  if (tab === 'spotten') {
    const o = $('.opstap>img'),
      h = $('.opstap~.hulp');
    if (o && h && innerWidth < 760) {
      o.style.height = o.style.width = '';
      const w = o.offsetWidth,
        y = knel(o.offsetHeight + grens - plek(h) - h.offsetHeight, 150, w);
      o.style.height = y + 'px';
      if (y < w / 1.5) o.style.width = Math.round(y * 1.5) + 'px';
    }
  }
  if (tab === 'lijst') {
    const im = $('.leeg img'),
      h = $('.leeg~.kn');
    if (im && h) {
      im.style.width = im.style.height = '';
      const over = plek(h) + h.offsetHeight - grens;
      if (over > 0) im.style.width = im.style.height = knel(im.offsetHeight - over, 84, 190) + 'px';
    }
  }
  if (tab === 'leren') {
    const r = document.documentElement;
    r.style.removeProperty('--gat');
    r.style.removeProperty('--op');
    const l = $$('.slang')[0]?.children;
    if (!l) return;
    const ond = e => {
        const m = e.querySelector('small');
        return plek(m) + m.offsetHeight;
      },
      ruim = i => grens + 6 - ond(l[i]) + i * 12 + 22;
    let k = 0;
    while (l[k + 1] && ruim(k + 1) >= 0) k++;
    const over = grens + 6 - ond(l[k]);
    if (over >= 0) r.style.setProperty('--gat', 16 + knel(over / Math.max(k, 1), 0, 66) + 'px');
    else {
      const g = k ? Math.min(12, Math.ceil(-over / k)) : 0;
      r.style.setProperty('--gat', 16 - g + 'px');
      r.style.setProperty('--op', Math.max(0, -over - g * k) + 'px');
    }
  }
}
addEventListener('resize', () => requestAnimationFrame(pas));
function toon(omhoog) {
  document.body.dataset.tab = tab;
  nav();
  ({ leren, spotten, lijst: levenslijst, welke })[tab]();
  pas();
  laadEigen();
  if (omhoog) {
    const a = $('#app');
    a.classList.remove('nieuw');
    void a.offsetWidth;
    a.classList.add('nieuw');
  } else $('#app').classList.remove('nieuw');
  luchtje();
  if (omhoog) {
    scrollTo(0, 0);
    verschijn($('#app'));
  }
  kopbalk();
}
function toast(t, actie) {
  clearTimeout(toastT);
  $('#toast').innerHTML = `<div><span>${t}</span>${actie ? `<button data-a="${actie[1]}" data-w="${esc(actie[2])}">${actie[0]}</button>` : ''}</div>`;
  toastT = setTimeout(() => ($('#toast').innerHTML = ''), actie ? 4500 : 3500);
}
