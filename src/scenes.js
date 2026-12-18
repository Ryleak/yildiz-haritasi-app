// Ev yaşam alanını, öncü gezegenin elementi o alandaki tepkinin şeklini seçer.
// Her evde sıra ateş, toprak, hava ve su.
const squares=[
[
'Özellikle tanımadığın insanların önünde kendini hemen göstermek istediğinde bu gerilim artabilir.',
'İlk izlenimini kusursuz kılmaya çalışırken normalde çok rahat yaptığın işler bile zor gelebilir.',
'Yeni bir ortamda kendini tanıtırken bir yandan da söylediklerinin nasıl anlaşıldığını tartabilirsin.',
'Daha kendinden hiç söz etmeden ortamın havasını üstüne aldığında bu ikilem derinleşebilir.'
],[
'Emeğinin karşılığını hemen görmek istediğin dönemlerde bu sabırsızlık belirginleşebilir.',
'Özellikle bir işin ücretini belirlerken fazladan üstlendiğin yükün hesabını sonradan yapabilirsin.',
'Bir başkasının aynı iş için ne aldığını öğrendiğinde kendi emeğine biçtiğin değeri yeniden tartabilirsin.',
'Geleceğini güvenceye alma isteğin arttığında kazancındaki küçük bir değişiklik bile bu gerilimi büyütebilir.'
],[
'Hızlı bir cevap vermek istediğin bir konuşmada bu iki istek aynı anda sesine yansıyabilir.',
'Bir ayrıntıyı tam olarak doğrulamadan cevap vermek zorunda kaldığında baskı hissedebilirsin.',
'Bir konuşmada herkesin bakışını hesaba katmaya çalıştığında kendi cümlen yarım kalabilir.',
'Yakınından gelen kısa bir mesajın tonunu çözmeye çalışırken bu gerilim yoğunlaşabilir.'
],[
'Evde bir değişikliğe herkesten önce hazır olduğunda bu fark iyice görünür hâle gelir.',
'Ailenin yıllardır sürdürdüğü düzenin pratik yükü sana kaldığında zorlanabilirsin.',
'Evde aynı olayın farklı kişilerce bambaşka anlatılması bu ikilemi canlı tutabilir.',
'Eski bir aile meselesi yeniden konuşulduğunda bugünkü tepkinin içinde geçmişten de bir şeyler bulabilirsin.'
],[
'Keyif için girdiğin bir oyunda kazanmayı çok istediğin an bu gerilim belirginleşebilir.',
'Bir uğraşta ne kadar ilerlediğini ölçmeye başladığında başta aldığın keyfi özleyebilirsin.',
'Birinin sana ilgisini anlamaya çalışırken aranızda geçen her sözü tekrar tartabilirsin.',
'Ürettiğin bir şeyi ilk kez sevdiğin birine gösterdiğinde onun tepkisi seni beklediğinden fazla etkileyebilir.'
],[
'Bu gerilimi en çok da herkesin senden hızlı bir çözüm beklediği bir iş gününde yaşayabilirsin.',
'Teslim saati yaklaştığı hâlde gözünün hâlâ tek bir kusura takılması bu baskıyı artırabilir.',
'İş yerinde aynı anda birkaç kişiye cevap vermek zorunda kalman bu ikilemi güçlendirebilir.',
'Bir ekip arkadaşının sıkıntısını eve kadar taşıdığın günlerde kendi yorgunluğunu geç fark edebilirsin.'
],[
'İkiniz adına ilk adımı kimin atacağı belli olmadığında sabrın daha çabuk tükenebilir.',
'Ortak bir kararın asıl yükü günlük hayatınıza yansıdığında aranızdaki fark belirginleşebilir.',
'Partnerinin sözlerine adil bir karşılık bulmaya çalışırken ilk hissettiğin şeyi söylemen gecikebilir.',
'Sevdiğin kişinin senden uzaklaştığını hissettiğin günlerde bu hassasiyet artabilir.'
],[
'Birlikte üstlendiğiniz bir riskte hızla karar vermek istediğinde bu gerilim artabilir.',
'Ortak bir ödeme söz konusu olduğunda kimin ne kadar sorumluluk taşıdığı önem kazanır.',
'Açıkça konuşulmamış bir anlaşmanın ayrıntıları seni uzun süre meşgul edebilir.',
'Birine açılmak istediğin hâlde güveninden emin olamadığın anlarda bu ikilemi hissedebilirsin.'
],[
'Yeni bir ülkede kendini hemen kanıtlama isteğin bu baskıyı artırabilir.',
'Uzun bir eğitim için ayıracağın zamanla elde edeceğin karşılığı tartarken zorlanabilirsin.',
'İnandığın bir fikri başkalarının önünde savunmak bu ikilemi açığa çıkarabilir.',
'Başka bir yerde hayat kurma hayaline bağlandığında alıştığın çevreden kopmanın yükünü de hissedebilirsin.'
],[
'Senden ilk kez bir ekibe yön vermen istendiğinde bu gerilim daha görünür olabilir.',
'İşinin kalitesini korumakla verilen süreye uymak arasında kaldığında bu baskıyı hissedebilirsin.',
'Bir kararını hem yöneticine hem çalışma arkadaşlarına anlatman gerektiğinde iki tarafın beklentileri ayrışabilir.',
'Önem verdiğin birinin işinle ilgili eleştirisi, başkasından duyduğun aynı sözden daha uzun süre aklında kalabilir.'
],[
'Arkadaşların arasında bir işe ilk atılan sen olduğunda geride kalan yükü de sana bırakabilirler.',
'Bir grubun verdiği sözleri gerçeğe dönüştürme işi hep sana kaldığında bu gerginlik artabilir.',
'Bir toplulukta aynı anda birkaç tarafı temsil etmeye çalışmak yorucu olabilir.',
'Bir arkadaşının seni eskisi kadar aramadığını hissettiğinde bu hassasiyet güçlenebilir.'
],[
'Gün boyunca kendini tuttuysan bu gerilim yalnız kaldığın ilk anda açığa çıkabilir.',
'Dinlenmeye ayırdığın zamanda bitmemiş bir işi düşünmek bu baskıyı sürdürebilir.',
'Gece herkes sustuğunda gün içinde söylemediklerini zihninde tekrar edebilirsin.',
'Başkalarının duygularından uzaklaştığında kendi içinde ne kadar yük taşıdığını fark edebilirsin.'
]];
const conjunctions=[
[
'Yeni bir ortama girdiğinde daha adını söylemeden ilk hamlenle bu yanını gösterebilirsin.',
'İlk karşılaşmada insanların dikkatini çeken şey tavrındaki sakin kararlılık olabilir.',
'Yeni tanıştığın biri çoğu zaman bunu ilk birkaç cümlenden sezebilir.',
'Bunu birine ilk kez içini açtığın anda yüzündeki ifadeden bile okumak mümkün olabilir.'
],[
'Kendi kazancınla ilk kez büyük bir işe giriştiğinde bu yönün ortaya çıkabilir.',
'Bir işin karşılığını konuşurken harcadığın emeği en küçük ayrıntısına kadar hatırlayabilirsin.',
'Yeteneklerini nasıl tarif ettiğin, emeğin için istediğin karşılığı da etkileyebilir.',
'Sana ait birikimi neye harcayacağına karar verirken bunun izini görebilirsin.'
],[
'Çevrendekiler bu yanını özellikle bir tartışmayı sen başlattığında tanıyabilir.',
'Birine bildiğin bir işi adım adım gösterirken bu özellik göze çarpabilir.',
'Sohbet bir konudan ötekine akarken kurduğun bağlantılarda bu iz belirginleşir.',
'Yıllar önce evde duyduğun bir sözü bugün kendi kelimelerinle anlatman buna güzel bir örnek olabilir.'
],[
'Evinizde yeni bir başlangıcın önünü açan kişi olduğunda bu yanın ortaya çıkabilir.',
'Bir ev kurarken ilk olarak neyi yerli yerine koyduğun bunun küçük bir örneğidir.',
'Ailenin hangi konularda sana danıştığı bu yanın hakkında ipucu verebilir.',
'Ailende senden önce bu rolü kimin taşıdığını bir gün eski bir hikâyede fark edebilirsin.'
],[
'Seyircisi olduğun bir uğraşın içinde ilk kez yer aldığında bu duygu güçlenebilir.',
'Kendi ellerinle ortaya çıkardığın bir eserin son ayrıntılarında bunu fark edebilirsin.',
'Birini güldürmeye çalışırken kendinden tahmin ettiğinden fazla şey anlatabilirsin.',
'Hoşlandığın kişiye ilk olarak hangi çalışmanı göstermek istediğin sana dair çok şey anlatabilir.'
],[
'Bir iş tıkandığında herkesin ilk dönüp baktığı kişi sen olabilirsin.',
'Her gün yaptığın küçük bir işte bile aynı özeni göstermenden bunu anlamak mümkün olabilir.',
'Bir iş arkadaşına yol gösterirken bu iki özellik aynı anda görünür.',
'Yardım ettiğin kişinin rahatladığını görmek senin de gününün havasını değiştirebilir.'
],[
'Bir ortaklık başlatırken ilk teklifi nasıl yaptığın bu yönünü ele verebilir.',
'Birlikte kurulan hayatın küçük alışkanlıklarında bu iki özellik birbirine karışır.',
'Özellikle baş başa konuşurken kendini bu yönünle daha rahat gösterebilirsin.',
'Seni bu hâlinle en iyi, yanında kendini savunma ihtiyacı duymadığın kişi tanıyabilir.'
],[
'Ortak bir risk alırken ikinizin adına ilk kararı vermeye yatkın olabilirsin.',
'İki kişinin emeğini ve parasını aynı işe koyduğu günlerde bu özellik önem kazanır.',
'Zor bir konunun açıkça konuşulduğu ilk anda bu tarafın öne çıkabilir.',
'Bunu özellikle birinin sana kimseye anlatmadığı bir şeyi emanet etmesiyle hissedebilirsin.'
],[
'Bambaşka bir ülkede sıfırdan başlama fikri bu yanını canlandırabilir.',
'Yıllarca emek vermeyi göze aldığın alanı seçerken bu iki eğilim birlikte çalışır.',
'Yabancı bir dilde kendi görüşünü ilk kez savunduğun an bu konuda sana çok şey anlatabilir.',
'Bir düşünceye yürekten bağlandığında onun izini uzaklara kadar sürmek isteyebilirsin.'
],[
'Bir işin öncülüğünü üstlendiğinde insanların seni hangi özelliğinle hatırlayacağı belirginleşebilir.',
'İşinde kalıcı bir iz bırakmak için seçtiğin yöntemde bu yönünü görebilirsin.',
'İnsanların seni bir meslektaşına nasıl anlattığını duyduğunda bu bağlantı daha anlamlı gelebilir.',
'Bu tarafını en çok, yaptığın işin bir başkasının hayatına değdiğini gördüğünde sahiplenebilirsin.'
],[
'Arkadaşlarını yeni bir planın etrafında topladığında bu tarafın belirginleşir.',
'Bir grupta üstüne aldığın kalıcı görevlerde bunu daha iyi görebilirsin.',
'Birbirinden farklı çevreleri tanıştırdığında sende bu iki yanın nasıl birleştiği anlaşılabilir.',
'Özellikle aile kadar yakın hissettiğin dostların seni bu hâlinle tanıyabilir.'
],[
'Kendinle baş başa aldığın hızlı bir kararı çevren çok sonra fark edebilir.',
'Bu yönünün en belirgin örnekleri kimsenin görmediği uzun hazırlıklarda saklı olabilir.',
'Kendi kendine kurduğun cümleleri yazıya döktüğünde bu iki yanını birlikte görebilirsin.',
'Günün bütün sesleri çekildiğinde en derinden hissettiğin şey sana bu konuda ipucu verebilir.'
]];
const scene60=[
 'Bunu en rahat, kimsenin seni henüz tanımadığı bir yerde ilk adımı sen attığında görebilirsin.',
 'Kendi imkânlarınla başlattığın küçük bir iş bu yönünü ortaya çıkarabilir.',
 'Bazen bir arkadaşınla yaptığın kısa bir konuşma bunun için yeterli olur.',
 'Evinizde alışılmış bir düzeni birlikte yenileme fırsatı doğduğunda bu yanın öne çıkabilir.',
 'Sırf hoşuna gittiği için başladığın bir uğraş bunun için uygun bir alan açabilir.',
 'Aksayan bir işi düzeltmek için sana biraz serbestlik tanındığında bu becerin kendini gösterir.',
 'Bu yanını fark eden ve sana karşılık veren biriyle çalışmak ikiniz için de verimli olabilir.',
 'Birlikte üstlendiğiniz bir yükü yeniden bölüşmek için konuştuğunuzda bu yanın işe yarayabilir.',
 'Bildiğin konuyu başka bir ülkeden gelen biriyle tartışmak bu becerini geliştirebilir.',
 'Daha önce üstlenmediğin bir görev için gönüllü olduğunda bu yönün fark edilebilir.',
 'Arkadaşlarınla başlattığın küçük bir proje bu beceriyi kullanman için yer açabilir.',
 'Bazen kimseye göstermeden yaptığın bir hazırlık bunun için gereken alanı açar.'];
