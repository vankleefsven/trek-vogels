"""Maakt app/wereldlijst.js: alle vogels van de wereld, met per land welke er zijn gezien. python3 gereedschap/wereldlijst/maak.py
bron.json: soorten = [wetenschappelijk, Engels, Nederlands, familie, andere Engelse namen], landen = {ISO-code: [[soort, meldingen]...]}.
Namen: IOC World Bird List (CC BY 4.0, via GBIF) en de Nederlandse IOC-lijst op nl.wikipedia (CC BY-SA 4.0). Andere Engelse namen: eBird/Clements (CC BY 4.0).
Meldingen: eBird Observation Dataset via GBIF. Soorten die eBird in een land verbergt omdat ze kwetsbaar zijn, komen uit de overige waarnemingen bij GBIF.
Niets is zelf vertaald. Vogels van de Nederlandse lijst (soorten.js) heten zoals daar; andere vogels krijgen hun Engelse naam, met de Nederlandse eronder."""
import json, pathlib, re, collections
H = pathlib.Path(__file__).parent; APP = H.parent.parent / 'trek-vogels/app'; d = json.load(open(H / 'bron.json')); Q = d['soorten']
GROEPEN = '''Eenden, ganzen en zwanen=Anatidae Anhimidae Anseranatidae
Hoenders en kwartels=Phasianidae Cracidae Odontophoridae Megapodiidae Numididae Tinamidae
Struisvogels en kiwi's=Struthionidae Rheidae Casuariidae Apterygidae
Futen en duikers=Podicipedidae Gaviidae
Zeevogels en pinguïns=Procellariidae Diomedeidae Hydrobatidae Oceanitidae Spheniscidae Sulidae Fregatidae Phaethontidae
Aalscholvers en pelikanen=Phalacrocoracidae Anhingidae Pelecanidae
Reigers, ooievaars en ibissen=Ardeidae Threskiornithidae Ciconiidae Scopidae Balaenicipitidae Phoenicopteridae
Roofvogels=Accipitridae Cathartidae Sagittariidae Pandionidae Falconidae
Rallen, kraanvogels en trappen=Rallidae Gruidae Sarothruridae Psophiidae Heliornithidae Aramidae Otididae Cariamidae Eurypygidae Rhynochetidae Mesitornithidae
Steltlopers=Scolopacidae Charadriidae Turnicidae Glareolidae Haematopodidae Recurvirostridae Burhinidae Jacanidae Thinocoridae Rostratulidae Chionidae Dromadidae Pedionomidae Pluvianidae Ibidorhynchidae Pluvianellidae
Meeuwen, sterns en alken=Laridae Alcidae Stercorariidae
Duiven en zandhoenders=Columbidae Pteroclidae
Papegaaien=Psittaculidae Psittacidae Cacatuidae Strigopidae
Koekoeken en toerako's=Cuculidae Musophagidae Opisthocomidae
Uilen=Strigidae Tytonidae
Nachtzwaluwen=Caprimulgidae Nyctibiidae Podargidae Steatornithidae Aegothelidae
Zwaluwen en gierzwaluwen=Hirundinidae Apodidae Hemiprocnidae
Kolibries=Trochilidae
IJsvogels, bijeneters en hoppen=Alcedinidae Meropidae Momotidae Coraciidae Todidae Brachypteraciidae Leptosomidae Upupidae Phoeniculidae
Neushoornvogels en trogons=Bucerotidae Bucorvidae Trogonidae Coliidae
Spechten, toekans en baardvogels=Picidae Ramphastidae Lybiidae Bucconidae Megalaimidae Galbulidae Indicatoridae Capitonidae Semnornithidae
Kraaien en paradijsvogels=Corvidae Paradisaeidae Ptilonorhynchidae Corcoracidae Cnemophilidae Platylophidae Melampittidae Callaeidae
Klauwieren, wielewalen en drongo's=Laniidae Malaconotidae Oriolidae Dicruridae Artamidae Campephagidae Vangidae Platysteiridae Monarchidae Rhipiduridae Vireonidae Pachycephalidae Aegithinidae Machaerirhynchidae Pityriasidae Rhagologidae Erythrocercidae Stenostiridae Falcunculidae Oreoicidae
Leeuweriken, piepers en kwikstaarten=Alaudidae Motacillidae
Lijsters en spreeuwen=Turdidae Sturnidae Mimidae Buphagidae Cinclidae
Vliegenvangers en tapuiten=Muscicapidae
Rietzangers en andere zangers=Phylloscopidae Acrocephalidae Locustellidae Sylviidae Cettiidae Cisticolidae Regulidae Macrosphenidae Scotocercidae Hyliidae Hyliotidae Bernieridae Polioptilidae Donacobiidae Bombycillidae Ptiliogonatidae Hypocoliidae Dulidae Hylocitreidae Mohoidae
Mezen, boomklevers en winterkoningen=Paridae Aegithalidae Remizidae Panuridae Paradoxornithidae Sittidae Certhiidae Tichodromidae Troglodytidae Elachuridae
Vinken, gorzen en mussen=Fringillidae Emberizidae Passeridae Prunellidae Calcariidae Passerellidae Cardinalidae Urocynchramidae Peucedramidae
Wevers en prachtvinken=Ploceidae Estrildidae Viduidae
Timalia's en buulbuuls=Timaliidae Leiothrichidae Pellorneidae Zosteropidae Pycnonotidae Alcippeidae Pnoepygidae Nicatoridae Irenidae Chloropseidae Modulatricidae Picathartidae Chaetopidae Eupetidae
Honingzuigers en honingeters=Nectariniidae Dicaeidae Meliphagidae Promeropidae Melanocharitidae Paramythiidae Notiomystidae
Tangaren en troepialen=Thraupidae Icteridae Mitrospingidae Spindalidae Phaenicophilidae Calyptophilidae Nesospingidae Rhodinocichlidae Teretistridae Icteriidae Zeledoniidae
Amerikaanse zangers=Parulidae
Tirannen, manakins en cotinga's=Tyrannidae Cotingidae Pipridae Tityridae Sapayoidae
Miervogels en ovenvogels=Thamnophilidae Furnariidae Grallariidae Rhinocryptidae Formicariidae Conopophagidae Melanopareiidae
Pitta's en breedbekken=Pittidae Eurylaimidae Calyptomenidae Philepittidae
Australische zangvogels=Maluridae Acanthizidae Petroicidae Menuridae Atrichornithidae Climacteridae Pardalotidae Pomatostomidae Cinclosomatidae Psophodidae Neosittidae Mohouidae Dasyornithidae Orthonychidae Acanthisittidae Eulacestomatidae Ifritidae'''.split('\n')
LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
GR = {f: n for n, r in enumerate(GROEPEN) for f in r.split('=')[1].split()}
# Landen per werelddeel. Een land dat op twee plekken past, staat waar je het zoekt.
DEEL = {'Europa': 'NL AL AD AM AT AX AZ BA BE BG BY CH CY CZ DE DK EE ES FI FO FR GB GE GG GI GR HR HU IE IM IS IT JE LI LT LU LV MC MD ME MK MT NO PL PT RO RS RU SE SI SJ SK SM TR UA VA XK',
  'Azië': 'AE AF BD BH BN BT CN HK ID IL IN IQ IR JO JP KG KH KP KR KW KZ LA LB LK MM MN MO MV MY NP OM PH PK PS QA SA SG SY TH TJ TL TM TW UZ VN YE CC CX IO',
  'Afrika': 'AO BF BI BJ BW CD CF CG CI CM CV DJ DZ EG EH ER ET GA GH GM GN GQ GW KE KM LR LS LY MA MG ML MR MU MW MZ NA NE NG RE RW SC SD SH SL SN SO SS ST SZ TD TG TN TZ UG YT ZA ZM ZW',
  'Noord- en Midden-Amerika': 'AG AI AW BB BL BM BQ BS BZ CA CR CU CW DM DO GD GL GP GT HN HT JM KN KY LC MF MQ MS MX NI PA PM PR SV SX TC TT US VC VG VI',
  'Zuid-Amerika': 'AR BO BR CL CO EC FK GF GS GY PE PY SR UY VE', 'Oceanië en Antarctica': 'AQ AS AU CK FJ FM GU KI MH MP NC NF NR NU NZ PF PG PN PW SB TK TO TV VU WF WS'}
