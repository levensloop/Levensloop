/* ================= FASE 54: sport 2.0 (verbeterplan 8, gemiddeld zwaar) =================
   Uit de test: sport was het dunste onderdeel; een voetballer was na vijf jaar prof klaar en daarna gebeurde er niets.
   Bovenop career.js (seizoenen, aanbiedingen, blessures) en sport15 (clubs, toernooien, titels, nationaal team):
   - contract S.sport.ct54 {left}: loopt af → sp54_contract (verlengen, meer geld eisen, transfer naar een grotere club, vrije transfer)
   - trainer S.sport.co54 {n,rel}: band telt mee in je seizoen (P.boost); sp54_bank (op de bank: praten, harder trainen, transfer eisen, mokken)
   - wedstrijdmomenten sp54_wedstrijd (spelen met een pijntje, rust, pijnstillers) en de aanvoerdersband sp54_kapitein (P.cap54)
   - fysio (S.acts.fys54): de helft van de blessures blijft weg
   - prijs voor de beste speler ter wereld sp54_award (P.aw54), scherm sheetLad54 met de weg naar de top
   - einddoel: Hall of Fame bij je afscheid (S.goat54, prestatie goat54) als je een wereldprijs of drie grote titels hebt
   - na je carrière: trainer heeft toptreden (TOP52.coach) */

const pro54=()=>!!(S&&S.sport&&S.sport.st==='pro'&&!inJail());
const D54=()=>SPORTS[S.sport.id];
const AWN54=id=>({voetbal:"de Ballon d'Or",tennis:'de titel speler van het jaar (ATP/WTA)',basketbal:'de MVP-trofee',wielrennen:'de Vélo d\'Or',formule1:'de wereldtitel'}[id]||`de prijs voor beste ${SPORTS[id].n.toLowerCase()}speler ter wereld`);
function coach54(){const P=S.sport;if(!P.co54||P.co54.team!==P.team)P.co54={team:P.team,n:pick(['Erik ten Berg','Marco Rossi','Pep Alvarez','Jürgen Kohl','Louis van Dam','Carlo Bianchi','Didier Laurent']),rel:50};return P.co54}
TOP52.coach=['Trainer van een Europese topclub','Legendarische trainer'];

// ---------- gebeurtenissen ----------
E('sp54_contract',{sys:1,need:()=>pro54(),t:'Je contract loopt af',x:()=>{const P=S.sport;const last=P.seasons[P.seasons.length-1];return `Je contract bij ${P.team} loopt af. Je laatste seizoen: ${last?last.perf:50}%.${P.agent?' Je zaakwaarnemer staat klaar.':''}`},ch:[
 ['✍️ Verlengen bij je club',()=>{const P=S.sport;P.ct54={left:ri(2,4)};const p=ri(5,15);if(S.job)S.job.mult*=1+p/100;coach54().rel=clamp(coach54().rel+8);S.fame=clamp((S.fame||0)+1);return `Je tekent voor ${P.ct54.left} jaar bij, met ${p}% meer salaris. De fans scanderen je naam.`}],
 ['💰 Veel meer geld eisen',()=>{const P=S.sport;const last=P.seasons[P.seasons.length-1]||{perf:50};const c=clamp((last.perf-40)/60+(P.agent?.15:0),.1,.9);if(chance(c)){P.ct54={left:ri(2,4)};const p=ri(20,40);if(S.job)S.job.mult*=1+p/100;return `De club gaat overstag: ${p}% meer salaris.`}P.ct54={left:0};Q.splice(1,0,{id:'sp_offer',c:offerFor(P.lvl)});return 'De club weigert. Je mag gaan. Gelukkig is er interesse van elders.'}],
 ['🚀 Een transfer naar een grotere club',()=>{const P=S.sport;Q.splice(1,0,{id:'sp_offer',c:offerFor(Math.min(3,P.lvl+1))});P.ct54={left:0};return 'Je zaakwaarnemer gaat de boer op. Er komt een bod.'},()=>{const P=S.sport;const last=P.seasons[P.seasons.length-1];return P.lvl<3&&last&&last.perf>=65}]]});
