// Verkennen 52 weken per jaar (na fase 42): vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js livesvk.js
const BASE=`window.W={q:{}};S.settings.mg=0;
  window.SCOUT=async(tk,n)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));let k=0;for(let i=0;i<n;i++){const el=document.createElement('div');document.body.appendChild(el);sheetHeist(el,tk);const bs=[...el.querySelectorAll('.mrow')].filter(b=>/Uitzoeken/.test(b.textContent)&&!b.disabled);el.remove();if(!bs.length)break;bs[i%bs.length].click();await sl(15);try{closeModal()}catch(e){}k++}Q.length=0;return k};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'De grote bankoverval (NL): een heel jaar verkennen, alles weten',cc:'NL',start:30,years:2,nlog:3,setup:SETUP("if(S.job)S.job=null;CR().rep=500;CR().sk.sluip=40;"),
  year:async()=>{if(inJail()){W.j=1;return}W.n=(W.n||0)+await SCOUT('bank',60);W.iv=Object.values(plan25('bank').intel);W.seen=plan25('bank').seen||0},
  check:async()=>({ok:W.n>12&&Math.min(...W.iv)>=60,msg:`${W.n} weken verkend, kennis ${W.iv.join('/')}, ${W.seen} keer opgevallen${W.j?', ooit vast':''}`})},
 {name:'Meer dan 12 weken in één jaar (BE): de oude grens is weg, de nieuwe grens werkt',cc:'BE',start:28,years:2,nlog:3,setup:SETUP("if(S.job)S.job=null;CR().rep=400;"),
  year:async()=>{if(inJail())return;S.acts.wk25=0;W.per=(W.per||[]);const a=await SCOUT('juwelier',30),b=await SCOUT('bank',40);W.per.push(a+b+'/'+S.acts.wk25)},
  check:async()=>({ok:W.per.length>=1&&+W.per[0].split('/')[1]>12&&W.per.every(x=>+x.split('/')[1]<=52),msg:`weken per jaar ${W.per.join(', ')}`})},
 {name:'Iemand bevrijden (US): verkennen voor een bevrijding telt mee in dezelfde 52 weken',cc:'US',start:35,years:2,nlog:3,setup:SETUP("if(S.job)S.job=null;CR().rep=400;S.crim.cw={n:'De Ploeg',em:'🦅',mem:[],ppl:[],jobs:0};const p=mkPerson('crewlid','m',S.m-30*12);S.crim.cw.ppl.push(p);S.crim.cw.mem.push({id:p.id,r:'rijden',loy:70,jobs:0});cwJail(S.crim.cw.mem[0],120,'een overval');"),
  year:async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));if(inJail())return;const m=S.crim.cw.mem[0];if(!m||!m.jail)return;let n=0;for(let i=0;i<60;i++){const el=document.createElement('div');document.body.appendChild(el);sheetBreak(el,m);const bs=[...el.querySelectorAll('.mrow')].filter(b=>/Uitzoeken/.test(b.textContent)&&!b.disabled);W.head=W.head||(/nog \d+ weken dit jaar/.test(el.textContent));el.remove();if(!bs.length)break;bs[i%bs.length].click();await sl(15);try{closeModal()}catch(e){}n++}Q.length=0;W.n=(W.n||0)+n;W.wk=S.acts.wk25},
  check:async()=>({ok:W.n>12&&W.head,msg:`${W.n} weken verkend voor de bevrijding, teller in beeld ${W.head}, dit jaar ${W.wk}`})},
 {name:'In de cel (MX): niet verkennen vanuit de cel',cc:'MX',start:30,years:2,nlog:2,setup:SETUP("if(S.job)S.job=null;CR().rep=300;Q.length=0;jail(30,'een overval');Q.length=0;"),
  year:async()=>{if(!inJail())return;W.in=1;W.n=(W.n||0)+await SCOUT('juwelier',10)},
  check:async()=>({ok:W.in&&!W.n,msg:`vast ${!!W.in}, toch verkend ${W.n||0}`})},
 {name:'Elk jaar opnieuw (DE): de teller begint elk jaar weer bij 52',cc:'DE',start:32,years:3,nlog:2,setup:SETUP("if(S.job)S.job=null;CR().rep=400;"),
  year:async()=>{if(inJail()){W.j=1;return}const el=document.createElement('div');sheetHeist(el,'bank');W.h=(W.h||[]);W.h.push((el.textContent.match(/nog (\d+) weken/)||[])[1]);await SCOUT('bank',20)},
  check:async()=>({ok:W.h.length>=2&&W.h.every(x=>x==='52'),msg:`begin van elk jaar: ${W.h.join(', ')} weken${W.j?', ooit vast':''}`})},
];
