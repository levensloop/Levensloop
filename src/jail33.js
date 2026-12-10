/* ================= FASE 33: het gevangenisscherm =================
   Verbeterplan 5 (Gevangenis 2.0), keuzes Thijmen 10 december: eigen gevangenisscherm (mockup goedgekeurd), tijd per jaar,
   celgenoot en vriendschappen, bezoek en familie, na de vrijlating, per land, harde toon met doodstraf in de VS.
   33.1 zodra je vastzit verandert je hoofdscherm: je cel, meters, celgenoot, dagritme, vorig jaar (#jdash); het logboek blijft één tik weg
   33.2 de tabbladen worden Dagritme, Juridisch, Jaar uitzitten, Mensen en Plannen; de oude onderdelen van prison.js verhuizen naar het juiste tabblad
   33.3 dagritme: elk jaar twee vaste bezigheden (RIT33) met hun effect per jaar
   33.4 niets van buiten loopt door: je bedrijf (bedrijfsleider, tijdelijk dicht of verkopen: j33_bedrijf), geen uitnodigingen en verzoeken in je berichten
   33.5 strafkorting en extra straf worden bijgehouden (J.kort) */

// ---------- 33.1 stijl ----------
{const st=document.createElement('style');st.textContent=`
#jdash{display:none;background:#eef4fa}#scr-game.jailmode #jdash{display:flex}#scr-game.jailmode #log{display:none}#scr-game.jailmode.jlog #log{display:flex}#scr-game.jailmode.jlog #jdash{display:none}
#jdash{padding-block:10px 18px;gap:8px;flex-direction:column}
.jc{background:#fff;border:1px solid var(--row-line);border-radius:16px;padding:12px 14px}
.jc h4{margin:0;font-size:12px;font-weight:800;color:var(--muted);letter-spacing:.02em}
.jmeters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.jm{background:#fff;border:1px solid var(--row-line);border-radius:14px;padding:8px 12px}.jm span{font-size:12px;font-weight:800;color:var(--muted)}.jm b{display:block;font-size:20px;font-family:var(--f-display)}
.jm i{display:block;height:6px;border-radius:4px;background:var(--track)}.jm i em{display:block;height:100%;border-radius:4px}
.jbar{height:10px;border-radius:6px;background:var(--track);margin-top:6px;overflow:hidden}.jbar em{display:block;height:100%;background:var(--brand)}
.jchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.jchip{border:0;font:inherit;font-weight:800;font-size:13px;padding:6px 11px;border-radius:999px;background:var(--tab-2);color:var(--brand-2)}.jchip.on{background:var(--brand);color:#fff}
.jrow{display:flex;gap:12px;align-items:center;width:100%;border:0;background:none;font:inherit;text-align:left;padding:0;color:inherit}.jface{width:44px;height:44px;border-radius:50%;background:var(--tab-2);display:flex;align-items:center;justify-content:center;font-size:24px;flex:none;overflow:hidden}.jface svg{width:44px;height:44px}
.jlog p{margin:3px 0;font-size:13px;line-height:1.4}.jbtn{border:0;font:inherit;font-weight:800;border-radius:12px;padding:10px 14px;background:var(--tab-2);color:var(--brand-2)}
.jic{display:none;font-size:21px;line-height:1}#scr-game.jailmode .tabbar button:not(.agebig) .tic{display:none}#scr-game.jailmode .jic{display:block}
#scr-game.jailmode #stats{display:none}
#scr-game.jailmode::after{content:'';display:block;flex:none;height:calc(50px + max(8px,env(safe-area-inset-bottom,0px)));background:#eef1f5}
#jback{display:none;position:absolute;right:14px;top:8px;z-index:5}#scr-game.jailmode.jlog #jback{display:block}`;document.head.appendChild(st)}

