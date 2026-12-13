/* ================= FASE 44: het landelijke opsporingsteam =================
   Vraag Thijmen (13 dec): aan de top moet een landelijk opsporingsteam jaren een zaak tegen je opbouwen; zwaar, je kunt alles verliezen.
   44.1 OT() = S.crim.ot44: {n naam, org (dienst per land), ldr (leider), st stap 0–5, pts 0–100 binnen de stap, y0, inf (id van
        de infiltrant), wire (afluisteren), hide (deel van je geld dat je verstopt hebt), adv (topadvocaten tot jaar), cr (versleutelde
        telefoons dit jaar), cool (tot welk jaar er geen nieuw team komt), log}
        Stappen ST44: verdenking, onderzoek, afluisteren, een infiltrant, het arrestatieteam, de inval
   44.2 jaarhaak: vanaf trede 3 komt er een team (kans per jaar, groter = sneller); elk jaar druk (druk44: trede, gebieden, omzet,
        hitte, dossier) min je tegenzetten; bij 100 punten een stap verder met een gebeurtenis; hooguit één gebeurtenis per jaar
   44.3 tegenzetten (sheetOt44): versleutelde telefoons, geld verstoppen, topadvocaten, getuigen laten zwijgen (spelniveau),
        een jaar stil liggen, de mol zoeken, de officier omkopen (met netwerk), vluchten
   44.4 de inval en het megaproces (o44_inval → megaproces44): beslag, een zware straf, en je organisatie valt uit elkaar tenzij je
        een opvolger hebt; daarna een paar jaar rust voor er een nieuw team komt
   Alles op spelniveau: geen echte werkwijzen, alleen keuzes, kansen en gevolgen. */

const ST44=[['Verdenking','👀','Je naam valt in een rapport'],['Onderzoek','🔍','Ze volgen je geld en je mensen'],['Afluisteren','🎧','Ze luisteren mee met je telefoons'],['Een infiltrant','🐀','Iemand in je organisatie werkt voor hen'],['Het arrestatieteam','🚔','Ze bereiden de inval voor'],['De inval','🚨','']];
const OTN44=['Team Kraken','Team Argus','Operatie Zeemeeuw','Operatie Tarantula','Team Medusa','Operatie Noordster','Team Cerberus','Operatie Lantaarn'];
const OTD44={NL:'Landelijk rechercheteam',BE:'Federale gerechtelijke politie',US:'DEA-taskforce',UK:'National Crime Agency',DE:'BKA-Sonderkommission',FR:'OFAST',ES:'Guardia Civil (UCO)',IT:'Direzione Investigativa Antimafia',MX:'Fiscalía especial',BR:'Polícia Federal',CA:'RCMP-taskforce',AU:'AFP-taskforce',JP:'Nationale politie',TR:'Narcotica-eenheid',ZA:'De Hawks',ID:'BNN-taskforce',MA:'BNPJ'};
const OT=()=>S.crim&&S.crim.ot44||null;
function ot44Log(t){const o=OT();if(!o)return;o.log=(o.log||[]).concat([`${year()}: ${t}`]).slice(-12)}
function ot44New(){const q=mkPerson('agent',pick(['m','v']),S.m-ri(38,55)*12);const o={n:pick(OTN44),org:OTD44[S.p.country]||'Speciale eenheid',ldr:`${q.first} ${q.last}`,lg:q.g||'m',st:0,pts:0,y0:year(),inf:null,wire:0,hide:0,adv:0,cr:0,log:[]};S.crim.ot44=o;ot44Log('Het team is opgericht.');return o}
// de druk van één jaar
function druk44(){const o=OT(),g=S.crim.org41||{},A=(typeof AR42==='function'?AR42():[]);const om=(g.rk43&&g.rk43.om)||g.om||0;
  let p=6+(g.lvl||0)*5+A.length*1.2+Math.min(30,om/(20e6*(S.cpi||1)))+(S.crim.heat||0)/8+((typeof DOS==='function'&&DOS().v)||0)/10;
  if(o&&o.wire)p*=1.15;if(o&&o.inf)p*=1.2;
  if(o&&o.cr===year())p*=.6;if(S.crim.low37===year()||A.length&&A.every(a=>a.stil>=year()))p*=.5;if(o&&o.adv>=year())p*=.85;
  if(hasNet('officier'))p-=8;if(hasNet('rechter'))p-=4;if(hasNet('kamerlid'))p-=6;if(hasNet('recherche'))p-=4;return Math.max(2,Math.round(p))}
