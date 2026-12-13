/* ================= FASE 52: loopbaan 2.0 voor gewone banen (verbeterplan 8, gemiddeld zwaar) =================
   Uit de test: gewone banen hadden 2–5 niveaus, promotie op kans en geen einddoel.
   - toptreden bovenop de bestaande ladder (TOP52 per beroep, anders per groep): S.job.top52 0..n, titel en salaris omwikkeld
   - promotie naar niveau 4 en hoger, en elke toptrede, gaat via een vacature (r52_vac) waarin je het opneemt tegen je rivaal;
     promote() is omwikkeld: een kanspromotie naar niveau ≥ 4 wordt een vacature (S.job.v52go laat de echte promotie door)
   - eisen per stap (req52): jaren op je plek, prestaties, netwerk, diploma, je afdeling, leeftijd; scherm sheetLad52
   - netwerk S.net52 (0–100, blijft over banen heen): netwerkevenement, mentor, LinkedIn; zakt elk jaar een beetje
   - rivaal S.job.rv52 {first,last,g,sc,rel}: samenwerken, overwerken, zwartmaken, vriendschap; wint hij, dan wordt hij je baas
   - je afdeling S.job.tm52 {n,sat,q} vanaf niveau 3: aannemen, training, teamuitje, iemand ontslaan; talent en conflicten
   - headhunter (h52_head): overstappen naar een concurrent met meer salaris of een trede hoger
   - einddoel: de hoogste toptrede (prestatie top52, lint Topper, alinea in je levensverhaal) */

const TOPG52={kantoor:['Directeur','Lid raad van bestuur','CEO'],zorg:['Afdelingshoofd','Zorgdirecteur','Bestuursvoorzitter ziekenhuis'],onderwijs:['Bestuurder scholengroep','Inspecteur-generaal onderwijs'],
  overheid:['Directeur-generaal','Secretaris-generaal'],horeca:['Bedrijfsleider','Directeur horecagroep'],tech:['Technisch directeur','Lid raad van bestuur','CEO'],vak:['Bedrijfsleider','Directeur-eigenaar']};
const TOP52={arts:['Afdelingshoofd chirurgie','Medisch directeur','Hoogleraar en bestuursvoorzitter'],advocaat:['Managing partner','Deken van de orde','Landsadvocaat'],rechter:['Raadsheer gerechtshof','Raadsheer Hoge Raad','President van de Hoge Raad'],
  notaris:['Notaris met eigen kantoor','Voorzitter van de beroepsorde'],wetensch:['Decaan','Rector magnificus','Wereldberoemd wetenschapper'],leraar:['Bestuurder scholengroep','Inspecteur-generaal onderwijs'],
  journalist:['Hoofdredacteur landelijke krant','Directeur-uitgever','Mediabaas'],politie:['Korpschef','Hoofd nationale politie'],recherche:['Hoofd landelijke recherche','Korpschef'],brandweer:['Regionaal commandant','Inspecteur-generaal brandweer'],
  ambtenaar:['Commissaris van de Koning','Vicepresident Raad van State'],kok:['Chef met twee sterren','Chef met drie sterren'],hotel:['Directeur hotelketen','CEO hotelgroep'],piloot:['Directeur vluchtoperaties','CEO luchtvaartmaatschappij'],
  bankier:['Lid raad van bestuur bank','CEO bank','President centrale bank'],consultant:['Managing partner','Wereldwijd CEO consultancy'],accountant:['Managing partner','CEO accountantskantoor'],dev:['VP Engineering','CEO techbedrijf'],
  ingenieur:['Lid raad van bestuur','CEO ingenieursbureau'],architect:['Stararchitect','Rijksbouwmeester'],psycholoog:['Hoofd ggz-instelling','Hoogleraar psychologie'],orkest:['Chef-dirigent wereldorkest'],coach:[]};
const GRP52={verpleeg:'zorg',ggz:'zorg',ambulance:'zorg',tandarts:'zorg',apotheker:'zorg',dierenarts:'zorg',gymdocent:'onderwijs',muziekdocent:'onderwijs',bijles:'onderwijs',douane:'overheid',milieu:'overheid',
  bedien:'horeca',banket:'horeca',afwas:'horeca',sysbeheer:'tech',lab:'tech',elektro:'vak',monteur:'vak'};
