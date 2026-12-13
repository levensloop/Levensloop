// Vijf (of meer) volledige levens, elk met een eigen invalshoek op een fase. Gebruik: URL=... node lives.js lives24.js
// Een profielbestand exporteert [{name, cc, g, start, years, setup(), year(y), check()}] als functies die in de pagina draaien.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const AUTO=fs.readFileSync(path.join(__dirname,'..','auto.js'),'utf8');
const prof=require(path.resolve(process.argv[2]));
(async()=>{const b=await chromium.launch();let bad=0;const PAR=+process.env.PAR||3;let i=0;const out=[];
 async function one(P){const p=await b.newPage({viewport:{width:390,height:797}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(`(()=>{const k=6;const st=window.setTimeout;window.setTimeout=(f,ms,...a)=>st(f,(ms||0)/k,...a);try{localStorage.setItem('levensloop.hint','1');localStorage.setItem('levensloop.uitleg','1')}catch(e){}})();`);
  await p.goto(process.env.URL||'http://localhost:8767/');await p.waitForFunction(()=>window.BOOTED44,null,{timeout:20000}).catch(()=>{});await p.addScriptTag({content:AUTO});
  const r=await p.evaluate(async(P)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const fn=s=>s?(0,eval)('('+s+')'):null;const setup=fn(P.setup),year=fn(P.year),check=fn(P.check);
    randomize();CF.country=P.cc;CF.city=COUNTRIES[P.cc].cities[0];if(P.g)CF.g=P.g;startCreated();await sl(20);await AUTO(3000);if(P.start)S.m=P.start*12;
    const log=[];try{if(setup)await setup()}catch(e){log.push('setup fout: '+e.message)}
    for(let y=0;y<(P.years||20)&&S.alive;y++){try{if(year)await year(y,log)}catch(e){log.push(`jaar ${y} fout: `+e.message)}await sl(10);try{closeModal()}catch(e){}try{closeSheet()}catch(e){}
      document.querySelector('#t-age').click();await sl(10);await AUTO(30000);let k=0;while(S.alive&&Q.length&&k++<20){document.querySelector('#t-age').click();await sl(10);await AUTO(30000)}}
    let res={ok:true,msg:''};try{res=check?await check(log):res}catch(e){res={ok:false,msg:'check fout: '+e.message}}
    let caught=[];try{caught=JSON.parse(localStorage.getItem('levensloop.errors')||'[]').map(x=>x.m||x.msg||String(x)).slice(-5)}catch(e){}
    return {age:ageY(),alive:S.alive,res,log:log.slice(-(P.nlog||6)),caught}},{...P,setup:P.setup&&P.setup.toString(),year:P.year&&P.year.toString(),check:P.check&&P.check.toString()}).catch(e=>({res:{ok:false,msg:'crash '+String(e).slice(0,200)},log:[],caught:[]}));
  await p.close();return {name:P.name,errs,...r}}
 await Promise.all([...Array(PAR)].map(async()=>{while(i<prof.length){const P=prof[i++];const r=await one(P);out.push(r);const ok=r.res.ok&&!r.errs.length&&!(r.caught||[]).length;if(!ok)bad++;
   console.log(`${ok?'✓':'✗'} ${r.name} (tot ${r.age}${r.alive===false?', overleden':''}): ${r.res.msg}${r.errs.length?' · JS-fouten: '+r.errs.slice(0,3).join(' | '):''}${(r.caught||[]).length?' · opgevangen: '+r.caught.join(' | '):''}${r.log&&r.log.length?' · '+r.log.join(' / '):''}`)}}));
 console.log(bad?`levens: ${bad} niet in orde`:'levens: alles in orde');await b.close();process.exit(bad?1:0)})();
