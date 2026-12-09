/* ================= FASE 27: de drugswereld =================
   Keuzes Thijmen: echte namen, spannende toon, vanaf 16. Alles blijft spel: inkopen, verkopen, kansen en keuzes; geen echte werkwijzen.
   27.1 producten (DRUG27), leveranciers met een eigen karakter (SUP27), inkopen met contant of zwart geld, of op de pof
   27.2 je gebied (AREA27) met vaste klanten, zelf de straat op, versnijden (meer, maar slechter), loopjongens
   27.3 stashhouse en een kluis in de muur, invallen van de politie (d27_inval)
   27.4 concurrenten (d27_rivaal), schulden bij je leverancier (d27_schuld)
   27.5 rippen: een overdracht, een koerier of een stashhouse overvallen, met kans op wraak (d27_wraak) */

// ---------- 27.1 producten en leveranciers ----------
// [naam, emoji, eenheid, inkoop per eenheid, straatprijs, risico, leeftijd, reputatie nodig]
const DRUG27={wiet:['Wiet','🌿','gram',4,11,.6,16,0],hasj:['Hasj','🟫','gram',4,10,.6,16,0],pillen:['Pillen','💊','stuk',2.5,8,.9,16,0],coke:['Coke','❄️','gram',32,70,1.3,18,35],heroine:['Heroïne','🟤','gram',28,60,1.7,18,80]};
const SUP27={henk:['Boer Henk','🧑‍🌾',['wiet','hasj'],'Gemoedelijk en betrouwbaar. Zijn spul is altijd goed.',[70,92],1,1,0],
  patrick:['Pillen-Patrick','🧪',['pillen'],'Goedkoop, maar je weet nooit precies wat je krijgt.',[30,90],.8,1,0],
  blanco:['Mister Blanco','🕴️',['coke'],'Levert alleen grote partijen. Wie hem niet betaalt, heeft een probleem.',[60,95],1,2,35],
  schim:['De Schim','🌑',['heroine'],'Niemand heeft ooit zijn gezicht gezien. Hij vertrouwt niemand.',[50,85],1,2,80]};
// [naam, emoji, uitleg, vraag per product, politie]
const AREA27={station:['Het station','🚉','Veel voorbijgangers, veel politie',{wiet:1,hasj:1,pillen:.6,coke:.6,heroine:1.4},1.25],
  uitgaan:['De uitgaansstraat','🍸','Pillen en coke in het weekend',{wiet:.8,hasj:.6,pillen:1.6,coke:1.5,heroine:.2},1],
  studenten:['De studentenbuurt','🎓','Veel wiet, weinig geld',{wiet:1.6,hasj:1.2,pillen:1.1,coke:.5,heroine:.1},.75],
  park:['Het park','🌳','Rustig, maar de buurt let op',{wiet:1.2,hasj:1.3,pillen:.6,coke:.4,heroine:.8},.85],
  villa:['De villawijk','🏡','Weinig klanten, maar ze betalen goed',{wiet:.5,hasj:.3,pillen:.6,coke:1.9,heroine:.1},.6]};
const RIV27=['Kleine Rico','Dikke Daan','"Spook"','Mo Money','De Tandarts','Jessy Snel','"Kogel" Kees','Sanne Sneeuw'];
function D27(){const d=S.crim.dr||(S.crim.dr={on:0,inv:{},q:{},area:null,kl:0,sup:{},debt:0,dueY:0,dTo:null,house:0,kluis:0,run:0,riv:null,wr:null,tot:0});d.inv=d.inv||{};d.q=d.q||{};d.sup=d.sup||{};return d}
const dPrice=k=>DRUG27[k][4]*(S.cpi||1)*(k==='wiet'&&typeof law==='function'&&safe(()=>law('wiet'))?.7:1);
const invUnits=()=>Object.values(D27().inv).reduce((a,b)=>a+b,0);
const invVal=()=>Object.entries(D27().inv).reduce((a,[k,n])=>a+n*dPrice(k)*(.5+(D27().q[k]||60)/200),0);
// hoe zwaar telt je voorraad bij de rechter (in maanden)
const invMonths=inv=>Math.min(144,Math.round(4+Object.entries(inv).reduce((a,[k,n])=>a+n/(['coke','heroine'].includes(k)?12:70),0)));
function payDirty(x){const d=Math.min(S.crim.dirty||0,x);S.crim.dirty=(S.crim.dirty||0)-d;if(x-d>0)cash(-(x-d));return d}
function canPay(x){return (S.crim.dirty||0)+Math.max(0,S.money)>=x}
function addInv(k,n,q){const d=D27();const o=d.inv[k]||0;d.q[k]=Math.round(((d.q[k]||q)*o+q*n)/Math.max(1,o+n));d.inv[k]=o+n}

