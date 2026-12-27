// 8-Method Birth Time Rectification (Rektifikasyon) Engine.
// Combines: (1) Solar Arc Directions to ASC/MC, (2) Outer Transits to Angles & Event Cusps,
// (3) Secondary Progressed ASC/MC, Progressed Moon House & Progressed Lunations,
// (4) Annual Profection, Solar Return Rising House & SR Sun/Moon Houses,
// (5) Pre-Event Eclipses to ASC/MC, (6) Event House Ruler (Dispositor) Activation,
// (7) Classical Persian Firdaria (Day/Night Time Lords), and (8) Optional MC Career + ASC Temperament Calibration.
// Adaptive resolution: direct 1-minute scan for narrow ranges (e.g. 17:40-17:59),
// 2-minute -> 1-minute for 6-hour windows, and 4-minute -> 1-minute for full 24-hour scans.
import {owner} from './evidence.js';
import {chart,skyAt,wrap} from './engine.js';

const diff=(a,b)=>wrap(a-b+180)-180;
const deg=x=>Math.floor(wrap(x)/30);
const houseOf=(lon,c)=>1+c.findIndex((z,i)=>wrap(lon-z)<wrap(c[(i+1)%12]-z));
const flags=4|256;

// 16 distinct real-life milestone categories mapped to natal houses, primary angles & significator planets.
export const rectifyEvents=[
 {id:'marriage',label:'Evlilik / Nikâh|Marriage / Wedding',houses:[7,1,5],angles:[16,17],planets:[3,5,6,0,1]},
 {id:'engagement',label:'Nişan / Büyük Aşk Başlangıcı|Engagement / Major Love Start',houses:[5,7,1],angles:[16],planets:[3,5,4,1]},
 {id:'divorce',label:'Ayrılık / Boşanma|Separation / Divorce',houses:[7,1,8,12],angles:[16],planets:[7,6,9,4,3]},
 {id:'child',label:'Çocuk Doğumu|Birth of a Child',houses:[5,4,1,11],angles:[16,17],planets:[5,1,3,0]},
 {id:'firstjob',label:'İlk İş / Büyük İşe Giriş|First Job / Major Job Start',houses:[10,6,2,1],angles:[17,16],planets:[6,5,0,2]},
 {id:'promotion',label:'Terfi / Unvan / Kendi İşini Kurma|Promotion / Title / Launching Venture',houses:[10,1,11,2],angles:[17,16],planets:[5,0,6,4,9]},
 {id:'jobloss',label:'İşten Ayrılma / Sektör Değişimi|Job Exit / Career Pivot',houses:[10,6,12,8],angles:[17],planets:[7,6,9,8]},
 {id:'move',label:'Taşınma / Ev Alımı / Şehir Değişimi|Relocation / Buying a Home / Moving',houses:[4,9,1,3],angles:[17,16],planets:[1,7,5,6]},
 {id:'study',label:'Üniversiteye Başlama / Mezuniyet|University Start / Graduation',houses:[9,3,10,1],angles:[17,16],planets:[5,2,0,6]},
 {id:'abroad',label:'Yurt Dışına Yerleşme / Uzun Seyahat|Moving Abroad / Major Travel',houses:[9,4,12,1],angles:[17,16],planets:[5,7,1,8]},
 {id:'sibling',label:'Kardeş Doğumu / Ailede Yeni Üye|Sibling Birth / Family Expansion',houses:[3,4,5],angles:[17],planets:[1,2,5,3]},
 {id:'loss',label:'Yakın Aile Kaybı / Büyük Yas|Major Family Loss / Bereavement',houses:[4,8,12,10],angles:[17,16],planets:[6,9,1,7]},
 {id:'health',label:'Ameliyat / Kaza / Hastane Süreci|Surgery / Accident / Hospital Stay',houses:[1,6,8,12],angles:[16],planets:[4,6,9,7]},
 {id:'money',label:'Büyük Maddi Kazanç / Miras / Yatırım|Major Financial Gain / Inheritance',houses:[2,8,5,10],angles:[17,16],planets:[5,3,6,9]},
 {id:'legal',label:'Askerlik / Hukuki Dava / Resmi Kırılma|Military / Legal Case / Official Shift',houses:[9,7,12,6],angles:[16,17],planets:[6,4,5,9]},
 {id:'award',label:'Ödül / Sahne / Medyada Görünürlük|Award / Stage / Public Recognition',houses:[10,5,11,1],angles:[17,16],planets:[0,5,3,7]}
];
const evMap={
 ...Object.fromEntries(rectifyEvents.map(e=>[e.id,e])),
 career:rectifyEvents.find(e=>e.id==='promotion')
};

