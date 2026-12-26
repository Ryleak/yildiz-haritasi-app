// 5-Method Birth Time Rectification (Rektifikasyon) Engine.
// Combines: (1) Solar Arc Directions to ASC/MC, (2) Outer Transits to Angles & Event Cusps,
// (3) Secondary Progressed ASC/MC & Progressed Moon House, (4) Annual Profection & Solar Return Rising House,
// and (5) Pre-Event Eclipses to ASC/MC — plus optional MC Career calibration.
// Two-stage search: 4-minute coarse scan across chosen window -> 1-minute refinement around top distinct peaks.
import {owner,sign} from './evidence.js';
import {chart,skyAt,wrap} from './engine.js';

const say=(v,en)=>v.split('|')[+en];
const diff=(a,b)=>wrap(a-b+180)-180;
const deg=x=>Math.floor(wrap(x)/30);
const houseOf=(lon,c)=>1+c.findIndex((z,i)=>wrap(lon-z)<wrap(c[(i+1)%12]-z));
const flags=4|256;

// 10 major life turning-point categories mapped to natal houses, primary angles & significator planets.
export const rectifyEvents=[
 {id:'marriage',label:'Evlilik / Nişan / Ciddi Birliktelik|Marriage / Engagement / Major Partnership',houses:[7,5,1],angles:[16,17],planets:[3,5,6,0,1]},
 {id:'divorce',label:'Ayrılık / Boşanma|Separation / Divorce',houses:[7,1,8,12],angles:[16],planets:[7,6,9,4,3]},
 {id:'career',label:'İşe Giriş / Terfi / Meslek Zirvesi|Job Start / Promotion / Career Peak',houses:[10,6,1,2],angles:[17,16],planets:[6,5,0,4,9]},
 {id:'jobloss',label:'İşten Ayrılma / Kariyer Değişimi|Career Change / Job Exit',houses:[10,6,12,8],angles:[17],planets:[7,6,9,8]},
 {id:'move',label:'Taşınma / Ev Alımı / Şehir Değişimi|Relocation / Buying a Home / Moving',houses:[4,9,1,3],angles:[17,16],planets:[1,7,5,6]},
 {id:'child',label:'Çocuk Sahibi Olma|Birth of a Child',houses:[5,4,1,11],angles:[16,17],planets:[5,1,3,0]},
 {id:'abroad',label:'Yurt Dışına Çıkış / Üniversite / Mezuniyet|Going Abroad / University / Graduation',houses:[9,3,10,1],angles:[17,16],planets:[5,2,7,0]},
 {id:'loss',label:'Ailede Büyük Değişim / Kayıp|Major Family Shift / Loss',houses:[4,8,12,10],angles:[17,16],planets:[6,9,1,7]},
 {id:'health',label:'Ameliyat / Bedensel Kırılma|Surgery / Physical Turning Point',houses:[1,6,8,12],angles:[16],planets:[4,6,9,7]},
 {id:'money',label:'Büyük Maddi Kazanç / Yatırım / Borç Kırılması|Major Financial Milestone',houses:[2,8,10,5],angles:[17,16],planets:[5,3,6,9]}
];
const evMap=Object.fromEntries(rectifyEvents.map(e=>[e.id,e]));

// Optional qualitative MC / 10th-house career calibration (K0209).
export const careerOptions=[
 {id:'none',label:'Belirtmek istemiyorum (yalnızca olay tarihleriyle tara)|Do not specify (scan by event dates only)',signs:[],planets:[]},
 {id:'leader',label:'Yönetim, Liderlik, Girişimcilik, Siyaset|Management, Leadership, Entrepreneurship, Politics',signs:[0,4,9],planets:[0,6,4,5]},
 {id:'tech',label:'Mühendislik, Yazılım, Bilim, Teknoloji|Engineering, Software, Science, Technology',signs:[10,5,2,7],planets:[7,2,6]},
 {id:'art',label:'Sanat, Tasarım, Medya, Müzik, Moda|Art, Design, Media, Music, Fashion',signs:[6,1,4,11],planets:[3,8,0]},
 {id:'care',label:'Sağlık, Psikoloji, Danışmanlık, Sosyal Hizmet|Healthcare, Psychology, Consulting, Care',signs:[5,3,11,7],planets:[1,8,9]},
 {id:'edu',label:'Eğitim, Akademi, Hukuk, Yayıncılık, Turizm|Education, Academia, Law, Publishing, Travel',signs:[8,2,6],planets:[5,2]},
 {id:'fin',label:'Finans, Bankacılık, Ticaret, Gayrimenkul|Finance, Banking, Trade, Real Estate',signs:[1,9,7,3],planets:[3,6,5,9]}
];
const careerMap=Object.fromEntries(careerOptions.map(c=>[c.id,c]));

