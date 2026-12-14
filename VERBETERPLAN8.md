# Verbeterplan 8: de rest van het leven net zo diep als de misdaad (fase 51 en verder)

Vraag Thijmen (13 dec, 23:20): "Doe even een test van alle functies en kijk hoe je deze beter kan maken, zoals we gedaan hebben met het criminele leven. Je weet een beetje wat ik wil."

Wat hij aan de misdaad goed vond (verbeterplan 4 t/m 7): een **ladder met eisen** (je moet het verdienen, het duurt een leven), **mensen om te managen** (aannemen, trouw, verraad), **gebieden en groei** (wijk → stad → land), **dingen om je geld aan uit te geven**, **tegenstanders** (vijand, kartels, opsporingsteam), **risico** (je kunt alles verliezen) en **einddoelen** met een eigen einde.

## Wat de test liet zien (13 dec)

**Volledige ronde** (17 landen × 2 levens, passief en aap, 300+ regressietests, migratie, opslag): geen JS-fouten, geen nieuwe vastlopers, pop-ups 1,9 per jaar (doel 2). Technisch is het spel gezond.

**12 loopbaan-levens** (acteur, muzikant, voetballer, arts, advocaat, politicus, militair, ondernemer, gezin, emigrant, jeugd, oud worden) met een actieve speler. Zie `tests/review/audit8.js`.

| Onderdeel | Omvang code | Wat opviel |
|---|---|---|
| Misdaad | 699 KB, 95 eigen gebeurtenissen | Diep: ladder, mensen, gebieden, vijanden, einddoelen |
| Politiek | 332 KB | Groot, maar moeilijk te vinden (verstopt onder Speciale carrières) |
| Geld en bezit | 186 KB | Net uitgebreid (fase 48–49) |
| Leger | 139 KB | Redelijk: uitzendingen, rangen |
| Werk | 114 KB | Gewone banen hebben maar **4 niveaus** en geen einddoel; promotie is een minigame |
| Liefde en relaties | 110 KB | Breed (dating, trouwen, scheiden) |
| Bedrijf | 83 KB | Eén zaak, concurrent, producten; geen groei naar filialen of beursgang |
| Vrije tijd | 77 KB | **47 rijen** in Activiteiten (ruim 4 schermen lang), ook misdaad, witwassen en gokken voor iedereen |
| School | 70 KB | Goed (schoolleven, cijfers, clubs) |
| Roem | 56 KB | Acteur bleef 13 jaar figurant voor € 12.000 en werd daarna zomaar ontslagen; een andere acteur werd ster met € 1,6 miljoen per jaar. Veel geluk, weinig keuze |
| Gezondheid | 24 KB | Dun (bewust mild gehouden) |
| Sport | **12 KB** | Het dunst: voetballer was na 5 jaar prof klaar en daarna gebeurde er niets meer |

**Fouten in de spelregels:**
1. **Studeren zonder geld loopt vast.** Kies je "zelf betalen" zonder inkomen, dan sta je rood, komen de schuldeisers en ben je op je 24e failliet terwijl je nog geneeskunde studeert. Afstuderen duurde daardoor tot je 28e of 35e.
2. **Eeuwig gratis bij je ouders.** Wie niet verhuist, betaalt nooit levensonderhoud. Een acteur van 22 met € 12.000 had € 0 uitgaven.
3. **Ontslag zonder waarschuwing.** "Je bent ontslagen wegens slechte prestaties" komt uit het niets; er is geen gesprek vooraf.
4. **Schuldeisers** is de vaakst herhaalde pop-up bij de aap (5,3 keer per leven).
5. **Dubbel:** politieke vrienden bij Het kartel (11 dec) en de vijf machtige mensen in je netwerk (fase 47).

## Keuzes Thijmen (13 dec, 23:50)

Alles diep maken (gewone banen, beroemd worden, sport, eigen bedrijf, gezin en nalatenschap, ouder worden, levensdoelen, politiek), **gemiddeld zwaar** (tegenslag en concurrentie, geen totale ramp), **eerst repareren**, Activiteiten opruimen, kostgeld bij je ouders. De twee soorten politieke vrienden blijven allebei bestaan.

## Fases

