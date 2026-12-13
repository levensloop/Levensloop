/* ================= FASE 48: bezit 2.0, alles wat je koopt is van jou =================
   Vraag Thijmen (13 dec): "Als je je geld ergens aan uitgeeft zoals eilanden moet dit ook als bezit komen te staan, auto's enzo ook.
   Breid bezittingen uit." Keuzes: luxe met risico, beveiliging, macht kopen (fase 47), je mensen.
   48.1 één overzicht (Bezit): naast huizen, voertuigen en spullen nu ook verhuurpanden, bedrijven, panden en kunst via witwassen en
        je luxe, met de waarde van alles bij elkaar (ownGroups, sheetOwnCat en openOwn omwikkeld)
   48.2 luxe (S.lux48, LUX48): privé-eiland, landgoed, voetbalclub, renstal; elk met uitbreidingen (UP48), onderhoud per jaar,
        soms opbrengst; luxe valt op: een leefstijl die niet past bij je inkomen trekt de FIOD en het opsporingsteam aan
   48.3 beveiliging (S.bev48: lw lijfwachten, auto gepantserd, sh schuilplaatsen, bunker): bev48() 0 tot 0,9 maakt aanslagen
        (fase 45) minder gevaarlijk; een bunker geeft meer kans om te ontsnappen bij een inval (fase 44)
   48.4 je mensen trainen (ORG().tr48 0–3): dealers verkopen meer, trouw omhoog */

const LUX48={
 eiland:{n:'Privé-eiland',em:'🏝️',p:25000000,o:.02,min:18,txt:'Een eigen eiland met strand, palmen en niemand die vragen stelt'},
 landgoed:{n:'Landgoed',em:'🏰',p:12000000,o:.02,min:18,txt:'Een kasteel met bossen, weilanden en stallen'},
 club:{n:'Voetbalclub',em:'⚽',p:80000000,o:.04,min:21,txt:'Een eigen profclub: status, publiek en veel geld dat in en uit gaat'},
 renstal:{n:'Renstal met racepaarden',em:'🐎',p:3000000,o:.12,min:18,txt:'Racepaarden die prijzen winnen (of niet)'}};
const UP48={
 eiland:[['haven','⚓','Een eigen haven',2000000,'Je jacht ligt voor de deur'],['baan','🛬','Een landingsbaan',5000000,'Je jet landt op je eigen eiland'],['villa','🏡','Een villa met personeel',8000000,'Leven als een koning'],['bunker','🛡️','Een bunker',4000000,'Veilig bij een aanslag, en een uitweg bij een inval']],
 landgoed:[['wijn','🍇','Een wijngaard',6000000,'Je eigen wijn: elk jaar een opbrengst'],['stal','🐴','Stallen en paarden',2000000,'Rijden en fokken'],['kapel','⛪','Een eigen kapel',1000000,'Voor een bruiloft of een begrafenis met stijl']],
 club:[['stadion','🏟️','Een nieuw stadion',60000000,'Meer publiek, meer opbrengst'],['spits','⭐','Een sterspeler kopen',25000000,'Meer kans op een prijs']],
 renstal:[['kampioen','🏆','Een kampioenspaard',4000000,'Veel meer kans op de grote prijzen']]};
const CLUB48={NL:60,BE:40,DE:250,UK:400,FR:150,ES:300,IT:200,US:350,MX:80,BR:120,CA:60,AU:40,JP:60,TR:90,ZA:30,ID:30,MA:20};
const LX=()=>{if(!Array.isArray(S.lux48))S.lux48=[];return S.lux48};
const luxP48=k=>cpiK(k==='club'?(CLUB48[S.p.country]||80)*1e6:LUX48[k].p);
const luxVal48=()=>LX().reduce((s,x)=>s+(x.value||0),0);
netWorth=(f=>function(){return f.apply(this,arguments)+(S&&Array.isArray(S.lux48)?luxVal48():0)})(netWorth);

// ---------- 48.1 één overzicht ----------
ownGroups=(f=>function(){const G=f.apply(this,arguments);try{
  if((S.re||[]).length)G.push({k:'re48',n:'Verhuurpanden',ic:'🏘️',list:S.re.slice(),val:S.re.reduce((t,p)=>t+(p.value||0),0)});
  if(LX().length)G.push({k:'lux48',n:'Luxe',ic:'🏝️',list:LX().slice(),val:luxVal48()});
  if((S.biz||[]).length)G.push({k:'biz48',n:'Bedrijven',ic:'🏢',list:S.biz.slice(),val:S.biz.reduce((t,b)=>t+Math.round((b.value||0)*(b.eq||100)/100),0)});
  const w=S.crim&&S.crim.ww;if(w&&(w.vg.length||w.art.length))G.push({k:'ww48',n:'Panden en kunst (witwassen)',ic:'🖼️',list:w.vg.concat(w.art),val:w.vg.concat(w.art).reduce((t,x)=>t+(x.v||0),0)});
  }catch(e){}return G})(ownGroups);
