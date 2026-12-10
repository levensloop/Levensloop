/* ================= FASE 41: je organisatie =================
   Vraag Thijmen (10 dec): je drugshandel en je imperium zijn één bezigheid, onder één kopje, met een naam die je zelf kiest.
   Keuzes: onder Werk met een rij in Misdaad; alles erin (straathandel, smokkelroutes en buitenland, gokhallen en beschermgeld,
   bende en de rest van je mensen); één ladder met 5 treden; stijgen met klanten, omzet, reputatie, mensen en per trede één klus;
   smokkelwaar kun je zelf houden voor je straathandel of meteen in het groot verkopen, met een schuif per route.
   41.1 ORG() = S.crim.org41 {n,em,lvl,y0,om (omzet vorig jaar),kl (pogingen per klus)}; lvl41() = trede 0..4
   41.2 de ladder LAD41 met eisen (req41) en klussen (k41_1..k41_4)
   41.3 het scherm Je organisatie (sheetOrg41) met onderdelen; sheetRoute41 met de schuif; sheetMen41 voor al je mensen
   41.4 onder Werk (F8.job), titel onder je naam (F8.sub), telt als baan (F8.busy); in het misdaadscherm vervangt het de rij Drugshandel */

const LAD41=[['Dealer','🧢','Op straat verkopen, inkopen bij een leverancier',null],
 ['Drugshandelaar','🕶️','Een eigen wijk, dealers en een crew',{kl:15,om:50,rep:60,men:2,k:'Een eigen hoek'}],
 ['Groothandelaar','📦','Gokhallen, beschermgeld en grote inkopen',{kl:40,om:250,rep:150,men:6,k:'De grote inkoop'}],
 ['Drugsbaron','🚢','Eigen smokkelroutes via de haven',{kl:80,om:1000,rep:300,men:12,k:'De eerste container'}],
 ['Kartelbaas','🌍','Filialen in het buitenland',{kl:120,om:3000,rep:500,men:20,k:'Het eerste filiaal'}]];
const EM41=['🦈','🐺','🦂','🐍','🦅','👑','🐉','🃏','⚡','🌹'];
const NAMEN41=['De Zuidkant','Het Syndicaat','De Familie','Clan Noord','De Nachtploeg','Het Netwerk','De Havenjongens','La Organización','De Kring','Het Bolwerk'];

const org41On=()=>!!(S.crim&&((S.crim.dr&&S.crim.dr.on)||(S.crim.org&&S.crim.org.type==='bende')||(S.crim.emp40&&(S.crim.emp40.rt.length||S.crim.emp40.gk.length||S.crim.emp40.bg.length||S.crim.emp40.ab.length))||S.crim.org41));
function ORG(){const C=S.crim;if(!C.org41){C.org41={n:null,em:pick(EM41),lvl:0,y0:year(),om:0,kl:{}};C.org41.lvl=lvlStart41()}return C.org41}
function lvl41(){return S.crim&&S.crim.org41?S.crim.org41.lvl:(org41On()?ORG().lvl:0)}
// oude levens: begin op de trede die al bij je past (zonder klus)
function lvlStart41(){const E_=S.crim.emp40;let l=0;for(let i=1;i<5;i++){const r=LAD41[i][3];if(req41(r,true).every(x=>x.ok))l=i;else break}
  if(E_){if(E_.gk.length||E_.bg.length)l=Math.max(l,2);if(E_.rt.length)l=Math.max(l,3);if(E_.ab.length)l=4}return l}
