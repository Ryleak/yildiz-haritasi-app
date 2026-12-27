// Julian dates in UT. The caller owns the time zone conversion.
export const wrap=x=>((x%360)+360)%360;
const diff=(a,b)=>wrap(a-b+180)-180;
const deg=x=>Math.floor(wrap(x)/30);
const planets=[0,1,2,3,4,5,6,7,8,9,11,15,12]; // true node, Chiron, mean apogee
const flags=4|256; // Moshier + speed
function calcJuno(s,t){
 try{
  const r=s.calc_ut(t,19,2|256); // SE_JUNO = 19 via bundled Swiss Ephemeris asteroid table
  if(r&&Number.isFinite(r[0])&&!s.getLastError())return {lon:wrap(r[0]),v:Number.isFinite(r[3])?r[3]:0};
 }catch{}
 return null;
}
export function aspects(x,v){
 const rows=[];
 for(let a=0;a<10;a++) for(let b=a+1;b<x.length;b++){
  if(b===11)continue;
  const d=Math.abs(diff(x[a],x[b]));
  for(const [ang,orb] of [[0,6],[60,4],[90,5],[120,5],[180,6]]){
   const err=Math.abs(d-ang);
   if(err>(b>=10?3:orb+(a<2?1:0))) continue;
   const next=Math.abs(diff(x[a]+v[a]*.00001,x[b]+v[b]*.00001));
   rows.push([a,b,ang,err,v[b]==null?0:Math.abs(next-ang)<err?1:-1]);
  }
 }
 return rows.sort((a,b)=>a[3]-b[3]);
}
export function chart(s,t,site,withJuno=true){
 const {city,lat,lon}=site;
 const {cusps,ascmc:a}=s.houses(t,lat,lon,'P');
 const fallback=!!s.getLastError();
 const c=Array.from(cusps.slice(1)),raw=planets.map(p=>s.calc_ut(t,p,flags));
 const x=raw.map(r=>r[0]),v=raw.map(r=>r[3]);
 x.splice(11,0,wrap(x[10]+180));v.splice(11,0,v[10]);
 const alt=s.azalt(t,0,[lon,lat,0],0,15,Array.from(raw[0].slice(0,3))).trueAltitude;
 x.push(wrap(a[0]+(alt>=0?1:-1)*(x[1]-x[0])),a[3],a[0],a[1]);
 v.push(null,null,null,null);
 const h=x.map(l=>1+c.findIndex((z,i)=>wrap(l-z)<wrap(c[(i+1)%12]-z)));
 const w=x.map(l=>1+(12+deg(l)-deg(a[0]))%12);
 if(h.includes(0)||!x.every(Number.isFinite))throw Error('house range');
 const eq=x.slice(0,10).map((_,p)=>Array.from(s.calc_ut(t,p,4|2048).slice(0,2)));
 const jr=withJuno?calcJuno(s,t):null;
 const juno=jr?{lon:jr.lon,v:jr.v,h:1+c.findIndex((z,i)=>wrap(jr.lon-z)<wrap(c[(i+1)%12]-z))}:null;
 return {city,t,x,c,v,h,w,alt,eq,fallback,gst:s.sidtime(t)*15,aspects:aspects(x,v),juno};
}
// Secondary Progressed state for a given age (1 day after birth = 1 year, cast at natal birthplace).
export function progressedYear(s,b,home,age){
 const t=b.t+age,t0=t-.5,t1=t+.5;
 const houseOf=l=>1+b.c.findIndex((z,i)=>wrap(l-z)<wrap(b.c[(i+1)%12]-z));
 const sun=s.calc_ut(t,0,flags)[0],sunEnd=s.calc_ut(t+1,0,flags)[0],moon=s.calc_ut(t,1,flags)[0],moonEnd=s.calc_ut(t+1,1,flags)[0];
 const asc=s.houses(t,home.lat,home.lon,'P').ascmc[0];
 const phase=Math.floor(wrap(moon-sun)/45);
 // Check whether an exact Secondary Progressed New, First Quarter, Full or Last Quarter Moon falls in this birthday year.
 let lunation=null;
 for(const [kind,off] of [['new',0],['first',90],['full',180],['last',270]]){
  const a=diff(moon,sun+off),z=diff(moonEnd,sunEnd+off);
  if(Math.abs(a)<30&&a*z<=0){
   const u=Math.abs(a)/(Math.abs(a)+Math.abs(z)+1e-6);
   const lon=s.calc_ut(t+u,1,flags)[0];
   lunation={kind,lon,house:houseOf(lon),sign:deg(lon)};
   break;
  }
 }
 // Check Mercury (2), Venus (3), Mars (4) for Retrograde <-> Direct station during this year.
 let shift=null;
 for(const p of [2,3,4]){
  const v0=s.calc_ut(t0,p,flags)[3],v1=s.calc_ut(t1,p,flags)[3];
  if(v0<0&&v1>0){shift=[p,1];break}
  if(v0>0&&v1<0){shift=[p,-1];break}
 }
 // Tightest Progressed Sun (<=1.2 deg) or Progressed Moon (crossing during this year) aspect to natal personal points.
 const pts=[0,1,2,3,4,16,17],angs=[0,60,90,120,180];
 let best=null;
 for(const k of pts){
  const dSun=Math.abs(diff(sun,b.x[k]));
  for(const ang of angs){
   const err=Math.abs(dSun-ang);
   if(err<=1.2&&(!best||err<best[3]))best=[0,k,ang,err];
  }
  for(const ang of angs){
   for(const off of ang%180?[ang,-ang]:[ang]){
    const a=diff(moon,b.x[k]+off),z=diff(moonEnd,b.x[k]+off);
    if(Math.abs(a)<16&&a*z<=0){
     const err=Math.abs(a)/(Math.abs(a)+Math.abs(z)+1e-6);
     if(!best||best[0]===1&&err<best[3])best=[1,k,ang,err];
    }
   }
  }
 }
 return {
  sun,sunSign:deg(sun),sunDeg:+(wrap(sun)%30).toFixed(2),sunHouse:houseOf(sun),
  moon,moonSign:deg(moon),moonHouse:houseOf(moon),
  ascSign:deg(asc),ascHouse:houseOf(asc),
  phase,shift,lunation,hit:best?best.slice(0,3):null
 };
}
// Fast single-sweep finder for all Solar & Lunar Eclipses across [beginJd, endJd] (jumps +12d after each syzygy!).
export function eclipsesInSpan(s,beginJd,endJd){
 const list=[],sepOf=t=>diff(s.calc_ut(t,1,flags)[0],s.calc_ut(t,0,flags)[0]);
 let t=beginJd,u=sepOf(t);
 while(t<endJd){
  const to=Math.min(endJd,t+2.5),w=sepOf(to);
  let found=false;
  for(const [kind,off] of [['solar',0],['lunar',180]]){
   const a=diff(u,off),z=diff(w,off);
   if(Math.abs(a)<45&&a*z<=0&&a!==0){
    let lo=t,hi=to;
    for(let i=0;i<14;i++){const m=(lo+hi)/2;if(a*diff(sepOf(m),off)<=0)hi=m;else lo=m}
    const tx=(lo+hi)/2;
    const sun=s.calc_ut(tx,0,flags)[0],moon=s.calc_ut(tx,1,flags)[0],node=s.calc_ut(tx,11,flags)[0];
    const nd=Math.min(Math.abs(diff(sun,node)),Math.abs(diff(sun,wrap(node+180))));
    if(nd<=16.5)list.push({t:tx,kind,lon:kind==='solar'?sun:moon});
    t=Math.min(endJd,tx+12);u=sepOf(t);found=true;break;
   }
  }
  if(!found){t=to;u=w}
 }
 return list;
}
export function calculate(s,{jd,home,base,locations,birthYear,start}){
 const natal=[-10,0,10].map(m=>chart(s,jd+m/1440,home,m===0));
 const b=natal[1];
 b.light=s.pheno_ut(jd,1,4)[1];
 // Readings of the years ahead speak of work and love, so they begin at eighteen and stop at a hundred. An adult also looks back to fifteen.
 const first=birthYear+(start-birthYear>=18?15:18),last=Math.min(Math.max(start,first)+30,birthYear+100);
 const solar=Array.from({length:last-first+1},(_,i)=>{
  const year=first+i,age=year-birthYear;
  // One full revolution per tropical year, including New Year and leap day birthdays.
  const t=s.solcross_ut(b.x[0],jd+age*365.2422-3,4);
  if(Math.abs(diff(s.calc_ut(t,0,4)[0],b.x[0]))>.00002)throw Error('solar crossing');
  const a=chart(s,t,base,false);
  a.age=age;a.year=year;
  a.prog=progressedYear(s,b,home,age);
  return a;
 });
 // Single fast sweep finds every Solar & Lunar Eclipse across all shown birthday years and maps them to natal houses & tight angle/light hits!
 const houseOf=l=>1+b.c.findIndex((z,i)=>wrap(l-z)<wrap(b.c[(i+1)%12]-z));
 const allEcl=solar.length?eclipsesInSpan(s,solar[0].t,solar.at(-1).t+366):[];
 for(let i=0;i<solar.length;i++){
  const t0=solar[i].t,t1=solar[i+1]?.t||t0+365.25;
  solar[i].eclipses=allEcl.filter(e=>e.t>=t0&&e.t<t1).map(e=>{
   let hit=null;
   for(const k of [0,1,16,17]){
    const d=Math.abs(diff(e.lon,b.x[k]));
    for(const ang of [0,180,90]){
     const err=Math.abs(d-ang);
     if(err<=4.5&&(!hit||err<hit[2]))hit=[k,ang,err];
    }
   }
   return {t:e.t,kind:e.kind,lon:e.lon,sign:deg(e.lon),house:houseOf(e.lon),hit:hit?hit.slice(0,2):null};
  });
 }
 const rel=locations.map(site=>chart(s,jd,site,false));
 const places=Object.fromEntries(locations.map(r=>[r.city,[r.lat,r.lon]]));
 return {natal,solar,rel,places};
}
// Only report actual crossings, ignore the discontinuity at 180 degrees.
export function scan(s,b,start){
 const list=[],begin=Math.max(b.t,s.julday(start-2,1,1,0)),end=s.julday(start+31,1,1,0);
 for(const [p,targets] of [[6,[6,16,17]],[5,[5,3,18,17,19,20]],[7,[16,17]],[9,[17]]]){
  const pos=t=>s.calc_ut(t,p,4)[0];
  let t=begin,u=pos(t);
  while(t<end){
   const to=Math.min(end,t+1),w=pos(to);
   for(const k of targets){
    const x=k===18?b.c[6]:k===19?b.c[8]:k===20?b.c[3]:b.x[k],a=diff(u,x),z=diff(w,x);
    if(Math.abs(a)>1||a*z>0||a===0)continue;
    let lo=t,hi=to;
    for(let i=0;i<22;i++){
     const m=(lo+hi)/2;
     if(a*diff(pos(m),x)<=0)hi=m;else lo=m;
    }
    list.push([(lo+hi)/2,p,k,z<a]);
   }
   t=to;u=w;
  }
 }
 return list.sort((a,b)=>a[0]-b[0]);
}
// Exact moments at which a moving body reaches one of the goals, each a longitude with the row it belongs to.
function crossings(pos,goals,begin,end){
 const list=[];
 for(let t=begin,u=pos(t);t<end;){
  // None of these bodies moves faster than 0.25 degrees a day, so a long way off the next look can wait.
  const to=t+Math.max(2,4*Math.min(...goals.map(([x])=>Math.abs(diff(u,x))))),w=pos(to);
  for(const [x,row] of goals){
   const a=diff(u,x),z=diff(w,x);
   if(Math.abs(a)>90||a*z>0||a===0)continue;
   let lo=t,hi=to;
   for(let i=0;i<22;i++){const m=(lo+hi)/2;if(a*diff(pos(m),x)<=0)hi=m;else lo=m}
   list.push([(lo+hi)/2,...row]);
  }
  t=to;u=w;
 }
 return list;
}
const search=(s,b,rows,until)=>[...new Set(rows.map(r=>r[0]))].flatMap(p=>crossings(t=>s.calc_ut(t,planets[p<11?p:p-1],4)[0],
 rows.filter(r=>r[0]===p).flatMap(([,k,ang])=>(ang%180?[ang,360-ang]:[ang]).filter(off=>p!==k||off<=180||p===6||p===7).map(off=>[wrap(b.x[k]+off),[p,k,ang]])),
 b.t+12*365.2422,b.t+until*365.2422)).sort((a,b)=>a[0]-b[0]);
