/* ================= FASE 24: misdaadcarrière (verbeterplan 4) =================
   Het fundament onder de misdaad-overhaul. Alles blijft op spelniveau.
   S.crim.cr = {nick, rep, sk:{sluip,rijd,kraak,intim}, con:{id:{n,y}}, hs (gezien aantal overvallen), ry (laatste klus)}
   24.1 rang (RANK24) op basis van reputatie; straatnaam (c24_nick)
   24.2 vier criminele vaardigheden; ze groeien door te doen en verlagen je pakkans
   24.3 contacten (CON24) die je leert kennen naarmate je bekender wordt (c24_contact)
   24.4 het misdaadscherm opnieuw ingedeeld (sheetCrime vervangen) */

const RANK24=[[0,'Nobody','🫥'],[10,'Kruimeldief','🧢'],[35,'Straatboef','🧥'],[80,'Bekend gezicht','🕶️'],[160,'Zware jongen','⛓️'],[300,'Topcrimineel','💼'],[550,'Legende','👑']];
const CSK24=[['sluip','Sluipen','🥷'],['rijd','Rijden','🏎️'],['kraak','Kraken','🔓'],['intim','Intimideren','😠']];
const CRSK={winkel:['sluip'],zak:['sluip'],graffiti:['sluip'],inbraak:['sluip','kraak'],auto:['kraak','rijd'],smokkel:['rijd'],dealen:['intim'],afpersing:['intim'],heling:['intim'],hacken:['kraak'],online:['kraak'],fraude:['kraak'],snoep:['sluip']};
function CR(){const C=S.crim;if(!C.cr){// oude levens: een rang op basis van wat je al deed
    const rep=Math.round((C.rec||[]).length*8+(C.heists||0)*25+(S.flags.moord?30:0)+(C.org?20:0)+((C.dirty||0)>0?5:0));const b=clamp(8+rep/8,8,70);
    C.cr={nick:'',rep,sk:{sluip:Math.round(b),rijd:Math.round(b*.8),kraak:Math.round(b*.8),intim:Math.round(b*.9)},con:{},hs:C.heists||0,rk:0};C.cr.rk=rankIdx(rep)}return C.cr}
const rankIdx=r=>{let i=0;for(let k=0;k<RANK24.length;k++)if(r>=RANK24[k][0])i=k;return i};
const rankOf=()=>RANK24[rankIdx(CR().rep)];
function repAdd(n){const c=CR();const before=rankIdx(c.rep);c.rep=Math.max(0,Math.round(c.rep+n));c.ry=year();const after=rankIdx(c.rep);
  if(after>before){c.rk=after;const R_=RANK24[after];L(`${R_[2]} In de onderwereld ben je nu een ${R_[1].toLowerCase()}.`,'big');if(after>=4)MS(`Werd een ${R_[1].toLowerCase()} in de onderwereld`,1)}
  if(!c.nick&&!c.nickAsk&&c.rep>=15&&!Q.some(q=>q.id==='c24_nick')){c.nickAsk=1;Q.push({id:'c24_nick'})}
  for(const k of Object.keys(CON24))if(!c.con[k]&&!((c.conNo||{})[k]&&year()-c.conNo[k]<3)&&c.rep>=CON24[k][3]&&!Q.some(q=>q.id==='c24_contact')){Q.push({id:'c24_contact',c:{k}});break}}
function skUp(ids,n){const c=CR();for(const k of ids||[])c.sk[k]=clamp((c.sk[k]||10)+n)}
const nickTxt=()=>{const c=CR();return c.nick?`"${c.nick}"`:''};

// ---------- 24.1 straatnaam ----------
function nickOpts(){const f=S.p.first;const A=['Snelle','Stille','Gladde','Kleine','Grote','Gekke','Koude','Gouden'],N=['Schim','Vos','Kat','Spook','Haai','Wolf','Slang','Raaf','Bliksem','Kameleon'];
  return [`${pick(A)} ${f}`,`De ${pick(N)}`,`${f} de ${pick(N)}`,`${f[0].toUpperCase()}-${pick(['Money','Boy','Star','Flex','Dawg'])}`].filter((x,i,a)=>a.indexOf(x)===i).slice(0,3)}
