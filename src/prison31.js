/* ================= FASE 31: de gevangenis =================
   Keuzes Thijmen: bendes en respect, handel en smokkel, ontsnappen in stappen, straf verkorten.
   Bouwt verder op prison.js (J = S.crim.jail: resp, gb, gang, ppl, guards, type).
   31.1 bende in de cel: rang (J.g31.rk), vijandige bende, bendestrijd (j31_strijd), zonder bende bedreigd worden (j31_bedreigd)
   31.2 handel: spullen naar binnen smokkelen via bezoek, een bewaker, een drone of de post; voorraad J.tr; elk jaar verkopen; celinspectie (j31_inspectie)
   31.3 ontsnappen in stappen: plan kiezen (ESC31), medestanders, voorbereiden, uitvoeren met momenten en minigames (J.esc)
   31.4 straf verkorten: korting voor goed gedrag, werk en opleiding; verlof, enkelband, gratieverzoek */
const PGANG31=['De Noorderlingen','Club 13','De Havenjongens','Los Lobos'];
const PRK31=['Nieuweling','Lid','Kapitein','Leider'];
const J31=()=>{const J=S.crim.jail;if(!J)return null;J.g31=J.g31||{rk:0,en:null};J.tr=J.tr||{st:{}};return J};

// ---------- 31.1 bende in de cel ----------
function gangUp31(J){const g=J.g31,need=[0,30,55,80][g.rk+1];doAct('Opklimmen',()=>{if(J.resp<need){J.resp-=2;return `Je bent er nog niet klaar voor. Je hebt ${need}% respect nodig.`}g.rk++;J.resp+=5;kar(-2);if(g.rk===3)MS(`Werd leider van ${J.gang} in de gevangenis`,1);return g.rk===3?`De oude leider wordt overgeplaatst. Jij bent nu de baas van ${J.gang} op deze afdeling.`:`Je bent nu ${PRK31[g.rk].toLowerCase()} in ${J.gang}.`},true,'⬆️')}
E('j31_strijd',{sys:1,need:()=>inJail()&&S.crim.jail.gang,t:'Bendestrijd op de luchtplaats',x:()=>{const J=J31();return `${J.g31.en||pick(PGANG31.filter(x=>x!==J.gang))} wil ${J.gang} laten zien wie de baas is. Op de luchtplaats hangt het in de lucht.`},ch:[
 ['👊 Meevechten',()=>({go:()=>{const J=J31();fightFlow({foe:{first:pick(['Grote Joop','"De Beul"','Rocco','Kleine Ahmed','"Tank"']),sk:ri(35,75),hp:ri(80,100)},title:'Strijd op de luchtplaats',cat:J.name,next:processQ,end:res=>{const J=J31();if(!J)return '';J.gb=Math.max(0,J.gb-10);if(res==='win'){J.resp+=12;return 'Jullie winnen. De andere bende houdt zich voortaan koest.'}J.resp-=5;if(chance(.3)){J.left+=ri(2,6);return 'Jullie verliezen, en jij krijgt extra straf voor de vechtpartij.'}return 'Jullie verliezen. Je likt je wonden.'}})}})],
 ['🧊 Erbuiten blijven',()=>{const J=J31();J.resp-=8;if(J.g31.rk>=2){J.g31.rk--;return 'Je bende vindt je een lafaard. Je verliest je rang.'}return 'Je blijft in je cel. Je bende zal het onthouden.'}],
 ['🐀 De bewakers waarschuwen',()=>{const J=J31();J.gb+=10;kar(2);if(chance(.5)){J.gang=null;J.g31.rk=0;hea(-ri(10,30));return 'De strijd wordt voorkomen. Maar iedereen weet wie gepraat heeft: je ligt een week in de ziekenboeg en je bent uit de bende.'}return 'De bewakers grijpen in. Niemand weet dat jij het was.'}]]});