// Find Solar & Lunar Eclipses within 180 days prior to eventJd (used for Method 5).
function preEventEclipses(swe,eventJd){
 const list=[],sepOf=t=>diff(swe.calc_ut(t,1,flags)[0],swe.calc_ut(t,0,flags)[0]);
 let t=eventJd-180,u=sepOf(t);
 while(t<eventJd+10){
  const to=Math.min(eventJd+10,t+2.5),w=sepOf(to);
  for(const [kind,off] of [['solar',0],['lunar',180]]){
   const a=diff(u,off),z=diff(w,off);
   if(Math.abs(a)<45&&a*z<=0&&a!==0){
    let lo=t,hi=to;
    for(let i=0;i<14;i++){const m=(lo+hi)/2;if(a*diff(sepOf(m),off)<=0)hi=m;else lo=m}
    const tx=(lo+hi)/2;
    const sun=swe.calc_ut(tx,0,flags)[0],moon=swe.calc_ut(tx,1,flags)[0],node=swe.calc_ut(tx,11,flags)[0];
    const nd=Math.min(Math.abs(diff(sun,node)),Math.abs(diff(sun,wrap(node+180))));
    if(nd<=16.5)list.push({t:tx,kind,lon:kind==='solar'?sun:moon});
   }
  }
  t=to;u=w;
 }
 return list;
}

// Check tight hard/conjunction angle (0, 90, 180) between two longitudes within orb; returns {ang, err} or null.
function tightHit(u,v,orb,angs=[0,90,180]){
 const d=Math.abs(diff(u,v));
 let best=null;
 for(const ang of angs){
  const err=Math.abs(d-ang);
  if(err<=orb&&(!best||err<best.err))best={ang,err};
 }
 return best;
}