// Optional qualitative MC / 10th-house career calibration.
export const careerOptions=[
 {id:'none',label:'Belirtmek istemiyorum|Do not specify',signs:[],planets:[]},
 {id:'leader',label:'Yönetim, Liderlik, Girişimcilik, Siyaset|Management, Leadership, Entrepreneurship, Politics',signs:[0,4,9],planets:[0,6,4,5]},
 {id:'tech',label:'Mühendislik, Yazılım, Bilim, Teknoloji|Engineering, Software, Science, Technology',signs:[10,5,2,7],planets:[7,2,6]},
 {id:'art',label:'Sanat, Tasarım, Medya, Müzik, Moda|Art, Design, Media, Music, Fashion',signs:[6,1,4,11],planets:[3,8,0]},
 {id:'care',label:'Sağlık, Psikoloji, Danışmanlık, Sosyal Hizmet|Healthcare, Psychology, Consulting, Care',signs:[5,3,11,7],planets:[1,8,9]},
 {id:'edu',label:'Eğitim, Akademi, Hukuk, Yayıncılık, Turizm|Education, Academia, Law, Publishing, Travel',signs:[8,2,6],planets:[5,2]},
 {id:'fin',label:'Finans, Bankacılık, Ticaret, Gayrimenkul|Finance, Banking, Trade, Real Estate',signs:[1,9,7,3],planets:[3,6,5,9]}
];
const careerMap=Object.fromEntries(careerOptions.map(c=>[c.id,c]));

// Optional qualitative ASC / First-Impression Temperament calibration (Method 7b).
export const ascOptions=[
 {id:'none',label:'Belirtmek istemiyorum|Do not specify',signs:[]},
 {id:'fire',label:'Atılgan, hızlı, enerjik ilk izlenim (Ateş)|Bold, brisk, high-energy presence (Fire)',signs:[0,4,8]},
 {id:'earth',label:'Sakin, ölçülü, güven veren duruş (Toprak)|Calm, composed, grounded presence (Earth)',signs:[1,5,9]},
 {id:'air',label:'Konuşkan, meraklı, genç ve hareketli hava (Hava)|Talkative, curious, lively presence (Air)',signs:[2,6,10]},
 {id:'water',label:'Sezgisel, derin bakışlı, koruyucu tavır (Su)|Intuitive, deep-eyed, protective presence (Water)',signs:[3,7,11]}
];
const ascMap=Object.fromEntries(ascOptions.map(a=>[a.id,a]));

// Classical Persian Firdaria (75-year cycle, Day vs Night Sect order; sub-periods in Chaldean order).
const chaldean=[0,3,2,1,6,5,4];
const firdariaDay=[[0,10],[3,8],[2,13],[1,9],[6,11],[5,12],[4,7],[10,3],[11,2]];
const firdariaNight=[[1,9],[6,11],[5,12],[4,7],[0,10],[3,8],[2,13],[10,3],[11,2]];
export function firdariaAt(isDay,age){
 const seq=isDay?firdariaDay:firdariaNight;
 let rem=((age%75)+75)%75;
 for(const [main,dur] of seq){
  if(rem<dur){
   if(main>=10)return {main,sub:main};
   const idx=chaldean.indexOf(main);
   const sub=chaldean[(idx+Math.min(6,Math.floor(rem/(dur/7))))%7];
   return {main,sub};
  }
  rem-=dur;
 }
 return {main:0,sub:0};
}

