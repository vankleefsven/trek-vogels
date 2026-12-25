// Uitleglessen: per dia een vogel, een kop, een tekst en een vraag met uitleg. d: [soort, kleed, kop, tekst, vraag, foute antwoorden, uitleg]
const GROEP={n1:'Weide en wad',n2:'Steltlopers',n3:'Water en riet',n4:'Zangers en een stern',e1:'Kleur en klauwen',e2:'Steppe en steeneik',e3:'Rotsen en ruige nesten',m1:'Kust en struiken',m2:'Stad en woestijn',s1:'Rond de lagune',s2:'Vissers en bouwers',s3:'Reuzen van de delta'};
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
 ['kiekendief','v','Schijn bedriegt','In West-Frankrijk draagt zo\'n 40% van de mannen een vrouwtjeskleed. Andere mannen vallen hen veel minder aan.','Welke roofvogel heeft in West-Frankrijk veel mannen in vrouwtjeskleed?',['grijzewouw','valegier','zeearend'],'Zo krijgt een bruine kiekendief minder ruzie met andere mannen.']]},
eu1:{n:'Onderweg',t:'Over records, afspraken en verdwalen.',d:[
 ['rosse','m','Elf dagen in de lucht','Een jonge rosse grutto vloog in 2022 non-stop van Alaska naar Tasmanië. Dat is zo\'n 13.560 kilometer.','Wie heeft het record van de langste vlucht zonder tussenlanding?',['kraanvogel','visdief','grutto'],'De rosse grutto vloog 13.560 kilometer in 11 dagen.'],
 ['grutto','m','Een afspraak in het voorjaar','Partners van de IJslandse grutto overwinteren apart. Toch zaten er gemiddeld maar drie dagen tussen hun aankomst.','Wiens partners overwinteren apart en komen toch bijna tegelijk terug?',['blauweekster','valegier','grotetrap'],'Bij IJslandse grutto\'s was het verschil gemiddeld drie dagen.'],
 ['kraanvogel','m','Winter tussen de eikels','Extremadura is hét winterverblijf voor kraanvogels in Spanje. Ze eten er eikels in de dehesa.','Wie overwintert massaal in Extremadura en eet daar eikels?',['bijeneter','scharrelaar','klauwier'],'Kraanvogels zoeken eikels tussen de steeneiken.'],
 ['klauwier','m','Te ver doorgevlogen','In het voorjaar schiet de roodkopklauwier geregeld door. Zo duikt hij bijna elk jaar in Groot-Brittannië op.','Wie vliegt in het voorjaar vaak te ver door, tot in Groot-Brittannië?',['blauweekster','grotetrap','valegier'],'Doorschieten op de voorjaarstrek is typisch voor de roodkopklauwier.']]},
eu2:{n:'Uitersten van Extremadura',t:'De zwaarste, de grootste en de viezigste.',d:[
 ['grotetrap','m','Zwaargewicht','Mannetjes wegen 5,8 tot 18 kilo. In Spanje wogen ze gemiddeld bijna 2,5 keer zoveel als de vrouwtjes.','Bij wie is het verschil in grootte tussen man en vrouw het grootst?',['kraanvogel','valegier','hop'],'Van alle vogels is het verschil bij de grote trap het grootst.'],
 ['valegier','m','Kijk naar de buren','De vale gier ziet waar andere gieren landen. Zo vindt hij een karkas.','Wie let op zijn soortgenoten om een karkas te vinden?',['grijzewouw','kraanvogel','scharrelaar'],'Vale gieren volgen elkaar naar voedsel.'],
 ['grijzewouw','m','Een roofvogel met uilenogen','Zijn ogen staan naar voren en zijn verenkleed is fluweelzacht, net als bij een uil.','Welke roofvogel heeft ogen die naar voren staan, net als een uil?',['valegier','kiekendief','zeearend'],'De grijze wouw heeft meer trekjes van een uil: ook zijn tenen staan twee aan twee.'],
 ['hop','m','Mooi maar vies','Broedende vrouwtjes ruiken naar rottend vlees. Jongen spuiten vanaf dag zes poep naar indringers.','Wiens jongen verdedigen zich met een straal poep?',['bijeneter','blauweekster','klauwier'],'Jonge hoppen richten vanaf zes dagen oud, en sissen erbij als een slang.']]},
