/* ================= FASE 32: vaste crew en bevrijden =================
   Vraag van Thijmen (10 december): een vaste crew, en als iemand vastzit een manier om hem te bevrijden, net zo uitgebreid als een overval.
   32.1 je vaste crew (S.crim.cw): naam, leden met een vaste rol, trouw, ervaring; ingehuurde profs blijven bewaard in cw.ppl
   32.2 in overvallen: de crew staat meteen op zijn vaste rol, vraagt minder naarmate jullie vaker samenwerken, wordt beter en trouwer;
        bij een mislukte overval kunnen crewleden ook vastkomen (crewCaught32), na een geslaagde groeit de band (crewAfter32)
   32.3 crewleden in de cel: op bezoek, hun familie onderhouden, een advocaat; wie weinig trouw is, sluit een deal met justitie (c32_deal)
   32.4 bevrijden (m.bv): verkennen, een plan (transport, helikopter, van binnenuit, bewaker omkopen of legaal), uitrusting, crew,
        en dan momenten met een klok tot de politie er is, net als bij een overval (BV32, bvRun, BVM) */

// ---------- 32.1 de crew ----------
const CWNM32=['De Nachtploeg','De Schaduwen','Ploeg Zuid','De Stille Vennoten','Team Spook','De Kraaien van Oost','Crew Zeven','De Laatste Ronde','Het Gouden Uur','De Spijkers'];
const CWEM32=['🦅','🐺','🦊','🕶️','🃏','⚡','🐍','🌙','🎲','🔱'];
const CWMAX=6;
const CW=()=>S.crim&&S.crim.cw||null;
function cwP(m){const cw=CW();return (cw&&cw.ppl.find(p=>p.id===m.id))||S.rel.find(p=>p.id===m.id)||((S.crim.org&&S.crim.org.mem)||[]).find(p=>p.id===m.id)||null}
const cwOf=id=>{const cw=CW();return cw?cw.mem.find(m=>m.id===id):null};
const cwFree=m=>{const p=cwP(m);return !!p&&p.alive!==false&&!m.jail&&!(m.hide>year())};
const cwStat=m=>{const p=cwP(m);if(!p||p.alive===false)return '💀 overleden';if(m.jail)return `🔒 vast tot ${Math.floor(m.jail.until/12)} (${m.jail.pr})`;if(m.hide>year())return `🫥 ondergedoken tot ${m.hide}`;return '✅ beschikbaar'};
const rolN=r=>(ROLES.find(x=>x[0]===r)||[0,'Crewlid','🧑'])[1];
const rolE=r=>(ROLES.find(x=>x[0]===r)||[0,'','🧑'])[2];
function cwAdd(x,r){const cw=CW();if(x.src==='huur'&&!cw.ppl.includes(x.p))cw.ppl.push(x.p);cw.mem.push({id:x.p.id,r,loy:x.src==='vriend'?70:x.src==='huur'?45:60,jobs:0,src:x.src,y:year(),jail:null,hide:0});if(S.crim.pros)S.crim.pros=S.crim.pros.filter(p=>p!==x.p)}
function cwDrop(m,txt){const cw=CW();cw.mem=cw.mem.filter(x=>x!==m);if(m.src==='huur')cw.ppl=cw.ppl.filter(p=>p.id!==m.id);if(txt)L(txt,'sys')}
function cwJail(m,months,w){const p=cwP(m);if(!p)return;const t=months>=60?'zwaar':'gesloten';m.jail={until:S.m+months,w,y:year(),type:t,pr:t==='zwaar'?(S.p.country==='NL'?'EBI Vught':'zwaarbeveiligd'):(S.p.country==='NL'?pick(['PI Vught','PI Lelystad','PI Zwolle','De Schie in Rotterdam']):`de gevangenis van ${S.p.city}`)};p.jail={until:S.m+months};m.bv=null}
function cwFreeUp(m){const p=cwP(m);m.jail=null;if(p)p.jail=null;m.bv=null}
// de pool waaruit je kiest: ingehuurde crewleden zitten er ook in, ook na de jaarwissel
crewPool=(f=>function(){const out=f.apply(this,arguments);const cw=CW();if(!cw)return out;
  for(const m of cw.mem){const p=cwP(m);if(!p)continue;const i=out.findIndex(x=>x.p.id===p.id);if(!cwFree(m)){if(i>=0)out.splice(i,1);continue}if(i<0)out.push({p,src:m.src==='huur'?'huur':m.src,cw:1});else out[i].cw=1}return out})(crewPool);
cutPct=(f=>function(x){const r=f.apply(this,arguments);const m=x&&x.p&&cwOf(x.p.id);if(!m)return r;return Math.max(1,Math.round(r*Math.max(.55,(x.src==='huur'?.85:1)-m.jobs*.05)))})(cutPct);

// ---------- 32.2 in overvallen ----------
function cwFill(tk){const cw=CW();if(!cw)return 0;const p=plan25(tk),need=need25(tk);let n=0;const used=new Set(Object.values(p.crew));
  for(const r of need){if(p.crew[r])continue;const m=cw.mem.find(m=>m.r===r&&cwFree(m)&&!used.has(m.id));if(m){p.crew[r]=m.id;used.add(m.id);n++}}
  for(const r of need){if(p.crew[r])continue;const c=cw.mem.filter(m=>cwFree(m)&&!used.has(m.id)).sort((a,b)=>crewSk(cwP(b))[r]-crewSk(cwP(a))[r])[0];if(c){p.crew[r]=c.id;used.add(c.id);n++}}return n}
sheetHeist=(f=>function(el,tk){const cw=CW();if(cw&&HEISTS[tk]&&HEISTS[tk].cls!=='klein'){const p=plan25(tk);if(!p.cw32){p.cw32=1;cwFill(tk)}}const r=f.apply(this,arguments);
  if(cw&&HEISTS[tk]&&HEISTS[tk].cls!=='klein'){const free=cw.mem.filter(cwFree).length;row(sec(el,`${cw.em} ${cw.n}`),{ic:cw.em,t:'Je vaste crew inzetten',s:`${free} van ${cw.mem.length} beschikbaar · lege rollen worden gevuld met je eigen mensen`,dis:!free,dots:true,on:()=>{const n=cwFill(tk);toast(n?`${n} ${n===1?'rol':'rollen'} gevuld`:'Alle rollen zijn al bezet');refreshSheet()}})}return r})(sheetHeist);
function crewAfter32(st,crew,share){const cw=CW();if(!cw)return;let any=0;
  for(const x of crew){const m=cwOf(x.p.id);if(!m)continue;any=1;m.jobs++;const k=crewSk(x.p);k[x.r]=clamp((k[x.r]||30)+ri(2,4),5,99);x.p.prest=clamp(prest(x.p)+1);
    m.loy=clamp(m.loy+(share>=1?6:share>0?-15:-35)+(st.dead?-3:0));const b=H25().bt.find(e=>e.id===x.p.id&&e.y===year()&&e.w===h25Who(st));if(b)b.risk=Math.round(b.risk*clamp(1.5-m.loy/100,.3,1.5)*100)/100}
  if(st.mateCaught){const m=cwOf(st.mateCaught.p.id);if(m){cwJail(m,ri(st.H.jail[0],st.H.jail[1]),h25Who(st));L(`${st.mateCaught.p.first} uit je crew is opgepakt en zit vast in ${m.jail.pr}.`,'bad')}}
  if(any){cw.jobs++;if(cw.jobs===5)MS(`Deed vijf klussen met ${cw.n}`,1)}}
