/* ================= FASE 26: kruimeldiefstal 2.0 =================
   Keuzes Thijmen: vanaf 8 jaar (met je ouders en Halt), luchtige toon.
   26.1 snoep pikken vanaf 8; onder de 12 halen je ouders je op (k26_ouders), geen strafblad, wel huisarrest
   26.2 winkeldiefstal met winkelkeuze (SHOP26), zakkenrollen met doelwitkeuze (ZAK26), fietsen stelen (BIKE26)
   26.3 inbraak in een huis dat je kiest (HOUSE26): eerst verkennen, beveiliging, buit per kamer (ROOM26)
   26.4 auto's stelen (CAR26): sloperij, laten ompakken of een rondje rijden
   26.5 gestolen spullen (S.crim.st26) verkopen: heler (afdingen, kan je erin luizen), online, schoolplein */

// ---------- basis ----------
CRIMES.unshift({id:'snoep',t:'Snoep pikken',s:'Een zak drop in je mouw',a:8,p:.24,gain:[0,0],jail:[0,0],heat:1});
CRIMES.splice(CRIMES.findIndex(c=>c.id==='zak')+1,0,{id:'fiets',t:'Fietsen stelen',s:'Van oude barrel tot e-bike',a:12,p:.3,gain:[0,0],jail:[0,0],heat:4});
GRP24[0][1].splice(GRP24[0][1].indexOf('zak')+1,0,'fiets');EM24.fiets='🚲';CRSK.fiets=['sluip','kraak'];
{const A=ACTS.find(a=>a[0]==='crime');if(A){A[4]=8;A[3]='Van snoep pikken tot smokkel'}}
for(const c of CRIMES)if(c.id==='winkel')c.s='Kies een winkel en wat je meeneemt';else if(c.id==='zak')c.s='Kies je slachtoffer';else if(c.id==='inbraak')c.s='Kies een huis, verken het, kies de kamers';else if(c.id==='auto')c.s='Naar de sloperij of laten ompakken';
const ST26=()=>S.crim.st26||(S.crim.st26=[]);
function stAdd(n,em,v){const s=ST26();s.push({n,em,v:Math.max(1,Math.round(v*(S.cpi||1))),y:year()});if(s.length>30)s.shift()}
const stVal=()=>ST26().reduce((a,x)=>a+x.v,0);
const ha26=()=>S.flags.ha26===year()&&ageY()<16;
// gemeenschappelijke afhandeling: pakkans met vaardigheid, onder de 12 je ouders, daarboven Halt of de politie
function res26(cr,risk,hits,em,ok){use('crime');kar(-ri(1,4));const c=CR();const ids=CRSK[cr.id]||['sluip'];const skl=ids.reduce((a,k)=>a+(c.sk[k]||10),0)/ids.length;
  let p=cr.p*risk*(1+(S.crim.heat||0)/90)*(1+S.crim.rec.length*.1)*(1-skl/250)*(S.talent==='misdaad'?.65:1);if(hits!=null)p*=hits>=3?.55:hits===2?.9:1.5;
  p=clamp(p*(typeof CRIMEMILD!=='undefined'?CRIMEMILD:1),.04,.95);skUp(ids,ri(1,3));if(chance(p))return caught26(cr);succ26(cr,em,ok)}
function caught26(cr){repAdd(1);closeSheet();L(`Betrapt tijdens ${cr.t.toLowerCase()}.`,'bad');
  if(ageY()<12)Q.push({id:'k26_ouders',c:{w:cr.t}});else Q.push({id:'s_arrest',c:{w:cr.t,m:Math.max(1,ri(cr.jail[0],cr.jail[1])),minor:cr.jail[1]===0,fine:ri(1,4)*100}});processQ()}
function succ26(cr,em,ok){doAct(cr.t,()=>{S.crim.heat=Math.min(100,(S.crim.heat||0)+cr.heat);if(cr.jail[1]>=6)S.crim.open.push({w:cr.t,m:ri(cr.jail[0],cr.jail[1]),a:ageY()});repAdd(Math.max(1,Math.round(cr.heat/3)));hap(2);return ok()},true,em)}
const ch26=(title,em,text,list)=>modal({title,em,cat:'Misdaad',text,choices:opts(list.map(x=>({t:x.t,s:x.s||'',dis:!!x.dis,on:()=>{closeModal();x.on()}})))});
const mg26=(g,f)=>g&&MGS[g]?MGS[g](x=>f(toHits(x))):f(null);

