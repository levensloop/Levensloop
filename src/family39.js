/* ================= FASE 39: de misdaadfamilie =================
   Keuze Thijmen: kinderen doen kleine klusjes vanaf 16 (loopjongen), echt meedoen vanaf 18.
   39.1 de familiezaak (F39() = S.crim.fam39): partner, kinderen (16+) en broers en zussen kunnen meedoen met een rol (ROL39)
        loopjongen (16–17), dealer, spierballen, boekhouder, rechterhand; elke rol doet elk jaar iets; wie niet meedoet kan erachter komen
   39.2 de opvolger: leidt de zaak als jij vastzit (drugs blijven lopen, je bende valt niet uit elkaar) en erft alles
   39.3 een nieuw leven als je opvolger: rang, organisatie, drugshandel, crew, netwerk en vijanden gaan mee (F8.inherit)
   39.4 familiemomenten: iemand komt erachter (f39_ontdekt), wordt opgepakt (f39_opgepakt), wil eruit (f39_eruit), de rivaal bedreigt je familie (f39_vete), een kind stelt vragen (f39_vraag) */

const ROL39={loopjongen:['🛵','Loopjongen','Kleine klusjes, wat zakgeld. Vanaf 16.'],dealer:['💊','Dealer','Meer klanten voor je drugshandel'],spierballen:['💪','Spierballen','Beschermt de familie, maakt je rivaal zwakker'],boekhouder:['🧮','Boekhouder','Wast je geld wit: minder verdenking'],rechterhand:['🤝','Rechterhand','Houdt de zaak draaiende als jij vastzit']};
const F39=()=>{const C=S.crim;if(!C.fam39)C.fam39={m:{},succ:null,n:`De familie ${S.p.last}`};return C.fam39};
const famPool39=()=>living(['partner','kind','broer','zus']).filter(p=>pAge(p)>=16&&!(p.jail&&p.jail.until>S.m)&&!(p.cc&&p.cc!==S.p.country));
const famIn39=()=>{const F=S.crim.fam39;if(!F)return [];return Object.keys(F.m).map(id=>{const p=P(id);return p&&p.alive?{p,x:F.m[id]}:null}).filter(Boolean)};
const crimOn39=()=>(CR().rep||0)>=40||!!S.crim.org||!!(S.crim.dr&&S.crim.dr.on)||!!CW();
const zh=p=>p.g==='v'?'ze':'hij',hh=p=>p.g==='v'?'haar':'hem',zn=p=>p.g==='v'?'haar':'zijn';

// ---------- 39.1 meedoen ----------
function ask39(p){const a=pAge(p),F=F39();const ch=Object.entries(ROL39).filter(([k])=>a<18?k==='loopjongen':k!=='loopjongen').map(([k,[ic,n,d]])=>({t:n,ic,s:d,on:()=>{closeModal();doAct('Vragen',()=>{S.acts['f39'+p.id]=1;
    const pol=p.lf&&p.lf.job&&/politie|agent|rechter|advoca|officier/i.test(String(p.lf.job));const ch_=clamp((p.rel-30)/100+(S.karma<40?.1:0)+(p.role==='partner'?.1:0)+(F.m[p.id]?.2:0)-(pol?.5:0),.05,.85);
    if(chance(ch_)){F.m[p.id]={r:k,loy:ri(55,80),y:year(),jobs:0};p.fam39=k;if(k==='rechterhand'&&!F.succ)succSet39(p.id,true);return a<18?`${p.first} grijnst. "Wat moet ik doen?" ${cap(zh(p))} begint met kleine klusjes.`:`${p.first} denkt lang na en knikt. "Voor de familie." ${cap(zh(p))} is nu ${n.toLowerCase()}.`}
    p.rel=clamp(p.rel-ri(5,12));return pol?`${p.first} kijkt je geschokt aan. "Weet je wel wat ik voor werk doe?"`:`"Nee. Ik wil hier niets mee te maken hebben." ${p.first} loopt de kamer uit.`},true,ic)}}));
  modal({title:`${p.first} vragen`,em:'👪',cat:F.n,text:a<18?`${p.first} is ${a}. Tot 18 kan ${zh(p)} alleen kleine klusjes doen.`:`Welke rol geef je ${p.first}?`,choices:opts(ch)})}
