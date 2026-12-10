/* ================= FASE 34: mensen binnen en buiten =================
   34.1 je celgenoot is een echt persoon met een karakter (CG34) dat elk jaar iets doet; oude levens: J.cell wordt een medegevangene (cgMig34)
   34.2 maten en vijanden op je afdeling (p.friend, p.foe), elk jaar komen en gaan er mensen; een vijand kan je opwachten (j34_vijand)
   34.3 de directeur: verzoeken voor overplaatsing, een andere cel, bescherming, opleiding, een klacht (dir34)
   34.4 buiten: per persoon bezoek (maximum per soort gevangenis, BZ34), bellen, brieven, om geld vragen; zonder contact zakt de band
   34.5 je partner kan het uitmaken (j34_uit), je kinderen worden groot zonder jou
   34.6 na de vrijlating: je celgenoot en goede maten worden vrienden buiten (exFriend34) */

// ---------- 34.1 celgenoot ----------
const CG34={prater:['🗣️','De prater','Praat de hele dag. Gezellig, maar wat je vertelt weet morgen de hele afdeling.'],
  stil:['🤐','De stille','Zegt bijna niks. Rustig en betrouwbaar, maar je weet nooit wat er in dat hoofd omgaat.'],
  heet:['😤','De opvliegende','Kort lontje. Als jullie goed liggen een beschermer, anders een gevaar in je eigen cel.'],
  slim:['🧠','De slimme','Leest wetboeken en kent alle regels. Kan je helpen met verzoeken aan de rechter.'],
  rot:['🧓','De oude rot','Zit hier al jaren. Kent elke bewaker, elke gang en elke truc.'],
  nieuw:['🐣','De nieuweling','Eerste keer binnen en doodsbang. Kijkt naar jou op.']};
const cgK34=p=>{if(p&&!CG34[p.k34]){const a=pAge(p);p.k34=pick(Object.keys(CG34).filter(k=>!(k==='nieuw'&&(a>32||p.gang))&&!(k==='rot'&&a<35)))}return p};
function cgMig34(J){if(!J||!J.cell||!J.cell.first)return;const c=J.cell;const g=c.g||nameG(c.first)||(S.p.g==='v'?'v':'m');
  const p=mkPerson('medegevangene',g,S.m-ri(20,50)*12-ri(0,11),Object.assign({rel:Math.round(c.rel??50),w:c.w||'iets'},c.ap?{ap:c.ap}:{}));p.first=c.first;p.rel=Math.round(c.rel??50);p.w=c.w||'iets';p.sk=p.sk??ri(20,60);
  J.ppl=J.ppl||[];J.ppl.unshift(p);J.cg=p.id;J.cell=null}
prisonPeople=(f=>function(J){const r=f.apply(this,arguments);try{cgMig34(J)}catch(e){}return r})(prisonPeople);
function newInmates34(J,n){const t={type:J.type,ppl:[],guards:[1]};prisonPeople(t);return t.ppl.slice(0,n)}
function cgYear34(J,cg){const k=cg.k34,n=cg.first,good=cg.rel>=60,bad=cg.rel<35;let t='';
  cg.rel=clamp(cg.rel+ri(-4,3)+(k==='stil'?2:0)+(k==='heet'?ri(-3,3):0));
  if(k==='prater'){hap(2);if(bad&&chance(.35)){J.resp=clamp(J.resp-4);t=`${n} heeft overal rondverteld wat jij in de cel zei. Dat kost je respect.`}else if(good){J.resp=clamp(J.resp+2);t=`${n} weet alle roddels van de afdeling. Jij hoort alles als eerste.`}}
  else if(k==='stil'){J.gb=clamp(J.gb+2);hap(1);if(good)t=`${n} zegt weinig, maar jullie hebben een vaste rust in de cel.`}
  else if(k==='heet'){if(bad&&chance(.4)){hea(-ri(4,12));J.gb=clamp(J.gb-5);cg.rel=clamp(cg.rel-5);t=`${n} ontploft om niks. Jullie vechten in de cel en krijgen allebei een aantekening.`}else if(good){J.resp=clamp(J.resp+4);t=`Niemand komt aan je: iedereen weet dat ${n} achter je staat.`}}
  else if(k==='slim'){sma(1);if(cg.rel>=50&&J.left>3&&chance(.3)){const m=ri(1,3);J.left-=m;L(`Strafkorting: ${m} ${m===1?'maand':'maanden'} eraf voor een verzoekschrift dat ${n} voor je schreef.`,'good')}else if(good)t=`${n} legt je uit hoe je straf in elkaar zit. Je snapt je eigen dossier nu beter.`}
  else if(k==='rot'){J.resp=clamp(J.resp+2);if(cg.rel>=70&&J.type!=='open'&&(J.plan||0)<2&&chance(.3)){J.plan=(J.plan||0)+1;t=`${n} leert je hoe de bewakers hun rondes lopen. Handig, mocht je ooit weg willen.`}else if(good)t=`${n} leert je de ongeschreven regels van de bajes.`}
  else if(k==='nieuw'){if(good){kar(1);hap(2);J.resp=clamp(J.resp+1);t=`${n} volgt je overal. Jij houdt een oogje in het zeil, en dat ziet de afdeling.`}else if(bad&&chance(.3)){hap(-2);t=`${n} huilt elke nacht. Jij slaapt slecht.`}}
  return t}