// ---------- het scherm ----------
function sheetDrugs(el){const a=ageY(),d=D27();if(a<16){empty(el,'Vanaf 16 jaar.');return}
  if(!d.on){card(el,`<h3>💊 Drugshandel</h3><span class="muted">Je eigen handel: inkopen bij een leverancier, een gebied met vaste klanten, loopjongens. Veel geld, maar de politie, concurrenten en je eigen leveranciers zitten je op de huid.${S.str&&S.str.st==='act'?' (Dit staat los van je werk in de straathandel.)':''}</span>`);
    row(sec(el,''),{ic:'🤝',t:'Beginnen met handelen',s:inJail()?'Niet vanuit de cel':'Dit kost karma en kan je jaren cel opleveren',cls:'special',dis:inJail(),dots:true,on:()=>ask('Beginnen?','Je begint je eigen drugshandel. Dit is een misdrijf. Het kost karma en je kunt jaren de cel in.','Beginnen',()=>{d.on=1;d.y0=d.y0||year();kar(-5);L('Je begint je eigen drugshandel.','bad');MS('Begon een eigen drugshandel',1);refreshSheet();saveLife()},'bad','💊')});return}
  const A=d.area&&AREA27[d.area];const st=Object.keys(DRUG27).filter(k=>d.inv[k]>0);
  card(el,`<h3>💊 Je handel</h3>${kv([['Gebied',A?`${A[1]} ${A[0]}`:'Nog geen gebied'],['Vaste klanten',d.kl],['Loopjongens',d.run],['Voorraad',st.length?st.map(k=>`${DRUG27[k][1]} ${d.inv[k]} ${DRUG27[k][2]} (${d.q[k]}%)`).join(' · '):'Leeg'],['Straatwaarde',fmt(invVal())],
    ...(d.debt?[['Schuld',`${fmt(d.debt)} bij ${SUP27[d.dTo]?SUP27[d.dTo][0]:'je leverancier'}`]]:[]),['Opslag',d.house?`Stashhouse${d.kluis?' met kluis in de muur':''}`:d.kluis?'Kluis in de muur thuis':'Gewoon thuis'],...(d.riv?[['Concurrent',d.riv.n]]:[])])}<div class="stat"><span>Aandacht van de politie</span><span></span><span class="v">${Math.round(S.crim.heat||0)}%</span>${bar(S.crim.heat||0,(S.crim.heat||0)>60?'var(--bad)':(S.crim.heat||0)>30?'var(--warn)':'var(--good)')}</div>`);
  if(inJail()){empty(sec(el,''),'Vanuit de cel kun je niets doen. Je klanten lopen weg.');return}
  const rep=CR().rep;const si=sec(el,'Inkopen');
  for(const [k,[n,e,pr,d_,,,,r]] of Object.entries(SUP27)){const lock=rep<r?`Pas bij reputatie ${r} (nu ${rep})`:pr.some(p=>a<DRUG27[p][6])?`Vanaf ${Math.max(...pr.map(p=>DRUG27[p][6]))} jaar`:'';
    row(si,{ic:e,t:n,s:lock||`${pr.map(p=>DRUG27[p][0]).join(' en ')} · ${d_}`,dis:!!lock,dots:true,on:()=>buy27(k)})}
  const sh=sec(el,'Verkopen');
  row(sh,{ic:A?A[1]:'🗺️',t:A?'Ander gebied':'Een gebied kiezen',s:A?`Nu: ${A[0]}. Wisselen kost je de helft van je klanten.`:'Waar ga je verkopen?',dots:true,on:area27});
  row(sh,{ic:'🌃',t:'Zelf de straat op',s:!A?'Kies eerst een gebied':!st.length?'Je voorraad is leeg':`Nog ${Math.max(0,4-(S.acts.st27||0))} keer dit jaar · minigame`,dis:!A||!st.length||(S.acts.st27||0)>=4,dots:true,on:street27});
  row(sh,{ic:'🧪',t:'Versnijden',s:st.length?'Meer om te verkopen, maar slechtere kwaliteit. Klanten merken het.':'Je voorraad is leeg',dis:!st.length,dots:true,on:cut27});
  const so=sec(el,'Je organisatie');const rc=Math.round(6000*(S.cpi||1));
  row(so,{ic:'🏃',t:`Loopjongens (${d.run})`,s:`Verkopen voor je · ${fmt(rc)} per jaar elk · ze kunnen praten`,dots:true,on:()=>ch27('Loopjongens','🏃',`Je hebt er ${d.run}. Elke loopjongen verkoopt een deel van je voorraad aan je klanten. Hoe meer loopjongens, hoe meer mensen jouw naam kennen.`,[
    {t:'➕ Iemand aannemen',s:'Vanaf 18 jaar, uit de buurt',dis:d.run>=5,on:()=>doAct('Loopjongen',()=>{d.run++;return `${pick(['Een jongen uit de buurt','Een meisje dat net van school is gestuurd','Een neef van een kennis'])} gaat voor je lopen. Hij is 19 en wil snel geld.`},true,'🏃')},
    {t:'➖ Iemand laten gaan',dis:!d.run,on:()=>doAct('Loopjongen',()=>{d.run--;if(chance(.15)){d.leak=(d.leak||0)+1;return 'Hij is niet blij. Hij weet veel van je.'}return 'Hij haalt zijn schouders op en loopt weg.'},true,'🏃')}])});
  const hc=Math.round(9000*(S.cpi||1)),kc=Math.round(5000*(S.cpi||1));
  row(so,{ic:'🏚️',t:d.house?'Stashhouse opzeggen':'Een stashhouse huren',s:d.house?'Je voorraad gaat weer mee naar huis':`${fmt(hc)} per jaar · bij een inval thuis vinden ze niets`,dots:true,on:()=>doAct('Stashhouse',()=>{if(d.house){d.house=0;return 'Je zegt het stashhouse op. Alles staat weer bij jou thuis.'}if(!canPay(hc))return 'Je hebt het geld niet.';payDirty(hc);d.house=1;d.hY=year();return 'Je huurt een flat op naam van iemand anders. Daar ligt vanaf nu je voorraad.'},true,'🏚️')});
  row(so,{ic:'🧱',t:'Een kluis in de muur',s:d.kluis?'Heb je al':`${fmt(kc)} · bij een inval vinden ze minder`,dis:!!d.kluis,dots:true,on:()=>doAct('Kluis',()=>{if(!canPay(kc))return 'Je hebt het geld niet.';payDirty(kc);d.kluis=1;return 'Achter een gipsplaat zit nu een kluis. Je zet er een kast voor.'},true,'🧱')});
  if(d.debt)row(so,{ic:'💶',t:'Schuld aflossen',s:`${fmt(d.debt)} bij ${SUP27[d.dTo]?SUP27[d.dTo][0]:'je leverancier'}`,dis:!canPay(d.debt),dots:true,on:()=>doAct('Schuld',()=>{payDirty(d.debt);d.debt=0;d.sup[d.dTo]=(d.sup[d.dTo]||0)+1;return 'Je betaalt alles terug. Je leverancier knikt tevreden.'},true,'💶')});
  const sr=sec(el,'Spannend');
  row(sr,{ic:'🎯',t:'Een andere dealer rippen',s:a<18?'Vanaf 18 jaar':S.acts.rip27?'Dit jaar al gedaan':'Een overdracht, een koerier of een stashhouse overvallen',dis:a<18||!!S.acts.rip27,dots:true,on:rip27});
  row(sr,{ic:'🚪',t:'Stoppen met handelen',s:'Je voorraad gaat door de wc',dots:true,on:()=>ask('Stoppen?','Je stopt met handelen. Je voorraad gooi je weg, je loopjongens gaan.','Stoppen',()=>{Object.assign(d,{on:0,inv:{},q:{},kl:0,run:0,house:0});L('Je stopt met de drugshandel.','sys');refreshSheet();saveLife()})})}
