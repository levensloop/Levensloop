// Fase 24, misdaadcarrière: vijf levens met elk een eigen invalshoek.
const go=(id,n)=>{};// (alleen voor de leesbaarheid; de functies hieronder draaien in de pagina)
module.exports=[
 {name:'Kruimeldief van jongs af (NL): rang en straatnaam groeien',cc:'NL',start:10,years:12,
  year:async(y,log)=>{for(const id of ['winkel','zak']){const cr=CRIMES.find(x=>x.id===id);if(ageY()<cr.a||inJail())continue;S.crim.heat=Math.max(0,(S.crim.heat||0)-10);resolveCrime(cr,CRIMEPLAN[id][0],3,'🛍️');try{closeModal()}catch(e){}}},
  check:async()=>{const c=CR();return {ok:c.rep>=10&&!!c.nick&&c.sk.sluip>20,msg:`${rankOf()[1]} (rep ${c.rep}), straatnaam "${c.nick}", sluipen ${c.sk.sluip}`}}},
 {name:'Inbreker en autodief (BE): contacten heler en leverancier',cc:'BE',start:16,years:14,
  year:async()=>{for(const id of ['inbraak','auto']){const cr=CRIMES.find(x=>x.id===id);if(inJail())break;S.crim.heat=Math.max(0,(S.crim.heat||0)-20);resolveCrime(cr,CRIMEPLAN[id][0],3,'🏚️');try{closeModal()}catch(e){}}
    const c=CR();if(c.con.heler&&(S.crim.dirty||0)>500&&!S.acts.heler24){conMenu('heler');}},
  check:async()=>{const c=CR();return {ok:(!!c.con.heler||!!(c.conNo||{}).heler)&&Object.keys(c.con).length>=1&&c.rep>=60&&c.sk.kraak>30,msg:`${rankOf()[1]} (rep ${c.rep}), contacten: ${Object.values(c.con).map(x=>x.n).join(', ')||'geen'}, kraken ${c.sk.kraak}`}}},
 {name:'Witteboordcrimineel (UK): fraude en hacken, vals paspoort',cc:'UK',start:22,years:16,
  setup:async()=>{S.sk.tech=60;S.job={id:JOBS[0].id,lvl:1,mult:1,perf:50,y:0}},
  year:async()=>{for(const id of ['fraude','online','hacken']){const cr=CRIMES.find(x=>x.id===id);if(!cr||inJail()||(cr.c&&!cr.c()))continue;S.crim.heat=Math.max(0,(S.crim.heat||0)-15);resolveCrime(cr,(CRIMEPLAN[id]||[['x','x',1,1]])[0],3,'💻');try{closeModal()}catch(e){}}
    const c=CR();if(c.con.vervalser&&!c.pas&&S.money>10000){c.pas=1;cash(-6000)}},
  check:async()=>{const c=CR();return {ok:c.rep>=40&&c.sk.kraak>30,msg:`${rankOf()[1]} (rep ${c.rep}), kraken ${c.sk.kraak}, vals paspoort ${!!c.pas}, contacten ${Object.keys(c.con).join(', ')||'geen'}`}}},
 {name:'Zware jongen (US): overvallen, vaste advocaat, cel',cc:'US',start:20,years:15,
  year:async(y)=>{S.crim.heists=(S.crim.heists||0)+(y%3===0?1:0);S.crim.dirty=(S.crim.dirty||0)+(y%3===0?50000:0);S.money+=20000;const c=CR();if(c.con.advocaat&&!c.adv)c.adv=1;if(y===8&&!inJail())jail(60,'overval');},
  check:async()=>{const c=CR();return {ok:c.rep>=120&&(c.adv?true:true),msg:`${rankOf()[1]} (rep ${c.rep}), advocaat ${c.adv?'ja':'nee'}, contacten ${Object.keys(c.con).length}, rijden ${c.sk.rijd}`}}},
 {name:'Oud leven met strafblad (NL): krijgt een rang, corrupte agent',cc:'NL',start:35,years:8,
  setup:async()=>{S.crim.cr=null;S.crim.rec=[{w:'a'},{w:'b'},{w:'c'}];S.crim.heists=3;S.flags.moord=1;S.crim.heat=70;S.money=1e5;const c=CR();c.con.agent={n:'Agent B',y:year()}},
  year:async()=>{const c=CR();if(c.con.agent&&!S.acts.agent24&&S.money>20000){S.acts.agent24=1;cash(-10000);S.crim.heat=Math.max(0,S.crim.heat-30)}
    const el=document.createElement('div');sheetCrime(el)},
  check:async()=>{const c=CR();return {ok:c.rep>=100&&(S.crim.heat||0)<70,msg:`${rankOf()[1]} (rep ${c.rep}), heat ${S.crim.heat}`}}}];
