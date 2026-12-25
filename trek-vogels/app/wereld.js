// Waar de vogels in de app vandaan komen. Elke route heeft stops; r is de code van een stop en komt terug in alle gegevens.
// Nu alleen Nederland. Andere landen liggen klaar in later/buitenland en kunnen er als pakket (gebied-<id>.js) bij: pakket: true.
'use strict';
const ROUTES = [
  {
    id: 'grutto',
    naam: 'Nederland',
    van: 'Van tuin tot waterkant',
    gezicht: 'ijsvogel',
    stops: [{ r: 'n', naam: 'Nederland', land: 'Nederland', gezicht: 'ijsvogel', op: [5.6, 53] }]
  }
];
// De trek van de grutto op de wereldbol bij het welkom. op = lengte- en breedtegraad.
const TREKLIJN = {
  id: 'trek',
  stops: [
    { naam: 'Nederland', op: [5.6, 53] },
    { naam: 'Spanje', op: [-5.9, 39.1] },
    { naam: 'Marokko', op: [-9.6, 30] },
    { naam: 'Senegal', op: [-16.2, 16.4] }
  ]
};
const LIJNEN = [...ROUTES.filter(r => r.stops.length > 1), TREKLIJN];
// Landen uit eerdere versies: hun naam staat nog bij oude uitstapjes.
const OUDLAND = {
  e: 'Spanje',
  m: 'Marokko',
  s: 'Senegal',
  ak: 'Alaska',
  nz: 'Nieuw-Zeeland',
  on: 'Ontario',
  cr: 'Costa Rica',
  in: 'India',
  za: 'Zuid-Afrika'
};
// Vogels uit eerdere versies. Heb je er een gezien, dan blijft hij met zijn naam op je lijst staan. Komt de soort terug, dan herkent de app hem weer.
const OUDSOORT = {
  // Nederlandse vogels die nog getekend moeten worden
  visarend: 'Visarend',
  // vogels uit andere landen
  bijeneter: 'Bijeneter',
  hop: 'Hop',
  scharrelaar: 'Scharrelaar',
  grijzewouw: 'Grijze wouw',
  valegier: 'Vale gier',
  grotetrap: 'Grote trap',
  blauweekster: 'Iberische blauwe ekster',
  klauwier: 'Roodkopklauwier',
  monniksgier: 'Monniksgier',
  kuifkoekoek: 'Kuifkoekoek',
  vorkstaart: 'Vorkstaartplevier',
  rotslijster: 'Blauwe rotslijster',
  heremiet: 'Heremietibis',
  marmereend: 'Marmereend',
  flamingo: 'Europese flamingo',
  diadeem: 'Diadeemroodstaart',
  tjagra: 'Zwartkruintjagra',
  buulbuul: 'Grauwe buulbuul',
  huisgors: 'Huisgors',
  witkruin: 'Witkruintapuit',
  renvogel: 'Renvogel',
  jacana: 'Afrikaanse jacana',
  pelikaan: 'Roze pelikaan',
  bonteijs: 'Bonte ijsvogel',
  sahel: 'Sahelscharrelaar',
  sporenkievit: 'Sporenkievit',
  hamerkop: 'Hamerkop',
  malachiet: 'Malachietijsvogel',
  zwartereiger: 'Zwarte reiger',
  tok: 'Westelijke roodsnaveltok',
  zeearend: 'Afrikaanse zeearend',
  kroonkraan: 'Zwarte kroonkraan',
  slangenhals: 'Afrikaanse slangenhalsvogel',
  goliath: 'Reuzenreiger',
  nimmerzat: 'Afrikaanse nimmerzat',
  amoervalk: 'Amoerroodpootvalk',
  neushoornvogel: 'Dubbelhoornige neushoornvogel',
  vlaggendrongo: 'Vlaggendrongo',
  paradijsmonarch: 'Indiase paradijsmonarch',
  glansfazant: 'Himalayaglansfazant',
  pauw: 'Blauwe pauw',
  smyrna: 'Smyrna-ijsvogel',
  saruskraan: 'Saruskraanvogel',
  argala: 'Indische maraboe',
  kopersmid: 'Kopersmid',
  secretarisvogel: 'Secretarisvogel',
  struisvogel: 'Struisvogel',
  vorkstaartscharrelaar: 'Vorkstaartscharrelaar',
  bateleur: 'Bateleur',
  geelsnaveltok: 'Zuidelijke geelsnaveltok',
  hoornraaf: 'Zuidelijke hoornraaf',
  stanleykraan: 'Stanleys kraanvogel',
  zwartvoetpinguin: 'Zwartvoetpinguïn',
  suikervogel: 'Kaapse suikervogel',
  malachiethoningzuiger: 'Emeraldhoningzuiger',
  robijnkeelkolibrie: 'Robijnkeelkolibrie',
  'rode-kardinaal': 'Rode kardinaal',
  'blauwe-gaai': 'Blauwe gaai',
  roodborstlijster: 'Roodborstlijster',
  baltimoretroepiaal: 'Baltimoretroepiaal',
  helmspecht: 'Noord-Amerikaanse helmspecht',
  'amerikaanse-oehoe': 'Amerikaanse oehoe',
  'carolina-eend': 'Carolina-eend',
  epauletspreeuw: 'Epauletspreeuw',
  sparrenzanger: 'Sparrenzanger',
  quetzal: 'Quetzal',
  zwavelborsttoekan: 'Zwavelborsttoekan',
  klokvogel: 'Drielelklokvogel',
  montezuma: 'Montezumaoropendola',
  geelbroekmanakin: 'Geelbroekmanakin',
  geelvleugelara: 'Geelvleugelara',
  wenkbrauwmotmot: 'Wenkbrauwmotmot',
  schuitbekreiger: 'Schuitbekreiger',
  'rode-lepelaar': 'Rode lepelaar',
  zonneral: 'Zonneral',
  'zeearend-am': 'Amerikaanse zeearend',
  kuifpapegaaiduiker: 'Kuifpapegaaiduiker',
  harlekijneend: 'Harlekijneend',
  ijsduiker: 'IJsduiker',
  bandijsvogel: 'Bandijsvogel',
  'canadese-kraan': 'Canadese kraanvogel',
  sneeuwuil: 'Sneeuwuil',
  moerassneeuwhoen: 'Moerassneeuwhoen',
  'stellers-gaai': 'Stellers gaai',
  'bonte-lijster': 'Bonte lijster',
  kea: 'Kea',
  tui: 'Toei',
  kereru: 'Nieuw-Zeelandse vruchtenduif',
  waaierstaart: 'Maoriwaaierstaart',
  kiwi: 'Zuidelijke bruine kiwi',
  takahe: 'Zuidereilandtakahe',
  paradijscasarca: 'Paradijscasarca',
  geeloogpinguin: 'Geeloogpinguïn',
  scheefsnavel: 'Scheefsnavelplevier',
  koningsalbatros: 'Noordelijke koningsalbatros'
};
// Vlag per stop. Tekeningen: circle-flags van HatScripts (MIT-licentie).
const VLAGGEN = {
  n: '<path fill="#eee" d="m0 167 253.8-19.3L512 167v178l-254.9 32.3L0 345z"/><path fill="#a2001d" d="M0 0h512v167H0z"/><path fill="#0052b4" d="M0 345h512v167H0z"/>',
  e: '<path fill="#ffda44" d="m0 128 256-32 256 32v256l-256 32L0 384Z"/><path fill="#eee" d="M196 168q-11 1-15 11l-5-1q-15 1-16 16c-1 15 7 16 16 16q11 0 15-11a16 16 0 0 0 17-4 16 16 0 0 0 17 4 16 16 0 1 0 10-20 16 16 0 0 0-27-5q-4-6-12-6m0 8q8 1 8 8 0 8-8 8-7 0-8-8 1-7 8-8m24 0q8 1 8 8 0 8-8 8-7 0-8-8 1-7 8-8m-44 10 4 1 4 8q-1 7-8 7-9 0-8-8 1-7 8-8m64 0q8 1 8 8 0 8-8 8-7 0-8-7l4-8zm-112 38v80h16v-80zm80 0v40c-26 0-48 14-48 32s22 32 48 32 48-14 48-32v-72zm64 0v80h16v-80z"/><path fill="#ff9811" d="M200 160h16v32h-16z"/><path fill="#d80027" d="M0 0v128h512V0zm208 184c-22 0-40 11-40 24l8 8h64l8-8c0-13-18-24-40-24m-72 8a8 8 0 0 0-8 8v8a8 8 0 1 0 16 0v-8a8 8 0 0 0-8-8m144 0a8 8 0 0 0-8 8v8a8 8 0 1 0 16 0v-8a8 8 0 0 0-8-8m-120 32v24h-38a4 4 0 0 0-4 4 4 4 0 0 0 4 4h38v40a24 24 0 0 0 24 24 24 24 0 0 0 24-24 24 24 0 0 0 24 24 24 24 0 0 0 24-24v-24h-48v-48zm72 8a10 10 0 0 0-10 10v12a10 10 0 1 0 20 0v-12a10 10 0 0 0-10-10m24 16v8h38a4 4 0 0 0 4-4 4 4 0 0 0-4-4zm-134 24a4 4 0 0 0-4 4 4 4 0 0 0 4 4h28a4 4 0 0 0 4-4 4 4 0 0 0-4-4zm144 0a4 4 0 0 0-4 4 4 4 0 0 0 4 4h28a4 4 0 0 0 4-4 4 4 0 0 0-4-4zM0 384v128h512V384z"/><path fill="#ffda44" d="M186 196a6 6 0 0 0-6 6 6 6 0 0 0 6 6 6 6 0 0 0 6-6 6 6 0 0 0-6-6m22 0a6 6 0 0 0-6 6 6 6 0 0 0 6 6 6 6 0 0 0 6-6 6 6 0 0 0-6-6m22 0a6 6 0 0 0-6 6 6 6 0 0 0 6 6 6 6 0 0 0 6-6 6 6 0 0 0-6-6"/><path fill="#ff9811" d="M128 208a8 8 0 1 0 0 16h16a8 8 0 1 0 0-16zm144 0a8 8 0 1 0 0 16h16a8 8 0 1 0 0-16zm-96 8v8h64v-8zm-8 16v8h8v16h-8v8h32v-8h-8v-16h8v-8zm-8 40v24q1 12 9 19v-43zm19 0v47h10v-47zm20 0v43q9-7 9-19v-24zm-71 32a8 8 0 1 0 0 16h16a8 8 0 1 0 0-16zm144 0a8 8 0 1 0 0 16h16a8 8 0 1 0 0-16z"/><path fill="#338af3" d="M208 256a16 16 0 0 0-16 16 16 16 0 0 0 16 16 16 16 0 0 0 16-16 16 16 0 0 0-16-16m-80 64a8 8 0 1 0 0 16h16a8 8 0 1 0 0-16zm144 0a8 8 0 1 0 0 16h16a8 8 0 1 0 0-16z"/>',
  m: '<path fill="#d80027" d="M0 0h512v512H0z"/><path fill="#496e2d" d="M407.3 210H291.7L256 100.3 220.3 210H104.7l93.5 68-35.7 109.8L256 320l93.5 68-35.7-110zm-183 59.5 12.2-37.1h39l12.1 37.1-31.6 23-31.6-23zm44-59.4h-24.6l12.3-37.9zm38.3 45.7-7.7-23.4h39.9zM213 232.4l-7.7 23.4-32.2-23.4zm-8.3 97.3 12.3-38 20 14.5zm70.1-23.4 20-14.5 12.3 37.9z"/>',
  s: '<path fill="#ffda44" d="M144.8 0h222.4l32 260-32 252H144.8l-32.1-256z"/><path fill="#496e2d" d="M0 0h144.8v512H0z"/><path fill="#d80027" d="M367.2 0H512v512H367.2z"/><path fill="#496e2d" d="m256.1 167 22.1 68h71.5L292 277l22 68-57.8-42-57.9 42 22.1-68-57.8-42H234z"/>',
  ak: '<path fill="#eee" d="M256 0h256v64l-32 32 32 32v64l-32 32 32 32v64l-32 32 32 32v64l-256 32L0 448v-64l32-32-32-32v-64z"/><path fill="#d80027" d="M224 64h288v64H224Zm0 128h288v64H256ZM0 320h512v64H0Zm0 128h512v64H0Z"/><path fill="#0052b4" d="M0 0h256v256H0Z"/><path fill="#eee" d="m187 243 57-41h-70l57 41-22-67zm-81 0 57-41H93l57 41-22-67zm-81 0 57-41H12l57 41-22-67zm162-81 57-41h-70l57 41-22-67zm-81 0 57-41H93l57 41-22-67zm-81 0 57-41H12l57 41-22-67Zm162-82 57-41h-70l57 41-22-67Zm-81 0 57-41H93l57 41-22-67zm-81 0 57-41H12l57 41-22-67Z"/>',
  nz: '<path fill="#0052b4" d="M256 0h256v512H0V256Z"/><path fill="#eee" d="M0 0v32l32 32L0 96v160h32l32-32 32 32h32v-83l83 83h45l-8-16 8-15v-14l-83-83h83V96l-32-32 32-32V0H96L64 32 32 0Zm382 92-11 35h-37l30 21-12 35 30-22 30 22-12-35 30-21h-37l-11-35Zm61 72-11 35h-37l30 21-11 35 29-21 30 21-12-35 30-21h-37Zm-123 10-11 35h-37l30 22-11 35 29-22 30 22-11-35 29-22h-36zm59 130-11 35h-37l30 21-11 35 29-21 30 21-11-35 29-21h-36z"/><path fill="#d80027" d="M32 0v32H0v64h32v160h64V96h160V32H96V0Zm96 128 128 128v-31l-97-97zm251 201-5 18h-19l15 10-6 18 15-11 15 11-5-18 14-10h-18Zm-59-129-5 17h-19l15 11-6 17 15-11 15 11-6-17 15-11h-18l-6-17zm123-11-6 18h-18l15 11-6 17 15-11 15 11-6-17 15-11h-18l-6-18zm-61-72-6 17h-18l15 11-6 17 15-10 15 10-6-17 15-11h-18z"/>',
  on: '<path fill="#d80027" d="M0 0v512h144l112-64 112 64h144V0H368L256 64 144 0Z"/><path fill="#eee" d="M144 0h224v512H144Z"/><path fill="#d80027" d="m301 289 44-22-22-11v-22l-45 22 23-44h-23l-22-34-22 33h-23l23 45-45-22v22l-22 11 45 22-12 23h45v33h22v-33h45z"/>',
  cr: '<path fill="#0052b4" d="M0 0h512v89l-66.3 167.5L512 423v89H0v-89l69.7-167.3L0 89z"/><path fill="#eee" d="M0 89h512v78l-39.7 91.1L512 345v78H0v-78l36.3-85.6L0 167z"/><path fill="#d80027" d="M0 167h512v178H0z"/>',
  in: '<path fill="#eee" d="m0 160 256-32 256 32v192l-256 32L0 352z"/><path fill="#ff9811" d="M0 0h512v160H0Z"/><path fill="#6da544" d="M0 352h512v160H0Z"/><circle cx="256" cy="256" r="72" fill="#0052b4"/><circle cx="256" cy="256" r="48" fill="#eee"/><circle cx="256" cy="256" r="24" fill="#0052b4"/>',
  za: '<path fill="#eee" d="m0 0 192 256L0 512h47l465-189v-34l-32-33 32-33v-34L47 0Z"/><path fill="#333" d="M0 142v228l140-114z"/><path fill="#ffda44" d="M192 256 0 95v47l114 114L0 370v47z"/><path fill="#6da544" d="M512 223H223L0 0v94l161 162L0 418v94l223-223h289z"/><path fill="#d80027" d="M512 0H47l189 189h276z"/><path fill="#0052b4" d="M512 512H47l189-189h276z"/>'
};
const vlag = (r, soort = '') => (VLAGGEN[r] ? `<svg class="vlag ${soort}" viewBox="0 0 512 512" aria-hidden="true">${VLAGGEN[r]}</svg>` : '');
