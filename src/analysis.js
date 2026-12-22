import {aspectReading,theme} from './aspect-readings.js';
import {signReading,roleReading} from './sign-readings.js';
import {houseReading} from './houses.js';
import {topics} from './connections.js';
import {overview} from './overview.js';
import {placementNote} from './placements.js';
import {yearReading} from './years.js';
import {pointReading,moonPhase,balance,shapeReading} from './points.js';
import {owner,sign,structure,cityOf} from './evidence.js';
const $=id=>document.getElementById(id);
const paragraph=text=>`<p>${text}</p>`;
const capital=(s,en)=>s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1);
export const OPEN_ASPECTS=6;
// One planet or point: its sign first, then the part of life where it stands.
export function placement(b,p,c){
 const {en,areas}=c,h=b.h[p],s=sign(b.x[p]);
 if(p>=10)return paragraph(pointReading(p,s,h,c));
 const text=signReading(p,s,en);
 return (text?paragraph(text):'')+`<h4>${capital(areas[h-1],en)}</h4>`+paragraph(placementNote(p,h,en));
}
export function aspectNote([a,p,k],c){
 return `<section class="portrait" data-pair="${a}-${p}"><h3>${theme(a,p,c.en)}</h3><small>${c.name[a]} – ${c.name[p]} · ${c.kinds[k]}</small>${paragraph(aspectReading(a,p,k,c.en))}</section>`;
}
// The chart of one birthday, read through four of its bodies.
export function annual(ch,c){
 const {t,areas,en}=c,area=p=>capital(areas[ch.h[p]-1],en);
 const parts=[[0,t('Yılın ana konusu','The main subject of the year')],[1,t('Duyguların','Your feelings')],[5,t('Kapıların açıldığı yer','Where doors open')],[6,t('Emek isteyen yer','Where effort is needed')]];
 return {title:area(0),opening:area(5),html:parts.map(([p,head])=>`<section class="portrait"><h3>${head}</h3><small>${area(p)}</small>${paragraph(yearReading(p,ch.h[p],en))}</section>`).join('')};
}
const figures={'0/0/0':'Üçlü kavuşum|Triple conjunction','90/90/180':'T-kare|T-square','60/60/120':'Küçük üçgen|Minor triangle','120/120/120':'Büyük üçgen|Grand trine','0/60/60':'Kavuşum ve iki altmışlık|Conjunction and two sextiles'};
// Several figures of one kind share a reading and list their planets together.
function shapes(main,c){
 const found={};
 for(let a=0;a<8;a++)for(let m=a+1;m<9;m++)for(let p=m+1;p<10;p++){
  const edges=[[a,m],[a,p],[m,p]].map(([x,y])=>main.find(r=>r[0]===x&&r[1]===y));
  if(edges.some(r=>!r))continue;
  const pattern=edges.map(r=>r[2]).sort((x,y)=>x-y).join('/');
  if(figures[pattern])(found[pattern]??=[]).push([a,m,p].map(i=>c.name[i]).join(', '));
 }
 return Object.entries(found).map(([pattern,sets])=>`<section class="portrait"><h3>${figures[pattern].split('|')[+c.en]}</h3><small>${sets.join(' · ')}</small>${paragraph(shapeReading(pattern,c.en))}</section>`).join('');
}
export function readChart({natal},profile,c){
 const {t,en,name,zodiac,kinds,dm,degree,num,areas,house}=c;
 const b=natal[1],{groups,main,chains,paths}=structure(b);
 $('overview').innerHTML=overview(b,c);
 const heading=i=>`${name[i]} · ${zodiac[sign(b.x[i])]}`;
 const portrait=i=>`<section class="portrait" id="p${i}"><h3>${heading(i)}</h3><small>${roleReading(i,en)}</small>${placement(b,i,c)}</section>`;
 const phase=moonPhase(b.x[1]-b.x[0],c);
 $('signature').innerHTML=[0,1,16].map(portrait).join('')+
  `<section class="portrait"><h3>${phase.name}</h3><small>${t('Doğduğun gün Ay nasıldı?','What was the Moon like on the day you were born?')}</small>${paragraph(phase.text)}</section>`+
  `<section class="portrait"><h3>${t('Yaradılışın','Your temperament')}</h3><small>${t('Ateş, toprak, hava ve su sende nasıl dağılıyor?','How are fire, earth, air and water shared out in you?')}</small>${balance(b.x.slice(0,10),en).map(paragraph).join('')}</section>`;
 $('life').innerHTML=topics(b,paths,c).map(({id,title,text})=>`<section class="portrait" id="${id}"><h3>${title}</h3>${text.map(paragraph).join('')}</section>`).join('');
 $('allplanets').innerHTML=[2,3,4,5,6,7,8,9].map(portrait).join('');
 $('houses').innerHTML=groups.map((g,i)=>`<details${i?'':' open'}><summary><b>${capital(areas[i],en)}</b><small>${house(i+1)}</small></summary>${paragraph(houseReading(i,sign(b.c[i]),en))}${g.length?`<p class="inside">${t('Bu evdeki gezegenlerin','Your planets in this house')} · ${g.map(p=>`<a href="#p${p}">${name[p]}</a>`).join(', ')}</p>`:''}</details>`).join('');
 const rest=main.slice(OPEN_ASPECTS).map(r=>aspectNote(r,c)).join('');
 $('aspectNotes').innerHTML=main.slice(0,OPEN_ASPECTS).map(r=>aspectNote(r,c)).join('')+(rest?`<details class="more"><summary>${t(`Diğer ${main.length-OPEN_ASPECTS} açının yorumu`,`Readings of ${main.length-OPEN_ASPECTS} more aspects`)}</summary>${rest}</details>`:'');
 $('shapeNotes').innerHTML=shapes(main,c);
 $('extra').innerHTML=[10,11,12,13,14,15].map((i,n)=>`<details${n?'':' open'}><summary><b>${roleReading(i,en)}</b><small>${name[i]}</small></summary>${placement(b,i,c)}</details>`).join('');
 $('yearIntro').textContent=t('Her doğum gününde yeni bir yıl başlar ve o günün gökyüzü önündeki on iki ayın konusunu gösterir. Bir yıl seç ve o yaşında seni neyin beklediğini oku.','A new year begins on each birthday, and the sky of that day shows the subject of the twelve months ahead. Choose a year and read what awaits you at that age.')+' '+t('Haritanın çıkarıldığı şehir: ','The charts are cast for this city: ')+cityOf(profile.base,en)+'.';
 $('period').textContent=t('Hayat düz bir çizgide ilerlemez. Bazı yaşlarda işin, ilişkin ve kendine bakışın kökten değişir; bazı yaşlarda ise kapılar kolayca açılır. Burada ikisinin de tarihini görürsün. Her dönem ilk tarihten birkaç ay önce kendini belli eder, son tarihten birkaç ay sonra yerine oturur.','Life does not run in a straight line. At certain ages your work, your relationships and your view of yourself change at the root; at others, doors open easily. Here you see the dates of both. Each period announces itself a few months before the first date and settles a few months after the last.');
 $('citiesInfo').textContent=t('Her şehir senin başka bir yanını ortaya çıkarır. Önce ne aradığını seç, sonra sana en uygun şehirleri incele.','Every city brings out a different side of you. First choose what you are looking for, then explore the cities that suit you best.');
 // Everything numerical lives in one closed section.
 const table=(head,rows)=>`<h3>${head}</h3><div class="values">${rows.map(([a,v])=>`<div><b>${a}</b>${v}</div>`).join('')}</div>`;
 const angle=([a,p,k,e,m])=>`<div class="angle"><b>${name[a]} – ${name[p]}</b><span>${kinds[k]} ${k}°</span><span>${dm(e)}</span><small>${m>0?t('Yaklaşan','Applying'):m<0?t('Ayrılan','Separating'):t('Sabit nokta','Fixed point')}</small></div>`;
 const count=(labels,n)=>labels.map((v,i)=>v+' '+b.x.slice(0,10).filter(x=>sign(x)%n===i).length).join(' · ');
 const moved=natal.map(ch=>name.slice(0,10).flatMap((n,i)=>ch.h[i]===b.h[i]?[]:[n+' '+b.h[i]+' → '+ch.h[i]]));
 const unsure=[...new Set(moved.flat().map(x=>x.split(' ')[0]))];
 const turned=natal.some(ch=>[16,17].some(p=>sign(ch.x[p])!==sign(b.x[p])));
 const whole=b.h.slice(0,10).flatMap((v,i)=>v===b.w[i]?[]:[name[i]+' '+v+' → '+b.w[i]]);
 $('calculation').innerHTML=
  `<h3>${t('Doğum saatin ne kadar önemli?','How much does your birth time matter?')}</h3><p>${turned?t('Doğum saatinde on dakikalık bir fark, yükselen burcunu ya da meslek burcunu değiştiriyor. Bu yüzden nüfus kaydındaki saati kontrol et.','A ten-minute difference changes your rising sign or your career sign. Check the time on your birth record.'):unsure.length?t(`Doğum saatindeki on dakikalık bir fark şu gezegenlerin evini değiştiriyor: ${unsure.join(', ')}. Saatinden emin değilsen bu gezegenlerin ev yorumunu buna göre oku.`,`A ten-minute difference in birth time changes the house of ${unsure.join(', ')}. If you are unsure of the time, keep this in mind when you read those house notes.`):t('Doğum saatinde on dakikalık bir fark yorumunu değiştirmiyor. Bütün gezegenlerin aynı evde kalıyor.','A ten-minute difference in birth time does not change your reading. All your planets stay in the same house.')}</p>`+
  `<div class="values">${natal.map((ch,i)=>`<div><b>${ch.date.slice(11)}</b>ASC ${degree(ch.x[16])} · MC ${degree(ch.x[17])}${moved[i].length?'<br>'+moved[i].join(' · '):''}</div>`).join('')}</div>`+
  table(t('Konumlar','Positions'),b.x.map((x,i)=>[name[i],degree(x)+(b.v[i]<0?' ℞':'')+' · '+house(b.h[i])]))+
  table(t('Ev başlangıçları','House cusps'),b.c.map((x,i)=>[house(i+1),degree(x)+' → '+name[owner(x)]+' → '+house(paths[i]+1)]))+
  `<h3>${t('Açılar','Aspects')}</h3><div id="angleRows">${b.aspects.map(angle).join('')}</div>`+
  table(t('Dağılım ve yöneticiler','Distribution and rulers'),[
   [t('Element','Element'),count(t(['Ateş','Toprak','Hava','Su'],['Fire','Earth','Air','Water']),4)],
   [t('Nitelik','Modality'),count(t(['Öncü','Sabit','Değişken'],['Cardinal','Fixed','Mutable']),3)],
   [t('Ay’ın aydınlığı','Illumination of the Moon'),num(b.light*100)+'% · '+num((b.x[1]-b.x[0]+360)%360)+'°'],
   [t('Tam burç evleri','Whole sign houses'),whole.join(' · ')||t('Değişiklik yok','No change')],
   [t('Yönetici zinciri','Rulership chain'),chains[0].map(i=>name[i]).join(' → ')]
  ]);
 $('coordinates').textContent=profile.home.lat+'°, '+profile.home.lon+'° · '+profile.home.zone+' · UTC'+profile.offset+' · '+profile.utc+' UTC · '+(b.fallback?'Porphyry':'Placidus');
}
