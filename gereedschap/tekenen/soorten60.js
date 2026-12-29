// Zestigste groep, tussen torens en tuinen: alpengierzwaluw, vale gierzwaluw, rotsduif, monniksparkiet en bruinkopdiksnavelmees.
// Achtergrond: de daken van een oude stad in warm avondlicht, met een kerktoren.
function avonddaken(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 6011;
  const g = c.createLinearGradient(0, 0, 0, H2);
  g.addColorStop(0, '#a8c0cb');
  g.addColorStop(0.35, '#d6d8cc');
  g.addColorStop(0.62, '#f3dcb4');
  g.addColorStop(1, '#e2bd8c');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  for (let i = 0; i < 12; i++) {
    c.filter = `blur(${rr(14, 28) * s}px)`;
    c.fillStyle = `rgba(255,246,224,${rr(0.3, 0.6)})`;
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, rr(0.08, 0.46) * H2, rr(70, 170) * s, rr(8, 20) * s, 0, 0, 7);
    c.fill();
  }
  const huis = (x, w, top, nok, kl, dak, f) => {
    c.filter = `blur(${f * s}px)`;
    c.fillStyle = kl;
    c.fillRect(x * s, top * H2, w * s, H2);
    c.fillStyle = dak;
    c.beginPath();
    c.moveTo((x - 8) * s, top * H2 + 2);
    c.lineTo((x + w / 2) * s, nok * H2);
    c.lineTo((x + w + 8) * s, top * H2 + 2);
    c.fill();
  };
  // toren in de verte
  c.filter = `blur(${7 * s}px)`;
  c.fillStyle = '#b9a48c';
  c.fillRect(642 * s, 0.4 * H2, 52 * s, H2);
  c.fillStyle = '#8b8781';
  c.beginPath();
  c.moveTo(634 * s, 0.4 * H2);
  c.lineTo(668 * s, 0.15 * H2);
  c.lineTo(702 * s, 0.4 * H2);
  c.fill();
  // rijen daken
  for (let i = 0; i < 9; i++)
    huis(-30 + i * 98 + rr(-10, 10), rr(80, 110), rr(0.62, 0.67), rr(0.53, 0.58), '#cdb294', ['#b07a5c', '#a56d52', '#94756a'][i % 3], 8);
  for (let i = 0; i < 7; i++)
    huis(
      -50 + i * 134 + rr(-12, 12),
      rr(112, 140),
      rr(0.78, 0.83),
      rr(0.66, 0.7),
      ['#bf9676', '#c9a887', '#ad8468'][i % 3],
      ['#93583f', '#7f5f54', '#a2664a'][i % 3],
      5
    );
  // verlichte ramen
  c.filter = `blur(${3.4 * s}px)`;
  for (let i = 0; i < 26; i++) {
    c.fillStyle = `rgba(255,232,170,${rr(0.4, 0.8)})`;
    c.fillRect(rr(0, 790) * s, rr(0.84, 0.97) * H2, 13 * s, 20 * s);
  }
  c.filter = 'none';
  return k;
}
{
  const { gier16, holen23, park16, vorkje, maat39 } = HULP6,
    GZ = SOORT.gierzwaluw,
    HD = SOORT.holenduif,
    PK = SOORT.parkiet,
    ST = SOORT.staartmees;
  Object.assign(SOORT, {
    alpengierzwaluw: { ...GZ, decor: avonddaken, romp: slank(GZ.romp, 1.1), wdik: 1.1, staartf: vorkje(0.8), kleed: {} },
    valegierzwaluw: { ...GZ, decor: avonddaken, romp: slank(GZ.romp, 1.03), kleed: {} },
    rotsduif: { ...HD, decor: avonddaken, zit: SOORT.zwarteroodstaart.zit, voor: SOORT.zwarteroodstaart.voor, poot: '#c8505a', kleed: {} },
    monniksparkiet: { ...PK, ...maat39(PK, [156, 160], 1.02, 0.96), decor: avonddaken, kleed: {} },
    bruinkopdiksnavelmees: { ...ST, ...maat39(ST, [138, 212], 1.12, 1.62), decor: ruigteveld, poot: '#8f7a72', kleed: {} }
  });
  /* ---------- alpengierzwaluw ---------- */
  const BUIK = [
      [176, 292],
      [214, 306],
      [262, 330],
      [320, 372],
      [370, 420],
      [392, 456],
      [352, 486],
      [290, 478],
      [232, 442],
      [192, 390],
      [174, 340]
    ],
    KEEL = [
      [140, 176],
      [160, 178],
      [186, 190],
      [196, 210],
      [180, 228],
      [156, 232],
      [138, 218],
      [135, 198]
    ],
    alpen = o => {
      const k = gier16(o);
      k.vlek = [
        [KEEL, o.wit, 4, 0.95],
        [BUIK, o.wit, 6, 1]
      ];
      return k;
    };
  Object.assign(SOORT.alpengierzwaluw.kleed, {
    m: alpen({
      dons: 0.86,
      kop: '#7b6a59',
      rug: '#75644f',
      borst: '#7f6d59',
      keel: '#f3ede0',
      wit: '#f6f1e6',
      glans: '#a08c74',
      vl: '#51453a',
      rand: '#95826c'
    }),
    j: alpen({
      dons: 0.92,
      kop: '#806f5d',
      rug: '#7a6954',
      borst: '#84725e',
      keel: '#f3ede0',
      wit: '#f3ecdd',
      glans: '#a8947c',
      vl: '#574a3e',
      rand: '#ddcfb6',
      rd: 0.14,
      schub: '#d6c8ae',
      punt: [548, 588]
    })
  });
  /* ---------- vale gierzwaluw ---------- */
  Object.assign(SOORT.valegierzwaluw.kleed, {
    m: gier16({
      dons: 0.84,
      kop: '#8a7965',
      rug: '#7d6c59',
      borst: '#84735f',
      keel: '#efe7d6',
      voorhoofd: '#c6b8a0',
      glans: '#b09d84',
      vl: '#5a4c3f',
      rand: '#a5927a',
      schub: '#a8967f'
    }),
    j: gier16({
      dons: 0.9,
      kop: '#93826d',
      rug: '#86755f',
      borst: '#8d7c67',
      keel: '#f2ebdb',
      voorhoofd: '#d6c9b2',
      glans: '#b8a68c',
      vl: '#625447',
      rand: '#dccdb2',
      rd: 0.13,
      schub: '#d2c3a8',
      punt: [548, 588]
    })
  });
  /* ---------- rotsduif ---------- */
  const balk = (a, b) => t => (t > a && t < b ? hex('#1f2125') : null);
  const rots = o => {
    const k = holen23(o),
      g = w => ({ links: w, rechts: mixh(w, '#6b727c', 0.18), rand: mixh(w, '#dfe2e4', 0.4), randdik: 0.12 });
    k.oog = { ...k.oog, iris: o.iris, ring: '#7d868f' };
    k.w = {
      ...k.w,
      ...gewoon(o.dek, '#3a3d44', '#c3c8cd', {
        // twee brede, zwarte balken over de hele vleugel
        midden: { ...g(o.dek), kleurT: balk(0.6, 1.01) },
        groot: { ...g(o.dek), kleurT: balk(0.56, 0.94) },
        tert: { ...g(o.dek), randr: mixh(o.dek, '#dfe2e4', 0.4), kleurT: balk(0.44, 0.7) },
        arm: { links: o.dek, rechts: mixh(o.dek, '#5a6069', 0.4), rand: '#8f969e', randdik: 0.14 },
        hand: { links: '#4a4e56', rechts: '#373a41', rand: '#8a9098', randdik: 0.12 }
      })
    };
    return k;
  };
  Object.assign(SOORT.rotsduif.kleed, {
    m: rots({
      rug: '#aeb5bd',
      kop: '#5f6a78',
      borst: '#7a7c8a',
      buik: '#a2a9b2',
      dek: '#b6bcc3',
      glans: ['#2f9a72', '#8a5a94'],
      snavel: ['#4a4a4e', '#26262a'],
      punt: '#1e1e22',
      iris: '#d9702c'
    }),
    j: rots({
      rug: '#a8abae',
      kop: '#74787e',
      borst: '#8a8786',
      buik: '#a6a8aa',
      dek: '#adb0b3',
      snavel: ['#6a6664', '#45423f'],
      punt: '#3a3735',
      iris: '#8a6a4c'
    })
  });
  const washuid = c => {
    // wit kussentje boven op de snavel
    const V = SOORT.rotsduif.boven,
      [x, y] = V.reduce((a, b) => (b[0] > a[0] ? b : a));
    c.save();
    c.shadowColor = 'rgba(30,30,34,.4)';
    c.shadowBlur = 3 * K;
    c.fillStyle = '#efece6';
    c.beginPath();
    c.ellipse(x - 15, y - 5, 12, 6.4, -0.5, 0, 7);
    c.fill();
    c.restore();
  };
  SOORT.rotsduif.kleed.m.schild = washuid;
  /* ---------- monniksparkiet ---------- */
  const GRIJS = [
      [132, 128],
      [150, 96],
      [180, 78],
      [206, 80],
      [212, 104],
      [212, 140],
      [222, 178],
      [246, 214],
      [262, 262],
      [262, 320],
      [232, 356],
      [190, 352],
      [160, 310],
      [142, 250],
      [132, 190]
    ],
    monnik = o => {
      const k = park16(o);
      k.vlek = [[GRIJS, o.grijs, 9, 1]];
      k.na = (c, e) => {
        // geschubde borst: elk veertje heeft een lichte rand
        const inn = stuk(GRIJS);
        for (let r = 0; r < 11; r++)
          for (let i = 0; i < 12; i++) {
            const x = 146 + i * 12 + (r % 2) * 6,
              y = 208 + r * 14 + i * 2;
            if (!inn(x, y) || (e.M && e.M.in(x, y) < 0.8)) continue;
            c.strokeStyle = css(hex(o.schubje), 0.62);
            c.lineWidth = 1.7;
            c.beginPath();
            c.arc(x, y, 6.4, 0.5, 2.7);
            c.stroke();
          }
      };
      k.borstel = o.grijs;
      k.poot = '#8b8a86';
      k.w = gewoon(o.rug, '#4c6f98', o.rand, {
        midden: { links: o.rug, rechts: o.rug, rand: o.rand, randdik: 0.2 },
        groot: { links: o.rug, rechts: mixh(o.rug, '#4c6f98', 0.3), rand: o.rand, randdik: 0.2 },
        tert: { links: o.rug, rechts: o.rug, rand: o.rand, randr: o.rand, randdik: 0.18 },
        arm: { links: '#5478a0', rechts: '#43638a', rand: '#7f9cba', randdik: 0.14 },
        hand: { links: '#4c6f98', rechts: '#34486a', rand: '#7f9cba', randdik: 0.14 }
      });
      return k;
    };
  Object.assign(SOORT.monniksparkiet.kleed, {
    m: monnik({
      groen: '#7fa851',
      nek: '#7fa851',
      rug: '#6f9a48',
      borst: '#b9bcae',
      buik: '#b8cc7e',
      rand: '#98bb68',
      staart: '#5f9668',
      lang: 0.72,
      grijs: '#bfc0ba',
      schubje: '#f2f1ea',
      snavel: ['#d9a878', '#b27e54'],
      ondersnavel: ['#cf9c6c', '#a87650'],
      ring: '#d9d7cd',
      iris: '#5a3d28'
    }),
    j: monnik({
      dons: 0.98,
      groen: '#8ab05c',
      nek: '#8ab05c',
      rug: '#7ba354',
      borst: '#bfc3ac',
      buik: '#c0d18a',
      rand: '#a5c376',
      staart: '#6da070',
      lang: 0.6,
      grijs: '#b9c0ac',
      schubje: '#e6e9d8',
      snavel: ['#c9a480', '#a37e5e'],
      ondersnavel: ['#c09a76', '#9a7658'],
      ring: '#cfcfc2',
      iris: '#4a3a2e'
    })
  });
  /* ---------- bruinkopdiksnavelmees ---------- */
  const dik = o => ({
    dons: o.dons || 1.25,
    veld: [
      [180, 130, o.kop, 1.4],
      [250, 124, o.kop, 1.4],
      [300, 160, o.kop, 1.3],
      [150, 220, o.wang, 1.3],
      [220, 220, o.wang, 1.2],
      [150, 280, o.keel, 1.3],
      [200, 300, o.borst, 1.4],
      [160, 350, o.borst, 1.4],
      [210, 390, o.borst, 1.3],
      [270, 430, o.buik, 1.3],
      [340, 440, o.buik, 1.3],
      [390, 420, o.flank, 1.2],
      [330, 220, o.nek, 1.3],
      [360, 260, o.rug, 1.4],
      [392, 310, o.rug, 1.2],
      [410, 360, o.rug, 1.1]
    ],
    na: (c, e) => {
      // vage, roodbruine streepjes op keel en borst
      strepen(c, e, { vak: [138, 240, 260, 360], n: 80, kl: o.streep, lang: 15, a: 0.24, dik: 1.4 });
    },
    onder: o.flank,
    snavel: o.snavel,
    ondersnavel: o.snavel,
    borstel: o.wang,
    oog: { om: mixh(o.kop, '#1c1310', 0.4), iris: '#2a1a13', ring: mixh(o.kop, '#e8d6c0', 0.3), ringa: 0.6 },
    wingschaduw: 0.36,
    w: gewoon(o.vleugel, '#6d5644', o.vrand, {
      midden: { links: o.vleugel, rechts: mixh(o.vleugel, '#6d5644', 0.3), rand: o.vrand, randdik: 0.24 },
      groot: { links: o.vleugel, rechts: mixh(o.vleugel, '#6d5644', 0.4), rand: o.vrand, randdik: 0.26 },
      arm: { links: o.vleugel, rechts: '#7a5a46', rand: o.vrand, randdik: 0.34 },
      tert: { links: '#8a6d56', rechts: '#775d49', rand: o.vrand, randr: o.vrand, randdik: 0.2 },
      hand: { links: '#75604f', rechts: '#5d4b3e', rand: '#a3866c', randdik: 0.2 }
    }),
    st: ['#7b6452', '#8a725e', '#a08873']
  });
  Object.assign(SOORT.bruinkopdiksnavelmees.kleed, {
    m: dik({
      kop: '#b8784f',
      wang: '#c69a78',
      keel: '#ddbb9e',
      borst: '#dcc0a6',
      buik: '#dfcab0',
      flank: '#cdb193',
      nek: '#a97a58',
      rug: '#9a7a60',
      streep: '#a3603e',
      vleugel: '#a8623e',
      vrand: '#c98a62',
      snavel: ['#8d7c70', '#5d4f47']
    }),
    j: dik({
      dons: 1.32,
      kop: '#b98a66',
      wang: '#cbaa8c',
      keel: '#e2cbb2',
      borst: '#e2cdb6',
      buik: '#e6d6c0',
      flank: '#d6c0a6',
      nek: '#b08c6e',
      rug: '#a68b72',
      streep: '#b88a6a',
      vleugel: '#b27a56',
      vrand: '#d2a27e',
      snavel: ['#b09c8c', '#7d6c60']
    })
  });
}
