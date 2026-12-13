/* ================= FASE 45: kartels die jou willen =================
   Vraag Thijmen (13 dec): aan de top moeten grote kartels jouw gebieden willen, met oorlog en aanslagen; zwaar.
   45.1 KT() = S.crim.kt45: {k:[kartel], y0}; kartel {id,n,em,cc,baas,str 10–100,st:'rust'|'oorlog'|'schatting'|'bond',y,tr (deel
        van de omzet bij schatting),ar (gebied dat ze willen),hate,dood (jaar dat hun baas viel)}; verzonnen namen (KT45)
   45.2 jaarhaak (vanaf trede 3 met gebieden): kartels groeien; oorlog = elk jaar een aanval op een gebied (greep, klanten, soms
        een van je mensen) en kans op een aanslag op jou; schatting = elk jaar een deel van de omzet afdragen; bondgenoot = iets
        meer omzet, maar ze kunnen je verraden; hooguit één kartelgebeurtenis per jaar (k45_eis, k45_aanslag, k45_verraad)
   45.3 je zetten (kartelMenu45): zelf aanvallen, terugslaan, vrede kopen, hun baas laten omleggen (spelregel), een verbond
        voorstellen of verbreken, stoppen met betalen
   45.4 de wereldranglijst (sheetKt45): de grootste organisaties ter wereld op macht (omzet), met jouw plek
   Beveiliging (fase 48) maakt aanslagen minder gevaarlijk: bev45() = 0 tot 0,9. */

const KT45=[['Cártel del Golfo Negro','🦂','MX'],['Comando Azul','🔵','BR'],['Clan Dragomir','🐺','TR'],['Kurogane-gumi','🐉','JP'],['La Famiglia Moretti','🍷','IT'],['Los Halcones','🦅','ES'],['De Kaapse Kroon','👑','ZA'],['Sindikat Merapi','🌋','ID'],['The Ironside Crew','⚓','US'],['Les Corses Noirs','🏴','FR']];
const KTS45={rust:['🤝','Geen ruzie'],oorlog:['⚔️','Oorlog'],schatting:['💰','Je betaalt ze'],bond:['🤞','Bondgenoot']};
const KT=()=>{const C=S.crim;if(!C.kt45){const pool=KT45.filter(k=>k[2]!==S.p.country).sort(()=>R()-.5).slice(0,5);C.kt45={y0:year(),k:pool.map((k,i)=>{const q=mkPerson('baas','m',S.m-ri(40,62)*12);return {id:i+1,n:k[0],em:k[1],cc:k[2],baas:`${q.first} ${q.last}`,str:ri(45,90),st:'rust',y:year(),tr:0,ar:null,hate:ri(0,30),dood:0}})}}return C.kt45};
const kt45=id=>(S.crim.kt45&&S.crim.kt45.k||[]).find(k=>k.id===id);
const bev45=()=>Math.max(0,Math.min(.9,(typeof bev48==='function'?bev48():0)));
const macht45=()=>{const o=S.crim.org41;if(!o)return 0;const r=o.rk43;return Math.round(((r&&r.om)||o.om||0)/1e6/(S.cpi||1))};
const kmacht45=k=>Math.round(k.str*7);
const kt45On=()=>!!(S.crim&&S.crim.org41&&lvl41()>=2&&AR42().some(a=>a.k!=='wijk'));
function kNewBoss45(k){const q=mkPerson('baas','m',S.m-ri(35,55)*12);k.baas=`${q.first} ${q.last}`}
const kTarget45=k=>{const A=AR42().filter(a=>a.k!=='wijk');const own=A.filter(a=>a.k==='land'&&a.cc===k.cc);return (k.ar&&ar42(k.ar))||own[0]||A.sort((a,b)=>(b.om||0)-(a.om||0))[0]||null};
function kHit45(k){const a=kTarget45(k);if(!a)return '';k.ar=a.id;const d=ri(10,25);a.gr=clamp(a.gr-d);a.kl=Math.round(a.kl*(.8+R()*.1));if(a.k==='land')a.om=Math.round((a.om||0)*(.8+R()*.1));
  let extra='';const L_=LD42().filter(e=>e.k!=='fam'&&e.m.ar===a.id&&!vast42(e));if(L_.length&&chance(.25)){const e=pick(L_);rm42(e);e.p.alive=false;e.p.death=ageY();extra=` ${e.p.first} komt niet meer thuis.`}
  return `${k.em} ${k.n} valt je mensen aan in ${a.n}: −${d}% greep.${extra}`}