// ---------- 33.3 dagritme ----------
const RIT33={werk:['🧑‍🏭','Werken','Geld en goed gedrag'],sport:['🏋️','Sporten','Sterker, meer respect'],leer:['🎓','Opleiding','Een diploma halen'],lees:['📚','Lezen','Slimmer, rustiger'],keuken:['🍳','Keukendienst','Goed gedrag, beter eten'],bende:['🦹','Bendezaken','Respect, maar ook risico'],rust:['🧘','Rust','Beter in je vel']};
const rit33=J=>{if(!Array.isArray(J.rit))J.rit=J.work?['werk','sport']:['sport','lees'];return J.rit};
function ritSet(k){const J=S.crim.jail,r=rit33(J);if(r.includes(k)){J.rit=r.filter(x=>x!==k)}else{if(k==='bende'&&!J.gang){toast('Je zit niet in een bende');return}if(r.length>=2)r.shift();J.rit=[...r,k]}
  J.work=J.rit.includes('werk');if(k==='leer'&&J.rit.includes('leer')&&!J.study){if(chance(.7)){J.study=1;toast('Je mag beginnen aan een mbo-opleiding')}else{J.rit=J.rit.filter(x=>x!=='leer');toast('Er is een wachtlijst voor de opleiding')}}refreshSheet();render();saveLife()}
function ritYear(J){const r=rit33(J),out=[];
  for(const k of r){if(k==='sport'){hea(ri(1,3));J.resp+=ri(2,5);out.push('je wordt sterker')}
    else if(k==='lees'){sma(ri(1,3));hap(2);out.push('je leest stapels boeken')}
    else if(k==='keuken'){J.gb+=ri(3,6);hea(1);out.push('in de keuken eet je beter')}
    else if(k==='rust'){hap(ri(3,6));out.push('je komt tot rust')}
    else if(k==='bende'&&J.gang){J.resp+=ri(4,8);J.gb-=ri(2,5);if(J.g31&&J.g31.rk<3&&chance(.25))J.g31.rk++;out.push(`je doet klusjes voor ${J.gang}`)}
    else if(k==='werk'){J.gb+=ri(1,3);out.push('je werkt elke dag')}
    else if(k==='leer'&&J.study>0&&J.study<100){J.study=Math.min(100,J.study+ri(25,40));if(J.study>=100){const st=pick(STUDIES.filter(x=>x.ty.includes('mbo')));S.edu.deg.push({ty:'mbo',f:st.id});J.study=-1;MS('Haalde in de gevangenis een mbo-diploma',1);L(`Geslaagd! Je haalt in de gevangenis je mbo-diploma ${st.t}.`,'good');J.rit=J.rit.filter(x=>x!=='leer')}else out.push('je werkt aan je opleiding')}}
  J.resp=clamp(J.resp);J.gb=clamp(J.gb);return out}

// ---------- 33.5 korting en extra straf bijhouden ----------
// uitgezeten tijd apart bijhouden (J.srv33); extra straf verhoogt J.left, dus J.total groeit mee zodat het percentage klopt
function fixT33(J){if(!J)return J;if(J.srv33==null){J.srv33=Math.max(0,(J.total||0)-(J.left||0));const r=S.crim.rec[S.crim.rec.length-1];if((J.total||0)<J.left&&r&&r.a!=null)J.srv33=Math.max(0,Math.min(600,(ageY()-r.a)*12))}if((J.total||0)<J.srv33+J.left)J.total=J.srv33+J.left;return J}
function kortAdd(J,w,m){J.kort=J.kort||[];J.kort.push({w,m,y:year()});if(J.kort.length>20)J.kort.shift()}
F8.year.push(()=>{if(!S.alive||!inJail())return;const J=prisonPeople(S.crim.jail);
  if(J.l33!=null){const exp=J.l33-12;if(J.left>exp+1)kortAdd(J,'Extra straf',J.left-exp)}
  {const had=J.srv33!=null;fixT33(J);if(had)J.srv33+=12;fixT33(J)}
  const done=ritYear(J);if(done.length)L(`In de gevangenis: ${done.join(', ')}.`,'sys');J.l33=J.left});
