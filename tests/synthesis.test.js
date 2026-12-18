import {test} from 'node:test';
import assert from 'node:assert/strict';
import {synthesize,aspectText,houseLink} from '../src/synthesis.js';
test('On gezegenin 45 ikilisi ve 144 ev yönü',()=>{
 const texts=new Set();
 for(let a=0;a<10;a++)for(let b=a+1;b<10;b++){
  const t=aspectText(a,b);
  assert.ok(t?.length>40);
  assert.equal(t,aspectText(b,a));texts.add(t);
 }
 assert.equal(texts.size,45);
 for(let a=0;a<12;a++)for(let b=0;b<12;b++)assert.doesNotMatch(houseLink(a,b),/undefined|NaN|\?/);
});
test('Yükselenin yöneticisi, açı sırası ve karşılıklı evler',()=>{
 const ctx={name:Array.from({length:10},(_,i)=>'P'+i),degree:String,dm:String,kinds:{60:'Altmışlık',90:'Kare'}};
 const b={x:Array(17).fill(0),c:Array.from({length:12},(_,i)=>i*30),h:Array(10).fill(2),aspects:[[1,3,90,2],[2,4,60,0.3]]};
 for(let i=0;i<12;i++){
  b.x[16]=i*30;
  assert.equal(synthesize(b,ctx).master,[4,3,2,1,0,2,3,4,5,6,6,5][i]);
 }
 b.x[16]=60;b.c[10]=330;b.h[6]=11;b.h[5]=10;
 const r=synthesize(b,ctx);
 assert.deepEqual(r.relation,[9,10]);assert.match(r.proof,/P2 – P4/);
 b.aspects=[];assert.ok(synthesize(b,ctx).text);
});
