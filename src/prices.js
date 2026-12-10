/* ================= Geen inflatie (10 december 2026) =================
   Keuze Thijmen: zoals BitLife blijven prijzen en lonen altijd op het niveau van 2026 (S.cpi = 1, zie advance in engine.js).
   Bestaande levens met een hogere prijsindex gaan terug: huur, huizen en hypotheken, auto's, bedrijven en hun personeel,
   pensioen en alimentatie worden gedeeld door de oude index. Geld op de bank, beleggingen en zwart geld blijven staan.
   Ook na terugspoelen naar een oude opname gebeurt dit opnieuw (wrapper om advance). */
function deflate(s){if(!s||!(s.cpi>1.0001))return false;const k=s.cpi;const d=v=>typeof v==='number'?Math.round(v/k):v;
  if(s.home){s.home.rent=d(s.home.rent);if(s.home.r36)s.home.r36=d(s.home.r36)}
  for(const p of s.props||[])for(const f of ['value','buy','mort','mort0','price','paid'])if(typeof p[f]==='number')p[f]=d(p[f]);
  for(const c of s.cars||[])for(const f of ['value','buy'])if(typeof c[f]==='number')c[f]=d(c[f]);
  for(const b of s.biz||[]){for(const f of ['value','buy','demand','rev','sal','rent','profit'])if(typeof b[f]==='number')b[f]=d(b[f]);for(const e of b.emp||[])if(typeof e.wage==='number')e.wage=d(e.wage)}
  if(typeof s.pension==='number')s.pension=d(s.pension);if(s.alim&&typeof s.alim.amt==='number')s.alim.amt=d(s.alim.amt);
  if(s.flags){s.flags.mk=null;s.flags.defl=Math.round(k*100)/100}s.cpi=1;return true}
migrate=(f=>function(s){const r=f.apply(this,arguments);try{deflate(s)}catch(e){}return r})(migrate);
advance=(f=>function(){try{if(S&&deflate(S))L('Prijzen en lonen staan weer op het gewone niveau.','sys')}catch(e){}return f.apply(this,arguments)})(advance);
