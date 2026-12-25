// Getekende vogels: een plaat waarop je inzoomt op details en per kleed vergelijkt, en een oefening op de tekening zelf.
// Maten zijn in tekeneenheden (800 breed, 760 hoog). d = details: p = plek van de stip, r = plek van de ring als je bent ingezoomd (per kleed kan het anders), z = midden en vergroting, vak = waar je mag tikken (ellipsen).
'use strict';
const PLATEN = {
  baardman: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jonge man', w: 'Jonge vrouw' },
    kop: {
      m: 'Zwarte baardstreep, oranjegele snavel',
      v: 'Zandbruin, zonder zwart',
      j: 'Zwarte teugel, oranjegele snavel',
      w: 'Grijze teugel, donkere snavel'
    },
    heel: {
      m: ['Volwassen man', 'Grijze kop, zwarte baardstreep en een zwarte onderstaart.'],
      v: ['Volwassen vrouw', 'Zandbruine kop, geen baardstreep en een lichte onderstaart.'],
      j: ['Jonge man', 'Geelbruin met een zwarte rug. In oktober ziet hij eruit als een volwassen man.'],
      w: ['Jonge vrouw', 'Geelbruin met een zwarte rug. Je kent haar aan de donkere snavel.']
    },
    d: [
      {
        n: 'baardstreep',
        p: [136, 166],
        r: { m: [137, 128], v: [137, 128], j: [133, 97], w: [133, 97] },
        z: [165, 118, 2.7],
        vak: [[137, 125, 34, 58]],
        t: {
          m: ['Zwarte baardstreep', 'Hangt vanaf het oog naar beneden. Alleen volwassen mannen hebben hem.'],
          v: ['Geen baardstreep', 'Haar kop is effen zandbruin.'],
          j: ['Zwarte teugel', 'Een grote zwarte vlek tussen oog en snavel. Een baardstreep heeft hij nog niet.'],
          w: ['Grijze teugel', 'Kleiner en doffer dan bij een jonge man.']
        }
      },
      {
        n: 'snavel',
        p: [46, 126],
        r: { m: [92, 101], v: [92, 101], j: [92, 101], w: [92, 101] },
        z: [122, 100, 3.3],
        vak: [[94, 102, 38, 24]],
        t: {
          m: ['Oranjegele snavel', 'Kort en spits. Het oog is geel tot oranje.'],
          v: ['Vaak wat doffer', 'Haar snavel is meestal minder fel dan die van de man.'],
          j: ['Al fel gekleurd', 'Zijn oog is eerst donkerbruin, dan grijs en later geel.'],
          w: ['Donkere snavel', 'Zwartig, bruin of dof geel. Dat verschil met een jonge man zie je al in het nest.']
        }
      },
      {
        n: 'rug',
        p: [330, 214],
        z: [300, 205, 2.1],
        vak: [[312, 190, 52, 100]],
        t: {
          m: ['Oranjebruine rug', 'Warm van kleur, zonder zwarte vlek.'],
          v: ['Zandbruine rug', 'Soms met donkere streepjes of vlekjes.'],
          j: ['Zwarte rug', 'Een grote zwarte vlek. Zo groot zie je hem bij volwassen vogels niet.'],
          w: ['Zwarte rug', 'Net als bij een jonge man.']
        }
      },
      {
        n: 'vleugel',
        p: [262, 330],
        z: [290, 335, 1.9],
        vak: [[285, 335, 105, 140]],
        t: {
          m: ['Zwart, wit en roestbruin', 'De vleugels zijn kort. In vlucht hoor je ze snorren.'],
          v: ['Dezelfde vleugel', 'Zwart, wit en roestbruin, net als bij de man.'],
          j: ['Donkere vleugel', 'Meer zwart, met lichte randjes aan de veren.'],
          w: ['Donkere vleugel', 'Meer zwart, met lichte randjes aan de veren.']
        }
      },
      {
        n: 'onderstaart',
        p: [392, 514],
        z: [385, 490, 2.5],
        vak: [[392, 508, 100, 36]],
        t: {
          m: ['Zwarte onderstaart', 'Alleen de volwassen man heeft die.'],
          v: ['Lichte onderstaart', 'Het zwart van de man ontbreekt.'],
          j: ['Lichte onderstaart', 'Nog niet zwart, zoals bij een volwassen man.'],
          w: ['Lichte onderstaart', 'Bij haar blijft die altijd licht.']
        }
      },
      {
        n: 'staart',
        p: [612, 606],
        z: [585, 590, 1.8],
        vak: [[590, 595, 190, 130]],
        t: {
          m: ['Lange staart', 'Hij heet ernaar. Panurus komt van de Griekse woorden voor uitzonderlijk en staart.'],
          v: ['Lange staart', 'Met witte randen, net als bij de man.'],
          j: ['Veel zwart in de staart', 'Bij volwassen vogels is de staart oranjebruin met witte randen.'],
          w: ['Veel zwart in de staart', 'Net als bij een jonge man.']
        }
      }
    ]
  }
};
const lagenVan = id => [`${TREK.app}fotos/${id}-riet.webp?f=2`, ...Object.keys(PLATEN[id].kl).map(k => `${TREK.app}fotos/${id}-${k}l.webp?f=2`)];
const laagSrc = (id, k) => `${TREK.app}fotos/${id}-${k}l.webp?f=2`;
const decor = id => `<img class="pl-riet" src="${TREK.app}fotos/${id}-riet.webp?f=2" alt="" draggable="false">`;
// een rond of vierkant uitsnede van de tekening: m = midden, en hoeveel eenheden er in de breedte passen
const uitsnede = (id, k, [x, y], breed) =>
  `<span class="pl-uit" style="--w:${(80000 / breed).toFixed(1)}%;--x:${(((breed / 2 - x) / 800) * 100).toFixed(2)}%;--y:${(((breed / 2 - y) / 760) * 100).toFixed(2)}%">${decor(id)}<img src="${laagSrc(id, k)}" alt="" loading="lazy" decoding="async" draggable="false"></span>`;