const ch27=(title,em,text,list,cancel=true)=>modal({title,em,cat:'Drugshandel',text,choices:opts(list.map(x=>({t:x.t,s:x.s||'',dis:!!x.dis,on:()=>{closeModal();x.on()}})),cancel)});
function buy27(k){const d=D27(),[n,e,pr,,qr,,mult]=SUP27[k];const trust=d.sup[k]||0;
  const pick_=p=>{const D=DRUG27[p];const sizes=[50,250,1000].map(x=>x*mult);
    ch27(`${n}: ${D[0]}`,e,`${pick(['"Wat mag het zijn?"','"Hoeveel?"','"Snel een beetje."','Hij kijkt achter je om te zien of je gevolgd bent.'])} De prijs: ${fmt(D[3]*(S.cpi||1)*SUP27[k][5])} per ${D[2]}.${d.debt?` Je hebt nog ${fmt(d.debt)} schuld.`:''}`,sizes.map(sz=>{const cost=Math.round(sz*D[3]*(S.cpi||1)*SUP27[k][5]);const pof=trust>=1&&!d.debt;
      return {t:`${D[1]} ${sz} ${D[2]} · ${fmt(cost)}`,s:canPay(cost)?'Je betaalt met zwart geld waar dat kan':pof?'Te weinig geld: op de pof, terugbetalen binnen een jaar':'Te weinig geld',dis:!canPay(cost)&&!pof,on:()=>doAct('Inkopen',()=>{const q=ri(qr[0],qr[1]);
        if(canPay(cost)){payDirty(cost);d.sup[k]=trust+1}else{d.debt=cost;d.dTo=k;d.dueY=year()+1}addInv(p,sz,q);S.crim.heat=Math.min(100,(S.crim.heat||0)+2);skUp(['intim'],1);
        if(k==='patrick'&&q<45)return `Je krijgt ${sz} ${D[2]} ${D[0].toLowerCase()}. Ze zien er… anders uit dan vorige keer. Kwaliteit ${q}%.`;
        return `${pick(['In een parkeergarage krijg je een sporttas.','Achter een schuur ruilt hij een tas om voor een envelop.','Een jongen op een scooter zet een doos voor je deur.'])} ${sz} ${D[2]} ${D[0].toLowerCase()}, kwaliteit ${q}%.${d.debt&&d.dueY===year()+1?` Je moet ${fmt(d.debt)} binnen een jaar terugbetalen.`:''}`},true,e)}}))};
  const ok=pr.filter(p=>ageY()>=DRUG27[p][6]);if(ok.length===1)return pick_(ok[0]);ch27(n,e,SUP27[k][3],ok.map(p=>({t:`${DRUG27[p][1]} ${DRUG27[p][0]}`,on:()=>pick_(p)})))}
