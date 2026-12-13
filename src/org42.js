/* ================= FASE 42: één samengesmolten organisatie =================
   Vraag Thijmen (10 dec): "alle opties staan nog te apart, het moet een samengesmolten organisatie zijn": met je mensen een vaste crew
   maken, mensen aannemen voor de straathandel, meerdere gebieden en regio's, echt uitgebreid.
   Keuzes: één groep leden (de vaste crew blijft apart, maar kies je uit je leden); wijken, steden en landen; uitgebreid per gebied.
   42.1 leden: LD42() = iedereen in je organisatie: je eigen mensen (S.crim.org.mem; rol, gebied en loon in p.o42, trouw in p.g29),
        familie (F39, rol uit ROL39) en oude celmaten (ORG().ext); rollen R42; lopers volgen d.run van je straathandel (syncRun42)
   42.2 aannemen: op straat, familie, oude celmaten, profs (hire42); plek voor CAP42[trede] mensen
   42.3 gebieden: AR42() = ORG().ar: de wijken van je stad (volgen je bendewijken uit fase 29), andere steden (vanaf trede 3),
        landen (vanaf trede 5; ook de filialen uit fase 40); per gebied een luitenant, dealers en spierballen uit je leden,
        welke drugs, de prijs, klanten, politie, een rivaal, greep, beschermgeld en een gokhal
   42.4 de jaarhaak: klanten, opbrengst, lonen, politie en greep per gebied; hooguit één gebeurtenis per jaar (a42_*)
   42.5 schermen: overzicht (sheetOrg41 vervangen), Leden (sheetMen41 vervangen), Gebieden, één gebied; in het crewscherm je leden
   Alles op spelniveau: geen echte werkwijzen, alleen keuzes, kansen en gevolgen. */

const R42={dealer:['💊','Dealer','Verkoopt in een gebied',10],loper:['🏃','Loper','Loopt voor je eigen straathandel',6],spierballen:['💪','Spierballen','Houdt rivalen weg en int beschermgeld',12],
  chauffeur:['🚗','Chauffeur','Rijdt bij overvallen en transporten',12],kraker:['🔓','Kraker','Kraakt kluizen bij overvallen',18],hacker:['💻','Hacker','Zet alarmen uit bij overvallen',20],
  boekhouder:['🧮','Boekhouder','Wast je zwarte geld wit en verlaagt je verdenking',25],smokkelaar:['🚤','Smokkelaar','Minder kans op een vangst bij je routes',20],lt:['⭐','Luitenant','Leidt een gebied',30]};
const FAM42={loopjongen:'loper',dealer:'dealer',spierballen:'spierballen',boekhouder:'boekhouder',rechterhand:'lt'};
const SK42={chauffeur:'rijden',kraker:'kraken',spierballen:'kracht',hacker:'hack'};
const SRC42={straat:'🧢 van de straat',prof:'💼 prof',celmaat:'⛓️ oude celmaat',bende:'🏴 van het eerste uur'};
const CAP42=[10,25,60,120,Infinity]; // Kartelbaas: geen limiet (vraag Thijmen 10 dec); lagere treden verhoogd (13 dec)
let ALL42=false;
// hoeveel mensen je per jaar kunt aannemen, per trede (vraag Thijmen 13 dec: limieten omhoog)
const HIRE42=[5,8,12,20,30];const hireMax42=()=>HIRE42[Math.max(0,Math.min(4,lvl41()))];
const PMUL42=[.75,1,1.35],PGROW42=[1.5,1,.6],PSTEAL42=[.5,1,1.6],PTXT42=['Goedkoop','Normaal','Duur'];
const PUIT42=['Meer klanten, minder winst per verkoop. Je rivaal voelt het.','Gewone straatprijs.','Minder klanten, meer winst. Klanten lopen sneller over naar je rivaal.'];
const DMIX42={wiet:1,hasj:1,pillen:1.15,coke:1.8,heroine:1.6};
const RIV42=[['Los Hermanos','🤠'],['De Broeders','🤜'],['Cartel del Sur','🌵'],['De Oostbende','🧭'],['Die Brüder','🦬'],['Les Frères','🗼'],['De Nieuwe Garde','🛡️'],['Familia Rossi','🍷']];
const GKN42=['Gokhal Fortuna','Lucky Seven','De Jackpot','Het Klavertje','Club Royale','De Kelder','Casino Noir','Goudkust'];

// ---------- 42.1 leden ----------
function MEM42(){const o=S.crim.org;if(o&&o.type==='bende'){if(!Array.isArray(o.mem))o.mem=[];return o.mem}const g=S.crim.org41;if(!g)return [];if(!Array.isArray(g.pp))g.pp=[];return g.pp}
function ens42(){const C=S.crim;if(!C.org)C.org={type:'bende',name:name41(),rep:10,turf:0,mem:[]};return MEM42()}
function defR42(p){const k=crewSk(p);return [['kracht','spierballen'],['rijden','chauffeur'],['kraken','kraker'],['hack','hacker']].sort((a,b)=>k[b[0]]-k[a[0]])[0][1]}
function o42(p){if(!p.o42)p.o42={r:defR42(p),ar:null,sal:0,src:'bende',y:year()};return p.o42}
function LD42(){const out=[];if(!S.crim)return out;
  for(const p of MEM42())if(p&&!p.fam39m&&p.alive!==false)out.push({p,m:o42(p),k:'eigen'});
  try{for(const y of famIn39())out.push({p:y.p,m:y.x,k:'fam'})}catch(e){}
  const g=S.crim.org41,X=(g&&g.ext)||{};for(const id in X){const p=P(id);if(p&&p.alive!==false)out.push({p,m:X[id],k:'ext'});else delete X[id]}
  return out}
const rol42=e=>e.k==='fam'?(FAM42[e.m.r]||'spierballen'):(R42[e.m.r]?e.m.r:'spierballen');
const loy42=e=>e.k==='eigen'?g29p(e.p).loy:(e.m.loy==null?60:e.m.loy);
function loyAdd42(e,v){if(e.k==='eigen'){const x=g29p(e.p);x.loy=clamp(x.loy+v)}else e.m.loy=clamp((e.m.loy==null?60:e.m.loy)+v)}
const vast42=e=>!!(e.p.jail&&e.p.jail.until>S.m);
const nm42=p=>`${p.first}${p.last?' '+p.last:''}`;
const ld42=id=>LD42().find(e=>e.p.id===id);
function newMem42(src,r,ar){const MEM=ens42();const age={straat:[17,28],prof:[26,50]}[src]||[18,35];
  const p=mkPerson('bendelid',pick(['m','m','v']),S.m-ri(age[0],age[1])*12);const k=crewSk(p);const sk=SK42[r];if(sk)k[sk]=src==='prof'?ri(72,92):ri(30,55);
  g29p(p).loy=src==='prof'?ri(42,58):ri(50,70);if(r==='lt')g29p(p).rk=Math.max(1,g29p(p).rk);
  p.o42={r,ar:ar||null,sal:Math.round(R42[r][3]*1000*(src==='prof'?1.8:1)*(S.cpi||1)),src,y:year()};if(r==='boekhouder')p.o42.bk=src==='prof'?ri(72,90):ri(25,50);MEM.push(p);return p}
function rm42(e){const id=e.p.id;for(const a of AR42())if(a.lt===id)a.lt=null;
  if(e.k==='eigen'){const o=S.crim.org;if(o&&o.type==='bende'){o.mem=o.mem.filter(x=>x!==e.p);if(o.succ===id)o.succ=null}else if(S.crim.org41&&S.crim.org41.pp)S.crim.org41.pp=S.crim.org41.pp.filter(x=>x!==e.p);
    if(rol42(e)==='loper'&&S.crim.dr)S.crim.dr.run=Math.max(0,(S.crim.dr.run||0)-1)}
  else if(e.k==='ext'){delete ORG().ext[id]}
  else if(e.k==='fam'&&S.crim.fam39){delete S.crim.fam39.m[id];if(S.crim.fam39.succ===id)S.crim.fam39.succ=null}
  const cw=CW();if(cw){const m=cwOf(id);if(m&&!m.jail)cwDrop(m)}}
function jail42(e,months){const m=CW()&&cwOf(e.p.id);if(m&&typeof cwJail==='function')cwJail(m,months,'drugshandel');else e.p.jail={until:S.m+months};e.m.ar=e.m.ar;loyAdd42(e,-10)}
// lopers = de loopjongens van je straathandel (d.run blijft het getal; de mensen volgen)
function syncRun42(){const d=S.crim.dr;if(!d||!S.crim.org41)return;const want=Math.max(0,d.run||0);const L_=LD42().filter(e=>e.k==='eigen'&&rol42(e)==='loper');
  if(L_.length<want){ens42();for(let i=L_.length;i<want;i++){const p=newMem42('straat','loper');p.o42.src='straat'}}
  else if(L_.length>want){for(const e of L_.slice(want)){const o=S.crim.org;if(o&&o.mem)o.mem=o.mem.filter(x=>x!==e.p);else if(S.crim.org41.pp)S.crim.org41.pp=S.crim.org41.pp.filter(x=>x!==e.p);for(const a of AR42())if(a.lt===e.p.id)a.lt=null}}}
const klTot42=()=>((S.crim.dr&&S.crim.dr.on&&S.crim.dr.kl)||0)+(S.crim.org41?AR42().reduce((s,a)=>s+(a.kl||0),0):0);

// ---------- 42.3 gebieden ----------
function AR42(){const o=S.crim.org41;if(!o)return [];if(!Array.isArray(o.ar))o.ar=[];return o.ar}
const ar42=id=>AR42().find(a=>a.id===id);
function mkAr42(k,n,em,x){return Object.assign({id:uid(),k,n,em,lt:null,dr:['wiet'],pr:1,kl:0,pol:25,gr:40,rv:null,rvId:null,bg:0,gk:null,inc:0,sz:k==='land'?20:k==='stad'?8:5,y:year(),stil:0},x||{})}
const dl42=(a,LD)=>(LD||LD42()).filter(e=>rol42(e)==='dealer'&&e.m.ar===a.id&&!vast42(e));
const sp42=(a,LD)=>(LD||LD42()).filter(e=>rol42(e)==='spierballen'&&e.m.ar===a.id&&!vast42(e));
const lt42=(a,LD)=>a.lt?(LD||LD42()).find(e=>e.p.id===a.lt&&!vast42(e))||null:null;
// steden en landen zijn grotere markten (vraag Thijmen 10 dec: de opbrengst per stad en land was te laag)
const AMUL42={wijk:1,stad:1.5,land:2.5},ACAP42={wijk:1,stad:3,land:4},AGROW42={wijk:1,stad:1.5,land:2.5},AZAAK42={wijk:1,stad:2,land:3};
const cap42=a=>(a.sz||5)*25*(ACAP42[a.k]||1);
function rv42(a){if(a.k==='wijk'){const g=S.crim.g29;return (a.rvId&&g&&g.rv.find(r=>r.id===a.rvId))||null}return a.rv||null}
function newRv42(land){const [n,em]=pick(land?RIV42:RIV29.concat(RIV42));return {n,em,ldr:pick(LDR29),str:ri(20,55)}}
function drop42(a,txt){const o=S.crim.org41;if(!o)return;for(const e of LD42())if(e.m.ar===a.id)e.m.ar=null;o.ar=AR42().filter(x=>x!==a);if(txt)L(txt,'bad')}
function syncAr42(){if(!S.crim||!S.crim.org41)return;const A=AR42(),o=S.crim.org;
  if(o&&o.type==='bende'&&!S.crim.org41.n&&o.name)S.crim.org41.n=o.name;
  if(o&&o.type==='bende'&&S.crim.org41.n&&o.name!==S.crim.org41.n)o.name=S.crim.org41.n;
  // verhuisd: je wijken in de oude stad worden samen één stad in je organisatie
  const old={};for(const a of A)if(a.k==='wijk'&&a.city&&a.city!==S.p.city)(old[a.city]=old[a.city]||[]).push(a);
  for(const c in old){const ws=old[c];let s=A.find(a=>a.k==='stad'&&a.n===c);if(!s){s=mkAr42('stad',c,'🏙️',{cc:ws[0].cc||S.p.country,gr:50,pol:30,kl:0,rv:newRv42()});A.push(s)}
    for(const w of ws){s.kl+=w.kl||0;if(!s.lt&&w.lt)s.lt=w.lt;s.dr=[...new Set([...(s.dr||[]),...(w.dr||[])])];s.bg=Math.min(6,(s.bg||0)+(w.bg||0));if(!s.gk&&w.gk)s.gk=w.gk;for(const e of LD42())if(e.m.ar===w.id)e.m.ar=s.id}
    S.crim.org41.ar=AR42().filter(a=>!ws.includes(a))}
  // de wijken van je bende in je eigen stad
  if(o&&o.type==='bende'){sync29();const mine=myWk();for(const w of mine)if(!AR42().some(a=>a.k==='wijk'&&a.wk===w.n))AR42().push(mkAr42('wijk',w.n,w.em,{wk:w.n,city:S.p.city,cc:S.p.country,sz:w.v||5,pol:10+(w.v||5)*4,gr:55,kl:ri(5,15)}));
    for(const a of AR42().slice())if(a.k==='wijk'&&!mine.some(w=>w.n===a.wk))drop42(a);
    const wa=AR42().filter(a=>a.k==='wijk');let i=0;for(const p of MEM42())if(p&&!p.fam39m){const m=o42(p);if(m.src==='bende'&&!m.mig){m.mig=1;if(m.r==='spierballen'&&!m.ar&&wa.length)m.ar=wa[i++%wa.length].id}}}
  else for(const a of AR42().slice())if(a.k==='wijk')drop42(a);
  // de filialen in het buitenland uit fase 40 worden landen
  const E_=S.crim.emp40;if(E_&&Array.isArray(E_.ab)&&E_.ab.length){for(const x of E_.ab)if(x.st==='actief'&&COUNTRIES[x.cc]&&!AR42().some(a=>a.k==='land'&&a.cc===x.cc))AR42().push(mkAr42('land',COUNTRIES[x.cc].n,flagOf(x.cc),{cc:x.cc,pn:x.p,ldl:ri(10,16),kl:ri(150,240),dr:['coke'],gr:60,pol:30,y:x.y||year()}));E_.ab=[]}}