// ---------- 26.1 snoep pikken ----------
function snoep26(cr,em){const a=ageY();
  ch26('Snoep pikken','🍬',a>=18?`Je bent ${a}. Je gaat snoep stelen. Oké.`:'Waar sla je toe?',[
   {t:'🛒 De supermarkt',s:'Camera\'s, maar het is er druk',on:()=>how('sup',1)},
   {t:'🏪 De kiosk bij school',s:'De oude meneer ziet slecht, maar kent je wel',on:()=>how('kiosk',.8)},
   {t:'⛽ De snoepwand van het tankstation',s:'Heel veel snoep, heel weinig plekken om je te verstoppen',on:()=>how('tank',1.3)}]);
  function how(w,r){ch26('Hoe doe je het?','🍬','',[
   {t:'🧥 In je mouw',s:'Minigame',on:()=>mg26('bewaker',h=>res26(cr,r,h,em,()=>yum(w,1)))},
   {t:'🎒 Je hele rugzak vol',s:'Meer snoep, veel opvallender',on:()=>mg26('bewaker',h=>res26(cr,r*1.6,h,em,()=>yum(w,2)))},
   {t:'😋 Ter plekke opeten',s:'Geen bewijs. Behalve op je gezicht.',on:()=>res26(cr,r*.8,null,em,()=>yum(w,0))}])}
  function yum(w,n){hap(n?3:4);const s=pick(['een zak drop','een reep chocola','zure matten','een lolly zo groot als je hoofd','kauwgomballen','een zak winegums']);
    if(n===0)return pick([`Je eet ${s} op tussen de schappen. Niemand ziet het. Alleen je moeder vraagt later waarom je geen honger hebt.`,`Je propt ${s} naar binnen bij de diepvries. Heerlijk. Je buik is het er later niet mee eens.`]);
    if(n===2){stAdd('Zak vol snoep','🍭',15);return `Je loopt naar buiten met een rugzak vol snoep. Genoeg voor een week. Of voor één middag.`}
    return pick([`Je loopt naar buiten met ${s} in je mouw. Je hart bonkt, maar het is gelukt.`,`${s[0].toUpperCase()+s.slice(1)}, gratis. Je voelt je de koning van de wijk.`,`De caissière zwaait je nog gedag. Jij zwaait terug, met ${s} in je mouw.`])}}
E('k26_ouders',{sys:1,t:'Je ouders komen je halen',x:c=>{const p=living('moeder')[0]||living('vader')[0];return `${pick(['De bedrijfsleider','Een boze verkoopster','De beveiliger'])} houdt je in een kantoortje vast en belt ${p?`je ${p.role} ${p.first}`:'je voogd'}. Twintig minuten later staat ${p?p.first:'je voogd'} in de deuropening. Met dat gezicht.`},ch:[
 ['😭 Huilen en sorry zeggen',c=>{S.crim.kid=(S.crim.kid||0)+1;if(chance(.55)){relAdj('moeder',-3);relAdj('vader',-3);hap(-3);return 'Je huilt zo hard dat de bedrijfsleider zelf zakdoekjes haalt. Thuis volgt een lange preek, maar geen straf.'}return k26Straf('De tranen werken niet. ')}],
 ['👉 Zeggen dat een vriendje het deed',c=>{S.crim.kid=(S.crim.kid||0)+1;kar(-3);if(chance(.3)){relAdj('moeder',-2);relAdj('vader',-2);return '"Het was Daan!" Je ouders geloven je half. Daan heeft geen idee waarom zijn moeder hem later belt.'}return k26Straf('De camerabeelden laten alleen jou zien. ')}],
 ['😇 Eerlijk zijn',c=>{S.crim.kid=(S.crim.kid||0)+1;kar(2);if(chance(.35)){relAdj('moeder',-1);relAdj('vader',-1);return 'Je vertelt eerlijk wat je deed. Je ouders zijn boos, maar ook een beetje trots dat je niet liegt. Je betaalt het snoep terug van je spaarpot.'}return k26Straf('')}]]});
