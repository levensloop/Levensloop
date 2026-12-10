/* ================= FASE 40: het grote imperium =================
   40.1 smokkelroutes (EMP().rt): een route van een bronland naar een haven, met een manier (container, vrachtwagen, speedboot, koeriers)
        en een lading; elk jaar inkomsten, kans op een vangst (e40_vangst); een havenmedewerker omkopen verlaagt het risico
   40.2 illegale gokhallen (EMP().gk): achterkamer, gokhal, ondergronds casino; inkomsten en een kans op een inval (e40_gokinval), gokschuld (e40_gokschuld)
   40.3 beschermgeld (EMP().bg): zaken in jouw buurt die betalen; soms weigert er een (e40_zaak)
   40.4 het kartel in het buitenland (EMP().ab): een filiaal in een ander land met een lokale partner; oorlog of politie daar (e40_buitenland)
   40.5 het scherm Je imperium; de jaarhaak rekent alles uit (in de cel: met opvolger 60%, zonder 25% en je kunt zaken kwijtraken); hooguit één imperium-gebeurtenis per jaar
   Alles op spelniveau: geen echte werkwijzen, alleen keuzes, kansen en gevolgen. */

const EMP=()=>{const C=S.crim;if(!C.emp40)C.emp40={rt:[],gk:[],bg:[],ab:[],tot:0,y:{}};return C.emp40};
const PORT40={NL:'Rotterdam',BE:'Antwerpen',DE:'Hamburg',UK:'Felixstowe',US:'Miami',CA:'Vancouver',FR:'Marseille',IT:'Gioia Tauro',ES:'Algeciras',AU:'Sydney',JP:'Yokohama',BR:'Santos',MX:'Manzanillo',ZA:'Durban',TR:'Mersin',MA:'Tanger Med',ID:'Tanjung Priok'};
const LAD40={coke:['❄️','Cocaïne','Zuid-Amerika',1.3],hasj:['🍫','Hasj','Noord-Afrika',1],sigaretten:['🚬','Sigaretten','Oost-Europa',.6],namaak:['👜','Namaakmerken','Azië',.5]};
const WAY40={container:['🚢','Container',150000,[250,500],.15,250],vrachtwagen:['🚛','Vrachtwagen',60000,[80,160],.18,160],boot:['🚤','Speedboot',90000,[120,250],.22,200],koerier:['🧳','Koeriers',30000,[40,80],.12,120]};
const GOK40={achter:['🃏','Een achterkamer',15000,[20,40],.08,120],hal:['🎰','Een gokhal',60000,[60,120],.12,160],casino:['🎲','Een ondergronds casino',200000,[180,350],.15,250]};
const ZAAK40=['Snackbar De Hoek','Kapsalon Bella','Restaurant Napoli','Nachtclub Neon','Shishalounge Sultan','Autobedrijf Snel','Belwinkel Global','Café Het Anker','Sportschool Iron','Nagelstudio Glam','Pizzeria Roma','Coffeeshop Groen'];
const cpiK=v=>Math.round(v*(S.cpi||1));
const repE=()=>CR().rep||0;

