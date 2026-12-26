import {owner,sign} from './evidence.js';
import {lines} from './cities-text.js';
import {doors,windows as opens} from './windows-text.js';
import * as chapterText from './chapters.js';
import * as fast from './transits-1.js';
import * as sudden from './transits-2.js';
import * as deep from './transits-3.js';
import {adult as grown} from './past-1.js';
import {adult as remade} from './past-2.js';
import * as lived from './past-heads.js';
import {buildLunationTransitImpact,buildTurnSynthesis,lunationMeta} from './year-synthesis.js';
const say=(v,en)=>v.split('|')[+en];
// City topics. Each pair is a planet and one of its four lines.
export const themes=[
 ['Kariyer|Career',[[0,0],[5,0],[2,0],[6,0]]],
 ['Aşk ve evlilik|Love and marriage',[[3,3],[1,3],[5,3],[0,3]]],
 ['Okul ve yurt dışı|Study and life abroad',[[5,0],[2,2],[2,0],[5,2]]],
 ['Yuva ve yerleşim|Home and settling down',[[1,1],[3,1],[5,1],[0,1]]]
];
const lineNames=['meslek hattı|career line','yuva hattı|home line','kimlik hattı|identity line','ilişki hattı|relationship line'];
export const lineLabel=(i,k,c)=>c.name[i]+' · '+say(lineNames[k],c.en);
export const strength=(d,t)=>d<=2?t('Çok güçlü','Very strong'):d<=5?t('Güçlü','Strong'):d<=10?t('Orta','Moderate'):t('Zayıf','Faint');
const caution=(d,t)=>d<=5?'':d<=10?' '+t('Bu etki orta güçtedir; onu burada yaşadıkça fark edersin.','This influence is moderate, and you notice it as you live here.'):' '+t('Bu şehirle bağın zayıftır, bu yüzden anlatılanları burada hafif yaşarsın.','Your link with this city is faint, so you live what is described here only mildly.');
const gifts=[
 'kendini gösterme gücün|your power to shine','duygusal ihtiyacın|your emotional need','aklın ve sözün|your mind and your words','sevgin ve zevkin|your love and your taste','cesaretin ve hırsın|your courage and ambition','şansın ve büyüme isteğin|your luck and wish to grow','sabrın ve sorumluluk duygun|your patience and sense of duty','özgürlük isteğin|your wish for freedom','hayal gücün ve sezgin|your imagination and intuition','yenilenme gücün|your power of renewal'
];
// The natal house and the house after relocation make each reading personal.
export function personal(birth,moved,i,c){
 const {t,areas}=c,a=areas[birth.h[i]-1],n=areas[moved.h[i]-1],p=say(gifts[i],c.en);
 const many=/ and /.test(p),up=s=>s[0].toLocaleUpperCase(c.en?'en':'tr')+s.slice(1);
 return a===n?t(`${up(p)} doğduğun yerde de bu şehirde de aynı konuda çalışır: ${a}.`,`${up(p)} ${many?'work':'works'} on the same subject here as at your birthplace: ${a}.`):
  t(`Doğduğun yerde ${p} en çok şu konuda görünür: ${a}. Bu şehirde ise şu konuya taşınır: ${n}.`,`At your birthplace, ${p} ${many?'show':'shows'} most in ${a}. In this city the emphasis moves to ${n}.`);
}
export const cityReading=(i,k,d,c)=>say(lines[i][k],c.en)+caution(d,c.t);
export function cityMatches(topic,{cities,places,birth,nearest}){
 const group=themes[topic][1];
 return cities.flatMap((city,j)=>{
  const line=nearest(birth,...places[city]).find(l=>group.some(([a,b])=>a===l.i&&b===l.k));
  return line?[{city,j,...line}]:[];
 }).sort((a,b)=>a.d-b.d);
}
const opening=[[18,'Evlilik ve ortaklık|Marriage and partnership',6],[17,'İş ve kariyer|Work and career',9],[3,'Aşk ve arkadaşlık|Love and friendship',-1],[20,'Ev ve aile|Home and family',3],[19,'Eğitim ve yurt dışı|Study and life abroad',8],[5,'Büyüme ve yeni bir sayfa|Growth and a new page']];
const transits={heads:{...fast.heads,...sudden.heads,...deep.heads},now:{...fast.now,...sudden.now,...deep.now},past:{...fast.past,...sudden.past,...deep.past}};
// What someone lived at twenty and at fifty is not the same story.
for(const [key,v] of Object.entries({...grown,...remade}))transits.past[key+'-a']=v;
// The key of the text for a planet meeting a point. Lived periods are told with fewer distinctions.
export function contactKey(p,k,ang,past,age=0){
 const type=k>15?(ang?'o':'c'):past?(ang===120?'t':'h'):{0:'c',90:k<2?'s':'h',180:k<2?'o':'h',120:'t'}[ang];
 return [p,k,type].join('-')+(past&&age>=30?'-a':'');
}
// Four contacts of Jupiter are the ages when doors open. They have their own section.
const doorOf={'5-3-c':3,'5-16-o':18,'5-17-c':17,'5-17-o':20};
export const headOf=(p,k,ang,past,age=30)=>{const key=contactKey(p,k,ang);return past?age<18&&lived.young[key]||lived.contacts[key]:transits.heads[key]||opening.find(r=>r[0]===doorOf[key])[1]};
export const isDoor=(p,k,ang)=>contactKey(p,k,ang) in doorOf;
export const contactText=(p,k,ang,past,age)=>transits[past?'past':'now'][contactKey(p,k,ang,past,age)];
export const houseAt=(lon,c)=>{const w=x=>(x%360+360)%360;return c.findIndex((z,i)=>w(lon-z)<w(c[(i+1)%12]-z))};
// Repeated passes within 450 days belong to the same period.
export function grouped(dates,days){
 const groups=[];
 for(const d of dates){
  const last=groups.at(-1);
  if(last&&days(last.at(-1),d)<=450)last.push(d);else groups.push([d]);
 }
 return groups;
}
export const month=(s,en)=>new Intl.DateTimeFormat(en?'en-GB':'tr-TR',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(s.slice(0,10)+'T12:00:00Z'));
export const days=(a,b)=>(Date.parse(b.slice(0,10))-Date.parse(a.slice(0,10)))/864e5;
// Every contact of a slow planet as one period with all its passes.
export function periodsOf(rows){
 return [...Map.groupBy(rows,r=>r.slice(1,4).join()).values()].flatMap(list=>{
  const [,p,k,ang]=list[0];
  return grouped(list.map(r=>r[0]),days).map(dates=>({p,k,ang,dates}));
 }).sort((a,b)=>a.dates[0]<b.dates[0]?-1:1);
}
const heavy={6:3.5,7:4.5,8:4,9:5},TURNS=16;
// The strongest personal turning points of a life: slow planets on the four angles, on the Sun and on the Moon, and the chapters.
export function ownTurns({own=[],chapters=[]},birth,ageAt){
 const list=periodsOf(own.filter(([,p,k,ang])=>p>5&&(k>15||p>6&&k<2&&ang!==120))).map(e=>({...e,score:heavy[e.p]-(e.k>15?0:e.ang?1:.5)}));
 // A chapter of thirty years is not promised to someone of eighty.
 const chapScore={new:4.6,full:4.2,first:3.8,last:3.8,sun:3.5};
 for(const [date,kind,x] of chapters)if(ageAt(date)<=72)list.push({kind,at:kind==='sun'?x:houseAt(x,birth.c),lon:kind==='sun'?null:x,dates:[date],score:chapScore[kind]||3.5});
 // Turning points that fall together weigh more.
 const span=(a,b)=>Math.max(0,days(a.dates.at(-1),b.dates[0]),days(b.dates.at(-1),a.dates[0]));
 for(const a of list)a.weight=a.score+.5*Math.min(3,list.filter(b=>b!==a&&span(a,b)<366).length);
 return list.filter(e=>{const age=ageAt(e.dates[0]);return age>=12&&age<=88})
  .sort((a,b)=>b.weight-a.weight||(a.dates[0]<b.dates[0]?-1:1)).slice(0,TURNS).sort((a,b)=>a.dates[0]<b.dates[0]?-1:1);
}
export const turnHead=(e,past,age)=>e.kind?(past?lived.chapters:chapterText.heads)[e.kind][e.at]:headOf(e.p,e.k,e.ang,past,age);
const chapterNames={
 new:'İlerletilmiş Yeni Ay · Yeni dönem|Progressed New Moon · New chapter',
 first:'İlerletilmiş İlk Dördün · Karar ve inşa|Progressed First Quarter · Turning choice',
 full:'İlerletilmiş Dolunay · Görünür hasat|Progressed Full Moon · Clear harvest',
 last:'İlerletilmiş Son Dördün · Ayıklama|Progressed Last Quarter · Realignment',
 sun:'İlerletilmiş Güneş · Tavır değişimi|Progressed Sun · Shift in manner'
};
// One line under the title: which meeting this is and where in the chart it falls.
export function contactName(e,c){
 const {name,kinds,areas,en}=c;
 if(e.kind)return say(chapterNames[e.kind],en)+(e.kind==='sun'?'':' · '+areas[e.at]);
 const point=e.k===16&&e.ang?c.t('Eş ve ortaklık noktası','Point of partnership'):e.k===17&&e.ang?c.t('Yuva noktası','Point of home'):name[e.k];
 return `${name[e.p]} – ${point}`+(e.k>15?'':' · '+kinds[e.ang]);
}
// A child is not told about love or a career, nor someone of eighty about a promotion.
const fits=(k,age)=>age>=([18,17,3].includes(k)?18:12)&&age<=([17,18,19].includes(k)?70:90);
const near=150; // days before and after the exact dates in which a period is felt
export function periodRows(list,turning,birth,ageAt,c,{today='',from=0,solar=[]}={}){
 const {t,en}=c;
 const solarFor=d=>{if(!solar.length)return null;const y=+d.slice(0,4);return solar.find(ch=>ch.year===y)||solar.find(ch=>ch.year===y-1)||null};
 const phase=g=>!today?+g.at(-1).slice(0,4)<from?0:2:days(g.at(-1),today)>near?0:days(today,g[0])>near?2:1;
 const suits=(k,g)=>fits(k,Math.max(ageAt(g[0]),Math.min(ageAt(g.at(-1)),25)));
 const chips=groups=>groups.map(g=>{
  const a=ageAt(g[0]),z=ageAt(g.at(-1)),age=a===z?a:a+'–'+z,now=phase(g)===1,gone=!phase(g);
  return `<li${now?' class="now"':gone?' class="gone"':''}><strong>${t(age+' yaş','Age '+age)}</strong> ${[...new Set(g.map(d=>month(d,en)))].join(', ')}${now?` <b>${t('Şu an buradasın','You are here now')}</b>`:gone?` <b>${t('Geride kaldı','Behind you')}</b>`:''}</li>`;
 }).join('');
 const agesOf=b=>b.groups.map(g=>ageAt(g[0])).join(', ');
 const synthLine=b=>b.synth?`<p class="turnSynth"><b>${t('Progress & Yaşam Döngüsü Sentezi:','Progress & Life Cycle Synthesis:')}</b> ${b.synth}</p>`:'';
 const section=b=>`<section class="period" data-turn="${b.id}"><h4>${b.title}</h4><small class="turn">${b.cap}</small><ul class="when">${chips(b.groups)}</ul><p>${b.text}</p>${synthLine(b)}</section>`;
 const fold=b=>`<details data-turn="${b.id}"><summary><b>${t(agesOf(b)+' yaş','Age '+agesOf(b))}</b> · ${b.title}</summary><small class="turn">${b.cap}</small><ul class="when">${chips(b.groups)}</ul><p>${b.text}</p>${synthLine(b)}</details>`;
 const more=(title,v,note='')=>v.length?`<details class="more"><summary>${title} (${v.length})</summary>${note&&`<p>${note}</p>`}<div class="folds">${v.map(fold).join('')}</div></details>`:'';
 const marks=[]; // what the year by year section points to
 const ownPeriods=periodsOf(turning.own||[]);
 // Blocks that would print the same text are joined.
 const gather=items=>{
  const blocks=new Map();
  for(const {key,dates,...b} of items){
   const gone=!phase(dates),id=key+(gone?'-g':'');
   if(!blocks.has(id))blocks.set(id,{id,gone,groups:[],...b,text:say(gone?b.past:b.now,en)});
   blocks.get(id).groups.push(dates);marks.push({id,dates,title:b.title,was:b.was,own:b.personal});
  }
  return [...blocks.values()];
 };
 // Personal turning points only — no generic age thresholds shared by everyone.
 const own=gather(ownTurns(turning,birth,ageAt).map(e=>{
  const past=!phase(e.dates),age=ageAt(e.dates[0]);
  return {key:e.kind?e.kind+'-'+e.at:contactKey(e.p,e.k,e.ang,past,age),dates:e.dates,title:say(turnHead(e,past,age),en),was:say(turnHead(e,true,age),en),cap:contactName(e,c),personal:true,
   synth:buildTurnSynthesis(e,solarFor(e.dates[0]),birth,c,ownPeriods),
   now:e.kind?chapterText.now[e.kind][e.at]:contactText(e.p,e.k,e.ang),past:e.kind?chapterText.past[e.kind][e.at]:contactText(e.p,e.k,e.ang,true,age)};
 }));
 const live=own.filter(b=>b.groups.some(g=>phase(g)===1)),ahead=own.filter(b=>!b.gone&&!live.includes(b)),past=own.filter(b=>b.gone).sort((a,b)=>a.groups.at(-1)[0]<b.groups.at(-1)[0]?1:-1);
 const recent=past[0]&&!live.length&&(!today||days(past[0].groups.at(-1).at(-1),today)<=365.25*6)?past.splice(0,1):[];
 const next=ahead.splice(0,2);
 // Compact 4-Phase Secondary Progressed Lunation × Concurrent Outer Transits tracker (New / First Quarter / Full / Last Quarter).
 const lunRows=(turning.chapters||[]).filter(([d,k])=>k in lunationMeta&&ageAt(d)>=12&&ageAt(d)<=72).map(([d,k,lon])=>{
  const age=ageAt(d),st=phase([d]),imp=buildLunationTransitImpact(k,lon,d,age,birth,ownPeriods,c);
  return {d,k,age,st,imp};
 });
 const lunItem=({d,k,age,st,imp})=>{
  const stTag=st===1?` <b class="lunState now">${t('Şu an aktif','Active now')}</b>`:st===2?` <b class="lunState next">${t('Yaklaşıyor','Ahead')}</b>`:` <b class="lunState gone">${t('Geride kaldı','Past')}</b>`;
  return `<li class="lunationItem${st===1?' isNow':!st?' isGone':''}">`+
   `<div class="lunTop"><span class="phasePill phase-${k}">${imp.badge}</span><strong>${t(age+' yaş','Age '+age)}</strong> <small>${month(d,en)}</small>${stTag}</div>`+
   `<div class="lunWhere">${imp.signName} · ${t(`${imp.house}. ev`,`H${imp.house}`)} (${imp.area})</div>`+
   `<div class="lunTransits"><small>${t('Eşzamanlı transitler:','Concurrent transits:')}</small> <span>${imp.hitsLabel}</span></div>`+
   `<div class="lunVerdict">${imp.short}</div></li>`;
 };
 let lunationBox='';
 if(lunRows.length){
  const activeOrNext=lunRows.filter(r=>r.st>=1);
  const spot=(activeOrNext.length?activeOrNext.slice(0,2):lunRows.slice(-2));
  const rest=lunRows.filter(r=>!spot.includes(r));
  lunationBox=`<div class="lunationBox"><div class="lunationHead"><h4>${t('İkincil Progress 4 Ay Evresi × Transitler','Secondary Progressed 4 Moon Phases × Transits')}</h4><small>${t('Yeni Ay, İlk Dördün, Dolunay ve Son Dördün evrelerinin aynı dönemdeki ağır transitlerle birleşen harita etkisi','How your Progressed New, First Quarter, Full and Last Quarter Moons combine with concurrent outer transits')}</small></div>`+
   `<ul class="lunationList">${spot.map(lunItem).join('')}</ul>`+
   (rest.length?`<details class="more lunMore"><summary>${t('Diğer ilerletilmiş Ay evreleri','Other progressed Moon phases')} (${rest.length})</summary><ul class="lunationList">${rest.map(lunItem).join('')}</ul></details>`:'')+
   `</div>`;
 }
 const timeline=`<h3 class="band">${t('Yalnız sana ait kırılmalar','Turning points that are yours alone')}</h3>`+
  ([...recent,...live,...next].map(section).join('')||`<p>${t('Büyük dönüm noktalarını geride bıraktın. Aşağıda hepsini bir arada görürsün.','The great turning points are behind you. Below you see them all together.')}</p>`)+
  lunationBox+
  more(t('Sonraki kırılmaların','Your later turning points'),ahead)+
  more(t('Geride bıraktığın kırılmalar','The turning points behind you'),past);
 // Open doors
 const seen=new Set();
 const door=house=>{const h=birth.h[house<0?3:owner(birth.c[house])];if(seen.has(h))return '';seen.add(h);return ' '+say(doors[h-1],en)};
 const windows=opening.map(([k,title,house])=>{
  const x=k===18?birth.c[6]:k===19?birth.c[8]:k===20?birth.c[3]:birth.x[k];
  const groups=grouped(list.filter(([,p,q])=>p===5&&q===k).map(r=>r[0]),days).filter(g=>phase(g)&&suits(k,g));
  for(const dates of groups)marks.push({id:'door-'+k,dates,title:say(title,en),door:true});
  return groups.length?{k,groups,title:say(title,en),text:`<ul class="when">${chips(groups)}</ul><p>${say(opens[k][sign(x)%4],en)}${house==null?'':door(house)}</p>`}:null;
 }).filter(Boolean).sort((a,b)=>a.groups[0][0]<b.groups[0][0]?-1:1).map((w,i)=>i?`<details data-key="${w.k}" data-turn="door-${w.k}"><summary><b>${t(agesOf(w)+' yaş','Age '+agesOf(w))}</b> · ${w.title}</summary>${w.text}</details>`:`<section class="period" data-key="${w.k}" data-turn="door-${w.k}"><h4>${w.title}</h4>${w.text}</section>`);
 return {marks,timeline,windows:windows.length?`<h3 class="band">${t('Kapıların açıldığı yaşlar','The ages when doors open')}</h3>${windows[0]}<div class="folds">${windows.slice(1).join('')}</div>`:''};
}
