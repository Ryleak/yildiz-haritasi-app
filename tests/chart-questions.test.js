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
 const answers=Array.from({length:4},()=>new Set());
 for(let i=0;i<64;i++){
  const a=sample(i),b=sample(-i-1);
  for(const en of [false,true]){
   const c=terms(en);
   const queries=[...questionSet({a},c),...questionSet({a,b,hasTimeA:true,hasTimeB:true},c)];
   assert.equal(queries.length,4);
   for(const [j,q] of queries.entries()){
    assert.ok(q.label&&q.evidence);
    assert.doesNotMatch(JSON.stringify(q),/undefined|NaN|\||<script|\.pdf/);
    assert.equal(new Set(q.choices.map(x=>x.answer)).size,2);
    assert.ok(q.choices.every(x=>x.answer.length>135&&x.label));
    if(!en)answers[j].add(q.choices[0].answer);
   }
   const unknown=questionSet({a,b,hasTimeA:false,hasTimeB:false},c);
   for(const q of unknown)assert.doesNotMatch(q.evidence,/\bMoon\b|Ay\b|Yükselen|Ascendant/);
   assert.deepEqual(questionSet({a,b,hasTimeA:false,hasTimeB:false,nameA:'<script>'},c),unknown);
  }
 }
 for(const group of answers)assert.equal(group.size,3);
});