const job52=()=>!!(S&&S.job&&S.job.id&&typeof JOB==='function'&&JOB(S.job.id)&&!JOB(S.job.id).part&&!JOB(S.job.id).fame&&!JOB(S.job.id).pol&&!['soldaat','prosport','voetbal'].includes(S.job.id));
function tops52(id){if(TOP52[id])return TOP52[id];const g=GRP52[id]||(typeof jobGroup==='function'?jobGroup(id):'vak');return TOPG52[g]||TOPG52.vak}
const top52=()=>(S.job&&S.job.top52)||0;
const atBaseTop52=()=>S.job&&S.job.lvl>=JOB(S.job.id).lad.length-1;
const totalSteps52=()=>JOB(S.job.id).lad.length+tops52(S.job.id).length;
const step52=()=>S.job.lvl+top52(); // 0-gebaseerd
const NET=()=>{if(typeof S.net52!=='number')S.net52=0;return S.net52};
const netAdd52=d=>{S.net52=clamp(NET()+d)};

// ---------- titel, salaris en niveau ----------
jobTitle=(f=>function(){const t=f.apply(this,arguments);try{if(job52()&&top52()>0){const T=tops52(S.job.id);return T[Math.min(top52(),T.length)-1]||t}}catch(e){}return t})(jobTitle);
salary=(f=>function(){const s=f.apply(this,arguments);try{if(job52()&&top52()>0){const n=tops52(S.job.id).length;const M=n>=3?[1,1.45,2.1,3.2]:n===2?[1,1.5,2.4]:[1,1.8];return s*(M[top52()]||1)}}catch(e){}return s})(salary);
function lvlTxt52(){try{if(job52())return `${step52()+1} van ${totalSteps52()}`}catch(e){}return S.job?`${S.job.lvl+1} van ${JOB(S.job.id).lad.length}`:''}

// ---------- eisen ----------
const deg52=()=>{const d=(S.edu&&S.edu.deg)||[];return {master:d.some(x=>x.ty==='master'||x.ty==='phd'),phd:d.some(x=>x.ty==='phd'),wo:d.some(x=>['wo','master','phd'].includes(x.ty))}};
// eisen voor de volgende stap; k = hoeveelste "vacature-stap" (0 = eerste stap naar niveau 4 of de eerste toptrede)
function next52(){if(!job52())return null;const j=JOB(S.job.id);if(!atBaseTop52()){if(S.job.lvl+1<3)return null;return {title:j.lad[S.job.lvl+1],k:S.job.lvl+1-3,top:0}}
  const T=tops52(S.job.id);if(top52()>=T.length)return null;return {title:T[top52()],k:(j.lad.length>3?j.lad.length-3:0)+top52(),top:1}}
function req52(){const n=next52();if(!n)return [];const k=n.k,D=deg52(),tm=S.job.tm52,hi=n.top&&top52()>=1;
  const Y=[2,3,3,4,4,5][Math.min(k,5)],P=[65,68,70,72,75,78][Math.min(k,5)],N=[10,20,30,45,60,70][Math.min(k,5)];
  const r=[[`${Y} jaar op je huidige plek (nu ${S.job.lyrs||0})`,(S.job.lyrs||0)>=Y],[`Prestaties ${P}% (nu ${Math.round(S.job.perf)}%)`,S.job.perf>=P],[`Netwerk ${N} (nu ${Math.round(NET())})`,NET()>=N]];
  if(n.top&&tm)r.push([`Een tevreden afdeling, 60% (nu ${Math.round(tm.sat)}%)`,tm.sat>=60]);
  const gr=GRP52[S.job.id]||(typeof jobGroup==='function'?jobGroup(S.job.id):'vak');
  if(hi&&['kantoor','tech'].includes(gr))r.push(['Een masterdiploma',D.master]);
  if(hi&&['zorg','onderwijs'].includes(gr)&&S.job.id!=='wetensch')r.push(['Een universitair diploma',D.wo]);
  if(S.job.id==='wetensch'&&hi)r.push(['Gepromoveerd (doctorstitel)',D.phd]);
  if(n.top&&top52()>=1)r.push([`Minstens ${top52()>=2?40:35} jaar oud`,ageY()>=(top52()>=2?40:35)]);
  return r}