// ---------- 34.2 maten en vijanden ----------
function foeChk34(J){for(const p of J.ppl||[]){if(!p.foe&&p.rel<=12){p.foe=1;p.friend=0;L(`${p.first} is nu je vijand. Kijk uit op de afdeling.`,'bad')}else if(p.foe&&p.rel>=40){p.foe=0;L(`${p.first} en jij hebben het bijgelegd.`,'good')}}}
function turnover34(J){const out=[],left=[];for(const p of J.ppl.slice()){if(p.id===J.cg)continue;if(chance(J.type==='open'?.3:.18)){J.ppl=J.ppl.filter(x=>x!==p);left.push(p)}}
  for(const p of left){if(p.friend&&p.rel>=60){if(exFriend34(p))out.push(`${p.first} komt vrij. Jullie houden contact.`)}else if(p.foe)out.push(`${p.first} wordt overgeplaatst. Eén zorg minder.`)}
  const want=J.type==='open'?4:6;if(J.ppl.length<want){const nw=newInmates34(J,want-J.ppl.length);J.ppl=J.ppl.concat(nw)}
  return out}
function exFriend34(p){if(living('vriend').length>=10)return null;if(S.rel.some(x=>x.ex34===p.id))return null;const np=mkPerson('vriend',p.g||'m',p.born,Object.assign({rel:clamp(Math.round(p.rel))},p.ap?{ap:p.ap}:{}));
  np.first=p.first;np.last=p.last||np.last;np.rel=clamp(Math.round(p.rel));np.ex34=p.id;np.exw34=p.w||'';S.rel.push(np);return np}