function memMenu39(p){const F=F39(),x=F.m[p.id];const ch=[];
  if(pAge(p)>=18)for(const [k,[ic,n,d]] of Object.entries(ROL39))if(k!=='loopjongen'&&k!==x.r)ch.push({t:`Rol: ${n}`,ic,s:d,on:()=>{closeModal();x.r=k;p.fam39=k;toast(`${p.first} is nu ${n.toLowerCase()}`);refreshSheet()}});
  if(pAge(p)>=18&&F.succ!==p.id)ch.push({t:'Jouw opvolger maken',ic:'👑',s:'Leidt de zaak als jij vastzit, en erft alles',on:()=>{closeModal();succSet39(p.id);refreshSheet()}});
  ch.push({t:'Uit de zaak halen',ic:'🚪',s:'Geen rol meer',on:()=>{closeModal();doAct('Uit de zaak',()=>{delete F.m[p.id];delete p.fam39;if(F.succ===p.id)succSet39(null);p.rel=clamp(p.rel+3);return `${p.first} stopt. "Misschien is dat maar beter ook."`},true,'🚪')}});
  modal({title:p.first,em:ROL39[x.r][0],cat:F.n,text:`${ROL39[x.r][1]} · trouw ${x.loy}% · ${x.jobs} jaar in de zaak${F.succ===p.id?' · jouw opvolger':''}`,choices:opts(ch)})}
function succSet39(id,quiet){const F=F39();F.succ=id;const o=S.crim.org;if(o&&Array.isArray(o.mem)){o.mem=o.mem.filter(m=>!m.fam39m);if(id){const p=P(id);if(p){o.mem.push({id:p.id,first:p.first,last:p.last,g:p.g,born:p.born,ap:p.ap,alive:true,role:'familielid',fam39m:1,g29:{rk:3,loy:95}});o.succ=p.id}}else if(o.mem.every(m=>m.id!==o.succ))o.succ=null}
  if(id&&!quiet){const p=P(id);L(`${p.first} is jouw opvolger. Als jij er niet bent, leidt ${zh(p)} de familie.`,'sys')}}

// ---------- 39.2 elk jaar ----------
F8.year.unshift(()=>{try{const d=S.crim&&S.crim.dr;if(d)d.kl39=d.kl}catch(e){}});
F8.year.push(()=>{if(!S.alive||!S.crim.fam39)return;const F=F39(),list=famIn39();
  for(const id of Object.keys(F.m))if(!list.some(y=>y.p.id===id)){delete F.m[id];if(F.succ===id)succSet39(null)}
  const lines=[];let inc=0;
  for(const {p,x} of list){x.jobs++;x.loy=clamp(x.loy+ri(-6,4)+(p.rel>=70?2:0));
    if(x.r==='loopjongen'){if(pAge(p)>=18){x.r='dealer';p.fam39='dealer';lines.push(`${p.first} is 18 en doet nu echt mee, als dealer.`)}else{inc+=Math.round(ri(2,5)*1000*(S.cpi||1));if(chance(.12)&&!Q.some(q=>q.id==='f39_opgepakt'))Q.push({id:'f39_opgepakt',c:{id:p.id}})}}
    else if(x.r==='dealer'&&S.crim.dr&&S.crim.dr.on&&!inJail()){S.crim.dr.kl+=ri(2,5);inc+=Math.round(ri(3,8)*1000*(S.cpi||1))}
    else if(x.r==='spierballen'){const rv=S.crim.nm37&&S.crim.nm37.rv;if(rv&&rv.alive&&rv.st==='actief')rv.pw=clamp(rv.pw-ri(3,8))}
    else if(x.r==='boekhouder'&&S.crim.ww){S.crim.ww.v=Math.max(0,(S.crim.ww.v||0)-ri(6,12))}
    if(x.r!=='loopjongen'&&chance(.06)&&!Q.some(q=>q.id==='f39_opgepakt'))Q.push({id:'f39_opgepakt',c:{id:p.id}});
    if(x.loy<30&&chance(.35)&&!Q.some(q=>q.id==='f39_eruit'))Q.push({id:'f39_eruit',c:{id:p.id}})}
  if(inc){dirtyIn(inc,1);lines.push(`${F.n} verdient dit jaar ${fmt(inc)} zwart geld met de klusjes van de familie.`)}
  // in de cel: de opvolger houdt de zaak draaiende
  const sp=F.succ&&P(F.succ);if(inJail()&&sp&&sp.alive&&F.m[sp.id]){const d=S.crim.dr;if(d&&d.on){d.kl=Math.round((d.kl39||d.kl)*.95);const g=Math.round(d.kl*ri(500,800)*(S.cpi||1));if(g){dirtyIn(g,1);lines.push(`${sp.first} houdt je drugshandel draaiende terwijl jij vastzit: ${fmt(g)} zwart geld.`)}}}
  if(lines.length)L(lines.join(' '),'sys');
  // familiemomenten, hooguit één per jaar
  if(Q.some(q=>/^f39_/.test(q.id)))return;if(!crimOn39()||inJail())return;
  const outs=living(['partner','kind']).filter(p=>!F.m[p.id]&&pAge(p)>=13&&!p.f39k);
  if(outs.length&&chance(.18)){Q.push({id:'f39_ontdekt',c:{id:pick(outs).id}});return}
  const rv=S.crim.nm37&&S.crim.nm37.rv;if(rv&&rv.alive&&rv.st==='actief'&&rv.hate>=60&&living(['partner','kind']).length&&chance(rv.hate>=75?.35:.2)){Q.push({id:'f39_vete',c:{}});return}
  const small=living('kind').filter(k=>{const a=pAge(k);return a>=8&&a<=15&&!k.f39q});if(small.length&&chance(.12))Q.push({id:'f39_vraag',c:{id:pick(small).id}})});

