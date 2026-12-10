# Verbeterplan 5: Gevangenis 2.0

Gevraagd door Thijmen op 10 december 2026: "een echt mooi gevangenissysteem waar aan alles gedacht is".

## Keuzes van Thijmen

- Een eigen gevangenisscherm (mockup goedgekeurd: https://claude.ai/artifact/3mH8qNd16RuVmSXUwdyR1f).
- Tijd per jaar, zoals nu.
- Zeker erin: celgenoot en vriendschappen, bezoek en familie, na de vrijlating, gevangenis per land.
- Toon: hard, met doodstraf in de VS.
- Extra: wat je vanuit de cel niet kunt doen (bedrijf, school, uitnodigingen) loopt ook niet door.
- Werkwijze zoals bij plan 4: na elke fase vijf levens met elk een eigen invalshoek, dan online, melding, en door.

## Fases

| Fase | Wat |
|---|---|
| 33 Het gevangenisscherm | Eigen hoofdscherm in de cel (gevangenis, tijd tot vrijlating, respect, gedrag, gezondheid, geluk, celgenoot, dagritme, vorig jaar, logboek). Tabbladen Dagritme, Juridisch, Jaar uitzitten, Mensen, Plannen. Dagritme per jaar. Niets van buiten loopt door: bedrijf (bedrijfsleider, dicht of verkopen), geen uitnodigingen. Strafkorting en extra straf bijhouden. |
| 34 Mensen binnen en buiten | Celgenoot met eigen karakter en band, vrienden en vijanden op de afdeling, bewakers en directeur, bezoek en familie (partner die afhaakt of blijft, kinderen die opgroeien), bellen en brieven. |
| 35 Juridisch en per land | Vonnis, hoger beroep, verlof, voorwaardelijke vrijlating, enkelband; gevangenissen per land (namen, regime, sfeer); doodstraf in de VS (dodencel, beroep, gratie, executie). Ziekenboeg, isoleer, rellen, overplaatsing. |
| 36 Na de vrijlating | Reclassering en meldplicht, werk zoeken met een strafblad (VOG), woning, diploma van binnen, familie, oude contacten en terugval. |

## Voortgang

| Fase | Stand |
|---|---|
| Plan | Klaar; Thijmen: "Ja mooi" op 10 december. |
| 33 Het gevangenisscherm | Klaar en online (`jail33.js`). In de cel wordt het hoofdscherm je cel (`#jdash`): gevangenis, afdeling en cel, tijd tot vrijlating met balk, respect, gedrag, gezondheid, geluk, celgenoot, dagritme, vorig jaar, knop naar het logboek. Tabbladen Dagritme, Juridisch, Jaar uitzitten, Mensen, Plannen; de onderdelen van prison.js en prison31.js staan nu in het juiste tabblad (`jailPart`, `TAB33`). Dagritme (`RIT33`, `J.rit`): twee keuzes per jaar met effect. Bedrijf bij opsluiten: bedrijfsleider, tijdelijk dicht of verkopen (`j33_bedrijf`, `b.j33`); geen jaarplannen of rode cijfers in de cel; geen uitnodigingen (`ibAdd` geblokkeerd). Strafkorting en extra straf in `J.kort`. Vijf levens (`lives33.js`): ondernemer, jongere in de jeugdinrichting, modelgevangene, bendelid, oud leven met minigames: in orde. |
| 34 Mensen binnen en buiten | Klaar en online (`people34.js`). Je celgenoot is een echt persoon met een karakter (`CG34`: de prater, de stille, de opvliegende, de slimme, de oude rot, de nieuweling) dat elk jaar iets doet (`cgYear34`); oude levens: `J.cell` wordt een medegevangene (`cgMig34`); na twee jaar kan je celgenoot vertrekken (`j34_cel`). Maten en vijanden (`p.foe`, `foeChk34`): een vijand kan je opwachten (`j34_vijand`: vechten, maten erbij, melden, afkopen), maten houden vijanden weg, vrede sluiten. Elk jaar komen en gaan er mensen (`turnover34`). Directeur (`dir34`, `dirMenu34`): één verzoek per jaar (overplaatsing, andere cel, bescherming, opleiding, klacht). Buiten (`sheetOut34`): per persoon bezoek (max per jaar: open 6, gesloten 3, zwaar 1, jeugd 4, `BZ34`), bellen, brieven, om geld vragen; zonder contact zakt de band; je partner kan het uitmaken (`j34_uit`); kinderen worden groot zonder jou. Na de vrijlating worden je celgenoot en goede maten vrienden buiten (`exFriend34`, `p.ex34`). Vijf levens (`lives34.js`): celgenoot, vijanden, familiemens, eenzaam, via de directeur: in orde. |
| 35 Juridisch en per land | Klaar en online (`law35.js`). Gevangenissen per land met echte namen, regime en sfeer (`PR35`, van keihard in Brazilië, Mexico en Zuid-Afrika tot rustig in Nederland, Duitsland, Canada en Spanje); de sfeer werkt elk jaar door op gezondheid en geluk; verlof en enkelband alleen waar het land dat kent. Doodstraf in de VS: bij moord kan de aanklager de doodstraf eisen (`EV.s_trial.x`, `S.crim.ds35w`), dodencel (`J.ds35`, `drow35`, `drowMenu35`): beroep met pro-deo- of topadvocaat (`ber35`), nieuw bewijs, een journalist (publiciteit), gratie (`gratie35`); executiedatum `j35_datum` en de laatste dag `j35_laatste` (`die('doodstraf')`), of omzetting naar levenslang (`commute35`, `J.life35`). Ziekenboeg en isoleer in de jaarhaak. Hoger beroep en cassatie met advocaat naar keuze (`appeal35`, `J.ber35`; straf kan ook hoger uitvallen). Vijf levens (`lives35.js`): dodencel zonder verzet, vechten voor je leven, Braziliaanse gevangenis, juridische route, moord in Duitsland: in orde. |
| 36 Na de vrijlating | Klaar en online (`free36.js`). Huurhuis bij een straf van meer dan een jaar (`j36_huis`): blijven betalen, je partner neemt het over (geen huur in de cel, daarna weer samen) of opzeggen; bij vrijlating zonder huis `j36_wonen` (bij familie, begeleide kamer, zelf zoeken). Vijf jaar lang het blok Opnieuw beginnen bij Activiteiten (`freeRows36`, via een wrapper om `postRows`): kans op terugval (`tv36`: hoger zonder werk of woning en met vrienden uit de bajes, je oude bende of crew; lager met partner, familie, baan, zelfhulpgroep en reclassering), werk via de reclassering (`work36`: banen zonder VOG), het goedmaken met familie, zelfhulpgroep (`S.crim.zh36`), je strafblad. Terugval: oude celmaat (`j36_exgev`) of oude crew (`j36_crew`) belt, vaker bij een hoge kans. Kind dat je niet wil zien (`j36_kind`). Vijf levens (`lives36.js`): huis kwijt, samen door, terugval, de nette weg, vader na de bajes: in orde. |
