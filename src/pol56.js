/* ================= FASE 56: politiek 2.0 (verbeterplan 8, gemiddeld zwaar) =================
   De politiek was al groot (verkiezingen, formatie, wetten, schandalen, presidentschap), maar moeilijk te vinden
   en je wist nooit wat je nodig had voor de volgende stap. Nieuw:
   - rij Politiek direct in het werkscherm (ui.js), de losse baan Politicus verdwijnt uit Speciale carrières
   - de weg naar de top (LAD56/req56, scherm sheetLad56, rij bovenaan het politiekscherm): per stap wat je nodig hebt
   - de rivaal die er al was (persoon met kind 'rivaal' in polPpl) krijgt een kracht p.s56 vanaf de landelijke politiek:
     debat, deal (p.al56), en als partijleider een greep naar het leiderschap (p56_leider)
   - de top moet je verdienen: lijsttrekker pas vanaf 30 jaar met 4 jaar ervaring en een landelijke functie (lead56),
     ministerspost vanaf 27 jaar als Kamerlid of na 6 jaar ervaring (ministerOffer omwikkeld), regeren kost populariteit na 4 jaar
   - einddoel: de geschiedenisboeken in (S.pol.top56 jaren aan de top, P.laws eigen wetten; S.hist56, prestatie hist56) */

const top56=()=>!!(S.pol&&S.pol.lvl==='mp');
function lad56(){sysChk();const pres=isPres();return ['lid','raad',pres?'stl':'weth','kamer',pres?'gov':'min','mp'].filter(l=>POLO[l])}
const rk56=l=>(POLO[l]||{r:0}).r;
function at56(){const P=S.pol;if(!P)return -1;const L=lad56();let i=L.indexOf(P.lvl);if(i<0){const r=rk56(P.lvl);i=0;L.forEach((l,k)=>{if(rk56(l)<=r)i=k})}return i}
function inGov56(){const W=polW();return !!(W&&W.gov&&S.pol&&W.gov.includes(S.pol.party))}
function req56(l){const P=S.pol,a=ageY();if(!P)return [];const ps=pollSeats();const m=ps[P.party]||0;const W=polW();const r=[];
  const big=Object.keys(ps).every(k=>k===P.party||(ps[k]||0)<=m);
  if(isPres()){const st=(t,v)=>[`${t} ${v}% (nu ${Math.round(t==='Partijsteun'?P.steun:P.pop)}%)`,(t==='Partijsteun'?P.steun:P.pop)>=v];const ex=n=>[`${n} jaar ervaring in een functie (nu ${P.oy||0})`,(P.oy||0)>=n];
    if(l==='raad')r.push(['18 jaar of ouder',a>=18],st('Partijsteun',40));else if(l==='stl')r.push([polT('raad')+' of hoger',rk56(P.lvl)>=1],st('Partijsteun',50),ex(1));
    else if(l==='kamer')r.push(['25 jaar of ouder',a>=25],st('Populariteit',35),ex(2));else if(l==='gov')r.push(['30 jaar of ouder',a>=30],st('Populariteit',45),ex(4));
    else if(l==='mp')r.push(['35 jaar of ouder',a>=35],st('Populariteit',55),st('Partijsteun',65),[`${polT('kamer')} of ${polT('gov').toLowerCase()} geweest`,rk56(P.lvl)>=3||(P.past||[]).some(x=>x.t===polT('kamer')||x.t===polT('gov'))]);}
  else if(l==='raad'){r.push(['18 jaar of ouder',a>=18],[`Kandidaat bij de gemeenteraadsverkiezingen (${W.nextGR})`,!!P.cand.gr],[`Partijsteun 40% voor een verkiesbare plek, of populariteit 30% voor voorkeursstemmen (nu ${Math.round(P.steun)}% en ${Math.round(P.pop)}%)`,P.steun>=40||P.pop>=30])}
  else if(l==='weth'||l==='stl'){r.push([`${polT('raad')}`,rk56(P.lvl)>=1],[`Partijsteun 55% (nu ${Math.round(P.steun)}%)`,P.steun>=55],[`1 jaar ervaring in een functie (nu ${P.oy||0})`,(P.oy||0)>=1])}
  else if(l==='kamer'){const pos=listPos('tk');r.push(['21 jaar of ouder',a>=21],[`Kandidaat voor ${PT().kamer} (${W.nextTK})`,!!P.cand.tk],[`Een verkiesbare plek: jij staat op ${pos}, je partij peilt ${m} zetels`,pos<=m||P.lead],[`2 jaar ervaring in een functie (nu ${P.oy||0})`,(P.oy||0)>=2])}
  else if(l==='min'||l==='gov'){r.push([`${polT('kamer')} of hoger`,rk56(P.lvl)>=3],[l==='min'?'Je partij zit in de regering':'Gekozen worden in je staat',l==='min'?inGov56():P.lvl==='gov'],[`Partijsteun 65% (nu ${Math.round(P.steun)}%)`,P.steun>=65],[`3 jaar ervaring (nu ${P.oy||0})`,(P.oy||0)>=3])}
  else if(l==='mp'){r.push(['Partijleider of lijsttrekker',!!P.lead],[isPres()?'Je partij staat er goed voor in de peiling':'Je partij is de grootste in de peiling',big],[`Populariteit 55% (nu ${Math.round(P.pop)}%)`,P.pop>=55],[`${rk56('min')?polT(isPres()?'gov':'min'):'Hoge functie'} geweest of 5 jaar ervaring`,rk56(P.lvl)>=4||(P.past||[]).some(x=>/Minister|Gouverneur|Vicepresident/.test(x.t))||(P.oy||0)>=5])}
  if(l==='mp'&&!isPres())r.splice(1,0,['30 jaar, 4 jaar ervaring en een landelijke functie (om lijsttrekker te worden)',lead56()]);
  const R=rvOn56()&&rv56();if(R&&!R.al56&&['kamer','min','gov','mp'].includes(l))r.push([`Sterker dan je rivaal ${rvN56(R)} (jij ${Math.round(P.steun)}, ${rvN56(R)} ${Math.round(R.s56)})`,P.steun>=R.s56]);
  return r}
