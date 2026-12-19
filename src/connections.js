import {loveAdvice,workAdvice} from './portrait.js';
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
const pick=(v,c)=>v.split('|')[+c.en];
export function topics(b,paths,c){
 const {t,name}=c;
 const explain=(i)=>{
  const p=owner(b.c[i]);
  return t(`Bu konunun anahtarı sende ${name[p]}.`,`The key to this subject in your chart is ${(p<2?'the ':'')+name[p]}.`);
 };
 const common=owner(b.c[8])===owner(b.c[9]);
 const shared=paths[8]===paths[9];
 const study=(common?t(`Öğrenim ve meslek evlerini aynı gezegen yönetiyor. İkisi de aynı kapıya çıkıyor: ${c.areas[paths[8]]}.`,`Study and career share a ruler. Both lead to the same place: ${c.areas[paths[8]]}.`):shared?t(`Öğrenim ve meslek evlerinin yöneticileri farklı, ama ikisi de aynı alanda buluşuyor: ${c.areas[paths[8]]}. Öğrendiğinle yaptığın iş burada birbirini besliyor.`,`Different planets rule study and career, but they meet in the same area: ${c.areas[paths[8]]}. This is where learning and work feed each other.`):t('Eğitimin '+c.areas[paths[8]]+' konusuna, mesleğin ise '+c.areas[paths[9]]+' konusuna bağlanıyor. İkisi ayrı yollardan ilerlediği için okuduğun bölümle yaptığın işin birebir aynı olması gerekmez.','Your education is tied to '+c.areas[paths[8]]+', your profession to '+c.areas[paths[9]]+'. Because the two take different routes, what you study and what you do for a living need not match exactly.'))+' '+(paths[8]===paths[9]?t('Bir bölüm ya da kurs seçerken “Bunu işimde nasıl kullanırım?” diye sorman sana doğru cevabı verir. Okuduğun her şey eninde sonunda işine yarar.','When choosing a course, asking “How can I use this at work?” gives you the right answer. Whatever you study ends up serving your job.'):t('Mezun olduğun alanda çalışmıyorsan bu bir başarısızlık sayılmaz. İkisini birleştiren küçük bir proje, seni başkalarından ayıran şeye dönüşebilir.','Not working in the field you graduated from is no failure. A small project that joins the two can become what sets you apart.'));
 return {love:explain(6)+' '+pick(relationship[paths[6]],c)+' '+loveAdvice(paths[6],c.en),work:explain(9)+' '+pick(profession[paths[9]],c)+' '+workAdvice(paths[9],c.en),study};
}
