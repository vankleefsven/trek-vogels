// Uitleglessen: per dia een vogel, een kop, een tekst en een vraag met uitleg. d: [soort, kleed, kop, tekst, vraag, foute antwoorden, uitleg]
const GROEP={n1:'Weide en wad',n2:'Steltlopers',n3:'Water en riet',n4:'Zangers en een stern',n5:'Grote vliegers en gasten'};
const UITLEG={
nu1:{n:'De snavel verklapt het menu',t:'Kijk eerst naar de snavel, dan weet je hoe hij eet.',d:[
 ['slobeend','m','Een zeef','Langs de brede snavel zitten fijne lamellen. Daarmee zeeft hij plankton en zaadjes uit het water.','Wie zeeft zijn eten uit het water?',['kievit','visdief','wulp'],'De slobeend heeft fijne lamellen langs zijn snavel.'],
 ['kluut','m','Een zeis','De kluut maait met zijn snavel zijwaarts door het water. Zijn prooi vindt hij op de tast.','Wie maait met zijn snavel zijwaarts door het water?',['bontbek','scholekster','watersnip'],'De omhoog gebogen snavel van de kluut werkt als een zeis.'],
 ['strandloper','m','Een naaimachine','In de snavelpunt zitten veel zenuwuiteinden. Zo voelt hij prooien in de modder, terwijl hij in hoog tempo prikt.','Wie prikt als een naaimachine langs de vloedlijn?',['kievit','visdief','lepelaar'],'De bonte strandloper voelt zijn prooi met de snavelpunt.'],
 ['scholekster','m','Gereedschap dat slijt','Schelpenhakkers krijgen een stompe punt, wormeneters een spitse. Dat komt vooral door slijtage.','Bij wie past de snavelpunt zich aan het menu aan?',['kievit','bontbek','slobeend'],'Aan de snavelpunt van een scholekster kun je zien wat hij vooral eet.']]},
nu2:{n:'Man, vrouw of jong?',t:'Het mannetje ken je. Nu de rest van de familie.',d:[
 ['grutto','v','Groter en fletser','Het vrouwtje van de grutto is iets groter en minder rood. Haar snavel is 12 tot 15% langer dan die van het mannetje.','Bij wie heeft het vrouwtje een duidelijk langere snavel dan het mannetje?',['kievit','slobeend','blauwborst'],'Bij de grutto scheelt het 12 tot 15%.'],
 ['slobeend','v','Een woerd in vermomming','Na de broedtijd lijkt de woerd op een vrouwtje. Dat heet eclipskleed. Zijn lichtblauwe voorvleugel houdt hij.','Wiens woerd lijkt in eclips op het vrouwtje, maar houdt een lichtblauwe voorvleugel?',['wintertaling','kemphaan','scholekster'],'Die lichtblauwe voorvleugel verraadt de slobeend.'],
 ['kemphaan','m','Drie soorten mannen','Er zijn territoriale mannen, satellieten met een lichte kraag en mannen die eruitzien als een vrouwtje. Dat ligt erfelijk vast.','Welke soort heeft drie erfelijke typen mannen?',['watersnip','paapje','wulp'],'De kemphaan heeft territoriale mannen, satellieten en faren.'],
 ['kiekendief','v','Schijn bedriegt','In West-Frankrijk draagt zo\'n 40% van de mannen een vrouwtjeskleed. Andere mannen vallen hen veel minder aan.','Welke vogel heeft in West-Frankrijk veel mannen in vrouwtjeskleed?',['visarend','paapje','blauwborst'],'Zo krijgt een bruine kiekendief minder ruzie met andere mannen.']]}
};
// Korte kenmerken uit de nagekeken soortteksten, en de naam in stukjes. Een ~ betekent: klopt ook bij andere soorten, dus nooit gebruiken als fout antwoord bij een ander.
function leesKort(tekst){return Object.fromEntries(tekst.trim().split('\n').map(r=>{const [id,k,n]=r.split(';');return [id,{k:k.split('|').map(x=>x.replace('~','')),e:k.split('|').filter(x=>x[0]!=='~'),n:n?n.split('-'):null}]}))}
const KORT=leesKort(`grutto;Zwarte dwarsbandjes op de buik|~Zwarte staartband|~Lange, rechte snavel;grut-to
rosse;Steenrood tot onder de staart|~Snavel licht omhoog|~Kortere poten dan de grutto;ros-se -grut-to
tureluur;~Fel oranjerode poten|~Witte achterrand aan de vleugel|~Rode snavelbasis;tu-re-luur
kemphaan;Enorme kraag in het voorjaar|Oorpluimen in het voorjaar|~Geschubde rug;kemp-haan
kievit;~Lange, dunne kuif|~Groen-paarse glans op de rug|~Diepzwarte borst en keel;kie-vit
wulp;Roept aanzwellend "kuur-lie"|~Lange snavel, omlaag gebogen|~Groot en bruingestreept;
scholekster;Roept schel "te-piet, te-piet"|~Lange oranjerode snavel|~Roze poten;schol-ek-ster
watersnip;Gele lengtestrepen op de rug|~Gestreepte kop|~Zeer lange, rechte snavel;wa-ter-snip
kluut;~Dunne snavel die omhoog krult|~Blauwgrijze poten|~Zwarte kap op een wit lijf;
bontbek;~Zwarte borstband|~Oranje snavel met zwarte punt|~Oranje poten;bont-bek-ple-vier
strandloper;Zwarte buikvlek in de zomer|~Roestbruine rug in de zomer|~Prikt onafgebroken;bon-te -strand-lo-per
slobeend;Snavel langer dan de kop, en heel breed|~Kastanjebruine flank|~Groene kop;slob-eend
wintertaling;Groene oogvlek op een bruine kop|Geel driehoekje onder de staart|~Klein, smal snaveltje;win-ter-ta-ling
lepelaar;Snavel als een platte lepel|~Gele snavelpunt|~Zwarte poten;le-pe-laar
kiekendief;Grijs, zwart en bruin op de vleugel|~Zweeft laag, vleugels in een V|~Lichte kop;brui-ne -kie-ken-dief
blauwborst;Staalblauwe keel met witte ster|Zwarte en roestrode band onder de keel|~Roestrood aan de staartbasis;blauw-borst
baardman;Zwarte baardstreep bij de man|Roept een metalig "ping"|~Lange, oranjebruine staart;baard-man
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
paapje;~Brede witte wenkbrauw|~Wit aan de staartbasis|~Abrikooskleurige borst;paap-je
tapuit;~Witte halsvlek|~Zwarte kop, oranjerode borst|~Klinkt als twee tikkende steentjes;rood-borst-ta-puit
leeuwerik;Zingt minutenlang, hoog in de lucht|~Klein kuifje|~Witte buitenstaart in vlucht;veld-leeu-we-rik
visdief;~Zwarte kap, oranjerode snavel|~Gevorkte staart|~Duikt in het water;vis-dief
kraanvogel;Sierveren hangen over de staart|~Rode kruinvlek|~Vliegt met gestrekte nek;kraan-vo-gel
steltkluut;~Extreem lange roze poten|~Naalddunne, rechte snavel|~Zwart van boven, wit van onder;stelt-kluut
ooievaar;~Rode snavel en rode poten|~Wit met zwarte slagpennen|Klepperen met de snavel;ooi-e-vaar
casarca;Helemaal vuuroranje|Smalle zwarte halsring in de broedtijd|~Groot en gansachtig;ca-sar-ca
visarend;Witte kop met een donkere streep door het oog|~Helderwitte buik|~Duikt met zijn poten naar voren;vis-a-rend`);