function mig42(){if(!S.crim||!S.crim.org41)return;try{syncAr42();syncRun42()}catch(e){}}
function lose42(a){if(a.k==='wijk'){const g=S.crim.g29,w=g&&g.wk.find(x=>x.n===a.wk);const r=rv42(a);if(w){w.own=r?r.id:0;if(S.crim.org)S.crim.org.turf=myWk().length}drop42(a,`Je verliest ${a.n.toLowerCase()}: niemand van jou heeft er nog iets te zeggen.${r?` ${r.n} neemt het over.`:''}`)}
  else drop42(a,`Je verliest je greep op ${a.n}. Je mensen daar zijn op de vlucht of lopen over.`)}

// één gebied, één jaar
function yr42(a,jl,LD){if(a.k==='land'&&typeof yrLand43==='function')return yrLand43(a,jl,LD);const st=a.stil>=year();if(st){a.inc=0;a.om=0;a.ink=0;a.vast=0;a.kl=Math.round(a.kl*.7);a.pol=clamp(a.pol-15);return 0}
  const D=dl42(a,LD).length+(a.ldl||0),lt=lt42(a,LD),sp=sp42(a,LD).length,rv=rv42(a),lead=!!(lt||a.pn);if(!Array.isArray(a.dr)||!a.dr.length)a.dr=['wiet'];
  const cap=Math.min(cap42(a),Math.round(D*30*(1+.1*((S.crim.org41&&S.crim.org41.tr48)||0))));const run=jl?(lead?.75:(typeof rhOk46==='function'&&rhOk46()?.6:.3)):1;
  const grow=D*ri(3,5)*PGROW42[a.pr]*(lead?1.2:.8)*(.5+a.gr/100)*(AGROW42[a.k]||1);const steal=rv?rv.str/8*PSTEAL42[a.pr]*(a.tr>=year()?.4:1):0;
  a.kl=Math.max(0,Math.min(cap,Math.round(a.kl*(jl&&!lead?.8:1)+grow-steal)));
  const cost=(((S.crim.emp40&&S.crim.emp40.rt)||[]).some(r=>(r.keep||0)>0)||lvl41()>=2)?.35:.45;
  // inkoop: zelf (cost) of eerst uit jouw voorraad (alleen vervoer en versnijden, 12%); wat ontbreekt koopt het gebied zelf in
  const base=a.kl*2000*PMUL42[a.pr]*(AMUL42[a.k]||1)*(S.cpi||1)*run*(typeof sat43==='function'?sat43():1);let rev=0,cv=0,from=0;const dd=S.crim.dr;
  for(const k of a.dr){const rk=base*(DMIX42[k]||1)/a.dr.length;rev+=rk;let f=0;
    const rs=a.res&&a.res[k]||0;if(a.src42==='voorraad'&&rk>0&&(rs||(dd&&dd.inv&&dd.inv[k]>0))){const q=(a.resq&&a.resq[k])||(dd&&dd.q&&dd.q[k])||60;const up=dPrice(k)*(.5+q/200);const need=Math.max(1,Math.ceil(rk/up));
      let t=Math.min(rs,need);if(a.res)a.res[k]=rs-t;if(t<need&&dd&&dd.inv&&dd.inv[k]>0){const t2=Math.min(dd.inv[k],need-t);dd.inv[k]-=t2;t+=t2;if(!dd.inv[k]){delete dd.inv[k];if(dd.q)delete dd.q[k]}}f=t/need}
    cv+=rk*(f*.12+(1-f)*cost);from+=rk*f}
  if(a.res){const D_=D27();for(const k in a.res)if(a.res[k]>0){D_.inv[k]=(D_.inv[k]||0)+a.res[k];D_.q[k]=Math.max(D_.q[k]||0,(a.resq&&a.resq[k])||60)}delete a.res;delete a.resq}
  a.fv=rev?Math.round(from/rev*100):0;if(from>0)S.crim.heat=clamp((S.crim.heat||0)+Math.min(5,Math.round(from/cpiK(100000))+1));
  let om=rev;
  if(a.bg){if(a.gr<40&&chance(.4))a.bg--;om+=a.bg*ri(6,16)*1000*(AZAAK42[a.k]||1)*(S.cpi||1)*run}
  if(a.gk&&!(a.gk.dicht>=year()))om+=ri(60,120)*1000*(AZAAK42[a.k]||1)*(S.cpi||1)*run;
  const vast=typeof vast43==='function'?vast43(a,lead,om):0;
  let g=Math.round(om-cv-vast);a.om=Math.round(om);a.ink=Math.round(cv);a.vast=Math.round(vast);a.lon=0;a.verl=0;
  a.inc=g;
  a.pol=clamp(Math.round(a.pol+D*1.2*Math.min(1,125/Math.max(1,cap42(a)))+(a.dr.some(k=>k==='coke'||k==='heroine')?2:0)+(a.pr===0?2:0)+(a.gk?2:0)-7-(hasNet('politie')?5:0)-(a.omk>=year()-1?12:0)),5,95);
  a.gr=clamp(Math.round(a.gr+(lead?4:a.k==='wijk'?(a.gr>40?-3:0):-5)+sp*4-(rv?rv.str/12:0)+(a.kl>cap*.8&&cap?2:0)),0,100);
  if(rv&&a.k!=='wijk')rv.str=clamp(rv.str+ri(-1,4),10,95);
  if(!rv&&a.k!=='wijk'&&chance(.12))a.rv=newRv42(a.k==='land');
  if(!rv&&a.k==='wijk'&&chance(.15)){const G=S.crim.g29;const r=G&&(G.rv.find(r=>r.war)||pick(G.rv));if(r)a.rvId=r.id}
  return g}

const useStock42=()=>!!(S.crim&&S.crim.org41&&AR42().some(a=>a.src42==='voorraad'));
// ---------- 42.4 de jaarhaak ----------
F8.year.unshift(()=>{try{if(S.alive&&S.crim&&S.crim.org41)syncAr42()}catch(e){}});
// gebieden die uit jouw voorraad halen, zijn eerst aan de beurt; daarna verkoopt je eigen hoek de rest (drugs27)
F8.year.unshift(()=>{try{if(!S.alive||!S.crim||!S.crim.org41||!S.crim.dr)return;const dd=S.crim.dr;if(!dd.inv)return;const run=inJail()?.75:1;
  for(const a of AR42()){if(a.src42!=='voorraad'||a.stil>=year()||!Array.isArray(a.dr)||!a.dr.length)continue;const base=a.kl*2000*PMUL42[a.pr]*(S.cpi||1)*run;a.res={};a.resq={};
    for(const k of a.dr){if(!(dd.inv[k]>0))continue;const rk=base*(DMIX42[k]||1)/a.dr.length;const q=(dd.q&&dd.q[k])||60;const t=Math.min(dd.inv[k],Math.ceil(rk/(dPrice(k)*(.5+q/200))));if(t<=0)continue;a.res[k]=t;a.resq[k]=q;dd.inv[k]-=t;if(!dd.inv[k]){delete dd.inv[k];if(dd.q)delete dd.q[k]}}}}catch(e){}});
F8.year.push(()=>{if(!S.alive||!S.crim||!S.crim.org41)return;const o=ORG();mig42();const jl=inJail();let LD=LD42();
  let tot=0;const lost=[];for(const a of AR42()){tot+=yr42(a,jl,LD);if(a.gr<=0&&!jl)lost.push(a)}
  if(tot>0)dirtyIn(tot,1);else if(tot<0){if(canPay(-tot))payDirty(-tot);else{for(const a of AR42())a.gr=clamp(a.gr-10);L(`Je gebieden kosten meer dan ze opleveren, en je kunt het niet betalen. Je greep zakt overal.`,'bad')}}
  const pay=LD.filter(e=>e.k!=='fam'&&!vast42(e)).reduce((s,e)=>s+salE42(e),0);
  if(pay){if(canPay(pay)){payDirty(pay);for(const e of LD)if(e.k!=='fam')loyAdd42(e,2)}
    else{for(const e of LD)if(e.k!=='fam'&&e.m.sal)loyAdd42(e,-15);const gone=LD.filter(e=>e.k!=='fam'&&e.m.sal&&loy42(e)<25&&chance(.5));for(const e of gone)rm42(e);
      L(`Je kon de lonen van je mensen niet betalen.${gone.length?` ${gone.length} ${gone.length===1?'lid vertrekt':'leden vertrekken'}.`:' De stemming is slecht.'}`,'bad')}}
  o.ar42=tot;o.sal42=pay;const A_=AR42();const sm=k=>Math.round(A_.reduce((s,a)=>s+(a[k]||0),0));o.rk43={om:sm('om'),ink:sm('ink'),vast:sm('vast'),lon:sm('lon'),verl:sm('verl'),net:tot};o.om=(o.om||0)+o.rk43.om;o.kl42=klTot42();
  if(tot||pay)L(`🗺️ ${name41()}: je gebieden draaiden ${fmt(o.rk43.om)} omzet en hielden ${fmt(tot)} over${pay?`; de lonen van je leden kostten ${fmt(pay)}`:''}.`,'sys');
  const bk=LD.filter(e=>e.k!=='fam'&&rol42(e)==='boekhouder'&&!vast42(e)).length;if(bk&&S.crim.ww)S.crim.ww.v=Math.max(0,(S.crim.ww.v||0)-bk*ri(3,7));
  const nd=AR42().reduce((s,a)=>s+dl42(a,LD).length,0);if(nd)S.crim.heat=clamp((S.crim.heat||0)+Math.min(10,Math.round(nd/3)));
  for(const a of lost)lose42(a);
  if(jl||Q.some(q=>/^a42_/.test(q.id)))return;LD=LD42();
  const A=AR42().filter(a=>!(a.stil>=year()));
  const hot=A.filter(a=>a.pol>55&&dl42(a,LD).length);if(hot.length&&chance(.35)){Q.push({id:'a42_inval',c:{a:pick(hot).id}});return}
  const rvA=A.filter(a=>{const r=rv42(a);return r&&r.str>a.gr*.8&&!(a.tr>=year())});if(rvA.length&&chance(.25)){Q.push({id:'a42_rivaal',c:{a:pick(rvA).id}});return}
  const lts=LD.filter(e=>e.k!=='fam'&&rol42(e)==='lt'&&loy42(e)<40&&AR42().some(a=>a.lt===e.p.id));if(lts.length&&chance(.3)){Q.push({id:'a42_lt',c:{id:pick(lts).p.id}});return}
  const kA=A.filter(a=>dl42(a,LD).length||a.lt);if(kA.length&&chance(.1))Q.push({id:'a42_kans',c:{a:pick(kA).id}})});