// ---------- het scherm ----------
function sheetEmp40(el){const E_=EMP(),y=E_.y||{};const tot=(y.rt||0)+(y.gk||0)+(y.bg||0)+(y.ab||0);
  card(el,`<h3>👑 Je imperium</h3><span class="muted">Vorig jaar: ${fmt(tot)} zwart geld${tot?` (routes ${fmt(y.rt||0)}, gokken ${fmt(y.gk||0)}, beschermgeld ${fmt(y.bg||0)}, buitenland ${fmt(y.ab||0)})`:''}. In totaal verdiend: ${fmt(E_.tot||0)}.</span>`);
  // routes
  {const s=sec(el,'🚢 Smokkelroutes');for(const r of E_.rt){const W=WAY40[r.w],G=LAD40[r.l];row(s,{ic:W[0],t:`${G[1]} uit ${G[2]} → ${r.port}`,s:`${W[1]}${r.ins?' · havenmedewerker omgekocht':''}${r.stil>=year()?' · ligt stil':''} · ${r.v} vangsten`,dots:true,on:()=>rtMenu40(r)})}
    if(!E_.rt.length)empty(s,repE()<120?'Pas als je bekend genoeg bent (reputatie 120).':'Nog geen eigen route.');
    if(repE()>=120&&E_.rt.length<4)row(s,{ic:'➕',t:'Een nieuwe route opzetten',s:S.acts.rt40?'Dit jaar al gedaan':`Via de haven van ${PORT40[S.p.country]||'de stad'}`,dis:!!S.acts.rt40,dots:true,on:newRt40})}
  // gokhallen
  {const s=sec(el,'🎰 Gokhallen');for(const g of E_.gk){const T=GOK40[g.k];row(s,{ic:T[0],t:g.n,s:`${T[1].replace(/^Een /,'')}${g.dicht>=year()?' · gesloten na een inval':''}`})}
    if(repE()>=120)row(s,{ic:'➕',t:'Een gokhal openen',s:S.acts.gk40?'Dit jaar al gedaan':'Een achterkamer, een gokhal of een casino',dis:!!S.acts.gk40,dots:true,on:newGk40});else if(!E_.gk.length)empty(s,'Pas als je bekend genoeg bent (reputatie 120).')}
  // beschermgeld
  {const s=sec(el,'🛡️ Beschermgeld');const pay=E_.bg.filter(z=>z.st==='betaalt');row(s,{ic:'🏪',t:`${pay.length} ${pay.length===1?'zaak betaalt':'zaken betalen'}`,s:pay.length?pay.map(z=>z.n).slice(0,4).join(', ')+(pay.length>4?' …':''):'Nog niemand',dots:!!E_.bg.length,on:E_.bg.length?()=>bgList40():null});
    const ok=repE()>=100&&(CW()||S.crim.org||famIn39().some(y=>y.x.r==='spierballen'));
    row(s,{ic:'🚪',t:'Een zaak in je buurt bezoeken',s:!ok?'Je hebt een crew, bende of spierballen nodig (reputatie 100)':S.acts.bg40>=2?'Genoeg voor dit jaar':'Ze betalen voor "bescherming"',dis:!ok||(S.acts.bg40||0)>=2||E_.bg.length>=10,on:newBg40})}
  // buitenland
  {const s=sec(el,'🌍 Het kartel in het buitenland');for(const a of E_.ab)row(s,{ic:flagOf(a.cc),t:`${COUNTRIES[a.cc].n}`,s:`Partner ${a.p} · ${a.st==='actief'?'actief':a.st}`});
    if(repE()>=400&&E_.rt.length)row(s,{ic:'➕',t:'Een filiaal openen in het buitenland',s:S.acts.ab40?'Dit jaar al gedaan':`${fmt(cpiK(500000))} · een lokale partner`,dis:!!S.acts.ab40||!canPay(cpiK(500000))||E_.ab.length>=3,dots:true,on:newAb40});else if(!E_.ab.length)empty(s,'Pas voor de grote jongens: reputatie 400 en een eigen smokkelroute.')}}
const flagOf=cc=>{try{return flag(cc)}catch(e){return '🏳️'}};

// ---------- 40.1 routes ----------
function newRt40(){const ch=[];for(const [w,W] of Object.entries(WAY40))for(const [l,G] of Object.entries(LAD40)){if(ch.length>=8)break;if((w==='container'&&l==='namaak')||(w==='koerier'&&l==='sigaretten'))continue;const k=cpiK(W[2]);if(l!=='coke'&&l!=='hasj'&&w!=='container'&&w!=='vrachtwagen')continue;
    ch.push({t:`${W[1]} met ${G[1].toLowerCase()}`,ic:W[0],s:repE()<W[5]?`Reputatie ${W[5]} nodig`:`${fmt(k)} · ${G[2]} → ${PORT40[S.p.country]} · ${fmt(cpiK(W[3][0]*1000*G[3]))}–${fmt(cpiK(W[3][1]*1000*G[3]))} per jaar`,dis:repE()<W[5]||!canPay(k),on:()=>{closeModal();doAct('Route opzetten',()=>{S.acts.rt40=1;payDirty(k);const r={id:uid(),w,l,port:PORT40[S.p.country]||'de haven',ins:0,v:0,stil:0,y:year()};EMP().rt.push(r);repAdd(8);return `De eerste ${W[1].toLowerCase()} komt aan in ${r.port}. ${pick(['Niemand kijkt ervan op.','Een havenarbeider kijkt net te lang.','Alles volgens plan.'])}`},true,W[0])}})}
  modal({title:'Een nieuwe route',em:'🚢',cat:'Je imperium',text:`Hoe en wat breng je binnen via ${PORT40[S.p.country]||'de haven'}? Meer lading is meer geld, maar ook meer risico.`,choices:opts(ch)})}
