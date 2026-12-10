/* ================= FASE 35: juridisch en per land =================
   35.1 gevangenissen per land: echte namen, regime en sfeer (PR35); de sfeer werkt elk jaar door op gezondheid en geluk
   35.2 doodstraf in de VS (keuze Thijmen: hard): bij moord kan de aanklager de doodstraf eisen; dodencel (J.ds35, type zwaar),
        hoger beroep, nieuw bewijs, een journalist, gratie; een executiedatum (j35_datum) en de laatste dag (j35_laatste)
   35.3 ziekenboeg en isoleer
   35.4 hoger beroep en cassatie met een advocaat naar keuze (J.ber35); verlof en enkelband (uit prison31) alleen waar het land dat kent */

// ---------- 35.1 per land ----------
// s: sfeer van −2 (keihard) tot +2 (mild); eb: enkelband mogelijk
const PR35={
 NL:{r:'Eenpersoonscel, dagprogramma met werk en scholing. Streng maar netjes.',s:1,eb:1},
 BE:{r:'Overvolle gevangenissen: vaak met z\'n tweeën of drieën op een cel.',s:0,eb:1,n:{gesloten:['Gevangenis van Haren','Gevangenis van Brugge','Gevangenis van Lantin','Gevangenis van Antwerpen'],zwaar:['Gevangenis van Brugge (zwaarbeveiligd)'],open:['Open centrum Ruiselede','Penitentiair landbouwcentrum Hoogstraten']}},
 DE:{r:'Ordelijk en strak geregeld. Werken is verplicht, de cellen zijn schoon.',s:1,eb:1,n:{gesloten:['JVA Tegel','JVA Stadelheim','JVA Moabit','JVA Werl'],zwaar:['JVA Stammheim','JVA Celle'],open:['Offener Vollzug Berlin','JVA Heidering (open)']}},
 UK:{r:'Oude Victoriaanse gebouwen, personeelstekort, veel uren op cel.',s:0,eb:1,n:{gesloten:['HMP Wandsworth','HMP Pentonville','HMP Strangeways','HMP Brixton'],zwaar:['HMP Belmarsh','HMP Long Lartin'],open:['HMP Ford','HMP Leyhill']}},
 US:{r:'Hard regime: bendes, geweld, weinig te doen. In sommige staten bestaat de doodstraf.',s:-1,eb:1,n:{gesloten:['Sing Sing','Folsom State Prison','Rikers Island','Attica'],zwaar:['ADX Florence','Pelican Bay'],open:['Federal Prison Camp Pensacola','Minimum security camp']}},
 CA:{r:'Rustig en gericht op terugkeer in de maatschappij.',s:1,eb:1,n:{gesloten:['Millhaven Institution','Collins Bay','Stony Mountain'],zwaar:['Special Handling Unit'],open:['Ferndale Institution']}},
 FR:{r:'Overvol en gespannen. Veel geweld op de luchtplaats.',s:-1,eb:1,n:{gesloten:['Fleury-Mérogis','La Santé','Les Baumettes'],zwaar:['Condé-sur-Sarthe','Vendin-le-Vieil'],open:['Centre de semi-liberté']}},
 IT:{r:'Overvolle cellen; voor maffialeden het strenge 41-bis-regime.',s:0,eb:1,n:{gesloten:['Rebibbia','San Vittore','Poggioreale'],zwaar:['Opera (41-bis)','L\'Aquila (41-bis)'],open:['Casa di lavoro']}},
 ES:{r:'Modules met eigen regels. Wie zich gedraagt krijgt snel meer vrijheid.',s:1,eb:1,n:{gesloten:['Soto del Real','Alcalá Meco','Modelo de Barcelona'],zwaar:['Herrera de La Mancha'],open:['Centro de Inserción Social']}},
 AU:{r:'Strenge regels, lange dagen op de luchtplaats in de hitte.',s:0,eb:1,n:{gesloten:['Long Bay','Silverwater','Port Phillip Prison'],zwaar:['Goulburn Supermax'],open:['Kirkconnell Correctional Centre']}},
 JP:{r:'Doodstil. Praten mag bijna nooit, alles gaat in de pas. Elke regel telt.',s:-1,eb:0,n:{gesloten:['Fuchu-gevangenis','Osaka-gevangenis','Yokohama-gevangenis'],zwaar:['Tokyo Detention House'],open:['Ichihara-jeugdgevangenis']}},
 BR:{r:'Extreem overvol. De bendes hebben het hier voor het zeggen.',s:-2,eb:0,n:{gesloten:['Papuda','Complexo de Bangu','Presídio Central'],zwaar:['Penitenciária Federal de Mossoró'],open:['Colônia Agrícola']}},
 MX:{r:'Bendes regelen bijna alles binnen de muren. Wie geld heeft, leeft beter.',s:-2,eb:0,n:{gesloten:['Reclusorio Norte','Puente Grande','Topo Chico'],zwaar:['El Altiplano'],open:['Centro de reinserción (open)']}},
 ZA:{r:'Overvol en gewelddadig; de nummerbendes bepalen de regels.',s:-2,eb:0,n:{gesloten:['Pollsmoor','Kgosi Mampuru II','Johannesburg Correctional Centre'],zwaar:['Ebongweni Super Maximum'],open:['Open afdeling Drakenstein']}},
 TR:{r:'Overvolle cellen en strenge bewakers.',s:-1,eb:0,n:{gesloten:['Silivri','Metris','Sincan'],zwaar:['Imralı'],open:['Açık Cezaevi']}},
 MA:{r:'Overvol, weinig voorzieningen. Familie brengt het eten.',s:-1,eb:0,n:{gesloten:['Oukacha','Gevangenis van Zaki','Gevangenis van Tanger'],zwaar:['Toulal'],open:['Landbouwcentrum']}},
 ID:{r:'Overvol en hard. Met geld en contacten regel je hier van alles.',s:-1,eb:0,n:{gesloten:['Cipinang','Kerobokan','Salemba'],zwaar:['Nusakambangan'],open:['Lapas Terbuka']}}};