E('j31_bedreigd',{sys:1,need:()=>inJail()&&!S.crim.jail.gang,t:'Bedreigd',x:()=>`${pick(['Een paar zware jongens','Twee mannen met tatoeages in hun nek','De baas van de afdeling'])} komen naar je toe. "Jij betaalt ons voortaan. Voor je eigen veiligheid."`,ch:[
 ['💶 Betalen',()=>{const k=Math.round(500*(S.cpi||1));cash(-k);return `Je betaalt ${fmt(k)}. Voortaan laten ze je met rust. Zolang je betaalt.`}],
 ['👊 Terugvechten',()=>({go:()=>fightFlow({foe:{first:'De baas van de afdeling',sk:ri(40,75),hp:ri(80,100)},title:'In de doucheruimte',cat:'Gevangenis',next:processQ,end:res=>{const J=J31();if(!J)return '';if(res==='win'){J.resp+=15;return 'Je slaat hem knock-out. Niemand die je nog iets vraagt.'}J.resp-=5;return 'Je verliest. Je betaalt voortaan, met een blauw oog.'}})})],
 ['🛡️ Om overplaatsing naar isolatie vragen',()=>{const J=J31();J.resp-=10;hap(-6);return 'Je zit voortaan alleen. Veilig, maar eenzaam.'}],
 ['🤝 Bij een andere bende aansluiten',()=>{const J=J31();J.gang=pick(PGANG31);J.g31={rk:0,en:null};J.resp+=5;J.gb-=5;return `${J.gang} neemt je op. Nu staat er iemand achter je.`}]]});

// ---------- 31.2 handel en smokkel ----------
const TR31={sig:['Sigaretten','🚬',1,40],tel:['Telefoons','📱',2.5,250],drugs:['Drugs','💊',4,180],eten:['Lekker eten','🍫',.5,15]};
const CH31={bezoek:['Via bezoek','👨‍👩‍👧','Je familie of partner neemt het mee',()=>living(['moeder','vader','partner','broer','zus','vriend']).length>0,.3],bewaker:['Via een bewaker','👮','Een omgekochte bewaker',J=>anyBribed(J),.12],
  drone:['Met een drone','🛸','Iemand buiten vliegt het over de muur',()=>!!(S.crim.org||hasCon('smokkelaar')),.25],post:['Verstopt in een pakket','📦','In een boek of een schoen',()=>true,.4]};
function smuggle31(){const J=J31();modal({title:'Spullen naar binnen',em:'📦',cat:J.name,text:'Wat wil je naar binnen smokkelen? Wat binnen schaars is, verkoopt goed.',choices:opts(Object.entries(TR31).map(([k,[n,e,r,v]])=>({t:`${e} ${n}`,s:`Opbrengst ongeveer ${fmt(v*(S.cpi||1))} per partij · ${r>=2.5?'zwaar':'licht'} risico`,on:()=>{closeModal();how(k)}})))});
  function how(k){modal({title:'Hoe?',em:TR31[k][1],cat:J.name,text:'',choices:opts(Object.entries(CH31).map(([c,[n,e,d,ok,risk]])=>({t:`${e} ${n}`,s:ok(J)?d:c==='bewaker'?'Je hebt nog geen bewaker omgekocht':c==='drone'?'Daarvoor heb je iemand buiten nodig (bende of smokkelaar)':'Er is niemand die op bezoek komt',dis:!ok(J),on:()=>{closeModal();doAct('Smokkelen',()=>{use('smok31');const p=risk*TR31[k][2]*(J.type==='zwaar'?1.4:J.type==='open'?.6:1);
    if(chance(p)){J.left+=ri(2,8);J.gb=Math.max(0,J.gb-15);if(c==='bezoek'){const fam=living(['partner','moeder','vader','broer','zus','vriend'])[0];if(fam)fam.rel=clamp(fam.rel-15);return `Bij de controle wordt het gevonden. ${fam?fam.first+' krijgt een bezoekverbod en is woest op je.':''} Jij krijgt extra straf.`}return 'Het wordt onderschept. Extra straf en een aantekening in je dossier.'}
    const n=ri(1,3);J.tr.st[k]=(J.tr.st[k]||0)+n;J.resp+=2;return `Het lukt. ${n} ${n===1?'partij':'partijen'} ${TR31[k][0].toLowerCase()} liggen nu verstopt in je cel.`},true,TR31[k][1])}})))})}}