const scene120=[
 'Sen bunu özel bir beceri saymasan da yeni tanıştığın insanlar hemen fark edebilir.',
 'Kendine gelir sağlayan bir işte bu yanını o kadar sık kullanabilirsin ki değerini gözden kaçırabilirsin.',
 'Yakın çevrende insanların sana sık sık danışmasının bir nedeni bu olabilir.',
 'Evde herkesin sana bıraktığı bir iş, sende neyin zahmetsiz göründüğünü ele verebilir.',
 'Bir oyun ya da yaratıcı bir uğraş sırasında bunun sende ne kadar kendiliğinden geliştiğini görebilirsin.',
 'Sıradan bir iş gününde sana kolay gelen bir şeyin yeni başlayan birini ne kadar uğraştırdığına şaşırabilirsin.',
 'Uzun süredir birlikte olduğun biri bu tarafını sana senden daha iyi tarif edebilir.',
 'Birinin sana kolaylıkla güvenmesinde bu yanının payı olabilir.',
 'Yeni bir konuyu öğrenirken sana doğal gelen bu yolu bir başkasına da gösterebilirsin.',
 'İnsanlar seni bir göreve önerirken senin sıradan bulduğun bu özelliğini özellikle anlatabilir.',
 'Bir topluluk içinde belli bir rolün kendiliğinden sana kalmasında bu yanının payı olabilir.',
 'Bunun sende ne kadar doğal işlediğini başkalarıyla arana biraz mesafe koyduğunda fark edebilirsin.'];
