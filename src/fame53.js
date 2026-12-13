/* ================= FASE 53: beroemd 2.0 (verbeterplan 8, gemiddeld zwaar) =================
   Uit de test: een acteur bleef 13 jaar figurant, een ander werd ineens ster; weinig keuze, veel geluk.
   Bovenop fase 14 (projecten, manager, prijzen):
   - toptreden per beroep (FTOP53): acteur → Hollywoodster → Filmlegende, muzikant → Stadionact → Muzieklegende, model → Supermodel →
     Mode-icoon, presentator → Eigen talkshow → Tv-legende, schrijver → Bekroond auteur → Wereldauteur; S.job.top53, titel/salaris omwikkeld
   - eisen (req53): bekendheid, gedane projecten (P14().hist), prijzen (S.flags.prijs14), grote projecten (S.big53), imago, jaren
   - de doorbraak als moment (f53_door) zodra je aan de eisen voldoet
   - het grote project per beroep (BIG53): Hollywood-auditie, wereldtournee, Fashion Week Parijs, je boek verfilmd, een eigen talkshow
   - imago S.img53 (0–100): interviews, een goed doel, schandalen (f53_schandaal); laag imago = minder kans, hoog = reclamedeals
   - een rivaal in je vak S.rv53 {n,fame,rel} (f53_rivaal): samenwerken, publieke ruzie, negeren
   - een topagent (vanaf bekendheid 60): betere kansen, 20% van je projecten
   - einddoel: de hoogste trede (S.leg53, prestatie leg53, alinea) */

const FTOP53={acteur:['Hollywoodster','Filmlegende'],muzikant:['Stadionact','Muzieklegende'],model:['Supermodel','Mode-icoon'],presentator:['Eigen talkshow','Tv-legende'],schrijver:['Bekroond auteur','Wereldauteur']};
const BIG53={acteur:['🎬','Auditie in Hollywood','Een rol in een grote Amerikaanse film'],muzikant:['🏟️','Een wereldtournee','Stadions op vijf continenten'],model:['🗼','Fashion Week in Parijs','De grote shows'],
  presentator:['🛋️','Een eigen talkshow pitchen','Elke avond op prime time'],schrijver:['🎞️','Je boek laten verfilmen','Een filmstudio wil de rechten']};
const fj53=()=>!!(S&&S.job&&FTOP53[S.job.id]);
const top53=()=>(S.job&&S.job.top53)||0;
const IMG=()=>{if(typeof S.img53!=='number')S.img53=60;return S.img53};
const imgAdd53=d=>{S.img53=clamp(IMG()+d)};
const prijs53=()=>(S.flags&&S.flags.prijs14)||0;
const big53=()=>S.big53||0;
const projN53=()=>{try{return P14().hist.length}catch(e){return 0}};
const atTop53=()=>S.job&&S.job.lvl>=JOB(S.job.id).lad.length-1;

jobTitle=(f=>function(){const t=f.apply(this,arguments);try{if(fj53()&&top53()>0)return FTOP53[S.job.id][top53()-1]}catch(e){}return t})(jobTitle);
salary=(f=>function(){const s=f.apply(this,arguments);try{if(fj53()&&top53()>0)return s*[1,2,3.5][top53()]}catch(e){}return s})(salary);
lvlTxt52=(f=>function(){try{if(fj53())return `${S.job.lvl+top53()+1} van ${JOB(S.job.id).lad.length+2}`}catch(e){}return f.apply(this,arguments)})(lvlTxt52);

function next53(){if(!fj53()||!atTop53()||top53()>=2)return null;return {title:FTOP53[S.job.id][top53()],k:top53()}}
function req53(){const n=next53();if(!n)return [];const k=n.k;const F=[75,92][k],Pn=[12,30][k],Pr=[1,3][k],B=[2,5][k],Y=[3,4][k],I=[45,55][k];const B0=BIG53[S.job.id];
  return [[`Bekendheid ${F} (nu ${Math.round(S.fame||0)})`,(S.fame||0)>=F],[`${Pn} projecten gedaan (nu ${projN53()})`,projN53()>=Pn],[`${Pr} grote prijs${Pr>1?'zen':''} gewonnen (nu ${prijs53()})`,prijs53()>=Pr],
    [`${B}× ${B0[1].toLowerCase()} (nu ${big53()})`,big53()>=B],[`${Y} jaar op je huidige plek (nu ${S.job.lyrs||0})`,(S.job.lyrs||0)>=Y],[`Imago ${I}% (nu ${Math.round(IMG())}%)`,IMG()>=I]]}
