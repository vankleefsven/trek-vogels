// Tekent een vogel als SVG uit de velden p/pf/pj/k in vogels.js.
const VORM = {
  wad: { rx: 34, ry: 20, a: 14, n: 12, nw: 15, l: 34, bl: 28, bt: 3.4, tn: 16, r: 11 },
  plov: { rx: 32, ry: 20, a: 16, n: 4, nw: 19, l: 26, bl: 10, bt: 4, tn: 18, r: 13 },
  duck: { rx: 46, ry: 23, a: 2, n: 10, nw: 17, l: 0, bl: 18, bt: 7, tn: 14, r: 14 },
  song: { rx: 30, ry: 20, a: 24, n: 0, nw: 24, l: 17, bl: 9, bt: 4, tn: 26, r: 15 },
  heron: { rx: 34, ry: 19, a: 16, n: 42, nw: 9, l: 44, bl: 32, bt: 5, tn: 14, r: 10 },
  rap: { rx: 35, ry: 23, a: 46, n: 0, nw: 26, l: 13, bl: 9, bt: 7, tn: 32, r: 15, hk: 1 },
  roll: { rx: 31, ry: 19, a: 34, n: 0, nw: 24, l: 9, bl: 15, bt: 6, tn: 32, r: 15 },
  king: { rx: 28, ry: 20, a: 36, n: 0, nw: 28, l: 6, bl: 31, bt: 7, tn: 12, r: 17 }
};
let teller = 0;
function kleed(v, k) {
  const p = { ...VORM[v.p.t], ...v.p };
  return k === 'v' ? { ...p, ...v.pf } : k === 'j' ? { ...p, ...v.pj } : p;
}
function vogel(v, k = 'm', o = {}) {
  const u = 't' + ++teller;
  return k === 'k' ? kuiken(v, u, o) : volwassen(kleed(v, k), u, o, v.nl);
}
function kader(x0, y0, x1, y1, inh, o) {
  const m = 6,
    w = x1 - x0 + 2 * m,
    h = y1 - y0 + 2 * m;
  return `<svg class="vogel" viewBox="${[x0 - m, y0 - m, w, h].map(n => n.toFixed(1)).join(' ')}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" ${o.attr || ''}>${inh}</svg>`;
}
function volwassen(p, u, o) {
  const A = (-p.a * Math.PI) / 180,
    rot = (x, y) => [100 + x * Math.cos(A) - y * Math.sin(A), 100 + x * Math.sin(A) + y * Math.cos(A)];
  const { rx, ry, r } = p,
    sch = rot(rx * 0.68, -ry * 0.28),
    S = [];
  const kop = [sch[0] + 8 + p.n * 0.2, sch[1] - r * 0.75 - p.n],
    nk = p.nk || p.br,
    G = 100 + ry * Math.cos(A) + Math.abs(rx * 0.12 * Math.sin(A)) + p.l;
  const lijf = `M${rx},${-ry * 0.3} C${rx * 0.95},${-ry * 1.05} ${-rx * 0.2},${-ry * 1.15} ${-rx * 1.12},${-ry * 0.2} C${-rx * 1.0},${ry * 0.45} ${-rx * 0.35},${ry * 1.05} ${rx * 0.2},${ry} C${rx * 0.8},${ry * 0.9} ${rx * 1.1},${ry * 0.35} ${rx},${-ry * 0.3}Z`;
  const D = `rotate(${-p.a} 100 100) translate(100 100)`;
  const eindStaart = -rx * 1.02 - p.tn,
    un = p.un;
  // poten
  if (p.l) {
    for (const [dx, op] of [
      [-9, 0.62],
      [3, 1]
    ]) {
      const x = 100 + dx - p.a * 0.12,
        kn = G - p.l * 0.52,
        y0 = 100 + ry * 0.5;
      const teen = p.tt ? 16 : p.l > 20 ? 7 : 6;
      S.push(
        `<g opacity="${op}" fill="none" stroke="${p.lg}" stroke-width="${p.t === 'rap' ? 4 : p.l > 24 ? 2.6 : 2.2}" stroke-linecap="round" stroke-linejoin="round"><path d="M${x},${y0} L${x - (p.l > 20 ? 3 : 0)},${kn} L${x + 1},${G}"/><path stroke="${p.ft2 || p.lg}" d="M${x + 1 - teen * 0.5},${G + 1} L${x + 1},${G} L${x + 1 + teen},${G + 1} M${x + 1},${G} l${teen * 0.8},${-1.5}"/></g>`
      );
    }
  }
  // staart
  let st;
  const tl = p.tl || p.pr || p.wg;
  if (p.fk) st = `<path fill="${tl}" d="M${-rx * 0.7},-6 L${eindStaart},-9 L${-rx * 1.25},0 L${eindStaart + 6},7 L${-rx * 0.7},5Z"/>`;
  else if (p.ts)
    st = `<path fill="${tl}" d="M${-rx * 0.7},-7 L${eindStaart + 10},-4 L${eindStaart + 10},4 L${-rx * 0.7},7Z"/><path d="M${eindStaart + 12},-2 l-32,-3 M${eindStaart + 12},2 l-30,5" stroke="${p.wg}" stroke-width="1.8" stroke-linecap="round"/>`;
  else
    st = `<path fill="${tl}" d="M${-rx * 0.65},${-ry * 0.42} L${eindStaart},${-ry * 0.12 - 1} Q${eindStaart - 3},${ry * 0.12} ${eindStaart + 2},${ry * 0.24} L${-rx * 0.6},${ry * 0.4}Z"/>`;
  S.push(`<g transform="${D}">${st}</g>`);
  // hals
  const hb = rot(rx * 0.5, -ry * 0.02),
    hals =
      p.n > 24
        ? `M${hb[0] - 4},${hb[1]} C${sch[0] + 16},${sch[1] - 4} ${kop[0] - 20 - p.n * 0.12},${kop[1] + p.n * 0.55} ${kop[0] - 1},${kop[1] + 1}`
        : `M${hb[0]},${hb[1]} L${kop[0] - 1},${kop[1] + 1}`;
  const bovenhals = hals;
  S.push(`<path d="${bovenhals}" fill="none" stroke="${nk}" stroke-width="${p.nw}" stroke-linecap="round"/>`);
  if (p.bu)
    S.push(`<path d="${hals}" fill="none" stroke="${p.bu}" stroke-width="${p.nw * 0.55}" stroke-linecap="round" transform="translate(2 1)"/>`);
  // lijf
  S.push(
    `<clipPath id="${u}b"><path d="${lijf}"/></clipPath><g transform="${D}"><path d="${lijf}" fill="${p.bk}"/><g clip-path="url(#${u}b)">`,
    `<path fill="${p.be}" d="M${-rx * 1.2},${ry * 0.05} C${-rx * 0.4},${-ry * 0.1} ${rx * 0.3},${-ry * 0.1} ${rx * 1.2},${-ry * 0.3} L${rx * 1.2},${ry * 1.3} L${-rx * 1.2},${ry * 1.3}Z"/>`,
    `<ellipse cx="${rx * 0.8}" cy="${ry * 0.02}" rx="${rx * 0.52}" ry="${ry * 0.98}" fill="${p.br}"/>`,
    un ? `<ellipse cx="${-rx * 0.98}" cy="${ry * 0.36}" rx="${rx * 0.34}" ry="${ry * 0.42}" fill="${un}"/>` : '',
    p.st
      ? [...Array(15)]
          .map(
            (_, i) =>
              `<path d="M${rx * (0.86 - (i % 5) * 0.2)},${ry * (0.08 + Math.floor(i / 5) * 0.28 + (i % 2) * 0.1)} l-1,4.5" stroke="#3b2a1e" stroke-opacity=".5" stroke-width="1.7" stroke-linecap="round"/>`
          )
          .join('')
      : '',
    `<ellipse cx="0" cy="${ry * 1.12}" rx="${rx}" ry="${ry * 0.42}" fill="#1a1420" opacity=".13"/>`,
    p.nb
      ? `<path d="M${rx * 0.52},${-ry * 1.1} Q${rx * 0.98},${-ry * 0.1} ${rx * 0.62},${ry * 0.95}" stroke="${p.nb}" stroke-width="${ry * 0.27}" fill="none"/>`
      : '',
    p.nb2 ? `<path d="M${rx * 0.24},${-ry * 1.1} Q${rx * 0.62},${0} ${rx * 0.3},${ry * 1.1}" stroke="${p.nb2}" stroke-width="2.4" fill="none"/>` : '',
    `</g>`
  );
  // vleugel
  const vl = `M${rx * 0.6},${-ry * 0.4} C${rx * 0.35},${-ry * 1.0} ${-rx * 0.5},${-ry * 0.95} ${-rx * 1.42},${ry * 0.02} C${-rx * 0.95},${ry * 0.42} ${rx * 0.32},${ry * 0.78} ${rx * 0.6},${-ry * 0.4}Z`;
  const pr = p.pr || '#00000038';
  S.push(
    `<clipPath id="${u}v"><path d="${vl}"/></clipPath><path d="${vl}" fill="${p.wg}"/><g clip-path="url(#${u}v)">`,
    `<path fill="${pr}" d="M${-rx * 0.42},${ry * 0.6} C${-rx * 0.5},${ry * 0.1} ${-rx * 0.7},${-ry * 0.05} ${-rx * 1.5},${-ry * 0.1} L${-rx * 1.5},${ry}Z"/>`,
    p.wb
      ? `<path d="M${rx * 0.42},${-ry * 0.02} Q${-rx * 0.1},${ry * 0.1} ${-rx * 0.5},${-ry * 0.22}" stroke="${p.wb}" stroke-width="${ry * 0.25}" fill="none" stroke-linecap="round"/>`
      : '',
    p.wbs
      ? [0, 1, 2, 3, 4]
          .map(i => `<path d="M${rx * (0.35 - i * 0.3)},${-ry} q-7,${ry} 1,${ry * 2}" stroke="${p.wbs}" stroke-width="3.6" fill="none"/>`)
          .join('')
      : '',
    p.sh ? `<ellipse cx="${rx * 0.36}" cy="${-ry * 0.34}" rx="${rx * 0.32}" ry="${ry * 0.36}" fill="${p.sh}"/>` : '',
    p.sp
      ? [...Array(16)]
          .map(
            (_, i) =>
              `<path d="M${rx * (0.4 - (i % 6) * 0.24 - Math.floor(i / 6) * 0.08)},${ry * (-0.5 + Math.floor(i / 6) * 0.34 + (i % 6) * 0.035)} q-3,4.5 -7,1.5" stroke="${p.sp}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`
          )
          .join('')
      : [0, 1, 2]
          .map(
            i =>
              `<path d="M${rx * (0.1 - i * 0.12)},${ry * (0.36 - i * 0.24)} Q${-rx * 0.5},${ry * (0.38 - i * 0.22)} ${-rx * 1.2},${ry * (0.06 - i * 0.06)}" stroke="#000" stroke-opacity=".15" stroke-width="1.3" fill="none"/>`
          )
          .join(''),
    p.ls
      ? `<path d="M${rx * 0.45},${-ry * 0.62} Q${-rx * 0.3},${-ry * 0.62} ${-rx * 1.2},${-ry * 0.06}" stroke="${p.ls}" stroke-width="2.6" fill="none"/>`
      : '',
    `</g><path d="M${rx * 0.5},${-ry * 0.68} C${rx * 0.2},${-ry * 1.02} ${-rx * 0.5},${-ry * 0.95} ${-rx * 1.2},${-ry * 0.2}" stroke="#fff" stroke-opacity=".28" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    p.ls2 ? `<ellipse cx="${rx * 0.86}" cy="${-ry * 0.1}" rx="4" ry="6" fill="${p.ls2}" opacity=".7"/>` : '',
    `</g>`
  );
  const [kx, ky] = kop,
    K = [];
  if (p.kr)
    S.push(
      `<path fill="${p.kr}" d="M${kx - 4},${ky - 2} C${kx - 28},${ky + 8} ${kx - 26},${ky + 42} ${kx + 2},${ky + 46} C${kx + 26},${ky + 40} ${kx + 18},${ky + 10} ${kx + 4},${ky - 2}Z"/>` +
        [...Array(9)]
          .map(
            (_, i) =>
              `<path d="M${kx - 1},${ky + 8} L${kx - 20 + i * 4.8},${ky + 34 + Math.sin((i / 8) * 3.14) * 9}" stroke="#fff" stroke-opacity=".2" stroke-width="1.4"/>`
          )
          .join('')
    );
  if (p.kg) S.push(`<ellipse cx="${kx - 2}" cy="${ky + r + 4}" rx="${r + 4}" ry="7" fill="${p.kg}"/>`);
  // kuiven achter de kop
  if (p.kf)
    K.push(
      `<path d="M${-r * 0.4},${-r * 0.8} Q${-r - p.kf * 0.5},${-r * 0.9} ${-r - p.kf * 0.8},${-r - p.kf * 0.65} M${-r * 0.5},${-r * 0.65} Q${-r - p.kf * 0.5},${-r * 0.4} ${-r - p.kf * 0.95},${-r - p.kf * 0.25}" stroke="${p.cr}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    );
  if (p.kf2)
    K.push(`<path d="M${r * 0.2},${-r * 0.9} Q${-r * 0.6},${-r * 1.5} ${-r * 1.35},${-r * 1.0} L${-r * 0.75},${-r * 0.3}Z" fill="${p.cr || p.hd}"/>`);
  if (p.hf)
    K.push(
      [...Array(7)]
        .map((_, i) => {
          const g = ((-160 + i * 17) * Math.PI) / 180,
            L = r + 22,
            x = Math.cos(g),
            y = Math.sin(g);
          return `<path d="M0,${-r * 0.3} L${x * L},${y * L}" stroke="${p.hf}" stroke-width="7" stroke-linecap="round"/><path d="M${x * (L - 1)},${y * (L - 1)} L${x * (L + 3)},${y * (L + 3)}" stroke="#1d1d1f" stroke-width="6.5" stroke-linecap="round"/>`;
        })
        .join('')
    );
  if (p.hm)
    K.push(
      `<path d="M${r * 0.2},${-r * 0.95} Q${-r * 1.4},${-r * 1.35} ${-r - 24},${-r * 0.2} Q${-r * 1.3},${r * 0.35} ${-r * 0.4},${r * 0.6}Z" fill="${p.hm}"/>`
    );
  if (p.tu)
    K.push(
      `<path d="M${-r * 0.3},${-r * 0.8} Q${-r * 1.8},${-r * 0.5} ${-r - 14},${r * 1.3} M${-r * 0.5},${-r * 0.4} Q${-r * 1.6},${0} ${-r - 9},${r * 1.9}" stroke="${p.tu}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    );
  if (p.tu2)
    K.push(
      [0, 1, 2, 3]
        .map(
          i =>
            `<path d="M${-r * 0.6},${r * 0.1 + i * 2.5} L${-r - 12 + i * 1.5},${r * 0.3 + i * 6}" stroke="${p.tu2}" stroke-width="3.4" stroke-linecap="round"/>`
        )
        .join('')
    );
  if (p.ch)
    K.push(
      `<path d="M${-r * 0.2},${-r * 0.7} Q${-r * 1.9},${-r * 1.1} ${-r * 1.9},${r * 0.6} Q${-r * 1.1},${r * 0.8} ${-r * 0.2},${r * 0.5}Z" fill="${p.ch}"/>`
    );
  // snavel
  const x0 = r * 0.78,
    y0 = 1,
    e = x0 + p.bl,
    bc = p.bc || 0,
    bt = p.bt;
  let sn;
  if (p.bc > 10 && p.bt > 8)
    sn = `<path d="M${x0},${y0 - bt * 0.55} Q${x0 + p.bl * 0.75},${y0 - bt * 0.6} ${e},${y0 + bc} Q${x0 + p.bl * 0.55},${y0 + bc * 0.75} ${x0},${y0 + bt * 0.5}Z" fill="${p.bi}"/><path d="M${x0 + p.bl * 0.66},${y0 + bc * 0.12} Q${e - 1},${y0 + bc * 0.4} ${e},${y0 + bc} Q${x0 + p.bl * 0.72},${y0 + bc * 0.9} ${x0 + p.bl * 0.5},${y0 + bc * 0.62}Z" fill="${p.b2 || p.bi}"/>`;
  else if (p.hk)
    sn = `<path d="M${x0 - 1},${y0 - bt * 0.6} Q${e},${y0 - bt * 0.7} ${e},${y0 + bt * 0.85} Q${e - 3},${y0 + bt * 0.3} ${x0 - 1},${y0 + bt * 0.55}Z" fill="${p.bi}"/>`;
  else
    sn =
      `<path d="M${x0},${y0 - bt / 2} Q${x0 + p.bl * 0.55},${y0 - bt / 2 + bc * 0.12} ${e},${y0 + bc} Q${x0 + p.bl * 0.5},${y0 + bt * 0.55 + bc * 0.32} ${x0},${y0 + bt / 2}Z" fill="${p.bi}"/>` +
      (p.b2
        ? `<clipPath id="${u}s"><rect x="${x0 + p.bl * 0.6}" y="-60" width="80" height="140"/></clipPath><path clip-path="url(#${u}s)" d="M${x0},${y0 - bt / 2} Q${x0 + p.bl * 0.55},${y0 - bt / 2 + bc * 0.12} ${e},${y0 + bc} Q${x0 + p.bl * 0.5},${y0 + bt * 0.55 + bc * 0.32} ${x0},${y0 + bt / 2}Z" fill="${p.b2}"/>`
        : '');
  if (p.t === 'duck' && !p.pz)
    sn = `<path d="M${x0 - 2},${y0 - bt * 0.6} Q${x0 + p.bl * 0.4},${y0 - bt * 0.1} ${e - 2},${y0 - bt * 0.12} Q${e + 2},${y0 + bt * 0.3} ${e - 3},${y0 + bt * 0.6} Q${x0 + p.bl * 0.4},${y0 + bt * 0.62} ${x0 - 2},${y0 + bt * 0.6}Z" fill="${p.bi}"/>`;
  if (p.t === 'heron' && p.ls2)
    sn += `<ellipse cx="${e - 1}" cy="${y0 + 0.5}" rx="8" ry="5" fill="${p.bi}"/><ellipse cx="${e + 4}" cy="${y0 + 0.5}" rx="3" ry="3" fill="${p.ls2}"/>`;
  if (p.pz) sn = `<path d="M${x0 - 6},${y0 + 2} Q${x0 + p.bl * 0.35},${y0 + 24} ${e - 1},${y0 + 4}Z" fill="${p.pz}"/>` + sn;
  if (p.b0) sn += `<path d="M${x0 - 1},${y0 - bt * 0.5} h6 v${bt} h-6Z" fill="${p.b0}"/>`;
  K.push(sn);
  K.push(
    `<clipPath id="${u}k"><circle r="${r}"/></clipPath><circle r="${r}" fill="${p.hd}"/><g clip-path="url(#${u}k)">`,
    p.cr ? `<path d="M${-r * 1.1},${r * 0.15} Q${-r * 0.2},${-r * 0.5} ${r * 1.1},${-r * 0.42} V${-r * 1.2} H${-r * 1.1}Z" fill="${p.cr}"/>` : '',
    p.fc ? `<circle cx="${r * 0.62}" cy="${-r * 0.1}" r="${r * 0.62}" fill="${p.fc}"/>` : '',
    p.sd ? `<ellipse cx="${r * 0.72}" cy="${-r * 0.45}" rx="${r * 0.42}" ry="${r * 0.5}" fill="${p.sd}"/>` : '',
    p.ms
      ? `<path d="M${r},${-r * 0.02} Q${r * 0.1},${-r * 0.3} ${-r * 1.1},${r * 0.3}" stroke="${p.ms}" stroke-width="${p.mw || r * 0.4}" fill="none"/>`
      : '',
    p.su
      ? `<path d="M${r * 0.95},${-r * 0.42} Q${r * 0.1},${-r * 0.72} ${-r * 1.05},${-r * 0.05}" stroke="${p.su}" stroke-width="${p.sw || 3}" fill="none"/>`
      : '',
    `<path d="M${-r},${r * 0.5} Q0,${r * 1.25} ${r},${r * 0.4} V${r * 1.2} H${-r}Z" fill="#1a1420" opacity=".08"/></g>`
  );
  if (p.gs) K.push(`<ellipse cx="${r * 0.45}" cy="${r * 1.35}" rx="4.6" ry="4" fill="${p.gs}"/>`);
  if (p.wh) K.push(`<ellipse cx="${r * 0.55}" cy="${r * 0.75}" rx="4" ry="3" fill="#f6f3ea"/>`);
  if (p.sn)
    K.push(
      `<path d="M${r * 0.6},${r * 0.5} Q${-r * 0.6},${r * 1.2} ${-r * 2},${r * 0.9}" stroke="${p.sn}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    );
  const ex = r * 0.34,
    ey = -r * 0.16,
    er = Math.max(2.1, r * 0.2);
  K.push(
    `<circle cx="${ex}" cy="${ey}" r="${er + 0.9}" fill="${p.er || '#fff'}" opacity="${p.er ? 1 : 0.45}"/><circle cx="${ex}" cy="${ey}" r="${p.er ? er * 0.68 : er}" fill="#141214"/><circle cx="${ex + er * 0.3}" cy="${ey - er * 0.35}" r="${er * 0.3}" fill="#fff"/>`
  );
  S.push(`<g transform="translate(${kx} ${ky})">${K.join('')}</g>`);
  let bodem = G + 2;
  if (!p.l) {
    bodem = 100 + ry * 0.98;
    const wy = 100 + ry * 0.55;
    S.push(
      `<path d="M${100 - rx * 1.55},${wy} q8,-4 16,0 t16,0 t16,0 t16,0 t16,0 t16,0 t16,0 t16,0 t16,0 V${bodem + 4} H${100 - rx * 1.55}Z" fill="#7fc0d2"/><path d="M${100 - rx},${wy + 8} h22 M${100 + rx * 0.2},${wy + 11} h26" stroke="#d6eef3" stroke-width="2" stroke-linecap="round"/>`
    );
  }
  const top = ky - r - (p.hf ? 26 : p.kf ? p.kf * 0.7 : p.kf2 ? 6 : 0),
    re = kx + r + p.bl + (p.t === 'duck' ? 12 : 2),
    sx = eindStaart - (p.ts ? 24 : 0),
    tp = rot(sx, 0);
  return kader(
    Math.min(tp[0] - 3, p.l ? 200 : 100 - rx * 1.55),
    Math.min(top, tp[1] - 9),
    Math.max(re, p.l ? 0 : 100 - rx * 1.55 + 144),
    Math.max(bodem, tp[1] + 9),
    S.join(''),
    o
  );
}
function kuiken(v, u, o) {
  const [type, d, vl, bi] = v.k,
    t = v.p.t;
  let S = '';
  const nat = t === 'duck' && type === 'n',
    lang = ['wad', 'heron'].includes(t);
  const pluis = (x, y, r, n, l) =>
    [...Array(n)]
      .map((_, i) => {
        const a = (i / n) * 6.283;
        return `<path d="M${x + Math.cos(a) * (r - 2)},${y + Math.sin(a) * (r - 2)} l${Math.cos(a) * l},${Math.sin(a) * l}" stroke="${d}" stroke-width="4" stroke-linecap="round"/>`;
      })
      .join('');
  if (type === 'n') {
    const G = lang ? 134 : 126;
    if (!nat)
      S += [
        [92, 0.6],
        [101, 1]
      ]
        .map(
          ([x, op]) =>
            `<path opacity="${op}" d="M${x},108 L${x - 1},${G - 10} L${x},${G} l8,1 M${x},${G} l-4,1" stroke="${lang ? '#8c8f88' : '#a98a62'}" stroke-width="3" fill="none" stroke-linecap="round"/>`
        )
        .join('');
    const bl = nat ? 11 : lang ? 12 : 7,
      sn = v.id === 'kluut' ? -3 : 0;
    S +=
      pluis(95, 96, 20, 40, 2.5) +
      `<ellipse cx="95" cy="96" rx="22" ry="18" fill="${d}"/><ellipse cx="99" cy="104" rx="15" ry="9" fill="#fff" opacity=".38"/>`;
    S += [
      [80, 88],
      [88, 83],
      [97, 85],
      [84, 96],
      [94, 93],
      [76, 97]
    ]
      .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.3" fill="${vl}" transform="rotate(-18 ${x} ${y})"/>`)
      .join('');
    S += `<path d="M126,77 Q${130 + bl * 0.5},${76 + sn * 0.3} ${127 + bl},${79 + sn} Q${130 + bl * 0.4},${82} 126,82Z" fill="${bi}"/>`;
    S +=
      pluis(114, 77, 13, 30, 2) +
      `<circle cx="114" cy="77" r="13.5" fill="${d}"/><path d="M103,70 Q112,63 124,72" stroke="${vl}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M104,79 L125,77" stroke="${vl}" stroke-width="2"/>`;
    S += `<circle cx="118" cy="75.5" r="2.9" fill="#141214"/><circle cx="119" cy="74.5" r=".9" fill="#fff"/>`;
    if (nat) S += `<path d="M62,106 q8,-4 16,0 t16,0 t16,0 t16,0 t14,0 V120 H62Z" fill="#7fc0d2"/>`;
    return kader(64, 58, 145, nat ? 118 : G + 2, S, o);
  }
  // nestblijver: open bek boven een nest
  const jong = (x, y, s) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9,34 Q-10,8 0,2 Q12,8 10,34Z" fill="${d}"/><circle r="13" cy="0" fill="${d}"/>${[
      -50, -80, -110, -140
    ]
      .map(a => {
        const c = Math.cos(a / 57.3),
          q = Math.sin(a / 57.3);
        return `<path d="M${c * 11},${q * 11} l${c * 7},${q * 7}" stroke="${vl === '#d9a79a' ? '#a58a80' : vl}" stroke-width="2.2" stroke-linecap="round"/>`;
      })
      .join('')}${
      ['rap', 'heron', 'duck'].includes(t)
        ? `<path d="M10,-3 q9,0 10,8 q-5,-3 -11,-1Z" fill="${bi}"/>`
        : `<path d="M7,-5 L22,-15 Q20,-3 23,5 L8,5Z" fill="${bi}"/><path d="M9,-2 L19,-10 Q17,-3 19,2 L9,3Z" fill="#d94a3a"/>`
    }<circle cx="3" cy="-4" r="2.8" fill="#141214"/><circle cx="3.8" cy="-4.9" r=".8" fill="#fff"/></g>`;
  S += jong(84, 84, 0.86) + jong(108, 78, 1);
  S +=
    `<path d="M58,98 Q98,110 140,98 Q136,128 99,130 Q62,128 58,98Z" fill="#8a6440"/>` +
    [...Array(11)]
      .map(
        (_, i) =>
          `<path d="M${60 + i * 6},${102 + (i % 3) * 5} q12,${8 - (i % 4) * 3} 24,${i % 2 ? -3 : 3}" stroke="${i % 2 ? '#5f4128' : '#b98a5a'}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`
      )
      .join('');
  return kader(56, 58, 142, 130, S, o);
}
if (typeof module !== 'undefined') module.exports = { vogel };
// de vlam van je streak: drie lagen die elk op hun eigen tempo bewegen, met vonken
const vlamgroot = `<span class="vlamgroot" aria-hidden="true"><svg viewBox="0 0 120 150"><defs><linearGradient id="vl1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f7a94a"/><stop offset="1" stop-color="#e06f1c"/></linearGradient><linearGradient id="vl2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffcf7d"/><stop offset="1" stop-color="#f6a13c"/></linearGradient><linearGradient id="vl3" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff6dc"/><stop offset="1" stop-color="#ffdf9e"/></linearGradient></defs><path fill="url(#vl1)" d="M62 4C66 32 104 48 104 96a44 44 0 0 1-88 0C16 76 26 62 37 52c2 14 8 21 15 24C46 50 50 24 62 4z"/><path fill="url(#vl2)" d="M63 48c3 18 24 27 24 53a27 27 0 0 1-54 0c0-12 6-20 12-26 2 8 6 12 10 13-2-15 1-28 8-40z"/><path fill="url(#vl3)" d="M61 86c2 9 13 13 13 26a14 14 0 0 1-28 0c0-10 11-13 15-26z"/></svg>${'<i></i>'.repeat(6)}</span>`;
