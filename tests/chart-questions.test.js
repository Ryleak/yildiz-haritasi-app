import {test} from 'node:test';
import assert from 'node:assert/strict';
import Swiss from 'swisseph-wasm';
import {chart} from '../src/engine.js';
import {terms} from '../src/evidence.js';
import {questionSet} from '../src/chart-questions.js';

const swe=new Swiss();
await swe.initSwissEph();
const sample=i=>chart(swe,2451545+i*59.721,{lat:41,lon:29,city:'Test'});
test('Sorular duruma, doğum haritasına ve iki kişi arasındaki açılara göre değişir',()=>{
 const answers=Array.from({length:54},()=>new Set());
 for(let i=0;i<64;i++){
  const a=sample(i),b=sample(-i-1);
  for(const en of [false,true]){
   const c=terms(en);
   const queries=[...questionSet({a},c),...questionSet({a,b,hasTimeA:true,hasTimeB:true},c)];
   assert.equal(queries.length,54);
   assert.equal(new Set(queries.map(q=>q.label)).size,54);
   const seen=new Set();
   for(const [j,q] of queries.entries()){
    assert.ok(q.label&&q.evidence);
    assert.doesNotMatch(JSON.stringify(q),/undefined|NaN|\{[ab]\}|\||<script|\.pdf/);
    assert.equal(new Set(q.choices.map(x=>x.answer)).size,q.direct?1:2);
    assert.equal(!!q.direct,j%27>=2);
    for(const para of q.choices[0].answer.split('\n\n')){
     assert.ok(!seen.has(para),para);
     seen.add(para);
    }
    if(q.direct)assert.ok(q.choices[0].answer.length>200&&q.choices[0].answer.split('\n\n').length===3,q.label);
    assert.ok(q.choices.every(x=>x.answer.length>135&&x.label));
    if(!en)answers[j].add(q.choices[0].answer);
   }
   const unknown=questionSet({a,b,hasTimeA:false,hasTimeB:false},c);
   for(const q of unknown)assert.doesNotMatch(q.evidence,/\bMoon\b|Ay\b|Yükselen|Ascendant/);
   assert.deepEqual(questionSet({a,b,hasTimeA:false,hasTimeB:false,nameA:'<script>'},c),unknown);
  }
 }
 for(const [j,group] of answers.entries()){
  assert.ok(group.size>=8,j+' variants '+group.size);
 }
});

test('Evli profillerde bağlam güncellenir, bilinmeyen saatten ev çıkarılmaz',()=>{
 const a=sample(12),b=sample(43),c=terms(false);
 const married=questionSet({a,b,relationship:'married',hasTimeA:true,hasTimeB:false},c);
 assert.ok(married.some(q=>q.label.includes('iyi arkadaş')));
 assert.ok(questionSet({a,relationship:'married'},c).some(q=>q.label.includes('Evliliğimde')));
 for(const q of married){
  assert.doesNotMatch(q.evidence,/→ B|Ay\b/);
  assert.ok(q.choices.every(x=>x.answer.length>200));
 }
 const both=questionSet({a,b,hasTimeA:true,hasTimeB:true},c);
 assert.ok(both.some(q=>/→ [AB]/.test(q.evidence)));
});

test('Aynı örnek herkese gösterilmez, ihtiyaçlar kişiyi takip eder',()=>{
 const c=terms(false),a=sample(0),b=sample(1);
 const pair=(a,b)=>questionSet({a,b,hasTimeA:true,hasTimeB:true},c);
 const runs=Array.from({length:32},(_,i)=>pair(sample(i),sample(-1-i)));
 for(let j=2;j<27;j++){
  const middle=runs.map(rows=>rows[j].choices[0].answer.split('\n\n')[1]);
  assert.equal(new Set(middle).size,2,runs[0][j].label);
 }
 const x={...a,x:[...a.x]},y={...b,x:[...b.x]};
 x.x[3]=5;y.x[3]=35;
 assert.match(pair(x,y)[2].choices[0].answer,/İlk kişinin dikkatini ilk adımı/);
 assert.match(pair(y,x)[2].choices[0].answer,/İlk kişinin dikkatini verdiği sözü/);
});
