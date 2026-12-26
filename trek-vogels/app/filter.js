// Filteren op land en soort, voor alle vogels van de wereld. De lijst zelf (wereldlijst.js) komt erbij als de app al draait.
'use strict';
// WL = { s: soorten, op: naam > soort, van(land), g: groepen, d: werelddelen, n: landnamen, v: vlaggen }
let wereldBezig = null,
  soortF = -1, // gekozen groep bij het toevoegen
  lijstLand = '',
  lijstGroep = -1;
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
  ISO = /^[A-Z]{2}$/;
// zo zoek je een land ook als het anders heet, of als je alleen het eiland weet
const LANDOOK = {
  GB: 'engeland schotland wales noord ierland groot brittannie uk',
  US: 'amerika usa hawai hawaii alaska florida californie texas',
  NL: 'holland waddeneilanden',
  ID: 'bali java sumatra borneo kalimantan sulawesi lombok flores komodo papoea',
  MY: 'borneo sabah sarawak',
  ES: 'canarische eilanden tenerife mallorca gran canaria fuerteventura lanzarote balearen',
  PT: 'azoren madeira',
  GR: 'kreta lesbos rhodos',
  IT: 'sicilie sardinie',
  FR: 'corsica',
  EC: 'galapagos',
  BQ: 'caribisch nederland',
  MM: 'birma',
  LK: 'ceylon',
  AE: 'dubai abu dhabi',
  SZ: 'swaziland',
  BY: 'wit rusland',
  CZ: 'tsjechische republiek',
  TZ: 'zanzibar',
  CV: 'kaapverdische eilanden',
  MK: 'macedonie',
  TL: 'timor',
  CD: 'democratische republiek kongo zaire',
  CG: 'republiek kongo',
  CI: 'cote divoire',
  TR: 'turkiye',
  KH: 'cambodia',
  SJ: 'svalbard',
  CL: 'paaseiland patagonie',
  AR: 'patagonie vuurland',
  AU: 'tasmanie',
  CX: 'christmas island',
  GF: 'guyane'
};
const laadWereld = () =>
  (wereldBezig ||= new Promise((ok, nee) => {
    const s = document.createElement('script');
    s.src = `${TREK.app}wereldlijst.js?v=${TREK.v}`;
    s.onload = () => {
      try {
        WL = leesWereld(WERELD);
        wereldKlaar();
        ok(WL);
      } catch (e) {
        nee(e);
      }
    };
    s.onerror = () => {
      wereldBezig = null;
      s.remove();
      nee(Error('geen net'));
    };
    document.head.append(s);
  }));
function leesWereld(r) {
  const op = new Map(),
    s = r.s.split('\n').map((x, i) => {
      const [n, b, sci, g, ook] = x.split('|');
      return { i, n, b, sci, g: LETTERS.indexOf(g), ook: ook || '', z: zoekvorm(n), w: zoekvorm([b, sci, ook || ''].join(' ').replaceAll(',', ' ')) };
    }),
    zet = (n, x) => n && !op.has(n) && op.set(n, x),
    per = {};
  for (const x of s) zet(x.z, x);
  for (const [n, i] of Object.entries(r.los)) zet(zoekvorm(n), { ...s[i], n, los: 1 });
  for (const x of s) zet(zoekvorm(x.b), x);
  for (const x of s) for (const n of x.ook.split(',')) zet(zoekvorm(n), x);
  return {
    s,
    op,
    naar: new Map(s.map(x => [x.n, x])), // snelle weg voor namen die precies kloppen
    g: r.g,
    d: r.d,
    n: r.n,
    v: r.v,
    // vaak en zelden: de soorten van een land, vaakst gemeld eerst; bij: soort > 0 vaak, 1 zelden
    van(k) {
      if (!r.l[k]) return null;
      if (!per[k]) {
        const [vaak, zelden] = r.l[k].map(t => Array.from(t, c => s[c.charCodeAt(0) - 0x4e00]));
        per[k] = { vaak, zelden, bij: new Map([...vaak.map(x => [x.i, 0]), ...zelden.map(x => [x.i, 1])]) };
      }
      return per[k];
    }
  };
}
// namen die je eerder zelf hebt getypt, schuiven mee naar de soort in de wereldlijst
function wereldKlaar() {
  const was = JSON.stringify(D.z);
  eigenWordtSoort();
  if (JSON.stringify(D.z) !== was) bewaar();
  for (const x of WL.s) {
    const e = ZOEKT.get(x.n);
    ZOEKT.set(x.n, [x.z, zoekvorm(x.b), e ? `${e[2]} ${x.w}` : `${x.z} ${x.w}`]);
  }
}
const vanWereld = n => WL && (WL.naar.get(n) || WL.op.get(zoekvorm(n))),
  groepVan = n => vanWereld(n)?.g ?? -1;