function crewCaught32(st,crew,H){const cw=CW();for(const x of crew){const m=cwOf(x.p.id);if(!m)continue;m.jobs++;if(chance(.5)){cwJail(m,ri(H.jail[0],H.jail[1]),h25Who(st));L(`Ook ${x.p.first} uit je crew wordt opgepakt. Hij zit vast in ${m.jail.pr}.`,'bad')}else m.loy=clamp(m.loy-8)}}

// ---------- het crewscherm ----------
function sheetCrew(el){const cw=CW(),a=ageY();
  if(!cw){card(el,`<h3>🦅 Een vaste crew</h3><span class="muted">Een vaste groep mensen voor al je klussen. Ze staan meteen op hun eigen rol, worden beter met elke klus en vragen minder naarmate jullie langer samenwerken. Maar ze kunnen ook opgepakt worden, en dan moet jij beslissen: laat je ze zitten, of haal je ze eruit?</span>`);
    row(sec(el,''),{ic:'🤝',t:'Een crew oprichten',s:a<18?'Vanaf 18 jaar':'Kies een naam',cls:'special',dis:a<18||inJail(),dots:true,on:()=>{const ns=CWNM32.slice().sort(()=>R()-.5).slice(0,4);modal({title:'Hoe heet je crew?',em:'🦅',cat:'Vaste crew',text:'Een naam die ze in de onderwereld gaan kennen.',choices:opts(ns.map((n,i)=>({t:`${CWEM32[CWNM32.indexOf(n)%CWEM32.length]} ${n}`,on:()=>{closeModal();S.crim.cw={n,em:CWEM32[CWNM32.indexOf(n)%CWEM32.length],mem:[],ppl:[],jobs:0,y:year()};L(`Je richt een vaste crew op: ${n}.`,'sys');refreshSheet();saveLife()}})))})}});return}
  const ms=cw.mem;const avgL=ms.length?Math.round(ms.reduce((s,m)=>s+m.loy,0)/ms.length):0;
  card(el,`<h3>${cw.em} ${he(cw.n)}</h3>${kv([['Leden',`${ms.length} van ${CWMAX}`],['Klussen samen',cw.jobs],['Gemiddelde trouw',ms.length?avgL+'%':'-'],['Vast',ms.filter(m=>m.jail).length]])}<span class="muted">Hoe vaker jullie samenwerken, hoe minder ze vragen en hoe trouwer ze zijn. Bedrieg je ze bij het verdelen, dan onthouden ze dat.</span>`);
  if(ms.length){const s=sec(el,'Leden');for(const m of ms){const p=cwP(m);if(!p)continue;row(s,{ic:faceOf(p),t:`${p.first} ${p.last||''}`.trim(),s:`${rolE(m.r)} ${rolN(m.r)} ${crewSk(p)[m.r]}% · trouw ${m.loy}% · ${m.jobs} ${m.jobs===1?'klus':'klussen'} · ${cwStat(m)}`,dots:true,on:()=>memMenu32(m)})}}
  const jl=ms.filter(m=>m.jail&&cwP(m)&&cwP(m).alive!==false);if(jl.length){const s=sec(el,'Iemand bevrijden');for(const m of jl){const p=cwP(m);row(s,{ic:'🔓',t:`${p.first} bevrijden`,s:`Zit in ${m.jail.pr} · nog ${Math.max(0,m.jail.until-S.m)} maanden${m.bv&&m.bv.wk?` · ${m.bv.wk} ${m.bv.wk===1?'week':'weken'} verkend`:''}`,cls:'special',dis:inJail(),dots:true,on:()=>openSheet(`${p.first} bevrijden`,el=>sheetBreak(el,m),true)})}}
  const s=sec(el,'');row(s,{ic:'➕',t:'Iemand aannemen',s:ms.length>=CWMAX?'Je crew is vol':'Uit je vrienden, je bende of de profs van dit jaar',dis:ms.length>=CWMAX||inJail(),dots:true,on:hire32});
  row(s,{ic:'🗑️',t:'De crew opheffen',s:'Iedereen gaat zijns weegs',dots:true,on:()=>ask('Opheffen?',`${cw.n} houdt op te bestaan. Wie nu vastzit, is daar niet blij mee.`,'Opheffen',()=>{for(const m of ms)if(m.jail&&m.loy<60&&typeof dosAdd==='function'&&chance(.4))dosAdd('informant');S.crim.cw=null;L(`${cw.n} gaat uit elkaar.`,'sys');refreshSheet();saveLife()},'bad','🗑️')})}
function hire32(){const cw=CW();if(!S.crim.pros||S.crim.prosY!==year())prosGen();const pool=crewPool().filter(x=>!cwOf(x.p.id));
  modal({title:'Wie neem je aan?',em:'➕',cat:cw.n,text:'Vrienden zijn trouw, maar vaak niet zo goed. Profs zijn goed, maar vragen meer en zijn minder trouw. Bij een vaste crew groeit dat vanzelf.',choices:opts(pool.sort((a,b)=>prest(b.p)-prest(a.p)).slice(0,10).map(x=>{const k=crewSk(x.p);const best=ROLES.map(r=>r[0]).sort((a,b)=>k[b]-k[a])[0];
    return {t:`${x.p.first} ${x.p.last||''}`.trim(),ic:faceOf(x.p),s:`${srcTxt(x.src)} · best als ${rolN(best).toLowerCase()} (${k[best]}%) · ${prestTxt(x.p)}`,on:()=>{closeModal();role32(x,best)}}}))})}
function role32(x,best){modal({title:`Welke rol krijgt ${x.p.first}?`,em:'🎯',cat:CW().n,text:'',choices:opts(ROLES.map(([r,n,e])=>({t:`${e} ${n}`,s:`${crewSk(x.p)[r]}%${r===best?' · zijn beste rol':''}`,on:()=>{closeModal();doAct('Aannemen',()=>{const cw=CW();if(cw.mem.length>=CWMAX)return 'Je crew is al vol.';cwAdd(x,r);return `${x.p.first} hoort er nu bij, als ${n.toLowerCase()}. ${x.src==='huur'?'"Zolang het geld goed is, ben ik er."':'"Eindelijk een vaste ploeg."'}`},true,e)}})))})}
function memMenu32(m){const p=cwP(m),cw=CW();if(!p)return;const k=Math.round(3000*(S.cpi||1));
  const ch=[];
  if(m.jail){ch.push({t:'🔓 Een bevrijding plannen',s:'Zo uitgebreid als een overval',dis:inJail(),on:()=>{closeModal();openSheet(`${p.first} bevrijden`,el=>sheetBreak(el,m),true)}});
    ch.push({t:'👋 Op bezoek gaan',s:S.acts['bz32'+m.id]?'Dit jaar al geweest':'Trouw omhoog',dis:!!S.acts['bz32'+m.id]||inJail(),on:()=>{closeModal();doAct('Bezoek',()=>{S.acts['bz32'+m.id]=1;m.loy=clamp(m.loy+8);return `Je zit tegenover ${p.first} aan een tafeltje in de bezoekzaal. "Ik vergeet niet dat je gekomen bent."`},true,'👋')}});
    ch.push({t:m.fam?'💶 Zijn familie niet meer onderhouden':'💶 Zijn familie onderhouden',s:m.fam?'Scheelt geld, kost trouw':`${fmt(Math.round(6000*(S.cpi||1)))} per jaar · hij blijft trouw`,on:()=>{closeModal();m.fam=!m.fam;if(!m.fam)m.loy=clamp(m.loy-10);toast(m.fam?'Zijn familie krijgt elke maand een envelop':'De enveloppen stoppen');refreshSheet()}})}
  else{ch.push({t:'🔁 Andere rol',s:`Nu: ${rolN(m.r).toLowerCase()}`,on:()=>{closeModal();modal({title:'Welke rol?',em:'🎯',cat:cw.n,text:'',choices:opts(ROLES.map(([r,n,e])=>({t:`${e} ${n}`,s:`${crewSk(p)[r]}%`,cls:r===m.r?'cur':'',on:()=>{closeModal();m.r=r;refreshSheet()}})))})}});
    ch.push({t:'🏋️ Laten trainen',s:S.acts['tr32'+m.id]?'Dit jaar al getraind':`${fmt(k)} · beter in zijn rol`,dis:!!S.acts['tr32'+m.id]||!canPay(k),on:()=>{closeModal();doAct('Trainen',()=>{S.acts['tr32'+m.id]=1;payDirty(k);const s=crewSk(p);s[m.r]=clamp(s[m.r]+ri(4,8),5,99);return `${p.first} oefent een maand lang. ${rolN(m.r)}: nu ${s[m.r]}%.`},true,'🏋️')}})}
  ch.push({t:'🎁 Een bonus geven',s:`${fmt(k)} · trouw omhoog`,dis:!canPay(k),on:()=>{closeModal();doAct('Bonus',()=>{payDirty(k);m.loy=clamp(m.loy+12);return `${p.first} knikt. "Daar kan ik wat mee."`},true,'🎁')}});
  ch.push({t:'🚪 Uit de crew zetten',s:'Hij weet veel van jullie',on:()=>{closeModal();doAct('Eruit',()=>{const txt=m.loy<40&&typeof dosAdd==='function'&&chance(.35)?(dosAdd('informant'),` ${p.first} is boos en gaat praten.`):'';cwDrop(m);return `${p.first} hoort niet meer bij ${cw.n}.${txt}`},true,'🚪')}});
  modal({title:`${p.first} ${p.last||''}`.trim(),em:faceOf(p),cat:cw.n,text:`${rolN(m.r)} · ${crewSk(p)[m.r]}% · trouw ${m.loy}% · ${m.jobs} klussen · ${cwStat(m)}${m.jail?` · zit voor ${m.jail.w}`:''}`,choices:opts(ch)})}

