/* ================= FASE 29: bendes en territorium =================
   29.1 de wijken van je stad (S.crim.g29.wk) met eigenaars; je bende (S.crim.org, type 'bende') bezit er o.turf van
   29.2 rivaliserende bendes met een naam, een leider en een sterkte; oorlog en wapenstilstand (g29_aanval)
   29.3 een wijk veroveren: met geweld, langzaam overnemen of afkopen
   29.4 leden met rangen en trouw: opklimmen of verraden (g29_verraad); een opvolger kiezen voor als jij vastzit
   29.5 de maffia: een bende met veel wijken krijgt bezoek van de familie (g29_maffia); in de maffia krijg je zelf een wijk */

// ---------- 29.1 wijken en rivalen ----------
const WK29=[['Het centrum','🏙️',6],['Het stationsgebied','🚉',5],['De haven','⚓',6],['De oude volkswijk','🏘️',3],['Noord','🧭',3],['Zuid','🧭',3],['Het industrieterrein','🏭',4],['De uitgaansbuurt','🍸',7],['De villawijk','🏡',5],['De studentenbuurt','🎓',3]];
const RIV29=[['De Kraaien','🐦‍⬛'],['Los Lobos','🐺'],['Zwarte Ster','⭐'],['De Havenratten','🐀'],['Noordside','🧢'],['De Slangen','🐍'],['Rode Draak','🐉']];
const LDR29=['"Bullet" Ramon','Dikke Gerrit','"De Slang"','Kleine Mo','Sven "IJzer"','Tanja Tank','"Professor" Paul','Mehmet "Mes"','Bo "Bijl"','Kristel Koud'];
const GRK29=['Soldaat','Luitenant','Rechterhand'];
function G29(){const C=S.crim;let g=C.g29;if(!g||g.city!==S.p.city){const ws=WK29.slice().sort(()=>R()-.5).slice(0,7);const rv=RIV29.slice().sort(()=>R()-.5).slice(0,2+(R()<.5?1:0)).map(([n,em],i)=>({id:i+1,n,em,ldr:pick(LDR29),str:ri(30,70),war:0,truce:0}));
    g=C.g29={city:S.p.city,wk:ws.map(([n,em,v])=>({n,em,v,own:R()<.55?pick(rv).id:0})),rv}}return g}
const myWk=()=>G29().wk.filter(w=>w.own==='me');
const rvOf=id=>G29().rv.find(r=>r.id===id);
const ownName=w=>w.own==='me'?'Jouw bende':w.own==='fam'?'De familie':w.own?rvOf(w.own)?`${rvOf(w.own).em} ${rvOf(w.own).n}`:'Een bende':'Van niemand';
// o.turf blijft het aantal: oude acties en gebeurtenissen veranderen dat getal, de wijken volgen
function sync29(){const o=S.crim.org;if(!o||o.type!=='bende')return;const g=G29();let mine=myWk();
  while(mine.length<o.turf){const free=g.wk.filter(w=>!w.own)[0]||g.wk.filter(w=>w.own!=='me'&&w.own!=='fam')[0];if(!free)break;free.own='me';mine=myWk()}
  while(mine.length>o.turf&&mine.length){const w=mine[mine.length-1];w.own=(g.rv.find(r=>r.war)||pick(g.rv)||{id:0}).id;mine=myWk()}}
function str29(){const o=S.crim.org;const m=(o.mem||[]);return Math.round(m.length*9+(m.length?m.reduce((a,p)=>a+crewSk(p).kracht,0)/m.length/2:0)+(o.rep||0)/2+myWk().length*3)}

