/* ================= FASE 28: politie en recherche =================
   Keuzes Thijmen: strengheid per land verschillend; vluchten naar het buitenland mag, met Interpol en uitlevering.
   28.1 strengheid per land (POL28): pakkans, straffen, drugsstraffen, jury, uitlevering, omkoopbaarheid
   28.2 je dossier (S.crim.dos): bewijs dat zich opstapelt (getuigen, camerabeelden, tips, taps, informant, DNA) tot de politie toeslaat (p28_inval)
   28.3 advocaat kiezen (S.crim.adv28), bewijs laten verdwijnen, kroongetuige worden (en dan vijanden: p28_wraak)
   28.4 vluchten naar het buitenland (S.crim.fled), een nieuwe identiteit, Interpol en uitlevering (p28_interpol) */

// ---------- 28.1 strengheid per land ----------
// pak: pakkans, straf: straffen, dr: extra voor drugs, jury, uit: kans op uitlevering als je hierheen vlucht, kp: omkoopbaar
const POL28={NL:{pak:1,straf:1,dr:1,uit:1,kp:.25,n:'de Nederlandse politie'},BE:{pak:.95,straf:1,dr:1,uit:1,kp:.3,n:'de Belgische federale politie'},DE:{pak:1.05,straf:1.05,dr:1.05,uit:1,kp:.2,n:'de Duitse Kriminalpolizei'},
  UK:{pak:1.05,straf:1.15,dr:1.1,jury:1,uit:.9,kp:.2,n:'Scotland Yard'},US:{pak:1.1,straf:1.6,dr:1.3,jury:1,uit:.9,kp:.3,n:'de FBI'},CA:{pak:1,straf:1.1,dr:1,jury:1,uit:.9,kp:.2,n:'de RCMP'},
  FR:{pak:1,straf:1.1,dr:1.1,uit:.9,kp:.3,n:'de Police nationale'},IT:{pak:.9,straf:1.1,dr:1,uit:.8,kp:.5,n:'de Carabinieri'},ES:{pak:.95,straf:1.05,dr:1,uit:.8,kp:.4,n:'de Guardia Civil'},
  AU:{pak:1.05,straf:1.2,dr:1.2,jury:1,uit:.85,kp:.2,n:'de Australian Federal Police'},JP:{pak:1.3,straf:1.35,dr:1.5,uit:.6,kp:.1,n:'de Japanse politie'},
  BR:{pak:.75,straf:1.2,dr:1.1,uit:.35,kp:.75,n:'de Policia Federal'},MX:{pak:.7,straf:1.1,dr:1,uit:.45,kp:.8,n:'de Mexicaanse federale politie'},ZA:{pak:.8,straf:1.1,dr:1,uit:.5,kp:.6,n:'de Zuid-Afrikaanse politie'},
  TR:{pak:1,straf:1.3,dr:1.3,uit:.45,kp:.5,n:'de Turkse politie'},MA:{pak:.9,straf:1.2,dr:1.3,uit:.3,kp:.6,n:'de Marokkaanse politie'},ID:{pak:1.05,straf:1.5,dr:2,uit:.4,kp:.6,n:'de Indonesische politie'}};
const pol28=(cc)=>POL28[cc||(S&&S.p&&S.p.country)]||POL28.NL;
const strictTxt=P=>P.pak>=1.15?'heel streng':P.pak>=1.02?'streng':P.pak>=.9?'gemiddeld':'niet zo streng';
// de pakkans van elk misdrijf volgt het land waar je woont
for(const c of CRIMES){const ds=Object.getOwnPropertyDescriptor(c,'p');if(!ds||ds.get)continue;const p0=c.p;let set=null;Object.defineProperty(c,'p',{configurable:true,enumerable:true,get(){return (set!=null?set:p0)*pol28().pak},set(v){set=v/pol28().pak}})}
// straffen volgen het land (en drugs soms extra); een vaste advocaat helpt
jail=(f=>function(m,w,...r){if(typeof m==='number'&&S&&S.p){const P=pol28();let x=P.straf;if(/drug|dealen|smokkel|opium/i.test(w||''))x*=P.dr;const a=S.crim&&S.crim.adv28;if(a===1)x*=.93;if(a===2)x*=.85;m=Math.max(1,Math.round(m*x));const d=S.crim&&S.crim.dos;if(d&&d.ev){d.ev=Math.max(0,d.ev-25);d.it=d.it.slice(2)}}return f.call(this,m,w,...r)})(jail);// het bewijs voor deze zaak is gebruikt
if(EV.s_trial){const x0=EV.s_trial.x;EV.s_trial.x=c=>{let t=(typeof x0==='function'?x0(c):x0);const P=pol28();if(P.jury&&S.p.country!=='US')t+=' Een jury beslist over je schuld.';if(S.p.country==='JP')t+=' In Japan wordt bijna iedereen veroordeeld.';return t}}