const scene180=[
 'Kendini nasıl tanıttığınla başkasının seni nasıl anlattığı arasındaki fark burada ipucu verebilir.',
 'Özellikle kendi kazancını nasıl kullanacağına karar verirken karşındakiyle farklı uçlarda durabilirsin.',
 'Aynı konuşmayı sonradan birbirinizden ne kadar farklı aktardığınıza şaşırabilirsin.',
 'Bu karşıtlığı en yakından, aile içinde uzun zamandır sürdürdüğün bir rol değişirken hissedebilirsin.',
 'Bir flörtün ilk günlerinde iki tarafın farklı beklentileri bu karşıtlığı canlandırabilir.',
 'Birlikte çalıştığın kişiyle günlük iş bölümünü yaparken hangi uca daha yakın durduğunu görebilirsin.',
 'Uzun bir ilişkide aynı konuyu yeniden konuştuğunuzda bu kez birbirinizin eski yerinde olabilirsiniz.',
 'Birbirinize ne kadar güveneceğinize karar verirken iki tarafın öncelikleri ayrışabilir.',
 'Başka bir kültürden biriyle yakınlaştığında eskiden tek yol saydığın seçeneğin karşısına bir yenisi çıkabilir.',
 'İşinde kime karşı sorumlu olduğun değiştiğinde kendini bu kez masanın öbür yanında bulabilirsin.',
 'Bir arkadaş çevresinde savunduğun görüşü başka bir grubun içinde yeniden tartabilirsin.',
 'Kalabalıktan çekildiğinde bu iki sesten hangisinin sana ait olduğunu duymak kolaylaşabilir.'];