function rtMenu40(r){const W=WAY40[r.w],G=LAD40[r.l];const ik=cpiK(25000);modal({title:`${G[1]} → ${r.port}`,em:W[0],cat:'Smokkelroute',text:`Kans op een vangst per jaar: ${Math.round(rtRisk40(r)*100)}%.`,choices:opts([
  {t:`Een havenmedewerker omkopen (${fmt(ik)})`,ic:'🧑‍🏭',s:r.ins?'Al gedaan':'Minder kans op een vangst',dis:!!r.ins||!canPay(ik),on:()=>{closeModal();doAct('Havenmedewerker',()=>{payDirty(ik);if(chance(.75)){r.ins=1;return 'Een kraanmachinist weet voortaan welke container hij niet moet laten controleren.'}dosAdd('tip','omkoping in de haven');return 'De man pakt het geld aan en belt daarna de douane.'},true,'🧑‍🏭')}},
  {t:'Een jaar stilleggen',ic:'⏸️',s:'Geen inkomsten, geen risico',dis:r.stil>=year(),on:()=>{closeModal();r.stil=year();toast('De route ligt een jaar stil');refreshSheet()}},
  {t:'De route opheffen',ic:'🗑️',s:'Voorgoed',on:()=>{closeModal();EMP().rt=EMP().rt.filter(x=>x!==r);toast('Route opgeheven');refreshSheet()}}])})}
function rtRisk40(r){return clamp(WAY40[r.w][4]-(r.ins?.06:0)-(hasNet('douane')?.07:0)+(rcOn()?NM().rc.obs/1000:0)+DOS().ev/500+(S.crim.mol38&&!S.crim.mol38.gone&&!S.crim.mol38.found?.05:0),.03,.6)}
E('e40_vangst',{sys:1,need:c=>EMP().rt.some(r=>r.id===c.id),t:'Een vangst',x:c=>{const r=EMP().rt.find(x=>x.id===c.id);const G=LAD40[r.l];return `Het journaal opent met een grote vangst in ${r.port}: ${G[1].toLowerCase()}, verstopt in ${r.w==='container'?'een container met bananen':r.w==='vrachtwagen'?'een vrachtwagen vol meubels':r.w==='boot'?'een speedboot op de rivier':'de bagage van drie reizigers'}. Het is jouw lading.`},ch:[
 ['🙋 Iemand de schuld laten nemen',c=>{const r=EMP().rt.find(x=>x.id===c.id);r.v++;const cw=CW();const m=cw&&cw.mem.find(x=>!x.jail);if(m&&typeof cwJail==='function'){cwJail(m,ri(48,120),'een vangst in de haven');const p=cwP(m);return `${p?p.first:'Iemand van je crew'} neemt het op zich. ${p&&p.g==='v'?'Ze':'Hij'} krijgt jaren. Jouw naam valt niet.`}dosAdd('getuige','een vangst in de haven');return 'Er is niemand om de schuld op te nemen. De recherche kijkt nu naar jou.'}],
 ['⏸️ De route een jaar stilleggen',c=>{const r=EMP().rt.find(x=>x.id===c.id);r.v++;r.stil=year()+1;r.ins=0;return 'Je zet alles stil tot het rustig is. Je havenmedewerker durft niet meer.'}],
 ['🤷 Gewoon doorgaan',c=>{const r=EMP().rt.find(x=>x.id===c.id);r.v++;const v=dosAdd('tip','een vangst in de haven');if(r.v>=3){EMP().rt=EMP().rt.filter(x=>x!==r);return `De derde vangst. De route is verbrand: niemand wil er nog aan meewerken. Je dossier groeit: +${v}%.`}return `Verlies nemen hoort erbij. Je dossier groeit: +${v}%.`}]]});