function men41(){const ids=new Set();let lp=0;try{for(const e of LD42())if(!vast42(e)){ids.add(e.p.id);if(e.k==='eigen'&&rol42(e)==='loper')lp++}}catch(e){}const cw=CW();if(cw)for(const m of cw.mem)if(!m.jail)ids.add(m.id);return ids.size+Math.max(0,((S.crim.dr&&S.crim.dr.run)||0)-lp)+NET38().filter(x=>!x.out).length}
function omzet41(){const o=S.crim.org41;return o?o.om||0:0}
function req41(r,noOrg){const d=S.crim.dr||{};const om=noOrg?(((S.crim.emp40&&Object.entries(S.crim.emp40.y||{}).filter(([k])=>k!=='kg').reduce((a,[,b])=>a+b,0))||0)+(d.on?(d.kl||0)*1200*(S.cpi||1):0)):omzet41();
  const kl=noOrg||typeof klTot42!=='function'?(d.kl||0):klTot42();
  return [{ic:'💊',t:'Klanten',v:kl,n:r.kl,ok:kl>=r.kl},{ic:'💶',t:'Omzet per jaar',v:om,n:Math.round(r.om*1000*(S.cpi||1)),ok:om>=r.om*1000*(S.cpi||1),money:1},{ic:'⭐',t:'Reputatie',v:CR().rep||0,n:r.rep,ok:(CR().rep||0)>=r.rep},{ic:'👥',t:'Mensen',v:men41(),n:r.men,ok:men41()>=r.men}]}
const title41=()=>LAD41[lvl41()][0];
const name41=()=>(S.crim.org41&&S.crim.org41.n)||'Je organisatie';

// ---------- de naam ----------
function askName41(then){const o=ORG();const def=o.n||(S.crim.org&&S.crim.org.name)||pick(NAMEN41);
  modal({title:'Hoe heet je organisatie?',em:o.em,cat:'Je organisatie',text:'Iedereen op straat kent straks deze naam.',html:`<input class="inp" id="on41" maxlength="28" value="${he(def)}">`,choices:opts([
    {t:'Opslaan',cls:'go',on:()=>{const v=($('#on41').value||'').trim()||def;o.n=v;closeModal();toast(`${v} bestaat`);if(then)then()}},
    {t:'🎲 Een andere naam',on:()=>{$('#on41').value=pick(NAMEN41.filter(n=>n!==$('#on41').value))}},
    {t:'Embleem: '+o.em+' → '+EM41[(EM41.indexOf(o.em)+1)%EM41.length],on:()=>{o.em=EM41[(EM41.indexOf(o.em)+1)%EM41.length];closeModal();askName41(then)}}],false)})}
function openOrg41(){const o=ORG();if(!o.n){askName41(()=>openSheet(name41(),sheetOrg41,true));return}openSheet(name41(),sheetOrg41,true)}

