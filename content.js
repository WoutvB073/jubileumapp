/*
  ============================================================
  CONTENT.JS — alle persoonlijke inhoud van de app
  ============================================================
  Hier staat alles wat over jullie tweeën gaat. De code van de
  spelletjes hoef je niet aan te raken.

  Spelregels voor dit bestand:
  - Tekst staat altijd tussen aanhalingstekens: 'zo' of "zo".
    Wil je een ' in je tekst? Gebruik dan "dubbele" aanhalingstekens
    eromheen: "Davinia's lievelingseten".
  - Na elk item in een lijst komt een komma.
  - Foto's: zet ze in de map images/ (verkleind, zie README in die map)
    en schrijf hier het pad, bijvoorbeeld 'images/foto-07.jpg'.
  - Zoek op "TODO" om te zien wat je nog moet invullen.
  - Opgeslagen en de app doet raar? Waarschijnlijk een komma of
    aanhalingsteken vergeten. Vraag Claude om te helpen zoeken.

  De reacties na een antwoord ('reactie') zijn een voorzet van Claude.
  Pas ze vooral aan naar je eigen woorden.
*/

self.CONTENT = {

  // ----------------------------------------------------------
  // ALGEMEEN
  // ----------------------------------------------------------
  algemeen: {
    naamZij: 'Davinia',
    naamIk: 'Wout',
    // De dag dat jullie officieel samen zijn: 22 november 2025.
    samenSinds: '2025-11-22',
    // Terugkerende thema's in de hele app.
    onsGetal: 22,
    onsPlekje: 'de Maas',
    // Korte tekst bovenaan het hoofdmenu.
    welkom: 'Een jaar samen in een paar spelletjes. Succes 😁',
  },

  // ----------------------------------------------------------
  // FEITEN OVER ONS
  // ----------------------------------------------------------
  // Niet voor één spel, maar als bron voor alle spellen (en voor Claude,
  // als er later nieuwe vragen of hints bij moeten komen).
  feiten: {
    begin: 'We kenden elkaar via school. Het echte contact begon toen Wout haar een DM stuurde op Instagram (zie thailand).',
    thailand: 'Zomer 2025 waren we allebei in Thailand: Wout in Phuket, Davinia trok rond. Wout zag haar story uit Thailand en vroeg waar ze ergens zat; dat was zijn eerste DM. Daarna veel online gepraat; ongeveer een maand na die DM de eerste date in Nederland.',
    lavaCake: 'Allebei fan van de lava cakejes van de 7-Eleven in Thailand.',
    eersteZoen: 'Bij de eerste zoen had Wout haar polsen vast, en Davinia zei "wow flashbacks". Super domme opmerking.',
    carnaval: 'Carnaval: allebei een Oeteldonk-jasje aan, Davinia ook met een skibril en iets op haar hoofd.',
    utrecht: 'Half jaar in Utrecht: eten en shoppen, avondeten bij een Italiaan aan de gracht, en dat eten was heel vies.',
    skien: 'Skiën in juli: indoor, ergens in Limburg (Davinia haar cadeau voor Wout).',
    winterEfteling: 'Winter Efteling: leuke dag met achtbanen en overal lekker eten, maar Wout had het heel koud.',
    slagharen: 'Slagharen: Wout sliep in het huisje van de Angels, samen met Davinia, de andere meiden en Siem. Hij keek alle shows en hing daarna zelf rond in het park.',
    busongeluk: 'Het busongeluk op Malta: de bus botste tegen een auto.',
    mdina: 'In Mdina had Wout een flinke blaar door zijn loafers, dus liep hij op blote voeten verder.',
    typischDavinia: 'Maakt veel foto\'s, is altijd super positief, vindt zichzelf erg grappig en lacht om haar eigen grappen voordat ze af zijn. Doet Wout na als hij "godverdomme" zegt. Probeert internettermen als "romig" te gebruiken, maar is daar heel slecht in.',
    warmKoud: 'Wout heeft het snel heet, Davinia snel koud.',
    telefoon: 'Als Wout even op zijn telefoon zit, speelt Davinia een geluidje af dat begint met "when your partner spends more time on his phone".',
    teLaat: 'Davinia is vaak te laat (tijd vergeten, iets vergeten en terug moeten, nog omkleden of opmaken). Wout wacht netjes, maar benoemt het wel vaak.',
    // Hooguit in 1 of 2 korte, nuchtere zinnen gebruiken:
    waardering: 'Wat Wout aan haar waardeert: haar positiviteit en hoe hard ze voor alles werkt.',
    jaarTwee: 'Jaar twee: in ieder geval weer op vakantie.',
    eersteDate: "Een terras met een arcadehal erbij, daarna een ijsje bij de McDonald's en opgegeten bij de Maas.",
    tweedeDate: 'Samen brownies gebakken.',
    derdeDate: "De eerste kus, 's avonds buiten liggend bij de Maas.",
    officieel: '22 november: officieel samen, in de auto bij de Maas (buiten was het te koud om uit te stappen). Die dag hadden ze hun eerste date nagedaan. Altijd "officieel samen" schrijven.',
    onsGetal: '22 was al het getal van Davinia, nog voordat we samen waren; nu is het ons getal. Niet schrijven dat 22 pas door onze datum ons getal werd. De Maas is ons plekje.',
    etenSamen: "Af en toe McDonald's, en aardbeien met chocola.",
    malta: "Malta, 30 juli t/m 6 augustus, hotel in Qawra. Valletta, Mdina, een waterpark (dat was drama), op 3 augustus een boottocht vanuit Mgarr naar Comino en de Blue Lagoon, een busongeluk (nu een grappig verhaal), 's avonds cocktails met vragenspellen. De sudoku's deden we samen in het vliegtuig naar Malta (niet bij het ontbijt, aan het zwembad of bij de cocktails).",
    drinken: 'Wout drinkt nooit bier.',
    optreden: 'Davinia treedt op (o.a. met de Angels, een illusionistengroep); Wout gaat soms kijken.',
    // Momenten door het jaar heen, in volgorde.
    momenten: [
      '6 dec 2025: uit eten met het gezin van Wout.',
      '22 dec 2025: kerstmarkt in Düsseldorf, Wouts verjaardagscadeau voor Davinia, samen met een kerstpyjama. In het reuzenrad zaten we niet met z\'n tweeën in de gondel. Wout moest er zelf ook een aan, en dat deed hij niet graag.',
      "24 dec 2025 (kerstavond): uit eten met Davinia's gezin en haar oma.",
      'Kerst 2025 samen gevierd.',
      '31 dec 2025: oud & nieuw met de vrienden van Wout.',
      '10 jan 2026: verjaardagsfeest van Davinia en haar ouders samen; Wout ontmoette daar veel van haar familie.',
      '26 jan 2026: samen naar de Winter Efteling (foto met Jokie bij Carnaval Festival).',
      '14 feb 2026 (Valentijnsdag): concert van CHO in de Ziggo Dome.',
      '15 feb 2026: carnaval samen.',
      '16 apr 2026: dagje bollenvelden (Tulip Experience Amsterdam), samen in de gele klomp.',
      '24 t/m 26 apr 2026: Wout 3 dagen bij Davinia in Slagharen, waar ze optrad met de Angels.',
      '22 mei 2026: half jaar samen, dagje Utrecht.',
      '4 jul 2026: festival Vunzige Deuntjes, waar Davinia zelf moest dansen (Wout stond te kijken).',
      'Davinia heeft ook op Zwarte Cross gedanst; daar was Wout niet bij.',
      '25 jul 2026: BBQ bij vrienden van haar gezin, daarna de kermis in Tilburg.',
      '27 jul 2026: indoor skiën, het verjaardagscadeau van Davinia voor Wout.',
      '30 jul t/m 6 aug 2026: Malta (3 aug: boottocht vanuit Mgarr naar Comino en de Blue Lagoon; UNO was het kaartspel van de vakantie).',
      '12 sep 2026: feest van de oom en tante van Wout.',
    ],
  },

  // ----------------------------------------------------------
  // UITLEG BIJ DE FOTO'S
  // ----------------------------------------------------------
  // Per foto uit images/: waar, wanneer, het verhaal erachter en een
  // bijschrift (voorstel van Claude in jouw stem; pas gerust aan).
  // Hiermee kiezen we welke foto bij welk spel past. Foto's met
  // overslaan: true gebruiken we nergens.
  fotoUitleg: {
    'foto-01': { plek: 'Restaurant, uit eten met mijn gezin', wanneer: '6 december 2025', verhaal: 'Samen uit eten met mijn gezin.', bijschrift: 'Etentje met mijn gezin. Je kwam terug, dus dat ging goed 😂' },
    'foto-02': { plek: 'Kerstmarkt Düsseldorf, in het reuzenrad', wanneer: '22 december 2025', verhaal: 'Kerstmarkt in Düsseldorf: mijn verjaardagscadeau voor jou, samen met een kerstpyjama. In de gondel zaten we niet met z\'n tweeën.', bijschrift: "Bovenin het reuzenrad, helaas met gezelschap 😂" },
    'foto-03': { plek: 'Düsseldorf, aan het water', wanneer: '22 december 2025', verhaal: 'Kerstmarkt in Düsseldorf, jouw verjaardagscadeau.', bijschrift: 'Düsseldorf, jouw verjaardag. Dikke jassen, goede dag.' },
    'foto-04': { plek: 'Düsseldorf, op de ijsbaan', wanneer: '22 december 2025', verhaal: 'Kerstmarkt in Düsseldorf, jouw verjaardagscadeau.', bijschrift: 'Op de schaatsbaan, en allebei nog overeind 😂' },
    'foto-05': { plek: 'Düsseldorf, op de ijsbaan', wanneer: '22 december 2025', verhaal: 'Kerstmarkt in Düsseldorf, jouw verjaardagscadeau.', bijschrift: 'Jouw verjaardagscadeau, maar ik vond het zelf ook top 😁' },
    'foto-06': { plek: 'Düsseldorf', wanneer: '22 december 2025', verhaal: 'Kerstmarkt in Düsseldorf, jouw verjaardagscadeau.', bijschrift: "Spiegelselfie in Düsseldorf. Jouw idee natuurlijk 😁" },
    'foto-07': { plek: 'Bij Davinia thuis', wanneer: '24 december 2025 (kerstavond)', verhaal: 'Bij jou thuis, net voordat we op kerstavond uit eten gingen met jouw gezin en je oma.', bijschrift: 'Kerstavond, klaar voor het eten met jouw gezin en je oma.' },
    'foto-08': { plek: 'Oud & nieuw met mijn vrienden', wanneer: '31 december 2025', verhaal: 'Oud & nieuw gevierd met mijn vrienden.', bijschrift: "2026 begon goed 😘" },
    'foto-09': { plek: 'Oud & nieuw met mijn vrienden', wanneer: '31 december 2025', verhaal: 'Oud & nieuw gevierd met mijn vrienden.', bijschrift: '2026 in, met jou en mijn vrienden.' },
    'foto-10': { plek: 'Verjaardagsfeest van Davinia en haar ouders', wanneer: '10 januari 2026', verhaal: 'Het verjaardagsfeest van jou en je ouders samen, jij in een gouden jurk. Ik ontmoette daar veel van je familie.', bijschrift: "Jij in goud op je eigen feest. Logisch ook 😁" },
    'foto-11': { plek: 'Verjaardagsfeest van Davinia en haar ouders', wanneer: '10 januari 2026', verhaal: 'Het verjaardagsfeest van jou en je ouders samen, jij in een gouden jurk. Ik ontmoette daar veel van je familie.', bijschrift: "Jouw feest. Veel handen geschud, nog meer namen vergeten 😂" },
    'foto-12': { plek: 'Verjaardagsfeest van Davinia en haar ouders', wanneer: '10 januari 2026', verhaal: 'Het verjaardagsfeest van jou en je ouders samen, jij in een gouden jurk. Ik ontmoette daar veel van je familie.', bijschrift: 'Even een kus tussendoor 😘' },
    // Let op: onderaan staat een strip met andere mensen; bijsnijden voordat we hem gebruiken.
    'foto-13': { plek: 'Winter Efteling, attractie Carnaval Festival', wanneer: '26 januari 2026', verhaal: 'Samen naar de Winter Efteling; attractiefoto bij Carnaval Festival.', bijschrift: "Winter Efteling. Mooie dag, koudste dag 🥲" },
    'foto-14': { plek: 'Winter Efteling', wanneer: '26 januari 2026', verhaal: 'Samen naar de Winter Efteling.', bijschrift: 'Winter Efteling, mutsen op.' },
    'foto-15': { plek: 'Carnaval, verkleed', wanneer: '15 februari 2026', verhaal: 'Carnaval samen gevierd, een dag na CHO op Valentijnsdag.', bijschrift: "Carnaval in Oeteldonk. Jij met skibril, waarom ook niet 😂" },
    'foto-16': { plek: 'Bollenvelden (Tulip Experience Amsterdam), in de gele klomp', wanneer: '16 april 2026', verhaal: 'Dagje bollenvelden bij Tulip Experience Amsterdam.', bijschrift: "Wij in een klomp. Iemand moest het doen 😂" },
    'foto-17': { plek: 'Bollenvelden (Tulip Experience Amsterdam)', wanneer: '16 april 2026', verhaal: 'Dagje bollenvelden bij Tulip Experience Amsterdam.', bijschrift: 'Ingelijst tussen de tulpen. Kan zo aan de muur 😍' },
    'foto-18': { plek: 'Bollenvelden, langs de weg', wanneer: '16 april 2026', verhaal: 'Dagje bollenvelden bij Tulip Experience Amsterdam.', bijschrift: 'Duim omhoog, tong uit. Jij dan 😂' },
    // Bijna dezelfde foto als foto-16 (met balken van een story): liever niet gebruiken.
    'foto-19': { plek: 'Bollenvelden (Tulip Experience Amsterdam), in de gele klomp', wanneer: '16 april 2026', verhaal: 'Dagje bollenvelden bij Tulip Experience Amsterdam.', bijschrift: "Nog een keer in de klomp. Jij was nog niet tevreden 😂" },
    'foto-20': { plek: 'Slagharen, op het podium na de show van de Angels', wanneer: '24 t/m 26 april 2026', verhaal: 'Drie dagen bij jou in Slagharen, waar je optrad met de Angels.', bijschrift: "Slagharen, tussen de shows door 🫡" },
    'foto-21': { plek: 'Concert van CHO in de Ziggo Dome', wanneer: '14 februari 2026 (Valentijnsdag)', verhaal: 'Op Valentijnsdag samen naar CHO in de Ziggo Dome.', bijschrift: 'CHO op Valentijnsdag ❤️' },
    'foto-22': { plek: 'Festival Vunzige Deuntjes, na het dansen', wanneer: '4 juli 2026', verhaal: 'Jij moest dansen op Vunzige Deuntjes; daarna samen over het festival.', bijschrift: 'Net klaar met dansen en nog steeds energie over 😂' },
    'foto-23': { plek: 'Festival Vunzige Deuntjes, na het dansen', wanneer: '4 juli 2026', verhaal: 'Jij moest dansen op Vunzige Deuntjes; daarna samen over het festival.', bijschrift: 'Een kus voor de danseres 😘' },
    'foto-24': { plek: 'Festival Vunzige Deuntjes, na het dansen', wanneer: '4 juli 2026', verhaal: 'Jij moest dansen op Vunzige Deuntjes; daarna samen over het festival.', bijschrift: 'Optreden zit erop, nu het festival nog.' },
    'foto-25': { plek: 'Festival Vunzige Deuntjes, na het dansen', wanneer: '4 juli 2026', verhaal: 'Jij moest dansen op Vunzige Deuntjes; daarna samen over het festival.', bijschrift: 'Na het dansen even samen.' },
    'foto-26': { plek: 'Kermis in Tilburg', wanneer: '25 juli 2026', verhaal: 'Na de BBQ bij vrienden van jouw gezin samen naar de kermis in Tilburg.', bijschrift: 'Kermis Tilburg, na de BBQ.' },
    'foto-27': { plek: 'Kermis in Tilburg', wanneer: '25 juli 2026', verhaal: 'Na de BBQ bij vrienden van jouw gezin samen naar de kermis in Tilburg.', bijschrift: "Even pauze op de kermis 👍" },
    'foto-28': { plek: 'Indoor skibaan, in de stoeltjeslift', wanneer: '27 juli 2026', verhaal: 'Indoor skiën: jouw verjaardagscadeau voor mij.', bijschrift: "Skiën in juli, in Limburg. Jouw cadeau, top 👍" },
    'foto-29': { plek: 'Parkeergarage, op weg naar Malta', wanneer: '30 juli 2026', verhaal: 'Vertrek naar Malta: een week samen in Qawra.', bijschrift: 'Koffers in de auto, op naar Malta.' },
    'foto-30': { plek: 'Malta, boulevard van Qawra/Buġibba bij zonsondergang', wanneer: '30 juli t/m 6 augustus 2026', verhaal: 'Een week Malta, hotel in Qawra.', bijschrift: 'Zonsondergang in Qawra. Prima uitzicht 😍' },
    // Let op: er zit een vlekje op de lens (op zijn knie); foto-32 is dezelfde dag en mooier.
    'foto-31': { plek: 'Malta, Mdina (de stille stad)', wanneer: '30 juli t/m 6 augustus 2026', verhaal: 'Samen door de steegjes van Mdina.', bijschrift: 'Mdina. Jij wist vast de weg 😂' },
    'foto-32': { plek: 'Malta, Mdina, voor een rode deur', wanneer: '30 juli t/m 6 augustus 2026', verhaal: 'Samen door de steegjes van Mdina.', bijschrift: 'Mdina, en nog steeds niet verdwaald 😁' },
    'foto-33': { plek: 'Malta, een dorpsfeest (festa) met banieren en lichtjes', wanneer: '30 juli t/m 6 augustus 2026', verhaal: "'s Avonds door een versierde straat tijdens een Maltees dorpsfeest.", bijschrift: 'Dorpsfeest op Malta, de hele straat versierd.' },
    'foto-34': { plek: 'Malta, boottocht naar Comino, op een supboard in de Blue Lagoon', wanneer: '3 augustus 2026', verhaal: 'Boottocht vanuit Mgarr naar Comino; vanaf de boot de Blue Lagoon in.', bijschrift: 'De Blue Lagoon, zo blauw dat het nep leek.' },
    'foto-35': { plek: 'Malta, boottocht naar Comino, bij de kliffen', wanneer: '3 augustus 2026', verhaal: 'Boottocht vanuit Mgarr naar Comino, langs kliffen en grotten.', bijschrift: 'Kliffen en grotten bij Comino.' },
    'foto-36': { plek: 'Malta, boottocht naar Comino, suppen langs de kust', wanneer: '3 augustus 2026', verhaal: 'Boottocht vanuit Mgarr naar Comino; samen suppen langs de rotsen.', bijschrift: 'Samen op één board: ik peddel, jij kijkt 😂' },
    'foto-37': { plek: 'Malta, boottocht naar Comino, met kleimaskers op', wanneer: '3 augustus 2026', verhaal: 'Boottocht vanuit Mgarr naar Comino; samen met een groen kleimasker op de boot.', bijschrift: "Kleimaskers op. Niet de mooiste foto van de vakantie 💀" },
    'foto-38': { plek: 'Malta, dakterras met zwembad van ons hotel in Qawra', wanneer: '30 juli t/m 6 augustus 2026', verhaal: 'Ons hotel in Qawra had een dakterras met zwembad.', bijschrift: 'Dakterras met zwembad van ons hotel in Qawra.' },
    'foto-39': { plek: 'Feest van mijn oom en tante', wanneer: '12 september 2026', verhaal: 'Samen op het feest van mijn oom en tante.', bijschrift: 'Feest bij mijn oom en tante. Ik had de beste date mee ❤️' },
  },

  // ----------------------------------------------------------
  // 2. QUIZ OVER ONS
  // ----------------------------------------------------------
  // Meerkeuzevragen. 'goed' is het nummer van het goede antwoord,
  // beginnend bij 0 (0 = eerste optie, 1 = tweede, enz.).
  // Hieronder staat het goede antwoord overal als eerste; de app
  // husselt de opties bij elk spelletje zelf door elkaar.
  //
  // 'foto' mag je weglaten. 'reactie' verschijnt na het antwoorden.
  // 'fotoNa': een foto die pas ná het antwoord verschijnt (onder de reactie),
  // voor vragen waar de foto het antwoord zou verraden.
  quiz: [
    {
      vraag: 'Hoe begon ons echte contact?',
      opties: ['Wout stuurde een DM op Instagram', 'Davinia stuurde een Snapchat', 'We spraken af na school', 'Via een vriendin'],
      goed: 0,
      reactie: 'Eén DM en kijk waar we nu zijn 😁',
    },
    {
      vraag: 'Waar zaten we op onze eerste date?',
      opties: ['Op een terras met een arcadehal', 'In de bioscoop', 'Bij het bowlen', 'In een restaurant'],
      goed: 0,
      reactie: 'Terras en arcadehal. Had ik goed geregeld 👍',
    },
    {
      vraag: 'Waar aten we ons eerste ijsje op?',
      opties: ['Bij de Maas', 'In het park', 'In de auto', 'Op het terras'],
      goed: 0,
      reactie: 'Bij de Maas, en sindsdien is dat ons plekje.',
    },
    {
      vraag: 'Wat deden we op onze tweede date?',
      opties: ['Brownies bakken', 'Pizza bestellen', 'Film kijken', 'Shoppen'],
      goed: 0,
      reactie: 'Brownies bakken, en jij wilde daarna nog steeds een derde date 😂',
    },
    {
      vraag: 'Waar was onze eerste kus?',
      opties: ["Bij de Maas, 's avonds buiten", 'In de auto', 'Bij het afscheid op de eerste date', 'Bij jou thuis'],
      goed: 0,
      reactie: 'Bij de Maas, \'s avonds. Waar anders ❤️',
    },
    {
      vraag: 'Op welke date was onze eerste kus?',
      opties: ['De derde', 'De eerste', 'De tweede', 'De vijfde'],
      goed: 0,
      reactie: 'Pas op de derde date, ik nam mijn tijd 🥲',
    },
    {
      vraag: 'Wanneer werden we officieel?',
      opties: ['22 november', '22 oktober', '12 november', '2 december'],
      goed: 0,
      reactie: '22 november, die vergeet ik niet meer ❤️',
    },
    {
      vraag: 'Wat deden we op de dag dat we officieel samen werden?',
      opties: ['Onze eerste date naspelen', 'Uit eten', 'Naar de film', 'Een dagje weg'],
      goed: 0,
      reactie: 'Zelfde date als de eerste keer, alleen met een beter einde 😘',
    },
    {
      vraag: 'Waar maakten we het officieel?',
      opties: ['In de auto bij de Maas', 'Op het terras', 'Bij jou thuis', 'Op een bankje in de stad'],
      goed: 0,
      reactie: 'Bij de Maas, maar wel in de auto. Te koud om uit te stappen 😂',
    },
    {
      vraag: 'In welke plaats op Malta zat ons hotel?',
      foto: 'images/foto-30.jpg',
      opties: ['Qawra', 'Valletta', 'Sliema', 'Mdina'],
      goed: 0,
      reactie: 'Qawra. Knap dat jij dat nog weet 😁',
    },
    {
      vraag: 'Van wanneer tot wanneer waren we op Malta?',
      foto: 'images/foto-29.jpg',
      opties: ['30 juli t/m 6 augustus', '22 t/m 29 juli', '1 t/m 8 augustus', '6 t/m 13 augustus'],
      goed: 0,
      reactie: 'Een week Malta, en toen moesten we gewoon weer naar huis.',
    },
    {
      vraag: 'Welke lekkernij eten we graag samen?',
      opties: ['Aardbeien met chocola', 'Pannenkoeken', 'Sushi', 'Popcorn'],
      goed: 0,
      reactie: 'Aardbeien met chocola. Altijd goed 😍',
    },
    {
      vraag: "Wat deden we 's avonds op Malta bij de cocktails?",
      opties: ['Vragenspellen', 'Karaoke', 'Kaarten', 'Dansen'],
      goed: 0,
      reactie: 'Cocktails en vragenspellen, en ik dacht dat ik alles al van je wist 🥲',
    },
    {
      vraag: 'Wat ging er mis op Malta?',
      opties: ['We hadden een busongeluk', 'We misten ons vliegtuig', 'We raakten de hotelsleutel kwijt', 'Alles regende weg'],
      goed: 0,
      reactie: 'Toen niet grappig, nu wel 😂',
    },
    {
      vraag: 'Wat is ons getal?',
      opties: ['22', '7', '11', '14'],
      goed: 0,
      reactie: '22. Makkelijkste vraag van de quiz ❤️',
    },
    {
      vraag: 'Naar welke stad gingen we voor de kerstmarkt?',
      foto: 'images/foto-04.jpg',
      opties: ['Düsseldorf', 'Keulen', 'Aken', 'Maastricht'],
      goed: 0,
      reactie: 'Düsseldorf, jouw verjaardagscadeau. Goed gedaan van mezelf 👍',
    },
    {
      vraag: 'Wat kreeg je naast de kerstmarkt nog voor je verjaardag?',
      foto: 'images/foto-06.jpg',
      opties: ['Een kerstpyjama', 'Een kerstmuts', 'Een fotoboek', 'Een sieraad'],
      goed: 0,
      reactie: 'Een kerstpyjama. Die ik zelf ook aan moest, helaas 🥲',
    },
    {
      vraag: 'Naar welk concert gingen we op Valentijnsdag?',
      foto: 'images/foto-21.jpg',
      opties: ['CHO in de Ziggo Dome', 'Snelle in de Ziggo Dome', 'CHO in AFAS Live', 'Kris Kross Amsterdam in de Ziggo Dome'],
      goed: 0,
      reactie: 'Valentijnsdag in de Ziggo Dome. Prima geregeld 👍',
    },
    {
      vraag: 'Waar gingen we heen toen we een half jaar samen waren?',
      opties: ['Utrecht', 'Amsterdam', 'Rotterdam', 'Den Bosch'],
      goed: 0,
      reactie: 'Een half jaar samen, dus een dagje Utrecht.',
    },
    {
      vraag: 'Hoeveel dagen was ik bij je in Slagharen?',
      opties: ['3', '1', '2', '5'],
      goed: 0,
      reactie: 'Drie dagen, en ik heb elke show gezien 🫡',
    },
    {
      vraag: 'Met welke groep trad je op in Slagharen?',
      foto: 'images/foto-20.jpg',
      opties: ['De Angels', 'De Stars', 'De Illusions', 'De Magics'],
      goed: 0,
      reactie: 'De Angels. Ik ken de shows inmiddels uit mijn hoofd 😂',
    },
    {
      vraag: 'Op welk festival danste je terwijl ik stond te kijken?',
      foto: 'images/foto-24.jpg',
      opties: ['Vunzige Deuntjes', 'Pinkpop', 'Lowlands', 'Defqon'],
      goed: 0,
      reactie: 'Jij moest dansen, ik hoefde alleen maar te kijken 😁',
    },
    {
      vraag: 'Waar gingen we heen na de BBQ bij vrienden van je gezin?',
      fotoNa: 'images/foto-27.jpg',
      opties: ['De kermis in Tilburg', 'Het strand', 'Naar huis', 'De kermis in Den Bosch'],
      goed: 0,
      reactie: 'Eerst de BBQ, daarna de kermis in Tilburg 🎉',
    },
    {
      vraag: 'Waar vertrok onze boottocht op Malta?',
      foto: 'images/foto-37.jpg',
      opties: ['Mgarr', 'Valletta', 'Sliema', 'Qawra'],
      goed: 0,
      reactie: 'Vanuit Mgarr. Daarna Comino en de Blue Lagoon 😍',
    },
    {
      vraag: 'Met wie vierden we oud & nieuw?',
      foto: 'images/foto-08.jpg',
      opties: ['Met mijn vrienden', 'Met jouw familie', "Met z'n tweeën", 'Met mijn familie'],
      goed: 0,
      reactie: 'Met mijn vrienden. Je bent er nog, dus het viel mee 😂',
    },
    {
      vraag: 'Waar stonden we op 16 april samen in een gigantische gele klomp?',
      fotoNa: 'images/foto-18.jpg',
      opties: ['Bij de bollenvelden', 'In Volendam', 'In de Efteling', 'Op de kermis'],
      goed: 0,
      reactie: 'Een gele klomp voor twee. Typisch Nederland 😂',
    },
    {
      vraag: 'Wat gaf jij mij voor mijn verjaardag?',
      fotoNa: 'images/foto-28.jpg',
      opties: ['Samen indoor skiën', 'Concertkaartjes', 'Een weekendje weg', 'Een horloge'],
      goed: 0,
      reactie: 'Skiën in juli. Beste cadeau ooit ❤️',
    },
    {
      vraag: 'Welk kaartspel speelden we het meest op Malta?',
      opties: ['UNO', 'Pesten', 'Klaverjassen', 'Poker'],
      goed: 0,
      reactie: 'UNO. Wie er won, laat ik maar in het midden 😁',
    },
    {
      vraag: "Waar was jij toen ik je mijn eerste berichtje stuurde?",
      opties: ["In Thailand","Op Malta","Thuis","In Spanje"],
      goed: 0,
      reactie: "In Thailand, en ik zat er toevallig ook 😁",
    },
    {
      vraag: "Waar zat ik toen in Thailand?",
      opties: ["Phuket","Bangkok","Koh Samui","Chiang Mai"],
      goed: 0,
      reactie: "Phuket. Jij reisde rond, ik bleef lekker zitten 😴",
    },
    {
      vraag: "Waar reageerde ik op in mijn eerste DM?",
      opties: ["Je story uit Thailand","Een foto van je","Een post over dansen","Niks, ik stuurde gewoon \"hey\""],
      goed: 0,
      reactie: "Je story uit Thailand. Perfect excuus voor een berichtje 😁",
    },
    {
      vraag: "Hoelang na mijn eerste DM was onze eerste date?",
      opties: ["Ongeveer een maand","Een week","Drie maanden","Een half jaar"],
      goed: 0,
      reactie: "Eerst een maand online kletsen, daarna pas een date 🥲",
    },
    {
      vraag: "Wat zei jij bij onze eerste zoen?",
      opties: ["\"Wow flashbacks\"","\"Eindelijk\"","\"Wauw\"","Niks, je was sprakeloos"],
      goed: 0,
      reactie: "Wow flashbacks. Nog steeds de domste opmerking ooit 😂",
    },
    {
      vraag: "Wat was er mis met de Italiaan in Utrecht?",
      opties: ["Het eten was vies","Hij was dicht","We moesten een uur wachten","Ze hadden geen pizza"],
      goed: 0,
      reactie: "Mooi plekje aan de gracht, vies eten 😂",
    },
    {
      vraag: "Wat hadden we allebei aan met carnaval?",
      opties: ["Een Oeteldonk-jasje","Een kikkerpak","Een cowboyhoed","Een pyjama"],
      goed: 0,
      reactie: "Allebei een Oeteldonk-jasje, jij nog met een skibril erbij 😂",
    },
    {
      vraag: "Waar botste de bus op Malta tegen?",
      opties: ["Een auto","Een muur","Een andere bus","Een scooter"],
      goed: 0,
      reactie: "Tegen een auto. Vakantie met een verhaal erbij 😂",
    },
    {
      vraag: "Welke snack uit Thailand vonden we allebei geweldig?",
      opties: ["De lava cakejes van de 7-Eleven","Mango sticky rice","Pad thai","Kokosijs"],
      goed: 0,
      reactie: "Lava cakejes van de 7-Eleven. We hadden al iets gemeen voordat we elkaar spraken 😍",
    },
    {
      vraag: "Waar sliep ik in Slagharen?",
      opties: ["In het huisje met de Angels","In een hotel","In de auto","Bij vrienden in de buurt"],
      goed: 0,
      reactie: "Drie dagen met de Angels. Ik heb het overleefd, Siem maakte het niet makkelijker 💀",
    },
    {
      vraag: "Waar kun jij het slechtst tegen?",
      opties: ["In je nek ademen","Kietelen","Koude handen","Harde muziek"],
      goed: 0,
      reactie: "In je nek ademen. Daarom doe ik het ook zo vaak 😁",
    },
  ],

  // ----------------------------------------------------------
  // 3. WIE VAN ONS TWEE?
  // ----------------------------------------------------------
  // 'antwoord' is 'Wout', 'Davinia' of 'Allebei'.
  wieVanOns: [
    { stelling: 'Wie is meestal te laat?',                            antwoord: 'Davinia', reactie: 'Ik reken er gewoon tien minuten bij 😂' },
    { stelling: 'Wie valt als eerste in slaap bij een film?',         antwoord: 'Davinia', reactie: "Niet altijd, maar vaak genoeg om deze te winnen 😴" },
    { stelling: 'Wie heeft het langst nodig om zich klaar te maken?', antwoord: 'Davinia', reactie: 'Ik zit al klaar, jij nog lang niet 😴' },
    { stelling: 'Wie zei als eerste "ik hou van jou"?',               antwoord: 'Wout',    reactie: 'Ik zei het eerst, dus ik win 😘' },
    { stelling: 'Wie kan nooit kiezen wat we gaan eten?',             antwoord: 'Allebei', reactie: "Allebei. Kiezen duurt langer dan het eten zelf 😂" },
    { stelling: 'Wie is het meest competitief?',                      antwoord: 'Allebei', reactie: 'Allebei, maar ik win vaker 😁' },
    { stelling: 'Wie kan beter koken?',                               antwoord: 'Davinia', reactie: "Jij. Officieel dan, ik kan het best, ik doe alleen de moeite niet 😁" },
    { stelling: "Wie maakt de meeste foto's?",                        antwoord: 'Davinia', reactie: 'Zonder jou had dit spel geen foto\'s gehad 😂' },
    { stelling: 'Wie is het eerst moe op een festival of feest?',     antwoord: 'Allebei', reactie: 'Allebei, alleen geeft niemand het als eerste toe 😴' },
    { stelling: 'Wie zou het eerst verdwalen in Mdina?',              antwoord: 'Davinia', reactie: "Jij. Al liep ik daar op blote voeten, dus ik had ook geen haast 💀" },
    { stelling: 'Wie stuurt de meeste berichtjes overdag?',           antwoord: 'Wout',    reactie: 'Ik, maar jij bent ook vaak aan het dansen 😁' },
    { stelling: "Wie had het koud in de Winter Efteling?", antwoord: 'Wout', reactie: "Ik, en ik heb het normaal juist snel heet 🥲" },
    { stelling: "Wie heeft het altijd snel koud?", antwoord: 'Davinia', reactie: "Jij. Ik heb het juist snel heet, dus samen komen we precies goed uit ❤️" },
    { stelling: "Wie lacht om z'n eigen grappen voordat ze af zijn?", antwoord: 'Davinia', reactie: "Jij, nog voordat de grap af is 😂" },
    { stelling: "Wie zit volgens de ander te veel op z'n telefoon?", antwoord: 'Wout', reactie: "Ik, volgens jou. Dat geluidje ken ik inmiddels uit mijn hoofd 😂" },
    { stelling: "Wie is het positiefst?", antwoord: 'Davinia', reactie: "Jij, altijd. Dat vind ik echt knap ❤️" },
  ],

  // ----------------------------------------------------------
  // 4. FOTOSPELLEN
  // ----------------------------------------------------------
  fotos: {
    // Memory: elke foto komt twee keer in het spel (8 foto's = 16 kaartjes).
    memory: [
      'images/foto-02.jpg',
      'images/foto-09.jpg',
      'images/foto-11.jpg',
      'images/foto-16.jpg',
      'images/foto-20.jpg',
      'images/foto-22.jpg',
      'images/foto-28.jpg',
      'images/foto-30.jpg',
    ],
    // Raad de plek of datum bij een foto. Het goede antwoord staat eerst; de app husselt.
    raadDePlek: [
      {
        foto: 'images/foto-03.jpg',
        vraag: "Wanneer is deze foto gemaakt?",
        opties: ["22 december 2025","24 december 2025","31 december 2025","26 januari 2026"],
        goed: 0,
        reactie: "Düsseldorf, jouw verjaardag. Koud, maar het was het waard 👍",
      },
      {
        foto: 'images/foto-07.jpg',
        vraag: "Welke avond was dit?",
        opties: ["Kerstavond 2025","Oud & nieuw","Jouw feest op 10 januari","Het feest van mijn oom en tante"],
        goed: 0,
        reactie: "Kerstavond, vlak voor het eten met jouw gezin en je oma.",
      },
      {
        foto: 'images/foto-10.jpg',
        vraag: "Op welk feest is deze foto gemaakt?",
        opties: ["Jouw feest op 10 januari","Oud & nieuw","Het feest van mijn oom en tante","Kerstavond"],
        goed: 0,
        reactie: "Het feest van jou en je ouders. Jij in goud, niet moeilijk te raden 😍",
      },
      {
        foto: 'images/foto-15.jpg',
        vraag: "Wanneer is deze foto gemaakt?",
        opties: ["15 februari 2026","14 februari 2026","26 januari 2026","10 januari 2026"],
        goed: 0,
        reactie: "Carnaval, de dag na Valentijnsdag 😂",
      },
      {
        foto: 'images/foto-17.jpg',
        vraag: "Wanneer stonden we in dit lijstje?",
        opties: ["16 april 2026","24 april 2026","22 mei 2026","4 juli 2026"],
        goed: 0,
        reactie: "Bollenvelden, 16 april. Wij in een lijstje, jouw idee natuurlijk 😁",
      },
      {
        foto: 'images/foto-26.jpg',
        vraag: "Wanneer is deze foto gemaakt?",
        opties: ["25 juli 2026","4 juli 2026","27 juli 2026","22 mei 2026"],
        goed: 0,
        reactie: "Kermis Tilburg, na de BBQ.",
      },
      {
        foto: 'images/foto-32.jpg',
        vraag: "Waar is deze foto gemaakt?",
        opties: ["Mdina","Valletta","Qawra","Sliema"],
        goed: 0,
        reactie: "Mdina. Die blaar vergeet ik nooit meer 😭",
      },
      {
        foto: 'images/foto-39.jpg',
        vraag: "Op welk feest is deze foto gemaakt?",
        opties: ["Het feest van mijn oom en tante","Jouw feest op 10 januari","Oud & nieuw","Vunzige Deuntjes"],
        goed: 0,
        reactie: "Het feest van mijn oom en tante, met jou als date ❤️",
      },
    ],
  },

  // ----------------------------------------------------------
  // 5. TIJDLIJN
  // ----------------------------------------------------------
  // De momenten staan hier in de JUISTE volgorde (oudste eerst).
  // vast: 'begin' en vast: 'eind' zijn het begin- en eindpunt van elke
  // ronde (22-11-2025 en 22-11-2026). Het spel kiest per ronde een paar
  // momenten daartussen en husselt ze door elkaar.
  // Momenten vóór het beginpunt (de eerste dates) zitten niet in de rondes,
  // maar staan wel in het overzicht van ons hele jaar aan het eind.
  // 'foto' mag je weglaten.
  tijdlijn: [
    { datum: "het begin", titel: "Een DM op Instagram", tekst: "Ik stuurde het eerste berichtje. Je mag me nog steeds bedanken 😁" },
    { datum: "eerste date", titel: "Terras, arcade, ijsje", tekst: "Terras, arcadehal en een ijsje bij de Maas." },
    { datum: "tweede date", titel: "Brownies bakken", tekst: "Samen brownies gebakken." },
    { datum: "derde date", titel: "Onze eerste kus", tekst: "'s Avonds buiten bij de Maas ❤️" },
    { datum: "22 november 2025", titel: "Officieel samen", tekst: "In de auto bij de Maas, na het naspelen van onze eerste date.", vast: 'begin' },
    { datum: "6 december 2025", titel: "Uit eten met mijn gezin", tekst: "Uit eten met mijn gezin. Je hebt het overleefd 😂", foto: 'images/foto-01.jpg' },
    { datum: "22 december 2025", titel: "Kerstmarkt Düsseldorf", tekst: "Jouw verjaardagscadeau, met een kerstpyjama erbij.", foto: 'images/foto-05.jpg' },
    { datum: "24 december 2025", titel: "Kerstavond", tekst: "Uit eten met jouw gezin en je oma.", foto: 'images/foto-07.jpg' },
    { datum: "31 december 2025", titel: "Oud & nieuw", tekst: "Het nieuwe jaar in met mijn vrienden en jou.", foto: 'images/foto-09.jpg' },
    { datum: "10 januari 2026", titel: "Feest van jou en je ouders", tekst: "Jij in een gouden jurk, ik ontmoette je hele familie 😁", foto: 'images/foto-12.jpg' },
    { datum: "26 januari 2026", titel: "Winter Efteling", tekst: "Winter Efteling. Mooie dag, koudste dag 🥲", foto: 'images/foto-13.jpg' },
    { datum: "14 februari 2026", titel: "CHO op Valentijnsdag", tekst: "CHO in de Ziggo Dome op Valentijnsdag.", foto: 'images/foto-21.jpg' },
    { datum: "15 februari 2026", titel: "Carnaval", tekst: "Carnaval in Oeteldonk. Jij met skibril, waarom ook niet 😂", foto: 'images/foto-15.jpg' },
    { datum: "16 april 2026", titel: "Bollenvelden", tekst: "Wij in een klomp. Iemand moest het doen 😂", foto: 'images/foto-16.jpg' },
    { datum: "24 april 2026", titel: "Slagharen", tekst: "Slagharen, tussen de shows door 🫡", foto: 'images/foto-20.jpg' },
    { datum: "22 mei 2026", titel: "Half jaar in Utrecht", tekst: "Een half jaar samen, dagje Utrecht." },
    { datum: "4 juli 2026", titel: "Vunzige Deuntjes", tekst: "Jij moest dansen, ik keek toe 😁", foto: 'images/foto-23.jpg' },
    { datum: "25 juli 2026", titel: "BBQ en kermis", tekst: "BBQ bij vrienden van jouw gezin, daarna de kermis in Tilburg.", foto: 'images/foto-26.jpg' },
    { datum: "27 juli 2026", titel: "Indoor skiën", tekst: "Skiën in juli, in Limburg. Jouw cadeau, top 👍", foto: 'images/foto-28.jpg' },
    { datum: "30 juli 2026", titel: "Malta", tekst: "Malta. Blue Lagoon, blote voeten in Mdina en een bus tegen een auto 💀", foto: 'images/foto-30.jpg' },
    { datum: "12 september 2026", titel: "Feest oom en tante", tekst: "Feest bij mijn oom en tante.", foto: 'images/foto-39.jpg' },
    { datum: "22 november 2026", titel: "Eén jaar samen", tekst: "Jaar één zit erop ❤️", vast: 'eind' },
  ],

  // ----------------------------------------------------------
  // 6. WOORDSPEL
  // ----------------------------------------------------------
  woordspel: {
    // Wordle: precies 5 letters, zonder spaties of accenten.
    // 'uitleg' (en 'foto', mag weg) verschijnt als het woord geraden is.
    // Let op: woorden met IJ (zoals IJSJE) laten we hier weg, want IJ
    // telt in het Nederlands soms als één letter en dat is verwarrend
    // in een lettergokspel. In galgje en de woordzoeker behandelen we
    // IJ gewoon als twee losse letters: I en J.
    wordle: [
      { woord: "MALTA", uitleg: "Onze eerste vakantie samen.", foto: 'images/foto-30.jpg' },
      { woord: "QAWRA", uitleg: "Daar stond ons hotel, met dakterras.", foto: 'images/foto-38.jpg' },
      { woord: "MDINA", uitleg: "Mdina. Mooie stad, slechte schoenkeuze 💀", foto: 'images/foto-32.jpg' },
      { woord: "KERST", uitleg: "Onze eerste kerst samen ❤️", foto: 'images/foto-02.jpg' },
      { woord: "SAMEN", uitleg: "Al een jaar, en je bent nog niet van me af 😂", foto: 'images/foto-09.jpg' },
      { woord: "KUSJE", uitleg: "Pas op de derde date. Ik nam mijn tijd 😁" },
      { woord: "ZOMER", uitleg: "Festivals, kermis en Malta.", foto: 'images/foto-22.jpg' },
      { woord: "FEEST", uitleg: "Jij in goud op je eigen feest. Logisch ook 😁", foto: 'images/foto-10.jpg' },
      { woord: "CHOCO", uitleg: "Hoort bij de aardbeien." },
      { woord: "KLOMP", uitleg: "Klomp. Jij wilde er nog een foto in 😂", foto: 'images/foto-16.jpg' },
    ],
    // Galgje (met een smeltend ijsje): mag langer zijn, spaties mogen.
    // 'hint' staat erbij tijdens het raden, 'herinnering' (en 'foto') daarna.
    galgje: [
      { woord: "BROWNIES", hint: "Wat we bakten op onze tweede date", herinnering: "Tweede date. Je wilde daarna nog een derde, dus zo slecht waren ze niet 😂" },
      { woord: "RELATIE", hint: "Wat we sinds 22 november officieel hebben", herinnering: "22 november in de auto bij de Maas, officieel samen ❤️" },
      { woord: "BLUE LAGOON", hint: "Dat blauwe water bij Comino", herinnering: "Met de boot naar Comino, water zo blauw dat het nep leek.", foto: 'images/foto-34.jpg' },
      { woord: "AARDBEIEN", hint: "Met chocola, natuurlijk", herinnering: "Met chocola, anders telt het niet." },
      { woord: "INSTAGRAM", hint: "Waar ons eerste berichtje stond", herinnering: "Daar begon het, met mijn DM 😁" },
      { woord: "BOOTTOCHT", hint: "Een van onze leukste dagen op Malta", herinnering: "Vanuit Mgarr naar Comino, met kleimaskers en suppen.", foto: 'images/foto-35.jpg' },
      { woord: "KERSTMARKT", hint: "Jouw verjaardagscadeau in Düsseldorf", herinnering: "Düsseldorf, jouw verjaardagscadeau. Met reuzenrad en schaatsbaan erbij.", foto: 'images/foto-04.jpg' },
      { woord: "SLAGHAREN", hint: "Drie dagen bij jou, jij op het podium", herinnering: "Slagharen, tussen de shows door 🫡", foto: 'images/foto-20.jpg' },
      { woord: "KERSTPYJAMA", hint: "Het cadeautje dat erbij hoorde", herinnering: "Het cadeautje bij de kerstmarkt. Ik denk overal aan 😁" },
      { woord: "CARNAVAL", hint: "Een dag na Valentijn alweer feest", herinnering: "Carnaval in Oeteldonk. Jij met skibril, waarom ook niet 😂", foto: 'images/foto-15.jpg' },
      { woord: "ARCADEHAL", hint: "Stond naast het terras van onze eerste date", herinnering: "Naast het terras van onze eerste date. Ik pakte meteen goed uit 😁" },
      { woord: "BOLLENVELDEN", hint: "Waar we samen in een gele klomp stonden", herinnering: "Wij in een klomp. Iemand moest het doen 😂", foto: 'images/foto-16.jpg' },
      { woord: "ZIGGO DOME", hint: "Waar we op Valentijnsdag CHO zagen", herinnering: "CHO op Valentijnsdag ❤️", foto: 'images/foto-21.jpg' },
      { woord: "WINTER EFTELING", hint: "Pretpark in de kou, mutsen op", herinnering: "Winter Efteling. Mooie dag, koudste dag 🥲", foto: 'images/foto-13.jpg' },
      { woord: "KLEIMASKER", hint: "Groen in het gezicht, op de boot", herinnering: "Kleimaskers op. Niet de mooiste foto van de vakantie 💀", foto: 'images/foto-37.jpg' },
      { woord: "FUCKERTJE", hint: "Een woord dat jij vaak zegt", herinnering: "Jouw woord. Ik zeg verder niks 😂" },
    ],
  },

  // ----------------------------------------------------------
  // 7. HARTJESBLOKKEN
  // ----------------------------------------------------------
  hartjesblokken: {
    // Elk potje een andere foto (in deze volgorde, daarna weer van voren af aan).
    // Hij begint vaag en wordt bij elke weggespeelde rij of kolom scherper.
    // Het bijschrift (uit fotoUitleg) verschijnt als hij helemaal scherp is.
    fotos: [
      'images/foto-30.jpg',   // zonsondergang Qawra
      'images/foto-33.jpg',   // dorpsfeest Malta
      'images/foto-16.jpg',   // gele klomp, bollenvelden
      'images/foto-20.jpg',   // Slagharen, vonken
      'images/foto-02.jpg',   // reuzenrad Düsseldorf
      'images/foto-26.jpg',   // kermis Tilburg
    ],
    // Tekst bij een combo (zoveel zetten op rij iets weggespeeld). Bij een hogere
    // combo dan hieronder komt er gewoon een van de berichtjes.
    comboTeksten: {
      2: 'Combo! Lekker bezig 👍',
      3: 'Drie op rij, wie ben jij 😂',
      4: 'Oké, nu mag je opscheppen 😁',
      5: 'Dit had ik niet verwacht 😂',
      6: 'Ik doe hier niet meer mee 😭',
    },
    // Als het hele raster leeg is.
    leegTekst: 'Alles leeg! Netjes 🎉',
    // Na zoveel weggespeelde rijen/kolommen is de foto helemaal scherp.
    rijenTotScherp: 10,
    // Bij een weggespeelde rij verschijnt kort één van deze berichtjes. Kort houden.
    berichtjes: [
      "Lekker bezig",
      "Hup, weg ermee",
      "Opgeruimd staat netjes",
      "Dat ging snel 😁",
      "Sudoku-kampioen, en nu dit ook al?",
      "22 blijft ons getal",
      "Nog een rij, dan aardbeien met chocola",
      "Jij bent hier beter in dan ik 🥲",
      "Netjes!",
      "Oké, je mag even opscheppen 😁",
    ],
  },

  // ----------------------------------------------------------
  // 8. SUDOKU (Malta)
  // ----------------------------------------------------------
  sudoku: {
    // De startcijfers verwerken 22 en/of 22-11 (onze datum); dat regelt het spel zelf.
    // Elk opgelost 3x3-vak speelt één herinnering vrij: precies 9 stuks.
    // Verschijnt als de héle sudoku af is: de herinnering zonder foto.
    slotHerinnering: 'En het busongeluk? Toen niet grappig, nu wel 😂',
    maltaHerinneringen: [
      { foto: 'images/foto-29.jpg', bijschrift: "Koffers in de auto, op naar Malta." },
      { foto: 'images/foto-38.jpg', bijschrift: "Ons dakterras met zwembad in Qawra." },
      { foto: 'images/foto-30.jpg', bijschrift: "Zonsondergang in Qawra." },
      { foto: 'images/foto-31.jpg', bijschrift: "Mdina, het laatste stuk op blote voeten 😭" },
      { foto: 'images/foto-33.jpg', bijschrift: "Een dorpsfeest vol lichtjes." },
      { foto: 'images/foto-34.jpg', bijschrift: "De Blue Lagoon bij Comino, zo blauw dat het nep leek." },
      { foto: 'images/foto-35.jpg', bijschrift: "Met de boot vanuit Mgarr naar Comino." },
      { foto: 'images/foto-36.jpg', bijschrift: "Samen suppen: ik peddel, jij kijkt 😂" },
      { foto: 'images/foto-37.jpg', bijschrift: "Kleimaskers op. Niet de mooiste foto van de vakantie 💀" },
    ],
  },

  // ----------------------------------------------------------
  // 9. WOORDZOEKER EN KRUISWOORD
  // ----------------------------------------------------------
  woordzoeker: {
    // Woordzoekers: woorden staan horizontaal, verticaal of schuin (nooit achterstevoren).
    // De letters die overblijven vormen samen de 'zin' (spaties en leestekens tellen niet).
    // Past de zin niet precies (bijv. na het wijzigen van woorden), dan vult het spel
    // de rest op met willekeurige letters. Vraag Claude dan om de zin aan te passen.
    puzzels: [
      { titel: 'Malta', grootte: 9, woorden: ['MALTA', 'QAWRA', 'MDINA', 'VALLETTA', 'COMINO', 'SUDOKU', 'TERRAS', 'COCKTAIL'], zin: 'Een week Malta en geen moment verveeld' },
      { titel: 'Thuis', grootte: 9, woorden: ['MAAS', 'BROWNIES', 'AARDBEI', 'CHOCOLA', 'PYJAMA', 'TULPEN', 'ARCADE'], zin: 'Samen bakken telt in mijn boek echt als een date' },
      { titel: 'Onderweg', grootte: 10, woorden: ['DUSSELDORF', 'KERSTMARKT', 'CARNAVAL', 'SLAGHAREN', 'EFTELING', 'UTRECHT', 'KERMIS', 'ANGELS', 'LIMBURG', 'KLOMP'], zin: 'Op naar jaar twee en nog meer uitjes' },
    ],
    // Kruiswoordpuzzel: woord + hint. De gemarkeerde vakjes vormen samen het oplossingswoord.
    kruiswoord: [
      { woord: 'MAAS',      hint: 'Ons plekje' },
      { woord: 'MALTA',     hint: 'Onze eerste vakantie samen' },
      { woord: 'QAWRA',     hint: 'Waar ons hotel stond' },
      { woord: 'BROWNIES',  hint: 'Tweede date in de keuken' },
      { woord: 'ARCADE',    hint: 'Stond naast ons eerste terras' },
      { woord: 'INSTAGRAM', hint: 'Waar ik je als eerste een berichtje stuurde' },
      { woord: 'COCKTAIL',  hint: 'Met een vragenspel erbij, op Malta' },
      { woord: 'SUDOKU',    hint: "Onze vliegtuigpuzzel" },
      { woord: 'UNO',       hint: 'Hét kaartspel van Malta. Wie er won, laat ik in het midden 😁' },
    ],
    kruiswoordOplossing: 'SAMEN',
  },

  // ----------------------------------------------------------
  // 10. DIT OF DAT
  // ----------------------------------------------------------
  // Davinia raadt wat JIJ zou kiezen. 'mijnKeuze' is 'a' of 'b'.
  // 'vraag' is optioneel (anders: "Wat kiest Wout?"). Het spel husselt de
  // volgorde en zet a en b soms andersom neer.
  ditOfDat: [
    { a: "Kerstmarkt", b: "Kermis", mijnKeuze: 'a', reactie: "Kerstmarkt. Die van Düsseldorf legde de lat hoog 👍" },
    { a: "IJsje", b: "Brownie", mijnKeuze: 'a', reactie: "Een ijsje, daar begon het bij de Maas mee." },
    { a: "Zomer", b: "Winter", mijnKeuze: 'a', reactie: "Zomer, natuurlijk 👍" },
    { a: "Vroeg opstaan", b: "Uitslapen", mijnKeuze: 'b', reactie: "Ja ik weet het, ik ben lui 😂" },
    { a: "Festival", b: "Concert", mijnKeuze: 'a', reactie: "Festival, het liefst eentje waar jij danst 😍" },
    { a: "Film", b: "Serie", mijnKeuze: 'b', reactie: "Serie, dan hoef ik niet steeds iets nieuws te kiezen 😂" },
    { a: "Zoet", b: "Zout", mijnKeuze: 'a', reactie: "Zoet. Aardbeien met chocola, dus." },
    { a: "Auto", b: "Fiets", mijnKeuze: 'a', reactie: "Auto, daarin werden we officieel samen ❤️" },
    { a: "Bellen", b: "Appen", mijnKeuze: 'b', reactie: "Appen, zo begon het ook." },
    { vraag: "Eén uitje overdoen", a: "Malta", b: "De kerstmarkt in Düsseldorf", mijnKeuze: 'a', reactie: "Malta. Een week tegen één dag, sorry Düsseldorf 🥲" },
    { vraag: "Nog een keer", a: "CHO in de Ziggo Dome", b: "Vunzige Deuntjes", mijnKeuze: 'a', reactie: "CHO. Valentijnsdag in de Ziggo Dome wint het 👍" },
    { vraag: "Perfecte avond", a: "IJsje halen en naar de Maas", b: "Samen brownies bakken", mijnKeuze: 'a', reactie: "IJsje en de Maas, dat blijft ons plekje ❤️" },
    { vraag: "Bij de McDonald’s", a: "Big Mac", b: "McChicken", mijnKeuze: 'b', reactie: "Ik hou van KIP 😂" },
    { vraag: "Avondje thuis", a: "Netflix", b: "YouTube", mijnKeuze: 'a', reactie: "Netflix, met jou in bed 😍" },
    { a: "Waterpark", b: "Kermis", mijnKeuze: 'a', reactie: "Waterpark, ondanks het drama op Malta 💀" },
    { vraag: "Op de kerstmarkt in Düsseldorf", a: "Reuzenrad", b: "Schaatsbaan", mijnKeuze: 'b', reactie: "Schaatsbaan, en we stonden allebei nog 😂" },
    { a: "Mdina", b: "Valletta", mijnKeuze: 'b', reactie: "Valletta. Daar had ik mijn schoenen nog aan 😂" },
    { vraag: "Op een terrasje", a: "Cocktail", b: "Biertje", mijnKeuze: 'a', reactie: "Cocktail. Als ik bier drink, ben ik gekloond 😂" },
  ],

  // ----------------------------------------------------------
  // 13. KLOKKIJKEN
  // ----------------------------------------------------------
  // Na vraag 3, 6 en 9 verschijnt één van deze korte reacties
  // (goed of fout). Het spel zelf is serieus; alleen de intro en de
  // uitslag maken een grapje over te laat komen.
  klok: {
    goed: [
      'Netjes 👍',
      'Kijk, je kunt het gewoon',
      'Kijk eens aan. Je kunt het wel ✅',
    ],
    fout: [
      'Kleine wijzer is het uur, grote wijzer de minuten ⏰',
      'Net niet. Daarom ben je dus altijd te laat 😂',
      'Fout, maar ik ben het gewend 🥲',
    ],
  },

  // ----------------------------------------------------------
  // 11. BRIEVENBUS: één brief in 22 delen
  // ----------------------------------------------------------
  // Per solospel gaan er twee delen open: als ze het spel voor het eerst
  // uitspeelt, en als ze er voor het eerst 2 of meer hartjes haalt.
  // De delen gaan altijd op volgorde open (eerst deel 1, dan deel 2, ...).
  // UNO en Rummikub leveren geen delen op.
  brief: {
    delen: [
      "Lieve Davinia, dit is de laatste verrassing in de app. Elke keer dat je een spel speelt, komt er een stukje van deze brief bij. 22 delen, natuurlijk. Je moet ze dus wel allemaal verdienen.",
      "Ik heb deze app gemaakt om ons jaar nog een keer samen te beleven. Jij legt altijd en overal alles vast met foto's, nu wilde ik iets vastleggen op mijn manier. Ik wilde je iets geven wat niemand anders je kan geven, iets waar heel veel tijd in zit, en waarmee je altijd en overal terug kunt naar onze herinneringen.",
      "Het begon in de zomer van 2025. Jij trok rond door Thailand, ik zat in Phuket, en ineens kwam jouw story voorbij. Dat was mijn kans, dus ik vroeg waar je ergens zat.",
      "Het gesprek liep meteen makkelijk. Stiekem was ik toen al aan het plannen hoe ik het gesprek na Thailand gaande zou houden. Online had ik al meteen door dat we in heel veel matchten.",
      "Een maand later zaten we op het terras bij Barkade. In de arcadehal kwam ik er meteen achter hoe competitief jij bent, maar natuurlijk won ik alsnog. En toen een serveerster Fritz-kola over je heen liet vallen, zag ik aan je reactie meteen hoe lief je bent. Daarna haalden we een ijsje bij de McDonald's en gingen we naar de Maas. Daar was ons eerste fysieke contact: ik tilde je op, omdat je zelfs toen al stoer aan het doen was. Het was meteen gezellig, alsof we elkaar al heel lang kenden en al vaak hadden gezien. Toen kreeg ik echt hoop.",
      "Op de tweede date gingen we eerst lunchen, en daarna darten en brownies bakken bij mij thuis. Op de derde date kwam de eerste kus, 's avonds bij de Maas. Jij zei \"wow flashbacks\", en het verbaast me nog steeds dat ik je daarna nog heb gezoend. Ik dacht al dat ik verliefd aan het worden was, maar na die kus wist ik het zeker.",
      "Op onze vierde date gingen we suppen op de Noorderplas, en daarna zaten we bij jou in de jacuzzi. Daarna volgden nog veel meer momenten: terrasjes, later ook bij ons thuis, en vooral heel veel avonden bij de Maas. Zo werd de Maas ons plekje.",
      "Jouw gezin ontmoette ik al toen ik je ophaalde voor onze eerste date. Natuurlijk was dat spannend, maar het eerste gesprek was meteen fijn en ik voelde me welkom. Inmiddels voel ik me super thuis bij jouw gezin, en daar ben ik heel dankbaar voor. En andersom ging het net zo makkelijk: mijn familie mocht je meteen, mijn vrienden vinden je leuk, en jij paste er meteen tussen.",
      "Op 22 november had ik gepland dat we onze eerste date over zouden doen. Aan het eind, bij de Maas, wilde ik het je vragen. Buiten was het te koud, dus het werd de auto.",
      "Ik ging er eigenlijk vanuit dat je ja zou zeggen, maar zenuwachtig was ik toch. Jij had het natuurlijk allang zien aankomen. Sinds die avond zijn we officieel samen, op de 22e natuurlijk.",
      "Daarna ging het snel. De kerstmarkt in Düsseldorf voor je verjaardag, met het reuzenrad, de schaatsbaan en heel veel lekker eten. Onze eerste kerst samen, en ons eerste oud en nieuw. Een beter begin van 2026 had ik me niet kunnen wensen.",
      "In het voorjaar zag ik je voor het eerst optreden, met de Angels in Slagharen. Drie dagen heb ik daar elke show gezien. Later was ik er voor het eerst bij toen je op een festival stond, bij Vunzige Deuntjes. Elke keer dat ik je zie dansen, ben ik zo trots dat ik jou van mij mag noemen.",
      "Wat ik zo aan je waardeer: je positiviteit, hoe hard je voor alles werkt en hoe lief je bent voor anderen. Je hebt overal zin in, je zorgt voor me, en ik kan alles met je bespreken.",
      "Het zijn ook de kleine dingen. Je berichtjes, je lach, en hoe gek je kan doen. En je bent natuurlijk niet normaal mooi, dat werkt ook niet tegen.",
      "Je bent vaak te laat, je maakt van alles een foto, je doet me na als ik godverdomme zeg, soms ben je een beetje een hater, en je vindt jezelf veel grappiger dan je bent. We lachen heel veel samen, al komt dat echt niet door jouw grappen. En toch ben je voor mij perfect.",
      "Ik ben trots op je. Je werkt super hard voor je dromen, je bent stoer in nieuwe situaties en je zet door als iets tegenzit. Ik zie hoe je aan jezelf werkt en hoe je er bent voor iedereen om je heen.",
      "En toen was het zomer. Het skicadeau had ik al in februari van je gekregen, maar in de zomer konden we het eindelijk plannen. Het was echt een hele leuke dag. Daarna gingen we op onze eerste vakantie samen: een week Malta, alleen wij twee. Zonsondergangen, samen eten, cocktails en vragenspellen, door mooie plekken lopen, en een boottocht met verschrikkelijke aandachtszoekers om ons heen.",
      "Er ging genoeg mis. Onze bus reed tegen een auto, en gelukkig zei jij vijf minuten ervoor dat ik moest komen zitten. Ik liep op blote voeten door Mdina door mijn blaren, en daar werden we ook nog bijna aangereden door een paard. Toch was er geen moment saai en hadden we geen seconde gezeik. We waren het altijd eens over de planning, en dat zegt veel over hoe wij bij elkaar passen. De tijd ging veel te snel en we leerden elkaar nog beter kennen. Malta ga ik nooit vergeten. Misschien was het wel de leukste week van mijn leven.",
      "Als het thuis moeilijk is, kan ik altijd bij jou terecht en ben je er voor me. Je gaf me zelfs een heel pakketje. Ik ben echt super dankbaar dat ik weet dat ik iemand heb die er altijd voor me is, ook als het minder gaat.",
      "Wat dit jaar mij heeft gegeven? Bij jou kan ik helemaal mezelf zijn. Je staat altijd achter me, je geeft me rust en ik kan alles met je delen. Door jou laat ik meer van mijn gevoel zien en geniet ik meer van het moment. Ik ben trots als ik je ergens mee naartoe neem. Je motiveert me, omdat je zelf zo hard werkt. Je maakt me een beter mens, en bij jou voel ik me thuis. Ook heb ik meer geduld gekregen, door al dat wachten op jou...",
      "Ik heb heel veel zin om in ons tweede jaar samen weer veel nieuwe dingen te ontdekken, en om vaker van jou te genieten als je op een podium staat. Hopelijk blijf je zelf ook grote stappen maken. Britain's Got Talent staat zelfs al voor de deur, dus vergeet me niet als je straks beroemd wordt. Maar vooral wil ik heel veel tijd met je doorbrengen.",
      "Davinia, een jaar geleden vroeg ik je in de auto bij de Maas of je mijn vriendin wilde zijn. Toen wist ik nog niet hoeveel dit jaar me zou geven. Ik hoop echt dat je weet hoe blij ik altijd ben als ik je zie, en ik denk vaker aan je dan je denkt, ook al lijkt het soms misschien niet zo. Bedankt dat je er altijd voor me bent, in goede en in mindere tijden, dat ik bij jou gewoon mezelf kan zijn, en voor alle momenten die in deze app te vinden zijn, maar ook alle momenten die er niet in staan. Ik ben echt niet normaal blij met jou, en ik heb zin in alles wat we nog mogen meemaken. Ik hou het allermeeste van jou ❤️",
    ],
    ondertekening: 'Wout',
  },

  // ----------------------------------------------------------
  // 12. KLEUREN OP NUMMER
  // ----------------------------------------------------------
  // Foto's om in te kleuren. Het spel maakt er zelf een raster van,
  // in drie niveaus (makkelijk, gemiddeld, moeilijk). Close-ups met grote
  // gezichten en duidelijke kleuren werken het best.
  // Het bijschrift aan het eind komt uit fotoUitleg; met 'bijschrift' hier
  // kun je dat per foto overschrijven.
  kleurplaten: [
    { foto: 'images/foto-18.jpg' },   // bollenvelden: tulpen + lucht
    { foto: 'images/foto-21.jpg' },   // CHO: dichtbij, rood licht
    { foto: 'images/foto-01.jpg' },   // restaurant: gezichten goed herkenbaar
    { foto: 'images/foto-37.jpg' },   // kleimaskers op de boot
    { foto: 'images/foto-13.jpg' },   // Winter Efteling met Jokie
    { foto: 'images/foto-28.jpg' },   // skilift, roze jas
    { foto: 'images/foto-14.jpg' },   // Winter Efteling: selfie dichtbij, mutsen
    { foto: 'images/foto-15.jpg' },   // carnaval: rood pak, goud, spiegel
    { foto: 'images/foto-06.jpg' },   // Düsseldorf: spiegelselfie, witte sjaal
    { foto: 'images/foto-39.jpg' },   // feest oom en tante: roze en paars licht
    { foto: 'images/foto-20.jpg' },   // Slagharen: oranje licht en vuurwerk
    { foto: 'images/foto-34.jpg' },   // Malta: op de SUP, turquoise water
    { foto: 'images/foto-35.jpg' },   // Malta: Comino, kliffen en turquoise water
    { foto: 'images/foto-16.jpg' },   // bollenvelden: gele klomp
  ],

  // ----------------------------------------------------------
  // SAMEN ONLINE: RANKINGSPEL
  // ----------------------------------------------------------
  // Per vraag: "titel | bovenaan | onderaan | 5 antwoorden gescheiden door ;".
  // De eerste vragen gaan over ons (alleen dingen die hierboven al staan),
  // de rest is algemeen. Een vraag komt pas terug als alle vragen geweest zijn.
  ranking: [
    'Onze uitjes | leukst | minst leuk | Kerstmarkt Düsseldorf; Winter Efteling; Bollenvelden; CHO in de Ziggo Dome; Indoor skiën',
    'Malta | leukst | minst leuk | De Blue Lagoon; Mdina; Cocktails met vragenspellen; De boottocht naar Comino; Het waterpark',
    'Onze eerste dates | leukst | minst leuk | Terras en arcadehal; Brownies bakken; De eerste kus bij de Maas; Suppen op de Noorderplas; De eerste date nagespeeld op 22 november',
    'Malta-momenten | meest gênant | minst gênant | De bus tegen een auto; Op blote voeten door Mdina; Kleimaskers op de boot; Bijna aangereden door een paard; Het waterpark',
    'Onze lekkernijen | lekkerst | minst lekker | Lava cakejes van de 7-Eleven; Aardbeien met chocola; Een ijsje bij de McDonald\'s; Brownies; Een McChicken',
    'Feestjes van dit jaar | leukst | minst leuk | Het feest van Davinia en haar ouders; Oud en nieuw; Carnaval; Vunzige Deuntjes; Het feest van Wouts oom en tante',
    'Plekken van dit jaar | mooist | minst mooi | De Maas; Qawra; Mdina; Utrecht; Düsseldorf',
    'Spellen in deze app | leukst | minst leuk | Quiz over ons; Hartjesblokken; Malta-sudoku; Kleuren op nummer; Hoe laat is het?',
    'Typisch Davinia | meest typisch | minst typisch | Overal foto\'s van maken; Altijd positief zijn; Lachen om je eigen grap voordat hij af is; Te laat komen; Wout nadoen als hij godverdomme zegt',
    'Typisch Wout | meest typisch | minst typisch | Het snel heet hebben; Lang uitslapen; Op zijn telefoon zitten; Wachten op Davinia; Alles plannen',
    'Onze spellen op vakantie | leukst | minst leuk | UNO; Sudoku; Vragenspellen; Kaarten; Yahtzee',
    'Snacks | lekkerst | vies | Bitterbal; Frikandel; Kaassoufflé; Kroket; Loempia',
    'Fastfood | lekkerst | minst lekker | McDonald\'s; Burger King; KFC; Subway; Domino\'s',
    'Snoep | lekkerst | vies | Drop; Winegums; Chocolade; Zure matten; Spekjes',
    'IJssmaken | lekkerst | vies | Aardbei; Chocolade; Vanille; Pistache; Stracciatella',
    'Ontbijt | lekkerst | minst lekker | Croissant; Pannenkoeken; Yoghurt met granola; Boterham met hagelslag; Gebakken ei',
    'Frisdrank | lekkerst | vies | Cola; Ice tea; Sinas; Cassis; Chocomel',
    'Cocktails | lekkerst | minst lekker | Mojito; Pornstar martini; Piña colada; Aperol spritz; Sex on the beach',
    'Pizza | lekkerst | vies | Salami; Ananas; Champignons; Tonijn; Quattro formaggi',
    'Groenten | lekkerst | vies | Broccoli; Spruitjes; Paprika; Spinazie; Bloemkool',
    'Fruit | lekkerst | minst lekker | Mango; Aardbei; Banaan; Kiwi; Watermeloen',
    'Seizoenen | fijnst | minst fijn | Lente; Zomer; Herfst; Winter; De feestdagen',
    'Soorten vakanties | leukst | minst leuk | Strandvakantie; Stedentrip; Wintersport; Kamperen; Pretparkvakantie',
    'Klusjes in huis | minst erg | ergst | Afwassen; Stofzuigen; Was ophangen; Wc schoonmaken; Boodschappen doen',
    'Huisdieren | leukst | minst leuk | Hond; Kat; Konijn; Paard; Hamster',
    'Dingen om bang voor te zijn | engst | minst eng | Spinnen; Hoogtes; Het donker; Slangen; Spreken voor publiek',
    'Filmgenres | leukst | minst leuk | Horror; Romantische komedie; Actie; Animatie; Thriller',
    'Sport om te kijken | leukst | saaist | Voetbal; Formule 1; Tennis; Schaatsen; Darten',
    'Apps | onmisbaarst | minst nodig | Instagram; TikTok; Snapchat; WhatsApp; YouTube',
    'Feestdagen | leukst | minst leuk | Kerst; Oud en nieuw; Je verjaardag; Koningsdag; Carnaval',
    'Attracties | leukst | minst leuk | Achtbaan; Draaimolen; Spookhuis; Wildwaterbaan; Reuzenrad',
    'Een vrije zondag | fijnst | minst fijn | Uitslapen; Brunchen; Wandelen; Netflixen; Shoppen',
    'Superkrachten | handigst | minst handig | Vliegen; Onzichtbaar worden; Gedachten lezen; Teleporteren; De tijd stilzetten',
    'Ergernissen | ergst | minst erg | Smakken; Te laat komen; Hard bellen in de trein; Lege wc-rol niet vervangen; Voordringen',
    'Weer | fijnst | vreselijkst | Zon; Regen; Sneeuw; Onweer; Mist',
    'Kleuren | mooist | lelijkst | Roze; Blauw; Groen; Zwart; Geel',
    'Sauzen | lekkerst | vies | Mayonaise; Ketchup; Curry; Pindasaus; Knoflooksaus',
    'Patat | lekkerst | minst lekker | Patatje oorlog; Patatje mayo; Patatje speciaal; Patatje joppie; Patatje zonder iets',
    'Broodbeleg | lekkerst | vies | Hagelslag; Pindakaas; Nutella; Kaas; Jam',
    'Warme drankjes | lekkerst | vies | Cappuccino; Latte macchiato; Espresso; Thee; Warme chocolademelk',
    'Momenten van de dag | fijnst | minst fijn | Vroeg in de ochtend; Middag; Avond; Nacht; Net na het wakker worden',
    'Muziek | leukst | minst leuk | Pop; Hiphop; Techno; Nederlandstalig; Rock',
    'Kerstdiner | lekkerst | minst lekker | Gourmetten; Kalkoen; Fondue; Steengrillen; Kerstbrunch',
    'Uitgaan | leukst | minst leuk | Club; Kroeg; Festival; Concert; Feestje thuis',
    'Bordspellen | leukst | minst leuk | UNO; Rummikub; Monopoly; Twister; Pictionary',
    'Disneyfilms | mooist | minst mooi | Frozen; De Leeuwenkoning; Aladdin; Vaiana; Toy Story',
    'Taart | lekkerst | minst lekker | Appeltaart; Cheesecake; Tompouce; Chocoladetaart; Bossche bol',
    'Vakantielanden | leukst | minst leuk | Italië; Spanje; Griekenland; Frankrijk; Portugal',
    'Steden in Nederland | leukst | minst leuk | Amsterdam; Rotterdam; Utrecht; Den Bosch; Maastricht',
    'Vervoer | fijnst | vreselijkst | Fiets; Auto; Trein; Vliegtuig; Scooter',
    'Slaaphoudingen | fijnst | minst fijn | Op je rug; Op je buik; Op je zij; Opgekruld; Als een zeester',
    'Geuren | lekkerst | minst lekker | Vers gemaaid gras; Koffie; Vers brood; Regen; Benzine',
    'Geluiden | ergst | minst erg | Krassen op een bord; De wekker; Smakken; Snurken; Een boor van de buren',
    'Schoolvakken | leukst | ergst | Gym; Wiskunde; Tekenen; Geschiedenis; Engels',
    'Droombanen | leukst | minst leuk | Dierenarts; Piloot; Influencer; Kok; Leraar',
    'Kerstfilms | leukst | minst leuk | Home Alone; Love Actually; The Grinch; Elf; The Holiday',
    'Feestmuziek | leukst | minst leuk | Hardstyle; Carnavalsmuziek; Après-ski; R&B; Top 40',
    'Op het strand | fijnst | minst fijn | Zonnen; Zwemmen; Beachvolleybal; Een ijsje eten; Een boek lezen',
    'Pasta | lekkerst | minst lekker | Spaghetti bolognese; Lasagne; Carbonara; Pesto; Macaroni',
    'Chips | lekkerst | vies | Paprika; Naturel; Bolognese; Cheese onion; Pickles',
    'Wintersport | leukst | minst leuk | Skiën; Snowboarden; Après-ski; Sleeën; Fondue eten',
    'Toetjes | lekkerst | minst lekker | Tiramisu; Dame blanche; Crème brûlée; Lava cake; Panna cotta',
    'Avondeten | lekkerst | minst lekker | Pizza; Sushi; Pannenkoeken; Stamppot; Taco\'s',
    'Kleding | comfortabelst | minst comfortabel | Joggingbroek; Spijkerbroek; Hoodie; Jurk; Pyjama',
    'Schoenen | fijnst | minst fijn | Sneakers; Hakken; Slippers; Laarzen; Loafers',
    'Streamingdiensten | onmisbaarst | minst nodig | Netflix; Disney+; Videoland; YouTube; Spotify',
    'In de bioscoop | lekkerst | minst lekker | Zoete popcorn; Zoute popcorn; Nacho\'s; M&M\'s; Een ijsje',
    'Mee naar een onbewoond eiland | handigst | minst handig | Telefoon; Zakmes; Luchtbed; Zonnebrand; Een speaker',
    'Hobby\'s | leukst | minst leuk | Dansen; Gamen; Sporten; Lezen; Koken',
    'Pretparken | leukst | minst leuk | Efteling; Walibi; Slagharen; Duinrell; Toverland',
    'Op tv | leukst | saaist | Realityshows; Quizzen; Talentenjachten; Kookprogramma\'s; Het nieuws',
    'Op een kerstmarkt | leukst | minst leuk | Glühwein; Het reuzenrad; De schaatsbaan; Een braadworst; Kerstballen kijken',
    'In de dierentuin | leukst | minst leuk | Olifant; Giraf; Pinguïn; Aap; Leeuw',
    'Op een bruiloft | leukst | minst leuk | De ceremonie; Het diner; Het feest; De taart; De fotoshoot',
    'Paniekmomenten | ergst | minst erg | Je vlucht missen; Je telefoon kwijt; Je sleutels kwijt; Te laat voor een afspraak; Een lege batterij',
    'Ideeën voor een eerste date | best | slechtst | Terras; Bioscoop; Uit eten; Wandelen; Arcadehal',
    'Kleine rampen | ergst | minst erg | Koud douchen; Geen wifi; Natte sokken; Een lege telefoon; Wakker worden van de wekker',
    'Feestjes | leukst | minst leuk | Verkleedfeest; Tuinfeest; Verjaardag in een kring; Festival; Bruiloft',
    'Broodjes | lekkerst | minst lekker | Broodje kroket; Broodje gezond; Broodje kaas; Broodje frikandel; Croissant ham-kaas',
    'Op een feestje drinken | lekkerst | minst lekker | Bier; Wijn; Cocktail; Shotjes; Fris',
    'Tussendoortjes | lekkerst | minst lekker | Komkommer; Rijstwafel; Chips; Snoep; Fruit',
    'Natuur | mooist | minst mooi | Bergen; Zee; Bos; Woestijn; Meer',
    'Aan de winter | ergst | minst erg | De kou; Vroeg donker; Gladheid; Natte kleren; Verkouden worden',
    'Bij een film | het fijnst | minst fijn | Lachen; Huilen; Schrikken; Spanning; Verliefd worden op de hoofdrol',
    'Plekken in huis | fijnst | minst fijn | Slaapkamer; Woonkamer; Keuken; Badkamer; Tuin',
    'Zomerdrankjes | lekkerst | minst lekker | Ice tea; Limonade; Cocktail; Milkshake; Smoothie',
    'Burgers | lekkerst | minst lekker | Cheeseburger; Kipburger; Veggieburger; Dubbele burger; Visburger',
    'Kaas | lekkerst | minst lekker | Jong; Belegen; Oud; Brie; Mozzarella',
    'Sushi | lekkerst | vies | Zalm; Tonijn; Avocado; Garnaal; Komkommer',
    'Ochtendroutine | belangrijkst | minst belangrijk | Douchen; Ontbijten; Koffie; Telefoon checken; Opmaken',
    'Dingen in de auto | leukst | minst leuk | Hard meezingen; Een podcast; Snacks eten; Slapen; Kletsen',
    'Weekendjes weg | leukst | minst leuk | Wellness; Een huisje in het bos; Een stedentrip; Een festival; Een pretpark',
    'Kerstversiering | mooist | minst mooi | Kerstboom; Lichtjes; Kerstballen; Een kerstdorp; Kerstsokken',
    'Dans | leukst | minst leuk | Hiphop; Ballet; Salsa; Stijldansen; Freestyle',
    'Talentenjachten | leukst | minst leuk | Zingen; Dansen; Goochelen; Comedy; Acrobatiek',
  ],

  // ----------------------------------------------------------
  // SAMEN ONLINE: WAVELENGTH
  // ----------------------------------------------------------
  // Per schaal: "links | rechts". De eerste paar gaan over ons (alleen uit
  // de feiten hierboven), de rest is algemeen. Een schaal komt pas terug
  // als alle schalen geweest zijn.
  wavelength: [
    'Typisch Wout | Typisch Davinia',
    'Iets voor Davinia | Iets voor Wout',
    'Dat vergeet ik zo | Dat vergeet ik nooit',
    'Op tijd | Davinia-tijd',
    'Niets voor Malta | Echt iets voor Malta',
    'Slecht voor een avond bij de Maas | Perfect voor een avond bij de Maas',
    'Doen we nooit | Doen we elke week',
    'Snel koud | Snel heet',
    'Koud | Warm',
    'Saai | Spannend',
    'Ongezond | Gezond',
    'Goedkoop | Duur',
    'Klein | Groot',
    'Makkelijk | Moeilijk',
    'Lelijk | Mooi',
    'Vies | Lekker',
    'Rustig | Druk',
    'Slecht idee | Goed idee',
    'Onbekend | Wereldberoemd',
    'Overschat | Onderschat',
    'Nutteloos | Onmisbaar',
    'Zacht | Hard',
    'Licht | Zwaar',
    'Langzaam | Snel',
    'Ouderwets | Modern',
    'Zoet | Zout',
    'Kinderachtig | Volwassen',
    'Ongevaarlijk | Levensgevaarlijk',
    'Ontspannend | Stressvol',
    'Natuurlijk | Kunstmatig',
    'Normaal | Raar',
    'Kort | Lang',
    'Stil | Luid',
    'Niet romantisch | Heel romantisch',
    'Ochtendmens | Avondmens',
    'Binnen | Buiten',
    'Slecht voor je | Goed voor je',
    'Serieus | Grappig',
    'Tijdelijk | Voor altijd',
    'Niet sexy | Sexy',
    'Saaie baan | Droombaan',
    'Makkelijk te tekenen | Onmogelijk te tekenen',
    'Slechte film | Goede film',
    'Nutteloze superkracht | Beste superkracht',
    'Ongezellig | Gezellig',
    'Vroeg | Laat',
    'Hoort bij de winter | Hoort bij de zomer',
    'Ergerlijk | Schattig',
    'Rommelig | Netjes',
    'Slechte gewoonte | Goede gewoonte',
    'Smerig | Schoon',
    'Overbodig | Essentieel',
    'Voor kinderen | Voor volwassenen',
    'Slechte eerste date | Perfecte eerste date',
    'Saai cadeau | Geweldig cadeau',
    'Onbelangrijk | Heel belangrijk',
    'Makkelijk om te zeggen | Moeilijk om te zeggen',
    'Schattig dier | Eng dier',
    'Slecht beroep | Goed beroep',
    'Basic | Uniek',
    'Voor arme mensen | Voor rijke mensen',
    'Niet hip | Heel hip',
    'Glad | Ruw',
    'Droog | Nat',
    'Rond | Hoekig',
    'Slecht weer | Goed weer',
    'Slechte snack | Goede snack',
    'Te weinig | Te veel',
    'Ondergewaardeerd | Overgewaardeerd',
    'Stinkt | Ruikt lekker',
    'Nooit doen | Altijd doen',
    'Moeilijk te onthouden | Makkelijk te onthouden',
    'Slechtste uitvinding | Beste uitvinding',
    'Saaiste dag van de week | Leukste dag van de week',
    'Klunzig | Handig',
    'Slechte smaak | Goede smaak',
    'Dorp | Wereldstad',
    'Ontbijt | Avondeten',
    'Typisch Nederlands | Helemaal niet Nederlands',
    'Lui | Fanatiek',
    'Nep | Echt',
    'Geheim | Iedereen weet het',
    'Alleen doen | Samen doen',
    'Vrolijk | Verdrietig',
    'Fris | Muf',
    'Red flag | Green flag',
    'Slechte zet | Briljante zet',
    'Zeldzaam | Overal',
    'Licht eten | Zwaar eten',
    'Vrolijk liedje | Verdrietig liedje',
    'Iets voor alleen | Iets voor een feest',
    'Thuisblijver | Wereldreiziger',
    'Klein probleem | Groot probleem',
    'Gewoon | Luxe',
    'Moet | Mag',
    'Niet om aan te zien | Moet je zien',
    'Vies op pizza | Lekker op pizza',
    'Echt niet op een eerste date | Prima op een eerste date',
    'Verleden | Toekomst',
    'Makkelijk te raden | Onmogelijk te raden',
    'Ongemakkelijk | Comfortabel',
    'Slechtste sport | Beste sport',
    'Saaie plek | Toffe plek',
    'Klein beetje eng | Doodeng',
    'Tienercultuur | Bejaardencultuur',
    'Fout | Goed',
    'Saai feestje | Legendarisch feestje',
    'Kleine moeite | Heel veel moeite',
  ],

  // ----------------------------------------------------------
  // SAMEN ONLINE: TEKENEN EN RADEN
  // ----------------------------------------------------------
  // Woorden om te tekenen. Eerst onze woorden (uit content.js), daarna
  // algemene woorden. Een woord komt pas terug als alle woorden geweest zijn.
  tekenen: [
    // Onze woorden
    'Maas', 'Malta', 'Mdina', 'Comino', 'Blue Lagoon', 'Klomp', 'Tulp', 'Brownie', 'Aardbei', 'Chocola',
    'IJsje', 'Kerstmarkt', 'Reuzenrad', 'Schaatsbaan', 'Kerstpyjama', 'Carnaval', 'Skibril', 'Efteling', 'Achtbaan', 'Muts',
    'UNO', 'Sudoku', 'Cocktail', 'Bus', 'Paard', 'Blaar', 'Loafers', 'Kleimasker', 'Supboard', 'Boot',
    'Dakterras', 'Zwembad', 'Zonsondergang', 'Arcadehal', 'Terras', 'Auto', 'Kermis', 'Festival', 'Dansen', 'Skiën',
    'Jacuzzi', 'Darten', 'Lava cake', 'Thailand', 'Kus', 'Kerstboom', 'Vuurwerk', 'Vliegtuig', 'Koffer', 'McDonald\'s',
    // Dieren
    'Hond', 'Kat', 'Konijn', 'Olifant', 'Giraf', 'Pinguïn', 'Vis', 'Haai', 'Slang', 'Spin',
    'Vlinder', 'Bij', 'Koe', 'Varken', 'Kip', 'Eend', 'Uil', 'Leeuw', 'Aap', 'Schildpad',
    'Krokodil', 'Dolfijn', 'Egel', 'Muis', 'Kikker',
    // Eten en drinken
    'Pizza', 'Patat', 'Hamburger', 'Banaan', 'Appel', 'Watermeloen', 'Taart', 'Donut', 'Popcorn', 'Pannenkoek',
    'Croissant', 'Spaghetti', 'Sushi', 'Ei', 'Kaas', 'Wortel', 'Ananas', 'Koffie', 'Lolly', 'Hotdog',
    // Dingen
    'Fiets', 'Telefoon', 'Bril', 'Paraplu', 'Sleutel', 'Lamp', 'Bed', 'Stoel', 'Klok', 'Schaar',
    'Ballon', 'Cadeau', 'Kaars', 'Gitaar', 'Camera', 'Tandenborstel', 'Handdoek', 'Spiegel', 'Rugzak', 'Hoed',
    'Zonnebril', 'Laars', 'Sok', 'Ring', 'Kroon', 'Rits', 'Tent', 'Raket', 'Robot', 'Trein',
    'Brug', 'Vuurtoren', 'Kasteel', 'Molen', 'Iglo', 'Schommel', 'Glijbaan', 'Voetbal', 'Trofee', 'Televisie',
    // Natuur en weer
    'Zon', 'Maan', 'Ster', 'Regenboog', 'Wolk', 'Bliksem', 'Sneeuwpop', 'Boom', 'Bloem', 'Berg',
    'Vulkaan', 'Eiland', 'Palmboom', 'Golf', 'Strand',
    // Mensen en dingen doen
    'Slapen', 'Zwemmen', 'Huilen', 'Lachen', 'Koken', 'Zingen', 'Fietsen', 'Selfie', 'Bruiloft', 'Verjaardag',
    'Spook', 'Zeemeermin', 'Piraat', 'Engel', 'Superheld', 'Clown', 'Dokter', 'Brandweer', 'Astronaut', 'Tovenaar',
  ],
  // ----------------------------------------------------------
  // KOPPELSPELLEN (alleen Soft; de andere niveaus staan versleuteld in js/koppel/geheim.js)
  // ----------------------------------------------------------
  // Doen of waarheid. Vorm van een kaart:
  //   'tekst'            voor allebei
  //   'W:tekst'          alleen als Wout aan de beurt is (D: alleen Davinia)
  //   '30|tekst'         met een timer van 30 seconden (ook 'D:60|tekst')
  // {A} = wie aan de beurt is, {B} = de ander: de app vult de namen in.
  koppel: {
    dow: {
      waarheid: [
        '{A}: wat dacht je echt toen je die eerste DM over Thailand kreeg?',
        '{A}: wat was je eerste indruk van {B} op onze eerste date?',
        '{A}: wanneer wist je zeker dat je {B} leuk vond?',
        '{A}: wat vind je het leukst aan {B}? "Alles" is valsspelen 😂',
        '{A}: welke gewoonte van {B} vind je stiekem schattig?',
        '{A}: welke gewoonte van {B} irriteert je een klein beetje? Voorzichtig 🥲',
        '{A}: wat is je liefste herinnering aan ons tot nu toe?',
        '{A}: welke date van ons zou je nog een keer willen doen?',
        '{A}: wat is het gekste wat je ooit voor een date hebt gedaan?',
        '{A}: wat was je slechtste date ooit? Niet die met {B}, hoopt {B} 😂',
        '{A}: hoeveel dates had je ongeveer gehad voordat {B} kwam?',
        '{A}: hoe ging je allereerste kus ooit?',
        '{A}: wie was je eerste crush?',
        '{A}: wat heb je van een vorige relatie geleerd dat je nu nog gebruikt?',
        '{A}: waar ben je het meest trots op van het afgelopen jaar?',
        '{A}: wat wil je in jaar twee samen doen, behalve weer op vakantie?',
        '{A}: welk liedje doet je aan {B} denken?',
        '{A}: wat valt je als eerste op aan iemand?',
        '{A}: ben je weleens jaloers geweest door {B}? Wanneer?',
        '{A}: wat vond je het spannendste moment van onze eerste maand?',
        '{A}: waar heb je het laatst om gehuild?',
        '{A}: wat heb je nog nooit aan iemand verteld? Overslaan mag, maar dan ben je laf 😁',
        '{A}: wie van ons is de grootste knuffelaar?',
        '{A}: wie van ons zegt het vaakst sorry?',
        '{A}: wat is je lievelingsfoto van ons?',
        '{A}: wat zou je doen als je een dag {B} was?',
        '{A}: wat vind je het mooist aan jezelf?',
        '{A}: waar ben je stiekem bang voor?',
        '{A}: waar droom je stiekem van?',
        '{A}: wat is het liefste wat iemand ooit voor je heeft gedaan?',
        'D:{A}: hoe laat ben je er echt als je zegt "over vijf minuten"? 😂',
        'W:{A}: hoe vaak heb je op {B} gewacht, denk je? En hoe vaak heb je dat gezegd? 😂',
        '{A}: welk berichtje van {B} heb je weleens aan iemand laten zien?',
        '{A}: wat vertel je je vrienden over {B} als {B} er niet bij is?',
        '{A}: wat is je grootste guilty pleasure?',
        '{A}: welke film of serie kun je eindeloos opnieuw kijken?',
        '{A}: wat is je mooiste herinnering aan Malta?',
        '{A}: wat vond je het minst leuk op Malta? Het waterpark telt niet, dat weten we al 💀',
        '{A}: wat is het meest gênante dat je ooit is overkomen?',
        '{A}: wat doe je als je alleen thuis bent en niemand het ziet?',
        '{A}: welke drie dingen neem je mee naar een onbewoond eiland? {B} telt niet als ding.',
        '{A}: wat doen we het liefst samen op een gewone avond?',
        '{A}: wanneer voel je je het meest geliefd door {B}?',
        '{A}: wat zou je willen dat {B} vaker doet?',
        '{A}: wat zou je willen dat {B} minder doet? Voorzichtig 🥲',
        'D:{A}: wat dacht je toen {B} bij onze eerste zoen je polsen vasthield?',
        'D:{A}: leg nu eindelijk eens uit wat je bedoelde met "wow flashbacks". {B} wacht 😂',
        'W:{A}: waarom hield je bij onze eerste zoen eigenlijk de polsen van {B} vast?',
        '{A}: wat is je favoriete plek om samen te zijn, behalve de Maas?',
        '{A}: wat is het mooiste compliment dat je ooit hebt gekregen?',
        '{A}: welk eten zou je nooit meer willen opgeven?',
        '{A}: welk lelijk kledingstuk gooi je toch nooit weg?',
        '{A}: welk liedje zing je keihard mee in de auto?',
        '{A}: omschrijf {B} in drie woorden.',
        '{A}: waar zie je ons over vijf jaar?',
        '{A}: wat was de domste ruzie die je ooit hebt gehad?',
        'D:{A}: welk internetwoord denk jij perfect te gebruiken? {B} heeft nieuws voor je 😂',
        '{A}: wat vind je het mooist aan het lijf van {B}? Gewoon eerlijk zeggen 😁',
        '{A}: op welk moment dacht je: hij of zij is toch best leuk?',
        '{A}: wat is je stiekeme talent?',
        '{A}: wat is het eerste wat je deed na onze eerste date?',
        '{A}: aan wie heb je als eerste over {B} verteld?',
        '{A}: wat vond je spannender: de eerste date of de eerste keer bij {B} thuis?',
        '{A}: welke gewoonte heb je van {B} overgenomen?',
        '{A}: wat is het domste dat je ooit hebt gekocht?',
        '{A}: wat zou je nog één keer willen doen met {B}, als het morgen de laatste dag was?',
      ],
      doen: [
        '30|{A}: geef {B} een schoudermassage.',
        '{A}: fluister iets liefs in het oor van {B}.',
        '{A}: blaas zachtjes in het oor van {B}.',
        '30|{A}: adem langzaam in de nek van {B}, zonder iets te zeggen.',
        'D:{A}: doe na hoe {B} "godverdomme" zegt. Je kunt het toch zo goed 😂',
        'D:{A}: speel het geluidje af dat je opzet als {B} op de telefoon zit 😂',
        '60|{A}: knuffel {B} een minuut lang zonder iets te zeggen.',
        '30|{A}: kijk {B} 30 seconden in de ogen zonder te lachen.',
        '{A}: slowdance met {B}, zonder muziek.',
        '{A}: zing het refrein van een liefdesliedje.',
        '{A}: geef {B} een compliment dat niets met het uiterlijk te maken heeft.',
        '{A}: doe je beste imitatie van {B}.',
        '{A}: laat de laatste foto zien die je van {B} hebt gemaakt.',
        '{A}: laat de lelijkste selfie op je telefoon zien.',
        '{A}: stuur {B} nu een liefdesberichtje, alsof {B} heel ver weg is.',
        '60|{A}: geef {B} een voetmassage.',
        '{A}: kus {B} alsof het onze eerste kus is.',
        'W:{A}: pak de polsen van {B} vast en kus {B}, net als die eerste keer.',
        'D:{A}: pak de polsen van {B} vast en kus {B}. Eens kijken of jij het beter doet 😁',
        'D:{A}: vertel een mop. Lach je zelf voordat hij af is, dan moet je opnieuw 😂',
        'W:{A}: vertel een mop. Lacht niemand, dan nog een 😂',
        '30|{A}: kietel {B}. {B} mag zich niet verzetten.',
        '{A}: schrijf met je vinger een woord op de rug van {B}. {B} moet het raden.',
        '{A}: geef {B} een eskimokus.',
        '{A}: doe 10 squats en kijk {B} ondertussen aan.',
        '{A}: maak een selfie van ons met de gekste bek die je kunt trekken.',
        '{A}: loop een catwalk door de kamer.',
        '{A}: geef {B} een kus op het voorhoofd, de neus en de kin.',
        '{A}: noem vijf dingen die je leuk aan {B} vindt, zonder na te denken.',
        '{A}: probeer {B} naar de andere kant van de kamer te dragen.',
        '{A}: doe alsof je {B} voor het eerst ziet, en versier {B}.',
        '60|{A}: speel met het haar van {B}.',
        '{A}: geef {B} een knuffel van achteren.',
        '{A}: bestel ons ideale McDonald\'s-menu, maar vertel het zo sexy mogelijk 😂',
        '{A}: voer {B} een hapje van iets lekkers dat in huis is.',
        '30|{A}: hou de hand van {B} vast en zeg niks.',
        '{A}: maak een liefdesverklaring van precies tien woorden.',
        '{A}: dans op het eerste liedje dat {B} kiest.',
        '{A}: geef {B} een nieuwe bijnaam en gebruik die de rest van het spel.',
        '{A}: vertel hoe onze eerste date ging, maar dan als sprookje.',
        'D:{A}: doe na hoe je binnenkomt als je weer eens te laat bent 😂',
        'W:{A}: doe na hoe {B} binnenkomt als {B} weer eens te laat is. Beetje overdrijven mag 😂',
        '30|{A}: hou een plank. {B} mag je afleiden.',
        '{A}: maak een reclame voor {B}, alsof {B} te koop is.',
        '{A}: geef {B} een kus in de nek.',
        '60|{A}: {B} mag met je haar doen wat {B} wil.',
        '{A}: fluister drie dingen die je vanavond nog met {B} wilt doen.',
        '{A}: ruil een kledingstuk met {B} tot het einde van het spel.',
        '{A}: geef {B} een vlinderkusje met je wimpers.',
        '20|{A}: maak {B} aan het lachen.',
        'D:{A}: doe na hoe {B} doet als {B} het warm heeft. Jij weet hoe 😂',
        'W:{A}: doe na hoe {B} doet als {B} het koud heeft. Jij weet hoe 😂',
        '{A}: teken een hartje op de hand van {B}.',
        '{A}: zet een foto van ons als achtergrond op je telefoon, de rest van de dag.',
        '{A}: zeg drie keer dat {B} de beste is, zonder te lachen.',
        '{A}: maak een gedichtje van vier regels over {B}.',
        '30|{A}: geef {B} een hoofdmassage.',
        '{A}: kom bij {B} op schoot zitten tot je volgende beurt.',
        '{A}: doe na hoe {B} lacht.',
        '{A}: geef {B} zo veel kusjes als je kunt in tien seconden.',
        '30|{A}: wrijf de handen van {B} warm.',
        '{A}: zeg iets liefs in een raar accent.',
        '{A}: laat {B} je laatste drie zoekopdrachten zien.',
        '{A}: geef {B} een kus op de hand, als een echte heer of dame.',
        '30|{A}: hou {B} vast alsof {B} gaat vallen.',
        '{A}: doe na hoe {B} eruitzie als {B} net wakker is 😴',
        '{A}: vertel wat je het eerst aan {B} opviel, en doe het voor.',
        '30|{A}: masseer de nek van {B}.',
        '{A}: geef {B} een kusje op elke vingertop.',
        '{A}: neem een foto van ons, maar dan heel romantisch. Mislukt het, dan nog een keer 😂',
      ],
    },
    // Het Rad, Soft: date-ideeën. Het rad draait op een soort, daarna een
    // idee uit die soort en soms een extra regel.
    rad: {
      soorten: [
        { naam: 'Thuis', ideeen: [
          'Filmavond met een fort van dekens en kussens',
          'Samen brownies bakken, net als op onze tweede date',
          'Spelletjesavond met UNO. Wie verliest, doet de afwas',
          'Samen koken uit een land waar we nog nooit zijn geweest',
          'Lava cakejes maken, en kijken of ze bij die van de 7-Eleven in de buurt komen',
          'Een serie beginnen en drie afleveringen achter elkaar kijken',
          'Thuis-spa: maskers op, voeten in een bak warm water',
          'Samen een puzzel van 500 stukjes maken',
          'Pizza zelf maken, ieder de helft van de pizza beleggen',
          'Cocktails maken en een vragenspel spelen, zoals op Malta',
          'Karaoke in de woonkamer',
          'Ontbijt op bed maken voor elkaar',
          'Samen sudoku\'s maken, wie het eerst klaar is wint',
        ] },
        { naam: 'Buiten', ideeen: [
          'Picknick bij de Maas',
          'Een ijsje halen en opeten bij de Maas',
          'Een lange wandeling zonder doel, en kijken waar we uitkomen',
          'Sterren kijken met een dekentje',
          'Fietstocht naar een plek waar we nog nooit zijn geweest',
          'Zonsondergang kijken met iets lekkers erbij',
          'Een dagje strand, ook als het weer tegenvalt',
          'Een boswandeling en daarna warme chocomel',
          'Hutje bouwen in het bos, of het proberen',
          'Vlieger oplaten, of het proberen 😂',
          'Bloemen plukken en een boeket maken voor elkaar',
          'Op een terras zitten en verhalen verzinnen over de mensen die langslopen',
        ] },
        { naam: 'Eten', ideeen: [
          "Een McDonald's-date, maar dan heel chique gekleed",
          'Aardbeien met chocola, en verder niks',
          'Een restaurant kiezen waar we nog nooit zijn geweest',
          'Een foodtruckfestival aflopen en overal iets proeven',
          'High tea, met alles erop en eraan',
          'Blind proeven: de een kiest snoep, de ander moet raden',
          'Samen naar de markt en daar het avondeten bij elkaar zoeken',
          'Een ontbijtdate in de stad',
          'Sushi leren maken',
          'Een dessertdate: alleen toetjes, drie verschillende plekken',
          'Ieder kookt één gang, de ander mag niet kijken',
          'Een pannenkoekenhuis, met de raarste pannenkoek van de kaart',
        ] },
        { naam: 'Uitje', ideeen: [
          'Naar de kermis, en minstens één eng ding doen',
          'Schaatsen, zoals in Düsseldorf',
          'Een pretpark, met lekker eten overal',
          'Een stedentrip van één dag',
          'Naar de bioscoop, en de ander kiest de film',
          'Een escape room',
          'Een museum waar we allebei nog nooit waren',
          'Bowlen, de verliezer betaalt de friet',
          'Naar een concert of optreden',
          'Een dierentuin, en voor elk dier bedenken wie van ons erop lijkt',
          'Een arcadehal, net als op onze eerste date',
          'Een nachtje weg, ergens in Nederland',
        ] },
        { naam: 'Actief', ideeen: [
          'Indoor skiën of snowboarden',
          'Suppen of kanoën',
          'Samen een rondje hardlopen, de snelste kiest het eten',
          'Klimhal of boulderen',
          'Een danscursus van één avond',
          'Midgetgolf',
          'Zwemmen en daarna een patatje',
          'Een trampolinepark',
          'Lasergamen',
          'Samen een sportles proberen die we allebei nog nooit deden',
          'Een fietstocht met een picknick halverwege',
          'Tennis of padel, de verliezer kookt',
        ] },
        { naam: 'Lui', ideeen: [
          'De hele dag in pyjama, en alles bezorgen laten',
          'Samen in bad of onder een warme douche, met muziek erbij',
          'Een middagdutje en daarna pannenkoeken',
          'Oude foto\'s van ons bekijken op de bank',
          'Uitslapen en ontbijten om twaalf uur',
          'Een dag zonder telefoon, alleen wij twee op de bank',
          'Een film die we allebei al kennen, en de teksten meezeggen',
          'Elkaar om de beurt masseren',
          'Een middag in bed met snacks en een serie',
          'Samen podcasts luisteren onder een deken',
          'Thee, kaarsjes en een goed gesprek',
          'Samen niks doen. Echt niks 😴',
        ] },
        { naam: 'Creatief', ideeen: [
          'Elkaar schilderen, en het mag lelijk worden',
          'Een fotoshoot van ons twee, op een mooie plek',
          'Een kleiworkshop',
          'Samen een playlist maken voor onze volgende vakantie',
          'Een fotoboek maken van ons eerste jaar',
          'Ieder schrijft een brief aan de ander voor over een jaar',
          'Een bucketlist maken voor jaar twee',
          'Kaarsen of zeep zelf maken',
          'Een filmpje maken van een dag samen',
          'Samen een liedje schrijven, hoe slecht ook',
          'Elkaars outfit kiezen voor een avondje uit',
          'Een kunstwerk van tape op de muur',
        ] },
        { naam: 'Verrassing', ideeen: [
          'De een plant de hele dag, de ander weet van niks',
          'Een date volgens een gedobbelde route: bij elke kruising beslist de dobbelsteen',
          'Om de beurt een uur plannen, zonder te zeggen wat',
          'Onze eerste date naspelen, van terras tot ijsje bij de Maas',
          'Een speurtocht door huis met briefjes',
          'Een avond zoals op Malta: cocktails, vragenspel en UNO',
          'Ieder neemt de ander mee naar zijn of haar lievelingsplek',
          'Een date waarbij we alleen ja mogen zeggen',
          'Ieder koopt voor 5 euro een cadeautje voor de ander',
          'Een date in de stijl van een land: eten, muziek en film',
          'Een dag terug naar vroeger: snoep, spelletjes en tekenfilms',
          'Opstappen bij een station en zien waar we uitkomen',
        ] },
      ],
      extra: [
        'Zonder telefoons',
        'De ander betaalt',
        'Met een budget van 10 euro',
        'In pyjama, waar het kan 😂',
        'Met een foto als bewijs',
        'Ieder neemt een verrassing mee',
        'Eindigen met een ijsje bij de Maas',
        'De ander maakt de playlist',
        'Binnen twee uur geregeld',
        'Op tijd vertrekken. Ja, jij ook 😂',
        'Met een briefje voor elkaar',
        'Netjes gekleed, alsof het een gala is',
        'Wie het eerst klaar is met aankleden, kiest het eten',
        'Elk uur een kus, en dat wordt gecontroleerd',
        'Om de beurt bepalen wat er gebeurt',
        'Met een spelletje erbij, de verliezer trakteert',
        'Niet klagen over het weer',
        'Deze week nog',
        'Met een selfie om het uur',
        'Zonder te zeggen waar we heen gaan',
      ],
    },
    // Zou je liever, Soft: 'optie A | optie B'
    zjl: [
      'nooit meer McDonald\'s | nooit meer aardbeien met chocola',
      'altijd te laat komen | altijd een uur te vroeg zijn',
      'een week Malta | een week Thailand',
      'nooit meer UNO spelen | nooit meer sudoku\'s maken',
      'altijd het koud hebben | altijd het warm hebben',
      'elke date bij de Maas | nooit meer naar de Maas',
      'een jaar zonder telefoon | een jaar zonder Netflix',
      'alleen nog brownies eten | alleen nog lava cakejes eten',
      'kunnen vliegen | onzichtbaar kunnen worden',
      'samen op wereldreis | samen een huis kopen',
      'elke ochtend ontbijt op bed | elke avond een massage',
      'een dag in elkaars lijf | een dag elkaars gedachten horen',
      'nooit meer ruzie | nooit meer saai',
      'altijd zingen in plaats van praten | altijd dansen in plaats van lopen',
      'een hond | een kat',
      'een huis aan zee | een huis in de bergen',
      'kerst in de sneeuw | kerst op een strand',
      'nooit meer skiën | nooit meer zwemmen',
      'een tijdmachine naar onze eerste date | een tijdmachine naar ons over tien jaar',
      'je mooiste foto\'s kwijt | je lievelingskleding kwijt',
      'elke dag hetzelfde eten | elke dag dezelfde outfit',
      'samen in een reality show | samen een podcast',
      'altijd de waarheid moeten zeggen | nooit meer een vraag mogen stellen',
      'een week zonder kussen | een week zonder knuffelen',
      'een stedentrip | een strandvakantie',
      'een avond karaoke | een avond bowlen',
      'alles over de toekomst weten | alles over je verleden vergeten',
      'nooit meer chocola | nooit meer chips',
      'een verrassingsfeest voor jou | een verrassingsfeest geven',
      'met een tent kamperen | in een luxe hotel slapen',
      'een gratis vakantie per jaar | een gratis etentje per week',
      'je partner laten kiezen wat je aantrekt | je partner laten kiezen wat je eet',
      'alleen nog romantische films | alleen nog horrorfilms',
      'beroemd zijn | heel rijk zijn',
      'een week bij je schoonfamilie logeren | een week zonder elkaar',
      'nooit meer in een achtbaan | nooit meer in een reuzenrad',
      'elke dag een liefdesbriefje | elke dag een bos bloemen',
      'samen leren koken | samen leren dansen',
      'een eigen zwembad | een eigen bioscoop',
      'je eigen grappen nooit meer leuk vinden | om alles hard moeten lachen',
      'altijd de afwas doen | altijd de was doen',
      'een dag niks zeggen | een dag niks zien',
      'een week waterpark | een week museum',
      'nog een keer die bus op Malta, ongeluk inbegrepen | nog een keer dat waterpark-drama',
      'samen 100 worden | samen alles meemaken tot je 60e, en dan stoppen',
      'elke avond samen koken | elke avond uit eten',
      'een liedje over jou | een gedicht over jou',
      'nooit meer festivals | nooit meer kermis',
      'iedereen laten weten hoeveel je van iemand houdt | het alleen tegen die ene zeggen',
      'samen een tatoeage | samen een piercing',
      'voor altijd 25 | elke tien jaar een andere leeftijd kiezen',
      'een jaar in het buitenland wonen | elk weekend weg',
      'onbeperkt reizen | onbeperkt shoppen',
      'met alle dieren kunnen praten | alle talen kunnen spreken',
      'alleen nog kerstmuziek | geen muziek meer',
      'een weekend zonder elkaar | een weekend met elkaar zonder bed',
      'altijd winnen met UNO | altijd winnen met Yahtzee',
      'samen verdwalen in Mdina | samen verdwalen in Düsseldorf',
      'eerlijk horen wat de ander van je outfit vindt | het nooit meer horen',
      'een romantisch diner | een avond lachen met vrienden',
      'je eerste kus opnieuw doen | je eerste date opnieuw doen',
      'nooit meer een selfie | nooit meer een foto van je gemaakt door een ander',
      'samen op een onbewoond eiland | met al je vrienden op vakantie',
      'een dag zonder make-up of gel | een dag in een pak of jurk',
    ],
  },
};
