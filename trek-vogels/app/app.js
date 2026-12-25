// Bediening: elke knop heeft data-a (wat) en data-w (waarmee). Hier start de app.
'use strict';
/* ---------- bediening ---------- */
const DOE = {
  ...PLAATDOEN,
  tab(w) {
    if (w !== 'welke' && tab === 'welke') {
      ant = {};
      vraagNu = null;
    }
    if (w === 'welke' && D.nu && reist() && !('w' in ant)) ant.w = D.nu.land;
    tab = w;
    blad = null;
    zoek = '';
    padOpen = null;
    if (location.hash !== '#' + w) history.replaceState(null, '', '#' + w);
    toon(true);
    naarNu();
  },
  sluit: dicht,
  streakblad: streakBlad,
  instellingen,
  knoop,
  reizen,
  reiskeus: reisKeus,
  reisstart(w) {
    reisStart(w, $('[data-a=reisstart]'));
  },
  gidsje,
  controleer,
  leg,
  speelknoop: speelKnoop,
  klaarverder: klaarVerder,
  paar,
  erbij,
  uitje(w) {
    uitje(w);
  },
  piep() {
    D.piep = !D.piep;
    bewaar();
    $('.schakel').setAttribute('aria-checked', D.piep);
    if (D.piep) PIEP.goed(1);
  },
  thema(w) {
    if (D.thema === w) return;
    D.thema = w;
    bewaar();
    const zet = () => {
      themaZet(w);
      $$('.themas button').forEach(b => b.setAttribute('aria-pressed', b.dataset.w === w));
    };
    if (!document.startViewTransition || rustig()) return zet();
    // lukt de overgang niet, dan is de stand toch gewoon gewisseld
    const o = document.startViewTransition(zet);
    for (const b of [o.ready, o.finished]) b.catch(() => {});
  },
  welkom(w) {
    welkom(+w);
  },
  ob(w) {
    D.ob = 1;
    bewaar();
    speelKnoop(w);
  },
  obtoets(w) {
    D.ob = 1;
    bewaar();
    speelToets(w);
  },
  toetsje: speelToets,
  obspot() {
    D.ob = 1;
    bewaar();
    dicht();
    DOE.tab('spotten');
  },
  opstap: opstapBlad,
  opstapnu: opstap,
  land(w) {
    D.land = w;
    bewaar();
    $$('[data-a=land]').forEach(b => b.setAttribute('aria-pressed', b.dataset.w === w));
  },
  uitklaar() {
    const u = klaarUit();
    if (D.uit.some(x => x.id === u.id)) {
      PIEP.klaar();
      toon(true);
      uitje(u.id, 1);
    } else {
      toon(true);
      toast('Niets genoteerd. Volgende keer beter.');
    }
  },
  reset,
  resetvraag(w) {
    $('#reset').innerHTML = resetHtml(w);
    $('#reset button').focus({ preventScroll: true });
    if (w) $('#reset').scrollIntoView({ block: 'center' });
  },
  lijstf(w) {
    lijstF = w;
    toon();
  },
  aantal(w) {
    const z = D.z.find(x => x.id === blad.id);
    z.n = Math.max(1, (z.n || 1) + +w);
    bewaar();
    $('#aantal').textContent = z.n;
  },
  rij(w) {
    const r = Q.st[Q.i].rij,
      i = r.indexOf(w);
    i < 0 ? r.push(w) : r.splice(i);
    quiz();
  },
  doorgaan() {
    quiz();
  },
  ververs() {
    location.reload();
  },
  jaarl(w) {
    $('#jaar').innerHTML = jaarHtml(BIJ[blad.id], w);
    $(`[data-a=jaarl][data-w=${w}]`)?.focus({ preventScroll: true });
  },
  jaarm(w) {
    const l = w.split(' ')[0],
      i = +w.split(' ')[1];
    $$('.jaar button').forEach(b => b.classList.toggle('op', b.dataset.w === w));
    $('#jtop').innerHTML = `<b>${MND[i][0].toUpperCase() + MND[i].slice(1)}</b> in ${LAND[l]}: ${JAAR[blad.id][l][i]}% van de topmaand.`;
  },
  duelmet(w) {
    start({
      soort: 'oefen',
      titel: 'Oefen het verschil',
      ids: [w],
      st: [{ t: 'verschil', sp: w }, ...Array.from({ length: 6 }, () => vraagDuel(BIJ[w]))]
    });
  },
  herhaal() {
    const l = schud(teHerhalen()).slice(0, 12);
    if (l.length) start({ soort: 'herhaal', titel: 'Opfrissen', ids: [], st: l.map(v => (PLATEN[v.id] ? kies1(plaatLes(v.id)) : mengVraag(v))) });
  },
  kies(w) {
    if (Q.fase === 'kies') {
      Q.gek = w;
      quiz();
    }
  },
  hoor(w) {
    geluid(w, $(`[data-a=hoor][data-w=${w}]`));
  },
  verder() {
    stop();
    Q.i++;
    Q.gek = null;
    Q.pk = null;
    Q.af = null;
    Q.misp = 0;
    Q.leg = [];
    Q.fase = 'kies';
    quiz();
    $('.qin')?.scrollTo(0, 0);
  },
  stopquiz() {
    if (!Q || Q.i < 2) return dicht();
    clearTimeout(flitsT);
    $('.qvoet').className = 'qvoet';
    $('.qvoet').innerHTML =
      '<div><b>Toch stoppen?</b><p>Deze les begint dan de volgende keer opnieuw.</p></div><button class="kn" data-a="doorgaan">Ga door</button><button class="kn licht" data-a="sluit">Stoppen</button>';
  },
  vink(w) {
    vliegNaar(w);
    zet({ sp: w });
    if (tab === 'welke') {
      ant = {};
      vraagNu = null;
      tab = D.nu ? 'spotten' : 'lijst';
      if (!blad) toon(true);
    } else if (blad?.t === 'soort') soort(w, blad.k);
  },
  vinkeigen(w) {
    zet({ eigen: echteNaam(w) });
  },
  ooit(w) {
    noteer({ sp: w, t: 0 });
    DOE.naOoit(BIJ[w].nl);
    if (blad?.t === 'soort') soort(w, blad.k);
  },
  // een vinkje bij 'Vogel toevoegen' weer weghalen
  ooitweg(w) {
    const z = D.z.find(x => x.id === w);
    if (!z) return;
    D.z.splice(D.z.indexOf(z), 1);
    bewaar();
    DOE.naOoit(naamVan(z), `${esc(naamVan(z))} is weer van je lijst.`);
  },
  kiesland: kiesLand,
  landkies: landKies,
  kiessoort: kiesSoort,
  soortkies: soortKies,
  soortweg() {
    const q = zoek;
    soortF = -1;
    erbij();
    $('#zoek').value = zoek = q;
    erbijLijst();
  },
  nuland(w) {
    for (const z of inUitje(D.nu)) z.lc = w;
    bewaar();
    $('#toast').innerHTML = '';
    toast(`Je hele uitstapje staat nu op ${esc(landNaam(w))}.`);
  },
  ooiteigen(w) {
    const n = echteNaam(w);
    noteer({ eigen: n, t: 0 });
    DOE.naOoit(n);
  },
  naOoit(n, tekst) {
    toast(tekst || `${esc(n)} staat op je levenslijst.`);
    if (blad?.t === 'erbij') {
      const y = $('.vel').scrollTop;
      erbijLijst();
      $('.vel').scrollTop = y;
    } else if (!blad) toon();
  },
  soort(w) {
    soort(w);
  },
  waarn(w) {
    waarn(w);
  },
  kleed(w) {
    blad.k = w;
    const v = BIJ[blad.sp],
      z = D.z.find(x => x.id === blad.id);
    z.kl = KLN[w];
    bewaar();
    $('#kl').innerHTML = kleedKeus(v, w);
    if (!z.ft && heeft(v, w)) $('#fotovak').innerHTML = `<div class="toonstuk">${beeld(v, w)}</div>`;
    $(`#kl [data-w=${w}]`).focus({ preventScroll: true });
  },
  gps(w) {
    gps(w);
  },
  gpsweg(w) {
    const z = D.z.find(x => x.id === w);
    delete z.lat;
    delete z.lon;
    D.gps = false;
    bewaar();
    $('#gpsvak').innerHTML = gpsHtml(z);
  },
  wisz(w) {
    const i = D.z.findIndex(z => z.id === w),
      z = D.z[i];
    D.z.splice(i, 1);
    DOE.laatst = z;
    bewaar();
    dicht();
    toast(`${esc(naamVan(z))} verwijderd.`, ['Zet terug', 'terugz', '1']);
  },
  terugz() {
    if (DOE.laatst) {
      D.z.push(DOE.laatst);
      DOE.laatst = null;
      bewaar();
      $('#toast').innerHTML = '';
      toon();
    }
  },
  export: exporteer,
  antw(w) {
    const q = VR.find(x => x.k === (vraagNu || VR.find(y => !klaarMet(y.k)).k));
    if (q.max) {
      const a = ant[q.k] || [];
      vraagNu = q.k;
      ant[q.k] = a.includes(w) ? a.filter(x => x !== w) : [...a, w].slice(-q.max);
      if (!ant[q.k].length) delete ant[q.k];
      toon();
    } else {
      ant[q.k] = q.k === 'maat' ? +w : w;
      vraagNu = null;
      toon(true);
    }
  },
  volgende() {
    vraagNu = null;
    toon(true);
  },
  weetniet() {
    ant[vraagNu || VR.find(y => !klaarMet(y.k)).k] = null;
    vraagNu = null;
    toon(true);
  },
  herzie(w) {
    vraagNu = w;
    toon(true);
  },
  opnieuw() {
    ant = D.nu ? { w: D.nu.land } : {};
    vraagNu = null;
    toon(true);
  }
};
const GELUIDJE = {
  tab: 'tab',
  kies: 'kies',
  leg: 'kies',
  rij: 'kies',
  paar: '',
  controleer: '',
  hoor: '',
  vink: '',
  vinkeigen: '',
  piep: '',
  ooit: '',
  ooiteigen: '',
  opstapnu: 'vlucht',
  uitklaar: '',
  klaarverder: '',
  verder: ''
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (b && !b.disabled) {
    if (b.dataset.a !== 'terugz') $('#toast').innerHTML = '';
    const a = b.dataset.a,
      g = GELUIDJE[a] ?? 'tik';
    if (g) PIEP[g]();
    DOE[a](b.dataset.w, b, e);
  } else if (padOpen && tab === 'leren' && !e.target.closest('.wolk') && !$('#laag').firstChild) {
    padOpen = null;
    leren();
  }
});
document.addEventListener(
  'error',
  e => {
    if (e.target.tagName === 'IMG') {
      e.target.classList.add('stuk');
    }
  },
  true
);
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'zoek') {
    zoek = t.value;
    // de treffers beginnen weer bovenaan, vlak onder de zoekbalk
    const kop = blad && $('.vel .v-kop');
    if (kop) $('.vel').scrollTop = Math.min($('.vel').scrollTop, Math.max(0, kop.offsetHeight - 62));
    blad?.t === 'erbij' ? erbijLijst() : blad?.t === 'kiesland' ? landLijst() : treffers();
  } else if (t.dataset.uitpl) {
    const u = D.uit.find(x => x.id === t.dataset.uitpl);
    if (u) {
      u.pl = t.value;
      bewaar();
    }
  } else if (t.dataset.veld && blad?.t === 'waarn') {
    const z = D.z.find(x => x.id === blad.id);
    if (!z) return;
    if (t.dataset.veld === 't') {
      const n = new Date(t.value).getTime();
      if (n) z.t = n;
    } else z[t.dataset.veld] = t.value;
    bewaar();
  }
});
document.addEventListener('change', e => {
  const f = e.target.files?.[0];
  if (!f) return;
  if (e.target.id === 'w-foto') fotoErin(blad.id, f);
  if (e.target.id === 'imp') importeer(f);
});
document.addEventListener('pointerdown', () => document.body.classList.remove('kb'), true);
document.addEventListener('keydown', e => {
  if (e.key === 'Tab') document.body.classList.add('kb');
  if (e.key === 'Enter' && e.target.id === 'zoek') e.target.blur();
  if (e.key === 'Escape' && $('#laag').innerHTML) dicht();
  if (e.key === 'Tab' && $('#laag').firstChild) {
    const f = $$('#laag button:not([disabled]),#laag a,#laag input,#laag textarea').filter(x => x.offsetParent);
    if (!f.length) return;
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey ? i <= 0 : i === f.length - 1 || i < 0) {
      e.preventDefault();
      f[e.shiftKey ? f.length - 1 : 0].focus();
    }
  }
});
const uitHash = () => {
  let h = location.hash.slice(1);
  h = { gids: 'lijst', jij: 'leren', spelen: 'leren' }[h] || h;
  if ((TABS[h] || h === 'welke') && h !== tab) {
    tab = h;
    toon(true);
  }
};
addEventListener('hashchange', uitHash);
if (D.z.length || Object.keys(D.l).length) D.ob = 1;
function begin() {
  if (geladen(D.route)) ROUTE = D.route;
  if (!NU[D.land]) D.land = 'n';
  if (D.routes.some(r => !geladen(r)) || !geladen(D.route)) {
    D.routes = D.routes.filter(geladen);
    D.route = ROUTE;
    bewaar();
  }
  landschap();
  requestAnimationFrame(vlieg);
  if (D.nu) tab = 'spotten';
  toon();
  verschijn($('#app'));
  uitHash();
  naarNu();
  if (!D.ob) welkom();
  // de wereldlijst is groot en mag het openen niet ophouden
  setTimeout(
    () =>
      laadWereld().then(
        () => !blad && !Q && !zoek && (tab === 'lijst' || D.nu) && toon(),
        () => {}
      ),
    900
  );
}
// gebieden die je eerder hebt gekozen komen er eerst bij; lukt dat niet, dan start de app gewoon zonder
if (D.routes.length) Promise.allSettled(D.routes.map(laadRoute)).then(begin);
else begin();
setInterval(() => {
  const e = $('#duur');
  if (e && D.nu) e.textContent = duur(Date.now() - D.nu.t) + ' onderweg';
}, 3e4);
// melding als er een nieuwe versie op de site staat, ook als de app open bleef
let keek = Date.now();
async function versie() {
  if (!navigator.onLine) return;
  try {
    const t = await (await fetch(TREK.sw, { cache: 'no-store' })).text(),
      v = t.match(/const V="([\d.]+)"/)?.[1];
    if (v && v !== TREK.v) toast('Er is een nieuwe versie van Trek.', ['Ververs', 'ververs', '1']);
  } catch (e) {}
}
setTimeout(versie, 6000);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if (!Q && !blad && !zoek) toon();
  if (Date.now() - keek > 6e5) {
    keek = Date.now();
    versie();
  }
});
setTimeout(haalAlles, 2500);
if (opslagStuk) toast('Je browser bewaart niets. Zet privémodus uit om je vogels te bewaren.');
if ('serviceWorker' in navigator) navigator.serviceWorker.register(TREK.sw, { scope: TREK.scope }).catch(() => {});