// strafkorting uit prison31 komt in dezelfde lijst
L=(f=>function(t,c){const r=f.apply(this,arguments);if(typeof t==='string'&&/^Strafkorting: (\d+)/.test(t)&&S&&S.crim&&S.crim.jail){const m=+t.match(/^Strafkorting: (\d+)/)[1];kortAdd(S.crim.jail,t.replace(/^Strafkorting: \d+ maanden? eraf voor /,'').replace(/\.$/,''),-m);if(S.crim.jail.l33!=null)S.crim.jail.l33-=m}return r})(L);

// ---------- 33.2 de tabbladen ----------
// de onderdelen van prison.js en prison31.js, verdeeld over de tabbladen
const TAB33={ritme:['Dagelijks leven'],jur:['Juridisch','⚖️ Toezicht','Straf verkorten'],mens:['Mensen','Contact'],plan:['Bende','Riskant','Ontsnappen','Handel','Ontsnapping plannen','Acties']};
function jailPart(el,tab){if(!S.crim.jail)return;const tmp=document.createElement('div');jailActs(tmp);const kids=[...tmp.children];let cur=null;
  for(const k of kids){if(k.classList.contains('card')){cur='_head';continue}const h=k.querySelector(':scope>.shead');const t=h?h.textContent:null;
    if(t!=null)cur=Object.keys(TAB33).find(x=>TAB33[x].includes(t))||(S.crim.jail&&t===S.crim.jail.gang?'plan':'plan');if(cur===tab)el.appendChild(k)}}
function sheetRitme(el){if(!S.crim.jail){empty(el,'Je bent niet meer in de gevangenis.');return}const J=prisonPeople(S.crim.jail);const r=rit33(J);
  card(el,`<h3>🗓️ Je dagritme</h3><span class="muted">Kies twee dingen die je het hele jaar doet. Aan het eind van elk jaar zie je wat het oplevert.</span>`);
  const s=sec(el,'Elke dag');for(const [k,[e,n,d]] of Object.entries(RIT33)){const on=r.includes(k);row(s,{ic:on?'✅':e,t:n,s:d+(k==='werk'?` · ${fmt(J.type==='open'?6000:1500)} per jaar`:'')+(k==='leer'?(J.study>0?` · ${J.study}% klaar`:J.study<0?' · diploma al gehaald':''):'')+(k==='bende'&&!J.gang?' · alleen als je bij een bende hoort':''),cls:on?'cur':'',dis:(k==='bende'&&!J.gang)||(k==='leer'&&J.study<0),on:()=>ritSet(k)})}
  jailPart(el,'ritme')}
function sheetJur(el){if(!S.crim.jail){empty(el,'Je bent niet meer in de gevangenis.');return}const J=fixT33(prisonPeople(S.crim.jail));const k=J.kort||[];const tot=k.reduce((a,x)=>a+x.m,0);
  card(el,`<h3>⚖️ Je straf</h3>${kv([['Vonnis',`${Math.round(J.total/12*10)/10} jaar${J.w33?` voor ${he(J.w33)}`:''}`],['Nog te gaan',yrs33(J.left)],['Uitgezeten',`${Math.round((J.total-J.left)/Math.max(1,J.total)*100)}%`]])}${k.length?`<div style="margin-top:8px">${k.slice(-6).map(x=>`<div class="stat"><span>${x.m<0?'📉':'📈'} ${he(x.w)}</span><span></span><span class="v" style="color:${x.m<0?'var(--good)':'var(--bad)'}">${x.m<0?'−':'+'}${Math.abs(x.m)} mnd</span></div>`).join('')}</div><span class="muted">Totaal ${tot<=0?'eraf':'erbij'}: ${Math.abs(tot)} maanden.</span>`:'<span class="muted">Goed gedrag, werk en een opleiding geven elk jaar strafkorting. Vechten en smokkelen geven extra straf.</span>'}`);
  jailPart(el,'jur')}