sheetOwnCat=(f=>function(el,k){if(!['re48','lux48','biz48','ww48'].includes(k))return f.apply(this,arguments);const g=ownGroups().find(g=>g.k===k);if(!g||!g.list.length){empty(el,'Hier heb je niets meer van.');return}
  card(el,kv([['Aantal',String(g.list.length)],['Totale waarde',fmt(g.val)]]));const s=sec(el,g.n);
  for(const x of g.list){if(k==='re48')row(s,{ic:'🏘️',t:x.name||'Pand',s:`Waarde ${fmt(x.value)}${x.mort?` · hypotheek ${fmt(x.mort)}`:''}`,on:()=>openSheet(x.name||'Pand',el=>sheetRE(el,x),true)});
    else if(k==='lux48')row(s,{ic:x.em,t:x.name,s:`Waarde ${fmt(x.value)} · ${(UP48[x.k]||[]).filter(u=>x.up&&x.up[u[0]]).length} van ${(UP48[x.k]||[]).length} uitgebouwd`,on:()=>openSheet(x.name,el=>sheetLux48(el,x.id),true)});
    else if(k==='biz48')row(s,{ic:(typeof BIZEM!=='undefined'&&BIZEM[x.type])||'🏢',t:x.name,s:`Waarde ${fmt(Math.round((x.value||0)*(x.eq||100)/100))}`,on:()=>openSheet(x.name,el=>sheetBiz(el,x),true)});
    else row(s,{ic:x.em||'🏚️',t:x.n,s:`Gekocht voor ${fmt(x.v)} in ${x.y} · verkopen via Witwassen`,on:()=>openSheet('Witwassen',sheetLaunder,true)})}})(sheetOwnCat);
openOwn=(f=>function(x){if(LX().includes(x)){openSheet(x.name,el=>sheetLux48(el,x.id),true);return}if((S.re||[]).includes(x)){openSheet(x.name||'Pand',el=>sheetRE(el,x),true);return}if((S.biz||[]).includes(x)){openSheet(x.name,el=>sheetBiz(el,x),true);return}return f.apply(this,arguments)})(openOwn);
sheetAssets=(f=>function(el){const r=f.apply(this,arguments);try{const a=ageY();if(a<18)return r;const g=[...el.querySelectorAll('.shead')].find(h=>h.textContent==='Geld');const s=g?g.parentNode:sec(el,'Luxe');
  const lx=LX().length,b=bev48();row(s,{ic:'🏝️',t:'Luxe',s:lx?`${lx} ${lx===1?'ding':'dingen'} · ${fmt(luxVal48())}`:'Een eiland, een landgoed, een voetbalclub, racepaarden',dis:inJail(),on:()=>openSheet('Luxe',sheetLuxShop48,true)});
  row(s,{ic:'🛡️',t:'Beveiliging',s:b?`${Math.round(b*100)}% bescherming`:'Lijfwachten, een gepantserde auto, schuilplaatsen, een bunker',dis:inJail(),on:()=>openSheet('Beveiliging',sheetBev48,true)})}catch(e){}return r})(sheetAssets);

// ---------- 48.2 luxe ----------
function sheetLuxShop48(el){const a=ageY();card(el,`<h3>🏝️ Luxe</h3><span class="muted">Alles wat je hier koopt, staat bij je bezit. Pas op: een leefstijl die niet past bij je inkomen valt op${S.crim&&(S.crim.dirty||0)>0?', zeker als je met zwart geld betaalt':''}.</span>`);
  if(LX().length){const s=sec(el,'Van jou');for(const x of LX())row(s,{ic:x.em,t:x.name,s:`Waarde ${fmt(x.value)}`,on:()=>openSheet(x.name,el=>sheetLux48(el,x.id),true)})}
  const s=sec(el,'Te koop');for(const k in LUX48){const L_=LUX48[k],p=luxP48(k);row(s,{ic:L_.em,t:L_.n,s:a<L_.min?`Vanaf ${L_.min} jaar`:`${fmt(p)} · ${L_.txt}`,dis:a<L_.min||!canPay(p)||inJail(),dots:true,on:()=>buyLux48(k)})}}
