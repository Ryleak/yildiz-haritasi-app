import {love,money,workPath} from './life.js';
import {sign} from './evidence.js';

const feelings=[
 'Canını sıkan şeyi hemen belli ediyorsun. Bir yürüyüşün ardından öfken geçiyor ama karşındaki kişi hâlâ az önce söylediklerini düşünüyor.|You show frustration immediately. A walk clears your head while the other person is still thinking about what you said.',
 'Tanıdık bir düzen seni rahatlatıyor. Plan son anda değişirse yeni koşullara alışmak için başkalarından daha fazla zamana ihtiyaç duyuyorsun.|Familiar routines put you at ease. When plans change at the last minute you need extra time to adjust.',
 'Kafanı kurcalayan bir şeyi güvendiğin birine anlatırken ne hissettiğini anlıyorsun. En çok incindiğin kısmı ise bir espriyle geçiştiriyorsun.|You discover what you feel while talking things through with someone you trust. A joke can hide the part that hurt the most.',
 'Küçük bir iyiliği yıllarca hatırlıyorsun. Bu yüzden senin önemsediğin bir günü yakınların unutunca kırılıyorsun.|A small kindness stays with you for years. It hurts when people close to you forget a day you care about.',
 'Değer verdiğin birinin seninle gurur duyduğunu duymak istiyorsun. Gösterdiğin çaba fark edilmeyince hevesin kırılıyor.|You want to hear that someone you care about is proud of you. It hurts when your effort goes unnoticed.',
 'Belirsizlik seni yorunca kontrol edebildiğin küçük işleri sıraya koyuyorsun. Yapacakların azaldıkça zihnin de rahatlıyor.|When uncertainty gets to you, you make a list of small tasks within your control. Your mind settles as the list shrinks.',
 'Yakınındaki iki kişi tartışınca ikisinin de gönlünü almaya çalışıyorsun. Onlar barışsa bile yaşanan gerginlik bir süre sende kalıyor.|When two people you care about argue, you try to console them both. The tension stays with you long after they make up.',
 'Birine güvendiğinde ona kolay kolay sırt çevirmiyorsun. Bu yüzden saklanan küçük bir ayrıntı bile seni uzun süre düşündürüyor.|Once you trust someone you stand by them. Even a small omission leaves you wondering what else went unsaid.',
 'Canın sıkıldığında bulunduğun yerden uzaklaşmak istiyorsun. Sıradan bir günün akışını değiştirmek bile sana iyi geliyor.|When you feel low you want a change of scenery. Even a small break from routine lifts your mood.',
 'Zor bir haber aldığında önce yapılacak işleri düşünüyorsun. Herkes sakinleşince kendi üzüntünü fark ediyorsun.|When bad news arrives you deal with practical matters first. Only once everyone has settled do you notice your own sadness.',
 'Seni üzen bir olayı anlamak için önce biraz uzaklaşıyorsun. Dışarıdan sakin göründüğün için yakınların ne kadar etkilendiğini anlamıyor.|You take a step back to understand an upsetting event. Your composure keeps those close to you from seeing how much it affected you.',
 'Yakın birinin keyifsizliği senin de gününü değiştiriyor. Kendi derdin olmasa bile konuşmanız bittikten sonra onun anlattıklarını düşünüyorsun.|A friend’s low mood changes the course of your day. You keep thinking about the conversation long after it ends.'
];
const relief=[
 'Baskı altında tepkin hızlanıyor. O an bir mesaj yazdıysan göndermeden önce sakinleşip yeniden oku.|Pressure speeds up your reactions. If you write a message in the moment, wait until you feel calm before sending it.',
 'Böyle anlarda güçlü görünmeye çalışmak seni yalnız bırakıyor. Güvendiğin birinden tam olarak nasıl bir destek istediğini söyle.|Trying to look strong leaves you feeling alone. Tell someone you trust exactly what support you need.',
 'Birinin niyetini tahmin etmeye çalıştıkça aklına daha fazla soru geliyor. Aklında kalan ayrıntıyı doğrudan o kişiye sor.|Guessing someone’s intentions only raises more questions. Ask them directly about the detail that is still on your mind.',
 'Destek istediğinde yanında kimin gerçekten rahat hissettirdiğini iyi biliyorsun. O kişiye ulaşmak için sorunun büyümesini bekleme.|You know which person puts you at ease when you need support. Reach out before the problem grows.',
 'Duygunun adını koymak sana iyi geliyor. O gün seni en çok etkileyen anı birkaç satırla yazmak nereden başlayacağını gösterir.|It helps to name what you feel. A few lines about the moment that affected you most give you a place to start.'
];
const thinking=[
 'Bir öneri duyunca önce neyin hemen denenebileceğini düşünüyorsun. Toplantıda herkes konuyu tartışırken sen ilk adımı tarif ediyorsun.|When you hear a proposal you look for something to try straight away. While others discuss it you describe the first step.',
 'Bir öneriye ikna olmak için gerçek bir örnek arıyorsun. Daha önce nerede işe yaradığını öğrenince ayrıntıları kolayca hatırlıyorsun.|You want a real example before you accept a proposal. Once you see where it has worked, the details stick.',
 'Bir fikri tartışırken konunun farklı yanlarını aynı anda görebiliyorsun. İki kişinin birbirini neden yanlış anladığını herkesten önce fark ediyorsun.|You see several sides of an idea at once. You spot the source of a misunderstanding before anyone else.',
 'Bir görüşmede söylenenler kadar nasıl söylendiğini de hatırlıyorsun. Ses tonundaki küçük bir değişiklik bile sana hangi soruyu sorman gerektiğini gösteriyor.|You remember how things were said as clearly as the words themselves. A small change in tone tells you which question to ask.'
];
const response=[
 'Ancak itiraz gelince hemen karşılık vermek istiyorsun. Önce karşındakinin gerekçesini dinlemek, savunmana gerek kalmayan noktaları görmeni sağlar.|You want to answer objections immediately. Hearing the reasoning first shows you which points need no defence.',
 'Kararını verdikten sonra yeni bir öneriyi değerlendirmekte zorlanıyorsun. Hangi bilgi gelirse fikrini değiştireceğini önceden belirle.|Once you decide, it is hard to consider a new suggestion. Decide beforehand what evidence would change your mind.',
 'Seçenek sayısı arttıkça konuşma uzuyor. Görüşmeyi bitirirken kimin ne yapacağını netleştirirsen ertesi gün aynı noktaya dönmezsin.|More options make the conversation longer. Agreeing who will do what before you leave saves another round the next day.',
 'İtirazının birini kıracağını düşününce sözünü yumuşatıyorsun. Kabul etmediğin kısmı açık söylemen sonradan sözünden dönmek zorunda kalmanı önler.|You soften objections to spare feelings. Saying which part you cannot agree to saves you from having to back out later.',
 'En iyi cevabın görüşme bittikten sonra aklına geliyor. Önemli bir karar için düşünme payı isteyip cevabını yazıyla iletmek işini kolaylaştırır.|Your best answer comes after the conversation ends. Ask for thinking time and put the reply in writing when the stakes are high.'
];
const work=[
 'Kimsenin nereden başlayacağını bilmediği bir işte sorumluluğu üstleniyorsun. Yeni bir ürün denemek ya da bir ekibi kurmak sana iyi geliyor.|You take charge when nobody knows where to begin. You enjoy testing a product or setting up a team.',
 'Ortaya elle tutulur bir sonuç çıkardığın işlerde sabırlısın. Malzeme seçmek, maliyeti izlemek ve kaliteyi korumak sana uygun.|You are patient when the result is tangible. Choosing materials, tracking costs and maintaining quality suit you.',
 'Karmaşık bir konuyu sade bir dille anlatabiliyorsun. Eğitim, yazı ve müşteri görüşmelerinde insanların nerede takıldığını hemen görüyorsun.|You make complicated ideas clear. Teaching, writing and client conversations let you spot where people get stuck.',
 'İnsanların neye ihtiyaç duyduğunu iyi gözlemliyorsun. Bir ekibe yeni katılanları yetiştirmek veya müşteri ilişkilerini yürütmek sana uygun.|You notice what people need. Training new colleagues or looking after clients suits you.',
 'Bir fikri insanların ilgisini çekecek biçimde sunuyorsun. Sahne, sunum ve ekip yönetiminde kendi tarzını gösterecek yer buluyorsun.|You know how to get people interested in an idea. Performing, presenting and leading a team give you room for a personal style.',
 'Hataları büyümeden yakalıyorsun. Bir ürünü test ederken veya bir metni düzenlerken başkalarının gözünden kaçan tutarsızlıkları görüyorsun.|You catch errors early. Testing a product or editing a document brings out your eye for inconsistencies.',
 'Farklı talepleri ortak bir anlaşmaya dönüştürmekte iyisin. Müşteriyle ekibin beklentileri ayrıldığında iki tarafı da dinleyip uygulanacak bir yol buluyorsun.|You are good at negotiating agreements. When client and team expectations differ you listen to both sides and find a workable approach.',
 'Kimsenin açıklayamadığı bir sorunu araştırmak ilgini çekiyor. Denetim ve araştırma işlerinde küçük bir ipucunun peşini bırakmıyorsun.|You enjoy investigating unexplained problems. In research or audit work you follow a small clue until it makes sense.',
 'Öğrendiklerini farklı insanlara aktarabildiğin işlerde hevesin artıyor. Eğitim vermek, yayın hazırlamak veya yurt dışındaki ekiplerle çalışmak sana uygun.|You enjoy passing on what you learn. Teaching, publishing and working with international teams suit you.',
 'Uzun bir işi aşamalara ayırıp kimin ne zaman devreye gireceğini iyi planlıyorsun. Proje yönetimi ve operasyon takibi bu becerini ortaya çıkarıyor.|You can break down a long job and plan who needs to step in at each stage. Project management and operations use this skill.',
 'Verimsiz bir alışkanlığı değiştirmek için yeni yollar deniyorsun. Özellikle teknoloji ve tasarım işlerinde başkalarının tekrar tekrar yaptığı bir işi kolaylaştırıyorsun.|You experiment with ways to improve inefficient routines. Technology and design let you simplify repetitive tasks for others.',
 'İnsanların anlatmakta zorlandığı bir düşünceyi görsel ya da yazılı bir işe dönüştürmekte iyisin. Yaratıcı ekiplerde bu becerin öne çıkıyor.|You turn ideas that people struggle to express into images or words. This is a particular strength on a creative team.'
];