const ot44On=()=>!!(S.crim&&S.crim.org41&&lvl41()>=2);

// ---------- 44.2 de jaarhaak ----------
F8.year.push(()=>{try{if(!S.alive||!S.crim||inJail())return;let o=OT();
  if(!o||o.st<0){if(!ot44On())return;if(o&&o.cool>year())return;const k=.15+lvl41()*.08+((S.crim.org41.rk43&&S.crim.org41.rk43.om)||0)/(400e6*(S.cpi||1));if(!chance(Math.min(.8,k)))return;o=ot44New();Q.push({id:'o44_start',c:{}});return}
  if(o.vlucht&&o.vlucht>=year())return;
  const d=Math.round(druk44()*(.7+R()*.6));o.pts+=d;o.last=d;
  if(o.pts>=100){o.pts-=100;o.st=Math.min(5,o.st+1);ot44Log(`Een stap verder: ${ST44[o.st][0].toLowerCase()}.`);
    if(o.st===3&&!o.inf){const L_=LD42().filter(e=>e.k!=='fam'&&!vast42(e));if(L_.length)o.inf=pick(L_).p.id}
    if(o.st===2)o.wire=1;
    if(!Q.some(q=>/^o44_/.test(q.id)))Q.push({id:o.st===5?'o44_inval':'o44_st'+o.st,c:{}});return}
  if(o.st>=1&&!Q.some(q=>/^o44_|^a42_/.test(q.id))&&chance(.35))Q.push({id:'o44_zet',c:{}})}catch(e){console.warn(e)}});

// ---------- gebeurtenissen ----------
const tipped44=()=>hasNet('politie')||hasNet('officier')||hasNet('recherche')||hasNet('kamerlid');
E('o44_start',{sys:1,need:()=>!!OT()&&!inJail(),t:'Een team tegen jou',x:()=>{const o=OT();return `${tipped44()?'Iemand op je loonlijst belt je laat op de avond. ':'Er gaan geruchten op straat. '}De ${o.org} heeft een eigen team opgericht, alleen voor ${name41()}: ${o.n}, geleid door ${o.ldr}. Ze hebben tijd, geld en geduld.`},ch:[
 ['😐 Rustig blijven',()=>'Je doet alsof er niets aan de hand is. Maar je weet: vanaf nu kijkt er iemand mee.'],
 ['📱 Meteen versleutelde telefoons',()=>{const o=OT();const k=cpiK(150000)*(lvl41()+1);if(!canPay(k))return 'Je hebt het geld er nu niet voor.';payDirty(k);o.cr=year();ot44Log('Versleutelde telefoons voor iedereen.');return `Iedereen krijgt een nieuwe telefoon met versleutelde berichten. Kosten: ${fmt(k)}. Dit jaar komen ze minder snel verder.`}]]});
E('o44_st1',{sys:1,need:()=>!!OT()&&!inJail(),t:'Ze volgen je geld',x:()=>`${OT().n} vraagt bij banken, notarissen en makelaars naar alles wat met ${name41()} te maken heeft. Je boekhouder wordt nerveus.`,ch:[
 ['🧮 Je geld laten verstoppen',()=>{const o=OT();const k=Math.round((S.crim.dirty||0)*.03);if(k&&!canPay(k))return 'Daar heb je nu het geld niet voor.';if(k)payDirty(k);o.hide=Math.min(.6,(o.hide||0)+.2);ot44Log('Geld verstopt in het buitenland.');return `Een deel van je geld verdwijnt naar stichtingen en rekeningen ver weg${k?` (kosten ${fmt(k)})`:''}. Bij een inval kunnen ze daar niet bij: ${Math.round(o.hide*100)}% is veilig.`}],
 ['🤷 Gewoon doorgaan',()=>{const o=OT();o.pts+=10;return 'Je laat je niet gek maken. Ze vinden nog een paar rekeningen.'}]]});