E('j34_vijand',{sys:1,need:c=>inJail()&&!!(JL().ppl||[]).find(p=>p.id===c.id&&p.foe),t:'Opgewacht',x:c=>{const p=JL().ppl.find(x=>x.id===c.id);return `${p.first} wacht je op bij de douches. "Jij en ik hebben nog iets te regelen."`},ch:[
 ['👊 Vechten',c=>{const J=JL(),p=J.ppl.find(x=>x.id===c.id);return {go:()=>fightFlow({foe:{first:p.first,sk:p.sk??ri(30,70),hp:ri(75,100)},title:`Gevecht met ${p.first}`,cat:'Gevangenis',next:processQ,end:res=>{const J=JL();if(!J)return '';if(res==='win'){J.resp=clamp(J.resp+12);p.rel=clamp(p.rel+5);if(chance(.5)){p.foe=0;p.rel=Math.max(p.rel,25);return `Je wint. ${p.first} laat je voortaan met rust.`}return `Je wint, maar ${p.first} vergeet dit niet.`}if(res==='flee'){J.resp=clamp(J.resp-6);return 'Je rent weg. De halve afdeling heeft het gezien.'}J.resp=clamp(J.resp-5);return `${p.first} wint. Je ligt een week in de ziekenboeg.`}})}}],
 ['🤝 Je maten erbij halen',c=>{const J=JL(),p=J.ppl.find(x=>x.id===c.id);const fr=J.ppl.filter(x=>x.friend&&!x.foe);if(chance(.45+fr.length*.15)){J.resp=clamp(J.resp+6);p.rel=clamp(p.rel+12);return `${fr[0].first} en de anderen gaan naast je staan. ${p.first} krabbelt terug.`}hea(-ri(5,12));J.gb=clamp(J.gb-8);return 'Het wordt een vechtpartij met vijf man. Iedereen gaat de isoleer in.'},c=>JL().ppl.some(x=>x.friend&&!x.foe)],
 ['👮 Melden bij een bewaker',c=>{const J=JL(),p=J.ppl.find(x=>x.id===c.id);J.ppl=J.ppl.filter(x=>x!==p);J.gb=clamp(J.gb+5);J.resp=clamp(J.resp-12);return `${p.first} wordt overgeplaatst. Jij staat nu wel bekend als verklikker.`}],
 ['💶 Afkopen (500)',c=>{const J=JL(),p=J.ppl.find(x=>x.id===c.id);if(!payDirty(500))return 'Je hebt het geld niet. Dat maakt het erger.';p.foe=0;p.rel=Math.max(p.rel,30);J.resp=clamp(J.resp-4);return `${p.first} pakt het geld aan. Voorlopig is het klaar.`},()=>canPay(500)]]});