E('c24_nick',{sys:1,need:()=>!CR().nick&&!inJail(),t:'Je straatnaam',x:'Op straat beginnen mensen over je te praten. Je hebt een naam nodig. Hoe noemen ze je?',ch:[]});
Object.defineProperty(EV.c24_nick,'ch',{get(){return nickOpts().map(n=>[`😎 ${n}`,()=>{CR().nick=n;hap(2);return `Vanaf nu kent iedereen je als "${n}".`}]).concat([['🙅 Gewoon je eigen naam',()=>{CR().nick=S.p.first;return 'Geen bijnaam nodig. Je naam zegt genoeg.'}]])}});
EVMETA.c24_nick=['Misdaad','😎'];

// ---------- 24.3 contacten ----------
// [rol, emoji, korte uitleg, reputatie nodig]
const CON24={heler:['De heler','📦','Koopt gestolen spullen en wisselt zwart geld',15],smokkelaar:['De smokkelaar','🚤','Maakt smokkelen en dealen veiliger',40],uitrusting:['De leverancier','🧰','Beter gereedschap: inbreken en auto\'s stelen gaan makkelijker',60],
  vervalser:['De vervalser','🪪','Valse papieren; maakt fraude en online oplichting veiliger',100],advocaat:['De advocaat','⚖️','Een vaste advocaat: kortere straffen',100],agent:['De corrupte agent','👮','Laat de politie wegkijken',220]};
const CONNM={heler:['Ome Kees','Rooie Ria','Sjaak','Mo de Marktman'],smokkelaar:['Kapitein Bram','Yusuf','De Belg','Natasja'],uitrusting:['Grijze Henk','Mr. Fix','Tante Truus','Dirk de Doos'],vervalser:['De Kunstenaar','Pietje Precies','Madame Papier'],advocaat:['Mr. Van den Berg','Mr. Koster','Mr. El Idrissi'],agent:['Agent Bakker','Inspecteur V.','Brigadier Smit']};
E('c24_contact',{sys:1,need:c=>!!c&&!CR().con[c.k]&&!inJail(),t:'Een nieuw contact',x:c=>{const C=CON24[c.k];c.n=c.n||pick(CONNM[c.k]);return `${C[1]} Via via leer je ${c.n} kennen: ${C[0].toLowerCase()}. ${C[2]}.`},ch:[
  ['🤝 Leuk je te leren kennen',c=>{CR().con[c.k]={n:c.n||pick(CONNM[c.k]),y:year()};return `${c.n} geeft je een nummer. "Bel alleen als het belangrijk is."`}],
  ['🙅 Liever niet',c=>{const cr=CR();cr.conNo=cr.conNo||{};cr.conNo[c.k]=year();return 'Je houdt afstand. Misschien later.'}]]});
EVMETA.c24_contact=['Misdaad','📇'];
const hasCon=k=>!!(S.crim&&S.crim.cr&&S.crim.cr.con&&S.crim.cr.con[k]);
function conMenu(k){const C=CON24[k],c=CR().con[k],cp=S.cpi||1;const ch=[];
  if(k==='heler'){const d=Math.round(S.crim.dirty||0);const max=Math.min(d,Math.round(20000*cp));ch.push({t:'💶 Zwart geld wisselen',s:d<100?'Je hebt geen zwart geld':`Tot ${fmt(max)} per jaar · ${c.n} houdt 30%`,dis:d<100||!!S.acts.heler24,on:()=>{closeModal();amountModal('Zwart geld wisselen',max,x=>doAct('De heler',()=>{S.acts.heler24=1;S.crim.dirty-=x;cash(Math.round(x*.7));return `${c.n} telt het geld twee keer na en geeft je ${fmt(Math.round(x*.7))} schoon geld.`},true,'📦'))}})}
  if(k==='vervalser'){const pk=Math.round(6000*cp);ch.push({t:'🛂 Een vals paspoort',s:CR().pas?'Je hebt er al een':`${fmt(pk)} · handig als je ooit moet vluchten`,dis:!!CR().pas||S.money<pk,on:()=>{closeModal();doAct('De vervalser',()=>{cash(-pk);CR().pas=1;return `${c.n} maakt een paspoort op een andere naam. Niet van echt te onderscheiden.`},true,'🛂')}})}
  if(k==='advocaat'){const fee=Math.round(15000*cp);ch.push({t:CR().adv?'❌ De advocaat opzeggen':'📝 Vaste advocaat nemen',s:CR().adv?'Je betaalt nu elk jaar':`${fmt(fee)} per jaar · straffen 20% korter`,on:()=>{closeModal();CR().adv=CR().adv?0:1;toast(CR().adv?`${c.n} is nu je vaste advocaat`:'Je zegt je advocaat op');refreshSheet()}})}
  if(k==='agent'){const k2=Math.round(10000*cp);ch.push({t:'🙈 De politie laten wegkijken',s:S.acts.agent24?'Dit jaar al gedaan':`${fmt(k2)} · de aandacht van de politie gaat flink omlaag`,dis:!!S.acts.agent24||S.money<k2,on:()=>{closeModal();doAct('De corrupte agent',()=>{S.acts.agent24=1;cash(-k2);if(chance(.12)){S.crim.heat=Math.min(100,(S.crim.heat||0)+20);delete CR().con.agent;return `${c.n} wordt zelf opgepakt door Interne Zaken. Je geld is weg en de recherche is extra alert.`}S.crim.heat=Math.max(0,(S.crim.heat||0)-30);return `${c.n} zorgt dat een paar dossiers "kwijtraken". Het wordt rustiger om je heen.`},true,'👮')}})}
  ch.push({t:'👋 Het contact verbreken',s:'Je belt nooit meer',on:()=>{closeModal();delete CR().con[k];if(k==='advocaat')CR().adv=0;refreshSheet()}});
  modal({title:c.n,em:C[1],cat:C[0],text:C[2]+'.',choices:opts(ch)})}
