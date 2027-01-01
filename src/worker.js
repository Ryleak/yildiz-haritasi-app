import Swiss from './vendor/src/swisseph.js';
import {calculate,chart,scan,encounters,progressed} from './engine.js';
import {rectifyBirthTime} from './rectify.js';
const swe=new Swiss();
const ready=swe.initSwissEph();
self.onmessage=async ({data})=>{
 try{
  await ready;
  if(data.mode==='chart'){postMessage({single:chart(swe,data.jd,data.home)});return}
  if(data.mode==='rectify'){postMessage({hours:rectifyBirthTime(swe,data)});return}
  const sky=calculate(swe,data);
  postMessage({sky});
  const b=sky.natal[1];
  postMessage({events:scan(swe,b,data.start),turns:{own:encounters(swe,b),chapters:progressed(swe,b)}});
 }catch(e){console.error(e.message);postMessage({failed:true})}
};
