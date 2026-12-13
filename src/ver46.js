/* ================= FASE 46: verraad van binnenuit =================
   Vraag Thijmen (13 dec): luitenants die zelf de baas willen worden, een rechterhand die je kan verraden, een greep naar de macht.
   46.1 ambitie (e.m.amb 0–100): luitenants krijgen er elk jaar meer van, zeker met een groot gebied, lage trouw of jaren aan het roer;
        loon, bonussen en feesten drukken het; in de ledenlijst zichtbaar
   46.2 je rechterhand (ORG().rh): weet alles; houdt een greep naar de macht tegen en laat je gebieden beter draaien als je vastzit
        (rhOk46: trouw ≥ 60); maar met lage trouw kan hij je verraden aan het opsporingsteam (v46_rh)
   46.3 een greep naar de macht (v46_greep): een luitenant met veel ambitie probeert het als jij zwak staat (in de cel, lage trouw,
        oorlog, een team dichtbij); afkopen, wegsturen (hij neemt zijn gebied mee), afrekenen (spelregel) of delen (ORG().deel46:
        hij krijgt elk jaar een deel van wat je gebieden overhouden). In de cel beslist je rechterhand.
   46.4 je mensen trouw houden (in Leden): bonus voor iedereen, een groot feest, een rechterhand kiezen */

const hij46=p=>p&&p.g==='v'?'ze':'hij',Hij46=p=>p&&p.g==='v'?'Ze':'Hij',hem46=p=>p&&p.g==='v'?'haar':'hem',zijn46=p=>p&&p.g==='v'?'haar':'zijn';
const RH46=()=>{const o=S.crim.org41;return o&&o.rh?ld42(o.rh):null};
const rhOk46=()=>{const e=RH46();return !!(e&&!vast42(e)&&loy42(e)>=60)};
const amb46=e=>e.m.amb||0;
function ambAdd46(e,v){e.m.amb=clamp(Math.round((e.m.amb||0)+v))}
const weak46=()=>{const L_=LD42();const avg=L_.length?L_.reduce((s,e)=>s+loy42(e),0)/L_.length:100;return inJail()||avg<45||(S.crim.kt45&&S.crim.kt45.k.some(k=>k.st==='oorlog'))||(typeof OT==='function'&&OT()&&OT().st>=3)};
// in Leden en het ledenmenu
function memExtra46(e){if(e.k==='fam')return [];const o=ORG(),rh=o.rh===e.p.id,r=rol42(e);const out=[];
  if(r==='lt'||amb46(e)>=30)out.push({t:`🔥 Ambitie ${amb46(e)}%`,s:amb46(e)>=70?`${Hij46(e.p)} wil zelf de baas worden. Pas op als je zwak staat.`:amb46(e)>=40?`${Hij46(e.p)} denkt na over meer`:`Tevreden met ${zijn46(e.p)} plek`,dis:true});
  out.push({t:rh?'👑 Je rechterhand':'👑 Rechterhand maken',s:rh?'Weet alles van je zaken':'Weet daarna alles · houdt een greep naar de macht tegen · kan je ook verraden',dis:rh||vast42(e),on:()=>{closeModal();o.rh=e.p.id;loyAdd42(e,10);ambAdd46(e,-15);toast(`${e.p.first} is je rechterhand`);refreshSheet()}});return out}
