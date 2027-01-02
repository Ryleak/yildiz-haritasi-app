// One year of life, from one birthday to the next. What makes it personal: the planet that rules the year,
// the house of the Sun on the birthday, and the slow planets that meet the chart in those months.
import {main} from './year-main.js';
import {houseName} from './houses.js';
import {contactKey,contactName,contactText,date,headOf,isDoor,periodsOf} from './periods.js';
import {owner,sign} from './evidence.js';
const say=(v,en)=>v.split('|')[+en];
// Each year of life moves one sign on from the Ascendant. The ruler of that sign rules the year.
export const rulerOfYear=(b,age)=>owner((sign(b.x[16])+age)%12*30);
export const yearMain=(b,ch,en)=>say(main[rulerOfYear(b,ch.age)][ch.h[0]-1],en);
const planet={5:1.5,6:3,7:4.5,8:4,9:5},point={0:1.5,1:1.5,16:1.5,17:1.5};
const contact=ang=>ang===0?1.3:ang===120?.8:1.15;
export const SHOWN=3,LOOKED_BACK=2;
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
// The exact days on which a meeting is complete. One day is its peak; several days are its course.
const course=[['Doruk günü|The peak'],['Başlar|It begins','Sonuçlanır|It is settled'],['Konu açılır|The subject opens','Geri döner|It returns','Sonuçlanır|It is settled']];
export function passes(dates,en){
 const list=[...new Set(dates.map(d=>d.slice(0,10)))],words=course[Math.min(list.length,3)-1];
 return `<ul class="when">${list.map((d,i)=>`<li><strong>${date(d,en)}</strong> ${say(words[!i?0:i===list.length-1?words.length-1:1],en)}</li>`).join('')}</ul>`;
}
// Readings of all years. Each year opens with its subject and then goes through its breaks by exact date.
// Turning points are named here and told once, in their own section.
export function yearRows(solar,rows,turns,marks,b,start,c){
 const {t,en,areas,name}=c,capital=s=>s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1);
 const box=yearEvents(solar,rows,turns,marks,b,start),names=yearNames(solar,box,marks,start,c),mains=new Map();
 solar.forEach((ch,i)=>{const text=yearMain(b,ch,en);if(ch.year>=start&&!mains.has(text))mains.set(text,i)});
 return solar.map((ch,i)=>{
  const past=ch.year<start,end=solar[i+1]?.date||String(ch.year+1)+ch.date.slice(4),inside=d=>d>=ch.date&&d<end;
  const here=marks.filter(m=>m.dates.some(inside)).filter((m,n,v)=>v.findIndex(x=>x.id===m.id)===n);
  const area=capital(areas[ch.h[0]-1]),first=e=>e.dates.find(inside)||e.dates[0];
  const headline=(e,gone=past,age=ch.age)=>say(headOf(e.p,e.k,e.ang,gone,age),en),when=e=>[...new Set(e.dates.filter(inside).map(d=>date(d,en)))].join(', ');
  // A text told elsewhere is named with its days and its first sentence, so the year can be read on its own.
  const gist=text=>{if(!text)return '';return `<span>${text.split(/(?<=[.!])\s/)[0]}</span>`};
  const row=(goal,head,small,text)=>`<button type="button" ${goal}>${head}<small>${small}</small>${gist(text)}</button>`;
  const items=[
   ...here.map(m=>({at:first(m),row:row(`data-goto="${m.id}"`,past&&m.was||m.title,`${when(m)} · ${m.own?t('Büyük kırılma','Major turning point'):t('Açılan kapı','Open door')} · ${t('tamamı yaş dönemlerinde','in full in your turning points')}`,m.text)})),
   ...box[i].map(e=>({at:first(e),
    row:e.told&&row(e.told.turn?`data-goto="${e.told.turn}"`:`data-year="${e.told.year}"`,e.told.head||headline(e.told.of,solar[e.told.year].year<start,solar[e.told.year].age),`${when(e)} · ${e.told.turn?t('tamamı yaş dönemlerinde','in full in your turning points'):t('tamamı '+solar[e.told.year].year+' yılında','in full in '+solar[e.told.year].year)}`,say(contactText(e.p,e.k,e.ang,past,ch.age),en)),
    text:!e.told&&`<section class="portrait" data-event><h3>${headline(e)}</h3><small>${contactName(e,c)}${e.k<16?' · '+houseName(b.h[e.k],en):''}</small>${passes(e.dates,en)}<p>${say(contactText(e.p,e.k,e.ang,past,ch.age),en)}</p></section>`}))
  ].sort((x,y)=>x.at<y.at?-1:1);
  // Neighbouring rows share one box.
  let list='',open=false;
  for(const x of items){
   if(!!x.row!==open){list+=open?'</div>':'<div class="breaks">';open=!open}
   list+=x.row||x.text;
   if(!x.row)open=false;
  }
  if(open)list+='</div>';
  const main=yearMain(b,ch,en),home=mains.get(main);
  const subject=past?'':home===i?`<section class="portrait"><h3>${t('Yılın ana konusu','The main subject of the year')}</h3><small>${area} · ${t('Yılın gezegeni: ','Planet of the year: ')+name[rulerOfYear(b,ch.age)]}</small><p>${main}</p></section>`:
   `<div class="breaks">${row(`data-year="${home}"`,`${t('Yılın ana konusu','The main subject of the year')}: ${areas[ch.h[0]-1]}`,t('Tamamı '+solar[home].year+' yılında','In full in '+solar[home].year),main)}</div>`;
  const empty=past&&ch.age>=18?t(`O yıl gündeminin ilk sırasında şu konu vardı: ${areas[ch.h[0]-1]}.`,`That year this subject came first for you: ${areas[ch.h[0]-1]}.`):t('Haritanda bu yıla düşen keskin bir tarih yok.','No sharp date falls in this year in your chart.');
  return {past,mark:here.some(m=>m.own),title:names[i],
   html:subject+(items.length?`<h3 class="band">${past?t('O yılın kırılımı','That year, date by date'):t('Yılın kırılımı','The year, date by date')}</h3>${list}`:`<p class="look">${empty}</p>`)};
 });
}