E('a42_inval',{sys:1,need:c=>!inJail()&&!!ar42(c.a),t:'Inval in je gebied',x:c=>{const a=ar42(c.a);return `De politie houdt een grote actie in ${a.n}. Je dealers worden van de straat geplukt en er hangen ineens camera's op elke hoek.`},ch:[
 ['🙋 Eén dealer neemt het op zich',c=>{const a=ar42(c.a);const e=pick(dl42(a));if(!e)return 'Er is niemand meer om op te pakken. De politie vertrekt weer.';jail42(e,ri(12,36));a.kl=Math.round(a.kl*.85);a.pol=clamp(a.pol-25);
   if(loy42(e)<35&&chance(.45)){const v=dosAdd('informant','een dealer praat');return `${e.p.first} wordt opgepakt. In het verhoor valt jouw naam. Je dossier groeit: +${v}%.`}return `${e.p.first} wordt opgepakt en houdt zijn mond. De rest kan door.`}],
 ['🧑‍⚖️ Advocaten regelen',c=>{const a=ar42(c.a);const k=cpiK(25000);if(!canPay(k)){a.kl=Math.round(a.kl*.6);return 'Je hebt het geld niet. Je dealers moeten het zelf uitzoeken, en je klanten zoeken een ander.'}payDirty(k);a.kl=Math.round(a.kl*.8);a.pol=clamp(a.pol-15);for(const e of dl42(a))loyAdd42(e,8);return `Binnen twee dagen staat iedereen weer buiten. Je mensen weten dat je voor ze zorgt. Kosten: ${fmt(k)}.`}],
 ['⏸️ Een jaar stilleggen',c=>{const a=ar42(c.a);a.stil=year()+1;a.kl=Math.round(a.kl*.5);a.pol=clamp(a.pol-35);return `Je haalt iedereen uit ${a.n}. Een jaar lang verkoopt niemand van jou daar iets. De helft van je klanten zoekt een ander.`}]]});
E('a42_rivaal',{sys:1,need:c=>!inJail()&&!!ar42(c.a)&&!!rv42(ar42(c.a)),t:'Je rivaal slaat toe',x:c=>{const a=ar42(c.a),r=rv42(a);return `${r.em} ${r.n} wil ${a.n}. Hun mensen staan op jouw hoeken, en ${r.ldr} laat weten dat jouw dealers daar niet meer welkom zijn.`},ch:[
 ['⚔️ Terugslaan',c=>({go:()=>{const a=ar42(c.a),r=rv42(a);fightFlow({foe:{first:r.ldr,sk:clamp(r.str+ri(-5,10)),hp:ri(80,100)},title:`Strijd om ${a.n}`,cat:name41(),next:processQ,kill:()=>{S.crim.heat=clamp((S.crim.heat||0)+25);r.ldr=pick(LDR29)},end:res=>{
   if(res==='win'){r.str=Math.max(10,r.str-15);a.gr=clamp(a.gr+15);repAdd(4);return `Jullie jagen ${r.n} terug. ${a.n} blijft van jou.`}a.gr=clamp(a.gr-20);a.kl=Math.round(a.kl*.7);return `${r.ldr} wint. Je verliest klanten en greep in ${a.n}.`}})}})],
 ['💶 Rust kopen',c=>{const a=ar42(c.a),r=rv42(a);const k=Math.round(r.str*700*(S.cpi||1));if(!canPay(k)){a.gr=clamp(a.gr-15);return 'Je hebt het geld niet. Ze nemen een paar hoeken in.'}payDirty(k);a.tr=year()+3;return `${r.ldr} telt ${fmt(k)} en knikt. Drie jaar lang houden ze zich koest in ${a.n}.`}],
 ['🏳️ Het gebied opgeven',c=>{const a=ar42(c.a);lose42(a);return `Je trekt je mensen terug uit ${a.n}.`}]]});
E('a42_lt',{sys:1,need:c=>!inJail()&&!!ld42(c.id),t:'Je luitenant wil meer',x:c=>{const e=ld42(c.id),a=AR42().find(x=>x.lt===c.id);return `${e.p.first} leidt ${a?a.n:'een gebied'} voor je en vindt dat hij te weinig krijgt. "Ik doe al het werk. Jij vangt het geld."`},ch:[
 ['💶 Opslag geven',c=>{const e=ld42(c.id);e.m.sal=Math.round(Math.max(e.m.sal||0,cpiK(20000))*1.5);loyAdd42(e,25);return `${e.p.first} krijgt voortaan ${fmt(salE42(e))} per jaar. "Zo hoort het, baas."`}],
 ['🙅 Nee zeggen',c=>{const e=ld42(c.id),a=AR42().find(x=>x.lt===c.id);if(a&&chance(.5)){rm42(e);a.lt=null;a.gr=clamp(a.gr-30);if(a.k==='wijk'){const G=S.crim.g29;if(G){const r={id:Math.max(0,...G.rv.map(x=>x.id))+1,n:`De mensen van ${e.p.first}`,em:'🐍',ldr:e.p.first,str:40,war:1,truce:0};G.rv.push(r);a.rvId=r.id}}else a.rv={n:`De mensen van ${e.p.first}`,em:'🐍',ldr:e.p.first,str:40};return `${e.p.first} stapt op, en neemt de helft van je mensen in ${a.n} mee. Hij is nu je rivaal.`}loyAdd42(e,-10);return `${e.p.first} bromt iets, maar blijft.`}],
 ['💀 Met hem afrekenen (spelregel)',c=>{const e=ld42(c.id),a=AR42().find(x=>x.lt===c.id);rm42(e);kill39(e.p,`je luitenant ${e.p.first}`);if(a){a.lt=null;a.gr=clamp(a.gr-10)}for(const x of LD42())loyAdd42(x,x.k==='fam'?-5:4);return 'De rest van je mensen heeft de boodschap begrepen.'},()=>typeof kill39==='function']]});
E('a42_kans',{sys:1,need:c=>!inJail()&&!!ar42(c.a),t:'Een dealer wil overstappen',x:c=>{const a=ar42(c.a);return `Een dealer die nu nog voor een ander werkt in ${a.n} wil bij jou. Hij neemt zijn vaste klanten mee.`},ch:[
 ['🤝 Aannemen',c=>{const a=ar42(c.a);if(LD42().length>=CAP42[lvl41()])return 'Je organisatie is vol. Je moet hem wegsturen.';const p=newMem42('straat','dealer',a.id);a.kl+=ri(8,15);const r=rv42(a);if(r)r.str=Math.max(10,r.str-5);return `${p.first} werkt nu voor jou in ${a.n}, met zijn klanten.`}],
 ['🙅 Wegsturen',()=>'Je vertrouwt het niet. Hij gaat terug naar zijn oude baas.']]});
EVMETA.a42_inval=['Je organisatie','🚨'];EVMETA.a42_rivaal=['Je organisatie','⚔️'];EVMETA.a42_lt=['Je organisatie','⭐'];EVMETA.a42_kans=['Je organisatie','🤝'];

// ---------- 42.2 aannemen ----------
function hire42(src){if(inJail()){toast('Niet vanuit de cel');return}const LD=LD42();if(LD.length>=CAP42[lvl41()]){toast(`Je organisatie is vol (${CAP42[lvl41()]}). Klim op de ladder voor meer plek.`);return}
  
  if(src==='familie'){openSheet('De familiezaak',sheetFam39,true);return}
  if(src==='celmaat'){const ids=new Set(LD.map(e=>e.p.id));const pool=S.rel.filter(p=>p.alive!==false&&p.ex34&&!ids.has(p.id)&&!(p.jail&&p.jail.until>S.m));
    if(!pool.length){toast('Je hebt geen oude celmaten buiten');return}
    modal({title:'Oude celmaten',em:'⛓️',cat:name41(),text:'Hard, trouw aan wie hen helpt, en bekend bij de politie.',choices:opts(pool.slice(0,8).map(p=>({t:nm42(p),ic:faceOf(p),s:`${p.exw34?'zat vast voor '+p.exw34:'zat samen met jou vast'} · kracht ${crewSk(p).kracht}%`,on:()=>{closeModal();pickRole42(r=>doAct('Aannemen',()=>{S.acts.h42=(S.acts.h42||0)+1;const o=ORG();o.ext=o.ext||{};o.ext[p.id]={r,ar:null,loy:70,sal:Math.round(R42[r][3]*1000*(S.cpi||1)),src:'celmaat',y:year()};p.rel=clamp((p.rel||50)+10);return `${p.first} komt erbij als ${R42[r][1].toLowerCase()}. "Jij hebt mij binnen geholpen. Nu help ik jou."`},true,R42[r][0]),'celmaat')}})))});return}
  pickRole42(r=>{const k=src==='prof'?cpiK(10000):0;if(k&&!canPay(k)){toast('Je hebt het geld niet');return}
    if(r==='loper'){const d=S.crim.dr;doAct('Aannemen',()=>{S.acts.h42=(S.acts.h42||0)+1;d.run=(d.run||0)+1;syncRun42();const e=LD42().filter(x=>x.k==='eigen'&&rol42(x)==='loper').pop();return `${e?e.p.first:'Een jongen uit de buurt'} gaat voor je lopen. Hij is jong en wil snel geld.`},true,'🏃');return}
    doAct('Aannemen',()=>{S.acts.h42=(S.acts.h42||0)+1;if(k)payDirty(k);const p=newMem42(src,r);return src==='prof'?`${nm42(p)} komt erbij als ${R42[r][1].toLowerCase()}. Duur, maar goed in zijn vak: ${fmt(p.o42.sal)} per jaar.`:`${nm42(p)} uit de buurt komt erbij als ${R42[r][1].toLowerCase()}. Onervaren, maar gretig.`},true,R42[r][0])},src)}
function pickRole42(then,src){const d=S.crim.dr;const rs=Object.keys(R42).filter(r=>r!=='lt'&&!(src==='straat'&&['kraker','hacker','boekhouder','smokkelaar'].includes(r))&&!(src==='celmaat'&&r==='loper'));
  modal({title:'Welke rol?',em:'🎭',cat:name41(),text:src==='prof'?'Profs kosten eenmalig '+fmt(cpiK(10000))+' en hun loon is hoger.':'',choices:opts(rs.map(r=>{const R=R42[r];const sal=Math.round(R[3]*1000*(src==='prof'?1.8:1)*(S.cpi||1));const lock=r==='loper'&&(!d||!d.on||(d.run||0)>=5);
    return {t:`${R[0]} ${R[1]}`,s:lock?(!d||!d.on?'Eerst een eigen straathandel':'Je hebt al 5 lopers'):`${R[2]} · ${fmt(sal)} per jaar`,dis:lock,on:()=>{closeModal();then(r)}}}))})}

