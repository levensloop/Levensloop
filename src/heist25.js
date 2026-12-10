/* ================= FASE 25: overvallen 2.0 =================
   Keuzes Thijmen: heel gedetailleerd (verkennen, plan, uitrusting, crew, 4 tot 6 momenten met een klok tot de politie er is),
   vier klassen doelwitten (klein, middel, groot, overheid), doden mogelijk, crew kan je verraden.
   Alles blijft spel: keuzes, kansen en minigames.
   25.1 doelwitten en klassen (HEISTS uitgebreid, HCLS25)
   25.2 voorbereiden: verkennen (INT25), plan (PLAN25), uitrusting (GEAR25), crew met rollen; per doelwit bewaard in S.crim.h25.pl
   25.3 de overval zelf: momenten met keuzes en minigames, klok tot de politie er is (h25Run en de M25-momenten)
   25.4 afloop: buit verdelen, spullen omzetten via de heler, verraad en crewleden die later praten (h25_*) */

// ---------- 25.1 doelwitten ----------
// hoeveel weken per jaar je mag verkennen, voor alle overvallen en bevrijdingen samen (was 12; vraag Thijmen 10 dec: hoger)
const WK25=52;
const HCLS25=[['klein','Klein werk','🏪','Snel binnen, snel weer buiten. Geen crew nodig.',16,0],['middel','Middelgroot','💎','Verkennen loont. Je hebt een kleine crew nodig.',18,0],
  ['groot','Het grote werk','🏦','Weken voorbereiden, een grote crew, een grote buit.',21,0],['overheid','De overheid beroven','🏛️','Het grootste risico. Alleen voor wie een naam heeft.',21,4]];
Object.assign(HEISTS,{
  tank:{t:'Tankstation',em:'⛽',a:16,loot:[300,3500],d:1,jail:[12,36],need:[],cls:'klein'},
  avond:{t:'Avondwinkel',em:'🏪',a:16,loot:[200,2500],d:1,jail:[12,30],need:[],cls:'klein'},
  supermarkt:{t:'Supermarkt',em:'🛒',a:16,loot:[1500,9000],d:1,jail:[12,42],need:[],cls:'klein'},
  snack:{t:'Snackbar',em:'🍟',a:16,loot:[150,1800],d:1,jail:[9,30],need:[],cls:'klein'},
  wissel:{t:'Wisselkantoor',em:'💱',a:18,loot:[20000,120000],d:1,len:4,jail:[24,72],need:['rijden','kracht']},
  pin:{t:'Pinautomaat',em:'🏧',a:18,loot:[15000,90000],d:1,len:4,jail:[24,60],need:['rijden','kraken']},
  horloge:{t:'Horlogewinkel',em:'⌚',a:18,loot:[60000,400000],d:2,len:5,jail:[24,84],need:['rijden','kracht']},
  haven:{t:'Container in de haven',em:'🚢',a:21,loot:[300000,2000000],d:3,len:6,jail:[48,132],need:['rijden','kraken','oplet','binnen']},
  villa:{t:'Villa van een miljonair',em:'🏰',a:21,loot:[200000,1500000],d:3,len:6,jail:[48,120],need:['rijden','kraken','hack','oplet']},
  politie:{t:'Politieopslag',em:'🚔',a:21,loot:[800000,4000000],d:4,len:7,jail:[72,180],need:['rijden','kraken','kracht','oplet','hack','binnen'],rk:4},
  douane:{t:'Douanedepot',em:'🛃',a:21,loot:[600000,3000000],d:4,len:7,jail:[72,168],need:['rijden','kraken','kracht','oplet','hack'],rk:4},
  dnb:{t:'Waardetransport van de centrale bank',em:'🏛️',a:21,loot:[2000000,9000000],d:5,len:8,jail:[96,216],need:['rijden','kraken','kracht','oplet','hack','binnen'],rk:5}});
Object.assign(HEISTS.juwelier,{cls:'middel',goods:'juwelen'});Object.assign(HEISTS.transport,{cls:'middel'});Object.assign(HEISTS.horloge,{cls:'middel',goods:'horloges'});
for(const k of ['wissel','pin'])HEISTS[k].cls='middel';
for(const k of ['bank','casino','museum','haven','villa'])HEISTS[k].cls='groot';HEISTS.museum.goods='kunst';HEISTS.haven.goods='lading';HEISTS.villa.goods='juwelen';
for(const k of ['politie','douane','dnb'])HEISTS[k].cls='overheid';HEISTS.politie.goods='drugs';HEISTS.douane.goods='lading';
// waar de buit ligt, per doelwit
const VAULT25={juwelier:'de vitrines en de kluis',transport:'de laadruimte',bank:'de kluis',casino:'de telkamer',museum:'de beveiligde vitrines',wissel:'de kluis achter de balie',pin:'de geldcassettes',horloge:'de vitrines',haven:'de container',villa:'de kluis in de slaapkamer',politie:'de bewijskluis',douane:'de loods met in beslag genomen spullen',dnb:'de geldkisten'};
const GOODS25={juwelen:['juwelen',.6,.35],horloges:['horloges',.6,.35],kunst:['kunst',.35,.12],lading:['lading',.5,.3],drugs:['in beslag genomen drugs',.5,.3]};
const DNB25={NL:'De Nederlandsche Bank',BE:'de Nationale Bank',UK:'de Bank of England',US:'de Federal Reserve',DE:'de Bundesbank',FR:'de Banque de France',ES:'de Banco de España',IT:'de Banca d\'Italia'};
const h25Name=tk=>tk==='dnb'?`Waardetransport van ${DNB25[S.p&&S.p.cc||S.cc]||'de centrale bank'}`:HEISTS[tk].t;
const lw25=tk=>({tank:'een tankstation',avond:'een avondwinkel',supermarkt:'een supermarkt',snack:'een snackbar',wissel:'een wisselkantoor',pin:'een pinautomaat',horloge:'een horlogewinkel',haven:'een container in de haven',villa:'de villa van een miljonair',politie:'een politieopslag',douane:'een douanedepot',dnb:'een waardetransport van de centrale bank',juwelier:'een juwelier',transport:'een geldtransport',bank:'een bank',casino:'een casino',museum:'een kunstmuseum'})[tk]||'een '+HEISTS[tk].t.toLowerCase();

// ---------- 25.2 voorbereiden ----------
const INT25=[['bew','Bewaking','👮','wanneer de bewakers hun ronde lopen'],['cam','Camera\'s','📹','waar de camera\'s hangen'],['klu','De kluis','🔐','hoe de kluis werkt'],['vlu','Vluchtroutes','🛣️','hoe je wegkomt']];
const PLAN25={stil:['🤫','Stil, \'s nachts','Niemand mag iets merken. Langzaam, maar met weinig geweld.','hack'],luid:['💥','Luid, met geweld','Naar binnen stormen. Snel, maar het alarm gaat meteen af.','kracht'],list:['🎭','Met een list','Vermomd als personeel of monteur naar binnen.','binnen']};
const GEAR25=[['auto','🏎️','Snelle vluchtauto',8000,'Makkelijker wegkomen',0],['stoor','📡','Stoorzender',12000,'Camera\'s en alarm werken minder goed',1],['boor','🔩','Boorset voor de kluis',15000,'Elke kluis gaat open, maar het kost tijd',0],
  ['unif','🦺','Nep-uniformen en pasjes',6000,'Nodig voor een list',0],['wap','🔫','Echte wapens',10000,'Mensen luisteren beter, maar er kunnen doden vallen en de straf wordt zwaarder',1]];
