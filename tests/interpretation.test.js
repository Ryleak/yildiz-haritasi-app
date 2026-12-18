import {companionText} from '../src/combined.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import Swiss from 'swisseph-wasm';
import {chart} from '../src/engine.js';
import {aspectText,houseLink,synthesize} from '../src/synthesis.js';
import {scene} from '../src/scenes.js';
import {pointAspect} from '../src/points.js';
import {signStory} from '../src/sign-stories.js';
import {house,reading} from '../src/story.js';
const ctx={name:'Güneş Ay Merkür Venüs Mars Jüpiter Satürn Uranüs Neptün Plüton KAD GAD Kiron Lilith Şans Vertex ASC MC'.split(' '),degree:String,dm:String,kinds:{0:'Kavuşum',60:'Altmışlık',90:'Kare',120:'Üçgen',180:'Karşıtlık'}};
const s=new Swiss();
await s.initSwissEph();
const angles=[0,60,90,120,180];
function prose(text){
 assert.ok(typeof text==='string'&&text.length>=35,text);
 assert.doesNotMatch(text,/undefined|NaN|\?|yeni bir biçim kazanabilir|Bu evde odak|kendine sor/);
}
test('Açı türü, gezegen sırası ve iç gezegenlerin uzanım sınırları',()=>{
 const unique=new Set(),points=new Set();
 for(let a=0;a<10;a++)for(let b=a+1;b<18;b++)for(const k of angles){
  if(b>=10){
   const t=pointAspect(a,b,k);prose(t);points.add(t);continue;
  }
  const t=aspectText(a,b,k);
  if((a===0&&[2,3].includes(b)&&k!==0)||(a===2&&b===3&&k>60)){
   assert.equal(t,undefined);continue;
  }
  prose(t);assert.equal(aspectText(b,a,k),t);unique.add(t);
 }
 assert.equal(unique.size,214);assert.equal(points.size,400);
});
test('Her ev yönü ve tüm başlık varyantları için karşılık var',()=>{
 const unique=new Set();
 for(let i=0;i<12;i++)for(let j=0;j<12;j++){
  const t=houseLink(i,j);prose(t);unique.add(t);
  for(const k of angles)for(let p=0;p<7;p++)prose(scene(k,i+1,j,p));
  for(let p=0;p<7;p++)prose(signStory({x:Array(10).fill(j*30)},p));
 }
 assert.equal(unique.size,144);
});
test('Aynı iki gökcisminin beş açısı, ev ve burç değiştiğinde anlamı izler',()=>{
 const b=chart(s,s.julday(2000,1,1,12),{city:'Test',lat:39,lon:32});
 b.x[16]=120;b.h[0]=1;
 const entries=angles.map(k=>synthesize({...b,aspects:[[0,4,k,0]]},ctx));
 assert.equal(new Set(entries.map(e=>e.text)).size,5);
 b.aspects=[[0,4,90,0]];b.h[0]=2;
 const first=synthesize(b,ctx);assert.notEqual(first.text,entries[2].text);
 b.x[0]=(b.x[0]+30)%360;assert.notEqual(synthesize(b,ctx).text,first.text);
 b.aspects=[[7,8,0,0.01]];assert.equal(synthesize(b,ctx).aspect,undefined);
});
test('120 örnekte tekrar, açı ve ev bağlantıları',()=>{
 const stories=new Set(),texts=new Map();
 for(let i=0;i<120;i++){
  const b=chart(s,s.julday(1980+i%40,1+i%12,1+(i*7)%27,(i*7.11)%24),{city:'Test',lat:40,lon:32});
  const r=synthesize(b,ctx);prose(r.text);prose(r.narrative);
  if(r.companion){
   assert.ok(r.companion!==r.aspect&&r.companion.slice(0,2).includes(r.anchor));
   prose(companionText(r));
  }
  const k=r.aspect?.[2];
  if(texts.has(r.text))assert.equal(texts.get(r.text),k);
  texts.set(r.text,k);
  stories.add(r.text+r.narrative);
  for(let h=0;h<12;h++)prose(house(b,h,ctx,r));
  for(const hs of ['h','w'])for(let p=0;p<18;p++)prose(reading(b,p,hs,ctx));
 }
 assert.ok(texts.size>=110);assert.equal(stories.size,120);
});

test('İkinci açının yorumu gerçekten bulunan açıları izliyor',()=>{
 const aspect=[2,4,60,1],companion=[2,9,0,2];
 const combined=companionText({aspect,companion});
 assert.notEqual(combined,aspectText(...companion));
 assert.equal(companionText({aspect:[2,4,90,1],companion}),aspectText(...companion));
 assert.equal(companionText({aspect}),'');
});