// ---------- 32.3 in de cel ----------
E('c32_opgepakt',{sys:1,need:c=>cwOf(c.id)&&cwOf(c.id).jail,t:'Een crewlid opgepakt',x:c=>{const m=cwOf(c.id),p=cwP(m);return `${p.first} uit ${CW().n} is opgepakt voor ${m.jail.w}. Hij zit nu in ${m.jail.pr}, voor ${Math.round((m.jail.until-S.m)/12)} jaar.`},ch:[
 ['⚖️ Een goede advocaat voor hem betalen',c=>{const m=cwOf(c.id),p=cwP(m);const k=Math.round(15000*(S.cpi||1));if(!canPay(k))return 'Je hebt het geld niet. Hij moet het met een pro-deoadvocaat doen.';payDirty(k);m.loy=clamp(m.loy+10);if(chance(.4)){cwFreeUp(m);return `Je advocaat (${fmt(k)}) vindt een fout in het onderzoek. ${p.first} is vrij en weet wie hem eruit heeft gehaald.`}m.jail.until=Math.max(S.m+3,m.jail.until-ri(6,18));return `Je advocaat (${fmt(k)}) krijgt strafvermindering voor elkaar.`}],
 ['🗺️ Later: een bevrijding plannen',c=>{const m=cwOf(c.id);m.loy=clamp(m.loy+3);return `Je laat hem weten dat je aan iets werkt. Kijk bij je crew: daar kun je een bevrijding plannen.`}],
 ['🤷 Niets doen',c=>{const m=cwOf(c.id);m.loy=clamp(m.loy-15);return 'Hij zit zijn straf maar uit. Hij vraagt zich af waarom je niets doet.'}]]});
E('c32_deal',{sys:1,need:c=>cwOf(c.id)&&cwOf(c.id).jail&&!inJail(),t:'Een deal met justitie',x:c=>{const m=cwOf(c.id),p=cwP(m);return `Via via hoor je dat ${p.first} een aanbod heeft gekregen: strafvermindering als hij vertelt wat hij weet over jou en ${CW().n}.`},ch:[
 ['👋 Meteen op bezoek gaan',c=>{const m=cwOf(c.id),p=cwP(m);if(chance(.35+m.loy/200)){m.loy=clamp(m.loy+15);return `Je kijkt ${p.first} recht aan. Hij schudt zijn hoofd: "Ik ben geen rat." Hij weigert de deal.`}return deal32(m,'Hij kijkt je niet aan. ')}],
 ['💶 Zijn familie geld beloven',c=>{const m=cwOf(c.id),p=cwP(m);const k=Math.round(20000*(S.cpi||1));if(!canPay(k))return deal32(m,'Je hebt het geld niet. ');payDirty(k);m.fam=true;m.loy=clamp(m.loy+20);return `${fmt(k)} gaat naar zijn vrouw en kinderen. ${p.first} weigert de deal.`}],
 ['😠 Laten weten wat er gebeurt als hij praat',c=>{const m=cwOf(c.id),p=cwP(m);kar(-6);if(chance(.55))return `De boodschap komt aan. ${p.first} zwijgt.`;return deal32(m,'Hij is banger voor justitie dan voor jou. ')}],
 ['🔓 Hem er snel uithalen',c=>{const m=cwOf(c.id);m.bvRush=1;return 'Je hebt weinig tijd. Plan bij je crew een bevrijding voordat hij gaat praten.'}]]});
function deal32(m,pre){const p=cwP(m);m.jail.until=Math.max(S.m+3,Math.round(S.m+(m.jail.until-S.m)*.5));if(typeof dosAdd==='function'){dosAdd('informant');dosAdd('informant')}cwDrop(m);S.crim.heat=Math.min(100,(S.crim.heat||0)+20);return `${pre}${p.first} neemt de deal aan. Hij vertelt de recherche alles over jullie klussen. Hij hoort niet meer bij de crew.`}

// ---------- 32.4 bevrijden ----------
const BVI32=[['bew','Bewaking','👮','hoeveel bewakers er zijn en wanneer ze wisselen'],['rou','Routes en tijden','🗓️','wanneer hij vervoerd wordt en welke weg ze nemen'],['bin','Binnenkant','🧱','waar zijn cel is en hoe de luchtplaats eruitziet'],['vlu','Vluchtroutes','🛣️','hoe je wegkomt']];
// [naam, emoji, uitleg, rollen, vaste kosten, momenten, voorwaarde]
const BV32={transport:['Het gevangenentransport overvallen','🚐','Op weg naar de rechtbank of het ziekenhuis. Luid en snel.',['rijden','kracht','oplet'],0,['hinderlaag','bewakers','busje','onverwacht','weg']],
  heli:['Met een helikopter van de luchtplaats','🚁','Spectaculair. Een piloot, een touwladder en een paar minuten.',['rijden','kracht','oplet'],150000,['naderen','luchtplaats','instappen','onverwacht','weg']],
  binnen:['Een uitbraak van binnenuit','🔧','Spullen naar binnen smokkelen; hij breekt zelf uit en jij wacht buiten.',['binnen','rijden','oplet'],0,['smokkel','nacht','muur','weg']],
  bewaker:['Een bewaker omkopen','💶','Een bewaker laat \'s nachts een deur open. Weinig geweld, maar wie vertrouw je?',['binnen','rijden'],40000,['vinden','aanbod','nacht','weg']]};
