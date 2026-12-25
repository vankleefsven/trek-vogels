// Route van de amoerroodpootvalk: tien vogels in India, tien in Zuid-Afrika.
// Elk feit komt uit de Engelse of Nederlandse Wikipedia. Tegenstrijdige gegevens en feiten zonder bron staan er niet in.
const V = [
  // ---------- India, hoofdstuk 1 ----------
  {
    id: 'amoervalk', nl: 'Amoerroodpootvalk', sci: 'Falco amurensis', r: 'in', w: ['in', 'za'], cm: 29, b: 'haak',
    h: ['weide', 'droog'], c: ['grijs', 'rood', 'wit'], g: ['luchtjager', 'uitkijk', 'groep', 'bidt'],
    m: 'Donkergrijs met roodbruine dijen en oranjerode poten. In de vlucht zie je wit onder de vleugel.',
    f: 'Lichter van onderen met vlekken, en een oranje ring om het oog.', j: 'Lijkt op het vrouwtje.', kt: '',
    s: '',
    ft: [
      'Vliegt van Siberië via India naar zuidelijk Afrika, dwars over de Arabische Zee.',
      'Boven zee trekken tegelijk ook libellen mee. Waarschijnlijk eet hij die onderweg op.',
      'In 2012 werden er in het dorp Pangti nog massaal gevangen. Nu beschermen de bewoners hem.'
    ],
    v: 'grijzewouw', vt: 'Amoerroodpootvalk: donkergrijs met rode poten en rode dijen. Grijze wouw: lichtgrijs en wit met zwarte schouders.',
    p: { t: 'rap', hd: '#565c64', br: '#767c84', be: '#7d838a', bk: '#4a5058', wg: '#434951', un: '#a84a2a', bi: '#4a4a4c', b0: '#e0682f', lg: '#e2602c', bl: 8, bt: 6, tn: 30, r: 13, ry: 20, tl: '#4a5058' }, pf: { hd: '#8a8f96', br: '#efe6d6', be: '#f3e4cc', un: '#e6c79c', st: 1 }, k: ['b', '#f1efe9', '#d9d5cc', '#e0884a']
  },
  {
    id: 'neushoornvogel', nl: 'Dubbelhoornige neushoornvogel', sci: 'Buceros bicornis', r: 'in', w: ['in'], cm: 110, b: 'krom',
    h: ['bos', 'berg'], c: ['zwart', 'wit', 'geel'], g: ['groep', 'uitkijk'],
    m: 'Reusachtig, zwart met wit, met een geel-zwarte helm boven op zijn enorme gele snavel. De ogen zijn rood.',
    f: 'Kleiner, met blauwwitte ogen. De achterkant van de helm is roodachtig.', j: 'Heeft nog geen helm. Die is pas na vijf jaar klaar.', kt: '',
    s: 'Luid "kok", ongeveer één keer per seconde. Het vrouwtje valt in en samen gaan ze steeds sneller.',
    ft: [
      'Zijn vleugelslag hoor je van ver. Het lijkt op een stoomlocomotief die op gang komt.',
      'Het geel op zijn snavel smeert hij er zelf op. Het komt uit een klier bij zijn staart.',
      'Het vrouwtje metselt zichzelf in een holle boom in. Het mannetje voert haar door een spleet.'
    ],
    v: 'geelsnaveltok', vt: 'Dubbelhoornige neushoornvogel: reusachtig, met een helm op de snavel. Zuidelijke geelsnaveltok: half zo groot, met een simpele gele snavel.',
    p: { t: 'roll', hd: '#1f1d1c', br: '#1f1d1c', nk: '#efe2b4', be: '#f2ead2', bk: '#1c1a1a', wg: '#1c1a1a', wb: '#f0e2b0', bi: '#efb92c', bl: 34, bt: 14, hm: '#f0c23a', lg: '#4a4744', tn: 46, tl: '#f3eddc', r: 14, n: 6, nw: 18 }, k: ['b', '#d8a08a', '#b87f6a', '#c9a878']
  },
  {
    id: 'vlaggendrongo', nl: 'Vlaggendrongo', sci: 'Dicrurus paradiseus', r: 'in', w: ['in'], cm: 31, b: 'stevig',
    h: ['bos', 'berg'], c: ['zwart'], g: ['luchtjager', 'uitkijk', 'zingt', 'groep'],
    m: 'Glanzend zwart, met een gekrulde kuif boven de snavel en twee lange staartdraden met een vlaggetje eraan.',
    f: 'Gelijk.', j: 'Doffer, en soms nog zonder kuif.', kt: '',
    s: 'Heel veel harde geluiden door elkaar. Hij doet ook andere vogels perfect na.',
    ft: [
      'In de vlucht lijkt het alsof twee grote bijen achter een zwarte vogel aan zitten.',
      'Steelt soms insecten van vogels die met hem mee jagen.',
      'In India heet hij ook kothwal, politieagent. Zijn roep klinkt als een politiefluitje.'
    ],
    v: 'paradijsmonarch', vt: 'Vlaggendrongo: helemaal zwart, met vlaggetjes aan dunne draden. Indiase paradijsmonarch: wit of roodbruin met lange linten.',
    p: { t: 'song', hd: '#1b1d24', br: '#1f2129', be: '#23252d', bk: '#1a1c24', wg: '#15171e', bi: '#1a1a1c', bl: 12, bt: 6, cr: '#1b1d24', ts: 1, tn: 48, lg: '#1f1f22', tl: '#15171e' }, k: ['b', '#5a5550', '#403c38', '#1f1f22']
  },
  {
    id: 'paradijsmonarch', nl: 'Indiase paradijsmonarch', sci: 'Terpsiphone paradisi', r: 'in', w: ['in'], cm: 21, b: 'stevig',
    h: ['bos', 'stad'], c: ['wit', 'zwart', 'bruin'], g: ['luchtjager'],
    m: 'Glanzend zwarte kop met een kuif en twee staartlinten tot 30 cm. De rest is wit, of juist roodbruin.',
    f: 'Roodbruin met een grijze keel en een korte staart.', j: 'Jonge mannetjes zijn roodbruin en krijgen hun lange staart pas in het tweede of derde jaar.', kt: '',
    s: 'Korte, schorre kreten.',
    ft: [
      'Er zijn witte en roodbruine mannetjes. Waarom dat zo is, weten we nog niet zeker.',
      'Nestelt graag vlak bij drongo\'s. Die jagen roofdieren weg.',
      'Bouwt een netjes kommetje van twijgjes en spinrag, aan het eind van een lage tak.'
    ],
    v: 'vlaggendrongo', vt: 'Indiase paradijsmonarch: alleen de kop is zwart, met lange linten aan de staart. Vlaggendrongo: helemaal zwart, met vlaggetjes.',
    p: { t: 'song', hd: '#1c2233', br: '#f7f6f2', be: '#fbfaf7', bk: '#f3f2ee', wg: '#eceae4', bi: '#3a4a78', bl: 9, bt: 5, cr: '#1c2233', tn: 74, lg: '#4a5878', tl: '#f7f6f2' }, pf: { br: '#a9a6a4', be: '#e6e1da', bk: '#b0623a', wg: '#a65a34', tl: '#b0623a', tn: 26 }, k: ['b', '#d8a08a', '#b87f6a', '#8a7a68']
  },
  {
    id: 'glansfazant', nl: 'Himalayaglansfazant', sci: 'Lophophorus impejanus', r: 'in', w: ['in'], cm: 70, b: 'krom',
    h: ['berg', 'bos', 'weide'], c: ['groen', 'blauw', 'bruin'], g: ['grondzoeker', 'loopt'],
    m: 'Glimt in alle kleuren: groene kop met een kuif, koperen nek, blauwe rug en een roodbruine staart.',
    f: 'Bruin met een witte keel en een witte streep op de staart.', j: 'Lijkt op het vrouwtje. Eerstejaars mannetjes zijn wel groter.', kt: '',
    s: '',
    ft: [
      'Is de nationale vogel van Nepal. Daar heet hij danphe.',
      'Graaft in de sneeuw naar wortels en kleine diertjes.',
      'Leeft tot 4500 meter hoog. In de winter zakt hij af tot ongeveer 2000 meter.'
    ],
    v: 'pauw', vt: 'Himalayaglansfazant: gedrongen, met een korte roodbruine staart. Blauwe pauw: blauwe hals en een heel lange sleep.',
    p: { t: 'plov', rx: 44, ry: 26, a: 10, n: 8, nw: 19, l: 18, hd: '#1f7a5a', br: '#22303c', nk: '#b8602c', be: '#1c2430', bk: '#2f5a9a', wg: '#2a4f8c', bi: '#5a5a55', bl: 13, bt: 6, cr: '#2f8a6a', lg: '#8a8a6a', tn: 30, tl: '#b8602c', r: 13 }, pf: { hd: '#7a6348', br: '#8a7054', nk: '#f0ebe0', be: '#8f7658', bk: '#7a6248', wg: '#6f583f', cr: '#7a6348', tl: '#7a6248', st: 1 }, k: ['b', '#c9ab7c', '#7a5c3c', '#b89a78']
  },
  // ---------- India, hoofdstuk 2 ----------
  {
    id: 'pauw', nl: 'Blauwe pauw', sci: 'Pavo cristatus', r: 'in', w: ['in'], cm: 110, b: 'stevig',
    h: ['bos', 'akker', 'stad'], c: ['blauw', 'groen', 'bruin'], g: ['loopt', 'grondzoeker', 'groep'],
    m: 'Felblauwe hals, een waaiertje op de kop en een sleep vol ogen. Met sleep wordt hij twee meter lang.',
    f: 'Bruin met een wit gezicht en een groene hals, zonder sleep.', j: 'Lijkt op het vrouwtje. De sleep is pas na vier jaar helemaal klaar.', kt: 'Loopt meteen achter zijn moeder aan. Soms klimt hij op haar rug.',
    s: 'Luid "mee-auw", vooral vlak voor de regentijd.',
    ft: [
      'De sleep is niet zijn staart. Het zijn verlengde dekveren die op de staart liggen.',
      'In de sleep zit geen gekleurde verf. De kleuren ontstaan door de bouw van de veer.',
      'Elk jaar verliest hij de hele sleep. Rond februari is die weer compleet.'
    ],
    v: 'glansfazant', vt: 'Blauwe pauw: blauwe hals en een lange sleep met ogen. Himalayaglansfazant: gedrongen, met een groene kop en een korte staart.',
    p: { t: 'plov', rx: 46, ry: 25, a: 12, n: 26, nw: 14, l: 34, hd: '#1f4fa8', br: '#1f55b0', nk: '#1f55b0', be: '#1c3040', bk: '#2f7a58', wg: '#a87a4a', bi: '#8a8a84', bl: 11, bt: 5, cr: '#1f55b0', lg: '#8a7f74', tn: 96, tl: '#3a8a5a', r: 11 }, pf: { hd: '#8a6a4a', br: '#3a7a5a', nk: '#3a7a5a', be: '#e8dfcf', bk: '#8a7458', wg: '#7a6650', cr: '#7a5a3c', tl: '#6a563f', tn: 26 }, k: ['b', '#e3c998', '#8a6a48', '#c9a878']
  },
  {
    id: 'smyrna', nl: 'Smyrna-ijsvogel', sci: 'Halcyon smyrnensis', r: 'in', w: ['in'], cm: 28, b: 'dolk',
    h: ['stad', 'akker', 'water', 'rivier'], c: ['blauw', 'bruin', 'wit'], g: ['uitkijk'],
    m: 'Kastanjebruin met een spierwitte bef, een helderblauwe rug en een grote rode snavel.',
    f: 'Gelijk.', j: 'Doffer dan de ouders.', kt: '',
    s: 'Harde roep, vaak \'s ochtends vanaf een dak of een draad.',
    ft: [
      'Een ijsvogel die geen water nodig heeft. Hij eet ook hagedissen, muizen en zelfs kleine vogels.',
      'Graaft een nesttunnel van een halve meter in een aarden wal. Er is er zelfs een in een hooiberg gevonden.',
      'In de negentiende eeuw werd op hem gejaagd. Zijn veren gingen op hoeden.'
    ],
    v: 'malachiet', vt: 'Smyrna-ijsvogel: groot, met een bruine kop en een witte bef. Malachietijsvogel: heel klein, met een blauwgroene kuif.',
    p: { t: 'king', hd: '#7a3a20', br: '#fbfaf6', be: '#7f3e22', bk: '#2a94c8', wg: '#2486ba', bi: '#c8321f', bl: 28, bt: 8, lg: '#c8321f', tn: 20, tl: '#2a94c8' }, k: ['n', '#d8a08a', '#b87f6a', '#5a4a44']
  },
  {
    id: 'saruskraan', nl: 'Saruskraanvogel', sci: 'Antigone antigone', r: 'in', w: ['in'], cm: 150, b: 'dolk',
    h: ['moeras', 'akker', 'water'], c: ['grijs', 'rood'], g: ['loopt', 'prikt', 'groep'],
    m: 'Grijs en heel hoog op roze poten, met een kale rode kop en een rode bovenhals.',
    f: 'Gelijk, meestal wat kleiner.', j: 'De kop is bruingrijs met veren, en de snavel is geel bij de basis.', kt: '',
    s: 'Luid getrompetter, vaak als duet van man en vrouw.',
    ft: [
      'De hoogste vliegende vogel ter wereld. Sommige mannetjes worden 1 meter 80.',
      'Zijn luchtpijp ligt opgerold in zijn borst. Daardoor klinkt hij als een trompet.',
      'In India staat hij voor trouw in het huwelijk. Een paar blijft jarenlang samen.'
    ],
    v: 'kraanvogel', vt: 'Saruskraanvogel: rode kop én rode bovenhals. Kraanvogel: zwarte hals met een witte streep, en maar een klein beetje rood.',
    p: { t: 'heron', n: 52, nw: 9, hd: '#c23a2a', br: '#aeb4ba', nk: '#c23a2a', be: '#b8bdc2', bk: '#a4abb2', wg: '#9aa1a8', pr: '#2a2a2c', bi: '#8a9080', bl: 24, bt: 5, lg: '#d88a8a', l: 52, tn: 18, tl: '#a4abb2' }, pj: { hd: '#a08a74', nk: '#b8a894', bi: '#d8b45a' }, k: ['l', '#c9a070', '#a07848', '#c9a88a']
  },
  {
    id: 'argala', nl: 'Indische maraboe', sci: 'Leptoptilos dubius', r: 'in', w: ['in'], cm: 136, b: 'dolk',
    h: ['stad', 'moeras', 'water'], c: ['grijs', 'wit', 'oranje'], g: ['loopt', 'zweeft'],
    m: 'Een enorme ooievaar met een kale kop, een dikke wigsnavel en een zak onder aan de hals.',
    f: 'Gelijk.', j: 'Doffer dan de ouders.', kt: 'Kan na een maand op het nest staan en lopen.',
    s: 'Klappert met zijn snavel. Op het nest loeit en gromt hij zacht.',
    ft: [
      'In Assam heet hij hargila. Dat betekent bottenslikker.',
      'De zak onder zijn hals zit vol lucht, niet vol eten.',
      'Loopt zo stijf als een militair. De Engelsen noemen hem adjutant.'
    ],
    v: 'ooievaar', vt: 'Indische maraboe: grijs, met een kale kop en een zak aan de hals. Ooievaar: wit met zwart, met een slanke rode snavel.',
    p: { t: 'heron', n: 30, nw: 12, hd: '#d98a5a', br: '#efede6', nk: '#e0945a', be: '#f2f0ea', bk: '#4a525a', wg: '#3f474f', wbs: '#a8aeb2', bi: '#c9b89a', bl: 42, bt: 13, kg: '#fbfaf5', lg: '#8a8a86', l: 50, r: 12, tl: '#3f474f' }, k: ['l', '#f3f1ea', '#dcd8cd', '#8a857a']
  },
  {
    id: 'kopersmid', nl: 'Kopersmid', sci: 'Psilopogon haemacephalus', r: 'in', w: ['in'], cm: 16, b: 'kort',
    h: ['stad', 'bos'], c: ['groen', 'rood', 'geel'], g: ['uitkijk', 'zingt'],
    m: 'Groen en gedrongen, met een rood voorhoofd, gele wangen en een gele keel. De buik is gestreept.',
    f: 'Gelijk.', j: '', kt: '',
    s: 'Eindeloos "toek, toek, toek", als een hamer op koper. Zo\'n 110 tot 120 keer per minuut.',
    ft: [
      'Kan ruim tweehonderd keer achter elkaar roepen. In de winter zwijgt hij.',
      'Zijn snavel blijft dicht als hij roept. De huid van zijn keel bolt op bij elke tik.',
      'Eet per dag anderhalf tot drie keer zijn eigen gewicht aan bessen.'
    ],
    v: 'smyrna', vt: 'Kopersmid: klein en groen, met een kort snaveltje. Smyrna-ijsvogel: groot, bruin en blauw, met een lange rode snavel.',
    p: { t: 'song', hd: '#e8c83a', br: '#e2c24a', be: '#d8dcb0', bk: '#5a8a3a', wg: '#4f7d34', cr: '#c8281f', bi: '#2a2826', bl: 9, bt: 8, tn: 14, st: 1, lg: '#c8504a', r: 15, tl: '#4f7d34' }, k: ['b', '#d8a08a', '#b87f6a', '#5a5048']
  },
  // ---------- Zuid-Afrika, hoofdstuk 1 ----------
  {
    id: 'secretarisvogel', nl: 'Secretarisvogel', sci: 'Sagittarius serpentarius', r: 'za', w: ['za'], cm: 130, b: 'haak',
    h: ['droog', 'weide'], c: ['grijs', 'zwart', 'oranje'], g: ['loopt', 'zweeft'],
    m: 'Een roofvogel op kraanvogelpoten. Grijs met een zwarte broek, een oranjerood gezicht en lange kuifveren.',
    f: 'Bijna gelijk, met kortere staartveren.', j: 'Bruiner, met een geel gezicht en een kortere staart.', kt: 'Eerst grijswit dons, na twee weken donkerder grijs.',
    s: '',
    ft: [
      'Stampt zijn prooi dood. Een mannetje trapte met vijf keer zijn eigen gewicht.',
      'Zijn trap duurt maar 10 tot 15 milliseconden.',
      'Is de hoogste van alle roofvogels: ongeveer 1 meter 30.'
    ],
    v: 'stanleykraan', vt: 'Secretarisvogel: oranjerood gezicht, haaksnavel en een zwarte broek. Stanleys kraanvogel: blauwgrijs met een ronde, lichte kop.',
    p: { t: 'heron', n: 18, nw: 12, hd: '#b4bac0', br: '#c4c9cd', be: '#d4d7d9', bk: '#a4abb2', wg: '#9aa1a8', pr: '#1f1f22', un: '#1f1f22', ms: '#e0682f', bi: '#8a9096', bl: 11, bt: 9, hk: 1, cr: '#1f1f22', lg: '#d8a89a', l: 56, r: 13, tn: 46, tl: '#a4abb2' }, pj: { ms: '#e8c04a', bk: '#a8a094', tn: 30 }, k: ['l', '#f1efe9', '#dcd8d0', '#e0c04a']
  },
  {
    id: 'struisvogel', nl: 'Struisvogel', sci: 'Struthio camelus', r: 'za', w: ['za'], cm: 240, b: 'stevig',
    h: ['droog', 'weide'], c: ['zwart', 'wit', 'bruin'], g: ['rent', 'loopt', 'groep'],
    m: 'De grootste vogel op aarde. Zwart met witte vleugelpluimen, een kale hals en blote, sterke poten.',
    f: 'Grijsbruin en wit, en iets kleiner.', j: 'Lijkt op het vrouwtje.', kt: 'Geelbruin met donkerbruine vlekken.',
    s: 'Het mannetje blaast zijn hals op en geeft een diepe, dreunende roep.',
    ft: [
      'Rent meer dan 70 km per uur. In één pas komt hij 3 tot 5 meter ver.',
      'Steekt zijn kop niet in het zand. Hij legt zijn hals plat op de grond en lijkt dan een hoop aarde.',
      'Overdag broedt het bruine vrouwtje, \'s nachts het zwarte mannetje. Zo vallen ze het minst op.'
    ],
    v: 'hoornraaf', vt: 'Struisvogel: twee meter hoog, met een lange kale hals. Zuidelijke hoornraaf: zwart met een rood gezicht en een grote snavel.',
    p: { t: 'heron', n: 60, nw: 10, rx: 44, ry: 30, a: 6, hd: '#c9a894', br: '#1f1d1c', nk: '#c9a894', be: '#1f1d1c', bk: '#1c1a1a', wg: '#232120', pr: '#fbfaf5', bi: '#c98a74', bl: 12, bt: 6, lg: '#c9a08a', l: 62, tn: 16, tl: '#f3efe6', r: 11 }, pf: { br: '#8a7a68', nk: '#b8a090', be: '#8f8070', bk: '#7a6b5a', wg: '#857462', pr: '#cfc6b6', tl: '#c9bfae' }, k: ['l', '#d9b98a', '#6a4a30', '#a88a74']
  },
  {
    id: 'vorkstaartscharrelaar', nl: 'Vorkstaartscharrelaar', sci: 'Coracias caudatus', r: 'za', w: ['za'], cm: 37, b: 'stevig',
    h: ['droog'], c: ['paars', 'blauw', 'groen'], g: ['uitkijk'],
    m: 'Paarse keel en borst, een lichtblauwe buik, felblauwe vleugels en twee lange, dunne staartpunten.',
    f: 'Gelijk.', j: 'Roodbruine borst en nog geen staartpunten.', kt: '',
    s: 'Rauw "rak rak rak" in de vlucht.',
    ft: [
      'Bij gevaar of in de balts duikt hij omlaag en rolt dan snel van links naar rechts.',
      'Zoekt brandend gras op. Alles wat voor het vuur vlucht, is makkelijk te pakken.',
      'Gebruikt soms een grote grazer als uitkijkpost.'
    ],
    v: 'scharrelaar', vt: 'Vorkstaartscharrelaar: paarse keel en borst, met twee staartpunten. Scharrelaar: de kop en borst zijn helemaal lichtblauw.',
    p: { t: 'roll', hd: '#7f9a6a', br: '#a878b8', nk: '#a878b8', be: '#6fc4d8', bk: '#a0713f', wg: '#2f7fd0', pr: '#1f3f8a', bi: '#2a2a2c', bl: 15, bt: 6, tn: 46, lg: '#a89a5a', tl: '#3a9ac8' }, pj: { br: '#b8805a', nk: '#b8805a', tn: 28 }, k: ['b', '#d8a08a', '#b87f6a', '#8a7a68']
  },
  {
    id: 'bateleur', nl: 'Bateleur', sci: 'Terathopius ecaudatus', r: 'za', w: ['za'], cm: 63, b: 'haak',
    h: ['droog', 'bos'], c: ['zwart', 'rood', 'bruin'], g: ['zweeft'],
    m: 'Zwart met een kastanjebruine rug, een knalrood gezicht en rode poten. De staart is bijna weg.',
    f: 'Heeft een lichtgrijze baan in de vleugel, bij het mannetje is die zwart.', j: 'Helemaal bruin, met een langere staart en een blauwgroen gezicht.', kt: '',
    s: 'Meestal stil. Soms een harde, schorre "sjaaa-auw".',
    ft: [
      'Wiebelt in de lucht van links naar rechts. Zijn Franse naam betekent zoiets als koorddanser.',
      'Pas na een jaar of acht heeft hij zijn volwassen kleed.',
      'Zweeft met 50 tot 60 km per uur en slaat bijna niet met zijn vleugels.'
    ],
    v: 'zeearend', vt: 'Bateleur: zwarte kop met een rood gezicht en bijna geen staart. Afrikaanse zeearend: helemaal witte kop en borst.',
    p: { t: 'rap', hd: '#1c1a1b', br: '#1c1a1b', be: '#1f1d1d', bk: '#8a4422', wg: '#6a6e74', pr: '#1c1a1b', bi: '#2a2826', b0: '#d9301f', ms: '#d9301f', lg: '#d9301f', bl: 12, bt: 9, tn: 6, r: 17, ry: 26, tl: '#8a4422' }, pj: { hd: '#8a6a4c', br: '#6a4e38', be: '#6f5239', bk: '#5a4230', wg: '#543c2b', b0: '#7fb0a8', ms: '#7fb0a8', lg: '#d8d8d0', tn: 20, tl: '#5a4230' }, k: ['b', '#f1ece0', '#7a5c44', '#c9c4b8']
  },
  {
    id: 'geelsnaveltok', nl: 'Zuidelijke geelsnaveltok', sci: 'Tockus leucomelas', r: 'za', w: ['za'], cm: 54, b: 'krom',
    h: ['droog', 'bos'], c: ['zwart', 'wit', 'geel'], g: ['grondzoeker', 'uitkijk'],
    m: 'Zwart-wit gevlekt met een lange, kromme gele snavel en roze huid om het oog.',
    f: 'Kleiner, met een kortere snavel.', j: '', kt: 'Kaal en roze.',
    s: '',
    ft: [
      'Het vrouwtje metselt zich in om te broeden. Het mannetje geeft eten door een spleet.',
      'In het nest verliest zij al haar vlieg- en staartveren tegelijk. Daar groeien ze ook weer aan.',
      'Gebruikt zijn snavel als een pincet en gooit het hapje dan achter in zijn keel.'
    ],
    v: 'neushoornvogel', vt: 'Zuidelijke geelsnaveltok: gevlekte vleugels en een simpele gele snavel. Dubbelhoornige neushoornvogel: reusachtig, met een helm.',
    p: { t: 'roll', hd: '#cfccc6', br: '#e9e6df', be: '#fbfaf5', bk: '#2a2725', wg: '#2f2b29', wb: '#f3efe6', bi: '#efb92c', bl: 27, bt: 8, sp: 1, lg: '#4a4744', tn: 44, tl: '#2a2725', ms: '#e09a8a' }, k: ['b', '#e8a59a', '#d08a80', '#d8b45a']
  },
  // ---------- Zuid-Afrika, hoofdstuk 2 ----------
  {
    id: 'hoornraaf', nl: 'Zuidelijke hoornraaf', sci: 'Bucorvus leadbeateri', r: 'za', w: ['za'], cm: 102, b: 'krom',
    h: ['droog', 'weide'], c: ['zwart', 'rood'], g: ['loopt', 'grondzoeker', 'groep'],
    m: 'Groot en zwart, met een kaal rood gezicht en een rode keel. In de vlucht zie je witte vleugelpunten.',
    f: 'Kleiner, met paarsblauw op de keel.', j: 'De huid is nog dof en geelgrijs in plaats van rood.', kt: '',
    s: 'Diep, dreunend koor van de hele groep, tot 3 km ver te horen.',
    ft: [
      'Een paar kan niet alleen een jong grootbrengen. Er helpen altijd minstens twee anderen mee.',
      'Heeft lange wimpers. Die houden waarschijnlijk het stof uit zijn ogen.',
      'Kan 50 tot 60 jaar oud worden. Meestal krijgt hij maar eens in de drie jaar een jong.'
    ],
    v: 'struisvogel', vt: 'Zuidelijke hoornraaf: rood gezicht en een grote zwarte snavel. Struisvogel: veel hoger, met een lange hals en een kleine kop.',
    p: { t: 'plov', rx: 44, ry: 26, a: 16, n: 12, nw: 20, l: 28, hd: '#1c1a1a', br: '#c8281f', nk: '#1c1a1a', be: '#1f1d1c', bk: '#1c1a1a', wg: '#191717', ms: '#d02a20', bi: '#1f1d1c', bl: 32, bt: 11, lg: '#1f1d1c', tn: 34, tl: '#191717', r: 14 }, pj: { ms: '#a89a7a', br: '#8f8670' }, k: ['b', '#c98a7a', '#a86f62', '#4a4040']
  },
  {
    id: 'stanleykraan', nl: 'Stanleys kraanvogel', sci: 'Grus paradisea', r: 'za', w: ['za'], cm: 110, b: 'stevig',
    h: ['weide', 'akker'], c: ['blauw', 'grijs'], g: ['loopt', 'groep'],
    m: 'Zacht blauwgrijs met een lichte, bolle kop. Lange donkere vleugelveren hangen tot op de grond.',
    f: 'Gelijk.', j: 'Iets lichter, zonder de lange pluimen.', kt: 'Kan na twee dagen lopen en al snel zwemmen.',
    s: 'Rauwe, lage kreten.',
    ft: [
      'Is de nationale vogel van Zuid-Afrika.',
      'Danst voor de liefde: hij rent rondjes, springt en gooit van alles in de lucht.',
      'Bij zijn nest valt hij alles aan. Zelfs koeien, antilopen en mensen.'
    ],
    v: 'secretarisvogel', vt: 'Stanleys kraanvogel: een ronde lichte kop en een kleine snavel. Secretarisvogel: oranje gezicht, losse kuifveren en een zwarte broek.',
    p: { t: 'heron', n: 36, nw: 9, hd: '#dfe4e8', br: '#9fb0c0', nk: '#8fa2b4', be: '#a4b4c2', bk: '#94a6b8', wg: '#8a9cb0', pr: '#3a4450', bi: '#c9a08a', bl: 13, bt: 5, lg: '#2f2f32', l: 48, r: 13, tn: 30, tl: '#4a5664' }, k: ['l', '#c9c4b4', '#a8a290', '#8a8a86']
  },
  {
    id: 'zwartvoetpinguin', nl: 'Zwartvoetpinguïn', sci: 'Spheniscus demersus', r: 'za', w: ['za'], cm: 65, b: 'stevig',
    h: ['kust', 'water'], c: ['zwart', 'wit', 'roze'], g: ['zwemt', 'duikt', 'loopt', 'groep'],
    m: 'Zwarte rug, witte buik met een zwarte band en stippen, en een roze vlek boven het oog.',
    f: 'Gelijk, met een iets kleinere snavel.', j: 'Grijsblauw tot bruin van boven, zonder band en stippen.', kt: 'Gaat na een maand naar een crèche met andere kuikens.',
    s: 'Balkt als een ezel.',
    ft: [
      'Zijn stippen zijn bij elke pinguïn anders, net als onze vingerafdrukken.',
      'Het roze boven zijn oog koelt hem. Hoe warmer het is, hoe rozer het wordt.',
      'In de rui kan hij drie weken niet zwemmen en dus niet eten. Hij verliest dan de helft van zijn gewicht.'
    ],
    v: 'scholekster', vt: 'Zwartvoetpinguïn: staat rechtop, met een zwarte snavel en vinnen. Scholekster: een lange oranje snavel en rode poten.',
    p: { t: 'duck', hd: '#1f1f24', br: '#fbfaf5', be: '#fbfaf5', bk: '#24242a', wg: '#1f1f24', nb: '#1f1f24', bi: '#2a2a2e', b0: '#8a8a8e', ms: '#e8a5a5', bl: 14, bt: 7, tl: '#1f1f24' }, pj: { hd: '#7a8088', bk: '#7a8088', wg: '#70767e', nb: null, ms: '#d8b0a8' }, k: ['b', '#7a6a5c', '#5a4c40', '#2a2a2c']
  },
  {
    id: 'suikervogel', nl: 'Kaapse suikervogel', sci: 'Promerops cafer', r: 'za', w: ['za'], cm: 39, b: 'krom',
    h: ['heide', 'berg', 'stad'], c: ['bruin', 'wit', 'geel'], g: ['uitkijk', 'zingt'],
    m: 'Grijsbruin met een lange, kromme snavel, een gele vlek onder de staart en een staart die eindeloos lijkt.',
    f: 'Kleiner, met een kortere staart en snavel en een blekere borst.', j: '', kt: '',
    s: '',
    ft: [
      'Zijn vleugels maken een geluid: "frrt-frrt". Daarmee lokt hij een vrouwtje.',
      'Leeft van nectar uit protea\'s. Zijn lange tong heeft een kwastje aan de punt.',
      'Heeft scherpe klauwen. Zo blijft hij zitten op een protea in de harde wind.'
    ],
    v: 'malachiethoningzuiger', vt: 'Kaapse suikervogel: bruin met een geel vlekje onder de staart. Emeraldhoningzuiger: het mannetje is glanzend groen.',
    p: { t: 'song', hd: '#7a6450', br: '#a8744a', be: '#e8dfd0', bk: '#7f6a56', wg: '#6d5a48', un: '#efc52e', bi: '#2a2624', bl: 20, bt: 3.4, st: 1, lg: '#2a2624', tn: 84, tl: '#7a6654' }, pf: { tn: 40, bl: 16, br: '#c0a07c' }, k: ['b', '#c9b49a', '#8a7660', '#4a4038']
  },
  {
    id: 'malachiethoningzuiger', nl: 'Emeraldhoningzuiger', sci: 'Nectarinia famosa', r: 'za', w: ['za'], cm: 25, b: 'krom',
    h: ['heide', 'berg', 'stad'], c: ['groen', 'bruin', 'geel'], g: ['bidt', 'uitkijk', 'groep'],
    m: 'Helemaal metaalgroen, met een dunne kromme snavel en twee lange staartveren.',
    f: 'Bruin van boven en dofgeel van onderen, met een korte staart.', j: 'Lijkt op het vrouwtje.', kt: '',
    s: 'Hard, scherp "tsiep".',
    ft: [
      'Laat zelfs slapend zijn gele borstveertjes zien. Misschien lijken dat ogen en schrikt een jager ervan.',
      'Buiten de broedtijd wordt het mannetje grotendeels bruin. De lange staart houdt hij.',
      'Kan stilhangen als een kolibrie, maar gaat meestal liever zitten om te drinken.'
    ],
    v: 'suikervogel', vt: 'Emeraldhoningzuiger: het mannetje is metaalgroen. Kaapse suikervogel: bruin, met een nog veel langere staart.',
    p: { t: 'song', hd: '#17a06a', br: '#17a56c', be: '#149a64', bk: '#1a9a6a', wg: '#1f3a34', bi: '#1f1f22', bl: 19, bt: 2.8, lg: '#1f1f22', tn: 62, tl: '#1a7a58' }, pf: { hd: '#7f7560', br: '#c4b46a', be: '#d2c27a', bk: '#7a705c', wg: '#6a604e', tn: 22, tl: '#5a5244' }, k: ['b', '#c9a48c', '#a07c66', '#3a332c']
  }
];
const kort = `amoervalk;Rode poten en rode dijen|~Wit onder de vleugel|~Jaagt in grote groepen;a-moer-rood-poot-valk
neushoornvogel;Gele helm op de snavel|~Zwart met witte vleugelstreep|~Vliegt met veel lawaai;dub-bel-hoor-ni-ge -neus-hoorn-vo-gel
vlaggendrongo;Twee vlaggetjes aan dunne draden|~Gekrulde kuif|~Helemaal glanzend zwart;vlag-gen-dron-go
paradijsmonarch;Twee staartlinten langer dan zijn lijf|~Zwarte kop met een kuif|~Vangt insecten in de vlucht;in-di-a-se -pa-ra-dijs-mo-narch
glansfazant;Glanst in alle kleuren|~Korte, roodbruine staart|~Koperen nek;hi-ma-la-ya-glans-fa-zant
pauw;Sleep vol ogen|~Felblauwe hals|~Waaiertje op de kop;blau-we -pauw
smyrna;Spierwitte bef|~Kastanjebruine kop|~Grote rode snavel;smyr-na-ijs-vo-gel
saruskraan;Kale rode kop en bovenhals|~Bijna zo groot als een mens|~Roze poten;sa-rus-kraan-vo-gel
argala;Zak onder aan de hals|~Dikke snavel als een wig|~Loopt stijf als een soldaat;in-di-sche -ma-ra-boe
kopersmid;Roept als een hamer op koper|~Rood voorhoofd|~Groen met gele wangen;ko-per-smid
secretarisvogel;Lange zwarte kuifveren|~Oranjerood gezicht|~Jaagt te voet;se-cre-ta-ris-vo-gel
struisvogel;Twee tenen aan elke poot|~Lange kale hals|~Kan niet vliegen, wel hard rennen;struis-vo-gel
vorkstaartscharrelaar;Paarse borst|~Twee lange staartpunten|~Felblauwe vleugels;vork-staart-schar-re-laar
bateleur;Bijna geen staart|~Knalrood gezicht|~Wiebelt in de lucht;ba-te-leur
geelsnaveltok;Lange, kromme gele snavel|~Gevlekte vleugels|~Roze huid om het oog;zui-de-lij-ke -geel-sna-vel-tok
hoornraaf;Rode keel zonder veren|~Grote zwarte snavel|~Witte vleugelpunten in de vlucht;zui-de-lij-ke -hoorn-raaf
stanleykraan;Lichte, bolle kop|~Pluimen tot op de grond|~Zacht blauwgrijs;stan-leys -kraan-vo-gel
zwartvoetpinguin;Zwarte band om de borst|~Roze vlek boven het oog|~Balkt als een ezel;zwart-voet-pin-guïn
suikervogel;Gele vlek onder de staart|~Heel lange bruine staart|~Zit op protea's;kaap-se -sui-ker-vo-gel
malachiethoningzuiger;Metaalgroen|~Dunne, kromme snavel|~Twee verlengde staartveren;e-me-rald-ho-ning-zui-ger`;
const groep = { in1: 'Heuvels en bos', in2: 'Dorp, veld en water', za1: 'Savanne', za2: 'Grasland, kust en fynbos' };
const uitleg = {
  inu1: { n: 'Leven in de heuvels', t: 'Reizen, metselen, naapen en graven.', d: [
    ['amoervalk', 'm', 'Eten boven zee', 'Hij steekt de Arabische Zee over als ook de libellen trekken. Die pikt hij waarschijnlijk uit de lucht.', 'Wie eet onderweg waarschijnlijk libellen boven zee?', ['vlaggendrongo', 'paradijsmonarch', 'glansfazant'], 'De wind helpt de amoerroodpootvalk een handje: die waait in die tijd naar het westen.'],
    ['neushoornvogel', 'm', 'Ingemetseld', 'Het vrouwtje sluit de ingang van haar nestholte zelf af. Al die tijd is zij van het mannetje afhankelijk.', 'Wie metselt zich in een holle boom in?', ['paradijsmonarch', 'glansfazant', 'vlaggendrongo'], 'Komt zij naar buiten, dan metselen de jongen van de dubbelhoornige neushoornvogel de opening weer dicht.'],
    ['vlaggendrongo', 'm', 'Meester in nadoen', 'Hij doet de roep van andere vogels na. Zo krijgt hij misschien een groep bij elkaar, en leidt hij ze ook af.', 'Wie doet andere vogels perfect na?', ['glansfazant', 'neushoornvogel', 'amoervalk'], 'In zo\'n groep steelt de vlaggendrongo ook wel eens een hapje.'],
    ['glansfazant', 'm', 'Graven in de sneeuw', 'Hoog in de Himalaya ligt vaak sneeuw. Hij graaft erdoorheen naar wortels, knollen en insecten.', 'Wie graaft in de sneeuw naar zijn eten?', ['amoervalk', 'paradijsmonarch', 'vlaggendrongo'], 'De Himalayaglansfazant zoekt het in de winter wel iets lager op.']] },
  inu2: { n: 'Wonen tussen de mensen', t: 'Vier vogels van dorpen, akkers en steden.', d: [
    ['pauw', 'm', 'Pronken', 'Hij zet zijn sleep op als een waaier en laat hem trillen. De echte staart zit erachter en houdt alles omhoog.', 'Wiens sleep bestaat uit verlengde dekveren?', ['argala', 'saruskraan', 'smyrna'], 'Een vrouwtje lijkt vaak niet onder de indruk van de blauwe pauw. Ze eet gewoon door.'],
    ['argala', 'm', 'De opruimer', 'Hij eet vooral dode dieren en zoekt ook op vuilnisbelten. Door zijn kale kop blijven er geen veren vies.', 'Welke ooievaar leeft vooral van dode dieren?', ['saruskraan', 'pauw', 'smyrna'], 'In 2008 waren er nog maar zo\'n duizend Indische maraboes.'],
    ['kopersmid', 'm', 'Hameren met je mond dicht', 'Bij elke "toek" bolt de kale huid van zijn keel op. Zijn snavel gaat niet open, zijn kop knikt mee.', 'Wie roept met zijn snavel dicht?', ['smyrna', 'pauw', 'saruskraan'], 'Een kopersmid haalt bijna twee tikken per seconde.'],
    ['saruskraan', 'm', 'Een eiland als nest', 'In de regentijd bouwt een paar een groot eiland van riet en gras. Het nest kan twee meter breed zijn.', 'Wie bouwt een eigen eiland als nest?', ['argala', 'pauw', 'kopersmid'], 'Een paar saruskraanvogels gebruikt hetzelfde nest soms wel vijf jaar.']] },
  zau1: { n: 'Slimme savanne', t: 'Trappen, rennen, wiebelen en metselen.', d: [
    ['secretarisvogel', 'm', 'Jagen met je voeten', 'Hij loopt een groot deel van de dag door het gras en stampt op alles wat beweegt: insecten, muizen, hagedissen en slangen.', 'Wie stampt zijn prooi dood?', ['bateleur', 'geelsnaveltok', 'struisvogel'], 'De trap van de secretarisvogel is veel korter dan een knipoog.'],
    ['struisvogel', 'm', 'Twee tenen', 'De meeste vogels hebben vier tenen per poot, hij maar twee. Waarschijnlijk helpt dat bij het rennen.', 'Wie heeft maar twee tenen aan elke poot?', ['secretarisvogel', 'bateleur', 'vorkstaartscharrelaar'], 'De struisvogel is het snelste dier op twee poten.'],
    ['bateleur', 'm', 'Koorddanser', 'Zijn staart is heel kort. In de lucht helt hij steeds van de ene kant naar de andere, als iemand op een koord.', 'Welke roofvogel wiebelt als een koorddanser?', ['secretarisvogel', 'vorkstaartscharrelaar', 'geelsnaveltok'], 'Zo herken je de bateleur al van heel ver.'],
    ['geelsnaveltok', 'm', 'Een kamer met een spleet', 'Het vrouwtje zit wekenlang opgesloten in het nest. In die tijd wisselt ze al haar vlieg- en staartveren.', 'Wie verliest in het nest al haar vliegveren tegelijk?', ['vorkstaartscharrelaar', 'bateleur', 'struisvogel'], 'Voor nood heeft het nest van de zuidelijke geelsnaveltok vaak een vluchttunnel.']] },
  zau2: { n: 'Van kust tot kaap', t: 'Samenwerken, dansen, koelen en drinken.', d: [
    ['hoornraaf', 'm', 'Eerst leren, dan pas zelf', 'Jonge vogels helpen jarenlang bij het nest van anderen. Zonder die ervaring lukt het later niet.', 'Wie moet eerst jaren meehelpen bij een nest?', ['stanleykraan', 'suikervogel', 'zwartvoetpinguin'], 'Een groep zuidelijke hoornraven bestaat uit vijf tot tien vogels.'],
    ['stanleykraan', 'm', 'De dans', 'Man en vrouw rennen samen rondjes. Dan gooit hij iets in de lucht en springt. Zo kiezen ze elkaar.', 'Wie gooit dingen in de lucht tijdens zijn dans?', ['hoornraaf', 'zwartvoetpinguin', 'suikervogel'], 'Bij de Xhosa kregen dappere mannen veren van Stanleys kraanvogel.'],
    ['zwartvoetpinguin', 'm', 'Zelf een airco', 'Boven zijn oog zit een kale roze plek. Wordt hij warm, dan stroomt daar meer bloed heen en koelt hij af.', 'Wie wordt rozer als hij het warm heeft?', ['stanleykraan', 'hoornraaf', 'malachiethoningzuiger'], 'De zwartvoetpinguïn is de enige pinguïn die in Afrika broedt.'],
    ['malachiethoningzuiger', 'm', 'Bloem en snavel', 'Hij drinkt uit lange, smalle bloemen en neemt stuifmeel mee. Zo helpen de bloem en de vogel elkaar.', 'Wie drinkt nectar uit lange, smalle bloemen?', ['zwartvoetpinguin', 'hoornraaf', 'stanleykraan'], 'Buiten de broedtijd vormt de emeraldhoningzuiger groepen van soms meer dan duizend vogels.']] }
};
// spanwijdte in cm en gewicht, alleen als de bron ze noemt
const maat = {
  'amoervalk': ['63-71', ''], 'neushoornvogel': ['152', '2-4 kg'], 'pauw': ['', '4-5 kg'], 'saruskraan': ['220-250', '5-12 kg'], 'argala': ['250', ''], 'kopersmid': ['', '30-53 g'],
  'zwartvoetpinguin': ['', '2,2-3,5 kg'], 'secretarisvogel': ['190-210', '3,7-4,3 kg'], 'struisvogel': ['200', '90-130 kg'], 'vorkstaartscharrelaar': ['50-58', '104 g'], 'stanleykraan': ['180-200', '3,6-6,2 kg'],
  'hoornraaf': ['120-180', '2,2-6,2 kg'], 'bateleur': ['168-190', '1,8-3 kg'], 'geelsnaveltok': ['', '132-242 g']
};
const foto = {
  'amoervalk': { m: 16, v: 13 }, 'neushoornvogel': { m: 24 }, 'pauw': { m: 121, v: 157, j: 183 }, 'smyrna': { m: 71 }, 'saruskraan': { m: 15 },
  'glansfazant': { m: 13, v: 31 }, 'vlaggendrongo': { m: 6 }, 'paradijsmonarch': { m: 80, v: 108 }, 'argala': { m: 5 }, 'kopersmid': { m: 4 },
  'zwartvoetpinguin': { m: 6, j: 70 }, 'secretarisvogel': { m: 107 }, 'struisvogel': { m: 15, v: 139 }, 'vorkstaartscharrelaar': { m: 43 }, 'stanleykraan': { m: 53, j: 83 },
  'hoornraaf': { m: 2, j: 76 }, 'suikervogel': { m: 67 }, 'malachiethoningzuiger': { m: 45, v: 96 }, 'bateleur': { m: 28, v: 24, j: 66 }, 'geelsnaveltok': { m: 13 }
};
// nummer, beginseconde en de laagste toon die overblijft
const geluid = {
  'neushoornvogel': [3, 3, 250], 'pauw': [3, 0, 400], 'smyrna': [0, 15.5, 900], 'kopersmid': [14, 2, 450], 'vlaggendrongo': [17, 0, 800],
  'paradijsmonarch': [2, 0, 1200], 'zwartvoetpinguin': [0, 6.5, 250], 'stanleykraan': [0, 0, 400], 'malachiethoningzuiger': [1, 0.5, 2200]
};
const ook = {
  hop: ['in', 'za'], ooievaar: ['in', 'za'], steltkluut: ['in', 'za'], visarend: ['in', 'za'], bonteijs: ['in', 'za'], kemphaan: ['in', 'za'], flamingo: ['in', 'za'], bijeneter: ['in', 'za'],
  wintertaling: ['in'], slobeend: ['in'], lepelaar: ['in'], valegier: ['in'],
  hamerkop: ['za'], malachiet: ['za'], goliath: ['za'], zeearend: ['za'], nimmerzat: ['za'], jacana: ['za'], slangenhals: ['za'], zwartereiger: ['za']
};
const krap = ['malachiethoningzuiger-45', 'pauw-157', 'zwartvoetpinguin-70'];
const hand = {};
module.exports = { route: 'amoervalk', vogels: V, kort, groep, uitleg, maat, foto, geluid, ook, hand, krap };
