/* ================= FASE 57: gezin en nalatenschap (verbeterplan 8, gemiddeld zwaar) =================
   Wat er al was: opvang, clubs, huisregels (k.disc), rapport, studie betalen, testament, notaris, erfruzie (inheritFeud),
   stamboom (S.gens), bedrijven gaan naar je erfgenaam. Nieuw:
   - opvoeden met gevolgen: zelfvertrouwen k.zv57 naast discipline k.disc; op je kinds 18e het moment g57_18
     (k.o57 = wie je kind geworden is: karakter k.kt, kans op studeren k.study, k.tr57 = loopt vaak in zeven)
     en later g57_zorg (je volwassen kind in de problemen)
   - familienaam die groeit over generaties (FN57, fn57()), familiemotto S.mot57 met een klein voordeel voor je erfgenaam,
     prestatie dyn57 (vier sterke generaties)
   - familiebedrijf: je volwassen kind in de zaak (k.fb57, ervaring k.fx57), erfgenaam met ervaring start met zakeninstinct,
     b.g57 = de hoeveelste generatie het bedrijf runt, prestatie fb57 bij de derde generatie */

// ---------- opvoeden ----------
const zv57=k=>k.zv57??50;
function o57txt(k,d,z){d=d??(k.disc??50);z=z??zv57(k);return d>=60&&z>=60?'gedreven en zelfverzekerd':d<45&&z>=60?'eigenwijs en avontuurlijk':d>=60&&z<45?'plichtsgetrouw maar onzeker':d<45&&z<45?'stuurloos':'evenwichtig'}
F8.year.push(()=>{try{if(!S.alive||inJail())return;for(const k of living('kind')){const a=pAge(k);if(a<4)continue;
  if(a<=17){let d=((k.rel??50)-50)/8+(k.club?1.5:0)+(k.hr==='streng'?-1:.5)+((k.gr||6)>=7.5?1:(k.gr||6)<5.5?-1:0);k.zv57=clamp(Math.round(zv57(k)+d+ri(-2,2)))}
  if(a===18&&!k.o57){k.o57=o57txt(k);if(fmFree()&&isClose(k)){fmTake();Q.push({id:'g57_18',c:{id:k.id}})}else res57(k,0)}
  if(k.tr57&&a>=19&&a<=35&&!abroad(k)&&chance(.1)&&(k.trY57||0)<year()-2){k.trY57=year();Q.push({id:'g57_zorg',c:{id:k.id,w:pick(['schulden','boete','baan','huis'])}})}}}catch(e){console.warn(e)}});
// wie je kind wordt: karakter en studiekans volgen uit discipline en zelfvertrouwen (kz: keuze op de 18e verjaardag)
function res57(k,kz){const d=(k.disc??50)+(kz===2?6:0),z=zv57(k)+(kz===1?8:0);k.o57=o57txt(k,d,z);let kt=null,st=.5;
  if(d>=60&&z>=60){kt='Ambitieus';st=.85}else if(d<45&&z>=60){kt='Avontuurlijk';st=.35}else if(d>=60&&z<45){kt='Verlegen';st=.65}else if(d<45&&z<45){kt='Lui';st=.2;k.tr57=1}else if((k.rel??50)>=70){kt=chance(.5)?'Lief':'Zorgzaam'}
  if(kt)k.kt=kt;if(k.study==null||k.study===undefined)k.study=chance(st*((k.smarts||50)>=40?1:.5))?1:0;if(kz===3)k.rel=clamp((k.rel??50)+8);
  L(`🎂 ${k.first} is 18. ${k.o57==='evenwichtig'?'Een evenwichtig mens geworden':cap(k.o57)+' geworden'}${kt?` (${kt.toLowerCase()})`:''}.`,k.tr57?'':'good');return kt}
E('g57_18',{sys:1,need:c=>!!P(c.id)&&P(c.id).alive&&!inJail(),t:'Achttien',x:c=>{const k=P(c.id);return `${k.first} wordt 18. Je kijkt terug: ${k.first} is ${o57txt(k)} geworden. Wat geef je mee op deze dag?`},ch:[
 ['🌍 "Volg je dromen"',c=>{const k=P(c.id);const t=res57(k,1);return `${k.first} straalt. ${t==='Lui'?'Of er iets van terechtkomt, moet je nog zien.':'De wereld ligt open.'}`}],
 ['🎓 "Ga iets moois leren"',c=>{const k=P(c.id);res57(k,2);return k.study?`${k.first} schrijft zich in voor een opleiding.`:`${k.first} knikt, maar heeft andere plannen.`}],
 ['🏠 "Je bent hier altijd welkom"',c=>{const k=P(c.id);res57(k,3);return `${k.first} geeft je een lange knuffel.`}]]});
