import {aspectText} from './aspect-stories.js';

// İki açı aynı kişisel gezegenden geçiyorsa birlikte okunabilen örüntüler.
// Anahtarlar gezegen numarası ve açı derecesidir. Açılış sırası önemlidir.
const readings={
 '24/60 29/0':'Bir soruna ilk çözümü bulmanla o çözümden emin olman aynı hızda gerçekleşmeyebilir. Herkes işine geri döndüğünde sen hâlâ ilk açıklamaya uymayan tek ayrıntıyı düşünüyorsun. O ayrıntı, bazen bütün yöntemi yeniden kurmanın anahtarı olur.',
 '29/0 24/60':'Seni araştırmanın içinden çıkaran an, bulduğun açıklamayı sınayabileceğin bir fırsat görmen olabilir. Aklında haftalardır taşıdığın ihtimali bir denemeyle elemek sana yeni bir yön verir.',
 '06/90 03/0':'Yaptığın işin tek bir ayrıntısını hâlâ eksik bulurken bir başkası onda sana özgü bir güzellik görebilir. Beğenildiğini duymakla kendi içine sinmesi arasında zaman olabilir.',
 '03/0 06/90':'En çok da zevkini kattığın işte eleştiriyi ağır duyabilirsin. Sana göre düzeltilmesi gereken ayrıntı bazen başkalarının imzan saydığı şeydir.',
 '02/0 26/90':'Aklındaki fikri çok iyi bildiğin hâlde onu herkesin önünde söylemek için kusursuz bir cümle bekleyebilirsin. Yazıda daha rahat anlattığın şeyin konuşurken gecikmesi buradan gelebilir.',
 '26/90 02/0':'Sözünü bu kadar tartmanın bir nedeni, anlattığın fikrin seni de temsil ettiğini hissetmen olabilir. En zorlandığın eleştiri çoğu zaman en kişisel bulduğun görüşe gelir.',
 '13/0 14/90':'Yakınlarının rahat etmesi için gösterdiğin özen karşılıksız kaldığında kırgınlığını birdenbire dile getirebilirsin. Karşındaki yalnız son itirazı duyar, senin aklında ise haftalardır biriken küçük anlar vardır.',
 '13/90 16/120':'Sevilmek için ne kadar uyum göstereceğini tarttığın anlarda seni rahatlatan şey karşındaki kişinin tutarlılığı olabilir. Ertesi gün yine araması, bir tartışmanın bağı koparmadığını hissettirir.',
 '35/90 36/120':'Birlikte yapabileceklerinizin hayali hızla büyüse de kime gerçekten bağlanacağını zaman içinde seçebilirsin. Güzel bir planın sende kalıcı bir yer edinmesi, küçük sözlerin tutulmasına bağlıdır.',
 '36/0 35/90':'Normalde kolay söz vermeyen yanın, çok sevdiğin birini mutlu etme fırsatı görünce geri çekilebilir. Sonradan o sözün tamamını yerine getirmeyi kendine borç bilirsin.',
 '45/120 46/90':'Hedefe inanmak için pek az şeye ihtiyaç duyarken önüne çıkan ilk gecikme seni beklediğinden fazla zorlayabilir. En çok enerji harcadığın an bazen beklemek zorunda kaldığın andır.',
 '46/90 45/120':'Önüne konan süre seni daralttığında daha geniş bir hedefi hatırlamak hareket alanını geri verebilir. Bugünkü engeli aşamasan da bir sonraki denemenin yolunu görebilirsin.',
 '27/120 26/0':'Başkalarının hemen göremediği bağlantıyı hızla kurarken onu dile getirmek için uzun süre bekleyebilirsin. Bir fikrin ilk kıvılcımıyla onu savunmaya hazır olduğun an birbirinden uzaktır.',
 '04/90 06/90':'Bir yanın hemen harekete geçmek isterken bir yanın hataya yer bırakmamaya çalışabilir. Hızlanmakla kendini durdurmak arasında harcadığın enerji bazen işin kendisini aşar.',
 '06/90 04/90':'Üzerindeki beklentiyi büyüttüğünde kaybettiğin zamanı tek bir hamlede geri almaya çalışabilirsin. Uzun hazırlığın ardından gelen acele, çevrendekilere şaşırtıcı gelebilir.'
};
function id([a,p,k]){return `${a}${p}/${k}`}
export function companionText({aspect,companion}){
 if(!companion)return '';
 return readings[id(aspect)+' '+id(companion)]||aspectText(...companion);
}