// ---------- 28.2 het dossier ----------
const DOS28={getuige:['👁️','Een getuige','heeft je gezien en wil een verklaring afleggen',[10,20]],camera:['📹','Camerabeelden','van een bewakingscamera, net scherp genoeg',[10,25]],tip:['📞','Een anonieme tip','bij de tiplijn van de politie',[5,15]],
  tap:['🎧','Een telefoontap','ze luisteren al weken mee',[15,25]],informant:['🐀','Een informant','iemand uit je eigen kring praat met de recherche',[20,30]],dna:['🧬','DNA-sporen','op een plek waar je niet had mogen zijn',[15,25]]};
function DOS(){const d=S.crim.dos||(S.crim.dos={ev:0,it:[]});d.it=d.it||[];return d}
function dosAdd(k,why){const d=DOS(),T=DOS28[k];const v=ri(T[3][0],T[3][1]);d.it.push({k,v,y:year(),w:why||''});if(d.it.length>12)d.it.shift();d.ev=clamp(d.ev+v);return v}
function dosSrc(){const C=S.crim,dr=C.dr,out=['getuige','camera','tip'];if((dr&&dr.on)||C.org)out.push('tap');if((dr&&dr.run)||(C.org&&C.org.mem&&C.org.mem.length)||((C.h25||{}).bt||[]).length)out.push('informant');if((C.open||[]).some(o=>o.h25)||(C.st26||[]).length)out.push('dna');return out}
F8.year.push(()=>{if(!S.alive||!S.crim)return;const C=S.crim;
  // 28.4 Interpol zoekt naar wie gevlucht is
  if(C.fled&&!inJail()){const f=C.fled;const p=.22*pol28().uit*(CR().pas?.55:1)*(C.alias?.35:1)*(year()-f.y<=1?1.2:1);if(chance(p))Q.push({id:'p28_interpol',c:{}});}
  if(C.krg&&!C.krg.wp&&!inJail()){C.krg.f=(C.krg.f||0)+1;if(C.krg.f<=8&&chance(.22))Q.push({id:'p28_wraak',c:{}})}// acht vrije jaren lang kans op wraak
  if(inJail()||C.fled)return;const d=DOS();const heat=C.heat||0,open=(C.open||[]).length;
  const p=clamp(heat/130+open*.04+((C.dr&&C.dr.on)?.08+(C.dr.run||0)*.06+Math.min(.15,(C.dr.kl||0)/200):0)+(C.org?.08:0),0,.85)*pol28().pak*(C.alias?.5:1);
  let added=0;if(chance(p)){added+=dosAdd(pick(dosSrc()));if(chance(p/2))added+=dosAdd(pick(dosSrc()))}
  if(!added&&heat<15&&d.ev>0){d.ev=Math.max(0,d.ev-8);d.it=d.it.filter(x=>year()-x.y<6)}
  if(d.ev>=100&&!C.dosQ){C.dosQ=year();Q.push({id:'p28_inval',c:{}})}else if(d.ev<100)C.dosQ=0});
function dosMonths(){const C=S.crim;const o=(C.open||[]).reduce((a,x)=>a+(x.m||12),0);return Math.max(12,Math.min(240,Math.round(o*.8+DOS().ev/4)))}
E('p28_inval',{sys:1,need:()=>!inJail()&&!S.crim.fled,t:'De recherche slaat toe',x:()=>`${cap(pol28().n)} heeft genoeg bewijs verzameld. Om vijf uur 's ochtends staan ze met een arrestatieteam voor je deur. Je dossier zit vol: ${DOS().it.slice(-3).map(x=>DOS28[x.k][1].toLowerCase()).join(', ')}.`,ch:[
 ['🙌 Meegaan',()=>{const m=dosMonths(),w=dosWhat();dosClear();Q.push({id:'s_trial',c:{w,m}});return 'Je gaat mee. In de auto zegt niemand iets.'}],
 ['🏃 Vluchten via de achterkant',()=>{if(chance(.3)){S.crim.wanted=true;S.crim.heat=100;return 'Je springt over de schutting en verdwijnt. Je bent nu voortvluchtig. Misschien wordt het tijd om het land uit te gaan.'}const m=Math.round(dosMonths()*1.15),w=dosWhat();dosClear();Q.push({id:'s_trial',c:{w,m}});return 'In de achtertuin staan ook agenten. Verzet bij aanhouding komt erbij.'}]]});
