// One year of life, from one birthday to the next.
// Synthesizes Solar Return (rising natal house, Ascendant Lord, Sun & Moon houses + tight Sun aspect),
// Secondary Progression (29.5-year life cycle, Progressed Moon house, Sun sign/house & stations)
// and active slow-planet transits without repeating static texts across years.
import {main} from './year-main.js';
import {moods} from './year-moon.js';
import {contactKey,contactText,headOf,isDoor,month,periodsOf} from './periods.js';
import {owner,sign} from './evidence.js';
import {solarDetails} from './year-synthesis.js';
import {rankYearSubjects,pastFocus,yearLink} from './year-events-concrete.js';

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

// One place per interpretation, with the current birthday year taking priority.
export function yearRows(solar,rows,turns,marks,b,start,c){
 const {t,en,areas}=c;
 const box=yearEvents(solar,rows,turns,marks,b,start),names=yearNames(solar,box,marks,start,c);
 const years=[],seen=new Map();
 const order=solar.map((_,i)=>i).sort((a,b)=>(solar[a].year<start)-(solar[b].year<start)||(solar[a].year<start?b-a:a-b));
 for(const i of order){
  const ch=solar[i],past=ch.year<start,end=solar[i+1]?.date||String(ch.year+1)+ch.date.slice(4);
  const within=d=>d>=ch.date&&d<end;
  const here=marks.filter(m=>m.dates.some(within)).filter((m,n,v)=>v.findIndex(x=>x.id===m.id)===n);
  const sr=solarDetails(b,ch),ranked=rankYearSubjects(ch,sr,box[i]);
  const links=new Map(),parts=[];
  const link=(attr,head)=>links.set(attr,`<button type="button" ${attr}>${head}</button>`);
  for(const m of here)link(`data-goto="${m.id}"`,past&&m.was||m.title);
  const part=(head,sub,text,event=false)=>parts.push(`<section${event?' data-event':''} class="portrait"><h3>${head}</h3>${sub?'<small>'+sub+'</small>':''}<p>${text}</p></section>`);
  if(past){
   const h=ranked.slice(0,2).find(h=>!seen.has(pastFocus[h-1]));
   const note=h?say(pastFocus[h-1],en):'';
   if(h)seen.set(pastFocus[h-1],i);
   parts.push(`<p class="look">${note}</p>`);
  }else{
   const add=(head,h,text)=>{
    if(seen.has(text)){
     const j=seen.get(text);
     link(`data-year="${j}"`,head+': '+areas[h-1]+' · '+solar[j].year);
     return;
    }
    seen.set(text,i);
    const dates=(ch.eclipses||[]).filter(e=>e.house===h).map(e=>month(new Date((e.t-2440587.5)*864e5).toISOString(),en));
    part(head,[...new Set(dates)].join(' · '),text);
   };
   const first=ranked[0],second=ch.h[1]!==first?ch.h[1]:ranked[1];
   const connection=yearLink(first,second,en);
   if(!seen.has(connection)){
    parts.push(`<p class="yearLink">${connection}</p>`);
    seen.set(connection,i);
   }
   add(t('Yılın ana konusu','The main subject of the year'),first,say(main[rulerOfYear(b,ch.age)][first-1],en));
   add(t('Seni nasıl etkiliyor?','How it feels'),second,say(moods[second-1][sr.moonSign%4],en));
  }
  for(const e of [...box[i]].sort((a,b)=>a.dates[0].localeCompare(b.dates[0]))){
   const dates=e.dates.filter(within);
   const when=[...new Set((dates.length?dates:e.dates).map(d=>month(d,en)))].join(', ');
   const title=say(headOf(e.p,e.k,e.ang,past,ch.age),en);
   if(!e.told)part(title,when,say(contactText(e.p,e.k,e.ang,past,ch.age),en),true);
   else if(e.told.turn)link(`data-goto="${e.told.turn}"`,e.told.head+' · '+when);
   else link(`data-year="${e.told.year}"`,title+': '+when+' · '+solar[e.told.year].year);
  }
  if(links.size)parts.push(`<div class="breaks"><b>${t('Bağlantılı dönemler','Related periods')}</b>${[...links.values()].join('')}</div>`);
  years[i]={past,mark:here.some(m=>m.own),title:names[i],html:parts.join('')};
 }
 return years;
}