const landNamen = (() => {
  try {
    return new Intl.DisplayNames(['nl'], { type: 'region' });
  } catch (e) {
    return { of: k => k };
  }
})();
const landNaam = k => (k ? WL?.n[k] || landNamen.of(k) : 'Hele wereld');
const vlagW = (k, soort = '') =>
  WL?.v[k]
    ? `<svg class="vlag ${soort}" viewBox="0 0 512 512" aria-hidden="true">${WL.v[k]}</svg>`
    : k
      ? ''
      : `<span class="vlag bolletje ${soort}">${IC.wereld}</span>`;
// het land van een waarneming; oudere waarnemingen hebben alleen een uitstapje, of helemaal niets
const OUDCODE = { n: 'NL', e: 'ES', m: 'MA', s: 'SN', ak: 'US', nz: 'NZ', on: 'CA', cr: 'CR', in: 'IN', za: 'ZA' };
const landVanUit = u => u?.lc ?? OUDCODE[u?.land] ?? '';
const landVan = z => z.lc ?? (z.u ? landVanUit(D.nu?.id === z.u ? D.nu : D.uit.find(u => u.id === z.u)) : RANG.has(naamVan(z)) ? 'NL' : '');
const mijnLanden = () => {
  const m = new Map();
  for (const z of D.z) {
    const k = landVan(z);
    if (k) (m.get(k) || m.set(k, new Set()).get(k)).add(sleutel(z));
  }
  return [...m].map(([k, s]) => [k, s.size]).sort((a, b) => b[1] - a[1]);
};

/* ---------- de twee knoppen ---------- */
const filterBalk = (doel, land, groep, alle) =>
  `<div class="filter" role="group" aria-label="Filter"><button data-a="kiesland" data-w="${doel}" class="${land ? 'aan' : ''}">${vlagW(land)}<span>${esc(land || !alle ? landNaam(land) : alle)}</span>${IC.neer}</button>${groep === null ? '' : `<button data-a="kiessoort" data-w="${doel}" class="${groep >= 0 ? 'aan' : ''}"><span>${groep >= 0 ? WL.g[groep] : 'Alle soorten'}</span>${IC.neer}</button>`}</div>`;
const metWereld = f => (WL ? f() : laadWereld().then(f, () => toast('De wereldlijst kon niet worden geladen. Probeer het zo nog eens.')));

