// Kern: hulpjes, opslag op het toestel, afgeleide gegevens, iconen, beeld en geluid.
'use strict';
const TREK = (({ app, media, pagina, v }) => ({ app, media, v, sw: pagina + '?trek=sw', scope: pagina }))(document.body.dataset);
const $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const BIJ = Object.fromEntries(VOGELS.map(v => [v.id, v]));
// iOS 26 legt in een app op het beginscherm zelf een waas over de bovenste strook. Dat is niet uit te zetten, dus daar begint alles net eronder.
if (navigator.standalone && CSS.supports('anchor-name:--a')) document.documentElement.classList.add('waas');
const dagStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const DAG = 864e5,
  schud = a => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
const mv = (n, e, m) => `${n} ${n === 1 ? e : m}`;

/* ---------- opslag ---------- */
const SLEUTEL = 'trek-v1',
  LEEG = () => ({
    v: 1,
    z: [],
    l: {},
    dag: {},
    pad: {},
    rust: {},
    str: { n: 0, last: '', best: 0, vrij: 1 },
    uit: [],
    nu: null,
    plek: '',
    gps: false,
    land: 'n',
    wl: 'NL', // land waar je vogels voor toevoegt, leeg = hele wereld
    tl: 'NL', // land van je laatste uitstapje
    route: 'grutto',
    routes: [],
    piep: true,
    stip: true, // de genummerde stippen op een tekening
    thema: 'auto',
    ob: 0
  });
let D = LEEG(),
  opslagStuk = false;
try {
  const r = localStorage.getItem(SLEUTEL);
  if (r) D = { ...D, ...JSON.parse(r) };
} catch (e) {
  opslagStuk = true;
}
// zoeken let niet op hoofdletters, accenten, streepjes of de krul van een apostrof
const zoekvorm = t =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f'\u2018\u2019\u02bc`\u00b4]/g, '')
    .replace(/[-\s]+/g, ' ')
    .trim();
const RANG = new Map(SOORTEN.map((s, i) => [s[0], i])),
  ECHT = new Map(SOORTEN.flatMap(s => [s[0], ...(s[3]?.split(',') || [])].map(n => [zoekvorm(n), s[0]])));
// 'canadese gans' en 'grote canadese gans' zijn dezelfde vogel en tellen dus een keer
let WL = null; // de wereldlijst, zie filter.js
const echteNaam = n => ECHT.get(zoekvorm(n)) || WL?.op.get(zoekvorm(n))?.n || n.trim()[0].toUpperCase() + n.trim().slice(1);
// een eigen naam die later een soort in de app wordt, schuift mee
function eigenWordtSoort() {
  for (const z of D.z || [])
    if (z.sp && !BIJ[z.sp] && Object.hasOwn(OUDSOORT, z.sp)) {
      z.eigen = OUDSOORT[z.sp];
      delete z.sp;
    }
  for (const z of D.z || [])
    if (z.eigen?.trim() && !z.sp) {
      z.eigen = echteNaam(z.eigen);
      const v = VOGELS.find(v => v.nl.toLowerCase() === z.eigen.trim().toLowerCase());
      if (v) {
        z.sp = v.id;
        delete z.eigen;
      }
    }
}
function bewaar() {
  try {
    localStorage.setItem(SLEUTEL, JSON.stringify(D));
  } catch (e) {
    opslagStuk = true;
    toast('Bewaren lukt niet: de opslag van je telefoon is vol of staat uit.');
  }
}
navigator.storage?.persist?.().catch(() => {});
const FOTO = {
  db: null,
  open() {
    return (this.db ||= new Promise((ok, nee) => {
      const q = indexedDB.open('trek-fotos', 1);
      q.onupgradeneeded = () => q.result.createObjectStore('f');
      q.onsuccess = () => ok(q.result);
      q.onerror = () => nee(q.error);
    }));
  },
  async doe(m, f) {
    const db = await this.open();
    return new Promise((ok, nee) => {
      const t = db.transaction('f', m),
        q = f(t.objectStore('f'));
      t.oncomplete = () => ok(q.result);
      t.onerror = () => nee(t.error);
    });
  },
  zet(k, b) {
    return this.doe('readwrite', s => s.put(b, k));
  },
  haal(k) {
    return this.doe('readonly', s => s.get(k));
  },
  weg(k) {
    return this.doe('readwrite', s => s.delete(k));
  }
};

