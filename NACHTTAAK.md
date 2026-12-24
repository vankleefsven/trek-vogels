# Nachttaak
Niets live zetten zonder "updaten". Na elk onderdeel committen en pushen.

- [x] 1. Restpunten: nieuwe lessen doorspelen, formaten, soepelheid
- [x] 2. Netjes en veilig: bestandslijst van de service worker uit PHP halen vóór 5.4.0, plugin nog eens nalopen, meer inbraaktests
- [ ] 3. Wereld: gegevens per gebied, foto's pas laden bij keuze, één of twee nieuwe gebieden als start
- [ ] 4. Onderzoek naar app-ontwerp, conclusies hier, daarna toepassen
- [ ] 5. Volledige testronde na elk onderdeel
- [ ] 6. Verslag, voorbeeldbeelden, vragen of 5.4.0 live mag

## Beveiliging, wat er nu in zit
- Automatische updates kunnen alleen `app/` veranderen. PHP, `sw.js` en `.htaccess` liggen vast (`TREK_VAST`), html en svg komen er niet in.
- `/trek/` heeft een strenge Content-Security-Policy zonder losse scripts, en COOP: een venster met wp-admin is voor de app onbereikbaar.
- De service worker zet de beveiligingskoppen altijd opnieuw op de pagina uit de opslag.
- Nagespeeld: `test/inbraak.php` (24 pogingen), `test/afscherming.js`, `test/server.sh` (echte Apache), `test/bijwerken.sh` (WordPress werkt zichzelf bij, met beide zip-lezers).
- Niet te garanderen: niemand kan beloven dat iets onhackbaar is. Tweestapsverificatie op GitHub en WordPress blijft het belangrijkst.