function H25(){const c=S.crim;const h=c.h25||(c.h25={pl:{},done:{},kl:0,bt:[]});h.pl=h.pl||{};h.done=h.done||{};h.bt=h.bt||[];return h}
function plan25(tk){const h=H25();let p=h.pl[tk];if(!p||year()-(p.y||0)>=2)p=h.pl[tk]={y:year(),plan:'stil',intel:{bew:0,cam:0,klu:0,vlu:0},wk:0,seen:0,crew:{},gear:{},ins:0};return p}
function need25(tk){const H=HEISTS[tk];if(H.cls==='klein')return [];const p=plan25(tk),add=PLAN25[p.plan][3];const n=H.need.slice();if(!n.includes(add))n.push(add);return ROLES.map(r=>r[0]).filter(r=>n.includes(r))}
function mySk25(r){const c=CR();return r==='rijden'?c.sk.rijd||10:r==='kraken'?c.sk.kraak||10:r==='kracht'?c.sk.intim||10:r==='oplet'?c.sk.sluip||10:r==='hack'?(S.sk.tech||0):(S.sk.sociaal||0)}
function gearCost25(g){return Math.round(g[3]*(S.cpi||1)*(hasCon('uitrusting')?.7:1)*(g[0]==='unif'&&hasCon('vervalser')?.6:1))}
const gearOk25=g=>!g[5]||hasCon('uitrusting');
function calc25(tk){const p=plan25(tk),need=need25(tk),pool=crewPool();const mem=r=>p.crew[r]==='me'?{p:null,src:'me'}:pool.find(x=>x.p.id===p.crew[r]);
  for(const r of Object.keys(p.crew))if(!need.includes(r)||!mem(r))delete p.crew[r];
  const mates=need.filter(r=>mem(r)).map(r=>({...mem(r),r}));const skOf=x=>x.src==='me'?mySk25(x.r):crewSk(x.p)[x.r];
  const q=mates.length?Math.round(mates.reduce((s,x)=>s+skOf(x),0)/mates.length):Math.round((mySk25('kracht')+mySk25('oplet'))/2);
  const crewPct=mates.filter(x=>x.src!=='me').reduce((s,x)=>s+cutPct(x),0);const gk=GEAR25.filter(g=>p.gear[g[0]]).reduce((s,g)=>s+gearCost25(g),0);
  const iv=Object.values(p.intel).reduce((a,b)=>a+b,0)/4;return {p,need,mem,mates,q,crewPct,gk,open:need.length-mates.length,iv,skOf}}
function odds25(tk){const H=HEISTS[tk],C=calc25(tk);const v=C.q*.5+C.iv*.4+(C.p.gear.auto?6:0)+(C.p.gear.stoor?5:0)-H.d*9-(S.crim.heat||0)/5+(H.cls==='klein'?25:0);return v>=60?['Goede kans','var(--good)']:v>=42?['Te doen','var(--good)']:v>=25?['Riskant','var(--warn)']:['Heel riskant','var(--bad)']}
function lock25(tk){const H=HEISTS[tk],h=H25(),a=ageY(),cls=HCLS25.find(c=>c[0]===H.cls);
  if(a<Math.max(H.a,cls[4]))return `Vanaf ${Math.max(H.a,cls[4])} jaar`;if(H.rk&&rankIdx(CR().rep)<H.rk)return `Pas als ${RANK24[H.rk][1].toLowerCase()}`;
  if(h.done[tk]===year())return 'Dit jaar al gedaan. De beveiliging is verscherpt.';if(H.cls==='klein'&&(S.acts.kl25||0)>=3)return 'Genoeg voor dit jaar';if(inJail())return 'Je zit vast';return ''}
// overzicht van alle doelwitten
function sheetHeists(el){const c=CR(),h=Math.round(S.crim.heat||0);card(el,`<h3>🗺️ Overvallen</h3><span class="muted">Kies een doelwit. Hoe groter de klus, hoe beter je moet voorbereiden: verkennen, een plan, uitrusting en een crew.${h>40?` De politie houdt je in de gaten (${h}%): dat maakt alles lastiger.`:''}</span>`);
  for(const [k,n,em,d] of HCLS25){const s=sec(el,`${em} ${n}`);for(const [tk,H] of Object.entries(HEISTS)){if(H.cls!==k)continue;const why=lock25(tk);const p=H25().pl[tk];
    row(s,{ic:H.em,t:h25Name(tk),s:why||`${GOODS25[H.goods]?'Waarde':'Buit'} ${fmt(H.loot[0]*(S.cpi||1))} – ${fmt(H.loot[1]*(S.cpi||1))} · ${'★'.repeat(H.d)}${H.need.length?` · ${H.need.length}+ man crew`:''}${p&&p.wk?` · ${p.wk} ${p.wk===1?'week':'weken'} verkend`:''}`,dis:!!why,dots:true,on:()=>openSheet(h25Name(tk),el=>sheetHeist(el,tk),true)})}}}
// het plan voor één doelwit (vervangt het oude sheetHeist)
sheetHeist=function(el,tk){if(!HEISTS[tk]||!HEISTS[tk].cls)tk='juwelier';const H=HEISTS[tk],p=plan25(tk),why=lock25(tk);S.crim.plan={t:tk,crew:{},gear:0};
  if(!S.crim.pros||S.crim.prosY!==year()||S.crim.pros.length<8)prosGen();
  const C=calc25(tk),[ot,oc]=odds25(tk);const g=GOODS25[H.goods];
  card(el,`<h3>${H.em} ${he(h25Name(tk))}</h3>${kv([['Soort',HCLS25.find(c=>c[0]===H.cls)[1]],[g?`Waarde (${g[0]})`:'Buit',`${fmt(H.loot[0]*(S.cpi||1))} – ${fmt(H.loot[1]*(S.cpi||1))}`],['Moeilijkheid','★'.repeat(H.d)],['Straf als het misgaat',`${Math.round(H.jail[0]/12)} tot ${Math.round(H.jail[1]/12)} jaar`]])}<div class="stat"><span>Inschatting</span><span></span><span class="v" style="color:${oc}">${ot}</span></div>${g?`<span class="muted">Gestolen ${g[0]} moet je nog omzetten. ${hasCon('heler')?'Je heler geeft er een goede prijs voor.':'Zonder heler krijg je er weinig voor.'}</span>`:''}`);
  row(sec(el,''),{ic:'🎯',t:'Ander doelwit kiezen',s:'Alle doelwitten op een rij',on:()=>{backSheet();if(!sheetStack.length)openSheet('Overvallen',sheetHeists,true)}});
  if(H.cls==='klein'){const s=sec(el,'Toeslaan');row(s,{ic:H.em,t:`${h25Name(tk)} overvallen`,s:why||'Een of twee momenten · snel binnen en buiten',cls:'special',dis:!!why,dots:true,on:()=>h25Run(tk)});return}
  // verkennen
  const iv=p.intel;card(el,`<h3>🔭 Verkennen</h3><div class="pstats">${INT25.map(([k,n,e])=>`<span>${e} ${n}</span><i><b style="width:${iv[k]}%;background:var(--good)"></b></i>`).join('')}</div><span class="muted">${p.wk?`${p.wk} ${p.wk===1?'week':'weken'} verkend${p.seen?`, ${p.seen} keer opgevallen`:''}.`:'Nog niets verkend. Elke week leer je meer, maar je kunt ook opvallen.'}${p.ins?' Je hebt een insider.':''}</span>`);
  const wl=WK25-(S.acts.wk25||0);const sv=sec(el,`Een week verkennen · nog ${Math.max(0,wl)} ${wl===1?'week':'weken'} dit jaar`);
  for(const [k,n,e,d] of INT25)row(sv,{ic:e,t:n,s:wl<=0?'Je hebt dit jaar genoeg verkend':iv[k]>=100?'Je weet alles':`Uitzoeken ${d}`,dis:wl<=0||iv[k]>=100||inJail(),on:()=>scout25(tk,k)});
  if(['groot','overheid'].includes(H.cls)){const k=Math.round(H.loot[1]*.015*(S.cpi||1));row(sv,{ic:'🤝',t:'Een insider omkopen',s:p.ins?'Al gedaan':`${fmt(k)} · in één keer veel te weten, maar hij kan later praten`,dis:!!p.ins||S.money<k,dots:true,on:()=>doAct('Insider',()=>{cash(-k);p.ins=1;for(const [x] of INT25)iv[x]=Math.min(100,iv[x]+ri(20,35));return pick(['Een schoonmaker vertelt je alles wat hij weet, voor de juiste prijs.','Een ontevreden bewaker geeft je de plattegrond en de roosters.','Iemand van de IT-afdeling tekent precies uit waar de camera\'s hangen.'])},true,'🤝')});}
  // plan
  const sp=sec(el,'Het plan');for(const [k,[e,n,d]] of Object.entries(PLAN25))row(sp,{ic:p.plan===k?'✅':e,t:n,s:d+(k==='list'&&!p.gear.unif?' Je hebt nep-uniformen nodig.':''),cls:p.plan===k?'cur':'',on:()=>{p.plan=k;if(k==='list')p.gear.unif=1;refreshSheet()}});
  // uitrusting
  const sg=sec(el,`Uitrusting${hasCon('uitrusting')?' (via je leverancier, goedkoper)':''}`);
  for(const gr of GEAR25){const [k,e,n,,d]=gr;const ok=gearOk25(gr);row(sg,{ic:p.gear[k]?'✅':e,t:`${n} · ${fmt(gearCost25(gr))}`,s:ok?d:'Alleen via een leverancier (contact)',dis:!ok,on:()=>{p.gear[k]=p.gear[k]?0:1;refreshSheet()}})}
  // crew
  const sc=sec(el,`Je crew (${C.mates.length}/${C.need.length})`);const meR=Object.keys(p.crew).find(r=>p.crew[r]==='me');
  for(const r of C.need){const [,n,ic,d]=ROLES.find(x=>x[0]===r);const m=C.mem(r);row(sc,{ic:m?(m.src==='me'?'🫵':faceOf(m.p)):ic,t:`${n}: ${m?(m.src==='me'?'jij zelf':m.p.first):'nog niemand'}`,s:m?(m.src==='me'?`${n.toLowerCase()} ${mySk25(r)}% · geen deel van de buit`:`${n.toLowerCase()} ${crewSk(m.p)[r]}% · ${prestTxt(m.p)} · wil ${cutPct(m)}%`):d,dots:true,on:()=>pick25(tk,r,meR)})}
  if(C.mates.length)card(el,kv([['Crew-kwaliteit',`${C.q}% · ${diffTxt(C.q)}`],['Deel voor de crew',C.crewPct+'%'],['Jouw deel',(100-C.crewPct)+'%'],['Kosten vooraf',fmt(C.gk)]]));
  const go=sec(el,'');const lack=C.open?`Je hebt nog ${C.open} ${C.open===1?'crewlid':'crewleden'} nodig.`:p.plan==='list'&&!p.gear.unif?'Voor een list heb je nep-uniformen nodig.':S.money<C.gk?`Je hebt ${fmt(C.gk)} nodig voor de uitrusting.`:'';
  row(go,{ic:H.em,t:'Toeslaan',s:why||lack||`${H.cls==='middel'?5:6} momenten · een klok tot de politie er is`,cls:'special',dis:!!why||!!lack,dots:true,on:()=>h25Run(tk)})};
