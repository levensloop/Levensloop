// Gebieden uit jouw voorraad (na fase 42): vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js livesvr.js
const BASE=`window.W={q:{}};S.settings.mg=0;
  window.AREA=(n,kl,src)=>{const a=mkAr42('stad',n,'🏙️',{cc:S.p.country,kl,gr:70,pol:20,dr:['coke','wiet']});a.src42=src;AR42().push(a);const l=newMem42('straat','lt',a.id);a.lt=l.id;for(let i=0;i<4;i++)newMem42('straat','dealer',a.id);return a};
  window.ORG42=(lvl)=>{S.crim.org41={n:'Clan',em:'🦈',lvl,y0:year(),om:0,kl:{}};S.crim.org=null;ens42()};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Smokkelaar zonder eigen hoek (NL): container houdt 60%, twee steden halen uit je voorraad',cc:'NL',start:40,years:5,nlog:4,setup:SETUP("if(S.job)S.job=null;S.crim.dirty=2e6;CR().rep=500;ORG42(3);const d=D27();d.on=0;AREA('Den Haag',50,'voorraad');AREA('Utrecht',50,'voorraad');S.crim.emp40={rt:[{id:'r',w:'container',l:'coke',port:'Rotterdam',ins:1,v:0,stil:0,y:year(),keep:60}],gk:[],bg:[],ab:[],tot:0,y:{}};"),
  year:async()=>{if(inJail()){W.j=1;return}S.crim.dirty=Math.max(S.crim.dirty||0,1e6);const A=AR42();W.fv=(W.fv||[]);W.fv.push(A.map(a=>a.fv).join('/'));W.inc=Math.max(W.inc||0,S.crim.org41.ar42||0);W.kg=Math.round((D27().inv.coke||0)/1000)},
  check:async()=>({ok:W.fv.slice(1).some(x=>x.split('/').some(v=>+v>0))&&W.inc>0,msg:`deel uit voorraad per jaar ${W.fv.join(', ')}, beste jaar ${fmt(W.inc)}, coke op voorraad nu ${W.kg} kilo${W.j?', ooit vast':''}`})},
 {name:'Twee steden naast elkaar (DE): één uit je voorraad, één koopt zelf in',cc:'DE',start:38,years:4,nlog:3,setup:SETUP("if(S.job)S.job=null;S.crim.dirty=2e6;CR().rep=400;ORG42(2);W.a=AREA('Hamburg',60,'voorraad').id;W.b=AREA('Keulen',60,'zelf').id;"),
  year:async()=>{if(inJail()){W.j=1;return}S.crim.dirty=Math.max(S.crim.dirty||0,1e6);const d=D27();d.inv.coke=(d.inv.coke||0)+3000;d.q.coke=80;d.inv.wiet=(d.inv.wiet||0)+6000;d.q.wiet=70;const a=ar42(W.a),b=ar42(W.b);if(!a||!b)return;if(a.y<year()){W.r=(W.r||[]);W.r.push(`${Math.round(a.inc/Math.max(1,a.kl))}/${Math.round(b.inc/Math.max(1,b.kl))}`)}},
  check:async()=>({ok:(W.r||[]).length>=2&&W.r.slice(1).every(x=>+x.split('/')[0]>+x.split('/')[1]),msg:`winst per klant voorraad/zelf: ${(W.r||[]).join(', ')}${W.j?', ooit vast':''}`})},
 {name:'Eigen hoek en een gebied delen de voorraad (BE): eerst het gebied, de rest voor je eigen hoek',cc:'BE',start:30,years:4,nlog:3,setup:SETUP("if(S.job)S.job=null;S.crim.dirty=5e5;CR().rep=250;ORG42(2);const d=D27();d.on=1;d.kl=40;d.area='station';AREA('Gent',40,'voorraad');"),
  year:async()=>{if(inJail()){W.j=1;return}const d=D27();d.inv.wiet=(d.inv.wiet||0)+12000;d.q.wiet=70;W.st=Math.max(W.st||0,S.crim.org41.st||0);W.fv=Math.max(W.fv||0,AR42()[0].fv||0)},
  check:async()=>({ok:W.st>0&&W.fv>0,msg:`eigen hoek beste jaar ${fmt(W.st)}, gebied tot ${W.fv}% uit je voorraad${W.j?', ooit vast':''}`})},
 {name:'Lege voorraad (US): het gebied koopt dan gewoon zelf in en blijft verdienen',cc:'US',start:35,years:4,nlog:3,setup:SETUP("if(S.job)S.job=null;S.crim.dirty=5e5;CR().rep=300;ORG42(2);D27().inv={};AREA('Chicago',50,'voorraad');"),
  year:async()=>{if(inJail()){W.j=1;return}const a=AR42()[0];W.v=(W.v||[]);if(a&&a.y<year())W.v.push(`${a.fv}%:${fmt(a.inc)}`)},
  check:async()=>({ok:W.v.length>=2&&W.v.every(x=>/^0%/.test(x)&&!/\\$ 0$/.test(x)),msg:`per jaar ${W.v.join(', ')}${W.j?', ooit vast':''}`})},
 {name:'De keuze in het scherm (MX): wisselen met de knop, aap tikt door het gebied',cc:'MX',start:36,years:4,nlog:3,setup:SETUP("if(S.job)S.job=null;S.crim.dirty=1e6;CR().rep=350;ORG42(2);AREA('Monterrey',40,'zelf');"),
  year:async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));if(inJail()){W.j=1;return}const a=AR42()[0];if(!a)return;const was=a.src42;const el=document.createElement('div');document.body.appendChild(el);sheetAr42(el,a.id);const b=[...el.querySelectorAll('.mrow')].find(x=>/^.*Inkoop:/.test(x.textContent));el.remove();if(b){b.click();await sl(30);const c=[...document.querySelectorAll('#mch button')].find(x=>!x.disabled&&/Zelf inkopen|Uit jouw voorraad/.test(x.textContent));if(c){c.click();await sl(30)}}try{closeModal()}catch(e){}W.sw=(W.sw||0)+(a.src42!==was?1:0);W.l=(W.l||[]);W.l.push(a.src42)},
  check:async()=>({ok:W.sw>=3,msg:`${W.sw} keer gewisseld: ${W.l.join(' → ')}${W.j?', ooit vast':''}`})},
];
