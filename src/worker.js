import Swiss from './vendor/src/swisseph.js';
import {calculate,scan} from './engine.js';
const swe=new Swiss();
const ready=swe.initSwissEph();
self.onmessage=async ({data})=>{
 try{
  await ready;
  const sky=calculate(swe,data);
  postMessage({sky});
  postMessage({events:scan(swe,sky.natal[1],data.start)});
 }catch(e){console.error(e.message);postMessage({failed:true})}
};