// ---------- een lid ----------
function memMenu42(e){const p=e.p,r=rol42(e),a=e.m.ar&&ar42(e.m.ar),cw=CW(),inCw=cw&&cwOf(p.id);const lead=AR42().find(x=>x.lt===p.id);
  if(e.k==='fam'){modal({title:nm42(p),em:faceOf(p),cat:name41(),text:`${R42[r][0]} ${R42[r][1]} · familie · trouw ${loy42(e)}%${a?' · '+a.n:''}${lead?' · leidt '+lead.n:''}`,choices:opts([
      ...(r==='boekhouder'&&!vast42(e)?[{t:'🧼 Geld laten witwassen',s:`Nog ${fmt(bkLeft42(e))} dit jaar · ${bkTxt42(e)}`,dis:inJail(),on:()=>{closeModal();wash42(e)}},{t:`🔁 Elk jaar automatisch: ${e.m.auto?'aan':'uit'}`,s:e.m.auto?'Tik om uit te zetten':'Ze wast elk jaar vanzelf het maximum',on:()=>{closeModal();autoSet42(e,!e.m.auto)}}]:[]),
      {t:'👪 Rol in de familiezaak',s:'Een andere taak, of stoppen',on:()=>{closeModal();memMenu39(p)}},
      {t:'🗺️ Naar een gebied sturen',s:a?`Nu: ${a.n}`:'Nog geen gebied',dis:!['dealer','spierballen'].includes(r)||!AR42().length,on:()=>{closeModal();areaMenu42(e)}}])});return}
  const raise=Math.round(Math.max(e.m.sal||0,cpiK(8000))*.25);const sk=SK42[r]||defR42(p)&&SK42[defR42(p)];
  const ch=[...(r==='boekhouder'&&!vast42(e)?[{t:'🧼 Geld laten witwassen',s:`Nog ${fmt(bkLeft42(e))} dit jaar · ${bkTxt42(e)}`,dis:inJail(),on:()=>{closeModal();wash42(e)}},{t:`🔁 Elk jaar automatisch: ${e.m.auto?'aan':'uit'}`,s:e.m.auto?'Tik om uit te zetten':'Hij wast elk jaar vanzelf het maximum',on:()=>{closeModal();autoSet42(e,!e.m.auto)}}]:[]),
    {t:'🎭 Een andere rol',s:R42[r][2],on:()=>{closeModal();roleMenu42(e)}},
    {t:'🗺️ Naar een gebied sturen',s:a?`Nu: ${a.n}`:r==='dealer'?'⚠️ Nog geen gebied: hij verdient niets':'Nog geen gebied',dis:!['dealer','spierballen'].includes(r)||!AR42().length,on:()=>{closeModal();areaMenu42(e)}},
    {t:'💶 Opslag geven',s:`${fmt(raise)} per jaar erbij · trouw omhoog`,on:()=>{closeModal();e.m.sal=(e.m.sal||0)+raise;loyAdd42(e,15);toast(`${p.first} verdient nu ${fmt(salE42(e))}`);refreshSheet()}},
    {t:'🦅 In je vaste crew',s:!cw?'Je hebt nog geen vaste crew':inCw?'Zit al in je crew':cw.mem.length>=CWMAX?'Je crew is vol':`Als ${rolN(sk).toLowerCase()}`,dis:!cw||!!inCw||cw.mem.length>=CWMAX||vast42(e),on:()=>{closeModal();cwAdd({p,src:e.k==='eigen'?'bende':'vriend'},sk);toast(`${p.first} zit nu in ${cw.n}`);refreshSheet()}}];
  if(e.k==='eigen'&&S.crim.org&&S.crim.org.type==='bende')ch.push({t:'👑 Aanwijzen als opvolger',s:S.crim.org.succ===p.id?'Is al je opvolger':'Neemt het over als jij lang vastzit',dis:S.crim.org.succ===p.id,on:()=>{closeModal();S.crim.org.succ=p.id;g29p(p).rk=Math.max(1,g29p(p).rk);loyAdd42(e,8);toast(`${p.first} is je opvolger`);refreshSheet()}});
  ch.push({t:'🚪 Ontslaan',s:'Wie weinig trouw is, kan gaan praten',on:()=>{closeModal();doAct('Ontslaan',()=>{const leak=loy42(e)<40&&chance(.4);rm42(e);if(leak){const v=dosAdd('informant','een ontslagen lid praat');return `${p.first} vertrekt. Een paar weken later hoor je dat hij met de recherche praat. Je dossier groeit: +${v}%.`}return `${p.first} pakt zijn spullen en vertrekt.`},true,'🚪')}});
  if(typeof kill39==='function')ch.push({t:'💀 Laten verdwijnen (spelregel)',s:'Hij weet te veel',on:()=>{closeModal();doAct('Afrekenen',()=>{rm42(e);kill39(p,p.first);for(const x of LD42())loyAdd42(x,-3);return `${p.first} komt niet meer opdagen. Je mensen vragen niet waarom.`},true,'💀')}});
  if(typeof memExtra46==='function')ch.splice(1,0,...memExtra46(e));
  modal({title:nm42(p),em:faceOf(p),cat:name41(),text:`${R42[r][0]} ${R42[r][1]} · ${SRC42[e.m.src]||'lid'} · trouw ${loy42(e)}% · ${e.m.sal?fmt(salE42(e))+' per jaar':'deelt in de buit'}${lead?' · leidt '+lead.n:a?' · '+a.n:''}${vast42(e)?' · 🔒 zit vast':''}`,choices:opts(ch)})}
function roleMenu42(e){const d=S.crim.dr,cur=rol42(e);modal({title:`Welke rol krijgt ${e.p.first}?`,em:'🎭',cat:name41(),text:'',choices:opts(Object.keys(R42).filter(r=>r!==cur).map(r=>{const lock=r==='loper'&&(e.k!=='eigen'||!d||!d.on||(d.run||0)>=5);
  return {t:`${R42[r][0]} ${R42[r][1]}`,s:lock?'Alleen je eigen mensen, met een straathandel en minder dan 5 lopers':r==='lt'?'Kies daarna welk gebied hij leidt':R42[r][2],dis:lock,on:()=>{closeModal();setRole42(e,r);if(r==='lt'&&AR42().length)leadMenu42(e);else{toast(`${e.p.first} is nu ${R42[r][1].toLowerCase()}`);refreshSheet()}}}}))})}
function setRole42(e,r){const old=rol42(e);if(old===r)return;e.m.r=r;
  if(e.k==='eigen'&&S.crim.dr){if(r==='loper')S.crim.dr.run=(S.crim.dr.run||0)+1;else if(old==='loper')S.crim.dr.run=Math.max(0,(S.crim.dr.run||0)-1)}
  if(r==='lt'&&e.k==='eigen')g29p(e.p).rk=Math.max(1,g29p(e.p).rk);
  if(old==='lt')for(const a of AR42())if(a.lt===e.p.id)a.lt=null;
  if(!['dealer','spierballen','lt'].includes(r))e.m.ar=null;
  if(e.m.sal)e.m.sal=Math.max(e.m.sal,Math.round(R42[r][3]*1000*(S.cpi||1)))}
function areaMenu42(e){const A=AR42();modal({title:`Waar gaat ${e.p.first} heen?`,em:'🗺️',cat:name41(),text:'',choices:opts(A.map(a=>({t:`${a.em} ${a.n}`,s:`${dl42(a).length} dealers · ${a.kl} klanten${lt42(a)?' · ⭐ '+lt42(a).p.first:''}`,dis:e.m.ar===a.id,on:()=>{closeModal();e.m.ar=a.id;toast(`${e.p.first} gaat naar ${a.n}`);refreshSheet()}})).concat(e.m.ar?[{t:'Geen gebied',s:'Wacht op een nieuwe plek',on:()=>{closeModal();e.m.ar=null;refreshSheet()}}]:[]))})}
function leadMenu42(e){modal({title:`Welk gebied leidt ${e.p.first}?`,em:'⭐',cat:name41(),text:'',choices:opts(AR42().map(a=>{const l=lt42(a);return {t:`${a.em} ${a.n}`,s:l?`Nu: ${l.p.first}`:'Geen luitenant',on:()=>{closeModal();for(const x of AR42())if(x.lt===e.p.id)x.lt=null;if(a.lt&&a.lt!==e.p.id){const o=ld42(a.lt);if(o)loyAdd42(o,-15)}a.lt=e.p.id;e.m.ar=a.id;toast(`${e.p.first} leidt nu ${a.n}`);refreshSheet()}}}))})}
function pickLt42(a,then){const LD=LD42().filter(e=>!vast42(e)&&!AR42().some(x=>x!==a&&x.lt===e.p.id)&&e.p.id!==a.lt).sort((x,y)=>loy42(y)-loy42(x));
  if(!LD.length){toast('Je hebt niemand vrij. Neem eerst iemand aan.');return}
  modal({title:'Wie leidt het?',em:'⭐',cat:a.n||name41(),text:'Een luitenant houdt het gebied draaiende, ook als jij vastzit. Kies iemand die je vertrouwt.',choices:opts(LD.slice(0,10).map(e=>({t:nm42(e.p),ic:faceOf(e.p),s:`${R42[rol42(e)][0]} ${R42[rol42(e)][1].toLowerCase()} · trouw ${loy42(e)}%`,on:()=>{closeModal();if(e.k!=='fam')setRole42(e,'lt');then(e)}})))})}

