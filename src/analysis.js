import {aspectReading,theme} from './aspect-readings.js';
import {signReading,roleReading} from './sign-readings.js';
import {topics} from './connections.js';
import {overview} from './overview.js';
import {natalSignatureHtml} from './master-astro.js';
import {placementNote} from './placements.js';
import {pointReading} from './points.js';
import {owner,sign,structure,cityOf} from './evidence.js';
const $=id=>document.getElementById(id);
const paragraph=text=>`<p>${text}</p>`;
const capital=(s,en)=>s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1);
export const OPEN_ASPECTS=3,MAX_ASPECTS=5;
// One planet or point: its sign first, then the part of life where it stands.
export function placement(b,p,c){
 const {en,areas}=c,h=b.h[p],s=sign(b.x[p]);
 if(p>=10)return paragraph(pointReading(p,s,c));
 const text=signReading(p,s,en);
 return (text?paragraph(text):'')+`<h4>${capital(areas[h-1],en)}</h4>`+paragraph(placementNote(p,h,en));
}
export function aspectNote([a,p,k],c){
 return `<section class="portrait" data-pair="${a}-${p}"><h3>${theme(a,p,c.en)}</h3><small>${c.name[a]} – ${c.name[p]} · ${c.kinds[k]}</small>${paragraph(aspectReading(a,p,k,c.en))}</section>`;
}
export function readChart({natal},profile,c){
 const {t,en,name,zodiac,kinds,dm,degree,num,house}=c;
 const b=natal[1],{main,chains,paths}=structure(b);
 $('overview').innerHTML=overview(b,c)+natalSignatureHtml(b,c);
 const heading=i=>`${name[i]} · ${zodiac[sign(b.x[i])]}`;
 const portrait=i=>`<section class="portrait" id="p${i}"><h3>${heading(i)}</h3><small>${roleReading(i,en)}</small>${placement(b,i,c)}</section>`;
 $('signature').innerHTML=[0,1,16].map(portrait).join('');
 $('life').innerHTML=topics(b,paths,c).map(({id,title,text})=>`<section class="portrait" id="${id}"><h3>${title}</h3>${text.map(paragraph).join('')}</section>`).join('');
 // Keep core personality (Sun/Moon/Rising) and life domains (Love/Work/Money) open for a crisp one-sitting read;
 // fold raw planet-by-planet and aspect-by-aspect walls into clean 1-click drawers so there is zero scroll fatigue!
 $('allplanets').innerHTML=`<details class="more"><summary>${t('Merkür, Venüs, Mars ve Satürn yerleşimlerini tek tek oku (4 gezegen)','Read individual Mercury, Venus, Mars and Saturn placements (4 planets)')}</summary>${[2,3,4,6].map(portrait).join('')}</details>`;
 // Only the tightest aspects involving a personal planet (Sun to Mars), capped to avoid repetition.
 const personal=main.filter(([a])=>a<5).slice(0,MAX_ASPECTS);
 $('aspectNotes').innerHTML=personal.length
  ?`<details class="more"><summary>${t(`Haritandaki en keskin ${personal.length} kişisel açıyı incele`,`Explore your ${personal.length} tightest personal aspects`)}</summary>${personal.map(r=>aspectNote(r,c)).join('')}</details>`
  :`<p>${t('Kişisel gezegenlerin arasında keskin bir açı yok; her bir yönün kendi başına çalışır.','There are no tight aspects among your personal planets; each side of you works on its own.')}</p>`;
 $('yearIntro').textContent=t('Yılın 1 Ocak’ta değil, doğum gününde başlar. Bir yıl seç: Önündeki yıllarda seni neyin beklediğini, yaşadığın yıllarda ise neyin iz bıraktığını okursun. Kırılma yılları listede işaretlidir.','Your year begins on your birthday, not on 1 January. Choose a year: for the years ahead you read what awaits you, and for the years you have lived, what left its mark. Years with a turning point are marked in the list.')+' '+t('Haritanın çıkarıldığı şehir: ','The charts are cast for this city: ')+cityOf(profile.base,en)+'.';
 $('period').textContent=t('Doğum saatine bağlı olarak bazı yaşlarda işin, ilişkin ve kendine bakışın kökten değişir. Burada yalnızca senin haritandan çıkan kırılmaları ve kapıların açıldığı yaşları görürsün. Her dönem ilk tarihten birkaç ay önce kendini belli eder, son tarihten birkaç ay sonra yerine oturur.','At certain ages shaped by your birth time, your work, your relationships and your view of yourself change at the root. Here you see only the turning points and open doors drawn from your own chart. Each period announces itself a few months before the first date and settles a few months after the last.');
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
