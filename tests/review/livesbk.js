// Witwassen via je boekhouder (na fase 42): vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js livesbk.js
const BASE=`window.W={q:{}};S.settings.mg=0;
  window.ORG42=lvl=>{S.crim.org41={n:'Clan',em:'🦈',lvl,y0:year(),om:0,kl:{}};S.crim.org=null;ens42()};
  window.WASH=async(re,pct)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');document.body.appendChild(el);sheetLaunder(el);const b=[...el.querySelectorAll('.mrow')].find(x=>re.test(x.textContent));el.remove();if(!b||b.disabled)return false;b.click();await sl(30);const c=[...document.querySelectorAll('#mch button')].find(x=>new RegExp(pct).test(x.textContent));if(c){c.click();await sl(40)}try{closeModal()}catch(e){}Q.length=0;return !!c};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Boekhouder uit je bende (NL): elk jaar wassen tot zijn grens',cc:'NL',start:35,years:5,nlog:3,setup:SETUP("if(S.job)S.job=null;CR().rep=300;ORG42(2);const p=newMem42('straat','boekhouder');g29p(p).loy=85;W.id=p.id;"),
  year:async()=>{if(inJail()){W.j=1;return}S.crim.dirty=(S.crim.dirty||0)+300000;const m0=S.money;for(let i=0;i<4;i++)await WASH(/· 🧮 boekhouder/,'50%');W.got=(W.got||0)+S.money-m0;W.y=(W.y||0)+1;W.used=S.acts['bk42'+W.id]},
  check:async()=>({ok:W.got>0&&W.used<=bkCap42(ld42(W.id)),msg:`${W.y} jaar gewassen, samen ${fmt(W.got)} schoon, dit jaar ${fmt(W.used||0)} van ${fmt(bkCap42(ld42(W.id)))}, kunde nu ${bkSk42(ld42(W.id))}%, verdenking ${WW().v}%${W.j?', ooit vast':''}`})},
 {name:'Automatisch elk jaar (DE): de boekhouder wast vanzelf het maximum en wordt elk jaar beter',cc:'DE',start:38,years:6,nlog:4,setup:SETUP("if(S.job)S.job=null;CR().rep=300;ORG42(2);const p=newMem42('straat','boekhouder');g29p(p).loy=85;p.o42.bk=30;p.o42.auto=1;W.id=p.id;W.c0=bkCap42(ld42(p.id));"),
  year:async()=>{if(inJail()){W.j=1;return}const e=ld42(W.id);if(!e)return;W.r=(W.r||[]);W.r.push(`${bkSk42(e)}%:${fmt(bkUsed42(e))}`);S.crim.dirty=(S.crim.dirty||0)+1e6},
  check:async()=>({ok:W.r.length>=3&&bkCap42(ld42(W.id))>W.c0,msg:`kunde en vanzelf gewassen per jaar: ${W.r.join(', ')}; grens van ${fmt(W.c0)} naar ${fmt(bkCap42(ld42(W.id)))}${W.j?', ooit vast':''}`})},
 {name:'Je partner als boekhouder (BE): familie wast goedkoper',cc:'BE',start:38,years:4,nlog:3,setup:SETUP("if(S.job)S.job=null;CR().rep=300;ORG42(2);const k=mkPerson('partner','v',S.m-36*12,{rel:90});S.rel.push(k);F39().m[k.id]={r:'boekhouder',loy:90,y:year(),jobs:0};W.id=k.id;"),
  year:async()=>{if(inJail()){W.j=1;return}S.crim.dirty=(S.crim.dirty||0)+100000;const d0=S.crim.dirty,m0=S.money;await WASH(/· 🧮 boekhouder/,'50%');const x=d0-S.crim.dirty;if(x)W.fee=Math.round((1-(S.money-m0)/x)*100);W.n=(W.n||0)+(x?1:0)},
  check:async()=>({ok:W.n>=2&&W.fee<=Math.round((.2-40/1000-.03)*100),msg:`${W.n} keer gewassen via je partner, vergoeding ${W.fee}%${W.j?', ooit vast':''}`})},
 {name:'Ontrouwe boekhouder (US): soms roomt hij af of praat hij',cc:'US',start:36,years:6,nlog:4,setup:SETUP("if(S.job)S.job=null;CR().rep=300;ORG42(2);const p=newMem42('straat','boekhouder');g29p(p).loy=20;W.id=p.id;"),
  year:async()=>{if(inJail()){W.j=1;return}let e=ld42(W.id);if(!e){const p=newMem42('straat','boekhouder');W.id=p.id;W.nw=(W.nw||0)+1;e=ld42(p.id)}g29p(e.p).loy=20;S.crim.dirty=(S.crim.dirty||0)+200000;for(let i=0;i<3;i++){const L0=document.querySelectorAll('#log .ll').length;await WASH(/· 🧮 boekhouder/,'25%')}W.y=(W.y||0)+1;W.v=WW().v},
  check:async()=>({ok:W.y>=3,msg:`${W.y} jaar met een ontrouwe boekhouder (${W.nw||0} keer een nieuwe nodig: de vorige was weg), verdenking nu ${W.v}%${W.j?', ooit vast':''}`})},
 {name:'In de cel (MX): je boekhouder kan niets voor je doen, ook niet automatisch',cc:'MX',start:40,years:3,nlog:2,setup:SETUP("if(S.job)S.job=null;CR().rep=300;ORG42(2);newMem42('straat','boekhouder').o42.auto=1;S.crim.dirty=300000;Q.length=0;jail(30,'witwassen');Q.length=0;"),
  year:async()=>{if(!inJail())return;W.in=(W.in||0)+1;const d0=S.crim.dirty;await WASH(/· 🧮 boekhouder/,'50%');W.x=(W.x||0)+d0-S.crim.dirty},
  check:async()=>({ok:W.in>=2&&!W.x,msg:`${W.in} jaar vast, toch gewassen ${fmt(W.x||0)}`})},
];