// Thresholds everyone crosses at about the same age: a planet, its own natal place, the angle reached.
const cycles=[[7,7,90],[5,5,0],[6,6,90],[6,6,0],[6,6,180],[7,7,180],[7,7,0],[8,8,90],[9,9,90],[12,12,0],[10,10,0]];
export function thresholds(s,b){
 const list=search(s,b,cycles,91),moon=d=>diff(s.calc_ut(b.t+d,1,4)[0],b.x[1]);
 // One day after birth stands for one year. The Moon comes back to its own place once, near twenty-seven.
 let lo=26,hi=29;for(let i=0;i<30;i++){const m=(lo+hi)/2;if(moon(m)<0)lo=m;else hi=m}
 return [...list,[b.t+lo*365.2422,1,1,0]].sort((a,z)=>a[0]-z[0]);
}
// Slow planets meeting the seven most personal points of the chart. Their dates differ from person to person.
const contacts=[5,6,7,8,9].flatMap(p=>[0,1,2,3,4,16,17].flatMap(k=>(k>15?[0,180]:[0,90,180,120]).map(ang=>[p,k,ang])));
export const encounters=(s,b)=>search(s,b,contacts,101);
// One day after birth stands for one year of life. The Sun enters a new sign and the Moon hits all four major phases
// (New 0°, First Quarter 90°, Full 180°, Last Quarter 270°) at personal ages.
// Kinds: 'sun' with the sign entered; 'new', 'first', 'full', 'last' with the longitude of the Moon.
export function progressed(s,b){
 const list=[],sun=d=>s.calc_ut(b.t+d,0,4)[0],moon=d=>s.calc_ut(b.t+d,1,4)[0];
 const root=(f,lo,hi)=>{const a=f(lo);for(let i=0;i<30;i++){const m=(lo+hi)/2;if(a*f(m)<=0)hi=m;else lo=m}return (lo+hi)/2};
 for(let d=12;d<91;d++){
  if(deg(sun(d))!==deg(sun(d+1))){const x=deg(sun(d+1))*30;list.push([root(v=>diff(sun(v),x),d,d+1),'sun',deg(x+1)])}
  for(const [kind,off] of [['new',0],['first',90],['full',180],['last',270]]){
   const f=v=>diff(moon(v),sun(v)+off),a=f(d),z=f(d+1);
   if(Math.abs(a)<30&&a*z<=0){const v=root(f,d,d+1);list.push([v,kind,moon(v)])}
  }
 }
 return list.sort((a,b)=>a[0]-b[0]).map(([d,...r])=>[b.t+d*365.2422,...r]);
}
// The calendar opens with the year of life the reader is in. A birth more than a century ago shows adult life instead.
export const firstYear=(birthYear,age)=>birthYear+(age>100?27:age);
export function localTimes(moment,day,hour,zone){
 const db=moment.tz.zone(zone),wall=moment.utc(day+' '+hour,'YYYY-MM-DD HH:mm',true);
 if(!db||!wall.isValid())return [];
 return [...new Set(db.offsets)].map(off=>wall.valueOf()+Math.round(off*60000))
 .filter(time=>moment.tz(time,zone).format('YYYY-MM-DD HH:mm')===day+' '+hour).sort((a,b)=>a-b);
}