E('g57_zorg',{sys:1,need:c=>!!P(c.id)&&P(c.id).alive&&!inJail(),t:'Je kind in de problemen',x:c=>{const k=P(c.id);return {schulden:`${k.first} belt: de schulden lopen op. Er is ${fmt(cpiK(6000))} nodig.`,boete:`${k.first} heeft een flinke boete en durft het bijna niet te zeggen.`,baan:`${k.first} is weer ontslagen en weet niet hoe het verder moet.`,huis:`${k.first} kan de huur niet meer betalen en vraagt of ${f8Zijn(k.g)==='haar'?'ze':'hij'} weer thuis mag wonen.`}[c.w]},ch:[
 ['💶 Helpen met geld',c=>{const k=P(c.id);const g=cpiK(c.w==='schulden'?6000:c.w==='boete'?1500:3000);if(S.money<g)return 'Je hebt het geld zelf niet.';cash(-g);k.rel=clamp((k.rel??50)+6);if(chance(.25)){k.tr57=0;return `${k.first} is je dankbaar en zet de knop om.`}return `${k.first} is je dankbaar. Voor nu.`}],
 ['🗣️ Een eerlijk gesprek, geen geld',c=>{const k=P(c.id);if(chance(.4)){k.tr57=0;k.rel=clamp((k.rel??50)+3);return `Het is een moeilijk gesprek, maar het helpt. ${k.first} gaat het zelf oplossen.`}k.rel=clamp((k.rel??50)-6);return `${k.first} hangt boos op.`}],
 ['🙅 Het is tijd dat ze het zelf leren',c=>{const k=P(c.id);k.rel=clamp((k.rel??50)-10);if(chance(.2))k.tr57=0;return `${k.first} moet het zelf uitzoeken.`}]]});
Object.assign(EVMETA,{g57_18:['Familie','🎂'],g57_zorg:['Familie','🆘']});
F8.person.push((el,p)=>{if(p.role!=='kind'||!p.alive)return;const a=pAge(p);if(a<4)return;const s=sec(el,'🌱 Opvoeding');
  if(a<18){row(s,{ic:'🧭',t:`Discipline ${Math.round(p.disc??50)} · zelfvertrouwen ${zv57(p)}`,s:`Nu op weg naar: ${o57txt(p)}. Huisregels, clubs, rapport en jullie band tellen mee.`,dis:true})}
  else row(s,{ic:'🧭',t:p.o57?cap(p.o57)+' geworden':'Volwassen',s:p.tr57?'Loopt nog weleens vast':p.kt?`Karakter: ${p.kt.toLowerCase()}`:'',dis:true})});

// ---------- familienaam en motto ----------
const FN57=[['Gewone familie',0],['Bekende familie',1],['Gerespecteerde familie',2],['Invloedrijk geslacht',3],['Dynastie',4]];
const good57=()=>(S.gens||[]).filter(g=>(g.score||0)>=60).length;
function fn57(){const n=good57();let i=0;FN57.forEach((x,k)=>{if(n>=x[1])i=k});return i}
const MOT57={kennis:['📚','Kennis is macht','Je erfgenaam begint wat slimmer'],eer:['🛡️','Eer boven alles','Je erfgenaam begint met een goed karma'],familie:['❤️','Familie eerst','Je erfgenaam begint gelukkiger'],ondernemen:['🏢','Wie niet waagt, wie niet wint','Je erfgenaam heeft zakeninstinct']};
sheetTree=(f=>function(el){const r=f.apply(this,arguments);try{const i=fn57(),n=good57();const s=sec(el,'Je familienaam');
  row(s,{ic:['🏠','⭐','🎖️','🏰','👑'][i],t:`${S.p.last}: ${FN57[i][0].toLowerCase()}`,s:i<FN57.length-1?`${n} sterke ${n===1?'generatie':'generaties'} (levensscore 60+). Bij ${FN57[i+1][1]}: ${FN57[i+1][0].toLowerCase()}. Jij nu: ${lifeScore()}`:'Vier sterke generaties. Je naam gaat de geschiedenis in.',dis:true});
  const m=S.mot57&&MOT57[S.mot57];
  row(s,{ic:m?m[0]:'📜',t:m?`Motto: "${m[1]}"`:'Een familiemotto kiezen',s:m?m[2]:'Eén keer per familie · gaat over op elke generatie',dots:!m,dis:!!m||ageY()<18,on:m?null:()=>modal({title:'Familiemotto',em:'📜',cat:'Familie',text:'Wat wil je je kinderen en kleinkinderen meegeven?',choices:opts(Object.entries(MOT57).map(([k,[e,t,d]])=>({t:`${e} ${t}`,s:d,on:()=>{closeModal();S.mot57=k;L(`📜 Het motto van de familie ${S.p.last}: "${t}".`,'good');refreshSheet()}})))})});
}catch(e){console.warn(e)}return r})(sheetTree);
F8.inherit.push((old,n,ch,age)=>{try{if(old.mot57){n.mot57=old.mot57;const k=old.mot57;if(k==='kennis')n.st.smarts=clamp(n.st.smarts+5);if(k==='eer')n.karma=clamp((n.karma||55)+8);if(k==='familie')n.st.happy=clamp(n.st.happy+6);if(k==='ondernemen')n.sk.zaken=clamp((n.sk.zaken||0)+8)}
  // familiebedrijf
  if(ch&&ch.fb57&&(ch.fx57||0)>=1){const b=(n.biz||[]).find(x=>x.id===ch.fb57);n.sk.zaken=clamp((n.sk.zaken||0)+Math.min(40,ch.fx57*5));if(b)L(`🏢 Je werkte al ${ch.fx57} jaar in ${b.name}. Je kent het bedrijf door en door.`,'good')}
  for(const b of n.biz||[])b.g57=(b.g57||1)+1}catch(e){console.warn(e)}});