function area27(){const d=D27();ch27('Een gebied','🗺️','Waar ga je verkopen? Elk gebied heeft andere klanten.',Object.entries(AREA27).map(([k,[n,e,x,dem]])=>({t:`${e} ${n}`,s:`${x} · vooral ${Object.entries(dem).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([p])=>DRUG27[p][0].toLowerCase()).join(' en ')}`,dis:d.area===k,on:()=>doAct('Gebied',()=>{const was=d.area;d.area=k;d.kl=Math.round(d.kl/2);if(!d.kl)d.kl=ri(3,8);d.riv=null;return was?`Je verhuist je handel naar ${n.toLowerCase()}. De helft van je klanten komt mee.`:`Vanaf nu verkoop je in ${n.toLowerCase()}. Je hebt meteen ${d.kl} klanten.`},true,e)})))}
// verkopen uit je voorraad: klanten geven samen een bedrag uit (budget), verdeeld naar de vraag in je gebied; geeft [opbrengst, verkocht per product]
function sell27(budget){const d=D27(),A=AREA27[d.area];if(!A)return [0,{}];const keys=Object.keys(d.inv).filter(k=>d.inv[k]>0);if(!keys.length)return [0,{}];
  const w=keys.map(k=>A[3][k]||.3);const tw=w.reduce((a,b)=>a+b,0);let g=0;const sold={};
  keys.forEach((k,i)=>{const pr=dPrice(k)*(.55+(d.q[k]||60)/220);const n=Math.min(d.inv[k],Math.round(budget*w[i]/tw/pr));if(!n)return;d.inv[k]-=n;sold[k]=n;g+=n*pr;if(k==='heroine')kar(-2)});
  return [Math.round(g),sold]}
const soldTxt27=s=>Object.entries(s).map(([k,n])=>`${n} ${DRUG27[k][2]} ${DRUG27[k][0].toLowerCase()}`).join(', ');
function street27(){const d=D27(),A=AREA27[d.area];S.acts.st27=(S.acts.st27||0)+1;
  MGS.straat(f=>{const h=toHits(f);const p=clamp((.08+(S.crim.heat||0)/400)*A[4]*(h>=3?.6:h===2?1:1.6)*(1-(CR().sk.sluip||10)/300),.03,.6);skUp(['intim','sluip'],1);
    if(chance(p)){const carry={};for(const k of Object.keys(d.inv)){carry[k]=Math.round(d.inv[k]*.15);d.inv[k]-=carry[k]}closeSheet();L('Opgepakt tijdens het dealen.','bad');Q.push({id:'s_arrest',c:{w:'Drugshandel',m:Math.max(3,Math.round(invMonths(carry)*.6)),minor:false,fine:0}});repAdd(1);processQ();return}
    doAct('Dealen',()=>{const [g,s]=sell27((d.kl/4+5)*ri(150,300)*(S.cpi||1)*(h>=3?1.3:1));const nk=ri(1,4)+(h>=3?2:0);d.kl+=nk;dirtyIn(g,1);d.tot+=g;S.crim.heat=Math.min(100,(S.crim.heat||0)+5*A[4]);repAdd(2);
      return `${pick(['Een lange avond in de kou.','Je telefoon staat roodgloeiend.','Een paar keer zie je een politieauto voorbijrijden. Je hart slaat een slag over.'])} Je verkoopt ${soldTxt27(s)||'bijna niets'} voor ${fmt(g)} zwart geld. ${nk} nieuwe vaste klanten.`},true,'🌃')})}
