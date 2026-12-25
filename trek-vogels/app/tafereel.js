// Kleine bewegende tafereeltjes: het veldboekje op een lege levenslijst, de molen bij Nederland en de verrekijker bij Nog te zien.
// Elk doek heeft data-tafereel. De klok loopt door als een scherm opnieuw wordt getekend, zodat niets verspringt.
'use strict';
const TAFEREEL = (() => {
  const S = Math.sin,
    C = Math.cos,
    PI = Math.PI,
    mix = (a, b, t) => a + (b - a) * t,
    k01 = t => (t < 0 ? 0 : t > 1 ? 1 : t),
    glad = t => ((t = k01(t)), t * t * (3 - 2 * t)),
    donker = () => document.documentElement.classList.contains('donker'),
    maakDoek = (b, h) => {
      const k = document.createElement('canvas');
      k.width = Math.max(1, Math.round(b));
      k.height = Math.max(1, Math.round(h));
      return [k, k.getContext('2d')];
    },
    verloop = (c, y0, y1, kl) => {
      const g = c.createLinearGradient(0, y0, 0, y1);
      kl.forEach((k, i) => g.addColorStop(i / (kl.length - 1), k));
      return g;
    };
  let klok = 0,
    vorig = 0,
    bezig = false,
    doeken = [],
    kijker;

  /* ---------- het veldboekje ---------- */
  const PB = 262, // blad: breed en hoog
    PH = 178,
    LUCHT = 46, // zoveel punten steekt het doek boven het boekje uit, voor het potlood en het omslaande blad
    ONDER = 16, // en zoveel eronder, voor de schaduw
    RUST = [PB + 9, PH - 8], // hier wacht het potlood
    RIJ = 3.05, // seconden per vogel
    BT = { begin: 0.35, klaar: 0.35 + 3 * RIJ, om: 0.35 + 3 * RIJ + 1.5, eind: 0.35 + 3 * RIJ + 2.75 };
  // vogels met een kop die mooi los op papier staat
  const MODEL =
    'roodborst ijsvogel putter fuut goudvink pimpelmees wildeeend gaai baardman vink merel koolmees staartmees winterkoning groenling spreeuw ekster goudhaan sijs'.split(
      ' '
    );
  const koppen = {};
  let blad0 = 0,
    vlak = null, // doekje waarin één kop wordt onthuld
    omslag = null;
  function laadKop(id) {
    if (koppen[id]) return koppen[id];
    const q = (koppen[id] = {}),
      im = new Image();
    im.onload = () => {
      const m = 170,
        [k, d] = maakDoek(m, m);
      d.imageSmoothingQuality = 'high';
      d.drawImage(im, 0, 0, m, m);
      // de uitsnede loopt zacht weg, zoals verf op papier
      d.globalCompositeOperation = 'destination-in';
      for (const [x, y] of [
        [0, 1],
        [1, 0]
      ]) {
        const g = d.createLinearGradient(0, 0, x * m, y * m);
        g.addColorStop(0, '#000');
        g.addColorStop(x ? 0.84 : 0.76, '#000');
        g.addColorStop(1, '#0000');
        d.fillStyle = g;
        d.fillRect(0, 0, m, m);
      }
      // de potloodschets: grijs, met de randen aangezet
      const p = d.getImageData(0, 0, m, m),
        [k2, d2] = maakDoek(m, m),
        u = d2.createImageData(m, m),
        L = new Float32Array(m * m);
      for (let i = 0; i < m * m; i++) {
        const a = p.data[i * 4 + 3] / 255;
        L[i] = 255 * (1 - a) + a * (p.data[i * 4] * 0.3 + p.data[i * 4 + 1] * 0.59 + p.data[i * 4 + 2] * 0.11);
      }
      for (let y = 1; y < m - 1; y++)
        for (let x = 1; x < m - 1; x++) {
          const i = y * m + x,
            rand = Math.hypot(L[i + 1] - L[i - 1], L[i + m] - L[i - m]),
            arc = (x + y) % 5 < 2 ? 1 : 0.55, // arcering
            a = Math.min(1, rand / 95) * 0.95 + ((255 - L[i]) / 255) * 0.42 * arc;
          u.data.set([66, 64, 58, Math.min(235, a * 235)], i * 4);
        }
      d2.putImageData(u, 0, 0);
      q.kleur = k;
      q.schets = k2;
      if (rustig()) alles();
    };
    im.src = src(BIJ[id], 'mk');
    return q;
  }
  const rijY = i => 27 + i * 50,
    drie = n => [0, 1, 2].map(i => MODEL[(n * 3 + i + blad0) % MODEL.length]);
  function onthul(c, q, x, y, m, u, bloei) {
    if (!q.kleur) return;
    const n = 170;
    vlak ||= maakDoek(n, n);
    const [k, d] = vlak;
    if (bloei < 1 && u > 0) {
      d.globalCompositeOperation = 'source-over';
      d.clearRect(0, 0, n, n);
      d.lineWidth = 30;
      d.lineCap = d.lineJoin = 'round';
      d.strokeStyle = '#000';
      d.beginPath();
      const eind = Math.max(1, Math.ceil(u * 60));
      for (let i = 0; i <= eind; i++) {
        const [a, b] = kras(Math.min(u, i / 60));
        d.lineTo(a * n, b * n);
      }
      d.stroke();
      d.globalCompositeOperation = 'source-in';
      d.drawImage(q.schets, 0, 0);
      c.globalAlpha = 1 - glad(bloei * 1.2 - 0.2);
      c.drawImage(k, x, y, m, m);
      c.globalAlpha = 1;
    }
    if (bloei >= 1) return c.drawImage(q.kleur, x, y, m, m);
    if (bloei > 0) {
      d.globalCompositeOperation = 'source-over';
      d.clearRect(0, 0, n, n);
      const r = n * 1.15 * glad(bloei),
        g = d.createRadialGradient(n * 0.5, n * 0.45, r * 0.5, n * 0.5, n * 0.45, r);
      g.addColorStop(0, '#000');
      g.addColorStop(1, '#0000');
      d.fillStyle = g;
      d.fillRect(0, 0, n, n);
      d.globalCompositeOperation = 'source-in';
      d.drawImage(q.kleur, 0, 0);
      c.drawImage(k, x, y, m, m);
    }
  }
  // heen en weer krassen, schuin van linksboven naar rechtsonder
  const kras = u => {
    const z = S(u * PI * 13) * 0.5,
      v = 0.1 + u * 0.82;
    return [0.5 + z * 0.86 + (v - 0.5) * 0.16, v - z * 0.18];
  };
  const naamMaat = (c, id) => {
    c.font = '600 33px Caveat, Manrope, sans-serif';
    const b = c.measureText(BIJ[id].nl).width,
      n = Math.min(1, 140 / b);
    return [b * n, n];
  };
  // wat staat er op tijd t op het blad?
  function schrijf(c, ids, t) {
    ids.forEach((id, i) => {
      const u = t - BT.begin - i * RIJ,
        y = rijY(i);
      // hokje, met de hand getrokken
      c.strokeStyle = '#6f6a5c';
      c.lineWidth = 1.5;
      c.lineCap = c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(19, y + 12.6);
      c.lineTo(37.6, y + 11.6);
      c.lineTo(38.4, y + 30.6);
      c.lineTo(19.8, y + 31.2);
      c.lineTo(18.7, y + 11.4);
      c.stroke();
      if (u <= 0) return;
      const [b, n] = naamMaat(c, id),
        w = k01(u / 0.95);
      c.save();
      c.beginPath();
      // schuin afgesneden, want het handschrift helt
      c.moveTo(40, y - 8);
      c.lineTo(58 + (b + 6) * w, y - 8);
      c.lineTo(44 + (b + 6) * w, y + 46);
      c.lineTo(40, y + 46);
      c.clip();
      c.translate(51, y + 30);
      c.scale(n, n);
      c.fillStyle = '#3d3c36';
      c.textBaseline = 'alphabetic';
      c.fillText(BIJ[id].nl, 0, 0);
      c.restore();
      onthul(c, laadKop(id), PB - 62, y - 2, 48, k01((u - 1.2) / 0.8), k01((u - 1.75) / 0.85));
      const v = k01((u - 2.35) / 0.28);
      if (v > 0) {
        c.strokeStyle = '#2c7a4d';
        c.lineWidth = 3.6;
        c.beginPath();
        c.moveTo(22, y + 20);
        const a = k01(v / 0.35),
          z = k01((v - 0.35) / 0.65);
        c.lineTo(22 + 6 * a, y + 20 + 8 * a);
        if (z) c.lineTo(28 + 15 * z, y + 28 - 22 * z);
        c.stroke();
      }
    });
  }
  // waar is de punt van het potlood? Geeft [x, y, hoogte boven het papier]
  function punt(c, ids, t) {
    const st = [[-0.6, 0, () => RUST]];
    ids.forEach((id, i) => {
      const t0 = BT.begin + i * RIJ,
        y = rijY(i),
        [b] = naamMaat(c, id),
        lus = BIJ[id].nl.length * 1.15;
      st.push([t0, t0 + 0.95, u => [51 + b * u, y + 24 - S(u * lus * PI * 2) * 5.5 - (u < 0.08 ? 10 : 0)]]);
      st.push([
        t0 + 1.2,
        t0 + 2,
        u => {
          const [a, z] = kras(u);
          return [PB - 62 + a * 48, y - 2 + z * 48];
        }
      ]);
      st.push([
        t0 + 2.35,
        t0 + 2.63,
        u => (u < 0.35 ? [22 + (6 * u) / 0.35, y + 20 + (8 * u) / 0.35] : [28 + (15 * (u - 0.35)) / 0.65, y + 28 - (22 * (u - 0.35)) / 0.65])
      ]);
    });
    st.push([BT.klaar + 0.35, 99, () => RUST]);
    for (let i = 0; i < st.length; i++) {
      const [a, b, f] = st[i];
      if (t < a) {
        const [, b0, f0] = st[i - 1],
          u = glad((t - b0) / (a - b0)),
          p = f0(1),
          q = f(0);
        return [
          mix(p[0], q[0], u),
          mix(p[1], q[1], u),
          S(u * PI) * Math.min(1, Math.hypot(q[0] - p[0], q[1] - p[1]) / 90) + (i === 1 ? 1 - u : 0) + (i === st.length - 1 ? u : 0)
        ];
      }
      if (t <= b) return [...f((t - a) / (b - a)), i === st.length - 1 ? 1 : 0];
    }
  }
  function potlood(c, x, y, hoog, t) {
    const lijf = (k, schaduw) => {
      const L = 96,
        d = 5.2;
      const vorm = (pts, kl) => {
        k.fillStyle = schaduw || kl;
        k.beginPath();
        pts.forEach(p => k.lineTo(...p));
        k.closePath();
        k.fill();
      };
      vorm(
        [
          [0, 0],
          [15, -d],
          [15, d]
        ],
        '#e3bd8b'
      ); // geslepen hout
      if (!schaduw)
        vorm(
          [
            [0, 0],
            [15, -d],
            [15, -1.6]
          ],
          '#f1d3a6'
        );
      if (!schaduw)
        vorm(
          [
            [0, 0],
            [15, 1.8],
            [15, d]
          ],
          '#c99c68'
        );
      vorm(
        [
          [0, 0],
          [5.4, -1.9],
          [5.4, 1.9]
        ],
        '#36352f'
      );
      vorm(
        [
          [14, -d],
          [L, -d],
          [L, d],
          [14, d]
        ],
        '#2f7a50'
      );
      if (!schaduw) {
        vorm(
          [
            [14, -d],
            [L, -d],
            [L, -1.7],
            [14.6, -1.7]
          ],
          '#5aa678'
        );
        vorm(
          [
            [14.6, 1.9],
            [L, 1.9],
            [L, d],
            [14, d]
          ],
          '#1f5a39'
        );
        k.fillStyle = '#ffffff59';
        k.fillRect(17, -4.1, L - 20, 0.9);
        k.fillStyle = '#f3dfae';
        k.fillRect(L - 17, -d, 2, 2 * d);
      }
      vorm(
        [
          [L, -d - 0.3],
          [L + 9, -d - 0.3],
          [L + 9, d + 0.3],
          [L, d + 0.3]
        ],
        '#d9b25f'
      );
      if (!schaduw) {
        k.fillStyle = '#f5dc9a';
        k.fillRect(L, -3.4, 9, 1.8);
        k.fillStyle = '#9d7630';
        for (const q of [2, 4.4, 6.8]) k.fillRect(L + q, -d - 0.3, 0.7, 2 * d + 0.6);
      }
      k.fillStyle = schaduw || '#d0714a';
      k.beginPath();
      k.roundRect(L + 9, -d, 9, 2 * d, [0, 4, 4, 0]);
      k.fill();
    };
    const hoek = -0.92 + S(t * 9) * 0.035 * (1 - hoog) + hoog * 0.1;
    c.save();
    c.translate(x + 3 + hoog * 9, y + 1 + hoog * 12);
    c.rotate(hoek + 0.36);
    c.globalAlpha = 0.16 - hoog * 0.05;
    lijf(c, '#2a2415');
    c.restore();
    c.save();
    c.translate(x + hoog * 2, y - hoog * 9);
    c.rotate(hoek);
    lijf(c);
    c.restore();
  }
  function blad(c) {
    c.fillStyle = verloop(c, 0, PH, ['#fdf5df', '#f6e9c9']);
    c.beginPath();
    c.roundRect(0, 0, PB, PH, [3, 3, 9, 9]);
    c.fill();
    c.strokeStyle = '#a58f5f3d';
    c.lineWidth = 0.9;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(14, rijY(i) + 45.5);
      c.lineTo(PB - 14, rijY(i) + 45.5);
      if (i < 2) c.stroke();
    }
    c.fillStyle = '#7d6a4259';
    for (let x = 14; x < PB - 8; x += 13) {
      c.beginPath();
      c.arc(x, 8.5, 2.3, 0, 7);
      c.fill();
    }
  }
  function ringen(c) {
    for (let x = 14; x < PB - 8; x += 13) {
      for (const [d, kl, w] of [
        [0, '#4d4736', 2.7],
        [-0.5, '#c9c2ae', 1.3]
      ]) {
        c.strokeStyle = kl;
        c.lineWidth = w;
        c.beginPath();
        c.moveTo(x + d, 8.6);
        c.bezierCurveTo(x - 3.6 + d, 1, x - 3 + d, -9.5, x + 1.4 + d, -8);
        c.stroke();
      }
    }
  }
  function boek(c, W, H0, tijd, px) {
    const H = H0 - LUCHT - ONDER;
    c.translate(0, LUCHT);
    const n = Math.floor(tijd / BT.eind),
      t = tijd - n * BT.eind,
      ids = drie(n),
      s = Math.min(H / 226, W / 334);
    drie(n + 1).forEach(laadKop);
    c.translate(W / 2, H / 2);
    c.scale(s, s);
    c.rotate(-0.05 + S(tijd * 0.7) * 0.004);
    c.translate(-PB / 2 - 4, -PH / 2 + 5);
    // schaduw, kaft en de bladen eronder
    c.fillStyle = donker() ? '#00000024' : '#3a2f1612';
    for (let i = 7; i > 0; i--) {
      c.beginPath();
      c.roundRect(-5 - i * 1.4, 2 - i, PB + 10 + i * 2.8, PH + 10 + i * 2.4, 14 + i);
      c.fill();
    }
    c.fillStyle = verloop(c, -4, PH + 8, ['#8d5b36', '#6e4427']);
    c.beginPath();
    c.roundRect(-5, -4, PB + 10, PH + 12, 11);
    c.fill();
    c.strokeStyle = '#ffffff2e';
    c.lineWidth = 1;
    c.beginPath();
    c.roundRect(-4.4, -3.4, PB + 8.8, PH + 10.8, 10.4);
    c.stroke();
    for (const [y, kl] of [
      [4, '#d5c294'],
      [2.6, '#ecdcb3'],
      [1.3, '#dac99d']
    ]) {
      c.fillStyle = kl;
      c.beginPath();
      c.roundRect(0.4, y, PB - 0.8, PH, [3, 3, 9, 9]);
      c.fill();
    }
    blad(c);
    if (t < BT.om) {
      schrijf(c, ids, t);
      omslag = null;
    } else {
      schrijf(c, drie(n + 1), 0);
      keer(c, ids, k01((t - BT.om) / (BT.eind - BT.om)), s * px, n);
    }
    ringen(c);
    c.fillStyle = donker() ? '#1a140826' : '#0000';
    if (donker()) {
      c.beginPath();
      c.roundRect(-5, -4, PB + 10, PH + 12, 11);
      c.fill(); // 's avonds is het papier wat gedempter
    }
    const [x, y, h] = punt(c, ids, t);
    potlood(c, x, y, h, tijd);
  }
  // het volle blad krult omhoog en slaat over de ringen
  function keer(doel, ids, u, dp, n) {
    if (omslag?.n !== n || omslag.dp !== dp) {
      const [k, d] = maakDoek(PB * dp, PH * dp);
      d.scale(dp, dp);
      blad(d);
      schrijf(d, ids, 99);
      const [k2, c2] = maakDoek(PB * 1.3 * dp, (PH + 70) * dp);
      omslag = { n, k, dp, k2, c2 };
    }
    const N = 44,
      ds = PH / N,
      oog = PH * 0.36,
      weg = 1 - glad((u - 0.62) / 0.36);
    if (weg <= 0) return;
    const af = S(k01(u * 1.3) * PI);
    doel.fillStyle = verloop(doel, 0, PH * (1 - glad(u) * 0.55), [`rgba(60,45,20,${0.3 * af})`, `rgba(60,45,20,${0.2 * af})`, 'rgba(60,45,20,0)']);
    doel.beginPath();
    doel.roundRect(0, 0, PB, PH, [3, 3, 9, 9]);
    doel.fill();
    // eerst op een eigen doekje, zodat het als geheel kan vervagen
    const { k2, c2: c } = omslag;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, k2.width, k2.height);
    c.setTransform(dp, 0, 0, dp, PB * 0.15 * dp, 60 * dp);
    let y = 0,
      z = 0;
    for (let i = 0; i < N; i++) {
      const r = i / N,
        h = PI * 0.86 * glad(u * 1.75 - (1 - r) * 0.62),
        y2 = y + C(h) * ds,
        z2 = z + S(h) * ds,
        f = 860 / (860 - z),
        f2 = 860 / (860 - z2),
        a = oog + (y - oog) * f,
        b = oog + (y2 - oog) * f2,
        br = PB * f,
        x = (PB - br) / 2,
        licht = C(h);
      if (b > a) c.drawImage(omslag.k, 0, (r * PH * dp) | 0, omslag.k.width, Math.ceil(ds * dp), x, a, br, b - a + 0.7);
      else {
        c.fillStyle = '#efe1bd';
        c.fillRect(x, b, br, a - b + 0.7);
      }
      c.fillStyle = licht > 0 ? `rgba(80,60,25,${(1 - licht) * 0.26})` : `rgba(80,60,25,${0.1 + (1 + licht) * 0.16})`;
      c.fillRect(x, Math.min(a, b), br, Math.abs(b - a) + 0.7);
      y = y2;
      z = z2;
    }
    // bovenaan zacht weg, voor de rand van het doek
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = verloop(c, -56, -12, ['#000', '#0000']);
    c.fillRect(-PB, -60, PB * 3, 48);
    c.globalCompositeOperation = 'source-over';
    doel.globalAlpha = weg;
    doel.drawImage(k2, -PB * 0.15, -60, PB * 1.3, PH + 70);
    doel.globalAlpha = 1;
  }

  /* ---------- polder met molen ---------- */
  const wolk = (c, x, y, m) => {
    c.beginPath();
    for (const [a, b, r] of [
      [0, 0, 5],
      [6, -3, 6.4],
      [13, -1, 5.4],
      [18, 1, 3.8]
    ]) {
      c.moveTo(x + (a + r) * m, y + b * m);
      c.arc(x + a * m, y + b * m, r * m, 0, 7);
    }
    c.rect(x, y, 18 * m, 4.6 * m);
    c.fill();
  };
  const vlucht = (c, x, y, t, m, n = 5) => {
    c.lineCap = c.lineJoin = 'round';
    for (let i = 0; i < n; i++) {
      const kant = i % 2 ? 1 : -1,
        r = Math.ceil(i / 2),
        a = x - r * 6.4 * m,
        b = y + kant * r * 2.6 * m + S(t * 1.4 + i) * 0.5,
        sl = S(t * 8.5 - r * 0.9) * 1.7 * m;
      c.lineWidth = 0.95 * m;
      c.beginPath();
      c.moveTo(a - 2.9 * m, b - sl - 0.4);
      c.quadraticCurveTo(a - 1.2 * m, b - sl * 0.6 - 0.6, a, b);
      c.quadraticCurveTo(a + 1.2 * m, b - sl * 0.6 - 0.6, a + 2.9 * m, b - sl - 0.4);
      c.stroke();
    }
  };
  function molen(c, W, H, t) {
    const n = donker();
    c.scale(W / 100, H / 100);
    c.fillStyle = verloop(c, 0, 66, n ? ['#1d3d3a', '#3d6657', '#7d9276'] : ['#b9d8d3', '#e2ead2', '#f8e9c6']);
    c.fillRect(0, 0, 100, 100);
    // zon of maan
    c.fillStyle = n ? '#f6efd31f' : '#fff6d366';
    for (const r of [15, 11]) {
      c.beginPath();
      c.arc(23, 25, r, 0, 7);
      c.fill();
    }
    c.fillStyle = n ? '#f3ecd0' : '#fff3c4';
    c.beginPath();
    c.arc(23, 25, 7.2, 0, 7);
    c.fill();
    c.fillStyle = n ? '#d9ead01f' : '#ffffffb8';
    for (const [y, m, v, o] of [
      [17, 0.85, 1.9, 70],
      [33, 0.6, 1.2, 10]
    ])
      wolk(c, ((t * v + o) % 135) - 25, y, m);
    c.strokeStyle = n ? '#dfe9cf' : '#3c5a4a';
    const vx = ((t * 7.5) % 190) - 10;
    if (vx < 140) vlucht(c, vx, 42 - vx * 0.13, t, 0.85);
    // verte: bomen en een kerkje
    c.fillStyle = n ? '#34574a' : '#a3bf9c';
    c.beginPath();
    c.moveTo(0, 70);
    for (let x = 0; x <= 100; x += 4) c.lineTo(x, 61.5 - Math.abs(S(x * 0.37)) * 2.6 - Math.abs(S(x * 0.13 + 1)) * 2);
    c.lineTo(100, 70);
    c.fill();
    c.beginPath();
    c.moveTo(9, 63);
    c.lineTo(9, 54);
    c.lineTo(11.2, 47.5);
    c.lineTo(13.4, 54);
    c.lineTo(13.4, 57);
    c.lineTo(21, 57);
    c.lineTo(22.6, 63);
    c.fill();
    c.fillStyle = verloop(c, 62, 78, n ? ['#3b6245', '#2b4d35'] : ['#a9c383', '#82a760']);
    c.fillRect(0, 63, 100, 20);
    // de molen: rietgedekt achtkant op een stenen voet
    const mx = 64;
    c.fillStyle = n ? '#5d4030' : '#a5623f';
    c.beginPath();
    c.moveTo(mx - 13, 71);
    c.lineTo(mx - 11.8, 61);
    c.lineTo(mx + 11.8, 61);
    c.lineTo(mx + 13, 71);
    c.fill();
    const romp = [
      [-11.4, 61, -6.6, 34, -2.6, 34, -4.6, 61, n ? '#6d5a40' : '#a88a5c'],
      [-4.6, 61, -2.6, 34, 2.6, 34, 4.6, 61, n ? '#594a35' : '#8d7149'],
      [4.6, 61, 2.6, 34, 6.6, 34, 11.4, 61, n ? '#41372a' : '#6c5538']
    ];
    for (const [a, b, d, e, f, g, h, i, kl] of romp) {
      c.fillStyle = kl;
      c.beginPath();
      c.moveTo(mx + a, b);
      c.lineTo(mx + d, e);
      c.lineTo(mx + f, g);
      c.lineTo(mx + h, i);
      c.fill();
    }
    c.fillStyle = n ? '#d9d2b4' : '#f6efd9';
    c.fillRect(mx - 14, 59.6, 28, 1.7);
    c.fillStyle = n ? '#f4c877' : '#3d5a49';
    c.fillRect(mx - 1.5, 50, 3, 3.6);
    c.fillRect(mx - 1.3, 42, 2.6, 3);
    c.fillStyle = n ? '#2a3b2d' : '#2f5b41';
    c.beginPath();
    c.roundRect(mx - 2.6, 63.4, 5.2, 7.6, [2.6, 2.6, 0, 0]);
    c.fill();
    c.fillStyle = n ? '#3b3226' : '#5a452e';
    c.beginPath();
    c.moveTo(mx - 7.8, 34.6);
    c.quadraticCurveTo(mx - 7, 25.4, mx, 25);
    c.quadraticCurveTo(mx + 7, 25.4, mx + 7.8, 34.6);
    c.fill();
    // wieken: een Nederlandse molen draait van voren gezien tegen de klok in
    c.save();
    c.translate(mx, 31.4);
    c.rotate(-t * 0.62 - 0.4);
    for (let i = 0; i < 4; i++) {
      c.rotate(PI / 2);
      c.fillStyle = n ? '#c9a87a73' : '#f4e4c1d9';
      c.fillRect(0.5, -26, 5, 20.5);
      c.strokeStyle = n ? '#d8c39a' : '#6b4c30';
      c.lineWidth = 0.5;
      c.beginPath();
      for (let y = -26; y <= -5; y += 3.4) {
        c.moveTo(0, y);
        c.lineTo(5.5, y);
      }
      c.moveTo(5.5, -26);
      c.lineTo(5.5, -5.6);
      c.moveTo(3, -26);
      c.lineTo(3, -5.6);
      c.stroke();
      c.lineWidth = 1.5;
      c.strokeStyle = n ? '#e6d5ad' : '#553a24';
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -27);
      c.stroke();
    }
    c.fillStyle = n ? '#e9b56a' : '#c4693c';
    c.beginPath();
    c.arc(0, 0, 2, 0, 7);
    c.fill();
    c.restore();
    // water met een zachte spiegeling
    c.fillStyle = verloop(c, 74, 100, n ? ['#5d8676', '#2f5347'] : ['#cfe3d6', '#8fbab0']);
    c.beginPath();
    c.moveTo(0, 76);
    c.quadraticCurveTo(40, 71.5, 100, 75);
    c.lineTo(100, 100);
    c.lineTo(0, 100);
    c.fill();
    c.fillStyle = n ? '#2d3f3440' : '#6c553833';
    for (let y = 76; y < 95; y += 1.6) c.fillRect(mx - 9 + (y - 76) * 0.16 + S(t * 1.7 + y * 0.9) * 1.6, y, 18 - (y - 76) * 0.32, 1.05);
    c.strokeStyle = n ? '#e6f0d640' : '#ffffffb0';
    c.lineWidth = 0.8;
    c.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const x = (i * 37 + t * (1.4 + (i % 3) * 0.5)) % 116,
        y = 79 + ((i * 7) % 17),
        l = 4 + (i % 3) * 2.5;
      c.beginPath();
      c.moveTo(x - 10, y);
      c.lineTo(x - 10 + l, y);
      c.stroke();
    }
    riet(c, t, n);
  }
  function riet(c, t, n) {
    c.lineCap = 'round';
    for (let i = 0; i < 17; i++) {
      const links = i < 10,
        x = links ? i * 3.1 - 1 : 80 + (i - 10) * 3.4,
        h = 17 + ((i * 53) % 13) - (links ? i * 0.7 : (6 - (i - 10)) * 1.4),
        w = S(t * 1.25 + i * 0.55) * 1.5 + 1.2;
      c.strokeStyle = (n ? ['#20432e', '#2b5237', '#183625'] : ['#4f7b3f', '#6a9350', '#3c6534'])[i % 3];
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x, 102);
      c.quadraticCurveTo(x, 100 - h * 0.6, x + w, 100 - h);
      c.stroke();
      if (i % 3 === 1) {
        c.strokeStyle = n ? '#7a5c3d' : '#8a5a34';
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(x + w, 100 - h);
        c.lineTo(x + w * 1.15, 95.4 - h);
        c.stroke();
      }
    }
  }

  /* ---------- verrekijker die de lucht afzoekt ---------- */
  function verrekijker(c, W, H, t) {
    const n = donker();
    c.scale(W / 100, H / 100);
    c.fillStyle = verloop(c, 0, 100, n ? ['#2b5546', '#47705a', '#28503a'] : ['#cfe2cf', '#f1ecd0', '#c3d6a4']);
    c.fillRect(0, 0, 100, 100);
    c.fillStyle = n ? '#dbead014' : '#ffffff80';
    wolk(c, ((t * 1.8 + 60) % 135) - 25, 15, 0.8);
    c.strokeStyle = n ? '#d5e3c8' : '#3c5a4a';
    const zoek = S(t * 0.75) * 0.75 + S(t * 0.31) * 0.25;
    const vx = ((t * 9) % 210) - 20;
    if (vx < 130) vlucht(c, vx, 15 + S(t * 0.5) * 2, t, 0.8);
    c.save();
    c.translate(50 + zoek * 2.2, 57 + S(t * 1.1) * 0.7);
    c.rotate(zoek * 0.055);
    c.fillStyle = n ? '#00000030' : '#22402c1f';
    for (const r of [0, 1.6, 3.2]) {
      c.beginPath();
      c.ellipse(0, 33, 40 + r, 4.4 + r, 0, 0, 7);
      c.fill();
    }
    // riem
    c.strokeStyle = n ? '#c9743f' : '#bb6335';
    c.lineWidth = 3;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-30, -14);
    c.bezierCurveTo(-46, -46, 46, -46, 30, -14);
    c.stroke();
    // buizen, van oculair naar lens
    for (const k of [-1, 1]) {
      c.save();
      c.scale(k, 1);
      const g = c.createLinearGradient(2, 0, 42, 0);
      g.addColorStop(0, '#1b3b2a');
      g.addColorStop(0.45, '#3f7a58');
      g.addColorStop(0.62, '#336848');
      g.addColorStop(1, '#17321f');
      c.fillStyle = '#1b2a20';
      c.beginPath();
      c.roundRect(11, -33, 17, 9, 3);
      c.fill();
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(12, -26);
      c.lineTo(27, -26);
      c.bezierCurveTo(31, -14, 42, -10, 43, 8);
      c.lineTo(1.5, 8);
      c.bezierCurveTo(2, -10, 11, -14, 12, -26);
      c.fill();
      c.fillStyle = '#d9b25f';
      c.fillRect(11.6, -26.4, 15.8, 1.6);
      c.restore();
    }
    c.fillStyle = '#234a34';
    c.beginPath();
    c.roundRect(-5, -15, 10, 26, 4);
    c.fill();
    c.fillStyle = '#d9b25f';
    c.beginPath();
    c.roundRect(-3.2, -19, 6.4, 8, 2);
    c.fill();
    c.fillStyle = '#9d7630';
    for (const x of [-1.7, 0, 1.7]) c.fillRect(x - 0.3, -18.4, 0.6, 6.8);
    // lenzen: daarin glijdt het landschap met een vogel voorbij
    for (const k of [-1, 1]) {
      const x = k * 22,
        y = 10,
        r = 17.6;
      c.fillStyle = verloop(c, y - 21, y + 21, ['#4b8262', '#132a1b']);
      c.beginPath();
      c.arc(x, y, r + 3.8, 0, 7);
      c.fill();
      c.fillStyle = '#0f2117';
      c.beginPath();
      c.arc(x, y, r + 1.3, 0, 7);
      c.fill();
      c.save();
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.clip();
      c.fillStyle = verloop(c, y - r, y + r, n ? ['#8db7a5', '#dfe2b8', '#f2d79a'] : ['#8fc3c4', '#dcead0', '#fbe6b0']);
      c.fillRect(x - r, y - r, r * 2, r * 2);
      const p = -zoek * 9;
      c.fillStyle = '#7fa678';
      c.beginPath();
      c.moveTo(x - r, y + r);
      for (let q = -r; q <= r + 1; q += 2) c.lineTo(x + q, y + 7.4 - Math.abs(S((q - p) * 0.33)) * 1.5 - Math.max(0, S((q - p) * 0.12)) * 2.2);
      c.lineTo(x + r, y + r);
      c.fill();
      c.fillStyle = '#4c7a4b';
      c.beginPath();
      c.moveTo(x - r, y + r);
      for (let q = -r; q <= r + 1; q += 2) c.lineTo(x + q, y + 10.6 - S((q - p * 1.7) * 0.09 + 1) * 0.6);
      c.lineTo(x + r, y + r);
      c.fill();
      c.strokeStyle = '#24402f';
      vlucht(c, x + (((t * 11) % 74) - 30), y - 4 + S(t * 0.9) * 3, t, 1.25, 3);
      // glans op het glas
      c.fillStyle = '#ffffff3d';
      c.beginPath();
      c.ellipse(x - 6.5, y - 8, 7, 3.6, -0.65, 0, 7);
      c.fill();
      const gl = ((t * 0.28 + 0.1) % 1) * 5 - 1.5;
      c.fillStyle = '#ffffff38';
      c.beginPath();
      c.moveTo(x - r + gl * 20 - 8, y + r);
      c.lineTo(x - r + gl * 20 + 8, y - r);
      c.lineTo(x - r + gl * 20 + 14, y - r);
      c.lineTo(x - r + gl * 20 - 2, y + r);
      c.fill();
      c.restore();
    }
    c.restore();
  }

  /* ---------- draaien ---------- */
  const SOORT = { boek, molen, verrekijker };
  const TEKST = {
    boek: 'Een potlood schrijft vogels in een veldboekje en vinkt ze af',
    molen: 'Een molen draait in de polder',
    verrekijker: 'Een verrekijker zoekt naar vogels'
  };
  function een(e) {
    const dp = Math.min(devicePixelRatio || 1, 3),
      b = e.clientWidth,
      h = e.clientHeight;
    if (!b || !h) return;
    const B = Math.round(b * dp),
      HH = Math.round(h * dp);
    if (e.width !== B || e.height !== HH) {
      e.width = B;
      e.height = HH;
    }
    const c = e.getContext('2d');
    c.setTransform(dp, 0, 0, dp, 0, 0);
    c.clearRect(0, 0, b, h);
    c.save();
    SOORT[e.dataset.tafereel](c, b, h, klok, dp);
    c.restore();
  }
  const alles = () => doeken.forEach(e => e.isConnected && een(e));
  function stap(nu) {
    doeken = doeken.filter(e => e.isConnected);
    if (!doeken.length) return (bezig = false);
    requestAnimationFrame(stap);
    const d = Math.min(0.05, (nu - vorig) / 1000 || 0);
    vorig = nu;
    if (document.hidden || $('.vel') || $('.quiz')) return;
    klok += d;
    for (const e of doeken) {
      const r = e.getBoundingClientRect();
      if (r.bottom > 40 && r.top < innerHeight) een(e);
    }
  }
  return {
    html: (w, x = '') =>
      (w === 'boek' ? `<div class="boekje" ${x}>` : '') +
      `<canvas class="tafereel" data-tafereel="${w}" role="img" aria-label="${TEKST[w]}"></canvas>` +
      (w === 'boek' ? '</div>' : ''),
    start() {
      kijker?.disconnect();
      doeken = $$('[data-tafereel]');
      if (!doeken.length) return;
      kijker = new ResizeObserver(alles);
      doeken.forEach(e => kijker.observe(e));
      const b = doeken.some(e => e.dataset.tafereel === 'boek');
      if (b) {
        klok = 0; // het boekje begint altijd bij het eerste blad
        blad0 = (new Date().getDate() * 3) % MODEL.length;
        document.fonts?.load('600 33px Caveat', 'Vogel').then(() => rustig() && alles());
        if (rustig()) klok = BT.klaar + 1.2;
      }
      alles();
      if (!rustig() && !bezig) {
        bezig = true;
        requestAnimationFrame(stap);
      }
    },
    // voor de tests: zet alles op een vast moment
    zet(t) {
      doeken = [];
      klok = t;
      $$('[data-tafereel]').forEach(een);
    },
    BT,
    MODEL
  };
})();
