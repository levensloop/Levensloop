/* ================= FASE 55: bedrijf 2.0 (verbeterplan 8, gemiddeld zwaar) =================
   Bij nader inzien had het bedrijf al veel (vestigingen tot 2.500, franchise, beurs, investeerders, prijs/kwaliteit,
   jaaroverzicht, manager, concurrent, producten; het gaat mee naar je erfgenaam). Wat ontbrak, zoals bij de misdaad:
   - een groeiladder met eisen (ST55): Starter → MKB → Keten → Landelijk merk → Internationaal concern → Wereldmerk (b.st55)
   - nieuwe uitdagingen als groot bedrijf (bovenop bz_bod, bz_schandaal, bz_staking, bz_acm, bz_claim uit biz.js):
     vijandige overname bij een beursbedrijf (b55_vijandig), datalek bij online bedrijven (b55_lek), lastige grootaandeelhouder (b55_activist)
   - einddoel: een wereldmerk (S.biz55, prestatie biz55, alinea) */

// omzet-eisen in 'eenheden' van wat één goede zaak van deze soort kan draaien (PEAK), zodat een bakkerij en een uitzendbureau
// allebei een eerlijke kans hebben; gemeten aan de echte marktgrenzen (demandCap) bij 10/60/300/1000 vestigingen of 3/6/12/20 landen
const u55=b=>(PEAK[b.type]||BIZ[b.type].rev0*3)*cpi_();
const nice55=x=>{const e=Math.pow(10,Math.max(0,Math.floor(Math.log10(Math.max(1,x)))-1));return Math.round(x/e)*e};
const rv55=(b,f)=>nice55(u55(b)*f);
const on55=b=>ONLINE.includes(b.type);
const RQ55=(b,f,nOn,nOff,rep,yrs,extra)=>{const t=f>0?rv55(b,f):cpiK(-f);const r=[[`Omzet ${fmt(t)} (nu ${fmt(b.rev||0)})`,(b.rev||0)>=t]];
  if(nOn)r.push([`${on55(b)?nOn+' landen':nOff+' vestigingen'} (nu ${b.loc})`,b.loc>=(on55(b)?nOn:nOff)]);if(rep)r.push([`Reputatie ${rep}% (nu ${Math.round(b.rep)}%)`,b.rep>=rep]);if(yrs)r.push([`${yrs} jaar oud (nu ${b.age})`,b.age>=yrs]);if(extra)r.push(extra);return r};
const ST55=[['Starter','🌱',b=>[]],
 ['MKB','🏪',b=>RQ55(b,-25e4,0,0,0,2)],
 ['Keten','🏬',b=>RQ55(b,on55(b)?1.2:4,3,10,60,0)],
 ['Landelijk merk','🏷️',b=>RQ55(b,on55(b)?2.5:15,6,60,70,6)],
 ['Internationaal concern','🌍',b=>RQ55(b,on55(b)?4.5:35,12,300,75,0,['Beursgenoteerd of een franchise',!!(b.pub||b.frOn)])],
 ['Wereldmerk','👑',b=>RQ55(b,on55(b)?7:55,20,1000,80,15)]];
const st55=b=>b.st55||0;
function next55(b){return st55(b)<ST55.length-1?ST55[st55(b)+1]:null}
const ok55=b=>{const n=next55(b);return !!n&&n[2](b).every(x=>x[1])};
function grow55(b){b.st55=st55(b)+1;const [t,e]=ST55[b.st55];MS(`${b.name} werd ${t==='MKB'?'een gezond mkb-bedrijf':t==='Keten'?'een keten':'een '+t.toLowerCase()}`,b.st55>=4?3:2);L(`${e} ${b.name} is nu ${t==='MKB'?'een gezond mkb-bedrijf':'een '+t.toLowerCase()}.`,'good big');hap(6+b.st55*2);
  if(b.st55>=ST55.length-1&&!S.biz55){S.biz55={n:b.name,y:year(),t:BIZ[b.type].t};MS(`${b.name} werd een wereldmerk`,3)}}