// ---------- 39.4 familiemomenten ----------
E('f39_ontdekt',{sys:1,need:c=>!inJail()&&!!P(c.id)&&P(c.id).alive,t:'Erachter gekomen',x:c=>{const p=P(c.id);p.f39k=1;return p.role==='partner'?`${p.first} heeft een tas met geld gevonden in de kast. "Wat ben jij aan het doen?"`:`${p.first} heeft een gesprek van je afgeluisterd. "Ben jij... een crimineel?"`},ch:[
 ['🗣️ Eerlijk zijn',c=>{const p=P(c.id);if(chance(p.rel/130)){p.rel=clamp(p.rel-3);return `${p.first} is lang stil. "Ik had het al een beetje door." Er verandert minder dan je dacht.`}p.rel=clamp(p.rel-15);return `${p.first} kijkt je aan alsof je een vreemde bent.`}],
 ['🤥 Liegen',c=>{const p=P(c.id);if(chance(.5)){return `"Een erfenis van een oom." ${p.first} gelooft het. Voorlopig.`}p.rel=clamp(p.rel-25);return `${p.first} prikt er meteen doorheen. Dat je liegt, doet meer pijn dan wat je doet.`}],
 ['👪 Erbij betrekken',c=>{const p=P(c.id),F=F39();if(chance(clamp(p.rel/120,.1,.75))){const k=pAge(p)<18?'loopjongen':'dealer';F.m[p.id]={r:k,loy:ri(50,75),y:year(),jobs:0};p.fam39=k;return `${p.first} denkt na. "Als ik het toch al weet..." ${cap(zh(p))} doet voortaan mee als ${ROL39[k][1].toLowerCase()}.`}p.rel=clamp(p.rel-12);return `"Nooit." ${p.first} wil er niets mee te maken hebben.`},c=>{const p=P(c.id);return p&&pAge(p)>=16}]]});
E('f39_opgepakt',{sys:1,need:c=>!!P(c.id)&&P(c.id).alive&&!!(S.crim.fam39&&S.crim.fam39.m[c.id]),t:'Opgepakt',x:c=>{const p=P(c.id);return `${p.first} is opgepakt${pAge(p)<18?' met een tas spullen die niet van '+hh(p)+' waren':''}. ${cap(zh(p))} zit op het bureau en heeft nog niets gezegd.`},ch:[
 ['💼 Een goede advocaat betalen',c=>{const p=P(c.id);const k=Math.round(15000*(S.cpi||1));payDirty(Math.min(k,Math.max(0,S.money)));if(chance(.6)){p.rel=clamp(p.rel+5);return `${p.first} staat na twee dagen weer buiten. "Dank je."`}p.jail={until:S.m+(pAge(p)<18?ri(6,12):ri(18,48)),w:'werk voor de familie'};p.rel=clamp(p.rel-5);return `Ondanks je advocaat krijgt ${p.first} een straf.`}],
 ['🙋 De schuld op je nemen',c=>{const p=P(c.id);p.rel=clamp(p.rel+15);{const x=F39().m[c.id];if(x)x.loy=clamp(x.loy+20)}kar(4);dosAdd('getuige','bekentenis voor een familielid');if(chance(.5))Q.push({id:'s_trial',c:{w:'heling',m:ri(6,24)}});return `"Het was van mij." ${p.first} mag naar huis. Jij moet het straks uitleggen aan de rechter.`}],
 ['🤐 Laten zitten',c=>{const p=P(c.id);p.jail={until:S.m+(pAge(p)<18?ri(6,12):ri(18,48)),w:'werk voor de familie'};p.rel=clamp(p.rel-25);{const x=F39().m[c.id];if(x)x.loy=clamp(x.loy-30)}return `${p.first} moet het alleen doen. ${cap(zh(p))} vergeet dit niet.`}]]});
