// Fase 33, het gevangenisscherm: vijf levens met elk een eigen invalshoek. Gebruik: URL=... node lives.js lives33.js
const BASE=`window.W={q:{},inJ:0,jm:0};const op=Q.push;Q.push=function(...a){for(const x of a)if(x&&inJail())W.q[x.id]=(W.q[x.id]||0)+1;return op.apply(this,a)};S.settings.mg=0;
  window.MKB=(k,n)=>{const T=BIZ[k];const b={id:uid(),type:k,name:n,buy:1e5,eq:100,demand:T.rev0*cpi_(),rev:T.rev0*cpi_(),staff:0,rep:60,age:2,cash:2e5,value:3e5,profit:0,mkt:0,loc:1,locs:[S.p.city],emp:[],sal:0};b.lo=[year()-2];b.v2=1;bizAddStaff(b,T.s0);S.biz.push(b);return b};
  window.SEE=()=>{if(inJail()){W.inJ++;render();if($('#scr-game').classList.contains('jailmode')&&/uitgezeten/.test($('#jdash').textContent))W.jm++}};`;
const SETUP=(extra='')=>`async()=>{${BASE};${extra}}`;
module.exports=[
 {name:'Ondernemer in de cel (NL): bedrijfsleider neemt het over, geen jaarplannen, daarna weer zelf de baas',cc:'NL',start:34,years:7,setup:SETUP("const b=MKB('restaurant','Da Mario');W.bid=b.id;Q.length=0;jail(40,'een overval op een juwelier');for(const x of Q)if(x.id==='j33_bedrijf')W.ask=1;Q.splice(Q.findIndex(x=>x.id==='j33_bedrijf'),1);EV.j33_bedrijf.ch[0][1]({});"),
  year:async(y,log)=>{SEE();const b=S.biz.find(x=>x.id===W.bid);if(b){if(inJail()&&b.j33==='mgr')W.mgr=1;if(!inJail()&&W.inJ&&isCeo(b))W.back=1}},
  check:async()=>({ok:W.ask&&W.mgr&&!W.q.b_plan&&!W.q.s_bizcash&&W.jm>=2&&(W.back||!S.biz.length),msg:`vraag bij opsluiten ${!!W.ask}, bedrijfsleider ${!!W.mgr}, jaarplan in de cel ${W.q.b_plan||0}, rood ${W.q.s_bizcash||0}, gevangenisscherm ${W.jm}/${W.inJ} jaar, weer baas ${!!W.back}${S.biz.length?'':' (bedrijf failliet of verkocht)'}`})},
 {name:'Jongere in de jeugdinrichting (BE, 15): geen uitnodigingen of berichten, scherm werkt, daarna terug',cc:'BE',start:15,years:5,setup:SETUP("Q.length=0;jail(30,'een overval op een tankstation');W.ib0=(S.inbox||[]).length;"),
  year:async(y,log)=>{SEE();if(inJail())W.ibMax=Math.max(W.ibMax||0,(S.inbox||[]).length-W.ib0);W.type=W.type||(S.crim.jail&&S.crim.jail.type)},
  check:async()=>({ok:W.jm>=1&&!(W.ibMax>0),msg:`${W.type}, gevangenisscherm ${W.jm}/${W.inJ} jaar, nieuwe berichten in de cel ${W.ibMax||0}, nu ${inJail()?'nog vast':'vrij'}`})},
 {name:'Modelgevangene (UK): dagritme werken en opleiding, diploma en strafkorting',cc:'UK',start:28,years:8,setup:SETUP("Q.length=0;jail(84,'drugshandel');const J=prisonPeople(S.crim.jail);J.gb=75;J.rit=[];ritSet('werk');J.study=1;J.rit=['werk','leer'];W.total=J.total;"),
  year:async(y,log)=>{SEE();const J=S.crim.jail;if(J){J.gb=Math.max(J.gb,72);W.k=(J.kort||[]).filter(x=>x.m<0).length;W.dip=W.dip||S.edu.deg.some(d=>d.ty==='mbo')}else W.out=W.out||ageY()},
  check:async()=>({ok:W.dip&&(W.k||0)>=2,msg:`diploma ${!!W.dip}, ${W.k||0}× strafkorting, vrij op ${W.out||'-'} jaar (straf ${Math.round(W.total/12)} jaar vanaf 28)`})},
 {name:'Bendelid (US): dagritme bendezaken en sporten, respect en rang',cc:'US',start:25,years:6,setup:SETUP("Q.length=0;jail(120,'een overval');const J=prisonPeople(S.crim.jail);J.gang='Club 13';J31();J.rit=['bende','sport'];W.r0=J.resp;"),
  year:async(y,log)=>{SEE();const J=S.crim.jail;if(J){J31();W.r=Math.max(W.r||0,J.resp);W.rk=Math.max(W.rk||0,J.g31.rk);if(!J.gang){J.gang='Club 13';J.rit=['bende','sport']}}},
  check:async()=>({ok:(W.r||0)>W.r0&&W.jm>=3,msg:`respect ${W.r0}→${W.r}, hoogste rang ${PRK31[W.rk||0]}, gevangenisscherm ${W.jm}/${W.inJ}, bendestrijd ${W.q.j31_strijd||0}×`})},
 {name:'Oud leven (NL) dat al vastzat vóór deze versie, minigames aan: tabbladen echt aangetikt',cc:'NL',start:33,years:5,setup:SETUP("S.settings.mg=1;S.crim.jail={left:44,total:60,resp:30,gb:55,gang:null,work:false,tunnel:0,study:0,cell:null,contra:0};"),
  year:async(y,log)=>{SEE();if(!inJail())return;const sl=ms=>new Promise(r=>setTimeout(r,ms));for(const id of ['#t-job','#t-assets','#t-rel','#t-act']){$(id).click();await sl(250);W.tabs=(W.tabs||0)+(/Dagritme|Je straf|Mensen|Plannen|Medegevangenen|Riskant/.test($('#sheet').textContent)?1:0);closeSheet();await sl(250)}
    const c=document.querySelector('#jdash [data-rit="lees"]');if(c){c.click();await sl(30)}},
  check:async()=>({ok:W.jm>=2&&(W.tabs||0)>=6,msg:`gevangenisscherm ${W.jm}/${W.inJ}, tabbladen goed ${W.tabs}, nu ${inJail()?'vast':'vrij, scherm weer normaal: '+!$('#scr-game').classList.contains('jailmode')}`})},
];
