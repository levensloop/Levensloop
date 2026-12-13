// Fase 45, kartels die jou willen: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives45.js
const BASE=`window.W={q:{},h:[]};S.settings.mg=0;const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  window.TOP=()=>{CR().rep=900;S.crim.dirty=3e8;S.crim.org41={n:'De Firma',em:'🦈',lvl:4,y0:year()-15,om:0,kl:{},ly:year()-5};S.crim.org=null;ens42();S.crim.kt45=null;S.crim.ot44={st:-1,cool:year()+50};for(let i=0;i<8;i++)newMem42('straat','spierballen');
    for(const [cc,n,f] of [['MX','Mexico','🇲🇽'],['ES','Spanje','🇪🇸']]){const a=mkAr42('land',n,f,{cc,ub:2,om:60e6,ldl:30,pn:'Rosa',gr:70});AR42().push(a)}KT()};
  window.KM=async(re)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));await sl(20);const b=[...document.querySelectorAll('#mch button')].find(x=>re.test(x.textContent)&&!x.disabled);if(b){b.click();await sl(40)}for(let i=0;i<3;i++){const m=document.querySelector('#modal');if(m.hidden)break;const c=m.querySelector('#mch button');if(c)c.click();await sl(30)}try{closeModal()}catch(e){}Q.length=0;return !!b};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Oorlog (MX): elk jaar terugslaan tot het kartel breekt',cc:'MX',start:50,years:7,nlog:4,setup:SETUP("if(S.job)S.job=null;TOP();const k=KT().k[0];k.st='oorlog';W.id=k.id;W.s0=k.str;"),
  year:async()=>{if(inJail()||!S.alive)return;S.crim.dirty=Math.max(S.crim.dirty,1e8);const k=kt45(W.id);if(k.st==='oorlog'){kartelMenu45(k);await KM(/Terugslaan/)}W.h.push(ageY()+':'+k.st+'/'+k.str+' gr'+Math.min(...AR42().map(a=>a.gr)))},
  check:async()=>{const k=kt45(W.id);return {ok:k.str<W.s0||k.st!=='oorlog',msg:`${k.n}: sterkte ${W.s0} → ${k.str}, nu ${k.st}; verloop ${W.h.join(' ')}${S.alive?'':', gestorven door '+S.cause}`}}},
 {name:'Betalen voor rust (DE): schatting elk jaar, zolang je kunt betalen geen oorlog',cc:'DE',start:50,years:5,nlog:3,setup:SETUP("if(S.job)S.job=null;TOP();const k=KT().k[1];k.st='schatting';k.tr=.2;k.ar=AR42()[0].id;W.id=k.id;"),
  year:async()=>{if(inJail()||!S.alive)return;S.crim.dirty=Math.max(S.crim.dirty,1e8);W.n=S.log.filter(x=>/om met rust gelaten te worden/.test(x.t)).length;W.st=kt45(W.id).st},
  check:async()=>({ok:W.n>=3&&W.st==='schatting',msg:`${W.n} jaar betaald, nu ${W.st}`})},
 {name:'Een verbond (ES): extra omzet, en misschien verraad',cc:'ES',start:50,years:7,nlog:4,setup:SETUP("if(S.job)S.job=null;TOP();const k=KT().k[2];k.st='bond';k.y=year();k.ar=AR42()[0].id;W.id=k.id;"),
  year:async()=>{if(inJail()||!S.alive)return;S.crim.dirty=Math.max(S.crim.dirty,1e8);const k=kt45(W.id);W.b=S.log.filter(x=>/Je verbond met/.test(x.t)).length;W.h.push(ageY()+':'+k.st)},
  check:async()=>({ok:(W.b||0)>=2,msg:`${W.b||0} jaar extra omzet; verloop ${W.h.join(' ')}; verraad ${W.q.k45_verraad||0} keer`})},
 {name:'De baas omleggen (US): proberen tot het lukt, met wraak als het misgaat',cc:'US',start:48,years:6,nlog:4,setup:SETUP("if(S.job)S.job=null;TOP();const k=KT().k[3];k.st='oorlog';W.id=k.id;W.b0=k.baas;"),
  year:async()=>{if(inJail()||!S.alive)return;S.crim.dirty=Math.max(S.crim.dirty,1e8);const k=kt45(W.id);S.acts['kt45'+k.id]=0;kartelMenu45(k);if(await KM(/baas laten omleggen/))W.t=(W.t||0)+1;if(k.dood)W.ok=1},
  check:async()=>{const k=kt45(W.id);return {ok:(W.t||0)>=2,msg:`${W.t||0} pogingen, baas ${W.ok?'gevallen':'leeft nog'} (${W.b0} → ${k.baas}), aanslagen op jou ${W.q.k45_aanslag||0}${S.alive?'':', gestorven door '+S.cause}`}}},
 {name:'Gewoon spelen aan de top (NL): kartels komen met eisen, de ranglijst laat je plek zien',cc:'NL',start:50,years:8,nlog:4,setup:SETUP("if(S.job)S.job=null;TOP();"),
  year:async()=>{if(inJail()||!S.alive)return;S.crim.dirty=Math.max(S.crim.dirty,1e8);const el=document.createElement('div');sheetKt45(el);W.r=(el.textContent.match(/plek (\d+) van (\d+)/)||[]).slice(1).join('/');W.h.push(KT().k.map(k=>k.st[0]).join(''))},
  check:async()=>({ok:!!W.r&&(W.q.k45_eis||0)>=1,msg:`eisen ${W.q.k45_eis||0}, aanslagen ${W.q.k45_aanslag||0}, verraad ${W.q.k45_verraad||0}; plek ${W.r}; standen per jaar ${W.h.join(' ')}${S.alive?'':', gestorven door '+S.cause}`})},
];
