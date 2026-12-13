/* ================= FASE 50: einddoelen =================
   Keuze Thijmen (13 dec): alle vier. Elk einddoel heeft een eigen prestatie en een eigen slot op je doodscherm (lint + alinea).
   S.crim.end50 = {k:'uit'|'door'|'legaal', y, ...}; S.crim.w50 = {y} (de hele wereld, geen uitgang maar een status);
   S.crim.end50f = laatste mislukte poging {k,y}.
   50.1 eruit stappen: alles opheffen of verkopen, dan vijf jaar waarin je verleden op de loer ligt (e50_vijand, e50_cold, e50_klus);
        terugvallen (weer gebieden, een organisatie of een klus) = mislukt; daarna ben je vrij (prestatie Eruit gestapt)
   50.2 je zaak doorgeven: een opvolger kiezen (luitenant, rechterhand of familie) en vier jaar klaarstomen (ORG().gr50 {id,pts}),
        dan overdragen: ORG().ret50, jij houdt 20% van de winst en de druk van het team daalt; is de opvolger je kind en je erfgenaam,
        dan speel je na je dood verder met de organisatie zoals jij hem achterliet (F8.inherit: org41, emp40, kt45, ot44)
   50.3 legaal worden: bedrijven opbouwen, geld wassen, zwart geld weg, gebieden afbouwen, niemand op je hielen → Schoon imperium
   50.4 de hele wereld: hoogste trede, 8 landen en nummer 1 op de ranglijst van kartels → Heerser van de wereld */

const EN50=()=>(S.crim&&S.crim.end50)||null;
const nm50=()=>(typeof name41==='function'?name41():'je organisatie');
const otSt50=()=>(S.crim&&S.crim.ot44&&S.crim.ot44.st>=0)?S.crim.ot44.st:-1;
const bizVal50=()=>(S.biz||[]).reduce((t,b)=>t+Math.round((b.value||0)*(b.eq==null?100:b.eq)/100),0)+(S.re||[]).reduce((t,p)=>t+Math.max(0,(p.value||0)-(p.mort||0)),0);
const lands50=()=>AR42().filter(a=>a.k==='land').length;
const rank50=()=>{if(!S.crim.org41)return 6;const me=macht45();return 1+KT().k.filter(k=>kmacht45(k)>=me).length};
function cand50(){const o=S.crim.org41||{};return LD42().filter(e=>!vast42(e)&&pAge(e.p)>=18&&(e.k==='fam'||(e.m&&e.m.r==='lt')||o.rh===e.p.id))}
function req50(k){const lv=lvl41(),ot=otSt50(),j=inJail(),w=S.crim.ww;
  if(k==='uit')return [['Een organisatie van betekenis (trede 2 of hoger)',lv>=2],[`Schoon geld: ${fmt(S.money)} van ${fmt(cpiK(5e6))}`,S.money>=cpiK(5e6)],['Geen grote inval op komst',ot<4],['Niet in de cel',!j]];
  if(k==='door'){const g=(S.crim.org41||{}).gr50,e=g&&ld42(g.id);return [['Trede 4 of hoger',lv>=3],[e?`${e.p.first} klaargestoomd: ${Math.min(100,g.pts)}%`:'Een opvolger kiezen en klaarstomen',!!e&&g.pts>=100],[e?`${e.p.first} is trouw: ${Math.round(loy42(e))}% (60% nodig)`:'Een trouwe opvolger',!!e&&loy42(e)>=60],['Geen grote inval op komst',ot<4],['Niet in de cel',!j]]}
  if(k==='legaal')return [[`Legale bedrijven en verhuurpanden: ${fmt(bizVal50())} van ${fmt(cpiK(20e6))}`,bizVal50()>=cpiK(20e6)],[`Gewassen in totaal: ${fmt(w?w.tot:0)} van ${fmt(cpiK(10e6))}`,!!w&&w.tot>=cpiK(10e6)],[`Zwart geld weg: nog ${fmt(S.crim.dirty||0)} (hooguit ${fmt(cpiK(500000))})`,(S.crim.dirty||0)<=cpiK(500000)],[`Alle gebieden afgebouwd: nog ${AR42().length}`,AR42().length===0],[`Niemand op je hielen (team ${ot>=0?'fase '+ot:'weg'}, FIOD ${w?w.v:0}%)`,ot<=1&&(!w||w.v<40)],['Niet in de cel',!j]];
  if(k==='wereld')return [['De hoogste trede',lv>=4],[`Landen: ${lands50()} van 8`,lands50()>=8],[`Nummer 1 op de ranglijst (nu nummer ${rank50()})`,rank50()===1]];return []}