// ---------- 42.5 schermen ----------
function stat42(ic,t,v){return `<div class="stat"><span>${ic} ${t}</span><span></span><span class="v">${v}</span></div>`}
// het overzicht
sheetOrg41=function(el){const o=ORG(),l=o.lvl,E_=S.crim.emp40,y=(E_&&E_.y)||{},d=S.crim.dr||{};mig42();const LD=LD42(),A=AR42();
  const avg=LD.length?Math.round(LD.reduce((s,e)=>s+loy42(e),0)/LD.length):0;
  card(el,`<h3>${o.em} ${he(name41())}</h3><span class="muted">${LAD41[l][1]} ${LAD41[l][0]} · trede ${l+1} van 5 · sinds ${o.y0} · vorig jaar ${fmt(o.om||0)} zwart geld</span>${stat42('👥','Leden',LD.length?`${LD.length} · trouw ${avg}%`:'nog niemand')}${stat42('🗺️','Gebieden',A.length+(d.on?1:0))}${stat42('💊','Klanten',klTot42())}`);
  {const s=sec(el,`Jouw trede · ${l+1} van 5`);const nx=LAD41[l+1];const rq=nx?req41(nx[3]):[];const k=rq.filter(x=>x.ok).length;
    row(s,{ic:LAD41[l][1],t:LAD41[l][0],role:`trede ${l+1}`,bar:{l:nx?`Naar ${nx[0]}: ${k} van ${rq.length}${k===rq.length?' · nog de klus '+nx[3].k:''}`:'De top bereikt',v:nx?Math.round(k/Math.max(1,rq.length)*100):100,c:nx&&k===rq.length?'var(--good)':'var(--brand)'},dots:true,on:()=>openSheet('De ladder',sheetLadder41,true)})}
  if(typeof rekening43==='function'&&o.rk43)rekening43(el,o,y);else{const s=sec(el,'Waar het geld vandaan komt');const P_=[['💊','Straat',o.st||0],['🗺️','Gebieden',o.ar42||0],['🚢','Smokkel',y.rt||0],['🎰','Gokhallen',y.gk||0],['🛡️','Bescherming',y.bg||0]].filter(x=>x[2]);
    card(s,(P_.length?P_.map(x=>stat42(x[0],x[1],fmt(x[2]))).join(''):'<span class="muted">Nog niets verdiend. Begin met dealen of neem mensen aan.</span>')+(o.sal42?stat42('💸','Lonen','−'+fmt(o.sal42)):'')+(S.crim.ww?`<span class="muted">Verdenking witwassen ${Math.round(S.crim.ww.v||0)}%</span>`:''))}
  {const s=sec(el,'Je organisatie');const wk=A.filter(a=>a.k==='wijk'),st=A.filter(a=>a.k==='stad'),ld=A.filter(a=>a.k==='land');const lts=LD.filter(e=>rol42(e)==='lt').length,vac=LD.filter(e=>rol42(e)==='dealer'&&!e.m.ar).length;
    row(s,{ic:'🗺️',t:'Gebieden',s:[d.on?'je eigen hoek':'',wk.length?`${wk.length} ${wk.length===1?'wijk':'wijken'} in ${S.p.city}`:'',st.map(a=>a.n).join(', '),ld.map(a=>a.n).join(', ')].filter(Boolean).join(' · ')||'Wijken, steden en landen',on:()=>openSheet('Gebieden',sheetAreas42,true)});
    row(s,{ic:'👥',t:'Leden',s:LD.length?`${LD.length} mensen${lts?` · ${lts} ${lts===1?'luitenant':'luitenants'}`:''}${vac?` · ⚠️ ${vac} zonder gebied`:''}`:'Mensen aannemen voor je straathandel en je gebieden',on:()=>openSheet('Leden',sheetMen41,true)});
    const sm=LD.filter(e=>rol42(e)==='smokkelaar').length;const E2=S.crim.emp40||{rt:[],gk:[],bg:[]};
    row(s,{ic:'🚢',t:'Inkoop en smokkel',s:[typeof invVal==='function'&&invVal()?`voorraad ${fmt(invVal())}`:'',l<3?'🔒 routes vanaf trede 4':`${E2.rt.length} ${E2.rt.length===1?'route':'routes'}`,sm?`${sm} ${sm===1?'smokkelaar':'smokkelaars'}`:''].filter(Boolean).join(' · '),on:()=>openSheet('Inkoop en smokkel',sheetBuy42,true)});
    const gk=E2.gk.length+A.filter(a=>a.gk).length,bg=E2.bg.filter(z=>z.st==='betaalt').length+A.reduce((s,a)=>s+(a.bg||0),0);
    row(s,{ic:'🎰',t:'Gokhallen en bescherming',s:l<2?'🔒 Open vanaf trede 3: Groothandelaar':`${gk} ${gk===1?'gokhal':'gokhallen'} · ${bg} ${bg===1?'zaak betaalt':'zaken betalen'}`,on:()=>openSheet('Gokhallen en bescherming',sheetGok42,true)});
    const cw=CW();row(s,{ic:(cw&&cw.em)||'🦅',t:cw?cw.n:'Vaste crew',s:cw?`${cw.mem.length} ${cw.mem.length===1?'lid':'leden'} voor overvallen`:'Kies je ploeg voor overvallen uit je leden',on:()=>openSheet(cw?cw.n:'Vaste crew',sheetCrew,true)})}
  {const s=sec(el,'Meer');
    row(s,{ic:'👪',t:'De familiezaak',s:famIn39().length?`${famIn39().length} familieleden doen mee`:'Partner, kinderen (vanaf 16), broers en zussen',on:()=>openSheet('De familiezaak',sheetFam39,true)});
    row(s,{ic:'💼',t:'Je netwerk',s:`${NET38().filter(x=>!x.out).length} mensen op je loonlijst`,on:()=>openSheet('Je netwerk',sheetNet38,true)});
    row(s,{ic:'🎯',t:'Je vijanden',s:'De rechercheur en je rivaal',on:()=>openSheet('Je vijanden',sheetNm37,true)});
    row(s,{ic:'🧼',t:'Witwassen',s:`${fmt(S.crim.dirty||0)} zwart geld`,on:()=>openSheet('Witwassen',sheetLaunder,true)});
    row(s,{ic:'✏️',t:'Naam en embleem',s:`${o.em} ${name41()}`,on:()=>askName41(()=>refreshSheet())})}};

// de leden
let F42='all';
sheetMen41=function(el){mig42();const LD=LD42(),l=lvl41();const pay=LD.filter(e=>e.k!=='fam').reduce((s,e)=>s+salE42(e),0);const avg=LD.length?Math.round(LD.reduce((s,e)=>s+loy42(e),0)/LD.length):0;
  card(el,`<h3>👥 Leden · ${LD.length}</h3><span class="muted">${pay?`Lonen ${fmt(pay)} per jaar`:'Nog geen lonen'}${LD.length?` · trouw ${avg}%`:''} · ${isFinite(CAP42[l])?`plek voor ${CAP42[l]} mensen op deze trede`:'geen limiet aan je leden'}</span>`);
  const cnt={};for(const e of LD){const r=rol42(e);cnt[r]=(cnt[r]||0)+1}if(F42!=='all'&&!cnt[F42])F42='all';
  if(LD.length){const box=document.createElement('div');box.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px';
    for(const [k,t] of [['all',`Iedereen ${LD.length}`]].concat(Object.keys(R42).filter(r=>cnt[r]).map(r=>[r,`${R42[r][0]} ${cnt[r]}`]))){const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',F42===k?'true':'false');
      b.style.cssText=`min-height:36px;padding:6px 12px;border-radius:18px;border:1px solid ${F42===k?'#2b9cf2':'#dbe6f1'};background:${F42===k?'#2b9cf2':'#fff'};color:${F42===k?'#fff':'#1f2a3c'};font-weight:800;font-family:inherit;font-size:14px`;b.onclick=()=>{F42=k;refreshSheet()};box.appendChild(b)}el.appendChild(box)}
  const ord=Object.keys(R42);const L_=LD.filter(e=>F42==='all'||rol42(e)===F42).sort((a,b)=>(rol42(a)==='lt'?-1:0)-(rol42(b)==='lt'?-1:0)||ord.indexOf(rol42(a))-ord.indexOf(rol42(b))||loy42(b)-loy42(a));
  {const s=sec(el,LD.length?'':'Nog niemand');if(!LD.length)empty(s,'Neem hieronder mensen aan: dealers voor je gebieden, lopers voor je straathandel, spierballen tegen je rivalen.');
    for(const e of (ALL42?L_:L_.slice(0,40))){const r=rol42(e),a=e.m.ar&&ar42(e.m.ar),lead=AR42().find(x=>x.lt===e.p.id),cw=CW()&&cwOf(e.p.id),lo=loy42(e);
      const bits=[lead?`leidt ${lead.n}`:a?a.n:r==='dealer'?'⚠️ nog geen gebied':r==='loper'?'je eigen straathandel':r==='boekhouder'?`kunde ${bkSk42(e)}%${e.m.auto?' · 🔁 wast elk jaar':''}`:'',e.k==='fam'?'👪 familie':SRC42[e.m.src]||'',cw?'🦅 crew':'',vast42(e)?'🔒 zit vast':'',lo<30?`⚠️ trouw ${lo}%`:`trouw ${lo}%`].filter(Boolean);
      row(s,{ic:faceOf(e.p),t:`${e.p.first} · ${R42[r][0]} ${R42[r][1].toLowerCase()}`,s:bits.join(' · '),r:e.m.sal?fmt(salE42(e)):'',dots:true,on:()=>memMenu42(e)})}
    if(L_.length>40&&!ALL42)row(s,{ic:'👥',t:`Toon alle ${L_.length} leden`,s:`… en nog ${L_.length-40} leden`,on:()=>{ALL42=true;refreshSheet()}})}
  {const s=sec(el,'Mensen aannemen');const full=LD.length>=CAP42[l];const many=false; /* geen jaarlimiet (vraag Thijmen 10 dec) */const why=full?`Vol: klim op de ladder voor meer plek`:many?'Genoeg voor dit jaar':null;
    row(s,{ic:'🧢',t:'Op straat',s:why||'Goedkoop en onervaren: dealers, lopers, spierballen, chauffeurs',dis:!!why||inJail(),dots:true,on:()=>hire42('straat')});
    row(s,{ic:'👪',t:'Familie',s:'Trouw, vanaf 16 jaar',dis:inJail(),on:()=>hire42('familie')});
    const cm=S.rel.filter(p=>p.alive!==false&&p.ex34&&!LD.some(e=>e.p.id===p.id)).length;
    row(s,{ic:'⛓️',t:'Oude celmaten',s:why||(cm?`${cm} ${cm===1?'oude celmaat':'oude celmaten'} buiten · hard, bekend bij de politie`:'Je kent nog niemand van binnen die nu buiten is'),dis:!!why||!cm||inJail(),dots:true,on:()=>hire42('celmaat')});
    row(s,{ic:'💼',t:'Profs',s:why||`Duur, goed in hun vak · ${fmt(cpiK(10000))} om te beginnen`,dis:!!why||inJail(),dots:true,on:()=>hire42('prof')})}
  {const s=sec(el,'');const cw=CW();row(s,{ic:(cw&&cw.em)||'🦅',t:cw?cw.n:'Vaste crew',s:cw?`${cw.mem.length} leden voor overvallen · tik op een lid om hem erbij te zetten`:'Kies je ploeg voor overvallen uit je leden',on:()=>openSheet(cw?cw.n:'Vaste crew',sheetCrew,true)})}};

// de gebieden
function arSub42(a,LD){const l=lt42(a,LD),r=rv42(a),n=dl42(a,LD).length+(a.ldl||0);return [a.k==='land'&&a.ub!=null?UBN43[a.ub].toLowerCase():'',a.src42==='voorraad'?'📦':'',l?`⭐ ${l.p.first}`:a.pn?`🤝 ${a.pn}`:'geen luitenant',a.k==='land'?`${n} ${n===1?'mens':'mensen'}`:`${n} ${n===1?'dealer':'dealers'}`,a.k==='land'?`${fmt(a.om||0)} omzet`:`${a.kl} klanten`,a.stil>=year()?'⏸️ ligt stil':'',a.pol>=60?'👮 veel politie':'',r?`⚔️ ${r.n}`:''].filter(Boolean).join(' · ')}
function sheetAreas42(el){mig42();const A=AR42(),LD=LD42(),d=S.crim.dr||{},l=lvl41();const inc=A.reduce((s,a)=>s+(a.inc||0),0);
  card(el,`<h3>🗺️ Gebieden · ${A.length+(d.on?1:0)}</h3><span class="muted">${klTot42()} klanten · ${fmt(inc)} vorig jaar uit je gebieden</span>`);
  {const s=sec(el,`🏙️ ${S.p.city} · je eigen stad`);
    if(d.on)row(s,{ic:(AREA27[d.area]||['','🧢'])[1],t:AREA27[d.area]?AREA27[d.area][0]:'Je eigen hoek',s:`Jij zelf · ${d.run||0} ${d.run===1?'loper':'lopers'} · ${d.kl||0} klanten`,r:o41St(),on:()=>openSheet('Straathandel',sheetDrugs,true)});
    else row(s,{ic:'🧢',t:'Zelf beginnen met dealen',s:'Je eigen hoek op straat',on:()=>openSheet('Straathandel',sheetDrugs,true)});
    for(const a of A.filter(a=>a.k==='wijk'||(a.k==='stad'&&a.n===S.p.city)))row(s,{ic:a.em,t:a.n,s:arSub42(a,LD),r:a.inc?fmt(a.inc):'',on:()=>openSheet(a.n,el=>sheetAr42(el,a.id),true)});
    const o=S.crim.org;if(!o||o.type==='bende'){const G=G29();for(const w of G.wk.filter(w=>w.own!=='me'))row(s,{ic:w.em,t:w.n,s:`${ownName(w)} · ${(+S.acts.tk29||0)>=8?'dit jaar al 8 wijken geprobeerd':S.acts.tk29?`overnemen · nog ${8-S.acts.tk29} dit jaar`:'overnemen'}`,dis:(+S.acts.tk29||0)>=8||inJail()||ageY()<16,dots:true,on:()=>{ens42();take29(w)}})}
    else empty(s,`Je zit in ${o.name}. Eigen wijken kan pas als je eruit stapt.`)}
  {const s=sec(el,`${flagOf(S.p.country)} Andere steden`);const st=A.filter(a=>a.k==='stad'&&a.n!==S.p.city);for(const a of st)row(s,{ic:a.em,t:a.n,s:arSub42(a,LD),r:a.inc?fmt(a.inc):'',on:()=>openSheet(a.n,el=>sheetAr42(el,a.id),true)});
    const mx=[0,0,2,4,8][l];const free=((COUNTRIES[S.p.country]||{}).cities||[]).filter(c=>c!==S.p.city&&!A.some(a=>a.k==='stad'&&a.n===c));
    if(l<2)row(s,{ic:'🔒',t:'Andere steden',s:'Open vanaf trede 3: Groothandelaar',dis:true});
    else if(st.length>=mx)row(s,{ic:'🔒',t:'Meer steden',s:`Op trede ${l+1} heb je plek voor ${mx}. Klim op de ladder voor meer.`,dis:true});
    else if(free.length)row(s,{ic:'➕',t:'Een nieuwe stad openen',s:S.acts.st42?'Dit jaar al gedaan':`${free.slice(0,3).join(', ')}${free.length>3?' …':''} · een luitenant en dealers nodig`,dis:!!S.acts.st42||inJail(),dots:true,on:()=>newCity42(free)})}
  {const s=sec(el,'🌍 Buitenland');const ld=A.filter(a=>a.k==='land');for(const a of ld)row(s,{ic:a.em,t:a.n,s:arSub42(a,LD),r:a.inc?fmt(a.inc):'',on:()=>openSheet(a.n,el=>sheetAr42(el,a.id),true)});
    if(l<4)row(s,{ic:'🔒',t:'Het buitenland',s:'Open vanaf trede 5: Kartelbaas',dis:true});
    else if(Object.keys(COUNTRIES).some(cc=>cc!==S.p.country&&!ld.some(a=>a.cc===cc)))row(s,{ic:'➕',t:'Een land openen',s:(+S.acts.ab42||0)>=4?'Dit jaar al 4 landen geopend':`${fmt(cpiK(500000))} · een luitenant of een lokale partner${S.acts.ab42?` · nog ${4-S.acts.ab42} dit jaar`:''}`,dis:(+S.acts.ab42||0)>=4||inJail()||!canPay(cpiK(500000)),dots:true,on:newLand42})}}
