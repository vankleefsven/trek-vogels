# Nachttaak
Niets live zetten zonder "updaten". Na elk onderdeel committen en pushen.

- [x] 1. Restpunten: nieuwe lessen doorspelen, formaten, soepelheid
- [x] 2. Netjes en veilig: bestandslijst van de service worker uit PHP halen vóór 5.4.0, plugin nog eens nalopen, meer inbraaktests
- [x] 3. Wereld: trekroutes op een wereldbol, elk gebied een eigen pakket. Start: de rosse grutto, twintig vogels uit Alaska en Nieuw-Zeeland
- [x] 4. Onderzoek naar app-ontwerp, conclusies hieronder, toegepast
- [ ] 5. Volledige testronde na elk onderdeel
- [ ] 6. Verslag, voorbeeldbeelden, vragen of 5.4.0 live mag

## Beveiliging, wat er nu in zit
- Automatische updates kunnen alleen `app/` veranderen. PHP, `sw.js` en `.htaccess` liggen vast (`TREK_VAST`), html en svg komen er niet in.
- `/trek/` heeft een strenge Content-Security-Policy zonder losse scripts, en COOP: een venster met wp-admin is voor de app onbereikbaar.
- De service worker zet de beveiligingskoppen altijd opnieuw op de pagina uit de opslag.
- Nagespeeld: `test/inbraak.php` (24 pogingen), `test/afscherming.js`, `test/server.sh` (echte Apache), `test/bijwerken.sh` (WordPress werkt zichzelf bij, met beide zip-lezers).
- Niet te garanderen: niemand kan beloven dat iets onhackbaar is. Tweestapsverificatie op GitHub en WordPress blijft het belangrijkst.

## Ontwerp, wat het onderzoek zegt en wat ermee gedaan is
- **Glas alleen op de bovenste laag** (Apple, Adopting Liquid Glass): menubalk, knoppen en vellen. Inhoud zelf ligt op rustig, bijna dekkend papier. Geen glas op glas. Bij "verminder doorzichtigheid" en "meer contrast" wordt alles dekkend.
- **Eén duidelijke route, plezier als doel** (Apple over Duolingo): één pad, één oranje knop per scherm, korte lessen. De beloning is beweging die iets vertelt: na een gehaalde toets vlieg je op de wereldbol naar de volgende stop, en de streak is een echte vlam.
- **Lijkende soorten door elkaar oefenen** (Kang en Pashler, Tanaka): beter dan soort voor soort, ook al voelt het lastiger. Vandaar de dubbelgangers, het duel en de gemengde proef.
- **Eerst de vogel, dan de tekst**: foto's zijn groot, scherp en nooit afgesneden. `test/beeld5.js` meet elke foto op vijf schermmaten.
- Bronnen: https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass, https://developer.apple.com/news/?id=jhkvppla, https://link.springer.com/article/10.3758/s13423-012-0319-6
