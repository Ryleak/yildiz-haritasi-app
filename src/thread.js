import {owner,tech} from './evidence.js';
import {aspectReading} from './aspect-readings.js';
import {aspectExample} from './aspect-examples.js';

const blends={
 '0-4:60,5:120':['Güneş’in Mars ve Jüpiter’le bağlantılarını birlikte okuyunca, bir yön seçmenin iki ayrı dayanağı beliriyor. Mars ilk adımı atma gücünü, Jüpiter ise bu adımın daha geniş bir amaca hizmet edebileceğine duyulan güveni anlatır.','Two threads support the direction represented by the Sun. Mars supplies the initiative to begin, while Jupiter represents confidence that the first move can serve a wider purpose.'],
 '0-5:120,7:90':['Uranüs karesi yerleşmiş bir rolün dar geldiği noktayı gösterir. Jüpiter üçgeni ise değişimin nereye yönelebileceğini düşündürür. Bu iki açının ortak konusu, bağımsızlık arayışına anlam veren daha geniş bir hedeftir.','The square to Uranus points to the limits of an established role. The trine to Jupiter gives the desire for change a direction. Together they connect the search for independence with a wider purpose.'],
 '2-5:60,7:120':['Uranüs bağlantısı, alışılmış bir açıklamanın dışında kalan ayrıntıları birbirine bağlar. Jüpiter bağlantısı ise bulunan fikrin daha geniş bir bilgi bütünü içinde nerede durduğuna ışık tutar. Biri keşif, diğeri o keşfe anlam verme yönünü güçlendirir.','Uranus connects observations that fall outside a familiar explanation. Jupiter helps place the resulting idea within a larger body of knowledge. The two aspects distinguish making a discovery from understanding its implications.'],
 '2-4:60,9:0':['Mars, bir düşünceyi deneyerek sınama yönünü güçlendirir. Plüton kavuşumu ise dikkati sonucun ardındaki nedenlere çevirir. Bu iki bağlantıda aynı merak iki farklı iş görür. Önce yöntemin işe yarayıp yaramadığını, sonra neden o sonucu verdiğini araştırır.','Mars favours putting an idea to the test. The conjunction with Pluto draws attention to the reasons behind the result. Curiosity serves two purposes here, discovering whether a method works and understanding why it produces that result.'],
 '6-0:90,4:120':['Satürn iki açıda farklı bir rol üstleniyor. Güneş karesinde, bir amaca yönelmeden önce karşılanması gerektiği düşünülen ölçütleri simgeliyor. Mars üçgeninde ise aynı disiplin çabayı zamana yaymayı kolaylaştırıyor. Başlamayı zorlaştıran yüksek ölçüler, iş başladıktan sonra sürekliliği destekleyebilir.','Saturn plays two different roles here. The square to the Sun highlights standards that seem to stand between intention and action. In the trine to Mars, discipline helps sustain effort. The very standards that make a start difficult can support persistence once work is under way.'],
 '1-3:0,6:90':['Venüs ile kavuşum yakınlık ve duygusal güven arayışını birleştirirken Satürn karesi bu güvenin oluşması için zamana duyulan ihtiyacı vurgular. Yakınlık isteği ile temkin aynı bağın içinde yer alabilir.','The conjunction with Venus links affection and security. The square to Saturn brings in the time needed for trust to develop. Warmth and caution can belong to the same bond.'],
 '3-5:90,6:120':['Jüpiter bağlantısında beklentiler hızla genişleyebilir. Satürn üçgeni, o beklentilerin hangilerinin sürdürülebileceğini zaman içinde sınama imkânı verir. İlişkinin vaadi ile günlük hayattaki karşılığı arasındaki fark önem kazanır.','Jupiter describes the growth of expectations. The trine to Saturn lends time and consistency to testing which of them can be sustained. The distinction is between the promise of a relationship and what it can support in daily life.'],
 '4-5:120,6:90':['Mars ile Jüpiter arasındaki akış, hedefin mümkün olduğuna duyulan güveni besler. Satürn karesi ise o hedefin gerektirdiği süreyi gündeme getirir. Hedefin büyüklüğü ile çabanın sürdürülebileceği tempo aynı ölçüyle değerlendirilemez.','Mars and Jupiter support confidence in the goal. The square to Saturn brings the time required into view. The scale of the ambition and the pace that can be sustained deserve separate consideration.']
};
const word=(p,c)=>(p<2&&c.en?'the ':'')+c.name[p];
export function thread(b,linked,main,c){
 if(!linked.length)return '';
 const {t,en,name,kinds,dm}=c;
 if(linked.length===1){
  const [a,p,k]=linked[0],m=owner(b.x[16]),o=a===m?p:a;
  return `<p class="symbol">${t(`Haritanda ${name[m]} tek bir güçlü bağ kuruyor, o da ${name[o]} ile. Bu yüzden şu tema sende daha da belirgin.`,`In your chart ${word(m,c)} forms one strong bond, with ${word(o,c)}, which makes this theme stand out.`)} ${aspectReading(a,p,k,en)||''} ${aspectExample(a,p,k,en)}</p>`;
 }
 const m=owner(b.x[16]);
 const other=row=>row[0]===m?row[1]:row[0];
 const [[x,k],[y,l]]=linked.map(row=>[other(row),row[2]]).sort((a,b)=>a[0]-b[0]);
 const key=m+'-'+x+':'+k+','+y+':'+l;
 const closing=main.find(([a,p])=>a===x&&p===y);
 const flow=linked.find(r=>[60,120].includes(r[2]));
 const tension=linked.find(r=>[90,180].includes(r[2]));
 const second=linked[1];
 let text=blends[key]?.[+en];
 if(!text){
  const detail=aspectReading(second[0],second[1],second[2],en);
  if(flow&&tension){
   text=t(`${name[m]} iki farklı ilişki kuruyor. ${name[other(flow)]} ile kurduğu bağda iki işlev birbirini desteklerken ${name[other(tension)]} ile olan açıda öncelikler ayrışıyor.`,
   `The two contacts draw out different sides of ${word(m,c)}. The link with ${word(other(flow),c)} favours cooperation, while ${word(other(tension),c)} brings competing priorities into view.`);
  }else if(b.h[x]===b.h[y]){
   text=t(`${name[x]} ile ${name[y]} aynı evde yer alıyor. ${name[m]} ile yaptıkları açılar, ${c.areas[b.h[x]-1]} konusuna iki ayrı yönden ışık tutuyor.`,`Both ${word(x,c)} and ${word(y,c)} occupy House ${b.h[x]}. Their contacts with ${word(m,c)} bring two perspectives to ${c.areas[b.h[x]-1]}.`);
  }else{
   text=t(`İki açının ortak noktası ${name[m]}. İlk bağlantıya ${name[other(second)]} de katıldığında, ${c.areas[b.h[other(second)]-1]} konusu öne çıkıyor.`,
   `Both aspects involve ${word(m,c)}. The second brings in ${word(other(second),c)}, extending the reading to ${c.areas[b.h[other(second)]-1]}.`);
  }
  if(detail)text+=' '+detail;
 }
 text+=' '+linked.map(([a,p,k])=>aspectExample(a,p,k,en)).join(' ');
 let third='';
 if(closing){
  const [a,p,angle,e]=closing;
  const shape=[k,l,angle].sort((u,v)=>u-v).join('/');
  if(shape==='60/120/180'){
   const [u,v]=[...linked,closing].find(row=>row[2]===180);
   const bridge=[m,x,y].find(p=>p!==u&&p!==v);
   third=t(`${name[u]} ile ${name[v]} karşı karşıya. ${name[bridge]} her ikisine de uyumlu açı yaptığı için bu karşıtlığın iki ucunu birbirine bağlıyor.`,`The opposition between ${word(u,c)} and ${word(v,c)} has a third participant. With a sextile on one side and a trine on the other, ${word(bridge,c)} links the two poles.`);
  }else if(shape==='90/90/180'){
   const [u,v]=[...linked,closing].find(row=>row[2]===180);
   const apex=[m,x,y].find(p=>p!==u&&p!==v);
   third=t(`${name[u]} ile ${name[v]} arasındaki karşıtlığın iki ucuna da kare yapan ${name[apex]}, T-karenin odağında. Bu yapı ${b.h[apex]}. evdeki konulara ağırlık veriyor.`,`${name[apex]} squares both ends of the opposition between ${word(u,c)} and ${word(v,c)}. As the apex of this T-square, it places particular emphasis on House ${b.h[apex]}.`);
  }else if(shape==='0/60/60'){
   const [u,v]=[...linked,closing].find(row=>row[2]===0);
   const bridge=[m,x,y].find(p=>p!==u&&p!==v);
   third=t(`${name[u]} ile ${name[v]} kavuşumda. ${name[bridge]} ikisine de altmışlık yaptığı için aynı bağlantıya iki ayrı yönden katılıyor.`,`The conjunction of ${word(u,c)} and ${word(v,c)} connects to ${word(bridge,c)} through two sextiles, one from each body.`);
  }
  if(third)third=`<p class="symbol">${third}</p>${tech(name[a]+' – '+name[p]+' · '+kinds[angle]+' · '+dm(e),t)}`;
 }
 return `<p class="symbol">${text}</p>${third}`;
}
