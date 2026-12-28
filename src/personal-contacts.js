import {supports} from './aspect-readings.js';
// Each contact has its own decision, with separate readings for friction and ease.
const contacts={
 "12": [
  "Duyguna sözcük bulmak|Finding words for a feeling",
  "Konuşma sırasında ayrıntıları sıralarken aslında neye kırıldığını sonradan anlayabilirsin. Olayı yeniden anlatmadan önce sende kalan duyguyu tek kelimeyle adlandır.|The facts can crowd out the feeling until later. Name the feeling before retelling events.",
  "Bir duygunun ne zaman değiştiğini tarif etmen karşı tarafın seni anlamasını kolaylaştırır. Konuşmanın tamamını çözmek yerine o ana dön.|Pinpointing when a feeling changed helps others understand. Return to that moment."
 ],
 "13": [
  "Kabul görmek için uyum sağlamak|Accommodating others",
  "Birini memnun etmek için seçtiğin şey kendi ihtiyacını karşılamayabilir. İki kişilik bir plan yaparken kendi tercihini de seçeneklere koy.|Pleasing someone can leave your need unmet. Put your preference on the list too.",
  "İnce bir jestin ne zaman iyi geleceğini sezebilirsin. Değer verdiğin kişinin daha önce sevindiği bir ayrıntıyı yeni bir durumda kullan.|You have a feel for timing a kind gesture. Recall a detail someone appreciated and adapt it."
 ],
 "14": [
  "Kırıldığında neyi savunuyorsun?|What you defend when hurt",
  "Seni inciten bir sözün ardından hızla karşılık vermek isteyebilirsin. İtirazın sözün kendisine mi, başkalarının yanında söylenmesine mi?|A hurtful remark can invite an immediate reply. Was it the wording or the audience that hurt?",
  "Bir rahatsızlığı erken dile getirmek sana hareket alanı açar. Çözüm önermeden önce hangi davranışın durmasını istediğini belirt.|Speaking up early leaves room to act. Identify what needs to stop before offering solutions."
 ],
 "15": [
  "İyi niyetle verilen sözler|Generous promises",
  "Birinin umudu kırılmasın diye yapabileceğinden fazlasını vaat edebilirsin. Verebileceğin desteği tek bir gün ve işle sınamayı dene.|Protecting someone's hopes can lead to overpromising. Try offering one task on a particular day.",
  "Zor bir günde geçmişte işe yarayan bir yolu hatırlatabilirsin. Önce o deneyimle bugünkü durumun ortak yanını bul.|You can recall a way through a hard day. Find what the earlier experience has in common with today."
 ],
 "16": [
  "Dayanıklı görünmenin bedeli|The cost of looking strong",
  "Sakin kaldığında çevrendekiler yükünün hafif olduğunu sanabilir. Yardım gelmesini beklemeden hangi kısmı paylaşmak istediğini söyle.|Composure can make a burden look light. Name the part you want to share.",
  "Belirsiz bir bekleyişi küçük bir düzen kurarak kolaylaştırabilirsin. Bir sonraki haberi ne zaman kontrol edeceğini belirlemek buna örnek.|Structure can make waiting easier. Pick a time to check for the next update."
 ],
 "17": [
  "Beklenmedik bir değişiklik|An unexpected change",
  "Son anda değişen bir program seni planın kendisinden çok seçme hakkını kaybettiğin için rahatsız edebilir. Açık kalan seçenekleri sor.|Last-minute changes can hurt because you lost a choice. Ask what remains open.",
  "Alıştığın ortam değişince kendine yeni bir rahatlama yolu bulabilirsin. Geçici bir yerde hangi küçük alışkanlığı koruduğuna dikkat et.|You can find comfort in unfamiliar surroundings. Notice the small habit you keep even in a temporary home."
 ],
 "18": [
  "Başkasının duygusunu taşımak|Taking on a feeling",
  "Yakınındaki kişinin gerginliğini kendi yaptığın bir şeye bağlayabilirsin. Konuşmadan önce onun hâliyle ilgili neyi gerçekten bildiğini ayır.|Someone's tension can feel like your fault. Separate what you know about it from what you infer.",
  "Bir duyguyu doğrudan anlatmak zor geldiğinde bir resim ya da anı sana yardımcı olur. O görüntünün hangi ayrıntısının seni etkilediğini paylaş.|An image or memory can help express a feeling. Share the detail that moved you."
 ],
 "19": [
  "Bir anının ağırlığı|The weight of a memory",
  "Bugünkü küçük bir olay daha eski bir kırgınlığı hatırlattığında ikisini aynı anda çözmeye çalışabilirsin. Bugün değişmesini istediğin davranış hangisi?|A small incident can revive earlier hurt. Which behaviour needs changing today?",
  "Yoğun bir duygunun altında hangi ihtiyacın olduğunu sabırla araştırabilirsin. Seni neyin rahatlattığına bakmak o ihtiyacı tanımana yardım eder.|You can explore the need beneath a strong feeling. Notice what actually brings relief."
 ],
 "23": [
  "Nazik ve açık konuşmak|Tact and clarity",
  "Kırıcı olmamak için itirazını fazla yumuşattığında öneriyi kabul ettiğin sanılabilir. Ne istediğini söyleyip nezaketini ses tonuna bırak.|Softening disagreement can sound like consent. State the request and let your tone convey warmth.",
  "Bir eleştiriyi karşı tarafın kullanabileceği bir öneriye çevirebilirsin. Değişmesini istediğin kısmı örnekle göster.|You can turn criticism into a usable suggestion. Show the specific change with an example."
 ],
 "24": [
  "Tartışmanın yönü|Where an argument goes",
  "Bir fikrin zayıf noktasını hemen fark ettiğinde karşındakinin asıl önerisini kaçırabilirsin. İtiraz etmeden önce öneriyi kendi sözlerinle özetle.|Spotting a flaw quickly can obscure the proposal. Restate it before objecting.",
  "Tartışmayı uygulanabilir bir denemeye çevirebilirsin. İki görüşü ayıracak gözlemi birlikte seçin.|You can turn debate into an experiment. Pick an observation that distinguishes the two views."
 ],
 "25": [
  "Bir örnekten sonuç çıkarmak|Generalising from examples",
  "İyi anlatılmış bir örnek seni çabuk ikna edebilir. Aynı açıklamanın geçerli olmadığı bir durum aramak fikrini sağlamlaştırır.|A good story can be persuasive. Find a case where the explanation fails.",
  "Karmaşık bir konunun ana fikrini görünür kılabilirsin. Birine öğretirken önce bütünü gösterip sonra tek bir ayrıntıyı birlikte çözün.|You can clarify the big picture. Start with the whole and then explore one detail together."
 ],
 "26": [
  "Hazır olmadan söz almak|Speaking before you feel ready",
  "Yanlış söylemekten çekindiğinde katkını konuşma bitene kadar erteleyebilirsin. Emin olduğun kısmı söyleyip açık kalan noktayı soruya çevir.|Fear of errors can delay speaking. Share what you know and turn uncertainty into a question.",
  "Dağınık bilgileri başkalarının izleyebileceği bir sıraya koyabilirsin. Hazırladığın listeyi ilk kez kullanacak birine vererek dene.|You can organise scattered information. Test your list with a first-time user."
 ],
 "27": [
  "Fikirler arasındaki sıçrama|Connecting ideas",
  "İki konu arasındaki bağı hızla kurduğunda dinleyenler aradaki adımı kaçırabilir. Sonuca gelmeden seni oraya götüren benzerliği anlat.|Fast connections can lose listeners. Explain the similarity that led you there.",
  "Bir alanda öğrendiğin yöntemi başka bir soruna uyarlayabilirsin. İki işte de aynı kalan adımı belirle.|You can transfer a method between fields. Identify the step that stays the same."
 ],
 "28": [
  "İma ile bilgi arasındaki fark|Implication and fact",
  "Birinin ne demek istediğini tahmin ederken boşlukları kendi beklentinle doldurabilirsin. Bir anlaşmayı kapatmadan önce kimin neyi üstlendiğini yaz.|Expectations can fill gaps in what you heard. Record agreed roles before closing a discussion.",
  "Soyut bir düşünceyi akılda kalan bir örnekle anlatabilirsin. Dinleyen kişiden kendi örneğini istemek neyin anlaşıldığını gösterir.|You can illustrate an abstract idea. Ask for another example to check understanding."
 ],
 "29": [
  "Sorunun köküne inmek|Finding the cause",
  "Bir açıklamadaki tutarsızlığı çözmek isterken aynı soruyu farklı biçimlerde sorabilirsin. Hangi cevabın fikrini değiştireceğini belirle.|An inconsistency can invite repeated questions. Decide what answer would change your mind.",
  "Herkes sonuca bakarken sürecin nerede değiştiğini bulabilirsin. Son iki denemeyi karşılaştırıp ayrıldıkları ilk adımı incele.|You can trace where a process changed. Compare the first point of divergence between attempts."
 ],
 "34": [
  "İstek ve karşılık|Desire and response",
  "Bir şeye heveslendiğinde aynı hızda karşılık bekleyebilirsin. Daveti yaptıktan sonra diğer kişinin kendi isteğini tarif etmesine yer aç.|Enthusiasm can invite expectations of an equally fast response. Let the other person describe what they want.",
  "Hoşuna giden bir fikri somut bir davete dönüştürmek sana kolay gelir. Birlikte yapacağınız şeyin bir kısmını da karşı tarafın seçmesine bırak.|You can turn a shared interest into an invitation. Let the other person choose part of it."
 ],
 "35": [
  "Keyfin sınırı|Making room for enjoyment",
  "Güzel bir planı büyütürken hazırlık yükünü artırabilirsin. Başta seni heyecanlandıran kısmı koruyup geri kalanını sadeleştir.|Expanding plans can add burdens. Keep the original delight and simplify the rest.",
  "Başkalarının da katılabileceği bir keyif alanı yaratabilirsin. İlk kez gelen birini sohbete nasıl kattığını fark et.|You can make fun inclusive. Notice how you welcome a newcomer."
 ],
 "36": [
  "İlişkide emek ve karşılık|Effort and affection",
  "İlgiyi hak etmek için hep bir işe yaramak gerektiğini düşünebilirsin. Karşılığında hemen bir iyilik yapmadan sana sunulan desteği kabul etmeyi dene.|You can feel obliged to earn care. Try accepting kindness without returning it immediately.",
  "Küçük bir sözü yıllar içinde sürdürmek sevgini anlatmanın güçlü bir yolu. Aranızda hangisinin hâlâ istekle yapıldığını konuşun.|A small promise kept over time conveys affection. Check which rituals remain welcome."
 ],
 "37": [
  "Kendine ait bir zevk|An independent interest",
  "Bir şeyi sevdiğin için her seferinde aynı şeyi isteyeceğin sanıldığında sıkışabilirsin. Değişen zevkini dile getirmek için eski tercihini kötülemen gerekmez.|Being expected to keep an old preference can feel restrictive. Say what changed without dismissing the past.",
  "Farklı zevkleri bir araya getirdiğinde özgün bir sonuç çıkarabilirsin. İki ayrı ilgi alanının nerede buluştuğunu dene.|Distinct tastes can combine into something original. Try bringing two interests together."
 ],
 "38": [
  "İdeal ile gerçek arasındaki pay|Ideals and reality",
  "Birinde gördüğün güzel bir özelliği henüz tanımadığın yanlarına da yakıştırabilirsin. O kişiyi farklı bir ortamda gözlemlemek ilk izlenimini dengeler.|One appealing quality can colour a whole impression. Observe the person in a different setting.",
  "Bir duyguyu sözsüz anlatan ayrıntıları yakalayabilirsin. Bir hediye seçerken ikinizin bildiği küçük bir anıya dön.|You notice details that convey feeling. Recall a shared memory when choosing a gift."
 ],
 "39": [
  "Yakınlığın yoğunluğu|Intensity and closeness",
  "Bir bağ senin için önem kazandığında belirsizlik daha çok yer kaplayabilir. Güvence ararken karşı tarafın özel alanını koruyan bir istek seç.|Uncertainty can grow with attachment. Ask for reassurance while respecting privacy.",
  "Zor bir konuyu yüzeyde bırakmadan konuşabilirsin. Açıklık kadar diğer kişinin hangi noktada durmak istediğine de dikkat et.|You can sustain a deep conversation. Respect where the other person wants to pause."
 ],
 "45": [
  "İşin kapsamını seçmek|Defining scope",
  "İlk sonuç iyi gelince projeyi hemen genişletmek isteyebilirsin. İkinci hedefi eklemeden önce birincinin sürdürülebildiğini gör.|Early results can prompt expansion. Check that the first goal is sustainable.",
  "Büyük bir hedefi başkalarına cesaret veren bir başlangıca dönüştürebilirsin. İlk haftanın sonunda ne göstereceğinizi belirle.|You can give an ambitious project a motivating start. Define the first week's result."
 ],
 "46": [
  "Engelle karşılaştığında|Working around constraints",
  "Bir onay geciktiğinde bütün iş durmuş gibi hissedebilirsin. Bekleyen izinle ilgisi olmayan bir hazırlığı ayırıp oradan ilerle.|A delay can stall an entire project. Find one step independent of the pending approval.",
  "Sabır isteyen işleri küçük adımlarla sürdürebilirsin. Yavaş ilerlediğin dönemde tamamlanan aşamaları görünür tut.|You can sustain a long task in small steps. Track completed stages during slow periods."
 ],
 "47": [
  "Yöntemi değiştirmek|Changing the method",
  "İşe yaramayan bir kuralla karşılaşınca mevcut yolu bütünüyle bırakmak isteyebilirsin. Geri dönüşü kolay tek bir değişiklikle başla.|A poor rule can tempt you to abandon the process. Try one reversible change.",
  "Beklenmedik bir engel başka bir yöntem bulmanı kolaylaştırır. Çözümü tekrar kullanabilmek için hangi koşulda işe yaradığını kaydet.|Unexpected obstacles can prompt invention. Record the conditions that made your solution work."
 ],
 "48": [
  "Enerjini nereye veriyorsun?|Directing your energy",
  "Amacı belirsiz bir görev seni işin büyüklüğünden fazla yorabilir. Teslim edeceğin şeyin kimin hangi sorununu çözeceğini öğren.|A vague task can drain more than a large one. Ask whose problem the result solves.",
  "Bir hayali uygulanabilir bir denemeye dönüştürebilirsin. Elindeki araçlarla bugün hangi bölümünü gösterebileceğini seç.|You can turn a vision into a trial. Choose what you can demonstrate with today's tools."
 ],
 "49": [
  "Israrın bedeli|The cost of persistence",
  "Zor bir işi bırakmamak için harcadığın güç diğer hedeflerini gölgeleyebilir. Devam kararını hangi koşulda yeniden tartacağını baştan belirle.|Persistence can crowd out other aims. Decide when to reconsider the effort.",
  "Karmaşık bir sorunda en etkili müdahale noktasını bulana kadar çalışabilirsin. Sonucu değiştiren adımı ayırıp gereksiz çabayı azalt.|You can persist until you find leverage. Isolate the decisive step and reduce unnecessary effort."
 ],
 "01": [
  "İçine sinen hedef|A goal that feels right",
  "İstediğin bir değişiklik gündelik huzurunu bozacaksa kararsız kalabilirsin. Teklifin en parlak anını değil, sıradan bir haftanı nasıl değiştireceğini düşün.|A welcome change can still unsettle daily life. Picture an ordinary week under the new arrangement.",
  "Seni heyecanlandıran bir hedefi günlük düzenine katmak sana kolay gelir. Hangi alışkanlığı kendiliğinden sürdürdüğün, gerçekten ne istediğini gösterir.|You can build an exciting goal into your day. The habit you maintain unprompted reveals what matters."
 ],
 "02": [
  "Fikrinle arana mesafe koymak|Distance from an idea",
  "Önerine gelen bir itirazı kendi yetkinliğinin sorgulanması gibi duyabilirsin. Aynı öneriyi bir başkası yapsaydı neyi değiştireceğini düşün.|An objection can sound like a judgement of your ability. What would you change if someone else proposed it?",
  "Bir fikri savunurken dayandığın gerekçeyi açıkça anlatabilirsin. Seni ikna eden kanıtın hangi durumda yetersiz kalacağını da söylemek tartışmayı derinleştirir.|You can explain the reasoning behind an idea. Say when that evidence would no longer suffice."
 ],
 "03": [
  "Beğenilmek ve kendi zevkin|Approval and taste",
  "Ortamın beğenisini hızla sezdiğinde ilk tercihini geri çekebilirsin. Bir çalışmanın ilk hâlini sakla ve gelen önerilerin hangilerinin onu gerçekten iyileştirdiğine bak.|Reading the room can make you set aside your own taste. Keep the first draft to see which suggestions improved it.",
  "Neyi neden sevdiğini anlatırken başkalarına da yeni bir bakış sunarsın. Seçtiğin iki örnekte ortak olan ayrıntı kişisel tarzının ipucudur.|Explaining your taste can open a new perspective. Look for the detail shared by two favourites."
 ],
 "04": [
  "Kendi adına girişim almak|Taking initiative",
  "Bir işe yetkin kararlaştırılmadan başlayınca sonradan onay beklemek seni zorlayabilir. İlk adımı atmadan önce hangi kararı tek başına verebileceğini netleştir.|Starting before authority is clear can leave you waiting for approval. Check which decision is yours first.",
  "İlk adımın belirsiz olduğu işlerde küçük bir deneme başlatabilirsin. Herkesi aynı fikre ikna etmeden de neyin işe yaradığını gösterebilirsin.|A small trial helps when nobody sees how to begin. Demonstrate what works before asking everyone to agree."
 ],
 "05": [
  "Bir fırsatın gerçek boyutu|Sizing up an opportunity",
  "Bir teklifte öğrenebileceğin şeyleri görünce gereken zamanı eksik hesaplayabilirsin. Kabulden önce vazgeçmen gerekecek diğer işi de adlandır.|Excitement about learning can obscure the time required. Identify what accepting would displace.",
  "Başkalarının dar gördüğü bir görevden yeni bir uzmanlık çıkarabilirsin. Bir sonraki işi seçerken bu deneyimi başka nerede kullanabileceğini sor.|A narrow task can teach you a wider skill. Ask where else the experience will transfer."
 ],
 "06": [
  "Başarıyı neyle ölçüyorsun?|Your standard for success",
  "Bir işi bitirdiğinde gözün eksiklere kayıyorsa başlangıçtaki ölçütleri yeniden oku. Sonradan eklediğin hedefi eski emeğinin değerlendirmesine katma.|If flaws stand out at completion, reread the original criteria. Keep new ambitions separate from past performance.",
  "Sabır isteyen bir konuda gelişimini adım adım izlemek seni motive eder. Aynı işi ilk yaptığın örnekle sonuncuyu karşılaştırmak bunu görünür kılar.|Tracking gradual progress can sustain motivation. Compare an early attempt with the latest one."
 ],
 "07": [
  "Kuralları yeniden düşünmek|Revisiting rules",
  "Bir kuralın nedenini göremediğinde bütün düzeni değiştirmek isteyebilirsin. Önce o kural kalkarsa kimin işinin zorlaşacağını öğren.|An unclear rule can make you want to change the system. Find out whom it protects first.",
  "Alışılmış bir yöntemin kısa yolunu bulduğunda başkalarının da kullanmasını sağlayabilirsin. Eski ve yeni yolu aynı görevde dene.|A shortcut you discover can help others. Test both methods on the same task."
 ],
 "08": [
  "Özendiğin hayatın görünmeyen tarafı|The hidden side of an aspiration",
  "Hayranlık duyduğun birinin işini kendi hedefin sanabilirsin. O kişinin görünmeyen hazırlık saatlerini de geçirmek isteyip istemediğini düşün.|Admiration can turn someone else's work into your goal. Would you enjoy the unseen preparation too?",
  "Zihninde canlandırdığın bir ihtimali başkalarına anlatmak sana yön verir. Bir örnek taslak hazırla ve hangi kısmın hâlâ belirsiz kaldığını gör.|Sharing a vision helps give it shape. A rough sketch reveals what remains unclear."
 ],
 "09": [
  "Yön değiştirme hakkın|Changing course",
  "Çok emek verdiğin bir işi bırakmak yenilgi gibi hissedilebilir. Bugün aynı bilgiyle ilk kez karar versen o işi yine seçer miydin?|Leaving a major investment of effort can feel like defeat. Would you choose it today?",
  "Bir aksilikten sonra hangi kısmın baştan kurulacağını ayırt edebilirsin. Baştan başlamadan önce korumak istediğin tek sonucu belirle.|After a setback you can identify what needs rebuilding. Choose one result to preserve."
 ]
};
export function personalContacts(main,limit,en){
 const remaining=main.filter(([a])=>a<5);
 const selected=[],used=new Set();
 // Prefer distinct personal concerns among equally close contacts.
 while(remaining.length&&selected.length<limit){
  const best=remaining[0][3];
  const index=remaining.findIndex(([a,p,,orb])=>!used.has(a)&&!used.has(p)&&orb<=best+2);
  const [[a,p,k]]=remaining.splice(Math.max(0,index),1);
  used.add(a);used.add(p);
  const [title,hard,easy]=contacts[String(a)+p];
  selected.push({a,p,title:title.split('|')[+en],text:(supports(a,p,k)?easy:hard).split('|')[+en]});
 }
 return selected;
}
