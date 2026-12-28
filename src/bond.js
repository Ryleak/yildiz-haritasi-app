import {sign} from './evidence.js';

// Giving affection (Venus) and asking for comfort (Moon) are separate needs.
const giving=[
 'bir planı başlatmak|taking the initiative',
 'sevdiği bir şeyi özenle hazırlamak|taking time to make a favourite treat',
 'gün içinde aklına gelenleri paylaşmak|sharing thoughts throughout the day',
 'zorlandığı bir anı hatırlayıp nasıl olduğunu sormak|checking in after a difficult moment',
 'yaptığı bir şeyle gurur duyduğunu söylemek|saying how proud you are of something they did',
 'gözden kaçan bir ihtiyacı fark edip karşılamak|noticing a need and meeting it',
 'baş başa kalabileceğiniz güzel bir ortam hazırlamak|creating a setting for time together',
 'herkese anlatamadığın bir düşünceni paylaşmak|confiding a private thought',
 'yeni bir deneyime birlikte adım atmak|trying something new together',
 'verdiğin söz için başka planlarından vazgeçmek|putting other plans aside to keep a promise',
 'karşındaki kişinin kendi ilgi alanlarına zaman ayırmasını desteklemek|supporting an independent interest',
 'ona kendini anlaşılmış hissettirecek bir şarkı seçmek|choosing a song that makes them feel understood'
];
const receiving=[
 'neye ihtiyacın olduğunu doğrudan soran birinin yanında olması|being asked directly what you need',
 'yanında acele etmeden vakit geçirilmesi|unhurried company',
 'düşüncelerini toparlarken sözünün kesilmemesi|room to think out loud without interruptions',
 'nasıl hissettiğinin ertesi gün de hatırlanması|someone remembering to check in the next day',
 'çabanın fark edildiğini duymak|hearing that your effort was noticed',
 'aklını meşgul eden bir işin yükünü paylaşmak|help with a task that has been on your mind',
 'bir karar alınmadan önce fikrinin sorulması|being consulted before a decision',
 'anlattıklarının aranızda kalacağına güvenmek|confidence that private words will stay private',
 'sıkıştığında biraz dışarı çıkıp başka şeylerden bahsetmek|a change of scene and subject when you feel stuck',
 'yardım sözü veren kişinin sonuna kadar yanında durması|support that lasts as long as promised',
 'kendine zaman ayırma isteğine saygı gösterilmesi|respect for your need for time alone',
 'söylemekte zorlandığın bir duygunun yargılanmadan dinlenmesi|a difficult feeling being heard without judgement'
];
const ways={
 married:[
 'Evliliğinde ilgini gösterme yollarından biri|One way you show your spouse affection is',
 'Zor bir gün geçirdiğinde ise|On a hard day you find comfort in',
 'Sevgini nasıl gösterdiğine bakarak neye ihtiyacın olduğunu tahmin etmek eşin için zor. “Bugün bana en iyi gelecek şey…” diye başlayan bir cümle ona yol gösterebilir.|Even when your spouse returns your gesture, it can miss the mark. Say what would help in that moment.',
 'Eşinle küçük bir deneme yapabilirsin. Bu akşam birbirinize, son günlerde hangi davranışın size iyi geldiğini anlatın.|Compare notes with your spouse this evening. Each recall one recent gesture that helped you feel cared for.'
 ],
 dating:[
 'Partnerine yakın hissettiğinde senin için doğal olan şey|When you feel close to your partner, you express that by',
 'Karşılığında seni en çok rahatlatan şey|What reassures you in return is',
 'Partnerinin ilgisini ölçerken onun kendi tarzıyla sunduğu bir şeyi gözden kaçırabilirsin. Neyi sevgi olarak algıladığınızı konuşmak bu yüzden önemli.|Your partner can be showing care in a way you miss. Compare what each of you recognises as affection.',
 'Partnerinden beklediğin karşılığı anlatırken sana iyi gelen son buluşmanızdan bir an seçebilirsin.|A moment from your last enjoyable date can help you explain to your partner what you appreciate.'
 ],
 single:[
 'Birine ilgi duyduğunda içinden gelen ilk şey|When someone interests you, your natural way of showing it is',
 'Yakınlık kurarken sana güven veren şeyse|As you grow closer, what helps you feel secure is',
 'Bir kişiye ilgi duymakla onun yanında rahat hissetmek sende farklı zamanlarda gelişebilir. İkisine de ayrı ayrı dikkat et.|Feeling drawn to someone and feeling at ease can develop at different speeds. Notice both.',
 'Yeni bir bağ isteyip istemediğine karar verirken o kişinin yanında en rahat hissettiğin anı düşün.|When deciding whether you want to grow closer, recall a moment when you felt truly at ease.'
 ]
};
export function bond(b,c,mode){
 if(!Object.hasOwn(ways,mode))return '';
 const {t,en,zodiac,name}=c,local=v=>v.split('|')[+en];
 const v=sign(b.x[3]),m=sign(b.x[1]),[a,z,hard,soft]=ways[mode].map(local);
 const hit=b.aspects.find(([p,q])=>p===1&&q===3);
 const tension=hit?[90,180].includes(hit[2]):m%2!==v%2;
 const title=mode==='married'?t('Eşine gösterdiğin ilgi ve ondan beklediğin destek','How you care for your spouse and what you need')
  :mode==='dating'?t('Partnerinle nasıl yakınlaşıyorsun?','Growing closer to your partner')
  :t('Birinden hoşlandığında sana ne iyi geliyor?','What matters when someone interests you?');
 const text=`${a} ${local(giving[v])}. ${z} ${local(receiving[m])}${t(mode==='married'?' sana iyi gelir.':'.','.') } ${tension?hard:soft}`;
 return `<section class="portrait bond" id="bond"><h3>${title}</h3><p>${text}</p><small>${name[3]} · ${zodiac[v]} &nbsp; ${name[1]} · ${zodiac[m]}</small></section>`;
}