function cut27(){const d=D27();ch27('Versnijden','🧪','Wat ga je versnijden? Je hebt dan meer om te verkopen, maar de kwaliteit gaat omlaag. Te slecht spul en je klanten gaan naar een ander.',Object.keys(d.inv).filter(k=>d.inv[k]>0).map(k=>({t:`${DRUG27[k][1]} ${DRUG27[k][0]} · nu ${d.q[k]}%`,s:`${d.inv[k]} → ${Math.round(d.inv[k]*1.3)} ${DRUG27[k][2]}, kwaliteit ${Math.max(5,d.q[k]-20)}%`,on:()=>doAct('Versnijden',()=>{d.inv[k]=Math.round(d.inv[k]*1.3);d.q[k]=Math.max(5,d.q[k]-20);kar(-3);
    return d.q[k]<35?`Je hebt nu meer ${DRUG27[k][0].toLowerCase()}, maar het is slecht spul. Je klanten gaan klagen.`:`Je hebt nu ${d.inv[k]} ${DRUG27[k][2]} ${DRUG27[k][0].toLowerCase()}. Niemand die het merkt. Hoop je.`},true,'🧪')})))}

// ---------- 27.3 en 27.4 gebeurtenissen ----------
E('d27_inval',{sys:1,need:()=>!inJail()&&S.crim.dr&&S.crim.dr.on,t:'Inval!',x:()=>{const d=D27();return `Om zes uur 's ochtends ramt een arrestatieteam je voordeur in. "POLITIE!"${d.house?' Je voorraad ligt in het stashhouse, niet hier.':invUnits()?` Thuis ligt ${soldTxt27(D27().inv)}.`:''}`},ch:[
 ['🚽 Alles door de wc',()=>{const d=D27();if(d.house)return raid27(.1,'Je hoeft niets door te spoelen. Ze vinden alleen een weegschaal en wat zakjes.');if(chance(.35+(d.kluis?.2:0))){d.inv={};S.crim.heat=Math.max(0,(S.crim.heat||0)-10);return 'Je bent net op tijd. Alles is weg als ze de badkamer binnenstormen. Ze vinden niets. Je voorraad ben je wel kwijt.'}return raid27(1,'Ze zijn sneller dan jij. ')}],
 ['🧱 Hopen dat ze de kluis niet vinden',()=>{const d=D27();if(d.house)return raid27(.1,'');if(d.kluis&&chance(.6))return 'Ze halen het hele huis overhoop, maar de kast voor de kluis schuiven ze niet opzij. Ze gaan met lege handen weg.';return raid27(1,d.kluis?'De hond van de politie gaat bij de kast zitten blaffen. ':'Je hebt geen kluis. ')}],
 ['🏃 Via het dak vluchten',()=>{const d=D27();if(chance(.3)){S.crim.wanted=true;S.crim.heat=100;d.inv=d.house?d.inv:{};return 'Je klimt via het dakraam naar buiten en springt over drie daken. Je bent ontsnapt, maar nu ben je voortvluchtig.'}return raid27(1.3,'Op het dak staat al een agent op je te wachten. Verzet bij aanhouding komt erbij. ')}]]});
function raid27(f,pre){const d=D27();const inv=d.house?{}:d.inv;const m=Math.round(invMonths(inv)*f+(d.run*2));d.inv=d.house?d.inv:{};d.kl=Math.round(d.kl*.6);const c=Math.round((S.crim.dirty||0)*(d.kluis?.3:.7));S.crim.dirty=(S.crim.dirty||0)-c;
  if(m<6&&d.house)return pre+` Zonder bewijs moeten ze je laten gaan.${c?` Wel nemen ze ${fmt(c)} contant geld mee.`:''}`;
  Q.push({id:'s_trial',c:{w:'Drugshandel',m:Math.max(6,m)}});return `${pre}Ze nemen alles mee${c?`, ook ${fmt(c)} contant geld`:''}. Je moet voor de rechter verschijnen.`}
