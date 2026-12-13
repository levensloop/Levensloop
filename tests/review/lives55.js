// Fase 55, bedrijf 2.0: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives55.js
const BASE=`window.W={q:{},h:[]};S.settings.mg=0;{const ch=EV.s_bizcash.ch;EV.s_bizcash.ch=[ch[0],ch[1],[ch[2][0],ch[2][1],c=>!ch[0][2](c)&&!ch[1][2](c)]]}const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  window.MK55=(k,cash)=>{const T=BIZ[k];const b={id:uid(),type:k,name:'Test '+T.t,buy:T.start,eq:100,demand:T.rev0,rev:0,staff:0,rep:50,age:0,cash:cash||T.start,value:T.start*.6,profit:0,mkt:0,loc:1,locs:[S.p.city||'Utrecht'],emp:[],sal:0,lo:[year()],v2:1};bizAddStaff(b,T.s0||0);S.biz.push(b);S.flags.ondernemer=1;return b};
  window.BZ55=async(b,re)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));if(!S.biz.includes(b))return 0;const el=document.createElement('div');document.body.appendChild(el);sheetBiz(el,b);const r=[...el.querySelectorAll('.mrow')].find(x=>re.test(x.textContent)&&!x.disabled&&!x.classList.contains('dis'));el.remove();if(!r)return 0;r.click();await sl(30);for(let i=0;i<3;i++){const bt=[...document.querySelectorAll('#mch button')];const go=bt.find(x=>/Doen|Vernieuw|Ja|Betalen|Start|OK/i.test(x.textContent)&&!x.disabled);if(!go)break;go.click();await sl(30)}await AUTO(3000);try{closeModal()}catch(e){}return 1};
  window.RUN55=async b=>{if(!S.biz.includes(b)||!isCeo(b))return;await BZ55(b,/Zelf hard werken/);await BZ55(b,/Marketingcampagne/);if((b.age%4===3)||S.log.slice(-15).some(l=>/verouderd/.test(l.t)))await BZ55(b,/Vernieuwen/)};
  window.GROW55=async(b,pct)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));await RUN55(b);if(!S.biz.includes(b)||!isCeo(b))return;
    if(S.log.slice(-6).some(l=>/neem personeel aan/.test(l.t)))bizAddStaff(b,Math.max(1,Math.round((b.staff||1)*.15)));
    if((b.profit||0)>0&&b.rep>=55&&b.age>=1){const half={...b,cash:b.cash*.9};const n=locMaxAff(half,Math.max(1,Math.round(b.loc*(pct||.3))));if(n>0){try{openLocs(b,n,locPlan(b,'B'))}catch(e){}await sl(20);await AUTO(3000);try{closeModal()}catch(e){}}}};
  window.SH55=b=>b&&S.biz.includes(b)?ageY()+':'+ST55[b.st55||0][0]+'('+b.loc+','+fmt(b.rev||0)+','+Math.round(b.rep)+'%)':(W.gone?ageY()+':weg':(W.gone=1,ageY()+':weg ['+S.log.filter(l=>new RegExp(b.name+'|failliet|verkoop|verkocht','i').test(l.t)).slice(-2).map(l=>l.t).join(' / ')+']'));`;