function k26Straf(pre){relAdj('moeder',-ri(4,10));relAdj('vader',-ri(4,10));hap(-5);S.flags.ha26=year();const n=S.crim.kid||1;
  if(n>=3)return pre+'Dit is al de derde keer. Je ouders gaan met je praten bij de jeugdzorg, en je hebt de rest van het jaar huisarrest. Geen misdaad meer dit jaar.';
  return pre+pick(['Je krijgt huisarrest voor de rest van het jaar en je zakgeld wordt ingehouden.','Je moet de winkel een excuusbriefje schrijven en hebt de rest van het jaar huisarrest.','Je spelcomputer gaat in de kast. Huisarrest tot het eind van het jaar.'])}

// ---------- 26.2 winkel, zakkenrollen, fietsen ----------
const SHOP26=[['🛒','De supermarkt','Blikjes, chips en een pak koffie',.9,[['Krat bier','🍺',15],['Pak koffie','☕',8],['Doos bonbons','🍫',10]],8],
  ['💄','De drogist','Parfum en make-up',1,[['Fles parfum','🧴',70],['Make-upset','💄',40],['Elektrische tandenborstel','🪥',60]],10],
  ['👕','Een kledingwinkel','Merkkleding, maar er staan poortjes bij de deur',1.15,[['Merkjas','🧥',180],['Sneakers','👟',140],['Zonnebril','🕶️',120]],12],
  ['🎧','Een elektronicazaak','Koptelefoons en telefoons, met een bewaker bij de ingang',1.4,[['Koptelefoon','🎧',250],['Telefoon','📱',700],['Spelcomputer','🎮',450]],14],
  ['🏬','Een warenhuis','Groot en druk: veel kansen, veel camera\'s',1.05,[['Horloge','⌚',150],['Lamp','💡',60],['Tas','👜',90]],10]];
function winkel26(cr,em){ch26('Winkeldiefstal','🛍️','Welke winkel?',SHOP26.map(([e,n,d,r,it,a])=>({t:`${e} ${n}`,s:ageY()<a?`Vanaf ${a} jaar`:d,dis:ageY()<a,on:()=>how(e,n,r,it)})));
  function how(e,n,r,it){const pl=CRIMEPLAN.winkel;ch26(n[0].toUpperCase()+n.slice(1),e,'Hoe pak je het aan?',pl.map(p=>({t:`${p[0]} ${p[1]}`,s:'Minigame',dis:!!(p[4]&&!p[4]()),on:()=>mg26('bewaker',h=>res26(cr,r*p[2],h,em,()=>{const k=p[3]>=3?2:1;const got=[];for(let i=0;i<k;i++){const x=pick(it);stAdd(x[0],x[1],x[2]*(.7+R()*.6));got.push(x[0].toLowerCase())}
    return `${pick(['Je loopt rustig langs de kassa.','De poortjes piepen niet.','Niemand let op je.'])} In je tas: ${got.join(' en ')}. ${pick(['Nu nog iemand vinden die het wil kopen.','Het ligt bij je gestolen spullen.','Thuis verstop je het onder je bed.'])}`}))})))}}
const ZAK26=[['📸','Een toerist met een grote camera','Kijkt alleen naar de grachten',1,[30,300],0,['Fototoestel','📷',400]],
  ['💼','Een zakenman die belt','Dure telefoon, dikke portemonnee, snel lopen',1.3,[80,700],0,['Dure telefoon','📱',800]],
  ['🎉','Een festivalganger','Afgeleid door de muziek',.9,[20,200],0,null],
  ['🍺','Een dronken student','Merkt niets, heeft ook niets',.6,[5,60],0,['Oude telefoon','📱',60]],
  ['👵','Een oud vrouwtje met een handtas','Makkelijk. Maar echt?',.55,[20,250],-12,null]];
