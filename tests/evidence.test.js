import {test} from 'node:test';
import assert from 'node:assert/strict';
import Swiss from 'swisseph-wasm';
import {chart,turningPoints} from '../src/engine.js';
import {terms,structure} from '../src/evidence.js';
import {readChart,annual} from '../src/analysis.js';
import {theme,aspectReading} from '../src/aspect-readings.js';
import {signReading} from '../src/sign-readings.js';
import {placementNote} from '../src/placements.js';
import {houseReading} from '../src/houses.js';
import {pointReading,moonPhase,balance,shapeReading} from '../src/points.js';
import {yearReading} from '../src/years.js';
import * as life from '../src/life.js';
import {lines} from '../src/cities-text.js';
import {ages,doors} from '../src/ages-text.js';
import {turns,places} from '../src/turns.js';
import {periodRows,houseAt} from '../src/periods.js';
const swe=new Swiss();
await swe.initSwissEph();
const time=swe.julday(2000,1,1,10);
const home={city:'Test',lat:41,lon:29,zone:'Europe/Istanbul'};
function sample(jd=time){
 const natal=[-10,0,10].map(d=>({...chart(swe,jd+d/1440,home),light:0.45,date:'2000-01-01 12.00'}));
 return {natal};
}
function render(sky,en,who){
 const dom={};
 globalThis.document={getElementById(id){return dom[id]??={innerHTML:''}}};
 try{
 readChart(sky,{home,base:home,who,utc:'10:00',start:2026,offset:'+02:00'},terms(en));
 return Object.values(dom).map(x=>x.textContent||x.innerHTML).join(' ');
 }finally{delete globalThis.document}
}
const confidential=html=>assert.doesNotMatch(html,/data-(book|page)|[.]pdf|PDF [0-9]|#ref-|#page=|<a [^>]*href="(?!#)/);
test('Ad veya biyografi raporun içeriğini değiştirmez',()=>{
 for(const en of [false,true]){
 const data=sample(),one=render(data,en,'EXAMPLE-PRIVATE');
 assert.equal(one,render(data,en,'Another name'));
 assert.doesNotMatch(one,/EXAMPLE-PRIVATE|tennis|kortta|evlenecek/i);
 }
});
test('Aynı UTC anında konum değişimi boylamları korur',()=>{
 const a=chart(swe,time,home),b=chart(swe,time,{city:'Test B',lat:51.51,lon:-0.13});
 assert.deepEqual(a.x.slice(0,10),b.x.slice(0,10));
 assert.notDeepEqual(a.c,b.c);
 assert.notDeepEqual(a.h.slice(0,10),b.h.slice(0,10));
});
test('120 haritada iki dil, 12 ev ve hesaplanan açıların tamamı',()=>{
 for(let i=0;i<120;i++){
  const data=sample(time+i*26.31),b=data.natal[1],r=structure(b);
  const tr=render(data,false,'T'),en=render(data,true,'E');
  confidential(tr+en);
  assert.doesNotMatch(tr+en,/undefined|NaN|\[object|data-page=""/);
  assert.equal(r.groups.length,12);assert.equal(r.groups.flat().length,10);
  assert.equal((tr.match(/data-pair=/g)||[]).length,r.main.length);
  for(const [a,p,k,e] of r.main){
   const arc=Math.abs(((b.x[a]-b.x[p]+540)%360)-180);
   assert.ok(Math.abs(Math.abs(arc-k)-e)<1e-7);
   assert.ok(tr.includes(terms(false).dm(e))&&en.includes(terms(true).dm(e)));
  }
 }
});
test('Şehir ve yaş yorumları kişiye göre değişir, iki dilde de eksiksizdir',async()=>{
 const {cityReading,personal,grouped}=await import('../src/periods.js');
 for(const en of [false,true]){
  const c=terms(en),city=new Set(),people=new Set(),ages=new Set();
  for(let i=0;i<10;i++)for(let k=0;k<4;k++)city.add(cityReading(i,k,1,c));
  assert.equal(city.size,40);
  const events=[['2031-01-11 10.00',5,19],['2028-11-09 10.00',5,18],['2030-10-30 10.00',5,3],['2029-05-01 10.00',6,6],['2031-12-24 10.00',5,17],['2037-07-01 10.00',5,20],['2042-02-26 10.00',5,3],['2042-04-07 10.00',5,3]];
  for(let n=0;n<40;n++){
   const jd=time+n*97.3,b=chart(swe,jd,home),moved=chart(swe,jd,{city:'B',lat:51.5,lon:-0.1});
   const text=personal(b,moved,2,c),rows=periodRows(events,[],b,d=>+d.slice(0,4)-2000,c,{today:'2026-06-01',from:2026});
   people.add(text);ages.add(rows.windows);
   assert.doesNotMatch(text+rows.windows+rows.timeline,/undefined|NaN|\[object|°/);
   assert.equal((rows.windows.match(/<section/g)||[]).length,5);
  }
  assert.ok(people.size>10&&ages.size>10);
 }
 assert.equal(grouped(['2042-02-26','2042-04-07','2054-01-22'],(a,b)=>(Date.parse(b)-Date.parse(a))/864e5).length,2);
});
test('Dereceler okuma görünümünde yalnız açılır ayrıntıda yer alır',()=>{
 const {natal}=sample();
 for(const en of [false,true]){
  const dom={};
  globalThis.document={getElementById(id){return dom[id]??={innerHTML:''}}};
  try{readChart({natal},{home,base:home,who:'T',utc:'',start:2026,offset:''},terms(en))}finally{delete globalThis.document}
  for(const [id,el] of Object.entries(dom)){
   if(['coordinates','calculation'].includes(id))continue;
   let html=el.textContent||el.innerHTML;
   for(let last='';last!==html;){last=html;html=html.replace(/<details class="tech">(?:(?!<details)[\s\S])*?<\/details>/g,'')}
   assert.doesNotMatch(html,/[0-9]°/,id);
  }
 }
});
test('Rapor kendini tekrar etmez ve kişiden kişiye değişir',()=>{
 const sentences=html=>html.replace(/<details class="tech">[\s\S]*?<\/details>/g,' ').replace(/<[^>]+>/g,'\n').split(/\n|(?<=[.?!”])\s+/).map(x=>x.trim()).filter(x=>x.length>45);
 for(const en of [false,true]){
  const all=Array.from({length:24},(_,i)=>sentences(render(sample(time-i*811.37),en,'T')));
  for(const list of all)assert.ok(list.length-new Set(list).size<=list.length*.06,'tekrar '+(list.length-new Set(list).size)+'/'+list.length);
  const count=new Map();
  for(const list of all)for(const x of new Set(list))count.set(x,(count.get(x)||0)+1);
  // Definitions shared by every chart are explanatory. Everything else has to differ.
  const own=all.map(list=>new Set(list.filter(x=>count.get(x)<20)));
  let sum=0,n=0;
  for(let a=0;a<24;a++)for(let b=a+1;b<24;b++){sum+=[...own[a]].filter(x=>own[b].has(x)).length/Math.min(own[a].size,own[b].size);n++}
  assert.ok(sum/n<.2,'ortak '+sum/n);
 }
});
// Every reading in the application, by name.
function readings(en){
 const c=terms(en),all=[],add=(name,text)=>all.push([name,text]),pick=v=>v.split('|')[+en];
 for(let s=0;s<12;s++){
  for(let p=0;p<7;p++)add('burç '+p+'/'+s,signReading(p,s,en));
  for(let h=0;h<12;h++)add('ev '+h+'/'+s,houseReading(h,s,en));
 }
 for(let h=1;h<13;h++){
  for(let p=0;p<10;p++)add('yerleşim '+p+'/'+h,placementNote(p,h,en));
  for(const p of [0,1,5,6])add('yıl '+p+'/'+h,yearReading(p,h,en));
 }
 for(let p=10;p<18;p++)for(let s=0;s<12;s++)for(let h=1;h<13;h++)add('nokta '+p+'/'+s+'/'+h,pointReading(p,s,h,c));
 for(let a=0;a<9;a++)for(let p=a+1;p<10;p++)for(const k of [0,60,90,120,180])add('açı '+a+'-'+p+'/'+k,aspectReading(a,p,k,en));
 for(let a=0;a<360;a+=45)add('evre '+a,moonPhase(a,c).text);
 for(const k of ['0/0/0','90/90/180','60/60/120','120/120/120','0/60/60'])add('şekil '+k,shapeReading(k,en));
 for(const [name,list] of Object.entries(life))list.forEach((v,i)=>add(name+' '+i,pick(v)));
 lines.forEach((row,i)=>row.forEach((v,k)=>add('şehir '+i+'/'+k,pick(v))));
 for(const [k,v] of Object.entries(ages))add('dönem '+k,pick(v));
 for(const [k,v] of Object.entries(turns))add('kırılma '+k,pick(v[2]));
 return all;
}
const split=x=>x.replace(/<[^>]+>/g,' ').split(/(?<=[.?!][”’"]?)\s+/).filter(Boolean);
const hedge=[/(?<![\p{L}])(olabilir\p{L}*|belki|muhtemelen|çoğu zaman|bazen|sanki|gibi gelebilir)(?![\p{L}])/iu,/\b(may|might|perhaps|maybe|probably|tends? to|often|sometimes|usually)\b/];
test('Her yorum dolu bir paragraftır, kesin konuşur ve uzun cümle kurmaz',()=>{
 for(const en of [false,true]){
  const bad=[];
  for(const [name,text] of readings(en)){
   if(!text||/undefined|null|NaN|\|/.test(text)){bad.push(name+' boş');continue}
   if(text.length<240)bad.push(name+' kısa '+text.length);
   const list=split(text);
   if(list.length<4)bad.push(name+' cümle '+list.length);
   for(const x of list)if(x.split(/\s+/).length>27)bad.push(name+' uzun: '+x);
   const word=text.match(hedge[+en]);if(word)bad.push(name+' muallak: '+word[0]);
  }
  for(const v of [...doors,...Object.values(places).flat()]){const x=v.split('|')[+en];if(!x||hedge[+en].test(x)||x.split(/\s+/).length>27)bad.push('kapı '+x)}
  assert.deepEqual(bad,[]);
 }
});
test('Hiçbir yorum iki ayrı başlıkta aynen geçmez',()=>{
 for(const en of [false,true]){
  const where=new Map();
  for(const [name,text] of readings(en)){
   const group=name.split(' ')[0];
   if(where.has(text))assert.equal(where.get(text),group,name);
   where.set(text,group);
  }
 }
});
test('Raporun tamamı kesin konuşur, yıl yorumu dört bölümdür',()=>{
 for(const en of [false,true]){
  const c=terms(en);
  for(let i=0;i<40;i++){
   const data=sample(time+i*97.3);
   assert.doesNotMatch(render(data,en,'T').replace(/<[^>]+>/g,' '),hedge[+en]);
   const year=annual(data.natal[1],c);
   assert.equal((year.html.match(/<section/g)||[]).length,4);
   assert.doesNotMatch(year.html+year.title,/undefined|NaN|[0-9]°/);
  }
  for(let a=0;a<9;a++)for(let p=a+1;p<10;p++)assert.ok(theme(a,p,en)&&!/undefined/.test(theme(a,p,en)));
 }
});
test('Kırılmalar doğru yaşta gelir, sıralıdır ve kişiye göre değişir',()=>{
 const iso=t=>new Date((t-2440587.5)*864e5).toISOString().slice(0,10)+' 12.00';
 const range={'6,6,0':[[28,31],[57,61],[86,91]],'6,6,180':[[12,17],[42,47],[71,77]],'7,7,180':[[37,45]],'7,7,0':[[82,86]],'8,8,90':[[38,44]],'9,9,90':[[34,66]],'12,12,0':[[48,52]],'10,10,0':[[17,20],[36,39],[54,57],[73,76]]};
 for(const en of [false,true]){
  const seen=new Set(),c=terms(en);
  for(let n=0;n<16;n++){
   const jd=swe.julday(1945+n*4,1+n%12,9,10),b=chart(swe,jd,home),age=t=>(t-jd)/365.2422,list=turningPoints(swe,b);
   for(const [t,p,k,,ang] of list){
    const r=range[[p,k,ang]];
    if(r)assert.ok(r.some(([a,z])=>age(t)>=a&&age(t)<=z),[p,k,ang,age(t)].join(' '));
    assert.ok(houseAt(b.x[k]+ang,b.c)>=0);
   }
   for(const key of ['6,6,0','6,6,180','7,7,180','8,8,90','10,10,0','12,12,0'])assert.ok(list.some(([,p,k,,ang])=>[p,k,ang].join()===key),key);
   const rows=periodRows([],list.map(([t,...a])=>[iso(t),...a]),b,d=>Math.floor(age(Date.parse(d.slice(0,10))/864e5+2440587.5)),c,{today:'2026-12-22',from:2026});
   assert.doesNotMatch(rows.timeline,/undefined|NaN|\[object|°|\|/);
   assert.doesNotMatch(rows.timeline,hedge[+en]);
   for(const [,x] of rows.timeline.matchAll(/class="own">([^<]+)/g))seen.add(x);
   const open=rows.timeline.split('<details')[0];
   assert.ok((open.match(/<section/g)||[]).length<=4);
  }
  assert.ok(seen.size>40,String(seen.size));
 }
});
test('Çocuğa aşk ve kariyer, ileri yaşta olana terfi dönemi yazılmaz',()=>{
 const b=chart(swe,time,home),c=terms(false),at=y=>[y+'-05-01 10.00'];
 const list=[2010,2030,2075,2095].flatMap(y=>[17,18,3,20,19,5].map(k=>[...at(y),5,k]));
 const rows=periodRows(list,[2010,2030,2080].map(y=>[...at(y),6,17,false,0]),b,d=>+d.slice(0,4)-2000,c,{today:'2010-04-01',from:2010});
 const part=t=>rows.windows.split('<section').find(x=>x.includes('>'+t+'<'))||'';
 assert.deepEqual([...part('İş ve kariyer').matchAll(/(\d+) yaş/g)].map(x=>+x[1]),[30]);
 assert.deepEqual([...part('Evlilik ve ortaklık').matchAll(/<strong>(\d+) yaş/g)].map(x=>+x[1]),[30]);
 assert.deepEqual([...part('Aşk ve arkadaşlık').matchAll(/<strong>(\d+) yaş/g)].map(x=>+x[1]),[30,75]);
 assert.deepEqual([...rows.timeline.matchAll(/<strong>(\d+) yaş/g)].map(x=>+x[1]),[30]);
});
test('On sekize basılan yıl süren kırılma görünür, yüz yaşa söz verilmez',()=>{
 const b=chart(swe,time,home),c=terms(false),age=d=>Math.floor((Date.parse(d.slice(0,10))-Date.parse('2008-09-16'))/864e5/365.2422);
 const turn=['2026-08-12 10.00','2026-10-11 10.00','2027-05-20 10.00'].map(d=>[d,7,16,false,0]);
 assert.match(periodRows([],turn,b,age,c,{today:'2026-12-22',from:2026}).timeline,/Şu an buradasın/);
 const old=periodRows([],[],b,()=>95,c,{today:'2026-12-22',from:2026}).timeline;
 assert.doesNotMatch(old,/otuz yıl/);
});
