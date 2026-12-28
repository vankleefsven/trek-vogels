// De hoofdstukken van het leerpad: [sleutel, naam, vijf vogels]. De sleutel zit in de voortgang, dus verander hem niet.
const HOOFD = {
  n: [
    ['tuin', 'In de tuin', ['roodborst', 'koolmees', 'vink', 'goudvink', 'putter']],
    ['sloot', 'Tuin en waterkant', ['pimpelmees', 'merel', 'huismus', 'winterkoning', 'ijsvogel']],
    ['bos', 'Tuin en bos', ['boomklever', 'staartmees', 'grotebontespecht', 'spreeuw', 'gaai']],
    ['park', 'Park en heg', ['boomkruiper', 'zanglijster', 'groenling', 'heggenmus', 'ekster']],
    ['stad', 'Stad en tuin', ['houtduif', 'turksetortel', 'kauw', 'sijs', 'zwartekraai']],
    ['water', 'Op en langs het water', ['wildeeend', 'meerkoet', 'waterhoen', 'fuut', 'blauwereiger']],
    ['zang', 'Zangers en zwaluwen', ['wittekwikstaart', 'boerenzwaluw', 'tjiftjaf', 'zwartkop', 'goudhaan']],
    ['wei', 'In de wei', ['grutto', 'kievit', 'tureluur', 'scholekster', 'wulp']],
    ['riet', 'In het riet', ['blauwborst', 'kiekendief', 'lepelaar', 'watersnip', 'ooievaar']],
    ['wad', 'Op het wad', ['kluut', 'rosse', 'bontbek', 'strandloper', 'visdief']],
    ['hei', 'Op de heide', ['paapje', 'tapuit', 'leeuwerik', 'geelgors', 'kraanvogel']],
    ['plas', 'Plas-dras', ['kemphaan', 'slobeend', 'wintertaling', 'steltkluut', 'casarca']],
    ['roof', 'Roofvogels', ['buizerd', 'torenvalk', 'sperwer', 'slechtvalk', 'visarend']],
    ['uil', 'Uilen', ['kerkuil', 'bosuil', 'steenuil', 'ransuil', 'oehoe']],
    ['vijver', 'Op de vijver', ['knobbelzwaan', 'grauwegans', 'nijlgans', 'kuifeend', 'aalscholver']],
    ['rietbos', 'Riet en naaldbos', ['rietgors', 'karekiet', 'fitis', 'kuifmees', 'zwartemees']],
    ['dak', 'Boven de daken', ['kokmeeuw', 'zilvermeeuw', 'gierzwaluw', 'huiszwaluw', 'parkiet']],
    ['woud', 'Diep in het bos', ['zwartespecht', 'groenespecht', 'koekoek', 'havik', 'vuurgoudhaan']],
    ['heg', 'In de heg', ['ringmus', 'kneu', 'grasmus', 'gekraagderoodstaart', 'nachtegaal']],
    ['winter', 'Gasten in de winter', ['kramsvogel', 'koperwiek', 'grotelijster', 'pestvogel', 'keep']],
    ['blad', 'Hoog in de bomen', ['wielewaal', 'appelvink', 'kruisbek', 'bontevliegenvanger', 'grauwevliegenvanger']],
    ['akker', 'Op de akker', ['fazant', 'patrijs', 'kwartel', 'gelekwikstaart', 'graspieper']],
    ['eend', 'Eenden op de plas', ['smient', 'tafeleend', 'pijlstaart', 'krakeend', 'bergeend']],
    ['dubbel', 'Dubbelgangers', ['glanskop', 'matkop', 'holenduif', 'roek', 'boompieper']],
    ['gans', 'Ganzen in de polder', ['kolgans', 'brandgans', 'rotgans', 'toendrarietgans', 'canadesegans']],
    ['beek', 'Langs beek en muur', ['oeverzwaluw', 'zwarteroodstaart', 'tuinfluiter', 'rietzanger', 'grotegelekwikstaart']],
    ['kust', 'Meeuwen en sterns', ['stormmeeuw', 'kleinemantelmeeuw', 'grotemantelmeeuw', 'grotestern', 'zwartestern']],
    ['strand', 'Van riet tot strand', ['spotvogel', 'bosrietzanger', 'boomvalk', 'grotezilverreiger', 'dwergstern']],
    ['ijs', 'Winter op het water', ['nonnetje', 'grotezaagbek', 'brilduiker', 'topper', 'dodaars']],
    ['trek', 'Op doorreis', ['witgat', 'oeverloper', 'groenpootruiter', 'kleineplevier', 'regenwulp']],
    ['moeras', 'Verstopt in het riet', ['roerdomp', 'purperreiger', 'waterral', 'snor', 'groterekarekiet']],
    ['jagers', 'Jagers in het open veld', ['zeearend', 'blauwekiekendief', 'wespendief', 'rodewouw', 'velduil']],
    ['zeewind', 'Langs de vloedlijn', ['steenloper', 'kanoet', 'drieteenstrandloper', 'zilverplevier', 'goudplevier']],
    ['beuk', 'Onder de oude beuken', ['raaf', 'houtsnip', 'fluiter', 'kleinebontespecht', 'middelstebontespecht']],
    ['kleur', 'Kleuren van de zomer', ['bijeneter', 'hop', 'draaihals', 'zomertortel', 'grauweklauwier']],
    ['noordzee', 'Op open zee', ['eider', 'janvangent', 'zeekoet', 'alk', 'drieteenmeeuw']],
    ['stillehei', 'Avond op de hei', ['echtetapuit', 'boomleeuwerik', 'nachtzwaluw', 'klapekster', 'sprinkhaanzanger']],
    ['mistplas', 'Mist boven de plas', ['kleinezwaan', 'wildezwaan', 'krooneend', 'zomertaling', 'geoordefuut']],
    ['modder', 'Modder aan je poten', ['zwarteruiter', 'bosruiter', 'krombek', 'kleinestrandloper', 'strandplevier']],
    ['bui', 'Vlak voor de bui', ['zwartkopmeeuw', 'dwergmeeuw', 'geelpootmeeuw', 'noordsestern', 'grotejager']]
  ]
};
const GROEP = Object.fromEntries(Object.entries(HOOFD).flatMap(([r, l]) => l.map(([k, naam]) => [r + k, naam])));
// Verhalen, na de tweede les van een hoofdstuk. d: [soort, kleed, detail waarop de tekening inzoomt of -1, kop, tekst, vraag, foute antwoorden, uitleg]
const UITLEG = {
  ntuin: {
    n: 'De snavel verklapt het menu',
    t: 'Kijk eerst naar de snavel, dan weet je hoe hij eet.',
    d: [
      ['putter', 'm', 'snavel', 'Een pincet', 'De putter heeft een spitse snavel. Daarmee haalt hij zaden diep uit distels en kaardebollen.', 'Wie haalt met zijn snavel zaden diep uit distels?', ['merel', 'roodborst', 'koolmees'], 'De snavel van de putter werkt als een pincet.'],
      ['grotebontespecht', 'm', 'snavel', 'Een beitel', 'Een dennenappel klemt hij vast in een spleet. Dan hakt hij hem open. Zijn tong kan vier centimeter buiten zijn snavel steken.', 'Wie klemt een dennenappel vast en hakt hem open?', ['merel', 'ijsvogel', 'winterkoning'], 'De grote bonte specht gebruikt een spleet als bankschroef.'],
      ['ijsvogel', 'm', 'snavel', 'Een dolk', 'Lang en spits, om vis te vangen. Hij slaat een vis eerst een paar keer tegen zijn tak en slikt hem dan door, met de kop vooruit.', 'Wie slaat zijn vis eerst tegen een tak?', ['putter', 'spreeuw', 'boomkruiper'], 'Pas daarna slikt de ijsvogel hem door, met de kop vooruit.'],
      ['zanglijster', 'm', -1, 'Een hamer', 'Slakken slaat hij kapot op een vaste steen. Die plek heet een smidse.', 'Wie heeft een vaste steen om slakken op kapot te slaan?', ['merel', 'gaai', 'heggenmus'], 'Vind je een steen vol kapotte slakkenhuisjes, dan is er een zanglijster in de buurt.']
    ]
  },
  nbos: {
    n: 'Man, vrouw of jong?',
    t: 'Het mannetje ken je. Nu de rest van de familie.',
    d: [
      ['ijsvogel', 'v', 'snavel', 'Lippenstift', 'Man en vrouw zien er bijna hetzelfde uit. Kijk naar de snavel: bij haar is de onderkant oranjerood.', 'Wie herken je als vrouwtje aan een oranjerode ondersnavel?', ['merel', 'spreeuw', 'boomklever'], 'Bij de man van de ijsvogel is de hele snavel zwart.'],
      ['zwartkop', 'v', 'pet', 'Een andere pet', 'De man heeft een zwarte pet, de vrouw een roodbruine. De rest van hun verenkleed is grijs.', 'Bij wie heeft de vrouw een roodbruine pet?', ['koolmees', 'goudvink', 'sijs'], 'De naam zwartkop past dus alleen bij de man.'],
      ['merel', 'v', -1, 'Niet elke merel is zwart', 'Alleen de man is zwart met een oranjegele snavel. De vrouw en de jongen zijn bruin.', 'Welke zwarte vogel heeft een bruin vrouwtje?', ['kauw', 'zwartekraai', 'meerkoet'], 'Bij kauw, zwarte kraai en meerkoet zien man en vrouw er hetzelfde uit.'],
      ['wildeeend', 'm', 'snavel', 'Een man in vermomming', 'Na de broedtijd lijkt de woerd op een vrouwtje. Alleen zijn snavel blijft geel.', 'Welke man lijkt na de broedtijd op een vrouwtje, maar houdt zijn gele snavel?', ['fuut', 'waterhoen', 'blauwereiger'], 'Zie je in de zomer alleen bruine eenden? Kijk dan naar de snavel.']
    ]
  },
  nstad: {
    n: 'Knappe bouwers',
    t: 'Van spinrag tot stalen pinnen: vier nesten om over te vertellen.',
    d: [
      ['staartmees', 'm', -1, 'Klittenband van spinrag', 'Zijn nest bestaat uit meer dan zesduizend stukjes. Mos en spinrag haken in elkaar als klittenband. Zo rekt het nest mee.', 'Wie bouwt een nest dat meerekt?', ['houtduif', 'ekster', 'kauw'], 'Mos en spinrag houden het nest van de staartmees bij elkaar.'],
      ['boomklever', 'v', -1, 'De metselaar', 'Is de opening van het nest te groot, dan metselt het vrouwtje hem kleiner met modder.', 'Wie metselt de opening van het nest kleiner?', ['grotebontespecht', 'spreeuw', 'gaai'], 'De boomklever gebruikt daar modder voor.'],
      ['ekster', 'm', -1, 'Pinnen tegen vogels', 'In Antwerpen bouwden eksters een nest met vijftienhonderd stalen pinnen. Die waren juist bedoeld om vogels weg te houden.', 'Wie bouwde een nest van pinnen tegen vogels?', ['zwartekraai', 'turksetortel', 'merel'], 'Het nest van een ekster heeft vaak ook een dak van takken.'],
      ['houtduif', 'm', -1, 'Een paar losse takjes', 'Zijn nest is zo losjes gebouwd dat er soms een ei doorheen valt.', 'Bij wie valt er soms een ei door het nest?', ['staartmees', 'boerenzwaluw', 'winterkoning'], 'Toch gaat het goed genoeg: de houtduif zie je bijna overal.']
    ]
  },
  nzang: {
    n: 'Wie hoor je daar?',
    t: 'Sommige vogels houden je voor de gek.',
    d: [
      ['gaai', 'm', -1, 'De nadoener', 'Hij bootst buizerds en haviken na. Soms zo goed dat je het verschil niet hoort.', 'Wie doet een buizerd na?', ['ekster', 'zwartekraai', 'houtduif'], 'Hoor je een buizerd en zie je er geen? Zoek dan een gaai.'],
      ['turksetortel', 'm', -1, 'Geen koekoek', 'Zijn gekoer wordt vaak aangezien voor een koekoek. Let op het ritme: "goe-GOE-goe".', 'Wiens gekoer lijkt voor veel mensen op een koekoek?', ['houtduif', 'merel', 'kauw'], 'De Turkse tortel roept in drieën, met de klemtoon op de tweede.'],
      ['koolmees', 'm', -1, 'Boven het verkeer uit', 'Bij lawaai in de stad zingt hij hoger dan op stille plekken. Zo komt hij boven het verkeer uit.', 'Wie zingt hoger in een lawaaiige stad?', ['roodborst', 'zanglijster', 'winterkoning'], 'Dat hoger zingen is bij de koolmees onderzocht.'],
      ['grotebontespecht', 'm', -1, 'Zingen met je kop', 'Hij roffelt met tien tot zestien tikken per seconde. Pas in 1943 werd bewezen dat dat echt tikken is, en niet zijn stem.', 'Wie maakt muziek door op hout te tikken?', ['boomklever', 'boomkruiper', 'spreeuw'], 'De grote bonte specht roffelt tien tot zestien keer per seconde.']
    ]
  },
  nwei: {
    n: 'Aan tafel in de wei',
    t: 'Vier vogels, vier manieren om aan eten te komen.',
    d: [
      ['kievit', 'm', 'poten', 'Trappelen voor wormen', 'Hij trappelt met één poot op natte grond. Zo komen de wormen in beweging.', 'Wie trappelt op de grond om wormen te vinden?', ['wulp', 'blauwereiger', 'spreeuw'], 'De kievit heeft een korte snavel en zoekt zijn eten dus vlak onder het gras.'],
      ['scholekster', 'm', 'snavel', 'Hamer of pincet', 'Eet hij vooral schelpen, dan slijt zijn snavel stomp af. Eet hij wormen, dan blijft de punt spits.', 'Bij wie zie je aan de snavelpunt wat hij eet?', ['grutto', 'kievit', 'meerkoet'], 'De snavel van een scholekster groeit door en slijt af tijdens het eten.'],
      ['wulp', 'v', 'snavel', 'Voelen in de diepte', 'De punt van zijn snavel kan bewegen. Daarmee voelt en grijpt hij prooien diep in de bodem.', 'Wie voelt met een kromme snavel diep in de bodem?', ['scholekster', 'kievit', 'fuut'], 'Bij de wulp heeft het vrouwtje de langste snavel.'],
      ['grutto', 'v', 'snavel', 'Haar snavel is langer', 'De snavel van het vrouwtje is 12 tot 15% langer dan die van het mannetje.', 'Welke vogel met een lange, rechte snavel is dit: het vrouwtje heeft de langste?', ['kievit', 'wulp', 'waterhoen'], 'Bij de grutto is het vrouwtje ook groter en fletser dan het mannetje.']
    ]
  },
  nriet: {
    n: 'Geheimen van het riet',
    t: 'Vier vogels met een gewoonte die je niet verwacht.',
    d: [
      ['watersnip', 'm', 'staart', 'Blaten met je staart', 'In de baltsvlucht laat hij zich vallen. Zijn staartveren trillen dan en dat klinkt als een geit.', 'Wie blaat als een geit met zijn staartveren?', ['blauwborst', 'wulp', 'lepelaar'], 'Zijn bijnaam is hemelgeit.'],
      ['lepelaar', 'm', 'snavel', 'Maaien door het water', 'Hij zwaait zijn snavel heen en weer door ondiep water. Voelt hij iets, dan klapt de lepel dicht.', 'Wie maait met zijn snavel door het water?', ['ooievaar', 'blauwereiger', 'watersnip'], 'Zijn snavel is plat en aan het eind breed.'],
      ['kiekendief', 'v', 'vleugel', 'Mannetjes in vermomming', "In West-Frankrijk draagt zo'n 40% van de mannetjes het bruine kleed van een vrouwtje. Andere mannetjes vallen hen dan minder aan.", 'Bij wie lijken sommige mannetjes op een vrouwtje?', ['blauwborst', 'wildeeend', 'fuut'], 'Een gewoon mannetje heeft grijs in de vleugels en een grijze staart.'],
      ['ooievaar', 'm', 'snavel', 'Klepperen als begroeting', 'Een ooievaar zingt niet. Een paar begroet elkaar door hard met de snavel te klepperen.', 'Wie begroet zijn partner met luid geklepper?', ['blauwereiger', 'kiekendief', 'scholekster'], 'Een keelzak maakt het geklepper nog luider.']
    ]
  },
  nwad: {
    n: 'Kampioenen van het wad',
    t: 'Vier vogels die iets kunnen waar je mond van openvalt.',
    d: [
      ['rosse', 'j', -1, 'Elf dagen zonder stop', "In 2022 vloog een jonge rosse grutto van Alaska naar Tasmanië. Zo'n 13.560 kilometer in elf dagen, zonder één keer te landen.", 'Wie vloog elf dagen achter elkaar door?', ['ooievaar', 'wulp', 'visdief'], 'Geen andere vogel vliegt zulke afstanden zonder tussenlanding.'],
      ['bontbek', 'm', -1, 'Toneelspelen', 'Komt er een roofdier bij zijn nest, dan doet hij alsof zijn vleugel gebroken is. Het roofdier gaat achter hem aan, weg van de eieren.', 'Wie doet alsof zijn vleugel gebroken is?', ['lepelaar', 'meerkoet', 'ooievaar'], 'Is het roofdier ver genoeg weg, dan vliegt de bontbekplevier gewoon op.'],
      ['strandloper', 'm', 'snavel', 'Een levende naaimachine', 'Zijn snavel gaat razendsnel op en neer in de modder. De punt zit vol zenuwuiteinden, dus hij voelt zijn prooi.', 'Wie prikt als het naaldje van een naaimachine?', ['visdief', 'bontbek', 'ooievaar'], 'Zoeken op de tast werkt ook in het donker.'],
      ['visdief', 'm', 'snavel', 'Een vis als cadeau', 'In de balts brengt het mannetje vis. Hoe meer hij aanvoert, hoe zwaarder het legsel van zijn vrouwtje.', 'Wie geeft zijn vrouwtje vis in de balts?', ['kluut', 'scholekster', 'bontbek'], 'Zo laat de visdief zien dat hij goed kan vissen.']
    ]
  },
  nhei: {"n":"Het orkest van de heide","t":"Vier vogels die je hoort voordat je ze ziet.","d":[["leeuwerik","m",-1,"Zingen zonder pauze","Hij stijgt op en blijft hoog in de lucht zingen. Meestal twee tot drie minuten, soms wel twintig.","Wie zingt soms twintig minuten achter elkaar, hoog in de lucht?",["kraanvogel","paapje","ooievaar"],"Zo laat een veldleeuwerik zien hoe fit hij is."],["kraanvogel","m",-1,"Een trompet in zijn borst","Zijn luchtpijp is zo lang dat hij opgerold in het borstbeen ligt. Daarom hoor je hem kilometers ver.","Bij wie ligt de luchtpijp opgerold in het borstbeen?",["blauwereiger","ooievaar","geelgors"],"Een ooievaar heeft bijna geen stem. Die klepert met zijn snavel."],["tapuit","m",-1,"Twee steentjes","Zijn roep klinkt alsof je twee steentjes tegen elkaar tikt. Zijn Engelse naam komt daarvandaan: stonechat.","Wie klinkt als twee tikkende steentjes?",["geelgors","leeuwerik","kraanvogel"],"Hij roept vaak vanaf de top van een struik."],["geelgors","m",-1,"Net Beethoven","Een rijtje korte tonen en dan een lange. Sommige mensen horen er het begin van de vijfde symfonie in.","In wiens lied horen mensen de vijfde van Beethoven?",["tjiftjaf","paapje","leeuwerik"],"Engelsen horen er iets heel anders in: een klein stukje brood en geen kaas."]]},
  nplas: {"n":"Vreemde snuiters","t":"Vier vogels die het net even anders doen.","d":[["kemphaan","m",-1,"Het toernooi","In het voorjaar zetten de mannetjes hun kraag op en vechten ze op een vast veldje. De vrouwtjes kijken toe en kiezen.","Welke mannetjes vechten op een toernooiveldje?",["grutto","casarca","steltkluut"],"Na het toernooi doet het mannetje niets meer. Het vrouwtje zorgt alleen voor de jongen."],["slobeend","m",-1,"Een zeef als snavel","Langs zijn snavel zitten fijne ribbeltjes. Het water loopt eruit, het eten blijft achter.","Wie zeeft zijn eten uit het water?",["wintertaling","fuut","steltkluut"],"Groepjes zwemmen soms in een rondje. Dan komt er eten naar boven."],["wintertaling","m",-1,"Zeg je naam eens","Het mannetje fluit een helder \"kriek\". Daar komt zijn wetenschappelijke naam vandaan: Anas crecca.","Wie is naar zijn eigen roep genoemd?",["slobeend","casarca","kemphaan"],"Hij is ook nog eens de kleinste eend van Europa."],["casarca","m",-1,"Een eend in een ruïne","Een casarca broedt vaak ver van het water. In een holle boom, een ruïne of het hol van een dier.","Welke eend broedt soms in een ruïne?",["wildeeend","slobeend","wintertaling"],"De kuikens lopen daarna met hun ouders naar het water."]]},
  nroof: {"n":"Meesters van de lucht","t":"Vier roofvogels, vier manieren van jagen.","d":[["torenvalk","m",-1,"Stilstaan in de lucht","Hij vliegt precies zo hard als de wind waait. Zo blijft hij boven één plek hangen en zoekt hij muizen.","Wie kan stil in de lucht hangen, tegen de wind in?",["sperwer","kiekendief","buizerd"],"Dit heet bidden. Ook een visarend kan het."],["slechtvalk","m",-1,"Sneller dan een raceauto","Hij klimt hoog en laat zich dan vallen. In zo'n duikvlucht is 389 kilometer per uur gemeten.","Wie is het snelste dier ter wereld?",["visarend","torenvalk","boerenzwaluw"],"Een prooi is meestal op slag dood."],["visarend","m",-1,"Poten vooruit","Hij duikt met zijn kop vooruit. Op het laatste moment gooit hij zijn poten naar voren en grijpt hij de vis.","Wie duikt met zijn poten naar voren op een vis?",["buizerd","ijsvogel","fuut"],"Een ijsvogel duikt met zijn snavel vooruit."],["sperwer","v",-1,"Zij is de baas","Een vrouwtje is tot 25% groter dan een mannetje. Daardoor kan ze ook grotere vogels vangen.","Bij wie is het vrouwtje veel groter dan het mannetje?",["fuut","merel","ooievaar"],"Zo jagen man en vrouw niet op dezelfde prooien."]]},
  nuil: {"n":"Een nacht vol ogen","t":"Vier uilen, vier geheimen.","d":[["kerkuil","m",-1,"Hij hoort een muis lopen","Hij vliegt laag en bijna zonder geluid over het gras. Zijn oren vertellen hem waar de muis zit.","Wie heeft een wit gezicht in de vorm van een hart?",["bosuil","steenuil","ransuil"],"Hij roept geen oehoe. Hij krijst."],["bosuil","m",-1,"Twee stemmen in het donker","Zij roept \"kie-wiek\", hij antwoordt met een lang \"hoehoe\". Samen klinkt het als één uil.","Wie roept \"kie-wiek\" en \"hoehoe\"?",["kerkuil","steenuil","ransuil"],"Vaak zijn het er dus twee."],["ransuil","m",-1,"Samen slapen","In de winter zoekt hij gezelschap. Overdag zit soms een hele groep stil in een paar naaldbomen.","Welke uil slaapt in de winter in een groep?",["steenuil","oehoe","bosuil"],"Soms zijn het er wel honderd."],["oehoe","m",-1,"De baas van de nacht","Hij vangt kraaien, ratten en zelfs egels. Ook andere uilen zijn niet veilig voor hem.","Wie is de zwaarste uil van Europa?",["bosuil","kerkuil","ransuil"],"Een vrouwtje kan ruim vier kilo wegen."]]},
  nvijver: {"n":"Druk op het water","t":"Vier watervogels, vier streken.","d":[["knobbelzwaan","m",-1,"Een lange aanloop","Hij rent over het water en slaat met zijn vleugels. Pas na een heel stuk komt hij los.","Wie is hier een van de zwaarste vogels die kunnen vliegen?",["ooievaar","aalscholver","grauwegans"],"Tien tot twaalf kilo is gewoon."],["aalscholver","m",-1,"Nat tot op de huid","Zijn veren zuigen zich vol water. Zo duikt hij makkelijk achter vissen aan. Daarna moet hij drogen.","Wie zit vaak met gespreide vleugels op een paal?",["kuifeend","fuut","meerkoet"],"Zo droogt hij zijn veren."],["nijlgans","m",-1,"De indringer","Hij kwam uit Afrika en ontsnapte uit parken. Nu broedt hij in het hele land, het liefst in een holle boom.","Wie komt eigenlijk uit Afrika?",["grauwegans","knobbelzwaan","wildeeend"],"Sinds 1967 leeft hij in Nederland."],["kuifeend","m",-1,"Even weg","Hij maakt een sprongetje en is verdwenen. Op de bodem zoekt hij slakken en schelpdieren.","Welke eend duikt helemaal onder?",["wildeeend","slobeend","wintertaling"],"Een wilde eend steekt alleen zijn kop onder water."]]},
  nrietbos: {"n":"Luister, daar zit hij","t":"Vier kleine vogels die je eerst hoort.","d":[["karekiet","m",-1,"Een mandje in het riet","Zijn nest zit om een paar rietstengels gevlochten. De modder droogt op en werkt als lijm.","Wie hangt zijn nest als een mandje tussen het riet?",["rietgors","fitis","kuifmees"],"Zo blijft het nest droog boven het water."],["fitis","m",-1,"Net een tweeling","Hij lijkt precies op een tjiftjaf. Maar dan zingt hij, en zijn lied loopt rustig naar beneden.","Wie heeft lichte poten en een lied dat naar beneden loopt?",["tjiftjaf","karekiet","zwartkop"],"De tjiftjaf roept telkens zijn eigen naam."],["kuifmees","m",-1,"Hakken maar","In een rotte stam hakt hij een nestgat uit. Zijn kuif staat er spits bij.","Welke mees hakt zelf een gat in rot hout?",["koolmees","zwartemees","pimpelmees"],"Het hout moet wel lekker zacht zijn."],["zwartemees","m",-1,"Voorraad voor later","Hij pakt een zaadje van de voertafel en is weg. Even verderop verstopt hij het.","Welke mees heeft een witte vlek in zijn nek?",["koolmees","pimpelmees","kuifmees"],"Daaraan herken je hem ook van achteren."]]},
  ndak: {"n":"Boven je hoofd","t":"Vier stadsvogels. Kijk eens omhoog.","d":[["gierzwaluw","m",-1,"Nooit op de grond","Hij eet, drinkt en slaapt in de lucht. Alleen om te broeden landt hij, onder een dak of in een gat in de muur.","Wie slaapt er vliegend?",["boerenzwaluw","huiszwaluw","kokmeeuw"],"Buiten de broedtijd blijft hij maandenlang in de lucht."],["huiszwaluw","m",-1,"De metselaar","Hap voor hap brengt hij modder naar de dakrand. Zo bouwt hij een halve bol, met een kleine ingang.","Wie bouwt een nest van modder onder de dakrand?",["gierzwaluw","huismus","parkiet"],"Door de kleine ingang past geen huismus."],["parkiet","m",-1,"Ontsnapt","Ooit zat hij in een kooi. Nu vliegen er duizenden door de steden, met lange staarten en veel lawaai.","Welke groene vogel kwam hier uit een kooi?",["groenling","ijsvogel","sijs"],"Hij komt oorspronkelijk uit Afrika en Azië."],["kokmeeuw","m",-1,"Dansen in het slik","Hij trappelt met beide poten en schuift langzaam achteruit. Zo komen er kleine diertjes boven.","Welke meeuw krijgt in de winter een witte kop met een vlekje?",["zilvermeeuw","visdief","scholekster"],"Alleen in de zomer is zijn kop bruin."]]},
  nwoud: {"n":"Geheimen van het bos","t":"Vier vogels die je eerder hoort dan ziet.","d":[["koekoek","m",-1,"Een vreemd ei","De vrouw legt haar ei in het nest van een andere vogel. Die broedt het uit en voert het jong.","Wie laat zijn jongen door een ander opvoeden?",["houtduif","havik","grotebontespecht"],"Ook een kleine karekiet voedt soms een koekoek op."],["zwartespecht","m",-1,"Huizen voor anderen","Elk jaar hakt hij een nieuw hol. In zijn oude holen trekken andere vogels en zoogdieren.","Wie hakt de grootste holen van het bos?",["boomklever","groenespecht","koekoek"],"Hij is de grootste specht van Europa."],["groenespecht","m",-1,"Wie lacht daar?","Hij roffelt bijna nooit. Zijn roep klinkt als een luide lach. Daarna zoekt hij mieren in het gras.","Welke specht zoekt zijn eten op de grond?",["zwartespecht","grotebontespecht","boomkruiper"],"Zijn tong is wel tien centimeter lang."],["vuurgoudhaan","m",-1,"Vuur op zijn kop","Hij weegt nog geen zeven gram. Als hij boos is of indruk wil maken, zet hij zijn oranje kruin op.","Wie heeft een witte wenkbrauw en een oranje kruin?",["goudhaan","winterkoning","fitis"],"Een goudhaan heeft geen witte wenkbrauw."]]},
  nheg: {"n":"Het leven in de heg","t":"Vier vogels die een heg niet kunnen missen.","d":[["nachtegaal","m",-1,"Zingen in het donker","De meeste vogels slapen als het nacht is. Een nachtegaal zonder vrouw zingt dan luid door.","Wie zingt ook midden in de nacht?",["ringmus","grasmus","kneu"],"Hij kent gemiddeld 190 verschillende liedjes."],["grasmus","m",-1,"Kies maar een nest","De man bouwt meerdere nesten. De vrouw bekijkt ze en kiest er een. Dat maken ze samen af.","Bij wie kiest de vrouw uit meerdere nesten?",["kneu","ringmus","nachtegaal"],"Zijn nest zit laag, vaak in een braamstruik of een heg."],["gekraagderoodstaart","m",-1,"Een staart die trilt","Hij zit bijna nooit helemaal stil. Zijn rode staart trilt, ook als hij rustig op een tak zit.","Wie heeft een rode staart die vaak trilt?",["roodborst","kneu","grasmus"],"Ook de vrouw en het jong hebben een rode staart."],["ringmus","m",-1,"Net een tweeling","Bij huismussen zie je zo wie de man is. Bij ringmussen lukt dat niet: man en vrouw zijn gelijk.","Bij welke mus zien man en vrouw er hetzelfde uit?",["huismus","vink","kneu"],"Kijk naar de zwarte vlek op zijn wang. Een huismus heeft die niet."]]},
  nwinter: {"n":"Bezoek uit het noorden","t":"Vier vogels die je vooral ziet als het koud is.","d":[["koperwiek","m",-1,"Stemmen in de nacht","In oktober vliegen grote groepen over Nederland, vaak in het donker. Je hoort ze dan roepen: een dun \"tsieh\".","Wie hoor je in oktober vaak in de nacht overvliegen?",["keep","grotelijster","pestvogel"],"Hij heeft een brede lichte wenkbrauw en een koperrode flank."],["pestvogel","m",-1,"Een rare naam","Lang geleden dachten mensen dat deze vogel de pest meebracht. Nu is iedereen juist blij als hij er is.","Welke vogel heeft een kuif en een gele staartpunt?",["kramsvogel","keep","koperwiek"],"Hij komt niet elke winter. Soms zijn er ineens heel veel."],["grotelijster","m",-1,"De bewaker","In de winter kiest hij een boom vol bessen. Andere vogels jaagt hij weg, zodat er genoeg overblijft.","Wie bewaakt een boom vol bessen?",["kramsvogel","koperwiek","zanglijster"],"Het liefst kiest hij een boom met maretak."],["keep","m",-1,"Op zoek naar nootjes","Kepen zijn dol op beukennootjes. Waar er veel liggen, kunnen duizenden vogels bij elkaar komen.","Wie is dol op beukennootjes en heeft een oranje borst?",["roodborst","kramsvogel","pestvogel"],"Zie je een groep vinken? Zoek dan naar een vogel met een witte stuit."]]},
  nblad: {"n":"Het leven in de boomtop","t":"Vier vogels die je hoog in de bomen vindt.","d":[["wielewaal","m",-1,"Felgeel en toch onzichtbaar","Hij heeft de kleur van een citroen, maar je ziet hem bijna nooit. Hij blijft hoog in de boom en je hoort alleen zijn fluit.","Welke gele vogel hoor je vaker dan je hem ziet?",["kruisbek","appelvink","groenling"],"In mei hoor je hem het meest. Hij is dan net terug uit Afrika."],["appelvink","m",-1,"De notenkraker","Een kersenpit is keihard. Deze vogel kraakt hem gewoon met zijn snavel. Hij drukt met wel 25 tot 40 kilo.","Wie kraakt kersenpitten met zijn snavel?",["vink","kruisbek","wielewaal"],"Hij heeft de dikste snavel van alle vinken in Nederland."],["kruisbek","m",-1,"Een scheve snavel","De punten van zijn snavel kruisen elkaar. Dat is geen foutje: zo wipt hij een dennenappel open.","Wie wipt dennenappels open met een scheve snavel?",["appelvink","goudvink","sijs"],"Een man is rood, een vrouw is groen."],["grauwevliegenvanger","m",-1,"Heen en weer","Hij zit rechtop op een tak en wacht. Komt er een vlieg langs, dan schiet hij eropaf. Daarna zit hij weer op zijn plek.","Wie jaagt steeds vanaf dezelfde tak?",["wielewaal","bontevliegenvanger","kruisbek"],"Let op de streepjes op zijn borst."]]},
  nakker: {"n":"Het leven op de akker","t":"Vier vogels die tussen het graan leven.","d":[["fazant","m",-1,"Een reiziger uit Azië","De fazant hoort hier eigenlijk niet. Waarschijnlijk namen de Romeinen hem mee. Nu leeft hij al eeuwen bij ons.","Welke vogel kwam waarschijnlijk met de Romeinen mee?",["patrijs","kwartel","houtduif"],"De man valt op door zijn rode wang en lange staart."],["patrijs","m",-1,"Een nest vol","Sommige nesten van deze vogel tellen wel twintig eieren. Ze liggen in een kuiltje op de grond, onder een heg of in hoog gras.","Wie kan wel twintig eieren in één nest leggen?",["kwartel","fazant","graspieper"],"De kuikens eten eerst alleen insecten."],["kwartel","m",-1,"De stem in het graan","Je loopt langs een korenveld en hoort \"kwik-me-dit\". De vogel zit vlakbij, maar je ziet hem niet. Hij blijft plat op de grond.","Wie roept \"kwik-me-dit\" vanuit het graan?",["patrijs","gelekwikstaart","fazant"],"Een kwartel vliegt pas op als het echt niet anders kan."],["graspieper","m",-1,"Zingend omlaag","Hij klimt zingend omhoog. Dan houdt hij zijn vleugels stijf en zweeft hij als een parachute terug naar het gras.","Wie zweeft zingend als een parachute naar beneden?",["gelekwikstaart","kwartel","wittekwikstaart"],"Zijn zang gaat aan het eind steeds sneller."]]},
  neend: {"n":"Het leven op de plas","t":"Vier eenden met elk een eigen truc.","d":[["smient","m",-1,"De eend die fluit","Op een koude avond hoor je hoog boven je \"piiew\". Het is een groep eenden. Ze landen samen in de wei om gras te eten.","Welke eend fluit en eet gras?",["tafeleend","krakeend","pijlstaart"],"Daarom heet hij ook wel fluiteend."],["krakeend","m",-1,"Eten van een ander","Een meerkoet duikt naar waterplanten. Net als hij boven komt, zwemt een eend erheen en pikt een hapje mee.","Wie pikt soms eten af van een meerkoet?",["smient","bergeend","tafeleend"],"Zo hoeft hij zelf niet te duiken."],["bergeend","m",-1,"Onder de grond","In de duinen loopt een grote bonte eend een konijnenhol in. Diep in de gang ligt het nest, warm en droog.","Wie broedt er in een konijnenhol?",["pijlstaart","smient","krakeend"],"De man houdt buiten de wacht."],["pijlstaart","m",-1,"Een hals als een rietje","Alle eenden steken hun kop onder water. Maar deze heeft een langere hals. Hij komt bij eten dat voor de rest te diep ligt.","Wie komt met zijn lange hals het diepst?",["krakeend","smient","tafeleend"],"Hij kan tot zo'n 30 centimeter diep komen."]]},
  ndubbel: {"n":"Het leven van dubbelgangers","t":"Vier vogels die je makkelijk verwart.","d":[["matkop","m",-1,"De kleine timmerman","In een nat bos vallen houtsnippers uit een dode berk. Een klein vogeltje met een zwarte pet hakt daar zijn eigen nest uit.","Wie hakt zijn nest zelf uit?",["glanskop","holenduif","boompieper"],"Een glanskop zoekt liever een gat dat er al is."],["holenduif","m",-1,"Een duif in een boom","Uit een holle boom komt een zacht \"hoe-roe\". Binnen liggen twee witte eieren. Man en vrouw broeden om de beurt.","Welke duif broedt in een holle boom?",["houtduif","turksetortel","roek"],"Soms kiest hij een konijnenhol."],["roek","m",-1,"Een dorp in de boomtoppen","Hoog in de kale bomen zitten tientallen nesten bij elkaar. Het is er een lawaai van jewelste. Een zwarte kraai zou dat nooit doen.","Wie broedt met tientallen paren bij elkaar?",["zwartekraai","matkop","holenduif"],"Je herkent hem aan de kale huid bij zijn snavel."],["boompieper","m",-1,"Van boom naar boom","Hij vliegt op uit een boom op de hei. Zingend zweeft hij weer omlaag, met zijn vleugels stijf gespreid.","Wie zweeft zingend omlaag vanuit een boom?",["graspieper","glanskop","roek"],"Een graspieper begint juist op de grond."]]},
  ngans: {"n":"Het leven van ganzen","t":"Vier ganzen met een bijzonder verhaal.","d":[["brandgans","m",-1,"De grote sprong","Hoog op een rots komen de kuikens uit het ei. Eten is er niet. Dus springen ze naar beneden, nog voor ze kunnen vliegen.","Welk kuiken springt van een rots naar beneden?",["kolgans","canadesegans","rotgans"],"Door hun dons en lage gewicht gaat dat meestal goed."],["kolgans","m",-1,"Een vlek met een naam","Rond de snavel van deze gans zit een witte vlek. Vroeger noemden mensen zo'n vlek een kol, ook bij paarden.","Welke gans heet naar de witte vlek op zijn kop?",["toendrarietgans","grauwegans","brandgans"],"Een jonge vogel heeft die vlek nog niet."],["rotgans","m",-1,"De roeper van het wad","Op het wad klinkt een rollend \"rrot-rrot\". Een groep kleine, donkere ganzen eet daar van het zeegras.","Welke gans heet naar zijn eigen roep?",["brandgans","kolgans","canadesegans"],"In de zomer is hij in het noorden van Siberië."],["canadesegans","m",-1,"Een cadeau voor de koning","Ruim vierhonderd jaar geleden kreeg de Franse koning een paar grote ganzen uit Noord-Amerika. Nu broeden ze ook in ons land.","Welke gans komt eigenlijk uit Noord-Amerika?",["kolgans","toendrarietgans","brandgans"],"Hij werd eerst als parkvogel gehouden."]]},
  nbeek: {"n":"Het leven langs beek en muur","t":"Vier vogels en hun bijzondere plek.","d":[["oeverzwaluw","m",-1,"Een huis van zand","In een steile oever zitten tientallen gaatjes naast elkaar. In elk gaatje verdwijnt een kleine bruine zwaluw. Hij groef het zelf.","Wie graaft een tunnel in de oever?",["huiszwaluw","boerenzwaluw","grotegelekwikstaart"],"Achter in de tunnel ligt zijn nest."],["zwarteroodstaart","m",-1,"Van berg naar stad","Vroeger woonde hij tussen de rotsen in de bergen. Nu zingt hij vanaf een dak in de stad. Zijn nest zit in een gat in de muur.","Wie ruilde de bergen voor de stad?",["gekraagderoodstaart","tuinfluiter","rietzanger"],"Luister naar het gekraak in zijn liedje."],["rietzanger","m",-1,"Zingen tot het lukt","Vroeg in het voorjaar zingt hij de hele dag door. Hij doet zelfs andere vogels na. Dan komt er een vrouwtje, en is het stil.","Wie stopt met zingen als hij een vrouwtje heeft?",["karekiet","tuinfluiter","zwarteroodstaart"],"Hij zingt dus om op te vallen, niet om anderen weg te jagen."],["grotegelekwikstaart","m",-1,"Dansen op een steen","Het water van de beek stroomt langs een steen. Daarop staat een geel vogeltje met een heel lange staart. De staart staat geen moment stil.","Wie broedt altijd bij stromend water?",["wittekwikstaart","gelekwikstaart","oeverzwaluw"],"In Nederland zie je hem het hele jaar."]]},
  nkust: {"n":"Het leven van meeuwen en sterns","t":"Vier vogels van zee, strand en plas.","d":[["grotestern","m",-1,"Een visje voor jou","Een man komt aanvliegen met een visje in zijn snavel. Hij eet het niet zelf op. Hij geeft het aan het vrouwtje naast hem.","Welke stern heeft een gele punt aan zijn snavel?",["visdief","zwartestern","stormmeeuw"],"Zo'n cadeau hoort bij de balts."],["zwartestern","m",-1,"Een drijvend nest","Midden op een plas ligt een nest op de waterplanten. Het wiebelt bij elke golf. Soms helpen mensen met een vlotje.","Wie broedt op drijvende waterplanten?",["visdief","grotestern","kokmeeuw"],"Zijn lievelingsplant heet krabbenscheer."],["grotemantelmeeuw","m",-1,"De piraat","Een vogel komt boven water met een vis. Hij krijgt geen kans om te eten. Een reusachtige meeuw pakt hem zijn vis af.","Wie is de grootste meeuw die er bestaat?",["kleinemantelmeeuw","zilvermeeuw","stormmeeuw"],"Hij wordt tot 79 centimeter lang."],["kleinemantelmeeuw","m",-1,"Zomer op het dak","In de lente landt er een meeuw met gele poten op een plat dak in de stad. Daar maakt hij zijn nest. In de herfst is hij weer weg.","Welke meeuw heeft gele poten en een donkergrijze rug?",["grotemantelmeeuw","zilvermeeuw","kokmeeuw"],"De meeste broeden nog steeds langs de kust."]]},
  nstrand: {"n":"Van riet tot strand","t":"Vier vogels tussen brandnetels, sloot en zee.","d":[["bosrietzanger","m",-1,"De meester van het nadoen","Het is juni en bijna donker. Tussen de brandnetels zingt één vogel. Toch lijkt het alsof er wel tien zitten.","Wie doet gemiddeld 75 andere vogels na?",["karekiet","tjiftjaf","fitis"],"Veel van die vogels wonen in Afrika."],["boomvalk","m",-1,"Eten in de lucht","Boven de plas vliegen libellen. Een slanke valk schiet voorbij en grijpt er een. Hij brengt zijn poot naar zijn snavel en vliegt gewoon door.","Welke valk heeft een roestrode broek?",["torenvalk","slechtvalk","sperwer"],"Zelfs een zwaluw is niet veilig voor hem."],["grotezilverreiger","m",-1,"Wit in de wei","Op een koude ochtend staat er iets wits aan de sloot. Het is zo groot als een blauwe reiger. Het beweegt niet. Dan prikt het ineens in het water.","Wie is dit?",["lepelaar","blauwereiger","ooievaar"],"In de winter zie je hem het vaakst."],["dwergstern","m",-1,"Eieren in het zand","Op een kale zandplaat ligt een ei. Je ziet het bijna niet, want het heeft de kleur van zand. Een kleine stern komt aanvliegen met een visje.","Welke stern heeft een wit voorhoofd en een gele snavel?",["visdief","grotestern","zwartestern"],"Blijf daarom altijd buiten de hekjes op het strand."]]},
  nijs: {"n":"Duikers in de kou","t":"Vier vogels die in de winter onder water verdwijnen.","d":[["nonnetje","m",-1,"Een masker op het ijs","Het vriest. Tussen de schotsen drijft een sneeuwwitte vogel met een zwart masker. Plons, weg is hij. Even later komt hij boven met een visje.","Wie draagt een zwart masker?",["brilduiker","topper","kuifeend"],"Het vrouwtje heeft een roodbruine kap."],["brilduiker","m",-1,"Muziek in de lucht","Je hoort een zacht gefluit boven de rivier. Het is geen lied. Het zijn de vleugels van een eend die voorbij vliegt.","Welke eend heeft een ronde witte vlek bij zijn snavel?",["topper","kuifeend","grotezaagbek"],"Zijn gele oog valt van ver op."],["grotezaagbek","v",-1,"Op moeders rug","De kuikens zijn net uit het ei. Het water is nog een eind weg. Hun moeder heeft een oplossing: klim maar op mijn rug.","Welke eend heeft een snavel met tandjes als een zaag?",["wildeeend","topper","slobeend"],"Ook het nonnetje heeft zulke tandjes."],["dodaars","m",-1,"De kleinste van allemaal","In de sloot dobbert een bolletje met een donzig achterste. Je knippert en hij is weg. Pas na een halve minuut komt hij weer boven.","Wie is de kleinste fuut van Europa?",["fuut","meerkoet","waterhoen"],"Hij kan langer dan een halve minuut onder water blijven."]]},
  ntrek: {"n":"Even bijtanken","t":"Vijf reizigers stoppen bij dezelfde plas.","d":[["regenwulp","m",-1,"Eind april","Boven het weiland klinkt een rollend gefluit. Een groep grote bruine vogels strijkt neer. Vanavond vliegen ze weer verder naar het noorden.","Wie heeft strepen op zijn kop en een kromme snavel?",["wulp","grutto","groenpootruiter"],"Een wulp heeft geen strepen op zijn kop."],["kleineplevier","m",-1,"Toneel op de bouwplaats","Een vogeltje sleept met zijn vleugel over het zand. Zielig? Nee hoor. Hij lokt een vos weg bij zijn nest en vliegt dan gewoon op.","Wie heeft een gele ring om zijn oog?",["bontbek","oeverloper","strandloper"],"De bontbekplevier lijkt op hem, maar mist die gele ring."],["witgat","m",-1,"Een witte flits","Uit een smalle sloot schiet een donkere vogel omhoog. Drie fluittonen, een helderwitte stuit, en weg is hij.","Welke steltloper broedt in een oud nest in een boom?",["oeverloper","tureluur","watersnip"],"Vaak is het een oud nest van een lijster."],["groenpootruiter","m",-1,"Rennen achter een visje","In het ondiepe water rent een grijze vogel zigzag heen en weer. Zijn snavel wijst iets omhoog. Hap, een visje.","Welke ruiter heeft groene poten?",["tureluur","grutto","kluut"],"De tureluur heeft oranjerode poten."]]},
  nmoeras: {"n":"Geluiden in het riet","t":"Je ziet niets, maar je hoort van alles.","d":[["roerdomp","m",-1,"Een misthoorn zonder schip","Het is nog bijna donker. Uit het riet klinkt een diep \"hoemp\". Er is geen haven in de buurt. Dit is een vogel.","Wie roept er als een misthoorn?",["blauwereiger","purperreiger","ooievaar"],"Op een stille nacht hoor je hem tot vijf kilometer ver."],["waterral","m",-1,"Een varken in het moeras?","Er gilt iets, vlak bij je voeten. Een biggetje? Dan stapt er een blauwgrijze vogel uit het riet, met een lange rode snavel.","Wie heeft een lange rode snavel en gestreepte flanken?",["waterhoen","meerkoet","watersnip"],"Zijn bijnaam is moerasvarken."],["snor","m",-1,"Wat zoemt daar?","Iemand lijkt een naaimachine aan te hebben gezet, midden in het rietveld. Boven in een stengel zit een bruin vogeltje met zijn snavel open.","Welke vogel is vernoemd naar zijn zoemende zang?",["karekiet","rietzanger","rietgors"],"Snor betekent hier: hij snort."],["groterekarekiet","m",-1,"De grote zanger","Karre-karre-kiet-kiet! Dit geluid is zo hard dat je het over de hele plas hoort. De zanger is bijna zo groot als een spreeuw.","Welke rietvogel heeft een stevige snavel en een duidelijke wenkbrauw?",["karekiet","bosrietzanger","snor"],"De kleine karekiet zingt ook zo, maar veel zachter."]]},
  njagers: {"n":"Schaduw over het veld","t":"Vijf jagers, en elk heeft zijn eigen truc.","d":[["zeearend","m",-1,"Een vliegende deur","Alle eenden stuiven tegelijk op. Boven de plas verschijnt een schaduw, zo breed als een deur. Rustig zeilt hij verder.","Wie heeft de bijnaam vliegende deur?",["buizerd","havik","visarend"],"Zijn vleugels zijn samen tot bijna tweeënhalve meter breed."],["wespendief","m",-1,"Lunch met een angel","Op het bospad graaft een roofvogel in de grond. Om hem heen zoemt het van de wespen. Hij graaft gewoon door.","Welke roofvogel eet vooral wespen?",["buizerd","sperwer","rodewouw"],"Veertjes als schubben beschermen zijn gezicht tegen steken."],["rodewouw","m",-1,"Kijk naar zijn staart","Hoog in de lucht draait een roestrode vogel een rondje. Hij stuurt met zijn staart, als een roer. Dan zie je de vork.","Welke roofvogel heeft een diep gevorkte staart?",["buizerd","torenvalk","blauwekiekendief"],"Een buizerd heeft een korte, ronde staart."],["velduil","m",-1,"Een uil bij daglicht","Het is drie uur in de middag. Laag boven het gras vliegt een uil heen en weer. Twee felgele ogen kijken je even aan.","Welke uil heeft gele ogen en heel korte oorpluimen?",["ransuil","bosuil","oehoe"],"De ransuil heeft oranje ogen en lange oorpluimen."]]},
  nzeewind: {"n":"Rennen voor de golven","t":"De zee trekt zich terug. De tafel is gedekt.","d":[["drieteenstrandloper","m",-1,"Wie is er bang voor water?","De golf trekt terug en een rijtje kleine vogels rent erachteraan. De golf komt terug. Rennen, de andere kant op!","Wie rent er met snelle pasjes langs de branding?",["strandloper","bontbek","scholekster"],"Hij pikt eten op uit het natte zand."],["steenloper","m",-1,"Wat ligt hieronder?","Op de pier klinkt getik. Een vogel met oranje poten duwt een steen om. Mis. Dan maar de volgende.","Wie keert stenen om?",["scholekster","tureluur","strandloper"],"Onder een steen zitten slakjes en kreeftjes."],["kanoet","m",-1,"Schelp en al","Een rode vogel vindt een schelpje in het slik. Hij kraakt het niet en pelt het niet. Hop, zo naar binnen.","Wie slikt schelpdieren heel door?",["scholekster","wulp","bontbek"],"Zijn sterke maag maalt de schelp fijn."],["goudplevier","m",-1,"Hoe snel is die vogel?","Ierland, 1951. Een jager schiet mis. Is dit de snelste vogel van Europa? Geen enkel boek weet het antwoord.","Door welke vogel ontstond het Guinness Book of Records?",["zilverplevier","kievit","slechtvalk"],"De jager was de baas van Guinness. Hij liet zelf een recordboek maken."]]},
  nbeuk: {"n":"Het geheim van het oude bos","t":"Loop zachtjes. Er ligt iemand te slapen.","d":[["fluiter","m",-1,"Wie draait daar een muntje?","Tik. Tik. Tik-tik-tiktiktik! Het klinkt alsof iemand een muntje op tafel laat ronddraaien. Maar er staat geen tafel in het bos.","Wie zingt als een draaiend muntje?",["fitis","tjiftjaf","boomkruiper"],"Hij zingt tussen het jonge blad van oude beuken."],["houtsnip","m",-1,"Een hoop bladeren met ogen","Je zet bijna je voet neer. Dan kijken twee grote zwarte ogen je aan, midden tussen de dode bladeren.","Wie kan helemaal om zich heen kijken?",["bosuil","watersnip","fazant"],"Zijn ogen zitten hoog en ver naar achteren op zijn kop."],["kleinebontespecht","m",-1,"Een mus die roffelt?","Hoog in een dunne tak roffelt iets. Je zoekt een grote specht. Je vindt een vogeltje dat bijna verdwijnt achter een blad.","Welke specht is maar zo groot als een mus?",["grotebontespecht","groenespecht","middelstebontespecht"],"Hij is de kleinste specht van Europa."],["raaf","m",-1,"Krok!","Een diepe stem rolt door het bos. Boven de toppen zeilt een grote zwarte vogel. Met een baard!","Welke zwarte vogel heeft een baard van lange keelveren?",["zwartekraai","roek","kauw"],"Een zwarte kraai is veel kleiner en heeft geen baard."]]},
  nkleur: {"n":"Gasten uit het zuiden","t":"Ze komen van ver en ze hebben rare gewoontes.","d":[["bijeneter","m",-1,"Eerst de angel eruit","Op een kale tak zit een vogel in alle kleuren. Hij heeft een bij gevangen. Tok, tok, tok, tegen de tak!","Wie slaat een bij tegen een tak tot de angel eruit is?",["ijsvogel","wespendief","boerenzwaluw"],"Hij eet ongeveer 250 bijen op een dag."],["draaihals","m",-1,"Is dat een slang?","Uit een gat in de boom klinkt gesis. Er kronkelt een nek heen en weer. Is het een slang? Nee, er zitten veren aan!","Welke vogel doet een slang na?",["boomkruiper","groenespecht","koekoek"],"Zo jaagt hij vijanden weg bij zijn nest."],["zomertortel","m",-1,"Een kat in de heg","Warme lucht, zoemende hommels. Ergens in de heg spint een kat. Toerrr, toerrr. Dan vliegt de kat weg.","Welke vogel spint als een kat?",["turksetortel","houtduif","holenduif"],"Hij wordt zeldzaam. Hoor je hem, dan heb je geluk."],["grauweklauwier","m",-1,"Wie hing die kever daar?","Aan een doorn hangt een dikke kever. Ernaast een sprinkhaan. Boven in de struik kijkt een vogel met een zwart masker toe.","Wie prikt zijn eten op een doorn?",["tapuit","sperwer","torenvalk"],"Het is zijn voorraadkast."]]},
  nnoordzee: {"n":"Ver weg van het strand","t":"Op open zee gelden andere regels.","d":[["janvangent","m",-1,"Een pijl uit de lucht","Dertig meter boven de golven vouwt een witte vogel zijn vleugels in. Hij valt. Sneller, sneller. Plons! Weg is hij.","Wie duikt met honderd kilometer per uur de zee in?",["aalscholver","visdief","zilvermeeuw"],"Zijn neusgaten zitten binnen in zijn snavel."],["eider","m",-1,"Mosselen zonder pan","Een eend duikt naar de bodem en komt boven met een mossel. Hij maakt hem niet open. Slik. Met schelp en al!","Wie kraakt mosselen in zijn maag?",["bergeend","scholekster","fuut"],"De stukjes schelp komen er vanzelf weer uit."],["zeekoet","m",-1,"De grote sprong","Een kuiken staat op de rand van een klif. Vliegen kan het nog niet. Beneden op zee roept zijn vader. Hop!","Welk kuiken springt van de klif voordat het kan vliegen?",["zilvermeeuw","eider","scholekster"],"Zijn vader zorgt op zee voor hem."],["drieteenmeeuw","m",-1,"Hij roept zijn naam","Op een steile klif is het een kabaal. Kitti-week! Kitti-week! Pas als de zon ondergaat wordt het stil.","Welke meeuw roept zijn eigen Engelse naam?",["kokmeeuw","stormmeeuw","grotemantelmeeuw"],"In het Engels heet hij kittiwake."]]},
  nstillehei: {"n":"Als de zon ondergaat","t":"Overdag is de hei stil. Wacht maar tot de avond.","d":[["nachtzwaluw","m",-1,"De tak met ogen","Je loopt langs een dode tak met een knobbel. De knobbel doet een oog open. Daarna begint hij te ratelen.","Wie ligt overdag als een stuk hout op een tak?",["bosuil","koekoek","houtsnip"],"Pas in de schemer gaat hij jagen op insecten."],["sprinkhaanzanger","m",-1,"Vissen op de hei?","Rrrrrrrrr. Iemand haalt een vislijn binnen. Minutenlang. Maar er is hier helemaal geen water!","Welke vogel klinkt als het molentje van een hengel?",["rietzanger","kleinekarekiet","fitis"],"Hij zingt 52 tonen per seconde."],["echtetapuit","m",-1,"De langste reis","Een vogeltje zo zwaar als een paar muntjes vertrekt uit Alaska. Over Siberië, over de woestijn, naar Afrika.","Wie vliegt van Alaska naar Afrika?",["tapuit","paapje","roodborst"],"Bijna 15.000 kilometer, en in de lente weer terug."],["klapekster","m",-1,"Slager op wacht","Boven in een kale struik zit een grijze vogel met een masker. Hij wacht. Beneden ritselt een muis.","Wie heet in het Latijn slager op wacht?",["torenvalk","sperwer","ekster"],"Zijn prooi hangt hij aan een doorn."]]},
  nmistplas: {"n":"Wie zit er in de mist?","t":"Je ziet bijna niets. Maar je hoort van alles.","d":[["wildezwaan","m",-1,"Een trompet in de mist","Hoep! Hoep! Er toetert iets over het water. Een trompet? Dan schuift er een lange, witte hals uit de mist.","Welke zwaan toetert als een trompet?",["knobbelzwaan","grauwegans","kraanvogel"],"De knobbelzwaan is veel stiller."],["kleinezwaan","m",-1,"Een snavel als vingerafdruk","Een onderzoeker kijkt door een telescoop en lacht. Ze kent deze zwaan nog van vorig jaar. Ze ziet het aan zijn snavel.","Bij wie is elke snavel anders?",["wildezwaan","krooneend","aalscholver"],"Sommige zwanen kregen zelfs een eigen naam."],["zomertaling","m",-1,"Wie kamt daar zijn haar?","Krrrrt. Krrrrt. Achter het riet gaat iemand met een nagel over een kam. Er zwemt een eend met een witte wenkbrauw voorbij.","Welke eend klinkt als een kam?",["wintertaling","slobeend","krakeend"],"In de winter zijn ze hier allemaal weg."],["geoordefuut","m",-1,"Vuur op het water","Twee rode ogen in de mist. Daarachter een waaier van goud. Plop, weg. Drie tellen later is hij er weer.","Wie heeft gouden veertjes achter zijn oog?",["fuut","dodaars","kuifeend"],"In de winter zijn die veertjes weg."]]},
  nmodder: {"n":"Een tankstation van modder","t":"Ze zijn op doorreis en ze hebben honger.","d":[["zwarteruiter","m",-1,"De ridder in het zwart","Tjoe-wiet! Er landt een zwarte vogel met witte stipjes, alsof het op hem gesneeuwd heeft. Hij komt uit het hoge noorden.","Wie draagt zwart met witte stipjes?",["tureluur","groenpootruiter","spreeuw"],"In de winter is hij juist lichtgrijs."],["bosruiter","m",-1,"Een nest uit de tweede hand","Een steltloper in een boom? Deze vond een oud nest van een kramsvogel. Zijn eieren pasten er precies in.","Wie leent soms het nest van een kramsvogel?",["witgat","oeverloper","watersnip"],"De witgat doet dat ook vaak, met het nest van een lijster."],["kleinestrandloper","j",-1,"Een muis op pootjes","Rent daar een muis over de modder? Nee, een vogeltje, niet groter dan een mus. Op zijn rug staat een witte V.","Wie is zo klein als een mus?",["krombek","strandloper","kanoet"],"Toch vliegt hij duizenden kilometers."],["strandplevier","m",-1,"Rennen, stoppen, pikken","Hij rent. Hij staat stil. Hij pikt. En weg is hij weer. Op het zand zie je hem pas als hij beweegt.","Bij wie is de band op de borst niet dicht?",["bontbek","kleineplevier","kievit"],"Er broeden er nog maar weinig in Nederland."]]},
  nbui: {"n":"De zeerover","t":"Donkere wolken, en iemand heeft honger.","d":[["noordsestern","m",-1,"Van pool naar pool","Een vogeltje van honderd gram duikt in zee. Straks vertrekt het. Eerst naar Antarctica, en daarna weer helemaal terug.","Welke vogel reist het verst van allemaal?",["visdief","grotestern","janvangent"],"Zo ziet hij elk jaar twee zomers."],["grotejager","m",-1,"Geef hier die vis!","Een grote vogel heeft net een vis gevangen. Dan hangt er iets aan zijn vleugel. Een bruine rover! Plons, daar gaat het eten.","Wie steelt vis van andere vogels?",["geelpootmeeuw","grotemantelmeeuw","zwartkopmeeuw"],"Hij durft zelfs een jan-van-gent aan."],["dwergmeeuw","m",-1,"De kleinste","Tussen de grote meeuwen danst een kleintje boven de golven. Het lijkt wel een vlinder met een zwarte kap.","Wat is de kleinste meeuw ter wereld?",["kokmeeuw","stormmeeuw","drieteenmeeuw"],"Let in de lucht op zijn donkere ondervleugels."],["geelpootmeeuw","m",-1,"Gele laarzen","Op de paal staat een zilvermeeuw. Toch? Kijk eens naar beneden. Hij heeft knalgele poten.","Welke meeuw heeft gele poten en een rode oogring?",["zilvermeeuw","grotemantelmeeuw","kokmeeuw"],"Een zilvermeeuw heeft roze poten."]]}
};
// Korte kenmerken uit de nagekeken soortteksten, en de naam in stukjes. Een ~ betekent: klopt ook bij andere soorten, dus nooit gebruiken als fout antwoord bij een ander.
function leesKort(tekst){return Object.fromEntries(tekst.trim().split('\n').map(r=>{const [id,k,n]=r.split(';');return [id,{k:k.split('|').map(x=>x.replace('~','')),e:k.split('|').filter(x=>x[0]!=='~'),n:n?n.split('-'):null}]}))}
const KORT=leesKort(`baardman;Zwarte baardstreep bij de man|Roept een metalig "ping"|~Lange, oranjebruine staart;baard-man
roodborst;Oranje gezicht en borst|~Blauwgrijze rand om het oranje|~Groot donker oog;rood-borst
koolmees;~Witte wang op een zwarte kop|~Zwarte streep over een gele buik|~Zingt twee tonen, steeds opnieuw;kool-mees
vink;Twee witte strepen op de vleugel|~Blauwgrijze kruin bij de man|~Witte randen aan de staart;vink
goudvink;Zwarte kap en een korte, dikke snavel|~Witte stuit|~Fluit zacht en wat droevig;goud-vink
putter;Rood gezicht met een witte wang|~Brede gele vleugelstreep|~Spitse, lichte snavel;put-ter
pimpelmees;Blauwe kruin|~Donkere streep door het oog|~Gele buik;pim-pel-mees
merel;Zwart met een oranjegele snavel|~Gele ring om het oog|~Vrouw en jong zijn bruin;me-rel
huismus;~Grijze kruin en zwarte bef bij de man|~Gestreepte rug|~Tjilpt, vaak in een groep;huis-mus
winterkoning;Klein en rond met een opgewipte staart|~Lichte wenkbrauw|~Zingt heel hard;win-ter-ko-ning
ijsvogel;Felblauwe rug en oranje borst|~Lange, spitse snavel|~Duikt naar vis;ijs-vo-gel
boomklever;~Zwarte oogstreep|~Blauwgrijze rug en oranje buik|Klimt ook met de kop omlaag;boom-kle-ver
staartmees;Klein bolletje met een heel lange staart|~Roze schouders|~Trekt rond in een groep;staart-mees
grotebontespecht;Zwart-wit met een rode onderbuik|~Grote, witte schoudervlek|~Roffelt op hout;gro-te -bon-te -specht
spreeuw;Donker met een paarse en groene glans|~Korte staart|~Doet andere geluiden na;spreeuw
gaai;Felblauwe vlek in de vleugel|~Zwarte snorstreep|~Witte stuit als hij wegvliegt;gaai
boomkruiper;~Bruin als schors|~Lange, kromme snavel|Klimt in een spiraal om de stam;boom-krui-per
zanglijster;~Donkere vlekjes op de borst|~Effen bruine rug|Slaat slakken kapot op een steen;zang-lijs-ter
groenling;~Dikke, bleke snavel|~Geel in de vleugel en de staart|Olijfgroen, ook van onderen;groen-ling
heggenmus;~Grijze kop en borst|~Zwarte strepen op de rug|~Dunne snavel;heg-gen-mus
ekster;Zwart-wit met een heel lange staart|~Blauwe en groene glans|~Droog, ratelend geluid;ek-ster
houtduif;Witte vlek in de hals|~Brede witte vleugelstreep|~Roze borst;hout-duif
turksetortel;Zwarte nekband op een licht lijf|~Rood oog, van ver zwart|"goe-GOE-goe" van het dak;turk-se tor-tel
kauw;Bijna wit oog|~Grijze nek|Roept "tsjak!";kauw
sijs;~Zwarte pet bij de man|~Gele vleugelstreep|Hangt ondersteboven aan elzenproppen;sijs
zwartekraai;Helemaal zwart, ook de snavel|Buigt bij elke "kraa"|~Meestal alleen of met zijn tweeën;zwar-te kraai
wildeeend;Zwarte krulveren boven de staart|~Groene kop met een witte ring|~Blauwe spiegel in de vleugel;wil-de eend
meerkoet;Witte bles en witte snavel|~Helemaal zwart|Rent over het water;meer-koet
waterhoen;Rode bles en een gele snavelpunt|~Wit streepje op de flank|~Lange groene tenen;wa-ter-hoen
fuut;Roodbruine kraag en een zwarte kuif|~Lange witte hals|~Spitse roze snavel;fuut
blauwereiger;Zwarte kuif op een witte kop|~Grijze vleugels|~Staat doodstil in het water;blau-we rei-ger
wittekwikstaart;Lange staart die steeds wipt|~Zwarte bef en een witte wang|~Rent over de grond;wit-te kwik-staart
boerenzwaluw;Lange, dunne staartpunten|~Steenrode keel|~Glanzend blauwe rug;boe-ren-zwa-luw
tjiftjaf;Zingt zijn eigen naam|~Donkere poten|~Vage, lichte wenkbrauw;tjif-tjaf
zwartkop;Pet tot aan het oog: zwart of roodbruin|~Effen grijs lijf|Roept "tak, tak";zwart-kop
goudhaan;Gele kruin met een zwarte rand|~Twee witte vleugelstrepen|~Heel klein en rond;goud-haan
grutto;Zwarte dwarsbandjes op de buik|~Oranjerode hals en borst|~Lange, rechte snavel;grut-to
kievit;~Lange, dunne kuif|Groene rug met een paarse glans|~Zwarte borst en een witte buik;kie-vit
tureluur;Oranjerode poten en een rode snavelbasis|~Bruin gevlekt|~Witte achterrand aan de vleugel;tu-re-luur
scholekster;Roept schel "te-piet, te-piet"|~Lange oranjerode snavel|~Roze poten;schol-ek-ster
wulp;Lange snavel die omlaag buigt|~Groot en bruin gestreept|~Roept aanzwellend "kuur-lie";wulp
blauwborst;Blauwe keel met een witte ster|~Roestrode vlakken in de staart|~Lichte streep boven het oog;blauw-borst
kiekendief;Zweeft laag, met de vleugels in een V|~Haaksnavel en een lichte kop|~Lange, gele poten;brui-ne kie-ken-dief
lepelaar;Snavel als een platte lepel|~Helemaal wit|~Kuif in de broedtijd;le-pe-laar
watersnip;Gele strepen over de rug|~Heel lange, rechte snavel|~Vliegt zigzaggend weg;wa-ter-snip
ooievaar;Rode snavel én lange rode poten|~Wit met zwarte vleugelveren|~Klepert met zijn snavel;ooi-e-vaar
kluut;Dunne snavel die omhoog krult|~Wit met zwarte banden op de vleugels|~Lange, blauwgrijze poten;kluut
rosse;In de zomer steenrood tot onder de staart|~Snavel wipt iets omhoog|~Gestreepte rug;ros-se grut-to
bontbek;Zwarte band over een witte borst|~Oranje snavel met een zwarte punt|~Rent, stopt en pikt;bont-bek-ple-vier
strandloper;In de zomer een zwarte vlek op de buik|~Snavel buigt iets omlaag|~Prikt aan één stuk door;bon-te strand-lo-per
visdief;Zwarte kap en een rode snavel met een zwarte punt|~Diep gevorkte staart|~Duikt naar vis;vis-dief
paapje;Brede, lichte wenkbrauw|~Abrikooskleurige borst|~Witte vlekken aan de staartbasis;paap-je
tapuit;Zwarte kop met een witte halsvlek|~Oranjerode borst|~Roept als twee tikkende steentjes;rood-borst-ta-puit
leeuwerik;Klein kuifje|~Gestreepte borst|~Zingt hoog in de lucht;veld-leeu-we-rik
geelgors;Felgele kop|~Roestrode stuit|~Witte randen aan de staart;geel-gors
kraanvogel;Grijs met een zwart-witte hals|~Hangende sierveren over de staart|~Schetterend trompetgeluid;kraan-vo-gel
kemphaan;In het voorjaar een enorme kraag|~Kleine kop op een lange hals|~Schubben op de rug;kemp-haan
slobeend;Snavel die langer is dan zijn kop|~Kastanjebruine flank|~Zeeft zijn eten uit het water;slob-eend
wintertaling;Kastanjebruine kop met een groene oogvlek|~Gele driehoek onder de staart|~De kleinste eend van Europa;win-ter-ta-ling
steltkluut;Heel lange, roze poten|~Rechte, naalddunne snavel|~Zwarte rug en een witte buik;stelt-kluut
casarca;Helemaal oranjebruin|~Lichte kop|~Smalle, zwarte halsring bij het mannetje;ca-sar-ca
buizerd;Lichte band over de borst|~Korte, brede staart|~Miauwt als een kat;bui-zerd
torenvalk;Roestbruine rug met zwarte vlekken|~Donker oog met een geel randje|~Hangt stil in de lucht;to-ren-valk
sperwer;Dwarse bandjes op de borst|~Lange, gebandeerde staart|~Geel of oranje oog;sper-wer
slechtvalk;Donkere kap met een baardstreep|~Leigrijze rug|~Het snelste dier ter wereld;slecht-valk
visarend;Witte buik en borst|~Donkere streep door het oog|~Duikt met zijn poten naar voren;vis-a-rend
kerkuil;Wit gezicht als een hart|~Goudbruine rug|~Krijst in plaats van oehoe te roepen;kerk-uil
bosuil;Ronde kop zonder oorpluimen|~Zwarte ogen|~Roept het bekende uilengeluid;bos-uil
steenuil;Klein, met een platte kop|~Gele ogen en witte wenkbrauwen|~Ook overdag te zien;steen-uil
ransuil;Lange oorpluimen|~Oranje ogen|~Slaapt in de winter in een groep;rans-uil
oehoe;De zwaarste uil van Europa|~Zware pluimen, oranje ogen|~Heet naar zijn eigen roep;oe-hoe
knobbelzwaan;Zwarte knobbel boven de snavel|~Helemaal wit|~Zijn vleugels zingen in de vlucht;knob-bel-zwaan
grauwegans;Dikke oranje of roze snavel|~Grijsbruin, met roze poten|~Vliegt in een V;grau-we gans
nijlgans;Bruine vlek om het oog|~Wit vlak in de vleugel|~Komt uit Afrika;nijl-gans
kuifeend;Lange kuif en een geel oog|~Zwart met witte flanken|~Duikt helemaal onder;kuif-eend
aalscholver;Zwart, met een haak aan de snavel|~Witte wang en een gele mondhoek|~Droogt zijn vleugels;aal-schol-ver
rietgors;Zwarte kop met een witte kraag|~Witte randen aan de staart|~Zingt boven op het riet;riet-gors
karekiet;Effen bruin met een witte keel|~Lange snavel|~Babbelt vanuit het riet;klei-ne ka-re-kiet
fitis;Gele wenkbrauw|~Lichte poten|~Liedje dat naar beneden loopt;fi-tis
kuifmees;Spitse, geschubde kuif|~Zwarte bef met een halsband|~Woont in het dennenbos;kuif-mees
zwartemees;Witte vlek in de nek|~Twee witte streepjes op de vleugel|~Zwarte kop, witte wangen;zwar-te mees
kokmeeuw;Chocoladebruine kop in de zomer|~Rode snavel en rode poten|~Donker vlekje achter het oog in de winter;kok-meeuw
zilvermeeuw;Gele snavel met een rode stip|~Zilvergrijze rug en roze poten|~Een jong is bruin;zil-ver-meeuw
gierzwaluw;Helemaal donker|~Lange sikkelvleugels|~Giert door de straat;gier-zwa-luw
huiszwaluw;Witte stuit|~Spierwit van onder|~Nest van modder onder de dakrand;huis-zwa-luw
parkiet;Helemaal groen met een rode snavel|~Lange staart|~Man met een halsband;hals-band-par-kiet
zwartespecht;Zo groot als een kraai|~Rode kruin en een lichte snavel|~Helemaal zwart;zwar-te specht
groenespecht;Groen met een rode kruin|~Zwart masker|~Zoekt mieren op de grond;groe-ne specht
koekoek;Grijs met een gestreepte buik|~Geel oog en een lange staart|~Roept zijn eigen naam;koe-koek
havik;Brede witte wenkbrauw|~Dunne streepjes op de borst|~Groot en sterk, met dikke poten;ha-vik
vuurgoudhaan;Witte wenkbrauw|~Zwarte oogstreep|~Vuuroranje kruin;vuur-goud-haan
ringmus;Kastanjebruine kruin|~Zwarte vlek op een witte wang|~Man en vrouw zijn gelijk;ring-mus
kneu;Rode borst en een rood voorhoofd|~Grijze kop, bruine rug|~Vrouw zonder rood;kneu
grasmus;Helderwitte keel|~Roestbruine vleugels|~Grijze kop bij de man;gras-mus
gekraagderoodstaart;Zwart gezicht, wit voorhoofd|~Oranje borst|~Rode staart die trilt;ge-kraag-de rood-staart
nachtegaal;Effen warmbruin|~Roodbruine staart|~Zingt luid, ook in de nacht;nach-te-gaal
kramsvogel;Grijze kop en stuit|~Roodbruine rug|~Goudgele borst met streepjes;krams-vo-gel
koperwiek;Brede lichte wenkbrauw|~Koperrode flank|~Kleine lijster;ko-per-wiek
grotelijster;Grootste lijster|~Ronde zwarte vlekken|~Grijsbruin, met een lichte buik;gro-te lijs-ter
pestvogel;Lange kuif|~Zwart masker|~Gele staartpunt;pest-vo-gel
keep;Oranje borst en schouder|~Witte stuit|~Zit vaak tussen vinken;keep
wielewaal;Heldergeel met zwarte vleugels|~Rode snavel|~Hoog in de bomen, vooral te horen;wie-le-waal
appelvink;Enorme snavel|~Grijze nek|~Korte staart met een witte punt;ap-pel-vink
kruisbek;Gekruiste snavelpunten|~Man rood, vrouw groen|~Zit in naaldbomen;kruis-bek
bontevliegenvanger;Zwart met wit|~Grote witte vleugelvlek|~Wit voorhoofd;bon-te vlie-gen-van-ger
grauwevliegenvanger;Grijsbruin, zonder wit op de vleugel|~Streepjes op kruin en borst|~Zit rechtop op een uitkijktak;grau-we vlie-gen-van-ger
fazant;Heel lange staart|~Man met groene kop en rode wang|~Rent liever dan hij vliegt;fa-zant
patrijs;Oranje gezicht|~Donker hoefijzer op de buik|~Rond en grijs;pa-trijs
kwartel;Heel klein en rond|~Lichte strepen op de rug|~Roept kwik-me-dit;kwar-tel
gelekwikstaart;Knalgele buik|~Witte wenkbrauw|~Wipt met zijn lange staart;ge-le kwik-staart
graspieper;Olijfbruin met streepjes|~Witte staartranden|~Zweeft zingend omlaag;gras-pie-per
smient;Geel voorhoofd|~Roze borst|~Fluit en eet gras;smient
tafeleend;Roodbruine kop|~Zwarte borst en grijs lijf|~Duikt naar zijn eten;ta-fel-eend
pijlstaart;Lange spitse staart|~Witte streep in de hals|~Slank met een lange nek;pijl-staart
krakeend;Wit vlak in de vleugel|~Zwarte achterkant|~Grijs van dichtbij vol golfjes;krak-eend
bergeend;Rode snavel|~Oranjebruine borstband|~Broedt in een konijnenhol;berg-eend
glanskop;Glanzend zwarte pet|~Kleine zwarte bef|~Effen bruine vleugel;glans-kop
matkop;Doffe zwarte pet|~Lichte baan in de vleugel|~Hakt zijn eigen nest;mat-kop
holenduif;Blauwgrijs zonder wit|~Groene glans in de hals|~Broedt in een hol;ho-len-duif
roek;Kale lichte snavelbasis|~Veren broek|~Broedt in een grote groep;roek
boompieper;Dikke strepen op de borst|~Dunne strepen op de flank|~Zweeft omlaag vanuit een boom;boom-pie-per
kolgans;Witte vlek rond de snavel|~Zwarte strepen op de buik|~Hoog en helder gegak;kol-gans
brandgans;Wit gezicht|~Zwarte hals en borst|~Blauwgrijze rug met strepen;brand-gans
rotgans;Klein en heel donker|~Wit vlekje in de hals|~Helderwitte achterkant;rot-gans
toendrarietgans;Oranje band op de snavel|~Donkere kop|~Loopt vaak op akkers;toen-dra-riet-gans
canadesegans;Heel groot|~Lange zwarte hals|~Witte band over de wang;gro-te Ca-na-de-se gans
oeverzwaluw;Bruine band over de borst|~Bruine rug zonder glans|~Graaft een tunnel in de oever;oe-ver-zwa-luw
zwarteroodstaart;Roestrode staart|~Donkere borst|~Zit op daken en muren;zwar-te rood-staart
tuinfluiter;Effen bruin|~Donker oog in een ronde kop|~Zingt snel en lang;tuin-flui-ter
rietzanger;Roomwitte wenkbrauw|~Gestreepte rug|~Haastig, krassend liedje;riet-zan-ger
grotegelekwikstaart;Heel lange staart|~Gele buik en grijze rug|~Altijd bij stromend water;gro-te ge-le kwik-staart
stormmeeuw;Donker oog in een ronde kop|~Geelgroene poten|~Geen rode stip op de snavel;storm-meeuw
kleinemantelmeeuw;Gele poten|~Leigrijze rug|~Vooral in de zomer;klei-ne man-tel-meeuw
grotemantelmeeuw;Heel groot|~Bijna zwarte rug|~Roze poten;gro-te man-tel-meeuw
grotestern;Zwarte snavel met een gele punt|~Ruige kuif|~Duikt in zee naar vis;gro-te stern
zwartestern;Zwarte kop en buik|~Grijze vleugels|~Broedt op drijvende planten;zwar-te stern
spotvogel;Lichtgeel van onderen|~Hoekige kop|~Doet andere vogels na;spot-vo-gel
bosrietzanger;Olijfbruin zonder strepen|~Lichte poten|~Zingt vol imitaties;bos-riet-zan-ger
boomvalk;Roestrode broek|~Donkere baardstreep|~Vangt libellen in de lucht;boom-valk
grotezilverreiger;Helemaal wit|~Lange, zwarte poten|~Meestal een gele snavel;gro-te zil-ver-rei-ger
dwergstern;Wit voorhoofd|~Gele snavel met een zwarte punt|~Broedt op kale strandjes;dwerg-stern
nonnetje;Zwart masker op een witte kop|~Witte kuif|~Vrouw met een roodbruine kap;non-ne-tje
grotezaagbek;Smalle rode snavel|~Donkergroene kop|~Lang, wit lijf;gro-te zaag-bek
brilduiker;Ronde witte vlek bij de snavel|~Geel oog|~Fluitende vleugels;bril-dui-ker
topper;Zwart, wit, zwart|~Grijze rug|~Duikt tot tien meter diep;top-per
dodaars;Klein en rond|~Kastanjebruine hals|~Donzig achterste;dod-aars
witgat;Donkere rug met witte stipjes|~Helderwitte stuit|~Broedt in een boom;wit-gat
oeverloper;Wit haakje voor de vleugel|~Vliegt laag over het water|~Bruin en wit;oe-ver-lo-per
groenpootruiter;Groene poten|~Snavel wijst iets omhoog|~Grijze rug;groen-poot-rui-ter
kleineplevier;Gele ring om het oog|~Zwarte borstband|~Broedt op kale grond;klei-ne ple-vier
regenwulp;Strepen op zijn kop|~Kromme snavel|~Hier alleen op doorreis;re-gen-wulp
roerdomp;Goudbruin met strepen|~Zwarte kruin|~Roept als een misthoorn;roer-domp
purperreiger;Roestbruine hals met zwarte strepen|~Heel slank|~Donkergrijze rug;pur-per-rei-ger
waterral;Lange rode snavel|~Zwart-wit gestreepte flanken|~Gilt als een varkentje;wa-ter-ral
snor;Zingt een lang gesnor|~Effen donkerbruin|~Brede staart;snor
groterekarekiet;Stevige snavel|~Duidelijke wenkbrauw|~Zingt hard en krassend;gro-te ka-re-kiet
zeearend;Reusachtig|~Grote gele snavel|~Korte witte staart;zee-a-rend
blauwekiekendief;Lichtgrijze man|~Bruine vrouw met een witte stuit|~Zoekt laag boven het veld;blau-we kie-ken-dief
wespendief;Slanke, grijze kop|~Geel oog|~Eet wespen;wes-pen-dief
rodewouw;Diep gevorkte staart|~Roestrood|~Lichtgrijze kop;ro-de wouw
velduil;Gele ogen in donkere vlekken|~Heel korte oorpluimen|~Jaagt ook overdag;veld-uil
steenloper;Korte oranje poten|~Donkere slab|~Keert stenen om;steen-lo-per
kanoet;Steenrood in de zomer|~Grijs in de winter|~In grote groepen op het wad;ka-noet
drieteenstrandloper;Bijna wit|~Zwarte poten|~Rent langs de golven;drie-teen-strand-lo-per
zilverplevier;Zilveren spikkels|~Zware zwarte snavel|~Zwarte oksel;zil-ver-ple-vier
goudplevier;Gouden spikkels|~Kleine zwarte snavel|~Vaak op akkers;goud-ple-vier
raaf;Reusachtig en zwart|~Baard onder de snavel|~Staart als een wig;raaf
houtsnip;Kleur van dood blad|~Dwarse banden op de kop|~Heel grote ogen;hout-snip
fluiter;Citroengele keel|~Sneeuwwitte buik|~Zingt als een draaiend muntje;flui-ter
kleinebontespecht;Klein als een mus|~Ladder op de rug|~Geen rood onder de staart;klei-ne bon-te specht
middelstebontespecht;Helemaal rode kruin|~Wit gezicht|~Roze onderbuik;mid-del-ste bon-te specht
bijeneter;Gele keel|~Turquoise buik|~Lange, kromme snavel;bij-en-e-ter
hop;Waaier op de kop|~Zwart-witte vleugels|~Lange, kromme snavel;hop
draaihals;Kleur van boomschors|~Donkere streep over de rug|~Draait met zijn nek;draai-hals
zomertortel;Schubpatroon op de vleugel|~Gestreept halsvlekje|~Spint als een kat;zo-mer-tor-tel
grauweklauwier;Zwart masker|~Roodbruine rug|~Kleine haaksnavel;grau-we klau-wier
eider;Lange, schuine kop|~Zwarte buik, witte rug|~Slikt hele mosselen;ei-der
janvangent;Gele kop|~Zwarte vleugelpunten|~Duikt als een pijl;jan-van-gent
zeekoet;Chocoladebruine rug|~Dunne, spitse snavel|~Witte buik;zee-koet
alk;Hoge, stompe snavel|~Wit streepje op de snavel|~Zwarte rug;alk
drieteenmeeuw;Zwarte poten|~Gele snavel|~Vleugelpunten als inkt;drie-teen-meeuw
echtetapuit;Zwart masker|~Grijze rug|~Witte staart met zwarte T;ta-puit
boomleeuwerik;Lichte wenkbrauw tot in de nek|~Zwart-wit vlekje aan de vleugel|~Zingt loe-loe-loe;boom-leeu-we-rik
nachtzwaluw;Kleur van dood hout|~Grote, donkere ogen|~Ratelt in de schemer;nacht-zwa-luw
klapekster;Parelgrijze rug|~Zwart masker|~Witte vlek in de vleugel;klap-ek-ster
sprinkhaanzanger;Olijfbruin met streepjes|~Vage wenkbrauw|~Snort als een hengel;sprink-haan-zan-ger
kleinezwaan;Klein geel vlak op de snavel|~Elke snavel is anders|~Alleen in de winter;klei-ne zwaan
wildezwaan;Groot geel vlak met een punt|~Lange, rechte hals|~Toetert als een trompet;wil-de zwaan
krooneend;Pluizige oranje kop|~Knalrode snavel|~Witte flank;kroon-eend
zomertaling;Brede, witte wenkbrauw|~Lange schouderveren|~Ratelt als een kam;zo-mer-ta-ling
geoordefuut;Gouden oorveertjes|~Vuurrood oog|~Zwarte hals;ge-oor-de fuut
zwarteruiter;Zwart met witte stipjes|~Rood onder aan de snavel|~Roept tjoe-wiet;zwar-te rui-ter
bosruiter;Witte spikkels op de rug|~Lange witte wenkbrauw|~Geelgroene poten;bos-rui-ter
krombek;Snavel met een mooie bocht|~Roestrood in de zomer|~Witte stuit in de lucht;krom-bek-strand-lo-per
kleinestrandloper;Zo klein als een mus|~Witte V op de rug|~Kort zwart snaveltje;klei-ne strand-lo-per
strandplevier;Open borstband|~Rossig petje|~Donkere poten;strand-ple-vier
zwartkopmeeuw;Pikzwarte kop|~Dikke rode snavel|~Witte vleugelpunten;zwart-kop-meeuw
dwergmeeuw;Kleinste meeuw ter wereld|~Dun, donker snaveltje|~Donkere ondervleugels;dwerg-meeuw
geelpootmeeuw;Knalgele poten|~Rode ring om het oog|~Zware lach;geel-poot-meeuw
noordsestern;Helemaal rode snavel|~Heel korte pootjes|~Vliegt naar Antarctica;noord-se stern
grotejager;Bruin en zwaar|~Haak aan de snavel|~Steelt vis van anderen;gro-te ja-ger`);
