// One year of life, from one birthday to the next. What makes it personal: the planet that rules the year,
// the houses of the Sun and the Moon on the birthday, and the slow planets that meet the chart in those months.
import {main} from './year-main.js';
import {moods} from './year-moon.js';
import {contactKey,contactName,contactText,headOf,isDoor,month,periodsOf} from './periods.js';
import {owner,sign} from './evidence.js';
const say=(v,en)=>v.split('|')[+en];
// Each year of life moves one sign on from the Ascendant. The ruler of that sign rules the year.
export const rulerOfYear=(b,age)=>owner((sign(b.x[16])+age)%12*30);
export const yearMain=(b,ch,en)=>say(main[rulerOfYear(b,ch.age)][ch.h[0]-1],en);
export const yearMood=(ch,en)=>say(moods[ch.h[1]-1][sign(ch.x[1])%4],en);
const planet={5:1.5,6:3,7:4.5,8:4,9:5},point={0:1.5,1:1.5,16:1.5,17:1.5};
const contact=ang=>ang===0?1.3:ang===120?.8:1.15;
export const SHOWN=2,LOOKED_BACK=2;
// The strongest meetings of every year. Each text is told once: a meeting that returns only names the place where it was told.
export function yearEvents(solar,rows,turns,marks,b,start){
 const own=new Set(turns.filter(e=>!e.kind).map(e=>[e.p,e.k,e.ang,e.dates[0]].join()));
 const ends=solar.map((ch,i)=>solar[i+1]?.date||String(+ch.date.slice(0,4)+1)+ch.date.slice(4));
 const yearOf=d=>ends.findIndex((end,i)=>d>=solar[i].date&&d<end);
 const box=solar.map(()=>[]);
 for(const e of periodsOf(rows)){
  if(own.has([e.p,e.k,e.ang,e.dates[0]].join()))continue;
  const hits=Map.groupBy(e.dates.map(yearOf).filter(i=>i>=0),i=>i);
  if(!hits.size)continue;
  const i=[...hits].sort((x,y)=>y[1].length-x[1].length||x[0]-y[0])[0][0],past=solar[i].year<start;
  if(!past&&isDoor(e.p,e.k,e.ang))continue;
  const lord=rulerOfYear(b,solar[i].age);
  box[i].push({...e,id:contactKey(e.p,e.k,e.ang,past,solar[i].age)+(past?'-g':''),score:planet[e.p]*(point[e.k]||1)*contact(e.ang)*(e.k===lord?1.4:e.p===lord?1.2:1)});
 }
 const told=new Map(marks.filter(m=>m.own).map(m=>[m.id,{turn:m.id,head:m.title}]));
 // The present year chooses first, then the years ahead, then the lived ones from the latest back.
 const order=solar.map((_,i)=>i).sort((x,y)=>(solar[x].year<start)-(solar[y].year<start)||(solar[x].year<start?y-x:x-y));
 const lists=box.map(v=>v.sort((x,y)=>y.score-x.score).filter((e,n,v)=>v.findIndex(q=>q.id===e.id)===n)),chosen=lists.map(()=>[]);
 const take=(i,most)=>{for(const e of lists[i])if(chosen[i].length<most&&!told.has(e.id)){chosen[i].push(e);told.set(e.id,{year:i,of:e})}};
 // Every lived year first gets a text of its own, the years with the fewest to choose from before the others.
 const left=i=>lists[i].filter(e=>!told.has(e.id)).length,waiting=order.filter(i=>solar[i].year<start);
 while(waiting.length){waiting.sort((x,y)=>left(x)-left(y));take(waiting.shift(),1)}
 for(const i of order)take(i,solar[i].year<start?LOOKED_BACK:SHOWN);
 lists.forEach((list,i)=>{box[i]=[...chosen[i].sort((x,y)=>y.score-x.score),...list.filter(e=>!chosen[i].includes(e)&&told.has(e.id)).slice(0,2).map(e=>({...e,told:told.get(e.id)}))]});
 return box;
}
// Every year is named after something of the reader's own, and no name is given twice.
export function yearNames(solar,box,marks,start,{en,areas}){
 const names=[],used=new Set(),reach=solar.map((ch,i)=>solar[i+1]?.date||String(ch.year+1)+ch.date.slice(4));
 const order=solar.map((_,i)=>i).sort((x,y)=>(solar[x].year<start)-(solar[y].year<start)||(solar[x].year<start?y-x:x-y));
 for(const i of order){
  const past=solar[i].year<start,own=marks.filter(m=>m.own&&m.dates.some(d=>d>=solar[i].date&&d<reach[i])).map(m=>past?m.was:m.title);
  const list=[...own,...box[i].map(e=>say(headOf(e.p,e.k,e.ang,past,solar[i].age),en)),...solar[i].h.slice(0,10).map(h=>areas[h-1][0].toLocaleUpperCase(en?'en':'tr')+areas[h-1].slice(1))];
  names[i]=list.find(x=>!used.has(x))||list.at(-10);used.add(names[i]);
 }
 return names;
}
// Readings of all years. Turning points are named here and told once, in their own section.
export function yearRows(solar,rows,turns,marks,b,start,c){
 const {t,en,areas,name}=c,capital=s=>s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1);
 const box=yearEvents(solar,rows,turns,marks,b,start),felt=new Map(),names=yearNames(solar,box,marks,start,c),mains=new Map();
 // A reading of feelings shared by several years stands in the present year, or else in the year with the least to tell.
 const told=i=>box[i].filter(e=>!e.told).length;
 solar.forEach((ch,i)=>{if(ch.year<start)return;const text=yearMood(ch,en),kept=felt.get(text);if(kept===undefined||solar[kept].year!==start&&told(i)<told(kept))felt.set(text,i)});
 solar.forEach((ch,i)=>{const text=yearMain(b,ch,en);if(ch.year>=start&&!mains.has(text))mains.set(text,i)});
 return solar.map((ch,i)=>{
  const past=ch.year<start,end=solar[i+1]?.date||String(ch.year+1)+ch.date.slice(4);
  const here=marks.filter(m=>m.dates.some(d=>d>=ch.date&&d<end)).filter((m,n,v)=>v.findIndex(x=>x.id===m.id)===n),breaks=here.filter(m=>m.own),shared=here.filter(m=>!m.door&&!m.own);
  const link=list=>list.map(m=>`<button type="button" data-goto="${m.id}">${past&&m.was||m.title}</button>`).join('');
  const block=(head,links)=>links&&`<div class="breaks"><p><b>${head}</b></p>${links}</div>`;
  const area=capital(areas[ch.h[0]-1]),mood=capital(areas[ch.h[1]-1]);
  const part=(head,small,text)=>`<section class="portrait"><h3>${head}</h3><small>${small}</small><p>${text}</p></section>`;
  const headline=(e,gone=past,age=ch.age)=>say(headOf(e.p,e.k,e.ang,gone,age),en),when=e=>[...new Set(e.dates.map(d=>month(d,en)))].join(', ');
  const fresh=box[i].filter(e=>!e.told),events=fresh.map(e=>part(headline(e),when(e)+' · '+contactName(e,c),say(contactText(e.p,e.k,e.ang,past,ch.age),en)).replace('<section','<section data-event'));
  const again=box[i].filter(e=>e.told).map(e=>`<button type="button" ${e.told.turn?`data-goto="${e.told.turn}"`:`data-year="${e.told.year}"`}>${e.told.head||headline(e.told.of,solar[e.told.year].year<start,solar[e.told.year].age)}<small>${when(e)} · ${e.told.turn?t('Yorumu yaş dönemlerinde','Its reading is in your turning points'):t('Yorumu '+solar[e.told.year].year+' yılında','Its reading is in '+solar[e.told.year].year)}</small></button>`);
  const feeling=yearMood(ch,en),main=yearMain(b,ch,en);
  if(!past&&mains.get(main)!==i)again.unshift(`<button type="button" data-year="${mains.get(main)}">${t('Yılın ana konusu','The main subject of the year')}: ${areas[ch.h[0]-1]}<small>${t('Yorumu '+solar[mains.get(main)].year+' yılında','Its reading is in '+solar[mains.get(main)].year)}</small></button>`);
  if(!past&&felt.get(feeling)!==i)again.push(`<button type="button" data-year="${felt.get(feeling)}">${t('Duyguların','Your feelings')}: ${areas[ch.h[1]-1]}<small>${t('Yorumu '+solar[felt.get(feeling)].year+' yılında','Its reading is in '+solar[felt.get(feeling)].year)}</small></button>`);
  const feels=!past&&felt.get(feeling)===i?part(t('Duyguların','Your feelings'),mood,feeling):'';
  return {past,mark:breaks.length>0,title:names[i],
   html:block(past?t('O yıl bir kırılma yaşadın','You lived a turning point that year'):t('Bu yıl bir kırılma yılıdır','This is a year of a turning point'),link(breaks))+
    block(past?t('Yaşıtlarınla birlikte geçtiğin eşik','A threshold you crossed with everyone your age'):t('Yaşıtlarınla birlikte geçtiğin eşik','A threshold you cross with everyone your age'),link(shared))+
    block(t('Bu yıl açılan kapı','A door that opens this year'),link(here.filter(m=>m.door)))+
    (past?`<p class="look">${ch.age<18?'':t(`O yıl gündeminin ilk sırasında şu konu vardı: ${areas[ch.h[0]-1]}.`,`That year this subject came first for you: ${areas[ch.h[0]-1]}.`)}${fresh.length?' '+t('Aşağıdakileri o günlerde yaşadıklarınla karşılaştır.','Compare what follows with what you lived in those days.'):''}</p>`+events.join(''):
     (mains.get(main)!==i?'':part(t('Yılın ana konusu','The main subject of the year'),area+' · '+t('Yılın gezegeni: ','Planet of the year: ')+name[rulerOfYear(b,ch.age)],main))+events.join('')+feels)+
    block(past?t('O yıl yeniden yaşadığın konular','Subjects that returned that year'):t('Bu yıl yeniden önüne gelen konular','Subjects that return this year'),again.join(''))};
 });
}