// ---------- 34.3 de directeur ----------
function dir34(J){if(!J.dir34){const g=pick(['m','v']);const p=mkPerson('directeur',g,S.m-ri(42,62)*12);J.dir34={first:p.first,last:p.last,g,ap:p.ap}}return J.dir34}
function dirMenu34(){const J=prisonPeople(S.crim.jail),d=dir34(J),done=!!S.acts.dir34;const foes=J.ppl.filter(p=>p.foe);const go=(t,ic,fn)=>{closeModal();S.acts.dir34=1;doAct(t,fn,true,ic)};const ch=[];
  if(J.type==='gesloten'||J.type==='zwaar'){const to=J.type==='zwaar'?'gesloten':'open';ch.push({t:`Overplaatsing naar ${to==='open'?'een open inrichting':'een gewone gevangenis'}`,ic:to==='open'?'🏡':'🏢',s:to==='open'?'Bij goed gedrag (65%+), geen bende en nog hooguit 3 jaar':'Bij goed gedrag (70%+) en minstens een derde uitgezeten',dis:done,on:()=>go('Overplaatsing',to==='open'?'🏡':'🏢',()=>{const ok=to==='open'?J.gb>=65&&!J.gang&&J.left<=36:J.gb>=70&&(J.total-J.left)>=J.total/3;
    if(!ok){hap(-2);return `${d.first} ${d.last} kijkt in je dossier. "Nee. ${J.gang?'Niet zolang je bij een bende hoort.':J.gb<(to==='open'?65:70)?'Eerst je gedrag verbeteren.':'Daarvoor is je straf nog te lang.'}"`}
    if(!chance(.65)){hap(-2);return 'Je verzoek gaat naar een commissie. Afgewezen, zonder uitleg. Volgend jaar opnieuw proberen.'}
    const cg=cell33(J);moveType(J,to);if(cg&&cg.rel>=60)exFriend34(cg);J.cg=null;return to==='open'?'Goedgekeurd! Je gaat naar een open inrichting. Minder muren, meer vrijheid.':'Goedgekeurd. Je gaat terug naar een gewone gevangenis.'})})}
  ch.push({t:'Een andere celgenoot',ic:'🛏️',s:'Als het in je cel niet werkt',dis:done,on:()=>go('Andere cel','🛏️',()=>{if(J.gb<40||!chance(.6)){hap(-1);return '"Dit is geen hotel." Je blijft waar je zit.'}const old=cell33(J);const pool=J.ppl.filter(p=>p!==old&&!p.foe);const nw=pool.length?pick(pool):newInmates34(J,1)[0];if(!J.ppl.includes(nw))J.ppl.push(nw);J.cg=nw.id;cgK34(nw);return `Je verhuist naar een andere cel. ${nw.first} is je nieuwe celgenoot: ${CG34[nw.k34][1].toLowerCase()}.`})});
  if(foes.length)ch.push({t:'Bescherming vragen',ic:'🛡️',s:'Een jaar op een aparte afdeling, weg van je vijanden',dis:done||J.iso34===ageY(),on:()=>go('Bescherming','🛡️',()=>{J.iso34=ageY();hap(-8);J.resp=clamp(J.resp-8);for(const p of foes)if(chance(.5)){J.ppl=J.ppl.filter(x=>x!==p)}return 'Je zit een jaar op de beschermde afdeling. Veilig, maar eenzaam. Sommige van je vijanden zijn er straks niet meer.'})});
  if(J.study===0&&J.type!=='jeugd')ch.push({t:'Een opleiding aanvragen',ic:'🎓',s:'De directeur kan je voor laten gaan op de wachtlijst',dis:done,on:()=>go('Opleiding','🎓',()=>{if(chance(J.gb/100+.25)){J.study=1;const r=rit33(J);if(!r.includes('leer')){if(r.length>=2)r.shift();r.push('leer')}return 'Je mag beginnen aan een mbo-opleiding. Hij staat in je dagritme.'}return 'Er is geen plek. Werk eerst aan je gedrag.'})});
  {const gd=(J.guards||[]).slice().sort((a,b)=>b.strict-a.strict)[0];if(gd)ch.push({t:`Klacht over ${gd.first}`,ic:'📝',s:'Een bewaker die het je moeilijk maakt',dis:done,on:()=>go('Klacht','📝',()=>{if(chance(.4)&&gd.strict>1){gd.strict--;gd.rel=clamp(gd.rel-10);return `${gd.first} wordt teruggefloten. Hij loopt je voortaan met een boog voorbij.`.replace(/Hij/,gd.g==='v'?'Zij':'Hij')}gd.rel=clamp(gd.rel-15);J.gb=clamp(J.gb-3);return `De klacht wordt afgewezen. ${gd.first} weet dat jij het was.`})})}
  modal({title:`Directeur ${d.last}`,em:'🧑‍💼',cat:J.name,text:done?'Je hebt dit jaar al een verzoek ingediend. Volgend jaar weer.':`${d.first} ${d.last} heeft tien minuten voor je. Eén verzoek per jaar.`,choices:opts(ch)})}

