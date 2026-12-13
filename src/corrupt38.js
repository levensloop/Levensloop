/* ================= FASE 38: corruptie en mollen =================
   38.1 je netwerk (NET38(), S.crim.net38): mensen bij politie, justitie, douane en politiek die je betaalt (eenmalig + elk jaar);
        elk heeft een eigen voordeel; elk jaar een kleine kans op een integriteitsonderzoek (c38_onderzoek)
        de corrupte agent (contact uit fase 24) en een omgekochte rechercheur (fase 37) tellen mee
   38.2 een tip vooraf: met iemand bij de politie hoor je soms van een inval voordat die komt (c38_tip)
   38.3 mollen: een informant of undercoveragent in je crew of organisatie (S.crim.mol38); aanwijzingen in je logboek,
        testen met valse informatie, iemand beschuldigen, een gevonden mol eruit gooien of gebruiken */

const NT38={
 officier:['🧑‍⚖️','Een officier van justitie','Lagere eisen in je rechtszaken (−25% straf)',40000,15000,160],
 rechter:['⚖️','Een rechter','Mildere vonnissen (−35% straf)',90000,30000,260],
 recherche:['🕵️','Iemand bij de recherche','Bewijs verdwijnt: elk jaar minder in je dossier',30000,12000,120],
 douane:['🛃','Een douanier','Drugs en smokkelwaar komen makkelijker binnen; minder kans op een inval',25000,10000,120],
 wethouder:['🏛️','Een wethouder','Vergunningen en weinig vragen: witwassen valt minder op',35000,12000,180],
 kamerlid:['🎙️','Een Kamerlid','Onderzoeken naar jou lopen vast; minder verdenking bij de FIOD',120000,40000,350]};
const NET38=()=>{const C=S.crim;if(!C.net38)C.net38=[];return C.net38};
const hasNet=k=>NET38().some(x=>x.k===k&&!x.out)||(k==='politie'&&(typeof hasCon==='function'&&hasCon('agent')||(S.crim.nm37&&S.crim.nm37.rc&&S.crim.nm37.rc.paid&&!S.crim.nm37.rc.gone)))||(k==='recherche'&&!!(S.crim.nm37&&S.crim.nm37.rc&&S.crim.nm37.rc.paid&&!S.crim.nm37.rc.gone));
const fee38=x=>Math.round(NT38[x.k][4]*(S.cpi||1));

// ---------- 38.1 werven ----------
function recruit38(k){const T=NT38[k],cpi=S.cpi||1,kost=Math.round(T[3]*cpi);if(!canPay(kost)){toast('Niet genoeg geld');return}
  doAct('Omkopen',()=>{payDirty(kost);S.acts.nw38=(+S.acts.nw38||0)+1;const cr=CR();const p=clamp(.35+((cr.rep||0)-T[5])/600+(hasNet('politie')?.05:0),.12,.8);
    if(chance(p)){const g=pick(['m','v']);const q=mkPerson('ambtenaar',g,S.m-ri(35,60)*12);NET38().push({k,id:q.id,first:q.first,last:q.last,g,ap:q.ap,y:year(),loy:ri(50,80)});repAdd(4);
      return `${q.first} ${q.last} neemt de envelop aan. ${T[1]} werkt voortaan voor jou. Elk jaar kost het ${fmt(fee38({k}))}.`}
    dosAdd('tip','poging tot omkoping');if(chance(.25))Q.push({id:'s_trial',c:{w:'omkoping van een ambtenaar',m:ri(12,36)}});return 'Het geld wordt teruggeschoven. "Dit gesprek heeft niet plaatsgevonden." Maar er wordt wel een notitie van gemaakt.'},true,T[0])}
function recruitMenu38(){const cpi=S.cpi||1,rep=CR().rep||0;const ch=Object.entries(NT38).filter(([k])=>!NET38().some(x=>x.k===k&&!x.out)).map(([k,T])=>({t:T[1],ic:T[0],s:rep<T[5]?`Je bent nog niet bekend genoeg (reputatie ${T[5]})`:`${fmt(Math.round(T[3]*cpi))} + ${fmt(Math.round(T[4]*cpi))} per jaar · ${T[2]}`,dis:rep<T[5]||!canPay(Math.round(T[3]*cpi))||(+S.acts.nw38||0)>=8,on:()=>{closeModal();recruit38(k)}}));
  if(!ch.length){toast('Je hebt al overal iemand');return}modal({title:'Iemand benaderen',em:'💼',cat:'Corruptie',text:(+S.acts.nw38||0)>=8?'Je hebt dit jaar al 8 mensen benaderd. Meer valt te veel op.':'Wie wil je op je loonlijst? Mislukt het, dan komt het in je dossier.',choices:opts(ch)})}

