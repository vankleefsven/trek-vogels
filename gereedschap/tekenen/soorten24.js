// Vierentwintigste groep, ganzen: kolgans, brandgans, rotgans, toendrarietgans en grote canadese gans.
// Achtergrond: een ondergelopen polder in de winter, met een dijk, een sloot en verre ganzen in de lucht.
function winterpolder(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = H2 * 0.42;
  zaad = 419;
  const vul = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach(([p, q]) => g.addColorStop(p, q));
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  vul(0, h + 2, [
    [0, '#b9cbd6'],
    [0.55, '#dfe4e2'],
    [1, '#f3e6d3']
  ]);
  const zon = c.createRadialGradient(B * 0.3, h * 0.8, 0, B * 0.3, h * 0.8, B * 0.6);
  zon.addColorStop(0, 'rgba(255,241,214,.95)');
  zon.addColorStop(1, 'rgba(255,241,214,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h);
  // lange wolkenbanden
  c.filter = `blur(${13 * s}px)`;
  for (let i = 0; i < 22; i++) {
    c.fillStyle = `rgba(${R() < 0.6 ? '255,250,240' : '172,188,198'},${rr(0.16, 0.42)})`;
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, rr(10, 230) * s, rr(80, 210) * s, rr(5, 15) * s, rr(-0.05, 0.05), 0, 7);
    c.fill();
  }
  // een v van ganzen, heel ver weg
  c.filter = `blur(${1.5 * s}px)`;
  c.strokeStyle = 'rgba(92,98,102,.42)';
  c.lineWidth = 1.9 * s;
  c.lineCap = 'round';
  for (let i = -7; i < 7; i++) {
    const x = (596 + Math.abs(i) * 17 + rr(-3, 3)) * s,
      y = (76 + i * (i < 0 ? 5.4 : 7.4) + rr(-2, 2)) * s,
      w = rr(6, 8) * s;
    c.beginPath();
    c.moveTo(x - w, y - w * 0.5);
    c.quadraticCurveTo(x - w * 0.3, y - w * 0.3, x, y);
    c.quadraticCurveTo(x + w * 0.3, y - w * 0.5, x + w, y - w * 0.6);
    c.stroke();
  }
  // dijk met een rij bomen
  c.filter = `blur(${5 * s}px)`;
  c.fillStyle = 'rgba(134,146,112,.62)';
  c.beginPath();
  c.moveTo(-20, h + 8 * s);
  c.lineTo(-20, h - 16 * s);
  c.quadraticCurveTo(B * 0.4, h - 27 * s, B + 20, h - 13 * s);
  c.lineTo(B + 20, h + 8 * s);
  c.fill();
  for (let i = 0; i < 15; i++) {
    const x = (30 + i * 54 + rr(-14, 14)) * s,
      l = rr(24, 46) * s;
    c.strokeStyle = 'rgba(108,106,94,.42)';
    c.lineWidth = 3 * s;
    c.beginPath();
    c.moveTo(x, h - 18 * s);
    c.lineTo(x, h - 18 * s - l);
    c.stroke();
    c.fillStyle = 'rgba(128,124,108,.28)';
    c.beginPath();
    c.ellipse(x, h - 22 * s - l, 13 * s, 20 * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  vul(h, H2, [
    [0, '#dcd9c8'],
    [0.16, '#b6c1ba'],
    [0.55, '#8ea9ac'],
    [1, '#688992']
  ]);
  // graslandjes die net boven water uitkomen
  c.filter = `blur(${8 * s}px)`;
  for (let i = 0; i < 26; i++) {
    const q = R();
    c.fillStyle = css(hex(['#98a566', '#aeb077', '#86995c'][(R() * 3) | 0]), rr(0.3, 0.62));
    c.beginPath();
    c.ellipse(rr(-40, 840) * s, h + (4 + q * 44) * s, rr(50, 130) * s, (2 + q * 5) * s, 0, 0, 7);
    c.fill();
  }
  c.save();
  c.beginPath();
  c.rect(0, h + 10 * s, B, H2);
  c.clip();
  c.filter = `blur(${2.6 * s}px)`;
  for (let i = 0; i < 220; i++) {
    const y = R() ** 1.4,
      l = (20 + y * 120) * rr(0.5, 1.2);
    c.fillStyle = R() < 0.6 ? `rgba(255,248,230,${rr(0.1, 0.36)})` : `rgba(54,80,92,${rr(0.05, 0.17)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + (14 + y * (H2 / s - h / s)) * s, l * s, (1 + y * 3.6) * s, 0, 0, 7);
    c.fill();
  }
  c.restore();
  c.filter = 'none';
  return k;
}
{
  const { golfjes, FLANK, kuiken, GANS, GANSHALS, dunner, hoog, randen, RUG14: RUG, ZIJ14: ZIJ } = HULP6;
  // hals korter of langer: alles boven y 340 schuift mee met de kop
  const hals = (V, f) => {
    const d = (340 - 210) * (1 - f),
      p = ([x, y, ...r]) => [x, y >= 340 ? y : y < 210 ? y + d : 340 - (340 - y) * f, ...r],
      s = ([x, y]) => [x, y + d];
    return {
      ...V,
      romp: V.romp.map(p),
      oog: [V.oog[0], V.oog[1] + d, V.oog[2]],
      boven: V.boven.map(s),
      beneden: V.beneden.map(s),
      mond: V.mond.map(s),
      basis: [V.basis[0], V.basis[1] + d, V.basis[2] + d],
      richt: V.richt.map(([x, y, r]) => [...p([x, y]), r]),
      zak: d
    };
  };
  // kleinere snavel
  const bek = (V, f, g = f) => {
      const [px, py] = [186, V.basis[1] + 26],
        k = ([x, y]) => [px + (x - px) * f, py + (y - py) * g];
      return { ...V, boven: V.boven.map(k), beneden: V.beneden.map(k), mond: V.mond.map(k) };
    },
    polder = (riet = []) => ({
      decor: winterpolder,
      zit: c => {
        rietkant(c, [[716, 250, 10, 12], [752, 190, 10, 20], [782, 280, 9, 8], [22, 270, 9, -8], [50, 350, 8, -12], ...riet], 520);
        rimpels(c, 440, 580, 60);
      },
      voor: c => {
        spiegel(c, 562, { lijf: [176, 706], midden: [430, 300] });
        gras(
          c,
          [
            [-10, 150, 776, 40, 84],
            [650, 810, 776, 40, 90]
          ],
          ['#a3a862', '#8c9a58', '#bcb478']
        );
      }
    }),
    G = GANS,
    laag =
      f =>
      ([x, y]) => [x, y >= 340 ? y : y < 210 ? y + 130 * (1 - f) : 340 - (340 - y) * f];
  const F = { kolgans: 0.9, brandgans: 0.8, rotgans: 0.78, toendrarietgans: 0.96, canadesegans: 1.12 };
  Object.assign(SOORT, {
    kolgans: { ...bek(hals({ ...G, romp: dunner(GANSHALS, 0.96) }, F.kolgans), 0.86, 0.9), ...polder(), kleed: {} },
    brandgans: { ...bek(hals({ ...G, romp: dunner(GANSHALS, 0.9) }, F.brandgans), 0.56, 0.66), ...polder(), kleed: {} },
    rotgans: { ...bek(hals({ ...G, romp: dunner(GANSHALS, 0.94) }, F.rotgans), 0.6, 0.66), ...polder(), kleed: {} },
    toendrarietgans: { ...bek(hals({ ...G, romp: dunner(GANSHALS, 0.94) }, F.toendrarietgans), 0.9, 0.94), ...polder(), kleed: {} },
    canadesegans: { ...bek(hals({ ...G, romp: dunner(GANSHALS, 0.84) }, F.canadesegans), 0.86, 0.84), ...polder(), kleed: {} }
  });
  const KONT = [
    [600, 520],
    [660, 470],
    [716, 456],
    [700, 490],
    [640, 540],
    [570, 576]
  ];
  const vleugel = o =>
    gewoon(o.dek, o.slag || '#4d443b', o.licht, {
      klein: { links: o.dek, rechts: mixh(o.dek, '#3a332c', 0.12), rand: o.licht, randdik: 0.2 },
      midden: {
        links: o.dek,
        rechts: o.dek,
        rand: o.licht,
        randdik: o.rd || 0.2,
        ...(o.band ? { kleurT: t => (t > 0.62 && t < 0.86 ? hex(o.band) : null) } : {})
      },
      groot: {
        links: o.dek,
        rechts: o.dek,
        rand: o.licht,
        randdik: o.rd || 0.2,
        ...(o.band ? { kleurT: t => (t > 0.66 && t < 0.88 ? hex(o.band) : null) } : {})
      },
      tert: {
        links: o.dek,
        rechts: o.dek,
        rand: o.licht,
        randr: o.licht,
        randdik: 0.18,
        ...(o.band ? { kleurT: t => (t > 0.72 && t < 0.9 ? hex(o.band) : null) } : {})
      }
    });
  // golvende dwarsbanden op de flank
  const banden = (c, e, kl, n = 6, a = 0.7, br = 8) => {
    const inn = stuk(ZIJ);
    for (let j = 0; j < n; j++)
      for (let i = 0; i < 240; i++) {
        const q = R(),
          x = 318 + j * ((590 - 318) / n) + q * 40 + rr(-br, br) * 0.6,
          y = 470 + q * 126;
        if (!inn(x, y) || e.M.in(x, y) < 0.9) continue;
        pluk(c, x, y, 0.2 + rr(-0.2, 0.2), rr(8, 14), hex(kl), a, 0.8, 4, 0.2);
      }
  };
  /* ---------- grijze ganzen: kolgans en toendrarietgans ---------- */
  const grijs = o => {
    const p = laag(o.f);
    return {
      dons: 0.92,
      veld: hoog({ kop: o.kop, borst: o.borst, rug: o.rug, flank: o.flank, stuit: o.rug, hals: o.hals }, 222, 130 + 130 * (1 - o.f)),
      vlek: [[KONT, '#f4f1e8', 6, 1], ...(o.vlek || [])],
      na: (c, e) => {
        golfjes(c, FLANK, o.donker, 420, 0.3);
        randen(c, e, ZIJ, o.licht, 34);
        randen(c, e, RUG, o.licht, 30);
        // zachte groeven in de hals
        for (let i = 0; i < 170; i++) {
          const x = rr(200, 288),
            [, y] = p([x, rr(196, 326)]);
          if (e.M.in(x, y) > 0.7) pluk(c, x, y, 1.25 + rr(-0.15, 0.15), rr(12, 22), hex(o.groef), 0.3, 0.6, 3, 0.15);
        }
        // zwarte dwarsvlekken op de buik
        if (o.buik)
          for (const [x0, y0, l, w] of [
            [212, 512, 44, 5],
            [238, 532, 70, 8],
            [300, 520, 50, 5],
            [330, 546, 84, 8],
            [402, 534, 52, 6],
            [262, 554, 54, 6],
            [452, 552, 46, 5],
            [386, 556, 40, 5]
          ])
            for (let i = 0; i < l * 3; i++) {
              const q = rr(-0.5, 0.5);
              pluk(
                c,
                x0 + q * l + rr(-3, 3),
                y0 + Math.sin(q * 5 + x0) * 5 + rr(-w, w) * (1 - Math.abs(q) * 1.6),
                0.1 + rr(-0.3, 0.3),
                rr(9, 16),
                hex('#2b2420'),
                0.85,
                0.8,
                4,
                0.2
              );
            }
      },
      schild: o.schild,
      onder: '#f4f1e8',
      snavel: o.snavel,
      snavelT: o.snavelT,
      punt: o.punt,
      borstel: o.borstel || o.kop,
      oog: { om: o.oogom || mixh(o.kop, '#2b2420', 0.4), iris: '#2c1b14', ring: o.ring || mixh(o.kop, '#ffffff', 0.12) },
      mondhoek: o.mondhoek,
      wingschaduw: 0.36,
      w: vleugel(o),
      staart: { kl: '#5d5248', rand: '#f3f0e6', buiten: '#f3f0e6' }
    };
  };
  const pk = f => P => P.map(laag(f));
  const KOL = pk(F.kolgans)([
    [172, 188],
    [170, 150],
    [176, 118],
    [194, 100],
    [208, 106],
    [204, 128],
    [200, 150],
    [202, 172],
    [196, 192],
    [184, 196]
  ]);
  Object.assign(SOORT.kolgans.kleed, {
    m: grijs({
      f: F.kolgans,
      kop: '#8d7a66',
      hals: '#92806b',
      borst: '#a39179',
      rug: '#74675a',
      flank: '#85786a',
      groef: '#5f5142',
      donker: '#54493f',
      licht: '#d3c7b2',
      dek: '#6b5f53',
      snavel: ['#eba092', '#c97468'],
      punt: '#f4ebdd',
      borstel: '#f7f4ec',
      buik: 1,
      vlek: [[KOL, '#faf8f1', 4, 1]]
    }),
    j: grijs({
      f: F.kolgans,
      kop: '#8a7864',
      hals: '#907f6b',
      borst: '#a5947d',
      rug: '#786b5e',
      flank: '#8b7e70',
      groef: '#675a4a',
      donker: '#5c5046',
      licht: '#c9bda8',
      dek: '#71655a',
      snavel: ['#e2ab8c', '#bb7f66'],
      punt: '#4f453d',
      borstel: '#5a4c3f'
    })
  });
  // oranje band over de zwarte snavel
  const snavelband = (V, kl) => c => {
    const [px, py] = [186, V.basis[1] + 26],
      k = hex(kl),
      f = 0.9,
      g = 0.94,
      b0 = GANS.boven,
      q = ([x, y]) => [px + (x - px) * f, py + (y - py) * g + 0];
    c.save();
    c.beginPath();
    const d = V.zak,
      vorm = lijn([...b0.map(([x, y]) => q([x, y + d])), ...[...GANS.beneden].reverse().map(([x, y]) => q([x, y + d]))], 1);
    vorm.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    c.clip();
    const g2 = c.createLinearGradient(118, 0, 156, 0);
    g2.addColorStop(0, css(k, 0));
    g2.addColorStop(0.16, css(k, 0.96));
    g2.addColorStop(0.84, css(k, 0.96));
    g2.addColorStop(1, css(k, 0));
    c.fillStyle = g2;
    c.fillRect(100, 100, 80, 160);
    c.restore();
  };
  const TR = {
    f: F.toendrarietgans,
    kop: '#5b4738',
    hals: '#6a5545',
    borst: '#a08d76',
    rug: '#6b5c4e',
    flank: '#7a6a5a',
    groef: '#40322a',
    donker: '#4b3f35',
    licht: '#dacdb6',
    dek: '#5f5145',
    snavel: ['#3a3532', '#1d1a19'],
    punt: '#1d1a19',
    borstel: '#4a392d'
  };
  Object.assign(SOORT.toendrarietgans.kleed, {
    m: grijs({ ...TR, schild: snavelband(SOORT.toendrarietgans, '#ee8a34') }),
    j: grijs({
      ...TR,
      kop: '#6d5a4a',
      hals: '#796654',
      borst: '#a89680',
      flank: '#827364',
      licht: '#cbbea7',
      groef: '#55463a',
      schild: snavelband(SOORT.toendrarietgans, '#d99a62')
    })
  });
  /* ---------- zwarte ganzen: brandgans, rotgans en canadese gans ---------- */
  const zwartg = o => {
    const q = pk(o.f),
      Z = o.zwart;
    return {
      dons: 0.9,
      veld: hoog({ kop: Z, borst: o.borst, rug: o.rug, flank: o.flank, stuit: o.stuit || o.rug, hals: Z }, 222, 130 + 130 * (1 - o.f)),
      vlek: [
        [KONT, '#f8f6ef', 6, 1],
        [
          [
            ...q([
              [166, 178],
              [168, 126],
              [192, 98],
              [224, 88],
              [262, 98],
              [286, 130],
              [290, 166],
              [286, 212],
              [288, 262],
              [300, 306]
            ]),
            ...o.kraag,
            ...q([
              [188, 330],
              [198, 262],
              [200, 214],
              [190, 184]
            ])
          ],
          (x, y) => mix(hex(Z), hex(o.glans), klem(0.5 + Math.sin(x * 0.05 + y * 0.03) * 0.5) * 0.5),
          4,
          1
        ],
        ...(o.vlek || [])
      ],
      na: (c, e) => {
        golfjes(c, FLANK, o.donker, 260, 0.24);
        if (o.randen !== 0) randen(c, e, ZIJ, o.licht, 34);
        randen(c, e, RUG, o.licht, 30);
        o.band2 && banden(c, e, o.band2, o.bn || 7, 0.5);
        o.na && o.na(c, e);
      },
      onder: '#f8f6ef',
      snavel: ['#3b3a3d', '#161618'],
      punt: '#161618',
      borstel: o.borstel || Z,
      oog: { om: Z, iris: '#2a1c16', ring: '#4a4644' },
      wingschaduw: 0.36,
      w: vleugel(o),
      staart: { kl: '#1f1e20', rand: '#3a383a', buiten: '#1f1e20' }
    };
  };
  const GEZICHT = pk(F.brandgans)([
      [168, 184],
      [168, 138],
      [184, 108],
      [212, 96],
      [238, 100],
      [250, 118],
      [252, 146],
      [246, 178],
      [228, 200],
      [206, 206],
      [186, 194]
    ]),
    TEUGEL = pk(F.brandgans)([
      [176, 140],
      [192, 130],
      [212, 128],
      [216, 136],
      [198, 142],
      [182, 152]
    ]),
    KRAAGB = [
      [330, 372],
      [322, 410],
      [296, 452],
      [256, 486],
      [206, 502],
      [152, 498],
      [146, 440],
      [168, 372]
    ],
    KRAAGR = [
      [344, 372],
      [344, 412],
      [318, 456],
      [276, 494],
      [216, 522],
      [156, 520],
      [142, 440],
      [168, 372]
    ],
    KRAAGC = [
      [318, 348],
      [300, 366],
      [270, 380],
      [232, 386],
      [196, 380],
      [174, 366]
    ];
  Object.assign(SOORT.brandgans.kleed, {
    m: zwartg({
      f: F.brandgans,
      zwart: '#1b1a1c',
      glans: '#33313a',
      borst: '#1b1a1c',
      rug: '#8e959b',
      flank: '#d9d8d2',
      donker: '#a5a49f',
      licht: '#f2f1ec',
      dek: '#8b949c',
      band: '#26272a',
      rd: 0.24,
      kraag: KRAAGB,
      borstel: '#1b1a1c',
      randen: 0,
      band2: '#b9b9b5',
      vlek: [
        [GEZICHT, '#f8f2df', 3, 1],
        [TEUGEL, '#1b1a1c', 3, 0.95]
      ]
    }),
    j: kuiken({
      kl: k => (parseInt(k.slice(1, 3), 16) > 0x99 ? '#dcd9ce' : '#8b8880'),
      streep: '#6d6a63',
      vlek: '#e4e1d6',
      snavel: ['#4b494a', '#2a292a'],
      punt: '#1d1c1d',
      borstel: '#d8d4c4',
      ring: '#a5a196',
      bek: {}
    })
  });
  // witte streepjes opzij in de hals
  const halsvlekje = f => c => {
    const p = laag(f);
    for (const [x0, y0, a] of [
      [232, 214, 0.2],
      [238, 224, 0.1],
      [244, 234, 0]
    ])
      for (let i = 0; i < 70; i++) {
        const q = R(),
          [x, y] = p([x0 + q * 38, y0 + (0.5 - q) * 20]);
        pluk(c, x, y + rr(-2.4, 2.4), a - 0.4 + rr(-0.2, 0.2), rr(7, 12), hex('#f4f1e8'), 0.85, 0.8, 3, 0.2);
      }
  };
  const ROT = {
    f: F.rotgans,
    zwart: '#201e1f',
    glans: '#38343a',
    borst: '#201e1f',
    rug: '#4d4742',
    flank: '#6b645d',
    donker: '#3c3733',
    licht: '#8f877c',
    dek: '#494440',
    slag: '#28262a',
    kraag: KRAAGR
  };
  Object.assign(SOORT.rotgans.kleed, {
    m: zwartg({ ...ROT, band2: '#a69e92', bn: 6, na: halsvlekje(F.rotgans) }),
    j: zwartg({
      ...ROT,
      zwart: '#2c2928',
      glans: '#3c3836',
      borst: '#2c2928',
      rug: '#57504a',
      flank: '#6f6760',
      dek: '#544d47',
      licht: '#f0ede4',
      rd: 0.3,
      randen: 0
    })
  });
  const WANG = pk(F.canadesegans)([
    [204, 158],
    [222, 152],
    [246, 122],
    [262, 124],
    [262, 152],
    [250, 182],
    [226, 200],
    [198, 200],
    [190, 184]
  ]);
  Object.assign(SOORT.canadesegans.kleed, {
    m: zwartg({
      f: F.canadesegans,
      zwart: '#1a191b',
      glans: '#33313a',
      borst: '#d8cbb5',
      rug: '#7b6b59',
      flank: '#a18f79',
      donker: '#6e5f4f',
      licht: '#d6c8af',
      dek: '#6f604f',
      kraag: KRAAGC,
      vlek: [[WANG, '#faf8f2', 3, 1]]
    }),
    j: kuiken({
      kl: k => (parseInt(k.slice(1, 3), 16) > 0x99 ? '#e0cc72' : '#87794a'),
      streep: '#7a6e44',
      vlek: '#ead98c',
      snavel: ['#4b4946', '#2b2a28'],
      punt: '#1d1c1b',
      borstel: '#dcc868',
      ring: '#a89650',
      bek: {}
    })
  });
  Object.assign(HULP6, { grijs24: grijs, zwartg24: zwartg, snavelband24: snavelband, hals24: hals, bek24: bek, laag24: laag, KRAAGR24: KRAAGR });
}