function sheetPlan(el){if(!S.crim.jail){empty(el,'Je bent niet meer in de gevangenis.');return}card(el,`<h3>🗺️ Plannen</h3><span class="muted">Bende, handel, ruzie, ontsnappen. Alles wat je hier doet kan je straf verlengen.</span>`);jailPart(el,'plan');
  const s=sec(el,'Buiten');row(s,{ic:'💰',t:'Je bezit',s:'Wat je buiten nog hebt',dots:true,on:()=>openSheet('Bezit',sheetAssets,true)})}

// ---------- 33.1 het dashboard ----------
const yrs33=m=>m>=12?`${Math.floor(m/12)} jaar${m%12?' en '+m%12+' maanden':''}`:`${Math.max(0,m)} ${m===1?'maand':'maanden'}`;
function cell33(J){prisonPeople(J);let cg=J.ppl.find(p=>p.id===J.cg);if(!cg&&J.ppl.length){cg=J.ppl.find(p=>!p.foe)||J.ppl[0];J.cg=cg.id}if(cg&&typeof cgK34==='function')cgK34(cg);return cg}
function dash33(){let d=$('#jdash');if(!d){d=document.createElement('div');d.id='jdash';d.className='scroll gut';$('#log').after(d);const b=document.createElement('button');b.id='jback';b.className='jbtn';b.textContent='🛏️ Terug naar je cel';b.onclick=()=>{$('#scr-game').classList.remove('jlog')};$('#scr-game').appendChild(b)}
  const J=fixT33(prisonPeople(S.crim.jail)),T=PTYPE[J.type]||PTYPE.gesloten;J.resp=clamp(Math.round(J.resp??10));J.gb=clamp(Math.round(J.gb??50));if(!J.cel33)J.cel33=`afdeling ${pick(['A','B','C','D','E'])} · cel ${ri(101,348)}`;
  const pct=clamp(Math.round((J.total-J.left)/Math.max(1,J.total)*100));const vi=J.gb>=60&&J.type!=='zwaar'?Math.max(0,Math.ceil(J.total/3)-0):0;const early=vi&&J.left>J.total/3?yrs33(Math.round(J.left-J.total/3)):'';
  const m=(n,v,c)=>`<div class="jm"><span>${n}</span><b>${Math.round(v)}%</b><i><em style="width:${clamp(v)}%;background:${c}"></em></i></div>`;const col=v=>v>=60?'var(--good)':v>=35?'#e8962e':'var(--bad)';
  const cg=cell33(J);const r=rit33(J);const lastA=ageY()-1;const prev=S.log.filter(e=>e.a===lastA||e.a===ageY()).slice(-4);
  d.innerHTML=`<div class="jc"><div style="display:flex;gap:10px;align-items:center"><div style="font-size:28px">${T.em}</div><div style="flex:1;min-width:0"><div style="font-family:var(--f-display);font-weight:800;font-size:18px;color:var(--brand-2);line-height:1.15">${he(J.name)}</div><div class="muted" style="font-size:13px;font-weight:700">${T.n} · ${he(J.cel33)}</div></div></div>
    <div style="display:flex;justify-content:space-between;margin-top:12px;font-size:13px;font-weight:800"><span>Nog ${yrs33(J.left)}</span><span class="muted">${pct}% uitgezeten</span></div><div class="jbar"><em style="width:${pct}%"></em></div>
    <div class="muted" style="font-size:12px;margin-top:6px">${early?`Met goed gedrag misschien ${early} eerder vrij (voorwaardelijke vrijlating).`:J.type==='zwaar'?'Vanuit zwaarbeveiligd kom je niet eerder vrij.':'Gedraag je goed (60%+) om eerder vrij te komen.'}</div></div>
    <div class="jmeters">${m('💪 Respect',J.resp,'#e8962e')}${m('😇 Gedrag',J.gb,col(J.gb))}${m('❤️ Gezondheid',S.st.health,col(S.st.health))}${m('🙂 Geluk',S.st.happy,col(S.st.happy))}</div>
    ${cg?`<div class="jc"><button class="jrow" id="j-cg"><div class="jface">${faceOf(cg)}</div><div style="flex:1;min-width:0"><h4>JE CELGENOOT${typeof CG34!=='undefined'&&CG34[cg.k34]?' · '+CG34[cg.k34][1].toUpperCase():''}</h4><div style="font-weight:800">${he(cg.first)} (${pAge(cg)}) · zit voor ${he(cg.w||'iets')}</div><div class="muted" style="font-size:12px">Band ${Math.round(cg.rel)}%${cg.gang?' · '+he(cg.gang):''}</div></div></button></div>`:''}
    <div class="jc"><h4>JE DAGRITME DIT JAAR</h4><div class="jchips">${Object.entries(RIT33).map(([k,[e,n]])=>`<button class="jchip${r.includes(k)?' on':''}" data-rit="${k}">${e} ${n}</button>`).join('')}</div><div class="muted" style="font-size:12px;margin-top:6px">Kies er twee: dat doe je het hele jaar.</div></div>
    ${prev.length?`<div class="jc jlog"><h4>${prev.some(e=>e.a===ageY())?'DIT JAAR':'VORIG JAAR'}</h4>${prev.map(e=>`<p class="${e.c||''}">${he(e.t)}</p>`).join('')}</div>`:''}
    <button class="jbtn" id="j-log">📜 Het hele logboek</button>`;
  d.querySelectorAll('[data-rit]').forEach(b=>b.onclick=()=>ritSet(b.dataset.rit));const c=$('#j-cg');if(c)c.onclick=()=>openSheet('Mensen',sheetMens,true);$('#j-log').onclick=()=>{$('#scr-game').classList.add('jlog');renderLog()}}