// ---------- 41.3 het scherm ----------
function sheetOrg41(el){const o=ORG(),l=o.lvl,E_=S.crim.emp40,y=(E_&&E_.y)||{},d=S.crim.dr||{};
  card(el,`<h3>${o.em} ${he(name41())}</h3><span class="muted">Jouw organisatie sinds ${o.y0} · vorig jaar ${fmt(o.om||0)} zwart geld</span>`);
  {const s=sec(el,`Jouw trede · ${l+1} van 5`);const nx=LAD41[l+1];const rq=nx?req41(nx[3]):[];const k=rq.filter(x=>x.ok).length;
    row(s,{ic:LAD41[l][1],t:LAD41[l][0],role:`trede ${l+1}`,bar:{l:nx?`Naar ${nx[0]}: ${k} van 4${k===4?' · nog de klus '+nx[3].k:''}`:'De top bereikt',v:nx?Math.round(k/4*100):100,c:k===4?'var(--good)':'var(--brand)'},dots:true,on:()=>openSheet('De ladder',sheetLadder41,true)})}
  {const s=sec(el,'Vorig jaar verdiend');const st=o.st||0;card(s,`<div class="stat"><span>💊 Straat</span><span></span><span class="v">${fmt(st)}</span></div><div class="stat"><span>🚢 Routes</span><span></span><span class="v">${fmt(y.rt||0)}</span></div><div class="stat"><span>🎰 Gokken</span><span></span><span class="v">${fmt(y.gk||0)}</span></div><div class="stat"><span>🛡️ Bescherming</span><span></span><span class="v">${fmt(y.bg||0)}</span></div>${y.ab?`<div class="stat"><span>🌍 Buitenland</span><span></span><span class="v">${fmt(y.ab)}</span></div>`:''}${S.crim.ww?`<span class="muted">Verdenking witwassen ${Math.round(S.crim.ww.v||0)}%</span>`:''}`)}
  {const s=sec(el,'Onderdelen');const E2=S.crim.emp40||{rt:[],gk:[],bg:[],ab:[]};
    row(s,{ic:'💊',t:'Straathandel',s:d.on?`${d.kl||0} vaste klanten${AREA27[d.area]?' · '+AREA27[d.area][0].toLowerCase():''}${d.run?' · '+d.run+' loopjongens':''}`:'Beginnen met dealen',on:()=>openSheet('Straathandel',sheetDrugs,true)});
    row(s,{ic:'🚢',t:'Smokkelroutes',s:l<3?'🔒 Open vanaf trede 4: Drugsbaron':E2.rt.length?E2.rt.map(r=>`${LAD40[r.l][2]} → ${r.port}`).join(' · '):'Nog geen route',on:()=>openSheet('Smokkelroutes',el=>{EMP();empRt40(el)},true)});
    row(s,{ic:'🎰',t:'Gokhallen en beschermgeld',s:l<2?'🔒 Open vanaf trede 3: Groothandelaar':`${E2.gk.length} ${E2.gk.length===1?'gokhal':'gokhallen'} · ${E2.bg.filter(z=>z.st==='betaalt').length} zaken betalen`,on:()=>openSheet('Gokhallen en beschermgeld',el=>{EMP();empGk40(el)},true)});
    row(s,{ic:'👥',t:'Mensen',s:menSub41(),on:()=>openSheet('Mensen',sheetMen41,true)});
    row(s,{ic:'🌍',t:'Buitenland',s:l<4?'🔒 Open vanaf trede 5: Kartelbaas':E2.ab.filter(a=>a.st==='actief').map(a=>COUNTRIES[a.cc].n).join(' · ')||'Nog geen filiaal',dis:l<4&&!E2.ab.length,on:()=>openSheet('Buitenland',el=>{EMP();empAb40(el)},true)});
    row(s,{ic:'✏️',t:'Naam en embleem',s:`${o.em} ${name41()}`,on:()=>askName41(()=>refreshSheet())})}}
function menSub41(){const cw=CW(),g=S.crim.org,f=famIn39().length,n=NET38().filter(x=>!x.out).length;const p=[];if(g)p.push(`${g.name||'bende'} ${Array.isArray(g.mem)?g.mem.filter(m=>!m.fam39m).length:0} leden`);if(cw)p.push(`crew ${cw.mem.length}`);if(f)p.push(`familie ${f}`);if(n)p.push(`netwerk ${n}`);return p.join(' · ')||'Bende, crew, familie, netwerk'}
function sheetMen41(el){const s=sec(el,'Jouw mensen');const g=S.crim.org,cw=CW();
  if(g&&typeof sheetOrg==='function')row(s,{ic:'🏴',t:g.name||'Je bende',s:`${Array.isArray(g.mem)?g.mem.filter(m=>!m.fam39m).length:0} leden · ${g.turf||0} wijken`,on:()=>openSheet(g.name||'Je bende',sheetOrg,true)});
  row(s,{ic:(cw&&cw.em)||'🦅',t:cw?cw.n:'Een vaste crew',s:cw?`${cw.mem.length} leden voor overvallen`:'Voor overvallen en grote klussen',on:()=>openSheet(cw?cw.n:'Vaste crew',sheetCrew,true)});
  row(s,{ic:'👪',t:'De familiezaak',s:famIn39().length?`${famIn39().length} familieleden doen mee`:'Partner, kinderen (vanaf 16), broers en zussen',on:()=>openSheet('De familiezaak',sheetFam39,true)});
  row(s,{ic:'💼',t:'Je netwerk',s:`${NET38().filter(x=>!x.out).length} mensen op je loonlijst`,on:()=>openSheet('Je netwerk',sheetNet38,true)});
  row(s,{ic:'🎯',t:'Je vijanden',s:'De rechercheur en je rivaal',on:()=>openSheet('Je vijanden',sheetNm37,true)})}

