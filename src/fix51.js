/* ================= FASE 51: eerst repareren (verbeterplan 8, 13 dec) =================
   Uit de grote test van 13 dec:
   51.1 studeren zonder geld liep vast (zelf betalen → rood → schuldeisers → failliet tijdens geneeskunde). Nu: kun je je
        collegegeld niet meer betalen, dan komt er een keuze (studielening, ouders, bijbaan, stoppen) en geen schuldeisers;
        de knop Zelf betalen waarschuwt vooraf.
   51.2 eeuwig gratis bij je ouders: vanaf 18 met een eigen inkomen betaal je kostgeld (S.home.k==='ouders'); vanaf 24 vragen
        je ouders af en toe of je op jezelf gaat (f51_ouders, S.flags.uit51 = jaar van de laatste vraag, S.flags.kg51 = factor);
        zijn je ouders er niet meer, dan betaal je de vaste lasten van het huis zelf.
   51.3 ontslag zonder waarschuwing: engine.js waarschuwt eerst (S.job.warn51, f51_warn); pas het jaar erna kan het ontslag komen.
   51.4 Activiteiten opgeruimd: gokken in één rij, misdaad in één rij zolang je niet in de misdaad zit, witwassen alleen
        met zwart geld, rijen die pas over meer dan twee jaar kunnen weg. */

// ---------- 51.1 studeren ----------
const stud51=()=>S.edu&&S.edu.cur&&S.edu.cur.fund==='zelf';
E('f51_studie',{sys:1,need:()=>stud51()&&S.money<0,t:'Collegegeld',x:()=>`Je kunt ${S.edu.cur.name} niet meer zelf betalen. Je staat ${fmt(-S.money)} rood en het collegegeld is ${fmt(S.edu.cur.fee)} per jaar. Hoe los je het op?`,ch:[
 ['🎓 Een studielening',()=>{const c=S.edu.cur;c.fund='lening';const r=Math.max(0,-S.money);S.debt=(S.debt||0)+r;S.money=0;return `Je sluit een studielening af. Je rood staan (${fmt(r)}) gaat mee in je studieschuld. Die betaal je pas terug als je werkt.`}],
 ['👪 Je ouders vragen',()=>{const w=S.flags.wealth;const ok=living(['moeder','vader']).length&&chance(w==='rijk'?.9:w==='midden'?.55:.15);const c=S.edu.cur;if(ok){c.fund='ouders';S.money=Math.max(0,S.money);return 'Je ouders betalen voortaan je collegegeld, en ze lossen je rood staan af. "Maak het wel af, hè."'}c.fund='lening';const r=Math.max(0,-S.money);S.debt=(S.debt||0)+r;S.money=0;return 'Je ouders kunnen het niet missen. Je sluit toch een studielening af.'},()=>living(['moeder','vader']).length>0],
 ['🧢 Er een bijbaan bij nemen',()=>({go:()=>{try{openSheet('Bijbanen',el=>sheetOpenings(el,'part'))}catch(e){openSheet('Beroep',sheetJob)}}})],
 ['🚪 Stoppen met studeren',()=>{const n=S.edu.cur.name;S.edu.cur=null;hap(-6);return `Je stopt met ${n}. Misschien later nog eens.`}]]});
EVMETA.f51_studie=['Studie','🎓'];

// ---------- 51.2 kostgeld en op jezelf ----------
const parents51=()=>living(['moeder','vader']);
function incYr51(){try{return (typeof incomeParts==='function'?incomeParts():[]).reduce((t,[k,v])=>t+(k==='Uitkering'?0:v),0)}catch(e){return 0}}
E('f51_ouders',{sys:1,need:()=>ageY()>=24&&S.home&&S.home.k==='ouders'&&parents51().length>0&&!inJail(),t:'Je ouders',x:()=>`${pick(['Aan het ontbijt schuift je moeder een krant met huurwoningen naar je toe.','Je vader heeft je oude kamer al opgemeten "voor als je straks weg bent".','"We houden van je," zeggen je ouders. "Maar je bent '+ageY()+'."'])} Ze vinden het tijd dat je op jezelf gaat wonen.`,ch:[
 ['🏠 Op zoek naar een huurhuis',()=>({go:()=>{try{openSheet('Huren',sheetRent)}catch(e){openSheet('Bezit',sheetAssets)}}})],
 ['💶 Nog even blijven, met meer kostgeld',()=>{S.flags.kg51=(S.flags.kg51||1)+.5;for(const p of parents51())p.rel=clamp((p.rel||50)-2);return 'Je mag blijven, maar je kostgeld gaat omhoog. Je moeder doet de was niet meer.'}],
 ['🙉 Er niet op ingaan',()=>{for(const p of parents51()){p.rel=clamp((p.rel||50)-8);memAdd&&memAdd(p,'ruzie')}return 'Je zet je koptelefoon op. De sfeer aan tafel is ijzig.'}]]});
EVMETA.f51_ouders=['Wonen','🏠'];
F8.year.push(()=>{try{if(!S.alive||inJail()||!S.home||S.home.k!=='ouders'||ageY()<18)return;
  const inc=incYr51(),par=parents51().length;let k=0,lbl='Kostgeld';
  if(par){if(inc>0){const f=(S.flags.kg51||1)*(ageY()>=30?1.5:1);k=Math.min(inc*.15*f,cpiK(4800)*f)}}
  else{k=Math.min(Math.max(0,S.money)*.2+inc*.2,cpiK(9000));lbl='Woonlasten ouderlijk huis'}
  k=Math.round(k);if(k>0){cash(-k);period.out[lbl]=(period.out[lbl]||0)+k;period.exp+=k}
  if(par&&ageY()>=24&&inc>0&&(!S.flags.uit51||year()-S.flags.uit51>=4)&&chance(.5)&&!Q.some(q=>q.id==='f51_ouders')){S.flags.uit51=year();Q.push({id:'f51_ouders'})}
  if(stud51()&&S.money<0&&!Q.some(q=>q.id==='f51_studie'))Q.unshift({id:'f51_studie'})}catch(e){console.warn(e)}});