function sheetSt55(el,b){card(el,`<h3>📈 ${he(b.name)} groeit</h3><span class="muted">Elke stap vraagt meer omzet, ${ONLINE.includes(b.type)?'meer landen':'meer vestigingen'}, een betere reputatie en tijd. Hoe groter je bedrijf, hoe groter de uitdagingen: overnamebiedingen, schandalen, stakingen.</span>`);
  const s=sec(el,'De ladder');ST55.forEach(([t,e],i)=>row(s,{ic:i<st55(b)?'✅':i===st55(b)?'📍':i===ST55.length-1?'👑':'🔒',t,s:i===st55(b)?'Hier staat je bedrijf nu':i<st55(b)?'Gehaald':'',dis:i>st55(b)}));
  const n=next55(b);if(n){const s2=sec(el,`Eisen voor ${n[0].toLowerCase()}`);for(const [t,o] of n[2](b))row(s2,{ic:o?'✓':'✗',t,dis:!o})}else empty(el,'👑 Een wereldmerk. Iedereen kent je naam.')}
sheetBiz=(f=>function(el,b){const r=f.apply(this,arguments);try{if(!S.biz.includes(b))return r;const n=next55(b);const s=sec(el,'Je bedrijf groeit');
  row(s,{ic:ST55[st55(b)][1],t:ST55[st55(b)][0],s:n?`Volgende: ${n[0]} · ${n[2](b).filter(x=>x[1]).length} van ${n[2](b).length} eisen`:'👑 Wereldmerk',on:()=>openSheet('Je bedrijf groeit',e=>sheetSt55(e,b),true)});
  {const c=el.querySelector('.card');if(c&&c.parentNode===el&&c.nextSibling)el.insertBefore(s,c.nextSibling)}}catch(e){console.warn(e)}return r})(sheetBiz);

// ---------- uitdagingen ----------
const B55=c=>S.biz.find(b=>b.id===c.b);
E('b55_vijandig',{sys:1,need:c=>!!B55(c)&&B55(c).pub&&!inJail(),t:'Een vijandige overname',x:c=>{const b=B55(c);return `${c.koper} koopt stilletjes aandelen ${b.name} op de beurs en wil de baas worden. Ze bieden ${fmt(c.p)} voor het hele bedrijf. Jij hebt ${+(+b.eq).toFixed(1)}%.`},ch:[
 ['🛡️ Aandelen terugkopen',c=>{const b=B55(c);const k=Math.round((b.value||0)*.05);if(b.cash<k&&S.money<k)return 'Daar heb je het geld niet voor. Ze kopen door.'+lose55(c);if(b.cash>=k)b.cash-=k;else cash(-k);b.eq=Math.min(100,b.eq+4);return `Je koopt voor ${fmt(k)} aandelen terug. Je hebt nu ${+(+b.eq).toFixed(1)}% en de aanval stokt.`}],
 ['🤝 Een witte ridder zoeken',c=>{const b=B55(c);if(chance(.6)){b.eq=Math.max(1,b.eq-3);return 'Een bevriende investeerder koopt een groot pakket. De aanvaller trekt zich terug. Jij leverde wel wat zeggenschap in.'}return 'Niemand wil zich eraan branden.'+lose55(c)}],
 ['💶 Laat ze maar: verkopen',c=>{const b=B55(c);const get=Math.round(c.p*b.eq/100);S.biz=S.biz.filter(x=>x!==b);cash(get);MS(`Verkocht ${b.name} voor ${fmt(c.p)}`,2);hap(4);return `Je verkoopt je aandelen voor ${fmt(get)}. ${b.name} is niet meer van jou.`}]]});