NAMEN = dict(x.split('=') for x in (H / 'landnamen.txt').read_text().strip().split('\n'))
VLAG = json.load(open(H / 'vlaggen.json'))
alle = [k for r in DEEL.values() for k in r.split()]; assert len(alle) == len(set(alle)) and set(alle) == set(d['landen']), set(alle) ^ set(d['landen'])
assert not {q[3] for q in Q} - set(GR), {q[3] for q in Q} - set(GR)
# Nederlandse namen zijn gewone woorden: kleine letter, behalve bij eigennamen
EIGEN = {'Afrikaanse', 'Canadese', 'Filipijnse', 'Molukse', 'Indische', 'Davids', 'Deckens', 'Dedems', "Derby's", 'Dunns', 'Hasselts', "Henry's", 'Koepckes', 'Lucians', 'Moreaus', "Ross'", "Sagra's", "Spix'", 'Wilhelms', "Will's", "Ali's", 'Dams', 'Bergen'}
klein = lambda s: ' '.join(w if not n or w in EIGEN or (w == 'Blauwe' and 'Bergen' in s) else w.lower() for n, w in enumerate(s.replace('’', "'").split()))
# de Nederlandse lijst gaat voor
nlt = re.search('`(.*)`', (APP / 'soorten.js').read_text(), re.S)[1]; NL = [(r.split('|') + [''])[:4] for r in nlt.split('\n')]
kaal = lambda s: re.sub(r'[^a-z]', '', s.lower())
st = lambda s: re.sub(r'(us|a|um|is|e|er|ra|rum|os|on|ii|i|ns|ta|tus)$', '', s.split()[1].replace('y', 'i'))
opsci = {q[0]: n for n, q in enumerate(Q)}; opnl = {kaal(q[2]): n for n, q in enumerate(Q)}
HAND = json.load(open(H / 'hand.json'))  # soorten die in de wereldlijst nog een ondersoort zijn
VORM = {'Oostelijke roodstuitzwaluw'}
bij, los = {}, {}
for naam, sci, soort, ook in NL:
    tw = ' '.join(sci.split()[:2]); n = opsci.get(HAND.get(sci, sci), opsci.get(tw))
    if n is None: n = opnl.get(kaal(naam))
    if n is None: n = next((opnl[kaal(o)] for o in ook.split(',') if kaal(o) in opnl), None)
    if n is None: print('zoek', naam, sci, [q[0] for q in Q if st(q[0]) == st(sci)][:6]); continue
    if soort == '3' or n in bij or sci in HAND or naam in VORM: los[naam] = n
    else: bij[n] = naam
    if soort != '3' and Q[n][0] != sci and kaal(Q[n][2]) != kaal(naam): print('controleer', naam, sci, '->', Q[n][:3])
