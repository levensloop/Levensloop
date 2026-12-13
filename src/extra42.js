/* ================= HERSTELD 13 dec: werk van 10 en 11 dec dat alleen in de gebouwde app stond =================
   Door een andere sessie direct in index.html gezet (fase 42.6 veel personeel, de Kartelbaas met politieke vrienden, compounds,
   eigen leger, vloot, uitlevering en strijd met de staat, opslag in IndexedDB, verder als opvolger, vrienden bij een arrestatie).
   Bij de update van 13 dec overschreven en nu teruggezet. Namen met 43/44/45/46 hier horen bij dit blok, niet bij top43 t/m macht47;
   PL43 heet hier PV43 (botste met top43). De IndexedDB-verhuizing voegt nu samen in plaats van te vervangen (merge44). */
/* ================= FASE 42.6: veel personeel =================
   Vraag Thijmen (10 dec): geen limiet op het aantal mensen dat je per jaar aanneemt; per rol mensen in bulk aannemen;
   met veel personeel mag je scherm niet vol staan.
   42.6.1 aannemen in bulk: hire42 vraagt bij straat en profs hoeveel (askN42) en waar ze heen gaan (whereN42); hireDo42 doet het werk
   42.6.2 Leden: vanaf 16 mensen een rij per rol (sheetMen41 gegroepeerd); per rol een eigen scherm (sheetRole42) met acties voor
          iedereen tegelijk (aannemen, verdelen over je gebieden, opslag, ontslaan) en de mensen zelf in pagina's van 25
   42.6.3 elders: smokkelaars en boekhouders samengevat bij veel mensen, alle boekhouders tegelijk laten witwassen, één logregel per jaar
   42.6.4 per gebied: in één keer dealers of spierballen voor dat gebied aannemen */

const RPL42={dealer:'Dealers',loper:'Lopers',spierballen:'Spierballen',chauffeur:'Chauffeurs',kraker:'Krakers',hacker:'Hackers',boekhouder:'Boekhouders',smokkelaar:'Smokkelaars',lt:'Luitenants'};
const BULKMAX42=500;
function room42(){const c=CAP42[lvl41()];return isFinite(c)?Math.max(0,c-LD42().length):Infinity}
const fullTxt42=()=>`Je organisatie is vol (${CAP42[lvl41()]}). Klim op de ladder voor meer plek.`;

// ---------- 42.6.1 hoeveel en waarheen ----------
// o: {title,em,max,q,sub(n),go,cb(n)}
function askN42(o){const max=o.max;if(!(max>0)){toast(o.none||'Er kan niemand meer bij');return}const top=Math.min(max,BULKMAX42);
  const ns=[1,5,10,25,50,100,250,500].filter(n=>n<=top);if(top>1&&!ns.includes(top)&&top<100)ns.push(top);
  const custom={t:'✏️ Eigen aantal',s:`Typ zelf hoeveel${isFinite(max)||top<max?` (hooguit ${top} tegelijk)`:''}`,on:()=>{closeModal();
    modal({title:o.title,em:o.em,cat:name41(),html:`<p class="muted" style="margin:0 0 6px">${he(o.q||'Hoeveel mensen neem je aan?')} Hooguit ${top} tegelijk.</p><div class="inrow"><input class="inp num" id="n42" type="number" inputmode="numeric" min="1" max="${top}" placeholder="Aantal"></div><p class="muted" id="n42c" style="margin:6px 0 0"></p>`,choices:opts([
      {t:o.go||'Aannemen',cls:'go',on:()=>{const n=Math.floor(+($('#n42').value||0));if(!(n>0)){toast('Vul een aantal in');return}if(n>top){toast(`Hooguit ${top} tegelijk`);return}closeModal();o.cb(n)}}])});
    const i=$('#n42');if(i){i.oninput=()=>{const n=Math.floor(+i.value||0);$('#n42c').textContent=n>0&&n<=top?o.sub(n):''};setTimeout(()=>i.focus(),50)}}};
  modal({title:o.title,em:o.em,cat:name41(),text:o.text||'',choices:opts(ns.map(n=>({t:n===1?'1 persoon':`${n} mensen`,s:o.sub(n),on:()=>{closeModal();o.cb(n)}})).concat(top>1?[custom]:[]))})}
function whereN42(r,n,then){const A=AR42();if(!['dealer','spierballen'].includes(r)||!A.length){then(null);return}
  modal({title:n===1?'Waar gaat hij heen?':'Waar gaan ze heen?',em:'🗺️',cat:name41(),text:'',choices:opts([
    ...(A.length>1&&n>1?[{t:'🔀 Verdelen over je gebieden',s:'Naar verhouding: grote steden en landen krijgen meer',on:()=>{closeModal();then('spread')}}]:[]),
    ...A.slice(0,12).map(a=>({t:`${a.em} ${a.n}`,s:`${(r==='dealer'?dl42(a):sp42(a)).length} ${RPL42[r].toLowerCase()} nu · ${a.kl} klanten`,on:()=>{closeModal();then(a.id)}})),
    {t:'⏳ Nog geen gebied',s:'Wachten op een plek',on:()=>{closeModal();then(null)}}])})}
// mensen verdelen naar verhouding: steeds naar het gebied dat het verst onder zijn behoefte zit (dealers: wat nodig is voor het
// maximum aan klanten; spierballen: naar de grootte), zodat een heel land meer mensen krijgt dan één wijk
function spread42(list,r){const A=AR42();if(!A.length||!list.length)return;const LD=LD42();const ids=new Set(list.map(e=>e.p.id));const cnt={},need={};
  for(const a of A){cnt[a.id]=0;need[a.id]=r==='dealer'?Math.max(1,Math.ceil(cap42(a)/15)):Math.max(1,(a.sz||5)*((typeof ACAP42!=='undefined'&&ACAP42[a.k])||1))}
  for(const e of LD)if(rol42(e)===r&&e.m.ar&&cnt[e.m.ar]!=null&&!ids.has(e.p.id))cnt[e.m.ar]++;
  for(const e of list){let best=A[0];for(const a of A)if(cnt[a.id]/need[a.id]<cnt[best.id]/need[best.id])best=a;e.m.ar=best.id;cnt[best.id]++}}
function hireDo42(src,r,n,where){const fee=src==='prof'?cpiK(10000):0;
  if(r==='loper'){const d=S.crim.dr;n=Math.min(n,Math.max(0,5-((d&&d.run)||0)));if(!d||!n)return 'Je hebt al 5 lopers.';d.run=(d.run||0)+n;syncRun42();S.acts.h42=(S.acts.h42||0)+n;
    if(n===1){const e=LD42().filter(x=>x.k==='eigen'&&rol42(x)==='loper').pop();return `${e?e.p.first:'Een jongen uit de buurt'} gaat voor je lopen. Hij is jong en wil snel geld.`}
    return `${n} jongens uit de buurt gaan voor je lopen. Jong, en ze willen snel geld.`}
  n=Math.min(n,room42());if(!n)return fullTxt42();
  if(fee){if(!canPay(fee*n))return 'Je hebt het geld niet.';payDirty(fee*n)}
  const ar=where&&where!=='spread'?ar42(where):null;const ps=[];for(let i=0;i<n;i++)ps.push(newMem42(src,r,ar?ar.id:null));
  if(where==='spread')spread42(ps.map(p=>({p,m:p.o42})),r);
  S.acts.h42=(S.acts.h42||0)+n;const sal=ps.reduce((s,p)=>s+(p.o42.sal||0),0);
  const wt=ar?` in ${ar.n}`:where==='spread'?', verdeeld over je gebieden':'';
  if(n===1){const p=ps[0];return src==='prof'?`${nm42(p)} komt erbij als ${R42[r][1].toLowerCase()}${wt}. Duur, maar goed in zijn vak: ${fmt(p.o42.sal)} per jaar.`:`${nm42(p)} uit de buurt komt erbij als ${R42[r][1].toLowerCase()}${wt}. Onervaren, maar gretig.`}
  return `${n} ${src==='prof'?'profs':'nieuwe mensen'} komen erbij als ${RPL42[r].toLowerCase()}${wt}. Samen kosten ze ${fmt(sal)} per jaar${fee?`, plus ${fmt(fee*n)} om te beginnen`:''}.`}
const hire0_42=hire42;
hire42=function(src,r0,arId){if(src!=='straat'&&src!=='prof')return hire0_42(src);if(inJail()){toast('Niet vanuit de cel');return}if(room42()<=0){toast(fullTxt42());return}
  const go=r=>{const d=S.crim.dr;const fee=src==='prof'?cpiK(10000):0;const sal=Math.round(R42[r][3]*1000*(src==='prof'?1.8:1)*(S.cpi||1));
    let max=room42();if(fee)max=Math.min(max,Math.floor(((S.crim.dirty||0)+Math.max(0,S.money))/fee));if(r==='loper')max=Math.min(max,(d&&d.on)?Math.max(0,5-(d.run||0)):0);
    if(!(max>0)){toast(r==='loper'?((d&&d.on)?'Je hebt al 5 lopers':'Eerst een eigen straathandel'):fee?'Je hebt het geld niet':fullTxt42());return}
    askN42({title:`${RPL42[r]} aannemen`,em:R42[r][0],max,text:src==='prof'?`Profs kosten ${fmt(fee)} per persoon om te beginnen en verdienen meer, maar ze zijn goed in hun vak.`:'Van de straat: goedkoop en onervaren.',
      sub:n=>`${fmt(n*sal)} per jaar${fee?` · ${fmt(n*fee)} om te beginnen`:''}`,
      cb:n=>{const fin=w=>doAct('Aannemen',()=>hireDo42(src,r,n,w),true,R42[r][0]);if(arId){fin(arId);return}whereN42(r,n,fin)}})};
  if(r0){go(r0);return}pickRole42(go,src)};
function fireN42(r){const own=LD42().filter(e=>rol42(e)===r&&e.k!=='fam').sort((a,b)=>loy42(a)-loy42(b));if(!own.length){toast('Er is niemand om te ontslaan');return}
  askN42({title:`${RPL42[r]} ontslaan`,em:'🚪',max:own.length,q:'Hoeveel mensen stuur je weg? De minst trouwe gaan eerst.',go:'Ontslaan',text:'De minst trouwe gaan eerst. Wie weinig trouw is, kan gaan praten.',
    sub:n=>{const k=own.slice(0,n).reduce((s,e)=>s+(e.m.sal||0),0);return k?`${fmt(k)} per jaar minder aan lonen`:'Ze deelden in de buit'},
    cb:n=>doAct('Ontslaan',()=>{const list=LD42().filter(e=>rol42(e)===r&&e.k!=='fam').sort((a,b)=>loy42(a)-loy42(b)).slice(0,n);let leak=0;for(const e of list){if(loy42(e)<40&&chance(.4))leak++;rm42(e)}
      let t=list.length===1?`${list[0].p.first} pakt zijn spullen en vertrekt.`:`${list.length} ${RPL42[r].toLowerCase()} pakken hun spullen en vertrekken.`;
      if(leak){const v=dosAdd('informant','ontslagen leden praten');t+=` ${leak===1?(list.length===1?'Een paar weken later praat hij met de recherche.':'Eén van hen praat met de recherche.'):`${leak} van hen praten met de recherche.`} Je dossier groeit: +${v}%.`}return t},true,'🚪')})}

// ---------- 42.6.2 de leden per rol ----------
function memRow42(s,e){const r=rol42(e),a=e.m.ar&&ar42(e.m.ar),lead=AR42().find(x=>x.lt===e.p.id),cw=CW()&&cwOf(e.p.id),lo=loy42(e);
  const bits=[lead?`leidt ${lead.n}`:a?a.n:r==='dealer'?'⚠️ nog geen gebied':r==='loper'?'je eigen straathandel':r==='boekhouder'?`kunde ${bkSk42(e)}%${e.m.auto?' · 🔁 wast elk jaar':''}`:'',e.k==='fam'?'👪 familie':SRC42[e.m.src]||'',cw?'🦅 crew':'',vast42(e)?'🔒 zit vast':'',lo<30?`⚠️ trouw ${lo}%`:`trouw ${lo}%`].filter(Boolean);
  row(s,{ic:faceOf(e.p),t:`${e.p.first} · ${R42[r][0]} ${R42[r][1].toLowerCase()}`,s:bits.join(' · '),r:e.m.sal?fmt(e.m.sal):'',dots:true,on:()=>memMenu42(e)})}
const ROLORD42=['lt','dealer','spierballen','loper','chauffeur','kraker','hacker','boekhouder','smokkelaar'];
function roleSub42(r,L_){const n=L_.length,av=Math.round(L_.reduce((s,e)=>s+loy42(e),0)/n),vs=L_.filter(vast42).length,low=L_.filter(e=>loy42(e)<30).length;let info='';
  if(r==='lt'){const g=AR42().filter(a=>a.lt&&L_.some(e=>e.p.id===a.lt)).length;info=`${g} ${g===1?'gebied':'gebieden'} geleid`}
  else if(r==='dealer'||r==='spierballen'){const fr=L_.filter(e=>!e.m.ar&&!vast42(e)).length;info=fr?`⚠️ ${fr} zonder gebied`:AR42().length?'iedereen heeft een gebied':''}
  else if(r==='loper')info='je eigen straathandel';else if(r==='boekhouder')info=`kunde gem. ${Math.round(L_.reduce((s,e)=>s+bkSk42(e),0)/n)}%`;
  return [info,`trouw ${av}%`,vs?`🔒 ${vs} vast`:'',low?`⚠️ ${low} weinig trouw`:''].filter(Boolean).join(' · ')}
const men0_42=sheetMen41;
sheetMen41=function(el){mig42();const LD=LD42();if(LD.length<=15)return men0_42(el);const l=lvl41();
  const pay=LD.filter(e=>e.k!=='fam').reduce((s,e)=>s+(e.m.sal||0),0);const avg=Math.round(LD.reduce((s,e)=>s+loy42(e),0)/LD.length);
  card(el,`<h3>👥 Leden · ${LD.length}</h3><span class="muted">${pay?`Lonen ${fmt(pay)} per jaar`:'Nog geen lonen'} · trouw ${avg}% · ${isFinite(CAP42[l])?`plek voor ${CAP42[l]} mensen op deze trede`:'geen limiet aan je leden'}</span>`);
  {const s=sec(el,'Per rol · tik om de mensen te zien');for(const r of ROLORD42){const L_=LD.filter(e=>rol42(e)===r);if(!L_.length)continue;const pr=L_.filter(e=>e.k!=='fam').reduce((s,e)=>s+(e.m.sal||0),0);
    row(s,{ic:R42[r][0],t:`${RPL42[r]} · ${L_.length}`,s:roleSub42(r,L_),r:pr?fmt(pr):'',dots:true,on:()=>openSheet(RPL42[r],el=>sheetRole42(el,r),true)})}}
  {const s=sec(el,'Mensen aannemen');const why=room42()<=0?'Vol: klim op de ladder voor meer plek':null;
    row(s,{ic:'🧢',t:'Op straat',s:why||'Goedkoop en onervaren · zoveel als je wilt per rol',dis:!!why||inJail(),dots:true,on:()=>hire42('straat')});
    row(s,{ic:'👪',t:'Familie',s:'Trouw, vanaf 16 jaar',dis:inJail(),on:()=>hire42('familie')});
    const cm=S.rel.filter(p=>p.alive!==false&&p.ex34&&!LD.some(e=>e.p.id===p.id)).length;
    row(s,{ic:'⛓️',t:'Oude celmaten',s:why||(cm?`${cm} ${cm===1?'oude celmaat':'oude celmaten'} buiten · hard, bekend bij de politie`:'Je kent nog niemand van binnen die nu buiten is'),dis:!!why||!cm||inJail(),dots:true,on:()=>hire42('celmaat')});
    row(s,{ic:'💼',t:'Profs',s:why||`Duur, goed in hun vak · ${fmt(cpiK(10000))} per persoon om te beginnen`,dis:!!why||inJail(),dots:true,on:()=>hire42('prof')})}
  {const s=sec(el,'');const cw=CW();row(s,{ic:(cw&&cw.em)||'🦅',t:cw?cw.n:'Vaste crew',s:cw?`${cw.mem.length} leden voor overvallen`:'Kies je ploeg voor overvallen uit je leden',on:()=>openSheet(cw?cw.n:'Vaste crew',sheetCrew,true)})}};
const PG42={};
// hoeveel dealers je gebieden samen kunnen gebruiken (elke dealer bedient zo'n 15 klanten)
function needTxt42(n){const A=AR42();if(!A.length)return '';const need=A.reduce((s,a)=>s+Math.ceil(cap42(a)/15),0);if(n<=need)return `<div class="muted" style="margin-top:6px">Je gebieden kunnen samen zo'n ${need.toLocaleString('nl-NL')} dealers gebruiken.</div>`;
  return `<div class="muted" style="margin-top:6px">⚠️ Je gebieden kunnen samen zo'n ${need.toLocaleString('nl-NL')} dealers gebruiken. De andere ${(n-need).toLocaleString('nl-NL')} verdienen niets, maar kosten wel loon. Open meer steden of landen, of ontsla er een deel.</div>`}
function sheetRole42(el,r){mig42();const R=R42[r];const L_=LD42().filter(e=>rol42(e)===r).sort((a,b)=>(vast42(a)?1:0)-(vast42(b)?1:0)||loy42(b)-loy42(a));
  const pay=L_.filter(e=>e.k!=='fam').reduce((s,e)=>s+(e.m.sal||0),0),avg=L_.length?Math.round(L_.reduce((s,e)=>s+loy42(e),0)/L_.length):0;
  card(el,`<h3>${R[0]} ${RPL42[r]} · ${L_.length}</h3><span class="muted">${he(R[2])}${pay?` · lonen ${fmt(pay)} per jaar`:''}${L_.length?` · trouw ${avg}%`:''}</span>${r==='dealer'?needTxt42(L_.length):''}`);
  {const s=sec(el,'Iedereen tegelijk');const st=['dealer','loper','spierballen','chauffeur'].includes(r);
    if(r!=='lt')row(s,{ic:'➕',t:`${RPL42[r]} aannemen`,s:inJail()?'Niet vanuit de cel':room42()<=0?'Vol: klim op de ladder voor meer plek':st?'Van de straat of profs, zoveel als je wilt':'Profs, zoveel als je wilt',dis:inJail()||room42()<=0,dots:true,on:()=>{if(!st){hire42('prof',r);return}
      modal({title:`${RPL42[r]} aannemen`,em:R[0],cat:name41(),text:'',choices:opts([{t:'🧢 Van de straat',s:'Goedkoop en onervaren',on:()=>{closeModal();hire42('straat',r)}},{t:'💼 Profs',s:`${fmt(cpiK(10000))} per persoon om te beginnen · goed in hun vak`,on:()=>{closeModal();hire42('prof',r)}}])})}});
    else row(s,{ic:'⭐',t:'Een luitenant maken',s:'Tik op een lid en kies "Een andere rol", of kies een luitenant in een gebied',dis:true});
    if(['dealer','spierballen'].includes(r)&&AR42().length){const fr=L_.filter(e=>!e.m.ar&&!vast42(e));row(s,{ic:'🔀',t:'Verdelen over je gebieden',s:fr.length?`${fr.length} ${fr.length===1?'wacht':'wachten'} nog op een plek · naar verhouding`:'Iedereen heeft al een gebied',dis:!fr.length,on:()=>{spread42(fr,r);toast(`${fr.length} ${fr.length===1?R[1].toLowerCase():RPL42[r].toLowerCase()} verdeeld over je gebieden`);refreshSheet()}})}
    const paid=L_.filter(e=>e.k!=='fam'&&!vast42(e));if(paid.length>1){const up=e=>Math.round(Math.max(e.m.sal||0,cpiK(8000))*.25);const raise=paid.reduce((s,e)=>s+up(e),0);
      row(s,{ic:'💶',t:'Iedereen opslag',s:`${fmt(raise)} per jaar erbij · trouw omhoog`,dots:true,on:()=>ask('Iedereen opslag?',`Al je ${RPL42[r].toLowerCase()} krijgen 25% meer. Dat kost ${fmt(raise)} per jaar extra.`,'Opslag geven',()=>{for(const e of paid){e.m.sal=(e.m.sal||0)+up(e);loyAdd42(e,15)}toast(`${paid.length} ${RPL42[r].toLowerCase()} krijgen opslag`);refreshSheet()},'go','💶')})}
    if(L_.some(e=>e.k!=='fam'))row(s,{ic:'🚪',t:'Mensen ontslaan',s:'De minst trouwe gaan eerst',dots:true,on:()=>fireN42(r)})}
  if(['dealer','spierballen'].includes(r)&&AR42().length&&L_.length>8){const s=sec(el,'Per gebied');for(const a of AR42()){const n=L_.filter(e=>e.m.ar===a.id).length;row(s,{ic:a.em,t:a.n,s:`${n} ${n===1?R[1].toLowerCase():RPL42[r].toLowerCase()} · ${a.kl} klanten`,on:()=>openSheet(a.n,el=>sheetAr42(el,a.id),true)})}}
  {const pg=PG42[r]||25;const s=sec(el,L_.length?`Wie · ${L_.length}`:'');if(!L_.length)empty(s,`Je hebt nog geen ${RPL42[r].toLowerCase()}.`);
    for(const e of L_.slice(0,pg))memRow42(s,e);
    if(L_.length>pg)row(s,{ic:'👥',t:'Toon er meer',s:`Nog ${L_.length-pg} ${RPL42[r].toLowerCase()}`,on:()=>{PG42[r]=pg+50;refreshSheet()}})}}