const BVG32=[['auto','🏎️','Snelle vluchtauto',8000,'Makkelijker wegkomen',0],['stoor','📡','Stoorzender',12000,'Radio\'s van de bewaking werken minder goed',1],['wap','🔫','Echte wapens',10000,'Bewakers luisteren, maar er kunnen doden vallen',1],['unif','🚔','Nep-politie-uniformen',7000,'Verwarring als de politie komt',0],['rook','💨','Rookbommen',3000,'Even niemand die iets ziet',0]];
function bvPlan(m){if(!m.bv||year()-(m.bv.y||0)>=3)m.bv={y:year(),plan:'transport',intel:{bew:0,rou:0,bin:0,vlu:0},wk:0,seen:0,gear:{},crew:{}};return m.bv}
function bvNeed(m){return BV32[bvPlan(m).plan][3]}
function bvPool(m){return crewPool().filter(x=>x.p.id!==m.id)}
function bvCalc(m){const b=bvPlan(m),need=bvNeed(m),pool=bvPool(m);const mem=r=>b.crew[r]==='me'?{p:null,src:'me'}:pool.find(x=>x.p.id===b.crew[r]);for(const r of Object.keys(b.crew))if(!need.includes(r)||!mem(r))delete b.crew[r];
  const mates=need.filter(r=>mem(r)).map(r=>({...mem(r),r}));const skOf=x=>x.src==='me'?mySk25(x.r):crewSk(x.p)[x.r];const q=mates.length?Math.round(mates.reduce((s,x)=>s+skOf(x),0)/mates.length):30;
  const gk=BVG32.filter(g=>b.gear[g[0]]).reduce((s,g)=>s+Math.round(g[3]*(S.cpi||1)*(hasCon('uitrusting')?.7:1)),0)+Math.round(BV32[b.plan][4]*(S.cpi||1)*(m.jail.type==='zwaar'&&b.plan==='bewaker'?2:1));
  const iv=Object.values(b.intel).reduce((a,c)=>a+c,0)/4;return {b,need,mates,q,gk,iv,skOf,open:need.length-mates.length,mem}}
function bvOdds(m){const C=bvCalc(m);const v=C.q*.5+C.iv*.45+(C.b.gear.auto?6:0)+(C.b.gear.stoor?4:0)-(m.jail.type==='zwaar'?18:6)-(S.crim.heat||0)/5+(m.loy-50)/10;return v>=55?['Goede kans','var(--good)']:v>=38?['Te doen','var(--good)']:v>=22?['Riskant','var(--warn)']:['Heel riskant','var(--bad)']}
function sheetBreak(el,m){const p=cwP(m);if(!m.jail){empty(el,`${p?p.first:'Hij'} zit niet meer vast.`);return}const b=bvPlan(m),C=bvCalc(m),[ot,oc]=bvOdds(m);
  card(el,`<h3>🔓 ${he(p.first)} bevrijden</h3>${kv([['Zit in',`${m.jail.pr}${m.jail.type==='zwaar'?' (zwaarbeveiligd)':''}`],['Nog',`${Math.max(0,m.jail.until-S.m)} maanden`],['Zit voor',m.jail.w],['Zijn trouw',m.loy+'%']])}<div class="stat"><span>Inschatting</span><span></span><span class="v" style="color:${oc}">${ot}</span></div><span class="muted">Mislukt het, dan zit jij straks naast hem${m.bvRush?'. En haast is geboden: hij overweegt een deal':''}.</span>`);
  const iv=b.intel;card(el,`<h3>🔭 Verkennen</h3><div class="pstats">${BVI32.map(([k,n,e])=>`<span>${e} ${n}</span><i><b style="width:${iv[k]}%;background:var(--good)"></b></i>`).join('')}</div><span class="muted">${b.wk?`${b.wk} ${b.wk===1?'week':'weken'} verkend${b.seen?`, ${b.seen} keer opgevallen`:''}.`:'Nog niets verkend.'}</span>`);
  const wl=WK25-(S.acts.wk25||0);const sv=sec(el,`Een week verkennen · nog ${Math.max(0,wl)} ${wl===1?'week':'weken'} dit jaar`);
  for(const [k,n,e,d] of BVI32)row(sv,{ic:e,t:n,s:wl<=0?'Je hebt dit jaar genoeg verkend':iv[k]>=100?'Je weet alles':`Uitzoeken ${d}`,dis:wl<=0||iv[k]>=100||inJail(),on:()=>doAct('Verkennen',()=>{S.acts.wk25=(S.acts.wk25||0)+1;b.wk++;iv[k]=Math.min(100,iv[k]+ri(16,28)+Math.round((CR().sk.sluip||10)/6));skUp(['sluip'],1);
    if(chance(clamp(.06+(m.jail.type==='zwaar'?.05:0)+b.seen*.03,.03,.35))){b.seen++;S.crim.heat=Math.min(100,(S.crim.heat||0)+4);return 'Een bewaker noteert je kenteken. Je valt op.'}
    return pick(['Je zit uren in een auto tegenover de poort.','Je gaat op bezoek en telt onderweg de camera\'s.','Een ex-bewaker vertelt je alles, na een paar biertjes.','Je volgt het gevangenentransport op een afstandje.'])+` Je weet nu meer over ${d}.`},true,e)});
  const sp=sec(el,'Het plan');for(const [k,[n,e,d,need,cost]] of Object.entries(BV32)){const lock=k==='heli'&&m.jail.type==='zwaar'?'Boven zwaarbeveiligd hangen netten':'';row(sp,{ic:b.plan===k?'✅':e,t:n,s:lock||`${d}${cost?` Kost ${fmt(cost*(S.cpi||1)*(m.jail.type==='zwaar'&&k==='bewaker'?2:1))}.`:''}`,cls:b.plan===k?'cur':'',dis:!!lock,on:()=>{b.plan=k;refreshSheet()}})}
  row(sp,{ic:'⚖️',t:'Legaal: topadvocaat en hoger beroep',s:m.legal?'Al geprobeerd':`${fmt(Math.round(35000*(S.cpi||1)))} · geen risico voor jou, kleine kans`,dis:!!m.legal||!canPay(35000*(S.cpi||1)),dots:true,on:()=>doAct('Hoger beroep',()=>{m.legal=1;payDirty(Math.round(35000*(S.cpi||1)));m.loy=clamp(m.loy+10);if(chance(.3)){cwFreeUp(m);return `In hoger beroep blijkt het bewijs niet deugdelijk. ${p.first} loopt de rechtbank uit als vrij man.`}m.jail.until=Math.max(S.m+2,m.jail.until-ri(3,12));return 'Het hoger beroep levert wat strafvermindering op. Meer niet.'},true,'⚖️')});
  const sg=sec(el,`Uitrusting${hasCon('uitrusting')?' (via je leverancier, goedkoper)':''}`);for(const g of BVG32){const [k,e,n,c,d,con]=g;const ok=!con||hasCon('uitrusting');row(sg,{ic:b.gear[k]?'✅':e,t:`${n} · ${fmt(Math.round(c*(S.cpi||1)*(hasCon('uitrusting')?.7:1)))}`,s:ok?d:'Alleen via een leverancier (contact)',dis:!ok,on:()=>{b.gear[k]=b.gear[k]?0:1;refreshSheet()}})}
  const sc=sec(el,`Wie doen er mee (${C.mates.length}/${C.need.length})`);const meR=Object.keys(b.crew).find(r=>b.crew[r]==='me');
  for(const r of C.need){const R_=ROLES.find(x=>x[0]===r);const x=C.mem(r);row(sc,{ic:x?(x.src==='me'?'🫵':faceOf(x.p)):R_[2],t:`${R_[1]}: ${x?(x.src==='me'?'jij zelf':x.p.first):'nog niemand'}`,s:x?(x.src==='me'?`${mySk25(r)}%`:`${crewSk(x.p)[r]}%${cwOf(x.p.id)?' · vaste crew':''}`):R_[3],dots:true,on:()=>bvPick(m,r,meR)})}
  const go=sec(el,'');const lack=C.open?`Je hebt nog ${C.open} ${C.open===1?'persoon':'mensen'} nodig.`:!canPay(C.gk)?`Je hebt ${fmt(C.gk)} nodig.`:S.acts.bv32?'Je hebt dit jaar al een poging gedaan.':'';
  row(go,{ic:'🔓',t:'Toeslaan',s:inJail()?'Je zit zelf vast':lack||`${BV32[b.plan][5].length} momenten · een klok tot de politie er is · kosten ${fmt(C.gk)}`,cls:'special',dis:!!lack||inJail(),dots:true,on:()=>bvRun(m)})}
