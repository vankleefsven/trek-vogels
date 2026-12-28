// Vijfenveertigste groep, geheimzinnige vogels van nat gras: porseleinhoen, kwartelkoning, bokje, waterpieper en beflijster.
// Achtergrond: een ondergelopen hooiland bij zonsopkomst, met mist tussen de pollen.
function mistwei(B, H2) {
  const k = document.createElement('canvas');
  k.width = B;
  k.height = H2;
  const c = k.getContext('2d'),
    s = B / 800,
    h = 0.5 * H2;
  zaad = 4517;
  const verf = (y0, y1, L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    for (const [t, kl] of L) g.addColorStop(t, kl);
    c.fillStyle = g;
    c.fillRect(0, y0, B, y1 - y0);
  };
  verf(0, h + 2, [
    [0, '#cfd9d4'],
    [0.55, '#efe3cb'],
    [1, '#f6dcb6']
  ]);
  const zon = c.createRadialGradient(B * 0.28, h * 0.72, 0, B * 0.28, h * 0.72, B * 0.52);
  zon.addColorStop(0, 'rgba(255,246,222,1)');
  zon.addColorStop(0.1, 'rgba(255,240,206,.92)');
  zon.addColorStop(1, 'rgba(255,232,190,0)');
  c.fillStyle = zon;
  c.fillRect(0, 0, B, h + 2);
  // wilgen en struiken lossen op in de nevel
  for (const [y, g, L, a, w] of [
    [0, 46, ['#b9bfa6', '#c6c7ac'], 0.45, 12],
    [10, 30, ['#9da98b', '#aab391'], 0.5, 8]
  ]) {
    c.filter = `blur(${w * s}px)`;
    for (let i = 0; i < 70; i++) {
      const x = rr(-40, 840),
        q = g * (0.5 + 0.5 * Math.sin(x * 0.012 + y) + 0.35 * Math.sin(x * 0.041));
      c.fillStyle = css(hex(L[(R() * L.length) | 0]), rr(a * 0.5, a));
      c.beginPath();
      c.ellipse(x * s, h + (y - q * rr(0, 1)) * s, rr(16, 44) * s, rr(10, 26) * s, 0, 0, 7);
      c.fill();
    }
  }
  c.filter = 'none';
  verf(h, H2, [
    [0, '#f0dcb8'],
    [0.14, '#d5cf9f'],
    [0.42, '#b0b676'],
    [1, '#7f9155']
  ]);
  // plassen die de lucht spiegelen
  c.filter = `blur(${5 * s}px)`;
  for (let i = 0; i < 26; i++) {
    const d = R();
    c.fillStyle = css(hex(['#f3e4c6', '#dfe2d2', '#f7ecd4'][(R() * 3) | 0]), rr(0.35, 0.75));
    c.beginPath();
    c.ellipse(rr(-20, 820) * s, h + (14 + d * 260) * s, rr(40, 110) * (0.5 + d) * s, rr(3, 9) * (0.6 + d) * s, 0, 0, 7);
    c.fill();
  }
  // graspollen, dichterbij steeds groter en waziger
  for (let r = 0; r < 6; r++) {
    const d = r / 5;
    c.filter = `blur(${(3 + d * 7) * s}px)`;
    for (let i = 0; i < 130; i++) {
      const x = rr(-20, 820),
        y = h + (10 + d * 280 + rr(-10, 30)) * s,
        l = rr(18, 44) * (0.6 + d) * s;
      c.strokeStyle = css(hex(['#a9b26c', '#8a9d56', '#c8c587', '#6f8547'][(R() * 4) | 0]), rr(0.25, 0.6));
      c.lineWidth = rr(2, 5) * (0.6 + d) * s;
      c.beginPath();
      c.moveTo(x * s, y);
      c.quadraticCurveTo((x + rr(-5, 5)) * s, y - l / 2, (x + rr(-14, 14)) * s, y - l);
      c.stroke();
    }
  }
  c.filter = `blur(${22 * s}px)`;
  for (let i = 0; i < 14; i++) {
    c.fillStyle = `rgba(255,248,232,${rr(0.18, 0.42)})`;
    c.beginPath();
    c.ellipse(rr(-60, 860) * s, h + rr(-20, 60) * s, rr(90, 220) * s, rr(8, 22) * s, 0, 0, 7);
    c.fill();
  }
  c.filter = 'none';
  // de nevel legt een zachte deken over de horizon
  const g = c.createLinearGradient(0, h - 70 * s, 0, h + 110 * s);
  g.addColorStop(0, 'rgba(251,236,210,0)');
  g.addColorStop(0.39, 'rgba(251,236,210,.96)');
  g.addColorStop(0.5, 'rgba(247,232,204,.8)');
  g.addColorStop(1, 'rgba(240,228,196,0)');
  c.fillStyle = g;
  c.fillRect(0, h - 70 * s, B, 180 * s);
  return k;
}
{
  const { ral30, FL30, pieper, snav31, HALSS8, FLANKS8, kopstreep8 } = HULP6,
    WR = SOORT.waterral,
    WH45 = SOORT.waterhoen,
    WS = SOORT.watersnip,
    GP = SOORT.graspieper,
    ME = SOORT.merel;
  const GROEN = ['#94a35a', '#7f9450', '#b3ad68', '#6d8846'];
  const NATZIT = c => {
      oever(c, [
        [-20, 668],
        [160, 650],
        [380, 634],
        [600, 646],
        [820, 664]
      ]);
      gras(
        c,
        [
          [590, 810, 676, 50, 190],
          [-10, 120, 676, 34, 170]
        ],
        GROEN
      );
    },
    NATVOOR = c =>
      gras(
        c,
        [
          [-10, 230, 776, 60, 110],
          [540, 810, 776, 66, 130],
          [230, 540, 782, 26, 56]
        ],
        GROEN
      ),
    // hooiland vol bloemen: hoge halmen, boterbloem en zuring
    HOOI = c => {
      zaad = 451;
      for (const [x, top, b, kl] of [
        [664, 300, 14, '#a8623f'],
        [742, 210, 22, '#9c5a3c'],
        [60, 330, -16, '#a8623f'],
        [112, 420, 10, '#94563c']
      ]) {
        buis(
          c,
          [
            [x, 690],
            [x + b * 0.3, (690 + top) / 2],
            [x + b, top]
          ],
          4.4,
          2.2,
          hex('#8f9a58')
        );
        for (let i = 0; i < 150; i++) {
          const t = R(),
            q = 13 * Math.sin(Math.PI * klem(0.1 + t * 0.86));
          c.fillStyle = css(
            hex(kl).map(v => v * rr(0.82, 1.2)),
            0.92
          );
          c.beginPath();
          c.ellipse(x + b - b * 0.3 * t + rr(-q, q), top - 8 + t * 116, rr(2, 4), rr(1.6, 3), rr(-1, 1), 0, 7);
          c.fill();
        }
      }
      for (const [x, y, r] of [
        [706, 400, 13],
        [776, 356, 12],
        [28, 452, 12]
      ]) {
        buis(
          c,
          [
            [x - 8, 690],
            [x - 2, (690 + y) / 2],
            [x, y]
          ],
          3.4,
          2,
          hex('#7f9450')
        );
        for (let j = 0; j < 5; j++) {
          const a = -2.8 + j * 0.62;
          const g = c.createRadialGradient(x, y, 1, x, y, r * 1.6);
          g.addColorStop(0, '#d9a821');
          g.addColorStop(1, '#f7d84a');
          c.fillStyle = g;
          c.beginPath();
          c.ellipse(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.5, r * 0.62, r * 0.5, a, 0, 7);
          c.fill();
        }
      }
      NATZIT(c);
    };
  const rek = (V, f, oog) => V.map(([x, y]) => [oog + (x - oog) * f, y]);
  void rek;
  Object.assign(SOORT, {
    porseleinhoen: { ...WR, ...snav31(WH45, [163, 196], 0.74, 0.86), decor: mistwei, zit: NATZIT, voor: NATVOOR, band: '#93a05a', kleed: {} },
    kwartelkoning: { ...WR, ...snav31(WH45, [163, 196], 0.78, 1), decor: mistwei, zit: HOOI, voor: NATVOOR, band: '#c79a7c', kleed: {} },
    bokje: { ...WS, decor: mistwei, ...snav31(WS, [204, 240], 0.66, 0.66), zit: NATZIT, voor: NATVOOR, kleed: {} },
    waterpieper: {
      ...GP,
      decor: mistwei,
      zit: c => {
        gras(
          c,
          [
            [610, 810, 690, 50, 210],
            [-10, 130, 690, 40, 190]
          ],
          GROEN
        );
        zandbult(c, [
          [-20, 640],
          [150, 618],
          [350, 604],
          [560, 616],
          [820, 646]
        ]);
      },
      voor: c =>
        gras(
          c,
          [
            [-10, 210, 776, 50, 120],
            [560, 810, 776, 56, 130]
          ],
          GROEN
        ),
      poot: '#40342c',
      kleed: {}
    },
    beflijster: { ...ME, decor: mistwei, kleed: {} }
  });
  /* ---------- porseleinhoen en kwartelkoning ---------- */
  // spikkels in de lengterichting over hals, borst en rug
  const spat = (c, e, P, n, kl, l, a) => {
    const inn = stuk(P),
      X = P.map(p => p[0]),
      Y = P.map(p => p[1]);
    for (let i = 0, j = 0; i < n * 30 && j < n; i++) {
      const x = rr(Math.min(...X), Math.max(...X)),
        y = rr(Math.min(...Y), Math.max(...Y));
      if (!inn(x, y)) continue;
      j++;
      const [dx, dy] = e.richting ? e.richting(x, y) : [0.95, 0.3];
      for (let q = 0; q < 4; q++) pluk(c, x + rr(-1.4, 1.4), y + rr(-1.4, 1.4), Math.atan2(dy, dx), l * rr(0.7, 1.2), hex(kl), a, 1.1, 3, 0.2);
    }
  };
  const NEKP = [
      [212, 156],
      [250, 176],
      [272, 236],
      [330, 262],
      [250, 300],
      [180, 320],
      [172, 250],
      [186, 210]
    ],
    BORSTP = [
      [168, 262],
      [250, 280],
      [280, 360],
      [270, 430],
      [206, 396],
      [176, 340]
    ],
    RUGP = [
      [270, 238],
      [400, 272],
      [540, 312],
      [600, 352],
      [540, 366],
      [400, 330],
      [300, 300]
    ];
  const porselein = o => {
    const k = ral30(o),
      na = k.na,
      over = k.over;
    k.na = (c, e) => {
      na(c, e);
      spat(c, e, NEKP, o.jong ? 60 : 110, '#f3efe4', 5, 0.9);
      spat(c, e, BORSTP, o.jong ? 60 : 96, '#f3efe4', 6, 0.9);
    };
    k.over = (c, e) => {
      over(c, e);
      spat(c, e, RUGP, 90, '#f4eddc', 8, 0.85);
    };
    k.onder = '#e6cb9a';
    k.staart = { kl: '#5b4630', rand: '#a48657', buiten: '#e6cb9a' };
    return k;
  };
  Object.assign(SOORT.porseleinhoen.kleed, {
    m: porselein({
      kruin: '#6b5233',
      kop: '#87909a',
      hals: '#7f8890',
      borst: '#828a90',
      nek: '#7b6442',
      rug: '#8b6c41',
      flank: '#6f5a44',
      buik: '#b8b2a4',
      teugel: '#3b352f',
      pet: '#4a3826',
      zwart: '#2a2018',
      band: '#5b4530',
      wit: '#efe8d8',
      snavel: ['#e2c24a', '#b39a3a'],
      punt: '#a9a04a',
      iris: '#7d5530',
      ring: '#6b6a66',
      vr: '#b39360',
      poot: '#93a05a',
      vlek: [
        [
          [
            [150, 178],
            [168, 176],
            [170, 204],
            [156, 212]
          ],
          '#d6562c',
          3,
          0.7
        ]
      ]
    }),
    j: porselein({
      jong: 1,
      dons: 1.02,
      kruin: '#735a3a',
      kop: '#a4937a',
      hals: '#a39074',
      borst: '#a08c70',
      nek: '#806848',
      rug: '#8f7046',
      flank: '#7a644c',
      buik: '#c8bda6',
      teugel: '#5a4a38',
      pet: '#54422e',
      zwart: '#2c231a',
      band: '#63503a',
      wit: '#ebe0c8',
      snavel: ['#b39a58', '#7f7046'],
      punt: '#6f6440',
      iris: '#5a4430',
      ring: '#9b8b70',
      vr: '#b89a68',
      poot: '#8f9660',
      vorm: { band: '#8f9660' },
      vlek: [
        [
          [
            [166, 208],
            [204, 214],
            [206, 236],
            [176, 240]
          ],
          '#e9e0ce',
          7,
          0.85
        ]
      ]
    })
  });
  const koning = o => {
    const k = ral30(o);
    k.over = (c, e) => {
      const inn = stuk(FL30);
      veren(c, FL30, o.flank, [0.98, 0.18], { lang: 22, aantal: 2400, a: 0.85 });
      for (let i = 0; i < 12; i++) {
        const x = 290 + i * 25;
        for (let j = 0; j < 120; j++) {
          const y = rr(344, 486),
            xx = x + (y - 410) * -0.2 + Math.sin(y * 0.09) * 3 + rr(-4, 4);
          if (inn(xx, y)) pluk(c, xx, y, 1.2 + rr(-0.3, 0.3), rr(6, 11), hex(o.band), 0.62, 1.3, 3, 0.2);
        }
      }
      dekveren(c, { s: [280, 262], t: [600, 352] }, { lang: 56, br: 13, rijen: 6, v: [-32, 30], kl: () => [o.zwart, o.vr, 0.5, null] });
      void e;
    };
    k.onder = o.onder;
    k.staart = { kl: '#5b4630', rand: o.vr, buiten: o.onder };
    k.w = gewoon(o.vleugel, '#5b3a26', mixh(o.vleugel, '#e0b080', 0.4), {
      klein: 0,
      midden: { links: o.vleugel, rechts: mixh(o.vleugel, '#5b3a26', 0.2), rand: mixh(o.vleugel, '#e0b080', 0.4), randdik: 0.18 },
      groot: { links: o.vleugel, rechts: mixh(o.vleugel, '#5b3a26', 0.25), rand: mixh(o.vleugel, '#e0b080', 0.4), randdik: 0.18 }
    });
    return k;
  };
  Object.assign(SOORT.kwartelkoning.kleed, {
    m: koning({
      kruin: '#8f7a52',
      kop: '#a3aab0',
      hals: '#a8abaa',
      borst: '#b3ab9a',
      nek: '#b09868',
      rug: '#a88f60',
      flank: '#ead9bd',
      buik: '#f0e6d2',
      teugel: '#b3885c',
      pet: '#5e4c30',
      zwart: '#33271c',
      band: '#a9623a',
      onder: '#ead2ae',
      snavel: ['#d9a489', '#b07f68'],
      punt: '#7d5f50',
      iris: '#7a4f2c',
      ring: '#c8b594',
      vr: '#cbb382',
      vleugel: '#a9602f',
      poot: '#c79a7c'
    }),
    j: koning({
      dons: 1.02,
      kruin: '#8f774e',
      kop: '#c8ad80',
      hals: '#cbb084',
      borst: '#cdb286',
      nek: '#b39662',
      rug: '#a98e5c',
      flank: '#ecdab8',
      buik: '#f1e5cb',
      teugel: '#a8804e',
      pet: '#665236',
      zwart: '#3a2c1e',
      band: '#c08a5c',
      onder: '#ecd4ac',
      snavel: ['#b08b78', '#86685a'],
      punt: '#5f4a40',
      iris: '#5a4430',
      ring: '#d6c09a',
      vr: '#d3b983',
      vleugel: '#ad6a3a',
      poot: '#a9948a',
      vorm: { band: '#a9948a' }
    })
  });
  /* ---------- bokje ---------- */
  const SN45 = { s: [350, 288], t: [676, 428] };
  const bokje = o => {
    const b = WS.kleed.m,
      k = {
        ...b,
        na: (c, e) => {
          strepen7(c, HALSS8, { n: 760, richting: e.richting, lang: 16, kl: o.streep, a: 0.72, br: 1.6 });
          strepen7(c, FLANKS8, { n: 420, richting: e.richting, lang: 24, kl: o.streep, a: 0.6, br: 1.8 });
          // donkere kruin zonder middenstreep, dubbele lichte wenkbrauw, donkere wang
          kopstreep8(
            c,
            [
              [
                [
                  [204, 206],
                  [230, 190],
                  [262, 184],
                  [294, 202],
                  [312, 230]
                ],
                4.6,
                260
              ],
              [
                [
                  [212, 244],
                  [240, 236],
                  [270, 238],
                  [300, 254]
                ],
                4,
                200
              ]
            ],
            o.licht,
            0.9
          );
          kopstreep8(
            c,
            [
              [
                [
                  [222, 200],
                  [246, 194],
                  [276, 200],
                  [300, 218]
                ],
                2.6,
                130
              ],
              [
                [
                  [208, 230],
                  [228, 220],
                  [250, 216],
                  [276, 222],
                  [302, 240]
                ],
                3.6,
                220
              ],
              [
                [
                  [214, 256],
                  [240, 252],
                  [268, 252],
                  [286, 260]
                ],
                3.6,
                170
              ]
            ],
            '#2c1f16',
            0.86
          );
        },
        over: c => {
          dekveren(c, WS.geo, {
            lang: 54,
            br: 11.4,
            rijen: 7,
            v: [-42, 38],
            kl: () => {
              const p = rr(0, 6),
                gl = R();
              return [
                gl < 0.5 ? '#26332c' : '#2f2a26',
                '#5a4a34',
                0.14,
                q => (Math.sin(q * 13 + p) > 0.72 ? hex(gl < 0.4 ? '#4b6b58' : '#8a5a34') : null)
              ];
            }
          });
          // twee brede goudgele banen over de rug
          const { s, t } = SN45,
            L = Math.hypot(t[0] - s[0], t[1] - s[1]),
            ux = (t[0] - s[0]) / L,
            uy = (t[1] - s[1]) / L;
          for (const [v0, v1, u0, u1] of [
            [-31, -36, -0.04, 0.7],
            [11, 0, -0.02, 0.76]
          ])
            for (let u = u1; u > u0; u -= 0.06) {
              const v = v0 + (v1 - v0) * u,
                x = s[0] + ux * u * L - uy * v,
                y = s[1] + uy * u * L + ux * v,
                h = Math.atan2(uy, ux) - 0.02;
              pen(c, [x, y], [x + Math.cos(h) * 58, y + Math.sin(h) * 58], 1, 12, {
                links: hex(o.goud),
                rechts: hex(mixh(o.goud, '#8a6a34', 0.34)),
                rand: hex(mixh(o.goud, '#fff2cc', 0.4)),
                randr: hex('#6a5230'),
                randdik: 0.3,
                punt: 0.5,
                spits: 1.4,
                schaduw: 0.28
              });
            }
        }
      };
    k.staart = { kl: '#33281f', rand: '#7d6444', buiten: '#4b3a2a' };
    return k;
  };
  Object.assign(SOORT.bokje.kleed, {
    m: bokje({ streep: '#5b3f28', licht: '#ecd9ae', goud: '#ecc873' }),
    j: bokje({ streep: '#6d4e34', licht: '#e6cfa0', goud: '#dcb868' })
  });
  /* ---------- waterpieper ---------- */
  const wpieper = o => {
    const k = pieper(o),
      na = k.na;
    if (o.effen)
      k.na = c => {
        for (let i = 0; i < 26; i++) pluk(c, rr(240, 380), rr(380, 460), 0.9 + rr(-0.2, 0.2), rr(12, 20), hex(o.streep), 0.34, 1, 3, 0.2);
      };
    k.na = (na0 => (c, e) => {
      na0(c, e);
      // witte wenkbrauw, van de snavel tot ver achter het oog
      for (let i = 0; i < 220; i++) {
        const t = R();
        pluk(
          c,
          150 + t * 104,
          126 - Math.sin(t * 2.2) * 15 + t * 24 + rr(-3, 3) * (0.4 + Math.sin(t * 3)),
          0.02 + t * 0.6,
          rr(8, 14),
          hex(o.brauw),
          0.8,
          0.9,
          3,
          0.14
        );
      }
    })(o.effen ? k.na : na);
    k.poot = '#40342c';
    k.snavel = ['#4a423b', '#2a2521'];
    k.ondersnavel = o.snav || ['#8f7a5e', '#5a4c3e'];
    k.staart = { kl: '#4d453b', buiten: '#f3efe4', rand: '#8a7f69' };
    return k;
  };
  Object.assign(SOORT.waterpieper.kleed, {
    m: wpieper({
      effen: 1,
      kruin: '#8b9093',
      rug: '#85796a',
      keel: '#f0d9c8',
      wang: '#8f9395',
      borst: '#ecc2ab',
      flank: '#e6cdb8',
      buik: '#f4ebdf',
      streep: '#7a6552',
      brauw: '#f6f0e4',
      dek: '#786c5c',
      rand: '#c8b89c'
    }),
    w: wpieper({
      kruin: '#87796a',
      rug: '#85775f',
      keel: '#f7f2e6',
      wang: '#94866f',
      borst: '#f0e8d6',
      flank: '#e8dcc4',
      buik: '#f8f4ea',
      streep: '#594836',
      brauw: '#f8f3e6',
      dek: '#76684f',
      rand: '#c6b796',
      fn: 30
    })
  });
  /* ---------- beflijster ---------- */
  const BEF = [
    [130, 272],
    [160, 286],
    [206, 280],
    [244, 252],
    [266, 262],
    [252, 304],
    [212, 334],
    [168, 340],
    [138, 322]
  ];
  const bef = o => {
    const b = ME.kleed[o.basis];
    return {
      ...b,
      ...o.extra,
      vlek: [[BEF, o.bef, 5, o.befa || 0.97]],
      na: undefined,
      over: (c, e) => {
        // elke buikveer heeft een licht randje
        druppels(c, e, {
          vak: [150, 350, 470, 516],
          n: 170,
          kl: o.veer,
          rand: o.zoom,
          los: () => 21,
          maat: () => 13,
          waar: (x, y) => y > 352 && e.buiten(x, y)
        });
      },
      w: {
        ...b.w,
        midden: { links: o.veer, rechts: mixh(o.veer, '#0f0f10', 0.2), rand: o.zoom, randdik: 0.16 },
        groot: { links: o.veer, rechts: mixh(o.veer, '#0f0f10', 0.2), rand: o.zilver, randdik: 0.26 },
        arm: { links: o.veer, rechts: mixh(o.veer, '#0f0f10', 0.3), rand: o.zilver, randdik: 0.5 },
        tert: { links: o.veer, rechts: mixh(o.veer, '#0f0f10', 0.2), rand: o.zilver, randr: o.zilver, randdik: 0.36 },
        hand: { links: o.veer, rechts: mixh(o.veer, '#0f0f10', 0.3), rand: o.zilver, randdik: 0.34 }
      }
    };
  };
  Object.assign(SOORT.beflijster.kleed, {
    m: bef({
      basis: 'm',
      bef: '#f8f4ea',
      veer: '#28272a',
      zoom: '#7d7a78',
      zilver: '#b9b6b0',
      extra: { snavel: ['#e8b440', '#b9862c'], punt: '#4a3a24', oog: { om: '#1b1a1c', iris: '#2b1a14', ring: '#4a4648', ringa: 0.7 } }
    }),
    v: bef({
      basis: 'v',
      bef: '#d8c8b0',
      befa: 0.86,
      veer: '#57483a',
      zoom: '#b3a28a',
      zilver: '#b5a892',
      extra: { oog: { om: '#43382d', iris: '#2b1a14', ring: '#7d6a50', ringa: 0.8 } }
    })
  });
}