// tijdens je studie (zelf betalen) geen schuldeisers alleen om collegegeld: eerst de keuze hierboven
F8.year.push(()=>{try{if(stud51()&&S.money<0&&!Q.some(q=>q.id==='f51_studie'))Q.unshift({id:'f51_studie'})}catch(e){}});
processQ=(f=>function(){try{if(Q.length&&Q[0]&&Q[0].id==='s_schuld'&&stud51()&&S.money<0){Q.shift();if(!Q.some(q=>q.id==='f51_studie'))Q.unshift({id:'f51_studie'})}}catch(e){}return f.apply(this,arguments)})(processQ);

// ---------- 51.3 waarschuwing vóór ontslag (aangeroepen vanuit engine.js) ----------
function warn51(){if(!Q.some(q=>q.id==='f51_warn'))Q.push({id:'f51_warn'})}
E('f51_warn',{sys:1,need:()=>!!S.job&&!inJail(),t:'Je baas wil je spreken',x:()=>`"Je prestaties zijn al een tijd niet goed" (${Math.round(S.job.perf)}%). "Als het het komende jaar niet beter wordt, moeten we afscheid nemen."`,ch:[
 ['💪 Beloven dat het beter wordt',()=>{perfAdd(12);hap(-3);return 'Je baas knikt. "Ik reken op je." Je zet de wekker een half uur eerder.'}],
 ['📋 Samen een verbeterplan maken',()=>{const g=chance(.7);perfAdd(g?20:6);S.st.health=clamp(S.st.health-2);return g?'Elke week een gesprek, duidelijke doelen. Het helpt: je loopt weer voor.':'Het plan staat op papier, maar je komt er niet echt aan toe.'}],
 ['🚪 Zelf ontslag nemen',()=>{const t=jobTitle().toLowerCase();endJob();hap(-4);return `Je wacht het niet af en neemt zelf ontslag als ${t}. Op naar iets anders.`}],
 ['🤷 Schouders ophalen',()=>{hap(1);return 'Je knikt beleefd en denkt aan het weekend.'}]]});
EVMETA.f51_warn=['Werk','🗣️'];
F8.year.push(()=>{try{if(S.job&&S.job.warn51&&S.job.perf>=40)S.job.warn51=0}catch(e){}});

// ---------- 51.4 Activiteiten opgeruimd ----------
const GAMB51=['casino','bet','paard','gevbet','lot','kras','win'],CRIM51=['crime','org','heist','straat'];
const crook51=()=>{try{return !!((typeof CR==='function'&&(CR().rep||0)>0)||(S.crim&&((S.crim.dirty||0)>0||S.crim.org41||S.crim.org||(S.crim.hist&&S.crim.hist.length)))||(S.str&&S.str.st==='act'))}catch(e){return false}};
const witOk51=()=>!!(S.crim&&((S.crim.dirty||0)>0||(S.crim.ww&&(S.crim.ww.tot||0)>0)));
sheetAct=function(el){if(inJail())return jailActs(el);
  if(Array.isArray(S.settings.favs)&&favs().length){const f=sec(el,'⭐ Favorieten');for(const k of favs()){const x=ACTS.find(y=>y[0]===k);if(x)actRow(f,x)}}
  if(typeof postRows==='function')postRows(el);const a=ageY();const vis=x=>x[4]<=a+2&&(x[0]!=='wit'||witOk51());
  ACTG.forEach((g,i)=>{let xs=ACTS.filter(x=>x[6]===i&&vis(x));if(!xs.length)return;const s=sec(el,g);
    const gam=xs.filter(x=>GAMB51.includes(x[0]));if(gam.length>1){xs=xs.filter(x=>!GAMB51.includes(x[0]));row(s,{ic:'🎰',t:'Gokken',s:'Casino, wedden, loterij en kraslot',dis:a<18,r:a<18?'18+':'',on:()=>openSheet('Gokken',e=>{const t=sec(e,'');for(const x of gam)actRow(t,x)},true)})}
    const cr=xs.filter(x=>CRIM51.includes(x[0]));if(cr.length>1&&!crook51()){xs=xs.filter(x=>!CRIM51.includes(x[0]));row(s,{ic:'🕶️',t:'Misdaad',s:'Van snoep pikken tot een eigen bende',on:()=>openSheet('Misdaad',e=>{const t=sec(e,'');for(const x of cr)actRow(t,x)},true)})}
    for(const x of xs)actRow(s,x)})};

// ---------- 51.5 na een faillissement twee jaar rust van de schuldeisers (de aap kreeg 5–6 keer per leven Schuldeisers) ----------
bankrupt=(f=>function(){const r=f.apply(this,arguments);try{S.flags.gr51=year()+2}catch(e){}return r})(bankrupt);
processQ=(f=>function(){try{if(Q.length&&Q[0]&&Q[0].id==='s_schuld'&&S.flags&&S.flags.gr51&&year()<S.flags.gr51){Q.shift();L('Na je faillissement laten je schuldeisers je even met rust. Probeer niet opnieuw rood te staan.','sys')}}catch(e){}return f.apply(this,arguments)})(processQ);
