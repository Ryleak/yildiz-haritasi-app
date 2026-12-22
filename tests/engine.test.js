import {test} from 'node:test';
import assert from 'node:assert/strict';
import Swiss from 'swisseph-wasm';
import moment from 'moment-timezone';
import {firstYear,localTimes,chart,calculate,scan,turningPoints,wrap} from '../src/engine.js';
import {readFileSync} from 'node:fs';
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
 assert.equal(sky.solar.length,31);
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
test('Yıl listesi on sekizden başlar, yüz yaşında biter',()=>{
 const run=(y,start)=>calculate(s,{jd:s.julday(y,6,10,9),home:ist,base:ist,locations:[ist],start,birthYear:y}).solar.map(c=>c.age);
 const child=run(2020,2026),old=run(1931,2026),adult=run(1990,2025);
 assert.equal(child[0],18);assert.equal(child.length,31);
 assert.equal(old[0],95);assert.equal(old.at(-1),100);
 assert.equal(adult[0],35);assert.equal(adult.length,31);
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
 const near=turningPoints(s,b).filter(([t,p,k])=>p===6&&k===17&&Math.abs(t-low[1])<20);
 assert.equal(near.length,2);
});
