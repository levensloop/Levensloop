/* ================= FASE 47: politiek en macht =================
   Vraag Thijmen (13 dec): politici, rechters, havens en douane in je zak; macht kopen met effect op het hele spel; schandalen.
   47.1 vijf nieuwe soorten in je netwerk (NT38): burgemeester, korpschef, havenbaas, raadsheer bij de Hoge Raad, minister
        (veel reputatie nodig, duur in aanschaf en per jaar); effecten: minder politie in je gebieden, minder druk van het
        opsporingsteam, minder vangsten in de haven, lagere straffen
   47.2 wetten veranderen via je minister (in Je netwerk → Macht): wiet legaal, straffen verzachten (de echte wetten van het land,
        setLaw), een onderzoek stoppen; elke poging kan uitlekken
   47.3 schandalen (p47_schandaal): een journalist heeft bewijs; afkopen, laten zwijgen (spelregel) of je contact laten vallen */

Object.assign(NT38,{
 burgemeester:['🏛️','Een burgemeester','Minder politie in je wijken en steden',250000,80000,380],
 korpschef:['👮','Een korpschef','Minder politie overal en minder druk van het opsporingsteam',400000,120000,450],
 havenbaas:['⚓','Een havenbaas','Veel minder vangsten op je routes en in je landen',300000,100000,420],
 hoogrechter:['⚖️','Een raadsheer bij de Hoge Raad','Elke straf 30% lager',800000,250000,550],
 minister:['🎩','Een minister','Veel minder druk van het opsporingsteam, en wetten veranderen',2000000,600000,700]});
const TOP47=['burgemeester','korpschef','havenbaas','hoogrechter','minister'];
const macht47=()=>TOP47.filter(k=>hasNet(k)).length;
// effecten
druk44=(f=>function(){let p=f.apply(this,arguments);if(hasNet('korpschef'))p-=6;if(hasNet('minister'))p-=10;return Math.max(2,Math.round(p))})(druk44);
rtRisk40=(f=>function(r){const v=f.apply(this,arguments);return hasNet('havenbaas')?Math.max(.02,v*.5):v})(rtRisk40);
jail=(f=>function(m,w){if(hasNet('hoogrechter'))m=Math.max(1,Math.round(m*.7));return f.call(this,m,w)})(jail);
F8.year.push(()=>{try{if(!S.alive||!S.crim||!S.crim.org41)return;const b=hasNet('burgemeester'),k=hasNet('korpschef');if(b||k)for(const a of AR42()){if(b&&a.k!=='land')a.pol=clamp(a.pol-8,5,95);if(k)a.pol=clamp(a.pol-6,5,95)}
  // schandalen
  if(inJail()||Q.some(q=>/^p47_|^o44_inval|^v46_|^k45_/.test(q.id)))return;const top=NET38().filter(x=>!x.out&&TOP47.includes(x.k));if(top.length&&chance(.04*top.length))Q.push({id:'p47_schandaal',c:{id:pick(top).id}})}catch(e){console.warn(e)}});

// ---------- 47.2 wetten veranderen ----------
const LAW47=[
 ['wiet',1,'🌿','Wiet legaal maken',5000000,.6,'Wiet wordt legaal. Je dealers verkopen het voortaan in het volle licht, en de politie kijkt de andere kant op.'],
 ['straf',-1,'⚖️','Straffen verzachten',8000000,.5,'De straffen in het land worden milder. Voor iedereen, maar vooral voor jou.']];
function law47(L_){const [k,dir,ic,t,c,p,ok]=L_;const kost=cpiK(c);doAct(t,()=>{S.acts.law47=1;payDirty(kost);const mi=NET38().find(x=>x.k==='minister'&&!x.out);
  if(chance(p)){if(typeof setLaw==='function')setLaw(k,dir);S.crim.law47=Object.assign(S.crim.law47||{},{[k]:year()});repAdd(10);MS(`Liet de wet veranderen: ${t.toLowerCase()}`,2);return `${mi?mi.first+' '+mi.last:'Je minister'} brengt het voorstel net door de Kamer. ${ok}`}
  if(chance(.5))Q.splice(1,0,{id:'p47_schandaal',c:{id:mi&&mi.id}});return `Het voorstel haalt het niet. De oppositie stelt lastige vragen over wie er zo graag ${k==='wiet'?'legale wiet':'mildere straffen'} wil.`},true,ic)}