const ok52=()=>{const r=req52();return r.length>0&&r.every(x=>x[1])};

// ---------- promotie wordt een vacature ----------
promote=(f=>function(){try{if(job52()&&!S.job.v52go&&S.job.lvl+1>=3){if(!S.job.vac52){S.job.vac52=1;if(!Q.some(q=>q.id==='r52_vac'))Q.push({id:'r52_vac'})}return}}catch(e){}if(S.job)S.job.v52go=0;return f.apply(this,arguments)})(promote);
function up52(){const n=next52();if(!n)return;if(n.top){S.job.top52=top52()+1;S.job.lyrs=0;S.job.mult=1;perfAdd(-10);hap(10);MS(`Werd ${jobTitle().toLowerCase()}`,2);L(`📈 Je bent nu ${jobTitle().toLowerCase()}${S.job.co?' bij '+S.job.co:''}.`,'good big')}
  else{S.job.v52go=1;promote()}S.job.vac52=0;S.job.vy52=year();if(S.job.lvl>=2&&!S.job.tm52)S.job.tm52={n:3+S.job.lvl*2,sat:60,q:50};if(S.job.tm52&&n.top)S.job.tm52.n+=ri(4,10);
  if(top52()>=tops52(S.job.id).length&&tops52(S.job.id).length){S.top52={t:jobTitle(),co:S.job.co||'',y:year()};MS(`Bereikte de top: ${jobTitle()}`,2)}}
function rv52(){if(!S.job.rv52){const g=chance(.5)?'m':'v';const nm=null;S.job.rv52={first:nm?nm[0]:pick(g==='m'?['Daan','Bram','Thomas','Niels','Ruben','Jesse']:['Eva','Lotte','Sanne','Iris','Fleur','Noor']),last:nm?nm[1]:pick(['de Groot','Visser','Bakker','Smit','Mulder','Vos']),g,sc:clamp(45+S.job.lvl*6+ri(-6,10)),rel:40}}return S.job.rv52}
function myScore52(lobby){const tm=S.job.tm52;return S.job.perf*.5+NET()*.3+(tm?(tm.sat-50)*.2:0)+(lobby||0)}
function odds52(lobby){const r=rv52();const d=myScore52(lobby)-r.sc*.85;return clamp(Math.round(50+d*1.6),5,95)}
E('r52_vac',{sys:1,need:()=>job52()&&!inJail()&&!!next52(),t:'Een vacature',x:()=>{const n=next52(),r=rv52();const ok=ok52();return `De functie van ${n.title.toLowerCase()} komt vrij${S.job.co?' bij '+S.job.co:''}. ${r.first} ${r.last} wil hem ook.${ok?` Je kans nu: ongeveer ${odds52()}%.`:' Je voldoet nog niet aan alle eisen, dus dit wordt lastig.'}`},ch:[
 ['📈 Ervoor gaan',()=>res52(0)],
 ['🤝 Eerst lobbyen bij de directie',()=>{netAdd52(-4);return res52(Math.min(18,NET()/4))},()=>NET()>=15],
 ['🍌 Je rivaal laten struikelen',()=>{const r=rv52();if(chance(.55)){r.sc=clamp(r.sc-18);r.rel=clamp(r.rel-25);return res52(4,'Een paar goed geplaatste opmerkingen bij de koffieautomaat, en '+r.first+' ligt ineens onder vuur. ')}perfAdd(-12);netAdd52(-8);r.rel=clamp(r.rel-30);S.job.vac52=0;S.job.vy52=year();return `Iedereen doorziet het. ${r.first} krijgt de functie en jij hebt een reputatie.`}],
 ['🙅 Deze keer niet',()=>{S.job.vac52=0;S.job.vy52=year();return 'Je laat hem lopen. Er komen nog kansen.'}]]});