function zak26(cr,em){ch26('Zakkenrollen','👛','Wie kies je uit?',ZAK26.map(([e,n,d,r,g,k,it])=>({t:`${e} ${n}`,s:d,on:()=>mg26('zak',h=>res26(cr,r,h,em,()=>{const c_=Math.round(ri(g[0],g[1])*(S.cpi||1)*(h===3?1.2:1));cash(c_);if(k)kar(k);let t=`Je pakt de portemonnee: ${fmt(c_)}.`;
    if(it&&chance(.5)){stAdd(it[0],it[1],it[2]);t+=` En ${it[0].toLowerCase()} erbij.`}
    if(k)t+=' Ze merkt het pas bij de bakker. Je voelt je er toch een beetje rot over.';else if(e==='🍺')t+=pick([' Er zit een bonnetje van de snackbar in en een kortingsbon voor de kapper.',' Hij bedankt je nog als je hem overeind helpt.']);else if(e==='📸')t+=' Hij maakt intussen een foto van jou. Per ongeluk. Hopelijk.';
    return t}))})))}
const BIKE26=[['🚲','Een oude barrel','Hangt aan een lantaarnpaal met een touwtje',.6,40,null],['🚴','Een racefiets','Ultralicht en duur',1.1,900,'slot'],['⚡','Een e-bike','Met een dik kettingslot',1.25,1400,'slot'],['🛺','Een bakfiets','Er zit nog een peuterzitje in',1,1000,'slot']];
function fiets26(cr,em){ch26('Fietsen stelen','🚲','Welke fiets?',BIKE26.map(([e,n,d,r,v,g])=>({t:`${e} ${n}`,s:d+(g?' · minigame':''),on:()=>mg26(g,h=>res26(cr,r,h,em,()=>{
    if(e==='🚲'){hap(2);return pick(['Je fietst weg. De bel doet het niet, de remmen ook niet. Het zadel is nat. Toch is hij van jou.','Je rijdt naar huis op een fiets die harder piept dan een alarm.'])}
    stAdd(n.replace(/^Een /,''),e,v*(.7+R()*.5));return e==='🛺'?'Je trapt weg met een bakfiets. Er ligt nog een knuffel in. Je zet hem netjes op een bankje.':`${pick(['Het slot springt open.','Klik. Los.'])} Je fietst weg. De fiets staat bij je gestolen spullen.`}))})))}

// ---------- 26.3 inbraak ----------
const HOUSE26=[['🏘️','Een rijtjeshuis','Weinig beveiliging, weinig buit',.85,1,['geen','buren','geen','hond']],['🏢','Een appartement','Dunne muren: de buren horen alles',1,1.2,['buren','camera','geen']],
  ['🏡','Een vrijstaand huis','Grote tuin, misschien een hond',1.1,2,['hond','alarm','geen','camera']],['🏰','Een villa','Camera\'s, alarm en dure spullen',1.45,4.5,['alarm','camera','bewaking','hond']]];
const SEC26={geen:['🙂','geen beveiliging'],buren:['👂','nieuwsgierige buren'],hond:['🐕','een hond'],camera:['📹','camera\'s'],alarm:['🚨','een alarm'],bewaking:['💂','bewaking die rondjes rijdt']};
const ROOM26=[['🛋️','De woonkamer',[['Televisie','📺',500],['Spelcomputer','🎮',400],['Soundbar','🔊',250]]],['🛏️','De slaapkamer',[['Sieraden','💍',900],['Horloge','⌚',700],['Contant geld in een sok','🧦',0]]],
  ['💻','De werkkamer',[['Laptop','💻',800],['Tablet','📱',400],['Klein kluisje','🔒',0]]],['🍳','De keuken',[['Keukenmachine','🍰',300],['Een bak koekjes','🍪',0]]]];