E('d27_rivaal',{sys:1,need:()=>!inJail()&&S.crim.dr&&S.crim.dr.on&&S.crim.dr.riv,t:'Een concurrent',x:()=>`${D27().riv.n} verkoopt ineens in jouw gebied, en goedkoper. Je klanten beginnen over te lopen.`,ch:[
 ['🤝 Het gebied delen',()=>{const d=D27();d.kl=Math.round(d.kl*.7);d.riv.peace=1;return `Je spreekt af wie welke straten krijgt. Je verliest klanten, maar het blijft rustig.`}],
 ['😠 Hem afschrikken',()=>{const d=D27();kar(-4);if(chance(.4+(CR().sk.intim||10)/250+d.run*.04)){d.riv=null;repAdd(4);skUp(['intim'],3);return `Je laat ${pick(['zijn ruiten','zijn scooter','zijn voordeur'])} een bezoekje brengen. Hij is verdwenen.`}d.kl=Math.round(d.kl*.8);return 'Hij laat zich niet bang maken. Je verliest klanten.'}],
 ['👊 Het uitvechten',c=>({go:()=>fightFlow({foe:{first:D27().riv.n,sk:ri(30,75),hp:ri(80,100)},title:'Strijd om de straat',cat:'Drugshandel',next:processQ,kill:()=>{S.crim.heat=Math.min(100,(S.crim.heat||0)+30)},end:res=>{const d=D27();S.crim.heat=Math.min(100,(S.crim.heat||0)+10);if(res==='win'){d.riv=null;repAdd(6);return 'Je wint. Dit is jouw gebied. Iedereen weet het nu.'}d.kl=Math.round(d.kl*.6);return 'Je verliest. Een groot deel van je klanten koopt voortaan bij hem.'}})})],
 ['📞 Hem anoniem aangeven',()=>{const d=D27();kar(-3);if(chance(.55)){const n=d.riv.n;d.riv=null;return `Een week later wordt ${n} opgepakt. Niemand weet wie hem heeft verraden. Hoop je.`}d.wr={n:d.riv.n,y:year()};return 'De politie doet niets. En hij hoort van iemand dat jij gebeld hebt.'}]]});
E('d27_schuld',{sys:1,need:()=>!inJail()&&S.crim.dr&&S.crim.dr.debt>0,t:'Je leverancier wil zijn geld',x:()=>{const d=D27(),s=SUP27[d.dTo]||SUP27.henk;return `${s[0]} staat ineens naast je. "${fmt(d.debt)}. Nu."`},ch:[
 ['💶 Betalen',()=>{const d=D27();if(!canPay(d.debt))return debt27('Je hebt het niet. ');payDirty(d.debt);d.debt=0;return 'Je betaalt. Hij telt het na en vertrekt zonder iets te zeggen.'}],
 ['🙏 Om uitstel vragen',()=>{const d=D27();if(chance(.45+(d.sup[d.dTo]||0)*.05)){d.dueY=year()+1;d.debt=Math.round(d.debt*1.25);return `"Nog één jaar. Met rente." Je schuld is nu ${fmt(d.debt)}.`}return debt27('"Uitstel? Grappig." ')}],
 ['🤷 Niet betalen',()=>debt27('')]]});
function debt27(pre){const d=D27();const s=SUP27[d.dTo]||SUP27.henk;hea(-ri(15,35));hap(-10);d.inv={};d.debt=0;d.sup[d.dTo]=0;L(`${s[0]} liet je in elkaar slaan om een drugsschuld.`,'bad');
  return `${pre}Een paar dagen later wachten twee mannen je op. Je ligt een week in het ziekenhuis, en je voorraad is weg. ${s[0]} levert je voorlopig niets meer op de pof.`}