// Run full 2-stage multi-method rectification in the worker (or directly in tests).
// dayStartJd = JD of local 00:00 on birth date; startMin..endMin = local minutes offset (e.g. 0..1439).
export function rectifyBirthTime(swe,{dayStartJd,site,startMin=0,endMin=1436,events=[],career='none'}){
 if(!events.length)throw Error('rectify events required');
 const sMin=Math.max(0,Math.min(1436,Math.floor(startMin)));
 const eMin=Math.max(sMin,Math.min(1439,Math.floor(endMin)));
 const midJd=dayStartJd+(sMin+eMin)/2/1440;

 // 1. Precompute birth-day endpoints (00:00 and 24:00) for fast interpolation during Stage 1.
 const sky0=skyAt(swe,dayStartJd),sky1=skyAt(swe,dayStartJd+1);
 const birthPosAt=frac=>sky0.x.map((u,i)=>wrap(u+diff(sky1.x[i],u)*frac));

 // 2. Precompute each event's astronomical context ONCE!
 const prep=events.map((ev,idx)=>{
  const meta=evMap[ev.type]||rectifyEvents[0];
  const age=(ev.jd-midJd)/365.2422;
  const ageInt=Math.max(0,Math.floor(age));
  const sun0=swe.calc_ut(midJd,0,flags)[0],sunP=swe.calc_ut(midJd+age,0,flags)[0];
  const solarArc=wrap(sunP-sun0);
  const trSky=skyAt(swe,ev.jd);
  // Progressed Moon endpoints across the 24h birth window (at birthJd + age)
  const pm0=swe.calc_ut(dayStartJd+age,1,flags)[0],pm1=swe.calc_ut(dayStartJd+1+age,1,flags)[0];
  // Solar Return Ascendant for that event's birthday year (at event's Solar Return moment)
  const srT0=swe.solcross_ut(sky0.x[0],dayStartJd+ageInt*365.2422-3,4);
  const srT1=swe.solcross_ut(sky1.x[0],dayStartJd+1+ageInt*365.2422-3,4);
  const eclipses=preEventEclipses(swe,ev.jd);
  return {...ev,idx,meta,age,ageInt,solarArc,trSky,pm0,pm1,srT0,srT1,eclipses};
 });

 const careerRule=careerMap[career]||careerOptions[0];

 // Core evaluator for one candidate minute `m` (detailed=true collects human-readable proof objects).
 function evaluate(m,detailed=false){
  const frac=m/1440,candJd=dayStartJd+frac;
  const x=detailed?chart(swe,candJd,site).x:birthPosAt(frac);
  const {cusps,ascmc}=swe.houses(candJd,site.lat,site.lon,'P');
  const c=Array.from(cusps.slice(1)),asc=ascmc[0],mc=ascmc[1];
  const ascSign=deg(asc),mcSign=deg(mc);
  const total={score:0,sa:0,transit:0,prog:0,sr:0,eclipse:0};
  const proofs=[];

  for(const ev of prep){
   const {meta,age,ageInt,solarArc,trSky,pm0,pm1,srT0,srT1,eclipses}=ev;
   const evHits=[];
   let evScore=0;
   const primH=meta.houses[0];
   const primRuler=owner(c[primH-1]);
   const sigSet=new Set([...meta.planets,primRuler]);

   // --- Method 1: Solar Arc Directions (<= 1.25 deg orb) ---
   // (a) SA(ASC) & SA(MC) -> Natal planets; (b) SA(planets) -> Natal ASC & MC
   const saAsc=wrap(asc+solarArc),saMc=wrap(mc+solarArc);
   let bestSa=null;
   for(let p=0;p<=10;p++){
    const sigBoost=sigSet.has(p)?1.45:0.85;
    for(const [angPt,saPt,dir] of [[16,saAsc,'saAngle'],[17,saMc,'saAngle']]){
     const h=tightHit(saPt,x[p],1.25);
     if(h){
      const pts=9.5*sigBoost*(1-h.err/1.4)*(meta.angles.includes(angPt)?1.18:0.9);
      if(!bestSa||pts>bestSa.pts)bestSa={pts,dir,angPt,p,ang:h.ang,err:h.err};
     }
    }
    const saP=wrap(x[p]+solarArc);
    for(const [angPt,natAng] of [[16,asc],[17,mc]]){
     const h=tightHit(saP,natAng,1.25);
     if(h){
      const pts=9.5*sigBoost*(1-h.err/1.4)*(meta.angles.includes(angPt)?1.18:0.9);
      if(!bestSa||pts>bestSa.pts)bestSa={pts,dir:'saPlanet',angPt,p,ang:h.ang,err:h.err};
     }
    }
   }
   if(bestSa){
    evScore+=bestSa.pts;total.sa++;
    if(detailed)evHits.push({method:'sa',...bestSa});
   }

   // --- Method 2: Slow Transits (Jupiter..Pluto + North Node) × Angles & Primary Event House Cusp ---
   let bestTr=null;
   const cuspLon=c[primH-1];
   for(const p of [5,6,7,8,9,10]){
    const sigBoost=sigSet.has(p)?1.3:0.95;
    for(const [tgtType,tgtLon,orb,w] of [
     [16,asc,1.8,meta.angles.includes(16)?8.5:5.5],
     [17,mc,1.8,meta.angles.includes(17)?8.5:5.5],
     ['cusp',cuspLon,1.5,7.2]
    ]){
     const h=tightHit(trSky.x[p],tgtLon,orb,tgtType==='cusp'?[0,180]:[0,90,180]);
     if(h){
      const pts=w*sigBoost*(1-h.err/(orb+.25));
      if(!bestTr||pts>bestTr.pts)bestTr={pts,p,tgtType,primH,ang:h.ang,err:h.err};
     }
    }
   }
   if(bestTr){
    evScore+=bestTr.pts;total.transit++;
    if(detailed)evHits.push({method:'transit',...bestTr});
   }

   // --- Method 3: Secondary Progressed ASC/MC & Progressed Moon House ---
   const pHouses=swe.houses(candJd+age,site.lat,site.lon,'P').ascmc;
   const pAsc=pHouses[0],pMc=pHouses[1];
   let bestProg=null;
   for(let p=0;p<=9;p++){
    const sigBoost=sigSet.has(p)?1.35:0.85;
    for(const [angPt,pVal] of [[16,pAsc],[17,pMc]]){
     const h=tightHit(pVal,x[p],1.3);
     if(h){
      const pts=7.5*sigBoost*(1-h.err/1.45);
      if(!bestProg||pts>bestProg.pts)bestProg={pts,angPt,p,ang:h.ang,err:h.err};
     }
    }
   }
   const pmLon=wrap(pm0+diff(pm1,pm0)*frac);
   const pmH=houseOf(pmLon,c);
   const pmHit=meta.houses.indexOf(pmH);
   if(bestProg){
    evScore+=bestProg.pts;total.prog++;
    if(detailed)evHits.push({method:'prog',...bestProg});
   }
   if(pmHit>=0){
    const pts=pmHit===0?3.4:1.7;
    evScore+=pts;
    if(!bestProg)total.prog++;
    if(detailed)evHits.push({method:'progMoon',pmH,pts});
   }

   // --- Method 4: Solar Return Rising House & Annual Profection ---
   const srT=srT0+(srT1-srT0)*frac;
   const srAsc=swe.houses(srT,site.lat,site.lon,'P').ascmc[0];
   const srNatH=houseOf(srAsc,c);
   const srMatch=meta.houses.indexOf(srNatH);
   const profH=(ageInt%12)+1;
   const profMatch=meta.houses.indexOf(profH);
   const profLord=owner(((ascSign+ageInt)%12)*30);
   const profLordH=houseOf(x[profLord],c);
   const profLordMatch=meta.houses.indexOf(profLordH);
   if(srMatch>=0||profMatch>=0||profLordMatch>=0){
    const pts=(srMatch===0?4.0:srMatch>0?2.0:0)+(profMatch===0?2.5:profMatch>0?1.2:0)+(profLordMatch===0?1.8:0);
    evScore+=pts;total.sr++;
    if(detailed)evHits.push({method:'sr',srNatH,profH,profLord,profLordH,srHit:srMatch>=0,profHit:profMatch>=0||profLordMatch>=0,pts});
   }

   // --- Method 5: Pre-Event Eclipses × ASC/DSC or MC/IC ---
   let bestEcl=null;
   for(const ecl of eclipses){
    for(const [angPt,natAng] of [[16,asc],[17,mc]]){
     const h=tightHit(ecl.lon,natAng,2.6);
     if(h){
      const pts=5.6*(1-h.err/3.0)*(meta.angles.includes(angPt)?1.15:0.9);
      if(!bestEcl||pts>bestEcl.pts)bestEcl={pts,kind:ecl.kind,angPt,ang:h.ang,err:h.err};
     }
    }
   }
   if(bestEcl){
    evScore+=bestEcl.pts;total.eclipse++;
    if(detailed)evHits.push({method:'eclipse',...bestEcl});
   }

   total.score+=evScore;
   if(detailed)proofs.push({evId:ev.type,dateStr:ev.dateStr,note:ev.note||'',score:+evScore.toFixed(1),hits:evHits});
  }

  // Optional Career / MC qualitative calibration (gentle tie-breaker)
  let careerHit=false;
  if(careerRule.id!=='none'){
   if(careerRule.signs.includes(mcSign)){total.score+=3.2;careerHit=true}
   for(const p of careerRule.planets){
    if(houseOf(x[p],c)===10){total.score+=2.2;careerHit=true;break}
   }
  }

  return {
   min:m,jd:candJd,asc,mc,ascSign,mcSign,
   score:total.score,
   counts:{sa:total.sa,transit:total.transit,prog:total.prog,sr:total.sr,eclipse:total.eclipse},
   careerHit,
   proofs
  };
 }

 // Stage 1: Coarse 4-minute scan across [sMin, eMin]
 const coarse=[];
 for(let m=sMin;m<=eMin;m+=4)coarse.push(evaluate(m,false));
 const avgScore=coarse.reduce((s,r)=>s+r.score,0)/Math.max(1,coarse.length);

 // Non-maximum suppression: pick up to 6 distinct peaks separated by >= 36 minutes
 const sorted=[...coarse].sort((a,b)=>b.score-a.score);
 const peaks=[];
 for(const cand of sorted){
  if(peaks.some(p=>Math.abs(p.min-cand.min)<36))continue;
  peaks.push(cand);
  if(peaks.length===6)break;
 }

 // Stage 2: 1-minute precision refinement (+/- 10 minutes) around each distinct peak
 const refined=[];
 for(const pk of peaks){
  const lo=Math.max(sMin,pk.min-10),hi=Math.min(eMin,pk.min+10);
  let best=pk;
  for(let m=lo;m<=hi;m++){
   const r=evaluate(m,false);
   if(r.score>best.score)best=r;
  }
  if(!refined.some(x=>Math.abs(x.min-best.min)<30))refined.push(evaluate(best.min,true));
 }
 refined.sort((a,b)=>b.score-a.score);
 const top=refined.slice(0,3);

 // Normalize transparent match confidence (48..95%) using both saturation & lift above average!
 const maxExpected=prep.length*22+(careerRule.id!=='none'?4:0);
 const candidates=top.map((r,rank)=>{
  const sat=Math.min(1,r.score/Math.max(1,maxExpected));
  const lift=Math.min(1,Math.max(0,(r.score-avgScore)/Math.max(6,avgScore*1.1)));
  const confidence=Math.max(46,Math.min(95,Math.round(44+sat*34+lift*20)));
  const hh=String(Math.floor(r.min/60)).padStart(2,'0'),mm=String(r.min%60).padStart(2,'0');
  return {...r,rank:rank+1,timeStr:`${hh}:${mm}`,hh,mm,confidence};
 });

 return {candidates,scanned:coarse.length,eventCount:prep.length,avgScore:+avgScore.toFixed(1)};
}