| Fase | Wat |
|---|---|
| 51 | **Eerst repareren**: studiefinanciering die werkt (lening of ouders als je het niet kunt betalen, geen schuldeisers om collegegeld), kostgeld bij je ouders en op een gegeven moment "tijd om op jezelf te gaan", waarschuwing vóór ontslag, minder herhaling van Schuldeisers, Activiteiten opruimen (misdaad en gokken alleen als het bij je past) |
| 52 | **Loopbaan 2.0** (gewone banen): elk vak een ladder van 6–8 treden, eisen per trede (jaren, diploma, prestaties, netwerk), collega's die met je concurreren om promotie, overstappen naar een concurrent, een eigen afdeling leiden, einddoel per vak |
| 53 | **Beroemd 2.0** (acteur, muzikant, model, presentator, influencer): zelf rollen en albums kiezen, agent, imago en schandalen, tournees en Hollywood, rivalen, einddoel (Oscar, Grammy, Walk of Fame) |
| 54 | **Sport 2.0**: seizoenen met echte momenten, transfers en contracten, blessures en herstel, trainer en ploeggenoten, daarna trainer of bondscoach, einddoel (Ballon d'Or, Olympisch goud) |
| 55 | **Bedrijf 2.0**: filialen in steden en landen, managers, overnames, investeerders, beursgang, doorgeven aan je kind |
| 56 | **Politiek 2.0**: een duidelijke ladder van raadslid tot premier of president, makkelijker te vinden, einddoel |
| 57 | **Gezin en nalatenschap**: familie-dynastie, familiebedrijf, opvoeden met gevolgen, erfenis en erfruzie |
| 58 | **Ouder worden 2.0**: pensioen als eigen levensfase (reizen, kleinkinderen, vrijwilligerswerk, tweede liefde), mild |
| 59 | **Levensdoelen voor iedereen**: bucketlist, eigen lint en alinea op je grafsteen, eindscore per leven |

Elke fase: bouwen, testen, vijf levens met eigen invalshoek, online, melding, door naar de volgende.

## Stand

| Fase | Stand |
|---|---|
| Test 13 dec | Klaar: volledige ronde groen, 12 loopbaan-levens gespeeld, bevindingen hierboven |
| 51 Eerst repareren | Klaar en online (`fix51.js`). Studeren zonder geld: bij rood een keuze (studielening neemt het rood mee, ouders, bijbaan, stoppen) in plaats van schuldeisers; de knop Zelf betalen waarschuwt. Kostgeld bij je ouders (vanaf 18 met inkomen, 15% tot € 4.800, meer na je 30e), vanaf 24 vragen je ouders af en toe of je op jezelf gaat. Eerst een waarschuwing van je baas, pas het jaar erna ontslag. Activiteiten van 47 naar 37 rijen voor een gewone volwassene (gokken en misdaad elk in één rij, witwassen alleen met zwart geld, kinderen zien geen 18+-rijen). Na een faillissement twee jaar rust van de schuldeisers. Regress 51.1–51.4, vijf levens (`lives51.js`). |
| 52 Loopbaan 2.0 | Klaar en online (`loop52.js`). Elk gewoon beroep 2–3 toptreden extra (kantoor: Directeur → Lid raad van bestuur → CEO; rechter: Raadsheer → Hoge Raad → President; arts: Afdelingshoofd → Medisch directeur → Hoogleraar en bestuursvoorzitter; enzovoort), samen 6–8 treden. Vanaf niveau 4 alleen via een vacature tegen je rivaal, met eisen (jaren, prestaties, netwerk, tevreden afdeling, diploma, leeftijd). Netwerk (evenement, profiel, mentor), rivaal (samenwerken, vrienden worden, roddelen; wint hij, dan wordt hij je baas), je eigen afdeling (aannemen, training, teamuitje, ontslaan, talent, ruzie), headhunters. Einddoel: de hoogste trede (prestatie De top, lint Topper). Regress 52.1–52.5, vijf levens (`lives52.js`): ambitieuze marketeer werd CEO op 56. |
| 53 Beroemd 2.0 | Klaar en online (`fame53.js`). Toptreden: acteur → Hollywoodster → Filmlegende, muzikant → Stadionact → Muzieklegende, model → Supermodel → Mode-icoon, presentator → Eigen talkshow → Tv-legende, schrijver → Bekroond auteur → Wereldauteur; eisen (bekendheid, projecten, prijzen, grote projecten, jaren, imago) en de doorbraak als moment. Grote projecten (Hollywood, wereldtournee, Fashion Week, verfilming, talkshow), imago met interviews, goede doelen en schandalen, een rivaal, een topagent. Geen ontslag op prestaties meer bij roem-beroepen; promotie ook op bekendheid; schrijvers kunnen nu echt goede boeken schrijven. Einddoel: Legende. Regress 53.1–53.2, vijf levens (`lives53.js`). Ook: na eruit stappen ben je geen dealer meer in je eigen organisatie (regress 50.5). |
| 54 Sport 2.0 | Klaar en online (`sport54.js`). Aflopende contracten (verlengen, veel meer geld eisen, transfer naar een grotere club), een trainer met wie je een band hebt (op de bank, gesprek, etentje, aanvoerdersband), wedstrijdmomenten (spelen met een pijntje), fysio tegen blessures, de prijs voor beste speler ter wereld (Ballon d'Or enz.), scherm De weg naar de top; einddoel Hall of Fame bij je afscheid (wereldprijs of drie grote titels). Daarna trainer: toptreden tot Legendarische trainer. Fout opgelost: "undefined herhalingen" bij trainen met minigames uit. Regress 54.1–54.3, vijf levens (`lives54.js`): profcarrières tot 33–38 jaar, twee keer Hall of Fame. |
| 55 Bedrijf 2.0 | Klaar (`biz55.js`). Het bedrijf had al veel (vestigingen, franchise, beurs, overnamebod, staking, ophef). Nieuw: een groeiladder Starter → MKB → Keten → Landelijk merk → Internationaal concern → Wereldmerk met eisen voor omzet, vestigingen of landen, reputatie en leeftijd; de omzet-eisen schalen met wat één zaak van die soort kan draaien, zodat een bakkerij en een uitzendbureau allebei een kans hebben. Hooguit één stap per jaar (ook oude levens). Nieuwe uitdagingen als groot bedrijf: vijandige overname bij een beursbedrijf, datalek bij online bedrijven, lastige grootaandeelhouder. Einddoel wereldmerk (prestatie en alinea). Reparatie: personeelsgebeurtenissen gaven een fout als de medewerker al weg was. Vijf levens: webshop wordt keten, softwarebedrijf haalt wereldmerk, kleine zelfstandige krijgt geen gedoe. Opvallend: een tweede bakkerij draait snel verlies; de balans van kleine zaken zelf is niet aangepast. |
| 56 Politiek 2.0 | Klaar (`pol56.js`). Politiek staat nu direct in het werkscherm; de losse baan Politicus is uit Speciale carrières (oude levens houden hem). Nieuw scherm De weg naar de top: partijlid → gemeenteraad → wethouder (of staatsparlement) → Kamer → minister (of gouverneur) → premier/president, met per stap wat je nodig hebt en hoe je het haalt. De top moet je verdienen: lijsttrekker pas vanaf 30 met 4 jaar ervaring en een landelijke functie, minister vanaf 27 als Kamerlid of na 6 jaar ervaring, na 4 jaar aan de top kost regeren populariteit. De rivaal die er al was krijgt kracht in de partij: debat, deal, en als partijleider een greep naar het leiderschap. Einddoel: de geschiedenisboeken (8 jaar aan de top, of 4 jaar met 3 eigen wetten, en populair). Vijf levens: actieve NL-politicus raad 20, Kamer 28, premier 32; Amerikaan via staat en gouverneur; eigen partij zonder rivaal. |
| 57 Gezin en nalatenschap | Klaar (`gez57.js`). Opvoeden heeft nu gevolgen: naast discipline groeit zelfvertrouwen (band, clubs, huisregels, rapport); op de 18e verjaardag een moment met drie dingen om mee te geven, en daaruit volgt wie je kind wordt (gedreven, avontuurlijk, onzeker, stuurloos, evenwichtig), met karakter en kans op studeren; stuurloze kinderen komen later soms in de problemen. Te zien als Opvoeding in het scherm van je kind. Familienaam die groeit over generaties (gewone familie tot dynastie, in de Stamboom), familiemotto met een klein voordeel voor je erfgenaam. Familiebedrijf: volwassen kind in de zaak halen; als je verder speelt als dat kind begin je met zakeninstinct, en het bedrijf telt generaties. Prestaties Een groot geslacht en Familiebedrijf. Erfenis en erfruzie bestonden al. Vijf levens: strenge betrokken ouder krijgt gedreven kinderen, afwezige ouder een stuurloos kind, dochter neemt de bakkerij over. |
| 58 Ouder worden 2.0 | Klaar (`ouder58.js`), mild. De rij Met pensioen in het werkscherm opent Je pensioen: een grote reis (zeven bestemmingen, samen met je partner), vrijwilligerswerk (zes plekken, elk jaar wat geluk en karma; na tien jaar vrijwilliger van het jaar), een vaste oppasdag voor kleinkinderen onder de 13 (de band groeit elk jaar), iets nieuws leren, overwinteren in de zon (stopt vanzelf als het geld op is), je memoires schrijven. Wie 60+ is en alleen (weduw(e) of gescheiden) kan nog één keer verliefd worden. Gouden jaren tellen pensioenjaren waarin je gelukkig bent. Prestaties Wereldreiziger op leeftijd, Vrijwilliger van het jaar, Memoires, Gouden jaren; alinea op je grafsteen. Vijf levens: actieve gepensioneerde, opa en oma, weduwe vindt nieuwe liefde, krap pensioen, werkt door zonder pensioenmomenten. |
| 59 Levensdoelen | Klaar (`doel59.js`). Bucketlist voor iedereen: kies tot vijf levensdoelen uit 21 (liefde, werk, avontuur, kennis, goed doen, bezit, gezondheid), via Menu → Jouw leven → Levensdoelen; op je 16e (of één keer bij een bestaand leven) de vraag wat je wilt bereiken. Elk jaar wordt gekeken of je een doel haalde (logboek, geluk). Eindscore: +2 per gehaald doel (max +10), op de grafsteen staan Eindscore (met een oordeel) en Levensdoelen. Alles gehaald (minstens drie): lint Doelgericht (als je geen bijzonder lint hebt) en prestatie Doelgericht; alinea op je grafsteen. Vijf levens: gezinsmens haalde 4 van 4, carrièrejager 3 van 3, weldoener 3 van 3, oud leven één keer gevraagd, grafsteen toont 3 van 3. |
