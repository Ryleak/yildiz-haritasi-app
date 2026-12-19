import {houseLink} from './houses.js';
import {owner} from './evidence.js';

const relationship=[
'İlişkide kendin olabilmek senin için şart. Sana yön vermeye çalışan değil, kendi yönüne saygı duyan biriyle mutlu olursun.|You need to be yourself in a relationship. Happiness comes with someone who respects your direction and does not try to set it.',
'Aşkta güven duygusu biraz da maddi düzenle kurulur. Para ve değerler konusunda aynı dili konuştuğun biriyle bağın sağlamlaşır.|Trust in love is partly built on material order. The bond grows firm with someone who speaks the same language about money and values.',
'Seni önce bir sohbet yakalar. Eşini yakın çevrenden, bir kurstan ya da bir yazışmadan tanıyabilirsin. Konuşmanın bittiği yerde ilişkin de yorulur.|A conversation catches you first. You can meet a partner nearby, on a course or through messages. When the talking stops, the relationship tires.',
'Sevdiğinle bir yuva kurmak istersin. Aileler bu hikâyede rol oynar. Geçmişten gelen alışkanlıkları konuşmak, ortak evinizi hafifletir.|You want to build a home with the one you love. Families play a part in this story. Talking about inherited habits lightens the home you share.',
'Aşk ile evlilik sende iç içe. Flört heyecanı sürdükçe bağın canlı kalır. Birlikte eğlenmeyi bırakmamak, en iyi yatırımın.|Romance and marriage are intertwined for you. The bond stays alive as long as the spark does. Having fun together is your best investment.',
'Eşini iş ortamında ya da günlük bir düzen içinde tanıyabilirsin. Sevgi sende iş bölümünde ve küçük yardımlarda görünür. Yük tek tarafa kalmamalı.|You can meet a partner at work or in an everyday setting. Love shows in shared tasks and small acts of help. The load should not fall on one side.',
'Ortaklık hayatının merkezinde. Doğru insanla güçlenir, belirsiz bir ilişkide çabuk yorulursun. Beklentileri baştan konuşmak seni korur.|Partnership is at the centre of your life. The right person makes you stronger, and an unclear bond tires you quickly. Stating expectations early protects you.',
'Yüzeysel bir bağ sana yetmez. Tam güvenmek istersin ve bu zaman alır. Ortak para ve sırlar konusunda açıklık, ilişkinin temelini kurar.|A superficial bond does not satisfy you. You want to trust fully, and that takes time. Openness about shared money and secrets forms the foundation.',
'Farklı bir şehirden, ülkeden ya da kültürden biriyle yolun kesişebilir. Birlikte öğrenmek ve gezmek sizi bağlar. Evlilik ufkunu genişletebilir.|Your path can cross with someone from another city, country or culture. Learning and travelling together binds you. Marriage can widen your horizon.',
'Aşk ile iş hayatın birbirine dokunur. Meslek yoluyla tanışabilir ya da saygı duyduğun birini seçebilirsin. Kariyer, ilişkinin önüne geçtiğinde bunu konuşmak gerekir.|Love and work touch each other. You can meet through your profession or choose someone you respect. When career gets ahead of the relationship, it needs to be discussed.',
'Önce arkadaş olduğun biriyle mutlu olma şansın yüksek. Ortak bir çevre ve ortak hayaller bağınızı besler.|Your chances of happiness are good with someone who was a friend first. A shared circle and shared dreams feed the bond.',
'Aşkın ilk günlerini kimseye anlatmadan yaşayabilirsin. Birlikteyken bile yalnız kalacak bir alana ihtiyacın var. Bunu söylemek, yanlış anlaşılmanı önler.|You may live the first days of love without telling anyone. Even together, you need a space of your own. Saying so prevents misunderstanding.'
];
const profession=[
'Kendi işini kurmak ya da kendi adınla çalışmak sana yakışır. İnisiyatif aldığında önün açılır, emir altında kaldığında sıkılırsın.|Starting your own business or working under your own name suits you. The way opens when you take the initiative, and taking orders bores you.',
'Mesleğini kazancına ve yeteneğine göre seçersin. Elindeki beceriyi doğru fiyatlamak kariyerinin en önemli adımı.|You choose a profession by its income and by your talent. Pricing your skill properly is the key step in your career.',
'İletişim mesleğinin bel kemiği. Yazarlık, eğitim, satış, medya ve yazılım gibi bilgi taşıyan işler sana uyar.|Communication is the backbone of your career. Work that carries knowledge suits you, such as writing, teaching, sales, media and software.',
'Evden çalışmak, aile işi ya da mekânla ilgili bir meslek sana yakın. İç huzurun yerinde olduğunda işin de yükselir.|Working from home, a family business or a profession linked to property sits close to you. Your career rises when there is peace at home.',
'Sevdiğin şeyi meslek yapma ihtimalin yüksek. Sanat, eğlence, çocuklar ve yaratıcı projeler seni öne çıkarır.|You have a good chance of making a profession of what you love. Art, entertainment, children and creative projects bring you forward.',
'Ustalaşarak yükselirsin. Sağlık, hizmet, analiz ve teknik işlerde emeğin zamanla görünür bir yetkiye dönüşür.|You rise through mastery. In health, service, analysis and technical work, effort turns into visible authority over time.',
'Kariyerin doğru ortakla hızlanır. Danışmanlık, hukuk, müşteri ilişkileri ve iki kişilik girişimler sana uygun.|The right partner speeds up your career. Consulting, law, client relations and joint ventures suit you.',
'Başkalarının kaynaklarını yönettiğin işlerde güçlüsün. Finans, sigorta, araştırma, psikoloji ve kriz yönetimi bu yapıya uyar.|Your strength lies in work that manages other people’s resources. Finance, insurance, research, psychology and crisis management fit this pattern.',
'Mesleğin seni uzağa götürebilir. Yurt dışı, akademi, hukuk, yayıncılık ve turizm kariyerine alan açar.|Your profession can take you far. Life abroad, academia, law, publishing and travel make room for your career.',
'Meslek hayatında belirgin bir yükselme teması var. Yönetici olmak ya da alanında söz sahibi olmak doğal hedefin. Emeğin göz önünde.|There is a clear theme of rising at work. Managing or becoming an authority in your field is a natural aim. Your effort is in plain sight.',
'Kariyerin çevrenle büyür. Ekip işleri, teknoloji, sivil toplum ve büyük organizasyonlar sana kapı açar.|Your career grows with your network. Teams, technology, civic work and large organisations open doors.',
'Perde arkasında güçlüsün. Araştırma, sağlık, sanat ve uzaktan çalışma sana uygun. Emeğini duyurmayı ihmal etmemen gerekir.|Your strength lies behind the scenes. Research, health, art and remote work suit you. Remember to let others know what you have done.'
];
// House subject, then the area where its ruler is placed.
const subjects=[
 ['Kendini nasıl gösterdiğin ve hayata nasıl başladığın burada okunur.','This is about how you show yourself and how you begin things.'],
 ['Kazancın, birikimin ve kendine biçtiğin değer bu evde.','Your income, savings and sense of worth belong here.'],
 ['Konuşman, öğrenmen, kardeşlerin ve yakın çevren bu evde.','Speech, learning, siblings and your immediate circle belong here.'],
 ['Yuvan, ailen ve köklerin bu evde.','Home, family and roots belong here.'],
 ['Aşk, yaratıcılık, keyif ve çocuklar bu evde.','Love, creativity, pleasure and children belong here.'],
 ['Günlük işlerin, çalışma düzenin ve alışkanlıkların bu evde.','Daily work, routine and habits belong here.'],
 ['Evlilik, eş ve ortaklık konuları bu evde.','Marriage, partners and agreements belong here.'],
 ['Ortak para, derin güven ve büyük dönüşümler bu evde.','Shared money, deep trust and major change belong here.'],
 ['Yükseköğrenim, yurt dışı ve hayata bakışın bu evde.','Higher education, life abroad and your outlook belong here.'],
 ['Mesleğin, hedefin ve toplumdaki yerin bu evde.','Your profession, goals and public standing belong here.'],
 ['Arkadaşların, çevren ve gelecek planların bu evde.','Friends, your wider circle and future plans belong here.'],
 ['Yalnızlığın, iç dünyan ve kimseye anlatmadıkların bu evde.','Solitude, inner life and what you tell no one belong here.']
];
const channels=[
 ['Bu konuda ipler senin elinde. İlk adımı sen attığında kapı açılır.','The reins are in your hands. The door opens when you take the first step.'],
 ['Bu konunun yolu senin emeğinden ve kazancından geçiyor. Elindeki beceri, en güçlü dayanağın.','The way runs through your own effort and income. A skill you already have is your firmest support.'],
 ['Burada anahtar konuşmak ve öğrenmek. Bir kurs, bir mesaj ya da yakınındaki biri işin yönünü değiştirebilir.','The key is talking and learning. A course, a message or someone nearby can change the direction.'],
 ['Bu konu dönüp dolaşıp aileye ve eve bağlanıyor. İç huzurun yerindeyse burası da kolaylaşır.','This subject keeps returning to family and home. When there is peace inside, it becomes easier.'],
 ['Keyif aldığında ilerlersin. Sevdiğin bir uğraş ya da bir aşk bu alana hareket getirebilir.','You move forward when you enjoy it. A favourite pursuit or a love affair can set this area in motion.'],
 ['Sonuç burada küçük ve düzenli adımlarla geliyor. İş yerin ve günlük rutinin belirleyici.','Results come through small, regular steps. Your workplace and daily routine are decisive.'],
 ['Bu alanda tek başına değil, biriyle birlikte ilerlersin. Doğru eş, ortak ya da danışman büyük fark yaratır.','You advance here with someone beside you. The right partner or adviser makes a great difference.'],
 ['Bu konu senden derin bir güven istiyor. Ortak kaynaklar ve bırakmayı öğrenmek burada öne çıkıyor.','This subject asks for deep trust. Shared resources and learning to let go come forward.'],
 ['Ufkunu genişlettiğinde burası da açılır. Eğitim, yabancı bir kültür ya da uzun bir yol sana iyi gelir.','This area opens when your horizon widens. Study, another culture or a long journey does you good.'],
 ['Bu konu mesleğinle iç içe. Hedeflerin netleştikçe burası da yerine oturur.','This subject is woven into your profession. It settles as your goals become clear.'],
 ['Destek burada arkadaşlardan ve ekiplerden geliyor. Doğru çevreyi seçmek işin yarısı.','Support comes from friends and teams. Choosing the right circle is half the work.'],
 ['Bu konu önce sessizce, perde arkasında olgunlaşır. Kimseye duyurmadan hazırlandığında daha iyi sonuç alırsın.','This subject ripens quietly behind the scenes. You get better results when you prepare before announcing it.']
];
// Further wordings for rulers that share a house.
const variants=[
 [['Bu alanda kimseyi beklemene gerek yok. Cesaretin ve duruşun sonucu belirliyor.','There is no need to wait for anyone here. Your courage and bearing decide the result.'],
  ['Kendini değiştirdikçe burası da değişir. Yeni bir başlangıç yapma gücü sende.','As you change, this area changes with you. The power to start afresh is yours.']],
 [['Neye değer verdiğin burada belirleyici. Kendini ucuza satmadığında bu alan güçlenir.','What you value is decisive here. This area grows stronger when you do not sell yourself short.'],
  ['Burada acele yerine birikim kazandırıyor. Küçük ama düzenli bir kaynak sana güven verir.','Patience pays more than haste here. A small, regular resource gives you confidence.']],
 [['Merakını takip ettiğinde yol açılıyor. Doğru soruyu sormak, uzun uzun beklemekten iyidir.','The way opens when you follow your curiosity. Asking the right question beats a long wait.'],
  ['Bir konuşma burada çok şeyi çözebilir. Aklındakini yazıya dökmek de işini kolaylaştırır.','A conversation can settle a great deal here. Writing down what is on your mind helps too.']],
 [['Geçmişten gelen alışkanlıkların burada etkili. Hangisini sürdüreceğini seçmek seni rahatlatır.','Habits from the past are at work here. Choosing which to keep brings relief.'],
  ['Ailenden birinin sözü ya da desteği burada belirleyici olabilir. Kendi yuvanı kurdukça güçlenirsin.','A relative’s word or support can be decisive. You grow stronger as you build a home of your own.']],
 [['Yaratıcılığını kattığında fark yaratırsın. Biraz risk almak burada işe yarar.','You make a difference when you add your creativity. A little risk helps here.'],
  ['Kalbin burada pusulan. Heyecan duymadığın bir seçenek uzun sürmez.','Your heart is the compass here. An option that leaves you cold will not last.']],
 [['Emek verdiğin kadarını alıyorsun. Bir beceride ustalaşmak bu alanı da yukarı çeker.','You get back what you put in. Mastering a skill lifts this area as well.'],
  ['Düzenin oturduğunda burası da oturur. Önce alışkanlıklarını değiştirmek işe yarar.','This area settles once your routine does. Changing habits first is a good approach.']],
 [['Karşındakinin bakışı sana burada yeni bir yol gösterir. Uzlaşmak kaybetmek demek değil.','Another person’s view shows you a new way here. Compromise does not mean losing.'],
  ['Verilen sözler bu alanda önemli. Koşulları baştan konuşmak seni korur.','Promises matter in this area. Discussing terms at the start protects you.']],
 [['Bu alan senden eskiyi bırakmanı isteyebilir. Yerine gelen çoğu zaman daha sağlam olur.','This area may ask you to leave the old behind. What replaces it is often stronger.'],
  ['Görünenin altına bakmak burada kazandırır. Kime güvendiğin sonucu değiştirir.','Looking below the surface pays here. Whom you trust changes the outcome.']],
 [['Bir hoca, bir kitap ya da uzak bir yer bu konuda sana yön verebilir.','A teacher, a book or a distant place can give you direction in this matter.'],
  ['Büyük resme baktığında doğru kararı daha kolay görürsün. Yeni bir bakış burada anahtar.','The right decision is easier to see from a distance. A fresh outlook is the key.']],
 [['Adın duyuldukça bu alan da genişler. Sorumluluk aldığında önün açılır.','As your name spreads, this area widens. Taking responsibility clears the way.'],
  ['Burada bir hedef koymak seni toparlar. Deneyimli birinin desteği yolu kısaltır.','Setting a goal here brings focus. Support from someone experienced shortens the road.']],
 [['Yeni insanlar burada yeni kapılar demek. Ortak bir hayal seni ileri taşır.','New people mean new doors here. A shared dream carries you forward.'],
  ['Geleceğe dair planların bu alanı canlandırıyor. Fikrini paylaştığında karşılık bulursun.','Plans for the future bring this area to life. Sharing your idea brings a response.']],
 [['Sezgin burada mantığından önce konuşuyor. Kendine ayırdığın sessiz zaman yolunu netleştirir.','Intuition speaks before logic here. Quiet time alone makes the way clear.'],
  ['Göze görünmeyen bir emek var burada. Karşılığı geç gelse de kalıcı olur.','There is unseen effort here. The reward may come late, and it lasts.']]
];
const pick=(v,c)=>v.split('|')[+c.en];
export function connection(i,j,c,repeat=0){
 const L=+c.en;
 if(i===j)return subjects[i][L]+' '+c.t('Bu alan sende kendi ayakları üzerinde duruyor. Başka bir konuya bağlanmadan, doğrudan buraya verdiğin emekle gelişir.','In your chart this area stands on its own feet. It grows directly from the effort you give it.');
 return subjects[i][L]+' '+[channels[j],...variants[j]][repeat%3][L];
}
export function topics(b,paths,c){
 const {t,name}=c;
 const explain=(i)=>{
  const p=owner(b.c[i]);
  return t(`Bu konunun anahtarı sende ${name[p]}.`,`The key to this subject in your chart is ${(p<2?'the ':'')+name[p]}.`);
 };
 const common=owner(b.c[8])===owner(b.c[9]);
 const shared=paths[8]===paths[9];
 const study=common?t(`Öğrenim ve meslek evlerini aynı gezegen yönetiyor. İkisi de aynı kapıya çıkıyor: ${c.areas[paths[8]]}.`,`Study and career share a ruler. Both lead to the same place: ${c.areas[paths[8]]}.`):shared?t(`Öğrenim ve meslek evlerinin yöneticileri farklı, ama ikisi de aynı alanda buluşuyor: ${c.areas[paths[8]]}. Öğrendiğinle yaptığın iş burada birbirini besliyor.`,`Different planets rule study and career, but they meet in the same area: ${c.areas[paths[8]]}. This is where learning and work feed each other.`):c.en?connection(8,paths[8],c):'Eğitimin '+c.areas[paths[8]]+' konusuna, mesleğin ise '+c.areas[paths[9]]+' konusuna bağlanıyor. İkisi ayrı yollardan ilerlediği için okuduğun bölümle yaptığın işin birebir aynı olması gerekmez. '+houseLink(8,paths[8])+' '+houseLink(9,paths[9]);
 return {love:explain(6)+' '+pick(relationship[paths[6]],c),work:explain(9)+' '+pick(profession[paths[9]],c),study};
}