const ok50=k=>req50(k).every(r=>r[1]);
const reqTxt50=k=>req50(k).map(([t,o])=>`${o?'✓':'✗'} ${t}`).join('<br>');
function sane50(){try{const E_=S.crim&&S.crim.end50;if(E_&&(E_.k==='uit'||E_.k==='legaal')){const d=S.crim.dr;if(d&&d.on&&!(d.kl>0)){d.on=false;d.run=0}if(S.crim.org&&S.crim.org.type==='bende'&&S.crim.org.turf>0&&!AR42().length)S.crim.org.turf=0}
  const o=S.crim&&S.crim.org41;if(!o)return;for(const a of AR42())if(a.lt&&!ld42(a.lt))a.lt=null;if(o.rh&&!ld42(o.rh))o.rh=null;if(o.gr50&&!ld42(o.gr50.id))o.gr50=null}catch(e){}}
function dissolve50(){const g=ORG();for(const a of AR42().slice())drop42(a);for(const e of LD42().filter(e=>e.k!=='fam'))rm42(e);const E_=S.crim.emp40;if(E_){E_.rt=[];E_.gk=[];E_.bg=[];E_.ab=[]}
  const d=S.crim.dr;if(d){d.kl=0;d.inv={};d.q={};d.on=false;d.run=0}
  if(S.crim.org&&S.crim.org.type==='bende'){S.crim.org.turf=0;S.crim.org.mem=(S.crim.org.mem||[]).filter(m=>m.fam39m)}
  if(S.str&&S.str.st==='act')S.str.st='gestopt';g.lvl=0;g.ly=year();g.rh=null;g.gr50=null;g.ret50=0;const o=S.crim.ot44;if(o&&o.st>=0){o.st=-1;o.cool=year()+60;o.pts=0}
  if(S.crim.kt45)for(const k of S.crim.kt45.k)if(k.st!=='oorlog')k.st='rust'}