// ---------- 40.2 gokhallen ----------
function newGk40(){const ch=Object.entries(GOK40).map(([k,T])=>{const c=cpiK(T[2]);return {t:T[1],ic:T[0],s:repE()<T[5]?`Reputatie ${T[5]} nodig`:`${fmt(c)} · ${fmt(cpiK(T[3][0]*1000))}–${fmt(cpiK(T[3][1]*1000))} per jaar`,dis:repE()<T[5]||!canPay(c),on:()=>{closeModal();doAct('Gokhal',()=>{S.acts.gk40=1;payDirty(c);const pool=k==='achter'?ZAAK40.map(z=>`De achterkamer van ${z}`):k==='hal'?['Gokhal Fortuna','Lucky Seven','Gokhal De Jackpot','Het Klavertje','Gokhal Goudkust']:['Club Royale','De Kelder','Casino Noir','Het Paleis','Casino Nachtvlinder'];const free=pool.filter(x=>!EMP().gk.some(g=>g.n===x));const n=pick(free.length?free:pool);EMP().gk.push({id:uid(),k,n,y:year(),dicht:0});repAdd(5);return `${n} is open. De eerste avond zit het vol met mensen die niet willen dat hun vrouw weet waar ze zijn.`},true,T[0])}}});
  modal({title:'Een gokhal openen',em:'🎰',cat:'Je imperium',text:'Geld verdienen aan mensen die denken dat ze gaan winnen.',choices:opts(ch)})}
E('e40_gokinval',{sys:1,need:c=>EMP().gk.some(g=>g.id===c.id),t:'Inval',x:c=>{const g=EMP().gk.find(x=>x.id===c.id);return `De politie valt binnen bij ${g.n}. Tafels, geld, gasten: alles op foto.`},ch:[
 ['💼 Een stroman de schuld geven',c=>{const g=EMP().gk.find(x=>x.id===c.id);g.dicht=year()+1;cash(-Math.min(Math.max(0,S.money),cpiK(15000)));return `Op papier is ${g.n} van een neef van een neef. Hij krijgt een boete, jij hoort er niets meer over. De zaak is een jaar dicht.`}],
 ['🏛️ Je wethouder laten bellen',c=>{const g=EMP().gk.find(x=>x.id===c.id);return 'Binnen een week is alles weer open. Er was "een administratieve fout".'},()=>hasNet('wethouder')],
 ['🗑️ Sluiten en verder',c=>{EMP().gk=EMP().gk.filter(x=>x.id!==c.id);const v=dosAdd('getuige','een illegale gokhal');return `Je sluit de zaak voorgoed. Je dossier groeit: +${v}%.`}]]});
E('e40_gokschuld',{sys:1,need:()=>EMP().gk.length>0,t:'Een gokschuld',x:c=>`${c.n}, een vaste klant, staat ${fmt(c.d)} in het krijt bij je zaak. "Ik kan het niet betalen. Echt niet."`,ch:[
 ['🤝 Kwijtschelden',c=>{kar(3);return `${c.n} huilt van opluchting. In de buurt zeggen ze dat je een hart hebt.`}],
 ['🛠️ Laten afwerken',c=>{dirtyIn(Math.round(c.d*.5),1);return `${c.n} werkt het af: rijden, opslaan, dingen die niemand anders wil doen.`}],
 ['👊 Laten innen',c=>{kar(-6);S.crim.heat=clamp((S.crim.heat||0)+5);if(chance(.7)){dirtyIn(c.d,1);return `Twee van je mensen gaan langs. De volgende dag ligt het geld er.`}dosAdd('getuige','afpersing van een gokker');return `${c.n} gaat naar de politie.`}]]});