const pr35=()=>PR35[S.p.country]||{r:'Een gewone gevangenis.',s:0,eb:1};
prisonName=(f=>function(t){const P_=pr35();if(P_.n&&P_.n[t])return pick(P_.n[t]);return f.apply(this,arguments)})(prisonName);
const SFEER35={'-2':'keihard','-1':'hard','0':'gewoon','1':'rustig','2':'mild'};

// ---------- 35.2 de doodstraf in de VS ----------
const DROW35=['San Quentin','Polunsky Unit, Texas','Florida State Prison','Holman, Alabama'];
EV.s_trial.x=(f=>function(c){let t=f.apply(this,arguments);try{if(S.p.country==='US'&&/^moord op/i.test(c.w||'')){if(c.ds35==null)c.ds35=chance((S.flags.moord||1)>=2?.65:.35)?1:0;if(c.ds35){S.crim.ds35w=c.w;t=String(t).replace(/De officier van justitie eist [^.]*\./,'De aanklager eist de doodstraf.')}else if(S.crim.ds35w===c.w)S.crim.ds35w=null}}catch(e){}return t})(EV.s_trial.x);
jail=(f=>function(m,w){const r=f.apply(this,arguments);try{const J=S.crim.jail;if(J&&w&&S.crim.ds35w&&S.crim.ds35w===w){S.crim.ds35w=null;drow35(J)}}catch(e){}return r})(jail);
function drow35(J){J.ds35={y0:ageY(),yrs:0,dat:0,ber:0,bew:0,pub:0,gr:0};J.type='zwaar';J.name=`Dodencel, ${pick(DROW35)}`;J.ppl=[];J.guards=[];J.cg=null;J.left=J.total=1200;J.askDown=1;J.rit=['lees','rust'];J.work=false;J.l33=J.left;
  L('De jury beslist: de doodstraf. Je wordt overgebracht naar de dodencel.','bad big');MS('Kreeg de doodstraf',0)}