const ok53=()=>{const r=req53();return r.length&&r.every(x=>x[1])};
function up53(){S.job.top53=top53()+1;S.job.lyrs=0;S.job.mult=1;S.fame=clamp((S.fame||0)+5);hap(12);MS(`Werd ${jobTitle().toLowerCase()}`,3);L(`🌟 Je bent nu ${jobTitle().toLowerCase()}.`,'good big');
  if(top53()>=2){S.leg53={t:jobTitle(),y:year()};MS(`Werd een legende: ${jobTitle()}`,3)}}
const DOOR53={acteur:['Je telefoon gaat om drie uur \'s nachts. Een regisseur uit Los Angeles: "We want you."','De Academy noemt je naam in één adem met de grootsten.'],muzikant:['Een promotor biedt je een tour langs de grootste stadions aan.','Een miljard streams. Je naam staat op elke festivalposter bovenaan.'],
  model:['Elk groot modehuis wil jou voor de nieuwe campagne.','Je gezicht staat op de cover van elke Vogue ter wereld, tegelijk.'],presentator:['Een zender biedt je je eigen talkshow aan, vijf avonden per week.','Je programma is een instituut. Iedereen kijkt.'],schrijver:['Een internationale prijs, en vertalingen in veertig talen.','Je boeken staan op elke leeslijst ter wereld.']};
E('f53_door',{sys:1,need:()=>fj53()&&!!next53()&&!inJail(),t:'De doorbraak',x:()=>`${DOOR53[S.job.id][top53()]} Word je ${next53().title.toLowerCase()}?`,ch:[
 ['🌟 Ja, ervoor gaan',()=>{const t=next53().title;up53();return `Je bent ${t.toLowerCase()}. Niets wordt meer zoals het was.`}],
 ['🏡 Nog even niet',()=>{S.job.d53=year();hap(2);return 'Je houdt het nog even klein. De kans komt terug, als je bekend blijft.'}]]});

// ---------- het grote project ----------
function doBig53(){const [e,t]=BIG53[S.job.id];const cost=cpiK([0,0,250000,0,0][0]);doAct(t,()=>{S.acts.big53=1;S.y53=year();const q=clamp(Math.round((S.fame||0)*.5+IMG()*.2+(S.sk.kunst||0)*.2+ri(-15,25)+(P14().mgr?6:0)+(S.agt53?10:0)));
  if(q>=55){S.big53=big53()+1;const pay=cpiK(Math.round(q*q*60));cash(pay);S.fame=clamp((S.fame||0)+(q>=80?8:4));hap(8);P14().hist.push([year(),`${t} (${q>=80?'een triomf':'een succes'})`]);
    if(S.job.id==='muzikant'){S.st.health=clamp(S.st.health-4)}if(q>=93&&typeof fmFree==='function'&&fmFree()){fmTake();Q.push({id:'f14_prijs',c:{k:{acteur:'film',muzikant:'muziek',model:'mode',presentator:'tv',schrijver:'boek'}[S.job.id],t}})}
    return `${t}: ${q>=80?'een triomf':'een succes'}! Je verdient ${fmt(pay)} en de hele wereld kent je naam beter.`}
  S.fame=clamp((S.fame||0)-3);imgAdd53(-4);hap(-8);return `${t}: het valt tegen. De recensies zijn wreed. Volgend jaar opnieuw?`},true,e)}

// ---------- imago, schandalen en de rivaal ----------
E('f53_schandaal',{sys:1,need:()=>fj53()&&(S.fame||0)>=25&&!inJail(),t:'Een schandaal',x:()=>pick(['Er duikt een filmpje op van jou, dronken op een terras, scheldend tegen een ober.','Een oude tweet van jou gaat rond. Hij is niet goed oud geworden.','Een roddelblad schrijft dat je je personeel slecht behandelt.','Een foto van jou met iemand die niet je partner is staat op elke voorpagina.']),ch:[
 ['🙏 Sorry zeggen',()=>{imgAdd53(chance(.65)?-3:-10);return 'Je excuses klinken gemeend. De meeste mensen geven je nog een kans.'}],
 ['🙅 Alles ontkennen',()=>{if(chance(.4)){imgAdd53(2);return 'Het verhaal waait over. Niemand kan het bewijzen.'}imgAdd53(-18);S.fame=clamp((S.fame||0)+2);return 'Er komt nog meer bewijs boven. Nu ben je ook nog een leugenaar.'}],
 ['😂 Er een grap over maken',()=>{if(chance(.5)){imgAdd53(5);S.fame=clamp((S.fame||0)+3);return 'Je grap gaat viraal. Zelfs je critici moeten lachen.'}imgAdd53(-14);return 'Niemand vindt het grappig.'}]]});