// ---------- 40.3 beschermgeld ----------
function newBg40(){const E_=EMP();if(E_.bg.length>=10){toast('Je hebt genoeg zaken');return}const free=ZAAK40.filter(n=>!E_.bg.some(z=>z.n===n));if(!free.length){toast('Elke zaak in de buurt betaalt al');return}const n=pick(free);
  doAct('Beschermgeld',()=>{S.acts.bg40=(S.acts.bg40||0)+1;const sp=famIn39().some(y=>y.x.r==='spierballen');if(chance(clamp(.45+repE()/800+(sp?.1:0)+(S.crim.org?.1:0),.2,.9))){const pay=cpiK(ri(6,24)*1000);E_.bg.push({n,pay,st:'betaalt',y:year()});repAdd(3);return `De eigenaar van ${n} kijkt naar je mensen, dan naar zijn ruiten. Hij betaalt: ${fmt(pay)} per jaar.`}
    const v=dosAdd('getuige','afpersing van een winkelier');return `De eigenaar van ${n} wijst naar de deur. "Ik bel de politie." En dat doet hij. Je dossier groeit: +${v}%.`},true,'🚪')}
function bgList40(){const E_=EMP();modal({title:'Beschermgeld',em:'🛡️',cat:'Je imperium',text:E_.bg.map(z=>`${z.n}: ${z.st==='betaalt'?fmt(z.pay)+' per jaar':z.st}`).join(' · '),choices:[{t:'OK',cls:'go',on:closeModal}]})}
E('e40_zaak',{sys:1,need:c=>EMP().bg.some(z=>z.n===c.n&&z.st==='betaalt'),t:'Hij betaalt niet meer',x:c=>`De eigenaar van ${c.n} heeft genoeg van je. "Geen cent meer. Doe maar wat je wilt."`,ch:[
 ['🪟 Een raam laten ingooien',c=>{const z=EMP().bg.find(x=>x.n===c.n);S.crim.heat=clamp((S.crim.heat||0)+4);if(chance(.65))return `De volgende ochtend ligt er glas op de stoep. Die middag ligt het geld klaar.`;z.st='naar de politie';dosAdd('getuige','vernieling bij een winkelier');return 'Hij doet aangifte, met camerabeelden.'}],
 ['🔥 Brand laten stichten (spelregel)',c=>{const z=EMP().bg.find(x=>x.n===c.n);z.st='afgebrand';kar(-12);S.crim.heat=clamp((S.crim.heat||0)+15);const v=dosAdd('dna','brandstichting');for(const x of EMP().bg)if(x.st==='betaalt')x.pay=Math.round(x.pay*1.15);return `${c.n} brandt die nacht af. Niemand raakt gewond. De rest van de straat betaalt voortaan meer, en sneller. Je dossier groeit: +${v}%.`}],
 ['💸 Korting geven',c=>{const z=EMP().bg.find(x=>x.n===c.n);z.pay=Math.round(z.pay*.6);return 'Je halveert bijna het bedrag. Hij betaalt weer, mopperend.'}],
 ['🚶 Laten gaan',c=>{const z=EMP().bg.find(x=>x.n===c.n);z.st='gestopt';repAdd(-4);for(const x of EMP().bg)if(x.st==='betaalt'&&chance(.15))x.st='gestopt';return 'Je laat het gaan. Andere winkeliers hebben het gezien.'}]]});

// ---------- 40.4 buitenland ----------
function newAb40(){const own=S.p.country;const pool=Object.keys(COUNTRIES).filter(cc=>cc!==own&&!EMP().ab.some(a=>a.cc===cc));const ch=pool.slice().sort(()=>Math.random()-.5).slice(0,4).map(cc=>({t:COUNTRIES[cc].n,ic:flagOf(cc),s:`${PORT40[cc]||''} · ${['BR','MX','ZA','ID','MA','TR'].includes(cc)?'veel geld, veel geweld':['US','UK','AU','CA','JP'].includes(cc)?'strenge politie':'een rustige markt'}`,on:()=>{closeModal();doAct('Filiaal',()=>{S.acts.ab40=1;payDirty(cpiK(500000));const g=pick(['m','v']);const q=mkPerson('partner',g,S.m-ri(30,50)*12);EMP().ab.push({cc,p:`${q.first} ${q.last}`,st:'actief',y:year()});repAdd(20);MS(`Opende een kartelfiliaal in ${COUNTRIES[cc].n}`,1);return `${q.first} ${q.last} wordt je partner in ${COUNTRIES[cc].n}. Jouw naam opent daar nu deuren, en wekt vijanden.`},true,flagOf(cc))}}));
  modal({title:'Een filiaal in het buitenland',em:'🌍',cat:'Je imperium',text:'Een lokale partner regelt het daar. Jij levert, jullie delen.',choices:opts(ch)})}