// ---------- het scherm ----------
function sheetEnd50(el){sane50();const E_=EN50();
  card(el,`<h3>🏁 Hoe eindigt jouw verhaal?</h3><span class="muted">Vier manieren om je leven in de misdaad af te sluiten. Elk einddoel geeft een eigen prestatie en een eigen slot op je grafsteen.</span>${E_?`<p><b>${E_.k==='uit'?(E_.done?'🚪 Je bent eruit gestapt en vrij.':`🚪 Je bent eruit gestapt. Nog ${Math.max(0,E_.until-year())} jaar ligt je verleden op de loer.`):E_.k==='door'?`👑 ${he(nm50())} is doorgegeven aan ${he(E_.n)}.${ORG().ret50?'':' Je bent teruggekomen.'}`:'🏢 Je imperium is helemaal legaal.'}</b></p>`:''}${S.crim.w50?'<p><b>🌍 Je bent de machtigste crimineel ter wereld geweest.</b></p>':''}`);
  const busy=!!E_&&E_.k!=='door';
  // eruit stappen
  const s1=sec(el,'🚪 Eruit stappen');card(s1,`<span class="muted">Stop met alles en leef van je schone geld. Vijf jaar lang kan je verleden je nog inhalen: een oude vijand, een oude zaak, iemand die nog één klus wil. Val je terug, dan is het mislukt.</span><p class="muted" style="margin-top:8px">${reqTxt50('uit')}</p>`);
  row(s1,{ic:'🚪',t:'Eruit stappen',s:ok50('uit')?'Je organisatie verkopen of opheffen, en weg':'Nog niet alles op orde',dis:busy||!!(E_&&E_.k==='door'&&ORG().ret50)||!ok50('uit'),dots:true,on:quit50});
  // doorgeven
  const s2=sec(el,'👑 Je zaak doorgeven');const g=ORG().gr50,ge=g&&ld42(g.id);
  card(s2,`<span class="muted">Kies een opvolger en stoom die vier jaar klaar. Daarna draag je over: jij houdt 20% van de winst en de politie richt zich op de nieuwe baas. Is je opvolger je kind, dan speel je na je dood verder met de zaak.</span><p class="muted" style="margin-top:8px">${reqTxt50('door')}</p>`);
  if(!(E_&&E_.k==='door')){row(s2,{ic:'🎯',t:ge?`Opvolger: ${ge.p.first} ${ge.p.last}`:'Een opvolger kiezen',s:ge?`Klaargestoomd ${Math.min(100,g.pts)}% · tik om iemand anders te kiezen`:'Een luitenant, je rechterhand of iemand uit je familie',dis:busy||inJail(),dots:true,on:pick50});
    if(ge){const k=cpiK(250000*(lvl41()+1));row(s2,{ic:'📚',t:'Klaarstomen',s:S.acts.gr50?'Dit jaar al gedaan':`${fmt(k)} · +25% · ${ge.p.first} leert hoe jij het doet`,dis:busy||inJail()||!!S.acts.gr50||g.pts>=100||!canPay(k),dots:true,on:()=>doAct('Klaarstomen',()=>{payDirty(k);S.acts.gr50=1;g.pts=Math.min(100,g.pts+25);loyAdd42(ge,5);if(typeof ambAdd46==='function')ambAdd46(ge,-10);return g.pts>=100?`${ge.p.first} is klaar. Het enige wat nog moet, is de sleutels overdragen.`:`Een jaar lang neem je ${ge.p.first} overal mee naartoe. ${ge.p.first} kijkt, luistert en onthoudt alles.`},true,'📚')});
      row(s2,{ic:'👑',t:'Overdragen',s:ok50('door')?`${nm50()} gaat naar ${ge.p.first}`:'Nog niet alles op orde',dis:busy||!ok50('door'),dots:true,on:()=>hand50(ge)})}}
  else if(!ORG().ret50)empty(s2,'Je hebt de zaak weer zelf in handen.');
  // legaal
  const s3=sec(el,'🏢 Legaal worden');card(s3,`<span class="muted">Bouw je imperium in jaren om tot echte bedrijven: koop of begin bedrijven, was je geld, bouw je gebieden af en zorg dat niemand je meer zoekt.</span><p class="muted" style="margin-top:8px">${reqTxt50('legaal')}</p>`);
  for(const a of AR42())row(s3,{ic:a.em||'📍',t:`${a.n} afbouwen`,s:'Je mensen krijgen een vertrekpremie · het gebied is weg',dis:busy||inJail(),dots:true,on:()=>ask(`${a.n} afbouwen?`,'Je mensen daar gaan weg met een premie. Er komt geen geld meer uit.','Afbouwen',()=>doAct('Afbouwen',()=>{const k=cpiK(50000)*(LD42().filter(e=>e.m&&e.m.ar===a.id).length+1);payDirty(Math.min(k,Math.max(0,S.crim.dirty||0)));for(const e of LD42().filter(e=>e.m&&e.m.ar===a.id&&e.k!=='fam'))rm42(e);drop42(a);return `${a.n} is afgebouwd. Je mensen daar gaan hun eigen weg.`},true,'📉'))});
  row(s3,{ic:'🏢',t:'Helemaal legaal',s:ok50('legaal')?'De laatste stap: je bent een gewone zakenman':'Nog niet alles op orde',dis:busy||!!(E_&&E_.k==='door'&&ORG().ret50)||!ok50('legaal'),dots:true,on:legal50});
  // de wereld
  const s4=sec(el,'🌍 De hele wereld');card(s4,`<span class="muted">Word groter dan elk kartel. Geen uitgang, maar een plek in de geschiedenis.</span><p class="muted" style="margin-top:8px">${reqTxt50('wereld')}</p>`);
  row(s4,{ic:'🌍',t:S.crim.w50?`Gehaald in ${S.crim.w50.y}`:'Nummer 1 van de wereld',s:S.crim.w50?'Niemand was ooit groter':'Gaat vanzelf zodra alles klopt',dis:true,on:()=>{}})}
