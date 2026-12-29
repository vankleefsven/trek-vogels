// Getekende vogels: een plaat waarop je inzoomt op details en per kleed vergelijkt, en een oefening op de tekening zelf.
'use strict';
// Vogels uit hetzelfde landschap delen hun achtergrond.
const DECOR = {
  fuut: [
    'wildeeend',
    'meerkoet',
    'waterhoen',
    'fuut',
    'blauwereiger',
    'slobeend',
    'wintertaling',
    'casarca',
    'knobbelzwaan',
    'grauwegans',
    'nijlgans',
    'kuifeend',
    'aalscholver',
    'grotezilverreiger',
    'dodaars'
  ],
  grutto: ['grutto', 'kievit', 'tureluur', 'scholekster', 'wulp'],
  blauwborst: ['blauwborst', 'kiekendief', 'lepelaar', 'watersnip', 'ooievaar', 'kemphaan', 'steltkluut', 'visarend', 'rietgors', 'karekiet'],
  kluut: ['kluut', 'rosse', 'bontbek', 'strandloper', 'visdief', 'dwergstern'],
  paapje: ['paapje', 'tapuit', 'leeuwerik', 'geelgors', 'kraanvogel'],
  buizerd: ['buizerd', 'torenvalk', 'sperwer', 'slechtvalk'],
  kerkuil: ['kerkuil', 'bosuil', 'steenuil', 'ransuil', 'oehoe'],
  kokmeeuw: ['kokmeeuw', 'zilvermeeuw', 'gierzwaluw', 'huiszwaluw', 'parkiet'],
  zwartespecht: ['zwartespecht', 'groenespecht', 'koekoek', 'havik', 'vuurgoudhaan'],
  ringmus: ['ringmus', 'kneu', 'grasmus', 'gekraagderoodstaart', 'nachtegaal'],
  kramsvogel: ['kramsvogel', 'koperwiek', 'grotelijster', 'pestvogel', 'keep'],
  wielewaal: ['wielewaal', 'appelvink', 'kruisbek', 'bontevliegenvanger', 'grauwevliegenvanger'],
  fazant: ['fazant', 'patrijs', 'kwartel', 'gelekwikstaart', 'graspieper'],
  smient: ['smient', 'tafeleend', 'pijlstaart', 'krakeend', 'bergeend'],
  glanskop: ['glanskop', 'matkop', 'holenduif', 'roek', 'boompieper'],
  kolgans: ['kolgans', 'brandgans', 'rotgans', 'toendrarietgans', 'canadesegans'],
  oeverzwaluw: ['oeverzwaluw', 'zwarteroodstaart', 'tuinfluiter', 'rietzanger', 'grotegelekwikstaart'],
  stormmeeuw: ['stormmeeuw', 'kleinemantelmeeuw', 'grotemantelmeeuw', 'grotestern', 'zwartestern'],
  spotvogel: ['spotvogel', 'bosrietzanger', 'boomvalk'],
  nonnetje: ['nonnetje', 'grotezaagbek', 'brilduiker', 'topper'],
  witgat: ['witgat', 'oeverloper', 'groenpootruiter', 'kleineplevier', 'regenwulp'],
  roerdomp: ['roerdomp', 'purperreiger', 'waterral', 'snor', 'groterekarekiet'],
  zeearend: ['zeearend', 'blauwekiekendief', 'wespendief', 'rodewouw', 'velduil'],
  steenloper: ['steenloper', 'kanoet', 'drieteenstrandloper', 'zilverplevier', 'goudplevier'],
  raaf: ['raaf', 'houtsnip', 'fluiter', 'kleinebontespecht', 'middelstebontespecht'],
  bijeneter: ['bijeneter', 'hop', 'draaihals', 'zomertortel', 'grauweklauwier'],
  eider: ['eider', 'janvangent', 'zeekoet', 'alk', 'drieteenmeeuw', 'ijseend'],
  echtetapuit: ['echtetapuit', 'boomleeuwerik', 'nachtzwaluw', 'klapekster', 'sprinkhaanzanger'],
  kleinezwaan: ['kleinezwaan', 'wildezwaan', 'krooneend', 'zomertaling', 'geoordefuut'],
  zwarteruiter: ['zwarteruiter', 'bosruiter', 'krombek', 'kleinestrandloper', 'strandplevier'],
  zwartkopmeeuw: ['zwartkopmeeuw', 'dwergmeeuw', 'geelpootmeeuw', 'noordsestern', 'grotejager'],
  roodkeelduiker: ['roodkeelduiker', 'kuifduiker', 'roodhalsfuut', 'middelstezaagbek', 'zwartezeeeend'],
  kleinezilverreiger: ['kleinezilverreiger', 'koereiger', 'kwak', 'woudaap', 'zwarteooievaar'],
  braamsluiper: ['braamsluiper', 'cettiszanger', 'graszanger', 'buidelmees', 'kanarie'],
  sneeuwgors: ['sneeuwgors', 'strandleeuwerik', 'frater', 'oeverpieper', 'barmsijs'],
  zwartewouw: ['zwartewouw', 'grauwekiekendief', 'ruigpootbuizerd', 'smelleken', 'roodpootvalk'],
  porseleinhoen: ['porseleinhoen', 'kwartelkoning', 'bokje', 'waterpieper', 'beflijster'],
  mandarijneend: ['mandarijneend', 'witoogeend', 'kleinerietgans', 'roodhalsgans'],
  stormvogel: ['stormvogel', 'kleinejager', 'grotezeeeend', 'parelduiker', 'paarsestrandloper'],
  bladkoning: ['bladkoning', 'roodmus', 'roodkopklauwier', 'grauwegors', 'ortolaan'],
  zwartezwaan: ['zwartezwaan', 'indischegans', 'flamingo', 'alexanderparkiet', 'stekelstaart'],
  witwangstern: ['witwangstern', 'witvleugelstern', 'reuzenstern', 'lachstern', 'grauwefranjepoot'],
  papegaaiduiker: ['papegaaiduiker', 'kleinealk', 'ijsduiker', 'middelstejager', 'rossefranjepoot'],
  grotepieper: ['grotepieper', 'duinpieper', 'roodkeelpieper', 'citroenkwikstaart', 'rozespreeuw'],
  korhoen: ['korhoen', 'bontekraai', 'slangenarend', 'griel', 'morinelplevier'],
  waterspreeuw: ['waterspreeuw', 'krekelzanger', 'orpheusspotvogel', 'sperwergrasmus', 'iberischetjiftjaf'],
  dwerggans: ['dwerggans', 'sneeuwgans', 'taigarietgans', 'pontischemeeuw', 'amerikaansesmient'],
  humesbladkoning: ['humesbladkoning', 'pallasboszanger', 'grauwefitis', 'taigaboomkruiper', 'kleinebarmsijs'],
  noordsepijlstormvogel: ['noordsepijlstormvogel', 'stormvogeltje', 'vaalstormvogeltje', 'valepijlstormvogel', 'grauwepijlstormvogel'],
  dwerggors: ['dwerggors', 'bosgors', 'ijsgors', 'siberischeboompieper', 'waterrietzanger', 'bruinkopdiksnavelmees'],
  kleinwaterhoen: ['kleinwaterhoen', 'kleinstwaterhoen', 'temmincksstrandloper', 'steppekiekendief', 'kleinstejager'],
  alpengierzwaluw: ['alpengierzwaluw', 'valegierzwaluw', 'rotsduif', 'monniksparkiet']
};
const rietVan = id => (id === 'baardman' ? id : Object.keys(DECOR).find(k => DECOR[k].includes(id)) || 'roodborst');
const rietSrc = id => media(rietVan(id), `${rietVan(id)}-riet.webp?f=${beeldNr(rietVan(id))}`);
const lagenVan = id => [rietSrc(id), ...Object.keys(PLATEN[id].kl).flatMap(k => [laagSrc(id, k), kopSrc(id, k)])];
// een klein kopje, gemaakt met gereedschap/koppen.py
const kopSrc = (id, k) => media(id, `${id}-${k}k.webp?f=${beeldNr(id)}`);
const laagSrc = (id, k) => media(id, `${id}-${k}l.webp?f=${beeldNr(id)}`);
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