E('e40_buitenland',{sys:1,need:c=>EMP().ab.some(a=>a.cc===c.cc&&a.st==='actief'),t:'Problemen in het buitenland',x:c=>{const a=EMP().ab.find(x=>x.cc===c.cc);return c.k==='oorlog'?`In ${COUNTRIES[c.cc].n} is een lokale bende de oorlog begonnen tegen ${a.p}, jouw partner.`:`De politie in ${COUNTRIES[c.cc].n} heeft ${a.p} opgepakt. Er valt een naam in het verhoor: de jouwe.`},ch:[
 ['💰 Geld en mensen sturen',c=>{const a=EMP().ab.find(x=>x.cc===c.cc);const k=cpiK(100000);payDirty(Math.min(k,Math.max(0,S.money)));if(chance(.6))return c.k==='oorlog'?`Je stuurt versterking. ${a.p} wint de oorlog, en is je wat schuldig.`:`De beste advocaten van het land. ${a.p} is binnen een maand vrij.`;a.st=c.k==='oorlog'?'verloren':'opgerold';return c.k==='oorlog'?'Het helpt niet. Het filiaal is weg.':'Het helpt niet. Je partner gaat jaren de cel in, en je filiaal ook.'}],
 ['🚪 Het filiaal opgeven',c=>{const a=EMP().ab.find(x=>x.cc===c.cc);a.st='opgegeven';return `Je trekt je terug uit ${COUNTRIES[c.cc].n}. ${a.p} zal het je niet vergeven.`}],
 ['🤷 Afwachten',c=>{const a=EMP().ab.find(x=>x.cc===c.cc);if(chance(.4))return 'Het waait over.';a.st=c.k==='oorlog'?'verloren':'opgerold';if(c.k!=='oorlog')dosAdd('getuige','een buitenlandse partner praat');return c.k==='oorlog'?'Je partner verliest. Het filiaal is weg.':'Je partner praat. Interpol kent nu je naam.'}]]});

// ---------- 40.5 de jaarhaak ----------
F8.year.push(()=>{if(!S.alive||!S.crim.emp40)return;const E_=EMP();const y={rt:0,gk:0,bg:0,ab:0};const sp=S.crim.fam39&&S.crim.fam39.succ&&P(S.crim.fam39.succ);const jl=inJail();const mul=jl?(sp&&sp.alive?.6:.25):1;
  for(const r of E_.rt){if(r.stil>=year())continue;const W=WAY40[r.w],G=LAD40[r.l];if(!jl&&chance(rtRisk40(r))&&!Q.some(q=>/^e40_/.test(q.id))){Q.push({id:'e40_vangst',c:{id:r.id}});continue}y.rt+=cpiK(ri(W[3][0],W[3][1])*1000*G[3])}
  for(const g of E_.gk){if(g.dicht>=year())continue;const T=GOK40[g.k];y.gk+=cpiK(ri(T[3][0],T[3][1])*1000);if(!jl&&chance(T[4]*(hasNet('wethouder')?.5:1))&&!Q.some(q=>/^e40_/.test(q.id)))Q.push({id:'e40_gokinval',c:{id:g.id}})}
  for(const z of E_.bg)if(z.st==='betaalt')y.bg+=z.pay;
  for(const a of E_.ab)if(a.st==='actief')y.ab+=cpiK(ri(200,600)*1000);
  for(const k in y)y[k]=Math.round(y[k]*mul);const tot=y.rt+y.gk+y.bg+y.ab;E_.y=y;
  if(tot){dirtyIn(tot,1);E_.tot=(E_.tot||0)+tot;S.crim.heat=clamp((S.crim.heat||0)+Math.min(15,Math.round(tot/cpiK(100000))));L(`👑 Je imperium leverde dit jaar ${fmt(tot)} zwart geld op${jl?(sp&&sp.alive?`, met ${sp.first} aan het roer`:', met niemand aan het roer'):''}.`,'sys')}
  if(jl&&!(sp&&sp.alive)){for(const g of E_.gk)if(chance(.3)){g.lost=1}E_.gk=E_.gk.filter(g=>!g.lost);for(const z of E_.bg)if(z.st==='betaalt'&&chance(.3))z.st='gestopt'}
  if(jl||Q.some(q=>/^e40_/.test(q.id)))return;
  const pay=E_.bg.filter(z=>z.st==='betaalt');if(pay.length&&chance(.18)){Q.push({id:'e40_zaak',c:{n:pick(pay).n}});return}
  if(E_.gk.length&&chance(.12)){Q.push({id:'e40_gokschuld',c:{n:mkPerson('klant',pick(['m','v']),S.m-ri(30,60)*12).first,d:cpiK(ri(5,40)*1000)}});return}
  const ab=E_.ab.filter(a=>a.st==='actief');if(ab.length&&chance(.15))Q.push({id:'e40_buitenland',c:{cc:pick(ab).cc,k:pick(['oorlog','politie'])}})});
