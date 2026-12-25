# Een nieuw gebied toevoegen

Elk gebied is een eigen pakket: `trek-vogels/app/gebied-<route>.js` met foto's en geluiden. De app haalt het pas op als je die route kiest, dus de hele wereld kan erin zonder dat de app zwaar wordt. `rosse/` is het voorbeeld om na te doen.

1. **Kies de route en de vogels.** Maak `<route>/soorten.json`: de streken (zoals GBIF ze kent) en per vogel de wetenschappelijke naam en de streek. Twintig vogels is een mooi begin.
2. **Haal de gegevens op:** `python3 1-haal.py <route> <werkmap>`. Alleen foto's met licentie CC0 of CC BY. Rustig aan met de bronnen.
3. **Haal de teksten op voor de feiten:** `python3 2-wikipedia.py <route> <werkmap>`. Elke zin in de app moet daar terug te vinden zijn. Staat het er niet in, dan komt het niet in de app.
4. **Kies de foto's:** eerst `../vogel-vinden.py <werkmap>/k <werkmap>/kad0.json`, dan `python3 3-fotovellen.py <werkmap>`. Kijk zelf: klopt de soort, het kleed en het geslacht? Is de vogel scherp en helemaal in beeld?
5. **Kies de geluiden:** `python3 4-geluid.py <werkmap>`. Kies op het spectrogram een opname met weinig ruis en één duidelijke roep. Geen goede opname? Dan geen geluid.
6. **Schrijf `<route>/tekst.js`:** kenmerken, feitjes, dubbelgangers, uitleg, en per vogel de nummers van de gekozen foto's en het geluid.
7. **Leg alles klaar voor het bouwen:** haal de gekozen foto's groot op als `<werkmap>/vol/<soort>-<nummer>.jpg` en draai `../vogel-vinden.py <werkmap>/vol <werkmap>/vogelkaders.json`. Tel met `5-ook.py` de meldingen van vogels die al in de app zitten en ook in dit gebied voorkomen.
8. **Bouw:** `python3 bouw.py <route> <werkmap>`. Zet de route in `trek-vogels/app/wereld.js`. Zet het bestand níét in `bestanden.txt` of `pagina.txt`.
9. **Test:** zet een regel voor de route in `test/route5.js` en draai `ROUTE=<route> node route5.js`. Draai ook `beeld5.js` en `kritisch5.js` met `ROUTE=<route>`.

Een foto later vervangen: `python3 ../vervang-foto.py <kaders.json> <regels.json>`. Die hoogt het fotonummer op, zodat telefoons alleen die ene foto opnieuw ophalen.