mu1:{n:'Let op dat ene detail',t:'Eén kenmerk maakt het verschil.',d:[
 ['witkruin','m','De staart telt','Op een zwarte tapuit lijkt hij sterk. Bij de witkruintapuit is alleen het midden van de staart zwart. De zwarte tapuit heeft een omgekeerde zwarte T.','Bij wie is de staart wit met alleen een zwart midden?',['tapuit','diadeem','huisgors'],'Kijk bij de witkruintapuit altijd ook naar de staart, want jonge vogels missen de witte kruin.'],
 ['marmereend','m','Een eend zonder spiegel','De meeste eenden hebben een gekleurde vlek in de vleugel. De marmereend niet. Zijn vleugels ogen gewoon bleek.','Welke eend heeft geen gekleurde spiegel in de vleugel?',['wintertaling','slobeend','casarca'],'In vlucht oogt de marmereend bleek en zonder duidelijk patroon.'],
 ['casarca','m','Een ring die verdwijnt','Het mannetje draagt een smalle zwarte halsring. Na het broeden verliest hij die. In de winter komt hij terug.','Wie verliest na het broeden zijn zwarte halsring?',['marmereend','flamingo','heremiet'],'Een casarca zonder halsring kan dus nog steeds een man zijn.'],
 ['heremiet','m','Een ibis op het droge','De meeste ibissen waden. De heremietibis zoekt juist hagedissen en insecten op droog land.','Wie zoekt hagedissen op droog land in plaats van te waden?',['flamingo','lepelaar','kluut'],'Vrijwel alle echt wilde heremietibissen leven in Marokko.']]},
mu2:{n:'Thuis in Marokko',t:'Stadsmuren, bergen, zout water en woestijn.',d:[
 ['huisgors','m','Buurman in de muur','De huisgors nestelt in gaten in muren en gebouwen. In 2023 broedde hij voor het eerst in Europa, in Algeciras.','Wie nestelt in een gat in een huismuur?',['renvogel','flamingo','diadeem'],'De huisgors leeft dicht bij mensen.'],
 ['diadeem','m','De berg op en af','De diadeemroodstaart broedt alleen in Noordwest-Afrika. Vogels van hoog in de Atlas zakken in de winter naar beneden.','Welke kleine roodstaart broedt alleen in Noordwest-Afrika?',['huisgors','witkruin','buulbuul'],'Hij is met 12 centimeter ook de kleinste roodstaart.'],
 ['flamingo','m','Roze door het eten','De kleur komt uit carotenoïden in het voedsel. Ouders die jongen voeren worden bleker.','Wie wordt bleker als hij jongen voert?',['heremiet','casarca','marmereend'],'De roze kleurstof komt uit het voedsel van de flamingo.'],
 ['renvogel','m','Zijn naam zegt het','Cursorius cursor: cursor is Latijn voor hardloper. Hij rent achter insecten aan in open droog land.','Wiens wetenschappelijke naam betekent twee keer hardloper?',['tjagra','buulbuul','witkruin'],'De renvogel rent achter zijn prooi aan.']]},