function res52(lobby,pre){const r=rv52();const p=odds52(lobby)*(ok52()?1:.35);S.job.vac52=0;S.job.vy52=year();
  if(chance(p/100)){const n=next52();r.rel=clamp(r.rel-8);up52();return `${pre||''}${r.first} feliciteert je met een zuur lachje. Je bent ${n.title.toLowerCase()}!`}
  r.boss=1;const nm=`${r.first} ${r.last}`;hap(-8);S.job.rv52=null;rv52();S.job.boss52=nm;return `${pre||''}De directie kiest voor ${nm}. Die is nu je baas. Volgend jaar of het jaar erna komt er een nieuwe kans; ${S.job.rv52.first} ${S.job.rv52.last} loert ook al.`}
EVMETA.r52_vac=['Werk','📈'];

// ---------- rivaal, afdeling en headhunter ----------
E('r52_rv',{sys:1,need:()=>job52()&&!!S.job.rv52&&!inJail(),t:'Je rivaal',x:()=>{const r=S.job.rv52;return pick([`${r.first} presenteert jouw idee in de vergadering alsof het van ${r.g==='v'?'haar':'hem'} is.`,`${r.first} gaat elke vrijdag lunchen met de directeur.`,`${r.first} heeft een groot project binnengehaald. Iedereen praat erover.`])},ch:[
 ['😤 Er wat van zeggen',()=>{const r=S.job.rv52;if(chance(.55)){r.sc=clamp(r.sc-6);perfAdd(3);return 'Je zegt het rustig maar duidelijk. De directeur knikt naar jou.'}r.rel=clamp(r.rel-12);return 'Het wordt een welles-nietes. Niemand wint.'}],
 ['💪 Harder werken dan ooit',()=>{perfAdd(8);hap(-4);S.st.health=clamp(S.st.health-2);return 'Je laat je werk spreken, tot laat in de avond.'}],
 ['🤷 Laten gaan',()=>{S.job.rv52.sc=clamp(S.job.rv52.sc+4);hap(1);return 'Je hebt wel wat beters te doen.'}]]});
E('t52_talent',{sys:1,need:()=>job52()&&!!S.job.tm52&&!inJail(),t:'Een toptalent',x:()=>`${pick(['Een jonge medewerker','Een stagiair van vorig jaar','Een nieuwe collega'])} in je afdeling blinkt uit en vraagt om een promotie.`,ch:[
 ['🚀 Steunen',()=>{const T=S.job.tm52;T.q=clamp(T.q+8);T.sat=clamp(T.sat+5);perfAdd(4);return 'Je regelt het. Je afdeling ziet dat je voor je mensen gaat.'}],
 ['⏳ Nog een jaar wachten',()=>{const T=S.job.tm52;if(chance(.5)){T.q=clamp(T.q-6);T.n=Math.max(1,T.n-1);return 'Een maand later vertrekt het talent naar de concurrent.'}return 'Het talent blijft, voorlopig.'}]]});
E('t52_conflict',{sys:1,need:()=>job52()&&!!S.job.tm52&&!inJail(),t:'Ruzie op de afdeling',x:()=>'Twee mensen in je afdeling praten niet meer met elkaar. De sfeer is om te snijden.',ch:[
 ['🗣️ Een gesprek met allebei',()=>{const T=S.job.tm52;const g=chance(.6+(S.sk&&S.sk.sociaal?S.sk.sociaal/400:0));T.sat=clamp(T.sat+(g?8:-4));return g?'Na een uur praten geven ze elkaar een hand.':'Het gesprek maakt het eerder erger.'}],
 ['🔀 Een van de twee overplaatsen',()=>{const T=S.job.tm52;T.sat=clamp(T.sat+3);T.n=Math.max(1,T.n-1);return 'Rust, maar je bent wel iemand kwijt.'}],
 ['🙈 Het laten uitwoeden',()=>{S.job.tm52.sat=clamp(S.job.tm52.sat-8);return 'Het sudderende conflict kost iedereen energie.'}]]});
