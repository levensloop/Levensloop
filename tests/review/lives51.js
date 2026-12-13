// Fase 51, eerst repareren: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives51.js
const BASE=`window.W={q:{},h:[],t:[]};S.settings.mg=0;const op=Q.push;Q.push=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};
  const ou=Q.unshift;Q.unshift=function(...a){for(const x of a)if(x)W.q[x.id]=(W.q[x.id]||0)+1;return ou.apply(this,a)};
  window.ROWS51=()=>{const el=document.createElement('div');sheetAct(el);return [...el.querySelectorAll('.mrow')].map(b=>b.textContent)};`;
const SETUP=(x='')=>`async()=>{${BASE};${x}}`;
module.exports=[
 {name:'Student zonder geld (NL): geneeskunde zelf betalen met € 3.000 op de bank',cc:'NL',start:18,years:11,nlog:3,setup:SETUP("S.money=3000;S.job=null;S.debt=0;enroll('wo','geneeskunde','zelf');S.edu.cur.perf=80;W.ch0=EV.f51_studie.ch;EV.f51_studie.ch=W.ch0.slice(0,1);"),
  year:async()=>{if(S.edu.cur&&S.edu.cur.perf<60)S.edu.cur.perf=70;W.h.push(ageY()+':'+(S.edu.cur?S.edu.cur.fund:'klaar')+' €'+Math.round(S.money)+' schuld'+Math.round(S.debt||0))},
  check:async()=>{const fail=S.log.filter(x=>/failliet|schuldsanering/i.test(x.t)).length;const dip=(S.edu.deg||[]).some(d=>d.f==='geneeskunde');EV.f51_studie.ch=W.ch0;return {ok:fail===0&&(W.q.f51_studie||0)>=1,msg:`per jaar ${W.h.join(' ')}; keuze collegegeld ${W.q.f51_studie||0}×, schuldeisers ${W.q.s_schuld||0}×, failliet/sanering ${fail}; diploma ${dip}`}}},
 {name:'Thuiswonend (US): met een bijbaan bij je ouders blijven tot je 34e',cc:'US',start:18,years:17,nlog:3,setup:SETUP("S.money=500;S.home={k:'ouders'};setJob('kassa',0);"),
  year:async()=>{if(!S.job)setJob('kassa',0);if(S.home.k!=='ouders'&&!W.out)W.out=ageY();W.h.push(ageY()+':'+S.home.k)},
  check:async()=>{const kg=S.log.filter(x=>/kostgeld/i.test(x.t)).length;return {ok:(W.q.f51_ouders||0)>=1||!!W.out,msg:`ouders vroegen ${W.q.f51_ouders||0}×; ${W.out?'op zichzelf op '+W.out:'nog thuis'}; jaren met kostgeld in het jaaroverzicht ${kg}; geld nu ${fmt(S.money)}; wonen per jaar ${W.h.filter((x,i)=>i%3===0).join(' ')}`}}},
 {name:'Slechte werknemer (DE): drie jaar weinig inzet, dan beter of ontslagen',cc:'DE',start:28,years:7,nlog:4,setup:SETUP("S.money=20000;setJob('marketing',1);S.job.lyrs=3;"),
  year:async(y)=>{if(S.job&&y<3)S.job.perf=Math.min(S.job.perf,12);W.h.push(ageY()+':'+(S.job?Math.round(S.job.perf)+'%'+(S.job.warn51?'!':''):'weg'))},
  check:async()=>{const f=S.log.findIndex(x=>/ontslagen als .* slechte prestaties/.test(x.t));return {ok:(W.q.f51_warn||0)>=1&&(f<0||/gewaarschuwd/.test(S.log[f].t)),msg:`per jaar ${W.h.join(' ')}; waarschuwingen ${W.q.f51_warn||0}; ${f<0?'niet ontslagen':'ontslagen: '+S.log[f].t.slice(0,90)}`}}},
 {name:'Kind (JP): de Activiteiten-lijst van 0 tot 14 jaar',cc:'JP',start:0,years:14,nlog:2,setup:SETUP(""),
  year:async()=>{const r=ROWS51();W.h.push(ageY()+':'+r.length);if(r.some(t=>/Casino|Gokken|Cosmetische|Testament|Overval/.test(t)))W.bad=(W.bad||[]).concat(ageY())},
  check:async()=>({ok:!W.bad,msg:`rijen per leeftijd ${W.h.join(' ')}${W.bad?'; te vroeg zichtbaar op '+W.bad.join(','):'; niets te vroeg'}`})},
 {name:'Kruimeldief (BR): vanaf de eerste misdaad klapt de lijst open, witwassen pas met zwart geld',cc:'BR',start:19,years:6,nlog:3,setup:SETUP("S.money=2000;W.r0=ROWS51().length;W.m0=ROWS51().some(t=>/^🕶️Misdaad/.test(t));"),
  year:async(y)=>{if(y===1){CR().rep=(CR().rep||0)+20}if(y===3){S.crim.dirty=(S.crim.dirty||0)+8000}const r=ROWS51();W.h.push(ageY()+':'+r.length+(r.some(t=>/^🕶️Misdaad/.test(t))?'(dicht)':'(open)')+(r.some(t=>/Witwassen/.test(t))?'+wit':''))},
  check:async()=>({ok:W.m0&&W.h.some(x=>/open/.test(x))&&W.h.some(x=>/wit/.test(x)),msg:`begin ${W.r0} rijen, misdaad dicht ${W.m0}; per jaar ${W.h.join(' ')}`})},
];