// Shortest-arc Midpoint Composite chart from two natal charts.
export function compositeChart(a,b,hasTimeA=true,hasTimeB=true){
 const mid=(u,v)=>wrap(u+diff(v,u)/2);
 const x=Array.from({length:18},()=>null);
 for(let i=0;i<=10;i++)if(a.x[i]!=null&&b.x[i]!=null)x[i]=mid(a.x[i],b.x[i]);
 if(x[10]!=null)x[11]=wrap(x[10]+180);
 const hasAsc=!!(hasTimeA&&hasTimeB&&a.x[16]!=null&&b.x[16]!=null);
 if(hasAsc){x[16]=mid(a.x[16],b.x[16]);x[17]=mid(a.x[17],b.x[17])}
 const c=hasAsc?Array.from({length:12},(_,i)=>wrap(deg(x[16])*30+i*30)):null;
 const h=x.map(l=>l==null||!c?null:1+((deg(l)-deg(x[16])+12)%12));
 const pts=hasAsc?[0,1,2,3,4,5,6,7,8,9,10,16]:[0,1,2,3,4,5,6,7,8,9,10];
 const compAspects=[];
 for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
  const p=pts[i],q=pts[j];
  if(x[p]==null||x[q]==null||(p>4&&q>4))continue;
  const d=Math.abs(diff(x[p],x[q]));
  for(const [ang,orb] of [[0,6],[60,4],[90,5],[120,5],[180,6]]){
   const err=Math.abs(d-ang);
   if(err<=orb){compAspects.push([p,q,ang,+err.toFixed(2)]);break}
  }
 }
 compAspects.sort((u,v)=>u[3]-v[3]);
 const jLon=a.juno&&b.juno?mid(a.juno.lon,b.juno.lon):null;
 const juno=jLon!=null?{lon:jLon,h:c?1+((deg(jLon)-deg(x[16])+12)%12):null}:null;
 return {x,c,h,hasAsc,aspects:compAspects,juno};
}

