// Leren: streak, geluidjes, leerpad, vragen, lessen en resultaat. Ook de eerste keer en instellingen.
'use strict';
/* ---------- streak ---------- */
const dagNr = s => {
  const [j, m, d] = s.split('-');
  return Math.round(Date.UTC(j, m - 1, d) / DAG);
};
// De streak loopt door zolang je elke dag iets doet. Rustdagen vangen een gemiste dag op: je krijgt er een per zeven dagen, met een maximum van twee.
function streakBij() {
  const k = dagStr(),
    s = D.str;
  if (s.last === k) return;
  const gat = s.last ? dagNr(k) - dagNr(s.last) : 99;
  if (gat < 1) return;
  if (gat - 1 <= s.vrij && s.n) {
    for (let i = 1; i < gat; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      D.rust[dagStr(d)] = 1;
    }
    s.vrij -= gat - 1;
    s.n++;
  } else s.n = 1;
  s.last = k;
  s.best = Math.max(s.best, s.n);
  if (s.n % 7 === 0) s.vrij = Math.min(2, s.vrij + 1);
  D.nieuweDag = k;
}
function streak() {
  const s = D.str;
  if (!s.last) return { n: 0, nu: false };
  const gat = dagNr(dagStr()) - dagNr(s.last);
  return { n: gat <= 0 ? s.n : gat - 1 <= s.vrij ? s.n : 0, nu: gat <= 0 };
}
function streakStart() {
  if (D.str.last || !Object.keys(D.dag).length) return;
  const l = Object.keys(D.dag)
    .filter(k => /^\d{4}-\d\d-\d\d$/.test(k) && D.dag[k])
    .sort();
  let n = 0,
    b = 0,
    v = null;
  for (const k of l) {
    n = v && dagNr(k) - dagNr(v) === 1 ? n + 1 : 1;
    b = Math.max(b, n);
    v = k;
  }
  if (v) D.str = { n, last: v, best: b, vrij: 1 };
}
streakStart();

/* ---------- geluidjes en trillen ---------- */
// Alles wordt ter plekke gemaakt: houten klankstaafjes, wind, vleugelslagen en vogelroepjes.
let UIT, WIND;
function klank(doe) {
  if (!D.piep) return;
  try {
    AC ||= new (window.AudioContext || window.webkitAudioContext)();
    AC.resume();
    if (!UIT || UIT.context !== AC) {
      UIT = AC.createGain();
      UIT.gain.value = 0.8;
      const c = AC.createDynamicsCompressor();
      UIT.connect(c).connect(AC.destination);
    }
    doe(AC.currentTime + 0.01);
  } catch (e) {}
}
function noot(t, f, d, vol = 0.12, vorm = 'sine', naar) {
  const o = AC.createOscillator(),
    g = AC.createGain();
  o.type = vorm;
  o.frequency.setValueAtTime(f, t);
  if (naar) o.frequency.exponentialRampToValueAtTime(naar, t + d * 0.8);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0008, t + d);
  o.connect(g).connect(UIT);
  o.start(t);
  o.stop(t + d + 0.02);
}
const hout = (t, f, vol = 0.13) => {
  noot(t, f, 0.42, vol);
  noot(t, f * 3.93, 0.1, vol * 0.35);
  noot(t, f * 2, 0.2, vol * 0.2);
};
function wind(t, d, van, naar, vol = 0.1, slag = 0) {
  if (!WIND || WIND.sampleRate !== AC.sampleRate) {
    WIND = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
    const x = WIND.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  }
  const b = AC.createBufferSource(),
    f = AC.createBiquadFilter(),
    g = AC.createGain();
  b.buffer = WIND;
  b.loop = true;
  f.type = 'bandpass';
  f.Q.value = 0.9;
  f.frequency.setValueAtTime(van, t);
  f.frequency.exponentialRampToValueAtTime(naar, t + d);
  g.gain.setValueAtTime(0.0001, t);
  if (slag)
    for (let i = 0; i < slag; i++) {
      const a = t + (i * d) / slag;
      g.gain.linearRampToValueAtTime(vol * (1 - (i / slag) * 0.7), a + (d / slag) * 0.35);
      g.gain.linearRampToValueAtTime(0.001, a + (d / slag) * 0.95);
    }
  else {
    g.gain.linearRampToValueAtTime(vol, t + d * 0.4);
    g.gain.linearRampToValueAtTime(0.0001, t + d);
  }
  b.connect(f).connect(g).connect(UIT);
  b.start(t);
  b.stop(t + d + 0.02);
}
const roep = (t, h = 1, n = 2, vol = 0.05) => {
  for (let i = 0; i < n; i++) {
    noot(t + i * 0.13, 2300 * h, 0.07, vol, 'sine', 3300 * h);
    noot(t + i * 0.13 + 0.055, 3200 * h, 0.07, vol * 0.8, 'sine', 2600 * h);
  }
};
const LADDER = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
const PIEP = {
  tik: () => klank(t => noot(t, 760, 0.05, 0.05, 'sine', 520)),
  kies: () => klank(t => hout(t, 587, 0.06)),
  tab: () =>
    klank(t => {
      noot(t, 440, 0.07, 0.05, 'sine', 660);
    }),
  goed: (r = 1) =>
    klank(t => {
      const i = Math.min(Math.max(r, 1), 7) - 1;
      hout(t, LADDER[i]);
      hout(t + 0.09, LADDER[i + 2]);
      if (r >= 3) roep(t + 0.24, 1 + Math.min(r, 8) * 0.03, r >= 5 ? 3 : 2);
    }),
  mis: () =>
    klank(t => {
      noot(t, 233, 0.22, 0.11, 'sine', 196);
      noot(t + 0.13, 185, 0.32, 0.1, 'sine', 155);
    }),
  kaart: () =>
    klank(t => {
      wind(t, 0.5, 500, 2600, 0.07);
      noot(t + 0.62, 1175, 0.3, 0.05);
      noot(t + 0.7, 1568, 0.4, 0.045);
    }),
  vlucht: () => klank(t => wind(t, 0.6, 700, 1500, 0.13, 5)),
  nieuw: () =>
    klank(t => {
      wind(t, 0.55, 700, 1500, 0.11, 5);
      [523, 659, 784].forEach((f, i) => hout(t + 0.3 + i * 0.08, f, 0.1));
      roep(t + 0.62, 1.1, 3);
    }),
  klaar: () =>
    klank(t => {
      [523, 659, 784, 1047].forEach((f, i) => hout(t + i * 0.1, f, 0.13));
      [523, 784, 1047].forEach(f => noot(t + 0.46, f, 1, 0.05));
      roep(t + 0.62, 1, 2);
      roep(t + 1.02, 1.25, 3, 0.035);
    }),
  ster: i =>
    klank(t => {
      const a = t + 0.35 + i * 0.22;
      hout(a, [784, 988, 1319][i], 0.12);
      noot(a, 2637, 0.35, 0.02);
    }),
  streak: () =>
    klank(t => {
      [392, 523, 659, 784, 1047].forEach((f, i) => hout(t + 0.15 + i * 0.09, f, 0.12));
      wind(t, 0.7, 300, 1800, 0.06);
    })
};

/* ---------- vragen maken ---------- */
const stam = v =>
  v.nl
    .toLowerCase()
    .split(' ')
    .map(w => w.slice(0, 5))
    .concat(v.id.slice(0, 5));
const verklapt = (t, v) =>
  stam(v).some(s => s.length > 3 && !['afrik', 'europ', 'grote', 'bonte', 'roze', 'zwart'].includes(s) && t.toLowerCase().includes(s));
function afleiders(v, n = 3) {
  const l = [BIJ[v.v]],
    rest = schud(rond(v).filter(x => x !== v && x !== BIJ[v.v]));
  rest.sort((a, b) => lijkt(b, v) - lijkt(a, v));
  return schud(
    l.concat(
      rest
        .slice(0, n + 2)
        .sort(() => Math.random() - 0.5)
        .slice(0, n - 1)
    )
  );
}
const lijkt = (a, b) => (a.p.t === b.p.t ? 2 : 0) + (a.r === b.r ? 1 : 0) + (a.b === b.b ? 1 : 0) + (Math.abs(a.cm - b.cm) < 12 ? 1 : 0);
function maakVraag(v, soort) {
  const s = ['plaat', 'naam', 'flits', 'latijn', 'dichtbij', 'duel'];
  if (v.snd) s.push('geluid', 'geluid', 'geluid');
  else if (!verklapt(v.s, v)) s.push('geluid');
  if (v.ft.some(f => !verklapt(f, v))) s.push('feit');
  if (v.pf && heeft(v, 'v')) s.push('vrouw', 'vrouw');
  if (heeft(v, 'j')) s.push('jong', 'jong');
  const t = soort || s[(Math.random() * s.length) | 0];
  if (t === 'duel') {
    const q = vraagDuel(v),
      w = BIJ[v.v];
    q.sp = v.id;
    if (!(heeft(v, q.k) && heeft(w, q.k))) q.k = 'm';
    return q;
  }
  const o = schud([v, ...afleiders(v)]).map(x => x.id),
    d = kies1(PLATEN[v.id].d.map((x, i) => i).filter(i => !NIETVOGEL.includes(PLATEN[v.id].d[i].n))); // het stukje bij dichtbij
  return { t, sp: v.id, o, d, f: t === 'feit' ? v.ft.find(f => !verklapt(f, v)) : '' };
}