// ---------- de jaarhaak: betalen, onderzoeken, effecten, mollen ----------
F8.year.push(()=>{if(!S.alive)return;const N=NET38();const act=N.filter(x=>!x.out);
  if(act.length&&!inJail()){let tot=0;for(const x of act){const f=fee38(x);if(canPay(f)){payDirty(f);tot+=f}else{x.out='gestopt';x.loy=0;L(`${x.first} ${x.last} krijgt geen geld meer en stopt. Hopelijk houdt ${x.g==='v'?'ze':'hij'} ${x.g==='v'?'haar':'zijn'} mond.`,'bad');if(chance(.3))dosAdd('getuige','ex-contact praat')}}
    if(tot)L(`Je netwerk kost je dit jaar ${fmt(tot)} aan enveloppen.`,'sys')}
  if(act.length&&!S.acts.ond38&&chance(Math.min(.25,.06*act.length))){const x=pick(act);S.acts.ond38=1;Q.push({id:'c38_onderzoek',c:{id:x.id}})}
  if(hasNet('recherche')){const d=DOS();if(d.ev>0){d.ev=Math.max(0,d.ev-ri(8,15));if(d.it.length)d.it.shift()}}
  if((hasNet('wethouder')||hasNet('kamerlid'))&&S.crim.ww){const w=S.crim.ww;w.v=Math.max(0,(w.v||0)-(hasNet('kamerlid')?15:8))}
  mole38Year()});
E('c38_onderzoek',{sys:1,need:c=>NET38().some(x=>x.id===c.id&&!x.out),t:'Een onderzoek',x:c=>{const x=NET38().find(y=>y.id===c.id);return `De rijksrecherche onderzoekt ${x.first} ${x.last} (${NT38[x.k][1].toLowerCase()}). Als ${x.g==='v'?'ze':'hij'} gaat praten, kom jij in de problemen.`},ch:[
 ['💼 Een topadvocaat voor je contact betalen',c=>{const x=NET38().find(y=>y.id===c.id);const k=Math.round(20000*(S.cpi||1));payDirty(Math.min(k,Math.max(0,S.money)));if(chance(.65)){x.loy=clamp(x.loy+10);return `Het onderzoek loopt dood. ${x.first} blijft op zijn plek, en is je dankbaar.`}x.out='ontslagen';return `${x.first} wordt ontslagen, maar zwijgt. Je bent een contact kwijt.`}],
 ['✈️ Je contact het land uit helpen',c=>{const x=NET38().find(y=>y.id===c.id);const k=Math.round(35000*(S.cpi||1));payDirty(Math.min(k,Math.max(0,S.money)));x.out='gevlucht';return `${x.first} zit dezelfde avond in een vliegtuig naar het zuiden. Geen getuige, geen probleem.`}],
 ['🚪 Laten vallen',c=>{const x=NET38().find(y=>y.id===c.id);x.out='gevallen';if(chance(.4)){dosAdd('getuige','een corrupte ambtenaar praat');Q.push({id:'s_trial',c:{w:'omkoping van een ambtenaar',m:ri(18,48)}});return `${x.first} legt een volledige verklaring af. Met jouw naam erin.`}return `${x.first} houdt ${x.g==='v'?'haar':'zijn'} mond. Voor nu.`}]]});

// straf lager met een officier of rechter
jail=(f=>function(m,w){if(!inJail()&&m>1&&!/ontsnapping|overtreden/.test(w||'')){let k=1;if(hasNet('officier'))k*=.75;if(hasNet('rechter'))k*=.65;if(k<1){const m2=Math.max(1,Math.round(m*k));if(m2<m){m=m2;S.crim.cor38=1}}}return f.call(this,m,w)})(jail);
L=(f=>function(t,c){if(typeof t==='string'&&S&&S.crim&&S.crim.cor38&&/^Je gaat .* de gevangenis in/.test(t)){S.crim.cor38=0;const r=f.apply(this,arguments);f.call(this,`Je mensen bij justitie hebben hun werk gedaan: ${hasNet('rechter')?'de rechter':'de officier'} was opvallend mild.`,'sys');return r}return f.apply(this,arguments)})(L);
// minder bewijs met iemand bij de politie of de douane
dosAdd=(f=>function(k,why){if((hasNet('politie')&&['tip','getuige'].includes(k)&&chance(.3))||(hasNet('douane')&&/drug|smokkel|inval/i.test(why||'')&&chance(.4)))return 0;return f.apply(this,arguments)})(dosAdd);

