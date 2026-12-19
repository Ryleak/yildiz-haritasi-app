import {pairNote} from './pair-notes.js';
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
 const names=t('Güneş|Ay|Merkür|Venüs|Mars|Jüpiter|Satürn|Uranüs|Neptün|Plüton|Kuzey Ay düğümü|Güney Ay düğümü|Kiron|Ortalama Ay apojesi|Şans noktası|Vertex|Yükselen|Tepe noktası|Alçalan|9. ev|Dip noktası','Sun|Moon|Mercury|Venus|Mars|Jupiter|Saturn|Uranus|Neptune|Pluto|North Node|South Node|Chiron|Mean lunar apogee|Part of Fortune|Vertex|Ascendant|Midheaven|Descendant|House 9|Lower meridian').split('|');
 const zodiac=t('Koç Boğa İkizler Yengeç Aslan Başak Terazi Akrep Yay Oğlak Kova Balık','Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces').split(' ');
 const kinds=en?{0:'Conjunction',60:'Sextile',90:'Square',120:'Trine',180:'Opposition'}:{0:'Kavuşum',60:'Altmışlık',90:'Kare',120:'Üçgen',180:'Karşıtlık'};
 const areas=t('kimlik ve dışa vurum|kişisel kaynaklar|iletişim ve temel öğrenim|ev ve kökler|yaratıcılık ve oyun|günlük emek ve hizmet|bire bir ilişkiler|paylaşılan kaynaklar|yüksek öğrenim ve dünya görüşü|mesleki rol|gruplar ve ortak amaçlar|geri çekilme ve iç yaşam','identity and presentation|personal resources|communication and early learning|home and roots|creativity and play|daily work and service|one-to-one relationships|shared resources|higher education and worldview|public and professional roles|groups and common aims|withdrawal and private life').split('|');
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
export function aspectReport(b,row,c,compact=false){
 const {name,kinds,t,dm,house,areas,en}=c;
 const [a,p,k,e]=row;
 const gap=Math.abs(((b.x[a]-b.x[p]+540)%360)-180);
 const near=t('Açısal uzaklık','Angular separation')+' '+dm(gap)+' · '+t('sapma','orb')+' '+dm(e);
 const title=name[a]+' – '+name[p]+' · '+kinds[k]+' '+k+'°';
 if(p>=10){
  const detail=p===16||p===17?t('Eksen derecesi doğum saatine ve koordinatlara bağlıdır.','The angle depends on birth time and coordinates.'):t('Yardımcı noktalar için uygulanan tolerans 3° ile sınırlıdır.','The orb for additional points is limited to 3°.');
  return `<p><b>${title}</b><br>${near}<br><small>${detail}</small></p>`;
 }
 const fa=b.h[a],fb=b.h[p];
 const pair=theme(a,p,en);
 const label=({0:t('Birleşen temalar','Combined themes'),60:t('Birbirini destekleyen temalar','Complementary themes'),90:t('Gerilim ekseni','Tension'),120:t('Uyumlu akış','Ease of interaction'),180:t('Karşılıklı kutuplar','Polarity')})[k];
 const logic={
 0:t('Kavuşumda iki işlev aynı odakta okunur. Birini ötekinden bağımsız değerlendirmek bu bağlantıyı gözden kaçırır.','A conjunction places both functions at a common focus. Reading each separately would miss the overlap.'),
 60:t('Altmışlık, iki işlevin birbirini hangi koşullarda destekleyebileceği üzerinde durur.','The sextile concerns the conditions under which one function can support the other.'),
 90:t('Kare, iki talep aynı anda öne çıktığında aralarındaki gerilimi vurgular.','The square draws attention to competing demands when both themes are active.'),
 120:t('Üçgen, iki işlev arasında görece az sürtüşmeyle kurulan bağı simgeler.','The trine represents a connection with relatively little friction between the two functions.'),
 180:t('Karşıtlık, bir eksenin iki ucunu birlikte ele alır. Yorumda her iki talebin de yeri vardır.','An opposition reads the two functions as opposite ends of one axis. Both demands enter the interpretation.')
 }[k];
 const where=fa===fb?t('İki gösterge aynı alanda toplanıyor','Both placements fall in the same area')+' · '+house(fa)+' ('+areas[fa-1]+').':house(fa)+' ('+areas[fa-1]+') ↔ '+house(fb)+' ('+areas[fb-1]+').';
 return `<p data-pair="${a}-${p}"><b>${title}</b><br><small>${near}</small><span class="symbol"><br>${label} · ${pair}. ${pairNote(a,p,en)} ${compact?'':logic} <br>${where} ${a>=7?t('İki dış gezegenin bu açısı çok sayıda doğum haritasında ortaktır.','This slow-moving pair is shared by many birth charts.'):''}</span></p>`;
}