// ---------- 29.3 een wijk veroveren ----------
function take29(w){const o=S.crim.org,g=G29();const r=w.own&&w.own!=='fam'?rvOf(w.own):null;const ms=str29();const k=Math.round(w.v*8000*(S.cpi||1));
  if((+S.acts.tk29||0)>=8){toast('Je hebt dit jaar al 8 wijken geprobeerd');return}
  modal({title:w.n,em:w.em,cat:o.name,text:`${w.n} is ${r?`van ${r.em} ${r.n}, met ${r.ldr} als leider (sterkte ${r.str})`:'van niemand'}. Jouw bende heeft sterkte ${ms}.`,choices:opts([
    ...(r?[{t:'⚔️ Met geweld overnemen',s:`Een gevecht met ${r.ldr}. Daarna is het oorlog.`,on:()=>{closeModal();S.acts.tk29=(+S.acts.tk29||0)+1;fightFlow({foe:{first:r.ldr,sk:clamp(r.str+ri(-10,10)),hp:ri(80,100)},title:`Strijd om ${w.n.toLowerCase()}`,cat:o.name,kill:()=>{S.crim.heat=Math.min(100,(S.crim.heat||0)+25);r.ldr=pick(LDR29.filter(x=>x!==r.ldr))},end:res=>{r.war=1;r.truce=0;S.crim.heat=Math.min(100,(S.crim.heat||0)+10);
      if(res==='win'){w.own='me';o.turf=myWk().length;o.rep=clamp(o.rep+8);r.str=Math.max(10,r.str-10);repAdd(6);return `Je verslaat ${r.ldr}. ${w.n} is nu van ${o.name}. ${r.n} wil wraak: het is oorlog.`}
      o.rep=clamp(o.rep-6);if(o.mem.length&&chance(.25)){const x=o.mem.splice(ri(0,o.mem.length-1),1)[0];return `${r.ldr} wint. Je bendelid ${x.first} loopt over naar ${r.n}.`}return `${r.ldr} wint. Je naam heeft een deuk, en het is oorlog.`}})}},
      {t:'🐍 Langzaam overnemen',s:`Dealers wegpesten, winkeliers ‘overtuigen’ · kans ${Math.round(clamp(.25+(ms-r.str)/120,.1,.8)*100)}%`,on:()=>{closeModal();S.acts.tk29=(+S.acts.tk29||0)+1;doAct('Overnemen',()=>{kar(-4);S.crim.heat=Math.min(100,(S.crim.heat||0)+6);if(chance(clamp(.25+(ms-r.str)/120,.1,.8))){w.own='me';o.turf=myWk().length;o.rep=clamp(o.rep+5);repAdd(4);if(chance(.4))r.war=1;return `Straat voor straat wordt ${w.n.toLowerCase()} van jou. ${r.n} ${r.war?'merkt het pas als het te laat is, en is woedend.':'laat het gebeuren.'}`}return `${r.n} heeft het door. Je mensen worden de wijk uit gejaagd.`},true,'🐍')}},
      {t:'💶 Afkopen',s:`${fmt(k*2)} zwart geld aan ${r.ldr}`,dis:!canPay(k*2),on:()=>{closeModal();S.acts.tk29=(+S.acts.tk29||0)+1;doAct('Afkopen',()=>{payDirty(k*2);if(chance(.7)){w.own='me';o.turf=myWk().length;return `${r.ldr} telt het geld en geeft je de sleutels van de wijk. "Zakendoen is beter dan oorlog."`}return `${r.ldr} pakt het geld aan en doet niets. "Welk geld?"`},true,'💶')}}]
    :[{t:'🚩 De wijk inpikken',s:o.mem.length<2?'Je hebt minstens 2 leden nodig':'Niemand houdt je tegen. Nog niet.',dis:o.mem.length<2,on:()=>{closeModal();S.acts.tk29=(+S.acts.tk29||0)+1;doAct('Wijk',()=>{w.own='me';o.turf=myWk().length;o.rep=clamp(o.rep+3);repAdd(3);return `Je mensen nemen ${w.n.toLowerCase()} over. Vanaf nu betaalt men hier aan ${o.name}.`},true,'🚩')}}])])})}