// ---------- 38.2 een tip vooraf ----------
processQ=(f=>function(){try{const q=Q[0];if(q&&S.alive&&!inJail()&&['p28_inval','d27_inval'].includes(q.id)&&!q.c38){const ok=(hasNet('politie')||hasNet('recherche'))&&chance(.5)||(q.id==='d27_inval'&&hasNet('douane')&&chance(.35));q.c38=1;if(ok)Q[0]={id:'c38_tip',c:{was:q.id}}}}catch(e){}return f.apply(this,arguments)})(processQ);
E('c38_tip',{sys:1,need:()=>!inJail(),t:'Een tip',x:()=>`Je telefoon gaat om middernacht. Je contact bij de politie, fluisterend: "Morgen om vijf uur. Ruim alles op."`,ch:[
 ['🧹 Alles opruimen',c=>{const d=DOS();d.ev=Math.min(d.ev,55);if(c.was==='d27_inval'&&S.crim.dr){const dr=S.crim.dr;let n=0;for(const k in dr.inv){n+=dr.inv[k];dr.inv[k]=Math.round(dr.inv[k]*.5)}}repAdd(2);return 'Om vijf uur staat er een arrestatieteam in je gang. Ze vinden niets. Helemaal niets.'}],
 ['✈️ Een paar weken naar het buitenland',c=>{const d=DOS();d.ev=Math.min(d.ev,65);cash(-Math.round(3000*(S.cpi||1)));hap(3);return 'Je zit op een terras in de zon als je huis wordt doorzocht. Zonder jou valt er niemand te arresteren.'}]]});

// ---------- 38.3 mollen ----------
function crewList38(){const out=[];const cw=CW();if(cw)for(const m of cw.mem)if(!m.jail){const p=cwP(m);if(p)out.push({src:'cw',id:m.id,p,m})}
  const o=S.crim.org;if(o&&Array.isArray(o.mem))for(const p of o.mem)if(p&&p.id&&p.first&&p.alive!==false)out.push({src:'org',id:p.id,p});return out}
function moleP38(){const M=S.crim.mol38;if(!M||M.gone)return null;return crewList38().find(x=>x.id===M.id)||null}
const HINT38=['stelt opvallend veel vragen over de volgende klus','belt vaak met een nummer dat niemand kent','heeft ineens een nieuwe auto, maar niemand weet waarvan','was er niet bij toen de politie bij jullie vorige klus opdook','gaat altijd even weg om "te roken" als er plannen worden gemaakt'];
function mole38Year(){if(inJail())return;const M=S.crim.mol38,list=crewList38();
  if((!M||M.gone)&&list.length>=2&&(year()-((M&&M.gy)||0)>=5)&&((S.crim.nm37&&S.crim.nm37.rc&&!S.crim.nm37.rc.gone&&!S.crim.nm37.rc.paid)||DOS().ev>=30)&&chance(.15)){const x=pick(list);S.crim.mol38={id:x.id,k:S.crim.nm37&&S.crim.nm37.rc&&S.crim.nm37.rc.obs>60&&chance(.5)?'undercover':'informant',y:year(),found:0};return}
  const m=moleP38();if(!m){if(M&&!M.gone){M.gone=1;M.gy=year()}return}if(M.found)return;
  dosAdd('informant','een mol in je kring');
  if(chance(.55)){const real=chance(.65);const who=real?m:pick(list.filter(x=>x.id!==m.id))||m;L(`🐀 ${who.p.first} ${pick(HINT38)}.`,'sys')}
  if(year()-M.y>=4&&DOS().ev>=70&&!Q.some(q=>q.id==='p28_inval'))Q.push({id:'p28_inval',c:{}})}