function pick50(){const C=cand50();if(!C.length){toast('Je hebt geen luitenant, rechterhand of familielid in de zaak');return}
  modal({title:'Wie volgt je op?',em:'🎯',cat:'Je zaak doorgeven',choices:opts(C.slice(0,8).map(e=>({t:`${e.p.first} ${e.p.last} · ${e.k==='fam'?'familie':ORG().rh===e.p.id?'rechterhand':'luitenant'} · trouw ${Math.round(loy42(e))}%`,on:()=>{closeModal();const o=ORG();o.gr50={id:e.p.id,pts:o.gr50&&o.gr50.id===e.p.id?o.gr50.pts:0};toast(`${e.p.first} wordt je opvolger`);refreshSheet()}})).concat([{t:'Toch niet',on:closeModal}]))})}
function quit50(){const C=cand50(),om=Math.round((((S.crim.org41||{}).rk43||{}).om||ORG().om||0)*.5);
  modal({title:'Eruit stappen',em:'🚪',cat:nm50(),text:'Wat gebeurt er met je organisatie?',choices:opts([
    ...(C.length&&om>0?[{t:`💼 Verkopen aan ${C[0].p.first} · ${fmt(om)} zwart`,on:()=>{closeModal();go50(`Je verkoopt ${nm50()} aan ${C[0].p.first} voor ${fmt(om)}.`,om)}}]:[]),
    {t:'🔥 Alles opheffen',on:()=>{closeModal();go50(`Je heft ${nm50()} op. Iedereen krijgt een envelop en een afscheid.`,0)}},{t:'Toch niet',on:closeModal}])})
  function go50(t,cashIn){doAct('Eruit',()=>{if(cashIn)dirtyIn(cashIn,1);dissolve50();S.crim.end50={k:'uit',y:year(),until:year()+5,lvl:lvl41()};hap(10);MS(`Stapte uit de misdaad`,2);return `${t} Vanaf vandaag ben je een gewone burger met veel geld. Vijf jaar lang moet je oppassen.`},true,'🚪')}}
function hand50(e){ask(`${nm50()} overdragen?`,`${e.p.first} wordt de baas. Jij krijgt elk jaar 20% van de winst. Kom je terug, dan krijg je alles weer, maar dan is het geen overdracht meer.`,'Overdragen',()=>doAct('Overdragen',()=>{const o=ORG();S.crim.end50={k:'door',y:year(),to:e.p.id,n:`${e.p.first} ${e.p.last}`,fam:e.k==='fam'};o.ret50=1;o.gr50=null;
  if(e.k==='fam'&&typeof succSet39==='function')succSet39(e.p.id,true);else o.rh=e.p.id;const t=S.crim.ot44;if(t&&t.st>=0)t.pts=Math.round(t.pts*.3);hap(12);MS(`Gaf ${nm50()} door aan ${e.p.first}`,2);
  return `Op een rustige avond geef je ${e.p.first} de sleutels, de telefoons en het boekje met namen. "Het is nu van jou." Jij doet een stap terug.`},true,'👑'))}
