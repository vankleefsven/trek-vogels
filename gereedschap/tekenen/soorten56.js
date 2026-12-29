// Zesenvijftigste groep, kleine gasten uit het oosten: Humes bladkoning, Pallas' boszanger, grauwe fitis, taigaboomkruiper en kleine barmsijs.
// Achtergrond: een berkenbos in oktober, met goudgeel blad en ochtendmist.
function goudbos(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800;
  zaad = 5611;
  const g = c.createLinearGradient(0, 0, 0, H2);
  g.addColorStop(0, '#dcc793');
  g.addColorStop(0.45, '#ecdfb8');
  g.addColorStop(0.7, '#d6c493');
  g.addColorStop(1, '#a8925e');
  c.fillStyle = g;
  c.fillRect(0, 0, B, H2);
  c.filter = `blur(${34 * s}px)`;
  for (let i = 0; i < 12; i++) {
    c.fillStyle = `rgba(255,248,220,${rr(0.3, 0.6)})`;
    c.beginPath();
    c.ellipse(rr(200, 640) * s, rr(0.1, 0.55) * H2, rr(60, 140) * s, rr(40, 90) * s, 0, 0, 7);
    c.fill();
  }
  // berkenstammen, ver weg en dichterbij
  for (const [x, w, a, b, f] of [
    [40, 34, 0.75, 8, 6],
    [128, 16, 0.5, -6, 9],
    [214, 10, 0.4, 4, 11],
    [520, 11, 0.4, -5, 11],
    [604, 20, 0.55, 6, 8],
    [700, 14, 0.45, -4, 10],
    [768, 40, 0.8, -10, 6]
  ]) {
    c.filter = `blur(${f * s}px)`;
    c.strokeStyle = css(hex('#eee7d6'), a);
    c.lineWidth = w * s;
    c.beginPath();
    c.moveTo(x * s, 0.82 * H2);
    c.quadraticCurveTo((x + b * 1.6) * s, 0.4 * H2, (x - b) * s, -20 * s);
    c.stroke();
    for (let i = 0; i < 9; i++) {
      c.fillStyle = css(hex('#5a4c40'), a * rr(0.3, 0.7));
      c.beginPath();
      c.ellipse((x + rr(-0.3, 0.3) * w) * s, rr(0, 0.78) * H2, w * 0.34 * s, rr(3, 7) * s, 0, 0, 7);
      c.fill();
    }
  }
  // goudgeel blad en varens
  for (let i = 0; i < 170; i++) {
    const boven = i < 100,
      x = rr(-30, 830),
      rand = Math.abs(x - 410) / 410,
      y = boven ? rr(-0.04, 0.04 + rand * 0.3) : rr(0.8 - rand * 0.08, 1.02);
    c.filter = `blur(${rr(5, 11) * s}px)`;
    c.fillStyle = css(hex(['#d9a63c', '#e3bb58', '#c98f34', '#b79a4c', '#a87a34'][(R() * 5) | 0]), rr(0.35, 0.75));
    c.beginPath();
    c.ellipse(x * s, y * H2, rr(18, 52) * s, rr(12, 30) * s, rr(-0.5, 0.5), 0, 7);
    c.fill();
  }
  c.filter = 'none';
  return k;
}
{
  const { bladk48, barm42, fluit33 } = HULP6,
    { lover } = HULP5,
    BL = SOORT.bladkoning,
    GH = SOORT.goudhaan,
    BK = SOORT.boomkruiper,
    BS = SOORT.barmsijs;
  Object.assign(SOORT, {
    humesbladkoning: { ...BL, decor: goudbos, zit: SOORT.tjiftjaf.zit, poot: '#4c4038', kleed: {} },
    pallasboszanger: { ...BL, decor: goudbos, zit: GH.zit, voor: GH.voor, poot: '#8a6a58', kleed: {} },
    grauwefitis: { ...SOORT.fitis, decor: goudbos, zit: SOORT.fitis.zit, poot: '#6a5546', kleed: {} },
    taigaboomkruiper: { ...BK, decor: goudbos, kleed: {} },
    kleinebarmsijs: { ...BS, decor: goudbos, zit: SOORT.sijs.zit, voor: SOORT.sijs.voor, romp: slank(BS.romp, 0.98), kleed: {} }
  });
  /* ---------- Humes bladkoning ---------- */
  const hume = o => {
    const k = bladk48(o),
      punt = t => (t > 0.74 ? hex(o.band) : null);
    k.w = {
      ...k.w,
      // de bovenste vleugelstreep is vaag, de onderste juist breed
      ...gewoon(mixh(o.rug, '#6e6a50', 0.3), '#4c493a', o.rand, {
        midden: { links: '#76745a', rechts: '#686650', rand: o.rand, randdik: 0.16, kleurT: t => (t > 0.86 ? hex(mixh(o.band, o.rug, 0.4)) : null) },
        groot: { links: '#625f4a', rechts: '#514e3e', rand: o.rand, randdik: 0.16, kleurT: punt },
        tert: { links: '#4c4a3c', rechts: '#403e33', rand: o.band, randr: o.band, randdik: 0.24 },
        hand: { links: '#504d3e', rechts: '#38362d', rand: o.rand, randdik: 0.18 }
      })
    };
    k.snavel = ['#3f3833', '#221e1b'];
    k.ondersnavel = ['#6a5a4a', '#3a322b'];
    k.poot = '#4c4038';
    return k;
  };
  Object.assign(SOORT.humesbladkoning.kleed, {
    m: hume({
      rug: '#8b8b6c',
      stuit: '#949473',
      keel: '#efece0',
      borst: '#e9e4d4',
      flank: '#dcd6c0',
      brauw: '#ece2c4',
      wang: '#bdb596',
      rand: '#a5a47c',
      band: '#ece6cc'
    }),
    j: hume({
      dons: 0.96,
      rug: '#908a6a',
      stuit: '#999270',
      keel: '#f1ecdc',
      borst: '#eae2cc',
      flank: '#dfd5b8',
      brauw: '#ebdcb4',
      wang: '#c2b592',
      rand: '#aca27a',
      band: '#efe3be'
    })
  });
  /* ---------- Pallas' boszanger ---------- */
  const pallas = o => {
    const k = bladk48(o);
    const over = k.over;
    k.over = (c, e) => {
      over && over(c, e);
      // donkere kruin met een gele streep over het midden
      veren(
        c,
        [
          [150, 128],
          [164, 106],
          [188, 91],
          [216, 87],
          [246, 98],
          [272, 126],
          [278, 144],
          [240, 124],
          [208, 116],
          [180, 120],
          [160, 132]
        ],
        o.kruin,
        [0.93, 0.32],
        { lang: 12, aantal: 1000, a: 0.8 }
      );
      veren(
        c,
        [
          [158, 112],
          [176, 94],
          [206, 82],
          [238, 86],
          [264, 106],
          [276, 126],
          [246, 104],
          [212, 95],
          [184, 100],
          [166, 114]
        ],
        o.geel,
        [0.93, 0.3],
        { lang: 12, aantal: 800, a: 0.85 }
      );
    };
    k.snavel = ['#4a413a', '#26211e'];
    k.w = gewoon(mixh(o.rug, '#5e6a3c', 0.3), '#45452f', o.rand, {
      midden: { links: '#5f6540', rechts: '#4f5436', rand: o.rand, randdik: 0.16, kleurT: t => (t > 0.66 ? hex(o.band) : null) },
      groot: { links: '#4d5234', rechts: '#3f432c', rand: o.rand, randdik: 0.16, kleurT: t => (t > 0.66 ? hex(o.band) : null) },
      tert: { links: '#38382a', rechts: '#2f2f24', rand: '#f6f1da', randr: '#f6f1da', randdik: 0.28 },
      hand: { links: '#48482f', rechts: '#323224', rand: o.rand, randdik: 0.2 }
    });
    return k;
  };
  Object.assign(SOORT.pallasboszanger.kleed, {
    m: pallas({
      rug: '#7f9150',
      stuit: '#eede6e',
      keel: '#f1efe0',
      borst: '#eeebda',
      flank: '#e2e0bc',
      brauw: '#f3da56',
      wang: '#aeb27c',
      rand: '#a9b562',
      band: '#f0e38a',
      kruin: '#4c5632',
      geel: '#f1dc62'
    }),
    j: pallas({
      dons: 0.98,
      rug: '#879156',
      stuit: '#eadc7c',
      keel: '#f1ecd8',
      borst: '#ede7cd',
      flank: '#e3dcb4',
      brauw: '#efd976',
      wang: '#b7b484',
      rand: '#b0b46c',
      band: '#ece0a0',
      kruin: '#5a5f3c',
      geel: '#ebdc86'
    })
  });
  /* ---------- grauwe fitis ---------- */
  const grauwf = (basis, band) => {
    const k = basis;
    k.w = gewoon(k.rugkl, '#4f4c3e', mixh(k.rugkl, '#b9b88a', 0.4), {
      groot: {
        links: mixh(k.rugkl, '#4f4c3e', 0.35),
        rechts: mixh(k.rugkl, '#4f4c3e', 0.5),
        rand: mixh(k.rugkl, '#b9b88a', 0.4),
        randdik: 0.16,
        kleurT: t => (t > 0.84 ? hex(band) : null)
      }
    });
    return k;
  };
  Object.assign(SOORT.grauwefitis.kleed, {
    m: grauwf(
      {
        rugkl: '#7f8565',
        ...lover('#7f8565', '#ebe8d8', '#f5f3ea', '#f2edca', '#55573e', {
          stuit: '#8a9068',
          ws: 1,
          keel: '#f1efe0',
          flank: '#e0ddc8',
          vl: '#4f4c3e',
          vr: '#9da07a',
          snavel: ['#4f443a', '#2a2420'],
          ondersnavel: ['#e0ae80', '#b98458'],
          poot: '#6a5546'
        })
      },
      '#f1ecd2'
    ),
    j: grauwf(
      {
        rugkl: '#83885e',
        ...lover('#83885e', '#efe9cf', '#f7f3e4', '#f1e7b2', '#5a5a3c', {
          stuit: '#8e9264',
          ws: 1,
          keel: '#f3efd8',
          flank: '#e6dfbe',
          vl: '#4f4c3e',
          vr: '#a6a674',
          snavel: ['#5a4d40', '#312923'],
          ondersnavel: ['#e2b488', '#bf8c60'],
          poot: '#735c4a'
        })
      },
      '#f3eabc'
    )
  });
  /* ---------- taigaboomkruiper ---------- */
  Object.assign(SOORT.taigaboomkruiper.kleed, {
    m: BK.kleed.n,
    j: { ...BK.kleed.n, dons: 1.12, mondhoek: '#efd08a', onder: '#f4ead6', oog: { ...BK.kleed.n.oog, ring: '#efe0c0' } }
  });
  /* ---------- kleine barmsijs ---------- */
  Object.assign(SOORT.kleinebarmsijs.kleed, {
    m: barm42({
      kop: '#9a7c5a',
      rug: '#8d6b49',
      stuit: '#c9a28e',
      keel: '#e9cfae',
      borst: '#e8c6a8',
      flank: '#dfc199',
      buik: '#f7f0e2',
      roze: '#d9706c',
      dek: '#84654a',
      rand: '#c9a273',
      streep: '#4c3826',
      sn: 110
    }),
    v: barm42({
      kop: '#957653',
      rug: '#876646',
      stuit: '#a98a66',
      keel: '#e4cba8',
      borst: '#dfc39c',
      flank: '#d9ba8e',
      buik: '#f6efe0',
      dek: '#7f6147',
      rand: '#c49d6e',
      streep: '#4a3725',
      sn: 210
    })
  });
  const barmw = k => {
    // warmbruine streep in de vleugel in plaats van een witte
    k.w.groot = { ...k.w.groot, kleurT: t => (t > 0.74 ? hex('#dcb98a') : null) };
    k.w.midden = { ...k.w.midden, kleurT: t => (t > 0.82 ? hex('#d2ac7c') : null) };
  };
  barmw(SOORT.kleinebarmsijs.kleed.m);
  barmw(SOORT.kleinebarmsijs.kleed.v);
  void fluit33;
}