function inbraak26(cr,em){ch26('Inbreken','🏚️','Bij wat voor huis?',HOUSE26.map(([e,n,d,r,m,secs])=>({t:`${e} ${n}`,s:d,on:()=>{const st={e,n,r,m,sec:pick(secs),home:chance(.25),seen:0,risk:1,loot:[],rooms:0};scoutQ(st)}})));
  function scoutQ(st){ch26(st.n.replace(/^Een /,'')[0].toUpperCase()+st.n.replace(/^Een /,'').slice(1),st.e,'Ga je eerst kijken, of meteen naar binnen?',[
    {t:'🔭 Eerst een avond verkennen',s:'Je ziet wat voor beveiliging er is en of er iemand thuis is',on:()=>{skUp(['sluip'],1);st.seen=1;st.risk*=.8;if(chance(.08)){S.crim.heat=Math.min(100,(S.crim.heat||0)+5);st.risk*=1.2}
      ch26('Je hebt rondgekeken',st.e,`Beveiliging: ${SEC26[st.sec][1]}. ${st.home?'Er brandt licht: er is iemand thuis.':'Iedereen is op vakantie, de brievenbus puilt uit.'}`,[{t:'🚪 Naar binnen',on:()=>enter(st)},{t:'🙅 Laat maar zitten',on:()=>toast('Je fietst weer naar huis')}])}},
    {t:'🏃 Meteen naar binnen',s:'Je weet niet wat je tegenkomt',on:()=>enter(st)}])}
  function enter(st){const pl=CRIMEPLAN.inbraak;const xs=pl.map((p,i)=>({t:`${p[0]} ${p[1]}`,s:i?'Minigame':'',on:()=>mg26(Array.isArray(CRMG.inbraak)?CRMG.inbraak[i]:null,h=>go(st,p[2],h))}));
    if(st.sec==='hond')xs.push({t:'🌭 Eerst een worst over de schutting gooien',s:'Brave hond',on:()=>{st.sec='geen';go(st,1,null)}});
    ch26('Hoe kom je binnen?','🚪',st.seen?`Je weet dat er ${SEC26[st.sec][1]} is.`:'',xs)}
  function go(st,risk,h){const r=typeof risk==='function'?risk():risk;const sx={geen:.85,buren:1.1,hond:1.25,camera:1.2,alarm:1.35,bewaking:1.5}[st.sec];st.risk*=r*sx*(st.home?1.3:1);
    // eerst de vraag of je binnenkomt; daarna kamers kiezen
    const c=CR();const ids=CRSK.inbraak;const skl=ids.reduce((a,k)=>a+(c.sk[k]||10),0)/ids.length;let p=cr.p*st.r*st.risk*(1+(S.crim.heat||0)/90)*(1-skl/250)*.48;if(h!=null)p*=h>=3?.55:h===2?.9:1.5;p=clamp(p*(typeof CRIMEMILD!=='undefined'?CRIMEMILD:1),.04,.9);
    use('crime');kar(-ri(1,4));skUp(ids,ri(1,3));if(chance(p))return caught26(cr);rooms(st)}
  function rooms(st){const left=ROOM26.filter(x=>!st.loot.some(l=>l[0]===x[1]));
    ch26('Binnen!','🔦',`${st.loot.length?`In je tas: ${st.loot.map(x=>x[1].toLowerCase()).join(', ')}. `:''}${st.home?'Boven hoor je iemand snurken. ':''}Welke kamer?`,[
      ...left.map(([e,n,it])=>({t:`${e} ${n}`,s:st.rooms?'Hoe langer je blijft, hoe groter de kans dat iemand thuiskomt':'',on:()=>room(st,e,n,it)})),
      {t:'🏃 Nu weggaan',s:st.loot.length?'Met wat je hebt':'Met lege handen',on:()=>done(st)}])}
  function room(st,e,n,it){st.rooms++;const x=pick(it);let v=x[2]*st.m*(.7+R()*.6);const gl=x[2]===0;
    if(chance(clamp(.03+st.rooms*.06+(st.home?.1:0)+(st.sec==='buren'?.04:0),0,.5))){
      return ch26(st.home?'Iemand wordt wakker':'Er komt iemand thuis','😱',st.home?'Op de overloop gaat het licht aan. "Wie is daar?"':'Je hoort een sleutel in de voordeur.',[
        {t:'🪟 Door het raam naar buiten',s:'Met wat je al hebt',on:()=>{if(chance(.7)){st.risk*=.5;done(st,'Je springt uit het raam, landt in de rozen en rent weg.')}else caught26(cr)}},
        {t:'🛏️ Onder het bed verstoppen',s:'En wachten tot het stil is',on:()=>{if(chance(.55)){done(st,'Je ligt twee uur onder een bed tussen de stofnesten. Dan glip je naar buiten.')}else caught26(cr)}},
        {t:'🗣️ Doen alsof je de buurman bent',s:'Waarom niet',on:()=>{if(chance(.25))done(st,'"Sorry, verkeerd huis!" Je loopt gewoon de voordeur uit. Ongelooflijk.');else caught26(cr)}}])}
    if(x[1]==='🍪'){hap(1);st.loot.push([n,'Koekjes']);return rooms(st)}
    if(x[0]==='Klein kluisje'){MGS.kluis(f=>{const c_=Math.round(f>=.5?ri(300,3000)*st.m*(S.cpi||1):0);if(c_)st.cash=(st.cash||0)+c_;st.loot.push([n,c_?'Geld uit het kluisje':'Een dicht kluisje']);rooms(st)},4);return}
    if(gl){const c_=Math.round(ri(50,600)*st.m*(S.cpi||1));st.cash=(st.cash||0)+c_;st.loot.push([n,x[0]]);return rooms(st)}
    st.items=(st.items||[]).concat([[x[0],x[1],v]]);st.loot.push([n,x[0]]);rooms(st)}
  function done(st,txt){succ26(cr,em,()=>{if(st.cash)cash(st.cash);for(const [n,e,v] of st.items||[])stAdd(n,e,v);hap(3);
    if(!st.loot.length)return (txt?txt+' ':'')+'Je gaat met lege handen naar huis. Volgende keer beter.';
    return `${txt?txt+' ':''}Je buit: ${st.loot.map(x=>x[1].toLowerCase()).join(', ')}.${st.cash?` Contant: ${fmt(st.cash)}.`:''}${(st.items||[]).length?' De spullen liggen bij je gestolen spullen.':''}`})}}