function buyLux48(k){const L_=LUX48[k],p=luxP48(k);ask(`${L_.n} kopen?`,`${fmt(p)}. Onderhoud: zo'n ${fmt(Math.round(p*L_.o))} per jaar.`,'Kopen',()=>doAct('Luxe',()=>{payDirty(p);const nm=k==='eiland'?`${L_.n} bij ${pick(['de Seychellen','de Bahama\'s','Sardinië','Thailand','de Malediven','Kroatië'])}`:k==='club'?`${pick(['FC','SC','Sporting','Real','Atletico'])} ${pick(['Nova','Victoria','Fortuna','Olympia','Union','Royal'])}`:k==='landgoed'?`Kasteel ${pick(['Heuvelrust','Valkenburgh','Ravenstein','Oostwoud','Moerland'])}`:L_.n;
  const x={id:uid(),k,name:nm,em:L_.em,value:Math.round(p*.85),y:year(),up:{}};LX().push(x);sus48(p);MS(`Kocht ${L_.n.toLowerCase()}`,p>=cpiK(50e6)?2:1);hap(10);if(k==='club')S.fame=clamp((S.fame||0)+10);
  return `${nm} is van jou. ${L_.txt}.${(S.crim&&S.crim.org41)?' De mensen die op je letten, schrijven het op.':''}`},true,L_.em))}
function sheetLux48(el,id){const x=LX().find(y=>y.id===id);if(!x){empty(el,'Dit is niet meer van jou.');return}const L_=LUX48[x.k];
  card(el,`<h3>${x.em} ${he(x.name)}</h3><span class="muted">${L_.txt} · waarde ${fmt(x.value)} · onderhoud ${fmt(Math.round(x.value*L_.o))} per jaar${x.last?` · vorig jaar: ${he(x.last)}`:''}</span>`);
  const s=sec(el,'Uitbouwen');for(const u of UP48[x.k]||[]){const [uk,ic,t,c,txt]=u;const k=cpiK(c);row(s,{ic,t,s:x.up[uk]?`✓ ${txt}`:`${fmt(k)} · ${txt}`,dis:!!x.up[uk]||!canPay(k)||inJail(),dots:!x.up[uk],on:()=>doAct(t,()=>{payDirty(k);x.up[uk]=1;x.value+=Math.round(k*.8);sus48(k);if(uk==='bunker')BV48().bunker=1;return `${t}: klaar. ${txt}.`},true,ic)})}
  const s2=sec(el,'');const sv=Math.round(x.value*.9);row(s2,{ic:'💶',t:'Verkopen',s:`Voor zo'n ${fmt(sv)} op je rekening`,dots:true,dis:inJail(),on:()=>ask('Verkopen?',`${x.name} gaat weg voor ${fmt(sv)}.`,'Verkopen',()=>{S.lux48=LX().filter(y=>y!==x);cash(sv);if(S.crim&&S.crim.ww&&typeof wwSusp==='function')wwSusp(4,'luxe');if(x.up.bunker&&!LX().some(y=>y.up&&y.up.bunker))BV48().bunker=0;closeSheet();toast(`${x.name} verkocht`)})})}