function bvPick(m,role,meR){const b=bvPlan(m);const pool=bvPool(m).filter(x=>!Object.entries(b.crew).some(([r,id])=>r!==role&&id===x.p.id));const R_=ROLES.find(r=>r[0]===role);
  const me=(!meR||meR===role)?[{t:'Ik doe het zelf',ic:'🫵',s:`${mySk25(role)}%`,on:()=>{b.crew[role]='me';closeModal();refreshSheet()}}]:[];
  modal({title:R_[1],em:R_[2],cat:'Bevrijding plannen',text:`Wie ${R_[3]}? Je vaste crew staat bovenaan.`,choices:opts([...me,...pool.sort((x,y)=>(cwOf(y.p.id)?1:0)-(cwOf(x.p.id)?1:0)||crewSk(y.p)[role]-crewSk(x.p)[role]).slice(0,10).map(x=>({t:`${cwOf(x.p.id)?'⭐ ':''}${x.p.first} ${x.p.last||''}`.trim(),ic:faceOf(x.p),s:`${crewSk(x.p)[role]}% · ${srcTxt(x.src)}`,on:()=>{b.crew[role]=x.p.id;closeModal();refreshSheet()}}))])})}

// de bevrijding zelf: dezelfde opzet als een overval (klok, alarm, momenten)
let BV=null;
function bvRun(m){const C=bvCalc(m),b=C.b,P=BV32[b.plan];if(C.open||!canPay(C.gk)||S.acts.bv32||inJail())return;payDirty(C.gk);S.acts.bv32=1;closeSheet();
  const eta=clamp(ri(5,9)-(m.jail.type==='zwaar'?2:0)+Math.round(b.intel.bew/34)+Math.round(b.intel.rou/50),2,12);
  const st=BV={m,p:cwP(m),b,P,mates:C.mates.map(x=>({...x,sk:C.skOf(x)})),q:C.q,gear:{...b.gear},intel:{...b.intel},alarm:0,eta,min:0,hurt:0,dead:0,ev:b.seen*.1,last:'',i:0,pol:0,seq:P[5].map(k=>BVM[k])};
  if(b.plan==='transport'||b.plan==='heli')bvAlarm(st,1);bvNext(st)}
const bsk=(st,r)=>{const x=st.mates.find(y=>y.r===r);return x?x.sk:Math.round(st.q*.7)};
const bnm=(st,r)=>{const x=st.mates.find(y=>y.r===r);return x?(x.src==='me'?'Jij':x.p.first):'Jij'};
function bvAlarm(st,force,txt){if(st.alarm)return;st.alarm=1;if(!force)st.last+=' '+(txt||'Ergens gaat een alarm af.')}
function bvTrip(st,p){if(st.alarm)return;p*=(1-st.intel.bew/220)*(st.gear.stoor?.55:1);if(chance(clamp(p,0,.95)))bvAlarm(st)}
function bvTick(st,n){st.min+=n;if(st.alarm)st.eta-=n}
function bvNext(st){if(BV!==st||!S.alive)return;if(st.alarm&&st.eta<=0&&!st.pol){st.pol=1;return BVM.politie(st)}const f=st.seq[st.i++];if(!f)return bvEnd(st,'ok');f(st)}
function bvM(st,o){const clock=st.alarm?(st.eta>0?`<b style="color:${st.eta<=2?'var(--bad)':'var(--warn)'}">⏱️ Politie over ${st.eta} min</b>`:`<b style="color:var(--bad)">🚨 De politie is er</b>`):'<b style="color:var(--good)">🔕 Nog geen alarm</b>';
  const t=(st.last?st.last.trim()+' ':'')+o.x;st.last='';
  modal({title:o.t,em:o.em,cat:`🔓 ${st.p.first} bevrijden · moment ${Math.min(st.i,st.seq.length)} van ${st.seq.length}`,text:t,html:`<div class="muted" style="margin:6px 0 2px">${clock} · ${st.min} min bezig${st.hurt?' · 🤕 gewond':''}</div>`,
    choices:opts(o.ch.filter(c=>!c.c||c.c(st)).map(c=>({t:c.t,s:c.s||'',on:()=>{closeModal();const r=c.f(st);if(r!=='wait')bvNext(st)}})),false)})}
