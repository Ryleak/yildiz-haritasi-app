import {test} from 'node:test';
import assert from 'node:assert/strict';
import Swiss from 'swisseph-wasm';
import {calculate,chart,compositeChart,encounters,progressed,progressedYear,relationshipTransits,scan,skyAt} from '../src/engine.js';
import {terms,structure} from '../src/evidence.js';
import {readChart,MAX_ASPECTS} from '../src/analysis.js';
import {theme,aspectReading} from '../src/aspect-readings.js';
import {signReading} from '../src/sign-readings.js';
import {placementNote} from '../src/placements.js';
import {pointReading} from '../src/points.js';
import {yearRows,rulerOfYear} from '../src/years.js';
import {main} from '../src/year-main.js';
import {moods} from '../src/year-moon.js';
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
import {periodRows,ownTurns,contactKey,contactText,headOf,isDoor} from '../src/periods.js';
import {answerQuestion,questions} from '../src/ask.js';
import {allPartnerParts,allSynastryTexts,pairCompatibility,synastry} from '../src/synastry.js';
import {allSynastryTransitTexts} from '../src/synastry-transits.js';
import {allSynastryProTexts} from '../src/synastry-pro.js';
import {renderSynastryReport} from '../src/synastry-view.js';
import {allRectifyTexts,firdariaAt,formatRectifyHit,rectifyBirthTime} from '../src/rectify.js';
import {allMasterAstroTexts} from '../src/master-astro.js';
import {allYearConcreteTexts} from '../src/year-events-concrete.js';
import {allCoupleSynthesisTexts} from '../src/synastry-synthesis.js';
import {coupleCalendar} from '../src/couple-calendar.js';
import {allCatalogTexts,signCareers,signFacts,signHobbies,signStrengths,signWatchouts} from '../src/catalog-data.js';
import {allMatchTexts,deepPairMatch} from '../src/catalog-match.js';
import {allYearSynthesisTexts} from '../src/year-synthesis.js';
const swe=new Swiss();
await swe.initSwissEph();
const time=swe.julday(2000,1,1,10);
const home={city:'Test',lat:41,lon:29,zone:'Europe/Istanbul'};
function sample(jd=time){
 const natal=[-10,0,10].map(d=>({...chart(swe,jd+d/1440,home),light:0.45,date:'2000-01-01 12.00'}));
 return {natal};
}
function render(sky,en,who,relationship='general'){
 const dom={};
 globalThis.document={getElementById(id){return dom[id]??={innerHTML:''}}};
 try{
 readChart(sky,{home,base:home,who,utc:'10:00',start:2026,offset:'+02:00'},terms(en),relationship);
 return Object.values(dom).map(x=>x.textContent||x.innerHTML).join(' ');
 }finally{delete globalThis.document}
}
const confidential=html=>assert.doesNotMatch(html,/data-(book|page)|[.]pdf|PDF [0-9]|#ref-|#page=|<a [^>]*href="(?!#)/);
test('Okur aynı yorumu iki başlıkta görmez, hesaplar ana metne karışmaz',()=>{
 for(const en of [false,true]){
  const c=terms(en);
  for(let i=0;i<36;i++){
   const a=sample(time+i*93.9),b=i%6?sample(time-i*115.5):a;
   const natal=render(a,en,'T').split(c.t('Doğum saatin ne kadar önemli?','How much does your birth time matter?'))[0];
   const r=synastry(a.natal[1],b.natal[1],!!(i%2),c,{hasTimeA:!!(i%3),nameA:'Ada',nameB:'Deniz'});
   const html=renderSynastryReport(r,'Ada','Deniz',c).split('<details')[0];
   assert.deepEqual([...natal.matchAll(/data-house="(\d+)"/g)].map(x=>+x[1]).sort((a,b)=>a-b),Array.from({length:12},(_,i)=>i+1));
   assert.equal(new Set([...natal.matchAll(/id="placement-(\d+)"/g)].map(x=>x[1])).size,12);
   assert.equal((html.match(/<p[ >]/g)||[]).length,5);
   const full=renderSynastryReport(r,'Ada','Deniz',c);
   assert.equal((full.match(/ → (?:Ada|Deniz) · /g)||[]).length,Number(!!(i%2))+Number(!!(i%3)));
   const prose=(natal+html).replace(/<[^>]+>/g,'\n');
   assert.doesNotMatch(prose,/stelyum|stellium|kompozit|Juno|profeksiyon|asaletli|retrograde|°|undefined|\bNaN\b/i);
   const lines=prose.replace(/(\d+)\. ev/g,'$1 ev').split(/\n|(?<=[.!?])\s+/).filter(x=>x.length>35);
   assert.equal(new Set(lines).size,lines.length,lines.filter((x,i)=>lines.indexOf(x)!==i).join(" / "));
  }
 }
});
test('İlişki takvimi aynı konuyu ve ayı tek kez gösterir',()=>{
 const rel={now:{t:2460000}},first={p:6,k:1,t:2460010,pri:9};
 const tr={timeline:[first,{...first,p:7,pri:7},{...first,t:2460080},{...first,p:8,t:2460110}]};
 const {unifiedTimeline}=coupleCalendar(tr,[],rel,null,terms(false));
 assert.deepEqual(unifiedTimeline.map(e=>e.dedupKey),['home','trust']);
});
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
 moods.forEach((row,h)=>row.forEach((v,e)=>add('duygu '+h+'/'+e,pick(v))));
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
   if(text.length<220)bad.push(name+' kısa '+text.length);
   const list=split(text);
   if(list.length<4)bad.push(name+' cümle '+list.length);
   for(const x of list)if(x.split(/\s+/).length>27)bad.push(name+' uzun: '+x);
   const word=text.match(hedge[+en]);if(word)bad.push(name+' muallak: '+word[0]);
   const rep=text.match(cliche[+en]);if(rep)bad.push(name+' kalıp: '+rep[0]);
  }
  for(const v of [...doors,...life.workPath]){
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
 for(const kind of ['new','first','full','last','sun'])assert.equal(before.chapters[kind].length,12);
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
 const rows=periodRows(local(scan(swe,b,start)),turns,b,ageAt,c,{today,from:start,solar:sky.solar}),own=ownTurns(turns,b,ageAt);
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
  assert.ok(whole<.6,'bütün yıllar '+whole);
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
  assert.match(p.rows.timeline,/Öne çıkan konular/);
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
  assert.equal(/class="look"/.test(y.html),y.past);
  if(!y.past)assert.ok((y.html.match(/class="portrait"|data-goto=|data-year=/g)||[]).length>=2);
 }
 assert.ok(p.years.filter(y=>y.past&&/data-event|data-year|data-goto/.test(y.html)).length>=p.years.filter(y=>y.past).length*.9);
});
test('On sekize basılan yıl süren kırılma görünür, yüz yaşa söz verilmez',()=>{
 const b=chart(swe,time,home),c=terms(false),age=d=>Math.floor((Date.parse(d.slice(0,10))-Date.parse('2008-09-16'))/864e5/365.2422),options={today:'2026-12-22',from:2026};
 const own=['2026-08-12 10.00','2026-10-11 10.00','2027-05-20 10.00'].map(d=>[d,7,16,0]);
 assert.match(periodRows([],{own},b,age,c,options).timeline,/Şu an buradasın/);
 const chapters=[['2027-05-20 10.00','new',100]];
 assert.match(periodRows([],{chapters},b,()=>40,c,options).timeline,/otuz yıl|uzun yıl/);
 assert.doesNotMatch(periodRows([],{chapters},b,()=>85,c,options).timeline,/otuz yıl|uzun yıl/);
});
test('Çocuğa aşk ve kariyer, ileri yaşta olana terfi dönemi yazılmaz',()=>{
 const b=chart(swe,time,home),c=terms(false),at=y=>[y+'-05-01 10.00'];
 const list=[2010,2030,2075,2095].flatMap(y=>[17,18,3,20,19,5].map(k=>[...at(y),5,k]));
 const rows=periodRows(list,{},b,d=>+d.slice(0,4)-2000,c,{today:'2010-04-01',from:2010});
 const part=t=>rows.windows.split('data-key=').find(x=>x.includes(t+'</'))||'';
 assert.deepEqual([...part('İş ve kariyer').matchAll(/<strong>(\d+) yaş/g)].map(x=>+x[1]),[30]);
 assert.deepEqual([...part('Ortak kararlar').matchAll(/<strong>(\d+) yaş/g)].map(x=>+x[1]),[30]);
 assert.deepEqual([...part('Yakınlık ve arkadaşlık').matchAll(/<strong>(\d+) yaş/g)].map(x=>+x[1]),[30,75]);
});
test('12 evde burç, yönetici, gezegenler ve ilişki bağlamı iki dilde doğru hesaplanır',()=>{
 for(const en of [false,true]){
  const c=terms(en);
  for(let i=0;i<24;i++){
   const birth=sample(time+i*55.5).natal[1],chart=structure(birth);
   for(const {id,h} of questions){
    const a=answerQuestion(id,{birth,c});
    assert.equal(a.s,Math.floor(birth.c[h]/30));
    assert.equal(a.dest,birth.h[a.r]-1);
    assert.deepEqual(a.planets,chart.groups[h]);
    assert.ok(a.title&&a.text.length>95,id);
    assert.doesNotMatch(a.text+a.why,/undefined|\bNaN\b|\[object|\||\d{4}|evlenecek|eşinle tanış|you will meet/i);
    assert.doesNotMatch(a.text,hedge[+en],a.text);
    assert.doesNotMatch(a.text,cliche[+en]);
    const variants=['general','single','dating','married'].map(context=>answerQuestion(id,{birth,c,context}).text);
    assert.equal(variants[0],a.text);
    assert.equal(new Set(variants).size,[3,4,5,6,7].includes(h)?4:1);
    for(const s of split(a.text))assert.ok(s.split(/\s+/).length<=27,id+' uzun '+s);
   }
  }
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
  for(const raw of allYearSynthesisTexts())check('sentez',raw,130,2);
  for(const raw of allSynastryTransitTexts())check('sinastri-transit',raw,105,2);
  for(const raw of allSynastryProTexts())check('sinastri-pro',raw,105,2);
  for(const raw of allRectifyTexts())check('rektifikasyon',raw,120,2);
  for(const raw of allMasterAstroTexts())check('usta-astro',raw,75,1);
  for(const raw of allYearConcreteTexts())check('yil-somut',raw,75,1);
  for(const raw of allCoupleSynthesisTexts())check('cift-sentez',raw,75,1);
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
   assert.ok(noTime.highlights.every(h=>h.b!==15&&h.b!==16&&h.b!==17));
  }
  // Full composite + 4-axes + 7th ruler + elements + dual progress + eclipses + live/upcoming transits + meeting chart + BiWheel SVG!
  const a0=chart(swe,swe.julday(1992,12,5,8.5),home),b0=chart(swe,swe.julday(1995,8,14,15.25),home);
  const nowJd=swe.julday(2026,12,26,12),meetJd=swe.julday(2024,5,19,18);
  const comp0=compositeChart(a0,b0,true,true);
  assert.ok(comp0.hasAsc&&comp0.x[0]!=null&&comp0.x[1]!=null&&comp0.x[3]!=null&&comp0.x[4]!=null);
  const rel0=relationshipTransits(swe,a0,b0,true,true,nowJd);
  rel0.progA=progressedYear(swe,a0,home,(nowJd-a0.t)/365.2422);
  rel0.progB=progressedYear(swe,b0,home,(nowJd-b0.t)/365.2422);
  assert.ok(rel0.upcoming.length>0);
  const meet0=skyAt(swe,meetJd);
  const fullRes=synastry(a0,b0,true,c,{hasTimeA:true,nameA:'Ahmet',nameB:'Deniz',rel:rel0,meet:meet0,meetDateStr:'19.05.2024'});
  assert.ok(fullRes.composite.sunSign&&fullRes.composite.sunHouseText&&fullRes.composite.moonSign&&fullRes.composite.moonHouse&&fullRes.composite.venusSign&&fullRes.composite.venusHouse&&fullRes.composite.marsSign&&fullRes.composite.ascSign&&fullRes.composite.nodeText);
  assert.equal(fullRes.coreAxes.length,4);
  assert.equal(fullRes.elements.elems.length,4);
  assert.equal(fullRes.seventhAndReceptions.seventh.length,2);
  assert.ok(a0.juno&&b0.juno&&comp0.juno&&fullRes.juno&&fullRes.juno.aSign&&fullRes.juno.bSign&&fullRes.juno.compSign&&fullRes.juno.compText!==fullRes.juno.aText);
  assert.ok(fullRes.dynamics&&fullRes.dynamics.strengths.length>=2&&fullRes.dynamics.frictions.length>=2&&fullRes.dynamics.homeMarriage.length>60);
  assert.ok(fullRes.highlights.every(h=>h.text&&h.text.length>80));
  assert.doesNotMatch(renderSynastryReport(fullRes,'idris','dilara',c),/Rol dağılımı|idris|dilara/);
  assert.ok(fullRes.dualProgress&&fullRes.dualProgress.text.length>80);
  assert.ok(fullRes.biWheel.includes('viewBox="-264 -264 528 528"')&&fullRes.techTable.includes('<details class="tech')&&fullRes.techTable.includes('Juno'));
  assert.ok(fullRes.overlays.bInA.length>=3&&fullRes.overlays.aInB.length>=3);
  assert.ok(fullRes.transits.timeline.length>0&&Array.isArray(fullRes.transits.commitmentWindows));
  const {verdict,fourPillars,unifiedTimeline}=fullRes.synthesis;
  assert.ok(verdict.length>120&&unifiedTimeline.length>0);
  assert.deepEqual(fourPillars.map(p=>p.id),['passion','home','talk','marriage']);
  assert.ok(fourPillars.every(p=>p.text.length>150&&split(p.text).length>=4));
  // Zero duplicate transit cards between commitmentWindows and general 24-month timeline!
  const cKeys=new Set(fullRes.transits.commitmentWindows.map(x=>`${x.p}-${x.who}-${x.k}-${x.ang}-${x.when}`));
  assert.ok(fullRes.transits.timeline.every(x=>!cKeys.has(`${x.p}-${x.who}-${x.k}-${x.ang}-${x.when}`)));
  const uKeys=fullRes.synthesis.unifiedTimeline.map(x=>x.dedupKey);
  assert.equal(new Set(uKeys).size,uKeys.length);
  assert.ok(fullRes.meeting&&fullRes.meeting.phaseName&&fullRes.meeting.phaseText.length>100);
  const html=renderSynastryReport(fullRes,'Ahmet','Deniz',c);
  const prose=html.split('<details')[0];
  assert.doesNotMatch(prose,/Kompozit|Transit|Progress|Stelyum|Juno|BiWheel|Kavuşum|\d+\. ev|%|role="tab"/i);
  for(const line of [verdict,...fourPillars.map(p=>p.text),...unifiedTimeline.map(e=>e.text)]){
   assert.equal(html.split(line).length,2,line);
  }
  assert.doesNotMatch(html,/undefined|NaN|\[object|style=|\|/);
  // No degree symbols leak outside closed <details class="tech">!
  assert.doesNotMatch(html.replace(/<details class="tech[\s\S]*?<\/details>/g,''),/°/);
  // Firdaria Day vs Night Sect check
  assert.equal(firdariaAt(true,5).main,0);
  assert.equal(firdariaAt(false,5).main,1);
  // 8-method Birth Time Rectification engine check across 24h window AND narrow minute range (17:40-17:59)!
  const dayStartJd=swe.julday(1990,6,15,0)-3/24;
  const sampleEvents=[
   {type:'study',jd:swe.julday(2012,9,18,12),dateStr:'18.09.2012',note:'Üniversite'},
   {type:'promotion',jd:swe.julday(2016,4,15,12),dateStr:'04.2016',approxDay:true,note:'Terfi'},
   {type:'marriage',jd:swe.julday(2019,7,20,12),dateStr:'20.07.2019',note:'Nikâh'},
   {type:'move',jd:swe.julday(2022,11,5,12),dateStr:'05.11.2022',note:'Yeni şehir'}
  ];
  const rectRes=rectifyBirthTime(swe,{dayStartJd,site:home,startMin:0,endMin:1439,career:'tech',ascHint:'air',events:sampleEvents});
  assert.equal(rectRes.candidates.length,3);
  assert.ok(rectRes.separation==='clear'||rectRes.separation==='close');
  const narrowRes=rectifyBirthTime(swe,{dayStartJd,site:home,startMin:17*60+40,endMin:17*60+59,career:'tech',ascHint:'air',events:sampleEvents});
  assert.equal(narrowRes.coarseStep,1);
  assert.equal(narrowRes.minuteProfile.length,20);
  assert.ok(narrowRes.candidates.every(x=>x.min>=17*60+40&&x.min<=17*60+59));
  for(const cand of [...rectRes.candidates,...narrowRes.candidates]){
   assert.match(cand.timeStr,/^\d\d:\d\d$/);
   assert.ok(cand.confidence>=46&&cand.confidence<=95);
   assert.ok(typeof cand.isDay==='boolean'&&typeof cand.counts.firdaria==='number');
   assert.ok(cand.sunHouse>=1&&cand.sunHouse<=12&&cand.moonHouse>=1&&cand.moonHouse<=12&&cand.ascRulerHouse>=1&&cand.ascRulerHouse<=12);
   assert.ok(typeof cand.counts.ruler==='number');
   assert.equal(cand.proofs.length,4);
   for(const pr of cand.proofs)for(const h of pr.hits){
    const txt=formatRectifyHit(h,c);
    assert.ok(txt.length>8&&!/undefined|NaN|°|\|/.test(txt),txt);
   }
  }
 }
});

test('İlişki durumu beş evin tamamını, Venüs yorumunu ve çiftin her bölümünü yeniden kurar',()=>{
 const modes=['general','single','dating','married'];
 for(const en of [false,true]){
  const c=terms(en);
  for(let i=0;i<24;i++){
   const a=sample(time+i*601.3),b=sample(time-i*149.9),birth=a.natal[1];
   const reports=modes.map(relationship=>render(a,en,'T',relationship).split(c.t('Doğum saatin ne kadar önemli?','How much does your birth time matter?'))[0]);
   const distinct=xs=>assert.equal(new Set(xs).size,modes.length,xs.join(' / '));
   for(const {id,h} of questions.filter(q=>q.h>=3&&q.h<=7)){
    const readings=modes.map(context=>answerQuestion(id,{birth,context,c}));
    distinct(readings.map(x=>x.title));
    distinct(readings.map(x=>split(x.text)[0]));
    distinct(readings.map(x=>split(x.text).at(-1)));
    for(const [j,r] of readings.entries()){
     assert.ok(reports[j].includes(r.title)&&reports[j].includes(r.text));
     if(j)assert.ok(!r.text.includes(readings[0].text)&&split(r.text).length>=3&&r.detail.length>25,id);
    }
   }
   distinct(reports.map(x=>x.match(/id="placement-3"[^>]*>([\s\S]*?)<\/details>/)[1]));
   for(const [j,html] of reports.entries()){
    assert.equal(html.includes('id="bond"'),j>0);
    assert.doesNotMatch(html,/undefined|\bNaN\b|\[object|\|/);
    const sentences=[...html.matchAll(/<p>(.*?)<\/p>/g)].flatMap(m=>split(m[1].replace(/(\d+)\. ev/g,'$1 ev'))).filter(x=>x.length>40);
    assert.equal(new Set(sentences).size,sentences.length,sentences.filter((s,z)=>sentences.indexOf(s)!==z).join(' / '));
   }
   const pairs=modes.map(relationship=>synastry(birth,b.natal[1],i%2===0,c,{nameA:'Ada',nameB:'Deniz',hasTimeA:!!(i%3),relationship}));
   distinct(pairs.map(r=>r.synthesis.verdict));
   for(let k=0;k<4;k++){
    distinct(pairs.map(r=>r.synthesis.fourPillars[k].title));
    distinct(pairs.map(r=>split(r.synthesis.fourPillars[k].text)[0]));
    distinct(pairs.map(r=>split(r.synthesis.fourPillars[k].text).at(-1)));
   }
   assert.ok(pairs.every(r=>r.overall===pairs[0].overall));
   for(const r of pairs){
    const prose=renderSynastryReport(r,'Ada','Deniz',c).split('<details class="tech')[0];
    assert.doesNotMatch(prose,/undefined|\bNaN\b|\[object|\|/);
    const paragraphs=[...prose.matchAll(/<p[^>]*>(.*?)<\/p>/g)].map(m=>m[1]);
    assert.equal(new Set(paragraphs).size,paragraphs.length);
   }
  }
 }
});
