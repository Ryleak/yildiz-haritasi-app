import {owner} from './evidence.js';
import {lines} from './cities-text.js';
import {ages,doors} from './ages-text.js';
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
const opening=[[19,'Eğitim ve yurt dışı|Study and life abroad',8],[17,'İş ve kariyer|Work and career',9],[18,'Evlilik ve ortaklık|Marriage and partnership',6],[3,'Aşk ve arkadaşlık|Love and friendship',-1],[20,'Ev ve aile|Home and family',3]];
const turning=[['5-5','Büyüme ve yeni bir yol|Growth and a new road'],['6-6','Olgunlaşma ve büyük kararlar|Maturity and big decisions'],['6-16','Kendi sınırlarını çizme|Drawing your own limits'],['6-17','Meslekte ağır sorumluluk|Heavy responsibility at work'],['7-16','Hayatın yön değiştirmesi|A change of direction'],['7-17','Meslekte beklenmedik değişim|Unexpected change at work'],['9-17','Meslekte köklü yenilenme|Deep renewal at work']];
// Repeated passes within 450 days belong to the same period.
export function grouped(dates,days){
 const groups=[];
 for(const d of dates){
  const last=groups.at(-1);
  if(last&&days(last.at(-1),d)<=450)last.push(d);else groups.push([d]);
 }
 return groups;
}
const month=(s,en)=>new Intl.DateTimeFormat(en?'en-GB':'tr-TR',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(s.slice(0,10)+'T12:00:00Z'));
const days=(a,b)=>(Date.parse(b.slice(0,10))-Date.parse(a.slice(0,10)))/864e5;
export function periodRows(list,birth,ageAt,c){
 const {t,en}=c;
 const block=(key,title,extra)=>{
  const dates=list.filter(([,p,k])=>key===p+'-'+k).map(r=>r[0]);
  if(!dates.length)return '';
  const rows=grouped(dates,days).map(g=>{
   const a=ageAt(g[0]),z=ageAt(g.at(-1)),age=a===z?a:a+'–'+z;
   return `<li><strong>${t(age+' yaş','Age '+age)}</strong> ${[...new Set(g.map(d=>month(d,en)))].join(', ')}</li>`;
  }).join('');
  return `<section class="period"><h3>${say(title,en)}</h3><ul class="when">${rows}</ul><p class="symbol">${say(ages[key],en)}${extra()}</p></section>`;
 };
 const told=new Set();
 const door=house=>{const h=birth.h[house<0?3:owner(birth.c[house])];if(told.has(h))return '';told.add(h);return ' '+say(doors[h-1],en)};
 return {
  windows:opening.map(([k,title,house])=>block('5-'+k,title,()=>door(house))).join(''),
  timeline:turning.map(([key,title])=>block(key,title,()=>'')).join('')
 };
}