// ---------- 29.2 oorlog en wapenstilstand ----------
function truce29(r){const k=Math.round(r.str*600*(S.cpi||1));modal({title:`Wapenstilstand met ${r.n}`,em:'🏳️',cat:S.crim.org.name,text:`${r.ldr} wil praten. Hoe gaat het gesprek?`,choices:opts([
  {t:`💶 Betalen (${fmt(k)})`,s:'Rust voor drie jaar',dis:!canPay(k),on:()=>{closeModal();doAct('Wapenstilstand',()=>{payDirty(k);r.war=0;r.truce=year()+3;return `Jullie geven elkaar een hand in een achterzaaltje. Drie jaar rust.`},true,'🏳️')}},
  {t:'🤝 Een wijk opgeven',s:'Rust voor vijf jaar',dis:!myWk().length,on:()=>{closeModal();doAct('Wapenstilstand',()=>{const w=myWk()[0];w.own=r.id;S.crim.org.turf=myWk().length;r.war=0;r.truce=year()+5;S.crim.org.rep=clamp(S.crim.org.rep-5);return `${w.n} gaat naar ${r.n}. In ruil is het vijf jaar stil.`},true,'🤝')}},
  {t:'🗣️ Alleen praten',s:`Praten ${S.sk.sociaal||0}%`,on:()=>{closeModal();doAct('Wapenstilstand',()=>{if(chance(.3+(S.sk.sociaal||0)/250)){r.war=0;r.truce=year()+2;return `${r.ldr} is onder de indruk. Twee jaar rust, zonder dat het je iets kost.`}return `"Je komt met lege handen?" ${r.ldr} staat op en loopt weg. De oorlog gaat door.`},true,'🗣️')}}])})}
E('g29_aanval',{sys:1,need:c=>!inJail()&&S.crim.org&&S.crim.org.type==='bende'&&myWk().length&&rvOf(c.r),t:'Aanval op je wijk',x:c=>{const r=rvOf(c.r);return `${r.em} ${r.n} valt ${(myWk().find(w=>w.n===c.w)||myWk()[0]).n.toLowerCase()} binnen. ${r.ldr} wil hem terug.`},ch:[
 ['⚔️ Verdedigen',c=>({go:()=>{const r=rvOf(c.r);fightFlow({foe:{first:r.ldr,sk:clamp(r.str+ri(-5,15)),hp:ri(80,100)},title:'De wijk verdedigen',cat:S.crim.org.name,next:processQ,kill:()=>{S.crim.heat=Math.min(100,(S.crim.heat||0)+25);r.ldr=pick(LDR29)},end:res=>{const o=S.crim.org;if(!o)return '';
   if(res==='win'){o.rep=clamp(o.rep+6);r.str=Math.max(10,r.str-8);return `Jullie slaan de aanval af. ${r.n} druipt af.`}const w=myWk().find(x=>x.n===c.w)||myWk()[0];if(w){w.own=r.id;o.turf=myWk().length}o.rep=clamp(o.rep-6);return `Je verliest ${w?w.n.toLowerCase():'de wijk'}.`}})}})],
 ['🏃 Terugtrekken',c=>{const o=S.crim.org,r=rvOf(c.r);const w=myWk().find(x=>x.n===c.w)||myWk()[0];if(w){w.own=r.id;o.turf=myWk().length}o.rep=clamp(o.rep-10);return `Je laat ${w?w.n.toLowerCase():'de wijk'} aan ${r.n}. Je reputatie krijgt een flinke deuk.`}],
 ['🏳️ Om een wapenstilstand vragen',c=>{const r=rvOf(c.r);const k=Math.round(r.str*600*(S.cpi||1));if(canPay(k)&&chance(.65)){payDirty(k);r.war=0;r.truce=year()+3;return `${r.ldr} accepteert ${fmt(k)}. Drie jaar rust.`}const o=S.crim.org;const w=myWk().find(x=>x.n===c.w)||myWk()[0];if(w){w.own=r.id;o.turf=myWk().length}return `${r.ldr} lacht je uit en neemt de wijk toch.`}]]});

