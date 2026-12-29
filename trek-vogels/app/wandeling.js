// De wandeling op Spotten: iemand loopt door de polder, stopt, pakt de verrekijker en krijgt een vogel scherp in beeld.
// Alles wordt elk beeld opnieuw getekend. Maten in eenheden: het doek is altijd 300 hoog, de breedte volgt het scherm.
'use strict';
const WANDEL = (() => {
  const H = 300,
    PAD_Y = 251, // hier staan de voeten
    PAS = 50, // zoveel grond schuift er langs per twee stappen
    DAG = PAS * 3.5, // van vogel naar vogel
    LOOP = DAG / PAS + 0.75, // seconden lopen, met rustig aan- en uitlopen
    T = {
      hef: LOOP + 0.05,
      open: LOOP + 0.55,
      scherp: LOOP + 1.25,
      naam: LOOP + 2.15,
      dicht: LOOP + 4.9,
      weg: LOOP + 5.1,
      zak: LOOP + 5.25,
      eind: LOOP + 5.95
    };
  const S = Math.sin,
    C = Math.cos,
    PI = Math.PI,
    mix = (a, b, t) => a + (b - a) * t,
    k01 = t => (t < 0 ? 0 : t > 1 ? 1 : t),
    glad = t => ((t = k01(t)), t * t * (3 - 2 * t)),
    veer = t => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-6.5 * t) * C(9 * t)), // schiet een klein beetje door
    toeval = z => () => {
      z = (z + 0x6d2b79f5) | 0;
      let t = Math.imul(z ^ (z >>> 15), 1 | z);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  const KLEUR = {
    licht: {
      lucht: ['#c4dacb', '#eef1df'],
      bol: '#fffbe6',
      gloed: '255,251,230',
      wolk: '255,255,255',
      wa: 0.75,
      ver: ['#b3c9ac', '#a3bd9b'],
      wei: ['#9dbb84', '#88ab6f'],
      wei2: ['#7fa565', '#6d9655'],
      water: ['#c9dfd8', '#a9c9c1'],
      gras: ['#689350', '#527d40'],
      pad: ['#e0cba0', '#cdb485'],
      steen: '#b59b6c',
      voor: ['#4a7539', '#345a2b'],
      riet: ['#8d8f4d', '#6b7a3e', '#a89a5c'],
      pluim: '#8a6845',
      hout: ['#8b7257', '#6b553f'],
      blad: ['#7da35c', '#5f8a47', '#48713a'],
      huis: ['#e9e0cb', '#a8684a'],
      stip: '#fffdf4',
      rand: '#234a33',
      bij: 0
    },
    donker: {
      lucht: ['#15302a', '#436552'],
      bol: '#f5efd6',
      gloed: '245,239,214',
      wolk: '190,214,196',
      wa: 0.16,
      ver: ['#36574a', '#2f4d3f'],
      wei: ['#2d4c38', '#26422f'],
      wei2: ['#25422d', '#1e3826'],
      water: ['#54786a', '#38594d'],
      gras: ['#21402a', '#193221'],
      pad: ['#8a7f5c', '#6c6447'],
      steen: '#544d36',
      voor: ['#152c1d', '#0f2116'],
      riet: ['#4f5a35', '#3f4e30', '#5d5f3b'],
      pluim: '#4d4029',
      hout: ['#574a39', '#43392c'],
      blad: ['#365a3a', '#294a2f', '#1f3b26'],
      huis: ['#6f7560', '#4f3a2d'],
      stip: '#f3ecd2',
      rand: '#10251a',
      bij: 0.16
    }
  };
  let doek,
    c,
    W = 340,
    s = 1,
    P = KLEUR.licht,
    thema = '',
    plaatjes = {},
    tijd = 1.7,
    vorig = 0,
    bezig = false,
    kijker = null,
    dagdeel = 0;
  const vogels = {},
    RICHT = {
      ijsvogel: [0.46, 0.4],
      baardman: [0.4, 0.34],
      boomklever: [0.44, 0.5],
      grotebontespecht: [0.48, 0.37],
      boomkruiper: [0.55, 0.27],
      meerkoet: [0.42, 0.48],
      wildeeend: [0.42, 0.44],
      grutto: [0.5, 0.35],
      kievit: [0.52, 0.35],
      wulp: [0.55, 0.35],
      blauwborst: [0.42, 0.36],
      kiekendief: [0.45, 0.35],
      lepelaar: [0.42, 0.35],
      watersnip: [0.45, 0.44],
      ooievaar: [0.42, 0.35],
      kluut: [0.42, 0.34],
      rosse: [0.42, 0.36],
      bontbek: [0.44, 0.44],
      strandloper: [0.44, 0.44],
      visdief: [0.46, 0.48],
      leeuwerik: [0.375, 0.4],
      kraanvogel: [0.42, 0.34],
      kemphaan: [0.42, 0.36],
      steltkluut: [0.42, 0.34],
      buizerd: [0.4, 0.32],
      torenvalk: [0.4, 0.32],
      sperwer: [0.4, 0.33],
      slechtvalk: [0.4, 0.32],
      visarend: [0.4, 0.32],
      kerkuil: [0.4, 0.32],
      bosuil: [0.4, 0.32],
      steenuil: [0.42, 0.38],
      ransuil: [0.4, 0.32],
      oehoe: [0.4, 0.32],
      knobbelzwaan: [0.42, 0.4],
      grauwegans: [0.42, 0.4],
      nijlgans: [0.42, 0.4],
      kuifeend: [0.42, 0.42],
      aalscholver: [0.4, 0.32],
      rietgors: [0.42, 0.36],
      karekiet: [0.42, 0.38],
      fitis: [0.42, 0.38],
      kuifmees: [0.42, 0.32],
      zwartemees: [0.42, 0.36],
      kokmeeuw: [0.4, 0.46],
      zilvermeeuw: [0.4, 0.44],
      gierzwaluw: [0.44, 0.34],
      huiszwaluw: [0.42, 0.38],
      parkiet: [0.4, 0.34],
      zwartespecht: [0.46, 0.28],
      groenespecht: [0.46, 0.28],
      koekoek: [0.4, 0.3],
      havik: [0.4, 0.3],
      vuurgoudhaan: [0.42, 0.32],
      ringmus: [0.4, 0.32],
      kneu: [0.4, 0.32],
      grasmus: [0.4, 0.32],
      gekraagderoodstaart: [0.4, 0.32],
      nachtegaal: [0.4, 0.32],
      kramsvogel: [0.4, 0.32],
      koperwiek: [0.4, 0.32],
      grotelijster: [0.4, 0.32],
      pestvogel: [0.4, 0.32],
      keep: [0.4, 0.32],
      wielewaal: [0.4, 0.32],
      appelvink: [0.4, 0.32],
      kruisbek: [0.4, 0.32],
      bontevliegenvanger: [0.4, 0.32],
      grauwevliegenvanger: [0.4, 0.32],
      fazant: [0.42, 0.42],
      patrijs: [0.44, 0.42],
      kwartel: [0.44, 0.46],
      gelekwikstaart: [0.4, 0.32],
      graspieper: [0.4, 0.32],
      smient: [0.42, 0.42],
      tafeleend: [0.42, 0.42],
      pijlstaart: [0.42, 0.38],
      krakeend: [0.42, 0.42],
      bergeend: [0.42, 0.4],
      glanskop: [0.42, 0.34],
      matkop: [0.42, 0.34],
      holenduif: [0.42, 0.34],
      roek: [0.4, 0.32],
      boompieper: [0.4, 0.34],
      kolgans: [0.42, 0.36],
      brandgans: [0.42, 0.36],
      rotgans: [0.42, 0.36],
      toendrarietgans: [0.42, 0.36],
      canadesegans: [0.42, 0.34],
      oeverzwaluw: [0.42, 0.34],
      zwarteroodstaart: [0.42, 0.34],
      tuinfluiter: [0.42, 0.34],
      rietzanger: [0.42, 0.34],
      grotegelekwikstaart: [0.4, 0.32],
      stormmeeuw: [0.42, 0.44],
      kleinemantelmeeuw: [0.42, 0.44],
      grotemantelmeeuw: [0.42, 0.44],
      grotestern: [0.42, 0.48],
      zwartestern: [0.42, 0.48],
      spotvogel: [0.42, 0.38],
      bosrietzanger: [0.42, 0.38],
      boomvalk: [0.4, 0.32],
      grotezilverreiger: [0.42, 0.4],
      dwergstern: [0.42, 0.48],
      nonnetje: [0.42, 0.42],
      grotezaagbek: [0.42, 0.42],
      brilduiker: [0.42, 0.42],
      topper: [0.42, 0.42],
      dodaars: [0.42, 0.5],
      witgat: [0.45, 0.45],
      oeverloper: [0.48, 0.45],
      groenpootruiter: [0.42, 0.45],
      kleineplevier: [0.45, 0.5],
      regenwulp: [0.5, 0.45],
      roerdomp: [0.42, 0.42],
      purperreiger: [0.42, 0.38],
      waterral: [0.45, 0.45],
      snor: [0.42, 0.42],
      groterekarekiet: [0.42, 0.42],
      zeearend: [0.45, 0.4],
      blauwekiekendief: [0.45, 0.4],
      wespendief: [0.45, 0.4],
      rodewouw: [0.45, 0.4],
      velduil: [0.42, 0.42],
      steenloper: [0.42, 0.42],
      kanoet: [0.42, 0.42],
      drieteenstrandloper: [0.42, 0.42],
      zilverplevier: [0.42, 0.5],
      goudplevier: [0.42, 0.5],
      raaf: [0.42, 0.4],
      houtsnip: [0.42, 0.45],
      fluiter: [0.42, 0.4],
      kleinebontespecht: [0.55, 0.4],
      middelstebontespecht: [0.55, 0.4],
      bijeneter: [0.4, 0.42],
      hop: [0.4, 0.42],
      draaihals: [0.42, 0.42],
      zomertortel: [0.42, 0.42],
      grauweklauwier: [0.42, 0.42],
      eider: [0.4, 0.46],
      janvangent: [0.42, 0.44],
      zeekoet: [0.4, 0.46],
      alk: [0.4, 0.46],
      drieteenmeeuw: [0.42, 0.48],
      echtetapuit: [0.42, 0.42],
      boomleeuwerik: [0.42, 0.42],
      nachtzwaluw: [0.42, 0.5],
      klapekster: [0.42, 0.42],
      sprinkhaanzanger: [0.42, 0.42],
      kleinezwaan: [0.42, 0.42],
      wildezwaan: [0.42, 0.42],
      krooneend: [0.42, 0.46],
      zomertaling: [0.42, 0.46],
      geoordefuut: [0.42, 0.5],
      zwarteruiter: [0.42, 0.44],
      bosruiter: [0.42, 0.44],
      krombek: [0.42, 0.46],
      kleinestrandloper: [0.42, 0.46],
      strandplevier: [0.42, 0.48],
      zwartkopmeeuw: [0.42, 0.48],
      dwergmeeuw: [0.42, 0.48],
      geelpootmeeuw: [0.42, 0.48],
      noordsestern: [0.42, 0.48],
      grotejager: [0.42, 0.48],
      roodkeelduiker: [0.4, 0.36],
      kuifduiker: [0.42, 0.5],
      roodhalsfuut: [0.4, 0.38],
      middelstezaagbek: [0.42, 0.44],
      zwartezeeeend: [0.42, 0.42],
      kleinezilverreiger: [0.4, 0.34],
      koereiger: [0.42, 0.38],
      kwak: [0.42, 0.38],
      woudaap: [0.42, 0.38],
      zwarteooievaar: [0.42, 0.36],
      braamsluiper: [0.42, 0.42],
      cettiszanger: [0.42, 0.42],
      graszanger: [0.42, 0.42],
      buidelmees: [0.42, 0.42],
      kanarie: [0.42, 0.42],
      sneeuwgors: [0.42, 0.42],
      strandleeuwerik: [0.42, 0.42],
      frater: [0.42, 0.42],
      oeverpieper: [0.42, 0.42],
      barmsijs: [0.42, 0.42],
      zwartewouw: [0.4, 0.42],
      grauwekiekendief: [0.42, 0.42],
      ruigpootbuizerd: [0.4, 0.42],
      smelleken: [0.42, 0.42],
      roodpootvalk: [0.42, 0.42],
      porseleinhoen: [0.36, 0.42],
      kwartelkoning: [0.36, 0.42],
      bokje: [0.4, 0.46],
      waterpieper: [0.42, 0.42],
      beflijster: [0.42, 0.42],
      mandarijneend: [0.36, 0.44],
      ijseend: [0.36, 0.44],
      witoogeend: [0.36, 0.44],
      kleinerietgans: [0.36, 0.4],
      roodhalsgans: [0.36, 0.4],
      stormvogel: [0.36, 0.44],
      kleinejager: [0.38, 0.44],
      grotezeeeend: [0.36, 0.44],
      parelduiker: [0.36, 0.42],
      paarsestrandloper: [0.4, 0.42],
      bladkoning: [0.42, 0.42],
      roodmus: [0.42, 0.42],
      roodkopklauwier: [0.42, 0.42],
      grauwegors: [0.42, 0.42],
      ortolaan: [0.42, 0.42],
      zwartezwaan: [0.42, 0.4],
      indischegans: [0.42, 0.4],
      flamingo: [0.42, 0.4],
      alexanderparkiet: [0.42, 0.42],
      stekelstaart: [0.42, 0.42],
      witwangstern: [0.42, 0.5],
      witvleugelstern: [0.42, 0.5],
      reuzenstern: [0.42, 0.5],
      lachstern: [0.42, 0.5],
      grauwefranjepoot: [0.42, 0.45],
      papegaaiduiker: [0.42, 0.45],
      kleinealk: [0.42, 0.45],
      ijsduiker: [0.42, 0.45],
      middelstejager: [0.42, 0.45],
      rossefranjepoot: [0.42, 0.4],
      grotepieper: [0.42, 0.42],
      duinpieper: [0.42, 0.42],
      roodkeelpieper: [0.42, 0.42],
      citroenkwikstaart: [0.42, 0.42],
      rozespreeuw: [0.42, 0.42],
      korhoen: [0.44, 0.46],
      bontekraai: [0.42, 0.42],
      slangenarend: [0.44, 0.42],
      griel: [0.44, 0.42],
      morinelplevier: [0.44, 0.44],
      waterspreeuw: [0.42, 0.46],
      krekelzanger: [0.42, 0.42],
      orpheusspotvogel: [0.42, 0.42],
      sperwergrasmus: [0.42, 0.42],
      iberischetjiftjaf: [0.42, 0.42],
      dwerggans: [0.44, 0.46],
      sneeuwgans: [0.44, 0.46],
      taigarietgans: [0.44, 0.46],
      pontischemeeuw: [0.44, 0.44],
      amerikaansesmient: [0.46, 0.5],
      humesbladkoning: [0.46, 0.5],
      pallasboszanger: [0.46, 0.5],
      grauwefitis: [0.46, 0.5],
      taigaboomkruiper: [0.6, 0.5],
      kleinebarmsijs: [0.46, 0.5],
      noordsepijlstormvogel: [0.46, 0.56],
      stormvogeltje: [0.46, 0.56],
      vaalstormvogeltje: [0.46, 0.56],
      valepijlstormvogel: [0.46, 0.56],
      grauwepijlstormvogel: [0.46, 0.56],
      dwerggors: [0.46, 0.5],
      bosgors: [0.46, 0.5],
      ijsgors: [0.46, 0.5],
      siberischeboompieper: [0.46, 0.5],
      waterrietzanger: [0.46, 0.5],
      kleinwaterhoen: [0.46, 0.44],
      kleinstwaterhoen: [0.46, 0.44],
      temmincksstrandloper: [0.48, 0.5],
      steppekiekendief: [0.5, 0.46],
      kleinstejager: [0.48, 0.5],
      alpengierzwaluw: [0.5, 0.46],
      valegierzwaluw: [0.5, 0.46],
      rotsduif: [0.44, 0.48],
      monniksparkiet: [0.4, 0.48],
      bruinkopdiksnavelmees: [0.46, 0.5]
    }; // welk punt van het beeld midden in de kijker komt

  /* ---------- plaatjes: één keer tekenen, daarna alleen neerzetten ---------- */
  function plaat(naam, w, h, teken) {
    const q = plaatjes[naam];
    if (q) return q;
    const k = document.createElement('canvas');
    k.width = Math.ceil(w * s);
    k.height = Math.ceil(h * s);
    const d = k.getContext('2d');
    d.scale(s, s);
    teken(d);
    return (plaatjes[naam] = { k, w, h });
  }
  const zet = (p, x, y) => c.drawImage(p.k, x, y, p.w, p.h);
  function dotten(d, R, x, y, rx, ry, n, kl, g) {
    for (let i = 0; i < n; i++) {
      const a = R() * PI * 2,
        r = Math.sqrt(R()),
        px = x + C(a) * r * rx,
        py = y + S(a) * r * ry,
        licht = k01(0.5 - (px - x) / rx / 3 - (py - y) / ry / 1.7 + (R() - 0.5) * 0.5);
      d.fillStyle = kl[licht > 0.66 ? 0 : licht > 0.33 ? 1 : 2];
      d.beginPath();
      d.ellipse(px, py, g * (0.7 + R() * 0.7), g * (0.4 + R() * 0.35), R() * PI, 0, 7);
      d.fill();
    }
  }
  // een volle loofboom
  const boom = z =>
    plaat('boom' + z, 90, 110, d => {
      const R = toeval(z * 91 + 5);
      d.strokeStyle = P.hout[1];
      d.lineCap = 'round';
      for (const [x, y, w] of [
        [45, 58, 6],
        [30, 52, 3],
        [61, 48, 3]
      ]) {
        d.lineWidth = w;
        d.beginPath();
        d.moveTo(45, 110);
        d.quadraticCurveTo(45, 82, x, y);
        d.stroke();
      }
      const bol = [
        [45, 34, 26, 22],
        [26, 48, 19, 16],
        [64, 46, 20, 17],
        [45, 55, 27, 14]
      ];
      for (const b of bol) dotten(d, R, ...b, 40, [P.blad[2], P.blad[2], P.blad[2]], 4.2);
      for (const b of bol) dotten(d, R, ...b, 150, P.blad, 2.3);
    });
  // een knotwilg: dikke stam, dunne takken als een pruik
  const wilg = z =>
    plaat('wilg' + z, 70, 84, d => {
      const R = toeval(z * 57 + 3);
      d.fillStyle = P.hout[1];
      d.beginPath();
      d.moveTo(28, 84);
      d.quadraticCurveTo(31, 62, 28, 46);
      d.quadraticCurveTo(35, 38, 43, 46);
      d.quadraticCurveTo(39, 64, 43, 84);
      d.fill();
      d.strokeStyle = P.hout[0];
      d.lineWidth = 0.8;
      for (let i = 0; i < 6; i++) {
        d.beginPath();
        d.moveTo(30.5 + i * 1.9, 82);
        d.quadraticCurveTo(32 + i * 1.3, 64, 30.5 + i * 2, 49);
        d.stroke();
      }
      d.lineCap = 'round';
      for (let i = 0; i < 46; i++) {
        const a = -PI / 2 + (R() - 0.5) * 2.7,
          l = 20 + R() * 15,
          x = 35.5 + (R() - 0.5) * 9,
          y = 46,
          ex = x + C(a) * l * 0.95,
          ey = y + S(a) * l + 3;
        d.strokeStyle = P.hout[0];
        d.lineWidth = 0.9;
        d.beginPath();
        d.moveTo(x, y);
        d.quadraticCurveTo(x + C(a) * l * 0.3, y + S(a) * l * 0.8, ex, ey);
        d.stroke();
        for (let j = 0; j < 7; j++) {
          const t = 0.35 + R() * 0.7;
          d.fillStyle = P.blad[(R() * 3) | 0];
          d.beginPath();
          d.ellipse(mix(x, ex, t) + (R() - 0.5) * 4, mix(y, ey, t) + (R() - 0.5) * 4 - 2 * S(t * PI), 2.6, 1.1, a + (R() - 0.5), 0, 7);
          d.fill();
        }
      }
    });
  // een pol gras of riet, in een paar standen zodat hij kan wiegen
  function pol(z, hoog, kl, n, pluim) {
    return plaat(`pol${z}-${hoog}-${pluim ? 1 : 0}-${kl[0]}`, hoog * 1.1, hoog + 4, d => {
      const R = toeval(z * 31 + hoog);
      d.lineCap = 'round';
      for (let i = 0; i < n; i++) {
        const x = hoog * (0.28 + R() * 0.54),
          l = hoog * (0.5 + R() * 0.5),
          b = (R() - 0.42) * hoog * 0.42;
        d.strokeStyle = kl[(R() * kl.length) | 0];
        d.lineWidth = pluim ? 0.9 + R() * 0.7 : 1.1 + R();
        d.beginPath();
        d.moveTo(x, hoog + 4);
        d.quadraticCurveTo(x + b * 0.15, hoog + 4 - l * 0.6, x + b * 0.7, hoog + 4 - l);
        d.stroke();
        if (pluim && i % 3 === 0) {
          d.fillStyle = P.pluim;
          for (let j = 0; j < 9; j++) {
            d.beginPath();
            d.ellipse(x + b * 0.7 - j * 0.12 * Math.sign(b || 1) + (R() - 0.5) * 2, hoog + 5 - l + j * 1.1, 1.5, 0.8, 1.2, 0, 7);
            d.fill();
          }
        }
      }
    });
  }

  /* ---------- landschap ---------- */
  const golf = (x, z) => S(x * 0.011 + z) * 5 + S(x * 0.023 + z * 2.1) * 3;
  function strook(y, hoog, kl, sch, z) {
    const g = c.createLinearGradient(0, y - 10, 0, y + hoog);
    g.addColorStop(0, kl[0]);
    g.addColorStop(1, kl[1]);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-2, y + hoog);
    for (let x = -2; x <= W + 14; x += 12) c.lineTo(x, y + golf(x + sch, z));
    c.lineTo(W + 14, y + hoog);
    c.fill();
  }
  // zet dingen vast op de wereld: elk vak van een laag krijgt een eigen, steeds dezelfde inhoud
  function vakken(sch, breed, extra, doe) {
    for (let i = Math.floor((sch - extra) / breed); i * breed < sch + W + extra; i++) doe(i, i * breed - sch, toeval(i * 7919 + breed));
  }
  function molen(x, y, t) {
    c.fillStyle = P.huis[1];
    c.beginPath();
    c.moveTo(x - 7, y);
    c.lineTo(x - 4, y - 25);
    c.lineTo(x + 4, y - 25);
    c.lineTo(x + 7, y);
    c.fill();
    c.fillStyle = P.hout[1];
    c.beginPath();
    c.ellipse(x, y - 25, 5, 4.4, 0, PI, 0);
    c.fill();
    c.fillRect(x - 9, y - 11, 18, 1.2);
    c.fillStyle = P.huis[0];
    c.fillRect(x - 1.3, y - 20, 2.6, 3.4);
    c.save();
    c.translate(x, y - 26);
    c.rotate(t * 0.42);
    c.lineWidth = 0.9;
    c.strokeStyle = P.hout[1];
    c.fillStyle = P.huis[0];
    for (let i = 0; i < 4; i++) {
      c.rotate(PI / 2);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -22);
      c.stroke();
      c.globalAlpha = 0.8;
      c.fillRect(0.4, -21.5, 3.6, 16);
      c.globalAlpha = 1;
    }
    c.restore();
  }
  function landschap(af, t) {
    const g = c.createLinearGradient(0, 0, 0, 190);
    g.addColorStop(0, P.lucht[0]);
    g.addColorStop(1, P.lucht[1]);
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    const bx = W * 0.2,
      by = 58,
      z = c.createRadialGradient(bx, by, 0, bx, by, 95);
    z.addColorStop(0, `rgba(${P.gloed},.75)`);
    z.addColorStop(0.2, `rgba(${P.gloed},.3)`);
    z.addColorStop(0.5, `rgba(${P.gloed},.09)`);
    z.addColorStop(0.75, `rgba(${P.gloed},.025)`);
    z.addColorStop(1, `rgba(${P.gloed},0)`);
    c.fillStyle = z;
    c.fillRect(0, 0, W, 190);
    c.fillStyle = P.bol;
    c.beginPath();
    c.arc(bx, by, 14, 0, 7);
    c.fill();
    const wolk = plaat('wolk', 130, 62, d => {
      for (const [x, y, r] of [
        [30, 30, 15],
        [50, 22, 20],
        [74, 25, 18],
        [97, 31, 13],
        [62, 32, 20]
      ]) {
        const q = d.createRadialGradient(x, y - 3, r * 0.2, x, y, r);
        q.addColorStop(0, `rgba(${P.wolk},${P.wa})`);
        q.addColorStop(0.6, `rgba(${P.wolk},${P.wa * 0.55})`);
        q.addColorStop(1, `rgba(${P.wolk},0)`);
        d.fillStyle = q;
        d.fillRect(x - r, y - r, r * 2, r * 2);
      }
    });
    vakken(af * 0.05 + t * 1.6, 170, 140, (i, x, R) => zet(wolk, x + R() * 50, 18 + R() * 58));
    // een sliert vogels, ver weg
    c.fillStyle = P.rand;
    const vx = ((t * 13) % (W + 260)) - 60;
    c.globalAlpha = 0.42;
    for (let i = 0; i < 7; i++) {
      const r = i < 4 ? i : i - 3,
        k = i < 4 ? 1 : -1;
      tekenVogel(c, vx - r * 11, 66 + k * r * 4.5 - vx * 0.05 + S(t * 0.9 + i) * 1.3, 4.2, t * 9 + i * 1.7, 0.75 + 0.25 * S(t * 0.6 + i), -0.05);
    }
    c.globalAlpha = 1;
    // verre bomenrij met een molen
    const a1 = af * 0.12;
    vakken(a1, 11, 30, (i, x, R) => {
      const r = 7 + R() * 8;
      c.fillStyle = P.ver[R() > 0.5 ? 0 : 1];
      if (R() < 0.86) {
        c.beginPath();
        c.ellipse(x, 178 + golf(x + a1, 1) * 0.6, r, r * (0.75 + R() * 0.5), 0, 0, 7);
        c.fill();
      }
    });
    strook(180, 60, P.wei, a1, 1);
    if (D.land === 'n') vakken(a1, 260, 60, (i, x) => molen(x + 205, 184 + golf(x + 205 + a1, 1), t + i));
    const a2 = af * 0.36;
    vakken(a2, 74, 90, (i, x, R) => {
      const w = R() < 0.6,
        p = w ? wilg((i & 3) + 1) : boom((i & 1) + 1),
        m = 0.62 + R() * 0.16;
      if (R() < 0.8) c.drawImage(p.k, x + R() * 34, 207 + golf(x + 20 + a2, 3) * 0.5 - p.h * m, p.w * m, p.h * m);
    });
    strook(202, 60, P.wei2, a2, 3);
    // sloot
    const w = c.createLinearGradient(0, 216, 0, 232);
    w.addColorStop(0, P.water[1]);
    w.addColorStop(1, P.water[0]);
    c.fillStyle = w;
    c.fillRect(0, 217, W, 18);
    const a3 = af * 0.62;
    c.strokeStyle = P.stip;
    c.lineWidth = 0.8;
    c.lineCap = 'round';
    vakken(a3, 23, 20, (i, x, R) => {
      const y = 220 + R() * 9;
      c.globalAlpha = 0.18 + 0.28 * (0.5 + 0.5 * S(t * 1.3 + i * 2.2));
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 5 + R() * 9, y);
      c.stroke();
    });
    c.globalAlpha = 1;
    vakken(a3, 44, 60, (i, x, R) => {
      if (R() < 0.62) wieg(pol((i & 3) + 1, 34, P.riet, 15, true), x, 241, t, i, 0.05);
    });
  }
  function wieg(p, x, y, t, i, kr) {
    c.save();
    c.translate(x + p.w / 2, y);
    c.transform(1, 0, (S(t * 1.1 + i * 1.3) * 0.7 + S(t * 2.3 + i) * 0.3) * kr, 1, 0, 0);
    c.drawImage(p.k, -p.w / 2, -p.h, p.w, p.h);
    c.restore();
  }
  function pad(af, voetX) {
    strook(236, 70, P.gras, af, 5);
    const a = af,
      g = c.createLinearGradient(0, 243, 0, 262);
    g.addColorStop(0, P.pad[0]);
    g.addColorStop(1, P.pad[1]);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-2, 262);
    for (let x = -2; x <= W + 14; x += 9) c.lineTo(x, 244 + S((x + a) * 0.05) * 0.8 + S((x + a) * 0.13) * 0.5);
    for (let x = W + 14; x >= -10; x -= 9) c.lineTo(x, 260 + S((x + a) * 0.06 + 2) * 1.1 + S((x + a) * 0.17) * 0.5);
    c.fill();
    c.fillStyle = P.steen;
    vakken(a, 17, 10, (i, x, R) => {
      c.globalAlpha = 0.5;
      c.beginPath();
      c.ellipse(x + R() * 14, 247 + R() * 11, 0.8 + R() * 1.3, 0.5 + R() * 0.5, 0, 0, 7);
      c.fill();
    });
    // de route die al gelopen is
    c.fillStyle = P.stip;
    vakken(a, 12.5, 10, (i, x) => {
      const d = voetX - 9 - x;
      if (d < 0) return;
      c.globalAlpha = 0.92 * k01(d / 10) * k01((x + 8) / 30);
      c.beginPath();
      c.ellipse(x, 254.5, 2.5 * veer(d / 22), 1.5 * veer(d / 22), 0, 0, 7);
      c.fill();
    });
    c.globalAlpha = 1;
  }
  function voorgrond(af, t) {
    vakken(af * 1.25, 21, 40, (i, x, R) => wieg(pol((i & 3) + 5, 22, P.voor, 13, false), x + R() * 9, 281 + golf(x + af * 1.25, 8), t, i, 0.09));
    strook(270, 40, P.voor, af * 1.25, 8);
    vakken(af * 1.55, 128, 70, (i, x, R) => wieg(pol((i & 1) + 9, 58, [P.voor[1], P.voor[0]], 16, true), x + R() * 40, 306, t, i, 0.06));
  }

  /* ---------- waar de vogel zit ---------- */
  const zitY = soort => (soort === 'plas' ? 235 : soort === 'riet' ? 171 : soort === 'paal' ? 196 : 168);
  function zitplek(soort, x, t) {
    if (soort === 'plas') {
      wieg(pol(3, 58, P.riet, 18, true), x + 40, 240, t, 1, 0.03);
      const g = c.createLinearGradient(0, 228, 0, 247);
      g.addColorStop(0, P.water[1]);
      g.addColorStop(1, P.water[0]);
      c.fillStyle = g;
      c.beginPath();
      c.ellipse(x + 4, 238, 58, 8.5, 0, 0, 7);
      c.fill();
      c.strokeStyle = P.water[0];
      c.lineWidth = 0.9;
      c.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const u = (t * 0.22 + i / 4) % 1;
        c.globalAlpha = S(PI * u) * 0.8;
        c.beginPath();
        c.ellipse(x + 2, 237, 14 + u * 34, 2 + u * 4.4, 0, 0.15, PI - 0.15);
        c.stroke();
      }
      c.globalAlpha = 1;
      wieg(pol(2, 40, P.riet, 14, true), x - 56, 244, t, 4, 0.04);
    } else if (soort === 'riet') {
      wieg(pol(3, 62, P.riet, 20, true), x - 44, 246, t, 1, 0.03);
      c.strokeStyle = P.riet[1];
      c.lineCap = 'round';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + 12, 246);
      c.quadraticCurveTo(x + 9, 200, x - 7, 171);
      c.stroke();
      wieg(pol(2, 48, P.riet, 16, true), x - 6, 247, t, 4, 0.04);
    } else if (soort === 'paal') {
      c.lineCap = 'round';
      for (const [dx, h] of [
        [0, 50],
        [46, 46],
        [92, 48]
      ]) {
        c.fillStyle = P.hout[1];
        c.beginPath();
        c.moveTo(x + dx - 3.4, 246);
        c.lineTo(x + dx - 3, 246 - h);
        c.quadraticCurveTo(x + dx, 243 - h, x + dx + 3, 246 - h);
        c.lineTo(x + dx + 3.4, 246);
        c.fill();
        c.fillStyle = P.hout[0];
        c.fillRect(x + dx - 2.2, 249 - h, 2, h - 6);
      }
      c.strokeStyle = P.hout[0];
      c.lineWidth = 2.6;
      for (const y of [210, 225]) {
        c.beginPath();
        c.moveTo(x - 3, y);
        c.quadraticCurveTo(x + 46, y + 3, x + 95, y);
        c.stroke();
      }
    } else {
      c.strokeStyle = P.hout[1];
      c.lineCap = 'round';
      for (const [w, ...p] of [
        [9, x + 38, 246, x + 34, 205, x + 38, 150],
        [4, x + 36, 196, x + 20, 184, x - 3, 172],
        [1.8, x + 8, 177, x - 4, 170, x - 13, 169]
      ]) {
        c.lineWidth = w;
        c.beginPath();
        c.moveTo(p[0], p[1]);
        c.quadraticCurveTo(p[2], p[3], p[4], p[5]);
        c.stroke();
      }
      const kruin = plaat('kruin', 108, 92, d => {
        const R = toeval(77),
          bol = [
            [52, 34, 34, 25],
            [82, 50, 22, 21],
            [28, 44, 20, 15],
            [62, 60, 26, 14]
          ];
        for (const b of bol) dotten(d, R, ...b, 60, [P.blad[2], P.blad[2], P.blad[2]], 4.4);
        for (const b of bol) dotten(d, R, ...b, 190, P.blad, 2.5);
      });
      zet(kruin, x - 14, 82);
    }
  }
  // een zwemmende of wadende vogel op afstand
  function kleinWater(p, vlek, t, kijk) {
    const hals = (kl, b, d) => ((c.strokeStyle = kl), (c.lineWidth = b), (c.lineCap = 'round'), c.stroke(new Path2D(d)));
    if (p.t === 'heron') {
      hals(p.lg, 0.9, 'M0.6 -9V4M3 -9V4');
      vlek(p.wg, 2.4, -11.5, 6.4, 3.3, 0.36);
      vlek(p.bk, 0.6, -12.6, 4.6, 2.2, 0.3);
      hals(p.nk || p.hd, 2, 'M-2.4 -12.5C-5.4 -16 -0.6 -19 -3 -23');
      c.translate(kijk, 0);
      hals(p.bi, 1.3, 'M-4 -23.2L-10 -21.8');
      vlek(p.hd, -3.2, -23.6, 2, 1.5, -0.1);
      hals('#26282e', 0.8, 'M-3.4 -24.8Q0 -24.8 2 -22.4');
      return vlek('#111', -3.8, -23.7, 0.4, 0.4, 0);
    }
    c.translate(0, 3 + S(t * 1.6) * 0.35);
    c.beginPath();
    c.rect(-20, -20, 40, 21.5); // wat onder water zit, zie je niet
    c.clip();
    vlek(p.be, 1.6, -0.6, 8, 4.2, -0.06);
    vlek(p.br, -4, -0.8, 3.4, 3.9, 0.1);
    vlek(p.bk, 3, -2.8, 6.4, 2, 0.02);
    vlek(p.wg, 4.2, -1.8, 4, 1.4, 0.1);
    hals(p.hd, 2.6, 'M-4.8 -3L-5 -8');
    c.translate(kijk, 0);
    hals(p.bi, 1.5, `M-7 -8.6L${-8.4 - (p.bl || 14) / 11} -7.9`);
    vlek(p.hd, -5.4, -9, 2.7, 2.4, 0);
    vlek('#111', -6.2, -9.5, 0.5, 0.5, 0);
  }
  // de vogel op afstand: klein, in zijn eigen kleuren
  function klein(v, x, y, t) {
    const p = v.p || {},
      wip = S(t * 2.1) > 0.93 ? S(t * 26) * 0.12 : 0,
      kijk = S(t * 0.9) > 0.55 ? 0.8 : 0;
    c.save();
    c.translate(x, y - 6);
    c.scale(1.35, 1.35);
    const vlek = (kl, ...e) => ((c.fillStyle = kl || '#6b5a45'), c.beginPath(), c.ellipse(...e, 0, 7), c.fill());
    c.save();
    c.rotate(wip);
    if (p.tl) vlek(p.tl, 6.4, 3.4, 5, 1.2, 0.75);
    c.restore();
    if (p.t === 'duck' || p.t === 'heron') {
      kleinWater(p, vlek, t, kijk);
      return c.restore();
    }
    vlek(p.br, -0.3, 0.2, 4.3, 5, 0.5);
    vlek(p.wg, 1.8, 0.4, 2.6, 4.9, -0.62);
    vlek(p.hd, -2.7 + kijk, -4.6, 2.9, 2.7, 0);
    c.fillStyle = p.bi || '#333';
    c.beginPath();
    c.moveTo(-5.2 + kijk, -5.4);
    c.lineTo(-8.6 + kijk, -4.1);
    c.lineTo(-5 + kijk, -3.6);
    c.fill();
    vlek('#111', -3.6 + kijk, -5, 0.55, 0.55, 0);
    c.restore();
  }

  /* ---------- de wandelaar ---------- */
  // één been: grond raken op de hiel, afrollen, afzetten op de tenen en doorzwaaien. q loopt van 0 tot 1 per twee stappen.
  function voet(q) {
    q -= Math.floor(q);
    const steun = 0.6,
      half = (PAS * steun) / 2,
      x = u => half - (u / steun) * 2 * half,
      teen = (u, th) => {
        const tx = x(u) + 9;
        return [tx - 9 * C(th) + 5 * S(th), -(5 * C(th) + 9 * S(th)), th];
      };
    if (q < 0.1) return [x(q), -5 - 1.2 * (1 - q / 0.1), -0.3 * (1 - glad(q / 0.1))];
    if (q < 0.38) return [x(q), -5, 0];
    if (q < steun) return teen(q, 0.85 * glad((q - 0.38) / 0.22) * ((q - 0.38) / 0.22));
    const u = (q - steun) / (1 - steun),
      [ax, ay, ath] = teen(steun, 0.85);
    return [mix(ax, half, glad(u) * 0.75 + u * 0.25), mix(ay, -6.2, u) - 4.5 * S(PI * u) * (1 - u * 0.5), mix(ath, -0.3, glad(u * 1.15))];
  }
  function knik(ax, ay, bx, by, l1, l2, kant) {
    let dx = bx - ax,
      dy = by - ay,
      d = Math.hypot(dx, dy);
    const m = l1 + l2 - 0.05;
    if (d > m) ((dx *= m / d), (dy *= m / d), (d = m));
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d),
      h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    return [ax + (dx * a) / d + (kant * dy * h) / d, ay + (dy * a) / d - (kant * dx * h) / d, ax + dx, ay + dy];
  }
  function lid(x1, y1, r1, x2, y2, r2, kl) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    c.fillStyle = kl;
    c.beginPath();
    c.arc(x1, y1, r1, a + PI / 2, a - PI / 2);
    c.arc(x2, y2, r2, a - PI / 2, a + PI / 2);
    c.fill();
  }
  const vorm = (kl, d) => ((c.fillStyle = kl), c.fill(new Path2D(d)));
  const lijn = (kl, w, d) => ((c.strokeStyle = kl), (c.lineWidth = w), (c.lineCap = 'round'), c.stroke(new Path2D(d)));
  const K = {
    jas: '#c96f2d',
    jasd: '#a95820',
    jasl: '#dd8a45',
    broek: '#5a5a40',
    broekd: '#454631',
    laars: '#6b4429',
    laarsd: '#4f311d',
    zool: '#2d2119',
    tas: '#33664a',
    tasd: '#264e38',
    tasl: '#477f5e',
    rol: '#d8c49a',
    muts: '#e2b04e',
    mutsd: '#c69235',
    sjaal: '#f2e7cc',
    huid: '#e0a981',
    huidd: '#c98f68',
    haar: '#53351f',
    kijk: '#26282b'
  };
  function been(q, w, hx, hy, ver) {
    const f = voet(q),
      st = ver ? 3.4 : -3,
      ex = mix(st, f[0], w),
      ey = mix(-5, f[1], w),
      th = f[2] * w;
    const [kx, ky, ax, ay] = knik(hx, hy, ex, ey, 23.5, 23.5, 1);
    const b = ver ? K.broekd : K.broek;
    lid(hx, hy, 6.6, kx, ky, 4.7, b);
    lid(kx, ky, 4.7, ax, ay - 2.5, 3.9, b);
    c.save();
    c.translate(ax, ay);
    c.rotate(th);
    vorm(ver ? K.laarsd : K.laars, 'M-3.9 -6.5L3.7 -6.5C3.8 -3 5 -1.2 8 -.4C10.6 .3 11.6 1.6 11.6 3.6L-4.6 3.6C-5 0 -4.4 -3 -3.9 -6.5Z');
    vorm(K.zool, 'M-4.8 3.2L11.7 3.2C11.8 4.4 11.4 5 10.6 5L-3.9 5C-4.6 5 -4.9 4.2 -4.8 3.2Z');
    if (!ver) lijn(K.rol, 0.8, 'M1.4 -4.6L4 -3.6M2.6 -2.8L5.2 -1.6M4.5 -1.2L6.8 -.2');
    vorm(ver ? K.jasd : K.sjaal, 'M-4.4 -8.2L4.2 -8.2L4.1 -5.8L-4.3 -5.8Z');
    c.restore();
  }
  function wandelaar(x, y, fase, w, hef, t) {
    const adem = S(t * 1.9) * (1 - w) * 0.35,
      op = C(fase * 4 * PI) * 1.3 * w, // hoogste punt als de benen elkaar passeren
      hy = -50.7 - op - (1 - w) * 0.7,
      helt = mix(0.015, 0.075, w) - 0.075 * hef,
      na = -C((fase - 0.09) * 4 * PI) * 1.2 * w, // de rugzak veert iets later mee
      zw = S(fase * 2 * PI);
    c.save();
    c.translate(x, y);
    c.scale(1.1, 1.1);
    c.fillStyle = 'rgba(20,30,15,.24)';
    c.beginPath();
    c.ellipse(2, 0.8, 19, 2.6, 0, 0, 7);
    c.fill();
    been(fase + 0.8, w, 0.6, hy, true);
    been(fase + 0.3, w, -0.4, hy, false);
    // bovenlijf draait om de heup
    c.save();
    c.translate(0, hy);
    c.rotate(helt);
    const sx = 1,
      sy = -33 - adem,
      kijkR = [16.5, -21.5 + na * 0.3], // verrekijker aan het koord op de borst
      kijkO = [17.6, -45.6],
      hh = glad(hef),
      kx = mix(kijkR[0], kijkO[0], hh) + S(hh * PI) * 4,
      ky = mix(kijkR[1], kijkO[1], hh),
      grijp = glad(hef * 2.4),
      arm = (k, ver) => {
        const a = zw * 0.56 * k * w + mix(0.05, -0.06, w),
          e = 0.3 + 0.08 * w + 0.4 * Math.max(0, zw * k) * w,
          hx0 = sx + S(a) * 14.5 + S(a + e) * 14,
          hy0 = sy + 3 + C(a) * 14.5 + C(a + e) * 14,
          hx = mix(hx0, kx - (ver ? -1.5 : 1.5), grijp),
          hyy = mix(hy0, ky + 1.6, grijp),
          [ex, ey, px, py] = knik(sx, sy + 3, hx, hyy, 14.5, 14.2, -1); // -1: de elleboog wijst naar achteren
        const kl = ver ? K.jasd : K.jas;
        lid(mix(ex, px, 0.8), mix(ey, py, 0.8), 2.6, px, py, 3, ver ? K.huidd : K.huid);
        lid(sx, sy + 3, 5.3, ex, ey, 4.2, kl);
        lid(ex, ey, 4.2, mix(ex, px, 0.72), mix(ey, py, 0.72), 3.4, kl);
        if (!ver) lijn(K.jasd, 1.1, `M${sx - 3.4} ${sy + 7}Q${mix(sx, ex, 0.6) - 3} ${mix(sy, ey, 0.6) + 3} ${ex - 2.6} ${ey + 2}`);
        lid(mix(ex, px, 0.66), mix(ey, py, 0.66), 3.6, mix(ex, px, 0.74), mix(ey, py, 0.74), 3.5, ver ? K.broekd : K.jasl);
      };
    arm(-1, true);
    // rugzak
    c.save();
    c.translate(-7, -17 + na);
    c.rotate(-0.04 + na * 0.012);
    vorm(K.rol, 'M-14 -23C-14 -27.5 1 -27.5 1 -23C1 -18.5 -14 -18.5 -14 -23Z');
    lijn(K.tasd, 1.5, 'M-9.6 -26.4L-9.6 -19.5M-3.4 -26.4L-3.4 -19.5');
    vorm(K.tas, 'M-15.5 -12C-16 -19.5 -11 -20.5 -5 -20.5C1 -20.5 3 -18 3 -12L3 9C3 13 0 14.5 -5 14.5C-12 14.5 -15 13 -15.5 9Z');
    vorm(K.tasl, 'M-15.6 -11C-16 -19.5 -11 -20.5 -5 -20.5C1 -20.5 3 -18 3 -11.5C-3 -8.6 -10 -8.4 -15.6 -11Z');
    vorm(
      K.tasd,
      'M-18 0C-18 -2.4 -16 -3 -13 -3L-7.5 -3C-6 -3 -5.6 -2.2 -5.6 -1L-5.6 9C-5.6 11 -6.5 11.6 -8.4 11.6L-14 11.6C-17 11.6 -18 10.6 -18 8Z'
    );
    lijn(K.rol, 1.2, 'M-9 -11.5L-9 -5.6');
    c.restore();
    // jas
    const zoom = zw * 1.1 * w;
    vorm(
      K.jas,
      `M-8 -30C-7 -36.5 -2 -38.5 3 -38C8 -37.4 10 -33 10.2 -27C10.6 -17 10.4 -8 ${11 + zoom} 6.5C6 9 -4 9 ${-9.6 + zoom} 6.6C-9 -6 -9.4 -18 -8 -30Z`
    );
    vorm(K.jasd, `M-8 -30C-7 -34 -5.6 -36 -3.6 -37C-5 -24 -4.8 -8 ${-4.4 + zoom} 8C-6.4 7.8 -8.2 7.4 ${-9.6 + zoom} 6.6C-9 -6 -9.4 -18 -8 -30Z`);
    lijn(K.jasd, 0.9, `M8.6 -33C9.4 -22 8.8 -8 ${9 + zoom} 7`);
    lijn(K.jasd, 1, 'M1.4 -4.5L7.4 -3.8');
    // schouderband
    lijn(K.tasd, 3.2, 'M-1.5 -37.2C5.5 -34 6 -25 -3 -17');
    // hoofd
    c.save();
    c.translate(3.4, -39.5 - adem);
    c.rotate(-helt * 0.7 - 0.09 * hh + S(t * 0.7) * 0.03 * w);
    vorm(K.haar, 'M-8.8 -13C-10.6 -8 -10.2 -1.5 -7.4 1.4C-4 2.6 -.6 1 .4 -2L-.6 -14Z');
    vorm(K.huidd, 'M-3.4 -5L4.4 -4L3.2 2.8L-3.8 2.8Z');
    vorm(
      K.huid,
      'M-5.6 -13C-5.6 -18 7.4 -19 8.2 -12.6C8.4 -11 8.4 -10 8.3 -9.4L10.6 -6.6C10.9 -6 10.4 -5.6 8.9 -5.5C8.9 -4.6 9.1 -4 8.6 -3.4C8.9 -2.6 8.4 -2 8.3 -1.4C8 .7 5.4 1.2 2.6 .8C-1.6 .2 -5.6 -5 -5.6 -13Z'
    );
    vorm(K.huidd, 'M-3.4 -9.4C-3.8 -11.6 -.4 -12 -.4 -9C-.4 -6.8 -2.8 -6.4 -3 -8Z');
    vorm(K.haar, 'M-5.8 -14L-.6 -14C-.8 -12 -1.6 -11 -3.4 -10.6C-4.4 -8 -5 -6 -6.6 -5Z');
    if (hh < 0.7) {
      vorm('#2b1c12', S(t * 1.27) > 0.985 ? 'M4.9 -9L7 -9L7 -8.6L4.9 -8.6Z' : 'M5.1 -9.7C5.2 -10.8 6.8 -10.8 6.9 -9.7C6.9 -8.2 5.1 -8.2 5.1 -9.7Z');
      lijn(K.haar, 0.8, 'M4.6 -12.2Q6 -13 7.4 -12.2');
    }
    lijn('#a5613f', 0.8, mix(0, 1, hh) > 0.5 ? 'M5.4 -2.5Q6.8 -1.7 8.2 -3' : 'M5.8 -2.6Q7 -2.1 8.2 -2.9');
    vorm('rgba(214,110,80,.28)', 'M2.4 -6.2C2.4 -7.8 5.4 -7.8 5.4 -6.2C5.4 -4.8 2.4 -4.8 2.4 -6.2Z');
    const pp = na * 0.7;
    vorm(
      K.sjaal,
      `M${-9.4 + pp * 0.4} ${-25.5 + pp}C-9.4 ${-29 + pp} -3.6 ${-29 + pp} -3.6 ${-25.4 + pp}C-3.6 ${-22 + pp} -9.4 ${-22 + pp} -9.4 ${-25.5 + pp}Z`
    );
    vorm(K.muts, 'M-8.8 -12.6C-10.4 -22.5 -3 -25 1.4 -24C6.4 -22.8 8.8 -19 8.9 -14.4Z');
    lijn(K.mutsd, 0.8, 'M-5.6 -14.6C-6 -19 -4.6 -21.6 -3 -23M-1 -14.8C-1.2 -19 -.6 -21.6 .4 -23.4M4 -15C4 -18.6 3.6 -21 2.8 -23');
    vorm(
      K.mutsd,
      'M-9.8 -14.6C-9.8 -16.2 -9 -16.6 -7.6 -16.6L8 -17.4C9.6 -17.4 10 -16.6 10 -15.4C10 -13.6 9.6 -13.2 8.2 -13.1L-7.6 -12C-9.2 -12 -9.8 -12.8 -9.8 -14.6Z'
    );
    c.restore();
    vorm(K.sjaal, `M-5.6 -38C-5.8 -41.6 9 -42 9.8 -38.4C10 -35.4 6 -34 1.6 -34C-3 -34 -5.4 -35.4 -5.6 -38Z`);
    vorm(
      K.sjaal,
      `M-3.4 -37C-7 ${-35 + na * 0.4} ${-11 - w * 3} ${-35 + zw * 1.5 * w} ${-14.5 - w * 4} ${-32 + zw * 2.4 * w}L${-12 - w * 4} ${-28 + zw * 2.4 * w}C-9 ${-31 + na} -5 -31 -1 -34Z`
    );
    // verrekijker met koord
    lijn(K.kijk, 0.8, `M6 -36Q${mix(13, 5, hh)} ${mix(-30, -31, hh)} ${kx - 3} ${ky - 1}`);
    c.save();
    c.translate(kx, ky);
    c.rotate(mix(1.25, -0.1, hh));
    vorm(K.kijk, 'M-6.4 -2.6L-3 -2.8L-2.4 -3.4L3.6 -3.9L6.6 -4.4L6.6 3.4L3.6 3L-2.4 2.6L-6.4 2.2Z');
    vorm('#4a4e52', 'M-5.8 -1.8L6 -3.2L6 -1.6L-5.8 -.8Z');
    vorm('#9fc4c0', 'M6.4 -3.7L7.5 -3.5L7.5 2.6L6.4 2.8Z');
    c.restore();
    arm(1, false);
    c.restore();
    c.restore();
    return [x + 1.1 * (kx + 6 + S(helt) * 45), y + 1.1 * (hy + ky)];
  }

  /* ---------- de blik door de verrekijker ---------- */
  function laadVogel(v) {
    const q = (vogels[v.id] ||= { klaar: false });
    if (q.im || q.klaar) return q;
    q.im = new Image();
    q.im.onload = () => {
      const maak = m => {
          const k = document.createElement('canvas');
          k.width = k.height = m;
          const d = k.getContext('2d');
          d.imageSmoothingQuality = 'high';
          return [k, d];
        },
        [vol, dv] = maak(620),
        n = Math.min(q.im.naturalWidth, q.im.naturalHeight);
      dv.drawImage(q.im, (q.im.naturalWidth - n) / 2, (q.im.naturalHeight - n) / 2, n, n, 0, 0, 620, 620);
      // onscherp zonder filter (Safari kent die niet): klein maken en in stappen weer groter
      q.vaag = [14, 34].map(m => {
        let [k, d] = maak(m);
        d.drawImage(vol, 0, 0, m, m);
        for (let g = m * 2; g <= 224; g *= 2) {
          const [k2, d2] = maak(g);
          d2.drawImage(k, 0, 0, g, g);
          k = k2;
        }
        return k;
      });
      q.vol = vol;
      q.klaar = true;
      q.im = null;
      if (rustig()) beeld();
    };
    q.im.onerror = () => (q.mis = true);
    q.im.src = src(v, 'm');
    return q;
  }
  function lens(v, u, van, scherp, t, naam) {
    const q = laadVogel(v);
    if (!q.klaar || u <= 0) return;
    const R0 = Math.min(57, W * 0.168),
      dx = R0 * 0.56,
      x = mix(van[0], Math.min(W * 0.62, W - R0 - dx - 9), glad(u * 1.1)),
      y = mix(van[1], R0 + 17, glad(u * 1.1)),
      r = R0 * Math.max(0.02, u),
      d = dx * Math.max(0.02, u),
      oog = () => {
        const p = new Path2D();
        p.arc(x - d, y, r, 0, 7);
        p.closePath();
        p.moveTo(x + d + r, y);
        p.arc(x + d, y, r, 0, 7);
        return p;
      };
    // de rand met schaduw is één plaatje: een schaduw elk beeld opnieuw vervagen kost te veel
    const rb = (R0 + dx + 24) * 2,
      rh = (R0 + 24) * 2,
      rand = plaat('kijker', rb, rh, k => {
        k.shadowColor = 'rgba(10,25,15,.5)';
        k.shadowBlur = 15 * s;
        k.shadowOffsetY = 6 * s;
        k.fillStyle = K.kijk;
        const q = new Path2D();
        q.arc(rb / 2 - dx, rh / 2, R0 + 4.6, 0, 7);
        q.moveTo(rb / 2 + dx + R0, rh / 2);
        q.arc(rb / 2 + dx, rh / 2, R0 + 4.6, 0, 7);
        k.fill(q);
      }),
      ru = Math.max(0.02, u);
    c.drawImage(rand.k, x - (rb / 2) * ru, y - (rh / 2) * ru, rb * ru, rh * ru);
    c.save();
    c.clip(oog());
    const m = r * 3.35,
      zoek = 1 - glad(scherp),
      [fx, fy] = RICHT[v.id] || [0.375, 0.4],
      ix = x - m * fx + (S(t * 2.1) * 26 + 18) * zoek * u + S(t * 1.7) * 0.7,
      iy = y - m * fy + S(t * 1.3 + 1) * 11 * zoek * u + S(t * 2.3) * 0.6,
      py = Math.min(y - r, Math.max(y + r - m, iy)),
      // buiten de rand loopt de achtergrond gespiegeld door
      leg = k => {
        c.drawImage(k, ix, py, m, m);
        for (const [mag, w] of [
          [ix > x - d - r, ix],
          [ix + m < x + d + r, ix + m]
        ])
          if (mag) {
            c.save();
            c.translate(w * 2, 0);
            c.scale(-1, 1);
            c.drawImage(k, ix, py, m, m);
            c.restore();
          }
      };
    leg(q.vaag[0]);
    c.globalAlpha = k01(scherp * 2.4);
    leg(q.vaag[1]);
    c.globalAlpha = k01((scherp - 0.35) * 1.9);
    leg(q.vol);
    c.globalAlpha = 1;
    for (const k of [-1, 1]) {
      const g = c.createRadialGradient(x + k * d, y, r * 0.62, x + k * d, y, r);
      g.addColorStop(0, 'rgba(10,20,14,0)');
      g.addColorStop(1, 'rgba(10,20,14,.42)');
      c.save();
      const helft = new Path2D();
      helft.rect(k < 0 ? x - d - r - 2 : x, y - r - 2, d + r + 2, r * 2 + 4);
      c.clip(helft);
      c.fillStyle = g;
      c.fillRect(x - d - r, y - r, (d + r) * 2, r * 2);
      c.restore();
    }
    c.restore();
    // glans op het glas
    c.save();
    c.lineCap = 'round';
    c.strokeStyle = 'rgba(255,255,255,.55)';
    c.lineWidth = 2.2 * u;
    c.beginPath();
    c.arc(x - d, y, r * 0.88, PI * 1.08, PI * 1.36);
    c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.16)';
    c.lineWidth = 1.1;
    c.beginPath();
    c.arc(x - d, y, r + 3.4, PI * 0.95, PI * 1.62);
    c.stroke();
    c.beginPath();
    c.arc(x + d, y, r + 3.4, PI * 1.38, PI * 1.95);
    c.stroke();
    c.restore();
    if (naam > 0) {
      const px1 = H / (doek.clientHeight || H),
        th = 15 * px1,
        n = veer(naam);
      c.save();
      c.font = `800 ${th}px Manrope, system-ui, sans-serif`;
      const tw = c.measureText(v.nl).width,
        ph = 32 * px1,
        pw = tw + ph + 15 * px1;
      c.translate(knel(x, pw / 2 + 6, W - pw / 2 - 6), y + r + 3);
      c.scale(n, n);
      for (const [m, a] of [
        [2.4, 0.1],
        [1.4, 0.13],
        [0.4, 0.16]
      ]) {
        c.fillStyle = `rgba(10,25,15,${a})`;
        c.beginPath();
        c.roundRect(-pw / 2 - m, -ph / 2 + 3 - m, pw + m * 2, ph + m * 2, ph / 2 + m);
        c.fill();
      }
      c.fillStyle = '#fdf8ea';
      c.beginPath();
      c.roundRect(-pw / 2, -ph / 2, pw, ph, ph / 2);
      c.fill();
      const cx = -pw / 2 + ph / 2;
      c.fillStyle = '#2c6a47';
      c.beginPath();
      c.arc(cx, 0, ph * 0.36, 0, 7);
      c.fill();
      const v1 = k01((naam - 0.35) * 2.2),
        l = ph * 0.36;
      c.strokeStyle = '#fff';
      c.lineWidth = ph * 0.09;
      c.lineCap = c.lineJoin = 'round';
      c.setLineDash([l * 1.5 * v1, 99]);
      c.beginPath();
      c.moveTo(cx - l * 0.44, l * 0.02);
      c.lineTo(cx - l * 0.1, l * 0.36);
      c.lineTo(cx + l * 0.46, -l * 0.34);
      if (v1 > 0) c.stroke();
      c.setLineDash([]);
      c.fillStyle = '#1c3a29';
      c.textBaseline = 'middle';
      c.fillText(v.nl, -pw / 2 + ph * 0.95, th * 0.06);
      c.restore();
    }
  }

  /* ---------- verhaal ---------- */
  const afstand = t => {
    // rustig op gang, doorlopen, rustig stil
    const a = 0.7,
      b = 0.8,
      i = x => x * x * x - (x * x * x * x) / 2;
    if (t < a) return PAS * a * i(t / a);
    if (t < LOOP - b) return PAS * (a / 2 + t - a);
    if (t < LOOP) return PAS * (a / 2 + LOOP - a - b + b * (0.5 - i((LOOP - t) / b)));
    return DAG;
  };
  const lijst = () => {
    const l = kansrijk();
    return D.land === 'n' || !l.length ? VOGELS : l;
  };
  const vogelBij = n => {
    const l = lijst();
    const stap = [3, 5, 7, 11].find(x => l.length % x) || 1; // een stap die niet op het aantal deelt, anders komen steeds dezelfde vogels langs
    return l[(((n * stap + dagdeel) % l.length) + l.length) % l.length];
  };
  const zit = v =>
    ['duck', 'heron'].includes(v.p?.t)
      ? 'plas'
      : ['wad', 'plov', 'rap'].includes(v.p?.t)
        ? 'paal'
        : v.h.some(x => ['moeras', 'rivier', 'water', 'kust', 'eide'].includes(x))
          ? 'riet'
          : v.h.includes('stad') && v.id.length % 2
            ? 'paal'
            : 'tak';
  function beeld() {
    if (!doek?.isConnected) return;
    const n = Math.floor(tijd / T.eind),
      t = tijd - n * T.eind,
      v = vogelBij(n),
      af = n * DAG + afstand(t),
      snel = t < LOOP ? glad(t / 0.6) * glad((LOOP - t) / 0.7) : 0,
      wx = W * 0.25,
      hef = glad((t - T.hef) / 0.6) * (1 - glad((t - T.zak) / 0.6)),
      open = t < T.dicht ? veer((t - T.open) / 0.85) : 1 - glad((t - T.dicht) / 0.36),
      vx = W * 0.82;
    laadVogel(v);
    if (t > T.dicht) laadVogel(vogelBij(n + 1));
    c.setTransform(s, 0, 0, s, 0, 0);
    c.clearRect(0, 0, W, H);
    landschap(af, tijd);
    // de plek van nu, en die van de vorige en volgende keer
    for (const k of [n - 1, n, n + 1]) {
      const x = vx + (k + 1) * DAG - af,
        w = vogelBij(k);
      if (x < -130 || x > W + 60) continue;
      const soort = zit(w),
        y = zitY(soort);
      zitplek(soort, x, tijd);
      if (k === n && t < T.weg) klein(w, x, y, tijd);
      if (k === n && t >= T.weg) {
        const u = t - T.weg;
        c.fillStyle = w.p?.wg || '#444';
        if (u < 1.9) tekenVogel(c, x + u * 40 + u * u * 38, y - 8 - u * 62 + u * u * 5, 13, u * 30, 1, -0.5 + u * 0.12, 'valk');
      }
    }
    pad(af, wx);
    const kijk = wandelaar(wx, PAD_Y + 2, af / PAS, snel, hef, tijd);
    voorgrond(af, tijd);
    lens(v, open, kijk, k01((t - T.scherp) / 0.95), tijd, t < T.dicht ? (t - T.naam) / 0.6 : 0);
    doek.dataset.vogel = t > T.naam && t < T.dicht && vogels[v.id]?.klaar ? v.id : '';
  }
  function maat() {
    if (!doek?.clientHeight) return;
    const dp = Math.min(devicePixelRatio || 1, 3),
      b = Math.round(doek.clientWidth * dp),
      h = Math.round(doek.clientHeight * dp),
      nu = document.documentElement.classList.contains('donker') ? 'donker' : 'licht';
    if (doek.width !== b || doek.height !== h) {
      doek.width = b;
      doek.height = h;
    }
    const s2 = h / H;
    if (s2 !== s || nu !== thema) plaatjes = {};
    s = s2;
    W = b / s;
    thema = nu;
    P = KLEUR[nu];
  }
  function stap(nu) {
    if (!doek?.isConnected) return (bezig = false);
    requestAnimationFrame(stap);
    const d = Math.min(0.05, (nu - vorig) / 1000 || 0);
    vorig = nu;
    if (document.hidden || $('.vel') || $('.quiz') || doek.getBoundingClientRect().bottom < 40) return;
    tijd += d;
    if (thema !== (document.documentElement.classList.contains('donker') ? 'donker' : 'licht')) maat();
    beeld();
  }
  return {
    html: '<canvas class="wandel" role="img" aria-label="Een wandelaar loopt door de polder en kijkt met een verrekijker naar vogels"></canvas>',
    start() {
      kijker?.disconnect();
      doek = $('.wandel');
      if (!doek) return;
      c = doek.getContext('2d');
      dagdeel = new Date().getDate();
      kijker = new ResizeObserver(() => (maat(), beeld()));
      kijker.observe(doek);
      doek.onclick = () => doek.dataset.vogel && DOE.soort(doek.dataset.vogel);
      maat();
      if (rustig()) {
        tijd = T.naam + 1.2;
        return beeld();
      }
      beeld();
      if (!bezig) {
        bezig = true;
        requestAnimationFrame(stap);
      }
    },
    // voor de tests: zet de film op een vast moment
    zet(t) {
      bezig = false;
      doek = $('.wandel');
      tijd = t;
      beeld();
    },
    T
  };
})();
