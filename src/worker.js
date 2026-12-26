import Swiss from './vendor/src/swisseph.js';
import {calculate,chart,scan,encounters,progressed,progressedYear,relationshipTransits,skyAt} from './engine.js';
import {rectifyBirthTime} from './rectify.js';
const swe=new Swiss();
const ready=swe.initSwissEph();
self.onmessage=async ({data})=>{
 try{
  await ready;
  if(data.mode==='chart'){postMessage({single:chart(swe,data.jd,data.home)});return}
  if(data.mode==='rectify'){postMessage({rectifyData:rectifyBirthTime(swe,data)});return}
  if(data.mode==='synastry'){
   const a=data.chartA||chart(swe,data.jdA,data.homeA);
   const b=chart(swe,data.jdB,data.homeB);
   const rel=relationshipTransits(swe,a,b,data.hasTimeA!==false,data.hasTimeB!==false,data.nowJd);
   const ageA=Math.max(0,(data.nowJd-a.t)/365.2422),ageB=Math.max(0,(data.nowJd-b.t)/365.2422);
   const progA=ageA<=105?progressedYear(swe,a,data.homeA||{lat:41,lon:29},ageA):null;
   const progB=ageB<=105?progressedYear(swe,b,data.homeB||{lat:41,lon:29},ageB):null;
   const meet=data.meetJd?skyAt(swe,data.meetJd):null;
   postMessage({synastryData:{a,b,rel:{...rel,progA,progB},meet}});
   return;
  }
  const sky=calculate(swe,data);
  postMessage({sky});
  const b=sky.natal[1];
  postMessage({events:scan(swe,b,data.start),turns:{own:encounters(swe,b),chapters:progressed(swe,b)}});
 }catch(e){console.error(e.message);postMessage({failed:true})}
};
