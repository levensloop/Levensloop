// Audit 13 dec: speel per loopbaan een heel leven als een actieve speler (elk jaar iets aantikken in het eigen scherm en bij Activiteiten)
// en meet wat er gebeurt. Gebruik: URL=... PAR=6 node lives.js audit8.js > uit.txt ; de regels beginnen met AUDIT{json}.
const BASE=`window.A={pop:[],ev:{},yr:[],rows:{job:[],assets:[],rel:[],act:[]},clk:[],dead:0};
  modal=(f=>function(o){try{A.pop.push(((o&&o.title)||'?')+'')}catch(e){}return f.apply(this,arguments)})(modal);
  const op=Q.push;Q.push=function(...a){for(const x of a)if(x&&x.id)A.ev[x.id]=(A.ev[x.id]||0)+1;return op.apply(this,a)};
  window.DENY8=/ontslag|stoppen|stop met|opzeggen|verkop|opgeven|emigr|misdaad|misdrijf|zelfmoord|moord|omleggen|scheid|uit elkaar|weggeven|pensioen|opnieuw|startscherm|wissen|verhuiz|reservekopie|tijdmachine|god-modus|naar de gevangenis|aangeven|testament/i;
  window.ROWS8=fn=>{const el=document.createElement('div');document.body.appendChild(el);try{fn(el)}catch(e){}const r=[...el.querySelectorAll('.mrow')];el.remove();return r};
  window.STAY8=/Banen|Bijbanen|Freelance|Uitzendbureau|Opleiding|Speciale carri|Defensie|Ondernemer|Solliciteren|Vacature|Bedrijf starten|Bedrijf overnemen|Overstappen|Andere sport|Nieuwe sport/i;
  window.ACT8=async(fn,tag)=>{const deny=t=>DENY8.test(t)||(tag==='job'&&window.STAY&&STAY8.test(t));const sl=ms=>new Promise(r=>setTimeout(r,ms));const el=document.createElement('div');document.body.appendChild(el);try{fn(el)}catch(e){}
    const ok=[...el.querySelectorAll('.mrow')].filter(b=>!b.disabled&&!deny(b.textContent));if(!ok.length){el.remove();return}const b=ok[Math.floor(Math.random()*ok.length)];A.clk.push(tag+':'+b.textContent.replace(/\\s+/g,' ').slice(0,28));b.click();el.remove();await sl(30);
    for(let d=0;d<2;d++){const sb=document.querySelector('#sheet-b');if(!sb||!document.querySelector('#sheet:not([hidden])'))break;const r2=[...sb.querySelectorAll('.mrow')].filter(b=>!b.disabled&&!deny(b.textContent));if(!r2.length)break;const c=r2[Math.floor(Math.random()*r2.length)];A.clk.push(tag+'>'+c.textContent.replace(/\\s+/g,' ').slice(0,28));c.click();await sl(30)}
    await AUTO(5000);try{closeModal()}catch(e){}for(let i=0;i<4;i++){try{closeSheet()}catch(e){}}Q.length=Q.length};
  window.YEAR8=async tabs=>{const p0=A.pop.length,l0=S.log.length;A.rows.job.push(ROWS8(sheetJob).length);A.rows.assets.push(ROWS8(sheetAssets).length);A.rows.rel.push(ROWS8(sheetRel).length);A.rows.act.push(ROWS8(sheetAct).length);
    for(const t of tabs)await ACT8(t==='job'?sheetJob:t==='rel'?sheetRel:t==='assets'?sheetAssets:sheetAct,t);
    A.yr.push({a:ageY(),m:Math.round(S.money||0),f:Math.round(S.fame||0),h:Math.round(S.st.happy||0),hl:Math.round(S.st.health||0),j:S.job?(S.job.id+(S.job.lvl!=null?'.'+S.job.lvl:'')):(S.edu&&S.edu.cur?'studie':'-'),p:A.pop.length-p0})};
  window.SUM8=()=>{const ev=Object.entries(A.ev).sort((a,b)=>b[1]-a[1]);const avg=a=>a.length?Math.round(a.reduce((t,x)=>t+x,0)/a.length*10)/10:0;const pt={};for(const t of A.pop)pt[t]=(pt[t]||0)+1;
    return 'AUDIT'+JSON.stringify({yrs:A.yr.length,alive:S.alive,cause:S.cause||'',evN:ev.length,evTop:ev.slice(0,8),popYr:avg(A.yr.map(y=>y.p)),popTop:Object.entries(pt).sort((a,b)=>b[1]-a[1]).slice(0,8),rows:{job:avg(A.rows.job),assets:avg(A.rows.assets),rel:avg(A.rows.rel),act:avg(A.rows.act)},
      path:A.yr.filter((y,i)=>i%5===0||i===A.yr.length-1).map(y=>y.a+':'+y.j+' €'+Math.round(y.m/1000)+'k f'+y.f+' h'+y.h+' g'+y.hl),clk:A.clk.slice(0,40),ach:(S.ach||[]).length,jl:S.log.filter(x=>/ontsla|kwijt|gestopt|stopt met|contract|failliet|Dit jaar:|schuld|studiefin|verlopen|einde|afgestudeerd|diploma/i.test(x.t)).slice(0,40).map(x=>x.a+': '+x.t.slice(0,230))})};`;
const S8=(x='')=>`async()=>{${BASE};${x}}`;
const Y=tabs=>`async()=>{await YEAR8(${JSON.stringify(tabs)})}`;
const C=`async()=>({ok:true,msg:SUM8()})`;
const P=(name,cc,start,years,setup,tabs)=>({name,cc,start,years,nlog:2,setup:eval(S8(setup)),year:eval(Y(tabs)),check:eval(C)});
module.exports=[
 P('acteur','NL',22,30,"window.STAY=1;S.money=20000;S.st.looks=75;S.sk.kunst=70;setJob('acteur',0);",['job','act']),
 P('muzikant','UK',20,30,"window.STAY=1;S.money=10000;S.sk.muziek=70;setJob('muzikant',0);",['job','act']),
 P('voetballer','NL',16,30,"window.STAY=1;joinSport('voetbal');S.sport.sk=70;",['job','act']),
 P('arts','NL',18,34,"window.STAY=1;S.money=5000;enroll('wo','geneeskunde','zelf');",['job','act']),
 P('advocaat','DE',18,34,"window.STAY=1;S.money=5000;enroll('wo','rechten','zelf');",['job','act']),
 P('politicus','NL',25,35,"window.STAY=1;S.money=40000;S.edu.cur=null;{const el=document.createElement('div');document.body.appendChild(el);sheetPol(el);const b=[...el.querySelectorAll('.mrow')].find(x=>!x.disabled);el.remove();if(b){b.click();await new Promise(r=>setTimeout(r,40));const y=[...document.querySelectorAll('#mch button')].find(x=>/Lid worden/.test(x.textContent));if(y)y.click();await AUTO(3000)}}",['job','act']),
 P('militair','US',18,26,"window.STAY=1;setJob('soldaat',0);if(typeof milMigrate==='function')milMigrate();",['job','act']),
 P('ondernemer','NL',25,30,"S.money=250000;",['job','assets']),
 P('gezin','FR',24,50,"window.STAY=1;S.money=30000;setJob('leraar',1);",['rel','act']),
 P('emigrant','NL',26,25,"window.STAY=1;S.money=60000;setJob('dev',1);try{emigrate('ES')}catch(e){}",['job','rel']),
 P('jeugd','NL',0,18,"",['job','act']),
 P('oud','JP',60,40,"window.STAY=1;S.money=300000;setJob('accountant',3);",['rel','act']),
];