E('f39_eruit',{sys:1,need:c=>!!P(c.id)&&P(c.id).alive&&!!(S.crim.fam39&&S.crim.fam39.m[c.id]),t:'Eruit',x:c=>{const p=P(c.id);return `${p.first} wil stoppen. "Ik wil een gewoon leven. Zonder politie, zonder angst."`},ch:[
 ['🕊️ Laten gaan',c=>{const p=P(c.id),F=F39();delete F.m[c.id];delete p.fam39;if(F.succ===c.id)succSet39(null);p.rel=clamp(p.rel+10);return `${p.first} omhelst je. "Dank je."`}],
 ['🤝 Overhalen te blijven',c=>{const p=P(c.id),x=F39().m[c.id]||{};if(chance(.5)){x.loy=clamp(x.loy+20);return `${p.first} blijft. Nog even.`}const F=F39();delete F.m[c.id];delete p.fam39;if(F.succ===c.id)succSet39(null);p.rel=clamp(p.rel-8);return `${p.first} gaat toch. Ruzie in de familie.`}],
 ['😠 Dreigen',c=>{const p=P(c.id),x=F39().m[c.id]||{loy:50};x.loy=clamp(x.loy+10);p.rel=clamp(p.rel-25);kar(-5);return `${p.first} blijft, uit angst. Aan tafel wordt het stil als jij binnenkomt.`}]]});
E('f39_vete',{sys:1,need:()=>!inJail()&&!!(S.crim.nm37&&S.crim.nm37.rv&&S.crim.nm37.rv.alive),t:'Je familie',x:()=>{const rv=S.crim.nm37.rv;const p=pick(living(['partner','kind']));return `${p?p.first:'Je familie'} krijgt een bloemetje bezorgd. Op het kaartje: "Mooie familie heb je. Groetjes, ${rv.nick}."`},ch:[
 ['🛡️ Beveiliging inhuren',()=>{const k=Math.round(25000*(S.cpi||1));payDirty(Math.min(k,Math.max(0,S.money)));hap(-3);return 'Er staat een auto met twee bewakers voor je huis. Je familie stelt vragen.'}],
 ['✈️ De familie een tijdje naar het buitenland',()=>{const k=Math.round(15000*(S.cpi||1));payDirty(Math.min(k,Math.max(0,S.money)));for(const p of living(['partner','kind']))p.rel=clamp(p.rel-4);return 'Je stuurt ze voor een paar maanden naar een vakantiehuis. Ze missen je, en snappen niet waarom.'}],
 ['👊 Terugslaan',()=>{const rv=S.crim.nm37.rv;const sp=famIn39().find(y=>y.x.r==='spierballen');if(chance(sp?.7:.45)){rv.pw=clamp(rv.pw-15);rv.hate=clamp(rv.hate+10);return `${sp?sp.p.first+' gaat':'Je mensen gaan'} dezelfde nacht langs bij ${rv.nick}. De boodschap komt aan.`}hea(-ri(5,15));return 'Het loopt uit de hand. Iedereen is gewond, niemand heeft gewonnen.'}]]});
E('f39_vraag',{sys:1,need:c=>!!P(c.id)&&P(c.id).alive,t:'Een vraag',x:c=>{const k=P(c.id);k.f39q=1;return `${k.first} (${pAge(k)}) vraagt aan tafel: "Waarom komen er altijd van die enge mannen bij jou? En waarom heb je zoveel geld?"`},ch:[
 ['🙂 "Ik doe zaken"',c=>{const k=P(c.id);return `${k.first} knikt. Op school vertelt ${zh(k)} dat je zakenman bent.`}],
 ['😐 "Daar praten we niet over"',c=>{const k=P(c.id);k.rel=clamp(k.rel-5);return `${k.first} vraagt het nooit meer. Maar ${zh(k)} kijkt wel beter om zich heen.`}],
 ['💬 Een eerlijk antwoord, voor een kind',c=>{const k=P(c.id);k.rel=clamp(k.rel+3);kar(2);return `"Ik doe dingen die niet mogen. Dat wil ik niet voor jou." ${k.first} denkt er lang over na.`}]]});

