import {test} from 'node:test';
import assert from 'node:assert/strict';
import Swiss from 'swisseph-wasm';
import {chart} from '../src/engine.js';
import {ruler,sign,terms,structure,aspectReport,theme} from '../src/evidence.js';
import {readChart,placement} from '../src/analysis.js';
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
const confidential=html=>assert.doesNotMatch(html,/data-(book|page)|[.]pdf|PDF [0-9]|#ref-|#page=|<a /);
test('Ad veya biyografi raporun içeriğini değiştirmez',()=>{
 for(const en of [false,true]){
 const data=sample(),one=render(data,en,'EXAMPLE-PRIVATE');
 assert.equal(one,render(data,en,'Another name'));
 assert.doesNotMatch(one,/EXAMPLE-PRIVATE|tennis|kortta|evlenecek|you will|kişiliğin|unvanın|you are/i);
 }
});
test('45 gezegen çifti ve beş açı için yalnız açıklama ve hesap gösterilir',()=>{
 const b=sample().natal[1];
 for(let a=0;a<10;a++)for(let p=a+1;p<10;p++){
  for(const k of [0,60,90,120,180]){
   for(const en of [false,true]){
    const c=terms(en),text=aspectReport(b,[a,p,k,0],c);
    confidential(text);
    assert.ok(text.includes(theme(a,p,en))&&text.includes(c.kinds[k]));
   }
  }
 }
});
test('120 yerleşimde açıklamalar ve konum sabitleri',()=>{
 const b=sample().natal[1];
 for(let h=1;h<=12;h++)for(let p=0;p<10;p++){
  const x={...b,h:Array(10).fill(h)};
  for(const en of [false,true]){
   const text=placement(x,p,'h',terms(en));confidential(text);assert.ok(text.length>80);
  }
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
test('Gezegen ve eksen temasları ayrı hesaplanır',()=>{
 const b=sample().natal[1];
 for(let a=0;a<10;a++)for(let p=10;p<18;p++)for(const k of [0,60,90,120,180]){
  const report=aspectReport(b,[a,p,k,0],terms(true));
  assert.doesNotMatch(report,/undefined|NaN|data-book/);
 }
});

test('İki dilde 120 yerleşim açıklaması ve giriş metni',async()=>{
 const {placementNote}=await import('../src/placements.js');
 const {overview}=await import('../src/overview.js');
 for(const en of [true,false]){
  const notes=new Set();
  for(let h=1;h<=12;h++)for(let p=0;p<10;p++){
   const note=placementNote(p,h,en);
   assert.ok(note.length>50);
   notes.add(note);
  }
  assert.equal(notes.size,120);
 }
 for(let i=0;i<120;i++){
  const b=sample(time+23.71*i).natal[1];
  const {main}=structure(b);
  const [tr,en]=[false,true].map(lang=>overview(b,main,terms(lang)));
  confidential(tr+en);
  assert.ok(tr.includes('class="')||tr.includes('<h3>'));
  assert.doesNotMatch(tr+en,/undefined|NaN|\[object|you will|kortta/);
 }
});

test('Şehir ve yaş yorumları kişiye göre değişir, iki dilde de eksiksizdir',async()=>{
 const {cityReading,personal,periodRows,grouped}=await import('../src/periods.js');
 for(const en of [false,true]){
  const c=terms(en),city=new Set(),people=new Set(),ages=new Set();
  for(let i=0;i<10;i++)for(let k=0;k<4;k++)city.add(cityReading(i,k,1,c));
  assert.equal(city.size,40);
  const events=[['2031-01-11 10.00',5,19],['2028-11-09 10.00',5,18],['2030-10-30 10.00',5,3],['2029-05-01 10.00',6,6],['2031-12-24 10.00',5,17],['2037-07-01 10.00',5,20],['2042-02-26 10.00',5,3],['2042-04-07 10.00',5,3]];
  for(let n=0;n<40;n++){
   const jd=time+n*97.3,b=chart(swe,jd,home),moved=chart(swe,jd,{city:'B',lat:51.5,lon:-0.1});
   const text=personal(b,moved,2,c),rows=periodRows(events,b,d=>+d.slice(0,4)-2000,c);
   people.add(text);ages.add(rows.windows);
   assert.doesNotMatch(text+rows.windows+rows.timeline,/undefined|NaN|\[object|°/);
   assert.equal((rows.windows.match(/<p>/g)||[]).length,5);
  }
  assert.ok(people.size>10&&ages.size>10);
 }
 assert.equal(grouped(['2042-02-26','2042-04-07','2054-01-22'],(a,b)=>(Date.parse(b)-Date.parse(a))/864e5).length,2);
});
test('Harita yöneticisi için bağ yok denmesi yalnız açısı olmadığında olur',()=>{
 for(let i=0;i<80;i++){
  const data=sample(time+i*41.3),b=data.natal[1],m=ruler[sign(b.x[16])];
  const linked=structure(b).main.some(([a,p])=>a===m||p===m);
  assert.equal(render(data,false,'T').includes('belirgin bir bağ kurmuyor'),!linked);
 }
});
test('İki dilde on iki ev dolu ve birbirinden farklı okunur',async()=>{
 const {houseReading}=await import('../src/houses.js');
 for(const en of [false,true])for(let n=0;n<60;n++){
  const b=sample(time+n*53.9).natal[1],{groups,paths}=structure(b),c=terms(en);
  const all=paths.map((_,i)=>houseReading(b,i,paths,groups[i],c));
  for(const [i,text] of all.entries()){
   assert.doesNotMatch(text,/undefined|NaN|[0-9]°/);
   assert.ok(text.length>450);
   for(const p of groups[i])assert.ok(text.includes(c.name[p]));
  }
  const sentences=all.flatMap(x=>x.split('</p>').filter(p=>p.includes(en?'tied to in your life':'neye bağlanıyor')));
  assert.equal(new Set(sentences).size,12);
 }
});
test('Noktalar, Ay evresi ve yıllık yorum iki dilde eksiksizdir',async()=>{
 const {pointReading,moonPhase,balance,returnReading}=await import('../src/points.js');
 for(const en of [false,true]){
  const c=terms(en);
  for(let p=10;p<18;p++)for(let s=0;s<12;s++)for(let h=1;h<=12;h++)assert.ok(pointReading(p,s,h,c).length>50);
  assert.equal(new Set(Array.from({length:8},(_,i)=>moonPhase(i*45,c).name)).size,8);
  for(let i=0;i<60;i++){
   const b=sample(time+i*31.7).natal[1];
   assert.doesNotMatch(balance(b.x.slice(0,10),en)+returnReading(b,'h',c),/undefined|NaN/);
  }
 }
});
test('Dereceler okuma görünümünde yalnız açılır ayrıntıda yer alır',()=>{
 const {natal}=sample();
 for(const en of [false,true]){
  const dom={};
  globalThis.document={getElementById(id){return dom[id]??={innerHTML:''}}};
  try{readChart({natal},{home,base:home,who:'T',utc:'',start:2026,offset:''},terms(en))}finally{delete globalThis.document}
  for(const [id,el] of Object.entries(dom)){
   if(['coordinates','sentence','basis','why'].includes(id))continue;
   let html=el.textContent||el.innerHTML;
   for(let last='';last!==html;){last=html;html=html.replace(/<details class="tech">(?:(?!<details)[\s\S])*?<\/details>/g,'')}
   assert.doesNotMatch(html,/[0-9]°/,id);
  }
 }
});
test('Kısa yorum kalmaz: ana kartlar ve açılar iki dilde dolu',async()=>{
 const {signReading}=await import('../src/sign-readings.js'),{pointReading,moonPhase}=await import('../src/points.js'),{aspectExample}=await import('../src/aspect-examples.js');
 const full=(x,n,where)=>{assert.ok(x&&x.length>=n,where+' · '+x?.length);assert.doesNotMatch(x,/undefined|null/)};
 for(const en of [false,true]){
  const c=terms(en),seen=new Set();
  for(let s=0;s<12;s++){
   for(let p=0;p<7;p++){const x=signReading(p,s,en);full(x,p<2?300:150,'burç '+p+'/'+s);seen.add(x)}
   for(let p=10;p<18;p++){const x=pointReading(p,s,s+1,c);full(x,300,'nokta '+p+'/'+s);seen.add(x)}
  }
  assert.equal(seen.size,180);
  for(let a=0;a<360;a+=45)full(moonPhase(a,c).text,300,'evre '+a);
  for(let a=0;a<9;a++)for(let p=a+1;p<10;p++)for(const k of [0,60,90,120,180])full(aspectExample(a,p,k,en),60,'açı '+a+'-'+p);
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
test('Yıllık ve taşınma haritası doğuştan gelen karakter metnini kullanmaz',async()=>{
 const {signReading}=await import('../src/sign-readings.js');
 for(const en of [false,true]){
  const c=terms(en);
  for(let i=0;i<24;i++){
   const b=sample(time+i*97.3).natal[1];
   for(let p=0;p<18;p++)for(const scope of ['year','move']){
    const x=placement(b,p,'h',c,scope);
    assert.doesNotMatch(x,/undefined|\{a\}/);
    if(p<7)assert.ok(!x.includes(signReading(p,sign(b.x[p]),en)));
    if(scope==='year')assert.match(x,en?/this year|the year/i:/bu yıl/i);
   }
  }
 }
});