// de ladder
function sheetLadder41(el){const l=lvl41();let S_=null;
  for(let i=0;i<5;i++){const L_=LAD41[i];if(i===l+1){const r=L_[3],rq=req41(r);const s=sec(el,`Naar trede ${i+1} · ${L_[0]}`);
      card(s,`<span class="muted">Opent: ${he(L_[2].toLowerCase())}</span>${rq.map(x=>`<div class="stat"><span>${x.ic} ${x.t}</span><span></span><span class="v">${x.money?fmt(x.v):x.v} / ${x.money?fmt(x.n):x.n}${x.ok?' ✓':''}</span>${bar(Math.min(100,Math.round(x.v/Math.max(1,x.n)*100)),x.ok?'var(--good)':'var(--brand)')}</div>`).join('')}`);
      const all=rq.every(x=>x.ok),tried=ORG().kl[i]===year();row(s,{ic:'🎬',t:`De klus: ${r.k}`,s:!all?'Eerst de vier eisen hierboven':tried?'Dit jaar al geprobeerd':KLUS41[i].s,dis:!all||tried,dots:true,on:()=>{closeSheet();ORG().kl[i]=year();if(i===4){klus4_41();return}Q.unshift({id:'k41_'+i,c:{}});processQ()}})}
    else{if(i===0||i===l+2)S_=sec(el,i===0?'De ladder':'Daarna');row(S_,{ic:L_[1],t:`${i+1} · ${L_[0]}${i===l?' · nu':''}`,s:i<=l?L_[2]:`🔒 ${L_[2]}`,cls:i===l?'cur':''})}}}

// ---------- 41.2 de klussen ----------
const KLUS41={1:{s:'Een straathoek overnemen van een andere dealer'},2:{s:'Een grote partij inkopen, rechtstreeks bij de bron'},3:{s:'Zelf een container binnenhalen in de haven'},4:{s:'Een filiaal openen met een partner in het buitenland'}};
function up41(i,txt){const o=ORG();o.lvl=Math.max(o.lvl,i);repAdd(10+i*5);MS(`Werd ${LAD41[i][0].toLowerCase()} van ${name41()}`,i>=3?2:1);L(`${o.em} ${name41()}: je bent nu ${LAD41[i][0].toLowerCase()}. ${LAD41[i][2]}.`,'good big');return `${txt} Je bent nu ${LAD41[i][0].toLowerCase()}.`}
function fail41(txt,dos){if(dos)dosAdd(dos,'een mislukte klus');hap(-3);return `${txt} Volgend jaar kun je het opnieuw proberen.`}
E('k41_1',{sys:1,need:()=>!inJail(),t:'Een eigen hoek',x:()=>`De beste hoek bij ${AREA27[(S.crim.dr||{}).area]?AREA27[S.crim.dr.area][0].toLowerCase():'het station'} is van een andere dealer. Als die hoek van jou is, ben je geen loopjongen meer.`,ch:[
 ['🗣️ Een deal sluiten',()=>chance(.35+(S.sk.sociaal||0)/200)?up41(1,'Hij krijgt een deel van je omzet, jij krijgt de hoek.'):fail41('Hij lacht je uit.')],
 ['😠 Hem wegjagen',()=>{if(chance(.4+(CR().sk.intim||0)/200)){CR().sk.intim=(CR().sk.intim||0)+2;return up41(1,'Na één gesprek in een portiek is de hoek van jou.')}hea(-ri(5,15));return fail41('Hij heeft meer vrienden dan jij dacht.','getuige')}],
 ['💶 Hem uitkopen (10.000)',()=>{const k=Math.round(10000*(S.cpi||1));if(!canPay(k))return fail41('Je hebt het geld niet.');payDirty(k);return chance(.8)?up41(1,'Hij pakt het geld en verdwijnt naar een andere stad.'):fail41('Hij pakt het geld en blijft gewoon staan.')}]]});