E('h52_head',{sys:1,need:()=>job52()&&!inJail(),t:'Een headhunter',x:()=>{const o=S.job.ho52;return `Een headhunter belt: ${o.co} zoekt een ${o.title.toLowerCase()}, voor ${fmt(o.sal)} per jaar (nu ${fmt(salary())}).`},ch:[
 ['✍️ Overstappen',()=>{const o=S.job.ho52;const was=S.job.co;S.job.co=o.co;S.job.lyrs=0;S.job.mult*=o.m;if(o.up){if(atBaseTop52())S.job.top52=top52()+1;else{S.job.v52go=1;promote()}}S.job.rv52=null;S.job.boss52=null;S.job.vac52=0;S.job.ho52=null;if(S.job.tm52)S.job.tm52={n:S.job.tm52.n,sat:60,q:50};hap(8);netAdd52(3);return `Je neemt afscheid van ${was||'je oude werkgever'} en begint bij ${o.co} als ${jobTitle().toLowerCase()}.`}],
 ['💶 Je baas om tegenbod vragen',()=>{const o=S.job.ho52;S.job.ho52=null;if(chance(.55)){S.job.mult*=1+Math.round((o.m-1)*60)/100;return 'Je baas wil je niet kwijt en doet een flink tegenbod. Je blijft.'}perfAdd(-5);return '"Dan moet je maar gaan," zegt je baas koel. Het aanbod is intussen ook weg.'}],
 ['🙅 Nee, bedankt',()=>{S.job.ho52=null;return 'Je blijft waar je bent.'}]]});
Object.assign(EVMETA,{r52_rv:['Werk','😤'],t52_talent:['Je afdeling','🚀'],t52_conflict:['Je afdeling','🗯️'],h52_head:['Werk','📞']});

// ---------- schermen ----------
function sheetLad52(el){const j=JOB(S.job.id),T=tops52(S.job.id);const all=j.lad.concat(T);const cur=step52();
  card(el,`<h3>📈 Je loopbaan</h3><span class="muted">Hoger dan niveau 3 kom je alleen via een vacature, en dan neem je het op tegen je rivaal. Je moet aan de eisen voldoen, en hoe beter je netwerk, prestaties en afdeling, hoe groter je kans.</span>`);
  const s=sec(el,'De ladder');all.forEach((t,i)=>row(s,{ic:i<cur?'✅':i===cur?'📍':i===all.length-1?'🏆':'🔒',t,s:i===cur?'Hier sta je nu':i<cur?'Gehaald':i>=j.lad.length?'Toptrede':'',dis:i>cur}));
  const n=next52();if(n){const s2=sec(el,`Eisen voor ${n.title.toLowerCase()}`);const r=req52();if(!r.length)empty(s2,'Promotie gaat hier nog gewoon met je prestaties.');for(const [t,o] of r)row(s2,{ic:o?'✓':'✗',t,dis:!o})}
  else if(T.length)empty(el,'🏆 Je bent aan de top van je vak.')}