function scout25(tk,k){const H=HEISTS[tk],p=plan25(tk),c=CR();doAct('Verkennen',()=>{S.acts.wk25=(S.acts.wk25||0)+1;p.wk++;const gain=ri(16,28)+Math.round((c.sk.sluip||10)/6);p.intel[k]=Math.min(100,p.intel[k]+gain);skUp(['sluip'],1);
  const pz=clamp(.05+H.d*.025+(S.crim.heat||0)/500-(c.sk.sluip||10)/700+p.seen*.03,.03,.4);
  if(chance(pz)){p.seen++;S.crim.heat=Math.min(100,(S.crim.heat||0)+4);if(p.seen>=3){for(const [x] of INT25)p.intel[x]=Math.max(0,p.intel[x]-15);return `Je valt weer op. ${pick(['Een bewaker maakt een foto van je auto.','Iemand van het personeel belt de politie over "een verdacht persoon".'])} Ze passen de beveiliging aan: een deel van wat je wist klopt niet meer.`}
    return pick(['Een bewaker kijkt je net iets te lang aan.','Iemand vraagt of hij je ergens mee kan helpen. Je mompelt iets en loopt door.','Je ziet een camera die precies op jou gericht staat.'])+` Je leert toch iets over ${INT25.find(x=>x[0]===k)[3]}.`}
  return pick(['Je zit een week lang in een geparkeerde auto met koffie en een notitieboekje.','Je loopt een paar keer langs als klant en onthoudt alles.','Je volgt het personeel als ze naar huis gaan.','Je bekijkt alles vanaf een bankje aan de overkant.'])+` Je weet nu meer over ${INT25.find(x=>x[0]===k)[3]}.`},true,INT25.find(x=>x[0]===k)[2])}
function pick25(tk,role,meR){const p=plan25(tk),pool=crewPool().filter(x=>!Object.entries(p.crew).some(([r,id])=>r!==role&&id===x.p.id));const R_=ROLES.find(r=>r[0]===role);
  const me=(!meR||meR===role)?[{t:'Ik doe het zelf',ic:'🫵',s:`${R_[1].toLowerCase()} ${mySk25(role)}% · je hoeft niets te delen, maar je kunt maar één rol tegelijk doen`,on:()=>{p.crew[role]='me';closeModal();refreshSheet()}}]:[];
  modal({title:R_[1],em:R_[2],cat:'Overval plannen',text:`Wie ${R_[3]}? Hoe beter iemand is, hoe makkelijker de klus, maar hoe groter het deel dat hij wil. En hoe minder je iemand kent, hoe eerder hij je verraadt.`,choices:opts([...me,...pool.sort((x,y)=>crewSk(y.p)[role]-crewSk(x.p)[role]).slice(0,10).map(x=>({t:`${x.p.first} ${x.p.last||''}`.trim(),ic:faceOf(x.p),s:`${R_[1].toLowerCase()} ${crewSk(x.p)[role]}% · ${prestTxt(x.p)} · ${srcTxt(x.src)} · wil ${cutPct(x)}%`,on:()=>{p.crew[role]=x.p.id;closeModal();refreshSheet()}})),...(p.crew[role]?[{t:'Rol leegmaken',on:()=>{delete p.crew[role];closeModal();refreshSheet()}}]:[])])})}

// ---------- 25.3 de overval ----------
let ST25=null;
function h25Run(tk){const H=HEISTS[tk],C=calc25(tk),p=C.p;if(lock25(tk)){toast(lock25(tk));return}if(C.open&&H.cls!=='klein'){toast('Je crew is nog niet compleet');return}
  if(C.gk&&S.money<C.gk){toast('Te weinig geld voor de uitrusting');return}cash(-C.gk);closeSheet();
  const eta=H.cls==='klein'?ri(3,6):clamp(ri(5,9)-(H.cls==='overheid'?2:0)+Math.round(p.intel.bew/34)-Math.round((S.crim.heat||0)/40),2,12);
  const st=ST25={tk,H,p,cls:H.cls,plan:H.cls==='klein'?'klein':p.plan,mates:C.mates.map(x=>({...x,sk:C.skOf(x),hurt:0,dead:0})),q:C.q,gear:{...p.gear},intel:{...p.intel},alarm:0,eta,eta0:eta,min:0,loot:1,hurt:0,dead:0,ev:p.seen*.08+(p.ins?.1:0),last:'',i:0,pol:0,lines:[],grab:0,skim:null,vault:0};
  if(st.plan==='luid')h25Alarm(st,1);
  st.seq=st.cls==='klein'?[M25.kleinIn,M25.weg]:[M25.binnen,M25.mensen,M25.kluis,M25.onverwacht,...(['groot','overheid'].includes(st.cls)?[M25.grijpen]:[]),M25.weg];
  h25Next(st)}
const sk25=(st,r)=>{const m=st.mates.find(x=>x.r===r&&!x.dead);return m?m.sk:st.cls==='klein'?mySk25(r):Math.round(st.q*.7)};
const nm25=(st,r)=>{const m=st.mates.find(x=>x.r===r&&!x.dead);return m?(m.src==='me'?'Jij':m.p.first):'Jij'};
function h25Alarm(st,force,txt){if(st.alarm)return false;st.alarm=1;if(!force)st.last+=' '+(txt||pick(['Ergens begint een alarm te loeien.','Een rood lampje gaat knipperen: het stille alarm.','Je hoort een pieptoon. Het alarm is af.']));return true}
function h25Trip(st,p){if(st.alarm)return;if(st.alarmOff)p*=.3;p*=(1-st.intel.cam/220)*(st.gear.stoor?.55:1);if(chance(clamp(p,0,.95)))h25Alarm(st)}
function h25Tick(st,m){st.min+=m;if(st.alarm)st.eta-=m}
function h25Skip(st){const k=st.seq.indexOf(M25.kluis);if(k>=0&&st.i<=k)st.loot*=.25;st.i=st.seq.indexOf(M25.weg)}
function h25Next(st){if(ST25!==st||!S.alive)return;if(st.alarm&&st.eta<=0&&!st.pol){st.pol=1;return M25.politie(st)}const f=st.seq[st.i++];if(!f)return h25End(st,'ok');f(st)}
function h25M(st,o){const H=st.H;const clock=st.alarm?(st.eta>0?`<b style="color:${st.eta<=2?'var(--bad)':'var(--warn)'}">⏱️ Politie over ${st.eta} min</b>`:`<b style="color:var(--bad)">🚨 De politie is er</b>`):'<b style="color:var(--good)">🔕 Nog geen alarm</b>';
  const step=st.cls==='klein'?'':` · moment ${Math.min(st.i,st.seq.length)} van ${st.seq.length}`;
  const t=(st.last?st.last.trim()+' ':'')+o.x;st.last='';
  modal({title:o.t,em:o.em,cat:`${H.em} ${h25Name(st.tk)}${step}`,text:t,html:`<div class="muted" style="margin:6px 0 2px">${clock} · ${st.min} min binnen${st.hurt?` · 🤕 gewond`:''}</div>`,
    choices:opts(o.ch.filter(c=>!c.c||c.c(st)).map(c=>({t:c.t,s:c.s||'',on:()=>{closeModal();const r=c.f(st);if(r!=='wait')h25Next(st)}})),false)})}
