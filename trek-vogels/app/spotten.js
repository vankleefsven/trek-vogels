// Spotten: uitstapjes, levenslijst, bladen, back-up, offline, herkennen en de soortpagina.
'use strict';
/* ---------- spotten ---------- */
// Een uitstapje (D.nu) loopt tot je op Klaar tikt. Elke soort staat er een keer in, met een aantal.
const chips = (l, nu, a) =>
  `<div class="chips">${l.map(([k, n]) => `<button data-a="${a}" data-w="${k}" aria-pressed="${k === nu}">${n}</button>`).join('')}</div>`;
const tijd = t => new Date(t).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }),
  datum = t => new Date(t).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
const kz = z => ({ vrouw: 'v', juveniel: 'j', kuiken: 'k' })[z.kl] || 'm';
const letter = n => `<span class="letter" aria-hidden="true">${esc((n || '?')[0].toUpperCase())}</span>`;
const plaatje = z => {
  const v = BIJ[z.sp];
  return v
    ? `<span class="pl" ${z.ft && eigenWaarn(z.sp) === z ? `data-eigen="${z.sp}"` : ''}>${beeld(v, heeft(v, kz(z)) ? kz(z) : 'm', 1)}</span>`
    : letter(z.eigen);
};
const uitVlag = u => (WL && landVanUit(u) ? vlagW(landVanUit(u)) : vlag(u.land)),
  uitNaam = u => u.pl || (u.lc ? landNaam(u.lc) : WAAR[u.land] || OUDLAND[u.land]) || 'Onderweg';
