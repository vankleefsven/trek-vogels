// Drieenvijftigste groep, stille gasten van de vlakte: korhoen, bonte kraai, slangenarend, griel en morinelplevier.
// Achtergrond: een hoge heidevlakte in de vroege nevel, met een vliegden.
function nevelvlakte(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 5311;
  const kim = 0.54 * H2;
  let g = c.createLinearGradient(0, 0, 0, kim);
  g.addColorStop(0, '#a9bcc4');
  g.addColorStop(0.5, '#dcd6cb');
  g.addColorStop(1, '#f2d5b4');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.filter = `blur(${24 * s}px)`;
  for (let i = 0; i < 16; i++) {
    c.fillStyle = `rgba(255,243,226,${rr(0.2, 0.46)})`;
    c.beginPath();
    c.ellipse(rr(0, 800) * s, rr(0.04, 0.34) * H2, rr(90, 220) * s, rr(8, 22) * s, 0, 0, 7);
    c.fill();
  }
  // bosrand in de verte
  c.filter = `blur(${7 * s}px)`;
  for (let i = 0; i < 90; i++) {
    c.fillStyle = css(hex(['#8c9a92', '#9ba69a', '#84938d'][(R() * 3) | 0]), 0.6);
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, kim - rr(0, 16) * s, rr(16, 40) * s, rr(12, 30) * s, 0, 0, 7);
    c.fill();
  }
  // vliegdennen
  const den = (x, y, h, a) => {
    c.filter = `blur(${5 * s}px)`;
    c.strokeStyle = css(hex('#6d5f54'), a);
    c.lineWidth = h * 0.06 * s;
    c.beginPath();
    c.moveTo(x * s, y);
    c.quadraticCurveTo((x + h * 0.08) * s, y - h * 0.5 * s, (x - h * 0.02) * s, y - h * 0.86 * s);
    c.stroke();
    for (let i = 0; i < 16; i++) {
      c.fillStyle = css(hex(['#5f7263', '#6d7f6a', '#54675c'][(R() * 3) | 0]), a);
      c.beginPath();
      c.ellipse((x + rr(-0.42, 0.42) * h) * s, y - rr(0.55, 1.02) * h * s, rr(0.1, 0.2) * h * s, rr(0.05, 0.1) * h * s, 0, 0, 7);
      c.fill();
    }
  };
  den(690, kim + 24 * s, 190, 0.7);
  den(596, kim + 12 * s, 100, 0.5);
  den(64, kim + 14 * s, 120, 0.5);
  c.filter = 'none';
  g = c.createLinearGradient(0, kim, 0, H2);
  g.addColorStop(0, '#c3b7a4');
  g.addColorStop(0.3, '#b09a86');
  g.addColorStop(1, '#857a5c');
  c.fillStyle = g;
  c.fillRect(0, kim + 4 * s, B, H2);
  for (let i = 0; i < 170; i++) {
    const t = R();
    c.filter = `blur(${(4 + t * 5) * s}px)`;
    c.fillStyle = css(hex(['#a87f95', '#94708a', '#b8a271', '#8c8a5c'][(R() * 4) | 0]), rr(0.26, 0.55));
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, kim + (0.05 + t * 0.44) * H2, (14 + t * 40) * s, (3 + t * 10) * s, 0, 0, 7);
    c.fill();
  }
  // nevelbanken
  c.filter = `blur(${16 * s}px)`;
  for (let i = 0; i < 9; i++) {
    c.fillStyle = `rgba(250,238,222,${rr(0.3, 0.55)})`;
    c.beginPath();
    c.ellipse(rr(0, 800) * s, kim + rr(-6, 60) * s, rr(140, 280) * s, rr(6, 15) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { buiz12, plev9, BO9, strepen7, hen21, lans21, poten21, FA21, frons, huid } = HULP6,
    { zwart } = HULP5,
    KR = SOORT.zwartekraai,
    FZ = SOORT.fazant,
    BZ = SOORT.buizerd,
    BB = SOORT.bontbek;
  const KLEI = ['#a99a62', '#8f8c58', '#b8a56e', '#7f8350'];
  const snav = (V, [bx, by], f, g, dy = 0) => {
    const q = ([x, y]) => [bx + (x - bx) * f, by + (y - by) * g + dy];
    return { boven: V.boven.map(q), beneden: V.beneden.map(q), mond: V.mond.map(q) };
  };
  // vlakke grond met stenen en pollen hei
  const vlak = y => c => {
    zaad = 5321;
    struikhei(c, 700, y + 50, 190, 8, 70);
    struikhei(c, 80, y + 50, 160, 7, 60);
    zandbult(c, [
      [-20, y + 16],
      [180, y + 2],
      [420, y - 6],
      [620, y + 2],
      [820, y + 14]
    ]);
  };
  const pollen = c => {
    zaad = 5322;
    gras(
      c,
      [
        [-10, 180, 776, 60, 96],
        [600, 810, 776, 60, 96],
        [260, 540, 780, 26, 40]
      ],
      KLEI
    );
  };
  const lang = (a, b, w) => (c, kl) => {
    stelt(c, a, kl, w, { ver: 1, teen: 0.9 });
    stelt(c, b, kl, w * 1.05, { teen: 0.9 });
  };
  Object.assign(SOORT, {
    korhoen: {
      ...FZ,
      ...snav(FZ, [146, 196], 0.92, 0.9),
      decor: nevelvlakte,
      romp: FZ.romp,
      staartf: (c, S, q) => {
        if (S.hen) return FZ.staartf(c, S, q);
        // witte onderstaart, daarna de liervormige zwarte pennen
        for (let i = 0; i < 900; i++) {
          const h = 0.62 - R() * 1.2,
            l = 20 + R() * 118 * (1 - Math.abs(h + 0.16) * 0.5);
          pluk(
            c,
            474 + Math.cos(h) * l,
            436 + Math.sin(h) * l,
            h + rr(-0.1, 0.1),
            rr(20, 32),
            hex(['#ffffff', '#f4f1e9', '#dcd8ce'][(R() * 3) | 0]),
            0.9,
            2,
            4,
            0.14
          );
        }
        const sikkel = (P, w) => {
          const u = lijn(P, 0, 60);
          c.save();
          c.shadowColor = 'rgba(20,20,30,.45)';
          c.shadowBlur = 6 * K;
          c.shadowOffsetY = 2 * K;
          c.fillStyle = '#1b1d28';
          c.beginPath();
          const n = u.length - 1,
            br = t => w * Math.min(1, 0.5 + t * 1.4) * (t > 0.86 ? Math.sqrt((1 - t) / 0.14) : 1),
            rand = z =>
              u.map(([x, y], i) => {
                const a = u[Math.max(0, i - 1)],
                  b = u[Math.min(n, i + 1)],
                  l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
                  d = br(i / n) * z;
                return [x - ((b[1] - a[1]) / l) * d, y + ((b[0] - a[0]) / l) * d];
              }),
            L = [...rand(1), ...rand(-1).reverse()];
          L.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y));
          c.closePath();
          c.fill();
          c.restore();
          c.save();
          c.beginPath();
          L.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y));
          c.clip();
          for (let i = 0; i < 260; i++) {
            const j = (R() * (n - 1)) | 0,
              z = rr(-1, 1);
            pluk(
              c,
              u[j][0] + z * w * 0.7,
              u[j][1] + z * w * 0.7,
              Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]) + z * 0.24,
              rr(10, 18),
              hex(['#3a4764', '#0f1018', '#2a3148'][(R() * 3) | 0]),
              0.5,
              0.7,
              3,
              0.2
            );
          }
          c.restore();
        };
        const V = [470, 424];
        sikkel([V, [548, 386], [606, 330], [640, 276], [690, 256], [722, 286]], 19);
        sikkel([V, [562, 408], [642, 362], [690, 318], [736, 312], [758, 342]], 20);
        sikkel([V, [566, 446], [650, 428], [710, 398], [756, 398], [770, 430]], 20);
      },
      schuif: [0, 56],
      zit: vlak(616),
      voet: poten21(
        [
          [392, 500],
          [404, 556],
          [388, 624]
        ],
        [
          [322, 500],
          [334, 560],
          [308, 630]
        ],
        15
      ),
      voor: pollen,
      kleed: {}
    },
    bontekraai: { ...KR, decor: nevelvlakte, kleed: {} },
    slangenarend: {
      ...BZ,
      ...snav(BZ, [228, 128], 1.12, 1.06, 2),
      decor: nevelvlakte,
      staart: { van: [482, 482], naar: [642, 704], dik: 1.16 },
      voor: pollen,
      kleed: {}
    },
    griel: {
      ...BB,
      ...snav(BB, [172, 214], 0.98, 1.08),
      decor: nevelvlakte,
      oog: [212, 197, 15],
      schuif: [0, 6],
      zit: vlak(664),
      voet: lang(
        [
          [424, 490],
          [446, 588],
          [426, 676]
        ],
        [
          [350, 492],
          [372, 594],
          [342, 690]
        ],
        16
      ),
      voor: pollen,
      kleed: {}
    },
    morinelplevier: {
      ...BB,
      ...snav(BB, [172, 214], 0.92, 0.84),
      decor: nevelvlakte,
      zit: vlak(622),
      voor: pollen,
      kleed: {}
    }
  });
  const veeg = (c, P, w, n, kl, a, l = 10, d = 0.9) => {
    const u = lijn(P, 0, 30);
    for (let i = 0; i < n; i++) {
      const j = (R() * (u.length - 2)) | 0,
        k = Array.isArray(kl) ? kl[(R() * kl.length) | 0] : kl;
      pluk(
        c,
        u[j][0] + rr(-w, w),
        u[j][1] + rr(-w, w),
        Math.atan2(u[j + 1][1] - u[j][1], u[j + 1][0] - u[j][0]),
        rr(0.7, 1.3) * l,
        hex(k),
        a,
        d,
        3,
        0.2
      );
    }
  };
  /* ---------- korhoen ---------- */
  const KAM = [
    [152, 168],
    [158, 152],
    [174, 142],
    [194, 143],
    [206, 156],
    [198, 165],
    [180, 162],
    [164, 170]
  ];
  SOORT.korhoen.kleed.m = {
    dons: 0.8,
    veld: velden(FA21, {
      kruin: '#1d2233',
      nek: '#1e2a48',
      wang: '#1b1f2e',
      hals: '#1c2b50',
      borst: '#1c2338',
      rug: '#1d2740',
      flank: '#201f24',
      buik: '#1f1d20',
      stuit: '#1f2a46'
    }),
    vlek: [[KAM, '#cf2f2a', 1.6]],
    snavel: ['#3a3836', '#1b1a1b'],
    ondersnavel: ['#3a3836', '#1b1a1b'],
    borstel: '#1b1f2e',
    poot: '#7d7368',
    onder: '#f1ede4',
    oog: { iris: '#2a1a14', om: '#17161a', ring: '#4a4650', ringa: 0.6 },
    staart: { kl: '#1b1d28', rand: '#2f3c58' },
    w: {
      ...gewoon('#2f2620', '#2a221d', '#4a3c30', {
        midden: { links: '#30271f', rechts: '#2a211b', rand: '#51422f', randdik: 0.2 },
        groot: { links: '#2c241e', rechts: '#f3efe4', rand: '#fbf8f0', randdik: 0.6 },
        hand: { links: '#4a3c30', rechts: '#3c3027', rand: '#7d6a52', randdik: 0.2 }
      }),
      flank: 0.8
    },
    na: (c, e) => {
      // blauwe glans over hals en borst
      for (let i = 0; i < 620; i++) {
        const x = rr(176, 290),
          y = rr(170, 420);
        if (!e.M || e.M.in(x, y) < 3) continue;
        const [dx, dy] = e.richting(x, y);
        pluk(c, x, y, Math.atan2(dy, dx) + rr(-0.1, 0.1), rr(9, 15), hex(['#3d5c9e', '#2f4a86', '#4b7cae'][(R() * 3) | 0]), 0.44, 0.9, 3, 0.18);
      }
      for (let i = 0; i < 80; i++) {
        const x = rr(150, 208),
          y = rr(140, 172);
        if (!stuk(KAM)(x, y)) continue;
        c.fillStyle = css(hex(R() < 0.5 ? '#f0705e' : '#981c1c'), 0.55);
        c.beginPath();
        c.arc(x, y, rr(0.9, 1.8), 0, 7);
        c.fill();
      }
    },
    over: c =>
      dekveren(c, FA21, {
        lang: 44,
        br: 11,
        rijen: 6,
        u: [-0.06, 0.62],
        v: [-46, 26],
        kl: () => [R() < 0.5 ? '#1f2b4a' : '#1c2136', '#33508a', 0.16]
      }),
    schild: c =>
      veeg(
        c,
        [
          [330, 418],
          [390, 440],
          [446, 450],
          [488, 446]
        ],
        6,
        700,
        ['#ffffff', '#ece8de'],
        0.95,
        15,
        1.1
      )
  };
  {
    const h = hen21({ kort: 0.92 });
    Object.assign(h, {
      hen: 1,
      veld: velden(FA21, {
        kruin: '#8a6240',
        nek: '#a5744a',
        wang: '#bd9164',
        hals: '#b58453',
        borst: '#bb8b5b',
        rug: '#8d6540',
        flank: '#bd9468',
        buik: '#a98a68',
        stuit: '#96704a'
      }),
      snavel: ['#5a5048', '#332d29'],
      ondersnavel: ['#5a5048', '#332d29'],
      borstel: '#a77c50',
      poot: '#8a7d6c'
    });
    const na = h.na;
    h.na = (c, e) => {
      na(c, e);
      bandjes(
        c,
        [
          [180, 270],
          [250, 262],
          [300, 330],
          [380, 440],
          [440, 480],
          [400, 508],
          [300, 498],
          [222, 440],
          [186, 370]
        ],
        { kl: '#3b281b', romp: FZ.romp, n: 150, stap: 16, br: 17, dik: 4.4, bol: 6, richting: e.richting, a: 0.78 }
      );
    };
    SOORT.korhoen.kleed.v = h;
  }
  /* ---------- bonte kraai ---------- */
  const GRIJSM = [
      [250, 118],
      [282, 150],
      [312, 188],
      [360, 230],
      [410, 290],
      [448, 356],
      [476, 418],
      [486, 456],
      [462, 484],
      [408, 500],
      [340, 506],
      [270, 494],
      [210, 458],
      [166, 402],
      [176, 366],
      [214, 352],
      [246, 320],
      [252, 272],
      [246, 222],
      [240, 172]
    ],
    kraai = (z, gr, o) => {
      const k = zwart(z, o);
      k.vlek = [[GRIJSM, gr, 9, 1]];
      k.onder = gr;
      const n0 = k.na;
      k.na = (c, e) => {
        n0(c, e);
        // de rafelrand van de zwarte bef
        for (let i = 0; i < 240; i++) {
          const t = R();
          pluk(c, 166 + t * 84, 366 - t * 46 + rr(-12, 4), 1.1 + rr(-0.3, 0.3), rr(20, 38), hex(z), 0.8, 1.4, 4, 0.12);
        }
        strepen(c, e, { vak: [250, 200, 470, 490], n: 90, kl: o.schacht, lang: 14, a: 0.3, dik: 1.4 });
      };
      k.over = (c, e) =>
        strepen(c, e, {
          vak: [250, 130, 480, 430],
          n: 60,
          kl: o.schacht,
          lang: 16,
          a: 0.3,
          dik: 1.4,
          waar: (x, y) => e.buiten(x, y) && y < x * 0.9 + 20
        });
      return k;
    };
  Object.assign(SOORT.bontekraai.kleed, {
    m: kraai('#1d1d22', '#9f9d98', {
      glans: '#4d5a66',
      glans2: '#5b5478',
      iris: '#3a2820',
      ring: '#36373d',
      vr: '#434b62',
      borstel: '#2a2a30',
      schacht: '#6d6b67'
    }),
    j: kraai('#2d2a27', '#979189', {
      glans: '#5b544a',
      g: 0.12,
      dons: 1.12,
      iris: '#7f98a8',
      ring: '#4b463f',
      vr: '#4d463c',
      snavel: ['#55524d', '#2b2927'],
      mondhoek: '#e59a92',
      schacht: '#665f56'
    })
  });
  /* ---------- slangenarend ---------- */
  const slang = o => {
    const k = buiz12({ licht: 0, ...o });
    k.snavel = ['#5c6066', '#2a2b30'];
    k.ondersnavel = ['#6a6d72', '#3a3b40'];
    k.schild = c => {
      huid('#b9c0c2')(c, [217, 123, 12, 10, -0.35]);
      frons(c, [252, 119, 14], o.frons);
    };
    k.oog = { iris: o.iris, om: mixh(o.wang, '#1a120c', 0.3), ring: '#efe6d2', ringa: 0.6 };
    k.poot = '#b9bdb6';
    k.staart = {
      kl: '#a08b74',
      buiten: '#cabba4',
      rand: '#ddd0ba',
      kleurT: t => (t > 0.86 && t < 0.96 ? hex('#4a392c') : Math.abs(t - 0.56) < 0.04 || Math.abs(t - 0.26) < 0.04 ? hex('#5b4738') : null)
    };
    return k;
  };
  SOORT.slangenarend.oog = [252, 120, 14];
  Object.assign(SOORT.slangenarend.kleed, {
    m: slang({
      kruin: '#8a7159',
      nek: '#84694f',
      wang: '#957b60',
      keel: '#a58c70',
      borst: '#a0866a',
      borst2: '#f5f1e8',
      buik: '#f8f5ee',
      buik2: '#f6f2ea',
      rug: '#80684f',
      zoom: '#b39a7c',
      slag: '#3d3027',
      broek: '#f3eee3',
      kopstreep: '#5f4936',
      dwars: '#a68a6c',
      borststreep: '#6f563f',
      frons: '#6a523c',
      iris: '#f4b92c',
      staart: '#a08b74'
    }),
    j: slang({
      kruin: '#b79a78',
      nek: '#a9896a',
      wang: '#c9b192',
      keel: '#e2d2b8',
      borst: '#cdb494',
      borst2: '#f6f1e6',
      buik: '#f8f4ec',
      buik2: '#f6f1e8',
      rug: '#7c6148',
      zoom: '#c6ac8a',
      slag: '#3f3128',
      broek: '#f4eee2',
      kopstreep: '#8d6f52',
      dwars: '#c0a080',
      borststreep: '#a07c5a',
      frons: '#8a6c50',
      iris: '#f2c83c',
      staart: '#a08b74'
    })
  });
  /* ---------- griel ---------- */
  const BORSTG = [
      [196, 262],
      [224, 252],
      [262, 262],
      [292, 300],
      [312, 348],
      [330, 400],
      [280, 420],
      [236, 380],
      [204, 330]
    ],
    griel = o => {
      const k = plev9({
        rug: o.rug,
        slag: o.slag,
        rand: o.rand,
        masker: o.rug,
        band: o.borst,
        smal: 1,
        snavel: ['#f0c93e', '#c9962a'],
        poot: o.poot
      });
      k.veld = velden(BO9, { kruin: o.kop, nek: o.kop, wang: o.wang, hals: o.borst, borst: o.borst, rug: o.rug, flank: o.buik, buik: o.buik });
      k.vlek = [];
      k.punt = '#1d1a1a';
      k.onderpunt = '#1d1a1a';
      k.ondersnavel = ['#eec23a', '#c9962a'];
      k.borstel = o.kop;
      k.oog = { iris: '#f2c431', om: '#5a4632', ring: '#e9dcae', ringa: 0.9, ringw: 2 };
      k.na = (c, e) => {
        // lichte strepen boven en onder het oog, donkere baard
        veeg(
          c,
          [
            [170, 194],
            [190, 174],
            [220, 168],
            [252, 182]
          ],
          3.4,
          340,
          o.licht,
          0.95,
          11
        );
        veeg(
          c,
          [
            [172, 222],
            [192, 226],
            [222, 226],
            [252, 214]
          ],
          4.4,
          420,
          o.licht,
          0.95,
          11
        );
        veeg(
          c,
          [
            [176, 238],
            [200, 243],
            [230, 240],
            [256, 228]
          ],
          2.6,
          260,
          o.donker,
          0.85,
          10
        );
        strepen7(
          c,
          [
            [182, 172],
            [200, 154],
            [236, 156],
            [264, 186],
            [282, 236],
            [262, 240],
            [252, 196],
            [220, 164]
          ],
          { n: 230, richting: e.richting, lang: 12, kl: o.donker, a: 0.7, br: 1.4 }
        );
        strepen7(c, BORSTG, { n: o.n || 260, richting: e.richting, lang: 16, kl: o.donker, a: 0.66, br: 1.5 });
        strepen7(
          c,
          [
            [300, 400],
            [360, 430],
            [430, 462],
            [420, 480],
            [340, 462]
          ],
          { n: 40, richting: e.richting, lang: 16, kl: o.donker, a: 0.4, br: 1.2 }
        );
      };
      k.w = {
        ...gewoon(o.rug, o.slag, o.rand, {
          klein: { links: '#3f3228', rechts: '#352a22', rand: '#5d4b3a', randdik: 0.2 },
          midden: { links: '#f5efe1', rechts: '#efe7d6', rand: '#fbf8f0', randdik: 0.3 },
          groot: { links: '#c3ac88', rechts: '#4a3b2e', rand: '#f0e6d0', randdik: 0.3 },
          hand: { links: '#2e2622', rechts: '#1f1a18', rand: '#6a5a48', randdik: 0.18 }
        }),
        flank: 0.9
      };
      k.staart = { kl: o.rug, rand: '#e9dfc8', buiten: '#f1e9d8', kleurT: t => (t > 0.82 ? hex('#2a2320') : null) };
      k.over = (c, e) => {
        dekveren(c, BO9, { lang: 48, br: 12, v: [-34, 32], kl: () => [mixs(o.rug, o.rand, R() * 0.25), o.rand, o.zd || 0.16, null] });
        strepen7(
          c,
          [
            [290, 262],
            [360, 272],
            [460, 320],
            [560, 390],
            [540, 410],
            [440, 372],
            [350, 330],
            [300, 300]
          ],
          { n: 150, richting: e.richting, lang: 20, kl: o.donker, a: 0.6, br: 1.7 }
        );
        // donkere vleugelbalk met een witte streep erin
        const BALK = [
          [306, 344],
          [360, 376],
          [430, 402],
          [500, 420],
          [560, 430]
        ];
        veeg(c, BALK, 9, 900, '#33281f', 0.9, 16, 1.2);
        veeg(c, BALK, 3.2, 700, '#fbf7ec', 0.95, 15, 1.1);
      };
      return k;
    };
  Object.assign(SOORT.griel.kleed, {
    m: griel({
      kop: '#b89c74',
      wang: '#c6ad86',
      borst: '#d8c39c',
      buik: '#f8f3e7',
      rug: '#a98d67',
      rand: '#dcc69c',
      slag: '#4a3b2e',
      licht: '#fbf7ec',
      donker: '#4b3826',
      poot: '#e6bd3c'
    }),
    j: griel({
      kop: '#c0a67e',
      wang: '#d0b994',
      borst: '#e4d3b2',
      buik: '#faf6ec',
      rug: '#ae946e',
      rand: '#eedfbd',
      slag: '#5a4a3a',
      licht: '#fcf9f0',
      donker: '#69523a',
      poot: '#d6b862',
      n: 130,
      zd: 0.34
    })
  });
  /* ---------- morinelplevier ---------- */
  const BUIKM = [
      [214, 372],
      [262, 356],
      [320, 372],
      [380, 420],
      [440, 452],
      [500, 468],
      [470, 494],
      [410, 512],
      [340, 508],
      [280, 480],
      [238, 432]
    ],
    ZWARTM = [
      [290, 446],
      [340, 440],
      [400, 462],
      [450, 482],
      [410, 512],
      [340, 510],
      [300, 486]
    ];
  const morinel = o => {
    const k = plev9({ rug: o.rug, slag: o.slag, rand: o.rand, masker: o.wang, band: o.borst, smal: 1, snavel: ['#332d2a', '#1b1817'], poot: o.poot });
    k.veld = velden(BO9, { kruin: o.kap, nek: o.nek, wang: o.wang, hals: o.borst, borst: o.borst, rug: o.rug, flank: o.flank, buik: o.buik });
    k.vlek = o.kastanje
      ? [
          [BUIKM, (x, y) => mix(hex('#d9864a'), hex('#a8502a'), klem((y - 370) / 100)), 8, 1],
          [ZWARTM, '#211a18', 9, 0.94]
        ]
      : [];
    k.borstel = o.wang;
    k.oog = { iris: '#20130d', om: '#4a3a2c', ring: '#efe6d2', ringa: 0.8, ringw: 1.4 };
    k.na = (c, e) => {
      strepen7(
        c,
        [
          [182, 178],
          [204, 156],
          [240, 158],
          [262, 182],
          [244, 184],
          [216, 172]
        ],
        { n: 260, richting: e.richting, lang: 10, kl: o.kapd, a: 0.8, br: 1.4 }
      );
      // brede wenkbrauwen die in de nek samenkomen
      veeg(
        c,
        [
          [172, 206],
          [188, 184],
          [214, 174],
          [242, 182],
          [264, 204],
          [276, 230]
        ],
        5,
        1100,
        o.brauw,
        0.95,
        13,
        1
      );
      strepen7(
        c,
        [
          [196, 262],
          [230, 256],
          [276, 280],
          [310, 340],
          [290, 352],
          [236, 344],
          [206, 310]
        ],
        { n: 200, richting: e.richting, lang: 9, kl: o.kapd, a: o.spik, br: 1 }
      );
      // witte borstband
      veeg(
        c,
        [
          [206, 356],
          [240, 356],
          [280, 346],
          [316, 344]
        ],
        o.bd,
        700,
        o.band,
        0.95,
        13,
        1
      );
      if (o.kastanje)
        veeg(
          c,
          [
            [208, 344],
            [242, 343],
            [280, 333],
            [312, 330]
          ],
          2.2,
          260,
          '#3a2c22',
          0.7,
          11
        );
    };
    k.staart = { kl: o.rug, rand: '#e9dfc8', buiten: '#f1e9d8', kleurT: t => (t > 0.78 && t < 0.92 ? hex('#3a302a') : null) };
    k.over = c => dekveren(c, BO9, { lang: 50, br: 12, v: [-34, 32], kl: () => [mixs(o.rug, o.donker, R() * 0.4), o.rand, o.zd] });
    return k;
  };
  Object.assign(SOORT.morinelplevier.kleed, {
    m: morinel({
      kap: '#4a382a',
      kapd: '#2a1f18',
      nek: '#8d8070',
      wang: '#e9dcc4',
      borst: '#9b8f80',
      rug: '#85735c',
      donker: '#5f5040',
      rand: '#c9a878',
      zd: 0.2,
      slag: '#4a3e33',
      flank: '#cf8048',
      buik: '#f5efe2',
      brauw: '#fcfaf4',
      band: '#fcfaf4',
      bd: 5,
      spik: 0.12,
      kastanje: 1,
      poot: '#d8b04a'
    }),
    j: morinel({
      kap: '#6d5942',
      kapd: '#33271c',
      nek: '#a48e6e',
      wang: '#e4d3b0',
      borst: '#cbb489',
      rug: '#55453a',
      donker: '#33291f',
      rand: '#e8d2a2',
      zd: 0.36,
      slag: '#43382e',
      flank: '#ddc59a',
      buik: '#f3e9d2',
      brauw: '#f3e6c4',
      band: '#f2e8d0',
      bd: 4,
      spik: 0.5,
      poot: '#c9a852'
    })
  });
  void lans21;
}
