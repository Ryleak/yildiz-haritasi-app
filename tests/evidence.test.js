import {styles} from '../src/pdf.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import Swiss from 'swisseph-wasm';
import {calculate,chart,encounters,progressed,scan} from '../src/engine.js';
import {terms,structure} from '../src/evidence.js';
import {readChart,MAX_ASPECTS} from '../src/analysis.js';
import {theme,aspectReading} from '../src/aspect-readings.js';
import {signReading} from '../src/sign-readings.js';
import {placementNote} from '../src/placements.js';
import {pointReading} from '../src/points.js';
import {yearRows,rulerOfYear} from '../src/years.js';
import {main} from '../src/year-main.js';
import {allDepth} from '../src/depth.js';
import {allShadows} from '../src/shadow.js';
import {allHouseTexts,allWays,houseReading} from '../src/houses.js';
import * as fast from '../src/transits-1.js';
import * as sudden from '../src/transits-2.js';
import * as deep from '../src/transits-3.js';
import * as chapters from '../src/chapters.js';
import * as before from '../src/past-heads.js';
import {adult as grown} from '../src/past-1.js';
import {adult as remade} from '../src/past-2.js';
import * as life from '../src/life.js';
import {lines} from '../src/cities-text.js';
import {doors,windows} from '../src/windows-text.js';
import {nowCard,periodRows,ownTurns,contactKey,contactText,headOf,isDoor} from '../src/periods.js';
import {readdirSync,readFileSync} from 'node:fs';
import {roleReading} from '../src/captions.js';
import {firdariaAt,rectifyBirthTime,rectifyEvents} from '../src/rectify.js';
import {allPartnerParts,allSynastryTexts,pairCompatibility,synastry} from '../src/synastry.js';
import {allCatalogTexts,signCareers,signFacts,signHobbies,signStrengths,signWatchouts} from '../src/catalog-data.js';
import {allMatchTexts,deepPairMatch} from '../src/catalog-match.js';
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
test('120 haritada iki dil, kişisel açılar ve hesap ayrıntısı eksiksizdir',()=>{
 for(let i=0;i<120;i++){
  const data=sample(time+i*26.31),b=data.natal[1],r=structure(b);
  const tr=render(data,false,'T'),en=render(data,true,'E');
  confidential(tr+en);
  assert.doesNotMatch(tr+en,/undefined|NaN|\[object|data-page=""/);
  assert.equal(r.groups.length,12);assert.equal(r.groups.flat().length,10);
  const shown=r.main.filter(([a])=>a<5).slice(0,MAX_ASPECTS);
  assert.equal((tr.match(/data-pair=/g)||[]).length,shown.length);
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
   const text=personal(b,moved,2,c),rows=periodRows(events,{},b,d=>+d.slice(0,4)-2000,c,{today:'2026-06-01',from:2026});
   people.add(text);ages.add(rows.windows);
   assert.doesNotMatch(text+rows.windows+rows.timeline,/undefined|NaN|\[object|°/);
   assert.equal((rows.windows.match(/data-key=/g)||[]).length,5);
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
  for(const list of all)assert.ok(list.length-new Set(list).size<=list.length*.03,'tekrar '+(list.length-new Set(list).size)+'/'+list.length);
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
const keptPlanets=[0,1,2,3,4,6];
function readings(en){
 const c=terms(en),all=[],add=(name,text)=>all.push([name,text]),pick=v=>v.split('|')[+en];
 for(let s=0;s<12;s++){
  for(const p of keptPlanets)add('burç '+p+'/'+s,signReading(p,s,en));
  for(const p of [16,17])add('nokta '+p+'/'+s,pointReading(p,s,c));
 }
 for(let h=1;h<13;h++){
  for(const p of keptPlanets)add('yerleşim '+p+'/'+h,placementNote(p,h,en));
 }
 for(let a=0;a<5;a++)for(let p=a+1;p<10;p++)for(const k of [0,60,90,120,180])add('açı '+a+'-'+p+'/'+k,aspectReading(a,p,k,en));
 for(const [name,list] of Object.entries(life)){if(name==='workPath')continue;list.forEach((v,i)=>add(name+' '+i,pick(v)))}
 lines.forEach((row,i)=>row.forEach((v,k)=>add('şehir '+i+'/'+k,pick(v))));
 for(const [p,list] of Object.entries(main))list.forEach((v,h)=>add('yıl '+p+'/'+h,pick(v)));
 for(const [name,list] of Object.entries({derin:allDepth(),huysuz:allShadows(),ev:allHouseTexts()}))list.forEach((v,i)=>add(name+' '+i,pick(v)));
 for(const [k,row] of Object.entries(windows))row.forEach((v,e)=>add('kapı '+k+'/'+e,pick(v)));
 for(const m of [fast,sudden,deep,chapters])for(const when of ['now','past'])for(const [k,v] of Object.entries(m[when]))for(const [i,x] of Object.entries([v].flat()))add('geçiş '+when+' '+k+'/'+i,pick(x));
 for(const [k,v] of Object.entries({...grown,...remade}))add('geçiş yetişkin '+k,pick(v));
 return all;
}
const split=x=>x.replace(/<[^>]+>/g,' ').split(/(?<=[.?!][”’"]?)\s+/).filter(Boolean);
const hedge=[/(?<![\p{L}])(olabilir\p{L}*|olasıdır|belki|muhtemelen|çoğu zaman|bazen|sanki|gibi gelebilir)(?![\p{L}])/iu,/\b(may|might|perhaps|maybe|probably|tends? to|often|sometimes|usually)\b/i];
const cliche=[/(?:Seni zorlayan şey|Zorlandığın yer|Zorlandığınız yer|Asıl zorlandığın yer|Dikkat etmen gereken nokta|Önündeki engel|En sık yaptığın hata|Seni yoran şey|Zayıf noktan|Zayıf yanın|Seni geride tutan şey|Tek zorluk|Tek sakınca|Tek kusurun|İşin zor yanı|Eksik yanın|Yorucu olan,)/i,/(?:What challenges you is|Your difficulty is|What you need to watch is|What stands in your way is|The mistake you repeat is|What wears you out is|Your weak point is|What holds you back is|Your real difficulty is|Your one fault is|Your weak side is|The only difficulty is|The difficult side is)/i];
test('Her yorum dolu bir paragraftır, kesin konuşur, kalıp tekrarına düşmez ve uzun cümle kurmaz',()=>{
 for(const en of [false,true]){
  const bad=[];
  for(const [name,text] of readings(en)){
   if(!text||/undefined|null|NaN|\|/.test(text)){bad.push(name+' boş');continue}
   if(text.length<130)bad.push(name+' kısa '+text.length);
   const list=split(text);
   if(list.length<2)bad.push(name+' cümle '+list.length);
   for(const x of list)if(x.split(/\s+/).length>27)bad.push(name+' uzun: '+x);
   const word=text.match(hedge[+en]);if(word)bad.push(name+' muallak: '+word[0]);
   const rep=text.match(cliche[+en]);if(rep)bad.push(name+' kalıp: '+rep[0]);
  }
  for(const v of [...doors,...life.workPath,...allWays()]){
   const x=v.split('|')[+en];
   if(!x||hedge[+en].test(x)||cliche[+en].test(x))bad.push('ek '+x);
   for(const s of split(x))if(s.split(/\s+/).length>27)bad.push('ek uzun: '+s);
  }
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
test('Raporun tamamı kesin konuşur ve kalıp kullanmaz',()=>{
 for(const en of [false,true]){
  for(let i=0;i<40;i++){
   const plain=render(sample(time+i*97.3),en,'T').replace(/<[^>]+>/g,' ');
   assert.doesNotMatch(plain,hedge[+en]);
   assert.doesNotMatch(plain,cliche[+en]);
  }
  for(let a=0;a<5;a++)for(let p=a+1;p<10;p++)assert.ok(theme(a,p,en)&&!/undefined/.test(theme(a,p,en)));
 }
});
test('Hesaplanan her temasın iki dilde başlığı ve metni vardır',()=>{
 for(const p of [5,6,7,8,9])for(const k of [0,1,2,3,4,16,17])for(const ang of k>15?[0,180]:[0,90,180,120]){
  const id=[p,k,ang].join();
  assert.match(headOf(p,k,ang),/^[^|]+\|[^|]+$/,id);for(const age of [20,50])assert.match(contactText(p,k,ang,true,age),/^[^|]+\|[^|]+$/,id);
  assert.notEqual(contactText(p,k,ang,true,20),contactText(p,k,ang,true,50));
  if(!isDoor(p,k,ang))assert.match(contactText(p,k,ang,false),/^[^|]+\|[^|]+$/,id);
 }
 const heads=[fast,sudden,deep].flatMap(m=>Object.values(m.heads)).concat(...Object.values(chapters.heads));
 // Neither language may use one title for two subjects.
 for(const list of [heads,[...Object.values(before.contacts),...Object.values(before.chapters).flat()]])for(const i of [0,1]){
  const said=list.map(h=>h.split('|')[i]);assert.deepEqual(said.filter((h,n)=>!h||said.indexOf(h)!==n),[]);
 }
 for(const p of [5,6,7,8,9])for(const k of [0,1,2,3,4,16,17])for(const ang of k>15?[0,180]:[0,90,180,120])assert.match(headOf(p,k,ang,true),/^[^|]+\|[^|]+$/);
 for(const kind of ['new','full','sun'])assert.equal(before.chapters[kind].length,12);
});
test('Her yılın adı kişiye aittir, tekrar etmez ve yaşanmışsa geçmiş zamanlıdır',()=>{
 for(const en of [false,true]){
  const lived=new Set([...Object.values(before.contacts),...Object.values(before.chapters).flat()].map(h=>h.split('|')[+en]));
  const list=everyone(en),present=new Set([fast,sudden,deep].flatMap(m=>Object.values(m.heads)).concat(...Object.values(chapters.heads)).map(h=>h.split('|')[+en]).filter(h=>!lived.has(h)));
  for(const p of list){
   const names=p.years.map(y=>y.title);
   assert.deepEqual(names.filter((n,i)=>!n||names.indexOf(n)!==i),[]);
   assert.deepEqual(p.years.filter(y=>y.past&&present.has(y.title)).map(y=>y.title),[]);
   // Every lived year has a text of its own or a turning point.
   assert.ok(p.years.filter(y=>y.past&&!y.mark&&!y.html.includes('data-event')).length<=1);
   const mains=p.years.filter(y=>!y.past).map(y=>y.html.match(/<h3>(?:Yılın ana konusu|The main subject of the year)<\/h3>.*?<p>(.*?)<\/p>/)?.[1]).filter(Boolean);
   assert.equal(new Set(mains).size,mains.length);
  }
  // Two people of the same age do not read the same title.
  const same=mean(pairs(list,(a,b)=>mean(a.solar.flatMap((ch,i)=>{const j=b.solar.findIndex(x=>x.age===ch.age);return j<0?[]:[+(a.years[i].title===b.years[j].title)]}))));
  assert.ok(same<.03,'aynı başlık '+same);
 }
});
// The dated part of the report for one birth, as the page puts it together.
const today='2026-12-22';
function lived(jd,en,site=home){
 const at=t=>new Date((t-2440587.5)*864e5).toISOString().replace('T',' ').slice(0,16).replace(':','.'),local=rows=>rows.map(([t,...a])=>[at(t),...a]);
 const ageAt=d=>Math.floor((Date.parse(d.slice(0,10))/864e5+2440587.5-jd)/365.2422),birthYear=+at(jd).slice(0,4),start=birthYear+ageAt(today),c=terms(en);
 const sky=calculate(swe,{jd,home:site,base:site,locations:[site],birthYear,start}),b=sky.natal[1];
 for(const ch of sky.solar)ch.date=at(ch.t);
 const turns={own:local(encounters(swe,b)),chapters:local(progressed(swe,b))};
 const rows=periodRows(local(scan(swe,b,start)),turns,b,ageAt,c,{today,from:start}),own=ownTurns(turns,b,ageAt);
 return {b,start,ageAt,turns,own,rows,solar:sky.solar,years:yearRows(sky.solar,turns.own,own,rows.marks,b,start,c)};
}
let seed=11;const random=()=>(seed=seed*16807%2147483647)/2147483647;
const births=Array.from({length:14},()=>[swe.julday(1968+Math.floor(random()*36),1+Math.floor(random()*12),1+Math.floor(random()*28),random()*24),{city:'T',lat:36+random()*6,lon:26+random()*18}]);
const kept=new Map(),person=(i,en=false)=>{const k=i+'/'+en;if(!kept.has(k))kept.set(k,lived(births[i][0],en,births[i][1]));return kept.get(k)},everyone=en=>births.map((_,i)=>person(i,en));
const phrases=html=>html.replace(/<li[\s\S]*?<\/li>|<small[\s\S]*?<\/small>|<button[\s\S]*?<\/button>/g,'').replace(/<[^>]+>/g,'\n').split(/\n|(?<=[.?!”])\s+/).map(x=>x.trim()).filter(x=>x.length>40);
const common=(a,b)=>{const A=new Set(a),B=new Set(b);return [...A].filter(x=>B.has(x)).length/Math.min(A.size,B.size)};
const mean=v=>v.reduce((a,b)=>a+b,0)/v.length;
const pairs=(list,f)=>list.flatMap((a,i)=>list.slice(i+1).map(b=>f(a,b)));
test('Yıllar ve kırılmalar kişiden kişiye değişir, kişinin kendi yıllarında tekrar etmez',()=>{
 for(const en of [false,true]){
  const people=everyone(en);
  for(const p of people)assert.doesNotMatch(p.rows.timeline+p.rows.windows+p.years.map(y=>y.title+y.html).join(''),/undefined|NaN|\[object|°|\|/);
  const now=p=>p.years.filter(y=>!y.past),text=list=>phrases(list.map(y=>y.html).join('').replace(/<p class="look">.*?<\/p>/g,''));
  // Two people of the same year of life.
  const same=mean(pairs(people,(a,b)=>common(text([now(a)[0]]),text([now(b)[0]]))));
  assert.ok(same<.06,'aynı yıl '+same);
  const whole=mean(pairs(people,(a,b)=>common(text(now(a)),text(now(b)))));
  assert.ok(whole<.7,'bütün yıllar '+whole);
  // Nothing is told twice to the same person: neither inside the years nor between the years and the turning points.
  for(const p of people){const all=[...text(p.years),...phrases(p.rows.timeline)],repeated=all.length-new Set(all).size;assert.ok(repeated<=all.length*.03,'kendi içinde '+repeated+'/'+all.length)}
  const own=p=>phrases(p.rows.timeline);
  const turning=mean(pairs(people,(a,b)=>common(own(a),own(b))));
  assert.ok(turning<.35,'kırılma '+turning);
 }
});
test('Yaş dönemleri yalnızca kişisel kırılmalardan oluşur, ortak eşik basmaz',()=>{
 const people=everyone(false),count=new Map();
 for(const p of people){
  assert.ok(p.own.length>=10&&p.own.length<=16);
  for(const a of new Set(p.own.map(e=>p.ageAt(e.dates[0]))))count.set(a,(count.get(a)||0)+1);
  assert.match(p.rows.timeline,/Yalnız sana ait kırılmalar/);
  assert.doesNotMatch(p.rows.timeline,/Herkesin geçtiği yaş eşikleri|Satürn dönüşü|Ay düğümü dönüşü/);
  assert.ok((p.rows.timeline.split('<details')[0].match(/<section/g)||[]).length<=6);
 }
 assert.ok(Math.max(...count.values())<=births.length*.5,'en sık yaş '+Math.max(...count.values()));
});
test('Her kırılma bir yıla bağlıdır ve düğmesi var olan bir bölüme gider',()=>{
 for(const p of everyone(false)){
  const html=p.rows.timeline+p.rows.windows,ids=[...html.matchAll(/data-turn="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for(const y of p.years){
   for(const [,id] of y.html.matchAll(/data-goto="([^"]+)"/g))assert.ok(ids.includes(id),id);
   // A subject that returns points to the year where its text stands.
   for(const [,i,head] of y.html.matchAll(/data-year="([^"]+)">([^<:]+)</g))assert.ok(p.years[i].html.includes('<h3>'+head+'</h3>'),head);
  }
  for(const m of p.rows.marks.filter(m=>m.own)){
   const i=p.solar.findLastIndex(ch=>ch.date<=m.dates[0]);
   if(i>=0&&i<p.solar.length-1)assert.ok(p.years[i].mark&&p.years[i].html.includes('data-goto="'+m.id+'"'),m.id);
  }
 }
});
test('Yılın yönetici gezegeni yükselenden sayılır, her on iki yılda başa döner',()=>{
 const b=chart(swe,time,home),asc=Math.floor(b.x[16]/30),ruler=[4,3,2,1,0,2,3,4,5,6,6,5];
 for(let age=18;age<60;age++)assert.equal(rulerOfYear(b,age),ruler[(asc+age)%12]);
});
test('Yaşanmış yıl geçmiş zamanla, önündeki yıl geniş zamanla anlatılır',()=>{
 const p=person(0);
 for(const y of p.years){
  assert.equal(/Yılın ana konusu/.test(y.html),!y.past);
  // Every year names its exact days or says that it has none.
  assert.ok(/ kırılımı<\/h3>/.test(y.html)&&/\d+ \p{L}+ \d{4}/u.test(y.html)||/class="look"/.test(y.html));
 }
 assert.ok(p.years.filter(y=>y.past&&/data-event|data-year|data-goto/.test(y.html)).length>=p.years.filter(y=>y.past).length*.9);
});
test('On sekize basılan yıl süren kırılma görünür, yüz yaşa söz verilmez',()=>{
 const b=chart(swe,time,home),c=terms(false),age=d=>Math.floor((Date.parse(d.slice(0,10))-Date.parse('2008-09-16'))/864e5/365.2422),options={today:'2026-12-22',from:2026};
 const own=['2026-08-12 10.00','2026-10-11 10.00','2027-05-20 10.00'].map(d=>[d,7,16,0]);
 assert.match(periodRows([],{own},b,age,c,options).timeline,/Şu an buradasın/);
 const chapters=[['2027-05-20 10.00','new',100]];
 assert.match(periodRows([],{chapters},b,()=>40,c,options).timeline,/data-turn="new-/);
 assert.doesNotMatch(periodRows([],{chapters},b,()=>85,c,options).timeline,/data-turn="new-/);
});
test('Çocuğa aşk ve kariyer, ileri yaşta olana terfi dönemi yazılmaz',()=>{
 const b=chart(swe,time,home),c=terms(false),at=y=>[y+'-05-01 10.00'];
 const list=[2010,2030,2075,2095].flatMap(y=>[17,18,3,20,19,5].map(k=>[...at(y),5,k]));
 const rows=periodRows(list,{},b,d=>+d.slice(0,4)-2000,c,{today:'2010-04-01',from:2010});
 const part=t=>rows.windows.split('data-key=').find(x=>x.includes(t+'</'))||'';
 assert.deepEqual([...part('İş ve kariyer').matchAll(/<strong>(\d+) yaş/g)].map(x=>+x[1]),[30]);
 assert.deepEqual([...part('Evlilik ve ortaklık').matchAll(/<strong>(\d+) yaş/g)].map(x=>+x[1]),[30]);
 assert.deepEqual([...part('Aşk ve arkadaşlık').matchAll(/<strong>(\d+) yaş/g)].map(x=>+x[1]),[30,75]);
});
test('Uygulama okura soru sormaz, başlıklar düz cümledir',()=>{
 const bad=[];
 for(const f of readdirSync('src').filter(f=>/\.(js|html)$/.test(f))){
  const text=readFileSync('src/'+f,'utf8').replace(/^\s*\/\/.*$/gm,'');
  for(const m of text.matchAll(/(?<=['"`|>])\p{L}[^'"`|<>${}=()[\].]{2,120}\p{L}\?(?=['"`|<])/gu))bad.push(f+': '+m[0]);
 }
 assert.deepEqual(bad,[]);
 for(let i=0;i<18;i++)for(const en of [false,true])assert.ok(roleReading(i,en)&&!roleReading(i,en).includes('?'));
});
test('Bir raporda aynı konu iki kez öğütlenmez, aynı hayat alanı iki kez anlatılmaz',()=>{
 const subjects=[/zirve/iu,/fiyat|ücret/iu,/derdini|herkesin yükü/iu];
 for(let i=0;i<60;i++){
  const html=render(sample(time+i*211.37),false,'T').split('Doğum saatinin etkisi')[0];
  const closings=[...html.matchAll(/<p>([^<]{200,})<\/p>/g)].map(m=>split(m[1]).slice(-2).join(' '));
  assert.equal(new Set(closings).size,closings.length);
  for(const s of subjects)assert.ok(closings.filter(x=>s.test(x)).length<=2,s+' '+closings.filter(x=>s.test(x)).join(' // '));
  const parts=[...html.matchAll(/<h4>([^<]+)<\/h4>/g)].map(m=>m[1]);
  assert.equal(new Set(parts).size,parts.length,parts.join());
 }
});
test('Yorumlar aynı “yaptığında olur” kalıbıyla bitmez ve kesin konuşur',()=>{
 const tail=/(?:d|t)[ıiuü]ğ[ıiuü]?\p{L}*(?:da|de)(?=[\s,.])/u;
 for(const f of ['synastry-signs-1','synastry-signs-2','synastry','synastry-deep','catalog-match','catalog-data','aspects-1','aspects-2','placements','sign-readings','points','sun-moon','life','cities-text','windows-text']){
  const all=[...readFileSync('src/'+f+'.js','utf8').matchAll(/(?<=['"])([^'"|\n]{110,})(?=\|)/g)].map(m=>split(m[1]).at(-1));
  const same=all.filter(s=>tail.test(s));
  assert.ok(all.length>5&&same.length/all.length<=.34,f+': '+same.length+'/'+all.length);
  assert.equal(new Set(all).size,all.length,f+' aynı son cümle');
 }
});
test('Şu an kartı aynı başlığı iki kez yazmaz',()=>{
 const p=person(0);
 for(const en of [false,true]){
  const c=terms(en),card=nowCard({solar:p.solar,present:0,years:p.years,marks:p.rows.marks,today:'2026-06-01',ageAt:p.ageAt,c});
  assert.ok(card&&!/undefined|NaN/.test(card));
  const heads=[...card.matchAll(/<b>(.*?)<\/b>/g)].map(m=>m[1]);
  assert.equal(new Set(heads).size,heads.length);
 }
});
test('İki kişilik uyum (sinastri) ve burç rehberi iki dilde eksiksizdir, tekrar ve kalıp kullanmaz',()=>{
 for(const en of [false,true]){
  const bad=[],seen=new Map();
  const check=(group,raw,minLen,minSent)=>{
   const text=raw.split('|')[+en];
   if(!text||text.length<minLen)bad.push(group+' kısa: '+text.slice(0,40));
   const sents=split(text);
   if(sents.length<minSent)bad.push(group+' cümle('+sents.length+'): '+text.slice(0,40));
   for(const s of sents){
    if(s.split(/\s+/).length>27)bad.push(group+' uzun: '+s);
    const norm=s.toLowerCase();
    if(norm.length>45&&seen.has(norm)&&seen.get(norm)!==group)bad.push('tekrar: '+s);
    seen.set(norm,group);
   }
   if(hedge[+en].test(text))bad.push(group+' muallak: '+text.match(hedge[+en])[0]);
   if(cliche[+en].test(text))bad.push(group+' kalıp: '+text.match(cliche[+en])[0]);
  };
  for(const raw of allSynastryTexts())check('sinastri',raw,170,3);
  for(const raw of allPartnerParts())check('partner',raw,90,2);
  for(const raw of allCatalogTexts())check('rehber',raw,130,3);
  for(const raw of allMatchTexts())check('uyum',raw,130,2);
  assert.deepEqual(bad,[]);
  const c=terms(en);
  assert.equal(signFacts.length,12);
  assert.equal(signCareers.length,12);
  assert.equal(signHobbies.length,12);
  assert.equal(signStrengths.length,12);
  assert.equal(signWatchouts.length,12);
  // Check all 78 Sun-sign pairs resolve cleanly including deep compatibility + optional Moon & Rising layers.
  for(let a=0;a<12;a++)for(let b=a;b<12;b++){
   const pair=deepPairMatch(a,b,(a+2)%12,(b+4)%12,a,(b+6)%12,c);
   assert.ok(pair.signText.length>170&&pair.risingText.length>170&&pair.sharedText.length>170&&pair.moonText.length>130&&pair.marriage.length>170&&pair.agree.length>130&&pair.clash.length>130,a+'-'+b);
   assert.ok(pair.scores.overall>=42&&pair.scores.overall<=96,a+'-'+b);
   assert.doesNotMatch(pair.signText+pair.risingText+pair.sharedText+pair.moonText+pair.marriage+pair.agree+pair.clash+pair.chemistry+pair.conflict+pair.moneyHome+pair.friendsWork,/undefined|NaN|\|/);
  }
  for(let i=0;i<15;i++){
   const a=chart(swe,time+i*71.2,home),b=chart(swe,time-i*143.7+500,home);
   const withTime=synastry(a,b,true,c),noTime=synastry(a,b,false,c);
   for(const res of [withTime,noTime]){
    assert.ok(res.overall>=38&&res.overall<=96);
    assert.equal(res.pillars.length,4);
    assert.ok(res.summary.length>150&&res.headline&&res.overlayText&&res.partnerProfile&&res.sharedText);
    assert.doesNotMatch(res.summary+res.overlayText+res.partnerProfile+res.sharedText+res.highlights.map(h=>h.title+h.cap+h.text).join(''),/undefined|NaN|\|/);
   }
   assert.ok(withTime.risingText.length>150&&noTime.risingText==='');
   assert.ok(noTime.highlights.every(h=>h.b!==16));
  }
 }
});

test('Doğum saatini bulma üç ayrı saat verir, dar aralığın dışına çıkmaz',async()=>{
 globalThis.location??={search:'',pathname:'/'};
 const {dayOf}=await import('../src/person.js');
 for(const e of rectifyEvents){const [tr,en]=e.label.split('|');assert.ok(tr&&en&&!/\?/.test(e.label),e.id)}
 const jd=(y,m,d)=>Date.UTC(y,m-1,d)/86400000+2440587.5,site={city:'İstanbul',lat:41.01,lon:28.95};
 const events=[['marriage',2018,6,15],['firstjob',2012,9,3],['move',2015,4,15],['child',2021,2,9]].map(([type,y,m,d])=>({type,jd:jd(y,m,d)+.5,approxDay:d===15}));
 const run=(startMin,endMin)=>rectifyBirthTime(swe,{dayStartJd:jd(1990,5,12)-3/24,site,startMin,endMin,events});
 const all=run(0,1439),narrow=run(1060,1079);
 assert.equal(all.candidates.length,3);
 assert.equal(new Set(all.candidates.map(x=>x.timeStr)).size,3);
 assert.ok(all.candidates.every((x,i,a)=>!i||a[i-1].score>=x.score));
 assert.equal(narrow.scanned,20);
 assert.ok(narrow.candidates.every(x=>x.min>=1060&&x.min<=1079));
 assert.deepEqual(firdariaAt(true,0),firdariaAt(true,75));
 assert.throws(()=>rectifyBirthTime(swe,{dayStartJd:jd(1990,5,12),site,events:[]}));
 assert.equal(dayOf({d:'31',m:'2',y:'1990'}),'');
 assert.equal(dayOf({d:'',m:'2',y:'1990'},15),'1990-02-15');
});

test('Eş uyumu raporun içinde değil, kendi sayfasındadır',()=>{
 const html=readFileSync('src/index.html','utf8'),report=html.slice(html.indexOf('<div id="output"'));
 assert.ok(!/id="(uyum|synastry)"/.test(report));
 for(const page of ['match','time','guide'])assert.ok(html.includes(`data-page="${page}"`),page);
});

test('Hiçbir metin öğüt vermez',()=>{
 // Commands that once closed the readings, and the softer forms they hid in.
 const verbs='söyle bırak koy anlat sor konuş iste kapat seç dinle ekle dene bekle belirle öğren ayır kutla harca katıl bekleme uzat açıkla itme zorlama saklama kalma taşıma isteme bırakma anlatma yüzleş geçme başla uzlaş koru ertele erteleme planla öde ağırla destekle öner keşfet paylaş topla tamamla düşün danış hatırla unutma kontrol et gözden geçir not et haber ver'.split(' ');
 const tr=new RegExp('(?<![\\p{L}’])(?:'+verbs.join('|').replace('kontrol|et','kontrol et').replace('gözden|geçir','gözden geçir').replace('not|et','not et').replace('haber|ver','haber ver')+')(?=[.;:!]| ki )|(?:şarttır|lazım|iyi olur|tavsiyem|öneririm)(?![\\p{L}])|\\p{L}+(?:malısın|melisin|malısınız|melisiniz)(?![\\p{L}])','iu');
 const en=/(?:^|[.!;] )(?:Do not|Don’t|Never|Always|Let|Say|Set|Give|Take|Put|Write|Keep|Ask|Tell|Choose|Pick|Make|Leave|Start|Finish|Share|Show|Speak|Wait|Check|Bring|Build|Save|Spend|Read|Learn|Listen|Look|Use|Try|Accept|Allow|Decide|Plan|Send|Remember|Forget|Avoid|Suggest|Announce|Add|Discover|Replace|Combine|Host)\b(?! (?:two|three|nobody|a seat|a crowded place))/;
 const bad=[],texts=[...allDepth(),...allShadows(),...allHouseTexts(),...allWays(),...allSynastryTexts(),...allCatalogTexts(),...allMatchTexts()];
 for(const v of texts){const [a,b]=v.split('|');for(const [x,re] of [[a,tr],[b,en]]){const m=x?.match(re);if(m)bad.push(m[0]+' ← '+x.slice(0,70))}}
 for(const [name,x] of readings(false)){const m=x.match(tr);if(m)bad.push(name+': '+m[0])}
 for(const [name,x] of readings(true)){const m=x.match(en);if(m)bad.push(name+': '+m[0])}
 assert.deepEqual(bad,[]);
});
test('On iki ev, derin katmanlar ve huysuz yanlar her haritada eksiksizdir',()=>{
 assert.equal(allDepth().length,72);assert.equal(allShadows().length,72);assert.equal(allHouseTexts().length,132+48);assert.equal(allWays().length,108);
 for(const v of [...allDepth(),...allShadows(),...allHouseTexts(),...allWays()])assert.match(v,/^[^|]+\|[^|]+$/);
 for(let i=0;i<30;i++)for(const en of [false,true]){
  const data=sample(time+i*133.7),b=data.natal[1],c=terms(en),{paths}=structure(b),html=render(data,en,'T');
  assert.equal((html.match(/<details id="ev\d+"/g)||[]).length,12);
  assert.equal((html.match(/id="g\d+"/g)||[]).length,6);
  // Every planet stands in exactly one house.
  const told=Array.from({length:12},(_,h)=>houseReading(b,paths,h+1,c)).flatMap(x=>x.planets);
  assert.deepEqual(told.map(x=>x.p).sort((x,y)=>x-y),[0,1,2,3,4,5,6,7,8,9]);
  assert.ok(told.every(x=>x.link||x.text.length>120));
 }
});

test('PDF’e giren her satırın bir biçimi vardır',()=>{
 const src=readFileSync(new URL('../src/pdf.js',import.meta.url),'utf8');
 const picked=src.match(/querySelectorAll\('(h2[^']+)'\)/)[1].split(',').filter(x=>/^[a-z]\w*$/.test(x)&&x!=='summary');
 for(const k of [...picked,...[...src.matchAll(/kind:'(\w+)'/g)].map(x=>x[1])])assert.ok(styles[k],k);
 // Buttons have no style of their own, so each kind of button is handled before the general line.
 assert.ok(src.indexOf("matches('button[data-goto]')")>0&&src.indexOf("matches('button[data-goto]')")<src.indexOf('el.tagName.toLowerCase()'));
});