// ---------- 42.6.3 elders samenvatten ----------
function sumSec42(el,head,r,extra){const h=[...el.querySelectorAll('.shead')].find(x=>x.textContent===head);if(!h)return null;const box=h.parentNode;for(const b of [...box.querySelectorAll('.mrow')])b.remove();
  const L_=LD42().filter(e=>rol42(e)===r);row(box,{ic:R42[r][0],t:`${RPL42[r]} · ${L_.length}`,s:extra||roleSub42(r,L_),dots:true,on:()=>openSheet(RPL42[r],el=>sheetRole42(el,r),true)});return box}
sheetBuy42=(f=>function(el){const r=f.apply(this,arguments);try{const n=LD42().filter(e=>rol42(e)==='smokkelaar').length;if(n>5)sumSec42(el,'Smokkelaars','smokkelaar',`${n} smokkelaars · minder kans op een vangst bij je routes`)}catch(e){}return r})(sheetBuy42);
function washAll42(){const B=LD42().filter(e=>rol42(e)==='boekhouder'&&!vast42(e));doAct('Witwassen',()=>{const d0=S.crim.dirty||0,m0=S.money;let n=0,talk=0;
  for(const e of B){if((S.crim.dirty||0)<100)break;if(!bkLeft42(e))continue;const t=washDo42(e,bkLeft42(e));if(t){n++;if(/dossier/.test(t))talk++}}
  if(!n)return 'Er is niets om wit te wassen.';const used=d0-(S.crim.dirty||0),got=S.money-m0;
  return `${n} ${n===1?'boekhouder wast':'boekhouders wassen'} ${fmt(used)} zwart geld wit. Je krijgt ${fmt(got)} schoon geld terug.${talk?` ${talk===1?'Eén van hen praat':'Een paar van hen praten'} te veel met de FIOD: je dossier groeit.`:''}`},true,'🧮')}
sheetLaunder=(f=>function(el){const r=f.apply(this,arguments);try{const B=(S.crim.org41||S.crim.fam39)?LD42().filter(e=>rol42(e)==='boekhouder'):[];if(B.length<=4)return r;
  const box=sumSec42(el,'Via je boekhouder','boekhouder');if(!box)return r;const left=B.filter(e=>!vast42(e)).reduce((s,e)=>s+bkLeft42(e),0);const on=B.filter(e=>e.m.auto).length;
  row(box,{ic:'🧼',t:'Iedereen laten witwassen',s:(S.crim.dirty||0)<100?'Je hebt geen zwart geld':`Samen nog ${fmt(left)} dit jaar`,dis:inJail()||!left||(S.crim.dirty||0)<100,dots:true,on:washAll42});
  row(box,{ic:'🔁',t:`Automatisch voor iedereen: ${on===B.length?'aan':on?`${on} van ${B.length} aan`:'uit'}`,s:on===B.length?'Tik om voor iedereen uit te zetten':'Iedereen wast elk jaar vanzelf het maximum',cls:on===B.length?'cur':'',on:()=>{const v=on===B.length?0:1;for(const e of B)e.m.auto=v;toast(v?'Al je boekhouders wassen voortaan elk jaar vanzelf':'Je boekhouders wassen alleen nog als jij het vraagt');refreshSheet()}})}catch(x){}return r})(sheetLaunder);
// de jaarlijkse witwasronde: bij veel boekhouders één regel in je logboek
{const i=F8.year.findIndex(f=>/washDo42/.test(String(f)));if(i>=0)F8.year[i]=()=>{try{if(!S.alive||!S.crim||inJail()||!(S.crim.org41||S.crim.fam39))return;const B=LD42().filter(e=>rol42(e)==='boekhouder'&&e.m.auto&&!vast42(e));if(!B.length)return;
  const d0=S.crim.dirty||0,m0=S.money;const lines=[];for(const e of B){if((S.crim.dirty||0)<100)break;const t=washDo42(e,bkLeft42(e));if(t)lines.push(t)}
  if(lines.length<=3){for(const t of lines)L(`🧮 ${t}`,'sys');return}
  L(`🧮 ${lines.length} boekhouders wassen ${fmt(d0-(S.crim.dirty||0))} zwart geld wit: ${fmt(S.money-m0)} schoon geld.${lines.some(t=>/dossier/.test(t))?' Eén van hen praat te veel: je dossier groeit.':''}`,'sys')}catch(x){}}}

// ---------- 42.6.4 per gebied in één keer aannemen ----------
sheetAr42=(f=>function(el,id){const r=f.apply(this,arguments);try{const a=ar42(id);const h=[...el.querySelectorAll('.shead')].find(x=>x.textContent==='Je mensen hier');if(!a||!h)return r;
  row(h.parentNode,{ic:'➕',t:'In één keer aannemen',s:inJail()?'Niet vanuit de cel':room42()<=0?'Vol: klim op de ladder voor meer plek':`Dealers of spierballen voor ${a.n}, zoveel als je wilt`,dis:inJail()||room42()<=0,dots:true,on:()=>modal({title:`Mensen voor ${a.n}`,em:a.em,cat:name41(),text:'',choices:opts([
    {t:'💊 Dealers van de straat',s:'Goedkoop en onervaren',on:()=>{closeModal();hire42('straat','dealer',a.id)}},
    {t:'💪 Spierballen van de straat',s:'Goedkoop en onervaren',on:()=>{closeModal();hire42('straat','spierballen',a.id)}},
    {t:'💊 Dealers (profs)',s:`${fmt(cpiK(10000))} per persoon · goed in hun vak`,on:()=>{closeModal();hire42('prof','dealer',a.id)}},
    {t:'💪 Spierballen (profs)',s:`${fmt(cpiK(10000))} per persoon · goed in hun vak`,on:()=>{closeModal();hire42('prof','spierballen',a.id)}}])})})}catch(e){}return r})(sheetAr42);

// ---------- 42.6.5 Gebieden: bij meerdere steden één kopje Steden (vraag Thijmen 10 dec) ----------
// Je eigen stad wordt dan één regel met een 🏠; tik erop voor je eigen hoek en je wijken.
function homeAr42(A){return A.filter(a=>a.k==='wijk'||(a.k==='stad'&&a.n===S.p.city))}
function sheetHome42(el){mig42();const A=AR42(),LD=LD42(),d=S.crim.dr||{};const H=homeAr42(A);const kl=(d.on?(d.kl||0):0)+H.reduce((s,a)=>s+(a.kl||0),0);
  card(el,`<h3>🏙️ ${he(S.p.city)} 🏠</h3><span class="muted">Je eigen stad · ${kl} klanten${H.length?` · ${H.length} ${H.length===1?'gebied':'gebieden'}`:''}</span>`);
  const s=sec(el,'Je eigen stad');
  if(d.on)row(s,{ic:(AREA27[d.area]||['','🧢'])[1],t:AREA27[d.area]?AREA27[d.area][0]:'Je eigen hoek',s:`Jij zelf · ${d.run||0} ${d.run===1?'loper':'lopers'} · ${d.kl||0} klanten`,r:o41St(),on:()=>openSheet('Straathandel',sheetDrugs,true)});
  else row(s,{ic:'🧢',t:'Zelf beginnen met dealen',s:'Je eigen hoek op straat',on:()=>openSheet('Straathandel',sheetDrugs,true)});
  for(const a of H)row(s,{ic:a.em,t:a.n,s:arSub42(a,LD),r:a.inc?fmt(a.inc):'',on:()=>openSheet(a.n,el=>sheetAr42(el,a.id),true)});
  const o=S.crim.org;if(!o||o.type==='bende'){const G=G29();for(const w of G.wk.filter(w=>w.own!=='me'))row(s,{ic:w.em,t:w.n,s:`${ownName(w)} · ${(+S.acts.tk29||0)>=8?'dit jaar al 8 wijken geprobeerd':S.acts.tk29?`overnemen · nog ${8-S.acts.tk29} dit jaar`:'overnemen'}`,dis:(+S.acts.tk29||0)>=8||inJail()||ageY()<16,dots:true,on:()=>{ens42();take29(w)}})}
  else empty(s,`Je zit in ${o.name}. Eigen wijken kan pas als je eruit stapt.`)}
const areas0_42=sheetAreas42;
sheetAreas42=function(el){mig42();const A=AR42();const st=A.filter(a=>a.k==='stad'&&a.n!==S.p.city);if(!st.length)return areas0_42(el);
  const LD=LD42(),d=S.crim.dr||{},l=lvl41();const inc=A.reduce((s,a)=>s+(a.inc||0),0);
  card(el,`<h3>🗺️ Gebieden · ${A.length+(d.on?1:0)}</h3><span class="muted">${klTot42()} klanten · ${fmt(inc)} vorig jaar uit je gebieden</span>`);
  {const s=sec(el,`${flagOf(S.p.country)} Steden`);const H=homeAr42(A);const hk=(d.on?(d.kl||0):0)+H.reduce((x,a)=>x+(a.kl||0),0),hi=H.reduce((x,a)=>x+(a.inc||0),0)+((S.crim.org41&&S.crim.org41.st)||0);const wk=H.filter(a=>a.k==='wijk').length;
    row(s,{ic:'🏙️',t:`${S.p.city} 🏠`,s:['je eigen stad',d.on?'je eigen hoek':'',wk?`${wk} ${wk===1?'wijk':'wijken'}`:'',`${hk} klanten`].filter(Boolean).join(' · '),r:hi?fmt(hi):'',dots:true,on:()=>openSheet(S.p.city,sheetHome42,true)});
    for(const a of st)row(s,{ic:a.em,t:a.n,s:arSub42(a,LD),r:a.inc?fmt(a.inc):'',on:()=>openSheet(a.n,el=>sheetAr42(el,a.id),true)});
    const mx=[0,0,2,4,8][l];const free=((COUNTRIES[S.p.country]||{}).cities||[]).filter(c=>c!==S.p.city&&!A.some(a=>a.k==='stad'&&a.n===c));
    if(st.length>=mx)row(s,{ic:'🔒',t:'Meer steden',s:`Op trede ${l+1} heb je plek voor ${mx}. Klim op de ladder voor meer.`,dis:true});
    else if(free.length)row(s,{ic:'➕',t:'Een nieuwe stad openen',s:S.acts.st42?'Dit jaar al gedaan':`${free.slice(0,3).join(', ')}${free.length>3?' …':''} · een luitenant en dealers nodig`,dis:!!S.acts.st42||inJail(),dots:true,on:()=>newCity42(free)})}
  {const s=sec(el,'🌍 Buitenland');const ld=A.filter(a=>a.k==='land');for(const a of ld)row(s,{ic:a.em,t:a.n,s:arSub42(a,LD),r:a.inc?fmt(a.inc):'',on:()=>openSheet(a.n,el=>sheetAr42(el,a.id),true)});
    if(l<4)row(s,{ic:'🔒',t:'Het buitenland',s:'Open vanaf trede 5: Kartelbaas',dis:true});
    else if(Object.keys(COUNTRIES).some(cc=>cc!==S.p.country&&!ld.some(a=>a.cc===cc)))row(s,{ic:'➕',t:'Een land openen',s:(+S.acts.ab42||0)>=4?'Dit jaar al 4 landen geopend':`${fmt(cpiK(500000))} · een luitenant of een lokale partner${S.acts.ab42?` · nog ${4-S.acts.ab42} dit jaar`:''}`,dis:(+S.acts.ab42||0)>=4||inJail()||!canPay(cpiK(500000)),dots:true,on:newLand42})}};

// ---------- 42.6.6 tevredenheid in één keer (vraag Thijmen 11 dec: zoals bij ondernemen, een feest of een bonus) ----------
// Elk één keer per jaar, voor iedereen tegelijk: een feest, een bonus, of je luitenants verwennen. Kosten groeien mee met hoeveel mensen je hebt.
const FEEST42=['in een lege loods aan de haven','op een privéstrand','op een boot die de hele nacht vaart','in een kasteel dat je voor één nacht huurt','in je eigen club, met een bekende dj'];
function happy42(k){const LD=LD42().filter(e=>!vast42(e));const n=LD.length;if(!n){toast('Je hebt nog niemand');return}const lts=LD.filter(e=>rol42(e)==='lt');if(k==='lt'&&!lts.length){toast('Je hebt geen luitenants');return}
  const kost={feest:cpiK(Math.max(20000,n*400)),bonus:cpiK(n*2500),lt:cpiK(Math.max(1,lts.length)*30000)}[k];
  doAct({feest:'Een groot feest',bonus:'Een bonus voor iedereen',lt:'Je luitenants verwennen'}[k],()=>{if(!canPay(kost))return 'Je hebt het geld niet.';payDirty(kost);S.acts['ht42'+k]=1;
    if(k==='feest'){const v=ri(6,10);for(const e of LD){loyAdd42(e,v);if(typeof ambAdd46==='function')ambAdd46(e,-4)}hap(4);S.crim.heat=clamp((S.crim.heat||0)+2);return `${name41()} geeft een feest ${pick(FEEST42)}. Iedereen is er, tot de zon opkomt. Trouw van je mensen: +${v}%. Kosten: ${fmt(kost)}.`}
    if(k==='bonus'){const v=ri(10,15);for(const e of LD){loyAdd42(e,v);if(typeof ambAdd46==='function')ambAdd46(e,-8)}return `Iedereen krijgt een envelop. Niemand had het verwacht. Trouw van je mensen: +${v}%. Kosten: ${fmt(kost)}.`}
    const v=ri(15,22);for(const e of lts){loyAdd42(e,v);if(typeof ambAdd46==='function')ambAdd46(e,-12)}return `Een weekend ${pick(['Monaco','Ibiza','Dubai','Marbella'])} voor je luitenants: een jacht, een villa, alles betaald. Trouw van je luitenants: +${v}%. Kosten: ${fmt(kost)}.`},true,{feest:'🎉',bonus:'💶',lt:'⭐'}[k])}
function happySec42(el){if(!S.crim.org41)return;const LD=LD42().filter(e=>!vast42(e));const n=LD.length;if(!n)return;const lts=LD.filter(e=>rol42(e)==='lt').length;
  const avg=Math.round(LD.reduce((s,e)=>s+loy42(e),0)/n),low=LD.filter(e=>loy42(e)<30).length;const jl=inJail();
  const s=sec(el,`Tevredenheid · trouw ${avg}%${low?` · ⚠️ ${low.toLocaleString('nl-NL')} weinig trouw`:''}`);
  const f=cpiK(Math.max(20000,n*400)),b=cpiK(n*2500),l=cpiK(Math.max(1,lts)*30000);
  row(s,{ic:'🎉',t:'Een groot feest',s:S.acts.ht42feest?'Dit jaar al gegeven':`${fmt(f)} · iedereen +6 tot 10% trouw · valt een beetje op`,dis:!!S.acts.ht42feest||!canPay(f)||jl,dots:true,on:()=>happy42('feest')});
  row(s,{ic:'💶',t:'Een bonus voor iedereen',s:S.acts.ht42bonus?'Dit jaar al gegeven':`${fmt(b)} · iedereen +10 tot 15% trouw · minder ambitie`,dis:!!S.acts.ht42bonus||!canPay(b)||jl,dots:true,on:()=>happy42('bonus')});
  if(lts)row(s,{ic:'⭐',t:'Je luitenants verwennen',s:S.acts.ht42lt?'Dit jaar al gedaan':`${fmt(l)} · ${lts} ${lts===1?'luitenant':'luitenants'} +15 tot 22% trouw · veel minder ambitie`,dis:!!S.acts.ht42lt||!canPay(l)||jl,dots:true,on:()=>happy42('lt')})}
sheetMen41=(f=>function(el){const r=f.apply(this,arguments);try{const h=[...el.querySelectorAll('.shead')].find(x=>x.textContent==='Mensen aannemen');const box=document.createElement('div');happySec42(box);
  if(box.firstChild){if(h)el.insertBefore(box.firstChild,h.parentNode);else el.appendChild(box.firstChild)}}catch(e){}return r})(sheetMen41);
/* ================= FASE 43: de Kartelbaas =================
   Vraag Thijmen (10 dec): als kartelbaas moet je kunnen wat echte kartelbazen kunnen: grote politieke spelers bevriend maken en omkopen,
   compounds bouwen. Keuzes: politieke vrienden, compounds, een eigen leger, vliegtuigen en duikboten, uitlevering en oorlog met de staat;
   alles op "hard": vrienden kunnen je verraden, invallen, aanslagen en uitlevering zijn echt.
   43.1 K43() = S.crim.k43 {aan: aandacht 0-100, pol, cp, lg, fl, ux, uxc, st, truce, gez}; macht43(); de stap van de aandacht lvlA43() 1-5
   43.2 politieke vrienden per land (PV43): band, vriend, omgekocht, gechanteerd, vijand; elk jaar kans op verraad (k43_verraad)
   43.3 compounds (CPX43): veilig, luxe en hoe erg hij opvalt; bunker, tunnels, landingsbaan, helikopter, dierentuin, feestzaal
   43.4 je eigen leger (LG43): lijfwachten, soldaten, gepantserde auto's en wie je aanneemt; kracht tegen dreiging; aanslagen (k43_aanslag)
   43.5 je vloot (FL43): vliegtuigen, een zakenjet, duikboten en speedboten; eigen smokkelroutes (WAY40.vliegtuig en WAY40.duikboot)
   43.6 uitlevering aan de VS (k43_verzoek, k43_vonnis) en je eigen gevangenis (k43_cel)
   43.7 strijd met de staat: invallen (k43_inval), de bestorming (k43_bestorming), keuzes per jaar (rustig aan, een deal, terugvechten, onderduiken)
   43.8 de jaarhaak: kosten, aandacht, verraad; hooguit één kartelgebeurtenis per jaar (de uitspraak over je uitlevering komt er los bij)
   Alles op spelniveau: geen echte werkwijzen, alleen keuzes, kansen en gevolgen. */

// ---------- 43.1 het kartel ----------
function K43(){const C=S.crim;if(!C.k43)C.k43={aan:30,pol:[],cp:[],lg:{lw:0,sd:0,au:0,q:1},fl:[],ux:null,uxc:0,st:{a:-1,inv:0,opg:0,besl:0},y0:year()};const K=C.k43;
  if(!Array.isArray(K.pol))K.pol=[];if(!Array.isArray(K.cp))K.cp=[];if(!K.lg)K.lg={lw:0,sd:0,au:0,q:1};if(!Array.isArray(K.fl))K.fl=[];if(!K.st)K.st={a:-1,inv:0,opg:0,besl:0};return K}
