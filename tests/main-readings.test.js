import test from 'node:test';
import assert from 'node:assert/strict';
import {personalContacts} from '../src/personal-contacts.js';
import {interaction} from '../src/pair-dynamics.js';
import {dailyReading} from '../src/daily-reading.js';
import {terms} from '../src/evidence.js';
import {overview} from '../src/overview.js';

test('İlk izlenim, konuşma ve öğrenme aynı elementte farklı burçları ayırır',()=>{
 for(const en of [false,true]){
  for(const h of [0,2,8]){
   const stories=Array.from({length:12},(_,i)=>dailyReading({x:Array(18).fill(30*i)},h,terms(en)));
   assert.equal(new Set(stories).size,12);
  }
  const a={x:Array(18).fill(0),h:Array(18).fill(1),c:[0]};
  const before=overview(a,{en});
  a.h[4]=8;
  assert.notEqual(before,overview(a,{en}));
 }
});
test('35 gezegen çiftinin her birinde farklı gerilim ve destek örnekleri var',()=>{
 for(const en of [false,true]){
  const texts=new Set();
  for(let i=0;i<5;i++)for(let j=i+1;j<10;j++)for(const angle of [90,120]){
   const [{title,text}]=personalContacts([[i,j,angle,0]],1,en);
   assert.ok(title&&text.length>60);
   assert.doesNotMatch(text,/undefined|reddedil|yaşından sonra|\|/);
   texts.add(text);
  }
  assert.equal(texts.size,70);
 }
});
test('İki kişi yer değiştirdiğinde etkinin yönü korunur, ilgisiz açı kullanılmaz',()=>{
 for(const en of [false,true]){
  for(const [index,[p,q]] of [[3,4],[1,6],[2,4],[4,5]].entries()){
   const direct=interaction([[p,q,90,1]],index,['Ada','Can'],en);
   assert.equal(direct,interaction([[q,p,90,1]],index,['Can','Ada'],en));
   assert.ok(direct.includes('Ada')&&direct.includes('Can'));
   assert.notEqual(direct,interaction([[p,q,120,1]],index,['Ada','Can'],en));
   assert.equal(interaction([[0,9,90,1]],index,['Ada','Can'],en),'');
  }
 }
});