export function topics(b,paths,c){
 const {t,en}=c,read=v=>v.split('|')[+en],element=i=>sign(b.x[i])%4;
 const contact=(p,others)=>b.aspects.filter(([i,j])=>i===p&&others.includes(j)||j===p&&others.includes(i)).sort((a,b)=>a[3]-b[3])[0];
 const mood=contact(1,[0,2,3,4,5,6,7,8,9]);
 const pressure=mood&&[90,180,0].includes(mood[2]);
 const other=mood?.[0]===1?mood[1]:mood?.[0];
 const rest=pressure&&[4,7].includes(other)?0:pressure&&[6,9].includes(other)?1:pressure?2:mood?3:4;
 const conflict=contact(2,[4,6,7]);
 const answer=b.v[2]<0?4:conflict&&[0,90,180].includes(conflict[2])?conflict[1]===6?1:0:element(4);
 const part=(id,title,...parts)=>({id,title,text:parts.map(read).join(' ')});
 return [
  part('p1',t('Duygularını nasıl yaşıyorsun?','How you handle your feelings'),feelings[sign(b.x[1])],relief[rest]),
  part('p2',t('Konuşurken ve karar verirken','How you talk things through'),thinking[element(2)],response[answer]),
  part('love',t('Aşk ve evlilik','Love and marriage'),love[paths[6]]),
  part('work',t('İş ve kariyer','Work and career'),work[sign(b.x[17])],workPath[paths[9]]),
  part('money',t('Para','Money'),money[paths[1]])
 ];
}