const k43On=()=>!!(S&&S.crim&&S.crim.org41&&lvl41()>=4);
const lvlA43=()=>clamp(1+Math.floor(((S.crim.k43&&S.crim.k43.aan)||0)/20),1,5);
const STAP43=[null,['😶','Rustig','Gewone politie, af en toe een vraag'],['🔎','Onderzoek','Een team van recherche en FIOD volgt je geld'],['🎯','Speciale eenheid','Invallen op je compounds, telefoons afgeluisterd'],['🪖','Het leger','Militairen en buitenlandse diensten zoeken je'],['🚁','Jacht op jou','Je compound kan elk moment bestormd worden']];
function aanAdd43(n){const K=K43();K.aan=clamp(Math.round(K.aan+n));if(K.truce&&K.truce>=year())K.aan=Math.min(K.aan,59);if(K.aan<60)K.gez=0}
function stc43(k,n){const K=K43();if(K.st.a!==ageY())K.st={a:ageY(),inv:0,opg:0,besl:0};K.st[k]+=n}
const hij43=x=>x.g==='v'?'ze':'hij',zijn43=x=>x.g==='v'?'haar':'zijn',hem43=x=>x.g==='v'?'haar':'hem';
const lc43=t=>t.charAt(0).toLowerCase()+t.slice(1);
function macht43(){const K=K43();let pol=0;for(const x of K.pol){if(x.out||x.vij)continue;pol+=PV43[x.k][5]*(x.omk?1:x.band>=VR43?.5:0)}pol=Math.min(40,pol);
  const m=((S.crim.dirty||0)+Math.max(0,S.money))/(S.cpi||1);const geld=clamp((Math.log10(Math.max(1,m))-5)*6,0,20);
  return Math.round(clamp(pol+kracht43()*.25+geld+Math.min(15,AR42().length*2)))}

// ---------- 43.2 politieke vrienden ----------
// [emoji, titel, wat hij voor je doet, omkopen (×1000), per jaar (×1000), gewicht in je macht, kans op verraad per jaar]
const PV43={burg:['🏛️','De burgemeester','Minder politie in je stad en je gebieden',300,120,6,.06],
  chef:['👮','De politiechef','Waarschuwt je voor een inval',400,150,6,.08],
  min:['⚖️','De minister van Justitie','Kan je uitlevering tegenhouden',2000,800,10,.12],
  gen:['🎖️','Een generaal','Waarschuwt je voordat het leger komt',1200,600,10,.09],
  pres:['👔','De premier','Alles: de staat laat je met rust',8000,3000,20,.1]};
const PRES43={US:'De president',FR:'De president',BR:'De president',MX:'De president',ZA:'De president',TR:'De president',ID:'De president',DE:'De bondskanselier'};
const ST43={vijand:['Vijand','⚠️'],omgekocht:['Omgekocht','💰'],vriend:['Vriend','🤝'],kennis:['Kennis','']};
function polT43(x){if(x.k==='pres')return PRES43[x.cc]||'De premier';if(x.k==='burg')return `De burgemeester van ${x.city}`;return PV43[x.k][1]}
function polCC43(){const out=[S.p.country];for(const a of AR42())if(a.k==='land'&&a.cc&&COUNTRIES[a.cc]&&!out.includes(a.cc))out.push(a.cc);if(S.crim.k43)for(const x of S.crim.k43.pol)if(x.omk&&!x.out&&COUNTRIES[x.cc]&&!out.includes(x.cc))out.push(x.cc);return out}
function polEns43(){const K=K43();for(const cc of polCC43())for(const k of Object.keys(PV43)){if(K.pol.some(x=>x.cc===cc&&x.k===k&&!x.out))continue;if(K.pol.some(x=>x.cc===cc&&x.k===k&&x.out&&year()-(x.oy||0)<3))continue;
  const g=pick(['m','m','v']);const q=mkPerson('politicus',g,S.m-ri(k==='pres'?50:40,k==='pres'?68:62)*12,{country:cc});
  K.pol.push({id:uid(),cc,k,first:q.first,last:q.last,g,band:k==='pres'?5:ri(10,25),omk:0,ch:0,vij:0,y:year(),city:cc===S.p.country?S.p.city:((COUNTRIES[cc].cities||[])[0]||'de hoofdstad')})}}
// vanaf deze band is iemand een vriend (makkelijker gemaakt op verzoek van Thijmen, 10 dec)
const VR43=30;
const polSt43=x=>x.vij?'vijand':x.omk?'omgekocht':x.band>=VR43?'vriend':'kennis';
function polPow43(k,cc){const x=K43().pol.find(y=>y.k===k&&y.cc===(cc||S.p.country)&&!y.out);if(!x||x.vij)return 0;return x.omk?1:x.band>=VR43?.5:0}
const regN43=cc=>['burg','chef','min','gen'].filter(k=>polPow43(k,cc)>0).length;
const polLock43=x=>x.k==='pres'&&regN43(x.cc)<2&&!x.omk&&x.band<VR43;
const fee43=x=>x.omk&&!x.ch&&!x.out?cpiK(PV43[x.k][4]*1000):0;
const vr43=x=>Math.min(.6,PV43[x.k][6]*(x.ch?2:1)*(x.band<VR43?1.5:1)*(lvlA43()>=4?1.4:1)*(x.omk?1:.5));
const omkP43=x=>clamp(.3+x.band/100+pol28(x.cc).kp*.4+macht43()/400-(x.k==='pres'?.15:0),.1,.95);
function polAct43(x,a){const T=PV43[x.k],K=K43();S.acts[`p43${a}${x.id}`]=1;S.acts['p43c'+x.id]=1;const nm=`${x.first} ${x.last}`,Hij=cap(hij43(x));
  const jet=K.fl.some(f=>f.k==='jet'&&f.klaar<=year());
  const up=v=>{v=Math.round(v*(x.vij?.5:1)+(jet?2:0));x.band=clamp(x.band+v);if(x.vij&&x.band>=30)x.vij=0;return v};
  if(a==='feest'){payDirty(cpiK(30000));const fz=K.cp.some(c=>c.b.feest);const v=up(ri(10,18)*(fz?1.5:1));aanAdd43(2);return `${nm} komt naar ${pick(K.cp).n}. ${fz?'Een feest bij het zwembad, tot diep in de nacht.':'Een lange avond met goede wijn.'} Jullie band: +${v}%.`}
  if(a==='cad'){payDirty(cpiK(T[3]*100));const v=up(ri(12,20));return `${pick(['Een horloge van een ton.','Een week op een jacht.',`Een schilderij voor ${zijn43(x)} kantoor.`,'Een nieuwe auto, op naam van een neef.'])} ${nm} bedankt je uitgebreid. Jullie band: +${v}%.`}
  if(a==='camp'){payDirty(cpiK(T[3]*300));const v=up(ri(25,35));return `Via een stichting en drie bv's betaal je de campagne van ${nm}. ${Hij} weet wie ${hem43(x)} heeft geholpen. Jullie band: +${v}%.`}
  if(a==='omk'){const p=omkP43(x);payDirty(cpiK(T[3]*1000));
    if(chance(p)){x.omk=1;x.band=clamp(x.band+10);repAdd(x.k==='pres'?20:8);MS(`Kocht ${lc43(polT43(x))} om`,x.k==='pres'?2:1);return `${nm} pakt de koffer aan. ${polT43(x)} werkt voortaan voor jou. Elk jaar kost het ${fmt(cpiK(T[4]*1000))}.`}
    x.band=clamp(x.band-15);aanAdd43(8);dosAdd('tip','poging tot omkoping van een politicus');
    if(chance(.08)){Q.push({id:'s_trial',c:{w:'omkoping van een politicus',m:ri(24,60)}});return `${nm} weigert, en stapt naar de recherche. Er komt een rechtszaak.`}
    return `${nm} schuift de koffer terug. "Ik ben niet te koop." Je bent het geld kwijt, en de staat kijkt nu nog beter.`}
  if(a==='chan'){const p=clamp(.45+(hasNet('recherche')?.15:0)+(macht43()>=60?.1:0),.2,.8);
    if(chance(p)){x.omk=1;x.ch=1;x.band=Math.max(5,x.band-30);return `Je laat ${nm} een map zien. Foto's, bankafschriften, een naam die niemand mag weten. ${Hij} wordt bleek, en werkt voortaan voor jou. Gratis, maar met haat.`}
    x.vij=1;x.band=0;aanAdd43(15);return `${nm} laat zich niet chanteren en gaat in de aanval: in elk interview valt jouw naam. De staat kijkt nu nog beter.`}
  if(a==='weg'){const was=x.omk;x.omk=0;x.ch=0;x.band=clamp(x.band-20);
    if(was&&x.band<VR43&&chance(.35)){const v=dosAdd('getuige','een politicus praat');aanAdd43(10);return `${nm} is woedend dat de enveloppen stoppen, en vertelt een journalist alles. Je dossier groeit: +${v}%.`}
    return `Je laat ${nm} los. ${Hij} is je niets meer verschuldigd.`}
  return ''}
function polMenu43(x){const T=PV43[x.k],K=K43(),st=polSt43(x),lock=polLock43(x),nm=`${x.first} ${x.last}`,jl=inJail();const done=a=>!!S.acts[`p43${a}${x.id}`];
  const go=a=>()=>doAct(polT43(x),()=>polAct43(x,a),true,T[0]);
  const feest=cpiK(30000),gift=cpiK(T[3]*100),camp=cpiK(T[3]*300),omk=cpiK(T[3]*1000);
  const ch=lock||jl?[]:[
    {t:'🍷 Op je compound uitnodigen',s:!K.cp.length?'Je hebt nog geen compound':done('feest')?'Dit jaar al gedaan':`${fmt(feest)} · een avond die ${hij43(x)} niet vergeet`,dis:!K.cp.length||done('feest')||!canPay(feest),on:go('feest')},
    {t:'🎁 Dure cadeaus',s:done('cad')?'Dit jaar al gedaan':`${fmt(gift)} · jullie band wordt beter`,dis:done('cad')||!canPay(gift),on:go('cad')},
    {t:'🗳️ Campagne betalen',s:done('camp')?'Dit jaar al gedaan':`${fmt(camp)} · ${hij43(x)} staat bij je in het krijt`,dis:done('camp')||!canPay(camp),on:go('camp')},
    ...(x.omk?[]:[
      {t:'💰 Omkopen',s:x.vij?`${cap(hij43(x))} is je vijand`:x.band<10?'Eerst een betere band (10%)':done('omk')?'Dit jaar al geprobeerd':`${fmt(omk)} en daarna ${fmt(cpiK(T[4]*1000))} per jaar · kans ${Math.round(omkP43(x)*100)}%`,dis:!!x.vij||x.band<10||done('omk')||!canPay(omk),on:go('omk')},
      {t:'📁 Chanteren',s:x.vij?`${cap(hij43(x))} is je vijand`:done('chan')?'Dit jaar al geprobeerd':'Gratis als het lukt. Mislukt het, dan heb je een vijand',dis:!!x.vij||done('chan'),on:go('chan')}]),
    ...(x.omk||x.band>=VR43?[{t:'🚪 Laten vallen',s:x.omk?'Geen enveloppen meer':'Je zoekt geen contact meer',on:go('weg')}]:[])];
  const info=x.vij?`${cap(hij43(x))} werkt tegen je: elk jaar meer aandacht van de staat.`:x.omk||x.band>=VR43?`Kans op verraad: ${Math.round(vr43(x)*100)}% per jaar.`:'';
  modal({title:polT43(x),em:T[0],cat:'Politieke vrienden',text:`${nm} · ${ST43[st][0].toLowerCase()} · band ${x.band}%. ${T[2]}.${x.ch?' Gechanteerd: werkt gratis, maar haat je.':x.omk?` Kost ${fmt(fee43(x))} per jaar.`:''} ${info}${lock?' Eerst 2 vrienden in de regering (burgemeester, politiechef, minister, generaal). Dan wil '+hij43(x)+' met je praten.':''}${jl?' Vanuit de cel kun je niets regelen.':''}`,
    choices:opts(ch.map(c=>({...c,on:()=>{closeModal();c.on()}})))})}
let POLCC43=null;
function chips43(el,list,cur,set){const box=document.createElement('div');box.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px';
  for(const [k,t] of list){const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',cur===k?'true':'false');
    b.style.cssText=`min-height:36px;padding:6px 12px;border-radius:18px;border:1px solid ${cur===k?'#2b9cf2':'#dbe6f1'};background:${cur===k?'#2b9cf2':'#fff'};color:${cur===k?'#fff':'#1f2a3c'};font-weight:800;font-family:inherit;font-size:14px`;b.onclick=()=>{set(k);refreshSheet()};box.appendChild(b)}el.appendChild(box)}
function sheetPol43(el){polEns43();const K=K43(),ccs=polCC43();if(!ccs.includes(POLCC43))POLCC43=ccs[0];const cc=POLCC43;
  const act=K.pol.filter(x=>!x.out&&(x.omk||x.band>=VR43)).length;const fees=K.pol.reduce((s,x)=>s+fee43(x),0);
  card(el,`<h3>🏛️ Politieke vrienden</h3><span class="muted">${act} ${act===1?'vriend':'vrienden'} · ${fmt(fees)} omkoopgeld per jaar. Vrienden en omgekochte politici maken je machtiger en houden de staat van je af. Maar elk van hen kan je ook verraden.</span>`);
  if(ccs.length>1)chips43(el,ccs.map(c=>[c,`${flagOf(c)} ${COUNTRIES[c].n}`]),cc,k=>{POLCC43=k});
  const s=sec(el,`${flagOf(cc)} ${COUNTRIES[cc].n}`);
  for(const k of Object.keys(PV43)){const x=K.pol.find(y=>y.cc===cc&&y.k===k&&!y.out);if(!x){row(s,{ic:PV43[k][0],t:PV43[k][1],s:'Er zit nog niemand nieuw op deze plek',dis:true});continue}
    const st=polSt43(x),lock=polLock43(x);
    row(s,{ic:PV43[k][0],t:polT43(x),s:`${x.first} ${x.last} · ${ST43[st][0].toLowerCase()} · band ${x.band}%${lock?' · 🔒 eerst 2 vrienden in de regering':x.omk||x.band>=VR43?' · '+lc43(PV43[k][2]):''}`,r:ST43[st][1],dots:true,on:()=>polMenu43(x)})}
  if(cc===S.p.country){const N=NET38().filter(x=>!x.out&&['wethouder','kamerlid'].includes(x.k));for(const x of N)row(s,{ic:NT38[x.k][0],t:NT38[x.k][1],s:`${x.first} ${x.last} · uit je netwerk · ${lc43(NT38[x.k][2])}`,dis:true})}
  const old=K.pol.filter(x=>x.out&&x.cc===cc).slice(-4);if(old.length){const o=sec(el,'Vroeger');for(const x of old)row(o,{ic:PV43[x.k][0],t:`${x.first} ${x.last}`,s:x.out==='gevlucht'?'naar het buitenland':x.out==='zwijgt'?'zwijgt, maar werkt niet meer voor je':'heeft je verraden',dis:true})}}

// ---------- 43.3 compounds ----------
// [emoji, naam, uitleg, kosten (×1000), veilig, luxe, valt op]
const CPX43={muur:['🧱','Hoge muren en een poort','+15 veilig · +5 valt op',400,15,0,5],toren:['📹',"Camera's en wachttorens",'+15 veilig · +5 valt op',600,15,0,5],
  bunker:['🛖','Bunker','Schuilen bij een inval of een aanslag',2000,20,0,0],tunnel:['🕳️','Ontsnappingstunnels','Weg zonder dat iemand het ziet',1500,10,0,0],
  baan:['🛬','Landingsbaan','Je vliegtuigen landen hier · +15 valt op',3000,0,5,15],heli:['🚁','Helikopterplatform','Snel weg als het misgaat',1000,5,5,5],
  zoo:['🦒','Eigen dierentuin','+25 luxe · +15 valt op',4000,0,25,15],feest:['🍾','Zwembad en feestzaal','Feesten voor je politieke vrienden',1200,0,15,5]};
const cpSum43=(c,i)=>Object.keys(c.b||{}).reduce((s,k)=>s+(c.b[k]&&CPX43[k]?CPX43[k][i]:0),0);
const cpV43=c=>Math.min(99,20+cpSum43(c,4)),cpL43=c=>Math.min(99,25+cpSum43(c,5)),cpO43=c=>Math.min(99,10+cpSum43(c,6));
const cpEm43=cc=>['BR','MX','ES','IT','TR','MA','ID','AU','ZA'].includes(cc)?'🌴':'🏰';
const cpPrice43=cc=>cpiK((['BR','MX','ZA','MA','ID','TR'].includes(cc)?1000:2000)*1000);
function cpName43(cc,city){const t=['BR','MX'].includes(cc)?'Hacienda':['US','CA','AU'].includes(cc)?'Ranch':cc==='ZA'?'Boerderij':['ES','IT','TR','MA','ID','JP','FR'].includes(cc)?'Villa':'Landgoed';return `${t} bij ${city}`}
const sbar43=(ic,t,v,col)=>`<div class="stat"><span>${ic} ${t}</span><span></span><span class="v">${v}%</span>${bar(v,col)}</div>`;
const home43=()=>K43().cp.find(c=>c.cc===S.p.country)||null;
const cp43=id=>K43().cp.find(c=>c.id===id);
function newCp43(){const K=K43();const ccs=polCC43();
  modal({title:'Een nieuwe compound',em:'🏰',cat:'Het kartel',text:'Een stuk grond met een huis, ver van nieuwsgierige buren. Daarna bouw je er zelf alles bij.',choices:opts(ccs.map(cc=>{const k=cpPrice43(cc);const has=K.cp.filter(c=>c.cc===cc).length;
    return {t:`${flagOf(cc)} ${COUNTRIES[cc].n}`,s:`${fmt(k)}${has?` · je hebt er al ${has}`:''}${cc===S.p.country?' · waar je woont':''}`,dis:!canPay(k),on:()=>{closeModal();
      const used=K.cp.map(c=>c.city);const city=pick(((COUNTRIES[cc].cities)||['het platteland']).filter(c=>!used.includes(c)))||pick(COUNTRIES[cc].cities||['het platteland']);
      doAct('Een compound',()=>{S.acts.cp43=1;payDirty(k);const c={id:uid(),cc,city,n:cpName43(cc,city),em:cpEm43(cc),b:{},y:year(),inv:k};K.cp.push(c);aanAdd43(3);repAdd(5);MS(`Kocht ${lc43(c.n)}`,1);
        return `${c.n} is van jou: hectares grond, een lange oprijlaan en een huis met twaalf slaapkamers. Bouw er muren omheen voordat iemand anders het doet.`},true,'🏰')}}}))})}
function sheetCps43(el){const K=K43();
  card(el,`<h3>🏰 Compounds</h3><span class="muted">Je eigen landgoederen. Hoe veiliger, hoe groter je kans bij een inval of aanslag. Maar alles wat je bouwt, valt ook op.</span>`);
  const s=sec(el,K.cp.length?'Jouw compounds':'');if(!K.cp.length)empty(s,'Nog geen compound.');
  for(const c of K.cp)row(s,{ic:c.em,t:c.n,s:`${flagOf(c.cc)} ${COUNTRIES[c.cc].n} · veilig ${cpV43(c)}% · luxe ${cpL43(c)}% · valt op ${cpO43(c)}%`,dots:true,on:()=>openSheet(c.n,el=>sheetCp43(el,c.id),true)});
  row(s,{ic:'➕',t:'Een nieuwe compound',s:K.cp.length>=4?'Je hebt er al 4':S.acts.cp43?'Dit jaar al gedaan':'In je eigen land of waar je een filiaal hebt',dis:K.cp.length>=4||!!S.acts.cp43||inJail(),dots:true,on:newCp43})}
