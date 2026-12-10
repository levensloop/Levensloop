// In het groot verkopen (na fase 42): vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js livesgh.js
const BASE=`window.W={q:{}};S.settings.mg=0;
  window.SELL=async re=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');document.body.appendChild(el);sheetDrugs(el);const b=[...el.querySelectorAll('.mrow')].find(x=>/In het groot verkopen/.test(x.textContent));el.remove();if(!b||b.disabled)return false;b.click();await sl(30);const c=[...document.querySelectorAll('#mch button')].find(x=>re.test(x.textContent)&&!x.disabled);if(c){c.click();await sl(40)}try{closeModal()}catch(e){}Q.length=0;return !!c};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Jonge dealer (NL): kleine voorraad, elk jaar de rest in het groot kwijt',cc:'NL',start:18,years:5,nlog:3,setup:SETUP("if(S.job)S.job=null;S.money=2e4;const d=D27();d.on=1;d.area='station';d.kl=8;"),
  year:async()=>{if(inJail()){W.j=1;return}const d=D27();d.inv.wiet=(d.inv.wiet||0)+300;d.q.wiet=60;const d0=S.crim.dirty||0;if(await SELL(/Alles/)){W.n=(W.n||0)+1;W.g=(W.g||0)+(S.crim.dirty||0)-d0;W.left=invUnits()}},
  check:async()=>({ok:W.n>=3&&W.g>0&&W.left===0,msg:`${W.n} keer verkocht, samen ${fmt(W.g||0)}, voorraad daarna ${W.left}${W.j?', ooit vast':''}`})},
 {name:'Drugsbaron met eigen container (BE): route houdt 80%, overschot in het groot',cc:'BE',start:38,years:5,nlog:4,setup:SETUP("if(S.job)S.job=null;CR().rep=400;const d=D27();d.on=1;d.kl=30;d.area='station';S.crim.org41={n:'Het Netwerk',em:'🕸️',lvl:3,y0:year(),om:0,kl:{}};S.crim.emp40={rt:[{id:'r',w:'container',l:'coke',port:'Antwerpen',ins:1,v:0,stil:0,y:year(),keep:80}],gk:[],bg:[],ab:[],tot:0,y:{}};"),
  year:async()=>{if(inJail()){W.j=1;return}const d=D27();W.max=Math.max(W.max||0,Math.round((d.inv.coke||0)/1000));const d0=S.crim.dirty||0;if(await SELL(/De helft/)){W.n=(W.n||0)+1;W.g=Math.max(W.g||0,(S.crim.dirty||0)-d0)}},
  check:async()=>({ok:W.n>=2&&W.g>0,msg:`${W.n} keer de helft verkocht, grootste verkoop ${fmt(W.g||0)}, hoogste opslag ${W.max} kilo${W.j?', ooit vast':''}`})},
 {name:'Alleen de zware spullen (US): per soort verkopen, de wiet houden voor de straat',cc:'US',start:30,years:4,nlog:3,setup:SETUP("if(S.job)S.job=null;CR().rep=200;const d=D27();d.on=1;d.kl=40;d.area='station';"),
  year:async()=>{if(inJail()){W.j=1;return}const d=D27();d.inv.coke=(d.inv.coke||0)+200;d.q.coke=75;d.inv.wiet=(d.inv.wiet||0)+500;d.q.wiet=70;if(await SELL(/Alleen coke/)){W.n=(W.n||0)+1;W.ok=(W.ok??true)&&!d.inv.coke&&(d.inv.wiet||0)>0}},
  check:async()=>({ok:W.n>=3&&W.ok,msg:`${W.n} keer alleen coke verkocht, wiet bleef liggen ${W.ok}`})},
 {name:'In de cel (MX): de knop staat dicht, je voorraad blijft liggen',cc:'MX',start:35,years:3,nlog:3,setup:SETUP("if(S.job)S.job=null;const d=D27();d.on=1;d.kl=20;d.area='station';d.inv={coke:300};d.q={coke:70};Q.length=0;jail(40,'drugshandel');Q.length=0;"),
  year:async()=>{if(!inJail())return;W.in=(W.in||0)+1;const el=document.createElement('div');sheetDrugs(el);W.row=W.row||[...el.querySelectorAll('.mrow')].some(x=>/In het groot verkopen/.test(x.textContent));const d0=S.crim.dirty||0;bulk42();try{closeModal()}catch(e){}W.g=(W.g||0)+(S.crim.dirty||0)-d0},
  check:async()=>({ok:W.in>=2&&!W.row&&!W.g,msg:`${W.in} jaar vast, knop zichtbaar ${!!W.row}, verdiend ${fmt(W.g||0)}`})},
 {name:'Grote partij en de limiet (DE): veel tegelijk verkopen, hooguit twee keer per jaar',cc:'DE',start:40,years:4,nlog:3,setup:SETUP("if(S.job)S.job=null;CR().rep=500;const d=D27();d.on=1;d.kl=10;d.area='station';S.crim.org41={n:'Die Brüder',em:'🐺',lvl:2,y0:year(),om:0,kl:{}};"),
  year:async()=>{if(inJail()){W.j=1;return}const d=D27();let n=0;for(let i=0;i<3;i++){d.inv.coke=(d.inv.coke||0)+4000;d.q.coke=85;if(await SELL(/Alles/))n++}W.per=(W.per||[]);W.per.push(n);W.rip=(W.rip||0);W.sold=(W.sold||0)+n},
  check:async()=>({ok:W.per.every(n=>n<=2)&&W.sold>=4,msg:`verkopen per jaar ${W.per.join(',')}, totaal ${W.sold}${W.j?', ooit vast':''}`})},
];