function dosWhat(){const C=S.crim;const o=(C.open||[]).map(x=>x.w);return o.length?`${o[0].toLowerCase()}${o.length>1?` en ${o.length-1} andere ${o.length===2?'zaak':'zaken'}`:''}`:'deelname aan een criminele organisatie'}
function dosClear(){const d=DOS();d.ev=0;d.it=[];S.crim.open=[];S.crim.heat=Math.max(0,(S.crim.heat||0)-30)}

// ---------- 28.3 dossier, advocaat, kroongetuige ----------
const ADV28=[['🧑‍⚖️','Pro-deoadvocaat','Gratis. Doet wat hij kan, en dat is niet veel.',0],['💼','Een vaste advocaat','Kent je zaken. Je straffen vallen 7% lager uit.',4000],['🎩','Een topadvocaat','De beste die er is. 15% kortere straffen en hij kent iedereen.',25000]];
function sheetDossier(el){const d=DOS(),P=pol28(),C=S.crim,a=ageY();
  card(el,`<h3>📁 Je dossier</h3><div class="stat"><span>Bewijs tegen jou</span><span></span><span class="v">${d.ev}%</span>${bar(d.ev,d.ev>70?'var(--bad)':d.ev>40?'var(--warn)':'var(--good)')}</div>${kv([['Politie hier',`${P.n} · ${strictTxt(P)}`],['Straffen',P.straf>=1.35?'heel zwaar':P.straf>=1.1?'zwaar':'gemiddeld'],['Onopgeloste zaken',(C.open||[]).length],...(C.fled?[['Gevlucht uit',COUNTRIES[C.fled.from].n]]:[]),...(C.alias?[['Nieuwe identiteit',C.alias]]:[])])}<span class="muted">${d.ev>=100?'De recherche kan elk moment toeslaan.':d.ev>=60?'Ze komen dichtbij.':d.ev?'Ze weten iets, maar nog niet genoeg.':'Er ligt niets tegen je.'} Zit het dossier vol, dan valt de politie binnen.</span>`);
  if(d.it.length){const s=sec(el,'Wat ze hebben');for(const x of d.it.slice().reverse()){const T=DOS28[x.k];row(s,{ic:T[0],t:T[1],s:`${T[2]} · ${x.y} · +${x.v}%`,dots:true,on:()=>fix28(x)})}}
  const s=sec(el,'Iets doen');
  row(s,{ic:'👮',t:'Bewijs laten verdwijnen',s:!hasCon('agent')?'Daarvoor heb je een corrupte agent nodig (contact)':`${fmt(Math.round(15000*(S.cpi||1)))} · een flink stuk van je dossier raakt kwijt`,dis:!hasCon('agent')||!d.ev||!!S.acts.dos28,dots:true,on:()=>doAct('Bewijs kwijt',()=>{S.acts.dos28=1;const k=Math.round(15000*(S.cpi||1));if(!canPay(k))return 'Je hebt het geld niet.';payDirty(k);
    if(chance(.1)){dosAdd('informant','je agent');delete CR().con.agent;return 'Je agent wordt zelf betrapt. Hij vertelt meteen wie hem betaalde. Dat maakt je dossier alleen maar dikker.'}const big=d.it.sort((a,b)=>b.v-a.v)[0];d.it=d.it.filter(x=>x!==big);d.ev=Math.max(0,d.ev-30);return `Een doos met bewijs raakt "per ongeluk" kwijt in het archief. Je dossier is een stuk dunner.`},true,'👮')});
  const al=C.adv28||0;row(s,{ic:ADV28[al][0],t:`Advocaat: ${ADV28[al][1]}`,s:'Kies wie je bijstaat bij de rechter',dots:true,on:()=>modal({title:'Je advocaat',em:'⚖️',cat:'Politie en justitie',text:'Een vaste advocaat kost elk jaar geld, maar je straffen vallen lager uit.',choices:opts(ADV28.map(([e,n,dsc,k],i)=>({t:`${e} ${n}${k?' · '+fmt(Math.round(k*(S.cpi||1)))+' per jaar':''}`,s:dsc,cls:i===al?'cur':'',on:()=>{C.adv28=i;closeModal();toast(`${n} staat voor je klaar`);refreshSheet()}})))})});
  row(s,{ic:'✈️',t:C.fled?'Verder vluchten':'Vluchten naar het buitenland',s:C.fled?'Naar een ander land':C.wanted||d.ev>=50||(C.open||[]).length?'Weg voordat ze je vinden':'Daar is nu geen reden voor',dis:!C.fled&&!C.wanted&&d.ev<50&&!(C.open||[]).length||a<18||inJail(),dots:true,on:flee28});
  row(s,{ic:'🪪',t:'Een nieuwe identiteit',s:C.alias?`Je heet nu ${C.alias}`:hasCon('vervalser')?`Via je vervalser · ${fmt(Math.round(20000*(S.cpi||1)))}`:'Daarvoor heb je een vervalser nodig (contact)',dis:!!C.alias||!hasCon('vervalser')||a<18,dots:true,on:alias28})}