// Format one rectification proof hit cleanly in Turkish or English (zero degree symbols in reading view!).
export function formatRectifyHit(h,c){
 const {t,name,kinds,areas}=c;
 const angLbl=h.angPt===16?(h.ang===180?t('Eş ekseni (DSC)','Descendant (DSC)'):t('Yükselen (ASC)','Ascendant (ASC)')):(h.ang===180?t('Yuva ekseni (IC)','IC (Home axis)'):t('Tepe Noktası (MC)','Midheaven (MC)'));
 if(h.method==='sa'){
  return h.dir==='saAngle'
   ?t(`Solar Arc ${angLbl} – Natal ${name[h.p]} (${kinds[h.ang]})`,`Solar Arc ${angLbl} – Natal ${name[h.p]} (${kinds[h.ang]})`)
   :t(`Solar Arc ${name[h.p]} – Natal ${angLbl} (${kinds[h.ang]})`,`Solar Arc ${name[h.p]} – Natal ${angLbl} (${kinds[h.ang]})`);
 }
 if(h.method==='transit'){
  const tgt=h.tgtType==='cusp'?t(`${h.primH}. ev girişi (${areas[h.primH-1]})`,`House ${h.primH} cusp (${areas[h.primH-1]})`):angLbl;
  return t(`Transit ${name[h.p]} – ${tgt} (${kinds[h.ang]})`,`Transiting ${name[h.p]} – ${tgt} (${kinds[h.ang]})`);
 }
 if(h.method==='prog'){
  return t(`Progress ${angLbl} – Natal ${name[h.p]} (${kinds[h.ang]})`,`Progressed ${angLbl} – Natal ${name[h.p]} (${kinds[h.ang]})`);
 }
 if(h.method==='progMoon'){
  return t(`Progress Ay ${h.pmH}. evde (${areas[h.pmH-1]})`,`Progressed Moon in house ${h.pmH} (${areas[h.pmH-1]})`);
 }
 if(h.method==='sr'){
  const bits=[];
  if(h.srHit)bits.push(t(`Solar Return Yükseleni natal ${h.srNatH}. evde`,`Solar Return Rising in natal house ${h.srNatH}`));
  if(h.profHit)bits.push(t(`Profeksiyon ${h.profH}. ev (${name[h.profLord]})`,`Profection house ${h.profH} (${name[h.profLord]})`));
  return bits.join(' · ');
 }
 if(h.method==='eclipse'){
  return t(`${h.kind==='solar'?'Güneş':'Ay'} Tutulması – ${angLbl} (${kinds[h.ang]})`,`${h.kind==='solar'?'Solar':'Lunar'} Eclipse – ${angLbl} (${kinds[h.ang]})`);
 }
 return '';
}

