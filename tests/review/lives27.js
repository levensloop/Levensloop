// Fase 27, de drugswereld: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives27.js
const BASE=`window.DRV=async(kies,max=30)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const seen=[];for(let k=0;k<max;k++){await sl(20);const m=document.querySelector('#modal');if(m.hidden)break;const t=((m.querySelector('.ptitle')||{}).textContent||'').trim();const bs=[...m.querySelectorAll('#mch button')].filter(b=>!b.disabled&&!/Annuleren/.test(b.textContent));if(!bs.length)continue;seen.push(t);const b=(kies&&kies(t,bs,m.textContent))||bs[Math.floor(Math.random()*bs.length)];b.click()}return seen};
  window.KOOP=async(k,re,size)=>{buy27(k);return DRV((t,bs)=>bs.find(b=>re.test(b.textContent))||bs.find(b=>new RegExp(' '+size+' ').test(b.textContent))||bs[0])};
  window.W={ev:{}};window.EVS=()=>{for(const x of S.log.slice(-6))for(const [re,k] of [[/Inval|arrestatieteam/,'inval'],[/concurrent|in jouw gebied/,'rivaal'],[/in elkaar slaan|drugsschuld/,'schuld']])if(re.test(x.t))W.ev[k]=1};
  S.settings.mg=0;D27().on=1;const op=Q.push;Q.push=function(...a){for(const x of a)if(x&&/^d27_/.test(x.id))W.ev[x.id]=(W.ev[x.id]||0)+1;return op.apply(this,a)};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
const QSEEN=`(()=>{for(const q of Q)if(/^d27_/.test(q.id))W.ev[q.id]=(W.ev[q.id]||0)+1})()`;
module.exports=[
 {name:'Kleine wietdealer in de studentenbuurt (NL, vanaf 17): zelf de straat op',cc:'NL',start:17,years:8,setup:SETUP("S.money=3000;"),
  year:async(y,log)=>{if(inJail())return;const d=D27();if(!d.area){area27();await DRV((t,bs)=>bs.find(b=>/studentenbuurt/.test(b.textContent)))}
    if((d.inv.wiet||0)<200&&canPay(1500)){await KOOP('henk',/Wiet/,250)}for(let i=0;i<3;i++){if(inJail()||!invUnits())break;S.acts.st27=i;const dd=S.crim.dirty||0;street27();await DRV();if((S.crim.dirty||0)>dd)W.s=(W.s||0)+1}W.kl=Math.max(W.kl||0,d.kl);W.tot=d.tot},
  check:async()=>({ok:(W.s||0)>=6&&(W.kl||0)>=15&&D27().tot>0,msg:`${W.s||0} avonden op straat, tot ${W.kl} vaste klanten, omzet ${fmt(D27().tot)}, rang ${rankOf()[1]}`})},
 {name:'Pillendealer in het uitgaansleven (BE): loopjongens en een stashhouse tegen invallen',cc:'BE',start:20,years:10,setup:SETUP("S.money=60000;S.crim.dirty=40000;const d=D27();d.area='uitgaan';d.kl=15;d.house=1;d.run=2;"),
  year:async(y,log)=>{if(inJail())return;const d=D27();for(let i=0;i<4&&(d.inv.pillen||0)<5000&&canPay(3000);i++)await KOOP('patrick',/Pillen/,1000);if(d.run<3&&y===3)d.run++;
    if(S.crim.jail)W.cel=(W.cel||0)+1;W.kl=Math.max(W.kl||0,d.kl)},
  check:async()=>{const d=D27();const tr=S.crim.rec.filter(r=>/Drugs/.test(r.w)).length;return {ok:d.tot>100000&&d.run>=1,msg:`omzet ${fmt(d.tot)}, tot ${W.kl} klanten, loopjongens ${d.run}, stashhouse ${!!d.house}, veroordeeld voor drugs ${tr}×, gebeurtenissen ${JSON.stringify(W.ev)}`}}},
 {name:'Cokebaron in de villawijk (US): Mister Blanco, op de pof, versnijden, concurrenten',cc:'US',start:26,years:10,setup:SETUP("CR().rep=60;S.money=200000;S.crim.dirty=100000;const d=D27();d.area='villa';d.kl=25;d.sup.blanco=1;"),
  year:async(y,log)=>{if(inJail())return;const d=D27();if((d.inv.coke||0)<300){await KOOP('blanco',/Coke/,500)}if(y%2&&d.inv.coke>100){cut27();await DRV((t,bs)=>bs.find(b=>/Coke/.test(b.textContent)))}
    W.kl=Math.max(W.kl||0,d.kl);W.debt=Math.max(W.debt||0,d.debt)},
  check:async()=>{const d=D27();const n=Object.keys(W.ev).length;return {ok:d.tot>100000&&n>=1,msg:`omzet ${fmt(d.tot)}, tot ${W.kl} klanten, grootste schuld ${fmt(W.debt||0)}, gebeurtenissen ${JSON.stringify(W.ev)}${S.alive?'':', overleden'}`}}},
 {name:'Ripper (UK): andere dealers beroven, en dan de wraak',cc:'UK',start:22,years:10,setup:SETUP("D27().on=0;S.money=5000;"),
  year:async(y,log)=>{if(inJail())return;const dd=S.crim.dirty||0;S.acts.rip27=0;rip27();const s=await DRV();if((S.crim.dirty||0)>dd)W.buit=(W.buit||0)+1;if(s.some(t=>/Politie/.test(t)))W.pak=(W.pak||0)+1;if(D27().wr)W.wr=(W.wr||0)+1;
    for(const q of Q)if(/^d27_/.test(q.id))W.ev[q.id]=(W.ev[q.id]||0)+1},
  check:async()=>({ok:(W.buit||0)>=2&&((W.wr||0)>=1),msg:`${W.buit||0} keer buit, ${W.pak||0}× gepakt, ${W.wr||0}× wraak op komst, wraak echt gekomen: ${W.ev.d27_wraak||0}, rang ${rankOf()[1]}`})},
 {name:'Oud leven (NL, van vóór fase 27) met straathandel als werk en minigames aan',cc:'NL',start:19,years:8,setup:SETUP("delete S.crim.dr;S.settings.mg=1;S.str={st:'act',lvl:1,rep:30,turf:1,crew:0,yrs:2};S.money=20000;"),
  year:async(y,log)=>{if(inJail())return;const d=D27();if(!d.on){d.on=1}if(!d.area){d.area='station';d.kl=5}if(!invUnits()&&canPay(1200)){buy27('henk');for(let k=0;k<6;k++){await AUTO(10000);if(document.querySelector('#modal').hidden)break}}
    if(invUnits()){S.acts.st27=0;street27();for(let k=0;k<6;k++){await AUTO(15000);if(document.querySelector('#modal').hidden)break}W.n=(W.n||0)+1}
    const el=document.createElement('div');sheetDrugs(el);sheetStr(el)},
  check:async()=>({ok:(W.n||0)>=3,msg:`${W.n||0} keer gedeald met minigames, straathandel nog ${S.str&&S.str.st}, omzet drugshandel ${fmt(D27().tot)}`})},
];
