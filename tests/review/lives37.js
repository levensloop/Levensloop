// Fase 37, een vaste vijand: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives37.js
const BASE=`window.W={q:{}};const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};S.settings.mg=0;
  window.CLK=async(build,re)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');build(el);const b=[...el.querySelectorAll('.mrow')].find(x=>re.test(x.textContent));if(!b||b.disabled)return false;b.click();await sl(40);try{closeModal()}catch(e){}return true};
  window.NS37=()=>{const N=NM();return [N.rc?N.rc.first+' '+N.rc.last+' ('+RCR37[N.rc.rank]+', obsessie '+N.rc.obs+(N.rc.gone?', weg':'')+(N.rc.paid?', omgekocht':'')+')':'geen rechercheur',N.rv?N.rv.nick+' ('+(N.rv.alive?N.rv.st:'dood')+', macht '+N.rv.pw+')':'geen rivaal'].join(' / ')};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Omkopen (NL): bekende crimineel met geld koopt de rechercheur om',cc:'NL',start:30,years:10,nlog:4,setup:SETUP("CR().rep=140;S.money=2e6;S.crim.dos={ev:40,it:[]};"),
  year:async()=>{if(inJail()){W.jail=(W.jail||0)+1;return}S.money=Math.max(S.money,5e5);CR().rep=Math.max(CR().rep,140);CR().ry=year();if(NM().rc&&!NM().rc.gone){W.rc=1;if(await CLK(sheetNm37,/omkopen/))W.try=(W.try||0)+1}},
  check:async()=>{const r=NM().rc;return {ok:W.rc&&(W.try||0)>=1,msg:`${NS37()}, pogingen ${W.try||0}, zetten ${W.q.n37_rc||0}, jaren vast ${W.jail||0}`}}},
 {name:'Afkicken van de misdaad (DE): de rechercheur verschijnt, daarna niets meer, hij geeft het op',cc:'DE',start:32,years:14,nlog:4,setup:SETUP("CR().rep=90;S.crim.dos={ev:40,it:[]};"),
  year:async(y)=>{if(y<1){CR().ry=year()}if(NM().rc&&!NM().rc.gone)W.seen=1;if(NM().rc&&NM().rc.gone)W.weg=1},
  check:async()=>({ok:W.seen&&(W.weg||(W.q.n37_rc_weg||0)>=1),msg:`${NS37()}, opgegeven ${W.q.n37_rc_weg||0}×`})},
 {name:'Oorlog met de rivaal (US): drugsbaas, elke jaar een boodschap sturen',cc:'US',start:28,years:10,nlog:5,setup:SETUP("CR().rep=260;const d=D27();d.on=1;d.kl=20;d.area='studenten';S.money=3e5;"),
  year:async()=>{if(inJail())return;CR().rep=Math.max(CR().rep,250);const d=D27();d.on=1;d.kl=Math.max(d.kl,10);if(NM().rv&&NM().rv.alive){W.rv=1;await CLK(sheetNm37,/boodschap/)}},
  check:async()=>({ok:W.rv&&(W.q.n37_rv||0)>=1,msg:`${NS37()}, rivaal-zetten ${W.q.n37_rv||0}×, rechercheur-zetten ${W.q.n37_rc||0}×, gezondheid ${S.st.health}, ${S.alive?'leeft':'dood'}`})},
 {name:'De rivaal uitschakelen (IT): spelregel, daarna recherche en moordonderzoek',cc:'IT',start:35,years:8,nlog:5,setup:SETUP("CR().rep=260;S.crim.org={name:'La Famiglia',mem:[],turf:2,rep:50};S.money=2e6;"),
  year:async()=>{if(inJail()){W.jail=1;return}S.money=Math.max(S.money,1e6);const r=NM().rv;if(r&&r.alive&&r.st==='actief'&&await CLK(sheetNm37,/uitschakelen/))W.try=(W.try||0)+1;if(r&&!r.alive)W.dead=1},
  check:async()=>({ok:(W.try||0)>=1&&(W.dead||NM().rv.hate>=90),msg:`${NS37()}, pogingen ${W.try||0}, dood ${!!W.dead}, open moordzaken ${(S.crim.moord||[]).length}, moordzaak-pop-ups ${W.q.c16_moordzaak||0}, vast ${!!W.jail}`})},
 {name:'Oud leven (NL) zonder vijanden: misdaadscherm en vijandenscherm elk jaar openen',cc:'NL',start:25,years:8,nlog:3,setup:SETUP("delete S.crim.nm37;CR().rep=70;"),
  year:async()=>{if(inJail())return;const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');sheetCrime(el);if(/Je vijanden/.test(el.textContent))W.row=(W.row||0)+1;const e2=document.createElement('div');sheetNm37(e2);W.txt=e2.textContent.slice(0,60);for(const b of [...e2.querySelectorAll('.mrow')].filter(b=>!b.disabled&&!/uitschakelen|omkopen/.test(b.textContent)).slice(0,1)){b.click();await sl(40);try{closeModal()}catch(e){}}},
  check:async()=>({ok:(W.row||0)>=6,msg:`rij ${W.row}× gezien, ${NS37()}`})},
];