function sheetCp43(el,id){const c=cp43(id);if(!c){empty(el,'Deze compound is niet meer van jou.');return}const up=Math.round((c.inv||0)*.03);
  card(el,`<h3>${c.em} ${he(c.n)}</h3><span class="muted">${flagOf(c.cc)} ${COUNTRIES[c.cc].n} · sinds ${c.y} · onderhoud en personeel ${fmt(up)} per jaar</span>${sbar43('🛡️','Veilig',cpV43(c),'var(--good)')}${sbar43('✨','Luxe',cpL43(c),'var(--brand)')}${sbar43('👀','Valt op',cpO43(c),'var(--warn)')}`);
  const s=sec(el,'Bouwen');
  for(const [k,T] of Object.entries(CPX43)){if(c.b[k]){row(s,{ic:T[0],t:T[1],s:`✓ Gebouwd · ${T[2]}`,cls:'cur'});continue}const kost=cpiK(T[3]*1000);
    row(s,{ic:T[0],t:T[1],s:`${fmt(kost)} · ${T[2]}`,dis:!canPay(kost)||inJail(),dots:true,on:()=>doAct(T[1],()=>{payDirty(kost);c.b[k]=1;c.inv=(c.inv||0)+kost;aanAdd43(Math.round(T[6]/8));
      return {muur:'Drie meter hoog, met prikkeldraad erbovenop. Niemand komt er meer zomaar in.',toren:"Overal camera's, en op elke hoek een toren met een man met een verrekijker.",bunker:'Onder de wijnkelder: beton, een stalen deur, eten en water voor maanden.',tunnel:'Een tunnel van twee kilometer, naar een schuur waar altijd een auto klaarstaat.',baan:'Een strook asfalt tussen de velden. Vanaf nu landen je vliegtuigen hier.',heli:'Een platform op het dak. Een helikopter staat dag en nacht klaar.',zoo:'Giraffen, zebra\'s en een nijlpaard. Kinderen uit de buurt mogen op zondag kijken.',feest:'Een zwembad, een bar en een zaal voor tweehonderd gasten. Politici komen graag.'}[k]},true,T[0])})}
  const m=sec(el,'Meer');row(m,{ic:'🗑️',t:'De compound opgeven',s:'Je raakt hem kwijt, met alles wat je hebt gebouwd',dots:true,on:()=>ask('Opgeven?',`${c.n} is daarna niet meer van jou.`,'Opgeven',()=>{const K=K43();K.cp=K.cp.filter(x=>x!==c);syncFl43();closeSheet();toast('Compound opgegeven')})})}

// ---------- 43.4 je eigen leger ----------
// [emoji, meervoud, enkelvoud, uitleg, kosten (×1000; lijfwachten en soldaten per jaar, auto's eenmalig)]
const LG43={lw:['🕶️','Lijfwachten','Lijfwacht','Beschermen jou tegen aanslagen',60],sd:['🪖','Soldaten','Soldaat','Verdedigen je compounds en gebieden',50],au:['🚙',"Gepantserde auto's",'Gepantserde auto','Veiliger onderweg',250]};
const QM43=[.7,1,1.5],QW43=[.7,1,1.8],QT43=['Straatjongens','Getraind','Oud-militairen'],QU43=['Goedkoop, maar ze lopen weg als het heet wordt.','Een goede balans tussen kosten en kracht.','Duur en sterk. Valt meer op bij de staat.'];
function kracht43(){const g=K43().lg;return Math.min(99,Math.round((g.lw*1.2+g.sd+g.au*2)*QM43[g.q==null?1:g.q]*1.1))}
function dreig43(){let r=0;for(const a of AR42()){const v=rv42(a);if(v)r=Math.max(r,v.str)}return clamp(Math.round(r*.6+(lvlA43()-1)*10+K43().pol.filter(x=>x.vij&&!x.out).length*5),5,99)}
const lgPay43=()=>{const g=K43().lg;return Math.round((g.lw*60000+g.sd*50000)*QW43[g.q==null?1:g.q]*(S.cpi||1))+g.au*cpiK(10000)};
function rvName43(){const r=AR42().map(a=>rv42(a)).filter(Boolean);return r.length?pick(r).n:pick(RIV42)[0]}
function lgAdd43(k,n){const g=K43().lg;if(k==='au'){const c=cpiK(LG43.au[4]*1000)*n;if(!canPay(c)){toast('Je hebt het geld niet');return false}payDirty(c)}g[k]=Math.max(0,(g[k]||0)+n);return true}
function stepLg43(el,k){const g=K43().lg,T=LG43[k],n=g[k]||0;const d=document.createElement('div');d.className='card';d.style.cssText='display:flex;flex-direction:row;align-items:center;gap:10px;padding:10px 12px';
  const sub=k==='au'?`${T[3]} · ${fmt(cpiK(T[4]*1000))} per stuk`:`${T[3]} · ${fmt(Math.round(T[4]*1000*QW43[g.q==null?1:g.q]*(S.cpi||1)))} per persoon per jaar`;
  d.innerHTML=`<span style="font-size:22px">${T[0]}</span><span style="flex:1;min-width:0"><b>${T[1]}: ${n}</b><small class="muted" style="display:block">${he(sub)}</small></span><button aria-label="Een ${T[2].toLowerCase()} minder" style="flex:none;width:44px;height:44px;border-radius:50%;border:none;background:#e8f3fd;color:#1477c8;font-size:24px;font-weight:800;font-family:inherit">−</button><button aria-label="Een ${T[2].toLowerCase()} meer" style="flex:none;width:44px;height:44px;border-radius:50%;border:none;background:#2b9cf2;color:#fff;font-size:24px;font-weight:800;font-family:inherit">+</button>`;
  el.appendChild(d);const [bm,bp]=d.querySelectorAll('button');bm.disabled=!n;if(!n)bm.style.opacity=.4;if(inJail()){bp.disabled=true;bp.style.opacity=.4}
  bm.onclick=()=>{g[k]=Math.max(0,n-1);refreshSheet()};bp.onclick=()=>{if(lgAdd43(k,1))refreshSheet()}}
function bulkLg43(){if(inJail()){toast('Niet vanuit de cel');return}const g=K43().lg;
  modal({title:'Veel tegelijk',em:'🪖',cat:'Je eigen leger',text:'',choices:opts(Object.entries(LG43).map(([k,T])=>({t:`${T[0]} ${T[1]}`,s:`Nu ${g[k]||0} · ${T[3]}`,on:()=>{closeModal();const per=k==='au'?cpiK(T[4]*1000):Math.round(T[4]*1000*QW43[g.q==null?1:g.q]*(S.cpi||1));
    const max=k==='au'?Math.floor(((S.crim.dirty||0)+Math.max(0,S.money))/per):BULKMAX42;
    askN42({title:`${T[1]} erbij`,em:T[0],max,none:'Je hebt het geld niet',q:`Hoeveel ${T[1].toLowerCase()} neem je erbij?`,go:k==='au'?'Kopen':'Aannemen',sub:n=>k==='au'?`${fmt(n*per)} in één keer`:`${fmt(n*per)} per jaar`,
      cb:n=>doAct(T[1],()=>{if(!lgAdd43(k,n))return null;aanAdd43(Math.round(n/(k==='au'?10:25)));return k==='au'?`${n} ${n===1?'gepantserde auto staat':"gepantserde auto's staan"} klaar. Kogelvrij glas, deuren van staal.`:`${n} ${n===1?lc43(T[2]):lc43(T[1])} ${n===1?'meldt zich':'melden zich'}. Samen kosten ze ${fmt(n*per)} per jaar.`},true,T[0])})}})))})}
function sheetLg43(el){const K=K43(),g=K.lg,kr=kracht43(),dr=dreig43();
  card(el,`<h3>🪖 Je eigen leger</h3><span class="muted">${g.lw+g.sd} man · ${fmt(lgPay43())} per jaar</span><div class="stat"><span>💪 Jouw kracht</span><span></span><span class="v">${kr}%</span>${bar(kr,'var(--brand)')}</div><div class="stat"><span>⚔️ Dreiging</span><span></span><span class="v">${dr}%</span>${bar(dr,'var(--bad)')}</div><span class="muted">${kr>=dr?'Je bent sterker dan wie je bedreigt. Een aanslag wordt lastig.':'Wie je bedreigt is sterker dan jij. De kans op een aanslag is groot.'} Je rivalen en de staat tellen mee.</span>`);
  const s=sec(el,'Je mannen');for(const k of Object.keys(LG43))stepLg43(s,k);
  row(s,{ic:'➕',t:'Veel tegelijk',s:'Lijfwachten, soldaten of auto\'s, zoveel als je wilt',dis:inJail(),dots:true,on:bulkLg43});
  {const box=document.createElement('div');box.className='card';const q=g.q==null?1:g.q;
    box.innerHTML=`<label for="q43" style="display:flex;justify-content:space-between;font-weight:800"><span>Wie neem je aan?</span><span id="q43t">${QT43[q]}</span></label><input id="q43" type="range" min="0" max="2" step="1" value="${q}" style="width:100%;height:32px;accent-color:#2b9cf2"><div class="muted" id="q43u">${QU43[q]}</div>`;
    s.appendChild(box);const rg=box.querySelector('#q43');rg.addEventListener('input',()=>{const v=+rg.value;box.querySelector('#q43t').textContent=QT43[v];box.querySelector('#q43u').textContent=QU43[v]});rg.addEventListener('change',()=>{g.q=+rg.value;refreshSheet()})}
  const a=sec(el,'Acties');const rv=AR42().filter(x=>rv42(x));const jl=inJail();
  row(a,{ic:'⚔️',t:'Een rivaal aanvallen',s:!rv.length?'Je hebt geen rivalen in je gebieden':S.acts.lg43a?'Dit jaar al gedaan':!g.sd?'Je hebt soldaten nodig':'Win zijn gebied, of verlies mannen',dis:!rv.length||!!S.acts.lg43a||!g.sd||jl,dots:true,on:()=>modal({title:'Welke rivaal?',em:'⚔️',cat:'Je eigen leger',text:'',choices:opts(rv.slice(0,8).map(x=>{const r=rv42(x);return {t:`${r.em} ${r.n}`,s:`in ${x.n} · sterkte ${r.str} tegen jouw kracht ${kr}`,on:()=>{closeModal();doAct('Aanval',()=>{S.acts.lg43a=1;const p=clamp(.3+(kr-r.str)/100,.1,.9);aanAdd43(8);
      if(chance(p)){if(x.k==='wijk')x.rvId=null;else x.rv=null;x.gr=clamp(x.gr+25);repAdd(8);const l=Math.min(g.sd,ri(0,3));g.sd-=l;return `Je mannen vallen ${r.n} aan in ${x.n}. Na een nacht is het voorbij: ${r.n} is weg${l?`, en jij bent ${l} ${l===1?'soldaat':'soldaten'} kwijt`:''}.`}
      const l=Math.min(g.sd,ri(3,10));g.sd-=l;x.gr=clamp(x.gr-15);aanAdd43(2);if(chance(.15)&&g.lw)g.lw--;return `${r.n} was voorbereid. Je verliest ${l} ${l===1?'soldaat':'soldaten'} en je greep op ${x.n} wordt minder.`},true,'⚔️')}}}))})});
  row(a,{ic:'🛡️',t:'Bewaking verdubbelen',s:S.acts.k43dub?'Staat al aan voor dit jaar':!g.lw?'Je hebt lijfwachten nodig':`${fmt(Math.round(g.lw*60000*QW43[g.q==null?1:g.q]*(S.cpi||1)))} · dit jaar veel minder kans op een aanslag`,dis:!!S.acts.k43dub||!g.lw||jl,on:()=>doAct('Bewaking',()=>{const k=Math.round(g.lw*60000*QW43[g.q==null?1:g.q]*(S.cpi||1));payDirty(k);S.acts.k43dub=1;return 'Twee keer zoveel mannen om je heen, een andere route elke dag. Niemand weet waar je slaapt.'},true,'🛡️')});
  row(a,{ic:'🕵️',t:'Een verrader zoeken',s:S.acts.lg43v?'Dit jaar al gedaan':'Zit er iemand van de politie tussen je mensen?',dis:!!S.acts.lg43v||jl,on:()=>doAct('Een verrader',()=>{S.acts.lg43v=1;const m=typeof moleP38==='function'&&moleP38();if(m&&chance(.55)){S.crim.mol38.found=1;return `Je mannen houden iedereen een week in de gaten. Bij ${m.p.first} klopt het niet. Kijk bij je netwerk wat je ermee doet.`}return m?'Niemand valt op. Of de verrader is slimmer dan je mannen.':'Een week lang alles nagelopen. Niemand praat met de politie.'},true,'🕵️')});
  card(el,`<span class="muted">Een groot leger valt op: de aandacht van de staat stijgt sneller. Kun je je mannen niet betalen, dan loopt de helft weg.</span>`)}

// ---------- 43.5 je vloot ----------
// [emoji, naam, uitleg, prijs (×1000), namen]
const FL43={cessna:['🛩️','Klein vliegtuig','Heeft een landingsbaan op een compound nodig',1500,['De Kolibrie','Condor','Pelikaan','De Zwaluw','Albatros']],
  jet:['✈️','Zakenjet','Snel vluchten, en indruk maken op politici',12000,['De Valk','Air Kartel','De Vrijheid']],
  sub:['🌊','Duikboot','Klaar na een jaar · kan zinken',4000,['La Sardina','Het Spook','Nautilus','De Walvis']],
  speed:['🚤','Speedboot','Voor korte stukken over zee',300,['Bliksem','Zeemeeuw','Turbo','De Pijl']]};
WAY40.vliegtuig=['🛩️','Vliegtuig',0,[250,450],.09,0];WAY40.duikboot=['🌊','Duikboot',0,[600,1100],.06,0];
// een nieuwe route via de haven biedt geen vliegtuigen of duikboten aan: die zet je in vanuit je vloot
newRt40=(f=>function(){const sv={vliegtuig:WAY40.vliegtuig,duikboot:WAY40.duikboot};delete WAY40.vliegtuig;delete WAY40.duikboot;try{return f.apply(this,arguments)}finally{Object.assign(WAY40,sv)}})(newRt40);
const flWay43=k=>k==='cessna'?'vliegtuig':k==='sub'?'duikboot':k==='speed'?'boot':null;
function syncFl43(){if(!S.crim.k43)return;const K=K43(),E_=EMP();for(const f of K.fl)if(f.rt&&!E_.rt.some(r=>r.id===f.rt))f.rt=null;E_.rt=E_.rt.filter(r=>!r.fl||K.fl.some(f=>f.id===r.fl));
  for(const f of K.fl)if(f.k==='cessna'&&f.rt&&!K.cp.some(c=>c.b.baan)){E_.rt=E_.rt.filter(r=>r.id!==f.rt);f.rt=null}}
function flRoute43(f){const K=K43();const w=flWay43(f.k);const go=(l,port)=>doAct('Op een route',()=>{const r={id:uid(),w,l,port,ins:0,v:0,stil:0,y:year(),keep:0,fl:f.id};EMP().rt.push(r);f.rt=r.id;aanAdd43(3);
    return `${f.n} vertrekt voor het eerst. ${f.k==='cessna'?`Laag over zee, en dan op je eigen landingsbaan bij ${port}.`:f.k==='sub'?'Onder water, onzichtbaar voor de kustwacht.':'Volgas over het water, in het donker.'}`},true,FL43[f.k][0]);
  const pickL=port=>modal({title:'Wat vervoert hij?',em:FL43[f.k][0],cat:f.n,text:'',choices:opts(['coke','hasj'].map(l=>({t:`${LAD40[l][0]} ${LAD40[l][1]}`,s:`Uit ${LAD40[l][2]}`,on:()=>{closeModal();go(l,port)}})))});
  if(f.k==='cessna'){const B=K.cp.filter(c=>c.b.baan);if(!B.length){toast('Bouw eerst een landingsbaan op een compound');return}if(B.length===1){pickL(B[0].n);return}
    modal({title:'Waar landt hij?',em:'🛬',cat:f.n,text:'',choices:opts(B.map(c=>({t:c.n,s:COUNTRIES[c.cc].n,on:()=>{closeModal();pickL(c.n)}})))});return}
  pickL(f.k==='sub'?`de kust bij ${PORT40[S.p.country]||'de haven'}`:`het strand bij ${PORT40[S.p.country]||'de haven'}`)}
function flMenu43(f){const K=K43(),T=FL43[f.k],r=f.rt&&EMP().rt.find(x=>x.id===f.rt);const ready=f.klaar<=year();const back=Math.round(cpiK(T[3]*1000)*.4);
  modal({title:f.n,em:T[0],cat:'Je vloot',text:`${T[1]} · ${!ready?`klaar in ${f.klaar}`:r?`vliegt nu op ${LAD40[r.l][1].toLowerCase()} uit ${LAD40[r.l][2]} → ${r.port}`:f.k==='jet'?'staat klaar voor als je weg moet':'staat stil'}.`,choices:opts([
    ...(f.k!=='jet'&&ready&&!r?[{t:'🧭 Op een route zetten',s:f.k==='cessna'&&!K.cp.some(c=>c.b.baan)?'Bouw eerst een landingsbaan op een compound':'Je eigen smokkelroute',dis:(f.k==='cessna'&&!K.cp.some(c=>c.b.baan))||inJail(),on:()=>{closeModal();flRoute43(f)}}]:[]),
    ...(r?[{t:'⏹️ Van de route halen',s:'Hij staat daarna stil',on:()=>{closeModal();EMP().rt=EMP().rt.filter(x=>x!==r);f.rt=null;toast(`${f.n} staat stil`);refreshSheet()}}]:[]),
    {t:'💶 Verkopen',s:`Je krijgt ${fmt(back)} terug`,on:()=>{closeModal();doAct('Verkopen',()=>{K.fl=K.fl.filter(x=>x!==f);syncFl43();dirtyIn(back,1);return `${f.n} is verkocht aan een man die geen vragen stelt. Je krijgt ${fmt(back)} zwart geld.`},true,'💶')}}])})}
function buyFl43(k){const K=K43(),T=FL43[k],kost=cpiK(T[3]*1000);doAct(T[1],()=>{S.acts.fl43=(S.acts.fl43||0)+1;payDirty(kost);const used=K.fl.map(f=>f.n);const n=pick(T[4].filter(x=>!used.includes(x)))||`${pick(T[4])} ${K.fl.length+1}`;
  K.fl.push({id:uid(),k,n,y:year(),klaar:k==='sub'?year()+1:year(),rt:null});aanAdd43(k==='jet'?0:2);
  return k==='sub'?`In een loods in de jungle bouwen ze ${n}. Over een jaar is hij klaar.`:k==='jet'?`${n} staat klaar op een privévliegveld. Leren stoelen, een bar, en een piloot die geen vragen stelt.`:k==='cessna'?`${n} is van jou. Een klein toestel dat laag kan vliegen.`:`${n} ligt klaar in een haventje. Snel, en bijna niet te zien in het donker.`},true,T[0])}
function sheetFl43(el){syncFl43();const K=K43();const rts=K.fl.filter(f=>f.rt).length;
  card(el,`<h3>✈️ Vliegtuigen en duikboten</h3><span class="muted">Smokkelen buiten de haven om: minder kans op een vangst. ${rts?`${rts} ${rts===1?'toestel vliegt':'toestellen varen of vliegen'} op een eigen route.`:''} Onderhoud: 3% van de prijs per jaar.</span>`);
  const s=sec(el,'Je vloot');if(!K.fl.length)empty(s,'Nog niets. Koop hieronder je eerste toestel.');
  for(const f of K.fl){const T=FL43[f.k],r=f.rt&&EMP().rt.find(x=>x.id===f.rt);row(s,{ic:T[0],t:`${f.n} · ${lc43(T[1])}`,s:f.klaar>year()?`In aanbouw · klaar in ${f.klaar}`:r?`${LAD40[r.l][2]} → ${r.port} · vangstkans ${Math.round(rtRisk40(r)*100)}%`:f.k==='jet'?'Voor jezelf: snel weg als het moet':'Staat stil · tik om op een route te zetten',dots:true,on:()=>flMenu43(f)})}
  const B=K.cp.filter(c=>c.b.baan);card(el,`<b>🛬 Landingsbanen</b><div class="muted">${B.length?B.map(c=>c.n).join(' · '):'Nog geen. Bouw er een op een compound: dan kunnen je vliegtuigen landen.'}</div>`);
  const k=sec(el,'Kopen');for(const [key,T] of Object.entries(FL43)){const kost=cpiK(T[3]*1000);
    row(k,{ic:T[0],t:T[1],s:K.fl.length>=8?'Je vloot is vol (8)':(S.acts.fl43||0)>=2?'Dit jaar al twee gekocht':`${fmt(kost)} · ${T[2]}`,dis:!canPay(kost)||inJail()||K.fl.length>=8||(S.acts.fl43||0)>=2,dots:true,on:()=>buyFl43(key)})}
  card(el,`<span class="muted">Een vangst kost je de lading en soms het toestel. Een gevonden landingsbaan of duikboot zet de staat op jouw spoor.</span>`)}
