import {houseLink} from './synthesis.js';
import {planetTexts} from './interpret.js';
const sign=x=>Math.floor(x/30);
const rulers=[4,3,2,1,0,2,3,4,5,6,6,5];
const houses=[
'İlk karşılaşmada insanlara gösterdiğin tarafın',
'Para kazanırken seni en çok motive eden şey',
'Bir konuyu öğrenirken sana en iyi gelen yol',
'Bir yere yuva diyebilmen için aradığın şey',
'Aşkta ve oyunlarda seni heyecanlandıran şey',
'Bir iş gününü senin için verimli kılan şey',
'Uzun süreli bir ilişkide seni en çok etkileyen özellik',
'Birine güvenebilmen için aradığın güvence',
'Başka bir ülkede eğitim görmenin en çekici yanı',
'Mesleğinde tanınmak istediğin özellik',
'Bir arkadaş grubunda üstlendiğin rol',
'Kendinle baş başa kaldığında sana iyi gelen şey'];
const how=[
'öne çıkıp ilk adımı atan yanın|sakin ve sağlam duruşun|sohbeti bir anda canlandıran merakın|karşısındakini kollayan yanın|kendinden emin tavrın|ayrıntıları sessizce gözleyen yanın|ortamın havasını yumuşatan inceliğin|kolay okunmayan, dikkatli tarafın|yeni insanlara duyduğun ilgi|mesafeli ve ölçülü tavrın|kendine özgü bakışın|karşındakinin duygusunu sezme becerin',
'kimseye bağımlı kalmamak|birikiminin kalıcı olması|birden fazla beceriden gelir elde etmek|ailene ve kendine güvenli bir hayat kurmak|emeğinin değerinin bilinmesi|ustalaştıkça gelirinin artması|hakkaniyetli bir ortaklık kurmak|zor günlerde kontrolü kaybetmemek|seyahat edebilecek özgürlüğe kavuşmak|uzun vadeli bir hedefi finanse etmek|başkalarından farklı bir iş modeli kurmak|inandığın bir işe kaynak ayırabilmek',
'hemen uygulamak|acele etmeden tekrar etmek|konuşarak bağlantı kurmak|bilgiyi kişisel bir anıya bağlamak|başkasına göstermek|konuyu küçük parçalara ayırmak|iki farklı görüşü karşılaştırmak|ilk cevabın arkasındaki nedeni araştırmak|büyük resmi görmek|basamakları belirli bir program izlemek|alışılmış yöntemin dışına çıkmak|bir sahne veya hikâye hayal etmek',
'kendi kurallarını koyabilmek|değişmeyen bir düzen|uzun sohbetler|aile sıcaklığı|sevdiklerini ağırlayabileceğin bir alan|işlevsel ve düzenli bir ortam|ortak zevklerle kurulmuş bir ev|mahremiyet|dünyaya açılan bir kapı|yıllarca güvenebileceğin sağlam bir temel|alışılmış aile rollerinden bağımsızlık|dışarıdaki gürültüden uzaklaşmak',
'ilk adımın heyecanı|aceleye gelmeyen bir yakınlık|zekice bir karşılık|tanıdık ve sıcak bir ortam|beğenildiğini hissetmek|küçük ayrıntılarda birbirini tanımak|iki tarafın aynı ritmi yakalaması|yoğun bir çekim|birlikte bilinmeyene açılmak|emek verdikçe ustalaşmak|beklenmedik bir sürpriz|ortak bir hayalin içinde kaybolmak',
'hızlı karar alabilmek|istikrarlı bir tempo|çeşitlilik|güvendiğin bir ekip|inisiyatifinin görülmesi|işleyen bir yöntem|adil görev dağılımı|çetrefilli bir sorunun köküne inmek|yeni bir beceri edinmek|sonucu belli bir plan|yöntemini kendin seçmek|birinin hayatını kolaylaştırmak',
'doğrudanlık|sadakat|zihinsel canlılık|şefkat|cömertlik|günlük hayattaki özen|kararları paylaşabilmek|duygusal dürüstlük|birlikte büyürken birbirine özgürlük tanımak|sözünün arkasında durmak|farklılıklara saygı|söze dökülmeyeni de anlayabilmek',
'zor durumda hızla yanında durması|tutarlı davranması|konuşulması zor konulardan kaçmaması|kırılgan tarafını koruması|yanında olduğunu açıkça göstermesi|küçük sözleri bile unutmaması|yükü adil bölüşmesi|sırlarını saklaması|açık sözlülüğü|uzun vadeli yükümlülüklerini yerine getirmesi|sınırlarına saygı duyması|hata yaptığında anlayış gösterebilmesi',
'tek başına yeni bir hayat başlatmak|kalıcı bir meslek edinmek|bir dili yerinde öğrenmek|uzakta da kendine bir aile kurmak|yeteneğini daha geniş bir çevreye göstermek|uygulamalı bir alanda derinleşmek|başka kültürlerle ortaklık kurmak|araştırma kaynaklarına erişmek|dünya görüşünü genişletmek|uluslararası geçerliliği olan bir uzmanlık kazanmak|öncü araştırmalara katılmak|başka bir kültürün sanatını içeriden tanımak',
'karar cesaretin|güvenilirliğin|karmaşık şeyleri anlatabilmen|insanlara güven vermen|yaratıcı liderliğin|işçiliğindeki titizlik|uzlaştırıcı tavrın|krizleri çözebilmen|öğretme becerin|stratejik sabrın|yerleşik sistemlere yeni bir yöntem getirebilmen|insanların dile getirmediği ihtiyaçları sezmen',
'ilk adımı atan kişi|istikrarı sağlayan dost|insanları tanıştıran kişi|sırdaş|gruba neşe katan kişi|organizasyonu toparlayan kişi|arabulucu|zor günde yanında kalan dost|yeni maceralar öneren yol arkadaşı|uzun vadeli planları üstlenen kişi|farklı fikirleri savunan kişi|kimsenin fark etmediği bir kırgınlığı sezen dost',
'bedenini hareket ettirmek|sevdiğin tatlara ve tanıdık seslere dönmek|zihnindekileri yazıya dökmek|eski anılara dönmek|kendin için bir şey yaratmak|dağınık kalan işleri toparlamak|güzel ve sakin bir çevrede bulunmak|saklı tuttuğun duyguları anlamlandırmak|yeni bir yolculuk düşlemek|yarının planını netleştirmek|başkasına açıklama yapmadan düşünmek|hayal gücüne alan bırakmak'].map(t=>t.split('|'));
const voices=[
 [
  "Yeni bir işe girerken insanlar önce cesaretini, sonra o cesareti besleyen hazırlığını görebilir.",
  "İnsanlar seni bir sorunu çözerken tanıdıklarında ilk izlenimleri değişebilir. Sohbet sırasında hafifçe değindiğin bir konuda iş başa düşünce ne kadar ayrıntıya hâkim olduğun ortaya çıkar.",
  "Seni tanımak isteyen biri için en iyi yer uzun bir sohbettir. Karşındaki insanı dinlerken açtığın konular seni bir özgeçmişten daha iyi anlatır.",
  "İlk karşılaşmada kendine sakladığın bir tarafın var. Birine güvenmeye başladığında, yüzeydeki tavrının ardında neler yaşadığını daha rahat gösterebilirsin."
 ],
 [
  "Sana ait bir işe para yatırma fikri, kazancın kadar hareket alanını da genişlettiği için çekici gelebilir.",
  "Bir aylık gelirin hangi kapıları açtığı kadar, kötü bir ayda düzenini ne ölçüde koruduğun da önemli. İhtiyaç duyduğunda kimseye açıklama yapmadan karar verebilmek sende güven duygusunu büyütür.",
  "Kazancında başkalarına ulaşma biçiminin payı var. Bildiğin bir konuyu iyi anlatmak, seni henüz tanımayan insanlara da yaptığın işin değerini gösterebilir.",
  "Kendi hesabınla paylaştığın kaynakları birbirinden ayırabildiğinde yakınlarına destek vermek de kolaylaşır. Maddi güvenle duygusal güven burada birbirine çok yakın."
 ],
 [
  "Yeni bir şey öğrendiğinde onu kısa sürede kendi örneğinle sınamak istersin. Anlattığın bir hikâyenin dinleyeni harekete geçirmesi sana zevk verebilir.",
  "Bir bilginin aklında kalması için hayatında bir karşılığı olması önemli. Yabancı dilde bile kendi yaşadığın bir günü anlatırken kelimelerin daha rahat gelmesi bu bağlantıya güzel bir örnek.",
  "Karşılıklı fikir alışverişinde zihnin hızlanır. Birinin cümlesinde yakaladığın küçük bir ayrıntı seni bambaşka bir konuya götürebilir.",
  "Sana söylenen bir cümlenin ses tonunu yıllar sonra bile hatırlayabilirsin. Tanıdık birinin sesinde sezdiğin uzaklık bazen sözcüklerden daha çok şey anlatır."
 ],
 [
  "Kendi evinde neyin nerede duracağından kimleri ağırlayacağına kadar kararların sana ait olması önemli. Bu alanı kurunca dışarıda daha cesur davranabilirsin.",
  "Evle iş arasındaki ilişkiyi en çok akşamları hissedebilirsin. Yolun kısa olması, yemek yapacak enerjinin kalması ve bir arkadaşını ağırlayabilmen bir semti gözünde değerli kılar.",
  "Aynı sokakta tanıdık yüzlerin olması yabancı bir şehri kısa sürede evin haline getirebilir. Yakınında konuşacak birilerinin bulunması aidiyeti besler.",
  "Ailenden gelen bazı alışkanlıkları farkında olmadan sürdürürken bazılarını bilinçli olarak geride bırakabilirsin. Ev kurmak bu iki seçimin somutlaştığı yer."
 ],
 [
  "Bir uğraşın seni ne kadar içine çektiğini, ona ayırdığın zamanı unuttuğunda anlayabilirsin. Sevdiğin biriyle böyle bir deneyimi paylaşmak da yakınlığı artırır.",
  "Bir şeyde ustalaşmanın tadı sende oyunun bir parçası. Birlikte bir kursa gitmek, aynı sporu yapmak veya mutfakta bir tarifin inceliklerini keşfetmek bir ilişkinin en güzel anılarına dönüşebilir.",
  "İkinize özgü bir şakanın zamanla küçük bir geleneğe dönüşmesi sana romantik gelebilir. Zihnini meşgul eden biri kalbinde de yer edinebilir.",
  "Ürettiğin bir şey kişisel bir anıyı taşıyorsa onu paylaşmak duygularını açmak kadar zor gelebilir. Seni anlayan bir seyirci bulduğunda yaratıcılığın rahatlar."
 ],
 [
  "Zor bir işi sahiplenip nasıl yapılacağını kendin belirlediğinde gücünü daha rahat gösterebilirsin. Bir görevde sürekli izin beklemek hevesini kırabilir.",
  "İşin değerini çoğu zaman sonunda ortaya çıkan şeyden anlarsın. Küçük bir iyileştirmenin her gün zaman kazandırdığını görmek emek verdiğine değdiğini hissettirir.",
  "İş arkadaşlarınla açıkça fikir alışverişi yaptığında sorunlar daha erken çözülür. Bir bilginin doğru kişiye zamanında ulaşmasını sağlamak senin için önemli bir katkı olabilir.",
  "İşten çıktığında başkalarının sorunlarını zihninde taşımaya devam edebilirsin. Çalışma gününün bittiğini hissettiren küçük bir alışkanlığın sana iyi gelmesi bundan."
 ],
 [
  "Partnerinin seninle aynı hedeflere sahip olması şart değil. Onun yanında kendi hayallerinin de büyüdüğünü hissetmek ilişkiye canlılık katabilir.",
  "Uzun vadede iş ve ilişki kararların birbirine dokunuyor. Birinizin aldığı bir teklif, ikinizin hangi şehirde yaşayacağını ve kimin kendi düzeninden vazgeçeceğini gündeme getirebilir.",
  "Birlikteyken konuşacak yeni şeyler bulmak ilişkinin canlı kalmasına yardım eder. Arkadaşlık duygusu, yakınlık kadar önemli bir dayanak haline gelebilir.",
  "Özel hayatının başkalarının yanında nasıl korunduğu senin için derin bir güven meselesi. Bir sırrının güvende kaldığını gördüğünde kendini açmak kolaylaşır."
 ],
 [
  "Birine hayatında yer açarken kendi karar alanını korumak istersin. Bağımsızlığın arttıkça paylaşmak sana daha kolay gelebilir.",
  "Ortak bir masrafın nasıl karşılanacağı, ilişkide kimin hangi yükü üstlendiğini görünür kılar. Verilen sözün zamanında tutulması burada uzun açıklamalardan daha ikna edicidir.",
  "Yıllardır tanıdığın bir dostla ortak bir işe girmek arkadaşlığın kurallarını değiştirebilir. İkinizin de karşı taraftan ne beklediğini açıkça söyleyebilmesi çok şey belirler.",
  "Birlikte atlatılan zor bir dönem aradaki bağı değiştirebilir. Güvenin oluşmasında, işler iyi gitmediğinde nasıl davranıldığının büyük payı var."
 ],
 [
  "Uzaklara gitmek, kendini alıştığın çevrenin dışında tanımanın bir yolu olabilir. Yabancı bir dilde ilk kez kendi başına işini hallettiğin an uzun süre aklında kalabilir.",
  "Bir eğitim için ayırdığın yılların sonunda elinde kullanabileceğin bir beceri olmasını istersin. Çalışma hayatıyla bağlantılı programlar bu nedenle dikkatini çekebilir.",
  "Başka bir ülkede okuma fikri bir arkadaşın anlattığı deneyimle veya uzaktan katıldığın bir çalışma grubuyla somutlaşabilir. Gittiğin yerde kimlerle birlikte öğreneceğin en az ders programı kadar önemli.",
  "Yurt dışına yerleşme fikri sende aileden uzaklaşma ile yeni bir yuva kurma duygularını aynı anda uyandırabilir. Bir şehri sevmenin yolu bazen orada edindiğin küçük alışkanlıklardan geçer."
 ],
 [
  "Yaptığın işin hangi kısmının sana ait olduğunun bilinmesi önemli. Kendi yöntemini geliştirebildiğin bir görev, meslekte uzun süre tutunmanı sağlayabilir.",
  "Bir görevi yıllar içinde derinleştirip o konuda başvurulan kişi haline gelmek sana güven verebilir. Birikmiş deneyimin başkalarının işini kolaylaştırdığında itibarın da büyür.",
  "Kariyerindeki bir dönüm noktası daha önce birlikte çalıştığın insanların seni yeni bir çevreye taşımasıyla gelebilir. İyi bildiğin bir konuyu meslektaşlarına anlatman, uzmanlığının fark edilmesini kolaylaştırır.",
  "Mesleğinle özel hayatın arasındaki sınır görünenden daha hassas. Dışarıda üstlendiğin sorumluluğun evde sana bıraktığı zaman, bir görevi ne kadar sürdürmek istediğini etkileyebilir."
 ],
 [
  "Bir topluluk seni daha önce cesaret edemediğin bir konuda öne çıkarabilir. Birlikte üretmeye başladığında arkadaşlıklarının da derinleşmesi mümkün.",
  "Arkadaşlık ile meslek çevren birbirine karışabilir. Başta yalnızca aynı projede bulunduğun bir insan yıllar içinde kararlarına güvendiğin yakın bir dosta dönüşebilir.",
  "Farklı çevrelerden insanları bir araya getirdiğinde senin bile beklemediğin ortaklıklar doğabilir. Arkadaşlıkların paylaştığın fikirlerle canlı kalır.",
  "Dostluğun değerini bir kutlamadan çok, zor bir günde kimin sessizce yanında kaldığı gösterebilir. Yakın çevren zamanla seçtiğin aile haline gelebilir."
 ],
 [
  "Bazen bir yolculuk veya kimseye göstermeden uğraştığın yaratıcı bir iş sana kendini yeniden hatırlatır. Yalnız geçen süre yeni bir başlangıcın hazırlığına dönüşebilir.",
  "Günlük düzenindeki bir eksik zihnini uzun süre meşgul edebilir. Ertesi günün belirsizliği azaldığında dinlenmek kolaylaşır.",
  "Kalabalıklardan yorulduğunda bile güvendiğin birinin sessiz varlığı sana iyi gelebilir. Her şeyi açıklama ihtiyacı duymadığın bir yakınlık sende dinlendirici bir etki bırakır.",
  "Bazen bir deneyimin sende bıraktığı izi ancak üzerinden zaman geçince anlayabilirsin. Herkesten uzak kaldığın kısa dönemler iç dünyandaki bu değişimi fark etmene yardım eder."
 ]
];
export function house(b,i,{name,degree}){
 const s=sign(b.c[i]),r=rulers[s],j=b.h[r]-1;
 const opening=[
 `İnsanların sende ilk fark ettiği özellik ${how[i][s]}.`,
 `Para konusunda seni harekete geçiren en güçlü istek ${how[i][s]}.`,
 `Yeni bir konuyu kavramanın sana en doğal gelen yolu ${how[i][s]}.`,
 `Bir yere yerleşirken senin için önemli olan ${how[i][s]}.`,
 `Seni birine yaklaştıran şey ${how[i][s]} olabilir.`,
 `İşinin en tatmin edici yanı çoğu zaman ${how[i][s]}.`,
 `Birlikte hayat kuracağın kişide aradığın özellikler arasında ${how[i][s]} öne çıkıyor.`,
 `Güvenini kazanan birinin en belirgin özelliği ${how[i][s]} olabilir.`,
 `Başka bir ülkede okuma fikrinin sana en çekici gelen yanı ${how[i][s]}.`,
 `İşinde seni başkalarından ayıran özellik ${how[i][s]}.`,
 `Arkadaşların arasında genellikle “${how[i][s]}” olarak tanınabilirsin.`,
 `Günün gürültüsü geride kaldığında ${how[i][s]} sana iyi gelebilir.`
 ];
 const members=name.slice(0,14).filter((n,k)=>b.h[k]===i+1);
 return `<p><b>${i+1}. ev · ${degree(b.c[i])}</b><br>${opening[i]} ${b.h[rulers[sign(b.c[j])]]===i+1&&i!==j?voices[i][j%4]:houseLink(i,j)}<br><small>Yönetici · ${name[r]} (${j+1}. ev)${members.length?' &nbsp; | &nbsp; Yerleşimler · '+members.join(', '):''}</small></p>`;
}
export function reading(ch,i,hs,{name,zodiac,degree,area}){
 const h=ch[hs][i]-1,s=sign(ch.x[i]);
 if(i===16||i===17)return houses[i===16?0:9]+' '+how[i===16?0:9][s]+' olabilir.';
 const a=ch.aspects.find(([p,q])=>q<10&&(p===i||q===i));
 if(i>=10)return [
 'Alıştığın rolün dışına çıkmanın yolu burada kendi isteğini daha açık dile getirmekten geçebilir.',
 'Zorlandığında kendini iyi bildiğin bu role dönerken bulabilirsin.',
 'Başlangıçta acemilik hissettiğin bir alanda başkalarının zorlandığı noktaları herkesten önce fark edebilirsin.',
 'İçinden geldiği gibi davranmakla çevrenin beklentisini karşılamak arasında kaldığın anlar bu noktayı görünür kılar.',
 'Kendini zorlamadan yapabildiğin bir işin başkasına ne kadar değerli geldiğini sonradan fark edebilirsin.',
 'Sıradan görünen bir karşılaşmanın anlamını ancak yıllar sonra kavrayabilirsin.'
 ][i-10]+' '+houses[h]+' '+how[h][s]+' olabilir.';
 const special={
 '8-10-8':'Yurt dışında okumayı düşündüğünde seni en çok heyecanlandıran şey, dünyanın farklı yerlerinden insanlarla aynı masaya oturmak olabilir. Bir okulun sende uyandırdığı aidiyet duygusu, bazen bölümün içeriğinden bile önce gelir.',
 '9-8-5':'İş yerinde yıllardır aynı şekilde yapılan bir işin nedenini merak ettiğinde, cevabı bulana kadar bütün süreci geriye doğru izleyebilirsin. Yay’daki Plüton için asıl dönüm noktası, öğrendiğin bir şeyin doğru bildiğin yöntemi baştan değiştirmesidir.',
 '2-8-5':'Bir işin bütününü kavradığında onu başkasına anlatmak kolaylaşıyor. Aynı konuyu farklı insanlara açıklarken, farkında olmadan kendi yöntemini de geliştirebilirsin.',
 '0-8-5':'Uzaklara gitme arzunla her gün aynı masaya oturman arasında güçlü bir bağ var. Bugün öğrendiğin bir becerinin bir gün başka bir ülkede de işine yarayacağını görmek, sıradan bir iş gününe anlam katabilir.',
 '3-8-6':'Birlikteyken dünyan büyüyorsa o kişiye daha çok bağlanabilirsin. Uzun bir ilişkinin içinde bile birbirinize anlatacak yeni hikâyelerinizin kalması senin için çekici.',
 '5-11-9':'Birine yol gösterirken kendi mesleki yönün de netleşebilir. İnsanların karmaşık bir meseleyi sana rahatça açabilmeleri, zamanla sana daha büyük bir sorumluluğun emanet edilmesine zemin hazırlayabilir.'
 };
 const personal=special[[i,s,h].join('-')];
 let copy=personal||planetTexts[i][h];
 const pair=a&&[a[0],a[1],a[2]].join('-');
 if(pair==='6-8-90'&&i===8&&h===8)return copy+' Satürn karesi, hayalindeki öğrenci çevresiyle okulun gerçek çalışma koşulları arasındaki farkı öne çıkarıyor.';
 if(ch.aspects.some(([a,b,k])=>a===2&&b===9&&k===0)&&i===9&&h===5)return copy+' Merkür kavuşumu bu meraka, bulduğun çelişkiyi kelimelere dökme isteğini de katıyor.';
 if(!personal&&rulers[s]===i&&i<7)copy+=` ${name[i]} kendi yönettiği burçta olduğundan bu eğilimi ifade etmek sana doğal gelebilir.`;
 return copy;
}