function fix28(x){const d=DOS(),T=DOS28[x.k];const rm=t=>{d.it=d.it.filter(y=>y!==x);d.ev=Math.max(0,d.ev-x.v);return t};
  const A={getuige:[{t:'😠 De getuige "overtuigen"',s:'Hij trekt zijn verklaring misschien in. Of jij krijgt er een zaak bij.',on:()=>doAct('Getuige',()=>{kar(-8);if(chance(.55+(CR().sk.intim||10)/300))return rm('Na een bezoekje weet de getuige het ineens niet meer zo zeker.');dosAdd('getuige');S.crim.open.push({w:'Getuigenintimidatie',m:ri(6,24),a:ageY()});return 'De getuige gaat meteen naar de politie. Nu ligt er nog meer tegen je.'},true,'😠')}],
    tap:[{t:'📱 Je telefoon in de gracht gooien',s:`${fmt(Math.round(400*(S.cpi||1)))} voor een nieuwe`,on:()=>doAct('Telefoon',()=>{const k=Math.round(400*(S.cpi||1));if(!canPay(k))return 'Je hebt geen geld voor een nieuwe telefoon.';payDirty(k);return rm('Plons. Vanaf nu bel je met een prepaid telefoon die je elke maand vervangt.')},true,'📱')}],
    informant:[{t:'🔍 De informant zoeken',s:'Als je de verkeerde kiest, verlies je iemand die wel trouw was',on:()=>doAct('Informant',()=>{if(chance(.5)){const dr=S.crim.dr;if(dr&&dr.run)dr.run--;return rm('Je stelt een val met nepinformatie. Alleen bij hem komt die terug. Hij is uit je kring verdwenen.')}const dr=S.crim.dr;if(dr&&dr.run)dr.run--;else if(S.crim.org&&S.crim.org.mem&&S.crim.org.mem.length)S.crim.org.mem.pop();return 'Je beschuldigt de verkeerde. Hij vertrekt woedend, en de echte informant praat gewoon door.'},true,'🔍')}],
    camera:[{t:'🧢 Je uiterlijk veranderen',s:'Andere kleren, haar eraf, baard erbij',on:()=>doAct('Uiterlijk',()=>{if(chance(.45))return rm('Op de beelden lijk je ineens niet meer zo op jezelf.');return 'Je ziet er anders uit, maar je loopje herkennen ze nog steeds.'},true,'🧢')}],
    tip:[{t:'🤷 Niets aan te doen',s:'Een tip blijft een tip',on:()=>{}}],dna:[{t:'🤷 Niets aan te doen',s:'DNA liegt niet',on:()=>{}}]}[x.k]||[];
  modal({title:T[1],em:T[0],cat:'Je dossier',text:`${T[1]}: ${T[2]}. Dit telt voor ${x.v}% mee.`,choices:opts(A.map(c=>({...c,on:()=>{closeModal();c.on()}})))})}
// kroongetuige worden: bij de rechtszaak, als je iets te vertellen hebt
const krgOk=()=>!!(S.crim.org||(S.crim.dr&&S.crim.dr.on)||((S.crim.h25||{}).bt||[]).length||(S.crim.heists||0)>0);
if(EV.s_trial)EV.s_trial.ch.push(['🗣️ Kroongetuige worden',c=>{const m=Math.max(1,Math.round(c.m*.3));S.crim.krg={y:year()};kar(-4);
  const who=S.crim.org?S.crim.org.name:S.crim.dr&&S.crim.dr.on?'je leveranciers':'je oude crew';if(S.crim.org&&S.crim.org.type==='maffia')S.crim.org=null;if(S.crim.dr){S.crim.dr.sup={};S.crim.dr.on=0}
  qNext({id:'p28_bescherming',c:{}});jail(m,c.w+' (kroongetuige)');return `Je vertelt alles over ${who}. In ruil krijg je maar ${m} maanden. Maar vanaf nu heb je vijanden.`},c=>krgOk()&&!S.crim.krg&&ageY()>=18]);
