// Fase 57, gezin en nalatenschap: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives57.js
const BASE=`window.W={q:{},h:[]};S.settings.mg=0;const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  window.KID57=(nm,g,a,o)=>{const p=mkPerson('kind',g,S.m-a*12,Object.assign({rel:60},o||{}));p.first=nm;S.rel.push(p);return p};
  window.TIME57=async k=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));if(!k.alive)return;try{doAct('Samen',()=>{k.rel=clamp((k.rel??50)+6);return 'Een middag samen.'});await sl(20);closeModal()}catch(e){}};
  window.KS57=k=>k.first+'('+pAge(k)+'): '+(k.o57?k.o57+(k.kt?'/'+k.kt:'')+(k.study?' 🎓':'')+(k.tr57?' ⚠️':''):'d'+Math.round(k.disc??50)+' z'+zv57(k))+(k.ed57?'':'')+' · '+((k.lf&&k.lf.ed)||'')+(k.job?' '+k.job:'');`;
const SETUP=(x='')=>`async()=>{${BASE};${x}}`;
module.exports=[
 {name:'Strenge, betrokken ouder (NL): twee kinderen met huisregels streng, clubs en elk jaar tijd samen',cc:'NL',start:32,years:22,nlog:3,setup:SETUP("S.money=80000;W.k=[KID57('Daan','m',4),KID57('Lotte','v',2)];W.k.forEach(k=>{k.hr='streng';k.club='muziek'});"),
  year:async()=>{for(const k of W.k)await TIME57(k)},
  check:async()=>({ok:W.k.every(k=>!!k.o57)&&W.k.some(k=>zv57(k)>=55),msg:W.k.map(KS57).join(' | ')+`; momenten op 18: ${W.q.g57_18||0}, problemen ${W.q.g57_zorg||0}`})},
 {name:'Vrije, afwezige ouder (UK): huisregels vrij, geen clubs, nooit tijd samen',cc:'UK',start:30,years:30,nlog:3,setup:SETUP("S.money=30000;W.k=[KID57('Jack','m',5,{rel:35}),KID57('Amy','v',3,{rel:35})];W.k.forEach(k=>{k.hr='vrij';k.disc=40});"),
  year:async()=>{S.st.health=Math.max(S.st.health,80);for(const k of W.k)k.rel=clamp((k.rel??50)-2)},
  check:async()=>({ok:W.k.every(k=>!!k.o57)&&W.k.some(k=>zv57(k)<50),msg:W.k.map(KS57).join(' | ')+`; problemen als volwassene ${W.q.g57_zorg||0}`})},
 {name:'Familiebedrijf (DE): bakker haalt zijn dochter in de zaak, sterft, je speelt verder als haar',cc:'DE',start:50,years:14,nlog:3,setup:SETUP("S.money=100000;const T=BIZ.bakkerij;W.b={id:uid(),type:'bakkerij',name:'Bäckerei Test',buy:1e5,eq:100,demand:T.rev0,rev:3e5,staff:0,rep:65,age:15,cash:3e5,value:3e5,profit:0,mkt:0,loc:1,locs:['Berlin'],emp:[],sal:0,lo:[year()-15],v2:1};bizAddStaff(W.b,2);S.biz.push(W.b);W.k=KID57('Mia','v',20,{rel:80});"),
  year:async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));S.st.health=Math.max(S.st.health,80);if(!W.k.fb57&&!W.done){const el=document.createElement('div');document.body.appendChild(el);sheetBiz(el,W.b);const r=[...el.querySelectorAll('.mrow')].find(x=>/in de zaak halen/.test(x.textContent));el.remove();if(r){r.click();await sl(30);await AUTO(2000);try{closeModal()}catch(e){}}}
    if(!W.done&&ageY()>=54&&W.k.fx57>=3){W.done=1;W.fx=W.k.fx57;closeModal();die('een hartaanval');await sl(60);closeModal();inherit(W.k.id);await sl(60);closeModal();W.now=S.p.first+' '+ageY();W.zk=S.sk.zaken;W.g=(S.biz[0]||{}).g57}},
  check:async()=>({ok:W.done&&W.g===2&&W.zk>=25,msg:`dochter in de zaak ${W.fx||0} jaar, verder als ${W.now}, zakeninstinct ${W.zk}, bedrijf nu ${W.g}e generatie; logboek: ${S.log.filter(l=>/door en door/.test(l.t)).map(l=>l.t).join(' ')}`})},
 {name:'Oud leven (NL): volwassen kinderen van vóór deze versie, geen pop-ups achteraf',cc:'NL',start:60,years:10,nlog:3,setup:SETUP("W.k=[KID57('Bas','m',30),KID57('Eva','v',27)];S.gens=[{name:'Opa Test',by:1900,age:80,score:72},{name:'Oma Test',by:1930,age:81,score:66}];"),
  year:async()=>{},
  check:async()=>{const el=document.createElement('div');sheetTree(el);const t=el.textContent;return {ok:!(W.q.g57_18||0)&&/gerespecteerde familie/.test(t),msg:`momenten op 18 achteraf ${W.q.g57_18||0}; stamboom: ${/gerespecteerde familie/.test(t)?'gerespecteerde familie':t.slice(0,80)}`}}},
 {name:'Groot gezin (BE): vijf kinderen kort na elkaar, hooguit één groot moment per jaar',cc:'BE',start:34,years:18,nlog:3,setup:SETUP("S.money=60000;W.k=['Lucas','Emma','Noah','Olivia','Louis'].map((n,i)=>KID57(n,i%2?'v':'m',12-i));"),
  year:async()=>{W.h.push(ageY()+':'+Object.keys(W.q).filter(k=>/^g57_18|^f9_/.test(k)).reduce((s,k)=>s+W.q[k],0))},
  check:async()=>{let max=0,prev=0;for(const x of W.h){const n=+x.split(':')[1];max=Math.max(max,n-prev);prev=n}return {ok:W.k.every(k=>!!k.o57)&&max<=1,msg:W.k.map(KS57).join(' | ')+`; grote familiemomenten per jaar hooguit ${max}`}}},
];