const isDR=()=>!!(S.crim.jail&&S.crim.jail.ds35);
function commute35(why){const J=S.crim.jail;J.ds35=null;J.life35=1;J.name=prisonName('zwaar');J.left=J.total=1200;J.ppl=[];J.guards=[];J.cg=null;J.askDown=0;J.l33=J.left;L(`${why} Je doodvonnis wordt omgezet in levenslang.`,'good big');MS('Doodvonnis omgezet in levenslang',1);hap(15)}
function drowMenu35(el){const J=S.crim.jail,D=J.ds35;const cpi=S.cpi||1;
  card(el,`<h3>⚖️ Je doodvonnis</h3>${kv([['Vonnis','De doodstraf'],['In de dodencel',`${D.yrs} ${D.yrs===1?'jaar':'jaar'}`],['Executiedatum',D.dat?'Vastgesteld':'Nog niet'],['Publiciteit',['geen','een beetje','veel','enorm'][Math.min(3,D.pub)]]])}<span class="muted">Zolang er een beroep loopt, wordt er geen datum vastgesteld. Een gemiddelde zaak duurt in de VS meer dan tien jaar.</span>`);
  const s=sec(el,'Je zaak');const A=(ic,t,sub,fn,o={})=>row(s,{ic,t,s:sub,dis:o.dis,dots:o.dots,on:()=>doAct(t,fn,true,ic)});
  row(s,{ic:'⚖️',t:'In beroep gaan',s:S.acts.dber?'Dit jaar al gedaan':'Kies je advocaat',dis:!!S.acts.dber,dots:true,on:()=>{const k=Math.round(60000*cpi);modal({title:'In beroep',em:'⚖️',cat:J.name,text:'Elk beroep schuift je datum op. Een goede advocaat vindt sneller een fout in je proces.',choices:opts([
    {t:'Pro-Deoadvocaat',ic:'📁',s:'Gratis, maar overwerkt',on:()=>{closeModal();doAct('Beroep',()=>ber35(.05),true,'📁')}},
    {t:`Topadvocaat (${fmt(k)})`,ic:'💼',s:'Gespecialiseerd in doodstrafzaken',dis:!canPay(k),on:()=>{closeModal();doAct('Beroep',()=>{payDirty(k);return ber35(.13)},true,'💼')}}])})}});
  A('🔎','Nieuw bewijs laten zoeken','Een organisatie die oude zaken opnieuw bekijkt',()=>{D.bew=1;if(chance(.06)){release('vrij');MS('Vrijgesproken na jaren in de dodencel',2);return 'Ze vinden een grove fout in het politieonderzoek. Het hele proces wordt ongeldig verklaard. Je loopt de gevangenis uit, de camera\'s in.'}if(chance(.3)){D.dat=0;return 'Ze vinden genoeg voor een nieuw verzoek. Je datum schuift op.'}return 'Ze zoeken een jaar, maar vinden niets nieuws.'},{dis:!!D.bew,s:D.bew?'Al geprobeerd':''});
  A('🎙️','Je verhaal vertellen aan een journalist','Publiciteit helpt bij een gratieverzoek',()=>{use('djour');D.pub=Math.min(3,D.pub+1);if(D.pub>=2)S.fame=clamp((S.fame||0)+3);return ['','Een lokale krant schrijft over je zaak.','Een podcast maakt een serie over je zaak. Duizenden mensen luisteren.','Een documentaire over jouw zaak gaat de wereld over. Er komen petities.'][D.pub]},{dis:D.pub>=3||!!S.acts.djour});
  A('🙏','Gratie vragen aan de gouverneur',D.gr?'De gouverneur heeft al beslist':D.dat?'Je laatste kans':'Kan pas als je datum vaststaat',()=>gratie35(),{dis:!D.dat||!!D.gr})}