// een vaste advocaat: straffen 20% korter, en hij kost elk jaar geld
jail=(f=>function(m,...r){if(S&&S.crim&&S.crim.cr&&S.crim.cr.adv&&hasCon('advocaat')&&typeof m==='number')m=Math.max(1,Math.round(m*.8));return f.call(this,m,...r)})(jail);

// ---------- 24.2 vaardigheden en reputatie bij elke klus ----------
resolveCrime=(f=>function(cr,pl,hits,em){const c=CR();const ids=CRSK[cr.id]||[];const sk=ids.length?ids.reduce((a,k)=>a+(c.sk[k]||10),0)/ids.length:20;
  let m=1-sk/250;if(hasCon('smokkelaar')&&['smokkel','dealen'].includes(cr.id))m*=.8;if(hasCon('uitrusting')&&['inbraak','auto'].includes(cr.id))m*=.85;if(hasCon('vervalser')&&['fraude','online'].includes(cr.id))m*=.85;
  const p0=cr.p,h0=S.crim.heat||0,q0=Q.length;cr.p=p0*m;let r;try{r=f.apply(this,arguments)}finally{cr.p=p0}
  skUp(ids,ri(1,3));const caught=Q.slice(q0).some(q=>q.id==='s_arrest');const ok=!caught&&(S.crim.heat||0)>h0;
  if(ok)repAdd(Math.max(1,Math.round((cr.heat||5)/3)));else if(caught)repAdd(1);return r})(resolveCrime);
F8.year.push(()=>{if(!S.alive||!S.crim)return;const c=CR();
  const h=S.crim.heists||0;if(h>(c.hs||0)){repAdd((h-(c.hs||0))*30);skUp(['rijd','intim','kraak'],3);c.hs=h}
  if(c.adv&&hasCon('advocaat')){const fee=Math.round(15000*(S.cpi||1));cash(-fee);if(period&&period.out){period.out['Advocaat']=(period.out['Advocaat']||0)+fee;period.exp+=fee}}
  if(c.ry&&year()-c.ry>=4&&c.rep>0)c.rep=Math.max(0,c.rep-3)});// wie stopt, raakt langzaam in de vergetelheid

