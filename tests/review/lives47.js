// Fase 47, politiek en macht: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives47.js
const BASE=`window.W={q:{},h:[]};S.settings.mg=0;const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  window.TOP=()=>{CR().rep=900;S.crim.dirty=5e8;S.crim.org41={n:'De Firma',em:'🦈',lvl:4,y0:year()-15,om:0,kl:{},ly:year()-5};S.crim.org=null;ens42();S.crim.kt45=null;S.crim.net38=[];for(const c of ['A','B']){const a=mkAr42('stad','Stad '+c,'🏙️',{cc:S.p.country,kl:150,gr:70,pol:50});AR42().push(a);const l=newMem42('straat','lt',a.id);a.lt=l.id;g29p(l).loy=90}};
  window.ADDN47=k=>{const q=mkPerson('x','m',S.m-50*12);NET38().push({k,id:q.id,first:q.first,last:q.last,g:'m',y:year(),loy:80})};
  window.NETROW=async(re)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');document.body.appendChild(el);sheetNet38(el);const b=[...el.querySelectorAll('.mrow')].find(x=>re.test(x.textContent)&&!x.disabled);el.remove();if(!b)return false;b.click();await sl(40);try{closeModal()}catch(e){}Q.length=0;return true};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Macht kopen (NL): elk jaar iemand hoog in je netwerk erbij',cc:'NL',start:50,years:8,nlog:4,setup:SETUP("if(S.job)S.job=null;TOP();S.crim.ot44=null;ot44New();"),
  year:async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));if(inJail())return;S.crim.dirty=Math.max(S.crim.dirty,1e8);S.acts.nw38=0;recruitMenu38();await sl(30);const b=[...document.querySelectorAll('#mch button')].find(x=>!x.disabled&&/burgemeester|korpschef|havenbaas|Hoge Raad|minister/.test(x.textContent));if(b){b.click();await sl(40)}try{closeModal()}catch(e){}Q.length=0;W.max=Math.max(W.max||0,macht47());W.h.push(ageY()+':'+macht47()+'/druk'+druk44())},
  check:async()=>({ok:W.max>=3,msg:`macht tot ${W.max} van 5 (nu ${macht47()}); verloop ${W.h.join(' ')}; schandalen ${W.q.p47_schandaal||0}`})},
 {name:'Wetten veranderen (BE): met een minister wiet legaal maken en straffen verzachten',cc:'BE',start:50,years:8,nlog:4,setup:SETUP("if(S.job)S.job=null;TOP();ADDN47('minister');"),
  year:async()=>{if(inJail())return;S.crim.dirty=Math.max(S.crim.dirty,1e8);if(!hasNet('minister'))ADDN47('minister');if(law('wiet')!==1)await NETROW(/Wiet legaal maken/);else await NETROW(/Straffen verzachten/);W.h.push(ageY()+':wiet'+law('wiet')+'/straf'+law('straf'))},
  check:async()=>({ok:law('wiet')===1,msg:`verloop ${W.h.join(' ')}; schandalen ${W.q.p47_schandaal||0}`})},
 {name:'Schandalen (UK): met veel hoge contacten komt er vroeg of laat iets uit',cc:'UK',start:50,years:10,nlog:4,setup:SETUP("if(S.job)S.job=null;TOP();for(const k of ['burgemeester','korpschef','havenbaas','hoogrechter','minister'])ADDN47(k);"),
  year:async()=>{if(inJail())return;S.crim.dirty=Math.max(S.crim.dirty,1e8);W.h.push(ageY()+':'+macht47())},
  check:async()=>({ok:(W.q.p47_schandaal||0)+(W.q.c38_onderzoek||0)>=1,msg:`schandalen in de pers ${W.q.p47_schandaal||0}, onderzoeken naar je contacten ${W.q.c38_onderzoek||0}; macht per jaar ${W.h.join(' ')}; weg ${NET38().filter(x=>x.out).map(x=>x.k+' ('+x.out+')').join(', ')}`})},
 {name:'Het onderzoek stoppen (US): een minister zet het opsporingsteam terug',cc:'US',start:50,years:7,nlog:4,setup:SETUP("if(S.job)S.job=null;TOP();ADDN47('minister');S.crim.ot44=null;ot44New();OT().st=4;OT().pts=10;"),
  year:async()=>{if(inJail()){W.j=1;return}S.crim.dirty=Math.max(S.crim.dirty,1e8);if(!hasNet('minister'))ADDN47('minister');const o=OT();const s0=o&&o.st;if(await NETROW(/Een onderzoek naar jou stoppen/)){W.t=(W.t||0)+1;if(OT()&&OT().st<s0)W.ok=1}W.h.push(ageY()+':'+(OT()?OT().st:'-'))},
  check:async()=>({ok:(W.t||0)>=1,msg:`${W.t||0} pogingen, ${W.ok?'gelukt':'niet gelukt'}; team per jaar ${W.h.join(' ')}`})},
 {name:'Geen geld meer (DE): je hoge contacten stoppen als je ze niet kunt betalen',cc:'DE',start:50,years:4,nlog:3,setup:SETUP("if(S.job)S.job=null;TOP();for(const k of ['burgemeester','korpschef','minister'])ADDN47(k);S.crim.dirty=0;S.money=0;"),
  year:async()=>{if(inJail())return;S.crim.dirty=0;S.money=0;W.h.push(ageY()+':'+macht47())},
  check:async()=>({ok:macht47()===0,msg:`macht per jaar ${W.h.join(' ')}; gestopt ${NET38().filter(x=>x.out==='gestopt').length}`})},
];