const TABS33=[['#t-job','🗓️','Dagritme',()=>openSheet('Dagritme',sheetRitme)],['#t-assets','⚖️','Juridisch',()=>openSheet('Juridisch',sheetJur)],['#t-rel','👥','Mensen',()=>openSheet('Mensen',sheetMens)],['#t-act','🗺️','Plannen',()=>openSheet('Plannen',sheetPlan)]];
let tabOrig33=null;
render=(f=>function(){const r=f.apply(this,arguments);try{if(!S)return r;const g=$('#scr-game'),on=!!(S.alive&&inJail());if(on)prisonPeople(S.crim.jail);
  if(!tabOrig33){tabOrig33={};for(const [id] of TABS33){const b=$(id);tabOrig33[id]={on:b.onclick,lab:null};const j=document.createElement('span');j.className='jic';b.insertBefore(j,b.lastChild)}}
  g.classList.toggle('jailmode',on);if(!on)g.classList.remove('jlog');
  for(const [id,e,n,fn] of TABS33){const b=$(id),o=tabOrig33[id];const lab=b.lastChild;if(on){if(o.lab==null)o.lab=lab.textContent;b.querySelector('.jic').textContent=e;lab.textContent=n;b.onclick=fn}else{if(o.lab!=null&&lab.textContent===n)lab.textContent=o.lab;o.lab=null;b.onclick=o.on}}
  if(on){$('#t-age-l').textContent='Jaar uitzitten';dash33()}}catch(e){if(typeof safeErr==='function')safeErr(e)}return r})(render);