function moleTest38(){const list=crewList38();if(!list.length){toast('Er is niemand om te testen');return}modal({title:'Valse informatie',em:'🧪',cat:'Een mol?',text:'Je vertelt één persoon over een klus die niet bestaat. Als de politie daar opduikt, weet je genoeg.',choices:opts(list.map(x=>({t:x.p.first,ic:faceOf(x.p),s:x.p.clean38?'Eerder getest: schoon':x.src==='cw'?'je crew':'je organisatie',on:()=>{closeModal();doAct('Testen',()=>{S.acts.mt38=1;const M=S.crim.mol38;if(M&&!M.gone&&M.id===x.id&&chance(.8)){M.found=1;return `Twee dagen later staan er zes agenten bij de lege loods die je alleen aan ${x.p.first} had genoemd. Je weet het nu zeker.`}x.p.clean38=1;return `Er gebeurt niets. ${x.p.first} lijkt schoon.`},true,'🧪')}})))})}
function moleAccuse38(){const list=crewList38();modal({title:'Iemand beschuldigen',em:'☝️',cat:'Een mol?',text:'Als je de verkeerde beschuldigt, verlies je iemand die trouw was, en de rest vertrouwt je minder.',choices:opts(list.map(x=>({t:x.p.first,ic:faceOf(x.p),s:x.p.clean38?'Eerder getest: schoon':'',on:()=>{closeModal();const M=S.crim.mol38;if(M&&!M.gone&&M.id===x.id){M.found=1;Q.unshift({id:'c38_mol',c:{id:x.id}});processQ();return}
    doAct('Beschuldigen',()=>{if(x.src==='cw'){const cw=CW();cw.mem=cw.mem.filter(m=>m.id!==x.id);for(const m of cw.mem)m.loy=clamp((m.loy||50)-10)}else{const o=S.crim.org;o.mem=o.mem.filter(p=>p.id!==x.id)}repAdd(-4);return `${x.p.first} vertrekt woedend. "Na alles wat ik voor je gedaan heb." De anderen kijken je anders aan.`},true,'☝️')}})))})}
E('c38_mol',{sys:1,need:c=>!!moleP38(),t:'De mol',x:c=>{const m=moleP38(),M=S.crim.mol38;return `${m.p.first} zit op een stoel in een lege garage. Na een uur geeft ${m.p.g==='v'?'ze':'hij'} het toe: ${M.k==='undercover'?'een undercoveragent, al die tijd':'een informant, al jaren betaald door de politie'}.`},ch:[
 ['🚪 Eruit gooien',()=>{const m=moleP38(),M=S.crim.mol38;rm38(m);M.gone=1;M.gy=year();repAdd(5);return `${m.p.first} verdwijnt uit je leven. De politie verliest haar ogen en oren.`}],
 ['🎭 Laten zitten en valse info voeren',()=>{const m=moleP38(),M=S.crim.mol38;M.fed=1;const d=DOS();d.ev=Math.max(0,d.ev-25);if(S.crim.nm37&&S.crim.nm37.rc&&!S.crim.nm37.rc.gone){S.crim.nm37.rc.cool=year()+1;S.crim.nm37.rc.obs=clamp(S.crim.nm37.rc.obs-10)}return `${m.p.first} blijft, maar vertelt de politie voortaan precies wat jij wilt. Ze jagen een jaar lang op spoken.`}],
 ['🤝 Omdraaien: voortaan voor jou',()=>{const m=moleP38(),M=S.crim.mol38;if(chance(M.k==='undercover'?.2:.5)){M.gone=1;M.gy=year();if(!NET38().some(x=>x.k==='recherche'&&!x.out))NET38().push({k:'recherche',id:m.p.id,first:m.p.first,last:m.p.last||'',g:m.p.g,ap:m.p.ap,y:year(),loy:40});return `${m.p.first} werkt voortaan voor twee kanten, maar vooral voor jou. Je hebt nu iemand bij de recherche.`}rm38(m);M.gone=1;M.gy=year();dosAdd('getuige','mol ontsnapt');return `${m.p.first} knikt, en is de volgende ochtend verdwenen. Met alles wat ${m.p.g==='v'?'ze':'hij'} weet.`}]]});
function rm38(m){if(m.src==='cw'){const cw=CW();cw.mem=cw.mem.filter(x=>x.id!==m.id)}else{const o=S.crim.org;if(o&&o.mem)o.mem=o.mem.filter(p=>p.id!==m.id)}}