// ---------- 34.4 buiten ----------
const BZ34={open:6,gesloten:3,zwaar:1,jeugd:4};
function bzMax34(J){return J.ds35?2:BZ34[J.type]??3}
function bzLeft34(J){return Math.max(0,bzMax34(J)-(S.acts.bz34||0))}
const OUTR34=['partner','kind','moeder','vader','broer','zus','opa','oma','vriend','minnaar'];
const out34=()=>living(OUTR34).filter(p=>!p.guardOf&&!(p.jail&&p.jail.until>S.m)).sort((a,b)=>OUTR34.indexOf(a.role)-OUTR34.indexOf(b.role)||b.rel-a.rel);
const away34=p=>!!(p.cc&&p.cc!==S.p.country);
function sheetOut34(el,p){const J=S.crim.jail;if(!J){empty(el,'Je bent niet meer in de gevangenis.');return}const left=bzLeft34(J);
  card(el,`<h3>${faceOf(p)} ${he(p.first)}</h3><span class="muted">${he(roleLabel(p))} · ${pAge(p)} jaar${away34(p)?' · woont in het buitenland':''}</span><div class="stat"><span>Band</span><span></span><span class="v">${Math.round(p.rel)}%</span>${bar(p.rel)}</div><span class="muted">${p.c34!=null&&S.m-p.c34<=12?'Jullie hebben dit jaar contact gehad.':'Zonder contact wordt jullie band elk jaar zwakker.'}</span>`);
  const s=sec(el,'Contact');const A=(ic,t,sub,fn,o={})=>row(s,{ic,t,s:sub,dis:o.dis,dots:o.dots,on:()=>doAct(t,()=>{p.c34=S.m;return fn()},true,ic)});const kid=p.role==='kind'&&pAge(p)<12,he_=p.g==='v'?'ze':'hij';
  A('🤝','Op bezoek vragen',away34(p)?'Te ver weg':S.acts['bz'+p.id]?'Dit jaar al geweest':left?`Nog ${left} van de ${bzMax34(J)} bezoeken dit jaar`:'Je bezoek voor dit jaar is op',()=>{S.acts['bz'+p.id]=1;
    if(p.rel<25&&chance(.5)){p.rel=clamp(p.rel-2);return `${p.first} komt niet. Er komt alleen een kort briefje: "Ik kan het nog niet."`}
    S.acts.bz34=(S.acts.bz34||0)+1;p.rel=clamp(p.rel+ri(6,12));hap(ri(4,7));
    if(kid)return pick([`${p.first} komt met ${partner()&&partner()!==p?partner().first:'familie'} mee. "Wanneer kom je thuis?" Daar heb je geen antwoord op.`,`${p.first} heeft een tekening voor je gemaakt. Je hangt hem boven je bed.`]);
    if((p.role==='moeder'||p.role==='vader'||p.role==='partner')&&p.rel>=60&&chance(.3)){const g=ri(1,5)*100;cash(g);return `${p.first} komt langs en zet ${fmt(g)} op je rekening voor de kantine.`}
    return pick([`Een uur aan een tafeltje met ${p.first}. Het voelt even normaal.`,`${p.first} vertelt alles wat je buiten mist. Je lacht, voor het eerst in weken.`,`${p.first} kijkt rond in de bezoekzaal en pakt je hand. "Hou vol."`])},{dis:away34(p)||!left||!!S.acts['bz'+p.id]||kid&&!living(['partner','moeder','vader','opa','oma']).some(x=>x!==p&&x.rel>=30)});
  A('📞','Bellen',S.acts['bel'+p.id]?'Dit jaar al gebeld':J.type==='zwaar'&&J.gb<40?'Pas bij goed gedrag (40%+)':'Tien minuten, er luistert iemand mee',()=>{S.acts['bel'+p.id]=1;p.rel=clamp(p.rel+ri(3,7));hap(2);return pick([`Je belt met ${p.first}. Na tien minuten wordt de verbinding verbroken.`,`${p.first} klinkt blij je te horen.`,`Je hoort de televisie op de achtergrond bij ${p.first}. Gewoon het leven, zonder jou.`])},{dis:!!S.acts['bel'+p.id]||(J.type==='zwaar'&&J.gb<40)});
  A('✉️','Een brief schrijven','Lange brieven, met de hand',()=>{const m=use('brf'+p.id);p.rel=clamp(p.rel+Math.round(ri(2,6)*m));kar(1);return m<.5?`Je schrijft ${p.first} weer. Het antwoord laat op zich wachten.`:pick([`Je schrijft ${p.first} een lange brief. Een week later komt er antwoord.`,`Je schrijft over alles wat je spijt. ${p.first} schrijft terug.`])});
  if(!kid)A('💶','Om geld vragen','Voor de kantine',()=>{S.acts['geld'+p.id]=1;if(chance(p.rel/120)){const g=ri(1,5)*100;cash(g);return `${p.first} maakt ${fmt(g)} over.`}p.rel=clamp(p.rel-6);return `${p.first} is teleurgesteld dat je daarom vraagt.`},{dis:!!S.acts['geld'+p.id],dots:true});
  {const s2=sec(el,'');row(s2,{ic:'👤',t:`Alles over ${p.first}`,s:'Het gewone scherm',on:()=>openSheet(p.first,el=>sheetPerson(el,p),true)})}}