const bvShot=st=>{if(chance(.4)){st.dead++;kar(-15);return ' Er valt een schot. Een bewaker blijft liggen.'}st.ev+=.15;return ' Er valt een schot. Iemand raakt gewond.'};
const toWeg=st=>{st.i=st.seq.indexOf(BVM.weg)};
const BVM={
 // het transport
 hinderlaag:st=>bvM(st,{t:'De hinderlaag',em:'🚐',x:`${st.intel.rou>=50?'Precies op tijd':'Na een uur wachten'} komt het gevangenentransport de hoek om. In het busje zit ${st.p.first}.`,ch:[
  {t:'🚛 Een vrachtwagen dwars op de weg',s:`${bnm(st,'rijden')} · rijden ${bsk(st,'rijden')}%`,f:st=>{bvTick(st,1);if(chance(pr25(.65,bsk(st,'rijden'))))st.last='Het busje remt keihard en staat stil.';else{st.hurt+=ri(5,15);bvTick(st,2);st.last='Het busje probeert eromheen te rijden en ramt de berm. Iedereen zit klem, ook jullie.'}}},
  {t:'📍 Een spijkermat op de weg',s:`${bnm(st,'oplet')} · uitkijk ${bsk(st,'oplet')}%`,f:st=>{bvTick(st,2);if(chance(pr25(.6,bsk(st,'oplet'))))st.last='Vier lekke banden. Het busje slingert en stopt.';else{st.eta=Math.max(1,st.eta-2);st.last='De chauffeur ziet hem net op tijd en belt meteen om hulp.'}}},
  {t:'🚑 Een nep-ongeluk',s:'Minder geweld, de bewakers stappen zelf uit',f:st=>{bvTick(st,3);st.calm=1;st.last='Een auto ligt op zijn kant op de weg. De bewakers stappen uit om te helpen.'}}]}),
 bewakers:st=>bvM(st,{t:'De bewakers',em:'👮',x:st.P[1]==='🚁'?'Op de luchtplaats rennen bewakers naar buiten. Een van hen pakt zijn portofoon.':`${st.calm?'Twee bewakers lopen naar het "ongeluk".':'Twee bewakers springen uit het busje.'} Hun handen gaan naar hun riem.`,ch:[
  {t:'🔫 Wapens trekken: "Liggen!"',s:`${bnm(st,'kracht')} · kracht ${bsk(st,'kracht')}%${st.gear.wap?' · echte wapens':''}`,f:st=>{bvTick(st,1);kar(-4);st.ev+=.1;if(chance(pr25(.7,bsk(st,'kracht'))))st.last='Ze laten zich op de grond zakken.'+(st.gear.wap&&chance(.06)?bvShot(st):'');else{st.hurt+=ri(5,15);st.last='Een van de bewakers verzet zich.'+(st.gear.wap&&chance(.35)?bvShot(st):' Na een worsteling ligt hij op de grond.')}}},
  {t:'💨 Een rookbom',s:st.gear.rook?'Niemand ziet nog iets':'Je hebt geen rookbommen',c:st=>!!st.gear.rook,f:st=>{bvTick(st,1);st.last='Witte rook overal. De bewakers hoesten en tasten in het rond.';st.ev=Math.max(0,st.ev-.1)}},
  {t:'🗣️ Rustig praten',s:`Praten ${S.sk.sociaal||0}%`,f:st=>{bvTick(st,2);if(chance(pr25(.5,S.sk.sociaal||0)))st.last='"Niemand hoeft hier gewond te raken." Ze steken hun handen op.';else{st.eta=Math.max(1,st.eta-2);st.last='Ze luisteren niet en roepen versterking op.'}}}]}),
 busje:st=>{const kq=bsk(st,'kraken');return bvM(st,{t:'De achterdeur van het busje',em:'🚪',x:`${st.p.first} zit achterin, achter een stalen deur.`,ch:[
  {t:'🔓 Het slot kraken',s:`${bnm(st,'kraken')} · ${kq}% · minigame`,f:st=>{MGS.slot(f=>{bvTick(st,f>=.6?2:4);if(f<.3){bvTick(st,2);st.last='Het slot wil niet. Uiteindelijk wrikken jullie de deur met een koevoet open.'}else st.last='De deur zwaait open.';bvNext(st)});return 'wait'}},
  {t:'🔑 De sleutel van de bewaker afpakken',s:`${bnm(st,'kracht')} · ${bsk(st,'kracht')}%`,f:st=>{bvTick(st,2);if(chance(pr25(.6,bsk(st,'kracht'))))st.last='De sleutel zit aan zijn riem. Klik.';else{bvTick(st,3);st.last='Hij gooit de sleutelbos in de sloot. Jullie zoeken drie minuten.'}}},
  {t:'🧨 Opblazen',s:'Snel, maar gevaarlijk voor wie erin zit',f:st=>{bvTick(st,1);if(chance(.2)){st.phurt=1;st.last=`De knal is te hard. ${st.p.first} komt bloedend naar buiten.`}else st.last='Met een klap vliegt de deur open.'}}]})},
 // de helikopter
 naderen:st=>bvM(st,{t:'Laag over de stad',em:'🚁',x:`${bnm(st,'rijden')==='Jij'?'Jij vliegt':bnm(st,'rijden')+' vliegt'} de helikopter laag over de daken naar ${st.m.jail.pr}.`,ch:[
  {t:'🛩️ Onder de radar blijven',s:`${bnm(st,'rijden')} · ${bsk(st,'rijden')}% · minigame`,f:st=>{MGS.vlucht(f=>{bvTick(st,3);if(f<.4){st.eta=Math.max(1,st.eta-2);st.last='Een verkeerstoren ziet jullie op de radar.'}else st.last='Niemand let op één helikopter meer.';bvNext(st)},1.2);return 'wait'}},
  {t:'📻 Doen alsof je een traumaheli bent',s:'Brutaal',f:st=>{bvTick(st,2);if(chance(.55))st.last='De luchtverkeersleiding geeft je zelfs voorrang.';else{st.eta=Math.max(1,st.eta-2);st.last='"Welk ziekenhuis?" Je hebt geen antwoord.'}}}]}),
 luchtplaats:st=>bvM(st,{t:'Boven de luchtplaats',em:'🪜',x:`Onder je staan gevangenen te luchten. Ergens daartussen: ${st.p.first}. Bewakers rennen naar buiten.`,ch:[
  {t:'🪜 Laag hangen met een touwladder',s:`${bnm(st,'rijden')} · ${bsk(st,'rijden')}%`,f:st=>{bvTick(st,2);if(chance(pr25(.62,bsk(st,'rijden'))))st.last='De ladder bungelt een meter boven de grond.';else{bvTick(st,2);st.last='De wind trekt aan de helikopter. Het duurt veel te lang.'}}},
  {t:'🛬 Echt landen',s:'Makkelijker instappen, maar ze kunnen bij je',f:st=>{bvTick(st,1);st.land=1;if(chance(.35)){st.hurt+=ri(5,15);st.last='Een bewaker grijpt je been. Met een trap ben je hem kwijt.'}else st.last='De wielen raken het beton.'}},
  {t:'🔫 Waarschuwingsschoten',s:'Afstand houden',c:st=>!!st.gear.wap,f:st=>{bvTick(st,1);kar(-8);st.ev+=.2;st.last='De bewakers duiken weg.'+(chance(.12)?bvShot(st):'')}}]}),
 instappen:st=>bvM(st,{t:`${st.p.first} moet erin`,em:'🏃',x:`${st.p.first} rent naar ${st.land?'de helikopter':'de ladder'}. ${pick(['Twee bewakers zitten hem op de hielen.','Een andere gevangene probeert mee te rennen.','Hij struikelt bijna.'])}`,ch:[
  {t:'🙌 Hem omhoog trekken',s:`${bnm(st,'kracht')} · ${bsk(st,'kracht')}%`,f:st=>{bvTick(st,1);if(chance(pr25(.6+(st.land?.15:0),bsk(st,'kracht'))))st.last='Je grijpt zijn hand. Hij is binnen!';else{st.phurt=1;bvTick(st,2);st.last='Hij valt van de ladder, staat weer op, en haalt het toch. Zijn arm staat raar.'}}},
  {t:'🧍 Wachten op die ene andere gevangene',s:'Hij wil mee. Meer gedoe, meer chaos',f:st=>{bvTick(st,2);st.extra=1;st.last='Twee man aan boord. De bewakers weten niet wie ze eerst moeten pakken.'}}]}),
 // van binnenuit
 smokkel:st=>bvM(st,{t:'Spullen naar binnen',em:'📦',x:`${st.p.first} heeft een vijl, een nagemaakte sleutel en kleren voor buiten nodig.`,ch:[
  {t:'👋 Via een bezoek',s:`${bnm(st,'binnen')} · ${bsk(st,'binnen')}%`,f:st=>{if(chance(pr25(.6,bsk(st,'binnen'))))st.last='Verstopt in een fotolijstje. Niemand kijkt.';else{st.found=1;st.last='Bij de controle wordt het gevonden.'}}},
  {t:'🍰 In een taart (echt)',s:'Klassiek. Iedereen lacht erom. Daarom werkt het misschien',f:st=>{if(chance(.45))st.last='De bewaker lacht om de taart en geeft hem gewoon door.';else{st.found=1;st.last='"Een vijl in een taart? Serieus?" Hij snijdt hem open.'}}},
  {t:'👮 Via een omgekochte bewaker',s:`${fmt(Math.round(8000*(S.cpi||1)))}`,c:()=>canPay(8000*(S.cpi||1)),f:st=>{payDirty(Math.round(8000*(S.cpi||1)));if(chance(.8))st.last='De bewaker brengt het tas en al naar zijn cel.';else{st.found=1;st.last='De bewaker houdt het geld én meldt het.'}}}]}),
 nacht:st=>{if(st.found){bvEnd(st,'found');return}bvM(st,{t:'De nacht van de uitbraak',em:'🌙',x:st.P[1]==='💶'?`Om drie uur 's nachts gaat de deur van ${st.p.first}s cel open, zoals afgesproken.`:`Om drie uur 's nachts zaagt ${st.p.first} de laatste tralie door.`,ch:[
  {t:'🙏 Hopen dat hij langs de bewakers komt',s:'Minigame',f:st=>{MGS.bewaker(f=>{bvTick(st,4);if(f>=.5)st.last=`${st.p.first} sluipt door de gang. Niemand ziet hem.`;else bvAlarm(st,0,`Een bewaker op ronde ziet ${st.p.first}. "STAAN BLIJVEN!" Het alarm gaat.`);bvNext(st)});return 'wait'}},
  {t:'💡 Afleiding: brandalarm laten afgaan',s:'Iedereen wordt wakker, ook de bewakers',f:st=>{bvTick(st,2);bvAlarm(st,0,'Het brandalarm loeit door het hele gebouw.');st.eta+=3;st.last+=' In de chaos glipt hij naar buiten.'}}]})},
 muur:st=>bvM(st,{t:'Over de muur',em:'🧱',x:`Jij staat buiten met een ladder. Binnen rent ${st.p.first} over het binnenterrein.`,ch:[
  {t:'🪜 De ladder tegen de muur',s:`${bnm(st,'oplet')} · uitkijk ${bsk(st,'oplet')}%`,f:st=>{bvTick(st,2);if(chance(pr25(.62+st.intel.bin/400,bsk(st,'oplet'))))st.last='Hij klimt over de muur en springt op het gras.';else{st.phurt=1;bvTrip(st,.6);st.last='Hij blijft haken in het prikkeldraad. Met een gescheurde jas en een bloedende arm komt hij eroverheen.'}}},
  {t:'🪢 Een touw over de muur gooien',s:'Stiller',f:st=>{bvTick(st,3);if(chance(.6))st.last='Het touw houdt. Hij is eroverheen.';else{bvTrip(st,.7);st.last='Het touw schuurt over de muur. Een camera draait jullie kant op.'}}}]}),
 // een bewaker omkopen
 vinden:st=>bvM(st,{t:'De juiste bewaker',em:'🔎',x:`Je moet een bewaker in ${st.m.jail.pr} vinden die geld nodig heeft.`,ch:[
  {t:'💳 Iemand met schulden',s:`${bnm(st,'binnen')} · ${bsk(st,'binnen')}%`,f:st=>{if(chance(pr25(.6+st.intel.bew/300,bsk(st,'binnen'))))st.last='Een bewaker met een gokprobleem en drie aanmaningen. Perfect.';else{st.ev+=.2;st.last='De bewaker die je benadert, kijkt je wantrouwig aan.'}}},
  {t:'💔 Iemand die net gescheiden is',s:'Heeft geld nodig, en een hekel aan zijn baas',f:st=>{if(chance(.55))st.last='Hij luistert. Hij zegt niet nee.';else{st.ev+=.2;st.last='"Ik doe aan zulke dingen niet mee." Hij loopt weg.'}}}]}),
 aanbod:st=>bvM(st,{t:'Het aanbod',em:'💶',x:`Je zit met de bewaker in een wegrestaurant. Het geld ligt in een envelop op tafel.`,ch:[
  {t:'💶 Het hele bedrag in één keer',s:'Hij kan er ook mee weglopen',f:st=>{if(chance(.75))st.last='Hij stopt de envelop in zijn jas. "Donderdag. Drie uur."';else{st.found=1;st.last='Twee weken later hoor je niets meer. Je geld is weg, en hij heeft het gemeld.'}}},
  {t:'✂️ De helft nu, de helft erna',s:'Hij moet zich aan de afspraak houden',f:st=>{if(chance(.85))st.last='"Fair." Hij knikt. "Donderdag."';else{st.found=1;st.last='Hij neemt de helft aan en gaat meteen naar zijn leidinggevende.'}}},
  {t:'😠 Hem onder druk zetten',s:'Je weet waar hij woont',f:st=>{kar(-8);if(chance(.6))st.last='Hij wordt bleek. "Ik doe het."';else{st.found=1;st.last='Hij gaat naar de politie. Met jouw foto.'}}}]}),
 onverwacht:st=>{const k=pick(['honden','overplaatsing','herkend','extra']);
  if(k==='honden')return bvM(st,{t:'De hondenbrigade',em:'🐕',x:'In de verte hoor je honden blaffen.',ch:[{t:'🏃 Doorrennen',s:'Sneller zijn dan de honden',f:st=>{bvTick(st,1);if(chance(.6))st.last='Jullie halen het.';else{st.phurt=1;st.last=`Een hond grijpt ${st.p.first} bij zijn been. Hij rukt zich los.`}}},{t:'💨 Rookbom',s:'Honden ruiken door rook heen. Of niet?',c:st=>!!st.gear.rook,f:st=>{bvTick(st,1);st.last='De honden blijven verward staan.'}}]});
  if(k==='overplaatsing')return bvM(st,{t:'Een verrassing',em:'📋',x:`Een bewaker roept iets in zijn portofoon over "${st.p.first}". Ze weten iets.`,ch:[{t:'⏩ Meteen door',s:'Haast',f:st=>{st.eta=Math.max(1,st.eta-2);st.last='Jullie versnellen alles.'}},{t:'🧊 Kalm blijven',s:'Misschien is het niets',f:st=>{bvTick(st,2);st.last='Het blijkt over iets anders te gaan. Pff.'}}]});
  if(k==='herkend')return bvM(st,{t:'Herkend',em:'😳',x:'Een van de bewakers kijkt je recht aan. "Ik ken jou."',ch:[{t:'🤐 Niets zeggen',f:st=>{st.ev+=.3;bvTick(st,1);st.last='Hij onthoudt je gezicht. Dat zie je.'}},{t:'😠 Dreigen',s:'Hij weet waar je woont, jij weet waar hij woont',f:st=>{kar(-5);st.ev+=chance(.5)?.1:.3;bvTick(st,1);st.last='Hij slikt.'}}]});
  return bvM(st,{t:'Een tweede gevangene',em:'🧍',x:`Een medegevangene van ${st.p.first} rent mee. "Neem me mee!"`,ch:[{t:'✅ Meenemen',s:'Een gunst in de onderwereld',f:st=>{st.extra=1;bvTick(st,1);repAdd(3);st.last='Hij springt erbij. Hij belooft je een gunst.'}},{t:'❌ Achterlaten',f:st=>{bvTick(st,1);st.last='Hij blijft schreeuwend achter. Dat trekt de aandacht.';st.eta=Math.max(1,st.eta-1)}}]})},
 politie:st=>bvM(st,{t:'De politie is er',em:'🚓',x:'Sirenes van alle kanten. Een politiewagen blokkeert de weg.',ch:[
  {t:'🙌 Overgeven',f:st=>{bvEnd(st,'caught',.9);return 'wait'}},
  {t:'🏃 Een andere route',s:`Vluchtroutes ${st.intel.vlu}%`,f:st=>{if(chance(clamp(.25+st.intel.vlu/300+bsk(st,'oplet')/400,.15,.7))){st.last='Via een fietspad en een weiland zijn jullie ze kwijt.';st.chase=1;toWeg(st)}else{bvEnd(st,'caught',1.2);return 'wait'}}},
  ...(st.gear.unif?[{t:'🚔 Doen alsof jullie zelf politie zijn',s:'Nep-uniformen',f:st=>{if(chance(.5)){st.last='"Collega\'s! Hij ging die kant op!" Het werkt.';toWeg(st)}else{bvEnd(st,'caught',1.3);return 'wait'}}}]:[]),
  ...(st.gear.wap?[{t:'🔫 Je een weg naar buiten schieten',s:'Heel gevaarlijk. Voor iedereen.',f:st=>{kar(-25);st.ev+=.4;if(chance(.1)){bvEnd(st,'dead');return 'wait'}if(chance(.4)){st.dead++;st.cop=1}st.hurt+=ri(10,30);if(chance(.4)){st.last=`Kogels slaan in het asfalt.${st.cop?' Een agent gaat neer.':''} Jullie komen erdoor.`;st.chase=2;toWeg(st)}else{bvEnd(st,'caught',2);return 'wait'}}}]:[])]}),
 weg:st=>{const dq=bsk(st,'rijden'),dn=bnm(st,'rijden');const hot=st.alarm||st.chase;return bvM(st,{t:'Wegkomen',em:'🚗',x:hot?`${st.p.first} zit naast je in de auto. Sirenes in de verte.`:`${st.p.first} zit naast je. Niemand heeft nog iets gemerkt.`,ch:[
  {t:'🏎️ Plankgas',s:`${dn} · rijden ${dq}%${hot?' · minigame':''}`,f:st=>{if(!hot){bvEnd(st,'ok');return 'wait'}MGS.vlucht(f=>{skUp(['rijd'],2);if(f>=.5||chance(.18+st.intel.vlu/250+(st.gear.auto?.15:0)+dq/500))bvEnd(st,'ok');else bvEnd(st,'caught',1.15)},Math.max(.3,1.8*(1.3-dq/100)+(st.chase===2?1:0)-(st.gear.auto?.5:0)-st.intel.vlu/150));return 'wait'}},
  {t:'🔄 Een wisselauto',s:st.intel.vlu>=30?'Je weet waar hij staat':'Je hebt de route niet goed verkend',f:st=>{if(chance(hot?clamp(.35+st.intel.vlu/180,.3,.9):.95))bvEnd(st,'ok');else bvEnd(st,'caught',1.1);return 'wait'}},
  {t:'🏚️ Meteen naar een schuiladres',s:'Dichtbij, maar ze zoeken eerst in de buurt',f:st=>{if(chance(hot?.45+st.intel.vlu/300:.9))bvEnd(st,'ok');else bvEnd(st,'caught',1.1);return 'wait'}}]})}};