// ---------- 26.4 auto's ----------
const CAR26=[['🚙','Een oude Golf',.8,2000],['🚐','Een bestelbus vol gereedschap',1,6000],['🚗','Een SUV',1.15,25000],['🏎️','Een sportwagen',1.4,80000]];
function auto26(cr,em){ch26('Auto stelen','🚘','Welke auto?',CAR26.map(([e,n,r,v])=>({t:`${e} ${n}`,s:`Waarde ongeveer ${fmt(v*(S.cpi||1))}`,on:()=>how(e,n,r,v)})));
  function how(e,n,r,v){ch26('Hoe krijg je hem mee?',e,'',[
    {t:'🔓 Het slot openbreken',s:'Minigame',on:()=>mg26('slot',h=>res26(cr,r,h,em,()=>dest(e,n,v)))},
    {t:'🔑 De sleutel uit het huis vissen',s:'Minigame',on:()=>mg26('vis',h=>res26(cr,r*.9,h,em,()=>dest(e,n,v)))},
    {t:'📟 Met een kastje van je leverancier',s:hasCon('uitrusting')?'Werkt bijna altijd bij nieuwe auto\'s':'Je hebt een leverancier nodig',dis:!hasCon('uitrusting'),on:()=>res26(cr,r*(e==='🚙'?1:.6),3,em,()=>dest(e,n,v))}])}
  function dest(e,n,v){afterModal=()=>ch26('En nu?',e,`Je zit in ${n.toLowerCase()}.`,[
    {t:'🔧 Naar de sloperij',s:'Snel contant geld, niet veel',on:()=>doAct('Sloperij',()=>{const g=Math.round(v*ri(12,22)/100*(S.cpi||1));dirtyIn(g);return `De sloper kijkt niet naar de papieren. Hij geeft je ${fmt(g)} en de auto is een uur later een blok metaal.`},true,'🔧')},
    {t:'🪪 Laten ompakken',s:hasCon('vervalser')||hasCon('uitrusting')?'Nieuwe kentekenplaten en papieren: meer waard bij de heler':'Je hebt een vervalser of leverancier nodig',dis:!(hasCon('vervalser')||hasCon('uitrusting')),on:()=>doAct('Ompakken',()=>{const fee=Math.round(v*.08*(S.cpi||1));cash(-fee);stAdd('Ompakte '+n.replace(/^Een /,'').toLowerCase(),e,v*.55);return `Voor ${fmt(fee)} krijgt de auto nieuwe platen en papieren. Hij staat nu bij je gestolen spullen.`},true,'🪪')},
    {t:'😎 Een rondje rijden en hem dumpen',s:'Leuk, maar het valt op',on:()=>doAct('Joyride',()=>{hap(6);S.crim.heat=Math.min(100,(S.crim.heat||0)+8);skUp(['rijd'],2);return pick(['Je scheurt met de ramen open over de ringweg. Daarna zet je hem netjes terug in een andere straat.','Je rijdt naar het strand en terug. De tank is leeg, jij bent blij.'])},true,'😎')}]);
    return `${pick(['De motor slaat aan.','Hij start bij de eerste poging.','Na wat gepruts loopt de motor.'])} Je rijdt weg in ${n.toLowerCase()}.`}}

