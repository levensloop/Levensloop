// Fase 26, kruimeldiefstal: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives26.js
const BASE=`window.DRV=async(kies,max=30)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const seen=[];for(let k=0;k<max;k++){await sl(20);const m=document.querySelector('#modal');if(m.hidden)break;const t=((m.querySelector('.ptitle')||{}).textContent||'').trim();const bs=[...m.querySelectorAll('#mch button')].filter(b=>!b.disabled&&!/Annuleren|Laat maar zitten|Toch niet/.test(b.textContent));if(!bs.length)continue;seen.push(t);const b=(kies&&kies(t,bs,m.textContent))||bs[Math.floor(Math.random()*bs.length)];b.click()}return seen};
  window.DO=async(id,kies)=>{const cr=CRIMES.find(c=>c.id===id);if(!cr||ageY()<cr.a||inJail())return [];S.crim.heat=Math.max(0,(S.crim.heat||0)-15);crime(cr,EM24[id]);return await DRV(kies)};S.settings.mg=0;window.W={};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Snoepdief van 8 (NL): ouders halen je op, nooit een strafblad onder de 12',cc:'NL',start:8,years:5,setup:SETUP(),
  year:async(y,log)=>{for(let i=0;i<3;i++){const s=await DO('snoep');W.n=(W.n||0)+1;if(s.some(t=>/ouders komen/.test(t)))W.ouders=(W.ouders||0)+1;if(s.some(t=>/Politie/.test(t)))W.pol=(W.pol||0)+1;if(ageY()<12&&S.crim.rec.length)W.rec12=1}},
  check:async()=>({ok:(W.ouders||0)>=1&&!W.pol&&!W.rec12&&W.n>=10,msg:`${W.n} pogingen, ${W.ouders||0}× ouders gebeld, politie ${W.pol||0}, strafblad onder de 12: ${!!W.rec12}, kind-teller ${S.crim.kid||0}`})},
 {name:'Tiener zakkenroller en fietsendief (BE, 12-18): Halt, verkopen op het schoolplein',cc:'BE',start:12,years:6,setup:SETUP("S.edu.stage='middel';"),
  year:async(y,log)=>{for(const id of ['zak','fiets','winkel']){const s=await DO(id,(t,bs,tx)=>/Wie kies je uit/.test(tx)?bs[2]:null);if(s.some(t=>/Politie/.test(t)))W.halt=(W.halt||0)+1}
    if(S.edu.stage==='none')S.edu.stage='middel';const n0=ST26().length;if(n0&&(inSchool()||S.edu.cur)&&!S.acts.sp26){const m0=S.money;plein26();await DRV();if(ST26().length<n0)W.plein=(W.plein||0)+1}},
  check:async()=>({ok:(W.plein||0)>=1&&CR().rep>=5&&S.crim.rec.length>=1,msg:`schoolplein ${W.plein||0}×, gepakt ${W.halt||0}×, strafblad ${S.crim.rec.length}, rang ${rankOf()[1]} (rep ${CR().rep}), in de kast ${ST26().length}`})},
 {name:'Inbreker (DE): villa\'s verkennen, kamers kiezen, buit naar de heler',cc:'DE',start:20,years:10,setup:SETUP("CR().rep=20;CR().con.heler={n:'Onkel Klaus',y:year()};"),
  year:async(y,log)=>{for(let i=0;i<2;i++){const n0=ST26().length;const s=await DO('inbraak',(t,bs,tx)=>/Bij wat voor huis/.test(tx)?bs[y%4]:/Ga je eerst kijken/.test(tx)?bs[0]:/Binnen!/.test(t)?(/In je tas: .*,.*,/.test(tx)?bs[bs.length-1]:bs[0]):null);if(ST26().length>n0)W.buit=(W.buit||0)+1;if(s.some(t=>/Politie/.test(t)))W.pak=(W.pak||0)+1}
    if(ST26().length&&!S.acts.hl26&&!inJail()){const d0=S.crim.dirty||0,m0=S.money;heler26();await DRV((t,bs)=>bs[0]);if((S.crim.dirty||0)+S.money>d0+m0)W.verk=(W.verk||0)+1}},
  check:async()=>({ok:(W.buit||0)>=4&&(W.verk||0)>=2,msg:`${W.buit||0} inbraken met buit, ${W.pak||0}× gepakt, ${W.verk||0}× verkocht aan de heler, rang ${rankOf()[1]}`})},
 {name:'Autodief (US): sloperij, ompakken bij de vervalser, verkopen',cc:'US',start:18,years:10,setup:SETUP("CR().rep=60;CR().con.vervalser={n:'Fake Freddy',y:year()};CR().con.heler={n:'Big Lou',y:year()};S.money=50000;"),
  year:async(y,log)=>{for(let i=0;i<2;i++){const want=i?'sloperij':'ompakken';const s=await DO('auto',(t,bs,tx)=>/Welke auto/.test(tx)?bs[(y+i)%4]:/En nu/.test(t)?bs.find(b=>new RegExp(want).test(b.textContent)):null);if(s.some(t=>/En nu/.test(t)))W[want]=(W[want]||0)+1}
    if(ST26().some(x=>/Ompakte/.test(x.n))&&!S.acts.hl26&&!inJail()){const v=stVal();heler26();await DRV((t,bs)=>bs[0]);if(!ST26().length)W.verk=(W.verk||0)+v}},
  check:async()=>({ok:(W.ompakken||0)>=2&&(W.sloperij||0)>=2&&(W.verk||0)>0,msg:`ompakken ${W.ompakken||0}×, sloperij ${W.sloperij||0}×, via de heler verkocht voor ${fmt(W.verk||0)}, rijden ${CR().sk.rijd}`})},
 {name:'Oud leven (NL, van vóór fase 26) met minigames aan: alles echt gespeeld',cc:'NL',start:15,years:6,setup:SETUP("delete S.crim.st26;S.crim.cr=null;S.settings.mg=1;"),
  year:async(y,log)=>{for(const id of ['winkel','zak','fiets','inbraak','auto']){const cr=CRIMES.find(c=>c.id===id);if(ageY()<cr.a||inJail())continue;S.crim.heat=0;crime(cr,EM24[id]);for(let k=0;k<10;k++){await AUTO(15000);if(document.querySelector('#modal').hidden)break}W[id]=(W[id]||0)+1}},
  check:async()=>({ok:(W.winkel||0)>=3&&(W.inbraak||0)>=2&&CR().rep>0,msg:`gespeeld: ${JSON.stringify(W)}, in de kast ${ST26().length}, rang ${rankOf()[1]} (rep ${CR().rep})`})},
];