// Planetary longitudes and daily speeds at a given Julian Day (used for live sky & relationship start/meeting date).
export function skyAt(s,jd){
 const raw=planets.slice(0,11).map(p=>s.calc_ut(jd,p,flags));
 const x=raw.map(r=>r[0]),v=raw.map(r=>r[3]);
 x.push(wrap(x[10]+180));v.push(v[10]);
 return {t:jd,x,v};
}

// Exact slow-planet transits (Jupiter..Pluto) + Solar/Lunar Eclipses crossing Composite & key partner points over a 2-year window around nowJd.
export function relationshipTransits(s,a,b,hasTimeA,hasTimeB,nowJd,years=2){
 const comp=compositeChart(a,b,hasTimeA,hasTimeB);
 const now=skyAt(s,nowJd);
 const targets=[];
 for(const k of comp.hasAsc?[0,1,3,4,16]:[0,1,3,4])if(comp.x[k]!=null)targets.push({who:'comp',k,lon:comp.x[k]});
 if(comp.juno)targets.push({who:'comp',k:19,lon:comp.juno.lon});
 for(const [who,ch,hasT] of [['a',a,hasTimeA],['b',b,hasTimeB]]){
  for(const k of hasT?[0,1,3,4,16]:[0,1,3,4])if(ch.x[k]!=null)targets.push({who,k,lon:ch.x[k]});
  if(ch.juno)targets.push({who,k:19,lon:ch.juno.lon});
 }
 const begin=nowJd-45,end=nowJd+years*365.25,step=4;
 const hits=[];
 for(const p of [5,6,7,8,9]){
  const pos=t=>s.calc_ut(t,p,flags)[0];
  let t=begin,u=pos(t);
  while(t<end){
   const to=Math.min(end,t+step),w=pos(to);
   for(const tgt of targets){
    if(tgt.k===19&&p!==5&&p!==6)continue;
    const angs=tgt.k===19?[0,120]:tgt.who==='comp'?[0,90,120,180]:(p===5?[0,120,180]:p===6?[0,90,120,180]:[0,90,180]);
    for(const ang of angs){
     for(const off of ang%180?[ang,-ang]:[ang]){
      const goal=wrap(tgt.lon+off),x0=diff(u,goal),x1=diff(w,goal);
      if(Math.abs(x0)>12||x0*x1>0||x0===0)continue;
      let lo=t,hi=to;
      for(let i=0;i<16;i++){const m=(lo+hi)/2;if(x0*diff(pos(m),goal)<=0)hi=m;else lo=m}
      hits.push({t:(lo+hi)/2,p,who:tgt.who,k:tgt.k,ang});
     }
    }
   }
   t=to;u=w;
  }
 }
 // Find Solar (New Moon near Node) & Lunar (Full Moon near Node) Eclipses over the next 2 years touching key relationship points (<=4.5 deg).
 const eclipses=[];
 const sepOf=t=>diff(s.calc_ut(t,1,flags)[0],s.calc_ut(t,0,flags)[0]);
 let te=nowJd-30,u0=sepOf(te);
 while(te<end){
  const to=Math.min(end,te+2),w0=sepOf(to);
  for(const [kind,off] of [['solar',0],['lunar',180]]){
   const a0=diff(u0,off),z0=diff(w0,off);
   if(Math.abs(a0)<40&&a0*z0<=0&&a0!==0){
    let lo=te,hi=to;
    for(let i=0;i<16;i++){const m=(lo+hi)/2;if(a0*diff(sepOf(m),off)<=0)hi=m;else lo=m}
    const tx=(lo+hi)/2;
    const sunLon=s.calc_ut(tx,0,flags)[0],moonLon=s.calc_ut(tx,1,flags)[0],nodeLon=s.calc_ut(tx,11,flags)[0];
    const nodeDist=Math.min(Math.abs(diff(sunLon,nodeLon)),Math.abs(diff(sunLon,wrap(nodeLon+180))));
    if(nodeDist<=16){
     const eclLon=kind==='solar'?sunLon:moonLon;
     let best=null;
     for(const tgt of targets){
      if(tgt.k===19)continue;
      const d=Math.abs(diff(eclLon,tgt.lon));
      for(const ang of [0,180,90]){
       const err=Math.abs(d-ang);
       if(err<=4.5&&(!best||err<best.err))best={who:tgt.who,k:tgt.k,ang,err};
      }
     }
     if(best)eclipses.push({t:tx,kind,lon:eclLon,...best});
    }
   }
  }
  te=to;u0=w0;
 }
 hits.sort((u,v)=>u.t-v.t);
 eclipses.sort((u,v)=>u.t-v.t);
 return {comp,now,upcoming:hits,eclipses};
}
