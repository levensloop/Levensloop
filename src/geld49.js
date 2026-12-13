/* ================= FASE 49: meer doen met je geld (voor iedereen) =================
   Vraag Thijmen (13 dec): "Er is te weinig wat je kunt doen met je geld, niet alleen bezittingen maar überhaupt."
   Er was al: beleggen, startups, verhuurpanden (realty.js), verzamelingen (heir.js), stichting en personeel (money13.js),
   lenen op verzoek (people9.js). Nieuw, voor iedereen vanaf 18 jaar (Bezit → Meer met je geld, of Financiën):
   49.1 mensen: geld uitlenen aan familie en vrienden (p.l49 {a,in,y,d,st}) en instappen in hun plan (p.i49 {n,in,v,y,st})
   49.2 opknappers (S.flip49): kopen, opknappen (licht, grondig, luxe; met verrassingen), doorverkopen
   49.3 kunst (S.art49) en het veilinghuis (S.vl49): jong talent, gevestigd, oude meesters; bieden tegen anderen;
        waarde verandert elk jaar; uitlenen aan een museum
   49.4 sponsoren (S.sp49): amateurclub, goed doel, jong talent (deelt mee als het doorbreekt), festival, profclub
   49.5 mecenas (S.mec49): gebouwen met jouw naam, prestatie Mecenas
   49.6 familiefonds (S.fund49 {v,in,pay}): groeit, keert uit aan (klein)kinderen, gaat buiten de erfenis om naar je erfgenaam */