/* ---------- leerpad ---------- */
const SRT = {
  l: ['Les 1', 'Drie nieuwe vogels.', 'ster'],
  k: ['Les 2', 'Twee nieuwe erbij, en de eerste drie herhalen.', 'ster'],
  u: ['Verhaal', '', 'boek'],
  d: ['Kleden', 'Man, vrouw of jong? En wie lijkt op wie?', 'loep'],
  m: ['Proef', 'Alles van dit hoofdstuk door elkaar.', 'vlag'],
  t: ['Eindtoets', 'Twintig vragen over alle vogels door elkaar.', 'beker']
};
const uKey = k => k.r + k.n,
  stopVan = k => STOPS.find(s => s.r === k.r);
const knoopNaam = k =>
  k.s === 'u' ? UITLEG[uKey(k)].n : k.s === 't' ? `Eindtoets ${stopVan(k).naam}` : `${GROEP[k.r + k.n]}: ${SRT[k.s][0].toLowerCase()}`;
const knoopKlaar = k => !!D.pad[k.id] || ('lk'.includes(k.s) && k.ids.every(geleerd));
const volgende = () => PAD.find(k => k.rt === ROUTE && !knoopKlaar(k));
function speelKnoop(id) {
  const k = PAD.find(x => x.id === id),
    b = { soort: 'les', knoop: id, titel: knoopNaam(k), ids: k.ids || [] };
  padOpen = null;
  if (k.s === 'u') {
    const p = UITLEG[uKey(k)].d.map(([sp, kl, wat, kop, t, q, o, u]) => [
      { t: 'dia', sp, kl, d: PLATEN[sp].d.findIndex(d => d.n === wat), kop, x: t },
      { t: 'stel', sp, q, o: schud([sp, ...o]), u, f: '' }
    ]);
    start({ ...b, ids: [], soort: 'uitleg', st: [p[0][0], p[1][0], p[0][1], p[1][1], p[2][0], p[3][0], p[3][1], p[2][1]] });
  } else if (k.s === 't') {
    const l = hier();
    start({ ...b, soort: 'toets', ids: l.map(v => v.id), st: schud(l).slice(0, 20).map(toetsVraag) });
  } else start({ ...b, st: { l: planEen, k: planTwee, d: planKleden, m: planProef }[k.s](k.ids) });
}

// Ken je de vogels van een hoofdstuk al? Tien vragen, elke vogel twee keer op een andere manier. Alleen dit hoofdstuk telt dan als klaar.
const hoofdstukVan = w => LESSEN.find(l => l.r + l.n === w);
const knopen = w => PAD.filter(k => k.r + k.n === w);
function speelToets(w) {
  const { ids } = hoofdstukVan(w),
    twee = ['kleed', 'kop', 'kop', 'tik', 'tik'];
  padOpen = null;
  start({
    soort: 'toets',
    hs: w,
    knoop: knopen(w).at(-1).id,
    titel: `Toets ${GROEP[w]}`,
    ids,
    st: [...schud(ids).map(i => toetsVraag(BIJ[i])), ...schud(ids).map((i, n) => uitPlaat(i, twee[n]))]
  });
}

/* vragen voor in de lessen */
const vraagParen = ids => ({ t: 'paren', sp: ids[0], l: schud(ids), r: schud(ids), f: '' });
function vraagVolgorde(ids) {
  for (let i = 0; i < 60; i++) {
    const l = schud([...ids, ...schud(rond(BIJ[ids[0]]).map(v => v.id)).slice(0, 6)].filter((x, i, a) => a.indexOf(x) === i)),
      p = [];
    for (const x of l) {
      if (p.every(y => Math.max(BIJ[x].cm, BIJ[y].cm) / Math.min(BIJ[x].cm, BIJ[y].cm) >= 1.25)) p.push(x);
      if (p.length === 3) break;
    }
    if (p.length === 3) return { t: 'volgorde', sp: p[0], o: p, rij: [], f: '' };
  }
  return maakVraag(BIJ[ids[0]], 'plaat');
}
const fout = v =>
  schud(rond(v).filter(x => x !== v))
    .sort((a, b) => (lijkt(b, v) > 1) - (lijkt(a, v) > 1))
    .flatMap(x => KORT[x.id].e.slice(0, 1).map(t => [t, x.id]));
const vraagKlopt = v => {
  const waar = Math.random() < 0.5,
    [f, van] = waar ? [kies1(KORT[v.id].k), v.id] : kies1(fout(v).slice(0, 8));
  return { t: 'klopt', sp: v.id, f, van, waar };
};
const vraagDrie = v => ({
  t: 'drie',
  sp: v.id,
  goed: KORT[v.id].k,
  o: schud([
    ...KORT[v.id].k,
    ...schud(fout(v).slice(0, 7))
      .slice(0, 3)
      .map(x => x[0])
  ]),
  f: ''
});
const vraagWie = v => ({ t: 'wie', sp: v.id, k: 'm', o: schud([v, ...afleiders(v)]).map(x => x.id), l: KORT[v.id].k, f: '' });
const vraagSpel = v => {
  const n = KORT[v.id].n;
  if (!n) return maakVraag(v, 'naam');
  const rest = [...new Set(rond(v).flatMap(x => (x === v ? [] : KORT[x.id].n || [])))].filter(x => !n.includes(x) && !x.includes(' '));
  return { t: 'spel', sp: v.id, o: schud([...n, ...schud(rest).slice(0, n.length > 4 ? 1 : 2)]), f: '' };
};
const vraagNieuw = (v, t = 'plaat') => ({
  t,
  sp: v.id,
  o: schud([v, ...schud(rond(v).filter(x => x !== v && x.id !== v.v && lijkt(x, v) < 2)).slice(0, 3)]).map(x => x.id),
  f: ''
});
const EXTRA = { klopt: vraagKlopt, drie: vraagDrie, wie: vraagWie, spel: vraagSpel };
const toetsVraag = v => {
  const t = kies1(['', '', '', 'wie', 'spel', 'drie']);
  return t ? EXTRA[t](v) : maakVraag(v);
};
// opfrissen: ook op de tekening zelf
const mengVraag = v => (Math.random() < 0.35 ? uitPlaat(v.id, kies1(['tik', 'kleed', 'kop'])) : toetsVraag(v));
const hoor = ids => {
  const v = kies1(ids.map(i => BIJ[i]).filter(v => v.snd));
  return v ? [maakVraag(v, 'geluid')] : [];
};
const oud = (ids, n) =>
  schud(teHerhalen().filter(v => !ids.includes(v.id)))
    .slice(0, n)
    .map(mengVraag);
const vier = ids =>
  [
    ...ids,
    ...schud(hier().filter(v => geleerd(v.id) && !ids.includes(v.id)))
      .slice(0, Math.max(0, 4 - ids.length))
      .map(v => v.id)
  ].slice(0, 4);
const K = i => ({ t: 'kennis', sp: i }),
  F = (i, n) => ({ t: 'wist', sp: i, n }),
  P = (i, t, kl) => uitPlaat(i, t, kl),
  W = (i, t) => (EXTRA[t] ? EXTRA[t](BIJ[i]) : maakVraag(BIJ[i], t));
