import {scene} from './scenes.js';
import {aspectText} from './aspect-stories.js';
import {houseLink} from './house-stories.js';
import {signStory} from './sign-stories.js';
export {aspectText,houseLink};
const rulers=[4,3,2,1,0,2,3,4,5,6,6,5];
const owner=x=>rulers[Math.floor(x/30)];
const subjects=['kendini ortaya koyma biçimin','parayla ve emeğinle kurduğun ilişki','yakın çevrenle iletişimin','evinde kurduğun düzen','yaratıcı tarafın','günlük çalışma ritmin','bire bir ilişkilerin','ortak sorumlulukların','eğitim ve yurt dışı planların','mesleki yönün','dostlukların','kendi başına geçirdiğin zaman'];
const identity=[
'Kendinden bahsederken ilk hatırladığın hikâye, kimse seni çağırmadan öne çıktığın o gün olabilir. Kararını verirken de kararın sonucunu taşırken de en çok kendi sesini duyarsın.',
'Hayatının yeni bir dönemine geçtiğini bazen ilk kez kendi kazancınla aldığın sıradan bir eşyaya bakınca anlarsın. O eşyanın değeri seçimi kimin yaptığında saklı.',
'Bir düşünceyi sesli anlatmaya başladığında daha önce kurmadığın bağlantılar aklına gelebilir. Sana iyi gelen sohbetler kendi fikrini de ilk kez duydukların olabilir.',
'İnsanların seni evinde gördüklerinde tanıdığı bir yanın var. Evinin hangi köşesinde kimi ağırladığın, kendini anlatmak için seçeceğin kelimeler kadar şey söyleyebilir.',
'Bir işe kendinden bir şey kattığını, sonucu bir an önce birine göstermek istediğinde anlayabilirsin. O anın heyecanı başkasının beğenisinden önce gelir.',
'Adını bir işin altına rahatça koyabilmek için o işin mutfağında vakit geçirmek isteyebilirsin. Çalışma biçimin değiştiğinde kendini tarif edişin de değişir.',
'En çok güvendiğin insanın seni nasıl anlattığını duymak bazen kendi hayatına başka bir açıdan bakmanı sağlar. Bire bir ilişkilerinde karakterinin beklemediğin yanları görünür olur.',
'İki kişilik bir kararda kendini en iyi, neyi paylaşmaya hazır olduğunu söylediğin an tanıyabilirsin. Bir başkasına güvenmek kadar kendi payın üzerinde söz sahibi olmak da sana iyi gelebilir.',
'Yıllarca savunduğun bir fikri yabancı bir ortamda yeniden anlatmak, ona neden inandığını da değiştirebilir. Kendini tanıma hikâyende yer değiştirmelerin özel bir payı olabilir.',
'İşinde söz sahibi olduğun gün, senden beklenenlerle kendi seçtiklerin arasındaki fark belirginleşebilir. İnsanların seni hangi işle hatırladığı uzun vadeli kararlarında ağırlık taşır.',
'Bir ortama ilk kez girerken orada neler yapılabileceğine bakabilirsin. Birkaç yıl sonra o çevrenin planlarında kendi izini görmek sana aitlik hissi verebilir.',
'Yalnız kaldığında başkalarının beklentileri biraz geriye çekilir. Herkesin sana çok yakıştırdığı bir rolün kendi hayatında ne kadar yer tutmasını istediğini o zaman fark edebilirsin.'
];