// ---------- 33.4 niets van buiten ----------
jail=(f=>function(m,w){const was=inJail();const r=f.apply(this,arguments);try{const J=S.crim.jail;if(J&&!was){J.w33=w;J.l33=J.left;J.srv33=0;const own=S.biz.filter(b=>isCeo(b)&&!b.j33);if(own.length)Q.push({id:'j33_bedrijf',c:{}})}}catch(e){}return r})(jail);
E('j33_bedrijf',{sys:1,need:()=>inJail()&&S.biz.some(b=>isCeo(b)&&!b.j33),t:'Je bedrijf',x:()=>{const bs=S.biz.filter(b=>isCeo(b)&&!b.j33);return `Je zit vast. Wat gebeurt er met ${bs.length===1?he(bs[0].name):'je bedrijven'}?`},ch:[
 ['🧑‍💼 Een bedrijfsleider laten draaien',()=>{const bs=S.biz.filter(b=>isCeo(b)&&!b.j33);for(const b of bs){b.ceo=false;b.j33='mgr'}return `${bs.length===1?bs[0].name+' draait':'Je bedrijven draaien'} zonder jou door. Het gaat minder goed dan met jou erbij, maar je hoort er niets van tot je vrij bent.`}],
 ['🔒 Tijdelijk sluiten',()=>{const bs=S.biz.filter(b=>isCeo(b)&&!b.j33);for(const b of bs){b.j33='dicht'}return 'De deur gaat op slot. Geen omzet, wel wat vaste lasten. Je klanten zoeken intussen iets anders.'}],
 ['💶 Verkopen',()=>{const bs=S.biz.filter(b=>isCeo(b)&&!b.j33);let t=0;for(const b of bs){const p=Math.round((b.value||0)*.7);t+=Math.round(p*b.eq/100);sellBiz(b,p)}return `Vanuit de cel regelt je advocaat de verkoop. Onder de prijs: je krijgt ${fmt(t)}.`}]]});
bizYear=(f=>function(){if(!S.biz||!S.biz.length)return f.apply(this,arguments);
  if(inJail())for(const b of S.biz)if(isCeo(b)&&!b.j33){b.ceo=false;b.j33='mgr';L(`${b.name} draait zonder jou door terwijl je vastzit.`,'sys')}
  const shut=S.biz.filter(b=>b.j33==='dicht');if(!shut.length)return f.apply(this,arguments);S.biz=S.biz.filter(b=>b.j33!=='dicht');try{return f.apply(this,arguments)}finally{for(const b of shut){b.rep=Math.max(5,(b.rep||50)-6);b.cash=(b.cash||0)-Math.round((b.rent||8000)*(S.cpi||1)*.3)}S.biz=S.biz.concat(shut)}})(bizYear);
release=(f=>function(){const r=f.apply(this,arguments);try{for(const b of S.biz||[]){if(b.j33==='mgr'){b.ceo=true;L(`Je neemt ${b.name} weer over van de bedrijfsleider.`,'sys')}else if(b.j33==='dicht')L(`${b.name} gaat weer open. Je moet je klanten terugwinnen.`,'sys');delete b.j33}}catch(e){}return r})(release);
// geen uitnodigingen, verzoeken of oppasvragen terwijl je vastzit
ibAdd=(f=>function(){if(S&&inJail())return false;return f.apply(this,arguments)})(ibAdd);
// gebeurtenissen van buiten die al in de wachtrij stonden of door een jaarhaak komen (buren, tuin, huur, energie, school, werk, sport, roem, politiek),
// worden overgeslagen zolang je vastzit
const JSKIP33=/^(h_(gebrek|laat|klacht|schade|koop|air|rente)|nb_|st20_|re_|a_|pe_|we_|bud_|eco_ontslag|w_|w10_|eindexamen|energie|s_(klaar|stage|aanbod|master|phd|18|bizcash|pensioen)|sc_|scl_|st_|b_plan|bz_|b23_|sp_|s15_|f14_|c_(papa|roddel|haat|fans|stalker|hack|afpers|gala|ambassadeur|deal|herkend)|f_(kattenkwaad|studie|betrapt)|f9_|l_|l19_|er_|idn_|exo_|p22_(nest|oud)|mil_|mis_|war_(oproep|inzet|bevel|krijgsraad|famop)|spk_|sek_|str_|ast_|spy_|roy_(kroning|jubileum|toestemming|referendum|abdicatie)|adel_landgoed|pol_|us_|pr_|reg_|dem_|vote18|ma_koning)/;
const jSkip33=id=>!!(id&&inJail()&&!(EV[id]&&EV[id].jail)&&JSKIP33.test(id));
processQ=(f=>function(){try{while(S&&S.alive&&Q.length&&jSkip33(Q[0].id))Q.shift()}catch(e){}return f.apply(this,arguments)})(processQ);
