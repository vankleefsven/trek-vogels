# Trek

Een app om vogels te leren en te spotten langs de trekroutes van de wereld, als WordPress-plugin. Vier routes, 120 vogels: de grutto (Friesland naar Senegal), de rosse grutto (Alaska naar Nieuw-Zeeland), de robijnkeelkolibrie (Ontario naar Costa Rica) en de amoerroodpootvalk (India naar Zuid-Afrika). De app staat na activeren op `/trek/` en werkt offline op een iPhone.

- `trek-vogels/`: de plugin met de app.
- `trek-vogels-<versie>.zip`: het bestand om in WordPress te uploaden.
- `versie.json`: de nieuwste versie met controlecode. De plugin leest dit en werkt zichzelf bij.
- `gereedschap/uitgeven.py`: maakt een nieuwe versie klaar.
- `gereedschap/fotos-maken.py`: het script waarmee de foto's en gegevens zijn gemaakt. De bronbestanden daarvoor zitten hier niet bij.
- `gereedschap/vogel-vinden.py` en `uitsnijden.py`: zoeken de vogel in elke bronfoto en snijden er ruim omheen. `vogelvak.json` is het vak van de vogel per foto.
- `gereedschap/gebieden/`: alles om een nieuw stuk wereld toe te voegen, met een stappenplan in `README.md`.
- `gereedschap/vervang-foto.py`: vervangt één foto door een betere.
- `gereedschap/css-opruimen.js`: haalt regels weg die later toch overschreven worden. `test/stijl.js` bewijst dat er niets verandert.
- `test/`: tests met Playwright tegen een lokale WordPress op poort 8099. `functies5.js` test voortgang, uitstapje, levenslijst, back-up en offline. `lijst5.js` zet alle vogels op de levenslijst en let op lange namen en op de knop bij Trekroutes. `live5.js` opent na een uitgave de echte site en kijkt of alles laadt. `overstap5.js` controleert of de voortgang uit de vorige versie een update overleeft. `begin5.js` toont het welkom en de instellingen, `soort5.js` een hele vogelpagina. `gebieden5.js` let op "Waar ga je heen?" en "Waar ben je?" met alle routes aan. `lijstkop5.js` bekijkt de bovenkant van de levenslijst met één en met vier routes. `beeld5.js` meet of op elk scherm de hele vogel in beeld is. `stijl.js` controleert na opruimen van de CSS of elk element er precies hetzelfde uitziet. `telefoon5.js` speelt lessen op de maat van echte iPhones, met de randen boven en onder, en meldt alles wat half buiten beeld valt. `keuzes5.js` en `treffer5.js` doen dat voor Herkennen, `route5.js` voor een heel gebied. `namen.js` controleert zonder browser of elke lettergrepenpuzzel op te lossen is. `kijk5.js`, `nakijk5.js` en `breed5.js` maken schermafbeeldingen.

## Concept

Drie schermen: Leren, Spotten en Levenslijst. Wat daar niet aan bijdraagt, komt er niet in.

## Nieuwe versie uitgeven

```bash
python3 gereedschap/uitgeven.py 5.1.0
```

Commit daarna alles en push naar `main`. Doe dit alleen als de eigenaar om een update vraagt: elke versie op `main` komt vanzelf op de site.

De site kijkt hooguit eens per vijf minuten, zodra iemand `/trek/` opent.

## Foto's en geluiden

Makers en licenties staan in de app bij elke soort en in `trek-vogels/app/fotos.js` (CC0, CC BY en CC BY-SA). Foto's zijn bijgesneden en verkleind. Lettertypen: Bebas Neue en Manrope, SIL Open Font License 1.1.