// ---------- 29.4 leden: rangen, trouw, verraad, opvolger ----------
function g29p(p){if(!p.g29)p.g29={rk:0,loy:ri(45,80)};return p.g29}
function memMenu(p){const o=S.crim.org,x=g29p(p);modal({title:`${p.first} ${p.last||''}`.trim(),em:faceOf(p),cat:o.name,text:`${GRK29[x.rk]} · trouw ${x.loy}% · kracht ${crewSk(p).kracht}% · rijden ${crewSk(p).rijden}%${o.succ===p.id?' · jouw opvolger':''}`,choices:opts([
  {t:'⬆️ Promotie geven',s:x.rk>=2?'Hoger kan niet':`Naar ${GRK29[x.rk+1].toLowerCase()} · trouwer, maar wil meer`,dis:x.rk>=2||(x.rk===1&&o.mem.some(m=>m!==p&&g29p(m).rk===2)),on:()=>{closeModal();doAct('Promotie',()=>{x.rk++;x.loy=clamp(x.loy+12);return `${p.first} is nu ${GRK29[x.rk].toLowerCase()}.${x.rk===2?' Je rechterhand.':''}`},true,'⬆️')}},
  {t:'👑 Aanwijzen als opvolger',s:'Neemt de bende over als jij lang vastzit of sterft',dis:o.succ===p.id||x.rk<1,on:()=>{closeModal();o.succ=p.id;x.loy=clamp(x.loy+8);toast(`${p.first} is je opvolger`);refreshSheet()}},
  {t:'💶 Een bonus geven',s:`${fmt(Math.round(3000*(S.cpi||1)))} · trouw omhoog`,dis:!canPay(3000*(S.cpi||1)),on:()=>{closeModal();doAct('Bonus',()=>{payDirty(Math.round(3000*(S.cpi||1)));x.loy=clamp(x.loy+15);return `${p.first} stopt het geld in zijn binnenzak. "Altijd voor je klaar, baas."`},true,'💶')}},
  {t:'🚪 Uit de bende zetten',s:'Hij weet wel veel',on:()=>{closeModal();doAct('Eruit',()=>{o.mem=o.mem.filter(m=>m!==p);if(o.succ===p.id)o.succ=null;if(x.loy<40&&chance(.4)){if(typeof dosAdd==='function')dosAdd('informant');return `${p.first} vertrekt. Een paar weken later hoor je dat hij met de recherche praat.`}return `${p.first} pakt zijn spullen en vertrekt.`},true,'🚪')}}])})}