// ---------- familiebedrijf ----------
F8.year.push(()=>{try{for(const k of living('kind')){if(!k.fb57)continue;const b=S.biz.find(x=>x.id===k.fb57);if(!b||abroad(k)){k.fb57=0;continue}k.fx57=(k.fx57||0)+1;k.rel=clamp((k.rel??50)+1);if(k.fx57===5)L(`🏢 ${k.first} werkt nu 5 jaar in ${b.name} en kan het bedrijf later overnemen.`,'good')}}catch(e){console.warn(e)}});
sheetBiz=(f=>function(el,b){const r=f.apply(this,arguments);try{if(!S.biz.includes(b))return r;const ks=living('kind').filter(k=>pAge(k)>=18&&!abroad(k));const inn=ks.filter(k=>k.fb57===b.id);
  if(!ks.length&&!(b.g57>1))return r;const s=sec(el,b.g57>1?`Familiebedrijf · ${b.g57}e generatie`:'Familiebedrijf');
  for(const k of inn)row(s,{ic:faceOf(k),t:`${k.first} werkt mee`,s:`${k.fx57||0} jaar ervaring${(k.fx57||0)>=5?' · kan het later overnemen':''}`,dots:true,on:()=>modal({title:k.first,em:'🏢',cat:b.name,text:`${k.first} werkt al ${k.fx57||0} jaar in het bedrijf.`,choices:opts([{t:'Laten vertrekken',on:()=>{closeModal();k.fb57=0;k.job='';k.rel=clamp((k.rel??50)-4);refreshSheet()}},{t:'Blijven',cls:'go',on:closeModal}])})});
  for(const k of ks.filter(k=>!k.fb57))row(s,{ic:faceOf(k),t:`${k.first} in de zaak halen`,s:`${pAge(k)} jaar${k.job?' · nu '+k.job:''} · bouwt ervaring op voor later`,dots:true,on:()=>doAct('Familiebedrijf',()=>{if((k.rel??50)<35&&chance(.6))return `${k.first} heeft daar geen zin in.`;k.fb57=b.id;k.fx57=k.fx57||0;k.job=`werkt bij ${b.name}`;k.rel=clamp((k.rel??50)+4);return `${k.first} komt bij ${b.name} werken. Je ziet elkaar nu elke dag.`})})}catch(e){console.warn(e)}return r})(sheetBiz);

// ---------- prestaties en verhaal ----------
ACH.push(['dyn57','Een groot geslacht','Vier generaties met een levensscore van 60 of meer'],['fb57','Familiebedrijf','Een bedrijf dat de derde generatie haalt']);
F8.ach.push(add=>{if(good57()>=4)add('dyn57');if((S.biz||[]).some(b=>(b.g57||1)>=3))add('fb57')});
story=(f=>function(){const a=f.apply(this,arguments);try{if(Array.isArray(a)){const i=fn57();if(i>=2)a.push(`${S.p.first} kwam uit de ${FN57[i][0].toLowerCase()} ${S.p.last}${S.mot57?`, met als motto "${MOT57[S.mot57][1]}"`:''}.`);const b=(S.biz||[]).find(x=>(x.g57||1)>=2);if(b)a.push(`${S.p.first} runde ${b.name} als ${b.g57}e generatie.`)}}catch(e){}return a})(story);