// Check whether an exact Secondary Progressed Lunation (New, First Quarter, Full, Last Quarter) occurs within +-1.2 years of age.
function nearProgLunation(swe,midJd,age){
 const lo=Math.max(0.5,age-1.2),hi=age+1.2;
 const sun=d=>swe.calc_ut(midJd+d,0,flags)[0],moon=d=>swe.calc_ut(midJd+d,1,flags)[0];
 for(let d=lo;d<hi;d+=.6){
  const d1=Math.min(hi,d+.6);
  const s0=sun(d),s1=sun(d1),m0=moon(d),m1=moon(d1);
  for(const [kind,off] of [['new',0],['first',90],['full',180],['last',270]]){
   const a=diff(m0,s0+off),z=diff(m1,s1+off);
   if(Math.abs(a)<28&&a*z<=0){
    const u=Math.abs(a)/(Math.abs(a)+Math.abs(z)+1e-6);
    return {kind,lon:moon(d+u*(d1-d))};
   }
  }
 }
 return null;
}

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

// Run full adaptive 8-method rectification (supports narrow minute ranges like 17:40-17:59 up to full 24h!).
export function rectifyBirthTime(swe,{dayStartJd,site,startMin=0,endMin=1439,events=[],career='none',ascHint='none'}){
 if(!events.length)throw Error('rectify events required');
 const sMin=Math.max(0,Math.min(1439,Math.floor(startMin)));
 const eMin=Math.max(sMin,Math.min(1439,Math.floor(endMin)));
 const span=eMin-sMin;
 const midJd=dayStartJd+(sMin+eMin)/2/1440;

 // 1. Precompute birth-day endpoints (00:00 and 24:00) + fast 15-minute solar altitude curve for exact Day/Night Sect!
 const sky0=skyAt(swe,dayStartJd),sky1=skyAt(swe,dayStartJd+1);
 const birthPosAt=frac=>sky0.x.map((u,i)=>wrap(u+diff(sky1.x[i],u)*frac));
 const altGrid=Array.from({length:97},(_,k)=>{
  const jd=dayStartJd+k/96;
  const sun=swe.calc_ut(jd,0,flags);
  return swe.azalt(jd,0,[site.lon,site.lat,0],0,15,Array.from(sun.slice(0,3))).trueAltitude;
 });
 const isDayAtMin=m=>{
  const pos=m/15,i=Math.min(95,Math.floor(pos)),f=pos-i;
  return altGrid[i]+(altGrid[i+1]-altGrid[i])*f>=0;
 };

 // 2. Precompute each event's astronomical context ONCE!
 const prep=events.map((ev,idx)=>{
  const meta=evMap[ev.type]||rectifyEvents[0];
  const age=(ev.jd-midJd)/365.2422;
  const ageInt=Math.max(0,Math.floor(age));
  const sun0=swe.calc_ut(midJd,0,flags)[0],sunP=swe.calc_ut(midJd+age,0,flags)[0];
  const solarArc=wrap(sunP-sun0);
  const trSky=skyAt(swe,ev.jd);
  const pm0=swe.calc_ut(dayStartJd+age,1,flags)[0],pm1=swe.calc_ut(dayStartJd+1+age,1,flags)[0];
  const progLun=nearProgLunation(swe,midJd,age);
  const srT0=swe.solcross_ut(sky0.x[0],dayStartJd+ageInt*365.2422-3,4);
  const srT1=swe.solcross_ut(sky1.x[0],dayStartJd+1+ageInt*365.2422-3,4);
  const srMoon0=swe.calc_ut(srT0,1,flags)[0],srMoon1=swe.calc_ut(srT1,1,flags)[0];
  const eclipses=preEventEclipses(swe,ev.jd);
  return {...ev,idx,meta,age,ageInt,solarArc,trSky,pm0,pm1,progLun,srT0,srT1,srMoon0,srMoon1,eclipses};
 });

 const careerRule=careerMap[career]||careerOptions[0];
 const ascRule=ascMap[ascHint]||ascOptions[0];

 // Core evaluator for one candidate minute `m` (detailed=true collects human-readable proof objects).
 function evaluate(m,detailed=false){
  const frac=m/1440,candJd=dayStartJd+frac;
  const x=detailed?chart(swe,candJd,site,false).x:birthPosAt(frac);
  const {cusps,ascmc}=swe.houses(candJd,site.lat,site.lon,'P');
  const c=Array.from(cusps.slice(1)),asc=ascmc[0],mc=ascmc[1];
  const ascSign=deg(asc),mcSign=deg(mc),isDay=isDayAtMin(m);
  const total={score:0,sa:0,transit:0,prog:0,sr:0,eclipse:0,ruler:0,firdaria:0};
  const proofs=[];

  for(const ev of prep){
   const {meta,age,ageInt,solarArc,trSky,pm0,pm1,progLun,srT0,srT1,srMoon0,srMoon1,eclipses,approxDay}=ev;
   const evHits=[];
   let evScore=0;
   const primH=meta.houses[0];
   const primRuler=owner(c[primH-1]);
   const sigSet=new Set([...meta.planets,primRuler]);
   const orbPad=approxDay?.35:0;

   // --- Method 1: Solar Arc Directions (<= 1.25 deg orb) ---
   const saAsc=wrap(asc+solarArc),saMc=wrap(mc+solarArc);
   let bestSa=null;
   for(let p=0;p<=10;p++){
    const sigBoost=sigSet.has(p)?1.45:0.85;
    for(const [angPt,saPt] of [[16,saAsc],[17,saMc]]){
     const h=tightHit(saPt,x[p],1.25+orbPad*.4);
     if(h){
      const pts=9.5*sigBoost*(1-h.err/(1.4+orbPad*.4))*(meta.angles.includes(angPt)?1.18:0.9);
      if(!bestSa||pts>bestSa.pts)bestSa={pts,dir:'saAngle',angPt,p,ang:h.ang,err:h.err};
     }
    }
    const saP=wrap(x[p]+solarArc);
    for(const [angPt,natAng] of [[16,asc],[17,mc]]){
     const h=tightHit(saP,natAng,1.25+orbPad*.4);
     if(h){
      const pts=9.5*sigBoost*(1-h.err/(1.4+orbPad*.4))*(meta.angles.includes(angPt)?1.18:0.9);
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
     [16,asc,1.8+orbPad,meta.angles.includes(16)?8.5:5.5],
     [17,mc,1.8+orbPad,meta.angles.includes(17)?8.5:5.5],
     ['cusp',cuspLon,1.5+orbPad,7.2]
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
     const h=tightHit(pVal,x[p],1.3+orbPad*.4);
     if(h){
      const pts=7.5*sigBoost*(1-h.err/(1.45+orbPad*.4));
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
   if(progLun){
    const lunH=houseOf(progLun.lon,c);
    const lunAng=tightHit(progLun.lon,asc,3.2,[0,180])?16:tightHit(progLun.lon,mc,3.2,[0,180])?17:null;
    const lunMatch=meta.houses.indexOf(lunH);
    if(lunAng||lunMatch>=0){
     const pts=lunAng?3.8:lunMatch===0?3.0:1.6;
     evScore+=pts;
     if(!bestProg&&pmHit<0)total.prog++;
     if(detailed)evHits.push({method:'progLun',kind:progLun.kind,lunH,lunAng,pts});
    }
   }

   // --- Method 4: Solar Return Rising House, SR Sun/Moon House & Annual Profection ---
   const srT=srT0+(srT1-srT0)*frac;
   const srH=swe.houses(srT,site.lat,site.lon,'P');
   const srAsc=srH.ascmc[0],srCusps=Array.from(srH.cusps.slice(1));
   const srNatH=houseOf(srAsc,c);
   const srMatch=meta.houses.indexOf(srNatH);
   const srSunH=houseOf(x[0],srCusps);
   const srMoonLon=wrap(srMoon0+diff(srMoon1,srMoon0)*frac);
   const srMoonH=houseOf(srMoonLon,srCusps);
   const srSunHit=meta.houses.indexOf(srSunH);
   const srMoonHit=meta.houses.indexOf(srMoonH);
   const profH=(ageInt%12)+1;
   const profMatch=meta.houses.indexOf(profH);
   const profLord=owner(((ascSign+ageInt)%12)*30);
   const profLordH=houseOf(x[profLord],c);
   const profLordMatch=meta.houses.indexOf(profLordH);
   if(srMatch>=0||srSunHit===0||srMoonHit===0||profMatch>=0||profLordMatch>=0){
    const pts=(srMatch===0?4.0:srMatch>0?2.0:0)+(srSunHit===0?2.2:0)+(srMoonHit===0?1.8:0)+(profMatch===0?2.5:profMatch>0?1.2:0)+(profLordMatch===0?1.8:0);
    evScore+=pts;total.sr++;
    if(detailed)evHits.push({method:'sr',srNatH,srSunH,srMoonH,srSunMatch:srSunHit===0,srMoonMatch:srMoonHit===0,profH,profLord,profLordH,srHit:srMatch>=0,profHit:profMatch>=0||profLordMatch>=0,pts});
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

   // --- Method 6: Classical Event-House Ruler Activation (Outer Transits or Solar Arc hitting primary house ruler!) ---
   let bestRuler=null;
   const rLon=x[primRuler];
   for(const p of [5,6,7,8,9,10]){
    const h=tightHit(trSky.x[p],rLon,1.65+orbPad,[0,90,180]);
    if(h){
     const pts=6.2*(1-h.err/(1.9+orbPad));
     if(!bestRuler||pts>bestRuler.pts)bestRuler={pts,src:'transit',p,primH,primRuler,ang:h.ang,err:h.err};
    }
   }
   for(let p=0;p<=9;p++){
    const h=tightHit(wrap(x[p]+solarArc),rLon,1.15+orbPad*.35,[0,90,180]);
    if(h){
     const pts=5.8*(1-h.err/(1.35+orbPad*.35));
     if(!bestRuler||pts>bestRuler.pts)bestRuler={pts,src:'sa',p,primH,primRuler,ang:h.ang,err:h.err};
    }
   }
   // Reverse Solar Arc: SA(primRuler) meeting natal ASC or MC!
   const saRuler=wrap(rLon+solarArc);
   for(const [angPt,natAng] of [[16,asc],[17,mc]]){
    const h=tightHit(saRuler,natAng,1.2+orbPad*.35,[0,90,180]);
    if(h){
     const pts=6.0*(1-h.err/(1.4+orbPad*.35));
     if(!bestRuler||pts>bestRuler.pts)bestRuler={pts,src:'saRev',p:angPt,primH,primRuler,ang:h.ang,err:h.err};
    }
   }
   if(bestRuler){
    evScore+=bestRuler.pts;total.ruler++;
    if(detailed)evHits.push({method:'ruler',...bestRuler});
   }

   // --- Method 7: Classical Persian Firdaria (Day vs Night Time Lords at event age!) ---
   const fird=firdariaAt(isDay,age);
   let fPts=0;
   if(fird.sub===primRuler)fPts+=2.6;
   if(fird.main===primRuler)fPts+=1.8;
   if(meta.planets.includes(fird.sub))fPts+=1.5;
   else if(meta.planets.includes(fird.main))fPts+=1.0;
   if(fird.sub<=11&&houseOf(x[fird.sub],c)===primH)fPts+=1.4;
   fPts=Math.min(4.2,fPts);
   if(fPts>=1.5){
    evScore+=fPts;total.firdaria++;
    if(detailed)evHits.push({method:'firdaria',isDay,main:fird.main,sub:fird.sub,pts:fPts});
   }

   total.score+=evScore;
   if(detailed)proofs.push({evId:ev.type,dateStr:ev.dateStr,note:ev.note||'',score:+evScore.toFixed(1),hits:evHits});
  }

  // Method 8: Optional Career / MC & First-Impression / ASC qualitative calibration (gentle tie-breakers)
  let careerHit=false,ascHit=false;
  if(careerRule.id!=='none'){
   if(careerRule.signs.includes(mcSign)){total.score+=3.2;careerHit=true}
   for(const p of careerRule.planets){
    if(houseOf(x[p],c)===10){total.score+=2.2;careerHit=true;break}
   }
  }
  if(ascRule.id!=='none'&&ascRule.signs.includes(ascSign)){
   total.score+=3.5;ascHit=true;
  }

  const ascRuler=owner(asc),mcRuler=owner(mc);
  return {
   min:m,jd:candJd,asc,mc,ascSign,mcSign,isDay,
   ascRuler,ascRulerSign:deg(x[ascRuler]),ascRulerHouse:houseOf(x[ascRuler],c),
   mcRuler,mcRulerHouse:houseOf(x[mcRuler],c),
   sunHouse:houseOf(x[0],c),moonHouse:houseOf(x[1],c),
   score:total.score,
   counts:{sa:total.sa,transit:total.transit,prog:total.prog,sr:total.sr,eclipse:total.eclipse,ruler:total.ruler,firdaria:total.firdaria},
   careerHit,ascHit,
   proofs
  };
 }

 // Adaptive resolution based on search window span!
 // Narrow minute ranges (<= 90 min, e.g. 17:40-17:59): direct 1-minute scan of EVERY single minute!
 const coarseStep=span<=90?1:span<=360?2:4;
 const minSep=span<=10?1:span<=45?3:span<=120?8:span<=360?18:36;

 const coarse=[];
 for(let m=sMin;m<=eMin;m+=coarseStep)coarse.push(evaluate(m,false));
 if(coarse.at(-1)?.min!==eMin)coarse.push(evaluate(eMin,false));
 const avgScore=coarse.reduce((s,r)=>s+r.score,0)/Math.max(1,coarse.length);

 // Pick distinct peaks separated by adaptive minSep
 const sorted=[...coarse].sort((a,b)=>b.score-a.score);
 const peaks=[];
 for(const cand of sorted){
  if(peaks.some(p=>Math.abs(p.min-cand.min)<minSep))continue;
  peaks.push(cand);
  if(peaks.length===6)break;
 }

 // Refine each peak at 1-minute precision (skip redundant scan when coarseStep is already 1!)
 const refined=[];
 for(const pk of peaks){
  let best=pk;
  if(coarseStep>1){
   const pad=coarseStep===2?6:10;
   const lo=Math.max(sMin,pk.min-pad),hi=Math.min(eMin,pk.min+pad);
   for(let m=lo;m<=hi;m++){
    const r=evaluate(m,false);
    if(r.score>best.score)best=r;
   }
  }
  if(!refined.some(x=>Math.abs(x.min-best.min)<Math.max(1,minSep-2)))refined.push(evaluate(best.min,true));
 }
 refined.sort((a,b)=>b.score-a.score);
 const top=refined.slice(0,3);

 const maxExpected=prep.length*30+(careerRule.id!=='none'?4:0)+(ascRule.id!=='none'?3.5:0);
 const candidates=top.map((r,rank)=>{
  const sat=Math.min(1,r.score/Math.max(1,maxExpected));
  const lift=Math.min(1,Math.max(0,(r.score-avgScore)/Math.max(5,avgScore*1.05)));
  const confidence=Math.max(46,Math.min(95,Math.round(44+sat*34+lift*20)));
  const hh=String(Math.floor(r.min/60)).padStart(2,'0'),mm=String(r.min%60).padStart(2,'0');
  return {...r,rank:rank+1,timeStr:`${hh}:${mm}`,hh,mm,confidence};
 });

 const gapPct=candidates.length>=2?Math.round((candidates[0].score-candidates[1].score)/Math.max(1,candidates[0].score)*100):100;
 const separation=gapPct>=10?'clear':'close';

 // For narrow ranges (<= 60 min, e.g. 17:40-17:59), return minute-by-minute score profile for visual clarity!
 const maxS=Math.max(1,...coarse.map(r=>r.score));
 const minuteProfile=span<=60?coarse.map(r=>({
  timeStr:`${String(Math.floor(r.min/60)).padStart(2,'0')}:${String(r.min%60).padStart(2,'0')}`,
  pct:Math.max(12,Math.round(r.score/maxS*100)),
  best:r.min===top[0]?.min
 })):[];

 return {candidates,scanned:coarse.length,coarseStep,span,eventCount:prep.length,avgScore:+avgScore.toFixed(1),separation,gapPct,minuteProfile};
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
 if(h.method==='progLun'){
  const lunLbl={new:t('Progress Yeni Ay','Progressed New Moon'),first:t('Progress İlk Dördün','Progressed First Quarter'),full:t('Progress Dolunay','Progressed Full Moon'),last:t('Progress Son Dördün','Progressed Last Quarter')}[h.kind];
  return h.lunAng
   ?t(`${lunLbl} – ${h.lunAng===16?'Yükselen ekseni':'MC ekseni'} (${h.lunH}. ev)`,`${lunLbl} – ${h.lunAng===16?'Ascendant axis':'MC axis'} (H${h.lunH})`)
   :t(`${lunLbl} ${h.lunH}. evde (${areas[h.lunH-1]})`,`${lunLbl} in house ${h.lunH} (${areas[h.lunH-1]})`);
 }
 if(h.method==='sr'){
  const bits=[];
  if(h.srHit)bits.push(t(`Solar Return Yükseleni natal ${h.srNatH}. evde`,`Solar Return Rising in natal house ${h.srNatH}`));
  if(h.srSunMatch)bits.push(t(`SR Güneş ${h.srSunH}. evde`,`SR Sun in house ${h.srSunH}`));
  if(h.srMoonMatch)bits.push(t(`SR Ay ${h.srMoonH}. evde`,`SR Moon in house ${h.srMoonH}`));
  if(h.profHit)bits.push(t(`Profeksiyon ${h.profH}. ev (${name[h.profLord]})`,`Profection house ${h.profH} (${name[h.profLord]})`));
  return bits.join(' · ');
 }
 if(h.method==='ruler'){
  if(h.src==='saRev'){
   const tgt=h.p===16?t('Yükselen (ASC)','Ascendant (ASC)'):t('Tepe Noktası (MC)','Midheaven (MC)');
   return t(`Solar Arc ${h.primH}. Ev Yöneticisi (${name[h.primRuler]}) – Natal ${tgt} (${kinds[h.ang]})`,`Solar Arc House ${h.primH} Ruler (${name[h.primRuler]}) – Natal ${tgt} (${kinds[h.ang]})`);
  }
  const srcLbl=h.src==='sa'?t('Solar Arc','Solar Arc'):t('Transit','Transiting');
  return t(`${h.primH}. Ev Yöneticisi (${name[h.primRuler]}) ← ${srcLbl} ${name[h.p]} (${kinds[h.ang]})`,`House ${h.primH} Ruler (${name[h.primRuler]}) ← ${srcLbl} ${name[h.p]} (${kinds[h.ang]})`);
 }
 if(h.method==='firdaria'){
  const sectLbl=h.isDay?t('Gündüz','Day'):t('Gece','Night');
  return t(`Firdaria (${sectLbl}): ${name[h.main]} / ${name[h.sub]} dönemi`,`Firdaria (${sectLbl}): ${name[h.main]} / ${name[h.sub]} period`);
 }
 if(h.method==='eclipse'){
  return t(`${h.kind==='solar'?'Güneş':'Ay'} Tutulması – ${angLbl} (${kinds[h.ang]})`,`${h.kind==='solar'?'Solar':'Lunar'} Eclipse – ${angLbl} (${kinds[h.ang]})`);
 }
 return '';
}

// Quality-audited static explanatory notes for the Rectification UI (Turkish|English).
export const rectifyNotes={
 intro:'Doğum saatini tam bilmiyorsan hayatındaki büyük kırılımları gir. Motor sekiz ayrı tekniği birlikte tarar: Solar Arc, Ağır Transit, İkincil Progress, Solar Return, Tutulmalar, Ev Yöneticisi, Firdaria ve MC–Yükselen kalibrasyonu. Böylece en tutarlı aday doğum saatlerini çıkarır.|If you do not know your exact birth time, enter major life milestones. Our engine cross-checks eight methods together: Solar Arc, Outer Transits, Secondary Progressions, Solar Return, Eclipses, Event House Rulers, Firdaria and MC–Rising calibration. It then ranks your strongest candidate birth times.',
 honesty:'En isabetli sonuç için en az 5–8 farklı kırılım gir; gününü hatırlamıyorsan sadece ay ve yıl da yeterlidir. Kesin bir dakika aralığı biliyorsan (ör. 17:40–17:59) motor o aralıktaki her dakikayı tek tek ölçer.|For sharp accuracy, enter 5 to 8 milestones across different life areas; if you only remember month and year, leave the day blank. If you know a narrow minute range such as 17:40–17:59, the engine tests every single minute directly.'
};

export const allRectifyTexts=()=>[rectifyNotes.intro,rectifyNotes.honesty];