// helper: kans met een vaardigheid (0-100) en een basis
const pr25=(base,skl,f=1)=>clamp(base+(skl-50)/120*f,.05,.95);
function shot25(st,who){// er valt een schot: iemand raakt gewond of overlijdt
  if(chance(.45)){st.dead++;kar(-15);return who==='bewaker'?' Er valt een schot. De bewaker zakt in elkaar en staat niet meer op.':' Er valt een schot. Iemand blijft roerloos liggen.'}st.ev+=.15;return ' Er valt een schot. Iemand raakt gewond aan zijn been.'}
const M25={
 kleinIn:st=>{const H=st.H;h25M(st,{t:'Binnen',em:H.em,x:`Je staat in ${lw25(st.tk).replace(/^een /,'de ')}. Achter de toonbank staat ${pick(['een jongen van een jaar of twintig','een vrouw die net haar dienst begint','een oudere man met een leesbril','een student met oortjes in'])}. ${pick(['Er is verder niemand.','Er staat nog één klant bij de koeling.','Buiten rijdt een auto langzaam voorbij.'])}`,ch:[
   {t:'😠 Dreigen en het geld uit de kassa eisen',s:`Intimideren ${mySk25('kracht')}%`,f:st=>{h25Tick(st,2);skUp(['intim'],2);if(chance(pr25(.62,mySk25('kracht')))){st.last='Met trillende handen legt hij alles op de toonbank.';if(chance(.25))h25Alarm(st,0,'Je ziet zijn voet naar een knopje onder de toonbank gaan. Te laat.')}else{st.loot=.4;h25Alarm(st,0,'Hij drukt meteen op de alarmknop en duikt weg. Je graait wat er ligt.')}st.ev+=.15}},
   {t:'🔫 Een nepwapen laten zien',s:'Iedereen luistert, maar de straf is zwaarder',f:st=>{h25Tick(st,1);st.wap=1;st.loot=1.15;st.ev+=.2;skUp(['intim'],1);st.last='Niemand doet iets doms. De kassa gaat open en je krijgt ook de envelop uit de la.';if(chance(.3))h25Alarm(st,0,'Achter je glipt de klant naar buiten en belt de politie.')}},
   {t:'🤫 Wachten tot hij naar achteren loopt',s:`Sluipen ${mySk25('oplet')}% · minigame`,f:st=>{MGS.bewaker(f=>{h25Tick(st,3);skUp(['sluip'],2);if(f>=.6){st.loot=.75;st.ev+=.05;st.last='Je leegt de kassa terwijl hij achter de dozen staat. Niemand ziet je.'}else if(f>=.3){st.loot=.6;h25Alarm(st,0,'Hij komt net terug als je de la dichtschuift. Hij grijpt de telefoon.')}else{st.loot=.2;st.ev+=.2;h25Alarm(st,0,'Hij ziet je meteen. Je pakt een paar briefjes en hij drukt op de alarmknop.')}h25Next(st)});return 'wait'}},
   {t:'🚶 Toch maar niet',s:'Je loopt weer naar buiten',f:st=>{h25End(st,'stop');return 'wait'}}]})},
 binnen:st=>{const H=st.H,v=VAULT25[st.tk]||'de kluis';
  if(st.plan==='stil')return h25M(st,{t:'Naar binnen',em:'🌙',x:`Het is drie uur 's nachts. ${st.tk==='transport'||st.tk==='dnb'?'Het transport staat in de laadhal geparkeerd.':`Jullie staan bij de achteringang van ${lw25(st.tk).replace(/^een /,'de ')}.`} Ergens daarbinnen ligt ${v}.`,ch:[
   {t:'🔓 Het slot openpeuteren',s:`${nm25(st,'kraken')} · kraken ${sk25(st,'kraken')}% · minigame`,f:st=>{MGS.slot(f=>{h25Tick(st,3);if(f>=.6)st.last='Klik. De deur gaat open.';else{h25Tick(st,2);h25Trip(st,.55);st.last=st.alarm?'Het slot geeft het pas na lang wrikken op. '+st.last.trim():'Het duurt lang, maar de deur gaat open.'}h25Next(st)});return 'wait'}},
   {t:'💻 Het alarm uitzetten',s:`${nm25(st,'hack')} · hacken ${sk25(st,'hack')}% · minigame`,f:st=>{MGS.alarm(f=>{h25Tick(st,4);if(f>=.75){st.alarmOff=1;st.last='Alle lampjes springen op groen. Het alarm staat uit.'}else{h25Trip(st,.5);if(!st.alarm)st.last='Het systeem doet raar, maar er gaat niets af.'}h25Next(st)});return 'wait'}},
   {t:'🪜 Via het dak',s:`Langzaam en lastig · sluipen ${sk25(st,'oplet')}%`,f:st=>{h25Tick(st,6);if(chance(pr25(.7,sk25(st,'oplet')))){st.alarmOff=st.intel.cam>=40?1:0;st.last='Via een dakraam laten jullie je zakken. Niemand merkt iets.'}else{st.hurt+=ri(8,18);h25Trip(st,.35);st.last='Je glijdt uit en valt op een plat dak. Je enkel doet pijn.'}}}]});
  if(st.plan==='luid')return h25M(st,{t:'Naar binnen',em:'💥',x:`${st.tk==='transport'||st.tk==='dnb'?'De geldwagen stopt voor de deur. Jullie busje blokkeert de weg.':`Jullie stormen ${lw25(st.tk).replace(/^een /,'de ')} binnen.`} Het alarm loeit meteen. Vanaf nu tikt de klok.`,ch:[
   {t:'💥 De deur rammen met de bus',s:'Het snelst, maar je kunt je bezeren',f:st=>{h25Tick(st,1);if(chance(.25)){st.hurt+=ri(6,14);st.last='Met een klap staan jullie binnen. Je hoofd raakt het stuur.'}else st.last='Met een klap staan jullie binnen.'}},
   {t:'🔫 Wapens trekken en schreeuwen',s:`Intimideren ${sk25(st,'kracht')}%`,f:st=>{h25Tick(st,2);st.scared=1;st.ev+=.1;st.last='"IEDEREEN OP DE GROND!" Het is meteen doodstil.'}},
   {t:'😷 Snel en zonder geschreeuw',s:'Minder paniek, maar het kost tijd',f:st=>{h25Tick(st,3);st.calm=1;st.last='Jullie lopen rustig naar binnen. Het duurt even voordat iemand doorheeft wat er gebeurt.'}}]});
  return h25M(st,{t:'Naar binnen',em:'🎭',x:`Jullie dragen ${pick(['de uniformen van een beveiligingsbedrijf','overalls van een liftmonteur','jassen van een schoonmaakbedrijf','vesten van een verhuisbedrijf'])}. Bij de ingang zit een portier.`,ch:[
   {t:'🪪 Pasjes laten zien en doorlopen',s:`${nm25(st,'binnen')} · toneelspel ${sk25(st,'binnen')}%`,f:st=>{h25Tick(st,2);const p=pr25(.6+st.intel.bew/400+(st.gear.unif?.1:-.2),sk25(st,'binnen'));if(chance(p)){st.alarmOff=1;st.last='De portier knikt en drukt op de knop. Jullie zijn binnen.'}else{h25Alarm(st,0,'De portier fronst en pakt de telefoon. "Ik bel even met kantoor." Jullie lopen snel door, maar hij drukt op de knop.')}}},
   {t:'📋 Zeggen dat je een inspectie komt doen',s:`Praten ${S.sk.sociaal||0}%`,f:st=>{h25Tick(st,3);if(chance(pr25(.55,S.sk.sociaal||0))){st.alarmOff=1;st.last='"Inspectie? Niemand vertelt mij ooit iets." Hij laat jullie binnen.'}else{st.ev+=.15;h25Alarm(st,0,'Hij belt zijn baas. Die weet van niets. Het alarm gaat af.')}}},
   {t:'🍕 Als bezorger aanbellen',s:'Simpel, maar de camera ziet je gezicht',f:st=>{h25Tick(st,2);st.ev+=.2;if(chance(.65))st.last='De deur gaat open voor de pizza. De rest volgt.';else h25Alarm(st,0,'"Ik heb niets besteld." De deur blijft dicht en het alarm gaat af. Jullie gaan via de zijkant.')}}]})},
 mensen:st=>{if(st.plan==='stil')return h25M(st,{t:'De bewaker',em:'🔦',x:`Een bewaker loopt zijn ronde. De lichtbundel van zijn zaklamp komt jullie kant op.${st.intel.bew>=60?' Je wist dat hij hier rond deze tijd zou zijn.':''}`,ch:[
   {t:'🙈 Wegduiken en wachten',s:'Minigame · kost tijd',f:st=>{MGS.bewaker(f=>{h25Tick(st,3);if(f>=.6)st.last='Hij loopt vlak langs je heen en verdwijnt de gang in.';else h25Alarm(st,0,'Hij schijnt recht in je gezicht. "HÉ!" Hij rent weg en drukt op de alarmknop.');h25Next(st)});return 'wait'}},
   {t:'💪 Hem overmeesteren',s:`${nm25(st,'kracht')} · kracht ${sk25(st,'kracht')}%`,f:st=>{h25Tick(st,2);st.ev+=.05;if(chance(pr25(.6,sk25(st,'kracht')))){st.last='Hij ligt binnen een paar tellen vastgebonden op de grond.'}else{st.hurt+=ri(5,15);h25Alarm(st,0,'Hij verzet zich en raakt de alarmknop op zijn riem.');if(st.gear.wap&&chance(.3))st.last+=shot25(st,'bewaker')}}},
   {t:'💶 Hem omkopen',s:`${fmt(Math.round(5000*(S.cpi||1)))} · hij kent nu je gezicht`,c:st=>S.money>=5000*(S.cpi||1),f:st=>{h25Tick(st,2);cash(-Math.round(5000*(S.cpi||1)));st.ev+=.25;if(chance(.65))st.last='Hij telt het geld en loopt de andere kant op.';else h25Alarm(st,0,'Hij pakt het geld aan en drukt meteen daarna op de alarmknop.')}}]});
  const n=st.tk==='transport'||st.tk==='dnb'?'twee bewakers van het transport':pick(['vier medewerkers en drie klanten','twee bewakers en een handvol personeel','een stuk of tien mensen']);
  return h25M(st,{t:'Mensen rustig houden',em:'🧍',x:`Binnen zijn ${n}. ${st.scared?'Iedereen ligt op de grond, maar een paar mensen huilen.':'Ze kijken jullie verbijsterd aan.'}`,ch:[
   {t:'🗣️ Rustig toespreken: niemand raakt gewond',s:`Praten ${S.sk.sociaal||0}%`,f:st=>{h25Tick(st,2);if(chance(pr25(.6+(st.calm?.1:0),S.sk.sociaal||0)))st.last='"Doe wat we zeggen, dan gaat iedereen vanavond gewoon naar huis." Ze knikken.';else{st.panic=1;h25Trip(st,.6);st.last=(st.last+' Een vrouw begint te gillen en rent naar de nooduitgang.').trim();h25Tick(st,1)}}},
   {t:'🔫 Iedereen op de grond, wapens in de lucht',s:`${nm25(st,'kracht')} · kracht ${sk25(st,'kracht')}%${st.gear.wap?' · echte wapens':''}`,f:st=>{h25Tick(st,1);st.ev+=.1;kar(-3);if(chance(pr25(.7,sk25(st,'kracht')))){st.last='Niemand durft nog te bewegen.';if(st.gear.wap&&chance(.08))st.last+=shot25(st)}else{st.panic=1;h25Trip(st,.7);st.last='Een man probeert de wapens te pakken.'+(st.gear.wap&&chance(.35)?shot25(st):' Na een worsteling ligt hij op de grond.')}}},
   {t:'🔗 Iedereen vastbinden',s:'Het veiligst, maar het kost veel tijd',f:st=>{h25Tick(st,4);st.last='Met tie-wraps zitten ze binnen een paar minuten vast. Niemand raakt gewond.'}}]})},
 kluis:st=>{const v=VAULT25[st.tk]||'de kluis';const kq=sk25(st,'kraken'),len=clamp(7-Math.floor(kq/25)-Math.floor(st.intel.klu/40)+(st.H.d>=4?1:0),3,8);
  return h25M(st,{t:v[0].toUpperCase()+v.slice(1),em:'🔐',x:`Jullie staan voor ${v}.${st.intel.klu>=50?' Je weet precies wat voor slot het is.':st.intel.klu>0?' Je weet een beetje wat je kunt verwachten.':' Je hebt geen idee wat je kunt verwachten.'}`,ch:[
   {t:'🔐 Kraken',s:`${nm25(st,'kraken')} · kraken ${kq}% · minigame`,f:st=>{MGS.kluis(f=>{h25Tick(st,3);st.vault=f;skUp(['kraak'],2);st.loot*=f>=.8?1:f>=.5?.6:.25;st.last=f>=.8?'Het slot klikt. Alles gaat open.':f>=.5?'Je krijgt maar een deel open.':'Het slot blokkeert. Er is maar een klein deel te pakken.';h25Next(st)},len);return 'wait'}},
   {t:'🔩 Openboren',s:'Lukt altijd, maar kost veel tijd en maakt lawaai',c:st=>st.gear.boor,f:st=>{h25Tick(st,ri(6,9));st.vault=1;if(st.plan==='stil')h25Trip(st,.35);st.last='Het boren duurt eindeloos, maar dan geeft het staal het op.'}},
   {t:'🧑‍💼 De manager dwingen hem te openen',s:`${nm25(st,'kracht')} · kracht ${sk25(st,'kracht')}%`,c:st=>st.plan!=='stil'&&!['pin','haven'].includes(st.tk),f:st=>{h25Tick(st,3);kar(-4);st.ev+=.1;if(chance(pr25(.6+(st.gear.wap?.1:0),sk25(st,'kracht')))){st.vault=1;st.last='Met trillende vingers toetst de manager de code in.'}else{h25Tick(st,3);st.loot*=.5;st.last='De manager zegt dat er een tijdslot op zit. Na een paar minuten gaat er maar één la open.'}}},
   {t:'🧨 Opblazen',s:'Snel, maar een deel gaat kapot en iedereen hoort het',f:st=>{h25Tick(st,2);st.vault=1;st.loot*=.75;h25Alarm(st,0,'De knal is tot in de wijk te horen.');if(chance(.15)){st.hurt+=ri(10,25);st.last+=' Je stond te dichtbij. Je oren suizen en je arm bloedt.'}}}]})},
 onverwacht:st=>{const pool=[];const mt=st.mates.filter(x=>x.src!=='me'&&!x.dead);
  if(!st.alarm)pool.push('knop');if(st.plan!=='stil')pool.push('held','agent','herkend');else pool.push('herkend','knop');if(mt.length)pool.push('paniek','afroom');
  const k=pick(pool),m=mt.length?pick(mt):null;
  if(k==='knop')return h25M(st,{t:'Het stille alarm',em:'🚨',x:'Je ziet een rood lampje knipperen. Iemand heeft het stille alarm ingedrukt. De politie is onderweg.',ch:[
   {t:'⏩ Doorgaan, we hebben nog tijd',s:'Meer buit, meer risico',f:st=>{h25Alarm(st,1);st.eta=Math.max(2,st.eta-2)}},
   {t:'🏃 Meteen weg met wat we hebben',s:'Minder buit, meer kans om weg te komen',f:st=>{h25Alarm(st,1);st.loot*=.75;st.seq=st.seq.filter(f=>f===M25.weg||st.seq.indexOf(f)<st.i)}}]});
  if(k==='held')return h25M(st,{t:'Een held',em:'🦸',x:`${pick(['Een bewaker','Een grote man in een trainingspak','Een oud-militair'])} besluit de held uit te hangen en komt op jullie af.`,ch:[
   {t:'🏃 Laten gaan',s:'Hij rent naar buiten en belt de politie',f:st=>{h25Alarm(st,0,'Hij rent naar buiten en belt de politie.');st.eta=Math.max(1,st.eta-1)}},
   {t:'💪 Tackelen',s:`${nm25(st,'kracht')} · kracht ${sk25(st,'kracht')}%`,f:st=>{h25Tick(st,1);if(chance(pr25(.55,sk25(st,'kracht'))))st.last='Hij ligt op de grond voordat hij weet wat er gebeurt.';else{st.hurt+=ri(6,16);st.last='Hij is sterker dan hij eruitziet. Je krijgt een paar flinke klappen voordat hij eronder ligt.'}}},
   {t:'🔫 Het wapen op hem richten',s:st.gear.wap?'Echte wapens: het kan fout gaan':'Bluffen met een nepwapen',f:st=>{h25Tick(st,1);kar(-4);if(st.gear.wap&&chance(.3))st.last=shot25(st).trim();else if(chance(.75))st.last='Hij blijft staan en steekt zijn handen omhoog.';else{h25Alarm(st,0,'Hij gelooft je niet en rent weg.')}}}]});
  if(k==='agent')return h25M(st,{t:'Een agent buiten dienst',em:'👮',x:'Tussen de klanten staat een agent in burger. Je ziet zijn hand naar zijn jas gaan.',ch:[
   {t:'💪 Hem ontwapenen',s:`${nm25(st,'kracht')} · kracht ${sk25(st,'kracht')}%`,f:st=>{h25Tick(st,1);if(chance(pr25(.5,sk25(st,'kracht'))))st.last='Je bent hem net voor. Zijn wapen ligt nu in jouw tas.';else{st.hurt+=ri(10,25);h25Alarm(st,0,'Hij is sneller. Er valt een schot dat je arm schampt. Hij roept versterking op.');st.eta=Math.max(1,st.eta-2)}}},
   {t:'🗣️ Rustig blijven praten',s:'Hem laten merken dat niemand gewond hoeft te raken',f:st=>{h25Tick(st,2);if(chance(pr25(.5,S.sk.sociaal||0)))st.last='Hij kijkt naar de mensen om zich heen en besluit niets te doen.';else{h25Alarm(st,0,'Hij knikt, maar belt stiekem zijn collega\'s.');st.eta=Math.max(1,st.eta-1)}}},
   ...(st.gear.wap?[{t:'🔫 Als eerste schieten',s:'Een agent neerschieten maakt alles veel erger',f:st=>{h25Tick(st,1);kar(-20);st.dead++;st.copdown=1;st.ev+=.3;h25Alarm(st,1);st.eta=Math.max(1,st.eta-3);st.last='Het gaat heel snel. De agent ligt op de grond en beweegt niet meer. Overal klinken sirenes.'}}]:[])]});
  if(k==='herkend')return h25M(st,{t:'Iemand herkent je',em:'😳',x:`${pick(['Een oud-klasgenoot','De buurvrouw van je moeder','Een jongen van je oude sportclub'])} staat er ook. "Ben jij het?"`,ch:[
   {t:'😠 Dreigen dat hij zijn mond houdt',s:'Hij zwijgt misschien, maar de recherche weet hem te vinden',f:st=>{h25Tick(st,1);kar(-5);st.ev+=chance(.5)?.15:.35;st.last='Hij knikt bleek. Of hij zijn mond houdt, zie je later wel.'}},
   {t:'🤷 Doen alsof je hem niet kent',s:'Je bivakmuts zit toch goed?',f:st=>{h25Tick(st,1);st.ev+=.25;st.last='"Nee, sorry, je vergist je." Je hoort hoe hij twijfelt.'}}]});
  if(k==='paniek')return h25M(st,{t:`${m.p.first} raakt in paniek`,em:'😰',x:`${m.p.first}, je ${ROLES.find(r=>r[0]===m.r)[1].toLowerCase()}, staat te trillen. "Dit gaat fout, ik wil weg!"`,ch:[
   {t:'🫂 Hem kalmeren',s:`Praten ${S.sk.sociaal||0}%`,f:st=>{h25Tick(st,2);if(chance(pr25(.6,S.sk.sociaal||0)))st.last=`${m.p.first} haalt diep adem en gaat verder.`;else{m.sk=Math.round(m.sk*.6);st.last=`${m.p.first} blijft trillen. Hij doet zijn werk, maar slecht.`}}},
   {t:'💼 Zijn taak zelf overnemen',s:'Kost tijd',f:st=>{h25Tick(st,3);m.sk=Math.max(m.sk,mySk25(m.r));st.last=`Je neemt het van ${m.p.first} over.`}},
   {t:'🚪 Hem laten gaan',s:'Hij verdwijnt, maar weet alles van jullie',f:st=>{m.dead=0;m.gone=1;st.mates=st.mates.filter(x=>x!==m);st.leak=(st.leak||[]).concat(m);st.last=`${m.p.first} rent naar buiten. Jullie gaan verder zonder hem.`}}]});
  return h25M(st,{t:'Iemand stopt iets in zijn eigen zak',em:'🤨',x:`Je ziet hoe ${m.p.first} stiekem een stapel ${st.H.goods?st.H.goods:'geld'} in zijn eigen tas stopt.`,ch:[
   {t:'😠 Hem er meteen op aanspreken',s:'Kan uit de hand lopen',f:st=>{h25Tick(st,1);if(chance(.6)){st.last=`${m.p.first} legt het terug. "Grapje, man."`;m.p.rel=clamp((m.p.rel||50)-10)}else{st.hurt+=ri(4,12);st.loot*=.9;st.last=`Jullie krijgen ruzie, midden in de overval. Het kost tijd en hij houdt een deel.`;h25Tick(st,2);m.p.rel=clamp((m.p.rel||50)-25)}}},
   {t:'🤐 Niets zeggen, later afrekenen',s:'Bij het verdelen pak je het terug',f:st=>{st.skim=m;st.loot*=.92;st.last='Je onthoudt het.'}},
   {t:'🔫 Hem ter plekke omleggen',s:'Spelregel: niemand steelt van jou, maar er komt een moordonderzoek',f:st=>{h25Tick(st,1);m.dead=1;st.kill39=(st.kill39||[]).concat(m);st.ev+=.15;st.mates=st.mates.filter(x=>x!==m);st.last=`Eén schot in de achterkamer. ${m.p.first} staat niet meer op. De rest van de crew werkt ineens heel snel en heel stil.`}},
   {t:'🤷 Negeren',s:'Het is niet de moeite',f:st=>{st.loot*=.9;st.last='Je laat het gaan.'}}]})},
 grijpen:st=>h25M(st,{t:'Meer dan je kunt dragen',em:'💰',x:`Er ligt meer dan jullie kunnen meenemen.${st.alarm?` De politie is er over ${st.eta} minuten.`:''}`,ch:[
   {t:'🎒 Alles meenemen wat je kunt',s:'+35% buit, kost 4 minuten',f:st=>{h25Tick(st,4);st.loot*=1.35;st.grab=1;if(st.plan==='stil')h25Trip(st,.2);st.last='Jullie sjouwen tas na tas naar buiten.'}},
   {t:'🗃️ Ook de kluisjes van klanten',s:'+20% buit, kost 3 minuten, meer bewijs',c:st=>['bank','casino','villa'].includes(st.tk),f:st=>{h25Tick(st,3);st.loot*=1.2;st.ev+=.1;st.last='In de kluisjes zitten sieraden, contant geld en papieren die iemand liever geheim had gehouden.'}},
   {t:'✅ Alleen het makkelijke',s:'Geen extra tijd',f:st=>{st.last='Jullie pakken wat er klaarligt en gaan.'}}]}),
 politie:st=>h25M(st,{t:'De politie is er',em:'🚓',x:`${st.cls==='klein'?'Een politieauto stopt met piepende banden voor de deur.':'Blauwe zwaailichten overal. Het gebouw is omsingeld. Een agent roept iets door een megafoon.'}`,ch:[
   {t:'🙌 Overgeven',s:'De straf valt lager uit',f:st=>{h25End(st,'caught',.9);return 'wait'}},
   {t:'🏃 Via de achterkant ontsnappen',s:`Vluchtroutes ${st.intel.vlu}% · sluipen ${sk25(st,'oplet')}%`,f:st=>{if(chance(clamp(.25+st.intel.vlu/300+sk25(st,'oplet')/400,.15,.7))){st.last='Via een nooduitgang en een binnenplaats komen jullie bij de vluchtauto.';st.chase=1;h25Skip(st)}else{h25End(st,'caught',1.2);return 'wait'}}},
   ...(st.gear.wap?[{t:'🔫 Je een weg naar buiten schieten',s:'Heel gevaarlijk. Voor iedereen.',f:st=>{kar(-25);st.ev+=.4;st.shootout=1;
     if(chance(.12)){h25End(st,'dead');return 'wait'}
     if(chance(.45)){st.dead++;st.copdown=1}
     const cm=st.mates.filter(x=>x.src!=='me'&&!x.dead);if(cm.length&&chance(.25)){const x=pick(cm);x.dead=1;st.crewDead=(st.crewDead||[]).concat(x)}
     st.hurt+=ri(10,30);if(chance(.4)){st.last=`Kogels slaan in de muren.${st.copdown?' Een agent gaat neer.':''}${(st.crewDead||[]).length?` ${st.crewDead[0].p.first} wordt geraakt en blijft liggen.`:''} Jullie komen bij de auto.`;st.chase=2;h25Skip(st)}else{h25End(st,'caught',2);return 'wait'}}}]:[])]}),
 weg:st=>{const dq=sk25(st,'rijden'),dn=nm25(st,'rijden');const hot=st.alarm||st.chase;
  return h25M(st,{t:'Wegkomen',em:'🚗',x:hot?`Sirenes in de verte. ${dn==='Jij'?'Jij zit':dn+' zit'} achter het stuur.`:'Niemand heeft iets gemerkt. Nu nog rustig wegkomen.',ch:[
   {t:'🏎️ Plankgas',s:`${dn} · rijden ${dq}%${hot?' · minigame':''}`,f:st=>{if(!hot){st.last='Jullie rijden weg alsof er niets gebeurd is.';h25End(st,'ok');return 'wait'}
     const hard=Math.max(.3,st.H.d*.9*(1.3-dq/100)+(st.chase===2?1:0)-(st.gear.auto?.5:0)-st.intel.vlu/150);MGS.vlucht(f=>{skUp(['rijd'],2);if(f>=.5||chance(.18+st.intel.vlu/250+(st.gear.auto?.15:0)+dq/500))h25End(st,'ok');else h25End(st,'caught',1.15)},hard);return 'wait'}},
   {t:'🔄 Wisselauto twee straten verderop',s:st.intel.vlu>=30?'Je weet waar je hem kunt neerzetten':'Je hebt de route niet goed verkend',f:st=>{const p=hot?clamp(.35+st.intel.vlu/180,.3,.9):.95;if(chance(p)){st.last='In een stille straat stappen jullie over in een gewone auto.';h25End(st,'ok')}else h25End(st,'caught',1.1);return 'wait'}},
   {t:'🚶 Opsplitsen en te voet verder',s:`Sluipen ${mySk25('oplet')}% · iedereen voor zich`,f:st=>{const p=hot?pr25(.5,mySk25('oplet')):.9;skUp(['sluip'],1);const cm=st.mates.filter(x=>x.src!=='me'&&!x.dead);if(cm.length&&chance(hot?.4:.1)){const x=pick(cm);st.mateCaught=x}if(chance(p)){st.loot*=.85;h25End(st,'ok')}else h25End(st,'caught',1.1);return 'wait'}}]})}};