function bvEnd(st,how,mult=1){if(BV!==st)return;BV=null;const m=st.m,p=st.p,cw=CW();if(st.hurt)hea(-st.hurt);if(st.phurt&&p)p.hl=Math.max(10,(p.hl||80)-20);
  for(const x of st.mates){const mm=x.p&&cwOf(x.p.id);if(mm){mm.jobs++;mm.loy=clamp(mm.loy+4)}}
  const who=`bevrijding van ${p.first} ${p.last||''}`.trim()+(st.dead?(st.cop?' en doodslag op een agent':' met dodelijke afloop'):'');
  if(how==='found'){m.jail.until+=ri(6,18);m.loy=clamp(m.loy+5);S.crim.heat=Math.min(100,(S.crim.heat||0)+10);doAct('Bevrijding',()=>`Het plan is ontdekt voordat het begon. ${p.first} krijgt extra straf en wordt beter bewaakt. Jij blijft buiten schot, voor nu.`,true,'📋');m.bv=null;return}
  if(how==='dead'){doAct('Bevrijding',()=>{L(`Tijdens de ${who} kom je om in een vuurgevecht met de politie.`,'bad big');die('een vuurgevecht met de politie');return 'Het vuurgevecht duurt maar een paar tellen.'},false,'💀');return}
  if(how==='caught'){m.jail.until+=ri(6,24);m.loy=clamp(m.loy+15);m.bv=null;repAdd(3);const mm=Math.round(ri(24,72)*mult+st.dead*ri(96,180)*(st.cop?1.5:1)+(st.gear.wap?ri(6,24):0));L(`De ${who} mislukt. Je wordt opgepakt.`,'bad');Q.push({id:'s_arrest',c:{w:`Poging tot ${who}`,m:mm,minor:false,fine:0}});processQ();return}
  doAct('Bevrijding',()=>{cwFreeUp(m);m.hide=year()+2;m.loy=100;m.bvRush=0;m.jobs++;cw.jobs++;repAdd(20+(m.jail&&m.jail.type==='zwaar'?10:0));S.crim.heat=Math.min(100,(S.crim.heat||0)+30+(st.dead?25:0));kar(st.dead?-20:-8);hap(10);
    S.crim.open.push({w:who,m:ri(36,84)+st.dead*ri(96,180),a:ageY(),ev:Math.round(clamp(st.ev,0,1)*100)/100,h25:1});if(typeof dosAdd==='function'&&st.ev>.3)dosAdd(pick(['camera','getuige']));
    MS(`Bevrijdde ${p.first} uit de gevangenis`,2);for(const x of st.mates)if(x.src!=='me'&&!cwOf(x.p.id))H25().bt.push({id:x.p.id,n:x.p.first,y:year(),risk:.15,w:who,src:x.src});
    return `${st.min} minuten na het begin rijden jullie weg. ${st.p.first} ${st.phurt?'is gewond, maar ':''}is vrij.${st.extra?' Er is ook een tweede gevangene meegekomen.':''} Hij duikt twee jaar onder en daarna is hij weer van ${cw.n}. Hij zal dit nooit vergeten.${st.dead?' Er is iemand omgekomen. Dit wordt een grote zaak.':''}`},true,'🔓')}

