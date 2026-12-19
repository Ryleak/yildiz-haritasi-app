import {aspectReading} from './aspect-readings.js';
import {roleReading} from './sign-readings.js';
import {pointMeaning} from './points.js';
import {aspectExample} from './aspect-examples.js';
// No biographical input enters these functions.
export const ruler=[4,3,2,1,0,2,3,4,5,6,6,5];
export const sign=x=>Math.floor(((x%360)+360)%360/30);
export const owner=x=>ruler[sign(x)];
export function structure(b){
 const paths=b.c.map(x=>b.h[owner(x)]-1);
 const loops=paths.flatMap((j,i)=>j>i&&paths[j]===i?[[i,j]]:[]);
 const groups=b.c.map((_,h)=>b.h.slice(0,10).flatMap((n,p)=>n===h+1?[p]:[]));
 const main=b.aspects.filter(([,p])=>p<10).sort((a,b)=>a[3]-b[3]);
 const chains=b.x.slice(0,10).map((_,p)=>{
  const chain=[];
  while(!chain.includes(p)){chain.push(p);p=owner(b.x[p])}
  return [...chain,p];
 });
 return {paths,loops,groups,main,chains};
}
export function terms(en){
 const t=(tr,eng)=>en?eng:tr;
 const names=t('Güneş|Ay|Merkür|Venüs|Mars|Jüpiter|Satürn|Uranüs|Neptün|Plüton|Kuzey Ay düğümü|Güney Ay düğümü|Kiron|Lilith|Şans noktası|Vertex|Yükselen|Tepe noktası|Alçalan|9. ev|Dip noktası','Sun|Moon|Mercury|Venus|Mars|Jupiter|Saturn|Uranus|Neptune|Pluto|North Node|South Node|Chiron|Lilith|Part of Fortune|Vertex|Ascendant|Midheaven|Descendant|House 9|Lower meridian').split('|');
 const zodiac=t('Koç Boğa İkizler Yengeç Aslan Başak Terazi Akrep Yay Oğlak Kova Balık','Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces').split(' ');
 const kinds=en?{0:'Conjunction',60:'Sextile',90:'Square',120:'Trine',180:'Opposition'}:{0:'Kavuşum',60:'Altmışlık',90:'Kare',120:'Üçgen',180:'Karşıtlık'};
 const areas=t('kimlik ve ilk izlenim|para ve öz değer|konuşma ve öğrenme|ev ve aile|aşk, keyif ve yaratıcılık|günlük iş ve düzen|eş ve ortaklık|ortak para ve derin güven|yurt dışı ve yükseköğrenim|meslek ve hedefler|arkadaşlar ve gelecek planları|iç dünya ve yalnızlık','identity and first impressions|money and self-worth|speech and learning|home and family|love, joy and creativity|daily work and routine|marriage and partnership|shared money and deep trust|study and life abroad|career and goals|friends and future plans|inner life and solitude').split('|');
 const house=h=>en?'House '+h:h+'. ev';
 const dm=x=>{const m=Math.round(x*60);return Math.floor(m/60)+'°'+String(m%60).padStart(2,'0')+'′'};
 const degree=x=>{const m=Math.round(((x%360+360)%360)*60)%21600;return zodiac[Math.floor(m/1800)]+' '+dm(m%1800/60)};
 const num=x=>x.toFixed(2).replace('.',en?'.':',');
 return {name:names,zodiac,kinds,areas,house,dm,degree,num,t,en};
}
const pairThemes=[
'irade ve duygusal ihtiyaç|self-direction and emotional needs',
'kimlik ve düşüncenin ifadesi|identity and the expression of ideas',
'kendini ifade etme ve değerler|self-expression and values',
'irade ve eylem|intention and action',
'özgüven ve büyüme|confidence and growth',
'kendini ortaya koyma ve sorumluluk|self-expression and responsibility',
'bireysellik ve bağımsızlık|individuality and independence',
'benlik algısı ve idealler|self-image and ideals',
'irade ve güç|will and power',
'duygu ve dil|emotion and language',
'duygusal güven ve yakınlık|emotional security and affection',
'duygusal tepki ve harekete geçme|emotional response and action',
'güven duygusu ve iyimserlik|security and optimism',
'duygusal ihtiyaçlar ve sınırlar|emotional needs and boundaries',
'aidiyet ve özgürlük|belonging and freedom',
'duyarlılık ve imgelem|sensitivity and imagination',
'bağlanma ve duygusal yoğunluk|attachment and emotional intensity',
'iletişim ve estetik değerlendirme|communication and aesthetic judgment',
'düşünme ve eyleme geçme|reasoning and action',
'ayrıntılı bilgi ve geniş bakış|detailed knowledge and a wider perspective',
'düşünce ve zihinsel disiplin|thought and mental discipline',
'akıl yürütme ve özgün fikirler|reasoning and original ideas',
'kavramsal düşünme ve imgelem|conceptual thinking and imagination',
'sorgulama ve derin odaklanma|inquiry and sustained concentration',
'çekim ve girişim|attraction and initiative',
'değerler ve beklentilerin genişlemesi|values and expanding expectations',
'yakınlık ve bağlılık|affection and commitment',
'bağ kurma ve bağımsızlık|connection and independence',
'sevgi ve idealleştirme|affection and idealisation',
'çekim ve güç ilişkileri|attraction and power dynamics',
'eylem ve hedeflerin kapsamı|action and the scale of goals',
'itki ve sınırlama|impulse and restraint',
'eylem ve özgürleşme|action and independence',
'çaba ve ideal|effort and ideals',
'iradi eylem ve güç|deliberate action and power',
'genişleme ve sınır koyma|expansion and limits',
'dünya görüşü ve yenilik|worldview and innovation',
'inanç ve ideal|belief and ideals',
'inanç ve etki gücü|conviction and influence',
'süreklilik ve yenilik|continuity and change',
'somut sınırlar ve idealler|practical limits and ideals',
'yapı ve güç|structure and power',
'toplumsal yenilik ve ortak idealler|social change and collective ideals',
'özgürleşme ve güç dengeleri|liberation and shifts in power',
'ortak idealler ve uzun vadeli dönüşüm|collective ideals and long-term transformation'
];
export function theme(a,b,en){
 if(a>b)return theme(b,a,en);
 return pairThemes[a*(19-a)/2+b-a-1].split('|')[Number(en)];
}
export const tech=(html,t)=>`<details class="tech"><summary>${t('Hesap ayrıntısı','Calculation details')}</summary>${html}</details>`;
export function aspectReport(b,row,c,compact=false){
 const {name,kinds,t,dm,house,areas,en}=c;
 const [a,p,k,e]=row;
 const gap=Math.abs(((b.x[a]-b.x[p]+540)%360)-180);
 const near=t('Açısal uzaklık','Angular separation')+' '+dm(gap)+' · '+t('sapma','orb')+' '+dm(e);
 const title=name[a]+' – '+name[p]+' · '+kinds[k]+' '+k+'°';
 const heading=name[a]+' – '+name[p]+' · '+kinds[k];
 if(p>=10){
  const detail=p===16||p===17?t('Bu bağlantı doğum saatine çok duyarlıdır.','This contact is very sensitive to birth time.'):t('Yardımcı noktalar için uygulanan tolerans 3° ile sınırlıdır.','The orb for additional points is limited to 3°.');
  const easy=k===60||k===120,body=(en&&a<2?'the ':'')+name[a],spot=(en?'the ':'')+name[p];
  const meaning=k===0?t(`${name[a]} bu noktayla birleşiyor. Anlattığı konu, ${areas[b.h[a]-1]} alanında daha belirgin hissedilir.`,`With ${body} on ${spot}, its subject is felt more strongly in the area of ${areas[b.h[a]-1]}.`):
   easy?t(`${name[a]} bu noktayı destekliyor. ${areas[b.h[a]-1]} ile ${areas[b.h[p]-1]} birbirine kolayca yardım eder.`,`Support flows between ${body} and ${spot}. The areas of ${areas[b.h[a]-1]} and ${areas[b.h[p]-1]} help each other.`):
   t(`${name[a]} bu noktayı zorluyor. ${areas[b.h[a]-1]} ile ${areas[b.h[p]-1]} arasında denge kurmak çaba ister.`,`There is friction between ${body} and ${spot}. Balancing ${areas[b.h[a]-1]} with ${areas[b.h[p]-1]} takes effort.`);
  return `<div class="aspect-note"><p><b>${heading}</b><br><span class="symbol">${roleReading(a,en)} ${pointMeaning(p,en)} ${meaning[0].toLocaleUpperCase(en?'en':'tr')+meaning.slice(1)} ${k===0?t('İkisi üst üste geldiği için bu yanını saklaman zordur, insanlar da sende ilk bunu fark eder.','Because the two overlap, this side of you is hard to hide and others notice it early.'):easy?t('Bunu çoğu zaman çaba harcamadan yaparsın, bu yüzden bir yetenek olduğunu gözden kaçırabilirsin.','You mostly do this without effort, so you may overlook that it is a talent.'):t('Aynı gün ikisine birden yetmeye çalıştığında yorulursun. Önce hangisinin acil olduğunu seçmek seni rahatlatır.','Trying to satisfy both on the same day tires you. Choosing which one comes first brings relief.')}</span></p>${tech(near+'<br>'+detail,t)}</div>`;
 }
 const fa=b.h[a],fb=b.h[p];
 const pair=theme(a,p,en);
 const reading=aspectReading(a,p,k,en);
 const logic={
 0:t('Kavuşum iki işlevin aynı odakta birleşmesini anlatır.','A conjunction brings two functions together.'),
 60:t('Altmışlık, kullanıldıkça gelişen bir imkânı simgeler.','A sextile represents potential developed through use.'),
 90:t('Kare, aynı anda karşılanması zor iki talebi öne çıkarır.','A square highlights competing demands.'),
 120:t('Üçgen, iki işlev arasındaki doğal uyumu anlatır.','A trine describes a natural ease between two functions.'),
 180:t('Karşıtlık, aynı eksenin iki ucuna dikkat çeker.','An opposition draws attention to both ends of one axis.')
 }[k];
 const where=fa===fb?t(`Bunu en çok şu alanda yaşarsın: ${areas[fa-1]}.`,`This is felt most in the area of ${areas[fa-1]}.`):t(`Bunu en çok iki alan arasında yaşarsın: ${areas[fa-1]} ile ${areas[fb-1]}.`,`This is felt most between ${areas[fa-1]} and ${areas[fb-1]}.`);
 return `<div class="aspect-note" data-pair="${a}-${p}"><p><b class="cap">${pair}</b><small>${heading}</small><br><span class="symbol">${reading||logic} ${aspectExample(a,p,k,en)} ${where}${!compact&&reading?' '+logic:''}</span></p>${tech(title+'<br>'+near+'<br>'+house(fa)+' ↔ '+house(fb),t)}</div>`;
}