function sheetMens(el){if(!S.crim.jail){empty(el,'Je bent niet meer in de gevangenis.');return}const J=prisonPeople(S.crim.jail);const cg=cell33(J);foeChk34(J);
  if(cg){const k=CG34[cg.k34]||CG34.stil;const s=sec(el,'Je celgenoot');row(s,{ic:faceOf(cg),t:`${cg.first} ${cg.last||''}`.trim(),role:k[1].toLowerCase(),bar:{l:'Band',v:cg.rel,c:statCol(cg.rel)},on:()=>openSheet(cg.first,el=>sheetInmate(el,'ppl',cg),true)});
    card(el,`<span class="muted">${k[0]} ${he(k[2])} Zit hier voor ${he(cg.w||'iets')}.</span>`).style.marginTop='-4px'}
  jailPart(el,'mens');
  for(const h of el.querySelectorAll('.shead'))if(h.textContent==='Mensen')h.textContent='Binnen';
  for(const b of el.querySelectorAll('.mrow')){const t=(b.querySelector('.mtx b')||{}).textContent||'';if(/^(Naar huis bellen|Brief schrijven)/.test(t))b.remove()}
  {const d=dir34(J);const s=sec(el,'Directie');row(s,{ic:'🧑‍💼',t:`Directeur ${d.first} ${d.last}`,s:S.acts.dir34?'Dit jaar al een verzoek ingediend':'Eén verzoek per jaar: overplaatsing, andere cel, bescherming',dots:true,on:dirMenu34})}
  const ps=out34();const left=bzLeft34(J);const s=sec(el,`Buiten · ${left} van ${bzMax34(J)} bezoeken over`);
  if(!ps.length)empty(s,'Er is buiten niemand meer die naar je omkijkt.');
  for(const p of ps.slice(0,12))row(s,{ic:faceOf(p),t:p.first,role:roleLabel(p).toLowerCase(),bar:{l:p.c34!=null&&S.m-p.c34<=12?'Band · contact gehad':'Band',v:p.rel,c:statCol(p.rel)},on:()=>openSheet(p.first,el=>sheetOut34(el,p),true)});
  row(s,{ic:'🫂',t:'Alle relaties',s:'Het gewone overzicht',dots:true,on:()=>openSheet('Relaties',sheetRel,true)})}

// het lijstje van je afdeling: celgenoot, maat, vijand
sheetInmates=(f=>function(el,kind){if(kind!=='ppl')return f.apply(this,arguments);const J=prisonPeople(S.crim.jail);foeChk34(J);const s=sec(el,'Je afdeling');
  const list=J.ppl.slice().sort((a,b)=>(b.id===J.cg)-(a.id===J.cg)||(b.friend?1:0)-(a.friend?1:0)||(a.foe?1:0)-(b.foe?1:0));
  for(const p of list)row(s,{ic:faceOf(p),t:`${p.first} ${p.last}`,role:p.id===J.cg?'celgenoot':p.foe?'vijand':p.friend?'maat':p.gang||'gedetineerde',bar:{l:p.foe?'Vijand':'Relatie',v:p.rel,c:statCol(p.rel)},on:()=>openSheet(p.first,el=>sheetInmate(el,kind,p),true)})})(sheetInmates);
sheetInmate=(f=>function(el,kind,p){const J=S.crim.jail;if(J&&kind==='ppl')foeChk34(J);const r=f.apply(this,arguments);if(!J||kind!=='ppl')return r;
  if(p.id===J.cg&&CG34[p.k34]){const k=CG34[p.k34];const c=el.querySelector('.card');if(c)c.insertAdjacentHTML('beforeend',`<div class="muted" style="margin-top:6px">${k[0]} <b>${k[1]}</b> · je celgenoot. ${he(k[2])}</div>`)}
  else if(p.foe){const c=el.querySelector('.card');if(c)c.insertAdjacentHTML('beforeend',`<div class="muted" style="margin-top:6px;color:var(--bad)">⚠️ ${he(p.first)} is je vijand.</div>`)}
  const s=el.lastElementChild||el;
  if(p.foe)row(s,{ic:'🕊️',t:'Vrede sluiten',s:'Een goed gesprek, of een slof sigaretten (100)',dots:true,on:()=>doAct('Vrede sluiten',()=>{use('vr'+p.id);if(chance(.35+J.resp/250)){p.rel=Math.max(p.rel,40);foeChk34(J);return `${p.first} geeft je een hand. Het is klaar.`}payDirty(Math.min(100,Math.max(0,S.money)));p.rel=clamp(p.rel+6);return `${p.first} neemt de sigaretten aan, maar kijkt je nog steeds niet aan.`},true,'🕊️')});
  return r})(sheetInmate);

