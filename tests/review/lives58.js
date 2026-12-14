// Fase 58, ouder worden 2.0: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives58.js
const BASE=`window.W={q:{},h:[]};S.settings.mg=0;const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  window.RET58=()=>{if(S.job)retire();else{setPension()}};
  window.PB58=async(re,pick)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');document.body.appendChild(el);sheetPens58(el);const b=[...el.querySelectorAll('.mrow')].find(x=>re.test(x.textContent)&&!x.disabled);el.remove();if(!b)return 0;b.click();await sl(25);const bs=[...document.querySelectorAll('#mch button')].filter(x=>!x.disabled);if(bs.length){const c=pick?bs.find(x=>pick.test(x.textContent))||bs[0]:bs[Math.floor(Math.random()*bs.length)];c.click();await sl(25)}await AUTO(2000);try{closeModal()}catch(e){}return 1};
  window.HP58=()=>ageY()+':😊'+Math.round(S.st.happy)+' ❤️'+Math.round(S.st.health)+' '+fmt(S.money);`;
const SETUP=(x='')=>`async()=>{${BASE};${x}}`;
const KID=`const c=mkPerson('kind','v',S.m-38*12,{rel:65});S.rel.push(c);W.g=[0,1].map(i=>{const g=mkPerson('kleinkind',i?'v':'m',S.m-(3+i*2)*12,{rel:45});g.par=c.id;S.rel.push(g);return g});`;
module.exports=[
 {name:'Actieve gepensioneerde (NL): reist, leert, schrijft en doet vrijwilligerswerk',cc:'NL',start:66,years:18,nlog:3,setup:SETUP("S.money=250000;S.job=null;RET58();"),
  year:async()=>{S.st.health=Math.max(S.st.health,60);await PB58(/grote reis/);await PB58(/nieuws leren/);await PB58(/memoires/);if(!S.vw58)await PB58(/Vrijwilligerswerk/,/Museum/);if(ageY()%3===0)W.h.push(HP58())},
  check:async()=>({ok:(S.r58||[]).length>=5&&S.mem58>=100&&S.vw58,msg:`${W.h.join(' · ')}; reizen ${(S.r58||[]).length}, memoires "${S.mtt58}", vrijwilliger ${S.vw58?S.vw58.yrs+' jaar':'-'}, gouden jaren ${S.gy58||0}; prestaties ${S.ach.filter(a=>/58$/.test(a)).join(', ')}; alinea: ${story().filter(x=>/memoires|vrijwilliger|reisde/.test(x)).join(' ')}`})},
 {name:'Opa en oma (BE): vaste oppasdag voor twee kleinkinderen',cc:'BE',start:65,years:12,nlog:3,setup:SETUP("S.money=60000;S.job=null;RET58();"+KID),
  year:async()=>{if(!S.op58)await PB58(/oppasdag/);W.h.push(ageY()+':'+W.g.map(g=>Math.round(g.rel)).join('/'))},
  check:async()=>({ok:W.g.every(g=>g.rel>=70),msg:`band met kleinkinderen per jaar ${W.h.join(' ')}; oppasdag nu ${S.op58?'aan':'uit (te oud)'}`})},
 {name:'Weduwe (UK): alleen na de dood van haar man, gaat vrijwilligerswerk doen',cc:'UK',start:64,years:16,nlog:3,setup:SETUP("S.money=80000;S.job=null;RET58();for(const p of S.rel)if(p.role==='partner')p.role='ex';const w=mkPerson('partner','m',S.m-66*12,{rel:90});w.alive=false;w.wid=1;S.rel.push(w);"),
  year:async()=>{S.st.health=Math.max(S.st.health,60);if(!S.vw58)await PB58(/Vrijwilligerswerk/,/Buurthuis/);const p=partner();W.h.push(ageY()+(p?'💞':'·'))},
  check:async()=>({ok:(W.q.o58_liefde||0)>=1,msg:`per jaar ${W.h.join(' ')}; aangeboden ${W.q.o58_liefde||0} keer${partner()?`, samen met ${partner().first} (${pAge(partner())})`:''}`})},
 {name:'Krap pensioen (DE): weinig geld, overwintert tot het geld op is',cc:'DE',start:67,years:12,nlog:3,setup:SETUP("S.money=9000;S.job=null;RET58();S.pension=16000;S.ow58=1;"),
  year:async()=>{W.h.push(ageY()+':'+fmt(S.money)+(S.ow58?'☀️':''))},
  check:async()=>({ok:S.log.some(l=>/geen geld om te overwinteren/.test(l.t))||S.money>=0,msg:`per jaar ${W.h.join(' ')}; ${S.log.some(l=>/geen geld om te overwinteren/.test(l.t))?'stopte vanzelf met overwinteren':'kon het blijven betalen'}`})},
 {name:'Werkt door (US): 70 en nog aan het werk, geen pensioenpop-ups',cc:'US',start:62,years:8,nlog:3,setup:SETUP("setJob('accountant',2);S.job.yrs=30;"),
  year:async()=>{if(S.job&&S.job.id!=='accountant')setJob('accountant',2);W.h.push(ageY()+(S.job?'💼':'🏖️'))},
  check:async()=>({ok:!(W.q.o58_liefde||0)&&!(S.gy58||0),msg:`per jaar ${W.h.join(' ')}; pensioenmomenten ${W.q.o58_liefde||0}, gouden jaren ${S.gy58||0}`})},
];
