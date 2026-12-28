// Static in-browser synastry (two-chart compatibility). Zero server, zero AI, full privacy.
import {sign} from './evidence.js';
import {compositeChart,wrap} from './engine.js';
import {houseAt} from './periods.js';
import {signs1} from './synastry-signs-1.js';
import {signs2} from './synastry-signs-2.js';
import {compositeSun,overlayNotes,partnerMars,partnerMoon,partnerVenus,risingBonds} from './synastry-deep.js';
import {
 analyzeMeetingChart,analyzeRelationshipTransits,bidirectionalOverlays,
 compAscSign,compAspectText,compMarsSign,compMoonSign,compVenusSign,extraPairNotes
} from './synastry-transits.js';
import {
 analyzeCoreAxes,analyzeCoupleDynamics,analyzeDualProgress,analyzeEclipses,analyzeElements,analyzeJuno,
 analyzeSeventhAndReceptions,biWheelSvg,compNodeSign,compSunHouse,deepPointNotes,techTableHtml
} from './synastry-pro.js';
import {buildCoupleSynthesis} from './synastry-synthesis.js';

const say=(v,en)=>v.split('|')[+en];
const diff=(a,b)=>wrap(a-b+180)-180;
const bodies=[0,1,2,3,4,6,16];
const signPairs={...signs1,...signs2};

// Shortest-arc midpoint longitude between two planetary positions (Composite chart).
export const midpoint=(a,b)=>wrap(a+diff(b,a)/2);

// Zodiacal geometry between two signs (0..11).
export function signRelation(a,b){
 const d=Math.min((a-b+12)%12,(b-a+12)%12);
 return d===0?'same':d===6?'opposite':d===4?'trine':d===2?'sextile':d===3?'square':'adjust';
}

// Cross-chart aspects between Person A and Person B (personal planets, outer planets, North/South Nodes & angles).
export function crossAspects(a,b,hasTimeB=true,hasTimeA=true){
 const listA=hasTimeA?bodies:bodies.filter(p=>p!==16);
 const listB=hasTimeB?bodies:bodies.filter(p=>p!==16);
 const rows=[];
 for(const pA of listA)for(const pB of listB){
  const d=Math.abs(diff(a.x[pA],b.x[pB]));
  for(const [ang,orb] of [[0,6],[60,4],[90,5],[120,5],[180,6]]){
   const err=Math.abs(d-ang);
   if(err>orb+(pA<2||pB<2?1:0))continue;
   rows.push([pA,pB,ang,err]);
  }
 }
 // Outer planets (Jupiter, Uranus, Neptune, Pluto) meeting Sun, Moon, Venus or Mars (tight orb <= 4.5 deg).
 for(const outer of [5,7,8,9]){
  for(const inner of [0,1,3,4]){
   for(const [x1,x2,pa,pb] of [[a.x[inner],b.x[outer],inner,outer],[a.x[outer],b.x[inner],outer,inner]]){
    if(x1==null||x2==null)continue;
    const d=Math.abs(diff(x1,x2));
    for(const [ang,orb] of [[0,4.5],[90,4],[120,4],[180,4.5]]){
     const err=Math.abs(d-ang);
     if(err<=orb){rows.push([pa,pb,ang,err]);break}
    }
   }
  }
 }
 // Tight conjunction to North Node (10) & South Node (11) for personal planets (Sun, Moon, Venus, Mars).
 for(const node of [10,11]){
  if(a.x[node]==null||b.x[node]==null)continue;
  for(const p of node===10?[0,1,3]:[0,1,3,4]){
   for(const [x1,x2,pa,pb] of [[a.x[p],b.x[node],p,node],[a.x[node],b.x[p],node,p]]){
    const err=Math.abs(diff(x1,x2));
    if(err<=4)rows.push([pa,pb,0,err]);
   }
  }
 }
 // Chiron (12), Black Moon Lilith (13) tight aspects with personal planets (<= 3.5 deg).
 for(const dp of [12,13]){
  if(a.x[dp]==null||b.x[dp]==null)continue;
  for(const p of [0,1,3,4]){
   for(const [x1,x2,pa,pb] of [[a.x[p],b.x[dp],p,dp],[a.x[dp],b.x[p],dp,p]]){
    const d=Math.abs(diff(x1,x2));
    for(const ang of [0,120,180,90]){
     const err=Math.abs(d-ang);
     if(err<=3.5){rows.push([pa,pb,ang,err]);break}
    }
   }
  }
 }
 // Vertex (15) fated meeting conjunction/opposition (<= 3.5 deg, requires birth time for Vertex owner).
 if(hasTimeA&&a.x[15]!=null){
  for(const p of hasTimeB?[0,1,3,16]:[0,1,3]){
   const d=Math.abs(diff(a.x[15],b.x[p]));
   for(const ang of [0,180]){const err=Math.abs(d-ang);if(err<=3.5){rows.push([15,p,ang,err]);break}}
  }
 }
 if(hasTimeB&&b.x[15]!=null){
  for(const p of hasTimeA?[0,1,3,16]:[0,1,3]){
   const d=Math.abs(diff(a.x[p],b.x[15]));
   for(const ang of [0,180]){const err=Math.abs(d-ang);if(err<=3.5){rows.push([p,15,ang,err]);break}}
  }
 }
 // MC (17) contacts with Sun or Venus when birth times are available.
 if(hasTimeA&&a.x[17]!=null){
  for(const p of [0,3]){
   const d=Math.abs(diff(a.x[17],b.x[p]));
   for(const ang of [0,120,180]){const err=Math.abs(d-ang);if(err<=4){rows.push([17,p,ang,err]);break}}
  }
 }
 if(hasTimeB&&b.x[17]!=null){
  for(const p of [0,3]){
   const d=Math.abs(diff(a.x[p],b.x[17]));
   for(const ang of [0,120,180]){const err=Math.abs(d-ang);if(err<=4){rows.push([p,17,ang,err]);break}}
  }
 }
 return rows.sort((u,v)=>u[3]-v[3]);
}

// Harmony helper between two zodiac elements (0 fire, 1 earth, 2 air, 3 water).
const elemScore=(s1,s2)=>{
 const e1=s1%4,e2=s2%4;
 if(e1===e2)return 18;
 if((e1+e2)%2===0)return 14; // fire-air or earth-water
 return 4;
};

// Overall synthesis now comes directly from the 78 bespoke Sun-sign pairs (synastry-signs-1/2.js).