sheetMyJob=(f=>function(el){const r=f.apply(this,arguments);try{if(!job52()||ageY()<16)return r;const a=ageY();
  const s0=sec(el,'Je loopbaan');const n=next52();row(s0,{ic:'📈',t:'Je ladder en de eisen',s:n?`Volgende: ${n.title}${req52().length?' · '+req52().filter(x=>x[1]).length+' van '+req52().length+' eisen':''}`:tops52(S.job.id).length?'🏆 Je bent aan de top':'',on:()=>openSheet('Je loopbaan',sheetLad52,true)});
  if(S.job.boss52)row(s0,{ic:'👔',t:`Je baas: ${S.job.boss52}`,s:'Ooit je rivaal, nu je leidinggevende'});
  {const c=el.querySelector('.card');if(c&&c.parentNode===el&&c.nextSibling)el.insertBefore(s0,c.nextSibling)}
  const sn=sec(el,`Je netwerk · ${Math.round(NET())}`);
  row(sn,{ic:'🥂',t:'Naar een netwerkevenement',s:`${fmt(cpiK(800))} · netwerk +5`,dis:!!S.acts.ne52||S.money<cpiK(800),on:()=>doAct('Netwerken',()=>{S.acts.ne52=1;cash(-cpiK(800));netAdd52(5);sk('sociaal',2);return pick(['Je deelt dertig visitekaartjes uit en onthoudt er drie.','Een congres in een hotel. De lunch was het beste deel, maar je hebt wel een paar goede contacten.','Op de borrel raak je aan de praat met een directeur van een ander bedrijf.'])},true,'🥂')});
  row(sn,{ic:'💼',t:'Je profiel online bijwerken',s:'Gratis · netwerk +2',dis:!!S.acts.li52,on:()=>doAct('Profiel',()=>{S.acts.li52=1;netAdd52(2);return 'Nieuwe foto, nieuwe kop. Een paar oud-collega\'s reageren.'},true,'💼')});
  if(!S.job.me52)row(sn,{ic:'🧑‍🏫',t:'Een mentor zoeken',s:'Eén keer per baan · netwerk +8 en betere prestaties',on:()=>doAct('Mentor',()=>{S.job.me52=1;netAdd52(8);perfAdd(5);return `Een ervaren ${pick(['directeur','collega van een andere afdeling','oud-baas'])} neemt je onder de vleugels.`},true,'🧑‍🏫')});
  if(S.job.lvl>=1){const rv=rv52();const sr=sec(el,'Je rivaal');row(sr,{ic:'😤',t:`${rv.first} ${rv.last}`,s:`Wil ook omhoog · sterk ${Math.round(rv.sc)} · jullie band ${Math.round(rv.rel)}%`,dots:true,on:()=>rvMenu52()})}
  if(S.job.tm52){const T=S.job.tm52;const sa=sec(el,`Je afdeling · ${T.n} mensen`);
    row(sa,{ic:'👥',t:'Hoe het gaat',s:`Tevreden ${Math.round(T.sat)}% · kwaliteit ${Math.round(T.q)}%`});
    row(sa,{ic:'➕',t:'Iemand aannemen',s:'Meer handen; het kan een talent zijn of een miskleun',dis:!!S.acts.th52,on:()=>doAct('Aannemen',()=>{S.acts.th52=1;T.n++;const g=chance(.5);T.q=clamp(T.q+(g?5:-3));return g?'Een aanwinst: na een maand vraag je je af hoe het ooit zonder kon.':'Op papier was het een goede kandidaat.'},true,'➕')});
    row(sa,{ic:'🎓',t:'Een training regelen',s:'Kwaliteit omhoog',dis:!!S.acts.tt52,on:()=>doAct('Training',()=>{S.acts.tt52=1;T.q=clamp(T.q+6);T.sat=clamp(T.sat+2);return 'Twee dagen op de hei. Iedereen komt terug met nieuwe ideeën.'},true,'🎓')});
    row(sa,{ic:'🎳',t:'Een teamuitje',s:'Tevredenheid omhoog',dis:!!S.acts.tu52,on:()=>doAct('Teamuitje',()=>{S.acts.tu52=1;T.sat=clamp(T.sat+10);return pick(['Bowlen en daarna eten. Je hoort mensen lachen die je nog nooit hebt horen lachen.','Een escaperoom. Jullie ontsnappen met nog twee minuten op de klok.'])},true,'🎳')});
    if(T.n>2)row(sa,{ic:'✂️',t:'Iemand ontslaan',s:'Kwaliteit iets omhoog, tevredenheid omlaag',dots:true,on:()=>ask('Iemand ontslaan?','De zwakste schakel moet weg. De rest zal het merken.','Ontslaan',()=>doAct('Ontslaan',()=>{T.n--;T.q=clamp(T.q+4);T.sat=clamp(T.sat-9);return 'Een naar gesprek. De rest van de afdeling is een week stil.'},true,'✂️'))})}
}catch(e){console.warn(e)}return r})(sheetMyJob);
function rvMenu52(){const r=rv52();modal({title:`${r.first} ${r.last}`,em:'😤',cat:'Je rivaal',text:`Sterk ${Math.round(r.sc)} (jij ${Math.round(myScore52())}) · jullie band ${Math.round(r.rel)}%.`,choices:opts([
  {t:'🤝 Samenwerken aan een project',dis:!!S.acts.rs52,on:()=>{closeModal();doAct('Samenwerken',()=>{S.acts.rs52=1;r.rel=clamp(r.rel+10);r.sc=clamp(r.sc+2);perfAdd(4);return 'Samen leveren jullie iets moois op. Het blijft wel de vraag wie de eer krijgt.'},true,'🤝')}},
  {t:'☕ Vrienden worden',dis:!!S.acts.rf52,on:()=>{closeModal();doAct('Vrienden',()=>{S.acts.rf52=1;r.rel=clamp(r.rel+15);return r.rel>=80?`${r.first} zegt: "Als er een plek vrijkomt die jij wilt, ga ik er niet voor."`:'Een biertje na het werk. Misschien valt het mee met die '+r.first+'.'},true,'☕')}},
  {t:'🗞️ Roddels verspreiden',on:()=>{closeModal();doAct('Roddelen',()=>{if(chance(.55)){r.sc=clamp(r.sc-10);r.rel=clamp(r.rel-20);return `Het verhaal over ${r.first} gaat als een lopend vuurtje.`}perfAdd(-8);netAdd52(-5);return 'Het komt uit dat het van jou komt. Pijnlijk.'},true,'🗞️')}},
  {t:'Laten',on:closeModal}])})}
