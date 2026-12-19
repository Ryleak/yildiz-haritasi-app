import {placementNote} from './placements.js';
import {sign} from './evidence.js';
import * as english from './houses-en.js';
// House readings, Turkish here and English in houses-en.js. Each one explains the house, the sign on its cusp,
// the house of its ruler and every planet inside.
const meaning=[
 'Birinci ev senin vitrinin. İnsanların seni ilk gördüğünde ne düşündüğünü, yeni bir ortama nasıl girdiğini ve bir işe nasıl başladığını anlatır. Kendini tanıtırken takındığın hâl, giyimin ve enerjin de burada okunur.',
 'İkinci ev paranı nasıl kazandığını, nasıl harcadığını ve neyi biriktirdiğini anlatır. Konu yalnızca cüzdan değil. Emeğine biçtiğin fiyat ve “Ben buna değerim” diyebilmen de bu evin işidir.',
 'Üçüncü ev konuşma biçimini, öğrenme tarzını ve her gün görüştüğün insanları anlatır. Kardeşlerin, komşuların, mesajlaşmaların, kısa yolculukların ve okul yılların burada okunur.',
 'Dördüncü ev kapıyı kapattığında başlayan hayatı anlatır. Büyüdüğün ev, ailenden öğrendiğin alışkanlıklar ve bir gün kuracağın yuva buradadır. Kendini nerede güvende hissettiğini de bu ev gösterir.',
 'Beşinci ev kalbini hızlandıran şeyleri anlatır. Flört, aşkın ilk heyecanı, hobiler, sahneye çıkma isteği ve çocuklarla kurduğun bağ buradadır. Kimse istemese bile yapacağın şeyi bu evde bulursun.',
 'Altıncı ev sıradan bir salı gününü anlatır. Sabah kaçta kalktığın, işini nasıl yaptığın, iş arkadaşlarınla geçimin ve kendine nasıl baktığın buradadır. Hayatını ayakta tutan düzen bu evde kurulur.',
 'Yedinci ev karşına oturan kişiyi anlatır. Eşin, ciddi ilişkin, iş ortağın, hatta açıkça çatıştığın insanlar buradadır. Nasıl birine çekildiğini ve bir bağa evet dediğinde nasıl davrandığını gösterir.',
 'Sekizinci ev “benim” ile “bizim” arasındaki çizgiyi anlatır. Eşinle ortak para, borç, miras, sırlar ve tam güvenmenin verdiği ürperti buradadır. Hayatında bir dönemin kapanıp yenisinin açıldığı kırılma anları da bu evde okunur.',
 'Dokuzuncu ev seni alıştığın yerden uzağa taşıyan her şeyi anlatır. Üniversite, yabancı dil, yurt dışı, inançların ve hayatına yön veren hocalar buradadır. Dünyayı nasıl anlamlandırdığını bu ev gösterir.',
 'Onuncu ev toplumun seni nasıl tanıdığını anlatır. Mesleğin, ulaşmak istediğin yer, yöneticilerinle ilişkin ve adının neyle anılacağı buradadır. Aile içindeki sen ile iş kartındaki sen burada ayrılır.',
 'On birinci ev seçtiğin insanları anlatır. Arkadaş grubun, ekiplerin, üyesi olduğun topluluklar ve gelecekle ilgili hayallerin buradadır. Kimlerin arasında kendin gibi hissettiğini bu ev gösterir.',
 'On ikinci ev kimsenin görmediği seni anlatır. Yalnız kaldığında aklına gelenler, rüyaların, içine attıkların ve sessizce yaptığın iyilikler buradadır. Yorulduğunda nereye çekildiğini de bu ev gösterir.'
];
// How the sign on the cusp colours the approach to that house.
const approach=[
 'Bu konuda beklemeyi sevmezsin. Aklına koyduğunda hemen başlarsın, sonucu yolda düşünürsün. Bu cesaret sana kapı açar, acele verdiğin bir karar ise sonradan toparlamanı gerektirebilir.',
 'Bu konuda acele etmezsin. Önce sağlam mı diye bakar, ikna olduğunda uzun süre bırakmazsın. Güven verirsin. Bir şey artık işine yaramadığında bile alışkanlıktan sürdürme ihtimalin var.',
 'Bu konuda tek bir yola bağlı kalmak istemezsin. Sorar, karşılaştırır, seçenekleri açık tutarsın. Konuştukça fikrin netleşir. Çok fazla seçenek arasında kaldığında ise karar vermek zorlaşır.',
 'Bu konuya kalbinle yaklaşırsın. Kendini güvende hissettiğinde cömertsin, kırıldığında kabuğuna çekilirsin. İnsanların ne söylediğinden çok, sana nasıl hissettirdiğini hatırlarsın.',
 'Bu konuda elinden gelenin en iyisini göstermek istersin. Yaptığın fark edildiğinde parlarsın. Görmezden gelindiğinde ise kırgınlığını belli etmeden geri çekilebilirsin.',
 'Bu konuda ayrıntılar gözünden kaçmaz. Plan yapar, eksikleri görür, düzeltmek istersin. Bu dikkat işini kolaylaştırır. Her şeyin kusursuz olmasını beklemek ise seni yorar.',
 'Bu konuda yalnız karar vermek istemezsin. İki tarafı da dinler, adil olanı ararsın. Nazik yaklaşımın insanları rahatlatır. Kimseyi kırmamak için kendi isteğini sona bırakmamaya dikkat etmelisin.',
 'Bu konuda yarım yamalak bir şey istemezsin. Güvenmeden önce uzun uzun gözlemler, güvendiğinde bütünüyle girersin. İçinde ne yaşadığını çoğu zaman yalnızca sen bilirsin.',
 'Bu konuda geniş düşünürsün. Dar bir çerçeve seni sıkar, yeni ihtimaller heyecanlandırır. İyimserliğin sana şans getirir. Ayrıntılara da bakman, verdiğin sözü tutmanı kolaylaştırır.',
 'Bu konuyu ciddiye alırsın. Kolay gelen şeye güvenmez, emek vererek ilerlersin. İlk yıllar ağır geçebilir, zaman geçtikçe bu alanda en sağlam duran kişi sen olursun.',
 'Bu konuda herkesin yaptığı gibi yapmak zorunda hissetmezsin. Kendi yöntemini bulur, özgürlüğüne karışılmasından hoşlanmazsın. Çevren seni önce tuhaf, sonra haklı bulabilir.',
 'Bu konuda mantığından önce sezgin konuşur. Anlayışlısın, insanlara ikinci bir şans verirsin. Sınırların belirsiz kaldığında ise kimin sorumluluğunu taşıdığını karıştırabilirsin.'
];
const topic=['Kendini ortaya koyman','Para ve öz değer konusu','Konuşman ve öğrenmen','Yuva ve aile konusu','Aşk ve yaratıcılık','İş düzenin ve günlük hayatın','Evlilik ve ortaklık','Ortak para ve güven konusu','Eğitim ve yurt dışı konusu','Mesleğin ve hedeflerin','Arkadaşlıkların ve gelecek planların','İç dünyan ve yalnız kaldığın zamanlar'];
const tied=['kişisel kararlarınla','kazancınla ve öz değerinle','konuşmalarınla ve öğrendiklerinle','ailenle ve evinle','aşkla, keyifle ve yarattıklarınla','günlük işinle ve düzeninle','eşinle ya da ortağınla','ortak parayla ve derin güvenle','eğitimle, yurt dışıyla ve dünya görüşünle','mesleğinle ve hedeflerinle','arkadaşlarınla ve çevrenle','iç dünyanla ve yalnız kaldığın zamanlarla'];
// What the link asks for in practice. Shown once for each destination.
const practice=[
 'Bu alanda birinin gelip seni seçmesini beklemek yerine ilk adımı senin atman gerekir. Ne istediğini söylediğinde işler hızlanır.',
 'Burada maddi bir zemin kurmak seni rahatlatır. Kenarda biraz birikimin ve fiyatını bildiğin bir becerin olduğunda daha cesur davranırsın.',
 'Burada çözüm çoğu zaman bir telefon, bir mesaj ya da doğru sorulmuş bir soru kadar yakındır. Öğrenmeyi bıraktığında bu alan da durgunlaşır.',
 'Evde huzurun yoksa bu alanda da zorlanırsın. Ailenden gelen bir beklentiyi sürdürüp sürdürmeyeceğine kendin karar verdiğinde önün açılır.',
 'Keyif almadığın bir yolda uzun süre kalamazsın. Biraz oyun, biraz cesaret ve sevdiğin bir uğraş burada sandığından çok işe yarar.',
 'Büyük hamlelerden çok, her gün yaptığın küçük şeyler sonuç verir. Düzenin bozulduğunda ilk bu alan aksar, toparlandığında yine ilk burası düzelir.',
 'Burada tek başına değil, biriyle birlikte büyürsün. Yanındaki kişinin kim olduğu sonucu değiştirir, bu yüzden beklentileri baştan konuşmak sana kazandırır.',
 'Bu şu demek: Yüzeysel kalan hiçbir şey seni tatmin etmez. Kiminle neyi paylaştığın, kime sırrını verdiğin ve parayı nasıl konuştuğunuz burada belirleyicidir. Her şeyi kontrol etme isteğini azalttığında rahatlarsın.',
 'Alıştığın çevrenin dışına çıkmak sana iyi gelir. Yeni bir eğitim, başka bir şehir ya da senden farklı düşünen biri, takıldığın yeri açabilir.',
 'Bu konudaki kararların kariyerini, kariyerin de bu konuyu etkiler. Ulaşmak istediğin yer netleştikçe burada neye evet, neye hayır diyeceğini daha kolay bilirsin.',
 'Destek burada aileden ya da tek başına verdiğin çabadan çok, arkadaşlarından gelir. Bir dostun tanıştırdığı biri ya da katıldığın bir grup beklemediğin bir kapı açabilir.',
 'Bu alanda yaşadıklarını hemen herkese anlatmazsın. Önce içinde tartar, hazır olduğunda gösterirsin. Sessizliğin yanlış anlaşılmaması için güvendiğin birine açılman iyi olur.'
];
// Satır başlangıç evi, sütun o evin yöneticisinin bulunduğu ev.
const links=[
 [
  'Önce kendi kararını verdiğinde başkalarına ne istediğini daha rahat anlatırsın. Bir ortama nasıl gireceğini bile kendin seçmek isteyebilirsin.',
  'Kendi paranla yaptığın ilk büyük seçim, kendini tanıma hikâyende bir dönüm noktası olabilir.',
  'Yeni bir ortamda kendine yer açman çoğu zaman bir sohbetle başlar. İlk gün öğrendiğin isimler ikinci gelişinde sana güven verir.',
  'Dışarıda ne kadar girişken görünürsen görün, önemli kararlarını kendi evinin sessizliğinde vermeyi sevebilirsin.',
  'Bir oyun sırasında gösterdiğin cesaret, resmî bir tanışmada kolay kolay ortaya çıkmayan bir yanını ele verebilir.',
  'İlk tanışmada senden yalnızca hoşsohbet biri olarak bahsedenlerin fikri, seninle bir sorunu çözmeye çalıştıklarında değişebilir. Herkesin gözünden kaçan bir ayrıntıyla ne kadar uzun süre uğraşabildiğini o zaman görürler.',
  'Kendini en iyi tarif ettiğin anlardan biri, karşındaki kişinin fikrine katılmadığın halde ona yakın kalabildiğin an olabilir.',
  'Birinin sana emanet ettiği sırrı nasıl taşıdığın, kendi ilkelerini keşfettiğin bir an olabilir.',
  'Başka bir dilde kendini tanıtırken ilk kez kullandığın bir ifade zamanla seni en iyi anlatan cümleye dönüşebilir.',
  'Yeni bir görevi üstlendiğinde yalnızca işin değişmez. İnsanların senden bekledikleri kendi yeteneklerini nasıl gördüğünü de etkiler.',
  'Girdiğin bir toplulukta sana verilen rolün hangi kısmını benimsediğin, karakterinin kolay fark edilmeyen bir tarafını gösterir.',
  'Kalabalıkta hemen ortaya çıkmayan yanların, tek başına hazırladığın bir çalışmayı paylaştığında insanları şaşırtabilir.'
 ],
 [
  'Bir işin bedelini kendin belirlediğinde, emeğine biçtiğin değerle kendine güvenin arasındaki bağı hissedebilirsin.',
  'Kendi emeğinle kurduğun düzenin güvencesi, başkasından gelen desteğin sağlayamadığı bir rahatlık verebilir.',
  'Bir konuyu başkasının anlayacağı dile çevirebilmen zamanla para kazandığın bir beceriye dönüşebilir.',
  'Birikiminin bir kısmını evinde uzun süre kullanacağın şeylere ayırmak, geleceğini kurduğunu hissettirebilir.',
  'Sevdiğin bir uğraştan ilk kez ücret aldığında onun hayatındaki yerini yeniden düşünebilirsin.',
  'Bir işte hızlandıkça harcadığın zaman azalır. Ücretini konuşurken o hızı kaç yılda kazandığın önem kazanabilir.',
  'Bir müşterinin emeğini takdir etmesi ya da ortağının sana güvendiğini göstermesi, bir sonraki görüşmede istediğin karşılığı söylemeni kolaylaştırabilir.',
  'Birlikte yapılan büyük bir harcamada kendi payının belli olması sana hareket serbestliği verir.',
  'Bir eğitim ya da yolculuk için kenara koyduğun paranın çoğaldığını görmek, uzaktaki bir hedefi elle tutulur hâle getirir.',
  'Gelirindeki değişikliklerin mesleki konumunu nasıl gördüğüne etkisi büyük olabilir. Bir teklifi değerlendirirken yetkinin ve emeğinin karşılığını birlikte tartarsın.',
  'Bir tanıdığının seni bir iş için önermesi, uzun zamandır arkadaşlarına karşılıksız sunduğun bir becerinin değerini gösterebilir.',
  'Kimsenin görmediği hazırlık saatlerini hesaba katmadığında, bir işin sana gerçekte ne kazandırdığını anlaman zorlaşabilir.'
 ],
 [
  'Bir meseleyi kendi kelimelerinle ilk kez dile getirdiğin an, o konuda nerede durduğun da netleşir.',
  'Bir bilgiyi gerçekten öğrendiğini, artık o konuda bir başkasına ihtiyaç duymadan işini halledebildiğinde hissedebilirsin.',
  'Aynı konuyu birkaç farklı insanla konuştuğunda, her birinin kullandığı başka bir kelime sana yeni bir ayrıntı öğretir.',
  'Ailende sık anlatılan bir hikâyeyi yıllar sonra kendi ağzından duyduğunda, konuşma biçiminde kimlerin izini taşıdığını fark edebilirsin.',
  'Bir bilgiyi espriye ya da oyuna dönüştürmek onu hafızanda tutmanın sana en keyifli gelen yolu olabilir.',
  'Birinin yanında çalışırken duyduğun kısa bir açıklama, uzun bir metinde gözünden kaçan noktayı yerine oturtabilir.',
  'Bir düşünceyi en iyi, karşında sana itiraz edecek kadar yakın biri varken geliştirebilirsin.',
  'Herkesin üstü kapalı geçtiği bir konuyu özel bir sohbette açtığında asıl bilgiye ulaşabilirsin.',
  'Gündelik bir konuşmada duyduğun yabancı bir sözcük seni başka bir kültürü araştırmaya kadar götürebilir.',
  'Bir toplantıdan sonra insanların hatırladığı şey karmaşık bir kararı nasıl sadeleştirdiğin olabilir.',
  'Çevrendeki iki kişiyi tanıştırmakla başlayan kısa bir konuşma zamanla düzenli bir fikir alışverişine dönüşebilir.',
  'Sohbet bittikten sonra kendi başına kaldığında, o gün duyduğun bir sözün anlamı yerine oturabilir.'
 ],
 [
  'Kendi evinde koyduğun ilk kural, ailenden devraldığın alışkanlıkların hangilerini sürdürmek istediğini sana gösterebilir.',
  'Bir yere uzun süre yerleşme isteğin, o evin masraflarını kendi imkânlarınla taşıyabileceğini gördüğünde güçlenebilir.',
  'Bir semte bağlanmanı sağlayan şey bazen her sabah selamlaştığın insanlar ve yürüyerek ulaştığın tanıdık yerlerdir.',
  'Evinin bir köşesini yıllar boyunca aynı amaçla kullanmak, hayatının geri kalanı değişirken sana süreklilik hissi verebilir.',
  'Yaratıcı uğraşlarına evde yer açabildiğinde, akşamları eve dönmenin kendisi bir plan hâline gelir.',
  'Bir semti sevmen, orada sıradan bir iş gününün nasıl bittiğiyle yakından ilişkili. Eve geldiğinde hâlâ sofraya bir arkadaşını çağıracak enerjinin olması o yeri gözünde değerli kılar.',
  'Birlikte yaşayacağın kişinin misafir ağırlama ve mahremiyet anlayışı, bir evi ne kadar sahiplendiğini etkileyebilir.',
  'Ailenden kalan bir eşyayı paylaşırken bile o eşyanın kimin için ne ifade ettiği maddi değerinden daha çok konuşulabilir.',
  'Uzakta yaşadığın bir dönemde yanında götürdüğün birkaç ev alışkanlığı, köklerini nerede hissettiğini gösterebilir.',
  'Yerleşeceğin yere karar verirken işinin senden beklediği hayatla evde kurmak istediğin düzeni uzlaştırmaya çalışabilirsin.',
  'Bir dostunun kapıyı çalmadan girecek kadar yakın olması, seçtiğin aileye duyduğun bağlılığın işareti olabilir.',
  'Evinde kimseye açıklama yapmadan kapısını kapatabileceğin küçük bir oda, geniş bir salondan daha değerli gelebilir.'
 ],
 [
  'Ortaya çıkardığın bir şeyi başkalarının görmesine izin verdiğinde kendini daha rahat ifade etmeye başlayabilirsin.',
  'Bir uğraş için kendi malzemeni seçmek ve zamanla iyi bir takım kurmak, o uğraştan aldığın keyfin parçası olabilir.',
  'Birine ilgin bazen mesajlarını hangi saatte beklemeye başladığını fark ettiğinde açığa çıkar.',
  'Evde hazırlanan küçük bir kutlama, yaratıcı tarafını herkesin önünde yapılan büyük bir gösteriden daha rahat ortaya çıkarabilir.',
  'Sonucunu kimse görmeyecek olsa bile bir şey üretmeye dönebilirsin. Seni asıl çeken, ortaya ne çıkacağını henüz bilmediğin ilk anlardır.',
  'Bir hareketi ilk kez doğru yaptığın an, haftalardır tekrarladığın o küçük çalışmalara anlam verebilir. Ustalaşmanın kendisi oyunun parçasına dönüşür.',
  'Bir eğlencenin en sevdiğin tarafı saatler sonra aynı ayrıntıya hâlâ birlikte gülebilmeniz olabilir.',
  'Hoşlandığın biriyle ilk kez kişisel bir korkunu paylaşabildiğinde aranızdaki çekim farklı bir derinlik kazanabilir.',
  'Yeni bir yerde öğrendiğin oyun ya da sanat, yolculuk bittikten yıllar sonra bile hayatının parçası olabilir.',
  'Keyif için hazırladığın bir çalışmanın görünür olması sana daha önce düşünmediğin bir meslek kapısı açabilir.',
  'Birlikte eğlendiğin bir grubun içinde, birine diğerlerinden farklı baktığını fark edebilirsin.',
  'Bir taslağı ilk hâliyle kimseye göstermemek, ona kendi ölçünü bulacak kadar zaman tanımanı sağlar.'
 ],
 [
  'Günün akışını kendin belirleyebildiğinde işinin temposu dışarıdan nasıl göründüğüne bile yansıyabilir.',
  'Tekrar tekrar yaptığın bir işi daha iyi yapmaya başladığını, emeğinin karşılığını konuştuğun gün fark edebilirsin.',
  'İşin aksadığında çözüm bazen iki kişinin aynı kelimeyi farklı anlamda kullandığını fark etmek kadar basittir.',
  'Çalışma saatlerinin evdeki düzenle uyumu, bir görevi uzun süre severek yapıp yapamayacağını etkileyebilir.',
  'İşini küçük bir ustalık yarışına dönüştürdüğünde zor bir gün bile akıcı geçebilir. Dün çok zamanını alan şeyi bugün daha zarif bir yoldan bitirmek sana zevk verir.',
  'Bir işin görünmeyen ayrıntılarını yerli yerine koyduğunda günün bittiğini hissedersin. Ertesi sabah nereden başlayacağını bilmek seni rahatlatır.',
  'Birlikte çalıştığın tek bir kişiyle kurduğun uyum, kalabalık bir ekibin bütün gününü kolaylaştırabilir.',
  'Başkasının hesabı ya da özel bilgisi sana emanet edildiğinde en sıradan işlemi bile iki kez kontrol etmek isteyebilirsin.',
  'Yeni öğrendiğin bir yöntemin değerini kendi çalışma gününde neyi kolaylaştırdığına bakarak anlayabilirsin.',
  'Düzenli olarak iyi yaptığın bir görev zamanla adının yanında anılmaya başlayabilir. Ustalığın görünür bir sorumluluğa dönüşür.',
  'Başlangıçta geçici bir görev için bir araya geldiğin insanlarla daha sonra kendi çalışma çevreni kurabilirsin.',
  'Kimsenin fark etmediği bir aksaklığı önceden gidermek sana tatmin verebilir. Bu emek görünmediğinde üstlendiğin yükün anlatılması zorlaşır.'
 ],
 [
  'Biriyle ciddi bir karar aldığında kendi isteklerini de daha açık duymaya başlayabilirsin. Birlikte söylenen bir evet seni değiştirir.',
  'Birlikte kurduğunuz hayatın kalitesi, kazancınızın yanında ikinizin de kendi parasını nasıl kullanabildiğine bağlı olabilir.',
  'Yakınlığın ölçüsünü günün küçük olaylarını kime anlatmak istediğinde bulabilirsin.',
  'İlişkinin geleceği senin için en çok aynı çatı altında geçirdiğiniz sıradan günlerde belirginleşir.',
  'Birlikte bir şeyi ilk kez öğrenebilmek, ilişkinin ilerleyen yıllarında da ilk buluşmalardaki merakı canlı tutabilir.',
  'İlişkide sana güven veren anlardan biri, çok yorulduğun bir gün karşındaki kişinin söylenmeden bir işi üstlenmesidir.',
  'Birbiriniz adına konuşmadan ikinizin de fikrine yer açabilmeniz, uzun bir birlikteliğin temelini oluşturabilir.',
  'Birlikte borçlanmak ya da bir sırrı paylaşmak, aranızda açıkça konuşulmamış beklentileri ortaya çıkarabilir.',
  'Başka bir çevreden gelen biriyle yakınlaştığında, kendi ailende doğal kabul edilen bir alışkanlığı ilk kez dışarıdan görebilirsin.',
  'Birinizin önüne gelen bir teklif, ikinizin de nerede ve nasıl yaşayacağını değiştirebilir. Seni anlayan bir eşin kendi hedeflerinden de açıkça söz etmesi önem kazanır.',
  'Önce aynı amacı paylaşmak, sonra birbirinizi kalabalığın dışında da merak etmek sana tanıdık bir yakınlaşma biçimi olabilir.',
  'İkinizin arasında kalabilen sessiz bir dünya kurduğunuzda ilişkinin özel olduğunu daha derinden hissedebilirsin.'
 ],
 [
  'Birinin sana duyduğu güven ağır bir sorumluluğa dönüştüğünde kişisel sınırlarının nereden geçtiğini daha iyi anlayabilirsin.',
  'Kendi gelirin üzerindeki karar hakkın net olduğunda bir başkasıyla kaynaklarını paylaşmak da kolaylaşabilir.',
  'Ortak bir meselede dile getirilmeyen beklentileri açıkça konuştuğunuz gün gerilimin kaynağı anlaşılabilir.',
  'Ailede paylaşılan bir mülk hakkında konuşmak, kimin yıllardır hangi sorumluluğu taşıdığını da gündeme getirebilir.',
  'Birlikte para ve emek koyduğunuz yaratıcı bir işte, kimin ne kadar risk almak istediği ilişkinizi etkileyebilir.',
  'Birinin sana arka çıktığını en açık biçimde zor bir dönemde iş yükünü paylaşmasından anlayabilirsin.',
  'Maddi bir ortaklığın şartlarını konuşma biçiminiz, ilişkinizde ne kadar açık olabildiğinizi de gösterir.',
  'Bir başkasının en kırılgan anına tanıklık edebilmek, aranızdaki bağı ikiniz için de kalıcı biçimde değiştirebilir.',
  'Uzakta bir hayat kurma fikri, burs ya da ortak destek söz konusu olduğunda sana yardım kabul etmenin ne hissettirdiğini gösterebilir.',
  'Başkalarının kaynaklarını yönetmek zorunda kaldığında mesleki itibarının ne kadarının güvene dayandığı belirginleşir.',
  'Bir dostla ortak bir işe girdiğinde kimin neyi üstlendiğini görmeye başlarsın. Birlikte eğlenmek kadar, aksayan bir işin yükünü paylaşabilmek de dostluğun parçası haline gelir.',
  'İçinden uzun süre çıkamadığın ortak bir sorumluluğun sende bıraktığı izi ancak biraz yalnız kaldığında anlayabilirsin.'
 ],
 [
  'Başka bir ülkede ya da okulda geçirdiğin dönemden sonra eski çevrene kendini yeniden tanıtıyormuş gibi hissedebilirsin.',
  'Bir eğitimin değeri sana en açık biçimde, edindiğin uzmanlıkla kendi geçimini sağlayabildiğin gün görünebilir.',
  'Başka bir dilde öğrendiğin bir kavram, kendi dilinde her gün kullandığın bir sözü yeniden düşünmene yol açabilir.',
  'Uzak bir yerde yaşamak ailenden aldığın hangi değerleri kendi evinde sürdürmek istediğini netleştirebilir.',
  'Bir kültürün içine en rahat o insanların neye güldüğünü ve boş vakitlerini nasıl geçirdiğini keşfederken girebilirsin.',
  'Bir öğretmenin anlattığı yöntem senin elinde günlük bir uygulamaya dönüştüğünde o eğitimi gerçekten sahiplendiğini hissedebilirsin.',
  'Dünya görüşünü değiştiren kişi, uzun süre aynı fikirde olmadığın ama konuşmaktan vazgeçmediğin bir yol arkadaşı olabilir.',
  'Bir araştırmaya derinlemesine girmek, daha önce yalnızca başkalarının sözüne dayanarak kabul ettiğin bir inancı dönüştürebilir.',
  'Bir konuyu öğrendikçe daha geniş bir alan açılması seni canlı tutar. Mezuniyet bazen asıl araştırmanın başladığı yerdir.',
  'Yeni bir eğitim alanı seçerken o bilginin sana hangi işte söz hakkı vereceğini de düşünebilirsin.',
  'Yabancı bir ülkedeki okul, oradan biriyle tanıştığın gün senin için gerçek bir ihtimale dönüşebilir. O kişinin anlattığı sıradan bir hafta, tanıtım sayfalarından çok daha kalıcı bir iz bırakabilir.',
  'Yolculuğun en kalıcı kısmı, döndükten sonra kendi başına geçirdiğin günlerde anlamını bulabilir.'
 ],
 [
  'Mesleğinde bir kararın altına kendi imzanı attığın an, nasıl biri olmak istediğini de daha iyi görebilirsin.',
  'Sana yeni bir unvan teklif edildiğinde emeğinin karşılığının nasıl değişeceği, o görevi benimsemende belirleyici olabilir.',
  'Toplantılarda hangi karmaşık meseleyi anlaşılır kıldığın, insanların seni daha sonra hangi görev için hatırlayacağını etkileyebilir.',
  'Çocukken evde tanık olduğun bir çalışma biçimini mesleğinde yıllar sonra yeniden kurduğunu fark edebilirsin.',
  'Kendi üslubunu gösterebildiğin bir proje, insanların seni yalnızca görevinle tanıdığı dönemi kapatabilir.',
  'Zor bir işi düzenli biçimde teslim etmen zamanla sana o işin nasıl yapılacağına karar verme yetkisi kazandırabilir.',
  'Seni uzun süre izleyen bir müşterinin ya da iş ortağının sözü mesleğinde yeni bir kapı açabilir.',
  'Zor bir geçiş döneminde sana emanet edilen bütçe ya da bilgi, mesleki sorumluluğunun boyutunu değiştirebilir.',
  'Bir meslekte derinleşmek seni zamanla o alanı başkalarına öğretmeye veya farklı ülkelerde nasıl uygulandığını araştırmaya götürebilir.',
  'Bir görevin sorumluluğuyla karar hakkı birbirine yaklaştığında kendi mesleki çizgini daha rahat kurabilirsin.',
  'Birlikte güç bir işi bitirdiğin birinin yıllar sonra başka bir görev için seni hatırlaması bu bağlantının güzel bir örneği. Emeğini en iyi anlatan kişi bazen görev adını bile bilmeyen bir çalışma arkadaşındır.',
  'Bir işin sahne arkasını bilmen, görünür bir göreve geldiğinde kimlerin emeğini korumak istediğini belirleyebilir.'
 ],
 [
  'Bir grupta üstlendiğin rol bazen daha önce kendine yakıştırmadığın bir özelliği keşfetmeni sağlar.',
  'Ortak bir hedef için birikim yaparken kimlerle aynı öncelikleri paylaştığını daha iyi görebilirsin.',
  'Uzun süren dostluklarından bazıları neredeyse her gün paylaştığınız kısa haberlerle ayakta kalabilir.',
  'Başlangıçta dışarıda görüştüğün insanları evine çağırmaya başladığında çevrenin değiştiğini hissedebilirsin.',
  'Sırf keyif için başladığın bir uğraşın çevresinde, sonradan en çok görüştüğün insanlarla tanışabilirsin.',
  'Bir arkadaşının sıkıştığı anda onunla yan yana çalışman, aranızdaki bağı uzun sohbetlerden daha fazla güçlendirebilir.',
  'Kalabalık bir topluluk içinde tanıdığın biriyle baş başa kaldığında geleceğe dair benzer planlar kurduğunuzu keşfedebilirsin.',
  'Bir dostluğun derinliğini anlamanı sağlayan şey, zor zamanında sana emanet edilen bir sırrı yıllarca taşıman olabilir.',
  'Başka ülkelerden arkadaşlarının gündelik hayatlarını dinlemek senin de ileride nerede yaşamak istediğini değiştirebilir.',
  'Başta yalnızca aynı işi paylaştığın insanlardan bazıları, o iş bittikten yıllar sonra da hayatında kalabilir. Dostluklarının bir kısmı birlikte sorumluluk aldığın günlere dayanır.',
  'Birbirini hiç tanımayan arkadaşlarını aynı masa etrafında topladığında yeni bir çevrenin oluştuğunu görebilirsin.',
  'Uzun süre görüşmediğin hâlde yanında sessiz kalabildiğin birkaç dostun, en kalabalık dönemlerinde bile ayrı bir yeri olabilir.'
 ],
 [
  'Yalnız kaldığında aldığın küçük bir karar, bir süre sonra dışarıdan bakıldığında ilk fark edilen değişiklik olabilir.',
  'Kendine ayırabildiğin bir miktar para, ihtiyaç duyduğunda bir süre geri çekilebileceğini bilmenin huzurunu verebilir.',
  'Kimseye göndermeyeceğin bir metin yazmak, aklında dönüp duran konuşmayı tamamlamana yardım edebilir.',
  'Kendi evinin kapısını kapattığında gün boyunca başkalarından taşıdığın duyguların yavaşça dağıldığını hissedebilirsin.',
  'Bir uğraşı kimsenin değerlendirmeyeceğini bilmek, uzun zamandır kaybettiğin oyun duygusunu geri getirebilir.',
  'Bitmemiş küçük bir işin bütün akşam zihnini meşgul etmesi mümkün. Günü nasıl kapattığın dinlenmenin niteliğini belirleyebilir.',
  'Zor bir günün ardından aynı odada iki ayrı işle uğraşabileceğin birinin varlığı sana iyi gelebilir. Aranızdaki sessizliği açıklamak zorunda kalmadığında gerçekten dinlenirsin.',
  'Birine emanet ettiğin özel bir bilginin korunduğunu görmek, uzun süredir tek başına taşıdığın yükü hafifletebilir.',
  'Gündelik çevrenden uzaklaştığında yıllardır benimsediğin bir fikri ilk kez sakince gözden geçirebilirsin.',
  'Mesleğinde büyük bir karar almadan önce insanlardan uzaklaşıp kendi sesini duyabildiğin bir dönem sana iyi gelebilir.',
  'Bir süre gözden uzak kalmak istediğinde sana alan açan arkadaşlarını sonradan daha başka bir sıcaklıkla hatırlayabilirsin.',
  'Dışarıdan bakınca hiçbir şey olmuyormuş gibi görünen günlerde, içinde uzun süredir taşıdığın meseleler yerini bulabilir.'
 ]
];
const turkish={meaning,approach,topic,tied,practice,links};
export const houseLink=(i,j,en=false)=>(en?english:turkish).links[i][j];
export function houseReading(b,i,paths,guests,c){
 const {t,en,name}=c,v=en?english:turkish;
 const j=paths[i],first=paths.indexOf(j)===i,s=sign(b.c[i]);
 const parts=[v.meaning[i],`<b>${t('Sen nasıl yaklaşıyorsun?','How do you approach it?')}</b> ${v.approach[s]}`];
 const alone=t(`${v.topic[i]} sende başka bir alana yaslanmıyor, kendi başına güçlü bir konu. Bu yüzden hayatında sık sık gündeme gelir ve doğrudan verdiğin emekle gelişir.`,
  `Your chart lets ${v.topic[i]} stand alone as a strong subject. It comes up often in your life and grows directly from the effort you give it.`);
 const bond=i===j?alone:t(`${v.topic[i]}, sende ${v.tied[j]} iç içe yürüyor.`,`Your chart ties ${v.topic[i]} to ${v.tied[j]}.`)+(first?' '+v.practice[j]:'');
 parts.push(`<b>${t('Hayatında neye bağlanıyor?','What is it tied to in your life?')}</b> ${bond} ${v.links[i][j]}`);
 for(const g of guests)parts.push(`<b>${t(name[g]+' bu evde.',(g<2?'The ':'')+name[g]+' is in this house.')}</b> ${placementNote(g,i+1,en)}`);
 return parts.map(x=>'<p>'+x+'</p>').join('');
}
