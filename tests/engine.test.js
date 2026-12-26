import {test} from 'node:test';
import assert from 'node:assert/strict';
import Swiss from 'swisseph-wasm';
import moment from 'moment-timezone';
import {firstYear,localTimes,chart,calculate,scan,thresholds,encounters,progressed,wrap} from '../src/engine.js';
import {readFileSync,readdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const s=new Swiss();
await s.initSwissEph();
const ist={lat:41.01,lon:28.98,city:'İstanbul'};
const jd=s.julday(2000,1,1,10);
const near=(a,b,d=.0001)=>assert.ok(Math.abs(a-b)<d,[a,b].join(' vs '));
test('Doğrulanmış örnek, J2000 gününde İstanbul',()=>{
 const ch=chart(s,jd,ist);
 near(ch.x[0],280.28397);near(ch.x[1],222.32149);near(ch.x[16],16.20251);
 assert.deepEqual(ch.h.slice(0,10),[10,7,9,8,11,1,1,11,11,8]);
 assert.equal(ch.v.length,18);
 near(wrap(ch.x[10]-ch.x[11]),180);
});
test('Saat çakışması, atlanan saat, yarım saatlik dilim, kış saati',()=>{
 assert.equal(localTimes(moment,'2024-03-31','02:20','Europe/Berlin').length,0);
 assert.equal(localTimes(moment,'2024-10-27','02:20','Europe/Berlin').length,2);
 assert.equal(localTimes(moment,'2000-01-01','12:00','Europe/Istanbul')[0],Date.UTC(2000,0,1,10));
 assert.equal(localTimes(moment,'2000-01-01','12:00','Asia/Kolkata')[0],Date.UTC(2000,0,1,6,30));
 assert.equal(localTimes(moment,'2023-02-29','12:00','Europe/Istanbul').length,0);
});
test('Örnek harita, Selanik 1881 yerel ortalama saati ve yetişkinlik yılları',()=>{
 const [ms]=localTimes(moment,'1881-01-04','11:33','Europe/Athens');
 assert.equal(new Date(ms).toISOString(),'1881-01-04T09:58:08.000Z');
 const ch=chart(s,ms/86400000+2440587.5,{lat:40.64072,lon:22.93493,city:'Selanik'});
 assert.equal(Math.floor(ch.x[0]/30),9);assert.equal(Math.floor(ch.x[1]/30),11);assert.equal(Math.floor(ch.x[16]/30),0);
 assert.equal(firstYear(1881,145),1908);assert.equal(firstYear(1990,35),2025);assert.equal(firstYear(1990,36),2026);assert.equal(firstYear(1925,100),2025);
});
test('On iki burç, yüksek enlem ve iki yarımküre',()=>{
 const signs=new Set;
 for(let m=1;m<=12;m++)for(const lat of [0,41,-33,70,-68]){
  const ch=chart(s,s.julday(1996,m,12,0),{lat,lon:27});
  signs.add(Math.floor(ch.x[0]/30));
  assert.equal(ch.fallback,Math.abs(lat)>66.6);
  assert.ok(ch.h.every(h=>h>=1&&h<=12)&&ch.w.every(h=>h>=1&&h<=12));
 }
 assert.equal(signs.size,12);
});
test('Dönüşler, yer değişimi, geçiş anı ve artık gün',()=>{
 const input={jd:s.julday(2000,2,29,10),home:ist,base:ist,locations:[ist,{lat:-33,lon:-59,city:'Örnek'}],start:2025,birthYear:2000};
 const sky=calculate(s,input),b=sky.natal[1];
 assert.deepEqual([sky.solar[0].age,sky.solar.at(-1).age],[15,55]);
 for(const c of sky.solar)near(c.x[0],b.x[0],.00001);
 assert.deepEqual(sky.rel[1].x.slice(0,14),b.x.slice(0,14));
 const events=scan(s,b,input.start);
 assert.ok(events.length>10);
 for(const [t,p,k] of events)near(s.calc_ut(t,p,4)[0],k===18?b.c[6]:k===19?b.c[8]:k===20?b.c[3]:b.x[k],.00001);
});
test('Dizin yerel ve geçerli',()=>{
 const rows=JSON.parse(readFileSync('src/cities.json'));
 assert.ok(rows.length>30000);
 assert.ok(rows.every(([n,,,x])=>n&&!/[<>]/.test(n)&&Math.abs(x)<=180));
});
test('Yıl listesi yetişkinde on beşten, çocukta on sekizden başlar, yüz yaşında biter',()=>{
 const run=(y,start)=>calculate(s,{jd:s.julday(y,6,10,9),home:ist,base:ist,locations:[ist],start,birthYear:y}).solar.map(c=>c.age);
 const ends=(y,start)=>{const list=run(y,start);assert.deepEqual(list,list.map((_,i)=>list[0]+i));return [list[0],list.at(-1)]};
 assert.deepEqual(ends(2020,2026),[18,48]);
 assert.deepEqual(ends(1931,2026),[15,100]);
 assert.deepEqual(ends(1990,2025),[15,65]);
});
test('14, 18, 22, 24 ve 29 herkeste aynı yaştadır, kişisel kırılmalar değildir',()=>{
 const at=new Map(),ages=[];
 for(let n=0;n<14;n++){
  const jd=s.julday(1993,1+n%12,3+n,(n*7)%24),b=chart(s,jd,ist),age=t=>(t-jd)/365.2422;
  for(const [key,p,ang,a,z] of [['14',6,180,12.7,16.4],['18',10,0,18.4,18.9],['21',7,90,18,24],['22',6,90,20.5,23.5],['27',1,0,27.2,27.6],['24',5,0,23,24.7],['29',6,0,28.3,30]]){
   const hits=thresholds(s,b).filter(r=>r[1]===p&&r[3]===ang).map(r=>age(r[0])).filter(v=>v>(p===5?13:12)&&v<31);
   assert.ok(hits.length&&hits.every(v=>v>=a&&v<=z),key+' '+hits);
  }
  const own=encounters(s,b).filter(([,p,k,ang])=>p>6&&(k<2||k>15)&&ang!==120).map(r=>Math.floor(age(r[0])));
  for(const v of new Set(own))at.set(v,(at.get(v)||0)+1);
  ages.push(progressed(s,b).filter(r=>r[1]==='new').map(r=>age(r[0])));
 }
 // No single age of a personal turning point belongs to everyone, thirty-two included.
 assert.ok(Math.max(...at.values())<14);assert.ok((at.get(32)||0)<9);
 for(const list of ages)for(let i=1;i<list.length;i++)near(list[i]-list[i-1],29.5,.6);
 assert.ok(new Set(ages.map(l=>Math.floor(l[0]))).size>6);
});
test('Ortak eşikler her kuşakta beklenen yaşta gelir',()=>{
 const range={'7,90':[[17.5,24.5],[59,67]],'1,0':[[27,28]],'5,0':[[11,12.6],[23,25],[35,37],[46,49],[58,61],[70,73],[82,85]],'6,90':[[20,24],[34,39],[49,54],[63,69],[78,84]],'6,0':[[28,31],[57,61],[86,91]],'6,180':[[12,17],[42,47],[71,77]],'7,180':[[37,45]],'7,0':[[82,86]],'8,90':[[38,44]],'9,90':[[34,66]],'12,0':[[48,52]],'10,0':[[17,20],[36,39],[54,57],[73,76]]};
 for(let n=0;n<16;n++){
  const jd=s.julday(1945+n*4,1+n%12,9,10),list=thresholds(s,chart(s,jd,ist)),seen=new Set();
  assert.deepEqual(list.map(r=>r[0]),list.map(r=>r[0]).sort((a,b)=>a-b));
  for(const [t,p,,ang] of list){
   const age=(t-jd)/365.2422,r=range[p+','+ang];seen.add(p+','+ang);
   if(age>=12)assert.ok(r&&r.some(([a,z])=>age>=a&&age<=z),[p,ang,age].join(' '));
  }
  for(const key of ['1,0','7,90','5,0','6,90','6,0','6,180','7,180','8,90','10,0','12,0'])assert.ok(seen.has(key),key);
 }
});
test('Her temas gerçekten o açıdadır',()=>{
 const b=chart(s,s.julday(1988,4,9,15),ist);
 for(const [t,p,k,ang] of encounters(s,b)){const d=Math.abs(wrap(s.calc_ut(t,p,4)[0]-b.x[k]+180)-180);near(d,ang,.001)}
 for(const [t,kind,x] of progressed(s,b)){
  const v=b.t+(t-b.t)/365.2422,sun=s.calc_ut(v,0,4)[0],moon=s.calc_ut(v,1,4)[0];
  const target={new:0,first:90,full:180,last:270}[kind];
  if(kind==='sun')near(Math.abs(wrap(sun-x*30+180)-180),0,.001);else near(Math.abs(wrap(moon-sun-target+180)-180),0,.001);
 }
});
test('Yılbaşında devam eden dönemin başı kaybolmaz',()=>{
 const b=chart(s,s.julday(1990,4,16,18),ist),iso=t=>new Date((t-2440587.5)*864e5).toISOString().slice(0,7);
 const work=scan(s,b,2026).filter(([,p,k])=>p===5&&k===17).map(r=>iso(r[0]));
 assert.deepEqual(work.slice(0,3),['2026-10','2027-02','2027-06']);
 assert.deepEqual(scan(s,b,2027).filter(([,p,k])=>p===5&&k===17).map(r=>iso(r[0])).slice(0,3),work.slice(0,3));
});
test('Durağan anda birkaç gün arayla iki kez değen geçiş de bulunur',()=>{
 let low=[999,0];
 for(let t=s.julday(2056,11,15,0);t<s.julday(2057,1,20,0);t+=.25){const x=s.calc_ut(t,6,4)[0];if(x<low[0])low=[x,t]}
 const b=chart(s,s.julday(2007,1,12,3.7),ist);b.x[17]=low[0]+.004;
 const near=encounters(s,b).filter(([t,p,k,ang])=>!ang&&p===6&&k===17&&Math.abs(t-low[1])<20);
 assert.equal(near.length,2);
});
test('Her kaynak dosya sözdizimi denetiminden geçer',()=>{
 for(const f of readdirSync('src').filter(f=>f.endsWith('.js')))execFileSync(process.execPath,['--check','src/'+f],{stdio:'pipe'});
});