E('g29_verraad',{sys:1,need:c=>!inJail()&&S.crim.org&&S.crim.org.type==='bende'&&S.crim.org.mem.some(m=>m.id===c.id),t:'Een verrader in je bende',x:c=>{const p=S.crim.org.mem.find(m=>m.id===c.id);return c.k==='steelt'?`${p.first} roomt al maanden geld af van de opbrengst.`:c.k==='over'?`${p.first} is gezien met de leider van ${(rvOf(c.r)||{n:'een andere bende'}).n}. Hij wil overlopen.`:`${p.first} heeft een afspraak gehad met de recherche.`},ch:[
 ['😠 Hem confronteren',c=>({go:()=>{const o=S.crim.org,p=o.mem.find(m=>m.id===c.id);fightFlow({foe:{first:p.first,sk:crewSk(p).kracht,hp:ri(70,95)},title:'Afrekenen',cat:o.name,next:processQ,kill:()=>{S.crim.heat=Math.min(100,(S.crim.heat||0)+25)},end:res=>{o.mem=o.mem.filter(m=>m!==p);if(o.succ===p.id)o.succ=null;o.rep=clamp(o.rep+(res==='win'?5:-5));
   if(res==='win')return `Je rekent af met ${p.first}. De rest van je bende heeft de boodschap begrepen.`;if(c.k==='over'){const r=rvOf(c.r),w=myWk()[0];if(r&&w){w.own=r.id;o.turf=myWk().length}return `${p.first} slaat je neer en loopt over, en neemt ${w?w.n.toLowerCase():'een wijk'} mee.`}return `${p.first} slaat je neer en verdwijnt.`}})}})],
 ['🤝 Hem nog een kans geven',c=>{const o=S.crim.org,p=o.mem.find(m=>m.id===c.id),x=g29p(p);x.loy=clamp(x.loy+20);if(chance(.6))return `${p.first} kijkt je lang aan. "Het spijt me, baas." Hij is je voortaan trouw.`;if(c.k==='praat'&&typeof dosAdd==='function')dosAdd('informant');o.mem=o.mem.filter(m=>m!==p);return `${p.first} bedankt je, en verdwijnt de volgende dag met de kas.`}],
 ['🚪 Hem eruit gooien',c=>{const o=S.crim.org,p=o.mem.find(m=>m.id===c.id);o.mem=o.mem.filter(m=>m!==p);if(o.succ===p.id)o.succ=null;if(c.k==='praat'&&typeof dosAdd==='function')dosAdd('informant');return `${p.first} is eruit.${c.k==='praat'?' Wat hij de recherche al verteld heeft, krijg je niet meer terug.':''}`}]]});
// ---------- 29.5 de maffia ----------
E('g29_maffia',{sys:1,need:()=>!inJail()&&S.crim.org&&S.crim.org.type==='bende'&&!S.crim.org.fam,t:'De familie komt langs',x:()=>`Een man in een duur pak schuift aan bij jouw stamtafel. "${S.crim.org.name} groeit hard. De familie ${pick(['Moretti','De Luca','Romano','Vitale'])} wil dat je een deel afdraagt. Twintig procent. Dan zorgen wij dat niemand je lastigvalt."`,ch:[
 ['🤝 Afdragen',()=>{S.crim.org.fam=1;S.crim.org.rep=clamp(S.crim.org.rep+5);for(const r of G29().rv){r.war=0;r.truce=year()+3}return 'Je gaat akkoord. Vanaf nu gaat een vijfde van je opbrengst naar de familie. De andere bendes laten je opvallend met rust.'}],
 ['🙅 Weigeren',()=>{S.crim.org.fam=-1;if(chance(.5)){const w=myWk()[0];if(w){w.own='fam';S.crim.org.turf=myWk().length}hea(-ri(5,20));return `De volgende week staat ${w?w.n.toLowerCase():'je stamkroeg'} in brand. De familie heeft het overgenomen.`}return '"Jammer." De man staat op. Het blijft stil. Voorlopig.'}]]});