E('o44_st2',{sys:1,need:()=>!!OT()&&!inJail(),t:'Ze luisteren mee',x:()=>tipped44()?`Je contact bij de politie waarschuwt: ${OT().n} luistert al weken mee met jouw telefoons en die van je luitenants.`:`Een van je luitenants merkt dat zijn telefoon raar doet. Misschien is het niets.`,ch:[
 ['🗑️ Alle telefoons weggooien',()=>{const o=OT();const k=cpiK(80000)*(lvl41()+1);if(!canPay(k))return 'Je hebt het geld er nu niet voor.';payDirty(k);o.pts=Math.max(0,o.pts-30);o.wire=0;ot44Log('Telefoons weggegooid.');return `Een vuilniszak vol telefoons gaat de rivier in. Nieuwe nummers voor iedereen (${fmt(k)}). Ze moeten opnieuw beginnen met luisteren.`}],
 ['🎭 Ze op een vals spoor zetten',()=>{const o=OT();if(chance(tipped44()?.65:.4)){o.pts=Math.max(0,o.pts-40);ot44Log('Een vals spoor gelegd.');return `Je laat je mensen over een "grote levering" in een verkeerde haven praten. ${o.n} staat een week voor niets op de kade.`}o.pts+=25;ot44Log('Een vals spoor mislukt.');return 'Ze trappen er niet in. Erger: ze horen precies wie je belt om het te regelen.'}],
 ['🙉 Niets doen',()=>'Je belt gewoon door. Wie weet luisteren ze helemaal niet.']]});
function mol44(){const o=OT();const L_=LD42().filter(e=>e.k!=='fam'&&!vast42(e));const real=o&&o.inf&&L_.find(e=>e.p.id===o.inf);const sus=[...new Set([real,...L_.sort(()=>R()-.5)].filter(Boolean))].slice(0,4).sort(()=>R()-.5);
  if(!sus.length){toast('Er is niemand om te verdenken');return}
  modal({title:'Wie is de mol?',em:'🐀',cat:o?o.n:name41(),text:'Eén van je mensen praat met het team. Kies goed: wie je ten onrechte beschuldigt, vergeet het nooit.',choices:opts(sus.map(e=>({t:nm42(e.p),ic:faceOf(e.p),s:`${R42[rol42(e)][1]} · trouw ${loy42(e)}%${e.m.y>=year()-2?' · nog maar kort bij je':''}`,on:()=>{closeModal();doAct('De mol',()=>{if(o&&e.p.id===o.inf){o.inf=null;o.st=Math.max(2,o.st-1);o.pts=Math.max(0,o.pts-20);rm42(e);ot44Log(`De mol ontmaskerd: ${e.p.first}.`);return `${e.p.first} breekt na een uur. Hij werkte al maanden voor ${o.n}. Hij is weg, en het team mist zijn beste bron.`}
    loyAdd42(e,-35);for(const x of LD42())if(x!==e)loyAdd42(x,-4);if(o)o.pts+=8;return `${e.p.first} zweert dat hij niets gedaan heeft. Je gelooft hem pas als het te laat is. Je mensen kijken je anders aan.`},true,'🐀')}})))})}
E('o44_st3',{sys:1,need:()=>!!OT()&&!inJail(),t:'Er lekt iets',x:()=>`Een partij die bijna niemand kende, wordt onderschept. Een vergadering in een achterkamer staat de volgende dag in een politierapport. ${tipped44()?'Je contact zegt het hardop: er zit een mol in je organisatie.':'Iemand praat.'}`,ch:[
 ['🐀 De mol zoeken',()=>({go:()=>mol44()})],
 ['📵 Iedereen nieuwe telefoons, niemand weet meer alles',()=>{const o=OT();const k=cpiK(100000)*(lvl41()+1);if(!canPay(k))return 'Je hebt het geld er nu niet voor.';payDirty(k);o.pts=Math.max(0,o.pts-15);return `Je verdeelt alles in kleine groepjes die elkaar niet kennen (${fmt(k)}). De mol hoort minder.`}],
 ['😶 Niets doen',()=>{OT().pts+=10;return 'Je hoopt dat het toeval was.'}]]});