function flLoss43(fl,r){const K=K43();aanAdd43(5);if(!chance(fl.k==='cessna'?.6:.5))return '';K.fl=K.fl.filter(x=>x!==fl);EMP().rt=EMP().rt.filter(x=>x.id!==r.id);
  if(fl.k==='cessna'){let t=` ${fl.n} wordt in beslag genomen.`;if(chance(.5)){aanAdd43(8);t+=' En ze weten nu waar je landingsbaan ligt.'}return t}
  if(fl.k==='sub')return ` ${fl.n} ${chance(.5)?'zinkt voor de kust. De bemanning wordt opgepikt.':'wordt naar de haven gesleept.'} Je bent hem kwijt.`;
  return ` ${fl.n} wordt in beslag genomen.`}
if(EV.e40_vangst){const E0=EV.e40_vangst,x0=E0.x;
  E0.x=c=>{const r=EMP().rt.find(y=>y.id===c.id);if(r&&(r.w==='vliegtuig'||r.w==='duikboot')){const G=LAD40[r.l];return r.w==='vliegtuig'?`Bij ${r.port} staat de politie al te wachten als je vliegtuig landt. ${G[1]} in de laadruimte. Het is jouw lading.`:`De kustwacht onderschept een duikboot voor de kust. ${G[1]} aan boord. Het is jouw lading.`}return typeof x0==='function'?x0(c):x0};
  for(const c of E0.ch){const f=c[1];c[1]=function(cx){const r=EMP().rt.find(y=>y.id===cx.id);const fl=r&&r.fl&&S.crim.k43?K43().fl.find(z=>z.id===r.fl):null;let t=f.apply(this,arguments);if(fl&&typeof t==='string')t+=flLoss43(fl,r);return t}}}

// ---------- 43.6 uitlevering ----------
const uxOk43=()=>S.p.country!=='US'&&!S.crim.fled;
function kansU43(){const u=K43().ux;if(!u)return 0;const o=u.on||{};let k=u.base-(o.adv?10:0)-(o.min||0)-(o.pres?40:0)-(o.dreig||0);return clamp(Math.round(k),5,95)}
function uxStart43(){const K=K43();if(K.ux||!uxOk43())return false;K.ux={st:'verzoek',y:year(),dl:year()+2,base:clamp(Math.round(60*pol28().uit+(lvlA43()-3)*8),15,90),on:{}};MS('De VS vroegen om je uitlevering',1);return true}
const uxReq43=()=>!S.crim.k43||K43().ux||!uxOk43()?0:[0,0,.04,.12,.25,.4][lvlA43()]*(1-.5*polPow43('min'))*(1-.7*polPow43('pres'));
function ownCel43(){const K=K43();K.ux=null;jail(60,'drugshandel (eigen gevangenis)');const J=S.crim.jail;
  if(J){J.k43=1;J.type='open';J.name='Je eigen gevangenis op de heuvel';for(let i=S.log.length-1;i>=Math.max(0,S.log.length-8);i--)if(/^Je wordt overgebracht naar/.test(S.log[i].t)){S.log[i].t='Je wordt overgebracht naar je eigen gevangenis op de heuvel. Je hebt hem zelf laten bouwen, en je kiest je eigen bewakers.';break}}
  K.aan=Math.min(K.aan,20);K.gez=0;MS('Ging vast in een eigen gevangenis',2)}
function fleeNow43(){const K=K43(),C=S.crim;const pool=Object.keys(COUNTRIES).filter(x=>x!==S.p.country&&x!=='US'&&POL28[x]).sort((a,b)=>POL28[a].uit-POL28[b].uit).slice(0,3);const k=pick(pool);if(!k)return null;
  const from=C.fled?C.fled.from:S.p.country;move28(k);C.fled={from,y:year(),ev:DOS().ev,m:dosMonths(),w:dosWhat()};C.wanted=false;C.heat=Math.round((C.heat||0)*.3);DOS().ev=0;DOS().it=[];K.ux=null;K.gez=0;K.aan=Math.round(K.aan*.6);MS(`Vluchtte met een zakenjet naar ${COUNTRIES[k].n}`,1);return k}
function fleeJet43(){const cur=S.p.country;const list=Object.keys(COUNTRIES).filter(k=>k!==cur&&k!=='US'&&POL28[k]).sort((a,b)=>POL28[a].uit-POL28[b].uit).slice(0,6);
  modal({title:'Met je zakenjet weg',em:'✈️',cat:'Het kartel',text:'Een privévliegveld, geen douane, geen vragen. Hoe minder een land uitlevert, hoe veiliger.',choices:opts(list.map(k=>({t:COUNTRIES[k].n,ic:flagOf(k),s:POL28[k].uit<=.45?'Werkt nauwelijks mee aan uitlevering':POL28[k].uit<=.8?'Levert soms uit':'Levert bijna altijd uit',on:()=>{closeModal();
    doAct('Vluchten',()=>{const K=K43(),C=S.crim;const from=C.fled?C.fled.from:cur;move28(k);C.fled={from,y:year(),ev:DOS().ev,m:dosMonths(),w:dosWhat()};C.wanted=false;C.heat=Math.round((C.heat||0)*.3);DOS().ev=0;DOS().it=[];K.ux=null;K.gez=0;K.aan=Math.round(K.aan*.6);MS(`Vluchtte met een zakenjet naar ${COUNTRIES[k].n}`,1);
      return `Je zakenjet stijgt op van een grasveld. Een paar uur later land je in ${COUNTRIES[k].n}. Je organisatie draait door, met jou op afstand.`},true,'✈️')}})))})}
function uxAct43(k){const K=K43(),u=K.ux;if(!u)return;const o=u.on=u.on||{};const minX=K.pol.find(x=>x.k==='min'&&x.cc===S.p.country&&!x.out);
  if(k==='adv'){const c=cpiK(800000);doAct('Advocaten',()=>{payDirty(c);o.adv=1;return `Drie topadvocaten, ${fmt(c)}. Ze vinden fouten in elk stuk dat de Amerikanen sturen.`},true,'👨‍⚖️');return}
  if(k==='min'){doAct('Je minister',()=>{const p=polPow43('min');o.min=p===1?20:10;if(chance(.2)&&minX){o.min=Math.round(o.min/2);minX.band=clamp(minX.band-15);aanAdd43(10);return `${minX.first} ${minX.last} probeert het, maar een journalist ruikt iets. ${cap(hij43(minX))} moet voorzichtig zijn: het helpt maar een beetje.`}return `${minX?minX.first+' '+minX.last:'Je minister'} laat het dossier "zorgvuldig" bekijken. Dat duurt lang, en het advies wordt negatief.`},true,'⚖️');return}
  if(k==='pres'){doAct('De top',()=>{o.pres=1;return `Eén telefoontje van ${lc43(polT43({k:'pres',cc:S.p.country}))} naar de minister. Het verzoek komt onder op de stapel te liggen.`},true,'👔');return}
  if(k==='dreig'){doAct('Rechters',()=>{aanAdd43(15);if(chance(.25)){o.dreig=-10;const v=dosAdd('getuige','bedreiging van een rechter');return `Een rechter gaat naar de pers. Nu wil iedereen dat je wordt uitgeleverd. Je dossier groeit: +${v}%.`}o.dreig=15;return 'Een paar rechters krijgen bezoek. Ineens twijfelen ze aan de bewijzen.'},true,'📁');return}
  if(k==='cel'){doAct('Je eigen gevangenis',()=>{ownCel43();return 'Je onderhandelt een deal: geen uitlevering, maar jij gaat vast. In een gevangenis die je zelf laat bouwen, met je eigen bewakers. Vijf jaar, op een heuvel met uitzicht over de stad.'},true,'🏯');return}
  if(k==='duik'){doAct('Onderduiken',()=>{u.st='onder';hap(-5);return 'Je verdwijnt in je compound. Geen telefoon, geen bezoek. Als de rechter beslist, moeten ze je eerst nog vinden.'},true,'🏰');return}
  if(k==='vlucht'){if(K.fl.some(f=>f.k==='jet'&&f.klaar<=year()))fleeJet43();else flee28();return}}
function sheetUx43(el){const K=K43(),u=K.ux;
  if(!uxOk43()){card(el,`<h3>⚖️ Uitlevering</h3><span class="muted">${S.p.country==='US'?'Je woont in de Verenigde Staten. Uitleveren kan dus niet, maar de FBI zit wel om de hoek.':'Je bent gevlucht. Interpol zoekt je: kijk bij je dossier.'}</span>`);return}
  if(!u){const p=uxReq43();card(el,`<h3>⚖️ Uitlevering</h3><span class="muted">Er loopt geen uitleveringsverzoek.${K.uxc>year()?` De rechter zei net nee: tot ${K.uxc} ben je veilig.`:` Hoe meer aandacht van de staat, hoe groter de kans dat de Verenigde Staten je opeisen. Nu: ${Math.round(p*100)}% per jaar.`}</span>`);
    const s=sec(el,'Wat helpt');row(s,{ic:'⚖️',t:'Een minister van Justitie',s:polPow43('min')?'Je hebt er een: de kans op een verzoek is kleiner':'Koop er een om: de kans op een verzoek wordt kleiner',dis:true});row(s,{ic:'👔',t:polT43({k:'pres',cc:S.p.country}),s:polPow43('pres')?'Aan jouw kant: bijna geen kans op een verzoek':'Koop de top om: dan komt er bijna nooit een verzoek',dis:true});row(s,{ic:'🕊️',t:'Minder aandacht',s:'Bij Strijd met de staat: rustig aan doen of een deal sluiten',dis:true});return}
  const k=kansU43();const o=u.on||{};
  card(el,`<h3>⚖️ Uitlevering</h3><b>📨 De VS vragen ${he(COUNTRIES[S.p.country].n)} om je uit te leveren.</b><div class="muted">In ${u.dl} beslist de rechter.${u.st==='onder'?' Je zit ondergedoken.':''}</div><div class="stat"><span>Kans dat je wordt uitgeleverd</span><span></span><span class="v">${k}%</span>${bar(k,'var(--bad)')}</div>`);
  const s=sec(el,'Wat doe je?');const jl=inJail();const minP=polPow43('min'),presP=polPow43('pres');const ac=cpiK(800000);
  row(s,{ic:'👨‍⚖️',t:'De beste advocaten',s:o.adv?'✓ Gedaan · −10%':`${fmt(ac)} · −10% · ze rekken de zaak`,dis:!!o.adv||!canPay(ac)||jl,dots:true,on:()=>uxAct43('adv')});
  row(s,{ic:'⚖️',t:'Je minister laten ingrijpen',s:o.min?`✓ Gedaan · −${o.min}%`:!minP?'Daarvoor heb je de minister van Justitie nodig':`−${minP===1?20:10}% · het kan uitlekken`,dis:!!o.min||!minP||jl,dots:true,on:()=>uxAct43('min')});
  if(presP)row(s,{ic:'👔',t:`${polT43({k:'pres',cc:S.p.country})} laten bellen`,s:o.pres?'✓ Gedaan · −40%':'−40% · het verzoek verdwijnt onder op de stapel',dis:!!o.pres||jl,dots:true,on:()=>uxAct43('pres')});
  row(s,{ic:'📁',t:'Rechters onder druk zetten',s:o.dreig?`✓ Gedaan · ${o.dreig>0?'−'+o.dreig:'+'+(-o.dreig)}%`:'−15% · de staat slaat hard terug',dis:!!o.dreig||jl,dots:true,on:()=>uxAct43('dreig')});
  const celOk=minP>0||presP>0||macht43()>=70;row(s,{ic:'🏯',t:'Overgave in je eigen gevangenis',s:celOk?'Geen uitlevering, wel 5 jaar vast. In een gevangenis die je zelf bouwt':'Daarvoor heb je een minister, de top of 70% macht nodig',dis:!celOk||jl,dots:true,on:()=>ask('Je eigen gevangenis?','Je gaat vast, maar je wordt niet uitgeleverd. Je organisatie draait door via je luitenants.','Afspreken',()=>uxAct43('cel'),'go','🏯')});
  row(s,{ic:'🏰',t:'Onderduiken in je compound',s:u.st==='onder'?'✓ Je zit ondergedoken':!K.cp.length?'Je hebt nog geen compound':'Ze moeten je eerst vinden. Je leger moet je beschermen',dis:u.st==='onder'||!K.cp.length||jl,dots:true,on:()=>uxAct43('duik')});
  const jet=K.fl.some(f=>f.k==='jet'&&f.klaar<=year());row(s,{ic:'🌍',t:'Vluchten naar een ander land',s:jet?'Met je zakenjet: geen douane, geen vragen':'Je verliest je huis en je baan. Je organisatie draait door',dis:jl||ageY()<18,dots:true,on:()=>uxAct43('vlucht')});
  card(el,`<span class="muted">Word je uitgeleverd, dan volgt een rechtszaak in de VS met een zware straf. Je organisatie draait dan verder zonder jou.</span>`)}

// ---------- 43.7 strijd met de staat ----------
function raidLoss43(mild){const b=Math.round((S.crim.dirty||0)*(mild?ri(5,12):ri(15,30))/100);S.crim.dirty=Math.max(0,(S.crim.dirty||0)-b);
  const L_=LD42().filter(e=>!vast42(e)&&e.k!=='fam').sort(()=>Math.random()-.5);const n=Math.min(L_.length,mild?ri(0,2):ri(2,6));for(const e of L_.slice(0,n))jail42(e,ri(24,72));
  stc43('inv',1);stc43('opg',n);stc43('besl',b);return (b?` De politie neemt ${fmt(b)} zwart geld in beslag.`:'')+(n?` ${n} van je mensen ${n===1?'wordt':'worden'} opgepakt.`:'')}
function caught43(why){const K=K43();K.aan=Math.max(0,K.aan-25);K.gez=0;const m=ri(120,216);
  if(K.ux&&uxOk43()){K.ux=null;move28('US');qNext({id:'s_trial',c:{w:'internationale drugshandel',m:Math.round(m*.8)}});MS('Werd uitgeleverd aan de VS',2);return `${why} Je wordt meteen uitgeleverd aan de Verenigde Staten.`}
  DOS().ev=0;DOS().it=[];qNext({id:'s_trial',c:{w:'leiding geven aan een criminele organisatie',m}});return `${why} Je wordt opgepakt.`}
function stSet43(k,txt){doAct('Strijd met de staat',()=>{S.acts[k]=1;return txt},true,'🚨')}
function sheetSt43(el){const K=K43(),l=lvlA43(),g=K.lg,st=K.st.a===ageY()?K.st:{inv:0,opg:0,besl:0};const jl=inJail();
  card(el,`<h3>🚨 Strijd met de staat</h3><span class="muted">Aandacht: ${lc43(STAP43[l][1])} · ${l} van 5${K.truce>=year()?` · een deal tot ${K.truce}: niet hoger dan stap 3`:''}${K.gez?' · ⚠️ je wordt gezocht':''}</span>${stat42('🚔','Invallen dit jaar',st.inv)}${stat42('⛓️','Leden opgepakt',st.opg)}${stat42('💶','In beslag genomen',fmt(st.besl))}`);
  const s=sec(el,'De stappen');for(let i=1;i<=5;i++){const T=STAP43[i];row(s,{ic:T[0],t:`${i} · ${T[1]}${i===l?' · nu':''}`,s:T[2],cls:i===l?'cur':''})}
  const a=sec(el,'Wat doe je dit jaar?');const dealOk=polPow43('min')===1||polPow43('pres')===1;const dk=cpiK(2000000);
  row(a,{ic:'🕊️',t:'Rustig aan doen',s:S.acts.k43rust?'✓ Dit jaar: rustig aan':'Je gebieden verdienen 40% minder, de aandacht zakt',dis:!!S.acts.k43rust||jl,on:()=>stSet43('k43rust','Minder dealers op straat, geen geweld, geen grote ladingen. Dit jaar hou je je koest.')});
  row(a,{ic:'🤝',t:'Een deal via je politieke vrienden',s:S.acts.k43deal?'Dit jaar al geprobeerd':!dealOk?'Daarvoor heb je de minister of de top omgekocht nodig':`${fmt(dk)} · drie jaar niet hoger dan stap 3`,dis:!!S.acts.k43deal||!dealOk||!canPay(dk)||jl,dots:true,on:()=>doAct('Een deal',()=>{S.acts.k43deal=1;payDirty(dk);
    if(chance(.7)){K.truce=year()+3;aanAdd43(-30);repAdd(6);return 'Achter gesloten deuren wordt een afspraak gemaakt: minder geweld van jou, minder acties van hen. Drie jaar lang.'}aanAdd43(10);const x=K.pol.find(y=>y.cc===S.p.country&&y.omk&&!y.out&&['min','pres'].includes(y.k));if(x)x.band=clamp(x.band-20);return 'De deal lekt uit voordat hij rond is. Een schandaal, en de staat moet laten zien dat hij hard is.'},true,'🤝')});
  row(a,{ic:'⚔️',t:'Terugvechten',s:S.acts.k43vecht?'✓ Dit jaar: terugvechten':g.sd<10?'Daarvoor heb je minstens 10 soldaten nodig':'Bij een inval vechten je mannen beter · de aandacht stijgt',dis:!!S.acts.k43vecht||g.sd<10||jl,on:()=>stSet43('k43vecht','Je mannen krijgen het bevel: niemand komt zomaar binnen. De staat zal het merken.')});
  row(a,{ic:'🫥',t:'Onderduiken',s:S.acts.k43duik?'✓ Dit jaar: ondergedoken':!K.cp.length?'Je hebt een compound nodig':'Van compound naar compound · minder kans dat ze je vinden, maar je bent ongelukkig',dis:!!S.acts.k43duik||!K.cp.length||jl,on:()=>stSet43('k43duik','Geen telefoon, geen vaste plek. Je slaapt elke week ergens anders. Je luitenants regelen de rest.')})}

// ---------- 43.1 het scherm ----------
function sheetK43(el){polEns43();syncFl43();const K=K43(),l=lvlA43(),m=macht43(),o=ORG(),g=K.lg;
  const fr=K.pol.filter(x=>!x.out&&(x.omk||x.band>=VR43));const om=fr.filter(x=>x.omk).length;const best=K.cp.length?Math.max(...K.cp.map(cpV43)):0;
  card(el,`<h3>👑 ${he(name41())} · het kartel</h3><span class="muted">${o.em} Kartelbaas · vorig jaar ${fmt(o.om||0)} zwart geld</span><div class="stat"><span>💪 Macht</span><span></span><span class="v">${m}%</span>${bar(m,'var(--brand)')}</div><div class="stat"><span>🚨 Aandacht van de staat</span><span></span><span class="v">${l} van 5</span>${bar(K.aan,l>=4?'var(--bad)':l>=3?'var(--warn)':'var(--good)')}</div><span class="muted">${STAP43[l][0]} ${STAP43[l][1]}: ${lc43(STAP43[l][2])}${K.ad!=null?` · vorig jaar ${K.ad>0?'+':''}${K.ad}`:''}</span>${stat42('🏛️','Vrienden',`${fr.length}${om?` · ${om} omgekocht`:''}`)}${stat42('🏰','Compounds',K.cp.length?`${K.cp.length} · veilig ${best}%`:'nog geen')}${stat42('🪖','Leger',`${g.lw+g.sd} man`)}`);
  const s=sec(el,'Het kartel');const ux=K.ux;
  row(s,{ic:'🏛️',t:'Politieke vrienden',s:fr.length?fr.slice(0,2).map(x=>`${lc43(polT43(x))} ${x.omk?'omgekocht':'is een vriend'}`).join(' · '):'Burgemeesters, ministers, generaals, de top',dots:true,on:()=>openSheet('Politieke vrienden',sheetPol43,true)});
  row(s,{ic:'🏰',t:'Compounds',s:K.cp.length?K.cp.map(c=>c.n).join(' · '):'Je eigen landgoed, met muren, een bunker en een landingsbaan',dots:true,on:()=>openSheet('Compounds',sheetCps43,true)});
  row(s,{ic:'🪖',t:'Je eigen leger',s:g.lw+g.sd+g.au?`${g.lw} lijfwachten · ${g.sd} soldaten · ${g.au} ${g.au===1?'gepantserde auto':"gepantserde auto's"}`:'Lijfwachten, soldaten, gepantserde auto\'s',dots:true,on:()=>openSheet('Je eigen leger',sheetLg43,true)});
  const fl=K.fl;row(s,{ic:'✈️',t:'Vliegtuigen en duikboten',s:fl.length?`${fl.length} ${fl.length===1?'toestel':'toestellen'}: ${fl.slice(0,3).map(f=>f.n).join(', ')}${fl.length>3?' …':''}`:'Smokkelen buiten de haven om',dots:true,on:()=>openSheet('Vliegtuigen en duikboten',sheetFl43,true)});
  row(s,{ic:'⚖️',t:'Uitlevering',s:ux?`⚠️ De VS vragen om je uitlevering · kans ${kansU43()}%`:'Er loopt geen verzoek',cls:ux?'special':'',dots:true,on:()=>openSheet('Uitlevering',sheetUx43,true)});
  const st=K.st.a===ageY()?K.st:null;row(s,{ic:'🚨',t:'Strijd met de staat',s:st&&st.inv?`${st.inv} ${st.inv===1?'inval':'invallen'} dit jaar · ${st.opg} leden opgepakt`:`${STAP43[l][1]} · wat doe je dit jaar?`,dots:true,on:()=>openSheet('Strijd met de staat',sheetSt43,true)});
  card(el,`<span class="muted">Hoe machtiger je wordt, hoe harder de staat achter je aan komt. Politieke vrienden remmen dat af, maar ze kunnen je ook verraden.</span>`)}