// ---------- 45.2 de jaarhaak ----------
F8.year.push(()=>{try{if(!S.alive||!S.crim||!kt45On())return;const K=KT();const jl=inJail();const lines=[];let ev=Q.some(q=>/^k45_|^o44_inval/.test(q.id));
  for(const k of K.k){k.str=clamp(k.str+ri(-2,4),10,100);if(k.dood&&year()-k.dood===1){kNewBoss45(k);lines.push(`${k.em} ${k.n} heeft een nieuwe baas: ${k.baas}.`)}
    if(k.st==='oorlog'){lines.push(kHit45(k));if(!ev&&!jl&&chance(.18+k.hate/500)){Q.push({id:'k45_aanslag',c:{k:k.id}});ev=true}}
    else if(k.st==='schatting'){const a=kTarget45(k);const t=Math.round(Math.max(0,(a&&a.om)||0)*k.tr);if(t){if(canPay(t)){payDirty(t);lines.push(`💰 Je betaalt ${k.n} ${fmt(t)} om met rust gelaten te worden in ${a.n}.`)}else{k.st='oorlog';k.y=year();k.hate=clamp(k.hate+25);lines.push(`Je kunt ${k.n} niet betalen. Nu is het oorlog.`)}}}
    else if(k.st==='bond'){const a=kTarget45(k);if(a&&a.inc>0){const b=Math.round(a.inc*.08);dirtyIn(b,1);lines.push(`🤞 Je verbond met ${k.n} levert ${fmt(b)} extra op.`)}if(!ev&&!jl&&year()-k.y>=2&&chance(.1+k.str/1000)){Q.push({id:'k45_verraad',c:{k:k.id}});ev=true}}}
  for(const t of lines.filter(Boolean))L(t,/valt|oorlog|niet meer/.test(t)?'bad':'sys');
  if(!ev&&!jl&&lvl41()>=3){const free=K.k.filter(k=>k.st==='rust'&&k.str>=40&&!(k.dood>=year()-1));if(free.length&&chance(.3)){const k=free.sort((a,b)=>b.str-a.str)[0];const a=kTarget45(k);if(a){k.ar=a.id;Q.push({id:'k45_eis',c:{k:k.id}})}}}}catch(e){console.warn(e)}});

// ---------- gebeurtenissen ----------
E('k45_eis',{sys:1,need:c=>!inJail()&&!!kt45(c.k)&&!!kTarget45(kt45(c.k)),t:'Een kartel wil een deel',x:c=>{const k=kt45(c.k),a=kTarget45(k);return `${k.em} ${k.n} uit ${COUNTRIES[k.cc]?COUNTRIES[k.cc].n:'het buitenland'} stuurt een boodschapper. ${k.baas} wil ${a.n}. "Je kunt het ons geven, met ons delen, of ervoor vechten."`},ch:[
 ['⚔️ Ervoor vechten',c=>{const k=kt45(c.k);k.st='oorlog';k.y=year();k.hate=clamp(k.hate+20);return `Je stuurt de boodschapper terug zonder antwoord. Iedereen weet wat dat betekent: oorlog met ${k.n}.`}],
 ['💰 Betalen voor rust (20%)',c=>{const k=kt45(c.k);k.st='schatting';k.tr=.2;k.y=year();return `Elk jaar gaat 20% van de omzet uit ${kTarget45(k).n} naar ${k.n}. Duur, maar rustig.`}],
 ['🤞 Samenwerken',c=>{const k=kt45(c.k);k.st='bond';k.y=year();k.str=clamp(k.str+5);return `Jullie delen routes en contacten. Het levert meer op, maar ${k.n} wordt ook sterker, en ze kennen nu je zaken.`}],
 ['🏳️ Het gebied afstaan',c=>{const k=kt45(c.k),a=kTarget45(k);if(a)lose42(a);k.str=clamp(k.str+8);k.ar=null;return `Je trekt je terug. ${k.n} neemt het over, en weet nu dat je wijkt.`}]]});
E('k45_aanslag',{sys:1,need:c=>!inJail()&&!!kt45(c.k),t:'Een aanslag',x:c=>{const k=kt45(c.k);return `${bev45()>.3?'Je lijfwachten zien het als eerste. ':''}Een auto rijdt langzaam langs, het raampje gaat open. ${k.n} heeft iemand gestuurd.`},ch:[
 ['🛡️ Dekking zoeken',c=>aanslag45(kt45(c.k),0)],
 ['👊 Terugvechten',c=>{const k=kt45(c.k);return {go:()=>fightFlow({foe:{first:'De huurmoordenaar',sk:ri(55,85),hp:ri(80,100)},title:'De aanslag',cat:k.n,next:processQ,end:res=>res==='win'?(k.hate=clamp(k.hate+10),`Je overmeestert de schutter. Hij vertelt wie hem stuurde: ${k.baas}.`):aanslag45(k,.1)})}}]]});
