# Verbeterplan 6: de misdaadwereld

Gevraagd door Thijmen op 10 december 2026 ("hoe kunnen we de criminele wereld nog meer verbeteren").

## Keuzes van Thijmen

- Alle vier onderdelen: een vaste vijand, corruptie en mollen, misdaadfamilie, groot imperium.
- Volgorde 37, 38, 39, 40.
- Kinderen in de familiezaak: kleine klusjes vanaf 16, echt meedoen vanaf 18.
- De vaste vijand doet "af en toe" iets: ongeveer één zet per twee jaar, vaker als je groot bent of veel risico neemt.
- Alles blijft op spelniveau (geen echte werkwijzen).

## Fases

| Fase | Wat |
|---|---|
| 37 Een vaste vijand | Een rechercheur met een naam, rang en obsessie die jou jarenlang achtervolgt; een rivaliserende baas met bijnaam, organisatie, macht en haat. Zetten en tegenzetten, scherm Je vijanden. |
| 38 Corruptie en mollen | Agenten, rechters, officieren van justitie, douane en politici omkopen (netwerk met prijs en risico); een mol of undercoveragent in je crew herkennen en ontmaskeren; informanten. |
| 39 Misdaadfamilie | Je partner en kinderen in de zaak (klusjes vanaf 16, meedoen vanaf 18), loyaliteit, opvolger kiezen, de zaak erven in je volgende leven, familievetes. |
| 40 Groot imperium | Smokkelroutes via de haven, illegale gokhallen, beschermgeld van zaken, een kartel met gebieden in het buitenland, een imperiumscherm met inkomsten. |

## Voortgang

| Fase | Stand |
|---|---|
| Tussendoor (10 dec) | Gevangenis: gebeurtenissen van buiten worden overgeslagen in de cel (`JSKIP33`); percentage uitgezeten klopt (`J.srv33`); ruimte onder de tabbalk in de cel. Geen inflatie meer (`prices.js`), oude levens terug naar prijzen van 2026. |
| 37 Een vaste vijand | Klaar en online (`nemesis37.js`). Rechercheur (`NM().rc`): verschijnt bij reputatie 60+ of dossier 35%+ (`n37_rc_in`), rang en promotie, obsessie; zetten `n37_rc` (schaduwen, tap, familie, verhoor, deal, doorzoeking); jij: omkopen, vuil zoeken en chanteren, klacht; geeft het op na 4 jaar zonder misdaad of gaat met pensioen (`n37_rc_weg`). Rivaal (`NM().rv`): bij reputatie 100+, een organisatie of drugshandel (`n37_rv_in`), macht en haat; zetten `n37_rv` (klanten, crew, tip, brand, bedreiging, aanslag met gevecht, aanbod); jij: boodschap, overkopen, aangeven, vrede, laten uitschakelen (spelregel, telt als moordzaak). Hooguit één zet per jaar. Scherm Je vijanden in het misdaadscherm. Vijf levens (`lives37.js`): omkopen, afkicken, oorlog met de rivaal, uitschakelen, oud leven: in orde. |
| 38 Corruptie en mollen | Klaar en online (`corrupt38.js`). Je netwerk (`NET38()`, `NT38`): een officier van justitie (−25% straf), een rechter (−35% straf), iemand bij de recherche (dossier slinkt elk jaar), een douanier (minder bewijs en invallen bij drugs), een wethouder en een Kamerlid (minder verdenking bij witwassen); eenmalig omkopen plus elk jaar betalen; kan mislukken (dossier, soms een rechtszaak); wie je niet meer betaalt stopt en kan gaan praten; integriteitsonderzoek `c38_onderzoek` (advocaat, het land uit, laten vallen). De corrupte agent uit fase 24 en een omgekochte rechercheur uit fase 37 tellen mee. Met iemand bij de politie wordt een inval soms een tip vooraf (`c38_tip`). Mollen (`S.crim.mol38`): informant of undercoveragent in je crew of organisatie, vult je dossier, aanwijzingen met 🐀 in je logboek (soms vals), testen met valse informatie, je contact vragen, iemand beschuldigen; een gevonden mol eruit gooien, valse info voeren of omdraaien (`c38_mol`). Scherm Je netwerk onder Vijanden. Vijf levens (`lives38.js`): rechter op de loonlijst, niet meer kunnen betalen, mol in de crew, gewaarschuwd, aap in het netwerkscherm: in orde. |
| 39 Misdaadfamilie | Klaar en online (`family39.js`). De familiezaak (`F39()`): partner, kinderen en broers en zussen kunnen meedoen met een rol (`ROL39`): loopjongen (16–17, wordt op 18 dealer), dealer, spierballen, boekhouder, rechterhand; elke rol doet elk jaar iets (zwart geld, klanten, rivaal zwakker, minder witwasverdenking). Opvolger (`succSet39`): leidt de zaak als jij vastzit (drugshandel loopt door, de bende valt niet uit elkaar) en neemt bij een nieuw leven de zaak mee (`F8.inherit`: rang, organisatie, drugs, crew, netwerk, vijanden, 80% van het zwarte geld). Familiemomenten: `f39_ontdekt`, `f39_opgepakt`, `f39_eruit`, `f39_vete`, `f39_vraag`. Scherm De familiezaak onder Vijanden. Ook: gevangenisschermen na vrijlating geven geen fout meer. Vijf levens (`lives39.js`): familiebedrijf, opvolger in de cel, dynastie, familie wil niet, vete met de rivaal: in orde. |
| Afrekenen (tussendoor, vraag Thijmen) | Klaar en online (`settle39.js` + aanpassingen in `heist25.js`). Overval: een crewlid dat steelt kun je ter plekke omleggen; bij het verdelen kun je iemands deel afpakken (`take39`: ruzie, kan uit de crew stappen, grote kans dat hij later praat) of iemand omleggen en zijn deel houden. Mol: laten verdwijnen (een undercoveragent maakt de hele politie wakker), bang maken en wegsturen, laten oppakken via je netwerk. Rechercheur: laten overplaatsen (met Kamerlid of officier), zwartmaken in de media, laten omleggen (spelregel, daarna komt er een nieuwe rechercheur). Rivaal: zelf afrekenen in een gevecht. Elke dode is een moordzaak (`kill39`, `S.crim.moord`). |
