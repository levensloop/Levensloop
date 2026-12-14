#!/bin/bash
set -e
cd "$(dirname "$0")"
JS="src/data.js src/loc.js src/events.js src/engine.js src/career.js src/sectors.js src/icons.js src/avatar.js src/house.js src/choices.js src/create.js src/circle.js src/fight.js src/celeb.js src/ui.js src/store.js src/backup.js src/assets.js src/finance.js src/debt.js src/family.js src/minigames.js src/crime2.js src/health.js src/leisure.js src/acts.js src/events2.js src/events3.js src/prison.js src/biz.js src/social.js src/realty.js src/school.js src/legacy.js src/politics.js src/polsys.js src/prlite.js src/politics2.js src/politics3.js src/pres.js src/reg.js src/mil.js src/mil2.js src/war.js src/mil3.js src/occ.js src/eco.js src/eco2.js src/eco3.js src/coup.js src/coup2.js src/f8.js src/royal.js src/careers8.js src/school2.js src/ident.js src/heir.js src/haunt.js src/god.js src/people9.js src/family9.js src/calm9.js src/work10.js src/health11.js src/acts12.js src/money13.js src/fame14.js src/sport15.js src/crime16.js src/looks17.js src/vote17.js src/real18.js src/love19.js src/home20.js src/mg21.js src/pets22.js src/biz23.js src/crime24.js src/heist25.js src/petty26.js src/drugs27.js src/police28.js src/gang29.js src/launder30.js src/prison31.js src/crew32.js src/jail33.js src/people34.js src/law35.js src/free36.js src/prices.js src/nemesis37.js src/corrupt38.js src/family39.js src/settle39.js src/empire40.js src/org41.js src/org42.js src/extra42.js src/top43.js src/ot44.js src/kt45.js src/ver46.js src/macht47.js src/bezit48.js src/geld49.js src/eind50.js src/fix51.js src/loop52.js src/fame53.js src/sport54.js src/biz55.js src/pol56.js src/gez57.js src/ouder58.js src/doel59.js src/snel.js src/diag.js src/vangnet.js src/boot.js"
SP=$(mktemp -d)
# 1) claude.ai-versie
{
  cat src/head.html
  echo '<style>'
  cat src/theme.css
  echo '</style>'
  cat src/body.html
  echo '<script>'
  echo '"use strict";'
  cat $JS
  echo '</script>'
} > index.html
# syntaxcontrole van het hele script
{ cat $JS; } > $SP/all.js
node --check $SP/all.js
# bouwcontroles (verbeterplan 1.12 en 7.1)
D=$(grep -oh "\bP\?E('[a-z0-9_]*'" $JS | sort | uniq -d)
[ -z "$D" ] || { echo "Dubbele gebeurtenis-ID's: $D"; exit 1; }
U=$(grep -oh ".\{9\}S\.job\.perf=clamp(" $JS | grep -v "S\.job&&(" | grep -v "if(S\.job)" || true)
[ -z "$U" ] || { echo "S.job.perf zonder controle op S.job: $U"; exit 1; }
F=$(grep -oh "^function [A-Za-z0-9_]*\|[;}]function [A-Za-z0-9_]*" $JS | sed 's/^[;}]//' | sort | uniq -d | tr '\n' ' ')
[ -z "$F" ] || echo "Let op, dubbele functienamen (de laatste wint): $F"
wc -c index.html
# kopie voor de claude.ai-versie (alleen als die map bestaat)
[ -d ../levensloop-v2 ] && cp index.html ../levensloop-v2/index.html
# 2) offline iPhone-app (PWA)
V=$(date +%Y%m%d-%H%M)
mkdir -p pwa/icons
{
  echo '<!doctype html><html lang="nl"><head><meta charset="utf-8">'
  cat src/pwa/meta.html
  sed 's#<title>Levensloop v2</title>#<title>Levensloop</title>#' src/head.html
  echo '<style>'
  cat src/theme.css
  cat src/pwa/fix.css
  echo '</style></head><body>'
  cat src/body.html
  echo '<script>'
  echo '"use strict";'
  echo "const APP_VERSION='$V';"
  cat $JS
  echo '</script><script>'
  cat src/pwa/pwa.js
  echo '</script></body></html>'
} > pwa/index.html
sed "s/__VERSION__/$V/" src/pwa/sw.tpl.js > pwa/sw.js
cp src/pwa/manifest.webmanifest pwa/manifest.webmanifest
echo "offline-app versie $V: $(wc -c < pwa/index.html) bytes"
