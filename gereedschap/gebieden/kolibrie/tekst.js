// Route van de robijnkeelkolibrie: tien vogels in Ontario, tien in Costa Rica.
// Elk feit komt uit de Engelse of Nederlandse Wikipedia. Tegenstrijdige gegevens en feiten zonder bron staan er niet in.
const V = [
  // ---------- Ontario, hoofdstuk 1 ----------
  {
    id: 'robijnkeelkolibrie', nl: 'Robijnkeelkolibrie', sci: 'Archilochus colubris', r: 'on', w: ['on', 'cr'], cm: 8, b: 'lang',
    h: ['stad', 'bos'], c: ['groen', 'rood', 'grijs'], g: ['bidt'],
    m: 'Glanzend groen van boven en grijswit van onderen. De keel is robijnrood, maar lijkt vaak gewoon zwart.',
    f: 'Witte keel zonder rood, en een staart met witte punten.', j: 'Lijkt op het vrouwtje. Jonge mannetjes hebben vaak meer streepjes op de keel.', kt: '',
    s: 'Snelle, piepende tjilpjes. In de balts maken zijn vleugels "tik-tik, tik-tik".',
    ft: [
      'Vliegt in één keer over de Golf van Mexico. Dat is 800 km, in ongeveer twintig uur.',
      'Zijn hart kan 1260 keer per minuut slaan.',
      'Kan achteruit vliegen en stilhangen, met tot tachtig vleugelslagen per seconde.'
    ],
    v: 'geelbroekmanakin', vt: 'Robijnkeelkolibrie: groene rug en een lange, dunne snavel. Geelbroekmanakin: zwart met een knalrode kop en een korte snavel.',
    p: { t: 'king', hd: '#2f7d4a', br: '#b3202c', be: '#dcdcd2', bk: '#2f8a52', wg: '#2b2b2e', bi: '#1d1d1f', bl: 24, bt: 2.4, l: 2, lg: '#2a2a2a', tl: '#232326' }, pf: { br: '#efeee6' }, k: ['b', '#6b6660', '#4d4944', '#2a2826']
  },
  {
    id: 'rode-kardinaal', nl: 'Rode kardinaal', sci: 'Cardinalis cardinalis', r: 'on', w: ['on'], cm: 22, b: 'kegel',
    h: ['stad', 'bos', 'moeras'], c: ['rood', 'zwart'], g: ['zingt', 'grondzoeker'],
    m: 'Helemaal knalrood, met een spitse kuif, een zwart masker en een stevige koraalrode snavel.',
    f: 'Grijsbruin met een rode gloed op kuif, vleugels en staart. Ook met kuif.', j: 'Lijkt op het vrouwtje tot de eerste rui in de herfst.', kt: '',
    s: 'Heldere fluittonen die hij een paar keer herhaalt. Ook het vrouwtje zingt.',
    ft: [
      'Genoemd naar de kardinalen van de kerk, met hun rode gewaad en rode hoed.',
      'In de balts voert het mannetje zijn vrouwtje zaadjes, van snavel tot snavel.',
      'Het rood komt uit zijn eten. Krijgt hij alleen gele kleurstof binnen, dan wordt hij bleekrood.'
    ],
    v: 'baltimoretroepiaal', vt: 'Rode kardinaal: helemaal rood, met een kuif en een dikke snavel. Baltimoretroepiaal: oranje met een zwarte kop, zonder kuif.',
    p: { t: 'song', hd: '#c8202a', br: '#cc2730', be: '#cf3038', bk: '#a81f28', wg: '#9a1d26', bi: '#e2552f', bl: 10, bt: 9, cr: '#c8202a', kf2: 1, lg: '#6a3a34', tl: '#a81f28' }, pf: { hd: '#b08a68', br: '#c2a07c', be: '#cbb092', bk: '#9a7a5e', wg: '#a0584a', cr: '#b25a48', tl: '#a0584a' }, k: ['b', '#8a7f74', '#5f564d', '#c98a5a']
  },
  {
    id: 'blauwe-gaai', nl: 'Blauwe gaai', sci: 'Cyanocitta cristata', r: 'on', w: ['on'], cm: 26, b: 'stevig',
    h: ['bos', 'stad'], c: ['blauw', 'wit', 'zwart'], g: ['alarm', 'grondzoeker'],
    m: 'Blauw met een kuif, een wit gezicht en een zwarte band om de hals. Vleugels en staart zijn gestreept.',
    f: 'Bijna gelijk. Het mannetje is iets groter.', j: '', kt: '',
    s: 'Harde schreeuw, bijna als een meeuw. Kan ook piepen als een oude waterpomp.',
    ft: [
      'Zijn veren hebben geen blauwe kleurstof. Plet je zo\'n veer, dan is het blauw weg.',
      'Doet de roep van haviken en buizerds zo goed na dat je het verschil soms niet hoort.',
      'Aan de kuif zie je zijn humeur: omhoog bij opwinding, plat als hij rustig eet.'
    ],
    v: 'blauweekster', vt: 'Blauwe gaai: een kuif en een zwarte halsband. Blauwe ekster: een gladde zwarte kap en geen halsband.',
    p: { t: 'song', hd: '#5b86c4', br: '#e9ebee', be: '#eef0f2', bk: '#5a82be', wg: '#3f6fb4', wbs: '#e9edf5', bi: '#1f1f22', bl: 14, bt: 6, cr: '#5b86c4', kf2: 1, nb: '#1d1d22', lg: '#1f1f22', tl: '#3f6fb4' }, k: ['b', '#8a9099', '#5f6670', '#2a2a2e']
  },
  {
    id: 'roodborstlijster', nl: 'Roodborstlijster', sci: 'Turdus migratorius', r: 'on', w: ['on'], cm: 25, b: 'middel',
    h: ['stad', 'bos', 'weide'], c: ['oranje', 'bruin', 'zwart'], g: ['zingt', 'grondzoeker', 'groep'],
    m: 'Bruine rug, oranjerode borst en een donkere kop met wit om het oog. De snavel is geel.',
    f: 'Gelijk, maar vaak wat fletser.', j: 'Bleker, met donkere vlekken op de borst.', kt: 'Komt kaal en blind uit het ei. Twee weken later verlaat hij het nest al.',
    s: 'Vrolijke zang die bijna niet ophoudt, in losse stukjes met korte pauzes.',
    ft: [
      'Is genoemd naar onze roodborst, vanwege die oranje borst. Nauw verwant zijn ze niet.',
      'Van gegiste bessen kan hij dronken worden. Dan valt hij om tijdens het lopen.',
      'Legt opvallend helderblauwe eieren.'
    ],
    v: 'rotslijster', vt: 'Roodborstlijster: bruine rug en een gele snavel. Rode rotslijster: blauwgrijze kop en een oranje staart.',
    p: { t: 'song', hd: '#3a3734', br: '#c9572a', be: '#c9572a', bk: '#6d5f52', wg: '#5d5046', un: '#f2efe8', bi: '#e6b43a', bl: 12, bt: 4, lg: '#5a4a40', tl: '#4a4038' }, pj: { br: '#d99a6c', be: '#e3b48c', st: 1 }, k: ['b', '#8a7f74', '#5f564d', '#d9b13b']
  },
  {
    id: 'baltimoretroepiaal', nl: 'Baltimoretroepiaal', sci: 'Icterus galbula', r: 'on', w: ['on', 'cr'], cm: 20, b: 'spits',
    h: ['bos', 'stad'], c: ['oranje', 'zwart', 'wit'], g: ['zingt'],
    m: 'Feloranje met een zwarte kop, een zwarte rug en witte strepen op de vleugel.',
    f: 'Geelbruin van boven en dof oranjegeel van onderen.', j: 'Lijkt op het vrouwtje. Mannetjes zijn pas in hun tweede herfst helemaal oranje.', kt: '',
    s: 'Korte reeks heldere, zoete fluittonen.',
    ft: [
      'Zijn kleuren lijken op het wapen van Lord Baltimore. Vandaar de naam.',
      'Het vrouwtje weeft een buidel die aan het eind van een tak bungelt.',
      'Kiest de donkerste moerbeien en de roodste kersen. Gele kersen laat hij hangen, ook als ze rijp zijn.'
    ],
    v: 'sparrenzanger', vt: 'Baltimoretroepiaal: de hele kop is zwart en de buik oranje. Sparrenzanger: veel kleiner, met alleen een oranje keel en gezicht.',
    p: { t: 'song', hd: '#1d1d1f', br: '#ee7a1c', be: '#f08a26', bk: '#1f1f21', wg: '#232325', wb: '#f4f1ea', bi: '#6d7680', bl: 14, bt: 5, lg: '#5c6470', tl: '#d97a22' }, pf: { hd: '#a8884a', br: '#e0a040', be: '#e4b05a', bk: '#8f7a4e', wg: '#6a5d48', tl: '#b88f3e' }, k: ['b', '#b0a48c', '#7d7260', '#6d7680']
  },
  // ---------- Ontario, hoofdstuk 2 ----------
  {
    id: 'helmspecht', nl: 'Noord-Amerikaanse helmspecht', sci: 'Dryocopus pileatus', r: 'on', w: ['on'], cm: 45, b: 'dolk',
    h: ['bos'], c: ['zwart', 'rood', 'wit'], g: ['uitkijk'],
    m: 'Zwart en zo groot als een kraai, met een vuurrode kuif, een witte streep langs de hals en een rode wangstreep.',
    f: 'De wangstreep is zwart in plaats van rood.', j: 'Lijkt op de ouders, maar de kuif is minder gebogen.', kt: '',
    s: 'Roffelt langzaam en diep, zo\'n drie seconden lang, het liefst op een holle boom.',
    ft: [
      'Hakt grote, bijna rechthoekige gaten. Een kleine boom kan er doormidden van breken.',
      'Is dol op mieren. Die likt hij met zijn lange tong uit de spleten.',
      'Een paar blijft meestal voor het leven bij elkaar, en het hele jaar in hetzelfde gebied.'
    ],
    v: 'rode-kardinaal', vt: 'Noord-Amerikaanse helmspecht: zwart lijf en alleen een rode kuif. Rode kardinaal: het hele lijf is rood.',
    p: { t: 'rap', hk: 0, hd: '#c8242a', br: '#232325', be: '#232325', bk: '#1e1e20', wg: '#19191b', nk: '#f1ede4', bi: '#3a3a3d', bl: 26, bt: 6, cr: '#c8242a', kf2: 1, lg: '#4a4a4d', tl: '#19191b' }, k: ['b', '#3a3836', '#2a2826', '#c8242a']
  },
  {
    id: 'amerikaanse-oehoe', nl: 'Amerikaanse oehoe', sci: 'Bubo virginianus', r: 'on', w: ['on'], cm: 55, b: 'haak',
    h: ['bos', 'stad', 'droog'], c: ['bruin', 'grijs'], g: ['uitkijk', 'verstopt'],
    m: 'Grote uil met twee oorpluimen, felgele ogen, een witte keel en dwarse streepjes op de buik.',
    f: 'Gelijk, maar wat groter.', j: '', kt: '',
    s: 'Laag maar luid geroep in vier of vijf lettergrepen.',
    ft: [
      'Kan zijn kop 270 graden draaien. Dat moet ook wel, want zijn ogen kunnen niet bewegen.',
      'Eet stinkdieren. In één nest lagen de resten van 57 stuks.',
      'De pluimen op zijn kop zijn geen oren. Voor het horen doen ze niets.'
    ],
    v: 'visarend', vt: 'Amerikaanse oehoe: oorpluimen en een plat gezicht. Visarend: gladde witte kop en een spierwitte buik.',
    p: { t: 'rap', hd: '#8a6b4c', br: '#c4a681', be: '#d0b895', bk: '#6d5640', wg: '#5f4a37', sp: '#3a2d22', st: 1, bi: '#2b2b2d', bl: 6, bt: 6, cr: '#5f4a37', kf2: 1, lg: '#cdb48e', tl: '#6d5640' }, k: ['b', '#f1efe9', '#c9c3b6', '#2b2b2d']
  },
  {
    id: 'carolina-eend', nl: 'Carolina-eend', sci: 'Aix sponsa', r: 'on', w: ['on'], cm: 50, b: 'eend',
    h: ['moeras', 'water', 'bos'], c: ['groen', 'bruin', 'wit'], g: ['zwemt', 'groep'],
    m: 'Glanzende groene kop met kuif, witte lijnen langs hals en gezicht, en een rood oog.',
    f: 'Minder kleurig, met een witte ring om het oog en een witte keel. Ook met kuif.', j: '', kt: 'Springt een dag na de geboorte uit de boom, soms van wel vijftien meter hoog.',
    s: 'Mannetje: een oplopend fluitje. Vrouwtje: een langgerekte piep als ze schrikt.',
    ft: [
      'Broedt in een holle boom. Met zijn scherpe klauwen kan hij gewoon op een tak zitten.',
      'Slikt eikels heel door. Zijn sterke spiermaag maalt ze fijn.',
      'Hangen nestkasten te dicht bij elkaar, dan legt een vrouwtje soms eieren bij de buren.'
    ],
    v: 'wintertaling', vt: 'Carolina-eend: witte lijnen over de kop en een hangende kuif. Wintertaling: bruine kop met een groene baan, zonder wit.',
    p: { t: 'duck', hd: '#1f5a44', br: '#7a3a32', be: '#d9c49a', bk: '#2f3f3c', wg: '#27434a', nb: '#f4f1ea', bi: '#c8452f', bl: 14, bt: 7, hm: '#1f5a44', tl: '#24302f' }, pf: { hd: '#7d7468', br: '#8a7358', be: '#d6cdbd', bk: '#6d5f4f', wg: '#5b5146', nb: null, bi: '#5a5a5c', hm: '#7d7468' }, k: ['n', '#d9c06a', '#4a3f33', '#5a5a5c']
  },
  {
    id: 'epauletspreeuw', nl: 'Epauletspreeuw', sci: 'Agelaius phoeniceus', r: 'on', w: ['on', 'cr'], cm: 23, b: 'spits',
    h: ['moeras', 'akker', 'weide'], c: ['zwart', 'rood', 'geel'], g: ['groep', 'zingt', 'uitkijk'],
    m: 'Pikzwart met een rode schoudervlek, die onderaan geel is afgezet.',
    f: 'Bruin, met veel strepen op de buik en een lichte wenkbrauw. Ook kleiner.', j: 'Lijkt op het vrouwtje.', kt: 'Komt blind en kaal uit het ei. Na elf tot veertien dagen kan hij het nest uit.',
    s: 'Schor, krassend liedje. Hij laat er zijn rode schouders bij zien.',
    ft: [
      'In de winter vormen ze groepen van soms meer dan een miljoen vogels.',
      'Eén mannetje verdedigt een gebied met soms wel tien vrouwtjes.',
      'Het vrouwtje bouwt het nest alleen, vaak tussen de lisdodden. Dat kost haar drie tot zes dagen.'
    ],
    v: 'montezuma', vt: 'Epauletspreeuw: zwart met rode schouders. Montezumaoropendola: veel groter, kastanjebruin met een gele staart.',
    p: { t: 'song', hd: '#1c1c1e', br: '#1f1f21', be: '#1f1f21', bk: '#1b1b1d', wg: '#19191b', sh: '#d6302a', bi: '#232326', bl: 13, bt: 5, lg: '#2a2a2c', tl: '#19191b' }, pf: { hd: '#6d5a48', br: '#cdbfa9', be: '#d8ccb8', bk: '#5f4e3e', wg: '#54453a', st: 1, sh: null, tl: '#54453a' }, k: ['b', '#8a7f74', '#5f564d', '#4a4644']
  },
  {
    id: 'sparrenzanger', nl: 'Sparrenzanger', sci: 'Setophaga fusca', r: 'on', w: ['on', 'cr'], cm: 12, b: 'dun',
    h: ['bos'], c: ['oranje', 'zwart', 'wit'], g: ['zingt'],
    m: 'Vlammend oranje keel en gezicht met zwarte tekening, een donkere rug en wit in de vleugel.',
    f: 'Fletser, met een gele keel en een doffe gele wenkbrauw.', j: '', kt: '',
    s: 'Eenvoudige reeks hoge, dunne tonen die vaak omhoog gaat.',
    ft: [
      'Zoekt zijn insecten het liefst helemaal boven in de boomtop.',
      'Bestaat in het Engels als Blackburnian warbler, naar de plantkundige Anna Blackburne.',
      'Eet ook rupsen die sparren aantasten. Bij een plaag helpt dat het bos misschien een beetje.'
    ],
    v: 'baltimoretroepiaal', vt: 'Sparrenzanger: klein, met een oranje keel en zwarte strepen op de flanken. Baltimoretroepiaal: hele kop zwart, buik oranje.',
    p: { t: 'song', hd: '#f08a1f', br: '#f0821a', be: '#f3ead6', bk: '#2b2b2e', wg: '#2f2f33', wb: '#f6f3ea', cr: '#232325', kf2: 1, st: 1, bi: '#2a2a2d', bl: 8, bt: 2.6, lg: '#3a332c', tl: '#2f2f33' }, pf: { hd: '#d9b659', br: '#e6c364', bk: '#6d6858', wg: '#5b574c', cr: '#6d6858' }, k: ['b', '#8a8478', '#5f5a50', '#3a332c']
  },
  // ---------- Costa Rica, hoofdstuk 1 ----------
  {
    id: 'quetzal', nl: 'Quetzal', sci: 'Pharomachrus mocinno', r: 'cr', w: ['cr'], cm: 38, b: 'kort',
    h: ['bos', 'berg'], c: ['groen', 'rood'], g: ['verstopt'],
    m: 'Glanzend groen met een rode buik, een borstelige kuif, een gele snavel en staartpluimen langer dan zijn lijf.',
    f: 'Doffer, met een grijze borst en snavel en een kortere staart.', j: 'De lange pluimen van het mannetje hebben soms drie jaar nodig.', kt: 'Krijgt vooral insecten te eten. Na een maand begint hij te vliegen.',
    s: 'Fluit in twee tonen. Buiten de broedtijd is hij erg stil.',
    ft: [
      'Is het nationale dier van Guatemala. Zelfs het geld heet er quetzal.',
      'Slikt wilde avocado\'s heel door en spuugt de pit weer uit. Zo plant hij bomen.',
      'De Maya\'s en Azteken mochten hem niet doden. Ze trokken de staartveren uit en lieten hem weer vrij.'
    ],
    v: 'wenkbrauwmotmot', vt: 'Quetzal: rode buik en lange, zwierige pluimen. Wenkbrauwmotmot: een staart met twee kale stelen en een vlaggetje aan het eind.',
    p: { t: 'roll', hd: '#1f9a62', br: '#22a068', be: '#c4252c', bk: '#1c8f5a', wg: '#23232a', sh: '#22a068', bi: '#e8bf3a', bl: 7, bt: 7, cr: '#2bb074', kf2: 1, tn: 70, tl: '#22a068', lg: '#4a4a4a' }, pf: { br: '#8a9088', bi: '#5a5a5c', tn: 30, kf2: 0 }, k: ['b', '#6d6458', '#4a443b', '#e8bf3a']
  },
  {
    id: 'zwavelborsttoekan', nl: 'Zwavelborsttoekan', sci: 'Ramphastos sulfuratus', r: 'cr', w: ['cr'], cm: 49, b: 'stevig',
    h: ['bos'], c: ['zwart', 'geel', 'groen'], g: ['groep'],
    m: 'Zwart met een gele keel en borst. De enorme snavel is groen, met oranje zijkanten en een rode punt.',
    f: 'Gelijk, alleen het formaat verschilt.', j: '', kt: 'Blijft acht tot negen weken in het nest. In die tijd groeit zijn snavel uit.',
    s: 'Krassend geluid, als "rrrk". Een luid mannetje hoor je op een kilometer afstand.',
    ft: [
      'Zijn snavel lijkt loodzwaar, maar is van binnen hol en sponzig.',
      'Slaapt met vijf of zes in één boomholte, met de staart over het lijf gevouwen.',
      'Toekans duelleren met hun snavels en gooien elkaar stukken fruit toe.'
    ],
    v: 'tok', vt: 'Zwavelborsttoekan: zwart lijf, gele borst en een groene snavel. Roodsnaveltok: gevlekte vleugels, witte buik en een rode snavel.',
    p: { t: 'roll', hd: '#1d1d1f', br: '#f2d02e', be: '#1f1f21', bk: '#1b1b1d', wg: '#19191b', un: '#d2302a', bi: '#7fbf3a', bl: 42, bt: 13, bc: 6, lg: '#5a8fc0', tl: '#19191b' }, k: ['b', '#d8a08a', '#b87f6a', '#c9b45a']
  },
  {
    id: 'klokvogel', nl: 'Drielelklokvogel', sci: 'Procnias tricarunculatus', r: 'cr', w: ['cr'], cm: 28, b: 'kort',
    h: ['bos', 'berg'], c: ['bruin', 'wit'], g: ['zingt', 'verstopt'],
    m: 'Kastanjebruin met een witte kop en borst. Aan zijn snavel bungelen drie lange, donkere lellen.',
    f: 'Olijfgroen met gele strepen op de buik. Geen lellen.', j: 'Mannetjes lijken op een vrouwtje tot ze zeven jaar zijn.', kt: '',
    s: 'Een holle, houten "bonk", alsof iemand op een klok slaat.',
    ft: [
      'Zijn roep hoort bij de luidste ter wereld. Je hoort hem op meer dan 800 meter.',
      'Moet zijn lied leren. Door de jaren heen verandert het zelfs.',
      'In de balts roept hij recht in haar oor. Van de klap valt ze van de tak.'
    ],
    v: 'montezuma', vt: 'Drielelklokvogel: witte kop en drie lellen. Montezumaoropendola: donkere kop, gele staart en een snavel met rode punt.',
    p: { t: 'song', hd: '#f6f3ec', br: '#f6f3ec', be: '#8a4a26', bk: '#8f4d28', wg: '#7d4222', bi: '#1f1f21', bl: 10, bt: 6, lg: '#3a332c', tl: '#7d4222' }, pf: { hd: '#7a8a3e', br: '#c3bf62', be: '#d2cc72', st: 1, bk: '#71813a', wg: '#667534', tl: '#667534' }, k: ['b', '#b0ab98', '#8a8574', '#3a332c']
  },
  {
    id: 'montezuma', nl: 'Montezumaoropendola', sci: 'Psarocolius montezuma', r: 'cr', w: ['cr'], cm: 50, b: 'dolk',
    h: ['bos', 'akker'], c: ['bruin', 'zwart', 'geel'], g: ['groep', 'balts'],
    m: 'Kastanjebruin met een zwarte kop, een blauwe wang, een gele staart en een zwarte snavel met rode punt.',
    f: 'Lijkt op het mannetje, maar is veel kleiner.', j: 'Doffer, met een blekere snavel.', kt: '',
    s: 'Eerst geborrel, dan een luid klokkend gegorgel. Het mannetje buigt er diep bij voorover.',
    ft: [
      'Een mannetje weegt ruim twee keer zoveel als een vrouwtje.',
      'De vrouwtjes weven hangende nesten van 60 tot 180 cm lang. In één kolonie hingen er 172.',
      'Draagt de naam van Moctezuma II, keizer van de Azteken.'
    ],
    v: 'epauletspreeuw', vt: 'Montezumaoropendola: heel groot, bruin, met een gele staart. Epauletspreeuw: klein en zwart met rode schouders.',
    p: { t: 'song', hd: '#1f1c1b', br: '#4a2a1c', be: '#6d3a20', bk: '#74401f', wg: '#5f331b', bi: '#2a2624', bl: 24, bt: 7, lg: '#2a2624', tn: 34, tl: '#f0c52c' }, k: ['b', '#c9a48c', '#a07c66', '#6d5a4c']
  },
  {
    id: 'geelbroekmanakin', nl: 'Geelbroekmanakin', sci: 'Ceratopipra mentalis', r: 'cr', w: ['cr'], cm: 10, b: 'kort',
    h: ['bos'], c: ['zwart', 'rood', 'geel'], g: ['balts'],
    m: 'Fluweelzwart met een knalrode kop, felgele dijen en witte ogen.',
    f: 'Olijfgroen, met een lichtere geelgroene buik en bruine ogen.', j: 'Lijkt op het vrouwtje.', kt: '',
    s: '',
    ft: [
      'Eet bijna alleen fruit. Binnen achttien minuten is een besje er alweer uit.',
      'In Costa Rica vonden onderzoekers zaden van zeventig soorten planten in zijn poep.',
      'De Engelsen noemen hem naar zijn rode kop, wij naar zijn gele broek.'
    ],
    v: 'robijnkeelkolibrie', vt: 'Geelbroekmanakin: zwart met een rode kop en een kort snaveltje. Robijnkeelkolibrie: groen met een rode keel en een lange snavel.',
    p: { t: 'song', hd: '#d92a22', br: '#1c1c1e', be: '#1c1c1e', bk: '#19191b', wg: '#171719', un: '#f0cf34', bi: '#8a7a68', bl: 6, bt: 4, lg: '#6d5440', tl: '#171719', tn: 12 }, pf: { hd: '#7f8f3e', br: '#a5ad5a', be: '#b7bd6c', bk: '#76863a', wg: '#6a7a34', un: null, tl: '#6a7a34' }, k: ['b', '#a89a88', '#7d7060', '#6d5440']
  },
  // ---------- Costa Rica, hoofdstuk 2 ----------
  {
    id: 'geelvleugelara', nl: 'Geelvleugelara', sci: 'Ara macao', r: 'cr', w: ['cr'], cm: 84, b: 'haak',
    h: ['bos', 'kust'], c: ['rood', 'geel', 'blauw'], g: ['groep'],
    m: 'Vuurrood met gele en blauwe vleugels en een heel lange, spitse staart. Rond het oog zit kale witte huid.',
    f: '', j: 'Heeft donkere ogen. Volwassen vogels hebben lichtgele ogen.', kt: '',
    s: 'Harde, schorre kreten die kilometers ver dragen.',
    ft: [
      'Meer dan de helft van zijn lengte is staart.',
      'Kan in gevangenschap wel 75 jaar oud worden. Meestal wordt hij 40 tot 50.',
      'Langs de kust van Costa Rica zijn honderden bomen voor hem geplant. Er zijn nu veel meer ara\'s.'
    ],
    v: 'zwavelborsttoekan', vt: 'Geelvleugelara: rood met een kromme snavel en een lange staart. Zwavelborsttoekan: zwart en geel met een enorme groene snavel.',
    p: { t: 'rap', hd: '#d4262a', br: '#d4262a', be: '#cf2a2a', bk: '#cc2428', wg: '#2f62b8', sh: '#efc52e', bi: '#e6dcc6', bl: 11, bt: 11, tn: 74, lg: '#4a4644', tl: '#c4262a' }, k: ['b', '#d8a08a', '#b87f6a', '#8a8078']
  },
  {
    id: 'wenkbrauwmotmot', nl: 'Wenkbrauwmotmot', sci: 'Eumomota superciliosa', r: 'cr', w: ['cr'], cm: 34, b: 'stevig',
    h: ['bos', 'droog'], c: ['blauw', 'groen', 'bruin'], g: ['uitkijk'],
    m: 'Blauwgroen met een roodbruine rug en buik, een helderblauwe wenkbrauw en een staart met twee vlaggetjes.',
    f: 'Gelijk. Ook zij heeft de bijzondere staart.', j: '', kt: '',
    s: 'Neuzige, kwakende roep die ver draagt.',
    ft: [
      'Zwaait zijn staart als een slinger als hij een roofdier ziet. Zo zegt hij: ik heb je gezien.',
      'De baardjes aan zijn staartveren zitten los en slijten eraf. Alleen de vlaggetjes blijven over.',
      'Is het symbool van zowel Nicaragua als El Salvador.'
    ],
    v: 'quetzal', vt: 'Wenkbrauwmotmot: vlaggetjes aan de staart en een roodbruine rug. Quetzal: rode buik en lange groene pluimen.',
    p: { t: 'roll', hd: '#5f9a86', br: '#6aa38c', be: '#b8683a', bk: '#a85f38', wg: '#2f8fd0', bi: '#1f1f21', bl: 17, bt: 6, ts: 1, tn: 44, lg: '#3a332c', tl: '#2f9ad8' }, k: ['b', '#d8a08a', '#b87f6a', '#3a332c']
  },
  {
    id: 'schuitbekreiger', nl: 'Schuitbekreiger', sci: 'Cochlearius cochlearius', r: 'cr', w: ['cr'], cm: 54, b: 'eend',
    h: ['moeras', 'water', 'rivier'], c: ['grijs', 'wit', 'bruin'], g: ['verstopt', 'groep'],
    m: 'Lichtgrijs met een zwarte kuif, een roodbruine buik en een snavel zo breed als een schuit.',
    f: 'Iets kleiner en grijzer, met een kortere kuif.', j: 'Donkerder dan de ouders en zonder kuif.', kt: 'Grijs dons op de rug en geelgroene poten.',
    s: 'Kwaakt, een beetje zoals een kikker.',
    ft: [
      'Vertrekt een half uur na zonsondergang om te eten. Bij maanlicht of lampen eet hij niet.',
      'Schept met zijn brede snavel zijn prooi van het water.',
      'Is de enige soort in zijn geslacht. Vroeger kreeg hij zelfs een eigen familie.'
    ],
    v: 'rode-lepelaar', vt: 'Schuitbekreiger: korte, heel brede zwarte snavel. Rode lepelaar: roze, met een lange snavel die eindigt in een lepel.',
    p: { t: 'heron', n: 12, nw: 15, hd: '#1f1f22', br: '#eceae4', be: '#a8643e', bk: '#a9adb2', wg: '#9da2a8', bi: '#2a2a2d', bl: 24, bt: 12, hm: '#1f1f22', lg: '#a9a56a', l: 24, r: 13, tl: '#9da2a8' }, k: ['b', '#8f9296', '#6a6d72', '#9aa54e']
  },
  {
    id: 'rode-lepelaar', nl: 'Rode lepelaar', sci: 'Platalea ajaja', r: 'cr', w: ['cr'], cm: 78, b: 'lepel',
    h: ['water', 'moeras', 'kust'], c: ['roze', 'wit'], g: ['maait', 'groep'],
    m: 'Roze vleugels, een witte hals, een kale groenige kop en een grijze lepelsnavel.',
    f: 'Gelijk aan het mannetje.', j: 'Bleker roze, met een witte kop die nog veren heeft en een gelige snavel.', kt: '',
    s: '',
    ft: [
      'Zijn roze kleur komt uit zijn eten, net als bij de flamingo.',
      'Zwaait zijn snavel heen en weer door het water en zeeft zo de modder.',
      'Zilverreigers lopen graag achter hem aan. Hij woelt het water om, zij pakken wat vlucht.'
    ],
    v: 'lepelaar', vt: 'Rode lepelaar: roze met een kale kop. Lepelaar: helemaal wit, met veren op de kop.',
    p: { t: 'heron', n: 26, nw: 9, hd: '#c3c9a8', br: '#f4efe9', be: '#f0a3b0', bk: '#ee9aa9', wg: '#e8798e', sh: '#d02a4a', bi: '#9a9c98', bl: 36, bt: 5, lg: '#b3364a', tl: '#e8a06a', lp: 1 }, pj: { hd: '#f4f1ea', be: '#f6dcdc', bk: '#f3cfd2', wg: '#efc0c6', sh: null, bi: '#d9c07a' }, k: ['b', '#f2d5d5', '#d9b0b0', '#d9a07a']
  },
  {
    id: 'zonneral', nl: 'Zonneral', sci: 'Eurypyga helias', r: 'cr', w: ['cr'], cm: 45, b: 'spits',
    h: ['rivier', 'bos'], c: ['bruin', 'grijs', 'zwart'], g: ['verstopt', 'grondzoeker'],
    m: 'Fijn getekend in bruin, grijs en zwart. Pas met open vleugels zie je twee grote ogen in rood, geel en zwart.',
    f: 'Bijna gelijk, met kleine verschillen in de tekening van keel en kop.', j: '', kt: 'Komt goed ontwikkeld uit het ei, maar blijft toch een paar weken in het nest.',
    s: '',
    ft: [
      'Schrik je hem op, dan gaan de vleugels open en kijken twee enorme ogen je aan.',
      'Is de enige soort in zijn familie. Zijn naaste verwant, de kagoe, woont in Nieuw-Caledonië.',
      'In gevangenschap ziet men hem vissen met aas. Dat doen maar weinig vogels.'
    ],
    v: 'schuitbekreiger', vt: 'Zonneral: dunne, spitse snavel en een getekend lijf. Schuitbekreiger: egaal grijs met een heel brede snavel.',
    p: { t: 'heron', n: 22, nw: 8, hd: '#2a2624', br: '#a5886a', be: '#d9c7a8', bk: '#7d6d5c', wg: '#8a7a68', wbs: '#3a322b', bi: '#e08a3a', bl: 24, bt: 3.6, lg: '#e0823a', l: 22, tl: '#8a7a68' }, k: ['b', '#c9b48c', '#6d5a44', '#8a7a68']
  }
];
const kort = `robijnkeelkolibrie;Rode keel die soms zwart lijkt|~Hangt stil in de lucht|~Groene rug;ro-bijn-keel-ko-li-brie
rode-kardinaal;Helemaal knalrood met een kuif|~Zwart masker|~Dikke koraalrode snavel;ro-de -kar-di-naal
blauwe-gaai;Zwarte band om de hals|~Blauwe kuif|~Gestreepte vleugels en staart;blau-we -gaai
roodborstlijster;Oranjerode borst, grijsbruine rug|~Gele snavel|~Witte vlekjes om het oog;rood-borst-lijs-ter
baltimoretroepiaal;Oranje buik, zwarte kop|~Witte strepen op de vleugel|~Zoet gefluit;bal-ti-more-troe-pi-aal
helmspecht;Vuurrode kuif op een zwart lijf|~Hakt rechthoekige gaten|~Witte streep langs de hals;noord-a-me-ri-kaan-se -helm-specht
amerikaanse-oehoe;Twee oorpluimen|~Felgele ogen|~Witte keel;a-me-ri-kaan-se -oe-hoe
carolina-eend;Witte lijnen over een groene kop|~Hangende kuif|~Rood oog;ca-ro-li-na-eend
epauletspreeuw;Rode schouders|~Geel randje onder het rood|~Verder pikzwart;e-pau-let-spreeuw
sparrenzanger;Vlammend oranje keel|~Zwarte strepen op de flanken|~Zit hoog in de boom;spar-ren-zan-ger
quetzal;Staartpluimen langer dan zijn lijf|~Rode buik|~Borstelige kuif;
zwavelborsttoekan;Reuzensnavel in groen, oranje en rood|~Gele borst|~Zwart lijf;zwa-vel-borst-toe-kan
klokvogel;Drie lellen aan de snavel|~Witte kop, bruin lijf|~Roept een harde "bonk";drie-lel-klok-vo-gel
montezuma;Gele staart onder een bruin lijf|~Snavel met een rode punt|~Blauwe wang;mon-te-zu-ma-o-ro-pen-do-la
geelbroekmanakin;Gele broek|~Knalrode kop|~Witte ogen;geel-broek-ma-na-kin
geelvleugelara;Rood met geel en blauw in de vleugel|~Heel lange staart|~Kale witte wang;geel-vleu-gel-a-ra
wenkbrauwmotmot;Staart met twee vlaggetjes|~Helderblauwe wenkbrauw|~Roodbruine rug;wenk-brauw-mot-mot
schuitbekreiger;Snavel zo breed als een schuit|~Zwarte kuif|~Actief in het donker;schuit-bek-rei-ger
rode-lepelaar;Roze met een lepelsnavel|~Kale, groenige kop|~Maait door het water;ro-de -le-pe-laar
zonneral;Grote ogen op de open vleugels|~Lange, spitse snavel|~Fijn gestreept lijf;zon-ne-ral`;
const groep = { on1: 'Tuin en bosrand', on2: 'Diep bos en moeras', cr1: 'Regenwoud', cr2: 'Kust, rivier en droog bos' };
const uitleg = {
  onu1: { n: 'Slimme tuingasten', t: 'Vier vogels waar je gewoon vanaf de veranda naar kijkt.', d: [
    ['robijnkeelkolibrie', 'm', 'Verdubbelen voor vertrek', 'Voor de oversteek naar het zuiden verdubbelt hij zijn vet. Boven zee verbrandt hij alles, want onderweg is er niets te eten.', 'Wie verdubbelt zijn vetvoorraad voor een vlucht van 800 km?', ['rode-kardinaal', 'blauwe-gaai', 'roodborstlijster'], 'De robijnkeelkolibrie steekt in ongeveer twintig uur de Golf van Mexico over.'],
    ['blauwe-gaai', 'm', 'Blauw dat er niet is', 'In zijn veren zit alleen donkere kleurstof. Het blauw ontstaat door hoe licht op de bouw van de veer valt.', 'Bij wie verdwijnt de kleur als je een veer plet?', ['rode-kardinaal', 'baltimoretroepiaal', 'roodborstlijster'], 'Het blauw van de blauwe gaai is een spel van licht, geen verf.'],
    ['rode-kardinaal', 'm', 'Je bent wat je eet', 'Zijn rood maakt hij van kleurstoffen uit zijn voer. Krijgt hij alleen gele kleurstof, dan wordt hij bleker.', 'Wie haalt zijn rode kleur uit zijn eten?', ['blauwe-gaai', 'robijnkeelkolibrie', 'roodborstlijster'], 'De rode kardinaal zet gele en rode kleurstof uit zijn voer om in rode veren.'],
    ['baltimoretroepiaal', 'm', 'Sap uit een prik', 'Hij steekt zijn gesloten snavel in een zachte vrucht en doet hem dan open. Het sap likt hij op met zijn tong.', 'Wie doet zijn snavel ín de vrucht open om het sap op te likken?', ['roodborstlijster', 'rode-kardinaal', 'blauwe-gaai'], 'De baltimoretroepiaal kiest er de donkerste vruchten voor uit.']] },
  onu2: { n: 'Wonen in het bos', t: 'Hakken, springen, draaien en klimmen.', d: [
    ['helmspecht', 'm', 'Timmerman met een kuif', 'Hij zoekt mieren in dood hout. Zijn gaten zijn groot en bijna rechthoekig, dus je ziet meteen wie er was.', 'Wie hakt bijna rechthoekige gaten in bomen?', ['amerikaanse-oehoe', 'sparrenzanger', 'carolina-eend'], 'Aan die gaten herken je de Noord-Amerikaanse helmspecht, ook als hij al weg is.'],
    ['carolina-eend', 'm', 'De grote sprong', 'Hij broedt in een holle boom. Een dag oud klimmen de kuikens naar de rand en springen ze naar beneden.', 'Welke kuikens springen na één dag uit een boom?', ['epauletspreeuw', 'helmspecht', 'amerikaanse-oehoe'], 'Ze landen op water of op zachte bladeren, en dat gaat goed.'],
    ['amerikaanse-oehoe', 'm', 'Kop om, ogen stil', 'Zijn ogen zijn lang, net telelenzen. Ze kunnen niet draaien. Daarom draait hij zijn hele kop, tot driekwart rond.', 'Wie kan zijn kop driekwart ronddraaien?', ['helmspecht', 'carolina-eend', 'epauletspreeuw'], '270 graden haalt de Amerikaanse oehoe.'],
    ['sparrenzanger', 'm', 'Iedereen zijn verdieping', 'Zangers in hetzelfde bos zitten elkaar weinig in de weg. Deze zoekt zijn insecten vooral in de top.', 'Wie zoekt zijn eten het liefst in de boomtop?', ['epauletspreeuw', 'carolina-eend', 'amerikaanse-oehoe'], 'Kijk dus omhoog als je een sparrenzanger zoekt.']] },
  cru1: { n: 'Het bos leeft van vogels', t: 'Fruiteters planten het regenwoud van morgen.', d: [
    ['quetzal', 'm', 'Avocado\'s planten', 'Hij slikt wilde avocado\'s heel door. De pit komt er ergens anders weer uit. Zo verspreidt hij minstens 32 soorten bomen.', 'Wie verspreidt de pitten van wilde avocado\'s?', ['montezuma', 'zwavelborsttoekan', 'geelbroekmanakin'], 'Zonder de quetzal groeien er minder nieuwe bomen in het nevelwoud.'],
    ['zwavelborsttoekan', 'm', 'Groot maar licht', 'De snavel is een derde van zijn lengte. Van binnen is hij hol en sponzig, met een harde laag eromheen.', 'Wiens snavel is hol en sponzig van binnen?', ['quetzal', 'klokvogel', 'montezuma'], 'Daarmee kan de zwavelborsttoekan bij fruit waar anderen niet bij kunnen.'],
    ['klokvogel', 'm', 'Een klok in het bos', 'Hij is schuw, dus je hoort hem eerder dan je hem ziet. Zijn "bonk" draagt meer dan 800 meter ver.', 'Wie hoor je op 800 meter afstand "bonk" roepen?', ['quetzal', 'geelbroekmanakin', 'zwavelborsttoekan'], 'De drielelklokvogel is een van de luidste vogels op aarde.'],
    ['montezuma', 'm', 'Hangende huizen', 'De vrouwtjes weven lange nesten van vezels en ranken. Ze hangen met tientallen tegelijk in één boom.', 'Wie weeft nesten die tot 180 cm lang naar beneden hangen?', ['klokvogel', 'zwavelborsttoekan', 'quetzal'], 'Een kolonie van de montezumaoropendola telt meestal zo\'n dertig nesten.']] },
  cru2: { n: 'Bijzonder gereedschap', t: 'Een schuit, een lepel, een vlag en twee ogen.', d: [
    ['schuitbekreiger', 'm', 'Vissen op de tast', 'Hij eet in het pikkedonker, in ondiep en troebel water. Onderzoekers denken dat hij zijn prooi voelt met zijn snavel.', 'Wie eet alleen als het echt donker is?', ['rode-lepelaar', 'geelvleugelara', 'wenkbrauwmotmot'], 'Zelfs bij maanlicht stopt de schuitbekreiger met eten.'],
    ['wenkbrauwmotmot', 'm', 'Zwaaien met een vlag', 'Ziet hij een roofdier, dan zwaait hij zijn staart heen en weer. De jager weet dan dat aanvallen weinig zin heeft.', 'Wie zwaait met zijn staart om een jager te waarschuwen?', ['geelvleugelara', 'zonneral', 'rode-lepelaar'], 'De boodschap van de wenkbrauwmotmot: ik heb je allang gezien.'],
    ['rode-lepelaar', 'm', 'Zeven met een lepel', 'Hij loopt rustig door ondiep water en zwaait zijn snavel van links naar rechts. De platte punt zeeft de modder.', 'Wie zwaait zijn snavel heen en weer door het water?', ['schuitbekreiger', 'zonneral', 'wenkbrauwmotmot'], 'Zilverreigers eten graag mee met de rode lepelaar.'],
    ['zonneral', 'm', 'Twee ogen op de vleugels', 'In rust valt hij nauwelijks op. Voelt hij zich bedreigd, dan klapt hij zijn vleugels open.', 'Wie laat twee grote ogen op zijn vleugels zien?', ['wenkbrauwmotmot', 'schuitbekreiger', 'geelvleugelara'], 'Van die plotselinge blik schrikt een roofdier.']] }
};
// spanwijdte in cm en gewicht, alleen als de bron ze noemt
const maat = {
  'robijnkeelkolibrie': ['8-11', '2-6 g'], 'rode-kardinaal': ['25-31', ''], 'blauwe-gaai': ['34-43', '70-100 g'], 'roodborstlijster': ['31-41', '59-94 g'], 'baltimoretroepiaal': ['23-32', '22-42 g'],
  'helmspecht': ['66-75', '225-400 g'], 'amerikaanse-oehoe': ['91-153', ''], 'carolina-eend': ['66-73', '454-862 g'], 'epauletspreeuw': ['', '29-82 g'], 'sparrenzanger': ['20-22', '8-13 g'],
  'quetzal': ['', '210 g'], 'zwavelborsttoekan': ['', '380-500 g'], 'montezuma': ['', '230-520 g'], 'geelbroekmanakin': ['', '16 g'], 'geelvleugelara': ['', '1 kg'], 'wenkbrauwmotmot': ['', '65 g'],
  'rode-lepelaar': ['120-133', '1,2-1,8 kg'], 'zonneral': ['', '200 g']
};
// nummers uit gbif.json (lijst "foto" per soort)
const foto = {
  'robijnkeelkolibrie': { m: 3, v: 174 }, 'rode-kardinaal': { m: 37, v: 143, j: 248 }, 'blauwe-gaai': { m: 78, j: 238 }, 'roodborstlijster': { m: 11, j: 263 }, 'baltimoretroepiaal': { m: 97, v: 173, j: 210 },
  'helmspecht': { m: 126, v: 163 }, 'amerikaanse-oehoe': { m: 8, j: 229, k: 194 }, 'carolina-eend': { m: 166, v: 137, k: 171 }, 'epauletspreeuw': { m: 81, v: 164, j: 191 }, 'sparrenzanger': { m: 6, v: 121 },
  'quetzal': { m: 125, v: 114 }, 'zwavelborsttoekan': { m: 24 }, 'klokvogel': { m: 9, v: 31 }, 'montezuma': { m: 50 }, 'geelbroekmanakin': { m: 58, v: 68 },
  'geelvleugelara': { m: 95 }, 'wenkbrauwmotmot': { m: 55 }, 'schuitbekreiger': { m: 83 }, 'rode-lepelaar': { m: 92 }, 'zonneral': { m: 13 }
};
// nummer, beginseconde en de laagste toon die overblijft
const geluid = {
  'robijnkeelkolibrie': [20, 0, 2500], 'rode-kardinaal': [0, 0, 800], 'blauwe-gaai': [3, 2.5, 800], 'roodborstlijster': [6, 1, 900], 'baltimoretroepiaal': [7, 0, 900],
  'helmspecht': [7, 0.5, 500], 'amerikaanse-oehoe': [13, 1.2, 150], 'carolina-eend': [3, 0, 500], 'epauletspreeuw': [3, 2.5, 700], 'sparrenzanger': [6, 0, 2500],
  'quetzal': [0, 0, 400], 'zwavelborsttoekan': [0, 0, 500], 'klokvogel': [7, 0, 700], 'montezuma': [0, 0, 300], 'geelvleugelara': [0, 3.5, 400]
};
const ook = { visarend: ['on', 'cr'], visdief: ['on', 'cr'], strandloper: ['on'], slobeend: ['on'] };
const krap = ['amerikaanse-oehoe-229', 'sparrenzanger-6'];
const hand = {};
module.exports = { route: 'kolibrie', vogels: V, kort, groep, uitleg, maat, foto, geluid, ook, hand, krap };
