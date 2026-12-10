// Fase 30, witwassen: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives30.js
const BASE=`window.DRV=async(kies,max=20)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const seen=[];for(let k=0;k<max;k++){await sl(20);const m=document.querySelector('#modal');if(m.hidden)break;const t=((m.querySelector('.ptitle')||{}).textContent||'').trim();const bs=[...m.querySelectorAll('#mch button')].filter(b=>!b.disabled&&!/Annuleren/.test(b.textContent));if(!bs.length)continue;seen.push(t);const b=(kies&&kies(t,bs,m.textContent))||bs[Math.floor(Math.random()*bs.length)];b.click()}return seen};
  window.ROW=async re=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));openSheet('Witwassen',sheetLaunder,true);await sl(250);const r=[...document.querySelectorAll('#sheet *')].filter(x=>x.onclick&&re.test(x.textContent)&&!x.disabled).pop();if(r)r.click();return !!r};
  window.AMT=p=>(t,bs)=>bs.find(b=>new RegExp('^'+p).test(b.textContent))||bs.find(b=>/^OK$/.test(b.textContent))||null;
  window.MKB=(k,n)=>{const T=BIZ[k];const b={id:uid(),type:k,name:n,buy:1e5,eq:100,demand:T.rev0*cpi_(),rev:T.rev0*cpi_(),staff:0,rep:60,age:2,cash:2e5,value:3e5,profit:0,mkt:0,loc:1,locs:[S.p.city],emp:[],sal:0};b.lo=[year()-2];b.v2=1;bizAddStaff(b,T.s0);S.biz.push(b);return b};
  window.W={ev:{}};const op=Q.push;Q.push=function(...a){for(const x of a)if(x&&/^(w30_|c_fiod|s_trial)/.test(x.id))W.ev[x.id]=(W.ev[x.id]||0)+1;return op.apply(this,a)};S.settings.mg=0;`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
const DONE=`(()=>{try{closeSheet()}catch(e){}})()`;
module.exports=[
 {name:'Restauranteigenaar (NL): elk jaar rustig witwassen binnen de grens',cc:'NL',start:35,years:10,setup:SETUP("MKB('restaurant','Da Mario');S.crim.dirty=80000;"),
  year:async(y,log)=>{if(inJail())return;S.crim.dirty+=60000;await ROW(/Da Mario/);await DRV(AMT('25%'));try{closeSheet()}catch(e){}W.v=Math.max(W.v||0,WW().v)},
  check:async()=>({ok:WW().tot>50000,msg:`witgewassen ${fmt(WW().tot)}, hoogste verdenking ${W.v}%, onderzoeken ${W.ev.w30_onderzoek||0}, FIOD (oud) ${W.ev.c_fiod||0}`})},
 {name:'Hebberige witwasser (BE): grens vol en contant uitgeven, tot de FIOD komt',cc:'BE',start:30,years:10,setup:SETUP("MKB('cafe','Café De Zwaan');S.crim.dirty=300000;"),
  year:async(y,log)=>{if(inJail())return;S.crim.dirty+=150000;await ROW(/De Zwaan/);await DRV(AMT('Alles'));try{closeSheet()}catch(e){}await ROW(/Contant uitgeven/);await DRV(AMT('50%'));try{closeSheet()}catch(e){}W.v=Math.max(W.v||0,WW().v)},
  check:async()=>({ok:(W.ev.w30_onderzoek||0)>=1,msg:`hoogste verdenking ${W.v}%, onderzoeken ${W.ev.w30_onderzoek||0}, rechtszaken ${W.ev.s_trial||0}, strafblad ${S.crim.rec.map(r=>r.w).join(', ')||'leeg'}`})},
 {name:'Vastgoedbaron (UK): panden kopen met zwart geld en schoon verkopen',cc:'UK',start:40,years:10,setup:SETUP("S.crim.dirty=500000;"),
  year:async(y,log)=>{if(inJail())return;S.crim.dirty+=100000;if(y%2===0){await ROW(/Een pand kopen/);await DRV(AMT('25%'))}else{const n=WW().vg.length;await ROW(/nu verkopen/);await DRV();if(WW().vg.length<n)W.sold=(W.sold||0)+1}try{closeSheet()}catch(e){}},
  check:async()=>({ok:(W.sold||0)>=2,msg:`${W.sold||0} panden schoon verkocht, nog ${WW().vg.length} in bezit, witgewassen ${fmt(WW().tot)}, onderzoeken ${W.ev.w30_onderzoek||0}`})},
 {name:'Kunst en crypto (US): veilinghuis en koersrisico',cc:'US',start:35,years:10,setup:SETUP("S.crim.dirty=400000;"),
  year:async(y,log)=>{if(inJail())return;S.crim.dirty+=80000;if(y%3===0){await ROW(/Kunst kopen/);await DRV(AMT('10%'));try{closeSheet()}catch(e){}await ROW(/Crypto kopen/);await DRV(AMT('10%'))}else{const a=WW().art.length,c=WW().cry;await ROW(/nu veilen/);await DRV();try{closeSheet()}catch(e){}if(WW().art.length<a)W.art=(W.art||0)+1;await ROW(/Crypto uitbetalen/);await DRV();if(c&&!WW().cry)W.cry=(W.cry||0)+1}try{closeSheet()}catch(e){}},
  check:async()=>({ok:(W.art||0)>=1&&(W.cry||0)>=1,msg:`${W.art||0}× kunst geveild, ${W.cry||0}× crypto uitbetaald, witgewassen ${fmt(WW().tot)}`})},
 {name:'Oud leven (NL) dat al witwaste via het oude systeem, minigames aan',cc:'NL',start:40,years:6,setup:SETUP("delete S.crim.ww;S.crim.dirtyWash=120000;S.crim.dirty=90000;S.settings.mg=1;MKB('kapsalon','Knipperlicht');"),
  year:async(y,log)=>{if(inJail())return;S.crim.dirty+=30000;await ROW(y%2?/Knipperlicht/:/Via het casino/);for(let k=0;k<5;k++){await AUTO(8000);if(document.querySelector('#modal').hidden)break}try{closeSheet()}catch(e){}W.n=(W.n||0)+1},
  check:async()=>({ok:(W.n||0)>=4&&WW().tot>0,msg:`${W.n} jaar gewassen met minigames aan, witgewassen ${fmt(WW().tot)}, oude teller ${fmt(S.crim.dirtyWash||0)}`})},
];