function lose55(c){const b=B55(c);if(b.eq>=50)return ' Gelukkig heb jij de meerderheid: ze kunnen je niet wegstemmen.';if(chance(.5)){b.ceo=false;L(`📉 ${c.koper} nam de macht over bij ${b.name}. Jij bent geen directeur meer, je houdt je aandelen.`,'bad big');return ' Ze krijgen de macht. Jij bent geen directeur meer, maar je houdt je aandelen.'}return ' Op het laatste moment haken ze toch af.'}
E('b55_lek',{sys:1,need:c=>!!B55(c)&&!inJail(),t:'Een datalek',x:c=>`Hackers hebben de gegevens van miljoenen klanten van ${B55(c).name} buitgemaakt.`,ch:[
 ['📢 Meteen melden en oplossen',c=>{const b=B55(c);const k=Math.round((b.rev||0)*.03);b.cash-=k;b.rep=clamp(b.rep-4);return `Je meldt het binnen een uur. Het kost ${fmt(k)}, maar je houdt je klanten.`}],
 ['🤫 Stilhouden',c=>{const b=B55(c);if(chance(.4))return 'Niemand merkt het. Je slaapt er slecht van.';b.rep=clamp(b.rep-18);b.cash-=Math.round((b.rev||0)*.1);return 'Het komt toch uit. De boete is enorm en klanten lopen weg.'}]]});
E('b55_activist',{sys:1,need:c=>!!B55(c)&&B55(c).pub&&!inJail(),t:'Een lastige aandeelhouder',x:c=>`Een grote belegger koopt 8% van ${B55(c).name} en eist een hoger dividend en een nieuwe koers.`,ch:[
 ['🤝 Tegemoetkomen',c=>{const b=B55(c);const k=Math.round(b.cash*.2);b.cash-=k;return `Je keert ${fmt(k)} extra uit. De belegger is tevreden, voor nu.`}],
 ['⚔️ De strijd aangaan',c=>{const b=B55(c);if(chance(.55+(b.eq>=50?.2:0))){b.rep=clamp(b.rep+3);return 'Op de aandeelhoudersvergadering wint jouw plan. De belegger verkoopt zijn aandelen.'}b.eq=Math.max(1,b.eq-3);return 'Je verliest de stemming. Je moet een deel van je zeggenschap inleveren.'}]]});
Object.assign(EVMETA,{b55_vijandig:['Ondernemen','🦈'],b55_lek:['Ondernemen','💻'],b55_activist:['Ondernemen','📈']});

// ---------- de jaarhaak ----------
F8.year.push(()=>{try{if(!S.alive||inJail()||!S.biz.length)return;let ev=false;
  for(const b of S.biz){if(!isCeo(b))continue;
    if(ok55(b))grow55(b);
    if(ev)continue;const big=st55(b);
    if(big>=3&&b.pub&&b.eq<70&&chance(.05+big*.01)){Q.push({id:'b55_vijandig',c:{b:b.id,koper:pick(['Een Amerikaans investeringsfonds','Een Chinese concurrent','Een grote Duitse groep','Een Brits private-equityfonds']),p:Math.round((b.value||0)*(1.1+R()*.3))}});ev=true;continue}
    if(big>=2&&ONLINE.includes(b.type)&&chance(.05)){Q.push({id:'b55_lek',c:{b:b.id}});ev=true;continue}
    if(big>=3&&b.pub&&chance(.06)){Q.push({id:'b55_activist',c:{b:b.id}});ev=true}}}catch(e){console.warn(e)}});

// ---------- einddoel ----------
ACH.push(['biz55','Wereldmerk','Laat je bedrijf uitgroeien tot een wereldmerk']);
F8.ach.push(add=>{if(S.biz55)add('biz55')});
story=(f=>function(){const a=f.apply(this,arguments);try{if(S.biz55&&Array.isArray(a))a.splice(Math.min(1,a.length),0,`${S.p.first} bouwde ${S.biz55.n} uit tot een wereldmerk: wat begon als een ${S.biz55.t.toLowerCase()}, werd een naam die iedereen kent.`)}catch(e){}return a})(story);

// reparatie: personeelsgebeurtenissen die in de wachtrij stonden terwijl de medewerker of het bedrijf al weg was gaven een fout
for(const id of ['be_opslag','be_ziek','be_diefstal','be_ruzie','be_weg','be_idee'])if(EV[id]&&!EV[id].need)EV[id].need=c=>!!(c&&EP(c));