// ---------- 24.4 het misdaadscherm ----------
const EM24={winkel:'🛍️',zak:'👛',inbraak:'🏚️',auto:'🚘',fraude:'🧾',bank:'🏦',graffiti:'🎨',dealen:'💊',online:'💻',smokkel:'🧳',hacken:'👨‍💻',afpersing:'📨',heling:'📦',snoep:'🍬'};
const GRP24=[['Klein werk',['snoep','winkel','zak','graffiti','inbraak','auto']],['Slim werk',['fraude','online','hacken','heling']],['Drugs en smokkel',['dealen','smokkel']],['Zwaar werk',['afpersing']]];
function crRow(s,cr){const a=ageY();row(s,{ic:EM24[cr.id]||'👺',t:cr.t,s:a<cr.a?`Vanaf ${cr.a} jaar`:cr.s,dis:a<cr.a||(cr.c&&!cr.c()),dots:true,on:()=>crime(cr,EM24[cr.id]||'👺')})}
sheetCrime=function(el){const C=S.crim,c=CR(),h=Math.round(C.heat||0),open=(C.open||[]).length,o=C.org,a=ageY();const ri_=rankIdx(c.rep),R_=RANK24[ri_],nx=RANK24[ri_+1];
  const pct=nx?Math.round((c.rep-R_[0])/(nx[0]-R_[0])*100):100;
  card(el,`<h3>${R_[2]} ${c.nick?`"${he(c.nick)}"`:'Misdaad'}</h3><div class="stat"><span>${R_[1]}${nx?` · op weg naar ${nx[1].toLowerCase()}`:''}</span><span></span><span class="v">${c.rep}</span>${bar(pct,'var(--accent,#2b9cf2)')}</div>
    <div class="stat"><span>Aandacht van de politie</span><span></span><span class="v">${h}%</span>${bar(h,h>60?'var(--bad)':h>30?'var(--warn)':'var(--good)')}</div>${kv([['Zwart geld',fmt(C.dirty||0)],['Strafblad',`${C.rec.length} aantekening${C.rec.length===1?'':'en'}`],['Onopgeloste zaken',open],...(o?[[o.type==='bende'?'Je bende':'Familie',o.type==='bende'?o.name:`${o.name} · ${MRANK[o.rank]}`]]:[])])}`);
  card(el,`<div class="pstats">${CSK24.map(([k,n,e])=>`<span>${e} ${n}</span><i><b style="width:${c.sk[k]||0}%;background:var(--good)"></b></i>`).join('')}</div>`);
  const used=new Set();for(const [g,ids] of GRP24){const list=CRIMES.filter(x=>ids.includes(x.id));if(!list.length)continue;const s=sec(el,g);for(const cr of list){crRow(s,cr);used.add(cr.id)}
    if(g==='Zwaar werk'){row(s,{ic:'🗺️',t:'Overval plannen',s:a<16?'Vanaf 16 jaar':'Van tankstation tot centrale bank',dis:a<16,on:()=>openSheet('Overvallen',typeof sheetHeists==='function'?sheetHeists:el=>sheetHeist(el,(C.plan||{}).t||'juwelier'),true)});
      row(s,{ic:'🔪',t:'Iemand uit de weg ruimen',s:a<18?'Vanaf 18 jaar':'Moord of huurmoord · met zware gevolgen als je gepakt wordt',dis:a<18||inJail(),dots:true,on:murderMenu})}}
  const rest=CRIMES.filter(x=>!used.has(x.id)&&x.id!=='bank');if(rest.length){const s=sec(el,'Overig');for(const cr of rest)crRow(s,cr)}
  const u=sec(el,'Onderwereld');row(u,{ic:o?.type==='maffia'?'🤵':'🏴',t:o?o.name:'Een bende of de maffia',s:o?(o.type==='bende'?`${o.mem.length} leden · ${o.turf} gebieden`:MRANK[o.rank]):'Een eigen bende of de maffia',dis:a<16,on:()=>openSheet('Onderwereld',sheetOrg,true)});
  for(const k of Object.keys(CON24)){const K=CON24[k],cc=c.con[k];if(cc)row(u,{ic:K[1],t:cc.n,s:`${K[0]} · ${k==='advocaat'&&c.adv?'je vaste advocaat':K[2].toLowerCase()}`,dots:true,on:()=>conMenu(k)})}
  const nxtC=Object.keys(CON24).find(k=>!c.con[k]);if(nxtC)row(u,{ic:'❔',t:'Nieuwe contacten',s:`Word bekender in de onderwereld (${CON24[nxtC][0].toLowerCase()} bij reputatie ${CON24[nxtC][3]})`,dis:true});
  const g=sec(el,'Geld');row(g,{ic:'🧼',t:'Witwassen',s:C.dirty>0?`${fmt(C.dirty)} zwart geld`:'Je hebt geen zwart geld',dis:!(C.dirty>0),on:()=>openSheet('Witwassen',sheetLaunder,true)});
  if((C.rec.length||S.flags.moord)&&!inJail())row(g,{ic:'🌱',t:'Een nieuwe start maken',s:S.flags.ns16&&ageY()-S.flags.ns16<5?'Je bent net opnieuw begonnen':'Stoppen met het criminele leven',dis:!!(S.flags.ns16&&ageY()-S.flags.ns16<5),dots:true,on:newStart})};