// Les 1 en 2: eerst zelf kijken op de tekening, dan meteen aanwijzen wat je zag, dan pas herkennen.
function planEen(ids) {
  const [a, b, c] = ids;
  return [
    K(a),
    P(a, 'tik', 'm'),
    vraagNieuw(BIJ[a]),
    F(a, 0),
    K(b),
    P(b, 'tik', 'm'),
    vraagNieuw(BIJ[b], 'naam'),
    W(a, 'drie'),
    K(c),
    P(c, 'tik', 'm'),
    vraagNieuw(BIJ[c]),
    W(b, 'klopt'),
    W(a, 'spel'),
    F(c, 0),
    ...hoor(ids),
    vraagParen(vier(ids)),
    W(b, 'wie'),
    W(c, 'duel'),
    ...oud(ids, 1)
  ];
}
function planTwee(ids) {
  const [a, b, c, d, e] = ids;
  return [
    K(d),
    P(d, 'tik', 'm'),
    vraagNieuw(BIJ[d], 'naam'),
    F(d, 0),
    K(e),
    P(e, 'tik', 'm'),
    vraagNieuw(BIJ[e]),
    W(e, 'drie'),
    W(d, 'duel'),
    W(b, 'spel'),
    ...hoor(ids),
    W(d, 'wie'),
    vraagParen(schud([a, b, c]).slice(0, 2).concat(d, e)),
    W(c, 'dichtbij'),
    F(e, 0),
    W(e, 'spel'),
    ...oud(ids, 2)
  ];
}
// Kleden: van elke vogel de man, de vrouw en de jonge vogel uit elkaar houden, en twee dubbelgangers naast elkaar.
function planKleden(ids) {
  const [a, b, c, d, e] = schud(ids),
    x = i => [{ t: 'verschil', sp: i }, W(i, 'duel')];
  return [
    P(a, 'kleed'),
    P(b, 'kop'),
    ...x(a),
    F(a, 1),
    P(c, 'kleed'),
    ...hoor(ids),
    P(d, 'kop'),
    ...x(b),
    P(e, 'kleed'),
    F(b, 1),
    P(a, 'kop'),
    vraagVolgorde(ids),
    P(b, 'kleed'),
    W(c, 'klopt'),
    P(e, 'kop'),
    ...oud(ids, 1)
  ];
}
function planProef(ids) {
  const x = schud(ids),
    f = i => (BIJ[i].ft.some(t => !verklapt(t, BIJ[i])) ? 'feit' : 'latijn');
  return [
    W(x[0], 'flits'),
    W(x[1], 'spel'),
    W(x[2], f(x[2])),
    W(x[3], 'wie'),
    ...hoor(x),
    W(x[4], 'dichtbij'),
    P(x[2], 'tik'),
    vraagParen(x.slice(0, 4)),
    W(x[0], 'drie'),
    W(x[4], 'duel'),
    P(x[1], 'kop'),
    W(x[1], 'latijn'),
    vraagVolgorde(ids),
    W(x[3], 'spel'),
    ...oud(ids, 2)
  ];
}

/* leren: het pad */
const balkje = () => {
  const s = streak();
  return `<header class="boven"><button data-a="streakblad" class="${s.nu ? 'brandt' : ''}" aria-label="Streak: ${mv(s.n, 'dag', 'dagen')}">${IC.vlam}<b>${s.n}</b></button><${reist() ? 'button data-a="reizen"' : 'span'} class="routekn">${reist() ? IC.bol : IC.boek}<span><b>${hier().filter(v => geleerd(v.id)).length}</b> van ${hier().length} geleerd</span>${reist() ? IC.neer + '</button>' : '</span>'}<button data-a="instellingen" aria-label="Instellingen">${IC.tandwiel}</button></header>`;
};
let padOpen = null;
const GOLF = [0, -1, -1.55, -1, 0, 1, 1.55, 1];
function wolk(n, ok, nu) {
  const st = D.pad[n.id] || 0,
    open = ok || nu;
  return `<div class="wolk ${open ? '' : 'slot'}"><b>${knoopNaam(n)}</b><p>${n.s === 'u' ? UITLEG[uKey(n)].t : open ? SRT[n.s][1] : 'Deze komt later. Eerst de lessen hiervoor.'}</p>${ok && st ? `<em aria-label="${st} van 3 sterren">${'★'.repeat(st)}<s>${'★'.repeat(3 - st)}</s></em>` : ''}<button class="kn" data-a="speelknoop" data-w="${n.id}">${ok ? 'Nog een keer' : open ? 'Start' : 'Toch alvast doen'}</button>${n.s === 'l' && !ok ? `<button class="kn kaal" data-a="toetsje" data-w="${n.r + n.n}">Ken ik al, doe de toets</button>` : ''}</div>`;
}
function leren() {
  const nu = volgende(),
    her = teHerhalen();
  uit(
    `${balkje()}<h1 class="lees">Leren</h1>${her.length > 2 ? `<div class="wrap"><button class="opfris" data-a="herhaal"><b>${her.length}</b><span>vogels opfrissen</span>${IC.pijl}</button></div>` : ''}${stopsVan(
      ROUTE
    )
      .map((s, i) => {
        const alle = PAD.filter(n => n.r === s.r),
          kl = alle.filter(knoopKlaar).length;
        let j = 0;
        return `<section class="route th-${s.r}" data-r="${s.r}"><div class="stopkop">${s.r === 'n' ? TAFEREEL.html('molen') : beeld(BIJ[s.gezicht], 'm', 1)}<div><small>${vlag(s.r)}${reist() ? `Stop ${i + 1}, ${s.land}` : 'Van tuin tot waterkant'}</small><h2>${s.naam}</h2><p>${kl} van ${alle.length} klaar</p><span class="voort" aria-hidden="true"><i style="width:${(kl / alle.length) * 100}%"></i></span></div></div>
  ${LESSEN.filter(l => l.r === s.r)
    .map(
      (l, g) =>
        `<div class="hoofdstuk"><header class="deel"><div><small>${reist() ? `${s.naam}, hoofdstuk` : 'Hoofdstuk'} ${g + 1}</small><h3>${GROEP[l.r + l.n]}</h3></div><button data-a="gidsje" data-w="${l.r + l.n}" aria-label="Spiekbriefje: de vijf vogels van dit hoofdstuk">${IC.boek}</button></header><ol class="slang">${alle
          .filter(n => n.g === g)
          .map((n, q) => {
            const x = GOLF[j++ % 8],
              y = GOLF[j % 8],
              ok = knoopKlaar(n),
              laatst = q === alle.filter(m => m.g === g).length - 1,
              is = n === nu,
              op = padOpen === n.id,
              foto = q === 2 ? l.ids[(g + 3) % 5] : '';
            return `<li style="--x:${x}">${laatst ? '' : `<svg class="spoor ${ok ? 'af' : ''}" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${100 + x * 46} 0C${100 + x * 46} 50 ${100 + y * 46} 50 ${100 + y * 46} 100"/></svg>`}${is && !op ? '<span class="hier" aria-hidden="true">Start</span>' : ''}<button data-a="knoop" data-w="${n.id}" aria-expanded="${op}" aria-label="${esc(knoopNaam(n))}${ok ? ', klaar' : is ? ', nu aan de beurt' : ', nog op slot'}" class="${ok ? 'klaar' : is ? 'nu' : 'straks'} s-${n.s}">${ok ? IC.v : IC[SRT[n.s][2]]}</button><small>${SRT[n.s][0]}</small>${foto ? `<span class="langs ${x < 0 ? '' : 'links'} ${geleerd(foto) ? '' : 'grijs'}">${beeld(BIJ[foto], 'm', 1)}</span>` : ''}${op ? wolk(n, ok, is) : ''}</li>`;
          })
          .join('')}</ol>${VOGELS.filter(v => v.extra === l.r + l.n)
          .map(plaatKaart)
          .join('')}</div>`
    )
    .join('')}</section>`;
      })
      .join('')}${verderReizen()}`
  );
  for (const c of $$('[data-bol]')) maakBol(c, { route: c.dataset.bol, rand: 3, klein: true });
  TAFEREEL.start(); // ook als alleen het pad opnieuw komt, zoals bij een les openen of sluiten
}
// de reisgids: een wereldbol met alle trekroutes
let BOL = null;
const andereRoutes = () => ROUTES.filter(r => r.id !== ROUTE);
const verderReizen = () =>
  andereRoutes()
    .map(
      r =>
        `<section class="route verder"><button class="reiskaart" data-a="reizen" data-w="${r.id}"><canvas data-bol="${r.id}" aria-hidden="true"></canvas><span><small>Andere trekroute</small><b>${breek(r.naam)}</b><span>${r.van}</span></span>${IC.pijl}</button></section>`
    )
    .join('');