t = collections.Counter()
for l in d['landen'].values():
    s = sum(c for _, c in l) or 1
    for n, c in l: t[n] += min(c / s, .004)  # in veel landen gewoon telt zwaarder dan op een eiland heel gewoon
rij = sorted(range(len(Q)), key=lambda n: (-t[n], Q[n][1])); plek = {n: p for p, n in enumerate(rij)}
hoofd = [bij.get(n, Q[n][1]) for n in rij]; assert len({kaal(x) for x in hoofd}) == len(hoofd), [x for x, c in collections.Counter(hoofd).items() if c > 1]
bezet = {kaal(x) for x in hoofd} | {kaal(x[0]) for x in NL}
R = []
for n in rij:
    sci, en, nl, fam, ali = Q[n]; nl = klein(nl); a, b = (bij[n], en) if n in bij else (en, nl)
    ook = [x for x in [nl if n in bij else '', *ali] if x and kaal(x) not in (kaal(a), kaal(b))]
    R.append('|'.join([a, '' if kaal(a) == kaal(b) else b, sci, LETTERS[GR[fam]]] + ([','.join(ook)] if ook else [])).replace('`', "'"))
def reeks(k):
    l = d['landen'][k]; grens = max(3, sum(c for _, c in l) * 2e-6); f = lambda z: ''.join(chr(0x4e00 + plek[n]) for n, c in l if (c >= grens) == z)
    return [f(True), f(False)]
B = {k: reeks(k) for k in alle}
for k in 'GB DE ES TH ID KE ZA CR US MA'.split(): print(NAMEN[k], len(B[k][0]), len(B[k][1]), [hoofd[ord(c) - 0x4e00] for c in B[k][0][:4] + B[k][0][-3:]])
J = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
uit = '// Alle vogels van de wereld en waar ze zijn gezien. Gemaakt met gereedschap/wereldlijst/maak.py; wordt pas geladen als de app al draait.\n// s: naam | andere naam | wetenschappelijk | groep (A tot Z, dan a tot z) | ook bekend als. l: per land de soorten, vaakst gemeld eerst (een teken per soort, vanaf \\u4e00), daarna de zeldzame.\nconst WERELD = {\n'
uit += 'g:' + J([re.sub('(eushoorn|aradijs|inter(?=kon)|liegen(?=van)|acht(?=zw)|raan(?=vog)|wik(?=st)|elstlo|eeuwe(?=rik)|over(?=vog)|vogel(?=vog))', '\\1\u00ad', r.split('=')[0]) for r in GROEPEN]) + ',\nd:' + J({k: v.split() for k, v in DEEL.items()}) + ',\nn:' + J({k: NAMEN[k] for k in alle}) + ',\nlos:' + J({k: plek[v] for k, v in los.items()}) + ',\nl:' + J(B) + ',\nv:' + J({k: VLAG[k] for k in alle}) + ',\ns:`' + '\n'.join(R) + '`\n};\n'
(APP / 'wereldlijst.js').write_text(uit); print(len(R), 'soorten', len(uit.encode()) // 1024, 'kB; op de Nederlandse lijst', len(bij), 'vormen', len(los)); print('groepen', collections.Counter(GR[q[3]] for q in Q))