function aanslag45(k,extra){const b=bev45();const pd=(.06+extra)*(1-b),pw=(.4+extra)*(1-b);const r=R();
  if(r<pd){die('een aanslag');return `Het is te laat. ${k.n} heeft gewonnen.`}
  if(r<pd+pw){hea(-ri(25,45));hap(-15);const p=partner();if(p&&chance(.2*(1-b))){p.hl=Math.max(5,(p.hl||80)-30);return `Je wordt geraakt, en ${p.first} ook. Jullie overleven het, maar het ziekenhuis staat vol politie.`}return 'Je wordt geraakt. Na een spoedoperatie overleef je het. Je weet nu hoe dichtbij het was.'}
  return b>.3?'Je lijfwachten trekken je weg. De kogels raken alleen de auto.':'Je duikt achter een muur. De kogels missen je op een haar.'}
E('k45_verraad',{sys:1,need:c=>!inJail()&&!!kt45(c.k)&&kt45(c.k).st==='bond',t:'Verraden',x:c=>{const k=kt45(c.k);return `${k.n} was je bondgenoot. Tot vannacht: ze vallen je mensen aan, met alles wat ze van jou weten.`},ch:[
 ['⚔️ Terugslaan',c=>{const k=kt45(c.k);k.st='oorlog';k.y=year();const t=kHit45(k);return `${t} Vanaf nu is het oorlog.`}],
 ['💰 Betalen om het te stoppen (30%)',c=>{const k=kt45(c.k);k.st='schatting';k.tr=.3;k.y=year();return `Je betaalt voortaan 30% van de omzet uit ${kTarget45(k)?kTarget45(k).n:'het gebied'}. Ze hebben je in de tang.`}]]});
EVMETA.k45_eis=['De kartels','🌍'];EVMETA.k45_aanslag=['De kartels','💥'];EVMETA.k45_verraad=['De kartels','🗡️'];

// ---------- 45.3 je zetten ----------
function kartelMenu45(k){const a=kTarget45(k),done=S.acts['kt45'+k.id],lv=lvl41()+1,sp=LD42().filter(e=>rol42(e)==='spierballen'&&!vast42(e)).length;const pw=Math.min(.85,.3+sp*.02+macht45()/(macht45()+kmacht45(k)+1)*.4);
  const kH=cpiK(400000)*lv,kV=Math.round(k.str*cpiK(150000)),kB=cpiK(2000000);const ch=[];
  if(k.st==='oorlog'){ch.push({t:'⚔️ Terugslaan',s:done?'Dit jaar al gedaan':`${fmt(kH)} · kans ${Math.round(pw*100)}%`,dis:!!done||!canPay(kH),on:()=>{closeModal();doAct('Terugslaan',()=>{S.acts['kt45'+k.id]=1;payDirty(kH);if(chance(pw)){const d=ri(10,25);k.str=clamp(k.str-d,10,100);repAdd(5);if(k.str<=15){k.st='rust';k.hate=clamp(k.hate-20);return `Je mensen vegen ${k.n} weg uit je gebieden. Ze zijn gebroken en zoeken vrede.`}return `Je slaat hard terug. ${k.n} verliest mensen en geld (−${d} sterkte).`}const L_=LD42().filter(e=>e.k!=='fam'&&!vast42(e));if(L_.length){const e=pick(L_);rm42(e);e.p.alive=false;e.p.death=ageY();return `Het loopt mis. ${e.p.first} komt niet terug.`}return 'Het loopt mis. Je verliest geld en aanzien.'},true,'⚔️')}});
    ch.push({t:'🕊️ Vrede kopen',s:`${fmt(kV)} in één keer`,dis:!canPay(kV),on:()=>{closeModal();doAct('Vrede',()=>{payDirty(kV);k.st='rust';k.y=year();k.hate=clamp(k.hate-15);return `${k.baas} telt het geld. De oorlog is voorbij, voor nu.`},true,'🕊️')}})}
  if(k.st==='rust')ch.push({t:'⚔️ Zelf aanvallen',s:'Oorlog beginnen om hun markt af te pakken',on:()=>{closeModal();k.st='oorlog';k.y=year();k.hate=clamp(k.hate+15);toast(`Oorlog met ${k.n}`);refreshSheet()}},{t:'🤞 Een verbond voorstellen',s:done?'Dit jaar al gevraagd':'Meer omzet, maar ze leren je kennen',dis:!!done||!a,on:()=>{closeModal();doAct('Verbond',()=>{S.acts['kt45'+k.id]=1;if(chance(.55-k.hate/300)){k.st='bond';k.y=year();k.ar=a.id;return `${k.baas} schudt je hand. Jullie werken samen in ${a.n}.`}k.hate=clamp(k.hate+5);return `${k.baas} lacht je uit. "Wij werken niet samen. Wij nemen."`},true,'🤞')}});
  if(k.st==='schatting')ch.push({t:'✋ Stoppen met betalen',s:`Nu ${Math.round(k.tr*100)}% van ${a?a.n:'je gebied'} · daarna oorlog`,on:()=>{closeModal();k.st='oorlog';k.y=year();k.hate=clamp(k.hate+20);toast(`Oorlog met ${k.n}`);refreshSheet()}});
  if(k.st==='bond')ch.push({t:'💔 Het verbond verbreken',s:'Ze worden je vijand',on:()=>{closeModal();k.st='rust';k.hate=clamp(k.hate+25);toast('Verbond verbroken');refreshSheet()}});
  if(k.st!=='bond')ch.push({t:'💀 Hun baas laten omleggen (spelregel)',s:done?'Dit jaar al iets gedaan':k.dood>=year()-1?'Ze hebben net een nieuwe baas':`${fmt(kB)} · kans ${Math.round((pw*.6)*100)}% · lukt het niet, dan nemen ze wraak`,dis:!!done||k.dood>=year()-1||!canPay(kB),on:()=>{closeModal();doAct('Afrekenen',()=>{S.acts['kt45'+k.id]=1;payDirty(kB);if(chance(pw*.6)){const n=k.baas;k.dood=year();k.str=clamp(Math.round(k.str/2),10,100);for(const x of KT().k)if(x!==k)x.hate=clamp(x.hate+8);repAdd(10);MS(`Liet de baas van ${k.n} omleggen`,2);return `${n} komt niet meer thuis. ${k.n} is in paniek, en de rest van de wereld weet nu wie je bent.`}k.hate=clamp(k.hate+30);k.st='oorlog';k.y=year();Q.splice(1,0,{id:'k45_aanslag',c:{k:k.id}});return `${k.baas} was gewaarschuwd. Nu wil hij jou.`},true,'💀')}});
  modal({title:`${k.em} ${k.n}`,cat:'De kartels',text:`${COUNTRIES[k.cc]?COUNTRIES[k.cc].n:''} · baas ${k.baas} · sterkte ${k.str} · ${KTS45[k.st][1].toLowerCase()}${a&&k.st!=='rust'?` · om ${a.n}`:''}${k.hate>=60?' · ze haten je':''}`,choices:opts(ch)})}

