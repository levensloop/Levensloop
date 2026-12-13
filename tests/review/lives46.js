// Fase 46, verraad van binnenuit: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives46.js
const BASE=`window.W={q:{},h:[]};S.settings.mg=0;const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  window.ORG46=(n)=>{CR().rep=800;S.crim.dirty=2e8;S.crim.org41={n:'De Firma',em:'🦈',lvl:3,y0:year()-15,om:0,kl:{},ly:year()-5};S.crim.org=null;ens42();S.crim.kt45=null;S.crim.ot44={st:-1,cool:year()+50};W.L=[];
    for(let i=0;i<n;i++){const a=mkAr42('stad','Stad '+(i+1),'🏙️',{cc:S.p.country,kl:160,gr:75});AR42().push(a);const l=newMem42('straat','lt',a.id);a.lt=l.id;W.L.push(l.id);for(let j=0;j<5;j++)newMem42('straat','dealer',a.id)}};
  window.ROWM=async(re)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');document.body.appendChild(el);sheetMen41(el);const b=[...el.querySelectorAll('.mrow')].find(x=>re.test(x.textContent)&&!x.disabled);el.remove();if(!b)return false;b.click();await sl(30);for(let i=0;i<3;i++){const m=document.querySelector('#modal');if(m.hidden)break;const c=m.querySelector('#mch button');if(c)c.click();await sl(30)}try{closeModal()}catch(e){}Q.length=0;return true};
  window.AMB=()=>LD42().filter(e=>rol42(e)==='lt').map(e=>amb46(e)).join('/');`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Verwaarloosde luitenants (NL): lage trouw en oorlog, dan komt er een greep naar de macht',cc:'NL',start:45,years:10,nlog:4,setup:SETUP("if(S.job)S.job=null;ORG46(3);for(const e of LD42())g29p(e.p).loy=35;KT().k[0].st='oorlog';"),
  year:async()=>{if(inJail())return;S.crim.dirty=Math.max(S.crim.dirty,1e7);for(const e of LD42())g29p(e.p).loy=Math.min(g29p(e.p).loy,40);W.h.push(ageY()+':'+AMB())},
  check:async()=>({ok:(W.q.v46_greep||0)+S.log.filter(x=>/grijpt de macht/.test(x.t)).length>=1,msg:`grepen naar de macht ${W.q.v46_greep||0} als keuze, ${S.log.filter(x=>/grijpt de macht/.test(x.t)).length} terwijl je vastzat; ambitie per jaar ${W.h.join(' ')}; gebieden nu ${AR42().length}`})},
 {name:'Een goede baas (UK): elk jaar een bonus en een feest, de ambitie blijft laag',cc:'UK',start:45,years:8,nlog:4,setup:SETUP("if(S.job)S.job=null;ORG46(3);"),
  year:async()=>{if(inJail())return;S.crim.dirty=Math.max(S.crim.dirty,1e8);await ROWM(/bonus voor iedereen/);await ROWM(/groot feest/);W.h.push(ageY()+':'+AMB())},
  check:async()=>({ok:!(W.q.v46_greep>0),msg:`grepen ${W.q.v46_greep||0}; ambitie per jaar ${W.h.join(' ')}`})},
 {name:'Vast met een trouwe rechterhand (DE): grepen worden tegengehouden en de gebieden draaien door',cc:'DE',start:45,years:7,nlog:4,setup:SETUP("if(S.job)S.job=null;ORG46(3);const r=newMem42('straat','spierballen');g29p(r).loy=95;ORG().rh=r.id;for(const id of W.L){ld42(id).m.amb=85}Q.length=0;jail(72,'test');Q.length=0;"),
  year:async()=>{if(!inJail())return;const r=RH46();if(r)g29p(r.p).loy=95;W.ar=AR42().length;W.inc=Math.max(W.inc||0,ORG().ar42||0);W.h.push(ageY()+':'+AMB())},
  check:async()=>({ok:W.ar===3,msg:`gebieden in de cel ${W.ar}, opbrengst tot ${fmt(W.inc||0)}; ambitie ${W.h.join(' ')}; ${S.log.filter(x=>/hield hem tegen/.test(x.t)).length} keer tegengehouden`})},
 {name:'Vast zonder rechterhand (US): een luitenant neemt gebieden mee',cc:'US',start:45,years:7,nlog:4,setup:SETUP("if(S.job)S.job=null;ORG46(4);for(const id of W.L){ld42(id).m.amb=85}Q.length=0;jail(72,'test');Q.length=0;"),
  year:async()=>{if(!inJail())return;W.h.push(ageY()+':'+AR42().length)},
  check:async()=>({ok:AR42().length<4,msg:`gebieden per jaar ${W.h.join(' ')}; ${S.log.filter(x=>/grijpt de macht/.test(x.t)).map(x=>x.t.slice(0,60)).join(' | ')}`})},
 {name:'Een partner (MX): delen met een ambitieuze luitenant, en later opzeggen',cc:'MX',start:45,years:6,nlog:4,setup:SETUP("if(S.job)S.job=null;ORG46(2);const e=ld42(W.L[0]);ORG().deel46={id:e.p.id,pct:.1};"),
  year:async()=>{if(inJail())return;S.crim.dirty=Math.max(S.crim.dirty,1e8);W.y=(W.y||0)+1;if(W.y===4&&ORG().deel46){const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');document.body.appendChild(el);sheetMen41(el);const b=[...el.querySelectorAll('.mrow')].find(x=>/Partner:/.test(x.textContent));el.remove();if(b){b.click();await sl(30);const c=[...document.querySelectorAll('#mch button')].find(x=>/Opzeggen/.test(x.textContent));if(c)c.click();await sl(30);try{closeModal()}catch(e){}W.stop=1}}},
  check:async()=>{const n=S.log.filter(x=>/krijgt (zijn|haar) deel/.test(x.t)).length;const e=ld42(W.L[0]);return {ok:n>=2&&W.stop&&!ORG().deel46,msg:`${n} keer zijn deel betaald, opgezegd ${!!W.stop}; zijn ambitie nu ${e?amb46(e)+'%':'weg'}; grepen ${W.q.v46_greep||0}`}}},
];