function rival53(){if(!S.rv53||S.rv53.job!==S.job.id){const g=chance(.5)?'m':'v';S.rv53={job:S.job.id,n:pick(g==='m'?['Dex Montana','Luca Reyes','Sem Valentijn','Jayden Cole','Milo Hart']:['Lana Moreau','Yara Bloom','Kiki Starling','Nova Laurent','Bo Vermeer']),g,fame:clamp((S.fame||0)+ri(-5,15)),rel:30}}return S.rv53}
E('f53_rivaal',{sys:1,need:()=>fj53()&&(S.fame||0)>=20&&!inJail(),t:'Je rivaal',x:()=>{const r=rival53();return `${r.n} (bekendheid ${Math.round(r.fame)}) ${pick(['zegt in een interview dat jij "overschat" bent.','krijgt de rol, de cover of de prijs waar jij ook op hoopte.','post een filmpje waarin '+(r.g==='v'?'ze':'hij')+' jou nadoet.'])}`},ch:[
 ['🤝 Voorstellen om samen te werken',()=>{const r=rival53();if(chance(.5+r.rel/200)){r.rel=clamp(r.rel+30);S.fame=clamp((S.fame||0)+5);imgAdd53(4);P14().hist.push([year(),`Samen met ${r.n}`]);return `${r.n} zegt ja. Jullie samenwerking is het gesprek van de dag.`}r.rel=clamp(r.rel-10);return `${r.n} lacht je uit. Online.`}],
 ['🔥 Terugslaan, publiekelijk',()=>{const r=rival53();S.fame=clamp((S.fame||0)+4);imgAdd53(-6);r.rel=clamp(r.rel-25);if(chance(.5)){r.fame=clamp(r.fame-5);return 'Je antwoord is scherper dan het hunne. Het publiek kiest jouw kant.'}return 'Het wordt een moddergevecht. Iedereen kijkt, niemand wint.'}],
 ['🧘 Negeren',()=>{imgAdd53(3);return 'Je reageert nergens op. Dat staat je goed.'}]]});
Object.assign(EVMETA,{f53_door:['Roem','🌟'],f53_schandaal:['Roem','📰'],f53_rivaal:['Roem','😤']});

// ---------- scherm ----------
function sheetLad53(el){const j=JOB(S.job.id),all=j.lad.concat(FTOP53[S.job.id]),cur=S.job.lvl+top53();
  card(el,`<h3>🌟 Je weg naar de top</h3><span class="muted">De gewone treden haal je met succesvolle projecten (een hit, een goede rol). Daarboven moet je echt een ster zijn: bekend, veel gedaan, prijzen gewonnen, ${BIG53[S.job.id][1].toLowerCase()} achter de rug en een goed imago.</span>`);
  const s=sec(el,'De ladder');all.forEach((t,i)=>row(s,{ic:i<cur?'✅':i===cur?'📍':i===all.length-1?'🏆':'🔒',t,s:i===cur?'Hier sta je nu':i<cur?'Gehaald':i>=j.lad.length?'Toptrede':'',dis:i>cur}));
  const n=next53();if(n){const s2=sec(el,`Eisen voor ${n.title.toLowerCase()}`);for(const [t,o] of req53())row(s2,{ic:o?'✓':'✗',t,dis:!o})}
  else if(!atTop53()){const s2=sec(el,'Volgende stap');empty(s2,'Doe projecten. Een groot succes geeft promotie.')}else empty(el,'🏆 Je bent een legende.')}