// vriendschap: een goede vriend gaat niet tegen je in
odds52=(f=>function(l){const v=f.apply(this,arguments);try{if(S.job.rv52&&S.job.rv52.rel>=80)return Math.min(95,v+25)}catch(e){}return v})(odds52);

// ---------- de jaarhaak ----------
F8.year.push(()=>{try{if(!S.alive||inJail()||!job52())return;const J=S.job;NET();if(S.net52>0)S.net52=Math.max(0,S.net52-2);
  if(J.lvl>=2&&!J.tm52)J.tm52={n:3+J.lvl*2,sat:60,q:50};
  if(J.tm52){const T=J.tm52;perfAdd(Math.round((T.q-50)/12+(T.sat-50)/15));T.sat=clamp(T.sat+(50-T.sat)*.15+ri(-3,3));}
  if(J.lvl>=1){const r=rv52();r.sc=clamp(r.sc+ri(2,6))}
  const n=next52();if(n&&ok52()&&!J.vac52&&(!J.vy52||year()-J.vy52>=2)&&(atBaseTop52()||J.lvl+1>=3)&&chance(.6)&&!Q.some(q=>q.id==='r52_vac')){J.vac52=1;Q.push({id:'r52_vac'});return}
  if(NET()>=30&&J.perf>=70&&chance(.12)&&!Q.some(q=>q.id==='h52_head')){const up=!!next52()&&chance(.4);const m=up?1.1:1+ri(15,25)/100;J.ho52={co:company(),title:up?next52().title:jobTitle(),sal:Math.round(salary()*m*(up&&next52().top?1.45:1)),m,up};Q.push({id:'h52_head'});return}
  if(J.rv52&&chance(.18)&&!Q.some(q=>q.id==='r52_rv')){Q.push({id:'r52_rv'});return}
  if(J.tm52&&chance(.15)){Q.push({id:chance(.5)?'t52_talent':'t52_conflict'})}}catch(e){console.warn(e)}});

// ---------- einddoel ----------
ACH.push(['top52','De top','Bereik de hoogste trede van je vak']);
F8.ach.push(add=>{if(S.top52)add('top52')});
epithet=(f=>function(){const r=f.apply(this,arguments);try{if(S.top52&&['Gewoon','Blut','Ongelukkig'].includes(r||''))return 'Topper'}catch(e){}return r})(epithet);
story=(f=>function(){const a=f.apply(this,arguments);try{if(S.top52&&Array.isArray(a))a.splice(Math.min(1,a.length),0,`In ${S.top52.y} bereikte ${S.p.first} de top van ${S.p.g==='v'?'haar':'zijn'} vak: ${S.top52.t.toLowerCase()}${S.top52.co?' bij '+S.top52.co:''}.`)}catch(e){}return a})(story);