sheetOrg41=(f=>function(el){const r=f.apply(this,arguments);try{if(!k43On())return r;const h=[...el.querySelectorAll('.shead')].find(x=>x.textContent==='Je organisatie');if(!h)return r;const K=K43();const tmp=document.createElement('div');
  row(tmp,{ic:'👑',t:'Het kartel',s:`Macht ${macht43()}% · aandacht: ${lc43(STAP43[lvlA43()][1])}${K.ux?' · ⚠️ uitlevering':''}`,cls:'special',dots:true,on:()=>openSheet('Het kartel',sheetK43,true)});h.parentNode.insertBefore(tmp.firstChild,h.nextSibling)}catch(e){}return r})(sheetOrg41);

// ---------- 43.8 gebeurtenissen ----------
const pol43=id=>K43().pol.find(x=>x.id===id);
function talk43(x){x.out='verraden';x.oy=year();const v=dosAdd('getuige','een politicus praat');aanAdd43(20);let t=`${x.first} ${x.last} vertelt alles. Je dossier groeit: +${v}%, en de staat zit je nu dicht op de huid.`;
  if(['min','pres','gen'].includes(x.k)&&x.cc===S.p.country&&uxStart43())t+=' De Amerikanen lezen mee: ze vragen om je uitlevering.';return t}
E('k43_verraad',{sys:1,need:c=>!inJail()&&!!pol43(c.id)&&!pol43(c.id).out,t:'Verraad',x:c=>{const x=pol43(c.id);return `${x.first} ${x.last} (${lc43(polT43(x))}) ${x.ch?'is het chanteren zat':'is zelf in de problemen gekomen'} en wil een deal met justitie: jouw naam in ruil voor ${x.ch?'vrijheid':'strafvermindering'}.`},ch:[
 ['🤐 Laten zwijgen',c=>{const x=pol43(c.id);payDirty(cpiK(PV43[x.k][3]*500));if(chance(.55)){x.out='zwijgt';x.oy=year();return `Een koffer geld en een gesprek over ${zijn43(x)} kinderen. ${x.first} zwijgt, maar werkt niet meer voor je.`}return `${x.first} pakt het geld aan, en praat toch. `+talk43(x)},c=>{const x=pol43(c.id);return canPay(cpiK(PV43[x.k][3]*500))}],
 ['✈️ Het land uit helpen',c=>{const x=pol43(c.id);payDirty(cpiK(500000));if(chance(.8)){x.out='gevlucht';x.oy=year();return `${x.first} zit dezelfde nacht in je vliegtuig naar het zuiden. Geen getuige, geen probleem.`}return 'Op het vliegveld wordt '+hij43(x)+' tegengehouden. '+talk43(x)},()=>canPay(cpiK(500000))],
 ['🤷 Laten gebeuren',c=>talk43(pol43(c.id))]]});
// inval of bestorming: de uitkomst
function raid43(c,how,storm){const K=K43(),cp=cp43(c.cp);const g=K.lg;const cpN=cp?cp.n:'je huis';const vecht=!!(S.lastActs||{}).k43vecht||!!S.acts.k43vecht;const hard=storm?.75:1;
  const lose=()=>{if(storm&&cp){K.cp=K.cp.filter(x=>x!==cp);syncFl43();return ` ${cp.n} wordt in beslag genomen.`}return ''};
  const fail=(why)=>{if(storm&&chance(.3)){die('de kogels van een arrestatieteam');return `${why} Het wordt een vuurgevecht. Jij overleeft het niet.`}return caught43(why)+raidLoss43(false)};
  if(how==='chef'){aanAdd43(3);stc43('inv',1);return `Als ze binnenvallen in ${cpN}, is er niemand en niets. Jij zit op dat moment in een hotel aan de andere kant van het land.`}
  if(how==='gen'){aanAdd43(-5);stc43('inv',1);return `Een dag eerder belde je generaal: "Morgen." Als de pantserwagens komen, ben jij allang weg.${lose()} Ze vinden alleen lege kamers.`}
  if(how==='bunker'){if(chance((.65+(cp?cpV43(cp):20)/400)*hard)){aanAdd43(5);return `Ze doorzoeken alles, maar de bunker onder de wijnkelder vinden ze niet. Na twee dagen kom je eruit.${raidLoss43(true)}${lose()}`}return fail('Een hond blijft blaffen bij de vloer van de wijnkelder. Ze vinden de bunker, en jou.')}
  if(how==='tunnel'){if(chance(.75*hard)){aanAdd43(5);return `Je kruipt door de tunnel naar een schuur twee kilometer verderop. Daar staat een auto klaar.${raidLoss43(false)}${lose()}`}return fail('Aan het eind van de tunnel staan ze je op te wachten.')}
  if(how==='heli'){if(chance(.8*hard)){aanAdd43(5);return `Je helikopter stijgt op terwijl de eerste auto's de oprijlaan op rijden. Laag over de bomen, en weg.${raidLoss43(false)}${lose()}`}return fail('Een legerhelikopter dwingt je helikopter naar de grond.')}
  if(how==='vecht'){const p=clamp(kracht43()/120+(vecht?.2:0),.1,.85)*hard;if(chance(p)){const l=Math.min(g.sd,ri(2,8));g.sd-=l;aanAdd43(15);stc43('inv',1);return `Je mannen houden ze buiten de muren. Na uren trekken ze zich terug. Je verliest ${l} ${l===1?'soldaat':'soldaten'}, en de staat zal dit niet vergeten.`}
    g.sd=Math.max(0,g.sd-ri(5,15));aanAdd43(10);if(chance(.08)){die('de kogels van een arrestatieteam');return 'Het wordt een vuurgevecht. Jij overleeft het niet.'}return fail('Ze zijn met te veel. Je mannen geven zich over, en jij ook.')}
  if(how==='jet'){if(!chance(.7))return fail('Op weg naar je vliegveld rijd je een wegversperring in.');const t=lose();const k=fleeNow43();if(!k)return fail('Je vliegveld is al bezet.');return `Je haalt het vliegveld net. Je zakenjet vliegt naar ${COUNTRIES[k].n}. Achter je wordt ${cpN} omsingeld.${t}`}
  return caught43(storm?'Je komt naar buiten met je handen omhoog. Honderden wapens zijn op je gericht.':'Je wacht ze op in de woonkamer, met een kop koffie.')+raidLoss43(false)}
function raidCh43(storm){const fn=k=>c=>raid43(c,k,storm);const cpOf=c=>cp43(c.cp);return [
  ...(storm?[['🎖️ Je generaal waarschuwde je',fn('gen'),()=>polPow43('gen')===1]]:[['📞 Je politiechef waarschuwde je',fn('chef'),()=>polPow43('chef')===1]]),
  ['🛖 Naar de bunker',fn('bunker'),c=>!!(cpOf(c)&&cpOf(c).b.bunker)],
  ['🕳️ Door de tunnels',fn('tunnel'),c=>!!(cpOf(c)&&cpOf(c).b.tunnel)],
  ['🚁 Met de helikopter weg',fn('heli'),c=>!!(cpOf(c)&&cpOf(c).b.heli)],
  ...(storm?[['✈️ Naar je zakenjet',fn('jet'),()=>K43().fl.some(f=>f.k==='jet'&&f.klaar<=year())]]:[]),
  ['⚔️ Je mannen laten vechten',fn('vecht'),()=>K43().lg.sd>=5],
  ['🙌 Je overgeven',fn('op')]]}
E('k43_inval',{sys:1,need:()=>!inJail()&&k43On(),t:'Inval op je compound',x:c=>{const cp=cp43(c.cp);return `Om vier uur 's nachts landen er helikopters bij ${cp?cp.n:'je huis'}. ${lvlA43()>=4?'Militairen,':'De speciale eenheid,'} honden en zoeklichten. Ze komen voor jou.`},ch:raidCh43(false)});
E('k43_bestorming',{sys:1,need:()=>!inJail()&&k43On(),t:'De bestorming',x:c=>{const cp=cp43(c.cp);return `Het leger omsingelt ${cp?cp.n:'je huis'}. Pantserwagens, helikopters, honderden mannen, en Amerikanen met petjes. Dit is het einde, of je ontsnapt.`},ch:raidCh43(true)});
function hit43(c,p,how){const K=K43(),g=K.lg;p=Math.min(.97,p+(typeof bev48==='function'?bev48()*.4:0));const a=AR42().find(x=>{const r=rv42(x);return r&&r.n===c.rv});const r=a&&rv42(a);
  if(chance(p)){if(r)r.str=Math.max(10,r.str-10);repAdd(5);if(how==='lw'&&g.lw&&chance(.3))g.lw--;return {lw:`Je lijfwachten zien het een seconde eerder. Schoten, geschreeuw, en dan is het stil. Jij hebt geen schrammetje. ${c.rv} weet nu dat je niet makkelijk bent.`,au:'Je chauffeur trapt het gas in. Kogels ketsen af op het pantserglas. Je bent weg voordat ze kunnen herladen.',bunker:'Je bent binnen tien seconden in je bunker. Ze schieten de gevel kapot, maar bij jou komen ze niet.',ren:'Je rent een steeg in en springt over een hek. Je komt weg, met je hart in je keel.'}[how]}
  hea(-ri(30,60));hap(-10);if(chance(how==='ren'?.45:.3)||S.st.health<=0){die('een aanslag');return 'Ze zijn met te veel, en te snel. Je overleeft de aanslag niet.'}return 'Je wordt geraakt. Een week op de intensive care, maar je overleeft het. Net.'}
E('k43_aanslag',{sys:1,need:()=>!inJail()&&k43On(),t:'Een aanslag',x:c=>`${pick(['Op weg naar huis rijdt er een motor naast je auto.','Bij een restaurant stopt er een busje met een open zijdeur.','Je chauffeur ziet een auto die al drie dagen achter jullie aan rijdt.'])} ${c.rv} wil jou dood.`,ch:[
 ['🕶️ Je lijfwachten reageren',c=>{const g=K43().lg;return hit43(c,clamp(.5+g.lw*.03+g.au*.05+((S.lastActs||{}).k43dub||S.acts.k43dub?.2:0),.5,.97),'lw')},()=>K43().lg.lw>0||(typeof bev48==='function'&&bev48()>0)],
 ['🚙 Gas geven',c=>hit43(c,clamp(.55+K43().lg.au*.06,.55,.9),'au'),()=>K43().lg.au>0],
 ['🛖 Naar je bunker',c=>hit43(c,.85,'bunker'),()=>K43().cp.some(x=>x.b.bunker)||!!(S.bev48&&S.bev48.bunker)||(Array.isArray(S.lux48)&&S.lux48.some(x=>x.up&&x.up.bunker))],
 ['🏃 Wegrennen',c=>hit43(c,.45,'ren')]]});
E('k43_verzoek',{sys:1,need:()=>!inJail()&&uxOk43()&&!K43().ux,t:'Een uitleveringsverzoek',x:()=>`De Verenigde Staten vragen ${COUNTRIES[S.p.country].n} om je uitlevering. Over twee jaar beslist de rechter. Tot die tijd kun je je verweren.`,ch:[
 ['👨‍⚖️ Meteen de beste advocaten',()=>{uxStart43();const k=cpiK(800000);if(canPay(k)){payDirty(k);K43().ux.on.adv=1;return `Drie topadvocaten, ${fmt(k)}. Kijk bij Het kartel → Uitlevering wat je nog meer kunt doen.`}return 'Je hebt het geld niet. Kijk bij Het kartel → Uitlevering wat je kunt doen.'}],
 ['📋 Eerst nadenken',()=>{uxStart43();return 'Je hebt twee jaar. Kijk bij Het kartel → Uitlevering wat je kunt doen.'}]]});
E('k43_vonnis',{sys:1,need:()=>!inJail()&&!!S.crim.k43&&!!K43().ux&&uxOk43(),t:'De uitspraak',x:()=>`Vandaag beslist de rechter over je uitlevering aan de Verenigde Staten. De kans dat je wordt uitgeleverd: ${kansU43()}%.${K43().ux.st==='onder'?' Jij zit ondergedoken.':''}`,ch:[
 ['⚖️ De uitspraak afwachten',()=>{const K=K43(),u=K.ux;if(chance(kansU43()/100)){if(u.st==='onder'){K.ux=null;K.gez=1;K.aan=100;S.crim.wanted=true;return 'De rechter zegt ja. Maar jij zit ondergedoken. Vanaf vandaag jaagt iedereen op je: de politie, het leger en de Amerikanen.'}
   K.ux=null;move28('US');qNext({id:'s_trial',c:{w:'internationale drugshandel',m:120}});MS('Werd uitgeleverd aan de VS',2);return 'De rechter zegt ja. Dezelfde nacht zit je geboeid in een militair vliegtuig naar de Verenigde Staten.'}
   K.ux=null;K.uxc=year()+4;repAdd(10);return 'De rechter zegt nee. Je wordt niet uitgeleverd. In elke wijk die van jou is, wordt het gevierd.'}],
 ['✈️ Vlak voor de uitspraak vluchten',()=>{const k=fleeNow43();return k?`De avond voor de uitspraak stijg je op met je zakenjet. Je landt in ${COUNTRIES[k].n}. De rechter spreekt een leeg bankje toe.`:'Er is nergens meer heen te gaan.'},()=>K43().fl.some(f=>f.k==='jet'&&f.klaar<=year())]]});
E('k43_kans',{sys:1,need:c=>!inJail()&&!!pol43(c.id)&&!pol43(c.id).out&&!pol43(c.id).omk,t:'Iemand wil praten',x:c=>{const x=pol43(c.id);return `${x.first} ${x.last} (${lc43(polT43(x))}) wil je spreken, in een hotelkamer zonder ramen. ${cap(hij43(x))} heeft schulden, en weet wie jij bent.`},ch:[
 ['💰 Omkopen, voor de helft',c=>{const x=pol43(c.id);payDirty(cpiK(PV43[x.k][3]*500));if(chance(.8)){x.omk=1;x.band=clamp(x.band+15);repAdd(6);return `${x.first} ${x.last} pakt de envelop aan. Voortaan werkt ${hij43(x)} voor jou, voor ${fmt(cpiK(PV43[x.k][4]*1000))} per jaar.`}aanAdd43(6);return `${x.first} bedenkt zich op het laatste moment. "Dit is te gevaarlijk."`},c=>{const x=pol43(c.id);return canPay(cpiK(PV43[x.k][3]*500))}],
 ['🤝 Vriendelijk blijven',c=>{const x=pol43(c.id);x.band=clamp(x.band+8);return 'Jullie praten een uur. Geen geld, wel een begin.'}],
 ['🙅 Niet vertrouwen',()=>'Het kan een val zijn. Je laat het lopen.']]});
E('k43_cel',{sys:1,need:()=>inJail()&&!!(S.crim.jail&&S.crim.jail.k43),t:'Je eigen gevangenis',x:'Je hebt een bar, een voetbalveld en uitzicht over de stad. Je bewakers betaal je zelf. Je luitenants komen elke week langs.',ch:[
 ['🛋️ Blijven: het is hier prima',()=>{hap(4);aanAdd43(-10);return 'Nog een jaar. Je slaapt goed, je eet goed, en de staat laat je met rust.'}],
 ['🚶 Wegwandelen',()=>{const K=K43();S.crim.jail=null;S.crim.wanted=true;K.aan=100;K.gez=1;S.flags.ontsnapt=1;MS('Wandelde weg uit zijn eigen gevangenis',2);return 'Op een nacht loop je gewoon de poort uit. Je bewakers kijken de andere kant op. De volgende ochtend is het wereldnieuws, en jaagt iedereen op je.'}]]});
Object.assign(EVMETA,{k43_verraad:['Het kartel','🐍'],k43_inval:['Het kartel','🚁'],k43_bestorming:['Het kartel','🪖'],k43_aanslag:['Het kartel','💥'],k43_verzoek:['Het kartel','📨'],k43_vonnis:['Het kartel','⚖️'],k43_kans:['Het kartel','🤝'],k43_cel:['Het kartel','🏯']});

// ---------- 43.8 de jaarhaak ----------
function aanYear43(jl){const K=K43(),la=S.lastActs||{},g=K.lg,qm=QM43[g.q==null?1:g.q];
  let d=2+AR42().length+Math.min(6,LD42().length/40)+EMP().rt.length*1.5+K.cp.reduce((s,c)=>s+cpO43(c),0)/15+(g.lw+g.sd)/20*qm+(S.crim.heat||0)/25+K.pol.filter(x=>x.vij&&!x.out).length*5;
  const mo=S.flags.moord||0;if(K.mo!=null)d+=Math.max(0,mo-K.mo)*8;K.mo=mo;
  d-=8;const pr={burg:3,chef:4,min:6,gen:4,pres:15};for(const k in pr)d-=pr[k]*polPow43(k);
  if(la.k43rust)d-=15;if(la.k43duik)d-=5;if(la.k43vecht)d+=15;if(jl)d-=12;
  d=Math.round(d);K.ad=d;aanAdd43(d);
  const o=S.crim.org41;const cut=(la.k43rust?.4:0)+(la.k43duik?.25:0);if(cut&&o){const t=Math.min(S.crim.dirty||0,Math.round((o.ar42||0)*cut));if(t){S.crim.dirty-=t;o.om=Math.max(0,(o.om||0)-t);L(`🕊️ ${name41()} verdiende dit jaar ${fmt(t)} minder: ${la.k43rust?'je deed rustig aan':'je zat ondergedoken'}.`,'sys')}}
  if(la.k43duik)hap(-6)}