E('k41_2',{sys:1,need:()=>!inJail(),t:'De grote inkoop',x:()=>'Een leverancier van de leveranciers wil je zien. Eén grote partij, ver onder de straatprijs. Als het lukt, hoor je bij de groten.',ch:[
 ['🚗 Zelf gaan',()=>{const k=Math.round(60000*(S.cpi||1));if(!canPay(k))return fail41('Je hebt het geld niet bij elkaar.');payDirty(k);if(chance(.6)){const d=D27();d.inv.coke=(d.inv.coke||0)+Math.round(k/(DRUG27.coke[3]*.8*(S.cpi||1)));d.q.coke=Math.max(d.q.coke||0,75);return up41(2,'Een lege parkeerplaats, twee auto\'s, één tas. Je rijdt terug met een kofferbak vol.')}return fail41('Het is een val van een concurrent. Je bent het geld kwijt.','getuige')}],
 ['🧑‍🤝‍🧑 Iemand van je mensen sturen',()=>{const k=Math.round(60000*(S.cpi||1));if(!canPay(k))return fail41('Je hebt het geld niet bij elkaar.');payDirty(k);if(chance(.45+Math.min(.2,men41()/50))){const d=D27();d.inv.coke=(d.inv.coke||0)+Math.round(k/(DRUG27.coke[3]*.8*(S.cpi||1)));return up41(2,'Je mensen komen terug met de partij en zonder politie achter zich.')}return fail41('Je koerier komt nooit aan. Met jouw geld.')}],
 ['🤝 Via je netwerk',()=>chance(.75)?up41(2,'Je douanier zorgt dat de partij ongezien binnenkomt.'):fail41('Je contact krijgt koudwatervrees.'),()=>hasNet('douane')||hasNet('recherche')]]});
E('k41_3',{sys:1,need:()=>!inJail(),t:'De eerste container',x:()=>`Een container uit Zuid-Amerika komt aan in ${PORT40[S.p.country]||'de haven'}. Jij moet zorgen dat hij eruit komt. Als dat lukt, heb je je eigen route.`,ch:[
 ['🧑‍🏭 Een havenmedewerker omkopen (25.000)',()=>{const k=Math.round(25000*(S.cpi||1));if(!canPay(k))return fail41('Je hebt het geld niet.');payDirty(k);return chance(.7)?route41(true):fail41('De container wordt toch gecontroleerd. Alles in beslag genomen.','tip')}],
 ['🛃 Je douanier laten wegkijken',()=>chance(.85)?route41(true):fail41('Net die dag staat er een collega.','tip'),()=>hasNet('douane')],
 ['🎲 Gewoon gokken',()=>chance(.35)?route41(false):fail41('Een hond van de douane gaat zitten bij jouw container.','tip')]]});
function route41(ins){EMP().rt.push({id:uid(),w:'container',l:'coke',port:PORT40[S.p.country]||'de haven',ins:ins?1:0,v:0,stil:0,y:year(),keep:0});return up41(3,'Om vier uur \'s nachts rijdt de vrachtwagen de haven uit. De route is van jou.')}
function klus4_41(){const cs=Object.keys(COUNTRIES).filter(cc=>cc!==S.p.country).sort(()=>Math.random()-.5).slice(0,3);
  modal({title:'Het eerste filiaal',em:'🌍',cat:name41(),text:'Drie mensen in drie landen willen met jou zakendoen. Je kiest er één. Kies je verkeerd, dan werkt je partner voor een ander.',choices:opts(cs.map(cc=>({t:COUNTRIES[cc].n,ic:flagOf(cc),s:['BR','MX','ZA','ID','MA','TR'].includes(cc)?'Veel geld, veel geweld':['US','UK','AU','CA','JP'].includes(cc)?'Strenge politie':'Een rustige markt',on:()=>{closeModal();doAct('Het eerste filiaal',()=>{if(chance(.65)){const q=mkPerson('partner',pick(['m','v']),S.m-ri(30,50)*12);EMP().ab.push({cc,p:`${q.first} ${q.last}`,st:'actief',y:year()});return up41(4,`${q.first} ${q.last} wordt je partner in ${COUNTRIES[cc].n}.`)}return fail41(`Je partner in ${COUNTRIES[cc].n} blijkt voor een ander te werken.`,'getuige')},true,'🌍')}})))})}