const SETUP=(x='')=>`async()=>{${BASE};${x}}`;
module.exports=[
 {name:'Bakker (NL): begint klein en opent vestigingen zodra de zaak vol zit',cc:'NL',start:26,years:30,nlog:3,setup:SETUP("S.money=50000;W.b=MK55('bakkerij',300000);"),
  year:async()=>{await GROW55(W.b,.4);if(ageY()%4===0)W.h.push(SH55(W.b))},
  check:async()=>{const b=W.b;const st=b&&S.biz.includes(b)?b.st55||0:-1;return {ok:st>=1||!S.biz.includes(b),msg:`${W.h.join(' · ')}; trede ${st>=0?ST55[st][0]:'verkocht/weg'}; overnamebod ${W.q.bz_bod||0}, ophef ${W.q.bz_schandaal||0}, staking ${W.q.bz_staking||0}, vijandig ${W.q.b55_vijandig||0}`}}},
 {name:'Webshop (US): online naar steeds meer landen, kans op een datalek',cc:'US',start:24,years:28,nlog:3,setup:SETUP("S.money=20000;W.b=MK55('webshop',400000);"),
  year:async()=>{await GROW55(W.b,.5);if(ageY()%4===0)W.h.push(SH55(W.b))},
  check:async()=>{const b=W.b;return {ok:!S.biz.includes(b)||(b.st55||0)>=1,msg:`${W.h.join(' · ')}; datalekken ${W.q.b55_lek||0}, activist ${W.q.b55_activist||0}`}}},
 {name:'Beursgang (UK): groot softwarebedrijf naar de beurs en aandelen verkopen tot onder 50%',cc:'UK',start:35,years:20,nlog:3,setup:SETUP("S.money=1e6;W.b=MK55('saas',5e6);W.b.age=6;W.b.rev=3e7;W.b.value=2.5e8;W.b.loc=8;W.b.rep=78;W.b.st55=3;W.b.demand=3e7;"),
  year:async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const b=W.b;if(S.biz.includes(b)&&!b.pub&&b.value>=20e6&&b.age>=5&&b.eq>=40){ipo(b);await sl(20);const g=[...document.querySelectorAll('#mch button')].find(x=>/beurs|Ja|Doen/i.test(x.textContent));if(g)g.click();await sl(20);await AUTO(3000);try{closeModal()}catch(e){}}
    if(S.biz.includes(b)&&b.pub&&b.eq>45){b.eq=Math.max(35,b.eq-8);cash(Math.round(b.value*.08))}await GROW55(b,.3);if(ageY()%3===0)W.h.push(SH55(b)+(b.pub?' beurs '+Math.round(b.eq)+'%':'')+(isCeo(b)?'':' (geen directeur)'))},
  check:async()=>({ok:!!W.b.pub||!S.biz.includes(W.b),msg:`${W.h.join(' · ')}; vijandige overnames ${W.q.b55_vijandig||0}, activist ${W.q.b55_activist||0}, weggestemd ${W.q.bz_ceo||0}`})},
 {name:'Grote ambitie (DE): erfgenaam met 30 miljoen bouwt een softwarebedrijf zo groot mogelijk; halverwege wordt het een oud leven zonder ladder',cc:'DE',start:28,years:34,nlog:3,setup:SETUP("S.money=1e6;W.b=MK55('saas',3e7);"),
  year:async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const b=W.b;await GROW55(b,.6);
    if(S.biz.includes(b)&&!b.pub&&b.value>=20e6&&b.age>=5&&b.eq>=40){ipo(b);await sl(20);const g=[...document.querySelectorAll('#mch button')].find(x=>/beurs|Ja|Doen/i.test(x.textContent));if(g)g.click();await sl(20);await AUTO(3000);try{closeModal()}catch(e){}}
    if(ageY()===45&&S.biz.includes(b)){W.old=b.st55||0;delete b.st55;W.y0=ageY()}if(W.y0&&S.biz.includes(b)&&ageY()<=W.y0+6)W.cl=(W.cl||'')+(b.st55||0);
    if(ageY()%3===0)W.h.push(SH55(b))},
  check:async()=>{const b=W.b;const steps=(W.cl||'').split('').map(Number);const one=steps.every((x,i)=>i===0||x-steps[i-1]<=1);return {ok:one,msg:`${W.h.join(' · ')}; oud leven: trede was ${W.old}, daarna per jaar ${W.cl||'-'} (één stap per jaar ${one}); einddoel ${S.biz55?'wereldmerk':'nee'}; vijandig ${W.q.b55_vijandig||0}, lek ${W.q.b55_lek||0}, activist ${W.q.b55_activist||0}`}}},
 {name:'Kleine zelfstandige (BE): schoonmaakbedrijf dat klein blijft, geen gedoe van grote bedrijven',cc:'BE',start:30,years:25,nlog:3,setup:SETUP("S.money=30000;W.b=MK55('schoonmaak',60000);"),
  year:async()=>{if(ageY()%5===0)W.h.push(SH55(W.b))},
  check:async()=>{const n55=Object.keys(W.q).filter(k=>/^b55_/.test(k)).reduce((s,k)=>s+W.q[k],0);return {ok:n55===0,msg:`${W.h.join(' · ')}; pop-ups van grote bedrijven ${n55}`}}},
];