const HOWP56='Stel je kandidaat bij Kandidaat stellen en voer campagne.';
const HOW56={raad:'Zet je op de lijst bij Verkiezingen en voer campagne in het jaar ervoor.',weth:'Na de verkiezingen vraagt je partij je soms als wethouder, als ze in het college komt.',stl:'Stel je kandidaat in je staat.',kamer:'Zet je op de kandidatenlijst. Hoe hoger je partijsteun, hoe hoger je plek.',min:'Bij een formatie kan je partij je vragen. Partijsteun en ervaring helpen.',gov:'Stel je kandidaat bij de verkiezingen in je staat.',mp:'Word lijsttrekker in het jaar voor de verkiezingen en win.'};

function sheetLad56(el){const P=S.pol;const L=lad56(),i=at56();
  card(el,`<h3>🏛️ De weg naar de top</h3><span class="muted">Van partijlid naar ${polT('mp').toLowerCase()}. Elke stap gaat via verkiezingen of je partij; dit zijn de dingen die je kans groot maken.${P&&P.top56?`<br>Jaren aan de top: ${P.top56} · eigen wetten: ${P.laws||0}`:''}</span>`);
  const s=sec(el,'De ladder');L.forEach((l,k)=>row(s,{ic:k<i?'✅':k===i?'📍':k===L.length-1?'👑':'🔒',t:polT(l),s:k===i?'Hier sta je nu':k===i+1?(isPres()?HOWP56:HOW56[l]||''):'',dis:k>i+1}));
  const n=L[i+1];if(n){const s2=sec(el,`Voor ${polT(n).toLowerCase()}`);for(const [t,o] of req56(n))row(s2,{ic:o?'✓':'✗',t,dis:!o})}
  const g=sec(el,'De geschiedenisboeken in');const tp=P?P.top56||0:0,lw=P?P.laws||0:0;
  if(S.hist56)row(g,{ic:'📜',t:'Gehaald',s:`In ${S.hist56.y} als ${S.hist56.t.toLowerCase()}`});
  else{row(g,{ic:tp>=8||(tp>=4&&lw>=3)?'✓':'✗',t:`8 jaar ${polT('mp').toLowerCase()} (nu ${tp}), of 4 jaar met 3 eigen wetten (nu ${lw})`,dis:true});row(g,{ic:P&&P.pop>=50?'✓':'✗',t:`Populariteit 50% als het zover is (nu ${P?Math.round(P.pop):0}%)`,dis:true})}
  rvSec56(el)}