E('d27_wraak',{sys:1,need:()=>!inJail()&&S.crim.dr&&S.crim.dr.wr,t:'Wraak',x:()=>`${D27().wr.n} is je niet vergeten. ${pick(['Er staat een auto voor je deur met de motor aan.','Iemand heeft een foto van je voordeur gestuurd.','Je ziet twee mannen naar je kijken bij de supermarkt.'])}`,ch:[
 ['🏃 Een tijd onderduiken',()=>{const d=D27();d.wr=null;d.kl=Math.round(d.kl*.6);hap(-4);return 'Je slaapt een paar maanden bij een vriend in een andere stad. Als je terugkomt, is het stil. Een deel van je klanten is weg.'}],
 ['💶 Afkopen',()=>{const d=D27();const k=Math.round(15000*(S.cpi||1));if(!canPay(k))return wr27('Je hebt het geld niet. ');payDirty(k);d.wr=null;return `Je laat via via ${fmt(k)} bezorgen. Het is voorbij.`}],
 ['👊 Terugvechten',()=>({go:()=>fightFlow({foe:{first:D27().wr.n,sk:ri(40,80),hp:ri(80,100)},title:'Wraak',cat:'Drugshandel',next:processQ,end:res=>{const d=D27();d.wr=null;S.crim.heat=Math.min(100,(S.crim.heat||0)+15);if(res==='win'){repAdd(5);return 'Je wint. Hij laat je voortaan met rust.'}hea(-ri(10,25));return 'Je verliest het gevecht. Hij laat je voortaan met rust, maar je draagt de littekens nog jaren.'}})})]]});
function wr27(pre){const d=D27();d.wr=null;hea(-ri(15,35));d.inv=d.house?{}:d.inv;hap(-8);return `${pre}Ze vinden je toch. Je ligt een week in het ziekenhuis.${d.house?' En je stashhouse is leeggehaald.':''}`}

// ---------- 27.5 rippen ----------
function rip27(){const d=D27();S.acts.rip27=1;const tg=[['🅿️','Een overdracht op een parkeerplaats','Twee dealers ruilen een tas geld voor een tas spul',1.1,['coke','pillen'],[20000,90000]],['🛵','Een koerier op een scooter','Snel, alleen, met een rugzak',.8,['wiet','pillen'],[3000,15000]],
   ['🏚️','Het stashhouse van '+(d.riv?d.riv.n:pick(RIV27)),'Veel spul, maar er is altijd iemand thuis',1.35,['wiet','coke','heroine'],[10000,60000]]];
  ch27('Wie ga je rippen?','🎯','Een andere dealer beroven. Die gaat niet naar de politie, maar wel naar jou.',tg.map(t=>({t:`${t[0]} ${t[1]}`,s:t[2],on:()=>how(t)})),false);
  function how(t){ch27(t[1],t[0],'Hoe pak je het aan?',[
   {t:'🔫 Met wapens, snel en hard',s:`Intimideren ${CR().sk.intim||10}% · het kan uit de hand lopen`,on:()=>mom(t,'hard',.6+(CR().sk.intim||10)/250)},
   {t:'🎭 Doen alsof je komt kopen',s:`Praten ${S.sk.sociaal||0}%`,on:()=>mom(t,'list',.5+(S.sk.sociaal||0)/220)},
   ...(t[0]==='🏚️'?[{t:'🤫 Inbreken als er niemand is',s:`Sluipen ${CR().sk.sluip||10}%`,on:()=>mom(t,'stil',.55+(CR().sk.sluip||10)/250)}]:[])],false)}
  function mom(t,way,p){const ev=pick([['Hij trekt een mes','🔪','De dealer trekt een mes en komt op je af.'],['Er komt een auto aan','🚗','Achter je draait een auto de parkeerplaats op. Zwarte ramen.'],['Er is meer volk dan gedacht','👥','Uit het niets staan er nog twee jongens naast hem.'],['Politie in de buurt','🚓','In de verte hoor je een sirene. Komt die hierheen?']]);
    ch27(ev[0],ev[1],ev[2],[
     {t:'💥 Doorzetten',s:'Pak wat je kunt',on:()=>end(t,way,p-.08,1,'door')},
     {t:'🏃 Grijpen en wegwezen',s:'Minder buit, sneller weg',on:()=>end(t,way,p+.1,.5,'weg')},
     ...(way==='hard'?[{t:'🔫 Een waarschuwingsschot',s:'Iedereen bevriest. Of niet.',on:()=>end(t,way,p+.05,1,'schot')}]:[])],false)}
  function end(t,way,p,lf,how){const ok=chance(clamp(p,.1,.9));skUp([way==='stil'?'sluip':'intim'],2);
    if(!ok){if(how==='schot'&&chance(.25)){kar(-25);L('Bij een ripdeal viel een dode.','bad big');closeSheet();Q.push({id:'s_arrest',c:{w:'Overval op een drugsdealer met dodelijke afloop',m:ri(120,200),minor:false,fine:0}});processQ();return}
      if(chance(.5)){hea(-ri(10,30));d.wr={n:pick(RIV27),y:year()};doAct('Rippen',()=>'Het loopt helemaal mis. Je komt er met verwondingen vanaf, zonder buit. En nu weten ze wie je bent.',true,'🩸');return}
      closeSheet();Q.push({id:'s_arrest',c:{w:'Overval op een drugsdealer',m:ri(24,60),minor:false,fine:0}});processQ();return}
    doAct('Rippen',()=>{const g=Math.round(ri(t[5][0],t[5][1])*lf*(S.cpi||1));const p_=pick(t[4]);const n=Math.round((['coke','heroine'].includes(p_)?ri(100,500):ri(500,2500))*lf);dirtyIn(g,1);addInv(p_,n,ri(55,85));d.on=1;repAdd(8);S.crim.heat=Math.min(100,(S.crim.heat||0)+12);kar(-6);
      if(chance(how==='weg'?.3:.5))d.wr={n:t[0]==='🏚️'&&d.riv?d.riv.n:pick(RIV27),y:year()};
      let x=how==='schot'?(chance(.3)?'Het schot ketst af op de muur. Iedereen ligt plat. ':'Het schot raakt een autoband. Iedereen bevriest. '):'';
      return `${x}Je gaat ervandoor met ${fmt(g)} en ${n} ${DRUG27[p_][2]} ${DRUG27[p_][0].toLowerCase()}.${d.wr?' Iemand heeft je gezicht gezien.':''}`},true,'🎯')}}