// valt op: de FIOD en het opsporingsteam
const crook48=()=>!!(S.crim&&((S.crim.dirty||0)>0||S.crim.org41||(S.crim.ww&&(S.crim.ww.tot||0)>0)));
function sus48(v){try{if(!S.crim||!crook48())return;const job=(S.job&&S.job.sal)||0;const legit=job+(S.biz||[]).reduce((t,b)=>t+Math.max(0,b.profit||0),0);if(v<legit*3)return;const x=Math.min(15,Math.round(v/cpiK(4e6)));if(S.crim.ww||x>3){WW().v=clamp((WW().v||0)+x)}if(typeof OT==='function'&&OT()&&OT().st>=0)OT().pts+=Math.min(10,Math.round(v/cpiK(20e6)))}catch(e){}}
F8.year.push(()=>{try{if(!S.alive||!Array.isArray(S.lux48)||!S.lux48.length)return;let up=0,inc=0;const lines=[];
  for(const x of S.lux48){const L_=LUX48[x.k];if(!L_)continue;up+=Math.round(x.value*L_.o);x.last='';
    if(x.k==='landgoed'&&x.up.wijn){const w=cpiK(ri(300,900)*1000);inc+=w;x.last=`wijn ${fmt(w)}`}
    if(x.k==='renstal'){const big=x.up.kampioen?.35:.15;if(chance(big)){const w=cpiK(ri(200,5000)*1000);inc+=w;x.last=`prijzengeld ${fmt(w)}`;lines.push(`🐎 Je paard wint een grote race: ${fmt(w)}.`)}else x.last='geen grote prijs'}
    if(x.k==='club'){const r=R()+(x.up.spits?.1:0)+(x.up.stadion?.05:0);const res=r>.95?'kampioen':r>.6?'een goed seizoen':r>.25?'een middelmatig seizoen':'degradatiegevaar';const d=Math.round(x.value*(r>.95?.12:r>.6?.03:r>.25?-.02:-.08));inc+=d;x.value=Math.max(Math.round(luxP48('club')*.3),x.value+Math.round(d/2));x.last=`${res} (${d>=0?'+':''}${fmt(d)})`;if(r>.95){lines.push(`⚽ ${x.name} wordt kampioen! Het hele land kent je naam.`);S.fame=clamp((S.fame||0)+8);hap(15)}
      if(S.crim&&S.crim.ww)S.crim.ww.cap48=year()}}
  const net=inc-up;if(net>=0)cash(net);else{if(S.money>=-net)S.money+=net;else payDirty(Math.min(-net,Math.max(0,(S.crim&&S.crim.dirty)||0)))}
  L(`🏝️ Je luxe kostte ${fmt(up)} aan onderhoud${inc?` en leverde ${fmt(inc)} op`:''}.`,'sys');for(const l of lines)L(l,'good');
  // valt op, elk jaar een beetje
  if(S.crim&&(S.crim.org41||S.crim.dirty>0)){const lv=luxVal48();if(lv>cpiK(10e6)){const job=(S.job&&S.job.sal)||0;if(lv>job*20){WW().v=clamp((WW().v||0)+Math.min(10,Math.max(1,Math.round(lv/cpiK(10e6)))));if(typeof OT==='function'&&OT()&&OT().st>=0)OT().pts+=Math.min(6,Math.round(lv/cpiK(50e6)))}}}}catch(e){console.warn(e)}});
// een voetbalclub is ook een wasmachine: extra ruimte bij witwassen
sheetLaunder=(f=>function(el){const r=f.apply(this,arguments);try{const c=LX().find(x=>x.k==='club');if(!c||!(S.crim&&S.crim.dirty>100))return r;const left=Math.max(0,cpiK(20e6)-(S.acts.club48||0));const s=sec(el,'Via je voetbalclub');
  row(s,{ic:'⚽',t:c.name,s:left?`Nog ${fmt(left)} dit jaar · transfers en sponsoring · 15% kosten · valt op bij grote bedragen`:'Dit jaar al genoeg',dis:!left||inJail(),dots:true,on:()=>amountModal('Via je club',Math.min(S.crim.dirty,left),x=>doAct('Witwassen',()=>{x=Math.round(x);S.crim.dirty-=x;S.acts.club48=(S.acts.club48||0)+x;const got=Math.round(x*.85);cash(got);WW().tot+=got;wwSusp(3+x/cpiK(4e6),'club');return `Een paar opvallend dure transfers en een sponsor uit het buitenland. ${fmt(x)} zwart wordt ${fmt(got)} schoon.`},true,'⚽'))})}catch(e){}return r})(sheetLaunder);

