// Vechten met minigames uit: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js livesvf.js
const BASE=`window.W={rounds:0,fights:0,res:{}};S.settings.mg=0;
  new MutationObserver(()=>{const m=document.querySelector('#modal');if(m&&!m.hidden&&/Kies je aanval/.test(m.textContent))W.rounds++}).observe(document.body,{subtree:true,childList:true,characterData:true});
  const ff=fightFlow;fightFlow=function(o){W.fights++;const e=o.end;o.end=function(r){W.res[r]=(W.res[r]||0)+1;return e?e.apply(this,arguments):''};return ff.apply(this,arguments)};
  window.FIN=async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<4;i++){await sl(40);const m=document.querySelector('#modal');if(m.hidden)break;const b=m.querySelector('#mch button');if(b)b.click()}try{closeModal()}catch(e){}Q.length=0};
  window.EVT=async(id,re,c)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));Q.length=0;Q.unshift({id,c:c||{}});processQ();await sl(40);const b=[...document.querySelectorAll('#mch button')].find(x=>re.test(x.textContent));W.tag=W.tag||(b&&/🎮/.test(b.textContent));if(b)b.click();await FIN()};
  window.ROW=async(build,re)=>{const el=document.createElement('div');document.body.appendChild(el);build(el);const b=[...el.querySelectorAll('.mrow')].find(x=>re.test(x.textContent)&&!x.disabled);W.sub=W.sub||/Je kiest zelf/.test(el.textContent);el.remove();if(b)b.click();await FIN()};
  window.MSG=()=>W.fights+' gevechten, rondes te kiezen '+W.rounds+', uitslagen '+Object.entries(W.res).map(x=>x[0]+' '+x[1]).join(', ')+(W.tag?', 🎮 nog zichtbaar':'')+(W.sub?', oude tekst nog zichtbaar':'');
  window.OK=()=>W.fights>=2&&W.rounds===0&&Object.values(W.res).reduce((a,b)=>a+b,0)>=2&&!W.tag&&!W.sub;`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Vechtsport (NL): sparren en amateurgevechten zonder zelf rondes te kiezen',cc:'NL',start:17,years:5,nlog:3,setup:SETUP("S.money=1e4;"),
  year:async()=>{if(inJail())return;S.acts.spar=0;await ROW(sheetFight,/Sparren/);await ROW(sheetFight,/Amateurgevecht/)},check:async()=>({ok:OK(),msg:MSG()})},
 {name:'Inbreker in huis (BE): het 🎮-teken is weg en het gevecht gaat vanzelf',cc:'BE',start:30,years:4,nlog:3,setup:SETUP("S.home.k='huur';"),
  year:async()=>{if(inJail())return;if(S.home.k==='ouders')S.home.k='huur';await EVT('m_inbreker',/Op hem af/)},check:async()=>({ok:OK(),msg:MSG()})},
 {name:'Rivaal in je gebied (US): terugslaan als baas van een organisatie',cc:'US',start:35,years:4,nlog:3,setup:SETUP("CR().rep=300;S.crim.org41={n:'Clan',em:'🦈',lvl:2,y0:year(),om:0,kl:{}};S.crim.org=null;ens42();"),
  year:async()=>{if(inJail())return;const a=mkAr42('stad','Chicago','🏙️',{cc:'US',kl:30,rv:newRv42()});AR42().push(a);await EVT('a42_rivaal',/Terugslaan/,{a:a.id})},check:async()=>({ok:OK(),msg:MSG()})},
 {name:'In de cel (MX): bedreigd en terugvechten, en vechten met een medegevangene',cc:'MX',start:30,years:3,nlog:3,setup:SETUP("Q.length=0;jail(48,'beroving');Q.length=0;"),
  year:async()=>{if(!inJail())return;S.crim.jail.gang=null;await EVT('j31_bedreigd',/Terugvechten/)},check:async()=>({ok:OK(),msg:MSG()})},
 {name:'Heel sterke vechter (DE): ook knock-outs en per ongeluk iemand doden werken zonder rondes',cc:'DE',start:25,years:5,nlog:3,setup:SETUP("fx().sk=96;S.money=1e4;"),
  year:async()=>{if(inJail())return;fx().sk=96;for(let i=0;i<3;i++){S.acts.spar=0;await ROW(sheetFight,/Sparren/)}},check:async()=>({ok:OK(),msg:MSG()+`, gewonnen in totaal ${S.fights.w}`})},
];