// A planet in house seven describes how a specific quality enters a partnership.
const partnership=[
 'bir kararın arkasında dururken kendi kimliğini korumak|keeping your sense of self when standing by a decision',
 'karşı tarafın ruh hâlini üstlenmeden onu dinlemek|hearing a feeling without taking it on as your own',
 'fikir ayrılığını konuşmaya devam edebilmek|staying in a conversation through disagreement',
 'huzuru korumak uğruna kendi beğenini gizlememek|letting your preferences show even when they differ',
 'isteğini söylerken karşı tarafa itiraz hakkı tanımak|making a request while leaving room to disagree',
 'büyük bir planın sınırlarını en baştan görmek|seeing the limits of an ambitious plan from the start',
 'verilen bir sözün koşullarını açıkça belirlemek|setting clear terms around a promise',
 'ayrı ayrı ilgilendiğiniz şeylere de yer açmak|leaving room for separate interests',
 'karşındakini kendi sözleriyle tanımak|letting someone describe themselves in their own words',
 'bir konuda ısrar ederken kontrolü paylaşabilmek|sharing control when something matters deeply'
];
const style=[
 'zor bir konuyu bekletmeden açmak|raise something difficult without delay',
 'bir alışkanlığı zaman içinde birlikte oluşturmak|build a shared ritual over time',
 'hiç beklenmedik bir anda birbirinizi güldürmek|make each other laugh unexpectedly',
 'evinde hissettiren tanıdık bir ayrıntıyı paylaşmak|share a familiar comfort',
 'sevdiğin kişinin yeteneğini başkalarının yanında takdir etmek|praise a talent openly',
 'karşındakinin kendine ayıramadığı zamanı ona kazandırmak|free up time for someone to enjoy',
 'iki farklı zevki aynı planda birleştirmek|find a way to combine different tastes',
 'anlatılması zor bir deneyimi paylaşmak|share a difficult experience',
 'birlikte yeni bir beceri öğrenmek|learn a new skill together',
 'bir hedefe ulaşmak için düzenli emek vermek|work steadily toward a goal',
 'sana uzak gelen bir fikri yargılamadan dinlemek|hear out an unfamiliar idea',
 'bir anının sende uyandırdığı duyguyu anlatmak|describe the feeling a memory brings back'
];
const practices=[
 'Bir tercih yapmadan önce, yalnız olsaydın ne isteyeceğini düşün. Aradaki fark sana nerede uyum sağladığını gösterir.|Think about what you would choose on your own. The difference shows where you adapt.',
 'Birinin üzüntüsüne eşlik etmek için aynı duyguyu gün boyu taşıman gerekmez. Konuşma bitince kendi gününe geri dönmek için zaman ayır.|You can share a sad moment without carrying it all day. Give yourself time to return to your day after talking.',
 'Söz kesildiğinde aklında kalan cümleyi daha sonra tamamlamak, yanlış anlaşılmış bir konuyu açıklığa kavuşturur.|Returning to a thought that was interrupted can clear up a misunderstanding.',
 'Birlikte zaman geçireceğin yeri seçerken kendi önerini de masaya koy. İki zevki bir araya getirecek yol böyle görünür hâle gelir.|Suggest a place you like too. You can then look for a way to combine two preferences.',
 'Hızlı bir yanıt beklemek ses tonunu sertleştirebilir. Bir öneriden sonra vereceğin kısa bir ara, karşı tarafa söz hakkı tanır.|Wanting a fast answer can sharpen your tone. A pause after a suggestion gives the other person a turn.',
 'Bir teklifi ilk duyduğunda seni heyecanlandıran kısmı hatırlarsın. Üstleneceğin zamanı ayrıca konuşmak sonradan zorlanmanı önler.|The exciting part of an offer stays with you. Discuss the time involved separately to avoid taking on too much.',
 'Koşullar değişirse ne yapacağınızı konuşabilmek, her şartta aynı sözü tutmak için kendini zorlamandan daha sürdürülebilir.|Allowing for a change in circumstances keeps a promise manageable.',
 'Kendi arkadaşlarınla geçirdiğin zamanı neden önemsediğini anlatmak, yalnız kalma isteğinin yanlış anlaşılmasını önler.|Explaining what time with your own friends means to you prevents misunderstandings about time apart.',
 'Birinin ne hissettiğini sezdiğinde bunu doğru anlayıp anlamadığını sor. Beklediğin cevapla duyduğun cevap arasındaki fark önemli.|Check an impression before acting on it. The difference between what you expected and what you hear matters.',
 'Sonucu çok önemsediğin bir konuda yöntem seçimini başkasına bırakmak sana zor gelebilir. Kimin hangi kararı alacağını konuşmak gerilimi azaltır.|It is hard to let someone else choose the method when the outcome matters. Agree on who decides what.'
];
export function placementContext(mode,p,h,s,c){
 if(!Object.hasOwn(ways,mode))return '';
 const {t,en}=c;
 if(h===6){
  const role=partnership[p].split('|')[+en];
  const setting=mode==='married'?t('Eşinle birlikteyken','In your marriage'):mode==='dating'?t('Partnerinle ilişkinde','In your relationship'):t('Birini tanırken','When getting to know someone');
  return t(`${setting} ${role} sana iyi gelir.`,`${setting}, ${role} helps.`)+' '+practices[p].split('|')[+en];
 }
 if(p!==3)return '';
 const value=style[s].split('|')[+en];
 if(mode==='married')return t(`Eşinle yakınlığını tazelemenin sana uygun yollarından biri ${value}. Evlilikte birbirinizin nelerden hoşlandığını zaten bildiğinizi düşünmek kolay. Son zamanlarda zevklerinin nasıl değiştiğini eşine anlatman yeni bir sohbet başlatır.`,`One way to reconnect with your spouse is to ${value}. Marriage can make familiar tastes seem permanent. Share a recent change in what you enjoy and ask about theirs.`);
 if(mode==='dating')return t(`Partnerinle bağını derinleştirmek için ${value} sana doğal gelir. Bu yakınlığın nasıl karşılandığını merak ediyorsan en son birlikte geçirdiğiniz günün hangi anını tekrar yaşamak istediğini sor.`,`One natural way for you to grow closer to your partner is to ${value}. Ask which part of your last day together they would like to repeat.`);
 return t(`Birini tanımak istersen ${value} sana doğal gelir. Hoş bir anın ardından kendine ne kadar rahat davrandığını sor. Bu, ilgini sürdürmek isteyip istemediğini anlamana yardımcı olur.`,`When getting to know someone you like to ${value}. After an enjoyable moment, notice how freely you acted. This helps you decide whether to pursue your interest.`);
}
