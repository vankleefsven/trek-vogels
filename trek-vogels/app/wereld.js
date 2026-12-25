// De wereld, trekroute voor trekroute. Elke route heeft stops; r is de code van een stop en komt terug in alle gegevens.
// De eerste route zit in de app zelf. De andere staan in een eigen pakket: gebied-<id>.js. Dat komt pas binnen als je de route kiest.
// op = lengte- en breedtegraad.
'use strict';
const ROUTES = [
  {
    id: 'grutto',
    naam: 'De grutto',
    van: 'Friesland naar Senegal',
    gezicht: 'grutto',
    uitleg: 'Elke zomer steekt de grutto Europa en de Sahara over, naar de rijstvelden en moerassen van West-Afrika.',
    stops: [
      { r: 'n', naam: 'Friesland', land: 'Nederland', gezicht: 'grutto', op: [5.6, 53] },
      { r: 'e', naam: 'Extremadura', land: 'Spanje', gezicht: 'bijeneter', op: [-5.9, 39.1] },
      { r: 'm', naam: 'Souss-Massa', land: 'Marokko', gezicht: 'flamingo', op: [-9.6, 30] },
      { r: 's', naam: 'Djoudj', land: 'Senegal', gezicht: 'zeearend', op: [-16.2, 16.4] }
    ]
  },
  {
    id: 'rosse',
    naam: 'De rosse grutto',
    van: 'Alaska naar Nieuw-Zeeland',
    gezicht: 'rosse',
    pakket: true,
    aantal: 20,
    mb: 3,
    uitleg: 'In één keer over de Stille Oceaan, dagen en nachten achter elkaar, zonder te landen.',
    stops: [
      { r: 'ak', naam: 'Alaska', land: 'Verenigde Staten', waar: 'Alaska', gezicht: 'zeearend-am', op: [-162, 60.5] },
      { r: 'nz', naam: 'Nieuw-Zeeland', land: 'Oceanië', waar: 'Nieuw-Zeeland', gezicht: 'kea', op: [175, -38.5] }
    ]
  },
  {
    id: 'kolibrie',
    naam: 'De robijnkeelkolibrie',
    van: 'Ontario naar Costa Rica',
    gezicht: 'robijnkeelkolibrie',
    pakket: true,
    aantal: 20,
    mb: 5,
    uitleg: 'Een vogel van drie gram, in één vlucht van twintig uur over de Golf van Mexico.',
    stops: [
      { r: 'on', naam: 'Ontario', land: 'Canada', waar: 'Ontario', gezicht: 'rode-kardinaal', op: [-79.5, 44.2] },
      { r: 'cr', naam: 'Costa Rica', land: 'Midden-Amerika', waar: 'Costa Rica', gezicht: 'zwavelborsttoekan', op: [-84.1, 9.9] }
    ]
  },
  {
    id: 'amoervalk',
    naam: 'De amoerroodpootvalk',
    van: 'India naar Zuid-Afrika',
    gezicht: 'amoervalk',
    pakket: true,
    aantal: 20,
    mb: 5,
    uitleg: 'Een kleine valk die elk najaar van Azië via India en de Arabische Zee naar Afrika vliegt.',
    stops: [
      { r: 'in', naam: 'India', land: 'Azië', waar: 'India', gezicht: 'neushoornvogel', op: [94, 26] },
      { r: 'za', naam: 'Zuid-Afrika', land: 'Afrika', waar: 'Zuid-Afrika', gezicht: 'secretarisvogel', op: [27, -28] }
    ]
  }
];
