// Opslag 13 dec: levens in IndexedDB (versie van 11 dec) én in localStorage (versie van 13 dec zonder IndexedDB).
// Na de update moeten ze er allebei zijn; staat hetzelfde leven in beide, dan wint de nieuwste kopie. Gebruik: node opslag13.js
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let bad=0;const ok=(c,t)=>{console.log(`${c?'✓':'✗'} ${t}`);if(!c)bad++};
  const URL=process.env.URL||'http://localhost:8765/';const W=()=>p.waitForFunction(()=>window.BOOTED44,null,{timeout:20000}).catch(()=>{});
  await p.goto(URL);await p.waitForFunction(()=>window.BOOTED44,null,{timeout:20000}).catch(()=>{});await W();
  await p.evaluate(()=>new Promise(r=>{localStorage.clear();const q=indexedDB.deleteDatabase('levensloop');q.onsuccess=q.onerror=q.onblocked=()=>r()}));await p.reload();await W();
  // 1. de versie van 11 dec: twee levens in IndexedDB
  const A=await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const ids=[];for(let i=0;i<2;i++){randomize();startCreated();await sl(100);try{closeModal()}catch(e){}S.m=40*12;S.money=12345678;S.p.first='Oud'+i;saveLife();ids.push(S.id)}
    if(typeof flushSave==='function')flushSave();KV.flush();await sl(300);return {ids,mode:KV.mode}});
  ok(A.mode==='idb','eerst: levens staan in IndexedDB');
  // 2. de versie van 13 dec zonder IndexedDB: ziet geen levens, begint een nieuw leven in localStorage; en het eerste oude leven staat er ook (nieuwer)
  await p.evaluate(async A=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));KV.mode='ls';const old=JSON.parse(KV.m.get(V2L+A.ids[0]));
    for(const id of Object.keys(STORE.lives))delete STORE.lives[id];randomize();startCreated();await sl(100);try{closeModal()}catch(e){}S.p.first='Nieuw';saveLife();
    old.p.first='OudMaarNieuwer';old.updated=Date.now()+60000;localStorage.setItem(V2L+A.ids[0],JSON.stringify(old));const ix=JSON.parse(localStorage.getItem(V2));ix.ids.push(A.ids[0]);localStorage.setItem(V2,JSON.stringify(ix))},A);
  const B=await p.evaluate(()=>({id:S.id,ls:Object.keys(localStorage).filter(k=>k.startsWith('levensloop.v2')).length}));
  ok(B.ls>=2,'daarna: een nieuw leven in localStorage');
  // 3. de versie van nu
  await p.reload();await W();await p.waitForTimeout(300);
  const R=await p.evaluate(A=>({ids:Object.keys(STORE.lives),names:Object.values(STORE.lives).map(l=>l.p&&l.p.first),mode:KV.mode,ls:Object.keys(localStorage).filter(k=>k.startsWith('levensloop.v2')).length,a0:STORE.lives[A.ids[0]]&&STORE.lives[A.ids[0]].p.first}),A);
  ok(A.ids.every(id=>R.ids.includes(id))&&R.ids.includes(B.id),`alle levens terug: ${R.names.join(', ')}`);
  ok(R.a0==='OudMaarNieuwer','hetzelfde leven in allebei: de nieuwste kopie wint');
  ok(R.mode==='idb'&&R.ls===0,'alles staat nu in IndexedDB, localStorage is leeg');
  await p.reload();await W();await p.waitForTimeout(200);const n2=await p.evaluate(()=>Object.keys(STORE.lives).length);ok(n2===R.ids.length,'na nog een keer herladen: nog steeds alles');
  ok(!errs.length,errs.length?'JS-fouten: '+errs.slice(0,3).join(' | '):'geen JS-fouten');
  console.log(bad?`opslag: ${bad} mislukt`:'opslag: alles in orde');await b.close();process.exit(bad?1:0)})();