// ---------- het scherm ----------
function sheetNet38(el){const N=NET38(),cpi=S.cpi||1;const act=N.filter(x=>!x.out);
  card(el,`<h3>💼 Je netwerk</h3><span class="muted">Mensen bij politie, justitie, douane en politiek die voor jou werken. Elk jaar betaal je ze, en elk jaar is er een kleine kans dat er een onderzoek naar ze komt.</span>`);
  const s=sec(el,'Op je loonlijst');
  if(typeof hasCon==='function'&&hasCon('agent'))row(s,{ic:'👮',t:'De corrupte agent',s:'Je contact uit de buurt · waarschuwt soms voor een inval'});
  {const rc=S.crim.nm37&&S.crim.nm37.rc;if(rc&&rc.paid&&!rc.gone)row(s,{ic:'🕵️',t:`${rc.first} ${rc.last}`,s:'De rechercheur die jou zou pakken · kijkt nu de andere kant op'})}
  for(const x of act){const T=NT38[x.k];row(s,{ic:T[0],t:`${x.first} ${x.last}`,role:T[1].replace(/^Een /,'').toLowerCase(),s:`${T[2]} · ${fmt(fee38(x))} per jaar`})}
  if(!act.length&&!(typeof hasCon==='function'&&hasCon('agent')))empty(s,'Nog niemand.');
  row(s,{ic:'➕',t:'Iemand benaderen',s:(+S.acts.nw38||0)>=8?'Dit jaar al 8 mensen benaderd':`Agenten, rechters, douane, politici${S.acts.nw38?` · nog ${8-S.acts.nw38} dit jaar`:''}`,dis:(+S.acts.nw38||0)>=8,dots:true,on:recruitMenu38});
  const gone=N.filter(x=>x.out);if(gone.length){const g=sec(el,'Vroeger');for(const x of gone.slice(-4))row(g,{ic:NT38[x.k][0],t:`${x.first} ${x.last}`,s:{gestopt:'gestopt toen je niet meer betaalde',ontslagen:'ontslagen na een onderzoek',gevlucht:'naar het buitenland',gevallen:'door jou laten vallen'}[x.out]||x.out})}
  const list=crewList38();if(list.length){const M=S.crim.mol38;const m=sec(el,'🐀 Mollen');
    if(M&&!M.gone&&M.found&&moleP38())row(m,{ic:'🐀',t:`${moleP38().p.first} is de mol`,s:M.fed?'Je voert valse informatie':'Wat doe je ermee?',dots:!M.fed,on:M.fed?null:()=>{Q.unshift({id:'c38_mol',c:{}});processQ()}});
    else{row(m,{ic:'🧪',t:'Iemand testen met valse informatie',s:S.acts.mt38?'Dit jaar al gedaan':'Wie praat er met de politie?',dis:!!S.acts.mt38,dots:true,on:moleTest38});
      if(hasNet('politie')||hasNet('recherche'))row(m,{ic:'📞',t:'Je contact bij de politie vragen',s:S.acts.mc38?'Dit jaar al gevraagd':'Weet iemand of er een informant is?',dis:!!S.acts.mc38,on:()=>doAct('Navragen',()=>{S.acts.mc38=1;const mp=moleP38();if(mp&&chance(.6)){S.crim.mol38.found=1;return `"Ik heb niks gezegd, maar kijk eens goed naar ${mp.p.first}."`}return mp?'"Ik hoor niks." Of je contact durft het niet te zeggen.':'"Er zit niemand bij jullie. Daar zou ik het van weten."'},true,'📞')});
      row(m,{ic:'☝️',t:'Iemand beschuldigen',s:'Als je het mis hebt, raak je iemand kwijt',dots:true,on:moleAccuse38})}}}
sheetCrime=(f=>function(el){const r=f.apply(this,arguments);try{if(ageY()>=18&&(CR().rep||0)>=40){const s=[...el.querySelectorAll('.shead')].find(h=>/Vijanden/.test(h.textContent));const box=s?s.parentNode:sec(el,'🎯 Vijanden');const n=NET38().filter(x=>!x.out).length+(typeof hasCon==='function'&&hasCon('agent')?1:0);
  row(box,{ic:'💼',t:'Je netwerk',s:`${n?n+' '+(n===1?'persoon':'mensen')+' op je loonlijst':'Agenten, rechters, douane, politici omkopen'}`,on:()=>openSheet('Je netwerk',sheetNet38,true)})}}catch(e){}return r})(sheetCrime);
EVMETA.c38_onderzoek=['Corruptie','🔎'];EVMETA.c38_tip=['Corruptie','📞'];EVMETA.c38_mol=['Een mol','🐀'];