E('p28_bescherming',{sys:1,t:'Getuigenbescherming',x:'Justitie biedt je getuigenbescherming aan: na je straf een nieuwe naam, een nieuwe stad, en nooit meer contact met je oude leven.',ch:[
 ['🛡️ Aannemen',()=>{const C=S.crim;C.krg.wp=1;C.alias=`${pick(['Jan','Mark','Linda','Sanne','Peter','Eva','Tom','Ilse'])} ${pick(['Visser','de Wit','Mulder','Bos','Smit','Meijer'])}`;if(C.cr)C.cr.con={};C.org=null;return `Je bent nu officieel iemand anders: ${C.alias}. Al je contacten in de onderwereld ben je kwijt.`}],
 ['🙅 Weigeren',()=>'Je houdt je eigen naam. Je moet voortaan wel over je schouder kijken.']]});
E('p28_wraak',{sys:1,need:()=>!inJail()&&S.crim.krg&&!S.crim.krg.wp,t:'Ze zijn je niet vergeten',x:()=>`${pick(['Een auto rijdt al dagen achter je aan.','Er ligt een dode rat op je deurmat.','Iemand heeft "verrader" op je voordeur gespoten.'])} De mensen tegen wie je hebt getuigd, willen wraak.`,ch:[
 ['🏃 Verhuizen naar een andere stad',()=>{S.p.city=pick(COUNTRIES[S.p.country].cities.filter(c=>c!==S.p.city))||S.p.city;cash(-Math.round(5000*(S.cpi||1)));hap(-5);if(chance(.6)){S.crim.krg.f=99;return `Je pakt je spullen en verhuist naar ${S.p.city}. Het wordt stil.`}return `Je verhuist naar ${S.p.city}. Een paar maanden later zie je dezelfde auto weer.`}],
 ['👮 Naar de politie',()=>{if(chance(.5)){S.crim.krg.wp=1;return 'Ze nemen je alsnog op in de getuigenbescherming.'}return 'Ze maken een rapport. Meer niet.'}],
 ['🤞 Niets doen',()=>{if(chance(.45)){hea(-ri(15,40));hap(-12);L('Je werd aangevallen door mensen tegen wie je had getuigd.','bad');return 'Op een avond wachten ze je op. Je overleeft het, maar het scheelde niet veel.'}return 'Het blijft bij dreigen. Voor nu.'}]]});

// ---------- 28.4 vluchten, nieuwe identiteit, Interpol ----------
// verhuizen naar een ander land zonder de gewone emigratietekst (die gaat over je carrière)
function move28(k){const n=S.log.length,ms=S.ms.length;emigrate(k);S.log.splice(n);S.ms.splice(ms)}
function flee28(){const cur=S.p.country;const list=Object.keys(COUNTRIES).filter(k=>k!==cur&&POL28[k]).sort((a,b)=>POL28[a].uit-POL28[b].uit);
  modal({title:'Waarheen?',em:'✈️',cat:'Vluchten',text:`Hoe minder een land samenwerkt met Interpol, hoe kleiner de kans dat ze je terugsturen. Vluchten kost je je huis, je auto en je baan.${CR().pas?' Met je valse paspoort kom je makkelijker de grens over.':''}`,choices:opts(list.map(k=>{const P=POL28[k];
    return {t:`${COUNTRIES[k].n}`,s:P.uit<=.45?'Werkt nauwelijks mee aan uitlevering':P.uit<=.8?'Levert soms uit':'Levert bijna altijd uit',on:()=>{closeModal();go(k)}}}))});
  function go(k){if(!CR().pas&&chance(.2+(S.crim.heat||0)/400)){doAct('Vluchten',()=>{const m=dosMonths()+12,w=dosWhat();dosClear();Q.push({id:'s_trial',c:{w,m}});return 'Op het vliegveld gaat je paspoort door de scanner. Twee marechaussees vragen of je even mee wilt komen.'},true,'🛂');return}
    const from=S.crim.fled?S.crim.fled.from:cur;const ev=DOS().ev;doAct('Vluchten',()=>{move28(k);const C=S.crim;C.fled={from,y:year(),ev,m:dosMonths(),w:dosWhat()};C.wanted=false;C.heat=Math.round((C.heat||0)*.3);DOS().ev=0;DOS().it=[];if(C.dr)C.dr.on=0;MS(`Vluchtte naar ${COUNTRIES[k].n}`,1);hap(-6);
      return `Je pakt één koffer en neemt de eerste vlucht naar ${COUNTRIES[k].n}. Je huis, je auto en je baan laat je achter. Vanaf nu kijk je elke dag over je schouder.`},true,'✈️')}}