function ber35(p){const J=S.crim.jail,D=J.ds35;S.acts.dber=1;D.ber++;if(chance(p)){commute35('Het hof vindt fouten in je proces.');return 'Je advocaat belt: het hof heeft je doodvonnis vernietigd.'}if(D.dat&&chance(.55)){D.dat=0;return 'Het hof neemt je beroep in behandeling. Je executiedatum wordt geschrapt, voorlopig.'}D.hold=1;return 'Je beroep loopt. Het kan jaren duren voor er een uitspraak komt.'}
function gratie35(){const J=S.crim.jail,D=J.ds35;D.gr=1;if(chance(.06+D.pub*.06+(J.gb>=80?.05:0))){commute35('De gouverneur verleent gratie.');return 'Twee dagen voor de datum gaat de telefoon in de gang. Gratie.'}return 'De gouverneur weigert. Er is niets meer dat je advocaat kan doen.'}
F8.year.push(()=>{if(!S.alive||!isDR())return;const J=S.crim.jail,D=J.ds35;D.yrs++;
  if(D.hold){D.hold=0;if(chance(.4)){L('Je beroep wordt afgewezen.','bad');}else return}
  if(!D.dat&&D.yrs>=3&&chance(.18+(D.yrs-3)*.04)){D.dat=1;Q.push({id:'j35_datum',c:{}})}
  else if(D.dat&&D.dat++>=1)Q.push({id:'j35_laatste',c:{}})});
E('j35_datum',{sys:1,need:()=>isDR(),t:'Een datum',x:()=>`Een bewaker geeft je een envelop. Je executiedatum is vastgesteld: over ${pick(['negen','tien','elf'])} maanden.`,ch:[
 ['⚖️ Meteen in beroep (pro deo)',()=>{if(S.acts.dber)return 'Je advocaat diende dit jaar al een beroep in. Er loopt nog niks nieuws.';return ber35(.04)}],
 ['🙏 Gratie vragen',()=>gratie35()],
 ['🫂 Je familie inlichten',()=>{for(const p of living(['moeder','vader','partner','kind','broer','zus']))p.rel=clamp(p.rel+8);hap(-10);return 'Aan de telefoon is het lang stil. Dan zegt je moeder dat ze komt.'}]]});
E('j35_laatste',{sys:1,need:()=>isDR(),t:'De laatste dag',x:()=>{const fam=living(['moeder','vader','partner','kind','broer','zus']);return `Alle beroepen zijn afgewezen. Vandaag wordt het vonnis uitgevoerd.${fam.length?` ${fam[0].first} zit in de bezoekzaal.`:''}`},ch:[
 ['🫂 Afscheid nemen',()=>{const fam=living(['moeder','vader','partner','kind','broer','zus']);execute35();return fam.length?`Je mag ${fam[0].first} één keer vasthouden. Daarna halen ze je op.`:'Er komt niemand. De dominee zit naast je tot ze je ophalen.'}],
 ['✉️ Een laatste brief schrijven',()=>{execute35();return 'Je schrijft tot je hand pijn doet. De brief gaat mee met je spullen.'}],
 ['🙏 Laatste gratieverzoek',()=>{const J=S.crim.jail;if(chance(.04+J.ds35.pub*.04)){commute35('Een uur voor tijd belt de gouverneur.');return 'Het telefoontje komt. Je leeft.'}execute35();return 'De telefoon gaat niet.'}]]});
