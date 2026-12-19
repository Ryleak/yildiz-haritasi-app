import {test} from 'node:test';
import assert from 'node:assert/strict';
import Swiss from 'swisseph-wasm';
import {chart} from '../src/engine.js';
import {terms,structure,aspectReport,theme} from '../src/evidence.js';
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