su1:{n:'Slimme vissers',t:'Vier manieren om vis te vangen.',d:[
 ['zwartereiger','m','De paraplu','Hij vouwt zijn vleugels als een paraplu boven het water. Meestal duurt dat maar twee tot drie seconden.','Wie maakt met zijn vleugels een paraplu?',['hamerkop','zeearend','jacana'],'De schaduw lokt waarschijnlijk vissen.'],
 ['bonteijs','m','Eten in de lucht','Hij bidt boven het water, duikt en kan zijn vis al vliegend doorslikken. Een zitplek heeft hij niet nodig.','Welke ijsvogel kan zijn vis vliegend doorslikken?',['malachiet','sahel','tok'],'Zo kan de bonte ijsvogel boven groot open water jagen.'],
 ['pelikaan','m','Samen in een hoefijzer','Groepjes van zes tot acht pelikanen vormen een hoefijzer en vissen samen.','Wie vist in groepjes die een hoefijzer vormen?',['zwartereiger','zeearend','hamerkop'],'Samen drijven roze pelikanen de vis bijeen.'],
 ['zeearend','m','De dief','De Afrikaanse zeearend steelt vis van onder meer reigers, pelikanen en visarenden.','Wie steelt geregeld de vis van andere vogels?',['jacana','malachiet','sporenkievit'],'Zelfs andere zeearenden zijn niet veilig voor hem.']]},