function alias28(){const k=Math.round(20000*(S.cpi||1));doAct('Nieuwe identiteit',()=>{if(!canPay(k))return 'Je hebt het geld niet.';payDirty(k);const C=S.crim;C.alias=`${pick(['Jan','Mark','Linda','Sanne','Peter','Eva','Tom','Ilse','Rick','Noor'])} ${pick(['Visser','de Wit','Mulder','Bos','Smit','Meijer','Dekker','Brouwer'])}`;CR().pas=1;DOS().ev=Math.round(DOS().ev*.5);
  return `Je vervalser regelt een paspoort, een rijbewijs en een geboorteakte. Voor de buitenwereld heet je vanaf nu ${C.alias}.`},true,'🪪')}
E('p28_interpol',{sys:1,need:()=>!inJail()&&S.crim.fled,t:'Interpol',x:()=>`Twee mannen in pak staan voor je deur, samen met de lokale politie. Interpol heeft je gevonden. ${COUNTRIES[S.crim.fled.from].n} vraagt om je uitlevering.`,ch:[
 ['🤝 Meewerken aan je uitlevering',()=>{const f=S.crim.fled;S.crim.fled=null;move28(f.from);Q.push({id:'s_trial',c:{w:f.w,m:Math.round(f.m*.9)}});return `Je wordt op een vliegtuig terug naar ${COUNTRIES[f.from].n} gezet. Voor de rechter telt het mee dat je hebt meegewerkt.`}],
 ['⚖️ Vechten tegen je uitlevering',()=>{const k=Math.round(30000*(S.cpi||1));const f=S.crim.fled;if(!canPay(k))return ext28('Je hebt geen geld voor een advocaat. ');payDirty(k);if(chance(1-pol28().uit*.6))return `Je advocaat (${fmt(k)}) wint de zaak. ${COUNTRIES[S.p.country].n} levert je niet uit. Voorlopig.`;return ext28(`Je advocaat (${fmt(k)}) verliest. `)}],
 ['🏃 Weer vluchten',()=>{if(chance(.45)){S.crim.fled.y=year();S.crim.heat=60;return 'Je springt uit het raam en verdwijnt. Je zult een nieuw land moeten zoeken.'}return ext28('Ze hebben het huis omsingeld. ')}]]});
function ext28(pre){const f=S.crim.fled;S.crim.fled=null;move28(f.from);Q.push({id:'s_trial',c:{w:f.w+' en vluchten',m:Math.round(f.m*1.2)}});return `${pre}Je wordt uitgeleverd aan ${COUNTRIES[f.from].n}.`}
// advocaatkosten elk jaar
F8.year.push(()=>{if(!S.alive||!S.crim)return;const a=S.crim.adv28;if(a){const k=Math.round(ADV28[a][3]*(S.cpi||1));if(canPay(k)){payDirty(k);if(typeof period!=='undefined'&&period&&period.out){period.out['Advocaat']=(period.out['Advocaat']||0)+k;period.exp+=k}}else{S.crim.adv28=0;L('Je kunt je advocaat niet meer betalen. Hij stopt.','bad')}}});

// ---------- in het misdaadscherm ----------
sheetCrime=(f=>function(el){const r=f.apply(this,arguments);const d=DOS(),C=S.crim,P=pol28();const s=sec(el,'Politie en justitie');
  row(s,{ic:'📁',t:'Je dossier',s:`Bewijs tegen jou: ${d.ev}%${d.it.length?` · ${d.it.length} ${d.it.length===1?'stuk':'stukken'}`:''} · politie hier: ${strictTxt(P)}`,dots:true,on:()=>openSheet('Je dossier',sheetDossier,true)});
  if(C.wanted||C.fled)row(s,{ic:'✈️',t:C.fled?`Gevlucht uit ${COUNTRIES[C.fled.from].n}`:'Je bent voortvluchtig',s:C.fled?'Interpol zoekt je':'Misschien moet je het land uit',dots:true,on:()=>openSheet('Je dossier',sheetDossier,true)});return r})(sheetCrime);
