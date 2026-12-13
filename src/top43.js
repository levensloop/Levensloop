/* ================= FASE 43: trager omhoog, groter is duurder =================
   Vraag Thijmen (13 dec): "imperium met alles max, toch maar 20 miljoen, en ik was er best vlug". En: "11,49 miljoen omzet per land
   is erg weinig". Keuzes: de top kost een heel leven (Kartelbaas rond je vijftigste), groter = duurder, grote getallen aan de top.
   43.1 de ladder: per trede ook jaren op de vorige trede (o.ly = jaar waarin je je huidige trede haalde) en een minimumleeftijd;
        de eisen zelf omhoog (omzet = bruto omzet van je hele organisatie)
   43.2 lonen groeien met je trede (WM43; salE42), vaste lasten per gebied (vast43: huur, beveiliging, omkoping; zonder
        luitenant de helft meer), verzadiging bij veel wijken en steden (sat43)
   43.3 landen: een eigen markt per land (MK43, 50 tot 300 miljoen per jaar als het hele land van jou is), uitbouw in vijf stappen
        (a.ub: havenstad → het hele land), lokale mensen (a.ldl; ieder draait ±2,5 miljoen), kosten: inkoop 45%, smokkel en
        omkoping 25%, lokale lonen, vangsten; netto zo'n 20 tot 25%
   43.4 de rekening van vorig jaar in het overzicht (o.rk43: omzet, inkoop, vaste lasten, lokale lonen, verliezen, netto, lonen leden)
   Oude levens: niemand verliest zijn trede of zijn geld; o.ly begint bij de eerste update; landen krijgen een uitbouw die past bij
   wat ze al opleverden (nooit minder omzet dan ervoor). */

// ---------- 43.1 de ladder ----------
Object.assign(LAD41[1][3],{kl:25,om:60,rep:80,men:3,yrs:2,age:18});
Object.assign(LAD41[2][3],{kl:100,om:400,rep:220,men:10,yrs:4,age:25});
Object.assign(LAD41[3][3],{kl:300,om:1500,rep:420,men:25,yrs:6,age:33});
Object.assign(LAD41[4][3],{kl:700,om:5000,rep:650,men:40,yrs:8,age:43});
req41=(f=>function(r,noOrg){const out=f.apply(this,arguments);try{const o=S.crim.org41;if(noOrg||!o||!r)return out;if(o.ly==null)o.ly=year();
  if(r.yrs){const v=Math.max(0,year()-o.ly);out.push({ic:'⏳',t:`Jaren als ${LAD41[o.lvl][0].toLowerCase()}`,v,n:r.yrs,ok:v>=r.yrs})}
  if(r.age)out.push({ic:'🎂',t:'Leeftijd',v:ageY(),n:r.age,ok:ageY()>=r.age})}catch(e){}return out})(req41);
up41=(f=>function(i){const o=ORG(),was=o.lvl;const r=f.apply(this,arguments);if(o.lvl>was)o.ly=year();return r})(up41);

// ---------- 43.2 lonen, vaste lasten, verzadiging ----------
const WM43=[1,1.1,1.25,1.4,1.6];
const wm43=()=>WM43[Math.max(0,Math.min(4,lvl41()))];
var salE42=e=>Math.round((e.m.sal||0)*wm43());
function vast43(a,lead,om){const b=a.k==='wijk'?5000:a.k==='stad'?20000:300000;return (cpiK(b*(1+(a.sz||5)/20))+(om||0)*.12)*(lead?1:1.5)}
function sat43(){const n=AR42().filter(a=>a.k!=='land').length;return Math.max(.6,1-.04*Math.max(0,n-4))}