// ---------- 48.3 beveiliging ----------
const BV48=()=>{if(!S.bev48)S.bev48={lw:0,auto:0,sh:0,bunker:0};return S.bev48};
function bev48(){const b=S.bev48;if(!b)return 0;const bunk=b.bunker||(Array.isArray(S.lux48)&&S.lux48.some(x=>x.up&&x.up.bunker));return Math.min(.9,(b.lw||0)*.04+(b.auto?.15:0)+(b.sh||0)*.04+(bunk?.2:0))}
function sheetBev48(el){const b=BV48(),p=Math.round(bev48()*100);
  card(el,`<h3>🛡️ Beveiliging · ${p}%</h3><span class="muted">Hoe hoger, hoe kleiner de kans dat een aanslag lukt (tot 90%). Lijfwachten en schuilplaatsen kosten elk jaar geld.</span>${bar(p,p>=60?'var(--good)':p>=30?'var(--warn)':'var(--bad)')}`);
  const s=sec(el,'Je beveiliging');const kL=cpiK(120000),kS=cpiK(1000000),kA=cpiK(400000),kB=cpiK(5000000);
  row(s,{ic:'🕴️',t:`Lijfwachten: ${b.lw}`,s:`+1 voor ${fmt(kL)} per jaar · elk 4% · hooguit 10`,dis:b.lw>=10||!canPay(kL)||inJail(),dots:true,on:()=>{payDirty(kL);b.lw++;toast(`${b.lw} lijfwachten`);refreshSheet()}});
  if(b.lw)row(s,{ic:'➖',t:'Een lijfwacht minder',s:'Bespaart elk jaar geld',on:()=>{b.lw--;refreshSheet()}});
  row(s,{ic:'🚙',t:'Een gepantserde auto',s:b.auto?'✓ Je rijdt kogelvrij · 15%':`${fmt(kA)} · 15%`,dis:!!b.auto||!canPay(kA)||inJail(),dots:!b.auto,on:()=>{payDirty(kA);b.auto=1;toast('Gepantserde auto');refreshSheet()}});
  row(s,{ic:'🏚️',t:`Schuilplaatsen: ${b.sh}`,s:`+1 voor ${fmt(kS)} · elk 4% · hooguit 5 · ${fmt(cpiK(50000))} per jaar elk`,dis:b.sh>=5||!canPay(kS)||inJail(),dots:true,on:()=>{payDirty(kS);b.sh++;toast(`${b.sh} schuilplaatsen`);refreshSheet()}});
  const bunk=b.bunker||LX().some(x=>x.up&&x.up.bunker);row(s,{ic:'🛡️',t:'Een bunker',s:bunk?'✓ Veilig bij een aanslag, en een uitweg bij een inval · 20%':`${fmt(kB)} · 20% · meer kans om te ontsnappen bij een inval`,dis:bunk||!canPay(kB)||inJail(),dots:!bunk,on:()=>{payDirty(kB);b.bunker=1;toast('Bunker gebouwd');refreshSheet()}})}
F8.year.push(()=>{try{const b=S.bev48;if(!S.alive||!b)return;const k=(b.lw||0)*cpiK(120000)+(b.sh||0)*cpiK(50000);if(!k)return;if(canPay(k)){payDirty(k);L(`🛡️ Je beveiliging kostte ${fmt(k)}.`,'sys')}else{b.lw=Math.max(0,(b.lw||0)-2);L('Je kunt je lijfwachten niet betalen. Twee van hen vertrekken.','bad')}}catch(e){}});
// bunker: meer kans om te ontsnappen bij de inval (fase 44)
megaproces44=(f=>function(keus){if(keus==='vlucht'&&bev48()&&((S.bev48&&S.bev48.bunker)||LX().some(x=>x.up&&x.up.bunker))&&chance(.25)&&typeof flee28==='function'){const o=OT();o.st=3;o.pts=40;o.vlucht=year()+2;ot44Log('Ontsnapt via de bunker.');return {go:()=>flee28()}}return f.apply(this,arguments)})(megaproces44);

// ---------- 48.4 je mensen trainen ----------
const TR48=['Geen training','Straattraining','Professionele training','Elite-opleiding'];
function sheetTr48(el){const o=ORG(),t=o.tr48||0,nx=t+1,k=cpiK(500000*nx*nx*(lvl41()+1));
  card(el,`<h3>🎓 ${TR48[t]}</h3><span class="muted">Getrainde mensen verkopen meer (+${t*10}% per dealer), zijn trouwer en minder snel ambitieus.</span>`);
  const s=sec(el,'');if(t<3)row(s,{ic:'🎓',t:TR48[nx],s:`${fmt(k)} · dealers +10% · trouw omhoog`,dis:!canPay(k)||inJail()||S.acts.tr48,dots:true,on:()=>doAct('Training',()=>{payDirty(k);o.tr48=nx;S.acts.tr48=1;for(const e of LD42()){loyAdd42(e,6);if(typeof ambAdd46==='function')ambAdd46(e,-5)}return `${TR48[nx]} voor iedereen. Je mensen zijn beter, en ze weten wie daarvoor betaalde.`},true,'🎓')});else empty(s,'Je mensen hebben de beste opleiding die er is.')}
sheetOrg41=(f=>function(el){const r=f.apply(this,arguments);try{const h=[...el.querySelectorAll('.shead')].find(x=>x.textContent==='Meer');if(!h)return r;const b=bev48();
  row(h.parentNode,{ic:'🛡️',t:'Beveiliging',s:b?`${Math.round(b*100)}% bescherming tegen aanslagen`:'Lijfwachten, een gepantserde auto, schuilplaatsen, een bunker',on:()=>openSheet('Beveiliging',sheetBev48,true)});
  row(h.parentNode,{ic:'🎓',t:'Je mensen trainen',s:TR48[ORG().tr48||0],on:()=>openSheet('Je mensen trainen',sheetTr48,true)})}catch(e){}return r})(sheetOrg41);