E('j31_inspectie',{sys:1,need:()=>inJail()&&Object.values((S.crim.jail.tr||{}).st||{}).some(n=>n>0),t:'Celinspectie',x:'Om zes uur gaat de deur open. "Celinspectie. Iedereen op de gang."',ch:[
 ['🤞 Hopen dat ze niets vinden',()=>{const J=J31();if(chance(.45))return 'Ze halen je matras overhoop, maar vinden de holle poot van je bed niet.';const st=J.tr.st;J.tr.st={};J.left+=ri(3,9);J.gb=Math.max(0,J.gb-20);return `Ze vinden alles: ${Object.entries(st).filter(([k,n])=>n).map(([k])=>TR31[k][0].toLowerCase()).join(', ')}. Extra straf en een week isoleer.`}],
 ['💶 De bewaker iets toestoppen',()=>{const J=J31();const k=Math.round(800*(S.cpi||1));if(S.money>=k&&chance(.55+(anyBribed(J)?.3:0))){cash(-k);return `De bewaker kijkt vluchtig rond en loopt door. ${fmt(k)} armer.`}J.tr.st={};J.left+=ri(4,10);J.gb=Math.max(0,J.gb-25);return 'De bewaker meldt ook de poging tot omkoping. Je raakt alles kwijt en krijgt extra straf.'}],
 ['🚽 Snel alles door de wc',()=>{const J=J31();J.tr.st={};return 'Weg is je handel. Maar ze vinden niets.'}]]});

// ---------- 31.3 ontsnappen in stappen ----------
// [naam, emoji, uitleg, medestanders nodig, kans per voorbereidingsstap om ontdekt te worden, voorwaarde]
const ESC31={was:['Met de wasserijwagen','🧺','Verstopt tussen de lakens naar buiten',1,.06,()=>true],zh:['Tijdens een ziekenhuisbezoek','🏥','Je doet alsof je ziek bent en ontsnapt onderweg',1,.05,()=>true],
  uniform:['In een bewakersuniform','👮','Een gestolen uniform en een nagemaakte sleutel',2,.08,()=>true],heli:['Met een helikopter','🚁','Van de luchtplaats, opgehaald door je mensen buiten',2,.07,()=>!!(S.crim.org||(S.crim.cr&&S.crim.cr.rep>=300))]};
function escMenu(){const J=J31();const E_=J.esc;if(!E_||!E_.plan)return modal({title:'Een ontsnapping plannen',em:'🗺️',cat:J.name,text:'Kies je plan. Daarna zoek je medestanders en bereid je alles voor. Wie te veel praat, wordt verraden.',choices:opts(Object.entries(ESC31).map(([k,[n,e,d,c,,ok]])=>({t:`${e} ${n}`,s:ok()?`${d} · ${c} ${c===1?'medestander':'medestanders'}`:'Daarvoor heb je een bende of een grote naam buiten nodig',dis:!ok()||(J.type==='open'),on:()=>{closeModal();J.esc={plan:k,crew:[],prep:0};refreshSheet();toast('Plan gekozen')}})))});}
function escCrew(){const J=J31(),E_=J.esc;const pool=J.ppl.filter(p=>!E_.crew.includes(p.id));modal({title:'Medestanders',em:'🤝',cat:J.name,text:'Wie vraag je mee? Iemand die je goed kent, verraadt je minder snel.',choices:opts(pool.map(p=>({t:p.first,ic:faceOf(p),s:`band ${Math.round(p.rel)}% · zit voor ${p.w||'iets'}${p.gang?' · '+p.gang:''}`,on:()=>{closeModal();doAct('Medestander',()=>{if(chance(clamp(.25+p.rel/120+(p.gang&&p.gang===J.gang?.25:0),.1,.95))){E_.crew.push(p.id);return `${p.first} knikt. "Ik doe mee."`}if(chance(.3)){E_.prep=Math.max(0,E_.prep-30);J.gb=Math.max(0,J.gb-10);return `${p.first} wil niet. En een dag later vragen de bewakers je ineens heel veel.`}return `${p.first} schudt zijn hoofd. "Zonder mij."`},true,'🤝')}})))})}
function escPrep(){const J=J31(),E_=J.esc,P=ESC31[E_.plan];doAct('Voorbereiden',()=>{use('esc31');const p=P[4]*(J.type==='zwaar'?1.5:1)*(anyBribed(J)?.5:1)+E_.crew.length*.02;
  if(chance(p)){const t=E_.prep;J.esc=null;J.left+=ri(6,18);J.gb=Math.max(0,J.gb-25);if(J.type==='gesloten')moveType(J,'zwaar');return `Bij een celinspectie vinden ze je plannen. ${t>50?'Al dat werk voor niets.':''} Extra straf${J.type==='zwaar'?' en je gaat naar zwaarbeveiligd':''}.`}
  E_.prep=Math.min(100,E_.prep+ri(20,35));return E_.prep>=100?'Alles is klaar. Je wacht op het juiste moment.':pick(['Je tekent een plattegrond op de binnenkant van een boek.','Je noteert wanneer de bewakers wisselen.','Je regelt kleren voor buiten.','Je oefent elke nacht in je hoofd.'])+` (${E_.prep}% klaar)`},true,'🗺️')}