function execute35(){S.crim.jail.ds35.done=1;L('Je doodvonnis is uitgevoerd.','bad big');die('doodstraf')}
EVMETA.j35_datum=['Dodencel','✉️'];EVMETA.j35_laatste=['Dodencel','⚖️'];
// in de dodencel: geen werk, school, verlof of overplaatsing
ritSet=(f=>function(k){if(isDR()&&!['lees','rust','sport'].includes(k)){const r=S.crim.jail.rit||[];if(!r.includes(k)){toast('Niet in de dodencel');return}}return f.apply(this,arguments)})(ritSet);
prisonYear=(f=>function(){const J=S.crim.jail;if(J&&J.ds35){J.askDown=1;J.askOpen=1;J.work=false}return f.apply(this,arguments)})(prisonYear);
dash33=(f=>function(){const r=f.apply(this,arguments);try{const J=S.crim.jail;if(!J)return r;const c=$('#jdash .jc');if(!c)return r;const P_=pr35();
  const sub=c.querySelector('.muted');if(sub&&!J.ds35)sub.textContent=sub.textContent.replace(/^[^·]+/,`${PTYPE[J.type].n} · sfeer ${SFEER35[P_.s]} `);
  if(J.ds35||J.life35){const D=J.ds35;const tm=c.children[1],br=c.querySelector('.jbar em'),hint=c.querySelector(':scope>.muted');if(sub&&D)sub.textContent=`Dodencel · ${J.cel33||''}`;
    if(tm)tm.innerHTML=D?`<span>Doodvonnis · ${D.yrs} jaar in de dodencel</span><span class="muted">${D.dat?'Datum vastgesteld':'In beroep'}</span>`:`<span>Levenslang</span><span class="muted">${Math.round((J.total-J.left)/12)} jaar uitgezeten</span>`;
    if(D)for(const ch of $('#jdash').querySelectorAll('[data-rit]'))if(!['lees','rust','sport'].includes(ch.dataset.rit))ch.remove();
    if(br){br.style.width=D?'100%':'0%';br.style.background=D?'var(--bad)':''}if(hint)hint.textContent=D?(D.dat?'Je executiedatum staat vast. Alleen gratie of een nieuw beroep kan nog helpen.':'Zolang je beroep loopt, wordt er geen datum vastgesteld.'):'Levenslang: je komt niet vrij, behalve door gratie of een ontsnapping.'}}catch(e){}return r})(dash33);

// ---------- 35.3 ziekenboeg, isoleer, sfeer ----------
F8.year.push(()=>{if(!S.alive||!inJail())return;const J=S.crim.jail,s=pr35().s;const out=[];
  if(s<=-1){if(chance(s===-2?.55:.3)){hea(-ri(2,6)*-s);out.push(pick(['Er gaat een virus rond in je vleugel','Het eten is slecht en er is te weinig','Je slaapt op de grond: er zijn niet genoeg bedden']))}}else if(s>=1&&chance(.5)){hap(ri(1,3)*s);out.push(pick(['Je cel is klein maar schoon','Er is genoeg te doen op een dag']))}
  if(S.st.health<30){hea(ri(8,15));out.push('je ligt weken in de ziekenboeg')}
  if(!J.ds35&&J.gb<25&&chance(.35)){hap(-8);J.gb=clamp(J.gb+8);J.resp=clamp(J.resp+3);out.push('je zit een maand in de isoleer')}
  if(out.length){const t=out.join('; ');L(t[0].toUpperCase()+t.slice(1)+'.','sys')}});