function reisHtml(gekozen) {
  return ROUTES.map(r => {
    const l = VOGELS.filter(v => v.rt === r.id && !v.extra),
      n = l.filter(v => geleerd(v.id)).length,
      op = r.id === gekozen;
    return `<li class="${op ? 'op' : ''}"><button data-a="reiskeus" data-w="${r.id}" aria-pressed="${op}"><img src="${TREK.app}fotos/${r.gezicht}-m-s.webp?f=${beeldNr(r.gezicht)}" alt=""><span><b>${breek(r.naam)}</b><small>${r.van}</small><span class="vlagrij">${r.stops.map(s => vlag(s.r)).join('')}</span></span>${n ? `<em style="--p:${n / l.length}" aria-label="${n} van ${l.length} geleerd"><i>${n}</i></em>` : ''}</button></li>`;
  }).join('');
}
// uitleg en knop horen bij de gekozen route en staan vast onderin, hoeveel routes er ook bij komen
function reisVoet(id) {
  const r = ROUTES.find(x => x.id === id);
  return `<p>${r.uitleg}${geladen(id) ? '' : ` Ongeveer ${r.mb} MB, daarna werkt alles zonder internet.`}</p><button class="kn breed" data-a="reisstart" data-w="${id}">${id === ROUTE ? 'Ga verder' : geladen(id) ? 'Reis hierheen' : `Haal ${r.aantal} vogels op`}</button>`;
}
function reizen(w) {
  const id = w || ROUTE;
  blad = { t: 'reizen', id };
  vel(
    `<div class="bolvak"><canvas id="bol" role="img" aria-label="Wereldbol met de trekroutes"></canvas></div><div class="v-kop"><h2>Trekroutes</h2><p>Draai de wereld en kies je reis.</p></div><ul class="reizen" id="reisl">${reisHtml(id)}</ul><div class="plak" id="reisv">${reisVoet(id)}</div>`,
    'Trekroutes',
    'wereld'
  );
  naarReis();
  BOL = maakBol($('#bol'), { route: id, draai: true });
}
// de gekozen kaart in het midden van de rij
function naarReis(zacht) {
  const l = $('#reisl'),
    e = $('#reisl .op');
  l.scrollTo({ left: e.offsetLeft - (l.clientWidth - e.offsetWidth) / 2, behavior: zacht ? 'smooth' : 'auto' });
}
function reisKeus(id) {
  blad.id = id;
  for (const li of $$('#reisl li')) {
    const k = li.firstChild,
      op = k.dataset.w === id;
    li.classList.toggle('op', op);
    k.setAttribute('aria-pressed', op);
  }
  $('#reisv').innerHTML = reisVoet(id);
  BOL.kies(id);
  naarReis(true);
}
async function reisStart(id, knop) {
  if (!geladen(id)) {
    knop.disabled = true;
    knop.textContent = 'Even ophalen…';
    try {
      await laadRoute(id);
    } catch (e) {
      knop.disabled = false;
      knop.textContent = 'Probeer opnieuw';
      return toast('Ophalen lukt niet. Heb je internet?');
    }
    D.routes = [...new Set([...D.routes, id])];
    haalAlles();
  }
  ROUTE = D.route = id;
  bewaar();
  PIEP.vlucht();
  tab = 'leren';
  padOpen = null;
  dicht();
  toon(true);
  naarNu();
}
function naarNu(zacht) {
  if (tab !== 'leren') return;
  const e = $('.slang .wolk') || $('.slang .nu');
  if (!e) return;
  const y = e.getBoundingClientRect().top + scrollY - innerHeight * 0.5;
  scrollTo({ top: y < 220 ? 0 : y, behavior: zacht ? 'smooth' : 'auto' });
}
function knoop(id) {
  padOpen = padOpen === id ? null : id;
  leren();
  const w = $('.wolk');
  if (w) {
    const r = w.getBoundingClientRect(),
      o = r.bottom - innerHeight + 110;
    if (o > 0) scrollBy({ top: o, behavior: 'smooth' });
  }
  $(`[data-a=knoop][data-w=${id}]`)?.focus({ preventScroll: true });
}
const gloed = v => (heeft(v, 'm') ? `<div class="gloed" aria-hidden="true" style="background-image:url(${src(v, 'm', 1)})"></div>` : '');
function gidsje(w) {
  const l = LESSEN.find(x => x.r + x.n === w);
  blad = { t: 'gidsje' };
  vel(
    `<div class="v-kop"><h2>${GROEP[w]}</h2><p>Spiek gerust. Hier let je op.</p></div><ul class="spiek">${l.ids
      .map(i => {
        const v = BIJ[i];
        return `<li><button data-a="soort" data-w="${i}" aria-label="Alles over de ${laag(v)}">${beeld(v, 'm', 1)}</button><div><b>${v.nl}</b>${kenmerken(v)}${v.snd ? `<button class="hoor" data-a="hoor" data-w="${i}">${IC.speel} Beluister</button>` : ''}</div></li>`;
      })
      .join(
        ''
      )}</ul><div class="plak"><button class="kn breed" data-a="oefengroep" data-w="${w}">Oefen op de tekeningen</button>${knopen(w).every(knoopKlaar) ? '' : `<button class="kn kaal breed" data-a="toetsje" data-w="${w}">Ken ik al, doe de toets</button>`}</div>`,
    GROEP[w]
  );
}
function streakBlad() {
  const s = streak(),
    nu = new Date(),
    j = nu.getFullYear(),
    m = nu.getMonth(),
    n = new Date(j, m + 1, 0).getDate(),
    voor = (new Date(j, m, 1).getDay() + 6) % 7;
  blad = { t: 'streak' };
  vel(
    `<div class="vuur ${s.nu ? '' : 'uit'}">${IC.vlam}<b>${s.n}</b><p>${s.n === 1 ? 'dag' : 'dagen'} op rij</p></div><h3>${MND[m]}</h3><ol class="kalender">${'mdwdvzz'
      .split('')
      .map(x => `<li class="k">${x}</li>`)
      .join('')}${'<li></li>'.repeat(voor)}${Array.from({ length: n }, (_, i) => {
      const d = dagStr(new Date(j, m, i + 1));
      return `<li class="${D.dag[d] ? 'aan' : D.rust[d] ? 'rust' : ''} ${d === dagStr() ? 'nu' : ''}">${i + 1}</li>`;
    }).join('')}</ol>
 <div class="cijfers vier"><div><b>${D.str.best}</b>langste streak</div><div><b>${D.str.vrij}</b>rustdagen over</div></div><p>Een les of een echte vogel: allebei telt. Voor elke zeven dagen krijg je een rustdag, met een maximum van twee. Mis je een dag, dan vangt die hem op.</p>`,
    'Streak',
    'klein'
  );
}
/* ---------- eerste keer ---------- */
function welkom(st = 0) {
  const ios = /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone;
  if (!ios && st === 1) st = 2;
  document.body.classList.add('vast');
  blad = { t: 'welkom' };
  const s = [
    [
      '',
      'Leer vogels kennen',
      'Korte lessen, leuke feitjes en een levenslijst voor alles wat je buiten ziet. Allemaal vogels die je in Nederland kunt zien.',
      `<button class="kn" data-a="welkom" data-w="1">Begin</button>`
    ],
    [
      'roodborst',
      'Zet Trek op je beginscherm',
      'Tik onderin Safari op Deel en kies Zet op beginscherm. Daar werkt Trek zonder bereik en blijft je lijst bewaard.',
      `<button class="kn licht" data-a="welkom" data-w="2">Verder in de browser</button>`
    ],
    [
      'polder',
      'Hoeveel weet je al?',
      'Ken je de eerste vijf vogels al? Haal acht van de tien vragen en je slaat hoofdstuk 1 over.',
      `<button class="kn" data-a="ob" data-w="${PAD[0].id}">Begin met les 1</button><button class="kn licht" data-a="obtoets" data-w="${LESSEN[0].r + LESSEN[0].n}">Maak de eerste toets</button><button class="kn kaal" data-a="obspot">Ik wil alleen spotten</button>`
    ]
  ][st];
  $('#laag').innerHTML =
    `<div class="welkom" role="dialog" aria-modal="true" aria-label="${s[1]}">${s[0] === 'polder' ? TAFEREEL.html('polder') : s[0] ? beeld(BIJ[s[0]]) : '<canvas id="bol" aria-hidden="true"></canvas>'}<div><h1>${s[1]}</h1><p>${s[2]}</p>${s[3]}</div></div>`;
  if ($('#bol')) maakBol($('#bol'), { route: 'trek', draai: true });
  TAFEREEL.start();
}

