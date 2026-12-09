# Levensloop: verbeterplan deel 4, misdaad

Opgesteld op 9 december 2026. Een grote overhaul van het hele misdaadsysteem.
Werkwijze zoals in de eerdere plannen: per fase bouwen, per onderdeel een test, migratie bij elke wijziging aan `S`, bestaande levens mogen nooit kapotgaan, pop-ups blijven rond 2 schermen per jaar. Elke fase gaat online zodra die klaar en getest is.

Ontwerpregel: alles blijft op spelniveau (keuzes, kansen, minigames). Geen echte werkwijzen, merken van gereedschap of stappen die buiten het spel bruikbaar zijn.

## Wat er al is (vóór dit plan)

- Kleine misdaad met plannen en minigames (`crime2.js`): winkeldiefstal, zakkenrollen, inbraak, autodiefstal, graffiti, fraude, dealen, online oplichting, smokkelen. Fase 16: hacken, afpersing, heling, moord en huurmoord.
- Overvallen met crew (`HEISTS`: juwelier, geldtransport, bank, casino, museum), rollen, vaardigheden en prestige per crewlid, aandeel in de buit, minigames voor kluis en vlucht.
- Eigen bende of de maffia (`S.crim.org`), witwassen, "heat", openstaande zaken (`S.crim.open`), verhoor, rechtszaak, schikking, gevangenis (`prison.js`), straathandel (`careers8.js`).

## Keuzes van Thijmen (9 december 2026)

- Onderdelen: alle acht (misdaadcarrière, kruimeldiefstal, drugswereld, overvallen, politie en recherche, bendes en territorium, witwassen via bedrijven, gevangenis).
- Toon: **mix**: kruimeldiefstal luchtig en grappig, grote overvallen en de drugswereld spannend en serieus.
- Overvallen: **heel gedetailleerd**: verkennen over meerdere weken, plan, uitrusting, crew, en 4 tot 6 momenten tijdens de overval met een klok die tikt tot de politie er is.
- Geweld: **ook doden mogelijk** als het uit de hand loopt, met veel zwaardere straffen.
- Doelwitten: **klein, middel, groot en overheid**.
- Crew: **kan zich tegen je keren** (praten, vandoor gaan met de buit, ruzie over het deel); hoe beter je ze behandelt, hoe kleiner de kans.
- Drugs: **echte namen** (wiet, hasj, pillen, coke, heroïne).
- Politie: **per land verschillend**.
- Vluchten: **ja, met Interpol** en uitlevering.
- Gevangenis: bendes en respect, handel en smokkel, ontsnappen, straf verkorten.
- Leeftijd: **kruimeldiefstal al vanaf 8** (met jeugdstraf en je ouders), drugs vanaf 16, overvallen vanaf 18.

## Fases

