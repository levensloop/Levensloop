// Fase 54, sport 2.0: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives54.js
const BASE=`window.W={q:{},h:[]};S.settings.mg=0;const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  window.SR54=async re=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');document.body.appendChild(el);sheetSport(el);const bs=[...el.querySelectorAll('.mrow')].filter(x=>re.test(x.textContent)&&!x.disabled);el.remove();for(const b of bs.slice(0,1)){b.click();await sl(30);await AUTO(4000);try{closeModal()}catch(e){}}return bs.length};
  window.TRAIN54=async()=>{for(let i=0;i<3;i++)await SR54(/Extra trainen/);await SR54(/Belangrijke wedstrijd/);await SR54(/Proefspelen/);await SR54(/etentje/);};
  window.ST54=()=>{const P=S.sport;return ageY()+':'+(P?(P.st==='pro'?sportTitle()+'@'+P.team:P.st)+' sk'+P.sk:'-')};
  window.TIT54=()=>{const P=S.sport||{};return 'titels '+((P.titles||0)+(P.majors||0)+(P.gold||0))+', bekers '+(P.cups||0)+', wereldprijzen '+(P.aw54||0)+(S.goat54?', 🏛️ Hall of Fame':'')};`;
const SETUP=(x='')=>`async()=>{${BASE};${x}}`;
module.exports=[
 {name:'Voetbaltalent (NL): van 12 jaar tot na het afscheid, elk jaar extra trainen',cc:'NL',start:12,years:28,nlog:3,setup:SETUP("joinSport('voetbal');S.sport.sk=55;S.sk.sport=70;"),
  year:async()=>{if(S.sport&&S.sport.st!=='gestopt')await TRAIN54();if(ageY()%3===0)W.h.push(ST54())},
  check:async()=>{const P=S.sport;const pro=(P.seasons||[]).filter(s=>s.st==='pro').length;return {ok:pro>=3,msg:`${W.h.join(' · ')}; ${pro} profseizoenen; ${TIT54()}; contracten ${W.q.sp54_contract||0}, op de bank ${W.q.sp54_bank||0}, wedstrijden ${W.q.sp54_wedstrijd||0}, aanvoerder ${W.q.sp54_kapitein||0}`}}},
 {name:'Tennis (ES): individueel, van 14 tot 36',cc:'ES',start:14,years:22,nlog:3,setup:SETUP("joinSport('tennis');S.sport.sk=60;S.sk.sport=75;"),
  year:async()=>{if(S.sport&&S.sport.st!=='gestopt')await TRAIN54();if(ageY()%3===0)W.h.push(ST54())},
  check:async()=>({ok:(S.sport.seasons||[]).some(s=>s.st==='pro'),msg:`${W.h.join(' · ')}; ${TIT54()}`})},
 {name:'Blessuregevoelig (DE): prof die elk jaar een fysio neemt',cc:'DE',start:23,years:11,nlog:3,setup:SETUP("S.money=300000;joinSport('voetbal');S.sport.sk=78;signPro(1,'DE','VfB Stuttgart',600);"),
  year:async()=>{if(S.sport.st==='pro'){await SR54(/fysio/);await TRAIN54()}W.h.push(ageY()+(S.sport.inj?'🤕':'✓'))},
  check:async()=>({ok:S.log.some(x=>/fysio blijf je/.test(x.t))||(W.q.sp_injury||0)<4,msg:`per jaar ${W.h.join(' ')}; blessures ${W.q.sp_injury||0}, door de fysio voorkomen ${S.log.filter(x=>/fysio blijf je/.test(x.t)).length}`})},
 {name:'Geldwolf (UK): eist bij elk aflopend contract veel meer geld',cc:'UK',start:22,years:13,nlog:3,setup:SETUP("S.money=100000;joinSport('voetbal');S.sport.sk=82;signPro(1,'UK','Newcastle United',900);S.sport.agent=1;W.ch=EV.sp54_contract.ch;EV.sp54_contract.ch=[W.ch[1]];"),
  year:async()=>{if(S.sport.st==='pro')await TRAIN54();W.h.push(ageY()+':'+(S.job?fmt(salary()):'-')+'@'+S.sport.team)},
  check:async()=>{EV.sp54_contract.ch=W.ch;return {ok:(W.q.sp54_contract||0)>=1,msg:`per jaar ${W.h.filter((x,i)=>i%2===0).join(' · ')}; contracten ${W.q.sp54_contract||0}, aanbiedingen ${W.q.sp_offer||0}`}}},
 {name:'Na de carrière (US): oud-prof wordt trainer en klimt op',cc:'US',start:35,years:22,nlog:3,setup:SETUP("S.money=500000;joinSport('basketbal');S.sport.sk=80;signPro(2,'US','Chicago Bulls',3000);retireSport();setJob('coach',0);S.net52=20;"),
  year:async()=>{if(!S.job)setJob('coach',0);const el=document.createElement('div');document.body.appendChild(el);sheetMyJob(el);for(const re of [/netwerkevenement/,/profiel online/,/mentor/,/Harder werken/,/teamuitje/i]){const b=[...el.querySelectorAll('.mrow')].find(x=>re.test(x.textContent)&&!x.disabled);if(b){b.click();await new Promise(r=>setTimeout(r,25));try{closeModal()}catch(e){}}}el.remove();if(ageY()%4===0)W.h.push(ageY()+':'+(S.job?jobTitle():'-'))},
  check:async()=>({ok:!!S.job&&S.job.id==='coach'&&(S.job.lvl+(S.job.top52||0))>=2,msg:`${W.h.join(' · ')}; vacatures ${W.q.r52_vac||0}${S.top52?'; 🏆 '+S.top52.t:''}`})},
];