function stop47(){const o=typeof OT==='function'&&OT();const kost=cpiK(3000000);doAct('Een onderzoek stoppen',()=>{S.acts.law47=1;S.crim.stop47=year();payDirty(kost);
  if(chance(.5)){o.st=Math.max(0,o.st-2);o.pts=0;o.inf=null;ot44Log('Het onderzoek werd van hogerhand teruggeschroefd.');return `Een minister vraagt zich in een overleg hardop af of ${o.n} wel "proportioneel" bezig is. Een week later is het team gehalveerd.`}
  o.pts+=30;Q.splice(1,0,{id:'p47_schandaal',c:{id:(NET38().find(x=>x.k==='minister'&&!x.out)||{}).id}});return 'Iemand in het team weigert. Hij lekt het telefoontje naar de pers.'},true,'🎩')}
sheetNet38=(f=>function(el){const r=f.apply(this,arguments);try{if(!S.crim.org41||lvl41()<2)return r;const s=sec(el,`Macht · ${macht47()} van 5`);const mi=hasNet('minister'),jl=inJail();
  card(s,`<span class="muted">${TOP47.map(k=>`${NT38[k][0]} ${hasNet(k)?'✓':'·'}`).join('  ')}<br>Burgemeester, korpschef, havenbaas, Hoge Raad en een minister: hoe meer macht, hoe minder ze je kunnen raken. Elk jaar kost het geld, en een schandaal kan alles laten omvallen.</span>`);
  for(const L_ of LAW47){const [k,dir,ic,t,c]=L_;const done=typeof law==='function'&&((k==='wiet'&&law('wiet')===1)||(k==='straf'&&law('straf')<=.8));
    row(s,{ic,t,s:!mi?'Alleen met een minister in je netwerk':done?'Is al zo':S.acts.law47?'Dit jaar al iets geprobeerd':`${fmt(cpiK(c))} · kans ${Math.round(L_[5]*100)}% · kan uitlekken`,dis:!mi||done||!!S.acts.law47||jl||!canPay(cpiK(c)),dots:true,on:()=>law47(L_)})}
  const o=typeof OT==='function'&&OT();row(s,{ic:'🎩',t:'Een onderzoek naar jou stoppen',s:!mi?'Alleen met een minister in je netwerk':!o||o.st<0?'Er loopt geen onderzoek':S.crim.stop47>year()-3?'Kan maar eens in de drie jaar':`${fmt(cpiK(3000000))} · het team gaat twee stappen terug · kans 50%`,dis:!mi||!o||o.st<0||S.crim.stop47>year()-3||!!S.acts.law47||jl||!canPay(cpiK(3000000)),dots:true,on:stop47})}catch(e){console.warn(e)}return r})(sheetNet38);

// ---------- 47.3 schandalen ----------
const PERS47=['De Telegraaf','NRC','Follow the Money','een onderzoeksjournalist','een tv-programma'];
E('p47_schandaal',{sys:1,need:c=>!inJail()&&NET38().some(x=>x.id===c.id&&!x.out),t:'Een schandaal',x:c=>{const x=NET38().find(y=>y.id===c.id);return `${S.p.country==='NL'?cap(pick(PERS47)):'Een onderzoeksjournalist'} heeft bewijs: ${x.first} ${x.last} (${NT38[x.k][1].toLowerCase().replace(/^een /,'')}) krijgt al jaren geld van ${name41()}. Morgen staat het overal.`},ch:[
 ['💶 De journalist afkopen',c=>{const k=cpiK(1000000);if(!canPay(k))return 'Je hebt het geld er niet voor. Het verhaal komt uit.'+fall47(c.id);payDirty(k);if(chance(.7))return `Het verhaal verdwijnt in een la. Kosten: ${fmt(k)}.`;return `De journalist neemt het geld aan, en publiceert alsnog, met jouw omkoping erbij.${fall47(c.id)}`}],
 ['🤐 Laten zwijgen (spelregel)',c=>{if(chance(.6))return 'Een paar duidelijke woorden op een parkeerplaats. Het verhaal komt er niet.';const v=dosAdd('getuige','bedreiging van een journalist');return `Het lukt niet, en nu is er ook nog een aangifte. Je dossier groeit: +${v}%.${fall47(c.id)}`}],
 ['🚪 Je contact laten vallen',c=>fall47(c.id).trim()]]});
function fall47(id){const x=NET38().find(y=>y.id===id);if(!x||x.out)return '';x.out='ontslagen';x.loy=0;repAdd(-5);const o=typeof OT==='function'&&OT();if(o&&o.st>=0)o.pts+=20;S.crim.heat=clamp((S.crim.heat||0)+15);return ` ${x.first} ${x.last} moet aftreden. Alle ogen zijn nu op jou gericht.`}
EVMETA.p47_schandaal=['Politiek en macht','📰'];