const o41St=()=>{const o=S.crim.org41;return o&&o.st?fmt(o.st):''};
function newCity42(free){const k=cpiK(40000);modal({title:'Een nieuwe stad',em:'🏙️',cat:name41(),text:`Een eigen plek in een andere stad kost ${fmt(k)}: een pand, wat spullen en een eerste voorraad. Daarna heb je een luitenant nodig die het leidt, en dealers.`,choices:opts(free.slice(0,6).map(c=>({t:c,ic:'🏙️',s:canPay(k)?'Openen':'Te weinig geld',dis:!canPay(k),on:()=>{closeModal();
  const a=mkAr42('stad',c,'🏙️',{cc:S.p.country,rv:newRv42(),pol:30,gr:35,kl:ri(8,15)});pickLt42(a,e=>doAct('Een nieuwe stad',()=>{S.acts.st42=1;payDirty(k);a.lt=e.p.id;e.m.ar=a.id;AR42().push(a);repAdd(6);MS(`Opende ${name41()} in ${c}`,1);return `${e.p.first} vertrekt naar ${c} met een tas geld en een telefoon vol nummers. ${a.rv.em} ${a.rv.n} zit daar al, en heeft je gezien. Stuur er nu dealers heen.`},true,'🏙️'))}})))})}
function newLand42(){const own=S.p.country;const pool=Object.keys(COUNTRIES).filter(cc=>cc!==own&&!AR42().some(a=>a.k==='land'&&a.cc===cc)).sort((a,b)=>COUNTRIES[a].n.localeCompare(COUNTRIES[b].n));const k=cpiK(500000);
  modal({title:'Een land openen',em:'🌍',cat:name41(),text:'Jouw naam opent daar deuren, en maakt vijanden.',choices:opts(pool.map(cc=>({t:COUNTRIES[cc].n,ic:flagOf(cc),s:['BR','MX','ZA','ID','MA','TR'].includes(cc)?'Veel geld, veel geweld':['US','UK','AU','CA','JP'].includes(cc)?'Strenge politie':'Een rustige markt',on:()=>{closeModal();
    const a=mkAr42('land',COUNTRIES[cc].n,flagOf(cc),{cc,rv:newRv42(true),pol:['US','UK','AU','CA','JP'].includes(cc)?45:30,gr:40,dr:['coke'],ub:0,om:0,ldl:0,kl:0});
    const go=(fn,txt)=>doAct('Een nieuw land',()=>{S.acts.ab42=(+S.acts.ab42||0)+1;payDirty(k);fn();AR42().push(a);repAdd(15);MS(`Opende een kartelfiliaal in ${COUNTRIES[cc].n}`,1);return txt},true,flagOf(cc));
    modal({title:`Wie leidt het in ${COUNTRIES[cc].n}?`,em:flagOf(cc),cat:name41(),text:'Iemand van jou is trouw, maar kent er niemand. Een lokale partner kent iedereen, maar houdt een deel en werkt misschien ook voor een ander.',choices:opts([
      {t:'⭐ Iemand van je eigen mensen',s:'Trouw, maar alles moet nog opgebouwd worden',on:()=>{closeModal();pickLt42(a,e=>go(()=>{a.lt=e.p.id;e.m.ar=a.id},`${e.p.first} vliegt naar ${COUNTRIES[cc].n}. Vanaf nu ben je internationaal.`))}},
      {t:'🤝 Een lokale partner',s:'Met zijn eigen dealers en klanten',on:()=>{closeModal();const q=mkPerson('partner',pick(['m','v']),S.m-ri(30,50)*12);go(()=>{a.pn=`${q.first} ${q.last}`;a.ldl=typeof need43==='function'?need43(a,0):ri(6,10);a.gr=55},`${q.first} ${q.last} wordt je partner in ${COUNTRIES[cc].n}, met zijn eigen mensen.`)}}])})}})))})}