function escGo(){const J=J31(),E_=J.esc,P=ESC31[E_.plan];const b=snapSt();const steps=[['Wegkomen uit je cel','🔓','slot'],['Langs de bewakers','👮','bewaker'],['Naar buiten','🚨','vlucht']];let i=0,ok=0;S.acts.escape=1;
  const fail=where=>{J.esc=null;for(const id of E_.crew){const p=J.ppl.find(x=>x.id===id);if(p)p.rel=clamp(p.rel-20)}caughtEsc(J,where,b)};
  const next=()=>{if(i>=steps.length){J.esc=null;doAct('Ontsnapt',()=>escaped(J,`${P[1]} ${P[0]}: het lukt!${E_.crew.length?` Je medestanders gaan elk een andere kant op.`:''}`),true,P[1]);return}const [t,em,g]=steps[i++];
    modal({title:t,em,cat:`Ontsnapping · ${P[0]}`,text:pick(['Je hart bonkt in je keel.','Nu of nooit.','Je hoort voetstappen op de gang.']),choices:opts([{t:'Gaan!',cls:'go',on:()=>{closeModal();MGS[g](f=>{if(f>=.45||chance(.4+E_.crew.length*.1+(anyBribed(J)?.15:0))){ok++;next()}else fail(t.toLowerCase())},g==='vlucht'?(J.type==='zwaar'?2:1.3):undefined)}}],false)})};next()}

// ---------- 31.4 straf verkorten ----------
function shorten31(J){let m=0;const why=[];if(J.gb>=70){m+=ri(1,3);why.push('goed gedrag')}if(J.work){m+=1;why.push('werk')}if(J.study>0){m+=1;why.push('je opleiding')}return [m,why]}
F8.year.push(()=>{if(!S.alive||!inJail())return;const J=J31();if(!J||!J.type)return;
  const [m,why]=shorten31(J);if(m&&J.left>m+1){J.left-=m;L(`Strafkorting: ${m} ${m===1?'maand':'maanden'} eraf voor ${why.join(' en ')}.`,'good')}
  // handel verkopen
  const st=J.tr.st;const insp=Object.values(st).some(n=>n>0)&&chance(.22);let g=0;if(!insp)for(const k in st){if(!st[k])continue;g+=st[k]*TR31[k][3]*(S.cpi||1)*(.7+R()*.6);st[k]=0}if(g){g=Math.round(g);cash(g);J.resp+=3;L(`Je handel in de gevangenis levert ${fmt(g)} op.`,'sys')}
  // bendeleider verdient mee
  if(J.gang&&J.g31.rk>=2){const k=Math.round((J.g31.rk===3?2500:800)*(S.cpi||1));cash(k);J.resp+=2}
  // hooguit één gebeurtenis
  if(J.gang&&chance(.22)){J.g31.en=J.g31.en||pick(PGANG31.filter(x=>x!==J.gang));Q.push({id:'j31_strijd',c:{}})}
  else if(!J.gang&&J.resp<30&&J.type!=='open'&&chance(.18))Q.push({id:'j31_bedreigd',c:{}});
  else if(insp)Q.push({id:'j31_inspectie',c:{}});
  if(insp&&Q[Q.length-1].id!=='j31_inspectie')Q.push({id:'j31_inspectie',c:{}})});// een inspectie gaat voor; de handel wordt dan dit jaar niet verkocht