E('sp54_bank',{sys:1,need:()=>pro54(),t:'Op de bank',x:()=>`${coach54().n}, je trainer, zet je ${pick(['al drie wedstrijden','voor de topper van zondag','zonder uitleg'])} op de bank.`,ch:[
 ['🗣️ Een gesprek aanvragen',()=>{const C=coach54();if(chance(.5+C.rel/200)){C.rel=clamp(C.rel+10);S.sport.boost=(S.sport.boost||0)+5;return '"Je hebt gelijk, ik had het je moeten uitleggen." Volgende week sta je weer in de basis.'}C.rel=clamp(C.rel-5);return '"Ik kies wie ik wil." Het gesprek duurt twee minuten.'}],
 ['🏋️ Harder trainen dan iedereen',()=>{S.sport.sk=clamp(S.sport.sk+1);S.sport.boost=(S.sport.boost||0)+6;coach54().rel=clamp(coach54().rel+6);return 'Je bent de eerste op het veld en de laatste die gaat. De trainer ziet het.'}],
 ['📞 Een transfer eisen',()=>{coach54().rel=clamp(coach54().rel-20);Q.splice(1,0,{id:'sp_offer',c:offerFor(S.sport.lvl)});return 'Je zaakwaarnemer laat weten dat je weg wilt. Een andere club meldt zich.'}],
 ['😒 Mokken',()=>{coach54().rel=clamp(coach54().rel-15);S.sport.boost=(S.sport.boost||0)-6;hap(-3);return 'Je laat het iedereen merken. Het helpt niet.'}]]});
E('sp54_wedstrijd',{sys:1,need:()=>pro54()&&!S.sport.inj,t:'De wedstrijd van het jaar',x:()=>`${pick(['De finale','De derby','De beslissende wedstrijd om de titel','De wedstrijd tegen je oude club'])}. Je voelt al een week iets in je ${pick(['knie','hamstring','enkel','rug'])}.`,ch:[
 ['💪 Gewoon spelen',()=>{const P=S.sport;if(chance(.25)){Q.splice(1,0,{id:'sp_injury',c:{w:pick(['een gescheurde kruisband','een hamstringblessure','een gebroken enkel'])}});return 'Na twintig minuten voel je het knappen.'}P.boost=(P.boost||0)+8;S.fame=clamp((S.fame||0)+2);return 'Je speelt alsof er niks aan de hand is. De beslissende actie is van jou!'}],
 ['💊 Met pijnstillers',()=>{const P=S.sport;S.st.health=clamp(S.st.health-3);if(chance(.1)){Q.splice(1,0,{id:'sp_injury',c:{w:'een zware ontsteking'}});return 'De pijnstillers maskeren iets ernstigs.'}P.boost=(P.boost||0)+5;return 'Je voelt niks. Morgen wel.'}],
 ['🧊 Rust nemen',()=>{S.sport.boost=(S.sport.boost||0)-3;coach54().rel=clamp(coach54().rel+2);return 'Je kijkt vanaf de tribune. Je ploeg redt het ook zonder jou, net.'}]]});
E('sp54_kapitein',{sys:1,need:()=>pro54()&&!S.sport.cap54,t:'De aanvoerdersband',x:()=>`${coach54().n} wil dat jij aanvoerder wordt van ${S.sport.team}.`,ch:[
 ['©️ Ja, met trots',()=>{S.sport.cap54=S.sport.team;S.fame=clamp((S.fame||0)+3);hap(8);coach54().rel=clamp(coach54().rel+10);return 'Je draagt de band. Het voelt zwaarder dan je dacht, en mooier.'}],
 ['🙅 Liever niet',()=>{return 'Je wilt je op je eigen spel richten.'}]]});
