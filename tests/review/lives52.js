// Fase 52, loopbaan 2.0: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives52.js
const BASE=`window.W={q:{},h:[]};S.settings.mg=0;const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  window.JR52=async re=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');document.body.appendChild(el);sheetMyJob(el);const b=[...el.querySelectorAll('.mrow')].find(x=>re.test(x.textContent)&&!x.disabled);el.remove();if(!b)return false;b.click();await sl(30);try{closeModal()}catch(e){}return true};
  window.ACTIVE52=async()=>{await JR52(/netwerkevenement/);await JR52(/profiel online/);await JR52(/mentor/);await JR52(/Harder werken/);await JR52(/teamuitje/i);await JR52(/training regelen/);Q.length=Q.length};
  window.ST52=()=>ageY()+':'+(S.job?jobTitle()+'('+(step52()+1)+'/'+totalSteps52()+')':'-');`;
const SETUP=(x='')=>`async()=>{${BASE};${x}}`;
module.exports=[
 {name:'Ambitieus op kantoor (NL): marketing van 24 tot 60, elk jaar netwerken, je afdeling verzorgen en hard werken',cc:'NL',start:24,years:36,nlog:3,setup:SETUP("S.money=30000;S.edu.deg=(S.edu.deg||[]).concat([{ty:'master',f:'communicatie'}]);setJob('marketing',0);"),
  year:async()=>{if(!S.job)setJob('marketing',1);await ACTIVE52();if(ageY()%4===0)W.h.push(ST52())},
  check:async()=>({ok:!!S.job&&step52()>=4,msg:`${W.h.join(' · ')}; vacatures ${W.q.r52_vac||0}, headhunters ${W.q.h52_head||0}, rivaal-momenten ${W.q.r52_rv||0}; netwerk ${Math.round(S.net52||0)}${S.top52?'; 🏆 '+S.top52.t:''}`})},
 {name:'Arts (BE): van huisarts naar de top van het ziekenhuis',cc:'BE',start:30,years:28,nlog:3,setup:SETUP("S.money=50000;S.edu.deg=(S.edu.deg||[]).concat([{ty:'wo',f:'geneeskunde'}]);setJob('arts',1);"),
  year:async()=>{if(!S.job)setJob('arts',1);await ACTIVE52();if(ageY()%4===0)W.h.push(ST52())},
  check:async()=>({ok:!!S.job&&step52()>=3,msg:`${W.h.join(' · ')}; vacatures ${W.q.r52_vac||0}; eisen nu: ${req52().map(r=>(r[1]?'✓':'✗')+r[0]).join(', ')||'top'}${S.top52?'; 🏆 '+S.top52.t:''}`})},
 {name:'Oorlog met je rivaal (US): developer die roddelt en saboteert',cc:'US',start:28,years:15,nlog:4,setup:SETUP("S.money=40000;S.edu.deg=(S.edu.deg||[]).concat([{ty:'master',f:'informatica'}]);setJob('dev',2);S.job.lyrs=2;W.r=[];"),
  year:async()=>{if(!S.job)return;await ACTIVE52();if(S.job.rv52){const r=S.job.rv52;rvMenu52();await new Promise(z=>setTimeout(z,20));const b=[...document.querySelectorAll('#mch button')].find(x=>/Roddels/.test(x.textContent));if(b){b.click();await new Promise(z=>setTimeout(z,20))}try{closeModal()}catch(e){}W.r.push(Math.round(r.sc)+'/'+Math.round(r.rel))}W.h.push(ST52())},
  check:async()=>({ok:W.r.length>3,msg:`${W.h.filter((x,i)=>i%3===0).join(' · ')}; rivaal sterk/band per jaar ${W.r.join(' ')}; oud-rivaal als baas ${S.job&&S.job.boss52?S.job.boss52:'nee'}; prestaties ${S.job?Math.round(S.job.perf):'-'}`})},
 {name:'Geen netwerk (DE): accountant die alleen hard werkt en nooit netwerkt',cc:'DE',start:26,years:30,nlog:3,setup:SETUP("S.money=20000;S.edu.deg=(S.edu.deg||[]).concat([{ty:'master',f:'economie'}]);setJob('accountant',0);"),
  year:async()=>{if(!S.job)setJob('accountant',1);await JR52(/Harder werken/);if(ageY()%5===0)W.h.push(ST52())},
  check:async()=>{const miss=req52().filter(r=>!r[1]).map(r=>r[0]);return {ok:!!S.job,msg:`${W.h.join(' · ')}; netwerk ${Math.round(S.net52||0)}; wat er nog mist: ${miss.join(', ')||'niets'}`}}},
 {name:'Jobhopper (UK): consultant met een groot netwerk die headhunters aanneemt',cc:'UK',start:27,years:22,nlog:3,setup:SETUP("S.money=60000;S.edu.deg=(S.edu.deg||[]).concat([{ty:'master',f:'economie'}]);setJob('consultant',1);S.net52=55;W.co=[];"),
  year:async()=>{if(!S.job)setJob('consultant',1);await ACTIVE52();if(S.job&&W.co[W.co.length-1]!==S.job.co)W.co.push(S.job.co);if(ageY()%4===0)W.h.push(ST52())},
  check:async()=>({ok:(W.q.h52_head||0)>=1,msg:`${W.h.join(' · ')}; headhunters ${W.q.h52_head||0}, werkgevers ${W.co.length} (${W.co.slice(0,5).join(', ')}); salaris nu ${S.job?fmt(salary()):'-'}`})},
];
