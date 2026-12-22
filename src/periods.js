import {owner} from './evidence.js';
import {lines} from './cities-text.js';
import {ages,doors} from './ages-text.js';
import {turns,places} from './turns.js';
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
// A slow planet crossing an angle of the chart: title and name of the turn.
const crossing={
 '6-16':['Herkesi memnun etmeyi bırakırsın|You stop pleasing everyone','Satürn, Yükselen noktandan geçer|Saturn crosses your Ascendant'],
 '6-17':['Emeğinin hesabı görülür|Your work is weighed','Satürn, Tepe noktandan geçer|Saturn crosses your Midheaven'],
 '7-16':['Bambaşka birine dönüşürsün|You become someone new','Uranüs, Yükselen noktandan geçer|Uranus crosses your Ascendant'],
 '7-17':['Kariyerin yoldan çıkar|Your career leaves the road','Uranüs, Tepe noktandan geçer|Uranus crosses your Midheaven'],
 '9-17':['Mesleğindeki eski kimliğin biter|Your old identity at work ends','Plüton, Tepe noktandan geçer|Pluto crosses your Midheaven']
};
// The same turn asks something else at another age.
export function turnKey(p,k,ang,age){
 if(k>15)return p+'-'+k;
 if(p===6)return (ang?'karsi-':'saturn-')+(ang?age<30?1:age<60?2:3:age<45?1:age<75?2:3);
 if(p===7)return ang?'uranus':'uranus-2';
 return {8:'neptun',9:'pluton',12:'kiron'}[p]||'dugum-'+(age<28?1:age<47?2:3);
}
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
const month=(s,en)=>new Intl.DateTimeFormat(en?'en-GB':'tr-TR',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(s.slice(0,10)+'T12:00:00Z'));
const days=(a,b)=>(Date.parse(b.slice(0,10))-Date.parse(a.slice(0,10)))/864e5;
// A child is not told about love or a career, nor someone of eighty about a promotion.
const fits=(p,k,age)=>age>=(k===17&&p!==5?25:p===5&&k===19||k<16&&p!==5?12:18)&&age<=(k>15&&k<20?70:90);
const near=150; // days before and after the exact dates in which a period is felt
export function periodRows(list,turning,birth,ageAt,c,{today='',from=0}={}){
 const {t,en}=c;
 const phase=g=>!today?1:days(g.at(-1),today)>near?0:days(today,g[0])>near?2:1;
 // Old enough by the end of the period and not too old at its start.
 const suits=(p,k,g)=>fits(p,k,Math.max(ageAt(g[0]),Math.min(ageAt(g.at(-1)),25)));
 const chips=groups=>groups.map(g=>{
  const a=ageAt(g[0]),z=ageAt(g.at(-1)),age=a===z?a:a+'–'+z,now=today&&phase(g)===1,gone=today&&!phase(g);
  return `<li${now?' class="now"':gone?' class="gone"':''}><strong>${t(age+' yaş','Age '+age)}</strong> ${[...new Set(g.map(d=>month(d,en)))].join(', ')}${now?` <b>${t('Şu an buradasın','You are here now')}</b>`:gone?` <b>${t('Geride kaldı','Behind you')}</b>`:''}</li>`;
 }).join('');
 // Turning points
 const blocks=new Map();
 for(const [p,k,ang] of new Map(turning.map(r=>[[r[1],r[2],r[4]].join(),[r[1],r[2],r[4]]])).values()){
  for(const g of grouped(turning.filter(r=>r[1]===p&&r[2]===k&&r[4]===ang).map(r=>r[0]),days)){
   if(from&&+g[0].slice(0,4)>from+30||!today&&+g.at(-1).slice(0,4)<from)continue;
   if(!suits(p,k,g))continue;
   const key=turnKey(p,k,ang,ageAt(g[0]));
   if(!blocks.has(key))blocks.set(key,{key,groups:[],place:k<13&&!['karsi-1','karsi-3','saturn-3','uranus-2'].includes(key)?places[{6:'saturn',7:'uranus',8:'neptun',9:'pluton',12:'kiron',10:'dugum'}[p]][houseAt(birth.x[k]+ang,birth.c)]:''});
   blocks.get(key).groups.push(g);
  }
 }
 const text=b=>{
  const [title,cap,body]=turns[b.key]||[...crossing[b.key],ages[b.key]];
  return {title:say(title,en),html:`<small class="turn">${say(cap,en)}</small><ul class="when">${chips(b.groups)}</ul><p>${say(body,en)}</p>${b.place?`<p class="own">${say(b.place,en)}</p>`:''}`};
 };
 const ahead=[],past=[];
 for(const b of blocks.values()){
  const next=b.groups.find(g=>phase(g));
  b.at=(next||b.groups.at(-1))[0];
  (next?ahead:past).push(b);
 }
 for(const v of [ahead,past])v.sort((a,b)=>a.at<b.at?-1:1);
 const fold=b=>{const {title,html}=text(b),live=b.groups.filter(g=>phase(g)),ages=(live.length?live:b.groups).map(g=>ageAt(g[0])).join(', ');return `<details><summary><b>${t(ages+' yaş','Age '+ages)}</b> · ${title}</summary>${html}</details>`};
 // A turn just lived through comes first, because the reader recognises it.
 const last=past.at(-1),recent=last&&!ahead.some(b=>b.groups.some(g=>phase(g)===1))&&days(last.groups.at(-1).at(-1),today)<=365.25*6?[past.pop()]:[];
 const open=[...recent,...ahead.slice(0,3)].map(b=>{const {title,html}=text(b);return `<section class="period"><h4>${title}</h4>${html}</section>`}).join('');
 const more=(title,v)=>v.length?`<details class="more"><summary>${title}</summary><div class="folds">${v.map(fold).join('')}</div></details>`:'';
 const timeline=`<h3 class="band">${t('Hayatının kırılma noktaları','The turning points of your life')}</h3>`+
  (open||`<p>${t('Büyük dönüm noktalarını geride bıraktın. Aşağıda hepsini bir arada görürsün.','The great turning points are behind you. Below you see them all together.')}</p>`)+
  more(t('Sonraki kırılmaların','Your later turning points')+` (${ahead.length-3})`,ahead.slice(3))+
  more(t('Geride bıraktığın kırılmalar','The turning points behind you')+` (${past.length})`,past);
 // Open doors
 const told=new Set();
 const door=house=>{const h=birth.h[house<0?3:owner(birth.c[house])];if(told.has(h))return '';told.add(h);return ' '+say(doors[h-1],en)};
 const windows=opening.map(([k,title,house])=>{
  const groups=grouped(list.filter(([,p,q])=>p===5&&q===k).map(r=>r[0]),days).filter(g=>phase(g)&&(today||+g.at(-1).slice(0,4)>=from)&&suits(5,k,g));
  return groups.length?`<section class="period" data-key="${k}"><h4>${say(title,en)}</h4><ul class="when">${chips(groups)}</ul><p>${say(ages['5-'+k],en)}${house==null?'':door(house)}</p></section>`:'';
 }).join('');
 return {timeline,windows:windows&&`<h3 class="band">${t('Kapıların açıldığı yaşlar','The ages when doors open')}</h3>`+windows};
}