/* ---------- gegevens afleiden ---------- */
const STOPS = ROUTES.flatMap(rt => rt.stops.map(s => ({ ...s, rt: rt.id })));
const WAAR = Object.fromEntries(STOPS.map(s => [s.r, s.waar || s.land]));
let ROUTE = 'grutto'; // de route die nu open staat
let LESSEN = [],
  PAD = [];
const geladen = id => VOGELS.some(v => v.rt === id);
const stopsVan = id => STOPS.filter(s => s.rt === id);
const reist = () => ROUTES.length > 1; // zijn er landen om uit te kiezen?
const landen = () => STOPS.filter(s => geladen(s.rt)).map(s => [s.r, WAAR[s.r]]);
const hier = () => VOGELS.filter(v => v.rt === ROUTE && !v.extra);
const rond = v => VOGELS.filter(x => x.rt === v.rt && (!x.extra || x === v)); // soorten uit dezelfde route, voor de foute antwoorden
// Een soort met extra (het hoofdstuk waar hij onder staat) telt niet mee in de lessen, wel op de levenslijst.
// Per hoofdstuk van vijf vogels (HOOFD in uitleg.js): twee lessen, soms een verhaal, dan kleden en een proef. Elke stop eindigt met een toets.
function indelen() {
  for (const v of VOGELS) {
    v.w = [...v.w];
    v.rt ||= STOPS.find(s => s.r === v.r).rt;
    BIJ[v.id] = v;
  }
  LESSEN = STOPS.flatMap(s => (HOOFD[s.r] || []).map(([n, , ids]) => ({ r: s.r, n, ids })));
  PAD = STOPS.flatMap(s => {
    const g = LESSEN.filter(l => l.r === s.r),
      u = [];
    if (!g.length) return u;
    const N = x => ({ r: s.r, rt: s.rt, ...x });
    g.forEach((l, i) => {
      const les = (t, ids) => N({ id: s.r + l.n + t, g: i, s: t, ids, n: l.n });
      u.push(les('l', l.ids.slice(0, 3)), les('k', l.ids));
      if (UITLEG[s.r + l.n]) u.push(les('u', []));
      u.push(les('d', l.ids), les('m', l.ids));
    });
    u.push(N({ id: s.r + 'toets', g: g.length - 1, s: 't' }));
    return u;
  });
  eigenWordtSoort();
}
// Een gebiedspakket roept deze functie aan met al zijn gegevens. ook = extra plekken voor soorten die al in de app zitten.
function TREKGEBIED(p) {
  if (geladen(p.route)) return;
  VOGELS.push(...p.vogels);
  Object.assign(FOTOS, p.fotos);
  Object.assign(MAAT, p.maat);
  Object.assign(WIKI, p.wiki);
  Object.assign(BRON, p.bron);
  Object.assign(NU, p.nu);
  Object.assign(HOOFD, p.hoofd);
  Object.assign(GROEP, p.groep);
  Object.assign(UITLEG, p.uitleg);
  Object.assign(KORT, leesKort(p.kort));
  for (const [id, j] of Object.entries(p.jaar)) JAAR[id] = { ...JAAR[id], ...j };
  for (const [id, w] of Object.entries(p.ook || {})) if (BIJ[id]) BIJ[id].w.push(...w);
  for (const v of p.vogels) {
    v.snd = p.geluid[v.id];
    v.rl = p.rodelijst[v.id];
  }
  indelen();
}
const PAKKET = {};
function laadRoute(id) {
  if (geladen(id)) return Promise.resolve();
  if (!ROUTES.some(r => r.id === id && r.pakket)) return Promise.reject(Error('onbekende route'));
  return (PAKKET[id] ||= new Promise((ok, nee) => {
    const s = document.createElement('script');
    s.src = `${TREK.app}gebied-${id}.js?v=${TREK.v}`;
    s.onload = () => (geladen(id) ? ok() : nee(Error('leeg pakket')));
    s.onerror = () => {
      delete PAKKET[id];
      s.remove();
      nee(Error('geen net'));
    };
    document.head.append(s);
  }));
}
indelen();
const niv = id => D.l[id]?.n || 0,
  geleerd = id => niv(id) >= 2,
  gezien = id => D.z.some(z => z.sp === id),
  keer = id => D.z.filter(z => z.sp === id).length;
