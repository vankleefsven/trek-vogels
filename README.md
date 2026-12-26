# Trek

Een app om Nederlandse vogels te leren en te spotten, als WordPress-plugin. 136 soorten, allemaal zelf getekend; er staat geen enkele foto in de app. Vogels uit andere landen staan met al hun gegevens in `later/buitenland/`. De app staat na activeren op `/trek/` en werkt offline op een iPhone.

- `trek-vogels/`: de plugin met de app.
- `trek-vogels-<versie>.zip`: het bestand om in WordPress te uploaden.
- `media/`: alle tekeningen en geluiden. Hier zet je nieuwe neer.
- `pakketten/`: dezelfde bestanden, per hoofdstuk in een zip met de controlecode in de naam. Gemaakt met `gereedschap/pakketten.py`; niet met de hand aanpassen. De plugin haalt ze hier zelf op en zet ze in `uploads/trek-media/`.
- `versie.json`: de nieuwste versie met controlecode. De plugin leest dit en werkt zichzelf bij.
- `gereedschap/uitgeven.py`: maakt een nieuwe versie klaar.
- `gereedschap/fotos-maken.py`: het script waarmee de foto's en gegevens zijn gemaakt. De bronbestanden daarvoor zitten hier niet bij.
- `gereedschap/vogel-vinden.py` en `uitsnijden.py`: zoeken de vogel in elke bronfoto en snijden er ruim omheen. `vogelvak.json` is het vak van de vogel per foto.
- `gereedschap/gebieden/`: alles om een nieuw stuk wereld toe te voegen, met een stappenplan in `README.md`.
- `gereedschap/vervang-foto.py`: vervangt één foto door een betere.
- `gereedschap/css-opruimen.js`: haalt regels weg die later toch overschreven worden. `test/stijl.js` bewijst dat er niets verandert.
- `gereedschap/soortenlijst/`: maakt `soorten.js`, elke vogel die je in Nederland op je levenslijst kunt zetten.
- `gereedschap/wereldlijst/`: maakt `wereldlijst.js`, alle 11.001 vogels van de wereld met per land wat er is gezien. Draai dit na `soortenlijst/maak.py`.
- `test/`: tests met Playwright tegen een lokale WordPress op poort 8099. `getekend5.js` bewijst dat er nergens een foto staat en dat elke les met elk antwoord klopt. `functies5.js` test voortgang, uitstapje, levenslijst, back-up en offline. `lijst5.js` zet alle vogels op de levenslijst en let op lange namen en op de knop bij Trekroutes. `live5.js` opent na een uitgave de echte site en kijkt of alles laadt. `overstap5.js` controleert of de voortgang uit de vorige versie een update overleeft. `pakketten5.js` speelt de overstap naar vogelpakketten na, met een nagespeeld GitHub. `bijwerken.sh`, `inbraak.php` en `opruimen.php` testen het bijwerken, de controles en het opruimen op de site. `begin5.js` toont het welkom en de instellingen, `soort5.js` een hele vogelpagina. `gebieden5.js` let op "Waar ga je heen?" en "Waar ben je?" met alle routes aan. `lijstkop5.js` bekijkt de bovenkant van de levenslijst met één en met vier routes. `beeld5.js` meet of op elk scherm de hele vogel in beeld is. `stijl.js` controleert na opruimen van de CSS of elk element er precies hetzelfde uitziet. `telefoon5.js` speelt lessen op de maat van echte iPhones, met de randen boven en onder, en meldt alles wat half buiten beeld valt. `keuzes5.js` en `treffer5.js` doen dat voor Herkennen, `route5.js` voor een heel gebied. `namen.js` controleert zonder browser of elke lettergrepenpuzzel op te lossen is. `kijk5.js`, `nakijk5.js` en `breed5.js` maken schermafbeeldingen.

## Concept

Drie schermen: Leren, Spotten en Levenslijst. Wat daar niet aan bijdraagt, komt er niet in.

## Nieuwe versie uitgeven

```bash
python3 gereedschap/uitgeven.py 5.1.0
```

Dit maakt ook de vogelpakketten opnieuw: alleen een hoofdstuk waar iets aan veranderd is, krijgt een nieuw pakket. Commit daarna alles en push naar `main`. Doe dit alleen als de eigenaar om een update vraagt: elke versie op `main` komt vanzelf op de site.

De site kijkt hooguit eens per vijf minuten, zodra iemand `/trek/` opent.

## Tekeningen en geluiden

De wereldlijst komt van de IOC World Bird List (CC BY 4.0, via GBIF), de Nederlandse namen van de IOC-lijst op Wikipedia (CC BY-SA 4.0), andere Engelse namen uit de eBird/Clements Checklist (CC BY 4.0) en de landen uit de eBird Observation Dataset en andere waarnemingen via GBIF. Het handschrift in het veldboekje is Caveat (SIL Open Font License 1.1, The Caveat Project Authors). De soortenlijst komt van Wikipedia (Lijst van vogels in de Benelux, List of birds of the European Netherlands, CC BY-SA 4.0) en GBIF. Alle vogels zijn eigen tekeningen, gemaakt met de scripts in `gereedschap/tekenen/`. De opnames komen van iNaturalist (CC0 en CC BY 4.0); de maker staat in de app bij elk geluid en in `trek-vogels/app/fotos.js`. Lettertypen: Bebas Neue en Manrope, SIL Open Font License 1.1.