E('sp54_award',{sys:1,need:()=>pro54(),t:'Genomineerd',x:()=>`Je staat op de shortlist voor ${AWN54(S.sport.id)}. De uitreiking is vanavond.`,ch:[
 ['🤵 Erheen gaan',()=>{const P=S.sport;if(chance(.45+(P.cap54?.05:0)+((S.fame||0)-70)/200)){P.aw54=(P.aw54||0)+1;S.fame=clamp((S.fame||0)+6);hap(15);MS(`Won ${AWN54(P.id)}`,3);return `Je wint ${AWN54(P.id)}! Je houdt een speech en vergeet de helft van je ploeggenoten te bedanken.`}hap(-2);return 'Je wordt tweede. Op het podium lach je als een boer met kiespijn.'}],
 ['🏡 Thuisblijven',()=>{const P=S.sport;if(chance(.3)){P.aw54=(P.aw54||0)+1;S.fame=clamp((S.fame||0)+5);MS(`Won ${AWN54(P.id)}`,3);return 'Je wint, en je bent er niet eens. Je ploeggenoten maken er een filmpje van.'}return 'Je kijkt thuis. Een ander wint.'}]]});
Object.assign(EVMETA,{sp54_contract:['Sport','✍️'],sp54_bank:['Sport','🪑'],sp54_wedstrijd:['Sport','🏟️'],sp54_kapitein:['Sport','©️'],sp54_award:['Sport','🏆']});

// fysio: de helft van de blessures blijft weg
processQ=(f=>function(){try{if(Q.length&&Q[0]&&Q[0].id==='sp_injury'&&S.flags&&S.flags.fys54===year()&&chance(.5)){Q.shift();L('Dankzij je fysio blijf je dit jaar blessurevrij.','good')}}catch(e){}return f.apply(this,arguments)})(processQ);

// ---------- scherm ----------
function sheetLad54(el){const P=S.sport,D=SPORTS[P.id];const st=['Semi-prof','Prof','Topspeler','Wereldster'];const cur=P.st==='pro'?P.lvl:-1;
  card(el,`<h3>${D.em} De weg naar de top</h3><span class="muted">Een sterk seizoen levert aanbiedingen van grotere clubs op. Aan de top kun je ${AWN54(P.id)} winnen. Win je die, of drie grote titels, dan kom je bij je afscheid in de Hall of Fame.</span>${kv([['Grote titels',String((P.titles||0)+(P.majors||0)+(P.gold||0))],['Wereldprijzen',String(P.aw54||0)],['Bekers',String(P.cups||0)]])}`);
  const s=sec(el,'De ladder');st.forEach((t,i)=>row(s,{ic:i<cur?'✅':i===cur?'📍':'🔒',t,s:i===cur?'Hier sta je nu':i<cur?'Gehaald':'',dis:i>cur}));
  row(s,{ic:(P.aw54||0)>0?'✅':'🏆',t:AWN54(P.id).replace(/^de /,'').replace(/^./,c=>c.toUpperCase()),s:(P.aw54||0)>0?`${P.aw54}× gewonnen`:'Vanaf topspeler, met een uitzonderlijk seizoen',dis:!(P.aw54>0)});
  row(s,{ic:S.goat54?'✅':'🏛️',t:'Hall of Fame',s:S.goat54?`Opgenomen in ${S.goat54.y}`:'Bij je afscheid, met een wereldprijs of drie grote titels',dis:!S.goat54})}