const naamVan = z => BIJ[z.sp]?.nl || z.eigen || z.nm || 'Onbekend';
const teHerhalen = () => VOGELS.filter(v => geleerd(v.id) && (D.l[v.id].d || 0) <= Date.now());
const soortenGezien = () => new Set(D.z.map(z => z.sp || 'eigen:' + z.eigen.toLowerCase())).size;
const WACHT = [0, 1, 1, 3, 8, 21];
function leerpunt(id, goed) {
  const l = (D.l[id] ||= { n: 0, d: 0 });
  l.n = goed ? Math.min(5, l.n + 1) : Math.max(0, l.n - 1);
  l.d = Date.now() + WACHT[l.n] * DAG;
}
function dagpunt(n = 1) {
  const k = dagStr();
  D.dag[k] = (D.dag[k] || 0) + n;
  streakBij();
}
const GROOT = [
  [14, 'een roodborst'],
  [22, 'een spreeuw'],
  [30, 'een merel of iets groter'],
  [37, 'een stadsduif'],
  [50, 'een kraai'],
  [66, 'een wilde eend of kleine gans'],
  [105, 'een blauwe reiger of ooievaar'],
  [999, 'groter dan een blauwe reiger']
];
const groot = cm => {
  const g = GROOT.find(g => cm <= g[0]);
  return g[0] === 999 ? g[1] : 'ongeveer als ' + g[1];
};