// ---------- 25.4 afloop ----------
function h25Who(st){return `overval op ${lw25(st.tk)}${st.dead?(st.copdown?' en doodslag op een agent':' met dodelijke afloop'):''}`}
function h25Rep(cls){return {klein:4,middel:12,groot:30,overheid:55}[cls]||5}
function h25Common(st){const H=st.H,h=H25();h.done[st.tk]=year();if(H.cls==='klein')S.acts.kl25=(S.acts.kl25||0)+1;delete h.pl[st.tk];
  if(st.hurt)hea(-st.hurt);if(st.dead){MS(st.copdown?'Doodde een agent tijdens een overval':'Bij een overval viel een dode',1);hap(-10)}
  for(const x of st.crewDead||[]){if(x.p){x.p.alive=false;x.p.died=pAge(x.p);try{onDeath(x.p)}catch(e){}L(`${x.p.first} kwam om bij de overval.`,'bad')}}
  for(const x of st.kill39||[])if(x.p&&typeof kill39==='function')kill39(x.p,`je crewlid ${x.p.first}, die stal tijdens de ${h25Who(st)}`);
  const crew=st.mates.filter(x=>x.src!=='me'&&x.p&&!x.dead);return crew}
function h25End(st,how,mult=1){if(ST25!==st)return;ST25=null;const H=st.H;
  if(how==='stop'){doAct('Overval',()=>'Je bedenkt je en loopt weer naar buiten. Niemand weet wat je van plan was.',true,'🚶');return}
  const crew=h25Common(st);
  if(how==='dead'){doAct('Overval',()=>{L(`Tijdens de ${h25Who(st)} kom je om in een vuurgevecht met de politie.`,'bad big');die('een vuurgevecht met de politie');return 'Het vuurgevecht duurt maar een paar tellen. Voor jou is het voorbij.'},false,'💀');return}
  if(how==='caught'){repAdd(2);skUp(['intim'],1);for(const x of crew){if(x.src==='vriend')x.p.rel=clamp((x.p.rel||50)-15)}
    const m=Math.round(ri(H.jail[0],H.jail[1])*mult+st.dead*ri(96,180)*(st.copdown?1.5:1)+(st.wap||st.gear.wap?ri(6,24):0));
    L(`De ${h25Who(st)} mislukt. Je wordt opgepakt.`,'bad');if(typeof crewCaught32==='function')crewCaught32(st,crew,H);Q.push({id:'s_arrest',c:{w:h25Who(st),m,minor:false,fine:0}});processQ();return}
  // gelukt: eerst de buit
  const g=GOODS25[H.goods];const val=Math.round(ri(H.loot[0],H.loot[1])*Math.min(1.8,st.loot)*(S.cpi||1)*(st.plan==='luid'?.9:st.plan==='list'?1.08:1));
  let cash_=val,conv='';if(g){const by=H.goods==='drugs'||H.goods==='lading'?(hasCon('smokkelaar')?['smokkelaar',g[1]+.05]:hasCon('heler')?['heler',g[1]]:null):hasCon('heler')?['heler',g[1]]:null;
    const rate=by?by[1]:g[2];cash_=Math.round(val*rate);conv=` De ${g[0]} (waarde ${fmt(val)}) zet je om ${by?`via ${CR().con[by[0]].n}`:'zelf, onder de prijs en met risico'}: ${fmt(cash_)}.`;if(!by)S.crim.heat=Math.min(100,(S.crim.heat||0)+8)}
  const pct=crew.reduce((s,x)=>s+cutPct(x),0);const fin=(share,o={})=>{const out=new Set([...(o.kill||[]),...(o.take?[o.take]:[])]);const shOf=x=>x===o.take?0:share;
    const crewG=Math.round(cash_*(out.size?crew.filter(x=>!out.has(x)).reduce((s,x)=>s+cutPct(x),0):pct*share)/100);const mine=cash_-crewG;
    doAct('Overval',()=>{if(mine>0)dirtyIn(mine,1);S.crim.heat=Math.min(100,(S.crim.heat||0)+8+H.d*9+(st.dead?25:0));
      if(H.cls!=='klein'){S.crim.heists=(S.crim.heists||0)+1;CR().hs=S.crim.heists}else S.crim.kh=(S.crim.kh||0)+1;repAdd(h25Rep(H.cls)+(st.dead?5:0));
      skUp(['intim','rijd'],1);if(H.jail[1]>=6)S.crim.open.push({w:h25Who(st),m:Math.round(ri(H.jail[0],H.jail[1])+st.dead*ri(96,180)),a:ageY(),ev:Math.round(clamp(st.ev,0,1)*100)/100,h25:1});
      for(const x of o.kill||[])if(typeof kill39==='function')kill39(x.p,`je crewlid ${x.p.first}, na de ${h25Who(st)}`);if(o.take&&typeof take39==='function')take39(o.take);
      for(const x of crew){if(o.kill&&o.kill.includes(x))continue;const share=shOf(x);if(x.src==='vriend')x.p.rel=clamp((x.p.rel||50)+(share>=1?8:share>0?-10:-35));x.p.prest=clamp(prest(x.p)+2)}
      const bt=H25().bt;for(const x of crew){if(o.kill&&o.kill.includes(x))continue;const share=shOf(x);const risk=(share>=1?.04:share>0?.22:.5)+(x.src==='huur'?.08:x.src==='vriend'?-.02:-.04)+(st.dead?.05:0)+(st.skim===x?.1:0);bt.push({id:x.p.id,n:x.p.first,y:year(),risk:Math.round(risk*100)/100,w:h25Who(st),src:x.src})}
      for(const x of st.leak||[])bt.push({id:x.p.id,n:x.p.first,y:year(),risk:.35,w:h25Who(st),src:x.src,ran:1});
      if(st.mateCaught)bt.push({id:st.mateCaught.p.id,n:st.mateCaught.p.first,y:year(),risk:.6,w:h25Who(st),src:st.mateCaught.src,vast:1});
      if(st.p.ins)bt.push({id:0,n:'de insider',y:year(),risk:.15,w:h25Who(st),src:'huur'});if(typeof crewAfter32==='function')crewAfter32(st,crew.filter(x=>!(o.kill&&o.kill.includes(x))),share);
      if(['groot','overheid'].includes(H.cls))MS(`Pleegde een overval op ${lw25(st.tk)}`,2);hap(st.dead?-4:8);if(st.dead)kar(-10);
      if(S.crim.heists>=1&&!S.crim.org&&H.cls!=='klein'&&chance(.3))Q.push({id:'c_maffia',c:EV.c_maffia.ctx()});
      return `${H.cls==='klein'?`Je bent binnen ${st.min} minuten weer buiten.`:`Na ${st.min} minuten staan jullie weer buiten.`}${st.dead?' Er is iemand omgekomen. Dit gaat de recherche niet loslaten.':''}${conv} ${g?'':`Buit: ${fmt(cash_)}.`}${crew.length?` Je crew krijgt ${fmt(crewG)}${share<1?` (afgesproken was ${pct}%)`:` (${pct}%)`}.`:''} Jouw deel: ${fmt(mine)} zwart geld.${st.mateCaught?` ${st.mateCaught.p.first} is onderweg opgepakt.`:''}`.replace(/\s+/g,' ').trim()},true,H.em)};
  if(!crew.length){fin(1);return}
  const ck=Math.round(cash_*pct/100);
  modal({title:'De buit verdelen',em:'💰',cat:`${H.em} ${h25Name(st.tk)}`,text:`Jullie zitten in een garage met de buit op tafel.${conv} De afspraak: de crew krijgt ${pct}% (${fmt(ck)}).${st.skim?` En ${st.skim.p.first} heeft nog iets in zijn eigen tas.`:''}`,choices:opts([
    {t:'⚖️ Eerlijk verdelen',s:'Zoals afgesproken. Iedereen blij.',on:()=>{closeModal();fin(1)}},
    {t:'🤏 Minder geven dan afgesproken',s:'De helft van hun deel. Ze zijn niet blij.',on:()=>{closeModal();fin(.5)}},
    ...(st.skim&&crew.includes(st.skim)?[{t:`✋ Het deel van ${st.skim.p.first} afpakken`,s:'Wie steelt, krijgt niets',on:()=>{closeModal();fin(1,{take:st.skim})}},{t:`🔫 ${st.skim.p.first} omleggen`,s:'Spelregel: een les voor de rest, en een moordonderzoek',on:()=>{closeModal();fin(1,{kill:[st.skim]})}}]:[]),
    {t:'✋ Iemands deel afpakken',s:'Kies wie er niets krijgt',on:()=>{closeModal();modal({title:'Wiens deel?',em:'✋',cat:'De buit verdelen',text:'Wie krijgt er niets?',choices:opts(crew.map(x=>({t:x.p.first,ic:faceOf(x.p),s:`${cutPct(x)}% · ${fmt(Math.round(cash_*cutPct(x)/100))}`,on:()=>{closeModal();fin(1,{take:x})}})))})}},
    {t:'🔫 Iemand omleggen en zijn deel houden',s:'Spelregel: een moordonderzoek volgt',on:()=>{closeModal();modal({title:'Wie?',em:'🔫',cat:'De buit verdelen',text:'Wie ruim je op? Zijn deel is voor jou.',choices:opts(crew.map(x=>({t:x.p.first,ic:faceOf(x.p),s:`${cutPct(x)}% · ${fmt(Math.round(cash_*cutPct(x)/100))}`,on:()=>{closeModal();fin(1,{kill:[x]})}})))})}},
    {t:'💰 Alles zelf houden',s:'Ze krijgen niets. Dat vergeten ze nooit.',on:()=>{closeModal();if(chance(.35)){const x=pick(crew);hea(-ri(8,20));L(`${x.p.first} slaat je in elkaar als je zegt dat er niets voor hem is.`,'bad');fin(.4)}else fin(0)}}],false)})}