E('o44_st4',{sys:1,need:()=>!!OT()&&!inJail(),t:'Ze maken zich klaar',x:()=>tipped44()?`Je bron is in paniek: ${OT().n} heeft een arrestatieteam klaarstaan. Binnen een jaar vallen ze binnen, bij jou en bij iedereen die belangrijk is.`:`Er rijden busjes door je straat die er niet horen. Je luitenants worden gevolgd. Het voelt alsof het bijna zover is.`,ch:[
 ['✈️ Vluchten naar het buitenland',()=>{const o=OT();if(typeof flee28==='function'){o.vlucht=year()+2;o.st=3;o.pts=0;ot44Log('Je bent gevlucht.');return {go:()=>flee28()}}return 'Er is geen plek om heen te gaan.'}],
 ['👑 Een opvolger klaarzetten',()=>{const L_=LD42().filter(e=>e.k!=='fam'&&!vast42(e)).sort((a,b)=>loy42(b)-loy42(a));const e=L_[0];if(!e)return 'Er is niemand om het over te nemen.';if(S.crim.org&&S.crim.org.type==='bende')S.crim.org.succ=e.p.id;OT().succ=e.p.id;return `${e.p.first} weet wat hij moet doen als jij wordt opgepakt. ${name41()} gaat dan door.`}],
 ['🧑‍⚖️ De beste advocaten van het land',()=>{const o=OT();const k=cpiK(500000);if(!canPay(k))return 'Je hebt het geld er nu niet voor.';payDirty(k);o.adv=year()+3;return `Drie topadvocaten staan voor je klaar, voor ${fmt(k)}. Als het misgaat, vechten zij elk bewijsstuk aan.`}],
 ['🙏 Hopen dat het overwaait',()=>'Je doet niets. Misschien vergis je je.']]});
const ZET44=[
 [1,'Een luitenant wordt gevolgd',o=>`Een van je luitenants merkt dat hij al dagen dezelfde auto achter zich heeft. ${o.n} brengt je hele netwerk in kaart.`],
 [1,'Een vreemde vraag van de bank',o=>`Je bank vraagt waar een paar grote stortingen vandaan komen. ${o.n} heeft ze gevraagd om op te letten.`],
 [2,'Een huiszoeking bij een dealer',o=>`Bij een van je dealers vallen ze binnen. Ze vinden niet veel, maar ze nemen wel zijn telefoon mee.`],
 [2,'Een container wordt doorgelicht',o=>`In de haven wordt een van je containers doorgelicht. Leeg, deze keer. ${o.ldr} weet nu wel welk bedrijf je gebruikt.`],
 [3,'Een getuige meldt zich',o=>`Een oud-lid van ${name41()} wil praten, in ruil voor een nieuwe naam en strafvermindering.`],
 [4,'Een anonieme tip',o=>`${o.n} krijgt een tip over je schuiladres. Je moet snel een ander zoeken.`]];
E('o44_zet',{sys:1,need:()=>!!OT()&&OT().st>=1&&!inJail(),t:'Een zet van het team',x:c=>{const o=OT();const L_=ZET44.filter(z=>z[0]<=o.st);const z=L_[(c.i==null?(c.i=Math.floor(R()*L_.length)):c.i)%L_.length];return `${z[1]}. ${z[2](o)}`},ch:[
 ['🤐 Getuigen laten zwijgen (spelregel)',()=>{const o=OT();const k=cpiK(60000)*(lvl41()+1);if(!canPay(k))return 'Daar heb je nu het geld niet voor.';payDirty(k);if(chance(.7)){o.pts=Math.max(0,o.pts-20);return `Met geld en een paar duidelijke woorden is iedereen ineens zijn geheugen kwijt (${fmt(k)}).`}o.pts+=20;const v=dosAdd('getuige','intimidatie van een getuige');return `Iemand stapt naar de politie met wat je mensen tegen hem zeiden. Je dossier groeit: +${v}%.`}],
 ['🧹 Sporen wissen',()=>{const o=OT();const k=cpiK(40000)*(lvl41()+1);if(!canPay(k))return 'Daar heb je nu het geld niet voor.';payDirty(k);o.pts=Math.max(0,o.pts-12);return `Andere adressen, andere auto's, andere bedrijven (${fmt(k)}). Het team moet een stuk opnieuw uitzoeken.`}],
 ['😒 Negeren',()=>{OT().pts+=8;return 'Je hebt wel wat anders aan je hoofd.'}]]});