// ---------- jaarlijks ----------
F8.year.push(()=>{if(!S.alive||!S.crim||!S.crim.dr)return;const d=D27();if(!d.on)return;
  if(inJail()){d.kl=Math.round(d.kl*.5);d.run=Math.max(0,d.run-1);return}
  if(d.house){const hc=Math.round(9000*(S.cpi||1));if(canPay(hc))payDirty(hc);else{d.house=0;L('Je kunt het stashhouse niet meer betalen. Je voorraad gaat mee naar huis.','bad')}}
  if(d.run){const rc=Math.round(6000*(S.cpi||1))*d.run;if(canPay(rc))payDirty(rc);else{d.run=Math.max(0,d.run-1)}}
  let g=0,sold={},bud=0;if(d.area&&invUnits()){bud=(d.kl+d.run*12)*ri(900,1500)*(S.cpi||1);[g,sold]=sell27(bud);if(g){const cut=Math.round(g*Math.min(.4,d.run*.08));dirtyIn(g-cut,1);d.tot+=g-cut;S.crim.heat=Math.min(100,(S.crim.heat||0)+4+d.run*2);repAdd(Math.min(10,Math.round(g/5000/(S.cpi||1))+1))}}
  const aq=Object.keys(d.inv).length?Object.values(d.q).reduce((a,b)=>a+b,0)/Object.values(d.q).length:60;
  // klanten die te vaak misgrijpen gaan naar een ander; goed spul en loopjongens trekken nieuwe klanten
  if(d.area){const short=!bud||g<bud*.5;d.kl=Math.max(0,Math.round(d.kl*(short?.8:aq<35?.85:1.08)+(short?0:(aq>=70?ri(2,4):ri(0,2))+d.run)))}
  if(g)L(`Je drugshandel: ${soldTxt27(sold)} verkocht, ${fmt(g)} omzet. ${d.kl} vaste klanten.`,'sys');
  if(d.kl>=60&&!S.flags.dr27ms){S.flags.dr27ms=1;MS('Had een eigen drugsimperium',2)}
  // één gebeurtenis per jaar: schuld, wraak, inval of concurrent
  if(d.debt&&year()>=d.dueY)Q.push({id:'d27_schuld',c:{}});
  else if(d.wr&&chance(.5))Q.push({id:'d27_wraak',c:{}});
  else if(chance(clamp((S.crim.heat||0)/350+invUnits()/40000+d.run*.025+(d.leak||0)*.08,0,.45))){d.leak=0;Q.push({id:'d27_inval',c:{}})}
  else if(d.area&&!d.riv&&d.kl>=8&&chance(.3)){d.riv={n:pick(RIV27),y:year()};Q.push({id:'d27_rivaal',c:{}})}
  else if(d.riv&&!d.riv.peace&&chance(.25))Q.push({id:'d27_rivaal',c:{}})});
// ---------- aansluiten op het misdaadscherm ----------
crRow=(f=>function(s,cr){f.apply(this,arguments);if(cr.id==='smokkel'){const d=S.crim.dr;row(s,{ic:'💊',t:'Drugshandel',s:ageY()<16?'Vanaf 16 jaar':d&&d.on?`${d.kl} vaste klanten · voorraad ${fmt(invVal())}`:'Je eigen handel: inkopen, een gebied, loopjongens',dis:ageY()<16,dots:true,on:()=>openSheet('Drugshandel',sheetDrugs,true)})}})(crRow);
