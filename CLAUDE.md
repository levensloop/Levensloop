# Levensloop: projectcontext

Levensloop is een persoonlijke, Nederlandstalige BitLife-kloon van Thijmen. Eén HTML-bestand met inline CSS en JS, zonder framework en zonder server. Thijmen speelt het als offline app op zijn iPhone (PWA op GitHub Pages).

## Werkafspraken met Thijmen

- Antwoord altijd in het Nederlands, kort en in gewone taal. Thijmen is geen programmeur.
- Vaste werkwijze: Thijmen vraagt iets → jij schrijft een kort plan en stelt keuzevragen → Thijmen zegt "begin", "door" of "volgende" → jij voert uit → jij meldt per punt wat er veranderd is.
- Commit en push alleen als Thijmen erom vraagt. Online zetten = `deploy-app.sh`. Sinds 18 nov 2026: elke fase uit VERBETERPLAN3 gaat online zodra die klaar en getest is.
- Blijf van Levensloop v1 af (https://claude.ai/artifact/64NC1MwHRkii7p8YAjtP9e). Dat is een back-up.
- Ontwerp: indeling van v1 aanhouden, lichtblauw (`#2b9cf2` / `#1477c8`), luchtige BitLife-toon. Geen donkere modus.
- Bestaande levens op Thijmens iPhone mogen nooit stukgaan. Elke wijziging aan de opslag of aan de vorm van `S` krijgt een migratie die oude gegevens omzet.
- Thijmens e-mailadres is privé en gaat nooit naar externe diensten.

## Plannen

- `VERBETERPLAN.md`: fase 0 tot en met 8 (klaar), met de vaste werkwijze per fase.
- `VERBETERPLAN2.md`: fase 9 tot en met 16 (dieper en beter), klaar.
- `VERBETERPLAN3.md`: fase 18 tot en met 23 (realisme, liefde, wonen, minigames, huisdieren, bedrijf), klaar op 18 november 2026.
- `VERBETERPLAN4.md`: fase 24 tot en met 32, overhaul van misdaad (carrière, overvallen, kruimeldiefstal, drugs, politie, bendes, witwassen, gevangenis, vaste crew), klaar op 10 december 2026.
- `VERBETERPLAN6.md`: fase 37 tot en met 42, de misdaadwereld (vaste vijand, corruptie en mollen, misdaadfamilie, groot imperium, je organisatie, één samengesmolten organisatie), klaar op 10 december 2026.
- `VERBETERPLAN7.md`: fase 43 tot en met 50, de top moet je verdienen (trager omhoog, opsporingsteam, kartels, verraad, politiek, bezit 2.0, meer met geld, einddoelen). Wacht op akkoord van Thijmen.
- `VERBETERPLAN5.md`: fase 33 tot en met 36, Gevangenis 2.0 (eigen gevangenisscherm, mensen, juridisch en per land met doodstraf in de VS, na de vrijlating), klaar op 10 december 2026.

## Waar alles staat

| Wat | Waar |
|---|---|
| Live app | https://levensloop.github.io/Levensloop/ (hoofdletter L) |
| GitHub | `levensloop/Levensloop`, openbaar. Branch `main` = de gebouwde app (Pages vanaf de root, alleen via `deploy-app.sh`). Branch `bron` = deze broncode met tests en plannen. |
| Broncode | branch `bron` van `levensloop/Levensloop` (`git clone -b bron https://github.com/levensloop/levensloop`). Map `src/` is de enige bron; `index.html`, `pwa/index.html` en `pwa/sw.js` worden gebouwd en staan niet in git. |
| claude.ai-versie (v2) | https://claude.ai/artifact/Qo9ckapq8qJfpELC7tyW54. Thijmen speelt nu de iPhone-app; de artifact hoeft alleen bijgewerkt te worden als hij erom vraagt. |

## Bouwen, testen, online zetten

```bash
bash tests/run.sh                  # alles in één keer: bouwen, server, korte simulaties, migratietest; rood bij nieuwe JS-fouten
FULL=1 bash tests/run.sh           # volledige ronde (17 landen × 2 levens) voor het afsluiten van een fase
bash build.sh                      # maakt index.html (claude.ai-versie) en pwa/ (iPhone-app), draait node --check
cd pwa && python3 -m http.server 8765 &   # lokale testserver, nodig voor alle testscripts
cd tests/review
LIVES=2 PAR=4 MONKEY=0 OUT=passive.json node sim.js   # passieve speler: alleen ouder worden, willekeurige antwoorden
LIVES=2 PAR=4 MONKEY=1 OUT=monkey.json  node sim.js   # aap: klikt ook willekeurig door alle menu's
node stats.js passive.json monkey.json                # kerncijfers, vergelijk met tests/nulmeting/
bash deploy-app.sh                 # bouwt, kopieert pwa/ naar de GitHub-clone en pusht (alleen op verzoek)
```

- `sim.js` speelt hele levens via de echte knoppen (iPhone 13-viewport, tijd ×6 versneld). Omgevingsvariabelen: `WARP`, `LIVES` (per land), `PAR`, `MONKEY`, `CC` (landcodes), `OUT`. Het verzamelt JS-fouten, vastlopers, pop-uptitels, opslaggrootte en jaarcijfers.
- Overige scripts in `tests/review/`: `tour.js` en `tour2.js` (schermafbeeldingen van alle schermen, maak eerst een map `shots/`), `menus.js` (inventaris van menu's), `feat.js` (maandmodus, herladen, terugspoelen), `death.js`, `harvest.js` (teksten die je in het buitenland ziet), `perf.js` (snelheid en opslaglimiet), `logdump.js` (volledig logboek van één leven), `probe2.js`.
- `tests/auto.js` is de gedeelde autospeler (`window.AUTO`) die pop-ups en minigames afhandelt.
- `tests/nulmeting/` bevat de metingen van 11 november 2026 (vóór dit verbeterplan).
- `tests/fixtures/*.json`: ruwe `localStorage` van levens gemaakt met versie 20261105-2229 (kind, werkende van 40, gepensioneerde met huis en politiek, een afgesloten leven met erfgenaam, en `alles.json` met alles samen). `tests/review/migratie.js` laadt ze in de nieuwe versie en controleert dat elk leven opent, een jaar ouder kan worden en na herladen nog bestaat. Niet opnieuw maken: ze moeten oud blijven. `tests/review/fixtures.js` is het script waarmee ze gemaakt zijn.
- `tests/review/backup.test.js` (reservekopie: exporteren, wissen, importeren) en `perf.js` (snelheid; hoeveel levens van 60 jaar passen, doel 30) draaien in `run.sh` mee.
- `tests/review/regress.js`: per opgeloste fout een kleine controle in de echte app (`node regress.js 1.5` draait alleen de 1.5-tests). Voeg bij elke opgeloste fout een test toe.
- `tests/review/lives.js` + `livesNN.js`: per fase vijf volledige levens met elk een eigen invalshoek (`URL=... node lives.js lives24.js`). Thijmens werkwijze sinds verbeterplan 4: na elke fase deze vijf levens, dan online.
- `tests/review/f9tour.js`: rondgang voor fase 9 t/m 16 (17 situaties: kinderen, partner, familie, buitenland, werk, school, studie, gezondheid, activiteiten, geld, acteur, muzikant, model, presentator, sport, misdaad, lang leven). Controles in `regress.js` heten 9.1 t/m 16.3 (`node regress.js 9` enz.).
- Valkuil: na een keuze haalt `processQ` het huidige item uit de wachtrij. Wil je vanuit een keuze iets direct laten volgen, gebruik dan `Q.splice(1,0,item)` (zie `qNext` in crime16.js), niet `Q.unshift`.
- Pop-ups meten: `stats.js` telt schermen (een keuze plus de uitslag zijn er 2). Doel sinds fase 9: ongeveer 2 schermen per jaar.
- `tests/review/f8tour.js`: klikt voor elk fase 8-onderdeel door alle nieuwe rijen en speelt elke nieuwe gebeurtenis een paar keer (draait mee in `run.sh`). De fase 8-controles in `regress.js` heten 8.1a t/m 8.8 (`node regress.js 8`).
- `build.sh` stopt bij dubbele gebeurtenis-ID's en bij `S.job.perf` zonder controle op `S.job`, en waarschuwt bij dubbele functienamen.
- `tests/bekende-fouten.txt`: JS-fouten die nog niet opgelost zijn en de test niet rood maken. Haal een regel weg zodra de fout is opgelost.
- `tests/review/check.js` telt de JS-fouten in de simulatie-uitvoer; uitvoer van `run.sh` staat in `tests/out/` (niet in git).
- `deploy-app.sh` verwacht een clone van branch `main` in `../levensloop-gh` (of zet `LEVENSLOOP_GH`); die maakt hij zelf aan als hij ontbreekt. Gebruik daarvoor nooit de map met de broncode (branch `bron`). Commit-attributie geef je mee via `COMMIT_TRAILER`.
- Playwright en Chromium zijn in de Claude-omgeving al geïnstalleerd. Niet opnieuw installeren.

## Opbouw van de code

`build.sh` plakt `src/head.html`, `src/theme.css`, `src/body.html` en alle JS-bestanden in vaste volgorde achter elkaar. Alles is globaal (ongeveer 800 functies), dus de volgorde in `build.sh` telt en namen mogen niet botsen.

Volgorde: data, loc, events, engine, career, sectors, icons, avatar, house, choices, create, circle, fight, celeb, ui, store, backup, assets, finance, debt, family, minigames, crime2, health, leisure, acts, events2, events3, prison, biz, social, realty, school, legacy, politics, polsys, prlite, politics2, politics3, pres, reg, mil, mil2, war, mil3, occ, eco, eco2, eco3, coup, coup2, f8, royal, careers8, school2, ident, heir, haunt, god, people9, family9, calm9, work10, health11, acts12, money13, fame14, sport15, crime16, looks17, vote17, real18, love19, home20, mg21, pets22, biz23, crime24, heist25, petty26, drugs27, police28, gang29, launder30, prison31, crew32, jail33, people34, law35, free36, prices, nemesis37, corrupt38, family39, settle39, empire40, org41, org42, snel, diag, vangnet, boot. `boot.js` start het spel en moet altijd als laatste.

| Bestand | Inhoud |
|---|---|
| `data.js` | landen (`COUNTRIES`, 17 stuks), namen, banen, prestaties |
| `events.js`, `events2.js` | gebeurtenissen (ruim 390) |
| `engine.js` | toestand `S`, `advance()`, sterfte, belasting, momentopnames voor de tijdmachine |
| `ui.js` | schermen, pop-ups, `loadLife`, `boot`, doodscherm, startscherm |
| `store.js` | opslag v2: index `levensloop.v2`, per leven `levensloop.v2.l.<id>`, opnames `levensloop.v2.s.<id>` als verschillen (patches); `lsLoad`, `lsSave`, `saveLife`, migratie van `levensloop.v1`, melding bij volle opslag |
| `backup.js` | reservekopie: Menu → Reservekopie en de knop op het startscherm; exporteren (deelknop, download, tekst) en importeren (bestand, plakken) |
| `acts.js`, `leisure.js`, `health.js`, `assets.js`, `finance.js`, `house.js`, `realty.js` | activiteiten, casino, zorg, bezit, beleggen, wonen |
| `family.js`, `circle.js`, `legacy.js` | relaties, vrienden, erven en begrafenissen |
| `career.js`, `sectors.js`, `fight.js`, `celeb.js`, `social.js`, `biz.js` | werk, sport, roem, social media, eigen bedrijf |
| `school.js` | schoolsysteem, vakken, cijfers |
| `crime2.js`, `prison.js` | misdaad, gevangenis |
| `politics*.js`, `polsys.js`, `prlite.js`, `pres.js`, `reg.js` | politiek per land (parlementair, VS-systeem, presidenten, regio's, staatshoofd) |
| `mil*.js`, `war.js`, `occ.js` | leger, missies, oorlog, bezetting |
| `eco*.js` | economie, rente, staatsschuld, wereldnieuws |
| `coup.js`, `coup2.js` | staatsgreep en dictatuur |
| `loc.js` | buitenland (fase 6): `LOC[land]` met schoolniveaus, landstaal, festivals, clubs, legeronderdelen; `loc()`, `lvlN()`, `subjName()`, `quizPool()`; `locText()` vervangt buiten Nederland typisch Nederlandse termen in logboek, pop-ups, rijen en kaarten. Nederland houdt exact de oude teksten. |
| `debt.js` | rood staan (streng): 12% rente, jaarlijkse logregel, grens naar inkomen en bezit (`debtLimit`), gebeurtenis "Schuldeisers" (verkopen, lening, schuldsanering, negeren), faillissement, kredietregistratie (`bkr()`) |
| `vangnet.js` | vangt JS-fouten op: pop-up dicht, melding "Er ging iets mis. Je leven is bewaard.", laatste 20 fouten in `levensloop.errors`, te zien via Menu → Foutenlog. Ook fouten die `safe()` stil opvangt komen daarin. |
| `diag.js` | verborgen meetscherm (5× tikken op de versie onderaan het hoofdmenu): schermmaten, proefstanden A–E voor de indeling, hulplijnen. Stand bewaard onder `levensloop.layout`. |
| `f8.js` | fase 8: haakjes die de kern aanroept (`f8Year`, `f8Inc`, `f8Busy`, `f8Birth`, `f8Inherit`, `f8Sub`, `f8Pre`, `f8Ach`, `f8JobRows`, `f8Special`, `f8Person`). Elk nieuw onderdeel zet zijn functies in `F8.year`, `F8.inc` enz. |
| `royal.js` | koningshuis (`S.roy`, verzonnen huizen in NL, BE, UK, ES; lijn van troonopvolging `royLine()`/`royPos()`, kroning, aftreden, toestemming voor een huwelijk, referendum) en adel (`S.adel`, titel voor je naam, landgoed). Titels en troon gaan mee bij erven. |
| `careers8.js` | astronaut (`S.ast`), geheim agent (`S.spy`, dekmantel als ondertitel), sekteleider (`S.sekte`), straathandel (`S.str`, zwart geld via `dirtyIn`). `hire` is omwikkeld: geen gewone baan naast deze loopbanen. |
| `school2.js` | schoolleven (`S.sch`): populariteit, groepen (`KLIEK`), clubs (`SCLUB`) met jaarhoogtepunt, schoolfeest, jaarboek, galakoning(in). Vervangt de rij Naschoolse club. |
| `ident.js` | identiteit (`S.idn`): op wie je valt (`S.flags.pref`), uit de kast komen, genderidentiteit en transitie; per land acceptatie, huwelijk en paspoortregels in `IDC`. Activiteit Identiteit vanaf 12 jaar. |
| `heir.js` | erfstukken en verzamelingen (`S.coll`). Erfstukken tellen niet mee in het vermogen en gaan altijd naar je erfgenaam (generatie +1); verzamelingen tellen wel mee (`collVal` in `netWorth`) en worden bij je dood verkocht. |
| `haunt.js` | spookhuizen (`p.ghost` op een woning; `mkListing`, `buyHouse` en `sheetProp` zijn omwikkeld; bij Chaos Rustig een nuchtere verklaring) en exotische huisdieren (`EXO`, regels per land, `p.exo`). |
| `god.js` | editor op het knoppenscherm (familie: rijkdom, broers en zussen, namen ouders; afkomst) en God-modus (`S.settings.god`, Menu → Spel). Gebruik zet `S.god=1` (✱ bij prestaties). Karakter van anderen staat in `p.kt` (niet `p.tr`, die is al in gebruik). |
| `people9.js` | fase 9: karakter voor iedereen (`p.kt`, `KTXT`), geheugen (`p.mem`, `MEMT`, `memAdd`, `mood`), eigen levensloop (`p.lf`, `lifeOne`/`lifeYear`: opleiding, werk, liefde (`lf.ps`), kinderen, verhuizen, emigreren (`p.cc`), ziek (`p.ill`, `p.chr`)), berichten (`S.inbox`, `IBX`, `ibAdd`, `ibYear`; teller `.ib9` op het tabblad Relaties), `f9Card`/`f9Tag`, `curP` (scherm van een persoon) en wrappers om `doAct`, `fightFlow`, `birthChild`, `emigrate`, `render` (`f9Samen`: getrouwd = samenwonen), verder spelen als kleinkind (`f9GKRel`), migratie `f9Migrate`. |
| `family9.js` | fase 9: kinderen per leeftijd (`kidSchool`, `rapport`, clubs `CLB`, huisregels `HR`), partner (`decide`, `HH`, `kwOf`), vriendengroepen (`p.grp`, `GRPN`, `S.bff`, `S.oldF`), grote familiemomenten (`f9_*`, hooguit één per jaar via `fmFree`/`fmTake` en `S.fmY`). |
| `calm9.js` | fase 9.9: kleine gebeurtenissen worden een logregel (`LOGEV`, `autoEv`, wrapper om `processQ`), iets minder willekeurige gebeurtenissen (wrapper om `rollEvent`). Stemuitslagen gaan naar het logboek via `vlog` in politics.js. |
| `work10.js` | fase 10: 16 nieuwe beroepen en 8 studies (`JOBS10`, `PATHS`), werkdag (situatie of logregel), jaargesprek, werktijden (`S.job.wl`, `salary` gewrapt), burn-out, ouderschapsverlof, sabbatical, leidinggevende (`boss`), docenten (`sheetDocs`), klas overslaan, stage en buitenlandsemester. `perfAdd` voor prestaties. |
| `health11.js` | fase 11 (mild, geen dementie, geen levenseinde): klachten vóór de diagnose (`il.und`, `SYM`), extra milde ziektes, Alzheimer uit `ILLO`, behandelplan (`h11_zkh`), leefstijl en fitheid (`S.ls`, `S.fit`), seniorenwoning en zorgcentrum, mantelzorg, opa/oma-rijen. |
| `acts12.js` | fase 12: met wie (`withWho`, `withFx`), keuze-momenten (`scene`), bioscoop, dierentuin, pretpark, 30 bestemmingen (`DEST`, `trip`, `S.souv`), uitgaan met drank-keuze, cultuur, buiten (`S.tuin`), sport kijken (`S.fav`), leren (`S.lang`, cursussen, `S.faith`), hobby wordt beroep. |
| `money13.js` | fase 13: 8 extra aandelen (20 in totaal), APK en onderhoud, ligplaats, drinken en rijden, belastingaangifte, personeel (`S.staff`), stichting (`S.found`), lijfrente (`S.lijf`, telt in `netWorth`). |
| `fame14.js` | fase 14: presentator (nieuw beroep), projecten (`S.p14`: rollen, nummers en albums, castings, boeken, programma), echte prijzen en hitlijsten per land (`AWARD`, `CHART`, `BSL`), manager, eigen merk (`S.brand14`), gecanceld. |
| `sport15.js` | fase 15: echte clubs en competities (`RCLUB`, `LEAGUE`), eindstand of wereldranglijst, toernooien (`TOURN`), nationaal team, EK/WK/Olympische Spelen, bekerfinale, zaakwaarnemer, na de carrière. |
| `crime16.js` | fase 16 (milder): verhoor vóór elke rechtszaak (`c16_verhoor`, `qNext`), schikking, hacken/afpersing/heling, moord en huurmoord als spelregel (`murderMenu`, `S.crim.moord`, recherche `c16_moordzaak`; doelwit vanaf 16 jaar), een nieuwe start, slachtoffer (`c16_slachtoffer`). |
| `looks17.js` | namen en uiterlijk passen bij het geslacht: `nameG(naam)` (engine.js), `looksMigrate` zet oude levens recht (rol met vast geslacht → nieuwe naam; anders volgt geslacht de naam). Kapsels: `FHAIR` (12 vrouwenkapsels) en `MHAIR` (16 mannenkapsels), 18 baarden in `BEARDN`; nieuwe nummers alleen achteraan toevoegen (oude levens bewaren het nummer). `fixHair` geeft bestaande personen eenmalig (`h12`, `h13`) een passend en gevarieerd model; Kalend tekent tot 35 jaar als Kort en `fixHair` in avatar.js; vrouwen hebben wimpers en gekleurde lippen. Familie staat altijd bovenaan in het moordmenu. |
| `vote17.js` | stemmen als gewone burger: standaard `voteMode()==='same'`; bij 18 één keer `vote18` (voorkeurspartij in `S.pw.vote`, `S.flags.vote18`), daarna een logregel per verkiezing (ook VS en presidentslanden). Pop-ups alleen met `polPro()` of de stand 'Elke keer vragen'. Menu: `voteMenu`. Verder in fase 17: berichten met leeftijdsgrenzen (`ibAdd`, `giftCost`), schooladvies uit je cijfers (`setAdvice`), echte doodsoorzaak i.p.v. 'een slechte gezondheid' (`deathCause` in health11.js). |
| `real18.js` | fase 18 realisme: tot 12 jaar betalen je ouders bij gewone activiteiten (`KIDPAY`; `openSheet` markeert zo'n scherm met `kp` en telt je geld niet mee voor wat aan staat; `doAct` zet de kosten terug en meldt "Je ouders betalen"), huisdier onder 18 via `petYes`. Speurtochten: `tests/review/real18*.js`. |
| `love19.js` | fase 19 liefde: datingapp (`S.dapp`, `dating` vervangen vanaf 18, `openMatch`), ring (`S.ring`) en aanzoek (`proposeFlow`), partner-aanzoek `l19_aanzoek`, bruiloft plannen (`weddingPlan`, `wedDay`, `p.wed`; `canMarry` volgt de regels van ident.js), ruzie `l19_ruzie`, scheiding (`breakUp` omwikkeld: huis uitkopen of verkopen, partneralimentatie `S.alim`). |
| `home20.js` | fase 20 wonen: steden (`CITY20` ligging en prijsniveau, `cityKm`, `cityIdx`; `mkListing` en `sheetRent` omwikkeld), verhuizen (`moveCity`→`moveJob`→`moveHouse`→`moveGo`; reizen `S.cmt`, thuiswerken `S.job.rem`, rijen in het werkscherm via `circRow`), inrichten (`inrMenu`, `S.home.inr`), buren `nb_schutting`/`nb_oppas`/`nb_app`, studentenhuis `st20_*` (`S.sth`, `setRent` omwikkeld). |
| `mg21.js` | fase 21 minigames: aan/uit (`mgOn`, `S.settings.mg`, rij in `sheetMain`); alle vaardigheids-minigames omwikkeld met `mgW` (automatische uitslag `MGAUTO`); rijexamen `drivingExam` (`S.flags.rijles`, `S.flags.theorie`), sollicitatie `mgInterview` vervangen, sportwedstrijd `sportMatch` + `mgPenalty`, vragen `QB21`/`QB21H`. Nieuwe minigames: voeg ze toe aan `MGAUTO` en omwikkel ze met `mgW`. |
| `pets22.js` | fase 22 huisdieren: extra rijen in het scherm van een dier via een wrapper om `sheetPerson` (`pet22Rows`; het gewone `F8.person` komt bij huisdieren niet aan de beurt), gezondheid `p.hl`, karakter `p.pkt`, geslacht `p.pg`, trucjes `p.tr22`, bekers `p.cups`, `p.fix`; nieuwe soorten in `PETS`/`PETBR`/`PETEM`; momenten `p22_nest`, `p22_oud`, `p22_afscheid`. |
| `biz23.js` | fase 23 bedrijf: concurrent `b.rv` (`rvName`, `b23_rival`, `rvPrice`, `buyRival`; drukt elk jaar `b.demand`), producten `b.prods` (`launchMenu`, `doLaunch`, `prodResolve`; hit geeft `b.mkt`), medewerker van het jaar (`empOfYear`); rijen via een wrapper om `sheetBiz`. |
| `crime24.js` | fase 24 misdaadcarrière: `CR()` (= `S.crim.cr`, met migratie voor oude levens), rang `RANK24`/`rankIdx`/`repAdd`, straatnaam `c24_nick`, vaardigheden `CSK24`/`CRSK`/`skUp` (via een wrapper om `resolveCrime`), contacten `CON24`/`hasCon`/`conMenu` (`c24_contact`), vaste advocaat via een wrapper om `jail`, nieuw `sheetCrime` met groepen `GRP24`. |
| `heist25.js` | fase 25 overvallen: `HEISTS` uitgebreid met `cls` (klein/middel/groot/overheid, `HCLS25`), overzicht `sheetHeists`, `sheetHeist` vervangen (plan per doelwit in `S.crim.h25.pl`, `plan25`, `need25`, `calc25`, `scout25`, `pick25`), de overval `h25Run` met momenten `M25` en klok (`ST25`, `h25Next`, `h25Alarm`), afloop `h25End` (buit, `GOODS25`, verdelen, verraadlijst `S.crim.h25.bt`, gebeurtenis `h25_verraad`). `crime` is omwikkeld: de oude bankoverval opent het overzicht. |
| `petty26.js` | fase 26 kruimeldiefstal: `crime` omwikkeld voor snoep, winkel, zak, fiets, inbraak en auto (`P26`; eigen pakkans `res26` → `caught26`/`succ26`; onder de 12 `k26_ouders` en huisarrest `ha26`), gestolen spullen `S.crim.st26` (`stAdd`, `stVal`, `sheetStash`, `heler26`, `online26`, `plein26`; rij via een wrapper om `crRow`). Misdrijven-activiteit vanaf 8 jaar. |
| `drugs27.js` | fase 27 drugshandel: `S.crim.dr` via `D27()` (`inv`, `q`, `area`, `kl`, `run`, `house`, `kluis`, `debt`/`dTo`/`dueY`, `riv`, `wr`), `sheetDrugs`, `buy27`, `area27`, `street27`, `cut27`, `sell27(budget)`, `rip27`; betalen via `payDirty`/`canPay` (eerst zwart geld); gebeurtenissen `d27_inval` (`raid27`), `d27_rivaal`, `d27_schuld`, `d27_wraak`; jaarhaak verkoopt en kiest hooguit één gebeurtenis. Rij in het misdaadscherm via een wrapper om `crRow`. |
| `police28.js` | fase 28 politie: `POL28`/`pol28()` per land; de pakkans `p` van elk misdrijf in `CRIMES` is een getter (basis × `pol28().pak`; toewijzen blijft werken); `jail` omwikkeld (land, drugs, advocaat `S.crim.adv28`, gebruikt dossierbewijs op). Dossier `DOS()`/`dosAdd`/`DOS28`, jaarhaak, `p28_inval`, `sheetDossier`, `fix28`; kroongetuige als keuze in `EV.s_trial` → `p28_bescherming`/`p28_wraak` (`S.crim.krg`); vluchten `flee28`/`move28` (`S.crim.fled`), `alias28`, `p28_interpol`/`ext28`. Rij in het misdaadscherm via een wrapper om `sheetCrime`. |
| `gang29.js` | fase 29 bendes: wijken en rivalen `G29()` (= `S.crim.g29`, opnieuw per stad), `myWk`, `rvOf`, `sync29` (laat wijken volgen op `o.turf`), `str29`, `take29`, `truce29`, leden `g29p`/`memMenu` (`o.succ`), gebeurtenissen `g29_aanval`, `g29_verraad`, `g29_maffia` (`o.fam`), jaarhaak (hooguit één bendegebeurtenis); extra secties via een wrapper om `sheetOrg`. |
| `launder30.js` | fase 30 witwassen: `sheetLaunder` vervangen; `WW()` (= `S.crim.ww`: verdenking `v`, `cry`, `vg`, `art`, `tot`), grens per bedrijf `wwLim` (`CASHBIZ`, gebruikt in `S.acts['ww'+b.id]`), `wwSusp`, onderzoek `w30_onderzoek` met `seize30`; `netWorth` omwikkeld. |
| `prison31.js` | fase 31 gevangenis (bovenop prison.js): `J31()` vult `J.g31` (bende-rang, vijand) en `J.tr` (handel); `gangUp31`, `smuggle31` (`TR31`, `CH31`), ontsnappen in stappen `escMenu`/`escCrew`/`escPrep`/`escGo` (`J.esc`, `ESC31`), `shorten31`; gebeurtenissen `j31_strijd`, `j31_bedreigd`, `j31_inspectie`; extra secties via een wrapper om `jailActs`. |
| `crew32.js` | fase 32 vaste crew en bevrijden: `CW()` (= `S.crim.cw`: `mem` met `{id,r,loy,jobs,src,jail,hide,bv}`, `ppl` voor ingehuurde profs), `cwP`, `cwOf`, `cwFree`, `cwAdd`, `cwJail`, `cwFreeUp`; `crewPool`, `cutPct` en `sheetHeist` omwikkeld (`cwFill`); haken `crewAfter32`/`crewCaught32` in heist25 `h25End`; `sheetCrew`, `memMenu32`, `hire32`; bevrijden `sheetBreak`/`bvPlan`/`bvCalc`/`bvRun` met momenten `BVM` en `bvEnd`; gebeurtenissen `c32_opgepakt`, `c32_deal`. Rij in het misdaadscherm via een wrapper om `crRow` (bij afpersing). |
| `jail33.js` | fase 33 gevangenisscherm: `render` omwikkeld (klasse `jailmode` op `#scr-game`, dashboard `#jdash` via `dash33`, tabbladen herbenoemd met `TABS33`, logboek via `jlog`), `jailPart` verdeelt de secties van `jailActs` over `sheetRitme`/`sheetJur`/`sheetMens`/`sheetPlan` (`TAB33`), dagritme `RIT33`/`rit33`/`ritSet`/`ritYear`, `J.kort` via `kortAdd` (L omwikkeld voor 'Strafkorting'), `jail` omwikkeld (`J.w33`, `j33_bedrijf`), `bizYear` en `release` omwikkeld (`b.j33` = mgr/dicht), `ibAdd` geblokkeerd in de cel. |
| `people34.js` | fase 34 mensen binnen en buiten: celgenoot met karakter (`CG34`, `cgK34`, `p.k34`, `cgYear34`; `J.cell` uit oude levens wordt via een wrapper om `prisonPeople` een medegevangene: `cgMig34`), maten en vijanden (`p.foe`, `foeChk34`, `j34_vijand`), wisselende afdeling (`turnover34`, `newInmates34`), directeur (`J.dir34`, `dirMenu34`), buiten (`out34`, `sheetOut34`, bezoek `BZ34`/`S.acts.bz34`, contact `p.c34`), partner haakt af (`j34_uit`), na vrijlating vriend buiten (`exFriend34`, `p.ex34`). `sheetMens` staat hier (niet meer in jail33); `sheetInmates`, `sheetInmate` en `release` omwikkeld; `EV.j_cel` staat uit (vervangen door `j34_cel`), `EV.j_plan` en `EV.j_bezoek` aangepast. |
| `law35.js` | fase 35 juridisch en per land: `PR35`/`pr35()` (regime, sfeer `s` −2..2, enkelband `eb`, echte namen per soort; `prisonName` omwikkeld), doodstraf in de VS (`EV.s_trial.x` omwikkeld, `S.crim.ds35w`, `jail` omwikkeld → `drow35`; dodencel = type zwaar + `J.ds35` met `yrs`, `dat`, `pub`, `gr`, `bew`; `isDR`, `drowMenu35`, `ber35`, `gratie35`, `commute35` → `J.life35`, `j35_datum`, `j35_laatste`, `execute35` → `die('doodstraf')`), `ritSet`, `prisonYear`, `dash33`, `sheetJur` en `jailPart` omwikkeld; ziekenboeg/isoleer/sfeer in een jaarhaak; `appeal35` (hoger beroep en cassatie, `J.ber35`). |
| `free36.js` | fase 36 na de vrijlating: `jail` omwikkeld (`j36_huis`: huur doorbetalen, partner neemt over via `S.home.p36`/`r36`/`n36`, opzeggen → `S.home.j36`), `release` omwikkeld (`S.crim.free36`, `j36_wonen`, `j36_kind`), Opnieuw beginnen `freeRows36` via een wrapper om `postRows` (`free36()` = tot 5 jaar na vrijlating; `tv36()` kans op terugval met redenen; `work36`; `S.crim.zh36`), jaarhaak terugval (`j36_exgev`, `j36_crew`). |
| `prices.js` | geen inflatie meer (keuze Thijmen 10 dec 2026, zoals BitLife): `S.cpi` blijft 1 (engine.js `advance`; huur stijgt alleen bij een vrije huurmarkt, eigen huis groeit met de echte huizenprijs). `deflate(s)` zet oude levens met een hogere index terug (huur, huizen en hypotheken, auto's, bedrijven en personeel, pensioen, alimentatie; geld en beleggingen blijven) via wrappers om `migrate` en `advance`. |
| `nemesis37.js` | fase 37 vaste vijand: `NM()` (= `S.crim.nm37`: `rc` rechercheur met `rank`/`obs`/`int`/`sec`/`cool`/`paid`/`gone`, `rv` rivaal met `nick`/`org`/`pw`/`hate`/`st` actief-vast-vrede-gevlucht), `mkFoe37`, jaarhaak (verschijnen, promotie, opgeven, hooguit één zet per jaar), `n37_rc_in`, `n37_rc`, `n37_rc_weg`, `n37_rv_in`, `n37_rv`, acties `rcRows37`/`rvRows37`, scherm `sheetNm37` via een wrapper om `sheetCrime`; `dosAdd` omwikkeld (`S.crim.low37`: een jaar rustig aan). |
| `corrupt38.js` | fase 38 corruptie en mollen: `NET38()` (= `S.crim.net38`, leden `{k,id,first,last,g,y,loy,out}`), soorten `NT38` (officier, rechter, recherche, douane, wethouder, kamerlid), `hasNet(k)` (ook 'politie' via contact agent of omgekochte rechercheur), `recruit38`/`recruitMenu38`, jaarhaak (betalen `fee38`, onderzoek `c38_onderzoek`, effecten, `mole38Year`), `jail` en `L` omwikkeld (lagere straf), `dosAdd` omwikkeld, `processQ` omwikkeld (inval → `c38_tip`), mollen `S.crim.mol38` (`crewList38`, `moleP38`, `moleTest38`, `moleAccuse38`, `c38_mol`, `rm38`), scherm `sheetNet38` via een wrapper om `sheetCrime` (in de sectie Vijanden). |
| `family39.js` | fase 39 misdaadfamilie: `F39()` (= `S.crim.fam39`: `m` per persoon-id `{r,loy,y,jobs}`, `succ`, `n`), `ROL39`, `ask39`, `memMenu39`, `succSet39` (zet ook een spiegellid in `S.crim.org.mem` met `fam39m` en `o.succ`), jaarhaak (rollen, opvolger in de cel; `F8.year.unshift` bewaart `d.kl39`), gebeurtenissen `f39_*`, scherm `sheetFam39` via een wrapper om `sheetCrime`, `F8.inherit` neemt de zaak mee naar het leven van de opvolger. |
| `settle39.js` | afrekenen (tussen fase 39 en 40): `kill39(p,why,cop)` (persoon dood, uit crew en organisatie, moordzaak in `S.crim.moord`), `take39(x)` (deel afpakken), extra keuzes in `EV.c38_mol`, wrappers om `rcRows37` (overplaatsen, zwartmaken, omleggen) en `rvRows37` (zelf afrekenen). In `heist25.js`: keuze 'Hem ter plekke omleggen' bij stelen (`st.kill39`, afgehandeld in `h25Common`), `fin(share,{take,kill})` bij de buit verdelen. |
| `empire40.js` | fase 40 groot imperium: `EMP()` (= `S.crim.emp40`: `rt` routes, `gk` gokhallen, `bg` beschermgeld, `ab` buitenland, `y` inkomsten vorig jaar, `tot`), tabellen `PORT40`, `LAD40`, `WAY40`, `GOK40`, `ZAAK40`; `newRt40`/`rtMenu40`/`rtRisk40`, `newGk40`, `newBg40`/`bgList40`, `newAb40`; gebeurtenissen `e40_vangst`, `e40_gokinval`, `e40_gokschuld`, `e40_zaak`, `e40_buitenland`; jaarhaak (inkomsten, in de cel met of zonder opvolger); scherm `sheetEmp40`. De schermdelen staan in `empRt40`, `empGk40`, `empAb40` (gebruikt door org41); routes geven met `r.keep` een deel aan je straathandel. |
| `org41.js` | fase 41 je organisatie: `ORG()` (= `S.crim.org41`: `n`, `em`, `lvl` 0–4, `y0`, `om` omzet vorig jaar, `st` straat, `kl` klus-pogingen), `lvl41()`, `LAD41`, `req41`, `men41`, `lvlStart41`, `askName41`/`openOrg41`, schermen `sheetOrg41`, `sheetMen41`, `sheetLadder41`, `sheetRoute41` (schuif `r.keep`), klussen `k41_1`–`k41_3` en `klus4_41`, `k41_naam`; onder Werk (`F8.job`, `F8.sub`, `F8.busy` via `orgJob41`); in het misdaadscherm vervangt de rij de rij Drugshandel. De rijen Je imperium en De familiezaak in het misdaadscherm zijn vervallen (nu binnen de organisatie). |
| `org42.js` | fase 42 één samengesmolten organisatie: leden `LD42()` (bende `S.crim.org.mem` met `p.o42` {r,ar,sal,src}, familie, `ORG().ext`; in de maffia `ORG().pp`), `R42`, `rol42`/`loy42`/`loyAdd42`, `newMem42`, `rm42`, `syncRun42` (lopers = `d.run`), `hire42`/`pickRole42`, `memMenu42`, `setRole42`; gebieden `AR42()` (= `ORG().ar`: `{id,k:'wijk'|'stad'|'land',n,em,lt,dr,pr,kl,pol,gr,rv|rvId,bg,gk,inc,sz,stil,tr,pn,ldl}`), `syncAr42` (bendewijken, verhuizen, filialen → landen), `yr42`, `lose42`, `expel42`; jaarhaak en gebeurtenissen `a42_*`; schermen `sheetOrg41` en `sheetMen41` vervangen, `sheetAreas42`, `sheetAr42` (−/+ via `step42`, drugknoppen, prijsschuif), `sheetBuy42`, `sheetGok42`; `rtRisk40`, `sheetCrew`, `crewPool` en `cwP` omwikkeld. |
| `snel.js` | sneller na een tik op OK (13 dec): `renderLog` zet alleen nieuwe regels achteraan bij (`LOGR`; bij ander leven, terugspoelen of ingekort logboek helemaal opnieuw); `saveSoon` slaat na een gewone actie (doAct) en een gevecht net ná het tekenen op; `flushSave` vóór `newLife`, `rewind`, `inherit`, `loadLife` en bij wegklikken. `saveLife` zelf blijft direct opslaan. |
| `src/pwa/` | iPhone-app: `meta.html`, `fix.css`, `pwa.js` (updatebalk), `sw.tpl.js` (service worker), manifest |

## Belangrijkste bouwstenen

- Toestand: `S` (huidig leven), `STORE` (alle levens, in het geheugen). Opslag: zie `store.js` (sinds fase 2; `levensloop.v1` wordt bij de eerste start omgezet). In het geheugen bevat `S.snaps` maximaal 11 jaaropnames `{m,ll,d}` voor de tijdmachine; niet-actieve levens bewaren er 3. De huizenmarkt (`flags.mk`) gaat niet mee in opnames.
- Gebeurtenissen: `E(id,{sys,need,c,w,cd,t,x,ch,f})`, politieke gebeurtenissen `PE(...)`, register `EV`, wachtrij `Q` met `processQ()`.
- Schermen: `modal`, `opts`, `result`, `doAct`, `openSheet`/`closeSheet`/`refreshSheet`, `row`, `sec`, `card`, `kv`, `amountModal`, `toast`.
- Spelwaarden: `hap`, `kar`, `sma`, `sk`, `cash`, `ageY()`, `year()`, `netWorth()`, `L(tekst,klasse)` voor het logboek, `use(k)` en `S.acts[...]` voor "één keer per jaar".
- Tijd: `advance()` → `onAge()`; dood via `die()` → `showDeath()` → `inherit()`.
- Politiek per land: `PSYS[cc]`, `psys()`, `isPres()`, `ptys()`, `natSeats()`.

## Valkuilen

- Geen `alert`, `confirm` of `prompt` gebruiken. Bevestigingen bouw je in het spel zelf.
- Sommige bestanden overschrijven functies uit eerdere bestanden (bijvoorbeeld `misRun` in `mil3.js` en wrappers om `EV.<id>.f`). Zoek op de functienaam in alle bestanden voordat je iets aanpast.
- Veel regels zijn erg lang (ruim 1000 regels boven de 300 tekens). Zoek met `grep -o` en een stuk context in plaats van hele regels te lezen.
- Bedragen worden als kommagetal bewaard. Rond af bij optellen.
- Gebeurtenissen in de wachtrij worden bij het tonen opnieuw gecontroleerd (`e.c`); een gebeurtenis die niet meer klopt (bijv. werk na ontslag) wordt overgeslagen.
- Wie alleen van een uitkering leeft, krijgt lager levensonderhoud (wat er na de huur overblijft, minstens 60%), en de uitkering dekt huur tot 16.000 × prijspeil. Zonder dat zakte een passieve speler elk jaar dieper in het rood.
- `build.sh` maakt ook `pwa/test.html`: dezelfde app met statusbalk `black-translucent`, naam "LL test" en een eigen opslagsleutel (`levensloop.test.v1`), zodat Thijmen die los op zijn beginscherm kan zetten zonder zijn echte levens te raken.
- De service worker cachet de app. Na een deploy ziet Thijmen een balk "Nieuwe versie · tik om bij te werken".

- Het energiesysteem is in fase 2 verwijderd (Thijmens keuze).
- Na openen toont de app meteen het laatst gespeelde leven; het startscherm zit in Menu → Startscherm.
- Balans (fase 3): gezondheid herstelt elk jaar langzaam naar een niveau dat bij de leeftijd past (`birthday` in engine.js); ernstige niet-chronische ziektes genezen ook zonder doktersbezoek (35%/jaar). Staatsschuld schommelt rond `ECO_D0[land]` (eco.js), het kabinet stuurt daarnaar (eco3.js `budYear`).
- Meet balans altijd met minstens 136 passieve levens (`LIVES=8`) en draai dan niets anders tegelijk: met 68 levens of een drukke processor verschillen de medianen tot 10 punten. `MAXAGE=31` geeft snel alleen de jeugd.