E('o44_inval',{sys:1,need:()=>!!OT()&&!inJail(),t:'De inval',x:()=>{const o=OT();return `Om vijf uur 's ochtends gaat de deur eruit. Overal tegelijk: bij jou, bij je luitenants, in je panden en je gokhallen. ${o.n} van de ${o.org} heeft jaren gewacht op deze ochtend. ${o.ldr} kijkt je aan: "Het is voorbij."`},ch:[
 ['🤐 Zwijgen en vechten in de rechtszaal',()=>megaproces44('zwijgen')],
 ['🗣️ Kroongetuige worden',()=>megaproces44('kroon')],
 ['🏃 Proberen te ontsnappen',()=>megaproces44('vlucht')]]});
EVMETA.o44_start=['Het opsporingsteam','🚔'];EVMETA.o44_st1=['Het opsporingsteam','🔍'];EVMETA.o44_st2=['Het opsporingsteam','🎧'];EVMETA.o44_st3=['Het opsporingsteam','🐀'];EVMETA.o44_st4=['Het opsporingsteam','🚔'];EVMETA.o44_zet=['Het opsporingsteam','🕵️'];EVMETA.o44_inval=['Het opsporingsteam','🚨'];

// ---------- 44.4 het megaproces ----------
function megaproces44(keus){const o=OT(),g=ORG(),lv=g.lvl;const parts=[];
  if(keus==='vlucht'&&chance(.25)&&typeof flee28==='function'){o.st=3;o.pts=40;o.vlucht=year()+2;ot44Log('Ontsnapt bij de inval.');return {go:()=>flee28()}}
  // beslag
  const hide=o.hide||0;const dirty=Math.round((S.crim.dirty||0)*(1-hide));S.crim.dirty=Math.round((S.crim.dirty||0)-dirty);const cashL=Math.round(Math.max(0,S.money)*(.6-hide/2));if(cashL>0)S.money-=cashL;
  parts.push(`Beslag: ${fmt(dirty)} zwart geld${cashL>0?` en ${fmt(cashL)} van je rekening`:''}${hide?` (${Math.round(hide*100)}% had je goed verstopt)`:''}.`);
  const E_=S.crim.emp40;if(E_){E_.rt=[];E_.gk=[];E_.bg=[]}parts.push('Je routes, gokhallen en beschermgeld zijn weg.');
  // de organisatie
  const succ=(o.succ&&ld42(o.succ))||(S.crim.org&&S.crim.org.succ&&ld42(S.crim.org.succ));const A=AR42();
  if(succ&&!vast42(succ)&&keus!=='kroon'){for(const a of A){a.gr=clamp(a.gr-30);a.kl=Math.round(a.kl*.7);if(a.k==='land'){a.om=Math.round((a.om||0)*.6)}}const gone=LD42().filter(e=>e!==succ&&e.k!=='fam'&&chance(.35));for(const e of gone)rm42(e);
    parts.push(`${succ.p.first} neemt ${name41()} over terwijl jij vastzit. Een deel van je mensen (${gone.length}) haakt af, maar de zaak blijft bestaan.`)}
  else{const n=A.length;for(const a of A.slice())drop42(a);const gone=LD42().filter(e=>e.k!=='fam'&&chance(.7));for(const e of gone)rm42(e);if(S.crim.dr){S.crim.dr.kl=0;S.crim.dr.inv={};S.crim.dr.q={}}
    parts.push(`Zonder jou valt ${name41()} uit elkaar: ${n} ${n===1?'gebied is':'gebieden zijn'} kwijt en ${gone.length} van je mensen zijn weg.`)}
  g.lvl=Math.max(0,lv-(succ&&keus!=='kroon'?1:2));g.ly=year();
  // de straf
  let yrs=[0,4,8,12,16,22][Math.min(5,lv+1)]+ri(0,4);if(['US','MX','BR','ID','TR'].includes(S.p.country))yrs+=6;if(o.adv>=year())yrs*=.75;if(hasNet('rechter'))yrs*=.7;if(hasNet('officier'))yrs*=.8;
  if(keus==='kroon'){yrs*=.35;S.crim.krg={y:year()};for(const e of LD42())loyAdd42(e,-50);parts.push('Je vertelt alles. Je straf wordt veel lager, maar iedereen die je kende wil je dood.');if(typeof NM==='function'){const n=NM();if(n.rv&&n.rv.st!=='vrede')n.rv.hate=clamp((n.rv.hate||50)+40)}}
  else if(keus==='vlucht')parts.push('Je komt tot de achtertuin. Daar staat een arrestatieteam.');
  yrs=Math.max(2,Math.round(yrs));
  // het team is klaar
  S.crim.ot44={st:-1,cool:year()+ri(5,8),n:o.n,org:o.org,ldr:o.ldr,log:(o.log||[]).concat([`${year()}: De inval en het megaproces: ${yrs} jaar.`]).slice(-12)};
  MS(`Opgepakt door ${o.n}`,3);
  const txt=`${parts.join(' ')} Na een megaproces van maanden krijg je ${yrs} jaar.`;L(txt,'bad big');
  return {go:()=>{jail(yrs*12,'het leiden van een criminele organisatie');result('Het megaproces',txt,null,()=>{render();saveLife();processQ()},{cat:o.n,em:'⚖️'})}}}