/* ---------- instellingen ---------- */
const resetHtml = zeker =>
  zeker
    ? `<p role="alert"><b>Weet je het zeker?</b> Je lessen, streak, levenslijst (${mv(soortenGezien(), 'soort', 'soorten')}), uitstapjes en eigen foto's in Trek zijn dan weg. Dit kun je niet terugdraaien.</p><div class="acties"><button class="kn licht" data-a="resetvraag" data-w="">Nee, terug</button><button class="kn gevaar" data-a="reset">Ja, wis alles</button></div>`
    : `<p>Wis alles op dit toestel en start weer bij les 1. Wil je iets bewaren, maak dan eerst een back-up.</p><button class="wis" data-a="resetvraag" data-w="1">${IC.weg} Alles wissen</button>`;
async function reset() {
  try {
    const db = await FOTO.open();
    await new Promise((ok, nee) => {
      const t = db.transaction('f', 'readwrite');
      t.objectStore('f').clear();
      t.oncomplete = ok;
      t.onerror = t.onabort = () => nee(t.error);
    });
  } catch (e) {
    return toast('Wissen lukt nu niet. Er is niets veranderd.');
  }
  localStorage.removeItem(SLEUTEL);
  history.replaceState(null, '', location.pathname);
  location.reload();
}
const themaHtml = () =>
  `<div class="themas" role="group" aria-label="Licht of donker">${[
    ['auto', 'Telefoon', '<b></b><b class="nacht"></b>'],
    ['licht', 'Licht', '<b></b>'],
    ['donker', 'Donker', '<b class="nacht"></b>']
  ]
    .map(
      ([k, n, p]) =>
        `<button data-a="thema" data-w="${k}" aria-pressed="${document.documentElement.dataset.thema === k}"><i>${p}${IC.v}</i>${n}</button>`
    )
    .join('')}</div><p class="tel">Telefoon wisselt mee met de stand van je toestel.</p>`;
function instellingen() {
  blad = { t: 'inst' };
  vel(
    `<div class="v-kop"><h2>Instellingen</h2></div>${blok('oog', 'Licht of donker', themaHtml())}<section class="blok"><button class="schakel" role="switch" aria-checked="${!!D.piep}" data-a="piep"><i class="bic">${IC.speel}</i><span>Geluidjes</span><i></i></button></section>
 ${blok('schild', 'Back-up', `<p>Alles staat alleen op dit toestel. Bewaar af en toe een kopie, bijvoorbeeld in Bestanden.</p><div class="acties"><button class="kn" data-a="export">Maken</button><label class="kn licht" for="imp">Terugzetten<input id="imp" type="file" accept=".json,application/json"></label></div>`)}
 ${blok('wolk', 'Offline', `<p id="offl">${offTekst()}</p>`)}
 ${blok('klok', 'Versie', `<p id="versie">Je hebt Trek ${esc(TREK.v)}. Nieuwe versies komen vanzelf binnen als je de app met internet opent.</p>`)}
 ${blok('weg', 'Opnieuw beginnen', `<div id="reset">${resetHtml()}</div>`)}
 <details class="blok bronblok"><summary>Bronnen en makers${IC.plus}</summary><p class="tel">Alle vogels zijn eigen tekeningen, gemaakt voor Trek. De opnames zijn van vogelaars op iNaturalist, met een vrije licentie. De maker staat bij elk geluid. Tekstbronnen staan onder elke soort. De lijst met alle vogels van Nederland: Wikipedia (CC BY-SA 4.0) en GBIF. Alle vogels van de wereld: IOC World Bird List (CC BY 4.0) en Wikipedia (CC BY-SA 4.0), met Engelse namen uit de eBird/Clements Checklist (CC BY 4.0). Waar ze zijn gezien: eBird en andere waarnemingen via GBIF. Maandgrafieken: GBIF. Rode Lijst: IUCN via GBIF. Lettertypen: Manrope en Caveat (OFL). Vlaggen: circle-flags (MIT).</p></details>`,
    'Instellingen'
  );
}

/* ---------- vragen tonen ---------- */
const TITEL = {
  plaat: 'Tik op de',
  naam: 'Welke vogel is dit?',
  flits: 'Kijk goed, hij vliegt zo weg',
  latijn: 'Wie draagt deze naam?',
  geluid: 'Wie hoor je?',
  feit: 'Over wie gaat dit?',
  vrouw: 'Een vrouwtje. Welke soort?',
  jong: 'Een jonge vogel. Welke soort?',
  dichtbij: 'Van wie is dit stukje?',
  duel: 'Welke is de',
  paren: 'Zoek de paren',
  volgorde: 'Zet ze van klein naar groot',
  klopt: 'Klopt dit?',
  drie: 'Tik drie kenmerken aan',
  wie: 'Wie is dit?',
  spel: 'Hoe heet hij?'
};
const VLIEGER = '<canvas class="vogeltje" aria-hidden="true"></canvas>';
const boog = p => +(15 + Math.sin((p / 100) * Math.PI * 2.5) * 7).toFixed(1);
const GEENVRAAG = ['kennis', 'wist', 'dia', 'verschil', 'tussen'],
  BIJZ = ['paren', 'volgorde'],
  MACHTIG = ['klopt', 'drie', 'wie', 'spel'];
let flitsT;
// spaties en streepjes tellen niet mee bij het leggen van een naam
const kaal = t => t.toLowerCase().replace(/[\s-]/g, '');
const spelNaam = () => Q.leg.map(i => Q.st[Q.i].o[i]).join('');
const klaarOm = st =>
  st.t === 'volgorde' ? st.rij.length === st.o.length : st.t === 'drie' ? Q.leg.length === 3 : st.t === 'spel' ? Q.leg.length > 0 : !!Q.gek;
