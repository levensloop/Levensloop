// Fase 56, politiek 2.0: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives56.js
const BASE=`window.W={q:{},h:[],t:[]};S.settings.mg=0;const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  window.PR56=async re=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');document.body.appendChild(el);sheetPol(el);const bs=[...el.querySelectorAll('.mrow')].filter(x=>re.test(x.textContent)&&!x.disabled&&!x.classList.contains('dis'));el.remove();for(const b of bs.slice(0,1)){b.click();await sl(30);await AUTO(4000);try{closeModal()}catch(e){}}return bs.length};
  window.PLAY56=async()=>{const P=S.pol;if(!P)return;if(ageY()>=18){if(['lid','raad','weth'].includes(P.lvl))P.cand.gr=1;if(P.oy>=1||P.steun>=50)P.cand.tk=1}
    await PR56(/Ledenvergadering/);await PR56(/Netwerken/);await PR56(/Flyeren/);await PR56(/Interview geven/);await PR56(/Lijsttrekker worden/);await PR56(/debat/);if(isPres()){await PR56(/Partijbijeenkomst/);await PR56(/Kandidaat stellen/)}};
  window.SH56=()=>{const P=S.pol;return P?ageY()+':'+polT(P.lvl)+(P.lead?'★':'')+' s'+Math.round(P.steun)+' p'+Math.round(P.pop):ageY()+':-'};
  window.TRACK56=()=>{const P=S.pol;if(P&&!W.t.includes(P.lvl))W.t.push(P.lvl)};`;
const SETUP=(x='')=>`async()=>{${BASE};${x}}`;
module.exports=[
 {name:'Ambitieus (NL): op je 18e lid, elk jaar campagne en de partij in; volgt de weg naar de top',cc:'NL',start:18,years:42,nlog:3,setup:SETUP("S.st.smarts=80;S.sk.sociaal=60;S.pol=mkPol(ptys()[0].id);"),
  year:async()=>{await PLAY56();TRACK56();if(ageY()%4===0)W.h.push(SH56())},
  check:async()=>{const P=S.pol;const hi=Math.max(...W.t.map(l=>(POLO[l]||{r:0}).r));return {ok:hi>=3,msg:`${W.h.join(' · ')}; functies ${W.t.map(l=>polT(l)).join(' → ')}; aan de top ${P.top56||0} jaar, wetten ${P.laws||0}${S.hist56?', 📜 geschiedenisboeken':''}; rivaal ${rv56()?rvN56(rv56())+(rv56().al56?' (bondgenoot)':''):'geen'}, Messen geslepen ${W.q.pol_rivaalaanval||0}, leiderschapsstrijd ${W.q.p56_leider||0}`}}},
 {name:'Amerikaan (US): presidentieel stelsel, dezelfde ladder met staat en gouverneur',cc:'US',start:22,years:35,nlog:3,setup:SETUP("S.st.smarts=75;S.pol=mkPol(ptys()[0].id);"),
  year:async()=>{await PLAY56();TRACK56();if(ageY()%5===0)W.h.push(SH56())},
  check:async()=>{const el=document.createElement('div');sheetLad56(el);const ok=/Gouverneur|De ladder/.test(el.textContent);return {ok,msg:`${W.h.join(' · ')}; functies ${W.t.map(l=>polT(l)).join(' → ')}; ladder ${ok}`}}},
 {name:'Eigen partij (DE): begint een eigen partij, geen rivaal binnen de partij',cc:'DE',start:30,years:25,nlog:3,setup:SETUP("S.money=100000;foundParty();await AUTO(5000);try{closeModal()}catch(e){};W.own=S.pol&&S.pol.party;"),
  year:async()=>{await PLAY56();TRACK56();if(ageY()%5===0)W.h.push(SH56())},
  check:async()=>({ok:W.own==='own'&&!(W.q.p56_leider),msg:`partij ${W.own}; ${W.h.join(' · ')}; functies ${W.t.map(l=>polT(l)).join(' → ')}; leiderschapsstrijd ${W.q.p56_leider||0}`})},
 {name:'Kamerlid met een rivaal (UK): lang in het parlement, de rivaal blijft komen',cc:'UK',start:35,years:20,nlog:3,setup:SETUP("S.st.smarts=70;S.pol=mkPol(ptys()[0].id);S.pol.lvl='kamer';S.pol.oy=3;S.pol.steun=55;S.pol.pop=45;"),
  year:async()=>{await PLAY56();TRACK56();const R=rvOn56()&&rv56();W.h.push(ageY()+(R?(R.al56?'🤝':'🦊'+Math.round(R.s56)):'·')+'/'+Math.round(S.pol?S.pol.steun:0)+(S.pol&&S.pol.lead?'★':''))},
  check:async()=>({ok:W.h.some(x=>/🦊|🤝/.test(x)),msg:`per jaar ${W.h.join(' ')}; Messen geslepen ${W.q.pol_rivaalaanval||0}, leiderschapsstrijd ${W.q.p56_leider||0}`})},
 {name:'Oud leven (NL): al premier van vóór deze versie, telt vanaf nu de jaren aan de top',cc:'NL',start:50,years:12,nlog:3,setup:SETUP("S.pol=mkPol(ptys()[0].id);S.pol.lvl='mp';S.pol.lead=1;S.pol.oy=10;S.pol.steun=80;S.pol.pop=70;S.pol.laws=3;delete S.pol.top56;"),
  year:async()=>{await PLAY56();W.h.push(SH56())},
  check:async()=>({ok:(S.pol.top56||0)>=1||W.t.length>0,msg:`${W.h.join(' · ')}; jaren aan de top ${S.pol.top56||0}${S.hist56?', 📜 geschiedenisboeken in '+S.hist56.y:''}`})},
];