// ---------- jaarlijks ----------
F8.year.push(()=>{if(!S.alive||!S.crim)return;const o=S.crim.org;if(!o)return;
  if(o.type==='maffia'){if(o.rank>=2&&!G29().wk.some(w=>w.own==='fam')){const w=G29().wk.find(x=>!x.own)||G29().wk[0];w.own='fam';L(`De familie geeft jou ${w.n.toLowerCase()} om te beheren.`,'sys')}return}
  if(o.type!=='bende')return;sync29();const g=G29();
  if(inJail()){const j=S.crim.jail;if(j&&j.left>=24&&!o.away){o.away=1;const g41=S.crim.org41;const s=o.mem.find(m=>m.id===o.succ)||(g41&&((g41.rh&&o.mem.find(m=>m.id===g41.rh))||o.mem.find(m=>m.o42&&m.o42.r==='lt'&&!(m.jail&&m.jail.until>S.m))));if(s){L(`${s.first} leidt ${o.name} zolang jij vastzit.`,'sys')}else{L(`Zonder leider valt ${o.name} uit elkaar terwijl jij vastzit.`,'bad');S.crim.org=null}}return}o.away=0;
  if(o.fam===1){const t=Math.round(myWk().reduce((a,w)=>a+w.v,0)*600*(S.cpi||1));S.crim.dirty=Math.max(0,(S.crim.dirty||0)-t)}
  for(const p of o.mem){const x=g29p(p);x.loy=clamp(x.loy+(o.rep>50?1:-2)+(x.rk?1:0)-(o.fam===1?1:0))}
  for(const r of g.rv)r.str=clamp(r.str+ri(-3,5),10,95);
  // hooguit één bendegebeurtenis per jaar
  const war=g.rv.find(r=>r.war&&!(r.truce>year()));const dis=o.mem.filter(p=>g29p(p).loy<35);
  if(war&&myWk().length&&chance(.55))Q.push({id:'g29_aanval',c:{r:war.id,w:pick(myWk()).n}});
  else if(dis.length&&chance(.4)){const p=pick(dis);Q.push({id:'g29_verraad',c:{id:p.id,k:pick(['steelt','over','praat']),r:pick(g.rv).id}})}
  else if(myWk().length>=3&&!o.fam&&chance(.25))Q.push({id:'g29_maffia',c:{}});
  else if(!war&&myWk().length&&chance(.12)){const r=pick(g.rv.filter(r=>!(r.truce>year())));if(r){r.war=1;Q.push({id:'g29_aanval',c:{r:r.id,w:pick(myWk()).n}})}}
  // rivalen breiden zelf ook uit
  const free=g.wk.filter(w=>!w.own);if(free.length&&chance(.3))free[0].own=pick(g.rv).id;
  if(myWk().length>=5&&!S.flags.g29ms){S.flags.g29ms=1;MS(`Had met ${o.name} de halve stad in handen`,2)}});
// ---------- in het bendescherm ----------
sheetOrg=(f=>function(el){const r=f.apply(this,arguments);const o=S.crim.org;if(!o)return r;const g=G29();
  if(o.type==='maffia'){const s=sec(el,`De stad: ${S.p.city}`);for(const w of g.wk)row(s,{ic:w.em,t:w.n,s:ownName(w)});return r}
  if(o.type!=='bende')return r;sync29();const s=sec(el,`De stad: ${S.p.city} · sterkte ${str29()}`);
  for(const w of g.wk){const rv=w.own&&w.own!=='me'&&w.own!=='fam'?rvOf(w.own):null;row(s,{ic:w.own==='me'?'🏴':w.em,t:w.n,s:`${ownName(w)}${rv?` · ${rv.ldr} · sterkte ${rv.str}${rv.war&&!(rv.truce>year())?' · ⚔️ oorlog':rv.truce>year()?' · 🏳️ wapenstilstand':''}`:''} · opbrengst ${'💶'.repeat(Math.max(1,Math.round(w.v/2)))}`,dis:w.own==='me'||w.own==='fam'||inJail(),dots:w.own!=='me',on:()=>take29(w)})}
  const rv=sec(el,'Rivalen');for(const x of g.rv){const war=x.war&&!(x.truce>year());row(rv,{ic:x.em,t:x.n,s:`${x.ldr} · sterkte ${x.str} · ${g.wk.filter(w=>w.own===x.id).length} wijken${war?' · ⚔️ oorlog':x.truce>year()?` · 🏳️ rust tot ${x.truce}`:''}`,dis:!war,dots:war,on:()=>truce29(x)})}
  if(o.mem.length){const m=sec(el,'Rangen');for(const p of o.mem){const x=g29p(p);row(m,{ic:faceOf(p),t:`${p.first} ${p.last||''}`.trim(),s:`${GRK29[x.rk]} · trouw ${x.loy}%${o.succ===p.id?' · 👑 opvolger':''}`,dots:true,on:()=>memMenu(p)})}}return r})(sheetOrg);
