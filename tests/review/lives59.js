// Fase 59, levensdoelen: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives59.js
const BASE=`window.W={q:{},h:[]};S.settings.mg=0;const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  window.PICK59=ks=>{S.d59={};for(const k of ks)S.d59[k]=0;S.flags.d59ask=1};
  window.SUM59=()=>Object.keys(S.d59||{}).map(k=>(S.d59[k]?'✅':'⬜')+DOEL59[k][1]+(S.d59[k]?' ('+S.d59[k]+')':'')).join(', ');`;
const SETUP=(x='')=>`async()=>{${BASE};${x}}`;
module.exports=[
 {name:'Gezinsmens (NL): wil trouwen, drie kinderen, een huis en opa worden',cc:'NL',start:16,years:52,nlog:3,setup:SETUP("PICK59(['trouwen','kids3','huis','opa']);"),
  year:async()=>{const a=ageY();S.st.health=Math.max(S.st.health,55);if(a>=24&&!partner()&&!S.rel.some(p=>p.st==='getrouwd'))addPartner();const p=partner();if(p&&a>=27&&p.st!=='getrouwd'){p.st='getrouwd'}if(p&&a>=28&&a<=40&&people('kind').length<3&&a%3===0)birthChild();if(a===35&&S.money<cpiK(3e5))S.money=cpiK(3e5);if(a===36&&S.home.k!=='eigen'){S.home={k:'eigen'};S.props=S.props||[]}
    if(a%8===0)W.h.push(a+':'+Object.values(S.d59).filter(Boolean).length)},
  check:async()=>({ok:Object.values(S.d59).filter(Boolean).length>=3,msg:`${SUM59()}; per 8 jaar ${W.h.join(' ')}; eindscore ${lifeScore()}`})},
 {name:'Carrièrejager (US): miljonair, eigen bedrijf, de top van je vak',cc:'US',start:22,years:40,nlog:3,setup:SETUP("PICK59(['miljoen','baas','top']);setJob('marketing',1);S.st.smarts=85;"),
  year:async()=>{const a=ageY();if(a===30&&!S.biz.length){S.money=Math.max(S.money,30000);S.flags.ondernemer=1}if(S.job){S.job.perf=95;if(typeof perfAdd==='function')perfAdd(0)}S.net52=Math.min(100,(S.net52||0)+8);if(a%8===0)W.h.push(a+':'+(S.job?jobTitle():'-')+' '+fmt(netWorth()))},
  check:async()=>({ok:Object.values(S.d59).filter(Boolean).length>=1,msg:`${SUM59()}; ${W.h.join(' · ')}`})},
 {name:'Oud leven (DE): 40 jaar, nooit doelen gekozen; krijgt één keer de vraag en zegt Later',cc:'DE',start:40,years:12,nlog:3,setup:SETUP("delete S.d59;delete S.flags.d59ask;EV.d59_kies.ch=[EV.d59_kies.ch[1]];"),
  year:async()=>{},
  check:async()=>({ok:(W.q.d59_kies||0)===1&&!Object.keys(S.d59||{}).length,msg:`gevraagd ${W.q.d59_kies||0} keer, doelen ${Object.keys(S.d59||{}).length}`})},
 {name:'Weldoener (BE): goed mens, vrijwilligerswerk, een eigen goed doel',cc:'BE',start:55,years:20,nlog:3,setup:SETUP("PICK59(['goed','vw','stichting']);S.money=500000;S.karma=70;"),
  year:async()=>{const a=ageY();S.st.health=Math.max(S.st.health,60);if(a===66&&!S.job){if(!S.pension)setPension();S.vw58={k:'voedselbank',y0:year(),yrs:0}}if(a>=66&&S.job)retire();if(a===60&&!S.found)S.found={n:'Stichting Test',v:100000,y:year()};W.h.push(a+':k'+Math.round(S.karma))},
  check:async()=>({ok:Object.values(S.d59).filter(Boolean).length>=2,msg:`${SUM59()}; karma ${W.h.filter((x,i)=>i%4===0).join(' ')}`})},
 {name:'Alles gehaald (UK): drie haalbare doelen gehaald; de grafsteen toont eindscore en doelen',cc:'UK',start:30,years:6,nlog:3,setup:SETUP("PICK59(['huis','baas','talen']);S.money=400000;"),
  year:async()=>{const a=ageY();if(a===31){S.home={k:'eigen'};S.flags.ondernemer=1;S.lang={Spaans:80}}
    if(a===35&&!W.dead){W.dead=1;S.st.happy=40;die('een ongeluk');for(let i=0;i<40&&!document.querySelector('#death .stone');i++){await new Promise(r=>setTimeout(r,100));try{closeModal()}catch(e){}if(i===10&&typeof showDeath==='function'&&!document.querySelector('#death .stone'))showDeath()}W.stone=(document.querySelector('#death')||{}).textContent||'';W.rib=S.ribbon}},
  check:async()=>({ok:all59()&&/Levensdoelen:\s*3 van 3/.test(W.stone||'')&&S.ach.includes('doel59'),msg:`${SUM59()}; lint ${W.rib}; grafsteen: ${(W.stone||'').match(/Eindscore[^L]*Levensdoelen:[^A-Z]*/)||'-'}`})},
];