// Cross-aspect readings keyed by unordered pair "a-b" -> [headline, soft (0/60/120), hard (90/180)].
const pairNotes={
 '0-0':[
  'İki güçlü irade|Two strong wills',
  'Birbirinizin duruşuna ve hedeflerine doğal bir saygı duyarsınız. İkiniz de aynı yöne baktığınızda birbirinizin özgüvenini yükseltir, büyük kararlarda sırt sırta durursunuz. Kimsenin diğerini gölgede bırakmasına gerek kalmadan birlikte görünür olursunuz. Ortak projeler ve paylaşılan hedefler bu bağı sürekli diri tutar.|You respect each other’s backbone and ambitions naturally. Looking in the same direction lifts both of your confidence and makes you steady allies on big calls. Neither has to dim down for the other to shine. Shared goals keep this bond bright and proud.',
  'İkinizin de kendi bildiğini okuyan güçlü bir karakteri vardır ve bu durum aranızda hemen kıvılcım çıkarır. Aynı konuda farklı yöntemler seçtiğinizde geri adım atmak ikinize de zor gelir. Çekim güçlüdür ama güç yarışına döndüğünde ilişki çabuk yorulur. Her birinizin kendi alanında söz sahibi olduğu adil bir paylaşım bu gerilimi üretime çevirir.|Both of you carry strong wills, and that friction creates instant heat. Disagreeing on how to handle a task turns into a standoff fast because neither backs down lightly. Attraction runs high, yet turning love into a power contest drains both sides. Give each person clear authority over their own lane, and tension turns into drive.'
 ],
 '0-1':[
  'Doğal tamamlanma|Natural completion',
  'Aralarında en güçlü kalıcı bağlardan biri kurulur; birinizin yönü diğerinin iç huzuruyla birebir örtüşür. Yan yana geldiğinizde yabancı gibi değil, uzun yıllardır birbirini tanıyan iki insan gibi rahatlarsınız. Günlük hayatın yükünü paylaşmak ikinize de doğal gelir. Bu sıcak uyum zor dönemlerde bile birbirinizden vazgeçmenizi zorlaştırır.|One of the classic lasting ties sits between you: one partner’s core direction fits the other’s emotional rhythm like a key. Together you drop formalities fast and feel as comfortable as old companions. Carrying daily life side by side feels natural rather than forced. That warmth anchors you firmly through hard seasons.',
  'Birbirinize mıknatıs gibi çekilirsiniz ama duygusal ihtiyaçlarınızla yaşam temponuz sık sık ters düşer. Birinin rahatlamak istediği akşam diğeri dışarı çıkıp yeni bir işin peşine düşmek ister. Bu zıtlık sizi birbirinizden çok şey öğrenmeye zorlar ve kolay kolay kopamazsınız. Kimin ne zaman dinlenmeye ihtiyaç duyduğunu açıkça konuştuğunuzda çekim huzura dönüşür.|You pull towards each other like magnets even as your lifestyle and emotional needs tug opposite ways. On nights one wants quiet shelter, the other is eager to move and act. That contrast keeps you learning from one another and hard to walk away from. Name your need for rest or motion plainly, and sparks settle into steady warmth.'
 ],
 '0-2':[
  'Canlı fikir alışverişi|Lively meeting of minds',
  'Birbirinizin düşüncesini dinlemekten gerçek keyif alırsınız ve sohbetiniz kolay kolay tıkanmaz. Birinizin aklına düşen fikri diğeri hızla geliştirir, zor meseleleri konuşarak sadeleştirirsiniz. Birlikte seyahat etmek, okumak ve karar almak ikinize de hafif gelir. Açık iletişim aranızdaki güveni her yıl biraz daha büyütür.|You genuinely enjoy listening to each other and conversation never runs dry. One floats an idea and the other sharpens it into a workable plan. Travelling, planning and solving problems together feels light and natural. Plain talk keeps trust growing year after year.',
  'Sohbetiniz keskin ve canlıdır ama fikir ayrılıkları çabuk kişisel bir tartışmaya döner. Biriniz genel resme bakarken diğeriniz ayrıntıda takılır ve karşısındakini dikkatsiz bulur. Eleştirinin dozu kaçtığında konuşmak yerine savunmaya geçersiniz. Haklı çıkmak yerine birbirinizin bakış açısını merak ettiğinizde bu zihinsel gerilim sizi çok besler.|Talk between you stays sharp and stimulating, yet differences of opinion turn personal fast. One looks at the big picture while the other spots every flaw and feels unheard. Once critique sharpens, defence replaces curiosity. Aim to understand rather than win the point, and your debates become a real asset.'
 ],
 '0-3':[
  'Karşılıklı beğeni ve zarafet|Mutual admiration and warmth',
  'Yan yana geldiğinizde ortamın havası yumuşar; birbirinizi beğenmek ve mutlu etmek içinizden gelir. Küçük iltifatlar, ortak zevkler ve nezaket ilişkinizin doğal parçasıdır. Birbirinizin en iyi yanlarını ortaya çıkarır, sosyal çevrelerde uyumunuzla hemen fark edilirsiniz. Sıcaklık ve karşılıklı takdir bu bağı çok tatlı kılar.|The room softens whenever you walk in together; appreciating and pleasing each other comes straight from the heart. Shared tastes, small courtesies and real affection flow without effort. You bring out each other’s best side and people notice your ease right away. Genuine warmth keeps this tie sweet.',
  'Aranızda belirgin bir çekim vardır ama sevgiyi gösterme biçiminiz ve zevkleriniz birbirinden ayrılır. Birinin romantik bulduğu jest diğerine abartılı ya da yetersiz gelir. Birbirinizi memnun etmek uğruna kendi isteklerinizi gizlediğinizde sessiz bir kırgınlık birikir. Ne beklediğinizi dolandırmadan söylediğinizde aradaki sıcaklık kolayca yerine oturur.|Attraction stands clear between you, yet your ways of showing affection and spending money pull in different directions. A gesture one finds sweet looks excessive or thin to the other. Hiding real preferences just to keep peace piles up quiet resentment. Say what delights you plainly, and warmth snaps back into place.'
 ],
 '0-4':[
  'Yüksek tempo ve kıvılcım|High energy and spark',
  'Bir araya geldiğinizde hareket, cesaret ve fiziksel canlılık anında yükselir. Birbirinizi ertelediğiniz işlere iter, birlikte spora, yola ve büyük hedeflere hevesle atılırsınız. Aranızdaki tutku ilişkinin durağanlaşmasına izin vermez. Enerjinizi ortak bir uğraşa akıttığınızda çok verimli bir takım olursunuz.|Momentum, nerve and physical spark jump the moment you team up. You nudge each other off the sidelines into travel, projects and bold goals. Strong chemistry keeps the relationship from ever going flat. Aim that drive at shared ambitions, and you make a fierce team.',
  'Aranızdaki çekim son derece keskindir ama en küçük kıvılcım bile hızla yüksek sesli bir tartışmaya büyür. İkiniz de sabırsız davrandığınızda sözler düşünülmeden ağızdan çıkar. Gurur devreye girince barışmak gereksiz yere gecikir. Öfke yükseldiğinde kısa bir mola verip sonra konuşmak bu yoğun tutkuyu yıpratmadan korur.|Chemistry runs hot here, yet tiny sparks flare into loud arguments in seconds. Impatience pushes blunt words out before either side thinks twice. Pride then stretches cooling-off time far longer than needed. Call a brief timeout whenever heat spikes, and you protect the passion without burning the bridge.'
 ],
 '0-6':[
  'Ciddiyet ve kalıcı yapı|Seriousness and staying power',
  'Bu bağ geçici bir heves gibi durmaz; ilk dönemden itibaren aranızda güven ve sorumluluk duygusu oluşur. Birbirinize verdiğiniz sözleri ciddiye alır, zor günlerde sırtınızı dönecek insanlar olmadığınızı bilirsiniz. Uzun vadeli planlar ve ortak bir gelecek kurmak bu ilişkide sağlam zemine oturur. Zaman geçtikçe saygınız azalmaz, tersine derinleşir.|This bond carries real weight from early on, anchored by trust and quiet responsibility. You take promises seriously and know neither walks out when weather turns rough. Long-range planning and shared commitments rest on firm ground here. Years deepen your respect instead of wearing it down.',
  'Aranızda ciddi bir çekim ve kopması zor bir bağlılık vardır ama zamanla eleştiri ve kontrol hissi ağırlaşır. Biriniz yol göstermeye çalışırken diğeriniz sürekli denetlendiğini ve kısıtlandığını hisseder. Sıcak övgü azalıp görev listesi büyüdüğünde ilişkinin neşesi söner. Sorumlulukları paylaşırken birbirinizin özgürlüğüne de yer açtığınızda bağınız çok güçlenir.|A sticky, serious tie binds you, yet judgement and control creep in if left unchecked. What one intends as sensible advice feels like cold criticism to the other. When chores crowd out warmth and praise, joy dries up fast. Keep duties fair while leaving room for play, and this bond matures into deep loyalty.'
 ],
 '0-16':[
  'İlk bakışta fark edilen ışık|Instant visibility and presence',
  'Karşılaştığınız andan itibaren birbirinizin varlığını güçlü biçimde fark edersiniz. Yan yana durduğunuzda birbirinizin duruşunu tamamlar, dışarıya uyumlu ve canlı bir izlenim verirsiniz. Birbirinizin yanında kendinizi saklama gereği duymazsınız. Bu açık sıcaklık hem ilk buluşmada hem uzun yıllarda aranızdaki çekimi korur.|You notice each other’s presence the second paths cross. Standing side by side feels natural, projecting an easy, lively warmth to everyone around. Neither feels pushed to put on a mask beside the other. That clear openness keeps attraction alive well past the first meeting.',
  'Birbirinize ilk anda güçlü bir tepki verirsiniz; kayıtsız kalmak bu ikili için neredeyse imkânsızdır. Dışarıdan bakıldığında tavırlarınız zıt görünür ve bu durum çabuk yanlış anlaşılmaya yol açar. İlk izlenimin ötesine geçip birbirinizin niyetini gördüğünüzde aradaki gerilim çekici bir canlılığa dönüşür. Sabırsız yargıları bıraktıkça birbirinizden çok şey kazanırsınız.|You trigger a strong reaction in each other right away; indifference is never on the table. Contrasting manners stir quick misunderstandings on the surface. Once you look past the first impression to real intent, that edge turns into vivid magnetism. Drop snap judgements, and you open huge doors for each other.'
 ],
 '1-1':[
  'Ev içi ritim ve huzur|Household rhythm and peace',
  'Aynı evin içinde yaşamak, birlikte susmak ve günün yorgunluğunu atmak sizin için son derece kolaydır. Birbirinizin ne zaman sarılmaya, ne zaman yalnız kalmaya ihtiyaç duyduğunu anlatmadan anlarsınız. Küçük ev alışkanlıklarınız birbiriyle çatışmaz, tersine güven duygusunu büyütür. Bu doğal uyum uzun birlikteliklerin en kıymetli temelidir.|Sharing a roof, sitting in silence and unwinding after work feels effortless between you. You sense when the other needs closeness or quiet space without long explanations. Daily domestic habits reinforce comfort instead of sparking petty friction. That natural ease is the bedrock of lasting partnership.',
  'Duygusal ritimleriniz farklı çalıştığı için aynı olaya tamamen ayrı tepkiler verirsiniz. Biriniz derdini hemen anlatıp rahatlamak isterken diğeriniz içine çekilip sessizce sindirir. Ev düzeni ve aile alışkanlıkları konuşulmadan bırakıldığında küçük kırgınlıklar büyür. Farklı rahatlama biçimlerinize saygı duyduğunuzda evinizde sıcak bir orta yol kurulur.|Your emotional rhythms run on different clocks, so one event triggers opposite reactions. One heals by talking it out immediately while the other retreats to process alone. Unspoken expectations around home habits let tiny slights snowball. Respect each other’s way of recharging, and you build a comfortable middle ground.'
 ],
 '1-2':[
  'Duygu ve sözün buluşması|Where feeling meets words',
  'İçinizden geçeni birbirinize anlatmak çok kolay akar; biri hisseder, diğeri o hissi duru bir cümleye döker. Dertleşirken yargılanmadığınızı bilmek ikinizi de hızla rahatlatır. Günlük küçük mesajlar ve akşam sohbetleri aranızdaki bağı sımsıcak tutar. Zor kararlarda hem kalbi hem aklı aynı masada tutmayı başarırsınız.|Sharing what sits inside flows easily here: one feels the pulse and the other puts it into clear words. Talking through worries without judgement brings quick relief. Daily check-ins and unhurried evening chats keep intimacy warm. On big decisions you blend heart and clear thinking naturally.',
  'Biri kalbiyle konuşurken diğeri cümlelerin mantığına takılır ve aynı dili konuşmuyormuş gibi hissedersiniz. Masum bir açıklama yanlış tonda çıktığında hızla duygusal kırgınlık yaratır. Duygular yoğunlaştığında uzun tartışmalar yerine kısa ve yumuşak cümleler işe yarar. Önce dinleyip sonra analiz ettiğinizde aradaki düğüm hemen çözülür.|One speaks from the heart while the other dissects the phrasing, leaving both feeling misread. A casual remark in a flat tone stings far more than intended. When feelings run high, brief gentle words beat long debates every time. Listen for the feeling before offering logic, and knots untie fast.'
 ],
 '1-3':[
  'Şefkat ve tatlı gündelik hayat|Tenderness and everyday grace',
  'Aşk ve ev içi mutluluk açısından en yumuşak, en besleyici bağlardan biri aranızda çalışır. Birbirinize özen göstermek, güzel sofralar kurmak ve nazik davranmak ikinizin de içinden gelir. Tartışmalar büyümeden yumuşar çünkü birbirinizi kırmaya kıyamazsınız. Yan yana geçirdiğiniz sıradan bir akşam bile size gerçek huzur verir.|One of the sweetest, most nurturing bonds in synastry runs between you. Looking after each other, sharing good meals and speaking gently come straight from instinct. Quarrels cool fast because neither has the stomach to wound the other. Even an ordinary Tuesday evening together feels deeply restorative.',
  'Birbirinize karşı sıcak bir ilgi duyarsınız ama şefkat bekleme biçiminiz zaman zaman çakışır. Biri daha fazla ilgi ve güvence ararken diğeri fazla bunaldığını hissedip mesafe koyar. Kırılmamak için gerçek hisleri saklamak aradaki samimiyeti zedeler. Küçük beklentileri siteme dönüştürmeden açıkça paylaştığınızda aranızdaki tatlılık korunur.|Warm affection pulls you close, yet your appetites for closeness and reassurance drift out of sync. One asks for extra tenderness right as the other reaches for air. Swallowing needs to avoid friction quietly dims intimacy. Ask for what you need warmly rather than through hints, and your sweetness holds.'
 ],
 '1-4':[
  'Yoğun tutku ve canlı tepkiler|Strong desire and lively feelings',
  'Aranızda hem güçlü bir fiziksel çekim hem de koruyucu bir sıcaklık vardır. Birbirinizin yanında duygular canlıdır; neşenizi de heyecanınızı da saklamadan yaşarsınız. Zor durumda kaldığınızda birbirinizi savunmak için hemen öne atılırsınız. Bu canlı enerji ilişkiyi yıllar geçse de sıcak ve tutkulu tutar.|Physical chemistry and fierce protectiveness run hand in hand between you. Feelings stay vivid when you are together, bringing real warmth and playful boldness. When trouble hits, you step straight up to defend one another. That live current keeps desire bright across the years.',
  'Çekim çok yüksektir ama duygusal hassasiyetle ani tepki yan yana geldiğinde tartışmalar hızla alevlenir. Birinizin aceleyle söylediği sert bir söz diğerinin kalbinde günlerce kalır. Barışmalar da kavgalar kadar yoğun yaşanır ve bu iniş çıkış ikinizi de yorar. Öfke anında ses tonunu düşürüp incitici sözlerden uzak durduğunuzda tutkunuz zarar görmeden büyür.|Attraction runs electric, yet thin skin meets quick temper and arguments ignite fast. A blunt line tossed off in haste lingers in the other’s heart for days. Make-ups run just as intense as blow-ups, draining you both over time. Keep voices steady when irritated, and passion thrives without bruising trust.'
 ],
 '1-6':[
  'Güvenli sığınak ve sadakat|Safe shelter and loyalty',
  'Birbirinize karşı derin bir sorumluluk ve koruma hissi duyarsınız. Duygusal olarak savunmasız kaldığınız anlarda karşınızdakinin sağlam duruşu size güven verir. Geçici dalgalanmalarda hemen kapıyı çarpmaz, bağınızı sabırla onarırsınız. Yıllar ilerledikçe bu sakin sadakat ilişkinizin en güçlü dayanağına dönüşür.|Deep steadiness and protective care shape how you treat one another. When emotions wobble, the other’s calm presence feels like solid ground. Passing storms never push you straight to the exit; you repair with patience. Over the years this quiet loyalty becomes your strongest anchor.',
  'Aranızda kopması zor, ciddi bir bağ vardır ama duygusal soğukluk ve mesafe hissi sık sık yüzeye çıkar. Biri sıcak bir kucaklama beklerken diğeri görev odaklı ve kapalı kalır. İçine atılan kırgınlıklar zamanla aranıza kalın bir duvar örer. Sevgini yalnız sorumlulukla değil, açık şefkatle de gösterdiğinde bu ağır gerilim yumuşar.|A serious, hard-to-break bond links you, yet emotional reserve and heaviness creep in fast. One longs for open comfort right when the other pulls behind duty and silence. Unspoken hurt stacks into a cold wall over time. Express affection openly alongside dependability, and that chill melts away.'
 ],
 '1-16':[
  'İlk günden aile sıcaklığı|Family warmth from day one',
  'Daha ilk buluşmalardan itibaren karşınızdakinin yanında garip bir tanıdıklık ve rahatlık hissedersiniz. Birbirinizin halinden anlamanız için uzun cümleler kurmanız gerekmez. Günlük hayatı ve ev ortamını paylaşmak ikinize de çok doğal gelir. Bu içten yakınlık aranızdaki bağı hızla derinleştirir.|Right from the first meetings you feel an unexpected ease and familiarity beside each other. Neither needs long speeches to sense how the other is doing. Sharing daily routines and home space feels natural fast. That genuine closeness deepens your bond quickly.',
  'Birbirinizin duygularına karşı son derece açıksınız, bu yüzden küçük bir yüz ifadesi bile hemen büyür. Dışarıdaki tavırla içerideki ihtiyaç çakıştığında yanlış anlaşılmalar başlar. Birbirinizin ruh hâlini kişisel bir tepki sanmamak ilişkinizi çok rahatlatır. Açık ve sakin bir dille ne hissettiğinizi söylediğinizde sıcaklığınız geri gelir.|You pick up on each other’s moods instantly, so a fleeting frown can spark a whole story. Misunderstandings flare when outer manner clashes with inner need. Remembering that a tired mood is not a personal attack brings instant relief. Name feelings calmly out loud, and warmth returns fast.'
 ],
 '2-2':[
  'Aynı dalga boyunda akıl|Minds on the same wavelength',
  'İkiniz de dünyayı benzer bir hız ve merakla okursunuz; sohbetleriniz saatlerce sıkılmadan akar. Plan yaparken, yolculuğa çıkarken ve karar alırken birbirinizi yormadan anlaşırsınız. Ortak espri anlayışınız gergin anları bile saniyeler içinde dağıtır. Bu güçlü zihinsel dostluk ilişkinizi her yaşta taze tutar.|You read the world at a matching pace, so conversations stretch for hours effortlessly. Planning trips, sorting logistics and making decisions takes zero struggle. Shared humour defuses tense moments in seconds. That easy mental friendship keeps your bond fresh at any age.',
  'İkinizin de fikirleri keskindir ama olayları ele alış biçiminiz taban tabana zıt çalışır. Aynı cümleden farklı anlamlar çıkardığınız için gereksiz tartışmalar uzar. Biri hızlı karar verirken diğeri bütün ayrıntıları yeniden sorgular. Dinlerken karşındakinin sözünü kesmeden sonuna kadar beklemek aranızdaki iletişim tıkanıklığını hemen açar.|Both of you think sharply, yet your minds tackle problems from opposite angles. Pulling different meanings from the same sentence drags minor debates out. One decides on the fly while the other checks every loose end. Let each other finish a thought cleanly, and friction clears right up.'
 ],
 '2-3':[
  'Tatlı dil ve zarif uzlaşma|Sweet talk and graceful ease',
  'Aranızda kibar, sıcak ve dinlemesi keyifli bir konuşma dili vardır. Zor bir konuyu bile birbirinizi kırmadan masaya koyup orta yolu bulursunuz. Birbirinizin zevkine, sanatına ve seçimine değer vermek ilişkinize zarafet katar. Küçük notlar, güzel sözler ve uzun kahve sohbetleri bağınızı hep besler.|Your conversation carries real warmth, tact and ease. Even tough subjects land gently on the table and find fair middle ground. Appreciating each other’s taste and ideas brings genuine grace to daily life. Thoughtful texts and lingering coffee talks keep your bond well fed.',
  'Sohbetiniz hoş başlar ama zevk ve öncelik farkları konuşuldukça ince bir inatlaşma çıkar. Kırmamak adına gerçek fikri yumuşatıp geçiştirmek sonradan hayal kırıklığı yaratır. Kibar görünmek uğruna netliği feda etmediğinizde birbirinizi çok daha iyi anlarsınız. Dürüstlüğü tatlı bir üslupla birleştirmek sizin en güçlü anahtarınızdır.|Talk starts warmly, yet contrasting tastes and priorities trigger quiet tug-of-wars. Smoothing over real objections just to sound polite breeds disappointment later. Keeping clarity alongside kindness helps you read each other cleanly. Gentle honesty is the exact key that unlocks your ease.'
 ],
 '2-4':[
  'Kıvrak zekâ ve hız|Quick wit and momentum',
  'Birlikte düşünmek ve harekete geçmek ikinize de büyük bir hız kazandırır. Birinizin bulduğu çözümü diğeri beklemeden uygulamaya koyar ve erteleme ortadan kalkar. Sohbetleriniz canlı, enerjik ve lafı dolandırmayan bir açıklıktadır. Ortak işlerde ve günlük sorunları çözmede harika bir ikili olursunuz.|Thinking and acting together gives both of you serious momentum. One spots the answer and the other puts it in motion without stalling. Conversation stays lively, brisk and refreshingly direct. You make a sharp team for projects and real-world problem solving.',
  'Tartışmalarınız saniyeler içinde hızlanır ve sözler keskin birer oka dönüşür. İkiniz de altta kalmak istemediğiniz için küçük bir fikir ayrılığı büyük bir inatlaşmaya varır. Sonradan pişman olacağınız cümleler tam bu hararetli anlarda çıkar. Konuşma sertleştiğinde tempo düşürüp konuya odaklanmak bu zekâyı kavgadan çıkarıp üretime taşır.|Arguments accelerate in seconds here, turning words razor-sharp. Neither wants to back down, so a small disagreement swells into a heated clash. Lines you later regret spill out right in that rush. Slow the pace and stick to the topic when sparks fly, and that sharp energy becomes productive.'
 ],
 '2-6':[
  'Sağlam karar ve planlama|Sound plans and clarity',
  'Birlikte oturduğunuzda dağınık fikirler hemen net bir plana ve takvime dönüşür. Biriniz yaratıcı öneri getirirken diğeriniz gerçekçi çerçeveyi çizer ve hataları önceden görürsünüz. Ortak finans, iş ve gelecek planlarında birbirinize tam güven duyarsınız. Ciddi konuşmalar sizi korkutmaz, tersine aranızdaki saygıyı büyütür.|Sitting down together turns scattered ideas into crisp, workable plans. One brings fresh angles while the other builds realistic structure and catches snags early. You trust each other’s judgement on money, work and long-range goals. Serious talks deepen your respect instead of weighing you down.',
  'İletişiminizde eleştirel ve mesafeli bir ton kolayca baskın çıkar. Biriniz hevesle yeni bir fikir açarken diğeriniz hemen riskleri sıralayıp hevesi söndürür. Karşılıklı yargılanma korkusu zamanla konuşma isteğini azaltır. Önce fikrin iyi yanını görüp sonra gerçekçi düzenlemeyi önerdiğinizde mükemmel bir denge kurarsınız.|A sceptical, overly critical tone slips into your conversations easily. One shares an excited idea and the other immediately lists every flaw until enthusiasm dies. Fear of being picked apart eventually shrinks open talk. Name what works before trimming the risks, and you strike a strong balance.'
 ],
 '2-16':[
  'Kolay açılan ilk sohbet|Effortless first conversation',
  'Tanıştığınız ilk dakikalarda bile konuşacak ortak bir konu hemen bulunur ve sessizlik hiç garip durmaz. Birbirinizin bakış açısını merak eder, günlük hayatın ayrıntılarını paylaşmaktan keyif alırsınız. Dışarıda birlikte vakit geçirmek, gezmek ve yeni insanlarla tanışmak ikinize de çok yakışır. Bu rahat iletişim ilişkinin kapısını hep açık tutar.|Even in your very first minutes together, conversation flows and silences never feel stiff. You stay genuinely curious about each other’s take on the world. Going out, exploring and meeting friends together feels effortless. That natural openness keeps the door between you wide open.',
  'İlk tanışmada güçlü bir merak doğar ama üslup farkınız yüzünden sözleriniz çabuk yanlış yorumlanır. Biri doğrudan konuşurken diğeri bunu soğukluk ya da sabırsızlık sanır. Birbirinizin konuşma tarzına alıştıkça bu ilk pürüz yerini canlı bir paylaşıma bırakır. Niyet sormadan varsayım yapmamak ilişkinizi hızla yumuşatır.|Curiosity sparks right away, yet contrasting communication styles cause quick misreadings. Direct phrasing from one sounds blunt or impatient to the other. Once you learn each other’s rhythm, those early bumps smooth into lively exchange. Ask intent instead of assuming it, and ease returns immediately.'
 ],
 '3-3':[
  'Ortak zevk ve estetik uyum|Shared taste and harmony',
  'Hayattan keyif alma biçiminiz, estetik anlayışınız ve sevgi diliniz birbirine çok yakındır. Aynı mekanları sever, benzer müzik ve tatlarda buluşur, birlikte vakit geçirirken hiç zorlanmazsınız. İlişkinizde kabalık değil nezaket ve ortak keyif öne çıkar. Birlikte kurduğunuz sosyal hayat ve ev ortamı ikinizin de içine siner.|Your tastes, pleasures and love languages align effortlessly. You gravitate to the same places, music and comforts, making time together easy and joyful. Grace and shared enjoyment set the tone rather than rough edges. Both your home and social life feel right to both of you.',
  'İkinizin de sevgi ve konfor anlayışı güçlüdür ama öncelikleriniz ayrı yönlere çeker. Harcama alışkanlıkları, tatil planları ve sosyal tempo konusunda sık sık pazarlık yapmanız gerekir. Birbirinizi memnun etmek için kendi zevkinizden sürekli vazgeçmek gizli bir tatminsizlik doğurur. Bütçe ve eğlence tercihlerinizde adil bir denge kurduğunuzda ortak keyfiniz büyür.|Both of you care deeply about love and comfort, yet your priorities pull in separate lanes. Spending habits, holidays and social pace need active negotiation. Constantly surrendering your own taste just to keep harmony builds quiet frustration. Set a fair split for budgets and outings, and shared joy blossoms.'
 ],
 '3-4':[
  'Güçlü kimya ve çekim|Magnetic chemistry and desire',
  'Romantik çekim ve fiziksel kimya açısından sinastrinin en parlak bağlarından biri aranızda çalışır. Yan yana geldiğinizde aradaki kıvılcım kendiliğinden yükselir ve ilgisiz kalmak imkânsızdır. Şefkatle tutku birbirini boğmadan dengede yürür. Yıllar geçse de birbirinize duyduğunuz arzu ve beğeni canlı kalır.|One of synastry’s brightest sparks of romance and physical chemistry lights up between you. Attraction rises effortlessly whenever you are in the same room. Tenderness and desire move in step without crowding each other out. Even years in, genuine magnetism stays alive.',
  'Aranızdaki çekim son derece yoğun ve baş döndürücüdür ama tempo farkınız kıvılcımı kolayca tartışmaya çevirir. Biri incelik ve sabır beklerken diğeri hızlı ve doğrudan ilerler. Kıskançlık ve inat devreye girdiğinde en tatlı akşam bile gerilir. Arzuyu bir güç oyununa çevirmeden karşılıklı özen gösterdiğinizde bu kimya eşsiz bir canlılık verir.|Desire runs electric and heady here, yet mismatched tempos turn sparks into spats quickly. One asks for finesse and warmth while the other pushes straight ahead. Jealousy and stubbornness can tighten even a sweet evening. Keep passion free of power games, and this chemistry stays unforgettable.'
 ],
 '3-6':[
  'Sadakat ve uzun ömürlü söz|Loyalty and lasting devotion',
  'Bu bağ aşkı geçici heyecandan çıkarıp kalıcı bir ortaklığa bağlayan en sağlam tutkallardan biridir. Birbirinize duyduğunuz sevgi yalnız iyi günlerde değil, zor zamanlarda da ayakta kalır. Sadakat, emek ve karşılıklı güven ilişkinizin doğal karakteridir. Yıllar geçtikçe birbirinize olan bağlılığınız zayıflamaz, aksine oturur.|This tie is one of the strongest glues turning romance into lasting partnership. Affection holds steady not only on sunny days but through rough stretches too. Loyalty, real follow-through and quiet trust define how you love. Time strengthens your devotion instead of fading it.',
  'Birbirinizden kopmak zordur ama zamanla sevginin üzerine görev duygusu ve mesafe çöker. Biri daha sıcak, daha rahat bir yakınlık ararken diğeri fazla ölçülü ve temkinli davranır. Beğenilmediğini hissetmek aradaki romantizmi hızla soğutur. İlişkiyi sadece sorumlulukla değil, düzenli ilgi ve küçük sürprizlerle beslediğinizde bu bağ çok uzun yaşar.|Walking away feels hard here, yet duty and caution can weigh down romance over time. One craves warm spontaneity while the other stays guarded and measured. Feeling unappreciated cools affection quickly. Feed the bond with steady affection and small delights alongside loyalty, and it endures.'
 ],
 '3-16':[
  'İlk görüşte çekim ve sıcaklık|Warmth and charm at first sight',
  'İlk karşılaştığınız anda aranızda yumuşak, davetkâr bir beğeni doğar. Birbirinizin görünüşü, tavrı ve zarafeti sizi hemen çeker; yan yana olmayı doğal olarak istersiniz. Çevrenizdeki insanlar da aranızdaki bu sıcak uyumu ilk bakışta hisseder. İlişkinizin vitrini de içi de sıcak ve çekici kalır.|Gentle, inviting charm sparks the moment you meet. You are drawn naturally to each other’s presence, style and warmth, wanting simply to stay close. Friends notice the easy harmony between you straight away. Both the outer look and inner feel of this bond stay warm.',
  'İlk bakışta güçlü bir beğeni oluşur ama dışarıya yansıyan beklentiler zamanla sizi zorlar. Biriniz diğerinin tavrını gereğinden fazla süslü ya da fazla mesafeli bulur. Birbirinizi idealize etmek yerine gerçek hâlinizle tanıdıkça aradaki uyum oturur. Gösterişten uzak, samimi bir sıcaklık bu bağı güzelleştirir.|Immediate admiration pulls you in, yet surface expectations create friction later. One reads the other’s manner as too polished or too cool. Letting go of an idealised picture to meet the real person settles the bond fast. Unforced honesty keeps the attraction genuine.'
 ],
 '4-4':[
  'Ortak hareket ve cesaret|Shared drive and courage',
  'Aksiyon, hız ve mücadele biçiminiz birbiriyle uyum içinde çalışır. Birlikte harekete geçtiğinizde kimse sizi kolay durduramaz; zorlu işleri omuz omuza hızla bitirirsiniz. Fiziksel enerji ve ortak macera ilişkinizi sürekli taze tutar. Enerjinizi birbirinize değil ortak hedeflere yöneltmeniz doğal gelir.|Your pace, drive and way of taking action move in lockstep. Once you launch together, tough tasks get finished fast side by side. Physical energy and shared adventure keep life vibrant. Directing that fire towards common goals comes naturally.',
  'İkinizin de tepkisi hızlı ve sert olduğu için aranızda rekabet havası kolayca doğar. Aynı işi kendi yönteminizle yapmakta ısrar ettiğinizde tartışmalar çabuk büyür. Haklılık yarışına girdiğinizde asıl mesele unutulur ve ikiniz de yorulursunuz. Görevleri baştan ayırıp spor ya da hareketle gerilimi attığınızda bu yüksek enerji harika bir güce dönüşür.|Quick, forceful reactions on both sides easily spark rivalry. Insisting on doing things your own way turns minor tasks into sharp clashes. Fighting to win obscures the real issue and leaves you both spent. Divide lanes clearly and burn off steam through active pursuits, and that fire becomes pure fuel.'
 ],
 '4-6':[
  'Hız ve sabır dengesi|Balance of speed and patience',
  'Birinizin atılganlığı diğerinin soğukkanlı stratejisiyle birleşince ortaya çok sağlam sonuçlar çıkar. Biri kapıyı açar, diğeri o düzenin ayakta kalmasını sağlar. Zorlu dönemlerde paniğe kapılmadan somut adımlar atarsınız. Bu dengeli iş bölümü hem aşkta hem ortak projelerde büyük güven verir.|One partner’s bold drive pairs with the other’s cool strategy to deliver real results. One opens the door while the other keeps the structure standing. Under pressure you skip panic and take concrete steps. That steady partnership builds deep trust in love and shared work alike.',
  'Biri gaza basarken diğerinin frene dokunması aranızda en sık yaşanan sürtüşmedir. Hızlı ilerlemek isteyen taraf sürekli engellendiğini, temkinli taraf ise gereksiz riske itildiğini hisseder. Bu inatlaşma uzadığında hem heves hem sabır tükenir. Küçük deneme adımları üzerinde anlaştığınızda biri hızını, diğeri güvenini kaybetmeden ilerler.|One hits the gas right as the other taps the brake, creating unmistakable friction. The fast mover feels blocked while the cautious planner feels pushed into reckless risk. Dragging that tug-of-war out drains both enthusiasm and patience. Agree on small test steps first, and you move forward without losing trust.'
 ],
 '4-16':[
  'Güçlü fiziksel enerji|Bold physical presence',
  'Bir araya geldiğinizde ortamın enerjisi anında yükselir ve aranızda net bir fiziksel çekim çalışır. Birbirinize cesaret verir, çekindiğiniz adımları yan yanayken kolayca atarsınız. İlişkinizde pasif bekleyiş değil canlı hareket ve açık niyet vardır. Birlikte aktif bir yaşam kurmak ikinize de çok iyi gelir.|Energy lifts the moment you meet, backed by clear physical magnetism. You embolden each other to take steps you hesitated over alone. Open intent and lively motion replace passive waiting. Building an active life together suits you both.',
  'İlk andan itibaren güçlü bir kıvılcım çakar ama sabırsız tavırlar aranızda hemen gerginlik üretir. Birinin doğrudan çıkışı diğerine saldırgan ya da aceleci görünür. Ego çarpışmasına girmeden açık ve sakin bir sınır çizdiğinizde bu çekim çok sağlıklı akar. Kişisel alanlara saygı göstermek aranızdaki elektriği korur.|A sharp spark hits right away, yet blunt impulses stir quick tension. One partner’s directness lands as pushy or rushed to the other. Setting calm, clear boundaries without ego battles lets that attraction flow cleanly. Respecting personal space keeps the electricity bright.'
 ],
 '6-6':[
  'Ortak düzen ve zaman anlayışı|Shared order and timing',
  'Sorumluluk, çalışma disiplini ve uzun vadeli hedefler konusunda benzer bir ciddiyet taşırsınız. Birbirinizin sınırlarına saygı duyar, büyük kararları aceleye getirmeden sağlam temele oturtursunuz. Hayatın pratik yüklerini paylaşırken adalet duygunuz uyumlu çalışır. Yıllara yayılan dayanıklı bir ortaklık kurmanız kolaydır.|You share a matching seriousness around duty, discipline and long-term goals. Respecting each other’s limits lets big decisions rest on firm footing. Practical life duties split cleanly and fairly between you. Building an alliance that holds across decades comes naturally.',
  'Kurallarınız ve sınır anlayışınız birbirinden farklı çalıştığı için düzen konularında sürtüşme çıkar. İkiniz de kendi yönteminin tek doğru yol olduğuna inanırsanız esneklik kaybolur. Katı kurallar yerine ikinizin de nefes aldığı sade anlaşmalar yaptığınızda bu gerginlik dağılır. Ortak planlarda yumuşak bir esneklik ilişkinizi çok rahatlatır.|Contrasting rules and habits around structure cause friction over daily order. Insisting that only one method works squeezes flexibility right out of the room. Replace rigid rules with simple agreements that let both sides breathe, and tension eases fast. Gentle give-and-take on shared plans keeps both of you far more relaxed.'
 ],
 '6-16':[
  'Ciddi ilk izlenim ve güven|Serious presence and trust',
  'Daha ilk tanışmada birbirinize karşı saygı ve ciddiyet duyarsınız. Boş vaatler yerine somut davranışlarla güven kurar, sözünüzün arkasında durursunuz. Dışarıya da oturaklı, birbirine destek olan sağlam bir çift görüntüsü verirsiniz. Bu duruş uzun soluklu ilişkilerde büyük bir güvence sağlar.|Mutual respect and quiet seriousness show up from your very first meeting. Trust builds through real actions rather than smooth talk. To everyone around, you look steady, grounded and genuinely supportive. That backbone creates deep security over the long haul.',
  'Başlangıçta aranızda mesafeli ve temkinli bir hava oluşur; birbirinize hemen açılmak kolay gelmez. Biriniz diğerinin bakışını fazla ciddi ya da yargılayıcı okuyup savunmaya geçer. Zaman tanıyıp küçük güvenceler biriktirdikçe bu soğuk kabuk kırılır ve sağlam bir sadakate dönüşür. İlk mesafeyi kusur saymadan sabırla yaklaştığınızda güçlü bir bağ kurarsınız.|Caution and reserve colour the start, making it slow to open up right away. One misreads the other’s serious look as judgement and pulls back. Give the bond time and steady proof, and that cool shell cracks into solid loyalty. Patience past the early frost pays off richly.'
 ],
 '16-16':[
  'Aynı kapıdan hayata bakmak|Meeting life from the same door',
  'İnsanlara yaklaşımınız, dışarıdaki ritminiz ve yeni ortamlara giriş biçiminiz birbirine çok yakındır. Aynı tempoda yürür, davetlerde ve yeni başlangıçlarda birbirinizi hiç zorlamadan tamamlarsınız. Hayat tarzlarınızın örtüşmesi günlük kararları büyük ölçüde kolaylaştırır. Birlikte yeni bir düzen kurmak ikiniz için de çok akıcı ilerler.|Your social pace, manner and way of stepping into new rooms align naturally. You walk at the same rhythm and complement each other effortlessly around other people. Matching lifestyles make daily choices smooth and light. Starting fresh chapters together flows without friction.',
  'Dış dünyaya verdiğiniz ilk tepkiler tamamen zıt kutuplardan gelir; biri hızla öne atılırken diğeri durumu ölçüp bekler. Sosyal ortamda bu fark birbirinizi ayrı yönlere çektiğiniz için yorucu olur. Oysa iki farklı bakış açısını birleştirdiğinizde tek başınıza göremediğiniz fırsatları yakalarsınız. Birbirinizin tarzını değiştirmeye çalışmadığınızda bu zıtlık harika bir denge kurar.|Your first instincts in the outer world pull from opposite poles: one leaps in while the other pauses to read the room. Around friends that mismatch can feel tugged in two directions. Combine both angles, though, and you catch opportunities neither sees alone. Stop trying to remake each other’s style, and contrast becomes balance.'
 ],
 '0-10':[
  'Yol kesişmesi ve büyüme bağı|Fated meeting and growth bond',
  'Birbirinizin hayat yönünü açan, tesadüf gibi durmayan güçlü bir karşılaşmadır. Yan yana geldiğinizde eski alışkanlıklar geride kalır ve ikiniz de potansiyelinizi daha cesur kullanmaya başlarsınız. Uzun yıllar geçse de birbirinize öğretecek yeni bir şey bulursunuz. Birlikte geleceğe baktığınızda kendinizi tam olmanız gereken yerde hissedersiniz.|A rare crossing that opens each other’s real path rather than feeling accidental. Together outdated habits drop away and both step more boldly into your true potential. Even years later you keep sparking fresh growth in one another. Looking ahead side by side feels right where you belong.'
 ],
 '1-10':[
  'Kalpten tanıdıklık bağı|Deep emotional recognition',
  'İlk tanışmadan itibaren garip bir yakınlık ve kalpten gelen koruma hissi oluşur. Birbirinizin duygusal yaralarını büyütmeden sarar, geleceğe doğru güvenle yol alırsınız. Aile ve yuva kurma fikri bu bağda son derece doğal biçimde filizlenir. Yıllar içinde aranızdaki sıcaklık zayıflamaz, tersine olgunlaşır.|An unmistakable warmth and instinctive sense of recognition show up right away. You soothe old emotional bruises without drama and move forward with quiet trust. Talk of building a shared home rises naturally here. Years deepen your tenderness instead of dimming it.'
 ],
 '3-10':[
  'Unutulmaz sevgi ve çekim bağı|Unforgettable love bond',
  'Aşk, güzellik ve kalıcı çekim açısından sinastrinin en tatlı bağlarından biridir. Birbirinizin yanında neşeniz artar; sevgiyi paylaşmak ve ortak keyifler üretmek ikinize de zahmetsiz gelir. Zor dönemlerde bile aradaki beğeni ve yumuşaklık sizi yeniden birleştirir. Yıllar geçse de birbirinizin gözündeki sıcaklığı korursunuz.|One of synastry’s sweetest ties for lasting affection, charm and shared joy. Life feels brighter side by side, and expressing love flows without effort. Even after rough patches, genuine warmth pulls you back together fast. Years pass without dulling the fondness in your eyes.'
 ]
};