function legal50(){ask('Helemaal legaal?','Je laatste banden met de misdaad gaan eraf. Daarna ben je gewoon een rijke ondernemer.','Legaal worden',()=>doAct('Legaal',()=>{dissolve50();S.crim.dirty=0;if(S.crim.ww)S.crim.ww.v=0;S.crim.end50={k:'legaal',y:year(),biz:bizVal50()};hap(12);MS(`Bouwde ${nm50()} om tot een schoon bedrijvenimperium`,2);
  return `Op papier, en nu ook echt, ben je een zakenman. De kranten noemen je een selfmade ondernemer. Alleen jij weet hoe het begon.`},true,'🏢'))}
sheetOrg41=(f=>function(el){sane50();const r=f.apply(this,arguments);try{const h=[...el.querySelectorAll('.shead')].find(x=>x.textContent==='Meer');if(!h)return r;const E_=EN50();
  row(h.parentNode,{ic:'🏁',t:'Einddoelen',s:E_?(E_.k==='uit'?'Je bent eruit gestapt':E_.k==='door'?(ORG().ret50?`${E_.n} leidt de zaak`:'Je bent teruggekomen'):'Je bent legaal'):'Eruit stappen, doorgeven, legaal worden of de hele wereld',on:()=>openSheet('Einddoelen',sheetEnd50,true)})}catch(e){}return r})(sheetOrg41);
druk44=(f=>function(){const v=f.apply(this,arguments);try{if(S.crim.org41&&S.crim.org41.ret50)return Math.round(v*.3)}catch(e){}return v})(druk44);

// ---------- het verleden ligt op de loer ----------
const uitOn50=()=>{const E_=EN50();return !!E_&&E_.k==='uit'&&!E_.done&&!inJail()};
E('e50_vijand',{sys:1,need:uitOn50,t:'Een oude vijand',x:()=>`${pick(['Een man die je twintig jaar geleden uit een wijk joeg','De broer van iemand die je ooit liet omleggen','Een oude concurrent die alles verloor door jou'])} heeft je gevonden. Je bent eruit, maar hij niet. Hij wil wraak, of geld.`,ch:[
  ['💰 Afkopen',()=>{const k=cpiK(ri(3,15)*100000);cash(-Math.min(Math.max(0,S.money),k));return `Je betaalt ${fmt(k)}. Hij neemt het aan en verdwijnt. Voor nu.`}],
  ['🛡️ Je beveiliging laten werken',()=>{const b=typeof bev48==='function'?bev48():0;if(chance(.12*(1-b))){die('een oude vendetta');return 'Het verleden haalde je in.'}if(chance(.4*(1-b))){S.st.health=clamp(S.st.health-ri(15,30));return 'Je wordt geraakt, maar je overleeft. Je lijfwachten brengen je weg.'}return `${b>.3?'Je lijfwachten zien hem aankomen.':'Je ziet hem net op tijd.'} Hij komt niet meer terug.`}],
  ['✈️ Een tijd verdwijnen',()=>{cash(-Math.min(Math.max(0,S.money),cpiK(300000)));hap(-5);return 'Je zit een jaar in een huis aan zee, ver weg. Als je terugkomt, is hij je vergeten.'}]]});
E('e50_cold',{sys:1,need:uitOn50,t:'Een oude zaak',x:()=>`De politie heropent een oude zaak: ${pick(['een verdwenen lading in de haven','een schietpartij van jaren geleden','een witwasconstructie met een vastgoedbedrijf'])}. Een rechercheur belt aan met vragen.`,ch:[
  ['⚖️ De beste advocaat',()=>{cash(-Math.min(Math.max(0,S.money),cpiK(400000)));if(chance(.8))return 'Je advocaat haalt het dossier uit elkaar. De zaak wordt geseponeerd.';const m=ri(24,60);EN50().until+=Math.ceil(m/12);jail(m,'een oude zaak');return 'Zelfs de beste advocaat kan dit niet tegenhouden. Je gaat vast voor iets van jaren geleden.'}],
  ['🤐 Niets zeggen',()=>{if(chance(.55))return 'Je zegt niets. Zonder jou hebben ze te weinig bewijs.';const m=ri(36,96);EN50().until+=Math.ceil(m/12);jail(m,'een oude zaak');return 'Een oude bekende praat wel. Je gaat vast.'}]]});
