/* ================= FASE 59: levensdoelen voor iedereen (verbeterplan 8) =================
   - bucketlist: kies tot 5 levensdoelen uit DOEL59 (S.d59 {k: jaar gehaald of 0}); vanaf 16 één keer de vraag d59_kies,
     daarna altijd via Menu → Levensdoelen (sheetDoel59). Elk jaar wordt gekeken of je een doel haalde.
   - eigen lint Doelgericht (RIB) als je alle doelen haalt (minstens 3), prestatie doel59
   - eindscore: lifeScore krijgt +2 per gehaald levensdoel (max +10); op de grafsteen Eindscore en Levensdoelen, alinea */
const DOEL59={
 trouwen:['💍','Trouwen','Liefde',()=>S.rel.some(p=>p.st==='getrouwd'||p.wid)],
 kids3:['👨‍👩‍👧‍👦','Drie kinderen krijgen','Liefde',()=>people('kind').length>=3],
 opa:['👵','Opa of oma worden','Liefde',()=>people('kleinkind').length>=1],
 goud:['💛','Vijftig jaar getrouwd','Liefde',()=>{const p=partner();return !!p&&p.st==='getrouwd'&&ageY()-(p.since??ageY())>=50}],
 top:['🏆','De top van je vak bereiken','Werk',()=>!!(S.top52||S.leg53||S.goat54||S.biz55||S.hist56||S.flags.top)],
 baas:['🏢','Een eigen bedrijf starten','Werk',()=>!!S.flags.ondernemer],
 miljoen:['💰','Miljonair worden','Werk',()=>netWorth()>=cpiK(1e6)],
 roem:['⭐','Beroemd worden','Werk',()=>(S.fame||0)>=80],
 reizen:['✈️','Tien verre reizen maken','Avontuur',()=>(S.souv||[]).length+(S.r58||[]).length>=10],
 talen:['🗣️','Een nieuwe taal leren','Avontuur',()=>Object.values(S.lang||{}).some(v=>v>=60)],
 uni:['🎓','Een universitair diploma halen','Kennis',()=>(S.edu.deg||[]).some(d=>d.ty==='wo'||d.ty==='phd')],
 boek:['✍️','Een boek schrijven','Kennis',()=>S.mem58>=100||!!(S.p14&&S.p14.books)],
 goed:['😇','Een goed mens zijn','Goed doen',()=>(S.karma||0)>=85],
 vw:['🤝','Vijf jaar vrijwilligerswerk','Goed doen',()=>!!(S.vw58&&S.vw58.yrs>=5)],
 stichting:['🎗️','Een eigen goed doel oprichten','Goed doen',()=>!!S.found],
 huis:['🏡','Een eigen huis kopen','Bezit',()=>S.home&&S.home.k==='eigen'||(S.props||[]).length>0],
 panden:['🏘️','Vijf panden bezitten','Bezit',()=>(S.props||[]).length+(S.re||[]).length>=5],
 fit:['🏃','Topfit blijven tot je 60e','Gezondheid',()=>ageY()>=60&&(S.fit??50)>=70],
 oud90:['🎂','90 worden','Gezondheid',()=>ageY()>=90],
 oud100:['💯','100 worden','Gezondheid',()=>ageY()>=100],
 geluk:['😊','Gelukkig oud worden','Gezondheid',()=>ageY()>=70&&S.st.happy>=80]};
const D59=()=>S.d59||(S.d59={});
const dn59=()=>Object.keys(D59()).filter(k=>D59()[k]&&DOEL59[k]);
const all59=()=>{const k=Object.keys(D59()).filter(k=>DOEL59[k]);return k.length>=3&&k.every(x=>D59()[x])};
function sheetDoel59(el){const d=D59(),ks=Object.keys(d).filter(k=>DOEL59[k]);
  card(el,`<h3>🎯 Je levensdoelen</h3><span class="muted">Kies tot vijf dingen die je in dit leven wilt bereiken. Elk gehaald doel maakt je gelukkiger en telt mee in je eindscore. Haal je ze allemaal (minstens drie), dan krijg je het lint Doelgericht.</span>`);
  const s=sec(el,ks.length?`Jouw doelen · ${dn59().length} van ${ks.length} gehaald`:'Jouw doelen');if(!ks.length)empty(s,'Je hebt nog geen doelen gekozen.');
  for(const k of ks){const [e,t]=DOEL59[k];row(s,{ic:d[k]?'✅':e,t,s:d[k]?`Gehaald in ${d[k]}`:'Nog niet gehaald · tik om te schrappen',dis:!!d[k],on:d[k]?null:()=>{delete d[k];toast(`${t} geschrapt`);refreshSheet()}})}
  if(ks.length<5){const grp={};for(const [k,[e,t,c]] of Object.entries(DOEL59))if(!(k in d))(grp[c]=grp[c]||[]).push([k,e,t]);
    for(const c of Object.keys(grp)){const g=sec(el,c);for(const [k,e,t] of grp[c])row(g,{ic:e,t,s:'Toevoegen',on:()=>{d[k]=0;S.flags.d59ask=1;try{if(DOEL59[k][3]())chk59()}catch(x){}toast(`🎯 Nieuw levensdoel: ${t.toLowerCase()}`);refreshSheet()}})}}}