const gs49=()=>{const u=Math.max(1e-9,R()),v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const FL49=()=>{if(!Array.isArray(S.flip49))S.flip49=[];return S.flip49};
const AT49=()=>{if(!Array.isArray(S.art49))S.art49=[];return S.art49};
const SP49=()=>{if(!S.sp49||typeof S.sp49!=='object')S.sp49={};return S.sp49};
const MC49=()=>{if(!Array.isArray(S.mec49))S.mec49=[];return S.mec49};
const FD49=()=>{if(!S.fund49)S.fund49={v:0,in:0,pay:0};return S.fund49};
const flipVal49=x=>Math.round(x.mv*(.55+.45*x.cond/100)*(x.lux?1.08:1)*(x.mk||1));
const artVal49=()=>(Array.isArray(S.art49)?S.art49:[]).reduce((t,x)=>t+(x.v||0),0);
const flipSum49=()=>(Array.isArray(S.flip49)?S.flip49:[]).reduce((t,x)=>t+flipVal49(x),0);
const planSum49=()=>(S.rel||[]).reduce((t,p)=>t+(p.i49&&p.i49.st!=='failliet'?(p.i49.v||0):0),0);
const loanSum49=()=>(S.rel||[]).reduce((t,p)=>t+(p.l49?(p.l49.a||0):0),0);
netWorth=(f=>function(){let v=f.apply(this,arguments);try{if(S)v+=artVal49()+flipSum49()+planSum49()}catch(e){}return v})(netWorth);

// ---------- het overzicht ----------
function sheetGeld49(el){const F=FD49(),sp=Object.values(SP49()).reduce((t,x)=>t+(x.st==='ster'?0:x.k||0),0);
  card(el,`<h3>💸 Meer met je geld</h3>${kv([['Kunst',fmt(artVal49())],['Opknappers',fmt(flipSum49())],['Uitgeleend',fmt(loanSum49())],['Ingestapt bij mensen',fmt(planSum49())],['Sponsoring per jaar',fmt(sp)],['Familiefonds',fmt(F.v)]])}`);
  if(ageY()<18){empty(el,'Dit kan vanaf 18 jaar.');return}
  const v=sec(el,'Vastgoed');row(v,{ic:'🔨',t:'Opknappers',s:FL49().length?`${FL49().length} ${FL49().length===1?'huis':'huizen'} · ${fmt(flipSum49())}`:'Een vervallen huis kopen, opknappen en met winst verkopen',on:()=>openSheet('Opknappers',sheetFlip49,true)});
  const k=sec(el,'Kunst');row(k,{ic:'🖼️',t:'Het veilinghuis',s:'Elk jaar nieuwe kavels · bied tegen anderen',dis:inJail(),on:()=>openSheet('Veilinghuis',sheetVeil49,true)});
  if(AT49().length)row(k,{ic:'🎨',t:'Je kunstcollectie',s:`${AT49().length} ${AT49().length===1?'werk':'werken'} · ${fmt(artVal49())}`,on:()=>openSheet('Je kunstcollectie',sheetArt49,true)});
  const m=sec(el,'Mensen');row(m,{ic:'🤝',t:'Uitlenen en instappen',s:`Familie en vrienden helpen, of meedoen met hun plannen${loanSum49()?` · nog ${fmt(loanSum49())} open`:''}`,on:()=>openSheet('Uitlenen en instappen',sheetMens49,true)});
  const n=sec(el,'Je naam');const ns=Object.keys(SP49()).length;row(n,{ic:'📣',t:'Sponsoren',s:ns?`${ns} ${ns===1?'contract':'contracten'} · ${fmt(sp)} per jaar`:'Een club, een goed doel, een talent, een festival',on:()=>openSheet('Sponsoren',sheetSp49,true)});
  row(n,{ic:'🏛️',t:'Mecenas',s:MC49().length?`${MC49().length} ${MC49().length===1?'gebouw':'gebouwen'} met jouw naam`:'Een bibliotheek, een school of een ziekenhuisvleugel met jouw naam',on:()=>openSheet('Mecenas',sheetMec49,true)});
  const fa=sec(el,'Familie');row(fa,{ic:'🌳',t:'Familiefonds',s:F.v?`${fmt(F.v)} · ${F.pay?`keert ${F.pay}% per jaar uit`:'keert niets uit'}`:'Geld voor je kinderen en kleinkinderen, buiten de erfenis om',on:()=>openSheet('Familiefonds',sheetFund49,true)})}
sheetAssets=(f=>function(el){const r=f.apply(this,arguments);try{if(ageY()<18)return r;const g=[...el.querySelectorAll('.shead')].find(h=>h.textContent==='Geld');const s=g?g.parentNode:sec(el,'Geld');
  row(s,{ic:'💸',t:'Meer met je geld',s:'Kunst, opknappers, uitlenen, sponsoren, mecenas, familiefonds',on:()=>openSheet('Meer met je geld',sheetGeld49,true)})}catch(e){}return r})(sheetAssets);
sheetFinance=(f=>function(el){const r=f.apply(this,arguments);try{if(ageY()<18)return r;const h=[...el.querySelectorAll('.shead')].find(x=>x.textContent==='Investeren in startups');if(!h)return r;
  row(h.parentNode,{ic:'💸',t:'Meer met je geld',s:'Kunst, opknappers, uitlenen, sponsoren, mecenas, familiefonds',on:()=>openSheet('Meer met je geld',sheetGeld49,true)})}catch(e){}return r})(sheetFinance);

// ---------- 49.1 uitlenen en instappen ----------
const DOEL49=['een huis kopen','schulden aflossen','een opleiding betalen','een auto kopen','een bruiloft betalen','een verbouwing'];
const PLAN49=[['🍝','een restaurant beginnen'],['📦','een webshop opzetten'],['🏗️','een eigen bouwbedrijf'],['📱','een app laten bouwen'],['💇','een kapsalon openen'],['🍺','een brouwerij beginnen'],['☕','een koffiezaak openen'],['🚚','een transportbedrijf']];
function sheetMens49(el){card(el,`<span class="muted">Leen geld uit aan familie en vrienden, of stap in als ze iets willen beginnen. Sommigen betalen netjes terug, anderen niet. Wie je goed kent, betaalt eerder terug.</span>`);
  const open=(S.rel||[]).filter(p=>p.l49||p.i49);if(open.length){const s=sec(el,'Lopend');for(const p of open){if(p.l49)row(s,{ic:'💶',t:`${p.first} ${p.last}`,s:`Nog ${fmt(p.l49.a)} van ${fmt(p.l49.in)} · voor ${p.l49.d}${p.l49.st==='vast'?' · betaalt niet meer':''}`,on:()=>loanMenu49(p)});
    if(p.i49)row(s,{ic:p.i49.em||'🚀',t:`${p.first}: ${p.i49.n}`,s:p.i49.st==='failliet'?'Failliet':`Ingelegd ${fmt(p.i49.in)} · jouw deel nu ${fmt(p.i49.v)}${p.i49.st==='groot'?' · een groot succes':''}`,on:()=>planMenu49(p)})}}
  const c=(S.rel||[]).filter(p=>isHuman(p)&&p.alive&&pAge(p)>=18&&(p.rel||0)>=25&&!p.l49&&!p.i49).sort((a,b)=>(b.rel||0)-(a.rel||0)).slice(0,12);
  const s2=sec(el,'Wie kun je helpen?');if(!c.length){empty(s2,'Niemand die je goed genoeg kent.');return}
  for(const p of c)row(s2,{ic:'🧑',t:`${p.first} ${p.last}`,s:`${cap(p.role||'kennis')} · ${pAge(p)} jaar · band ${Math.round(p.rel||0)}%`,dis:inJail(),dots:true,on:()=>personMenu49(p)})}
function personMenu49(p){const pl=plan49Of(p);modal({title:`${p.first} ${p.last}`,em:'🤝',cat:'Meer met je geld',text:`${Who(p)} wil ${pl.d} en kan wel wat hulp gebruiken. Of ${p.first} ${pl.p?`wil ${pl.p[1]}`:'heeft geen plannen'}.`,choices:opts([
  {t:'💶 Geld uitlenen',cls:'go',on:()=>{closeModal();lend49(p,pl.d)}},
  ...(pl.p?[{t:`${pl.p[0]} Instappen in het plan`,on:()=>{closeModal();invest49(p,pl)}}]:[]),
  {t:'Toch niet',on:closeModal}])})}
function plan49Of(p){if(!p.pl49||p.pl49.y!==year()){const a=pAge(p);p.pl49={y:year(),d:pick(DOEL49),p:a>=20&&a<=62&&chance(.7)?pick(PLAN49):null,k:cpiK(pick([20,40,75,120,200,350])*1000)}}return p.pl49}
function lend49(p,d){const am=[5000,20000,50000,150000,500000].map(cpiK).filter(a=>a<=S.money);if(!am.length){toast('Daar heb je het geld niet voor');return}
  modal({title:'Hoeveel leen je uit?',em:'💶',cat:`${p.first} ${p.last}`,text:`Voor ${d}. Zonder rente, gewoon terugbetalen.`,choices:opts(am.map(a=>({t:fmt(a),on:()=>{closeModal();doAct('Geld uitlenen',()=>{cash(-a);p.l49={a,in:a,y:year(),d,st:'loopt'};p.rel=clamp((p.rel||0)+ri(5,12));memAdd(p,'geld+');return `Je maakt ${fmt(a)} over. ${p.first} omhelst je en belooft het terug te betalen.`},true,'💶')}})).concat([{t:'Toch niet',on:closeModal}]))})}
function invest49(p,pl){const k=pl.k,pp=pl.p;if(S.money<k){toast(`Het plan vraagt ${fmt(k)}`);return}
  ask(`Instappen bij ${p.first}?`,`${p.first} wil ${pl.p[1]} en zoekt ${fmt(k)}. Voor dat geld krijg je 40% van het bedrijf. Het kan mislukken, het kan ook groot worden.`,'Instappen',()=>doAct('Instappen',()=>{cash(-k);p.i49={n:cap(pp[1]),em:pp[0],in:k,v:k,y:year(),st:'loopt'};p.pl49.p=null;p.rel=clamp((p.rel||0)+ri(6,12));memAdd(p,'geld+');return `${p.first} kan beginnen met ${pp[1]}. Jij hebt 40% en een sleutel van de voordeur.`},true,pp[0]))}
function loanMenu49(p){const l=p.l49;modal({title:`${p.first} ${p.last}`,em:'💶',cat:'Uitgeleend',text:`Nog ${fmt(l.a)} van ${fmt(l.in)} open, geleend in ${l.y} voor ${l.d}.${l.st==='vast'?` ${p.first} zegt dat er niets meer is.`:''}`,choices:opts([
  {t:'📣 Aanmanen',dis:!!S.acts['am49'+p.id],on:()=>{closeModal();doAct('Aanmanen',()=>{S.acts['am49'+p.id]=1;const kt=ktOf(p);const c=(l.st==='vast'?.2:.5)*(kt==='Lui'||kt==='Chagrijnig'?.6:1);if(chance(c)&&(p.money||0)>0){const x=Math.min(l.a,Math.max(Math.round(l.in*.2),Math.round(Math.min(p.money,l.a)*.6)));cash(x);l.a-=x;p.money=Math.max(0,(p.money||0)-x);p.rel=clamp(p.rel-4);if(l.a<=0){p.l49=null;return `${p.first} betaalt de rest in één keer: ${fmt(x)}. Daarna wordt het stil.`}return `${p.first} maakt ${fmt(x)} over, met een kort berichtje.`}p.rel=clamp(p.rel-ri(8,14));memAdd(p,'geld-');return `${p.first} wordt boos: "Ik weet het heus wel." Er komt niets.`},true,'📣')}},
  {t:'🤲 Kwijtschelden',on:()=>{closeModal();doAct('Kwijtschelden',()=>{const x=l.a;p.l49=null;p.rel=clamp((p.rel||0)+ri(12,20));hap(4);S.karma=clamp((S.karma||50)+3);memAdd(p,'geld+');return `Je zegt dat ${p.first} de ${fmt(x)} mag houden. ${p.first} moet even gaan zitten.`},true,'🤲')}},
  {t:'Laten lopen',on:closeModal}])})}
function planMenu49(p){const i=p.i49;if(i.st==='failliet'){modal({title:i.n,em:'💀',cat:`${p.first} ${p.last}`,text:`Het is mislukt. Je ${fmt(i.in)} is weg.`,choices:opts([{t:'Wegstrepen',on:()=>{closeModal();p.i49=null;refreshSheet()}}])});return}
  const sv=Math.round(i.v*.9);modal({title:i.n,em:i.em||'🚀',cat:`${p.first} ${p.last}`,text:`Ingelegd ${fmt(i.in)} in ${i.y}. Jouw 40% is nu zo'n ${fmt(i.v)} waard.${i.st==='groot'?' Het loopt als een trein.':''}`,choices:opts([
  {t:`Je deel verkopen · ${fmt(sv)}`,on:()=>{closeModal();doAct('Verkocht',()=>{cash(sv);p.i49=null;p.rel=clamp((p.rel||0)-3);return `${p.first} koopt je deel terug voor ${fmt(sv)}.`},true,'💶')}},
  {t:'Laten zitten',on:closeModal}])})}
F8.person.push((el,p)=>{if(!isHuman(p)||!p.alive||ageY()<18||pAge(p)<18||inJail())return;if(!p.l49&&!p.i49&&(p.rel||0)<25)return;const s=sec(el,'💸 Geld en plannen');
  if(p.l49)row(s,{ic:'💶',t:'Uitgeleend',s:`Nog ${fmt(p.l49.a)} van ${fmt(p.l49.in)}`,on:()=>loanMenu49(p)});
  if(p.i49)row(s,{ic:p.i49.em||'🚀',t:p.i49.n,s:p.i49.st==='failliet'?'Failliet':`Jouw deel ${fmt(p.i49.v)}`,on:()=>planMenu49(p)});
  if(!p.l49&&!p.i49)row(s,{ic:'🤝',t:'Geld uitlenen of instappen',s:`Helpen met ${plan49Of(p).d}, of meedoen met een plan`,dots:true,on:()=>personMenu49(p)})});

// ---------- 49.2 opknappers ----------
const FLN49=[['🏚️','Vervallen jaren-30 woning'],['🏠','Rijtjeshuis met achterstallig onderhoud'],['🏡','Vrijstaand huis na een brand'],['🏘️','Boerderij die al jaren leeg staat'],['🏢','Bovenwoning met lekkage'],['🏰','Oude villa die uit elkaar valt']];
const RN49=[['licht','🖌️','Licht opknappen',.09,60,'Verven, een nieuwe keuken'],['grondig','🔨','Grondig verbouwen',.2,90,'Nieuw dak, leidingen, badkamer'],['luxe','✨','Luxe verbouwen',.36,100,'Alles nieuw, architect, designkeuken']];
function flipMarket49(){if(!S.flm49||S.flm49.y!==year()){const L=[];for(let i=0;i<3;i++){const [em,n]=pick(FLN49);const mv=cpiK(pick([220,280,350,450,600,800,1200])*1000*(n.includes('villa')?2:1));const cond=ri(18,45);const x={id:uid(),em,n,mv,cond,mk:1};x.buy=Math.round(flipVal49(x)*ri(96,110)/100/1000)*1000;L.push(x)}S.flm49={y:year(),L}}return S.flm49.L}
function sheetFlip49(el){card(el,`<span class="muted">Koop een huis dat niemand wil, knap het op en verkoop het. Verbouwen duurt een jaar en er kan van alles tegenvallen. De markt gaat op en neer.</span>`);
  if(FL49().length){const s=sec(el,'Van jou');for(const x of FL49())row(s,{ic:x.em,t:x.n,s:`Staat ${Math.round(x.cond)}% · waarde ${fmt(flipVal49(x))} · betaald ${fmt(x.buy+(x.spent||0))}${x.rn?' · wordt verbouwd':''}`,on:()=>openSheet(x.n,e=>sheetFlipOne49(e,x.id),true)})}
  const s=sec(el,`Te koop in ${year()}`);const L=flipMarket49().filter(x=>!x.sold);if(!L.length)empty(s,'Volgend jaar weer nieuwe huizen.');
  for(const x of L)row(s,{ic:x.em,t:x.n,s:`${fmt(x.buy)} · staat ${x.cond}%`,dis:S.money<x.buy||inJail()||FL49().length>=5,dots:true,on:()=>ask(`${x.n} kopen?`,`${fmt(x.buy)}. Staat ${x.cond}%. Helemaal opgeknapt is het zo'n ${fmt(x.mv)} waard, als de markt meezit.`,'Kopen',()=>doAct('Opknapper',()=>{cash(-x.buy);x.sold=1;FL49().push({id:x.id,em:x.em,n:x.n,mv:x.mv,cond:x.cond,mk:1,buy:x.buy,spent:0,y:year()});return `${x.n} is van jou. Het ruikt naar schimmel en kansen.`},true,'🔑'))})}
function sheetFlipOne49(el,id){const x=FL49().find(y=>y.id===id);if(!x){empty(el,'Verkocht.');return}const v=flipVal49(x);
  card(el,`<h3>${x.em} ${he(x.n)}</h3>${kv([['Staat',Math.round(x.cond)+'%'],['Waarde nu',fmt(v)],['Betaald (met verbouwing)',fmt(x.buy+(x.spent||0))],['Winst als je nu verkoopt',fmt(Math.round(v*.97)-x.buy-(x.spent||0))]])}${x.last?`<span class="muted">${he(x.last)}</span>`:''}`);
  const s=sec(el,'Verbouwen');if(x.rn)empty(s,`Wordt verbouwd (${RN49.find(r=>r[0]===x.rn)[2].toLowerCase()}). Volgend jaar klaar.`);
  else for(const [k,ic,t,f,to,txt] of RN49){if(x.cond>=to)continue;const c=Math.round(x.buy*f/1000)*1000;row(s,{ic,t,s:`${fmt(c)} · staat naar ${to}% · ${txt}`,dis:S.money<c||inJail(),dots:true,on:()=>doAct(t,()=>{cash(-c);x.spent=(x.spent||0)+c;x.rn=k;return `De aannemer begint. Volgend jaar is het klaar, als alles meezit.`},true,ic)})}
  const s2=sec(el,'');const g=Math.round(v*.97);row(s2,{ic:'💶',t:'Verkopen',s:`Voor zo'n ${fmt(g)} (3% makelaar)${x.rn?' · nu verkopen stopt de verbouwing':''}`,dots:true,dis:inJail(),on:()=>ask('Verkopen?',`${x.n} gaat weg voor ${fmt(g)}. Winst: ${fmt(g-x.buy-(x.spent||0))}.`,'Verkopen',()=>{S.flip49=FL49().filter(y=>y!==x);cash(g);const w=g-x.buy-(x.spent||0);S.flipW49=(S.flipW49||0)+w;if(w>0)MS(`Verkocht een opknapper met ${fmt(w)} winst`,0);closeSheet();toast(`Verkocht: ${w>=0?'+':''}${fmt(w)}`)})})}

// ---------- 49.3 kunst en het veilinghuis ----------
const ART49={talent:{n:'Jong talent',sd:.35,mu:.04,est:[5,60],who:['Noor Vermeulen','Kasper Lind','Yara Okafor','Milan Brasser','Isa Moreau','Teun Halsema','Lieke Dorrestein','Jules Ambani']},
 gevestigd:{n:'Gevestigd',sd:.15,mu:.05,est:[80,1500],who:['Ruben Velthuis','Lotte Ambrosius','Hugo Maartensz','Elena Varga','Sem Oldenhove','Mira Castellanos']},
 meester:{n:'Oude meester',sd:.07,mu:.04,est:[3000,60000],who:['Johannes van Keulen (1650)','Pieter Snellaert (1612)','Marguerite Duval (1889)','Anton Riebeeck (1921)','Cornelis de Witte (1665)','Hendrik Molenaer (1638)']}};
const ARTT49=['Vrouw bij het raam','Stilleven met citroenen','Zonder titel nr. 7','Haven bij nacht','Blauwe compositie','Portret van een onbekende','Het veld','Rode stilte','Molen in de mist','De dansers','Zelfportret met hoed','Winterlandschap','Vogels boven zee','Het rode huis'];
const ARTE49={talent:'🎨',gevestigd:'🖼️',meester:'🏛️'};
function veil49(){if(!S.vl49||S.vl49.y!==year()){const L=[];for(const t of ['talent','talent','gevestigd','gevestigd','meester']){const A=ART49[t];const est=cpiK(Math.round(ri(A.est[0],A.est[1])*1000/1000)*1000);L.push({id:uid(),t,a:pick(A.who),n:pick(ARTT49),est})}S.vl49={y:year(),L}}return S.vl49.L}
function sheetVeil49(el){card(el,`<span class="muted">Elk jaar vijf kavels. Je zegt hoe ver je wilt gaan; anderen bieden ook. Bovenop de hamerprijs betaal je 15% opgeld.</span>`);
  const s=sec(el,`Veiling ${year()}`);for(const x of veil49()){const A=ART49[x.t];row(s,{ic:ARTE49[x.t],t:`${x.a} · ${x.n}`,s:x.res?x.res:`${A.n} · schatting ${fmt(x.est)}`,dis:!!x.res||S.money<x.est*1.15||inJail()||ageY()<18,dots:!x.res,on:()=>bid49(x)})}}
function bid49(x){modal({title:`${x.a}`,em:ARTE49[x.t],cat:'Veilinghuis',text:`"${x.n}". Schatting ${fmt(x.est)}. Hoe ver ga je?`,choices:opts([[1,'Tot de schatting'],[1.5,'Tot anderhalf keer de schatting'],[2.5,'Tot tweeënhalf keer de schatting']].map(([f,t])=>{const mx=Math.round(x.est*f);return {t:`${t} · ${fmt(mx)}`,dis:S.money<mx*1.15,on:()=>{closeModal();doAct('Veiling',()=>{const other=Math.round(x.est*Math.exp(.1+gs49()*.35));if(mx>other){const ham=Math.min(mx,Math.max(Math.round(other*1.05),Math.round(x.est*.8)));const pay=Math.round(ham*1.15);cash(-pay);AT49().push({id:uid(),t:x.t,a:x.a,n:x.n,in:pay,v:ham,y:year()});x.res=`Gekocht voor ${fmt(ham)}`;hap(4);return `Afgeslagen! "${x.n}" van ${x.a} is van jou voor ${fmt(ham)} (met opgeld ${fmt(pay)}).`}x.res=`Naar iemand anders voor ${fmt(other)}`;return `Iemand aan de telefoon blijft bieden. "${x.n}" gaat voor ${fmt(other)} naar een ander.`},true,'🔨')}}}).concat([{t:'Niet bieden',on:closeModal}]))})}
function sheetArt49(el){const L=AT49();if(!L.length){empty(el,'Je hebt nog geen kunst.');return}card(el,kv([['Werken',String(L.length)],['Waarde',fmt(artVal49())],['Betaald',fmt(L.reduce((t,x)=>t+x.in,0))]]));
  const s=sec(el,'Je collectie');for(const x of L)row(s,{ic:ARTE49[x.t],t:`${x.a} · ${x.n}`,s:`Waarde ${fmt(x.v)} · betaald ${fmt(x.in)}${x.mus?' · hangt in een museum':''}${x.last?' · '+x.last:''}`,on:()=>artMenu49(x)})}
function artMenu49(x){const sv=Math.round(x.v*.9);modal({title:x.n,em:ARTE49[x.t],cat:x.a,text:`Gekocht in ${x.y} voor ${fmt(x.in)}. Nu zo'n ${fmt(x.v)} waard.${x.mus?' Het hangt in een museum, met jouw naam op het bordje.':''}`,choices:opts([
  {t:`Laten veilen · zo'n ${fmt(sv)}`,dis:inJail(),on:()=>{closeModal();doAct('Veiling',()=>{const got=Math.round(x.v*Math.exp(gs49()*.12)*.9);S.art49=AT49().filter(y=>y!==x);cash(got);return `"${x.n}" brengt ${fmt(got)} op (na kosten). ${got>x.in?`Winst: ${fmt(got-x.in)}.`:`Verlies: ${fmt(x.in-got)}.`}`},true,'🔨')}},
  {t:x.mus?'Terughalen uit het museum':'Uitlenen aan een museum',on:()=>{closeModal();x.mus=x.mus?0:1;if(x.mus){S.fame=clamp((S.fame||0)+1);toast('Het hangt nu in een museum')}else toast('Het hangt weer bij jou');refreshSheet()}},
  {t:'Laten hangen',on:closeModal}])})}

// ---------- 49.4 sponsoren ----------
const SPK49={club:{n:'Een amateurclub',em:'⚽',k:15000,txt:'Shirts, ballen en een kantine met jouw naam'},goed:{n:'Een goed doel',em:'❤️',k:50000,txt:'Elk jaar een vast bedrag voor wie het nodig heeft'},
 talent:{n:'Een jong talent',em:'🌟',k:40000,txt:'Training en reizen betalen; breekt het talent door, dan deelt die tien jaar mee'},fest:{n:'Een festival',em:'🎪',k:250000,txt:'Je naam boven het hoofdpodium'},
 prof:{n:'Hoofdsponsor van een profclub',em:'🏟️',k:4000000,txt:'Je naam op het shirt, elke week op tv'}};
const TAL49=[['Sanne','tennisster'],['Daan','zwemmer'],['Mila','pianiste'],['Luuk','wielrenner'],['Fenna','zangeres'],['Ilias','bokser'],['Zoë','turnster'],['Ravi','schaker']];
function sheetSp49(el){card(el,`<span class="muted">Sponsoren kost elk jaar geld en maakt je naam bekend. Stoppen kan altijd.</span>`);const P=SP49();
  if(Object.keys(P).length){const s=sec(el,'Je contracten');for(const k in P){const x=P[k],K=SPK49[k];if(!K)continue;row(s,{ic:K.em,t:x.n,s:k==='talent'?(x.st==='ster'?`Doorgebroken! Deelt mee tot ${x.tot} · al ${fmt(x.got||0)} terug`:`${fmt(x.k)} per jaar · ${x.yrs||0} jaar · nog niet doorgebroken`):`${fmt(x.k)} per jaar · sinds ${x.y}`,dots:true,on:()=>ask('Stoppen?',`Het contract met ${x.n} stopt.`,'Stoppen',()=>{delete P[k];toast('Gestopt');refreshSheet()})})}}
  const s=sec(el,'Nieuw contract');for(const k in SPK49){if(P[k])continue;const K=SPK49[k],c=cpiK(K.k);row(s,{ic:K.em,t:K.n,s:`${fmt(c)} per jaar · ${K.txt}`,dis:S.money<c||inJail()||ageY()<18,dots:true,on:()=>doAct('Sponsor',()=>{cash(-c);let n=K.n.replace(/^Een /,'').replace(/^Hoofdsponsor van een /,'');
    if(k==='club')n=`v.v. ${S.p.city||'Ons Dorp'}`;if(k==='talent'){const [f,w]=pick(TAL49);n=`${f}, ${w}`}if(k==='fest')n=pick(['Zomerzon','Noorderlicht','Duinrock','Stadsparkfestival','Lowlands Light']);if(k==='prof')n=pick(['FC Victoria','Sporting Union','Real Fortuna','Olympia 1910']);if(k==='goed')n=pick(['de Voedselbank','het Kinderfonds','de Dierenambulance','het Hospice']);
    P[k]={n,k:c,y:year(),yrs:0,st:'loopt'};hap(3);S.karma=clamp((S.karma||50)+(k==='goed'?4:1));return `Je tekent. ${n} ${k==='talent'?'kan verder met trainen. Wie weet.':'draagt voortaan jouw naam.'}`},true,K.em)})}}
function sp49Year(lines){const P=SP49();let cost=0,got=0;for(const k in P){const x=P[k],K=SPK49[k];if(!K){delete P[k];continue}x.yrs=(x.yrs||0)+1;
  if(k==='talent'&&x.st==='ster'){if(year()>x.tot){delete P[k];lines.push(`🌟 Het contract met ${x.n} loopt af. Alles bij elkaar kreeg je ${fmt(x.got||0)} terug.`);continue}const w=cpiK(ri(80,1200)*1000);x.got=(x.got||0)+w;got+=w;continue}
  if(S.money<x.k){delete P[k];lines.push(`Je kunt ${x.n} niet meer betalen. Het contract stopt.`);continue}cost+=x.k;cash(-x.k);
  if(k==='club')hap(2);if(k==='goed'){S.karma=clamp((S.karma||50)+2);hap(1)}if(k==='fest'){S.fame=clamp((S.fame||0)+2);hap(2)}if(k==='prof')S.fame=clamp((S.fame||0)+4);
  if(k==='talent'){if(chance(.12)){x.st='ster';x.tot=year()+10;S.fame=clamp((S.fame||0)+2);hap(8);lines.push(`🌟 ${x.n} breekt door! ${x.n.split(',')[0]} bedankt jou in elk interview, en deelt tien jaar mee.`)}else if(x.yrs>=4&&chance(.1)){delete P[k];lines.push(`${x.n.split(',')[0]} stopt met de sport. Het wilde niet lukken. Je contract vervalt.`)}}}
  if(cost)lines.push(`📣 Sponsoring kostte ${fmt(cost)}${got?`, je talent bracht ${fmt(got)} op`:''}.`);if(got)cash(got)}

// ---------- 49.5 mecenas ----------
const MEC49=[['bieb','📚','Een bibliotheek',1e6,'bibliotheek',3],['school','🏫','Een schoolgebouw',4e6,'school',4],['museum','🏛️','Een museumvleugel',10e6,'vleugel van het museum',6],['zkh','🏥','Een ziekenhuisvleugel',25e6,'vleugel van het ziekenhuis',8],['zaal','🎻','Een concertzaal',50e6,'concertzaal',12]];
function sheetMec49(el){card(el,`<span class="muted">Geef een gebouw aan de stad, met jouw naam erop. Je wordt bekender, gelukkiger, en mensen kijken anders naar je.</span>`);
  if(MC49().length){const s=sec(el,'Met jouw naam');for(const x of MC49())row(s,{ic:x.em,t:x.n,s:`Geopend in ${x.y}`})}
  const s=sec(el,'Geven');for(const [k,em,n,p,w,fm] of MEC49){if(MC49().some(x=>x.k===k))continue;const c=cpiK(p);row(s,{ic:em,t:n,s:`${fmt(c)} · met jouw naam erop`,dis:S.money<c||inJail()||ageY()<18,dots:true,on:()=>ask(`${n} geven?`,`${fmt(c)}. Het gebouw gaat heten: de ${S.p.last}-${w}.`,'Geven',()=>doAct('Mecenas',()=>{cash(-c);MC49().push({k,em,n:`De ${S.p.last}-${w}`,y:year()});S.fame=clamp((S.fame||0)+fm);hap(8);S.karma=clamp((S.karma||50)+5);MS(`Opende de ${S.p.last}-${w}`,c>=cpiK(10e6)?2:1);return `De burgemeester knipt het lint door. Op de gevel staat in grote letters: de ${S.p.last}-${w}.`},true,em))})}}
F8.ach.push(add=>{if((S.mec49||[]).length>=3)add('mecenas');if(artVal49()>=cpiK(50e6))add('kunstkenner')});
ACH.push(['mecenas','Mecenas','Geef 3 gebouwen met jouw naam aan de stad'],['kunstkenner','Kunstkenner','Heb een kunstcollectie van 50 miljoen']);

// ---------- 49.6 familiefonds ----------
function famHeirs49(){return (S.rel||[]).filter(p=>p.alive&&['kind','kleinkind'].includes(p.role)&&pAge(p)>=18)}
function sheetFund49(el){const F=FD49(),h=famHeirs49();
  card(el,`<h3>🌳 Familiefonds · ${fmt(F.v)}</h3><span class="muted">Geld in het fonds is niet meer van jou maar van de familie. Het groeit mee met de beurs, kan elk jaar iets uitkeren aan je volwassen (klein)kinderen en gaat bij je dood zonder erfbelasting naar je erfgenaam. Geld terughalen kost 20%.</span>${kv([['Ingelegd',fmt(F.in)],['Volwassen (klein)kinderen',String(h.length)]])}`);
  const s=sec(el,'');row(s,{ic:'➕',t:'Geld in het fonds stoppen',s:'Vanaf '+fmt(cpiK(10000)),dis:S.money<cpiK(10000)||inJail()||ageY()<18,dots:true,on:()=>amountModal('Familiefonds',S.money,x=>doAct('Familiefonds',()=>{x=Math.round(x);cash(-x);F.v+=x;F.in+=x;return `${fmt(x)} gaat het familiefonds in. Het is nu ${fmt(F.v)}.`},true,'🌳'))});
  row(s,{ic:'🎁',t:`Uitkeren: ${F.pay?F.pay+'% per jaar':'niets'}`,s:'Tik om te wisselen tussen 0%, 2% en 4% · verdeeld over je volwassen (klein)kinderen',on:()=>{F.pay=F.pay===0?2:F.pay===2?4:0;refreshSheet()}});
  if(F.v>0)row(s,{ic:'↩️',t:'Geld terughalen',s:'Je krijgt 80% · de rest gaat naar de notaris en de belasting',dis:inJail(),dots:true,on:()=>amountModal('Terughalen',F.v,x=>doAct('Terughalen',()=>{x=Math.round(x);F.v-=x;const g=Math.round(x*.8);cash(g);return `Je haalt ${fmt(x)} terug en houdt er ${fmt(g)} aan over.`},true,'↩️'))})}
F8.inherit.push((old,n)=>{const F=old.fund49;if(F&&F.v>0)n.fund49={v:F.v,in:0,pay:F.pay||0,from:old.p.first}});

// ---------- de jaarhaak ----------
F8.year.push(()=>{try{if(!S.alive)return;const lines=[];
  // mensen
  for(const p of (S.rel||[])){const l=p.l49;if(l){if(!p.alive){p.l49=null;lines.push(`${p.first} is overleden. De ${fmt(l.a)} die je nog tegoed had, zie je niet meer terug.`);}
      else if(l.st!=='vast'){const kt=ktOf(p);const f=(kt==='Lui'||kt==='Chagrijnig'?.5:kt==='Lief'||kt==='Ambitieus'?1.2:1)*(.6+(p.rel||50)/250);if(chance(.6*f)){const x=Math.min(l.a,Math.round(l.in*ri(20,50)/100));cash(x);l.a-=x;if(l.a<=0){p.l49=null;p.rel=clamp((p.rel||0)+3);lines.push(`💶 ${p.first} heeft alles terugbetaald (${fmt(l.in)}).`)}}else if(year()-l.y>=3&&chance(.1)){l.st='vast';lines.push(`${p.first} kan de lening niet meer terugbetalen. Er staat nog ${fmt(l.a)} open.`)}}}
    const i=p.i49;if(i&&i.st!=='failliet'){const yrs=year()-i.y;if(!p.alive){i.v=Math.round(i.v*.5)}
      if(i.st==='loopt'){if(yrs>=1&&yrs<=3&&chance(.12)){i.st='failliet';i.v=0;lines.push(`💀 ${i.n} van ${p.first} gaat failliet. Je ${fmt(i.in)} is weg.`);continue}
        if(yrs>=2&&chance(.1)){i.st='groot';i.v=Math.round(i.in*ri(3,15));lines.push(`🚀 ${i.n} van ${p.first} wordt een groot succes! Jouw deel is nu ${fmt(i.v)} waard.`);hap(5)}
        else{const d=Math.round(i.in*ri(4,12)/100);cash(d);i.v=Math.round(i.v*(1+gs49()*.1));lines.push(`${i.em||'🚀'} ${i.n} van ${p.first} keert ${fmt(d)} aan je uit.`)}}
      else if(i.st==='groot'){const d=Math.round(i.v*ri(5,10)/100);cash(d);i.v=Math.round(i.v*Math.exp(.04+gs49()*.15));lines.push(`${i.em||'🚀'} ${i.n} van ${p.first} keert ${fmt(d)} aan je uit.`)}}}
  // opknappers
  const mk=Math.exp(gs49()*.04);for(const x of (Array.isArray(S.flip49)?S.flip49:[])){x.mk=Math.max(.7,Math.min(1.35,(x.mk||1)*mk*Math.exp(gs49()*.06)));x.cond=Math.max(10,x.cond-(x.rn?0:2));
    if(x.rn){const R_=RN49.find(r=>r[0]===x.rn);x.cond=Math.max(x.cond,R_[4]);if(x.rn==='luxe')x.lux=1;x.last='';if(chance(.3)){const extra=Math.round(x.buy*ri(5,25)/100);const w=pick(['Er zit asbest in het dak','De fundering moet worden hersteld','De leidingen zijn van lood','Er is een lekkage achter de muur']);x.spent=(x.spent||0)+extra;cash(-extra);x.last=`${w}: ${fmt(extra)} extra.`;lines.push(`🔨 ${x.n} is klaar, maar: ${w.toLowerCase()} (${fmt(extra)} extra).`)}else lines.push(`🔨 ${x.n} is klaar en ziet er prachtig uit.`);x.rn=null}}
  // kunst
  for(const x of (Array.isArray(S.art49)?S.art49:[])){const A=ART49[x.t];if(!A)continue;let f=Math.exp(A.mu+gs49()*A.sd)*(x.mus?1.02:1);x.last='';
    if(x.t==='talent'){if(chance(.03)){f=ri(4,12);x.last='doorgebroken';lines.push(`🎨 ${x.a} breekt door! "${x.n}" is ineens ${fmt(Math.round(x.v*f))} waard.`)}else if(chance(.05)){f=.3;x.last='vergeten'}}
    x.v=Math.max(500,Math.round(x.v*f));if(x.mus)S.fame=clamp((S.fame||0)+.5)}
  // sponsoren
  if(S.sp49&&Object.keys(S.sp49).length)sp49Year(lines);
  // familiefonds
  const F=S.fund49;if(F&&F.v>0){F.v=Math.round(F.v*Math.exp(.05+gs49()*.1));if(F.pay){const h=famHeirs49();if(h.length){const tot=Math.round(F.v*F.pay/100),each=Math.round(tot/h.length);F.v-=tot;for(const p of h){p.money=(p.money||0)+each;p.rel=clamp((p.rel||0)+2)}lines.push(`🌳 Het familiefonds keert ${fmt(tot)} uit aan je ${h.length} volwassen ${h.length===1?(h[0].role==='kind'?'kind':'kleinkind'):'(klein)kinderen'}.`)}}}
  for(const t of lines)L(t,/failliet|niet meer|overleden|stopt|vergeten/.test(t)?'bad':/succes|doorgebroken|breekt door|alles terug/.test(t)?'good':'sys')}catch(e){console.warn(e)}});

// ---------- in Bezit ----------
ownGroups=(f=>function(){const G=f.apply(this,arguments);try{
  if(Array.isArray(S.flip49)&&S.flip49.length)G.push({k:'flip49',n:'Opknappers',ic:'🔨',list:S.flip49.slice(),val:flipSum49()});
  if(Array.isArray(S.art49)&&S.art49.length)G.push({k:'art49',n:'Kunstcollectie',ic:'🖼️',list:S.art49.slice(),val:artVal49()});
  }catch(e){}return G})(ownGroups);
sheetOwnCat=(f=>function(el,k){if(k==='flip49'){sheetFlip49(el);return}if(k==='art49'){sheetArt49(el);return}return f.apply(this,arguments)})(sheetOwnCat);
openOwn=(f=>function(x){if(Array.isArray(S.flip49)&&S.flip49.includes(x)){openSheet(x.n,el=>sheetFlipOne49(el,x.id),true);return}if(Array.isArray(S.art49)&&S.art49.includes(x)){artMenu49(x);return}return f.apply(this,arguments)})(openOwn);
