// Fase 29, bendes en territorium: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives29.js
const BASE=`window.DRV=async(kies,max=40)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const seen=[];for(let k=0;k<max;k++){await sl(20);const m=document.querySelector('#modal');if(m.hidden)break;const t=((m.querySelector('.ptitle')||{}).textContent||'').trim();const bs=[...m.querySelectorAll('#mch button')].filter(b=>!b.disabled&&!/Annuleren/.test(b.textContent));if(!bs.length)continue;seen.push(t);const b=(kies&&kies(t,bs,m.textContent))||bs[Math.floor(Math.random()*bs.length)];b.click()}return seen};
  window.W={ev:{}};const op=Q.push;Q.push=function(...a){for(const x of a)if(x&&/^g29_/.test(x.id))W.ev[x.id]=(W.ev[x.id]||0)+1;return op.apply(this,a)};S.settings.mg=0;
  window.NOFLEE=(t,bs)=>bs.filter(b=>!/Wegrennen/.test(b.textContent))[0];
  window.BENDE=(n,turf)=>{S.crim.rec.push({w:'Inbreken',a:ageY()});S.crim.org={type:'bende',name:n,rep:20,turf:turf||1,mem:[]};for(let i=0;i<3;i++)gangRecruit();sync29()};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Bende-oprichter (NL): werven, wijken inpikken en langzaam overnemen, rangen',cc:'NL',start:20,years:12,setup:SETUP("BENDE('De Wolven');S.crim.dirty=50000;"),
  year:async(y,log)=>{const o=S.crim.org;if(!o||inJail())return;if(o.mem.length<8)gangRecruit();const g=G29();const w=g.wk.find(x=>!x.own)||g.wk.filter(x=>x.own!=='me'&&x.own!=='fam').sort((a,b)=>(rvOf(a.own)||{str:0}).str-(rvOf(b.own)||{str:0}).str)[0];
    if(w){S.acts.tk29=0;take29(w);await DRV((t,bs)=>bs.find(b=>/inpikken|Langzaam/.test(b.textContent))||NOFLEE(t,bs))}const p=o.mem[0];if(p&&g29p(p).rk<2){memMenu(p);await DRV((t,bs)=>bs.find(b=>/Promotie/.test(b.textContent)))}W.max=Math.max(W.max||0,myWk().length)},
  check:async()=>({ok:(W.max||0)>=3&&!!S.crim.org,msg:`tot ${W.max} wijken, nu ${S.crim.org?myWk().length+' wijken, '+S.crim.org.mem.length+' leden, reputatie '+Math.round(S.crim.org.rep):'geen bende meer'}, gebeurtenissen ${JSON.stringify(W.ev)}`})},
 {name:'Oorlogszuchtige bende (BE): elk jaar met geweld, oorlog en wapenstilstand',cc:'BE',start:22,years:12,setup:SETUP("BENDE('Noorderlicht',2);S.crim.dirty=200000;for(let i=0;i<4;i++)gangRecruit();"),
  year:async(y,log)=>{const o=S.crim.org;if(!o||inJail())return;const g=G29();const w=g.wk.find(x=>x.own&&x.own!=='me'&&x.own!=='fam');if(w){S.acts.tk29=0;take29(w);await DRV((t,bs)=>bs.find(b=>/geweld/.test(b.textContent))||NOFLEE(t,bs))}
    const war=g.rv.filter(r=>r.war&&!(r.truce>year()));W.wars=Math.max(W.wars||0,war.length);if(war.length>=2){truce29(war[0]);await DRV((t,bs)=>bs.find(b=>/Betalen/.test(b.textContent)));if(war[0].truce>year())W.truce=(W.truce||0)+1}},
  check:async()=>({ok:(W.wars||0)>=1,msg:`oorlogen tegelijk ${W.wars||0}, wapenstilstanden ${W.truce||0}, aanvallen op jou ${W.ev.g29_aanval||0}, nu ${S.crim.org?myWk().length+' wijken':'geen bende meer'}${S.alive?'':', overleden'}`})},
 {name:'Bendebaas in de cel (US): de opvolger houdt de bende draaiende',cc:'US',start:30,years:8,setup:SETUP("BENDE('Los Reyes',3);const o=S.crim.org;const p=o.mem[0];g29p(p).rk=2;o.succ=p.id;"),
  year:async(y,log)=>{if(y===1){S.crim.jail=null;jail(48,'Leiding geven aan een criminele organisatie');W.jail=S.crim.jail.total}W.kept=W.kept!==false&&!!S.crim.org;if(inJail())W.inJ=(W.inJ||0)+1},
  check:async()=>({ok:(W.inJ||0)>=2&&!!S.crim.org,msg:`${W.inJ||0} jaar in de cel (${W.jail} mnd), bende ${S.crim.org?'bestaat nog met '+S.crim.org.mem.length+' leden':'uit elkaar'}, logboek: ${S.log.filter(x=>/leidt .* zolang/.test(x.t)).length}× opvolger aan het roer`})},
 {name:'Caporegime in de maffia (IT): de familie geeft je een wijk',cc:'IT',start:30,years:6,setup:SETUP("S.crim.org={type:'maffia',name:'La famiglia Vitale',rank:1,resp:60,mem:[]};"),
  year:async(y,log)=>{const o=S.crim.org;if(!o)return;if(y===1)o.rank=2;const el=document.createElement('div');sheetOrg(el);W.city=/De stad/.test(el.textContent);W.fam=G29().wk.some(w=>w.own==='fam')},
  check:async()=>({ok:W.city&&W.fam,msg:`stad in het scherm ${W.city}, eigen wijk ${W.fam} (${(G29().wk.find(w=>w.own==='fam')||{}).n})`})},
 {name:'Oud leven (NL) met een bende van vóór fase 29, minigames aan',cc:'NL',start:28,years:8,setup:SETUP("delete S.crim.g29;S.settings.mg=1;S.crim.rec.push({w:'x',a:20});S.crim.org={type:'bende',name:'De Havenjongens',rep:35,turf:2,mem:[]};for(let i=0;i<3;i++)gangRecruit();for(const p of S.crim.org.mem)delete p.g29;"),
  year:async(y,log)=>{const o=S.crim.org;if(!o||inJail())return;const el=document.createElement('div');sheetOrg(el);W.ok=(W.ok||0)+(/De stad/.test(el.textContent)?1:0);W.sync=myWk().length===o.turf;
    const w=G29().wk.find(x=>!x.own);if(w&&o.mem.length>=2){S.acts.tk29=0;take29(w);for(let k=0;k<6;k++){await AUTO(10000);if(document.querySelector('#modal').hidden)break}}},
  check:async()=>({ok:(W.ok||0)>=2&&W.sync!==false,msg:`scherm ${W.ok||0}× goed, wijken kloppen met gebieden ${W.sync}, nu ${S.crim.org?myWk().length+' wijken':'geen bende meer'}`})},
];