f14Rows=(f=>function(el){const r=f.apply(this,arguments);try{if(!fj53()||inJail())return r;const s=sec(el,'Je ster');const n=next53();
  row(s,{ic:'🌟',t:'Je weg naar de top',s:n?`Volgende: ${n.title} · ${req53().filter(x=>x[1]).length} van ${req53().length} eisen`:atTop53()?'🏆 Je bent een legende':`Nu ${jobTitle()}`,on:()=>openSheet('Je weg naar de top',sheetLad53,true)});
  const B=BIG53[S.job.id];const canBig=(S.fame||0)>=55&&S.job.lvl>=Math.max(1,JOB(S.job.id).lad.length-2);
  row(s,{ic:B[0],t:B[1],s:!canBig?'Vanaf bekendheid 55 en een hogere trede':S.y53&&year()-S.y53<2?'Eens per twee jaar':`${B[2]} · kans hangt af van bekendheid, imago en talent`,dis:!canBig||(S.y53&&year()-S.y53<2),dots:true,on:doBig53});
  row(s,{ic:'🪞',t:`Je imago · ${Math.round(IMG())}%`,s:IMG()>=70?'Geliefd':IMG()>=45?'Wisselend':'Slecht: minder kansen'});
  row(s,{ic:'🎙️',t:'Een groot interview geven',s:'Kan je imago helpen, of juist niet',dis:!!S.acts.iv53,on:()=>doAct('Interview',()=>{S.acts.iv53=1;const g=chance(.55+(S.sk.sociaal||0)/300);imgAdd53(g?5:-6);S.fame=clamp((S.fame||0)+1);return g?'Open, grappig en eerlijk. Het interview wordt veel gedeeld.':'Je zegt iets ongelukkigs. De kop is niet wat je hoopte.'},true,'🎙️')});
  row(s,{ic:'❤️',t:'Je naam aan een goed doel verbinden',s:`${fmt(cpiK(25000))} · imago +5`,dis:!!S.acts.gd53||S.money<cpiK(25000),on:()=>doAct('Goed doel',()=>{S.acts.gd53=1;cash(-cpiK(25000));imgAdd53(5);S.karma=clamp((S.karma||50)+3);return 'Je bent het gezicht van een campagne. De foto\'s met de kinderen zijn echt.'},true,'❤️')});
  if((S.fame||0)>=60)row(s,{ic:'🕴️',t:S.agt53?'Je topagent':'Een topagent nemen',s:S.agt53?'Krijgt 20% van je projecten · tik om op te zeggen':'Betere kansen en grote projecten, voor 20%',dots:true,on:()=>{S.agt53=S.agt53?0:1;toast(S.agt53?'Je hebt een topagent':'Je topagent vertrekt');refreshSheet()}});
  if((S.fame||0)>=20){const rv=rival53();row(s,{ic:'😤',t:`Je rivaal: ${rv.n}`,s:`Bekendheid ${Math.round(rv.fame)} · jullie band ${Math.round(rv.rel)}%`})}
}catch(e){console.warn(e)}return r})(f14Rows);
// topagent: 20% van projectinkomsten, betere kans via mgrB
hit=(f=>function(q,k,t,fee){if(S.agt53&&fee>0)fee=Math.round(fee*.8);const b=(S.agt53?6:0)+Math.round((IMG()-55)/6);return f.call(this,clamp(q+b),k,t,fee)})(hit);

// ---------- de jaarhaak ----------
F8.year.push(()=>{try{if(!S.alive||inJail()||!fj53())return;IMG();S.img53=clamp(S.img53+(55-S.img53)*.2);
  const r=(S.fame||0)>=20?rival53():null;if(r)r.fame=clamp(r.fame+ri(-3,4));
  {const T=typeof FAMEJ!=='undefined'&&FAMEJ[S.job.id];const j=JOB(S.job.id);if(T&&!atTop53()&&(S.job.lyrs||0)>=2&&(S.fame||0)>=(T[S.job.lvl+1]||999)&&chance(.5)){promote();L(`🌟 Door je bekendheid ben je nu ${jobTitle().toLowerCase()}.`,'good');return}}
  if(next53()&&ok53()&&(!S.job.d53||year()-S.job.d53>=2)&&chance(.65)&&!Q.some(q=>q.id==='f53_door')){Q.push({id:'f53_door'});return}
  if((S.fame||0)>=30&&chance(.10+(S.fame||0)/600)&&!Q.some(q=>q.id==='f53_schandaal')){Q.push({id:'f53_schandaal'});return}
  if(r&&chance(.15)&&!Q.some(q=>q.id==='f53_rivaal'))Q.push({id:'f53_rivaal'});
  if(S.agt53&&S.job)cash(0)}catch(e){console.warn(e)}});

// ---------- einddoel ----------
ACH.push(['leg53','Legende','Bereik de hoogste trede als acteur, muzikant, model, presentator of schrijver']);
F8.ach.push(add=>{if(S.leg53)add('leg53')});
story=(f=>function(){const a=f.apply(this,arguments);try{if(S.leg53&&Array.isArray(a))a.splice(Math.min(1,a.length),0,`In ${S.leg53.y} werd ${S.p.first} ${S.leg53.t.toLowerCase()}: een naam die iedereen kent.${prijs53()?` ${S.p.g==='v'?'Ze':'Hij'} won ${prijs53()} grote prijs${prijs53()>1?'zen':''}.`:''}`)}catch(e){}return a})(story);