/* ---------- de plaat, op de soortpagina en bij een nieuwe vogel in een les ---------- */
let PL = null; // { id, k: kleed, d: detail of -1 }
// les: in een les staat dit op de tekening, en is er geen keuze tussen man, vrouw en jong
const plaatHtml = (id, k, les) => {
  const P = PLATEN[id];
  PL = { id, k, d: -1 };
  return `<div class="plaat ${D.stip ? '' : 'kaal'}" id="plaat"><div class="pl-doek">${decor(id)}<div class="pl-cam">${Object.keys(P.kl)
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
    .join(
      ''
    )}<i class="pl-ring" aria-hidden="true"></i><button class="pl-stippen" data-a="plaatstip" aria-pressed="${!!D.stip}" aria-label="Stippen op de tekening">${IC.stippen}</button>${les || ''}</div>
 ${
   les
     ? ''
     : `<div class="kleden pl-kl n${Object.keys(P.kl).length}" role="group" aria-label="Kleed">${Object.entries(P.kl)
         .map(([c, n]) => `<button data-a="plaatk" data-w="${c}" aria-pressed="${c === k}">${n}</button>`)
         .join('')}</div>`
 }
 <div class="pl-tekst"><button data-a="plaats" data-w="-1" aria-label="Vorige detail">${IC.terug}</button><div id="pltekst" aria-live="polite">${plaatTekst()}</div><button class="vooruit" data-a="plaats" data-w="1" aria-label="Volgende detail">${IC.terug}</button></div></div>`;
};
const plaatTekst = () => {
  const P = PLATEN[PL.id],
    [a, b] = PL.d < 0 ? P.heel[PL.k] : P.d[PL.d].t[PL.k];
  return `<small>${PL.d < 0 ? (D.stip ? 'Tik op een stip' : 'Blader met de pijlen') : `${PL.d + 1} van ${P.d.length}`}</small><b>${a}</b><p>${b}</p>`;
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
  `<button class="reiskaart plaatkaart" data-a="soort" data-w="${v.id}">${vogelkop(v.id, 'm')}<span><small>Extra vogel</small><b>${v.nl}</b><span>Bekijk hem van dichtbij</span></span>${IC.pijl}</button>`;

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
const lidwoord = w => (/kleed$|kuiken$/.test(w) ? 'het' : 'de');
const plaatLes = id => PLATEN[id].les();
// een vraag van één soort uit de oefening van deze vogel, liefst over een ander detail dan de vorige keer
const uitPlaat = (id, t, kl) => {
  const l = plaatLes(id).filter(x => x.t === t),
    m = l.filter(x => x.kl === kl);
  return kies1(m.length ? m : l.length ? l : plaatLes(id));
};
// een stukje van de vogel van dichtbij; niet het blad of de tak ernaast
const NIETVOGEL = ['slak', 'schoorsteen', 'bramen', 'elzentak', 'sparrentak', 'poten', 'tenen'];
const stukje = (id, k, i) => {
  const [x, y, s] = detail(id, k, i).z;
  return `<div class="pl-toon">${uitsnede(id, k, [x, y], 800 / s)}</div>`;
};
// zet het goede lidwoord voor een detail: 'wit gezicht' wordt 'het witte gezicht', 'lange staart' wordt 'de lange staart'
const HETWOORD = /\b(gezicht|voorhoofd|masker|achterwerk|hoefijzer|anker|oog|vlak|achterlijf|dons)$|je$/;
const metLid = t => {
  const kern = t.split(/ (?:met|van|op|in|aan|bij|zonder|onder|achter|vol|die)\b/)[0],
    w = kern.split(' ');
  if (!HETWOORD.test(kern) && !/^(wit|geel|goud|rood|blauw|groen|zwart)$/.test(kern)) return 'de ' + t;
  const buig = b => {
    const [, x, k] = b.match(/^(.*?)(,?)$/);
    if (/(e|bijna|heel|erg)$/.test(x)) return b;
    for (const [van, naar] of [
      ['wit', 'witte'],
      ['grijs', 'grijze'],
      ['rood', 'rode'],
      ['geel', 'gele'],
      ['groot', 'grote'],
      ['dun', 'dunne'],
      ['dik', 'dikke'],
      ['dof', 'doffe'],
      ['smal', 'smalle']
    ])
      if (x.endsWith(van)) return x.slice(0, -van.length) + naar + k;
    return x + 'e' + k;
  };
  return 'het ' + [...w.slice(0, -1).map(buig), w.at(-1)].join(' ') + t.slice(kern.length);
};
function plaatVraag(st, na) {
  const P = PLATEN[st.sp],
    naam = k => P.heel[k][0].toLowerCase(),
    dis = na ? 'disabled' : '';
  if (st.t === 'tik') {
    const [a, b, c, d] = detail(st.sp, st.kl, st.d).vak[0],
      [x, y] = Q.gek ? Q.gek.split(' ') : [],
      wat = P.d[st.d].q?.[st.kl] || metLid(P.d[st.d].t[st.kl][0].toLowerCase());
    return `<h2>Tik op ${wat.slice(0, wat.indexOf(' '))} <mark>${wat.slice(wat.indexOf(' ') + 1)}</mark></h2><p class="pl-wie">${P.heel[st.kl][0]}</p><button class="pl-tik" data-a="${na ? '' : 'plaattik'}" ${dis} aria-label="Tekening, tik op het juiste detail">${decor(st.sp)}<img src="${laagSrc(st.sp, st.kl)}" alt="" draggable="false">${na ? `<i class="pl-doel" style="left:${(a - c) / 8}%;top:${(b - d) / 7.6}%;width:${c / 4}%;height:${d / 3.8}%"></i>` : ''}${Q.gek ? `<i class="pl-tip ${na ? (Q.ok ? 'ok' : 'mis') : ''}" style="left:${x / 8}%;top:${y / 7.6}%"></i>` : ''}</button>`;
  }
  const kl = c => `${Q.gek === c ? 'gek' : ''} ${na && c === st.juist ? 'ok' : na && Q.gek === c ? 'mis' : ''}`;
  if (st.t === 'kleed')
    return `<h2>Wie zie je hier?</h2><p class="pl-wie">${BIJ[st.sp].nl}</p><div class="pl-toon">${st.dicht ? vogelkop(st.sp, st.kl, [...uitVan(st.sp, st.kl).slice(0, 2), 300]) : `<span class="pl-heel">${decor(st.sp)}<img src="${laagSrc(st.sp, st.kl)}" alt="" draggable="false"></span>`}</div><div class="opties ${Object.keys(P.kl).length === 3 ? 'drie' : ''}">${Object.entries(
      P.kl
    )
      .map(([c, n]) => `<button data-a="kies" data-w="${c}" ${dis} class="mid ${kl(c)}">${n}</button>`)
      .join('')}</div>`;
  return `<h2>Welke is ${lidwoord(naam(st.juist))} <mark>${naam(st.juist)}</mark>?</h2><p class="pl-wie">${BIJ[st.sp].nl}</p><div class="opties platen pl-vier n${st.o.length}">${st.o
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
  // twee vragen per vogel uit een hoofdstuk, door elkaar
  oefengroep(w) {
    const { ids } = LESSEN.find(l => l.r + l.n === w),
      st = ids.map(i => schud(plaatLes(i)).slice(0, 2));
    start({ soort: 'oefen', titel: GROEP[w], ids, st: [...schud(st.map(x => x[0])), ...schud(st.map(x => x[1]))] });
  },
  plaatstip() {
    D.stip = !D.stip;
    bewaar();
    $('#plaat').classList.toggle('kaal', !D.stip);
    $('.pl-stippen').setAttribute('aria-pressed', D.stip);
    if (PL.d < 0) plaatZet({});
  },
  plaattik(w, b, e) {
    if (Q.fase !== 'kies') return;
    const r = $('.pl-tik').getBoundingClientRect();
    Q.gek = `${Math.round(((e.clientX - r.left) / r.width) * 800)} ${Math.round(((e.clientY - r.top) / r.height) * 760)}`;
    quiz();
  }
};