// ---------- de jaarhaak ----------
F8.year.push(()=>{if(!S.alive||!inJail())return;const J=prisonPeople(S.crim.jail);const cg=cell33(J);const lines=[];
  if(cg){cgK34(cg);const t=cgYear34(J,cg);if(t)lines.push(t);
    if(J.cgM34==null)J.cgM34=S.m;else if(S.m-J.cgM34>=24&&chance(.18)){const nm=cg.first;J.ppl=J.ppl.filter(x=>x!==cg);const fr=cg.rel>=60&&exFriend34(cg);J.cg=null;J.cgM34=S.m;lines.push(fr?`${nm} komt vrij. Jullie beloven elkaar contact te houden.`:`${nm} wordt overgeplaatst. Je krijgt een nieuwe celgenoot.`);Q.push({id:'j34_cel',c:{}})}}
  lines.push(...turnover34(J));foeChk34(J);
  for(const p of J.ppl)if(p.friend&&p.id!==J.cg){p.rel=clamp(p.rel+ri(-2,3))}
  if(lines.length)L(lines.join(' '),'sys');
  // een vijand wacht je op (hooguit één keer per jaar, niet op de beschermde afdeling)
  const foes=J.ppl.filter(p=>p.foe);if(foes.length&&J.iso34!==ageY()-1&&J.iso34!==ageY()&&chance(.4+foes.length*.15)){const f=pick(foes);const pr=J.ppl.find(x=>x.friend&&x.rel>=60&&!x.foe);if(pr&&chance(.4))L(`${pr.first} houdt ${f.first} bij je weg. Daar heb je maten voor.`,'good');else Q.push({id:'j34_vijand',c:{id:f.id}})}
  // buiten: zonder contact wordt de band zwakker
  const lost=[];for(const p of out34()){const ct=p.c34!=null&&S.m-p.c34<=14;if(ct){if(p.role==='partner')p.rel=clamp(p.rel-1)}else{const d=p.role==='partner'?ri(3,7):p.role==='vriend'?ri(3,6):ri(1,4);p.rel=clamp(p.rel-d);if(p.role==='vriend'&&p.rel<20)lost.push(p.first)}}
  if(lost.length)L(`${lost.slice(0,3).join(', ')} ${lost.length===1?'hoort':'horen'} bijna niks meer van je. De vriendschap verwatert.`,'sys');
  for(const k of living('kind')){const a=pAge(k);if(a===4||a===12||a===18)L(a===18?`${k.first} wordt 18. Jij mist het feest.`:a===12?`${k.first} gaat naar de middelbare school. Je hoort het via een brief.`:`${k.first} gaat naar de basisschool. Je ziet de foto's pas later.`,'sys')}
  const pt=partner();if(pt&&!pt.guardOf&&pt.rel<35&&!Q.some(q=>q.id==='j34_uit')&&chance(.35+(pt.uit34||0)*.15))Q.push({id:'j34_uit',c:{id:pt.id}})});

