import {owner,sign,theme} from './evidence.js';
import {pairNote} from './pair-notes.js';
import {placementNote} from './placements.js';

// Choose only from the calculated aspects. Give an angle involving the
// traditional ascendant ruler priority, then either light, then a personal planet.
const focus=[
 ['kendini ortaya koyma','self-expression'],['duygusal güven','emotional security'],
 ['düşünme ve anlatma','thought and communication'],['değer verme ve yakınlık kurma','affection and values'],
 ['eyleme geçme','action'],['gelişme ve anlam arama','growth and the search for meaning'],
 ['sorumluluk ve sınır koyma','responsibility and limits']
];
const titleCase=(s,en)=>s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1);
const english=n=>n==='Sun'||n==='Moon'?'the '+n:n;
const ordinal=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'];
const turkish=['birinci','ikinci','üçüncü','dördüncü','beşinci','altıncı','yedinci','sekizinci','dokuzuncu','onuncu','on birinci','on ikinci'];
const linkWords={
 0:['Bir kavuşumda bu iki tema iç içe geçer.','In a conjunction the two themes are closely intertwined.'],
 60:['Altmışlık, iki temanın birbirini destekleyebileceği koşulları öne çıkarır.','A sextile highlights the opportunity for one theme to support the other.'],
 90:['Kare, iki talebi aynı anda karşılamanın nerede zorlaşabileceğini anlatır.','A square highlights the difficulty of meeting both demands at once.'],
 120:['Üçgen, iki tema arasında daha rahat bir geçişi simgeler.','A trine suggests a relatively easy flow between these themes.'],
 180:['Karşıtlık, aynı konunun iki ucunu birlikte görmeyi gerektirir.','An opposition places two perspectives at opposite ends of a shared axis.']
};
const readings={
 '4-5-60':['Mars ile Jüpiter arasındaki altmışlık, bir hedefi büyüten hevesle onu gerçekleştirmek için gereken çabanın birbirini nasıl desteklediğini anlatır. Mars başlangıç için gereken hamleyi, Jüpiter ise o hamlenin açabileceği yeni yolları simgeler.','The sextile between Mars and Jupiter links the ambition to expand a goal with the effort required to pursue it. Mars represents the first move, Jupiter the possibilities that move opens up.'],
 '2-4-60':['Merkür ile Mars arasındaki altmışlık, bir fikrin uygulamaya nasıl geçtiğini anlatır. Merkür düşünceyi biçimlendirir, Mars ise o düşünceyi sınayacak ilk adımı temsil eder.','The sextile between Mercury and Mars traces the path from an idea to a practical test. Mercury gives the idea its shape, while Mars represents the first step towards acting on it.'],
 '2-9-0':['Merkür ile Plüton aynı doğrultuda buluştuğunda, bir açıklamanın ardındaki nedenlere duyulan ilgi öne çıkar. Bu kavuşumda vurgu, bir düşüncenin ne kadar derinlemesine incelendiğindedir.','Mercury and Pluto meet in a conjunction that draws attention to the reasoning behind an explanation. The emphasis is on how deeply an idea is examined.'],
 '0-6-120':['Güneş ile Satürn arasındaki üçgende bir amaca yönelmekle o amacı sürdürecek düzeni kurmak birbirini destekler. Satürn’ün zaman ve disiplin teması, Güneş’in temsil ettiği kişisel yönelime süreklilik katar.','The Sun–Saturn trine brings purpose and structure into harmony. The Sun represents a chosen direction, while Saturn gives that direction continuity through time and discipline.'],
 '0-6-90':['Güneş ile Satürn arasındaki kare, kişisel hedeflerle bu hedeflere ulaşmak için karşılanması gereken koşullar arasındaki gerilimi vurgular. Bir amaca yönelmek ile o amaç için yeterli olduğuna karar vermek ayrı aşamalardır.','The Sun–Saturn square highlights the tension between a personal aim and the conditions attached to it. Choosing a direction and judging oneself ready to pursue it are separate steps.'],
 '3-5-90':['Venüs ile Jüpiter arasındaki karede, bir bağın bugün sunduklarıyla o bağa yüklenen beklentiler farklı ölçülere ulaşabilir. Venüs’ün değer verdiği yakınlık, Jüpiter’in genişleme temasıyla birlikte okunur.','The Venus–Jupiter square draws attention to a gap between what a connection offers today and the expectations placed on it. Venus represents closeness, while Jupiter widens the scope of what is hoped for.'],
 '1-4-90':['Ay ile Mars arasındaki kare, bir duygunun farkına varmakla ona hemen karşılık vermek arasındaki gerilimi anlatır. Ay güven ihtiyacını, Mars bu ihtiyacı savunmaya yönelen hareketi temsil eder.','The Moon–Mars square concerns the tension between recognising a feeling and reacting to it. The Moon represents a need for security, while Mars represents the impulse to defend it.'],
 '0-1-180':['Güneş ve Ay karşıtlığında bilinçli yönelim ile duygusal güven iki ayrı uçta yer alır. Güneş’in işaret ettiği amaç, Ay’ın simgelediği alışılmış düzenle birlikte değerlendirilir.','With the Sun opposite the Moon, conscious direction and emotional security occupy opposite ends of one axis. The aim represented by the Sun is read alongside the familiar patterns represented by the Moon.'],
 '0-1-0':['Güneş ile Ay’ın kavuşumu, kişisel yönelim ve duygusal ihtiyaçları aynı noktada toplar. Astroloji geleneği bu yakınlığı yeniay çevresindeki başlangıç temasıyla ilişkilendirir.','The conjunction of the Sun and Moon brings conscious direction and emotional needs together. Astrological tradition associates this proximity with the beginnings symbolised by the new moon.'],
 '0-4-90':['Güneş ile Mars arasındaki kare, bir hedef belirlemekle o an harekete geçme isteği arasındaki gerilimi öne çıkarır. Burada belirleyici ayrım, çabanın yönü ile şiddeti arasındadır.','The Sun–Mars square highlights the tension between choosing a direction and the impulse to act immediately. The distinction is between the direction and intensity of effort.'],
 '0-4-120':['Güneş ile Mars arasındaki üçgende amaç ve eylem aynı yönde ilerler. Bir kararın somut bir girişime dönüşmesi bu açının en belirgin temasıdır.','The Sun–Mars trine puts intention and action on a common course. Its central theme is how a decision becomes a concrete initiative.']
};
export function overview(b,main,c){
 const {en,t,name,zodiac,dm,kinds}=c;
 const m=owner(b.x[16]),h=b.h[m],z=zodiac[sign(b.x[16])];
 const selected=main.find(([a,p])=>a===m||p===m)||main.find(([a])=>a<2)||main.find(([a])=>a<5);
 const opening=t(`Yükselenin ${z}. Bu burcun geleneksel yöneticisi ${name[m]}, ${turkish[h-1]} evde yer alıyor.`,
  `Your rising sign is ${z}. Its traditional ruler, ${english(name[m])}, falls in the ${ordinal[h-1]} house.`);
 const trPlace=turkish[h-1]+' evde',enPlace='in the '+ordinal[h-1]+' house';
 const placement=placementNote(m,h,en);
 const placed=placement.toLocaleLowerCase(en?'en':'tr').includes(t(trPlace,enPlace));
 const intro=placed?t(`Yükselenin ${z}, haritanın geleneksel yöneticisi ise ${name[m]}. `,`With ${z} rising, ${english(name[m])} rules the chart. `)+placement:
  opening+' '+placement.replace(new RegExp('^'+name[m]+' burada '),'Bu yerleşim ').replace('The Moon here','This placement').replace('Mercury here','This placement').replace('Mars here','This placement').replace('Jupiter here','This placement').replace('Venus here','This placement').replace('Saturn here','This placement');

 let heading=focus[m][+en],body='',measure='';
 if(selected){
  const [a,p,k,e]=selected;
  heading=theme(a,p,en);
  const custom=readings[[a,p,k].join('-')];
  body=custom?.[+en]||pairNote(a,p,en)+' '+linkWords[k][+en];
  if(![a,p].includes(m))body=t(`Yükselen yöneticisinden ayrı olarak, ${name[a]} ile ${name[p]} arasındaki açı da dikkate değer. `,`A separate thread connects ${english(name[a])} and ${english(name[p])}. `)+body;
  const one=b.h[a],two=b.h[p];
  const other=a===m?p:a;
  if([a,p].includes(m)&&one!==two){
   const partner=b.h[other];
   if(a===2&&p===4&&k===60&&one===6&&two===5){
    body=t('Beşinci evdeki Mars, oyunun içinde kendini sınama isteğini simgeler. Merkür ile Mars arasındaki altmışlık, deneme ile öğrenmenin birbirini beslediği noktayı gösterir. Bir beceriyi geliştirirken yapılan her deneme, bir sonraki adımda hangi ayrıntının değişmesi gerektiğini görünür kılar.','Mars in the fifth house brings the challenge of testing a skill into the realm of play. Its sextile to Mercury connects experimentation with learning. Each attempt reveals a detail that can be adjusted the next time around.');
   }else if(a===4&&p===5&&k===60&&one===11&&two===1){
    body=t('Birinci evdeki Jüpiter ise yeni bir başlangıca duyulan güveni simgeler. Mars ile Jüpiter arasındaki altmışlık bu iki alanı birbirine bağlar. Kişisel bir girişimin ortak bir amaca dönüşmesi, bu bağlantının en açık ifadelerinden biridir.','Jupiter in the first house represents confidence at the start of a new venture. Its sextile to Mars connects individual initiative with collective effort. One way to understand this link is to follow how an idea first championed by one person becomes a shared goal.');
   }else body+=' '+t(`${name[other]} ${turkish[partner-1]} evde yer alıyor. Böylece ${c.areas[partner-1]} teması da yoruma katılıyor.`,`With ${english(name[other])} in the ${ordinal[partner-1]} house, the connection extends to ${c.areas[partner-1]}.`);
  }else if(one===two){
   body+=' '+t(`İki gösterge de ${turkish[one-1]} evde. Bu nedenle iki tema aynı alanda, ${c.areas[one-1]} konusunda buluşuyor.`,`Both placements fall in the ${ordinal[one-1]} house, bringing these themes together in the area of ${c.areas[one-1]}.`);
  }
  measure=name[a]+' – '+name[p]+' · '+kinds[k]+' '+k+'° · '+t('sapma ','orb ')+dm(e);
 }
 return `<h3>${titleCase(heading,en)}</h3><p>${intro}</p>${body?'<p>'+body+'</p>':''}<small>${measure}</small>`;
}