// één gebied
function sheetAr42(el,id){mig42();const a=ar42(id);if(!a){empty(el,'Dit gebied is niet meer van jou.');return}const LD=LD42(),l=lt42(a,LD),r=rv42(a),D=dl42(a,LD),SP=sp42(a,LD);
  card(el,`<h3>${a.em} ${he(a.n)}${a.k==='wijk'?' · '+he(S.p.city):a.k==='land'?'':' '}</h3><span class="muted">${a.k==='land'&&a.ub!=null?`${UBN43[a.ub]} · `:''}${fmt(a.om||0)} omzet · ${fmt(a.inc||0)} over vorig jaar · ${a.kl} klanten${a.stil>=year()?' · ligt stil tot '+(a.stil+1):''}</span>${stat42('👮','Politie',`${a.pol<35?'Laag':a.pol<60?'Gemiddeld':'Hoog'} (${a.pol}%)`)}${stat42('⚔️','Rivaal',r?`${r.em} ${he(r.n)} · sterkte ${r.str}${a.tr>=year()?' · rust tot '+a.tr:''}`:'Geen')}${stat42('🏴','Greep',a.gr+'%')}`);
  {const s=sec(el,'Je mensen hier');
    row(s,{ic:l?faceOf(l.p):'⭐',t:l?`${l.p.first} · ⭐ luitenant`:'Geen luitenant',s:l?`Leidt het gebied, ook als jij vastzit · trouw ${loy42(l)}%`:'Zonder luitenant zakt je greep elk jaar',dots:true,on:()=>pickLt42(a,e=>{for(const x of AR42())if(x.lt===e.p.id)x.lt=null;a.lt=e.p.id;e.m.ar=a.id;toast(`${e.p.first} leidt nu ${a.n}`);refreshSheet()})});
    if(a.pn)row(s,{ic:'🤝',t:a.pn,s:`Lokale partner met ${a.ldl||0} eigen dealers`,dis:true});
    if(a.k==='land'&&typeof landRows43==='function')landRows43(s,a);else step42(s,'💊','Dealers',D.length,`Meer dealers, meer klanten (plek voor ${cap42(a)}), maar ook meer kans dat er een wordt opgepakt`,a,'dealer');
    step42(s,'💪','Spierballen',SP.length,'Meer greep, houden je rivaal weg, innen beschermgeld',a,'spierballen')}
  {const s=sec(el,'Wat verkoop je hier?');const box=document.createElement('div');box.className='card';const rep=CR().rep||0,ag=ageY();
    box.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:8px">${Object.keys(DRUG27).map(k=>{const on=a.dr.includes(k),lock=ag<DRUG27[k][6]||rep<(DRUG27[k][7]||0);return `<button data-d="${k}" aria-pressed="${on}" ${lock?'disabled':''} style="min-height:40px;padding:6px 12px;border-radius:20px;border:1px solid ${on?'#2b9cf2':'#dbe6f1'};background:${on?'#2b9cf2':'#fff'};color:${on?'#fff':'#1f2a3c'};font-weight:800;font-family:inherit;font-size:14px;opacity:${lock?.45:1}">${DRUG27[k][1]} ${DRUG27[k][0]}</button>`}).join('')}</div>
      <label for="pr42" style="display:flex;justify-content:space-between;font-weight:800;margin-top:12px"><span>Prijs</span><span id="pr42t">${PTXT42[a.pr]}</span></label><input id="pr42" type="range" min="0" max="2" step="1" value="${a.pr}" style="width:100%;height:32px;accent-color:#2b9cf2"><div class="muted" id="pr42u">${PUIT42[a.pr]}</div>`;
    s.appendChild(box);
    {const vo=a.src42==='voorraad';const d=S.crim.dr||{};const inv=Object.keys(DRUG27).filter(k=>(d.inv||{})[k]>0);const tx=vo?`Eerst uit jouw voorraad, de rest koopt het gebied zelf in${a.fv!=null&&a.y<year()?` · vorig jaar ${a.fv}% uit je voorraad`:''}${inv.length?` · nu op voorraad: ${inv.map(k=>DRUG27[k][1]+' '+(DRUG27[k][2]==='gram'&&d.inv[k]>=1000?(Math.round(d.inv[k]/100)/10).toLocaleString('nl-NL')+' kilo':d.inv[k]+' '+DRUG27[k][2])).join(', ')}`:' · ⚠️ je voorraad is nu leeg'}`:'Het gebied koopt alles zelf in. Geen omkijken, maar minder winst.';
      row(s,{ic:vo?'📦':'🛒',t:vo?'Inkoop: uit jouw voorraad':'Inkoop: zelf inkopen',s:tx,dots:true,on:()=>modal({title:'Waar komt de waar vandaan?',em:'📦',cat:a.n,text:'Uit jouw voorraad betaal je alleen vervoer en versnijden: veel meer winst. Raakt je voorraad op, dan koopt het gebied de rest gewoon zelf in. Een grote voorraad trekt wel meer aandacht van de politie.',choices:opts([
        {t:'🛒 Zelf inkopen',s:`Het gebied koopt alles zelf in (${(((S.crim.emp40&&S.crim.emp40.rt)||[]).some(r=>(r.keep||0)>0)||lvl41()>=2)?35:45}% van de verkoop)`,dis:!vo,on:()=>{closeModal();a.src42='zelf';toast(`${a.n} koopt zelf in`);refreshSheet()}},
        {t:'📦 Uit jouw voorraad',s:'Je smokkelroutes en je eigen inkoop bevoorraden dit gebied eerst',dis:vo,on:()=>{closeModal();a.src42='voorraad';toast(`${a.n} haalt uit jouw voorraad`);refreshSheet()}}])})})}
    box.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const k=b.dataset.d;if(a.dr.includes(k)){if(a.dr.length<2){toast('Je moet iets verkopen');return}a.dr=a.dr.filter(x=>x!==k)}else a.dr.push(k);const on=a.dr.includes(k);b.setAttribute('aria-pressed',on);b.style.background=on?'#2b9cf2':'#fff';b.style.color=on?'#fff':'#1f2a3c';b.style.borderColor=on?'#2b9cf2':'#dbe6f1'});
    const rg=box.querySelector('#pr42');rg.addEventListener('input',()=>{const v=+rg.value;box.querySelector('#pr42t').textContent=PTXT42[v];box.querySelector('#pr42u').textContent=PUIT42[v]});rg.addEventListener('change',()=>{a.pr=+rg.value})}
  {const s=sec(el,'Zaken');const lv=lvl41(),k=cpiK(60000);const col=SP.length||l;
    row(s,{ic:'🛡️',t:'Beschermgeld',s:`${a.bg||0} ${(a.bg||0)===1?'zaak betaalt':'zaken betalen'}${SP.length?` · ${SP[0].p.first} int het`:''}${lv<2?' · 🔒 meer zaken vanaf trede 3':S.acts['bg42'+a.id]?' · dit jaar al langs geweest':a.gr<40?' · eerst meer greep (40%)':!col?' · je hebt spierballen nodig':' · een zaak laten betalen'}`,dis:lv<2||!!S.acts['bg42'+a.id]||a.gr<40||!col||(a.bg||0)>=6||inJail(),dots:true,on:()=>doAct('Beschermgeld',()=>{S.acts['bg42'+a.id]=1;const z=pick(ZAAK40);if(chance(clamp(.45+SP.length*.08+a.gr/400,.2,.9))){a.bg=(a.bg||0)+1;repAdd(2);return `De eigenaar van ${z} kijkt naar je mensen, dan naar zijn ruiten. Hij betaalt.`}const v=dosAdd('getuige','afpersing van een winkelier');return `De eigenaar van ${z} belt de politie. Je dossier groeit: +${v}%.`},true,'🛡️')});
    if(a.gk)row(s,{ic:'🎰',t:a.gk.n,s:`In dit gebied${a.gk.dicht>=year()?' · gesloten na een inval':''} · tik om te sluiten`,dots:true,on:()=>ask('De gokhal sluiten?',`${a.gk.n} gaat dicht.`,'Sluiten',()=>{a.gk=null;refreshSheet()})});
    else row(s,{ic:'🎰',t:'Een gokhal openen',s:lv<2?'🔒 Open vanaf trede 3: Groothandelaar':`${fmt(k)} · ${fmt(cpiK(60000))}–${fmt(cpiK(120000))} per jaar · trekt politie`,dis:lv<2||!canPay(k)||inJail(),dots:true,on:()=>doAct('Gokhal',()=>{payDirty(k);a.gk={n:pick(GKN42),y:year(),dicht:0};repAdd(4);return `${a.gk.n} gaat open in ${a.n}. De eerste avond zit het vol.`},true,'🎰')})}
  {const s=sec(el,'Acties');const done=a.vy===year();
    if(r)row(s,{ic:'⚔️',t:`${r.n} uit ${a.n} verdrijven`,s:done?'Dit jaar al geprobeerd':a.k==='wijk'&&!a.rvId?'':`Sterkte ${r.str} tegen jouw greep ${a.gr}%`,cls:'special',dis:done||inJail(),dots:true,on:()=>expel42(a)});
    const ok=cpiK(15000);row(s,{ic:'👮',t:'Een agent omkopen',s:a.omk>=year()-1?'Iemand kijkt al weg':`${fmt(ok)} · minder politie`,dis:a.omk>=year()-1||!canPay(ok)||inJail(),dots:true,on:()=>doAct('Omkopen',()=>{payDirty(ok);if(chance(.75)){a.omk=year();a.pol=clamp(a.pol-20);return 'Een wijkagent weet voortaan welke hoeken hij moet overslaan.'}const v=dosAdd('tip','omkoping van een agent');return `De agent pakt het geld aan, en schrijft alles op. Je dossier groeit: +${v}%.`},true,'👮')});
    row(s,{ic:'⏸️',t:'Een jaar stilleggen',s:a.stil>=year()?'Ligt al stil':'Als het te heet wordt: minder politie, minder klanten',dis:a.stil>=year(),on:()=>{a.stil=year();toast(`${a.n} ligt een jaar stil`);refreshSheet()}});
    row(s,{ic:'🗑️',t:'Het gebied opgeven',s:a.k==='wijk'?'De wijk is daarna van niemand':'Je mensen komen terug',dots:true,on:()=>ask('Opgeven?',`${a.n} is daarna niet meer van ${name41()}.`,'Opgeven',()=>{if(a.k==='wijk'){const G=S.crim.g29,w=G&&G.wk.find(x=>x.n===a.wk);if(w){w.own=0;if(S.crim.org)S.crim.org.turf=myWk().length}}drop42(a);closeSheet();toast('Gebied opgegeven')})})}}
function step42(el,ic,t,n,sub,a,r){const d=document.createElement('div');d.className='card';d.style.cssText='display:flex;flex-direction:row;align-items:center;gap:10px;padding:10px 12px';
  d.innerHTML=`<span style="font-size:22px">${ic}</span><span style="flex:1;min-width:0"><b>${t}: ${n}</b><small class="muted" style="display:block">${he(sub)}</small></span><button aria-label="Minder ${t.toLowerCase()}" style="flex:none;width:44px;height:44px;border-radius:50%;border:none;background:#e8f3fd;color:#1477c8;font-size:24px;font-weight:800;font-family:inherit">−</button><button aria-label="Meer ${t.toLowerCase()}" style="flex:none;width:44px;height:44px;border-radius:50%;border:none;background:#2b9cf2;color:#fff;font-size:24px;font-weight:800;font-family:inherit">+</button>`;
  el.appendChild(d);const [bm,bp]=d.querySelectorAll('button');bm.disabled=!n;if(!n)bm.style.opacity=.4;
  bm.onclick=()=>{const e=(r==='dealer'?dl42(a):sp42(a)).pop();if(e){e.m.ar=null;toast(`${e.p.first} wacht nu op een nieuwe plek`);refreshSheet()}};
  bp.onclick=()=>{const LD=LD42();const free=LD.find(e=>rol42(e)===r&&!e.m.ar&&!vast42(e));if(free){free.m.ar=a.id;toast(`${free.p.first} gaat naar ${a.n}`);refreshSheet();return}
    if(inJail()){toast('Niet vanuit de cel');return}if(LD.length>=CAP42[lvl41()]){toast(`Je organisatie is vol (${CAP42[lvl41()]})`);return}
    S.acts.h42=(S.acts.h42||0)+1;const p=newMem42('straat',r,a.id);toast(`${p.first} aangenomen als ${R42[r][1].toLowerCase()} · ${fmt(p.o42.sal)} per jaar`);refreshSheet()}}
function expel42(a){const r=rv42(a);if(!r)return;const k=Math.round(r.str*900*(S.cpi||1));const sp=sp42(a).length;
  modal({title:`${r.n} verdrijven`,em:r.em,cat:a.n,text:`${r.ldr} leidt ${r.n} (sterkte ${r.str}). Jij hebt ${sp} spierballen hier en ${a.gr}% greep.`,choices:opts([
    {t:'⚔️ Met geweld',s:`Een gevecht met ${r.ldr}`,on:()=>{closeModal();a.vy=year();fightFlow({foe:{first:r.ldr,sk:clamp(r.str-sp*4+ri(-5,10)),hp:ri(80,100)},title:`Strijd om ${a.n}`,cat:name41(),kill:()=>{S.crim.heat=clamp((S.crim.heat||0)+25);r.ldr=pick(LDR29)},end:res=>{S.crim.heat=clamp((S.crim.heat||0)+10);
      if(res==='win'){a.gr=clamp(a.gr+25);repAdd(6);if(a.k==='wijk'){r.str=Math.max(10,r.str-15);a.rvId=null;r.war=1;return `Je verslaat ${r.ldr}. ${r.n} laat ${a.n.toLowerCase()} met rust, maar wil wraak.`}a.rv=null;return `Je verslaat ${r.ldr}. ${r.n} verdwijnt uit ${a.n}.`}
      a.gr=clamp(a.gr-15);const e=pick(dl42(a));if(e&&chance(.4)){e.m.ar=null;return `${r.ldr} wint. ${e.p.first} durft niet meer in ${a.n} te staan.`}return `${r.ldr} wint. Je greep op ${a.n} wordt minder.`}})}},
    {t:'💶 Afkopen',s:`${fmt(k)} zwart geld`,dis:!canPay(k),on:()=>{closeModal();a.vy=year();doAct('Afkopen',()=>{payDirty(k);if(chance(.7)){if(a.k==='wijk')a.rvId=null;else a.rv=null;a.gr=clamp(a.gr+10);return `${r.ldr} telt het geld en trekt zijn mensen terug uit ${a.n}.`}return `${r.ldr} pakt het geld aan en blijft gewoon. "Welk geld?"`},true,'💶')}},
    {t:'🤝 Verdelen',s:'Rust voor drie jaar: zij stelen minder klanten',dis:a.tr>=year(),on:()=>{closeModal();a.vy=year();doAct('Verdelen',()=>{if(chance(.6+(S.sk.sociaal||0)/300)){a.tr=year()+3;return `Jullie spreken af wie welke straten heeft. Drie jaar rust in ${a.n}.`}return `${r.ldr} wil niet praten.`},true,'🤝')}}])})}

// inkoop en smokkel, gokhallen en bescherming
function sheetBuy42(el){const d=S.crim.dr||{};const LD=LD42(),sm=LD.filter(e=>rol42(e)==='smokkelaar');
  {const s=sec(el,'Inkoop');row(s,{ic:'📦',t:'Je voorraad',s:d.on?`${typeof invVal==='function'?fmt(invVal()):''} straatwaarde · inkopen voor je eigen hoek`:'Begin eerst een straathandel',on:()=>openSheet('Straathandel',sheetDrugs,true)});
    card(s,`<span class="muted">Gebieden die uit jouw voorraad halen, betalen alleen vervoer en versnijden (12%). Gebieden die zelf inkopen, betalen ${lvl41()>=2||((S.crim.emp40&&S.crim.emp40.rt)||[]).some(r=>(r.keep||0)>0)?'35':'45'}% van wat ze verkopen${lvl41()>=2?' (grote inkoop vanaf trede 3)':'; vanaf trede 3 of met een eigen route is dat 35%'}.</span>`)}
  {const s=sec(el,'Smokkelaars');if(sm.length)for(const e of sm)row(s,{ic:faceOf(e.p),t:`${e.p.first} · 🚤 smokkelaar`,s:`trouw ${loy42(e)}% · minder kans op een vangst`,dots:true,on:()=>memMenu42(e)});else empty(s,'Nog geen smokkelaars. Neem een prof aan, of geef een lid deze rol.')}
  EMP();empRt40(el)}
function sheetGok42(el){EMP();empGk40(el);const A=AR42().filter(a=>a.bg||a.gk);const s=sec(el,'In je gebieden');
  if(!A.length)empty(s,'Nog niets. Open een gokhal of laat zaken betalen vanuit een gebied.');for(const a of A)row(s,{ic:a.em,t:a.n,s:[a.bg?`${a.bg} ${a.bg===1?'zaak betaalt':'zaken betalen'}`:'',a.gk?`🎰 ${a.gk.n}`:''].filter(Boolean).join(' · '),on:()=>openSheet(a.n,el=>sheetAr42(el,a.id),true)})}

// smokkelaars verkleinen de kans op een vangst
rtRisk40=(f=>function(r){const v=f.apply(this,arguments);try{const n=S.crim.org41?LD42().filter(e=>rol42(e)==='smokkelaar'&&!vast42(e)).length:0;return n?Math.max(.03,v-Math.min(.08,n*.03)):v}catch(e){return v}})(rtRisk40);
// het crewscherm: leden toevoegen
sheetCrew=(f=>function(el){const r=f.apply(this,arguments);try{const cw=CW();if(!cw||!S.crim.org41||inJail())return r;const L_=LD42().filter(e=>!cwOf(e.p.id)&&!vast42(e)&&SK42[rol42(e)]);if(!L_.length)return r;
  const s=sec(el,`Uit je leden van ${name41()}`);for(const e of L_.slice(0,8)){const k=SK42[rol42(e)];row(s,{ic:faceOf(e.p),t:`${e.p.first} · ${R42[rol42(e)][0]} ${R42[rol42(e)][1].toLowerCase()}`,s:cw.mem.length>=CWMAX?'Je crew is vol':`${rolN(k)} ${crewSk(e.p)[k]}% · trouw ${loy42(e)}% · erbij zetten`,dis:cw.mem.length>=CWMAX,on:()=>{cwAdd({p:e.p,src:e.k==='eigen'?'bende':'vriend'},k);toast(`${e.p.first} zit nu in ${cw.n}`);refreshSheet()}})}}catch(e){}return r})(sheetCrew);
// in de maffia: je eigen mensen ook beschikbaar voor klussen
crewPool=(f=>function(){const out=f.apply(this,arguments);try{const o=S.crim.org,g=S.crim.org41;if(g&&Array.isArray(g.pp)&&!(o&&o.type==='bende'))for(const p of g.pp)if(p.alive!==false&&!(p.jail&&p.jail.until>S.m)&&!out.some(x=>x.p.id===p.id))out.push({p,src:'bende'})}catch(e){}return out})(crewPool);
cwP=(f=>function(m){return f.apply(this,arguments)||((S.crim.org41&&S.crim.org41.pp)||[]).find(p=>p.id===m.id)||null})(cwP);

// ---------- in het groot verkopen (vraag Thijmen 10 dec) ----------
// Je voorraad in één keer kwijt aan een groothandelaar: snel geld, ongeveer de helft van de straatwaarde.
const val42=k=>{const d=D27();return (d.inv[k]||0)*dPrice(k)*(.5+(d.q[k]||60)/200)};
function bulk42(){const d=D27();if(inJail()){toast('Niet vanuit de cel');return}const ks=Object.keys(DRUG27).filter(k=>(d.inv[k]||0)>0);if(!ks.length){toast('Je voorraad is leeg');return}
  if((S.acts.gh42||0)>=2){toast('Je groothandelaar wil dit jaar niet meer');return}
  const pct=clamp(.45+Math.min(.15,(CR().rep||0)/4000)+(lvl41()>=2?.05:0),.45,.65);const go=(keys,frac,lbl)=>{closeModal();doAct('In het groot verkopen',()=>{S.acts.gh42=(S.acts.gh42||0)+1;let g=0;const sold={};
      for(const k of keys){const n=Math.floor((d.inv[k]||0)*frac);if(!n)continue;g+=n/(d.inv[k])*val42(k)*pct;sold[k]=n;d.inv[k]-=n;if(!d.inv[k]){delete d.inv[k];delete d.q[k]}}g=Math.round(g);
      if(!g)return 'Er was te weinig om te verkopen.';const big=g>cpiK(150000);S.crim.heat=clamp((S.crim.heat||0)+(big?6:3));
      if(big&&chance(.1)){const k=Math.round(g*.4);dirtyIn(g-k,1);d.tot=(d.tot||0)+g-k;return `De koper betaalt maar ${fmt(g-k)} in plaats van ${fmt(g)}. "Risico van het vak," zegt hij. Je kunt weinig doen.`}
      dirtyIn(g,1);d.tot=(d.tot||0)+g;return `Een busje, een parkeergarage, een tas met geld. Je verkoopt ${soldTxt27(sold)} voor ${fmt(g)} zwart geld.`},true,'📦')};
  const all=ks.reduce((s,k)=>s+val42(k),0)*pct;
  modal({title:'In het groot verkopen',em:'📦',cat:name41(),text:`Een groothandelaar neemt je voorraad in één keer over voor ongeveer ${Math.round(pct*100)}% van de straatwaarde. Snel geld, geen klanten nodig.`,choices:opts([
    {t:`Alles · ${fmt(all)}`,ic:'📦',on:()=>go(ks,1)},
    {t:`De helft · ${fmt(all/2)}`,ic:'✂️',on:()=>go(ks,.5)},
    ...(ks.length>1?ks.map(k=>({t:`Alleen ${DRUG27[k][0].toLowerCase()} · ${fmt(val42(k)*pct)}`,ic:DRUG27[k][1],s:`${d.inv[k]} ${DRUG27[k][2]}`,on:()=>go([k],1)})):[])])})}
sheetDrugs=(f=>function(el){const r=f.apply(this,arguments);try{const d=S.crim.dr;if(!d||!d.on||inJail()||ageY()<16)return r;const h=[...el.querySelectorAll('.shead')].find(x=>x.textContent==='Verkopen');if(!h)return r;
  const n=Object.keys(DRUG27).filter(k=>(d.inv[k]||0)>0).length;row(h.parentNode,{ic:'📦',t:'In het groot verkopen',s:!n?'Je voorraad is leeg':(S.acts.gh42||0)>=2?'Dit jaar al twee keer gedaan':'Alles in één keer kwijt: snel geld, lagere prijs',dis:!n||(S.acts.gh42||0)>=2,dots:true,on:bulk42})}catch(e){}return r})(sheetDrugs);
sheetBuy42=(f=>function(el){const r=f.apply(this,arguments);try{const d=S.crim.dr;const s=[...el.querySelectorAll('.shead')].find(x=>x.textContent==='Inkoop');if(d&&d.on&&s){const n=Object.keys(DRUG27).filter(k=>(d.inv[k]||0)>0).length;row(s.parentNode,{ic:'📦',t:'In het groot verkopen',s:!n?'Je voorraad is leeg':(S.acts.gh42||0)>=2?'Dit jaar al twee keer gedaan':'Je voorraad in één keer kwijt',dis:!n||(S.acts.gh42||0)>=2||inJail(),dots:true,on:bulk42})}}catch(e){}return r})(sheetBuy42);

// ---------- witwassen via je boekhouder (vraag Thijmen 10 dec) ----------
// Elke boekhouder wast per jaar een bedrag voor je wit, tegen een vergoeding. Hoe beter hij is (kunde e.m.bk, 5–95), hoe meer hij per jaar
// aankan en hoe minder hij vraagt; hij wordt beter van elk jaar werk. Met e.m.auto wast hij elk jaar vanzelf het maximum.
// Weinig verdenking, maar wie weinig trouw is, roomt af of praat.
var bkSk42=e=>{if(e.m.bk==null)e.m.bk=e.m.src==='prof'?ri(72,90):e.k==='fam'?ri(40,65):e.m.src==='celmaat'?ri(30,55):ri(25,50);return e.m.bk};
var bkCap42=e=>cpiK(50000+bkSk42(e)*4000);
var bkFee42=e=>Math.max(.06,.2-bkSk42(e)/1000-(e.k==='fam'?.03:0));
var bkUsed42=e=>S.acts['bk42'+e.p.id]||0;
var bkLeft42=e=>Math.max(0,bkCap42(e)-bkUsed42(e));
function washDo42(e,x){const p=e.p,fee=bkFee42(e);x=Math.round(Math.min(x,bkLeft42(e),S.crim.dirty||0));if(x<=0)return '';S.crim.dirty-=x;S.acts['bk42'+p.id]=bkUsed42(e)+x;const w=WW();
  if(!e.m.bky||e.m.bky<year()){e.m.bky=year();e.m.bk=Math.min(95,bkSk42(e)+ri(1,3))}
  const lo=loy42(e);if(lo<35&&chance(.3)){const got=Math.round(x*(1-fee-.25));cash(got);w.tot+=got;wwSusp(3+x/120000/(S.cpi||1),'boekhouder');loyAdd42(e,-5);return `${p.first} levert ${fmt(got)} schoon geld af voor ${fmt(x)} zwart geld. Er ontbreekt een flink stuk. "Kosten," zegt hij, en hij kijkt je niet aan.`}
  if(lo<25&&chance(.15)){const v=dosAdd('informant','je boekhouder praat');wwSusp(25,'boekhouder');return `${p.first} wast ${fmt(x)} wit, maar de FIOD heeft hem al een tijdje in het vizier. Hij vertelt ze meer dan je lief is. Je dossier groeit: +${v}%.`}
  const got=Math.round(x*(1-fee));cash(got);w.tot+=got;wwSusp(Math.max(1,2+x/150000/(S.cpi||1)-bkSk42(e)/50),'boekhouder');loyAdd42(e,1);
  return `${p.first} ${pick(['schuift het door een paar bv\'s op Cyprus.','boekt het als advieswerk voor een stichting.','verdeelt het over een snackbar, een autobedrijf en een nagelstudio.','maakt er leningen van een neef in Dubai van.'])} ${fmt(x)} zwart geld wordt ${fmt(got)} schoon geld.`}
function wash42(e){const d=Math.round(S.crim.dirty||0);const left=bkLeft42(e);if(!left||d<100){toast(left?'Je hebt geen zwart geld':'Hij heeft dit jaar genoeg gedaan');return}
  amountModal(`Witwassen via ${e.p.first}`,Math.min(d,left),x=>doAct('Witwassen',()=>washDo42(e,x)||'Er is niets om wit te wassen.',true,'🧮'))}
function autoSet42(e,on){e.m.auto=on?1:0;toast(on?`${e.p.first} wast voortaan elk jaar vanzelf het maximum`:`${e.p.first} wast alleen nog als jij het vraagt`);refreshSheet()}
const bkTxt42=e=>`kunde ${bkSk42(e)}% · ${fmt(bkCap42(e))} per jaar · kost ${Math.round(bkFee42(e)*100)}%`;
// elk jaar vanzelf: aan het begin van het jaar, als je niet vastzit
F8.year.push(()=>{try{if(!S.alive||!S.crim||inJail()||!(S.crim.org41||S.crim.fam39))return;for(const e of LD42()){if(rol42(e)!=='boekhouder'||!e.m.auto||vast42(e))continue;if((S.crim.dirty||0)<100)break;
  const t=washDo42(e,bkLeft42(e));if(t)L(`🧮 ${t}`,'sys')}}catch(x){}});
sheetLaunder=(f=>function(el){const r=f.apply(this,arguments);try{if(!S.crim.org41&&!S.crim.fam39)return r;const B=LD42().filter(e=>rol42(e)==='boekhouder');
  const s=document.createElement('div');const h=document.createElement('div');h.className='shead';h.textContent='Via je boekhouder';s.appendChild(h);const ref=el.children[1]||null;el.insertBefore(s,ref);
  if(!B.length){row(s,{ic:'🧮',t:'Je hebt geen boekhouder',s:'Neem er een aan bij Leden (een prof is het best), of geef een lid of familielid die rol',dis:true});return r}
  for(const e of B){const left=bkLeft42(e);row(s,{ic:faceOf(e.p),t:`${e.p.first} · 🧮 boekhouder`,s:vast42(e)?'🔒 Zit vast':`Nog ${fmt(left)} dit jaar · ${bkTxt42(e)}${loy42(e)<35?' · ⚠️ trouw '+loy42(e)+'%':''}`,dis:vast42(e)||!left||(S.crim.dirty||0)<100||inJail(),dots:true,on:()=>wash42(e)});
    row(s,{ic:'🔁',t:`Automatisch: ${e.m.auto?'aan':'uit'}`,s:e.m.auto?`${e.p.first} wast elk jaar vanzelf het maximum · tik om uit te zetten`:`Laat ${e.p.first} elk jaar vanzelf het maximum wassen`,cls:e.m.auto?'cur':'',on:()=>autoSet42(e,!e.m.auto)})}}catch(x){}return r})(sheetLaunder);
