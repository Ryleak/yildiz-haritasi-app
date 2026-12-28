import {sign} from './evidence.js';

const content={
 married:[
 ['Evliliğinde nasıl bir yuva istiyorsun?|What makes a home feel right in your marriage?',
 'Evde bir şey seni rahatsız ettiğinde beklemek yerine hemen değiştirmek istersin. Eşinin fikrini almadan başladığın bir düzenleme sana kolaylık, ona kendi alanının daralması gibi gelebilir.|When something at home bothers you, you want to change it immediately. Rearranging a space before consulting your spouse can feel practical to you and intrusive to them.',
 'Evlilikte kendini evinde hissetmen için bazı alışkanlıkların yerli yerinde kalması önemli. Eşin için küçük bir program değişikliği, senin için gün boyu beklediğin dinlenme saatinin kaybı anlamına gelebilir.|Familiar rituals help you feel at home in your marriage. A small change of plan for your spouse can cost you a quiet hour you looked forward to all day.',
 'Evde fikrini rahatça söyleyebildiğinde eşine de daha yakın hissedersin. Bir aile ziyaretini son anda öğrenmek, programın uygun olsa bile sana danışılmadığı için canını sıkabilir.|Feeling free to speak at home brings you closer to your spouse. Hearing about a family visit at the last minute can sting even when you are free, because nobody asked.',
 'Eşinle paylaştığın evde sana tanıdık gelen küçük alışkanlıkları yaşatmak istersin. Senin için sevgi göstergesi olan sık aile ziyaretleri, eşin için dinlenme zamanından vazgeçmek anlamına gelebilir.|You want to keep familiar rituals alive in your marriage. Frequent family visits can mean affection to you and a loss of quiet time to your spouse.'],
 ['Eşinle aranızdaki heyecanı ne besliyor?|What keeps affection alive in your marriage?',
 'Eşinin seni hâlâ şaşırtabildiğini görmek hoşuna gider. Her buluşmayı sen planladığında keyifli bir akşamın sonunda bile “Bir kez de o teklif etse” diye düşünebilirsin.|You enjoy being surprised by your spouse. When every outing takes your initiative, the pleasure of the day can come with a quiet wish to be invited too.',
 'Eşinle acele etmeden geçirdiğin zaman aranızdaki sıcaklığı besler. Yan yana otururken bile sıradaki işi düşünüyorsan, günün sonunda birlikte pek az vakit geçirmiş gibi hissedebilirsin.|Unhurried time with your spouse keeps affection alive. Sitting together while thinking about the next task can leave you feeling you barely saw each other.',
 'Eşinle birbirinizi hâlâ merak ettiğiniz anlarda yakınlık hissedersin. Konuşmalar alışverişe ve yapılacak işlere sıkışınca, gün boyu mesajlaşsanız bile onu özleyebilirsin.|Curiosity keeps you close to your spouse. When every exchange is about errands, you can miss each other despite texting all day.',
 'Eşinin uzun zaman önce anlattığın küçük bir ayrıntıyı hatırlaması sana sevildiğini hissettirir. Yıldönümünden çok, sıradan bir günde gözündeki yorgunluğu fark etmesi aklında kalır.|When your spouse remembers a detail from an old conversation, you feel loved. A moment of care on an ordinary tiring day stays with you longer than an anniversary.'],
 ['Evliliğinde günlük yük nasıl paylaşılır?|How do you divide everyday work in your marriage?',
 'Bekleyen bir işi görmek seni hemen harekete geçirir. Eşin işe koyulana kadar sen bitirmiş olunca, hızın bir süre sonra her şeyin senden beklenmesine yol açabilir.|You clear pending tasks quickly. Finishing before your spouse gets started can gradually turn your speed into an expectation that you will handle everything.',
 'Evde bir işi kimin ne zaman yapacağını bilmek zihnini rahatlatır. Eşin işi farklı bir yöntemle tamamladığında yeniden el atman ikinizin de emeğini artırır.|Knowing who does what at home frees your attention. Redoing a task because your spouse used a different method costs both of you effort.',
 'Eşinle günün akışını konuşmak sana iyi gelir. Yine de kimin neyi hatırlaması gerektiğini yalnız sen takip ediyorsan iş bölümü kâğıt üzerinde eşit kalır.|Comparing daily plans with your spouse helps you settle. If only you keep track of what needs remembering, the division of work is equal only on paper.',
 'Eşinin yorgunluğunu sezdiğinde kendi işlerini erteleyip onunkileri üstlenmeye yatkınsın. Sessizce yaptığın bu değişiklik kalıcı hâle gelince senin neye yetişemediğin görünmez olur.|You put your own work aside when you sense your spouse is tired. If that quiet adjustment becomes permanent, your unfinished tasks go unnoticed.'],
 ['Eşinle önemli kararları nasıl alıyorsun?|How do you make big decisions with your spouse?',
 'Evlilikte anlaşmazlık çıktığında konuyu hemen açıklığa kavuşturmak istersin. Eşin düşünmek için ara istediğinde bunu geri çekilme sayarsan çözüm ararken tartışmayı hızlandırabilirsin.|You want to settle disagreements in your marriage promptly. Reading a request for thinking time as withdrawal can make you push harder just when your spouse needs a pause.',
 'Eşinin verdiği sözün günlük hayatta karşılığını görmek sana güven verir. Bir karar sık sık ertelendiğinde seni asıl yoran, kendi planını da belirsiz bırakmak zorunda kalmandır.|Seeing your spouse follow through gives you confidence. Repeated delays weigh on you because they leave your own plans unsettled too.',
 'Evliliğinde bir kararın adil gelmesi, iki tarafın da fikrini rahatça değiştirebilmesine bağlı. Huzuru korumak için aceleyle kabul ettiğin bir öneriye sonradan itiraz etmekte zorlanabilirsin.|A fair decision in your marriage leaves room for both of you to change your minds. Agreeing early to keep the peace can make it harder to raise a concern later.',
 'Eşinle farklı düşündüğünüzde bile onun seni desteklediğini hissetmek istersin. Sen kırgınlığını anlatırken konuşma doğrudan çözüme geçerse kendi sözünün yarım kaldığını hissedebilirsin.|You want to feel that your spouse is on your side even when you disagree. A quick jump to solutions can leave you feeling unheard when you are explaining a hurt.'],
 ['Eşinle para ve mahremiyet sınırların nerede?|Where do you draw the line around money and privacy?',
 'Ortak bir harcama gerektiğinde çabuk karar vermek sana rahatlık verir. Eşinin de aynı riski almaya hazır olduğunu varsaymak, iyi niyetle başladığın bir işi gerilime dönüştürebilir.|A quick decision on a shared expense feels reassuring to you. Assuming your spouse is equally ready for the risk can turn a helpful gesture into tension.',
 'Evlilikte bütçenin nasıl kullanıldığını bilmek sana güven verir. Her küçük harcama için hesap vermek zorunda hissettiğinde ise kendi kazancın üzerindeki söz hakkını sorgularsın.|Knowing how the household budget works reassures you. Having to account for every small purchase can leave you questioning your say over your own income.',
 'Eşinle para konusunda neyi özel tutup neyi paylaşacağınızı açıkça konuşmak istersin. Bir borcun sonradan öğrenilmesi, tutarı küçük olsa bile aranızdaki açıklığı sorgulatabilir.|You want to agree with your spouse on what stays private and what must be shared. Finding out about a debt late can hurt trust regardless of the amount.',
 'Eşine zorlandığın bir konuyu açtığında bunun aranızda kalacağına güvenmek istersin. Aileden birine iyi niyetle danışılması bile sana kendi hikâyen üzerindeki söz hakkını kaybetmiş gibi hissettirebilir.|When you confide in your spouse, you need to trust that it stays between you. Even well-meant advice from a relative can feel like losing control of your own story.']
 ],
 dating:[
 ['İlişkinde özel alanını nasıl koruyorsun?|How do you protect personal space while dating?',
 'Partnerini kendi hayatına hızla dahil etmek istersin. Birlikte geçirilen her boş gün başlangıçta keyif verirken, kendi başına yapmak istediğin şeylere zaman kalmadığında huzursuz olabilirsin.|You like including your partner in your life quickly. Sharing every free day feels exciting until little time remains for your own interests.',
 'Kendi düzenin bozulmadan partnerine yer açabildiğinde rahatlarsın. Nerede ve ne zaman görüşeceğinizi önceden bilmek, birlikte geçirdiğin zamanı daha keyifli kılar.|You relax when you can make room for your partner while keeping familiar routines. Knowing where and when you will meet helps you enjoy that time.',
 'Partnerinin arkadaşlarınla ve ailenle nasıl iletişim kurduğunu merak edersin. Seni ilgilendiren özel bir konunun o çevrede konuşulması ise seni hazırlıksız yakalayabilir.|You are curious about how your partner relates to your circle. A private matter coming up around friends or relatives can catch you off guard.',
 'Partnerine kendi dünyanı açman için yanında dinlenebildiğini hissetmen gerekir. Sessiz bir akşamı rahatça paylaşmak, sana kalabalık bir aile buluşmasından daha çok şey anlatır.|You need to feel at ease before opening your world to your partner. A comfortable evening in silence tells you more than a large family gathering.'],
 ['Partnerine ilgini nasıl gösteriyorsun?|How do you show interest in your partner?',
 'Partnerini heyecanlandığın bir plana çağırmak sana doğal gelir. Arka arkaya hep sen teklif götürüyorsan ilginin karşılıklı olup olmadığını düşünmeye başlayabilirsin.|You like inviting your partner into plans that excite you. If every invitation comes from you, you can start wondering whether the interest is mutual.',
 'Partnerinin sevdiği küçük ayrıntıları hatırlar, buluşmaları ona göre düşünürsün. Aynı özeni görmediğinde kırgınlığını davetleri azaltarak belli edebilirsin.|You remember your partner’s tastes when planning time together. If the care feels uneven you can find yourself suggesting fewer dates.',
 'Aklından geçen komik bir ayrıntıyı partnerine göndermek senin için yakınlaşmanın bir yolu. Kısa bir cevabı ilgisizlik saymadan önce yüz yüze paylaştığınız anları da düşün.|Sharing a funny observation is a way you reach out to your partner. Consider how you feel together in person before reading a brief reply as disinterest.',
 'Partnerinle paylaştığın anlara kolayca anlam yüklersin. Sana özel gelen bir akşamın onun için ne ifade ettiğini merak ettiğinde bunu kendi yorumunla doldurabilirsin.|Shared moments quickly become meaningful to you. When you wonder what a special evening meant to your partner, it is easy to fill the gap with your own reading.'],
 ['İlişkine zaman ayırırken neyi gözetiyorsun?|How do you make time for your relationship?',
 'Partnerinle görüşmek için son anda plan değiştirmeye açıksın. Karşı tarafın da aynı hızda hazırlanmasını beklediğinde aranızda gereksiz bir telaş doğabilir.|You are open to last-minute changes to see your partner. Expecting them to get ready just as quickly can put you both under pressure.',
 'Düzenli görüşmek sana istikrar duygusu verir. Planınız değiştiğinde yeni bir gün belirlenmeden konunun kapanması, programını kurmanı zorlaştırır.|Regular time together gives you stability. When plans change without a new date, it is hard for you to arrange the rest of your week.',
 'Partnerinle gün içinde kısa da olsa haberleşmek seni rahatlatır. Yoğun bir günde yanıt geciktiğinde zihninde kurduğun ihtimaller dikkatini dağıtabilir.|Brief check-ins with your partner help you settle. Waiting for a reply on a busy day can let speculation take over your attention.',
 'Partnerinin ihtiyacını sezdiğinde kendi dinlenme vaktinden vazgeçebilirsin. Buluşma sonunda kendini sürekli yorgun buluyorsan ilişkinin temposu sana ağır geliyor demektir.|When you sense a need, you can give up your own rest. Consistent exhaustion after dates is a reason to look at the pace of your time together.'],
 ['İlişkinin yönü konusunda ne bekliyorsun?|What do you expect from this relationship?',
 'Partnerinle ilişkinin yönünü açıkça konuşmak istersin. Sorduğun anda kesin bir yanıt beklemek, henüz üzerinde düşünülmemiş bir söz almanla sonuçlanabilir.|You want clarity about where this relationship is going. Pressing for an answer immediately can lead to a promise your partner has yet to think through.',
 'Bağlılığı partnerinin planlarında sana düzenli yer açmasından anlarsın. Arada bir yapılan büyük bir jest, son anda değişen planların sende bıraktığı belirsizliği gidermeyebilir.|You recognise commitment when your partner regularly makes room for you. One grand gesture can leave the uncertainty of last-minute changes untouched.',
 'Aynı ilişkiyi nasıl tanımladığınızı bilmek senin için önemli. Partnerinle gelecekten söz ederken aynı kelimelerle farklı beklentiler anlatabilirsiniz.|It matters that you know how each of you describes this relationship. Your words about the future can sound alike while your expectations differ.',
 'Partnerinin anlaşmazlıktan sonra yeniden iletişim kurma biçimi sana bağlılık hakkında çok şey söyler. Kırıldığında ilk adımı hep ötekinden beklemek aranızdaki mesafeyi uzatabilir.|How your partner reconnects after a disagreement tells you a lot about commitment. Waiting for them to reach out every time you feel hurt can prolong the distance.'],
 ['Partnerine neyi ne zaman açıyorsun?|What do you share with your partner and when?',
 'Yakınlık arttığında ortak bir planın masrafını da hemen üstlenebilirsin. Daha sonra aynı katkıyı partnerinden beklediğinde onun bundan haberi olmadığını fark edebilirsin.|As closeness grows, you can be quick to cover shared costs. Later you can discover that your partner never knew you expected the same in return.',
 'Partnerinle bir masrafı paylaşırken üstleneceğin tutarı önceden bilmek istersin. Sırf plan bozulmasın diye bütçeni zorlamak, buluşmadan aldığın keyfi azaltır.|You want to know your part of a shared cost in advance. Stretching your budget to keep a plan alive takes pleasure out of the date.',
 'Özel bir konuşmanın kimlerle paylaşılabileceğini bilmek sana güven verir. Partnerinin yakın arkadaşına anlattığı bir ayrıntıyı tesadüfen duymak, anlatma isteğini azaltabilir.|You want to know who can hear the details of a private conversation. Discovering what a partner told a friend by chance can make you reluctant to open up.',
 'Kendini hazır hissettiğinde partnerine derin bir güvenle açılırsın. Daha sonra bir anlaşmazlıkta o konunun nasıl ele alındığı senin için çok belirleyicidir.|You confide deeply in your partner when you feel ready. The way a confidence is treated in a later disagreement matters greatly to you.']
 ],

 single:[
 ['Kendi evinde hangi düzen sana iyi gelir?|What helps you feel at home on your own terms?',
 'Evinde istediğin an bir şeyleri değiştirebilmek seni rahatlatır. Birinin programına uyum sağlarken en çok bu serbestliği özleyebilirsin.|The freedom to change things at home whenever you like helps you relax. Adapting to someone else’s schedule can make you miss that freedom.',
 'Sana ait bir köşenin ve gün içinde değişmeyen küçük alışkanlıkların olması huzur verir. Birinin hayatına girmesiyle bunlardan vazgeçmek zorunda hissetmek seni tedirgin eder.|A space of your own and familiar rituals bring comfort. Feeling expected to give them up for someone else puts you on edge.',
 'Evinde istediğin zaman bir dostunu ağırlamak kadar, kapını kapatıp kendi başına kalmayı da seversin. Kiminle ne kadar zaman geçireceğine sen karar vermek istersin.|You enjoy having friends over and closing the door to be alone in equal measure. You want a say in who gets your time.',
 'Kendini evinde hissettiğin yer, kimseye nasıl olduğunu açıklamak zorunda kalmadan dinlenebildiğin yerdir. Yakınlarınla arandaki sınırlar bu huzuru doğrudan etkiler.|You feel at home where you can rest without explaining your mood. Boundaries with those close to you directly affect that comfort.'],
 ['İlgini ne uyandırıyor?|What catches your interest?',
 'Bir şey denemek için başkasının davetini beklemezsin. Birine ilgi duyduğunda da ilk adımı kolay atarsın. Karşılık görüp görmediğini anlamak için diğer kişinin de sana yaklaşmasına zaman bırak.|You rarely wait for an invitation to try something. When someone interests you, taking the first step comes easily. Leave room to see whether they reach out too.',
 'Hoşuna giden bir şeye tekrar tekrar vakit ayırmaktan keyif alırsın. Birine karşı ilgin de birlikte geçirdiğin sıradan anlarda rahat ettikçe derinleşir.|You take pleasure in returning to a favourite activity. Interest in someone deepens as you feel at ease in ordinary moments together.',
 'Yeni bir fikirle karşılaşmak ve bunu biriyle paylaşmak seni canlandırır. Saatlerce süren bir sohbetin ardından karşındaki kişiyi mi, konuyu mu merak ettiğine bak.|You light up when you discover an idea and can share it. After a long conversation, notice whether you are curious about the person or the subject.',
 'Bir şarkı ya da ortak bir anı sende güçlü bir yakınlık hissi uyandırabilir. Birini tanırken o anın güzelliğiyle kişi hakkında gerçekten bildiklerini ayırmak sana iyi gelir.|A song or a shared memory can bring a strong sense of closeness. Take time to distinguish a beautiful moment from what you actually know about someone.'],
 ['Kendi zamanını nasıl koruyorsun?|How do you protect your own time?',
 'Boş bir saat bulduğunda aklına gelen ilk planı uygulamak istersin. Üst üste davet kabul ettiğinde kendine ayırmayı düşündüğün zaman hızla tükenir.|You like acting on an idea as soon as an hour opens up. Accepting several invitations at once quickly uses up time you meant to keep for yourself.',
 'Günün belli saatlerini kendine ayırmak işini ve dinlenmeni dengeler. Son anda yapılan teklifleri kabul ederken bunun ertesi günkü düzenini nasıl etkileyeceğini düşünürsün.|Setting aside regular time for yourself balances work and rest. Last-minute invitations make you think about how tomorrow will feel.',
 'Gün içinde insanlarla temas etmek sana iyi gelir. Fakat her mesaja hemen dönmek, uzun süredir yapmak istediğin bir iş için bölünmeden vakit ayırmanı zorlaştırır.|Contact with others brightens your day. Answering every message immediately makes it harder to give a personal project uninterrupted time.',
 'Yakınlarının ihtiyacını kendi planının önüne kolayca koyarsın. Boş göründüğün bir günün aslında toparlanmak için ayırdığın bir gün olduğunu söylemekte zorlanabilirsin.|You readily put the needs of loved ones ahead of your plans. It can be hard to explain that a day that looks free is a day you need for recovery.'],
 ['Bir bağ kurmak istersen neye dikkat edersin?|What matters to you if you choose a relationship?',
 'Ne istediğini saklamadan söyleyebilen birine güvenmen kolaylaşır. Birini tanırken ilk anlaşmazlıkta ikinizin de kendi fikrini rahatça savunabilmesi sana çekim kadar önemli gelir.|You trust someone who can say what they want. Feeling free to disagree when getting to know each other matters to you as much as attraction.',
 'Birine güvenmen için küçük sözlerin zaman içinde tutulduğunu görmen gerekir. İlk görüşmedeki sıcaklıktan sonra aynı özeni sıradan bir günde de hissetmek istersin.|You build trust by watching small promises being kept. After a warm first meeting, you want to see that care on an ordinary day too.',
 'Birini tanırken farklı düşündüğün bir konuyu rahatça açıp açamadığına dikkat edersin. Hemen anlaşmak uğruna kendi fikrini saklarsan karşındakinin seni nasıl dinlediğini göremezsin.|When getting to know someone, you notice whether disagreement feels safe. Hiding your view to reach quick agreement makes it harder to see how well they listen.',
 'Bir yakınlık kurmak istediğinde önce yanında zor bir duyguyu dile getirip getiremediğine bakarsın. Küçük bir kırgınlığa gösterilen özen sende uzun bir iz bırakır.|If you want to grow close, you notice whether it feels safe to name a difficult emotion. A considerate response to a small hurt stays with you.'],
 ['Güven oluşana kadar neyi kendine saklıyorsun?|What stays private while trust develops?',
 'Birine yakın hissettiğinde yardım teklif etmekte hızlısın. Borç vermek ya da başkasının sorumluluğunu üstlenmek söz konusu olduğunda ilk hevesin geçmesini beklemek sınırını görmeni kolaylaştırır.|You offer help quickly when you feel close. Before lending money or taking responsibility, give yourself time to work out your limits.',
 'Maddi bağımsızlığını korumak sana güven verir. Birinden destek kabul ederken geri ödeme veya karşılık konusunda iki tarafın da ne beklediğini bilmek istersin.|Financial independence gives you security. When accepting help, you want both people to understand what is expected in return.',
 'Kişisel bir konuyu anlatmaya hazır olup olmadığını konuşma sırasında fark edersin. Sorulan her ayrıntıyı cevaplamak zorunda hissettiğinde sonradan rahatsız olabilirsin.|You discover what you feel ready to share as a conversation unfolds. Answering every question out of obligation can leave you uncomfortable later.',
 'Özel bir konuyu paylaşmadan önce karşındaki kişinin başkalarının sırlarına nasıl davrandığını gözlersin. Dinlediği bir hikâyeyi izinsiz anlatması seni hemen geri çekebilir.|Before confiding, you notice how someone handles other people’s secrets. Hearing them tell a private story without permission can make you pull back.']
 ]
};
// The house occupied by the ruler determines where this pattern is easiest to observe.
const situations=[
 [
  "Sana ait bir köşenin olması, aynı evde kendi kararlarını da verebildiğini hissettirir.|A corner of your own makes room for your choices at home.",
  "Ev için yapılan bir alışverişte kimin zevkine ve bütçesine göre seçim yapıldığı önem kazanır.|When buying something for the home, whose taste and budget guide the choice matters.",
  "Eve birini davet etmeden önce haber verilmesi senin için küçük ama anlamlı bir özen göstergesidir.|A little notice before inviting someone over is a meaningful courtesy to you.",
  "Bayramların nerede ve kimlerle geçirileceği bu konuda iyi bir ölçüdür.|How and where you spend holidays offers a useful clue.",
  "Evde kendi zevkin için bir şeyler yapabildiğinde o mekânı daha çok benimsersin.|A place feels more like yours when you can enjoy a pastime there.",
  "Sabah hazırlanırken veya akşam dinlenirken bölünmemek sana iyi gelir.|It helps to have time without interruptions in the morning or at the end of the day.",
  "Bir evin düzenine dair söz hakkın, kapının kimlere ne zaman açılacağına karar verirken belirginleşir.|Your say in household decisions shows in who is welcome and when.",
  "Evle ilgili kişisel bir konuyu kimlerin bilmesini istediğin konusunda hassassın.|You care about who knows private matters from home.",
  "Başka bir evde kaldığında kendi evinde nelerden vazgeçemediğini daha iyi anlarsın.|Staying elsewhere reveals which comforts you miss at home.",
  "Özellikle işten eve döndüğün ilk dakikaları nasıl geçirdiğin bütün akşamı etkiler.|The first few minutes after work shape the rest of your evening.",
  "Arkadaşlarını ağırlarken evin bir bölümünü kendine ayırmak seni rahatlatır.|Keeping part of the home private helps you relax when friends visit.",
  "Evde kimseye yetişmek zorunda kalmadığın sessiz bir saat seni toparlar.|A quiet hour at home with no demands helps you recover."
 ],
 [
  "Planı kendin seçebildiğinde heyecanın daha uzun sürer.|Your enthusiasm lasts longer when the choice is yours.",
  "Küçük ama özenle seçilmiş bir şey, fiyatından bağımsız olarak aklında kalır.|A small, thoughtful choice stays with you regardless of its price.",
  "Sana özel bir şakayı gün içinde yeniden hatırlamak bile yüzünü güldürür.|Recalling a private joke can brighten your day.",
  "Evde sevdiğin bir şeyi hazırlamak da dışarı çıkmak kadar keyif verebilir.|Making something you love at home can be as enjoyable as going out.",
  "Bir oyuna ya da yaratıcı bir işe kendini verdiğinde zamanın nasıl geçtiğini unutursun.|You lose track of time in a game or a creative pursuit.",
  "Günün ortasında kendine ayırdığın kısa bir mola bile sana canlılık verir.|Even a short break for yourself in the middle of the day can restore your energy.",
  "Bir etkinliğin aklında kalan yanı, onu paylaşırken nasıl hissettiğindir.|What stays with you is how it felt to share an experience.",
  "Sana özel bir anın başkalarına anlatılmadan kalması değerini artırır.|A moment can feel more precious when it stays private.",
  "Alıştığın yerlerin dışına çıkmak merakını yeniden uyandırır.|An unfamiliar setting rekindles curiosity.",
  "İşin yoğunlaştığında ilk vazgeçtiğin şeyin sevdiğin bir uğraş olup olmadığına bak.|Notice whether a favourite pastime is the first thing you drop when work gets busy.",
  "Arkadaşlarınla birlikteyken ortaya çıkan doğal neşeyi önemsersin.|You value the spontaneous fun you have around friends.",
  "Kimsenin nasıl göründüğüne aldırmadığı sakin bir ortamda rahatça eğlenirsin.|You enjoy yourself most when nobody is worrying about appearances."
 ],
 [
  "Kendi hızına göre çalışacak alan bulmak verimini artırır.|Working at your own pace improves your focus.",
  "Zamandan kazanmak için yapılan bir harcamanın gerçekten işini azaltıp azaltmadığına bak.|Check whether paying to save time actually reduces the work.",
  "Plan değişikliklerinin zamanında haber verilmesi gününü kolaylaştırır.|Timely notice of a change makes your day easier.",
  "Evde düzenli yapılan küçük işler birikince kişisel zamanından çalar.|Small household tasks can eat into personal time as they accumulate.",
  "Sırf keyif aldığın bir uğraşı da takvimine dahil ettiğinde kendine daha çok vakit kalır.|Scheduling a favourite activity helps protect personal time.",
  "Bir aksilik çıktığında hangi işin bekleyebileceğini seçmek önemli hâle gelir.|When something goes wrong, it helps to know which task can wait.",
  "Birlikte yürütülen bir işte kimin nerede devreye gireceğini bilmek seni rahatlatır.|Knowing when each person will take over helps you relax in a shared task.",
  "Ortak masrafları düzenli takip etmek günlük yükün bir parçasıdır.|Remembering a payment date takes attention too.",
  "Bir yolculuk için hazırlık yaparken bu alışkanlığın daha görünür olur.|This habit stands out when preparing for a trip.",
  "İş saatlerin uzadığında geriye kalan vaktin ne kadarını dinlenmeye ayırdığın önem kazanır.|After a long workday, the time you keep for rest matters.",
  "Kalabalık bir planın ayrıntılarını toparlamak düşündüğünden uzun sürebilir.|Coordinating a group plan can take longer than expected.",
  "Günün sonunda kimseden bir talep gelmeden geçirdiğin kısa bir süre bile fark yaratır.|Even a short stretch without demands makes a difference at the end of the day."
 ],
 [
  "Başkasının beklentisiyle senin isteğin ayrıldığında kendi kararına ne kadar sadık kalıyorsun?|How firmly do you stand by your choice when someone expects something else?",
  "Kendi bütçeni ilgilendiren bir konuda son kararı verirken ne kadar özgür hissediyorsun?|How free do you feel to make a final decision about your own budget?",
  "Bir konuda anlaşamadığında karşındaki kişi fikrini gerçekten merak ediyor mu?|When you disagree, does the other person show curiosity about your view?",
  "Ailenin beklentileri devreye girdiğinde önceliğini dile getirebiliyor musun?|Can you voice your priorities when family expectations come into play?",
  "Birlikte geçirilen zamanı planlarken iki tarafın da sevdiği şeylere yer kalıyor mu?|Is there room for both people’s interests when planning time together?",
  "Son anda bir aksilik çıktığında planını hep aynı kişi mi değiştiriyor?|When something goes wrong at the last minute, does the same person always adapt?",
  "Talepleriniz çakıştığında ikiniz de fikrinizi yeniden değerlendirebiliyor musunuz?|Can you both reconsider when your wishes conflict?",
  "Uzun süreli bir sorumluluğa evet demeden önce çekincelerini rahatça anlatabiliyor musun?|Can you voice concerns before accepting a lasting responsibility?",
  "Uzakta yaşamak gibi büyük bir değişiklik gündeme gelse ilk neyi konuşmak isterdin?|If a move far away came up, what would you want to discuss first?",
  "Bir iş fırsatının iki kişinin de hayatını etkilediği bir durumda kimin hedefleri önce geliyor?|Whose goals come first when a job opportunity affects two lives?",
  "Arkadaşlarından gelen bir davete cevap verirken başkası adına karar alınıyor mu?|When friends send an invitation, does one person answer for the other?",
  "Karar vermek için yalnız kalmak istediğinde buna saygı duyuluyor mu?|Is your wish to think alone before deciding respected?"
 ],
 [
  "Kendi adına karar alabilmek, yardım kabul ederken de senin için önemli.|Making your own choices matters even when you accept help.",
  "Kendi hesabınla ilgili hangi ayrıntıları paylaşacağını seçmek istersin.|You want to choose which details of your finances to share.",
  "Yazışmalarının izinsiz gösterilmesi sende uzun süre iz bırakabilir.|A private message shown without permission can stay on your mind.",
  "Yakınlarınla bir konuda fikir alışverişi yaparken başkasının özelini korumaya dikkat edersin.|You take care to protect other people’s privacy when asking relatives for advice.",
  "Hediye alırken ya da verirken bunun bir karşılık beklentisi yaratmamasını istersin.|You prefer gifts without an expectation of repayment.",
  "Düzenli bir ödemenin sorumluluğunu üstlenirken nerede duracağını bilmek seni rahatlatır.|Knowing your limits helps you feel comfortable with a recurring expense.",
  "İki kişiyi ilgilendiren bir konuda tek taraflı karar almak sana ağır gelir.|It feels uncomfortable to make a decision alone when it affects two people.",
  "Seni de bağlayan bir söz verilmeden önce fikrinin sorulması önemlidir.|You want to be consulted before a promise is made on your behalf.",
  "Yolculuk gibi alışılmadık bir durumda kime ne kadar güvenebildiğini daha iyi anlarsın.|In an unfamiliar setting such as a trip, you notice whom you can rely on.",
  "İş hayatındaki bir belirsizliği ne zaman ve kiminle paylaşacağına kendin karar vermek istersin.|You want to decide when and with whom to discuss uncertainty at work.",
  "Bir arkadaş grubunda özel bir konunun şakaya dönüşmesi seni rahatsız edebilir.|A private matter turned into a joke around friends can make you uncomfortable.",
  "Kendine sakladığın bir konuyu açıklaman için ısrar edilmesi seni uzaklaştırır.|Pressure to disclose something private makes you retreat."
 ]
];
// Each house has its own contrasting response to the closest personal contact.
// A chart without a close contact uses the relevant planet's sign.
const responses={
 married:[
  ['Çocukluğundan beri alıştığın bir şeyin eşin için ne ifade ettiğini sormak, birlikte nasıl bir ev istediğinizi netleştirir.|Separate a family tradition from something you both want to keep today.',
   'Eşinle kendinize ait küçük bir gelenek oluşturmak, ikinize de o evde söz sahibi olduğunuzu hissettirir.|Starting a small tradition of your own gives you both a sense of belonging.'],
  ['Eşine neyi özlediğini bir anıyla anlat. Böylece bir sitemin altında kalan isteği de duyabilir.|Tell your spouse about a moment you miss. It gives a wish that can sound like a complaint a chance to be heard.',
   'Birbirinizin en son neye heveslendiğini hatırlamak, size özel bir buluşma fikri verir.|Remembering what last excited each of you gives you a way to plan time that feels personal.'],
  ['Örneğin bir ödemeyi eşin üstlendiyse son tarihi izlemek de ona ait olsun. Böylece o işi aklında tutman gerekmez.|Hand over the reminders and follow-up along with a task. Then see how much work has really shifted.',
   'İkiniz de hangi işi üstlenirken daha az yorulduğunuzu biliyorsanız günü buna göre bölüşmek kolaylaşır.|It is easier to share the day once you know which jobs each finds less tiring.'],
  ['Eşine önce kararın hangi kısmına itiraz ettiğini söyle. Tüm plana karşı çıktığın izlenimi böylece ortadan kalkar.|Tell your spouse exactly which part worries you. That keeps a specific objection from sounding like a rejection of the whole plan.',
   'Birinizin önerisiyle planın değiştiği son anı düşün. İkinizin de karara ne kattığını görmek uzlaşmayı kolaylaştırır.|Recall a recent decision where each changed the other’s mind. It shows how much influence you both have.'],
  ['Eşine hangi konuda önce sana danışmasını istediğini söyle. Bunu bir sonraki konuşmaya bırakmamak seni rahatlatır.|Tell your spouse precisely which matters need your consent before they are shared.',
   'Hangi konuların yalnızca ikinize ait olduğunu eşinle baştan belirlemek, sonradan açıklama yapma baskısını azaltır.|Agreeing with your spouse on what stays between you reduces the pressure to explain later.']
 ],
 dating:[
  ['Bir daveti kabul etmeden önce partnerine ne kadar vakit ayırabileceğini söyle. Böylece geri çekilmek için bahane araman gerekmez.|Tell your partner how much time you have before accepting an invitation. Then you need no excuse to leave.',
   'Partnerinin de tek başına yapmayı sevdiği şeyleri öğrenmek ikinizin zamanını planlamayı kolaylaştırır.|Finding out what your partner enjoys doing alone helps you make room for both of you.'],
  ['Partnerinden beklediğin ilgiyi bir davranışla tarif et. Onun sevgisini hangi yolla belli ettiğini de sor.|Describe the gesture you hope for and ask how your partner shows affection.',
   'Buluşma sonrasında aklınızda kalan birer anı paylaşın. İkinizin nelere değer verdiği böylece görünür olur.|After a date, each recall a moment you liked. This tells you what matters to both of you.'],
  ['Ne zaman görüşebileceğini açıkça söylemek, partnerinin boş vaktini ilgisizlikle karıştırmanı önler.|Comparing available times helps you distinguish a busy schedule from a lack of interest.',
   'İkiniz için de kolay sürdürülen küçük bir alışkanlık, yoğun günlerde bağınızı korur.|A small routine both of you can sustain keeps you connected on busy days.'],
  ['Partnerine bir sonraki adımın onun için nasıl göründüğünü sor. Kendi beklentini de aynı açıklıkla dile getir.|Ask your partner what the next step looks like to them and describe your own hopes just as clearly.',
   'Birlikte aldığınız son kararın ikinize de ne kadar uyduğunu konuşmak ilişkinin yönünü görmeni kolaylaştırır.|Talking about how your last shared decision suited each of you helps you see where the relationship is going.'],
  ['Rahatsız olduğun noktayı küçükken söylemek, sonradan daha büyük bir açıklama yapma yükünü azaltır.|Speaking up about a small discomfort saves you a harder conversation later.',
   'Partnerinin bir sınırına gösterdiğin özenin sana nasıl döndüğünü fark et. Karşılıklılığı böyle ölçebilirsin.|Notice how your respect for a partner’s limit is returned when you set one of your own.']
 ],
 single:[
  ['Kendine ait bir akşam için kimseye gerekçe sunmak zorunda değilsin.|You need no justification for keeping an evening to yourself.',
   'Hangi alışkanlıklarını başkalarıyla paylaşmaktan keyif aldığını fark etmek sana iyi gelir.|Notice which parts of your routine you actually like sharing.'],
  ['Kendine ikinci kez ne yapmak istediğini sor. İlk heyecandan sonra geriye kalan ilgiyi böyle fark edersin.|After the initial excitement settles, notice what still holds your curiosity.',
   'Keyif aldığın bir şeye sırf istediğin için dönmek, kendi zevklerini daha iyi tanımanı sağlar.|Returning to an activity simply for pleasure helps you recognise your tastes.'],
  ['Bir isteğe hemen yanıt vermeden önce o gün kendin için ayırdığın zamanı hesaba kat.|Before saying yes, include the time you have set aside for yourself.',
   'Kendine ayırdığın vaktin ardından işe hangi ruh hâliyle döndüğün, sana nasıl bir tempo gerektiğini gösterir.|The way you feel returning to work after a break tells you what pace suits you.'],
  ['Bir konuda hayır dediğinde sınırının kabul edilip edilmediğine bak. Bu sana tanışmanın ilk heyecanından farklı bir bilgi verir.|Notice how someone receives a refusal. It tells you something that initial attraction cannot.',
   'Kendi tercihlerini değiştirmeden de yanında rahat edebildiğin kişileri düşün. Onlarla ortak olan şey sana iyi gelen bağın ipucudur.|Think about the people you feel at ease with while keeping your preferences. What they share tells you what suits you.'],
  ['Bir talebe yanıt vermeden önce hangi koşulda rahat edeceğini düşün. Bunu söylemek için gerekçe hazırlamana gerek yok.|Decide what would feel comfortable before answering a request. You need no elaborate defence of that limit.',
   'Az bir şey paylaştığında duyduğun rahatlık, bir sonraki adımda ne kadarını açacağına karar vermene yardım eder.|How you feel after a small disclosure helps you decide how much more to share.']
 ]
};
export const contextual=(mode,h)=>Object.hasOwn(content,mode)&&h>=3&&h<=7;
export function relationshipHouse(mode,h,b,chart,c){
 const i=h-3,{en}=c,read=s=>s.split('|')[+en];
 const rule=content[mode][i],s=sign(b.c[h]),dest=chart.paths[h];
 const p=[1,3,2,4,6][i];
 const contact=chart.main.find(([a,z])=>a===p||z===p);
 const easy=contact?[60,120].includes(contact[2])||contact[2]===0&&contact.slice(0,2).some(x=>x===3||x===5):sign(b.x[p])%2===s%2;
 const factor=contact?contact.slice(0,2).map(x=>c.name[x]).join(' – ')+' · '+c.kinds[contact[2]]:c.name[p]+' · '+c.zodiac[sign(b.x[p])];
 const topic=read(situations[i][dest]);
 const intro=read(rule[1+s%4]);
 const response=read(responses[mode][i][+easy]);
 return {title:read(rule[0]),intro,response,factor,topic};
}