const keyOf=(a,b)=>a<=b?a+'-'+b:b+'-'+a;

// Pure sign-and-rising compatibility (used by the measurement-free Signs & Compatibility Guide too).
export function pairCompatibility(sunA,sunB,risingA,risingB,{t,en,zodiac}){
 const signText=say(signPairs[keyOf(sunA,sunB)],en);
 const rel=signRelation(sunA,sunB);
 const risingRel=risingA!=null&&risingB!=null?signRelation(risingA,risingB):null;
 const risingText=risingRel?say(risingBonds[risingRel],en):'';
 // Midpoint of two signs on the zodiac wheel (centre of each sign: s*30+15).
 const midSign=Math.floor(midpoint(sunA*30+15,sunB*30+15)/30);
 const sharedText=say(compositeSun[midSign],en);
 const relLabel={
  same:t('Aynı burç · Güçlü ayna etkisi','Same sign · Strong mirror bond'),
  opposite:t('Karşıt burç · Mıknatıs ve tamamlanma','Opposite signs · Magnetic completion'),
  trine:t('Aynı element · Doğal ve akıcı uyum','Same element · Effortless harmony'),
  sextile:t('Uyumlu element · Canlı ve besleyici bağ','Complementary elements · Lively spark'),
  square:t('Dik açı · Yüksek çekim ve tempo farkı','Square signs · High spark and contrast'),
  adjust:t('Farklı dünyalar · Merak ve keşif bağı','Contrasting worlds · Discovery bond')
 }[rel];
 return {
  title:`${zodiac[sunA]} – ${zodiac[sunB]}`,
  relLabel,
  signText,
  risingTitle:risingRel?`${zodiac[risingA]} – ${zodiac[risingB]}`:'',
  risingText,
  midSign,
  midName:zodiac[midSign],
  sharedText
 };
}