E('e50_klus',{sys:1,need:uitOn50,t:'Nog één klus',x:()=>`Een oude maat staat voor de deur. "Nog één klus, de laatste. Je bent de enige die het kan." Hij noemt een bedrag waar je even stil van wordt.`,ch:[
  ['🙅 Nee, ik ben eruit',()=>{hap(3);return 'Je doet de deur dicht. Het voelt goed.'}],
  ['💼 Nog één keer',()=>{const x=cpiK(ri(5,20)*100000);dirtyIn(x,1);S.crim.end50f={k:'uit',y:year()};S.crim.end50=null;return `${fmt(x)} zwart geld. Maar wie één keer terugkomt, is er weer in. Eruit stappen is mislukt.`}]]});
EVMETA.e50_vijand=['Je verleden','🔪'];EVMETA.e50_cold=['Je verleden','🗂️'];EVMETA.e50_klus=['Je verleden','💼'];

// ---------- de jaarhaak ----------
F8.year.push(()=>{try{if(!S.alive||!S.crim)return;sane50();const E_=EN50();
  if(E_&&(E_.k==='uit'||E_.k==='legaal')&&!inJail()){const back=AR42().length>0||lvl41()>0||(S.crim.dr&&S.crim.dr.kl>0);if(back){S.crim.end50f={k:E_.k,y:year()};S.crim.end50=null;L(`Je kon het niet laten. ${E_.k==='uit'?'Eruit stappen':'Legaal worden'} is mislukt: je bent er weer in.`,'bad');return}}
  if(E_&&E_.k==='uit'&&!E_.done&&!inJail()){if(year()>=E_.until){E_.done=year();hap(20);MS('Is echt vrij: het verleden is voorbij',2);L(`🚪 Vijf jaar zonder misdaad. Niemand zoekt je nog. Je bent vrij.`,'good big');return}
    if(!Q.some(q=>/^e50_/.test(q.id))&&chance(.4))Q.push({id:pick(['e50_vijand','e50_cold','e50_klus','e50_cold','e50_vijand'])})}
  if(E_&&E_.k==='door'){const o=S.crim.org41;if(o&&o.ret50){const r=o.rk43;if(r&&r.net>0){const cut=Math.min(Math.max(0,S.crim.dirty||0),Math.round(r.net*.8));S.crim.dirty=Math.round((S.crim.dirty||0)-cut);L(`👑 ${E_.n} leidt ${nm50()}. Jouw deel dit jaar: ${fmt(Math.round(r.net-cut))}.`,'sys')}
    if(chance(.05)){o.ret50=0;L(`🚔 ${E_.n} wordt opgepakt. Je moet terugkomen om ${nm50()} te redden.`,'bad')}}}
  if(!S.crim.w50&&S.crim.org41&&ok50('wereld')){S.crim.w50={y:year()};hap(15);S.fame=clamp((S.fame||0)+10);MS('Werd de machtigste crimineel ter wereld',2);L(`🌍 Geen kartel is nog groter dan ${nm50()}. Je bent de machtigste crimineel ter wereld.`,'good big')}}catch(e){console.warn(e)}});

