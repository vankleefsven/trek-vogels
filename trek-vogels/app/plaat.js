// Getekende vogels: een plaat waarop je inzoomt op details en per kleed vergelijkt, en een oefening op de tekening zelf.
'use strict';
// Er zijn drie achtergronden, die de vogels delen: riet, water en tuin.
const rietSrc = id => `${TREK.app}fotos/${id === 'baardman' ? id : BIJ[id].extra === 'water' ? 'fuut' : 'roodborst'}-riet.webp?f=2`;
const lagenVan = id => [rietSrc(id), ...Object.keys(PLATEN[id].kl).flatMap(k => [laagSrc(id, k), kopSrc(id, k)])];
// een klein kopje, gemaakt met gereedschap/koppen.py
const kopSrc = (id, k) => `${TREK.app}fotos/${id}-${k}k.webp?f=2`;
const laagSrc = (id, k) => `${TREK.app}fotos/${id}-${k}l.webp?f=2`;
const decor = id => `<img class="pl-riet" src="${rietSrc(id)}" alt="" draggable="false">`;
// een rond of vierkant uitsnede van de tekening: m = midden, en hoeveel eenheden er in de breedte passen
const uitsnede = (id, k, [x, y], breed) =>
  `<span class="pl-uit" style="--w:${(80000 / breed).toFixed(1)}%;--x:${(((breed / 2 - x) / 800) * 100).toFixed(2)}%;--y:${(((breed / 2 - y) / 760) * 100).toFixed(2)}%">${decor(id)}<img src="${laagSrc(id, k)}" alt="" loading="lazy" decoding="async" draggable="false"></span>`;

// een kuiken is kleiner dan zijn ouders: dan heeft een kleed een eigen uitsnede (uitk) en eigen plekken per detail (bij)
const uitVan = (id, k) => PLATEN[id].uitk?.[k] || PLATEN[id].uit;
const detail = (id, k, i) => {
  const d = PLATEN[id].d[i];
  return d?.bij?.[k] ? { ...d, r: 0, ...d.bij[k] } : d;
};
const vogelkop = (id, k, m) =>
  m
    ? uitsnede(id, k, m, m[2])
    : `<span class="pl-uit klaar">${decor(id)}<img src="${kopSrc(id, k)}" alt="" loading="lazy" decoding="async" draggable="false"></span>`;