// ---------- de schuif per route ----------
function sheetRoute41(el,r){const W=WAY40[r.w],G=LAD40[r.l];const ok=!!DRUG27[r.l];const d=Object.assign({},S.crim.dr||{});if(typeof useStock42==='function'&&useStock42())d.on=1;
  card(el,`<h3>${W[0]} ${he(G[2])} → ${he(r.port)}</h3><span class="muted">${W[1]} · ${G[1].toLowerCase()} · sinds ${r.y} · kans op een vangst ${Math.round(rtRisk40(r)*100)}%</span>`);
  if(ok){const s=sec(el,'Wat doe je met de lading?');const box=document.createElement('div');box.className='card';const v=r.keep||0;const kgY=Math.round((W[3][0]+W[3][1])/2*1000*G[3]/(DRUG27[r.l][3]*1.1)/1000);
    box.innerHTML=`<label for="kp41" class="muted" style="display:block;font-weight:800">Elk jaar zo'n ${kgY} kilo</label><div style="display:flex;justify-content:space-between;font-weight:800;margin-top:6px"><span>💊 Zelf houden <b id="kpa">${v}</b>%</span><span><b id="kpb">${100-v}</b>% groothandel 📦</span></div><input id="kp41" type="range" min="0" max="100" step="10" value="${v}" style="width:100%;height:32px;accent-color:#2b9cf2" ${d.on?'':'disabled'}><div class="muted" id="kpt"></div>`;
    s.appendChild(box);const t=()=>{const k=+$('#kp41').value;$('#kpa').textContent=k;$('#kpb').textContent=100-k;$('#kpt').textContent=d.on?`${Math.round(kgY*k/100)} kilo naar je voorraad: eerst voor je gebieden die uit jouw voorraad halen, de rest voor je eigen hoek (minder inkoop, meer winst, meer risico) · ${Math.round(kgY*(100-k)/100)} kilo meteen verkocht in het groot (snel geld, lagere prijs).`:'Zet eerst een straathandel op, of laat een gebied uit jouw voorraad halen, om lading zelf te houden.'};
    box.querySelector('#kp41').addEventListener('input',t);box.querySelector('#kp41').addEventListener('change',()=>{r.keep=+$('#kp41').value});t()}
  const s=sec(el,'Route');const ik=cpiK(25000);
  row(s,{ic:'🧑‍🏭',t:'Havenmedewerker',s:r.ins?'Omgekocht · minder kans op een vangst':`Omkopen voor ${fmt(ik)}`,dis:!!r.ins||!canPay(ik),on:()=>doAct('Havenmedewerker',()=>{payDirty(ik);if(chance(.75)){r.ins=1;return 'Een kraanmachinist weet voortaan welke container hij niet moet laten controleren.'}dosAdd('tip','omkoping in de haven');return 'De man pakt het geld aan en belt daarna de douane.'},true,'🧑‍🏭')});
  row(s,{ic:'⏸️',t:'Een jaar stilleggen',s:r.stil>=year()?'Ligt stil':'Als het te heet wordt',dis:r.stil>=year(),on:()=>{r.stil=year();toast('De route ligt een jaar stil');refreshSheet()}});
  row(s,{ic:'🗑️',t:'De route opheffen',s:'Voorgoed',on:()=>{EMP().rt=EMP().rt.filter(x=>x!==r);toast('Route opgeheven');closeSheet()}})}