const rising=['Koç','Boğa','İkizler','Yengeç','Aslan','Başak','Terazi','Akrep','Yay','Oğlak','Kova','Balık'];
const sharedReadings={
 '0,8':'Kendini en iyi anlatan hikâye doğduğun yerde başlamış, başka bir dilde devam etmiş olabilir. Yabancı bir ortamda seni eskiden tanıyan kimse olmayınca hangi yanını ilk göstereceğini sen seçersin.',
 '4,5':'Bir uğraşın hem dinlendiğin hem de kendinden en çok şey beklediğin yere dönüşmesi mümkün. Performansını ölçmeye başladığın gün, oyunu sevdiğin hâlde kendine izin vermekte zorlanabilirsin.',
 '9,10':'Önce bir projede aynı masaya oturursunuz. İş bittikten sonra da görüşmeye devam ettiğin o kişi, yıllar sonra adını bambaşka bir görev için öneren ilk insan olabilir.',
 '3,9':'İşinde aldığın bir teklif evdeki herkesin düzenini etkileyebilir. Bir süre sonra nerede ve kimlerle yaşamak istediğine dair kararın da hangi işi kabul edeceğini belirler.',
 '1,7':'Kendi paran üzerinde söz sahibi olman ortak bir karar almanı kolaylaştırabilir. Birlikte üstlendiğin uzun vadeli bir ödeme ise kişisel kazancına ne kadar ihtiyaç duyduğunu yeniden gösterir.',
 '4,6':'Birlikte eğlenebilmek seni birine yaklaştırır. Bağınız güçlendikçe daha önce tek başına deneyemediğin şeylere de cesaret bulabilirsin.',
 '2,8':'Yeni bir dili uzaklara gitmek için öğrenmeye başlayabilirsin. Bir gün o dilde okuduğun bir şey, kendi çevrende her gün konuştuğun bir konuya bakışını değiştirir.'
};
export function synthesize(b,ctx){
 const {name,degree,kinds,dm}=ctx;
 const m=owner(b.x[16]),h=b.h[m]-1;
 const main=b.aspects.filter(([a,p,k])=>p<10&&aspectText(a,p,k));
 const priority=([a,p,k,e])=>(a===m||p===m?4:0)+(a<2?2:0)+(a<5&&p<5?1:0)-e;
 // Kuşak göstergeleri kendi başlarına açılışın konusu olmasın.
 const aspect=main.filter(([a,p])=>a<5||a===m||p===m).sort((a,b)=>priority(b)-priority(a))[0];
 const anchor=aspect&&!aspect.slice(0,2).includes(m)?aspect[0]:m;
 const sign=Math.floor(b.x[anchor]/30);
 const place=name[anchor]+' · '+rising[sign]+' · '+b.h[anchor]+'. ev';
 const situation=aspect&&scene(aspect[2],b.h[anchor],sign,anchor);
 const text=aspect?[aspectText(...aspect),situation].filter(Boolean).join(' '):signStory(b,anchor)||identity[h];
 const proof=aspect?name[aspect[0]]+' – '+name[aspect[1]]+' · '+kinds[aspect[2]]+' · '+dm(aspect[3])+' sapma · '+place:place;
 const owners=b.c.map(owner),paths=owners.map(r=>b.h[r]-1);
 const loops=paths.map((j,i)=>[i,j]).filter(([i,j])=>i<j&&paths[j]===i);
 // Önce haritanın ana açısına bağlı evler, ardından eksenler.
 const weight=pair=>pair.reduce((n,i)=>n+(aspect?.slice(0,2).includes(owners[i])?2:0)+(i%3===0?1:0),0);
 const mutual=loops.sort((a,b)=>weight(b)-weight(a)||b[1]-a[1])[0];
 const relation=mutual||[0,h], [i,j]=relation;
 const note=mutual?`${i+1}. evin yöneticisi ${name[owners[i]]} ${j+1}. evde. ${j+1}. evin yöneticisi ${name[owners[j]]} ${i+1}. evde.`:`Yükselen ${degree(b.x[16])}. Yöneticisi ${name[m]} ${j+1}. evde.`;
 const topics=['Kimlik','Kazanç','İletişim','Ev hayatı','Yaratıcılık','Günlük emek','Yakın ilişkiler','Paylaşılan sorumluluklar','Yüksek öğrenim','Kariyer','Dostluklar','İç dünya'];
 const tie=mutual?topics[i]+' ve '+topics[j].toLocaleLowerCase('tr'):subjects[h];
 const title=tie[0].toLocaleUpperCase('tr')+tie.slice(1);
 const narrative=mutual?sharedReadings[relation.join(',')]||houseLink(i,j):identity[h];
 const companion=aspect&&main.filter(row=>row!==aspect&&row[0]<5&&row.slice(0,2).includes(anchor)).sort((a,b)=>a[3]-b[3])[0];
 return {text,proof,title,narrative,note,anchor,master:m,aspect,companion,relation};
}
