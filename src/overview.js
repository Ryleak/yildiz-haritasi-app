import {owner,sign} from './evidence.js';

// First impressions, motivation and the choice that tests it are three
// different questions. Each contributes to the same opening paragraph.
const entrance=[
 'Yeni bir ortama girdiğinde ilk sözü genellikle sen alırsın.|In a new group you are quick to break the silence.',
 'İnsanlar seni önce sakin tavrınla tanır.|Your calm manner is the first thing people notice.',
 'Tanımadığın biriyle bile birkaç soruda ortak bir konu bulursun.|A few questions are enough for you to find common ground with a stranger.',
 'Yeni tanıştığın birinin rahat edip etmediğini hemen fark edersin.|You quickly notice whether someone you have just met feels at ease.',
 'Bir şeyi heyecanla anlatmaya başladığında herkes dönüp seni dinler.|When you get excited about a story, people turn to listen.',
 'Bir ortama girer girmez nerede yardıma ihtiyaç olduğunu görürsün.|You notice where help is needed almost as soon as you arrive.',
 'Kalabalıkta söze giremeyen kişiyi fark eder, onu da sohbete katarsın.|You notice who cannot get a word in and draw them into the conversation.',
 'Yeni tanıştığın birini dinlerken kendin hakkında ne kadar az şey anlattığını sonradan fark edersin.|After meeting someone you realise how much you heard and how little you revealed about yourself.',
 'Tanımadığın insanlarla arandaki mesafeyi bir espriyle kapatırsın.|A joke helps you feel at home among strangers.',
 'İlk tanışmada ölçülü davranırsın, insanlar senden ne bekleyeceğini çabuk anlar.|Your measured way of introducing yourself gives people a clear idea of what to expect.',
 'Herkesin aynı fikirde göründüğü bir ortamda bile farklı düşündüğünü saklamazsın.|Even in a room where everyone seems to agree, you speak up when you see things differently.',
 'Karşındaki kişinin ses tonuna göre senin de konuşma biçimin değişir.|You pick up on another person’s tone and adjust the way you speak.'
];
const drive=[
 'Seni en çok heyecanlandıran şey kendi fikrini hemen denemek. Sonucu görmeden uzun uzun tartışmak hevesini kırıyor.|You are happiest trying out your own idea. Long debates before you have a chance to test it sap your enthusiasm.',
 'Emek verdiğin bir şeyin kalıcı olması senin için önemli. Bu yüzden seçimini yapmadan önce yıllar sonra da işine yarayıp yaramayacağına bakıyorsun.|You want what you build to last. You judge a choice by whether it will still be useful years from now.',
 'Seni bir konuya bağlayan şey merakın. Nasıl yapıldığını çözdüğün anda aklına başka bir soru geliyor.|Curiosity keeps you involved. As soon as you understand how something works, you have another question.',
 'Önemli seçimlerinde sevdiklerinin hayatının nasıl etkileneceğini hesaba katıyorsun. Onların rahat olduğundan emin olmadan kendi planına odaklanmakta güçlük çekiyorsun.|You weigh big decisions against their impact on people you love. You find it hard to concentrate on your own plans until you know they are comfortable.',
 'Yaptığın işte sana ait bir iz görmek istiyorsun. Özellikle kendi fikrini başından sonuna kadar uygulayabildiğinde çok emek veriyorsun.|You want your work to carry your personal stamp. You put particular care into ideas you get to see through from start to finish.',
 'Bir şeyi dünkünden daha iyi yapmanın yolunu arıyorsun. Kimsenin dönüp bakmadığı küçük bir aksaklığı gidermek bile seni memnun ediyor.|You look for ways to improve on yesterday. Even fixing a small inconvenience that everyone else ignores gives you satisfaction.',
 'Bir kararın içine sinmesi için herkese adil gelmesini önemsiyorsun. Kendi payına düşenden memnun olsan bile haksızlık gördüğünde konuyu yeniden açıyorsun.|You want a decision to feel fair to everyone involved. Even when your share suits you, you reopen the question if someone else lost out.',
 'Bir konuyu gerçekten anlamak için görünen sonucun arkasındaki nedeni araştırıyorsun. Başkasının yeterli bulduğu ilk açıklama seni pek tatmin etmiyor.|You want to understand what led to an outcome. The first explanation that satisfies everyone else rarely settles the question for you.',
 'Öğrendiklerini kendi deneyiminle sınamak istiyorsun. Bir yere gitme ya da yeni bir uğraşa başlama isteğin, hakkında daha çok şey öğrendikçe artıyor.|You want to test what you learn through experience. The more you read about a place or a skill, the more you want to try it for yourself.',
 'Ulaşmak istediğin sonucu önceden bilmek işini kolaylaştırıyor. Her gün ne kadar ilerlediğini gördüğünde uzun süren bir işi de sabırla sürdürebiliyorsun.|It helps to know what you are working towards. Seeing daily progress gives you the patience to keep going on a long project.',
 'Bir işi alışılmış biçimde yapman istendiğinde önce nedenini soruyorsun. Daha iyi bir yol bulursan çevrendekilerin de bunu denemesini istiyorsun.|When asked to follow an established routine, you want to know why it exists. Once you find a better approach you want others to try it too.',
 'Başkasının yaşadıklarını zihninde canlandırmakta iyisin. Bir plan yaparken insanların kendini nasıl hissedeceğini en az sonuç kadar önemsiyorsun.|You are good at imagining another person’s experience. How people will feel about a plan matters to you as much as the outcome.'
];
const choices=[
 'Kendi kararının arkasında duruyorsun. Yine de ilk tercihini değiştirmenin seni tutarsız göstermesinden çekiniyorsun. Yeni bilgi geldiğinde fikrini güncellemek için kendine izin ver.|You stand by your choices. You worry that changing your mind will look inconsistent. Give yourself permission to reconsider when new facts come in.',
 'Bunu en çok zamanını neye ayıracağında görüyorsun. Sırf emek verdin diye sana artık bir şey katmayan bir uğraşı bırakmak zor geliyor. Bugün başlasan yine onu seçer miydin?|That shows in how you spend your time. It is hard to drop something you have outgrown after putting so much effort into it. Would you choose it again today?',
 'Bir konuda bildiklerini anlattıkça yeni bağlantılar kuruyorsun. Karşındaki kişi senin kadar ayrıntı istemediğinde önce sonucu söyle. Merak ettiği kısmı kendisi sorar.|Talking about what you know helps you make new connections. When someone needs less detail, start with the conclusion. Let them ask about the rest.',
 'Evde bir karar alınırken herkesin fikrini biliyorsun. Kendi istediğini en sona bırakırsan plan çoktan yapılmış oluyor. İlk konuşmada sen de tercihini söyle.|At home you know where everyone stands. If you leave your own preference until last, the plan is already set. Say what you want in the first conversation.',
 'Keyif aldığın bir uğraşı başkalarıyla paylaşmak seni cesaretlendiriyor. İlk tepkiler beklediğin kadar sıcak gelmezse hevesin kırılıyor. Yeniden denemeden önce kendi beğendiğin kısmı belirle.|Sharing something you enjoy gives you courage. A lukewarm response can be discouraging. Before trying again, name what you liked about it yourself.',
 'Gündelik işlerde senden yardım isteyen çok oluyor. Küçük ricalar günün tamamını alınca kendi işin akşama kalıyor. Önce kendi takvimine bakıp ne zaman yardım edeceğini söyle.|People ask for help with everyday tasks. Small requests can fill the day and leave your own work until evening. Check your schedule before offering a time.',
 'Biriyle birlikte bir işe giriştiğinde onun fikri seni etkiliyor. Karşı tarafın daha kararlı konuşması kendi gerekçelerini unutturuyor. Görüşmeden önce önemli bulduğun iki noktayı yaz.|A collaborator’s views carry weight with you. A confident voice can make you forget your own reasons. Write down your two priorities before you meet.',
 'Sana emanet edilen bir işi sonuna kadar takip ediyorsun. Yetkinin kimde olduğu belirsiz kalırsa sonuçtan tek başına sorumlu hissediyorsun. En başta kimin neye karar vereceğini sor.|You follow through when someone entrusts you with a task. Unclear authority leaves you feeling responsible for the whole outcome. Ask who gets to decide what at the outset.',
 'Uzun vadeli bir eğitim planı seni kolayca içine çekiyor. Hazırlık aşamasında bütün seçeneklere yetişmeye çalışmak yorucu. Önce tek bir ders deneyip devamına öyle karar ver.|A long course of study readily captures your interest. Exploring every possibility at once wears you out. Try one class before committing to the rest.',
 'İnsanların seni ortaya koyduğun sonuçla tanımasını istiyorsun. Daha yolun başında sonucun nasıl görüneceğini düşünmek deneme cesaretini azaltıyor. İlk taslağı kendine saklamak seni rahatlatır.|You want to be known for what you accomplish. Worrying about the reception too soon makes it harder to experiment. Keeping a first draft private gives you room to try.',
 'Arkadaşlarınla ortak bir hedef belirlemek sana iyi geliyor. Herkes başka bir öneri getirince asıl istediğin geri planda kalıyor. Grubun kararından bağımsız olarak kendin için neyi sürdüreceğini seç.|You enjoy sharing a goal with friends. As suggestions multiply, your original wish gets lost. Decide what you will keep doing regardless of the group’s choice.',
 'Yalnız kaldığında ne istediğini daha iyi anlıyorsun. Henüz düşünürken sessiz kalman çevrendekilere vazgeçtiğini düşündürüyor. Kararını ne zaman paylaşacağını söylemen bu karışıklığı önler.|Solitude helps you work out what you want. Your silence while thinking can look like a change of heart. Say when you will be ready to share your decision.'
];
export function overview(b,{en,t}){
 const read=v=>v.split('|')[+en];
 const focal=b.h[owner(b.x[16])]-1;
 return '<h2 class="lead">'+t('Seni ne harekete geçiriyor?','What drives you?')+'</h2><p>'+
  [entrance[sign(b.x[16])],drive[sign(b.x[0])],choices[focal]].map(read).join(' ')+'</p>';
}