// verraad en praten in de jaren erna
E('h25_verraad',{sys:1,need:()=>!inJail(),t:'Verraad',x:c=>c.ran?`${c.n}, die tijdens de ${c.w} wegrende, is opgepakt. Hij praat.`:c.vast?`${c.n} zit vast voor de ${c.w}. Hij krijgt een deal aangeboden als hij jou noemt.`:`Je hoort dat ${c.n} met de recherche praat over de ${c.w}.`,ch:[
 ['⚖️ Een advocaat voor hem betalen',c=>{const k=Math.round(20000*(S.cpi||1));if(S.money<k)return h25Talk(c,'Je hebt het geld niet. '); cash(-k);if(chance(.7))return `Je betaalt ${fmt(k)} voor zijn advocaat. ${c.n} houdt zijn mond.`;return h25Talk(c,`Je betaalt ${fmt(k)}, maar ${c.n} praat toch. `)},c=>!c.ran],
 ['😠 Hem laten weten dat hij beter kan zwijgen',c=>{kar(-6);S.crim.heat=Math.min(100,(S.crim.heat||0)+5);if(chance(.55))return `${c.n} krijgt de boodschap. Hij zegt niets meer.`;return h25Talk(c,'Het werkt averechts. ')}],
 ['🛫 Onderduiken',c=>{if(CR().pas&&chance(.7)){S.crim.heat=Math.max(0,(S.crim.heat||0)-20);return 'Met je valse paspoort zit je een paar maanden in het buitenland. Als je terugkomt is het stil.'}if(chance(.35))return 'Je zit een tijd bij een kennis op de bank. Het waait over.';return h25Talk(c,'Ze vinden je toch. ')}],
 ['🤷 Niets doen',c=>chance(.45)?`${c.n} houdt het bij vaag gepraat. De recherche komt niet verder.`:h25Talk(c,'')]]});
