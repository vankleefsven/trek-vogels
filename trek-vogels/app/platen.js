// Gegevens van de getekende vogels, gebruikt door plaat.js. Maten in tekeneenheden (800 breed, 760 hoog).
// kl = kleden, kop = korte tekst bij de kop, heel = tekst bij de hele vogel, uit = uitsnede van de kop [x, y, breedte], toets = andere uitsnede voor de vraag met koppen, weet = uitleg na een vraag.
// d = details: p = plek van de stip, r = plek van de ring als je bent ingezoomd, z = midden en vergroting, vak = waar je mag tikken (ellipsen), t = tekst per kleed, q = hoe het detail in de vraag heet.
// ruim = een grotere ring, om een oog heen. uitk en bij = eigen uitsnede en eigen plekken voor een kleed dat kleiner getekend is, zoals een kuiken.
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
        ruim: 1,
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
  },
  houtduif: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte vlek in de hals en een geel oog', j: 'Geen witte vlek, en een grijzere snavel' },
    heel: {
      m: ['Volwassen vogel', 'Grijs met een roze borst. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Lichter grijs, en nog zonder wit in de hals.']
    },
    uit: [185, 135, 290],
    d: [
      {
        n: 'snavel',
        p: [104, 128],
        z: [150, 122, 2.8],
        vak: [[110, 126, 50, 34]],
        t: { m: ['Geelroze snavel', 'Kort, met een rode voet.'], j: ['Grijzere snavel', 'Die kleurt later pas mooi bij.'] }
      },
      {
        n: 'halsvlek',
        p: [252, 190],
        z: [225, 180, 2.6],
        vak: [[252, 190, 44, 58]],
        t: {
          m: ['Witte halsvlek', 'Aan elke kant van de hals zit er een. Daaraan herken je hem meteen.'],
          j: ['Nog geen halsvlek', 'Die komt pas na ongeveer zes maanden.']
        }
      },
      {
        n: 'borst',
        p: [165, 320],
        z: [200, 315, 2],
        vak: [[172, 320, 74, 115]],
        t: { m: ['Roze borst', 'Zacht roze, tussen al dat grijs.'], j: ['Vale borst', 'Nog niet zo roze als bij de ouders.'] }
      },
      {
        n: 'vleugel',
        p: [300, 375],
        z: [310, 370, 2.1],
        vak: [
          [300, 372, 62, 72],
          [246, 318, 40, 48],
          [350, 432, 48, 40]
        ],
        t: {
          m: ['Witte vleugelstreep', 'Vliegt hij weg, dan zie je een brede witte baan.'],
          j: ['Witte vleugelstreep', 'Die heeft een jonge houtduif al wel.']
        }
      },
      {
        n: 'poten',
        p: [333, 552],
        z: [310, 550, 2.3],
        vak: [[292, 565, 88, 60]],
        t: { m: ['Korte roze poten', 'Hij stapt rond op zoek naar zaden en bessen.'], j: ['Korte roze poten', 'Net als bij de ouders.'] }
      },
      {
        n: 'staart',
        p: [645, 655],
        z: [595, 620, 2.1],
        vak: [[640, 650, 76, 70]],
        t: {
          m: ['Zwarte eindband', 'Een brede band aan het einde van de staart.'],
          j: ['Zwarte eindband', 'Een brede band aan het einde van de staart.']
        }
      }
    ],
    les: () => plaatRij('houtduif', ['tik m 1', 'kleed j', 'tik m 3', 'kop m', 'tik m 0', 'kleed m', 'kop j', 'tik j 5'])
  },
  turksetortel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte nekband en een rood oog', j: 'Bijna geen nekband en een bruin oog' },
    heel: {
      m: ['Volwassen vogel', 'Licht beigegrijs, met een zwarte nekband. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Bijna hetzelfde, maar zonder duidelijke nekband.']
    },
    uit: [185, 140, 290],
    d: [
      {
        n: 'ogen',
        ruim: 1,
        p: [170, 104],
        z: [175, 118, 2.9],
        vak: [[170, 106, 36, 34]],
        t: { m: ['Rood oog', 'Van een afstand lijkt het gewoon zwart.'], j: ['Bruin oog', 'Bij de ouders is het rood.'] },
        q: { m: 'het rode oog', j: 'het bruine oog' }
      },
      {
        n: 'nekband',
        p: [238, 178],
        z: [225, 170, 2.7],
        vak: [[238, 176, 54, 38]],
        t: { m: ['Zwarte nekband', 'Een halve ring met een wit randje.'], j: ['Vage nekband', 'De zwarte band moet nog komen.'] }
      },
      {
        n: 'borst',
        p: [165, 320],
        z: [200, 315, 2],
        vak: [[172, 320, 74, 115]],
        t: { m: ['Lichte borst', 'Beige met een vleugje roze.'], j: ['Lichte borst', 'Beige, net als de rest.'] }
      },
      {
        n: 'vleugel',
        p: [375, 350],
        z: [360, 345, 2.1],
        vak: [[365, 345, 90, 108]],
        t: { m: ['Beigegrijze vleugel', 'Effen, zonder vlekken of strepen.'], j: ['Beigegrijze vleugel', 'Met lichte randjes aan de veren.'] }
      },
      {
        n: 'poten',
        p: [333, 552],
        z: [310, 550, 2.3],
        vak: [[292, 565, 88, 60]],
        t: { m: ['Korte rode poten', 'Hij trippelt vaak rond bij huizen en boerderijen.'], j: ['Korte rode poten', 'Net als bij de ouders.'] }
      },
      {
        n: 'staart',
        p: [625, 650],
        z: [590, 577, 2.1],
        vak: [[630, 655, 90, 78]],
        t: {
          m: ['Wit in de staart', 'Van onderen is de staart voor de helft wit.'],
          j: ['Wit in de staart', 'Van onderen is de staart voor de helft wit.']
        },
        q: { m: 'het wit in de staart', j: 'het wit in de staart' }
      }
    ],
    les: () => plaatRij('turksetortel', ['tik m 1', 'kleed j', 'tik m 5', 'kop m', 'tik m 0', 'kleed m', 'kop j', 'tik m 4'])
  },
  kauw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bijna wit oog en een grijze nek', j: 'Lichtblauw oog en een vagere nek' },
    heel: {
      m: ['Volwassen vogel', 'Zwart met een grijze nek en een licht oog. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Doffer, met een lichtblauw oog.']
    },
    uit: [170, 145, 290],
    d: [
      {
        n: 'ogen',
        ruim: 1,
        p: [160, 132],
        z: [160, 140, 2.9],
        vak: [[160, 132, 36, 34]],
        t: { m: ['Zilverwit oog', 'Dat valt meteen op in zijn zwarte kop.'], j: ['Lichtblauw oog', 'Na ongeveer een jaar is het bijna wit.'] },
        q: { m: 'het zilverwitte oog', j: 'het lichtblauwe oog' }
      },
      {
        n: 'nek',
        p: [250, 168],
        z: [225, 165, 2.6],
        vak: [[245, 162, 50, 62]],
        t: { m: ['Grijze nek', 'Steekt mooi af tegen de zwarte pet.'], j: ['Grijzige nek', 'Het verschil met de rest is nog klein.'] }
      },
      {
        n: 'borst',
        p: [170, 340],
        z: [205, 335, 2],
        vak: [[180, 340, 72, 112]],
        t: { m: ['Donkergrijze borst', 'Net iets lichter dan de vleugels.'], j: ['Bruinzwarte borst', 'Doffer dan bij de ouders.'] }
      },
      {
        n: 'vleugel',
        p: [370, 350],
        z: [360, 345, 2.1],
        vak: [[360, 350, 92, 108]],
        t: { m: ['Zwarte vleugel', 'In de zon glanst hij een beetje.'], j: ['Zwarte vleugel', 'Nog bijna zonder glans.'] }
      },
      {
        n: 'poten',
        p: [314, 535],
        z: [300, 545, 2.3],
        vak: [[278, 550, 88, 66]],
        t: { m: ['Zwarte poten', 'Met korte pasjes stapt hij vlot en rechtop rond.'], j: ['Zwarte poten', 'Net als bij de ouders.'] }
      },
      {
        n: 'schoorsteen',
        p: [345, 690],
        z: [360, 558, 1.9],
        vak: [[345, 690, 235, 72]],
        t: {
          m: ['Bakstenen schoorsteen', 'In het voorjaar keurt hij schoorstenen als plek voor een nest.'],
          j: ['Bakstenen schoorsteen', "Misschien is dit jong wel in zo'n schoorsteen geboren."]
        }
      }
    ],
    les: () => plaatRij('kauw', ['tik m 0', 'kleed j', 'tik m 1', 'kop m', 'tik m 5', 'kleed m', 'kop j', 'tik m 2'])
  },
  sijs: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwarte pet en een zwart vlekje onder de snavel', v: 'Groengrijs met fijne streepjes', j: 'Bruiner, met veel streepjes' },
    heel: {
      m: ['Man', 'Felgeel en groen, met een zwarte pet.'],
      v: ['Vrouw', 'Lichter en gestreept, zonder zwart op de kop.'],
      j: ['Jonge vogel', 'Lijkt op de vrouw, maar doffer en met meer streepjes.']
    },
    uit: [185, 150, 290],
    d: [
      {
        n: 'pet',
        p: [215, 100],
        z: [205, 135, 2.7],
        vak: [[212, 108, 64, 34]],
        t: {
          m: ['Zwarte pet', 'Alleen het mannetje heeft er een.'],
          v: ['Geen pet', 'Haar kruin is groengrijs met streepjes.'],
          j: ['Geen pet', 'Ook een jong mannetje heeft hem nog niet.']
        }
      },
      {
        n: 'snavel',
        p: [116, 166],
        z: [150, 160, 2.8],
        vak: [[122, 166, 48, 32]],
        t: {
          m: ['Spitse snavel', 'Klein en kegelvormig, om zaadjes mee te pakken.'],
          v: ['Spitse snavel', 'Klein en kegelvormig, om zaadjes mee te pakken.'],
          j: ['Spitse snavel', 'Met nog een geel hoekje.']
        }
      },
      {
        n: 'vleugel',
        p: [315, 325],
        z: [310, 325, 2.4],
        vak: [[310, 320, 66, 62]],
        t: {
          m: ['Gele vleugelstreep', 'Fel geel op een zwarte vleugel.'],
          v: ['Gele vleugelstreep', 'Iets bleker dan bij de man.'],
          j: ['Gele vleugelstreep', 'Bleekgeel, maar goed te zien.']
        }
      },
      {
        n: 'flank',
        p: [270, 465],
        z: [275, 445, 2.2],
        vak: [[280, 465, 90, 50]],
        t: {
          m: ['Streepjes op de flank', 'Alleen laag op de buik. Zijn borst is effen geel.'],
          v: ['Streepjes op de flank', 'Ze beginnen al bij de borst.'],
          j: ['Streepjes op de flank', 'Bij een jonge vogel zit alles vol.']
        }
      },
      {
        n: 'staart',
        p: [575, 585],
        z: [555, 565, 2.3],
        vak: [[570, 580, 82, 72]],
        t: {
          m: ['Geel in de staart', 'De punt is zwart, met een inkeping.'],
          v: ['Geel in de staart', 'Iets minder fel.'],
          j: ['Geel in de staart', 'Bleker dan bij de ouders.']
        },
        q: { m: 'het geel in de staart', v: 'het geel in de staart', j: 'het geel in de staart' }
      },
      {
        n: 'elzentak',
        p: [690, 430],
        z: [598, 430, 2],
        vak: [[690, 420, 56, 130]],
        t: {
          m: ['Proppen van de els', 'Zaad van els en berk vindt hij het lekkerst.'],
          v: ['Proppen van de els', 'Zaad van els en berk vindt ze het lekkerst.'],
          j: ['Proppen van de els', 'Zaad van els en berk vindt hij het lekkerst.']
        }
      }
    ],
    les: () => plaatRij('sijs', ['tik m 0', 'kleed v', 'tik m 2', 'kop j', 'tik m 5', 'kleed m', 'kop v', 'tik v 4'])
  },
  zwartekraai: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donker oog en een diepzwarte kop', j: 'Blauw oog en een roze mondhoek' },
    heel: {
      m: ['Volwassen vogel', 'Helemaal zwart, ook de snavel en de poten. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Bruiner en doffer, met een blauw oog.']
    },
    uit: [160, 140, 310],
    d: [
      {
        n: 'snavel',
        p: [80, 152],
        z: [130, 145, 2.6],
        vak: [[86, 150, 56, 36]],
        t: { m: ['Zwarte snavel', 'Zwart tot aan de veren. Een roek heeft daar kale huid.'], j: ['Zwarte snavel', 'Met nog een roze mondhoek.'] }
      },
      {
        n: 'ogen',
        ruim: 1,
        p: [172, 128],
        z: [165, 135, 2.9],
        vak: [[172, 128, 34, 32]],
        t: { m: ['Donker oog', 'Donkerbruin: het valt bijna weg in de kop.'], j: ['Blauw oog', 'Later wordt het donkerbruin.'] },
        q: { m: 'het donkere oog', j: 'het blauwe oog' }
      },
      {
        n: 'borst',
        p: [175, 350],
        z: [210, 345, 2],
        vak: [[185, 345, 74, 118]],
        t: { m: ['Zwarte borst', 'Met een groene of paarse glans.'], j: ['Bruinzwarte borst', 'De glans moet nog komen.'] }
      },
      {
        n: 'vleugel',
        p: [395, 385],
        z: [380, 375, 2.1],
        vak: [[385, 380, 95, 110]],
        t: { m: ['Zwarte vleugel', 'Hij vliegt met rustige, trage slagen.'], j: ['Zwarte vleugel', 'Een tint bruiner dan bij de ouders.'] }
      },
      {
        n: 'poten',
        p: [328, 545],
        z: [305, 545, 2.3],
        vak: [[288, 550, 90, 66]],
        t: { m: ['Zwarte poten', 'Een roek heeft een broek van losse veren. Een kraai niet.'], j: ['Zwarte poten', 'Net als bij de ouders.'] }
      },
      {
        n: 'staart',
        p: [610, 625],
        z: [580, 600, 2.1],
        vak: [[610, 625, 92, 88]],
        t: { m: ['Zwarte staart', 'Ook hier geen spoortje wit. Een ekster heeft dat wel.'], j: ['Zwarte staart', 'Ook hier geen spoortje wit.'] }
      }
    ],
    les: () => plaatRij('zwartekraai', ['tik m 0', 'kleed j', 'tik m 4', 'kop m', 'tik j 1', 'kleed m', 'kop j', 'tik m 5'])
  },
  wildeeend: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Glanzend groene kop en een gele snavel', v: 'Bruine kop met een streep door het oog', j: 'Geel gezicht met een donkere pet' },
    heel: {
      m: ['Man', 'Een woerd: groene kop, bruine borst en een lichte flank.'],
      v: ['Vrouw', 'Bruin gevlekt, van kop tot staart.'],
      j: ['Kuiken', 'Een geel met zwart donsbolletje.']
    },
    uit: [200, 240, 320],
    uitk: { j: [265, 320, 260] },
    d: [
      {
        n: 'snavel',
        p: [125, 276],
        z: [170, 260, 2.5],
        vak: [[130, 272, 62, 38]],
        t: {
          m: ['Gele snavel', 'In de nazomer lijkt hij op een vrouwtje, maar zijn snavel blijft geel.'],
          v: ['Bruingele snavel', 'Zo weet je in de nazomer wie wie is.'],
          j: ['Grijze snavel', 'Die kleurt later pas.']
        },
        bij: { j: { p: [182, 346], z: [235, 325, 2.5], vak: [[190, 345, 50, 32]] } }
      },
      {
        n: 'kop',
        p: [250, 200],
        z: [230, 235, 2.3],
        vak: [[245, 235, 66, 78]],
        t: {
          m: ['Groene kop', 'In de zon glanst hij, met een witte ring eronder.'],
          v: ['Bruine kop', 'Met een donkere streep door het oog.'],
          j: ['Donkere pet', 'En een streep door het oog, net als zijn moeder.']
        },
        bij: { j: { p: [310, 280], z: [285, 310, 2.4], vak: [[290, 290, 66, 54]] } }
      },
      {
        n: 'borst',
        p: [205, 450],
        z: [230, 440, 2],
        vak: [[208, 455, 60, 98]],
        t: {
          m: ['Kastanjebruine borst', 'Mooi scherp naast de lichte flank.'],
          v: ['Gevlekte borst', 'Elke veer heeft een licht randje.'],
          j: ['Gele borst', 'Zacht dons, van top tot teen.']
        },
        bij: { j: { p: [258, 470], z: [285, 460, 2.1], vak: [[262, 475, 50, 80]] } }
      },
      {
        n: 'vleugel',
        p: [545, 437],
        z: [530, 440, 2.6],
        vak: [[540, 437, 56, 42]],
        t: {
          m: ['Blauwe spiegel', 'Een paarsblauw vlak met witte randen.'],
          v: ['Blauwe spiegel', 'Die hebben man en vrouw allebei.'],
          j: ['Nog geen spiegel', 'Op zijn donkere rug zitten gele vlekjes.']
        },
        bij: { j: { p: [430, 455], z: [440, 460, 2.2], vak: [[460, 460, 112, 50]] } }
      },
      {
        n: 'staart',
        p: [668, 418],
        r: { v: [715, 441] },
        z: [645, 440, 2.4],
        vak: [[666, 420, 52, 42]],
        t: {
          m: ['Zwarte krulveren', 'Alleen een woerd heeft krullen boven zijn staart.'],
          v: ['Rechte staart', 'Zonder krullen.'],
          j: ['Stompje', 'Van een echte staart is nog geen sprake.']
        },
        q: { m: 'de zwarte krulveren', v: 'de rechte staart', j: 'het stompje' },
        bij: { j: { p: [560, 490], z: [525, 480, 2.3], vak: [[556, 490, 44, 56]] } }
      },
      {
        n: 'flank',
        p: [420, 520],
        z: [420, 505, 2.2],
        vak: [[420, 505, 150, 48]],
        t: {
          m: ['Lichtgrijze flank', 'Met heel fijne golflijntjes.'],
          v: ['Gevlekte flank', 'Een schutkleur: zo valt ze op het nest niet op.'],
          j: ['Gele buik', 'Van onderen is hij helemaal geel.']
        },
        bij: { j: { p: [370, 540], z: [375, 510, 2.2], vak: [[380, 535, 110, 34]] } }
      }
    ],
    les: () => plaatRij('wildeeend', ['tik m 4', 'kleed v', 'tik m 0', 'kop j', 'tik v 3', 'kleed m', 'kop v', 'tik j 1'])
  },
  meerkoet: {
    kl: { m: 'Volwassen', j: 'Jong', k: 'Kuiken' },
    kop: { m: 'Witte bles en een rood oog', j: 'Grijs, met een witte keel', k: 'Rode snavel en oranje haartjes' },
    heel: {
      m: ['Volwassen vogel', 'Leizwart met een witte snavel en bles. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Grijsbruin met een witachtige borst.'],
      k: ['Kuiken', 'Zwart dons en een vuurrood kopje.']
    },
    uit: [195, 310, 290],
    uitk: { k: [260, 335, 240] },
    d: [
      {
        n: 'snavel',
        p: [125, 328],
        z: [175, 310, 2.7],
        vak: [[138, 321, 50, 32]],
        t: {
          m: ['Witte snavel', 'Kort en spits, met een vleugje roze.'],
          j: ['Lichte snavel', 'Nog grijzig.'],
          k: ['Rode snavel', 'Met een wit puntje.']
        },
        bij: { k: { p: [180, 354], z: [230, 335, 2.6], vak: [[190, 350, 44, 28]] } }
      },
      {
        n: 'bles',
        p: [190, 262],
        z: [195, 280, 2.9],
        vak: [[186, 272, 32, 38]],
        t: {
          m: ['Witte bles', 'Een kaal, wit schild boven zijn snavel.'],
          j: ['Nog geen bles', 'Die is pas na een jaar helemaal klaar.'],
          k: ['Rood schildje', 'Later wordt het wit.']
        },
        q: { m: 'de witte bles', j: 'de plek van de bles', k: 'het rode schildje' },
        bij: { k: { p: [240, 288], z: [250, 315, 2.8], vak: [[232, 312, 26, 34]] } }
      },
      {
        n: 'hals',
        p: [255, 365],
        z: [240, 345, 2.4],
        vak: [[242, 365, 44, 40]],
        t: {
          m: ['Zwarte hals', 'Bij het zwemmen knikt hij steeds met zijn kop.'],
          j: ['Lichte hals', 'Bij de ouders is die zwart.'],
          k: ['Oranje kraag', 'Losse haartjes rond zijn kop en hals.']
        },
        bij: { k: { p: [300, 400], z: [290, 370, 2.4], vak: [[290, 388, 60, 46]] } }
      },
      {
        n: 'borst',
        p: [205, 465],
        z: [235, 455, 2],
        vak: [[215, 470, 56, 78]],
        t: {
          m: ['Leizwarte borst', 'Donkergrijs, met een zachte glans.'],
          j: ['Witachtige borst', 'Later wordt die net zo zwart als bij de ouders.'],
          k: ['Zwart dons', 'Zo zacht als een pluizenbol.']
        },
        q: { m: 'de leizwarte borst', j: 'de witachtige borst', k: 'het zwarte dons' },
        bij: { k: { p: [275, 495], z: [295, 480, 2.1], vak: [[285, 490, 66, 62]] } }
      },
      {
        n: 'vleugel',
        p: [470, 420],
        z: [460, 420, 2.1],
        vak: [[470, 420, 140, 46]],
        t: {
          m: ['Zwarte vleugel', 'Om op te vliegen rent hij eerst een stuk over het water.'],
          j: ['Grijze vleugel', 'Na ongeveer acht weken kan hij vliegen.'],
          k: ['Donzige rug', 'Vleugelpennen heeft hij nog niet.']
        },
        bij: { k: { p: [450, 440], z: [440, 450, 2.1], vak: [[450, 450, 105, 52]] } }
      },
      {
        n: 'poten',
        p: [400, 590],
        z: [400, 560, 1.9],
        vak: [[400, 590, 165, 46]],
        t: {
          m: ['Poten onder water', 'Zijn tenen hebben brede lobben. Daarmee zwemt hij, en bij ruzie schopt hij.'],
          j: ['Poten onder water', 'Met brede lobben aan de tenen.'],
          k: ['Poten onder water', 'Trappelen kan hij al heel vroeg.']
        },
        q: { m: 'de plek waar zijn poten zitten', j: 'de plek waar zijn poten zitten', k: 'de plek waar zijn poten zitten' }
      }
    ],
    les: () => plaatRij('meerkoet', ['tik m 1', 'kleed k', 'tik m 5', 'kop j', 'tik m 0', 'kleed j', 'kop k', 'tik k 2'])
  },
  waterhoen: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Rode bles en een rode snavel met gele punt', j: 'Bruin, met een doffe snavel' },
    heel: {
      m: ['Volwassen vogel', 'Donker, met een rode bles en groene poten. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Bruin, en nog zonder rood.']
    },
    uit: [185, 180, 280],
    d: [
      {
        n: 'snavel',
        p: [118, 206],
        z: [160, 190, 2.8],
        vak: [[130, 199, 46, 28]],
        t: { m: ['Rode snavel', 'Met een gele punt, alsof hij in de verf zat.'], j: ['Doffe snavel', 'Groenbruin. Het rood komt later.'] }
      },
      {
        n: 'bles',
        p: [175, 136],
        z: [185, 160, 2.9],
        vak: [[168, 152, 28, 36]],
        t: { m: ['Rode bles', 'Bij een meerkoet is die wit.'], j: ['Nog geen bles', 'Alleen bruine veertjes.'] },
        q: { m: 'de rode bles', j: 'de plek van de bles' }
      },
      {
        n: 'rug',
        p: [470, 305],
        z: [440, 310, 2.1],
        vak: [[440, 310, 140, 32]],
        t: { m: ['Bruine rug', 'Van een afstand lijkt hij helemaal zwart.'], j: ['Bruine rug', 'Bijna dezelfde kleur als de rest.'] }
      },
      {
        n: 'flank',
        p: [410, 385],
        z: [410, 375, 2.2],
        vak: [[425, 390, 145, 36]],
        t: {
          m: ['Witte flankstreep', 'Een rijtje witte streepjes. Een meerkoet heeft dat niet.'],
          j: ['Witte flankstreep', 'Net als bij de ouders.']
        }
      },
      {
        n: 'staart',
        p: [650, 335],
        z: [600, 335, 2.3],
        vak: [[635, 335, 66, 70]],
        t: { m: ['Witte onderstaart', 'Bij de balts pronkt hij ermee.'], j: ['Witte onderstaart', 'Net als bij de ouders.'] }
      },
      {
        n: 'tenen',
        p: [330, 665],
        z: [350, 575, 2.1],
        vak: [[350, 660, 150, 50]],
        t: {
          m: ['Lange groene tenen', 'Zonder zwemvliezen. Zo loopt hij makkelijk over de oever.'],
          j: ['Lange groene tenen', 'Zonder zwemvliezen, net als bij de ouders.']
        }
      }
    ],
    les: () => plaatRij('waterhoen', ['tik m 1', 'kleed j', 'tik m 5', 'kop m', 'tik m 3', 'kleed m', 'kop j', 'tik m 0'])
  },
  fuut: {
    kl: { m: 'Zomer', w: 'Winter', j: 'Kuiken' },
    kop: { m: 'Zwarte kuif en een roodbruine kraag', w: 'Witte wang en geen kraag', j: 'Zwart-witte strepen' },
    heel: {
      m: ['Zomerkleed', 'Met een kuif en een kraag. Man en vrouw zien er hetzelfde uit.'],
      w: ['Winterkleed', 'Wit en grijs, zonder kuif en kraag.'],
      j: ['Kuiken', 'Gestreept als een zebra.']
    },
    uit: [205, 155, 290],
    uitk: { j: [255, 305, 250] },
    d: [
      {
        n: 'snavel',
        p: [120, 166],
        z: [165, 155, 2.6],
        vak: [[130, 162, 64, 32]],
        t: {
          m: ['Roze snavel', 'Een dolk om vis mee te vangen.'],
          w: ['Roze snavel', 'Ook in de winter blijft die roze.'],
          j: ['Korte snavel', 'Die groeit nog flink.']
        },
        bij: { j: { p: [180, 328], z: [230, 310, 2.5], vak: [[186, 328, 48, 28]] } }
      },
      {
        n: 'kuif',
        p: [265, 90],
        z: [235, 125, 2.7],
        vak: [[265, 92, 48, 32]],
        t: {
          m: ['Zwarte kuif', 'Bij de balts zet hij hem recht overeind.'],
          w: ['Donkere pet', 'In de winter is de kuif weg.'],
          j: ['Gestreepte kop', 'Die strepen verdwijnen in zijn eerste winter.']
        },
        bij: {
          w: { p: [245, 100], z: [230, 130, 2.8], vak: [[238, 106, 44, 26]] },
          j: { p: [295, 238], z: [275, 285, 2.4], vak: [[278, 268, 64, 56]] }
        }
      },
      {
        n: 'kraag',
        p: [272, 186],
        z: [240, 165, 2.6],
        vak: [[262, 182, 50, 48]],
        t: {
          m: ['Roodbruine kraag', 'Alleen in de zomer. Hij zet hem uit voor zijn partner.'],
          w: ['Witte wang', 'De kraag komt in het voorjaar terug.'],
          j: ['Gestreepte hals', 'Net een snoepje met strepen.']
        },
        bij: {
          w: { p: [226, 186], z: [230, 165, 2.6], vak: [[228, 184, 42, 46]] },
          j: { p: [285, 400], z: [285, 385, 2.3], vak: [[288, 390, 54, 60]] }
        }
      },
      {
        n: 'hals',
        p: [225, 340],
        z: [245, 330, 2],
        vak: [[234, 330, 40, 100]],
        t: {
          m: ['Lange hals', 'Rechtop en van voren spierwit.'],
          w: ['Lange hals', 'Rechtop en van voren spierwit.'],
          j: ['Gestreepte rug', 'De strepen lopen door over zijn rug.']
        },
        bij: { j: { p: [440, 435], z: [430, 440, 2.1], vak: [[440, 440, 100, 48]] } }
      },
      {
        n: 'flank',
        p: [380, 520],
        z: [390, 500, 2.1],
        vak: [[400, 520, 150, 40]],
        t: {
          m: ['Bruine flank', 'Warm bruin, vlak boven het water.'],
          w: ['Grijze flank', 'Bleker dan in de zomer.'],
          j: ['Wit dons', 'Zacht en licht van onderen.']
        },
        q: { m: 'de bruine flank', w: 'de grijze flank', j: 'het witte dons' },
        bij: { j: { p: [350, 540], z: [370, 505, 2.2], vak: [[370, 535, 105, 32]] } }
      },
      {
        n: 'poten',
        p: [620, 578],
        z: [590, 540, 2.1],
        vak: [[620, 575, 100, 52]],
        t: {
          m: ['Poten ver naar achteren', 'Handig bij het zwemmen en duiken, maar lopen gaat lastig.'],
          w: ['Poten ver naar achteren', 'Handig bij het zwemmen en duiken, maar lopen gaat lastig.'],
          j: ['Een echte lifter', 'Een kuiken reist mee op de rug van zijn ouders, zelfs onder water.']
        },
        q: { m: 'de plek waar zijn poten zitten', w: 'de plek waar zijn poten zitten', j: 'het achterste puntje' },
        bij: { j: { p: [545, 500], z: [510, 490, 2.2], vak: [[545, 495, 40, 56]] } }
      }
    ],
    les: () => plaatRij('fuut', ['tik m 2', 'kleed w', 'tik m 5', 'kop j', 'tik m 1', 'kleed j', 'kop w', 'tik w 0'])
  },
  blauwereiger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte kop met een lange zwarte kuif', j: 'Grijze kop met een klein kuifje' },
    heel: {
      m: ['Volwassen vogel', 'Grijs en wit, op hoge poten. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Doffer en grijzer, zonder lange kuif.']
    },
    uit: [175, 150, 320],
    d: [
      {
        n: 'snavel',
        p: [85, 142],
        z: [140, 135, 2.5],
        vak: [[95, 138, 78, 34]],
        t: { m: ['Snavel als een dolk', 'In één snelle uithaal grijpt hij een vis.'], j: ['Grijze snavel', 'Later wordt hij geel.'] }
      },
      {
        n: 'kuif',
        p: [280, 140],
        z: [240, 130, 2.5],
        vak: [[272, 135, 72, 58]],
        t: {
          m: ['Zwarte kuif', 'Een brede streep vanaf het oog, die uitloopt in lange veren.'],
          j: ['Klein kuifje', 'Donkergrijs en nog heel kort.']
        },
        q: { m: 'de zwarte kuif', j: 'het kleine kuifje' },
        bij: { j: { p: [258, 122], z: [230, 130, 2.7], vak: [[240, 112, 48, 36]] } }
      },
      {
        n: 'hals',
        p: [222, 240],
        z: [235, 225, 2.3],
        vak: [[222, 238, 40, 72]],
        t: { m: ['Gestreepte hals', 'In de vlucht vouwt hij hem op in een S.'], j: ['Gestreepte hals', 'Grijzer dan bij de ouders.'] }
      },
      {
        n: 'sierveren',
        p: [285, 400],
        z: [300, 380, 2.2],
        vak: [[282, 395, 50, 78]],
        t: { m: ['Lange sierveren', 'Losse, witte veren onder aan zijn hals.'], j: ['Lange sierveren', 'Nog grijzig en minder mooi.'] }
      },
      {
        n: 'vleugel',
        p: [450, 390],
        z: [440, 385, 2],
        vak: [[450, 390, 125, 88]],
        t: {
          m: ['Grijze vleugel', 'De slagpennen zijn zwart. In de vlucht zie je dat goed.'],
          j: ['Grijze vleugel', 'Effener, zonder lichte sierveren.']
        }
      },
      {
        n: 'poten',
        p: [410, 588],
        z: [440, 565, 2],
        vak: [[445, 575, 88, 92]],
        t: {
          m: ['Lange bruine poten', 'Zo staat hij doodstil in het ondiepe water.'],
          j: ['Lange bruine poten', 'Zo staat hij doodstil in het ondiepe water.']
        }
      }
    ],
    les: () => plaatRij('blauwereiger', ['tik m 1', 'kleed j', 'tik m 3', 'kop m', 'tik m 0', 'kleed m', 'kop j', 'tik j 2'])
  },
  wittekwikstaart: {
    kl: { m: 'Zomer', w: 'Winter', j: 'Jong' },
    kop: { m: 'Zwarte kap en een zwarte bef', w: 'Witte keel met een zwarte band eronder', j: 'Grijs, met een vage band' },
    heel: {
      m: ['Zomerkleed', 'Zwart, wit en grijs, met een zwarte bef.'],
      w: ['Winterkleed', 'Zijn keel is nu wit.'],
      j: ['Jonge vogel', 'Grijs en zonder echt zwart.']
    },
    uit: [185, 155, 290],
    d: [
      {
        n: 'kap',
        p: [258, 112],
        z: [225, 140, 2.6],
        vak: [[255, 118, 44, 54]],
        t: {
          m: ['Zwarte kap', 'Van zijn kruin tot in zijn nek.'],
          w: ['Grijze kap', 'Het zwart komt in het voorjaar terug.'],
          j: ['Grijze kap', 'Even grijs als zijn rug.']
        }
      },
      {
        n: 'wang',
        p: [208, 186],
        z: [190, 155, 2.8],
        vak: [[195, 160, 54, 52]],
        t: {
          m: ['Witte wang', 'Zijn zwarte oog springt er zo uit.'],
          w: ['Witte wang', 'Zijn zwarte oog springt er zo uit.'],
          j: ['Vuilwitte wang', 'Een beetje beige nog.']
        }
      },
      {
        n: 'bef',
        p: [172, 278],
        r: { m: [180, 262], w: [180, 262], j: [180, 262] },
        z: [195, 245, 2.4],
        vak: [[186, 262, 54, 58]],
        t: {
          m: ['Zwarte bef', 'Loopt van de snavel tot op de borst.'],
          w: ['Zwarte borstband', 'De keel erboven is wit.'],
          j: ['Grijze borstband', 'Vaag en nog niet zwart.']
        }
      },
      {
        n: 'rug',
        p: [370, 272],
        z: [375, 285, 2.1],
        vak: [[395, 285, 60, 80]],
        t: {
          m: ['Lichtgrijze rug', 'Bij een rouwkwikstaart uit Engeland is die zwart.'],
          w: ['Lichtgrijze rug', 'Net zo grijs als in de zomer.'],
          j: ['Grijze rug', 'Met een bruine zweem.']
        }
      },
      {
        n: 'poten',
        p: [316, 552],
        z: [290, 560, 2.3],
        vak: [[275, 570, 90, 74]],
        t: {
          m: ['Dunne zwarte poten', 'Hij rent achter insecten aan, ook op het asfalt.'],
          w: ['Dunne zwarte poten', 'Hij rent achter insecten aan, ook op het asfalt.'],
          j: ['Dunne zwarte poten', 'Net als bij de ouders.']
        }
      },
      {
        n: 'staart',
        p: [630, 650],
        z: [588, 558, 1.9],
        vak: [[625, 640, 118, 118]],
        t: {
          m: ['Lange, wippende staart', 'Die gaat de hele dag op en neer.'],
          w: ['Lange, wippende staart', 'Die gaat de hele dag op en neer.'],
          j: ['Lange, wippende staart', 'Wippen kan hij al vroeg.']
        }
      }
    ],
    les: () => plaatRij('wittekwikstaart', ['tik m 2', 'kleed w', 'tik m 5', 'kop j', 'tik m 1', 'kleed m', 'kop w', 'tik m 3'])
  },
  boerenzwaluw: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Diep steenrood, met een sterke blauwe glans', v: 'Steenrood, met iets minder glans', j: 'Bleek oranje, met een bruine band' },
    weet: { m: 'De langste staartveren en de meeste glans', v: 'Kortere staartveren dan de man', j: 'Een bleek gezicht en een korte staart' },
    heel: {
      m: ['Man', 'Blauw en glanzend, met heel lange staartveren.'],
      v: ['Vrouw', 'Lijkt sterk op de man, maar met een kortere staart.'],
      j: ['Jonge vogel', 'Bruiner en bleker, met een korte staart.']
    },
    uit: [195, 155, 280],
    toets: [430, 400, 800],
    d: [
      {
        n: 'keel',
        p: [153, 178],
        z: [185, 170, 2.8],
        vak: [[166, 190, 36, 38]],
        t: {
          m: ['Steenrode keel', 'Ook zijn voorhoofd is rood.'],
          v: ['Steenrode keel', 'Ook haar voorhoofd is rood.'],
          j: ['Bleke keel', 'Nog zacht oranje.']
        }
      },
      {
        n: 'borstband',
        p: [213, 258],
        z: [215, 235, 2.6],
        vak: [[190, 248, 60, 28]],
        t: {
          m: ['Blauwe borstband', 'Smal en donker, tussen rood en wit.'],
          v: ['Blauwe borstband', 'Iets doffer dan bij de man.'],
          j: ['Bruine borstband', 'Het blauw komt later.']
        }
      },
      {
        n: 'buik',
        p: [235, 390],
        z: [265, 380, 2],
        vak: [[245, 395, 72, 95]],
        t: {
          m: ['Lichte buik', 'Roomwit van onderen.'],
          v: ['Lichte buik', 'Vaak iets lichter dan bij de man.'],
          j: ['Witte buik', 'Witter dan bij de ouders.']
        }
      },
      {
        n: 'rug',
        p: [308, 212],
        z: [335, 225, 2.2],
        vak: [[345, 218, 70, 72]],
        t: {
          m: ['Blauwe glans', 'In de zon glimt hij als metaal.'],
          v: ['Blauwe glans', 'Net iets minder sterk dan bij de man.'],
          j: ['Dofblauwe rug', 'Met nog weinig glans.']
        }
      },
      {
        n: 'vleugel',
        p: [430, 385],
        z: [415, 380, 2],
        vak: [[430, 390, 95, 110]],
        t: {
          m: ['Lange, spitse vleugels', 'Daarmee haalt hij insecten uit de lucht.'],
          v: ['Lange, spitse vleugels', 'Daarmee haalt ze insecten uit de lucht.'],
          j: ['Lange, spitse vleugels', 'Die brengen hem straks naar Afrika.']
        }
      },
      {
        n: 'staart',
        p: [660, 655],
        r: { m: [670, 660], v: [650, 645], j: [610, 625] },
        z: [598, 578, 2],
        vak: [[645, 645, 115, 105]],
        t: {
          m: ['Lange staartveren', 'Vrouwtjes kiezen het liefst een man met een lange staart.'],
          v: ['Kortere staartveren', 'Wel gevorkt, maar niet zo lang.'],
          j: ['Korte staart', 'De lange punten moeten nog groeien.']
        }
      }
    ],
    les: () => plaatRij('boerenzwaluw', ['tik m 0', 'kleed j', 'tik m 5', 'kop v', 'tik m 1', 'kleed m', 'kop j', 'tik v 3'])
  },
  tjiftjaf: {
    kl: { m: 'Tjiftjaf', n: 'Fitis' },
    kop: { m: 'Bruingroen met een vage wenkbrauw', n: 'Geler, met een lichtgele wenkbrauw' },
    weet: { m: 'Donkere poten en een kortere vleugelpunt', n: 'Lichte poten en een geler lijf' },
    heel: {
      m: ['Tjiftjaf', 'Bruingroen, met donkere poten. Man en vrouw zien er hetzelfde uit.'],
      n: ['Fitis', 'Zijn dubbelganger, met lichte poten en een heel andere zang.']
    },
    uit: [190, 155, 280],
    toets: [330, 340, 620],
    d: [
      {
        n: 'snavel',
        p: [120, 165],
        z: [155, 158, 2.9],
        vak: [[126, 163, 48, 26]],
        t: { m: ['Dunne, donkere snavel', 'Fijn genoeg voor de kleinste insecten.'], n: ['Dunne snavel', 'Net zo fijn als bij de tjiftjaf.'] }
      },
      {
        n: 'wenkbrauw',
        p: [220, 136],
        z: [210, 145, 2.9],
        vak: [[212, 138, 54, 26]],
        t: { m: ['Vage wenkbrauw', 'Een smal, licht streepje boven het oog.'], n: ['Gele wenkbrauw', 'Een tikje geler dan bij de tjiftjaf.'] }
      },
      {
        n: 'borst',
        p: [170, 320],
        z: [200, 315, 2],
        vak: [[180, 320, 72, 118]],
        t: { m: ['Vuilwitte borst', 'Met een beetje geelbruin op de flank.'], n: ['Gelige borst', 'Vooral jonge vogels zijn mooi geel.'] }
      },
      {
        n: 'rug',
        p: [360, 262],
        z: [370, 260, 2.1],
        vak: [[380, 262, 70, 82]],
        t: { m: ['Bruingroene rug', 'Tussen de blaadjes zie je hem bijna niet.'], n: ['Olijfgroene rug', 'Een tikje groener.'] }
      },
      {
        n: 'vleugelpunt',
        p: [440, 478],
        r: { m: [445, 480], n: [462, 492] },
        z: [440, 465, 2.4],
        vak: [[440, 478, 78, 44]],
        t: {
          m: ['Korte vleugelpunt', 'De slagpennen steken maar een klein stukje uit.'],
          n: ['Langere vleugelpunt', 'Hij vliegt ook verder weg, naar Afrika.']
        }
      },
      {
        n: 'poten',
        p: [325, 550],
        z: [305, 550, 2.4],
        vak: [[290, 555, 86, 70]],
        t: {
          m: ['Donkere poten', 'Het beste verschil met de fitis, als hij niet zingt.'],
          n: ['Lichte poten', 'Bruinroze. Bij de tjiftjaf zijn ze bijna zwart.']
        }
      }
    ],
    les: () => plaatRij('tjiftjaf', ['tik m 5', 'kleed n', 'tik m 1', 'kop m', 'tik n 5', 'kleed m', 'kop n', 'tik m 4'])
  },
  zwartkop: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Zwarte pet', v: 'Roodbruine pet' },
    heel: { m: ['Man', 'Grijs, met een zwarte pet.'], v: ['Vrouw', 'Bruiner grijs, met een roodbruine pet. Een jonge vogel lijkt op haar.'] },
    uit: [190, 155, 280],
    d: [
      {
        n: 'pet',
        p: [215, 100],
        z: [205, 130, 2.8],
        vak: [[212, 112, 66, 34]],
        t: { m: ['Zwarte pet', 'Precies tot aan het oog.'], v: ['Roodbruine pet', 'Zij heet dus zwartkop, maar is het niet.'] }
      },
      {
        n: 'snavel',
        p: [118, 166],
        z: [155, 158, 2.9],
        vak: [[124, 164, 48, 28]],
        t: {
          m: ['Grijze snavel', 'Voor insecten, en in het najaar ook voor bessen.'],
          v: ['Grijze snavel', 'Voor insecten, en in het najaar ook voor bessen.']
        }
      },
      {
        n: 'borst',
        p: [170, 320],
        z: [200, 315, 2],
        vak: [[180, 320, 72, 118]],
        t: { m: ['Lichtgrijze borst', 'Effen, zonder strepen of vlekken.'], v: ['Beigegrijze borst', 'Warmer van kleur dan bij de man.'] }
      },
      {
        n: 'rug',
        p: [360, 262],
        z: [370, 260, 2.1],
        vak: [[380, 262, 70, 82]],
        t: { m: ['Grijze rug', 'Egaal grijs, met een vleugje bruin.'], v: ['Bruingrijze rug', 'Bruiner dan bij de man.'] }
      },
      {
        n: 'poten',
        p: [325, 550],
        z: [305, 550, 2.4],
        vak: [[290, 555, 86, 70]],
        t: { m: ['Grijze poten', 'Hij hipt verstopt door de struiken.'], v: ['Grijze poten', 'Ze hipt verstopt door de struiken.'] }
      },
      {
        n: 'bramen',
        p: [715, 690],
        z: [598, 568, 2],
        vak: [[708, 700, 86, 66]],
        t: {
          m: ['Rijpe bramen', 'Zijn nest zit laag, vaak midden tussen de bramen.'],
          v: ['Rijpe bramen', 'Haar nest zit laag, vaak midden tussen de bramen.']
        }
      }
    ],
    les: () => plaatRij('zwartkop', ['tik m 0', 'kleed v', 'tik m 5', 'kop m', 'tik v 0', 'kleed m', 'kop v', 'tik m 1'])
  },
  goudhaan: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Gele kruin met oranje erin', v: 'Helemaal gele kruin', j: 'Nog zonder gele kruin' },
    heel: {
      m: ['Man', 'Olijfgroen, met een gouden kruin waar oranje in zit.'],
      v: ['Vrouw', 'Net als de man, maar met een helemaal gele kruin.'],
      j: ['Jonge vogel', 'Doffer, en nog zonder kroontje.']
    },
    uit: [190, 155, 280],
    d: [
      {
        n: 'kruin',
        p: [222, 92],
        z: [210, 125, 2.8],
        vak: [[218, 104, 62, 32]],
        t: {
          m: ['Gouden kruin', 'Bij de balts zet hij hem op. Dan zie je het oranje pas goed.'],
          v: ['Gele kruin', 'Met een zwarte rand, maar zonder oranje.'],
          j: ['Nog geen kroon', 'Het goud komt later.']
        },
        q: { m: 'de gouden kruin', v: 'de gele kruin', j: 'de plek van de kruin' }
      },
      {
        n: 'ogen',
        ruim: 1,
        p: [158, 166],
        r: { m: [192, 146], v: [192, 146], j: [192, 146] },
        z: [185, 148, 3],
        vak: [[192, 146, 34, 32]],
        t: {
          m: ['Groot, zwart oog', 'Het valt extra op in zijn effen gezicht.'],
          v: ['Groot, zwart oog', 'Het valt extra op in haar effen gezicht.'],
          j: ['Groot, zwart oog', 'Het valt extra op in zijn effen gezicht.']
        },
        q: { m: 'het grote, zwarte oog', v: 'het grote, zwarte oog', j: 'het grote, zwarte oog' }
      },
      {
        n: 'vleugel',
        p: [295, 322],
        z: [310, 315, 2.4],
        vak: [[308, 308, 64, 62]],
        t: {
          m: ['Witte vleugelstrepen', 'Twee stuks, met een zwart vlak eronder.'],
          v: ['Witte vleugelstrepen', 'Twee stuks, met een zwart vlak eronder.'],
          j: ['Witte vleugelstrepen', 'Net als bij de ouders.']
        }
      },
      {
        n: 'buik',
        p: [185, 370],
        z: [215, 370, 2],
        vak: [[190, 370, 66, 112]],
        t: {
          m: ['Lichte buik', 'Donzig en rond als een balletje.'],
          v: ['Lichte buik', 'Donzig en rond als een balletje.'],
          j: ['Lichte buik', 'Donzig en rond als een balletje.']
        }
      },
      {
        n: 'rug',
        p: [376, 250],
        z: [385, 260, 2.1],
        vak: [[400, 268, 66, 82]],
        t: {
          m: ['Olijfgroene rug', 'Tussen de naalden valt hij bijna weg.'],
          v: ['Olijfgroene rug', 'Tussen de naalden valt ze bijna weg.'],
          j: ['Doffe groene rug', 'Iets bruiner dan bij de ouders.']
        }
      },
      {
        n: 'sparrentak',
        p: [710, 385],
        z: [598, 400, 2],
        vak: [[710, 385, 92, 88]],
        t: {
          m: ['Tak van een spar', 'Hij leeft graag tussen naaldbomen en bouwt daar ook zijn nest.'],
          v: ['Tak van een spar', 'Ze leeft graag tussen naaldbomen en bouwt daar ook haar nest.'],
          j: ['Tak van een spar', "In zo'n boom is hij geboren."]
        }
      }
    ],
    les: () => plaatRij('goudhaan', ['tik m 0', 'kleed v', 'tik m 2', 'kop j', 'tik m 1', 'kleed m', 'kop v', 'tik m 5'])
  },
  grutto: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Oranjerode kop en hals', v: 'Fletser, met een langere snavel', j: 'Beige kop en hals' },
    heel: {
      m: ['Man', 'Oranjerood, met zwarte bandjes op de buik. Zo ziet hij eruit in het voorjaar.'],
      v: ['Vrouw', 'Groter en fletser, met een langere snavel.'],
      j: ['Jonge vogel', 'Warm beige, zonder bandjes op de buik.']
    },
    uit: [185, 130, 330],
    uitk: { v: [178, 132, 350] },
    toets: [180, 140, 360],
    d: [
      {
        n: 'snavel',
        p: [130, 152],
        z: [150, 145, 2.3],
        vak: [[135, 155, 112, 46]],
        t: {
          m: ['Lange, rechte snavel', 'Oranje met een donkere punt. Hij prikt ermee in de grond.'],
          v: ['Extra lange snavel', '12 tot 15% langer dan bij het mannetje.'],
          j: ['Lange, rechte snavel', 'Roze met een donkere punt.']
        },
        bij: { v: { p: [120, 155], z: [140, 145, 2.2], vak: [[125, 157, 122, 48]] } }
      },
      {
        n: 'hals',
        p: [295, 195],
        z: [290, 185, 2.3],
        vak: [[293, 205, 50, 90]],
        t: {
          m: ['Oranjerode hals', 'In de winter wordt hij grijzer.'],
          v: ['Lichte, oranje hals', 'Bij haar is het oranje een stuk fletser.'],
          j: ['Beige hals', 'Zonder strepen of bandjes.']
        }
      },
      {
        n: 'buik',
        p: [380, 350],
        z: [400, 335, 2.1],
        vak: [[405, 345, 135, 55]],
        t: {
          m: ['Zwarte dwarsbandjes', 'Ze lopen van de borst tot ver over de buik.'],
          v: ['Donkere dwarsbandjes', 'Minder dan bij het mannetje.'],
          j: ['Lichte buik', 'Hier komen pas later bandjes.']
        },
        q: { m: 'de zwarte dwarsbandjes', v: 'de donkere dwarsbandjes', j: 'de lichte buik' }
      },
      {
        n: 'rug',
        p: [470, 235],
        z: [470, 240, 2.1],
        vak: [[460, 240, 125, 72]],
        t: {
          m: ['Bonte rug', 'Zwarte en oranje veren door elkaar.'],
          v: ['Grijsbruine rug', 'Veel effener dan bij het mannetje.'],
          j: ['Donkere rug', 'Elke veer heeft een licht randje.']
        }
      },
      {
        n: 'poten',
        p: [440, 512],
        z: [450, 530, 2],
        vak: [[450, 530, 80, 145]],
        t: {
          m: ['Lange, zwarte poten', 'Zo stapt hij door hoog gras en ondiep water.'],
          v: ['Lange, zwarte poten', 'Zo stapt ze door hoog gras en ondiep water.'],
          j: ['Lange, donkere poten', 'Een kuiken loopt al binnen een dag het nest uit.']
        }
      },
      {
        n: 'staart',
        p: [730, 370],
        z: [690, 360, 2.6],
        vak: [[712, 365, 52, 40]],
        t: {
          m: ['Zwarte staartband', 'Die valt vooral op als hij vliegt.'],
          v: ['Zwarte staartband', 'Die valt vooral op als ze vliegt.'],
          j: ['Zwarte staartband', 'Net als bij de ouders.']
        }
      }
    ],
    les: () => plaatRij('grutto', ['tik m 0', 'kleed j', 'tik m 2', 'kop m', 'tik v 0', 'kleed v', 'kop j', 'tik m 5'])
  },
  kievit: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Lange kuif en een zwarte keel', v: 'Kortere kuif en witte vlekjes op de keel', j: 'Heel korte kuif en een beige gezicht' },
    heel: {
      m: ['Man', 'Met de langste kuif en een diepzwarte keel.'],
      v: ['Vrouw', 'Haar kuif is korter en haar keel heeft witte vlekjes.'],
      j: ['Jonge vogel', 'Beige gezicht, een klein kuifje en lichte randjes op de rug.']
    },
    uit: [235, 168, 285],
    d: [
      {
        n: 'kuif',
        p: [306, 88],
        z: [280, 115, 2.4],
        vak: [[290, 110, 75, 78]],
        t: {
          m: ['Lange kuif', 'Dunne, zwarte veren die omhoog krullen. In de winter zijn ze korter.'],
          v: ['Kortere kuif', 'Korter dan bij het mannetje.'],
          j: ['Klein kuifje', 'Dat groeit later uit.']
        },
        q: { j: 'het kleine kuifje' },
        bij: {
          v: { p: [272, 104], z: [255, 130, 2.6], vak: [[262, 118, 52, 52]] },
          j: { p: [247, 122], z: [235, 145, 2.9], vak: [[240, 132, 42, 36]] }
        }
      },
      {
        n: 'keel',
        p: [210, 236],
        z: [215, 225, 3],
        vak: [[210, 238, 36, 42]],
        t: {
          m: ['Zwarte keel', 'Zwart tot aan de snavel.'],
          v: ['Gevlekte keel', 'Witte vlekjes in het zwart: een vrouwtje.'],
          j: ['Beige keel', 'Die wordt later zwart.']
        }
      },
      {
        n: 'borst',
        p: [245, 330],
        z: [250, 315, 2.3],
        vak: [[245, 332, 52, 68]],
        t: {
          m: ['Zwarte borst', 'Een brede band, met daaronder een witte buik.'],
          v: ['Zwarte borst', 'Een brede band, met daaronder een witte buik.'],
          j: ['Donkerbruine borst', 'Nog niet zo zwart als bij de ouders.']
        }
      },
      {
        n: 'rug',
        p: [460, 325],
        z: [455, 320, 2.1],
        vak: [[450, 325, 125, 75]],
        t: {
          m: ['Groene rug', 'In het licht zie je ook paars en koper.'],
          v: ['Groene rug', 'In het licht zie je ook paars en koper.'],
          j: ['Groene rug met randjes', 'Elke veer heeft een licht randje.']
        }
      },
      {
        n: 'onderstaart',
        p: [612, 476],
        z: [620, 465, 2.5],
        vak: [[618, 476, 78, 28]],
        t: {
          m: ['Oranjebruine onderstaart', 'Een warme vlek onder zijn zwart-witte staart.'],
          v: ['Oranjebruine onderstaart', 'Een warme vlek onder haar zwart-witte staart.'],
          j: ['Oranjebruine onderstaart', 'Die heeft hij al jong.']
        }
      },
      {
        n: 'poten',
        p: [376, 560],
        z: [400, 565, 2.3],
        vak: [[402, 565, 68, 66]],
        t: {
          m: ['Roodbruine poten', 'Hij trappelt op natte grond. Dan komen de wormen in beweging.'],
          v: ['Roodbruine poten', 'Ze trappelt op natte grond. Dan komen de wormen in beweging.'],
          j: ['Bruingrijze poten', 'Later worden ze roder.']
        }
      }
    ],
    les: () => plaatRij('kievit', ['tik m 0', 'kleed v', 'tik v 1', 'kop j', 'tik m 4', 'kleed j', 'kop m', 'tik m 3'])
  },
  tureluur: {
    kl: { m: 'Zomer', w: 'Winter', j: 'Jong' },
    kop: { m: 'Vol donkere streepjes', w: 'Grijs en effen', j: 'Bruin, met een doffe snavel' },
    heel: {
      m: ['Tureluur in de zomer', 'Bruin gevlekt, met oranjerode poten.'],
      w: ['Tureluur in de winter', 'Grijzer en veel effener.'],
      j: ['Jonge vogel', 'Warmer bruin, met oranjegele poten.']
    },
    uit: [195, 175, 290],
    d: [
      {
        n: 'snavel',
        p: [130, 188],
        z: [150, 180, 2.6],
        vak: [[135, 187, 92, 34]],
        t: {
          m: ['Rode snavel', 'Met een zwarte punt.'],
          w: ['Rode snavel', 'Met een zwarte punt.'],
          j: ['Doffe snavel', 'Nog lang niet zo rood als bij de ouders.']
        }
      },
      {
        n: 'borst',
        p: [300, 325],
        z: [310, 315, 2.2],
        vak: [[312, 325, 80, 100]],
        t: {
          m: ['Gevlekte borst', 'Vol donkere streepjes.'],
          w: ['Grijze borst', 'Met alleen wat fijne streepjes.'],
          j: ['Gestreepte borst', 'Met fijne, bruine streepjes.']
        }
      },
      {
        n: 'rug',
        p: [470, 262],
        z: [465, 265, 2.1],
        vak: [[460, 268, 125, 68]],
        t: {
          m: ['Bruine rug', 'Met een donkere tekening op de veren.'],
          w: ['Grijsbruine rug', 'Veel effener dan in de zomer.'],
          j: ['Bruine rug', 'Elke veer heeft een licht randje.']
        }
      },
      {
        n: 'poten',
        p: [432, 540],
        z: [445, 550, 2],
        vak: [[448, 555, 78, 120]],
        t: {
          m: ['Oranjerode poten', 'Hieraan herken je hem al van ver.'],
          w: ['Oranjerode poten', 'Ook in de winter herken je hem hieraan.'],
          j: ['Oranjegele poten', 'Later worden ze rood.']
        }
      },
      {
        n: 'vleugel',
        p: [620, 385],
        z: [600, 370, 2.4],
        vak: [[618, 380, 95, 38]],
        t: {
          m: ['Donkere vleugelpunt', 'In de vlucht zie je een brede, witte achterrand.'],
          w: ['Donkere vleugelpunt', 'In de vlucht zie je een brede, witte achterrand.'],
          j: ['Donkere vleugelpunt', 'In de vlucht zie je een brede, witte achterrand.']
        }
      },
      {
        n: 'staart',
        p: [718, 420],
        z: [685, 405, 2.8],
        vak: [[712, 420, 42, 32]],
        t: {
          m: ['Gestreepte staart', 'Met smalle, donkere bandjes.'],
          w: ['Gestreepte staart', 'Met smalle, donkere bandjes.'],
          j: ['Gestreepte staart', 'Met smalle, donkere bandjes.']
        }
      }
    ],
    les: () => plaatRij('tureluur', ['tik m 3', 'kleed w', 'tik m 0', 'kop j', 'tik j 3', 'kleed j', 'kop m', 'tik m 4'])
  },
  scholekster: {
    kl: { m: 'Zomer', w: 'Winter', j: 'Jong' },
    kop: { m: 'Zwarte kop met een oranjerode snavel', w: 'Witte band op de keel', j: 'Bruinig zwart, met een donkere snavelpunt' },
    heel: {
      m: ['Scholekster in de zomer', 'Zwart-wit, met een oranjerode snavel.'],
      w: ['Scholekster in de winter', 'Met een witte band op de keel.'],
      j: ['Jonge vogel', 'Bruiner op de rug, met grijzige poten.']
    },
    uit: [185, 225, 330],
    d: [
      {
        n: 'snavel',
        p: [105, 262],
        z: [130, 250, 2.3],
        vak: [[120, 252, 105, 62]],
        t: {
          m: ['Oranjerode snavel', '8 tot 9 centimeter lang, en stevig.'],
          w: ['Oranjerode snavel', 'In de winter is de punt wat donkerder.'],
          j: ['Donkere snavelpunt', 'De punt wordt later oranje.']
        }
      },
      {
        n: 'oog',
        p: [286, 156],
        r: { m: [240, 189], w: [240, 189], j: [240, 189] },
        z: [240, 200, 3.6],
        vak: [[240, 189, 34, 34]],
        t: {
          m: ['Rood oog', 'Met een oranjerode ring eromheen.'],
          w: ['Rood oog', 'Met een oranjerode ring eromheen.'],
          j: ['Bruin oog', 'Later wordt het rood.']
        },
        ruim: 1,
        q: { m: 'het rode oog', w: 'het rode oog', j: 'het bruine oog' }
      },
      {
        n: 'keel',
        p: [266, 252],
        z: [260, 240, 2.8],
        vak: [[262, 248, 52, 30]],
        t: {
          m: ['Zwarte keel', 'In de winter komt hier een witte band.'],
          w: ['Witte keelband', 'In de zomer is die weer weg.'],
          j: ['Zwarte keel', 'Nog wat bruiner dan bij de ouders.']
        }
      },
      {
        n: 'buik',
        p: [430, 385],
        z: [430, 370, 2],
        vak: [[430, 385, 155, 48]],
        t: {
          m: ['Witte buik', 'Met een scherpe grens langs de zwarte borst.'],
          w: ['Witte buik', 'Met een scherpe grens langs de zwarte borst.'],
          j: ['Witte buik', 'Net zo wit als bij de ouders.']
        }
      },
      {
        n: 'rug',
        p: [480, 268],
        z: [475, 270, 2.1],
        vak: [[475, 268, 130, 58]],
        t: {
          m: ['Zwarte rug', 'In de vlucht zie je een brede, witte streep op de vleugel.'],
          w: ['Zwarte rug', 'In de vlucht zie je een brede, witte streep op de vleugel.'],
          j: ['Donkerbruine rug', 'De veren hebben lichte randjes.']
        }
      },
      {
        n: 'poten',
        p: [410, 505],
        z: [425, 515, 2.2],
        vak: [[432, 520, 78, 92]],
        t: {
          m: ['Roze poten', 'Stevig, en minder lang dan die van een grutto.'],
          w: ['Roze poten', 'Stevig, en minder lang dan die van een grutto.'],
          j: ['Grijzige poten', 'Later worden ze roze.']
        }
      }
    ],
    les: () => plaatRij('scholekster', ['tik m 0', 'kleed w', 'tik m 1', 'kop j', 'tik w 2', 'kleed j', 'kop w', 'tik m 5'])
  },
  wulp: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Lange, kromme snavel', v: 'De langste snavel van allemaal', j: 'Nog een korte snavel' },
    heel: {
      m: ['Man', 'Groot en bruin gestreept, met een kromme snavel.'],
      v: ['Vrouw', 'Groter, met een nog langere snavel.'],
      j: ['Jonge vogel', 'Met een opvallend korte snavel in de eerste maanden.']
    },
    uit: [232, 165, 330],
    uitk: { v: [210, 185, 370], j: [265, 150, 290] },
    toets: [212, 185, 380],
    d: [
      {
        n: 'snavel',
        p: [165, 168],
        z: [195, 170, 2.2],
        vak: [
          [235, 122, 62, 30],
          [150, 180, 58, 52],
          [105, 238, 36, 42]
        ],
        t: {
          m: ['Kromme snavel', 'Hij buigt omlaag. Met de punt voelt hij prooien diep in de grond.'],
          v: ['Extra lange snavel', 'Duidelijk langer dan bij het mannetje.'],
          j: ['Korte snavel', 'Die groeit nog flink door.']
        },
        bij: {
          v: {
            p: [125, 188],
            z: [165, 190, 1.9],
            vak: [
              [225, 125, 68, 32],
              [115, 200, 66, 60],
              [62, 275, 38, 48]
            ]
          },
          j: { p: [205, 140], z: [225, 150, 2.7], vak: [[215, 142, 74, 48]] }
        }
      },
      {
        n: 'kop',
        p: [340, 88],
        z: [325, 115, 3],
        vak: [[330, 102, 46, 44]],
        t: {
          m: ['Gestreepte kop', 'Zonder lichte streep over de kruin. Die heeft de regenwulp wel.'],
          v: ['Gestreepte kop', 'Zonder lichte streep over de kruin. Die heeft de regenwulp wel.'],
          j: ['Gestreepte kop', 'Zijn snavel is nog zo kort dat hij op een regenwulp lijkt.']
        }
      },
      {
        n: 'borst',
        p: [345, 340],
        z: [350, 330, 2.1],
        vak: [[345, 335, 58, 95]],
        t: {
          m: ['Gestreepte borst', 'Donkere streepjes op lichtbruin.'],
          v: ['Gestreepte borst', 'Donkere streepjes op lichtbruin.'],
          j: ['Gestreepte borst', 'Wat warmer bruin dan bij de ouders.']
        }
      },
      {
        n: 'flank',
        p: [490, 425],
        z: [475, 415, 2.4],
        vak: [[490, 425, 88, 34]],
        t: {
          m: ['Pijltjes op de flank', 'De donkere vlekken hebben de vorm van een pijlpunt.'],
          v: ['Pijltjes op de flank', 'De donkere vlekken hebben de vorm van een pijlpunt.'],
          j: ['Pijltjes op de flank', 'De donkere vlekken hebben de vorm van een pijlpunt.']
        },
        q: { m: 'de pijltjes op de flank', v: 'de pijltjes op de flank', j: 'de pijltjes op de flank' }
      },
      {
        n: 'rug',
        p: [475, 290],
        z: [470, 295, 2.1],
        vak: [[478, 300, 125, 75]],
        t: {
          m: ['Bruine rug', 'Donkere veren met lichte randen.'],
          v: ['Bruine rug', 'Donkere veren met lichte randen.'],
          j: ['Bruine rug', 'De randen zijn wat geler dan bij de ouders.']
        }
      },
      {
        n: 'poten',
        p: [455, 565],
        z: [465, 570, 2],
        vak: [[465, 575, 78, 110]],
        t: {
          m: ['Blauwgrijze poten', 'Lang genoeg om door ondiep water te lopen.'],
          v: ['Blauwgrijze poten', 'Lang genoeg om door ondiep water te lopen.'],
          j: ['Blauwgrijze poten', 'Lang genoeg om door ondiep water te lopen.']
        }
      }
    ],
    les: () => plaatRij('wulp', ['tik m 0', 'kleed j', 'tik m 3', 'kop v', 'tik v 0', 'kleed v', 'kop j', 'tik m 5'])
  },
  blauwborst: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Helderblauwe keel met een witte ster', v: 'Lichte keel met een krans van vlekjes', j: 'Donker en vol lichte spikkels' },
    heel: {
      m: ['Man', 'Blauwe keel met een witte ster. In de winter is het blauw minder fel.'],
      v: ['Vrouw', 'Lichte keel met een krans van donkere vlekjes.'],
      j: ['Jonge vogel', 'Donker, met overal lichte spikkels.']
    },
    uit: [190, 190, 310],
    d: [
      {
        n: 'keel',
        p: [168, 232],
        z: [190, 225, 2.5],
        vak: [[180, 238, 50, 62]],
        t: {
          m: ['Helderblauwe keel', 'Met een witte ster in het midden.'],
          v: ['Lichte keel', 'Met een donkere baardstreep. Soms zit er wat blauw in.'],
          j: ['Gespikkelde keel', 'Nog geen spoor van blauw.']
        }
      },
      {
        n: 'kop',
        p: [238, 108],
        z: [205, 130, 2.9],
        vak: [[215, 116, 52, 28]],
        t: {
          m: ['Lichte wenkbrauw', 'Een lichte streep, vlak boven het oog.'],
          v: ['Lichte wenkbrauw', 'Een lichte streep, vlak boven het oog.'],
          j: ['Gespikkelde kop', 'De lichte wenkbrauw komt later.']
        }
      },
      {
        n: 'borst',
        p: [192, 346],
        z: [205, 320, 2.5],
        vak: [[196, 330, 56, 38]],
        t: {
          m: ['Roestrode band', 'Onder het blauw zit eerst zwart, dan roestrood.'],
          v: ['Krans van vlekjes', 'Een donkere boog over de borst.'],
          j: ['Gespikkelde borst', 'Lichte druppels met een donker randje.']
        },
        bij: { v: { p: [186, 316], vak: [[190, 306, 54, 34]] } }
      },
      {
        n: 'vleugel',
        p: [362, 352],
        z: [370, 365, 2],
        vak: [[360, 368, 80, 98]],
        t: {
          m: ['Bruine vleugel', 'Effen bruin, zonder witte strepen.'],
          v: ['Bruine vleugel', 'Effen bruin, zonder witte strepen.'],
          j: ['Bruine vleugel', 'Met lichtbruine randen.']
        }
      },
      {
        n: 'staart',
        p: [536, 528],
        z: [545, 550, 2.2],
        vak: [[545, 548, 78, 66]],
        t: {
          m: ['Roestrode vlakken in de staart', 'Die zie je vooral als hij wegvliegt.'],
          v: ['Roestrode vlakken in de staart', 'Die zie je vooral als ze wegvliegt.'],
          j: ['Roestrode vlakken in de staart', 'Die heeft een jong ook al.']
        },
        q: { m: 'de roestrode staart', v: 'de roestrode staart', j: 'de roestrode staart' }
      },
      {
        n: 'poten',
        p: [306, 566],
        z: [285, 575, 2.6],
        vak: [[282, 566, 70, 58]],
        t: {
          m: ['Dunne, donkere poten', 'Zo hipt hij laag door het riet en over de grond.'],
          v: ['Dunne, donkere poten', 'Zo hipt ze laag door het riet en over de grond.'],
          j: ['Lichte poten', 'Later worden ze donker.']
        }
      }
    ],
    les: () => plaatRij('blauwborst', ['tik m 0', 'kleed v', 'tik m 4', 'kop j', 'tik v 2', 'kleed j', 'kop m', 'tik m 1'])
  },
  kiekendief: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Lichte kop met streepjes en een geel oog', v: 'Crèmegele kruin en keel', j: 'Bijna zwartbruin, met een roestgele kruin' },
    heel: {
      m: ['Man', 'Drie kleuren: bruin, grijs en zwart.'],
      v: ['Vrouw', 'Groter en chocoladebruin, met een crèmegele kruin en keel.'],
      j: ['Jonge vogel', 'Heel donker, met een roestgele kruin en keel.']
    },
    uit: [265, 150, 300],
    d: [
      {
        n: 'kop',
        p: [298, 94],
        z: [270, 125, 2.6],
        vak: [[288, 108, 50, 46]],
        t: {
          m: ['Lichte kop', 'Met fijne, bruine streepjes.'],
          v: ['Crèmegele kruin', 'Met een donkere streek door het oog.'],
          j: ['Roestgele kruin', 'Donkerder geel dan bij een vrouwtje.']
        }
      },
      {
        n: 'snavel',
        p: [194, 136],
        z: [215, 140, 3.4],
        vak: [[204, 134, 32, 30]],
        t: {
          m: ['Haaksnavel', 'De haak van een echte roofvogel.'],
          v: ['Haaksnavel', 'De haak van een echte roofvogel.'],
          j: ['Haaksnavel', 'De haak van een echte roofvogel.']
        }
      },
      {
        n: 'borst',
        p: [286, 320],
        z: [295, 330, 2],
        vak: [[288, 330, 48, 120]],
        t: {
          m: ['Gestreepte borst', 'Van boven licht, naar onderen roestbruin.'],
          v: ['Bruine borst', 'Vaak met een crèmegele vlek bij de schouder.'],
          j: ['Donkere borst', 'Bijna zwartbruin.']
        }
      },
      {
        n: 'vleugel',
        p: [446, 372],
        z: [450, 390, 1.8],
        vak: [[450, 385, 82, 150]],
        t: {
          m: ['Grijs vlak in de vleugel', 'Dat krijgt een mannetje pas in zijn derde levensjaar.'],
          v: ['Bruine vleugel', 'Helemaal bruin, zonder grijs.'],
          j: ['Donkere vleugel', 'Helemaal bruin, zonder grijs.']
        },
        q: { m: 'het grijze vlak in de vleugel' }
      },
      {
        n: 'staart',
        p: [618, 650],
        z: [615, 640, 2.2],
        vak: [[612, 645, 62, 80]],
        t: {
          m: ['Grijze staart', 'Lang en effen, zonder bandjes.'],
          v: ['Bruine staart', 'Lang en effen, zonder bandjes.'],
          j: ['Bruine staart', 'Lang en effen, zonder bandjes.']
        }
      },
      {
        n: 'poten',
        p: [346, 632],
        z: [375, 640, 2.5],
        vak: [[376, 632, 72, 44]],
        t: {
          m: ['Lange, gele poten', 'Daarmee grijpt hij zijn prooi.'],
          v: ['Lange, gele poten', 'Daarmee grijpt ze haar prooi.'],
          j: ['Lange, gele poten', 'Ook een jong heeft ze al.']
        }
      }
    ],
    les: () => plaatRij('kiekendief', ['tik m 1', 'kleed v', 'tik m 3', 'kop v', 'tik v 0', 'kleed j', 'kop j', 'tik m 4'])
  },
  lepelaar: {
    kl: { m: 'Zomer', w: 'Winter', j: 'Jong' },
    kop: { m: 'Kuif en een okergele borst', w: 'Helemaal wit, zonder kuif', j: 'Roze snavel' },
    heel: {
      m: ['Zomerkleed', 'Met een kuif en een okergele borst. Man en vrouw zien er hetzelfde uit.'],
      w: ['Winterkleed', 'Helemaal wit, zonder kuif.'],
      j: ['Jonge vogel', 'Roze snavel en zwarte vleugelpunten.']
    },
    uit: [205, 200, 350],
    d: [
      {
        n: 'snavel',
        p: [142, 222],
        z: [150, 225, 2.1],
        vak: [
          [178, 160, 30, 34],
          [142, 222, 32, 46],
          [100, 296, 38, 42]
        ],
        t: {
          m: ['Platte lepel', 'Hij maait ermee door ondiep water. De punt is geel.'],
          w: ['Platte lepel', 'Hij maait ermee door ondiep water. De punt is geel.'],
          j: ['Roze lepel', 'Later wordt hij zwart, met een gele punt.']
        },
        bij: {
          j: {
            vak: [
              [178, 160, 30, 34],
              [146, 215, 32, 44],
              [110, 278, 38, 42]
            ]
          }
        }
      },
      {
        n: 'kuif',
        p: [326, 158],
        z: [300, 150, 2.5],
        vak: [[316, 160, 42, 76]],
        t: {
          m: ['Kuif van lange veren', 'Die draagt hij alleen in de broedtijd.'],
          w: ['Geen kuif', 'In het voorjaar groeit hij weer aan.'],
          j: ['Geen kuif', 'Die komt pas als hij volwassen is.']
        },
        bij: {
          w: { p: [270, 118], z: [262, 145, 2.8], vak: [[262, 138, 30, 36]] },
          j: { p: [270, 118], z: [262, 145, 2.8], vak: [[262, 138, 30, 36]] }
        },
        q: { w: 'de plek van de kuif', j: 'de plek van de kuif' }
      },
      {
        n: 'borst',
        p: [268, 316],
        z: [270, 290, 2.4],
        vak: [[266, 292, 50, 46]],
        t: {
          m: ['Okergele borst', 'Ook die kleur hoort bij de broedtijd.'],
          w: ['Witte borst', 'In de broedtijd is die okergeel.'],
          j: ['Witte borst', 'Nog zonder okergeel.']
        }
      },
      {
        n: 'vleugel',
        p: [540, 425],
        z: [510, 400, 2.1],
        vak: [[490, 385, 140, 72]],
        t: {
          m: ['Witte vleugel', 'Helemaal wit, tot aan de punt.'],
          w: ['Witte vleugel', 'Helemaal wit, tot aan de punt.'],
          j: ['Zwarte vleugelpunt', 'Hieraan herken je een jong, ook als het vliegt.']
        },
        bij: { j: { p: [545, 452], z: [530, 430, 2.3], vak: [[545, 450, 95, 36]] } }
      },
      {
        n: 'poten',
        p: [426, 562],
        z: [460, 575, 1.9],
        vak: [[462, 570, 76, 96]],
        t: {
          m: ['Lange, zwarte poten', 'Zo waadt hij door ondiep water.'],
          w: ['Lange, zwarte poten', 'Zo waadt hij door ondiep water.'],
          j: ['Lange, grijze poten', 'Later worden ze zwart.']
        }
      },
      {
        n: 'hals',
        p: [236, 208],
        z: [245, 205, 2.6],
        vak: [[240, 215, 34, 34]],
        t: {
          m: ['Lange hals', 'Een lepelaar vliegt met zijn hals recht vooruit. Een reiger trekt hem in.'],
          w: ['Lange hals', 'Een lepelaar vliegt met zijn hals recht vooruit. Een reiger trekt hem in.'],
          j: ['Lange hals', 'Een lepelaar vliegt met zijn hals recht vooruit. Een reiger trekt hem in.']
        }
      }
    ],
    les: () => plaatRij('lepelaar', ['tik m 0', 'kleed w', 'tik m 1', 'kop j', 'tik j 3', 'kleed j', 'kop m', 'tik m 2'])
  },
  watersnip: {
    kl: { m: 'Volwassen', j: 'Kuiken' },
    kop: { m: 'Gestreepte kop en een heel lange snavel', j: 'Donzig, met een kort snaveltje' },
    heel: {
      m: ['Volwassen vogel', 'Bruin met gele strepen. Man en vrouw zien er hetzelfde uit.'],
      j: ['Kuiken', 'Een kastanjebruin bolletje met zilverwitte puntjes.']
    },
    uit: [195, 260, 340],
    uitk: { j: [275, 310, 260] },
    d: [
      {
        n: 'snavel',
        p: [112, 318],
        z: [140, 300, 2.1],
        vak: [
          [186, 238, 32, 34],
          [130, 300, 46, 50],
          [74, 362, 42, 44]
        ],
        t: { m: ['Heel lange snavel', '5,5 tot 7 centimeter, op een lijf van hooguit 27.'], j: ['Kort snaveltje', 'Dat groeit nog flink.'] },
        q: { j: 'het korte snaveltje' },
        bij: { j: { p: [204, 346], z: [215, 340, 3], vak: [[212, 338, 46, 40]] } }
      },
      {
        n: 'kop',
        p: [272, 190],
        z: [258, 212, 3],
        vak: [[262, 206, 52, 40]],
        t: { m: ['Gestreepte kop', 'Donkere en lichte strepen om en om.'], j: ['Gestreept kopje', 'Met een lichte streep boven het oog.'] },
        q: { j: 'het gestreepte kopje' },
        bij: { j: { p: [318, 264], z: [300, 290, 3], vak: [[308, 284, 52, 42]] } }
      },
      {
        n: 'rug',
        p: [470, 316],
        z: [490, 350, 1.9],
        vak: [[490, 345, 145, 66]],
        t: {
          m: ['Gele strepen op de rug', 'Zo valt hij in het gras bijna niet op.'],
          j: ['Zilverwitte puntjes', 'Ze liggen als dauw op het donkere dons.']
        },
        q: { m: 'de gele strepen', j: 'de zilverwitte puntjes' },
        bij: { j: { p: [462, 396], z: [455, 410, 2.4], vak: [[455, 405, 88, 62]] } }
      },
      {
        n: 'flank',
        p: [420, 466],
        z: [430, 450, 2.1],
        vak: [[420, 462, 130, 36]],
        t: { m: ['Gebandeerde flank', 'Donkere bandjes op wit.'], j: ['Donzige buik', 'Zacht en kastanjebruin.'] },
        bij: { j: { p: [348, 478], z: [360, 480, 2.5], vak: [[372, 494, 86, 42]] } }
      },
      {
        n: 'staart',
        p: [694, 452],
        z: [665, 440, 2.7],
        vak: [[686, 450, 48, 36]],
        t: {
          m: ['Blatende staart', 'In de baltsvlucht trillen de buitenste veren. Dat klinkt als een geit.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { j: 'de plek van de staart' },
        bij: { j: { p: [548, 452], z: [525, 455, 2.8], vak: [[540, 460, 36, 46]] } }
      },
      {
        n: 'poten',
        p: [412, 574],
        z: [440, 595, 2.2],
        vak: [[440, 588, 84, 74]],
        t: { m: ['Korte, groenige poten', 'Kort voor een steltloper.'], j: ['Grote poten', "Groot voor zo'n klein bolletje."] },
        bij: { j: { p: [398, 594], vak: [[430, 598, 84, 66]] } }
      }
    ],
    les: () => plaatRij('watersnip', ['tik m 0', 'kleed j', 'tik m 2', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik m 1'])
  },
  ooievaar: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Helderrode snavel', j: 'Doffe snavel met een donkere punt' },
    heel: {
      m: ['Volwassen vogel', 'Wit en zwart, met een rode snavel en rode poten. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Snavel en poten zijn nog dof.']
    },
    uit: [165, 140, 330],
    d: [
      {
        n: 'snavel',
        p: [118, 150],
        z: [135, 145, 2.3],
        vak: [[130, 142, 92, 48]],
        t: {
          m: ['Lange, rode snavel', 'Hij klepert ermee als begroeting.'],
          j: ['Doffe snavel', 'Bruinrood, met een donkere punt. Later wordt hij rood.']
        }
      },
      {
        n: 'hals',
        p: [264, 184],
        z: [260, 175, 2.4],
        vak: [[264, 178, 36, 56]],
        t: {
          m: ['Lange hals', 'In de vlucht steekt hij hem recht vooruit. Een reiger trekt hem in.'],
          j: ['Lange hals', 'In de vlucht steekt hij hem recht vooruit. Een reiger trekt hem in.']
        }
      },
      {
        n: 'borst',
        p: [286, 306],
        z: [290, 310, 2.3],
        vak: [[286, 312, 44, 80]],
        t: { m: ['Ruige borstveren', 'Lang en los. Ze hangen als een kraag.'], j: ['Witte borst', 'Nog zonder lange, losse veren.'] }
      },
      {
        n: 'vleugel',
        p: [500, 408],
        z: [500, 400, 1.9],
        vak: [[490, 390, 130, 76]],
        t: { m: ['Zwarte vleugelveren', 'De rest van de vogel is wit.'], j: ['Donkere vleugelveren', 'Vaak bruiner dan bij de ouders.'] }
      },
      {
        n: 'poten',
        p: [412, 570],
        z: [440, 590, 1.8],
        vak: [[440, 590, 76, 124]],
        t: { m: ['Lange, rode poten', 'Het rood komt uit zijn eten.'], j: ['Doffe poten', 'Bruinrood of oranje. Later worden ze rood.'] }
      },
      {
        n: 'staart',
        p: [624, 462],
        z: [590, 440, 2.6],
        vak: [[624, 462, 30, 24]],
        t: {
          m: ['Korte, witte staart', 'In de vlucht steken zijn rode poten er ver achter uit.'],
          j: ['Korte, witte staart', 'In de vlucht steken zijn poten er ver achter uit.']
        }
      }
    ],
    les: () => plaatRij('ooievaar', ['tik m 0', 'kleed j', 'tik m 3', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik m 2'])
  },
  kluut: {
    kl: { m: 'Volwassen', j: 'Jong', k: 'Kuiken' },
    kop: { m: 'Zwarte kap en een snavel die omhoog krult', j: 'Bruinige kap', k: 'Donzig, met een kort snaveltje' },
    heel: {
      m: ['Volwassen vogel', 'Sneeuwwit met zwart. Man en vrouw lijken heel veel op elkaar.'],
      j: ['Jonge vogel', 'Wat bij de ouders zwart is, is hier bruinig.'],
      k: ['Kuiken', 'Grijsbruin dons met rijtjes zwarte vlekken op de rug.']
    },
    uit: [195, 165, 330],
    uitk: { k: [285, 280, 270] },
    d: [
      {
        n: 'snavel',
        p: [112, 122],
        z: [140, 112, 2.2],
        vak: [[140, 112, 104, 32]],
        t: {
          m: ['Omhoog gekrulde snavel', 'Hij maait ermee door het water, op de tast.'],
          j: ['Omhoog gekrulde snavel', 'Hij maait ermee door het water, op de tast.'],
          k: ['Kort snaveltje', 'De punt wipt al omhoog. De snavel groeit nog flink.']
        },
        q: { k: 'het korte snaveltje' },
        bij: { k: { p: [206, 293], z: [225, 285, 3], vak: [[210, 284, 44, 32]] } }
      },
      {
        n: 'kop',
        p: [296, 66],
        z: [285, 100, 2.8],
        vak: [[290, 84, 46, 44]],
        t: {
          m: ['Zwarte kap', 'Die loopt door tot achter op de hals.'],
          j: ['Bruinige kap', 'Later wordt hij zwart.'],
          k: ['Streepje door het oog', 'De zwarte kap komt later.']
        },
        q: { k: 'het streepje door het oog' },
        bij: { k: { p: [322, 262], z: [295, 275, 3], vak: [[294, 274, 56, 48]] } }
      },
      {
        n: 'borst',
        p: [272, 248],
        z: [285, 260, 2.2],
        vak: [[285, 260, 48, 90]],
        t: {
          m: ['Sneeuwwitte borst', 'Wit van de keel tot de staart.'],
          j: ['Witte borst', 'Net zo wit als bij de ouders.'],
          k: ['Witte buik', 'Zacht dons, zonder vlekken.']
        },
        bij: { k: { p: [300, 410], z: [330, 420, 2.2], vak: [[340, 430, 70, 76]] } }
      },
      {
        n: 'vleugel',
        p: [476, 248],
        z: [470, 250, 2],
        vak: [[470, 250, 140, 64]],
        t: {
          m: ['Zwarte banden', 'Ze steken scherp af tegen het wit, ook als hij vliegt.'],
          j: ['Bruine banden', 'De rug heeft een bruine waas.'],
          k: ['Rijtjes zwarte vlekken', 'Zo valt hij op het slik bijna niet op.']
        },
        q: { m: 'de zwarte banden', j: 'de bruine banden', k: 'de zwarte vlekken' },
        bij: { k: { p: [462, 338], z: [460, 355, 2.3], vak: [[465, 355, 100, 70]] } }
      },
      {
        n: 'poten',
        p: [438, 574],
        z: [460, 560, 2],
        vak: [[465, 560, 76, 126]],
        t: {
          m: ['Lange, blauwgrijze poten', 'Met zwemvliezen. Hij zwemt met gemak.'],
          j: ['Lange, blauwgrijze poten', 'Met zwemvliezen. Hij zwemt met gemak.'],
          k: ['Stevige pootjes', 'Bij gevaar vlucht hij over het slik of zwemt hij weg.']
        },
        bij: { k: { p: [396, 606], z: [430, 600, 2.3], vak: [[430, 604, 100, 74]] } }
      },
      {
        n: 'staart',
        p: [712, 362],
        z: [680, 345, 2.8],
        vak: [[700, 358, 50, 30]],
        t: {
          m: ['Witte staart', 'Net voorbij de zwarte vleugelpunt.'],
          j: ['Witte staart', 'Net voorbij de donkere vleugelpunt.'],
          k: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { k: 'de plek van de staart' },
        bij: { k: { p: [556, 428], z: [530, 425, 2.8], vak: [[545, 430, 40, 50]] } }
      }
    ],
    les: () => plaatRij('kluut', ['tik m 0', 'kleed j', 'tik m 3', 'kop k', 'tik k 3', 'kleed k', 'kop j', 'tik m 4'])
  },
  rosse: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Steenrode kop en hals', v: 'Bleke kop met streepjes', j: 'Beige en gestreept' },
    heel: {
      m: ['Man in de zomer', 'Steenrood tot en met de onderstaart.'],
      v: ['Vrouw in de zomer', 'Groter en veel bleker, met een langere snavel.'],
      j: ['Jonge vogel', 'Beige en gestreept, als een kleine wulp.']
    },
    uit: [180, 180, 360],
    d: [
      {
        n: 'snavel',
        p: [112, 192],
        z: [125, 185, 2.2],
        vak: [[118, 184, 98, 32]],
        t: {
          m: ['Snavel die iets omhoog wipt', 'Bij een grutto is hij recht.'],
          v: ['Langere snavel', 'Merkbaar langer dan bij de man.'],
          j: ['Roze snavel met een donkere punt', 'Ook bij een jong wipt hij al iets omhoog.']
        },
        q: { m: 'de snavel die iets omhoog wipt' }
      },
      {
        n: 'kop',
        p: [272, 118],
        z: [260, 145, 2.8],
        vak: [[260, 138, 50, 42]],
        t: {
          m: ['Steenrode kop', 'Met een donker gestreepte kruin.'],
          v: ['Bleke kop', 'Met een lichte streep boven het oog.'],
          j: ['Beige kop', 'Met een lichte streep boven het oog.']
        }
      },
      {
        n: 'borst',
        p: [264, 262],
        z: [280, 270, 2.2],
        vak: [[275, 260, 50, 88]],
        t: {
          m: ['Steenrode borst', 'Egaal, zonder bandjes of vlekken.'],
          v: ['Zacht oranjebeige borst', 'Met fijne streepjes.'],
          j: ['Beige borst', 'Met donkere streepjes.']
        }
      },
      {
        n: 'vleugel',
        p: [448, 268],
        z: [460, 285, 2],
        vak: [[465, 285, 140, 76]],
        t: {
          m: ['Gestreepte rug', 'Donkere veren met roestrode randen.'],
          v: ['Gestreepte rug', 'Donkere veren met lichte randen.'],
          j: ['Gestreepte rug', 'Donkere veren met beige randen.']
        }
      },
      {
        n: 'staart',
        p: [628, 428],
        z: [640, 415, 2.4],
        vak: [[640, 420, 86, 34]],
        t: {
          m: ['Rode onderstaart', 'Bij een grutto zijn de buik en de flanken gevlekt.'],
          v: ['Lichte onderstaart', 'Alleen een mannetje is hier rood.'],
          j: ['Lichte onderstaart', 'Alleen een mannetje is hier rood.']
        }
      },
      {
        n: 'poten',
        p: [412, 580],
        z: [440, 560, 2],
        vak: [[445, 560, 76, 110]],
        t: {
          m: ['Donkere poten', 'Korter dan die van een grutto.'],
          v: ['Donkere poten', 'Korter dan die van een grutto.'],
          j: ['Donkere poten', 'Korter dan die van een grutto.']
        }
      }
    ],
    les: () => plaatRij('rosse', ['tik m 0', 'kleed v', 'tik m 4', 'kop j', 'tik v 2', 'kleed j', 'kop m', 'tik j 3'])
  },
  bontbek: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwart masker en een oranje snavel', v: 'Bruiner masker', j: 'Bruin masker en een donkere snavel' },
    heel: {
      m: ['Man', 'Diepzwarte borstband en een zwart masker.'],
      v: ['Vrouw', 'Masker en borstband zijn bruiner en smaller.'],
      j: ['Jonge vogel', 'Bruine borstband met een gat erin en een donkere snavel.']
    },
    uit: [215, 275, 280],
    d: [
      {
        n: 'snavel',
        p: [142, 266],
        z: [160, 262, 3.4],
        vak: [[152, 262, 36, 24]],
        t: {
          m: ['Oranje snavel met een zwarte punt', 'Kort en stevig, om mee te pikken.'],
          v: ['Oranje snavel met een zwarte punt', 'Kort en stevig, om mee te pikken.'],
          j: ['Donkere snavel', 'Later wordt hij oranje, met een zwarte punt.']
        }
      },
      {
        n: 'kop',
        p: [238, 234],
        z: [215, 240, 3],
        vak: [[218, 238, 50, 40]],
        t: {
          m: ['Zwart masker', 'Met een witte streep achter het oog.'],
          v: ['Bruiner masker', 'Vaak minder zwart dan bij de man.'],
          j: ['Bruin masker', 'Nog zonder zwart op het voorhoofd.']
        }
      },
      {
        n: 'borst',
        p: [226, 346],
        z: [245, 345, 2.7],
        vak: [[245, 342, 58, 38]],
        t: {
          m: ['Zwarte borstband', 'Breed en diepzwart.'],
          v: ['Bruinere borstband', 'Vaak smaller dan bij de man.'],
          j: ['Borstband met een gat', 'Later sluit de band zich.']
        }
      },
      {
        n: 'vleugel',
        p: [418, 392],
        z: [420, 395, 2.1],
        vak: [[430, 395, 130, 76]],
        t: {
          m: ['Zandbruine rug', 'Zit hij stil op het strand, dan zie je hem bijna niet.'],
          v: ['Zandbruine rug', 'Zit ze stil op het strand, dan zie je haar bijna niet.'],
          j: ['Zandbruine rug', 'Met lichte randjes langs de veren.']
        }
      },
      {
        n: 'staart',
        p: [664, 514],
        z: [640, 500, 2.8],
        vak: [[660, 508, 40, 32]],
        t: {
          m: ['Donkere staartband', 'Met witte randen aan de staart.'],
          v: ['Donkere staartband', 'Met witte randen aan de staart.'],
          j: ['Donkere staartband', 'Met witte randen aan de staart.']
        }
      },
      {
        n: 'poten',
        p: [362, 604],
        z: [380, 605, 2.4],
        vak: [[372, 604, 82, 58]],
        t: {
          m: ['Oranje poten', 'Hij rent, stopt, pikt en rent weer.'],
          v: ['Oranje poten', 'Ze rent, stopt, pikt en rent weer.'],
          j: ['Geelgrijze poten', 'Later worden ze oranje.']
        }
      }
    ],
    les: () => plaatRij('bontbek', ['tik m 2', 'kleed v', 'tik m 1', 'kop j', 'tik j 0', 'kleed j', 'kop v', 'tik j 5'])
  },
  strandloper: {
    kl: { m: 'Zomer', w: 'Winter', j: 'Jong' },
    kop: { m: 'Roestbruine kruin en een gestreepte borst', w: 'Grijs en egaal', j: 'Gemberbruine kop en hals' },
    heel: {
      m: ['Zomerkleed', 'Zwarte buikvlek en een roestbruine rug. Man en vrouw zien er bijna hetzelfde uit.'],
      w: ['Winterkleed', 'Grijs met een witte buik.'],
      j: ['Jonge vogel', 'Gemberbruine kop en hals, en zwarte vlekken op de flanken.']
    },
    uit: [205, 260, 310],
    d: [
      {
        n: 'snavel',
        p: [134, 272],
        z: [145, 268, 2.7],
        vak: [[146, 264, 66, 48]],
        t: {
          m: ['Snavel die iets omlaag buigt', 'Zijn punt zit vol zenuwuiteinden.'],
          w: ['Snavel die iets omlaag buigt', 'Zijn punt zit vol zenuwuiteinden.'],
          j: ['Snavel die iets omlaag buigt', 'Zijn punt zit vol zenuwuiteinden.']
        },
        q: { m: 'de snavel die iets omlaag buigt', w: 'de snavel die iets omlaag buigt', j: 'de snavel die iets omlaag buigt' }
      },
      {
        n: 'kop',
        p: [270, 184],
        z: [255, 205, 3],
        vak: [[256, 200, 54, 40]],
        t: {
          m: ['Roestbruine kruin', 'Met donkere streepjes.'],
          w: ['Grijze kop', 'Met een zachte, lichte streep boven het oog.'],
          j: ['Gemberbruine kop', 'De hals heeft dezelfde warme kleur.']
        }
      },
      {
        n: 'borst',
        p: [262, 322],
        z: [275, 320, 2.4],
        vak: [[272, 322, 52, 76]],
        t: {
          m: ['Gestreepte borst', 'Fijne, zwarte streepjes op wit.'],
          w: ['Lichtgrijze borst', 'Met vage streepjes.'],
          j: ['Gemberbruine borst', 'Met donkere streepjes.']
        }
      },
      {
        n: 'vleugel',
        p: [452, 322],
        z: [450, 335, 2.1],
        vak: [[455, 335, 130, 74]],
        t: {
          m: ['Roestbruine rug', 'Zwarte veren met roestbruine randen.'],
          w: ['Grijze rug', 'Egaal, bijna zonder tekening.'],
          j: ['Donkere rug', 'Met roestbruine en lichte randen.']
        }
      },
      {
        n: 'buik',
        p: [422, 476],
        z: [410, 465, 2.2],
        vak: [[410, 466, 124, 34]],
        t: {
          m: ['Zwarte buikvlek', 'Geen andere steltloper van zijn formaat heeft die.'],
          w: ['Witte buik', 'Het zwart komt in het voorjaar terug.'],
          j: ['Gevlekte flanken', 'Zwarte vlekjes op wit.']
        }
      },
      {
        n: 'poten',
        p: [404, 602],
        z: [435, 590, 2.3],
        vak: [[430, 592, 84, 76]],
        t: {
          m: ['Zwarte poten', 'Hij trippelt ermee langs de vloedlijn.'],
          w: ['Zwarte poten', 'Hij trippelt ermee langs de vloedlijn.'],
          j: ['Zwarte poten', 'Hij trippelt ermee langs de vloedlijn.']
        }
      }
    ],
    les: () => plaatRij('strandloper', ['tik m 4', 'kleed w', 'tik m 0', 'kop j', 'tik j 4', 'kleed j', 'kop w', 'tik m 3'])
  },
  visdief: {
    kl: { m: 'Zomer', w: 'Winter', j: 'Jong' },
    kop: { m: 'Zwarte kap en een oranjerode snavel', w: 'Wit voorhoofd en een zwarte snavel', j: 'Wit voorhoofd en een oranjeachtige snavel' },
    heel: {
      m: ['Zomerkleed', 'Zwarte kap en een oranjerode snavel. Man en vrouw zien er hetzelfde uit.'],
      w: ['Winterkleed', 'Wit voorhoofd en een zwarte snavel. Zo leeft hij aan de kust van West-Afrika.'],
      j: ['Jonge vogel', 'Bruinige schubben op de rug.']
    },
    uit: [205, 305, 310],
    d: [
      {
        n: 'snavel',
        p: [134, 330],
        z: [150, 320, 2.7],
        vak: [[148, 322, 68, 34]],
        t: {
          m: ['Rode snavel met een zwarte punt', 'Bij de noordse stern ontbreekt die zwarte punt.'],
          w: ['Zwarte snavel', 'In het voorjaar wordt hij weer oranjerood.'],
          j: ['Oranjeachtige snavel', 'Met een donkere punt.']
        }
      },
      {
        n: 'kop',
        p: [270, 268],
        z: [250, 285, 2.8],
        vak: [[262, 280, 66, 38]],
        t: {
          m: ['Zwarte kap', 'Van de snavel tot in de nek.'],
          w: ['Wit voorhoofd', 'Het zwart begint pas bij het oog.'],
          j: ['Wit voorhoofd', 'Het zwart begint pas bij het oog.']
        },
        bij: { w: { p: [222, 268], vak: [[220, 272, 34, 34]] }, j: { p: [222, 268], vak: [[220, 272, 34, 34]] } }
      },
      {
        n: 'borst',
        p: [282, 410],
        z: [290, 410, 2.3],
        vak: [[290, 405, 62, 76]],
        t: {
          m: ['Heel lichtgrijze borst', 'Bijna wit, een tint lichter dan de rug.'],
          w: ['Witte borst', 'In de zomer is die heel lichtgrijs.'],
          j: ['Witte borst', 'Zonder vlekken.']
        }
      },
      {
        n: 'vleugel',
        p: [490, 410],
        z: [480, 415, 2],
        vak: [[490, 415, 150, 80]],
        t: {
          m: ['Lichtgrijze vleugel', 'Lang en spits. Hij blijft ermee boven het water hangen en duikt dan.'],
          w: ['Lichtgrijze vleugel', 'Met een donkere voorrand.'],
          j: ['Bruine schubben op de rug', 'Ook de voorrand van de vleugel is donker.']
        },
        q: { j: 'de bruine schubben op de rug' }
      },
      {
        n: 'staart',
        p: [706, 522],
        z: [685, 510, 2.7],
        vak: [[702, 522, 50, 38]],
        t: {
          m: ['Gevorkte staart', 'Zit hij, dan komt de staart niet verder dan de vleugels.'],
          w: ['Gevorkte staart', 'Zit hij, dan komt de staart niet verder dan de vleugels.'],
          j: ['Korte, gevorkte staart', 'De punten zijn nog niet zo lang.']
        }
      },
      {
        n: 'poten',
        p: [402, 546],
        z: [425, 555, 2.7],
        vak: [[425, 555, 80, 50]],
        t: {
          m: ['Korte, rode poten', 'Lopen doet hij niet veel. Hij vliegt liever.'],
          w: ['Donkerrode poten', 'In de zomer zijn ze feller rood.'],
          j: ['Oranjeachtige poten', 'Later worden ze rood.']
        }
      }
    ],
    les: () => plaatRij('visdief', ['tik m 0', 'kleed w', 'tik m 4', 'kop j', 'tik j 3', 'kleed j', 'kop m', 'tik m 1'])
  },
  paapje: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Brede, witte wenkbrauw', v: 'Beige wenkbrauw', j: 'Beige wenkbrauw en lichte vlekjes' },
    heel: {
      m: ['Man in de zomer', 'Donker masker tussen twee witte strepen.'],
      v: ['Vrouw', 'Zelfde patroon, maar alles is fletser.'],
      j: ['Jonge vogel', 'Als een vrouwtje, met lichte vlekjes.']
    },
    uit: [195, 165, 290],
    d: [
      {
        n: 'snavel',
        p: [108, 166],
        z: [150, 160, 3],
        vak: [[118, 166, 48, 28]],
        t: {
          m: ['Dunne, zwarte snavel', 'Hij eet insecten, spinnen en larven.'],
          v: ['Dunne, zwarte snavel', 'Ze eet insecten, spinnen en larven.'],
          j: ['Dunne snavel', 'Met een gele mondhoek, zoals veel jonge vogels.']
        }
      },
      {
        n: 'kop',
        p: [236, 124],
        z: [212, 135, 2.9],
        vak: [[214, 124, 62, 32]],
        t: {
          m: ['Brede, witte wenkbrauw', 'Hieraan herken je hem meteen.'],
          v: ['Beige wenkbrauw', 'Breed en duidelijk, maar minder wit.'],
          j: ['Beige wenkbrauw', 'Die heeft een jong ook al.']
        },
        q: { m: 'de brede wenkbrauw', v: 'de brede wenkbrauw', j: 'de brede wenkbrauw' }
      },
      {
        n: 'borst',
        p: [180, 290],
        z: [195, 290, 2.1],
        vak: [[190, 290, 62, 96]],
        t: {
          m: ['Abrikooskleurige borst', 'Zacht oranje, met een lichte buik.'],
          v: ['Lichtbeige borst', 'Veel fletser dan bij de man.'],
          j: ['Gevlekte borst', 'Beige, met lichte vlekjes.']
        }
      },
      {
        n: 'vleugel',
        p: [362, 352],
        z: [370, 365, 2],
        vak: [[360, 368, 80, 98]],
        t: {
          m: ['Witte vlek in de vleugel', 'In de vlucht valt die goed op.'],
          v: ['Bruine vleugel', 'Met weinig of geen wit.'],
          j: ['Bruine vleugel', 'Met lichte randen langs de veren.']
        },
        bij: { m: { p: [330, 292], z: [340, 310, 2.3], vak: [[332, 296, 36, 42]] } },
        q: { m: 'de witte vlek in de vleugel' }
      },
      {
        n: 'staart',
        p: [518, 504],
        z: [540, 535, 2.3],
        vak: [[545, 540, 80, 70]],
        t: {
          m: ['Wit aan de staartbasis', 'Bij een roodborsttapuit is de staart helemaal donker.'],
          v: ['Wit aan de staartbasis', 'Bij een roodborsttapuit is de staart helemaal donker.'],
          j: ['Wit aan de staartbasis', 'Bij een roodborsttapuit is de staart helemaal donker.']
        }
      },
      {
        n: 'poten',
        p: [296, 560],
        z: [290, 570, 2.6],
        vak: [[286, 562, 72, 58]],
        t: {
          m: ['Dunne, zwarte poten', 'Hij zit graag boven op een struik of een paaltje.'],
          v: ['Dunne, zwarte poten', 'Ze zit graag boven op een struik of een paaltje.'],
          j: ['Dunne, zwarte poten', 'Hij zit graag boven op een struik of een paaltje.']
        }
      }
    ],
    les: () => plaatRij('paapje', ['tik m 1', 'kleed v', 'tik m 4', 'kop j', 'tik m 3', 'kleed j', 'kop m', 'tik v 2'])
  },
  tapuit: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwarte kop met een witte halsvlek', v: 'Bruine kop', j: 'Bruin en gespikkeld' },
    heel: {
      m: ['Man in de zomer', 'Zwart, wit en oranje. In de winter is hij bruiner.'],
      v: ['Vrouw', 'Bruin waar de man zwart is, met een zachtere borst.'],
      j: ['Jonge vogel', 'Bruin, met overal lichte vlekjes.']
    },
    uit: [200, 165, 290],
    d: [
      {
        n: 'snavel',
        p: [108, 166],
        z: [150, 160, 3],
        vak: [[118, 166, 48, 28]],
        t: {
          m: ['Dunne, zwarte snavel', 'Hij pikt er insecten mee van de grond.'],
          v: ['Dunne, zwarte snavel', 'Ze pikt er insecten mee van de grond.'],
          j: ['Dunne snavel', 'Met een gele mondhoek, zoals veel jonge vogels.']
        }
      },
      {
        n: 'kop',
        p: [212, 96],
        z: [210, 130, 2.8],
        vak: [[212, 112, 68, 36]],
        t: {
          m: ['Zwarte kop', 'Zonder lichte wenkbrauw. Een paapje heeft die wel.'],
          v: ['Bruine kop', 'Zonder brede wenkbrauw. Een paapje heeft die wel.'],
          j: ['Gespikkelde kop', 'Bruin met lichte puntjes.']
        }
      },
      {
        n: 'hals',
        p: [272, 222],
        z: [262, 225, 2.9],
        vak: [[266, 226, 42, 44]],
        t: {
          m: ['Witte halsvlek', 'Steekt fel af tegen het zwart en oranje.'],
          v: ['Vage halsvlek', 'Beige in plaats van wit.'],
          j: ['Nog geen halsvlek', 'Die komt later.']
        },
        q: { j: 'de plek van de halsvlek' }
      },
      {
        n: 'borst',
        p: [178, 316],
        z: [195, 290, 2.1],
        vak: [[186, 312, 58, 76]],
        t: {
          m: ['Oranjerode borst', 'Naar de buik toe wordt hij lichter.'],
          v: ['Zacht oranje borst', 'Doffer dan bij de man.'],
          j: ['Gevlekte borst', 'Bruinbeige met lichte vlekjes.']
        }
      },
      {
        n: 'staart',
        p: [536, 532],
        z: [540, 545, 2.3],
        vak: [[545, 546, 80, 70]],
        t: {
          m: ['Donkere staart', 'Helemaal donker, zonder wit. Hij wipt er vaak mee.'],
          v: ['Donkere staart', 'Helemaal donker, zonder wit. Ze wipt er vaak mee.'],
          j: ['Donkere staart', 'Helemaal donker, zonder wit.']
        }
      },
      {
        n: 'poten',
        p: [296, 560],
        z: [290, 570, 2.6],
        vak: [[286, 562, 72, 58]],
        t: {
          m: ['Dunne, zwarte poten', 'Hij zit rechtop, het liefst op het hoogste takje.'],
          v: ['Dunne, zwarte poten', 'Ze zit rechtop, het liefst op het hoogste takje.'],
          j: ['Dunne, zwarte poten', 'Hij zit rechtop, het liefst op het hoogste takje.']
        }
      }
    ],
    les: () => plaatRij('tapuit', ['tik m 2', 'kleed v', 'tik m 1', 'kop j', 'tik v 3', 'kleed j', 'kop v', 'tik m 4'])
  },
  leeuwerik: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Klein kuifje en een gestreepte kop', j: 'Lichte spikkels en bijna geen kuif' },
    heel: {
      m: ['Volwassen vogel', 'Gestreept bruin met een kuifje. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Lichte schubben op de rug en bijna geen kuif.']
    },
    uit: [195, 165, 300],
    d: [
      {
        n: 'snavel',
        p: [108, 166],
        z: [150, 160, 3],
        vak: [[118, 166, 48, 28]],
        t: {
          m: ['Stevige snavel', 'Hij eet zaden, maar ook kevers en rupsen.'],
          j: ['Stevige snavel', 'Met een gele mondhoek. Zijn ouders brengen insecten.']
        }
      },
      {
        n: 'kuif',
        p: [238, 96],
        z: [215, 120, 2.7],
        vak: [[224, 98, 58, 34]],
        t: { m: ['Klein kuifje', 'Hij kan het opzetten en plat leggen.'], j: ['Bijna geen kuif', 'Die groeit later.'] },
        q: { j: 'de plek van de kuif' }
      },
      {
        n: 'borst',
        p: [180, 280],
        z: [195, 290, 2.1],
        vak: [[190, 290, 62, 96]],
        t: { m: ['Gestreepte borst', 'De strepen houden op bij de witte buik.'], j: ['Gestreepte borst', 'Fijner gestreept dan bij de ouders.'] }
      },
      {
        n: 'vleugel',
        p: [362, 352],
        z: [370, 365, 2],
        vak: [[360, 368, 80, 98]],
        t: {
          m: ['Bruine vleugel', 'In de vlucht zie je een smalle, lichte achterrand.'],
          j: ['Schubben op rug en vleugel', 'Elke veer heeft een lichte rand.']
        }
      },
      {
        n: 'staart',
        p: [578, 618],
        z: [575, 590, 2.3],
        vak: [[572, 592, 88, 72]],
        t: { m: ['Witte staartrand', 'Zie je vooral als hij wegvliegt.'], j: ['Witte staartrand', 'Die heeft een jong ook al.'] }
      },
      {
        n: 'poten',
        p: [290, 580],
        z: [285, 590, 2.6],
        vak: [[280, 582, 74, 60]],
        t: {
          m: ['Lichtbruine poten', 'Hij loopt over de grond. In een boom zie je hem bijna nooit.'],
          j: ['Lichtbruine poten', 'Na 8 tot 10 dagen loopt hij het nest uit, nog zonder te kunnen vliegen.']
        }
      }
    ],
    les: () => plaatRij('leeuwerik', ['tik m 1', 'kleed j', 'tik m 4', 'kop j', 'tik j 3', 'tik m 2', 'kop m', 'tik j 1'])
  },
  geelgors: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Felgele kop', v: 'Bleekgele kop met strepen', j: 'Dof en sterk gestreept' },
    heel: {
      m: ['Man in de zomer', 'Felgeel met een bruine rug.'],
      v: ['Vrouw', 'Minder geel en meer strepen.'],
      j: ['Jonge vogel', 'Nog doffer, met overal strepen.']
    },
    uit: [200, 160, 290],
    d: [
      {
        n: 'kop',
        p: [212, 100],
        z: [205, 135, 2.8],
        vak: [[210, 116, 66, 38]],
        t: {
          m: ['Felgele kop', 'Met een paar bruinige strepen.'],
          v: ['Bleekgele kop', 'Met meer strepen dan bij de man.'],
          j: ['Doffe kop', 'Het geel is nog maar vaag.']
        }
      },
      {
        n: 'borst',
        p: [178, 284],
        z: [195, 290, 2.1],
        vak: [[190, 290, 62, 96]],
        t: {
          m: ['Roodbruine waas', 'Over de gele borst.'],
          v: ['Gestreepte borst', 'Lichtgeel met bruine strepen.'],
          j: ['Zwaar gestreepte borst', 'Beige met donkere strepen.']
        }
      },
      {
        n: 'vleugel',
        p: [362, 352],
        z: [370, 365, 2],
        vak: [[360, 368, 80, 98]],
        t: {
          m: ['Gestreepte rug en vleugel', 'Bruin en zwart, zo valt hij op de grond niet op.'],
          v: ['Gestreepte rug en vleugel', 'Bruin en zwart, zo valt ze op het nest niet op.'],
          j: ['Gestreepte rug en vleugel', 'Bruin en zwart, zo valt hij op de grond niet op.']
        }
      },
      {
        n: 'stuit',
        p: [478, 452],
        z: [470, 450, 2.8],
        vak: [[474, 452, 32, 44]],
        t: {
          m: ['Roestrode stuit', 'Goed te zien als hij wegvliegt.'],
          v: ['Roestrode stuit', 'Goed te zien als ze wegvliegt.'],
          j: ['Lichtere stuit', 'Nog niet zo rood als bij de ouders.']
        }
      },
      {
        n: 'staart',
        p: [606, 612],
        z: [595, 600, 2.2],
        vak: [[592, 600, 92, 78]],
        t: {
          m: ['Witte staartrand', 'Een lange staart met witte buitenste veren.'],
          v: ['Witte staartrand', 'Een lange staart met witte buitenste veren.'],
          j: ['Witte staartrand', 'Een lange staart met witte buitenste veren.']
        }
      },
      {
        n: 'poten',
        p: [296, 560],
        z: [290, 570, 2.6],
        vak: [[286, 562, 72, 58]],
        t: {
          m: ['Lichtroze poten', 'Hij zingt vanaf een struik of een boomtop.'],
          v: ['Lichtroze poten', 'Ze broedt de eieren uit in 12 tot 14 dagen.'],
          j: ['Lichtroze poten', 'Na 11 tot 13 dagen vliegt hij uit.']
        }
      }
    ],
    les: () => plaatRij('geelgors', ['tik m 0', 'kleed v', 'tik m 3', 'kop j', 'tik v 1', 'kleed j', 'kop v', 'tik m 4'])
  },
  kraanvogel: {
    kl: { m: 'Volwassen', j: 'Jong', k: 'Kuiken' },
    kop: { m: 'Zwart-witte kop met een rode vlek', j: 'Egaal bruinige kop', k: 'Kaneelbruin dons' },
    heel: {
      m: ['Volwassen vogel', 'Grijs met een zwart-witte hals. Man en vrouw zien er hetzelfde uit.'],
      j: ['Jonge vogel', 'Bruinige kop en geelbruine veren op het lijf.'],
      k: ['Kuiken', 'Kaneelbruin dons.']
    },
    uit: [215, 166, 330],
    uitk: { k: [285, 285, 270] },
    d: [
      {
        n: 'snavel',
        p: [124, 152],
        z: [160, 135, 2.4],
        vak: [[152, 140, 76, 42]],
        t: {
          m: ['Rechte snavel', 'Hij eet planten, zaden en eikels, maar ook insecten.'],
          j: ['Rechte snavel', 'Lichter van kleur dan bij de ouders.'],
          k: ['Kort snaveltje', 'De snavel groeit nog flink.']
        },
        q: { k: 'het korte snaveltje' },
        bij: { k: { p: [200, 304], z: [225, 295, 3], vak: [[210, 304, 46, 34]] } }
      },
      {
        n: 'kop',
        p: [262, 74],
        z: [250, 90, 3],
        vak: [[258, 78, 42, 32]],
        t: {
          m: ['Rode kruinvlek', 'Kale huid met een rode kleur.'],
          j: ['Bruinige kop', 'Helemaal bedekt met veren. De rode vlek komt later.'],
          k: ['Donzige kop', 'Zacht en kaneelbruin.']
        },
        bij: { k: { p: [322, 250], z: [295, 270, 3], vak: [[300, 258, 60, 44]] } }
      },
      {
        n: 'hals',
        p: [262, 206],
        z: [260, 190, 2.4],
        vak: [[260, 196, 46, 76]],
        t: {
          m: ['Zwart-witte hals', 'Een witte streep loopt van het oog omlaag.'],
          j: ['Effen hals', 'Zwart en wit komen later.'],
          k: ['Korte hals', 'Pas later wordt hij lang.']
        },
        bij: { k: { p: [300, 400], z: [310, 390, 2.3], vak: [[306, 390, 60, 70]] } }
      },
      {
        n: 'vleugel',
        p: [440, 322],
        z: [450, 320, 2],
        vak: [[450, 325, 130, 80]],
        t: {
          m: ['Grijze vleugel', "Uitgespreid zijn de vleugels zo'n twee meter breed."],
          j: ['Geelbruine veerpunten', 'Tussen het grijs door.'],
          k: ['Nog geen vleugels', 'Alleen zacht dons.']
        },
        q: { k: 'de plek van de vleugel' },
        bij: { k: { p: [462, 338], z: [460, 355, 2.3], vak: [[465, 355, 100, 70]] } }
      },
      {
        n: 'staart',
        p: [596, 476],
        z: [585, 460, 2.2],
        vak: [[590, 470, 60, 74]],
        t: {
          m: ['Hangende sierveren', 'Het lijkt zijn staart, maar het zijn vleugelveren.'],
          j: ['Nog geen sierveren', 'Je ziet de donkere vleugelpunt.'],
          k: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { j: 'de plek van de sierveren', k: 'de plek van de staart' },
        bij: { j: { p: [606, 470], vak: [[600, 460, 50, 50]] }, k: { p: [556, 428], z: [530, 425, 2.8], vak: [[545, 430, 40, 50]] } }
      },
      {
        n: 'poten',
        p: [414, 600],
        z: [440, 600, 1.9],
        vak: [[442, 600, 76, 120]],
        t: {
          m: ['Lange, donkere poten', 'In de vlucht steken ze achter de staart uit.'],
          j: ['Lange, donkere poten', 'In de vlucht steken ze achter de staart uit.'],
          k: ['Stevige pootjes', 'Al snel loopt hij met zijn ouders mee.']
        },
        bij: { k: { p: [396, 606], z: [430, 600, 2.3], vak: [[430, 604, 100, 74]] } }
      }
    ],
    les: () => plaatRij('kraanvogel', ['tik m 2', 'kleed j', 'tik m 4', 'kop k', 'tik m 1', 'kleed k', 'kop j', 'tik j 3'])
  },
  kemphaan: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Enorme kraag en oorpluimen', v: 'Kleine kop zonder kraag', j: 'Perzikbeige kop en hals' },
    heel: {
      m: ['Man in het voorjaar', 'Kraag en pluimen zijn bij elke man anders. In de winter heeft hij ze niet.'],
      v: ['Vrouw', 'Veel kleiner en zonder kraag. Ze heet ook wel kemphen.'],
      j: ['Jonge vogel', 'Perzikbeige borst en een keurig geschubde rug.']
    },
    uit: [235, 175, 340],
    uitk: { v: [240, 230, 300], j: [240, 230, 300] },
    d: [
      {
        n: 'snavel',
        p: [150, 176],
        z: [180, 165, 2.8],
        vak: [[168, 170, 56, 32]],
        t: {
          m: ['Korte snavel', 'Oranje in het voorjaar. Hij buigt iets omlaag.'],
          v: ['Korte snavel', 'Donker, en hij buigt iets omlaag.'],
          j: ['Korte snavel', 'Donker, en hij buigt iets omlaag.']
        },
        bij: { v: { p: [178, 222], z: [205, 220, 3], vak: [[194, 214, 52, 30]] }, j: { p: [178, 222], z: [205, 220, 3], vak: [[194, 214, 52, 30]] } }
      },
      {
        n: 'kop',
        p: [316, 140],
        z: [300, 150, 2.6],
        vak: [[318, 150, 46, 72]],
        t: {
          m: ['Oorpluimen', 'Hij kan ze opzetten als hij indruk wil maken.'],
          v: ['Kleine kop', "Klein voor zo'n lange hals."],
          j: ['Kleine kop', 'Egaal perzikbeige, met een donkerder kruin.']
        },
        q: { m: 'de oorpluimen' },
        bij: { v: { p: [276, 170], z: [270, 195, 3], vak: [[272, 186, 52, 38]] }, j: { p: [276, 170], z: [270, 195, 3], vak: [[272, 186, 52, 38]] } }
      },
      {
        n: 'borst',
        p: [256, 272],
        z: [265, 265, 2.1],
        vak: [[262, 268, 140, 96]],
        t: {
          m: ['Enorme kraag', 'Zwart, wit, roestbruin of gestreept.'],
          v: ['Gevlekte borst', 'Donkere vlekken op beige.'],
          j: ['Perzikbeige borst', 'Egaal, zonder vlekken.']
        },
        q: { m: 'de kraag' },
        bij: {
          v: { p: [296, 330], z: [305, 330, 2.4], vak: [[304, 330, 60, 90]] },
          j: { p: [290, 320], z: [300, 320, 2.4], vak: [[296, 320, 54, 84]] }
        }
      },
      {
        n: 'vleugel',
        p: [500, 300],
        z: [500, 305, 2.1],
        vak: [[500, 304, 120, 66]],
        t: {
          m: ['Bonte rug', 'Zwart en roestbruin, met een paar witte veren.'],
          v: ['Geschubde rug', 'Donkere veren met lichte randen.'],
          j: ['Geschubde rug', 'Heel regelmatig, met brede, lichte randen.']
        },
        bij: {
          v: { p: [474, 316], z: [470, 320, 2.2], vak: [[474, 320, 120, 60]] },
          j: { p: [474, 316], z: [470, 320, 2.2], vak: [[474, 320, 120, 60]] }
        }
      },
      {
        n: 'staart',
        p: [690, 404],
        z: [660, 405, 2.6],
        vak: [[672, 406, 64, 36]],
        t: {
          m: ['Korte staart', 'In de vlucht zie je aan elke kant een wit ovaal.'],
          v: ['Korte staart', 'In de vlucht zie je aan elke kant een wit ovaal.'],
          j: ['Korte staart', 'In de vlucht zie je aan elke kant een wit ovaal.']
        },
        bij: { v: { p: [664, 430], vak: [[650, 434, 60, 34]] }, j: { p: [664, 430], vak: [[650, 434, 60, 34]] } }
      },
      {
        n: 'poten',
        p: [424, 560],
        z: [440, 570, 2.1],
        vak: [[446, 566, 78, 112]],
        t: {
          m: ['Oranje poten', 'In de winter zijn ze doffer.'],
          v: ['Oranjebruine poten', 'De kleur verschilt per vogel.'],
          j: ['Groenige poten', 'Pas later worden ze oranje.']
        }
      }
    ],
    les: () => plaatRij('kemphaan', ['tik m 2', 'kleed v', 'tik m 1', 'kop j', 'tik v 2', 'kleed j', 'kop v', 'tik j 5'])
  },
  slobeend: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Groene kop en een geel oog', v: 'Bruin, met oranje aan de snavel', j: 'Donzig, met een lang snaveltje' },
    heel: {
      m: ['Man', 'Groen, wit en kastanjebruin. In de zomer lijkt hij op een vrouwtje.'],
      v: ['Vrouw', 'Bruin gevlekt, met een veel te grote snavel.'],
      j: ['Kuiken', 'Geel met bruin. Vanaf dag één kan het zwemmen.']
    },
    uit: [180, 240, 350],
    uitk: { j: [250, 310, 270] },
    d: [
      {
        n: 'snavel',
        p: [64, 300],
        z: [125, 275, 2.6],
        vak: [[102, 280, 84, 46]],
        t: {
          m: ['Enorme snavel', 'Langer dan zijn kop en vooraan breed, als een lepel.'],
          v: ['Enorme snavel', 'Net zo groot als bij de man, met een oranje rand.'],
          j: ['Lang snaveltje', 'De brede punt groeit later pas.']
        },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'kop',
        p: [250, 186],
        z: [230, 215, 2.6],
        vak: [[238, 206, 66, 50]],
        t: {
          m: ['Groene kop', 'Van veraf lijkt hij zwart.'],
          v: ['Bruine kop', 'Met een vage, donkere oogstreep.'],
          j: ['Streep door het oog', 'Donkerbruin op geel dons.']
        },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'borst',
        p: [196, 440],
        z: [215, 430, 2.2],
        vak: [[204, 440, 58, 90]],
        t: { m: ['Witte borst', 'Zie je al van heel ver.'], v: ['Gevlekte borst', 'Bruin met lichte randjes.'], j: ['Gele borst', 'Zacht dons.'] },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'vleugel',
        p: [440, 420],
        z: [450, 430, 2],
        vak: [[456, 424, 150, 40]],
        t: {
          m: ['Lichtblauwe voorvleugel', 'In de vlucht valt die meteen op.'],
          v: ['Bruine vleugel', 'Met een groene spiegel. De voorvleugel is grijzig.'],
          j: ['Gele vlekken op de rug', 'De vleugels groeien later.']
        },
        q: { m: 'het lichtblauw in de vleugel' },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'flank',
        p: [400, 520],
        z: [410, 510, 2.1],
        vak: [[404, 514, 150, 44]],
        t: {
          m: ['Kastanjebruine flank', 'Tussen het wit van de borst en de staart.'],
          v: ['Gevlekte flank', 'Elke veer heeft een lichte rand.'],
          j: ['Gele flank', 'Onder de donkere rug.']
        },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'staart',
        p: [676, 470],
        z: [660, 470, 2.6],
        vak: [[672, 476, 54, 46]],
        t: {
          m: ['Zwart achterwerk', 'Met een witte vlek ervoor.'],
          v: ['Bruine staart', 'Met lichte randen.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('slobeend', ['tik m 0', 'kleed v', 'tik m 4', 'kop j', 'tik m 3', 'kleed j', 'kop v', 'tik v 0'])
  },
  wintertaling: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Kastanjebruin met een groene oogvlek', v: 'Bruin, met een klein snaveltje', j: 'Donzig, met een streep door het oog' },
    heel: {
      m: ['Man', 'Grijs lijf, bonte kop. In de zomer lijkt hij op een vrouwtje.'],
      v: ['Vrouw', 'Klein en bruin gevlekt.'],
      j: ['Kuiken', "Komt uit het ei met een gewicht van zo'n 15 gram."]
    },
    uit: [210, 230, 320],
    uitk: { j: [265, 310, 260] },
    d: [
      {
        n: 'snavel',
        p: [118, 272],
        z: [125, 275, 2.6],
        vak: [[134, 266, 46, 30]],
        t: {
          m: ['Klein, donker snaveltje', 'Veel kleiner dan bij andere eenden.'],
          v: ['Klein snaveltje', 'Donker, met een lichtere voet.'],
          j: ['Piepklein snaveltje', 'Daarmee pikt het zelf insecten van het water.']
        },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'kop',
        p: [250, 186],
        z: [230, 215, 2.6],
        vak: [[238, 206, 66, 50]],
        t: {
          m: ['Groene oogvlek', 'Met een dun, geel lijntje eromheen.'],
          v: ['Bruine kop', 'Met een donkere kruin en oogstreep.'],
          j: ['Streep door het oog', 'Donkerbruin op geel dons.']
        },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'borst',
        p: [196, 440],
        z: [215, 430, 2.2],
        vak: [[204, 440, 58, 90]],
        t: {
          m: ['Gevlekte borst', 'Roomkleurig met donkere stippen.'],
          v: ['Gevlekte borst', 'Bruin met lichte randjes.'],
          j: ['Gele borst', 'Zacht dons.']
        },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'vleugel',
        p: [540, 412],
        z: [450, 430, 2],
        vak: [[540, 416, 52, 36]],
        t: {
          m: ['Groene spiegel', 'Met een witte streep eronder.'],
          v: ['Groene spiegel', 'Een glanzend vlak in de vleugel.'],
          j: ['Gele vlekken op de rug', 'De vleugels groeien later.']
        },
        q: { m: 'de groene spiegel', v: 'de groene spiegel' },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'flank',
        p: [400, 520],
        z: [410, 510, 2.1],
        vak: [[404, 514, 150, 44]],
        t: {
          m: ['Grijze flank', 'Van dichtbij zie je fijne golflijntjes.'],
          v: ['Gevlekte flank', 'Elke veer heeft een lichte rand.'],
          j: ['Gele flank', 'Onder de donkere rug.']
        },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'staart',
        p: [662, 486],
        z: [660, 470, 2.6],
        vak: [[658, 486, 56, 42]],
        t: {
          m: ['Gele driehoek', 'Aan elke kant van de staart, met zwart eromheen.'],
          v: ['Licht streepje', 'Naast de staart. Daaraan herken je haar.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { m: 'de gele driehoek', v: 'het lichte streepje', j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('wintertaling', ['tik m 1', 'kleed v', 'tik m 5', 'kop j', 'tik v 3', 'kleed j', 'kop v', 'tik m 0'])
  },
  steltkluut: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Rechte, naalddunne snavel', v: 'Witte kop en een rood oog', j: 'Bruinige kruin' },
    heel: { m: ['Man', 'Zwarte rug met een groene glans.'], v: ['Vrouw', 'Bruinere rug.'], j: ['Jonge vogel', 'Bruine rug met lichte randen.'] },
    uit: [290, 144, 282],
    d: [
      {
        n: 'snavel',
        p: [186, 152],
        z: [215, 135, 2.9],
        vak: [[212, 140, 68, 34]],
        t: {
          m: ['Naalddunne snavel', 'Kaarsrecht. Bij een kluut krult hij omhoog.'],
          v: ['Naalddunne snavel', 'Kaarsrecht. Bij een kluut krult hij omhoog.'],
          j: ['Naalddunne snavel', 'Kaarsrecht. Bij een kluut krult hij omhoog.']
        }
      },
      {
        n: 'kop',
        p: [318, 92],
        z: [305, 105, 3.2],
        vak: [[312, 100, 38, 36]],
        t: {
          m: ['Grijze kruin', 'De ene man heeft veel zwart op de kop, de andere niets.'],
          v: ['Witte kop', 'Soms zit er wat grijs of zwart op.'],
          j: ['Bruinige kruin', 'Met een vaag randje.']
        }
      },
      {
        n: 'borst',
        p: [312, 250],
        z: [325, 250, 2.6],
        vak: [[322, 250, 46, 72]],
        t: {
          m: ['Witte borst', 'Wit van de keel tot de staart.'],
          v: ['Witte borst', 'Wit van de keel tot de staart.'],
          j: ['Witte borst', 'Wit van de keel tot de staart.']
        }
      },
      {
        n: 'vleugel',
        p: [462, 224],
        z: [470, 230, 2.3],
        vak: [[470, 230, 112, 56]],
        t: {
          m: ['Zwarte rug en vleugel', 'In de zon glanst het groen.'],
          v: ['Bruine rug', 'De vleugels zelf zijn zwarter.'],
          j: ['Bruine rug', 'Elke veer heeft een lichte rand.']
        }
      },
      {
        n: 'staart',
        p: [654, 326],
        z: [620, 310, 2.9],
        vak: [[640, 320, 40, 32]],
        t: {
          m: ['Witte staart', 'In de vlucht loopt het wit door als een punt over de rug.'],
          v: ['Witte staart', 'In de vlucht loopt het wit door als een punt over de rug.'],
          j: ['Witte staart', 'In de vlucht loopt het wit door als een punt over de rug.']
        }
      },
      {
        n: 'poten',
        p: [430, 480],
        z: [455, 510, 1.8],
        vak: [[452, 520, 62, 170]],
        t: {
          m: ['Heel lange, roze poten', 'In de vlucht steken ze ver achter hem uit.'],
          v: ['Heel lange, roze poten', 'In de vlucht steken ze ver achter haar uit.'],
          j: ['Heel lange, bleke poten', 'Later worden ze feller roze.']
        }
      }
    ],
    les: () => plaatRij('steltkluut', ['tik m 5', 'kleed v', 'tik m 0', 'kop j', 'tik v 3', 'kleed j', 'kop m', 'tik m 3'])
  },
  casarca: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Lichte kop en een zwarte halsring', v: 'Bijna wit gezicht', j: 'Zwart-wit dons' },
    heel: {
      m: ['Man in de broedtijd', 'Oranjebruin met een zwarte halsring.'],
      v: ['Vrouw', 'Zonder halsring en met een witter gezicht.'],
      j: ['Kuiken', 'Zwart met wit, heel anders dan de ouders.']
    },
    uit: [215, 215, 340],
    uitk: { j: [255, 310, 270] },
    d: [
      {
        n: 'snavel',
        p: [116, 250],
        z: [150, 240, 2.8],
        vak: [[138, 240, 50, 36]],
        t: {
          m: ['Zwarte snavel', 'Hij eet planten en kleine waterdieren.'],
          v: ['Zwarte snavel', 'Ze eet planten en kleine waterdieren.'],
          j: ['Grijs snaveltje', 'Later wordt het zwart.']
        },
        bij: { j: { p: [158, 352], z: [200, 330, 3], vak: [[186, 346, 48, 28]] } }
      },
      {
        n: 'kop',
        p: [256, 146],
        z: [235, 175, 2.6],
        vak: [[236, 170, 70, 56]],
        t: {
          m: ['Lichte kop', 'Lichter dan het lijf.'],
          v: ['Bijna wit gezicht', 'Lichter dan bij de man.'],
          j: ['Zwart kapje', 'Met een wit gezicht.']
        },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'hals',
        p: [250, 338],
        z: [250, 325, 2.8],
        vak: [[252, 338, 66, 24]],
        t: { m: ['Zwarte halsring', 'Alleen in de broedtijd.'], v: ['Geen halsring', 'Zo herken je haar.'], j: ['Witte hals', 'Zacht dons.'] },
        q: { v: 'de plek zonder halsring' },
        bij: { j: { p: [262, 410], z: [270, 400, 2.8], vak: [[272, 410, 48, 34]] } }
      },
      {
        n: 'vleugel',
        p: [440, 430],
        z: [450, 425, 2],
        vak: [[456, 424, 150, 42]],
        t: {
          m: ['Oranjebruine vleugel', 'In de vlucht zie je een groot, wit vlak.'],
          v: ['Oranjebruine vleugel', 'In de vlucht zie je een groot, wit vlak.'],
          j: ['Witte vlekken op de rug', 'De vleugels groeien later.']
        },
        bij: { j: { p: [420, 444], z: [420, 450, 2.6], vak: [[430, 446, 80, 36]] } }
      },
      {
        n: 'borst',
        p: [210, 470],
        z: [230, 460, 2.1],
        vak: [[232, 480, 80, 70]],
        t: {
          m: ['Oranjebruine borst', 'Zo zie je hem al van ver.'],
          v: ['Oranjebruine borst', 'Zo zie je haar al van ver.'],
          j: ['Witte borst', 'Zacht dons.']
        },
        bij: { j: { p: [292, 520], z: [300, 500, 2.5], vak: [[290, 510, 60, 48]] } }
      },
      {
        n: 'staart',
        p: [700, 462],
        z: [680, 460, 2.6],
        vak: [[694, 470, 66, 54]],
        t: {
          m: ['Zwarte staart', 'Ook de vleugelpunten zijn zwart.'],
          v: ['Zwarte staart', 'Ook de vleugelpunten zijn zwart.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { j: 'de plek van de staart' },
        bij: { j: { p: [528, 500], z: [505, 490, 2.8], vak: [[520, 492, 44, 44]] } }
      }
    ],
    les: () => plaatRij('casarca', ['tik m 2', 'kleed v', 'tik m 5', 'kop j', 'tik v 1', 'kleed j', 'kop m', 'tik m 3'])
  },
  buizerd: {
    kl: { m: 'Donker', w: 'Licht', j: 'Jong' },
    kop: { m: 'Bruine kop met een donker oog', w: 'Lichte kop met bruine strepen', j: 'Lichter oog dan een volwassen vogel' },
    heel: {
      m: ['Donkere buizerd', 'Buizerds verschillen veel van kleur. Man en vrouw zien er hetzelfde uit.'],
      w: ['Lichte buizerd', 'Dezelfde soort, maar bijna wit van onder.'],
      j: ['Jonge vogel', 'Strepen in de lengte op de borst.']
    },
    uit: [266, 146, 300],
    d: [
      {
        n: 'snavel',
        p: [192, 146],
        z: [215, 142, 3.2],
        vak: [[206, 136, 34, 32]],
        t: {
          m: ['Haaksnavel', 'Met een gele washuid rond de neusgaten.'],
          w: ['Haaksnavel', 'Met een gele washuid rond de neusgaten.'],
          j: ['Haaksnavel', 'Met een gele washuid rond de neusgaten.']
        }
      },
      {
        n: 'kop',
        p: [290, 86],
        z: [270, 120, 2.6],
        vak: [[282, 104, 54, 42]],
        t: {
          m: ['Bruine kop', 'Rond en vrij klein.'],
          w: ['Lichte kop', 'Met fijne, bruine strepen.'],
          j: ['Bruine kop', 'Het oog is lichter dan bij een volwassen vogel.']
        }
      },
      {
        n: 'borst',
        p: [256, 346],
        z: [270, 350, 2],
        vak: [[262, 370, 56, 90]],
        t: {
          m: ['Lichte borstband', 'Een lichte band tussen donker bruin. Zo herken je veel buizerds.'],
          w: ['Witte borst', 'Met een paar bruine vlekken.'],
          j: ['Gestreepte borst', 'De strepen lopen omlaag, niet opzij.']
        }
      },
      {
        n: 'vleugel',
        p: [430, 300],
        z: [430, 310, 1.9],
        vak: [[430, 310, 84, 120]],
        t: {
          m: ['Brede, bruine vleugel', 'Vaak houdt hij ze in een ondiepe V.'],
          w: ['Bonte vleugel', 'Met lichte veren ertussen.'],
          j: ['Bruine vleugel', 'Elke veer heeft een lichte rand.']
        }
      },
      {
        n: 'staart',
        p: [620, 640],
        z: [600, 620, 2.4],
        vak: [[614, 630, 54, 70]],
        t: {
          m: ['Korte, brede staart', 'Met acht tot tien smalle bandjes.'],
          w: ['Korte, brede staart', 'Met acht tot tien smalle bandjes.'],
          j: ['Korte, brede staart', 'Met smalle bandjes tot aan de punt.']
        }
      },
      {
        n: 'poten',
        p: [356, 634],
        z: [380, 630, 2.4],
        vak: [[384, 636, 76, 44]],
        t: { m: ['Gele poten', 'Kort en stevig.'], w: ['Gele poten', 'Kort en stevig.'], j: ['Gele poten', 'Kort en stevig.'] }
      }
    ],
    les: () => plaatRij('buizerd', ['tik m 2', 'kleed w', 'tik m 4', 'kop j', 'tik j 2', 'kleed j', 'kop m', 'tik m 0'])
  },
  torenvalk: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Blauwgrijze kop', v: 'Bruine kop met donkere streepjes', j: 'Bruine kop met een bleke washuid' },
    heel: {
      m: ['Man', 'Blauwgrijze kop en staart, roestbruine rug.'],
      v: ['Vrouw', 'Bruine kop en overal donkere bandjes.'],
      j: ['Jonge vogel', 'Lijkt op een vrouwtje, met bredere strepen op de borst.']
    },
    uit: [272, 146, 290],
    d: [
      {
        n: 'snavel',
        p: [208, 150],
        z: [225, 140, 3.4],
        vak: [[214, 138, 28, 30]],
        t: {
          m: ['Korte haaksnavel', 'Met een gele voet.'],
          v: ['Korte haaksnavel', 'Met een gele voet.'],
          j: ['Korte haaksnavel', 'De voet is bleker dan bij oudere vogels.']
        }
      },
      {
        n: 'kop',
        p: [296, 92],
        z: [275, 120, 2.8],
        vak: [[284, 106, 50, 42]],
        t: {
          m: ['Blauwgrijze kop', 'Met een donkere streep onder het oog.'],
          v: ['Bruine kop', 'Met donkere streepjes en een vage baardstreep.'],
          j: ['Bruine kop', 'Met donkere streepjes en een vage baardstreep.']
        }
      },
      {
        n: 'borst',
        p: [270, 330],
        z: [285, 330, 2.1],
        vak: [[276, 340, 50, 110]],
        t: {
          m: ['Gevlekte borst', 'Zwarte druppels op beige.'],
          v: ['Gevlekte borst', 'Zwarte druppels op beige.'],
          j: ['Gestreepte borst', 'De vlekken zijn breder en langer.']
        }
      },
      {
        n: 'vleugel',
        p: [410, 290],
        z: [410, 300, 2],
        vak: [[410, 300, 74, 120]],
        t: {
          m: ['Roestbruine rug', 'Met zwarte vlekken als driehoekjes.'],
          v: ['Gebandeerde rug', 'Donkere bandjes op roestbruin.'],
          j: ['Gebandeerde rug', 'Donkere bandjes en lichte randjes.']
        }
      },
      {
        n: 'staart',
        p: [622, 682],
        z: [600, 650, 2.3],
        vak: [[610, 664, 46, 76]],
        t: {
          m: ['Blauwgrijze staart', 'Met een brede, zwarte band aan het eind.'],
          v: ['Bruine staart', 'Met veel smalle bandjes.'],
          j: ['Bruine staart', 'Met veel smalle bandjes.']
        }
      },
      {
        n: 'poten',
        p: [344, 604],
        z: [365, 600, 2.6],
        vak: [[366, 606, 66, 46]],
        t: { m: ['Gele poten', 'Met zwarte nagels.'], v: ['Gele poten', 'Met zwarte nagels.'], j: ['Gele poten', 'Met zwarte nagels.'] }
      }
    ],
    les: () => plaatRij('torenvalk', ['tik m 3', 'kleed v', 'tik m 4', 'kop v', 'tik v 3', 'kleed j', 'kop m', 'tik m 1'])
  },
  sperwer: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Oranje wang en een oranje oog', v: 'Witte wenkbrauw en een geel oog', j: 'Bruine kop met een lichtgeel oog' },
    heel: {
      m: ['Man', 'Klein, blauwgrijs en oranje.'],
      v: ['Vrouw', 'Veel groter en grijsbruin.'],
      j: ['Jonge vogel', 'Bruin, met grove banden op de borst.']
    },
    uit: [270, 150, 280],
    d: [
      {
        n: 'snavel',
        p: [206, 152],
        z: [225, 146, 3.4],
        vak: [[216, 140, 28, 28]],
        t: {
          m: ['Kleine haaksnavel', 'Om veren mee te plukken. Doden doet hij met zijn poten.'],
          v: ['Kleine haaksnavel', 'Om veren mee te plukken. Doden doet ze met haar poten.'],
          j: ['Kleine haaksnavel', 'Om veren mee te plukken.']
        }
      },
      {
        n: 'kop',
        p: [296, 108],
        z: [275, 130, 2.9],
        vak: [[286, 122, 46, 40]],
        t: {
          m: ['Oranje wang', 'Onder een blauwgrijze kap.'],
          v: ['Witte wenkbrauw', 'Een smal streepje boven een geel oog.'],
          j: ['Bruine kop', 'Met een lichte wenkbrauw en een lichtgeel oog.']
        }
      },
      {
        n: 'borst',
        p: [276, 340],
        z: [285, 340, 2.1],
        vak: [[282, 350, 50, 110]],
        t: {
          m: ['Oranje bandjes', 'Dwars over borst en buik.'],
          v: ['Grijze bandjes', 'Dwars over borst en buik.'],
          j: ['Grove, bruine banden', 'Veel breder dan bij oudere vogels.']
        }
      },
      {
        n: 'vleugel',
        p: [400, 290],
        z: [405, 300, 2],
        vak: [[404, 300, 74, 112]],
        t: {
          m: ['Blauwgrijze vleugel', 'Kort en stomp. Handig tussen de bomen.'],
          v: ['Grijsbruine vleugel', 'Kort en stomp. Handig tussen de bomen.'],
          j: ['Bruine vleugel', 'Met roestbruine randjes.']
        }
      },
      {
        n: 'staart',
        p: [602, 650],
        z: [585, 630, 2.3],
        vak: [[592, 640, 52, 76]],
        t: {
          m: ['Lange staart', 'Met vier of vijf donkere banden.'],
          v: ['Lange staart', 'Met vier of vijf donkere banden.'],
          j: ['Lange staart', 'Met vier of vijf donkere banden.']
        }
      },
      {
        n: 'poten',
        p: [338, 596],
        z: [365, 600, 2.6],
        vak: [[366, 602, 66, 46]],
        t: {
          m: ['Dunne, lange poten', 'Geel, met lange tenen.'],
          v: ['Dunne, lange poten', 'Geel, met lange tenen.'],
          j: ['Dunne, lange poten', 'Geel, met lange tenen.']
        }
      }
    ],
    les: () => plaatRij('sperwer', ['tik m 2', 'kleed v', 'tik m 4', 'kop j', 'tik v 1', 'kleed j', 'kop v', 'tik m 1'])
  },
  slechtvalk: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donkere kap met een baardstreep', j: 'Bruine kap en een blauwgrijze oogring' },
    heel: {
      m: ['Volwassen vogel', 'Man en vrouw lijken op elkaar. Zij is een stuk groter.'],
      j: ['Jonge vogel', 'Bruin, met strepen in de lengte.']
    },
    uit: [272, 146, 300],
    d: [
      {
        n: 'snavel',
        p: [202, 150],
        z: [225, 140, 3.3],
        vak: [[212, 138, 32, 32]],
        t: {
          m: ['Haaksnavel met een tandje', 'Daarmee bijt hij een prooi in de nek.'],
          j: ['Haaksnavel met een tandje', 'De voet is nog blauwgrijs.']
        }
      },
      {
        n: 'kop',
        p: [300, 92],
        z: [275, 125, 2.6],
        vak: [[286, 112, 56, 50]],
        t: { m: ['Donkere kap', 'Met een brede baardstreep onder het oog.'], j: ['Bruine kap', 'Met een brede baardstreep onder het oog.'] }
      },
      {
        n: 'borst',
        p: [262, 360],
        z: [280, 360, 2],
        vak: [[272, 370, 60, 110]],
        t: { m: ['Gebandeerde buik', 'Fijne, donkere bandjes op wit.'], j: ['Gestreepte borst', 'De strepen lopen omlaag.'] }
      },
      {
        n: 'vleugel',
        p: [424, 300],
        z: [424, 310, 1.9],
        vak: [[424, 310, 80, 120]],
        t: { m: ['Leigrijze rug', 'Met donkere bandjes.'], j: ['Bruine rug', 'Met lichte randjes.'] }
      },
      {
        n: 'staart',
        p: [612, 682],
        z: [590, 650, 2.3],
        vak: [[598, 660, 48, 74]],
        t: { m: ['Korte staart', 'De vleugels reiken bijna tot de punt.'], j: ['Korte staart', 'Bruin, met smalle bandjes.'] }
      },
      {
        n: 'poten',
        p: [348, 622],
        z: [375, 630, 2.4],
        vak: [[378, 634, 74, 44]],
        t: { m: ['Gele, sterke poten', 'Daarmee slaat hij een prooi in volle vlucht.'], j: ['Bleke poten', 'Later worden ze felgeel.'] }
      }
    ],
    les: () => plaatRij('slechtvalk', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 2'])
  },
  visarend: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Witte kop met een donkere oogstreep', v: 'Dezelfde kop als de man', j: 'Oranje oog' },
    heel: {
      m: ['Man', 'Bruin van boven, wit van onder.'],
      v: ['Vrouw', 'Meer vlekken op de borst.'],
      j: ['Jonge vogel', 'Lichte randen langs elke veer.']
    },
    uit: [262, 146, 300],
    d: [
      {
        n: 'snavel',
        p: [184, 152],
        z: [210, 144, 3.2],
        vak: [[198, 138, 36, 34]],
        t: {
          m: ['Zwarte haaksnavel', 'Om vis in stukjes te trekken.'],
          v: ['Zwarte haaksnavel', 'Om vis in stukjes te trekken.'],
          j: ['Zwarte haaksnavel', 'Om vis in stukjes te trekken.']
        }
      },
      {
        n: 'kop',
        p: [300, 126],
        z: [285, 130, 2.7],
        vak: [[300, 136, 64, 42]],
        t: {
          m: ['Donkere oogstreep', 'Van zijn oog tot in de nek.'],
          v: ['Donkere oogstreep', 'Van haar oog tot in de nek.'],
          j: ['Donkere oogstreep', 'Van zijn oog tot in de nek.']
        },
        q: { m: 'de oogstreep', v: 'de oogstreep', j: 'de oogstreep' }
      },
      {
        n: 'borst',
        p: [258, 262],
        z: [270, 270, 2.3],
        vak: [[262, 266, 48, 52]],
        t: {
          m: ['Bijna witte borst', 'Vlekken zijn er nauwelijks.'],
          v: ['Gevlekte borst', 'Een duidelijke, bruine band.'],
          j: ['Beige borst', 'Met een paar bruine vlekken.']
        }
      },
      {
        n: 'vleugel',
        p: [424, 310],
        z: [424, 320, 1.9],
        vak: [[424, 316, 80, 120]],
        t: {
          m: ['Donkerbruine vleugel', 'Lang en smal, met een knik in de vlucht.'],
          v: ['Donkerbruine vleugel', 'Lang en smal, met een knik in de vlucht.'],
          j: ['Geschubde vleugel', 'Elke veer heeft een lichte rand.']
        }
      },
      {
        n: 'staart',
        p: [602, 672],
        z: [580, 640, 2.4],
        vak: [[590, 650, 46, 66]],
        t: {
          m: ['Korte staart', 'Met smalle, donkere bandjes.'],
          v: ['Korte staart', 'Met smalle, donkere bandjes.'],
          j: ['Korte staart', 'Met smalle, donkere bandjes.']
        }
      },
      {
        n: 'poten',
        p: [336, 622],
        z: [365, 630, 2.4],
        vak: [[366, 630, 78, 46]],
        t: {
          m: ['Blauwgrijze poten', 'Met stekeltjes onder de tenen, tegen gladde vis.'],
          v: ['Blauwgrijze poten', 'Met stekeltjes onder de tenen, tegen gladde vis.'],
          j: ['Blauwgrijze poten', 'Met stekeltjes onder de tenen, tegen gladde vis.']
        }
      }
    ],
    les: () => plaatRij('visarend', ['tik m 1', 'kleed v', 'tik m 5', 'kop j', 'tik j 3', 'kleed j', 'kop v', 'tik v 2'])
  },
  kerkuil: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Wit hart met donkere ogen', v: 'Wit hart met een warme rand', j: 'Het hart zie je al in het dons' },
    heel: {
      m: ['Man', 'Van onder bijna wit, met een paar stippen.'],
      v: ['Vrouw', 'Vaak goudgeel op de borst, met meer stippen.'],
      j: ['Kuiken', 'Helemaal in wit dons.']
    },
    uit: [285, 196, 300],
    d: [
      {
        n: 'ogen',
        p: [243, 193],
        z: [262, 196, 3.2],
        vak: [
          [243, 193, 30, 28],
          [328, 193, 30, 28]
        ],
        t: {
          m: ['Donkere ogen', 'Ze staan recht naar voren.'],
          v: ['Donkere ogen', 'Ze staan recht naar voren.'],
          j: ['Donkere ogen', 'Klein en rond in het witte dons.']
        },
        bij: {
          j: {
            p: [248, 249],
            z: [270, 254, 3.3],
            vak: [
              [248, 249, 26, 24],
              [320, 249, 26, 24]
            ]
          }
        }
      },
      {
        n: 'gezicht',
        p: [352, 134],
        z: [290, 190, 2.3],
        vak: [[286, 196, 112, 104]],
        t: {
          m: ['Hartvormig gezicht', 'De stijve veren vangen geluid op, net als een schotel.'],
          v: ['Hartvormig gezicht', 'De stijve veren vangen geluid op, net als een schotel.'],
          j: ['Hartvormig gezicht', 'Al snel te zien in het dons.']
        },
        bij: { j: { p: [352, 190], z: [290, 250, 2.4], vak: [[286, 260, 96, 92]] } }
      },
      {
        n: 'borst',
        p: [270, 400],
        z: [285, 400, 2],
        vak: [[280, 410, 76, 120]],
        t: {
          m: ['Bijna witte borst', 'Met kleine, donkere stippen.'],
          v: ['Goudgele borst', 'Met veel donkere stippen.'],
          j: ['Wit dons', 'Zacht en warm.']
        },
        bij: { j: { p: [270, 440], z: [285, 440, 2], vak: [[280, 450, 76, 92]] } }
      },
      {
        n: 'vleugel',
        p: [440, 350],
        z: [440, 370, 1.9],
        vak: [[440, 370, 70, 120]],
        t: {
          m: ['Goud met grijs', 'Met witte pareltjes op de veren.'],
          v: ['Goud met grijs', 'Met witte pareltjes op de veren.'],
          j: ['Nog geen slagpennen', 'Die groeien onder het dons.']
        },
        bij: { j: { p: [430, 440], z: [410, 440, 2], vak: [[414, 440, 60, 90]] } }
      },
      {
        n: 'staart',
        p: [544, 712],
        z: [530, 680, 2.4],
        vak: [[540, 690, 40, 60]],
        t: {
          m: ['Korte staart', 'Met een paar smalle banden.'],
          v: ['Korte staart', 'Met een paar smalle banden.'],
          j: ['Nog geen staart', 'Die groeit later.']
        },
        bij: { j: { p: [452, 630], z: [430, 610, 2.4], vak: [[440, 620, 46, 46]] } }
      },
      {
        n: 'poten',
        p: [276, 630],
        z: [310, 620, 2.5],
        vak: [[318, 620, 76, 46]],
        t: {
          m: ['Lange poten', 'Handig in hoog gras. Ze hebben veren tot bijna aan de tenen.'],
          v: ['Lange poten', 'Handig in hoog gras. Ze hebben veren tot bijna aan de tenen.'],
          j: ['Scherpe nagels', 'Je ziet alleen de tenen onder het dons.']
        }
      }
    ],
    les: () => plaatRij('kerkuil', ['tik m 1', 'kleed v', 'tik v 2', 'kop j', 'tik m 3', 'kleed j', 'kop m', 'tik m 5'])
  },
  bosuil: {
    kl: { m: 'Bruin', w: 'Grijs', j: 'Jong' },
    kop: { m: 'Zwarte ogen in een bruin gezicht', w: 'Zwarte ogen in een grijs gezicht', j: 'Donzige kop met zwarte ogen' },
    heel: {
      m: ['Bruine bosuil', 'Man en vrouw lijken op elkaar. Zij is zwaarder.'],
      w: ['Grijze bosuil', 'Dezelfde soort, maar grijs in plaats van bruin.'],
      j: ['Jonge vogel', 'Zit al in de takken, maar kan nog niet vliegen.']
    },
    uit: [290, 196, 300],
    d: [
      {
        n: 'ogen',
        p: [243, 196],
        z: [262, 198, 3.2],
        vak: [
          [243, 196, 32, 30],
          [332, 196, 32, 30]
        ],
        t: {
          m: ['Zwarte ogen', 'Andere uilen hebben vaak gele of oranje ogen.'],
          w: ['Zwarte ogen', 'Andere uilen hebben vaak gele of oranje ogen.'],
          j: ['Zwarte ogen', 'Groot en rond in het lichte dons.']
        },
        bij: {
          j: {
            p: [244, 248],
            z: [268, 250, 3.3],
            vak: [
              [244, 248, 30, 28],
              [325, 248, 30, 28]
            ]
          }
        }
      },
      {
        n: 'gezicht',
        p: [356, 132],
        z: [290, 190, 2.3],
        vak: [[290, 196, 110, 86]],
        t: {
          m: ['Rond gezicht', 'Zonder oorpluimen, met lichte wenkbrauwen.'],
          w: ['Rond gezicht', 'Zonder oorpluimen, met lichte wenkbrauwen.'],
          j: ['Rond gezicht', 'Met een rand van dons.']
        },
        bij: { j: { p: [358, 186], z: [290, 240, 2.4], vak: [[286, 250, 96, 82]] } }
      },
      {
        n: 'borst',
        p: [270, 410],
        z: [290, 410, 2],
        vak: [[285, 410, 80, 130]],
        t: {
          m: ['Gestreepte borst', 'Elke streep heeft fijne zijtakjes, net als boomschors.'],
          w: ['Gestreepte borst', 'Elke streep heeft fijne zijtakjes, net als boomschors.'],
          j: ['Dons met bandjes', 'De bandjes lopen dwars.']
        },
        bij: { j: { p: [270, 430], z: [290, 430, 2], vak: [[285, 440, 80, 104]] } }
      },
      {
        n: 'vleugel',
        p: [446, 350],
        z: [440, 370, 1.9],
        vak: [[446, 370, 70, 120]],
        t: {
          m: ['Bruine vleugel', 'Met een rij witte vlekken op de schouder.'],
          w: ['Grijze vleugel', 'Met een rij witte vlekken op de schouder.'],
          j: ['Nog geen slagpennen', 'Hij klimt eerst door de takken.']
        },
        bij: { j: { p: [430, 440], z: [410, 440, 2], vak: [[414, 440, 60, 90]] } }
      },
      {
        n: 'staart',
        p: [548, 712],
        z: [530, 680, 2.4],
        vak: [[540, 690, 40, 60]],
        t: {
          m: ['Korte staart', 'Bruin, met donkere banden.'],
          w: ['Korte staart', 'Grijs, met donkere banden.'],
          j: ['Nog geen staart', 'Die groeit later.']
        },
        bij: { j: { p: [452, 620], z: [430, 600, 2.4], vak: [[440, 610, 46, 46]] } }
      },
      {
        n: 'poten',
        p: [278, 628],
        z: [320, 620, 2.5],
        vak: [[326, 620, 80, 46]],
        t: {
          m: ['Bevederde poten', 'Warm en stil.'],
          w: ['Bevederde poten', 'Warm en stil.'],
          j: ['Sterke tenen', 'Daarmee klimt hij door de boom.']
        }
      }
    ],
    les: () => plaatRij('bosuil', ['tik m 0', 'kleed w', 'tik m 2', 'kop j', 'tik m 3', 'kleed j', 'kop w', 'tik w 1'])
  },
  steenuil: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Gele ogen onder witte wenkbrauwen', j: 'Bleke ogen, geen stippen op de kruin' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zien er hetzelfde uit.'], j: ['Jonge vogel', 'Doffer, met zwakkere strepen.'] },
    uit: [290, 256, 270],
    d: [
      {
        n: 'ogen',
        p: [252, 254],
        z: [270, 256, 3.4],
        vak: [
          [252, 254, 28, 26],
          [334, 254, 28, 26]
        ],
        t: { m: ['Gele ogen', 'Fel en streng, door de witte wenkbrauwen.'], j: ['Bleekgele ogen', 'Later worden ze feller.'] }
      },
      {
        n: 'kruin',
        p: [312, 164],
        z: [295, 190, 2.8],
        vak: [[295, 176, 80, 28]],
        t: { m: ['Platte kop', 'Met kleine, witte stippen.'], j: ['Platte kop', 'De witte stippen komen later.'] }
      },
      {
        n: 'borst',
        p: [270, 430],
        z: [290, 430, 2.1],
        vak: [[286, 440, 70, 110]],
        t: { m: ['Bruine strepen', 'Op een bijna witte borst.'], j: ['Vage strepen', 'Op een bijna witte borst.'] }
      },
      {
        n: 'vleugel',
        p: [424, 370],
        z: [424, 390, 2.1],
        vak: [[424, 390, 56, 96]],
        t: { m: ['Witte vlekken', 'Als druppels op een bruine vleugel.'], j: ['Kleine vlekken', 'Doffer dan bij een volwassen vogel.'] }
      },
      {
        n: 'staart',
        p: [512, 680],
        z: [500, 650, 2.6],
        vak: [[510, 660, 34, 56]],
        t: { m: ['Korte staart', 'Met een paar lichte banden.'], j: ['Korte staart', 'Met een paar lichte banden.'] }
      },
      {
        n: 'poten',
        p: [286, 630],
        z: [320, 630, 2.6],
        vak: [[326, 630, 64, 46]],
        t: { m: ['Lange, witte poten', 'Hij kan er goed mee rennen.'], j: ['Lange, witte poten', 'Hij kan er goed mee rennen.'] }
      }
    ],
    les: () => plaatRij('steenuil', ['tik m 0', 'kleed j', 'tik m 3', 'kop j', 'tik m 5', 'kleed m', 'kop m', 'tik j 1'])
  },
  ransuil: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Oranje ogen en lange pluimen', j: 'Donker masker en korte pluimen' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw lijken veel op elkaar.'], j: ['Jonge vogel', 'Donzig, met een donker masker.'] },
    uit: [290, 210, 330],
    d: [
      {
        n: 'ogen',
        p: [248, 248],
        z: [270, 248, 3.2],
        vak: [
          [248, 248, 28, 26],
          [332, 248, 28, 26]
        ],
        t: { m: ['Oranje ogen', 'Een bosuil heeft zwarte ogen.'], j: ['Oranje ogen', 'Al fel in het donkere masker.'] },
        bij: {
          j: {
            p: [252, 292],
            z: [272, 292, 3.4],
            vak: [
              [254, 292, 26, 24],
              [324, 292, 26, 24]
            ]
          }
        }
      },
      {
        n: 'oorpluimen',
        p: [342, 110],
        z: [290, 140, 2.5],
        vak: [
          [232, 124, 30, 58],
          [342, 124, 30, 58]
        ],
        t: {
          m: ['Lange oorpluimen', 'Geen oren, maar veren. Hij kan ze opzetten en plat leggen.'],
          j: ['Korte pluimen', 'Die worden nog veel langer.']
        },
        bij: {
          j: {
            p: [354, 206],
            z: [300, 220, 2.8],
            vak: [
              [224, 212, 28, 32],
              [354, 212, 28, 32]
            ]
          }
        }
      },
      {
        n: 'borst',
        p: [262, 440],
        z: [280, 430, 2],
        vak: [[276, 430, 70, 120]],
        t: { m: ['Donkere strepen', 'Over de borst en de hele buik.'], j: ['Dons met bandjes', 'De bandjes lopen dwars.'] }
      },
      {
        n: 'vleugel',
        p: [424, 370],
        z: [424, 390, 1.9],
        vak: [[424, 390, 64, 110]],
        t: { m: ['Schors op zijn rug', 'Zo zie je hem bijna niet tegen een stam.'], j: ['Nog geen slagpennen', 'Hij klimt eerst door de takken.'] },
        bij: { j: { p: [420, 480], z: [400, 480, 2.1], vak: [[404, 480, 50, 80]] } }
      },
      {
        n: 'staart',
        p: [518, 712],
        z: [506, 680, 2.4],
        vak: [[512, 690, 38, 58]],
        t: { m: ['Smalle banden', 'Op een korte staart.'], j: ['Nog geen staart', 'Die groeit later.'] },
        bij: { j: { p: [430, 620], z: [410, 600, 2.4], vak: [[418, 608, 40, 40]] } }
      },
      {
        n: 'poten',
        p: [290, 640],
        z: [325, 634, 2.5],
        vak: [[326, 636, 70, 42]],
        t: { m: ['Bevederde poten', 'Tot aan de nagels.'], j: ['Scherpe nagels', 'Je ziet alleen de tenen onder het dons.'] }
      }
    ],
    les: () => plaatRij('ransuil', ['tik m 1', 'kleed j', 'tik m 0', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik m 3'])
  },
  oehoe: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grote, oranje ogen en zware pluimen', j: 'Oranje ogen in geelbruin dons' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw lijken op elkaar. Zij is zwaarder.'], j: ['Jonge vogel', 'Donzig, met al een stevige snavel.'] },
    uit: [290, 210, 330],
    d: [
      {
        n: 'ogen',
        p: [246, 248],
        z: [270, 248, 3.1],
        vak: [
          [246, 248, 32, 30],
          [336, 248, 32, 30]
        ],
        t: { m: ['Oranje ogen', 'Ze kunnen niet bewegen. Daarom draait hij zijn hele kop.'], j: ['Oranje ogen', 'Net zo fel als bij zijn ouders.'] },
        bij: {
          j: {
            p: [254, 294],
            z: [272, 294, 3.3],
            vak: [
              [256, 294, 28, 26],
              [326, 294, 28, 26]
            ]
          }
        }
      },
      {
        n: 'oorpluimen',
        p: [378, 120],
        z: [290, 140, 2.4],
        vak: [
          [200, 132, 36, 56],
          [378, 132, 36, 56]
        ],
        t: { m: ['Zware oorpluimen', 'Ze staan schuin naar buiten.'], j: ['Nog geen pluimen', 'Die groeien later.'] },
        bij: { j: { p: [350, 212], z: [300, 224, 2.8], vak: [[290, 206, 80, 30]] } }
      },
      {
        n: 'borst',
        p: [266, 430],
        z: [285, 430, 2],
        vak: [[284, 430, 80, 130]],
        t: { m: ['Brede, zwarte strepen', 'Met een witte vlek op de keel.'], j: ['Dons met bandjes', 'De bandjes lopen dwars.'] }
      },
      {
        n: 'vleugel',
        p: [440, 370],
        z: [440, 390, 1.9],
        vak: [[440, 390, 70, 120]],
        t: { m: ['Enorme vleugels', 'Van punt tot punt tot bijna 1,9 meter.'], j: ['Nog geen slagpennen', 'Die groeien onder het dons.'] },
        bij: { j: { p: [420, 480], z: [400, 480, 2.1], vak: [[404, 480, 50, 80]] } }
      },
      {
        n: 'staart',
        p: [532, 712],
        z: [520, 680, 2.4],
        vak: [[526, 690, 40, 58]],
        t: { m: ['Korte staart', 'Met brede, donkere banden.'], j: ['Nog geen staart', 'Die groeit later.'] },
        bij: { j: { p: [434, 620], z: [410, 600, 2.4], vak: [[420, 608, 40, 40]] } }
      },
      {
        n: 'poten',
        p: [280, 650],
        z: [320, 640, 2.4],
        vak: [[324, 644, 86, 46]],
        t: { m: ['Geweldige klauwen', 'Sterk genoeg voor een egel.'], j: ['Grote klauwen', 'Je ziet alleen de tenen onder het dons.'] }
      }
    ],
    les: () => plaatRij('oehoe', ['tik m 1', 'kleed j', 'tik m 0', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik m 5'])
  },
  knobbelzwaan: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Dikke knobbel boven de snavel', v: 'Kleine knobbel boven de snavel', j: 'Grijs dons en een donker snaveltje' },
    heel: {
      m: ['Man', 'Groter dan het vrouwtje, met een dikkere hals.'],
      v: ['Vrouw', 'Kleiner, met een kleinere knobbel.'],
      j: ['Kuiken', 'Grijs dons. Wit wordt hij pas later.']
    },
    uit: [230, 190, 330],
    uitk: { j: [250, 310, 270] },
    d: [
      {
        n: 'snavel',
        p: [140, 196],
        z: [165, 170, 3],
        vak: [[166, 170, 54, 48]],
        t: {
          m: ['Oranjerode snavel', 'Breed, om waterplanten mee af te breken.'],
          v: ['Oranje snavel', 'Breed, om waterplanten mee af te breken.'],
          j: ['Donkergrijze snavel', 'Oranje wordt hij pas later.']
        },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'knobbel',
        p: [210, 112],
        z: [215, 130, 3.3],
        vak: [[208, 118, 30, 28]],
        t: {
          m: ['Grote, zwarte knobbel', 'In de lente zwelt hij op.'],
          v: ['Kleine, zwarte knobbel', 'Zo herken je haar.'],
          j: ['Nog geen knobbel', 'Die groeit later.']
        },
        q: { j: 'de kop' },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'hals',
        p: [300, 240],
        z: [290, 250, 2.4],
        vak: [[288, 250, 54, 90]],
        t: {
          m: ['Lange hals', 'Meestal in een S, met een lichtgele waas.'],
          v: ['Lange hals', 'Meestal in een S, met een lichtgele waas.'],
          j: ['Korte hals', 'Die groeit nog flink.']
        },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'borst',
        p: [236, 440],
        z: [250, 440, 2],
        vak: [[236, 450, 56, 96]],
        t: {
          m: ['Witte borst', 'Dreigt hij, dan bolt hij zijn vleugels erboven.'],
          v: ['Witte borst', 'Zacht en dik.'],
          j: ['Grijze flank', 'Grijs dons houdt hem warm.']
        },
        q: { j: 'de flank' },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'vleugel',
        p: [500, 420],
        z: [500, 420, 1.9],
        vak: [[510, 416, 170, 60]],
        t: {
          m: ['Grote vleugels', 'Van punt tot punt tot 2,40 meter.'],
          v: ['Grote vleugels', 'Van punt tot punt tot 2,40 meter.'],
          j: ['Nog geen slagpennen', 'Die groeien later.']
        },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'staart',
        p: [762, 462],
        z: [730, 460, 2.6],
        vak: [[744, 462, 50, 44]],
        t: {
          m: ['Korte, spitse staart', 'Bij het grondelen steekt die omhoog.'],
          v: ['Korte, spitse staart', 'Bij het grondelen steekt die omhoog.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('knobbelzwaan', ['tik m 1', 'kleed v', 'tik m 2', 'kop j', 'tik v 1', 'kleed j', 'kop m', 'tik m 0'])
  },
  grauwegans: {
    kl: { m: 'Volwassen', j: 'Kuiken' },
    kop: { m: 'Effen kop met een dikke snavel', j: 'Geel dons met een olijfgroen kapje' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw lijken op elkaar.'], j: ['Kuiken', 'Geel met olijfgroen.'] },
    uit: [210, 190, 320],
    uitk: { j: [250, 310, 270] },
    d: [
      {
        n: 'snavel',
        p: [126, 176],
        z: [145, 165, 3],
        vak: [[142, 164, 62, 46]],
        t: { m: ['Dikke oranje snavel', 'Bij vogels uit het oosten is hij roze.'], j: ['Donker snaveltje', 'Later wordt het oranje of roze.'] },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'kop',
        p: [240, 112],
        z: [225, 135, 3],
        vak: [[230, 134, 56, 44]],
        t: { m: ['Effen, lichte kop', 'Met een oranje randje om het oog.'], j: ['Olijfgroen kapje', 'Met een geel gezicht.'] },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'hals',
        p: [246, 270],
        z: [250, 260, 2.5],
        vak: [[246, 256, 48, 80]],
        t: { m: ['Groeven in de hals', 'Zijn halsveren liggen in plooien.'], j: ['Gele hals', 'Zacht dons.'] },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'vleugel',
        p: [480, 410],
        z: [490, 420, 1.9],
        vak: [[500, 414, 170, 48]],
        t: {
          m: ['Bruine vleugel', 'Vliegt hij, dan zie je een lichtgrijs vlak aan de voorkant.'],
          j: ['Vlekken op de rug', 'De vleugels groeien later.']
        },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'flank',
        p: [400, 520],
        z: [410, 510, 2.1],
        vak: [[404, 514, 150, 44]],
        t: { m: ['Gevlekte buik', 'Met zwarte vlekjes. Jonge vogels hebben die nog niet.'], j: ['Gele flank', 'Onder de donkere rug.'] },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'staart',
        p: [700, 484],
        z: [690, 480, 2.6],
        vak: [[694, 484, 66, 54]],
        t: { m: ['Wit achterwerk', 'Met een grijze staart.'], j: ['Nog geen staart', 'De staartveren groeien later.'] },
        q: { j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('grauwegans', ['tik m 0', 'kleed j', 'tik m 4', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik m 5'])
  },
  nijlgans: {
    kl: { m: 'Volwassen', j: 'Kuiken' },
    kop: { m: 'Bruine vlek om het oog', j: 'Bruin kapje op een wit gezicht' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zien er hetzelfde uit.'], j: ['Kuiken', 'Bruin met wit.'] },
    uit: [210, 190, 320],
    uitk: { j: [250, 310, 270] },
    d: [
      {
        n: 'snavel',
        p: [126, 176],
        z: [145, 165, 3],
        vak: [[142, 164, 62, 46]],
        t: { m: ['Roze snavel', 'Met donkere randen.'], j: ['Donker snaveltje', 'Later wordt het roze.'] },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'kop',
        p: [244, 114],
        z: [225, 135, 3],
        vak: [[222, 134, 46, 38]],
        t: { m: ['Bruine oogvlek', 'Alsof hij een zonnebril draagt.'], j: ['Bruin kapje', 'Met een streep door het oog.'] },
        q: { m: 'de oogvlek' },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'hals',
        p: [254, 318],
        z: [250, 300, 2.6],
        vak: [[248, 318, 62, 30]],
        t: { m: ['Bruine halsring', 'Onder aan een lichte hals.'], j: ['Witte hals', 'Zacht dons.'] },
        q: { m: 'de halsring' },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'borst',
        p: [230, 474],
        z: [245, 460, 2.3],
        vak: [[230, 474, 46, 46]],
        t: { m: ['Vlek op de borst', 'Daaraan herken je hem van ver.'], j: ['Witte flank', 'Onder de bruine rug.'] },
        q: { m: 'de vlek op de borst', j: 'de flank' },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'vleugel',
        p: [480, 410],
        z: [490, 420, 1.9],
        vak: [[500, 418, 170, 50]],
        t: { m: ['Bonte vleugel', 'Wit, roestbruin en glanzend groen.'], j: ['Witte vlekken op de rug', 'De vleugels groeien later.'] },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'staart',
        p: [730, 452],
        z: [700, 470, 2.6],
        vak: [[712, 470, 70, 56]],
        t: { m: ['Zwarte staart', 'Met een beige vlak eronder.'], j: ['Nog geen staart', 'De staartveren groeien later.'] },
        q: { j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('nijlgans', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik m 0'])
  },
  kuifeend: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Lange kuif en een geel oog', v: 'Kort kuifje en een geel oog', j: 'Donkerbruin dons' },
    heel: {
      m: ['Man', 'Zwart met witte flanken.'],
      v: ['Vrouw', 'Donkerbruin, met lichtere flanken.'],
      j: ['Kuiken', 'Donkerbruin, met een vrij grote snavel.']
    },
    uit: [230, 240, 320],
    uitk: { j: [250, 310, 270] },
    d: [
      {
        n: 'snavel',
        p: [126, 272],
        z: [145, 262, 3],
        vak: [[138, 264, 50, 32]],
        t: {
          m: ['Blauwgrijze snavel', 'Met een zwarte punt.'],
          v: ['Grijze snavel', 'Met een zwarte punt.'],
          j: ['Vrij grote snavel', 'Donkergrijs.']
        },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'kop',
        p: [330, 226],
        z: [290, 225, 2.7],
        vak: [[318, 226, 40, 60]],
        t: {
          m: ['Lange kuif', 'Hij hangt als een staartje achter zijn kop.'],
          v: ['Kort kuifje', 'Kleiner dan bij de man.'],
          j: ['Donker kapje', 'De kuif groeit later.']
        },
        q: { m: 'de kuif', v: 'de kuif', j: 'de kop' },
        bij: {
          j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] },
          v: { p: [290, 204], z: [270, 220, 2.9], vak: [[286, 212, 32, 44]] }
        }
      },
      {
        n: 'borst',
        p: [196, 440],
        z: [215, 430, 2.2],
        vak: [[204, 440, 58, 90]],
        t: {
          m: ['Zwarte borst', 'Scherp afgesneden van het wit.'],
          v: ['Bruine borst', 'Iets donkerder dan de flank.'],
          j: ['Lichtere borst', 'Bruin dons.']
        },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'vleugel',
        p: [450, 424],
        z: [450, 430, 2],
        vak: [[456, 424, 150, 40]],
        t: {
          m: ['Zwarte vleugel', 'In de vlucht zie je een witte streep.'],
          v: ['Bruine vleugel', 'In de vlucht zie je een witte streep.'],
          j: ['Lichte vlekken op de rug', 'De vleugels groeien later.']
        },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'flank',
        p: [400, 520],
        z: [410, 510, 2.1],
        vak: [[404, 520, 160, 44]],
        t: {
          m: ['Spierwitte flank', 'Daaraan herken je hem al van ver.'],
          v: ['Lichtbruine flank', 'Lichter dan de rug.'],
          j: ['Lichtere flank', 'Onder de donkere rug.']
        },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'staart',
        p: [676, 470],
        z: [660, 470, 2.6],
        vak: [[672, 476, 54, 46]],
        t: {
          m: ['Zwart achterwerk', 'Met een korte staart.'],
          v: ['Bruine staart', 'Kort, vlak boven het water.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('kuifeend', ['tik m 1', 'kleed v', 'tik m 4', 'kop j', 'tik v 1', 'kleed j', 'kop v', 'tik m 0'])
  },
  aalscholver: {
    kl: { m: 'Broedkleed', w: 'Winterkleed', j: 'Jong' },
    kop: { m: 'Groen oog en witte veertjes in de nek', w: 'Groen oog en een lichte wang', j: 'Bruine kop met een dof oog' },
    heel: {
      m: ['In de broedtijd', 'Met een witte vlek op zijn dij.'],
      w: ['In de winter', 'Matter zwart, zonder witte dijvlek.'],
      j: ['Jonge vogel', 'Bruin, met een lichte buik.']
    },
    uit: [210, 150, 320],
    d: [
      {
        n: 'snavel',
        p: [84, 120],
        z: [130, 116, 2.6],
        vak: [[124, 114, 72, 30]],
        t: {
          m: ['Snavel met een haak', 'Zo glipt een vis niet weg.'],
          w: ['Snavel met een haak', 'Zo glipt een vis niet weg.'],
          j: ['Snavel met een haak', 'Zo glipt een vis niet weg.']
        }
      },
      {
        n: 'wang',
        p: [226, 146],
        z: [235, 125, 3],
        vak: [[216, 138, 40, 30]],
        t: {
          m: ['Witte wang', 'Met kale, gele huid bij de mondhoek.'],
          w: ['Lichte wang', 'Met kale, gele huid bij de mondhoek.'],
          j: ['Lichte wang', 'Met kale, gele huid bij de mondhoek.']
        }
      },
      {
        n: 'borst',
        p: [250, 370],
        z: [280, 370, 2],
        vak: [[258, 380, 56, 100]],
        t: {
          m: ['Zwarte borst', 'Met een blauwe glans in de zon.'],
          w: ['Zwarte borst', 'Matter dan in de broedtijd.'],
          j: ['Lichte borst', 'Beige, en wit op de buik.']
        }
      },
      {
        n: 'vleugel',
        p: [408, 350],
        z: [410, 370, 1.9],
        vak: [[404, 360, 66, 108]],
        t: {
          m: ['Bronzen vleugel', 'Elke veer heeft een zwarte rand.'],
          w: ['Bronzen vleugel', 'Elke veer heeft een zwarte rand.'],
          j: ['Bruine vleugel', 'Met donkere randen.']
        }
      },
      {
        n: 'dij',
        p: [396, 522],
        z: [390, 520, 2.6],
        vak: [[398, 524, 50, 46]],
        t: {
          m: ['Witte dijvlek', 'Alleen in de broedtijd.'],
          w: ['Geen witte vlek', 'Die komt pas weer in de broedtijd.'],
          j: ['Bruine dij', 'De witte vlek komt als hij volwassen is.']
        },
        q: { m: 'de witte dijvlek', w: 'de plek van de dijvlek' }
      },
      {
        n: 'poten',
        p: [318, 622],
        z: [350, 610, 2.6],
        vak: [[352, 618, 86, 34]],
        t: {
          m: ['Zwarte zwemvliezen', 'Hij zet zich met beide poten tegelijk af.'],
          w: ['Zwarte zwemvliezen', 'Hij zet zich met beide poten tegelijk af.'],
          j: ['Zwarte zwemvliezen', 'Hij zet zich met beide poten tegelijk af.']
        }
      }
    ],
    les: () => plaatRij('aalscholver', ['tik m 0', 'kleed w', 'tik m 4', 'kop j', 'tik m 1', 'kleed j', 'kop m', 'tik m 3'])
  },
  rietgors: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwarte kop met een witte kraag', v: 'Lichte wenkbrauw en een baardstreep', j: 'Lichte wenkbrauw en veel strepen' },
    heel: {
      m: ['Man in de zomer', 'In de winter is zijn kop bruin.'],
      v: ['Vrouw', 'Bruin met strepen.'],
      j: ['Jonge vogel', 'Geliger, met nog meer strepen.']
    },
    uit: [215, 160, 300],
    d: [
      {
        n: 'snavel',
        p: [122, 166],
        z: [155, 165, 3],
        vak: [[126, 166, 34, 28]],
        t: {
          m: ['Korte, dikke snavel', 'Goed om zaden mee te kraken.'],
          v: ['Korte, dikke snavel', 'Goed om zaden mee te kraken.'],
          j: ['Korte, dikke snavel', 'De mondhoek is nog geel.']
        }
      },
      {
        n: 'kop',
        p: [218, 106],
        z: [210, 140, 2.8],
        vak: [[212, 122, 70, 46]],
        t: {
          m: ['Pikzwarte kop', 'Alleen in het voorjaar en de zomer.'],
          v: ['Lichte wenkbrauw', 'Boven een bruine wang.'],
          j: ['Lichte wenkbrauw', 'Boven een bruine wang.']
        },
        q: { v: 'de wenkbrauw', j: 'de wenkbrauw' }
      },
      {
        n: 'kraag',
        p: [268, 216],
        z: [255, 215, 2.8],
        vak: [[270, 210, 42, 42]],
        t: {
          m: ['Witte kraag', 'Hij loopt door tot aan de snavel.'],
          v: ['Bruine nek', 'De witte kraag van de man heeft ze niet.'],
          j: ['Bruine nek', 'Een witte kraag heeft hij nog niet.']
        },
        q: { v: 'de nek', j: 'de nek' }
      },
      {
        n: 'bef',
        p: [176, 276],
        z: [190, 270, 2.6],
        vak: [[182, 270, 52, 56]],
        t: {
          m: ['Zwarte bef', 'Hij loopt van de snavel tot op de borst.'],
          v: ['Gestreepte borst', 'Donkere strepen op beige.'],
          j: ['Gestreepte borst', 'Met meer strepen dan bij het vrouwtje.']
        },
        q: { v: 'de borst', j: 'de borst' }
      },
      {
        n: 'vleugel',
        p: [350, 360],
        z: [360, 370, 2],
        vak: [[350, 360, 96, 96]],
        t: {
          m: ['Roestbruine vleugel', 'Zwarte veren met een lichte rand.'],
          v: ['Roestbruine vleugel', 'Zwarte veren met een lichte rand.'],
          j: ['Roestbruine vleugel', 'Zwarte veren met een lichte rand.']
        }
      },
      {
        n: 'staart',
        p: [614, 636],
        z: [590, 610, 2.4],
        vak: [[590, 610, 86, 80]],
        t: {
          m: ['Witte randen', 'Je ziet ze flitsen als hij wegvliegt.'],
          v: ['Witte randen', 'Je ziet ze flitsen als ze wegvliegt.'],
          j: ['Witte randen', 'Je ziet ze flitsen als hij wegvliegt.']
        }
      }
    ],
    les: () => plaatRij('rietgors', ['tik m 2', 'kleed v', 'tik m 5', 'kop j', 'tik v 1', 'kleed j', 'kop m', 'tik m 3'])
  },
  karekiet: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruine kop met een lange snavel', j: 'Warmbruine kop met een gele mondhoek' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zien er hetzelfde uit.'], j: ['Jonge vogel', 'Iets warmer bruin.'] },
    uit: [205, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [104, 166],
        z: [140, 165, 3],
        vak: [[122, 166, 46, 24]],
        t: { m: ['Lange, spitse snavel', 'Daarmee plukt hij insecten van het riet.'], j: ['Lange, spitse snavel', 'De mondhoek is nog geel.'] }
      },
      {
        n: 'kop',
        p: [220, 120],
        z: [210, 140, 2.9],
        vak: [[212, 132, 66, 44]],
        t: { m: ['Platte kop', 'Met een lichte ring om het oog.'], j: ['Platte kop', 'Met een lichte ring om het oog.'] }
      },
      {
        n: 'keel',
        p: [172, 226],
        z: [180, 220, 2.9],
        vak: [[172, 216, 38, 40]],
        t: { m: ['Witte keel', 'Die zie je goed als hij zingt.'], j: ['Witte keel', 'De rest van de onderkant is beige.'] }
      },
      {
        n: 'vleugel',
        p: [350, 360],
        z: [360, 370, 2],
        vak: [[350, 360, 96, 96]],
        t: { m: ['Effen bruine vleugel', 'Zonder strepen.'], j: ['Effen bruine vleugel', 'Zonder strepen.'] }
      },
      {
        n: 'stuit',
        p: [480, 464],
        z: [475, 460, 2.6],
        vak: [[474, 466, 40, 52]],
        t: { m: ['Warmbruine stuit', 'Roestiger dan de rug.'], j: ['Roestbruine stuit', 'Nog warmer dan bij een volwassen vogel.'] }
      },
      {
        n: 'staart',
        p: [612, 616],
        z: [590, 600, 2.4],
        vak: [[592, 596, 80, 76]],
        t: { m: ['Afgeronde staart', 'Bruin, zonder wit.'], j: ['Afgeronde staart', 'Bruin, zonder wit.'] }
      }
    ],
    les: () => plaatRij('karekiet', ['tik m 0', 'kleed j', 'tik m 4', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik m 5'])
  },
  fitis: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Gele wenkbrauw', j: 'Helgele keel en wenkbrauw' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zien er hetzelfde uit.'], j: ['Jong in de nazomer', 'Geel van onder.'] },
    uit: [215, 160, 300],
    d: [
      {
        n: 'snavel',
        p: [118, 166],
        z: [150, 165, 3],
        vak: [[126, 166, 34, 24]],
        t: { m: ['Fijn, licht snaveltje', 'Om kleine insecten mee te plukken.'], j: ['Fijn, licht snaveltje', 'De mondhoek is nog geel.'] }
      },
      {
        n: 'wenkbrauw',
        p: [230, 132],
        z: [215, 140, 3],
        vak: [[218, 132, 54, 24]],
        t: { m: ['Gele wenkbrauw', 'Duidelijker dan bij de tjiftjaf.'], j: ['Helgele wenkbrauw', 'Even geel als zijn keel.'] }
      },
      {
        n: 'borst',
        p: [182, 290],
        z: [200, 290, 2.5],
        vak: [[190, 296, 56, 80]],
        t: { m: ['Lichtgele borst', 'De buik is bijna wit.'], j: ['Helgele borst', 'Daaraan herken je hem in de nazomer.'] }
      },
      {
        n: 'vleugel',
        p: [400, 400],
        z: [390, 390, 2],
        vak: [[380, 390, 96, 106]],
        t: { m: ['Lange vleugel', 'Hij vliegt helemaal naar Afrika.'], j: ['Lange vleugel', 'Hij vliegt helemaal naar Afrika.'] }
      },
      {
        n: 'poten',
        p: [326, 556],
        z: [320, 560, 2.7],
        vak: [[320, 566, 64, 42]],
        t: { m: ['Lichte poten', 'Een tjiftjaf heeft donkere poten.'], j: ['Lichte poten', 'Een tjiftjaf heeft donkere poten.'] }
      },
      {
        n: 'staart',
        p: [610, 606],
        z: [580, 580, 2.4],
        vak: [[582, 578, 76, 74]],
        t: {
          m: ['Bruingroene staart', 'Een tjiftjaf wipt er steeds mee. Hij veel minder.'],
          j: ['Bruingroene staart', 'Een tjiftjaf wipt er steeds mee. Hij veel minder.']
        }
      }
    ],
    les: () => plaatRij('fitis', ['tik m 4', 'kleed j', 'tik m 1', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik m 2'])
  },
  kuifmees: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Hoge, spitse kuif', j: 'Korte kuif' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zien er hetzelfde uit.'], j: ['Jonge vogel', 'Met een kortere kuif.'] },
    uit: [215, 140, 320],
    d: [
      {
        n: 'kuif',
        p: [258, 62],
        z: [240, 90, 2.7],
        vak: [[244, 80, 68, 56]],
        t: { m: ['Spitse kuif', 'Zwarte veertjes met een witte rand.'], j: ['Korte kuif', 'Die groeit nog.'] }
      },
      {
        n: 'snavel',
        p: [122, 166],
        z: [150, 165, 3],
        vak: [[128, 166, 28, 24]],
        t: { m: ['Kort snaveltje', 'Hij hakt er een nestgat mee uit.'], j: ['Kort snaveltje', 'De mondhoek is nog geel.'] }
      },
      {
        n: 'oogstreep',
        p: [262, 166],
        z: [235, 170, 3],
        vak: [[232, 168, 46, 40]],
        t: {
          m: ['Zwarte boog', 'Hij loopt van de snavel door het oog, om de wang heen.'],
          j: ['Donkere boog', 'Hij loopt van de snavel door het oog, om de wang heen.']
        }
      },
      {
        n: 'bef',
        p: [184, 238],
        z: [190, 225, 2.9],
        vak: [[180, 226, 46, 34]],
        t: { m: ['Zwarte bef', 'Vandaar loopt een halsband naar de nek.'], j: ['Donkere bef', 'Doffer dan bij een volwassen vogel.'] }
      },
      {
        n: 'vleugel',
        p: [350, 360],
        z: [360, 370, 2],
        vak: [[350, 360, 96, 96]],
        t: { m: ['Bruine vleugel', 'Zonder witte streepjes.'], j: ['Bruine vleugel', 'Zonder witte streepjes.'] }
      },
      {
        n: 'flank',
        p: [270, 420],
        z: [270, 410, 2.3],
        vak: [[262, 410, 64, 60]],
        t: { m: ['Lichte buik', 'Aan de zijkant wat beige.'], j: ['Lichte buik', 'Aan de zijkant wat beige.'] }
      }
    ],
    les: () => plaatRij('kuifmees', ['tik m 0', 'kleed j', 'tik m 3', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik m 4'])
  },
  zwartemees: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte kop met witte wangen', j: 'Grijszwarte kop met gele wangen' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zien er hetzelfde uit.'], j: ['Jonge vogel', 'Met een gele waas.'] },
    uit: [220, 165, 310],
    d: [
      {
        n: 'kap',
        p: [204, 94],
        z: [210, 120, 2.9],
        vak: [[208, 104, 68, 34]],
        t: { m: ['Zwarte kap', 'Met een blauwe glans.'], j: ['Grijszwarte kap', 'Doffer dan bij een volwassen vogel.'] }
      },
      {
        n: 'wang',
        p: [222, 204],
        z: [220, 190, 3],
        vak: [[218, 200, 54, 36]],
        t: { m: ['Witte wang', 'Net als bij de koolmees.'], j: ['Lichtgele wang', 'Later wordt die wit.'] }
      },
      {
        n: 'nek',
        p: [314, 180],
        z: [300, 180, 3],
        vak: [[312, 178, 26, 48]],
        t: {
          m: ['Witte vlek in de nek', 'Zo groot heeft geen andere mees hier hem.'],
          j: ['Lichte vlek in de nek', 'Zo groot heeft geen andere mees hier hem.']
        }
      },
      {
        n: 'bef',
        p: [166, 280],
        z: [185, 260, 2.8],
        vak: [[166, 268, 40, 34]],
        t: { m: ['Zwarte bef', 'Kort en breed.'], j: ['Donkere bef', 'Kort en breed.'] }
      },
      {
        n: 'vleugel',
        p: [300, 314],
        z: [320, 330, 2.5],
        vak: [[300, 314, 60, 50]],
        t: {
          m: ['Twee witte streepjes', 'Rijtjes van witte puntjes op de vleugel.'],
          j: ['Twee lichte streepjes', 'Rijtjes van puntjes op de vleugel.']
        }
      },
      {
        n: 'buik',
        p: [240, 424],
        z: [250, 410, 2.3],
        vak: [[240, 410, 70, 70]],
        t: {
          m: ['Buik zonder streep', 'Een koolmees heeft er een zwarte streep.'],
          j: ['Buik zonder streep', 'Een koolmees heeft er een zwarte streep.']
        }
      }
    ],
    les: () => plaatRij('zwartemees', ['tik m 2', 'kleed j', 'tik m 4', 'kop j', 'tik m 5', 'kleed m', 'kop m', 'tik m 1'])
  },
  kokmeeuw: {
    kl: { m: 'Zomerkleed', w: 'Winterkleed', j: 'Jong' },
    kop: { m: 'Chocoladebruine kop', w: 'Witte kop met een donker vlekje', j: 'Vlekje achter het oog en een lichte snavel' },
    heel: { m: ['In de zomer', 'Met een bruine kop.'], w: ['In de winter', 'Met een witte kop.'], j: ['Jonge vogel', 'Met bruin op de vleugels.'] },
    uit: [205, 275, 290],
    d: [
      {
        n: 'snavel',
        p: [108, 298],
        z: [150, 285, 3],
        vak: [[134, 290, 46, 24]],
        t: { m: ['Donkerrode snavel', 'Slank en recht.'], w: ['Rode snavel', 'Met een zwarte punt.'], j: ['Bleke snavel', 'Met een zwarte punt.'] }
      },
      {
        n: 'kop',
        p: [226, 250],
        z: [215, 265, 3],
        vak: [[220, 268, 48, 56]],
        t: {
          m: ['Chocoladebruine kop', 'Van ver lijkt hij zwart.'],
          w: ['Vlekje achter het oog', 'Alsof hij een koptelefoon draagt.'],
          j: ['Vlekje achter het oog', 'Net als bij een grote kokmeeuw in de winter.']
        },
        q: { w: 'het vlekje', j: 'het vlekje' }
      },
      {
        n: 'borst',
        p: [230, 390],
        z: [250, 380, 2.4],
        vak: [[240, 388, 50, 70]],
        t: {
          m: ['Witte borst', 'Net als zijn hals en staart.'],
          w: ['Witte borst', 'Net als zijn hals en staart.'],
          j: ['Witte borst', 'Net als zijn hals.']
        }
      },
      {
        n: 'vleugel',
        p: [430, 376],
        z: [430, 380, 2],
        vak: [[430, 376, 130, 54]],
        t: {
          m: ['Lichtgrijze vleugel', 'In de vlucht zie je een witte voorrand.'],
          w: ['Lichtgrijze vleugel', 'In de vlucht zie je een witte voorrand.'],
          j: ['Bruine vlekken', 'Die verdwijnen als hij groter wordt.']
        }
      },
      {
        n: 'vleugelpunt',
        p: [664, 484],
        z: [640, 480, 2.5],
        vak: [[640, 482, 90, 36]],
        t: {
          m: ['Zwarte vleugelpunt', 'De rest van de vleugel is licht.'],
          w: ['Zwarte vleugelpunt', 'De rest van de vleugel is licht.'],
          j: ['Zwarte vleugelpunt', 'Op zijn staart zit een zwarte band.']
        }
      },
      {
        n: 'poten',
        p: [374, 560],
        z: [390, 550, 2.6],
        vak: [[400, 560, 66, 56]],
        t: { m: ['Rode poten', 'Met zwemvliezen.'], w: ['Rode poten', 'Lichter dan in de zomer.'], j: ['Bleke poten', 'Later worden ze rood.'] }
      }
    ],
    les: () => plaatRij('kokmeeuw', ['tik m 1', 'kleed w', 'tik w 1', 'kop j', 'tik m 4', 'kleed j', 'kop m', 'tik j 3'])
  },
  zilvermeeuw: {
    kl: { m: 'Zomerkleed', w: 'Winterkleed', j: 'Jong' },
    kop: { m: 'Witte kop en een gele snavel', w: 'Bruine streepjes op de kop', j: 'Bruine kop en een zwarte snavel' },
    heel: {
      m: ['In de zomer', 'Met een spierwitte kop.'],
      w: ['In de winter', 'Met streepjes op zijn kop.'],
      j: ['Jonge vogel', 'Helemaal bruin gevlekt.']
    },
    uit: [205, 265, 300],
    d: [
      {
        n: 'snavel',
        p: [112, 284],
        z: [140, 280, 3],
        vak: [[132, 282, 48, 30]],
        t: {
          m: ['Rode stip op de snavel', 'Jongen pikken ernaar als ze eten willen.'],
          w: ['Rode stip op de snavel', 'Jongen pikken ernaar als ze eten willen.'],
          j: ['Zwarte snavel', 'Geel wordt hij pas later.']
        }
      },
      {
        n: 'kop',
        p: [222, 232],
        z: [215, 255, 2.9],
        vak: [[212, 246, 52, 44]],
        t: {
          m: ['Witte kop', 'Met een lichtgeel oog.'],
          w: ['Streepjes op de kop', 'In het voorjaar zijn ze weg.'],
          j: ['Gevlekte kop', 'Met een donker oog.']
        }
      },
      {
        n: 'borst',
        p: [230, 386],
        z: [250, 380, 2.4],
        vak: [[240, 384, 50, 70]],
        t: {
          m: ['Witte borst', 'Van de hals tot de staart.'],
          w: ['Witte borst', 'Van de hals tot de staart.'],
          j: ['Gevlekte borst', 'Met bruine streepjes.']
        }
      },
      {
        n: 'vleugel',
        p: [430, 376],
        z: [430, 380, 2],
        vak: [[430, 376, 130, 54]],
        t: {
          m: ['Zilvergrijze vleugel', 'Daar komt zijn naam vandaan.'],
          w: ['Zilvergrijze vleugel', 'Daar komt zijn naam vandaan.'],
          j: ['Bruine vleugel', 'Elke veer heeft een lichte rand.']
        }
      },
      {
        n: 'vleugelpunt',
        p: [656, 484],
        z: [640, 480, 2.5],
        vak: [[630, 484, 90, 36]],
        t: {
          m: ['Zwarte vleugelpunt', 'Met witte vlekken.'],
          w: ['Zwarte vleugelpunt', 'Met witte vlekken.'],
          j: ['Donkere vleugelpunt', 'Zonder witte vlekken.']
        }
      },
      {
        n: 'poten',
        p: [374, 564],
        z: [390, 550, 2.6],
        vak: [[400, 560, 70, 56]],
        t: { m: ['Roze poten', 'Met zwemvliezen.'], w: ['Roze poten', 'Met zwemvliezen.'], j: ['Roze poten', 'Met zwemvliezen.'] }
      }
    ],
    les: () => plaatRij('zilvermeeuw', ['tik m 0', 'kleed w', 'tik m 4', 'kop j', 'tik m 5', 'kleed j', 'kop w', 'tik j 3'])
  },
  gierzwaluw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Roetbruine kop met een lichte keel', j: 'Wit rond de snavel' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zien er hetzelfde uit.'], j: ['Jonge vogel', 'Met lichte randjes aan de veren.'] },
    uit: [330, 165, 300],
    d: [
      {
        n: 'kop',
        p: [372, 92],
        z: [350, 130, 3],
        vak: [[354, 110, 62, 44]],
        t: { m: ['Grote ogen', 'Diep in de kop, tegen de wind.'], j: ['Wit gezicht', 'Een volwassen vogel is daar donker.'] }
      },
      {
        n: 'keel',
        p: [288, 164],
        z: [300, 160, 3],
        vak: [[300, 158, 38, 40]],
        t: { m: ['Lichte keel', 'Van ver zie je die niet.'], j: ['Witte keel', 'Lichter dan bij een volwassen vogel.'] }
      },
      {
        n: 'pootjes',
        p: [266, 396],
        z: [275, 390, 3],
        vak: [[266, 396, 42, 42]],
        t: { m: ['Heel korte pootjes', 'Goed om te hangen, niet om te lopen.'], j: ['Heel korte pootjes', 'Goed om te hangen, niet om te lopen.'] }
      },
      {
        n: 'vleugel',
        p: [384, 310],
        z: [380, 320, 2.3],
        vak: [[384, 316, 56, 100]],
        t: { m: ['Donkere vleugel', 'In de vlucht is hij krom als een sikkel.'], j: ['Randjes aan de veren', 'Zo herken je een jong.'] }
      },
      {
        n: 'vleugelpunt',
        p: [464, 606],
        z: [445, 590, 2.5],
        vak: [[446, 580, 46, 76]],
        t: { m: ['Lange vleugelpunt', 'Langer dan zijn staart.'], j: ['Lange vleugelpunt', 'Bijna klaar voor zijn eerste vlucht naar Afrika.'] }
      },
      {
        n: 'staart',
        p: [428, 700],
        z: [415, 660, 2.5],
        vak: [[412, 678, 42, 50]],
        t: { m: ['Korte vork', 'Ondiep, en vaak dichtgevouwen.'], j: ['Korte vork', 'Ondiep, en vaak dichtgevouwen.'] }
      }
    ],
    les: () => plaatRij('gierzwaluw', ['tik m 1', 'kleed j', 'tik m 4', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik j 0'])
  },
  huiszwaluw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Blauwe kop met een witte keel', j: 'Grijszwarte kop' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zien er hetzelfde uit.'], j: ['Jonge vogel', 'Doffer, zonder blauwe glans.'] },
    uit: [215, 165, 300],
    d: [
      {
        n: 'kop',
        p: [218, 110],
        z: [210, 140, 2.9],
        vak: [[212, 124, 64, 46]],
        t: { m: ['Blauwzwarte kop', 'Met een glans in de zon.'], j: ['Grijszwarte kop', 'De glans komt later.'] }
      },
      {
        n: 'keel',
        p: [168, 206],
        z: [185, 205, 2.9],
        vak: [[170, 210, 40, 42]],
        t: { m: ['Witte keel', 'Een boerenzwaluw heeft een rode.'], j: ['Witte keel', 'Een boerenzwaluw heeft een rode.'] }
      },
      {
        n: 'vleugel',
        p: [336, 350],
        z: [350, 360, 2.1],
        vak: [[336, 350, 86, 86]],
        t: { m: ['Zwarte vleugel', 'In de vlucht breed en driehoekig.'], j: ['Zwarte vleugel', 'Met een paar witte randjes.'] }
      },
      {
        n: 'stuit',
        p: [482, 434],
        z: [475, 435, 2.7],
        vak: [[484, 432, 40, 62]],
        t: { m: ['Witte stuit', 'Geen andere zwaluw hier heeft die.'], j: ['Witte stuit', 'Geen andere zwaluw hier heeft die.'] }
      },
      {
        n: 'poten',
        p: [312, 540],
        z: [305, 550, 2.7],
        vak: [[298, 544, 66, 56]],
        t: { m: ['Witte pootjes', 'Vol kleine veertjes.'], j: ['Witte pootjes', 'Vol kleine veertjes.'] }
      },
      {
        n: 'staart',
        p: [576, 594],
        z: [555, 575, 2.6],
        vak: [[560, 580, 60, 54]],
        t: { m: ['Korte vork', 'Zonder de lange punten van een boerenzwaluw.'], j: ['Korte vork', 'Zonder de lange punten van een boerenzwaluw.'] }
      }
    ],
    les: () => plaatRij('huiszwaluw', ['tik m 3', 'kleed j', 'tik m 1', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik m 5'])
  },
  parkiet: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Halsband van zwart en roze', v: 'Groene kop zonder halsband', j: 'Bleke snavel' },
    heel: { m: ['Man', 'Met een halsband.'], v: ['Vrouw', 'Zonder halsband.'], j: ['Jonge vogel', 'Met een korte staart.'] },
    uit: [265, 170, 300],
    d: [
      {
        n: 'snavel',
        p: [206, 126],
        z: [225, 130, 3.1],
        vak: [[208, 122, 34, 38]],
        t: {
          m: ['Rode haaksnavel', 'Zo kraakt hij noten en zaden.'],
          v: ['Rode haaksnavel', 'Zo kraakt ze noten en zaden.'],
          j: ['Bleke haaksnavel', 'Rood wordt hij later.']
        }
      },
      {
        n: 'kop',
        p: [292, 84],
        z: [270, 110, 3],
        vak: [[290, 92, 50, 36]],
        t: {
          m: ['Groene kop', 'In zijn nek zit een blauwe waas.'],
          v: ['Groene kop', 'Met een rood ringetje om het oog.'],
          j: ['Geelgroene kop', 'Met een donker oog.']
        }
      },
      {
        n: 'halsband',
        p: [290, 202],
        z: [280, 190, 3],
        vak: [[284, 198, 70, 30]],
        t: {
          m: ['Zwart-roze halsband', 'Alleen mannen hebben die.'],
          v: ['Geen halsband', 'Zo herken je haar.'],
          j: ['Geen halsband', 'Een jonge man krijgt hem later.']
        },
        q: { v: 'de plek van de halsband', j: 'de plek van de halsband' }
      },
      {
        n: 'vleugel',
        p: [336, 346],
        z: [335, 350, 2.3],
        vak: [[330, 340, 56, 90]],
        t: {
          m: ['Groene vleugel', 'Hij vliegt snel en recht.'],
          v: ['Groene vleugel', 'Ze vliegt snel en recht.'],
          j: ['Groene vleugel', 'Hij vliegt snel en recht.']
        }
      },
      {
        n: 'poten',
        p: [220, 468],
        z: [230, 470, 2.8],
        vak: [[222, 466, 60, 44]],
        t: {
          m: ['Klimpoten', 'Twee tenen naar voren, twee naar achteren.'],
          v: ['Klimpoten', 'Twee tenen naar voren, twee naar achteren.'],
          j: ['Klimpoten', 'Twee tenen naar voren, twee naar achteren.']
        }
      },
      {
        n: 'staart',
        p: [410, 590],
        z: [405, 580, 2.3],
        vak: [[404, 576, 40, 76]],
        t: {
          m: ['Lange staart', 'Blauwgroen, en bijna zo lang als zijn lijf.'],
          v: ['Lange staart', 'Iets korter dan bij de man.'],
          j: ['Korte staart', 'Die groeit nog.']
        }
      }
    ],
    les: () => plaatRij('parkiet', ['tik m 2', 'kleed v', 'tik m 0', 'kop j', 'tik m 5', 'kleed j', 'kop v', 'tik m 4'])
  },
  zwartespecht: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Rode kruin van snavel tot nek', v: 'Alleen rood op het achterhoofd', j: 'Matte rode kruin en een grijs oog' },
    heel: { m: ['Man', 'Met een hele rode kruin.'], v: ['Vrouw', 'Met alleen een rood achterhoofd.'], j: ['Jonge vogel', 'Doffer dan zijn ouders.'] },
    uit: [375, 165, 330],
    d: [
      {
        n: 'snavel',
        p: [266, 152],
        z: [300, 150, 2.9],
        vak: [[298, 148, 66, 30]],
        t: {
          m: ['Lichte snavel', 'Daarmee hakt hij grote stukken hout los.'],
          v: ['Lichte snavel', 'Iets korter dan bij de man.'],
          j: ['Lichte snavel', 'Nog wat bleker.']
        }
      },
      {
        n: 'oog',
        p: [384, 130],
        z: [395, 132, 3.1],
        vak: [[396, 132, 30, 30]],
        t: {
          m: ['Licht oog', 'Een donkere vogel met een wit oog.'],
          v: ['Licht oog', 'Een donkere vogel met een wit oog.'],
          j: ['Grijs oog', 'Dat wordt later licht.']
        }
      },
      {
        n: 'kap',
        p: [480, 132],
        z: [440, 115, 2.8],
        vak: [[430, 106, 88, 54]],
        t: {
          m: ['Rode kruin', 'Van zijn snavel tot zijn nek.'],
          v: ['Rood achterhoofd', 'De rest van haar kruin is zwart.'],
          j: ['Matte rode kruin', 'Minder fel dan bij zijn vader.']
        },
        q: { v: 'het achterhoofd' }
      },
      {
        n: 'vleugel',
        p: [466, 360],
        z: [466, 370, 2.1],
        vak: [[468, 370, 62, 140]],
        t: {
          m: ['Zwarte vleugel', 'Met een blauwe glans.'],
          v: ['Zwarte vleugel', 'Iets bruiner dan bij de man.'],
          j: ['Zwarte vleugel', 'Nog zonder glans.']
        }
      },
      {
        n: 'poten',
        p: [290, 440],
        z: [300, 410, 2.4],
        vak: [[296, 404, 66, 120]],
        t: {
          m: ['Klimpoten', 'Twee tenen naar voren, twee naar achteren.'],
          v: ['Klimpoten', 'Twee tenen naar voren, twee naar achteren.'],
          j: ['Klimpoten', 'Twee tenen naar voren, twee naar achteren.']
        }
      },
      {
        n: 'staart',
        p: [384, 640],
        z: [390, 630, 2.3],
        vak: [[392, 630, 90, 96]],
        t: {
          m: ['Stijve staart', 'Daar leunt hij op, als op een kruk.'],
          v: ['Stijve staart', 'Daar leunt ze op, als op een kruk.'],
          j: ['Stijve staart', 'Daar leunt hij op, als op een kruk.']
        }
      }
    ],
    les: () => plaatRij('zwartespecht', ['tik m 2', 'kleed v', 'tik m 0', 'kop j', 'tik m 5', 'kleed j', 'kop v', 'tik v 2'])
  },
  groenespecht: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Rode streep op de wang', v: 'Zwarte streep op de wang', j: 'Kop vol vlekjes' },
    heel: { m: ['Man', 'Met rood in zijn baardstreep.'], v: ['Vrouw', 'Met een zwarte baardstreep.'], j: ['Jonge vogel', 'Vol vlekjes.'] },
    uit: [375, 165, 330],
    d: [
      {
        n: 'snavel',
        p: [276, 152],
        z: [300, 150, 2.9],
        vak: [[304, 146, 58, 28]],
        t: {
          m: ['Grijze snavel', 'Vrij zwak voor een specht.'],
          v: ['Grijze snavel', 'Vrij zwak voor een specht.'],
          j: ['Grijze snavel', 'Vrij zwak voor een specht.']
        }
      },
      {
        n: 'kap',
        p: [452, 92],
        z: [430, 110, 2.9],
        vak: [[424, 104, 84, 46]],
        t: {
          m: ['Rode kruin', 'Van zijn snavel tot zijn nek.'],
          v: ['Rode kruin', 'Net zo groot als bij de man.'],
          j: ['Matte rode kruin', 'Met grijze vlekjes ertussen.']
        }
      },
      {
        n: 'baard',
        p: [402, 182],
        z: [395, 175, 3.1],
        vak: [[396, 180, 54, 30]],
        t: {
          m: ['Rode baardstreep', 'Met een zwarte rand.'],
          v: ['Zwarte baardstreep', 'Zonder rood. Zo herken je haar.'],
          j: ['Vage baardstreep', 'Bij een jonge man komt er al snel rood in.']
        }
      },
      {
        n: 'vleugel',
        p: [470, 346],
        z: [470, 360, 2.2],
        vak: [[468, 372, 60, 136]],
        t: {
          m: ['Groene vleugel', 'Met witte blokjes op de lange veren.'],
          v: ['Groene vleugel', 'Met witte blokjes op de lange veren.'],
          j: ['Vlekjes op de vleugel', 'Alleen een jong heeft die.']
        }
      },
      {
        n: 'stuit',
        p: [538, 446],
        z: [520, 450, 2.8],
        vak: [[530, 450, 34, 74]],
        t: {
          m: ['Gele stuit', 'Die valt op als hij wegvliegt.'],
          v: ['Gele stuit', 'Die valt op als ze wegvliegt.'],
          j: ['Gele stuit', 'Bleker dan bij zijn ouders.']
        }
      },
      {
        n: 'poten',
        p: [290, 440],
        z: [300, 410, 2.4],
        vak: [[300, 404, 62, 120]],
        t: {
          m: ['Klimpoten', 'Twee tenen naar voren, twee naar achteren.'],
          v: ['Klimpoten', 'Twee tenen naar voren, twee naar achteren.'],
          j: ['Klimpoten', 'Twee tenen naar voren, twee naar achteren.']
        }
      }
    ],
    les: () => plaatRij('groenespecht', ['tik m 2', 'kleed v', 'tik m 4', 'kop j', 'tik v 2', 'kleed j', 'kop v', 'tik j 3'])
  },
  koekoek: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Blauwgrijze kop met een geel oog', v: 'Grijze kop en een bruine borst', j: 'Gevlekte kop' },
    heel: { m: ['Man', 'Met een grijze borst.'], v: ['Vrouw', 'Met een roestbruine zweem.'], j: ['Jonge vogel', 'Overal gestreept.'] },
    uit: [285, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [206, 142],
        z: [235, 138, 3.1],
        vak: [[228, 138, 38, 22]],
        t: {
          m: ['Dunne snavel', 'Zonder haak. Zo weet je dat het geen sperwer is.'],
          v: ['Dunne snavel', 'Zonder haak. Zo weet je dat het geen sperwer is.'],
          j: ['Dunne snavel', 'Zonder haak. Zo weet je dat het geen sperwer is.']
        }
      },
      {
        n: 'kop',
        p: [296, 104],
        z: [280, 120, 3],
        vak: [[284, 118, 52, 42]],
        t: {
          m: ['Geel oog', 'Met een gele ring eromheen.'],
          v: ['Geel oog', 'Met een gele ring eromheen.'],
          j: ['Donker oog', 'In zijn nek zit een witte vlek.']
        }
      },
      {
        n: 'borst',
        p: [274, 226],
        z: [275, 225, 2.7],
        vak: [[276, 226, 40, 54]],
        t: {
          m: ['Grijze borst', 'Zonder streepjes.'],
          v: ['Bruine borst', 'Een roestbruine zweem met streepjes.'],
          j: ['Gestreepte borst', 'De streepjes lopen tot zijn keel.']
        }
      },
      {
        n: 'buik',
        p: [290, 396],
        z: [300, 390, 2.4],
        vak: [[300, 396, 56, 94]],
        t: {
          m: ['Gestreepte buik', 'Net als bij een sperwer.'],
          v: ['Gestreepte buik', 'Net als bij een sperwer.'],
          j: ['Gestreepte buik', 'Net als bij een sperwer.']
        }
      },
      {
        n: 'vleugel',
        p: [410, 346],
        z: [410, 350, 2.2],
        vak: [[410, 350, 66, 120]],
        t: {
          m: ['Grijze vleugel', 'In de vlucht lang en spits.'],
          v: ['Grijze vleugel', 'In de vlucht lang en spits.'],
          j: ['Bruine vleugel', 'Met roestbruine banden.']
        }
      },
      {
        n: 'staart',
        p: [600, 664],
        z: [600, 660, 2.3],
        vak: [[604, 662, 62, 84]],
        t: { m: ['Lange staart', 'Met witte puntjes.'], v: ['Lange staart', 'Met witte puntjes.'], j: ['Lange staart', 'Met witte puntjes.'] }
      }
    ],
    les: () => plaatRij('koekoek', ['tik m 3', 'kleed v', 'tik m 0', 'kop j', 'tik m 5', 'kleed j', 'kop v', 'tik v 2'])
  },
  havik: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Brede witte wenkbrauw', j: 'Bruine kop met een geel oog' },
    heel: { m: ['Volwassen vogel', 'De vrouw is veel groter dan de man.'], j: ['Jonge vogel', 'Bruin, met druppels op de borst.'] },
    uit: [285, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [206, 146],
        z: [225, 140, 3.1],
        vak: [[214, 136, 30, 32]],
        t: { m: ['Haaksnavel', 'Om vlees mee los te trekken.'], j: ['Haaksnavel', 'Om vlees mee los te trekken.'] }
      },
      {
        n: 'wenkbrauw',
        p: [292, 106],
        z: [275, 115, 3],
        vak: [[286, 112, 50, 26]],
        t: { m: ['Witte wenkbrauw', 'Die geeft hem een boze blik.'], j: ['Lichte wenkbrauw', 'Smaller dan bij zijn ouders.'] }
      },
      {
        n: 'borst',
        p: [262, 300],
        z: [270, 300, 2.4],
        vak: [[268, 306, 52, 110]],
        t: { m: ['Dunne streepjes', 'Dwars over een witte borst.'], j: ['Donkere druppels', 'In de lengte. Zo herken je een jong.'] }
      },
      {
        n: 'vleugel',
        p: [408, 322],
        z: [410, 330, 2.2],
        vak: [[410, 330, 72, 120]],
        t: { m: ['Grijze vleugel', 'Breed en vrij kort, handig tussen de bomen.'], j: ['Bruine vleugel', 'Met lichte randen aan de veren.'] }
      },
      {
        n: 'poten',
        p: [338, 604],
        z: [355, 600, 2.5],
        vak: [[364, 602, 74, 52]],
        t: { m: ['Dikke gele poten', 'Een sperwer heeft dunne.'], j: ['Dikke gele poten', 'Een sperwer heeft dunne.'] }
      },
      {
        n: 'staart',
        p: [588, 646],
        z: [585, 640, 2.4],
        vak: [[586, 642, 60, 78]],
        t: { m: ['Banden op de staart', 'Brede, donkere banden.'], j: ['Banden op de staart', 'Brede, donkere banden.'] }
      }
    ],
    les: () => plaatRij('havik', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik j 2'])
  },
  vuurgoudhaan: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Oranje kruin en een witte wenkbrauw', v: 'Gele kruin en een witte wenkbrauw', j: 'Zonder gekleurde kruin' },
    heel: { m: ['Man', 'Met een oranje kruin.'], v: ['Vrouw', 'Met een gele kruin.'], j: ['Jonge vogel', 'Zonder kleur op de kruin.'] },
    uit: [215, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [134, 172],
        z: [155, 165, 3.2],
        vak: [[136, 165, 26, 18]],
        t: {
          m: ['Dun snaveltje', 'Voor piepkleine insecten.'],
          v: ['Dun snaveltje', 'Voor piepkleine insecten.'],
          j: ['Dun snaveltje', 'Voor piepkleine insecten.']
        }
      },
      {
        n: 'kruin',
        p: [190, 90],
        z: [215, 100, 3.1],
        vak: [[220, 100, 60, 28]],
        t: { m: ['Oranje kruin', 'Met een zwarte rand.'], v: ['Gele kruin', 'Met een zwarte rand.'], j: ['Groene kruin', 'De kleur komt al snel.'] }
      },
      {
        n: 'wenkbrauw',
        p: [268, 136],
        z: [235, 135, 3.1],
        vak: [[210, 138, 62, 28]],
        t: {
          m: ['Witte wenkbrauw', 'Een goudhaan heeft die niet.'],
          v: ['Witte wenkbrauw', 'Een goudhaan heeft die niet.'],
          j: ['Vage wenkbrauw', 'Toch duidelijker dan bij een goudhaan.']
        }
      },
      {
        n: 'schouder',
        p: [278, 230],
        z: [270, 210, 2.9],
        vak: [[268, 208, 40, 38]],
        t: {
          m: ['Bronzen schouder', 'Een warme gouden vlek.'],
          v: ['Bronzen schouder', 'Iets doffer dan bij de man.'],
          j: ['Vage schoudervlek', 'Die wordt later goudbruin.']
        }
      },
      {
        n: 'vleugel',
        p: [332, 318],
        z: [325, 310, 2.5],
        vak: [[320, 300, 74, 66]],
        t: {
          m: ['Witte vleugelstrepen', 'Met zwart ertussen.'],
          v: ['Witte vleugelstrepen', 'Met zwart ertussen.'],
          j: ['Witte vleugelstrepen', 'Met zwart ertussen.']
        }
      },
      {
        n: 'buik',
        p: [192, 402],
        z: [210, 390, 2.2],
        vak: [[204, 380, 64, 100]],
        t: {
          m: ['Lichte buik', 'Witter dan bij een goudhaan.'],
          v: ['Lichte buik', 'Witter dan bij een goudhaan.'],
          j: ['Lichte buik', 'Witter dan bij een goudhaan.']
        }
      }
    ],
    les: () => plaatRij('vuurgoudhaan', ['tik m 2', 'kleed v', 'tik m 1', 'kop j', 'tik m 3', 'kleed j', 'kop v', 'tik v 1'])
  },
  ringmus: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruine kruin en een zwarte wangvlek', j: 'Doffe kruin en een grijze wangvlek' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Doffer dan zijn ouders.'] },
    uit: [225, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [108, 168],
        z: [140, 165, 3.1],
        vak: [[118, 164, 38, 28]],
        t: { m: ['Dikke snavel', 'Een kegel, om zaden mee te kraken.'], j: ['Lichte snavel', 'Met nog een gele mondhoek.'] }
      },
      {
        n: 'kruin',
        p: [214, 92],
        z: [215, 105, 3],
        vak: [[214, 98, 70, 30]],
        t: { m: ['Kastanjebruine kruin', 'Bij een huismusman is die grijs.'], j: ['Doffe kruin', 'Nog niet zo warm bruin.'] }
      },
      {
        n: 'wang',
        p: [242, 186],
        z: [238, 186, 3.2],
        vak: [[240, 186, 30, 30]],
        t: { m: ['Zwarte wangvlek', 'Een huismus heeft die nooit.'], j: ['Grijze wangvlek', 'Die wordt later zwart.'] }
      },
      {
        n: 'streep',
        p: [274, 284],
        z: [285, 275, 2.8],
        vak: [[286, 264, 46, 40]],
        t: {
          m: ['Witte vleugelstreep', 'Met een tweede, dunne streep eronder.'],
          j: ['Witte vleugelstreep', 'Met een tweede, dunne streep eronder.']
        }
      },
      {
        n: 'buik',
        p: [186, 398],
        z: [205, 390, 2.2],
        vak: [[196, 380, 62, 96]],
        t: { m: ['Lichte buik', 'Grijswit, zonder strepen.'], j: ['Lichte buik', 'Grijswit, zonder strepen.'] }
      },
      {
        n: 'vleugel',
        p: [398, 384],
        z: [395, 380, 2.2],
        vak: [[395, 380, 76, 76]],
        t: { m: ['Bruine vleugel', 'Zwarte veren met roestbruine randen.'], j: ['Bruine vleugel', 'Zwarte veren met roestbruine randen.'] }
      }
    ],
    les: () => plaatRij('ringmus', ['tik m 2', 'kleed j', 'tik m 1', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 2'])
  },
  kneu: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Rood voorhoofd en een grijze kop', v: 'Bruingrijze kop met streepjes', j: 'Lichtbruine kop met streepjes' },
    heel: { m: ['Man in de lente', 'Met rood op de borst en het voorhoofd.'], v: ['Vrouw', 'Zonder rood.'], j: ['Jonge vogel', 'Vol streepjes.'] },
    uit: [220, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [112, 170],
        z: [140, 168, 3.2],
        vak: [[128, 166, 32, 20]],
        t: {
          m: ['Korte snavel', 'Een grijze kegel voor kleine zaden.'],
          v: ['Korte snavel', 'Een grijze kegel voor kleine zaden.'],
          j: ['Korte snavel', 'Met nog een gele mondhoek.']
        }
      },
      {
        n: 'voorhoofd',
        p: [190, 98],
        z: [195, 110, 3.1],
        vak: [[186, 108, 40, 26]],
        t: {
          m: ['Rood voorhoofd', 'In de winter zie je er weinig van.'],
          v: ['Kruin met streepjes', 'Bruin, zonder rood.'],
          j: ['Kruin met streepjes', 'Bruin, zonder rood.']
        },
        q: { v: 'de kruin', j: 'de kruin' }
      },
      {
        n: 'borst',
        p: [188, 300],
        z: [195, 300, 2.6],
        vak: [[192, 300, 54, 76]],
        t: {
          m: ['Rode borst', 'In de lente het felst.'],
          v: ['Gestreepte borst', 'Bruine streepjes, geen rood.'],
          j: ['Gestreepte borst', 'Nog meer streepjes dan bij de vrouw.']
        }
      },
      {
        n: 'rug',
        p: [352, 226],
        z: [345, 240, 2.6],
        vak: [[350, 236, 50, 58]],
        t: {
          m: ['Kastanjebruine rug', 'Warm bruin, met vage streepjes.'],
          v: ['Bruine rug', 'Doffer, met donkere streepjes.'],
          j: ['Bruine rug', 'Met duidelijke streepjes.']
        }
      },
      {
        n: 'vleugel',
        p: [366, 364],
        z: [370, 365, 2.3],
        vak: [[370, 365, 72, 74]],
        t: {
          m: ['Bruine vleugel', 'Met lichtbruine randen.'],
          v: ['Bruine vleugel', 'Met lichtbruine randen.'],
          j: ['Bruine vleugel', 'Met brede, lichte randen.']
        }
      },
      {
        n: 'handveren',
        p: [466, 492],
        z: [460, 490, 2.7],
        vak: [[448, 488, 64, 34]],
        t: {
          m: ['Witte randjes', 'Die flitsen op als hij vliegt.'],
          v: ['Witte randjes', 'Die flitsen op als ze vliegt.'],
          j: ['Witte randjes', 'Die flitsen op als hij vliegt.']
        }
      }
    ],
    les: () => plaatRij('kneu', ['tik m 2', 'kleed v', 'tik m 1', 'kop j', 'tik m 5', 'kleed j', 'kop v', 'tik v 2'])
  },
  grasmus: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Grijze kop en een witte keel', v: 'Bruine kop en een witte keel', j: 'Bruine kop en een donker oog' },
    heel: { m: ['Man', 'Met een grijze kop.'], v: ['Vrouw', 'Met een bruine kop.'], j: ['Jonge vogel', 'Lijkt op de vrouw.'] },
    uit: [220, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [112, 170],
        z: [140, 168, 3.2],
        vak: [[128, 166, 32, 18]],
        t: {
          m: ['Dunne snavel', 'Voor insecten en bessen.'],
          v: ['Dunne snavel', 'Voor insecten en bessen.'],
          j: ['Dunne snavel', 'Voor insecten en bessen.']
        }
      },
      {
        n: 'kop',
        p: [232, 104],
        z: [220, 118, 3],
        vak: [[222, 110, 64, 34]],
        t: {
          m: ['Grijze kop', 'Soms zet hij zijn kruinveren op.'],
          v: ['Bruine kop', 'Zo herken je haar.'],
          j: ['Bruine kop', 'Net als bij de vrouw.']
        }
      },
      {
        n: 'keel',
        p: [180, 232],
        z: [180, 220, 3],
        vak: [[180, 218, 48, 34]],
        t: { m: ['Witte keel', 'Die valt al van ver op.'], v: ['Witte keel', 'Iets doffer dan bij de man.'], j: ['Witte keel', 'Nog wat geler.'] }
      },
      {
        n: 'borst',
        p: [180, 336],
        z: [195, 330, 2.5],
        vak: [[188, 330, 50, 80]],
        t: {
          m: ['Roze borst', 'Heel licht, alsof er wat blos op zit.'],
          v: ['Beige borst', 'Zonder roze.'],
          j: ['Beige borst', 'Warmer dan bij de vrouw.']
        }
      },
      {
        n: 'vleugel',
        p: [358, 346],
        z: [360, 350, 2.3],
        vak: [[360, 350, 74, 80]],
        t: {
          m: ['Roestbruine vleugel', 'Zijn beste kenmerk.'],
          v: ['Roestbruine vleugel', 'Haar beste kenmerk.'],
          j: ['Roestbruine vleugel', 'Zijn beste kenmerk.']
        }
      },
      {
        n: 'staart',
        p: [606, 616],
        z: [600, 612, 2.5],
        vak: [[600, 612, 64, 66]],
        t: {
          m: ['Lange staart', 'Met een witte rand aan de zijkant.'],
          v: ['Lange staart', 'Met een witte rand aan de zijkant.'],
          j: ['Lange staart', 'Met een witte rand aan de zijkant.']
        }
      }
    ],
    les: () => plaatRij('grasmus', ['tik m 2', 'kleed v', 'tik m 4', 'kop j', 'tik m 1', 'kleed j', 'kop v', 'tik v 1'])
  },
  gekraagderoodstaart: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwart gezicht en een wit voorhoofd', v: 'Grijsbruine kop met een groot oog', j: 'Kop vol lichte vlekjes' },
    heel: { m: ['Man', 'Met een zwart gezicht.'], v: ['Vrouw', 'Grijsbruin, met een rode staart.'], j: ['Jonge vogel', 'Vol vlekjes.'] },
    uit: [220, 170, 310],
    d: [
      {
        n: 'voorhoofd',
        p: [190, 96],
        z: [200, 108, 3.1],
        vak: [[186, 104, 42, 26]],
        t: {
          m: ['Wit voorhoofd', 'Een helder bandje boven zijn zwarte gezicht.'],
          v: ['Bruin voorhoofd', 'Zonder wit.'],
          j: ['Gevlekt voorhoofd', 'Met lichte stippen.']
        }
      },
      {
        n: 'keel',
        p: [206, 198],
        z: [200, 200, 2.9],
        vak: [[198, 208, 56, 42]],
        t: {
          m: ['Zwart gezicht', 'De vrouw heeft dat meestal niet.'],
          v: ['Lichte keel', 'Bijna wit.'],
          j: ['Gevlekte keel', 'Lichte stippen met een donkere rand.']
        }
      },
      {
        n: 'borst',
        p: [180, 316],
        z: [190, 310, 2.6],
        vak: [[186, 314, 48, 68]],
        t: {
          m: ['Oranje borst', 'Net onder zijn zwarte keel.'],
          v: ['Lichte borst', 'Met een oranje waas.'],
          j: ['Gevlekte borst', 'Net als bij een jonge roodborst.']
        }
      },
      {
        n: 'rug',
        p: [346, 236],
        z: [340, 240, 2.6],
        vak: [[346, 240, 44, 60]],
        t: {
          m: ['Grijze rug', 'Leigrijs, tot aan de staart.'],
          v: ['Grijsbruine rug', 'Zonder strepen.'],
          j: ['Bruine rug', 'Met een paar vlekjes.']
        }
      },
      {
        n: 'vleugel',
        p: [362, 366],
        z: [365, 365, 2.3],
        vak: [[366, 366, 72, 74]],
        t: {
          m: ['Grijsbruine vleugel', 'Zonder streep of vlek.'],
          v: ['Grijsbruine vleugel', 'Zonder streep of vlek.'],
          j: ['Bruine vleugel', 'Met lichte randen.']
        }
      },
      {
        n: 'staart',
        p: [572, 580],
        z: [570, 575, 2.5],
        vak: [[572, 580, 76, 76]],
        t: {
          m: ['Rode staart', 'Die trilt bijna altijd.'],
          v: ['Rode staart', 'Net zo rood als bij de man.'],
          j: ['Rode staart', 'Die heeft een jong ook al.']
        }
      }
    ],
    les: () => plaatRij('gekraagderoodstaart', ['tik m 1', 'kleed v', 'tik m 5', 'kop j', 'tik m 0', 'kleed j', 'kop v', 'tik v 5'])
  },
  nachtegaal: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Groot donker oog met een lichte ring', j: 'Kop vol lichte vlekjes' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Vol vlekjes.'] },
    uit: [220, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [114, 170],
        z: [140, 168, 3.2],
        vak: [[128, 166, 32, 18]],
        t: { m: ['Dunne snavel', 'Voor insecten op de grond.'], j: ['Dunne snavel', 'Met nog een gele mondhoek.'] }
      },
      {
        n: 'oog',
        p: [196, 124],
        z: [190, 138, 3.2],
        vak: [[190, 138, 30, 30]],
        t: { m: ['Groot donker oog', 'Met een lichte ring eromheen.'], j: ['Groot donker oog', 'Met een lichte ring eromheen.'] }
      },
      {
        n: 'keel',
        p: [182, 234],
        z: [180, 220, 2.8],
        vak: [[176, 216, 46, 40]],
        t: { m: ['Lichte keel', 'Als hij zingt, zie je die trillen.'], j: ['Gevlekte keel', 'Lichte stippen met een donkere rand.'] }
      },
      {
        n: 'borst',
        p: [182, 340],
        z: [195, 335, 2.5],
        vak: [[188, 334, 48, 76]],
        t: { m: ['Effen borst', 'Grijsbeige, zonder strepen.'], j: ['Gevlekte borst', 'Net als bij een jonge roodborst.'] }
      },
      {
        n: 'vleugel',
        p: [362, 358],
        z: [365, 360, 2.3],
        vak: [[364, 360, 74, 78]],
        t: { m: ['Bruine vleugel', 'Warm bruin, zonder streep of vlek.'], j: ['Bruine vleugel', 'Met lichte randen.'] }
      },
      {
        n: 'staart',
        p: [578, 584],
        z: [575, 580, 2.5],
        vak: [[578, 584, 78, 78]],
        t: { m: ['Roodbruine staart', 'Die valt op als hij wegduikt.'], j: ['Roodbruine staart', 'Die heeft een jong ook al.'] }
      }
    ],
    les: () => plaatRij('nachtegaal', ['tik m 5', 'kleed j', 'tik m 1', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 3'])
  },
  kramsvogel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijze kop en een gele snavel', j: 'Grijsbruine kop met streepjes' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw lijken erg op elkaar.'], j: ['Jonge vogel', 'Met lichte streepjes op de rug.'] },
    uit: [215, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [96, 170],
        z: [130, 166, 3.1],
        vak: [[112, 164, 40, 24]],
        t: { m: ['Gele snavel', 'Met een donkere punt.'], j: ['Bruine snavel', 'Met nog een gele mondhoek.'] }
      },
      {
        n: 'kop',
        p: [226, 96],
        z: [215, 110, 3],
        vak: [[214, 106, 66, 34]],
        t: { m: ['Grijze kop', 'Zo herken je hem meteen.'], j: ['Grijze kop', 'Met bruin en lichte streepjes.'] }
      },
      {
        n: 'borst',
        p: [168, 290],
        z: [185, 290, 2.5],
        vak: [[180, 292, 54, 82]],
        t: { m: ['Goudgele borst', 'Vol donkere streepjes.'], j: ['Lichtgele borst', 'Met minder felle kleur.'] }
      },
      {
        n: 'rug',
        p: [366, 254],
        z: [360, 260, 2.6],
        vak: [[362, 256, 48, 60]],
        t: { m: ['Roodbruine rug', 'Tussen een grijze kop en een grijze stuit.'], j: ['Bruine rug', 'Met lichte streepjes.'] }
      },
      {
        n: 'flank',
        p: [262, 466],
        z: [280, 460, 2.4],
        vak: [[276, 462, 76, 40]],
        t: { m: ['Zwarte pijltjes', 'Op een witte buik.'], j: ['Donkere pijltjes', 'Op een witte buik.'] }
      },
      {
        n: 'staart',
        p: [600, 608],
        z: [595, 600, 2.5],
        vak: [[596, 604, 72, 76]],
        t: { m: ['Zwarte staart', 'Die valt op naast de grijze stuit.'], j: ['Zwarte staart', 'Net als bij zijn ouders.'] }
      }
    ],
    les: () => plaatRij('kramsvogel', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik m 5', 'kleed m', 'kop m', 'tik j 3'])
  },
  koperwiek: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Brede lichte wenkbrauw', j: 'Wenkbrauw en lichte vlekjes' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met vlekjes op de rug.'] },
    uit: [215, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [98, 172],
        z: [130, 166, 3.1],
        vak: [[114, 164, 40, 22]],
        t: { m: ['Snavel met geel', 'Van onderen geel, met een donkere punt.'], j: ['Snavel met geel', 'Met nog een gele mondhoek.'] }
      },
      {
        n: 'wenkbrauw',
        p: [212, 112],
        z: [210, 130, 3.1],
        vak: [[208, 130, 60, 26]],
        t: { m: ['Lichte wenkbrauw', 'Zijn beste kenmerk.'], j: ['Lichte wenkbrauw', 'Die heeft een jong ook al.'] }
      },
      {
        n: 'borst',
        p: [150, 260],
        z: [175, 265, 2.6],
        vak: [[168, 270, 50, 72]],
        t: { m: ['Gestreepte borst', 'Rijen donkere streepjes.'], j: ['Gestreepte borst', 'Rijen donkere streepjes.'] }
      },
      {
        n: 'flank',
        p: [252, 414],
        z: [270, 425, 2.6],
        vak: [[280, 434, 82, 60]],
        t: { m: ['Koperrode flank', 'Daar komt zijn naam vandaan.'], j: ['Bleke flank', 'Die wordt later koperrood.'] }
      },
      {
        n: 'vleugel',
        p: [372, 360],
        z: [370, 360, 2.3],
        vak: [[370, 360, 72, 78]],
        t: { m: ['Bruine vleugel', 'Van onderen is die ook koperrood.'], j: ['Bruine vleugel', 'Met lichte randen.'] }
      },
      {
        n: 'staart',
        p: [576, 582],
        z: [570, 578, 2.5],
        vak: [[574, 582, 66, 68]],
        t: { m: ['Bruine staart', 'Vrij kort.'], j: ['Bruine staart', 'Vrij kort.'] }
      }
    ],
    les: () => plaatRij('koperwiek', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik j 3'])
  },
  grotelijster: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijsbruine kop met een donker oog', j: 'Kop met lichte vlekken' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met lichte vlekken op de rug.'] },
    uit: [215, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [98, 172],
        z: [130, 166, 3.1],
        vak: [[114, 164, 40, 24]],
        t: { m: ['Stevige snavel', 'Voor bessen, wormen en slakken.'], j: ['Stevige snavel', 'Met nog een gele mondhoek.'] }
      },
      {
        n: 'kop',
        p: [224, 96],
        z: [215, 110, 3],
        vak: [[214, 106, 66, 34]],
        t: { m: ['Grijsbruine kop', 'Kouder van kleur dan bij een zanglijster.'], j: ['Lichte vlekken', 'Alleen een jong heeft die.'] }
      },
      {
        n: 'borst',
        p: [160, 268],
        z: [180, 270, 2.6],
        vak: [[172, 272, 52, 70]],
        t: { m: ['Ronde vlekken', 'Bij een zanglijster zijn het pijltjes.'], j: ['Ronde vlekken', 'Iets lichter dan bij zijn ouders.'] }
      },
      {
        n: 'buik',
        p: [246, 440],
        z: [250, 435, 2.4],
        vak: [[250, 436, 84, 54]],
        t: { m: ['Lichte buik', 'Ook hier zitten grote vlekken.'], j: ['Lichte buik', 'Ook hier zitten vlekken.'] }
      },
      {
        n: 'vleugel',
        p: [376, 366],
        z: [375, 365, 2.3],
        vak: [[374, 366, 74, 82]],
        t: {
          m: ['Vleugel met lichte randen', 'Elke veer heeft een bleke zoom.'],
          j: ['Vleugel met lichte randen', 'Elke veer heeft een bleke zoom.']
        }
      },
      {
        n: 'staart',
        p: [650, 672],
        z: [630, 650, 2.6],
        vak: [[640, 662, 66, 60]],
        t: { m: ['Witte hoekjes', 'Die zie je als hij wegvliegt.'], j: ['Witte hoekjes', 'Die zie je als hij wegvliegt.'] }
      }
    ],
    les: () => plaatRij('grotelijster', ['tik m 2', 'kleed j', 'tik m 5', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik j 1'])
  },
  pestvogel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Kuif, zwart masker en zwarte keel', j: 'Kortere kuif en een vagere keel' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw lijken erg op elkaar.'], j: ['Jonge vogel', 'Met minder kleur in de vleugel.'] },
    uit: [225, 170, 320],
    d: [
      {
        n: 'masker',
        p: [212, 150],
        z: [205, 150, 3.2],
        vak: [[202, 152, 60, 20]],
        t: { m: ['Zwart masker', 'Van de snavel tot achter het oog.'], j: ['Zwart masker', 'Van de snavel tot achter het oog.'] }
      },
      {
        n: 'kuif',
        p: [300, 102],
        z: [265, 110, 2.9],
        vak: [[270, 104, 76, 28]],
        t: { m: ['Lange kuif', 'Die kan hij opzetten en neerleggen.'], j: ['Kortere kuif', 'Die groeit nog.'] }
      },
      {
        n: 'keel',
        p: [162, 226],
        z: [170, 215, 3],
        vak: [[162, 216, 40, 40]],
        t: { m: ['Zwarte keel', 'Bij een man met een scherpe rand.'], j: ['Donkere keel', 'Nog wat vaag.'] }
      },
      {
        n: 'was',
        p: [434, 456],
        z: [430, 455, 2.9],
        vak: [[442, 456, 38, 36]],
        t: { m: ['Rode puntjes', 'Net druppels zegellak.'], j: ['Zonder rood', 'Een jong heeft vaak alleen wit.'] },
        q: { j: 'de vleugel zonder rood' }
      },
      {
        n: 'hand',
        p: [484, 538],
        z: [465, 515, 2.8],
        vak: [[454, 508, 66, 34]],
        t: { m: ['Gele rand', 'Langs de lange vleugelveren.'], j: ['Bleekgele rand', 'Minder fel dan bij zijn ouders.'] }
      },
      {
        n: 'staart',
        p: [610, 622],
        z: [600, 605, 2.8],
        vak: [[600, 610, 46, 48]],
        t: { m: ['Gele staartpunt', 'Met een zwarte band erboven.'], j: ['Gele staartpunt', 'Iets smaller dan bij zijn ouders.'] }
      }
    ],
    les: () => plaatRij('pestvogel', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik m 5', 'kleed m', 'kop m', 'tik j 3'])
  },
  keep: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Donkere kop met bruine puntjes', v: 'Grijsbruine kop', j: 'Lichtbruine kop' },
    heel: {
      m: ['Man in de winter', 'In de zomer is zijn kop helemaal zwart.'],
      v: ['Vrouw', 'Grijzer, en lichter oranje.'],
      j: ['Jonge vogel', 'Bleker dan de vrouw.']
    },
    uit: [220, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [104, 168],
        z: [135, 166, 3.1],
        vak: [[118, 164, 38, 26]],
        t: {
          m: ['Gele snavel', 'In de zomer wordt die zwart.'],
          v: ['Gele snavel', 'Met een donkere punt.'],
          j: ['Gele snavel', 'Met een donkere punt.']
        }
      },
      {
        n: 'kop',
        p: [222, 102],
        z: [215, 115, 3],
        vak: [[216, 112, 70, 38]],
        t: {
          m: ['Donkere kop', 'In de winter met bruine puntjes.'],
          v: ['Grijsbruine kop', 'Veel lichter dan bij de man.'],
          j: ['Lichtbruine kop', 'Lijkt op die van de vrouw.']
        }
      },
      {
        n: 'borst',
        p: [178, 300],
        z: [190, 300, 2.5],
        vak: [[186, 294, 54, 76]],
        t: {
          m: ['Oranje borst', 'Een vink is hier roze.'],
          v: ['Lichtoranje borst', 'Zachter dan bij de man.'],
          j: ['Bleke borst', 'Met maar een beetje oranje.']
        }
      },
      {
        n: 'schouder',
        p: [268, 246],
        z: [270, 250, 2.9],
        vak: [[268, 248, 46, 40]],
        t: {
          m: ['Oranje schouder', 'Bij een vink is die wit.'],
          v: ['Oranje schouder', 'Bij een vink is die wit.'],
          j: ['Lichtoranje schouder', 'Bij een vink is die wit.']
        }
      },
      {
        n: 'vleugel',
        p: [390, 384],
        z: [385, 380, 2.3],
        vak: [[386, 380, 72, 74]],
        t: {
          m: ['Donkere vleugel', 'Met een oranje streep.'],
          v: ['Donkere vleugel', 'Met een lichte streep.'],
          j: ['Donkere vleugel', 'Met een lichte streep.']
        }
      },
      {
        n: 'stuit',
        p: [500, 460],
        z: [495, 460, 2.8],
        vak: [[504, 458, 30, 40]],
        t: {
          m: ['Witte stuit', 'Die zie je als hij opvliegt.'],
          v: ['Witte stuit', 'Die zie je als ze opvliegt.'],
          j: ['Witte stuit', 'Die zie je als hij opvliegt.']
        }
      }
    ],
    les: () => plaatRij('keep', ['tik m 3', 'kleed v', 'tik m 5', 'kop j', 'tik m 2', 'kleed j', 'kop v', 'tik v 1'])
  },
  wielewaal: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Gele kop met een zwarte teugel', v: 'Groengele kop met een rode snavel', j: 'Groengele kop met een donkere snavel' },
    heel: {
      m: ['Man', 'Geen andere vogel hier is zo geel.'],
      v: ['Vrouw', 'Groen, en goed verstopt tussen de bladeren.'],
      j: ['Jonge vogel', 'Met veel streepjes op de borst.']
    },
    uit: [215, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [82, 178],
        z: [130, 166, 3.1],
        vak: [[108, 164, 40, 24]],
        t: { m: ['Rode snavel', 'Lang en stevig.'], v: ['Rode snavel', 'Net als bij de man.'], j: ['Donkere snavel', 'Die wordt later rood.'] }
      },
      {
        n: 'teugel',
        p: [162, 136],
        z: [175, 145, 3.2],
        vak: [[174, 142, 30, 26]],
        t: {
          m: ['Zwarte teugel', 'Een streepje tussen snavel en oog.'],
          v: ['Grijze teugel', 'Minder zwart dan bij de man.'],
          j: ['Vage teugel', 'Bijna niet te zien.']
        }
      },
      {
        n: 'borst',
        p: [166, 290],
        z: [185, 290, 2.5],
        vak: [[180, 292, 54, 82]],
        t: {
          m: ['Gele borst', 'Helemaal egaal.'],
          v: ['Lichte borst', 'Met fijne streepjes.'],
          j: ['Gestreepte borst', 'Met meer streepjes dan een vrouw.']
        }
      },
      {
        n: 'vleugel',
        p: [344, 372],
        z: [355, 350, 2.4],
        vak: [[340, 350, 66, 76]],
        t: {
          m: ['Zwarte vleugel', 'Dat steekt af tegen het geel.'],
          v: ['Groenbruine vleugel', 'Met lichte randen.'],
          j: ['Groenbruine vleugel', 'Met lichte randen.']
        }
      },
      {
        n: 'rug',
        p: [400, 262],
        z: [380, 270, 2.6],
        vak: [[392, 276, 42, 52]],
        t: {
          m: ['Gele rug', 'Ook van boven is hij geel.'],
          v: ['Groene rug', 'Zo zie je haar niet in een boom.'],
          j: ['Groene rug', 'Zo valt hij niet op.']
        }
      },
      {
        n: 'staart',
        p: [650, 660],
        z: [630, 640, 2.6],
        vak: [[640, 648, 60, 60]],
        t: {
          m: ['Gele hoeken', 'Aan een zwarte staart.'],
          v: ['Gele hoeken', 'Aan een groenbruine staart.'],
          j: ['Gele hoeken', 'Aan een groenbruine staart.']
        }
      }
    ],
    les: () => plaatRij('wielewaal', ['tik m 1', 'kleed v', 'tik m 5', 'kop j', 'tik m 3', 'kleed j', 'kop v', 'tik v 2'])
  },
  appelvink: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Oranjebruine kop en een zwarte bef', v: 'Blekere kop en een donkere bef', j: 'Groenbruine kop en een gele keel' },
    heel: {
      m: ['Man in de zomer', 'In de winter is zijn snavel licht.'],
      v: ['Vrouw', 'Bleker, met grijs in de vleugel.'],
      j: ['Jonge vogel', 'Met vlekjes op de buik.']
    },
    uit: [215, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [106, 160],
        z: [135, 160, 3],
        vak: [[116, 164, 44, 38]],
        t: {
          m: ['Enorme snavel', 'Kraakt kersenpitten.'],
          v: ['Enorme snavel', 'Net zo sterk als bij de man.'],
          j: ['Gele snavel', 'Die wordt later grijsblauw.']
        }
      },
      {
        n: 'bef',
        p: [158, 232],
        z: [165, 220, 3],
        vak: [[158, 214, 28, 28]],
        t: { m: ['Zwarte bef', 'Onder de snavel.'], v: ['Donkere bef', 'Iets kleiner en minder zwart.'], j: ['Vage bef', 'Op een gele keel.'] }
      },
      {
        n: 'nek',
        p: [308, 172],
        z: [290, 180, 2.8],
        vak: [[298, 178, 40, 54]],
        t: { m: ['Grijze nek', 'Als een sjaal.'], v: ['Grijze nek', 'Als een sjaal.'], j: ['Geelbruine nek', 'Het grijs komt later.'] }
      },
      {
        n: 'streep',
        p: [284, 292],
        z: [295, 290, 2.8],
        vak: [[298, 298, 58, 42]],
        t: {
          m: ['Witte streep', 'Goed te zien als hij vliegt.'],
          v: ['Witte streep', 'Goed te zien als ze vliegt.'],
          j: ['Witte streep', 'Goed te zien als hij vliegt.']
        }
      },
      {
        n: 'slagveren',
        p: [402, 420],
        z: [395, 410, 2.5],
        vak: [[390, 406, 72, 60]],
        t: {
          m: ['Blauwzwarte veren', 'Met een mooie glans.'],
          v: ['Grijze veren', 'Zo herken je de vrouw.'],
          j: ['Donkere veren', 'Met lichte randen.']
        }
      },
      {
        n: 'staart',
        p: [612, 602],
        z: [590, 580, 2.8],
        vak: [[594, 582, 42, 44]],
        t: { m: ['Korte staart', 'Met een witte punt.'], v: ['Korte staart', 'Met een witte punt.'], j: ['Korte staart', 'Met een witte punt.'] }
      }
    ],
    les: () => plaatRij('appelvink', ['tik m 2', 'kleed v', 'tik m 5', 'kop j', 'tik m 3', 'kleed j', 'kop v', 'tik v 4'])
  },
  kruisbek: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Rode kop en een gekruiste snavel', v: 'Groene kop en een gekruiste snavel', j: 'Gestreepte kop en een gekruiste snavel' },
    heel: { m: ['Man', 'Rood als een baksteen.'], v: ['Vrouw', 'Groen in plaats van rood.'], j: ['Jonge vogel', 'Van kop tot buik gestreept.'] },
    uit: [215, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [98, 176],
        z: [135, 160, 3.1],
        vak: [[114, 164, 44, 34]],
        t: {
          m: ['Gekruiste snavel', 'De punten schuiven langs elkaar.'],
          v: ['Gekruiste snavel', 'De punten schuiven langs elkaar.'],
          j: ['Gekruiste snavel', 'Heel jong is hij nog recht.']
        }
      },
      {
        n: 'kop',
        p: [228, 96],
        z: [215, 110, 3],
        vak: [[216, 106, 68, 34]],
        t: { m: ['Rode kop', 'Met donkere wangen.'], v: ['Groene kop', 'Met donkere wangen.'], j: ['Gestreepte kop', 'Met donkere wangen.'] }
      },
      {
        n: 'borst',
        p: [168, 290],
        z: [185, 290, 2.5],
        vak: [[180, 292, 54, 82]],
        t: { m: ['Rode borst', 'Soms ook oranje.'], v: ['Geelgroene borst', 'Soms bijna geel.'], j: ['Gestreepte borst', 'Zo herken je een jong.'] }
      },
      {
        n: 'vleugel',
        p: [356, 352],
        z: [360, 350, 2.3],
        vak: [[356, 350, 72, 78]],
        t: {
          m: ['Bruine vleugel', 'Zonder witte streep.'],
          v: ['Bruine vleugel', 'Zonder witte streep.'],
          j: ['Bruine vleugel', 'Met lichte randen.']
        }
      },
      {
        n: 'stuit',
        p: [490, 464],
        z: [480, 455, 2.8],
        vak: [[490, 462, 32, 38]],
        t: {
          m: ['Rode stuit', 'Die zie je als hij wegvliegt.'],
          v: ['Gele stuit', 'Die zie je als ze wegvliegt.'],
          j: ['Geelgroene stuit', 'Die zie je als hij wegvliegt.']
        }
      },
      {
        n: 'staart',
        p: [606, 594],
        z: [590, 585, 2.6],
        vak: [[594, 586, 56, 56]],
        t: { m: ['Gevorkte staart', 'Kort en donker.'], v: ['Gevorkte staart', 'Kort en donker.'], j: ['Gevorkte staart', 'Kort en donker.'] }
      }
    ],
    les: () => plaatRij('kruisbek', ['tik m 2', 'kleed v', 'tik m 4', 'kop j', 'tik m 5', 'kleed j', 'kop v', 'tik v 4'])
  },
  bontevliegenvanger: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwarte kop met een wit voorhoofd', v: 'Bruine kop met een donker oog', j: 'Bruine kop met lichte vlekjes' },
    heel: {
      m: ['Man in de lente', 'In de herfst is hij bruin, net als de vrouw.'],
      v: ['Vrouw', 'Bruin, waar de man zwart is.'],
      j: ['Jonge vogel', 'Met lichte vlekjes op de rug.']
    },
    uit: [215, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [98, 182],
        z: [135, 166, 3.1],
        vak: [[122, 164, 38, 24]],
        t: {
          m: ['Dunne snavel', 'Voor vliegen en rupsen.'],
          v: ['Dunne snavel', 'Voor vliegen en rupsen.'],
          j: ['Dunne snavel', 'Met nog een gele mondhoek.']
        }
      },
      {
        n: 'voorhoofd',
        p: [186, 92],
        z: [185, 115, 3.1],
        vak: [[172, 118, 40, 34]],
        t: {
          m: ['Wit voorhoofd', 'Een klein vlekje boven de snavel.'],
          v: ['Bruin voorhoofd', 'Zonder witte vlek.'],
          j: ['Bruin voorhoofd', 'Met lichte vlekjes.']
        }
      },
      {
        n: 'borst',
        p: [168, 300],
        z: [185, 295, 2.5],
        vak: [[182, 296, 50, 82]],
        t: { m: ['Witte borst', 'Zonder streepjes.'], v: ['Roomwitte borst', 'Zonder streepjes.'], j: ['Borst met vlekjes', 'Die verdwijnen later.'] }
      },
      {
        n: 'vleugelvlek',
        p: [298, 320],
        z: [300, 310, 2.8],
        vak: [[304, 314, 56, 46]],
        t: {
          m: ['Grote witte vlek', 'Zie je al van ver.'],
          v: ['Witte vlek', 'Kleiner dan bij de man.'],
          j: ['Witte vlek', 'Klein, maar wel duidelijk.']
        }
      },
      {
        n: 'rug',
        p: [396, 264],
        z: [380, 270, 2.6],
        vak: [[388, 276, 40, 52]],
        t: { m: ['Zwarte rug', 'Alleen in de lente en zomer.'], v: ['Bruine rug', 'De man is hier zwart.'], j: ['Bruine rug', 'Met lichte vlekjes.'] }
      },
      {
        n: 'staart',
        p: [566, 600],
        z: [560, 585, 2.6],
        vak: [[566, 590, 62, 62]],
        t: { m: ['Witte rand', 'Aan een zwarte staart.'], v: ['Witte rand', 'Aan een donkere staart.'], j: ['Witte rand', 'Aan een donkere staart.'] }
      }
    ],
    les: () => plaatRij('bontevliegenvanger', ['tik m 1', 'kleed v', 'tik m 3', 'kop j', 'tik m 5', 'kleed j', 'kop v', 'tik v 3'])
  },
  grauwevliegenvanger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijsbruine kop met een gestreepte kruin', j: 'Kop met lichte vlekjes' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met lichte vlekjes op de rug.'] },
    uit: [215, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [98, 182],
        z: [135, 166, 3.1],
        vak: [[122, 164, 38, 24]],
        t: { m: ['Dunne snavel', 'Voor vliegen en andere insecten.'], j: ['Dunne snavel', 'Met nog een gele mondhoek.'] }
      },
      {
        n: 'kruin',
        p: [216, 96],
        z: [210, 110, 3],
        vak: [[208, 108, 58, 30]],
        t: { m: ['Gestreepte kruin', 'Van dichtbij goed te zien.'], j: ['Kruin met vlekjes', 'Donkere en lichte vlekjes.'] }
      },
      {
        n: 'borst',
        p: [168, 290],
        z: [185, 290, 2.5],
        vak: [[180, 292, 54, 82]],
        t: { m: ['Zachte streepjes', 'Een bonte vliegenvanger heeft die niet.'], j: ['Borst met vlekjes', 'Later worden het streepjes.'] }
      },
      {
        n: 'vleugel',
        p: [346, 376],
        z: [360, 360, 2.4],
        vak: [[346, 360, 68, 76]],
        t: { m: ['Vleugel zonder wit', 'Alleen met lichte randjes.'], j: ['Vleugel zonder wit', 'Met brede lichte randjes.'] }
      },
      {
        n: 'rug',
        p: [400, 262],
        z: [380, 270, 2.6],
        vak: [[392, 276, 42, 52]],
        t: { m: ['Grijsbruine rug', 'Zonder opvallende vlekken.'], j: ['Bruine rug', 'Met lichte vlekjes.'] }
      },
      {
        n: 'staart',
        p: [584, 606],
        z: [575, 600, 2.6],
        vak: [[582, 604, 64, 64]],
        t: { m: ['Lange staart', 'Zonder witte randen.'], j: ['Lange staart', 'Zonder witte randen.'] }
      }
    ],
    les: () => plaatRij('grauwevliegenvanger', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 3'])
  },
  fazant: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Groene kop met een rode wang', v: 'Bruine kop met een lichte wang', j: 'Bruine kop met een gele mondhoek' },
    heel: {
      m: ['Man', 'Elke veer heeft een andere kleur.'],
      v: ['Vrouw', 'Zo bruin als de grond waarop ze broedt.'],
      j: ['Jonge vogel', 'De staart moet nog groeien.']
    },
    uit: [200, 205, 310],
    d: [
      {
        n: 'snavel',
        p: [104, 212],
        z: [135, 200, 3.2],
        vak: [[122, 196, 36, 28]],
        t: { m: ['Lichte snavel', 'Kort en stevig.'], v: ['Bruine snavel', 'Kort en stevig.'], j: ['Bruine snavel', 'Met nog een gele mondhoek.'] }
      },
      {
        n: 'wang',
        p: [196, 160],
        z: [185, 175, 3.2],
        vak: [[186, 176, 34, 34]],
        t: {
          m: ['Rode wang', 'Kale huid. In het voorjaar is die extra fel.'],
          v: ['Lichte wang', 'Zonder rood.'],
          j: ['Lichte wang', 'Een jonge man krijgt later een rode.']
        }
      },
      {
        n: 'hals',
        p: [222, 280],
        z: [220, 275, 3],
        vak: [[218, 276, 42, 30]],
        t: {
          m: ['Witte ring', 'Niet elke man heeft er een.'],
          v: ['Hals zonder ring', 'Bruin met kleine streepjes.'],
          j: ['Hals zonder ring', 'Bruin met kleine streepjes.']
        }
      },
      {
        n: 'borst',
        p: [206, 380],
        z: [220, 370, 2.6],
        vak: [[224, 374, 46, 64]],
        t: {
          m: ['Koperen borst', 'Met donkere schubben.'],
          v: ['Borst met vlekken', 'Elke veer heeft een donker boogje.'],
          j: ['Borst met vlekken', 'Elke veer heeft een donker boogje.']
        }
      },
      {
        n: 'rug',
        p: [348, 320],
        z: [350, 325, 2.6],
        vak: [[344, 322, 78, 48]],
        t: { m: ['Bonte rug', 'Goud, zwart en groen door elkaar.'], v: ['Bruine rug', 'Met lichte zomen.'], j: ['Bruine rug', 'Met lichte zomen.'] }
      },
      {
        n: 'staart',
        p: [562, 500],
        z: [590, 520, 2.2],
        vak: [[600, 526, 112, 66]],
        t: {
          m: ['Lange staart', 'Wel 35 tot 45 centimeter.'],
          v: ['Puntige staart', 'Korter dan bij de man.'],
          j: ['Korte staart', 'Die wordt nog veel langer.']
        }
      }
    ],
    les: () => plaatRij('fazant', ['tik m 1', 'kleed v', 'tik m 5', 'kop j', 'tik m 3', 'kleed j', 'kop v', 'tik v 5'])
  },
  patrijs: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Oranje gezicht', v: 'Lichter oranje gezicht', j: 'Bruine kop zonder oranje' },
    heel: {
      m: ['Man', 'Met een duidelijk hoefijzer op de buik.'],
      v: ['Vrouw', 'Haar buikvlek is klein en vaag.'],
      j: ['Jonge vogel', 'Geelbruin met lichte streepjes.']
    },
    uit: [225, 215, 320],
    d: [
      {
        n: 'gezicht',
        p: [206, 180],
        z: [205, 195, 3.1],
        vak: [[208, 200, 42, 44]],
        t: {
          m: ['Oranje gezicht', 'Van de snavel tot de keel.'],
          v: ['Oranje gezicht', 'Iets bleker dan bij de man.'],
          j: ['Bruin gezicht', 'Het oranje komt na een paar maanden.']
        }
      },
      {
        n: 'borst',
        p: [212, 340],
        z: [230, 335, 2.5],
        vak: [[228, 338, 52, 72]],
        t: {
          m: ['Grijze borst', 'Met heel fijne golfjes.'],
          v: ['Grijze borst', 'Met heel fijne golfjes.'],
          j: ['Bruine borst', 'Met lichte streepjes.']
        }
      },
      {
        n: 'hoefijzer',
        p: [312, 498],
        z: [325, 490, 2.6],
        vak: [[326, 492, 64, 54]],
        t: {
          m: ['Donker hoefijzer', 'Zijn beste kenmerk.'],
          v: ['Vage vlek', 'Soms ontbreekt die helemaal.'],
          j: ['Lichte buik', 'Nog zonder vlek.']
        }
      },
      {
        n: 'flank',
        p: [474, 490],
        z: [455, 480, 2.6],
        vak: [[460, 478, 68, 44]],
        t: {
          m: ['Bruine banden', 'Op een grijze flank.'],
          v: ['Bruine banden', 'Op een grijze flank.'],
          j: ['Streepjes op de flank', 'De banden komen later.']
        }
      },
      {
        n: 'rug',
        p: [404, 330],
        z: [400, 335, 2.6],
        vak: [[396, 336, 84, 58]],
        t: {
          m: ['Bruine rug', 'Zo valt hij niet op in het veld.'],
          v: ['Bruine rug', 'Zo valt ze niet op in het veld.'],
          j: ['Bruine rug', 'Zo valt hij niet op in het veld.']
        }
      },
      {
        n: 'staart',
        p: [624, 522],
        z: [610, 515, 2.8],
        vak: [[614, 516, 54, 50]],
        t: {
          m: ['Roodbruine staart', 'Die zie je als hij wegvliegt.'],
          v: ['Roodbruine staart', 'Die zie je als ze wegvliegt.'],
          j: ['Roodbruine staart', 'Die zie je als hij wegvliegt.']
        }
      }
    ],
    les: () => plaatRij('patrijs', ['tik m 2', 'kleed v', 'tik m 0', 'kop j', 'tik m 3', 'kleed j', 'kop v', 'tik v 5'])
  },
  kwartel: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Donker anker op de keel', v: 'Lichte keel zonder anker', j: 'Lichte keel en een gele mondhoek' },
    heel: {
      m: ['Man', 'Met een donker anker op de keel.'],
      v: ['Vrouw', 'Met vlekjes op de borst.'],
      j: ['Jonge vogel', 'Lichter, en lijkt op de vrouw.']
    },
    uit: [240, 265, 320],
    d: [
      {
        n: 'wenkbrauw',
        p: [250, 204],
        z: [235, 215, 3.1],
        vak: [[236, 214, 56, 30]],
        t: {
          m: ['Lichte wenkbrauw', 'Een lange streep boven het oog.'],
          v: ['Lichte wenkbrauw', 'Een lange streep boven het oog.'],
          j: ['Lichte wenkbrauw', 'Een lange streep boven het oog.']
        }
      },
      {
        n: 'keel',
        p: [208, 292],
        z: [215, 285, 3.1],
        vak: [[214, 288, 40, 36]],
        t: {
          m: ['Donker anker', 'Alleen een man heeft dat.'],
          v: ['Lichte keel', 'Zonder donker anker.'],
          j: ['Lichte keel', 'Zonder donker anker.']
        }
      },
      {
        n: 'borst',
        p: [212, 392],
        z: [230, 385, 2.5],
        vak: [[232, 386, 48, 58]],
        t: {
          m: ['Warmbruine borst', 'Met dunne lichte streepjes.'],
          v: ['Borst met vlekjes', 'Zo herken je de vrouw.'],
          j: ['Borst met vlekjes', 'Lijkt op die van de vrouw.']
        }
      },
      {
        n: 'flank',
        p: [392, 498],
        z: [390, 490, 2.4],
        vak: [[392, 492, 86, 46]],
        t: { m: ['Lichte strepen', 'Net grassprietjes.'], v: ['Lichte strepen', 'Net grassprietjes.'], j: ['Lichte strepen', 'Net grassprietjes.'] }
      },
      {
        n: 'rug',
        p: [414, 322],
        z: [410, 325, 2.5],
        vak: [[406, 330, 96, 60]],
        t: {
          m: ['Strepen op de rug', 'Zo zie je hem niet in het graan.'],
          v: ['Strepen op de rug', 'Zo zie je haar niet in het graan.'],
          j: ['Strepen op de rug', 'Zo zie je hem niet in het graan.']
        }
      },
      {
        n: 'staart',
        p: [592, 498],
        z: [580, 495, 2.9],
        vak: [[588, 494, 40, 42]],
        t: {
          m: ['Heel korte staart', 'Je ziet hem bijna niet.'],
          v: ['Heel korte staart', 'Je ziet hem bijna niet.'],
          j: ['Heel korte staart', 'Je ziet hem bijna niet.']
        }
      }
    ],
    les: () => plaatRij('kwartel', ['tik m 1', 'kleed v', 'tik m 4', 'kop j', 'tik m 0', 'kleed j', 'kop v', 'tik v 2'])
  },
  gelekwikstaart: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Blauwgrijze kop met een witte wenkbrauw', v: 'Grijsgroene kop en een lichte keel', j: 'Bruine kop en een gele mondhoek' },
    heel: { m: ['Man', 'Zo geel als een boterbloem.'], v: ['Vrouw', 'Zachter van kleur.'], j: ['Jonge vogel', 'Nog bijna zonder geel.'] },
    uit: [215, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [98, 186],
        z: [135, 166, 3.1],
        vak: [[126, 164, 38, 24]],
        t: { m: ['Dunne snavel', 'Voor insecten.'], v: ['Dunne snavel', 'Voor insecten.'], j: ['Dunne snavel', 'Met nog een gele mondhoek.'] }
      },
      {
        n: 'wenkbrauw',
        p: [208, 110],
        z: [205, 122, 3.1],
        vak: [[206, 120, 58, 26]],
        t: {
          m: ['Witte wenkbrauw', 'Op een blauwgrijze kop.'],
          v: ['Lichte wenkbrauw', 'Minder wit dan bij de man.'],
          j: ['Lichte wenkbrauw', 'Op een bruine kop.']
        }
      },
      {
        n: 'borst',
        p: [168, 300],
        z: [190, 300, 2.5],
        vak: [[186, 300, 54, 82]],
        t: {
          m: ['Gele borst', 'Helemaal egaal.'],
          v: ['Lichtgele borst', 'Bleker dan bij de man.'],
          j: ['Lichte borst', 'Met een donkere vlek bovenaan.']
        }
      },
      {
        n: 'vleugel',
        p: [326, 366],
        z: [335, 350, 2.5],
        vak: [[326, 350, 66, 72]],
        t: {
          m: ['Donkere vleugel', 'Met lichte randen.'],
          v: ['Donkere vleugel', 'Met lichte randen.'],
          j: ['Donkere vleugel', 'Met lichte randen.']
        }
      },
      {
        n: 'rug',
        p: [396, 264],
        z: [380, 270, 2.6],
        vak: [[388, 278, 42, 54]],
        t: {
          m: ['Groene rug', 'Bij een witte kwikstaart is die grijs.'],
          v: ['Grijsgroene rug', 'Minder groen dan bij de man.'],
          j: ['Bruine rug', 'Het groen komt later.']
        }
      },
      {
        n: 'staart',
        p: [632, 628],
        z: [620, 620, 2.2],
        vak: [[628, 626, 84, 84]],
        t: {
          m: ['Lange staart', 'Die wipt steeds op en neer.'],
          v: ['Lange staart', 'Die wipt steeds op en neer.'],
          j: ['Lange staart', 'Die wipt steeds op en neer.']
        }
      }
    ],
    les: () => plaatRij('gelekwikstaart', ['tik m 1', 'kleed v', 'tik m 4', 'kop j', 'tik m 5', 'kleed j', 'kop v', 'tik v 2'])
  },
  graspieper: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Gestreepte kruin en een dunne snavel', j: 'Kruin met vlekjes' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met lichte vlekjes op de rug.'] },
    uit: [215, 175, 310],
    d: [
      {
        n: 'snavel',
        p: [94, 190],
        z: [130, 172, 3.1],
        vak: [[120, 172, 38, 24]],
        t: { m: ['Dunne snavel', 'Donker, met een gele onderkant.'], j: ['Dunne snavel', 'Met nog een gele mondhoek.'] }
      },
      {
        n: 'kruin',
        p: [216, 102],
        z: [210, 115, 3],
        vak: [[210, 112, 64, 32]],
        t: { m: ['Gestreepte kruin', 'Zonder kuifje.'], j: ['Kruin met vlekjes', 'Zonder kuifje.'] }
      },
      {
        n: 'borst',
        p: [164, 304],
        z: [185, 300, 2.5],
        vak: [[182, 304, 52, 82]],
        t: { m: ['Streepjes op de borst', 'Op een lichtgele ondergrond.'], j: ['Streepjes op de borst', 'Iets bruiner dan bij zijn ouders.'] }
      },
      {
        n: 'vleugel',
        p: [348, 360],
        z: [350, 355, 2.4],
        vak: [[346, 356, 72, 78]],
        t: { m: ['Bruine vleugel', 'Met lichte randen.'], j: ['Bruine vleugel', 'Met brede lichte randen.'] }
      },
      {
        n: 'teen',
        p: [292, 632],
        z: [280, 615, 2.7],
        vak: [[278, 614, 70, 48]],
        t: { m: ['Lange nagel', 'Aan de achterteen, handig in het gras.'], j: ['Lange nagel', 'Aan de achterteen, handig in het gras.'] }
      },
      {
        n: 'staart',
        p: [578, 602],
        z: [570, 595, 2.5],
        vak: [[574, 596, 68, 68]],
        t: { m: ['Witte randen', 'Die zie je als hij opvliegt.'], j: ['Witte randen', 'Die zie je als hij opvliegt.'] }
      }
    ],
    les: () => plaatRij('graspieper', ['tik m 2', 'kleed j', 'tik m 5', 'kop j', 'tik m 1', 'kleed m', 'kop m', 'tik j 5'])
  },
  smient: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Roodbruine kop met een geel voorhoofd', v: 'Bruine kop en een kleine snavel', j: 'Warmbruin dons' },
    heel: { m: ['Man', 'In de zomer lijkt hij op een vrouw.'], v: ['Vrouw', 'Warmbruin gevlekt.'], j: ['Kuiken', 'Met een streep door het oog.'] },
    uit: [215, 240, 320],
    uitk: { j: [265, 310, 260] },
    d: [
      {
        n: 'snavel',
        p: [138, 268],
        z: [145, 262, 3],
        vak: [[142, 264, 44, 30]],
        t: {
          m: ['Korte snavel', 'Blauwgrijs met een zwarte punt.'],
          v: ['Korte snavel', 'Blauwgrijs met een zwarte punt.'],
          j: ['Klein snaveltje', 'Grijs.']
        },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'kop',
        p: [212, 180],
        z: [220, 210, 2.7],
        vak: [[212, 186, 54, 36]],
        t: {
          m: ['Geel voorhoofd', 'Daaraan zie je meteen dat het een smient is.'],
          v: ['Bruine kop', 'Met kleine donkere vlekjes.'],
          j: ['Donkere kruin', 'Op warmbruin dons.']
        },
        q: { m: 'het gele voorhoofd' },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'borst',
        p: [204, 430],
        z: [215, 425, 2.2],
        vak: [[204, 430, 56, 90]],
        t: {
          m: ['Roze borst', 'Zacht van kleur, boven een witte buik.'],
          v: ['Bruine borst', 'Elke veer heeft een lichte rand.'],
          j: ['Warmbruine borst', 'Zacht dons.']
        },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'vleugel',
        p: [546, 434],
        z: [460, 430, 2],
        vak: [[546, 434, 54, 36]],
        t: {
          m: ['Groene spiegel', 'Bij het vliegen zie je ook een groot wit vlak.'],
          v: ['Donkere spiegel', 'Minder fel dan bij de man.'],
          j: ['Lichte vlekken op de rug', 'De vleugels groeien later.']
        },
        q: { m: 'de groene spiegel', v: 'de donkere spiegel' },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'flank',
        p: [410, 516],
        z: [410, 510, 2.1],
        vak: [[410, 514, 150, 42]],
        t: {
          m: ['Grijze flank', 'Vol fijne golflijntjes.'],
          v: ['Gevlekte flank', 'Warmbruin met lichte randen.'],
          j: ['Lichte flank', 'Onder de donkere rug.']
        },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'staart',
        p: [676, 500],
        z: [665, 480, 2.5],
        vak: [[672, 496, 60, 46]],
        t: {
          m: ['Zwarte achterkant', 'Met een witte vlek ervoor.'],
          v: ['Bruine achterkant', 'Zonder zwart.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { m: 'de zwarte achterkant', v: 'de bruine achterkant', j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('smient', ['tik m 1', 'kleed v', 'tik m 2', 'kop j', 'tik m 3', 'kleed j', 'kop v', 'tik v 0'])
  },
  tafeleend: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Roodbruine kop met een rood oog', v: 'Bruine kop met een licht streepje', j: 'Bruin met geel dons' },
    heel: { m: ['Man', 'Rood, zwart en grijs: drie vlakken.'], v: ['Vrouw', 'Zacht bruin en grijs.'], j: ['Kuiken', 'Donkerbruin met geel.'] },
    uit: [215, 240, 320],
    uitk: { j: [265, 310, 260] },
    d: [
      {
        n: 'snavel',
        p: [122, 272],
        z: [145, 262, 3],
        vak: [[134, 264, 50, 30]],
        t: {
          m: ['Blauwgrijze snavel', 'Met een donkere punt.'],
          v: ['Grijze snavel', 'Donkerder dan bij de man.'],
          j: ['Donker snaveltje', 'Grijs.']
        },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'kop',
        p: [254, 200],
        z: [230, 215, 2.7],
        vak: [[238, 208, 66, 50]],
        t: {
          m: ['Roodbruine kop', 'Met een fel rood oog.'],
          v: ['Licht streepje', 'Net achter het bruine oog.'],
          j: ['Donkere kruin', 'Op geel dons.']
        },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'borst',
        p: [204, 430],
        z: [215, 425, 2.2],
        vak: [[204, 430, 56, 90]],
        t: {
          m: ['Zwarte borst', 'Scherp afgesneden van de grijze flank.'],
          v: ['Bruine borst', 'Donkerder dan de flank.'],
          j: ['Gele borst', 'Zacht dons.']
        },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'vleugel',
        p: [440, 416],
        z: [450, 425, 2],
        vak: [[440, 414, 100, 34]],
        t: {
          m: ['Lichtgrijze vleugel', 'Vol fijne lijntjes.'],
          v: ['Grijsbruine vleugel', 'Met lichte randen.'],
          j: ['Gele vlekken op de rug', 'De vleugels groeien later.']
        },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'flank',
        p: [410, 516],
        z: [410, 510, 2.1],
        vak: [[410, 514, 150, 42]],
        t: {
          m: ['Lichtgrijze flank', 'Van ver lijkt hij bijna wit.'],
          v: ['Grijsbruine flank', 'Lichter dan de borst.'],
          j: ['Gele flank', 'Onder de donkere rug.']
        },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'staart',
        p: [676, 500],
        z: [665, 480, 2.5],
        vak: [[672, 496, 60, 46]],
        t: {
          m: ['Zwarte achterkant', 'Net zo donker als zijn borst.'],
          v: ['Bruine achterkant', 'Net zo donker als haar borst.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { m: 'de zwarte achterkant', v: 'de bruine achterkant', j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('tafeleend', ['tik m 1', 'kleed v', 'tik m 2', 'kop j', 'tik m 4', 'kleed j', 'kop v', 'tik v 1'])
  },
  pijlstaart: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Donkerbruine kop met een witte streep', v: 'Lichtbruine kop op een lange hals', j: 'Grijsbruin met licht dons' },
    heel: {
      m: ['Man', 'Slank, met een lange hals en staart.'],
      v: ['Vrouw', 'Lichtbruin en net zo slank.'],
      j: ['Kuiken', 'Grijzer dan andere kuikens.']
    },
    uit: [215, 205, 330],
    uitk: { j: [265, 310, 260] },
    d: [
      {
        n: 'snavel',
        p: [130, 238],
        z: [145, 232, 3],
        vak: [[138, 234, 50, 32]],
        t: {
          m: ['Blauwgrijze snavel', 'Slank, met een donkere streep.'],
          v: ['Grijze snavel', 'Zonder oranje.'],
          j: ['Grijs snaveltje', 'Zonder oranje.']
        },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'hals',
        p: [278, 240],
        z: [265, 250, 2.7],
        vak: [[278, 244, 30, 62]],
        t: {
          m: ['Witte streep', 'Die loopt van de borst tot achter het oog.'],
          v: ['Lange hals', 'Slanker dan bij een wilde eend.'],
          j: ['Donkere kruin', 'Op licht dons.']
        },
        q: { m: 'de witte streep', v: 'de lange hals', j: 'de kop' },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'borst',
        p: [204, 430],
        z: [215, 425, 2.2],
        vak: [[204, 430, 56, 90]],
        t: { m: ['Witte borst', 'Die valt al van ver op.'], v: ['Gevlekte borst', 'Lichtbruin.'], j: ['Lichte borst', 'Zacht dons.'] },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'vleugel',
        p: [546, 434],
        z: [460, 430, 2],
        vak: [[546, 434, 54, 36]],
        t: {
          m: ['Groene spiegel', 'Onder lange zwarte en gele sierveren.'],
          v: ['Bruine spiegel', 'Met een lichte achterrand.'],
          j: ['Lichte vlekken op de rug', 'De vleugels groeien later.']
        },
        q: { m: 'de groene spiegel', v: 'de bruine spiegel' },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'flank',
        p: [410, 516],
        z: [410, 510, 2.1],
        vak: [[410, 514, 150, 42]],
        t: {
          m: ['Grijze flank', 'Vol fijne golflijntjes.'],
          v: ['Gevlekte flank', 'Met lichte randen.'],
          j: ['Lichte flank', 'Onder de donkere rug.']
        },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'staart',
        p: [716, 414],
        z: [695, 430, 2.3],
        vak: [[710, 414, 66, 64]],
        t: {
          m: ['Pijlstaart', 'Twee lange, spitse veren in het midden.'],
          v: ['Spitse staart', 'Korter dan bij de man.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { m: 'de lange staart', v: 'de spitse staart', j: 'de plek van de staart' },
        bij: {
          v: { p: [730, 446], z: [695, 440, 2.4], vak: [[716, 448, 60, 28]] },
          j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] }
        }
      }
    ],
    les: () => plaatRij('pijlstaart', ['tik m 5', 'kleed v', 'tik m 1', 'kop j', 'tik m 2', 'kleed j', 'kop v', 'tik v 1'])
  },
  krakeend: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Grijsbruine kop en een donkere snavel', v: 'Oranje rand aan de snavel', j: 'Geel met bruin dons' },
    heel: {
      m: ['Man', 'Van ver saai, van dichtbij prachtig.'],
      v: ['Vrouw', 'Lijkt op een wilde eend, maar slanker.'],
      j: ['Kuiken', 'Geel met bruin.']
    },
    uit: [215, 240, 320],
    uitk: { j: [265, 310, 260] },
    d: [
      {
        n: 'snavel',
        p: [118, 274],
        z: [145, 262, 3],
        vak: [[130, 266, 52, 32]],
        t: {
          m: ['Donkere snavel', 'Smaller dan bij een wilde eend.'],
          v: ['Oranje snavelrand', 'Netjes langs de zijkant.'],
          j: ['Klein snaveltje', 'Bruin.']
        },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'kop',
        p: [254, 196],
        z: [230, 215, 2.7],
        vak: [[238, 206, 66, 50]],
        t: { m: ['Grijsbruine kop', 'Met fijne spikkels.'], v: ['Lichtbruine kop', 'Met een donkere kruin.'], j: ['Donkere kruin', 'Op geel dons.'] },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'borst',
        p: [194, 430],
        z: [215, 425, 2.2],
        vak: [[200, 430, 54, 90]],
        t: {
          m: ['Borst vol halve maantjes', 'Zwart en wit door elkaar.'],
          v: ['Gevlekte borst', 'Elke veer heeft een lichte rand.'],
          j: ['Gele borst', 'Zacht dons.']
        },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'vleugel',
        p: [546, 430],
        z: [460, 430, 2],
        vak: [[544, 428, 54, 36]],
        t: {
          m: ['Wit vlak', 'Dat heeft geen andere grondeleend hier.'],
          v: ['Wit vlak', 'Daaraan herken je haar.'],
          j: ['Gele vlekken op de rug', 'De vleugels groeien later.']
        },
        q: { m: 'het witte vlak', v: 'het witte vlak' },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'flank',
        p: [410, 520],
        z: [410, 510, 2.1],
        vak: [[410, 516, 150, 40]],
        t: {
          m: ['Grijze flank', 'Vol fijne golflijntjes.'],
          v: ['Gevlekte flank', 'Met lichte randen.'],
          j: ['Gele flank', 'Onder de donkere rug.']
        },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'staart',
        p: [676, 500],
        z: [665, 480, 2.5],
        vak: [[672, 496, 60, 46]],
        t: {
          m: ['Zwarte achterkant', 'Die zie je al van ver.'],
          v: ['Bruine achterkant', 'Zonder zwart.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { m: 'de zwarte achterkant', v: 'de bruine achterkant', j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('krakeend', ['tik m 3', 'kleed v', 'tik m 5', 'kop j', 'tik m 2', 'kleed j', 'kop v', 'tik v 0'])
  },
  bergeend: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Kuiken' },
    kop: { m: 'Rode snavel met een knobbel', v: 'Rode snavel zonder knobbel', j: 'Zwart met wit dons' },
    heel: { m: ['Man', 'Een grote, bonte eend.'], v: ['Vrouw', 'Iets kleiner dan de man.'], j: ['Kuiken', 'Zwart met wit, en meteen herkenbaar.'] },
    uit: [205, 225, 330],
    uitk: { j: [265, 310, 260] },
    d: [
      {
        n: 'snavel',
        p: [128, 248],
        z: [150, 232, 3],
        vak: [[140, 234, 56, 42]],
        t: {
          m: ['Rode snavel', 'Met een knobbel in het voorjaar.'],
          v: ['Rode snavel', 'Zonder knobbel.'],
          j: ['Grijsroze snaveltje', 'Dat wordt later rood.']
        },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'kop',
        p: [256, 196],
        z: [230, 205, 2.7],
        vak: [[244, 206, 64, 62]],
        t: {
          m: ['Groenzwarte kop', 'In de zon glanst hij groen.'],
          v: ['Groenzwarte kop', 'Vaak met witte vlekjes bij de snavel.'],
          j: ['Zwarte kruin', 'Op wit dons.']
        },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'borst',
        p: [210, 424],
        z: [225, 425, 2.3],
        vak: [[214, 426, 62, 64]],
        t: {
          m: ['Oranjebruine band', 'Die loopt helemaal rond zijn borst.'],
          v: ['Oranjebruine band', 'Vaak iets lichter dan bij de man.'],
          j: ['Witte borst', 'Zacht dons.']
        },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'vleugel',
        p: [546, 430],
        z: [460, 430, 2],
        vak: [[544, 428, 54, 38]],
        t: {
          m: ['Groene spiegel', 'Tussen zwart en oranjebruin.'],
          v: ['Groene spiegel', 'Tussen zwart en oranjebruin.'],
          j: ['Witte vlekken op de rug', 'De vleugels groeien later.']
        },
        q: { m: 'de groene spiegel', v: 'de groene spiegel' },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'flank',
        p: [420, 520],
        z: [410, 510, 2.1],
        vak: [[416, 516, 150, 40]],
        t: {
          m: ['Witte flank', 'Met een donkere streep over de buik.'],
          v: ['Witte flank', 'Met een donkere streep over de buik.'],
          j: ['Witte flank', 'Onder de donkere rug.']
        },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'staart',
        p: [740, 442],
        z: [700, 450, 2.4],
        vak: [[726, 444, 48, 28]],
        t: {
          m: ['Witte staart', 'Met een zwart puntje.'],
          v: ['Witte staart', 'Met een zwart puntje.'],
          j: ['Nog geen staart', 'De staartveren groeien later.']
        },
        q: { j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('bergeend', ['tik m 0', 'kleed v', 'tik m 2', 'kop j', 'tik m 3', 'kleed j', 'kop v', 'tik v 2'])
  },
  glanskop: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Glanzend zwarte pet', j: 'Doffe pet en een gele mondhoek' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'In september lijkt hij al op zijn ouders.'] },
    uit: [215, 165, 310],
    d: [
      {
        n: 'pet',
        p: [230, 96],
        z: [220, 115, 3],
        vak: [[222, 104, 72, 34]],
        t: { m: ['Glanzende pet', 'In het licht zie je een blauwe glans.'], j: ['Doffe pet', 'Nog zonder glans.'] }
      },
      {
        n: 'bef',
        p: [148, 206],
        z: [165, 200, 3.2],
        vak: [[146, 200, 28, 28]],
        t: { m: ['Kleine bef', 'Alleen een vlekje onder de snavel.'], j: ['Kleine bef', 'Alleen een vlekje onder de snavel.'] }
      },
      {
        n: 'wang',
        p: [248, 208],
        z: [235, 205, 3],
        vak: [[234, 204, 56, 38]],
        t: { m: ['Lichte wang', 'Achteraan een beetje bruin.'], j: ['Lichte wang', 'Achteraan een beetje bruin.'] }
      },
      {
        n: 'vleugel',
        p: [372, 376],
        z: [365, 360, 2.5],
        vak: [[364, 370, 74, 80]],
        t: { m: ['Effen vleugel', 'Zonder lichte baan.'], j: ['Effen vleugel', 'Soms met een vage lichte rand.'] }
      },
      {
        n: 'flank',
        p: [262, 424],
        z: [270, 410, 2.5],
        vak: [[256, 414, 64, 60]],
        t: { m: ['Grijswitte flank', 'Bij de matkop is die warmer van kleur.'], j: ['Grijswitte flank', 'Bij de matkop is die warmer van kleur.'] }
      },
      {
        n: 'staart',
        p: [590, 592],
        z: [575, 580, 2.5],
        vak: [[582, 584, 64, 64]],
        t: { m: ['Bruine staart', 'Effen van kleur.'], j: ['Bruine staart', 'Effen van kleur.'] }
      }
    ],
    les: () => plaatRij('glanskop', ['tik m 0', 'kleed j', 'tik m 1', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 0'])
  },
  matkop: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Doffe pet tot in de nek', j: 'Bruinzwarte pet en een gele mondhoek' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Iets grijzer dan zijn ouders.'] },
    uit: [215, 165, 310],
    d: [
      {
        n: 'pet',
        p: [230, 96],
        z: [220, 115, 3],
        vak: [[222, 104, 72, 34]],
        t: { m: ['Doffe pet', 'Zwart zonder glans, tot ver in de nek.'], j: ['Doffe pet', 'Een beetje bruin.'] }
      },
      {
        n: 'bef',
        p: [148, 216],
        z: [165, 205, 3.2],
        vak: [[152, 212, 34, 36]],
        t: { m: ['Grote bef', 'Groter dan bij een glanskop.'], j: ['Grote bef', 'Groter dan bij een glanskop.'] }
      },
      {
        n: 'wang',
        p: [246, 204],
        z: [235, 205, 3],
        vak: [[230, 202, 56, 38]],
        t: { m: ['Witte wang', 'Helemaal wit, ook achteraan.'], j: ['Witte wang', 'Helemaal wit, ook achteraan.'] }
      },
      {
        n: 'vleugel',
        p: [384, 372],
        z: [375, 365, 2.5],
        vak: [[380, 372, 62, 82]],
        t: { m: ['Lichte baan', 'Gemaakt van lichte veerranden.'], j: ['Lichte baan', 'Gemaakt van lichte veerranden.'] },
        q: { m: 'de lichte baan', j: 'de lichte baan' }
      },
      {
        n: 'flank',
        p: [262, 424],
        z: [270, 410, 2.5],
        vak: [[256, 414, 64, 60]],
        t: { m: ['Warme flank', 'Geelbruin van kleur.'], j: ['Warme flank', 'Geelbruin van kleur.'] }
      },
      {
        n: 'staart',
        p: [590, 592],
        z: [575, 580, 2.5],
        vak: [[582, 584, 64, 64]],
        t: { m: ['Bruine staart', 'Effen van kleur.'], j: ['Bruine staart', 'Effen van kleur.'] }
      }
    ],
    les: () => plaatRij('matkop', ['tik m 3', 'kleed j', 'tik m 0', 'kop j', 'tik m 1', 'kleed m', 'kop m', 'tik j 4'])
  },
  holenduif: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donker oog en een lichte snavel', j: 'Effen grijze kop en een doffe snavel' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Nog zonder groene glans.'] },
    uit: [190, 145, 300],
    d: [
      {
        n: 'snavel',
        p: [104, 128],
        z: [130, 118, 3.2],
        vak: [[108, 126, 34, 22]],
        t: { m: ['Gele snavel', 'Met een roze begin.'], j: ['Doffe snavel', 'Grijsbruin.'] }
      },
      {
        n: 'hals',
        p: [222, 150],
        z: [205, 150, 3],
        vak: [[220, 152, 34, 46]],
        t: { m: ['Groene glans', 'Een houtduif heeft hier wit.'], j: ['Grijze hals', 'De glans komt later.'] },
        q: { m: 'de groene glans' }
      },
      {
        n: 'borst',
        p: [168, 304],
        z: [185, 300, 2.5],
        vak: [[170, 300, 52, 72]],
        t: { m: ['Roze borst', 'Zachtroze, net als bij een houtduif.'], j: ['Grijsroze borst', 'Nog flets.'] }
      },
      {
        n: 'vleugel',
        p: [300, 292],
        z: [310, 300, 2.6],
        vak: [[298, 296, 66, 66]],
        t: { m: ['Donkere bandjes', 'En nergens een witte streep.'], j: ['Donkere bandjes', 'En nergens een witte streep.'] },
        q: { m: 'de donkere bandjes', j: 'de donkere bandjes' }
      },
      {
        n: 'poot',
        p: [330, 540],
        z: [315, 555, 2.8],
        vak: [[308, 554, 60, 56]],
        t: { m: ['Roze poten', 'Met vier tenen.'], j: ['Roze poten', 'Met vier tenen.'] }
      },
      {
        n: 'staart',
        p: [634, 634],
        z: [610, 610, 2.5],
        vak: [[626, 626, 50, 50]],
        t: { m: ['Zwarte staartpunt', 'Als een brede band.'], j: ['Zwarte staartpunt', 'Als een brede band.'] }
      }
    ],
    les: () => plaatRij('holenduif', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik m 5', 'kleed m', 'kop m', 'tik j 3'])
  },
  roek: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Kale, lichte huid rond de snavel', j: 'Zwarte kop met veren tot aan de snavel' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Lijkt veel op een zwarte kraai.'] },
    uit: [165, 150, 310],
    d: [
      {
        n: 'snavel',
        p: [52, 172],
        z: [85, 155, 3],
        vak: [[68, 160, 44, 30]],
        t: { m: ['Spitse snavel', 'Slanker dan bij een zwarte kraai.'], j: ['Spitse snavel', 'Donkerder dan bij zijn ouders.'] }
      },
      {
        n: 'huid',
        p: [142, 146],
        z: [145, 140, 3.1],
        vak: [[136, 146, 26, 46]],
        t: { m: ['Kale huid', 'Grijswit. Daaraan herken je hem meteen.'], j: ['Zwarte veertjes', 'Die vallen na een half jaar uit.'] },
        q: { m: 'de kale huid', j: 'de zwarte veertjes bij de snavel' }
      },
      {
        n: 'borst',
        p: [166, 308],
        z: [185, 300, 2.5],
        vak: [[172, 304, 54, 76]],
        t: { m: ['Zwarte borst', 'Met een blauwe glans in de zon.'], j: ['Bruinzwarte borst', 'Nog bijna zonder glans.'] }
      },
      {
        n: 'vleugel',
        p: [376, 350],
        z: [370, 350, 2.4],
        vak: [[372, 350, 84, 84]],
        t: { m: ['Glanzende vleugel', 'Paars en blauw in de zon.'], j: ['Doffe vleugel', 'Nog bijna zonder glans.'] }
      },
      {
        n: 'broek',
        p: [298, 510],
        z: [300, 520, 2.7],
        vak: [[300, 512, 54, 36]],
        t: { m: ['Veren broek', 'Losse veren rond de poten.'], j: ['Veren broek', 'Daaraan herken je ook een jonge roek.'] }
      },
      {
        n: 'staart',
        p: [614, 614],
        z: [595, 600, 2.4],
        vak: [[606, 606, 70, 70]],
        t: { m: ['Zwarte staart', 'Aan het eind een beetje rond.'], j: ['Zwarte staart', 'Aan het eind een beetje rond.'] }
      }
    ],
    les: () => plaatRij('roek', ['tik m 1', 'kleed j', 'tik m 4', 'kop j', 'tik m 0', 'kleed m', 'kop m', 'tik j 4'])
  },
  boompieper: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Lichte wenkbrauw en een stevig snaveltje', j: 'Kruin met lichte vlekjes' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met lichte vlekjes op de rug.'] },
    uit: [215, 175, 310],
    d: [
      {
        n: 'snavel',
        p: [116, 176],
        z: [135, 168, 3.1],
        vak: [[122, 174, 36, 22]],
        t: { m: ['Dunne snavel', 'Iets steviger dan bij een graspieper.'], j: ['Dunne snavel', 'Met nog een gele mondhoek.'] }
      },
      {
        n: 'wenkbrauw',
        p: [226, 130],
        z: [215, 135, 3.1],
        vak: [[214, 134, 52, 22]],
        t: { m: ['Lichte wenkbrauw', 'Duidelijker dan bij een graspieper.'], j: ['Lichte wenkbrauw', 'Duidelijker dan bij een graspieper.'] }
      },
      {
        n: 'borst',
        p: [170, 300],
        z: [190, 300, 2.5],
        vak: [[186, 304, 54, 82]],
        t: { m: ['Dikke strepen', 'Op een warmgele borst.'], j: ['Dikke strepen', 'Op een lichtgele borst.'] },
        q: { m: 'de dikke strepen', j: 'de dikke strepen' }
      },
      {
        n: 'flank',
        p: [272, 440],
        z: [275, 430, 2.5],
        vak: [[268, 440, 58, 46]],
        t: { m: ['Dunne streepjes', 'Veel fijner dan op de borst.'], j: ['Dunne streepjes', 'Veel fijner dan op de borst.'] },
        q: { m: 'de dunne streepjes', j: 'de dunne streepjes' }
      },
      {
        n: 'vleugel',
        p: [362, 346],
        z: [360, 345, 2.4],
        vak: [[356, 346, 74, 80]],
        t: { m: ['Bruine vleugel', 'Met gele randen.'], j: ['Bruine vleugel', 'Met brede lichte randen.'] }
      },
      {
        n: 'staart',
        p: [628, 638],
        z: [600, 610, 2.4],
        vak: [[606, 616, 70, 70]],
        t: { m: ['Witte randen', 'Die zie je als hij opvliegt.'], j: ['Witte randen', 'Die zie je als hij opvliegt.'] }
      }
    ],
    les: () => plaatRij('boompieper', ['tik m 2', 'kleed j', 'tik m 3', 'kop j', 'tik m 1', 'kleed m', 'kop m', 'tik j 5'])
  },
  kolgans: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte vlek rond een roze snavel', j: 'Bruine kop zonder witte vlek' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'In zijn eerste winter ziet hij er zo uit.'] },
    uit: [210, 190, 330],
    d: [
      {
        n: 'snavel',
        p: [124, 192],
        z: [150, 180, 3],
        vak: [[140, 176, 46, 38]],
        t: { m: ['Roze snavel', 'Bij een grauwe gans is die groter en oranje.'], j: ['Bleke snavel', 'Met een donkere punt.'] }
      },
      {
        n: 'vlek',
        p: [200, 130],
        z: [195, 155, 3.1],
        vak: [[198, 152, 20, 46]],
        t: { m: ['Witte vlek', 'Dit is de kol.'], j: ['Donkere veertjes', 'De witte vlek komt later.'] },
        q: { m: 'de witte vlek', j: 'de donkere veertjes bij de snavel' }
      },
      {
        n: 'hals',
        p: [248, 256],
        z: [245, 255, 2.6],
        vak: [[246, 254, 44, 62]],
        t: { m: ['Bruine hals', 'Met dunne groeven.'], j: ['Bruine hals', 'Met dunne groeven.'] }
      },
      {
        n: 'buik',
        p: [262, 540],
        z: [290, 530, 2.3],
        vak: [[310, 536, 150, 30]],
        t: { m: ['Zwarte strepen', 'Elke vogel heeft een eigen patroon.'], j: ['Buik zonder strepen', 'Die komen later.'] },
        q: { m: 'de zwarte strepen', j: 'de buik' }
      },
      {
        n: 'vleugel',
        p: [506, 420],
        z: [470, 415, 2],
        vak: [[480, 414, 130, 40]],
        t: { m: ['Bruine vleugel', 'Met lichte randen.'], j: ['Bruine vleugel', 'Met lichte randen.'] }
      },
      {
        n: 'staart',
        p: [680, 506],
        z: [670, 490, 2.5],
        vak: [[676, 506, 60, 46]],
        t: { m: ['Witte achterkant', 'Zoals bij alle ganzen hier.'], j: ['Witte achterkant', 'Zoals bij alle ganzen hier.'] },
        q: { m: 'de witte achterkant', j: 'de witte achterkant' }
      }
    ],
    les: () => plaatRij('kolgans', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik m 0', 'kleed m', 'kop m', 'tik j 1'])
  },
  brandgans: {
    kl: { m: 'Volwassen', j: 'Kuiken' },
    kop: { m: 'Roomwit gezicht met een zwart streepje', j: 'Grijs en wit dons' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Kuiken', 'Grijs en wit. Zijn zwarte hals komt later.'] },
    uit: [215, 200, 310],
    uitk: { j: [265, 310, 260] },
    d: [
      {
        n: 'snavel',
        p: [148, 196],
        z: [165, 185, 3.1],
        vak: [[158, 184, 34, 30]],
        t: { m: ['Kort zwart snaveltje', 'Handig om gras te knippen.'], j: ['Kort snaveltje', 'Donker van kleur.'] },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'gezicht',
        p: [240, 212],
        z: [215, 175, 3],
        vak: [[220, 176, 38, 58]],
        t: { m: ['Wit gezicht', 'Met een zwart streepje bij het oog.'], j: ['Grijze kruin', 'Op licht dons.'] },
        q: { j: 'de kop' },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'borst',
        p: [206, 440],
        z: [220, 430, 2.2],
        vak: [[210, 436, 60, 90]],
        t: { m: ['Zwarte borst', 'Scherp afgesneden van de lichte buik.'], j: ['Lichte borst', 'Zacht dons.'] },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'vleugel',
        p: [412, 406],
        z: [430, 415, 2.1],
        vak: [[430, 408, 110, 42]],
        t: { m: ['Gestreepte rug', 'Blauwgrijs, zwart en wit.'], j: ['Lichte vlekken op de rug', 'De vleugels groeien later.'] },
        q: { m: 'de gestreepte rug', j: 'de rug' },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'flank',
        p: [374, 516],
        z: [390, 510, 2.2],
        vak: [[400, 516, 130, 42]],
        t: { m: ['Lichtgrijze flank', 'Met zachte dwarsbanden.'], j: ['Lichte flank', 'Onder de grijze rug.'] },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'staart',
        p: [680, 506],
        z: [670, 490, 2.5],
        vak: [[676, 506, 60, 46]],
        t: { m: ['Witte achterkant', 'Met een zwarte staart erboven.'], j: ['Nog geen staart', 'De staartveren groeien later.'] },
        q: { m: 'de witte achterkant', j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('brandgans', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 3'])
  },
  rotgans: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte kop met een wit halsvlekje', j: 'Zwarte kop zonder halsvlekje' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met witte streepjes op de vleugel.'] },
    uit: [215, 200, 310],
    d: [
      {
        n: 'snavel',
        p: [152, 194],
        z: [165, 185, 3.1],
        vak: [[158, 184, 36, 32]],
        t: { m: ['Kort zwart snaveltje', 'Hij trekt er zeegras mee los.'], j: ['Kort zwart snaveltje', 'Hij trekt er zeegras mee los.'] }
      },
      {
        n: 'halsvlek',
        p: [258, 248],
        z: [245, 240, 3],
        vak: [[256, 250, 36, 26]],
        t: { m: ['Wit halsvlekje', 'Aan elke kant van de hals zit er een.'], j: ['Hals zonder vlekje', 'Het witte vlekje komt in de winter.'] },
        q: { m: 'het witte halsvlekje', j: 'de zwarte hals' }
      },
      {
        n: 'borst',
        p: [206, 440],
        z: [220, 430, 2.2],
        vak: [[210, 436, 60, 90]],
        t: { m: ['Zwarte borst', 'Loopt door tot op de buik.'], j: ['Donkere borst', 'Een beetje bruiner.'] }
      },
      {
        n: 'vleugel',
        p: [506, 420],
        z: [470, 415, 2],
        vak: [[480, 414, 130, 40]],
        t: { m: ['Donkere vleugel', 'Zonder witte streepjes.'], j: ['Witte streepjes', 'Daaraan herken je een jonge vogel.'] },
        q: { j: 'de witte streepjes' }
      },
      {
        n: 'flank',
        p: [404, 528],
        z: [420, 520, 2.2],
        vak: [[440, 526, 140, 36]],
        t: { m: ['Grijze banden', 'Op een donkere flank.'], j: ['Effen flank', 'De banden komen later.'] }
      },
      {
        n: 'staart',
        p: [680, 506],
        z: [670, 490, 2.5],
        vak: [[676, 506, 60, 46]],
        t: { m: ['Witte achterkant', 'Die zie je van heel ver.'], j: ['Witte achterkant', 'Die zie je van heel ver.'] },
        q: { m: 'de witte achterkant', j: 'de witte achterkant' }
      }
    ],
    les: () => plaatRij('rotgans', ['tik m 1', 'kleed j', 'tik m 5', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik j 3'])
  },
  toendrarietgans: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte snavel met een oranje band', j: 'Snavel met een bleke band' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Wat doffer dan zijn ouders.'] },
    uit: [210, 180, 330],
    d: [
      {
        n: 'snavel',
        p: [138, 172],
        z: [150, 165, 3],
        vak: [[140, 166, 50, 40]],
        t: { m: ['Oranje band', 'Op een zwarte snavel.'], j: ['Bleke band', 'Op een zwarte snavel.'] },
        q: { m: 'de oranje band', j: 'de bleke band' }
      },
      {
        n: 'kop',
        p: [250, 122],
        z: [225, 140, 2.8],
        vak: [[230, 132, 54, 46]],
        t: { m: ['Donkere kop', 'Veel donkerder dan de borst.'], j: ['Bruine kop', 'Iets lichter dan bij zijn ouders.'] }
      },
      {
        n: 'borst',
        p: [200, 440],
        z: [215, 430, 2.2],
        vak: [[206, 430, 60, 96]],
        t: { m: ['Lichtbruine borst', 'Effen van kleur.'], j: ['Lichtbruine borst', 'Effen van kleur.'] }
      },
      {
        n: 'vleugel',
        p: [506, 420],
        z: [470, 415, 2],
        vak: [[480, 414, 130, 40]],
        t: { m: ['Donkere vleugel', 'Met smalle lichte randen.'], j: ['Donkere vleugel', 'Met doffe randen.'] }
      },
      {
        n: 'flank',
        p: [404, 528],
        z: [420, 520, 2.2],
        vak: [[420, 526, 150, 36]],
        t: { m: ['Bruine flank', 'Zonder zwarte strepen, anders dan een kolgans.'], j: ['Bruine flank', 'Zonder zwarte strepen.'] }
      },
      {
        n: 'staart',
        p: [680, 506],
        z: [670, 490, 2.5],
        vak: [[676, 506, 60, 46]],
        t: { m: ['Witte achterkant', 'Zoals bij alle ganzen hier.'], j: ['Witte achterkant', 'Zoals bij alle ganzen hier.'] },
        q: { m: 'de witte achterkant', j: 'de witte achterkant' }
      }
    ],
    les: () => plaatRij('toendrarietgans', ['tik m 0', 'kleed j', 'tik m 1', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 0'])
  },
  canadesegans: {
    kl: { m: 'Volwassen', j: 'Kuiken' },
    kop: { m: 'Zwarte kop met een witte wang', j: 'Geel dons met een donkere kruin' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Kuiken', 'Geel met olijfgroen dons.'] },
    uit: [215, 170, 340],
    uitk: { j: [265, 310, 260] },
    d: [
      {
        n: 'snavel',
        p: [150, 164],
        z: [165, 155, 3],
        vak: [[154, 160, 42, 36]],
        t: { m: ['Zwarte snavel', 'Lang en stevig.'], j: ['Donker snaveltje', 'Al stevig.'] },
        bij: { j: { p: [172, 350], z: [200, 330, 3], vak: [[186, 346, 44, 28]] } }
      },
      {
        n: 'wang',
        p: [256, 130],
        z: [235, 145, 3],
        vak: [[234, 142, 42, 50]],
        t: { m: ['Witte wang', 'De witte band loopt onder zijn kin door.'], j: ['Donkere kruin', 'Op geel dons.'] },
        q: { j: 'de kop' },
        bij: { j: { p: [300, 262], z: [285, 300, 3], vak: [[286, 284, 60, 46]] } }
      },
      {
        n: 'hals',
        p: [250, 286],
        z: [250, 280, 2.5],
        vak: [[246, 284, 46, 84]],
        t: { m: ['Lange zwarte hals', 'Als een zwarte kous.'], j: ['Gele borst', 'Zacht dons.'] },
        q: { m: 'de zwarte hals', j: 'de borst' },
        bij: { j: { p: [268, 468], z: [285, 460, 2.6], vak: [[274, 472, 50, 68]] } }
      },
      {
        n: 'borst',
        p: [204, 450],
        z: [220, 440, 2.2],
        vak: [[210, 450, 62, 76]],
        t: { m: ['Lichte borst', 'Bij een brandgans is die zwart.'], j: ['Gele flank', 'Onder de donkere rug.'] },
        q: { j: 'de flank' },
        bij: { j: { p: [370, 540], z: [390, 530, 2.6], vak: [[384, 532, 90, 30]] } }
      },
      {
        n: 'vleugel',
        p: [506, 420],
        z: [470, 415, 2],
        vak: [[480, 414, 130, 40]],
        t: { m: ['Bruine vleugel', 'Met lichte randen.'], j: ['Gele vlekken op de rug', 'De vleugels groeien later.'] },
        q: { j: 'de rug' },
        bij: { j: { p: [410, 440], z: [410, 450, 2.6], vak: [[420, 440, 70, 36]] } }
      },
      {
        n: 'staart',
        p: [680, 506],
        z: [670, 490, 2.5],
        vak: [[676, 506, 60, 46]],
        t: { m: ['Witte achterkant', 'Met een zwarte staart erboven.'], j: ['Nog geen staart', 'De staartveren groeien later.'] },
        q: { m: 'de witte achterkant', j: 'de plek van de staart' },
        bij: { j: { p: [520, 492], z: [500, 490, 2.8], vak: [[516, 490, 44, 44]] } }
      }
    ],
    les: () => plaatRij('canadesegans', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 4'])
  },
  oeverzwaluw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruine kop met een witte keel', j: 'Bruine kop met een beige keel' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met lichte randjes aan de veren.'] },
    uit: [215, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [128, 159],
        z: [155, 170, 3.2],
        vak: [[136, 160, 30, 22]],
        t: { m: ['Klein snaveltje', 'Handig om vliegjes te vangen.'], j: ['Klein snaveltje', 'Met een geel hoekje.'] }
      },
      {
        n: 'kop',
        p: [232, 96],
        z: [215, 120, 3],
        vak: [[214, 120, 70, 42]],
        t: { m: ['Bruine kop', 'Zonder blauwe glans.'], j: ['Bruine kop', 'Zonder blauwe glans.'] }
      },
      {
        n: 'borstband',
        p: [172, 268],
        z: [190, 265, 2.8],
        vak: [[184, 266, 56, 30]],
        t: { m: ['Bruine borstband', 'Zijn beste kenmerk.'], j: ['Bruine borstband', 'Zijn beste kenmerk.'] }
      },
      {
        n: 'buik',
        p: [226, 392],
        z: [240, 400, 2.4],
        vak: [[222, 392, 72, 84]],
        t: { m: ['Witte buik', 'Onder de borstband.'], j: ['Lichte buik', 'Onder de borstband.'] }
      },
      {
        n: 'vleugel',
        p: [392, 372],
        z: [385, 365, 2.4],
        vak: [[376, 362, 80, 90]],
        t: { m: ['Bruine vleugel', 'Lang en smal.'], j: ['Vleugel met lichte randjes', 'Die randjes slijten later af.'] }
      },
      {
        n: 'staart',
        p: [528, 560],
        z: [520, 555, 2.6],
        vak: [[528, 562, 56, 56]],
        t: { m: ['Korte vork', 'De staart is maar weinig ingesneden.'], j: ['Korte vork', 'De staart is maar weinig ingesneden.'] }
      }
    ],
    les: () => plaatRij('oeverzwaluw', ['tik m 2', 'kleed j', 'tik m 5', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik j 4'])
  },
  zwarteroodstaart: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwart gezicht', v: 'Grijsbruin gezicht', j: 'Grijsbruine kop met vlekjes' },
    heel: {
      m: ['Man', 'Roetzwart en grijs, met wit in de vleugel.'],
      v: ['Vrouw', 'Grijsbruin, met een roestrode staart.'],
      j: ['Jonge vogel', 'Met donkere vlekjes op kop en borst.']
    },
    uit: [215, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [122, 160],
        z: [155, 165, 3.2],
        vak: [[132, 160, 34, 22]],
        t: {
          m: ['Dunne snavel', 'Voor insecten en spinnen.'],
          v: ['Dunne snavel', 'Voor insecten en spinnen.'],
          j: ['Dunne snavel', 'Met een geel hoekje.']
        }
      },
      {
        n: 'gezicht',
        p: [234, 202],
        z: [205, 190, 2.9],
        vak: [[204, 196, 64, 74]],
        t: {
          m: ['Zwart gezicht', 'Het zwart loopt door op zijn borst.'],
          v: ['Grijsbruin gezicht', 'Met een licht randje om het oog.'],
          j: ['Bruin gezicht', 'Met fijne vlekjes.']
        }
      },
      {
        n: 'borst',
        p: [178, 336],
        z: [195, 330, 2.6],
        vak: [[186, 334, 48, 74]],
        t: {
          m: ['Zwarte borst', 'Bij de gekraagde roodstaart is die oranje.'],
          v: ['Grijsbruine borst', 'Donkerder dan bij een gekraagde roodstaart.'],
          j: ['Gevlekte borst', 'Met donkere stipjes.']
        }
      },
      {
        n: 'vleugel',
        p: [424, 384],
        z: [405, 370, 2.4],
        vak: [[396, 366, 84, 88]],
        t: {
          m: ['Wit in de vleugel', 'Dat zie je van een afstand al.'],
          v: ['Bruine vleugel', 'Zonder wit.'],
          j: ['Bruine vleugel', 'Met lichte randjes.']
        },
        q: { m: 'het wit in de vleugel' }
      },
      {
        n: 'buik',
        p: [296, 474],
        z: [300, 460, 2.5],
        vak: [[290, 466, 76, 40]],
        t: {
          m: ['Grijze buik', 'Lichter dan de borst.'],
          v: ['Grijze buik', 'Een beetje lichter dan de borst.'],
          j: ['Grijze buik', 'Een beetje lichter dan de borst.']
        }
      },
      {
        n: 'staart',
        p: [590, 608],
        z: [575, 590, 2.5],
        vak: [[580, 598, 70, 74]],
        t: {
          m: ['Roestrode staart', 'Hij trilt er vaak mee.'],
          v: ['Roestrode staart', 'Net zo rood als bij de man.'],
          j: ['Roestrode staart', 'Meteen al rood.']
        }
      }
    ],
    les: () => plaatRij('zwarteroodstaart', ['tik m 5', 'kleed v', 'tik m 1', 'kop j', 'tik v 5', 'kleed m', 'kop v', 'tik m 3'])
  },
  tuinfluiter: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Ronde bruine kop met een donker oog', j: 'Warmbruine kop met een gele mondhoek' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Iets warmer van kleur.'] },
    uit: [215, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [122, 161],
        z: [155, 165, 3.2],
        vak: [[132, 160, 34, 22]],
        t: { m: ['Korte snavel', "Vrij stevig voor zo'n zanger."], j: ['Korte snavel', 'Met een geel hoekje.'] }
      },
      {
        n: 'kop',
        p: [250, 112],
        z: [220, 130, 3],
        vak: [[216, 128, 76, 50]],
        t: { m: ['Ronde kop', 'Zonder pet of streep.'], j: ['Ronde kop', 'Zonder pet of streep.'] }
      },
      {
        n: 'borst',
        p: [172, 300],
        z: [190, 300, 2.6],
        vak: [[180, 300, 50, 76]],
        t: { m: ['Lichtbruine borst', 'Effen, zonder vlekken.'], j: ['Warmbeige borst', 'Effen, zonder vlekken.'] }
      },
      {
        n: 'vleugel',
        p: [392, 364],
        z: [385, 360, 2.4],
        vak: [[376, 356, 84, 90]],
        t: { m: ['Effen vleugel', 'Bij een grasmus is die roestbruin.'], j: ['Effen vleugel', 'Met lichte randjes.'] }
      },
      {
        n: 'flank',
        p: [262, 440],
        z: [270, 430, 2.5],
        vak: [[262, 436, 66, 56]],
        t: { m: ['Geelbruine flank', 'Loopt over in een lichte buik.'], j: ['Geelbruine flank', 'Loopt over in een lichte buik.'] }
      },
      {
        n: 'staart',
        p: [592, 604],
        z: [575, 590, 2.5],
        vak: [[586, 600, 64, 66]],
        t: { m: ['Bruine staart', 'Zonder wit aan de zijkant.'], j: ['Bruine staart', 'Zonder wit aan de zijkant.'] }
      }
    ],
    les: () => plaatRij('tuinfluiter', ['tik m 1', 'kleed j', 'tik m 0', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik m 4'])
  },
  rietzanger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donkere pet en een witte wenkbrauw', j: 'Bruine pet en een gele mondhoek' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Geler, met spatjes op de borst.'] },
    uit: [215, 170, 310],
    d: [
      {
        n: 'snavel',
        p: [108, 161],
        z: [145, 165, 3.1],
        vak: [[118, 160, 38, 20]],
        t: { m: ['Dunne snavel', 'Hij eet vooral kleine insecten.'], j: ['Dunne snavel', 'Met een geel hoekje.'] }
      },
      {
        n: 'wenkbrauw',
        p: [230, 130],
        z: [215, 130, 3.1],
        vak: [[212, 134, 62, 26]],
        t: { m: ['Witte wenkbrauw', 'Onder een donkere, gestreepte pet.'], j: ['Witte wenkbrauw', 'Onder een donkere, gestreepte pet.'] }
      },
      {
        n: 'rug',
        p: [368, 262],
        z: [355, 250, 2.6],
        vak: [[362, 256, 60, 74]],
        t: { m: ['Gestreepte rug', 'Bij een karekiet is die effen.'], j: ['Gestreepte rug', 'Bij een karekiet is die effen.'] }
      },
      {
        n: 'borst',
        p: [174, 290],
        z: [190, 290, 2.7],
        vak: [[180, 290, 48, 62]],
        t: { m: ['Roomwitte borst', 'Zonder strepen.'], j: ['Borst met spatjes', 'Die zijn na de eerste winter weg.'] },
        q: { j: 'de spatjes op de borst' }
      },
      {
        n: 'vleugel',
        p: [390, 386],
        z: [385, 375, 2.4],
        vak: [[372, 366, 80, 82]],
        t: { m: ['Donkere vleugel', 'Met lichte randen.'], j: ['Donkere vleugel', 'Met lichte randen.'] }
      },
      {
        n: 'stuit',
        p: [478, 456],
        z: [475, 455, 3],
        vak: [[478, 454, 30, 34]],
        t: { m: ['Warmbruine stuit', 'Goed te zien als hij wegvliegt.'], j: ['Warmbruine stuit', 'Goed te zien als hij wegvliegt.'] }
      }
    ],
    les: () => plaatRij('rietzanger', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik m 5', 'kleed m', 'kop m', 'tik j 3'])
  },
  grotegelekwikstaart: {
    kl: { m: 'Man', v: 'Vrouw', j: 'Jong' },
    kop: { m: 'Zwarte keel met een witte streep', v: 'Witte keel en een grijze kop', j: 'Bruingrijze kop en een beige borst' },
    heel: { m: ['Man in de zomer', 'Met een zwarte keel.'], v: ['Vrouw', 'Met een witte keel.'], j: ['Jonge vogel', 'Alleen geel bij de staart.'] },
    uit: [215, 175, 320],
    d: [
      {
        n: 'snavel',
        p: [108, 163],
        z: [150, 165, 3.2],
        vak: [[126, 162, 36, 22]],
        t: {
          m: ['Dunne snavel', 'Hij pikt er insecten mee van het water.'],
          v: ['Dunne snavel', 'Hij pikt er insecten mee van het water.'],
          j: ['Lichte snavel', 'Die wordt later donker.']
        }
      },
      {
        n: 'wenkbrauw',
        p: [216, 119],
        z: [205, 130, 3.1],
        vak: [[204, 122, 56, 20]],
        t: {
          m: ['Witte wenkbrauw', 'Smal, op een grijze kop.'],
          v: ['Witte wenkbrauw', 'Smal, op een grijze kop.'],
          j: ['Lichte wenkbrauw', 'Een beetje beige.']
        }
      },
      {
        n: 'keel',
        p: [178, 226],
        z: [185, 215, 3.1],
        vak: [[176, 216, 46, 36]],
        t: {
          m: ['Zwarte keel', 'In de winter is die wit.'],
          v: ['Witte keel', 'Soms met wat zwarte vlekjes.'],
          j: ['Lichte keel', 'Boven een beige borst.']
        },
        bij: {
          v: { p: [182, 216], z: [180, 208, 3.1], vak: [[176, 206, 44, 26]] },
          j: { p: [182, 216], z: [180, 208, 3.1], vak: [[176, 206, 44, 26]] }
        }
      },
      {
        n: 'buik',
        p: [212, 376],
        z: [225, 370, 2.5],
        vak: [[212, 376, 70, 96]],
        t: {
          m: ['Gele buik', 'Citroengeel.'],
          v: ['Gele buik', 'Naar boven toe iets lichter.'],
          j: ['Beige buik', 'Het geel begint pas bij de staart.']
        }
      },
      {
        n: 'vleugel',
        p: [390, 366],
        z: [380, 355, 2.4],
        vak: [[372, 350, 84, 90]],
        t: {
          m: ['Zwarte vleugel', 'Met een witte rand.'],
          v: ['Zwarte vleugel', 'Met een witte rand.'],
          j: ['Donkere vleugel', 'Met lichte randjes.']
        }
      },
      {
        n: 'staart',
        p: [640, 622],
        z: [615, 610, 2.1],
        vak: [[634, 622, 104, 96]],
        t: {
          m: ['Heel lange staart', 'Langer dan bij elke andere kwikstaart hier.'],
          v: ['Heel lange staart', 'Langer dan bij elke andere kwikstaart hier.'],
          j: ['Heel lange staart', 'Die wipt meteen al op en neer.']
        }
      }
    ],
    les: () => plaatRij('grotegelekwikstaart', ['tik m 2', 'kleed v', 'tik m 5', 'kop j', 'tik v 2', 'kleed m', 'kop v', 'tik m 3'])
  },
  stormmeeuw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte kop met een donker oog', j: 'Gestreepte kop en een roze snavel' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Zo ziet hij eruit in zijn eerste winter.'] },
    uit: [205, 275, 290],
    d: [
      {
        n: 'snavel',
        p: [108, 298],
        z: [150, 285, 3],
        vak: [[134, 290, 46, 24]],
        t: { m: ['Geelgroene snavel', 'Zonder rode stip.'], j: ['Roze snavel met een zwarte punt', 'Later wordt hij geelgroen.'] }
      },
      {
        n: 'kop',
        p: [226, 250],
        z: [215, 265, 3],
        vak: [[220, 268, 48, 56]],
        t: { m: ['Witte kop', 'In de winter met grijze streepjes.'], j: ['Gestreepte kop', 'Met grijsbruine streepjes.'] }
      },
      {
        n: 'borst',
        p: [230, 390],
        z: [250, 380, 2.4],
        vak: [[240, 388, 50, 70]],
        t: { m: ['Witte borst', 'Van de hals tot de staart.'], j: ['Lichte borst', 'Met vage vlekjes.'] }
      },
      {
        n: 'vleugel',
        p: [430, 376],
        z: [430, 380, 2],
        vak: [[430, 376, 130, 54]],
        t: { m: ['Grijze vleugel', 'Iets donkerder dan bij een zilvermeeuw.'], j: ['Bruine vleugel', 'Terwijl de rug al grijs is.'] }
      },
      {
        n: 'punt',
        p: [660, 484],
        z: [640, 480, 2.5],
        vak: [[636, 483, 90, 36]],
        t: { m: ['Zwarte vleugelpunt', 'Met grote witte vlekken.'], j: ['Zwarte vleugelpunt', 'Nog zonder witte vlekken.'] }
      },
      {
        n: 'poten',
        p: [374, 562],
        z: [390, 550, 2.6],
        vak: [[400, 560, 68, 56]],
        t: { m: ['Geelgroene poten', 'Bij een zilvermeeuw zijn ze roze.'], j: ['Roze poten', 'Later worden ze geelgroen.'] }
      }
    ],
    les: () => plaatRij('stormmeeuw', ['tik m 0', 'kleed j', 'tik m 5', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 0'])
  },
  kleinemantelmeeuw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte kop met een licht oog', j: 'Donkere, gestreepte kop' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Donkerbruin, met lichte randen.'] },
    uit: [205, 265, 300],
    d: [
      {
        n: 'snavel',
        p: [112, 284],
        z: [140, 280, 3],
        vak: [[132, 282, 48, 30]],
        t: { m: ['Rode stip op de snavel', 'Op een felgele snavel.'], j: ['Zwarte snavel', 'Het geel komt pas na een paar jaar.'] }
      },
      {
        n: 'kop',
        p: [222, 232],
        z: [215, 255, 2.9],
        vak: [[212, 246, 52, 44]],
        t: { m: ['Witte kop', 'Met een rood randje om het oog.'], j: ['Gestreepte kop', 'Donkerder dan bij een jonge zilvermeeuw.'] }
      },
      {
        n: 'borst',
        p: [230, 390],
        z: [250, 380, 2.4],
        vak: [[240, 388, 50, 70]],
        t: { m: ['Witte borst', 'Van de hals tot de staart.'], j: ['Gevlekte borst', 'Bruin en vlekkerig.'] }
      },
      {
        n: 'vleugel',
        p: [430, 376],
        z: [430, 380, 2],
        vak: [[430, 376, 130, 54]],
        t: { m: ['Leigrijze vleugel', 'Donkerder dan bij een zilvermeeuw.'], j: ['Donkerbruine vleugel', 'Elke veer heeft een lichte rand.'] }
      },
      {
        n: 'punt',
        p: [660, 484],
        z: [640, 480, 2.5],
        vak: [[636, 483, 90, 36]],
        t: { m: ['Zwarte vleugelpunt', 'Met witte vlekken.'], j: ['Zwarte vleugelpunt', 'Nog zonder witte vlekken.'] }
      },
      {
        n: 'poten',
        p: [374, 562],
        z: [390, 550, 2.6],
        vak: [[400, 560, 68, 56]],
        t: { m: ['Gele poten', 'Zijn beste kenmerk.'], j: ['Roze poten', 'Later worden ze geel.'] }
      }
    ],
    les: () => plaatRij('kleinemantelmeeuw', ['tik m 5', 'kleed j', 'tik m 0', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 0'])
  },
  grotemantelmeeuw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte kop en een zware gele snavel', j: 'Lichte kop en een zwarte snavel' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Geblokt, met een lichte kop.'] },
    uit: [205, 265, 300],
    d: [
      {
        n: 'snavel',
        p: [112, 284],
        z: [140, 280, 3],
        vak: [[132, 282, 48, 30]],
        t: { m: ['Zware snavel', 'Geel, met een rode stip.'], j: ['Zware, zwarte snavel', 'Later wordt hij geel.'] }
      },
      {
        n: 'kop',
        p: [222, 232],
        z: [215, 255, 2.9],
        vak: [[212, 246, 52, 44]],
        t: { m: ['Witte kop', 'Ook in de winter bijna zonder streepjes.'], j: ['Lichte kop', 'Lichter dan bij andere jonge meeuwen.'] }
      },
      {
        n: 'borst',
        p: [230, 390],
        z: [250, 380, 2.4],
        vak: [[240, 388, 50, 70]],
        t: { m: ['Witte borst', 'Van de hals tot de staart.'], j: ['Gevlekte borst', 'Wit met bruine vlekjes.'] }
      },
      {
        n: 'vleugel',
        p: [430, 376],
        z: [430, 380, 2],
        vak: [[430, 376, 130, 54]],
        t: { m: ['Bijna zwarte vleugel', 'Vandaar het woord mantel.'], j: ['Geblokte vleugel', 'Donkerbruin met brede, lichte randen.'] }
      },
      {
        n: 'punt',
        p: [660, 484],
        z: [640, 480, 2.5],
        vak: [[636, 483, 90, 36]],
        t: { m: ['Zwarte vleugelpunt', 'Met witte vlekken.'], j: ['Zwarte vleugelpunt', 'Nog zonder witte vlekken.'] }
      },
      {
        n: 'poten',
        p: [374, 562],
        z: [390, 550, 2.6],
        vak: [[400, 560, 68, 56]],
        t: { m: ['Roze poten', 'Bij een kleine mantelmeeuw zijn ze geel.'], j: ['Roze poten', 'Net als bij zijn ouders.'] }
      }
    ],
    les: () => plaatRij('grotemantelmeeuw', ['tik m 5', 'kleed j', 'tik m 3', 'kop j', 'tik m 0', 'kleed m', 'kop m', 'tik j 3'])
  },
  grotestern: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte kap met een ruige kuif', j: 'Wit voorhoofd en een zwarte snavel' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met schubben op de rug.'] },
    uit: [200, 305, 330],
    d: [
      {
        n: 'snavel',
        p: [92, 341],
        z: [140, 322, 2.7],
        vak: [[132, 328, 74, 36]],
        t: { m: ['Zwarte snavel met een gele punt', 'Zijn beste kenmerk.'], j: ['Zwarte snavel', 'Nog zonder gele punt.'] }
      },
      {
        n: 'kuif',
        p: [318, 292],
        z: [280, 285, 2.8],
        vak: [[302, 284, 48, 42]],
        t: { m: ['Ruige kuif', 'Hij zet hem op bij de balts.'], j: ['Korte kuif', 'Zijn voorhoofd is wit.'] },
        bij: { j: { p: [296, 278], z: [270, 285, 2.8], vak: [[286, 276, 48, 40]] } }
      },
      {
        n: 'borst',
        p: [282, 410],
        z: [290, 410, 2.3],
        vak: [[290, 405, 62, 76]],
        t: { m: ['Witte borst', 'Soms met een heel lichte roze gloed.'], j: ['Witte borst', 'Net als bij zijn ouders.'] }
      },
      {
        n: 'vleugel',
        p: [490, 410],
        z: [480, 415, 2],
        vak: [[490, 415, 150, 80]],
        t: { m: ['Lichtgrijze vleugel', 'Lang en smal.'], j: ['Geschubde vleugel', 'Met bruine veren en lichte randen.'] }
      },
      {
        n: 'punt',
        p: [704, 512],
        z: [685, 506, 2.7],
        vak: [[700, 512, 52, 34]],
        t: { m: ['Lange vleugelpunt', 'Net zo lang als zijn staart, of langer.'], j: ['Lange vleugelpunt', 'Net iets korter dan bij zijn ouders.'] }
      },
      {
        n: 'poten',
        p: [402, 546],
        z: [425, 555, 2.7],
        vak: [[425, 555, 80, 50]],
        t: { m: ['Zwarte poten', 'Bij een visdief zijn ze rood.'], j: ['Zwarte poten', 'Bij een visdief zijn ze rood.'] }
      }
    ],
    les: () => plaatRij('grotestern', ['tik m 0', 'kleed j', 'tik m 1', 'kop j', 'tik m 5', 'kleed m', 'kop m', 'tik j 3'])
  },
  zwartestern: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Helemaal zwarte kop', j: 'Witte kop met een donkere kap' },
    heel: { m: ['Volwassen vogel in de zomer', 'Man en vrouw lijken sterk op elkaar.'], j: ['Jonge vogel', 'Wit van onderen, bruin van boven.'] },
    uit: [215, 305, 300],
    d: [
      {
        n: 'snavel',
        p: [140, 328],
        z: [170, 315, 2.9],
        vak: [[166, 318, 56, 32]],
        t: { m: ['Zwarte snavel', 'Klein en spits.'], j: ['Zwarte snavel', 'Klein en spits.'] }
      },
      {
        n: 'kop',
        p: [268, 262],
        z: [245, 275, 2.8],
        vak: [[250, 272, 60, 42]],
        t: { m: ['Zwarte kop', 'In de winter is hij grotendeels wit.'], j: ['Donkere kap', 'Die loopt door tot achter het oog.'] }
      },
      {
        n: 'borst',
        p: [294, 398],
        z: [295, 395, 2.4],
        vak: [[294, 392, 60, 64]],
        t: { m: ['Zwarte borst', 'Het zwart loopt door tot op de buik.'], j: ['Donkere vlek op de borst', 'Aan elke kant zit er een.'] }
      },
      {
        n: 'vleugel',
        p: [490, 410],
        z: [480, 415, 2],
        vak: [[490, 415, 150, 80]],
        t: { m: ['Grijze vleugel', 'Lichter dan zijn kop en buik.'], j: ['Bruine vleugel', 'Met lichte randen, als schubben.'] }
      },
      {
        n: 'punt',
        p: [704, 512],
        z: [685, 506, 2.7],
        vak: [[700, 512, 52, 34]],
        t: {
          m: ['Lange vleugelpunt', 'Goed voor de lange reis naar Afrika.'],
          j: ['Lange vleugelpunt', 'In zijn eerste herfst vliegt hij al naar Afrika.']
        }
      },
      {
        n: 'poten',
        p: [402, 546],
        z: [425, 555, 2.7],
        vak: [[425, 555, 80, 50]],
        t: { m: ['Donkerrode poten', 'Klein en kort.'], j: ['Lichte poten', 'Later worden ze donkerder.'] }
      }
    ],
    les: () => plaatRij('zwartestern', ['tik m 2', 'kleed j', 'tik m 3', 'kop j', 'tik m 1', 'kleed m', 'kop m', 'tik j 2'])
  },
  spotvogel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Gele wang en een hoekige kop', j: 'Bleke kop met een gele mondhoek' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Valer, met weinig geel.'] },
    uit: [205, 155, 310],
    d: [
      {
        n: 'snavel',
        p: [104, 162],
        z: [140, 160, 3],
        vak: [[122, 160, 46, 24]],
        t: { m: ['Lange, brede snavel', 'Met een oranje onderkant.'], j: ['Lange, brede snavel', 'De mondhoek is nog geel.'] }
      },
      {
        n: 'kop',
        p: [240, 92],
        z: [215, 130, 2.8],
        vak: [[218, 112, 64, 46]],
        t: { m: ['Hoekige kop', 'Met een hoge kruin.'], j: ['Hoekige kop', 'Net als bij zijn ouders.'] }
      },
      {
        n: 'borst',
        p: [170, 330],
        z: [200, 330, 2.2],
        vak: [[186, 330, 54, 96]],
        t: { m: ['Lichtgele borst', 'Even geel van zijn keel tot zijn buik.'], j: ['Bleekgele borst', 'Veel minder geel dan bij zijn ouders.'] }
      },
      {
        n: 'vleugel',
        p: [380, 380],
        z: [370, 375, 2],
        vak: [[380, 385, 96, 96]],
        t: { m: ['Bleek vlak op de vleugel', 'Door de lichte randen van de veren.'], j: ['Bleek vlak op de vleugel', 'Iets bruiner van kleur.'] },
        q: { m: 'het bleke vlak op de vleugel', j: 'het bleke vlak op de vleugel' }
      },
      {
        n: 'poten',
        p: [280, 572],
        z: [300, 575, 2.5],
        vak: [[296, 566, 66, 66]],
        t: { m: ['Blauwgrijze poten', 'Bij een fitis zijn ze lichtbruin.'], j: ['Blauwgrijze poten', 'Bij een fitis zijn ze lichtbruin.'] }
      },
      {
        n: 'staart',
        p: [596, 592],
        z: [580, 585, 2.4],
        vak: [[584, 584, 76, 76]],
        t: { m: ['Rechte staart', 'Aan het einde als afgeknipt.'], j: ['Rechte staart', 'Aan het einde als afgeknipt.'] }
      }
    ],
    les: () => plaatRij('spotvogel', ['tik m 1', 'kleed j', 'tik m 4', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 2'])
  },
  bosrietzanger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Olijfbruine kop met een lichte oogring', j: 'Warmbruine kop met een gele mondhoek' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Iets warmer bruin.'] },
    uit: [205, 165, 310],
    d: [
      {
        n: 'snavel',
        p: [104, 166],
        z: [140, 165, 3],
        vak: [[122, 166, 46, 24]],
        t: { m: ['Spitse snavel', 'Met een lichte onderkant.'], j: ['Spitse snavel', 'De mondhoek is nog geel.'] }
      },
      {
        n: 'keel',
        p: [172, 240],
        z: [185, 230, 2.8],
        vak: [[174, 230, 40, 46]],
        t: { m: ['Roomwitte keel', 'Die trilt als hij zingt.'], j: ['Roomwitte keel', 'De borst is warmer van kleur.'] }
      },
      {
        n: 'vleugel',
        p: [350, 350],
        z: [355, 360, 2],
        vak: [[350, 360, 96, 96]],
        t: { m: ['Olijfbruine vleugel', 'Zonder strepen.'], j: ['Bruine vleugel', 'Zonder strepen.'] }
      },
      {
        n: 'punt',
        p: [452, 478],
        z: [440, 470, 2.6],
        vak: [[442, 474, 56, 40]],
        t: {
          m: ['Lange vleugelpunt', 'De donkere veren hebben lichte randjes.'],
          j: ['Lange vleugelpunt', 'De donkere veren hebben lichte randjes.']
        }
      },
      {
        n: 'poten',
        p: [318, 574],
        z: [320, 575, 2.5],
        vak: [[312, 566, 66, 66]],
        t: { m: ['Lichte poten', 'Geelbruin tot roze.'], j: ['Lichte poten', 'Net als bij zijn ouders.'] }
      },
      {
        n: 'staart',
        p: [612, 616],
        z: [590, 600, 2.4],
        vak: [[592, 596, 80, 76]],
        t: { m: ['Bruine staart', 'Zonder wit.'], j: ['Bruine staart', 'Zonder wit.'] }
      }
    ],
    les: () => plaatRij('bosrietzanger', ['tik m 2', 'kleed j', 'tik m 4', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik m 1'])
  },
  boomvalk: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donkere kap met een smalle baardstreep', j: 'Bruine kap en een blauwgrijze oogring' },
    heel: { m: ['Volwassen vogel', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Bruin, zonder rode broek.'] },
    uit: [272, 146, 300],
    d: [
      {
        n: 'snavel',
        p: [198, 142],
        z: [225, 140, 3.3],
        vak: [[212, 138, 32, 32]],
        t: { m: ['Korte haaksnavel', 'Met een gele voet.'], j: ['Korte haaksnavel', 'De voet is nog blauwgrijs.'] }
      },
      {
        n: 'baardstreep',
        p: [272, 192],
        z: [265, 160, 3],
        vak: [[262, 168, 28, 38]],
        t: { m: ['Donkere baardstreep', 'Hij steekt af tegen de witte wang.'], j: ['Bruine baardstreep', 'Hij steekt af tegen de lichte wang.'] }
      },
      {
        n: 'borst',
        p: [258, 372],
        z: [285, 360, 2.1],
        vak: [[276, 360, 58, 110]],
        t: { m: ['Gestreepte borst', 'De strepen lopen omlaag.'], j: ['Gestreepte borst', 'Op een warmere, beige kleur.'] }
      },
      {
        n: 'vleugel',
        p: [440, 300],
        z: [430, 310, 1.9],
        vak: [[430, 310, 80, 120]],
        t: {
          m: ['Lange, leigrijze vleugel', 'In de lucht lijkt hij op een grote gierzwaluw.'],
          j: ['Bruine vleugel', 'Met lichte randjes, als schubben.']
        }
      },
      {
        n: 'broek',
        p: [378, 556],
        z: [380, 550, 2.3],
        vak: [[380, 550, 90, 66]],
        t: { m: ['Roestrode broek', 'Zijn beste kenmerk.'], j: ['Beige broek met streepjes', 'Later wordt hij roestrood.'] }
      },
      {
        n: 'staart',
        p: [616, 686],
        z: [590, 655, 2.3],
        vak: [[604, 664, 48, 60]],
        t: { m: ['Smalle staart', 'De vleugels reiken bijna tot de punt.'], j: ['Smalle staart', 'De vleugels reiken bijna tot de punt.'] }
      }
    ],
    les: () => plaatRij('boomvalk', ['tik m 4', 'kleed j', 'tik m 1', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik j 4'])
  },
  grotezilverreiger: {
    kl: { m: 'Najaar en winter', w: 'Broedkleed' },
    kop: { m: 'Witte kop met een gele snavel', w: 'Zwarte snavel en groene huid bij het oog' },
    heel: {
      m: ['Buiten de broedtijd', 'Zo zie je hem het vaakst. Een jonge vogel ziet er precies zo uit.'],
      w: ['Broedkleed', 'Met lange sierveren op zijn rug.']
    },
    uit: [175, 140, 320],
    d: [
      {
        n: 'snavel',
        p: [92, 106],
        z: [140, 110, 2.6],
        vak: [[106, 106, 74, 30]],
        t: { m: ['Gele snavel', 'Spits als een dolk.'], w: ['Zwarte snavel', 'Na de broedtijd wordt hij weer geel.'] }
      },
      {
        n: 'kop',
        p: [222, 58],
        z: [205, 85, 2.8],
        vak: [[212, 72, 50, 42]],
        t: { m: ['Witte kop', 'Zonder zwarte kuif, anders dan een blauwe reiger.'], w: ['Witte kop', 'De huid bij zijn oog is nu groen.'] }
      },
      {
        n: 'hals',
        p: [226, 214],
        z: [230, 210, 2.3],
        vak: [[226, 210, 40, 84]],
        t: { m: ['Heel lange hals', 'In de vlucht trekt hij hem in.'], w: ['Heel lange hals', 'In de vlucht trekt hij hem in.'] }
      },
      {
        n: 'vleugel',
        p: [420, 390],
        z: [430, 390, 2],
        vak: [[430, 390, 130, 84]],
        t: { m: ['Witte vleugel', 'Ook de slagpennen zijn wit.'], w: ['Witte vleugel', 'Ook de slagpennen zijn wit.'] }
      },
      {
        n: 'staart',
        p: [640, 528],
        z: [620, 510, 2.4],
        vak: [[638, 524, 52, 36]],
        t: { m: ['Korte, witte staart', 'Zonder lange sierveren.'], w: ['Lange sierveren', 'Dun en rafelig, van zijn rug tot over zijn staart.'] },
        q: { w: 'de lange sierveren' },
        bij: { w: { p: [590, 476], z: [580, 490, 2.1], vak: [[596, 500, 74, 90]] } }
      },
      {
        n: 'poten',
        p: [416, 580],
        z: [440, 590, 2.1],
        vak: [[450, 580, 76, 100]],
        t: { m: ['Zwarte poten', 'Ook zijn tenen zijn zwart.'], w: ['Donkere poten', 'Hoog, om door het water te lopen.'] }
      }
    ],
    les: () => plaatRij('grotezilverreiger', ['tik m 0', 'kleed w', 'tik m 5', 'kop w', 'tik m 2', 'kleed m', 'kop m', 'tik w 4'])
  },
  dwergstern: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Wit voorhoofd en een gele snavel', j: 'Donkere snavel en een bruingrijze kap' },
    heel: { m: ['Volwassen vogel in de zomer', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met schubben op de rug.'] },
    uit: [210, 310, 300],
    d: [
      {
        n: 'snavel',
        p: [146, 328],
        z: [165, 320, 2.9],
        vak: [[156, 322, 60, 32]],
        t: { m: ['Gele snavel met een zwarte punt', 'In de winter wordt hij helemaal zwart.'], j: ['Donkere snavel', 'Later wordt hij geel.'] }
      },
      {
        n: 'voorhoofd',
        p: [236, 254],
        z: [225, 280, 3],
        vak: [[216, 266, 34, 28]],
        t: { m: ['Wit voorhoofd', 'Ook midden in de zomer.'], j: ['Wit voorhoofd', 'Net als bij zijn ouders.'] }
      },
      {
        n: 'borst',
        p: [282, 410],
        z: [290, 410, 2.3],
        vak: [[290, 405, 62, 76]],
        t: { m: ['Witte borst', 'Van zijn keel tot zijn staart.'], j: ['Witte borst', 'Net als bij zijn ouders.'] }
      },
      {
        n: 'vleugel',
        p: [490, 410],
        z: [480, 415, 2],
        vak: [[490, 415, 150, 80]],
        t: { m: ['Lichtgrijze vleugel', 'Smal en spits.'], j: ['Geschubde vleugel', 'Met bruine veren en lichte randen.'] }
      },
      {
        n: 'staart',
        p: [690, 520],
        z: [670, 510, 2.7],
        vak: [[688, 520, 48, 34]],
        t: { m: ['Korte staart', 'Korter dan bij een visdief.'], j: ['Korte staart', 'Nog korter dan bij zijn ouders.'] }
      },
      {
        n: 'poten',
        p: [402, 556],
        z: [425, 555, 2.7],
        vak: [[425, 560, 80, 50]],
        t: { m: ['Gele poten', 'Bij een visdief zijn ze rood.'], j: ['Vaalgele poten', 'Later worden ze feller.'] }
      }
    ],
    les: () => plaatRij('dwergstern', ['tik m 1', 'kleed j', 'tik m 0', 'kop j', 'tik m 5', 'kleed m', 'kop m', 'tik j 3'])
  },
  nonnetje: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Witte kop met een zwart masker', v: 'Roodbruine kap en een witte wang' },
    heel: { m: ['Man', 'Zijn tekening lijkt op gebarsten ijs.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [215, 240, 320],
    d: [
      {
        n: 'snavel',
        p: [116, 270],
        z: [150, 262, 3],
        vak: [[134, 264, 42, 26]],
        t: { m: ['Smalle grijze snavel', 'Met een haakje aan de punt.'], v: ['Smalle grijze snavel', 'Met een haakje aan de punt.'] }
      },
      {
        n: 'kop',
        p: [208, 226],
        z: [220, 220, 2.8],
        vak: [[206, 228, 44, 36]],
        t: { m: ['Zwart masker', 'Precies om zijn oog.'], v: ['Roodbruine kap', 'Met een donkere vlek voor het oog.'] },
        bij: { v: { p: [250, 188], z: [235, 215, 2.7], vak: [[242, 196, 66, 42]] } }
      },
      {
        n: 'kuif',
        p: [292, 192],
        z: [270, 215, 2.8],
        vak: [[292, 206, 36, 50]],
        t: { m: ['Witte kuif', 'Met een zwarte lijn eronder.'], v: ['Witte wang', 'Die valt op, ook van ver.'] },
        bij: { v: { p: [232, 296], z: [235, 285, 2.8], vak: [[234, 296, 60, 38]] } }
      },
      {
        n: 'borst',
        p: [262, 412],
        z: [270, 405, 2.4],
        vak: [[278, 410, 44, 62]],
        t: { m: ['Dunne zwarte lijnen', 'Twee aan elke kant van zijn borst.'], v: ['Grijze borst', 'Zonder zwarte lijnen.'] },
        q: { m: 'de dunne zwarte lijnen op de borst' },
        bij: { v: { p: [204, 430], vak: [[204, 430, 56, 90]] } }
      },
      {
        n: 'vleugel',
        p: [452, 414],
        z: [455, 425, 2],
        vak: [[450, 414, 120, 44]],
        t: { m: ['Zwart-witte vleugel', 'In de vlucht zie je grote witte vlakken.'], v: ['Grijze vleugel', 'Met wit erin.'] }
      },
      {
        n: 'flank',
        p: [420, 518],
        z: [410, 510, 2.1],
        vak: [[410, 514, 150, 42]],
        t: { m: ['Lichte flank', 'Met heel fijne grijze lijntjes.'], v: ['Grijze flank', 'Net zo grijs als haar borst.'] }
      }
    ],
    les: () => plaatRij('nonnetje', ['tik m 1', 'kleed v', 'tik m 3', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik v 2'])
  },
  grotezaagbek: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Donkergroene kop en een rode snavel', v: 'Roodbruine kop en een rode snavel' },
    heel: { m: ['Man', 'Lang en slank, roomwit met groen.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [210, 240, 330],
    d: [
      {
        n: 'snavel',
        p: [92, 276],
        z: [130, 265, 2.8],
        vak: [[112, 268, 68, 30]],
        t: { m: ['Smalle rode snavel', 'Met tandjes en een haak aan de punt.'], v: ['Smalle rode snavel', 'Met tandjes en een haak aan de punt.'] }
      },
      {
        n: 'kop',
        p: [254, 198],
        z: [235, 215, 2.7],
        vak: [[246, 206, 72, 50]],
        t: { m: ['Donkergroene kop', 'Van ver lijkt hij zwart.'], v: ['Kuif', 'Lange veren op haar achterhoofd.'] },
        bij: { v: { p: [318, 232], z: [285, 225, 2.8], vak: [[310, 226, 38, 52]] } }
      },
      {
        n: 'borst',
        p: [204, 430],
        z: [215, 425, 2.2],
        vak: [[204, 430, 56, 90]],
        t: { m: ['Roomwitte borst', 'Soms met een roze gloed.'], v: ['Witte kin', 'Scherp afgesneden van de bruine kop.'] },
        bij: { v: { p: [194, 300], z: [205, 290, 3], vak: [[194, 298, 32, 34]] } }
      },
      {
        n: 'vleugel',
        p: [440, 416],
        z: [450, 425, 2],
        vak: [[440, 414, 120, 44]],
        t: { m: ['Zwart-witte vleugel', 'Zijn rug is zwart.'], v: ['Grijze vleugel', 'Met een wit vlak.'] }
      },
      {
        n: 'flank',
        p: [410, 516],
        z: [410, 510, 2.1],
        vak: [[410, 514, 150, 42]],
        t: { m: ['Roomwitte flank', 'Zijn lijf ligt laag en lang op het water.'], v: ['Grijze flank', 'Zonder strepen.'] }
      },
      {
        n: 'staart',
        p: [676, 500],
        z: [665, 480, 2.5],
        vak: [[672, 496, 60, 46]],
        t: { m: ['Grijze achterkant', 'Donkerder dan zijn flank.'], v: ['Lichte achterkant', 'Met een grijze staart.'] },
        q: { m: 'de grijze achterkant', v: 'de lichte achterkant' }
      }
    ],
    les: () => plaatRij('grotezaagbek', ['tik m 0', 'kleed v', 'tik m 1', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik v 2'])
  },
  brilduiker: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Driehoekige kop met een witte vlek', v: 'Bruine kop met een geel oog' },
    heel: { m: ['Man', 'Zwart-wit, met een opvallend geel oog.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [215, 230, 330],
    d: [
      {
        n: 'snavel',
        p: [108, 284],
        z: [145, 268, 3],
        vak: [[130, 268, 42, 32]],
        t: { m: ['Korte zwarte snavel', "Klein voor zo'n grote kop."], v: ['Korte snavel met een gele punt', 'De rest is donkergrijs.'] }
      },
      {
        n: 'vlek',
        p: [196, 256],
        z: [205, 245, 3],
        vak: [[196, 256, 30, 30]],
        t: { m: ['Ronde witte vlek', 'Zijn beste kenmerk.'], v: ['Witte halsring', 'Tussen de bruine kop en de grijze borst.'] },
        bij: { v: { p: [250, 342], z: [245, 330, 2.8], vak: [[246, 342, 70, 24]] } }
      },
      {
        n: 'kop',
        p: [262, 158],
        z: [240, 190, 2.6],
        vak: [[252, 170, 58, 48]],
        t: { m: ['Driehoekige kop', 'Het hoogste punt zit in het midden.'], v: ['Donkerbruine kop', 'Ook met een hoge kruin.'] }
      },
      {
        n: 'borst',
        p: [204, 430],
        z: [215, 425, 2.2],
        vak: [[204, 430, 56, 90]],
        t: { m: ['Witte borst', 'Bij een kuifeend is die zwart.'], v: ['Grijze borst', 'Onder de witte ring.'] }
      },
      {
        n: 'vleugel',
        p: [440, 416],
        z: [450, 425, 2],
        vak: [[440, 414, 120, 44]],
        t: { m: ['Zwart-wit gestreepte rug', 'Als de toetsen van een piano.'], v: ['Grijze vleugel', 'Met een groot wit vlak.'] }
      },
      {
        n: 'flank',
        p: [410, 516],
        z: [410, 510, 2.1],
        vak: [[410, 514, 150, 42]],
        t: { m: ['Witte flank', 'Met een dun zwart randje erboven.'], v: ['Grijze flank', 'Zonder strepen.'] }
      }
    ],
    les: () => plaatRij('brilduiker', ['tik m 1', 'kleed v', 'tik m 2', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik m 4'])
  },
  topper: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Donkere kop zonder kuif', v: 'Bruine kop met een witte vlek' },
    heel: { m: ['Man', 'Zwart, wit en weer zwart.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [215, 240, 320],
    d: [
      {
        n: 'snavel',
        p: [108, 282],
        z: [145, 265, 3],
        vak: [[130, 268, 54, 32]],
        t: { m: ['Brede blauwgrijze snavel', 'Alleen het puntje is zwart.'], v: ['Brede blauwgrijze snavel', 'Alleen het puntje is zwart.'] }
      },
      {
        n: 'kop',
        p: [254, 200],
        z: [230, 215, 2.7],
        vak: [[246, 206, 66, 48]],
        t: { m: ['Zwarte kop', 'Rond, met een groene glans.'], v: ['Witte vlek bij de snavel', 'Die is groter dan bij een kuifeend.'] },
        bij: { v: { p: [186, 232], z: [200, 240, 3], vak: [[184, 240, 26, 48]] } }
      },
      {
        n: 'borst',
        p: [204, 430],
        z: [215, 425, 2.2],
        vak: [[204, 430, 56, 90]],
        t: { m: ['Zwarte borst', 'Scherp afgesneden van de witte flank.'], v: ['Bruine borst', 'Donkerder dan haar flank.'] }
      },
      {
        n: 'rug',
        p: [430, 404],
        z: [440, 415, 2.1],
        vak: [[430, 406, 120, 38]],
        t: { m: ['Lichtgrijze rug', 'Bij een kuifeend is die zwart.'], v: ['Bruingrijze rug', 'Met een wit vlak op de vleugel.'] }
      },
      {
        n: 'flank',
        p: [410, 516],
        z: [410, 510, 2.1],
        vak: [[410, 514, 150, 42]],
        t: { m: ['Witte flank', 'Van ver zie je dat het eerst.'], v: ['Bruine flank', 'Met fijne lijntjes.'] }
      },
      {
        n: 'staart',
        p: [676, 500],
        z: [665, 480, 2.5],
        vak: [[672, 496, 60, 46]],
        t: { m: ['Zwarte achterkant', 'Net zo zwart als zijn borst.'], v: ['Donkerbruine achterkant', 'Donkerder dan haar flank.'] },
        q: { m: 'de zwarte achterkant', v: 'de donkerbruine achterkant' }
      }
    ],
    les: () => plaatRij('topper', ['tik m 3', 'kleed v', 'tik m 2', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik m 4'])
  },
  dodaars: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Kastanjebruine wang en een lichte vlek', w: 'Bleke wang en een donkere kruin' },
    heel: { m: ['Zomerkleed', 'Man en vrouw zijn gelijk.'], w: ['Winterkleed', 'Lichter en bruiner. Een jonge vogel lijkt hierop.'] },
    uit: [225, 325, 280],
    d: [
      {
        n: 'mondhoek',
        p: [182, 340],
        z: [190, 335, 3.2],
        vak: [[170, 338, 60, 28]],
        t: { m: ['Geelgroene vlek', 'In de hoek van zijn snavel.'], w: ['Bleke vlek', 'In de zomer is hij feller.'] },
        q: { m: 'de geelgroene vlek bij de snavel', w: 'de bleke vlek bij de snavel' }
      },
      {
        n: 'kruin',
        p: [256, 266],
        z: [245, 295, 3],
        vak: [[242, 276, 54, 28]],
        t: { m: ['Zwarte kruin', 'Die loopt door tot in zijn nek.'], w: ['Donkere kruin', 'De rest van zijn kop is licht.'] }
      },
      {
        n: 'hals',
        p: [246, 414],
        z: [245, 390, 2.7],
        vak: [[238, 388, 46, 50]],
        t: { m: ['Kastanjebruine hals', 'Ook zijn wang heeft die kleur.'], w: ['Geelbruine hals', 'Zo zie je hem van herfst tot lente.'] }
      },
      {
        n: 'vleugel',
        p: [430, 424],
        z: [430, 430, 2.2],
        vak: [[430, 430, 110, 46]],
        t: { m: ['Bruine vleugel', 'Zonder wit, ook in de vlucht.'], w: ['Bruine vleugel', 'Zonder wit, ook in de vlucht.'] }
      },
      {
        n: 'flank',
        p: [400, 530],
        z: [400, 525, 2.2],
        vak: [[400, 526, 140, 40]],
        t: { m: ['Bruine flank', 'Met donkere vlekjes.'], w: ['Lichtbruine flank', 'Met donkere vlekjes.'] }
      },
      {
        n: 'achterste',
        p: [572, 480],
        z: [550, 475, 2.6],
        vak: [[566, 476, 44, 62]],
        t: { m: ['Donzig achterste', 'Zonder echte staart.'], w: ['Donzig achterste', 'Nog lichter dan in de zomer.'] },
        q: { m: 'het donzige achterste', w: 'het donzige achterste' }
      }
    ],
    les: () => plaatRij('dodaars', ['tik m 2', 'kleed w', 'tik m 5', 'kop w', 'tik m 0', 'kleed m', 'kop m', 'tik w 2'])
  },
  witgat: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donkere kop met een wit streepje', j: 'Bruine kop met een wit streepje' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Iets bruiner, met geelbruine stipjes.'] },
    uit: [215, 175, 290],
    d: [
      {
        n: 'snavel',
        p: [132, 186],
        z: [160, 180, 2.6],
        vak: [[150, 182, 66, 28]],
        t: { m: ['Rechte, donkere snavel', 'Daarmee prikt hij in de modder.'], j: ['Rechte, donkere snavel', 'Net zo lang als bij de ouders.'] }
      },
      {
        n: 'wenkbrauw',
        p: [228, 140],
        z: [240, 145, 3.2],
        vak: [[230, 140, 28, 18]],
        t: { m: ['Wit streepje', 'Het loopt niet verder dan zijn oog.'], j: ['Wit streepje', 'Het loopt niet verder dan zijn oog.'] }
      },
      {
        n: 'borst',
        p: [290, 340],
        z: [300, 325, 2.2],
        vak: [[300, 330, 76, 80]],
        t: { m: ['Gestreepte borst', 'Scherp afgesneden van de witte buik.'], j: ['Gestreepte borst', 'Lichter dan bij de ouders.'] }
      },
      {
        n: 'rug',
        p: [470, 266],
        z: [465, 270, 2.1],
        vak: [[466, 272, 130, 72]],
        t: { m: ['Donkere rug', 'Bezaaid met witte stipjes.'], j: ['Donkerbruine rug', 'Bezaaid met geelbruine stipjes.'] }
      },
      {
        n: 'poten',
        p: [436, 560],
        z: [445, 550, 2],
        vak: [[455, 555, 72, 110]],
        t: { m: ['Groenige poten', 'Bij een tureluur zijn ze oranjerood.'], j: ['Groenige poten', 'Bij een tureluur zijn ze oranjerood.'] }
      },
      {
        n: 'staart',
        p: [718, 418],
        z: [690, 405, 2.8],
        vak: [[716, 416, 40, 30]],
        t: { m: ['Korte, gestreepte staart', 'Daarboven zit de witte stuit.'], j: ['Korte, gestreepte staart', 'Daarboven zit de witte stuit.'] }
      }
    ],
    les: () => plaatRij('witgat', ['tik m 3', 'kleed j', 'tik m 1', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik j 3'])
  },
  oeverloper: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruine kop met een lichte wenkbrauw', j: 'Bruine kop met fijne streepjes' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met lichte randjes op zijn vleugels.'] },
    uit: [215, 175, 290],
    d: [
      {
        n: 'snavel',
        p: [146, 186],
        z: [170, 178, 2.6],
        vak: [[166, 180, 52, 26]],
        t: { m: ['Rechte, bruine snavel', 'Korter dan bij de witgat.'], j: ['Rechte, bruine snavel', 'Korter dan bij de witgat.'] }
      },
      {
        n: 'borst',
        p: [262, 300],
        z: [285, 290, 2.3],
        vak: [[272, 290, 44, 76]],
        t: { m: ['Bruine borst', 'Met zachte streepjes.'], j: ['Bruine borst', 'Met heel weinig streepjes.'] }
      },
      {
        n: 'haakje',
        p: [354, 300],
        z: [345, 300, 2.4],
        vak: [[354, 316, 34, 82]],
        t: { m: ['Wit haakje', 'Zijn beste kenmerk.'], j: ['Wit haakje', 'Dat hebben jonge vogels ook al.'] }
      },
      {
        n: 'vleugel',
        p: [500, 276],
        z: [490, 275, 2.1],
        vak: [[494, 282, 116, 70]],
        t: { m: ['Bruine vleugel', 'Met wat donkere tekening.'], j: ['Vleugel met lichte randjes', 'Zo herken je een jonge vogel.'] }
      },
      {
        n: 'poten',
        p: [432, 530],
        z: [445, 520, 2.1],
        vak: [[455, 520, 72, 80]],
        t: { m: ['Korte, geelgroene poten', 'Korter dan bij de witgat.'], j: ['Korte, geelgroene poten', 'Korter dan bij de witgat.'] }
      },
      {
        n: 'staart',
        p: [736, 428],
        z: [700, 410, 2.7],
        vak: [[728, 424, 54, 40]],
        t: { m: ['Lange staart', 'Hij steekt voorbij de vleugels.'], j: ['Lange staart', 'Hij steekt voorbij de vleugels.'] }
      }
    ],
    les: () => plaatRij('oeverloper', ['tik m 2', 'kleed j', 'tik m 5', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 0'])
  },
  groenpootruiter: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Grijze kop met donkere streepjes', w: 'Lichtgrijze, bijna effen kop' },
    heel: { m: ['Zomerkleed', 'Man en vrouw zijn gelijk.'], w: ['Winterkleed', 'Veel lichter. Een jonge vogel lijkt hierop, maar is bruiner.'] },
    uit: [208, 182, 326],
    d: [
      {
        n: 'snavel',
        p: [112, 192],
        z: [150, 182, 2.6],
        vak: [[136, 184, 92, 28]],
        t: {
          m: ['Snavel iets omhoog', 'Dik aan het begin, met een donkere punt.'],
          w: ['Snavel iets omhoog', 'Dik aan het begin, met een donkere punt.']
        },
        q: { m: 'de snavel die iets omhoog wijst', w: 'de snavel die iets omhoog wijst' }
      },
      {
        n: 'borst',
        p: [290, 340],
        z: [300, 325, 2.2],
        vak: [[300, 330, 76, 80]],
        t: { m: ['Gevlekte borst', 'Vol donkere streepjes.'], w: ['Lichte borst', 'Met alleen wat fijne streepjes.'] }
      },
      {
        n: 'rug',
        p: [470, 266],
        z: [465, 270, 2.1],
        vak: [[466, 272, 130, 72]],
        t: { m: ['Grijze rug', 'Met zwarte tekening op de veren.'], w: ['Grijze rug', 'Elke veer heeft een licht randje.'] }
      },
      {
        n: 'poten',
        p: [436, 570],
        z: [445, 560, 2],
        vak: [[455, 570, 72, 122]],
        t: { m: ['Groene poten', 'Daar komt zijn naam vandaan.'], w: ['Groene poten', 'Ook in de winter.'] }
      },
      {
        n: 'buik',
        p: [500, 430],
        z: [490, 425, 2.2],
        vak: [[490, 432, 100, 30]],
        t: { m: ['Witte buik', 'Zonder vlekken.'], w: ['Witte buik', 'Zonder vlekken.'] }
      },
      {
        n: 'staart',
        p: [718, 418],
        z: [690, 405, 2.8],
        vak: [[716, 416, 40, 30]],
        t: {
          m: ['Gestreepte staart', 'In de vlucht zie je ook een wit vlak op zijn rug.'],
          w: ['Gestreepte staart', 'In de vlucht zie je ook een wit vlak op zijn rug.']
        }
      }
    ],
    les: () => plaatRij('groenpootruiter', ['tik m 3', 'kleed w', 'tik m 0', 'kop w', 'tik m 1', 'kleed m', 'kop m', 'tik w 1'])
  },
  kleineplevier: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwart-wit masker en een gele oogring', j: 'Bruin masker en een fletse oogring' },
    heel: { m: ['Volwassen', 'Man en vrouw lijken heel veel op elkaar.'], j: ['Jonge vogel', 'Bruin waar de ouders zwart zijn.'] },
    uit: [220, 275, 280],
    d: [
      {
        n: 'snavel',
        p: [131, 280],
        z: [170, 265, 3],
        vak: [[152, 270, 42, 28]],
        t: { m: ['Donkere snavel', 'Bij een bontbekplevier is hij oranje met zwart.'], j: ['Donkere snavel', 'Kort en stevig.'] }
      },
      {
        n: 'oog',
        p: [220, 244],
        z: [215, 245, 3.4],
        vak: [[210, 247, 28, 26]],
        t: { m: ['Gele oogring', 'Zijn beste kenmerk.'], j: ['Fletse oogring', 'Later wordt hij feller geel.'] }
      },
      {
        n: 'band',
        p: [262, 330],
        z: [262, 325, 2.8],
        vak: [[254, 330, 58, 30]],
        t: { m: ['Zwarte borstband', 'Smaller dan bij een bontbekplevier.'], j: ['Bruine borstband', 'In het midden vaak onderbroken.'] }
      },
      {
        n: 'vleugel',
        p: [450, 398],
        z: [450, 395, 2.1],
        vak: [[450, 396, 130, 62]],
        t: { m: ['Zandbruine vleugel', 'Tussen de steentjes valt hij niet op.'], j: ['Zandbruine vleugel', 'Elke veer heeft een licht randje.'] }
      },
      {
        n: 'buik',
        p: [370, 500],
        z: [380, 490, 2.1],
        vak: [[370, 500, 120, 56]],
        t: { m: ['Witte buik', 'Zonder vlekken.'], j: ['Witte buik', 'Zonder vlekken.'] }
      },
      {
        n: 'poten',
        p: [380, 626],
        z: [395, 615, 2.4],
        vak: [[395, 622, 66, 46]],
        t: {
          m: ['Vleeskleurige poten', 'Bij een bontbekplevier zijn ze oranje.'],
          j: ['Vleeskleurige poten', 'Bij een bontbekplevier zijn ze oranje.']
        }
      }
    ],
    les: () => plaatRij('kleineplevier', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik m 0', 'kleed m', 'kop m', 'tik j 2'])
  },
  regenwulp: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donkere kruin met een lichte streep', j: 'Gestreepte kop en een kortere snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met lichtere vlekken op rug en vleugel.'] },
    uit: [285, 172, 312],
    d: [
      {
        n: 'snavel',
        p: [176, 158],
        z: [215, 140, 2.5],
        vak: [[218, 134, 82, 62]],
        t: { m: ['Kromme snavel', 'Veel korter dan bij een wulp.'], j: ['Kromme snavel', 'Nog korter dan bij de ouders.'] }
      },
      {
        n: 'kruin',
        p: [346, 66],
        z: [330, 85, 3],
        vak: [[334, 74, 40, 22]],
        t: { m: ['Gestreepte kruin', 'Donker, met een lichte streep in het midden.'], j: ['Gestreepte kruin', 'Net als bij de ouders.'] }
      },
      {
        n: 'hals',
        p: [336, 220],
        z: [345, 215, 2.5],
        vak: [[342, 218, 42, 70]],
        t: { m: ['Gestreepte hals', 'Met korte, bruine streepjes.'], j: ['Gestreepte hals', 'Met korte, bruine streepjes.'] }
      },
      {
        n: 'vleugel',
        p: [500, 320],
        z: [500, 315, 2],
        vak: [[506, 316, 130, 76]],
        t: { m: ['Bruine vleugel', 'Donker met lichte randjes.'], j: ['Bruine vleugel met lichte vlekken', 'Zo herken je een jonge vogel.'] }
      },
      {
        n: 'flank',
        p: [430, 446],
        z: [430, 435, 2.2],
        vak: [[430, 436, 96, 34]],
        t: { m: ['Gestreepte flank', 'Met donkere pijltjes.'], j: ['Gestreepte flank', 'Met donkere pijltjes.'] }
      },
      {
        n: 'poten',
        p: [460, 590],
        z: [470, 580, 2],
        vak: [[476, 590, 72, 110]],
        t: { m: ['Blauwgrijze poten', 'Lang, maar korter dan bij een wulp.'], j: ['Blauwgrijze poten', 'Lang, maar korter dan bij een wulp.'] }
      }
    ],
    les: () => plaatRij('regenwulp', ['tik m 1', 'kleed j', 'tik m 0', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik j 3'])
  },
  roerdomp: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte kruin en een zwarte baardstreep', j: 'Bruine kruin en een bruine baardstreep' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Bruiner en iets lichter.'] },
    uit: [215, 195, 340],
    d: [
      {
        n: 'snavel',
        p: [92, 172],
        z: [130, 165, 2.6],
        vak: [[106, 166, 68, 32]],
        t: { m: ['Groengele snavel', 'Bij gevaar wijst hij recht omhoog.'], j: ['Groengele snavel', 'Bij gevaar wijst hij recht omhoog.'] }
      },
      {
        n: 'kruin',
        p: [240, 108],
        z: [225, 125, 3],
        vak: [[216, 116, 72, 26]],
        t: { m: ['Zwarte kruin', 'Zijn donkerste plek.'], j: ['Bruine kruin', 'Die wordt later zwart.'] }
      },
      {
        n: 'baardstreep',
        p: [216, 196],
        z: [210, 185, 3],
        vak: [[206, 190, 50, 30]],
        t: { m: ['Zwarte baardstreep', 'Van zijn snavel tot onder zijn wang.'], j: ['Bruine baardstreep', 'Die wordt later zwart.'] }
      },
      {
        n: 'hals',
        p: [222, 290],
        z: [230, 285, 2.6],
        vak: [[224, 276, 48, 68]],
        t: { m: ['Gestreepte hals', 'Tussen het riet zie je hem niet meer.'], j: ['Gestreepte hals', 'Tussen het riet zie je hem niet meer.'] }
      },
      {
        n: 'rug',
        p: [440, 350],
        z: [440, 350, 2.1],
        vak: [[440, 350, 136, 82]],
        t: { m: ['Goudbruine rug met zwarte vlekken', 'Een perfecte schutkleur.'], j: ['Bruine rug met donkere vlekken', 'Een perfecte schutkleur.'] }
      },
      {
        n: 'poten',
        p: [416, 560],
        z: [440, 560, 2],
        vak: [[448, 580, 70, 92]],
        t: { m: ['Groene poten', 'Met lange tenen, om op riet te staan.'], j: ['Groene poten', 'Met lange tenen, om op riet te staan.'] }
      }
    ],
    les: () => plaatRij('roerdomp', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik m 2'])
  },
  purperreiger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte kruin en een zwarte streep langs de wang', j: 'Bruine kop zonder strepen' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Zandbruin en zonder zwarte strepen.'] },
    uit: [205, 160, 312],
    d: [
      {
        n: 'snavel',
        p: [102, 106],
        z: [140, 100, 2.6],
        vak: [[122, 102, 70, 28]],
        t: {
          m: ['Lange, spitse snavel', 'Daarmee vangt hij vissen en kikkers.'],
          j: ['Lange, spitse snavel', 'Daarmee vangt hij vissen en kikkers.']
        }
      },
      {
        n: 'kruin',
        p: [232, 58],
        z: [220, 70, 3],
        vak: [[224, 60, 54, 32]],
        t: { m: ['Zwarte kruin', 'Met lange, dunne sierveren.'], j: ['Bruine kruin', 'De sierveren komen later.'] }
      },
      {
        n: 'hals',
        p: [232, 200],
        z: [232, 195, 2.5],
        vak: [[232, 190, 38, 88]],
        t: { m: ['Roestbruine hals', 'Met lange, zwarte strepen.'], j: ['Bruine hals', 'Zonder de lange, zwarte strepen.'] },
        q: { m: 'de roestbruine hals met zwarte strepen', j: 'de bruine hals' }
      },
      {
        n: 'rug',
        p: [500, 374],
        z: [490, 370, 2.1],
        vak: [[476, 368, 116, 62]],
        t: { m: ['Donkergrijze rug', 'Met roestbruine sierveren.'], j: ['Zandbruine rug', 'Veel lichter dan bij de ouders.'] }
      },
      {
        n: 'buik',
        p: [370, 432],
        z: [380, 425, 2.2],
        vak: [[380, 424, 100, 48]],
        t: { m: ['Donkere buik', 'Paarsbruin.'], j: ['Lichte buik', 'Zandkleurig.'] }
      },
      {
        n: 'poten',
        p: [416, 570],
        z: [440, 565, 2],
        vak: [[448, 580, 70, 92]],
        t: { m: ['Geelbruine poten', 'In de vlucht steken ze ver uit.'], j: ['Geelbruine poten', 'In de vlucht steken ze ver uit.'] }
      }
    ],
    les: () => plaatRij('purperreiger', ['tik m 2', 'kleed j', 'tik m 1', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 4'])
  },
  waterral: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Blauwgrijze kop en een rode snavel', j: 'Bleke kop en een doffe snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Bruiner en bleker dan de ouders.'] },
    uit: [205, 190, 310],
    d: [
      {
        n: 'snavel',
        p: [102, 208],
        z: [140, 200, 2.7],
        vak: [[114, 206, 58, 32]],
        t: { m: ['Lange rode snavel', 'Veel langer dan bij een waterhoen.'], j: ['Doffe snavel', 'Die wordt later rood.'] }
      },
      {
        n: 'kruin',
        p: [232, 128],
        z: [220, 140, 3],
        vak: [[220, 136, 56, 28]],
        t: { m: ['Bruine kruin', 'Met zwarte streepjes.'], j: ['Bruine kruin', 'Met zwarte streepjes.'] }
      },
      {
        n: 'borst',
        p: [206, 330],
        z: [215, 325, 2.3],
        vak: [[208, 320, 50, 92]],
        t: { m: ['Blauwgrijze borst', 'Ook zijn wang heeft die kleur.'], j: ['Bleke, bruingrijze borst', 'Later wordt die blauwgrijs.'] }
      },
      {
        n: 'rug',
        p: [430, 284],
        z: [430, 285, 2.2],
        vak: [[430, 290, 146, 50]],
        t: { m: ['Bruine rug', 'Met zwarte strepen.'], j: ['Bruine rug', 'Met zwarte strepen.'] }
      },
      {
        n: 'flank',
        p: [430, 428],
        z: [430, 425, 2.1],
        vak: [[424, 430, 140, 68]],
        t: { m: ['Zwart-wit gestreepte flank', 'Net een zebra.'], j: ['Bruin-wit gestreepte flank', 'De strepen zijn al goed te zien.'] }
      },
      {
        n: 'staart',
        p: [660, 322],
        z: [640, 325, 2.6],
        vak: [[652, 328, 54, 56]],
        t: { m: ['Witte onderstaart', 'Die wipt op als hij loopt.'], j: ['Witte onderstaart', 'Die wipt op als hij loopt.'] }
      }
    ],
    les: () => plaatRij('waterral', ['tik m 0', 'kleed j', 'tik m 4', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik j 2'])
  },
  snor: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Effen bruine kop', j: 'Warmbruine kop met een gele mondhoek' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Iets warmer bruin.'] },
    uit: [215, 185, 300],
    d: [
      {
        n: 'snavel',
        p: [108, 168],
        z: [140, 160, 2.8],
        vak: [[124, 166, 40, 24]],
        t: { m: ['Dunne snavel', 'Daarmee pikt hij insecten van het riet.'], j: ['Dunne snavel met een gele mondhoek', 'Die verdwijnt later.'] }
      },
      {
        n: 'kop',
        p: [238, 112],
        z: [225, 130, 2.8],
        vak: [[230, 118, 54, 32]],
        t: { m: ['Effen bruine kop', 'Met een heel vage wenkbrauw.'], j: ['Warmbruine kop', 'Met een heel vage wenkbrauw.'] }
      },
      {
        n: 'keel',
        p: [180, 250],
        z: [185, 245, 2.7],
        vak: [[184, 248, 38, 46]],
        t: { m: ['Lichte keel', 'Met wat vage vlekjes.'], j: ['Lichte keel', 'Met wat vage vlekjes.'] }
      },
      {
        n: 'vleugel',
        p: [350, 340],
        z: [345, 335, 2.2],
        vak: [[350, 340, 96, 96]],
        t: { m: ['Effen vleugel', 'Zonder strepen, donkerder dan bij de karekiet.'], j: ['Effen vleugel', 'Zonder strepen, warmbruin.'] }
      },
      {
        n: 'flank',
        p: [290, 430],
        z: [290, 420, 2.3],
        vak: [[280, 424, 72, 52]],
        t: { m: ['Bruinige flank', 'Donkerder dan de keel.'], j: ['Bruinige flank', 'Donkerder dan de keel.'] }
      },
      {
        n: 'staart',
        p: [622, 630],
        z: [600, 600, 2.4],
        vak: [[610, 612, 70, 74]],
        t: { m: ['Brede, donkere staart', 'Met een ronde punt.'], j: ['Brede, donkere staart', 'Met een ronde punt.'] }
      }
    ],
    les: () => plaatRij('snor', ['tik m 1', 'kleed j', 'tik m 5', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik m 2'])
  },
  groterekarekiet: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Stevige snavel en een lichte wenkbrauw', j: 'Warmbruine kop met een gele mondhoek' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Warmer bruin en zonder streepjes op de keel.'] },
    uit: [210, 185, 310],
    d: [
      {
        n: 'snavel',
        p: [100, 170],
        z: [140, 162, 2.7],
        vak: [[120, 168, 48, 28]],
        t: { m: ['Stevige snavel', 'Dikker dan bij de kleine karekiet.'], j: ['Stevige snavel met een gele mondhoek', 'Die verdwijnt later.'] }
      },
      {
        n: 'wenkbrauw',
        p: [228, 125],
        z: [215, 140, 3.1],
        vak: [[206, 130, 58, 20]],
        t: { m: ['Lichte wenkbrauw', 'Duidelijker dan bij de kleine karekiet.'], j: ['Lichte wenkbrauw', 'Net als bij de ouders.'] }
      },
      {
        n: 'keel',
        p: [180, 250],
        z: [185, 245, 2.7],
        vak: [[184, 248, 38, 46]],
        t: { m: ['Keel met fijne grijze streepjes', 'Je ziet ze alleen van dichtbij.'], j: ['Roomwitte keel', 'Zonder streepjes.'] }
      },
      {
        n: 'vleugel',
        p: [350, 340],
        z: [345, 335, 2.2],
        vak: [[350, 340, 96, 96]],
        t: { m: ['Bruine vleugel', 'Zonder strepen.'], j: ['Warmbruine vleugel', 'Met lichte randjes.'] }
      },
      {
        n: 'stuit',
        p: [478, 440],
        z: [470, 435, 2.6],
        vak: [[474, 440, 42, 46]],
        t: { m: ['Warmbruine stuit', 'Warmer van kleur dan zijn rug.'], j: ['Roestbruine stuit', 'Warmer van kleur dan zijn rug.'] }
      },
      {
        n: 'staart',
        p: [622, 630],
        z: [600, 600, 2.4],
        vak: [[610, 612, 70, 74]],
        t: { m: ['Lange bruine staart', 'Met een ronde punt.'], j: ['Lange bruine staart', 'Met een ronde punt.'] }
      }
    ],
    les: () => plaatRij('groterekarekiet', ['tik m 0', 'kleed j', 'tik m 1', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik j 2'])
  },
  zeearend: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Lichte kop en een grote gele snavel', j: 'Donkere kop en een donkere snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw lijken op elkaar. Zij is groter.'], j: ['Jonge vogel', 'Nog zonder witte staart.'] },
    uit: [255, 190, 330],
    d: [
      {
        n: 'snavel',
        p: [178, 152],
        z: [205, 135, 2.7],
        vak: [[196, 134, 46, 46]],
        t: { m: ['Enorme gele snavel', 'Bijna zo lang als zijn kop.'], j: ['Donkere snavel', 'Die wordt na een paar jaar geel.'] }
      },
      {
        n: 'kop',
        p: [300, 86],
        z: [280, 115, 2.7],
        vak: [[290, 104, 62, 46]],
        t: { m: ['Lichte kop', 'Veel lichter dan zijn lijf.'], j: ['Donkerbruine kop', 'Net zo donker als zijn lijf.'] }
      },
      {
        n: 'borst',
        p: [262, 330],
        z: [275, 325, 2.2],
        vak: [[276, 340, 60, 104]],
        t: { m: ['Bruine borst', 'Met donkere vlekken.'], j: ['Bruine borst', 'Met donkere vlekken.'] }
      },
      {
        n: 'vleugel',
        p: [480, 344],
        z: [470, 340, 2],
        vak: [[470, 340, 96, 116]],
        t: { m: ['Brede vleugel', 'In de lucht zo plat als een plank.'], j: ['Brede vleugel', 'In de lucht zo plat als een plank.'] }
      },
      {
        n: 'staart',
        p: [592, 664],
        z: [570, 650, 2.4],
        vak: [[572, 640, 66, 66]],
        t: { m: ['Witte staart', 'Kort, met de vorm van een wig.'], j: ['Bruine staart', 'Die wordt langzaam wit.'] }
      },
      {
        n: 'poten',
        p: [424, 640],
        z: [400, 620, 2.4],
        vak: [[396, 640, 72, 42]],
        t: { m: ['Gele poten', 'Met sterke klauwen om vis te grijpen.'], j: ['Gele poten', 'Met sterke klauwen om vis te grijpen.'] }
      }
    ],
    les: () => plaatRij('zeearend', ['tik m 0', 'kleed j', 'tik m 4', 'kop j', 'tik m 1', 'kleed m', 'kop m', 'tik j 4'])
  },
  blauwekiekendief: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Lichtgrijze kop en een geel oog', v: 'Bruine kop met een lichte rand om het gezicht' },
    heel: { m: ['Man', 'Lichtgrijs, bijna als een meeuw.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [285, 190, 300],
    d: [
      {
        n: 'snavel',
        p: [190, 138],
        z: [215, 125, 2.9],
        vak: [[206, 134, 34, 32]],
        t: {
          m: ['Korte haaksnavel', 'Geel bij het begin, met een donkere punt.'],
          v: ['Korte haaksnavel', 'Geel bij het begin, met een donkere punt.']
        }
      },
      {
        n: 'kop',
        p: [300, 92],
        z: [285, 115, 2.7],
        vak: [[286, 104, 56, 42]],
        t: { m: ['Lichtgrijze kop', 'Zonder strepen.'], v: ['Bruine kop', 'Met een gezicht als van een uil.'] }
      },
      {
        n: 'borst',
        p: [262, 330],
        z: [275, 325, 2.2],
        vak: [[276, 340, 60, 104]],
        t: { m: ['Grijze borst', 'Met een scherpe grens naar de witte buik.'], v: ['Gestreepte borst', 'Bruine strepen op beige.'] }
      },
      {
        n: 'vleugel',
        p: [480, 344],
        z: [470, 340, 2],
        vak: [[460, 330, 96, 116]],
        t: { m: ['Grijze vleugel', 'In de vlucht zie je zwarte punten.'], v: ['Bruine vleugel', 'Met lichte randen.'] }
      },
      {
        n: 'vleugelpunt',
        p: [572, 580],
        z: [560, 570, 2.5],
        vak: [[560, 572, 60, 56]],
        t: { m: ['Zwarte vleugelpunt', 'Alsof hij hem in de inkt doopte.'], v: ['Donkere vleugelpunt', 'Minder zwart dan bij de man.'] }
      },
      {
        n: 'staart',
        p: [662, 700],
        z: [640, 670, 2.4],
        vak: [[650, 680, 46, 60]],
        t: { m: ['Lichtgrijze staart', 'Zonder banden.'], v: ['Gebandeerde staart', 'Erboven zit een witte stuit.'] }
      }
    ],
    les: () => plaatRij('blauwekiekendief', ['tik m 4', 'kleed v', 'tik m 2', 'kop v', 'tik v 5', 'kleed m', 'kop m', 'tik v 2'])
  },
  wespendief: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Blauwgrijze kop en een geel oog', v: 'Bruine kop en een geel oog' },
    heel: { m: ['Man', 'Elke wespendief heeft een andere tekening.'], v: ['Vrouw', 'Bruiner dan de man.'] },
    uit: [285, 190, 300],
    d: [
      {
        n: 'snavel',
        p: [196, 138],
        z: [218, 125, 2.9],
        vak: [[212, 132, 32, 30]],
        t: {
          m: ['Kleine, slanke snavel', 'Daarmee peutert hij larven uit een nest.'],
          v: ['Kleine, slanke snavel', 'Daarmee peutert hij larven uit een nest.']
        }
      },
      {
        n: 'kop',
        p: [300, 92],
        z: [285, 115, 2.7],
        vak: [[290, 104, 56, 44]],
        t: { m: ['Blauwgrijze kop', 'De veertjes lijken op schubben.'], v: ['Bruine kop', 'De veertjes lijken op schubben.'] }
      },
      {
        n: 'borst',
        p: [262, 330],
        z: [275, 325, 2.2],
        vak: [[276, 340, 60, 104]],
        t: { m: ['Borst met bruine banden', 'Op een lichte ondergrond.'], v: ['Bruine borst met donkere banden', 'Warmer van kleur dan bij de man.'] }
      },
      {
        n: 'vleugel',
        p: [480, 344],
        z: [470, 340, 2],
        vak: [[470, 340, 96, 116]],
        t: { m: ['Bruine vleugel', 'Langer dan bij een buizerd.'], v: ['Bruine vleugel', 'Langer dan bij een buizerd.'] }
      },
      {
        n: 'staart',
        p: [650, 690],
        z: [630, 665, 2.4],
        vak: [[640, 680, 50, 60]],
        t: {
          m: ['Lange staart met een paar banden', 'De donkerste band zit aan het eind.'],
          v: ['Lange staart met een paar banden', 'De donkerste band zit aan het eind.']
        },
        q: { m: 'de lange staart', v: 'de lange staart' }
      },
      {
        n: 'poten',
        p: [424, 640],
        z: [400, 620, 2.4],
        vak: [[396, 640, 72, 42]],
        t: { m: ['Gele poten', 'Met lange tenen om te graven.'], v: ['Gele poten', 'Met lange tenen om te graven.'] }
      }
    ],
    les: () => plaatRij('wespendief', ['tik m 1', 'kleed v', 'tik m 2', 'kop v', 'tik m 5', 'kleed m', 'kop m', 'tik v 4'])
  },
  rodewouw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Lichtgrijze kop met donkere streepjes', j: 'Zandbruine kop en een donker oog' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Bleker, met een lichtere borst.'] },
    uit: [285, 190, 300],
    d: [
      {
        n: 'snavel',
        p: [190, 140],
        z: [215, 125, 2.9],
        vak: [[206, 134, 36, 32]],
        t: { m: ['Haaksnavel', 'Geel bij het begin, met een donkere punt.'], j: ['Haaksnavel', 'Geel bij het begin, met een donkere punt.'] }
      },
      {
        n: 'kop',
        p: [300, 92],
        z: [285, 115, 2.7],
        vak: [[290, 104, 58, 46]],
        t: { m: ['Lichtgrijze kop', 'Met fijne donkere streepjes.'], j: ['Zandbruine kop', 'Later wordt die lichtgrijs.'] }
      },
      {
        n: 'borst',
        p: [262, 330],
        z: [275, 325, 2.2],
        vak: [[276, 340, 60, 104]],
        t: { m: ['Roestrode borst', 'Met donkere streepjes.'], j: ['Geelbruine borst', 'Met lichte streepjes.'] }
      },
      {
        n: 'vleugel',
        p: [480, 344],
        z: [470, 340, 2],
        vak: [[470, 340, 96, 116]],
        t: {
          m: ['Bruine vleugel met rode randen', 'In de vlucht zie je een groot wit vlak.'],
          j: ['Bruine vleugel met lichte randen', 'In de vlucht zie je een groot wit vlak.']
        }
      },
      {
        n: 'staart',
        p: [640, 612],
        z: [620, 625, 2.3],
        vak: [[616, 636, 96, 96]],
        t: { m: ['Diep gevorkte staart', 'Daarmee stuurt hij in de lucht.'], j: ['Gevorkte staart', 'De vork is nog minder diep.'] }
      },
      {
        n: 'poten',
        p: [424, 640],
        z: [400, 620, 2.4],
        vak: [[396, 640, 72, 42]],
        t: { m: ['Gele poten', 'Onder een roestrode broek.'], j: ['Gele poten', 'Onder een lichtbruine broek.'] }
      }
    ],
    les: () => plaatRij('rodewouw', ['tik m 4', 'kleed j', 'tik m 1', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik j 2'])
  },
  velduil: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Gele ogen in donkere vlekken', v: 'Donkerder gezicht met gele ogen' },
    heel: { m: ['Man', 'Licht van kleur, met veel wit op zijn buik.'], v: ['Vrouw', 'Donkerder en warmer van kleur.'] },
    uit: [292, 255, 300],
    d: [
      {
        n: 'oren',
        p: [336, 150],
        z: [300, 175, 3],
        vak: [[298, 158, 46, 24]],
        t: { m: ['Heel korte oorpluimen', 'Meestal zie je ze niet eens.'], v: ['Heel korte oorpluimen', 'Meestal zie je ze niet eens.'] }
      },
      {
        n: 'oog',
        p: [248, 256],
        z: [260, 255, 3],
        vak: [[292, 256, 84, 32]],
        t: { m: ['Felgele ogen', 'In zwarte vlekken, net make-up.'], v: ['Felgele ogen', 'In zwarte vlekken, net make-up.'] }
      },
      {
        n: 'borst',
        p: [272, 400],
        z: [285, 395, 2.4],
        vak: [[290, 410, 72, 68]],
        t: {
          m: ['Lichte borst met streepjes', 'De streepjes hebben geen zijtakken.'],
          v: ['Okergele borst met streepjes', 'Donkerder dan bij de man.']
        }
      },
      {
        n: 'vleugel',
        p: [452, 440],
        z: [445, 430, 2.2],
        vak: [[442, 430, 54, 110]],
        t: {
          m: ['Gevlekte vleugel', 'Lang en smal, voor zijn vlucht laag boven het gras.'],
          v: ['Gevlekte vleugel', 'Lang en smal, voor haar vlucht laag boven het gras.']
        }
      },
      {
        n: 'staart',
        p: [540, 620],
        z: [525, 615, 2.5],
        vak: [[524, 620, 46, 90]],
        t: { m: ['Gebandeerde staart', 'Zandgeel met bruin.'], v: ['Gebandeerde staart', 'Okergeel met bruin.'] }
      },
      {
        n: 'poten',
        p: [368, 650],
        z: [330, 630, 2.6],
        vak: [[330, 646, 66, 34]],
        t: { m: ['Bevederde poten', 'Tot op zijn tenen.'], v: ['Bevederde poten', 'Tot op haar tenen.'] }
      }
    ],
    les: () => plaatRij('velduil', ['tik m 1', 'kleed v', 'tik m 0', 'kop v', 'tik m 2', 'kleed m', 'kop m', 'tik v 2'])
  },
  steenloper: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwart-witte kop', w: 'Grijsbruine kop' },
    heel: { m: ['Zomerkleed', 'Kastanjebruin, zwart en wit.'], w: ['Winterkleed', 'Grijsbruin, maar nog steeds met een slab.'] },
    uit: [255, 240, 280],
    d: [
      {
        n: 'snavel',
        p: [160, 264],
        z: [185, 245, 2.8],
        vak: [[172, 256, 46, 28]],
        t: { m: ['Korte wigsnavel', 'Een handig breekijzer.'], w: ['Korte wigsnavel', 'Een handig breekijzer.'] }
      },
      {
        n: 'kop',
        p: [286, 178],
        z: [258, 205, 2.8],
        vak: [[262, 196, 56, 48]],
        t: { m: ['Zwart-witte kop', 'Elke vogel heeft een eigen tekening.'], w: ['Grijsbruine kop', 'Zonder scherpe tekening.'] }
      },
      {
        n: 'slab',
        p: [320, 398],
        z: [300, 350, 2.4],
        vak: [[300, 350, 72, 86]],
        t: { m: ['Zwarte slab', 'Alsof hij gaat eten.'], w: ['Donkerbruine slab', 'Ook in de winter goed te zien.'] }
      },
      {
        n: 'rug',
        p: [480, 342],
        z: [460, 340, 2.1],
        vak: [[460, 340, 120, 58]],
        t: { m: ['Kastanjebruine rug', 'Met zwarte vlekken.'], w: ['Grijsbruine rug', 'Met lichte randen.'] }
      },
      {
        n: 'buik',
        p: [440, 488],
        z: [420, 480, 2.3],
        vak: [[420, 488, 130, 36]],
        t: { m: ['Witte buik', 'Zonder vlekken.'], w: ['Witte buik', 'Zonder vlekken.'] }
      },
      {
        n: 'poten',
        p: [424, 620],
        z: [440, 610, 2.3],
        vak: [[448, 606, 70, 82]],
        t: { m: ['Oranje poten', 'Kort en fel van kleur.'], w: ['Oranje poten', 'Iets minder fel dan in de zomer.'] }
      }
    ],
    les: () => plaatRij('steenloper', ['tik m 5', 'kleed w', 'tik m 2', 'kop w', 'tik m 3', 'kleed m', 'kop m', 'tik w 2'])
  },
  kanoet: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Steenrode kop', w: 'Lichtgrijze kop met een witte wenkbrauw' },
    heel: { m: ['Zomerkleed', 'Zo zie je hem in mei.'], w: ['Winterkleed', 'Grijs als het wad.'] },
    uit: [250, 240, 300],
    d: [
      {
        n: 'snavel',
        p: [150, 276],
        z: [180, 250, 2.7],
        vak: [[164, 260, 54, 34]],
        t: { m: ['Rechte snavel', 'Zo lang als zijn kop.'], w: ['Rechte snavel', 'Zo lang als zijn kop.'] }
      },
      {
        n: 'kop',
        p: [286, 182],
        z: [258, 205, 2.8],
        vak: [[262, 196, 56, 44]],
        t: { m: ['Rode kop met een bruine kruin', 'Met fijne streepjes.'], w: ['Lichtgrijze kop', 'Met een witte wenkbrauw.'] }
      },
      {
        n: 'borst',
        p: [270, 350],
        z: [290, 350, 2.4],
        vak: [[290, 350, 58, 86]],
        t: { m: ['Steenrode borst', 'Van zijn snavel tot zijn buik.'], w: ['Grijs gestreepte borst', 'Met fijne streepjes.'] }
      },
      {
        n: 'rug',
        p: [480, 342],
        z: [460, 340, 2.1],
        vak: [[460, 340, 120, 58]],
        t: { m: ['Zwart en roestbruin gevlekte rug', 'Met lichte randen.'], w: ['Effen grijze rug', 'Met een dun wit randje aan elke veer.'] }
      },
      {
        n: 'buik',
        p: [440, 488],
        z: [420, 480, 2.3],
        vak: [[420, 488, 130, 36]],
        t: { m: ['Lichtrode buik', 'Naar achteren steeds lichter.'], w: ['Witte buik', 'Met grijze bandjes op de flank.'] }
      },
      {
        n: 'poten',
        p: [424, 620],
        z: [440, 610, 2.3],
        vak: [[448, 606, 70, 82]],
        t: { m: ['Grijsgroene poten', 'Tamelijk kort.'], w: ['Groenige poten', 'Tamelijk kort.'] }
      }
    ],
    les: () => plaatRij('kanoet', ['tik m 2', 'kleed w', 'tik m 3', 'kop w', 'tik w 2', 'kleed m', 'kop m', 'tik w 3'])
  },
  drieteenstrandloper: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Roestbruine kop', w: 'Bijna witte kop' },
    heel: { m: ['Zomerkleed', 'Zo zie je hem even in mei.'], w: ['Winterkleed', 'De witste strandloper van het strand.'] },
    uit: [255, 240, 280],
    d: [
      {
        n: 'snavel',
        p: [160, 264],
        z: [185, 245, 2.8],
        vak: [[172, 256, 46, 28]],
        t: { m: ['Zwarte, rechte snavel', 'Hij prikt ermee in het natte zand.'], w: ['Zwarte, rechte snavel', 'Hij prikt ermee in het natte zand.'] }
      },
      {
        n: 'kop',
        p: [286, 182],
        z: [258, 205, 2.8],
        vak: [[262, 196, 56, 44]],
        t: { m: ['Roestbruine kop', 'Met donkere streepjes.'], w: ['Lichtgrijze kruin', 'Verder is zijn kop wit.'] }
      },
      {
        n: 'borst',
        p: [270, 350],
        z: [290, 350, 2.4],
        vak: [[290, 350, 58, 86]],
        t: { m: ['Roestbruine borst met streepjes', 'Met een scherpe grens naar de witte buik.'], w: ['Sneeuwwitte borst', 'Zonder één streepje.'] }
      },
      {
        n: 'schouder',
        p: [372, 376],
        z: [375, 350, 2.6],
        vak: [[366, 348, 36, 58]],
        t: {
          m: ['Schouder met donkere vlekken', 'Elke veer heeft een lichte rand.'],
          w: ['Zwarte schoudervlek', 'Die zit soms verstopt onder de veren.']
        }
      },
      {
        n: 'rug',
        p: [510, 342],
        z: [490, 340, 2.1],
        vak: [[500, 340, 94, 58]],
        t: { m: ['Bont gevlekte rug', 'Zwart, roest en wit door elkaar.'], w: ['Lichtgrijze rug', 'Bijna wit van een afstand.'] }
      },
      {
        n: 'poten',
        p: [424, 620],
        z: [440, 610, 2.3],
        vak: [[448, 606, 70, 82]],
        t: { m: ['Zwarte poten met drie tenen', 'De achterteen ontbreekt.'], w: ['Zwarte poten met drie tenen', 'De achterteen ontbreekt.'] }
      }
    ],
    les: () => plaatRij('drieteenstrandloper', ['tik w 5', 'kleed m', 'tik w 3', 'kop m', 'tik m 2', 'kleed w', 'kop w', 'tik w 4'])
  },
  zilverplevier: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwart gezicht met een witte band', w: 'Grijze kop met een zware snavel' },
    heel: { m: ['Zomerkleed', 'Zwart, wit en zilver.'], w: ['Winterkleed', 'Grijs, met een lichte buik.'] },
    uit: [235, 300, 280],
    d: [
      {
        n: 'snavel',
        p: [140, 276],
        z: [170, 265, 2.8],
        vak: [[156, 270, 44, 30]],
        t: { m: ['Zware zwarte snavel', 'Groter dan bij de goudplevier.'], w: ['Zware zwarte snavel', 'Groter dan bij de goudplevier.'] }
      },
      {
        n: 'kop',
        p: [238, 208],
        z: [220, 225, 2.8],
        vak: [[226, 226, 54, 40]],
        t: { m: ['Witte band over de kop', 'Die loopt door langs zijn hals.'], w: ['Grijs gevlekte kop', 'Met grote donkere ogen.'] }
      },
      {
        n: 'borst',
        p: [236, 380],
        z: [250, 380, 2.4],
        vak: [[250, 384, 58, 80]],
        t: {
          m: ['Pikzwarte borst', 'Het zwart loopt door tot op zijn buik.'],
          w: ['Lichte borst met grijze vlekjes', 'In de zomer wordt die zwart.']
        }
      },
      {
        n: 'rug',
        p: [440, 392],
        z: [430, 390, 2.1],
        vak: [[430, 384, 130, 58]],
        t: { m: ['Rug vol zilveren spikkels', 'Zwart en wit door elkaar.'], w: ['Rug vol grijze spikkels', 'Zonder goud.'] }
      },
      {
        n: 'flank',
        p: [430, 484],
        z: [400, 475, 2.3],
        vak: [[424, 486, 84, 36]],
        t: { m: ['Witte flank', 'In de vlucht zie je een zwarte oksel.'], w: ['Lichte flank', 'In de vlucht zie je een zwarte oksel.'] }
      },
      {
        n: 'poten',
        p: [390, 628],
        z: [400, 620, 2.4],
        vak: [[396, 620, 84, 70]],
        t: { m: ['Donkergrijze poten', 'Hij rent, stopt en pikt.'], w: ['Donkergrijze poten', 'Hij rent, stopt en pikt.'] }
      }
    ],
    les: () => plaatRij('zilverplevier', ['tik m 3', 'kleed w', 'tik m 2', 'kop w', 'tik m 1', 'kleed m', 'kop m', 'tik w 2'])
  },
  goudplevier: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwart gezicht met een witte band', w: 'Geelbruine kop' },
    heel: { m: ['Zomerkleed', 'Zwart, wit en goud.'], w: ['Winterkleed', 'Geelbruin, met een witte buik.'] },
    uit: [235, 300, 280],
    d: [
      {
        n: 'snavel',
        p: [146, 276],
        z: [175, 265, 2.8],
        vak: [[162, 270, 40, 28]],
        t: { m: ['Kleine zwarte snavel', 'Kleiner dan bij de zilverplevier.'], w: ['Kleine zwarte snavel', 'Kleiner dan bij de zilverplevier.'] }
      },
      {
        n: 'kop',
        p: [238, 208],
        z: [220, 225, 2.8],
        vak: [[226, 226, 54, 40]],
        t: { m: ['Witte band over de kop', 'Met gouden spikkels op de kruin.'], w: ['Geelbruine kop', 'Met een lichte wenkbrauw.'] }
      },
      {
        n: 'borst',
        p: [236, 380],
        z: [250, 380, 2.4],
        vak: [[250, 384, 58, 80]],
        t: { m: ['Zwarte borst', 'Het zwart loopt door tot op zijn buik.'], w: ['Geelbruin gestreepte borst', 'In de zomer wordt die zwart.'] }
      },
      {
        n: 'rug',
        p: [440, 392],
        z: [430, 390, 2.1],
        vak: [[430, 384, 130, 58]],
        t: { m: ['Rug vol gouden spikkels', 'Alsof er goud op gestrooid is.'], w: ['Rug vol gouden spikkels', 'Ook in de winter.'] }
      },
      {
        n: 'flank',
        p: [430, 484],
        z: [400, 475, 2.3],
        vak: [[424, 486, 84, 36]],
        t: { m: ['Witte flank', 'Tussen het zwart en het goud.'], w: ['Witte flank', 'Ook zijn oksel is wit.'] }
      },
      {
        n: 'poten',
        p: [390, 628],
        z: [400, 620, 2.4],
        vak: [[396, 620, 84, 70]],
        t: { m: ['Grijze poten', 'Hij rent, stopt en pikt.'], w: ['Grijze poten', 'Hij rent, stopt en pikt.'] }
      }
    ],
    les: () => plaatRij('goudplevier', ['tik m 3', 'kleed w', 'tik m 2', 'kop w', 'tik w 2', 'kleed m', 'kop m', 'tik m 1'])
  },
  raaf: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Enorme snavel en een baard', j: 'Dofzwarte kop met een grijsblauw oog' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Doffer en bruiner.'] },
    uit: [190, 175, 310],
    d: [
      {
        n: 'snavel',
        p: [92, 146],
        z: [120, 145, 2.5],
        vak: [[108, 146, 58, 40]],
        t: { m: ['Enorme snavel', 'Een van de grootste van alle zangvogels.'], j: ['Enorme snavel', 'In de mondhoek zit nog wat roze.'] }
      },
      {
        n: 'kop',
        p: [250, 92],
        z: [225, 110, 2.7],
        vak: [[226, 106, 60, 46]],
        t: { m: ['Zwarte kop', 'Met een slim, donker oog.'], j: ['Dofzwarte kop', 'Zijn oog wordt later donkerbruin.'] }
      },
      {
        n: 'baard',
        p: [164, 250],
        z: [175, 240, 2.5],
        vak: [[172, 238, 46, 64]],
        t: { m: ['Baard van lange keelveren', 'Hij zet hem op als hij roept.'], j: ['Kleine baard', 'De keelveren groeien nog.'] }
      },
      {
        n: 'vleugel',
        p: [380, 350],
        z: [390, 350, 2.1],
        vak: [[384, 344, 86, 112]],
        t: { m: ['Glanzende vleugel', 'Blauw en paars in de zon.'], j: ['Doffe vleugel', 'Met nog weinig glans.'] }
      },
      {
        n: 'staart',
        p: [640, 620],
        z: [620, 600, 2.2],
        vak: [[624, 600, 92, 96]],
        t: { m: ['Staart als een wig', 'In de vlucht zie je een punt.'], j: ['Staart als een wig', 'In de vlucht zie je een punt.'] }
      },
      {
        n: 'poten',
        p: [290, 560],
        z: [285, 570, 2.5],
        vak: [[286, 560, 58, 58]],
        t: {
          m: ['Zwarte poten met een broek', 'Met lange, losse veren erboven.'],
          j: ['Zwarte poten met een broek', 'Met lange, losse veren erboven.']
        },
        q: { m: 'de zwarte poten', j: 'de zwarte poten' }
      }
    ],
    les: () => plaatRij('raaf', ['tik m 2', 'kleed j', 'tik m 0', 'kop j', 'tik m 4', 'kleed m', 'kop m', 'tik j 3'])
  },
  houtsnip: {
    kl: { m: 'Volwassen', j: 'Kuiken' },
    kop: { m: 'Dwarse zwarte banden op de kruin', j: 'Donzig, met een kort snaveltje' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Kuiken', 'Het kan bijna meteen lopen.'] },
    uit: [215, 265, 320],
    uitk: { j: [285, 325, 280] },
    d: [
      {
        n: 'snavel',
        p: [110, 338],
        z: [150, 300, 2.2],
        vak: [[132, 306, 56, 64]],
        t: { m: ['Lange, rechte snavel', 'Een voelspriet voor in de grond.'], j: ['Kort snaveltje', 'Dat groeit nog flink.'] },
        q: { j: 'het korte snaveltje' },
        bij: { j: { p: [196, 358], z: [215, 345, 3], vak: [[212, 344, 42, 38]] } }
      },
      {
        n: 'kruin',
        p: [226, 166],
        z: [262, 185, 2.8],
        vak: [[266, 170, 54, 28]],
        t: { m: ['Dwarse banden op de kruin', 'Bij de watersnip lopen de strepen in de lengte.'], j: ['Roestbruin petje', 'Van zacht dons.'] },
        q: { j: 'het roestbruine petje' },
        bij: { j: { p: [318, 250], z: [305, 275, 3], vak: [[310, 258, 50, 24]] } }
      },
      {
        n: 'oog',
        p: [310, 214],
        z: [284, 212, 3.2],
        vak: [[284, 214, 34, 24]],
        t: { m: ['Groot, zwart oog', 'Zo ver naar achteren dat hij alles ziet.'], j: ['Groot, zwart oog', 'Al meteen wijd open.'] },
        q: { m: 'het grote, zwarte oog', j: 'het grote, zwarte oog' },
        bij: { j: { p: [286, 342], z: [296, 310, 3], vak: [[294, 302, 34, 26]] } }
      },
      {
        n: 'borst',
        p: [270, 360],
        z: [290, 370, 2.3],
        vak: [[290, 370, 60, 92]],
        t: { m: ['Borst met fijne golfjes', 'Donkerbruin op zandkleur.'], j: ['Zandkleurige borst', 'Van zacht dons.'] },
        bij: { j: { p: [336, 470], z: [345, 460, 2.5], vak: [[350, 480, 56, 60]] } }
      },
      {
        n: 'rug',
        p: [480, 322],
        z: [470, 335, 2],
        vak: [[484, 336, 130, 66]],
        t: {
          m: ['Rug als dood blad', 'Roest, zwart en zilvergrijs.'],
          j: ['Roestbruine banen op de rug', 'Daarmee valt hij weg tussen de bladeren.']
        },
        bij: { j: { p: [478, 372], z: [465, 385, 2.4], vak: [[476, 380, 92, 56]] } }
      },
      {
        n: 'staart',
        p: [712, 474],
        z: [690, 460, 2.7],
        vak: [[706, 470, 40, 36]],
        t: { m: ['Kort staartje met witte puntjes', 'Bij gevaar laat hij die zien.'], j: ['Nog geen staart', 'De staartveren groeien later.'] },
        q: { m: 'het korte staartje' },
        bij: { j: { p: [568, 460], z: [550, 455, 2.7], vak: [[556, 470, 34, 46]] } }
      }
    ],
    les: () => plaatRij('houtsnip', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 4'])
  },
  fluiter: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Citroengele keel en wenkbrauw', j: 'Lichtgele keel en een groen petje' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Valer van kleur.'] },
    uit: [205, 175, 280],
    d: [
      {
        n: 'snavel',
        p: [112, 162],
        z: [150, 160, 2.8],
        vak: [[130, 168, 34, 26]],
        t: { m: ['Fijne snavel', 'Voor rupsen en kleine insecten.'], j: ['Fijne snavel', 'Voor rupsen en kleine insecten.'] }
      },
      {
        n: 'wenkbrauw',
        p: [258, 142],
        z: [225, 145, 3],
        vak: [[214, 142, 52, 18]],
        t: { m: ['Citroengele wenkbrauw', 'Met een donkere streep eronder.'], j: ['Lichtgele wenkbrauw', 'Met een donkere streep eronder.'] }
      },
      {
        n: 'keel',
        p: [176, 232],
        z: [185, 215, 2.8],
        vak: [[190, 216, 54, 40]],
        t: { m: ['Citroengele keel', 'Fel als een citroen.'], j: ['Lichtgele keel', 'Die wordt later feller.'] }
      },
      {
        n: 'vleugel',
        p: [380, 360],
        z: [375, 365, 2.1],
        vak: [[380, 350, 96, 110]],
        t: {
          m: ['Mosgroene vleugel met gele randen', 'Langer dan bij een fitis.'],
          j: ['Groene vleugel met gele randen', 'Langer dan bij een fitis.']
        }
      },
      {
        n: 'buik',
        p: [280, 440],
        z: [285, 430, 2.3],
        vak: [[290, 432, 76, 58]],
        t: { m: ['Sneeuwwitte buik', 'Met een duidelijke grens naar het geel.'], j: ['Witte buik', 'Zonder strepen.'] }
      },
      {
        n: 'staart',
        p: [610, 620],
        z: [590, 600, 2.4],
        vak: [[598, 606, 56, 72]],
        t: { m: ['Korte, brede staart', 'Olijfgroen met gele randjes.'], j: ['Korte, brede staart', 'Olijfgroen met gele randjes.'] }
      }
    ],
    les: () => plaatRij('fluiter', ['tik m 2', 'kleed j', 'tik m 4', 'kop j', 'tik m 1', 'kleed m', 'kop m', 'tik m 3'])
  },
  kleinebontespecht: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Rode kruin met een zwarte rand', v: 'Witte voorkop en een zwarte kruin' },
    heel: { m: ['Man', 'Zo groot als een mus.'], v: ['Vrouw', 'Zonder rood.'] },
    uit: [420, 160, 280],
    d: [
      {
        n: 'snavel',
        p: [312, 164],
        z: [340, 155, 2.8],
        vak: [[326, 164, 34, 26]],
        t: { m: ['Kort, spits snaveltje', 'Goed voor dunne takken.'], v: ['Kort, spits snaveltje', 'Goed voor dunne takken.'] },
        q: { m: 'het korte, spitse snaveltje', v: 'het korte, spitse snaveltje' }
      },
      {
        n: 'kruin',
        p: [436, 84],
        z: [425, 110, 2.8],
        vak: [[424, 86, 60, 28]],
        t: { m: ['Rode kruin', 'Met een zwarte rand.'], v: ['Zwarte kruin', 'Met een witte voorkop.'] }
      },
      {
        n: 'wang',
        p: [446, 174],
        z: [430, 160, 2.8],
        vak: [[430, 162, 54, 40]],
        t: { m: ['Witte wang', 'Met een zwarte streep eronder.'], v: ['Witte wang', 'Met een zwarte streep eronder.'] }
      },
      {
        n: 'borst',
        p: [380, 330],
        z: [385, 340, 2.3],
        vak: [[384, 360, 42, 110]],
        t: {
          m: ['Roomwitte borst met fijne streepjes', 'Zonder rood onder de staart.'],
          v: ['Roomwitte borst met fijne streepjes', 'Zonder rood onder de staart.']
        },
        q: { m: 'de roomwitte borst', v: 'de roomwitte borst' }
      },
      {
        n: 'rug',
        p: [500, 330],
        z: [490, 330, 2.3],
        vak: [[494, 330, 60, 120]],
        t: {
          m: ['Zwart-witte ladder op de rug', 'Een grote bonte specht heeft hier een witte vlek.'],
          v: ['Zwart-witte ladder op de rug', 'Een grote bonte specht heeft hier een witte vlek.']
        }
      },
      {
        n: 'staart',
        p: [370, 692],
        z: [385, 660, 2.3],
        vak: [[394, 652, 60, 82]],
        t: { m: ['Stevige staart', 'Daar leunt hij op, net als op een krukje.'], v: ['Stevige staart', 'Daar leunt zij op, net als op een krukje.'] }
      }
    ],
    les: () => plaatRij('kleinebontespecht', ['tik m 4', 'kleed v', 'tik m 1', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik v 4'])
  },
  middelstebontespecht: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Helemaal rode kruin en een wit gezicht', j: 'Valer rode kruin' },
    heel: { m: ['Volwassen', 'Man en vrouw lijken heel sterk op elkaar.'], j: ['Jonge vogel', 'Doffer van kleur.'] },
    uit: [410, 165, 290],
    d: [
      {
        n: 'snavel',
        p: [296, 162],
        z: [325, 155, 2.8],
        vak: [[316, 162, 42, 28]],
        t: {
          m: ['Vrij korte snavel', 'Hij peutert er vooral mee in de schors.'],
          j: ['Vrij korte snavel', 'Hij peutert er vooral mee in de schors.']
        }
      },
      {
        n: 'kruin',
        p: [440, 82],
        z: [425, 110, 2.8],
        vak: [[430, 92, 62, 32]],
        t: { m: ['Helemaal rode kruin', 'Zonder zwarte rand.'], j: ['Valer rode kruin', 'Zonder zwarte rand.'] }
      },
      {
        n: 'wang',
        p: [446, 176],
        z: [430, 160, 2.8],
        vak: [[430, 164, 56, 40]],
        t: { m: ['Witte wang', 'De zwarte streep raakt de snavel niet.'], j: ['Witte wang', 'De zwarte streep raakt de snavel niet.'] }
      },
      {
        n: 'schouder',
        p: [482, 320],
        z: [475, 325, 2.4],
        vak: [[476, 340, 40, 90]],
        t: {
          m: ['Grote witte schoudervlek', 'Net als bij de grote bonte specht.'],
          j: ['Grote witte schoudervlek', 'Net als bij de grote bonte specht.']
        }
      },
      {
        n: 'buik',
        p: [406, 500],
        z: [400, 490, 2.4],
        vak: [[412, 500, 46, 70]],
        t: { m: ['Roze onderbuik', 'Het roze loopt langzaam over in geel.'], j: ['Lichtroze onderbuik', 'Later wordt die feller.'] }
      },
      {
        n: 'staart',
        p: [370, 692],
        z: [385, 660, 2.3],
        vak: [[394, 652, 60, 82]],
        t: { m: ['Stevige staart', 'Daar steunt hij op tegen de stam.'], j: ['Stevige staart', 'Daar steunt hij op tegen de stam.'] }
      }
    ],
    les: () => plaatRij('middelstebontespecht', ['tik m 1', 'kleed j', 'tik m 4', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik m 3'])
  },
  bijeneter: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Gele keel en een zwart masker', j: 'Valer, met een lichtgele keel' },
    heel: { m: ['Volwassen', 'Man en vrouw lijken sterk op elkaar.'], j: ['Jonge vogel', 'Groener en valer.'] },
    uit: [195, 175, 300],
    d: [
      {
        n: 'snavel',
        p: [100, 214],
        z: [140, 190, 2.4],
        vak: [[128, 186, 72, 48]],
        t: { m: ['Lange, kromme snavel', 'Zo blijft de bij ver van zijn gezicht.'], j: ['Lange, kromme snavel', 'Die groeit nog een beetje.'] }
      },
      {
        n: 'kruin',
        p: [272, 106],
        z: [250, 130, 2.8],
        vak: [[262, 108, 62, 30]],
        t: { m: ['Kastanjebruine kruin', 'Met een lichtblauwe wenkbrauw.'], j: ['Lichtbruine kruin', 'Later wordt die kastanjebruin.'] }
      },
      {
        n: 'keel',
        p: [222, 206],
        z: [230, 200, 2.8],
        vak: [[222, 204, 50, 28]],
        t: { m: ['Felgele keel', 'Met een smalle zwarte band eronder.'], j: ['Lichtgele keel', 'Met een dun bandje eronder.'] }
      },
      {
        n: 'borst',
        p: [232, 344],
        z: [250, 340, 2.3],
        vak: [[240, 340, 58, 90]],
        t: {
          m: ['Turquoise borst en buik', 'Die kleur heeft hier bijna geen andere vogel.'],
          j: ['Bleek blauwgroene borst', 'Later wordt die feller.']
        },
        q: { m: 'de turquoise borst' }
      },
      {
        n: 'vleugel',
        p: [440, 420],
        z: [420, 390, 2.1],
        vak: [[410, 390, 90, 110]],
        t: { m: ['Bruine en groene vleugel', 'Met een gouden schouder.'], j: ['Groene vleugel', 'Met een groene schouder.'] }
      },
      {
        n: 'staart',
        p: [676, 660],
        z: [650, 630, 2.4],
        vak: [[650, 630, 64, 72]],
        t: { m: ['Twee lange punten aan de staart', 'De middelste veren steken uit.'], j: ['Staart zonder punten', 'Die krijgt hij later.'] },
        q: { m: 'de staart met twee lange punten' }
      }
    ],
    les: () => plaatRij('bijeneter', ['tik m 2', 'kleed j', 'tik m 5', 'kop j', 'tik j 5', 'kleed m', 'kop m', 'tik m 3'])
  },
  hop: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Een grote waaier met zwarte punten', j: 'Kleinere kuif en valer van kleur' },
    heel: { m: ['Volwassen', 'Man en vrouw lijken sterk op elkaar.'], j: ['Jonge vogel', 'Net uit het nest.'] },
    uit: [200, 175, 350],
    d: [
      {
        n: 'snavel',
        p: [92, 228],
        z: [140, 200, 2.4],
        vak: [[118, 214, 78, 50]],
        t: { m: ['Lange, kromme snavel', 'Hij prikt ermee insecten uit de grond.'], j: ['Lange, kromme snavel', 'Die groeit nog een beetje.'] }
      },
      {
        n: 'kuif',
        p: [228, 78],
        z: [235, 95, 2.3],
        vak: [[232, 88, 116, 60]],
        t: { m: ['Kuif als een waaier', 'Bij het landen klapt hij hem even open.'], j: ['Kleine kuif', 'Die groeit nog.'] }
      },
      {
        n: 'hals',
        p: [262, 226],
        z: [260, 235, 2.6],
        vak: [[256, 234, 72, 56]],
        t: { m: ['Zachtoranje hals', 'De kleur van een abrikoos.'], j: ['Beigebruine hals', 'Later wordt die oranjer.'] }
      },
      {
        n: 'vleugel',
        p: [420, 370],
        z: [415, 370, 2.1],
        vak: [[412, 370, 88, 110]],
        t: {
          m: ['Zwart-witte banden op de vleugel', 'In de vlucht lijkt hij op een grote vlinder.'],
          j: ['Zwart-witte banden op de vleugel', 'In de vlucht lijkt hij op een grote vlinder.']
        }
      },
      {
        n: 'buik',
        p: [330, 490],
        z: [335, 480, 2.4],
        vak: [[330, 488, 70, 40]],
        t: { m: ['Lichte buik', 'Met een paar donkere streepjes.'], j: ['Lichte buik', 'Met een paar donkere streepjes.'] }
      },
      {
        n: 'staart',
        p: [634, 646],
        z: [610, 610, 2.4],
        vak: [[610, 616, 72, 82]],
        t: {
          m: ['Zwarte staart met een witte band', 'Die zie je goed als hij wegvliegt.'],
          j: ['Zwarte staart met een witte band', 'Die zie je goed als hij wegvliegt.']
        }
      }
    ],
    les: () => plaatRij('hop', ['tik m 1', 'kleed j', 'tik m 0', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik m 5'])
  },
  draaihals: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijze kop met een bruine oogstreep', j: 'Doffe kop met een vagere oogstreep' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Doffer van kleur.'] },
    uit: [220, 190, 280],
    d: [
      {
        n: 'snavel',
        p: [118, 176],
        z: [150, 170, 2.8],
        vak: [[128, 172, 38, 26]],
        t: { m: ['Kort, spits snaveltje', 'Te zwak om een hol te hakken.'], j: ['Kort, spits snaveltje', 'Te zwak om een hol te hakken.'] },
        q: { m: 'het korte, spitse snaveltje', j: 'het korte, spitse snaveltje' }
      },
      {
        n: 'oogstreep',
        p: [272, 196],
        z: [235, 170, 2.8],
        vak: [[236, 168, 58, 36]],
        t: { m: ['Bruine oogstreep', 'Van zijn snavel tot in zijn hals.'], j: ['Bruine oogstreep', 'Van zijn snavel tot in zijn hals.'] }
      },
      {
        n: 'borst',
        p: [204, 300],
        z: [220, 300, 2.4],
        vak: [[210, 300, 56, 96]],
        t: {
          m: ['Geelbruine borst met fijne bandjes', 'Als de schors van een boom.'],
          j: ['Lichte borst met fijne bandjes', 'Vager dan bij een volwassen vogel.']
        }
      },
      {
        n: 'rug',
        p: [366, 236],
        z: [340, 220, 2.5],
        vak: [[352, 220, 58, 74]],
        t: { m: ['Donkere streep over de rug', 'Die begint al op zijn kruin.'], j: ['Donkere streep over de rug', 'Die begint al op zijn kruin.'] }
      },
      {
        n: 'vleugel',
        p: [424, 420],
        z: [410, 390, 2.2],
        vak: [[412, 400, 76, 96]],
        t: {
          m: ['Bruine vleugel met zwarte pijltjes', 'Hij valt bijna weg tegen een stam.'],
          j: ['Bruine vleugel met zwarte pijltjes', 'Hij valt bijna weg tegen een stam.']
        }
      },
      {
        n: 'staart',
        p: [646, 660],
        z: [620, 625, 2.3],
        vak: [[620, 626, 76, 86]],
        t: {
          m: ['Lange, grijze staart met banden', 'Hij leunt er niet op, zoals andere spechten.'],
          j: ['Lange, grijze staart met banden', 'Hij leunt er niet op, zoals andere spechten.']
        }
      }
    ],
    les: () => plaatRij('draaihals', ['tik m 3', 'kleed j', 'tik m 5', 'kop j', 'tik m 1', 'kleed m', 'kop m', 'tik m 2'])
  },
  zomertortel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Blauwgrijze kop en een oranje oog', j: 'Bruingrijze kop en een donker oog' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Bruiner, zonder halsvlekje.'] },
    uit: [200, 170, 260],
    d: [
      {
        n: 'snavel',
        p: [104, 134],
        z: [130, 125, 3],
        vak: [[112, 128, 34, 22]],
        t: { m: ['Klein, donker snaveltje', 'Voor zaadjes van wilde planten.'], j: ['Klein, donker snaveltje', 'Voor zaadjes van wilde planten.'] },
        q: { m: 'het kleine, donkere snaveltje', j: 'het kleine, donkere snaveltje' }
      },
      {
        n: 'kop',
        p: [186, 74],
        z: [180, 100, 3],
        vak: [[180, 92, 52, 38]],
        t: { m: ['Blauwgrijze kop', 'Met een rood randje om het oog.'], j: ['Bruingrijze kop', 'Later wordt die blauwgrijs.'] }
      },
      {
        n: 'hals',
        p: [250, 188],
        z: [240, 190, 3],
        vak: [[242, 188, 36, 28]],
        t: { m: ['Zwart-wit gestreept vlekje', 'Net een klein zebrapad.'], j: ['Nog geen vlekje op de hals', 'Dat komt later.'] },
        q: { m: 'het zwart-wit gestreepte vlekje' }
      },
      {
        n: 'borst',
        p: [164, 310],
        z: [185, 310, 2.3],
        vak: [[176, 312, 58, 84]],
        t: { m: ['Zachtroze borst', 'Naar de buik toe wordt die wit.'], j: ['Beigeroze borst', 'Later wordt die rozer.'] }
      },
      {
        n: 'vleugel',
        p: [316, 300],
        z: [320, 310, 2.2],
        vak: [[326, 308, 84, 84]],
        t: {
          m: ['Roestbruine vleugel met zwarte vlekken', 'Net de schubben van een vis.'],
          j: ['Bruine vleugel met lichte randen', 'Minder fel dan bij een volwassen vogel.']
        }
      },
      {
        n: 'staart',
        p: [672, 686],
        z: [640, 650, 2.4],
        vak: [[640, 652, 70, 74]],
        t: {
          m: ['Donkere staart met een witte rand', 'Die zie je goed als hij landt.'],
          j: ['Donkere staart met een witte rand', 'Die zie je goed als hij landt.']
        }
      }
    ],
    les: () => plaatRij('zomertortel', ['tik m 4', 'kleed j', 'tik m 2', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik j 4'])
  },
  grauweklauwier: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Grijze kop met een zwart masker', v: 'Bruine kop met een bruin masker' },
    heel: { m: ['Man', 'Een klein rovertje met een masker.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [225, 190, 270],
    d: [
      {
        n: 'snavel',
        p: [126, 174],
        z: [150, 165, 3],
        vak: [[132, 170, 38, 28]],
        t: { m: ['Kleine haaksnavel', 'Net als bij een roofvogel.'], v: ['Kleine haaksnavel', 'Net als bij een roofvogel.'] }
      },
      {
        n: 'masker',
        p: [236, 146],
        z: [220, 150, 3],
        vak: [[216, 152, 56, 26]],
        t: { m: ['Zwart masker', 'Als een boef in een stripverhaal.'], v: ['Bruin masker', 'Vager dan bij de man.'] },
        q: { m: 'het zwarte masker', v: 'het bruine masker' }
      },
      {
        n: 'borst',
        p: [196, 324],
        z: [215, 320, 2.4],
        vak: [[210, 316, 56, 94]],
        t: { m: ['Zachtroze borst', 'Met een witte keel.'], v: ['Lichte borst met fijne golfjes', 'Zoals schubjes.'] }
      },
      {
        n: 'rug',
        p: [366, 250],
        z: [350, 240, 2.5],
        vak: [[356, 240, 60, 64]],
        t: { m: ['Roodbruine rug', 'Zijn Engelse naam betekent roodrug.'], v: ['Bruine rug', 'Minder rood dan bij de man.'] }
      },
      {
        n: 'vleugel',
        p: [410, 394],
        z: [400, 385, 2.2],
        vak: [[400, 390, 78, 92]],
        t: {
          m: ['Bruine vleugel met lichte randen', 'Hij jaagt vanaf een hoge tak.'],
          v: ['Bruine vleugel met lichte randen', 'Zij jaagt vanaf een hoge tak.']
        }
      },
      {
        n: 'staart',
        p: [652, 660],
        z: [620, 630, 2.4],
        vak: [[630, 636, 70, 74]],
        t: { m: ['Zwarte staart met witte zijkanten', 'Hij zwaait ermee als hij uitkijkt.'], v: ['Roodbruine staart', 'Met een lichte zijkant.'] }
      }
    ],
    les: () => plaatRij('grauweklauwier', ['tik m 1', 'kleed v', 'tik m 3', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 2'])
  },
  eider: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Zwarte kap en een lichtgroene nek', v: 'Bruine kop met fijne streepjes' },
    heel: { m: ['Man', 'Wit van boven, zwart van onderen.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [200, 245, 310],
    d: [
      {
        n: 'snavel',
        p: [108, 292],
        z: [150, 270, 2.3],
        vak: [[128, 264, 76, 54]],
        t: {
          m: ['Lange, schuine snavel', 'Hij loopt recht door in het voorhoofd.'],
          v: ['Lange, schuine snavel', 'Hij loopt recht door in het voorhoofd.']
        }
      },
      {
        n: 'kop',
        p: [252, 184],
        z: [245, 200, 2.7],
        vak: [[252, 186, 66, 34]],
        t: { m: ['Zwarte kap', 'Met een wit streepje achterop.'], v: ['Bruine kop met fijne streepjes', 'Zo valt ze op het nest niet op.'] },
        q: { m: 'de zwarte kap', v: 'de bruine kop met fijne streepjes' }
      },
      {
        n: 'nek',
        p: [296, 282],
        z: [275, 270, 2.6],
        vak: [[290, 272, 38, 56]],
        t: { m: ['Lichtgroene vlek in de nek', 'Zachtgroen als mos.'], v: ['Effen bruine nek', 'Zonder groen.'] },
        q: { m: 'de lichtgroene vlek in de nek' }
      },
      {
        n: 'borst',
        p: [188, 420],
        z: [210, 420, 2.3],
        vak: [[198, 430, 54, 90]],
        t: { m: ['Zachtroze borst', 'Vooral in het voorjaar.'], v: ['Bruine borst met zwarte bandjes', 'Fijn als penseelstreepjes.'] }
      },
      {
        n: 'vleugel',
        p: [400, 414],
        z: [430, 420, 2.1],
        vak: [[430, 424, 140, 56]],
        t: {
          m: ['Witte vleugel met zwart', 'Witte rug en zwarte buik? Dat is een eider.'],
          v: ['Donkerbruine vleugel', 'Met lichte randen aan de veren.']
        }
      },
      {
        n: 'flank',
        p: [400, 526],
        z: [420, 510, 2.1],
        vak: [[420, 518, 180, 60]],
        t: {
          m: ['Zwarte flank en buik', 'Bij de meeste eenden is dat juist licht.'],
          v: ['Flank met zwarte golfjes', 'Ze valt weg tussen het gras en het wier.']
        },
        q: { m: 'de zwarte flank', v: 'de flank met zwarte golfjes' }
      }
    ],
    les: () => plaatRij('eider', ['tik m 2', 'kleed v', 'tik m 0', 'kop v', 'tik v 5', 'kleed m', 'kop m', 'tik m 1'])
  },
  janvangent: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Gele kop en een lichtblauw oog', j: 'Donkerbruine kop met witte spikkels' },
    heel: { m: ['Volwassen', 'De grootste zeevogel van de Noordzee.'], j: ['Jonge vogel', 'Pas na een paar jaar is hij wit.'] },
    uit: [208, 245, 300],
    d: [
      {
        n: 'snavel',
        p: [126, 260],
        z: [160, 250, 2.5],
        vak: [[142, 254, 78, 30]],
        t: { m: ['Lichtblauwe dolksnavel', 'Hier pakt hij onder water vissen mee.'], j: ['Grijze dolksnavel', 'Later wordt die lichtblauw.'] }
      },
      {
        n: 'kop',
        p: [262, 206],
        z: [250, 220, 2.8],
        vak: [[250, 212, 54, 40]],
        t: { m: ['Gele kop', 'Met een blauw randje om het oog.'], j: ['Donkere kop met witte spikkels', 'Net een sterrenhemel.'] }
      },
      {
        n: 'borst',
        p: [264, 372],
        z: [280, 370, 2.3],
        vak: [[266, 380, 58, 84]],
        t: { m: ['Spierwitte borst', 'Onder zijn huid zitten luchtzakken.'], j: ['Bruine borst met witte spikkels', 'Elk jaar wordt die witter.'] }
      },
      {
        n: 'vleugel',
        p: [490, 412],
        z: [480, 400, 2],
        vak: [[490, 410, 140, 78]],
        t: { m: ['Witte vleugel', 'Tot 180 centimeter met open vleugels.'], j: ['Donkere vleugel met lichte randjes', 'Net schubben.'] }
      },
      {
        n: 'punt',
        p: [704, 522],
        z: [670, 510, 2.4],
        vak: [[680, 516, 96, 36]],
        t: { m: ['Zwarte vleugelpunten', 'Die zie je van heel ver.'], j: ['Zwartbruine vleugelpunten', 'Net zo donker als de rest.'] }
      },
      {
        n: 'poten',
        p: [416, 580],
        z: [430, 590, 2.3],
        vak: [[430, 584, 70, 76]],
        t: { m: ['Donkere poten met zwemvliezen', 'Tussen al zijn vier tenen.'], j: ['Donkere poten met zwemvliezen', 'Tussen al zijn vier tenen.'] }
      }
    ],
    les: () => plaatRij('janvangent', ['tik m 1', 'kleed j', 'tik m 4', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 0'])
  },
  zeekoet: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Chocoladebruine kop', w: 'Witte wang met een donker streepje' },
    heel: { m: ['Zomerkleed', 'Zo ziet hij er op de klif uit.'], w: ['Winterkleed', 'Zo zie je hem bij ons het vaakst.'] },
    uit: [190, 250, 300],
    d: [
      {
        n: 'snavel',
        p: [108, 284],
        z: [150, 270, 2.5],
        vak: [[118, 276, 68, 32]],
        t: { m: ['Dunne, spitse snavel', 'Net een dolk.'], w: ['Dunne, spitse snavel', 'Net een dolk.'] }
      },
      {
        n: 'kop',
        p: [258, 192],
        z: [240, 215, 2.7],
        vak: [[244, 196, 62, 36]],
        t: { m: ['Chocoladebruine kop', 'Sommige hebben een wit brilletje.'], w: ['Bruine kruin', 'De rest van de kop is wit.'] }
      },
      {
        n: 'keel',
        p: [256, 300],
        z: [250, 290, 2.6],
        vak: [[246, 298, 52, 50]],
        t: { m: ['Bruine keel', 'De rand met het wit is heel scherp.'], w: ['Witte keel', 'Achter het oog loopt een donker streepje.'] },
        q: { m: 'de bruine keel', w: 'de witte keel' }
      },
      {
        n: 'rug',
        p: [430, 420],
        z: [440, 420, 2.2],
        vak: [[430, 424, 110, 48]],
        t: { m: ['Donkerbruine rug', 'Bruiner dan de rug van een alk.'], w: ['Donkerbruine rug', 'Bruiner dan de rug van een alk.'] }
      },
      {
        n: 'flank',
        p: [360, 520],
        z: [380, 510, 2.2],
        vak: [[370, 516, 150, 54]],
        t: {
          m: ['Witte flank met grijze streepjes', 'Bij een alk is die helemaal wit.'],
          w: ['Witte flank met grijze streepjes', 'Bij een alk is die helemaal wit.']
        },
        q: { m: 'de witte flank met grijze streepjes', w: 'de witte flank met grijze streepjes' }
      },
      {
        n: 'staart',
        p: [716, 468],
        z: [690, 470, 2.6],
        vak: [[704, 470, 60, 36]],
        t: {
          m: ['Kort, recht staartje', 'Een alk houdt zijn staart vaak omhoog.'],
          w: ['Kort, recht staartje', 'Een alk houdt zijn staart vaak omhoog.']
        },
        q: { m: 'het korte, rechte staartje', w: 'het korte, rechte staartje' }
      }
    ],
    les: () => plaatRij('zeekoet', ['tik m 0', 'kleed w', 'tik m 4', 'kop w', 'tik w 2', 'kleed m', 'kop m', 'tik m 3'])
  },
  alk: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte kop met een wit lijntje', w: 'Zwarte pet en een witte keel' },
    heel: { m: ['Zomerkleed', 'Zwart van boven, wit van onderen.'], w: ['Winterkleed', 'Nu is ook zijn keel wit.'] },
    uit: [205, 250, 310],
    d: [
      {
        n: 'snavel',
        p: [104, 290],
        z: [140, 270, 2.5],
        vak: [[128, 274, 60, 48]],
        t: { m: ['Hoge, stompe snavel', 'Met een wit streepje dwars erover.'], w: ['Hoge, stompe snavel', 'Met een wit streepje dwars erover.'] }
      },
      {
        n: 'lijntje',
        p: [196, 216],
        z: [210, 225, 2.8],
        vak: [[190, 222, 42, 24]],
        t: { m: ['Wit lijntje', 'Van zijn snavel naar zijn oog.'], w: ['Geen wit lijntje', 'Dat komt terug in de lente.'] },
        q: { m: 'het witte lijntje' }
      },
      {
        n: 'keel',
        p: [272, 306],
        z: [250, 295, 2.6],
        vak: [[256, 300, 52, 50]],
        t: { m: ['Zwarte keel', 'In de winter wordt die wit.'], w: ['Witte keel', 'In de zomer wordt die zwart.'] }
      },
      {
        n: 'rug',
        p: [430, 420],
        z: [440, 420, 2.2],
        vak: [[430, 424, 110, 48]],
        t: { m: ['Pikzwarte rug', 'Een zeekoet is bruiner.'], w: ['Zwarte rug', 'Een zeekoet is bruiner.'] }
      },
      {
        n: 'flank',
        p: [360, 520],
        z: [380, 510, 2.2],
        vak: [[370, 516, 150, 54]],
        t: { m: ['Schone, witte flank', 'Zonder streepjes.'], w: ['Schone, witte flank', 'Zonder streepjes.'] }
      },
      {
        n: 'staart',
        p: [744, 450],
        z: [700, 460, 2.5],
        vak: [[720, 456, 70, 36]],
        t: { m: ['Spitse staart', 'Die steekt vaak omhoog als hij zwemt.'], w: ['Spitse staart', 'Die steekt vaak omhoog als hij zwemt.'] }
      }
    ],
    les: () => plaatRij('alk', ['tik m 0', 'kleed w', 'tik m 1', 'kop w', 'tik w 2', 'kleed m', 'kop m', 'tik m 5'])
  },
  drieteenmeeuw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte kop en een effen gele snavel', j: 'Zwarte snavel en een zwarte vlek achter het oog' },
    heel: { m: ['Volwassen', 'Een sierlijke meeuw van open zee.'], j: ['Jonge vogel', 'Met een zwarte W op zijn vleugels.'] },
    uit: [195, 285, 260],
    d: [
      {
        n: 'snavel',
        p: [122, 290],
        z: [150, 280, 2.8],
        vak: [[134, 286, 52, 28]],
        t: { m: ['Effen gele snavel', 'Zonder rode vlek.'], j: ['Zwarte snavel', 'Later wordt die geel.'] }
      },
      {
        n: 'kop',
        p: [230, 250],
        z: [220, 270, 2.8],
        vak: [[220, 268, 52, 42]],
        t: { m: ['Witte kop', 'Met een dun, rood randje om het oog.'], j: ['Witte kop met een zwarte vlek', 'Die zit achter zijn oog.'] }
      },
      {
        n: 'nek',
        p: [318, 346],
        z: [310, 350, 2.5],
        vak: [[318, 352, 50, 54]],
        t: { m: ['Lichtgrijze schouder', 'Net zo grijs als zijn rug.'], j: ['Zwarte band in de nek', 'Die loopt door op zijn vleugel.'] },
        q: { m: 'de lichtgrijze schouder', j: 'de zwarte band in de nek' }
      },
      {
        n: 'vleugel',
        p: [500, 414],
        z: [490, 420, 2.2],
        vak: [[500, 420, 110, 64]],
        t: { m: ['Grijze vleugel', 'Met dunne, witte randen.'], j: ['Grijze vleugel met zwart', 'In de vlucht zie je een grote W.'] }
      },
      {
        n: 'punt',
        p: [690, 494],
        z: [660, 495, 2.5],
        vak: [[664, 496, 92, 30]],
        t: { m: ['Zwarte vleugelpunten', 'Alsof hij ze in inkt heeft gedoopt.'], j: ['Zwarte vleugelpunten', 'Zonder witte vlekjes.'] }
      },
      {
        n: 'poten',
        p: [430, 560],
        z: [420, 560, 2.5],
        vak: [[420, 556, 66, 64]],
        t: { m: ['Zwarte poten', 'De meeste andere meeuwen hebben gekleurde poten.'], j: ['Donkere poten', 'Met drie grote tenen.'] }
      }
    ],
    les: () => plaatRij('drieteenmeeuw', ['tik m 5', 'kleed j', 'tik m 4', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 0'])
  },
  echtetapuit: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Zwart masker en een witte wenkbrauw', v: 'Bruin masker en een lichte wenkbrauw' },
    heel: { m: ['Man', 'Grijs, zwart en abrikoos.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [205, 178, 280],
    d: [
      {
        n: 'snavel',
        p: [116, 185],
        z: [150, 180, 2.8],
        vak: [[130, 182, 38, 24]],
        t: { m: ['Dunne, zwarte snavel', 'Voor insecten van de grond.'], v: ['Dunne, zwarte snavel', 'Voor insecten van de grond.'] }
      },
      {
        n: 'masker',
        p: [236, 190],
        z: [210, 170, 2.7],
        vak: [[222, 178, 60, 40]],
        t: { m: ['Zwart masker', 'Met een witte wenkbrauw erboven.'], v: ['Bruin masker', 'Zachter dan bij de man.'] },
        q: { m: 'het zwarte masker', v: 'het bruine masker' }
      },
      {
        n: 'borst',
        p: [176, 330],
        z: [195, 320, 2.4],
        vak: [[184, 330, 46, 90]],
        t: { m: ['Abrikooskleurige borst', 'Naar de buik toe wordt die wit.'], v: ['Zandkleurige borst', 'Naar de buik toe wordt die wit.'] }
      },
      {
        n: 'rug',
        p: [398, 276],
        z: [370, 260, 2.4],
        vak: [[374, 262, 58, 80]],
        t: { m: ['Grijze rug', 'In de herfst wordt die bruiner.'], v: ['Bruingrijze rug', 'Goed verstopt tussen zand en stenen.'] }
      },
      {
        n: 'vleugel',
        p: [380, 390],
        z: [380, 380, 2.2],
        vak: [[380, 384, 84, 100]],
        t: { m: ['Zwarte vleugel', 'Net zo zwart als zijn masker.'], v: ['Donkerbruine vleugel', 'Met lichte randen.'] }
      },
      {
        n: 'staart',
        p: [598, 592],
        z: [570, 570, 2.4],
        vak: [[570, 572, 74, 78]],
        t: {
          m: ['Witte staart met een zwarte punt', 'In de vlucht zie je een zwarte T op zijn kop.'],
          v: ['Witte staart met een zwarte punt', 'In de vlucht zie je een zwarte T op zijn kop.']
        },
        q: { m: 'de witte staart met een zwarte punt', v: 'de witte staart met een zwarte punt' }
      }
    ],
    les: () => plaatRij('echtetapuit', ['tik m 1', 'kleed v', 'tik m 5', 'kop v', 'tik m 3', 'kleed m', 'kop m', 'tik m 4'])
  },
  boomleeuwerik: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Brede, lichte wenkbrauw en een kort kuifje', j: 'Geschubde kruin, zonder kuif' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met lichte schubjes op de rug.'] },
    uit: [200, 178, 300],
    d: [
      {
        n: 'snavel',
        p: [108, 185],
        z: [145, 175, 2.8],
        vak: [[128, 180, 40, 26]],
        t: { m: ['Spitse snavel', 'Voor zaadjes en insecten.'], j: ['Spitse snavel', 'Voor zaadjes en insecten.'] }
      },
      {
        n: 'wenkbrauw',
        p: [264, 150],
        z: [235, 150, 2.7],
        vak: [[232, 144, 70, 34]],
        t: {
          m: ['Brede, lichte wenkbrauw', 'De twee strepen komen samen in zijn nek.'],
          j: ['Brede, lichte wenkbrauw', 'De twee strepen komen samen in zijn nek.']
        },
        q: { m: 'de brede, lichte wenkbrauw', j: 'de brede, lichte wenkbrauw' }
      },
      {
        n: 'borst',
        p: [160, 300],
        z: [180, 300, 2.5],
        vak: [[172, 290, 46, 80]],
        t: {
          m: ['Borst met donkere streepjes', 'Alleen bovenaan. De buik is wit.'],
          j: ['Borst met donkere streepjes', 'Alleen bovenaan. De buik is wit.']
        }
      },
      {
        n: 'vlekje',
        p: [252, 340],
        z: [260, 330, 2.9],
        vak: [[252, 342, 28, 28]],
        t: {
          m: ['Zwart-wit vlekje aan de vleugel', 'Daaraan herken je hem meteen.'],
          j: ['Zwart-wit vlekje aan de vleugel', 'Daaraan herken je hem meteen.']
        },
        q: { m: 'het zwart-witte vlekje aan de vleugel', j: 'het zwart-witte vlekje aan de vleugel' }
      },
      {
        n: 'vleugel',
        p: [402, 384],
        z: [395, 370, 2.2],
        vak: [[396, 378, 84, 100]],
        t: { m: ['Bruine vleugel met lichte randen', 'Net dor gras.'], j: ['Bruine vleugel met lichte randen', 'De randen zijn extra breed.'] }
      },
      {
        n: 'staart',
        p: [602, 606],
        z: [570, 580, 2.4],
        vak: [[572, 582, 74, 76]],
        t: { m: ['Korte staart', 'In de lucht lijkt hij net een vleermuis.'], j: ['Korte staart', 'In de lucht lijkt hij net een vleermuis.'] }
      }
    ],
    les: () => plaatRij('boomleeuwerik', ['tik m 3', 'kleed j', 'tik m 1', 'kop j', 'tik m 5', 'kleed m', 'kop m', 'tik m 2'])
  },
  nachtzwaluw: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Grote, donkere ogen en een piepklein snaveltje', v: 'Grote, donkere ogen en een piepklein snaveltje' },
    heel: { m: ['Man', 'Overdag ligt hij in de lengte op een tak.'], v: ['Vrouw', 'Zonder witte vlek in de vleugel.'] },
    uit: [235, 305, 270],
    d: [
      {
        n: 'snavel',
        p: [166, 322],
        z: [190, 310, 3],
        vak: [[172, 322, 34, 28]],
        t: {
          m: ['Piepklein snaveltje met snorharen', 'Maar zijn mond gaat heel wijd open.'],
          v: ['Piepklein snaveltje met snorharen', 'Maar haar mond gaat heel wijd open.']
        },
        q: { m: 'het piepkleine snaveltje met snorharen', v: 'het piepkleine snaveltje met snorharen' }
      },
      {
        n: 'kop',
        p: [256, 264],
        z: [235, 290, 2.8],
        vak: [[238, 280, 52, 42]],
        t: {
          m: ['Platte kop met grote, donkere ogen', 'Overdag knijpt hij ze bijna dicht.'],
          v: ['Platte kop met grote, donkere ogen', 'Overdag knijpt ze die bijna dicht.']
        },
        q: { m: 'de platte kop met grote, donkere ogen', v: 'de platte kop met grote, donkere ogen' }
      },
      {
        n: 'baard',
        p: [264, 354],
        z: [250, 340, 2.8],
        vak: [[242, 350, 50, 24]],
        t: { m: ['Lichte baardstreep', 'Langs zijn keel.'], v: ['Lichte baardstreep', 'Langs haar keel.'] }
      },
      {
        n: 'rug',
        p: [474, 370],
        z: [460, 370, 2.3],
        vak: [[460, 374, 120, 50]],
        t: { m: ['Rug als boomschors', 'Met zwarte strepen en grijze vlekjes.'], v: ['Rug als boomschors', 'Met zwarte strepen en grijze vlekjes.'] }
      },
      {
        n: 'schouder',
        p: [386, 428],
        z: [400, 430, 2.4],
        vak: [[390, 428, 92, 34]],
        t: { m: ['Rij lichte vlekken', 'Schuin over de vleugel.'], v: ['Rij lichte vlekken', 'Schuin over de vleugel.'] }
      },
      {
        n: 'punt',
        p: [690, 524],
        z: [640, 515, 2.3],
        vak: [[650, 520, 116, 34]],
        t: { m: ['Donkere vleugelpunt met een witte vlek', 'In de vlucht licht die op.'], v: ['Donkere vleugelpunt', 'Zonder witte vlek.'] },
        q: { m: 'de donkere vleugelpunt met een witte vlek' }
      }
    ],
    les: () => plaatRij('nachtzwaluw', ['tik m 5', 'kleed v', 'tik m 0', 'kop v', 'tik m 3', 'kleed m', 'kop m', 'tik m 4'])
  },
  klapekster: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijze kop met een zwart masker', j: 'Valere kop met een vager masker' },
    heel: { m: ['Volwassen', 'Man en vrouw lijken sterk op elkaar.'], j: ['Jonge vogel', 'Met zachte golfjes op de borst.'] },
    uit: [205, 178, 290],
    d: [
      {
        n: 'snavel',
        p: [122, 188],
        z: [150, 175, 2.8],
        vak: [[136, 184, 44, 32]],
        t: { m: ['Zwarte haaksnavel', 'Net als bij een roofvogel.'], j: ['Donkere haaksnavel', 'Later wordt die zwart.'] }
      },
      {
        n: 'masker',
        p: [256, 186],
        z: [225, 165, 2.8],
        vak: [[228, 166, 58, 30]],
        t: { m: ['Zwart masker', 'Van zijn snavel tot achter zijn oog.'], j: ['Donker masker', 'Vager dan bij een volwassen vogel.'] },
        q: { m: 'het zwarte masker', j: 'het donkere masker' }
      },
      {
        n: 'borst',
        p: [176, 330],
        z: [195, 320, 2.4],
        vak: [[186, 330, 50, 96]],
        t: { m: ['Witte borst', 'Van ver zie je een wit stipje in de struik.'], j: ['Lichte borst met golfjes', 'Later wordt die wit.'] }
      },
      {
        n: 'rug',
        p: [400, 280],
        z: [380, 270, 2.4],
        vak: [[380, 270, 60, 80]],
        t: { m: ['Parelgrijze rug', 'Een grauwe klauwier heeft een roodbruine rug.'], j: ['Vaalgrijze rug', 'Later wordt die parelgrijs.'] }
      },
      {
        n: 'vlek',
        p: [432, 482],
        z: [420, 460, 2.6],
        vak: [[424, 468, 52, 46]],
        t: { m: ['Witte vlek in de vleugel', 'Die knippert als hij vliegt.'], j: ['Witte vlek in de vleugel', 'Die knippert als hij vliegt.'] },
        q: { m: 'de witte vlek in de vleugel', j: 'de witte vlek in de vleugel' }
      },
      {
        n: 'staart',
        p: [676, 676],
        z: [640, 640, 2.2],
        vak: [[640, 642, 86, 90]],
        t: { m: ['Lange, zwarte staart', 'Met een witte rand.'], j: ['Lange, zwarte staart', 'Met een witte rand.'] }
      }
    ],
    les: () => plaatRij('klapekster', ['tik m 1', 'kleed j', 'tik m 4', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 3'])
  },
  sprinkhaanzanger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Olijfbruine kop met een vage wenkbrauw', j: 'Gelere kop met een vage wenkbrauw' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Geler van onderen.'] },
    uit: [195, 170, 280],
    d: [
      {
        n: 'snavel',
        p: [108, 166],
        z: [145, 162, 2.8],
        vak: [[128, 164, 42, 24]],
        t: { m: ['Dunne, spitse snavel', 'Bij het zingen staat die wijd open.'], j: ['Dunne snavel met een gele hoek', 'Dat geel verdwijnt later.'] }
      },
      {
        n: 'kruin',
        p: [250, 128],
        z: [230, 140, 2.8],
        vak: [[232, 126, 60, 34]],
        t: { m: ['Kruin met donkere streepjes', 'De wenkbrauw is heel vaag.'], j: ['Kruin met donkere streepjes', 'De wenkbrauw is heel vaag.'] }
      },
      {
        n: 'borst',
        p: [168, 320],
        z: [190, 310, 2.4],
        vak: [[180, 316, 46, 90]],
        t: { m: ['Roomkleurige borst', 'Met een paar streepjes bij de keel.'], j: ['Gelige borst', 'Later wordt die roomwit.'] }
      },
      {
        n: 'rug',
        p: [384, 284],
        z: [360, 260, 2.4],
        vak: [[362, 258, 58, 80]],
        t: { m: ['Olijfbruine rug met strepen', 'Zo verdwijnt hij in het gras.'], j: ['Geelbruine rug met strepen', 'Zo verdwijnt hij in het gras.'] }
      },
      {
        n: 'vleugel',
        p: [374, 388],
        z: [370, 370, 2.2],
        vak: [[374, 378, 80, 96]],
        t: { m: ['Bruine vleugel', 'Met lichte randen aan de veren.'], j: ['Bruine vleugel', 'Met lichte randen aan de veren.'] }
      },
      {
        n: 'staart',
        p: [620, 632],
        z: [590, 600, 2.4],
        vak: [[592, 602, 72, 80]],
        t: { m: ['Brede, ronde staart', 'Die trilt mee als hij zingt.'], j: ['Brede, ronde staart', 'Die trilt mee als hij zingt.'] }
      }
    ],
    les: () => plaatRij('sprinkhaanzanger', ['tik m 3', 'kleed j', 'tik m 5', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 0'])
  },
  kleinezwaan: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Klein, rond geel vlak op de snavel', j: 'Roze vlak op de snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Grijs tot het volgende jaar.'] },
    uit: [215, 152, 300],
    d: [
      {
        n: 'snavel',
        p: [142, 210],
        z: [165, 185, 2.7],
        vak: [[162, 188, 46, 44]],
        t: { m: ['Zwarte snavelpunt', 'Er is meer zwart dan geel.'], j: ['Zwarte snavelpunt', 'De rest is roze.'] },
        q: { m: 'de zwarte snavelpunt' }
      },
      {
        n: 'vlak',
        p: [208, 146],
        z: [205, 150, 2.9],
        vak: [[206, 150, 36, 34]],
        t: { m: ['Klein, rond geel vlak', 'Bij elke zwaan net iets anders.'], j: ['Roze vlak op de snavel', 'Later wordt dat geel.'] },
        q: { m: 'het kleine, ronde gele vlak', j: 'het roze vlak op de snavel' }
      },
      {
        n: 'kop',
        p: [298, 138],
        z: [265, 140, 2.7],
        vak: [[270, 140, 52, 42]],
        t: { m: ['Ronde, witte kop', 'Soms wat roestig van het water.'], j: ['Ronde, grijze kop', 'Net zo grijs als de rest.'] }
      },
      {
        n: 'hals',
        p: [280, 262],
        z: [280, 260, 2.5],
        vak: [[284, 262, 50, 80]],
        t: { m: ['Witte hals', 'Korter dan bij een wilde zwaan.'], j: ['Grijze hals', 'Korter dan bij een wilde zwaan.'] }
      },
      {
        n: 'borst',
        p: [222, 440],
        z: [240, 430, 2.2],
        vak: [[232, 430, 66, 94]],
        t: { m: ['Spierwitte borst', 'Zijn hele lijf is wit.'], j: ['Lichtgrijze borst', 'Die wordt langzaam wit.'] }
      },
      {
        n: 'vleugel',
        p: [530, 398],
        z: [500, 400, 2],
        vak: [[500, 398, 150, 76]],
        t: { m: ['Witte vleugel', 'Breed en sterk, voor een lange reis.'], j: ['Grijswitte vleugel', 'Al sterk genoeg voor een lange reis.'] }
      }
    ],
    les: () => plaatRij('kleinezwaan', ['tik m 1', 'kleed j', 'tik j 1', 'kop j', 'tik m 0', 'kleed m', 'kop m', 'tik m 3'])
  },
  wildezwaan: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Groot geel vlak met een scherpe punt', j: 'Bleekroze vlak met een zwarte punt' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Nog helemaal grijs.'] },
    uit: [205, 152, 300],
    d: [
      {
        n: 'snavel',
        p: [122, 210],
        z: [150, 185, 2.7],
        vak: [[146, 190, 46, 40]],
        t: {
          m: ['Zwarte snavelpunt', 'Aan het eind van een lange, rechte snavel.'],
          j: ['Zwarte snavelpunt', 'Aan het eind van een lange, rechte snavel.']
        }
      },
      {
        n: 'vlak',
        p: [194, 142],
        z: [190, 150, 2.7],
        vak: [[186, 150, 52, 50]],
        t: { m: ['Groot geel vlak met een punt', 'Het loopt door tot voorbij het neusgat.'], j: ['Bleekroze vlak', 'Later wordt dat geel.'] },
        q: { m: 'het grote gele vlak met een punt', j: 'het bleekroze vlak' }
      },
      {
        n: 'kop',
        p: [292, 122],
        z: [260, 125, 2.7],
        vak: [[268, 122, 52, 40]],
        t: {
          m: ['Witte kop met een vlak voorhoofd', 'Zonder knobbel op de snavel.'],
          j: ['Grijze kop met een vlak voorhoofd', 'Zonder knobbel op de snavel.']
        }
      },
      {
        n: 'hals',
        p: [284, 254],
        z: [280, 250, 2.4],
        vak: [[288, 252, 50, 90]],
        t: { m: ['Lange, rechte hals', 'Hij houdt hem vaak kaarsrecht.'], j: ['Lange, grijze hals', 'Die houdt hij vaak kaarsrecht.'] }
      },
      {
        n: 'borst',
        p: [222, 452],
        z: [240, 440, 2.2],
        vak: [[232, 442, 66, 96]],
        t: { m: ['Spierwitte borst', 'Zijn hele lijf is wit.'], j: ['Lichtgrijze borst', 'Die wordt langzaam wit.'] }
      },
      {
        n: 'vleugel',
        p: [530, 412],
        z: [500, 412, 2],
        vak: [[500, 410, 150, 76]],
        t: { m: ['Witte vleugel', 'Ruim twee meter breed als hij ze opendoet.'], j: ['Grijswitte vleugel', 'Die wordt later spierwit.'] }
      }
    ],
    les: () => plaatRij('wildezwaan', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik m 2', 'kleed m', 'kop m', 'tik j 1'])
  },
  krooneend: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Pluizige oranje kop en een rode snavel', v: 'Donkere pet en lichte wangen' },
    heel: { m: ['Man', 'In de zomer lijkt hij even op zijn vrouw.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [200, 230, 310],
    d: [
      {
        n: 'snavel',
        p: [104, 284],
        z: [140, 270, 2.6],
        vak: [[128, 268, 56, 38]],
        t: {
          m: ['Knalrode snavel', 'Die zie je van heel ver.'],
          v: ['Donkere snavel met een roze punt', 'Een echte krooneend verraadt zich door dat roze.']
        },
        q: { m: 'de knalrode snavel', v: 'de donkere snavel met een roze punt' }
      },
      {
        n: 'kruin',
        p: [256, 162],
        z: [240, 185, 2.7],
        vak: [[244, 168, 64, 34]],
        t: { m: ['Pluizige, gouden kruin', 'Daar komt zijn naam vandaan.'], v: ['Donkerbruine pet', 'Tot net onder haar oog.'] }
      },
      {
        n: 'wang',
        p: [276, 270],
        z: [260, 270, 2.6],
        vak: [[256, 274, 54, 48]],
        t: { m: ['Oranje wang', 'Naar de hals toe wordt die roder.'], v: ['Lichte wang', 'Het verschil met haar pet is heel scherp.'] }
      },
      {
        n: 'borst',
        p: [212, 430],
        z: [230, 430, 2.3],
        vak: [[218, 424, 64, 90]],
        t: { m: ['Pikzwarte borst', 'Als een zwarte trui.'], v: ['Bruine borst', 'Zonder zwart.'] }
      },
      {
        n: 'flank',
        p: [430, 504],
        z: [430, 500, 2.1],
        vak: [[420, 500, 170, 54]],
        t: { m: ['Witte flank', 'Fel wit naast al dat zwart.'], v: ['Lichtbruine flank', 'Zonder wit.'] }
      },
      {
        n: 'vleugel',
        p: [536, 428],
        z: [500, 425, 2.3],
        vak: [[500, 424, 110, 40]],
        t: {
          m: ['Bruine vleugel met wit', 'In de vlucht zie je een brede, witte baan.'],
          v: ['Bruine vleugel met wit', 'In de vlucht zie je een brede, witte baan.']
        }
      }
    ],
    les: () => plaatRij('krooneend', ['tik m 0', 'kleed v', 'tik m 4', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 3'])
  },
  zomertaling: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Bruine kop met een witte wenkbrauw', v: 'Lichtbruine kop met donkere strepen' },
    heel: { m: ['Man', 'Klein, met een rechte snavel.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [205, 235, 300],
    d: [
      {
        n: 'snavel',
        p: [116, 276],
        z: [150, 265, 2.7],
        vak: [[136, 266, 46, 36]],
        t: { m: ['Donkergrijze snavel', 'Hij slobbert ermee langs het water.'], v: ['Grijze snavel', 'Met een licht vlekje aan het begin.'] }
      },
      {
        n: 'wenkbrauw',
        p: [298, 218],
        z: [260, 215, 2.7],
        vak: [[254, 210, 64, 40]],
        t: { m: ['Brede, witte wenkbrauw', 'Die loopt door tot in zijn nek.'], v: ['Donkere pet', 'Met een lichte streep eronder.'] },
        q: { m: 'de brede, witte wenkbrauw', v: 'de donkere pet' }
      },
      {
        n: 'wang',
        p: [232, 284],
        z: [245, 275, 2.7],
        vak: [[240, 278, 54, 44]],
        t: {
          m: ['Roodbruine wang', 'Zonder het groen van een wintertaling.'],
          v: ['Wang met een donkere streep', 'Zo heeft ze twee strepen op haar kop.']
        }
      },
      {
        n: 'borst',
        p: [208, 430],
        z: [225, 430, 2.3],
        vak: [[214, 424, 60, 90]],
        t: {
          m: ['Bruine borst met fijne golfjes', 'De rand met de flank is heel scherp.'],
          v: ['Gevlekte borst', 'Elke veer heeft een donkere vlek.']
        }
      },
      {
        n: 'schouder',
        p: [470, 436],
        z: [460, 425, 2.2],
        vak: [[450, 420, 140, 44]],
        t: { m: ['Lange schouderveren', 'Zwart en wit, als linten over zijn vleugel.'], v: ['Bruine schouderveren', 'Met lichte randen.'] }
      },
      {
        n: 'flank',
        p: [400, 520],
        z: [400, 510, 2.2],
        vak: [[400, 508, 160, 50]],
        t: { m: ['Lichtgrijze flank', 'Met heel fijne streepjes.'], v: ['Gevlekte flank', 'Zo valt ze weg in het gras.'] }
      }
    ],
    les: () => plaatRij('zomertaling', ['tik m 1', 'kleed v', 'tik m 4', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 5'])
  },
  geoordefuut: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte kop met gouden veertjes', w: 'Donkere pet en een witte keel' },
    heel: { m: ['Zomerkleed', 'Zwart, goud en kastanjebruin.'], w: ['Winterkleed', 'Grijs en wit, met nog steeds dat rode oog.'] },
    uit: [220, 295, 280],
    d: [
      {
        n: 'snavel',
        p: [124, 316],
        z: [160, 310, 2.8],
        vak: [[148, 312, 50, 24]],
        t: { m: ['Dun, spits snaveltje', 'Een beetje omhoog gebogen.'], w: ['Dun, spits snaveltje', 'Een beetje omhoog gebogen.'] },
        q: { m: 'het dunne, spitse snaveltje', w: 'het dunne, spitse snaveltje' }
      },
      {
        n: 'kruin',
        p: [246, 236],
        z: [235, 255, 2.8],
        vak: [[240, 242, 56, 34]],
        t: { m: ['Zwarte kop met een hoge kruin', 'Net een steil heuveltje.'], w: ['Zwarte pet', 'Die loopt door tot onder zijn oog.'] }
      },
      {
        n: 'oren',
        p: [288, 318],
        z: [270, 310, 2.8],
        vak: [[270, 310, 44, 40]],
        t: { m: ['Gouden oorveertjes', 'Een waaier vanaf zijn vuurrode oog.'], w: ['Grijze wang', 'De gouden veertjes komen terug in het voorjaar.'] }
      },
      {
        n: 'hals',
        p: [218, 424],
        z: [235, 410, 2.4],
        vak: [[226, 410, 56, 76]],
        t: { m: ['Zwarte hals en borst', 'Bij een gewone fuut is die wit.'], w: ['Lichte hals en borst', 'Een beetje vuilwit.'] }
      },
      {
        n: 'flank',
        p: [390, 510],
        z: [390, 505, 2.2],
        vak: [[380, 506, 140, 56]],
        t: { m: ['Kastanjebruine flank', 'Warm bruin tegen het zwart.'], w: ['Grijze flank', 'Met donkere streepjes.'] }
      },
      {
        n: 'kont',
        p: [568, 470],
        z: [550, 470, 2.6],
        vak: [[556, 470, 46, 66]],
        t: {
          m: ['Donzig achterste', 'Een echte staart heeft hij bijna niet.'],
          w: ['Wit, donzig achterste', 'Een echte staart heeft hij bijna niet.']
        },
        q: { m: 'het donzige achterste', w: 'het witte, donzige achterste' }
      }
    ],
    les: () => plaatRij('geoordefuut', ['tik m 2', 'kleed w', 'tik m 4', 'kop w', 'tik w 1', 'kleed m', 'kop m', 'tik m 3'])
  },
  zwarteruiter: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte kop met een witte oogring', w: 'Lichtgrijze kop met een witte wenkbrauw' },
    heel: { m: ['Zomerkleed', 'Zo mooi is hij maar een paar maanden.'], w: ['Winterkleed', 'Lichtgrijs, met rode poten.'] },
    uit: [205, 150, 300],
    d: [
      {
        n: 'snavel',
        p: [92, 206],
        z: [130, 190, 2.6],
        vak: [[118, 192, 96, 40]],
        t: {
          m: ['Lange, dunne snavel', 'Alleen onderaan bij de kop is hij rood.'],
          w: ['Lange, dunne snavel', 'Alleen onderaan bij de kop is hij rood.']
        },
        q: { m: 'de lange snavel met rood aan de onderkant', w: 'de lange snavel met rood aan de onderkant' }
      },
      {
        n: 'kop',
        p: [276, 122],
        z: [250, 145, 2.7],
        vak: [[260, 140, 54, 42]],
        t: { m: ['Zwarte kop', 'Met een dun, wit ringetje om het oog.'], w: ['Lichtgrijze kop', 'Met een witte streep voor het oog.'] }
      },
      {
        n: 'borst',
        p: [280, 320],
        z: [290, 310, 2.3],
        vak: [[284, 310, 56, 90]],
        t: { m: ['Zwarte borst en buik', 'Van onderen heeft hij geen wit.'], w: ['Bijna witte borst', 'Met een paar grijze streepjes.'] }
      },
      {
        n: 'rug',
        p: [470, 278],
        z: [460, 290, 2.2],
        vak: [[450, 284, 130, 66]],
        t: { m: ['Zwarte rug vol witte stipjes', 'Net sneeuwvlokken.'], w: ['Grijze rug', 'Elke veer heeft een licht randje.'] }
      },
      {
        n: 'staart',
        p: [712, 408],
        z: [690, 400, 2.7],
        vak: [[712, 408, 34, 28]],
        t: { m: ['Gestreepte staart', 'Fijne bandjes, zwart en wit.'], w: ['Gestreepte staart', 'Fijne bandjes, zwart en wit.'] }
      },
      {
        n: 'poten',
        p: [430, 560],
        z: [440, 560, 2.2],
        vak: [[450, 560, 70, 110]],
        t: { m: ['Donkerrode poten', 'Bijna zwart van ver.'], w: ['Knalrode poten', 'In de winter vallen ze veel meer op.'] }
      }
    ],
    les: () => plaatRij('zwarteruiter', ['tik m 3', 'kleed w', 'tik w 0', 'kop w', 'tik w 5', 'kleed m', 'kop m', 'tik m 0'])
  },
  bosruiter: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Lange witte wenkbrauw', j: 'Lange witte wenkbrauw, warmer bruin' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Warmer bruin, met beige spikkels.'] },
    uit: [205, 150, 290],
    d: [
      {
        n: 'snavel',
        p: [116, 190],
        z: [150, 180, 2.7],
        vak: [[150, 178, 60, 30]],
        t: { m: ['Dunne, rechte snavel', 'Net zo lang als zijn kop.'], j: ['Dunne, rechte snavel', 'Net zo lang als zijn kop.'] }
      },
      {
        n: 'wenkbrauw',
        p: [282, 132],
        z: [250, 140, 2.8],
        vak: [[248, 134, 48, 24]],
        t: {
          m: ['Lange, witte wenkbrauw', 'Die loopt door tot achter zijn oog.'],
          j: ['Lange, witte wenkbrauw', 'Die loopt door tot achter zijn oog.']
        },
        q: { m: 'de lange, witte wenkbrauw', j: 'de lange, witte wenkbrauw' }
      },
      {
        n: 'borst',
        p: [290, 316],
        z: [290, 300, 2.3],
        vak: [[290, 310, 56, 84]],
        t: {
          m: ['Borst met streepjes', 'Naar de buik toe worden het er minder.'],
          j: ['Borst met zachte streepjes', 'Minder scherp dan bij een oude vogel.']
        }
      },
      {
        n: 'rug',
        p: [470, 278],
        z: [460, 290, 2.2],
        vak: [[450, 284, 130, 66]],
        t: {
          m: ['Bruine rug met witte spikkels', 'Als hagelslag van witte chocola.'],
          j: ['Bruine rug met beige spikkels', 'Later worden die witter.']
        },
        q: { m: 'de rug met witte spikkels' }
      },
      {
        n: 'staart',
        p: [712, 408],
        z: [690, 400, 2.7],
        vak: [[712, 408, 34, 28]],
        t: { m: ['Gestreepte staart', 'Met een witte stuit erboven.'], j: ['Gestreepte staart', 'Met een witte stuit erboven.'] }
      },
      {
        n: 'poten',
        p: [430, 560],
        z: [440, 560, 2.2],
        vak: [[450, 560, 70, 110]],
        t: { m: ['Geelgroene poten', 'Lang en dun, voor ondiep water.'], j: ['Geelgroene poten', 'Lang en dun, voor ondiep water.'] }
      }
    ],
    les: () => plaatRij('bosruiter', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik m 5', 'kleed m', 'kop m', 'tik j 1'])
  },
  krombek: {
    kl: { m: 'Zomer', j: 'Jong' },
    kop: { m: 'Roestrode kop met een kromme snavel', j: 'Lichte wenkbrauw en een kromme snavel' },
    heel: { m: ['Zomerkleed', 'Dit rood zie je hier maar kort.'], j: ['Jonge vogel', 'Zo zie je hem hier het vaakst.'] },
    uit: [205, 215, 300],
    d: [
      {
        n: 'snavel',
        p: [102, 288],
        z: [140, 260, 2.6],
        vak: [[138, 264, 76, 54]],
        t: { m: ['Lange, kromme snavel', 'Hij buigt mooi naar beneden.'], j: ['Lange, kromme snavel', 'Hij buigt mooi naar beneden.'] },
        q: { m: 'de lange, kromme snavel', j: 'de lange, kromme snavel' }
      },
      {
        n: 'kop',
        p: [284, 190],
        z: [255, 205, 2.8],
        vak: [[258, 194, 56, 40]],
        t: { m: ['Bruine pet', 'Daaronder is hij roestrood.'], j: ['Lichte wenkbrauw', 'Een duidelijke streep boven het oog.'] }
      },
      {
        n: 'borst',
        p: [270, 370],
        z: [280, 360, 2.3],
        vak: [[284, 360, 58, 96]],
        t: { m: ['Roestrode borst', 'Als een oude spijker.'], j: ['Perzikkleurige borst', 'Heel zacht, bijna zonder streepjes.'] },
        q: { m: 'de roestrode borst', j: 'de perzikkleurige borst' }
      },
      {
        n: 'rug',
        p: [470, 316],
        z: [460, 320, 2.2],
        vak: [[450, 316, 130, 66]],
        t: { m: ['Donkere rug met rood', 'Met lichte randjes.'], j: ['Rug met schubjes', 'Elke veer heeft een licht randje.'] }
      },
      {
        n: 'buik',
        p: [440, 470],
        z: [430, 460, 2.2],
        vak: [[440, 468, 120, 40]],
        t: { m: ['Rode buik', 'Tot aan zijn poten toe.'], j: ['Witte buik', 'Smetteloos wit.'] }
      },
      {
        n: 'poten',
        p: [420, 590],
        z: [430, 580, 2.3],
        vak: [[436, 584, 72, 84]],
        t: { m: ['Zwarte poten', 'Iets langer dan bij een bonte strandloper.'], j: ['Zwarte poten', 'Iets langer dan bij een bonte strandloper.'] }
      }
    ],
    les: () => plaatRij('krombek', ['tik m 0', 'kleed j', 'tik m 2', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik j 0'])
  },
  kleinestrandloper: {
    kl: { m: 'Zomer', j: 'Jong' },
    kop: { m: 'Rossig kopje met een kort snaveltje', j: 'Bruin petje en een witte wenkbrauw' },
    heel: { m: ['Zomerkleed', 'Oranjebruin, met een witte keel.'], j: ['Jonge vogel', 'Let op de witte V.'] },
    uit: [215, 215, 290],
    d: [
      {
        n: 'snavel',
        p: [146, 250],
        z: [180, 240, 2.8],
        vak: [[172, 246, 46, 24]],
        t: { m: ['Kort, zwart snaveltje', 'Recht en dun.'], j: ['Kort, zwart snaveltje', 'Recht en dun.'] }
      },
      {
        n: 'kop',
        p: [284, 190],
        z: [255, 205, 2.8],
        vak: [[258, 194, 56, 40]],
        t: { m: ['Rossige pet', 'Met donkere streepjes.'], j: ['Bruin petje', 'Met een witte wenkbrauw eronder.'] }
      },
      {
        n: 'borst',
        p: [264, 366],
        z: [280, 350, 2.3],
        vak: [[282, 350, 58, 90]],
        t: { m: ['Oranje waas op de borst', 'Met kleine streepjes opzij.'], j: ['Bijna witte borst', 'Alleen opzij een beetje beige.'] }
      },
      {
        n: 'vee',
        p: [446, 294],
        z: [440, 310, 2.2],
        vak: [[440, 314, 130, 60]],
        t: { m: ['Witte strepen op de rug', 'Samen vormen ze een V.'], j: ['Witte strepen op de rug', 'Samen vormen ze een V.'] },
        q: { m: 'de witte strepen op de rug', j: 'de witte strepen op de rug' }
      },
      {
        n: 'buik',
        p: [440, 470],
        z: [430, 460, 2.2],
        vak: [[440, 468, 120, 40]],
        t: { m: ['Witte buik', 'Zonder vlekken.'], j: ['Witte buik', 'Zonder vlekken.'] }
      },
      {
        n: 'poten',
        p: [420, 590],
        z: [430, 580, 2.3],
        vak: [[436, 584, 72, 84]],
        t: { m: ['Zwarte pootjes', 'Daarmee trippelt hij razendsnel.'], j: ['Zwarte pootjes', 'Daarmee trippelt hij razendsnel.'] }
      }
    ],
    les: () => plaatRij('kleinestrandloper', ['tik j 3', 'kleed j', 'tik m 1', 'kop j', 'tik m 3', 'kleed m', 'kop m', 'tik m 5'])
  },
  strandplevier: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Rossig petje met een zwarte streep', v: 'Bruin kopje zonder zwart' },
    heel: { m: ['Man', 'Zo ziet hij eruit in het voorjaar.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [205, 240, 280],
    d: [
      {
        n: 'snavel',
        p: [138, 268],
        z: [170, 255, 2.9],
        vak: [[150, 262, 40, 26]],
        t: { m: ['Kort, zwart snaveltje', 'Zonder oranje.'], v: ['Kort, zwart snaveltje', 'Zonder oranje.'] }
      },
      {
        n: 'pet',
        p: [250, 212],
        z: [225, 225, 2.9],
        vak: [[238, 212, 40, 28]],
        t: { m: ['Rossig petje', 'Met een zwart streepje ervoor.'], v: ['Zandkleurig petje', 'Precies de kleur van het strand.'] },
        q: { m: 'het rossige petje' }
      },
      {
        n: 'band',
        p: [280, 342],
        z: [270, 330, 2.8],
        vak: [[282, 340, 36, 40]],
        t: { m: ['Zwarte vlek opzij', 'De band op zijn borst is niet dicht.'], v: ['Bruine vlek opzij', 'De band op haar borst is niet dicht.'] },
        q: { m: 'de zwarte vlek opzij van de borst', v: 'de bruine vlek opzij van de borst' }
      },
      {
        n: 'borst',
        p: [236, 430],
        z: [250, 420, 2.4],
        vak: [[256, 420, 64, 90]],
        t: { m: ['Spierwitte borst', 'Doorlopend tot onder zijn staart.'], v: ['Spierwitte borst', 'Doorlopend tot onder haar staart.'] }
      },
      {
        n: 'rug',
        p: [470, 374],
        z: [460, 370, 2.2],
        vak: [[450, 366, 130, 70]],
        t: { m: ['Zandkleurige rug', 'Op het strand zie je hem bijna niet.'], v: ['Zandkleurige rug', 'Op het strand zie je haar bijna niet.'] }
      },
      {
        n: 'poten',
        p: [371, 590],
        z: [410, 590, 2.4],
        vak: [[424, 590, 70, 60]],
        t: { m: ['Donkere poten', 'Bij de bontbekplevier zijn ze oranje.'], v: ['Donkere poten', 'Bij de bontbekplevier zijn ze oranje.'] }
      }
    ],
    les: () => plaatRij('strandplevier', ['tik m 2', 'kleed v', 'tik m 1', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 5'])
  },
  zwartkopmeeuw: {
    kl: { m: 'Zomer', w: 'Winter', j: 'Jong' },
    kop: { m: 'Pikzwarte kop met witte oogleden', w: 'Witte kop met een donkere veeg', j: 'Donkere vlek achter het oog' },
    heel: {
      m: ['Zomerkleed', 'Man en vrouw zijn gelijk.'],
      w: ['Winterkleed', 'De zwarte kap is weg.'],
      j: ['Jonge vogel', 'Bruin geschubd op de rug.']
    },
    uit: [190, 265, 290],
    d: [
      {
        n: 'snavel',
        p: [112, 300],
        z: [150, 285, 2.7],
        vak: [[136, 286, 48, 28]],
        t: {
          m: ['Dikke, rode snavel', 'Met een donker bandje en een gele punt.'],
          w: ['Dofrode snavel', 'Met een donkere punt.'],
          j: ['Donkere snavel', 'Die wordt later rood.']
        },
        q: { m: 'de dikke, rode snavel', w: 'de dofrode snavel', j: 'de donkere snavel' }
      },
      {
        n: 'kap',
        p: [256, 250],
        z: [235, 265, 2.7],
        vak: [[232, 268, 58, 56]],
        t: {
          m: ['Pikzwarte kap', 'Die loopt door tot in de nek.'],
          w: ['Donkere veeg achter het oog', 'Een restje van de zwarte kap.'],
          j: ['Donkere vlek achter het oog', 'Verder is zijn kop bijna wit.']
        },
        q: { m: 'de pikzwarte kap', w: 'de donkere veeg achter het oog' }
      },
      {
        n: 'borst',
        p: [264, 400],
        z: [280, 390, 2.3],
        vak: [[280, 392, 66, 76]],
        t: { m: ['Witte borst', 'Zonder vlekken.'], w: ['Witte borst', 'Zonder vlekken.'], j: ['Witte borst', 'Zonder vlekken.'] }
      },
      {
        n: 'rug',
        p: [470, 350],
        z: [460, 360, 2.2],
        vak: [[440, 366, 130, 56]],
        t: {
          m: ['Heel lichte, grijze rug', 'Lichter dan bij een kokmeeuw.'],
          w: ['Heel lichte, grijze rug', 'Lichter dan bij een kokmeeuw.'],
          j: ['Geschubde rug', 'Bruine veren met een licht randje.']
        },
        q: { j: 'de geschubde rug' }
      },
      {
        n: 'punt',
        p: [690, 498],
        z: [650, 480, 2.4],
        vak: [[640, 490, 90, 34]],
        t: {
          m: ['Witte vleugelpunten', 'Bij een kokmeeuw zijn die zwart.'],
          w: ['Witte vleugelpunten', 'Ook in de winter zonder zwart.'],
          j: ['Donkere vleugelpunten', 'Die worden later wit.']
        },
        q: { m: 'de witte vleugelpunten', j: 'de donkere vleugelpunten' }
      },
      {
        n: 'poten',
        p: [424, 550],
        z: [420, 550, 2.4],
        vak: [[402, 550, 54, 64]],
        t: {
          m: ['Rode poten', 'Net zo rood als zijn snavel.'],
          w: ['Donkerrode poten', 'Net zo dof als zijn snavel.'],
          j: ['Donkere poten', 'Die worden later rood.']
        }
      }
    ],
    les: () => plaatRij('zwartkopmeeuw', ['tik m 1', 'kleed j', 'tik m 4', 'kop j', 'tik m 0', 'kleed w', 'kop m', 'tik j 1'])
  },
  dwergmeeuw: {
    kl: { m: 'Zomer', j: 'Jong' },
    kop: { m: 'Zwarte kop zonder witte oogring', j: 'Donkere vlek en een donker petje' },
    heel: { m: ['Zomerkleed', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Zwart en wit door elkaar.'] },
    uit: [205, 265, 290],
    d: [
      {
        n: 'snavel',
        p: [136, 292],
        z: [170, 282, 2.8],
        vak: [[154, 284, 40, 24]],
        t: { m: ['Dun, donker snaveltje', 'Bijna zwart.'], j: ['Dun, zwart snaveltje', 'Net een pincet.'] },
        q: { m: 'het dunne, donkere snaveltje' }
      },
      {
        n: 'kap',
        p: [256, 250],
        z: [235, 265, 2.7],
        vak: [[232, 268, 58, 56]],
        t: { m: ['Zwarte kap tot in de nek', 'Zonder wit om het oog.'], j: ['Donkere vlek achter het oog', 'Alsof hij een koptelefoon op heeft.'] },
        q: { m: 'de zwarte kap tot in de nek', j: 'de donkere vlek achter het oog' }
      },
      {
        n: 'borst',
        p: [264, 400],
        z: [280, 390, 2.3],
        vak: [[280, 392, 66, 76]],
        t: { m: ['Witte borst met een zweem roze', 'Dat zie je alleen van dichtbij.'], j: ['Witte borst', 'Zonder vlekken.'] }
      },
      {
        n: 'rug',
        p: [470, 350],
        z: [460, 360, 2.2],
        vak: [[440, 366, 130, 56]],
        t: { m: ['Lichtgrijze rug', 'Zacht en egaal.'], j: ['Zwartbruine rug', 'In de lucht zie je een donkere zigzag.'] },
        q: { m: 'de lichtgrijze rug', j: 'de zwartbruine rug' }
      },
      {
        n: 'punt',
        p: [690, 498],
        z: [650, 480, 2.4],
        vak: [[640, 490, 90, 34]],
        t: {
          m: ['Vleugelpunt met een wit randje', 'Van onderen is de vleugel juist donker.'],
          j: ['Zwarte vleugelpunten', 'Die worden later lichtgrijs.']
        }
      },
      {
        n: 'poten',
        p: [424, 550],
        z: [420, 550, 2.4],
        vak: [[402, 550, 54, 64]],
        t: { m: ['Korte, rode pootjes', 'Hij is vooral in de lucht.'], j: ['Roze pootjes', 'Die worden later rood.'] }
      }
    ],
    les: () => plaatRij('dwergmeeuw', ['tik m 1', 'kleed j', 'tik m 0', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik j 1'])
  },
  geelpootmeeuw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte kop met een rode oogring', j: 'Lichte kop met een zwarte snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Na een paar jaar pas grijs en wit.'] },
    uit: [195, 260, 300],
    d: [
      {
        n: 'snavel',
        p: [106, 300],
        z: [145, 285, 2.6],
        vak: [[134, 286, 52, 32]],
        t: { m: ['Gele snavel met een rode vlek', 'Net als bij een zilvermeeuw.'], j: ['Zwarte snavel', 'Die wordt later geel.'] },
        q: { m: 'de gele snavel met een rode vlek', j: 'de zwarte snavel' }
      },
      {
        n: 'oog',
        p: [260, 248],
        z: [235, 252, 2.9],
        vak: [[232, 252, 40, 36]],
        t: { m: ['Rode ring om het oog', 'Bij een zilvermeeuw is die meer oranje.'], j: ['Donker oog', 'Dat wordt later lichtgeel.'] },
        q: { m: 'de rode ring om het oog' }
      },
      {
        n: 'borst',
        p: [264, 400],
        z: [280, 390, 2.3],
        vak: [[280, 392, 66, 76]],
        t: { m: ['Witte borst', 'Zonder vlekken.'], j: ['Gevlekte borst', 'Bruine vegen op een lichte ondergrond.'] }
      },
      {
        n: 'rug',
        p: [470, 350],
        z: [460, 360, 2.2],
        vak: [[440, 366, 130, 56]],
        t: { m: ['Grijze rug', 'Net iets donkerder dan bij een zilvermeeuw.'], j: ['Bruin geschubde rug', 'Met lichte randjes.'] },
        q: { m: 'de grijze rug', j: 'de bruin geschubde rug' }
      },
      {
        n: 'punt',
        p: [690, 490],
        z: [650, 478, 2.4],
        vak: [[650, 486, 90, 32]],
        t: { m: ['Zwarte vleugelpunten', 'Met witte stippen erin.'], j: ['Donkere vleugelpunten', 'Nog zonder witte stippen.'] }
      },
      {
        n: 'poten',
        p: [424, 550],
        z: [420, 550, 2.4],
        vak: [[402, 550, 54, 64]],
        t: { m: ['Knalgele poten', 'Daar heeft hij zijn naam van.'], j: ['Roze poten', 'Pas later worden ze geel.'] },
        q: { m: 'de knalgele poten', j: 'de roze poten' }
      }
    ],
    les: () => plaatRij('geelpootmeeuw', ['tik m 5', 'kleed j', 'tik m 1', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 3'])
  },
  noordsestern: {
    kl: { m: 'Zomer', j: 'Jong' },
    kop: { m: 'Bloedrode snavel zonder zwarte punt', j: 'Wit voorhoofd en een donkere snavel' },
    heel: { m: ['Zomerkleed', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Binnen een paar maanden al op wereldreis.'] },
    uit: [205, 285, 290],
    d: [
      {
        n: 'snavel',
        p: [120, 330],
        z: [160, 315, 2.7],
        vak: [[150, 314, 56, 26]],
        t: { m: ['Helemaal rode snavel', 'Een visdief heeft een zwarte punt.'], j: ['Donkere snavel', 'Die wordt later bloedrood.'] },
        q: { m: 'de helemaal rode snavel', j: 'de donkere snavel' }
      },
      {
        n: 'kap',
        p: [290, 274],
        z: [255, 280, 2.8],
        vak: [[262, 276, 58, 34]],
        t: { m: ['Zwarte pet', 'Tot diep in de nek.'], j: ['Half petje', 'Zijn voorhoofd is wit.'] },
        q: { m: 'de zwarte pet', j: 'het halve petje' }
      },
      {
        n: 'borst',
        p: [274, 410],
        z: [290, 400, 2.3],
        vak: [[290, 402, 66, 64]],
        t: { m: ['Lichtgrijze borst', 'Zijn wangen steken daar wit bij af.'], j: ['Witte borst', 'Zonder vlekken.'] }
      },
      {
        n: 'rug',
        p: [480, 370],
        z: [470, 380, 2.2],
        vak: [[450, 380, 130, 60]],
        t: { m: ['Zilvergrijze rug', 'Zacht en egaal.'], j: ['Rug met schubjes', 'Bruine randjes die later verdwijnen.'] }
      },
      {
        n: 'staart',
        p: [730, 548],
        bij: { j: { p: [704, 512] } },
        z: [690, 530, 2.4],
        vak: [[716, 540, 60, 48]],
        t: { m: ['Lange, gevorkte staart', 'Met twee dunne linten.'], j: ['Korte, gevorkte staart', 'De linten groeien nog.'] },
        q: { m: 'de lange, gevorkte staart' }
      },
      {
        n: 'poten',
        p: [404, 540],
        z: [420, 540, 2.6],
        vak: [[412, 540, 64, 36]],
        t: { m: ['Heel korte, rode pootjes', 'Lopen kan hij amper.'], j: ['Korte pootjes', 'Lopen kan hij amper.'] },
        q: { m: 'de heel korte, rode pootjes' }
      }
    ],
    les: () => plaatRij('noordsestern', ['tik m 0', 'kleed j', 'tik m 5', 'kop j', 'tik j 1', 'kleed m', 'kop m', 'tik m 4'])
  },
  grotejager: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruine kop met gouden veegjes', j: 'Donkere kop, bijna zonder veegjes' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Roder bruin en egaler.'] },
    uit: [195, 260, 300],
    d: [
      {
        n: 'snavel',
        p: [106, 300],
        z: [145, 285, 2.6],
        vak: [[134, 286, 52, 32]],
        t: { m: ['Zware snavel met een haak', 'Daarmee grijpt hij zijn prooi.'], j: ['Zware snavel met een haak', 'Daarmee grijpt hij zijn prooi.'] },
        q: { m: 'de zware snavel met een haak', j: 'de zware snavel met een haak' }
      },
      {
        n: 'kop',
        p: [252, 240],
        z: [240, 250, 2.7],
        vak: [[244, 240, 52, 42]],
        t: { m: ['Bruine kop met lichte veegjes', 'Net gouden draadjes.'], j: ['Donkerbruine kop', 'Donkerder dan zijn borst.'] },
        q: { j: 'de donkerbruine kop' }
      },
      {
        n: 'borst',
        p: [264, 400],
        z: [280, 390, 2.3],
        vak: [[280, 392, 66, 76]],
        t: { m: ['Brede, bruine borst', 'Hij is zo zwaar als een grote meeuw.'], j: ['Roodbruine borst', 'Warmer van kleur dan bij een oude vogel.'] }
      },
      {
        n: 'rug',
        p: [470, 350],
        z: [460, 360, 2.2],
        vak: [[440, 366, 130, 56]],
        t: { m: ['Bruine rug met lichte randjes', 'Net dakpannen.'], j: ['Donkerbruine rug', 'Met roestbruine randjes.'] }
      },
      {
        n: 'punt',
        p: [690, 490],
        z: [650, 478, 2.4],
        vak: [[650, 486, 90, 32]],
        t: {
          m: ['Donkere vleugelpunten', 'Vliegt hij op, dan zie je witte vlekken.'],
          j: ['Donkere vleugelpunten', 'Vliegt hij op, dan zie je witte vlekken.']
        }
      },
      {
        n: 'poten',
        p: [424, 550],
        z: [420, 550, 2.4],
        vak: [[402, 550, 54, 64]],
        t: { m: ['Zwarte poten', 'Met zwemvliezen en scherpe nagels.'], j: ['Zwarte poten', 'Met zwemvliezen en scherpe nagels.'] },
        q: { m: 'de zwarte poten' }
      }
    ],
    les: () => plaatRij('grotejager', ['tik m 0', 'kleed j', 'tik m 1', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 5'])
  },
  roodkeelduiker: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Grijze kop met een rode keel', w: 'Wit gezicht met een grijze pet' },
    heel: { m: ['Zomerkleed', 'Man en vrouw zijn gelijk.'], w: ['Winterkleed', 'Zo zwemt hij voor onze kust.'] },
    uit: [215, 190, 300],
    d: [
      {
        n: 'snavel',
        p: [110, 196],
        z: [140, 190, 2.6],
        vak: [[124, 198, 76, 30]],
        t: { m: ['Snavel iets omhoog', 'De onderkant buigt naar boven.'], w: ['Snavel iets omhoog', 'De onderkant buigt naar boven.'] },
        q: { m: 'de snavel die iets omhoog wijst', w: 'de snavel die iets omhoog wijst' }
      },
      {
        n: 'kop',
        p: [236, 152],
        z: [215, 175, 2.7],
        vak: [[230, 160, 40, 22]],
        t: { m: ['Grijze kop met een rood oog', 'Glad en rond, zonder kuif.'], w: ['Grijze pet, wit gezicht', 'Zijn oog blijft het hele jaar rood.'] }
      },
      {
        n: 'nek',
        p: [272, 236],
        z: [255, 225, 2.7],
        vak: [[264, 240, 34, 80]],
        t: { m: ['Grijze nek met witte streepjes', 'Heel fijn, als krijtlijntjes.'], w: ['Lichtgrijze nek', 'Van voren is zijn hals wit.'] }
      },
      {
        n: 'keel',
        p: [220, 340],
        z: [230, 330, 2.5],
        vak: [[226, 330, 40, 90]],
        t: { m: ['Steenrode keel', 'Van ver lijkt die vlek zwart.'], w: ['Witte hals', 'Rood wordt hij pas in het voorjaar.'] },
        q: { m: 'de steenrode keel', w: 'de witte hals' }
      },
      {
        n: 'rug',
        p: [470, 456],
        z: [450, 460, 2.2],
        vak: [[460, 456, 150, 40]],
        t: { m: ['Egaal bruingrijze rug', 'In de zomer zonder stipjes.'], w: ['Rug met witte stipjes', 'Net een sterrenhemel.'] },
        q: { w: 'de rug met witte stipjes' }
      },
      {
        n: 'flank',
        p: [400, 540],
        z: [400, 530, 2.2],
        vak: [[400, 530, 150, 40]],
        t: { m: ['Hij ligt diep in het water', 'Soms zie je alleen zijn nek.'], w: ['Hij ligt diep in het water', 'Soms zie je alleen zijn nek.'] }
      }
    ],
    les: () => plaatRij('roodkeelduiker', ['tik w 4', 'kleed m', 'tik m 3', 'kop w', 'tik w 0', 'kleed w', 'kop m', 'tik w 3'])
  },
  kuifduiker: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte kop met gouden pluimen', w: 'Zwarte pet en een spierwitte wang' },
    heel: { m: ['Zomerkleed', 'In het voorjaar zie je dit soms hier.'], w: ['Winterkleed', 'Netjes verdeeld in zwart en wit.'] },
    uit: [225, 300, 280],
    d: [
      {
        n: 'snavel',
        p: [128, 316],
        z: [160, 310, 2.8],
        vak: [[160, 314, 42, 22]],
        t: { m: ['Korte, rechte snavel', 'Met een klein wit puntje.'], w: ['Korte, rechte snavel', 'Met een klein wit puntje.'] }
      },
      {
        n: 'pluim',
        p: [276, 262],
        z: [250, 275, 2.8],
        vak: [[262, 274, 40, 28]],
        t: { m: ['Gouden pluimen', 'Ze lijken op hoorntjes.'], w: ['Gladde, zwarte pet', 'Zijn pluimen zijn weg tot het voorjaar.'] },
        q: { m: 'de gouden pluimen' }
      },
      {
        n: 'hals',
        p: [250, 400],
        z: [250, 390, 2.5],
        vak: [[248, 396, 56, 70]],
        t: { m: ['Roestrode hals', 'Bij de geoorde fuut is die zwart.'], w: ['Witte hals', 'Met een scherpe grens onder het oog.'] },
        q: { m: 'de roestrode hals' }
      },
      {
        n: 'rug',
        p: [446, 404],
        z: [440, 410, 2.3],
        vak: [[440, 404, 120, 36]],
        t: { m: ['Zwarte rug', 'Rond als een balletje.'], w: ['Donkergrijze rug', 'Rond als een balletje.'] }
      },
      {
        n: 'flank',
        p: [400, 512],
        z: [400, 505, 2.2],
        vak: [[400, 510, 150, 46]],
        t: { m: ['Rode zijkant', 'Met donkere streepjes.'], w: ['Lichtgrijze zijkant', 'Met donkere streepjes.'] }
      },
      {
        n: 'staart',
        p: [574, 466],
        z: [550, 460, 2.6],
        vak: [[566, 462, 34, 60]],
        t: { m: ['Bijna geen staart', 'Alleen wat donzige veertjes.'], w: ['Bijna geen staart', 'Alleen wat donzige veertjes.'] }
      }
    ],
    les: () => plaatRij('kuifduiker', ['tik m 1', 'kleed w', 'tik m 2', 'kop w', 'tik w 2', 'kleed m', 'kop m', 'tik w 0'])
  },
  roodhalsfuut: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte pet, grijze wang en rode hals', w: 'Grijs gezicht met een gele snavelvoet' },
    heel: { m: ['Zomerkleed', 'Man en vrouw zijn gelijk.'], w: ['Winterkleed', 'Zo zie je hem hier het vaakst.'] },
    uit: [215, 210, 290],
    d: [
      {
        n: 'snavel',
        p: [112, 220],
        z: [150, 210, 2.8],
        vak: [[130, 216, 56, 28]],
        t: { m: ['Gele voet aan de snavel', 'De rest is donker.'], w: ['Gele voet aan de snavel', 'Ook in de winter zie je die.'] },
        q: { m: 'de gele voet van de snavel', w: 'de gele voet van de snavel' }
      },
      {
        n: 'pet',
        p: [250, 158],
        z: [245, 170, 2.8],
        vak: [[244, 172, 44, 24]],
        t: { m: ['Zwarte pet', 'Tot net onder het oog.'], w: ['Donkergrijze pet', 'Tot net onder het oog.'] }
      },
      {
        n: 'wang',
        p: [218, 242],
        z: [225, 235, 2.9],
        vak: [[234, 232, 40, 22]],
        t: { m: ['Lichtgrijze wang', 'Met een wit randje eromheen.'], w: ['Bijna witte wang', 'Met een vage rand.'] },
        q: { m: 'de lichtgrijze wang' }
      },
      {
        n: 'hals',
        p: [242, 350],
        z: [240, 340, 2.5],
        vak: [[238, 350, 42, 80]],
        t: { m: ['Roestrode hals', 'Daar heeft hij zijn naam van.'], w: ['Grijze hals', 'Bij een gewone fuut is die wit.'] },
        q: { m: 'de roestrode hals', w: 'de grijze hals' }
      },
      {
        n: 'rug',
        p: [470, 460],
        z: [450, 460, 2.2],
        vak: [[460, 458, 150, 36]],
        t: { m: ['Donkerbruine rug', 'Met wit in de vleugel.'], w: ['Grijsbruine rug', 'Met wit in de vleugel.'] }
      },
      {
        n: 'flank',
        p: [400, 540],
        z: [400, 530, 2.2],
        vak: [[400, 530, 150, 40]],
        t: { m: ['Grijsbruine zijkant', 'Hij duikt diep naar vis en insecten.'], w: ['Lichtgrijze zijkant', 'Hij duikt diep naar vis en garnalen.'] }
      }
    ],
    les: () => plaatRij('roodhalsfuut', ['tik m 3', 'kleed w', 'tik m 2', 'kop m', 'tik w 0', 'kleed m', 'kop w', 'tik w 3'])
  },
  middelstezaagbek: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Groene kop met een piekerige kuif', v: 'Bruine kop met een piekerige kuif' },
    heel: { m: ['Man', 'Zo ziet hij eruit van de herfst tot het voorjaar.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [215, 235, 330],
    d: [
      {
        n: 'snavel',
        p: [92, 276],
        z: [130, 265, 2.5],
        vak: [[118, 264, 72, 36]],
        t: { m: ['Lange, dunne snavel', 'Met kleine zaagtandjes.'], v: ['Lange, dunne snavel', 'Met kleine zaagtandjes.'] },
        q: { m: 'de lange, dunne snavel', v: 'de lange, dunne snavel' }
      },
      {
        n: 'kuif',
        p: [322, 214],
        z: [290, 220, 2.6],
        vak: [[314, 220, 44, 60]],
        t: { m: ['Piekerige kuif', 'Alsof hij net wakker is.'], v: ['Piekerige kuif', 'Korter dan bij het mannetje.'] },
        q: { m: 'de piekerige kuif', v: 'de piekerige kuif' }
      },
      {
        n: 'band',
        p: [246, 342],
        z: [240, 340, 2.6],
        vak: [[240, 344, 66, 24]],
        t: {
          m: ['Witte halsband', 'Tussen de groene kop en de bruine borst.'],
          v: ['Bruin loopt over in grijs', 'Bij de grote zaagbek is die grens scherp.']
        },
        q: { m: 'de witte halsband' }
      },
      {
        n: 'borst',
        p: [200, 446],
        z: [215, 440, 2.4],
        vak: [[214, 440, 60, 80]],
        t: { m: ['Bruine borst met streepjes', 'Elke streep is kort en donker.'], v: ['Grijze borst', 'Zonder streepjes.'] },
        q: { m: 'de bruine borst met streepjes' }
      },
      {
        n: 'vlek',
        p: [312, 440],
        z: [320, 440, 2.6],
        vak: [[312, 440, 40, 50]],
        t: { m: ['Zwarte vlek met witte ruiten', 'Net een dambord.'], v: ['Grijsbruine zijkant', 'Zonder zwart-witte vlek.'] }
      },
      {
        n: 'rug',
        p: [480, 410],
        z: [460, 410, 2.2],
        vak: [[470, 408, 130, 36]],
        t: { m: ['Zwart met wit', 'In de lucht zie je veel wit in zijn vleugels.'], v: ['Grijze rug', 'Met een wit vlak in de vleugel.'] }
      }
    ],
    les: () => plaatRij('middelstezaagbek', ['tik m 1', 'kleed v', 'tik m 3', 'kop v', 'tik v 0', 'kleed m', 'kop m', 'tik m 2'])
  },
  zwartezeeeend: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Zwarte kop met geel op de snavel', v: 'Lichte wang onder een donkere pet' },
    heel: { m: ['Man', 'Zwart van kop tot staart.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [215, 225, 300],
    d: [
      {
        n: 'snavel',
        p: [118, 276],
        z: [150, 265, 2.7],
        vak: [[142, 264, 56, 40]],
        t: { m: ['Gele vlek op de snavel', 'Met een zwarte bobbel erachter.'], v: ['Donkere snavel', 'Bijna zonder geel.'] },
        q: { m: 'de gele vlek op de snavel' }
      },
      {
        n: 'pet',
        p: [262, 172],
        z: [245, 185, 2.7],
        vak: [[244, 184, 64, 30]],
        t: { m: ['Helemaal zwarte kop', 'Zonder wit, waar je ook kijkt.'], v: ['Donkerbruine pet', 'Die loopt door tot in haar nek.'] }
      },
      {
        n: 'wang',
        p: [238, 284],
        z: [235, 270, 2.7],
        vak: [[236, 272, 50, 40]],
        t: { m: ['Zwarte wang', 'Net zo zwart als de rest.'], v: ['Lichte wang', 'Die zie je van heel ver.'] },
        q: { v: 'de lichte wang' }
      },
      {
        n: 'borst',
        p: [210, 440],
        z: [225, 430, 2.4],
        vak: [[220, 430, 70, 90]],
        t: { m: ['Zwarte borst', 'Hij heeft geen vlekje wit.'], v: ['Donkerbruine borst', 'Egaal, zonder streepjes.'] }
      },
      {
        n: 'rug',
        p: [450, 404],
        z: [440, 410, 2.2],
        vak: [[440, 404, 140, 40]],
        t: { m: ['Glanzend zwarte rug', 'Ook in de lucht zie je geen wit.'], v: ['Donkerbruine rug', 'Met iets lichtere randjes.'] }
      },
      {
        n: 'staart',
        p: [728, 428],
        z: [700, 430, 2.6],
        vak: [[720, 430, 44, 24]],
        t: { m: ['Spitse staart', 'Die steekt hij vaak omhoog.'], v: ['Spitse staart', 'Die steekt zij vaak omhoog.'] }
      }
    ],
    les: () => plaatRij('zwartezeeeend', ['tik m 0', 'kleed v', 'tik v 2', 'kop v', 'tik m 5', 'kleed m', 'kop m', 'tik v 1'])
  },
  kleinezilverreiger: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte snavel en twee lange nekveren', w: 'Zwarte snavel zonder nekveren' },
    heel: { m: ['Zomerkleed', 'Met sierveren op nek en rug.'], w: ['Winterkleed', 'Zonder sierveren.'] },
    uit: [180, 140, 300],
    d: [
      {
        n: 'snavel',
        p: [104, 98],
        z: [130, 92, 2.6],
        vak: [[120, 92, 74, 24]],
        t: {
          m: ['Lange, zwarte snavel', 'Bij de grote zilverreiger is hij vaak geel.'],
          w: ['Lange, zwarte snavel', 'Bij de grote zilverreiger is hij geel.']
        },
        q: { m: 'de lange, zwarte snavel', w: 'de lange, zwarte snavel' }
      },
      {
        n: 'nekveer',
        p: [302, 168],
        z: [270, 140, 2.5],
        vak: [[290, 150, 40, 60]],
        t: { m: ['Twee lange nekveren', 'Zo lang als een pen.'], w: ['Glad achterhoofd', 'De lange veren zijn uitgevallen.'] },
        q: { m: 'de twee lange nekveren' },
        bij: { w: { p: [250, 96] } }
      },
      {
        n: 'hals',
        p: [220, 250],
        z: [230, 240, 2.4],
        vak: [[224, 240, 34, 90]],
        t: { m: ['Slanke, witte hals', 'Die schiet razendsnel naar voren.'], w: ['Slanke, witte hals', 'Die schiet razendsnel naar voren.'] }
      },
      {
        n: 'vleugel',
        p: [410, 384],
        z: [410, 380, 2.2],
        vak: [[400, 384, 110, 60]],
        t: { m: ['Spierwitte vleugel', 'Zonder één zwarte veer.'], w: ['Spierwitte vleugel', 'Zonder één zwarte veer.'] }
      },
      {
        n: 'rug',
        p: [576, 440],
        z: [560, 430, 2.4],
        vak: [[580, 450, 60, 80]],
        t: { m: ['Rafelige sierveren', 'Vroeger zaten ze op hoeden.'], w: ['Gladde rug', 'Sierveren krijgt hij pas in het voorjaar.'] },
        q: { m: 'de rafelige sierveren' },
        bij: { w: { p: [520, 380] } }
      },
      {
        n: 'tenen',
        p: [386, 728],
        z: [420, 710, 2.4],
        vak: [[420, 724, 110, 36]],
        t: { m: ['Knalgele tenen', 'Net of hij sokjes draagt.'], w: ['Gele tenen', 'Onder water zie je ze niet, in de lucht wel.'] },
        q: { m: 'de knalgele tenen', w: 'de gele tenen' }
      }
    ],
    les: () => plaatRij('kleinezilverreiger', ['tik m 5', 'kleed w', 'tik m 1', 'kop w', 'tik w 0', 'kleed m', 'kop m', 'tik m 4'])
  },
  koereiger: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Oranje pet en een oranje snavel', w: 'Witte kop met een gele snavel' },
    heel: { m: ['Zomerkleed', 'Oranje op kop, borst en rug.'], w: ['Winterkleed', 'Bijna helemaal wit.'] },
    uit: [215, 190, 330],
    d: [
      {
        n: 'snavel',
        p: [112, 170],
        z: [140, 162, 2.6],
        vak: [[130, 164, 56, 28]],
        t: { m: ['Korte, oranje snavel', 'Stevig genoeg voor sprinkhanen.'], w: ['Korte, gele snavel', 'Bij de kleine zilverreiger is hij zwart.'] },
        q: { m: 'de korte, oranje snavel', w: 'de korte, gele snavel' }
      },
      {
        n: 'pet',
        p: [262, 134],
        z: [245, 145, 2.6],
        vak: [[240, 132, 50, 28]],
        t: { m: ['Oranje pet', 'Alleen in het voorjaar en de zomer.'], w: ['Bijna witte pet', 'Soms met een beetje beige.'] },
        q: { m: 'de oranje pet' }
      },
      {
        n: 'borst',
        p: [240, 360],
        z: [250, 350, 2.4],
        vak: [[250, 360, 50, 70]],
        t: { m: ['Oranje borst', 'Met lange, losse veren.'], w: ['Witte borst', 'Het oranje is verdwenen.'] }
      },
      {
        n: 'rug',
        p: [476, 318],
        z: [450, 320, 2.2],
        vak: [[460, 320, 100, 60]],
        t: { m: ['Oranje sierveren op de rug', 'Alsof hij een sjaal om heeft.'], w: ['Witte rug', 'Van ver net een witte stip bij een koe.'] },
        q: { m: 'de oranje sierveren op de rug' }
      },
      {
        n: 'vleugel',
        p: [416, 412],
        z: [410, 400, 2.2],
        vak: [[410, 410, 110, 40]],
        t: { m: ['Witte vleugel', 'Helemaal wit, zonder zwart.'], w: ['Witte vleugel', 'Helemaal wit, zonder zwart.'] }
      },
      {
        n: 'poten',
        p: [408, 610],
        z: [430, 620, 2.1],
        vak: [[430, 620, 70, 120]],
        t: {
          m: ['Vrij korte poten', 'Gemaakt voor gras, niet voor diep water.'],
          w: ['Vrij korte poten', 'Gemaakt voor gras, niet voor diep water.']
        }
      }
    ],
    les: () => plaatRij('koereiger', ['tik m 1', 'kleed w', 'tik m 3', 'kop w', 'tik w 0', 'kleed m', 'kop m', 'tik m 2'])
  },
  kwak: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte pet en een rood oog', j: 'Bruine kop met een oranje oog' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Na een paar jaar wordt hij zwart met grijs.'] },
    uit: [215, 190, 330],
    d: [
      {
        n: 'snavel',
        p: [92, 186],
        z: [130, 170, 2.6],
        vak: [[116, 172, 60, 30]],
        t: { m: ['Dikke, zwarte snavel', 'Korter dan bij een blauwe reiger.'], j: ['Dikke, groenige snavel', 'Met een donkere punt.'] }
      },
      {
        n: 'oog',
        p: [186, 146],
        z: [195, 150, 3],
        vak: [[186, 146, 24, 24]],
        t: { m: ['Rood oog', 'Groot, om in het donker te zien.'], j: ['Oranje oog', 'Later wordt het rood.'] },
        q: { m: 'het rode oog', j: 'het oranje oog' }
      },
      {
        n: 'nekveer',
        p: [318, 212],
        z: [300, 190, 2.5],
        vak: [[312, 200, 40, 80]],
        t: { m: ['Lange, witte nekveren', 'Die hangen over zijn zwarte rug.'], j: ['Bruine nek', 'Nog zonder witte veren.'] },
        q: { m: 'de lange, witte nekveren' }
      },
      {
        n: 'borst',
        p: [246, 344],
        z: [250, 340, 2.4],
        vak: [[250, 340, 50, 90]],
        t: { m: ['Lichtgrijze borst', 'Egaal, zonder strepen.'], j: ['Borst vol bruine strepen', 'Zo valt hij niet op tussen de takken.'] },
        q: { j: 'de borst vol bruine strepen' }
      },
      {
        n: 'rug',
        p: [470, 340],
        z: [450, 340, 2.2],
        vak: [[450, 330, 110, 60]],
        t: { m: ['Zwarte rug', 'Met een groenblauwe glans.'], j: ['Rug met lichte druppels', 'Alsof hij in de regen stond.'] },
        q: { m: 'de zwarte rug', j: 'de rug met lichte druppels' }
      },
      {
        n: 'poten',
        p: [404, 606],
        z: [430, 620, 2.1],
        vak: [[430, 620, 70, 120]],
        t: { m: ['Gele poten', 'In het voorjaar worden ze even roze.'], j: ['Groengele poten', 'Later worden ze geler.'] }
      }
    ],
    les: () => plaatRij('kwak', ['tik m 1', 'kleed j', 'tik m 4', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik j 4'])
  },
  woudaap: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Zwarte pet en een gladde hals', v: 'Donkere pet en een hals met strepen' },
    heel: { m: ['Man', 'Zwart en beige.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [205, 190, 330],
    d: [
      {
        n: 'snavel',
        p: [104, 170],
        z: [130, 160, 2.6],
        vak: [[118, 162, 70, 24]],
        t: { m: ['Spitse, gele snavel', 'Als een dolkje voor kleine visjes.'], v: ['Spitse, gele snavel', 'Als een dolkje voor kleine visjes.'] }
      },
      {
        n: 'pet',
        p: [262, 124],
        z: [245, 140, 2.6],
        vak: [[240, 126, 56, 26]],
        t: { m: ['Zwarte pet', 'Met een groene glans.'], v: ['Donkerbruine pet', 'Minder zwart dan bij het mannetje.'] }
      },
      {
        n: 'hals',
        p: [226, 272],
        z: [230, 260, 2.4],
        vak: [[230, 270, 40, 90]],
        t: { m: ['Beige hals', 'Bijna zonder strepen.'], v: ['Hals met bruine strepen', 'Net schaduwen tussen het riet.'] },
        q: { m: 'de gladde, beige hals', v: 'de hals met bruine strepen' }
      },
      {
        n: 'rug',
        p: [482, 322],
        z: [460, 320, 2.2],
        vak: [[460, 310, 110, 60]],
        t: { m: ['Zwarte rug', 'Glimmend als een lakschoen.'], v: ['Bruine rug', 'Met lichte randjes.'] },
        q: { m: 'de zwarte rug', v: 'de bruine rug' }
      },
      {
        n: 'veld',
        p: [360, 356],
        z: [360, 350, 2.6],
        vak: [[360, 352, 60, 40]],
        t: {
          m: ['Licht vlak in de vleugel', 'In de lucht valt dat meteen op.'],
          v: ['Beige vlak in de vleugel', 'Iets doffer dan bij het mannetje.']
        },
        q: { m: 'het lichte vlak in de vleugel' }
      },
      {
        n: 'poten',
        p: [406, 606],
        z: [430, 620, 2.1],
        vak: [[430, 620, 70, 120]],
        t: { m: ['Groengele poten', 'Met lange tenen om riet vast te pakken.'], v: ['Groengele poten', 'Met lange tenen om riet vast te pakken.'] }
      }
    ],
    les: () => plaatRij('woudaap', ['tik m 4', 'kleed v', 'tik m 3', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 5'])
  },
  zwarteooievaar: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte kop met een rode snavel', j: 'Bruine kop met een grijsgroene snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Vooral jonge vogels trekken hier langs.'] },
    uit: [185, 150, 330],
    d: [
      {
        n: 'snavel',
        p: [112, 154],
        z: [150, 135, 2.4],
        vak: [[130, 140, 96, 44]],
        t: { m: ['Lange, rode snavel', 'Recht en sterk.'], j: ['Grijsgroene snavel', 'Later wordt hij rood.'] },
        q: { m: 'de lange, rode snavel', j: 'de grijsgroene snavel' }
      },
      {
        n: 'oog',
        p: [234, 97],
        z: [225, 105, 3],
        vak: [[234, 97, 26, 26]],
        t: { m: ['Rode ring om het oog', 'Kale huid, geen veren.'], j: ['Grijze ring om het oog', 'Die kleurt later rood.'] }
      },
      {
        n: 'hals',
        p: [254, 236],
        z: [256, 230, 2.4],
        vak: [[254, 220, 34, 80]],
        t: { m: ['Zwarte hals met groene glans', 'In de zon ook paars.'], j: ['Donkerbruine hals', 'Nog zonder veel glans.'] },
        q: { m: 'de glanzende, zwarte hals' }
      },
      {
        n: 'buik',
        p: [330, 404],
        z: [340, 400, 2.4],
        vak: [[340, 410, 80, 40]],
        t: { m: ['Witte buik', 'Van onderen zie je die in de lucht.'], j: ['Witte buik', 'Van onderen zie je die in de lucht.'] },
        q: { m: 'de witte buik', j: 'de witte buik' }
      },
      {
        n: 'vleugel',
        p: [500, 330],
        z: [480, 330, 2.2],
        vak: [[480, 330, 110, 70]],
        t: { m: ['Zwarte vleugels', 'De gewone ooievaar heeft daar wit.'], j: ['Bruinzwarte vleugels', 'De gewone ooievaar heeft daar wit.'] }
      },
      {
        n: 'poten',
        p: [406, 600],
        z: [430, 610, 2.1],
        vak: [[430, 610, 70, 130]],
        t: { m: ['Knalrode poten', 'Net zo rood als zijn snavel.'], j: ['Grijsgroene poten', 'Later worden ze rood.'] }
      }
    ],
    les: () => plaatRij('zwarteooievaar', ['tik m 0', 'kleed j', 'tik m 2', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 3'])
  },
  braamsluiper: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijze kop met een donker masker', j: 'Bruingrijze kop met een zacht masker' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Iets bruiner dan zijn ouders.'] },
    uit: [205, 155, 290],
    d: [
      {
        n: 'snavel',
        p: [110, 166],
        z: [145, 162, 3],
        vak: [[122, 164, 44, 22]],
        t: { m: ['Donkere, spitse snavel', 'Handig voor rupsen en luizen.'], j: ['Donkere, spitse snavel', 'Handig voor rupsen en luizen.'] }
      },
      {
        n: 'masker',
        p: [232, 178],
        z: [220, 165, 2.9],
        vak: [[222, 174, 46, 28]],
        t: { m: ['Donker masker', 'Alsof hij door het roet liep.'], j: ['Zacht masker', 'Later wordt het donkerder.'] },
        q: { m: 'het donkere masker', j: 'het zachte masker' }
      },
      {
        n: 'keel',
        p: [162, 264],
        z: [175, 250, 2.6],
        vak: [[172, 240, 46, 46]],
        t: { m: ['Spierwitte keel', 'Vooral als hij zingt valt die op.'], j: ['Spierwitte keel', 'Net zo wit als bij zijn ouders.'] },
        q: { m: 'de spierwitte keel' }
      },
      {
        n: 'vleugel',
        p: [344, 330],
        z: [350, 330, 2.1],
        vak: [[344, 330, 82, 86]],
        t: { m: ['Grijsbruine vleugel', 'Bij de grasmus is die roestbruin.'], j: ['Grijsbruine vleugel', 'Bij de grasmus is die roestbruin.'] },
        q: { m: 'de grijsbruine vleugel' }
      },
      {
        n: 'staart',
        p: [596, 604],
        z: [580, 590, 2.3],
        vak: [[580, 590, 80, 78]],
        t: {
          m: ['Donkere staart met witte randen', 'Heel smal, je moet goed kijken.'],
          j: ['Donkere staart met witte randen', 'Heel smal, je moet goed kijken.']
        }
      },
      {
        n: 'poten',
        p: [276, 552],
        z: [280, 560, 2.5],
        vak: [[286, 552, 70, 60]],
        t: { m: ['Blauwgrijze poten', 'Bij de grasmus zijn ze lichtbruin.'], j: ['Blauwgrijze poten', 'Bij de grasmus zijn ze lichtbruin.'] }
      }
    ],
    les: () => plaatRij('braamsluiper', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik j 5', 'kleed m', 'kop m', 'tik m 2'])
  },
  cettiszanger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruine kop met een grijze wenkbrauw', j: 'Warmbruine kop met een lichte wenkbrauw' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk van kleur.'], j: ['Jonge vogel', 'Iets warmer bruin.'] },
    uit: [205, 155, 290],
    d: [
      {
        n: 'snavel',
        p: [112, 166],
        z: [145, 162, 3],
        vak: [[124, 166, 42, 22]],
        t: { m: ['Dunne, spitse snavel', 'Voor insecten en spinnen.'], j: ['Dunne, spitse snavel', 'Voor insecten en spinnen.'] }
      },
      {
        n: 'brauw',
        p: [226, 128],
        z: [215, 140, 3],
        vak: [[206, 130, 50, 22]],
        t: { m: ['Korte, grijze wenkbrauw', 'De nachtegaal heeft er geen.'], j: ['Korte, lichte wenkbrauw', 'De nachtegaal heeft er geen.'] },
        q: { m: 'de korte, grijze wenkbrauw', j: 'de korte, lichte wenkbrauw' }
      },
      {
        n: 'borst',
        p: [180, 316],
        z: [195, 310, 2.3],
        vak: [[190, 310, 58, 90]],
        t: { m: ['Lichtgrijze borst', 'Zonder strepen of vlekken.'], j: ['Lichtgrijze borst', 'Zonder strepen of vlekken.'] }
      },
      {
        n: 'rug',
        p: [370, 276],
        z: [365, 290, 2.1],
        vak: [[366, 290, 80, 90]],
        t: { m: ['Kastanjebruine rug', 'Egaal, zonder strepen.'], j: ['Warmbruine rug', 'Iets lichter dan bij zijn ouders.'] },
        q: { m: 'de kastanjebruine rug' }
      },
      {
        n: 'staart',
        p: [584, 596],
        z: [570, 585, 2.2],
        vak: [[570, 586, 84, 80]],
        t: { m: ['Brede, ronde staart', 'Die wipt vaak even omhoog.'], j: ['Brede, ronde staart', 'Die wipt vaak even omhoog.'] },
        q: { m: 'de brede, ronde staart', j: 'de brede, ronde staart' }
      },
      {
        n: 'poten',
        p: [276, 552],
        z: [280, 560, 2.5],
        vak: [[286, 552, 70, 60]],
        t: {
          m: ['Sterke, lichtbruine poten', 'Hij kruipt vooral laag door de struiken.'],
          j: ['Sterke, lichtbruine poten', 'Hij kruipt vooral laag door de struiken.']
        }
      }
    ],
    les: () => plaatRij('cettiszanger', ['tik m 1', 'kleed j', 'tik m 4', 'kop m', 'tik j 1', 'kleed m', 'kop j', 'tik m 3'])
  },
  graszanger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zandkleurig gezicht met een gestreepte pet', j: 'Geelachtig gezicht met een gestreepte pet' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn bijna gelijk.'], j: ['Jonge vogel', 'Iets geler van onderen.'] },
    uit: [205, 160, 290],
    d: [
      {
        n: 'snavel',
        p: [104, 166],
        z: [140, 164, 3],
        vak: [[118, 164, 46, 22]],
        t: { m: ['Dunne snavel', 'Een beetje gebogen.'], j: ['Dunne snavel', 'Een beetje gebogen.'] }
      },
      {
        n: 'pet',
        p: [230, 112],
        z: [220, 130, 2.9],
        vak: [[216, 116, 60, 34]],
        t: { m: ['Gestreepte pet', 'Zwart met zandkleur.'], j: ['Gestreepte pet', 'Zwart met zandkleur.'] },
        q: { m: 'de gestreepte pet' }
      },
      {
        n: 'borst',
        p: [176, 320],
        z: [190, 310, 2.3],
        vak: [[186, 310, 58, 90]],
        t: { m: ['Beige borst zonder strepen', 'Zacht als zand.'], j: ['Gelige borst zonder strepen', 'Zacht als zand.'] }
      },
      {
        n: 'rug',
        p: [366, 268],
        z: [360, 280, 2.2],
        vak: [[366, 276, 72, 80]],
        t: {
          m: ['Zwarte strepen op de rug', 'Net droog gras met schaduw ertussen.'],
          j: ['Zwarte strepen op de rug', 'Net droog gras met schaduw ertussen.']
        },
        q: { m: 'de zwarte strepen op de rug', j: 'de zwarte strepen op de rug' }
      },
      {
        n: 'staart',
        p: [566, 582],
        z: [555, 570, 2.6],
        vak: [[556, 570, 60, 60]],
        t: {
          m: ['Kort staartje met witte puntjes', 'Hij spreidt het uit als een waaier.'],
          j: ['Kort staartje met witte puntjes', 'Hij spreidt het uit als een waaier.']
        },
        q: { m: 'het korte staartje met witte puntjes', j: 'het korte staartje met witte puntjes' }
      },
      {
        n: 'poten',
        p: [276, 552],
        z: [280, 560, 2.5],
        vak: [[286, 552, 70, 60]],
        t: { m: ['Roze pootjes', 'Daarmee klimt hij in grassprieten.'], j: ['Roze pootjes', 'Daarmee klimt hij in grassprieten.'] }
      }
    ],
    les: () => plaatRij('graszanger', ['tik m 4', 'kleed j', 'tik m 3', 'kop j', 'tik j 4', 'kleed m', 'kop m', 'tik m 1'])
  },
  buidelmees: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijze kop met een zwart masker', j: 'Beige kop zonder masker' },
    heel: { m: ['Volwassen', 'Het mannetje heeft het breedste masker.'], j: ['Jonge vogel', 'Het masker komt later.'] },
    uit: [205, 155, 290],
    d: [
      {
        n: 'snavel',
        p: [106, 168],
        z: [140, 166, 3.1],
        vak: [[122, 166, 40, 20]],
        t: { m: ['Spits snaveltje', 'Daarmee weeft hij zijn nest.'], j: ['Spits snaveltje', 'Daarmee zoekt hij spinnetjes.'] }
      },
      {
        n: 'masker',
        p: [222, 158],
        z: [210, 155, 2.9],
        vak: [[212, 156, 50, 34]],
        t: { m: ['Zwart masker', 'Net een kleine bandiet.'], j: ['Nog geen masker', 'Na de rui wordt het zwart.'] },
        q: { m: 'het zwarte masker' }
      },
      {
        n: 'borst',
        p: [182, 340],
        z: [195, 330, 2.3],
        vak: [[190, 320, 58, 90]],
        t: { m: ['Roestige vlekjes op de borst', 'Alsof er thee op gespat is.'], j: ['Beige borst', 'Zonder vlekjes.'] },
        q: { m: 'de roestige vlekjes op de borst' }
      },
      {
        n: 'rug',
        p: [322, 238],
        z: [330, 250, 2.4],
        vak: [[330, 246, 70, 60]],
        t: { m: ['Kastanjebruine rug', 'Een mooi verschil met de grijze kop.'], j: ['Lichtbruine rug', 'Later wordt die kastanjebruin.'] },
        q: { m: 'de kastanjebruine rug', j: 'de lichtbruine rug' }
      },
      {
        n: 'vleugel',
        p: [384, 378],
        z: [380, 370, 2.2],
        vak: [[380, 370, 70, 80]],
        t: {
          m: ['Donkere vleugel met lichte randen', 'Elke veer heeft een beige lijntje.'],
          j: ['Donkere vleugel met lichte randen', 'Elke veer heeft een beige lijntje.']
        }
      },
      {
        n: 'staart',
        p: [590, 608],
        z: [575, 595, 2.4],
        vak: [[576, 592, 76, 72]],
        t: { m: ['Korte, gevorkte staart', 'Bij de baardman is hij heel lang.'], j: ['Korte, gevorkte staart', 'Bij de baardman is hij heel lang.'] }
      }
    ],
    les: () => plaatRij('buidelmees', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 2'])
  },
  kanarie: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Geel gezicht met een stomp snaveltje', v: 'Vaalgeel gezicht met streepjes' },
    heel: { m: ['Man', 'Op zijn geelst in het voorjaar.'], v: ['Vrouw', 'Minder geel en meer strepen.'] },
    uit: [205, 155, 290],
    d: [
      {
        n: 'snavel',
        p: [122, 168],
        z: [150, 164, 3.2],
        vak: [[132, 166, 34, 22]],
        t: { m: ['Heel klein, stomp snaveltje', 'Bijna geen snavel te noemen.'], v: ['Heel klein, stomp snaveltje', 'Bijna geen snavel te noemen.'] },
        q: { m: 'het kleine, stompe snaveltje', v: 'het kleine, stompe snaveltje' }
      },
      {
        n: 'kop',
        p: [232, 112],
        z: [220, 130, 2.9],
        vak: [[220, 120, 60, 40]],
        t: { m: ['Geelgroene kop', 'Met een knalgeel voorhoofd.'], v: ['Grijsgroene kop', 'Met veel fijne streepjes.'] }
      },
      {
        n: 'borst',
        p: [174, 264],
        z: [190, 255, 2.5],
        vak: [[186, 254, 54, 64]],
        t: { m: ['Knalgele borst', 'Zonder strepen in het midden.'], v: ['Vaalgele borst', 'Met donkere streepjes.'] },
        q: { m: 'de knalgele borst', v: 'de vaalgele borst met streepjes' }
      },
      {
        n: 'flank',
        p: [232, 430],
        z: [240, 425, 2.3],
        vak: [[240, 424, 84, 56]],
        t: { m: ['Donkere strepen opzij', 'Op een lichte buik.'], v: ['Donkere strepen opzij', 'Van haar keel tot haar buik.'] }
      },
      {
        n: 'vleugel',
        p: [344, 322],
        z: [350, 330, 2.1],
        vak: [[344, 330, 82, 86]],
        t: { m: ['Vleugel zonder geel', 'De sijs heeft hier een gele streep.'], v: ['Vleugel zonder geel', 'De sijs heeft hier een gele streep.'] }
      },
      {
        n: 'stuit',
        p: [478, 470],
        z: [470, 460, 2.8],
        vak: [[476, 466, 40, 34]],
        t: { m: ['Gele stuit', 'Die zie je als hij wegvliegt.'], v: ['Lichtgele stuit', 'Die zie je als zij wegvliegt.'] },
        q: { m: 'de gele stuit', v: 'de lichtgele stuit' }
      }
    ],
    les: () => plaatRij('kanarie', ['tik m 0', 'kleed v', 'tik m 5', 'kop v', 'tik v 0', 'kleed m', 'kop m', 'tik m 2'])
  },
  sneeuwgors: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Bijna witte kop met een kaneelbruine wang', v: 'Beige kop met een kaneelbruine wang' },
    heel: { m: ['Man', 'Zo ziet hij eruit in de winter.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [205, 170, 300],
    d: [
      {
        n: 'snavel',
        p: [112, 180],
        z: [145, 175, 3],
        vak: [[126, 178, 44, 26]],
        t: { m: ['Gele snavel', 'Met een donker puntje.'], v: ['Gele snavel', 'Met een donker puntje.'] },
        q: { m: 'de gele snavel', v: 'de gele snavel' }
      },
      {
        n: 'pet',
        p: [226, 106],
        z: [215, 130, 2.8],
        vak: [[218, 112, 62, 34]],
        t: { m: ['Kaneelbruine pet', 'In de zomer wordt die sneeuwwit.'], v: ['Bruine pet', 'Donkerder dan bij het mannetje.'] }
      },
      {
        n: 'borst',
        p: [176, 296],
        z: [190, 290, 2.4],
        vak: [[186, 296, 46, 46]],
        t: { m: ['Kaneelbruine vlek op de borst', 'Daaronder is hij wit.'], v: ['Kaneelbruine vlek op de borst', 'Daaronder is zij wit.'] }
      },
      {
        n: 'vleugel',
        p: [320, 350],
        z: [330, 350, 2.1],
        vak: [[324, 350, 80, 90]],
        t: { m: ['Grote witte vlakken', 'In de lucht flitsen die als sneeuw.'], v: ['Donkere vleugel met wit', 'Minder wit dan bij het mannetje.'] },
        q: { m: 'de grote witte vlakken in de vleugel' }
      },
      {
        n: 'staart',
        p: [606, 612],
        z: [590, 600, 2.3],
        vak: [[590, 596, 80, 76]],
        t: {
          m: ['Zwarte staart met witte randen', 'Goed te zien als hij opvliegt.'],
          v: ['Zwarte staart met witte randen', 'Goed te zien als zij opvliegt.']
        }
      },
      {
        n: 'poten',
        p: [280, 560],
        z: [280, 570, 2.5],
        vak: [[286, 562, 70, 66]],
        t: { m: ['Zwarte pootjes', 'Daarmee rent hij over het strand.'], v: ['Zwarte pootjes', 'Daarmee rent zij over het strand.'] }
      }
    ],
    les: () => plaatRij('sneeuwgors', ['tik m 3', 'kleed v', 'tik m 0', 'kop v', 'tik v 3', 'kleed m', 'kop m', 'tik m 2'])
  },
  strandleeuwerik: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Knalgeel gezicht met een zwart masker', v: 'Lichtgeel gezicht met een grijs masker' },
    heel: { m: ['Man', 'In het voorjaar op zijn mooist.'], v: ['Vrouw', 'Zo ziet een wintervogel er ook uit.'] },
    uit: [205, 170, 300],
    d: [
      {
        n: 'hoorn',
        p: [262, 100],
        z: [245, 115, 3],
        vak: [[252, 106, 34, 26]],
        t: { m: ['Twee zwarte hoorntjes', 'Het zijn gewoon veertjes.'], v: ['Bijna geen hoorntjes', 'Die zijn vooral voor het mannetje.'] },
        q: { m: 'de twee zwarte hoorntjes' }
      },
      {
        n: 'masker',
        p: [216, 196],
        z: [205, 175, 2.9],
        vak: [[206, 178, 40, 46]],
        t: { m: ['Zwart masker op geel', 'Van zijn snavel tot over zijn wang.'], v: ['Donkergrijs masker', 'Op een lichtgeel gezicht.'] },
        q: { m: 'het zwarte masker' }
      },
      {
        n: 'bef',
        p: [180, 288],
        z: [190, 275, 2.6],
        vak: [[190, 276, 54, 34]],
        t: { m: ['Zwarte bef', 'Als een slabbetje.'], v: ['Donkere bef', 'Iets smaller en grijzer.'] },
        q: { m: 'de zwarte bef', v: 'de donkere bef' }
      },
      {
        n: 'buik',
        p: [236, 420],
        z: [240, 410, 2.2],
        vak: [[236, 416, 80, 70]],
        t: { m: ['Witte buik', 'Zonder strepen.'], v: ['Witte buik', 'Zonder strepen.'] }
      },
      {
        n: 'rug',
        p: [356, 320],
        z: [360, 320, 2.1],
        vak: [[356, 326, 80, 84]],
        t: { m: ['Bruine rug', 'Zittend tussen het zand valt hij weg.'], v: ['Bruine rug', 'Zittend tussen het zand valt zij weg.'] }
      },
      {
        n: 'staart',
        p: [614, 626],
        z: [600, 610, 2.3],
        vak: [[600, 610, 80, 76]],
        t: {
          m: ['Donkere staart met witte randen', 'Net als bij de veldleeuwerik.'],
          v: ['Donkere staart met witte randen', 'Net als bij de veldleeuwerik.']
        }
      }
    ],
    les: () => plaatRij('strandleeuwerik', ['tik m 1', 'kleed v', 'tik m 0', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 2'])
  },
  frater: {
    kl: { m: 'Winter', w: 'Zomer' },
    kop: { m: 'Oranjebruine keel en een gele snavel', w: 'Bruine kop met een grijze snavel' },
    heel: { m: ['Winterkleed', 'Zo zie je hem bij ons.'], w: ['Zomerkleed', 'Zo ziet hij eruit in Noorwegen.'] },
    uit: [205, 170, 300],
    d: [
      {
        n: 'snavel',
        p: [112, 180],
        z: [145, 175, 3],
        vak: [[126, 178, 44, 26]],
        t: { m: ['Korte, gele snavel', 'Alleen in de winter geel.'], w: ['Korte, grijze snavel', 'In de herfst wordt hij geel.'] },
        q: { m: 'de korte, gele snavel', w: 'de korte, grijze snavel' }
      },
      {
        n: 'keel',
        p: [210, 220],
        z: [205, 215, 2.7],
        vak: [[200, 214, 62, 50]],
        t: { m: ['Oranjebruine keel', 'Daaronder beginnen de strepen.'], w: ['Oranjebruine keel', 'Iets doffer dan in de winter.'] },
        q: { m: 'de oranjebruine keel' }
      },
      {
        n: 'borst',
        p: [196, 384],
        z: [210, 380, 2.3],
        vak: [[206, 384, 62, 84]],
        t: {
          m: ['Bruine strepen op de borst', 'Bij de kneu zijn ze veel fijner.'],
          w: ['Bruine strepen op de borst', 'Bij de kneu zijn ze veel fijner.']
        }
      },
      {
        n: 'vleugel',
        p: [340, 326],
        z: [345, 330, 2.1],
        vak: [[340, 330, 80, 84]],
        t: {
          m: ['Bruine vleugel met een lichte streep', 'Die streep loopt dwars over de vleugel.'],
          w: ['Bruine vleugel met een lichte streep', 'Die streep loopt dwars over de vleugel.']
        }
      },
      {
        n: 'stuit',
        p: [478, 470],
        z: [470, 460, 2.8],
        vak: [[476, 470, 40, 34]],
        t: { m: ['Roze stuit', 'Alleen het mannetje heeft die.'], w: ['Roze stuit', 'Alleen het mannetje heeft die.'] },
        q: { m: 'de roze stuit', w: 'de roze stuit' }
      },
      {
        n: 'staart',
        p: [606, 624],
        z: [590, 600, 2.3],
        vak: [[590, 604, 80, 76]],
        t: { m: ['Lange, gevorkte staart', 'Met witte randjes.'], w: ['Lange, gevorkte staart', 'Met witte randjes.'] }
      }
    ],
    les: () => plaatRij('frater', ['tik m 1', 'kleed w', 'tik m 0', 'kop w', 'tik w 0', 'kleed m', 'kop m', 'tik m 4'])
  },
  oeverpieper: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Grijze kop zonder strepen op de keel', w: 'Olijfbruine kop met een baardstreepje' },
    heel: { m: ['Zomerkleed', 'Grijs met een roze waas.'], w: ['Winterkleed', 'Zo zie je hem op onze dijken.'] },
    uit: [205, 170, 300],
    d: [
      {
        n: 'snavel',
        p: [110, 178],
        z: [145, 172, 3],
        vak: [[124, 176, 44, 22]],
        t: { m: ['Donkere snavel', 'Dun, voor diertjes tussen de stenen.'], w: ['Donkere snavel', 'Dun, voor diertjes tussen de stenen.'] }
      },
      {
        n: 'kop',
        p: [230, 112],
        z: [220, 130, 2.8],
        vak: [[222, 120, 62, 40]],
        t: { m: ['Grijze kop', 'In de winter wordt die bruiner.'], w: ['Olijfbruine kop', 'Met een licht ringetje om het oog.'] }
      },
      {
        n: 'borst',
        p: [184, 306],
        z: [195, 300, 2.3],
        vak: [[196, 310, 58, 96]],
        t: {
          m: ['Roze waas op de borst', 'Alleen in het voorjaar en de zomer.'],
          w: ['Borst met vlekkerige strepen', 'Alsof de inkt is uitgelopen.']
        },
        q: { m: 'het roze waas op de borst', w: 'de vlekkerige strepen op de borst' }
      },
      {
        n: 'vleugel',
        p: [344, 326],
        z: [350, 330, 2.1],
        vak: [[346, 330, 80, 84]],
        t: {
          m: ['Grijsbruine rug en vleugel', 'Op een natte steen zie je hem niet.'],
          w: ['Olijfbruine rug en vleugel', 'Op een natte steen zie je hem niet.']
        }
      },
      {
        n: 'staart',
        p: [620, 632],
        z: [600, 610, 2.3],
        vak: [[604, 616, 80, 76]],
        t: { m: ['Staart met grijze randen', 'Bij de graspieper zijn die wit.'], w: ['Staart met grijze randen', 'Bij de graspieper zijn die wit.'] }
      },
      {
        n: 'poten',
        p: [280, 560],
        z: [280, 570, 2.5],
        vak: [[286, 562, 70, 66]],
        t: { m: ['Donkere poten', 'Bij de graspieper zijn ze roze.'], w: ['Donkere poten', 'Bij de graspieper zijn ze roze.'] },
        q: { m: 'de donkere poten', w: 'de donkere poten' }
      }
    ],
    les: () => plaatRij('oeverpieper', ['tik w 5', 'kleed m', 'tik m 2', 'kop w', 'tik w 2', 'kleed w', 'kop m', 'tik m 5'])
  },
  barmsijs: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Rode pet, zwart kinnetje, roze borst', v: 'Rode pet en een zwart kinnetje' },
    heel: { m: ['Man', 'Hoe ouder, hoe rozer.'], v: ['Vrouw', 'Zonder roze op de borst.'] },
    uit: [205, 160, 290],
    d: [
      {
        n: 'pet',
        p: [196, 98],
        z: [195, 120, 3],
        vak: [[184, 112, 40, 28]],
        t: { m: ['Rode pet', 'Alsof iemand hem gestempeld heeft.'], v: ['Rode pet', 'Even rood als bij het mannetje.'] },
        q: { m: 'de rode pet', v: 'de rode pet' }
      },
      {
        n: 'kin',
        p: [142, 204],
        z: [160, 190, 3.1],
        vak: [[154, 194, 26, 24]],
        t: { m: ['Zwart kinnetje', 'Net een klein baardje.'], v: ['Zwart kinnetje', 'Net een klein baardje.'] },
        q: { m: 'het zwarte kinnetje', v: 'het zwarte kinnetje' }
      },
      {
        n: 'borst',
        p: [190, 304],
        z: [195, 295, 2.4],
        vak: [[194, 290, 56, 66]],
        t: { m: ['Roze borst', 'Alleen bij volwassen mannetjes.'], v: ['Lichte borst', 'Met fijne, donkere streepjes.'] },
        q: { m: 'de roze borst' }
      },
      {
        n: 'streep',
        p: [334, 318],
        z: [330, 315, 2.6],
        vak: [[326, 318, 56, 48]],
        t: { m: ['Witte streep op de vleugel', 'Bij de sijs is die geel.'], v: ['Witte streep op de vleugel', 'Bij de sijs is die geel.'] }
      },
      {
        n: 'flank',
        p: [286, 446],
        z: [290, 440, 2.3],
        vak: [[290, 440, 72, 46]],
        t: { m: ['Donkere strepen opzij', 'Op een sneeuwwitte buik.'], v: ['Donkere strepen opzij', 'Op een sneeuwwitte buik.'] }
      },
      {
        n: 'staart',
        p: [578, 590],
        z: [560, 570, 2.4],
        vak: [[566, 576, 72, 68]],
        t: { m: ['Gevorkte staart', 'Kort, met een duidelijke inkeping.'], v: ['Gevorkte staart', 'Kort, met een duidelijke inkeping.'] }
      }
    ],
    les: () => plaatRij('barmsijs', ['tik m 0', 'kleed v', 'tik m 2', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik m 1'])
  },
  zwartewouw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijzige kop met een geel oog', j: 'Beige kop met een donker oog' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Alsof hij met verf is bespat.'] },
    uit: [285, 180, 300],
    d: [
      {
        n: 'snavel',
        p: [194, 142],
        z: [220, 130, 2.9],
        vak: [[204, 134, 34, 30]],
        t: {
          m: ['Haaksnavel met een gele basis', 'Klein en licht voor een roofvogel.'],
          j: ['Haaksnavel met een gele basis', 'Klein en licht voor een roofvogel.']
        }
      },
      {
        n: 'kop',
        p: [298, 96],
        z: [280, 115, 2.7],
        vak: [[284, 104, 60, 46]],
        t: { m: ['Grijzige kop', 'Lichter dan de rest van zijn lijf.'], j: ['Beige kop', 'Lichter dan de rest van zijn lijf.'] },
        q: { m: 'de grijzige kop' }
      },
      {
        n: 'borst',
        p: [262, 330],
        z: [275, 325, 2.2],
        vak: [[270, 330, 60, 110]],
        t: { m: ['Donkerbruine borst', 'Met smalle, zwarte streepjes.'], j: ['Bruine borst met lichte vlekjes', 'Later worden ze donker.'] },
        q: { m: 'de donkerbruine borst', j: 'de lichte vlekjes op de borst' }
      },
      {
        n: 'vleugel',
        p: [404, 300],
        z: [410, 310, 2],
        vak: [[404, 306, 84, 110]],
        t: { m: ['Donkerbruine vleugel', 'De rode wouw is hier roestrood.'], j: ['Donkerbruine vleugel', 'Elke veer heeft een licht randje.'] }
      },
      {
        n: 'staart',
        p: [620, 640],
        z: [600, 630, 2.3],
        vak: [[596, 624, 84, 86]],
        t: {
          m: ['Ondiepe vork in de staart', 'Bij de rode wouw is hij veel dieper.'],
          j: ['Ondiepe vork in de staart', 'Bij de rode wouw is hij veel dieper.']
        },
        q: { m: 'de ondiepe vork in de staart', j: 'de ondiepe vork in de staart' }
      },
      {
        n: 'poten',
        p: [348, 640],
        z: [370, 630, 2.4],
        vak: [[376, 640, 70, 46]],
        t: { m: ['Gele poten', 'Daarmee pakt hij een vis van het water.'], j: ['Gele poten', 'Daarmee pakt hij een vis van het water.'] }
      }
    ],
    les: () => plaatRij('zwartewouw', ['tik m 4', 'kleed j', 'tik m 1', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 2'])
  },
  grauwekiekendief: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Egaal grijze kop met een geel oog', v: 'Bruine kop met wit rond het oog' },
    heel: { m: ['Man', 'Slank en licht. Zelfs voor een kiekendief.'], v: ['Vrouw', 'Een jonge vogel is van onderen roestbruin.'] },
    uit: [285, 170, 300],
    d: [
      {
        n: 'kop',
        p: [282, 92],
        z: [275, 115, 2.7],
        vak: [[276, 112, 66, 54]],
        t: { m: ['Egaal grijze kop', 'Met een felgeel oog.'], v: ['Witte vlekken rond het oog', 'En een donkere vlek op de wang.'] },
        q: { m: 'de grijze kop', v: 'de witte vlekken rond het oog' }
      },
      {
        n: 'streep',
        p: [290, 388],
        z: [300, 385, 2.2],
        vak: [[300, 390, 66, 86]],
        t: { m: ['Roestbruine strepen', 'Op een witte buik.'], v: ['Roestbruine strepen', 'Op een beige borst en buik.'] },
        q: { m: 'de roestbruine strepen op de buik', v: 'de roestbruine strepen' }
      },
      {
        n: 'band',
        p: [448, 384],
        z: [445, 380, 2.4],
        vak: [[446, 384, 50, 68]],
        t: {
          m: ['Zwarte streep over de vleugel', 'De blauwe kiekendief heeft die niet.'],
          v: ['Bruine vleugel', 'Met een lichte rand aan elke veer.']
        },
        q: { m: 'de zwarte streep over de vleugel' }
      },
      {
        n: 'punt',
        p: [548, 556],
        z: [540, 545, 2.4],
        vak: [[540, 540, 54, 66]],
        t: { m: ['Zwarte vleugelpunten', 'Alsof hij ze in de inkt heeft gedoopt.'], v: ['Lange, donkere vleugels', 'Daarmee zweeft zij heel licht.'] }
      },
      {
        n: 'staart',
        p: [622, 664],
        z: [605, 650, 2.4],
        vak: [[612, 650, 60, 80]],
        t: { m: ['Lange, grijze staart', 'Daarmee stuurt hij boven het graan.'], v: ['Lange, gestreepte staart', 'Met een lichte vlek bovenaan.'] }
      },
      {
        n: 'poten',
        p: [346, 638],
        z: [365, 630, 2.4],
        vak: [[374, 640, 70, 46]],
        t: { m: ['Lange, gele poten', 'Die steekt hij diep in het gras.'], v: ['Lange, gele poten', 'Die steekt zij diep in het gras.'] }
      }
    ],
    les: () => plaatRij('grauwekiekendief', ['tik m 2', 'kleed v', 'tik m 1', 'kop v', 'tik v 0', 'kleed m', 'kop m', 'tik m 3'])
  },
  ruigpootbuizerd: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Lichte kop met bruine streepjes', j: 'Bijna witte kop met een licht oog' },
    heel: { m: ['Volwassen', 'Man en vrouw lijken veel op elkaar.'], j: ['Jonge vogel', 'Deze zie je hier het vaakst.'] },
    uit: [285, 180, 300],
    d: [
      {
        n: 'kop',
        p: [290, 96],
        z: [275, 115, 2.7],
        vak: [[276, 112, 66, 54]],
        t: { m: ['Lichte kop', 'Met fijne, bruine streepjes.'], j: ['Bijna witte kop', 'Met een licht oog.'] },
        q: { m: 'de lichte kop' }
      },
      {
        n: 'vleugel',
        p: [410, 300],
        z: [410, 310, 2],
        vak: [[410, 306, 84, 110]],
        t: { m: ['Donkerbruine vleugel', 'Met lichte randen, als dakpannen.'], j: ['Donkerbruine vleugel', 'Met lichte randen, als dakpannen.'] }
      },
      {
        n: 'buik',
        p: [318, 440],
        z: [325, 435, 2.2],
        vak: [[324, 440, 80, 80]],
        t: { m: ['Donkere buikvlek', 'Bijna zwart. Je ziet hem van heel ver.'], j: ['Donkere buikvlek', 'Nog groter en donkerder dan later.'] },
        q: { m: 'de donkere buikvlek', j: 'de donkere buikvlek' }
      },
      {
        n: 'poten',
        p: [344, 610],
        z: [360, 600, 2.4],
        vak: [[380, 600, 74, 58]],
        t: { m: ['Veren tot op de tenen', 'Net een warme pyjamabroek.'], j: ['Veren tot op de tenen', 'Net een warme pyjamabroek.'] },
        q: { m: 'de veren tot op de tenen', j: 'de veren tot op de tenen' }
      },
      {
        n: 'wit',
        p: [584, 574],
        z: [580, 575, 2.7],
        vak: [[582, 576, 40, 46]],
        t: { m: ['Witte staart', 'Goed te zien als hij wegvliegt.'], j: ['Witte staart', 'Goed te zien als hij wegvliegt.'] }
      },
      {
        n: 'band',
        p: [628, 664],
        z: [610, 645, 2.6],
        vak: [[622, 656, 44, 46]],
        t: { m: ['Zwarte band aan het eind', 'Scherp en smal.'], j: ['Vage, bruine band', 'Breder dan bij een oude vogel.'] },
        q: { m: 'de zwarte band aan de staart', j: 'de vage, bruine band aan de staart' }
      }
    ],
    les: () => plaatRij('ruigpootbuizerd', ['tik m 5', 'kleed j', 'tik m 3', 'kop j', 'tik j 5', 'kleed m', 'kop m', 'tik m 2'])
  },
  smelleken: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Blauwgrijze pet en een oranjebruine nek', v: 'Bruine kop met een lichte keel' },
    heel: { m: ['Man', 'Niet groter dan een grote lijster.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [285, 170, 300],
    d: [
      {
        n: 'snavel',
        p: [206, 144],
        z: [225, 140, 3],
        vak: [[216, 136, 30, 30]],
        t: { m: ['Korte haaksnavel', 'Met een tandje, zoals elke valk.'], v: ['Korte haaksnavel', 'Met een tandje, zoals elke valk.'] }
      },
      {
        n: 'pet',
        p: [290, 84],
        z: [275, 105, 2.8],
        vak: [[276, 94, 52, 28]],
        t: { m: ['Blauwgrijze pet', 'Met donkere streepjes.'], v: ['Bruine pet', 'Met donkere streepjes.'] },
        q: { m: 'de blauwgrijze pet' }
      },
      {
        n: 'borst',
        p: [272, 350],
        z: [280, 345, 2.2],
        vak: [[276, 340, 60, 110]],
        t: { m: ['Oranjebruine borst', 'Met lange, fijne streepjes.'], v: ['Lichte borst met grove strepen', 'Vlekkeriger dan bij het mannetje.'] },
        q: { m: 'de oranjebruine borst' }
      },
      {
        n: 'rug',
        p: [404, 280],
        z: [410, 300, 2],
        vak: [[404, 290, 80, 110]],
        t: { m: ['Blauwgrijze rug', 'Bij de torenvalk is die roodbruin.'], v: ['Donkerbruine rug', 'Zonder rood, anders dan de torenvalk.'] },
        q: { m: 'de blauwgrijze rug', v: 'de donkerbruine rug' }
      },
      {
        n: 'staart',
        p: [610, 672],
        z: [590, 655, 2.6],
        vak: [[598, 658, 52, 54]],
        t: { m: ['Zwarte band aan de staart', 'Met een smal wit randje.'], v: ['Donkere staart met lichte banden', 'Zo herken je haar zittend.'] },
        q: { m: 'de zwarte band aan de staart', v: 'de lichte banden op de staart' }
      },
      {
        n: 'poten',
        p: [346, 620],
        z: [360, 610, 2.5],
        vak: [[370, 620, 60, 46]],
        t: { m: ['Gele poten', 'Daarmee grijpt hij een vogel in de lucht.'], v: ['Gele poten', 'Daarmee grijpt zij een vogel in de lucht.'] }
      }
    ],
    les: () => plaatRij('smelleken', ['tik m 3', 'kleed v', 'tik m 4', 'kop v', 'tik v 4', 'kleed m', 'kop m', 'tik m 2'])
  },
  roodpootvalk: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Donkergrijze kop met een oranjerode ring', v: 'Oranje kruin en een klein, donker masker' },
    heel: { m: ['Man', 'Donkergrijs met rood.'], v: ['Vrouw', 'Een heel andere vogel, lijkt het wel.'] },
    uit: [285, 170, 300],
    d: [
      {
        n: 'snavel',
        p: [208, 144],
        z: [225, 140, 3],
        vak: [[216, 136, 30, 30]],
        t: { m: ['Oranjerode snavelbasis', 'Past mooi bij zijn poten.'], v: ['Oranje snavelbasis', 'Past mooi bij haar poten.'] }
      },
      {
        n: 'kop',
        p: [290, 84],
        z: [275, 115, 2.8],
        vak: [[270, 112, 56, 48]],
        t: { m: ['Donkergrijze kop', 'Met een oranjerode ring om het oog.'], v: ['Klein, donker masker', 'Onder een oranje kruin.'] },
        q: { m: 'de donkergrijze kop', v: 'het kleine, donkere masker' }
      },
      {
        n: 'borst',
        p: [286, 330],
        z: [290, 330, 2.2],
        vak: [[286, 330, 60, 100]],
        t: { m: ['Egaal grijze borst', 'Geen streepje te zien.'], v: ['Oranjegele borst', 'Bijna zonder streepjes.'] },
        q: { m: 'de egaal grijze borst', v: 'de oranjegele borst' }
      },
      {
        n: 'rug',
        p: [410, 290],
        z: [410, 300, 2],
        vak: [[406, 290, 80, 110]],
        t: { m: ['Donkergrijze rug', 'De vleugelpunten zijn iets lichter.'], v: ['Grijze rug met donkere banden', 'Als een geruite deken.'] },
        q: { v: 'de grijze rug met donkere banden' }
      },
      {
        n: 'broek',
        p: [380, 528],
        z: [380, 525, 2.4],
        vak: [[374, 524, 80, 56]],
        t: { m: ['Steenrode broek', 'Alleen het mannetje heeft die.'], v: ['Lichtoranje broek', 'Zachter van kleur dan bij het mannetje.'] },
        q: { m: 'de steenrode broek' }
      },
      {
        n: 'poten',
        p: [346, 626],
        z: [360, 615, 2.5],
        vak: [[370, 622, 60, 46]],
        t: { m: ['Rode poten', 'Daar komt zijn naam vandaan.'], v: ['Oranjerode poten', 'Daar komt de naam vandaan.'] },
        q: { m: 'de rode poten', v: 'de oranjerode poten' }
      }
    ],
    les: () => plaatRij('roodpootvalk', ['tik m 5', 'kleed v', 'tik m 4', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 2'])
  },
  porseleinhoen: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijsblauw gezicht met een gele snavel', j: 'Bruin gezicht met een lichte keel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Bruiner, maar ook vol spikkels.'] },
    uit: [205, 190, 310],
    d: [
      {
        n: 'snavel',
        p: [128, 202],
        z: [150, 195, 3.1],
        vak: [[140, 196, 36, 24]],
        t: { m: ['Korte, gele snavel', 'Met een beetje rood aan het begin.'], j: ['Korte, doffe snavel', 'Later wordt hij mooi geel.'] },
        q: { m: 'de korte, gele snavel' }
      },
      {
        n: 'kruin',
        p: [214, 132],
        z: [210, 150, 3],
        vak: [[216, 144, 52, 32]],
        t: { m: ['Bruine kruin met streepjes', 'Als een petje op een grijze kop.'], j: ['Bruine kruin met streepjes', 'Net als bij zijn ouders.'] }
      },
      {
        n: 'spikkel',
        p: [200, 310],
        z: [205, 310, 2.4],
        vak: [[204, 304, 48, 84]],
        t: { m: ['Witte spikkels', 'Alsof het op hem gesneeuwd heeft.'], j: ['Witte spikkels', 'Op een bruine borst.'] },
        q: { m: 'de witte spikkels', j: 'de witte spikkels' }
      },
      {
        n: 'rug',
        p: [408, 284],
        z: [410, 290, 2.1],
        vak: [[420, 292, 140, 54]],
        t: {
          m: ['Bruine rug met witte streepjes', 'In droog riet zie je hem niet.'],
          j: ['Bruine rug met witte streepjes', 'In droog riet zie je hem niet.']
        }
      },
      {
        n: 'flank',
        p: [418, 430],
        z: [420, 425, 2.1],
        vak: [[424, 424, 144, 60]],
        t: { m: ['Gestreepte flank', 'Bruin met wit, als een zebra.'], j: ['Gestreepte flank', 'Bruin met wit, als een zebra.'] },
        q: { m: 'de gestreepte flank', j: 'de gestreepte flank' }
      },
      {
        n: 'kont',
        p: [668, 320],
        z: [650, 320, 2.6],
        vak: [[652, 326, 58, 56]],
        t: {
          m: ['Zandkleurig onder de staart', 'Bij de waterral is het witter.'],
          j: ['Zandkleurig onder de staart', 'Bij de waterral is het witter.']
        }
      }
    ],
    les: () => plaatRij('porseleinhoen', ['tik m 2', 'kleed j', 'tik m 0', 'kop j', 'tik j 4', 'kleed m', 'kop m', 'tik m 4'])
  },
  kwartelkoning: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijs gezicht met een roze snavel', j: 'Zandkleurig gezicht zonder grijs' },
    heel: { m: ['Volwassen', 'Het vrouwtje heeft iets minder grijs.'], j: ['Jonge vogel', 'Zonder grijs op de kop.'] },
    uit: [205, 190, 310],
    d: [
      {
        n: 'snavel',
        p: [126, 204],
        z: [150, 195, 3.1],
        vak: [[140, 196, 38, 26]],
        t: { m: ['Korte, roze snavel', 'Stevig genoeg voor kevers en zaden.'], j: ['Korte, doffe snavel', 'Later wordt hij roze.'] }
      },
      {
        n: 'gezicht',
        p: [206, 250],
        z: [200, 215, 2.7],
        vak: [[192, 226, 40, 56]],
        t: { m: ['Blauwgrijs gezicht en hals', 'Vooral bij het mannetje.'], j: ['Zandkleurig gezicht', 'Het grijs komt later.'] },
        q: { m: 'het blauwgrijze gezicht', j: 'het zandkleurige gezicht' }
      },
      {
        n: 'rug',
        p: [408, 262],
        z: [410, 275, 2.1],
        vak: [[400, 280, 120, 50]],
        t: {
          m: ['Rug als een schubbenjas', 'Zwarte veren met zandgele randen.'],
          j: ['Rug als een schubbenjas', 'Zwarte veren met zandgele randen.']
        },
        q: { m: 'de geschubde rug', j: 'de geschubde rug' }
      },
      {
        n: 'vleugel',
        p: [516, 338],
        z: [510, 335, 2.3],
        vak: [[508, 334, 92, 36]],
        t: { m: ['Roestbruine vleugel', 'In de vlucht valt die meteen op.'], j: ['Roestbruine vleugel', 'In de vlucht valt die meteen op.'] },
        q: { m: 'de roestbruine vleugel', j: 'de roestbruine vleugel' }
      },
      {
        n: 'flank',
        p: [400, 430],
        z: [410, 425, 2.1],
        vak: [[424, 424, 144, 60]],
        t: { m: ['Roestbruine streepjes opzij', 'Op een lichte buik.'], j: ['Vage streepjes opzij', 'Zachter dan bij zijn ouders.'] }
      },
      {
        n: 'poten',
        p: [360, 566],
        z: [375, 575, 2.4],
        vak: [[390, 580, 70, 76]],
        t: {
          m: ['Stevige, lichte poten', 'Hij rent liever dan dat hij vliegt.'],
          j: ['Stevige, grijzige poten', 'Hij rent liever dan dat hij vliegt.']
        }
      }
    ],
    les: () => plaatRij('kwartelkoning', ['tik m 3', 'kleed j', 'tik m 1', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 2'])
  },
  bokje: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donkere kruin met lichte strepen ernaast', j: 'Donkere kruin met lichte strepen ernaast' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Alleen kenners zien het verschil.'] },
    uit: [220, 225, 330],
    d: [
      {
        n: 'snavel',
        p: [122, 310],
        z: [155, 280, 2.5],
        vak: [[150, 284, 62, 62]],
        t: { m: ['Kortere snavel', 'Bij de watersnip is hij veel langer.'], j: ['Kortere snavel', 'Bij de watersnip is hij veel langer.'] },
        q: { m: 'de kortere snavel', j: 'de kortere snavel' }
      },
      {
        n: 'kruin',
        p: [258, 178],
        z: [250, 205, 2.9],
        vak: [[256, 192, 62, 34]],
        t: { m: ['Donkere kruin', 'Zonder lichte streep in het midden.'], j: ['Donkere kruin', 'Zonder lichte streep in het midden.'] },
        q: { m: 'de donkere kruin' }
      },
      {
        n: 'borst',
        p: [282, 366],
        z: [290, 370, 2.3],
        vak: [[284, 370, 56, 90]],
        t: {
          m: ['Bruine strepen op de borst', 'Bij de watersnip zijn het bandjes.'],
          j: ['Bruine strepen op de borst', 'Bij de watersnip zijn het bandjes.']
        }
      },
      {
        n: 'glans',
        p: [396, 318],
        z: [400, 320, 2.5],
        vak: [[404, 322, 50, 44]],
        t: {
          m: ['Groene glans op de rug', 'Alleen te zien als de zon erop valt.'],
          j: ['Donkere rug met glans', 'Alleen te zien als de zon erop valt.']
        },
        q: { m: 'de groene glans op de rug' }
      },
      {
        n: 'baan',
        p: [540, 326],
        z: [520, 325, 2.2],
        vak: [[508, 320, 110, 64]],
        t: { m: ['Goudgele banen', 'Net halmen van droog gras.'], j: ['Goudgele banen', 'Iets doffer dan bij zijn ouders.'] },
        q: { m: 'de goudgele banen', j: 'de goudgele banen' }
      },
      {
        n: 'staart',
        p: [690, 466],
        z: [670, 455, 2.6],
        vak: [[672, 456, 58, 44]],
        t: {
          m: ['Donkere, spitse staart', 'Zonder het oranje van de watersnip.'],
          j: ['Donkere, spitse staart', 'Zonder het oranje van de watersnip.']
        }
      }
    ],
    les: () => plaatRij('bokje', ['tik m 4', 'kleed j', 'tik m 0', 'kop m', 'tik j 4', 'kleed m', 'kop j', 'tik m 1'])
  },
  waterpieper: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Grijze kop met een witte wenkbrauw', w: 'Bruine kop met een witte wenkbrauw' },
    heel: { m: ['Zomerkleed', 'Zo zie je hem in maart en april.'], w: ['Winterkleed', 'Zo zie je hem het vaakst bij ons.'] },
    uit: [205, 170, 300],
    d: [
      {
        n: 'snavel',
        p: [108, 180],
        z: [145, 172, 3],
        vak: [[124, 176, 44, 22]],
        t: { m: ['Dunne, donkere snavel', 'Voor insecten en slakjes.'], w: ['Dunne, donkere snavel', 'Voor insecten en slakjes.'] }
      },
      {
        n: 'brauw',
        p: [226, 136],
        z: [205, 145, 3],
        vak: [[200, 136, 60, 20]],
        t: { m: ['Witte wenkbrauw', 'Bij de oeverpieper is die heel vaag.'], w: ['Witte wenkbrauw', 'Bij de oeverpieper is die heel vaag.'] },
        q: { m: 'de witte wenkbrauw', w: 'de witte wenkbrauw' }
      },
      {
        n: 'borst',
        p: [182, 306],
        z: [195, 300, 2.3],
        vak: [[196, 310, 58, 96]],
        t: { m: ['Roze borst zonder strepen', 'Zacht als een perzik.'], w: ['Witte borst met strepen', 'In maart wordt die weer roze.'] },
        q: { m: 'de roze borst', w: 'de witte borst met strepen' }
      },
      {
        n: 'vleugel',
        p: [344, 330],
        z: [350, 330, 2.1],
        vak: [[346, 330, 80, 84]],
        t: { m: ['Bruine vleugel', 'Met lichte randjes aan de veren.'], w: ['Bruine vleugel', 'Met lichte randjes aan de veren.'] }
      },
      {
        n: 'staart',
        p: [622, 634],
        z: [600, 610, 2.3],
        vak: [[604, 616, 80, 76]],
        t: { m: ['Witte staartranden', 'Bij de oeverpieper zijn ze grijs.'], w: ['Witte staartranden', 'Bij de oeverpieper zijn ze grijs.'] },
        q: { m: 'de witte staartranden', w: 'de witte staartranden' }
      },
      {
        n: 'poten',
        p: [278, 562],
        z: [280, 570, 2.5],
        vak: [[286, 562, 70, 66]],
        t: { m: ['Donkere poten', 'Bij de graspieper zijn ze roze.'], w: ['Donkere poten', 'Bij de graspieper zijn ze roze.'] }
      }
    ],
    les: () => plaatRij('waterpieper', ['tik m 1', 'kleed w', 'tik m 2', 'kop w', 'tik w 4', 'kleed m', 'kop m', 'tik w 2'])
  },
  beflijster: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Zwarte kop met een gele snavel', v: 'Bruine kop met een doffe snavel' },
    heel: { m: ['Man', 'Zwart met een witte halve maan.'], v: ['Vrouw', 'Een jonge vogel heeft vaak nog geen bef.'] },
    uit: [172, 142, 270],
    d: [
      {
        n: 'snavel',
        p: [84, 166],
        z: [115, 158, 3],
        vak: [[100, 162, 46, 24]],
        t: { m: ['Gele snavel met donkere punt', 'Bij de merel is hij helemaal geel.'], v: ['Doffe snavel', 'Bruin met een beetje geel.'] }
      },
      {
        n: 'kop',
        p: [214, 96],
        z: [190, 125, 2.9],
        vak: [[200, 112, 66, 46]],
        t: { m: ['Zwarte kop', 'Zonder gele ring om het oog.'], v: ['Bruine kop', 'Zonder streepjes.'] }
      },
      {
        n: 'bef',
        p: [190, 314],
        z: [200, 305, 2.4],
        vak: [[196, 302, 70, 46]],
        t: { m: ['Witte halve maan', 'Hier komt zijn naam vandaan.'], v: ['Matte, lichte bef', 'Smaller en doffer dan bij het mannetje.'] },
        q: { m: 'de witte halve maan', v: 'de matte, lichte bef' }
      },
      {
        n: 'buik',
        p: [284, 430],
        z: [290, 430, 2.2],
        vak: [[284, 430, 90, 76]],
        t: {
          m: ['Lichte schubjes op de buik', 'Elke veer heeft een grijs randje.'],
          v: ['Lichte schubjes op de buik', 'Elke veer heeft een licht randje.']
        },
        q: { m: 'de lichte schubjes op de buik' }
      },
      {
        n: 'vleugel',
        p: [380, 350],
        z: [380, 355, 2],
        vak: [[380, 354, 90, 96]],
        t: {
          m: ['Zilvergrijze vleugelranden', 'Zo herken je hem ook van achteren.'],
          v: ['Lichte vleugelranden', 'Zo herken je haar ook van achteren.']
        },
        q: { m: 'de zilvergrijze vleugelranden', v: 'de lichte vleugelranden' }
      },
      {
        n: 'staart',
        p: [640, 620],
        z: [610, 590, 1.9],
        vak: [[616, 596, 92, 84]],
        t: { m: ['Lange, zwarte staart', 'Die wipt omhoog bij het landen.'], v: ['Lange, bruine staart', 'Die wipt omhoog bij het landen.'] }
      }
    ],
    les: () => plaatRij('beflijster', ['tik m 2', 'kleed v', 'tik m 4', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 3'])
  },
  mandarijneend: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Witte wenkbrauw en oranje bakkebaarden', v: 'Grijze kop met een witte bril' },
    heel: { m: ['Man', 'In de zomer lijkt hij een tijdje op het vrouwtje.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [230, 240, 300],
    d: [
      {
        n: 'snavel',
        p: [136, 276],
        z: [165, 262, 2.9],
        vak: [[142, 268, 46, 34]],
        t: { m: ['Rode snavel', 'Met een lichte punt.'], v: ['Grijze snavel', 'Met een lichte punt en wit erachter.'] }
      },
      {
        n: 'gezicht',
        p: [284, 240],
        z: [240, 240, 2.4],
        vak: [[270, 244, 90, 56]],
        t: { m: ['Brede witte wenkbrauw', 'Van de snavel tot in de kuif.'], v: ['Witte bril', 'Met een streepje naar achteren.'] },
        q: { m: 'de brede witte wenkbrauw', v: 'de witte bril' }
      },
      {
        n: 'borst',
        p: [210, 420],
        z: [225, 420, 2.2],
        vak: [[222, 424, 76, 110]],
        t: { m: ['Paarse borst', 'Met twee witte strepen opzij.'], v: ['Borst vol lichte stippen', 'Alsof er regendruppels op zitten.'] },
        q: { m: 'de paarse borst', v: 'de borst vol lichte stippen' }
      },
      {
        n: 'rug',
        p: [530, 424],
        z: [545, 385, 2],
        vak: [[556, 378, 96, 96]],
        t: {
          m: ['Twee oranje zeilen', 'Het zijn gewone vleugelveren, maar dan reuzegroot.'],
          v: ['Blauwgroene spiegel', 'Zij heeft geen zeilen op haar rug.']
        },
        q: { m: 'de twee oranje zeilen', v: 'de blauwgroene spiegel' }
      },
      {
        n: 'flank',
        p: [400, 506],
        z: [410, 500, 2.1],
        vak: [[420, 500, 150, 50]],
        t: { m: ['Goudbruine flank', 'Met heel fijne golflijntjes.'], v: ['Lichte vlekjes op de flank', 'Zacht en rond.'] }
      },
      {
        n: 'kont',
        p: [664, 496],
        z: [650, 490, 2.5],
        vak: [[664, 496, 70, 56]],
        t: { m: ['Wit onder de staart', 'Een lichte vlek achteraan.'], v: ['Wit onder de staart', 'Een lichte vlek achteraan.'] }
      }
    ],
    les: () => plaatRij('mandarijneend', ['tik m 3', 'kleed v', 'tik m 1', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik v 2'])
  },
  ijseend: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Witte kop, donkere wang, roze band op de snavel', v: 'Donkere kruin en wangvlek, grijze snavel' },
    heel: { m: ['Man in de winter', 'In de zomer is hij bijna helemaal donker.'], v: ['Vrouw in de winter', 'Een jonge vogel lijkt op haar.'] },
    uit: [230, 240, 300],
    d: [
      {
        n: 'snavel',
        p: [138, 272],
        z: [165, 262, 2.9],
        vak: [[142, 268, 46, 34]],
        t: { m: ['Donkere snavel met roze band', 'Alleen bij het mannetje.'], v: ['Grijze snavel', 'Zonder roze band.'] },
        q: { m: 'de roze band op de snavel' }
      },
      {
        n: 'kruin',
        p: [226, 176],
        z: [230, 195, 2.6],
        vak: [[228, 184, 64, 34]],
        t: { m: ['Witte kruin', 'Als een pet van sneeuw.'], v: ['Donkere kruin', 'Als een bruin petje op een witte kop.'] },
        q: { v: 'de donkere kruin' }
      },
      {
        n: 'wang',
        p: [268, 276],
        z: [255, 270, 2.7],
        vak: [[266, 278, 46, 52]],
        t: { m: ['Donkere wangvlek', 'In de zomer is die juist wit.'], v: ['Donkere wangvlek', 'Goed te zien op haar witte kop.'] },
        q: { m: 'de donkere wangvlek', v: 'de donkere wangvlek' }
      },
      {
        n: 'borst',
        p: [210, 424],
        z: [225, 420, 2.2],
        vak: [[216, 430, 76, 104]],
        t: { m: ['Donkerbruine borst', 'Zwart met wit, zo zie je hem van ver.'], v: ['Lichtbruine borst', 'Zacht overlopend naar wit.'] }
      },
      {
        n: 'rug',
        p: [456, 436],
        z: [460, 425, 2.1],
        vak: [[456, 424, 130, 60]],
        t: { m: ['Witte schouderveren', 'Ze hangen als linten over de vleugel.'], v: ['Bruine rug', 'Met roestbruine randjes.'] },
        q: { m: 'de witte schouderveren' }
      },
      {
        n: 'staart',
        p: [690, 426],
        z: [690, 400, 2.2],
        vak: [[700, 396, 76, 86]],
        t: {
          m: ['Heel lange staartpennen', 'Ze worden tien tot vijftien centimeter.'],
          v: ['Korte staart', 'De lange pennen heeft alleen het mannetje.']
        },
        q: { m: 'de lange staartpennen' }
      }
    ],
    les: () => plaatRij('ijseend', ['tik m 5', 'kleed v', 'tik m 2', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik m 4'])
  },
  witoogeend: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Kastanjerode kop met een wit oog', v: 'Bruine kop met een donker oog' },
    heel: { m: ['Man', 'Diep rood, met een wit oog.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [230, 230, 310],
    d: [
      {
        n: 'snavel',
        p: [130, 276],
        z: [160, 262, 2.8],
        vak: [[136, 268, 54, 36]],
        t: { m: ['Blauwgrijze snavel', 'Met een zwart puntje.'], v: ['Grijze snavel', 'Met een zwart puntje.'] }
      },
      {
        n: 'oog',
        p: [262, 236],
        z: [230, 225, 3],
        vak: [[220, 222, 48, 34]],
        t: { m: ['Wit oog', 'Hier komt zijn naam vandaan.'], v: ['Donker oog', 'Het witte oog heeft alleen het mannetje.'] },
        q: { m: 'het witte oog', v: 'het donkere oog' }
      },
      {
        n: 'flank',
        p: [290, 486],
        z: [300, 480, 2.1],
        vak: [[330, 486, 200, 64]],
        t: { m: ['Kastanjerode flank', 'Van dichtbij glanst hij als hout.'], v: ['Warmbruine flank', 'Doffer dan bij het mannetje.'] },
        q: { m: 'de kastanjerode flank' }
      },
      {
        n: 'vleugel',
        p: [400, 394],
        z: [400, 395, 2.2],
        vak: [[400, 398, 100, 44]],
        t: { m: ['Donkere rug', 'Bijna zwart naast het rood.'], v: ['Donkere rug', 'Donkerder dan haar flank.'] }
      },
      {
        n: 'spiegel',
        p: [540, 434],
        z: [540, 432, 2.6],
        vak: [[540, 434, 56, 40]],
        t: { m: ['Witte vleugelstreep', 'In de vlucht zie je hem van ver.'], v: ['Witte vleugelstreep', 'In de vlucht zie je hem van ver.'] },
        q: { m: 'de witte vleugelstreep', v: 'de witte vleugelstreep' }
      },
      {
        n: 'kont',
        p: [668, 500],
        z: [655, 490, 2.5],
        vak: [[664, 496, 74, 58]],
        t: { m: ['Spierwit onder de staart', 'Kijk hier als eerste naar.'], v: ['Spierwit onder de staart', 'Bij de kuifeend is dat vaak bruinig.'] },
        q: { m: 'het wit onder de staart', v: 'het wit onder de staart' }
      }
    ],
    les: () => plaatRij('witoogeend', ['tik m 1', 'kleed v', 'tik m 5', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik v 4'])
  },
  kleinerietgans: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donkere kop, korte snavel met een roze band', j: 'Lichtere kop en een doffere band' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Doffer en minder grijs.'] },
    uit: [230, 190, 300],
    d: [
      {
        n: 'snavel',
        p: [142, 190],
        z: [165, 175, 3],
        vak: [[150, 180, 46, 36]],
        t: {
          m: ['Korte snavel met roze band', 'Bij de toendrarietgans is de band oranje.'],
          j: ['Korte snavel met doffe band', 'Later wordt hij helder roze.']
        },
        q: { m: 'de roze band op de snavel', j: 'de doffe band op de snavel' }
      },
      {
        n: 'kop',
        p: [256, 140],
        z: [235, 155, 2.8],
        vak: [[232, 150, 58, 54]],
        t: { m: ['Donkerbruine kop', 'Veel donkerder dan de borst.'], j: ['Bruine kop', 'Al donkerder dan de borst.'] },
        q: { m: 'de donkerbruine kop' }
      },
      {
        n: 'borst',
        p: [188, 410],
        z: [210, 410, 2.2],
        vak: [[212, 414, 78, 100]],
        t: { m: ['Zandroze borst', 'Licht naast zijn donkere hals.'], j: ['Grijsbruine borst', 'Later wordt hij lichter.'] }
      },
      {
        n: 'rug',
        p: [420, 392],
        z: [430, 395, 2.1],
        vak: [[430, 398, 150, 56]],
        t: { m: ['Blauwgrijze rug', 'Met een licht randje aan elke veer.'], j: ['Bruingrijze rug', 'Later wordt hij blauwgrijs.'] },
        q: { m: 'de blauwgrijze rug', j: 'de bruingrijze rug' }
      },
      {
        n: 'flank',
        p: [410, 510],
        z: [415, 500, 2.1],
        vak: [[420, 504, 150, 50]],
        t: { m: ['Schubjes op de flank', 'Elke veer heeft een licht randje.'], j: ['Schubjes op de flank', 'Elke veer heeft een licht randje.'] }
      },
      {
        n: 'staart',
        p: [744, 446],
        z: [720, 455, 2.4],
        vak: [[736, 450, 60, 40]],
        t: {
          m: ['Grijze staart met witte rand', 'Meer wit dan bij andere rietganzen.'],
          j: ['Grijze staart met witte rand', 'Meer wit dan bij andere rietganzen.']
        }
      }
    ],
    les: () => plaatRij('kleinerietgans', ['tik m 0', 'kleed j', 'tik m 3', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 1'])
  },
  roodhalsgans: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Rode wangvlek met een brede witte rand', j: 'Klein rood vlekje op de wang' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Doffer rood en meer bruin.'] },
    uit: [235, 200, 300],
    d: [
      {
        n: 'snavel',
        p: [152, 194],
        z: [170, 185, 3.2],
        vak: [[160, 188, 38, 30]],
        t: { m: ['Piepklein snaveltje', 'Kort genoeg om gras te plukken.'], j: ['Piepklein snaveltje', 'Kort genoeg om gras te plukken.'] }
      },
      {
        n: 'wang',
        p: [246, 204],
        z: [235, 200, 2.9],
        vak: [[246, 204, 46, 48]],
        t: { m: ['Rode wangvlek', 'Met een brede witte rand eromheen.'], j: ['Klein wangvlekje', 'Dat groeit later nog.'] },
        q: { m: 'de rode wangvlek', j: 'het kleine wangvlekje' }
      },
      {
        n: 'borst',
        p: [210, 392],
        z: [225, 390, 2.1],
        vak: [[222, 390, 82, 130]],
        t: { m: ['Rode hals en borst', 'Met een witte rand eromheen.'], j: ['Doffe, rode borst', 'Later wordt die feller.'] },
        q: { m: 'de rode hals en borst', j: 'de doffe, rode borst' }
      },
      {
        n: 'vleugel',
        p: [440, 396],
        z: [450, 400, 2],
        vak: [[450, 398, 150, 50]],
        t: { m: ['Zwarte rug en vleugels', 'Met dunne, lichte lijntjes.'], j: ['Bruinzwarte rug', 'Met lichte randjes aan de veren.'] }
      },
      {
        n: 'streep',
        p: [470, 496],
        z: [460, 495, 2.1],
        vak: [[466, 496, 160, 34]],
        t: {
          m: ['Witte streep op de flank', 'Alsof iemand hem met krijt trok.'],
          j: ['Witte streep op de flank', 'Alsof iemand hem met krijt trok.']
        },
        q: { m: 'de witte streep op de flank', j: 'de witte streep op de flank' }
      },
      {
        n: 'kont',
        p: [668, 506],
        z: [655, 495, 2.5],
        vak: [[664, 500, 66, 54]],
        t: {
          m: ['Wit onder de staart', 'Met een korte, zwarte staart erboven.'],
          j: ['Wit onder de staart', 'Met een korte, zwarte staart erboven.']
        }
      }
    ],
    les: () => plaatRij('roodhalsgans', ['tik m 2', 'kleed j', 'tik m 1', 'kop j', 'tik j 4', 'kleed m', 'kop m', 'tik m 4'])
  },
  stormvogel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte kop met een buisje op de snavel', j: 'Witte kop met een iets doffere snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Alleen kenners zien het verschil.'] },
    uit: [230, 240, 300],
    d: [
      {
        n: 'snavel',
        p: [114, 268],
        z: [140, 255, 2.8],
        vak: [[136, 254, 56, 40]],
        t: {
          m: ['Haaksnavel met een buisje', 'Zijn neusgaten zitten in dat buisje.'],
          j: ['Haaksnavel met een buisje', 'Zijn neusgaten zitten in dat buisje.']
        },
        q: { m: 'de haaksnavel met het buisje', j: 'de haaksnavel met het buisje' }
      },
      {
        n: 'kop',
        p: [256, 178],
        z: [235, 205, 2.6],
        vak: [[230, 196, 68, 44]],
        t: { m: ['Ronde, witte kop', 'Met een donker veegje voor het oog.'], j: ['Ronde, witte kop', 'Met een donker veegje voor het oog.'] }
      },
      {
        n: 'borst',
        p: [196, 420],
        z: [215, 420, 2.1],
        vak: [[216, 424, 84, 110]],
        t: { m: ['Dikke, witte nek', 'Hij ziet er stevig uit, als een bokser.'], j: ['Dikke, witte nek', 'Hij ziet er stevig uit, als een bokser.'] }
      },
      {
        n: 'rug',
        p: [400, 392],
        z: [410, 395, 2.1],
        vak: [[420, 400, 160, 50]],
        t: { m: ['Grijze rug en vleugels', 'Met een lichte vlek bij de vleugelpunt.'], j: ['Grijze rug en vleugels', 'Met verse, lichte randjes.'] },
        q: { m: 'de grijze rug', j: 'de grijze rug' }
      },
      {
        n: 'punt',
        p: [666, 446],
        z: [650, 445, 2.4],
        vak: [[660, 448, 86, 38]],
        t: {
          m: ['Donkergrijze vleugelpunt', 'Niet zwart, zoals bij een meeuw.'],
          j: ['Donkergrijze vleugelpunt', 'Niet zwart, zoals bij een meeuw.']
        },
        q: { m: 'de donkergrijze vleugelpunt', j: 'de donkergrijze vleugelpunt' }
      },
      {
        n: 'flank',
        p: [400, 512],
        z: [410, 500, 2.1],
        vak: [[420, 506, 160, 48]],
        t: { m: ['Witte flank', 'Van opzij lijkt hij net een meeuw.'], j: ['Witte flank', 'Van opzij lijkt hij net een meeuw.'] }
      }
    ],
    les: () => plaatRij('stormvogel', ['tik m 0', 'kleed j', 'tik m 3', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 4'])
  },
  kleinejager: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donkere pet met gelige wangen', j: 'Bruine kop met fijne spikkels' },
    heel: { m: ['Volwassen', 'Er zijn ook helemaal bruine vogels.'], j: ['Jonge vogel', 'Warmbruin, zonder lange staartpennen.'] },
    uit: [215, 250, 300],
    d: [
      {
        n: 'snavel',
        p: [108, 284],
        z: [140, 275, 2.9],
        vak: [[136, 280, 50, 30]],
        t: { m: ['Snavel met een haakje', 'Sterk genoeg om vis te stelen.'], j: ['Snavel met een haakje', 'Sterk genoeg om vis te stelen.'] }
      },
      {
        n: 'pet',
        p: [240, 232],
        z: [225, 235, 2.9],
        vak: [[222, 232, 62, 42]],
        t: { m: ['Donkere pet', 'Als een bivakmuts van een dief.'], j: ['Bruine kop met spikkels', 'De donkere pet komt later.'] },
        q: { m: 'de donkere pet' }
      },
      {
        n: 'wang',
        p: [250, 322],
        z: [245, 295, 2.7],
        vak: [[248, 300, 54, 48]],
        t: { m: ['Gelige wang en hals', 'Goed te zien bij de lichte vogels.'], j: ['Bruine hals', 'Met heel fijne streepjes.'] },
        q: { m: 'de gelige wang' }
      },
      {
        n: 'borst',
        p: [260, 420],
        z: [265, 420, 2.2],
        vak: [[270, 424, 84, 76]],
        t: { m: ['Witte buik', 'Sommige kleine jagers zijn hier bruin.'], j: ['Warmbruine buik', 'Zo bruin als karamel.'] }
      },
      {
        n: 'rug',
        p: [416, 330],
        z: [420, 335, 2.1],
        vak: [[430, 338, 140, 78]],
        t: { m: ['Donkerbruine vleugel', 'Met een lichte vlek bij de punt.'], j: ['Lichte randjes op de vleugel', 'Zo zie je dat hij jong is.'] },
        q: { j: 'de lichte randjes op de vleugel' }
      },
      {
        n: 'staart',
        p: [708, 500],
        z: [690, 490, 2.3],
        vak: [[704, 494, 84, 58]],
        t: { m: ['Spitse staartpennen', 'Ze steken als twee naalden naar achteren.'], j: ['Korte staart', 'De spitse pennen moeten nog groeien.'] },
        q: { m: 'de spitse staartpennen' }
      }
    ],
    les: () => plaatRij('kleinejager', ['tik m 5', 'kleed j', 'tik m 1', 'kop j', 'tik j 4', 'kleed m', 'kop m', 'tik m 2'])
  },
  grotezeeeend: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Wit kommaatje onder een licht oog', v: 'Twee lichte vlekken op een bruine kop' },
    heel: { m: ['Man', 'Zwart met twee witte geheimen.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [225, 235, 300],
    d: [
      {
        n: 'snavel',
        p: [112, 284],
        z: [150, 265, 2.8],
        vak: [[132, 270, 56, 38]],
        t: { m: ['Geeloranje snavel', 'Met een donkere bovenrand.'], v: ['Donkergrijze snavel', 'Zonder geel of oranje.'] },
        q: { m: 'de geeloranje snavel' }
      },
      {
        n: 'oog',
        p: [266, 244],
        z: [235, 230, 2.9],
        vak: [[232, 236, 58, 42]],
        t: { m: ['Wit kommaatje', 'Vlak onder het lichte oog.'], v: ['Twee lichte vlekken', 'Eén bij de snavel en één op de wang.'] },
        q: { m: 'het witte kommaatje', v: 'de twee lichte vlekken' }
      },
      {
        n: 'borst',
        p: [194, 424],
        z: [215, 420, 2.1],
        vak: [[212, 430, 80, 104]],
        t: { m: ['Zwarte borst', 'Met een zachte glans, als fluweel.'], v: ['Bruine borst', 'Zonder strepen of vlekken.'] }
      },
      {
        n: 'rug',
        p: [396, 392],
        z: [400, 395, 2.2],
        vak: [[400, 396, 100, 44]],
        t: { m: ['Zwarte rug', 'Bij grijs weer lijkt hij een schaduw.'], v: ['Bruine rug', 'Met lichtere randjes.'] }
      },
      {
        n: 'spiegel',
        p: [540, 434],
        z: [540, 432, 2.6],
        vak: [[540, 434, 58, 42]],
        t: { m: ['Witte spiegel', 'Het beste kenmerk. Soms zit hij verstopt.'], v: ['Witte spiegel', 'Het beste kenmerk. Soms zit hij verstopt.'] },
        q: { m: 'de witte spiegel', v: 'de witte spiegel' }
      },
      {
        n: 'flank',
        p: [390, 512],
        z: [400, 500, 2.1],
        vak: [[410, 506, 160, 50]],
        t: { m: ['Zwarte flank', 'Zonder een spoor van wit.'], v: ['Bruine flank', 'Zonder een spoor van wit.'] }
      }
    ],
    les: () => plaatRij('grotezeeeend', ['tik m 4', 'kleed v', 'tik m 1', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik v 4'])
  },
  parelduiker: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Grijze kop met een zwarte keel', w: 'Grijze kap en een spierwitte keel' },
    heel: { m: ['Zomerkleed', 'Zo zie je hem op zijn broedmeer.'], w: ['Winterkleed', 'Zo zie je hem bij ons op zee.'] },
    uit: [210, 190, 300],
    d: [
      {
        n: 'snavel',
        p: [106, 204],
        z: [140, 195, 2.8],
        vak: [[126, 196, 66, 28]],
        t: { m: ['Rechte snavel', 'Als een dolk. Hij wijst recht vooruit.'], w: ['Rechte snavel', 'Bij de roodkeelduiker wijst hij omhoog.'] },
        q: { m: 'de rechte snavel', w: 'de rechte snavel' }
      },
      {
        n: 'kop',
        p: [246, 160],
        z: [225, 175, 2.8],
        vak: [[226, 170, 58, 40]],
        t: { m: ['Zilvergrijze kop', 'Zacht als fluweel.'], w: ['Donkergrijze kap', 'Die loopt door tot onder het oog.'] },
        q: { w: 'de donkergrijze kap' }
      },
      {
        n: 'keel',
        p: [212, 292],
        z: [220, 290, 2.6],
        vak: [[214, 286, 40, 84]],
        t: { m: ['Zwarte keel', 'Met een paarse glans.'], w: ['Witte keel', 'Scherp afgesneden van het grijs.'] },
        q: { m: 'de zwarte keel', w: 'de witte keel' }
      },
      {
        n: 'borst',
        p: [228, 512],
        z: [240, 500, 2.2],
        vak: [[236, 500, 60, 66]],
        t: { m: ['Witte borst', 'Met zwarte streepjes opzij.'], w: ['Witte borst', 'Zonder streepjes.'] }
      },
      {
        n: 'rug',
        p: [420, 474],
        z: [420, 470, 2.3],
        vak: [[414, 470, 112, 44]],
        t: { m: ['Witte blokjes op de rug', 'Als een dambord.'], w: ['Effen, donkere rug', 'Zonder witte spikkels.'] },
        q: { m: 'de witte blokjes op de rug' }
      },
      {
        n: 'flank',
        p: [570, 552],
        z: [560, 545, 2.4],
        vak: [[566, 552, 86, 34]],
        t: { m: ['Donkere flank', 'In de winter zit hier een witte vlek.'], w: ['Witte vlek op de flank', 'Zoek die vlak boven het water.'] },
        q: { w: 'de witte vlek op de flank' }
      }
    ],
    les: () => plaatRij('parelduiker', ['tik m 4', 'kleed w', 'tik w 5', 'kop w', 'tik m 2', 'kleed m', 'kop m', 'tik w 0'])
  },
  paarsestrandloper: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Gestreepte kop met een lichte wenkbrauw', w: 'Donkere, paarsgrijze kop' },
    heel: { m: ['Zomerkleed', 'Zo ziet hij eruit op de toendra.'], w: ['Winterkleed', 'Zo zie je hem bij ons op de pier.'] },
    uit: [240, 210, 300],
    d: [
      {
        n: 'snavel',
        p: [158, 250],
        z: [165, 250, 2.6],
        vak: [[156, 254, 72, 42]],
        t: { m: ['Oranje snavelbasis', 'De punt is donker.'], w: ['Oranje snavelbasis', 'In de winter is er meer oranje.'] },
        q: { m: 'de oranje snavelbasis', w: 'de oranje snavelbasis' }
      },
      {
        n: 'kop',
        p: [262, 178],
        z: [245, 200, 2.9],
        vak: [[250, 194, 60, 42]],
        t: { m: ['Bruin gestreepte kruin', 'Met een lichte wenkbrauw eronder.'], w: ['Paarsgrijze kop', 'Effen en donker, met een lichte oogring.'] },
        q: { w: 'de paarsgrijze kop' }
      },
      {
        n: 'borst',
        p: [250, 330],
        z: [260, 330, 2.4],
        vak: [[256, 330, 70, 76]],
        t: { m: ['Gestreepte borst', 'Met heel veel fijne streepjes.'], w: ['Donkere, grijze borst', 'Donkerder dan bij andere strandlopers.'] }
      },
      {
        n: 'rug',
        p: [450, 330],
        z: [450, 335, 2.2],
        vak: [[454, 336, 120, 70]],
        t: { m: ['Roestbruine randjes op de rug', 'In de winter zijn ze weg.'], w: ['Donkere rug', 'In fel licht zie je een paarse glans.'] },
        q: { m: 'de roestbruine randjes op de rug', w: 'de donkere rug' }
      },
      {
        n: 'flank',
        p: [410, 452],
        z: [415, 450, 2.3],
        vak: [[414, 450, 120, 46]],
        t: { m: ['Streepjes op de flank', 'Op een lichte buik.'], w: ['Streepjes op de flank', 'Op een lichte buik.'] }
      },
      {
        n: 'poten',
        p: [404, 582],
        z: [420, 585, 2.5],
        vak: [[424, 586, 76, 76]],
        t: {
          m: ['Oranjegele poten', 'Kort en stevig, handig op gladde stenen.'],
          w: ['Oranjegele poten', 'Kort en stevig, handig op gladde stenen.']
        },
        q: { m: 'de oranjegele poten', w: 'de oranjegele poten' }
      }
    ],
    les: () => plaatRij('paarsestrandloper', ['tik w 5', 'kleed w', 'tik m 0', 'kop w', 'tik m 3', 'kleed m', 'kop m', 'tik w 1'])
  },
  bladkoning: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Groene kop met een lange, gele wenkbrauw', j: 'Groene kop met een lange, gele wenkbrauw' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Alleen kenners zien het verschil.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [124, 168],
        z: [150, 160, 3],
        vak: [[132, 164, 42, 24]],
        t: { m: ['Dun snaveltje', 'Voor luisjes en kleine rupsen.'], j: ['Dun snaveltje', 'Voor luisjes en kleine rupsen.'] }
      },
      {
        n: 'brauw',
        p: [244, 134],
        z: [215, 140, 2.9],
        vak: [[212, 134, 66, 28]],
        t: {
          m: ['Lange, gele wenkbrauw', 'Hij loopt door tot achter op de kop.'],
          j: ['Lange, gele wenkbrauw', 'Hij loopt door tot achter op de kop.']
        },
        q: { m: 'de lange, gele wenkbrauw', j: 'de lange, gele wenkbrauw' }
      },
      {
        n: 'borst',
        p: [172, 310],
        z: [190, 300, 2.2],
        vak: [[184, 300, 60, 96]],
        t: { m: ['Witte borst', 'Zonder streepjes, met een zweem van geel.'], j: ['Lichtgele borst', 'Een tikje geler dan bij zijn ouders.'] }
      },
      {
        n: 'streep',
        p: [316, 322],
        z: [315, 325, 2.4],
        vak: [[308, 318, 80, 60]],
        t: { m: ['Twee lichte vleugelstrepen', 'Een tjiftjaf heeft die niet.'], j: ['Twee lichte vleugelstrepen', 'Een tjiftjaf heeft die niet.'] },
        q: { m: 'de lichte vleugelstrepen', j: 'de lichte vleugelstrepen' }
      },
      {
        n: 'rand',
        p: [452, 346],
        z: [440, 345, 2.4],
        vak: [[440, 346, 70, 78]],
        t: { m: ['Witte randjes', 'Aan de donkere veren vlak bij de rug.'], j: ['Witte randjes', 'Aan de donkere veren vlak bij de rug.'] },
        q: { m: 'de witte randjes op de vleugel' }
      },
      {
        n: 'staart',
        p: [608, 622],
        z: [580, 590, 2.2],
        vak: [[580, 594, 80, 76]],
        t: { m: ['Groene staart', 'Kort en zonder wit.'], j: ['Groene staart', 'Kort en zonder wit.'] }
      }
    ],
    les: () => plaatRij('bladkoning', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik j 1', 'kleed m', 'kop m', 'tik m 4'])
  },
  roodmus: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Rode kop met een dikke snavel', v: 'Grijsbruine kop met een kraaloogje' },
    heel: { m: ['Man', 'Pas in zijn tweede jaar wordt hij rood.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [120, 166],
        z: [150, 160, 3],
        vak: [[128, 164, 44, 32]],
        t: { m: ['Dikke, ronde snavel', 'Goed voor zaden en knoppen.'], v: ['Dikke, ronde snavel', 'Goed voor zaden en knoppen.'] }
      },
      {
        n: 'kop',
        p: [232, 108],
        z: [215, 130, 2.7],
        vak: [[218, 126, 78, 56]],
        t: { m: ['Rode kop', 'Zo rood als een aardbei.'], v: ['Grijsbruine kop', 'Haar oog springt eruit als een kraaltje.'] },
        q: { m: 'de rode kop', v: 'de grijsbruine kop' }
      },
      {
        n: 'borst',
        p: [176, 276],
        z: [195, 280, 2.2],
        vak: [[190, 280, 66, 100]],
        t: { m: ['Rode borst', 'Naar de buik toe wordt hij wit.'], v: ['Borst met streepjes', 'Fijn en bruin, op een lichte borst.'] },
        q: { m: 'de rode borst', v: 'de borst met streepjes' }
      },
      {
        n: 'vleugel',
        p: [348, 330],
        z: [345, 330, 2.1],
        vak: [[342, 330, 86, 90]],
        t: { m: ['Bruine vleugel', 'Met een zweem van roze.'], v: ['Twee lichte vleugelstrepen', 'Heel smal, maar goed te zien.'] }
      },
      {
        n: 'buik',
        p: [304, 478],
        z: [310, 470, 2.4],
        vak: [[300, 470, 90, 42]],
        t: { m: ['Witte buik', 'Hier stopt het rood.'], v: ['Witte buik', 'Bijna zonder streepjes.'] }
      },
      {
        n: 'staart',
        p: [600, 600],
        z: [575, 570, 2.2],
        vak: [[578, 576, 80, 76]],
        t: { m: ['Bruine staart met een inkeping', 'Boven de staart is de man ook rood.'], v: ['Bruine staart met een inkeping', 'Zonder wit.'] }
      }
    ],
    les: () => plaatRij('roodmus', ['tik m 1', 'kleed v', 'tik m 2', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik v 1'])
  },
  roodkopklauwier: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Roestrode pet en een zwart masker', v: 'Doffere pet en een bruin masker' },
    heel: { m: ['Man', 'Zwart, wit en roestrood.'], v: ['Vrouw', 'Een jonge vogel is grijsbruin met schubjes.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [126, 174],
        z: [150, 165, 3],
        vak: [[134, 168, 46, 34]],
        t: { m: ['Haaksnavel', 'Zoals een roofvogel, maar dan in het klein.'], v: ['Haaksnavel', 'Zoals een roofvogel, maar dan in het klein.'] },
        q: { m: 'de haaksnavel' }
      },
      {
        n: 'pet',
        p: [284, 154],
        z: [255, 150, 2.7],
        vak: [[256, 146, 64, 68]],
        t: { m: ['Roestrode pet', 'Die loopt door tot in zijn nek.'], v: ['Doffere, roestbruine pet', 'Iets bleker dan bij het mannetje.'] },
        q: { m: 'de roestrode pet', v: 'de roestbruine pet' }
      },
      {
        n: 'borst',
        p: [178, 310],
        z: [195, 300, 2.2],
        vak: [[190, 300, 62, 100]],
        t: { m: ['Witte borst', 'Helemaal schoon, zonder streepjes.'], v: ['Borst met schubjes', 'Heel fijn. Zoek ze opzij.'] },
        q: { v: 'de borst met schubjes' }
      },
      {
        n: 'schouder',
        p: [374, 320],
        z: [370, 320, 2.3],
        vak: [[372, 322, 70, 90]],
        t: { m: ['Witte schoudervlek', 'In de vlucht zie je twee witte banen.'], v: ['Witte schoudervlek', 'Ook zij heeft hem.'] },
        q: { m: 'de witte schoudervlek', v: 'de witte schoudervlek' }
      },
      {
        n: 'vleugel',
        p: [350, 424],
        z: [355, 420, 2.3],
        vak: [[350, 416, 90, 60]],
        t: { m: ['Zwarte vleugel', 'Met een klein wit vlekje aan de rand.'], v: ['Donkerbruine vleugel', 'Bij de man is die zwart.'] }
      },
      {
        n: 'staart',
        p: [634, 616],
        z: [600, 590, 2.1],
        vak: [[604, 592, 86, 86]],
        t: {
          m: ['Zwarte staart met witte zijkant', 'Hij zwiept ermee als hij jaagt.'],
          v: ['Bruine staart met witte zijkant', 'Ze zwiept ermee als ze jaagt.']
        }
      }
    ],
    les: () => plaatRij('roodkopklauwier', ['tik m 1', 'kleed v', 'tik m 3', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik m 0'])
  },
  grauwegors: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Gestreepte kop met een dikke, lichte snavel', j: 'Warmbruine kop met veel streepjes' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Warmer bruin dan zijn ouders.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [114, 174],
        z: [145, 165, 2.9],
        vak: [[126, 166, 48, 38]],
        t: { m: ['Dikke, lichte snavel', 'Een echte zadenkraker.'], j: ['Dikke, lichte snavel', 'Een echte zadenkraker.'] },
        q: { m: 'de dikke, lichte snavel', j: 'de dikke, lichte snavel' }
      },
      {
        n: 'kop',
        p: [242, 112],
        z: [215, 130, 2.7],
        vak: [[218, 130, 78, 56]],
        t: {
          m: ['Donkere lijntjes op de kop', 'Naast zijn kruin en achter zijn oog.'],
          j: ['Donkere lijntjes op de kop', 'Naast zijn kruin en achter zijn oog.']
        }
      },
      {
        n: 'borst',
        p: [180, 304],
        z: [195, 300, 2.2],
        vak: [[190, 300, 66, 100]],
        t: { m: ['Streepjes op de borst', 'In het midden vormen ze een vlek.'], j: ['Heel veel streepjes', 'Nog meer dan bij zijn ouders.'] },
        q: { m: 'de streepjes op de borst', j: 'de streepjes op de borst' }
      },
      {
        n: 'vleugel',
        p: [352, 336],
        z: [350, 335, 2.1],
        vak: [[346, 334, 86, 90]],
        t: { m: ['Bruine vleugel', 'Zonder opvallende strepen.'], j: ['Bruine vleugel', 'Met lichte, zandkleurige randjes.'] }
      },
      {
        n: 'buik',
        p: [306, 472],
        z: [310, 468, 2.4],
        vak: [[300, 468, 90, 42]],
        t: { m: ['Lichte buik', 'De streepjes lopen door langs de flank.'], j: ['Roomkleurige buik', 'De streepjes lopen door langs de flank.'] }
      },
      {
        n: 'staart',
        p: [616, 612],
        z: [590, 590, 2.1],
        vak: [[594, 592, 82, 82]],
        t: {
          m: ['Staart zonder wit', 'Bijna alle andere gorzen hebben wel wit.'],
          j: ['Staart zonder wit', 'Bijna alle andere gorzen hebben wel wit.']
        },
        q: { m: 'de staart zonder wit', j: 'de staart zonder wit' }
      }
    ],
    les: () => plaatRij('grauwegors', ['tik m 0', 'kleed j', 'tik m 5', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 2'])
  },
  ortolaan: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Grijsgroene kop met een gele oogring', v: 'Doffere kop met streepjes' },
    heel: { m: ['Man', 'Zo ziet hij eruit in het voorjaar.'], v: ['Vrouw', 'Een jonge vogel is nog bruiner gestreept.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [118, 168],
        z: [145, 162, 3],
        vak: [[130, 164, 42, 30]],
        t: { m: ['Roze snavel', 'Bij de geelgors is hij grijs.'], v: ['Roze snavel', 'Bij de geelgors is hij grijs.'] },
        q: { m: 'de roze snavel', v: 'de roze snavel' }
      },
      {
        n: 'oog',
        p: [238, 122],
        z: [205, 140, 3],
        vak: [[200, 140, 52, 42]],
        t: { m: ['Gele oogring', 'Goed te zien op de grijsgroene kop.'], v: ['Gele oogring', 'Ook bij haar goed te zien.'] },
        q: { m: 'de gele oogring', v: 'de gele oogring' }
      },
      {
        n: 'keel',
        p: [180, 244],
        z: [185, 235, 2.7],
        vak: [[186, 232, 60, 50]],
        t: { m: ['Gele keel en snor', 'Met een grijsgroen streepje ertussen.'], v: ['Bleekgele keel en snor', 'Met een bruin streepje ertussen.'] },
        q: { m: 'de gele keel' }
      },
      {
        n: 'buik',
        p: [236, 396],
        z: [245, 400, 2.2],
        vak: [[244, 400, 86, 90]],
        t: { m: ['Oranjebruine buik', 'Warm van kleur, als kaneel.'], v: ['Lichtoranje buik', 'Valer dan bij het mannetje.'] },
        q: { m: 'de oranjebruine buik' }
      },
      {
        n: 'vleugel',
        p: [356, 336],
        z: [355, 335, 2.1],
        vak: [[350, 334, 86, 90]],
        t: {
          m: ['Bruine vleugel', 'Met lichte randjes, net als bij andere gorzen.'],
          v: ['Bruine vleugel', 'Met lichte randjes, net als bij andere gorzen.']
        }
      },
      {
        n: 'staart',
        p: [620, 622],
        z: [590, 590, 2.1],
        vak: [[594, 592, 82, 82]],
        t: { m: ['Witte buitenste staartveren', 'Je ziet ze als hij wegvliegt.'], v: ['Witte buitenste staartveren', 'Je ziet ze als ze wegvliegt.'] }
      }
    ],
    les: () => plaatRij('ortolaan', ['tik m 1', 'kleed v', 'tik m 0', 'kop v', 'tik v 0', 'kleed m', 'kop m', 'tik m 2'])
  },
  zwartezwaan: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Rode snavel met een wit bandje', j: 'Grijsbruine kop met een doffere snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw lijken op elkaar.'], j: ['Jonge vogel', 'Hij wordt pas later zwart.'] },
    uit: [215, 160, 290],
    d: [
      {
        n: 'snavel',
        p: [200, 148],
        z: [180, 150, 2.8],
        vak: [[184, 150, 50, 46]],
        t: { m: ['Rode snavel', 'Geen enkele andere zwaan heeft die.'], j: ['Doffe, roodbruine snavel', 'Later wordt hij helderrood.'] },
        q: { m: 'de rode snavel' }
      },
      {
        n: 'band',
        p: [132, 212],
        z: [150, 190, 3],
        vak: [[144, 192, 42, 44]],
        t: { m: ['Wit bandje', 'Vlak voor de punt van de snavel.'], j: ['Licht bandje', 'Nog niet zo wit als bij zijn ouders.'] },
        q: { m: 'het witte bandje op de snavel' }
      },
      {
        n: 'hals',
        p: [312, 240],
        z: [300, 240, 2.1],
        vak: [[300, 240, 66, 100]],
        t: { m: ['Lange hals', 'Handig om diep onder water te grazen.'], j: ['Lange hals', 'Handig om diep onder water te grazen.'] }
      },
      {
        n: 'krul',
        p: [590, 384],
        z: [570, 390, 2.1],
        vak: [[566, 388, 110, 50]],
        t: { m: ['Gekrulde veren', 'Ze liggen als een plooirok op zijn rug.'], j: ['Gekrulde veren', 'Ze liggen als een plooirok op zijn rug.'] },
        q: { m: 'de gekrulde veren op de rug', j: 'de gekrulde veren op de rug' }
      },
      {
        n: 'vleugel',
        p: [476, 428],
        z: [480, 425, 2],
        vak: [[470, 428, 100, 44]],
        t: { m: ['Zwarte vleugel', 'De witte punten zie je pas als hij vliegt.'], j: ['Grijsbruine vleugel', 'Met lichte randjes.'] }
      },
      {
        n: 'borst',
        p: [232, 470],
        z: [245, 460, 2],
        vak: [[236, 464, 60, 80]],
        t: { m: ['Zwarte borst', 'Van dichtbij is hij eerder heel donkergrijs.'], j: ['Grijsbruine borst', 'Zonder vlekken of strepen.'] }
      }
    ],
    les: () => plaatRij('zwartezwaan', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 0'])
  },
  indischegans: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte kop met twee zwarte strepen', j: 'Witte kop met een donkere kruin' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'De strepen komen pas later.'] },
    uit: [220, 160, 290],
    d: [
      {
        n: 'snavel',
        p: [132, 182],
        z: [155, 165, 2.9],
        vak: [[146, 168, 48, 40]],
        t: { m: ['Oranjegele snavel', 'Met een donkere punt.'], j: ['Oranjegele snavel', 'Met een donkere punt.'] }
      },
      {
        n: 'streep',
        p: [262, 112],
        z: [250, 140, 3],
        vak: [[258, 136, 40, 44]],
        t: { m: ['Twee zwarte strepen', 'Eén over de kruin en één in de nek.'], j: ['Donkere kruin', 'Nog geen strepen, alleen een grijze waas.'] },
        q: { m: 'de zwarte strepen op de kop', j: 'de donkere kruin' }
      },
      {
        n: 'hals',
        p: [238, 262],
        z: [250, 270, 2.4],
        vak: [[248, 268, 50, 90]],
        t: {
          m: ['Witte streep langs de hals', 'Zijn nek is donker.'],
          j: ['Witte streep langs de hals', 'Zijn nek is lichter dan bij zijn ouders.']
        },
        q: { m: 'de witte streep langs de hals' }
      },
      {
        n: 'vleugel',
        p: [474, 404],
        z: [480, 405, 2],
        vak: [[470, 408, 110, 46]],
        t: { m: ['Lichtgrijze vleugel', 'In de vlucht lijkt hij bijna wit.'], j: ['Lichtgrijze vleugel', 'In de vlucht lijkt hij bijna wit.'] }
      },
      {
        n: 'flank',
        p: [340, 496],
        z: [350, 490, 2],
        vak: [[340, 492, 110, 40]],
        t: { m: ['Schubjes op de flank', 'Bruinig, met lichte randjes.'], j: ['Lichte flank', 'De schubjes vallen nog niet op.'] }
      },
      {
        n: 'kont',
        p: [676, 506],
        z: [670, 500, 2.1],
        vak: [[670, 500, 60, 50]],
        t: { m: ['Witte kont', 'Goed te zien als hij wegzwemt.'], j: ['Witte kont', 'Goed te zien als hij wegzwemt.'] }
      }
    ],
    les: () => plaatRij('indischegans', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik j 1', 'kleed m', 'kop m', 'tik m 1'])
  },
  flamingo: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Roze snavel met een zwarte punt', j: 'Grijze snavel met een zwarte punt' },
    heel: { m: ['Volwassen', 'Man en vrouw zien er hetzelfde uit.'], j: ['Jonge vogel', 'Grijsbruin, ook aan de poten.'] },
    uit: [210, 140, 300],
    d: [
      {
        n: 'snavel',
        p: [166, 136],
        z: [175, 145, 3],
        vak: [[174, 146, 50, 56]],
        t: { m: ['Knik in de snavel', 'Daarmee zeeft hij eten uit het water.'], j: ['Knik in de snavel', 'Daarmee zeeft hij eten uit het water.'] },
        q: { m: 'de knik in de snavel', j: 'de knik in de snavel' }
      },
      {
        n: 'hals',
        p: [238, 226],
        z: [250, 220, 2.2],
        vak: [[242, 214, 46, 84]],
        t: { m: ['Lange hals', 'In de vlucht steekt hij hem recht vooruit.'], j: ['Lange hals', 'In de vlucht steekt hij hem recht vooruit.'] }
      },
      {
        n: 'roze',
        p: [350, 346],
        z: [345, 335, 2.4],
        vak: [[346, 336, 56, 54]],
        t: { m: ['Felroze vleugelveren', 'In de vlucht zie je ze het best.'], j: ['Bruine vleugelveren', 'Die worden later roze.'] },
        q: { m: 'de felroze vleugelveren' }
      },
      {
        n: 'rug',
        p: [470, 316],
        z: [460, 320, 2.2],
        vak: [[456, 320, 96, 60]],
        t: { m: ['Lichtroze rug', 'Hij wordt roze van zijn eten.'], j: ['Grijsbruine rug', 'Hij heeft nog niet genoeg roze eten gehad.'] },
        q: { m: 'de lichtroze rug', j: 'de grijsbruine rug' }
      },
      {
        n: 'zwart',
        p: [518, 440],
        z: [510, 430, 2.2],
        vak: [[504, 434, 90, 44]],
        t: {
          m: ['Zwarte slagpennen', 'Als hij staat, zie je er maar een stukje van.'],
          j: ['Donkere slagpennen', 'Die heeft hij al van jongs af aan.']
        },
        q: { m: 'de zwarte slagpennen' }
      },
      {
        n: 'poot',
        p: [414, 588],
        z: [440, 590, 1.9],
        vak: [[444, 590, 60, 110]],
        t: { m: ['Lange, roze poten', 'Zo kan hij diep het water in.'], j: ['Lange, grijze poten', 'Die worden later roze.'] },
        q: { m: 'de lange, roze poten', j: 'de lange, grijze poten' }
      }
    ],
    les: () => plaatRij('flamingo', ['tik m 0', 'kleed j', 'tik m 2', 'kop j', 'tik j 5', 'kleed m', 'kop m', 'tik m 4'])
  },
  alexanderparkiet: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Zware, rode snavel en een ring om de hals', v: 'Zware, rode snavel en geen ring' },
    heel: { m: ['Man', 'Alleen hij draagt een ring om zijn hals.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [250, 150, 280],
    d: [
      {
        n: 'snavel',
        p: [196, 120],
        z: [210, 130, 3],
        vak: [[206, 126, 46, 46]],
        t: {
          m: ['Zware, rode snavel', 'Veel groter dan die van de halsbandparkiet.'],
          v: ['Zware, rode snavel', 'Veel groter dan die van de halsbandparkiet.']
        },
        q: { m: 'de zware, rode snavel', v: 'de zware, rode snavel' }
      },
      {
        n: 'ring',
        p: [322, 184],
        z: [290, 185, 2.7],
        vak: [[290, 184, 72, 40]],
        t: { m: ['Ring om de hals', 'Van voren zwart en van achteren roze.'], v: ['Effen groene hals', 'Een ring heeft alleen het mannetje.'] },
        q: { m: 'de ring om de hals', v: 'de effen groene hals' }
      },
      {
        n: 'schouder',
        p: [302, 276],
        z: [302, 276, 2.7],
        vak: [[302, 274, 40, 56]],
        t: { m: ['Rode schoudervlek', 'Hieraan herken je hem meteen.'], v: ['Rode schoudervlek', 'Hieraan herken je haar meteen.'] },
        q: { m: 'de rode schoudervlek', v: 'de rode schoudervlek' }
      },
      {
        n: 'borst',
        p: [224, 340],
        z: [240, 340, 2.1],
        vak: [[232, 330, 46, 90]],
        t: { m: ['Lichtgroene borst', 'Goede schutkleur tussen de blaadjes.'], v: ['Lichtgroene borst', 'Goede schutkleur tussen de blaadjes.'] }
      },
      {
        n: 'vleugel',
        p: [376, 382],
        z: [370, 380, 2.1],
        vak: [[372, 380, 56, 90]],
        t: { m: ['Groene vleugel', 'Met smalle, lichte randjes.'], v: ['Groene vleugel', 'Met smalle, lichte randjes.'] }
      },
      {
        n: 'staart',
        p: [418, 632],
        z: [410, 610, 1.9],
        vak: [[414, 620, 60, 110]],
        t: { m: ['Lange staart', 'Groen, met blauw naar het eind toe.'], v: ['Lange staart', 'Iets korter dan bij de man.'] },
        q: { m: 'de lange staart' }
      }
    ],
    les: () => plaatRij('alexanderparkiet', ['tik m 2', 'kleed v', 'tik m 1', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik v 1'])
  },
  stekelstaart: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Witte wang en een blauwe snavel', v: 'Lichte wang met een donkere streep' },
    heel: { m: ['Man', 'Zo kleurrijk is hij alleen in het voorjaar en de zomer.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [215, 240, 300],
    d: [
      {
        n: 'snavel',
        p: [128, 284],
        z: [145, 280, 2.9],
        vak: [[134, 284, 52, 30]],
        t: { m: ['Helderblauwe snavel', 'In de winter wordt hij grijs.'], v: ['Grijze snavel', 'Breed, om de bodem mee te zeven.'] },
        q: { m: 'de blauwe snavel' }
      },
      {
        n: 'pet',
        p: [262, 178],
        z: [255, 195, 2.4],
        vak: [[256, 188, 76, 40]],
        t: { m: ['Zwarte pet', 'Die loopt door tot onder zijn oog.'], v: ['Bruine pet', 'Die loopt door tot onder haar oog.'] },
        q: { m: 'de zwarte pet' }
      },
      {
        n: 'wang',
        p: [246, 278],
        z: [238, 272, 2.6],
        vak: [[238, 272, 62, 48]],
        t: { m: ['Witte wang', 'Je ziet hem al van heel ver.'], v: ['Lichte wang met een streep', 'De donkere streep loopt er dwars overheen.'] },
        q: { m: 'de witte wang', v: 'de streep over de wang' }
      },
      {
        n: 'flank',
        p: [290, 470],
        z: [300, 465, 2],
        vak: [[296, 462, 100, 60]],
        t: { m: ['Roodbruin lijf', 'In de winter wordt hij grijsbruin.'], v: ['Grijsbruin lijf', 'Met fijne, donkere streepjes.'] },
        q: { m: 'het roodbruine lijf' }
      },
      {
        n: 'rug',
        p: [474, 412],
        z: [480, 410, 2],
        vak: [[474, 410, 100, 40]],
        t: { m: ['Korte vleugels', 'Hij duikt liever dan dat hij vliegt.'], v: ['Korte vleugels', 'Ze duikt liever dan dat ze vliegt.'] }
      },
      {
        n: 'staart',
        p: [684, 372],
        z: [680, 375, 2.2],
        vak: [[682, 372, 60, 66]],
        t: { m: ['Stijve staart', 'Hij steekt hem vaak recht omhoog.'], v: ['Stijve staart', 'Ze steekt hem vaak omhoog.'] },
        q: { m: 'de stijve staart', v: 'de stijve staart' }
      }
    ],
    les: () => plaatRij('stekelstaart', ['tik m 5', 'kleed v', 'tik m 2', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 0'])
  },
  witwangstern: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte pet en een witte wang', w: 'Lichte kop met een donkere vlek achter het oog' },
    heel: { m: ['Zomerkleed', 'Zo zie je hem hier in mei en juni.'], w: ['Winterkleed', 'Zo ziet hij eruit in Afrika.'] },
    uit: [220, 285, 290],
    d: [
      {
        n: 'snavel',
        p: [140, 328],
        z: [165, 320, 2.9],
        vak: [[154, 324, 54, 32]],
        t: { m: ['Rode snavel', 'Donkerrood, als een rijpe kers.'], w: ['Zwarte snavel', 'In de zomer is hij rood.'] },
        q: { m: 'de rode snavel', w: 'de zwarte snavel' }
      },
      {
        n: 'pet',
        p: [262, 264],
        z: [245, 275, 2.9],
        vak: [[246, 272, 66, 34]],
        t: { m: ['Zwarte pet', 'Netjes tot net onder zijn oog.'], w: ['Gestreepte pet', 'Voor op de kop is hij wit.'] },
        q: { m: 'de zwarte pet' }
      },
      {
        n: 'wang',
        p: [246, 352],
        z: [255, 340, 2.8],
        vak: [[250, 338, 56, 36]],
        t: { m: ['Witte wang', 'Daar komt zijn naam vandaan.'], w: ['Witte wang', 'In de winter valt hij minder op.'] },
        q: { m: 'de witte wang' }
      },
      {
        n: 'rug',
        p: [460, 382],
        z: [460, 385, 2.1],
        vak: [[456, 384, 110, 56]],
        t: { m: ['Grijze rug', 'Net iets lichter dan zijn buik.'], w: ['Lichtgrijze rug', 'Bleker dan in de zomer.'] }
      },
      {
        n: 'buik',
        p: [366, 474],
        z: [370, 470, 2.2],
        vak: [[366, 466, 110, 42]],
        t: { m: ['Donkergrijze buik', 'De meeste sterns zijn hier wit.'], w: ['Witte buik', 'In de zomer is die donkergrijs.'] },
        q: { m: 'de donkergrijze buik', w: 'de witte buik' }
      },
      {
        n: 'vleugel',
        p: [660, 512],
        z: [650, 505, 2.2],
        vak: [[640, 502, 90, 40]],
        t: { m: ['Lange vleugelpunten', 'Ze steken voorbij zijn staart.'], w: ['Lange vleugelpunten', 'Ze steken voorbij zijn staart.'] }
      }
    ],
    les: () => plaatRij('witwangstern', ['tik m 2', 'kleed w', 'tik m 4', 'kop w', 'tik w 4', 'kleed m', 'kop m', 'tik m 0'])
  },
  witvleugelstern: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Pikzwarte kop met een donkere snavel', w: 'Witte kop met een donkere oorvlek' },
    heel: { m: ['Zomerkleed', 'Zo trekt hij in mei door ons land.'], w: ['Winterkleed', 'In de nazomer zie je hem half zwart, half wit.'] },
    uit: [220, 285, 290],
    d: [
      {
        n: 'snavel',
        p: [146, 326],
        z: [170, 318, 2.9],
        vak: [[158, 322, 52, 28]],
        t: { m: ['Korte, donkere snavel', 'Met een rode gloed.'], w: ['Korte, zwarte snavel', 'Fijner dan die van de witwangstern.'] }
      },
      {
        n: 'kop',
        p: [262, 268],
        z: [245, 285, 2.9],
        vak: [[250, 284, 70, 54]],
        t: { m: ['Pikzwarte kop', 'Ook zijn wang is zwart.'], w: ['Donkere oorvlek', 'Hij hangt achter het oog, als een koptelefoon.'] },
        q: { m: 'de zwarte kop', w: 'de donkere oorvlek' }
      },
      {
        n: 'borst',
        p: [276, 412],
        z: [280, 410, 2.3],
        vak: [[276, 404, 74, 70]],
        t: { m: ['Zwarte borst', 'Van kop tot buik helemaal zwart.'], w: ['Witte borst', 'Zonder donkere vlek opzij.'] },
        q: { m: 'de zwarte borst', w: 'de witte borst' }
      },
      {
        n: 'vleugel',
        p: [410, 404],
        z: [405, 402, 2.4],
        vak: [[404, 402, 80, 42]],
        t: { m: ['Witte vleugel', 'Hieraan dankt hij zijn naam.'], w: ['Lichtgrijze vleugel', 'Bleker dan bij de zwarte stern.'] },
        q: { m: 'de witte vleugel' }
      },
      {
        n: 'rug',
        p: [512, 374],
        z: [500, 370, 2.3],
        vak: [[494, 368, 90, 44]],
        t: { m: ['Donkere rug', 'In de vlucht zie je hem tussen wit en wit.'], w: ['Lichtgrijze rug', 'Bleek en effen.'] }
      },
      {
        n: 'poot',
        p: [396, 540],
        z: [420, 555, 2.3],
        vak: [[424, 552, 70, 46]],
        t: { m: ['Rode poten', 'Bij de zwarte stern zijn ze donker.'], w: ['Roodbruine poten', 'Doffer dan in de zomer.'] },
        q: { m: 'de rode poten' }
      }
    ],
    les: () => plaatRij('witvleugelstern', ['tik m 3', 'kleed w', 'tik m 5', 'kop w', 'tik w 1', 'kleed m', 'kop m', 'tik m 2'])
  },
  reuzenstern: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte pet en een enorme, rode snavel', w: 'Gestreepte pet en een rode snavel' },
    heel: { m: ['Zomerkleed', 'Zo groot als een flinke meeuw.'], w: ['Winterkleed', 'Alleen zijn pet verandert.'] },
    uit: [205, 300, 310],
    d: [
      {
        n: 'snavel',
        p: [124, 340],
        z: [150, 328, 2.6],
        vak: [[140, 330, 76, 50]],
        t: { m: ['Enorme, rode snavel', 'Met een donker puntje.'], w: ['Enorme, rode snavel', 'Ook in de winter blijft hij rood.'] },
        q: { m: 'de enorme, rode snavel', w: 'de enorme, rode snavel' }
      },
      {
        n: 'pet',
        p: [264, 264],
        z: [250, 275, 2.9],
        vak: [[248, 272, 68, 34]],
        t: { m: ['Zwarte pet', 'In de broedtijd is die helemaal zwart.'], w: ['Gestreepte pet', 'Zwart met witte spikkels.'] },
        q: { m: 'de zwarte pet', w: 'de gestreepte pet' }
      },
      {
        n: 'borst',
        p: [262, 388],
        z: [265, 385, 2.3],
        vak: [[262, 382, 64, 60]],
        t: { m: ['Witte borst', 'Zonder strepen of vlekken.'], w: ['Witte borst', 'Zonder strepen of vlekken.'] }
      },
      {
        n: 'rug',
        p: [460, 382],
        z: [460, 385, 2.1],
        vak: [[456, 384, 110, 56]],
        t: { m: ['Lichtgrijze rug', 'Net als bij veel meeuwen.'], w: ['Lichtgrijze rug', 'Net als bij veel meeuwen.'] }
      },
      {
        n: 'vleugel',
        p: [660, 512],
        z: [650, 505, 2.2],
        vak: [[640, 502, 90, 40]],
        t: { m: ['Lange vleugels', 'Uitgespreid meten ze ruim 1,3 meter.'], w: ['Lange vleugels', 'Uitgespreid meten ze ruim 1,3 meter.'] }
      },
      {
        n: 'poot',
        p: [396, 540],
        z: [420, 555, 2.3],
        vak: [[424, 552, 70, 46]],
        t: { m: ['Zwarte poten', 'De kleinere visdief heeft rode.'], w: ['Zwarte poten', 'De kleinere visdief heeft rode.'] },
        q: { m: 'de zwarte poten' }
      }
    ],
    les: () => plaatRij('reuzenstern', ['tik m 0', 'kleed w', 'tik m 5', 'kop w', 'tik w 1', 'kleed m', 'kop m', 'tik m 1'])
  },
  lachstern: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte pet en een dikke, zwarte snavel', w: 'Witte kop met een donker masker' },
    heel: { m: ['Zomerkleed', 'Van zijn zwarte pet zie je in augustus al minder.'], w: ['Winterkleed', 'Zijn kop wordt bijna helemaal wit.'] },
    uit: [220, 285, 290],
    d: [
      {
        n: 'snavel',
        p: [136, 326],
        z: [165, 320, 2.9],
        vak: [[154, 320, 56, 36]],
        t: {
          m: ['Korte, dikke snavel', 'Helemaal zwart, bijna als die van een meeuw.'],
          w: ['Korte, dikke snavel', 'Helemaal zwart, bijna als die van een meeuw.']
        },
        q: { m: 'de korte, dikke snavel', w: 'de korte, dikke snavel' }
      },
      {
        n: 'kop',
        p: [262, 264],
        z: [250, 280, 2.9],
        vak: [[250, 278, 70, 40]],
        t: { m: ['Zwarte pet', 'Zonder kuifje. De grote stern heeft dat wel.'], w: ['Donker masker', 'Een veeg achter zijn oog.'] },
        q: { m: 'de zwarte pet', w: 'het donkere masker' }
      },
      {
        n: 'borst',
        p: [262, 388],
        z: [265, 385, 2.3],
        vak: [[262, 382, 64, 60]],
        t: { m: ['Witte borst', 'Zonder strepen of vlekken.'], w: ['Witte borst', 'Zonder strepen of vlekken.'] }
      },
      {
        n: 'rug',
        p: [460, 382],
        z: [460, 385, 2.1],
        vak: [[456, 384, 110, 56]],
        t: { m: ['Zilvergrijze rug', 'Heel licht van kleur.'], w: ['Zilvergrijze rug', 'Heel licht van kleur.'] }
      },
      {
        n: 'vleugel',
        p: [660, 512],
        z: [650, 505, 2.2],
        vak: [[640, 502, 90, 40]],
        t: { m: ['Lange vleugels', 'Hij zweeft ermee boven de weilanden.'], w: ['Lange vleugels', 'Hij zweeft ermee boven de weilanden.'] }
      },
      {
        n: 'poot',
        p: [396, 540],
        z: [420, 555, 2.3],
        vak: [[424, 552, 70, 46]],
        t: { m: ['Zwarte poten', 'Vrij lang voor een stern.'], w: ['Zwarte poten', 'Vrij lang voor een stern.'] },
        q: { m: 'de zwarte poten' }
      }
    ],
    les: () => plaatRij('lachstern', ['tik m 0', 'kleed w', 'tik m 1', 'kop w', 'tik w 1', 'kleed m', 'kop m', 'tik m 5'])
  },
  grauwefranjepoot: {
    kl: { v: 'Vrouw', m: 'Man' },
    kop: { v: 'Donkere kop met een witte keel', m: 'Doffere kop met een witte keel' },
    heel: { v: ['Vrouw in de zomer', 'Bij deze vogel is zij het mooist.'], m: ['Man in de zomer', 'Hij zit op de eieren en valt liever niet op.'] },
    uit: [235, 210, 300],
    d: [
      {
        n: 'snavel',
        p: [142, 262],
        z: [175, 245, 2.7],
        vak: [[164, 250, 66, 34]],
        t: {
          m: ['Naalddunne snavel', 'Hij pikt er kleine diertjes mee van het water.'],
          v: ['Naalddunne snavel', 'Ze pikt er kleine diertjes mee van het water.']
        },
        q: { m: 'de naalddunne snavel', v: 'de naalddunne snavel' }
      },
      {
        n: 'keel',
        p: [232, 278],
        z: [240, 270, 2.9],
        vak: [[236, 268, 40, 30]],
        t: { m: ['Witte keel', 'Een helder vlekje onder zijn kop.'], v: ['Witte keel', 'Een helder vlekje onder haar kop.'] },
        q: { m: 'de witte keel', v: 'de witte keel' }
      },
      {
        n: 'hals',
        p: [308, 328],
        z: [300, 300, 2.7],
        vak: [[300, 294, 48, 64]],
        t: { m: ['Lichtbruine hals', 'Veel doffer dan bij het vrouwtje.'], v: ['Roestrode hals', 'In de winter verdwijnt die kleur.'] },
        q: { m: 'de lichtbruine hals', v: 'de roestrode hals' }
      },
      {
        n: 'rug',
        p: [430, 316],
        z: [425, 310, 2.2],
        vak: [[424, 312, 90, 66]],
        t: { m: ['Goudbruine strepen', 'Meer dan bij het vrouwtje.'], v: ['Goudbruine strepen', 'Ze lopen als lijntjes over de rug.'] },
        q: { m: 'de goudbruine strepen', v: 'de goudbruine strepen' }
      },
      {
        n: 'flank',
        p: [384, 436],
        z: [385, 430, 2.3],
        vak: [[384, 430, 100, 46]],
        t: { m: ['Grijze vegen op de flank', 'Zijn buik is wit.'], v: ['Grijze vegen op de flank', 'Haar buik is wit.'] }
      },
      {
        n: 'poot',
        p: [408, 592],
        z: [430, 610, 2.1],
        vak: [[436, 610, 80, 70]],
        t: {
          m: ['Franje aan de tenen', 'Kleine flapjes, handig bij het zwemmen.'],
          v: ['Franje aan de tenen', 'Kleine flapjes, handig bij het zwemmen.']
        }
      }
    ],
    les: () => plaatRij('grauwefranjepoot', ['tik v 2', 'kleed m', 'tik v 1', 'kop m', 'tik m 2', 'kleed v', 'kop v', 'tik v 0'])
  },
  papegaaiduiker: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Bonte snavel en een wit gezicht', w: 'Doffe snavel en een grijs gezicht' },
    heel: { m: ['Zomerkleed', 'Zo zie je hem bij zijn broedhol.'], w: ['Winterkleed', 'Zo dobbert hij soms op onze Noordzee.'] },
    uit: [205, 235, 320],
    d: [
      {
        n: 'snavel',
        p: [112, 262],
        z: [140, 250, 2.6],
        vak: [[134, 252, 56, 62]],
        t: { m: ['Bonte snavel', 'Oranje, geel en blauwgrijs.'], w: ['Doffe snavel', 'De bonte buitenlaag is eraf gevallen.'] },
        q: { m: 'de bonte snavel', w: 'de doffe snavel' }
      },
      {
        n: 'gezicht',
        p: [250, 284],
        z: [240, 250, 2.7],
        vak: [[238, 250, 52, 54]],
        t: { m: ['Wit gezicht', 'Met een rood randje om het oog.'], w: ['Donkergrijs gezicht', 'In de lente wordt het weer wit.'] },
        q: { m: 'het witte gezicht', w: 'het grijze gezicht' }
      },
      {
        n: 'kop',
        p: [268, 178],
        z: [260, 195, 2.6],
        vak: [[262, 184, 70, 40]],
        t: { m: ['Zwarte pet', 'Hij loopt door tot een band om zijn hals.'], w: ['Zwarte pet', 'Hij loopt door tot een band om zijn hals.'] }
      },
      {
        n: 'borst',
        p: [232, 440],
        z: [235, 430, 2.1],
        vak: [[226, 430, 64, 80]],
        t: {
          m: ['Witte borst', 'Van onderen zie je hem haast niet tegen de lucht.'],
          w: ['Witte borst', 'Van onderen zie je hem haast niet tegen de lucht.']
        }
      },
      {
        n: 'vleugel',
        p: [440, 416],
        z: [440, 415, 2],
        vak: [[430, 414, 110, 46]],
        t: {
          m: ['Korte, zwarte vleugels', 'Onder water gebruikt hij ze als roeiriemen.'],
          w: ['Korte, zwarte vleugels', 'Onder water gebruikt hij ze als roeiriemen.']
        },
        q: { m: 'de korte, zwarte vleugels' }
      },
      {
        n: 'staart',
        p: [720, 436],
        z: [700, 440, 2.2],
        vak: [[706, 438, 70, 34]],
        t: { m: ['Kort staartje', 'Zwart, vlak boven een witte kont.'], w: ['Kort staartje', 'Zwart, vlak boven een witte kont.'] }
      }
    ],
    les: () => plaatRij('papegaaiduiker', ['tik m 0', 'kleed w', 'tik m 1', 'kop w', 'tik w 1', 'kleed m', 'kop m', 'tik w 0'])
  },
  kleinealk: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte kop met een kort snaveltje', w: 'Zwarte pet en een witte keel' },
    heel: { m: ['Zomerkleed', 'Zo zit hij op de rotsen in het hoge noorden.'], w: ['Winterkleed', 'Zo zie je hem bij ons, na een storm.'] },
    uit: [215, 235, 300],
    d: [
      {
        n: 'snavel',
        p: [150, 262],
        z: [165, 255, 2.9],
        vak: [[158, 260, 40, 28]],
        t: { m: ['Heel kort snaveltje', 'Goed voor piepkleine kreeftjes.'], w: ['Heel kort snaveltje', 'Goed voor piepkleine kreeftjes.'] },
        q: { m: 'het korte snaveltje', w: 'het korte snaveltje' }
      },
      {
        n: 'kop',
        p: [256, 184],
        z: [240, 205, 2.6],
        vak: [[244, 192, 76, 46]],
        t: { m: ['Zwarte kop', 'Met een wit stipje boven het oog.'], w: ['Zwarte pet', 'Met een wit stipje boven het oog.'] }
      },
      {
        n: 'hals',
        p: [250, 336],
        z: [250, 325, 2.4],
        vak: [[240, 322, 72, 66]],
        t: { m: ['Zwarte keel en borst', 'In de winter worden die wit.'], w: ['Witte keel', 'Het wit loopt door tot achter zijn oog.'] },
        q: { m: 'de zwarte keel en borst', w: 'de witte keel' }
      },
      {
        n: 'buik',
        p: [290, 486],
        z: [300, 480, 2],
        vak: [[290, 480, 110, 44]],
        t: { m: ['Witte buik', 'Scherp afgesneden van het zwart.'], w: ['Witte buik', 'Hij ligt laag op het water.'] }
      },
      {
        n: 'streep',
        p: [474, 410],
        z: [474, 408, 2.7],
        vak: [[474, 408, 66, 36]],
        t: { m: ['Witte streepjes', 'Smalle randjes op zijn schouder.'], w: ['Witte streepjes', 'Smalle randjes op zijn schouder.'] },
        q: { m: 'de witte streepjes op de schouder', w: 'de witte streepjes op de schouder' }
      },
      {
        n: 'staart',
        p: [720, 436],
        z: [700, 440, 2.2],
        vak: [[706, 438, 70, 34]],
        t: { m: ['Kort staartje', 'Alles aan hem is kort.'], w: ['Kort staartje', 'Alles aan hem is kort.'] }
      }
    ],
    les: () => plaatRij('kleinealk', ['tik m 0', 'kleed w', 'tik m 2', 'kop w', 'tik w 2', 'kleed m', 'kop m', 'tik m 4'])
  },
  ijsduiker: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwarte kop en een zware snavel', w: 'Bruine kap en een witte keel' },
    heel: { m: ['Zomerkleed', 'Zo zie je hem op een meer in Canada of IJsland.'], w: ['Winterkleed', 'Zo zie je hem bij ons.'] },
    uit: [205, 205, 310],
    d: [
      {
        n: 'snavel',
        p: [104, 212],
        z: [135, 200, 2.7],
        vak: [[122, 204, 74, 36]],
        t: { m: ['Zware, zwarte snavel', 'Als een flinke dolk.'], w: ['Zware, grijze snavel', 'Dikker dan die van de parelduiker.'] },
        q: { m: 'de zware, zwarte snavel', w: 'de zware, grijze snavel' }
      },
      {
        n: 'kop',
        p: [246, 158],
        z: [230, 175, 2.7],
        vak: [[230, 166, 54, 44]],
        t: { m: ['Zwarte kop', 'Met een groene glans en een rood oog.'], w: ['Donkere kap', 'Bruingrijs, met een steil voorhoofd.'] },
        q: { w: 'de donkere kap' }
      },
      {
        n: 'hals',
        p: [238, 312],
        z: [240, 310, 2.6],
        vak: [[238, 308, 52, 44]],
        t: { m: ['Gestreepte halsband', 'Een rijtje witte streepjes.'], w: ['Donkere hap uit de hals', 'Het bruin steekt een stukje in het wit.'] },
        q: { m: 'de gestreepte halsband', w: 'de donkere hap uit de hals' }
      },
      {
        n: 'borst',
        p: [232, 504],
        z: [240, 495, 2.2],
        vak: [[230, 494, 52, 60]],
        t: { m: ['Witte borst', 'Vaak zie je er maar een randje van.'], w: ['Witte borst', 'Vaak zie je er maar een randje van.'] }
      },
      {
        n: 'rug',
        p: [430, 478],
        z: [430, 475, 2.2],
        vak: [[424, 474, 116, 56]],
        t: { m: ['Dambord op de rug', 'Wit op zwart, in nette rijen.'], w: ['Donkerbruine rug', 'Zonder blokjes.'] },
        q: { m: 'het dambord op de rug' }
      },
      {
        n: 'flank',
        p: [650, 524],
        z: [640, 520, 2.3],
        vak: [[636, 520, 80, 40]],
        t: { m: ['Diep in het water', 'Hij ligt laag, als een onderzeeër.'], w: ['Diep in het water', 'Hij ligt laag, als een onderzeeër.'] }
      }
    ],
    les: () => plaatRij('ijsduiker', ['tik m 4', 'kleed w', 'tik m 2', 'kop w', 'tik w 0', 'kleed m', 'kop m', 'tik w 2'])
  },
  middelstejager: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte pet en een gelige wang', j: 'Grijsbruine kop zonder pet' },
    heel: { m: ['Volwassen', 'Er bestaan ook helemaal donkere vogels.'], j: ['Jonge vogel', 'In de herfst zie je hem langs de kust.'] },
    uit: [210, 250, 300],
    d: [
      {
        n: 'snavel',
        p: [136, 284],
        z: [160, 270, 2.9],
        vak: [[148, 278, 54, 34]],
        t: { m: ['Tweekleurige haaksnavel', 'Licht, met een donkere punt.'], j: ['Tweekleurige haaksnavel', 'Licht, met een donkere punt.'] },
        q: { m: 'de tweekleurige haaksnavel', j: 'de tweekleurige haaksnavel' }
      },
      {
        n: 'pet',
        p: [244, 232],
        z: [230, 245, 2.8],
        vak: [[232, 240, 62, 46]],
        t: { m: ['Zwarte pet', 'Diep over zijn ogen getrokken.'], j: ['Grijsbruine kop', 'Zijn pet krijgt hij later.'] },
        q: { m: 'de zwarte pet' }
      },
      {
        n: 'borst',
        p: [262, 408],
        z: [262, 405, 2.3],
        vak: [[258, 402, 74, 58]],
        t: { m: ['Donkere borstband', 'Vaak vlekkerig, als modderspatten.'], j: ['Grijsbruine borst', 'Zonder scherpe band.'] },
        q: { m: 'de donkere borstband' }
      },
      {
        n: 'vleugel',
        p: [446, 372],
        z: [446, 372, 2.1],
        vak: [[440, 370, 110, 56]],
        t: { m: ['Donkerbruine vleugel', 'In de vlucht zie je een witte vlek.'], j: ['Bruine vleugel met schubjes', 'Met lichte randjes.'] }
      },
      {
        n: 'buik',
        p: [424, 476],
        z: [420, 470, 2.2],
        vak: [[410, 466, 100, 34]],
        t: { m: ['Witte buik', 'Bij donkere vogels is die bruin.'], j: ['Buik met bandjes', 'Fijn gestreept.'] },
        q: { j: 'de buik met bandjes' }
      },
      {
        n: 'staart',
        p: [696, 496],
        z: [700, 505, 2.3],
        vak: [[706, 506, 74, 50]],
        t: { m: ['Lepels aan de staart', 'Een halve slag gedraaid.'], j: ['Korte staart', 'De lepels groeien later.'] },
        q: { m: 'de lepels aan de staart', j: 'de korte staart' }
      }
    ],
    les: () => plaatRij('middelstejager', ['tik m 5', 'kleed j', 'tik m 2', 'kop j', 'tik j 5', 'kleed m', 'kop m', 'tik m 1'])
  },
  rossefranjepoot: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Donkere pet en een witte wang', w: 'Witte kop met een zwart masker' },
    heel: { m: ['Zomerkleed', 'Zo zie je hem op de toendra.'], w: ['Winterkleed', 'Zo zie je hem bij ons.'] },
    uit: [235, 215, 290],
    d: [
      {
        n: 'snavel',
        p: [148, 264],
        z: [180, 245, 2.8],
        vak: [[170, 252, 54, 34]],
        t: { m: ['Gele snavel', 'Met een donkere punt.'], w: ['Donkere snavel', 'Steviger dan bij de grauwe franjepoot.'] },
        q: { m: 'de gele snavel', w: 'de donkere snavel' }
      },
      {
        n: 'wang',
        p: [262, 230],
        z: [250, 225, 2.9],
        vak: [[252, 228, 46, 36]],
        t: { m: ['Witte wang', 'Hij licht op in al dat rood.'], w: ['Zwart masker', 'Een veeg door en achter het oog.'] },
        q: { m: 'de witte wang', w: 'het zwarte masker' }
      },
      {
        n: 'borst',
        p: [256, 384],
        z: [262, 380, 2.3],
        vak: [[256, 374, 64, 80]],
        t: { m: ['Steenrode borst', 'In de winter wordt die wit.'], w: ['Witte borst', 'In de zomer is die steenrood.'] },
        q: { m: 'de steenrode borst', w: 'de witte borst' }
      },
      {
        n: 'rug',
        p: [446, 310],
        z: [440, 310, 2.3],
        vak: [[436, 308, 100, 60]],
        t: { m: ['Rug met gouden randjes', 'Als dakpannen met een lijstje.'], w: ['Effen grijze rug', 'Bijna als een meeuw.'] },
        q: { m: 'de rug met gouden randjes', w: 'de effen grijze rug' }
      },
      {
        n: 'vleugel',
        p: [552, 398],
        z: [545, 395, 2.4],
        vak: [[540, 394, 74, 44]],
        t: { m: ['Grijze vleugel', 'In de vlucht zie je een witte streep.'], w: ['Grijze vleugel', 'In de vlucht zie je een witte streep.'] }
      },
      {
        n: 'water',
        p: [400, 470],
        z: [400, 462, 2.2],
        vak: [[390, 462, 110, 36]],
        t: {
          m: ['Drijft als een kurk', 'Hoog op de golven, ook als het waait.'],
          w: ['Drijft als een kurk', 'Hoog op de golven, ook als het waait.']
        }
      }
    ],
    les: () => plaatRij('rossefranjepoot', ['tik m 2', 'kleed w', 'tik w 1', 'kop w', 'tik m 3', 'kleed m', 'kop m', 'tik w 3'])
  },
  grotepieper: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Lichte wenkbrauw en een stevige snavel', j: 'Lichte wenkbrauw en een gestreepte kruin' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Zo zie je hem hier het vaakst, in oktober.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [106, 182],
        z: [140, 165, 2.9],
        vak: [[126, 172, 48, 28]],
        t: { m: ['Stevige snavel', 'Dikker dan bij andere piepers.'], j: ['Stevige snavel', 'Dikker dan bij andere piepers.'] },
        q: { m: 'de stevige snavel' }
      },
      {
        n: 'brauw',
        p: [238, 136],
        z: [215, 140, 2.8],
        vak: [[206, 138, 64, 26]],
        t: { m: ['Lichte wenkbrauw', 'Hij loopt tot achter het oog.'], j: ['Lichte wenkbrauw', 'Hij loopt tot achter het oog.'] },
        q: { m: 'de lichte wenkbrauw', j: 'de lichte wenkbrauw' }
      },
      {
        n: 'borst',
        p: [176, 296],
        z: [190, 290, 2.3],
        vak: [[182, 292, 56, 70]],
        t: { m: ['Weinig streepjes', 'Alleen boven op de borst.'], j: ['Streepjes op de borst', 'Meer dan bij zijn ouders.'] }
      },
      {
        n: 'flank',
        p: [262, 428],
        z: [270, 425, 2.3],
        vak: [[266, 424, 80, 56]],
        t: { m: ['Warme flank', 'Oranjebeige, zonder strepen.'], j: ['Warme flank', 'Oranjebeige, zonder strepen.'] },
        q: { m: 'de warme flank', j: 'de warme flank' }
      },
      {
        n: 'vleugel',
        p: [384, 372],
        z: [380, 370, 2.1],
        vak: [[376, 368, 84, 86]],
        t: { m: ['Bruine vleugel', 'Met brede, lichte randjes.'], j: ['Bruine vleugel', 'Met nette, bijna witte randjes.'] }
      },
      {
        n: 'poot',
        p: [300, 592],
        z: [310, 600, 2],
        vak: [[292, 592, 84, 74]],
        t: { m: ['Lange poten', 'Hij staat er rechtop mee in het gras.'], j: ['Lange poten', 'Hij staat er rechtop mee in het gras.'] },
        q: { m: 'de lange poten', j: 'de lange poten' }
      }
    ],
    les: () => plaatRij('grotepieper', ['tik m 1', 'kleed j', 'tik m 5', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 0'])
  },
  duinpieper: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bleke kop met een brede, lichte wenkbrauw', j: 'Bleke kop met een donkere teugel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Hij heeft nog schubjes en streepjes.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'teugel',
        p: [112, 178],
        z: [150, 155, 3],
        vak: [[142, 162, 54, 26]],
        t: {
          m: ['Donkere teugel', 'Een streepje van zijn snavel naar zijn oog.'],
          j: ['Donkere teugel', 'Een streepje van zijn snavel naar zijn oog.']
        },
        q: { m: 'de donkere teugel', j: 'de donkere teugel' }
      },
      {
        n: 'brauw',
        p: [238, 136],
        z: [215, 140, 2.8],
        vak: [[206, 138, 64, 26]],
        t: { m: ['Brede, lichte wenkbrauw', 'Die springt er meteen uit.'], j: ['Brede, lichte wenkbrauw', 'Die springt er meteen uit.'] },
        q: { m: 'de brede wenkbrauw', j: 'de brede wenkbrauw' }
      },
      {
        n: 'borst',
        p: [182, 304],
        z: [195, 300, 2.2],
        vak: [[186, 300, 56, 90]],
        t: { m: ['Effen borst', 'Roomkleurig, bijna zonder streepjes.'], j: ['Streepjes op de borst', 'Die verdwijnen als hij ouder wordt.'] },
        q: { m: 'de effen borst', j: 'de streepjes op de borst' }
      },
      {
        n: 'rij',
        p: [300, 286],
        z: [300, 290, 2.6],
        vak: [[302, 288, 60, 40]],
        t: { m: ['Donker rijtje', 'Boven in de vleugel, met lichte randjes.'], j: ['Donker rijtje', 'Boven in de vleugel, met lichte randjes.'] },
        q: { m: 'het donkere rijtje in de vleugel' }
      },
      {
        n: 'rug',
        p: [420, 300],
        z: [410, 300, 2.3],
        vak: [[404, 300, 56, 80]],
        t: { m: ['Zandkleurige rug', 'Tegen het zand zie je hem haast niet.'], j: ['Rug met schubjes', 'Elke veer heeft een licht randje.'] }
      },
      {
        n: 'staart',
        p: [616, 616],
        z: [590, 590, 2.1],
        vak: [[588, 590, 84, 84]],
        t: { m: ['Lange staart', 'Met witte buitenste veren.'], j: ['Lange staart', 'Met witte buitenste veren.'] }
      }
    ],
    les: () => plaatRij('duinpieper', ['tik m 1', 'kleed j', 'tik m 0', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 2'])
  },
  roodkeelpieper: {
    kl: { m: 'Voorjaar', j: 'Jong' },
    kop: { m: 'Steenrode keel en wang', j: 'Bruine kop met een lichte keel' },
    heel: { m: ['In het voorjaar', 'Bij het mannetje is het rood het felst.'], j: ['Jonge vogel', 'In de herfst, zonder een spoor van rood.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [108, 178],
        z: [140, 165, 3],
        vak: [[128, 170, 42, 24]],
        t: { m: ['Dun snaveltje', 'Met een gele basis.'], j: ['Dun snaveltje', 'Met een gele basis.'] }
      },
      {
        n: 'keel',
        p: [180, 234],
        z: [190, 215, 2.6],
        vak: [[186, 212, 60, 62]],
        t: { m: ['Steenrode keel', 'Daar dankt hij zijn naam aan.'], j: ['Lichte keel', 'Met een zwarte streep opzij.'] },
        q: { m: 'de steenrode keel', j: 'de lichte keel' }
      },
      {
        n: 'kruin',
        p: [244, 122],
        z: [230, 125, 2.8],
        vak: [[224, 118, 66, 32]],
        t: { m: ['Gestreepte kruin', 'Bruin met zwarte streepjes.'], j: ['Gestreepte kruin', 'Bruin met zwarte streepjes.'] }
      },
      {
        n: 'streep',
        p: [206, 406],
        z: [230, 400, 2.3],
        vak: [[222, 400, 84, 80]],
        t: { m: ['Zwarte strepen', 'Grof, tot ver op de flank.'], j: ['Heel veel zwarte strepen', 'Veel grover dan bij de graspieper.'] },
        q: { m: 'de zwarte strepen op de flank', j: 'de zwarte strepen' }
      },
      {
        n: 'rug',
        p: [352, 270],
        z: [355, 275, 2.4],
        vak: [[352, 274, 60, 80]],
        t: { m: ['Lichte strepen op de rug', 'Als een paar bretels.'], j: ['Lichte strepen op de rug', 'Als een paar bretels.'] },
        q: { m: 'de lichte strepen op de rug' }
      },
      {
        n: 'staart',
        p: [616, 616],
        z: [590, 590, 2.1],
        vak: [[588, 590, 84, 84]],
        t: { m: ['Donkere staart', 'Met witte buitenste veren.'], j: ['Donkere staart', 'Met witte buitenste veren.'] }
      }
    ],
    les: () => plaatRij('roodkeelpieper', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 4'])
  },
  citroenkwikstaart: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Helemaal gele kop', v: 'Grijze wang met een gele rand' },
    heel: { m: ['Man', 'Zo ziet hij eruit in het voorjaar.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar, maar zonder geel.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [118, 166],
        z: [150, 155, 3],
        vak: [[138, 162, 42, 24]],
        t: { m: ['Zwart snaveltje', 'Daarmee pikt hij vliegjes van de grond.'], v: ['Zwart snaveltje', 'Daarmee pikt ze vliegjes van de grond.'] }
      },
      {
        n: 'kop',
        p: [206, 106],
        z: [205, 130, 2.8],
        vak: [[206, 126, 70, 50]],
        t: { m: ['Citroengele kop', 'Zonder enige tekening.'], v: ['Gele rand om de wang', 'Die loopt helemaal rond.'] },
        q: { m: 'de citroengele kop', v: 'de gele rand om de wang' }
      },
      {
        n: 'band',
        p: [284, 204],
        z: [275, 190, 2.6],
        vak: [[276, 186, 48, 66]],
        t: { m: ['Zwarte band in de nek', 'Als een sjaaltje.'], v: ['Grijze nek', 'De zwarte band heeft alleen de man.'] },
        q: { m: 'de zwarte band in de nek', v: 'de grijze nek' }
      },
      {
        n: 'borst',
        p: [178, 326],
        z: [190, 320, 2.2],
        vak: [[182, 318, 58, 90]],
        t: { m: ['Gele borst', 'Net zo fel als zijn kop.'], v: ['Lichtgele borst', 'Naar beneden toe wordt hij bleker.'] }
      },
      {
        n: 'streep',
        p: [306, 300],
        z: [310, 300, 2.5],
        vak: [[308, 302, 70, 46]],
        t: { m: ['Witte vleugelstrepen', 'Twee brede banen vlak bij elkaar.'], v: ['Witte vleugelstrepen', 'Twee brede banen vlak bij elkaar.'] },
        q: { m: 'de witte vleugelstrepen', v: 'de witte vleugelstrepen' }
      },
      {
        n: 'staart',
        p: [640, 644],
        z: [610, 620, 2],
        vak: [[610, 620, 90, 90]],
        t: { m: ['Lange staart', 'Hij wipt er de hele dag mee.'], v: ['Lange staart', 'Ze wipt er de hele dag mee.'] }
      }
    ],
    les: () => plaatRij('citroenkwikstaart', ['tik m 2', 'kleed v', 'tik m 4', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik v 4'])
  },
  rozespreeuw: {
    kl: { m: 'Man', j: 'Jong' },
    kop: { m: 'Zwarte kop met een kuif', j: 'Zandkleurige kop met een gele snavel' },
    heel: { m: ['Man', 'Het vrouwtje is doffer en heeft een kortere kuif.'], j: ['Jonge vogel', 'Zo zie je hem hier in de herfst.'] },
    uit: [195, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [98, 178],
        z: [130, 165, 3],
        vak: [[112, 172, 50, 28]],
        t: { m: ['Roze snavel', 'Korter dan die van de spreeuw.'], j: ['Gele snavel', 'Bij een jonge spreeuw is hij donker.'] },
        q: { m: 'de roze snavel', j: 'de gele snavel' }
      },
      {
        n: 'kuif',
        p: [276, 130],
        z: [250, 140, 2.6],
        vak: [[256, 136, 72, 56]],
        t: { m: ['Kuif in de nek', 'Als hij zingt, gaat die omhoog.'], j: ['Zandkleurige kop', 'Een kuif krijgt hij later.'] },
        q: { m: 'de kuif in de nek' }
      },
      {
        n: 'borst',
        p: [214, 392],
        z: [220, 390, 2.1],
        vak: [[212, 386, 66, 80]],
        t: { m: ['Roze borst en buik', 'Geen andere spreeuw heeft dat.'], j: ['Lichte borst', 'Met vage streepjes.'] },
        q: { m: 'de roze borst en buik', j: 'de lichte borst' }
      },
      {
        n: 'vleugel',
        p: [366, 376],
        z: [365, 370, 2.1],
        vak: [[362, 370, 80, 90]],
        t: { m: ['Zwarte vleugel', 'Met een blauwgroene glans.'], j: ['Bruine vleugel', 'Donkerder dan de rest, met lichte randjes.'] },
        q: { m: 'de zwarte vleugel', j: 'de bruine vleugel' }
      },
      {
        n: 'rug',
        p: [432, 292],
        z: [420, 290, 2.3],
        vak: [[412, 290, 50, 80]],
        t: { m: ['Roze rug', 'Het lijkt net of hij een rugzakje draagt.'], j: ['Zandkleurige rug', 'Effen, zonder spikkels.'] },
        q: { m: 'de roze rug' }
      },
      {
        n: 'staart',
        p: [592, 622],
        z: [575, 600, 2.2],
        vak: [[570, 596, 70, 76]],
        t: { m: ['Zwarte staart', 'Kort en recht.'], j: ['Bruine staart', 'Kort en recht.'] }
      }
    ],
    les: () => plaatRij('rozespreeuw', ['tik m 2', 'kleed j', 'tik m 1', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 4'])
  },
  korhoen: {
    kl: { m: 'Haan', v: 'Hen' },
    kop: { m: 'Blauwzwart met een rode wenkbrauw', v: 'Bruin met donkere streepjes' },
    heel: { m: ['De haan', 'In het voorjaar zet hij zijn staart uit.'], v: ['De hen', 'Een jonge vogel lijkt op haar.'] },
    uit: [180, 234, 250],
    d: [
      {
        n: 'snavel',
        p: [108, 250],
        z: [145, 245, 2.9],
        vak: [[128, 246, 40, 28]],
        t: {
          m: ['Korte, stevige snavel', 'Daarmee plukt hij knoppen en bessen.'],
          v: ['Korte, stevige snavel', 'Daarmee plukt ze knoppen en bessen.']
        }
      },
      {
        n: 'kam',
        p: [190, 202],
        z: [185, 215, 3],
        vak: [[180, 210, 40, 24]],
        t: { m: ['Rode wenkbrauw', 'Die zwelt op als hij indruk wil maken.'], v: ['Bruine kop', 'Zonder rode kam.'] },
        q: { m: 'de rode wenkbrauw' }
      },
      {
        n: 'hals',
        p: [214, 332],
        z: [215, 320, 2.4],
        vak: [[212, 318, 46, 66]],
        t: { m: ['Blauwe glans', 'Mooi te zien als de zon erop schijnt.'], v: ['Streepjes op de hals', 'Zo valt ze niet op tussen de hei.'] },
        q: { m: 'de blauwe glans op de hals' }
      },
      {
        n: 'streep',
        p: [404, 494],
        z: [405, 490, 2.4],
        vak: [[406, 492, 100, 34]],
        t: { m: ['Witte vleugelstreep', 'In de vlucht is die nog groter.'], v: ['Bandjes op de flank', 'Donker op warm bruin.'] },
        q: { m: 'de witte vleugelstreep', v: 'de bandjes op de flank' }
      },
      {
        n: 'rug',
        p: [372, 390],
        z: [370, 390, 2.2],
        vak: [[368, 388, 110, 60]],
        t: { m: ['Blauwzwarte rug', 'Elke veer heeft een blauw randje.'], v: ['Bruine rug', 'Met zwart en lichte randjes.'] }
      },
      {
        n: 'staart',
        p: [548, 522],
        z: [600, 480, 1.7],
        vak: [[600, 490, 120, 130]],
        t: { m: ['Staart als een lier', 'Met helderwit eronder.'], v: ['Rechte staart', 'Met een heel lichte vork.'] },
        q: { m: 'de staart als een lier' }
      }
    ],
    les: () => plaatRij('korhoen', ['tik m 1', 'kleed v', 'tik m 5', 'kop v', 'tik v 3', 'kleed m', 'kop m', 'tik m 3'])
  },
  bontekraai: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte kop met een stevige snavel', j: 'Donkere kop met blauwgrijze ogen' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Doffer dan zijn ouders.'] },
    uit: [190, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [72, 158],
        z: [110, 150, 2.7],
        vak: [[94, 152, 60, 36]],
        t: { m: ['Stevige zwarte snavel', 'Hij eet er bijna alles mee.'], j: ['Donkere snavel', 'Met een roze mondhoek.'] }
      },
      {
        n: 'oog',
        p: [198, 134],
        z: [180, 130, 3],
        vak: [[172, 128, 30, 28]],
        t: { m: ['Donker oog', 'Bruin, in een zwarte kop.'], j: ['Blauwgrijs oog', 'Later wordt het bruin.'] },
        q: { j: 'het blauwgrijze oog' }
      },
      {
        n: 'nek',
        p: [280, 170],
        z: [285, 180, 2.5],
        vak: [[284, 180, 44, 56]],
        t: { m: ['Grijze nek', 'Scherp afgesneden van de zwarte kop.'], j: ['Grijze nek', 'Iets bruiner dan bij zijn ouders.'] },
        q: { m: 'de grijze nek', j: 'de grijze nek' }
      },
      {
        n: 'bef',
        p: [176, 316],
        z: [180, 310, 2.3],
        vak: [[184, 316, 64, 74]],
        t: { m: ['Zwarte bef', 'Met een rafelige rand.'], j: ['Donkere bef', 'Met een rafelige rand.'] },
        q: { m: 'de zwarte bef', j: 'de donkere bef' }
      },
      {
        n: 'buik',
        p: [278, 438],
        z: [290, 430, 2.1],
        vak: [[286, 432, 90, 64]],
        t: { m: ['Grijze buik', 'Bij de zwarte kraai is die zwart.'], j: ['Grijze buik', 'Bij de zwarte kraai is die zwart.'] },
        q: { m: 'de grijze buik', j: 'de grijze buik' }
      },
      {
        n: 'vleugel',
        p: [424, 372],
        z: [410, 370, 2],
        vak: [[404, 366, 90, 110]],
        t: { m: ['Zwarte vleugel', 'Met een lichte blauwe glans.'], j: ['Bruinzwarte vleugel', 'Zonder glans.'] }
      }
    ],
    les: () => plaatRij('bontekraai', ['tik m 3', 'kleed j', 'tik m 4', 'kop j', 'tik j 1', 'kleed m', 'kop m', 'tik m 2'])
  },
  slangenarend: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruine kap en grote gele ogen', j: 'Lichte kop en grote gele ogen' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Zo zie je hem in de zomer op de hei.'] },
    uit: [250, 130, 270],
    d: [
      {
        n: 'snavel',
        p: [186, 152],
        z: [215, 135, 3],
        vak: [[204, 136, 40, 38]],
        t: { m: ['Kromme snavel', 'Grijs, met een lichte bovenkant.'], j: ['Kromme snavel', 'Grijs, met een lichte bovenkant.'] }
      },
      {
        n: 'oog',
        p: [274, 118],
        z: [255, 120, 3],
        vak: [[252, 120, 36, 30]],
        t: { m: ['Groot geel oog', 'Daarmee ziet hij een slang van heel hoog.'], j: ['Groot geel oog', 'Daarmee ziet hij een slang van heel hoog.'] },
        q: { m: 'het grote gele oog', j: 'het grote gele oog' }
      },
      {
        n: 'kap',
        p: [258, 248],
        z: [260, 240, 2.4],
        vak: [[256, 236, 54, 62]],
        t: { m: ['Bruine kap', 'Tot op de borst, als een capuchon.'], j: ['Bleke borst', 'De kap is nog niet compleet.'] },
        q: { m: 'de bruine kap' }
      },
      {
        n: 'buik',
        p: [300, 420],
        z: [300, 410, 2],
        vak: [[290, 410, 80, 110]],
        t: { m: ['Witte buik met bandjes', 'Van onderen is hij heel licht.'], j: ['Witte buik met bandjes', 'Van onderen is hij heel licht.'] },
        q: { m: 'de witte buik met bandjes', j: 'de witte buik met bandjes' }
      },
      {
        n: 'vleugel',
        p: [470, 330],
        z: [450, 330, 2],
        vak: [[440, 330, 100, 140]],
        t: { m: ['Lange bruine vleugel', 'Hij zweeft er uren mee.'], j: ['Lange bruine vleugel', 'Hij zweeft er uren mee.'] }
      },
      {
        n: 'poot',
        p: [424, 630],
        z: [395, 630, 2.2],
        vak: [[386, 640, 76, 56]],
        t: { m: ['Kale poten met schubben', 'Goed tegen slangenbeten.'], j: ['Kale poten met schubben', 'Goed tegen slangenbeten.'] },
        q: { m: 'de kale poten', j: 'de kale poten' }
      }
    ],
    les: () => plaatRij('slangenarend', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 2'])
  },
  griel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Groot geel oog tussen witte strepen', j: 'Groot geel oog en een fletse kop' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Zijn strepen zijn nog wat vager.'] },
    uit: [210, 204, 270],
    d: [
      {
        n: 'snavel',
        p: [130, 234],
        z: [165, 225, 2.9],
        vak: [[154, 226, 48, 28]],
        t: { m: ['Korte gele snavel', 'Met een zwarte punt.'], j: ['Korte gele snavel', 'Met een zwarte punt.'] },
        q: { m: 'de korte gele snavel', j: 'de korte gele snavel' }
      },
      {
        n: 'oog',
        p: [234, 202],
        z: [215, 200, 3],
        vak: [[212, 202, 30, 30]],
        t: { m: ['Groot geel oog', 'Gemaakt om in het donker te zien.'], j: ['Groot geel oog', 'Gemaakt om in het donker te zien.'] },
        q: { m: 'het grote gele oog', j: 'het grote gele oog' }
      },
      {
        n: 'borst',
        p: [232, 338],
        z: [245, 340, 2.3],
        vak: [[244, 340, 66, 80]],
        t: { m: ['Gestreepte borst', 'Bruine streepjes, als dor gras.'], j: ['Vage streepjes', 'Minder dan bij zijn ouders.'] }
      },
      {
        n: 'streep',
        p: [402, 398],
        z: [410, 400, 2.1],
        vak: [[420, 394, 130, 50]],
        t: { m: ['Witte vleugelstreep', 'Met een zwarte rand.'], j: ['Witte vleugelstreep', 'Met een zwarte rand.'] },
        q: { m: 'de witte vleugelstreep', j: 'de witte vleugelstreep' }
      },
      {
        n: 'rug',
        p: [440, 306],
        z: [430, 310, 2.1],
        vak: [[420, 308, 120, 50]],
        t: { m: ['Zandbruine rug', 'Als hij stilzit, zie je hem niet.'], j: ['Zandbruine rug', 'Met bredere, lichte randjes.'] }
      },
      {
        n: 'poot',
        p: [380, 598],
        z: [390, 590, 2],
        vak: [[390, 600, 76, 84]],
        t: { m: ['Lange gele poten', 'Rennen doet hij liever dan vliegen.'], j: ['Lange gele poten', 'Rennen doet hij liever dan vliegen.'] },
        q: { m: 'de lange gele poten', j: 'de lange gele poten' }
      }
    ],
    les: () => plaatRij('griel', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik j 5', 'kleed m', 'kop m', 'tik m 0'])
  },
  morinelplevier: {
    kl: { m: 'Zomer', j: 'Jong' },
    kop: { m: 'Donkere pet en een witte wenkbrauw', j: 'Bruine pet en een roomgele wenkbrauw' },
    heel: { m: ['Zomerkleed', 'Zo trekt hij in mei door ons land.'], j: ['Jonge vogel', 'Zo rust hij hier in augustus en september.'] },
    uit: [210, 240, 260],
    d: [
      {
        n: 'snavel',
        p: [134, 266],
        z: [165, 262, 3],
        vak: [[150, 264, 42, 26]],
        t: {
          m: ['Dun zwart snaveltje', 'Hij pikt er insecten mee van de grond.'],
          j: ['Dun zwart snaveltje', 'Hij pikt er insecten mee van de grond.']
        }
      },
      {
        n: 'brauw',
        p: [262, 228],
        z: [235, 235, 2.8],
        vak: [[234, 230, 60, 44]],
        t: {
          m: ['Brede witte wenkbrauw', 'In zijn nek komen ze samen als een V.'],
          j: ['Roomgele wenkbrauw', 'In zijn nek komen ze samen als een V.']
        },
        q: { m: 'de brede witte wenkbrauw', j: 'de roomgele wenkbrauw' }
      },
      {
        n: 'band',
        p: [228, 398],
        z: [245, 395, 2.6],
        vak: [[250, 394, 64, 30]],
        t: { m: ['Witte borstband', 'Smal, met een donker randje.'], j: ['Vage borstband', 'Je moet er even naar zoeken.'] },
        q: { m: 'de witte borstband', j: 'de vage borstband' }
      },
      {
        n: 'buik',
        p: [284, 480],
        z: [320, 480, 2.1],
        vak: [[330, 486, 120, 66]],
        t: { m: ['Oranjebruine buik', 'Met een zwarte vlek onderop.'], j: ['Lichte buik', 'Zandkleurig, zonder zwart.'] },
        q: { m: 'de oranjebruine buik', j: 'de lichte buik' }
      },
      {
        n: 'rug',
        p: [430, 360],
        z: [430, 360, 2.1],
        vak: [[420, 356, 120, 56]],
        t: { m: ['Grijsbruine rug', 'Met smalle, warme randjes.'], j: ['Donkere rug', 'Met brede, lichte randen.'] },
        q: { j: 'de donkere rug met lichte randen' }
      },
      {
        n: 'poot',
        p: [416, 600],
        z: [400, 600, 2.3],
        vak: [[390, 610, 70, 56]],
        t: { m: ['Gele poten', 'Kort, voor een snelle sprint.'], j: ['Gele poten', 'Kort, voor een snelle sprint.'] }
      }
    ],
    les: () => plaatRij('morinelplevier', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik j 4', 'kleed m', 'kop m', 'tik m 3'])
  },
  waterspreeuw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruine kop met een witte bef', j: 'Grijze kop met een vuilwitte bef' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Grijs, zonder het roestbruin.'] },
    uit: [205, 235, 280],
    d: [
      {
        n: 'snavel',
        p: [94, 262],
        z: [130, 258, 2.8],
        vak: [[118, 256, 50, 26]],
        t: { m: ['Dunne zwarte snavel', 'Daarmee keert hij steentjes om.'], j: ['Dunne zwarte snavel', 'Daarmee keert hij steentjes om.'] }
      },
      {
        n: 'kop',
        p: [230, 188],
        z: [215, 205, 2.6],
        vak: [[212, 200, 70, 46]],
        t: { m: ['Chocoladebruine kop', 'Zijn ooglid is wit. Dat zie je als hij knippert.'], j: ['Grijze kop', 'Bruin wordt hij pas later.'] }
      },
      {
        n: 'bef',
        p: [206, 328],
        z: [205, 325, 2.3],
        vak: [[204, 328, 72, 74]],
        t: { m: ['Spierwitte bef', 'Je ziet hem van ver, zelfs in het schuim.'], j: ['Vuilwitte bef', 'Met vage vlekjes.'] },
        q: { m: 'de spierwitte bef', j: 'de vuilwitte bef' }
      },
      {
        n: 'band',
        p: [228, 428],
        z: [235, 420, 2.4],
        vak: [[232, 424, 60, 50]],
        t: { m: ['Roestbruine band', 'Die loopt over in een donkere buik.'], j: ['Lichte buik', 'Met grijze schubjes.'] },
        q: { m: 'de roestbruine band' }
      },
      {
        n: 'vleugel',
        p: [400, 320],
        z: [395, 320, 2.2],
        vak: [[390, 322, 110, 70]],
        t: { m: ['Korte ronde vleugel', 'Onder water gebruikt hij hem als roeispaan.'], j: ['Korte ronde vleugel', 'Met lichte randjes.'] },
        q: { m: 'de korte ronde vleugel' }
      },
      {
        n: 'staart',
        p: [590, 256],
        z: [570, 275, 2.2],
        vak: [[566, 272, 70, 56]],
        t: { m: ['Kort staartje', 'Hij wipt ermee als hij knikt.'], j: ['Kort staartje', 'Hij wipt ermee als hij knikt.'] },
        q: { m: 'het korte staartje', j: 'het korte staartje' }
      }
    ],
    les: () => plaatRij('waterspreeuw', ['tik m 2', 'kleed j', 'tik m 3', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 4'])
  },
  krekelzanger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Olijfbruine kop met een vage wenkbrauw', j: 'Warmbruine kop met een vage wenkbrauw' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Warmer van kleur dan zijn ouders.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [108, 166],
        z: [140, 160, 3],
        vak: [[128, 162, 46, 24]],
        t: { m: ['Dun puntig snaveltje', 'Goed voor insecten en spinnen.'], j: ['Dun puntig snaveltje', 'Goed voor insecten en spinnen.'] }
      },
      {
        n: 'kruin',
        p: [226, 110],
        z: [215, 125, 2.8],
        vak: [[212, 120, 70, 40]],
        t: { m: ['Effen kop', 'Met alleen een vage wenkbrauw.'], j: ['Effen kop', 'Met alleen een vage wenkbrauw.'] }
      },
      {
        n: 'borst',
        p: [172, 252],
        z: [180, 265, 2.4],
        vak: [[180, 264, 58, 92]],
        t: { m: ['Wazige strepen', 'Alsof iemand met een natte duim veegde.'], j: ['Wazige strepen', 'Op een gelige borst.'] },
        q: { m: 'de wazige strepen op de borst', j: 'de wazige strepen op de borst' }
      },
      {
        n: 'vleugel',
        p: [360, 350],
        z: [355, 350, 2.1],
        vak: [[352, 350, 90, 90]],
        t: { m: ['Effen vleugel', 'Zonder strepen of vlekken.'], j: ['Effen vleugel', 'Zonder strepen of vlekken.'] }
      },
      {
        n: 'onder',
        p: [448, 526],
        z: [455, 515, 2.4],
        vak: [[456, 518, 72, 40]],
        t: { m: ['Bruine onderstaart', 'Heel lang, tot ver onder de staart.'], j: ['Bruine onderstaart', 'Heel lang, tot ver onder de staart.'] },
        q: { m: 'de lange bruine onderstaart', j: 'de lange bruine onderstaart' }
      },
      {
        n: 'staart',
        p: [620, 640],
        z: [600, 620, 2.2],
        vak: [[598, 620, 76, 76]],
        t: { m: ['Brede, ronde staart', 'De buitenste veren zijn korter.'], j: ['Brede, ronde staart', 'De buitenste veren zijn korter.'] }
      }
    ],
    les: () => plaatRij('krekelzanger', ['tik m 2', 'kleed j', 'tik m 4', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 1'])
  },
  orpheusspotvogel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Gele wang en een lange, brede snavel', j: 'Bleke wang en een lange, brede snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Bleker dan zijn ouders.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [104, 166],
        z: [140, 160, 2.9],
        vak: [[124, 162, 52, 24]],
        t: { m: ['Brede, lange snavel', 'Van onderen oranje.'], j: ['Brede, lange snavel', 'Van onderen oranje.'] },
        q: { m: 'de brede, lange snavel' }
      },
      {
        n: 'kruin',
        p: [224, 98],
        z: [215, 120, 2.8],
        vak: [[212, 112, 66, 40]],
        t: { m: ['Ronde kop', 'Bij de spotvogel is hij puntiger.'], j: ['Ronde kop', 'Bij de spotvogel is hij puntiger.'] }
      },
      {
        n: 'borst',
        p: [182, 300],
        z: [190, 300, 2.2],
        vak: [[186, 300, 60, 96]],
        t: { m: ['Gele borst', 'Warm geel, van keel tot buik.'], j: ['Bleekgele borst', 'Die wordt later feller.'] },
        q: { m: 'de gele borst', j: 'de bleekgele borst' }
      },
      {
        n: 'vleugel',
        p: [362, 360],
        z: [360, 360, 2.1],
        vak: [[354, 356, 90, 90]],
        t: {
          m: ['Effen vleugel', 'Een licht vlak zoals bij de spotvogel ontbreekt.'],
          j: ['Effen vleugel', 'Een licht vlak zoals bij de spotvogel ontbreekt.']
        },
        q: { m: 'de effen vleugel', j: 'de effen vleugel' }
      },
      {
        n: 'punt',
        p: [462, 486],
        z: [465, 485, 2.6],
        vak: [[460, 486, 64, 46]],
        t: {
          m: ['Korte vleugelpunt', 'De spotvogel vliegt verder en heeft een langere.'],
          j: ['Korte vleugelpunt', 'De spotvogel vliegt verder en heeft een langere.']
        },
        q: { m: 'de korte vleugelpunt' }
      },
      {
        n: 'poot',
        p: [318, 560],
        z: [300, 570, 2.6],
        vak: [[296, 566, 60, 48]],
        t: { m: ['Bruinige poten', 'Bij de spotvogel zijn ze blauwgrijs.'], j: ['Bruinige poten', 'Bij de spotvogel zijn ze blauwgrijs.'] },
        q: { m: 'de bruinige poten', j: 'de bruinige poten' }
      }
    ],
    les: () => plaatRij('orpheusspotvogel', ['tik m 3', 'kleed j', 'tik m 2', 'kop j', 'tik j 5', 'kleed m', 'kop m', 'tik m 4'])
  },
  sperwergrasmus: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijze kop met een fel geel oog', j: 'Zandgrijze kop met een donker oog' },
    heel: { m: ['Volwassen', 'Zo zie je hem hier bijna nooit.'], j: ['Jonge vogel', 'Zo zie je hem in september en oktober langs de kust.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [112, 168],
        z: [145, 160, 2.9],
        vak: [[128, 164, 42, 26]],
        t: { m: ['Stevig snaveltje', 'Goed voor insecten en bessen.'], j: ['Stevig snaveltje', 'Goed voor insecten en bessen.'] }
      },
      {
        n: 'oog',
        p: [206, 136],
        z: [195, 140, 3],
        vak: [[188, 144, 34, 30]],
        t: { m: ['Fel geel oog', 'Daardoor kijkt hij altijd een beetje boos.'], j: ['Donker oog', 'Geel wordt het pas later.'] },
        q: { m: 'het felle gele oog', j: 'het donkere oog' }
      },
      {
        n: 'band',
        p: [196, 344],
        z: [205, 340, 2.2],
        vak: [[204, 344, 72, 110]],
        t: { m: ['Golvende bandjes', 'Precies de borst van een sperwer, maar dan klein.'], j: ['Lichte borst', 'Zonder duidelijke bandjes.'] },
        q: { m: 'de golvende bandjes', j: 'de lichte borst' }
      },
      {
        n: 'streep',
        p: [306, 290],
        z: [315, 290, 2.5],
        vak: [[310, 288, 72, 46]],
        t: { m: ['Witte vleugelstrepen', 'Twee dunne, boven elkaar.'], j: ['Lichte vleugelstrepen', 'Let daar in het najaar op.'] },
        q: { m: 'de witte vleugelstrepen', j: 'de lichte vleugelstrepen' }
      },
      {
        n: 'rug',
        p: [424, 300],
        z: [415, 300, 2.3],
        vak: [[408, 300, 54, 84]],
        t: { m: ['Grijze rug', 'Effen, zonder vlekken.'], j: ['Zandgrijze rug', 'Effen, zonder vlekken.'] }
      },
      {
        n: 'staart',
        p: [640, 646],
        z: [610, 620, 2.1],
        vak: [[612, 624, 80, 80]],
        t: { m: ['Lange staart', 'Met witte hoekjes.'], j: ['Lange staart', 'Met lichte hoekjes.'] },
        q: { m: 'de staart met witte hoekjes' }
      }
    ],
    les: () => plaatRij('sperwergrasmus', ['tik m 2', 'kleed j', 'tik m 1', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 5'])
  },
  iberischetjiftjaf: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Gele wenkbrauw en een gele keel', j: 'Vage wenkbrauw en een bleke keel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Aan het uiterlijk alleen herken je hem niet.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [114, 168],
        z: [145, 160, 3],
        vak: [[134, 164, 40, 22]],
        t: { m: ['Fijn snaveltje', 'Hij plukt er luizen en muggen mee.'], j: ['Fijn snaveltje', 'Hij plukt er luizen en muggen mee.'] }
      },
      {
        n: 'brauw',
        p: [240, 136],
        z: [210, 135, 2.9],
        vak: [[206, 134, 64, 28]],
        t: { m: ['Gele wenkbrauw', 'Geler dan bij onze tjiftjaf.'], j: ['Vage wenkbrauw', 'Die wordt later geler.'] },
        q: { m: 'de gele wenkbrauw', j: 'de vage wenkbrauw' }
      },
      {
        n: 'keel',
        p: [176, 250],
        z: [185, 245, 2.4],
        vak: [[182, 240, 56, 66]],
        t: { m: ['Lichtgele keel', 'Net een beetje citroen.'], j: ['Bleke keel', 'Met een vleugje geel.'] },
        q: { m: 'de lichtgele keel' }
      },
      {
        n: 'buik',
        p: [262, 442],
        z: [270, 435, 2.1],
        vak: [[268, 434, 90, 60]],
        t: { m: ['Witte buik', 'Schoner wit dan bij onze tjiftjaf.'], j: ['Lichte buik', 'Iets geler dan bij zijn ouders.'] },
        q: { m: 'de witte buik', j: 'de lichte buik' }
      },
      {
        n: 'vleugel',
        p: [370, 340],
        z: [370, 340, 2.1],
        vak: [[362, 340, 90, 96]],
        t: { m: ['Groene vleugel', 'Met groengele randjes.'], j: ['Groenbruine vleugel', 'Met lichte randjes.'] }
      },
      {
        n: 'poot',
        p: [322, 558],
        z: [310, 570, 2.6],
        vak: [[304, 566, 60, 48]],
        t: { m: ['Bruine poten', 'Die van onze tjiftjaf zijn bijna zwart.'], j: ['Bruine poten', 'Die van onze tjiftjaf zijn bijna zwart.'] },
        q: { m: 'de bruine poten', j: 'de bruine poten' }
      }
    ],
    les: () => plaatRij('iberischetjiftjaf', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik j 5', 'kleed m', 'kop m', 'tik m 2'])
  },
  dwerggans: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte bles en een gele oogring', j: 'Bruine kop en een gele oogring' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'De bles komt in de loop van de winter.'] },
    uit: [205, 190, 270],
    d: [
      {
        n: 'snavel',
        p: [136, 212],
        z: [165, 190, 2.8],
        vak: [[156, 190, 44, 40]],
        t: { m: ['Klein roze snaveltje', 'Korter dan bij de kolgans.'], j: ['Klein roze snaveltje', 'Korter dan bij de kolgans.'] },
        q: { m: 'het kleine roze snaveltje' }
      },
      {
        n: 'bles',
        p: [190, 136],
        z: [205, 150, 2.8],
        vak: [[202, 148, 46, 34]],
        t: { m: ['Witte bles', 'Die loopt door tot boven op zijn kop.'], j: ['Nog geen bles', 'Hij heeft alleen een donker voorhoofd.'] },
        q: { m: 'de witte bles' }
      },
      {
        n: 'oog',
        p: [274, 178],
        z: [230, 165, 3],
        vak: [[226, 160, 34, 32]],
        t: { m: ['Gele oogring', 'Het beste kenmerk, ook van ver.'], j: ['Gele oogring', 'Die heeft hij al als jonkie.'] },
        q: { m: 'de gele oogring', j: 'de gele oogring' }
      },
      {
        n: 'buik',
        p: [260, 516],
        z: [280, 515, 2.2],
        vak: [[300, 524, 110, 42]],
        t: { m: ['Zwarte vlekken op de buik', 'Minder dan bij de kolgans.'], j: ['Effen buik', 'De zwarte vlekken komen later.'] },
        q: { m: 'de zwarte vlekken op de buik', j: 'de effen buik' }
      },
      {
        n: 'vleugel',
        p: [480, 420],
        z: [480, 420, 2],
        vak: [[470, 418, 130, 50]],
        t: { m: ['Lange vleugel', 'De punt steekt voorbij zijn staart.'], j: ['Lange vleugel', 'De punt steekt voorbij zijn staart.'] }
      },
      {
        n: 'kont',
        p: [680, 510],
        z: [660, 500, 2.2],
        vak: [[664, 500, 70, 54]],
        t: { m: ['Witte onderstaart', 'Die hebben alle ganzen.'], j: ['Witte onderstaart', 'Die hebben alle ganzen.'] }
      }
    ],
    les: () => plaatRij('dwerggans', ['tik m 2', 'kleed j', 'tik m 1', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 3'])
  },
  sneeuwgans: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte kop met een roze snavel', j: 'Grijze kop met een donkere snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Vuilgrijs in zijn eerste winter.'] },
    uit: [205, 170, 270],
    d: [
      {
        n: 'snavel',
        p: [122, 184],
        z: [155, 165, 2.8],
        vak: [[146, 168, 50, 44]],
        t: { m: ['Roze snavel met een grijns', 'De donkere rand lijkt op een lach.'], j: ['Donkere snavel', 'Roze wordt hij later.'] },
        q: { m: 'de roze snavel met een grijns', j: 'de donkere snavel' }
      },
      {
        n: 'kop',
        p: [240, 126],
        z: [225, 140, 2.7],
        vak: [[222, 136, 56, 44]],
        t: { m: ['Witte kop', 'Soms roestbruin van het wroeten.'], j: ['Lichtgrijze kop', 'Met een grijze nek.'] }
      },
      {
        n: 'hals',
        p: [244, 270],
        z: [240, 270, 2.3],
        vak: [[238, 268, 60, 70]],
        t: { m: ['Korte, stevige hals', 'Een zwaan heeft een veel langere.'], j: ['Korte, stevige hals', 'Een zwaan heeft een veel langere.'] }
      },
      {
        n: 'rug',
        p: [430, 398],
        z: [430, 400, 2],
        vak: [[420, 400, 130, 44]],
        t: { m: ['Spierwitte rug', 'Zo wit als de rijp.'], j: ['Grijze rug', 'Met lichte randjes.'] },
        q: { m: 'de spierwitte rug', j: 'de grijze rug' }
      },
      {
        n: 'punt',
        p: [626, 462],
        z: [600, 460, 2.2],
        vak: [[610, 462, 90, 34]],
        t: { m: ['Zwarte vleugelpunt', 'In de vlucht zie je die van heel ver.'], j: ['Zwarte vleugelpunt', 'In de vlucht zie je die van heel ver.'] },
        q: { m: 'de zwarte vleugelpunt', j: 'de zwarte vleugelpunt' }
      },
      {
        n: 'buik',
        p: [300, 512],
        z: [330, 510, 2.1],
        vak: [[330, 508, 130, 50]],
        t: { m: ['Witte buik', 'Zonder een enkele vlek.'], j: ['Lichte buik', 'Vuilwit, zonder vlekken.'] }
      }
    ],
    les: () => plaatRij('sneeuwgans', ['tik m 4', 'kleed j', 'tik m 0', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 3'])
  },
  taigarietgans: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Donkere kop met een oranje snavel', j: 'Bruine kop met een doffe snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Fletser dan zijn ouders.'] },
    uit: [195, 150, 280],
    d: [
      {
        n: 'snavel',
        p: [100, 184],
        z: [140, 155, 2.7],
        vak: [[136, 156, 60, 46]],
        t: { m: ['Lange oranje snavel', 'Met zwart aan de basis en de punt.'], j: ['Lange snavel', 'Doffer oranje dan bij zijn ouders.'] },
        q: { m: 'de lange oranje snavel', j: 'de lange snavel' }
      },
      {
        n: 'kop',
        p: [236, 106],
        z: [220, 125, 2.7],
        vak: [[218, 122, 56, 44]],
        t: { m: ['Donkerbruine kop', 'Plat voorhoofd, dat overgaat in de snavel.'], j: ['Bruine kop', 'Plat voorhoofd, dat overgaat in de snavel.'] }
      },
      {
        n: 'hals',
        p: [240, 260],
        z: [240, 250, 2.2],
        vak: [[238, 246, 60, 84]],
        t: { m: ['Lange hals', 'Slanker dan bij de toendrarietgans.'], j: ['Lange hals', 'Slanker dan bij de toendrarietgans.'] },
        q: { m: 'de lange hals', j: 'de lange hals' }
      },
      {
        n: 'vleugel',
        p: [480, 420],
        z: [480, 420, 2],
        vak: [[470, 418, 130, 50]],
        t: { m: ['Bruine vleugel', 'Met nette, lichte randjes.'], j: ['Bruine vleugel', 'Met nette, lichte randjes.'] }
      },
      {
        n: 'flank',
        p: [330, 512],
        z: [360, 505, 2.1],
        vak: [[380, 506, 140, 50]],
        t: { m: ['Geschubde flank', 'Bruin, met lichte randen.'], j: ['Geschubde flank', 'Bruin, met lichte randen.'] }
      },
      {
        n: 'kont',
        p: [680, 510],
        z: [660, 500, 2.2],
        vak: [[664, 500, 70, 54]],
        t: { m: ['Witte onderstaart', 'Met een donkere staart erboven.'], j: ['Witte onderstaart', 'Met een donkere staart erboven.'] }
      }
    ],
    les: () => plaatRij('taigarietgans', ['tik m 0', 'kleed j', 'tik m 2', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 4'])
  },
  pontischemeeuw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte kop met een klein donker oog', j: 'Witte kop met een zwarte snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Zo zie je hem hier in de herfst en winter.'] },
    uit: [200, 260, 280],
    d: [
      {
        n: 'snavel',
        p: [100, 290],
        z: [135, 285, 2.8],
        vak: [[128, 284, 56, 30]],
        t: { m: ['Lange, slanke snavel', 'Bleekgeel, met een rode vlek.'], j: ['Lange, zwarte snavel', 'Slank en bijna recht.'] },
        q: { m: 'de lange, slanke snavel', j: 'de lange, zwarte snavel' }
      },
      {
        n: 'oog',
        p: [212, 236],
        z: [215, 250, 2.9],
        vak: [[206, 250, 32, 30]],
        t: { m: ['Klein donker oog', 'De zilvermeeuw kijkt met een geel oog.'], j: ['Donker oog', 'Klein, in een witte kop.'] },
        q: { m: 'het kleine donkere oog' }
      },
      {
        n: 'nek',
        p: [298, 290],
        z: [290, 295, 2.5],
        vak: [[286, 296, 48, 60]],
        t: { m: ['Schone, witte nek', 'Ook midden in de winter.'], j: ['Sjaaltje van streepjes', 'Alleen in de nek. De rest van de kop is wit.'] },
        q: { j: 'het sjaaltje van streepjes' }
      },
      {
        n: 'rug',
        p: [440, 364],
        z: [440, 370, 2],
        vak: [[430, 370, 130, 56]],
        t: { m: ['Grijze rug', 'Iets donkerder dan bij de zilvermeeuw.'], j: ['Bruine rug', 'Elke veer heeft een licht randje.'] }
      },
      {
        n: 'punt',
        p: [640, 486],
        z: [620, 482, 2.2],
        vak: [[630, 484, 90, 34]],
        t: { m: ['Zwarte vleugelpunt', 'Met witte vlekken.'], j: ['Donkere vleugelpunt', 'Nog zonder witte vlekken.'] },
        q: { m: 'de zwarte vleugelpunt' }
      },
      {
        n: 'poot',
        p: [402, 546],
        z: [400, 545, 2.4],
        vak: [[400, 548, 70, 52]],
        t: { m: ['Bleke poten', 'Geelroze, nooit felgeel.'], j: ['Bleke poten', 'Rozig.'] },
        q: { m: 'de bleke poten', j: 'de bleke poten' }
      }
    ],
    les: () => plaatRij('pontischemeeuw', ['tik m 1', 'kleed j', 'tik m 0', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 5'])
  },
  amerikaansesmient: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Crèmewit voorhoofd en een groene band', v: 'Grijze kop vol spikkels' },
    heel: { m: ['Man', 'Vanaf de late herfst is hij op zijn mooist.'], v: ['Vrouw', 'Een jonge vogel lijkt op haar.'] },
    uit: [215, 240, 280],
    d: [
      {
        n: 'snavel',
        p: [122, 284],
        z: [150, 270, 2.8],
        vak: [[146, 270, 46, 34]],
        t: { m: ['Klein blauwgrijs snaveltje', 'Met een zwart puntje.'], v: ['Klein blauwgrijs snaveltje', 'Met een zwart puntje.'] }
      },
      {
        n: 'voorhoofd',
        p: [206, 178],
        z: [210, 195, 2.8],
        vak: [[206, 186, 48, 32]],
        t: { m: ['Crèmewit voorhoofd', 'Bij onze smient is het boterkleurig.'], v: ['Grijze kruin', 'Met donkere spikkels.'] },
        q: { m: 'het crèmewitte voorhoofd' }
      },
      {
        n: 'band',
        p: [292, 260],
        z: [270, 250, 2.6],
        vak: [[274, 254, 44, 70]],
        t: { m: ['Groene band', 'Hij begint bij het oog en loopt de nek in.'], v: ['Grijze hals', 'Steekt af tegen de warme borst.'] },
        q: { m: 'de groene band', v: 'de grijze hals' }
      },
      {
        n: 'borst',
        p: [216, 430],
        z: [220, 430, 2.1],
        vak: [[222, 430, 66, 90]],
        t: { m: ['Roze-bruine borst', 'Bij onze smient zijn de flanken grijs.'], v: ['Oranjebruine borst', 'Warmer van kleur dan haar kop.'] },
        q: { m: 'de roze-bruine borst', v: 'de oranjebruine borst' }
      },
      {
        n: 'spiegel',
        p: [524, 436],
        z: [530, 436, 2.4],
        vak: [[530, 438, 70, 36]],
        t: { m: ['Groene spiegel', 'Een glimmend vlak in de vleugel.'], v: ['Donkergroene spiegel', 'Een glimmend vlak in de vleugel.'] },
        q: { m: 'de groene spiegel' }
      },
      {
        n: 'kont',
        p: [674, 498],
        z: [640, 500, 2.2],
        vak: [[648, 494, 80, 60]],
        t: { m: ['Zwarte onderstaart', 'Met een witte vlek ervoor.'], v: ['Bruine onderstaart', 'Met vlekjes, net als haar rug.'] },
        q: { m: 'de zwarte onderstaart' }
      }
    ],
    les: () => plaatRij('amerikaansesmient', ['tik m 2', 'kleed v', 'tik m 1', 'kop v', 'tik v 3', 'kleed m', 'kop m', 'tik m 5'])
  },
  humesbladkoning: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijsgroene kop met een lichte wenkbrauw', j: 'Grijzige kop met een lichte wenkbrauw' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Zo zie je hem hier het vaakst.'] },
    uit: [200, 152, 270],
    d: [
      {
        n: 'snavel',
        p: [120, 168],
        z: [147, 154, 3],
        vak: [[133, 166, 50, 24]],
        t: { m: ['Donker snaveltje', 'Bij de bladkoning is het lichter.'], j: ['Donker snaveltje', 'Bij de bladkoning is het lichter.'] },
        q: { m: 'het donkere snaveltje', j: 'het donkere snaveltje' }
      },
      {
        n: 'wenkbrauw',
        p: [223, 129],
        z: [210, 139, 2.8],
        vak: [[217, 137, 66, 34]],
        t: { m: ['Lichte wenkbrauw', 'Crèmewit, bijna zonder geel.'], j: ['Lichte wenkbrauw', 'Crèmewit, bijna zonder geel.'] },
        q: { m: 'de lichte wenkbrauw', j: 'de lichte wenkbrauw' }
      },
      {
        n: 'streep',
        p: [320, 325],
        z: [327, 318, 2.4],
        vak: [[328, 319, 60, 60]],
        t: {
          m: ['Brede vleugelstreep', 'De tweede, hoger op de vleugel, is vaag.'],
          j: ['Brede vleugelstreep', 'De tweede, hoger op de vleugel, is vaag.']
        },
        q: { m: 'de brede vleugelstreep', j: 'de brede vleugelstreep' }
      },
      {
        n: 'borst',
        p: [178, 284],
        z: [186, 284, 2.2],
        vak: [[182, 284, 56, 100]],
        t: { m: ['Vuilwitte borst', 'Zonder strepen.'], j: ['Vuilwitte borst', 'Zonder strepen.'] }
      },
      {
        n: 'rug',
        p: [394, 265],
        z: [385, 270, 2.2],
        vak: [[386, 265, 70, 80]],
        t: { m: ['Grijsgroene rug', 'De bladkoning is groener.'], j: ['Grijsgroene rug', 'De bladkoning is groener.'] },
        q: { m: 'de grijsgroene rug', j: 'de grijsgroene rug' }
      },
      {
        n: 'poot',
        p: [283, 556],
        z: [293, 556, 2.5],
        vak: [[293, 560, 70, 60]],
        t: { m: ['Donkere pootjes', 'Dun als draadjes.'], j: ['Donkere pootjes', 'Dun als draadjes.'] }
      }
    ],
    les: () => plaatRij('humesbladkoning', ['tik m 2', 'kleed j', 'tik m 1', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 4'])
  },
  pallasboszanger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Groene kop met felgele strepen', j: 'Groene kop met lichtgele strepen' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Iets doffer van kleur.'] },
    uit: [200, 150, 270],
    d: [
      {
        n: 'kruin',
        p: [238, 83],
        z: [215, 105, 2.8],
        vak: [[211, 100, 70, 34]],
        t: {
          m: ['Gele streep over de kruin', 'Precies in het midden, tussen twee donkere.'],
          j: ['Gele streep over de kruin', 'Precies in het midden, tussen twee donkere.']
        },
        q: { m: 'de gele streep over de kruin', j: 'de gele streep over de kruin' }
      },
      {
        n: 'wenkbrauw',
        p: [162, 141],
        z: [191, 144, 2.9],
        vak: [[197, 141, 66, 26]],
        t: { m: ['Gele wenkbrauw', 'Het felst vlak bij de snavel.'], j: ['Gele wenkbrauw', 'Het felst vlak bij de snavel.'] },
        q: { m: 'de gele wenkbrauw', j: 'de gele wenkbrauw' }
      },
      {
        n: 'strepen',
        p: [331, 312],
        z: [322, 309, 2.3],
        vak: [[318, 306, 70, 70]],
        t: { m: ['Twee gele vleugelstrepen', 'De onderste is het breedst.'], j: ['Twee gele vleugelstrepen', 'De onderste is het breedst.'] },
        q: { m: 'de twee gele vleugelstrepen', j: 'de twee gele vleugelstrepen' }
      },
      {
        n: 'borst',
        p: [178, 294],
        z: [186, 294, 2.2],
        vak: [[182, 284, 56, 100]],
        t: { m: ['Witte borst', 'Zonder een streepje.'], j: ['Witte borst', 'Zonder een streepje.'] }
      },
      {
        n: 'stuit',
        p: [487, 480],
        z: [477, 469, 2.6],
        vak: [[487, 478, 60, 40]],
        t: { m: ['Gele stuit', 'Die zie je als hij fladdert voor een blaadje.'], j: ['Gele stuit', 'Die zie je als hij fladdert voor een blaadje.'] },
        q: { m: 'de gele stuit' }
      },
      {
        n: 'staart',
        p: [604, 604],
        z: [584, 585, 2.2],
        vak: [[594, 595, 70, 76]],
        t: {
          m: ['Kort groen staartje', 'Hij is net zo klein als een goudhaan.'],
          j: ['Kort groen staartje', 'Hij is net zo klein als een goudhaan.']
        }
      }
    ],
    les: () => plaatRij('pallasboszanger', ['tik m 2', 'kleed j', 'tik m 0', 'kop j', 'tik j 1', 'kleed m', 'kop m', 'tik m 4'])
  },
  grauwefitis: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijsgroene kop met een lange wenkbrauw', j: 'Lichte kop met een lange wenkbrauw' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met verse veren in de herfst.'] },
    uit: [200, 152, 270],
    d: [
      {
        n: 'snavel',
        p: [120, 168],
        z: [147, 154, 3],
        vak: [[133, 166, 50, 24]],
        t: {
          m: ['Snavel in twee kleuren', 'Donker van boven, licht van onderen.'],
          j: ['Snavel in twee kleuren', 'Donker van boven, licht van onderen.']
        },
        q: { m: 'de snavel in twee kleuren', j: 'de snavel in twee kleuren' }
      },
      {
        n: 'wenkbrauw',
        p: [223, 129],
        z: [210, 139, 2.8],
        vak: [[217, 137, 66, 34]],
        t: { m: ['Lange, lichte wenkbrauw', 'Hij begint al boven de snavel.'], j: ['Lange, lichte wenkbrauw', 'Hij begint al boven de snavel.'] },
        q: { m: 'de lange, lichte wenkbrauw', j: 'de lange, lichte wenkbrauw' }
      },
      {
        n: 'streep',
        p: [320, 324],
        z: [322, 323, 2.5],
        vak: [[324, 323, 54, 56]],
        t: { m: ['Dun vleugelstreepje', 'In de zomer is het soms bijna weg.'], j: ['Vleugelstreepje', 'Duidelijker dan bij zijn ouders.'] },
        q: { m: 'het dunne vleugelstreepje', j: 'het vleugelstreepje' }
      },
      {
        n: 'borst',
        p: [178, 284],
        z: [186, 284, 2.2],
        vak: [[182, 284, 56, 100]],
        t: { m: ['Vuilwitte borst', 'De fitis is hier geel.'], j: ['Vuilwitte borst', 'De fitis is hier geel.'] },
        q: { m: 'de vuilwitte borst' }
      },
      {
        n: 'rug',
        p: [394, 265],
        z: [385, 270, 2.2],
        vak: [[386, 265, 70, 80]],
        t: { m: ['Grijsgroene rug', 'Effen, zonder vlekken.'], j: ['Grijsgroene rug', 'Effen, zonder vlekken.'] }
      },
      {
        n: 'staart',
        p: [584, 595],
        z: [574, 585, 2.2],
        vak: [[580, 585, 76, 70]],
        t: { m: ['Effen staart', 'Zonder wit.'], j: ['Effen staart', 'Zonder wit.'] }
      }
    ],
    les: () => plaatRij('grauwefitis', ['tik m 1', 'kleed j', 'tik m 2', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 3'])
  },
  taigaboomkruiper: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Witte wenkbrauw en een krom snaveltje', j: 'Lichte wenkbrauw en een krom snaveltje' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Fletser, met rondere vlekjes.'] },
    uit: [468, 139, 280],
    d: [
      {
        n: 'snavel',
        p: [413, 46],
        z: [429, 81, 2.8],
        vak: [[427, 73, 54, 56]],
        t: { m: ['Krom snaveltje', 'Iets korter dan bij de boomkruiper.'], j: ['Krom snaveltje', 'Iets korter dan bij de boomkruiper.'] },
        q: { m: 'het kromme snaveltje', j: 'het kromme snaveltje' }
      },
      {
        n: 'wenkbrauw',
        p: [493, 118],
        z: [482, 144, 2.8],
        vak: [[487, 145, 44, 60]],
        t: { m: ['Witte wenkbrauw', 'Helder wit, van snavel tot nek.'], j: ['Lichte wenkbrauw', 'Van snavel tot nek.'] },
        q: { m: 'de witte wenkbrauw', j: 'de lichte wenkbrauw' }
      },
      {
        n: 'buik',
        p: [390, 275],
        z: [395, 284, 2.2],
        vak: [[394, 284, 60, 140]],
        t: { m: ['Sneeuwwitte buik', 'Bij de boomkruiper is de flank bruinig.'], j: ['Witte buik', 'Bij de boomkruiper is de flank bruinig.'] },
        q: { m: 'de sneeuwwitte buik', j: 'de witte buik' }
      },
      {
        n: 'rug',
        p: [541, 304],
        z: [531, 304, 2.4],
        vak: [[536, 314, 40, 120]],
        t: { m: ['Gespikkelde rug', 'Precies de kleur van boomschors.'], j: ['Gespikkelde rug', 'Precies de kleur van boomschors.'] }
      },
      {
        n: 'klauw',
        p: [293, 381],
        z: [302, 343, 2.5],
        vak: [[304, 343, 60, 70]],
        t: { m: ['Lange, kromme nagels', 'Daarmee hangt hij aan de schors.'], j: ['Lange, kromme nagels', 'Daarmee hangt hij aan de schors.'] }
      },
      {
        n: 'staart',
        p: [464, 604],
        z: [463, 585, 2.1],
        vak: [[462, 595, 50, 100]],
        t: { m: ['Stijve staart', 'Die gebruikt hij als steuntje.'], j: ['Stijve staart', 'Die gebruikt hij als steuntje.'] },
        q: { m: 'de stijve staart', j: 'de stijve staart' }
      }
    ],
    les: () => plaatRij('taigaboomkruiper', ['tik m 2', 'kleed j', 'tik m 0', 'kop j', 'tik j 1', 'kleed m', 'kop m', 'tik m 5'])
  },
  kleinebarmsijs: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Rode pet, zwart kinnetje en een roze borst', v: 'Rode pet, zwart kinnetje en een beige borst' },
    heel: { m: ['Man', 'In het voorjaar is hij het rozest.'], v: ['Vrouw', 'Zonder roze op de borst.'] },
    uit: [200, 158, 270],
    d: [
      {
        n: 'pet',
        p: [192, 108],
        z: [195, 120, 2.9],
        vak: [[190, 112, 54, 36]],
        t: { m: ['Rode pet', 'Fel als een klaproos.'], v: ['Rode pet', 'Die heeft zij ook.'] },
        q: { m: 'de rode pet', v: 'de rode pet' }
      },
      {
        n: 'kin',
        p: [153, 199],
        z: [171, 188, 3],
        vak: [[155, 197, 30, 28]],
        t: { m: ['Zwart kinnetje', 'Alsof hij in de inkt heeft geknoeid.'], v: ['Zwart kinnetje', 'Alsof zij in de inkt heeft geknoeid.'] },
        q: { m: 'het zwarte kinnetje', v: 'het zwarte kinnetje' }
      },
      {
        n: 'borst',
        p: [195, 304],
        z: [205, 304, 2.2],
        vak: [[199, 294, 60, 90]],
        t: { m: ['Roze borst', 'Alleen het mannetje heeft die.'], v: ['Beige borst', 'Met donkere streepjes opzij.'] },
        q: { m: 'de roze borst', v: 'de beige borst' }
      },
      {
        n: 'streep',
        p: [322, 312],
        z: [317, 318, 2.5],
        vak: [[320, 317, 54, 56]],
        t: { m: ['Beige vleugelstreep', 'Bij de grote barmsijs is hij wit.'], v: ['Beige vleugelstreep', 'Bij de grote barmsijs is hij wit.'] },
        q: { m: 'de beige vleugelstreep', v: 'de beige vleugelstreep' }
      },
      {
        n: 'flank',
        p: [289, 465],
        z: [293, 459, 2.3],
        vak: [[293, 459, 100, 50]],
        t: { m: ['Gestreepte flank', 'Warmbruin, met donkere strepen.'], v: ['Gestreepte flank', 'Warmbruin, met donkere strepen.'] }
      },
      {
        n: 'staart',
        p: [584, 595],
        z: [565, 575, 2.2],
        vak: [[569, 577, 70, 66]],
        t: { m: ['Staart met een inkeping', 'Zoals bij veel vinken.'], v: ['Staart met een inkeping', 'Zoals bij veel vinken.'] }
      }
    ],
    les: () => plaatRij('kleinebarmsijs', ['tik m 2', 'kleed v', 'tik m 0', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 3'])
  },
  noordsepijlstormvogel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zwarte pet en een witte keel', j: 'Zwarte pet en een witte keel, meteen al' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Vliegt alleen en in het donker naar zee.'] },
    uit: [210, 275, 270],
    d: [
      {
        n: 'snavel',
        p: [122, 310],
        z: [152, 299, 2.8],
        vak: [[143, 306, 54, 26]],
        t: { m: ['Dunne haaksnavel', 'Met kleine buisjes op de bovenkant.'], j: ['Dunne haaksnavel', 'Met kleine buisjes op de bovenkant.'] }
      },
      {
        n: 'pet',
        p: [244, 228],
        z: [229, 251, 2.7],
        vak: [[230, 248, 76, 50]],
        t: { m: ['Zwarte kop', 'De grens loopt net onder het oog.'], j: ['Zwarte kop', 'De grens loopt net onder het oog.'] }
      },
      {
        n: 'keel',
        p: [227, 341],
        z: [225, 338, 2.6],
        vak: [[221, 343, 50, 44]],
        t: { m: ['Witte keel', 'Scherp afgetekend tegen de zwarte kop.'], j: ['Witte keel', 'Scherp afgetekend tegen de zwarte kop.'] },
        q: { m: 'de witte keel', j: 'de witte keel' }
      },
      {
        n: 'vleugel',
        p: [487, 428],
        z: [487, 425, 2],
        vak: [[477, 426, 190, 40]],
        t: {
          m: ['Lange, smalle vleugel', 'Daarmee zweeft hij kilometers zonder te flapperen.'],
          j: ['Lange, smalle vleugel', 'Daarmee zweeft hij kilometers zonder te flapperen.']
        },
        q: { m: 'de lange, smalle vleugel', j: 'de lange, smalle vleugel' }
      },
      {
        n: 'buik',
        p: [322, 517],
        z: [331, 512, 2.1],
        vak: [[341, 513, 180, 46]],
        t: {
          m: ['Spierwitte buik', 'In de vlucht zie je hem steeds wit opflitsen.'],
          j: ['Spierwitte buik', 'In de vlucht zie je hem steeds wit opflitsen.']
        },
        q: { m: 'de spierwitte buik', j: 'de spierwitte buik' }
      },
      {
        n: 'kont',
        p: [687, 496],
        z: [672, 488, 2.2],
        vak: [[678, 498, 70, 46]],
        t: { m: ['Wit onder de staart', 'De staart zelf is kort en zwart.'], j: ['Wit onder de staart', 'De staart zelf is kort en zwart.'] },
        q: { m: 'het wit onder de staart' }
      }
    ],
    les: () => plaatRij('noordsepijlstormvogel', ['tik m 4', 'kleed j', 'tik m 2', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 5'])
  },
  stormvogeltje: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Roetzwart kopje met een buisje op de snavel', j: 'Zwartbruin kopje met een klein snaveltje' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Nauwelijks van zijn ouders te onderscheiden.'] },
    uit: [210, 284, 270],
    d: [
      {
        n: 'snavel',
        p: [149, 316],
        z: [161, 314, 3],
        vak: [[158, 317, 34, 24]],
        t: {
          m: ['Klein haaksnaveltje', 'Door het buisje erop loopt zout water weg.'],
          j: ['Klein haaksnaveltje', 'Door het buisje erop loopt zout water weg.']
        },
        q: { m: 'het kleine haaksnaveltje', j: 'het kleine haaksnaveltje' }
      },
      {
        n: 'kop',
        p: [244, 238],
        z: [229, 260, 2.7],
        vak: [[232, 259, 76, 50]],
        t: { m: ['Roetzwarte kop', 'Zonder een vlekje wit.'], j: ['Roetzwarte kop', 'Zonder een vlekje wit.'] }
      },
      {
        n: 'borst',
        p: [205, 469],
        z: [215, 464, 2.1],
        vak: [[217, 459, 66, 80]],
        t: { m: ['Donkere borst', 'Even zwart als zijn rug.'], j: ['Donkere borst', 'Even zwart als zijn rug.'] }
      },
      {
        n: 'vleugel',
        p: [468, 428],
        z: [468, 425, 2],
        vak: [[458, 428, 190, 40]],
        t: {
          m: ['Donkere vleugel', 'Het vaal stormvogeltje heeft hier een lichte baan.'],
          j: ['Donkere vleugel', 'Het vaal stormvogeltje heeft hier een lichte baan.']
        },
        q: { m: 'de donkere vleugel', j: 'de donkere vleugel' }
      },
      {
        n: 'stuit',
        p: [623, 500],
        z: [613, 488, 2.4],
        vak: [[623, 498, 54, 34]],
        t: { m: ['Witte stuit', 'Het wit loopt door tot onder de staart.'], j: ['Witte stuit', 'Het wit loopt door tot onder de staart.'] },
        q: { m: 'de witte stuit', j: 'de witte stuit' }
      },
      {
        n: 'staart',
        p: [722, 445],
        z: [701, 449, 2.3],
        vak: [[711, 445, 60, 40]],
        t: { m: ['Rechte staart', 'Zonder vork erin.'], j: ['Rechte staart', 'Zonder vork erin.'] },
        q: { m: 'de rechte staart', j: 'de rechte staart' }
      }
    ],
    les: () => plaatRij('stormvogeltje', ['tik m 4', 'kleed j', 'tik m 3', 'kop j', 'tik j 4', 'kleed m', 'kop m', 'tik m 5'])
  },
  vaalstormvogeltje: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruingrijs kopje met een zwart snaveltje', j: 'Bruin kopje met een zwart snaveltje' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Nauwelijks van zijn ouders te onderscheiden.'] },
    uit: [210, 284, 270],
    d: [
      {
        n: 'snavel',
        p: [139, 316],
        z: [157, 314, 3],
        vak: [[151, 317, 40, 24]],
        t: { m: ['Zwart haaksnaveltje', 'Met een buisje bovenop.'], j: ['Zwart haaksnaveltje', 'Met een buisje bovenop.'] }
      },
      {
        n: 'kop',
        p: [244, 238],
        z: [229, 260, 2.7],
        vak: [[232, 259, 76, 50]],
        t: { m: ['Bruingrijze kop', 'Lichter dan bij het stormvogeltje.'], j: ['Bruingrijze kop', 'Lichter dan bij het stormvogeltje.'] }
      },
      {
        n: 'baan',
        p: [386, 424],
        z: [385, 420, 2.4],
        vak: [[380, 422, 90, 38]],
        t: { m: ['Lichte baan', 'Schuin over de vleugel. Ook van ver te zien.'], j: ['Lichte baan', 'Schuin over de vleugel. Ook van ver te zien.'] },
        q: { m: 'de lichte baan op de vleugel', j: 'de lichte baan op de vleugel' }
      },
      {
        n: 'borst',
        p: [209, 469],
        z: [215, 464, 2.1],
        vak: [[217, 459, 66, 80]],
        t: { m: ['Bruingrijze borst', 'Zonder wit.'], j: ['Bruingrijze borst', 'Zonder wit.'] }
      },
      {
        n: 'stuit',
        p: [619, 507],
        z: [613, 493, 2.4],
        vak: [[623, 498, 54, 34]],
        t: { m: ['Witte stuit', 'Vaak met een donker streepje in het midden.'], j: ['Witte stuit', 'Vaak met een donker streepje in het midden.'] },
        q: { m: 'de witte stuit', j: 'de witte stuit' }
      },
      {
        n: 'staart',
        p: [734, 451],
        z: [711, 454, 2.3],
        vak: [[720, 453, 56, 60]],
        t: { m: ['Gevorkte staart', 'Met een inkeping, als bij een zwaluw.'], j: ['Gevorkte staart', 'Met een inkeping, als bij een zwaluw.'] },
        q: { m: 'de gevorkte staart', j: 'de gevorkte staart' }
      }
    ],
    les: () => plaatRij('vaalstormvogeltje', ['tik m 2', 'kleed j', 'tik m 5', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 4'])
  },
  valepijlstormvogel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruine kop die vaag overgaat in de keel', j: 'Grijsbruine kop met een beige keel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Nauwelijks van zijn ouders te onderscheiden.'] },
    uit: [210, 275, 270],
    d: [
      {
        n: 'snavel',
        p: [122, 310],
        z: [152, 299, 2.8],
        vak: [[143, 306, 54, 26]],
        t: { m: ['Dunne haaksnavel', 'Grijs, met een zwart puntje.'], j: ['Dunne haaksnavel', 'Grijs, met een zwart puntje.'] }
      },
      {
        n: 'kop',
        p: [244, 228],
        z: [229, 251, 2.7],
        vak: [[230, 248, 76, 50]],
        t: { m: ['Bruine kop', 'Zonder scherpe grens naar de keel.'], j: ['Bruine kop', 'Zonder scherpe grens naar de keel.'] }
      },
      {
        n: 'keel',
        p: [227, 341],
        z: [225, 338, 2.6],
        vak: [[221, 343, 50, 44]],
        t: {
          m: ['Beige keel', 'Bij de noordse pijlstormvogel is die spierwit.'],
          j: ['Beige keel', 'Bij de noordse pijlstormvogel is die spierwit.']
        },
        q: { m: 'de beige keel', j: 'de beige keel' }
      },
      {
        n: 'vleugel',
        p: [487, 428],
        z: [487, 425, 2],
        vak: [[477, 426, 190, 40]],
        t: { m: ['Bruine vleugel', 'Bruin in plaats van zwart.'], j: ['Bruine vleugel', 'Bruin in plaats van zwart.'] },
        q: { m: 'de bruine vleugel', j: 'de bruine vleugel' }
      },
      {
        n: 'buik',
        p: [322, 517],
        z: [331, 512, 2.1],
        vak: [[341, 513, 180, 46]],
        t: { m: ['Vuilbeige buik', 'Bij sommige is de buik nog donkerder.'], j: ['Vuilbeige buik', 'Bij sommige is de buik nog donkerder.'] },
        q: { m: 'de vuilbeige buik', j: 'de vuilbeige buik' }
      },
      {
        n: 'kont',
        p: [681, 507],
        z: [672, 488, 2.2],
        vak: [[678, 502, 70, 44]],
        t: { m: ['Bruinig onder de staart', 'Nooit helder wit.'], j: ['Bruinig onder de staart', 'Nooit helder wit.'] }
      }
    ],
    les: () => plaatRij('valepijlstormvogel', ['tik m 4', 'kleed j', 'tik m 2', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik j 4'])
  },
  grauwepijlstormvogel: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Roetbruine kop met een lange, dunne snavel', j: 'Bruine kop met een lange, dunne snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Nauwelijks van zijn ouders te onderscheiden.'] },
    uit: [210, 280, 270],
    d: [
      {
        n: 'snavel',
        p: [116, 316],
        z: [147, 304, 2.8],
        vak: [[135, 312, 60, 26]],
        t: {
          m: ['Lange, dunne snavel', 'Met een haakje om vis vast te houden.'],
          j: ['Lange, dunne snavel', 'Met een haakje om vis vast te houden.']
        },
        q: { m: 'de lange, dunne snavel', j: 'de lange, dunne snavel' }
      },
      {
        n: 'kop',
        p: [244, 232],
        z: [229, 255, 2.7],
        vak: [[230, 252, 76, 50]],
        t: { m: ['Donkere kop', 'Net zo bruin als de rest.'], j: ['Donkere kop', 'Net zo bruin als de rest.'] }
      },
      {
        n: 'borst',
        p: [207, 459],
        z: [215, 459, 2.1],
        vak: [[217, 455, 66, 80]],
        t: {
          m: ['Roetbruine borst', 'Nergens wit. Dat is hier zijn beste kenmerk.'],
          j: ['Roetbruine borst', 'Nergens wit. Dat is hier zijn beste kenmerk.']
        },
        q: { m: 'de roetbruine borst', j: 'de roetbruine borst' }
      },
      {
        n: 'vleugel',
        p: [458, 428],
        z: [468, 425, 2],
        vak: [[458, 426, 190, 40]],
        t: {
          m: ['Lange vleugel', 'Van onderen zilverwit. Dat zie je in de vlucht.'],
          j: ['Lange vleugel', 'Van onderen zilverwit. Dat zie je in de vlucht.']
        },
        q: { m: 'de lange vleugel', j: 'de lange vleugel' }
      },
      {
        n: 'buik',
        p: [438, 527],
        z: [438, 517, 2.1],
        vak: [[438, 523, 150, 36]],
        t: { m: ['Donkere buik', 'Zijn stevige lijf is goed om mee te duiken.'], j: ['Donkere buik', 'Zijn stevige lijf is goed om mee te duiken.'] }
      },
      {
        n: 'staart',
        p: [720, 445],
        z: [696, 454, 2.2],
        vak: [[707, 453, 70, 46]],
        t: {
          m: ['Korte, donkere staart', 'Hij steekt net voorbij de vleugels.'],
          j: ['Korte, donkere staart', 'Hij steekt net voorbij de vleugels.']
        }
      }
    ],
    les: () => plaatRij('grauwepijlstormvogel', ['tik m 2', 'kleed j', 'tik m 3', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 0'])
  },
  dwerggors: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Roodbruine wang en zwarte kruinstrepen', j: 'Bruine wang en een beige wenkbrauw' },
    heel: { m: ['Volwassen', 'Man en vrouw lijken erg op elkaar.'], j: ['Jonge vogel', 'Fletser. Zo zie je hem hier het vaakst.'] },
    uit: [205, 160, 270],
    d: [
      {
        n: 'kruin',
        p: [250, 106],
        z: [215, 120, 2.8],
        vak: [[212, 118, 66, 36]],
        t: { m: ['Zwarte kruinstrepen', 'Met roodbruin ertussen.'], j: ['Donkere kruinstrepen', 'Met lichtbruin ertussen.'] },
        q: { m: 'de zwarte kruinstrepen', j: 'de donkere kruinstrepen' }
      },
      {
        n: 'oog',
        p: [172, 150],
        z: [185, 152, 3.1],
        vak: [[188, 152, 34, 30]],
        t: { m: ['Wit randje om het oog', 'Bij een rietgors zie je dat niet.'], j: ['Wit randje om het oog', 'Bij een rietgors zie je dat niet.'] },
        q: { m: 'het witte randje om het oog', j: 'het witte randje om het oog' }
      },
      {
        n: 'wang',
        p: [248, 200],
        z: [215, 190, 2.9],
        vak: [[218, 186, 46, 32]],
        t: { m: ['Roodbruine wang', 'Met een dun zwart randje erachter.'], j: ['Bruine wang', 'Met een dun donker randje erachter.'] },
        q: { m: 'de roodbruine wang', j: 'de bruine wang' }
      },
      {
        n: 'borst',
        p: [172, 320],
        z: [190, 320, 2.3],
        vak: [[190, 330, 60, 110]],
        t: { m: ['Fijne, zwarte streepjes', 'Op een witte borst.'], j: ['Fijne, zwarte streepjes', 'Op een witte borst.'] }
      },
      {
        n: 'vleugel',
        p: [330, 320],
        z: [325, 320, 2.2],
        vak: [[326, 320, 80, 80]],
        t: {
          m: ['Bruine vleugel', 'Met lichte randjes en twee smalle strepen.'],
          j: ['Bruine vleugel', 'Met lichte randjes en twee smalle strepen.']
        }
      },
      {
        n: 'staart',
        p: [600, 622],
        z: [590, 610, 2.2],
        vak: [[590, 606, 84, 80]],
        t: { m: ['Witte staartranden', 'Goed te zien als hij opvliegt.'], j: ['Witte staartranden', 'Goed te zien als hij opvliegt.'] },
        q: { m: 'de witte staartranden' }
      }
    ],
    les: () => plaatRij('dwerggors', ['tik m 2', 'kleed j', 'tik m 0', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 1'])
  },
  bosgors: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Zwarte kop met een witte streep', v: 'Bruine kop met een lichte streep' },
    heel: { m: ['Man', 'In het voorjaar is zijn kop gitzwart.'], v: ['Vrouw', 'Zachter van kleur, met dezelfde tekening.'] },
    uit: [205, 150, 270],
    d: [
      {
        n: 'kuif',
        p: [236, 84],
        z: [225, 105, 2.9],
        vak: [[226, 96, 60, 36]],
        t: { m: ['Klein puntkuifje', 'Hij zet het op als hij schrikt.'], v: ['Klein puntkuifje', 'Zij zet het op als ze schrikt.'] },
        q: { m: 'het puntkuifje', v: 'het puntkuifje' }
      },
      {
        n: 'streep',
        p: [262, 170],
        z: [240, 150, 2.9],
        vak: [[244, 146, 40, 36]],
        t: { m: ['Witte streep achter het oog', 'Op een pikzwarte kop.'], v: ['Lichte streep achter het oog', 'Op een bruine kop.'] },
        q: { m: 'de witte streep achter het oog', v: 'de lichte streep achter het oog' }
      },
      {
        n: 'snavel',
        p: [120, 166],
        z: [145, 160, 3.1],
        vak: [[126, 164, 44, 24]],
        t: { m: ['Snavel in twee kleuren', 'Van onderen roze.'], v: ['Snavel in twee kleuren', 'Van onderen roze.'] }
      },
      {
        n: 'band',
        p: [196, 310],
        z: [205, 305, 2.4],
        vak: [[204, 308, 66, 50]],
        t: { m: ['Roestrode borstband', 'Alsof hij een sjaaltje draagt.'], v: ['Roestbruine borstband', 'Lichter en vager dan bij het mannetje.'] },
        q: { m: 'de roestrode borstband', v: 'de roestbruine borstband' }
      },
      {
        n: 'flank',
        p: [290, 452],
        z: [290, 440, 2.3],
        vak: [[290, 440, 90, 60]],
        t: { m: ['Roestrode strepen', 'Bij de rietgors zijn ze zwart.'], v: ['Roestbruine strepen', 'Bij de rietgors zijn ze zwart.'] },
        q: { m: 'de roestrode strepen op de flank' }
      },
      {
        n: 'rug',
        p: [430, 300],
        z: [415, 300, 2.2],
        vak: [[416, 300, 56, 90]],
        t: { m: ['Kastanjebruine rug', 'Ook zijn stuit is roodbruin.'], v: ['Bruine rug', 'Haar stuit is roodbruin.'] }
      }
    ],
    les: () => plaatRij('bosgors', ['tik m 3', 'kleed v', 'tik m 1', 'kop v', 'tik v 3', 'kleed m', 'kop m', 'tik m 0'])
  },
  ijsgors: {
    kl: { m: 'Zomer', w: 'Winter' },
    kop: { m: 'Zwart gezicht met een witte streep', w: 'Geelbruin gezicht met donkere randjes' },
    heel: { m: ['Mannetje in de zomer', 'Een vrouwtje heeft veel minder zwart.'], w: ['Winterkleed', 'Zo zie je hem bij ons.'] },
    uit: [205, 160, 270],
    d: [
      {
        n: 'snavel',
        p: [122, 176],
        z: [145, 172, 3],
        vak: [[130, 176, 46, 26]],
        t: { m: ['Gele snavel', 'Met een donker puntje.'], w: ['Gele snavel', 'Met een donker puntje.'] },
        q: { m: 'de gele snavel', w: 'de gele snavel' }
      },
      {
        n: 'nek',
        p: [286, 196],
        z: [275, 195, 2.7],
        vak: [[276, 190, 40, 60]],
        t: { m: ['Roodbruine nek', 'Vandaar valt hij ook van achteren op.'], w: ['Zweem van roodbruin', 'In de nek blijft een beetje kleur over.'] },
        q: { m: 'de roodbruine nek' }
      },
      {
        n: 'bef',
        p: [188, 280],
        z: [195, 275, 2.4],
        vak: [[194, 276, 58, 70]],
        t: {
          m: ['Zwart gezicht en zwarte bef', 'Alleen in de zomer.'],
          w: ['Beige keel met streepjes', 'Het zwart komt pas in het voorjaar terug.']
        },
        q: { m: 'de zwarte bef', w: 'de beige keel met streepjes' }
      },
      {
        n: 'vlak',
        p: [312, 322],
        z: [305, 310, 2.5],
        vak: [[304, 308, 64, 56]],
        t: {
          m: ['Roodbruin vlak op de vleugel', 'Daaraan herken je hem altijd.'],
          w: ['Roodbruin vlak op de vleugel', 'Daaraan herken je hem altijd.']
        },
        q: { m: 'het roodbruine vlak op de vleugel', w: 'het roodbruine vlak op de vleugel' }
      },
      {
        n: 'nagel',
        p: [272, 620],
        z: [275, 620, 2.5],
        vak: [[274, 630, 80, 46]],
        t: {
          m: ['Lange achternagel', 'In het Engels heet hij longspur: lange spoor.'],
          w: ['Lange achternagel', 'In het Engels heet hij longspur: lange spoor.']
        },
        q: { m: 'de lange achternagel', w: 'de lange achternagel' }
      },
      {
        n: 'staart',
        p: [600, 622],
        z: [590, 610, 2.2],
        vak: [[590, 606, 84, 80]],
        t: { m: ['Donkere staart', 'Met smalle witte randjes.'], w: ['Donkere staart', 'Met smalle witte randjes.'] }
      }
    ],
    les: () => plaatRij('ijsgors', ['tik w 3', 'kleed m', 'tik m 2', 'kop w', 'tik w 0', 'kleed w', 'kop m', 'tik m 1'])
  },
  siberischeboompieper: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Brede wenkbrauw met een zwart randje erboven', j: 'Brede wenkbrauw met een donker randje erboven' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Nauwelijks van zijn ouders te onderscheiden.'] },
    uit: [200, 160, 270],
    d: [
      {
        n: 'brauw',
        p: [190, 122],
        z: [200, 135, 2.9],
        vak: [[206, 134, 66, 26]],
        t: {
          m: ['Opvallende wenkbrauw', 'Oranje bij de snavel, wit achter het oog.'],
          j: ['Opvallende wenkbrauw', 'Oranje bij de snavel, wit achter het oog.']
        },
        q: { m: 'de opvallende wenkbrauw', j: 'de opvallende wenkbrauw' }
      },
      {
        n: 'vlekje',
        p: [262, 178],
        z: [245, 180, 3.1],
        vak: [[256, 182, 34, 32]],
        t: { m: ['Vlekje achter het oog', 'Wit, met een zwart vlekje eronder.'], j: ['Vlekje achter het oog', 'Wit, met een zwart vlekje eronder.'] },
        q: { m: 'het vlekje achter het oog', j: 'het vlekje achter het oog' }
      },
      {
        n: 'borst',
        p: [178, 300],
        z: [190, 300, 2.3],
        vak: [[186, 300, 56, 100]],
        t: {
          m: ['Zware strepen op de borst', 'Zwart, op een geelbruine borst.'],
          j: ['Zware strepen op de borst', 'Zwart, op een geelbruine borst.']
        },
        q: { m: 'de zware strepen op de borst', j: 'de zware strepen op de borst' }
      },
      {
        n: 'rug',
        p: [408, 316],
        z: [395, 300, 2.3],
        vak: [[390, 300, 60, 90]],
        t: { m: ['Groenige rug', 'Met maar heel vage streepjes.'], j: ['Groenige rug', 'Met maar heel vage streepjes.'] },
        q: { m: 'de groenige rug', j: 'de groenige rug' }
      },
      {
        n: 'buik',
        p: [300, 460],
        z: [300, 450, 2.3],
        vak: [[290, 444, 100, 56]],
        t: { m: ['Witte buik', 'Met een paar strepen opzij.'], j: ['Witte buik', 'Met een paar strepen opzij.'] }
      },
      {
        n: 'staart',
        p: [620, 630],
        z: [600, 610, 2.2],
        vak: [[604, 610, 80, 80]],
        t: {
          m: ['Witte staartranden', 'Hij wipt de hele tijd met zijn staart.'],
          j: ['Witte staartranden', 'Hij wipt de hele tijd met zijn staart.']
        }
      }
    ],
    les: () => plaatRij('siberischeboompieper', ['tik m 1', 'kleed j', 'tik m 3', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 2'])
  },
  waterrietzanger: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Gele kruinstreep en een lichte wenkbrauw', j: 'Heldergele kruinstreep en een gele wenkbrauw' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Geler. Zo zie je hem hier in augustus.'] },
    uit: [205, 155, 270],
    d: [
      {
        n: 'kruin',
        p: [230, 92],
        z: [215, 110, 2.8],
        vak: [[214, 102, 70, 32]],
        t: {
          m: ['Gele streep op de kruin', 'Precies in het midden. De rietzanger heeft die niet.'],
          j: ['Gele streep op de kruin', 'Bij hem is die extra helder.']
        },
        q: { m: 'de gele streep op de kruin', j: 'de gele streep op de kruin' }
      },
      {
        n: 'snavel',
        p: [118, 164],
        z: [145, 160, 3],
        vak: [[126, 164, 48, 22]],
        t: { m: ['Spits snaveltje', 'Voor insecten en spinnen.'], j: ['Spits snaveltje', 'Voor insecten en spinnen.'] }
      },
      {
        n: 'brauw',
        p: [262, 176],
        z: [235, 150, 2.8],
        vak: [[232, 148, 62, 36]],
        t: { m: ['Brede wenkbrauw', 'Licht, onder een donkere kruinstreep.'], j: ['Brede wenkbrauw', 'Licht, onder een donkere kruinstreep.'] }
      },
      {
        n: 'borst',
        p: [184, 320],
        z: [195, 320, 2.2],
        vak: [[194, 320, 58, 100]],
        t: { m: ['Fijne streepjes op de borst', 'Dun als potloodlijntjes.'], j: ['Gele borst', 'Zonder streepjes.'] },
        q: { m: 'de fijne streepjes op de borst', j: 'de gele borst' }
      },
      {
        n: 'rug',
        p: [382, 280],
        z: [365, 280, 2.4],
        vak: [[372, 284, 70, 96]],
        t: {
          m: ['Lichte banen op de rug', 'Als twee bretels, op een zwart gestreepte rug.'],
          j: ['Lichte banen op de rug', 'Als twee bretels, op een zwart gestreepte rug.']
        },
        q: { m: 'de lichte banen op de rug', j: 'de lichte banen op de rug' }
      },
      {
        n: 'staart',
        p: [600, 600],
        z: [585, 590, 2.2],
        vak: [[580, 590, 76, 76]],
        t: { m: ['Spitse staartveren', 'Bij de rietzanger zijn ze ronder.'], j: ['Spitse staartveren', 'Bij de rietzanger zijn ze ronder.'] }
      }
    ],
    les: () => plaatRij('waterrietzanger', ['tik m 0', 'kleed j', 'tik m 4', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 3'])
  },
  kleinwaterhoen: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Blauwgrijs gezicht met een rood vlekje op de snavel', v: 'Grijs gezicht met een witte keel' },
    heel: { m: ['Man', 'Blauwgrijs van onderen.'], v: ['Vrouw', 'Beige van onderen. Zo herken je haar meteen.'] },
    uit: [205, 185, 270],
    d: [
      {
        n: 'snavel',
        p: [130, 192],
        z: [155, 185, 3.1],
        vak: [[144, 194, 38, 28]],
        t: { m: ['Groene snavel', 'Met een rood vlekje aan het begin.'], v: ['Groene snavel', 'Met een rood vlekje aan het begin.'] },
        q: { m: 'de groene snavel', v: 'de groene snavel' }
      },
      {
        n: 'kruin',
        p: [222, 130],
        z: [210, 150, 2.9],
        vak: [[212, 140, 54, 34]],
        t: { m: ['Bruine kruin', 'Met donkere streepjes.'], v: ['Bruine kruin', 'Met donkere streepjes.'] }
      },
      {
        n: 'borst',
        p: [190, 310],
        z: [200, 310, 2.3],
        vak: [[200, 300, 54, 90]],
        t: { m: ['Blauwgrijze borst', 'Effen, zonder stippen.'], v: ['Beige borst', 'Met wit bij haar keel.'] },
        q: { m: 'de blauwgrijze borst', v: 'de beige borst' }
      },
      {
        n: 'rug',
        p: [410, 284],
        z: [410, 290, 2.1],
        vak: [[420, 294, 150, 50]],
        t: { m: ['Bruine rug', 'Met een paar witte krabbels.'], v: ['Bruine rug', 'Met een paar witte krabbels.'] }
      },
      {
        n: 'bandjes',
        p: [536, 408],
        z: [525, 400, 2.6],
        vak: [[520, 410, 56, 50]],
        t: { m: ['Lichte bandjes', 'Alleen helemaal achteraan.'], v: ['Lichte bandjes', 'Alleen helemaal achteraan.'] },
        q: { m: 'de lichte bandjes achteraan', v: 'de lichte bandjes achteraan' }
      },
      {
        n: 'teen',
        p: [300, 654],
        z: [310, 640, 2.3],
        vak: [[320, 650, 120, 46]],
        t: { m: ['Heel lange tenen', 'Daarmee loopt hij over waterplanten.'], v: ['Heel lange tenen', 'Daarmee loopt zij over waterplanten.'] },
        q: { m: 'de heel lange tenen', v: 'de heel lange tenen' }
      }
    ],
    les: () => plaatRij('kleinwaterhoen', ['tik m 2', 'kleed v', 'tik m 0', 'kop v', 'tik v 2', 'kleed m', 'kop m', 'tik m 5'])
  },
  kleinstwaterhoen: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Blauwgrijs gezicht met een rood oog', j: 'Beige gezicht met een bruin oog' },
    heel: { m: ['Volwassen', 'Man en vrouw lijken erg op elkaar.'], j: ['Jonge vogel', 'Beige waar zijn ouders blauwgrijs zijn.'] },
    uit: [205, 185, 270],
    d: [
      {
        n: 'snavel',
        p: [136, 192],
        z: [155, 185, 3.1],
        vak: [[148, 194, 34, 26]],
        t: { m: ['Korte groene snavel', 'Zonder rood vlekje.'], j: ['Korte groene snavel', 'Zonder rood vlekje.'] }
      },
      {
        n: 'kruin',
        p: [222, 130],
        z: [210, 150, 2.9],
        vak: [[212, 140, 54, 34]],
        t: { m: ['Roodbruine kruin', 'Warm van kleur, met zwarte streepjes.'], j: ['Bruine kruin', 'Met zwarte streepjes.'] }
      },
      {
        n: 'borst',
        p: [182, 310],
        z: [190, 310, 2.3],
        vak: [[190, 296, 46, 90]],
        t: { m: ['Blauwgrijze borst', 'Zo blauw als leisteen.'], j: ['Beige borst', 'Blauwgrijs wordt hij later.'] },
        q: { m: 'de blauwgrijze borst', j: 'de beige borst' }
      },
      {
        n: 'rug',
        p: [430, 280],
        z: [430, 290, 2.1],
        vak: [[430, 294, 150, 50]],
        t: { m: ['Witte krabbels op de rug', 'Alsof er kalk op gespat is.'], j: ['Witte krabbels op de rug', 'Alsof er kalk op gespat is.'] },
        q: { m: 'de witte krabbels op de rug', j: 'de witte krabbels op de rug' }
      },
      {
        n: 'flank',
        p: [400, 414],
        z: [410, 410, 2.1],
        vak: [[410, 414, 150, 70]],
        t: { m: ['Zwart met witte flank', 'Net een streepjescode.'], j: ['Gestreepte flank', 'Bruin met wit.'] },
        q: { m: 'de zwart met witte flank', j: 'de gestreepte flank' }
      },
      {
        n: 'teen',
        p: [300, 654],
        z: [310, 640, 2.3],
        vak: [[320, 650, 120, 46]],
        t: { m: ['Heel lange tenen', 'Zo zakt hij niet weg in de modder.'], j: ['Heel lange tenen', 'Zo zakt hij niet weg in de modder.'] }
      }
    ],
    les: () => plaatRij('kleinstwaterhoen', ['tik m 4', 'kleed j', 'tik m 3', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 2'])
  },
  temmincksstrandloper: {
    kl: { m: 'Zomer', j: 'Jong' },
    kop: { m: 'Grijsbruine kop zonder duidelijke wenkbrauw', j: 'Effen, lichte kop' },
    heel: { m: ['Zomerkleed', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Alle veren hebben een licht randje.'] },
    uit: [250, 215, 270],
    d: [
      {
        n: 'snavel',
        p: [150, 250],
        z: [180, 240, 2.9],
        vak: [[170, 246, 48, 26]],
        t: { m: ['Dun snaveltje', 'Een klein beetje omlaag gebogen.'], j: ['Dun snaveltje', 'Een klein beetje omlaag gebogen.'] }
      },
      {
        n: 'kop',
        p: [262, 176],
        z: [250, 200, 2.9],
        vak: [[254, 190, 58, 40]],
        t: { m: ['Grijsbruine kop', 'Zonder duidelijke wenkbrauw.'], j: ['Grijsbruine kop', 'Zonder duidelijke wenkbrauw.'] }
      },
      {
        n: 'borst',
        p: [262, 340],
        z: [270, 330, 2.3],
        vak: [[276, 326, 60, 90]],
        t: { m: ['Grijze borst', 'Als een slabbetje, met kleine streepjes.'], j: ['Grijze borst', 'Als een slabbetje.'] },
        q: { m: 'de grijze borst', j: 'de grijze borst' }
      },
      {
        n: 'rug',
        p: [446, 306],
        z: [440, 310, 2.2],
        vak: [[440, 314, 130, 60]],
        t: { m: ['Donkere vlekken op de rug', 'Sommige met een roestbruin randje.'], j: ['Lichte randjes op de rug', 'Net kleine schubjes.'] },
        q: { m: 'de donkere vlekken op de rug', j: 'de lichte randjes op de rug' }
      },
      {
        n: 'buik',
        p: [400, 466],
        z: [400, 455, 2.2],
        vak: [[400, 460, 120, 40]],
        t: { m: ['Witte buik', 'Scherp afgetekend tegen de grijze borst.'], j: ['Witte buik', 'Scherp afgetekend tegen de grijze borst.'] }
      },
      {
        n: 'poten',
        p: [412, 576],
        z: [420, 580, 2.3],
        vak: [[440, 580, 80, 84]],
        t: {
          m: ['Geelgroene pootjes', 'Bij de kleine strandloper zijn ze zwart.'],
          j: ['Geelgroene pootjes', 'Bij de kleine strandloper zijn ze zwart.']
        },
        q: { m: 'de geelgroene pootjes', j: 'de geelgroene pootjes' }
      }
    ],
    les: () => plaatRij('temmincksstrandloper', ['tik m 5', 'kleed j', 'tik m 2', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 3'])
  },
  steppekiekendief: {
    kl: { m: 'Man', v: 'Vrouw' },
    kop: { m: 'Bijna witte kop met een geel oog', v: 'Donkere wang met een lichte halsband' },
    heel: { m: ['Man', 'Een spook boven het veld.'], v: ['Vrouw', 'Bruin, met een duidelijk getekend gezicht.'] },
    uit: [265, 148, 290],
    d: [
      {
        n: 'kop',
        p: [290, 96],
        z: [275, 115, 2.7],
        vak: [[270, 110, 64, 54]],
        t: { m: ['Bijna witte kop', 'Lichter dan bij andere kiekendieven.'], v: ['Donkere wang', 'Met wit rond het oog.'] },
        q: { m: 'de bijna witte kop', v: 'de donkere wang' }
      },
      {
        n: 'hals',
        p: [272, 196],
        z: [280, 190, 2.5],
        vak: [[280, 196, 60, 44]],
        t: { m: ['Witte keel', 'Zonder grijze borst eronder.'], v: ['Lichte halsband', 'Achter haar donkere wang.'] },
        q: { v: 'de lichte halsband' }
      },
      {
        n: 'borst',
        p: [280, 360],
        z: [290, 360, 2.2],
        vak: [[290, 350, 64, 110]],
        t: { m: ['Witte borst', 'De blauwe kiekendief heeft een grijze borst.'], v: ['Bruine strepen op de borst', 'Die lopen in rijtjes omlaag.'] },
        q: { m: 'de witte borst', v: 'de bruine strepen op de borst' }
      },
      {
        n: 'vleugel',
        p: [456, 350],
        z: [450, 340, 2.2],
        vak: [[450, 350, 80, 120]],
        t: { m: ['Lichtgrijze vleugel', 'Bleek als mist.'], v: ['Bruine vleugel', 'Met lichte randjes.'] }
      },
      {
        n: 'punt',
        p: [556, 560],
        z: [545, 550, 2.4],
        vak: [[540, 555, 60, 60]],
        t: { m: ['Zwarte wig', 'Smal, alleen in het midden van de punt.'], v: ['Donkere vleugelpunt', 'Lang en smal.'] },
        q: { m: 'de zwarte wig in de vleugelpunt', v: 'de donkere vleugelpunt' }
      },
      {
        n: 'poten',
        p: [380, 644],
        z: [380, 630, 2.4],
        vak: [[388, 640, 76, 44]],
        t: { m: ['Gele poten', 'Lang en dun.'], v: ['Gele poten', 'Lang en dun.'] }
      }
    ],
    les: () => plaatRij('steppekiekendief', ['tik m 4', 'kleed v', 'tik m 2', 'kop v', 'tik v 1', 'kleed m', 'kop m', 'tik m 0'])
  },
  kleinstejager: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Nette zwarte pet en een gelige wang', j: 'Grijsbruine kop met een zwarte snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Koel grijs, zonder lange linten.'] },
    uit: [215, 265, 280],
    d: [
      {
        n: 'snavel',
        p: [122, 282],
        z: [150, 270, 2.9],
        vak: [[142, 276, 50, 30]],
        t: { m: ['Korte haaksnavel', 'Kleiner dan bij de kleine jager.'], j: ['Korte haaksnavel', 'Kleiner dan bij de kleine jager.'] }
      },
      {
        n: 'pet',
        p: [240, 218],
        z: [225, 235, 2.9],
        vak: [[216, 232, 62, 40]],
        t: { m: ['Zwarte pet', 'Klein en netjes afgetekend.'], j: ['Grijsbruine kop', 'De pet komt pas na een paar jaar.'] },
        q: { m: 'de zwarte pet', j: 'de grijsbruine kop' }
      },
      {
        n: 'wang',
        p: [252, 308],
        z: [250, 295, 2.7],
        vak: [[250, 300, 56, 44]],
        t: { m: ['Gelige wang', 'Als een sjaaltje van boter.'], j: ['Lichte hals', 'Met vage streepjes.'] },
        q: { m: 'de gelige wang' }
      },
      {
        n: 'buik',
        p: [330, 456],
        z: [340, 445, 2.2],
        vak: [[350, 446, 130, 44]],
        t: { m: ['Lichte buik', 'Naar achteren toe steeds grijzer.'], j: ['Fijne bandjes op de buik', 'Koel van kleur, nooit roestbruin.'] },
        q: { j: 'de fijne bandjes op de buik' }
      },
      {
        n: 'rug',
        p: [456, 352],
        z: [450, 350, 2.1],
        vak: [[450, 350, 140, 70]],
        t: { m: ['Koelgrijze rug', 'De kleine jager is bruiner.'], j: ['Lichte randjes op de rug', 'Smal en bijna wit.'] },
        q: { m: 'de koelgrijze rug', j: 'de lichte randjes op de rug' }
      },
      {
        n: 'staart',
        p: [736, 572],
        z: [700, 540, 2.1],
        vak: [[728, 552, 60, 84]],
        t: { m: ['Heel lange staartpennen', 'Ze golven mee in de wind.'], j: ['Korte staart', 'De lange pennen groeien later.'] },
        q: { m: 'de heel lange staartpennen' },
        bij: { j: { p: [680, 482], z: [665, 475, 2.3], vak: [[670, 482, 74, 44]] } }
      }
    ],
    les: () => plaatRij('kleinstejager', ['tik m 5', 'kleed j', 'tik m 1', 'kop j', 'tik j 4', 'kleed m', 'kop m', 'tik m 2'])
  },
  alpengierzwaluw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Bruine kop met een witte keel', j: 'Bruine kop met een witte keel en lichte randjes' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Hij oefent zijn vleugels al in het nest.'] },
    uit: [345, 150, 270],
    d: [
      {
        n: 'kop',
        p: [384, 100],
        z: [345, 115, 2.8],
        vak: [[352, 106, 64, 40]],
        t: { m: ['Bruine kop', 'Zijn kleine snaveltje gaat heel wijd open.'], j: ['Bruine kop', 'Zijn kleine snaveltje gaat heel wijd open.'] }
      },
      {
        n: 'keel',
        p: [292, 128],
        z: [295, 145, 2.8],
        vak: [[292, 144, 36, 34]],
        t: { m: ['Witte keel', 'In de vlucht lastig te zien.'], j: ['Witte keel', 'In de vlucht lastig te zien.'] },
        q: { m: 'de witte keel', j: 'de witte keel' }
      },
      {
        n: 'band',
        p: [312, 216],
        z: [310, 205, 2.7],
        vak: [[318, 204, 74, 28]],
        t: { m: ['Bruine band', 'Tussen de witte keel en de witte buik.'], j: ['Bruine band', 'Tussen de witte keel en de witte buik.'] },
        q: { m: 'de bruine band', j: 'de bruine band' }
      },
      {
        n: 'buik',
        p: [282, 330],
        z: [290, 330, 2.3],
        vak: [[284, 324, 46, 100]],
        t: { m: ['Witte buik', 'Geen andere gierzwaluw bij ons heeft die.'], j: ['Witte buik', 'Geen andere gierzwaluw bij ons heeft die.'] },
        q: { m: 'de witte buik', j: 'de witte buik' }
      },
      {
        n: 'vleugel',
        p: [410, 440],
        z: [405, 440, 2.1],
        vak: [[402, 440, 60, 170]],
        t: { m: ['Lange, smalle vleugel', 'Als een sikkel in de lucht.'], j: ['Lange, smalle vleugel', 'Als een sikkel in de lucht.'] },
        q: { m: 'de lange, smalle vleugel', j: 'de lange, smalle vleugel' }
      },
      {
        n: 'staart',
        p: [396, 660],
        z: [400, 640, 2.3],
        vak: [[400, 650, 50, 80]],
        t: { m: ['Kort gevorkte staart', 'Daarmee stuurt hij bij.'], j: ['Kort gevorkte staart', 'Daarmee stuurt hij bij.'] }
      }
    ],
    les: () => plaatRij('alpengierzwaluw', ['tik m 3', 'kleed j', 'tik m 2', 'kop j', 'tik j 3', 'kleed m', 'kop m', 'tik m 4'])
  },
  valegierzwaluw: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Zandbruine kop met een lichte keel', j: 'Lichte kop met een bijna witte keel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met lichte randjes aan de veren.'] },
    uit: [345, 150, 270],
    d: [
      {
        n: 'keel',
        p: [284, 164],
        z: [295, 155, 2.8],
        vak: [[294, 146, 42, 40]],
        t: {
          m: ['Grote, lichte keel', 'Bij onze gierzwaluw is die vlek kleiner.'],
          j: ['Grote, lichte keel', 'Bij onze gierzwaluw is die vlek kleiner.']
        },
        q: { m: 'de grote, lichte keel', j: 'de grote, lichte keel' }
      },
      {
        n: 'oog',
        p: [376, 110],
        z: [350, 115, 3],
        vak: [[348, 112, 36, 32]],
        t: { m: ['Donker vlekje rond het oog', 'Valt op in een lichte kop.'], j: ['Donker vlekje rond het oog', 'Valt op in een lichte kop.'] },
        q: { m: 'het donkere vlekje rond het oog', j: 'het donkere vlekje rond het oog' }
      },
      {
        n: 'buik',
        p: [290, 310],
        z: [295, 310, 2.3],
        vak: [[290, 310, 50, 100]],
        t: { m: ['Geschubde buik', 'Met lichte randjes, als bij een vis.'], j: ['Geschubde buik', 'Met lichte randjes, als bij een vis.'] },
        q: { m: 'de geschubde buik', j: 'de geschubde buik' }
      },
      {
        n: 'rug',
        p: [396, 260],
        z: [390, 260, 2.4],
        vak: [[384, 260, 54, 60]],
        t: { m: ['Zandbruine rug', 'De gierzwaluw is veel donkerder.'], j: ['Zandbruine rug', 'De gierzwaluw is veel donkerder.'] },
        q: { m: 'de zandbruine rug', j: 'de zandbruine rug' }
      },
      {
        n: 'vleugel',
        p: [420, 470],
        z: [410, 470, 2.1],
        vak: [[410, 470, 56, 140]],
        t: { m: ['Lange vleugel', 'De binnenkant is lichter dan de punt.'], j: ['Lange vleugel', 'De binnenkant is lichter dan de punt.'] }
      },
      {
        n: 'staart',
        p: [396, 660],
        z: [400, 640, 2.3],
        vak: [[400, 650, 50, 80]],
        t: { m: ['Kort gevorkte staart', 'De vork is niet diep.'], j: ['Kort gevorkte staart', 'De vork is niet diep.'] }
      }
    ],
    les: () => plaatRij('valegierzwaluw', ['tik m 0', 'kleed j', 'tik m 3', 'kop j', 'tik j 0', 'kleed m', 'kop m', 'tik m 2'])
  },
  rotsduif: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Leigrijze kop met een oranje oog', j: 'Effen grijze kop met een bruin oog' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Nog zonder glans in de hals.'] },
    uit: [190, 145, 280],
    d: [
      {
        n: 'snavel',
        p: [100, 132],
        z: [130, 125, 3.1],
        vak: [[116, 124, 42, 26]],
        t: { m: ['Snavel met een wit kussentje', 'Het zit bovenop, bij het voorhoofd.'], j: ['Grijze snavel', 'Het witte kussentje komt later.'] },
        q: { m: 'het witte kussentje op de snavel' }
      },
      {
        n: 'hals',
        p: [222, 166],
        z: [215, 165, 2.8],
        vak: [[232, 164, 44, 50]],
        t: { m: ['Groene en paarse glans', 'Hij verandert van kleur als hij beweegt.'], j: ['Grijze hals', 'De glans komt later.'] },
        q: { m: 'de groene en paarse glans', j: 'de grijze hals' }
      },
      {
        n: 'balk',
        p: [300, 300],
        z: [300, 300, 2.6],
        vak: [[300, 296, 70, 66]],
        t: {
          m: ['Zwarte vleugelbalken', 'Twee brede. De holenduif heeft alleen korte streepjes.'],
          j: ['Zwarte vleugelbalken', 'Twee brede. De holenduif heeft alleen korte streepjes.']
        },
        q: { m: 'de zwarte vleugelbalken', j: 'de zwarte vleugelbalken' }
      },
      {
        n: 'borst',
        p: [172, 320],
        z: [190, 320, 2.3],
        vak: [[180, 320, 58, 100]],
        t: { m: ['Grijze borst', 'Zonder roze, zoals een houtduif die heeft.'], j: ['Grijze borst', 'Zonder roze, zoals een houtduif die heeft.'] }
      },
      {
        n: 'poot',
        p: [300, 550],
        z: [300, 545, 2.6],
        vak: [[302, 560, 76, 56]],
        t: { m: ['Rode poten', 'Kort en stevig, om mee te lopen.'], j: ['Rode poten', 'Kort en stevig, om mee te lopen.'] },
        q: { m: 'de rode poten', j: 'de rode poten' }
      },
      {
        n: 'staart',
        p: [624, 622],
        z: [600, 605, 2.4],
        vak: [[624, 628, 52, 50]],
        t: { m: ['Zwarte staartpunt', 'Als een brede band.'], j: ['Zwarte staartpunt', 'Als een brede band.'] },
        q: { m: 'de zwarte staartpunt', j: 'de zwarte staartpunt' }
      }
    ],
    les: () => plaatRij('rotsduif', ['tik m 2', 'kleed j', 'tik m 1', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 4'])
  },
  monniksparkiet: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Grijs gezicht met een lichte snavel', j: 'Grijsgroen gezicht met een lichte snavel' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Met een groene waas over het grijs.'] },
    uit: [270, 150, 270],
    d: [
      {
        n: 'snavel',
        p: [204, 140],
        z: [225, 130, 3.1],
        vak: [[212, 124, 34, 34]],
        t: {
          m: ['Lichte, kromme snavel', 'Daarmee knipt hij takken af voor zijn nest.'],
          j: ['Lichte, kromme snavel', 'Daarmee knipt hij takken af voor zijn nest.']
        },
        q: { m: 'de lichte, kromme snavel', j: 'de lichte, kromme snavel' }
      },
      {
        n: 'kop',
        p: [272, 76],
        z: [265, 95, 2.8],
        vak: [[266, 92, 60, 44]],
        t: { m: ['Grijs gezicht', 'Als een monnik met een kap. Vandaar zijn naam.'], j: ['Grijsgroen gezicht', 'Het grijs wordt later helderder.'] },
        q: { m: 'het grijze gezicht' }
      },
      {
        n: 'borst',
        p: [228, 232],
        z: [235, 220, 2.6],
        vak: [[230, 226, 46, 80]],
        t: { m: ['Geschubde borst', 'Elk grijs veertje heeft een lichte rand.'], j: ['Geschubde borst', 'Elk grijs veertje heeft een lichte rand.'] },
        q: { m: 'de geschubde borst', j: 'de geschubde borst' }
      },
      {
        n: 'buik',
        p: [250, 376],
        z: [255, 370, 2.6],
        vak: [[250, 380, 60, 46]],
        t: { m: ['Geelgroene buik', 'Feller dan de rest.'], j: ['Geelgroene buik', 'Feller dan de rest.'] }
      },
      {
        n: 'vleugel',
        p: [350, 390],
        z: [345, 385, 2.4],
        vak: [[346, 390, 50, 96]],
        t: { m: ['Blauwe slagpennen', 'In de vlucht zie je die goed.'], j: ['Blauwe slagpennen', 'In de vlucht zie je die goed.'] },
        q: { m: 'de blauwe slagpennen', j: 'de blauwe slagpennen' }
      },
      {
        n: 'staart',
        p: [420, 610],
        z: [405, 570, 2.3],
        vak: [[408, 596, 40, 80]],
        t: {
          m: ['Lange, groene staart', 'Korter dan die van de halsbandparkiet.'],
          j: ['Lange, groene staart', 'Korter dan die van de halsbandparkiet.']
        }
      }
    ],
    les: () => plaatRij('monniksparkiet', ['tik m 2', 'kleed j', 'tik m 0', 'kop j', 'tik j 2', 'kleed m', 'kop m', 'tik m 4'])
  },
  bruinkopdiksnavelmees: {
    kl: { m: 'Volwassen', j: 'Jong' },
    kop: { m: 'Roestbruine kop met een zwart kraaloog', j: 'Zachtbruine kop met een zwart kraaloog' },
    heel: { m: ['Volwassen', 'Man en vrouw zijn gelijk.'], j: ['Jonge vogel', 'Nog wat lichter en donziger.'] },
    uit: [215, 195, 290],
    d: [
      {
        n: 'snavel',
        p: [122, 216],
        z: [150, 210, 3.1],
        vak: [[124, 216, 34, 32]],
        t: { m: ['Kort, dik snaveltje', 'Sterk genoeg voor harde zaadjes.'], j: ['Kort, dik snaveltje', 'Sterk genoeg voor harde zaadjes.'] },
        q: { m: 'het korte, dikke snaveltje', j: 'het korte, dikke snaveltje' }
      },
      {
        n: 'kop',
        p: [240, 128],
        z: [230, 150, 2.6],
        vak: [[230, 146, 80, 44]],
        t: { m: ['Roestbruine kop', 'Rond als een kastanje.'], j: ['Roestbruine kop', 'Rond als een kastanje.'] }
      },
      {
        n: 'keel',
        p: [186, 300],
        z: [195, 305, 2.5],
        vak: [[196, 304, 60, 60]],
        t: { m: ['Vage streepjes', 'Op een rozebruine keel en borst.'], j: ['Vage streepjes', 'Op een rozebruine keel en borst.'] },
        q: { m: 'de vage streepjes op de keel' }
      },
      {
        n: 'vleugel',
        p: [332, 346],
        z: [325, 340, 2.5],
        vak: [[324, 344, 70, 64]],
        t: {
          m: ['Kastanjebruine vleugel', 'Het felste stukje van de hele vogel.'],
          j: ['Kastanjebruine vleugel', 'Het felste stukje van de hele vogel.']
        },
        q: { m: 'de kastanjebruine vleugel', j: 'de kastanjebruine vleugel' }
      },
      {
        n: 'buik',
        p: [264, 430],
        z: [270, 425, 2.4],
        vak: [[260, 420, 90, 46]],
        t: { m: ['Beige buik', 'Zacht en donzig.'], j: ['Beige buik', 'Zacht en donzig.'] }
      },
      {
        n: 'staart',
        p: [570, 570],
        z: [555, 560, 2.1],
        vak: [[560, 566, 110, 100]],
        t: { m: ['Lange staart', 'Net zo lang als zijn lijf.'], j: ['Lange staart', 'Net zo lang als zijn lijf.'] },
        q: { m: 'de lange staart', j: 'de lange staart' }
      }
    ],
    les: () => plaatRij('bruinkopdiksnavelmees', ['tik m 0', 'kleed j', 'tik m 3', 'kop j', 'tik j 5', 'kleed m', 'kop m', 'tik m 2'])
  }
};
