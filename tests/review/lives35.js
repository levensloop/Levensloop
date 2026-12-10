// Fase 35, juridisch en per land: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives35.js
const BASE=`window.W={q:{},inJ:0};const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};S.settings.mg=0;
  window.CLK=async(build,re)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');build(el);const b=[...el.querySelectorAll('.mrow')].find(x=>re.test(x.textContent));if(!b||b.disabled)return false;b.click();await sl(40);return true};
  window.PICK=async re=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));await sl(20);const b=[...document.querySelectorAll('#mch button')].find(x=>re.test(x.textContent)&&!x.disabled);if(b){b.click();await sl(40)}try{closeModal()}catch(e){}return !!b};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Dodencel zonder verzet (US): geen beroep, wachten op de datum',cc:'US',start:30,years:22,nlog:5,setup:SETUP("Q.length=0;const c={w:'moord op Rick',m:240,ds35:1};W.eis=/doodstraf/.test(EV.s_trial.x(c));jail(240,'moord op Rick');Q.length=0;W.dr=!!(S.crim.jail&&S.crim.jail.ds35);"),
  year:async(y,log)=>{const J=S.crim.jail;if(J&&J.ds35){W.inJ++;W.yrs=J.ds35.yrs}else if(J&&J.life35)W.life=1},
  check:async()=>({ok:W.eis&&W.dr&&(!S.alive&&S.cause==='doodstraf'||W.life||(W.q.j35_datum||0)>=1),msg:`eis ${W.eis}, dodencel ${W.dr}, ${W.yrs} jaar in de dodencel, datum ${W.q.j35_datum||0}×, laatste dag ${W.q.j35_laatste||0}×, ${S.alive?(W.life?'omgezet in levenslang':'leeft nog'):'overleden: '+S.cause+' op '+S.died}`})},
 {name:'Vechten voor je leven (US): elk jaar beroep met topadvocaat, journalist, nieuw bewijs, gratie',cc:'US',start:28,years:20,nlog:5,setup:SETUP("Q.length=0;S.crim.ds35w='moord op Tony';jail(240,'moord op Tony');Q.length=0;S.money=2e6;W.dr=!!S.crim.jail.ds35;"),
  year:async(y,log)=>{const J=S.crim.jail;if(!J||!J.ds35){if(J&&J.life35)W.life=1;if(!J&&S.alive)W.vrij=1;return}W.inJ++;S.money=Math.max(S.money,2e5);
    for(const re of [/journalist/,/Nieuw bewijs/,/Gratie/]){if(await CLK(drowMenu35,re))W.used=(W.used||0)+1;try{closeModal()}catch(e){}}
    if(S.crim.jail&&S.crim.jail.ds35&&await CLK(drowMenu35,/In beroep/)){await PICK(/Topadvocaat/);W.ber=(W.ber||0)+1}},
  check:async()=>({ok:W.dr&&W.ber>=1&&(W.used||0)>=2,msg:`beroepen ${W.ber||0}, andere acties ${W.used||0}, uitkomst: ${W.vrij?'vrij':W.life?'levenslang':!S.alive?'uitgevoerd ('+S.cause+')':'nog in de dodencel'}, publiciteit ${S.crim.jail&&S.crim.jail.ds35?S.crim.jail.ds35.pub:'-'}`})},
 {name:'Braziliaanse gevangenis (BR): keihard, ziekenboeg, geen verlof of enkelband',cc:'BR',start:26,years:6,nlog:6,setup:SETUP("Q.length=0;jail(84,'drugshandel');W.name=S.crim.jail.name;"),
  year:async(y,log)=>{const J=S.crim.jail;if(!J)return;W.inJ++;const el=document.createElement('div');sheetJur(el);const t=el.textContent;if(/Enkelband aanvragen|Verlof aanvragen/.test(t))W.bad=1;if(/sfeer: keihard/.test(t))W.card=1;W.hMin=Math.min(W.hMin??100,S.st.health);W.zb=(W.zb||0)+S.log.filter(e=>e.a===ageY()-1&&/ziekenboeg|virus|bedden|eten is slecht/.test(e.t)).length},
  check:async()=>({ok:W.card&&!W.bad&&(W.zb||0)>=1&&/Papuda|Bangu|Presídio|Mossoró|Colônia/.test(W.name),msg:`${W.name}, kaart ${!!W.card}, verlof/enkelband zichtbaar ${!!W.bad}, harde jaren ${W.zb||0}, laagste gezondheid ${W.hMin}, ${S.alive?'leeft':'overleden'}`})},
 {name:'Juridische route (NL): hoger beroep, cassatie, aan het eind een enkelband',cc:'NL',start:32,years:7,nlog:6,setup:SETUP("Q.length=0;jail(54,'witwassen');S.money=2e5;const J=S.crim.jail;W.total=J.total;"),
  year:async(y,log)=>{const J=S.crim.jail;if(!J){if(S.crim.post&&S.crim.post.band)W.eb=1;W.out=W.out||ageY();return}W.inJ++;J.gb=Math.max(J.gb,75);S.money=Math.max(S.money,1e5);
    if(await CLK(sheetJur,/^.*(Hoger beroep|Cassatie)/)){await PICK(/Goede advocaat/);W.ber=(W.ber||0)+1}
    if(S.crim.jail&&await CLK(sheetJur,/Enkelband aanvragen/)){try{closeModal()}catch(e){}if(!inJail())W.eb=1}},
  check:async()=>({ok:(W.ber||0)>=1&&(W.ber||0)<=2&&(W.out||inJail()),msg:`beroepen ${W.ber||0} (max 2), straf ${Math.round(W.total/12*10)/10} jaar, vrij op ${W.out||'-'} (vast op 32), enkelband ${!!W.eb}, korting ${JSON.stringify((S.crim.jail&&S.crim.jail.kort||[]).slice(-2))}`})},
 {name:'Moord in Duitsland (DE): geen doodstraf, lange straf in een Duitse JVA',cc:'DE',start:40,years:4,nlog:4,setup:SETUP("Q.length=0;const c={w:'moord op Klaus',m:200};W.x=EV.s_trial.x(c);jail(200,'moord op Klaus');Q.length=0;W.name=S.crim.jail.name;W.ds=!!S.crim.jail.ds35;"),
  year:async(y,log)=>{if(inJail())W.inJ++;render();W.dash=W.dash||/sfeer rustig/.test($('#jdash').textContent)},
  check:async()=>({ok:!W.ds&&!/doodstraf/.test(W.x)&&/^JVA/.test(W.name)&&W.inJ>=3&&W.dash,msg:`${W.name}, doodstraf ${W.ds}, eis: "${W.x.slice(-60)}", dashboard ${!!W.dash}`})},
];