// ---------- 26.5 gestolen spullen verkopen ----------
function sheetStash(el){const s=ST26(),v=stVal(),a=ageY();
  card(el,`<h3>🎒 Gestolen spullen</h3>${kv([['Aantal',s.length],['Waarde in de winkel',fmt(v)]])}<span class="muted">Gestolen spullen zijn pas wat waard als je ze verkoopt. Een heler betaalt het best, maar kan afdingen of je erin luizen.</span>`);
  if(s.length){const l=sec(el,'In je kast');for(const x of s.slice().reverse())row(l,{ic:x.em,t:x.n,s:`Waarde ${fmt(x.v)}`,dots:true,on:()=>ch26(x.n,x.em,'Wat doe je ermee?',[{t:'😎 Zelf houden en gebruiken',s:'Weg uit de lijst',on:()=>doAct('Zelf houden',()=>{S.crim.st26=ST26().filter(y=>y!==x);hap(2);return `Je houdt ${x.n.toLowerCase()} zelf. ${pick(['Niemand hoeft te weten waar het vandaan komt.','Het voelt toch een beetje raar.'])}`},true,x.em)},{t:'🗑️ Weggooien',s:'Bewijs kwijt',on:()=>doAct('Weggooien',()=>{S.crim.st26=ST26().filter(y=>y!==x);return 'Weg ermee. In een container drie straten verderop.'},true,'🗑️')}])})}
  const w=sec(el,'Verkopen');
  row(w,{ic:'📦',t:hasCon('heler')?`Naar ${CR().con.heler.n}, je heler`:'Een heler',s:!hasCon('heler')?'Nog geen heler. Die leer je kennen als je een naam hebt (reputatie 15).':S.acts.hl26?'Hij wil je dit jaar niet meer zien':'Betaalt het best, maar dingt af',dis:!hasCon('heler')||!s.length||!!S.acts.hl26,dots:true,on:heler26});
  row(w,{ic:'💻',t:'Online verkopen',s:a<16?'Vanaf 16 jaar':'Iets minder, maar soms is de koper een agent',dis:a<16||!s.length||(S.acts.on26||0)>=2,dots:true,on:online26});
  row(w,{ic:'🏫',t:'Op het schoolplein verkopen',s:inSchool()||S.edu.cur?'Weinig geld, en de conciërge heeft ogen in zijn rug':'Alleen als je nog op school zit',dis:!(inSchool()||S.edu.cur)||!s.length||a>=19||!!S.acts.sp26,dots:true,on:plein26})}