// ---------- 43.3 landen ----------
const MK43={NL:50,BE:50,MA:50,ZA:70,AU:90,CA:100,TR:100,ES:120,IT:120,ID:120,FR:140,JP:140,UK:150,DE:160,MX:180,BR:220,US:300};
const UBF43=[.08,.2,.4,.65,1],UBN43=['Eén havenstad','Twee steden','Een hele regio','Half het land','Het hele land'];
const PL43=[.9,1,1.1],PP43=[.6,1,1.5];
const mkM43=a=>MK43[a.cc]||80;
const T43=(a,ub)=>mkM43(a)*1e6*(S.cpi||1)*UBF43[ub==null?(a.ub||0):ub];
const need43=(a,ub)=>Math.ceil(mkM43(a)/2.5*UBF43[ub]);
const ppl43=(a,LD)=>(a.ldl||0)+dl42(a,LD).length;
const grow43k=a=>cpiK(mkM43(a)*1e6*.03*((a.ub||0)+1));
function migLand43(a){const old=Math.max((a.inc||0)/.55,(a.kl||0)*3200*(S.cpi||1),a.om||0);let ub=0;while(ub<4&&T43(a,ub)*.8<old)ub++;
  a.ub=ub;a.ldl=Math.max(a.ldl||0,need43(a,ub));a.om=Math.round(Math.max(old,a.y<year()?T43(a,ub)*.8:0));a.kl=Math.round(a.om/(3000*(S.cpi||1)))}
function yrLand43(a,jl,LD){if(a.ub==null)migLand43(a);if(!Array.isArray(a.dr)||!a.dr.length)a.dr=['coke'];
  if(a.stil>=year()){a.inc=0;a.om=Math.round((a.om||0)*.6);a.ink=a.vast=a.lon=a.verl=0;a.pol=clamp(a.pol-15);a.kl=Math.round(a.om/(3000*(S.cpi||1)));return 0}
  const lt=lt42(a,LD),rv=rv42(a),lead=!!(lt||a.pn),sp=sp42(a,LD).length,run=jl?(lead?.75:(typeof rhOk46==='function'&&rhOk46()?.6:.3)):1;
  const cap=ppl43(a,LD)*2.5e6*(S.cpi||1);const tgt=Math.min(T43(a),cap)*PL43[a.pr];
  const press=rv?rv.str/400*PP43[a.pr]*(a.tr>=year()?.4:1):0;
  let om=a.om||0;om+=(tgt-om)*(lead?.35:.12);om*=1-press;if(jl&&!lead)om*=.8;a.om=Math.round(Math.max(0,om));a.kl=Math.round(a.om/(3000*(S.cpi||1)));
  const rev=a.om*run;const ink=rev*(a.src42==='voorraad'&&useStock42()?.4:.45),vast=rev*.25+cpiK(300000)*(lead?1:1.5),lon=(a.ldl||0)*cpiK(30000)*wm43();
  let verl=0;if(rev>0&&chance((.12+a.pol/500)*(hasNet('havenbaas')?.5:1))){verl=Math.round(rev*ri(5,15)/100);a.vang43=year()}
  const g=Math.round(rev-ink-vast-lon-verl);a.inc=g;a.ink=Math.round(ink);a.vast=Math.round(vast);a.lon=Math.round(lon);a.verl=verl;
  a.pol=clamp(Math.round(a.pol+(a.ub||0)*2+(a.pr===0?2:0)-6-(hasNet('politie')?3:0)-(a.omk>=year()-1?12:0)),5,95);
  a.gr=clamp(Math.round(a.gr+(lead?4:-6)+sp*3-(rv?rv.str/12:0)),0,100);
  if(rv)rv.str=clamp(rv.str+ri(-1,4)+(a.ub>=3?1:0),10,95);else if(chance(.12+(a.ub||0)*.03))a.rv=newRv42(true);
  return g}