// ---------- de jaarhaak: omzet bijhouden ----------
F8.year.unshift(()=>{try{const d=S.crim&&S.crim.dr;if(d)d.tot41=d.tot||0}catch(e){}});
F8.year.push(()=>{if(!S.alive||!S.crim.org41&&!org41On())return;const o=ORG();const d=S.crim.dr;const st=d?Math.max(0,(d.tot||0)-(d.tot41||0)):0;const E_=S.crim.emp40;const em=E_?(E_.y.rt||0)+(E_.y.gk||0)+(E_.y.bg||0)+(E_.y.ab||0):0;o.st=st;o.om=st+em;
  if(o.n==null&&!inJail()&&ageY()>=16&&!Q.some(q=>q.id==='k41_naam'))Q.push({id:'k41_naam',c:{}})});
E('k41_naam',{sys:1,need:()=>!inJail()&&!!S.crim.org41&&!S.crim.org41.n,t:'Een naam',x:()=>'Je handel groeit. Mensen op straat praten over "jouw mensen". Tijd voor een naam die iedereen kent.',ch:[
 ['✏️ Een naam kiezen',()=>({go:()=>askName41(()=>{processQ()})})],
 ['🎲 Laat de straat maar kiezen',()=>{const o=ORG();o.n=pick(NAMEN41);return `Op straat noemen ze jullie voortaan ${o.n}.`}]]});

// ---------- 41.4 onder Werk en in het misdaadscherm ----------
const orgJob41=()=>!!(S.alive&&!inJail()&&ageY()>=16&&org41On()&&S.crim.org41&&((S.crim.dr&&S.crim.dr.on)||(S.crim.emp40&&(S.crim.emp40.rt.length||S.crim.emp40.gk.length||S.crim.emp40.bg.length))||(S.crim.org41.ar||[]).some(a=>a.kl>0)||(S.crim.org&&S.crim.org.type==='bende'&&S.crim.org.turf>0)));
F8.sub.push(()=>{if(!orgJob41()||S.job)return '';return `${title41()} · ${name41()}`});
F8.job.push(el=>{if(!orgJob41())return false;const o=ORG();row(el,{ic:LAD41[o.lvl][1],t:title41(),s:`${o.em} ${name41()} · trede ${o.lvl+1} van 5 · vorig jaar ${fmt(o.om||0)}`,cls:'cur',on:openOrg41});return true});
F8.busy.push(()=>orgJob41());
sheetCrime=(f=>function(el){const r=f.apply(this,arguments);try{if(ageY()>=16&&(org41On()||(CR().rep||0)>=40)){const rows=[...el.querySelectorAll('.mrow')];const dr=rows.find(b=>((b.querySelector('.mtx b')||{}).textContent||'')==='Drugshandel');const o=S.crim.org41;
  const opts_={ic:o?o.em:'🏴',t:o&&o.n?o.n:'Je organisatie',s:o?`${title41()} · trede ${o.lvl+1} van 5 · straathandel, routes, gokken, mensen`:'Drugshandel, smokkel, gokhallen, je mensen: alles op één plek',on:openOrg41};
  if(dr){const box=document.createElement('div');row(box,opts_);dr.replaceWith(box.firstChild)}else{const s=[...el.querySelectorAll('.shead')].find(h=>/Vijanden/.test(h.textContent));row(s?s.parentNode:sec(el,'Je organisatie'),opts_)}
  // fase 42: je bende hoort bij je organisatie, de losse rij Onderwereld vervalt
  if(o&&(!S.crim.org||S.crim.org.type==='bende')){const u=[...el.querySelectorAll('.shead')].find(h=>h.textContent==='Onderwereld');if(u)u.parentNode.remove()}}}catch(e){}return r})(sheetCrime);
EVMETA.k41_1=['Je organisatie','🧢'];EVMETA.k41_2=['Je organisatie','📦'];EVMETA.k41_3=['Je organisatie','🚢'];EVMETA.k41_naam=['Je organisatie','✏️'];