| Fase | Inhoud |
|---|---|
| 24 Misdaadcarrière | Het fundament. Een straatnaam (gekozen of gekregen), een rang van kruimeldief tot legende op basis van je reputatie, vier criminele vaardigheden (sluipen, rijden, kraken, intimideren) die groeien door te doen, en een netwerk van contacten die je leert kennen: heler, vervalser, smokkelaar, uitrustingsleverancier, advocaat, corrupte agent. Het misdaadscherm wordt overzichtelijk opgedeeld (klein werk, drugs, overvallen, bende, je dossier). Oude levens krijgen een rang op basis van wat ze al deden. |
| 25 Overvallen 2.0 | Klaar en online (`heist25.js`). 17 doelwitten in vier klassen (`HCLS25`; klein vanaf 16, overheid pas als zware jongen of topcrimineel). Per doelwit een plan (`S.crim.h25.pl`): verkennen per onderdeel (`INT25`, max. 12 weken per jaar, kans om op te vallen), insider omkopen, plan stil/luid/list (`PLAN25`), uitrusting (`GEAR25`, stoorzender en wapens via de leverancier), crew met rollen en ‘ik doe het zelf’. De overval: 2 momenten (klein) of 5 tot 6 (`M25`), klok tot de politie er is, gewonden en doden, vuurgevecht met de politie (je kunt omkomen). Afloop: spullen omzetten via heler of smokkelaar (`GOODS25`), buit verdelen (eerlijk, minder, alles zelf), verraad in de jaren erna (`h25_verraad`), sporen leiden naar je (`ev` op de open zaak). Vijf levens (`lives25.js`): tankstation-overvaller, verkenner met heler, hebberige baas, topcrimineel met wapens, oud leven met minigames aan: in orde. |
| 26 Kruimeldiefstal 2.0 | Klaar en online (`petty26.js`). Misdrijven vanaf 8 jaar. Snoep pikken (winkel en manier kiezen; onder de 12 halen je ouders je op via `k26_ouders`, geen strafblad, wel huisarrest `S.flags.ha26`). Winkeldiefstal met winkelkeuze (`SHOP26`), zakkenrollen met doelwitkeuze (`ZAK26`), fietsen stelen (`BIKE26`, nieuw misdrijf `fiets`), inbraak in een gekozen huis met verkennen, beveiliging en buit per kamer (`HOUSE26`, `ROOM26`), auto's stelen naar de sloperij, laten ompakken of een rondje rijden (`CAR26`). Gestolen spullen in `S.crim.st26`, verkopen via heler (afdingen, soms nepgeld of erin geluisd), online of op het schoolplein (`sheetStash`). Vijf levens (`lives26.js`): snoepdief van 8, tiener met Halt en schoolplein, inbreker met heler, autodief met vervalser, oud leven met minigames aan: in orde. |
| 27 Drugswereld | Klaar en online (`drugs27.js`). Eigen drugshandel vanaf 16 (Misdaad → Drugs en smokkel → Drugshandel): vijf producten met echte namen en prijzen (`DRUG27`), vier leveranciers met eigen karakter (`SUP27`; coke vanaf reputatie 35, heroïne vanaf 80), betalen met zwart geld of op de pof (`d27_schuld`), vijf gebieden met eigen vraag (`AREA27`), vaste klanten die geld uitgeven (`sell27`), zelf de straat op (max. 4×/jaar), versnijden, loopjongens, stashhouse en kluis in de muur, invallen (`d27_inval`), concurrenten (`d27_rivaal`), rippen van andere dealers met kans op wraak (`rip27`, `d27_wraak`). Elk jaar verkopen klanten en loopjongens uit je voorraad. Staat los van de straathandel-loopbaan. Vijf levens (`lives27.js`): wietdealer, pillendealer met loopjongens, cokebaron, ripper, oud leven met straathandel en minigames: in orde. |
| 25 Overvallen 2.0 | Vier klassen doelwitten: klein (tankstation, avondwinkel, supermarkt, snackbar), middel (juwelier, wisselkantoor, pinautomaat, geldtransport, horlogewinkel), groot (bank, casino, kunstmuseum, container in de haven, villa van een miljonair), overheid (politieopslag met in beslag genomen drugs, douanedepot, waardetransport van de centrale bank). Per grote klus: verkennen (weken, intel over bewaking, camera's, kluis, vluchtroutes; elke week kans dat je opvalt), plan kiezen (stil, luid of met een list), uitrusting kopen bij je contact, crew samenstellen met rollen. De overval zelf: 4 tot 6 momenten met keuzes en minigames en een klok tot de politie er is (binnenkomen, mensen rustig houden, de kluis, iets onverwachts, wegkomen). Gewonden en soms doden, met zwaardere straffen. Daarna: buit verdelen, crewleden die ruzie maken, praten of vandoor gaan, gestolen goederen omzetten via de heler. Kleine overvallen gaan snel met 1 of 2 momenten. |
| 26 Kruimeldiefstal 2.0 | Vanaf 8 jaar: snoep pikken in de supermarkt (betrapt = je ouders komen je halen, Halt). Winkeldiefstal met winkelkeuze, zakkenrollen met doelwitkeuze, fietsen stelen, inbraak in een huis dat je kiest (rijtjeshuis tot villa, met verschillende beveiliging, eerst verkennen, buit per kamer), auto's stelen en naar de sloperij of laten ompakken. Gestolen spullen verkopen bij de heler (die soms afdingt of je erin luist). Luchtige toon. |
| 27 Drugswereld | Dealen met echte namen en prijzen (wiet, hasj, pillen, coke, heroïne), een eigen gebied met vaste klanten, leveranciers met eigen karakter, een stashhouse, kwaliteit en versnijden, concurrerende dealers. Rippen: een stashhouse of een overdracht van een andere dealer overvallen (spannend, met kans op wraak). Invallen van de politie, een kluis in de muur, loopjongens. Spannende toon. |
| 28 Politie en recherche | Een dossier tegen jou met een bewijsmeter die vol loopt: getuigen, camerabeelden, tips, telefoontaps, een informant in je crew. Strengheid per land (pakkans, straffen, jury). Invallen, advocaat kiezen (goedkoop tot topadvocaat), kroongetuige worden (en dan vijanden hebben), bewijs laten verdwijnen via een corrupte agent. Vluchten naar het buitenland (landen met en zonder uitlevering), onderduiken met een nieuwe identiteit, Interpol die je kan vinden. |
| 29 Bendes en territorium | Wijken in je stad met eigenaars, je bende verovert ze (respect, inkomsten), rivaliserende bendes met namen en leiders, oorlog en wapenstilstand, leden die opklimmen of je verraden, een opvolger kiezen. Koppeling met de maffia die al bestaat. |
| 30 Witwassen via bedrijven | Zwart geld wit maken via je eigen bedrijf uit fase 23 (omzet opblazen, met een grens die past bij het bedrijf), crypto, vastgoed, een kunstverzameling. Kans dat de belastingdienst of de FIOD het ontdekt, met beslag op je bezit. |
| 31 Gevangenis | Bendes in de cel (erbij horen, bescherming, respect), handel en smokkel van spullen naar binnen, ontsnappen in stappen (medestanders, plan, minigames, kans op extra straf), straf verkorten (goed gedrag, werken, opleiding, verlof, eerdere vrijlating). |

## Voortgang

| Fase | Stand |
|---|---|
| Plan | Klaar; Thijmen zei "begin" op 9 december. Werkwijze: na elke fase vijf levens met elk een eigen invalshoek (`tests/review/lives.js` met `livesNN.js`), dan online, melding, en door naar de volgende. |
| 24 Misdaadcarrière | Klaar en online (`crime24.js`). Rang (`RANK24`, reputatie `S.crim.cr.rep`, `repAdd`), straatnaam (`c24_nick`), vaardigheden sluipen/rijden/kraken/intimideren (`CSK24`, `skUp`; verlagen de pakkans in `resolveCrime`), zes contacten (`CON24`, `c24_contact`, `conMenu`: heler wisselt zwart geld, vervalser vals paspoort, vaste advocaat −20% straf, corrupte agent −30 heat), misdaadscherm opnieuw ingedeeld. Oude levens krijgen een rang uit hun strafblad en overvallen. Vijf levens (`lives24.js`): kruimeldief, inbreker, witteboord, zware jongen, oud leven: in orde. |