sheetMen41=(f=>function(el){const r=f.apply(this,arguments);try{if(!S.crim.org41)return r;const L_=LD42().filter(e=>e.k!=='fam');if(!L_.length)return r;const o=ORG(),rh=RH46();
  // ambitie in de lijst
  for(const b of el.querySelectorAll('.mrow')){const bt=(b.querySelector('b')||{}).textContent||'';const e=L_.find(x=>bt.startsWith(x.p.first+' · '));if(!e)continue;const a=amb46(e);if(a>=40){const sm=b.querySelector('small')||b;sm.insertAdjacentText('beforeend',` · ${a>=70?'🔥':''}ambitie ${a}%`)}if(o.rh===e.p.id){const t=b.querySelector('b')||b;t.insertAdjacentText('beforeend',' 👑')}}
  const s=sec(el,'Je mensen trouw houden');const pay=L_.reduce((x,e)=>x+salE42(e),0);const kB=Math.max(cpiK(5000),Math.round(pay*.25)),kF=cpiK(50000)*(lvl41()+1);
  row(s,{ic:'👑',t:rh?`Rechterhand: ${rh.p.first}`:'Geen rechterhand',s:rh?`Trouw ${loy42(rh)}%${rhOk46()?' · houdt alles bij elkaar als jij vastzit':' · ⚠️ te weinig trouw om op te vertrouwen'}`:'Kies iemand die alles weet en alles bij elkaar houdt',dots:true,dis:inJail(),on:()=>{const C=L_.filter(e=>!vast42(e)).sort((a,b)=>loy42(b)-loy42(a)).slice(0,10);modal({title:'Wie wordt je rechterhand?',em:'👑',cat:name41(),text:'Hij weet daarna alles. Kies iemand die trouw is.',choices:opts(C.map(e=>({t:nm42(e.p),ic:faceOf(e.p),s:`${R42[rol42(e)][1]} · trouw ${loy42(e)}% · ambitie ${amb46(e)}%`,on:()=>{closeModal();o.rh=e.p.id;loyAdd42(e,10);ambAdd46(e,-15);toast(`${e.p.first} is je rechterhand`);refreshSheet()}})))})}});
  row(s,{ic:'🎁',t:'Een bonus voor iedereen',s:S.acts.bn46?'Dit jaar al gegeven':`${fmt(kB)} · trouw omhoog, ambitie omlaag`,dis:!!S.acts.bn46||!canPay(kB)||inJail(),dots:true,on:()=>doAct('Bonus',()=>{S.acts.bn46=1;payDirty(kB);for(const e of LD42())if(e.k!=='fam'){loyAdd42(e,8);ambAdd46(e,-5)}return `Iedereen krijgt een envelop. ${fmt(kB)} in totaal. Je ziet het aan de gezichten.`},true,'🎁')});
  row(s,{ic:'🎉',t:'Een groot feest geven',s:S.acts.fs46?'Dit jaar al gedaan':`${fmt(kF)} · trouw en reputatie omhoog · valt wel op`,dis:!!S.acts.fs46||!canPay(kF)||inJail(),dots:true,on:()=>doAct('Feest',()=>{S.acts.fs46=1;payDirty(kF);for(const e of LD42())loyAdd42(e,4);repAdd(3);S.crim.heat=clamp((S.crim.heat||0)+5);if(OT()&&OT().st>=1)OT().pts+=5;return `Een afgehuurde club, de beste dj's, champagne tot de ochtend. ${name41()} laat zien wie het is. Ook aan wie er stiekem foto's maakt.`},true,'🎉')});
  if(o.deel46&&ld42(o.deel46.id))row(s,{ic:'🤝',t:`Partner: ${ld42(o.deel46.id).p.first}`,s:`Krijgt elk jaar ${Math.round(o.deel46.pct*100)}% van wat je gebieden overhouden · tik om dat te stoppen`,dots:true,on:()=>ask('De afspraak opzeggen?',`${ld42(o.deel46.id).p.first} krijgt dan niets meer. ${Hij46(ld42(o.deel46.id).p)} zal dat niet leuk vinden.`,'Opzeggen',()=>{const e=ld42(o.deel46.id);o.deel46=null;if(e){loyAdd42(e,-40);ambAdd46(e,50)}refreshSheet()})})}catch(x){console.warn(x)}return r})(sheetMen41);

// ---------- de jaarhaak ----------
F8.year.push(()=>{try{if(!S.alive||!S.crim||!S.crim.org41)return;const o=ORG(),L_=LD42(),A=AR42();const tot=A.reduce((s,a)=>s+Math.max(0,a.om||0),0)||1;
  for(const e of L_){if(e.k==='fam'){continue}const lead=A.find(a=>a.lt===e.p.id);if(lead){ambAdd46(e,2+Math.round((lead.om||0)/tot*15)+(loy42(e)<50?4:0)+(lead.gr>70?2:0)+(year()-(lead.y||year())>5?2:0))}else ambAdd46(e,o.rh===e.p.id?1:-2)}
  // partner krijgt zijn deel
  if(o.deel46){const e=ld42(o.deel46.id);if(!e){o.deel46=null}else{const t=Math.round(Math.max(0,o.ar42||0)*o.deel46.pct);if(t){if(canPay(t)){payDirty(t);L(`🤝 ${e.p.first} krijgt ${zijn46(e.p)} deel: ${fmt(t)}.`,'sys')}else{loyAdd42(e,-20);ambAdd46(e,25);L(`Je kunt ${e.p.first} ${zijn46(e.p)} deel niet betalen. ${Hij46(e.p)} is woedend.`,'bad')}}}}
  // rechterhand verraadt je
  const rh=RH46();if(rh&&loy42(rh)<35&&typeof OT==='function'&&OT()&&OT().st>=1&&chance(.25)){if(!inJail()&&!Q.some(q=>/^v46_|^o44_|^k45_/.test(q.id))){Q.push({id:'v46_rh',c:{id:rh.p.id}});return}OT().pts+=30;ot44Log('Een bron dicht bij de baas praat.')}
  // een greep naar de macht
  const C=L_.filter(e=>e.k!=='fam'&&amb46(e)>=70&&A.some(a=>a.lt===e.p.id)&&!vast42(e)&&e.p.id!==(o.deel46&&o.deel46.id));if(!C.length||!weak46()||!chance(.35))return;const e=C.sort((a,b)=>amb46(b)-amb46(a))[0];
  if(inJail()){const r=RH46();if(r&&r!==e&&rhOk46()){ambAdd46(e,-30);L(`👑 ${e.p.first} probeerde de macht te grijpen terwijl jij vastzat. ${r.p.first} hield ${hem46(e.p)} tegen.`,'good');return}
    const mine=A.filter(a=>a.lt===e.p.id);const more=A.filter(a=>a.lt!==e.p.id&&!a.lt).slice(0,2);for(const a of mine.concat(more))drop42(a);rm42(e);L(`🗡️ ${e.p.first} grijpt de macht terwijl jij vastzit. ${Hij46(e.p)} neemt ${mine.concat(more).map(a=>a.n).join(', ')} mee en begint voor zichzelf.`,'bad big');return}
  if(!Q.some(q=>/^v46_|^o44_inval/.test(q.id)))Q.push({id:'v46_greep',c:{id:e.p.id}})}catch(x){console.warn(x)}});