// ---------- 44.3 het scherm ----------
function sheetOt44(el){const o=OT();
  if(!o||o.st<0){card(el,`<h3>🚔 Het opsporingsteam</h3><span class="muted">${o&&o.cool?`${o.n} is klaar met jou. Tot ${o.cool} komt er waarschijnlijk geen nieuw team.`:lvl41()<2?'Zolang je klein bent, ben je niet interessant genoeg voor een eigen team. Vanaf trede 3 wel.':'Er is (nog) geen team dat alleen op jou jaagt. Groter worden maakt de kans groter.'}</span>`);if(o&&o.log&&o.log.length){const s=sec(el,'Wat er gebeurde');for(const l of o.log.slice().reverse())row(s,{ic:'🗒️',t:l,dis:true})}return}
  const st=ST44[Math.min(4,o.st)],pct=Math.min(99,Math.round(o.pts));
  card(el,`<h3>🚔 ${he(o.n)}</h3><span class="muted">${he(o.org)} · leider ${he(o.ldr)} · sinds ${o.y0}</span><div class="stat"><span>${st[1]} ${st[0]}</span><span></span><span class="v">stap ${o.st+1} van 5</span>${bar(Math.round((o.st*100+pct)/5),o.st>=4?'var(--bad)':o.st>=2?'var(--warn)':'var(--brand)')}</div><span class="muted">${st[2]}. ${o.st>=4?'De inval kan elk moment komen.':`Naar de volgende stap: ${pct}%`}${o.last?` · vorig jaar +${o.last}`:''}</span>`);
  {const s=sec(el,'Je tegenzetten');const lv=lvl41()+1,dis=inJail();
    const kT=cpiK(150000)*lv;row(s,{ic:'📱',t:'Versleutelde telefoons',s:o.cr===year()?'Dit jaar al gedaan':`${fmt(kT)} · dit jaar komen ze veel minder snel verder`,dis:dis||o.cr===year()||!canPay(kT),dots:true,on:()=>doAct('Telefoons',()=>{payDirty(kT);o.cr=year();ot44Log('Versleutelde telefoons.');if(chance(.12)){o.pts+=35;ot44Log('De server werd gekraakt.');return `Een week later staat het in de krant: de politie heeft de server van je telefoons gekraakt. Alles wat je erop zei, ligt bij ${o.n}.`}return 'Nieuwe telefoons, versleutelde berichten, codewoorden. Ze horen minder.'},true,'📱')});
    const kH=Math.round((S.crim.dirty||0)*.03);row(s,{ic:'🧮',t:'Geld verstoppen',s:(o.hide||0)>=.6?'Je hebt al zoveel verstopt als kan (60%)':`${fmt(kH)} · nu ${Math.round((o.hide||0)*100)}% veilig bij een inval`,dis:dis||(o.hide||0)>=.6||!S.crim.dirty||S.acts.hd44,dots:true,on:()=>doAct('Verstoppen',()=>{payDirty(kH);S.acts.hd44=1;o.hide=Math.min(.6,(o.hide||0)+.15);return `Weer een deel van je geld verdwijnt naar rekeningen ver weg. Nu is ${Math.round(o.hide*100)}% veilig.`},true,'🧮')});
    const kA=cpiK(500000);row(s,{ic:'🧑‍⚖️',t:'Topadvocaten',s:o.adv>=year()?`Staan klaar tot ${o.adv}`:`${fmt(kA)} voor drie jaar · lagere straf, iets trager onderzoek`,dis:dis||o.adv>=year()||!canPay(kA),dots:true,on:()=>doAct('Advocaten',()=>{payDirty(kA);o.adv=year()+3;return 'De duurste advocaten van het land werken nu voor jou.'},true,'🧑‍⚖️')});
    row(s,{ic:'⏸️',t:'Een jaar stil liggen',s:'Al je gebieden een jaar stil: veel minder omzet, veel minder druk',dis:dis||!AR42().length,on:()=>ask('Een jaar stil liggen?','Al je gebieden verkopen een jaar niets.','Stil liggen',()=>{for(const a of AR42())a.stil=year();S.crim.low37=year();toast('Alles ligt een jaar stil');refreshSheet()})});
    if(o.st>=3)row(s,{ic:'🐀',t:'De mol zoeken',s:'Eén van je mensen praat met het team',dis:dis||!!S.acts.ml44,dots:true,on:()=>{S.acts.ml44=1;mol44()}});
    if(hasNet('officier')||hasNet('kamerlid'))row(s,{ic:'💼',t:'Het onderzoek laten stokken',s:S.acts.of44?'Dit jaar al geprobeerd':'Via je netwerk · kans op een schandaal',dis:dis||!!S.acts.of44,dots:true,on:()=>doAct('Netwerk',()=>{S.acts.of44=1;if(chance(.65)){o.pts=Math.max(0,o.pts-35);if(o.st>=2&&chance(.3))o.st--;return 'Een telefoontje van hogerhand. Het team krijgt ineens minder mensen en minder geld.'}const x=NET38().find(n=>(n.k==='officier'||n.k==='kamerlid')&&!n.out);if(x)x.out=1;o.pts+=25;return 'Het lekt uit. Je contact moet aftreden, en het team krijgt juist meer mensen.'},true,'💼')});
    if(o.st>=4&&typeof flee28==='function')row(s,{ic:'✈️',t:'Vluchten',s:'Weg uit het land voor ze binnenvallen',dis:dis,dots:true,on:()=>{closeSheet();o.vlucht=year()+2;o.st=3;o.pts=0;ot44Log('Je bent gevlucht.');flee28()}})}
  if(o.log&&o.log.length){const s=sec(el,'Wat er gebeurde');for(const l of o.log.slice().reverse().slice(0,8))row(s,{ic:'🗒️',t:l,dis:true})}}
// in het overzicht van je organisatie
sheetOrg41=(f=>function(el){const r=f.apply(this,arguments);try{const h=[...el.querySelectorAll('.shead')].find(x=>x.textContent==='Meer');if(!h)return r;const o=OT();
  const b=row(h.parentNode,{ic:'🚔',t:'Het opsporingsteam',s:!o||o.st<0?(lvl41()<2?'Pas interessant vanaf trede 3':'Geen team op jou gezet'):`${o.n} · ${ST44[Math.min(4,o.st)][0].toLowerCase()} · stap ${o.st+1} van 5`,cls:o&&o.st>=3?'special':'',on:()=>openSheet('Het opsporingsteam',sheetOt44,true)});
  const first=h.nextElementSibling;if(first&&b&&b!==first)h.parentNode.insertBefore(b,first)}catch(e){}return r})(sheetOrg41);