function quiz() {
  clearTimeout(flitsT);
  const st = Q.st[Q.i];
  document.body.classList.add('vast');
  if (!st) return quizKlaar();
  Q.leg ||= [];
  const v = BIJ[st.sp],
    na = Q.fase === 'na',
    goed = Q.ok,
    T = st.t,
    les = GEENVRAAG.includes(T),
    kl = { naam: 'm', flits: 'm', vrouw: 'v', jong: 'j', dichtbij: 'm', spel: 'm', klopt: 'm', drie: 'm' }[T],
    dis = na ? 'disabled' : '';
  let m = '';
  const foto = (k = 'm', x = '') => `<div class="toonstuk ${x}">${beeld(v, k)}</div>`,
    hoorK = v && v.snd ? `<button class="hoor" data-a="hoor" data-w="${v.id}">${IC.speel} Beluister</button>` : '';
  if (T === 'kennis')
    m = `<p class="nieuw">Nieuwe vogel</p><h2 class="naam">${breek(v.nl)}</h2><p class="lat">${v.sci}</p>${plaatHtml(v.id, 'm', `${v.snd ? `<button class="pl-hoor" data-a="hoor" data-w="${v.id}" aria-label="Beluister">${IC.speel}</button>` : ''}`)}`;
  else if (T === 'wist')
    m = `<div class="feitkaart"><i class="waas" aria-hidden="true" style="background-image:url(${src(v, 'm', 1)})"></i>${foto()}<p class="pil">${IC.lamp} Wist je dat?</p><p class="feit">${v.ft[
      st.n
    ]
      .split(' ')
      .map((w, i) => `<span style="--i:${i}">${w}</span>`)
      .join(' ')}</p></div>`;
  else if (T === 'dia')
    m = `${st.d >= 0 ? stukje(v.id, st.kl, st.d) : foto(st.kl)}<h2 class="naam">${st.kop}</h2><p class="kltxt groter">${st.x}</p>`;
  else if (T === 'verschil') {
    const w = BIJ[v.v];
    m = `<h2>Let op het verschil</h2><div class="samen">${[v, w].map(x => `<figure>${beeld(x, 'm', 1)}<figcaption>${x.nl}</figcaption></figure>`).join('')}</div><p class="kltxt groter">${v.vt}</p>`;
  } else if (T === 'tussen')
    m = `<div class="tussen">${beeld(BIJ.roodborst, 'm', 1)}<h2>Nu je missers</h2><p>${st.n === 1 ? 'Eentje ging er mis. Probeer hem nog een keer.' : `${st.n} gingen er mis. Probeer ze nog een keer.`}</p></div>`;
  else if (T === 'paren') {
    const af = Q.af || (Q.af = []);
    m = `<h2>${TITEL.paren}</h2><div class="paren"><div>${st.l.map((i, n) => `<button data-a="paar" data-w="l${i}" aria-label="Tekening ${n + 1}" class="${af.includes(i) ? 'ok' : Q.pk === 'l' + i ? 'gek' : ''}" ${af.includes(i) ? 'disabled' : ''}>${beeld(BIJ[i], 'm', 1)}</button>`).join('')}</div><div>${st.r.map(i => `<button data-a="paar" data-w="r${i}" class="${af.includes(i) ? 'ok' : Q.pk === 'r' + i ? 'gek' : ''}" ${af.includes(i) ? 'disabled' : ''}>${BIJ[i].nl}</button>`).join('')}</div></div>`;
  } else if (T === 'volgorde')
    m = `<h2>${TITEL.volgorde}</h2><p class="tel">Tik eerst op de kleinste.</p><div class="opties platen drie">${st.o
      .map(i => {
        const p = st.rij.indexOf(i);
        return `<button data-a="rij" data-w="${i}" class="${p >= 0 ? 'gek' : ''}" ${dis}>${beeld(BIJ[i], 'm', 1)}<span>${BIJ[i].nl}${na ? `<br>${BIJ[i].cm} cm` : ''}</span>${p >= 0 ? `<i class="nr">${p + 1}</i>` : ''}</button>`;
      })
      .join('')}</div>`;
  else if (T === 'klopt')
    m = `<h2>${TITEL.klopt}</h2>${foto()}<p class="stelling"><b>${v.nl}</b>${st.f}</p><div class="opties">${[
      ['ja', 'Klopt'],
      ['nee', 'Klopt niet']
    ]
      .map(
        ([w, n]) =>
          `<button data-a="kies" data-w="${w}" ${dis} class="mid ${Q.gek === w ? 'gek' : ''} ${na && (w === 'ja') === st.waar ? 'ok' : na && Q.gek === w ? 'mis' : ''}">${n}</button>`
      )
      .join('')}</div>`;
  else if (T === 'drie')
    m = `<h2>${TITEL.drie}</h2><div class="wieis">${beeld(v, 'm', 1)}<p>Welke horen bij de <b>${breek(laag(v))}</b>?</p></div><div class="woorden">${st.o
      .map((x, i) => {
        const k = Q.leg.includes(i),
          r = st.goed.includes(x);
        return `<button data-a="leg" data-w="${i}" ${dis} aria-pressed="${k}" class="${k ? 'gek' : ''} ${na ? (r ? 'ok' : k ? 'mis' : 'dof') : ''}">${x}</button>`;
      })
      .join('')}</div>`;
  else if (T === 'spel')
    m = `<h2>${TITEL.spel}</h2>${foto()}<div class="regel" aria-label="Jouw antwoord: ${spelNaam()}">${Q.leg.map(i => `<button data-a="leg" data-w="${i}" ${dis}>${st.o[i].trim()}</button>`).join('')}</div><div class="woorden">${st.o.map((x, i) => `<button data-a="leg" data-w="${i}" ${Q.leg.includes(i) || na ? 'disabled' : ''} class="${Q.leg.includes(i) ? 'op' : ''}">${x.trim()}</button>`).join('')}</div>`;
  else if (PLV.includes(T)) m = plaatVraag(st, na);
  else {
    const pl = ['plaat', 'duel', 'stel', 'wie'].includes(T),
      h = T === 'geluid' && v.snd,
      naamBij = na || T === 'stel';
    m = `<h2 class="${T === 'stel' ? 'lang' : ''}">${T === 'stel' ? st.q : TITEL[T]}${['plaat', 'duel'].includes(T) ? ` <mark>${laag(v)}</mark>` : ''}${T === 'duel' ? '?' : ''}</h2>${T === 'wie' ? `<ul class="kort">${st.l.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${kl ? (T === 'dichtbij' && !na ? stukje(v.id, 'm', st.d) : foto(kl, `${T === 'flits' && !na ? 'flits' : ''} ${T === 'dichtbij' ? 'uitgezoomd' : ''}`)) : pl ? '' : h ? `<button class="groothoor" data-a="hoor" data-w="${v.id}" aria-label="Speel het geluid af">${IC.speel}<span>Tik om te luisteren</span></button>` : `<blockquote class="${T}">${T === 'latijn' ? v.sci : T === 'geluid' ? v.s : st.f}</blockquote>`}
  <div class="opties ${pl ? 'platen' : ''} ${pl && st.o.length === 2 ? 'twee' : ''}">${st.o.map((id, i) => `<button data-a="kies" data-w="${id}" ${dis} class="${Q.gek === id ? 'gek' : ''} ${na && id === st.sp ? 'ok' : na && Q.gek === id ? 'mis' : ''}" ${pl && !naamBij ? `aria-label="Tekening ${i + 1}"` : ''}>${pl ? beeld(BIJ[id], st.k || 'm', 1) + (naamBij ? `<span>${breek(BIJ[id].nl)}</span>` : '') : breek(BIJ[id].nl)}</button>`).join('')}</div>`;
  }
  const w = BIJ[Q.gek],
    k3 = v && KORT[v.id].k,
    feit = v && v.ft.find(f => f !== st.f && !(f.length > 130));
  const uitleg = !na
    ? ''
    : st.u
      ? st.u
      : T === 'volgorde'
        ? [...st.o]
            .sort((a, b) => BIJ[a].cm - BIJ[b].cm)
            .map(i => laag(BIJ[i]))
            .join(', ') + '.'
        : T === 'paren'
          ? ''
          : T === 'klopt'
            ? st.waar
              ? `Hier herken je de ${laag(v)} aan.`
              : `Dit hoort bij de ${laag(BIJ[st.van])}.`
            : T === 'spel' && !goed
              ? `Zo schrijf je het: <b>${v.nl}</b>`
              : T === 'vrouw'
                ? v.f
                : T === 'jong' && v.j
                  ? v.j
                  : !goed && w
                    ? v.v === w.id
                      ? v.vt
                      : w.v === v.id
                        ? w.vt
                        : `Let op: ${k3[0][0].toLowerCase() + k3[0].slice(1)}.`
                    : T === 'duel'
                      ? v.vt
                      : Q.i % 2 && feit
                        ? feit
                        : T === 'drie'
                          ? ''
                          : `Let op: ${k3[Q.i % 3][0].toLowerCase() + k3[Q.i % 3].slice(1)}.`;
  const nieuw = Q.getoond !== Q.i,
    oudS = nieuw ? 0 : $('.quiz .qin')?.scrollTop || 0;
  Q.getoond = Q.i;
  const kop = !na
    ? ''
    : goed
      ? Q.reeks >= 3 && !st.her
        ? `${Q.reeks} op rij!`
        : ['Goed!', 'Goed gezien!', 'Klopt!', 'Scherp!'][Q.i % 4]
      : T === 'klopt'
        ? st.waar
          ? 'Dit klopt wel'
          : 'Dit klopt niet'
        : T === 'drie'
          ? 'Bijna. Groen hoort erbij'
          : ['volgorde', 'paren', 'spel'].includes(T)
            ? 'Net niet'
            : PLV.includes(T)
              ? T === 'tik'
                ? 'Hij zit hier'
                : `Het is ${lidwoord(PLATEN[st.sp].heel[st.juist][0].toLowerCase())} ${PLATEN[st.sp].heel[st.juist][0].toLowerCase()}`
              : `Het is de ${laag(v)}`;
  const zij =
    na && !goed && w && w !== v && !['stel', 'plaat', 'duel', 'wie'].includes(T)
      ? `<div class="zij"><figure>${beeld(w, st.k || 'm', 1)}<figcaption>Jij koos:<br>${breek(laag(w))}</figcaption></figure><figure>${beeld(v, st.k || kl || 'm', 1)}<figcaption>Goed:<br>${breek(laag(v))}</figcaption></figure></div>`
      : '';
  const was = Q.vol || 0,
    vol = Math.max(was, Math.round(((Q.i + (na ? 1 : 0)) / Q.st.length) * 100));
  Q.vol = vol;
  $('#laag').innerHTML =
    `<div class="quiz ${nieuw ? 'in' : ''}" ${na ? 'data-na="1"' : ''} role="dialog" aria-modal="true" aria-label="${esc(Q.titel)}"><header class="qkop"><div class="qrij"><button class="rond" data-a="stopquiz" aria-label="Stoppen">${IC.x}</button><b>${esc(Q.titel)}</b>${Q.reeks > 1 ? `<span class="reeks" aria-label="${Q.reeks} op rij">${IC.vlam}${Q.reeks}</span>` : ''}</div><div class="vlucht" role="progressbar" aria-label="Voortgang" aria-valuemin="0" aria-valuemax="${Q.st.length}" aria-valuenow="${Q.i}" style="--van:${was}%;--naar:${vol}%;--y:${boog(vol)}px;--y0:${boog(was)}px">${Array.from({ length: 25 }, (_, j) => `<i class="${(j / 24) * 100 <= vol ? 'aan' : ''}" style="left:${(j / 24) * 100}%;top:${boog((j / 24) * 100)}px"></i>`).join('')}<span>${VLIEGER}</span></div></header>
 ${['kennis', 'wist', 'dia'].includes(T) ? gloed(v) : ''}${zwerm()}<div class="qin t-${T}">${st.her && !les ? '<p class="pil">Nog een keer</p>' : ''}${m}</div>
 <div class="qvoet ${na ? (goed ? 'ok' : 'mis') : ''}">${les ? `<button class="kn" data-a="verder">${T === 'kennis' ? 'Onthouden' : 'Verder'}</button>` : na ? `<div role="status"><b>${goed ? IC.v : IC.x}${kop}</b>${uitleg ? `<p>${uitleg}</p>` : ''}${zij}</div><span class="maatje" aria-hidden="true">${vogelkop('roodborst', 'm')}</span><button class="kn" data-a="verder">Verder</button>` : T === 'paren' ? '' : `<button class="kn" data-a="controleer" ${klaarOm(st) ? '' : 'disabled'}>Controleer</button>`}</div></div>`;
  pas();
  {
    const q = $('.quiz .qin'),
      k = $('h2', q);
    if (k) q.onscroll = () => k.classList.toggle('weg', q.scrollTop > 0 && k.getBoundingClientRect().top < q.getBoundingClientRect().top + 2);
  }
  pasIn($('.quiz .qin'), na && !les);
  $('.quiz .qin').scrollTop = oudS;
  if (na && !les) {
    const e = $('.qin .ok'),
      q = $('.quiz .qin');
    if (e) {
      const a = e.getBoundingClientRect(),
        c = q.getBoundingClientRect(),
        y = a.bottom > c.bottom ? a.bottom - c.bottom + 14 : a.top < c.top ? a.top - c.top - 14 : 0;
      if (y) q.scrollTo({ top: q.scrollTop + y, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    }
  }
  if (T === 'flits' && !na) {
    if (Q.gek || Q.geflitst === Q.i) $('.flits').classList.add('weg');
    else {
      const im = $('.flits img'),
        ga = () => {
          flitsT = setTimeout(() => {
            Q && (Q.geflitst = Q.i);
            $('.flits')?.classList.add('weg');
          }, 1700);
        };
      im.complete ? ga() : (im.onload = ga);
    }
  }
  if (nieuw && T === 'kennis') {
    PIEP.kaart();
    plaatVeeg();
  }
  if (T === 'geluid' && nieuw && v.snd && !na) geluid(v.id, $('.groothoor'));
  if (na || les) $('.quiz .qvoet .kn')?.focus({ preventScroll: true });
}
// Past een vraag niet in beeld, dan worden de tekeningen kleiner in plaats van dat er iets onder de knop verdwijnt.
// Alle beelden rekenen met --sh (een honderdste van de vrije hoogte). Na het nakijken krimpen ze zacht mee met de uitslagbalk.
function pasIn(q, zacht) {
  const sh = parseFloat(getComputedStyle(q).getPropertyValue('--sh')),
    oud = Q.maat?.i === Q.i ? Q.maat.f : 1,
    zet = f => q.style.setProperty('--sh', sh * f + 'px');
  if (!sh || !$('img', q)) return;
  let f = 1;
  const over = () => q.scrollHeight - q.clientHeight,
    krimp = min => {
      for (let n = 0; n < 12 && f > min && over() > 2; n++) {
        f = Math.max(min, f - Math.max(0.03, (over() / q.scrollHeight) * 0.9));
        zet(f);
      }
    };
  krimp(0.7);
  // na het nakijken nog te vol: dan vallen de antwoorden weg die er niet meer toe doen
  if (over() > 2 && $('.opties:not(.platen) .ok,.woorden .ok', q)) {
    q.classList.add('vol');
    zet((f = 1));
  }
  krimp(0.46);
  Q.maat = { i: Q.i, f };
  if (!zacht || f === oud) return;
  zet(oud);
  q.offsetHeight;
  q.style.transition = '--sh .45s cubic-bezier(.2,.8,.2,1)';
  zet(f);
}
function controleer() {
  const st = Q.st[Q.i],
    r = st.rij;
  if (!klaarOm(st)) return;
  stop();
  antwoord(
    st.t === 'volgorde'
      ? r.every((x, i) => !i || BIJ[x].cm > BIJ[r[i - 1]].cm)
      : st.t === 'drie'
        ? Q.leg.every(i => st.goed.includes(st.o[i]))
        : st.t === 'spel'
          ? kaal(spelNaam()) === kaal(BIJ[st.sp].nl)
          : st.t === 'klopt'
            ? (Q.gek === 'ja') === st.waar
            : PLV.includes(st.t)
              ? plaatGoed(st)
              : Q.gek === st.sp
  );
}
function antwoord(goed) {
  const st = Q.st[Q.i],
    bijz = BIJZ.includes(st.t);
  Q.fase = 'na';
  Q.ok = goed;
  if (!st.her) {
    if (goed) Q.goed++;
    else if (!bijz) Q.fout.push(st.sp);
  }
  if (goed) {
    Q.reeks++;
    Q.top = Math.max(Q.top, Q.reeks);
    PIEP.goed(Q.reeks);
    OPVLUCHT = performance.now() / 1000;
  } else {
    Q.reeks = 0;
    PIEP.mis();
  }
  if (Q.soort !== 'toets') {
    if (!bijz) leerpunt(st.sp, goed);
    if (!goed && Q.soort !== 'oefen' && (st.her || 0) < 2) {
      let t = Q.st.find(x => x.t === 'tussen');
      if (!t) {
        t = { t: 'tussen', n: 0 };
        Q.st.push(t);
      }
      if (!st.her) t.n++;
      const v = BIJ[st.sp];
      Q.st.push({
        ...(PLV.includes(st.t)
          ? { ...st, ...(st.o ? { o: schud(st.o) } : {}) }
          : MACHTIG.includes(st.t)
            ? EXTRA[st.t](v)
            : bijz || st.t === 'stel'
              ? { ...st, ...(st.rij ? { rij: [] } : {}) }
              : maakVraag(v, st.t)),
        her: (st.her || 0) + 1
      });
    }
  }
  dagpunt();
  bewaar();
  quiz();
}
function leg(w) {
  if (Q.fase !== 'kies') return;
  const st = Q.st[Q.i],
    n = +w,
    i = Q.leg.indexOf(n);
  if (i >= 0) Q.leg.splice(i, 1);
  else {
    if (st.t === 'drie' && Q.leg.length === 3) Q.leg.shift();
    Q.leg.push(n);
  }
  quiz();
}
function paar(w) {
  const st = Q.st[Q.i];
  if (!Q.pk || Q.pk[0] === w[0]) {
    Q.pk = w;
    return quiz();
  }
  const a = Q.pk.slice(1),
    b = w.slice(1);
  Q.pk = null;
  if (a === b) {
    Q.af.push(a);
    PIEP.goed(Q.af.length);
    if (Q.af.length === st.l.length) return antwoord(!Q.misp || Q.misp < 2);
    quiz();
  } else {
    Q.misp = (Q.misp || 0) + 1;
    PIEP.mis();
    quiz();
    for (const x of ['l' + a, 'r' + a, 'l' + b, 'r' + b])
      if (x === w || (x[0] !== w[0] && x.slice(1) === a)) $(`[data-w=${x}]`)?.classList.add('schud');
  }
}

/* ---------- resultaat ---------- */
let R = null;
function quizKlaar() {
  stop();
  const pc = Q.n ? Q.goed / Q.n : 1,
    sterren = pc === 1 ? 3 : pc >= 0.8 ? 2 : 1;
  let kop,
    txt,
    volg = '',
    reis = '',
    gehaald = true;
  if (Q.soort === 'oefen') {
    kop = pc === 1 ? 'Foutloos' : 'Goed geoefend';
    txt = `${Q.goed} van de ${Q.n} goed.`;
  } else if (Q.soort === 'herhaal') {
    kop = 'Weer opgefrist';
    txt = 'Deze vogels komen terug vlak voordat je ze zou vergeten.';
  } else if (Q.soort === 'toets') {
    const nodig = Math.ceil(Q.n * 0.8);
    gehaald = Q.goed >= nodig;
    if (gehaald && Q.hs) {
      Q.ids.forEach(id => {
        const l = (D.l[id] ||= { n: 0, d: 0 });
        if (l.n < 3) {
          l.n = 3;
          l.d = Date.now() + (4 + Math.random() * 8) * DAG;
        }
      });
      knopen(Q.hs).forEach(k => (D.pad[k.id] ||= 1));
    }
    if (gehaald && !Q.hs && !D.pad[Q.knoop] && reist()) reis = PAD.find(k => k.id === Q.knoop).r;
    Q.fout.forEach(id => {
      D.l[id] = { n: Math.max(gehaald ? 2 : 0, Math.min(niv(id), 2)), d: Date.now() };
    });
    kop = gehaald ? (reis ? 'Je reist door' : 'Toets gehaald') : 'Nog even oefenen';
    txt = gehaald
      ? Q.hs
        ? `Je kent hoofdstuk ${LESSEN.indexOf(hoofdstukVan(Q.hs)) + 1} en slaat het over. De lessen kun je later altijd nog doen.`
        : 'Je kent de vogels uit alle hoofdstukken.'
      : `Je had er ${Q.goed} goed en ${nodig} nodig. De lessen helpen je op weg.`;
  } else {
    if (Q.soort === 'les')
      Q.ids.forEach(id => {
        const l = (D.l[id] ||= { n: 0, d: 0 });
        if (l.n < 2) {
          l.n = 2;
          l.d = Date.now() + DAG;
        }
      });
    kop = pc === 1 ? 'Foutloos' : pc < 0.5 ? 'Goed geoefend' : 'Les gehaald';
    const s = PAD.find(k => k.id === Q.knoop).s,
      n = hier().filter(v => geleerd(v.id)).length;
    txt =
      s === 'u'
        ? 'Weer iets om op te letten als je buiten bent.'
        : s === 'd'
          ? 'Nu herken je ook de vrouwtjes en jonge vogels.'
          : s === 'm'
            ? 'Dit hoofdstuk zit erin.'
            : `Je kent nu ${n} van de ${hier().length} vogels uit de lessen.`;
  }
  if (Q.knoop && gehaald) D.pad[Q.knoop] = Math.max(D.pad[Q.knoop] || 0, sterren);
  if (Q.knoop) volg = volgende()?.id || '';
  // na een gehaalde toets meteen door kunnen met die van het volgende hoofdstuk
  const door = Q.hs && gehaald && LESSEN.find(l => l.r === hoofdstukVan(Q.hs).r && knopen(l.r + l.n).some(k => !knoopKlaar(k)));
  const id = kies1(Q.ids.length ? Q.ids : [Q.st[0].sp]),
    v = BIJ[id];
  bewaar();
  const r = (R = { volg, reis, knoop: !!Q.knoop, terug: Q.terug }),
    t = Math.round((Date.now() - Q.t0) / 1000),
    st = Q.knoop && gehaald ? sterren : 0,
    fout = [...new Set(Q.fout)];
  blad = { t: 'klaar' };
  $('#laag').innerHTML =
    `<div class="quiz einde" role="dialog" aria-modal="true" aria-label="${kop}">${zwerm(st > 1 ? 'feest' : '')}<div class="qin">${st ? `<div class="sterren" aria-label="${st} van 3 sterren">${[1, 2, 3].map(i => `<i class="${i <= st ? 'aan' : ''}">${IC.ster}</i>`).join('')}</div>` : ''}<h2>${kop}</h2><p>${txt}</p>
 <div class="cijfers"><div>${IC.v}<b data-tel="${Math.round(pc * 100)}" data-na="%">${Math.round(pc * 100)}%</b>goed</div><div>${IC.vlam}<b data-tel="${Q.top}">${Q.top}</b>op rij</div><div>${IC.klok}<b>${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}</b>tijd</div></div>
 <section class="blok vertelblok">${beeld(v, 'm', 1)}<div><small>${IC.lamp} Leuk om te vertellen</small><p><b>${v.nl}.</b> ${kies1(v.ft)}</p></div></section>
 ${
   fout.length && !Q.terug
     ? `<section class="blok"><header><i class="bic">${IC.oog}</i><h3>Nog even op letten</h3></header><div class="oefen">${fout
         .slice(0, 8)
         .map(i => `<button data-a="soort" data-w="${i}">${beeld(BIJ[i], 'm', 1)}<small>${breek(BIJ[i].nl)}</small></button>`)
         .join('')}</div></section>`
     : ''
 }
</div><div class="qvoet ${door ? 'paar' : ''}"><button class="kn" data-a="klaarverder">Verder</button>${door ? `<button class="kn licht" data-a="toetsje" data-w="${door.r + door.n}">Volgende toets: ${laagNaam(GROEP[door.r + door.n])}</button>` : ''}</div></div>`;
  {
    const q = $('.einde .qin');
    q.classList.toggle('krap', q.scrollHeight > q.clientHeight + 2);
  }
  telOp();
  if (st) for (let i = 0; i < st; i++) PIEP.ster(i);
  if (gehaald) setTimeout(() => PIEP.klaar(), st ? 350 + st * 220 : 0);
  $('.qvoet .kn').focus({ preventScroll: true });
  Q = null;
}
// Een stop gehaald: op de wereldbol vlieg je echt naar de volgende. Na de laatste stop zie je de hele route.
function reisScherm(r) {
  const route = ROUTES.find(x => x.id === ROUTE),
    i = route.stops.findIndex(x => x.r === r.reis),
    van = route.stops[i],
    naar = route.stops[i + 1],
    km = (naar ? [[van, naar]] : route.stops.slice(1).map((x, k) => [route.stops[k], x])).reduce((a, [p, q]) => a + maakBol.km(p.op, q.op), 0),
    l = naar ? VOGELS.filter(v => v.r === naar.r).slice(0, 5) : [];
  r.reis = '';
  blad = { t: 'reis' };
  $('#laag').innerHTML =
    `<div class="quiz einde reisscherm" data-th="${(naar || van).r}" role="dialog" aria-modal="true" aria-label="${naar ? `Op naar ${naar.naam}` : 'Route gevlogen'}"><div class="bolvak"><canvas id="bol" aria-hidden="true"></canvas></div><div class="qin"><small>${naar ? `${vlag(naar.r)}Volgende stop, ${naar.land}` : route.naam}</small><h2>${naar ? naar.naam : 'Hele route gevlogen'}</h2><p>${
      naar
        ? `Zo'n ${duizend(km)} kilometer verder. Deze vogels wachten daar op je.`
        : `Zo'n ${duizend(km)} kilometer, van ${route.stops[0].naam} tot ${van.naam}. Je kent nu alle stops van deze reis.`
    }</p>${l.length ? `<ul class="wachters">${l.map(v => `<li>${beeld(v, 'm', 1)}</li>`).join('')}</ul>` : ''}</div><div class="qvoet"><button class="kn" data-a="klaarverder">${naar ? 'Land hier' : 'Verder'}</button></div></div>`;
  maakBol($('#bol'), { route: ROUTE, draai: true, ...(naar ? { deel: [i, i + 1], klaar: () => PIEP.klaar() } : {}) });
  PIEP.vlucht();
  $('.qvoet .kn').focus({ preventScroll: true });
}
const duizend = n => (Math.round(n / 10) * 10).toLocaleString('nl-NL');
const laagNaam = t => t[0].toLowerCase() + t.slice(1);
function klaarVerder() {
  const r = R;
  if (!r) return dicht();
  if (D.nieuweDag === dagStr()) {
    delete D.nieuweDag;
    bewaar();
    const s = streak();
    $('#laag').innerHTML =
      `<div class="quiz einde streakscherm" role="dialog" aria-modal="true" aria-label="Streak">${zwerm('feest')}<div class="qin"><div class="vuur">${vlamgroot}<b data-tel="${s.n}">${s.n}</b><p>${s.n === 1 ? 'dag. Je streak is begonnen.' : 'dagen op rij'}</p></div><ol class="weekrij">${week()
        .map(x => `<li class="${x.aan ? 'aan' : ''} ${x.nu ? 'nu' : ''}"><i>${x.aan ? IC.v : ''}</i>${x.l}</li>`)
        .join(
          ''
        )}</ol><p>${s.n % 7 === 0 ? 'Een week vol. Je krijgt er een rustdag bij.' : 'Morgen weer een les of een vogel, en hij groeit verder.'}</p></div><div class="qvoet"><button class="kn" data-a="klaarverder">Verder</button></div></div>`;
    PIEP.streak();
    telOp();
    $('.qvoet .kn').focus({ preventScroll: true });
    return;
  }
  if (r.reis) return reisScherm(r);
  R = null;
  if (r.terug) return soort(r.terug);
  if (r.volg) {
    padOpen = r.volg;
    tab = 'leren';
  }
  dicht();
  if (r.volg) naarNu(true);
}