// ---------- gebeurtenissen ----------
E('v46_greep',{sys:1,need:c=>!inJail()&&!!ld42(c.id),t:'Een greep naar de macht',x:c=>{const e=ld42(c.id),A=AR42().filter(a=>a.lt===c.id);return `${e.p.first} leidt ${A.map(a=>a.n).join(' en ')||'een gebied'} al jaren. Nu vindt ${hij46(e.p)} dat ${hij46(e.p)} de baas moet zijn. Een paar van je mensen staan al achter ${hem46(e.p)}. "Jij of ik," zegt hij.`},ch:[
 ['💶 Afkopen',c=>{const e=ld42(c.id);const A=AR42().filter(a=>a.lt===c.id);const k=Math.max(cpiK(200000),Math.round(A.reduce((s,a)=>s+Math.max(0,a.inc||0),0)*1.5));if(!canPay(k)){ambAdd46(e,10);return `Je hebt het geld er niet voor. ${Hij46(e.p)} lacht.`}payDirty(k);e.m.amb=0;loyAdd42(e,20);return `Een tas met ${fmt(k)} en een betere plek. ${e.p.first} gaat weer zitten. Voorlopig.`}],
 ['🚪 Wegsturen',c=>{const e=ld42(c.id);const A=AR42().filter(a=>a.lt===c.id);for(const a of A)drop42(a);rm42(e);for(const x of LD42())if(x.k!=='fam'&&amb46(x)>=50&&chance(.3)){rm42(x)}return `${e.p.first} vertrekt, en neemt ${A.map(a=>a.n).join(' en ')||zijn46(e.p)+' mensen'} mee. ${Hij46(e.p)} is nu je concurrent.`}],
 ['💀 Met hem afrekenen (spelregel)',c=>{const e=ld42(c.id);const A=AR42().filter(a=>a.lt===c.id);rm42(e);kill39(e.p,e.p.first);for(const a of A){a.lt=null;a.gr=clamp(a.gr-15)}for(const x of LD42()){if(x.k!=='fam'){ambAdd46(x,-20);loyAdd42(x,-5)}}return `${e.p.first} wordt nooit meer gezien. De boodschap is duidelijk: niemand neemt het van jou over.`},()=>typeof kill39==='function'],
 ['🤝 Delen: hij wordt je partner',c=>{const e=ld42(c.id);ORG().deel46={id:e.p.id,pct:.1};e.m.amb=0;loyAdd42(e,30);return `${e.p.first} krijgt voortaan elk jaar 10% van wat je gebieden overhouden. ${Hij46(e.p)} is tevreden, en gevaarlijk dichtbij.`}]]});
E('v46_rh',{sys:1,need:c=>!inJail()&&!!ld42(c.id),t:'Je rechterhand',x:c=>{const e=ld42(c.id);return (typeof tipped44==='function'&&tipped44())?`Je contact bij de politie heeft slecht nieuws: ${e.p.first}, je rechterhand, heeft afspraken met het opsporingsteam.`:`${e.p.first} gedraagt zich vreemd. Hij stelt vragen die hij niet hoeft te stellen, en is soms uren onbereikbaar.`},ch:[
 ['🚪 Hem eruit gooien',c=>{const e=ld42(c.id);ORG().rh=null;rm42(e);if(OT())OT().pts+=10;return `${e.p.first} is weg. Wat hij al verteld heeft, krijg je niet meer terug.`}],
 ['💀 Met hem afrekenen (spelregel)',c=>{const e=ld42(c.id);ORG().rh=null;rm42(e);kill39(e.p,`je rechterhand ${e.p.first}`);if(OT()){OT().pts=Math.max(0,OT().pts-20);if(OT().inf===e.p.id)OT().inf=null}return `${e.p.first} gaat nergens meer naartoe. Het team mist zijn beste getuige, en zoekt nu ook een moordenaar.`},()=>typeof kill39==='function'],
 ['🗣️ Een goed gesprek en meer geld',c=>{const e=ld42(c.id);e.m.sal=Math.round((e.m.sal||cpiK(30000))*1.5);loyAdd42(e,25);if(chance(.5)){if(OT())OT().pts+=15;return `${e.p.first} belooft beterschap. Je weet niet of hij liegt.`}return `${e.p.first} huilt bijna. Hij was bang, zegt hij. Je gelooft hem.`}]]});
EVMETA.v46_greep=['Je organisatie','🗡️'];EVMETA.v46_rh=['Je organisatie','👑'];