/* ---------- de plaat op de soortpagina ---------- */
let PL = null; // { id, k: kleed, d: detail of -1 }
const plaatHtml = (id, k) => {
  const P = PLATEN[id];
  PL = { id, k, d: -1 };
  return `<div class="plaat" id="plaat"><div class="pl-doek">${decor(id)}<div class="pl-cam">${Object.keys(P.kl)
    .map(
      c =>
        `<img class="pl-laag ${c === k ? 'aan' : ''}" data-k="${c}" src="${laagSrc(id, c)}" alt="${c === k ? `Tekening van een ${laag(BIJ[id])}, ${P.heel[c][0].toLowerCase()}` : ''}" decoding="async" draggable="false">`
    )
    .join('')}</div><button class="pl-vlak" data-a="plaatuit" aria-label="Hele vogel tonen"></button>${P.d
    .map((d, i) => detail(id, k, i))
    .map(
      (d, i) =>
        `<button class="pl-stip" data-a="plaatd" data-w="${i}" style="left:${d.p[0] / 8}%;top:${d.p[1] / 7.6}%;--i:${i}" aria-label="Zoom in op de ${d.n}"><i>${i + 1}</i></button>`
    )
    .join('')}<i class="pl-ring" aria-hidden="true"></i></div>
 <div class="kleden pl-kl n${Object.keys(P.kl).length}" role="group" aria-label="Kleed">${Object.entries(P.kl)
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
  const d = detail(PL.id, PL.k, PL.d),
    cam = $('.pl-cam', el),
    [x, y, s] = d ? d.z : [400, 380, 1];
  el.classList.toggle('in', !!d);
  // het decor beweegt minder mee dan de vogel, dat geeft diepte
  cam.style.transform = `translate(${50 - (x / 8) * s}%,${50 - (y / 7.6) * s}%) scale(${s})`;
  $('.pl-doek>.pl-riet', el).style.transform = d ? `translate(${(400 - x) / 26}%,${(380 - y) / 26}%) scale(${1.16 + s * 0.06})` : '';
  const r = $('.pl-ring', el);
  if (d) {
    r.classList.toggle('ruim', !!d.ruim);
    const [a, b] = d.r?.[PL.k] || d.p;
    r.style.left = 50 + ((a - x) / 8) * s + '%';
    r.style.top = 50 + ((b - y) / 7.6) * s + '%';
  }
  $$('.pl-stip', el).forEach((b, i) => {
    const [a, c] = detail(PL.id, PL.k, i).p;
    b.style.left = a / 8 + '%';
    b.style.top = c / 7.6 + '%';
  });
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
    `<div class="pl-koppen n${Object.keys(PLATEN[id].kl).length}">${Object.keys(PLATEN[id].kl)
      .map(k => `<button data-a="plaatkop" data-w="${k}">${vogelkop(id, k)}<b>${PLATEN[id].kl[k]}</b><small>${PLATEN[id].kop[k]}</small></button>`)
      .join('')}</div><button class="kn breed" data-a="oefenplaat" data-w="${id}">Oefen op de tekening</button>`
  );

const plaatKaart = v =>
  `<button class="reiskaart plaatkaart" data-a="soort" data-w="${v.id}">${vogelkop(v.id, 'm')}<span><small>Extra, helemaal getekend</small><b>${v.nl}</b><span>Bekijk hem van dichtbij</span></span>${IC.pijl}</button>`;

// Getekende vogels staan per groep in een eigen blok onder de hoofdstukken van hun land.
const GROEPEN = {
  tuin: 'In de tuin',
  sloot: 'Tuin en waterkant',
  bos: 'Tuin en bos',
  park: 'Park en heg',
  stad: 'Stad en tuin',
  water: 'Op en langs het water',
  zang: 'Zangers en zwaluwen'
};
const groep = (r, g) => VOGELS.filter(v => v.r === r && v.extra === g);
const tuinHtml = r =>
  Object.keys(GROEPEN)
    .filter(g => groep(r, g).length)
    .map(
      g =>
        `<div class="tuin"><header class="deel"><div><small>Extra, helemaal getekend</small><h3>${GROEPEN[g]}</h3></div></header><div class="tuinen">${groep(
          r,
          g
        )
          .map(
            v =>
              `<button data-a="soort" data-w="${v.id}">${vogelkop(v.id, 'm')}<b>${v.nl}</b>${geleerd(v.id) ? `<i aria-label="geoefend">${IC.v}</i>` : ''}</button>`
          )
          .join('')}<button class="mix" data-a="oefentuin" data-w="${r} ${g}"><i>${IC.wissel}</i><b>Door elkaar</b></button></div></div>`
    )
    .join('');

/* ---------- oefenen op de tekening ---------- */
// tik: wijs een detail aan. kleed: man, vrouw of jong? kop: zoek de juiste kop uit vier.
const PLV = ['tik', 'kleed', 'kop'];
const vraagTik = (id, k, i) => ({ t: 'tik', sp: id, kl: k, d: i, u: PLATEN[id].d[i].t[k][1], f: '' });
const vraagKleed = (id, k, dicht) => ({ t: 'kleed', sp: id, kl: k, dicht, juist: k, u: `${(PLATEN[id].weet || PLATEN[id].kop)[k]}.`, f: '' });
const vraagKop = (id, k) => ({
  t: 'kop',
  sp: id,
  kl: k,
  juist: k,
  o: schud(Object.keys(PLATEN[id].kl)),
  u: `${(PLATEN[id].weet || PLATEN[id].kop)[k]}.`,
  f: ''
});
const wijs = (st, w) => {
  const [x, y] = w.split(' ').map(Number);
  return detail(st.sp, st.kl, st.d).vak.some(([a, b, c, d]) => ((x - a) / c) ** 2 + ((y - b) / d) ** 2 <= 1);
};
const plaatGoed = st => (st.t === 'tik' ? wijs(st, Q.gek) : Q.gek === st.juist);
const plaatRij = (id, r) =>
  r.map(x => {
    const [t, k, i] = x.split(' ');
    return t === 'tik' ? vraagTik(id, k, +i) : t === 'kop' ? vraagKop(id, k) : vraagKleed(id, k);
  });
const plaatLes = id => PLATEN[id].les();
function plaatVraag(st, na) {
  const P = PLATEN[st.sp],
    naam = k => P.heel[k][0].toLowerCase(),
    dis = na ? 'disabled' : '';
  if (st.t === 'tik') {
    const [a, b, c, d] = detail(st.sp, st.kl, st.d).vak[0],
      [x, y] = Q.gek ? Q.gek.split(' ') : [],
      wat = P.d[st.d].q?.[st.kl] || 'de ' + P.d[st.d].t[st.kl][0].toLowerCase();
    return `<h2>Tik op ${wat.slice(0, wat.indexOf(' '))} <mark>${wat.slice(wat.indexOf(' ') + 1)}</mark></h2><p class="pl-wie">${P.heel[st.kl][0]}</p><button class="pl-tik" data-a="${na ? '' : 'plaattik'}" ${dis} aria-label="Tekening, tik op het juiste detail">${decor(st.sp)}<img src="${laagSrc(st.sp, st.kl)}" alt="" draggable="false">${na ? `<i class="pl-doel" style="left:${(a - c) / 8}%;top:${(b - d) / 7.6}%;width:${c / 4}%;height:${d / 3.8}%"></i>` : ''}${Q.gek ? `<i class="pl-tip ${na ? (Q.ok ? 'ok' : 'mis') : ''}" style="left:${x / 8}%;top:${y / 7.6}%"></i>` : ''}</button>`;
  }
  const kl = c => `${Q.gek === c ? 'gek' : ''} ${na && c === st.juist ? 'ok' : na && Q.gek === c ? 'mis' : ''}`;
  if (st.t === 'kleed')
    return `<h2>Wie zie je hier?</h2><div class="pl-toon">${st.dicht ? vogelkop(st.sp, st.kl, [...uitVan(st.sp, st.kl).slice(0, 2), 300]) : `<span class="pl-heel">${decor(st.sp)}<img src="${laagSrc(st.sp, st.kl)}" alt="" draggable="false"></span>`}</div><div class="opties ${Object.keys(P.kl).length === 3 ? 'drie' : ''}">${Object.entries(
      P.kl
    )
      .map(([c, n]) => `<button data-a="kies" data-w="${c}" ${dis} class="mid ${kl(c)}">${n}</button>`)
      .join('')}</div>`;
  return `<h2>Welke is de <mark>${naam(st.juist)}</mark>?</h2><div class="opties platen pl-vier n${st.o.length}">${st.o
    .map(
      (c, i) =>
        `<button data-a="kies" data-w="${c}" ${dis} class="${kl(c)}" ${na ? '' : `aria-label="Tekening ${i + 1}"`}>${vogelkop(st.sp, c, P.toets)}${na ? `<span>${P.kl[c]}</span>` : ''}</button>`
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
  // twee vragen per vogel, door elkaar
  oefentuin(w) {
    const [r, g] = w.split(' '),
      l = groep(r, g),
      st = l.map(v => schud(plaatLes(v.id)).slice(0, 2));
    start({ soort: 'oefen', titel: GROEPEN[g], ids: l.map(v => v.id), st: [...schud(st.map(x => x[0])), ...schud(st.map(x => x[1]))] });
  },
  plaattik(w, b, e) {
    if (Q.fase !== 'kies') return;
    const r = $('.pl-tik').getBoundingClientRect();
    Q.gek = `${Math.round(((e.clientX - r.left) / r.width) * 800)} ${Math.round(((e.clientY - r.top) / r.height) * 760)}`;
    quiz();
  }
};