/* ---------- een land kiezen ---------- */
let kiesDoel = '';
const kiesNu = () => (kiesDoel === 'lijst' ? lijstLand : kiesDoel === 'nu' ? (D.nu ? landVanUit(D.nu) : '') : D.wl);
function kiesLand(doel) {
  metWereld(() => {
    kiesDoel = doel;
    zoek = '';
    blad = { t: 'kiesland' };
    const veel = doel !== 'lijst' || mijnLanden().length > 9;
    vel(
      `<div class="v-kop"><h2>${doel === 'nu' ? 'Waar ben je?' : 'Kies een land'}</h2></div>${veel ? `<div class="zeef"><label class="zoek">${IC.glas}<input id="zoek" type="search" placeholder="Zoek een land" autocomplete="off" autocorrect="off" enterkeyhint="done" aria-label="Zoek een land"></label></div>` : ''}<div id="kieslijst"></div>${doel === 'erbij' ? `<div class="acties plak"><button class="kn licht" data-a="erbij">Terug</button></div>` : ''}`,
      'Kies een land'
    );
    landLijst();
  });
}
function landLijst() {
  const q = zoekvorm(zoek),
    nu = kiesNu(),
    mijn = mijnLanden(),
    rij = (k, klein) =>
      `<li><button class="wie" data-a="landkies" data-w="${k}" aria-pressed="${k === nu}"><i class="bolvlag">${vlagW(k)}</i><span><b>${esc(landNaam(k))}</b><small>${klein}</small></span>${k === nu ? IC.v : ''}</button></li>`,
    lijst = l => `<ul class="rijen lang keuzes">${l.join('')}</ul>`,
    // voor Nederland alleen wilde soorten, dus zonder ontsnapte vogels, ondersoorten en vormen
    aantal = k => mv((k === 'NL' ? SOORTEN.filter(s => s[2] < 2).length : WL.van(k).bij.size).toLocaleString('nl-NL'), 'soort', 'soorten'),
    op = n => `${mv(n, 'soort', 'soorten')} op je lijst`;
  const el = $('#kieslijst');
  if (q) {
    const l = Object.keys(WL.n)
      .map(k => [k, zoekvorm(WL.n[k]), LANDOOK[k] || ''])
      .filter(([, n, o]) => n.includes(q) || (' ' + o).includes(' ' + q))
      .sort((a, b) => b[1].startsWith(q) - a[1].startsWith(q) || a[1].localeCompare(b[1], 'nl'));
    el.innerHTML = l.length ? lijst(l.map(([k]) => rij(k, aantal(k)))) : '<p class="tel">Dat land staat er niet bij. Probeer een andere naam.</p>';
    return;
  }
  if (kiesDoel === 'lijst') {
    el.innerHTML = lijst([
      rij('', `${mv(perSoort().length, 'soort', 'soorten')} in totaal`).replace('Hele wereld', 'Alle landen'),
      ...mijn.map(([k, n]) => rij(k, op(n)))
    ]);
    return;
  }
  const eerst = mijn.some(([k]) => k === 'NL') ? mijn : [['NL', 0], ...mijn];
  el.innerHTML =
    lijst([
      ...(kiesDoel === 'nu' ? [] : [rij('', mv(WL.s.length.toLocaleString('nl-NL'), 'soort', 'soorten'))]),
      ...eerst.map(([k, n]) => rij(k, n ? op(n) : aantal(k)))
    ]) +
    Object.entries(WL.d)
      .map(([d, l]) => `<h3 class="kop">${d}</h3>${lijst([...l].sort((a, b) => WL.n[a].localeCompare(WL.n[b], 'nl')).map(k => rij(k, aantal(k))))}`)
      .join('');
}
function landKies(k) {
  const d = kiesDoel;
  if (d === 'erbij') {
    D.wl = k;
    if (soortF >= 0 && k && !telGroepen(k)[soortF]) soortF = -1;
    bewaar();
    return erbij();
  }
  if (d === 'nu' && D.nu) {
    const l = inUitje(D.nu).filter(z => landVan(z) !== k);
    for (const z of l) z.lc = landVan(z);
    D.nu.lc = D.tl = k;
    bewaar();
    if (l.length) toast(`Vanaf nu in ${esc(landNaam(k))}.`, [`Ook de vorige ${l.length}`, 'nuland', k]);
  }
  if (d === 'lijst') {
    lijstLand = k;
    lijstGroep = -1;
  }
  zoek = '';
  dicht();
}

/* ---------- een soort kiezen ---------- */
function telGroepen(k) {
  const t = WL.g.map(() => 0);
  for (const x of k ? WL.van(k).bij.keys() : WL.s.keys()) t[WL.s[x].g]++;
  return t;
}
function kiesSoort(doel) {
  metWereld(() => {
    kiesDoel = doel;
    blad = { t: 'kiessoort' };
    let t;
    if (doel === 'lijst') {
      t = WL.g.map(() => 0);
      for (const { z } of lijstVan(lijstLand)) t[groepVan(naamVan(z))]++;
    } else t = telGroepen(D.wl);
    const nu = doel === 'lijst' ? lijstGroep : soortF,
      land = doel === 'lijst' ? lijstLand : D.wl;
    vel(
      `<div class="v-kop"><h2>Kies een soort</h2><p>${land ? `Gezien in ${esc(landNaam(land))}.` : doel === 'lijst' ? 'Van jouw levenslijst.' : 'Van de hele wereld.'}</p></div><div class="groepen"><button data-a="soortkies" data-w="-1" aria-pressed="${nu < 0}"><b>Alle soorten</b></button>${t.map((n, i) => (n ? `<button data-a="soortkies" data-w="${i}" aria-pressed="${i === nu}"><b>${WL.g[i]}</b><small>${n}</small></button>` : '')).join('')}</div>${doel === 'erbij' ? `<div class="acties plak"><button class="kn licht" data-a="erbij">Terug</button></div>` : ''}`,
      'Kies een soort'
    );
  });
}
function soortKies(i) {
  if (kiesDoel === 'lijst') {
    lijstGroep = +i;
    return dicht();
  }
  soortF = +i;
  erbij();
}