sheetCrime=(f=>function(el){const r=f.apply(this,arguments);try{if(ageY()>=18&&(repE()>=100||S.crim.emp40)){const s=[...el.querySelectorAll('.shead')].find(h=>/Vijanden/.test(h.textContent));const box=s?s.parentNode:sec(el,'👑 Imperium');const E_=S.crim.emp40;const n=E_?E_.rt.length+E_.gk.length+E_.bg.filter(z=>z.st==='betaalt').length+E_.ab.filter(a=>a.st==='actief').length:0;
  row(box,{ic:'👑',t:'Je imperium',s:n?`${n} onderdelen · vorig jaar ${fmt(Object.values(E_.y||{}).reduce((a,b)=>a+b,0))}`:'Smokkelroutes, gokhallen, beschermgeld, het buitenland',on:()=>{EMP();openSheet('Je imperium',sheetEmp40,true)}})}}catch(e){}return r})(sheetCrime);
EVMETA.e40_vangst=['Imperium','🚢'];EVMETA.e40_gokinval=['Imperium','🎰'];EVMETA.e40_gokschuld=['Imperium','🃏'];EVMETA.e40_zaak=['Imperium','🏪'];EVMETA.e40_buitenland=['Imperium','🌍'];

// ---------- 40.6 je drugshandel telt als werk (vraag Thijmen 10 dec) ----------
// staat onder Werk, geeft je titel onder je naam (als je geen gewone baan hebt) en telt als baan (geen uitkering, niet "werkzoekend")
const drugJob40=()=>!!(S.alive&&S.crim&&S.crim.dr&&S.crim.dr.on&&!inJail()&&ageY()>=16);
function drugTitle40(){const d=S.crim.dr,kl=d.kl||0;const route=S.crim.emp40&&S.crim.emp40.rt.some(r=>r.l==='coke');return route||kl>=80?'Drugsbaron':kl>=30?'Groothandelaar':kl>=10?'Drugshandelaar':'Dealer'}
F8.sub.push(()=>{if(!drugJob40()||S.job)return '';const A=AREA27[S.crim.dr.area];return `${drugTitle40()}${A?' · '+A[0].toLowerCase():''}`});
F8.job.push(el=>{if(!drugJob40())return false;const d=S.crim.dr,A=AREA27[d.area];row(el,{ic:'💊',t:drugTitle40(),s:`Eigen drugshandel · ${d.kl||0} vaste klanten${A?' · '+A[0].toLowerCase():''}`,cls:'cur',on:()=>openSheet('Drugshandel',sheetDrugs,true)});return true});
F8.busy.push(()=>drugJob40());
