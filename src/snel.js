/* ================= Sneller na een tik op OK (13 dec, melding Thijmen: "het spel reageert traag") =================
   1. Het logboek wordt niet meer elke keer helemaal opnieuw opgebouwd (tot 700 regels): nieuwe regels worden er alleen
      achteraan bijgezet. Bij een ander leven, terugspoelen of een ingekort logboek: gewoon helemaal opnieuw.
   2. Na een gewone actie (doAct) en een gevecht wordt er net ná het bijwerken van het scherm opgeslagen in plaats van
      ervoor (saveSoon). Vóór alles wat van leven wisselt (nieuw leven, terugspoelen, verder als kind, ander leven laden)
      en bij het wegklikken van de app wordt er altijd eerst opgeslagen. saveLife zelf blijft direct opslaan. */
let LOGR={id:null,n:0,last:null,start:0,age:null,el:null};
renderLog=(full=>function(){const el=$('#log');const lg=S.log||[];
  try{if(LOGR.id===S.id&&LOGR.el===el&&el.isConnected&&LOGR.n>0&&lg.length>=LOGR.n&&lg[LOGR.n-1]===LOGR.last&&el.lastElementChild&&lg.length-LOGR.start<=900){
    if(lg.length>LOGR.n){const fresh=LOGR.n;let grp=el.lastElementChild,html='';const flush=()=>{if(html){grp.insertAdjacentHTML('beforeend',html);html=''}};
      for(let i=fresh;i<lg.length;i++){const e=lg[i];if(e.a!==LOGR.age){flush();grp=document.createElement('div');grp.className='agegrp';grp.innerHTML=`<div class="age-h"><b>Leeftijd: ${e.a} jaar</b><span>${e.y}</span></div>`;el.appendChild(grp);LOGR.age=e.a}
        html+=`<p class="ln ${e.c} new" style="animation-delay:${Math.min(8,i-fresh)*45}ms">${e.mo!=null?`<span class="mo">${MONTHS[e.mo]}</span>`:''}${he(e.t)}</p>`}
      flush();LOGR.n=lg.length;LOGR.last=lg[lg.length-1];logSeen={id:S.id,n:lg.length};el.scrollTop=el.scrollHeight}
    return}}catch(x){}
  full.apply(this,arguments);LOGR={id:S.id,n:lg.length,last:lg[lg.length-1]||null,start:Math.max(0,lg.length-700),age:lg.length?lg[lg.length-1].a:null,el}})(renderLog);

// opslaan net na het tekenen: alleen na een gewone actie (doAct) en na een gevecht; saveLife zelf blijft direct opslaan
let SAVEP=0;
function flushSave(){if(!SAVEP)return;const p=SAVEP;SAVEP=0;if(S===p.s)try{saveLife()}catch(e){console.warn(e)}}
function saveSoon(){if(!S)return;if(SAVEP&&SAVEP.s===S)return;flushSave();const p={s:S};SAVEP=p;requestAnimationFrame(()=>setTimeout(()=>{if(SAVEP===p)flushSave()},0))}
for(const n of ['newLife','rewind','inherit','loadLife','saveLife'])try{const f=window[n];if(typeof f==='function')window[n]=n==='saveLife'?function(){SAVEP=0;return f.apply(this,arguments)}:function(){flushSave();return f.apply(this,arguments)}}catch(e){}
addEventListener('pagehide',flushSave);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushSave()});