/* ---------- iconen ---------- */
const I = (d, x = '') =>
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`;
const IC = {
  lijst: I('<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 1.800-2M4 12l1 1 1.800-2M4 18l1 1 1.800-2"/>'),
  min: I('<path d="M5 12h14"/>'),
  tandwiel: I('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>'),
  vlag: I('<path d="M6 21V4M6 5c4-2.500 7 2 12 0v8.500c-5 2-8-2.500-12 0"/>'),
  reis: I('<path d="M6 19c0-5 12-4 12-9 0-3-3-4-6-4"/><circle cx="6" cy="19" r="1.8"/><path d="M14.500 3L11.500 6l3 3"/>'),
  spot: I(
    '<circle cx="7" cy="16" r="4"/><circle cx="17" cy="16" r="4"/><path d="M11 15.500q1-.8 2 0M3.500 14L6 6h3l1.500 8M20.500 14L18 6h-3l-1.500 8"/>'
  ),
  zoek: I('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21M9.200 9.300a1.900 1.900 0 1 1 2.500 2c-.5.2-.7.5-.7 1.100M11 14.600v.05"/>'),
  v: I('<path d="M5 12.500l4.500 4.500L19 7"/>'),
  x: I('<path d="M6 6l12 12M18 6L6 18"/>'),
  plus: I('<path d="M12 5v14M5 12h14"/>'),
  bol: I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9M12 3c-3 3-4 6-4 9s1 6 4 9"/>'),
  wereld: I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.500 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18"/>'),
  neer: I('<path d="M7 10l5 5 5-5"/>'),
  pijl: I('<path d="M7 17L17 7M8.500 7H17v8.500"/>'),
  pin: I('<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.400"/>'),
  foto: I('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.400"/>'),
  weg: I('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'),
  glas: I('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>'),
  speel: I('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),
  vlam: I(
    '<path d="M12 2.500c.8 4 5.500 6 5.500 11.500a5.500 5.500 0 0 1-11 0c0-2.200 1-3.700 2.200-4.800.3 1.600 1 2.300 1.800 2.600C10 8 10.500 5 12 2.500z" fill="currentColor"/>'
  ),
  ster: I('<path d="M12 3l2.700 5.700 6.200.8-4.600 4.300 1.200 6.200L12 17l-5.500 3 1.200-6.200L3.100 9.500l6.200-.8z" fill="currentColor"/>'),
  boek: I('<path d="M12 6c-2-1.500-5-2-8-1.500V18c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V4.500c-3-.5-6 0-8 1.500zM12 6v13.500"/>'),
  stippen: I('<circle cx="12" cy="12" r="9" stroke-dasharray="2.800 2.860"/><circle cx="12" cy="12" r="3.200" fill="currentColor"/>'),
  loep: I('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>'),
  beker: I('<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.500c0 3 1.500 4.500 3.700 4.500M16 6h3.500c0 3-1.500 4.500-3.700 4.500M12 14v4M8.500 20h7"/>'),
  terug: I('<path d="M15 5l-7 7 7 7"/>'),
  maat: I('<path d="M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4"/>'),
  lamp: I('<path d="M9 17.500h6M10 20.500h4M8.500 14.500a6 6 0 1 1 7 0c-.6.500-.8 1.200-.8 3h-5.400c0-1.800-.2-2.500-.8-3z"/>'),
  kal: I('<path d="M4 6h16v14H4zM4 10.500h16M8 3.500V8M16 3.500V8"/>'),
  oog: I('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>'),
  wissel: I('<path d="M4 8.500h15l-3.500-3.500M20 15.500H5L8.500 19"/>'),
  klok: I('<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.300l3.300 2"/>'),
  wolk: I('<path d="M7 18.500a4.500 4.500 0 0 1-.4-9 6 6 0 0 1 11.500 1.700 3.700 3.700 0 0 1-.6 7.300z"/>'),
  schild: I('<path d="M12 3l7.500 2.800v5.700c0 4.700-3.200 7.700-7.500 9.500-4.300-1.800-7.500-4.800-7.500-9.500V5.800z"/>'),
  veer: I('<path d="M5 19L15 9M7 17c7 1 13-3 13-13C10 4 6 10 7 17z"/>')
};
/* een contentblok: icoon, titel en inhoud. Overal hetzelfde. */
const blok = (ic, titel, html, kl = '', extra = '') =>
  `<section class="blok ${kl}"><header><i class="bic">${IC[ic]}</i><h3>${titel}</h3>${extra}</header>${html}</section>`;
const kenmerken = v => `<ol class="kenm">${KORT[v.id].k.map(x => `<li>${x}</li>`).join('')}</ol>`;
const golfje =
  '<span class="golf" aria-hidden="true">' +
  [5, 9, 14, 8, 17, 22, 12, 19, 26, 15, 9, 20, 13, 24, 16, 8, 18, 11, 6, 13, 9, 5].map((h, i) => `<i style="--h:${h}px;--i:${i}"></i>`).join('') +
  '</span>';

/* ---------- beeld en geluid ---------- */
const RL = { LC: 'Niet bedreigd', NT: 'Bijna bedreigd', VU: 'Kwetsbaar', EN: 'Bedreigd', CR: 'Ernstig bedreigd', NE: 'Niet beoordeeld' };
const heeft = (v, k) => !!FOTOS[v.id]?.[k];
// f is het versienummer van een tekening: alleen een vernieuwde wordt opnieuw opgehaald
const beeldNr = id => BEELDV[id] || 2;
// Tekeningen en geluiden staan per hoofdstuk in een vogelpakket (pakken.js), in een map die per versie anders heet.
const PAK = Object.fromEntries(Object.entries(PAKKEN).flatMap(([p, ids]) => ids.split(' ').map(id => [id, p])));
const media = (id, naam) => `${TREK.media}${PAK[id]}/${naam}`;
// Zo heet een bestand op de telefoon. Daar doet de map van het pakket er niet toe, dus wat hij al heeft haalt hij nooit nog eens op. Hoort bij sleutel in sw.js.
const opToestel = u => u.replace(/^.*\/(?=[^/]+$)/, TREK.app + (/\.mp3(\?|$)/.test(u) ? 'geluid/' : 'fotos/'));
const src = (v, k = 'm', klein) => media(v.id, `${v.id}-${k}${klein ? '-s' : ''}.webp?f=${beeldNr(v.id)}`);
const geluidSrc = id => media(id, `${id}.mp3${GELUIDV[id] ? `?f=${GELUIDV[id]}` : ''}`);
const beeld = (v, k = 'm', klein, alt = '') =>
  heeft(v, k)
    ? `<img src="${src(v, k, klein)}" alt="${esc(alt)}" ${klein ? 'loading="lazy"' : `style="object-position:${FOTOS[v.id][k].x}% ${FOTOS[v.id][k].y}%;--r:${(FOTOS[v.id][k].w / FOTOS[v.id][k].h).toFixed(3)}"`} decoding="async" draggable="false">`
    : '<span class="geen">Geen tekening</span>';
const EIGEN = {}; // id van de soort -> blob-url van je eigen foto
const eigenWaarn = id => D.z.filter(z => z.sp === id && z.ft).sort((a, b) => b.t - a.t)[0];
async function laadEigen() {
  for (const v of VOGELS) {
    const z = eigenWaarn(v.id);
    if (!z) {
      if (EIGEN[v.id]) {
        URL.revokeObjectURL(EIGEN[v.id].u);
        delete EIGEN[v.id];
      }
      continue;
    }
    if (EIGEN[v.id]?.z === z.id && EIGEN[v.id].n === z.ft) continue;
    try {
      const b = await FOTO.haal(z.id);
      if (b) EIGEN[v.id] = { u: URL.createObjectURL(b), z: z.id, n: z.ft };
    } catch (e) {}
  }
  for (const [id, g] of Object.entries(EIGEN)) for (const i of $$(`[data-eigen="${id}"] img`)) i.src = g.u;
}
let AC,
  speler,
  spelend = null;
async function geluid(id, knop) {
  const v = BIJ[id];
  if (speler) {
    const zelfde = spelend === id;
    try {
      speler.stop();
    } catch (e) {}
    speler = null;
    spelend = null;
    $$('.speelt').forEach(b => b.classList.remove('speelt'));
    if (zelfde) return;
  }
  try {
    AC ||= new (window.AudioContext || window.webkitAudioContext)();
    AC.resume();
    spelend = id;
    knop?.classList.add('speelt');
    const b = await (await fetch(geluidSrc(id))).arrayBuffer(),
      d = await AC.decodeAudioData(b);
    if (spelend !== id) return;
    speler = AC.createBufferSource();
    speler.buffer = d;
    speler.connect(AC.destination);
    speler.onended = () => {
      if (spelend === id) {
        spelend = null;
        speler = null;
        $$('.speelt').forEach(b => b.classList.remove('speelt'));
      }
    };
    speler.start();
  } catch (e) {
    spelend = null;
    knop?.classList.remove('speelt');
    toast(`Het geluid van de ${laag(v)} kon niet worden geladen.`);
  }
}
const stop = () => {
  if (speler) {
    try {
      speler.stop();
    } catch (e) {}
    speler = null;
  }
  spelend = null;
};
const laag = v => (/^(Afr|Eur|Iber|Sen|Amer|Can|Steller|Stanley|Indi|Kaapse|Nieuw-Z|Noord-A)/.test(v.nl) ? v.nl : v.nl.toLowerCase());
// zacht afbreekstreepje in lange samenstellingen, zodat ze op een klein scherm netjes breken
const breek = t =>
  t.replace(
    /(eiland|snavel|sneeuw|papegaai|waaier|paradijs|harlekijn|konings|vorkstaart|diadeem|malachiet|geeloog|sahel|robijnkeel|montezuma|geelvleugel|geelbroek|wenkbrauw|schuitbek|zwavelborst|roodborst|baltimore|epaulet|drielel|amoerrood|emerald|secretaris|himalaya|neushoorn|zwartvoet|vlaggen|sarus|roodkop|zwartkruin|slangenhals|dubbel|sparren|kraan(?=vogel)|honing(?=zuiger))(?=[a-zï]{4})/gi,
    '$1\u00ad'
  );