function landRows43(s,a){if(a.ub==null)migLand43(a);const LD=LD42(),n=ppl43(a,LD),nx=a.ub<4?need43(a,a.ub+1):0,k=grow43k(a),lead=!!(lt42(a,LD)||a.pn);
  const d=document.createElement('div');d.className='card';d.style.cssText='display:flex;flex-direction:row;align-items:center;gap:10px;padding:10px 12px';
  d.innerHTML=`<span style="font-size:22px">👥</span><span style="flex:1;min-width:0"><b>Lokale mensen: ${n}</b><small class="muted" style="display:block">Ieder draait zo'n ${fmt(cpiK(2500000))} per jaar · loon ${fmt(cpiK(30000)*wm43())} per persoon${nx?` · ${nx} nodig voor de volgende stap`:''}</small></span><button aria-label="Minder lokale mensen" style="flex:none;width:44px;height:44px;border-radius:50%;border:none;background:#e8f3fd;color:#1477c8;font-size:24px;font-weight:800;font-family:inherit">−</button><button aria-label="Meer lokale mensen" style="flex:none;width:44px;height:44px;border-radius:50%;border:none;background:#2b9cf2;color:#fff;font-size:24px;font-weight:800;font-family:inherit">+</button>`;
  s.appendChild(d);const [bm,bp]=d.querySelectorAll('button');const step=Math.max(1,Math.ceil(need43(a,4)/20));if(!(a.ldl>0)){bm.disabled=true;bm.style.opacity=.4}
  bm.onclick=()=>{a.ldl=Math.max(0,(a.ldl||0)-step);toast(`${step} lokale mensen gaan weg`);refreshSheet()};
  bp.onclick=()=>{if(inJail()){toast('Niet vanuit de cel');return}const c=cpiK(5000)*step;if(!canPay(c)){toast('Je hebt het geld niet');return}payDirty(c);a.ldl=(a.ldl||0)+step;toast(`${step} lokale mensen aangenomen · ${fmt(c)}`);refreshSheet()};
  row(s,{ic:'🗺️',t:`Uitbouw: ${UBN43[a.ub]} (${a.ub+1} van 5)`,s:a.ub>=4?`Het hele land is van jou · markt ${fmt(T43(a))} per jaar`:a.uy===year()?'Dit jaar al uitgebreid':!lead?'Eerst een luitenant of partner':n<nx?`Uitbreiden naar ${UBN43[a.ub+1].toLowerCase()}: ${nx} lokale mensen nodig (nu ${n})`:`Uitbreiden naar ${UBN43[a.ub+1].toLowerCase()} · ${fmt(k)} · markt daarna ${fmt(T43(a,a.ub+1))}`,
    dis:a.ub>=4||a.uy===year()||!lead||n<nx||!canPay(k)||inJail(),dots:true,on:()=>doAct('Uitbreiden',()=>{payDirty(k);a.ub++;a.uy=year();repAdd(5+a.ub*2);if(a.ub===4)MS(`Beheerst heel ${a.n}`,2);
      return `${name41()} breidt uit in ${a.n}: ${UBN43[a.ub].toLowerCase()}. Nieuwe havens, nieuwe wegen, nieuwe vijanden. Het duurt een paar jaar voor de omzet volgt.`},true,'🗺️')})}
// oude levens: landen en o.ly bijwerken (bij het openen en elk jaar)
function mig43(){const o=S.crim&&S.crim.org41;if(!o)return;if(o.ly==null)o.ly=year();for(const a of AR42())if(a.k==='land'&&a.ub==null)migLand43(a)}
mig42=(f=>function(){const r=f.apply(this,arguments);try{mig43()}catch(e){}return r})(mig42);

// ---------- 43.4 de rekening ----------
function rekening43(el,o,y){const r=o.rk43;const ex=(y.rt||0)+(y.gk||0)+(y.bg||0);const st=o.st||0;const om=r.om+st+ex;const kost=r.ink+r.vast+r.lon+r.verl+(o.sal42||0);const net=om-kost;
  const s=sec(el,'De rekening van vorig jaar');const ln=(ic,t,v,neg)=>`<div class="stat"><span>${ic} ${t}</span><span></span><span class="v">${neg?'−':''}${fmt(Math.abs(v))}</span></div>`;
  card(s,ln('💶','Omzet',om)+(st?`<span class="muted" style="margin-left:26px">waarvan straat ${fmt(st)}</span>`:'')+(ex?`<span class="muted" style="margin-left:26px">waarvan smokkel, gokken en bescherming ${fmt(ex)}</span>`:'')
    +ln('📦','Inkoop',r.ink,1)+ln('🏢','Vaste lasten (huur, beveiliging, omkoping)',r.vast,1)+(r.lon?ln('👥','Lokale mensen',r.lon,1):'')+(o.sal42?ln('💸','Lonen van je leden',o.sal42,1):'')+(r.verl?ln('🚨','Vangsten',r.verl,1):'')
    +`<div class="stat"><span><b>${net>=0?'✅':'⚠️'} Netto over</b></span><span></span><span class="v"><b>${net<0?'−':''}${fmt(Math.abs(net))}</b></span></div>${S.crim.ww?`<span class="muted">Verdenking witwassen ${Math.round(S.crim.ww.v||0)}%</span>`:''}`)}