sheetSport=(f=>function(el){const r=f.apply(this,arguments);try{const P=S.sport;if(!P||P.st==='gestopt'||inJail())return r;const s=sec(el,'Je carrière');
  row(s,{ic:'🏆',t:'De weg naar de top',s:`${(P.titles||0)+(P.majors||0)+(P.gold||0)} grote titels · ${P.aw54||0} wereldprijzen`,on:()=>openSheet('De weg naar de top',sheetLad54,true)});
  if(P.st==='pro'){const C=coach54();row(s,{ic:'🧢',t:`Je trainer: ${C.n}`,s:`Jullie band ${Math.round(C.rel)}% · een goede band geeft meer speeltijd`});
    if(!P.ct54)P.ct54={left:ri(2,4)};row(s,{ic:'✍️',t:'Je contract',s:P.ct54.left>0?`Nog ${P.ct54.left} jaar bij ${P.team}`:'Loopt af'});
    if(P.cap54===P.team)row(s,{ic:'©️',t:'Aanvoerder',s:`Je draagt de band bij ${P.team}`});
    row(s,{ic:'🧑‍⚕️',t:'Met een fysio werken',s:S.flags.fys54===year()?'Dit jaar geregeld · minder blessures':`${fmt(cpiK(5000))} · de helft minder kans op een blessure`,dis:S.flags.fys54===year()||S.money<cpiK(5000),on:()=>doAct('Fysio',()=>{S.flags.fys54=year();cash(-cpiK(5000));return 'Elke week een sessie. Je lichaam bedankt je.'},true,'🧑‍⚕️')});
    row(s,{ic:'🤝',t:'Een etentje met je trainer',s:'Jullie band +8',dis:!!S.acts.co54,on:()=>doAct('Etentje',()=>{S.acts.co54=1;C.rel=clamp(C.rel+8);return `Bij de pasta hoor je hoe ${C.n} over je denkt. Beter dan je dacht.`},true,'🤝')})}
}catch(e){console.warn(e)}return r})(sheetSport);

// ---------- de jaarhaak ----------
F8.year.push(()=>{try{if(!pro54())return;const P=S.sport;const C=coach54();if(!P.ct54)P.ct54={left:ri(2,4)};P.ct54.left--;
  P.boost=(P.boost||0)+Math.round((C.rel-50)/10)+(P.cap54===P.team?3:0);C.rel=clamp(C.rel+(50-C.rel)*.1);
  const last=P.seasons[P.seasons.length-1]||{perf:50};
  if(P.lvl>=2&&last.perf>=85&&chance(.35)&&!Q.some(q=>q.id==='sp54_award')){Q.push({id:'sp54_award'});return}
  if(P.ct54.left<=0&&!Q.some(q=>q.id==='sp54_contract')){Q.push({id:'sp54_contract'});return}
  if(!P.cap54&&P.yrs>=4&&last.perf>=70&&chance(.2)){Q.push({id:'sp54_kapitein'});return}
  if(chance(.3)){Q.push({id:chance(.45)?'sp54_bank':'sp54_wedstrijd'})}}catch(e){console.warn(e)}});
// transfer: nieuwe club = nieuw contract, nieuwe trainer, band weg
signPro=(f=>function(){const r=f.apply(this,arguments);try{if(S.sport){S.sport.ct54={left:ri(2,4)};S.sport.co54=null;if(S.sport.cap54&&S.sport.cap54!==S.sport.team)S.sport.cap54=0}}catch(e){}return r})(signPro);

// ---------- einddoel: de Hall of Fame ----------
retireSport=(f=>function(){const P=S.sport;const pro=P&&P.st==='pro';const big=P?(P.titles||0)+(P.majors||0)+(P.gold||0):0;const r=f.apply(this,arguments);
  try{if(pro&&!S.goat54&&((P.aw54||0)>=1||big>=3)){S.goat54={y:year(),sp:SPORTS[P.id].n,aw:P.aw54||0,big};hap(15);MS(`Opgenomen in de Hall of Fame (${SPORTS[P.id].n.toLowerCase()})`,3);L(`🏛️ Bij je afscheid word je opgenomen in de Hall of Fame. Je shirt hangt voortaan aan het plafond.`,'good big')}}catch(e){}return r})(retireSport);
ACH.push(['goat54','Sportlegende','Kom bij je afscheid in de Hall of Fame']);
F8.ach.push(add=>{if(S.goat54)add('goat54')});
story=(f=>function(){const a=f.apply(this,arguments);try{if(S.goat54&&Array.isArray(a))a.splice(Math.min(1,a.length),0,`${S.p.first} was een van de grootste in het ${S.goat54.sp.toLowerCase()}${S.goat54.aw?`, won ${S.goat54.aw}× ${AWN54(S.sport?S.sport.id:'voetbal')}`:''} en kwam in de Hall of Fame.`)}catch(e){}return a})(story);