function h25Talk(c,pre){const o=(S.crim.open||[]).findIndex(x=>x.w===c.w);const m=o>=0?S.crim.open.splice(o,1)[0].m:ri(36,96);Q.push({id:'s_caught',c:{w:c.w,m}});return `${pre}${c.n} vertelt alles wat hij weet.`}
F8.year.push(()=>{if(!S.alive||!S.crim||!S.crim.h25)return;const h=H25();if(inJail())return;
  // één verraad per jaar, hooguit drie jaar na de klus
  h.bt=h.bt.filter(b=>year()-b.y<=3&&(S.crim.open||[]).some(o=>o.w===b.w));
  for(const b of h.bt.slice()){if(chance(b.risk*(year()-b.y<=1?1:.5))){h.bt=h.bt.filter(x=>x!==b);Q.push({id:'h25_verraad',c:{...b}});break}}
  // bewijs: hoe meer sporen, hoe groter de kans dat de recherche je vindt
  for(const o of S.crim.open||[]){if(o.h25&&o.ev&&chance(o.ev*.15)){S.crim.open=S.crim.open.filter(x=>x!==o);Q.push({id:'s_caught',c:{w:o.w,m:o.m}});break}}});
// het crimescherm en de oude bankoverval openen het nieuwe overzicht
crime=(f=>function(cr,em){if(cr&&cr.id==='bank'){openSheet('Overvallen',sheetHeists,true);return}return f.apply(this,arguments)})(crime);