function heler26(){const s=ST26(),v=stVal();const n=CR().con.heler.n;let pct=ri(40,60);
  const sell=(p,txt)=>doAct('Heler',()=>{if(chance(.04)){S.crim.st26=[];S.acts.hl26=1;Q.push({id:'s_arrest',c:{w:'Heling',m:ri(3,12),minor:ageY()<18,fine:ri(3,8)*100}});return `Bij ${n} staat ineens een busje met agenten. Hij werkt al maanden samen met de politie. Je bent erin geluisd.`}
    if(chance(.05)){S.crim.st26=[];return `${n} betaalt in een envelop. Thuis blijkt het nepgeld te zijn. Je spullen ben je kwijt.`}
    const g=Math.round(v*p/100);S.crim.st26=[];dirtyIn(g);repAdd(1);skUp(['intim'],1);return `${txt}${n} neemt alles mee naar achteren. Je krijgt ${fmt(g)} (${p}% van de winkelwaarde).`},true,'📦');
  ch26(n,'📦',`${n} bekijkt je spullen. "${pick(['Hmm. Tweedehands.','Daar zit niemand op te wachten.','Is dit alles?'])}" Hij biedt ${pct}%: ${fmt(Math.round(v*pct/100))}.`,[
   {t:'🤝 Akkoord',on:()=>sell(pct,'')},
   {t:'💬 Afdingen',s:`Praten ${S.sk.sociaal||0}% · intimideren ${CR().sk.intim||10}%`,on:()=>{const r=R()+((S.sk.sociaal||0)+(CR().sk.intim||10))/400;if(r>.75){pct+=ri(8,15);sell(pct,'"Jij bent een lastige." Hij doet er een schepje bovenop. ')}else if(r>.4)sell(pct,'"Mijn laatste bod." Hij geeft niet toe. ');else{S.acts.hl26=1;doAct('Heler',()=>`"Dan zoek je maar een ander." ${n} gooit de deur dicht. Dit jaar hoef je niet meer terug te komen.`,true,'📦')}}},
   {t:'🚶 Toch niet',on:()=>{}}])}
function online26(){S.acts.on26=(S.acts.on26||0)+1;const s=ST26();const x=s[s.length-1];doAct('Online verkopen',()=>{if(chance(.12)){S.crim.st26=s.filter(y=>y!==x);Q.push({id:'s_arrest',c:{w:'Heling',m:ri(2,8),minor:true,fine:ri(2,6)*100}});return `De koper wil afspreken bij het station. Hij blijkt een agent in burger te zijn.`}
  const g=Math.round(x.v*ri(30,45)/100);S.crim.st26=s.filter(y=>y!==x);cash(g);return `Je zet ${x.n.toLowerCase()} online. ${pick(['Na drie berichten "is dit nog beschikbaar?" komt er eindelijk iemand.','Iemand biedt meteen. Te snel eigenlijk, maar goed.'])} Je krijgt ${fmt(g)}.`},true,'💻')}
function plein26(){S.acts.sp26=1;const s=ST26();doAct('Schoolplein',()=>{if(chance(.2)){relAdj('moeder',-4);relAdj('vader',-4);hap(-3);return 'De conciërge ziet je handeltje. Je ouders worden gebeld en alles wordt in beslag genomen.'+(S.crim.st26=[],'')}
  const k=Math.min(3,s.length);let g=0;for(let i=0;i<k;i++){const x=s.pop();g+=Math.round(x.v*ri(15,30)/100)}cash(g);if(S.sch)S.sch.pop=clamp((S.sch.pop||50)+3);return `Je verkoopt ${k} ${k===1?'ding':'dingen'} achter het fietsenhok. Je krijgt ${fmt(g)} en een beetje respect.`},true,'🏫')}
// ---------- aansluiten ----------
const P26={snoep:snoep26,winkel:winkel26,zak:zak26,fiets:fiets26,inbraak:inbraak26,auto:auto26};
crime=(f=>function(cr,em){if(cr&&P26[cr.id]){if(ha26()){toast('Je hebt huisarrest');return}if(inJail()){toast('Je zit vast');return}return P26[cr.id](cr,em||EM24[cr.id])}return f.apply(this,arguments)})(crime);
crRow=(f=>function(s,cr){f.apply(this,arguments);if(cr.id==='auto'){const n=ST26().length;row(s,{ic:'🎒',t:'Gestolen spullen',s:n?`${n} ${n===1?'ding':'dingen'} · waarde ${fmt(stVal())}`:'Nog niets. Wat je steelt komt hier.',dots:true,on:()=>openSheet('Gestolen spullen',sheetStash,true)})}})(crRow);