const inUitje = u => D.z.filter(z => z.u === u.id).sort((a, b) => b.t - a.t);
const sleutel = z => z.sp || 'eigen:' + z.eigen.toLowerCase();
const ooit = z => D.z.some(x => x !== z && sleutel(x) === sleutel(z) && x.t <= z.t);
const duur = ms => {
  const m = Math.max(0, Math.round(ms / 6e4));
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} uur${m % 60 ? ` ${m % 60} min` : ''}`;
};
const kansrijk = () => (NU[D.land] || NU.n)[new Date().getMonth()].map(i => BIJ[i]).filter(Boolean);
const LAND_ =
  '<svg class="horizon" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52C60 30 110 34 170 50S310 66 400 26V90H0z"/></svg>';
function spotten() {
  if (D.nu && Date.now() - D.nu.t > 432e5) {
    const l = inUitje(D.nu);
    klaarUit(l[0]?.t || D.nu.t);
  }
  if (!D.nu)
    return uit(`<header class="top"><h1>Spotten</h1>${LAND_}</header><div class="wrap"><section class="opstap">${WANDEL.html}<div><p>Zet onderweg vogels op je levenslijst, zoek ze op of laat je helpen.</p><button class="kn" data-a="opstap">Ik ga vogelspotten</button></div></section>
 <button class="hulp" data-a="tab" data-w="welke">${IC.zoek}<span><b>Welke vogel is dit?</b><small>Een paar vragen, en je weet het</small></span>${IC.pijl}</button>
 <h2 class="kop">Nu te zien</h2><p class="tel">${vlag(D.land)}${MND[new Date().getMonth()][0].toUpperCase() + MND[new Date().getMonth()].slice(1)}, ${WAAR[D.land]}</p><div class="rol">${kansrijk()
   .slice(0, 8)
   .map(
     v =>
       `<button data-a="soort" data-w="${v.id}">${beeld(v, 'm', 1)}<b>${breek(v.nl)}</b><small>${gezien(v.id) ? 'Gezien' : 'Nog niet gezien'}</small></button>`
   )
   .join('')}</div>
 ${
   D.uit.length
     ? `<h2 class="kop">Eerder op pad</h2><ul class="uitjes">${[...D.uit]
         .reverse()
         .slice(0, 30)
         .map(u => {
           const l = inUitje(u);
           return `<li><button data-a="uitje" data-w="${u.id}"><span class="stapel">${l.slice(0, 3).map(plaatje).join('') || letter('–')}</span><span><b>${uitVlag(u)}${esc(uitNaam(u))}</b><small>${datum(u.t)}, ${mv(l.length, 'soort', 'soorten')}</small></span>${IC.pijl}</button></li>`;
         })
         .join('')}</ul>`
     : ''
 }</div>`);
  const l = inUitje(D.nu);
  uit(`<header class="top veld"><div class="veldkop"><div><small id="duur">${duur(Date.now() - D.nu.t)} onderweg</small><h1>${mv(l.length, 'soort', 'soorten')}</h1></div><button class="landknop" data-a="kiesland" data-w="nu" aria-label="Je bent in ${esc(landNaam(landVanUit(D.nu)))}. Ander land kiezen">${WL ? vlagW(landVanUit(D.nu)) : vlag(D.nu.land)}${IC.neer}</button><button class="kn" data-a="uitklaar">Klaar</button></div>
 <label class="zoek">${IC.glas}<input id="zoek" type="search" placeholder="Wat zie je?" value="${esc(zoek)}" autocomplete="off" autocorrect="off" enterkeyhint="done" aria-label="Zoek een vogel"></label></header>
 <div class="wrap">${landVanUit(D.nu) === 'NL' ? `<button class="hulp" data-a="tab" data-w="welke">${IC.zoek}<span><b>Geen idee wat het is?</b><small>Beantwoord een paar vragen</small></span>${IC.pijl}</button>` : ''}
 <div id="gezienu">${gezienuHtml(l)}</div><div id="treffers"></div></div>`);
  treffers();
}
const gezienuHtml = l =>
  l.length
    ? `<div class="strook">${l.map(z => `<button data-a="waarn" data-w="${z.id}">${plaatje(z)}${z.n > 1 ? `<em>${z.n}×</em>` : ''}<b>${breek(esc(naamVan(z)))}</b></button>`).join('')}</div>`
    : '';
/* zoeken in alle vogels: eerst die van het gekozen land, en daarbinnen wat zo begint en dan de vaakst geziene */
const OPNAAM = new Map(VOGELS.map(v => [v.nl, v])),
  INFO = new Map(SOORTEN.map(s => [s[0], s])),
  // naam > [naam, andere naam, alles waar je op mag zoeken]; de wereldlijst vult dit aan
  ZOEKT = new Map(SOORTEN.map(s => [s[0], [zoekvorm(s[0]), '', zoekvorm(s.join(' ').replaceAll(',', ' '))]]));
// plek in de lijst van een land, vaakst gezien eerst; -1 = daar niet gemeld
function plekIn(n, land) {
  if (land === 'NL') return RANG.get(n) ?? -1;
  const x = vanWereld(n);
  if (!land) return x ? x.i : (RANG.get(n) ?? 2e4);
  const z = x && WL.van(land)?.bij.get(x.i);
  return z === undefined ? -1 : z * 2e4 + x.i;
}
// hoe goed past de naam: 0 precies, 1 begint zo, 2 een woord begint zo, 3 ergens in de naam, 4 alleen in een andere naam
const raak = (t, q) => (t === q ? 0 : t.startsWith(q) ? 1 : t.includes(' ' + q) ? 2 : t.includes(q) ? 3 : 4);
function vind(q, land = 'NL', groep = -1) {
  q = zoekvorm(q);
  const w = q.split(' '),
    l = [],
    er = [];
  for (const n of new Set([...ZOEKT.keys(), ...D.z.filter(z => z.eigen).map(z => z.eigen)])) {
    const [naam, ander, alles] = ZOEKT.get(n) || [zoekvorm(n), '', zoekvorm(n)];
    if (!w.every(x => alles.includes(x)) || (groep >= 0 && groepVan(n) !== groep)) continue;
    const g = Math.min(raak(naam, q), ander ? raak(ander, q) : 4),
      p = plekIn(n, land);
    (p < 0 ? er : l).push([OPNAAM.get(n) || null, n, g, p < 0 ? plekIn(n, '') : p]);
  }
  const op = (a, b) => a[2] - b[2] || a[3] - b[3];
  return { l: l.sort(op), er: er.sort(op), precies: !!ECHT.has(q) || !!WL?.op.has(q) || [...l, ...er].some(x => !x[2]) };
}
const SOORTIG = ['', 'zeldzame gast', 'ontsnapt of verwilderd', 'ondersoort of vorm'];
const opLijst = land => new Set((land ? D.z.filter(z => landVan(z) === land) : D.z).map(z => naamVan(z).toLowerCase()));
// onder de naam: de naam in de andere taal, en wat je er verder over moet weten
function weetje(n, land, hier, ooit, vink) {
  const x = vanWereld(n),
    k = n.toLowerCase(),
    wat = hier.has(k)
      ? vink
        ? '' // het vinkje zegt het al
        : 'staat op je levenslijst'
      : ooit.has(k)
        ? 'al op je levenslijst'
        : land === 'NL'
          ? SOORTIG[INFO.get(n)?.[2] || 0]
          : land && x && WL.van(land)?.bij.get(x.i)
            ? 'hier zeldzaam'
            : '';
  const s = [x && !x.los ? x.b : '', wat].filter(Boolean).join(', ');
  return esc(s && s[0].toUpperCase() + s.slice(1));
}
const rij = (v, n, knop, klein) =>
  `<li>${v ? `<button class="wie" data-a="soort" data-w="${v.id}">${beeld(v, 'm', 1)}<span><b>${breek(v.nl)}</b><small>${klein}</small></span></button>` : `<span class="wie">${letter(n)}<span><b>${esc(n)}</b><small>${klein}</small></span></span>`}${knop}</li>`;
// zoekresultaten: eerst wat in dit land is gemeld, dan de rest van de wereld
const VEEL = 80;
function gevonden(r, land, knop, vink) {
  const hier = opLijst(land),
    ooit = land ? opLijst('') : hier,
    lijst = l =>
      `<ul class="rijen lang">${l
        .slice(0, VEEL)
        .map(([v, n]) => rij(v, n, knop(v, n), weetje(n, land, hier, ooit, vink)))
        .join('')}</ul>${l.length > VEEL ? `<p class="tel">Nog ${l.length - VEEL} andere. Typ iets meer van de naam.</p>` : ''}`;
  return (
    (r.l.length ? lijst(r.l) : '') +
    (r.er.length ? `<h3 class="kop">${r.l.length ? 'Elders in de wereld' : `Niet gemeld in ${esc(landNaam(land))}`}</h3>${lijst(r.er)}` : '')
  );
}
const plusKnop = (v, n) => {
  const z = D.nu && D.z.find(z => z.u === D.nu.id && (v ? z.sp === v.id : z.eigen?.toLowerCase() === n.toLowerCase())),
    nm = esc(v ? v.nl : n);
  return `<button class="vink ${z ? 'al' : ''}" data-a="${v ? 'vink' : 'vinkeigen'}" data-w="${v ? v.id : nm}" aria-label="${z ? `Nog een ${nm}, nu ${z.n || 1}` : `${nm} gezien`}">${z ? `<b>${z.n || 1}</b>` : IC.plus}</button>`;
};
const zelf = (q, a) => `<button class="kn licht breed" data-a="${a}" data-w="${esc(q.trim())}">"${esc(q.trim())}" toevoegen</button>`;
function treffers() {
  const el = $('#treffers');
  if (!el) return;
  const q = zoek.trim();
  $$('.veld~.wrap .hulp,#gezienu').forEach(e => (e.hidden = !!q));
  const land = landVanUit(D.nu);
  if (!q && land !== 'NL') {
    const l = WL?.van(land)?.vaak.slice(0, 60);
    if (!l) laadWereld().then(treffers, () => {});
    el.innerHTML = l
      ? `<h2 class="kop">Vaak gezien</h2><p class="tel">In ${esc(landNaam(land))}, de meest gemelde bovenaan. Zoeken kan in alle vogels van de wereld.</p>${gevonden({ l: l.map(x => [OPNAAM.get(x.n) || null, x.n]), er: [] }, land, plusKnop)}`
      : '<p class="tel">Vogels ophalen.</p>';
    return;
  }
  if (!q) {
    const op = opLijst('');
    el.innerHTML = `<h2 class="kop">Grote kans nu</h2><p class="tel">${MND[new Date().getMonth()][0].toUpperCase() + MND[new Date().getMonth()].slice(1)} in ${WAAR[D.land]}, uit de getekende vogels.</p><ul class="rijen">${kansrijk()
      .map(v => rij(v, '', plusKnop(v), weetje(v.nl, 'NL', op, op)))
      .join('')}</ul>`;
    return;
  }
  const r = vind(q, land);
  el.innerHTML = gevonden(r, land, plusKnop) + (r.precies ? '' : zelf(q, 'vinkeigen'));
}
function noteer(o) {
  if (o.t === 0) PIEP.goed(1);
  const z = {
    id: 'z' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
    t: Date.now(),
    n: 1,
    pl: '',
    no: '',
    kl: '',
    lc: blad?.t === 'erbij' ? D.wl : D.nu && o.t !== 0 ? landVanUit(D.nu) : 'NL',
    ...(D.nu ? { u: D.nu.id } : {}),
    ...(o.sp && BIJ[o.sp].rt !== ROUTES[0].id ? { nm: BIJ[o.sp].nl } : {}), // leesbaar als het pakket er even niet is
    ...o
  };
  if (!z.t) delete z.u;
  const nieuw = !D.z.some(x => sleutel(x) === sleutel(z));
  D.z.push(z);
  if (z.t) {
    dagpunt();
    if (D.gps) gps(z.id, true);
  }
  bewaar();
  return [z, nieuw];
}
function zet(o) {
  const k = sleutel(o),
    al = D.nu && D.z.find(z => z.u === D.nu.id && sleutel(z) === k);
  if (al) {
    al.n = (al.n || 1) + 1;
    bewaar();
    toast(`${mv(al.n, '', '').trim()}× ${esc(naamVan(al))}`, ['Aanpassen', 'waarn', al.id]);
  } else {
    const [z, nieuw] = noteer(o);
    PIEP[nieuw ? 'nieuw' : 'vlucht']();
    toast(nieuw ? `<b>Nieuw!</b> ${esc(naamVan(z))}, nummer ${soortenGezien()} op je levenslijst.` : `${esc(naamVan(z))} staat erbij.`, [
      'Aanpassen',
      'waarn',
      z.id
    ]);
  }
  if (tab === 'spotten' && !blad) {
    const y = scrollY,
      had = !!zoek;
    zoek = '';
    spotten();
    WANDEL.start();
    nav();
    if (!had) scrollTo(0, y);
  } else if (tab === 'lijst' && !blad) toon();
}
function opstap() {
  D.nu = { id: 'u' + Date.now().toString(36), t: Date.now(), land: D.land, lc: D.tl || 'NL', pl: '' };
  bewaar();
  zoek = '';
  dicht();
  tab = 'spotten';
  toon(true);
}
function opstapBlad() {
  if (landen().length < 2) return opstap(); // niets te kiezen
  blad = { t: 'opstap' };
  vel(
    `<div class="v-kop"><h2>Waar ga je heen?</h2><p>We zetten kansrijke vogels klaar.</p></div><div class="keus ${landen().length > 4 ? 'k-w' : 'landen'}">${landen()
      .map(
        ([k, n]) => `<button data-a="land" data-w="${k}" aria-pressed="${D.land === k}"><i class="bolvlag">${vlag(k)}</i><span>${n}</span></button>`
      )
      .join('')}</div><div class="acties plak"><button class="kn" data-a="opstapnu">Start</button></div>`,
    'Waar ga je heen?',
    'klein'
  );
}
function klaarUit(e = Date.now()) {
  const u = D.nu;
  if (!u) return;
  D.nu = null;
  if (inUitje(u).length) D.uit.push({ ...u, e });
  ant = {};
  vraagNu = null;
  zoek = '';
  bewaar();
  return u;
}
function uitje(id, vers) {
  const u = D.uit.find(x => x.id === id);
  if (!u) return dicht();
  const l = inUitje(u),
    nw = l.filter(z => !ooit(z));
  blad = { t: 'uitje', id };
  vel(
    `${vers ? `<div class="uitkop">${beeld(BIJ[(nw.find(z => z.sp) || l.find(z => z.sp) || { sp: 'roodborst' }).sp], 'm', 1)}<h2>Mooie dag</h2><p>${mv(l.length, 'soort', 'soorten')} in ${duur(u.e - u.t)}${nw.length ? `, waarvan <b>${nw.length} nieuw</b>` : ''}.</p></div>` : `<div class="v-kop"><h2>${esc(uitNaam(u))}</h2><p>${datum(u.t)}, ${duur(u.e - u.t)}</p></div>`}
 <div class="velden"><label for="u-pl">Waar was je?<input id="u-pl" data-uitpl="${u.id}" value="${esc(u.pl)}" placeholder="Bijvoorbeeld Lauwersmeer" autocomplete="off"></label></div>
 <ul class="rijen">${l.map(z => `<li><button class="wie" data-a="waarn" data-w="${z.id}">${plaatje(z)}<span><b>${breek(esc(naamVan(z)))}</b><small>${tijd(z.t)}${z.n > 1 ? `, ${z.n} stuks` : ''}${nw.includes(z) ? ', nieuw' : ''}</small></span>${IC.pijl}</button></li>`).join('')}</ul><div class="acties plak"><button class="kn" data-a="sluit">Klaar</button></div>`,
    'Uitstapje'
  );
}
function gps(id, stil) {
  if (!navigator.geolocation) return stil || toast('Je telefoon geeft hier geen locatie door.');
  navigator.geolocation.getCurrentPosition(
    p => {
      const z = D.z.find(x => x.id === id);
      if (!z) return;
      z.lat = +p.coords.latitude.toFixed(5);
      z.lon = +p.coords.longitude.toFixed(5);
      D.gps = true;
      bewaar();
      const e = $('#gpsvak');
      if (e && blad?.id === id) e.innerHTML = gpsHtml(z);
    },
    () => {
      if (!stil) toast('Geen locatie. Geef toestemming in Instellingen of probeer het buiten opnieuw.');
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
  );
}
const gpsHtml = z =>
  z.lat != null
    ? `<a href="https://maps.apple.com/?q=${encodeURIComponent(naamVan(z))}&ll=${z.lat},${z.lon}" target="_blank" rel="noopener">${IC.pin} Bekijk op de kaart</a><button data-a="gpsweg" data-w="${z.id}">Wis plek</button>`
    : `<button data-a="gps" data-w="${z.id}">${IC.pin} Bewaar mijn locatie</button>`;

/* ---------- levenslijst ---------- */
function perSoort(waar = D.z) {
  const m = new Map();
  for (const z of waar) {
    const k = sleutel(z),
      e = m.get(k) || { z, eerst: 0, laatst: 0, n: 0, in: new Set() };
    e.n++;
    e.in.add(landVan(z));
    if (z.t) {
      e.eerst = e.eerst ? Math.min(e.eerst, z.t) : z.t;
      if (z.t > e.laatst) {
        e.laatst = z.t;
        e.z = z;
      }
    }
    m.set(k, e);
  }
  return [...m.values()].sort((a, b) => b.eerst - a.eerst || naamVan(a.z).localeCompare(naamVan(b.z), 'nl'));
}
// zonder landen om te vergelijken: een kaart met hoeveel vogels uit de app je al hebt gezien
function gezienKaart() {
  const n = VOGELS.filter(v => gezien(v.id)).length;
  return `<div class="stopkop gezienkaart">${TAFEREEL.html('verrekijker')}<div><small>${vlag('n')}Nederland</small><h2>${n} van ${VOGELS.length}</h2><p>getekende vogels gezien</p><span class="voort" aria-hidden="true"><i style="width:${(n / VOGELS.length) * 100}%"></i></span></div></div>`;
}
// vlaggen op een tegel, alleen als je de vogel ook buiten Nederland zag
const vlaggetjes = s => {
  const l = [...s].filter(Boolean);
  return WL && l.some(k => k !== 'NL')
    ? `<span class="vlaggetjes">${l
        .slice(0, 4)
        .map(k => vlagW(k))
        .join('')}</span>`
    : '';
};
const lijstVan = land => perSoort(land ? D.z.filter(z => landVan(z) === land) : D.z);
function levenslijst() {
  if (lijstLand && !mijnLanden().some(([k]) => k === lijstLand)) lijstLand = '';
  const l = perSoort(),
    zeef = lijstLand || lijstGroep >= 0,
    toon = zeef ? lijstVan(lijstLand).filter(({ z }) => lijstGroep < 0 || groepVan(naamVan(z)) === lijstGroep) : l,
    voorop = x => +(x.rt !== ROUTE), // de route waar je mee bezig bent staat vooraan
    open = VOGELS.filter(v => !gezien(v.id)).sort((a, b) => voorop(a) - voorop(b));
  uit(`<header class="top lijstkop"><h1><em>${l.length}</em> ${l.length === 1 ? 'soort' : 'soorten'} gezien</h1><div class="tweeluik" role="group" aria-label="Toon">${[
    ['gezien', 'Gezien'],
    ['open', `Nog te zien (${open.length})`]
  ]
    .map(([k, n]) => `<button data-a="lijstf" data-w="${k}" aria-pressed="${lijstF === k}">${n}</button>`)
    .join('')}</div>${LAND_}</header><div class="wrap">
 ${
   lijstF === 'open'
     ? `${reist() ? '' : gezienKaart()}<p class="tel">Tik op een vogel voor informatie. Heb je hem al eens gezien? Tik op het plusje.</p><ul class="rijen">${open.map(v => `<li><button class="wie" data-a="soort" data-w="${v.id}">${beeld(v, 'm', 1)}<span><b>${breek(v.nl)}</b><small>${geleerd(v.id) ? 'Geleerd' : reist() ? [...v.w].map(x => WAAR[x]).join(', ') : v.sci}</small></span></button><button class="vink" data-a="ooit" data-w="${v.id}" aria-label="${v.nl} al eerder gezien">${IC.plus}</button></li>`).join('')}</ul>`
     : `${
         l.length
           ? `${filterBalk('lijst', lijstLand, lijstGroep, 'Alle landen')}<ul class="ringen" aria-label="Gezien per stop"${reist() ? '' : ' hidden'}>${STOPS.filter(
               x => geladen(x.rt)
             )
               .sort((a, b) => voorop(a) - voorop(b))
               .map(x => {
                 const a = VOGELS.filter(v => v.r === x.r),
                   n = a.filter(v => gezien(v.id)).length;
                 return `<li class="th-${x.r}"><span style="--p:${n / a.length}"><b>${n}</b>${vlag(x.r, 'speld')}</span>${x.naam}<small>van ${a.length}</small></li>`;
               })
               .join(
                 ''
               )}</ul><h2 class="kop">${zeef ? mv(toon.length, 'soort', 'soorten') : 'Jouw soorten'}</h2>${zeef ? `<p class="tel">${lijstGroep >= 0 ? WL.g[lijstGroep] : 'Gezien'} ${lijstLand ? `in ${esc(landNaam(lijstLand))}` : 'in alle landen'}.</p>` : ''}<div class="tegels">${toon.map(({ z, eerst, in: waar }) => `<button data-a="${BIJ[z.sp] ? 'soort' : 'waarn'}" data-w="${BIJ[z.sp] ? z.sp : z.id}"><span ${z.sp ? `data-eigen="${z.sp}"` : ''}>${BIJ[z.sp] ? beeld(BIJ[z.sp], 'm', 1) : letter(naamVan(z))}</span><b>${breek(esc(naamVan(z)))}</b><small>${vlaggetjes(waar)}${eerst ? datum(eerst) : 'Eerder gezien'}</small></button>`).join('')}</div>`
           : `<div class="leeg">${TAFEREEL.html('boek', 'data-a="erbij"')}<h2>Je lijst begint hier</h2><p>Ga op pad, of zet er vogels op die je al eens hebt gezien.</p><button class="kn licht" data-a="tab" data-w="spotten">Ik ga vogelspotten</button></div>`
       }`
 }<div class="erbijknop"><button class="kn breed" data-a="erbij">${IC.plus} Vogel toevoegen</button></div></div>`);
}
function erbij() {
  blad = { t: 'erbij' };
  zoek = '';
  vel(
    `<div class="v-kop"><h2>Vogel toevoegen</h2><p>Tik aan wat je al eens hebt gezien.</p></div><div class="zeef"><label class="zoek">${IC.glas}<input id="zoek" type="search" placeholder="Zoek op naam" autocomplete="off" autocorrect="off" enterkeyhint="done" aria-label="Zoek een vogel"></label>${filterBalk('erbij', D.wl, soortF)}</div><div id="erbijl"></div><div class="acties plak"><button class="kn" data-a="sluit">Klaar</button></div>`,
    'Vogel toevoegen'
  );
  erbijLijst();
}
function erbijLijst() {
  const el = $('#erbijl');
  if (!el) return;
  const q = zoek.trim(),
    land = D.wl,
    hier = opLijst(land),
    ooit = land ? opLijst('') : hier,
    k = (v, n) => {
      const nm = esc(n),
        al = hier.has(n.toLowerCase()),
        // een vinkje dat je net per ongeluk hebt gezet, tik je zo weer weg; waarnemingen met een datum of foto niet
        zs = al ? D.z.filter(z => naamVan(z) === n && (!land || landVan(z) === land)) : [],
        weg = zs.length === 1 && !zs[0].t && !zs[0].ft && !zs[0].no && !zs[0].pl ? zs[0].id : '';
      return `<button class="vink ${al ? 'al' : ''}" data-a="${weg ? 'ooitweg' : v ? 'ooit' : 'ooiteigen'}" data-w="${weg || (v ? v.id : nm)}" ${al && !weg ? 'disabled' : ''} aria-label="${nm}${weg ? ' weer van je lijst halen' : al ? ', staat op je lijst' : ' toevoegen'}">${al ? IC.v : IC.plus}</button>`;
    };
  if ((land !== 'NL' || soortF >= 0) && !WL) {
    el.innerHTML = '<p class="tel">Vogels ophalen.</p>';
    return laadWereld().then(
      () => blad?.t === 'erbij' && erbij(),
      () => (el.innerHTML = '<p class="tel">De wereldlijst kon niet worden geladen. Kies Nederland, of probeer het met internet nog eens.</p>')
    );
  }
  if (q) {
    const r = vind(q, land, soortF),
      niets = !r.l.length && !r.er.length;
    el.innerHTML =
      (niets && soortF >= 0
        ? `<p class="tel">Niets gevonden bij ${WL.g[soortF].toLowerCase()}. <button class="link" data-a="soortweg">Zoek in alle soorten</button></p>`
        : gevonden(r, land, k, 1)) + (r.precies || (niets && soortF >= 0) ? '' : zelf(q, 'ooiteigen'));
    return;
  }
  const goed = n => soortF < 0 || groepVan(n) === soortF;
  let delen;
  if (land === 'NL') {
    const van = (...m) => SOORTEN.filter(s => m.includes(s[2]) && goed(s[0])).map(s => s[0]);
    delen = [
      ['Vogels van Nederland', van('0')],
      ['Zeldzame gasten', van('1')],
      ['Ontsnapt of verwilderd', van('2')],
      ['Ondersoorten en vormen', van('3')]
    ];
  } else if (land) {
    const l = WL.van(land),
      van = a => a.map(x => x.n).filter(goed);
    delen = [
      [`Vogels van ${esc(landNaam(land))}`, van(l.vaak)],
      ['Zelden gemeld', van(l.zelden)]
    ];
  } else if (soortF >= 0) delen = [[WL.g[soortF], WL.s.map(x => x.n).filter(goed)]];
  else {
    kiesDoel = 'erbij';
    const t = telGroepen('');
    el.innerHTML = `<p class="tel">Zoek op naam, of begin met een soort.</p><div class="groepen">${t.map((n, i) => `<button data-a="soortkies" data-w="${i}"><b>${WL.g[i]}</b><small>${n}</small></button>`).join('')}</div>`;
    return;
  }
  delen = delen.filter(d => d[1].length);
  // per groep tellen: een ontsnapte emoe of een soepeend hoort niet bij hoeveel vogels van Nederland je kent
  const gehad = l => l.filter(n => hier.has(n.toLowerCase())).length;
  el.innerHTML = delen.length
    ? `<p class="tel">De meest gemelde staan bovenaan.</p>${delen
        .map(
          ([kop, l]) =>
            `<h3 class="kop geteld">${kop}<small><b>${gehad(l)}</b> van ${l.length.toLocaleString('nl-NL')}</small></h3><ul class="rijen lang">${l.map(n => rij(OPNAAM.get(n), n, k(OPNAAM.get(n), n), weetje(n, land, hier, ooit, 1))).join('')}</ul>`
        )
        .join('')}`
    : `<p class="tel">Deze soort is hier niet gemeld. <button class="link" data-a="soortweg">Toon alle soorten</button></p>`;
}

/* ---------- bladen ---------- */
function vel(h, label, kl = '') {
  document.body.classList.add('vast');
  const was = $('.vel');
  $('#laag').innerHTML =
    `<div class="achter" data-a="sluit"></div><div class="vel ${kl} ${was ? '' : 'in'}" role="dialog" aria-modal="true" aria-label="${esc(label)}" tabindex="-1"><button class="rond dicht-k" data-a="sluit" aria-label="Sluiten">${IC.x}</button><div class="velbalk" aria-hidden="true"><b style="--n:${label.length}">${esc(label)}</b></div>${h}</div>`;
  const e = $('.vel');
  e.focus({ preventScroll: true });
  pas();
  const kop = $('.soortnaam,.v-kop+*', e),
    balk = $('.velbalk', e),
    kijk = () => {
      const b = balk.getBoundingClientRect().top,
        // een zoekbalk blijft zelf onder de titel staan; dan telt de titel erboven
        weg = kop?.matches('.zeef') ? kop.previousElementSibling.getBoundingClientRect().bottom : kop?.getBoundingClientRect().top;
      balk.classList.toggle('aan', !!kop && e.scrollTop > 8 && weg < b + 62);
    };
  e.addEventListener('scroll', kijk, { passive: true });
  if (!was) verschijn(e, e);
}
const KL = [
    ['m', 'Man'],
    ['v', 'Vrouw'],
    ['j', 'Juveniel'],
    ['k', 'Kuiken']
  ],
  KLN = { m: '', v: 'vrouw', j: 'juveniel', k: 'kuiken' };
const HAB = {
  weide: 'Weiland',
  moeras: 'Moeras en riet',
  kust: 'Kust en wad',
  akker: 'Akkers',
  heide: 'Heide',
  stad: 'Stad en dorp',
  water: 'Open water',
  droog: 'Droog, steppe of savanne',
  rivier: 'Rivieroever',
  bos: 'Bos en bomen',
  berg: 'Berg en rots'
};
const kleedKeus = (v, k) =>
  `<div class="kleden" role="group" aria-label="Kleed">${KL.map(([c, n]) => `<button data-a="kleed" data-w="${c}" aria-pressed="${c === k}">${c === 'm' && !heeft(v, 'v') && !v.pf ? 'Volwassen' : n}</button>`).join('')}</div>${tekstVan(v, k) ? `<div class="kleedtip">${heeft(v, k) ? beeld(v, k, 1) : ''}<p>${tekstVan(v, k)}</p></div>` : ''}`;
const hoorHtml = v =>
  v.snd
    ? `<button class="hoor speler" data-a="hoor" data-w="${v.id}"><i>${IC.speel}</i><span>Beluister</span>${golfje}</button><a class="credit" href="${esc(v.snd.p)}" target="_blank" rel="noopener">Opname: ${esc(v.snd.a)}, ${esc(v.snd.l)}</a>`
    : `<a href="https://xeno-canto.org/explore?query=${encodeURIComponent(v.sci)}" target="_blank" rel="noopener">Beluister op xeno-canto</a>`;
function waarn(id) {
  const z = D.z.find(x => x.id === id);
  if (!z) return dicht();
  const v = BIJ[z.sp],
    wie = v ? null : vanWereld(naamVan(z)),
    k = kz(z),
    terug = blad?.t === 'uitje' ? blad.id : blad?.terug;
  blad = { t: 'waarn', id, k, sp: z.sp, terug };
  const lt = t => {
    const d = new Date(t);
    return dagStr(d) + 'T' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  };
  vel(
    `<div class="v-kop"><h2>${esc(naamVan(z))}</h2>${v ? `<p class="lat">${v.sci}</p>` : wie ? `${wie.b ? `<p>${esc(wie.b)}</p>` : ''}<p class="lat">${esc(wie.sci)}</p>` : ''}</div><div id="fotovak">${v ? `<div class="toonstuk">${beeld(v, heeft(v, k) ? k : 'm')}</div>` : ''}</div>
 <label class="kn licht fotokn" for="w-foto">${IC.foto} <span>${z.ft ? 'Andere foto kiezen' : 'Eigen foto toevoegen'}</span><input id="w-foto" type="file" accept="image/*"></label>
 ${z.t ? `<div class="aantal"><b>Aantal</b><button class="rond" data-a="aantal" data-w="-1" aria-label="Een minder">${IC.min}</button><output id="aantal">${z.n || 1}</output><button class="rond" data-a="aantal" data-w="1" aria-label="Een meer">${IC.plus}</button></div>` : ''}
 ${v ? `<div id="kl">${kleedKeus(v, k)}</div>` : ''}
 <div class="velden"><label for="w-t">Wanneer<input id="w-t" data-veld="t" type="datetime-local" value="${z.t ? lt(z.t) : ''}"></label>${
   WL
     ? `<label for="w-lc">Land<select id="w-lc" data-veld="lc"><option value="">Onbekend</option>${Object.keys(WL.n)
         .sort((a, b) => WL.n[a].localeCompare(WL.n[b], 'nl'))
         .map(x => `<option value="${x}" ${x === landVan(z) ? 'selected' : ''}>${esc(WL.n[x])}</option>`)
         .join('')}</select></label>`
     : ''
 }<label for="w-pl">Plek<input id="w-pl" data-veld="pl" value="${esc(z.pl)}" placeholder="Bijvoorbeeld Lauwersmeer" autocomplete="off"></label><div class="gps" id="gpsvak">${gpsHtml(z)}</div>
 <label for="w-no">Notitie<textarea id="w-no" data-veld="no" rows="2" placeholder="Wat deed hij?">${esc(z.no)}</textarea></label></div><button class="wis" data-a="wisz" data-w="${id}">${IC.weg} Verwijderen</button>
 <div class="acties plak"><button class="kn" data-a="${terug ? 'uitje' : 'sluit'}" data-w="${terug || ''}">Klaar</button>${v ? `<button class="kn licht" data-a="soort" data-w="${v.id}">Over deze vogel</button>` : ''}</div>`,
    naamVan(z)
  );
  if (z.ft)
    FOTO.haal(id)
      .then(b => {
        const e = $('#fotovak');
        if (b && e && blad?.id === id) {
          const u = URL.createObjectURL(b),
            i = new Image();
          i.src = u;
          i.alt = 'Jouw foto';
          i.onload = () => URL.revokeObjectURL(u);
          e.replaceChildren(i);
        }
      })
      .catch(() => {});
  laadEigen();
}
async function fotoErin(id, file) {
  try {
    const im = await createImageBitmap(file).catch(
      () =>
        new Promise((ok, nee) => {
          const i = new Image();
          i.onload = () => ok(i);
          i.onerror = nee;
          i.src = URL.createObjectURL(file);
        })
    );
    const s = Math.min(1, 1400 / Math.max(im.width, im.height)),
      c = document.createElement('canvas');
    c.width = im.width * s;
    c.height = im.height * s;
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    const b = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.82));
    await FOTO.zet(id, b);
    const z = D.z.find(x => x.id === id);
    if (z) {
      z.ft = Date.now();
      bewaar();
      await laadEigen();
      waarn(id);
    }
  } catch (e) {
    toast('Deze foto kon niet worden bewaard.');
  }
}

function dicht() {
  Q = null;
  blad = null;
  stop();
  clearTimeout(flitsT);
  $('#laag').innerHTML = '';
  document.body.classList.remove('vast');
  toon();
}
const b64 = b =>
  new Promise(r => {
    const f = new FileReader();
    f.onload = () => r(f.result);
    f.readAsDataURL(b);
  });
async function exporteer() {
  const fotos = {};
  for (const z of D.z.filter(z => z.ft)) {
    try {
      const b = await FOTO.haal(z.id);
      if (b) fotos[z.id] = await b64(b);
    } catch (e) {}
  }
  const f = new File([JSON.stringify({ app: 'trek', d: D, fotos })], `trek-${dagStr()}.json`, { type: 'application/json' });
  if (navigator.canShare?.({ files: [f] })) {
    try {
      await navigator.share({ files: [f] });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(f);
  a.download = f.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 9e3);
}
const DATUM = /^\d{4}-\d\d-\d\d$/;
async function importeer(f) {
  try {
    const j = JSON.parse(await f.text()),
      d = j.d;
    if (j.app !== 'trek' || !Array.isArray(d?.z) || typeof d.l !== 'object') throw 0;
    for (const id of Array.isArray(d.routes) ? d.routes : [])
      if (ROUTES.some(r => r.id === id && r.pakket))
        await laadRoute(id).then(
          () => (D.routes = [...new Set([...D.routes, id])]),
          () => {}
        );
    const heb = new Set(D.z.map(z => z.id)),
      ok = d.z
        .map(z => (z && !BIJ[z.sp] && Object.hasOwn(OUDSOORT, z.sp) ? { ...z, eigen: OUDSOORT[z.sp] } : z))
        .filter(z => z && /^z[a-z0-9]+$/.test(z.id) && (BIJ[z.sp] || String(z.eigen || '').trim()) && !heb.has(z.id))
        .map(z => ({
          id: z.id,
          t: +z.t || 0,
          n: Math.max(1, Math.min(9999, +z.n || 1)),
          ...(BIJ[z.sp] ? { sp: z.sp } : { eigen: echteNaam(String(z.eigen)) }),
          ...(/^u[a-z0-9]+$/.test(z.u) ? { u: z.u } : {}),
          ...(z.lc === '' || ISO.test(z.lc) ? { lc: z.lc } : {}),
          pl: String(z.pl || ''),
          no: String(z.no || ''),
          kl: String(z.kl || ''),
          ft: z.ft ? +z.ft || 1 : 0,
          ...(Number.isFinite(z.lat) && Number.isFinite(z.lon) ? { lat: z.lat, lon: z.lon } : {})
        }));
    D.z.push(...ok);
    for (const u of d.uit || [])
      if (/^u[a-z0-9]+$/.test(u?.id) && !D.uit.some(x => x.id === u.id))
        D.uit.push({
          id: u.id,
          t: +u.t || 0,
          e: +u.e || +u.t || 0,
          land: WAAR[u.land] || OUDLAND[u.land] ? u.land : 'n',
          ...(ISO.test(u.lc) ? { lc: u.lc } : {}),
          pl: String(u.pl || '')
        });
    D.uit.sort((a, b) => a.t - b.t);
    for (const [id, l] of Object.entries(d.l)) if (BIJ[id] && (+l.n || 0) > niv(id)) D.l[id] = { n: Math.min(5, +l.n), d: +l.d || 0 };
    for (const [k, n] of Object.entries(d.dag || {})) if (DATUM.test(k)) D.dag[k] = Math.max(D.dag[k] || 0, +n || 0);
    for (const [k, n] of Object.entries(d.pad || {})) if (PAD.some(x => x.id === k)) D.pad[k] = Math.max(D.pad[k] || 0, Math.min(3, +n || 0));
    for (const k in d.rust || {}) if (DATUM.test(k)) D.rust[k] = 1;
    if (d.str && DATUM.test(d.str.last) && (!D.str.last || d.str.last > D.str.last || (d.str.last === D.str.last && +d.str.n > D.str.n)))
      D.str = { n: +d.str.n || 0, last: d.str.last, best: Math.max(+d.str.best || 0, D.str.best), vrij: Math.min(2, +d.str.vrij || 0) };
    else streakStart();
    for (const z of ok)
      if (z.ft && /^data:image\/jpeg;base64,/.test(j.fotos?.[z.id] || ''))
        await FOTO.zet(z.id, await (await fetch(j.fotos[z.id])).blob()).catch(() => {});
    bewaar();
    dicht();
    toast(`Teruggezet: ${mv(ok.length, 'nieuwe waarneming', 'nieuwe waarnemingen')}.`);
  } catch (e) {
    toast('Dit is geen geldige back-up van Trek.');
  }
}

/* ---------- offline ---------- */
let off = { n: 0, t: 0 };
const offTekst = () =>
  !('serviceWorker' in navigator) || !self.caches
    ? 'Offline gebruik kan niet in deze browser.'
    : off.t && off.n >= off.t
      ? 'Alle tekeningen en geluiden staan op je telefoon. Je kunt zonder bereik op pad.'
      : off.t
        ? `Tekeningen en geluiden worden opgeslagen: ${off.n} van ${off.t}. Laat de app even open.`
        : 'Wordt voorbereid.';
let haalt = null;
async function haalAlles() {
  if (!self.caches || !('serviceWorker' in navigator)) return;
  if (haalt) return (haalt = haalt.then(haalNu)); // een nieuw gebied erbij terwijl hij nog bezig is
  haalt = haalNu();
}
// Pas ophalen als de telefoon klaar is met overschakelen op een nieuwe versie: tegelijk kan het scherm bij herladen blijven hangen.
async function overgezet() {
  try {
    const reg = await navigator.serviceWorker.ready;
    await Promise.race([reg.update(), new Promise(k => setTimeout(k, 8000))]);
    const w = reg.installing || reg.waiting || reg.active;
    if (w.state === 'activated') return;
    await new Promise(k => {
      w.addEventListener('statechange', () => /^(activated|redundant)$/.test(w.state) && k());
      setTimeout(k, 60000);
    });
  } catch (e) {} // zonder internet valt er niets over te schakelen
}
async function haalNu() {
  try {
    await overgezet();
    caches.delete('trekmedia-1');
    const c = await caches.open('trekmedia-2'),
      l = [
        ...new Set(
          VOGELS.flatMap(v => [
            ...Object.keys(FOTOS[v.id] || {}).flatMap(k => [src(v, k), src(v, k, 1)]),
            ...(v.snd ? [geluidSrc(v.id)] : []),
            ...(PLATEN[v.id] ? lagenVan(v.id) : [])
          ])
        )
      ],
      heb = new Set((await c.keys()).map(r => r.url)),
      op = u => new URL(opToestel(u), location).href,
      rest = l.filter(u => !heb.has(op(u)));
    off = { n: l.length - rest.length, t: l.length };
    // wat de app niet meer gebruikt, hoeft ook geen ruimte op de telefoon te kosten
    const nodig = new Set(l.map(op));
    for (const u of heb) if (!nodig.has(u)) await c.delete(u);
    const haal = async () => {
      let u;
      while ((u = rest.shift())) {
        try {
          const r = await fetch(u);
          if (!r.ok) continue;
          await c.put(op(u), r);
          off.n++;
          const e = $('#offl');
          if (e) e.textContent = offTekst();
        } catch (e) {
          return;
        }
      }
    };
    await Promise.all([haal(), haal(), haal()]);
  } catch (e) {}
}

/* ---------- herkennen ---------- */
const kopje = s =>
  `<svg viewBox="0 0 96 56" aria-hidden="true"><path d="M30,10 Q48,12 46,29 Q43,40 36,56 H6 Q12,42 10,30 Q12,10 30,10Z" fill="currentColor" opacity=".85"/><path d="${s}" fill="#b5603a"/><circle cx="36" cy="22" r="2.600" fill="#fff"/></svg>`;
const SN = {
  dun: ['kort', 'dun', 'spits'],
  recht: ['lang', 'middel', 'dolk', 'spits'],
  neer: ['krom'],
  op: ['opgewipt'],
  breed: ['lepel', 'eend', 'zak', 'knik'],
  haak: ['haak'],
  dik: ['kegel', 'stevig']
};
const VR_ = [
  {
    k: 'w',
    n: 'Plek',
    v: 'Waar ben je?',
    u: 'Dan zoek ik in dat gebied.',
    get o() {
      return landen();
    }
  },
  {
    k: 'maat',
    n: 'Formaat',
    v: 'Hoe groot is hij?',
    u: 'Vergelijk met een vogel die je kent.',
    beeld: 1,
    o: [
      ['0', 'Kleiner dan een spreeuw', 'koolmees', 26],
      ['1', 'Spreeuw tot merel', 'merel', 34],
      ['2', 'Kauw of gaai', 'kauw', 50],
      ['3', 'Kraai of eend', 'zwartekraai', 66],
      ['4', 'Reiger of groter', 'blauwereiger', 92]
    ]
  },
  {
    k: 'g',
    n: 'Gedrag',
    v: 'Wat doet hij?',
    u: 'Kies er maximaal 2.',
    max: 2,
    o: [
      ['prikt', 'Prikt in de grond'],
      ['zwemt', 'Zwemt'],
      ['loopt', 'Loopt rustig rond'],
      ['rent', 'Rent en stopt'],
      ['uitkijk', 'Zit op de uitkijk'],
      ['zweeft', 'Zweeft of cirkelt'],
      ['bidt', 'Hangt in de lucht'],
      ['duikt', 'Duikt in het water'],
      ['maait', 'Maait door water'],
      ['zingt', 'Zingt'],
      ['grondzoeker', 'Scharrelt rond'],
      ['luchtjager', 'Vangt insecten'],
      ['groep', 'Zit in een groep'],
      ['paraplu', 'Maakt een paraplu']
    ]
  },
  {
    k: 'b',
    n: 'Snavel',
    v: 'Welke snavel heeft hij?',
    u: 'Let op de vorm, niet op de kleur.',
    beeld: 1,
    o: [
      ['dun', 'Kort en fijn', 'M43,25 L58,28 L43,31Z'],
      ['recht', 'Lang en recht', 'M43,25 L88,29 L43,32Z'],
      ['neer', 'Omlaag gebogen', 'M43,24 Q72,24 84,44 Q66,32 43,32Z'],
      ['op', 'Omhoog gebogen', 'M43,27 Q70,30 88,14 Q72,35 43,31Z'],
      ['breed', 'Lepel of geknikt', 'M43,23 L70,26 Q86,22 86,30 Q84,38 68,33 L43,33Z'],
      ['haak', 'Haak', 'M42,20 Q60,18 60,38 Q55,30 42,34Z'],
      ['dik', 'Dik en stevig', 'M42,19 L62,30 L42,37Z']
    ]
  },
  {
    k: 'c',
    n: 'Kleur',
    v: 'Welke kleuren vallen op?',
    u: 'Kies er maximaal 3.',
    max: 3,
    o: [
      ['bruin', 'Bruin', '#8a6444'],
      ['zwart', 'Zwart', '#1d1d1f'],
      ['wit', 'Wit', '#ffffff'],
      ['grijs', 'Grijs', '#9aa3a8'],
      ['oranje', 'Oranje of roest', '#d8662c'],
      ['rood', 'Rood', '#c02a2a'],
      ['geel', 'Geel', '#f2c928'],
      ['groen', 'Groen', '#2f7a57'],
      ['blauw', 'Blauw', '#2f7fc4'],
      ['roze', 'Roze', '#f0a4ac']
    ]
  },
  {
    k: 'h',
    n: 'Leefgebied',
    v: 'Waar zit hij?',
    u: 'Kies de plek waar je hem zag.',
    o: ['weide', 'akker', 'moeras', 'water', 'rivier', 'kust', 'heide', 'droog', 'bos', 'berg', 'stad'].map(h => [h, HAB[h]])
  }
];
const VR = VR_.filter(q => q.k !== 'w' || landen().length > 1); // de plek vragen heeft alleen zin als er meer landen zijn
const maatVan = cm => (cm <= 19 ? 0 : cm <= 27 ? 1 : cm <= 37 ? 2 : cm <= 65 ? 3 : 4);
function score(v) {
  let s = 1;
  const waarom = [],
    a = ant;
  if (a.w) {
    if (v.w.includes(a.w)) waarom.push(WAAR[a.w]);
    else s *= 0.12;
  }
  if (a.maat != null) {
    const d = Math.abs(maatVan(v.cm) - a.maat);
    s *= [1, 0.45, 0.05, 0.01, 0.01][d];
    if (!d) waarom.push('formaat');
  }
  if (a.g)
    for (const g of a.g) {
      if (v.g.includes(g)) waarom.push('gedrag');
      else s *= 0.35;
    }
  if (a.b) {
    if (SN[a.b].includes(v.b)) waarom.push('snavel');
    else s *= 0.14;
  }
  if (a.c) {
    const br = v.pf && ['wit', 'bruin', 'grijs'];
    // half goed: bruin bij een soort met een bruin vrouwtje, en rood en oranje door elkaar
    const bijna = c => (c === 'bruin' && br) || (c === 'rood' && v.c.includes('oranje')) || (c === 'oranje' && v.c.includes('rood'));
    const n = a.c.reduce((t, c) => t + (v.c.includes(c) ? 1 : bijna(c) ? 0.7 : 0), 0);
    s *= 0.08 + 0.92 * Math.pow(n / a.c.length, 1.3);
    if (n) waarom.push('kleur');
  }
  if (a.h) {
    if (v.h.includes(a.h)) waarom.push('leefgebied');
    else s *= 0.25;
  }
  return { v, s, waarom: [...new Set(waarom)] };
}
const uitslag = () => VOGELS.map(score).sort((a, b) => b.s - a.s || a.v.nl.localeCompare(b.v.nl));
const klaarMet = k => k in ant;

// de beste treffer groot in beeld, met wat er klopt en twee duidelijke knoppen
const treffer = ({ v, waarom }) =>
  `<section class="treffer"><button data-a="soort" data-w="${v.id}" aria-label="Bekijk ${v.nl}">${beeld(v, 'm')}<span><b style="--l:${Math.max(...v.nl.split(' ').map(x => x.length))}">${v.nl}</b><em>${v.sci}</em>${waarom.length ? `<span class="klopt" role="list" aria-label="Dit klopt">${waarom.map(x => `<i role="listitem">${IC.v}${x[0].toUpperCase() + x.slice(1)}</i>`).join('')}</span>` : ''}</span></button><div class="acties"><button class="kn" data-a="vink" data-w="${v.id}">Dit is hem</button><button class="kn licht" data-a="soort" data-w="${v.id}">Bekijk</button></div></section>`;
const kansRij = (x, beste) =>
  `<li><button class="wie" data-a="soort" data-w="${x.v.id}">${beeld(x.v, 'm', 1)}<span><b>${breek(x.v.nl)}</b><small>${x.waarom.length ? 'Klopt: ' + x.waarom.join(', ') : 'Past gedeeltelijk'}</small><em><i style="width:${Math.round((x.s / beste) * 100)}%"></i></em></span></button><button class="vink" data-a="vink" data-w="${x.v.id}" aria-label="Dit is hem: ${x.v.nl}">${IC.v}</button></li>`;

function welke() {
  const open = VR.filter(q => !klaarMet(q.k)),
    q = vraagNu ? VR.find(x => x.k === vraagNu) : open[0],
    gegeven = VR.filter(x => klaarMet(x.k)),
    r = uitslag(),
    echt = gegeven.filter(x => ant[x.k] != null).length;
  const top = r.filter(x => x.s >= r[0].s * 0.3 && x.s > 0.01).slice(0, q ? 6 : 8),
    sel = q ? [].concat(ant[q.k] ?? []) : [];
  const oms = x => {
    const a = ant[x.k];
    return a == null
      ? x.n + ' onbekend'
      : []
          .concat(a)
          .map(i => x.o.find(o => o[0] === String(i))[1])
          .join(', ');
  };
  const raak = echt > 0 && r[0].s >= 0.02,
    zeker = raak && r[1].s < r[0].s * 0.6,
    held = !q && raak ? top.shift() : null;
  const nr = VR.indexOf(q),
    vorige = nr > 0 && VR[nr - 1].k,
    chipjes = gegeven.map(x => `<button data-a="herzie" data-w="${x.k}">${oms(x)}</button>`).join('');
  const kop = q
    ? `<header class="top vraagkop"><div class="stapbalk"><button class="terugkn" data-a="${vorige ? 'herzie' : 'tab'}" data-w="${vorige || 'spotten'}">${IC.terug} ${vorige ? 'Vorige' : 'Spotten'}</button><ol aria-label="Vraag ${nr + 1} van ${VR.length}">${VR.map((x, i) => `<li class="${i < nr ? 'af' : i === nr ? 'nu' : ''}"></li>`).join('')}</ol></div><h1>${q.v}</h1><p>${q.u}</p></header>`
    : `<header class="top"><button class="terugkn" data-a="tab" data-w="spotten">${IC.terug} Spotten</button><div><h1>${!raak ? 'Geen goede match' : zeker ? 'Dit lijkt hem' : 'Waarschijnlijk deze'}</h1><p>${raak ? 'Vergelijk de tekening met wat jij zag.' : 'Tik op een antwoord om het aan te passen.'}</p></div><div class="chips gegeven">${chipjes}<button class="op" data-a="opnieuw">Opnieuw</button></div></header>`;
  uit(`${kop}<div class="wrap">
 ${
   q
     ? `<section class="vraag"><div class="keus k-${q.k}">${q.o.map(o => `<button data-a="antw" data-w="${o[0]}" aria-pressed="${sel.map(String).includes(o[0])}">${q.k === 'maat' ? `<i style="height:${o[3]}px">${vogel(BIJ[o[2]])}</i>` : q.k === 'b' ? kopje(o[2]) : q.k === 'c' ? `<i style="background:${o[2]}"></i>` : q.k === 'w' ? `<i class="bolvlag">${vlag(o[0])}</i>` : ''}<span>${o[1]}</span></button>`).join('')}${q.max ? '' : `<button class="geenidee" data-a="weetniet"><i aria-hidden="true">?</i><span>Weet ik niet</span></button>`}</div>
 ${q.max ? `<div class="acties"><button class="kn" data-a="volgende" ${sel.length ? '' : 'disabled'}>Volgende</button><button class="kn licht" data-a="weetniet">Weet ik niet</button></div>` : ''}</section>`
     : ''
 }
 ${held ? treffer(held) : ''}
 ${
   !q && !raak
     ? `<section class="kans"><p>Deze combinatie past bij geen van de ${VOGELS.length} soorten in de app. Pas een antwoord aan, of voeg de vogel zelf toe bij Spotten.</p></section>`
     : raak && top.length
       ? `<section class="kans"><h2>${q ? 'Voorlopig' : 'Of een van deze'}</h2><ul>${top.map(x => kansRij(x, r[0].s)).join('')}</ul></section>`
       : ''
 }
 ${held ? `<p class="tel">De app kent ${VOGELS.length} soorten, dus het kan ook een andere vogel zijn.</p>` : ''}</div>`);
}
const LAND = WAAR,
  kies1 = a => a[(Math.random() * a.length) | 0];
function week() {
  const nu = new Date(),
    ma = new Date(nu);
  ma.setDate(nu.getDate() - ((nu.getDay() + 6) % 7));
  return 'mdwdvzz'.split('').map((l, i) => {
    const d = new Date(ma);
    d.setDate(ma.getDate() + i);
    return { l, aan: !!D.dag[dagStr(d)], nu: dagStr(d) === dagStr(nu) };
  });
}
function start(q) {
  Q = {
    th: PAD.find(k => k.id === q.knoop)?.r || D.nu?.land || D.land,
    i: 0,
    goed: 0,
    fout: [],
    gek: null,
    fase: 'kies',
    reeks: 0,
    top: 0,
    t0: Date.now(),
    n: q.st.filter(s => !GEENVRAAG.includes(s.t)).length,
    ...q
  };
  blad = null;
  R = null;
  luchtje();
  quiz();
}
const vraagDuel = v => {
  const w = BIJ[v.v],
    j = Math.random() < 0.5,
    s = j ? v : w,
    ks = ['m', 'm', 'v', 'j'].filter(k => heeft(v, k) && heeft(w, k));
  return { t: 'duel', sp: s.id, o: schud([v.id, w.id]), k: kies1(ks) || 'm', f: '' };
};

/* ---------- soortpagina ---------- */
const MND = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
const tekstVan = (v, k) => ({ m: v.m, v: v.f, j: v.j, k: heeft(v, 'k') ? v.kt : '' })[k];
function jaarHtml(v, l) {
  const J = JAAR[v.id];
  if (!J) return '';
  const ls = Object.keys(J).filter(x => v.w.includes(x));
  if (!ls.length) return '';
  l = ls.includes(l) ? l : ls.includes('n') ? 'n' : ls[0];
  const a = J[l],
    nu = new Date().getMonth(),
    top = a.indexOf(100);
  return `<section class="blok"><header><i class="bic">${IC.kal}</i><h3>Wanneer</h3></header>${
    ls.length > 1
      ? chips(
          ls.map(x => [x, vlag(x) + LAND[x]]),
          l,
          'jaarl'
        )
      : ''
  }<p class="jtop" id="jtop">In ${LAND[l]} het vaakst gemeld in <b>${MND[top]}</b>${a[nu] >= 60 ? ', en nu is ook een goede tijd' : a[nu] <= 10 ? '. Nu is de kans klein' : ''}.</p>
 <div class="jaar" role="group" aria-label="Meldingen per maand in ${LAND[l]}">${a.map((x, i) => `<button data-a="jaarm" data-w="${l} ${i}" class="${i === nu ? 'nu' : ''}" aria-label="${MND[i]}: ${x} procent van de topmaand"><i style="height:${Math.max(2, x)}%"></i><span>${MND[i][0].toUpperCase()}</span></button>`).join('')}</div><p class="credit">Aandeel in alle vogelmeldingen per maand, topmaand is 100. GBIF, 2015 tot en met 2025.</p></section>`;
}
function soort(id, k = 'm') {
  const v = BIJ[id],
    w = BIJ[v.v],
    zs = D.z.filter(z => z.sp === id).sort((a, b) => b.t - a.t),
    nu = D.nu && zs.find(z => z.u === D.nu.id);
  if (!heeft(v, k)) k = 'm';
  blad = { t: 'soort', id, k };
  stop();
  const mt = MAAT[id] || ['', ''],
    maat =
      {
        roodborst: 'ongeveer als een koolmees',
        merel: 'iets groter dan een spreeuw',
        spreeuw: 'iets kleiner dan een merel',
        staartmees: 'een klein bolletje met een lange staart',
        grotebontespecht: 'ongeveer als een merel',
        zanglijster: 'iets kleiner dan een merel',
        boomkruiper: 'iets kleiner dan een koolmees',
        ekster: 'groter dan een gaai, vooral door de staart',
        houtduif: 'groter en zwaarder dan een Turkse tortel',
        turksetortel: 'kleiner en slanker dan een houtduif',
        kauw: 'duidelijk kleiner dan een zwarte kraai',
        zwartekraai: 'duidelijk groter dan een kauw',
        wildeeend: 'groter dan een meerkoet',
        meerkoet: 'kleiner dan een wilde eend',
        waterhoen: 'iets kleiner dan een meerkoet',
        fuut: 'iets kleiner dan een wilde eend, met een veel langere hals',
        blauwereiger: 'bijna een meter lang',
        wittekwikstaart: 'zo klein als een mus, met een lange staart',
        boerenzwaluw: 'zo klein als een mus, met een lange staart'
      }[id] || groot(v.cm), // niet met zichzelf vergelijken
    Wi = WIKI[id] || {},
    br = BRON[id];
  vel(
    `${gloed(v)}${plaatHtml(id, k)}
 <div class="binnen">
 <h2 class="soortnaam">${breek(v.nl)}</h2><p class="lat">${v.sci}</p>
 <div class="acties"><button class="kn" data-a="vink" data-w="${id}">${nu ? `Nog een gezien (${nu.n || 1})` : 'Nu gezien'}</button>${zs.length ? '' : `<button class="kn licht" data-a="ooit" data-w="${id}">Al eerder gezien</button>`}</div>
 <dl class="kern">${[['Lengte', `${v.cm} cm`], ...(mt[0] ? [['Spanwijdte', `${mt[0].replace('-', '–')} cm`]] : []), ...(mt[1] ? [['Gewicht', mt[1].replace('-', '–')]] : [])].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
 ${blok('oog', 'Hier herken je hem aan', `${kenmerken(v)}<p class="noot">${maat[0].toUpperCase() + maat.slice(1)}.</p>`)}
 <section class="blok los"><header><i class="bic">${IC.lamp}</i><h3>Wist je dat?</h3></header><ol class="feitrol" tabindex="0" aria-label="Weetjes, veeg opzij">${v.ft.map((f, i) => `<li><small>${i + 1} van ${v.ft.length}</small><p>${f}</p></li>`).join('')}</ol></section>
 ${koppenHtml(id)}
 ${blok('speel', 'Geluid', `${hoorHtml(v)}<p>${v.s}</p>`)}
 ${blok('wissel', 'Lijkt op', `<button class="verwar" data-a="soort" data-w="${w.id}" aria-label="Bekijk de ${laag(w)}"><figure>${beeld(v, 'm', 1)}<figcaption>${breek(v.nl)}</figcaption></figure><i class="vs" aria-hidden="true">of</i><figure>${beeld(w, 'm', 1)}<figcaption>${breek(w.nl)}</figcaption></figure></button><p>${v.vt}</p><button class="kn licht breed" data-a="duelmet" data-w="${id}">Oefen het verschil</button>`)}
 <div id="jaar">${jaarHtml(v, D.land)}</div>
 ${blok(
   'pin',
   'Waar',
   `${ROUTES.filter(rt => reist() && geladen(rt.id) && rt.stops.some(x => v.w.includes(x.r)))
     .map(
       rt =>
         `<ol class="routelijn" aria-label="Te zien in">${rt.stops.map(x => `<li class="${v.w.includes(x.r) ? 'aan' : ''}"><i>${vlag(x.r)}</i>${WAAR[x.r]}${v.w.includes(x.r) ? '' : '<span class="lees"> niet</span>'}</li>`).join('')}</ol>`
     )
     .join(
       ''
     )}<div class="labels">${v.h.map(h => `<span>${HAB[h]}</span>`).join('')}</div><p class="status s-${v.rl}">${IC.schild}<span>Wereldwijd</span><b>${RL[v.rl]}</b></p>`
 )}
 ${zs.length ? blok('lijst', 'Jouw waarnemingen', `<ul class="eigenz">${zs.map(z => `<li><button data-a="waarn" data-w="${z.id}"><span>${z.t ? datum(z.t) : 'Al eerder gezien'}${z.pl ? ', ' + esc(z.pl) : ''}</span>${IC.pijl}</button></li>`).join('')}</ul>`) : ''}
 <details class="blok bronblok"><summary>Bronnen${IC.plus}</summary><ul class="bronnen">${['en', 'nl']
   .filter(l => Wi[l])
   .map(
     l =>
       `<li><a href="https://${l}.wikipedia.org/wiki/${encodeURIComponent(Wi[l].replace(/ /g, '_'))}" target="_blank" rel="noopener">Wikipedia, ${l === 'en' ? 'Engels' : 'Nederlands'}: ${esc(Wi[l])}</a></li>`
   )
   .join(
     ''
   )}<li>Tekening: eigen werk voor Trek</li>${br ? `<li><a href="${esc(br[1])}" target="_blank" rel="noopener">${esc(br[0])}</a></li>` : ''}</ul></details></div>`,
    v.nl,
    'groots'
  );
  plaatVeeg();
}