sheetPol=(f=>function(el){const r=f.apply(this,arguments);try{const P=S.pol;if(!P||P.lvl==='dict')return r;
  const L=lad56(),i=at56(),n=L[i+1];const s=sec(el,'');
  row(s,{ic:'🏛️',t:'De weg naar de top',s:n?`Volgende stap: ${polT(n).toLowerCase()} · ${req56(n).filter(x=>x[1]).length} van ${req56(n).length} op orde`:`Jaren aan de top: ${P.top56||0}`,on:()=>openSheet('De weg naar de top',sheetLad56,true)});
  const c=el.querySelector('.card');if(c&&c.parentNode===el)el.insertBefore(s,c.nextSibling);
  // lijsttrekker pas als je er klaar voor bent
  if(!lead56())for(const b of el.querySelectorAll('.mrow'))if(/Lijsttrekker worden/.test(b.textContent)&&!b.disabled){b.disabled=true;b.onclick=null;const m=b.querySelector('small');if(m)m.textContent='Vanaf 30 jaar, met 4 jaar ervaring en een landelijke functie';const d=b.querySelector('.mdots,.mchev');if(d)d.remove()}}catch(e){console.warn(e)}return r})(sheetPol);
ministerOffer=(f=>function(){const P=S.pol;if(P&&!(ageY()>=27&&(rk56(P.lvl)>=3||(P.oy||0)>=6)))return;return f.apply(this,arguments)})(ministerOffer);

// ---------- de rivaal in je partij (de persoon die polPpl al maakt) ----------
const rvOn56=()=>!!(S.pol&&S.pol.party!=='own'&&rk56(S.pol.lvl)>=3);
function rv56(){if(!S.pol||typeof polPpl!=='function')return null;const p=polPpl().find(x=>x.kind==='rivaal');if(p&&p.s56==null)p.s56=clamp(Math.round(S.pol.steun+ri(-12,6)),15,90);return p||null}
const rvN56=p=>`${p.first} ${p.last}`;
function rvGone56(p){const P=S.pol;P.ppl=(P.ppl||[]).filter(x=>x!==p)}
const lead56=()=>{const P=S.pol;return !!P&&ageY()>=30&&(P.oy||0)>=4&&(rk56(P.lvl)>=3||(P.past||[]).some(x=>/Kamer|Minister|Burgemeester|Europarlement|Congres|Senat/i.test(x.t)))};
function rvSec56(el){const P=S.pol;if(!rvOn56())return;const R=rv56();if(!R)return;const n=rvN56(R);const s=sec(el,`Je rivaal: ${n}`);
  row(s,{ic:R.al56?'🤝':'🦊',t:n,s:R.al56?'Jullie werken nu samen':`Steun in de partij ${Math.round(R.s56)} · ${R.s56>P.steun?'sterker dan jij':'zwakker dan jij'}`,on:typeof sheetPolP==='function'?()=>openSheet(R.first,e=>sheetPolP(e,R),true):null});
  if(R.al56)return;
  row(s,{ic:'🎤',t:'Uitdagen in een debat',s:S.acts.rv56?'Dit jaar al gedaan':'Wie overtuigt de leden?',dis:!!S.acts.rv56,on:()=>doAct('Debat met je rivaal',()=>{S.acts.rv56=1;const w=chance(clamp(.45+(S.st.smarts-55)/200+(P.steun-R.s56)/150,.15,.85));if(w){R.s56=Math.max(5,R.s56-ri(6,12));P.steun=clamp(P.steun+3);R.rel=clamp((R.rel||30)-5);return `Je wint het debat. ${R.first} staat te stamelen.`}P.steun=clamp(P.steun-3);R.s56=Math.min(98,R.s56+4);return `${R.first} is scherper vanavond. De leden klappen voor de ander.`})});
  row(s,{ic:'🤝',t:'Een deal sluiten',s:S.acts.rv56?'Dit jaar al gedaan':'Een topfunctie beloven als jij wint',dis:!!S.acts.rv56,on:()=>doAct('Deal met je rivaal',()=>{S.acts.rv56=1;if(chance(R.s56>P.steun?.3:.6)){R.al56=1;R.rel=clamp((R.rel||30)+30);P.steun=clamp(P.steun+5);return `${R.first} slaat toe. Samen staan jullie sterk.`}return `${R.first} lacht: "Ik wil zelf de baas worden."`})})}