F8.year.push(()=>{if(!S.alive||!S.crim||!S.crim.org41)return;if(!k43On()&&!S.crim.k43)return;const K=K43();const jl=inJail();
  if(k43On()&&!K.intro){K.intro=1;L('👑 Je bent kartelbaas. In je organisatie staat nu Het kartel: politici omkopen, compounds bouwen, een eigen leger, vliegtuigen en duikboten.','good big')}
  syncFl43();if(k43On())polEns43();
  // kosten
  let cost=0;const out=[];
  for(const x of K.pol){const f=fee43(x);if(!f)continue;if(canPay(f)){payDirty(f);cost+=f}else{x.omk=0;x.band=clamp(x.band-30);out.push(`${x.first} ${x.last}`)}}
  const lp=lgPay43();if(lp){if(canPay(lp)){payDirty(lp);cost+=lp}else{const g=K.lg;g.lw=Math.floor(g.lw/2);g.sd=Math.floor(g.sd/2);L('Je kon je leger niet betalen. De helft van je mannen loopt weg.','bad')}}
  const up=K.cp.reduce((s,c)=>s+Math.round((c.inv||0)*.03),0)+K.fl.reduce((s,f)=>s+Math.round(cpiK(FL43[f.k][3]*1000)*.03),0);if(up&&canPay(up)){payDirty(up);cost+=up}
  if(cost)L(`👑 Het kartel kostte dit jaar ${fmt(cost)}: politici, je leger, je compounds en je vloot.`,'sys');
  if(out.length)L(`${out.join(', ')} ${out.length===1?'krijgt':'krijgen'} geen geld meer en ${out.length===1?'stopt':'stoppen'} met je te helpen.`,'bad');
  // zonder contact zakt de band; politici werken door op je gebieden
  const la=S.lastActs||{};for(const x of K.pol)if(!x.out&&!x.omk&&!la['p43c'+x.id]&&x.band>0)x.band=Math.max(0,x.band-1);
  for(const a of AR42()){let r=0;if(a.k==='land'){for(const k of Object.keys(PV43))r+=polPow43(k,a.cc)*4;r=Math.min(20,r)}else r=polPow43('burg')*5+polPow43('chef')*3;if(r)a.pol=clamp(Math.round(a.pol-r),5,95)}
  // luxe
  const hc=home43();if(hc&&!jl)hap(Math.round((cpL43(hc)-25)/20));
  if(jl&&S.crim.jail&&S.crim.jail.k43){hap(6);hea(3);if(!Q.some(q=>q.id==='k43_cel'))Q.push({id:'k43_cel',c:{}})}
  aanYear43(jl);
  // uitlevering
  if(K.ux&&!uxOk43())K.ux=null;
  if(K.ux&&!jl&&year()>=K.ux.dl&&!Q.some(q=>q.id==='k43_vonnis'))Q.push({id:'k43_vonnis',c:{}});
  if(!k43On()||jl||Q.some(q=>/^k43_/.test(q.id)&&q.id!=='k43_vonnis'))return;
  // hooguit één kartelgebeurtenis per jaar
  const l=lvlA43(),cpT=(home43()||K.cp[0]||{}).id;
  const vr=K.pol.filter(x=>!x.out&&(x.omk||x.band>=VR43)&&chance(vr43(x)));if(vr.length){Q.push({id:'k43_verraad',c:{id:vr[0].id}});return}
  if(l>=5&&chance(K.gez?.6:.45)){Q.push({id:'k43_bestorming',c:{cp:cpT}});return}
  if(l>=3&&K.cp.length&&chance([0,0,0,.3,.45,.5][l]*(la.k43duik?.4:1)*(1-.3*polPow43('chef')))){Q.push({id:'k43_inval',c:{cp:cpT}});return}
  if(!K.ux&&uxOk43()&&year()>(K.uxc||0)&&chance(uxReq43())){Q.push({id:'k43_verzoek',c:{}});return}
  const pA=clamp((dreig43()-kracht43())/200+.06,.02,.35)*(la.k43dub?.3:1)*(1-(typeof bev48==='function'?bev48()*.5:0));if(chance(pA)){Q.push({id:'k43_aanslag',c:{rv:rvName43()}});return}
  const cand=K.pol.filter(x=>!x.out&&!x.omk&&!x.vij&&!polLock43(x));if(cand.length&&chance(.25))Q.push({id:'k43_kans',c:{id:pick(cand).id}})});

// ---------- 43.9 de FIOD (vraag Thijmen 11 dec: te moeilijk, je politieke vrienden moeten je uit de brand kunnen helpen) ----------
// Wie helpt: de top, de minister, de burgemeester en de politiechef (omgekocht of vriend), en uit je netwerk een Kamerlid, officier, rechter of wethouder.
// 1. een onderzoek kan al stil worden gelegd voordat het begint; 2. bij een onderzoek de keuze "Je politieke vrienden laten bellen"; 3. elk jaar minder verdenking.
function fiodHelp43(){const out=[];const cc=S.p.country;
  if(S.crim.k43){const K=S.crim.k43;for(const [k,o,v] of [['pres',.95,.7],['min',.9,.65],['burg',.45,.3],['chef',.4,.25]]){const p=polPow43(k,cc);if(!p)continue;const x=K.pol.find(y=>y.k===k&&y.cc===cc&&!y.out);if(x)out.push({p:p===1?o:v,t:`${x.first} ${x.last} (${lc43(polT43(x))})`,x})}}
  for(const [k,v] of [['kamerlid',.75],['officier',.6],['rechter',.55],['wethouder',.5]]){const x=(S.crim.net38||[]).find(y=>y.k===k&&!y.out);if(x)out.push({p:v,t:`${x.first} ${x.last} (${lc43(NT38[k][1].replace(/^(Een|De) /,''))})`})}
  return out.sort((a,b)=>b.p-a.p)}
const fiodCh43=['🏛️ Je politieke vrienden laten bellen',()=>{const H=fiodHelp43();const h=H[0];if(!h)return '';const p=Math.min(.97,h.p+(H.length>1?.05:0));if(h.x)h.x.band=clamp(h.x.band-5);const w=WW();S.flags.ww30q=0;
  if(chance(p)){w.v=Math.max(0,w.v-50);return `Eén telefoontje van ${h.t}. Een dag later wordt het onderzoek "om capaciteitsredenen" gestopt. Je geld blijft van jou.`}
  const c=Math.round((S.crim.dirty||0)*.5);S.crim.dirty=Math.max(0,(S.crim.dirty||0)-c);w.v=Math.max(0,w.v-20);
  return `${h.t} probeert het, maar deze keer is de druk te groot. Ze nemen de helft van je zwarte geld in beslag${c?` (${fmt(c)})`:''}, maar er komt geen rechtszaak.`},()=>fiodHelp43().length>0];
for(const id of ['c_fiod','w30_onderzoek']){const E0=EV[id];if(!E0)continue;E0.ch.unshift(fiodCh43);const n0=E0.need;
  E0.need=c=>{if(n0&&!n0(c))return false;if(c.pf43==null){const H=fiodHelp43();const p=H.length?Math.min(.8,H[0].p*.7):0;c.pf43=chance(p)?1:0;
    if(c.pf43){const w=WW();w.v=Math.max(0,w.v-30);S.flags.ww30q=0;L(`🏛️ ${cap(H[0].t)} zorgde dat een onderzoek van de FIOD naar je geld werd stilgelegd voordat het begon.`,'good')}}return !c.pf43}}
F8.year.push(()=>{try{if(!S.alive||!S.crim||!S.crim.k43||!S.crim.ww)return;const r=polPow43('min')*10+polPow43('pres')*20+polPow43('burg')*4+polPow43('chef')*3;if(r)S.crim.ww.v=Math.max(0,S.crim.ww.v-Math.round(r))}catch(e){}});
/* ================= FASE 44: opslag in IndexedDB (vraag Thijmen 10 dec: "mijn opslag is vol maar ik heb maar 1 leven") =================
   localStorage mag op een iPhone maar ongeveer 5 MB bevatten. Eén groot leven (grote organisatie, lang logboek, tijdmachine) past daar
   niet meer in. IndexedDB mag veel meer. De levens (levensloop.v2, .l.<id>, .s.<id>) staan voortaan in IndexedDB; kleine dingen
   (foutenlog, uitleg, meetscherm) blijven in localStorage.
   - KV: een kopie van alle sleutels in het geheugen (dus lezen blijft direct), schrijven gaat meteen op de achtergrond naar IndexedDB
   - eerste start: alles uit localStorage kopiëren, teruglezen en vergelijken, pas daarna uit localStorage weghalen
   - lukt IndexedDB niet (of duurt het te lang), dan werkt alles zoals vroeger met localStorage
   - staat er in allebei een leven (bijv. één keer zonder IndexedDB gestart), dan wint het nieuwste
   - is de opslag toch vol met één leven, dan kun je de tijdmachine inkorten */
const KV={mode:'ls',m:null,q:new Map(),db:null,t:0,
  get(k){return this.mode==='idb'?(this.m.has(k)?this.m.get(k):null):localStorage.getItem(k)},
  set(k,v){if(this.mode==='idb'){this.m.set(k,v);this.q.set(k,v);this.kick()}else localStorage.setItem(k,v)},
  del(k){if(this.mode==='idb'){this.m.delete(k);this.q.set(k,null);this.kick()}else localStorage.removeItem(k)},
  keys(){return this.mode==='idb'?[...this.m.keys()]:Object.keys(localStorage)},
  kick(){if(this.t)return;this.t=1;Promise.resolve().then(()=>{this.t=0;this.flush()})},
  flush(){if(!this.q.size||!this.db)return;const batch=this.q;this.q=new Map();let tx;
    const back=()=>{for(const [k,v] of batch)if(!this.q.has(k))this.q.set(k,v)};
    try{tx=this.db.transaction('kv','readwrite');const st=tx.objectStore('kv');for(const [k,v] of batch){if(v==null)st.delete(k);else st.put(v,k)}}
    catch(e){back();setTimeout(()=>this.flush(),2000);return}
    const fail=()=>{back();const er=tx.error;try{errLog(er||'opslaan mislukt','opgevangen')}catch(x){}if(er&&er.name==='QuotaExceededError'){try{storeFull(er)}catch(x){}}else setTimeout(()=>this.flush(),2000)};
    tx.onerror=fail;tx.onabort=fail}};
const isLifeKey44=k=>k===V2||k.startsWith(V2L)||k.startsWith(V2S);
function idbOpen44(){return new Promise((res,rej)=>{let r;try{r=indexedDB.open('levensloop',1)}catch(e){rej(e);return}
  r.onupgradeneeded=()=>{try{r.result.createObjectStore('kv')}catch(e){}};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);r.onblocked=()=>rej(new Error('blocked'))})}
function idbAll44(db){return new Promise((res,rej)=>{const m=new Map();const tx=db.transaction('kv','readonly');const cur=tx.objectStore('kv').openCursor();
  cur.onsuccess=()=>{const c=cur.result;if(c){m.set(c.key,c.value);c.continue()}};tx.oncomplete=()=>res(m);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})}
function idbWrite44(db,entries,clear){return new Promise((res,rej)=>{const tx=db.transaction('kv','readwrite');const st=tx.objectStore('kv');if(clear)st.clear();for(const [k,v] of entries)st.put(v,k);
  tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})}
// het nieuwste moment waarop een van de levens in deze sleutels is bijgewerkt
function newest44(get){try{const ix=JSON.parse(get(V2)||'null');if(!ix)return -1;let t=0;for(const id of ix.ids||[]){const s=get(V2L+id);if(!s)continue;const m=/"updated":(\d+)/.exec(s);if(m)t=Math.max(t,+m[1])}return t}catch(e){return -1}}
// samenvoegen: alle levens uit localStorage en IndexedDB; per leven de nieuwste kopie (met zijn opnames); geeft de te schrijven sleutels
const upd44=t=>{const x=t&&/"updated":(\d+)/.exec(t);return x?+x[1]:0};
function merge44(m,lsGet){let li=null,di=null;try{li=JSON.parse(lsGet(V2)||'null')}catch(e){}try{di=JSON.parse(m.get(V2)||'null')}catch(e){}
  if(!li)return [];const out=[];const ids=[];const seen=new Set();for(const id of (di&&di.ids||[]).concat(li.ids||[]))if(!seen.has(id)){seen.add(id);ids.push(id)}
  let best=null,bt=-1;
  for(const id of ids){const lt=lsGet(V2L+id),dt=m.get(V2L+id);const useLs=lt!=null&&(dt==null||upd44(lt)>=upd44(dt));const t=useLs?lt:dt;if(t==null)continue;
    if(useLs){out.push([V2L+id,lt]);const sn=lsGet(V2S+id);if(sn!=null)out.push([V2S+id,sn])}
    const u=upd44(t);if(u>bt){bt=u;best=id}}
  const keep=ids.filter(id=>lsGet(V2L+id)!=null||m.has(V2L+id));
  const mm=Object.assign({},(di&&di.meta)||{},li.meta||{});const dm=(di&&di.meta)||{};for(const k in dm)if(Array.isArray(dm[k])&&Array.isArray(mm[k]))mm[k]=[...new Set(dm[k].concat(mm[k]))];
  const ix=Object.assign({},di||{},li,{v:2,ids:keep,last:(li.last&&keep.includes(li.last)&&upd44(lsGet(V2L+li.last))>=bt)?li.last:(best||li.last),meta:mm});
  out.push([V2,JSON.stringify(ix)]);return out}
// voorbereiden: kopiëren en controleren; pas als het spel nog niet gestart is, gaat de oude kopie weg en schakelen we om (fin44)
async function idbInit44(){if(!window.indexedDB)return null;
  // nog alleen de heel oude opslag (v1): eerst gewoon omzetten zoals vroeger, de volgende keer gaat het naar IndexedDB
  if(localStorage.getItem(LS_KEY)&&!localStorage.getItem(V2))return null;
  const db=await idbOpen44();let m=await idbAll44(db);
  const lsKeys=Object.keys(localStorage).filter(isLifeKey44);let moved=0;
  // 13 dec: nooit meer levens weggooien. Staan er levens in allebei (bijv. oude levens in IndexedDB en nieuwe in localStorage,
  // doordat een tijdje een versie zonder IndexedDB draaide), dan worden ze samengevoegd: per leven wint de nieuwste kopie.
  if(lsKeys.length&&localStorage.getItem(V2)){const entries=merge44(m,k=>localStorage.getItem(k));
    if(entries.length){try{toast('Je levens worden verhuisd naar een grotere opslag…')}catch(e){}
      await idbWrite44(db,entries,false);const back=await idbAll44(db);
      for(const [k,v] of entries)if(back.get(k)!==v)throw new Error('controle mislukt: '+k);
      m=back;moved=entries.reduce((s,[,v])=>s+v.length,0)}}
  return {db,m,lsKeys,moved}}