function chk59(){const d=D59();for(const k of Object.keys(d)){if(d[k]||!DOEL59[k])continue;let ok=false;try{ok=DOEL59[k][3]()}catch(e){}if(ok){d[k]=year();const t=DOEL59[k][1];L(`🎯 Levensdoel gehaald: ${t.toLowerCase()}!`,'good big');MS(`Haalde een levensdoel: ${t.toLowerCase()}`,2);hap(6);
  if(all59()&&!S.flags.d59all){S.flags.d59all=year();L('🎯 Je hebt al je levensdoelen gehaald. Wat een leven.','good big');hap(5)}}}}
F8.year.push(()=>{try{if(!S.alive)return;chk59();if(ageY()>=16&&ageY()<70&&!S.flags.d59ask&&!Object.keys(D59()).length&&!inJail()){S.flags.d59ask=1;Q.push({id:'d59_kies'})}}catch(e){console.warn(e)}});
E('d59_kies',{sys:1,need:()=>!Object.keys(D59()).length,t:'Wat wil je bereiken?',x:()=>(ageY()===16?'Je bent 16. ':'')+'Tijd om na te denken over wat je met je leven wilt. Trouwen? Miljonair worden? De wereld rondreizen? 100 worden?',ch:[
 ['🎯 Mijn levensdoelen kiezen',()=>({go:()=>openSheet('Levensdoelen',sheetDoel59,true)})],
 ['⏳ Later',()=>'Je kunt je levensdoelen altijd kiezen via het menu.']]});
Object.assign(EVMETA,{d59_kies:['Levensdoelen','🎯']});
sheetMain=(f=>function(el){const r=f.apply(this,arguments);try{if(!S||!S.alive)return r;const ks=Object.keys(D59()).filter(k=>DOEL59[k]);const s=sec(el,'Jouw leven');
  row(s,{ic:'🎯',t:'Levensdoelen',s:ks.length?`${dn59().length} van ${ks.length} gehaald`:'Kies wat je in dit leven wilt bereiken',on:()=>openSheet('Levensdoelen',sheetDoel59,true)});
  if(el.firstChild&&el.firstChild!==s)el.insertBefore(s,el.firstChild)}catch(e){console.warn(e)}return r})(sheetMain);

// eindscore, lint, prestatie, alinea
lifeScore=(f=>function(){const v=f.apply(this,arguments);try{return Math.round(clamp(v+Math.min(10,dn59().length*2)))}catch(e){return v}})(lifeScore);
RIB.push(['Doelgericht','🎯','Haal al je levensdoelen (minstens drie)']);
epithet=(f=>function(){const r=f.apply(this,arguments);try{if(all59()&&['Gewoon','Blut','Ongelukkig'].includes(r||''))return 'Doelgericht'}catch(e){}return r})(epithet);
ACH.push(['doel59','Doelgericht','Haal al je levensdoelen (minstens drie)']);
F8.ach.push(add=>{if(all59())add('doel59')});
const lbl59=v=>v>=80?'een prachtig leven':v>=65?'een mooi leven':v>=50?'een goed leven':v>=35?'een gewoon leven':'een zwaar leven';
drawStone=(f=>function(){const r=f.apply(this,arguments);try{const st=document.querySelector('#death .sstats');if(st){const v=lifeScore(),ks=Object.keys(D59()).filter(k=>DOEL59[k]);
  st.insertAdjacentHTML('beforeend',`<div><b>Eindscore:</b> ${v}/100 · ${lbl59(v)}</div>${ks.length?`<div><b>Levensdoelen:</b> ${dn59().length} van ${ks.length}</div>`:''}`)}}catch(e){console.warn(e)}return r})(drawStone);
story=(f=>function(){const a=f.apply(this,arguments);try{const ks=Object.keys(D59()).filter(k=>DOEL59[k]);if(ks.length&&Array.isArray(a)){const dn=dn59().map(k=>DOEL59[k][1].toLowerCase());const lst=x=>x.length>1?x.slice(0,-1).join(', ')+' en '+x[x.length-1]:x[0];
  a.push(dn.length===ks.length?`${S.p.first} haalde alle ${ks.length} levensdoelen: ${lst(dn)}.`:dn.length?`Van de ${ks.length} levensdoelen haalde ${S.p.first} er ${dn.length}: ${lst(dn)}.`:`${S.p.first} had ${ks.length} levensdoelen, maar haalde er geen een.`)}}catch(e){}return a})(story);