// ---------- elk jaar ----------
F8.year.push(()=>{if(!S.alive)return;const cw=CW();if(!cw)return;let ev=0;
  for(const m of cw.mem.slice()){const p=cwP(m);if(!p||p.alive===false){cwDrop(m,p?`${p.first} is overleden. ${cw.n} is een lid kwijt.`:'');continue}
    if(m.jail){if(S.m>=m.jail.until){cwFreeUp(m);L(`${p.first} is vrij en meldt zich weer bij ${cw.n}.`,'good');m.loy=clamp(m.loy+(m.fam?10:-5));continue}
      if(m.fam){const k=Math.round(6000*(S.cpi||1));if(canPay(k))payDirty(k);else{m.fam=false;m.loy=clamp(m.loy-15)}}else m.loy=clamp(m.loy-4);
      if(!ev&&!inJail()&&m.loy<50&&chance(.3+(m.bvRush?.2:0))){ev=1;Q.push({id:'c32_deal',c:{id:m.id}})}continue}
    if(m.hide>year())continue;
    if(m.src==='huur'){const k=Math.round(ri(1500,3000)*(S.cpi||1));if(canPay(k))payDirty(k);else m.loy=clamp(m.loy-12)}
    if(m.loy<15){cwDrop(m,`${p.first} heeft er genoeg van en verlaat ${cw.n}.`);if(typeof dosAdd==='function'&&chance(.3))dosAdd('informant');continue}
    if(!ev&&chance(.05*(1.6-m.loy/100))){ev=1;cwJail(m,ri(12,54),pick(['een inbraak','een overval op een juwelier','drugshandel','een vechtpartij','heling']));Q.push({id:'c32_opgepakt',c:{id:m.id}})}}});
// ---------- in het misdaadscherm ----------
crRow=(f=>function(s,cr){f.apply(this,arguments);if(cr.id==='afpersing'){const cw=CW();const j=cw?cw.mem.filter(m=>m.jail).length:0;row(s,{ic:cw?cw.em:'🦅',t:cw?cw.n:'Een vaste crew',s:ageY()<18?'Vanaf 18 jaar':cw?`${cw.mem.length} leden · ${cw.jobs} klussen${j?` · 🔒 ${j} vast`:''}`:'Steeds dezelfde mensen voor je klussen',dis:ageY()<18,dots:true,on:()=>openSheet(cw?cw.n:'Vaste crew',sheetCrew,true)})}})(crRow);
