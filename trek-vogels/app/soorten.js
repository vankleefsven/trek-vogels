// Elke vogel die je in Nederland op je lijst kunt zetten, vaakst gemeld eerst. Gemaakt met gereedschap/soortenlijst/maak.py.
// naam | wetenschappelijke naam | 0 gewoon, 1 zeldzaam, 2 ontsnapt of verwilderd, 3 ondersoort of vorm | ook bekend als, gescheiden door komma
const SOORTEN = `Scholekster|Haematopus ostralegus|0
Buizerd|Buteo buteo|0
Kleine mantelmeeuw|Larus fuscus|0
Baltische mantelmeeuw|Larus fuscus fuscus|3
Koolmees|Parus major|0
Merel|Turdus merula|0
Tjiftjaf|Phylloscopus collybita|0
Siberische tjiftjaf|Phylloscopus collybita tristis|3
Pimpelmees|Cyanistes caeruleus|0
Grote zilverreiger|Ardea alba|0
Wilde eend|Anas platyrhynchos|0
Soepeend|Anas platyrhynchos domesticus|3|parkeend,tamme eend
Blauwe reiger|Ardea cinerea|0
Vink|Fringilla coelebs|0
Meerkoet|Fulica atra|0
Roodborst|Erithacus rubecula|0|roodborstje
Zwarte kraai|Corvus corone|0
Grauwe gans|Anser anser|0
Soepgans|Anser anser domesticus|3|boerengans,tamme gans
Houtduif|Columba palumbus|0|bosduif
Stadsduif|Columba livia domestica|3|huisduif,postduif
Ekster|Pica pica|0
Kokmeeuw|Chroicocephalus ridibundus|0|kapmeeuw
Torenvalk|Falco tinnunculus|0
Zilvermeeuw|Larus argentatus|0
Kuifeend|Aythya fuligula|0
Knobbelzwaan|Cygnus olor|0
Kievit|Vanellus vanellus|0
Spreeuw|Sturnus vulgaris|0
Grote bonte specht|Dendrocopos major|0
Krakeend|Mareca strepera|0
Fuut|Podiceps cristatus|0
Aalscholver|Phalacrocorax carbo|0
Kauw|Coloeus monedula|0|kauwtje
Huismus|Passer domesticus|0
Roodborsttapuit|Saxicola rubicola|0
Winterkoning|Troglodytes troglodytes|0|winterkoninkje
Zwartkop|Sylvia atricapilla|0
Lepelaar|Platalea leucorodia|0
Zanglijster|Turdus philomelos|0
Gaai|Garrulus glandarius|0|vlaamse gaai
Waterhoen|Gallinula chloropus|0
Boomkruiper|Certhia brachydactyla|0
Graspieper|Anthus pratensis|0
Ooievaar|Ciconia ciconia|0
Putter|Carduelis carduelis|0|distelvink
Nijlgans|Alopochen aegyptiaca|0
Tureluur|Tringa totanus|0
Rietgors|Emberiza schoeniclus|0
Bergeend|Tadorna tadorna|0
Staartmees|Aegithalos caudatus|0
Witkopstaartmees|Aegithalos caudatus caudatus|3
Heggenmus|Prunella modularis|0
IJsvogel|Alcedo atthis|0
Witte kwikstaart|Motacilla alba|0
Rouwkwikstaart|Motacilla alba yarrellii|3
Grutto|Limosa limosa|0
IJslandse grutto|Limosa limosa islandica|3
Slobeend|Spatula clypeata|0
Wintertaling|Anas crecca|0
Bruine kiekendief|Circus aeruginosus|0
Kleine karekiet|Acrocephalus scirpaceus|0
Turkse tortel|Streptopelia decaocto|0
Wulp|Numenius arquata|0
Boerenzwaluw|Hirundo rustica|0
Boomklever|Sitta europaea|0
Smient|Mareca penelope|0
Fazant|Phasianus colchicus|0
Brandgans|Branta leucopsis|0
Grote Canadese gans|Branta canadensis|0|canadese gans
Dodaars|Tachybaptus ruficollis|0
Kluut|Recurvirostra avosetta|0
Grasmus|Curruca communis|0
Kneu|Linaria cannabina|0|kneutje
Groenling|Chloris chloris|0
Rietzanger|Acrocephalus schoenobaenus|0
Fitis|Phylloscopus trochilus|0
Veldleeuwerik|Alauda arvensis|0
Tafeleend|Aythya ferina|0
Koekoek|Cuculus canorus|0
Gierzwaluw|Apus apus|0
Visdief|Sterna hirundo|0
Blauwborst|Luscinia svecica|0
Roodsterblauwborst|Luscinia svecica svecica|3
Kemphaan|Calidris pugnax|0
Goudhaan|Regulus regulus|0|goudhaantje
Watersnip|Gallinago gallinago|0
Geelgors|Emberiza citrinella|0
Holenduif|Columba oenas|0
Kolgans|Anser albifrons|0
Groenlandse kolgans|Anser albifrons flavirostris|3
Sperwer|Accipiter nisus|0
Kleine zilverreiger|Egretta garzetta|0
Tapuit|Oenanthe oenanthe|0
Groenlandse tapuit|Oenanthe oenanthe leucorhoa|3
Grote zaagbek|Mergus merganser|0
Tuinfluiter|Sylvia borin|0
Stormmeeuw|Larus canus|0
Brilduiker|Bucephala clangula|0
Slechtvalk|Falco peregrinus|0
Groene specht|Picus viridis|0
Rotgans|Branta bernicla|0
Witbuikrotgans|Branta bernicla hrota|3
Zwarte rotgans|Branta bernicla nigricans|3
Steenloper|Arenaria interpres|0
Bontbekplevier|Charadrius hiaticula|0
Pijlstaart|Anas acuta|0|pijlstaarteend
Koperwiek|Turdus iliacus|0
Steenuil|Athene noctua|0
Oeverloper|Actitis hypoleucos|0
Boompieper|Anthus trivialis|0
Zeearend|Haliaeetus albicilla|0
Gekraagde roodstaart|Phoenicurus phoenicurus|0
Cetti's zanger|Cettia cetti|0
Zwarte specht|Dryocopus martius|0
Nonnetje|Mergellus albellus|0
Waterral|Rallus aquaticus|0
Oeverzwaluw|Riparia riparia|0
Eider|Somateria mollissima|0|eidereend
Goudvink|Pyrrhula pyrrhula|0
Noordse goudvink|Pyrrhula pyrrhula pyrrhula|3
Ringmus|Passer montanus|0
Witgat|Tringa ochropus|0
Zomertaling|Spatula querquedula|0
Baardman|Panurus biarmicus|0|baardmannetje
Vuurgoudhaan|Regulus ignicapilla|0|vuurgoudhaantje
Boomleeuwerik|Lullula arborea|0
Patrijs|Perdix perdix|0
Sijs|Spinus spinus|0
Kuifmees|Lophophanes cristatus|0
Bonte vliegenvanger|Ficedula hypoleuca|0
Middelste zaagbek|Mergus serrator|0
Halsbandparkiet|Psittacula krameri|0
Zwarte roodstaart|Phoenicurus ochruros|0
Nachtegaal|Luscinia megarhynchos|0
Kramsvogel|Turdus pilaris|0
Grote lijster|Turdus viscivorus|0
Zwartkopmeeuw|Ichthyaetus melanocephalus|0
Geoorde fuut|Podiceps nigricollis|0
Bonte strandloper|Calidris alpina|0
Kraanvogel|Grus grus|0
Appelvink|Coccothraustes coccothraustes|0
Huiszwaluw|Delichon urbicum|0
Zeekoet|Uria aalge|0
Gele kwikstaart|Motacilla flava|0
Engelse kwikstaart|Motacilla flava flavissima|3
Noordse kwikstaart|Motacilla flava thunbergi|3
Balkankwikstaart|Motacilla flava feldegg|3
Italiaanse kwikstaart|Motacilla flava cinereocapilla|3
Keep|Fringilla montifringilla|0
Blauwe kiekendief|Circus cyaneus|0
Klapekster|Lanius excubitor|0
Grote gele kwikstaart|Motacilla cinerea|0
Goudplevier|Pluvialis apricaria|0
Boomvalk|Falco subbuteo|0
Krooneend|Netta rufina|0
Ransuil|Asio otus|0
Grauwe klauwier|Lanius collurio|0
Rosse grutto|Limosa lapponica|0
Grote stern|Thalasseus sandvicensis|0
Kerkuil|Tyto alba|0
Roerdomp|Botaurus stellaris|0
Casarca|Tadorna ferruginea|0
Steltkluut|Himantopus himantopus|0
Groenpootruiter|Tringa nebularia|0
Visarend|Pandion haliaetus|0
Middelste bonte specht|Dendrocoptes medius|0
Grauwe vliegenvanger|Muscicapa striata|0
Roek|Corvus frugilegus|0
Purperreiger|Ardea purpurea|0
Kleine zwaan|Cygnus bewickii|0
Paapje|Saxicola rubetra|0
Paarse strandloper|Calidris maritima|0
Grote mantelmeeuw|Larus marinus|0
Koereiger|Ardea ibis|0
Drieteenstrandloper|Calidris alba|0
Zwarte stern|Chlidonias niger|0
Rotsduif|Columba livia|0
Zwarte zee-eend|Melanitta nigra|0
Roodkeelduiker|Gavia stellata|0
Jan-van-gent|Morus bassanus|0
Bosuil|Strix aluco|0
Wilde zwaan|Cygnus cygnus|0
Oeverpieper|Anthus petrosus|0
Wielewaal|Oriolus oriolus|0
Regenwulp|Numenius phaeopus|0
Braamsluiper|Curruca curruca|0
Pontische meeuw|Larus cachinnans|0
Spotvogel|Hippolais icterina|0
Bosrietzanger|Acrocephalus palustris|0
Raaf|Corvus corax|0
Kleine bonte specht|Dryobates minor|0
Zwarte zwaan|Cygnus atratus|0
Waterpieper|Anthus spinoletta|0
Zilverplevier|Pluvialis squatarola|0
Wespendief|Pernis apivorus|0
Rode wouw|Milvus milvus|0
Sneeuwgors|Plectrophenax nivalis|0
Bladkoning|Phylloscopus inornatus|0
Drieteenmeeuw|Rissa tridactyla|0
Beflijster|Turdus torquatus|0
Roodhalsgans|Branta ruficollis|0
Grote barmsijs|Acanthis flammea|0
Ruigpootbuizerd|Buteo lagopus|0
Krombekstrandloper|Calidris ferruginea|0
Reuzenstern|Hydroprogne caspia|0
Sprinkhaanzanger|Locustella naevia|0
Toendrarietgans|Anser serrirostris|0
Zomertortel|Streptopelia turtur|0
Zwarte ruiter|Tringa erythropus|0
Velduil|Asio flammeus|0
Pestvogel|Bombycilla garrulus|0
Bosruiter|Tringa glareola|0
Mandarijneend|Aix galericulata|0
Zwarte mees|Periparus ater|0
IJseend|Clangula hyemalis|0
Roodhalsfuut|Podiceps grisegena|0
Grauwe kiekendief|Circus pygargus|0
Kuifaalscholver|Gulosus aristotelis|1
Kwartel|Coturnix coturnix|0
Grauwe franjepoot|Phalaropus lobatus|0
Kanoet|Calidris canutus|0
Zwarte ooievaar|Ciconia nigra|0
Glanskop|Poecile palustris|0
Strandleeuwerik|Eremophila alpestris|0
Dwergmeeuw|Hydrocoloeus minutus|0
Zwarte ibis|Plegadis falcinellus|1
Noordse stormvogel|Fulmarus glacialis|0
Alk|Alca torda|0
Indische gans|Anser indicus|0
IJsduiker|Gavia immer|0
Grote karekiet|Acrocephalus arundinaceus|0
Witwangstern|Chlidonias hybrida|0
Kwak|Nycticorax nycticorax|0
Snor|Locustella luscinioides|0
Geelpootmeeuw|Larus michahellis|0
Draaihals|Jynx torquilla|0
Grote zee-eend|Melanitta fusca|0
Porseleinhoen|Porzana porzana|0
Witoogeend|Aythya nyroca|0
Morinelplevier|Eudromias morinellus|0
Rosse franjepoot|Phalaropus fulicarius|0
Dwerggans|Anser erythropus|0
Smelleken|Falco columbarius|0
Flamingo|Phoenicopterus roseus|0|europese flamingo,gewone flamingo
Frater|Linaria flavirostris|0
Houtsnip|Scolopax rusticola|0
Slangenarend|Circaetus gallicus|0
Bokje|Lymnocryptes minimus|0
Grote burgemeester|Larus hyperboreus|1
Topper|Aythya marila|0|toppereend
Kleine burgemeester|Larus glaucoides|1
Kumliens meeuw|Larus glaucoides kumlieni|3
Nachtzwaluw|Caprimulgus europaeus|0
Europese kanarie|Serinus serinus|0
Oehoe|Bubo bubo|0
Muskuseend|Cairina moschata|2
Parelduiker|Gavia arctica|0
Kuifduiker|Podiceps auritus|0
Graszanger|Cisticola juncidis|0
Gestreepte strandloper|Calidris melanotos|1
Matkop|Poecile montanus|0
Bonte kraai|Corvus cornix|0
Waterspreeuw|Cinclus cinclus|0
Zwartbuikwaterspreeuw|Cinclus cinclus cinclus|3
Sneeuwgans|Anser caerulescens|0
Hop|Upupa epops|0
Steppekiekendief|Circus macrourus|0
Kleine strandloper|Calidris minuta|0
Roodpootvalk|Falco vespertinus|0
Kleine rietgans|Anser brachyrhynchus|0
Zwarte zeekoet|Cepphus grylle|1
Witvleugelstern|Chlidonias leucopterus|0
Kruisbek|Loxia curvirostra|0
Buffelkopeend|Bucephala albeola|1
Dwergstern|Sternula albifrons|0
Grauwe gors|Emberiza calandra|0
Korhoen|Lyrurus tetrix|0
Bijeneter|Merops apiaster|0
Humes bladkoning|Phylloscopus humei|0
Temmincks strandloper|Calidris temminckii|0
Poelruiter|Tringa stagnatilis|1
Lachstern|Gelochelidon nilotica|0
Roodmus|Carpodacus erythrinus|0
Kleine jager|Stercorarius parasiticus|0
Grijze wouw|Elanus caeruleus|1
Fluiter|Phylloscopus sibilatrix|0
Taigaboomkruiper|Certhia familiaris|0
Dwerggors|Emberiza pusilla|0
Kwartelkoning|Crex crex|0
Kuifleeuwerik|Galerida cristata|1
Havik|Astur gentilis|0
Zwarte wouw|Milvus migrans|0
Pallas' boszanger|Phylloscopus proregulus|0
Orpheusspotvogel|Hippolais polyglotta|0
Strandplevier|Anarhynchus alexandrinus|0
Roze spreeuw|Pastor roseus|0
Roodkopklauwier|Lanius senator|0
Bruine boszanger|Phylloscopus fuscatus|1
Kleine topper|Aythya affinis|1
Grote kruisbek|Loxia pytyopsittacus|1
Noordse stern|Sterna paradisaea|0
Brileider|Somateria fischeri|1
Ringsnaveleend|Aythya collaris|1
Buidelmees|Remiz pendulinus|0
Grote pieper|Anthus richardi|0
Ralreiger|Ardeola ralloides|1
Grote alexanderparkiet|Psittacula eupatria|0
Kleine alk|Alle alle|0
IJsgors|Calcarius lapponicus|0
Kleine geelpootruiter|Tringa flavipes|1
Zwaangans|Anser cygnoides|2|knobbelgans,chinese gans
Kokardezaagbek|Lophodytes cucullatus|1
Breedbekstrandloper|Calidris falcinellus|1
Dwergaalscholver|Microcarbo pygmaeus|1
Rosse stekelstaart|Oxyura jamaicensis|0
Grote jager|Stercorarius skua|0
Kleinst waterhoen|Zapornia pusilla|0
Duinpieper|Anthus campestris|0
Krekelzanger|Locustella fluviatilis|0
Carolina-eend|Aix sponsa|2
Iberische tjiftjaf|Phylloscopus ibericus|0
Amerikaanse wintertaling|Anas carolinensis|1
Grote grijze snip|Limnodromus scolopaceus|1
Struikrietzanger|Acrocephalus dumetorum|1
Sperwergrasmus|Curruca nisoria|0
Kleine vliegenvanger|Ficedula parva|1
Vale gier|Gyps fulvus|1
Blonde ruiter|Calidris subruficollis|1
Purperkoet|Porphyrio porphyrio|1
Ross' gans|Anser rossii|1
Vorkstaartmeeuw|Xema sabini|1
Siberische taling|Sibirionetta formosa|1
Amerikaanse smient|Mareca americana|0
Ortolaan|Emberiza hortulana|0
Bronskopeend|Mareca falcata|1
Roze pelikaan|Pelecanus onocrotalus|1
Terekruiter|Xenus cinereus|1
Huiskraai|Corvus splendens|2
Chileense flamingo|Phoenicopterus chilensis|2
Blauwstaart|Tarsiger cyanurus|1
Notenkraker|Nucifraga caryocatactes|1
Woestijntapuit|Oenanthe deserti|1
Kleinste jager|Stercorarius longicaudus|0
Griel|Burhinus oedicnemus|0
Klein waterhoen|Zapornia parva|0
Sperweruil|Surnia ulula|1
Amerikaanse goudplevier|Pluvialis dominica|1
Noordse nachtegaal|Luscinia luscinia|1
Steppevorkstaartplevier|Glareola nordmanni|1
Blauwvleugeltaling|Spatula discors|1
Roodkeelpieper|Anthus cervinus|0
Siberische boompieper|Anthus hodgsoni|0
Waterrietzanger|Acrocephalus paludicola|0
Arendbuizerd|Buteo rufinus|1
Witkopgors|Emberiza leucocephalos|1
Kleine trap|Tetrax tetrax|1
Steppekievit|Vanellus gregarius|1
Aziatische goudplevier|Pluvialis fulva|1
Vale gierzwaluw|Apus pallidus|0
Kleine klapekster|Lanius minor|1
Bonapartes strandloper|Calidris fuscicollis|1
Kip|Gallus gallus|2|haan,hoen,bankivahoen
Taigarietgans|Anser fabalis|0
Ross' meeuw|Rhodostethia rosea|1
Oosterse tortel|Streptopelia orientalis|1
Koningseider|Somateria spectabilis|1
Witkopeend|Oxyura leucocephala|1
Geelsnavelduiker|Gavia adamsii|1
Zwartkeellijster|Turdus atrogularis|1
Aziatische roodborsttapuit|Saxicola maurus|1
Middelste jager|Stercorarius pomarinus|0
Grote franjepoot|Phalaropus tricolor|1
Giervalk|Falco rusticolus|1
Bergfluiter|Phylloscopus bonelli|1
Daurische klauwier|Lanius isabellinus|1
Grauwe fitis|Phylloscopus trochiloides|0
Izabeltapuit|Oenanthe isabellina|1
Grote geelpootruiter|Tringa melanoleuca|1
Grote trap|Otis tarda|1
Kleine kokmeeuw|Chroicocephalus philadelphia|1
Sneeuwuil|Bubo scandiacus|1
Bruine klauwier|Lanius cristatus|1
Dwergooruil|Otus scops|1
Provençaalse grasmus|Curruca undata|1
Roodkeelnachtegaal|Calliope calliope|1
Lammergier|Gypaetus barbatus|1
Pacifische parelduiker|Gavia pacifica|1
Bonte tapuit|Oenanthe pleschanka|1
Ringsnavelmeeuw|Larus delawarensis|1
Bosgors|Emberiza rustica|0
Witstuitbarmsijs|Acanthis hornemanni|1
Brilzee-eend|Melanitta perspicillata|1
Zwartkoprietzanger|Acrocephalus melanopogon|1
Grote tafeleend|Aythya valisineria|1
Amerikaanse oeverloper|Actitis macularius|1
Dougalls stern|Sterna dougallii|1
Mongoolse pieper|Anthus godlewskii|1
Woestijnplevier|Anarhynchus leschenaultii|1
Bairds strandloper|Calidris bairdii|1
Kleine regenwulp|Numenius minutus|1
Kortbekzeekoet|Uria lomvia|1
Kleine plevier|Charadrius dubius|0
Grijze junco|Junco hyemalis|1
Maskergors|Emberiza spodocephala|1
Citroenkwikstaart|Motacilla citreola|0
Raddes boszanger|Phylloscopus schwarzi|1
Witbandkruisbek|Loxia leucoptera|1
Papegaaiduiker|Fratercula arctica|0
Turkestaanse klauwier|Lanius phoenicuroides|1
Steltstrandloper|Calidris himantopus|1
Westelijke baardgrasmus|Curruca iberiae|1
Noordse pijlstormvogel|Puffinus puffinus|0
Poelsnip|Gallinago media|1
Kortteenleeuwerik|Calandrella brachydactyla|1
Rosse waaierstaart|Cercotrichas galactotes|1
Withalsvliegenvanger|Ficedula albicollis|1
Kleine Canadese gans|Branta hutchinsii|1
Vaal stormvogeltje|Hydrobates leucorhous|0
Balkanbaardgrasmus|Curruca cantillans|1
Jufferkraanvogel|Grus virgo|1
Kaspische plevier|Anarhynchus asiaticus|1
Witstaartkievit|Vanellus leucurus|1
Cirlgors|Emberiza cirlus|1
Kuifkoekoek|Clamator glandarius|1
Monniksgier|Aegypius monachus|1
Bastaardarend|Clanga clanga|1
Schildraaf|Corvus albus|2
Westelijke blonde tapuit|Oenanthe hispanica|1
Siberische strandloper|Calidris acuminata|1
Geelbrauwgors|Emberiza chrysophrys|1
Steenarend|Aquila chrysaetos|1
Blauwe pauw|Pavo cristatus|2
Vorkstaartplevier|Glareola pratincola|1
Grauwe pijlstormvogel|Ardenna grisea|0
Alpengierzwaluw|Tachymarptis melba|0
Noordse boszanger|Phylloscopus borealis|1
Dwerguil|Glaucidium passerinum|1
Helmparelhoen|Numida meleagris|2|parelhoen
Sporenkievit|Vanellus spinosus|2
Rode rotslijster|Monticola saxatilis|1
Swinhoes boszanger|Phylloscopus plumbeitarsus|1
Ringtaling|Callonetta leucophrys|2
Scharrelaar|Coracias garrulus|1
Grote kanoet|Calidris tenuirostris|1
Zanggors|Melospiza melodia|1
Baltimoretroepiaal|Icterus galbula|1
Kleine spotvogel|Iduna caligata|1
Rotszwaluw|Ptyonoprogne rupestris|1
Witkruintapuit|Oenanthe leucopyga|1
Alaskastrandloper|Calidris mauri|1
Marmereend|Marmaronetta angustirostris|1
Afrikaanse woestijngrasmus|Curruca deserti|1
Zwarthalszwaan|Cygnus melancoryphus|2
Chileense smient|Mareca sibilatrix|2
Rode ibis|Eudocimus ruber|2
Alpenheggenmus|Prunella collaris|1
Kroeskoppelikaan|Pelecanus crispus|1
Heilige ibis|Threskiornis aethiopicus|2
Rotskruiper|Tichodroma muraria|1
Grijze strandloper|Calidris pusilla|1
Kanarie|Serinus canaria|2
Spaanse mus|Passer hispaniolensis|1
Schreeuwarend|Clanga pomarina|1
Vale lijster|Turdus obscurus|1
Taigastrandloper|Calidris subminuta|1
Franklins meeuw|Leucophaeus pipixcan|1
Roetvliegenvanger|Muscicapa sibirica|1
Bahamapijlstaart|Anas bahamensis|2
Keizerarend|Aquila heliaca|1
Groene reiger|Butorides virescens|1
Keizergans|Anser canagicus|2
Grijskopkievit|Vanellus cinereus|1
Oostelijke vale spotvogel|Iduna pallida|1
Ruigpootuil|Aegolius funereus|1
Rosse fluiteend|Dendrocygna bicolor|2
Manengans|Chenonetta jubata|2
Amerikaanse zee-eend|Melanitta americana|1
Forsters stern|Sterna forsteri|1
Woudaap|Botaurus minutus|0|woudaapje
Kalanderleeuwerik|Melanocorypha calandra|1
Azuurmees|Cyanistes cyanus|1
Indische kievit|Vanellus indicus|1
Roodoogvireo|Vireo olivaceus|1
Monniksparkiet|Myiopsitta monachus|0
Lachmeeuw|Leucophaeus atricilla|1
Groene bijeneter|Merops persicus|1
Oostelijke gele kwikstaart|Motacilla tschutschensis|1
Woestijngrasmus|Curruca nana|1
Steppearend|Aquila nipalensis|1
Bruine lijster|Turdus eunomus|1
Grote vale spotvogel|Hippolais languida|1
Grijskopspecht|Picus canus|1
Kroonboszanger|Phylloscopus coronatus|1
Stormvogeltje|Hydrobates pelagicus|0
Bergheggenmus|Prunella montanella|1
Blauwe rotslijster|Monticola solitarius|1
Oosterse vorkstaartplevier|Glareola maldivarum|1
Goudlijster|Zoothera aurea|1
Renvogel|Cursorius cursor|1
Witkeelgors|Zonotrichia albicollis|1
Grasparkiet|Melopsittacus undulatus|2
Balkanbergfluiter|Phylloscopus orientalis|1
Valkparkiet|Nymphicus hollandicus|2
Vale pijlstormvogel|Puffinus mauretanicus|0
Veldrietzanger|Acrocephalus agricola|1
Dwergarend|Hieraaetus pennatus|1
Amerikaanse tafeleend|Aythya americana|1
Magelhaengans|Chloephaga picta|2
Bruinkopdiksnavelmees|Suthora webbiana|0
Haakbek|Pinicola enucleator|1
Zilvertaling|Spatula versicolor|2
Blauwvleugelgans|Cyanochen cyanoptera|2
Kleine sprinkhaanzanger|Locustella lanceolata|1
Roodborstlijster|Turdus migratorius|1
Kaapse casarca|Tadorna cana|2
Zwartkopzanger|Setophaga striata|1
Havikarend|Aquila fasciata|1
Grijze kroonkraanvogel|Balearica regulorum|2
Kleine zwartkop|Curruca melanocephala|1
Noordse waterlijster|Parkesia noveboracensis|1
Caribische flamingo|Phoenicopterus ruber|2
Diamantduif|Geopelia cuneata|2
Zebravink|Taeniopygia guttata|2
Dikbekfuut|Podilymbus podiceps|1
Bruinkeelortolaan|Emberiza caesia|1
Langstaartklauwier|Lanius schach|1
Steppeplevier|Anarhynchus veredus|1
Kalkoen|Meleagris gallopavo|2
Kaneeltaling|Spatula cyanoptera|2
Bonte boertje|Poicephalus senegalus|2
Sardijnse grasmus|Curruca sarda|1
Heremietibis|Geronticus eremita|2|kaalkopibis
Dunbekmeeuw|Chroicocephalus genei|1
Chinese kraanvogel|Grus japonensis|2
Goudfazant|Chrysolophus pictus|2
Ivoormeeuw|Pagophila eburnea|1
Groene fitis|Phylloscopus nitidus|1
Mirtezanger|Setophaga coronata|1
Roodkeelstrandloper|Calidris ruficollis|1
Westelijke orpheusgrasmus|Curruca hortensis|1
Huisgierzwaluw|Apus affinis|1
Mexicaanse roodmus|Haemorhous mexicanus|2
Stellers zeearend|Haliaeetus pelagicus|2
Killdeerplevier|Charadrius vociferus|1
Amerikaanse bosruiter|Tringa solitaria|1
Kleine flamingo|Phoeniconaias minor|2
Daurische kauw|Coloeus dauuricus|1
Treurmaina|Acridotheres tristis|2
Hawaiigans|Branta sandvicensis|2
Peposaka-eend|Netta peposaca|2
Harlekijneend|Histrionicus histrionicus|1
Witwangfluiteend|Dendrocygna viduata|2
Witnekkraanvogel|Grus vipio|2
Stellers eider|Polysticta stelleri|1
Hoendergans|Cereopsis novaehollandiae|2
Amerikaanse steltkluut|Himantopus mexicanus|2
Gouden taling|Spatula hottentota|2
Woestijnbuizerd|Parabuteo unicinctus|2
Indische witte ibis|Threskiornis melanocephalus|2
Kaapverdische mus|Passer iagoensis|2
Rode patrijs|Alectoris rufa|2
Rode kardinaal|Cardinalis cardinalis|2
Napoleonwever|Euplectes afer|2
Maskerkievit|Vanellus miles|2
Steppehoen|Syrrhaptes paradoxus|1
Izabeltortel|Streptopelia roseogrisea|2|lachduif
Aasgier|Neophron percnopterus|1
Brilstern|Onychoprion anaethetus|1
Prachtrosella|Platycercus eximius|2
Blauw-gele ara|Ara ararauna|2
Geelvleugelara|Ara macao|2
Pennantrosella|Platycercus elegans|2
Trompetzwaan|Cygnus buccinator|2
Australische bergeend|Tadorna tadornoides|2
Abdims ooievaar|Ciconia abdimii|2
Perzische roodborst|Irania gutturalis|1
Amerikaanse torenvalk|Falco sparverius|1
Indigogors|Passerina cyanea|1
Andesgans|Chloephaga melanoptera|2
Punataling|Spatula puna|2
Scopoli's pijlstormvogel|Calonectris diomedea|1
Perzikkopagapornis|Agapornis roseicollis|2
Wilgengors|Emberiza aureola|1
Woestijnvink|Bucanetes githagineus|1
Sierlijke stern|Thalasseus elegans|1
Australische slobeend|Spatula rhynchotis|2
Japanse nachtegaal|Leiothrix lutea|2
Witoorbuulbuul|Pycnonotus leucotis|2
Koningsfazant|Syrmaticus reevesii|2
Geelsnavelkoekoek|Coccyzus americanus|1
Witte ibis|Eudocimus albus|2
Siberische sprinkhaanzanger|Helopsaltes certhiola|1
Zwartbuikfluiteend|Dendrocygna autumnalis|2
Afrikaanse roodborsttapuit|Saxicola torquatus|2
Palmtortel|Spilopelia senegalensis|2
Afrikaanse vink|Fringilla spodiogenys|2
Aziatische steenpatrijs|Alectoris chukar|2
Driekleurige glansspreeuw|Lamprotornis superbus|2
Paradijscasarca|Tadorna variegata|2
Spotlijster|Mimus polyglottos|1
Kookaburra|Dacelo novaeguineae|2
Lady-Amherstfazant|Chrysolophus amherstiae|2
Bruinruggoudmus|Passer luteus|2
Kleine pelikaan|Pelecanus rufescens|2
Witwangtoerako|Tauraco leucotis|2
Sakervalk|Falco cherrug|1
Sint-Helenafazantje|Estrilda astrild|2
Canadese kraanvogel|Antigone canadensis|1
Roodstaartbuizerd|Buteo jamaicensis|2
Californische kuifkwartel|Callipepla californica|2
Amerikaanse zeearend|Haliaeetus leucocephalus|2
Bartrams ruiter|Bartramia longicauda|1
Nandoe|Rhea americana|2
Grote pijlstormvogel|Ardenna gravis|1
Lepelbekeend|Malacorhynchus membranaceus|2
Reuzenzwartkopmeeuw|Ichthyaetus ichthyaetus|1
Coscoroba|Coscoroba coscoroba|2
Kuifcaracara|Caracara plancus|2
Roze kaketoe|Eolophus roseicapilla|2
Rijstvogel|Lonchura oryzivora|2
Purperglansspreeuw|Lamprotornis purpureus|2
Zilverfazant|Lophura nycthemera|2
Kastanjetaling|Anas castanea|2
Fischers agapornis|Agapornis fischeri|2
Horusgierzwaluw|Apus horus|1
Afrikaanse nimmerzat|Mycteria ibis|2
Chileense taling|Anas flavirostris|2
Grijze roodstaartpapegaai|Psittacus erithacus|2
Laplanduil|Strix nebulosa|2
Radjaheend|Radjah radjah|2
IJslandse brilduiker|Bucephala islandica|2
Roodsnavelpijlstaart|Anas erythrorhyncha|2
Afrikaanse lepelaar|Platalea alba|2
Zwartkopgors|Emberiza melanocephala|1
Audouins meeuw|Ichthyaetus audouinii|1
Roodrugparkiet|Psephotus haematonotus|2
Rüppells gier|Gyps rueppelli|1
Kuifmaina|Acridotheres cristatellus|2
Oeraluil|Strix uralensis|2
Grote textorwever|Ploceus cucullatus|2
Kaapse taling|Anas capensis|2
Chinese dwergkwartel|Synoicus chinensis|2
Pruimkopparkiet|Psittacula cyanocephala|2
Zwartmaskeragapornis|Agapornis personatus|2
Japanse kwartel|Coturnix japonica|2
Roodsnavelkeerkringvogel|Phaethon aethereus|1
Vorkstaartscharrelaar|Coracias caudatus|2
Brilgrasmus|Curruca conspicillata|1
Goulds amadine|Erythrura gouldiae|2
Groenwangparkiet|Pyrrhura molinae|2
Indische vlekbekeend|Anas poecilorhyncha|2
Emoe|Dromaius novaehollandiae|2
Grote geelkuifkaketoe|Cacatua galerita|2
Lord Derby's parkiet|Psittacula derbiana|2
Mozambiquesijs|Crithagra mozambica|2
Puna-ibis|Plegadis ridgwayi|2
Amerikaanse matkop|Poecile atricapillus|2
Bengaalse oehoe|Bubo bengalensis|2
Incastern|Larosterna inca|2
Krokodilwachter|Pluvianus aegyptius|2
Australische witoogeend|Aythya australis|2
Bobwhite|Colinus virginianus|2
Filipijnse eend|Anas luzonica|2
Petsjorapieper|Anthus gustavi|1
Smidsplevier|Vanellus armatus|2
Stejnegers roodborsttapuit|Saxicola stejnegeri|1
Kleine cubavink|Phonipara canora|2
Port-Lincolnparkiet|Barnardius zonarius|2
Prachtparkiet|Neophema elegans|2
Regenbooglori|Trichoglossus haematodus|2
Amerikaanse oehoe|Bubo virginianus|2
Dunbekwulp|Numenius tenuirostris|1
Grauwe buulbuul|Pycnonotus barbatus|2
Grijskopgans|Chloephaga poliocephala|2
Smaragdduif|Chalcophaps indica|2
Zwartsnavelooievaar|Ciconia boyciana|2
Pagodespreeuw|Sturnia pagodarum|2
Spitskuifduif|Ocyphaps lophotes|2
Spitsstaartbronzemannetje|Lonchura striata|2|japans meeuwtje
Turkooisparkiet|Neophema pulchella|2
Bruinkopgors|Emberiza bruniceps|1
Geelkeelgors|Emberiza elegans|2
Geelkruinkwak|Nyctanassa violacea|1
Grijswangdwerglijster|Catharus minimus|1
Hadada-ibis|Bostrychia hagedash|2
Oevermaina|Acridotheres ginginianus|2
Zadelbekooievaar|Ephippiorhynchus senegalensis|2
Daurische spreeuw|Agropsar sturninus|1
Steenortolaan|Emberiza buchanani|1
Eleonora's valk|Falco eleonorae|1
Knobbeleend|Sarkidiornis melanotos|2
Lannervalk|Falco biarmicus|2
Stekelstaartgierzwaluw|Hirundapus caudacutus|1
Afrikaans purperhoen|Porphyrio alleni|1
Bruine gent|Sula leucogaster|1
Gon-gon|Pterodroma feae|1
Oostelijke roodstuitzwaluw|Cecropis daurica|1
Siberische lijster|Geokichla sibirica|1
Alpenkauw|Pyrrhocorax graculus|1
Amerikaanse strandplevier|Charadrius nivosus|1
Glanstroepiaal|Quiscalus quiscula|1
Grijze gors|Emberiza cia|1
Wilsons stormvogeltje|Oceanites oceanicus|1
Balkanvliegenvanger|Ficedula semitorquata|1
Kleine torenvalk|Falco naumanni|1
Pijlstaartgierzwaluw|Apus caffer|1|kaffergierzwaluw
Witkruingors|Zonotrichia leucophrys|1
Amerikaanse blauwe kiekendief|Circus hudsonius|1
Amerikaanse grote stern|Thalasseus acuflavidus|1
Amerikaanse grote zee-eend|Melanitta deglandi|1
Amerikaanse watersnip|Gallinago delicata|1
Aziatische grote zee-eend|Melanitta stejnegeri|1
Bandijsvogel|Megaceryle alcyon|1
Bergkalanderleeuwerik|Melanocorypha bimaculata|1
Bobolink|Dolichonyx oryzivorus|1
Bont stormvogeltje|Pelagodroma marina|1
Bonte stern|Onychoprion fuscatus|1
Citroensijs|Carduelis citrinella|1
Donsstormvogel|Pterodroma mollis|1
Geelkoptroepiaal|Xanthocephalus xanthocephalus|1
Heremietlijster|Catharus guttatus|1
Humes braamsluiper|Curruca althaea|1
Italiaanse mus|Passer italiae|1
Kleine barmsijs|Acanthis cabaret|0
Kleinste strandloper|Calidris minutilla|1
Kuhls pijlstormvogel|Calonectris borealis|1
Mangrovereiger|Butorides striata|1
Maskerklauwier|Lanius nubicus|1
Moltoni's baardgrasmus|Sylvia subalpina|1
Naumanns lijster|Turdus naumanni|1
Noordelijke klapekster|Lanius borealis|1
Oostelijke blonde tapuit|Oenanthe melanoleuca|1
Oostelijke kraagtrap|Chlamydotis macqueenii|1
Oostelijke orpheusgrasmus|Curruca crassirostris|1
Pacifische waterpieper|Anthus rubescens|1
Purperzwaluw|Progne subis|1
Roodstuitzwaluw|Cecropis rufula|1
Rosse gors|Emberiza rutila|1
Rotsmus|Petronia petronia|1
Schoorsteengierzwaluw|Chaetura pelagica|1
Seebohms tapuit|Oenanthe seebohmi|1
Siberische gierzwaluw|Apus pacificus|1
Siberische grijze ruiter|Tringa brevipes|1
Siberische waterpieper|Anthus japonicus|1
Spaanse keizerarend|Aquila adalberti|1
Sykes' spotvogel|Iduna rama|1
Tennesseezanger|Leiothlypis peregrina|1`.split('\n').map(r => r.split('|'));
