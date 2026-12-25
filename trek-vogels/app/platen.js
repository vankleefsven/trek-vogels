// Gegevens van de getekende vogels, gebruikt door plaat.js. Maten in tekeneenheden (800 breed, 760 hoog).
// kl = kleden, kop = korte tekst bij de kop, heel = tekst bij de hele vogel, uit = uitsnede van de kop [x, y, breedte], toets = andere uitsnede voor de vraag met koppen, weet = uitleg na een vraag.
// d = details: p = plek van de stip, r = plek van de ring als je bent ingezoomd, z = midden en vergroting, vak = waar je mag tikken (ellipsen), t = tekst per kleed, q = hoe het detail in de vraag heet.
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
    ],
    uit: [172, 118, 250],
    les: () => {
      const k = schud(['m', 'v', 'j', 'w']),
        j = kies1(['j', 'w']);
      return [
        vraagTik('baardman', 'm', 0),
        vraagKleed('baardman', kies1(['v', 'm'])),
        vraagTik('baardman', 'm', 4),
        vraagKop('baardman', k[0]),
        vraagTik('baardman', j, 2),
        vraagKleed('baardman', j === 'j' ? 'w' : 'j', 1),
        vraagKop('baardman', k[1]),
        vraagKleed('baardman', j)
      ];
    }
  },
  roodborst: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Oranje gezicht met een blauwgrijze rand', j: 'Bruin met lichte spikkels, nog geen oranje' },
    heel: {
      m: ['Volwassen vogel', 'Oranje gezicht en borst. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Bruin met lichte spikkels. Het oranje komt pas later.']
    },
    uit: [182, 142, 262],
    d: [
      {
        n: 'borst',
        p: [150, 262],
        z: [185, 225, 2.1],
        vak: [[176, 226, 70, 128]],
        t: {
          m: ['Oranje borst', 'De kleur loopt door tot in het gezicht. Daar heeft hij zijn naam van.'],
          j: ['Gespikkelde borst', 'Nog geen oranje. Dat verschijnt stukje bij beetje.']
        }
      },
      {
        n: 'snavel',
        p: [80, 176],
        r: { m: [118, 168], j: [142, 172] },
        z: [130, 162, 3.2],
        vak: [[120, 166, 38, 18]],
        t: {
          m: ['Dunne, donkere snavel', 'Een vink heeft een dikke snavel voor zaden. Deze is spits en smal.'],
          j: ['Gele mondhoek', 'Dat geel hoort bij een jonge vogel.']
        },
        q: { j: 'de gele mondhoek' }
      },
      {
        n: 'ogen',
        p: [200, 92],
        r: { m: [190, 144], j: [190, 144] },
        z: [195, 140, 3.2],
        vak: [[190, 144, 24, 24]],
        t: {
          m: ['Groot, donker oog', 'Hij jaagt soms nog op insecten bij maanlicht.'],
          j: ['Groot, donker oog', 'Al net zo groot als bij een volwassen vogel.']
        },
        q: { m: 'het grote, donkere oog', j: 'het grote, donkere oog' }
      },
      {
        n: 'hals',
        p: [305, 152],
        r: { m: [262, 185], j: [262, 185] },
        z: [235, 175, 2.6],
        vak: [[256, 185, 26, 110]],
        t: {
          m: ['Blauwgrijze rand', 'Tussen het oranje en het bruin zit een rand van blauwgrijs.'],
          j: ['Geen blauwgrijze rand', 'Het bruin loopt overal door.']
        }
      },
      {
        n: 'rug',
        p: [388, 320],
        z: [355, 320, 1.9],
        vak: [[355, 335, 105, 160]],
        t: {
          m: ['Olijfbruine rug', 'Rug en vleugel zijn effen, zonder strepen.'],
          j: ['Lichte spikkels', 'Op de rug en de vleugel hebben veel veren een lichte punt.']
        }
      },
      {
        n: 'buik',
        p: [235, 440],
        z: [245, 430, 2.2],
        vak: [[235, 430, 95, 75]],
        t: { m: ['Witte buik', 'Onder het oranje is hij licht van kleur.'], j: ['Lichte buik', 'Ook hier zitten nog wat spikkels.'] }
      }
    ],
    les: () => plaatRij('roodborst', ['tik m 0', 'kleed j', 'tik m 3', 'kop m', 'tik j 1', 'tik m 2', 'kop j', 'tik j 4'])
  },
  koolmees: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Diepzwart met een witte wang', v: 'Zwart, maar iets doffer', j: 'Grauwe kap en een gele wang' },
    heel: {
      m: ['Man', 'Zwarte kop, witte wang en een brede zwarte streep over de buik.'],
      v: ['Vrouw', 'Zelfde tekening, maar doffer en met een smallere buikstreep.'],
      j: ['Jonge vogel', 'Doffer, met gelige wangen en nog geen echte buikstreep.']
    },
    uit: [182, 142, 262],
    weet: { m: 'Diepzwarte kop en een brede buikstreep', v: 'Iets doffer, met een smalle buikstreep', j: 'Gelige wang en geen buikstreep' },
    toets: [240, 310, 470],
    d: [
      {
        n: 'wang',
        p: [222, 192],
        z: [205, 180, 2.8],
        vak: [[222, 193, 66, 46]],
        t: {
          m: ['Witte wang', 'Een helder wit vlak met een zwarte rand eromheen.'],
          v: ['Witte wang', 'Net als bij de man, met een zwarte rand eromheen.'],
          j: ['Gelige wang', 'Nog niet wit, en de zwarte rand eronder ontbreekt.']
        }
      },
      {
        n: 'snavel',
        p: [96, 160],
        r: { m: [120, 166], v: [120, 166], j: [140, 169] },
        z: [132, 164, 3.2],
        vak: [[122, 164, 38, 20]],
        t: {
          m: ['Korte, sterke snavel', 'In de winter pakt hij er ook harde zaden mee.'],
          v: ['Korte, sterke snavel', 'Net als bij de man.'],
          j: ['Gele mondhoek', 'Dat geel hoort bij een jonge vogel.']
        }
      },
      {
        n: 'buik',
        p: [176, 400],
        z: [220, 390, 1.9],
        vak: [
          [172, 350, 48, 140],
          [245, 470, 70, 48]
        ],
        t: {
          m: ['Brede zwarte streep', 'Loopt van de keel helemaal over de buik.'],
          v: ['Smalle zwarte streep', 'Smaller dan bij de man, en soms onderbroken.'],
          j: ['Nog geen streep', 'Er zit alleen een donkere vlek onder de snavel.']
        }
      },
      {
        n: 'rug',
        p: [372, 216],
        r: { m: [352, 246], v: [352, 246], j: [352, 246] },
        z: [345, 240, 2.4],
        vak: [[352, 250, 45, 80]],
        t: {
          m: ['Groene rug', 'Olijfgroen van boven.'],
          v: ['Groene rug', 'Iets doffer dan bij de man.'],
          j: ['Doffe rug', 'De nek is dof olijfbruin in plaats van zwart.']
        }
      },
      {
        n: 'vleugelstreep',
        p: [306, 316],
        z: [320, 330, 2.2],
        vak: [[312, 315, 64, 58]],
        t: {
          m: ['Witte vleugelstreep', 'Eén smalle streep op een blauwgrijze vleugel.'],
          v: ['Witte vleugelstreep', 'Precies zoals bij de man.'],
          j: ['Gelige vleugelstreep', 'Bij volwassen vogels is die wit.']
        }
      },
      {
        n: 'staart',
        p: [610, 612],
        z: [595, 590, 2],
        vak: [[600, 600, 115, 90]],
        t: {
          m: ['Witte staartrand', 'De buitenste staartveren zijn wit.'],
          v: ['Witte staartrand', 'De buitenste staartveren zijn wit, net als bij de man.'],
          j: ['Grijzere staart', 'Doffer, maar het wit aan de rand is er al.']
        }
      }
    ],
    les: () => plaatRij('koolmees', ['tik m 2', 'kleed j', 'tik m 0', 'kop v', 'tik v 4', 'kleed v', 'kop j', 'tik m 5'])
  },
  vink: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Blauwgrijze kruin, roestrood gezicht', v: 'Helemaal grijsbruin' },
    heel: {
      m: ['Man', 'Blauwgrijze kruin, roestrode borst en twee witte vleugelstrepen.'],
      v: ['Vrouw', 'Grijsbruin, met dezelfde witte strepen. Een jonge vink lijkt op haar.']
    },
    uit: [178, 146, 262],
    d: [
      {
        n: 'kruin',
        p: [226, 96],
        z: [210, 125, 2.6],
        vak: [
          [215, 105, 90, 45],
          [285, 165, 42, 52]
        ],
        t: {
          m: ['Blauwgrijze kruin', 'Zijn voorhoofd is zwart. In de winter zijn de kleuren doffer.'],
          v: ['Grijsbruine kop', 'Zonder blauw en zonder zwart voorhoofd.']
        }
      },
      {
        n: 'snavel',
        p: [92, 166],
        r: { m: [112, 162], v: [112, 162] },
        z: [132, 160, 3.1],
        vak: [[114, 163, 42, 32]],
        t: {
          m: ['Blauwgrijze snavel', 'Zo ziet hij eruit in het voorjaar. In de winter is zijn snavel bleek.'],
          v: ['Bleke snavel', 'Kort en kegelvormig, gemaakt voor zaden.']
        }
      },
      {
        n: 'borst',
        p: [170, 300],
        z: [190, 290, 2],
        vak: [[185, 290, 62, 140]],
        t: { m: ['Roestrode borst', 'Ook zijn wangen zijn roestrood.'], v: ['Grijsbruine borst', 'Licht en effen, zonder rood.'] }
      },
      {
        n: 'vleugelstrepen',
        p: [288, 284],
        z: [300, 295, 2.4],
        vak: [[285, 285, 78, 64]],
        t: {
          m: ['Twee witte strepen', 'Een brede op de schouder en een smallere eronder.'],
          v: ['Twee witte strepen', 'Zo weet je dat het een vink is, ook zonder felle kleuren.']
        }
      },
      {
        n: 'stuit',
        p: [476, 452],
        z: [450, 430, 2.4],
        vak: [[472, 440, 50, 66]],
        t: { m: ['Groene stuit', 'Olijfgroen, vlak boven de staart.'], v: ['Groene stuit', 'Ook zij heeft hem, vlak boven de staart.'] }
      },
      {
        n: 'staart',
        p: [606, 622],
        z: [580, 590, 2],
        vak: [[585, 595, 112, 92]],
        t: { m: ['Witte staartranden', 'De buitenste staartveren zijn wit.'], v: ['Witte staartranden', 'Net als bij de man.'] }
      }
    ],
    les: () => plaatRij('vink', ['tik m 3', 'kleed v', 'tik m 0', 'kop m', 'tik v 5', 'tik m 4', 'kop v', 'tik m 2'])
  },
  goudvink: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwarte kap, oranjerode wang', v: 'Zwarte kap, grijsbeige wang', j: 'Bruine kop, zonder kap' },
    heel: {
      m: ['Man', 'Zwarte kap, oranjerode borst en een korte, dikke snavel.'],
      v: ['Vrouw', 'Dezelfde zwarte kap, maar een grijsbeige borst.'],
      j: ['Jonge vogel', 'Bruin, en nog zonder zwarte kap.']
    },
    uit: [190, 146, 282],
    d: [
      {
        n: 'kap',
        p: [222, 98],
        z: [210, 125, 2.5],
        vak: [[200, 112, 92, 50]],
        t: {
          m: ['Zwarte kap', 'Loopt door tot om de snavel heen.'],
          v: ['Zwarte kap', 'Net zo zwart als bij de man.'],
          j: ['Geen zwarte kap', 'De kop is effen bruin. Daaraan herken je een jonge vogel.']
        }
      },
      {
        n: 'snavel',
        p: [96, 172],
        r: { m: [120, 160], v: [120, 160], j: [120, 160] },
        z: [138, 158, 3],
        vak: [[127, 161, 32, 34]],
        t: {
          m: ['Korte, dikke snavel', 'Handig voor zaden, en voor de knoppen van fruitbomen.'],
          v: ['Korte, dikke snavel', 'Zwart en rond, net als bij de man.'],
          j: ['Korte, dikke snavel', 'Al even dik, maar grijzer dan bij volwassen vogels.']
        }
      },
      {
        n: 'borst',
        p: [170, 310],
        z: [195, 300, 1.9],
        vak: [[180, 315, 75, 155]],
        t: {
          m: ['Oranjerode borst', 'Van de wangen tot op de buik.'],
          v: ['Grijsbeige borst', 'Dit is het grote verschil met de man.'],
          j: ['Bruine borst', 'Warm bruin, zonder rood.']
        }
      },
      {
        n: 'rug',
        p: [368, 212],
        r: { m: [350, 235], v: [350, 235], j: [350, 235] },
        z: [350, 235, 2.3],
        vak: [[352, 230, 62, 95]],
        t: {
          m: ['Grijze rug', 'Blauwgrijs, van de nek tot aan de witte stuit.'],
          v: ['Grijsbruine rug', 'Alleen haar nek is echt grijs.'],
          j: ['Bruine rug', 'Effen bruin, ook in de nek.']
        }
      },
      {
        n: 'vleugelstreep',
        p: [312, 316],
        z: [330, 330, 2.1],
        vak: [[312, 314, 66, 60]],
        t: {
          m: ['Lichte vleugelstreep', 'Een grijswitte baan op een zwarte vleugel.'],
          v: ['Lichte vleugelstreep', 'Precies zoals bij de man.'],
          j: ['Beige vleugelstreep', 'Bij volwassen vogels is die grijswit.']
        }
      },
      {
        n: 'stuit',
        p: [494, 452],
        z: [480, 460, 2.3],
        vak: [
          [482, 440, 48, 62],
          [485, 530, 95, 42]
        ],
        t: {
          m: ['Witte stuit', 'Tussen de grijze rug en de zwarte staart zit een wit vlak.'],
          v: ['Witte stuit', 'Net zo wit als bij de man.'],
          j: ['Witte stuit', 'Die is er al meteen, ook zonder zwarte kap.']
        }
      }
    ],
    les: () => plaatRij('goudvink', ['tik m 0', 'kleed v', 'tik v 5', 'kop j', 'tik v 2', 'kleed j', 'kop m', 'tik m 4'])
  },
  putter: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Rood gezicht, witte wang, zwarte kruin', j: 'Streperig bruin, nog geen rood' },
    heel: {
      m: ['Volwassen vogel', 'Rood gezicht en gele vleugelstreep. Man en vrouw lijken op elkaar.'],
      j: ['Jonge vogel', 'Een grijsbruine kop, maar de gele vleugelstreep is er al.']
    },
    uit: [180, 152, 262],
    d: [
      {
        n: 'kop',
        p: [178, 106],
        r: { m: [160, 188], j: [160, 188] },
        z: [170, 160, 2.9],
        vak: [[166, 160, 52, 64]],
        t: {
          m: ['Rood gezicht', 'Bij de man loopt het rood door tot achter het oog. Bij de vrouw niet.'],
          j: ['Nog geen rood', 'De kop is grijsbruin met fijne streepjes.']
        },
        q: { m: 'het rode gezicht' }
      },
      {
        n: 'snavel',
        p: [80, 178],
        r: { m: [106, 166], j: [106, 166] },
        z: [126, 166, 3.1],
        vak: [[106, 167, 46, 24]],
        t: {
          m: ['Spitse, lichte snavel', 'Werkt als een pincet voor zaden uit distels en kaardebollen.'],
          j: ['Spitse snavel', 'Net zo spits als bij een volwassen vogel.']
        }
      },
      {
        n: 'kruin',
        p: [290, 152],
        r: { m: [264, 150], j: [264, 150] },
        z: [240, 160, 2.6],
        vak: [[252, 140, 46, 96]],
        t: { m: ['Zwarte kruin', 'Loopt als een halve kraag langs de witte wang.'], j: ['Bruine kruin', 'Met fijne, donkere streepjes.'] }
      },
      {
        n: 'borst',
        p: [186, 284],
        r: { m: [205, 275], j: [186, 300] },
        z: [195, 290, 2.1],
        vak: [[190, 290, 72, 80]],
        t: {
          m: ['Bruine borstvlek', 'Aan elke kant van de borst zit er een. Het midden is wit.'],
          j: ['Vaag gestreepte borst', 'Zachte streepjes op een bleke borst.']
        }
      },
      {
        n: 'vleugelstreep',
        p: [322, 338],
        z: [330, 340, 2.1],
        vak: [[315, 335, 88, 84]],
        t: {
          m: ['Gele vleugelstreep', 'Een brede gele baan op een zwarte vleugel.'],
          j: ['Gele vleugelstreep', 'Hieraan herken je ook een jonge putter meteen.']
        }
      },
      {
        n: 'vleugelpunten',
        p: [482, 442],
        z: [470, 460, 2.3],
        vak: [
          [482, 435, 44, 66],
          [480, 505, 60, 32]
        ],
        t: {
          m: ['Witte veerpunten', 'Kleine lichte vlekjes langs de rand van de vleugel.'],
          j: ['Beige veerpunten', 'Bij volwassen vogels zijn die wit.']
        }
      }
    ],
    les: () => plaatRij('putter', ['tik m 4', 'kleed j', 'tik m 0', 'kop m', 'tik j 4', 'tik m 2', 'kop j', 'tik j 5'])
  },
  pimpelmees: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Blauwe kruin en een witte wang', j: 'Grijsgroene kruin en een gele wang' },
    heel: {
      m: ['Volwassen vogel', 'Blauwe kruin, witte wang en een gele buik. Man en vrouw lijken sterk op elkaar.'],
      j: ['Jonge vogel', 'Doffer van kleur, met een gele wang en een grijsgroene kruin.']
    },
    uit: [188, 146, 262],
    d: [
      {
        n: 'kruin',
        p: [240, 78],
        z: [225, 100, 2.6],
        vak: [[218, 88, 76, 30]],
        t: {
          m: ['Blauwe kruin', 'De koolmees heeft hier zwart. In uv-licht is de kruin van de man het felst.'],
          j: ['Grijsgroene kruin', 'Nog bijna geen blauw. Dat komt later.']
        }
      },
      {
        n: 'wang',
        p: [205, 206],
        r: { m: [230, 195], j: [230, 195] },
        z: [225, 185, 2.8],
        vak: [[228, 190, 72, 40]],
        t: {
          m: ['Witte wang', 'Een helder wit vlak met een donkerblauwe rand eromheen.'],
          j: ['Gele wang', 'Zo zie je meteen dat het een jonge vogel is.']
        }
      },
      {
        n: 'oogstreep',
        p: [300, 150],
        r: { m: [250, 152], j: [250, 152] },
        z: [225, 155, 3],
        vak: [[232, 152, 82, 24]],
        t: {
          m: ['Donkere oogstreep', 'Loopt van de snavel dwars door het oog. De koolmees heeft die niet.'],
          j: ['Vage oogstreep', 'Dezelfde streep, maar grijzer.']
        }
      },
      {
        n: 'buik',
        p: [180, 350],
        z: [210, 365, 1.9],
        vak: [[215, 380, 82, 145]],
        t: {
          m: ['Gele buik', 'Hoe geler de borst, hoe meer rupsen hij heeft gegeten.'],
          j: ['Lichtgele buik', 'Bleker dan bij een volwassen vogel.']
        }
      },
      {
        n: 'vleugelstreep',
        p: [318, 320],
        z: [320, 325, 2.5],
        vak: [[318, 325, 62, 62]],
        t: {
          m: ['Witte vleugelstreep', 'Eén smalle streep op een blauwe vleugel.'],
          j: ['Bleke vleugelstreep', 'Een beetje gelig in plaats van wit.']
        }
      },
      {
        n: 'staart',
        p: [585, 580],
        z: [570, 570, 2.1],
        vak: [[565, 565, 105, 105]],
        t: {
          m: ['Blauwe staart', 'Vaak hangt hij ondersteboven aan een takje te eten.'],
          j: ['Grijsblauwe staart', 'Doffer dan bij een volwassen vogel.']
        }
      }
    ],
    les: () => plaatRij('pimpelmees', ['tik m 0', 'kleed j', 'tik m 2', 'kop m', 'tik j 1', 'tik m 4', 'kop j', 'tik m 3'])
  },
  merel: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwart met een oranjegele snavel', v: 'Donkerbruin met een bruingele snavel', j: 'Warm bruin met lichte streepjes' },
    heel: {
      m: ['Man', 'Helemaal zwart, met een oranjegele snavel en een gele oogring.'],
      v: ['Vrouw', 'Donkerbruin. De naam zwarte lijster past dus alleen bij de man.'],
      j: ['Jonge vogel', 'Warm bruin, met lichte vlekken en streepjes.']
    },
    uit: [172, 142, 270],
    weet: { m: 'Zwart met een oranjegele snavel', v: 'Donkerbruin, zonder lichte streepjes', j: 'Warm bruin met lichte streepjes' },
    d: [
      {
        n: 'snavel',
        p: [84, 208],
        r: { m: [102, 158], v: [102, 158], j: [102, 158] },
        z: [115, 158, 3],
        vak: [[102, 158, 52, 28]],
        t: {
          m: ['Oranjegele snavel', 'Een man van één jaar heeft vaak nog een donkere snavel.'],
          v: ['Bruingele snavel', 'Veel doffer dan bij de man.'],
          j: ['Bruine snavel', 'Met een geel randje bij de mondhoek.']
        }
      },
      {
        n: 'oog',
        p: [232, 100],
        r: { m: [177, 138], v: [177, 138], j: [177, 138] },
        z: [180, 140, 3.2],
        vak: [[177, 138, 30, 30]],
        t: {
          m: ['Gele oogring', 'Een smal geel randje rond een donker oog.'],
          v: ['Donker oog', 'De gele ring van de man ontbreekt of valt nauwelijks op.'],
          j: ['Donker oog', 'Nog geen gele ring.']
        },
        q: { v: 'het donkere oog', j: 'het donkere oog' }
      },
      {
        n: 'rug',
        p: [372, 262],
        z: [350, 260, 2.1],
        vak: [[365, 270, 80, 100]],
        t: {
          m: ['Zwarte rug', 'Nergens een vlekje of streepje.'],
          v: ['Donkerbruine rug', 'Egaal van kleur, zonder lichte vlekjes.'],
          j: ['Gevlekte rug', 'Lichte streepjes op de rug: zo herken je een jong.']
        }
      },
      {
        n: 'borst',
        p: [180, 300],
        z: [205, 320, 1.9],
        vak: [[195, 330, 75, 145]],
        t: {
          m: ['Zwarte borst', 'Zelfde kleur als de rest van zijn lijf.'],
          v: ['Bruine borst', 'Met vage, donkere vlekken.'],
          j: ['Gevlekte borst', 'Vol vlekken. Een jonge roodborst heeft ze ook, maar is veel kleiner.']
        }
      },
      {
        n: 'poten',
        p: [290, 555],
        z: [300, 550, 2.4],
        vak: [[295, 560, 72, 68]],
        t: {
          m: ['Stevige poten', 'Hij zoekt veel op de grond, vaak onder struiken.'],
          v: ['Stevige poten', 'Net als bij de man.'],
          j: ['Stevige poten', 'Ook een jonge merel zie je vaak op de grond.']
        }
      },
      {
        n: 'staart',
        p: [640, 615],
        z: [610, 590, 1.9],
        vak: [[620, 600, 120, 115]],
        t: {
          m: ['Lange staart', 'Een spreeuw heeft juist een kort staartje.'],
          v: ['Lange staart', 'Een spreeuw heeft juist een kort staartje.'],
          j: ['Lange staart', 'Donkerder dan de rest van de jonge vogel.']
        }
      }
    ],
    les: () => plaatRij('merel', ['tik m 0', 'kleed v', 'tik m 1', 'kop j', 'tik j 3', 'kleed j', 'kop v', 'tik m 5'])
  },
  huismus: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Grijze kruin en een zwarte bef', v: 'Bruin met een lichte wenkbrauw', j: 'Bruin met een strogele snavel' },
    heel: {
      m: ['Man', 'Grijze kruin, roodbruine zijkant van de kop en een zwarte bef.'],
      v: ['Vrouw', 'Grijsbruin, met een lichte wenkbrauw en een gestreepte rug.'],
      j: ['Jonge vogel', 'Lijkt sterk op de vrouw. Let op de strogele snavel.']
    },
    uit: [186, 148, 270],
    weet: { m: 'Grijze kruin en een zwarte bef', v: 'Lichte wenkbrauw, geen bef', j: 'Strogele snavel, geen bef' },
    d: [
      {
        n: 'kruin',
        p: [205, 78],
        r: { m: [205, 92], v: [245, 140], j: [245, 140] },
        z: [215, 115, 2.7],
        vak: [
          [205, 95, 78, 36],
          [245, 140, 52, 34]
        ],
        t: {
          m: ['Grijze kruin', 'De ringmus lijkt op hem, maar heeft een bruine kruin.'],
          v: ['Lichte wenkbrauw', 'Een brede, lichte streep achter het oog.'],
          j: ['Lichte wenkbrauw', 'Vager dan bij het vrouwtje.']
        }
      },
      {
        n: 'snavel',
        p: [98, 165],
        z: [125, 160, 3],
        vak: [[115, 164, 46, 36]],
        t: {
          m: ['Zwarte snavel', 'In de broedtijd zwart, daarna donkergrijs.'],
          v: ['Bruine snavel', 'Dik en kort, gemaakt om zaden te kraken.'],
          j: ['Strogele snavel', 'Lichter dan bij het vrouwtje, met een geel hoekje.']
        }
      },
      {
        n: 'bef',
        p: [160, 262],
        r: { m: [162, 245], v: [165, 245], j: [165, 245] },
        z: [175, 235, 2.4],
        vak: [[162, 240, 44, 80]],
        t: {
          m: ['Zwarte bef', 'Loopt van de snavel tot op de borst.'],
          v: ['Geen bef', 'Een egale, lichte keel.'],
          j: ['Geen bef', 'Bij een jong mannetje komt hij pas later.']
        },
        q: { v: 'de lichte keel', j: 'de lichte keel' }
      },
      {
        n: 'rug',
        p: [392, 262],
        z: [370, 265, 2.2],
        vak: [[385, 275, 72, 105]],
        t: {
          m: ['Gestreepte rug', 'Bruin met zwarte strepen.'],
          v: ['Gestreepte rug', 'Een vrouwtje van de vink heeft een egale rug.'],
          j: ['Gestreepte rug', 'Zachter van kleur dan bij de man.']
        }
      },
      {
        n: 'vleugelstreep',
        p: [285, 272],
        z: [290, 285, 2.5],
        vak: [[286, 275, 56, 50]],
        t: {
          m: ['Witte vleugelstreep', 'Eén korte streep. Een vink heeft er twee.'],
          v: ['Lichte vleugelstreep', 'Eén korte streep. Een vink heeft er twee.'],
          j: ['Beige vleugelstreep', 'Minder wit dan bij de man.']
        }
      },
      {
        n: 'staart',
        p: [590, 590],
        z: [570, 570, 2.1],
        vak: [[575, 575, 100, 100]],
        t: {
          m: ['Bruine staart', 'Zonder wit. Een vink heeft wel witte randen.'],
          v: ['Bruine staart', 'Zonder wit. Een vink heeft wel witte randen.'],
          j: ['Bruine staart', 'Net als bij de ouders, zonder wit.']
        }
      }
    ],
    les: () => plaatRij('huismus', ['tik m 2', 'kleed v', 'tik m 0', 'kop m', 'tik v 0', 'kleed j', 'kop j', 'tik m 4'])
  },
  winterkoning: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Duidelijke, lichte wenkbrauw', j: 'Vage wenkbrauw en een geel hoekje aan de snavel' },
    heel: {
      m: ['Volwassen vogel', 'Klein, rond en bruin met fijne bandjes. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Vager getekend, met een korter staartje.']
    },
    uit: [190, 232, 250],
    toets: [330, 330, 560],
    d: [
      {
        n: 'staart',
        p: [520, 172],
        r: { m: [522, 165], j: [505, 205] },
        z: [500, 190, 2.1],
        vak: [[525, 170, 82, 110]],
        t: {
          m: ['Opgewipte staart', 'Zo herken je hem zelfs als donker silhouet.'],
          j: ['Kort staartje', 'Moet nog groeien, maar staat al omhoog.']
        },
        q: { j: 'het korte staartje' }
      },
      {
        n: 'wenkbrauw',
        p: [255, 205],
        r: { m: [245, 212], j: [255, 218] },
        z: [230, 220, 3.1],
        vak: [[245, 212, 80, 28]],
        t: { m: ['Lichte wenkbrauw', 'Een lange, lichte streep boven het oog.'], j: ['Vage wenkbrauw', 'Bijna niet te zien.'] }
      },
      {
        n: 'snavel',
        p: [105, 256],
        z: [130, 252, 3],
        vak: [[118, 254, 58, 24]],
        t: {
          m: ['Dunne snavel', 'Lang en spits: handig om insecten uit kieren te peuteren.'],
          j: ['Gele mondhoek', 'Dat geel hoort bij een jonge vogel.']
        }
      },
      {
        n: 'vleugel',
        p: [400, 325],
        z: [400, 325, 2.2],
        vak: [[405, 330, 120, 78]],
        t: { m: ['Gebandeerde vleugel', 'Kort en rond, met donkere dwarsbandjes.'], j: ['Gebandeerde vleugel', 'De bandjes zitten er meteen al op.'] }
      },
      {
        n: 'flank',
        p: [330, 445],
        z: [335, 435, 2.2],
        vak: [[345, 435, 130, 72]],
        t: { m: ['Bandjes op de flank', 'Donkere golfjes op warm bruin.'], j: ['Vage flank', 'De bandjes lopen nog in elkaar over.'] },
        q: { m: 'de gebandeerde flank' }
      },
      {
        n: 'poten',
        p: [300, 565],
        z: [310, 550, 2.4],
        vak: [[300, 560, 72, 66]],
        t: {
          m: ['Lichtbruine poten', 'Hij scharrelt vaak laag, tussen takken en struiken.'],
          j: ['Lichtbruine poten', 'Net als bij een volwassen vogel.']
        }
      }
    ],
    les: () => plaatRij('winterkoning', ['tik m 0', 'kleed j', 'tik m 1', 'kop m', 'tik j 2', 'tik m 4', 'kop j', 'tik m 3'])
  },
  ijsvogel: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Helemaal zwarte snavel', v: 'Oranjerode ondersnavel', j: 'Zwarte snavel en doffere kleuren' },
    heel: {
      m: ['Man', 'Blauwgroen met oranje. De snavel is zwart.'],
      v: ['Vrouw', 'Zelfde kleuren, maar met een oranjerode ondersnavel.'],
      j: ['Jonge vogel', 'Doffer en groener, met donkere poten.']
    },
    uit: [180, 165, 320],
    weet: { m: 'Zwarte snavel en rode poten', v: 'Oranjerode ondersnavel', j: 'Donkere poten en een vage borstband' },
    toets: [240, 350, 560],
    d: [
      {
        n: 'snavel',
        p: [92, 182],
        r: { m: [105, 180], v: [112, 190], j: [105, 180] },
        z: [130, 178, 2.7],
        vak: [[98, 180, 84, 32]],
        t: {
          m: ['Zwarte snavel', 'Lang en spits als een dolk, om vis te vangen.'],
          v: ['Oranjerode ondersnavel', 'Hier zie je het verschil tussen man en vrouw.'],
          j: ['Zwarte snavel', 'Lijkt op die van de man. Kijk dus ook naar de poten.']
        }
      },
      {
        n: 'kruin',
        p: [245, 108],
        z: [245, 125, 2.7],
        vak: [[245, 110, 90, 42]],
        t: {
          m: ['Blauwgroene kruin', 'Vol lichtblauwe stipjes in nette rijen.'],
          v: ['Blauwgroene kruin', 'Vol lichtblauwe stipjes in nette rijen.'],
          j: ['Groene kruin', 'Groener en doffer dan bij de ouders.']
        }
      },
      {
        n: 'keel',
        p: [205, 226],
        z: [230, 215, 2.6],
        vak: [
          [205, 225, 52, 42],
          [310, 200, 44, 46]
        ],
        t: {
          m: ['Witte keel', 'Achter de wang zit nog zo’n witte vlek.'],
          v: ['Witte keel', 'Achter de wang zit nog zo’n witte vlek.'],
          j: ['Witte keel', 'Daaronder zie je een vage, donkere band.']
        }
      },
      {
        n: 'rug',
        p: [392, 285],
        z: [385, 290, 2.1],
        vak: [[392, 295, 58, 115]],
        t: {
          m: ['Felblauwe rug', 'Vliegt hij weg, dan zie je vooral deze blauwe flits.'],
          v: ['Felblauwe rug', 'Vliegt ze weg, dan zie je vooral deze blauwe flits.'],
          j: ['Blauwe rug', 'Al blauw, maar minder fel.']
        }
      },
      {
        n: 'borst',
        p: [215, 385],
        r: { m: [225, 370], v: [225, 370], j: [212, 290] },
        z: [235, 360, 1.9],
        vak: [[228, 375, 75, 135]],
        t: {
          m: ['Oranje borst', 'Fel oranje, van de borst tot onder de staart.'],
          v: ['Oranje borst', 'Net zo oranje als bij de man.'],
          j: ['Vage borstband', 'Een donkere veeg over de bleekoranje borst.']
        }
      },
      {
        n: 'poten',
        p: [300, 560],
        z: [300, 550, 2.4],
        vak: [[295, 560, 72, 62]],
        t: {
          m: ['Rode poten', 'Heel klein, maar felrood.'],
          v: ['Rode poten', 'Heel klein, maar felrood.'],
          j: ['Donkere poten', 'Die worden later pas rood.']
        }
      }
    ],
    les: () => plaatRij('ijsvogel', ['tik v 0', 'kleed m', 'tik m 3', 'kop v', 'tik j 5', 'kleed j', 'tik m 2', 'kop j'])
  },
  boomklever: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwarte oogstreep en heldere kleuren', v: 'Bruinere oogstreep en wat bleker', j: 'Vage, bruine oogstreep' },
    heel: {
      m: ['Man', 'Blauwgrijs met een zwarte oogstreep. De flanken zijn diep roodbruin.'],
      v: ['Vrouw', 'Lijkt sterk op de man, maar met fletsere flanken.'],
      j: ['Jonge vogel', 'Nog bleker dan de vrouw, met een vage oogstreep.']
    },
    uit: [160, 352, 290],
    weet: { m: 'Diep roodbruine flanken', v: 'Fletse flanken en een donkere oogstreep', j: 'Vage oogstreep en beige flanken' },
    toets: [310, 335, 600],
    d: [
      {
        n: 'snavel',
        p: [62, 408],
        z: [120, 395, 2.8],
        vak: [[72, 408, 64, 30]],
        t: {
          m: ['Lange, spitse snavel', 'Hiermee haalt hij insecten uit de schors.'],
          v: ['Lange, spitse snavel', 'Hiermee haalt ze insecten uit de schors.'],
          j: ['Lange, spitse snavel', 'Dezelfde vorm als bij de ouders.']
        }
      },
      {
        n: 'oogstreep',
        p: [225, 330],
        z: [195, 345, 2.7],
        vak: [[190, 338, 90, 34]],
        t: {
          m: ['Zwarte oogstreep', 'Loopt van de snavel door het oog tot in de nek.'],
          v: ['Donkere oogstreep', 'Iets bruiner dan bij de man.'],
          j: ['Vage oogstreep', 'Bruin en minder scherp.']
        }
      },
      {
        n: 'buik',
        p: [250, 425],
        z: [255, 410, 2.3],
        vak: [[255, 425, 100, 58]],
        t: {
          m: ['Oranje buik', 'De keel en wang zijn juist helder wit.'],
          v: ['Lichtoranje buik', 'De keel en wang zijn juist helder wit.'],
          j: ['Beige buik', 'Bleker dan bij de ouders.']
        }
      },
      {
        n: 'flank',
        p: [445, 350],
        z: [435, 335, 2.3],
        vak: [[450, 335, 66, 100]],
        t: {
          m: ['Roodbruine flank', 'Diep van kleur. Zo herken je de man.'],
          v: ['Fletse flank', 'Hier zie je het verschil met de man het best.'],
          j: ['Beige flank', 'Nog veel bleker dan bij de man.']
        }
      },
      {
        n: 'rug',
        p: [330, 245],
        z: [340, 255, 2.1],
        vak: [[335, 245, 135, 66]],
        t: {
          m: ['Blauwgrijze rug', 'Eén kleur, van zijn kruin tot zijn staart.'],
          v: ['Blauwgrijze rug', 'Een tintje bleker dan bij de man.'],
          j: ['Grijzige rug', 'Doffer dan bij de ouders.']
        }
      },
      {
        n: 'poten',
        p: [345, 540],
        z: [370, 515, 2.4],
        vak: [[370, 515, 80, 62]],
        t: {
          m: ['Sterke poten', 'Daarmee klimt hij ook met de kop omlaag.'],
          v: ['Sterke poten', 'Daarmee klimt ze ook met de kop omlaag.'],
          j: ['Lichte poten', 'Bleker dan bij een volwassen vogel.']
        }
      }
    ],
    les: () => plaatRij('boomklever', ['tik m 1', 'kleed v', 'tik m 4', 'tik v 3', 'kop m', 'tik j 1', 'kleed j', 'tik m 5'])
  },
  staartmees: {
    kl: { m: 'Volwassen', n: 'Witkop', j: 'Jong' },
    kop: { m: 'Zwarte wenkbrauw op een witte kop', n: 'Helemaal witte kop', j: 'Donkere wangen en een witte kruin' },
    heel: {
      m: ['Volwassen vogel', 'Wit bolletje met zwart en roze. Man en vrouw zien er hetzelfde uit.'],
      n: ['Witkop', 'In het noorden zijn alle koppen wit. In Nederland zie je er soms ook een.'],
      j: ['Jonge vogel', 'Donkere wangen, een rode oogring en nog geen roze.']
    },
    uit: [205, 190, 290],
    d: [
      {
        n: 'kop',
        p: [255, 155],
        r: { m: [255, 155], n: [245, 150], j: [255, 195] },
        z: [220, 175, 2.6],
        vak: [[225, 175, 112, 62]],
        t: {
          m: ['Zwarte wenkbrauw', 'Een brede streep van de kop naar de rug.'],
          n: ['Witte kop', 'Geen spoor van een donkere streep.'],
          j: ['Donkere wangen', 'Een brede, vage band rond het oog.']
        },
        q: { j: 'de donkere band' }
      },
      {
        n: 'snavel',
        p: [118, 215],
        z: [155, 212, 3.1],
        vak: [[122, 214, 38, 30]],
        t: {
          m: ['Kort snaveltje', 'Stomp en heel klein. Hij eet vooral insecten.'],
          n: ['Kort snaveltje', 'Stomp en heel klein. Hij eet vooral insecten.'],
          j: ['Kort snaveltje', 'Net zo klein als bij de ouders.']
        },
        q: { m: 'het korte snaveltje', n: 'het korte snaveltje', j: 'het korte snaveltje' }
      },
      {
        n: 'schouder',
        p: [345, 310],
        z: [340, 320, 2.3],
        vak: [[345, 320, 62, 95]],
        t: {
          m: ['Roze schouder', 'Een zachtroze vlak tussen al het zwart.'],
          n: ['Roze schouder', 'Net als bij een vogel met een zwarte wenkbrauw.'],
          j: ['Bruine schouder', 'Voor zijn eerste winter ruit hij. Dan komt het roze.']
        }
      },
      {
        n: 'buik',
        p: [195, 370],
        z: [215, 370, 2],
        vak: [[205, 370, 82, 105]],
        t: {
          m: ['Donzige buik', 'Hij zet zijn veren vaak op. Zo lijkt hij wel een balletje.'],
          n: ['Donzige buik', 'Wit, met een vleugje roze onderaan.'],
          j: ['Donzige buik', 'Wit, zonder roze.']
        }
      },
      {
        n: 'poten',
        p: [285, 520],
        z: [280, 510, 2.4],
        vak: [[262, 525, 82, 66]],
        t: {
          m: ['Dunne pootjes', 'Vaak hangt hij ondersteboven aan een takje.'],
          n: ['Dunne pootjes', 'Vaak hangt hij ondersteboven aan een takje.'],
          j: ['Dunne pootjes', 'Donker, net als bij de ouders.']
        }
      },
      {
        n: 'staart',
        p: [560, 560],
        z: [545, 550, 1.9],
        vak: [[560, 565, 165, 150]],
        t: {
          m: ['Lange staart', 'Meer dan de helft van zijn lengte is staart.'],
          n: ['Lange staart', 'Zwart, met wit langs de rand.'],
          j: ['Lange staart', 'Al zwart, met wit langs de rand.']
        }
      }
    ],
    les: () => plaatRij('staartmees', ['tik m 0', 'kleed j', 'tik m 5', 'kop n', 'tik m 2', 'kleed n', 'kop j', 'tik m 1'])
  },
  grotebontespecht: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Rode vlek in de nek', v: 'Geen rood op de kop', j: 'Rode kruin' },
    heel: {
      m: ['Man', 'Zwart-wit, met een rode vlek in de nek.'],
      v: ['Vrouw', 'Dezelfde tekening, maar zonder rood in de nek.'],
      j: ['Jonge vogel', 'Rode kruin en een roze onderbuik.']
    },
    uit: [396, 142, 300],
    d: [
      {
        n: 'kruin',
        p: [405, 82],
        z: [410, 138, 2.8],
        vak: [[410, 90, 76, 36]],
        t: {
          m: ['Zwarte kruin', 'Alleen een jonge vogel heeft hier rood.'],
          v: ['Zwarte kruin', 'Alleen een jonge vogel heeft hier rood.'],
          j: ['Rode kruin', 'Bij jonge vrouwtjes is die vaak kleiner.']
        }
      },
      {
        n: 'nek',
        p: [478, 140],
        z: [450, 140, 2.8],
        vak: [[478, 136, 42, 52]],
        t: {
          m: ['Rode nekvlek', 'Alleen de man heeft hem.'],
          v: ['Zwarte nek', 'Geen rood, dus een vrouw.'],
          j: ['Zwarte nek', 'Bij een jong zit het rood op de kruin.']
        }
      },
      {
        n: 'snavel',
        p: [292, 152],
        z: [330, 145, 2.7],
        vak: [[305, 148, 64, 30]],
        t: {
          m: ['Stevige snavel', 'Hiermee roffelt hij tien tot zestien keer per seconde.'],
          v: ['Stevige snavel', 'Ook de vrouw roffelt, maar minder vaak.'],
          j: ['Stevige snavel', 'Gemaakt om in hout te hakken.']
        }
      },
      {
        n: 'schouder',
        p: [462, 310],
        z: [460, 310, 2.2],
        vak: [[462, 322, 46, 95]],
        t: {
          m: ['Witte schoudervlek', 'Groot en ovaal. Ook van ver goed te zien.'],
          v: ['Witte schoudervlek', 'Groot en ovaal. Ook van ver goed te zien.'],
          j: ['Witte schoudervlek', 'Bij een jong is het wit iets doffer.']
        }
      },
      {
        n: 'buik',
        p: [402, 500],
        z: [410, 495, 2.5],
        vak: [[410, 505, 62, 66]],
        t: {
          m: ['Rode onderbuik', 'Felrood, tot onder de staart.'],
          v: ['Rode onderbuik', 'Net zo rood als bij de man.'],
          j: ['Roze onderbuik', 'Nog niet zo fel als bij de ouders.']
        }
      },
      {
        n: 'staart',
        p: [365, 640],
        z: [370, 584, 2.2],
        vak: [[368, 640, 92, 105]],
        t: {
          m: ['Stijve staart', 'Daarmee steunt hij tegen de stam.'],
          v: ['Stijve staart', 'Daarmee steunt ze tegen de stam.'],
          j: ['Stijve staart', 'Meteen al een steun bij het klimmen.']
        }
      }
    ],
    les: () => plaatRij('grotebontespecht', ['tik m 1', 'kleed v', 'tik m 3', 'kop j', 'tik j 0', 'kleed m', 'kop v', 'tik m 5'])
  },
  spreeuw: {
    kl: { m: 'Zomer', w: 'Winter', j: 'Jong' },
    kop: { m: 'Gele snavel en veel glans', w: 'Donkere snavel en veel stippen', j: 'Grijsbruin met een lichte keel' },
    heel: {
      m: ['Spreeuw in de zomer', 'Glanzend zwart met een gele snavel. Dit is een man.'],
      w: ['Spreeuw in de winter', 'Vol lichte stippen, met een donkere snavel.'],
      j: ['Jonge spreeuw', 'Grijsbruin, zonder glans.']
    },
    uit: [172, 158, 300],
    d: [
      {
        n: 'snavel',
        p: [82, 172],
        z: [125, 165, 2.8],
        vak: [[95, 170, 64, 30]],
        t: {
          m: ['Gele snavel', 'Blauwgrijs aan de voet: een man. Bij een vrouw is die roze.'],
          w: ['Donkere snavel', 'Pas tegen de zomer wordt hij geel.'],
          j: ['Donkere snavel', 'Net zo spits als bij de ouders.']
        }
      },
      {
        n: 'borst',
        p: [165, 285],
        z: [190, 290, 2],
        vak: [[185, 305, 66, 118]],
        t: {
          m: ['Glanzende borst', 'Van dichtbij zie je paars en groen.'],
          w: ['Gestippelde borst', 'Nieuwe veren hebben witte puntjes. Die slijten er langzaam af.'],
          j: ['Grijsbruine borst', 'Nog zonder glans.']
        }
      },
      {
        n: 'rug',
        p: [372, 250],
        z: [380, 250, 2.1],
        vak: [[400, 260, 92, 115]],
        t: {
          m: ['Donkere rug', 'Met nog een paar lichte stipjes.'],
          w: ['Gestippelde rug', 'Op de rug zijn de stippen beige.'],
          j: ['Bruine rug', 'Egaal, zonder stippen.']
        }
      },
      {
        n: 'vleugel',
        p: [350, 385],
        z: [360, 390, 2.1],
        vak: [[360, 385, 95, 95]],
        t: {
          m: ['Donkere vleugel', 'Elke veer heeft een smal, bruin randje.'],
          w: ['Donkere vleugel', 'Elke veer heeft een smal, bruin randje.'],
          j: ['Bruine vleugel', 'Elke veer heeft een lichter randje.']
        }
      },
      {
        n: 'poten',
        p: [290, 555],
        z: [300, 550, 2.4],
        vak: [[295, 565, 90, 68]],
        t: {
          m: ['Rozerode poten', 'Op de grond loopt hij een beetje waggelend.'],
          w: ['Rozerode poten', 'In de winter zijn ze wat donkerder.'],
          j: ['Rozerode poten', 'Op de grond loopt hij een beetje waggelend.']
        }
      },
      {
        n: 'staart',
        p: [585, 605],
        z: [570, 585, 2.2],
        vak: [[580, 605, 85, 80]],
        t: {
          m: ['Korte staart', 'Een merel heeft juist een lange staart.'],
          w: ['Korte staart', 'Een merel heeft juist een lange staart.'],
          j: ['Korte staart', 'Zo herken je hem naast een jonge merel.']
        }
      }
    ],
    les: () => plaatRij('spreeuw', ['tik m 0', 'kleed w', 'tik m 5', 'kop j', 'tik w 1', 'kleed j', 'kop m', 'tik m 1'])
  },
  gaai: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Lichte kruin met zwarte streepjes', j: 'Roodbruine kruin en een grijzere snavel' },
    heel: {
      m: ['Volwassen vogel', 'Roze-bruin met blauw in de vleugel. Man en vrouw lijken sterk op elkaar.'],
      j: ['Jonge vogel', 'Donkerder en roder bruin.']
    },
    uit: [170, 145, 310],
    d: [
      {
        n: 'kruin',
        p: [215, 80],
        z: [200, 100, 2.7],
        vak: [[205, 90, 92, 42]],
        t: { m: ['Gestreepte kruin', 'Die zet hij op als hij opgewonden is.'], j: ['Roodbruine kruin', 'Donkerder dan bij een volwassen vogel.'] }
      },
      {
        n: 'snavel',
        p: [78, 155],
        z: [120, 155, 2.8],
        vak: [[88, 155, 58, 34]],
        t: { m: ['Sterke snavel', 'Daarmee hakt hij noten en slakkenhuizen open.'], j: ['Grijze snavel', 'Lichter dan bij een volwassen vogel.'] }
      },
      {
        n: 'snor',
        p: [165, 210],
        z: [180, 195, 2.8],
        vak: [[160, 205, 42, 58]],
        t: { m: ['Zwarte snorstreep', 'Een brede streep langs een witte keel.'], j: ['Zwarte snorstreep', 'Meteen al goed te zien.'] }
      },
      {
        n: 'blauw',
        p: [282, 318],
        z: [285, 310, 2.7],
        vak: [[280, 315, 66, 60]],
        t: {
          m: ['Blauwe vleugelvlek', 'Lichtblauwe veertjes met fijne, zwarte bandjes.'],
          j: ['Blauwe vleugelvlek', 'Net zo blauw als bij de ouders.']
        }
      },
      {
        n: 'wit',
        p: [362, 392],
        z: [365, 385, 2.4],
        vak: [[355, 385, 72, 68]],
        t: { m: ['Witte vleugelvlek', 'Die valt vooral op als hij vliegt.'], j: ['Witte vleugelvlek', 'Die valt vooral op als hij vliegt.'] }
      },
      {
        n: 'stuit',
        p: [495, 480],
        z: [490, 480, 2.3],
        vak: [[502, 502, 90, 66]],
        t: {
          m: ['Witte stuit', 'Vliegt hij weg, dan zie je wit boven een zwarte staart.'],
          j: ['Witte stuit', 'Vliegt hij weg, dan zie je wit boven een zwarte staart.']
        }
      }
    ],
    les: () => plaatRij('gaai', ['tik m 3', 'kleed j', 'tik m 2', 'kop m', 'tik m 0', 'tik j 1', 'kop j', 'tik m 5'])
  },
  boomkruiper: {
    kl: { m: 'Boomkruiper', n: 'Taigaboomkruiper' },
    kop: { m: 'Lange snavel en een vuilwitte wenkbrauw', n: 'Kortere snavel en een helder witte wenkbrauw' },
    heel: {
      m: ['Boomkruiper', 'Bruin als schors. Man en vrouw zien er hetzelfde uit.'],
      n: ['Taigaboomkruiper', 'Zijn zeldzame dubbelganger: warmer bruin en witter van onderen.']
    },
    uit: [465, 150, 290],
    weet: { m: 'Grijsbruin, met beige flanken', n: 'Warm bruin, met een helder witte buik' },
    toets: [410, 380, 700],
    d: [
      {
        n: 'snavel',
        p: [385, 40],
        r: { m: [408, 58], n: [420, 65] },
        z: [420, 135, 2.9],
        vak: [[412, 62, 62, 52]],
        t: {
          m: ['Lange, kromme snavel', 'Als een pincet haalt hij insecten uit de schors.'],
          n: ['Kortere snavel', 'Vaak iets korter, maar dat verschil is klein.']
        }
      },
      {
        n: 'wenkbrauw',
        p: [515, 122],
        r: { m: [508, 160], n: [512, 160] },
        z: [490, 150, 3],
        vak: [[505, 160, 34, 72]],
        t: { m: ['Vuilwitte wenkbrauw', 'Vaag en niet zo fel.'], n: ['Witte wenkbrauw', 'Helder wit en goed te zien.'] }
      },
      {
        n: 'buik',
        p: [390, 240],
        r: { m: [400, 350], n: [400, 350] },
        z: [410, 300, 2.1],
        vak: [[405, 280, 60, 150]],
        t: {
          m: ['Beige flanken', 'De keel is wit, maar naar onderen wordt hij vuiler.'],
          n: ['Witte buik', 'Tot onderaan wit. Let op: dit lijkt sneller zo dan het is.']
        }
      },
      {
        n: 'vleugel',
        p: [490, 365],
        z: [490, 350, 2.4],
        vak: [[490, 370, 56, 130]],
        t: {
          m: ['Schutkleur', 'Strepen en stippen: tegen een stam valt hij bijna weg.'],
          n: ['Schutkleur', 'Iets warmer bruin, met wat meer vlekjes.']
        }
      },
      {
        n: 'poten',
        p: [305, 285],
        z: [310, 330, 2.4],
        vak: [[305, 330, 80, 100]],
        t: {
          m: ['Korte tenen', 'Daar komt zijn wetenschappelijke naam vandaan.'],
          n: ['Langere tenen', 'Gemiddeld iets langer. Buiten zie je dat bijna nooit.']
        },
        q: { m: 'de poten', n: 'de poten' }
      },
      {
        n: 'staart',
        p: [450, 620],
        z: [440, 570, 2.1],
        vak: [[448, 610, 60, 125]],
        t: {
          m: ['Stijve staart', 'Daarmee steunt hij tegen de stam, net als een specht.'],
          n: ['Stijve staart', 'Daarmee steunt hij tegen de stam, net als een specht.']
        }
      }
    ],
    les: () => plaatRij('boomkruiper', ['tik m 0', 'kleed n', 'tik m 5', 'kop m', 'tik n 1', 'kleed m', 'kop n', 'tik m 3'])
  },
  zanglijster: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Egaal bruine kruin', j: 'Lichte streepjes op de kruin en een geel hoekje aan de snavel' },
    heel: {
      m: ['Volwassen vogel', 'Bruin van boven, vol donkere vlekken van onderen. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Met lichte streepjes op de rug.']
    },
    uit: [180, 152, 290],
    d: [
      {
        n: 'snavel',
        p: [100, 160],
        z: [140, 155, 2.8],
        vak: [[108, 161, 56, 30]],
        t: { m: ['Snavel met geel', 'Donker van boven, geel aan de voet van onderen.'], j: ['Gele mondhoek', 'Dat geel hoort bij een jonge vogel.'] }
      },
      {
        n: 'baardstreep',
        p: [158, 235],
        z: [185, 215, 2.7],
        vak: [[160, 222, 42, 60]],
        t: { m: ['Donkere baardstreep', 'Een rijtje vlekjes langs de keel.'], j: ['Donkere baardstreep', 'Net als bij de ouders.'] }
      },
      {
        n: 'borst',
        p: [180, 375],
        z: [205, 370, 2],
        vak: [[195, 380, 80, 110]],
        t: { m: ['Gevlekte borst', 'De vlekken lijken op een V of een hartje.'], j: ['Gevlekte borst', 'De vlekken zitten er meteen al op.'] }
      },
      {
        n: 'rug',
        p: [360, 225],
        z: [350, 240, 2.1],
        vak: [[360, 235, 92, 105]],
        t: { m: ['Bruine rug', 'Effen, zonder strepen of vlekken.'], j: ['Gestreepte rug', 'Lichte streepjes, die later verdwijnen.'] }
      },
      {
        n: 'poten',
        p: [310, 560],
        z: [320, 555, 2.4],
        vak: [[295, 565, 90, 68]],
        t: { m: ['Roze poten', 'Hij rent een stukje, staat stil en kijkt.'], j: ['Roze poten', 'Net als bij de ouders.'] }
      },
      {
        n: 'slak',
        p: [718, 628],
        z: [600, 570, 2],
        vak: [[705, 632, 76, 52]],
        t: {
          m: ['Een kapotte slak', 'Op een vaste steen slaat hij slakkenhuizen stuk. Dat is zijn smidse.'],
          j: ['Een kapotte slak', 'Een jong moet dat nog leren. Eerst speelt het ermee.']
        },
        q: { m: 'het kapotte slakkenhuis', j: 'het kapotte slakkenhuis' }
      }
    ],
    les: () => plaatRij('zanglijster', ['tik m 2', 'kleed j', 'tik m 5', 'kop m', 'tik m 1', 'tik j 3', 'kop j', 'tik m 0'])
  },
  groenling: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Groen en geel, met een grijze wang', v: 'Grijsbruin met een vleugje groen', j: 'Bruin met donkere streepjes' },
    heel: {
      m: ['Man', 'Olijfgroen, met felgeel in de vleugel en de staart.'],
      v: ['Vrouw', 'Grijzer en bruiner, met minder geel.'],
      j: ['Jonge vogel', 'Bruin en gestreept, maar het geel zit er al.']
    },
    uit: [182, 152, 300],
    d: [
      {
        n: 'snavel',
        p: [108, 165],
        z: [140, 158, 2.8],
        vak: [[114, 164, 52, 42]],
        t: {
          m: ['Dikke snavel', 'Bleekroze en kegelvormig: daarmee kraakt hij zaden.'],
          v: ['Dikke snavel', 'Bleekroze en kegelvormig: daarmee kraakt ze zaden.'],
          j: ['Dikke snavel', 'Al meteen net zo stevig.']
        }
      },
      {
        n: 'wang',
        p: [235, 192],
        z: [215, 175, 2.7],
        vak: [[235, 192, 52, 50]],
        t: {
          m: ['Grijze wang', 'Zacht grijs tussen het groen.'],
          v: ['Grijsbruine wang', 'Steekt bijna niet af.'],
          j: ['Bruine wang', 'Zonder duidelijk vlak.']
        }
      },
      {
        n: 'borst',
        p: [165, 335],
        z: [195, 330, 2],
        vak: [[185, 340, 74, 125]],
        t: {
          m: ['Geelgroene borst', 'In de zon lijkt hij bijna geel.'],
          v: ['Grijsgroene borst', 'Veel minder geel dan bij de man.'],
          j: ['Gestreepte borst', 'Alleen een jonge vogel heeft zulke duidelijke streepjes.']
        }
      },
      {
        n: 'rug',
        p: [372, 238],
        z: [360, 245, 2.1],
        vak: [[375, 245, 92, 108]],
        t: {
          m: ['Olijfgroene rug', 'Effen, zonder strepen.'],
          v: ['Grijsbruine rug', 'Met een paar vage streepjes.'],
          j: ['Gestreepte rug', 'Bruin, met donkere streepjes.']
        }
      },
      {
        n: 'vleugel',
        p: [445, 490],
        z: [440, 480, 2.5],
        vak: [[440, 485, 88, 50]],
        t: {
          m: ['Gele vleugelrand', 'Ook als hij zit, zie je die gele streep goed.'],
          v: ['Gele vleugelrand', 'Smaller en bleker dan bij de man.'],
          j: ['Gele vleugelrand', 'Zo herken je ook een jonge groenling.']
        }
      },
      {
        n: 'staart',
        p: [570, 575],
        r: { m: [555, 581], v: [555, 581], j: [555, 581] },
        z: [555, 560, 2.2],
        vak: [[575, 575, 88, 86]],
        t: {
          m: ['Geel in de staart', 'Vliegt hij weg, dan zie je twee gele vlakken.'],
          v: ['Geel in de staart', 'Iets minder fel dan bij de man.'],
          j: ['Geel in de staart', 'Vliegt hij weg, dan zie je twee gele vlakken.']
        }
      }
    ],
    les: () => plaatRij('groenling', ['tik m 4', 'kleed v', 'tik m 0', 'kop j', 'tik m 5', 'kleed j', 'kop m', 'tik j 2'])
  },
  heggenmus: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijze kop en een roodbruin oog', j: 'Bruine kop en een donker oog' },
    heel: {
      m: ['Volwassen vogel', 'Loodgrijze kop en borst, gestreepte rug. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Bruiner, met veel meer strepen.']
    },
    uit: [185, 155, 280],
    weet: { m: 'Effen grijze borst', j: 'Bruine borst met strepen' },
    d: [
      {
        n: 'snavel',
        p: [118, 165],
        z: [150, 160, 3],
        vak: [[122, 166, 48, 28]],
        t: {
          m: ['Dunne snavel', 'Geen mus dus: een echte mus heeft een dikke snavel.'],
          j: ['Dunne snavel', 'Lichter aan de voet, met een roze mondhoek.']
        }
      },
      {
        n: 'wang',
        p: [232, 175],
        z: [215, 160, 2.8],
        vak: [[230, 175, 44, 44]],
        t: { m: ['Bruine wang', 'Met fijne streepjes, midden in het grijs.'], j: ['Bruine wang', 'Valt minder op, want de hele kop is bruin.'] }
      },
      {
        n: 'borst',
        p: [170, 285],
        z: [195, 290, 2.1],
        vak: [[185, 290, 66, 110]],
        t: { m: ['Grijze borst', 'Effen loodgrijs. Daaraan herken je hem meteen.'], j: ['Gestreepte borst', 'Bruiner dan bij de ouders.'] }
      },
      {
        n: 'rug',
        p: [375, 245],
        z: [360, 255, 2.1],
        vak: [[372, 255, 92, 108]],
        t: {
          m: ['Gestreepte rug', 'Warm bruin met zwarte strepen, net als een huismus.'],
          j: ['Gestreepte rug', 'Even donker gestreept als bij de ouders.']
        }
      },
      {
        n: 'flank',
        p: [265, 445],
        z: [270, 430, 2.3],
        vak: [[275, 445, 96, 62]],
        t: {
          m: ['Streepjes op de flank', 'Bruin en vaag, op een lichtere ondergrond.'],
          j: ['Streepjes op de flank', 'Donkerder en scherper dan bij de ouders.']
        }
      },
      {
        n: 'poten',
        p: [305, 545],
        z: [310, 545, 2.4],
        vak: [[290, 550, 86, 66]],
        t: {
          m: ['Roodbruine pootjes', 'Hij scharrelt laag bij de grond, onder struiken.'],
          j: ['Roodbruine pootjes', 'Hij scharrelt laag bij de grond, onder struiken.']
        }
      }
    ],
    les: () => plaatRij('heggenmus', ['tik m 2', 'kleed j', 'tik m 0', 'kop m', 'tik m 3', 'kleed m', 'kop j', 'tik m 1'])
  },
  ekster: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Glanzend zwart met een donker oog', j: 'Dof zwart met een lichter oog' },
    heel: {
      m: ['Volwassen vogel', 'Zwart-wit, met een blauwe en groene glans. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Doffer, met een kortere staart.']
    },
    uit: [145, 140, 300],
    weet: { m: 'Heel lange staart met veel glans', j: 'Kortere staart met weinig glans' },
    toets: [410, 390, 780],
    d: [
      {
        n: 'snavel',
        p: [70, 145],
        z: [138, 140, 2.8],
        vak: [[76, 143, 56, 36]],
        t: { m: ['Sterke snavel', 'Hij eet bijna alles: vooral insecten, maar ook aas en zaad.'], j: ['Sterke snavel', 'Met een roze mondhoek.'] }
      },
      {
        n: 'borst',
        p: [150, 225],
        z: [175, 230, 2.4],
        vak: [[150, 225, 60, 68]],
        t: { m: ['Zwarte borst', 'Scherp afgesneden van de witte buik.'], j: ['Doffe borst', 'Roetzwart, nog bijna zonder glans.'] }
      },
      {
        n: 'schouder',
        p: [285, 245],
        z: [285, 255, 2.5],
        vak: [[282, 250, 82, 58]],
        t: {
          m: ['Witte schouder', 'In de vlucht zie je twee witte vlakken op de rug.'],
          j: ['Witte schouder', 'Meteen al goed te zien.']
        }
      },
      {
        n: 'vleugel',
        p: [335, 365],
        z: [335, 355, 2.4],
        vak: [[330, 355, 100, 72]],
        t: {
          m: ['Blauwe glans', 'In de schaduw lijkt de vleugel zwart. In de zon wordt hij blauw.'],
          j: ['Weinig glans', 'Een jonge ekster is nog dof.']
        }
      },
      {
        n: 'buik',
        p: [205, 365],
        z: [220, 365, 2.2],
        vak: [[215, 370, 92, 62]],
        t: { m: ['Witte buik', 'Helder wit, met zwart onder de staart.'], j: ['Witte buik', 'Iets minder helder.'] }
      },
      {
        n: 'staart',
        p: [600, 585],
        r: { m: [610, 585], j: [545, 525] },
        z: [560, 545, 1.8],
        vak: [[600, 575, 170, 150]],
        t: { m: ['Lange staart', 'Ongeveer de helft van zijn lengte. Groen, blauw en paars in de zon.'], j: ['Kortere staart', 'Moet nog groeien.'] }
      }
    ],
    les: () => plaatRij('ekster', ['tik m 5', 'kleed j', 'tik m 2', 'kop m', 'tik m 3', 'kleed m', 'kop j', 'tik m 1'])
  }
};
