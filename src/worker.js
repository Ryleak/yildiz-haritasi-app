import Swiss from './vendor/src/swisseph.js';
import {calculate,scan,thresholds,encounters,progressed} from './engine.js';
const swe=new Swiss();
const ready=swe.initSwissEph();
self.onmessage=async ({data})=>{
 try{
  await ready;
  const sky=calculate(swe,data);
  postMessage({sky});
  const b=sky.natal[1];
  postMessage({events:scan(swe,b,data.start),turns:{shared:thresholds(swe,b),own:encounters(swe,b),chapters:progressed(swe,b)}});
 }catch(e){console.error(e.message);postMessage({failed:true})}
};