// ---------- 35.4 juridisch: beroep, verlof, enkelband ----------
function appeal35(){const J=S.crim.jail;const n=J.ber35||0;const what=n?'Cassatie':'Hoger beroep';const cpi=S.cpi||1;const ks=[0,Math.round(6000*cpi),Math.round(30000*cpi)];
  const go=(lvl)=>{closeModal();doAct(what,()=>{if(ks[lvl])payDirty(ks[lvl]);J.ber35=n+1;S.acts.beroep=1;const p=[.07,.16,.28][lvl]*(n?.6:1)+(J.gb>=70?.03:0);
    if(chance(p)){if(chance(.3)){release('vrij');MS(`Werd vrijgesproken in ${what.toLowerCase()}`,2);return `Vrijgesproken in ${what.toLowerCase()}! Je loopt nog dezelfde dag naar buiten.`}const m=Math.max(1,Math.round(J.left*ri(30,50)/100));J.left-=m;L(`Strafkorting: ${m} maanden eraf voor ${what.toLowerCase()}.`,'good');return `${n?'De Hoge Raad':'Het hof'} verlaagt je straf: ${yrs33(m)} eraf.`}
    if(!n&&chance(.12)){const m=ri(6,18);J.left+=m;J.total+=m;kortAdd(J,'Zwaarder in hoger beroep',m);J.l33=(J.l33??J.left)+m;hap(-4);return `Het hof vindt je straf te laag. Je krijgt er ${yrs33(m)} bij.`}
    hap(-2);return `${n?'De Hoge Raad':'Het hof'} bevestigt het vonnis.`},true,'⚖️')};
  modal({title:what,em:'⚖️',cat:J.name,text:n?'Je laatste kans: de hoogste rechter kijkt alleen of het recht goed is toegepast.':'Het hof kijkt opnieuw naar je hele zaak. Let op: je straf kan ook hoger uitvallen.',choices:opts([
    {t:'Pro-Deoadvocaat',ic:'📁',s:'Gratis',on:()=>go(0)},{t:`Goede advocaat (${fmt(ks[1])})`,ic:'💼',dis:!canPay(ks[1]),on:()=>go(1)},{t:`Topadvocaat (${fmt(ks[2])})`,ic:'🏛️',s:'De beste van het land',dis:!canPay(ks[2]),on:()=>go(2)}])})}
function jur35(el){const J=S.crim.jail;const P_=pr35();const s=sec(el,'Je rechten');const n=J.ber35||0;
  row(s,{ic:'⚖️',t:n>=2?'Geen beroep meer mogelijk':n?'Cassatie':'Hoger beroep',s:n>=2?'Je hebt hoger beroep en cassatie gehad':S.acts.beroep?'Dit jaar al ingesteld':n?'De hoogste rechter, laatste kans':'Het hof kijkt opnieuw naar je zaak',dis:n>=2||!!S.acts.beroep||J.life35,dots:true,on:appeal35});
}
sheetJur=(f=>function(el){const J=S.crim.jail&&prisonPeople(S.crim.jail);if(J&&J.ds35){drowMenu35(el);return}const r=f.apply(this,arguments);if(!J)return r;
  for(const b of el.querySelectorAll('.mrow')){const t=(b.querySelector('.mtx b')||{}).textContent||'';if(/^Hoger beroep$/.test(t))b.remove();if(J.life35&&/^(Voorwaardelijke vrijlating|Verlof aanvragen|Enkelband aanvragen)/.test(t))b.remove();if(!pr35().eb&&/^Enkelband aanvragen/.test(t))b.remove();if(pr35().s<0&&/^Verlof aanvragen/.test(t))b.remove()}
  if(J.life35){const c=el.querySelector('.card');if(c)c.innerHTML=c.innerHTML.replace(/100 jaar/,'Levenslang').replace(/Nog te gaan<\/[^>]+>\s*<[^>]+>[^<]*/,m=>m.replace(/>[^<]*$/,'>tot je dood'))}
  const P_=pr35();card(el,`<h3>🏛️ ${he(J.name)}</h3><span class="muted">${he(COUNTRIES[S.p.country].n)} · sfeer: ${SFEER35[P_.s]}. ${he(P_.r)}</span>`);
  jur35(el);return r})(sheetJur);
// in de dodencel valt een deel van de gewone rijen weg
jailPart=(f=>function(el,tab){const r=f.apply(this,arguments);if(isDR())for(const b of el.querySelectorAll('.mrow')){const t=(b.querySelector('.mtx b')||{}).textContent||'';if(/^(Werken|Stoppen met werken|Opleiding|Studeren|Keukendienst|Relatiebezoek|Weekendverlof|Voorwaardelijke vrijlating|Bij een bende|Bende-opdracht|Tunnel graven)/.test(t))b.remove()}return r})(jailPart);
