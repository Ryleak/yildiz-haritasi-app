// Güneş'ten Satürn'e, Koç'tan Balık'a. Dış gezegenlerin burcu tek başına kişilik sayılmaz.
const lines=[
[
'Yeni bir işin ilk kararını kendin verdiğinde, ortaya çıkan sonucu sahiplenmen kolaylaşır.',
'Yıllar önce başladığın bir şeyin hâlâ hayatında yer tutması sana kim olduğunu hatırlatır.',
'Birden çok çevreye girip çıkarken her birinde kişiliğinin başka bir yanını keşfedebilirsin.',
'Bir yere ait olduğunu hissettiğinde orada kendi izini bırakma isteğin canlanır.',
'Kendi üslubunu kattığın bir işin kime ait olduğunun bilinmesi senin için anlam taşır.',
'Birinin hayatında neyi kolaylaştırdığını görebildiğinde yeteneğine duyduğun güven artar.',
'İki kişinin de içine sinen bir yol bulduğunda kendi karar gücünü daha iyi fark edebilirsin.',
'Bir meselenin kimsenin konuşmadığı tarafına girebildiğinde kendini daha sahici hissedebilirsin.',
'Bugün uğraştığın şeyin seni ileride nasıl bir hayata götüreceğini görmek hevesini besler.',
'Başladığın bir işi yıllar sonra kendi ayakları üzerinde durur hâlde görmekten gurur duyabilirsin.',
'Çevrende ilk kez senin dile getirdiğin bir düşüncenin zamanla kabul görmesi sana cesaret verir.',
'Kendi hikâyende başkalarının da kendinden bir parça bulması sana derin bir tatmin verebilir.'
],[
'Canını sıkan şeye hemen karşılık verebildiğinde duygun da daha çabuk yatışabilir.',
'Bildiğin bir yerde alıştığın bir ses duymak, değişimle geçen bir günün ardından içini rahatlatabilir.',
'İçinde olup biteni birine anlatmak duygularını sıraya koymana yardım eder.',
'Kiminle aynı sofraya oturduğun, o gün kendini ne kadar evinde hissettiğini değiştirebilir.',
'Özen gösterdiğin bir ayrıntının fark edilmesi, günler sonra bile içini ısıtabilir.',
'Belirsiz bir günde hiç değilse sıradaki işi bilmek sana nefes aldırır.',
'Bir anlaşmazlığın ardından iki tarafın da dinlendiğini görmek sana huzur verir.',
'Yakınındaki birinin senden zor bir gerçeği saklamadığını bilmek seni rahatlatabilir.',
'Bir yerden bunaldığında başka bir ihtimalin hâlâ açık olduğunu hatırlamak iyi gelir.',
'Zor bir günde sana güvenen birinin olması, kendi duygularını toparlamana yardım edebilir.',
'Ne zaman geri döneceğine kendin karar verebildiğinde insanlara yakın kalmak kolaylaşır.',
'Açıklamaya gücünün kalmadığı bir şeyi birinin sezmesi sana yalnız olmadığını hissettirebilir.'
],[
'Konuşurken ilk söylediğin şey çoğu zaman sonuçtur. Oraya nasıl vardığını sonra anlatırsın.',
'Bir fikrin aklına yatması için gerçek bir örnek görmek isteyebilirsin. Yerleşen bilgiyi kolay unutmazsın.',
'Birinin yarım bıraktığı cümle zihninde birkaç ayrı ihtimale açılabilir.',
'Bir bilgiyi öğrendiğin günü ve onu sana kimin anlattığını birlikte hatırlayabilirsin.',
'Bir konuyu anlatırken olayın can alıcı anını seçip dinleyeni oraya götürebilirsin.',
'Bir açıklamada hangi basamağın atlandığını hızla fark edebilirsin.',
'Fikrini söylerken karşındaki kişinin itirazına da kendi cümlende yer açabilirsin.',
'Bir konuşmada söylenmeyen ayrıntı, açıkça anlatılanlardan daha çok ilgini çekebilir.',
'Bir ayrıntıyı kavradığında zihnin hemen onun hangi büyük soruya cevap verdiğine gider.',
'Bir öneriyi dinlerken daha ilk dakikalarda hangi sırayla uygulanacağını düşünmeye başlayabilirsin.',
'Herkes aynı varsayımdan yola çıktığında aklına önce o varsayımın değiştiği bir ihtimal gelebilir.',
'Doğru benzetmeyi bulduğunda uzun uzun tarif edemediğin bir deneyimi anlaşılır kılabilirsin.'
],[
'Beğenini saklamadan ilk adımı atabilmek sana çekici gelir.',
'Birinin zevkini küçük gündelik seçimlerinden okuyabilir, onunla aynı rahatlığı arayabilirsin.',
'Bir sohbetin saatler sonra bile aklında kalan kıvraklığı, o kişiyi yeniden görmek istemene yetebilir.',
'Sevdiğin birinin çok önce söylediği küçük bir isteği hatırlamak sana yakınlık verir.',
'İkinize özel bir günü özenle hazırlamak sevgini göstermenin en keyifli yollarından biri olabilir.',
'Karşındaki kişinin hayatını kolaylaştıracak bir ayrıntıyı sezmen, ilgini nasıl gösterdiğini anlatır.',
'Bir seçim yaparken ikinizin zevkinin de ortaya çıkan şeyde görünmesini isteyebilirsin.',
'Birine bağlandığında aranızdaki özel dünyanın başkalarının bakışından uzak kalmasını önemseyebilirsin.',
'Birlikte öğrendiğiniz yeni bir şey, aranızdaki ilk heyecanı yeniden uyandırabilir.',
'Sevdiğin kişinin uzun vadeli kararlarında sana yer açması, duyduğun güveni büyütür.',
'Bir ilişkide en rahat hissettiğin anlar, tuhaf bulduğun bir fikri bile çekinmeden paylaşabildiğin anlardır.',
'Birinin neye özlem duyduğunu sezdiğinde onun için küçük bir hayali gerçekleştirmek isteyebilirsin.'
],[
'Harekete geçmek için gereken cesareti bazen ilk hamlenin içinde bulursun.',
'Başlangıçta hızını ölçüp sonra aynı çabayı uzun süre sürdürebilirsin.',
'Bir yol kapandığında aynı hedefe başka bir yoldan ulaşmayı düşünmek enerjini geri getirir.',
'Kendin için söylemekte zorlandığın bir itirazı sevdiğin biri için hiç beklemeden dile getirebilirsin.',
'Sorumluluğu sana ait bir işte kendi tarzını gösterebilmek seni harekete geçirir.',
'Küçük bir aksaklık gördüğünde elin hemen onu düzeltmeye gidebilir.',
'Karşındaki kişinin ne yapacağını görmek, bir sonraki hamleni belirlemende etkili olabilir.',
'Gücünü ne zaman ortaya koyacağını seçebilir, uzun bir hazırlığın ardından tek bir kararlı hamle yapabilirsin.',
'Ulaşmak istediğin yer gözünde canlandığında yoldaki güçlükleri göze alman kolaylaşır.',
'Bir işi bitirmek için bugünkü gücünün ne kadarını yarına saklayacağını iyi tartabilirsin.',
'Birlikte hareket eden insanların arasında kendine özgü bir görev bulduğunda hızlanırsın.',
'Birinin yükünü hafifletebileceğini gördüğünde ertelediğin bir işe enerji bulabilirsin.'
],[
'İlk kez tek başına üstlendiğin bir görev, neleri öğrenebileceğine dair fikrini genişletebilir.',
'Elindeki imkânların zamanla neye dönüşebileceğini görmek sana güven verir.',
'Bir alanda duyduğun fikri diğerine taşıyarak hiç beklemediğin bir öğrenme fırsatı yakalayabilirsin.',
'Birinin sana açtığı kapıyı sonradan başka birine açmak isteyebilirsin.',
'Bir yeteneği herkesin önünde sergilemek başkalarına da cesaret verebilir.',
'Bir yöntemi biraz daha iyi hâle getirmenin birçok kişiye yarayacağını gördüğünde yeni bir ufuk açılır.',
'İki tarafın tek başına ulaşamayacağı bir sonuca birlikte varması sana ilham verir.',
'İnsanların açıkça konuşmadığı bir konuyu araştırdıkça dünya görüşün değişebilir.',
'İnandığın bir düşünceyi başka bir kültürün içinde sınamak isteyebilirsin.',
'Bir fırsatı kalıcı kılmanın yolunu, o alanda yıllarını geçirmiş birinden öğrenebilirsin.',
'Bilgiyi serbestçe paylaşan bir topluluk ufkunu tek bir hocadan daha çok genişletebilir.',
'Birinin yaşadığı güçlüğü içeriden anlamaya çalışırken ona nasıl yol gösterebileceğini de keşfedebilirsin.'
],[
'Öne çıkmak için kendini bütünüyle hazır hissetmeyi beklediğinde ilk adım ağırlaşabilir.',
'Elindekini korumak için kurduğun düzen zamanla ne kadar risk alabileceğini de belirler.',
'Bir konuda söz almadan önce kullandığın kelimeleri birkaç kez tartabilirsin.',
'Yakınlarının yükünü taşımayı erken üstlendiğinde kendi ihtiyacını dile getirmek zaman alabilir.',
'Bir emeğini ortaya koymadan önce onu en sert eleştirecek kişinin gözünden inceleyebilirsin.',
'Koyduğun kalite ölçüsünü kendine de uyguladığında küçük bir kusuru geride bırakmak zorlaşabilir.',
'Bir söz verdiğinde iki tarafın da yükünü hesaba katman, kararı yavaşlatabilir.',
'Güvendiğin birine bile hangi bilgiyi ne zaman açacağını uzun uzun düşünebilirsin.',
'Yıllardır inandığın bir fikrin dayanağını yeniden araştırma ihtiyacı duyabilirsin.',
'Yetki aldığında uzun vadede hesabını verebileceğin kararlarla ilerlemek istersin.',
'Bir grubun kurallarını benimsemek için o kuralların kimi koruduğunu görmek isteyebilirsin.',
'Bir başkasına yardım ederken kendi sınırını nerede çizeceğini deneyimle öğrenebilirsin.'
]];
export function signStory(b,p){
 return lines[p]?.[Math.floor(b.x[p]/30)];
}