// ---------- je zaak gaat mee naar je opvolger (reserve: meestal doet extra42 dit al) ----------
F8.inherit.push((old,n,ch,age)=>{const oc=old.crim;if(!oc||!oc.org41||!ch||!n.crim)return;const E_=oc.end50,F=oc.fam39;if(!((E_&&E_.k==='door'&&E_.to===ch.id)||(F&&F.succ===ch.id)))return;
  n.crim.dyn50={from:old.p.first,y:year()};if(n.crim.org41){n.crim.org41.ret50=0;n.crim.org41.gr50=null;n.crim.end50=null;return} // extra42 nam alles al mee
  const J=o=>o?JSON.parse(JSON.stringify(o)):o;const g=J(oc.org41);g.ret50=0;g.gr50=null;if(g.rh===ch.id)g.rh=null;if(g.ext)delete g.ext[ch.id];g.ly=year();n.crim.org41=g;
  if(oc.emp40)n.crim.emp40=J(oc.emp40);if(oc.kt45)n.crim.kt45=J(oc.kt45);if(oc.ot44){const t=J(oc.ot44);if(t.st>=0)t.pts=Math.round((t.pts||0)*.5);n.crim.ot44=t}
  n.crim.dyn50={from:old.p.first,y:year()};n.log=n.log||[];n.log.push({a:age,y:year(),t:`${g.em||'🦈'} ${g.n||'De organisatie'} is nu van jou, zoals ${old.p.first} hem achterliet: ${(g.ar||[]).length} gebieden en alles wat erbij hoort.`,c:'big'})});

// ---------- prestaties en je grafsteen ----------
ACH.push(['eruit','Eruit gestapt','Stap uit de misdaad en blijf vijf jaar vrij'],['dynastie','Dynastie','Geef je organisatie door aan een opvolger'],['legaal50','Schoon imperium','Bouw je organisatie om tot een legaal bedrijvenimperium'],['wereld50','Heerser van de wereld','Word groter dan elk kartel, in 8 landen']);
F8.ach.push(add=>{const E_=S.crim&&S.crim.end50;if(E_&&E_.k==='uit'&&E_.done)add('eruit');if(E_&&E_.k==='door')add('dynastie');if(E_&&E_.k==='legaal')add('legaal50');if(S.crim&&S.crim.w50)add('wereld50')});
RIB.push(['Eruit gestapt','🚪','Stap uit de misdaad en blijf vrij'],['Dynastie','👑','Geef je organisatie door'],['Schoon imperium','🏢','Word helemaal legaal'],['Wereldheerser','🌍','Word de machtigste crimineel ter wereld']);
epithet=(f=>function(){const r=f.apply(this,arguments);try{if(r==='Opgegeven')return r;const E_=S.crim&&S.crim.end50;if(S.crim&&S.crim.w50&&!(E_&&E_.k==='legaal'))return 'Wereldheerser';if(E_&&E_.k==='uit'&&E_.done)return 'Eruit gestapt';if(E_&&E_.k==='door')return 'Dynastie';if(E_&&E_.k==='legaal')return 'Schoon imperium'}catch(e){}return r})(epithet);
story=(f=>function(){const a=f.apply(this,arguments);try{const E_=S.crim&&S.crim.end50,nm=S.p.first,n=S.crim.org41&&S.crim.org41.n||'de organisatie';const t=[];
  if(S.crim.w50)t.push(`In ${S.crim.w50.y} was ${n} groter dan elk kartel ter wereld, en ${nm} de machtigste crimineel die er was.`);
  if(E_&&E_.k==='uit')t.push(E_.done?`In ${E_.y} stapte ${nm} uit de misdaad. Het verleden kwam nog een paar keer aankloppen, maar ${nm} hield de deur dicht en leefde daarna als vrij mens.`:`In ${E_.y} probeerde ${nm} uit de misdaad te stappen, maar het verleden was nog niet klaar met ${S.p.g==='v'?'haar':'hem'}.`);
  if(E_&&E_.k==='door')t.push(`In ${E_.y} gaf ${nm} ${n} door aan ${E_.n}. De zaak ging verder, de naam bleef.`);
  if(E_&&E_.k==='legaal')t.push(`${nm} bouwde ${n} in jaren om tot een schoon bedrijvenimperium. De kranten noemden het een succesverhaal.`);
  if(S.crim.dyn50)t.push(`${nm} nam ${n} over van ${S.crim.dyn50.from}.`);
  if(t.length&&Array.isArray(a))a.splice(Math.min(1,a.length),0,t.join(' '))}catch(e){}return a})(story);

loadLife=(f=>function(){const r=f.apply(this,arguments);try{if(S&&S.crim)sane50()}catch(e){}return r})(loadLife);