const capName=(s,en)=>String(s||'').trim().replace(/\S+/g,w=>w[0].toLocaleUpperCase(en?'en':'tr')+w.slice(1));
export function synastry(birthA,birthB,hasTimeB,c,opts={}){
 const {t,en,name,zodiac,kinds,areas}=c;
 const hasTimeA=opts.hasTimeA!==false;
 const nameA=capName(opts.nameA,en)||t('1. Kişi','Person 1');
 const nameB=capName(opts.nameB,en)||t('2. Kişi','Person 2');
 const cross=crossAspects(birthA,birthB,hasTimeB,hasTimeA);
 const allNotes={...pairNotes,...extraPairNotes,...deepPointNotes};
 const sunA=sign(birthA.x[0]),sunB=sign(birthB.x[0]);
 const moonA=sign(birthA.x[1]),moonB=sign(birthB.x[1]);
 const venA=sign(birthA.x[3]),venB=sign(birthB.x[3]);
 const marsB=sign(birthB.x[4]);
 const ascA=hasTimeA?sign(birthA.x[16]):null,ascB=hasTimeB?sign(birthB.x[16]):null;
 // Compute 4 transparent scores (38..96) from real element harmony + cross aspects.
 const bucket={emotion:50+elemScore(moonA,moonB),spark:50+elemScore(venA,venB),talk:50+elemScore(sign(birthA.x[2]),sign(birthB.x[2])),longterm:50+elemScore(sunA,sunB)};
 const add=(k,delta)=>{bucket[k]+=delta};
 for(const [a,b,ang,err] of cross){
  const k=keyOf(a,b),soft=ang===0||ang===60||ang===120,w=(1-err/8)*(soft?11:-5);
  if(['0-1','1-1','1-3','1-16','1-10','1-5','1-8','1-9'].includes(k))add('emotion',w*(Math.max(a,b)>6?.65:1));
  if(['3-4','3-3','0-3','3-16','4-4','1-4','3-10','3-5','3-7','3-8','3-9','4-9'].includes(k))add('spark',w*(k==='3-4'?1.35:Math.max(a,b)>6?.7:1));
  if(['2-2','0-2','1-2','2-3','2-16','2-4'].includes(k))add('talk',w);
  if(['0-6','1-6','3-6','6-6','0-0','0-1','4-6','6-16','0-10','0-5','0-17','3-17'].includes(k))add('longterm',k.includes('6')&&ang===0?8:w*(Math.max(a,b)>6?.7:1));
 }
 if(hasTimeA&&hasTimeB&&signRelation(ascA,ascB)==='opposite')add('spark',8);
 const clamp=v=>Math.max(38,Math.min(96,Math.round(v)));
 const pillars=[
  {id:'emotion',label:t('Duygusal bağ','Emotional bond'),score:clamp(bucket.emotion)},
  {id:'spark',label:t('Çekim ve tutku','Attraction and passion'),score:clamp(bucket.spark)},
  {id:'talk',label:t('Akıl ve iletişim','Mind and communication'),score:clamp(bucket.talk)},
  {id:'longterm',label:t('Sadakat ve uzun vade','Loyalty and longevity'),score:clamp(bucket.longterm)}
 ];
 // Select up to 9 strongest distinct unordered planet pairs (personal + outer + Nodes + Chiron/Lilith/Vertex/MC).
 const seen=new Set(),highlights=[];
 for(const [a,b,ang,err] of cross){
  const k=keyOf(a,b);
  if(seen.has(k)||!allNotes[k])continue;
  seen.add(k);
  const hi=Math.max(a,b);
  const soft=ang===60||ang===120||hi===10||hi===11||hi===15||(ang===0&&![4,6,7,8,9,12,13].includes(hi))||(ang===0&&a===b&&a<4)||(ang===0&&hi===5)||(ang===0&&hi===17);
  const [head,good,hard]=allNotes[k];
  highlights.push({
   a,b,ang,err,soft,
   outer:hi>=5&&hi<=15&&hi!==6,
   title:say(head,en),
   cap:`${nameA} ${name[a]} – ${nameB} ${name[b]} · ${kinds[ang]}`,
   text:say(soft?good:hard||good,en)
  });
  if(highlights.length>=9)break;
 }
 // Bespoke 78 Sun-sign pair reading + Rising comparison + Bidirectional House Overlays + Partner love portrait + Full Composite Chart!
 const signReading=say(signPairs[keyOf(sunA,sunB)],en);
 const sunRelLabel=pairCompatibility(sunA,sunB,ascA,ascB,{t,en,zodiac}).relLabel;
 const risingRel=hasTimeA&&hasTimeB?signRelation(ascA,ascB):null;
 const risingText=risingRel?say(risingBonds[risingRel],en):'';
 const sunOverlayHouse=hasTimeA?houseAt(birthB.x[0],birthA.c):null;
 const venOverlayHouse=hasTimeA?houseAt(birthB.x[3],birthA.c):null;
 const overlayText=hasTimeA?say(overlayNotes[sunOverlayHouse],en):'';
 const overlayArea=hasTimeA&&areas?areas[sunOverlayHouse]:'';
 const venOverlayArea=hasTimeA&&areas?areas[venOverlayHouse]:'';
 const overlays=bidirectionalOverlays(birthA,birthB,hasTimeA,hasTimeB,nameA,nameB,c);
 const partnerProfile=say(partnerVenus[venB],en)+' '+say(partnerMoon[moonB],en)+' '+say(partnerMars[marsB],en);
 const selfProfile=say(partnerVenus[venA],en)+' '+say(partnerMoon[moonA],en)+' '+say(partnerMars[sign(birthA.x[4])],en);

 // Full Midpoint Composite chart analysis (Sun, Moon, Venus, Mars, optional Ascendant + top 3 internal aspects).
 const comp=opts.rel?.comp||compositeChart(birthA,birthB,hasTimeA,hasTimeB);
 const compSunIdx=sign(comp.x[0]),compMoonIdx=sign(comp.x[1]),compVenIdx=sign(comp.x[3]),compMarsIdx=sign(comp.x[4]);
 const compAscIdx=comp.hasAsc?sign(comp.x[16]):null;
 const compSunH=comp.hasAsc&&comp.h?.[0]?comp.h[0]:null;
 const compNodeIdx=comp.x[10]!=null?sign(comp.x[10]):null;
 const sharedText=say(compositeSun[compSunIdx],en);
 const compAspects=[];
 const seenCA=new Set();
 for(const [p,q,ang,err] of comp.aspects){
  const k=keyOf(p,q);
  if(seenCA.has(k)||!compAspectText[k])continue;
  seenCA.add(k);
  const soft=ang===60||ang===120||(ang===0&&![6,7,8,9].includes(Math.max(p,q)));
  const [title,good,hard]=compAspectText[k];
  compAspects.push({p,q,ang,err,soft,title:say(title,en),cap:kinds[ang],text:say(soft?good:hard||good,en)});
  if(compAspects.length>=3)break;
 }
 const composite={
  raw:comp,
  sunSign:zodiac[compSunIdx],sunText:sharedText,
  sunHouse:compSunH,sunHouseText:compSunH?say(compSunHouse[compSunH-1],en):'',
  moonSign:zodiac[compMoonIdx],moonHouse:comp.hasAsc&&comp.h?.[1]?comp.h[1]:null,moonText:say(compMoonSign[compMoonIdx],en),
  venusSign:zodiac[compVenIdx],venusHouse:comp.hasAsc&&comp.h?.[3]?comp.h[3]:null,venusText:say(compVenusSign[compVenIdx],en),
  marsSign:zodiac[compMarsIdx],marsHouse:comp.hasAsc&&comp.h?.[4]?comp.h[4]:null,marsText:say(compMarsSign[compMarsIdx],en),
  ascSign:compAscIdx!=null?zodiac[compAscIdx]:'',
  ascText:compAscIdx!=null?say(compAscSign[compAscIdx],en):'',
  nodeSign:compNodeIdx!=null?zodiac[compNodeIdx]:'',
  nodeText:compNodeIdx!=null?say(compNodeSign[compNodeIdx],en):'',
  aspects:compAspects
 };

 // Professional layers: 4-Axis Core Diagnostic, 7th-House Rulers & Receptions, Juno Marriage Axis, Element Balance, Dual Progress, Eclipses, BiWheel & Tech Table!
 const coreAxes=analyzeCoreAxes(birthA,birthB,cross,hasTimeA,hasTimeB,nameA,nameB,c);
 const seventhAndReceptions=analyzeSeventhAndReceptions(birthA,birthB,hasTimeA,hasTimeB,nameA,nameB,c);
 const juno=analyzeJuno(birthA,birthB,comp,hasTimeA,hasTimeB,nameA,nameB,c);
 const elements=analyzeElements(birthA,birthB,c);
 const dynamics=analyzeCoupleDynamics(birthA,birthB,cross,seventhAndReceptions,juno,elements,hasTimeA,hasTimeB,nameA,nameB,c);
 const dualProgress=analyzeDualProgress(opts.rel?.progA,opts.rel?.progB,hasTimeA,hasTimeB,nameA,nameB,c);
 const eclipses=analyzeEclipses(opts.rel?.eclipses,nameA,nameB,c);
 const biWheel=biWheelSvg(birthA,birthB,cross,hasTimeA,hasTimeB,nameA,nameB,c);
 const techTable=techTableHtml(birthA,birthB,comp,hasTimeA,hasTimeB,nameA,nameB,c);

 // Live sky + 24-month relationship transits + optional Meeting / Relationship Start chart!
 const transits=opts.rel?analyzeRelationshipTransits(opts.rel,birthA,birthB,hasTimeA,hasTimeB,nameA,nameB,c):null;
 const meeting=opts.meet?analyzeMeetingChart(opts.meet,birthA,birthB,comp,hasTimeA,hasTimeB,nameA,nameB,opts.meetDateStr||'',c):null;

 const summary=signReading;
 const overall=Math.round(pillars.reduce((s,p)=>s+p.score,0)/pillars.length);
 const topPillar=[...pillars].sort((a,b)=>b.score-a.score)[0];
 const headline=overall>=78
  ?t('Doğal uyum ve güçlü çekim','Natural harmony and strong pull')
  :overall>=64
  ?t('Canlı denge ve öğretici bağ','Lively balance and rewarding bond')
  :t('Yüksek kıvılcım, açık çaba isteyen bağ','High spark that rewards honest effort');
 const synthesis=buildCoupleSynthesis({
  a:birthA,b:birthB,hasTimeA,hasTimeB,cross,relationship:opts.relationship,rel:opts.rel,meeting,seventhAndReceptions,juno,elements,
  composite,overlays,transits,eclipses,nameA,nameB,c
 });
 const pairSigns={
  a:[zodiac[sunA],zodiac[moonA],hasTimeA?zodiac[ascA]:'',zodiac[venA]],
  b:[zodiac[sunB],zodiac[moonB],hasTimeB?zodiac[ascB]:'',zodiac[venB]]
 };
 return {
  overall,headline,summary,sunRelLabel,
  signTitle:`${zodiac[sunA]} – ${zodiac[sunB]}`,
  risingTitle:hasTimeA&&hasTimeB?`${zodiac[ascA]} – ${zodiac[ascB]}`:'',
  risingText,
  overlayHouse:sunOverlayHouse!=null?sunOverlayHouse+1:null,
  overlayArea,
  venOverlayHouse:venOverlayHouse!=null?venOverlayHouse+1:null,
  venOverlayArea,
  overlayText,
  overlays,
  partnerProfile,
  selfProfile,
  partnerSigns:{sun:zodiac[sunB],moon:zodiac[moonB],venus:zodiac[venB],mars:zodiac[marsB]},
  selfSigns:{sun:zodiac[sunA],moon:zodiac[moonA],venus:zodiac[venA],mars:zodiac[sign(birthA.x[4])]},
  compSign:zodiac[compSunIdx],
  sharedText,
  composite,
  coreAxes,
  dynamics,
  synthesis,
  seventhAndReceptions,
  juno,
  elements,
  dualProgress,
  eclipses,
  biWheel,
  techTable,
  transits,
  meeting,
  pillars,highlights,topPillar,pairSigns,hasTimeA,hasTimeB
 };
}

// Exported for automated quality tests across every single synastry text.
export const allSynastryTexts=()=>[
 ...Object.values(signPairs),
 ...Object.values(risingBonds),
 ...overlayNotes,
 ...compositeSun,
 ...Object.values(pairNotes).flatMap(([,g,h])=>h?[g,h]:[g])
];
export const allPartnerParts=()=>[...partnerVenus,...partnerMoon,...partnerMars];