// ---------- in het gevangenisscherm ----------
jailActs=(f=>function(el){const r=f.apply(this,arguments);const J=J31();if(!J||!S.crim.jail)return r;const half=J.total-J.left>=J.total/2,two=J.total-J.left>=J.total*2/3;
  if(J.gang){const s=sec(el,`${J.gang}`);const need=[0,30,55,80][J.g31.rk+1];row(s,{ic:'🦹',t:`Je rang: ${PRK31[J.g31.rk]}`,s:J.g31.rk>=3?'Jij bent de baas op deze afdeling':`Opklimmen bij ${need}% respect (nu ${J.resp}%)`,dis:J.g31.rk>=3,dots:true,on:()=>gangUp31(J)});
    if(J.g31.en)row(s,{ic:'⚔️',t:`Vijand: ${J.g31.en}`,s:'Hou je ogen open op de luchtplaats',dis:true})}
  const t=sec(el,'Handel');const st=J.tr.st;const has=Object.entries(st).filter(([k,n])=>n>0);
  row(t,{ic:'📦',t:'Spullen naar binnen smokkelen',s:has.length?`In je cel: ${has.map(([k,n])=>`${TR31[k][1]} ${n}`).join(' ')} · aan het eind van het jaar verkocht`:'Sigaretten, telefoons, drugs, lekker eten',dis:(S.acts.smok31||0)>=3,dots:true,on:smuggle31});
  if(J.type!=='open'){const e=sec(el,'Ontsnapping plannen');const E_=J.esc;
    if(!E_)row(e,{ic:'🗺️',t:'Een plan kiezen',s:'Wasserijwagen, ziekenhuis, uniform of helikopter',dots:true,on:escMenu});
    else{const P=ESC31[E_.plan];row(e,{ic:P[1],t:P[0],s:`${E_.prep}% voorbereid · ${E_.crew.length}/${P[3]} medestanders`,dis:true});
      row(e,{ic:'🤝',t:'Medestander zoeken',s:E_.crew.length>=P[3]?'Je hebt genoeg mensen':'Vraag iemand van je afdeling',dis:E_.crew.length>=P[3],dots:true,on:escCrew});
      row(e,{ic:'🛠️',t:'Voorbereiden',s:E_.prep>=100?'Alles is klaar':`Elke stap kan ontdekt worden · nog ${Math.max(0,3-(S.acts.esc31||0))} keer dit jaar`,dis:E_.prep>=100||(S.acts.esc31||0)>=3,dots:true,on:escPrep});
      row(e,{ic:'🏃',t:'Uitvoeren',s:E_.prep<100?'Eerst alles voorbereiden':E_.crew.length<P[3]?'Je hebt nog medestanders nodig':S.acts.escape?'Dit jaar al een poging gedaan':'Drie momenten · minigames · mislukt = extra straf',cls:'special',dis:E_.prep<100||E_.crew.length<P[3]||!!S.acts.escape,dots:true,on:escGo});
      row(e,{ic:'🗑️',t:'Het plan opgeven',on:()=>{J.esc=null;refreshSheet()}})}}
  const k=sec(el,'Straf verkorten');const [m,why]=shorten31(J);
  row(k,{ic:'📉',t:'Strafkorting dit jaar',s:m?`${m} ${m===1?'maand':'maanden'} voor ${why.join(' en ')}`:'Werk, studeer of gedraag je goed (70%+) voor korting',dis:true});
  if(J.type!=='open'&&J.type!=='jeugd')row(k,{ic:'🏠',t:'Verlof aanvragen',s:!two?'Pas na twee derde van je straf':J.gb<60?'Pas bij goed gedrag (60%+)':S.acts.verlof?'Dit jaar al gehad':'Een weekend naar huis',dis:!two||J.gb<60||!!S.acts.verlof,dots:true,on:()=>doAct('Verlof',()=>{S.acts.verlof=1;for(const p of living(['moeder','vader','partner','kind']))p.rel=clamp(p.rel+ri(3,8));hap(8);if(chance(.05)){J.left+=ri(3,6);return 'Je komt twee uur te laat terug. Je verlof wordt ingetrokken en je krijgt extra straf.'}return 'Een weekend thuis. Je eigen bed. Maandagochtend sta je weer bij de poort.'},true,'🏠')});
  row(k,{ic:'⌚',t:'Enkelband aanvragen',s:J.left>6?'Kan in de laatste zes maanden':J.gb<60?'Pas bij goed gedrag (60%+)':J.type==='zwaar'?'Niet vanuit zwaarbeveiligd':'De rest van je straf thuis uitzitten',dis:J.left>6||J.gb<60||J.type==='zwaar'||!!S.acts.enk31,dots:true,on:()=>{S.acts.enk31=1;doAct('Enkelband',()=>{if(chance(.6)){release('parole');return 'Je krijgt een enkelband om. De rest van je straf zit je thuis uit.'}return 'De rechter vindt het te vroeg. Afgewezen.'},true,'⌚')}});
  row(k,{ic:'👑',t:'Gratieverzoek',s:J.gratie?'Al een keer gedaan':'Een brief aan het staatshoofd. De kans is klein.',dis:!!J.gratie,dots:true,on:()=>{J.gratie=1;doAct('Gratie',()=>{if(chance(.03+(J.gb>=80?.04:0))){release('vrij');MS('Kreeg gratie',2);return 'Ongelooflijk: je krijgt gratie. Je bent vrij.'}return 'Na maanden komt het antwoord: afgewezen.'},true,'👑')}});
  return r})(jailActs);