// ---------- het scherm ----------
function sheetFam39(el){const F=F39(),list=famIn39();
  card(el,`<h3>👪 ${he(F.n)}</h3><span class="muted">Familie die meedoet in de zaak. Kinderen kunnen vanaf 16 kleine klusjes doen en vanaf 18 echt meedoen. Je opvolger leidt de zaak als jij vastzit, en erft alles.</span>`);
  const s=sec(el,'In de zaak');if(!list.length)empty(s,'Nog niemand van je familie doet mee.');
  for(const {p,x} of list)row(s,{ic:faceOf(p),t:p.first,role:`${roleLabel(p).toLowerCase()}${F.succ===p.id?' · opvolger 👑':''}`,s:`${ROL39[x.r][0]} ${ROL39[x.r][1]} · trouw ${x.loy}%`,dots:true,on:()=>memMenu39(p)});
  const outs=famPool39().filter(p=>!F.m[p.id]);if(outs.length&&!inJail()){const o=sec(el,'Vragen om mee te doen');for(const p of outs)row(o,{ic:faceOf(p),t:p.first,role:`${roleLabel(p).toLowerCase()} · ${pAge(p)}`,s:S.acts['f39'+p.id]?'Dit jaar al gevraagd':pAge(p)<18?'Kleine klusjes (16–17)':'Een rol in de zaak',dis:!!S.acts['f39'+p.id],dots:true,on:()=>ask39(p)})}
  const young=living('kind').filter(k=>pAge(k)<16);if(young.length)empty(sec(el,''),`${young.map(k=>k.first).join(', ')} ${young.length===1?'is':'zijn'} nog te jong. Ze merken wel dat er iets speelt.`)}
sheetCrime=(f=>function(el){const r=f.apply(this,arguments);try{if(ageY()>=18&&crimOn39()&&living(['partner','kind','broer','zus']).length){const s=[...el.querySelectorAll('.shead')].find(h=>/Vijanden/.test(h.textContent));const box=s?s.parentNode:sec(el,'👪 Familie');const n=famIn39().length;
  row(box,{ic:'👪',t:'De familiezaak',s:n?`${n} ${n===1?'familielid doet':'familieleden doen'} mee${S.crim.fam39.succ?' · opvolger gekozen':''}`:'Partner, kinderen (vanaf 16), broers en zussen',on:()=>openSheet('De familiezaak',sheetFam39,true)})}}catch(e){}return r})(sheetCrime);

// ---------- 39.3 verder als je opvolger ----------
F8.inherit.push((old,n,ch,age)=>{const OF=old.crim&&old.crim.fam39;if(!OF||!ch)return;const was=OF.m[ch.id];if(!was&&OF.succ!==ch.id)return;
  const oc=old.crim,nc=n.crim;const J=o=>o?JSON.parse(JSON.stringify(o)):o;
  nc.cr=J(oc.cr);if(nc.cr){nc.cr.rep=Math.round((nc.cr.rep||0)*(OF.succ===ch.id?.6:.4))}
  if(oc.org&&OF.succ===ch.id){nc.org=J(oc.org);nc.org.mem=(nc.org.mem||[]).filter(m=>m.id!==ch.id&&!m.fam39m);nc.org.succ=null}
  if(oc.dr&&oc.dr.on){nc.dr=J(oc.dr);nc.dr.debt=0}
  if(oc.cw)nc.cw=J(oc.cw);if(oc.net38)nc.net38=J(oc.net38).filter(x=>!x.out);
  if(oc.nm37){nc.nm37=J(oc.nm37);const rv=nc.nm37.rv;if(rv&&rv.alive){rv.hate=clamp((rv.hate||50)+10)}const rc=nc.nm37.rc;if(rc&&!rc.gone){rc.obs=Math.round(rc.obs*.6)}}
  nc.dirty=Math.round((oc.dirty||0)*.8);nc.fam39={m:{},succ:null,n:OF.n};nc.heir39=old.p.first;
  n.log=n.log||[];n.log.push({a:age,y:year(),t:`Je neemt ${OF.n} over van ${old.p.first}. De zaak, het geld, en de vijanden.`,c:'big'})});
EVMETA.f39_ontdekt=['Familie','👀'];EVMETA.f39_opgepakt=['Familie','🚔'];EVMETA.f39_eruit=['Familie','🚪'];EVMETA.f39_vete=['Familie','💐'];EVMETA.f39_vraag=['Familie','❓'];