const soft=[
 [
  'Yeni girdiğin bir ortamda sorumluluk almaya başladığında bu tarafını kendin de fark edebilirsin.',
  'Özellikle kendi becerinle bir gelir kapısı açtığında bunun sende ne kadar yer ettiğini anlayabilirsin.',
  'Gündelik bir konuşmada kendi görüşünü savunurken bu yanın hemen ortaya çıkabilir.',
  'Ailende sana danışılan konular, bu özelliğinin yakınların tarafından ne kadar iyi bilindiğini gösterebilir.',
  'Yaratıcı bir çalışmayı ilk kez kendi adınla paylaştığında bunu hissedebilirsin.',
  'İşini kendi usulünce yapmana izin veren bir ortamda bu tarafın güçlenir.',
  'İyi bir çalışma ortağı sende zaten olan bu yanı daha görünür kılabilir.',
  'Önemli bir sorumluluğu bir başkasıyla bölüşürken bu yönüne güvenebilirsin.',
  'Alıştığın çevreden uzakta, seni kimsenin tanımadığı bir yerde bu yanını keşfedebilirsin.',
  'İnsanlar seni yeni bir görev için önerirken en çok bu özelliğinden söz edebilir.',
  'Bir toplulukta sana kendiliğinden düşen rol, bu yanını görmeni kolaylaştırabilir.',
  'Kendi başına hazırlanabildiğin bir çalışmada bunu daha rahat gösterebilirsin.'
 ],
 [
  'Bu değişimi seni yakından tanıyan biri çoğu zaman yüzünden okuyabilir.',
  'Yıllardır sakladığın bir eşyanın sana hâlâ güven vermesi bunun küçük bir örneği olabilir.',
  'Yakın birinden duyduğun tanıdık bir söz, bu duyguyu yeniden canlandırabilir.',
  'Evinin kapısını kapattığında içinde neyin yatıştığı, sana hangi ortamın iyi geldiğini gösterir.',
  'Çocukken sevdiğin bir uğraşa yeniden döndüğünde bu duyguyu daha iyi tanıyabilirsin.',
  'Bir iş gününün sonunda yanında kimlerle rahatlayabildiğin sana bununla ilgili çok şey anlatır.',
  'Seni uzun zamandır tanıyan biri ruh hâlindeki bu değişimi sen anlatmadan sezebilir.',
  'Birine çocukluğundan çok özel bir anıyı açabildiğinde bu duyguyu daha yoğun yaşayabilirsin.',
  'Uzaktayken karşılaştığın tanıdık bir ayrıntı bunun sende nasıl çalıştığını gösterebilir.',
  'Mesleğinde insana dokunan bir görevi üstlendiğinde bu duyarlılığın değeri anlaşılabilir.',
  'Eski bir dostla kaldığınız yerden devam ettiğiniz anlarda bunu hissedebilirsin.',
  'Biraz yalnız kaldığında gün boyu taşıdığın duyguların hangilerinin sana ait olduğunu daha iyi anlarsın.'
 ],
 [
  'Yeni tanıştığın biri, dikkatini çeken ilk ayrıntıdan nasıl düşündüğünü sezebilir.',
  'İnsanların çözmek için sana getirdiği bir mesele, hangi bilginden gelir elde edebileceğini de gösterebilir.',
  'Yakınında olup biten bir şeyi aktarırken hangi ayrıntıyla başladığın bunun küçük bir örneğidir.',
  'Evde yıllardır anlatılan bir hikâyeyi senin ağzından dinleyen biri farklı bir ayrıntı yakalayabilir.',
  'Bir oyunun kuralını anlatırken ya da kendi hikâyeni yazarken bu becerin iyice belirginleşir.',
  'Bir iş arkadaşına takıldığı yerde yol gösterirken bu yeteneğini hiç düşünmeden kullanabilirsin.',
  'Baş başa bir görüşmede gelen beklenmedik bir soru, zihninin bu tarafını harekete geçirebilir.',
  'Başkalarının dile getirmeye çekindiği bir konu açıldığında kelimeleri nasıl seçtiğin önem kazanır.',
  'Özellikle farklı bir eğitimden geçmiş biriyle aynı meseleyi tartışırken bu becerin ortaya çıkabilir.',
  'Karmaşık bir kararı bir ekibe anlatmak sana düştüğünde bu yeteneğin fark edilebilir.',
  'Aynı masada birbirinden çok farklı görüşler duyduğunda zihnin daha canlı çalışabilir.',
  'Bir sohbetten sonra yalnız kaldığında konunun en iyi örneği aklına gelebilir.'
 ],
 [
  'Daha ilk karşılaşmada insanlara nasıl yaklaştığından bu inceliği sezmek mümkün olabilir.',
  'Kendine seçtiğin bir eşyada bile hangi ayrıntının senin için kıymetli olduğu görülebilir.',
  'Gün içinde sebepsiz yere gönderdiğin kısa bir mesaj aranızdaki bağı tazeleyebilir.',
  'Birini evinde ağırlarken ona ayırdığın küçük bir köşe bu yanını ele verebilir.',
  'Birlikte yeni bir şey üretmenin ya da oynamanın sende özel bir karşılığı olabilir.',
  'Her gün gördüğün birinin işini kolaylaştırmanın sana verdiği keyif bunun bir örneğidir.',
  'Bire bir geçirdiğiniz sıradan bir gün, birbirinize nasıl iyi geldiğinizi belli edebilir.',
  'Birbirinize özel kalan küçük bir anı, aranızda güven oluşmasına yardım edebilir.',
  'Yolculukta tanıştığın birinin sende bıraktığı iz, bazen gittiğin yerden daha kalıcı olabilir.',
  'İş ilişkilerinde karşı tarafın kendini değerli hissetmesinde bu yanının payı olabilir.',
  'Bir arkadaş buluşmasında kiminle sohbeti sürdürmek istediğin, seni neyin çektiğini gösterebilir.',
  'Kimsenin duymayacağı bir iyilik yaptığında aldığın tatmin sana çok tanıdık gelebilir.'
 ],
 [
  'Yeni bir ortamda ilk adımı nasıl attığına bakan biri bunu hemen görebilir.',
  'Kendi kazancını doğrudan etkileyen bir işte bu gücü daha kolay toplayabilirsin.',
  'Özellikle bir konuşma karara bağlanacağı sırada devreye girebilirsin.',
  'Evde herkesin ertelediği bir işi üstlendiğinde bu kararlılığın görünür olabilir.',
  'Bir oyun sırasında önüne beklenmedik bir fırsat çıktığında bu yanına güvenebilirsin.',
  'Yoğun bir iş gününde herkes nasıl yetişeceğini düşünürken sen işin bir ucundan tutmuş olabilirsin.',
  'Beraber hareket ettiğin kişinin sana ne zaman alan açtığı bu gücü kullanmanı etkileyebilir.',
  'İki kişinin ortaklaşa taşıdığı bir yük ağırlaştığında bu yönün işe yarayabilir.',
  'Alışmadığın koşullarda yolunu bulman gerektiğinde kendi cesaretini daha iyi tanıyabilirsin.',
  'İşinde bir kararı uygulama yetkisi aldığında bu yanın daha çok göze çarpar.',
  'Bir grubun niyetini gerçek bir girişime dönüştüren ilk adım senden gelebilir.',
  'Ortada henüz kimsenin göremediği bir hazırlık varken bile bu enerjiyi işine katabilirsin.'
 ]
];
export function scene(angle,house,sign,planet){
 if((angle===60||angle===120)&&soft[planet])return soft[planet][house-1];
 if(angle===90||angle===0)return (angle===90?squares:conjunctions)[house-1]?.[sign%4];
 return ({60:scene60,120:scene120,180:scene180})[angle]?.[house-1];
}
