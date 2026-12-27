// One year of life, from one birthday to the next.
// Synthesizes Solar Return (rising natal house, Ascendant Lord, Sun & Moon houses + tight Sun aspect),
// Secondary Progression (29.5-year life cycle, Progressed Moon house, Sun sign/house & stations)
// and active slow-planet transits without repeating static texts across years.
import {main} from './year-main.js';
import {moods} from './year-moon.js';
import {contactKey,contactName,contactText,headOf,isDoor,month,periodsOf} from './periods.js';
import {owner,sign} from './evidence.js';
import {yearEclipsesHtml} from './master-astro.js';
import {analyzeYearDomains,houseConcrete,renderYearConcreteHtml} from './year-events-concrete.js';
import {
 buildProgMoonReading,buildProgPhaseReading,buildSrAscReading,buildSrLordReading,
 buildSrLunationReading,buildYearLunationImpact,buildYearSynthesis,lunationMeta,
 progPhaseMeta,progShiftText,solarDetails,srSunAspectText
} from './year-synthesis.js';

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
 const {t,en,areas,name,zodiac,kinds}=c,capital=s=>s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1);
 const box=yearEvents(solar,rows,turns,marks,b,start),names=yearNames(solar,box,marks,start,c);
 const ownPeriods=periodsOf(rows);
 const srs=solar.map(ch=>solarDetails(b,ch));
 const felt=new Map(),mains=new Map(),srAscSeen=new Map(),srLordSeen=new Map(),srLunSeen=new Map(),srAspSeen=new Map(),progPhSeen=new Map(),progMoonSeen=new Map();

 // Pick one anchor year for each reusable essay across future years (present year first, never duplicating paragraphs!).
 const told=i=>box[i].filter(e=>!e.told).length;
 solar.forEach((ch,i)=>{
  if(ch.year<start)return;
  const sr=srs[i],p=ch.prog;
  const moodText=yearMood(ch,en),kept=felt.get(moodText);
  if(kept===undefined||solar[kept].year!==start&&told(i)<told(kept))felt.set(moodText,i);
  const mText=yearMain(b,ch,en);
  if(!mains.has(mText))mains.set(mText,i);
  if(!srAscSeen.has(sr.ascNatalHouse))srAscSeen.set(sr.ascNatalHouse,i);
  if(!srLordSeen.has(sr.lord))srLordSeen.set(sr.lord,i);
  if(sr.sunMoon&&!srLunSeen.has(sr.sunMoon))srLunSeen.set(sr.sunMoon,i);
  if(sr.sunAspect){
   const k=sr.sunAspect[0]+'-'+(sr.sunAspect[1]===90||sr.sunAspect[1]===180?1:0);
   if(!srAspSeen.has(k))srAspSeen.set(k,i);
  }
  if(p){
   if(!progPhSeen.has(p.phase))progPhSeen.set(p.phase,i);
   if(!progMoonSeen.has(p.moonHouse))progMoonSeen.set(p.moonHouse,i);
  }
 });

 const sunMoonTags={new:'SR Yeni Ay|SR New Moon',full:'SR Dolunay|SR Full Moon',square:'SR Dördün Gerilimi|SR Quarter Tension',soft:'SR Akıcı Faz|SR Flowing Phase'};

 return solar.map((ch,i)=>{
  const past=ch.year<start,end=solar[i+1]?.date||String(ch.year+1)+ch.date.slice(4);
  const sr=srs[i],p=ch.prog;
  const here=marks.filter(m=>m.dates.some(d=>d>=ch.date&&d<end)).filter((m,n,v)=>v.findIndex(x=>x.id===m.id)===n),breaks=here.filter(m=>m.own);
  const link=list=>list.map(m=>`<button type="button" data-goto="${m.id}">${past&&m.was||m.title}</button>`).join('');
  const block=(head,links)=>links&&`<div class="breaks"><p><b>${head}</b></p>${links}</div>`;
  const area=capital(areas[ch.h[0]-1]),mood=capital(areas[ch.h[1]-1]);
  const part=(head,small,text)=>`<section class="portrait"><h3>${head}</h3><small>${small}</small><p>${text}</p></section>`;
  const refBtn=(yr,head,sub,tab='')=>`<button type="button" data-year="${yr}"${tab?` data-ytarget="${tab}"`:''}>${head}: ${sub}<small>${t('Yorumu '+solar[yr].year+' yılında','Its reading is in '+solar[yr].year)}</small></button>`;
  const headline=(e,gone=past,age=ch.age)=>say(headOf(e.p,e.k,e.ang,gone,age),en),when=e=>[...new Set(e.dates.map(d=>month(d,en)))].join(', ');
  const fresh=box[i].filter(e=>!e.told),events=fresh.map(e=>part(headline(e),when(e)+' · '+contactName(e,c),say(contactText(e.p,e.k,e.ang,past,ch.age),en)).replace('<section','<section data-event'));
  const again=box[i].filter(e=>e.told).map(e=>`<button type="button" ${e.told.turn?`data-goto="${e.told.turn}"`:`data-year="${e.told.year}"`}>${e.told.head||headline(e.told.of,solar[e.told.year].year<start,solar[e.told.year].age)}<small>${when(e)} · ${e.told.turn?t('Yorumu yaş dönemlerinde','Its reading is in your turning points'):t('Yorumu '+solar[e.told.year].year+' yılında','Its reading is in '+solar[e.told.year].year)}</small></button>`);

  // Compact 4-card year telemetry dashboard (no degree symbols in reading view).
  const lunTag=sr.sunMoon?' · '+say(sunMoonTags[sr.sunMoon],en):'';
  const profHouse=(ch.age%12)+1;
  const profSign=(sign(b.x[16])+ch.age)%12;
  const progLunBadge=p?.lunation?` · ${say(lunationMeta[p.lunation.kind].badge,en)}`:'';
  const yrGrid=`<ul class="yrGrid">
   <li><small>${t('Solar Return Yükselen','Solar Return Rising')}</small><b>${zodiac[sr.ascSign]} · ${t(`Natal ${sr.ascNatalHouse}. ev`,`Natal H${sr.ascNatalHouse}`)}</b><span>${t('Yılın lordu:','Year lord:')} ${name[sr.lord]} (${t(`${sr.lordHouse}. ev`,`H${sr.lordHouse}`)})</span></li>
   <li><small>${t('Solar Return Güneş & Ay','Solar Return Sun & Moon')}</small><b>${t(`Güneş ${sr.sunHouse}. ev · Ay ${sr.moonHouse}. ev`,`Sun H${sr.sunHouse} · Moon H${sr.moonHouse}`)}</b><span>${zodiac[sr.moonSign]} ${t('Ay','Moon')}${lunTag}</span></li>
   ${p?`<li><small>${t('Progress Haritası','Progressed Chart')}</small><b>${t(`Ay ${p.moonHouse}. ev (${zodiac[p.moonSign]})`,`Moon H${p.moonHouse} (${zodiac[p.moonSign]})`)}</b><span>${t(`Güneş ${p.sunHouse}. ev (${zodiac[p.sunSign]})`,`Sun H${p.sunHouse} (${zodiac[p.sunSign]})`)}${progLunBadge}</span></li>
   <li><small>${t('Yaşam Döngüsü','Life Cycle')}</small><b>${say(progPhaseMeta[p.phase].name,en)}</b><span>${t(`Profeksiyon ${profHouse}. ev (${zodiac[profSign]}) · ${name[rulerOfYear(b,ch.age)]}`,`Profection H${profHouse} (${zodiac[profSign]}) · ${name[rulerOfYear(b,ch.age)]}`)}</span></li>`:''}
  </ul>`;

  const synthesis=buildYearSynthesis(b,ch,sr,fresh,breaks,c,ownPeriods);
  const concrete=analyzeYearDomains(b,ch,sr,fresh,breaks,c);
  const concreteHtml=renderYearConcreteHtml(concrete,ch,c);

  if(past){
   const pastLun=p?.lunation?' '+t(
    `Aynı yıl ${say(houseConcrete[p.lunation.house-1],false)} alanında ${say(lunationMeta[p.lunation.kind].name,en)} yaşandı.`,
    `The same year brought a ${say(lunationMeta[p.lunation.kind].name,en)} around ${say(houseConcrete[p.lunation.house-1],true)}.`
   ):'';
   const lookIntro=ch.age<18?'':t(
    `${ch.year} yılında (${ch.age} yaş) öne çıkan ana somut başlıklar: ${say(houseConcrete[concrete.top1-1],false)} ile ${say(houseConcrete[concrete.top2-1],false)}.`,
    `In ${ch.year} (age ${ch.age}), the two main real-life storylines were ${say(houseConcrete[concrete.top1-1],true)} and ${say(houseConcrete[concrete.top2-1],true)}.`
   )+pastLun;
   return {past,mark:breaks.length>0,title:names[i],
    html:yrGrid+
     block(t('O yıl bir kırılma yaşadın','You lived a turning point that year'),link(breaks))+
     block(t('O yıl açılan kapı','A door that opened that year'),link(here.filter(m=>m.door)))+
     `<p class="look">${lookIntro}${fresh.length?' '+t('Aşağıdaki tarih ve başlıkları o yıl yaşadıklarınla karşılaştır.','Compare the dates and themes below with what actually happened that year.'):''}</p>`+
     concreteHtml+
     events.join('')+
     block(t('O yıl yeniden yaşadığın konular','Subjects that returned that year'),again.join(''))
   };
  }

  // Future / current year: compact 3-tab layout (all panels in DOM for search & tests, toggled cleanly in guide.js).
  const feeling=yearMood(ch,en),mainText=yearMain(b,ch,en);
  if(mains.get(mainText)!==i)again.unshift(refBtn(mains.get(mainText),t('Yılın ana konusu','The main subject of the year'),areas[ch.h[0]-1]));
  if(felt.get(feeling)!==i)again.push(refBtn(felt.get(feeling),t('Duyguların','Your feelings'),areas[ch.h[1]-1]));
  const feels=felt.get(feeling)===i?part(t('Duyguların','Your feelings'),mood,feeling):'';

  // Tab 1: Crisp Concrete Roadmap + 3 Domain Cards + Month-by-Month Calendar + Active Events;
  // fold static long textbook essays (Main Subject & Feelings) cleanly inside 1 drawer so every year reads fast and concrete!
  const deepYearEssays=(mains.get(mainText)!==i?'':part(t('Yılın ana konusu','The main subject of the year'),area+' · '+t('Yılın gezegeni: ','Planet of the year: ')+name[rulerOfYear(b,ch.age)],mainText))+feels;
  const tabOverview=
   part(t(`${ch.year} Somut Yol Haritası`,`${ch.year} Concrete Roadmap`),
    `${t('Transit × Progress × Solar Return × Tutulmalar','Transits × Progress × Solar Return × Eclipses')} · ${zodiac[sr.ascSign]} ${t('SR Yükselen','SR Rising')}`,
    synthesis)+
   concreteHtml+
   events.join('')+
   (deepYearEssays?`<details class="more"><summary>${t('Yılın ayrıntılı psikolojik yorumunu oku','Read detailed psychological year essay')}</summary>${deepYearEssays}</details>`:'')+
   block(t('Bu yıl yeniden önüne gelen konular','Subjects that return this year'),again.join(''));

  // Tab 2: Detailed Solar Return (Rising natal house, Ascendant Lord, Sun–Moon lunation, Tight Sun aspect)
  const srParts=[],srRefs=[];
  const srAscHead=t('Solar Return Yükseleni','Solar Return Rising House');
  if(srAscSeen.get(sr.ascNatalHouse)===i){
   srParts.push(part(srAscHead,`${zodiac[sr.ascSign]} · ${t(`Doğum haritanın ${sr.ascNatalHouse}. evi yükselmiş`,`Natal house ${sr.ascNatalHouse} rises`)} (${areas[sr.ascNatalHouse-1]})`,buildSrAscReading(sr,c)));
  }else{
   srRefs.push(refBtn(srAscSeen.get(sr.ascNatalHouse),srAscHead,t(`${sr.ascNatalHouse}. ev (${areas[sr.ascNatalHouse-1]})`,`House ${sr.ascNatalHouse} (${areas[sr.ascNatalHouse-1]})`),'sr'));
  }
  const srLordHead=t('Yılın Solar Return Lordu','Solar Return Year Lord');
  if(srLordSeen.get(sr.lord)===i){
   srParts.push(part(srLordHead,`${name[sr.lord]} · ${t(`Solar Return ${sr.lordHouse}. evde`,`Solar Return house ${sr.lordHouse}`)} (${areas[sr.lordHouse-1]})`,buildSrLordReading(sr,c)));
  }else{
   srRefs.push(refBtn(srLordSeen.get(sr.lord),srLordHead,`${name[sr.lord]} (${t(`${sr.lordHouse}. ev`,`H${sr.lordHouse}`)})`,'sr'));
  }
  if(sr.sunMoon){
   const lunHead=t('Güneş dönüşünde Güneş – Ay ilişkisi','Solar Return Sun–Moon alignment');
   if(srLunSeen.get(sr.sunMoon)===i){
    srParts.push(part(lunHead,`${say(sunMoonTags[sr.sunMoon],en)} · ${t(`Güneş ${sr.sunHouse}. ev, Ay ${sr.moonHouse}. ev`,`Sun H${sr.sunHouse}, Moon H${sr.moonHouse}`)}`,buildSrLunationReading(sr,c)));
   }else{
    srRefs.push(refBtn(srLunSeen.get(sr.sunMoon),lunHead,say(sunMoonTags[sr.sunMoon],en),'sr'));
   }
  }
  if(sr.sunAspect){
   const [ap,aAng]=sr.sunAspect,hard=aAng===90||aAng===180?1:0,aKey=ap+'-'+hard;
   const aspHead=t('Solar Return Güneş’in keskin açısı','Tight Solar Return Sun aspect');
   if(srAspSeen.get(aKey)===i){
    srParts.push(part(aspHead,`${name[0]} – ${name[ap]} · ${kinds[aAng]}`,say(srSunAspectText[ap][hard],en)));
   }else{
    srRefs.push(refBtn(srAspSeen.get(aKey),aspHead,`${name[0]} – ${name[ap]} (${kinds[aAng]})`,'sr'));
   }
  }
  const eclHitCount=(ch.eclipses||[]).filter(e=>e.hit).length;
  const tabSR=srParts.join('')+yearEclipsesHtml(ch.eclipses||[],c)+block(t('Diğer Solar Return konuları','Other Solar Return themes'),srRefs.join(''));

  // Tab 3: Secondary Progression & 29.5-Year Life Cycle
  const progParts=[],progRefs=[];
  if(p){
   if(p.lunation){
    const hit=buildYearLunationImpact(p.lunation,ch,sr,ownPeriods,c);
    progParts.push(`<section class="portrait lunationHit"><h3>${hit.title}</h3><small>${hit.sub}</small><p>${hit.text}</p></section>`);
   }
   const phHead=t('Yaşam döngüsü fazı','Life cycle phase');
   if(progPhSeen.get(p.phase)===i){
    progParts.push(part(phHead,say(progPhaseMeta[p.phase].name,en),buildProgPhaseReading(p,c)));
   }else{
    progRefs.push(refBtn(progPhSeen.get(p.phase),phHead,say(progPhaseMeta[p.phase].name,en),'prog'));
   }
   const pmHead=t('Progress Ay dönemi','Progressed Moon focus');
   if(progMoonSeen.get(p.moonHouse)===i){
    progParts.push(part(pmHead,`${zodiac[p.moonSign]} · ${t(`Natal ${p.moonHouse}. ev (${areas[p.moonHouse-1]})`,`Natal house ${p.moonHouse} (${areas[p.moonHouse-1]})`)}`,buildProgMoonReading(p,c)));
   }else{
    progRefs.push(refBtn(progMoonSeen.get(p.moonHouse),pmHead,`${zodiac[p.moonSign]} · ${t(`${p.moonHouse}. ev`,`H${p.moonHouse}`)}`,'prog'));
   }
   if(p.shift){
    const sKey=p.shift[0]+'-'+p.shift[1];
    progParts.push(part(t('Progress gezegen yön değişimi','Progressed planet station'),`${name[p.shift[0]]} · ${p.shift[1]>0?t('Retrodan ileriye geçiş','Turning direct'):t('İleriden geriye dönüş','Turning retrograde')}`,say(progShiftText[sKey],en)));
   }
  }
  const tabProg=progParts.join('')+block(t('Diğer döngü konuları','Other cycle themes'),progRefs.join(''));

  const tabs=`<div class="yrTabs" role="tablist" aria-label="${t('Yıl bölümleri','Year sections')}">
   <button type="button" role="tab" data-ytab="overview" aria-selected="true">${t('Sentez ve Transitler','Synthesis & Transits')}</button>
   <button type="button" role="tab" data-ytab="sr" aria-selected="false">${t(`Solar Return (${sr.ascNatalHouse}. Ev)`,`Solar Return (H${sr.ascNatalHouse})`)}${eclHitCount?` · ${t('Tutulma','Eclipse')}`:''}</button>
   <button type="button" role="tab" data-ytab="prog" aria-selected="false">${t('Progress & Döngü','Progress & Cycle')}${progLunBadge}</button>
  </div>
  <div class="yrPanel" data-ypanel="overview">${tabOverview}</div>
  <div class="yrPanel" data-ypanel="sr" hidden>${tabSR}</div>
  <div class="yrPanel" data-ypanel="prog" hidden>${tabProg}</div>`;

  return {past,mark:breaks.length>0,title:names[i],
   html:yrGrid+
    block(t('Bu yıl bir kırılma yılıdır','This is a year of a turning point'),link(breaks))+
    block(t('Bu yıl açılan kapı','A door that opens this year'),link(here.filter(m=>m.door)))+
    tabs
  };
 });
}
