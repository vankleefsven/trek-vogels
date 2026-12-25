# Hier verder (stand 25 december 2026)

Live staat 5.4.0. Alles hieronder staat wel in deze repo, maar nog niet live. Live zetten gebeurt alleen na "updaten" of "zet live" in de chat.

## Af, nog niet live
- **Vlaggen**: elke stop heeft de vlag van het land (`VLAGGEN` en `vlag()` in `wereld.js`, tekeningen circle-flags, MIT). Ze staan op de stopkaart, routekaarten, "Waar ga je heen?", "Waar ben je?", de ringen op de levenslijst, "Wanneer", "Waar" en eerdere uitstapjes. Test: `test/vlag5.js`, 0 fouten.
- De andere tests zijn daarna gedraaid. `kritisch5` en `rand5` liepen tegen hun tijd aan toen er veel tegelijk draaide. `kritisch5` moet nog een keer alleen draaien voor de volgende uitgave.

## Goedgekeurd: de baardman als illustratie
- `gereedschap/tekenen/baardman-plaat.webp` is de plaat die is goedgekeurd ("Die baardman is top").
- De vogel wordt met code getekend, veer voor veer: `veer.js` (penseel, vacht, pennen, poten, riet), `baardman.js` (vorm en vier kleden), `maak.js` (maakt `b-m/v/jm/jv.png`), daarna `node plaat.js <pad naar manrope.woff2>` voor de plaat. Foto's zijn alleen bekeken als voorbeeld, niets is overgetrokken.
- Nog niet in de app. Volgende stap: de baardman als volwaardige soort in de app, met de tekening en de uitgelichte details.

## Bezig: een afbeelding voor elke vogel
- 231 Nederlandse namen (`NAMEN` in `vogels.js`) tonen nu alleen een letter.
- `gereedschap/kleine-fotos/kandidaten.json`: per soort tot acht vrije foto's (CC0 of CC BY, met maker en bron) voor 228 soorten. Nog niet bekeken of uitgekozen.
- Havik, kleine plevier en woudaap ontbreken: GBIF vond daar alleen het geslacht. Zoek die op soortsleutel.
- Daarna: `laad.py` haalt ze op, `gereedschap/vogel-vinden.py` zoekt de vogel in beeld (model apart downloaden, zie dat bestand), dan met het oog kiezen, uitsnijden naar 480 bij 480 webp in `app/fotos/`, makers erbij zetten, en `letter()` in `spotten.js` vervangen door de foto.
