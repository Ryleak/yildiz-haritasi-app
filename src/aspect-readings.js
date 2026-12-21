// One paragraph for each pair of planets and the way they meet.
import first from './aspects-1.js';
import second from './aspects-2.js';
const readings={...first,...second};
const entry=(a,b)=>readings[String(Math.min(a,b))+Math.max(a,b)];
export const theme=(a,b,en)=>entry(a,b)[0].split('|')[+en];
// A conjunction with Venus or Jupiter supports. With the other planets it demands work.
export const supports=(a,b,angle)=>angle===60||angle===120||(angle===0&&[a,b].some(p=>p===3||p===5));
export function aspectReading(a,b,angle,en){
 const [,easy,hard]=entry(a,b);
 return (hard&&!supports(a,b,angle)?hard:easy).split('|')[+en];
}