su2:{n:'Wie zorgt voor de jongen?',t:'Vaders, metselaars en bouwvakkers.',d:[
 ['jacana','m','Vader doet alles','Alleen het mannetje zorgt voor de kuikens. Hij kan ze onder zijn vleugels meedragen.','Bij wie draagt de vader de kuikens onder zijn vleugels?',['pelikaan','sporenkievit','hamerkop'],'Bij de Afrikaanse jacana is het vrouwtje bijna twee keer zo zwaar en zorgt de man.'],
 ['tok','m','Ingemetseld','Het vrouwtje metselt zich wekenlang in een boomholte in. Daar ruit ze vaak ook haar vliegveren.','Wie metselt zich in tijdens het broeden?',['malachiet','sahel','bonteijs'],'Het vrouwtje van de westelijke roodsnaveltok zit weken achter een muurtje.'],
 ['hamerkop','m','Bouwvakker','Een paar bouwt drie tot vijf enorme nesten per jaar. Ook als ze niet broeden.','Wie bouwt elk jaar meerdere reusachtige nesten?',['zwartereiger','zeearend','jacana'],'Een nest kan uit zo\'n 10.000 takjes bestaan.'],
 ['sporenkievit','m','Bewapende ouder','In elke vleugel zit een kleine spoor. Die gebruikt hij soms om dieren bij zijn jongen weg te jagen.','Wie heeft sporen in zijn vleugels?',['tok','malachiet','pelikaan'],'De sporenkievit gebruikt ze soms tegen dieren die te dicht bij zijn jongen komen.']]}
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
bijeneter;Gele keel, turquoise buik|Verlengde middelste staartpennen|~Slanke, gebogen snavel;bij-en-e-ter
hop;Kuif als een waaier|Roept dof "hoep-hoep-hoep"|~Zwart-wit gebandeerde vleugels;
scharrelaar;~Kaneelbruine rug|~Vleugels die paarsblauw opvlammen|~Rechte staart;schar-re-laar
grijzewouw;Zwarte schoudervlek op grijs|~Dieprode ogen|~Bidt als een torenvalk;grij-ze -wouw
valegier;Donzige witte kop en kraag|~Reusachtig en zandbruin|~Korte staart;va-le -gier
grotetrap;Witte snorharen|~Roestbruine borst|~Zwaar, horizontaal lijf;gro-te -trap
kraanvogel;Sierveren hangen over de staart|~Rode kruinvlek|~Vliegt met gestrekte nek;kraan-vo-gel
blauweekster;~Zwarte kap, witte keel|~Hemelsblauwe vleugels|~Lange staart;
steltkluut;~Extreem lange roze poten|~Naalddunne, rechte snavel|~Zwart van boven, wit van onder;stelt-kluut
klauwier;~Kastanjerode kruin|~Breed zwart masker|~Witte schoudervlek;rood-kop-klau-wier
ooievaar;~Rode snavel en rode poten|~Wit met zwarte slagpennen|Klepperen met de snavel;ooi-e-vaar
monniksgier;Van ver bijna helemaal zwart|~Blauwgrijze huid in de hals|~Enorme, brede vleugels;mon-niks-gier
kuifkoekoek;~Grijze kuif, gelige keel|Witte stippen op een grijsbruine rug|~Heel lange staart;kuif-koe-koek
vorkstaart;Okergele keel met een smalle zwarte rand|~Diep gevorkte staart|~Vliegt als een zwaluw;vork-staart-ple-vier
rotslijster;Helemaal dof blauw|~Donkere vleugels|~Zit op rotsen;blau-we -rots-lijs-ter
heremiet;~Kale rode kop|Warrige nekkraag|~Kromme snavel;he-re-miet-i-bis
marmereend;Zandkleurig met crème vlekken|~Donkere vlek rond het oog|~Klein kuifje in de nek;mar-mer-eend
flamingo;Geknikte snavel|Bleekroze met felroze vleugels|~Extreem lange hals en poten;
diadeem;~Brede witte streep boven elk oog|~Witte vleugelvlek|~Vuuroranje onderkant;dia-deem-rood-staart
tjagra;Zwarte kruin boven een crème wenkbrauw|~Roestrode vleugels|~Kruipt laag door struiken;zwart-kruin-tja-gra
buulbuul;~Egaal grijsbruin|~Donkere, licht kuivende kop|~Witte onderstaart;grau-we -buul-buul
casarca;Helemaal vuuroranje|Smalle zwarte halsring in de broedtijd|~Groot en gansachtig;ca-sar-ca
huisgors;Grijze, fijn gestreepte kop|Kegelsnavel met geel|~Ongestreepte borst;huis-gors
witkruin;Witte kruin op een zwart lijf|~Witte stuit en onderstaart|~Zwarte borst en buik;wit-kruin-ta-puit
renvogel;Zwart-witte streep achter het oog|~Zandkleurig|~Geen borstband;ren-vo-gel
jacana;Gigantische tenen|Lichtblauw voorhoofdsschild|Loopt over drijvende bladeren;
pelikaan;Gele keelzak|~Enorme snavel|~Kort op de poten;ro-ze -pe-li-kaan
bonteijs;~Zwart-wit met een kuif|~Druk, schril gekwetter|~Veel groter dan de malachietijsvogel;bon-te -ijs-vo-gel
sahel;Roept hard en schor "gaaark"|~Wit voorhoofd|~Lange, dunne staartpennen;sa-hel-schar-re-laar
sporenkievit;Roept "did-he-do-it"|~Helderwitte wangen|~Zandbruine rug;spo-ren-kie-vit
hamerkop;Snavel en kuif vormen samen een hamer|~Egaal bruin|~Zware, rechte snavel;ha-mer-kop
malachiet;Ultramarijn boven, oranje onder|Turquoise kuifje|~Rode snavel;ma-la-chiet-ijs-vo-gel
zwartereiger;Maakt een paraplu van zijn vleugels|~Gele tenen onder zwarte poten|~Rechte dolksnavel;zwar-te -rei-ger
tok;Zware rode, gebogen snavel|~Wit-zwart gevlekt|~Lange staart, geen waaierkuif;
zeearend;Jodelt met zijn kop achterover|~Sneeuwwitte kop en borst|~Kastanjebruine buik;
visarend;Witte kop met een donkere streep door het oog|~Helderwitte buik|~Duikt met zijn poten naar voren;vis-a-rend
kroonkraan;Kroon van gouden veren|Rood-witte wang|~Veel wit in de vleugel;zwar-te -kroon-kraan
slangenhals;Zwemt met alleen kop en hals boven water|~Smalle witte streep langs de hals|~Dunne, spitse snavel;
goliath;~Reusachtig|~Kastanjebruine kop en hals|~Leigrijze rug;reu-zen-rei-ger
nimmerzat;Kaal rood gezicht en een gele snavel|~Roze waas in de broedtijd|~Zwarte staart;`);