// Quality-audited static explanatory notes for the Rectification UI (Turkish|English).
export const rectifyNotes={
 intro:'Doğum saatini tam bilmiyorsan hayatındaki büyük kırılmaları (evlilik, taşınma, terfi, mezuniyet, çocuk, ayrılık) gir. Motor beş ayrı tekniği (Solar Arc, Ağır Transitler, İkincil Progress, Solar Return ve Tutulmalar) aynı anda tarayıp en tutarlı aday doğum saatlerini çıkarır.|If you do not know your exact birth time, enter major life milestones (marriage, relocation, promotion, graduation, child, separation). Our engine cross-checks five methods at once (Solar Arc, Outer Transits, Secondary Progressions, Solar Return and Eclipses) to rank your strongest candidate birth times.',
 honesty:'En isabetli sonuç için en az 4, ideal olarak 5–8 farklı ve kesin tarihli kırılım ekle. Sabah, öğle veya akşam gibi kaba bir aralık biliyorsan seçmen isabeti belirgin biçimde artırır. Bu hesap resmi kayıt yerine astrolojik tutarlılığı en yüksek aday saatleri gösterir.|For sharp accuracy, enter at least 4—ideally 5 to 8—dated milestones across different life areas. Narrowing to morning, afternoon or night improves precision dramatically. Rather than replacing official records, this calculation ranks the astrologically most consistent candidate times.'
};

export const allRectifyTexts=()=>[rectifyNotes.intro,rectifyNotes.honesty];