/* ---------- de plaat op de soortpagina ---------- */
let PL = null; // { id, k: kleed, d: detail of -1 }
const plaatHtml = (id, k) => {
  const P = PLATEN[id];
  PL = { id, k, d: -1 };
  return `<div class="plaat" id="plaat"><div class="pl-doek">${decor(id)}<div class="pl-cam">${Object.keys(P.kl)
    .map(
      c =>
        `<img class="pl-laag ${c === k ? 'aan' : ''}" data-k="${c}" src="${laagSrc(id, c)}" alt="${c === k ? `Tekening van een baardman, ${P.heel[c][0].toLowerCase()}` : ''}" decoding="async" draggable="false">`
    )
    .join('')}</div><button class="pl-vlak" data-a="plaatuit" aria-label="Hele vogel tonen"></button>${P.d
    .map(
      (d, i) =>
        `<button class="pl-stip" data-a="plaatd" data-w="${i}" style="left:${d.p[0] / 8}%;top:${d.p[1] / 7.6}%;--i:${i}" aria-label="Zoom in op de ${d.n}"><i>${i + 1}</i></button>`
    )
    .join('')}<i class="pl-ring" aria-hidden="true"></i></div>
 <div class="kleden pl-kl" role="group" aria-label="Kleed">${Object.entries(P.kl)
   .map(([c, n]) => `<button data-a="plaatk" data-w="${c}" aria-pressed="${c === k}">${n}</button>`)
   .join('')}</div>
 <div class="pl-tekst"><button data-a="plaats" data-w="-1" aria-label="Vorige detail">${IC.terug}</button><div id="pltekst" aria-live="polite">${plaatTekst()}</div><button class="vooruit" data-a="plaats" data-w="1" aria-label="Volgende detail">${IC.terug}</button></div></div>`;
};
const plaatTekst = () => {
  const P = PLATEN[PL.id],
    [a, b] = PL.d < 0 ? P.heel[PL.k] : P.d[PL.d].t[PL.k];
  return `<small>${PL.d < 0 ? 'Tik op een stip' : `${PL.d + 1} van ${P.d.length}`}</small><b>${a}</b><p>${b}</p>`;
};
function plaatZet(o) {
  const el = $('#plaat');
  if (!el || !PL) return;
  Object.assign(PL, o);
  const d = PLATEN[PL.id].d[PL.d],
    cam = $('.pl-cam', el),
    [x, y, s] = d ? d.z : [400, 380, 1];
  el.classList.toggle('in', !!d);
  // het decor beweegt minder mee dan de vogel, dat geeft diepte
  cam.style.transform = `translate(${50 - (x / 8) * s}%,${50 - (y / 7.6) * s}%) scale(${s})`;
  $('.pl-doek>.pl-riet', el).style.transform = d ? `translate(${(400 - x) / 26}%,${(380 - y) / 26}%) scale(${1.16 + s * 0.06})` : '';
  const r = $('.pl-ring', el);
  if (d) {
    const [a, b] = d.r?.[PL.k] || d.p;
    r.style.left = 50 + ((a - x) / 8) * s + '%';
    r.style.top = 50 + ((b - y) / 7.6) * s + '%';
  }
  for (const i of $$('.pl-laag', el)) i.classList.toggle('aan', i.dataset.k === PL.k);
  for (const b of $$('.pl-kl button', el)) b.setAttribute('aria-pressed', b.dataset.w === PL.k);
  const t = $('#pltekst');
  t.innerHTML = plaatTekst();
  t.classList.remove('wissel');
  t.offsetWidth;
  t.classList.add('wissel');
}
const plaatStap = n => {
  const l = PLATEN[PL.id].d.length;
  plaatZet({ d: ((PL.d + 1 + n + l + 1) % (l + 1)) - 1 });
};
// opzij vegen over de tekening is een detail verder of terug
function plaatVeeg() {
  const e = $('.pl-doek');
  let x0, y0;
  e.addEventListener('touchstart', v => ([x0, y0] = [v.touches[0].clientX, v.touches[0].clientY]), { passive: true });
  e.addEventListener(
    'touchend',
    v => {
      const dx = v.changedTouches[0].clientX - x0,
        dy = v.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        PL.veeg = Date.now();
        plaatStap(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );
}
const koppenHtml = id =>
  blok(
    'oog',
    'Kijk naar de kop',
    `<div class="pl-koppen">${Object.keys(PLATEN[id].kl)
      .map(
        k =>
          `<button data-a="plaatkop" data-w="${k}">${uitsnede(id, k, [172, 118], 250)}<b>${PLATEN[id].kl[k]}</b><small>${PLATEN[id].kop[k]}</small></button>`
      )
      .join('')}</div><button class="kn breed" data-a="oefenplaat" data-w="${id}">Oefen op de tekening</button>`
  );

const plaatKaart = v =>
  `<button class="reiskaart plaatkaart" data-a="soort" data-w="${v.id}">${uitsnede(v.id, 'm', [175, 125], 270)}<span><small>Extra, helemaal getekend</small><b>${v.nl}</b><span>Bekijk hem van dichtbij</span></span>${IC.pijl}</button>`;

/* ---------- oefenen op de tekening ---------- */
// tik: wijs een detail aan. kleed: man, vrouw of jong? kop: zoek de juiste kop uit vier.
const PLV = ['tik', 'kleed', 'kop'];
const vraagTik = (id, k, i) => ({ t: 'tik', sp: id, kl: k, d: i, u: PLATEN[id].d[i].t[k][1], f: '' });
const vraagKleed = (id, k, dicht) => ({ t: 'kleed', sp: id, kl: k, dicht, juist: k, u: `${PLATEN[id].kop[k]}.`, f: '' });
const vraagKop = (id, k) => ({ t: 'kop', sp: id, kl: k, juist: k, o: schud(Object.keys(PLATEN[id].kl)), u: `${PLATEN[id].kop[k]}.`, f: '' });
const wijs = (st, w) => {
  const [x, y] = w.split(' ').map(Number);
  return PLATEN[st.sp].d[st.d].vak.some(([a, b, c, d]) => ((x - a) / c) ** 2 + ((y - b) / d) ** 2 <= 1);
};
const plaatGoed = st => (st.t === 'tik' ? wijs(st, Q.gek) : Q.gek === st.juist);
function plaatLes(id) {
  const k = schud(Object.keys(PLATEN[id].kl)),
    j = kies1(['j', 'w']);
  return [
    vraagTik(id, 'm', 0),
    vraagKleed(id, kies1(['v', 'm'])),
    vraagTik(id, 'm', 4),
    vraagKop(id, k[0]),
    vraagTik(id, j, 2),
    vraagKleed(id, j === 'j' ? 'w' : 'j', 1),
    vraagKop(id, k[1]),
    vraagKleed(id, j)
  ];
}
function plaatVraag(st, na) {
  const P = PLATEN[st.sp],
    naam = k => P.heel[k][0].toLowerCase(),
    dis = na ? 'disabled' : '';
  if (st.t === 'tik') {
    const [a, b, c, d] = P.d[st.d].vak[0],
      [x, y] = Q.gek ? Q.gek.split(' ') : [];
    return `<h2>Tik op de <mark>${P.d[st.d].t[st.kl][0].toLowerCase()}</mark></h2><p class="pl-wie">${P.heel[st.kl][0]}</p><button class="pl-tik" data-a="${na ? '' : 'plaattik'}" ${dis} aria-label="Tekening, tik op het juiste detail">${decor(st.sp)}<img src="${laagSrc(st.sp, st.kl)}" alt="" draggable="false">${na ? `<i class="pl-doel" style="left:${(a - c) / 8}%;top:${(b - d) / 7.6}%;width:${c / 4}%;height:${d / 3.8}%"></i>` : ''}${Q.gek ? `<i class="pl-tip ${na ? (Q.ok ? 'ok' : 'mis') : ''}" style="left:${x / 8}%;top:${y / 7.6}%"></i>` : ''}</button>`;
  }
  const kl = c => `${Q.gek === c ? 'gek' : ''} ${na && c === st.juist ? 'ok' : na && Q.gek === c ? 'mis' : ''}`;
  if (st.t === 'kleed')
    return `<h2>Wie zie je hier?</h2><div class="pl-toon">${st.dicht ? uitsnede(st.sp, st.kl, [172, 118], 300) : `<span class="pl-heel">${decor(st.sp)}<img src="${laagSrc(st.sp, st.kl)}" alt="" draggable="false"></span>`}</div><div class="opties">${Object.entries(
      P.kl
    )
      .map(([c, n]) => `<button data-a="kies" data-w="${c}" ${dis} class="mid ${kl(c)}">${n}</button>`)
      .join('')}</div>`;
  return `<h2>Welke is de <mark>${naam(st.juist)}</mark>?</h2><div class="opties platen pl-vier">${st.o
    .map(
      (c, i) =>
        `<button data-a="kies" data-w="${c}" ${dis} class="${kl(c)}" ${na ? '' : `aria-label="Tekening ${i + 1}"`}>${uitsnede(st.sp, c, [172, 118], 262)}${na ? `<span>${P.kl[c]}</span>` : ''}</button>`
    )
    .join('')}</div>`;
}
const PLAATDOEN = {
  plaatd: w => plaatZet({ d: +w }),
  plaatk: w => plaatZet({ k: w }),
  plaats: w => plaatStap(+w),
  plaatuit() {
    if (PL.d >= 0 && Date.now() - (PL.veeg || 0) > 500) plaatZet({ d: -1 });
  },
  plaatkop(w) {
    $('.vel').scrollTo({ top: 0, behavior: 'smooth' });
    plaatZet({ k: w, d: 0 });
  },
  oefenplaat: w => start({ soort: 'oefen', titel: `De ${laag(BIJ[w])}`, ids: [w], terug: w, st: plaatLes(w) }),
  plaattik(w, b, e) {
    if (Q.fase !== 'kies') return;
    const r = $('.pl-tik').getBoundingClientRect();
    Q.gek = `${Math.round(((e.clientX - r.left) / r.width) * 800)} ${Math.round(((e.clientY - r.top) / r.height) * 760)}`;
    quiz();
  }
};
