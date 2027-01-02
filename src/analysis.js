import {aspectReading,theme} from './aspect-readings.js';
import {signReading,roleReading} from './sign-readings.js';
import {topics} from './connections.js';
import {overview} from './overview.js';
import {placementNote} from './placements.js';
import {depth} from './depth.js';
import {shadows} from './shadow.js';
import {houseName,houseReading} from './houses.js';
import {pointReading} from './points.js';
import {once} from './once.js';
import {owner,sign,structure,cityOf} from './evidence.js';
const $=id=>document.getElementById(id);
const paragraph=text=>`<p>${text}</p>`;
export const OPEN_ASPECTS=3,MAX_ASPECTS=5;
// One planet or point through its sign. The Sun, the Moon and the Ascendant go deeper, each layer under its own heading.
// The Sun and the Moon tell their houses here, the other planets in the houses.
export function placement(b,p,c,say){
 const {t,en,name}=c,h=b.h[p],s=sign(b.x[p]),layers=()=>depth(p,s,en).map(([head,text])=>`<h4>${head}</h4>`+paragraph(text)).join('');
 if(p>=10)return paragraph(say(pointReading(p,s,{en:false}),pointReading(p,s,{en:true}),en))+(p===16?layers():'');
 const text=paragraph(say(signReading(p,s,false),signReading(p,s,true),en));
 return p>1?text:text+layers()+`<h4>${t(`${name[p]} ${h}. evde`,`${name[p]} in house ${h}`)}: ${houseName(h,en)}</h4>`+paragraph(placementNote(p,h,en));
}
export function aspectNote([a,p,k],c,say){
 return `<section class="portrait" data-pair="${a}-${p}"><h3>${theme(a,p,c.en)}</h3><small>${c.name[a]} – ${c.name[p]} · ${c.kinds[k]}</small>${paragraph(say(aspectReading(a,p,k,false),aspectReading(a,p,k,true),c.en))}</section>`;
}
// The twelve houses stand open. A reader who has finished one can close it.
export function houseRows(b,paths,c){
 const {t}=c,list=Array.from({length:12},(_,i)=>houseReading(b,paths,i+1,c));
 return `<div class="folds">${list.map(x=>`<details id="ev${x.h}" open><summary><b>${t(`${x.h}. ev`,`House ${x.h}`)}</b> · ${x.title}<small>${[x.sign,...x.planets.map(p=>p.head)].join(' · ')}</small></summary><small>${t(`Yöneticisi ${x.ruler}, ${paths[x.h-1]+1}. evde`,`Its ruler ${x.ruler} stands in house ${paths[x.h-1]+1}`)}</small>${x.text?paragraph(x.text):''}${x.planets.map(p=>`<h4>${p.head}</h4>`+(p.link?`<p><a href="#p${p.p}">${t('Bu evi Kişiliğin bölümünde anlattım','This house is told under Your character')} ↑</a></p>`:paragraph(p.text))).join('')}</details>`).join('')}</div>`;
}
export function readChart({natal},profile,c){
 const {t,en,name,zodiac,kinds,dm,degree,num,house}=c;
 const b=natal[1],{main,chains,paths}=structure(b);
 const say=once();
 $('overview').innerHTML=overview(b,c,say);
 const heading=i=>`${name[i]} · ${zodiac[sign(b.x[i])]}`;
 const portrait=i=>`<section class="portrait" id="p${i}"><h3>${heading(i)}</h3><small>${roleReading(i,en)}</small>${placement(b,i,c,say)}</section>`;
 $('signature').innerHTML=[0,1,16].map(portrait).join('');
 $('shadow').innerHTML=shadows(b,en).map(({p,head,text})=>`<section class="portrait" id="g${p}"><h3>${head}</h3><small>${heading(p)}</small>${paragraph(text)}</section>`).join('');
 $('life').innerHTML=topics(b,paths,c,say).map(({id,title,text})=>`<section class="portrait" id="${id}"><h3>${title}</h3>${text.map(paragraph).join('')}</section>`).join('');
 // Only the personal planets and Saturn appear here; outer generational planets belong in life periods.
 $('allplanets').innerHTML=[2,3,4,6].map(portrait).join('');
 $('houses').innerHTML=houseRows(b,paths,c);
 // Only the tightest aspects involving a personal planet (Sun to Mars), capped to avoid repetition.
 const personal=main.filter(([a])=>a<5).slice(0,MAX_ASPECTS);
 const notes=personal.map(r=>aspectNote(r,c,say)),rest=notes.slice(OPEN_ASPECTS).join('');
 $('aspectNotes').innerHTML=notes.slice(0,OPEN_ASPECTS).join('')+(rest?`<details class="more"><summary>${t(`Diğer ${personal.length-OPEN_ASPECTS} açının yorumu`,`Readings of ${personal.length-OPEN_ASPECTS} more aspects`)}</summary>${rest}</details>`:'')||`<p>${t('Kişisel gezegenlerin arasında keskin bir açı yok; her bir yönün kendi başına çalışır.','There are no tight aspects among your personal planets; each side of you works on its own.')}</p>`;
 $('yearIntro').textContent=t('Yılın 1 Ocak’ta değil, doğum gününde başlar. Her yılın önce ana konusunu, sonra haritana denk gelen kırılmaları gün gün okursun. Kırılma yılları listede işaretlidir.','Your year begins on your birthday, not on 1 January. For each year you read its main subject first and then the breaks that fall on your chart, by exact date. Years with a turning point are marked in the list.')+' '+t('Haritanın çıkarıldığı şehir: ','The charts are cast for this city: ')+cityOf(profile.base,en)+'.';
 $('period').textContent=t('Doğum saatine bağlı olarak bazı yaşlarda işin, ilişkin ve kendine bakışın kökten değişir. Burada yalnızca senin haritandan çıkan kırılmaları ve kapıların açıldığı yaşları görürsün. Her dönem ilk tarihten birkaç ay önce kendini belli eder, son tarihten birkaç ay sonra yerine oturur.','At certain ages shaped by your birth time, your work, your relationships and your view of yourself change at the root. Here you see only the turning points and open doors drawn from your own chart. Each period announces itself a few months before the first date and settles a few months after the last.');
 $('citiesInfo').textContent=t('Her şehir senin başka bir yanını ortaya çıkarır. Seçtiğin konuda sana en uygun şehirler ilk sırada durur.','Every city brings out a different side of you. The cities that suit you best in the chosen topic come first.');
 // Everything numerical lives in one closed section.
 const table=(head,rows)=>`<h3>${head}</h3><div class="values">${rows.map(([a,v])=>`<div><b>${a}</b>${v}</div>`).join('')}</div>`;
 const angle=([a,p,k,e,m])=>`<div class="angle"><b>${name[a]} – ${name[p]}</b><span>${kinds[k]} ${k}°</span><span>${dm(e)}</span><small>${m>0?t('Yaklaşan','Applying'):m<0?t('Ayrılan','Separating'):t('Sabit nokta','Fixed point')}</small></div>`;
 const count=(labels,n)=>labels.map((v,i)=>v+' '+b.x.slice(0,10).filter(x=>sign(x)%n===i).length).join(' · ');
 const moved=natal.map(ch=>name.slice(0,10).flatMap((n,i)=>ch.h[i]===b.h[i]?[]:[n+' '+b.h[i]+' → '+ch.h[i]]));
 const unsure=[...new Set(moved.flat().map(x=>x.split(' ')[0]))];
 const turned=natal.some(ch=>[16,17].some(p=>sign(ch.x[p])!==sign(b.x[p])));
 const whole=b.h.slice(0,10).flatMap((v,i)=>v===b.w[i]?[]:[name[i]+' '+v+' → '+b.w[i]]);
 $('calculation').innerHTML=
  `<h3>${t('Doğum saatinin etkisi','How much your birth time matters')}</h3><p>${turned?t('Doğum saatinde on dakikalık bir fark, yükselen burcunu ya da meslek burcunu değiştiriyor. Bu iki burcun yorumu, saatin doğruluğu kadar kesindir.','A ten-minute difference changes your rising sign or your career sign. The readings of these two signs are as exact as the time itself.'):unsure.length?t(`Doğum saatindeki on dakikalık bir fark şu gezegenlerin evini değiştiriyor: ${unsure.join(', ')}. Bu gezegenlerin ev yorumu, saatin doğruluğu kadar kesindir.`,`A ten-minute difference in birth time changes the house of ${unsure.join(', ')}. Their house readings are as exact as the time itself.`):t('Doğum saatinde on dakikalık bir fark yorumunu değiştirmiyor. Bütün gezegenlerin aynı evde kalıyor.','A ten-minute difference in birth time does not change your reading. All your planets stay in the same house.')}</p>`+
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