// ---------- 45.4 de wereldranglijst ----------
function sheetKt45(el){const K=KT(),me=macht45();const all=K.k.map(k=>({k,m:kmacht45(k)})).concat([{me:1,m:me}]).sort((a,b)=>b.m-a.m);const pos=all.findIndex(x=>x.me)+1;
  card(el,`<h3>🌍 De grootste organisaties ter wereld</h3><span class="muted">${name41()} staat op plek ${pos} van ${all.length}, op omzet${pos===1?'. Je bent de grootste van de wereld.':''}${bev45()?` · beveiliging ${Math.round(bev45()*100)}%`:' · je hebt geen beveiliging tegen aanslagen'}</span>`);
  const s=sec(el,'De ranglijst');all.forEach((x,i)=>{if(x.me){row(s,{ic:ORG().em,t:`${i+1}. ${name41()} · jij`,s:`${fmt(me*1e6*(S.cpi||1))} omzet per jaar`,cls:'cur',dis:true});return}const k=x.k;
    row(s,{ic:k.em,t:`${i+1}. ${k.n}`,s:`${COUNTRIES[k.cc]?flagOf(k.cc)+' ':''}${KTS45[k.st][0]} ${KTS45[k.st][1]} · sterkte ${k.str} · ±${fmt(x.m*1e6*(S.cpi||1))}${k.hate>=60?' · ⚠️ ze haten je':''}`,cls:k.st==='oorlog'?'special':'',dots:true,dis:inJail(),on:()=>kartelMenu45(k)})})}
sheetOrg41=(f=>function(el){const r=f.apply(this,arguments);try{if(lvl41()<2)return r;const h=[...el.querySelectorAll('.shead')].find(x=>x.textContent==='Meer');if(!h)return r;const K=S.crim.kt45;const w=K?K.k.filter(k=>k.st==='oorlog').length:0;
  const b=row(h.parentNode,{ic:'🌍',t:'De kartels',s:K?`${w?`⚔️ oorlog met ${w}`:'geen oorlog'} · ranglijst van de wereld`:'De grootste organisaties ter wereld',cls:w?'special':'',on:()=>openSheet('De kartels',sheetKt45,true)});const first=h.nextElementSibling;if(first&&b&&b!==first)h.parentNode.insertBefore(b,first)}catch(e){}return r})(sheetOrg41);
