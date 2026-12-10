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