// nieuwe celgenoot (vervangt de oude j_cel, die op J.cell draaide)
E('j34_cel',{sys:1,need:()=>inJail(),t:'Nieuwe celgenoot',x:c=>{const J=JL();if(!c.k){const p=newInmates34(J,1)[0];cgK34(p);J.ppl.push(p);J.cg=p.id;c.k=p.k34;c.n=p.first;c.id=p.id}return `${c.n} wordt je celgenoot. ${CG34[c.k][0]} ${CG34[c.k][1]}: ${CG34[c.k][2]}`},ch:[
 ['Jezelf netjes voorstellen',c=>{const p=JL().ppl.find(x=>x.id===c.id);if(p)p.rel=ri(55,65);return `${c.n} knikt. Jullie kunnen het goed vinden.`}],
 ['Meteen grenzen stellen',c=>{const J=JL(),p=J.ppl.find(x=>x.id===c.id);if(p)p.rel=c.k==='heet'?25:38;J.resp=clamp(J.resp+8);return c.k==='heet'?`${c.n} gaat er bijna op in. Dit wordt spannend.`:`${c.n} snapt dat je niet over je heen laat lopen.`}],
 ['Negeren',c=>{const p=JL().ppl.find(x=>x.id===c.id);if(p)p.rel=20;return 'Het blijft ongemakkelijk stil in de cel.'}]]});
EV.j_cel.c=()=>false;
EV.j_plan.c=()=>{const J=JL(),c=J&&cell33(J);return !!c&&c.rel>=55&&(J.tunnel||0)<50&&J.type!=='open'};
EV.j_plan.x=()=>`${cell33(JL()).first} fluistert: "Ik weet hoe we hier uitkomen. Doe je mee?"`;
// het oude bezoekuur telt mee voor je bezoek
EV.j_bezoek.c=()=>inJail()&&bzLeft34(JL())>0;
EV.j_bezoek.ch=EV.j_bezoek.ch.map(ch=>[ch[0],c=>{const p=P(c.id);if(p){p.c34=S.m;S.acts['bz'+p.id]=1}S.acts.bz34=(S.acts.bz34||0)+1;return ch[1](c)},ch[2]]);

// ---------- 34.5 je partner ----------
E('j34_uit',{sys:1,need:c=>inJail()&&partner()&&partner().id===c.id,t:'Een laatste bezoek',x:()=>{const p=partner();return p.st==='getrouwd'?`${p.first} komt op bezoek en blijft staan. "Ik kan dit niet meer. Ik wil scheiden."`:`${p.first} komt op bezoek, maar gaat niet zitten. "Ik wacht niet langer op je. Het is uit."`},ch:[
 ['🙏 Smeken om te blijven',()=>{const p=partner();if(chance(.15+p.rel/100-(p.uit34||0)*.2)){p.uit34=(p.uit34||0)+1;p.rel=clamp(p.rel+10);p.c34=S.m;return `${p.first} twijfelt lang. "Eén kans nog. Maar dit is de laatste."`}const n=p.first;breakUp();hap(-10);return `${n} draait zich om en loopt de bezoekzaal uit.`}],
 ['🤝 Beloven dat je verandert',()=>{const p=partner();if(chance(.25+(S.karma??50)/250-(p.uit34||0)*.2)){p.uit34=(p.uit34||0)+1;p.rel=clamp(p.rel+6);p.c34=S.m;return `${p.first} kijkt je lang aan. "Dan wil ik dat ook zien."`}const n=p.first;breakUp();hap(-10);return `"Dat zei je de vorige keer ook." ${n} gaat weg.`}],
 ['💔 Laten gaan',()=>{const n=partner().first;breakUp();hap(-6);kar(2);return `Je knikt. ${n} verdient beter dan wachten. Het doet pijn, maar het is eerlijk.`}]]});

// ---------- 34.6 na de vrijlating ----------
release=(f=>function(){const J=S.crim.jail;const r=f.apply(this,arguments);try{if(J&&J.ppl){const got=[];const cg=J.ppl.find(p=>p.id===J.cg);if(cg&&cg.rel>=60&&exFriend34(cg))got.push(cg.first);
  for(const p of J.ppl)if(p!==cg&&p.friend&&p.rel>=60&&!p.foe&&got.length<3&&chance(.5)&&exFriend34(p))got.push(p.first);
  if(got.length)L(`${got.join(' en ')} ${got.length===1?'blijft':'blijven'} je vriend${got.length===1?'':'en'}, ook buiten de muren.`,'good')}}catch(e){}return r})(release);