function fin44(p){for(const k of p.lsKeys)localStorage.removeItem(k);KV.db=p.db;KV.m=p.m;KV.mode='idb';KV.moved=p.moved;
  try{p.db.onversionchange=()=>{try{p.db.close()}catch(e){}}}catch(e){}
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')KV.flush()})}
// de opslag gebruikt voortaan KV in plaats van localStorage
lsPut=function(k,v){if(LSW[k]===v)return;KV.set(k,v);LSW[k]=v};
lsDel=function(k){try{KV.del(k)}catch(e){}delete LSW[k]};
writeLife=function(id){const l=STORE.lives[id];if(!l)return;
  lsPut(V2L+id,lifeStr(l));
  const act=S?S.id:STORE.last;const pk=l.done?null:snapPack(l,act===id?0:3);if(pk)lsPut(V2S+id,JSON.stringify(pk));else if(KV.get(V2S+id)!=null)lsDel(V2S+id)};
removeGone=function(){for(const k of KV.keys())if(k.startsWith(V2L)||k.startsWith(V2S)){const id=k.slice(k.startsWith(V2L)?V2L.length:V2S.length);if(!STORE.lives[id])lsDel(k)}};
lsReadV2=function(){const ix=JSON.parse(KV.get(V2)||'null');if(!ix||ix.v!==2)return null;
  const st={lives:{},last:ix.last,meta:ix.meta};
  for(const id of ix.ids||[]){const t=KV.get(V2L+id);if(t==null)continue;LSW[V2L+id]=t;const l=JSON.parse(t);
    const s=KV.get(V2S+id);if(s!=null){LSW[V2S+id]=s;try{l.snaps=snapUnpack(l,JSON.parse(s))}catch(e){console.warn('opnames',id,e);l.snaps=[]}}else if(!l.done)l.snaps=[];
    st.lives[id]=l}
  LSW[V2]=KV.get(V2);return st};
// volle opslag: ook met maar één leven iets kunnen doen
storeFull=function(e){console.warn('opslag',e);if(LSFULL)return;LSFULL=true;
  const others=Object.values(STORE.lives).filter(l=>!l.done&&(!S||l.id!==S.id)&&(l.snaps||[]).length);const mine=S&&(S.snaps||[]).length>2;
  const retry=t=>{LSFULL=false;if(lsSave())toast(t);};
  try{modal({title:'Je opslag is vol',em:'💾',cat:'Opslaan',text:`Dit leven kon niet worden bewaard. Maak ruimte vrij, dan probeer ik het meteen opnieuw.${others.length?` De tijdmachine van je ${others.length} andere ${others.length===1?'leven':'levens'} wissen scheelt het meest.`:mine?' De tijdmachine van dit leven inkorten scheelt het meest: je kunt dan nog 2 jaar terug.':''}`,choices:opts([
    ...(others.length?[{t:'Tijdmachine van andere levens wissen',cls:'go',on:()=>{closeModal();for(const l of others){l.snaps=[];delete PACKC[l.id];lsDel(V2S+l.id)}retry('Ruimte gemaakt en opgeslagen')}}]:[]),
    ...(mine?[{t:'Tijdmachine van dit leven inkorten',s:'Je kunt daarna nog 2 jaar terug in de tijd',cls:others.length?'':'go',on:()=>{closeModal();S.snaps=S.snaps.slice(-2);delete PACKC[S.id];retry('Ruimte gemaakt en opgeslagen')}}]:[]),
    {t:'Naar mijn levens (oude levens verwijderen)',on:()=>{closeModal();LSFULL=false;closeSheet();renderStart();show('start')}},
    {t:'Later',cls:'ghost',on:()=>{closeModal();toast('Let op: je laatste stappen zijn nog niet bewaard')}}])})}catch(x){}};
// eerst IndexedDB klaarzetten, dan pas het spel starten (hooguit 12 seconden wachten, anders deze keer gewoon met localStorage)
{const boot0=boot;boot=function(d){let done=false;const go=()=>{if(done)return;done=true;try{boot0(d)}finally{window.BOOTED44=1;try{if(localStorage.getItem('levensloop.her13')==null)localStorage.setItem('levensloop.her13',JSON.stringify(Object.keys(STORE.lives||{})))}catch(e){}}};
  const t=setTimeout(go,12000);
  idbInit44().then(p=>{clearTimeout(t);if(p&&!done)fin44(p);go()},e=>{clearTimeout(t);try{errLog(e,'opgevangen')}catch(x){}go()})}}
/* ================= FASE 45: verder als je opvolger, met je hele organisatie (vraag Thijmen 11 dec) =================
   "Ik heb mijn kind aangesteld als opvolger, ik ga dood, ga verder als kind, en mijn hele kartel is weg."
   Fase 39 nam alleen de oude onderdelen mee (bende, straathandel, crew, netwerk, zwart geld). Nu gaat ook mee: je organisatie
   (naam, trede, steden en landen, leden en luitenants), je wijken, je smokkelroutes, gokhallen en beschermgeld, en het kartel
   (politici, compounds, leger, vloot). Ook als je kind alleen opvolger van de bende was (en niet van de familiezaak).
   Wie al verder speelde en zijn kartel kwijt was: één keer een pop-up bij het openen om het terug te zetten (k45_erf). */

F8.inherit.push((old,n,ch,age)=>{const oc=old.crim;if(!oc||!ch)return;const OF=oc.fam39;const f39=!!(OF&&(OF.succ===ch.id||OF.m&&OF.m[ch.id]));
  const heir=(OF&&OF.succ===ch.id)||(oc.org&&oc.org.succ===ch.id);if(!heir)return;const nc=n.crim;const J=o=>o?JSON.parse(JSON.stringify(o)):o;
  // was je kind alleen opvolger van de bende, dan deed fase 39 niets: eerst de basis
  if(!f39){nc.cr=J(oc.cr);if(nc.cr)nc.cr.rep=Math.round((nc.cr.rep||0)*.6);if(oc.org){nc.org=J(oc.org);nc.org.mem=(nc.org.mem||[]).filter(m=>m.id!==ch.id&&!m.fam39m);nc.org.succ=null}
    if(oc.cw)nc.cw=J(oc.cw);if(oc.net38)nc.net38=J(oc.net38).filter(x=>!x.out);nc.dirty=Math.round((oc.dirty||0)*.8);nc.heir39=old.p.first}
  if(oc.org&&!nc.org){nc.org=J(oc.org);nc.org.mem=(nc.org.mem||[]).filter(m=>m.id!==ch.id&&!m.fam39m);nc.org.succ=null}
  if(oc.dr&&!nc.dr){nc.dr=J(oc.dr);nc.dr.debt=0}
  if(oc.org41){const g=nc.org41=J(oc.org41);if(Array.isArray(g.pp))g.pp=g.pp.filter(p=>p.id!==ch.id);if(g.ext)delete g.ext[ch.id];for(const a of g.ar||[])if(a.lt===ch.id)a.lt=null}
  if(oc.g29)nc.g29=J(oc.g29);if(oc.emp40)nc.emp40=J(oc.emp40);if(oc.ww)nc.ww=J(oc.ww);
  if(oc.k43){const K=nc.k43=J(oc.k43);K.ux=null;K.gez=0;K.aan=Math.round((K.aan||0)*.6);delete K.mo;K.st={a:-1,inv:0,opg:0,besl:0};for(const x of K.pol||[])if(!x.out)x.band=Math.round(x.band*.8)}
  nc.erf45=1;nc.erf45done=1;
  const nm=(nc.org41&&nc.org41.n)||(nc.org&&nc.org.name);if(nc.org41||nc.k43)L(`Je neemt ${nm||'de organisatie'} over: de trede, de gebieden, de routes${nc.k43?' en het kartel':''}.`,'big')});

// ---------- je kartel terugzetten (wie al verder speelde voordat dit gerepareerd was) ----------
// erf45done: echt teruggezet (of netjes overgenomen); dan geen pop-up en geen knop meer
const erfOk45=()=>!!(S&&S.alive&&!S.done&&(S.gen||1)>=2&&S.crim&&!S.crim.erf45done&&S.crim.heir39&&S.crim.org&&S.crim.org.type==='bende'&&Array.isArray(S.crim.org.mem)&&S.crim.org.mem.length>=30&&!(S.crim.org41&&S.crim.org41.lvl>=4));
function erfApply45(cities,lands,nr,nc){const C=S.crim,o=C.org;
  const O=C.org41||(C.org41={n:null,em:pick(EM41),lvl:0,y0:year(),om:0,kl:{}});O.n=O.n||(o&&o.name)||'De Organisatie';O.lvl=4;if(!Array.isArray(O.ar))O.ar=[];
  mig42();
  for(const c of cities)if(!AR42().some(a=>a.k==='stad'&&a.n===c))AR42().push(mkAr42('stad',c,'🏙️',{cc:S.p.country,rv:newRv42(),pol:30,gr:50,kl:ri(60,120)}));
  for(const cc of lands)if(!AR42().some(a=>a.k==='land'&&a.cc===cc))AR42().push(mkAr42('land',COUNTRIES[cc].n,flagOf(cc),{cc,rv:newRv42(true),pol:30,gr:55,kl:ri(150,300),dr:['coke']}));
  // de oude gebieden bestaan niet meer: iedereen opnieuw verdelen, eerst een luitenant per gebied
  const ids=new Set(AR42().map(a=>a.id));for(const e of LD42())if(e.m.ar&&!ids.has(e.m.ar))e.m.ar=null;
  for(const a of AR42()){if(a.lt&&lt42(a))continue;a.lt=null;const LD=LD42();const e=LD.filter(x=>rol42(x)==='lt'&&!vast42(x)&&!AR42().some(b=>b.lt===x.p.id))[0]||LD.filter(x=>x.k==='eigen'&&rol42(x)==='dealer'&&!vast42(x)&&!AR42().some(b=>b.lt===x.p.id)).sort((x,y)=>loy42(y)-loy42(x))[0];
    if(e){if(rol42(e)!=='lt')setRole42(e,'lt');a.lt=e.p.id;e.m.ar=a.id}}
  for(const r of ['dealer','spierballen'])spread42(LD42().filter(e=>rol42(e)===r&&!e.m.ar&&!vast42(e)),r);
  const E_=EMP();for(let i=E_.rt.length;i<nr;i++)E_.rt.push({id:uid(),w:'container',l:i%2?'hasj':'coke',port:PORT40[S.p.country]||'de haven',ins:0,v:0,stil:0,y:year(),keep:0});
  const K=K43();K.intro=1;const where=[S.p.country].concat(lands);
  for(let i=K.cp.length;i<nc;i++){const cc=where[i%where.length];const used=K.cp.map(c=>c.city);const pool=(COUNTRIES[cc].cities||['het platteland']).filter(c=>!used.includes(c));const city=pick(pool.length?pool:(COUNTRIES[cc].cities||['het platteland']));
    K.cp.push({id:uid(),cc,city,n:cpName43(cc,city),em:cpEm43(cc),b:{muur:1},y:year(),inv:cpPrice43(cc)})}
  polEns43();C.erf45=1;C.erf45done=1;const n=LD42().length;
  MS(`Zette ${O.n} weer op de kaart als kartel`,1);
  return `${O.n} is weer een kartel en jij bent de kartelbaas. ${AR42().length} gebieden, ${n.toLocaleString('nl-NL')} leden, ${AR42().filter(a=>a.lt).length} luitenants${nr?`, ${nr} ${nr===1?'smokkelroute':'smokkelroutes'}`:''}${nc?` en ${nc} ${nc===1?'compound':'compounds'}`:''}. Je leden zijn over je gebieden verdeeld.`}
function erfPick45(){const own=S.p.country;const cities=((COUNTRIES[own]||{}).cities||[]).filter(c=>c!==S.p.city);const lands=Object.keys(COUNTRIES).filter(cc=>cc!==own);
  const sel={c:new Set(),l:new Set(),r:0,k:0};
  const chip=(k,v,t)=>`<button type="button" data-k="${k}" data-v="${he(v)}" aria-pressed="false" style="min-height:40px;padding:6px 12px;border-radius:20px;border:1px solid #dbe6f1;background:#fff;color:#1f2a3c;font-weight:800;font-family:inherit;font-size:14px">${t}</button>`;
  const box=(h,inner)=>`<div style="text-align:left;margin:10px 0 4px;font-weight:800">${h}</div><div style="display:flex;flex-wrap:wrap;gap:6px">${inner}</div>`;
  modal({title:'Wat had je?',em:'👑',cat:'Je erfenis',text:'Tik aan wat bij je kartel hoorde. Je kunt later altijd nog meer openen.',
    html:box(`🏙️ Steden naast ${he(S.p.city)} (hooguit 8)`,cities.map(c=>chip('c',c,he(c))).join(''))+box('🌍 Landen',lands.map(cc=>chip('l',cc,`${flagOf(cc)} ${he(COUNTRIES[cc].n)}`)).join(''))+box('🚢 Smokkelroutes',[0,1,2,3,4].map(n=>chip('r',n,String(n))).join(''))+box('🏰 Compounds',[0,1,2,3,4].map(n=>chip('k',n,String(n))).join('')),
    choices:[{t:'Terugzetten',cls:'go',on:()=>{closeModal();doAct('Je erfenis',()=>erfApply45([...sel.c],[...sel.l],sel.r,sel.k),true,'👑')}},{t:'Annuleren',cls:'ghost',on:closeModal}],
    after:()=>{const paint=b=>{const on=b.getAttribute('aria-pressed')==='true';b.style.background=on?'#2b9cf2':'#fff';b.style.color=on?'#fff':'#1f2a3c';b.style.borderColor=on?'#2b9cf2':'#dbe6f1'};
      const all=[...document.querySelectorAll('#modal [data-k]')];const one=k=>all.filter(b=>b.dataset.k===k);for(const k of ['r','k']){const b=one(k)[0];if(b){b.setAttribute('aria-pressed','true');paint(b)}}
      for(const b of all)b.onclick=()=>{const k=b.dataset.k,v=b.dataset.v;
        if(k==='c'||k==='l'){const set=k==='c'?sel.c:sel.l,max=k==='c'?8:16;if(set.has(v))set.delete(v);else{if(set.size>=max){toast(`Hooguit ${max}`);return}set.add(v)}b.setAttribute('aria-pressed',set.has(v)?'true':'false');paint(b)}
        else{sel[k]=+v;for(const x of one(k)){x.setAttribute('aria-pressed',x===b?'true':'false');paint(x)}}}}})}
E('k45_erf',{sys:1,need:()=>erfOk45(),t:'Je erfenis',x:()=>{const o=S.crim.org;return `Toen je ${S.crim.heir39} opvolgde, ging alleen ${o.name} mee: ${o.mem.length.toLocaleString('nl-NL')} leden, maar niet de trede, de steden en landen, de routes en het kartel. Tik hieronder aan wat je had, dan zet ik het terug en ben je weer kartelbaas. Wil je dat nu niet, tik dan op Annuleren: de knop Je erfenis herstellen staat bovenaan je organisatie.`},ch:[
 ['👑 Kiezen wat je had',()=>({go:erfPick45})]]});
EVMETA.k45_erf=['Je erfenis','👑'];
let ERFSEEN45=false;
loadLife=(f=>function(){const r=f.apply(this,arguments);setTimeout(()=>{try{if(!ERFSEEN45&&erfOk45()&&(ERFSEEN45=true)&&!Q.some(q=>q.id==='k45_erf')&&$('#modal').hidden&&curScreen==='game'){Q.unshift({id:'k45_erf',c:{}});processQ()}}catch(e){errLog(e,'opgevangen')}},500);return r})(loadLife);
// leden die nog naar een gebied wijzen dat niet meer bestaat (bijv. uit het leven van je ouder): weer "zonder gebied", zodat je ze kunt verdelen
mig42=(f=>function(){const r=f.apply(this,arguments);try{if(S&&S.crim&&S.crim.org41){const ids=new Set(AR42().map(a=>a.id));for(const e of LD42())if(e.m.ar&&!ids.has(e.m.ar))e.m.ar=null}}catch(e){}return r})(mig42);

// de knop bovenaan je organisatie en in de onderwereld, zolang je erfenis nog niet is teruggezet
function erfRow45(el){if(!erfOk45())return;const tmp=document.createElement('div');row(tmp,{ic:'👑',t:'Je erfenis herstellen',s:`${S.crim.org.name} weer een kartel maken, met jou als kartelbaas`,cls:'special',dots:true,on:erfPick45});
  const first=el.querySelector('.card');if(first&&first.nextSibling)el.insertBefore(tmp.firstChild,first.nextSibling);else el.appendChild(tmp.firstChild)}
sheetOrg41=(f=>function(el){const r=f.apply(this,arguments);try{erfRow45(el)}catch(e){}return r})(sheetOrg41);
if(typeof sheetOrg==='function')sheetOrg=(f=>function(el){const r=f.apply(this,arguments);try{erfRow45(el)}catch(e){}return r})(sheetOrg);
// de tijdmachine: elk jaar een opname, ook als je leven niet op een hele maand begon (verder als je kind of kleinkind).
// Vroeger alleen als S.m precies een veelvoud van 12 was; voor opvolgers kwam dat nooit, dus konden ze nooit terugspoelen.
snap=function(){if(!S||!Array.isArray(S.snaps))return;if(S.snaps.some(x=>x.m===S.m))return;const last=S.snaps[S.snaps.length-1];if(last&&S.m>last.m&&S.m-last.m<12)return;
  const c=Object.assign({},S);delete c.snaps;delete c.log;if(c.flags&&c.flags.mk){c.flags=Object.assign({},c.flags);delete c.flags.mk}
  S.snaps.push({m:S.m,ll:S.log.length,d:JSON.stringify(c)});while(S.snaps.length>11)S.snaps.shift()};
/* ================= FASE 46: vrienden als je wordt opgepakt, en nieuwe vijanden (vraag Thijmen 11 dec) =================
   46.1 als je wordt opgepakt, kunnen je politieke vrienden helpen: bij de inval van de recherche (p28_inval), bij je rechtszaak
        (s_trial) en in de gevangenis (k46_gratie, één keer per jaar)
   46.2 een rechercheur die weg is (pensioen, zaak gesloten) of een rivaal die dood of gevlucht is, blijft niet eeuwig "weg" staan:
        na een paar jaar kan er een nieuwe komen (vroeger kwam er nooit meer een) */

// ---------- 46.1 wie kan helpen bij politie en justitie ----------
// [sleutel, kans als omgekocht, kans als vriend] uit Het kartel; [sleutel, kans] uit je netwerk
function crimHelp46(kind){const out=[];const cc=S.p.country;const strong=kind==='gratie';
  if(S.crim.k43){const K=S.crim.k43;for(const [k,o,v] of strong?[['pres',.85,.55],['min',.75,.45]]:[['pres',.9,.6],['min',.85,.55],['chef',.55,.35],['burg',.3,.2]]){const p=polPow43(k,cc);if(!p)continue;const x=K.pol.find(y=>y.k===k&&y.cc===cc&&!y.out);if(x)out.push({p:p===1?o:v,t:`${x.first} ${x.last} (${lc43(polT43(x))})`,x})}}
  for(const [k,v] of strong?[['rechter',.45],['kamerlid',.35],['officier',.35]]:[['rechter',.65],['officier',.6],['kamerlid',.45],['recherche',kind==='inval'?.45:0],['wethouder',.25]]){if(!v)continue;const x=(S.crim.net38||[]).find(y=>y.k===k&&!y.out);if(x)out.push({p:v,t:`${x.first} ${x.last} (${lc43(NT38[k][1].replace(/^(Een|De) /,''))})`})}
  out.sort((a,b)=>b.p-a.p);if(out.length>1)out[0]=Object.assign({},out[0],{p:Math.min(.95,out[0].p+.05)});return out}
const useHelp46=h=>{if(h&&h.x)h.x.band=clamp(h.x.band-5)};
// bij de rechtszaak
if(EV.s_trial)EV.s_trial.ch.unshift(['🏛️ Je politieke vrienden laten ingrijpen',c=>{const h=crimHelp46('zaak')[0];if(!h)return '';useHelp46(h);
  if(chance(h.p)){hap(10);repAdd(4);return `${h.t} belt een paar mensen. Een week later laat het OM de zaak vallen: "onvoldoende bewijs". Je bent vrij.`}
  const m=Math.max(1,Math.round(c.m*.5));jail(m,c.w);return `${h.t} doet wat mogelijk is, maar de zaak is te groot. De straf valt wel lager uit: ${m>=12?(m/12).toLocaleString('nl-NL',{maximumFractionDigits:1})+' jaar':m+' maanden'}.`},()=>crimHelp46('zaak').length>0]);
// bij de inval van de recherche
if(EV.p28_inval)EV.p28_inval.ch.unshift(['📞 Je politieke vrienden bellen',()=>{const h=crimHelp46('inval')[0];if(!h)return '';useHelp46(h);
  if(chance(h.p*.85)){const d=DOS();d.ev=Math.max(0,d.ev-40);d.it=d.it.slice(0,-3);S.crim.dosQ=0;return `Je belt ${h.t}. Tien minuten later gaat de telefoon van de teamleider. Het arrestatieteam pakt in en vertrekt. Je dossier verdwijnt voorlopig in een la.`}
  const m=dosMonths(),w=dosWhat();dosClear();Q.push({id:'s_trial',c:{w,m}});return `${h.t} neemt niet op. Je gaat mee.`},()=>crimHelp46('inval').length>0]);
// in de gevangenis: één keer per jaar kunnen je vrienden proberen je eruit te halen
E('k46_gratie',{sys:1,need:()=>inJail()&&!(S.crim.jail&&(S.crim.jail.ds35||S.crim.jail.k43))&&crimHelp46('gratie').length>0,t:'Hulp van buiten',x:()=>{const h=crimHelp46('gratie')[0];return `Je advocaat komt op bezoek met een boodschap van ${h.t}: "Ik kan iets regelen. Gratie, of een fout in je dossier. Wil je dat?"`},ch:[
 ['🙏 Ja, regel het',()=>{const h=crimHelp46('gratie')[0];useHelp46(h);if(chance(h.p)){release('gratie');S.crim.post=null;return `Een maand later gaat de celdeur open. ${h.t} heeft woord gehouden. Officieel: "gratie om humanitaire redenen".`}
   if(chance(.5)){const J=S.crim.jail;if(J){const k=Math.round(J.left*.3);J.left=Math.max(1,J.left-k);return `Gratie lukt niet, maar je straf wordt wel ${k} maanden korter.`}}return 'Het lukt niet. De pers zit er te dicht bovenop. Volgend jaar misschien.'}],
 ['🙅 Nee, dat valt te veel op',()=>'Je zit je straf uit. Je vrienden onthouden dat je ze niet in gevaar bracht.']]});
EVMETA.k46_gratie=['Gevangenis','🏛️'];
F8.year.push(()=>{try{if(!S.alive||!inJail()||!S.crim||Q.some(q=>q.id==='k46_gratie'))return;if(crimHelp46('gratie').length&&(S.crim.jail.left||0)>=12)Q.push({id:'k46_gratie',c:{}})}catch(e){}});

// ---------- 46.2 nieuwe vijanden ----------
// vóór de jaarhaak van fase 37: wie al een paar jaar weg is, maakt plaats, zodat er een nieuwe kan komen
F8.year.unshift(()=>{try{if(!S.alive||!S.crim||!S.crim.nm37)return;const N=S.crim.nm37;N.was37=N.was37||[];
  if(N.rc&&N.rc.gone){if(!N.rcY)N.rcY=year();if(year()-N.rcY>=3){N.was37.push({k:'rc',n:`${N.rc.first} ${N.rc.last}`,y:year()});N.rc=null;N.rcY=year()-6}}
  const rv=N.rv;if(rv&&(rv.alive===false||rv.st==='gevlucht')){if(!N.rvG)N.rvG=year();if(year()-N.rvG>=2){N.was37.push({k:'rv',n:rv.nick,y:year()});N.rv=null;N.rvY=year()-5;N.rvG=0}}
  if(N.was37.length>6)N.was37=N.was37.slice(-6)}catch(e){}});
// het scherm Je vijanden: wie er vroeger was
sheetNm37=(f=>function(el){const r=f.apply(this,arguments);try{const N=NM();if(N.was37&&N.was37.length){const s=sec(el,'Vroeger');for(const x of N.was37.slice().reverse())row(s,{ic:x.k==='rc'?'🕵️':'🦈',t:x.n,s:x.k==='rc'?`rechercheur · tot ${x.y}`:`rivaal · tot ${x.y}`,dis:true});
  const em=[...el.querySelectorAll('p.empty')].find(p=>/nog geen vaste vijanden/.test(p.textContent));if(em)em.textContent='Op dit moment heeft niemand het op je gemunt. Dat kan zo weer veranderen.'}}catch(e){}return r})(sheetNm37);

// ---------- 13 dec: je imperium herstellen na de verkeerde update (vraag Thijmen: "geef me een pop-up voor herstellen van imperium") ----------
// één keer per leven, alleen voor levens met een organisatie die nog geen kartelbaas zijn, en alleen tot 16 december
const her13ids=()=>{try{return JSON.parse(localStorage.getItem('levensloop.her13')||'[]')}catch(e){return []}};
const herOk13=()=>!!(S&&S.alive&&!S.done&&S.crim&&!S.crim.erf13&&her13ids().includes(S.id)&&(S.crim.org41||S.crim.org)&&lvl41()<4&&Date.now()<Date.parse('2026-12-16T12:00:00'));
E('k13_herstel',{sys:1,need:()=>herOk13(),t:'Je imperium herstellen',x:()=>'Door een fout in een update ben je delen van je organisatie kwijtgeraakt. Tik aan wat je had (steden, landen, routes, compounds), dan zet ik het terug en ben je weer kartelbaas.',ch:[
 ['👑 Kiezen wat je had',()=>{S.crim.erf13=1;return {go:erfPick45}}],
 ['🙅 Niet nodig',()=>{S.crim.erf13=1;return 'Prima. Je speelt verder zoals je was.'}]]});
EVMETA.k13_herstel=['Je organisatie','👑'];
let HERSEEN13=false;
loadLife=(f=>function(){const r=f.apply(this,arguments);setTimeout(()=>{try{if(!HERSEEN13&&herOk13()&&(HERSEEN13=true)&&!Q.some(q=>q.id==='k13_herstel')&&$('#modal').hidden&&curScreen==='game'){Q.unshift({id:'k13_herstel',c:{}});processQ()}}catch(e){errLog(e,'opgevangen')}},700);return r})(loadLife);
sheetOrg41=(f=>function(el){const r=f.apply(this,arguments);try{if(herOk13()||(S.crim&&S.crim.erf13&&!S.crim.erf45done&&lvl41()<4&&her13ids().includes(S.id)&&Date.now()<Date.parse('2026-12-16T12:00:00'))){const tmp=document.createElement('div');row(tmp,{ic:'👑',t:'Je imperium herstellen',s:'Terugzetten wat je kwijtraakte door de fout in de update',cls:'special',dots:true,on:()=>{S.crim.erf13=1;erfPick45()}});const first=el.querySelector('.card');if(first&&first.nextSibling)el.insertBefore(tmp.firstChild,first.nextSibling);else el.appendChild(tmp.firstChild)}}catch(e){}return r})(sheetOrg41);
