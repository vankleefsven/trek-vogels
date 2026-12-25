// Route van de rosse grutto: tien vogels in Alaska, tien in Nieuw-Zeeland.
// Elk feit komt uit de Engelse of Nederlandse Wikipedia. Tegenstrijdige gegevens en feiten zonder bron staan er niet in.
const V = [
  // ---------- Alaska, hoofdstuk 1 ----------
  {
    id: 'zeearend-am', nl: 'Amerikaanse zeearend', sci: 'Haliaeetus leucocephalus', r: 'ak', w: ['ak'], cm: 86, b: 'haak',
    h: ['kust', 'water', 'rivier'], c: ['bruin', 'wit', 'geel'], g: ['zweeft', 'uitkijk'],
    m: 'Donkerbruin met een witte kop en een witte staart. Snavel en poten zijn heldergeel.',
    f: 'Gelijk, maar zo\'n 25% groter.', j: 'Donkerbruin met rommelige witte strepen. Pas na een jaar of vijf is de kop wit.', kt: '',
    s: 'Zwakke, snelle fluittoontjes, "kliek-kik-ik-ik".',
    ft: [
      'Bouwt de grootste boomnesten van alle dieren. Soms breken de takken onder het gewicht.',
      'In het Engels heet hij bald eagle. Bald betekende vroeger geen kaal, maar witkoppig.',
      'Is een vis te zwaar om op te tillen, dan kan hij het water in worden getrokken. Hij kan gelukkig zwemmen.'
    ],
    v: 'zeearend', vt: 'Amerikaanse zeearend: alleen kop en staart zijn wit. Afrikaanse zeearend: ook de borst is wit.',
    p: { t: 'rap', hd: '#f7f3ea', br: '#4a372a', be: '#4a372a', bk: '#3f2f24', wg: '#38291f', pr: '#241a14', bi: '#efb62f', lg: '#efb62f', tl: '#f7f3ea', bl: 17, bt: 10 },
    pj: { hd: '#4a3a2e', st: 1, sp: '#b8a68e', bi: '#4a4238', tl: '#6a5442' }, k: ['b', '#b5aa9c', '#94887a', '#3a3430']
  },
  {
    id: 'kuifpapegaaiduiker', nl: 'Kuifpapegaaiduiker', sci: 'Fratercula cirrhata', r: 'ak', w: ['ak'], cm: 35, b: 'kegel',
    h: ['kust', 'berg'], c: ['zwart', 'wit', 'oranje', 'geel'], g: ['zwemt', 'duikt', 'groep'],
    m: 'Zwart met een wit gezicht, een dikke oranjerode snavel en gele pluimen achter het oog.',
    f: 'Gelijk, vaak iets kleiner.', j: 'Grijsbruine borst en een kleine geelbruine snavel, zonder pluimen.', kt: 'Groeit op in een zelfgegraven hol. Na 40 tot 55 dagen vertrekt hij.',
    s: '',
    ft: [
      'De gele pluimen zijn er alleen in de broedtijd. Daarna vallen ze uit en wordt de snavel doffer.',
      'Een jonge vogel kan drie jaar lang op zee blijven voordat hij weer aan land komt.',
      'Draagt een heleboel visjes tegelijk in zijn snavel naar zijn enige jong.'
    ],
    v: 'ijsduiker', vt: 'Kuifpapegaaiduiker: wit gezicht en een dikke oranje snavel. IJsduiker: zwarte kop en een spitse zwarte snavel.',
    p: { t: 'duck', hd: '#f7f3ea', br: '#232326', be: '#2a2a2d', bk: '#1f1f22', wg: '#1a1a1d', bi: '#e2622a', bl: 20, bt: 16, kf: '#efd27a' }, k: ['n', '#3a3836', '#2a2826', '#4a4644']
  },
  {
    id: 'harlekijneend', nl: 'Harlekijneend', sci: 'Histrionicus histrionicus', r: 'ak', w: ['ak'], cm: 42, b: 'eend',
    h: ['kust', 'rivier'], c: ['blauw', 'wit', 'oranje'], g: ['zwemt', 'duikt'],
    m: 'Blauwgrijs met roestbruine flanken en witte strepen en vlekken, alsof hij geschminkt is.',
    f: 'Grijsbruin met drie witte vlekken op de kop.', j: 'Lijkt op het vrouwtje, maar is doffer en bruiner.', kt: '',
    s: 'Piept. Een van zijn Engelse bijnamen is dan ook squeaker.',
    ft: [
      'Genoemd naar de bont geklede grappenmaker uit het Italiaanse theater.',
      'Zijn dichte veren houden veel lucht vast. Na een duik schiet hij omhoog als een kurk.',
      'Zoekt de woeste plekken op: snelstromende beken om te broeden, en de branding.'
    ],
    v: 'kuifpapegaaiduiker', vt: 'Harlekijneend: blauwgrijs met witte strepen en een kleine snavel. Kuifpapegaaiduiker: zwart met een dikke oranje snavel.',
    p: { t: 'duck', hd: '#3a4654', br: '#46566a', be: '#8a3f22', bk: '#38424e', wg: '#2f3844', bi: '#7f8a94', bl: 13, bt: 8 },
    pf: { hd: '#5a4a3e', br: '#6a584a', be: '#7a6858', bk: '#4e4036', wg: '#463a31', bi: '#5a5650' }, k: ['n', '#c9b89c', '#5b4a3a', '#5a5650']
  },
  {
    id: 'ijsduiker', nl: 'IJsduiker', sci: 'Gavia immer', r: 'ak', w: ['ak'], cm: 75, b: 'dolk',
    h: ['water', 'kust'], c: ['zwart', 'wit'], g: ['zwemt', 'duikt'],
    m: 'Zwarte kop, spitse zwarte snavel en een rug als een dambord. In de winter bruin met een lichte keel.',
    f: 'Gelijk, maar duidelijk lichter van gewicht.', j: 'Grijsbruin met een geschubde rug en een lichte keel.', kt: 'Zwemt binnen enkele uren en lift soms mee op de rug van een ouder.',
    s: 'Klagende, trillende roep die op lachen lijkt. Vooral \'s nachts.',
    ft: [
      'Heeft veel massieve botten. Dat maakt hem zwaar, en dat helpt bij het duiken.',
      'Moet over het water rennen om op te kunnen stijgen.',
      'Staat op de Canadese munt van één dollar. Die heet naar hem: de loonie.'
    ],
    v: 'kuifpapegaaiduiker', vt: 'IJsduiker: spitse zwarte snavel en een geblokte rug. Kuifpapegaaiduiker: wit gezicht en een dikke oranje snavel.',
    p: { t: 'duck', hd: '#1c1f22', br: '#f7f3ea', be: '#f7f3ea', bk: '#24282b', wg: '#1c1f22', bi: '#1c1c1e', bl: 24, bt: 7, st: 1, sp: '#f4f1e8' },
    pj: { hd: '#6f665c', bk: '#6f665c', wg: '#5f574e', bi: '#c4c0b6', sp: '#a89e90' }, k: ['n', '#4a4540', '#3a3632', '#3a3632']
  },
  {
    id: 'bandijsvogel', nl: 'Bandijsvogel', sci: 'Megaceryle alcyon', r: 'ak', w: ['ak'], cm: 31, b: 'dolk',
    h: ['rivier', 'water', 'kust'], c: ['blauw', 'wit', 'grijs'], g: ['uitkijk', 'duikt', 'bidt'],
    m: 'Blauwgrijs met een ruige kuif, een witte halsring en één blauwgrijze borstband.',
    f: 'Heeft een band extra: roestbruin over de buik en de flanken.', j: 'Beide geslachten hebben roestbruin op de buik. Bij jonge mannetjes is die band gevlekt.', kt: 'Groeit op in een tunnel van één tot bijna twee meter in een oever.',
    s: 'Een luide, droge ratel.',
    ft: [
      'Het vrouwtje is hier de kleurrijkste van de twee, met een extra roestbruine band.',
      'De nesttunnel loopt vaak schuin omhoog. Bij hoog water blijft er zo misschien een luchtbel over voor de jongen.',
      'In het grootste deel van zijn gebied is hij de enige ijsvogel.'
    ],
    v: 'bonteijs', vt: 'Bandijsvogel: blauwgrijze rug en een ruige kuif. Bonte ijsvogel: zwart-wit gevlekt.',
    p: { t: 'king', hd: '#5a7288', br: '#f7f3ea', be: '#f7f3ea', bk: '#5a7288', wg: '#4f667b', bi: '#24262a', lg: '#6a5a50', kf: '#4f667b' },
    pf: { be: '#c4764a' }, k: ['b', '#c9a48c', '#c9a48c', '#4a4038']
  },
  // ---------- Alaska, hoofdstuk 2 ----------
  {
    id: 'canadese-kraan', nl: 'Canadese kraanvogel', sci: 'Antigone canadensis', r: 'ak', w: ['ak'], cm: 94, b: 'dolk',
    h: ['moeras', 'akker', 'weide'], c: ['grijs', 'bruin'], g: ['loopt', 'groep', 'balts'],
    m: 'Grijs met een rood voorhoofd en witte wangen. In de broedtijd vaak okerbruin.',
    f: 'Gelijk, gemiddeld iets lichter van gewicht.', j: 'Roodbruin van boven, zonder rood voorhoofd.', kt: 'Bedekt met dons. Kan binnen een dag het nest uit.',
    s: 'Luid trompetteren met een rollende r. Van ver te horen.',
    ft: [
      'Een paar roept in duet: het vrouwtje twee keer voor elke roep van het mannetje.',
      'Tot 450.000 van deze vogels rusten elk jaar op trek bij de Platte River in Nebraska.',
      'Het oudste zekere fossiel van deze soort is 2,5 miljoen jaar oud.'
    ],
    v: 'kraanvogel', vt: 'Canadese kraanvogel: grijze hals en een rood voorhoofd. Kraanvogel: zwarte hals met een witte streep.',
    p: { t: 'heron', hd: '#a9adae', nk: '#a4a8aa', br: '#9da2a4', be: '#a8acad', bk: '#8f9496', wg: '#8a8880', pr: '#4a4c4e', bi: '#3a3c3e', lg: '#2f3133', bl: 18, bt: 6, n: 46, l: 46, kf: '#b5372a' },
    pj: { hd: '#a8704a', nk: '#a87a58', bk: '#94684a', wg: '#94684a' }, k: ['n', '#d9985a', '#b87440', '#8a6a50']
  },
  {
    id: 'sneeuwuil', nl: 'Sneeuwuil', sci: 'Bubo scandiacus', r: 'ak', w: ['ak'], cm: 62, b: 'haak',
    h: ['weide', 'heide', 'kust'], c: ['wit', 'bruin'], g: ['uitkijk'],
    m: 'Bijna helemaal wit met gele ogen. De oudste mannetjes zijn het witst.',
    f: 'Wit met veel donkerbruine vlekken en bandjes.', j: 'Lijkt op het vrouwtje, vaak nog iets donkerder.', kt: 'Eerst grijswit dons, al snel donker grijsbruin.',
    s: 'Een rauwe blaf, "kroeh kroeh kroeh".',
    ft: [
      'Zijn leven draait om lemmingen. Zijn die er weinig, dan slaat hij het broeden vaak over.',
      'Een van de best ingepakte dieren van de poolstreek. Zelfs zijn tenen zitten dik in de veren.',
      'Jaagt ook gewoon overdag, vooral in de zomer.'
    ],
    v: 'moerassneeuwhoen', vt: 'Sneeuwuil: plat gezicht met gele ogen. Moerassneeuwhoen in de winter: klein kopje en een zwarte staart.',
    p: { t: 'rap', hd: '#fbfaf5', br: '#fbfaf5', be: '#fbfaf5', bk: '#f1efe6', wg: '#ece9de', bi: '#2a2a2c', lg: '#f4f1e8', er: '#efc22f', bl: 6, bt: 7, r: 17, hy: -2, tn: 10 },
    pf: { st: 1, sp: '#5a4c40' }, pj: { st: 1, sp: '#4a3e34' }, k: ['b', '#a8a49a', '#8a857a', '#3a3632']
  },
  {
    id: 'moerassneeuwhoen', nl: 'Moerassneeuwhoen', sci: 'Lagopus lagopus', r: 'ak', w: ['ak'], cm: 40, b: 'kort',
    h: ['heide', 'moeras', 'bos'], c: ['bruin', 'wit', 'oranje', 'rood'], g: ['loopt', 'grondzoeker', 'groep', 'balts'],
    m: 'Zomer: roodbruine kop en hals, witte vleugels en rode wenkbrauwen. Winter: wit met een zwarte staart.',
    f: 'Zomer: bruiner, met veel kleinere rode wenkbrauwen. Winter: wit, net als het mannetje.', j: 'Lijkt op de ouders.', kt: 'Verlaat al snel het nest en eet eerst vooral insecten.',
    s: 'Ratelen en blaffen, vooral als het mannetje indruk wil maken.',
    ft: [
      'Verkleurt mee met het landschap: bruin in de zomer, sneeuwwit in de winter.',
      'Graaft tunnels in de sneeuw om te schuilen. Zijn poten zijn bevederd tegen de kou.',
      'De vader helpt mee met de jongen. Bij de meeste andere ruigpoothoenders doet alleen het vrouwtje dat.'
    ],
    v: 'sneeuwuil', vt: 'Moerassneeuwhoen: loopt als een kip over de grond. Sneeuwuil: zit rechtop op de uitkijk en heeft gele ogen.',
    p: { t: 'wad', hd: '#8a4326', br: '#8a4326', be: '#f7f3ea', bk: '#6a4630', wg: '#f7f3ea', bi: '#2a2422', lg: '#f4f1e8', l: 12, bl: 7, st: 1, sp: '#3a2a20' },
    pf: { hd: '#a88a5a', br: '#a88a5a', be: '#b89a6a', bk: '#7a6040' }, k: ['n', '#d9b87a', '#7a5a38', '#5a4a3a']
  },
  {
    id: 'stellers-gaai', nl: 'Stellers gaai', sci: 'Cyanocitta stelleri', r: 'ak', w: ['ak'], cm: 32, b: 'middel',
    h: ['bos', 'berg'], c: ['blauw', 'zwart'], g: ['uitkijk', 'grondzoeker', 'groep'],
    m: 'Zwartbruine kop met een hoge kuif. De rest is diepblauw.',
    f: 'Gelijk aan het mannetje.', j: '', kt: '',
    s: 'Hard en schor, in snelle series. Doet ook andere dieren na.',
    ft: [
      'Doet roofvogels na, zoals de roodstaartbuizerd. Andere vogels vluchten dan weg bij het voer.',
      'Georg Steller zag hem in 1741 als eerste Europeaan, tijdens de ontdekkingsreis van Bering.',
      'Verstopt eikels en dennenzaden in de grond of in bomen, voor later.'
    ],
    v: 'blauweekster', vt: 'Stellers gaai: zwarte kuif en een diepblauw lijf. Blauwe ekster: zwarte kap zonder kuif en een lichte onderkant.',
    p: { t: 'song', hd: '#26242a', br: '#2f4a7a', be: '#33568a', bk: '#2a3450', wg: '#28508f', pr: '#1f3f78', tl: '#28508f', bi: '#1f1f21', lg: '#2a2a2c', tn: 30, bl: 12, kf: '#1f1d22' }, k: ['k', '#c9a48c', '#8a7466', '#4a4038']
  },
  {
    id: 'bonte-lijster', nl: 'Bonte lijster', sci: 'Ixoreus naevius', r: 'ak', w: ['ak'], cm: 23, b: 'middel',
    h: ['bos'], c: ['oranje', 'blauw', 'zwart'], g: ['grondzoeker', 'zingt'],
    m: 'Blauwgrijs met een oranje borst, een oranje wenkbrauw en een zwarte borstband.',
    f: 'Zelfde tekening, maar fletser en bruiner.', j: '', kt: '',
    s: 'Losse, aangehouden tonen op één hoogte, met lange stiltes ertussen.',
    ft: [
      'Hij is de enige soort in zijn geslacht.',
      'In de winter vliegt er soms één naar het oosten in plaats van naar het zuiden. Zo kan hij in bijna elke Amerikaanse staat opduiken.',
      'Eet in de zomer vooral insecten van de bosbodem en in de winter bessen, zaden en eikels.'
    ],
    v: 'stellers-gaai', vt: 'Bonte lijster: oranje borst en wenkbrauw. Stellers gaai: blauw en zwart, met een kuif.',
    p: { t: 'song', hd: '#3a4450', br: '#d9782f', be: '#e0985a', bk: '#5a6a7a', wg: '#4a5866', tl: '#5a6a7a', bi: '#2a2a2c', lg: '#b87a4a', bl: 11 },
    pf: { hd: '#8a7a68', br: '#d99a5a', bk: '#8f8272', wg: '#7a6e60' }, k: ['k', '#c9a48c', '#8a7466', '#4a4038']
  },
  // ---------- Nieuw-Zeeland, hoofdstuk 1 ----------
  {
    id: 'kea', nl: 'Kea', sci: 'Nestor notabilis', r: 'nz', w: ['nz'], cm: 48, b: 'haak',
    h: ['berg', 'bos'], c: ['groen', 'oranje'], g: ['groep', 'loopt'],
    m: 'Olijfgroen met een lange, gebogen grijsbruine snavel. Onder de vleugels fel oranje.',
    f: 'Gelijk aan het mannetje.', j: 'Gele oogring en een geel-oranje ondersnavel.', kt: '',
    s: 'Een schel "kieee-aaa" in de vlucht.',
    ft: [
      'De clown van de bergen: onderzoekt rugzakken, ski\'s en zelfs auto\'s, en sloopt ze soms.',
      'Lost puzzels op in de juiste volgorde en werkt samen om bij voer te komen.',
      'Zijn naam komt uit het Maori en is waarschijnlijk zijn eigen roep.'
    ],
    v: 'kereru', vt: 'Kea: olijfgroen met een lange haaksnavel. Vruchtenduif: witte borst en een kleine rode snavel.',
    p: { t: 'rap', hd: '#6f7a3a', br: '#74803e', be: '#7a8644', bk: '#5f6c30', wg: '#566a34', pr: '#3f5a5a', bi: '#4a4640', lg: '#4a4640', tl: '#4a6a4a', bl: 20, bt: 9, tn: 16 },
    pj: { er: '#e8b92f', bi: '#8a7a3a' }, k: ['b', '#b5b0a4', '#94908a', '#6a6258']
  },
  {
    id: 'tui', nl: 'Toei', sci: 'Prosthemadera novaeseelandiae', r: 'nz', w: ['nz'], cm: 30, b: 'krom',
    h: ['bos', 'stad'], c: ['zwart', 'blauw', 'groen', 'wit'], g: ['zingt'],
    m: 'Van ver zwart, van dichtbij glanzend blauw, groen en brons. Witte pluimpjes aan de keel.',
    f: 'Gelijk, meestal lichter van gewicht.', j: 'Dof en zonder keelpluimen.', kt: '',
    s: 'Klokheldere tonen, afgewisseld met klikken, gekraak en gepiep.',
    ft: [
      'Zangvogels zoals hij hebben negen paar spieren in hun stemorgaan. Daarmee maakt hij heel ingewikkelde geluiden.',
      'Kolonisten noemden hem domineesvogel: zwart pak, wit befje.',
      'Zingt ook \'s nachts, vooral rond volle maan.'
    ],
    v: 'waaierstaart', vt: 'Toei: donker en glanzend, met witte keelpluimen. Maoriwaaierstaart: piepklein, met een lange waaier als staart.',
    p: { t: 'song', hd: '#1f3a44', br: '#1f4a54', be: '#3a2c28', bk: '#24323a', wg: '#1f4a5a', tl: '#1a3a48', bi: '#1f1f21', lg: '#2a2a2c', th: '#f7f3ea', bl: 14, tn: 22 },
    pj: { hd: '#2a2c30', br: '#34363a', be: '#3a3a3c', th: '#4a4a4c' }, k: ['k', '#c9a48c', '#7a6a60', '#4a4038']
  },
  {
    id: 'kereru', nl: 'Nieuw-Zeelandse vruchtenduif', sci: 'Hemiphaga novaeseelandiae', r: 'nz', w: ['nz'], cm: 48, b: 'kort',
    h: ['bos', 'stad'], c: ['groen', 'wit', 'rood'], g: ['uitkijk'],
    m: 'Groene kop en bovenborst met een gouden glans, een helderwitte buik en een rode snavel.',
    f: 'Gelijk aan het mannetje.', j: 'Fletser, met een doffe snavel en een kortere staart.', kt: 'Geelgrijs dons. Er ligt maar één ei in het nest.',
    s: 'Zacht gekoer. In de vlucht hoor je zijn vleugels suizen.',
    ft: [
      'Bessen kunnen in zijn krop gaan gisten. Dan wordt hij dronken.',
      'Was in 2018 Vogel van het Jaar in Nieuw-Zeeland. De Maori noemen hem kereru.',
      'Klimt rustig de lucht in en laat zich dan in een steile boog weer vallen.'
    ],
    v: 'kea', vt: 'Vruchtenduif: witte buik en een kleine rode snavel. Kea: olijfgroen met een lange haaksnavel.',
    p: { t: 'roll', hd: '#2f6a4a', br: '#2f7050', be: '#f7f3ea', bk: '#6a5a6a', wg: '#5a6a66', tl: '#3a3a34', bi: '#c4392c', lg: '#b0343a', bl: 9 }, k: ['k', '#d9c98a', '#b5a98a', '#8a7a6a']
  },
  {
    id: 'waaierstaart', nl: 'Maoriwaaierstaart', sci: 'Rhipidura fuliginosa', r: 'nz', w: ['nz'], cm: 16, b: 'dun',
    h: ['bos', 'stad'], c: ['grijs', 'bruin', 'geel'], g: ['luchtjager'],
    m: 'Klein en grijsbruin, met een witte keel boven een donkere borstband en een lange staart die openwaaiert.',
    f: 'Gelijk aan het mannetje.', j: 'Bruiner, met een vage tekening.', kt: '',
    s: 'Een metalig "tsjiek", vaak snel achter elkaar.',
    ft: [
      'De helft van zijn lengte bestaat uit staart.',
      'Komt vaak vlak bij wandelaars. Die jagen al lopend insecten voor hem op.',
      'Overdag zit hij bijna nooit stil. Is het koud, dan kruipen er een paar dicht tegen elkaar aan.'
    ],
    v: 'tui', vt: 'Maoriwaaierstaart: piepklein, grijsbruin en vol beweging. Toei: groter, zwart en glanzend.',
    p: { t: 'song', hd: '#5a5650', br: '#e8c898', be: '#e8c08a', bk: '#6a6258', wg: '#4a4640', tl: '#f1ede0', bi: '#2a2422', lg: '#3a3430', th: '#f7f3ea', bl: 6, tn: 44 },
    pj: { br: '#c49a6a', be: '#c49a6a', bk: '#7a6248', th: '#c4a888' }, k: ['k', '#c9a48c', '#8a7466', '#4a4038']
  },
  {
    id: 'kiwi', nl: 'Zuidelijke bruine kiwi', sci: 'Apteryx australis', r: 'nz', w: ['nz'], cm: 50, b: 'lang',
    h: ['bos', 'kust'], c: ['bruin'], g: ['prikt', 'loopt', 'verstopt'],
    m: 'Bruin en harig, zonder staart. Prikt met een lange, dunne snavel in de grond.',
    f: 'Zwaarder: 2,1 tot 3,9 kg, tegen 1,6 tot 2,8 kg bij het mannetje.', j: '', kt: 'Zoekt al na een paar dagen zelf zijn eten, maar blijft soms een jaar bij zijn ouders.',
    s: 'Het mannetje roept schel, het vrouwtje hees "kurr kurr". Soms in duet.',
    ft: [
      'Zijn neusgaten zitten bij de punt van zijn snavel. Zo ruikt hij wormen onder de grond.',
      'Legt een reusachtig ei. Het weegt 14 tot 20% van het vrouwtje zelf.',
      'Zijn veren zijn anders dan die van de meeste vogels. Ze haken niet in elkaar en lijken wel haar.'
    ],
    v: 'takahe', vt: 'Kiwi: bruin en harig met een lange, dunne snavel. Takahe: blauw met een dikke rode snavel.',
    p: { t: 'wad', hd: '#6a4c34', br: '#7a583c', be: '#7a583c', bk: '#5f432d', wg: '#5f432d', bi: '#d9c4a4', lg: '#8a7a68', l: 14, bl: 34, st: 1, sp: '#4a3322' }, k: ['n', '#7a583c', '#5f432d', '#d9c4a4']
  },
  // ---------- Nieuw-Zeeland, hoofdstuk 2 ----------
  {
    id: 'takahe', nl: 'Zuidereilandtakahe', sci: 'Porphyrio hochstetteri', r: 'nz', w: ['nz'], cm: 63, b: 'kegel',
    h: ['weide', 'berg'], c: ['blauw', 'groen', 'rood'], g: ['loopt', 'grondzoeker'],
    m: 'Zwaargebouwd en paarsblauw, met een groenige rug, een enorme rode snavel en rode poten.',
    f: 'Gelijk, iets lichter van gewicht.', j: 'Doffer, met een donkere snavel die langzaam rood wordt.', kt: 'Gitzwart dons en een donkere snavel met een witte punt.',
    s: 'Een luide roep. Zijn contactroep klinkt vol en laag.',
    ft: [
      'Vijftig jaar lang gold hij als uitgestorven. In 1948 werd hij teruggevonden in een afgelegen vallei.',
      'Pakt een grashalm vast met zijn poot en eet alleen het zachte onderste stukje.',
      'In 2023 waren er ongeveer 500. Het aantal groeit met zo\'n 8% per jaar.'
    ],
    v: 'kiwi', vt: 'Takahe: blauw met een dikke rode snavel. Kiwi: bruin en harig met een lange, dunne snavel.',
    p: { t: 'wad', hd: '#2a3466', br: '#2f3f7a', be: '#2f3a6a', bk: '#3f5a40', wg: '#2f5a5a', bi: '#d9432f', lg: '#d95a4a', l: 20, bl: 14 }, k: ['n', '#1f1d1b', '#1f1d1b', '#6a5a50']
  },
  {
    id: 'paradijscasarca', nl: 'Paradijscasarca', sci: 'Tadorna variegata', r: 'nz', w: ['nz'], cm: 67, b: 'eend',
    h: ['weide', 'water', 'akker'], c: ['zwart', 'bruin', 'wit'], g: ['loopt', 'zwemt'],
    m: 'Zwarte kop en een donker lijf met heel fijne lichte streepjes.',
    f: 'Spierwitte kop en een kastanjebruin lijf.', j: 'Jonge vrouwtjes lijken op het mannetje, met een witte vlek bij de snavel.', kt: 'Wit dons met een bruine kruin en bruine strepen van kop tot staart.',
    s: 'Mannetje diep "zonk-zonk", vrouwtje schel "ziek-ziek".',
    ft: [
      'Een paar blijft vaak het hele leven bij elkaar.',
      'Bij gevaar doen de ouders alsof ze een gebroken vleugel hebben. Zo lokken ze de rover weg van hun jongen.',
      'Nestelt in holle stammen, onder hooibergen en soms in een boom tot twintig meter hoog.'
    ],
    v: 'casarca', vt: 'Paradijscasarca: zwarte kop (man) of spierwitte kop (vrouw). Casarca: helemaal oranje met een lichtere kop.',
    p: { t: 'duck', hd: '#1c2022', br: '#2f3130', be: '#34332f', bk: '#2a2c2b', wg: '#f1eee4', pr: '#1c1c1e', bi: '#1f1f21', bl: 13, bt: 8 },
    pf: { hd: '#fbfaf5', br: '#8a4426', be: '#94502f', bk: '#5a4a40' }, k: ['n', '#f4f1e8', '#5a4636', '#4a4644']
  },
  {
    id: 'geeloogpinguin', nl: 'Geeloogpinguïn', sci: 'Megadyptes antipodes', r: 'nz', w: ['nz'], cm: 70, b: 'stevig',
    h: ['kust', 'bos'], c: ['grijs', 'wit', 'geel'], g: ['loopt', 'zwemt', 'duikt'],
    m: 'Een lichtgele band loopt van oog tot oog om de achterkop. Gele ogen, blauwgrijze rug en witte buik.',
    f: 'Gelijk aan het mannetje.', j: 'Grijzere kop, nog zonder gele band.', kt: '',
    s: 'Een schelle, balkende roep bij het nest.',
    ft: [
      'Broedt het liefst apart van de rest. Andere pinguïns zitten juist in grote kolonies.',
      'Duikt meestal helemaal tot op de zeebodem. Hij kan 240 meter diep.',
      'Een van de zeldzaamste pinguïns ter wereld. Sommige worden 25 jaar.'
    ],
    v: 'koningsalbatros', vt: 'Geeloogpinguïn: staat rechtop en heeft een gele band om de kop. Koningsalbatros: wit met enorme donkere vleugels.',
    p: { t: 'duck', hd: '#e3cf7a', br: '#f7f3ea', be: '#fbfaf5', bk: '#4a5866', wg: '#3f4c5a', bi: '#b5655a', er: '#efc22f', bl: 16, bt: 7 },
    pj: { hd: '#8a8f94' }, k: ['b', '#7a6a5c', '#6a5a4e', '#3a3632']
  },
  {
    id: 'scheefsnavel', nl: 'Scheefsnavelplevier', sci: 'Anarhynchus frontalis', r: 'nz', w: ['nz'], cm: 21, b: 'spits',
    h: ['rivier', 'kust'], c: ['grijs', 'wit', 'zwart'], g: ['rent', 'groep'],
    m: 'Grijs van boven, wit van onder, met een smalle zwarte borstband. De zwarte snavel buigt naar rechts.',
    f: 'Smallere borstband en geen zwart streepje boven het voorhoofd.', j: '', kt: 'Goed gecamoufleerd. Tussen de kiezels zie je hem bijna niet.',
    s: 'Een kort "wiet" in de vlucht.',
    ft: [
      'De enige vogel ter wereld met een snavel die opzij buigt. Altijd naar rechts.',
      'Vermoedelijk vist hij daarmee larven onder stenen vandaan. Helemaal bewezen is dat nog niet.',
      'Broedt op kiezelbanken in brede rivieren op het Zuidereiland en trekt daarna naar de kust van het Noordereiland.'
    ],
    v: 'bontbek', vt: 'Scheefsnavelplevier: grijze rug en een zwarte snavel die naar rechts buigt. Bontbekplevier: bruine rug en een korte oranje snavel.',
    p: { t: 'plov', hd: '#a9aca8', br: '#fbfaf5', be: '#fbfaf5', bk: '#a4a7a3', wg: '#9a9d99', pr: '#5a5c5a', bi: '#1f1f21', lg: '#3a3c3a', l: 18, bl: 14 }, k: ['n', '#d9d6cc', '#8f8f8a', '#4a4a48']
  },
  {
    id: 'koningsalbatros', nl: 'Noordelijke koningsalbatros', sci: 'Diomedea sanfordi', r: 'nz', w: ['nz'], cm: 115, b: 'haak',
    h: ['kust'], c: ['wit', 'zwart'], g: ['zweeft'],
    m: 'Wit met egaal donkere vleugels en een roze snavel met een zwart lijntje.',
    f: 'Gelijk aan het mannetje.', j: 'Donkere spikkels op de kruin en de rug.', kt: 'Eén per nest. De ouders broeden om de beurt, zo\'n 80 dagen lang.',
    s: '',
    ft: [
      'Zijn spanwijdte is 2,7 tot ruim 3 meter.',
      'Vliegt buiten de broedtijd helemaal rond over de zuidelijke oceanen.',
      'Broedt bij Dunedin op het vasteland, op Taiaroa Head. Zo\'n kolonie is er verder nergens op het zuidelijk halfrond.'
    ],
    v: 'geeloogpinguin', vt: 'Koningsalbatros: wit met enorme donkere vleugels. Geeloogpinguïn: staat rechtop en kan niet vliegen.',
    p: { t: 'duck', hd: '#fbfaf5', br: '#fbfaf5', be: '#fbfaf5', bk: '#f1efe6', wg: '#2f2b28', pr: '#1f1d1b', bi: '#e8b5a8', bl: 26, bt: 9 }, k: ['b', '#f7f5ee', '#ece9de', '#d9b5a8']
  }
];
const kort = `zeearend-am;Witte kop op een donkerbruin lijf|~Gele snavel en poten|~Witte staart;
kuifpapegaaiduiker;Dikke oranjerode snavel|Gele pluimen achter het oog|~Zwart lijf, wit gezicht;kuif-pa-pe-gaai-dui-ker
harlekijneend;Witte strepen alsof hij geschminkt is|~Roestbruine flanken|~Zwemt in wild water;har-le-kijn-eend
ijsduiker;Rug als een dambord|~Zwarte kop, spitse snavel|Roep die op lachen lijkt;ijs-dui-ker
bandijsvogel;Blauwgrijze band over de borst|~Ruige kuif|~Witte halsring;band-ijs-vo-gel
canadese-kraan;Rood voorhoofd op een grijze kop|~Lange grijze hals|~Trompettert met een rollende r;ca-na-de-se -kraan-vo-gel
sneeuwuil;Rond wit gezicht met gele ogen|~Dik bevederde poten|~Zit rechtop op de uitkijk;sneeuw-uil
moerassneeuwhoen;Rode wenkbrauwen|~In de winter helemaal wit|~Bevederde poten;moe-ras-sneeuw-hoen
stellers-gaai;Hoge zwarte kuif op een blauw lijf|~Diepblauwe vleugels en staart|~Schorre roep;stel-lers -gaai
bonte-lijster;Oranje wenkbrauw|~Zwarte borstband|~Oranje borst;bon-te -lijs-ter
kea;Feloranje onder de vleugels|~Olijfgroen|~Lange, gebogen snavel;
tui;Witte pluimpjes aan de keel|~Glanst blauw en groen|~Klikt, kraakt en fluit;
kereru;Groene bovenborst, spierwitte buik|~Rode snavel en poten|~Suizende vleugels;
waaierstaart;Staart gaat open als een waaier|~Donkere borstband|~Zit bijna nooit stil;ma-o-ri-waai-er-staart
kiwi;Veren die op haar lijken|~Geen staart|~Lange, dunne snavel;
takahe;Paarsblauw met een groene rug|~Dikke rode snavel|~Stevige rode poten;zui-der-ei-land-ta-ka-he
paradijscasarca;Man met zwarte kop, vrouw met spierwitte kop|~Vaak met zijn tweeën|~Witte vlek in de vleugel;pa-ra-dijs-ca-sar-ca
geeloogpinguin;Gele band van oog tot oog|~Gele ogen|~Staat rechtop;geel-oog-pin-gu-ïn
scheefsnavel;Snavel die naar rechts buigt|~Smalle zwarte borstband|~Grijze rug;scheef-sna-vel-ple-vier
koningsalbatros;Vleugels van samen bijna drie meter|~Roze snavel|~Wit lijf, donkere vleugels;`;
const groep = { ak1: 'Vissers en duikers', ak2: 'Toendra en naaldbos', nz1: 'Bos en bergen', nz2: 'Kust, rivier en gras' };
const uitleg = {
  aku1: { n: 'Gebouwd voor koud water', t: 'Zo houden ze het vol in een ijzige zee.', d: [
    ['harlekijneend', 'm', 'Een jas vol lucht', 'Zijn gladde, dichte veren houden veel lucht vast. Dat is warm, en na een duik schiet hij als een kurk omhoog.', 'Wie komt na een duik als een kurk boven?', ['ijsduiker', 'zeearend-am', 'bandijsvogel'], 'De lucht in zijn veren maakt de harlekijneend heel drijvend.'],
    ['ijsduiker', 'm', 'Zware botten', 'De meeste vogels hebben holle, lichte botten. Bij de ijsduiker zijn veel botten massief. Zo komt hij makkelijker onder.', 'Bij wie zijn veel botten massief?', ['harlekijneend', 'zeearend-am', 'bandijsvogel'], 'Het extra gewicht helpt de ijsduiker bij het duiken.'],
    ['kuifpapegaaiduiker', 'm', 'Vliegen onder water', 'Zijn vleugels zijn kort en gemaakt voor zwemmen onder water. Zweven kan hij niet. In de lucht moet hij blijven klapperen.', 'Wie gebruikt zijn vleugels om onder water te zwemmen?', ['bandijsvogel', 'zeearend-am', 'ijsduiker'], 'De korte vleugels van de kuifpapegaaiduiker zijn peddels.'],
    ['zeearend-am', 'm', 'Grip op een gladde vis', 'Onder zijn tenen zitten kleine stekels. Daarmee houdt hij een glibberige vis vast.', 'Wie heeft stekeltjes onder zijn tenen om vis vast te houden?', ['kuifpapegaaiduiker', 'ijsduiker', 'harlekijneend'], 'Met die stekeltjes krijgt de Amerikaanse zeearend grip op een gladde vis.']] },
  aku2: { n: 'De winter door', t: 'Blijven, verkleuren, hamsteren of vertrekken.', d: [
    ['moerassneeuwhoen', 'm', 'Een nieuwe jas', 'In de zomer is hij bruin, in de winter wit. Alleen de buitenste staartveren blijven zwart.', 'Wie wordt in de winter wit, op een zwarte staart na?', ['sneeuwuil', 'canadese-kraan', 'bonte-lijster'], 'Zo valt het moerassneeuwhoen in elk seizoen weinig op.'],
    ['stellers-gaai', 'm', 'Een voorraad aanleggen', 'Hij verstopt eikels en dennenzaden in de grond en in bomen. In de winter haalt hij ze weer op.', 'Wie verstopt eikels voor de winter?', ['bonte-lijster', 'sneeuwuil', 'moerassneeuwhoen'], 'Stellers gaai hoort bij de kraaien, en die hamsteren graag.'],
    ['canadese-kraan', 'm', 'Samen naar het zuiden', 'Onderweg vormen kranen grote groepen. Bij de Platte River rusten er elk jaar tot 450.000.', 'Wie rust op trek met honderdduizenden bij de Platte River?', ['stellers-gaai', 'moerassneeuwhoen', 'bonte-lijster'], 'Canadese kraanvogels eten daar onder meer achtergebleven mais.'],
    ['sneeuwuil', 'v', 'De eeuwige zwerver', 'Hij gaat waar het voer is. Hij broedt zelden twee keer op dezelfde plek, en soms duikt hij ineens ver naar het zuiden op.', 'Wie broedt zelden twee keer op dezelfde plek?', ['stellers-gaai', 'moerassneeuwhoen', 'canadese-kraan'], 'De sneeuwuil volgt de lemmingen.']] },
  nzu1: { n: 'Slim, luid of dronken', t: 'Vier eigenwijze bosbewoners.', d: [
    ['kea', 'm', 'De clown van de bergen', 'Hij is nieuwsgierig naar alles: rugzakken, ski\'s, auto\'s. Kleine spullen neemt hij soms gewoon mee.', 'Wie sloopt graag iets aan een geparkeerde auto?', ['kereru', 'kiwi', 'waaierstaart'], 'Die nieuwsgierigheid helpt de kea overleven in de kale bergen.'],
    ['kereru', 'm', 'Een bes te veel', 'Hij eet vooral fruit. Bij warm weer kan dat in zijn krop gisten, en dan zit hij dronken in de boom.', 'Wie kan dronken worden van gegiste bessen?', ['tui', 'kea', 'kiwi'], 'Het gebeurt de vruchtenduif vooral bij warm zomerweer.'],
    ['tui', 'm', 'Een orkest in één keel', 'Hij wisselt heldere tonen af met klikken, gekraak en gepiep. Elke toei klinkt weer anders.', 'Wie mengt heldere tonen met klikken en gekraak?', ['kereru', 'kiwi', 'kea'], 'Rond volle maan zingt de toei zelfs \'s nachts.'],
    ['kiwi', 'm', 'Zien met je neus', 'De kiwi leeft in het donker. Zijn neusgaten zitten bij de punt van zijn snavel, en zo ruikt hij wormen in de grond.', 'Bij wie zitten de neusgaten bij de punt van de snavel?', ['kea', 'tui', 'waaierstaart'], 'Hij vertrouwt meer op zijn neus dan op zijn ogen.']] },
  nzu2: { n: 'Nergens anders', t: 'Vier vogels waar alleen Nieuw-Zeeland van is.', d: [
    ['takahe', 'm', 'Terug van weggeweest', 'In 1898 werd de laatste gezien, dacht men. In 1948 vond Geoffrey Orbell hem terug in de bergen.', 'Wie werd na vijftig jaar weer teruggevonden?', ['paradijscasarca', 'geeloogpinguin', 'koningsalbatros'], 'Er zijn er nu weer honderden, dankzij bescherming.'],
    ['scheefsnavel', 'm', 'Altijd rechtsaf', 'Zijn snavel buigt 12 tot 26 graden naar rechts. Geen andere vogel heeft dat.', 'Wiens snavel buigt altijd naar rechts?', ['geeloogpinguin', 'takahe', 'paradijscasarca'], 'Bij kruisbekken kruisen de snavelpunten. Dat kan naar links of naar rechts.'],
    ['geeloogpinguin', 'm', 'Pinguïn op zichzelf', 'Andere pinguïns broeden schouder aan schouder. Deze zoekt een eigen plekje, uit het zicht van de buren.', 'Welke vogel is de einzelgänger van zijn familie?', ['paradijscasarca', 'koningsalbatros', 'scheefsnavel'], 'De geeloogpinguïn geldt als de minst sociale broeder onder de pinguïns.'],
    ['paradijscasarca', 'v', 'De vrouw valt op', 'Bij eenden is de man vaak de kleurrijkste. Hier heeft juist het vrouwtje de spierwitte kop.', 'Bij wie heeft alleen het vrouwtje een spierwitte kop?', ['takahe', 'scheefsnavel', 'geeloogpinguin'], 'Het mannetje van de paradijscasarca heeft een zwarte kop.']] }
};
// spanwijdte in cm en gewicht, alleen als de bron ze noemt
const maat = {
  'zeearend-am': ['180-230', ''], 'kuifpapegaaiduiker': ['', '750 g'], 'bandijsvogel': ['48-58', '113-178 g'], 'canadese-kraan': ['165-230', '2,7-6,7 kg'], 'sneeuwuil': ['', '1-2,5 kg'],
  'moerassneeuwhoen': ['60-65', '430-810 g'], 'ijsduiker': ['', '3-4,5 kg'], 'stellers-gaai': ['', '100-140 g'], 'bonte-lijster': ['34-42', '65-100 g'],
  'kea': ['', '825 g'], 'tui': ['', '58-150 g'], 'takahe': ['', '1,8-4,2 kg'], 'kereru': ['75', '550-850 g'], 'scheefsnavel': ['', '43-71 g'],
  'paradijscasarca': ['90', '1,1-2 kg'], 'koningsalbatros': ['270-305', '6,2-8,2 kg'], 'kiwi': ['', '1,6-3,9 kg']
};
// foto's: kleed en nummer in gbif.json. Allemaal groot bekeken en vergeleken met de beschrijving.
const foto = {
  'zeearend-am': { m: 163, j: 209 }, 'kuifpapegaaiduiker': { m: 41 }, 'harlekijneend': { m: 127, v: 112 }, 'ijsduiker': { m: 31, j: 129 }, 'bandijsvogel': { m: 53, v: 99 },
  'canadese-kraan': { m: 29, k: 101 }, 'sneeuwuil': { m: 13, v: 60 }, 'moerassneeuwhoen': { m: 27, v: 66 }, 'stellers-gaai': { m: 38 }, 'bonte-lijster': { m: 87, v: 77 },
  'kea': { m: 16, j: 101 }, 'tui': { m: 23, j: 113 }, 'kereru': { m: 101 }, 'waaierstaart': { m: 9, j: 106 }, 'kiwi': { m: 19 },
  'takahe': { m: 70 }, 'paradijscasarca': { m: 22, v: 37, k: 169 }, 'geeloogpinguin': { m: 50 }, 'scheefsnavel': { m: 33 }, 'koningsalbatros': { m: 42, k: 53 }
};
// geluid: [nummer in gbif.json, beginseconde, laagste toon in Hz]
const geluid = {
  'zeearend-am': [6, 0, 600], 'moerassneeuwhoen': [3, 0, 350], 'ijsduiker': [4, 8.99, 350], 'bandijsvogel': [18, 0, 600], 'stellers-gaai': [7, 4.49, 600], 'bonte-lijster': [2, 5, 1000],
  'kea': [5, 0.5, 600], 'tui': [20, 23.96, 500], 'paradijscasarca': [2, 0, 300], 'waaierstaart': [3, 0, 1500]
};
// soorten uit andere pakketten die ook langs deze route te zien zijn
const ook = { rosse: ['ak', 'nz'], visarend: ['ak'], tapuit: ['ak'], strandloper: ['ak'], slobeend: ['ak'] };
// kader rond de vogel (links, boven, rechts, onder) waar de herkenning hem miste
// foto's die precies passen: liever krap dan een rand verzinnen
const krap = ['kea-16', 'tui-113', 'tui-23'];
const hand = { 'kiwi-19': [0.17, 0.14, 0.55, 0.83] };
module.exports = { route: 'rosse', vogels: V, kort, groep, uitleg, maat, foto, geluid, ook, hand, krap };