E('p56_leider',{sys:1,need:()=>{const R=rvOn56()&&rv56();return !!(R&&!R.al56&&S.pol.lead)},t:'Een greep naar het leiderschap',x:()=>`${rvN56(rv56())} wil partijleider worden en daagt je uit. De leden stemmen.`,ch:[
 ['🗳️ De stemming aangaan',()=>{const P=S.pol,R=rv56(),n=rvN56(R);const win=chance(clamp(.5+(P.steun-R.s56)/80+(P.pop-50)/200,.1,.9));if(win){rvGone56(R);P.steun=clamp(P.steun+6);L(`🗳️ Je won de strijd om het partijleiderschap van ${n}.`,'good');return `Je wint de stemming. ${n} verlaat de partijtop.`}
   P.lead=0;P.steun=clamp(P.steun-10);rvGone56(R);if(S.pw&&S.pw.lead)S.pw.lead[P.party]=n;L(`🗳️ ${n} is de nieuwe partijleider. Jij verloor de stemming.`,'bad big');if(P.lvl==='mp'&&!isPres()&&typeof loseOffice==='function'){loseOffice(`Je treedt af als ${polT('mp').toLowerCase()}. ${n} neemt het over.`);setOffice('kamer')}return `Je verliest. ${n} wordt partijleider.`}],
 ['🏳️ Opstappen als leider',()=>{const P=S.pol,R=rv56(),n=rvN56(R);P.lead=0;P.pop=clamp(P.pop+3);rvGone56(R);if(S.pw&&S.pw.lead)S.pw.lead[P.party]=n;if(P.lvl==='mp'&&!isPres()&&typeof loseOffice==='function'){loseOffice(`Je geeft het stokje over aan ${n}.`);setOffice('kamer')}return `Je laat het leiderschap aan ${n}. Jullie scheiden als vrienden.`}]]});
Object.assign(EVMETA,{p56_leider:['Politiek','🗳️']});

// ---------- jaarhaak ----------
F8.year.push(()=>{try{const P=S.pol;if(!S.alive||!P||P.lvl==='dict'||inJail())return;
  if(P.lvl==='mp')P.top56=(P.top56||0)+1;
  // de rivaal groeit mee vanaf de landelijke politiek
  if(rvOn56()){const R=rv56();if(R&&!R.al56){R.s56=clamp(R.s56+ri(-2,4),5,98);if(R.s56>P.steun+10)P.steun=clamp(P.steun-2);if(P.lead&&R.s56>P.steun&&chance(.25))Q.push({id:'p56_leider'})}}
  // regeren kost populariteit
  if(P.lvl==='mp'&&(P.top56||0)>4)P.pop=clamp(P.pop-ri(1,4));
  // einddoel
  if(!S.hist56&&((P.top56||0)>=8||((P.top56||0)>=4&&(P.laws||0)>=3))&&P.pop>=50){S.hist56={y:year(),t:polT('mp'),c:S.p.country};MS(`Ging de geschiedenisboeken in als ${polT('mp').toLowerCase()}`,3);L('📜 Je gaat de geschiedenisboeken in. Over jou zullen kinderen op school leren.','good big')}
}catch(e){console.warn(e)}});

ACH.push(['hist56','De geschiedenisboeken','Wees lang en geliefd aan de top van je land']);
F8.ach.push(add=>{if(S.hist56)add('hist56')});
story=(f=>function(){const a=f.apply(this,arguments);try{if(S.hist56&&Array.isArray(a))a.splice(Math.min(1,a.length),0,`Als ${S.hist56.t.toLowerCase()} ging ${S.p.first} de geschiedenisboeken in.`)}catch(e){}return a})(story);
