// Advanced professional synastry layers:
// - Chiron, Lilith & Vertex cross-aspects
// - 12 Composite Sun House & 12 Composite North Node readings
// - 4-Axis Relationship Core Diagnostic (Emotion, Chemistry/5-8th House, Mind, Loyalty/Saturn-7th Ruler)
// - 7th-House Ruler Cross-Links & Mutual Receptions
// - Couple Element & Modality Balance
// - Dual Secondary Progressed Cycle Synergy + Upcoming Eclipses
// - Dual-Chart BiWheel SVG & Closed Technical Table. Turkish|English.
import {owner,sign} from './evidence.js';
import {wrap} from './engine.js';
import {houseAt,month} from './periods.js';
import {progPhaseMeta} from './year-synthesis.js';

const say=(v,en)=>v.split('|')[+en];
const diff=(a,b)=>wrap(a-b+180)-180;
const keyOf=(a,b)=>a<=b?a+'-'+b:b+'-'+a;
const cap=(s,en)=>s?s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1):'';
const esc=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

// 1. Chiron (12), Lilith (13), Vertex (15) deep cross-aspect readings [title, soft, hard]
export const deepPointNotes={
 '0-12':[
  'Şifa ve özgüven aynası (Kiron)|Healing and confidence mirror (Chiron)',
  'Birbirinizin eski kırgınlıklarını büyütmeden saran, yargısız ve güçlendirici bir yakınlık kurulur. Yan yana durdukça geçmişte çekindiğiniz yönleriniz güvenle açılır.|An unforced, reassuring bond soothes old bruises without drama. Standing side by side helps once-guarded sides of your character open with fresh confidence.',
  'Birbirinizin en hassas özgüven noktasına farkında olmadan dokunursunuz; küçük bir eleştiri beklenenden derin yankılanır. Sert söz yerine açık şefkat seçtiğinizde bu temas büyük bir iyileşmeye dönüşür.|You touch each other’s tenderest pride spots easily, making casual remarks sting deeper than intended. Choosing gentle honesty over sharp critique turns this spot into real healing.'
 ],
 '1-12':[
  'Duygusal şifa ve ince anlayış (Kiron)|Emotional healing and quiet care (Chiron)',
  'Eski duygusal yaraları konuşmadan anlayan nadir bir yumuşaklık aranızda çalışır. Zor anlarda yargılanmadan dinlenmek ikinize de derin bir iç huzur kazandırır.|Rare tenderness lets you recognise old emotional hurts without long speeches. Feeling heard without judgement brings both of you deep inner ease.',
  'Eski aile ve geçmiş hassasiyetleriniz bu ilişkide hızla tetiklenir; savunma duvarları çabuk yükselir. Kırılganlığınızı saklamadan sakin cümlelerle paylaştığınızda birbirinizin en iyi sığınağı olursunuz.|Old family sensitivities surface quickly here, raising defensive walls fast. Sharing vulnerability calmly instead of withdrawing turns you into each other’s safest refuge.'
 ],
 '3-12':[
  'Sevgiyle onaran bağ (Kiron)|Affection that repairs trust (Chiron)',
  'İlişkide değer görme ve sevilme konusunda eski şüpheleri yumuşatan sıcak bir çekim vardır. Karşılıklı özen ve nezaket kalbinizdeki eski kabukları sessizce çözer.|Warm affection gently eases old doubts about feeling truly valued and loved. Steady kindness and mutual appreciation dissolve guardedness naturally.',
  'Beğenilme ve terk edilme hassasiyeti zaman zaman gereksiz alınganlık yaratır. Sevgini yalnız varsayıma bırakmayıp açık söz ve tutarlı davranışla gösterdiğinde bu hassasiyet hızla yatışır.|Sensitivity around feeling chosen sparks avoidable hurt at times. Expressing affection plainly through words and steady actions calms that tender nerve fast.'
 ],
 '4-12':[
  'Cesaret ve sınır şifası (Kiron)|Courage and boundary repair (Chiron)',
  'Birbirinizin çekindiği adımları cesaretle atmasına destek olan yapıcı bir enerji çalışır. Geçmişte yarıda kalan girişimleri birlikte güvenle tamamlarsınız.|Constructive backing encourages both of you to take bold steps you once avoided. Together you finish ambitions that used to stall out early.',
  'Tartışmalarda öfke eski bir yaranın üzerine bastığında tepkiler orantısız sertleşir. Kırıcı rekabet yerine net ve sakin sınır koymak bu gerilimi hızla yatıştırır.|When arguments hit an old sore spot, reactions sharpen far past the real trigger. Holding calm, fair boundaries instead of fighting to win cools heat immediately.'
 ],
 '0-13':[
  'Manyetik cazibe ve ham çekim (Lilith)|Magnetic pull and raw allure (Lilith)',
  'Sıradan kuralların dışına taşan, ilk bakışta fark edilen güçlü bir çekim ve özgüven parıltısı doğar. Birbirinizin en cesur ve filtresiz hâline gerçek hayranlık duyarsınız.|Unmistakable allure and bold fascination rise straight past polite convention here. You admire each other’s most candid, unfiltered spirit genuinely.',
  'Çekim çok yüksektir ama ego, kıskançlık ve bastırılmış rekabet kolayca yüzeye çıkar. Rol yapmayı bırakıp arzularınızı ve sınırlarınızı açıkça konuştuğunuzda aradaki elektrik sağlıklı akar.|Attraction runs intense, yet ego tests, jealousy and hidden rivalry surface quickly. Dropping masks to speak openly about limits and desires keeps that current healthy.'
 ],
 '1-13':[
  'Derin sezgi ve gölge yakınlığı (Lilith)|Deep instinct and shadow closeness (Lilith)',
  'Birbirinizin kimseye göstermediği iç dünyasını anında sezen yoğun bir duygusal çekim oluşur. Yargılamadan kabul ettiğinizde son derece özgürleştirici bir yakınlık yaşarsınız.|An instinctive pull reads private feelings neither side shows the wider world. Meeting each other without judgement creates remarkably freeing closeness.',
  'Bastırılmış korkular ve kıskançlık dürtüleri ev içinde ani gerginlikler doğurur. İma ve sessiz sınamalar yerine tam dürüstlük seçtiğinizde bu derinlik güvene dönüşür.|Hidden insecurities and sharp jealousy stir sudden domestic tension here. Replacing silent tests with plain candour converts intensity into steady trust.'
 ],
 '3-13':[
  'Baş döndürücü ten çekimi (Lilith)|Head-turning magnetism (Lilith)',
  'Aşkta ve tensel çekimde unutulması zor, canlı ve büyüleyici bir kıvılcım aranızda hemen yanar. Monotonluktan uzak, tutkulu ve özgün bir romantizm kurarsınız.|An unforgettable, vivid spark lights up romance and physical attraction immediately. Together you build passionate, original chemistry far from dull routine.',
  'Arzu çok yoğundur ancak sahiplenme, kıskançlık ve beklenti dengesizliği ilişkiyi kolayca yorar. Açık güven ve karşılıklı saygı korunduğunda bu tutku zarar vermeden büyür.|Desire runs electric, yet possessiveness and uneven expectations fray peace fast. Anchoring passion in clear trust and mutual respect keeps it thriving.'
 ],
 '4-13':[
  'Keskin tutku ve yüksek voltaj (Lilith)|Fierce passion and high voltage (Lilith)',
  'Fiziksel kimya ve cesur hareket açısından sinastrinin en ateşli bağlarından biri çalışır. İkiniz de doğrudan ve filtresiz olduğunuzda aranızdaki çekim hiç sönmez.|One of synastry’s fiercest physical currents ignites between you immediately. Direct honesty and active shared adventure keep that fire alive.',
  'Tutku kadar öfke de saniyeler içinde yükselir; inat ve güç oyunu ilişkiyi gereksiz yere yıpratır. Öfkeyi kavgaya değil harekete ve dürüst diyaloğa çevirdiğinizde dengeniz oturur.|Heat spikes into sharp arguments just as fast as desire flares here. Steering intensity away from power games into honest dialogue restores balance fast.'
 ],
 '0-15':[
  'Kadersel karşılaşma ekseni (Vertex)|Fated turning-point axis (Vertex)',
  'Bu karşılaşma sıradan bir tanışma gibi geçmez; birbirinizin hayat yönünde belirgin bir dönem açarsınız. Yan yana geldiğiniz andan itibaren planlarınız ve öncelikleriniz gözle görülür biçimde değişir.|This meeting rarely passes like an ordinary introduction; you open a distinct new chapter in each other’s path. Priorities and direction shift noticeably from the moment paths cross.'
 ],
 '1-15':[
  'Duygusal dönüm noktası (Vertex)|Emotional turning point (Vertex)',
  'Birbirinizin iç dünyasında kalıcı iz bırakan, yuva ve aidiyet duygusunu harekete geçiren güçlü bir bağdır. İlk dönemden itibaren aranızda kopması zor, sıcak bir yakınlık doğar.|A memorable emotional link leaves a lasting imprint and wakes up deep urges for belonging. Warm closeness takes hold quickly and feels unusually significant.'
 ],
 '3-15':[
  'Unutulmaz aşk kesişmesi (Vertex)|Memorable love crossing (Vertex)',
  'Aşk ve estetik çekim açısından insanın hayatında iz bırakan çarpıcı bir karşılaşmadır. Birbirinizi gördüğünüz anda aradaki beğeni ve heyecan doğal olarak yükselir.|A striking romantic crossing leaves a clear mark on both of your hearts. Admiration and warm excitement rise immediately when your paths meet.'
 ],
 '15-16':[
  'Anında fark edilen çekim (Vertex – Yükselen)|Instant recognition (Vertex – Rising)',
  'İlk tanışmada karşınızdaki kişinin hayatınızda önemli bir yer tutacağını hissettiren keskin bir odak oluşur. Duruşunuz ve zamanlamanız birbirini güçlü biçimde tamamlar.|From the very first meeting an unmistakable sense of significance locks in. Your presence and timing reinforce each other powerfully.'
 ]
};

// 2. 12 Composite Sun House readings (when both birth times are known)
export const compSunHouse=[
 'Kompozit Güneş birinci evde olduğu için bu ilişki ikinize de yepyeni bir duruş ve canlılık kazandırır. Çevreniz sizi ayrı bireylerden çok güçlü bir takım olarak fark eder; birlikte yeni başlangıçlara cesaretle atılırsınız.|With your Composite Sun in the first house, this partnership gives both of you fresh presence and momentum. People notice you immediately as a united duo ready to launch bold new starts.',
 'Kompozit Güneş ikinci evde durduğu için ortak güven, maddi sağlamlık ve birlikte huzurlu bir hayat kalitesi kurmak ana ekseninizdir. Somut birikim, güzel sofralar ve tutarlı değerler bağınızı yıllarca güçlendirir.|With your Composite Sun in the second house, tangible stability, shared comfort and lasting value anchor your bond. Steady finances, good living and consistent loyalty strengthen you year after year.',
 'Kompozit Güneş üçüncü evde olduğu için bitmeyen sohbet, merak, öğrenme ve kısa yolculuklar ilişkinizin kalbidir. İletişim açık kaldığı sürece aranızdaki yakınlık ve dostluk hep diri kalır.|With your Composite Sun in the third house, lively conversation, curiosity, study and short trips form the heartbeat of your union. Open daily dialogue keeps friendship and affection permanently fresh.',
 'Kompozit Güneş dördüncü evde durduğu için yuva kurmak, aile sıcaklığı ve birbirine güvenli sığınak olmak ilişkinizin merkezindedir. Dışarıdaki gürültüden uzaklaşıp kendi ev düzeninizi kurduğunuzda çok derin bir huzur yaşarsınız.|With your Composite Sun in the fourth house, building a warm home, nurturing roots and sheltering each other sit right at the centre. Guarding private domestic peace brings profound fulfilment.',
 'Kompozit Güneş beşinci evde olduğu için aşk, kahkaha, yaratıcılık, oyun ve romantik coşku ilişkinizin ana rengidir. Birlikte eğlenmeyi ve birbirinizi özel hissettirmeyi sürdürdüğünüzde aranızdaki ateş hiç sönmez.|With your Composite Sun in the fifth house, romance, laughter, playfulness and creative joy colour everything you share. Protecting dedicated fun time keeps your spark bright for years.',
 'Kompozit Güneş altıncı evde durduğu için günlük hayatı birlikte kolaylaştırmak, üretmek ve somut destek sunmak bağınızın gücüdür. Sevgiyi küçük pratik emeklerle göstermek aranızdaki güveni taş gibi sağlamlaştırır.|With your Composite Sun in the sixth house, daily teamwork, shared craft and thoughtful practical care power your relationship. Expressing love through reliable everyday help builds rock-solid trust.',
 'Kompozit Güneş yedinci evde olduğu için evlilik, birebir ortaklık ve eşit söz hakkı ilişkinizin doğal kimliğidir. İkiniz de yan yanayken daha dengeli, daha görünür ve uzun ömürlü bir birliktelik kurarsınız.|With your Composite Sun in the seventh house, true partnership, marriage and balanced give-and-take define your union. Side by side you form a remarkably harmonious, enduring alliance.',
 'Kompozit Güneş sekizinci evde durduğu için bu ilişki yüzeyde kalmaz; derin güven, yoğun tutku ve birlikte dönüşüm getirir. Ortak kaynaklar ve duygusal şeffaflık üzerinde dürüstçe durduğunuzda sarsılmaz bir bağ kurarsınız.|With your Composite Sun in the eighth house, this bond goes far past small talk into deep intimacy, passion and joint renewal. Radical honesty around trust and shared resources makes you unshakable.',
 'Kompozit Güneş dokuzuncu evde olduğu için seyahat, yeni kültürler, eğitim ve geniş vizyon ilişkinizin en büyük besinidir. Birlikte dünyayı keşfedip ufkunuzu büyüttükçe aranızdaki heyecan hiç bayatlamaz.|With your Composite Sun in the ninth house, travel, higher learning, big horizons and shared adventure fuel your love. Exploring new places and ideas together keeps excitement alive.',
 'Kompozit Güneş onuncu evde durduğu için dışarıya saygın, hedef odaklı ve güçlü bir çift imajı verirsiniz. Kariyer hedeflerini ve uzun vadeli itibarı birbirini destekleyerek büyütmek bu ortaklığın en parlak yanıdır.|With your Composite Sun in the tenth house, you project real stature, ambition and public strength as a couple. Championing each other’s milestones turns your bond into a respected partnership.',
 'Kompozit Güneş on birinci evde olduğu için sarsılmaz dostluk, ortak hayaller ve sosyal çevreyle beslenen özgür bir yaşam kurarsınız. Önce en iyi arkadaş, sonra canlı sevgili olmak ilişkinizi yıllarca taze tutar.|With your Composite Sun in the eleventh house, genuine friendship, shared ideals and vibrant social circles anchor your life together. Staying true allies as well as lovers keeps the bond bright.',
 'Kompozit Güneş on ikinci evde durduğu için aranızda başkalarının kolay kolay göremediği derin bir sezgi ve mahrem yakınlık çalışır. Gizli beklentiler yerine açık konuşmayı seçtiğinizde birbirine şifa veren dingin bir bağ kurarsınız.|With your Composite Sun in the twelfth house, quiet intuition, private empathy and subtle soulful resonance run deep between you. Choosing plain clarity over unspoken guessing turns this into calm sanctuary.'
];

// 3. 12 Composite North Node (KAD) growth-direction readings ("Nereye gidiyorsunuz?")
export const compNodeSign=[
 'Ortak yönünüz cesur inisiyatif almak, birbirinizin bağımsızlığına güvenmek ve birlikte yeni yollar açmaktır. Aşırı oyalanmadan net adım attığınızda ilişkiniz hızla büyür.|Your shared growth path asks for bold initiative, mutual independence and fresh starts. Moving cleanly instead of stalling strengthens your union fast.',
 'Ortak yönünüz sabırlı bir düzen, maddi güven, huzurlu bir yuva ve sade bir yaşam kalitesi kurmaktır. Aceleci krizlerden uzaklaşıp somut istikrara odaklandığınızda bağınız kökleşir.|Your shared direction builds steady comfort, tangible footing and calm domestic quality. Stepping past unnecessary drama into patient craft anchors your future.',
 'Ortak yönünüz açık iletişim, merak, birlikte öğrenmek ve birbirini dinleyerek çözüm üretmektir. Varsayım yerine samimi diyalog kurdukça ilişkiniz her yıl hafifler.|Your shared direction thrives on honest dialogue, curiosity, learning and listening closely. Trading assumptions for lively talk keeps the partnership fresh.',
 'Ortak yönünüz sıcak bir aile ortamı, duygusal şefkat ve dış dünyanın yarışından arınmış bir sığınak kurmaktır. Birbirinizin kalbine özen gösterdiğinizde derin bir aidiyet kazanırsınız.|Your shared path nurtures warm home life, real tenderness and private shelter from outer stress. Prioritising emotional care builds lasting belonging.',
 'Ortak yönünüz neşe, yaratıcılık, cömert takdir ve kalpten gelen romantizmi görünür kılmaktır. Aşırı mesafeli kalmak yerine birbirinize gururla sevgi gösterdiğinizde parlıyorsunuz.|Your shared path calls for joy, creativity, open praise and warm-hearted romance. Dropping cool detachment to celebrate each other freely makes you shine.',
 'Ortak yönünüz günlük hayatı düzenli kurmak, somut emek paylaşmak ve ince bir özenle birbirini desteklemektir. Belirsizliği bırakıp pratik adımlar attığınızda huzurunuz büyür.|Your shared direction centres on clear daily routines, practical teamwork and steady care. Replacing vague drift with tangible habits deepens everyday peace.',
 'Ortak yönünüz adil ortaklık, diplomasi, nezaket ve tek taraflı inat yerine ortak karar almaktır. Birbirinin fikrine gerçekten yer açtığınızda çok zarif bir denge kurarsınız.|Your shared path develops fair partnership, tact, grace and shared decision-making. Trading solo stubbornness for true teamwork creates lasting harmony.',
 'Ortak yönünüz yüzeysel konforun ötesine geçip tam dürüstlük, derin güven ve ortak kaynakları şeffaf yönetmektir. Korkusuzca samimi kaldığınızda sarsılmaz bir yakınlık doğar.|Your shared direction moves past surface habits into total candour, deep trust and transparent sharing. Facing truth fearlessly forges rare intimacy.',
 'Ortak yönünüz ufkunuzu genişletmek, yeni şehirler ve fikirler keşfetmek ve büyük resme iyimser bakmaktır. Küçük ayrıntılarda boğulmadan ortak vizyona yürüdüğünüzde ferahlarsınız.|Your shared path expands horizons through travel, learning, candour and wide perspective. Looking past petty details towards big goals keeps you uplifted.',
 'Ortak yönünüz uzun vadeli sorumluluk, kalıcı hedefler ve toplumsal hayatta saygın bir ortaklık inşa etmektir. Sözünüzün arkasında sabırla durduğunuzda yıllara dayanan bir yapı kurarsınız.|Your shared direction builds durable structure, respected goals and steady follow-through. Honoring commitments patiently crafts a legacy built to endure.',
 'Ortak yönünüz güçlü bir dostluk, bireysel özgürlük ve kendi kurallarınızı yaratan özgün bir yaşam tarzı kurmaktır. Kıskançlık ve gösterişten sıyrıldığınızda bağınız çok taze akar.|Your shared path elevates true friendship, open air and an original lifestyle on your own terms. Leaving ego games behind keeps affection remarkably vibrant.',
 'Ortak yönünüz şefkat, affedicilik, yaratıcı ilham ve katı eleştiriyi bırakıp birbirine yumuşak yaklaşmaktır. Kusur aramak yerine kalpten anlayış seçtiğinizde derin bir huzur bulursunuz.|Your shared direction cultivates empathy, kindness, creative inspiration and calm acceptance. Letting go of harsh perfectionism brings genuine serenity.'
];

// 4. Couple Element & Modality Balance (Dominant + Missing)
export const elemDominantText=[
 'İki haritanın birleşiminde ateş elementi baskın çalışır; ilişkinizde coşku, cesaret, kahkaha ve hızlı harekete geçme gücü yüksektir. Monotonluktan uzak durup ortak maceralara atıldığınızda enerjiniz hiç düşmez.|Fire leads across your two charts, bringing enthusiasm, boldness, laughter and quick momentum. Staying active around shared adventures keeps your spirits high.',
 'İki haritanın birleşiminde toprak elementi baskın çalışır; güven, maddi istikrar, sadakat ve somut sonuç üretme gücü çok sağlamdır. Kurduğunuz düzen zamanın sınavına karşı olağanüstü dayanıklıdır.|Earth leads across your two charts, anchoring reliability, practical stability, loyalty and durable results. Whatever you build together stands firm over time.',
 'İki haritanın birleşiminde hava elementi baskın çalışır; sohbet, mizah, zihinsel merak ve sosyal canlılık ilişkinizin en büyük gücüdür. Birlikte konuşup yeni fikirler ürettiğiniz sürece aranızdaki bağ hep taze kalır.|Air leads across your two charts, making conversation, humour, curiosity and lively social flow your top strength. Trading fresh ideas keeps your bond bright.',
 'İki haritanın birleşiminde su elementi baskın çalışır; sezgi, şefkat, duygusal sadakat ve derin empati ilişkinizi sarar. Birbirinizin ruh hâlini kelimesiz anlamak aranızda sıcak bir sığınak kurar.|Water leads across your two charts, wrapping your bond in intuition, tenderness, devotion and deep empathy. Reading each other’s feelings effortlessly creates real shelter.'
];

export const elemMissingText=[
 'İki haritada ateş vurgusu daha düşük kaldığı için zaman zaman rutin ağırlaşır ve ilk kıvılcımı yakmak ertelemeye kalır. Bilinçli olarak spontane tatiller ve küçük sürprizler eklemek ilişkinizi anında canlandırır.|With less Fire across both charts, familiar routines can grow overly quiet if left on autopilot. Scheduling spontaneous outings and small surprises lifts your spark right away.',
 'İki haritada toprak vurgusu daha düşük kaldığı için büyük hayalleri günlük bütçe ve düzenli takvime bağlamak özel özen ister. Sade bir haftalık düzen ve net maddi plan kurduğunuzda huzurunuz katlanır.|With less Earth across both charts, turning inspired plans into steady budgets and routines needs deliberate focus. Simple weekly habits multiply your everyday ease.',
 'İki haritada hava vurgusu daha düşük kaldığı için duygusal anlarda durup sakince konuşmak ve olaylara dışarıdan bakmak zorlaşır. Kırgınlık büyümeden sakin bir masa sohbeti yapmak düğümleri hızla çözer.|With less Air across both charts, stepping back to talk things through calmly during heated moments takes extra care. Quiet table talks clear knots before they grow.',
 'İki haritada su vurgusu daha düşük kaldığı için sevgiyi mantık ve icraatla gösterir, açık şefkat ve duygusal kırılganlığı göstermekte cimri davranırsınız. Hislerinizi saklamadan sıcak cümlelerle paylaşmak aradaki yakınlığı derinden besler.|With less Water across both charts, you show care through logic and action while keeping vulnerable feelings tucked away. Voicing tenderness openly deepens intimacy immediately.'
];

// 5. Eclipse Relationship Verdicts
export const eclipseText={
 solar:'Güneş tutulması ilişkinizde yeni bir sayfa açan güçlü bir başlangıç tetiğidir. Ertelenmiş bir karar, yeni bir ev düzeni ya da resmi bir adım bu tutulma penceresinde hızla somutlaşır.|A Solar Eclipse acts as a potent fresh-start trigger inside your relationship. Postponed choices, a new living setup or a formal commitment gain rapid momentum in this window.',
 lunar:'Ay tutulması ilişkinizde bir süredir biriken duyguları ve gerçek ihtiyaçları tam berraklıkla görünür kılar. Yıpranmış alışkanlıklar geride kalırken samimi bir konuşma aranızdaki dengeyi tazeler.|A Lunar Eclipse brings accumulated feelings and real needs into sharp focus. Tired habits clear out as honest conversation resets emotional balance cleanly.'
};

// 6. Real Swiss Ephemeris Juno (Asteroid #3) — Marriage & Committed Partnership Model (12 signs + cross-chart contacts).
export const junoSignText=[
 'Uzun vadeli ilişkide cesur, canlı, kendi ayakları üzerinde duran ve dürüst bir yol arkadaşı arar. İlişki monotonluğa teslim olmadıkça bağlılığı ve sadakati güçlü kalır.|Seeks a bold, candid, self-reliant spouse who keeps daily life energetic. Loyalty runs strong as long as partnership stays active rather than stale.',
 'Evlilikte güven, sadakat, huzurlu bir ev düzeni ve sözünün arkasında duran sakin bir eş arar. Maddi ve duygusal istikrar kurulduğunda bu bağ kolay kolay sarsılmaz.|Seeks a loyal, steady spouse who builds calm home comfort and honours every word. Once emotional and practical footing locks in, devotion stays rock-solid.',
 'Uzun ömürlü bağlılıkta zeki sohbet, merak, mizah ve birlikte öğrenme hevesi arar. İletişimin taze ve açık kaldığı bir ortaklıkta gerçek huzuru bulur.|Seeks a witty, curious partner with whom conversation and discovery never dry up. Lasting devotion thrives where open dialogue stays fresh.',
 'Evlilikte koruyucu, şefkatli, aile sıcaklığına değer veren ve duygusal güven sunan bir eş ister. Aynı çatıyı gerçek bir sığınağa çeviren bağlarda derin bağlılık kurar.|Seeks a tender, protective spouse who treasures family warmth and emotional shelter. Commitment deepens quickly under a peaceful, caring roof.',
 'Uzun vadeli ilişkide cömert, sıcak, gurur duyacağı ve kalbini açıkça gösteren bir eş arar. Karşılıklı takdir ve romantik özen sürdükçe sadakati ışıl ışıl kalır.|Seeks a warm, generous, proud partner who expresses affection openly. Loyalty shines brightly wherever mutual admiration and romance stay alive.',
 'Evlilikte güvenilir, özenli, günlük hayatı birlikte kolaylaştıran ve somut emek veren bir ortak arar. Boş vaatler yerine tutarlı davranışlar bu kişinin kalbini kazanır.|Seeks a dependable, attentive partner who shares everyday care through real action. Consistent follow-through wins far deeper trust than grand speeches.',
 'Uzun vadeli bağda zarafet, adalet, nezaket ve kararları eşit paylaşan uyumlu bir eş ister. Kaba güç savaşlarından uzak, dengeli ortaklıklarda gerçek mutluluğu yakalar.|Seeks a gracious, fair-minded spouse who treats partnership as an equal team. Balanced dialogue without harsh ego contests anchors lasting happiness.',
 'Evlilikte yüzeysel nezaketten fazlasını; tam dürüstlük, derin sadakat ve güçlü bir tutku arar. Tam güven oluştuğunda zor günlerde bile eşini bırakmayan çelik bir bağ kurar.|Seeks complete honesty, deep devotion and real passion far beyond surface politeness. Once trust is earned, loyalty stands unshakable through every storm.',
 'Uzun ömürlü ilişkide ufkunu genişleten, iyimser, özgürlüğüne güvenen ve birlikte keşfe çıkacağı bir eş arar. Baskıdan uzak, samimi yol arkadaşlığı bağlılığını büyütür.|Seeks an optimistic, open-minded partner who shares travel, learning and wide horizons. Honest companionship without tight cages deepens commitment.',
 'Evlilikte olgun, sorumluluk sahibi, uzun vadeli hedefleri olan ve hayata sağlam basan bir ortak arar. Birlikte saygın bir düzen ve gelecek kurmak bu bağın temelidir.|Seeks a mature, steady spouse with clear long-range aims and calm dependability. Building lasting standing and shared security anchors lifelong devotion.',
 'Uzun vadeli ilişkide önce en iyi dost olacağı, özgür, özgün ve baskısız bir eş ister. Kalıplara sıkışmadan birbirinin bireyselliğine saygı duyan bağlarda sadık kalır.|Seeks a true best friend first—independent, original and free of rigid scripts. Loyalty holds firm wherever both partners keep personal breathing room.',
 'Evlilikte şefkatli, sezgisel, ince ruhlu ve kalpten empati kuran yumuşak bir yol arkadaşı arar. Yargısız anlayış ve ortak hayaller bu kişinin bağlılığını derinden besler.|Seeks a compassionate, intuitive, gentle spouse who offers quiet empathy. Kind acceptance and shared inspiration nourish lifelong devotion deeply.'
];

export const junoAspectText={
 'juno-juno':[
  'Ortak Evlilik Vizyonu (Juno – Juno)|Shared Marriage Vision (Juno – Juno)',
  'İkinizin de uzun vadeli bağlılıktan ve evlilikten beklediği temel değerler doğal biçimde örtüşür. Birlikte nasıl bir aile ve ortak gelecek kuracağınız konusunda aynı dili konuşursunuz.|Both of you share a remarkably aligned vision of marriage and lasting partnership. You speak the same language on how to build a shared future and home.',
  'Uzun vadeli bağlılıktan beklediğiniz roller ve evlilik ritmi birbirinden belirgin biçimde ayrılır. Haklar, özgürlük alanı ve ortak düzen baştan açıkça konuşulduğunda sağlam bir orta yol kurulur.|Your pictures of marriage and long-term roles pull in contrasting directions. Naming duties, freedom and shared agreements openly builds strong middle ground.'
 ],
 'juno-0':[
  'Eş Kimliği ve Evlilik Çekimi (Juno – Güneş)|Spouse Identity & Marriage Pull (Juno – Sun)',
  'Evlilik astrolojisinin en klasik bağlarından biridir; biriniz diğerinin uzun vadede aradığı eş modelini doğrudan yansıtır. Yan yana durmak ikinize de doğal bir gurur ve aidiyet verir.|One of classic marriage astrology’s clearest markers: one partner directly embodies the long-term spouse the other seeks. Standing together feels naturally proud and grounded.',
  'Ciddi bağlanma çekimi çok güçlüdür ama ilişkide kimin sözünün önde gideceği zaman zaman gerilim üretir. Karşılıklı saygı ve eşit söz hakkı korunduğunda bu bağ uzun yıllar ayakta kalır.|The pull towards commitment runs strong, yet deciding who leads can spark friction. Protecting equal voice and mutual respect keeps this union sturdy for years.'
 ],
 'juno-1':[
  'Yuva ve Duygusal Evlilik Bağı (Juno – Ay)|Home & Emotional Marriage Tie (Juno – Moon)',
  'Duygusal şefkat ile uzun vadeli bağlılık isteği birbirini doğrudan besler; aynı evin içinde huzur kurmak kolay akar. Aile olma ve birbirine özen gösterme duygusu erkenden uyanır.|Emotional care and long-term commitment reinforce each other cleanly, making shared home life calm. Urges to build a warm family feel natural early on.',
  'Birlikte yaşama düzeni ve duygusal beklentiler zaman zaman küçük kırılganlıklar yaratır. Ev içi ihtiyaçları saklamadan sakin cümlelerle paylaşmak aradaki güveni hızla pekiştirir.|Domestic expectations and emotional needs run slightly out of step at times. Naming household wishes calmly without hints strengthens trust fast.'
 ],
 'juno-3':[
  'Romantik Bağlılık ve Zarafet (Juno – Venüs)|Romantic Devotion & Grace (Juno – Venus)',
  'Aşk çekimi ile ciddi evlilik isteğini tek potada birleştiren çok tatlı bir sinastri bağıdır. Birbirinize yalnız görevle değil, kalpten gelen beğeni ve zarafetle bağlı kalırsınız.|A sweet synastry tie uniting romantic fondness with genuine desire for lifelong commitment. Warm admiration stays active right beside steady loyalty.',
  'Sevgiyi gösterme biçimi ile bağlılık beklentisi arasında zaman zaman küçük kıskançlık ya da sitem doğar. Açık takdir ve adil özen bu hassasiyeti hızla sıcaklığa çevirir.|Affection styles and commitment expectations stir minor jealousy or slights at times. Open praise and consistent care turn that sensitivity into warmth quickly.'
 ],
 'juno-4':[
  'Tutkulu Bağlılık ve Cesur Ortaklık (Juno – Mars)|Passionate Commitment (Juno – Mars)',
  'Bağlılık hissi ile fiziksel çekim ve ortak hareket gücü birbirini canlı biçimde destekler. İlişkinizde hem ciddi bir takım ruhu hem de sönmeyen bir kıvılcım bir arada yürür.|Commitment and physical desire reinforce each other vividly here. Your partnership blends dependable teamwork with a bright, lasting spark.',
  'Çekim güçlüdür ama inatlaşma ve sabırsızlık yükseldiğinde ilişkideki güven kolayca gerilir. Öfkeyi büyümeden sakin diyaloğa çevirdiğinizde aranızdaki tutku yapıcı kalır.|Attraction runs sharp, yet stubbornness and impatience strain harmony fast during clashes. Cooling arguments early keeps your passion healthy and loyal.'
 ],
 'juno-5':[
  'Bereketli ve Büyüten Evlilik Bağı (Juno – Jüpiter)|Expansive Marriage Tie (Juno – Jupiter)',
  'Ortak geleceğinize bereket, neşe, cömertlik ve iyimser bir büyüme getiren çok şanslı bir evlilik göstergesidir. Birbirinizin ufkunu açarak birlikte uzun ve ferah bir yol yürürsünüz.|A generous marriage marker bringing warmth, optimism and shared growth to your future. Expanding each other’s horizons keeps your long road bright.',
  'Büyük hedefler ve yüksek beklentiler gerçekçi sınırlar olmadan zaman zaman yorgunluk çıkarır. Heyecanı net planlarla desteklediğinizde bu cömert destek harika sonuçlar verir.|Big hopes and grand promises tire patience unless paired with realistic limits. Backing vision with clear steps unlocks rich shared rewards.'
 ],
 'juno-6':[
  'Zaman Testinden Geçen Sadakat (Juno – Satürn)|Time-Tested Loyalty (Juno – Saturn)',
  'Verilen sözün ağırlığını, uzun vadeli sorumluluğu ve sarsılmaz sadakati mühürleyen son derece sağlam bir bağdır. Kurduğunuz ortaklık yıllar geçtikçe daha oturaklı ve güvenilir hâle gelir.|A durable anchor sealing serious vows, steady accountability and lifelong faithfulness. Your partnership grows calmer and sturdier with every passing decade.',
  'Ciddi bağlanma isteği yüksektir ancak aşırı kontrol, eleştiri ya da soğuk mesafe sevgiyi çabuk yorar. Sorumlulukların yanına şefkat ve esneklik kattığınızda bu bağ çok dayanıklı olur.|Commitment runs serious, yet tight control or cool criticism wears down warmth fast. Pairing accountability with kindness turns this tie rock-solid.'
 ],
 'juno-10':[
  'Geleceğe Yönelik Eş Kesişmesi (Juno – KAD)|Future-Facing Marriage Crossing (Juno – North Node)',
  'Birbirinizin hayat yönünü ve uzun vadeli olgunlaşmasını destekleyen özel bir ortaklık kesişmesidir. Birlikte attığınız ciddi adımlar ikinizi de daha sağlam bir geleceğe taşır.|A notable partnership crossing that supports each other’s real direction and maturity. Serious shared choices carry both of you onto firmer ground.'
 ],
 'juno-11':[
  'Tanıdık Bağlılık ve Yeni Denge (Juno – GAD)|Familiar Bond & Fresh Balance (Juno – South Node)',
  'Daha ilk dönemden itibaren eski bir evlilik ya da uzun bir yol arkadaşlığı tanıdıklığı hissedilir. Eski alışkanlıklara saplanmadan eşit ve güncel anlaşmalar kurmak bu bağı çok güçlendirir.|An instant sense of long-standing partnership familiarity rises early between you. Replacing old automatic habits with fair, modern agreements keeps this tie thriving.'
 ],
 'juno-16':[
  'İlk Bakışta Eş Uyumu (Juno – Yükselen)|Instant Partner Fit (Juno – Rising)',
  'Birbirinizin duruşu ve yaşam tarzı uzun vadeli eş beklentisiyle ilk andan itibaren doğal biçimde örtüşür. Çevreniz de sizi yan yana son derece uyumlu ve yakışan bir çift olarak görür.|Your outward manner and daily lifestyle match each other’s spouse ideal from the start. Everyone around senses an easy, natural fit when you stand side by side.',
  'İlk çekim keskindir ancak dış dünyaya yansıyan ritim farkları zaman zaman küçük sürtüşmeler çıkarır. Birbirinizin tarzını değiştirmeye çalışmadan ortak tempo kurduğunuzda uyum hızla oturur.|Immediate attraction runs clear, yet contrasting outward tempos stir early friction. Respecting each other’s personal style settles partnership rhythm fast.'
 ]
};

// Dedicated 12-sign Composite Juno couple readings (distinct from personal junoSignText — zero repetition!).
export const compJunoSign=[
 'Evliliğinizin ve uzun vadeli sözünüzün yakıtı ortak cesaret, dürüstlük ve birbirinin özgürlüğünü boğmadan yan yana yürümektir. Rutine saplanmadan birlikte yeni hedefler açtığınızda bağlılığınız hep diri kalır.|Shared courage, candour and letting each other breathe keep your long-term vows alive. Launching fresh joint goals past dull routine keeps commitment vivid.',
 'Ortak bağlılığınız sakin bir yuva, maddi sağlamlık, güzel sofralar ve sözünün eri davranışlarla kökleşir. Hızlı krizlerden uzak, sabırlı bir düzen kurduğunuzda evliliğiniz yıllara karşı taş gibi durur.|Your commitment roots itself in calm home comfort, steady finances and dependable follow-through. Patient order free of needless drama makes your union rock-solid.',
 'Uzun ömürlü ortaklığınızı ayakta tutan ana köprü kesintisiz sohbet, ortak merak ve birlikte gülmektir. Sorunları içine atmak yerine masaya yatırıp konuşmak evliliğinizi her yıl tazeler.|Continuous dialogue, curiosity and shared humour keep your marriage fresh across the years. Talking problems out calmly instead of bottling them restores balance fast.',
 'Evliliğinizin kalbinde şefkatli bir aile yuvası, koruyucu sadakat ve dış dünyadan arınmış güvenli bir sığınak durur. Birbirinizin duygusal kırılganlığına özen gösterdiğinizde kopmaz bir bağ kurarsınız.|A warm home sanctuary, protective devotion and real emotional shelter sit at the centre of your union. Tending each other’s feelings builds an unbreakable bond.',
 'Ortak sözünüzü parlatan şey karşılıklı gurur, cömert romantizm ve birbirini açıkça takdir etmektir. Özel günleri kutlamayı ve sevginizi görünür kılmayı sürdürdüğünüzde bağlılığınız ışıldar.|Mutual pride, generous romance and open appreciation keep your long-term bond radiant. Celebrating milestones and showing fondness proudly sustains lasting warmth.',
 'Evliliğiniz süslü vaatlerden çok günlük hayatı paylaşan ince özen, net iş bölümü ve somut destekle büyür. Küçük emekleri fark edip teşekkür etmek aranızdaki güveni hızla derinleştirir.|Everyday care, fair teamwork and tangible support grow your partnership far more than grand speeches. Noticing and thanking small efforts deepens trust rapidly.',
 'Ortak bağlılığınızın omurgası nezaket, adil söz hakkı, ortak estetik ve kavgasız diplomasi kurmaktır. Tek taraflı inat yerine ikinizin de içine sinen ortak kararlar evliliğinize zarafet katar.|Courtesy, equal voice, refined taste and calm compromise anchor your marriage. Choosing shared fairness over solo stubbornness keeps the union graceful.',
 'Evliliğiniz yüzeysel nezaketle yetinmez; tam şeffaflık, derin mahremiyet ve krizlerde omuz omuza duran çelik bir sadakat ister. Güven tam kurulduğunda bu bağ dış rüzgârlara karşı sarsılmaz olur.|Your marriage demands total candour, deep intimacy and steel loyalty during hard seasons. Once complete trust locks in, outside storms cannot shake your bond.',
 'Uzun vadeli ortaklığınız birlikte seyahat etmek, yeni fikirler keşfetmek ve birbirinin ufkunu büyütmekle beslenir. Aşırı kıskançlık yerine güvene dayalı özgürlük verdiğinizde evliliğiniz neşeyle akar.|Shared travel, open horizons and trusting each other’s freedom nourish your lasting vows. Choosing generous optimism over tight control keeps marriage joyful.',
 'Evliliğiniz ciddi bir gelecek planı, karşılıklı saygı ve yıllar içinde büyüyen toplumsal sağlamlık üzerine kurulur. Görevlerin yanına sıcak molalar eklediğinizde zamana en dayanıklı ortaklıklardan biri doğar.|Long-range vision, mutual respect and durable standing anchor your marriage solidly. Pairing steady ambition with warm downtime builds an alliance that endures decades.',
 'Ortak sözünüz önce sarsılmaz bir dostluk, sonra baskısız özgürlük ve kendi kurallarınızı koyan özgün bir yaşam tarzıdır. Toplumsal kalıplara sıkışmadan birbirini seçmek bağınızı daima taze tutar.|True best-friendship, open air and living on your own original terms define your commitment. Choosing each other freely outside rigid moulds keeps love vibrant.',
 'Evliliğiniz ince bir empati, affedicilik, yaratıcı ilham ve birbirinin kalbini yumuşatan derin bir şefkatle yürür. Sınırları net tutup kalbi açık bıraktığınızda birbirinize eşsiz bir huzur verirsiniz.|Quiet empathy, kindness, creative dreams and gentle understanding guide your long-term vows. Pairing clear practical limits with an open heart creates rare serenity.'
];

// Asymmetric planet-role descriptions so Cross-Aspects clearly say WHO brings WHAT!
const planetRoleInBond={
 0:'iradesi, özgüveni ve yaşam yönü|willpower, confidence and core direction',
 1:'duygusal ritmi ve şefkat ihtiyacı|emotional rhythm and need for shelter',
 2:'düşünme hızı ve konuşma dili|mind, phrasing and dialogue style',
 3:'sevgisi, beğenisi ve estetik zevki|affection, charm and love language',
 4:'tutkusu, hızı ve aksiyon cesareti|passion, drive and bold initiative',
 5:'iyimserliği, cömertliği ve büyüten desteği|optimism, generosity and uplifting faith',
 6:'ciddiyeti, sınırları ve uzun vadeli güven çıpası|steadiness, boundaries and long-term anchor',
 7:'özgürlük isteği ve sürprizli elektriği|independence and electric originality',
 8:'romantizmi, sezgisi ve hayal gücü|romance, intuition and tender empathy',
 9:'derin tutkusu ve dönüştürücü iradesi|deep intensity and transformative pull',
 10:'gelecek yönü ve büyüme hedefi|future growth direction',
 11:'tanıdık alışkanlıkları ve geçmiş konforu|familiar instincts and old comfort',
 12:'hassas yarası ve şifa noktası|tender spot and healing mirror',
 13:'filtresiz cazibesi ve ham çekimi|raw allure and unfiltered magnetism',
 15:'kadersel dönüm ekseni|turning-point meeting axis',
 16:'dış duruşu ve ilk izlenimi|outward presence and first impression',
 17:'kariyer hedefleri ve toplumsal duruşu|career standing and public ambitions'
};

export function aspectRoleLine(pA,pB,nameA,nameB,c){
 const {t,en}=c;
 const rA=say(planetRoleInBond[pA]||'etkisi|influence',en);
 const rB=say(planetRoleInBond[pB]||'alanı|side',en);
 return t(
  `Rol dağılımı: ${nameA} bu bağa ${rA} taşırken, ${nameB} cephesinde ${rB} doğrudan uyanır.`,
  `Who brings what: ${nameA} brings ${rA}, directly awakening ${nameB}’s ${rB}.`
 );
}

// Concrete "Bu İlişkide Gerçekte Neler Yaşarsınız?" diagnostic for Overview (Strengths · Friction & Fix · Home/Marriage Reality).
export function analyzeCoupleDynamics(a,b,cross,seventhAndReceptions,juno,elements,hasTimeA,hasTimeB,nameA,nameB,c){
 const {t,en,name,kinds}=c;
 const isSoft=([p,q,ang])=>{
  const hi=Math.max(p,q);
  return ang===60||ang===120||hi===10||(ang===0&&![4,6,7,8,9,12,13].includes(hi))||(ang===0&&hi===5);
 };
 const isHard=([p,q,ang])=>ang===90||ang===180||(ang===0&&[6,7,8,9,12,13].includes(Math.max(p,q)));

 // 1. Top 3 concrete strengths pulled from real soft cross-aspects, mutual receptions & Juno!
 const strengths=[];
 const softList=cross.filter(isSoft);
 const seenS=new Set();
 for(const [pA,pB,ang] of softList){
  const k=keyOf(pA,pB);
  if(seenS.has(k)||Math.max(pA,pB)>16)continue;
  seenS.add(k);
  const what=k==='3-4'?t('yüksek fiziksel kimya ve canlı flört','vivid physical chemistry and lively romance')
   :k==='0-1'||k==='1-1'||k==='1-3'?t('doğal ev içi huzur ve kelimesiz duygusal anlaşma','effortless domestic peace and emotional comfort')
   :k==='0-6'||k==='1-6'||k==='3-6'?t('sözünün arkasında duran uzun vadeli sadakat','dependable long-term loyalty and staying power')
   :k==='2-2'||k==='0-2'||k==='1-2'||k==='2-3'?t('tıkanmayan sohbet ve konuşarak kolay uzlaşma','fluid conversation and easy problem-solving')
   :k==='3-5'||k==='0-5'||k==='1-5'?t('birbirinin ufkunu açan neşe ve bereket','uplifting warmth, travel and shared optimism')
   :t('birbirini yormadan destekleyen doğal uyum','smooth, reinforcing everyday harmony');
  strengths.push(t(
   `${nameA} ${name[pA]} – ${nameB} ${name[pB]} (${kinds[ang]}): ${what}.`,
   `${nameA}’s ${name[pA]} – ${nameB}’s ${name[pB]} (${kinds[ang]}): ${what}.`
  ));
  if(strengths.length===2)break;
 }
 if(seventhAndReceptions?.receptions?.length){
  strengths.push(t('İki harita arasında Karşılıklı Ağırlama var; zor anlarda bile birbirinizin niyetini hızla anlayıp destek olursunuz.','Mutual Reception connects your charts, helping you read each other’s intent and back one another naturally.'));
 }else if(juno?.hits?.some(h=>h.soft)){
  const jh=juno.hits.find(h=>h.soft);
  strengths.push(t(`${jh.cap}: evlilik ve uzun vadeli eş beklentiniz birbirini doğrudan besler.`,`${jh.cap}: your long-term marriage expectations reinforce each other cleanly.`));
 }else{
  strengths.push(t(`Baskın ${elements.dominantLabel} elementi ilişkinize belirgin bir ortak tempo ve canlılık kazandırır.`,`Dominant ${elements.dominantLabel} energy across both charts anchors a natural shared rhythm.`));
 }

 // 2. Top 2 concrete friction patterns + practical fix pulled from real hard cross-aspects & missing element!
 const frictions=[];
 const hardList=cross.filter(isHard);
 const seenH=new Set();
 for(const [pA,pB,ang] of hardList){
  const k=keyOf(pA,pB);
  if(seenH.has(k)||Math.max(pA,pB)>16)continue;
  seenH.add(k);
  const fix=k==='4-6'?t('biri gaza basarken diğeri frene basar; büyük kararları küçük deneme adımlarına bölün.','one hits the gas while the other taps the brake; split big moves into small test steps.')
   :k==='3-9'||k==='1-9'||k==='4-9'||k==='0-9'?t('kıskançlık ve kontrol dürtüsü yükselir; susup sınamak yerine tam açıklık seçin.','jealousy and control tests flare fast; choose total candour over silent testing.')
   :k==='0-4'||k==='4-4'||k==='1-4'||k==='2-4'?t('tartışmalarda ses ve tempo hızla yükselir; kızgınken 20 dakika mola verip sonra konuşun.','voices and pace spike fast in arguments; take a brief timeout before answering.')
   :k==='0-6'||k==='1-6'||k==='3-6'?t('eleştiri ve mesafe sıcaklığı azaltır; görev listesinin yanına açık takdir ve şefkat ekleyin.','critique and distance cool warmth quickly; pair duties with open appreciation.')
   :k==='3-7'||k==='1-7'||k==='0-7'?t('yakınlık ile özgürlük alanı sık sık çatışır; alan istemenin kopuş olmadığını baştan konuşun.','closeness collides with sudden urges for space; agree plainly that breathing room is not distance.')
   :k==='0-8'||k==='1-8'||k==='3-8'||k==='4-8'?t('belirsiz beklentiler hayal kırıklığı üretir; para ve planları varsayıma bırakmadan netleştirin.','vague hopes breed letdowns; state practical and financial terms plainly.')
   :t('tempo ve beklenti farkı sürtüşme çıkarır; ima yerine kısa ve net cümleler kullanın.','contrasting tempos stir friction; trade hints for brief, direct words.');
  frictions.push(t(
   `${nameA} ${name[pA]} – ${nameB} ${name[pB]} (${kinds[ang]}): ${fix}`,
   `${nameA}’s ${name[pA]} – ${nameB}’s ${name[pB]} (${kinds[ang]}): ${fix}`
  ));
  if(frictions.length===2)break;
 }
 if(frictions.length<2){
  frictions.push(t(
   `İki haritada en düşük element ${elements.missingLabel}; bu alandaki eksiği bilinçli alışkanlıklarla dengelemek ilişkinizi çok rahatlatır.`,
   `${elements.missingLabel} sits lowest across both charts; tending that side consciously keeps balance effortless.`
  ));
 }

 // 3. Concrete Marriage & Living-Together Reality
 const hasSatSoft=cross.some(([p,q,ang])=>((p===6&&[0,1,3].includes(q))||(q===6&&[0,1,3].includes(p)))&&(ang===0||ang===60||ang===120));
 const hasMoonFlow=sign(a.x[1])%4===sign(b.x[1])%4||cross.some(([p,q,ang])=>p===1&&q===1&&(ang===0||ang===60||ang===120));
 const homeMarriage=hasSatSoft&&hasMoonFlow
  ?t('Aynı evin içinde huzur kurmak ve verilen sözü yıllarca taşımak bu ikili için son derece doğal akar; uzun ömürlü evlilik temeli çok sağlamdır.','Building a calm home and keeping vows across decades flows naturally here; long-term marriage footing is remarkably strong.')
  :hasSatSoft
  ?t('Bağlılık ve sadakat omurganız güçlüdür; günlük ev alışkanlıklarındaki ritim farkını baştan adil paylaşımla çözdüğünüzde çok dayanıklı bir yuva kurarsınız.','Your loyalty spine is strong; sorting everyday household routines fairly early on creates a very durable home.')
  :hasMoonFlow
  ?t('Aynı çatı altında yaşamak ve birbirinin hâlinden anlamak çok rahat akar; ortak gelecek planlarını net takvime bağladığınızda uzun vadeli güven taş gibi oturur.','Living under one roof feels naturally soothing; backing warm daily comfort with concrete long-term plans secures lasting stability.')
  :t('İlişkinizde çekim ve heyecan kolay doğar; aynı evde uzun ömürlü huzur için kişisel dinlenme alanlarınızı, ortak bütçeyi ve sorumluluk paylaşımını baştan açıkça belirlemek büyük fark yaratır.','Attraction sparks easily here; agreeing clearly on personal space, shared budgets and household duties turns excitement into lasting peace.');

 return {strengths,frictions,homeMarriage};
}
// Analyze real Swiss Ephemeris Juno in both charts, Composite Juno, and tight Juno synastry contacts!
export function analyzeJuno(a,b,comp,hasTimeA,hasTimeB,nameA,nameB,c){
 if(!a?.juno||!b?.juno)return null;
 const {t,en,name,zodiac,kinds}=c;
 const aSign=sign(a.juno.lon),bSign=sign(b.juno.lon);
 const compSign=comp?.juno?sign(comp.juno.lon):null;
 const hits=[];
 const addHit=(key,labelA,labelB,ang,err,allowHard=true)=>{
  const soft=ang===60||ang===120||!allowHard||(ang===0&&key!=='juno-6'&&key!=='juno-4');
  const [title,good,hard]=junoAspectText[key];
  hits.push({
   key,ang,err,soft,
   title:say(title,en),
   cap:`${labelA} – ${labelB} · ${kinds[ang]}`,
   text:say(soft?good:hard||good,en)
  });
 };
 // Juno – Juno
 const dJJ=Math.abs(diff(a.juno.lon,b.juno.lon));
 for(const [ang,orb] of [[0,5],[120,4.5],[60,3.5],[180,4.5],[90,4]]){
  const err=Math.abs(dJJ-ang);
  if(err<=orb){addHit('juno-juno',`${nameA} Juno`,`${nameB} Juno`,ang,err,true);break}
 }
 // Juno × Sun, Moon, Venus, Mars, Jupiter, Saturn, North/South Node, Rising
 const targets=(hasT)=>hasT?[0,1,3,4,5,6,10,11,16]:[0,1,3,4,5,6,10,11];
 const scanSide=(jLon,jOwner,other,oOwner,oHasT)=>{
  for(const k of targets(oHasT)){
   if(other.x[k]==null)continue;
   const d=Math.abs(diff(jLon,other.x[k]));
   const angs=(k===10||k===11)?[[0,4]]:[[0,4.5],[120,4],[60,3.5],[180,4.5],[90,4]];
   for(const [ang,orb] of angs){
    const err=Math.abs(d-ang);
    if(err<=orb){
     const ptLbl=k===16?t('Yükselen','Rising'):name[k];
     addHit('juno-'+k,`${jOwner} Juno`,`${oOwner} ${ptLbl}`,ang,err,k!==10&&k!==11);
     break;
    }
   }
  }
 };
 scanSide(a.juno.lon,nameA,b,nameB,hasTimeB);
 scanSide(b.juno.lon,nameB,a,nameA,hasTimeA);
 hits.sort((u,v)=>u.err-v.err);
 const uniq=[],seenK=new Set();
 for(const h of hits){
  if(seenK.has(h.key))continue;
  seenK.add(h.key);uniq.push(h);
  if(uniq.length===4)break;
 }
 return {
  aSign:zodiac[aSign],aHouse:hasTimeA?a.juno.h:null,aText:say(junoSignText[aSign],en),
  bSign:zodiac[bSign],bHouse:hasTimeB?b.juno.h:null,bText:say(junoSignText[bSign],en),
  compSign:compSign!=null?zodiac[compSign]:'',
  compHouse:comp?.hasAsc&&comp?.juno?.h?comp.juno.h:null,
  compText:compSign!=null?say(compJunoSign[compSign],en):'',
  hits:uniq
 };
}

// Analyze 4 Core Relationship Axes (Duygu, Çekim/Ten, Akıl, Sadakat/Çimento) from real chart geometry.
export function analyzeCoreAxes(a,b,cross,hasTimeA,hasTimeB,nameA,nameB,c){
 const {t,en,name,kinds}=c;
 const findPair=(p,q)=>cross.filter(([x,y])=>(x===p&&y===q)||(x===q&&y===p));
 const fmt=([x,y,ang])=>`${nameA} ${name[x]} – ${nameB} ${name[y]} (${kinds[ang]})`;

 // 1. Emotional Axis (Moon-Moon, Sun-Moon)
 const mm=findPair(1,1),sm=findPair(0,1);
 const mSame=sign(a.x[1])%4===sign(b.x[1])%4,mComp=(sign(a.x[1])%4+sign(b.x[1])%4)%2===0;
 const emoHits=[...mm,...sm].slice(0,2);
 const emoSoft=emoHits.some(([,,ang])=>ang===0||ang===60||ang===120);
 const emoHard=emoHits.some(([,,ang])=>ang===90||ang===180);
 const emoBadge=emoSoft||mSame?t('Güçlü Duygusal Uyum','Strong Emotional Fit'):emoHard?t('Yüksek Çekim · Ritim Farkı','High Pull · Rhythm Contrast'):t('Dengeli Duygu Akışı','Steady Emotional Flow');
 const emoSummary=emoHits.length
  ?t(
   `${emoHits.map(fmt).join(' ve ')} bağı ev içi duygusal ikliminizin ana belirleyicisidir. `,
   `${emoHits.map(fmt).join(' and ')} anchors your private emotional climate directly. `
  )+(emoSoft
   ?t('Birbirinizin ruh hâlini yormadan anlar, zor günlerde hızla sığınak olursunuz.','You read each other’s moods naturally and turn into steady shelter on rough days.')
   :t('Duygusal tepkileriniz farklı ritimlerde akar; kırgınlık anında açık ve sakin konuşmak huzuru hızla kurar.','Emotional rhythms run on contrasting clocks; naming needs calmly restores ease fast.'))
  :(mSame||mComp
   ?t('Ay burçlarınız uyumlu elementlerde durduğu için günlük alışkanlıklarınız ve ev içi huzur anlayışınız birbirini doğal olarak besler.','Your Moon signs sit in harmonious elements, aligning daily comfort and household peace naturally.')
   :t('Ay burçlarınız farklı mizaçlarda çalışır; birbirinizin dinlenme ve rahatlama biçimine alan tanıdıkça güven derinleşir.','Your Moon signs carry contrasting temperaments; respecting each other’s recharge style builds deep trust.'));

 // 2. Chemistry & Physical Axis (Venus-Mars, Venus-Venus, Mars-Mars, Venus/Mars-Pluto + 5th/8th house overlays!)
 const vm=findPair(3,4),vv=findPair(3,3),marsM=findPair(4,4),vp=findPair(3,9),mp=findPair(4,9);
 const hotHouses=[];
 if(hasTimeA){
  const bh4=houseAt(b.x[4],a.c)+1,bh3=houseAt(b.x[3],a.c)+1;
  if(bh4===5||bh4===8)hotHouses.push(t(`${nameB} Mars → ${nameA} ${bh4}. evi`,`${nameB} Mars → ${nameA} H${bh4}`));
  if(bh3===5||bh3===8)hotHouses.push(t(`${nameB} Venüs → ${nameA} ${bh3}. evi`,`${nameB} Venus → ${nameA} H${bh3}`));
 }
 if(hasTimeB){
  const ah4=houseAt(a.x[4],b.c)+1,ah3=houseAt(a.x[3],b.c)+1;
  if(ah4===5||ah4===8)hotHouses.push(t(`${nameA} Mars → ${nameB} ${ah4}. evi`,`${nameA} Mars → ${nameB} H${ah4}`));
  if(ah3===5||ah3===8)hotHouses.push(t(`${nameA} Venüs → ${nameB} ${ah3}. evi`,`${nameA} Venus → ${nameB} H${ah3}`));
 }
 const chemHits=[...vm,...vp,...vv,...mp,...marsM].slice(0,2);
 const chemBadge=(vm.length||vp.length||hotHouses.length)?t('Yüksek Kimya ve Ten Çekimi','High Chemistry & Magnetism'):t('Sıcak Romantik Çekim','Warm Romantic Pull');
 const rxLove=(a.v?.[3]<0||b.v?.[3]<0)
  ?' '+t('Birinizin doğum haritasında Venüs geri harekette olduğu için sevgi ve güven zamana yayılarak derinleşir.','With natal Venus retrograde in one chart, affection and trust deepen steadily over time.')
  :(a.v?.[4]<0||b.v?.[4]<0)
  ?' '+t('Birinizin doğum haritasında Mars geri harekette olduğu için arzu ve tepkiler ani patlamadan çok sabırlı bir ritimle açılır.','With natal Mars retrograde in one chart, desire and drive unfold at a deliberate, steady rhythm.')
  :'';
 const chemSummary=(chemHits.length
  ?t(`${chemHits.map(fmt).join(' ve ')} bağlantısı romantik ve fiziksel çekiminizin motorudur. `,`${chemHits.map(fmt).join(' and ')} drives your romantic and physical magnetism. `)
  :t('Venüs ve Mars yerleşimleriniz arasında doğrudan keskin açı yoktur; çekim burç uyumu ve ortak zevklerle beslenir. ','No tight Venus–Mars cross-aspect sits between your charts; attraction grows steadily through shared taste and warmth. '))
  +(hotHouses.length
   ?t(`Ayrıca ${hotHouses.slice(0,2).join(' ve ')} yerleşimi tutkuyu ve romantik heyecanı doğrudan ateşler.`,`In addition, ${hotHouses.slice(0,2).join(' and ')} fires up romance and deep passion directly.`)
   :t('İlişkide oyun alanını, dokunuşu ve karşılıklı beğeniyi canlı tuttuğunuzda aranızdaki kıvılcım uzun yıllar sürer.','Protecting playful affection and open admiration keeps attraction vivid across the years.'))+rxLove;

 // 3. Mind & Communication Axis (Mercury-Mercury, Mercury-Moon, Mercury-Sun, Mercury-Venus + Natal Mercury Rx)
 const mercHits=[...findPair(2,2),...findPair(1,2),...findPair(0,2),...findPair(2,3)].slice(0,2);
 const mercSoft=mercHits.some(([,,ang])=>ang===0||ang===60||ang===120);
 const rxMerc=(a.v?.[2]<0&&b.v?.[2]<0)?t('İkinizin de doğum haritasında Merkür geri harekette olduğu için derin düşünür, kendinize özgü bir konuşma ritmi kurarsınız.','With natal Mercury retrograde in both charts, you think deeply and develop your own unmistakable shorthand.')
  :(a.v?.[2]<0||b.v?.[2]<0)?t('Birinizin doğum haritasında Merkür geri harekette olduğu için önemli kararları aceleye getirmeden yazıya dökmek yanlış anlamaları önler.','With natal Mercury retrograde in one chart, confirming key plans plainly prevents needless misreadings.'):'';
 const mindBadge=mercSoft?t('Akıcı Zihin ve Sohbet','Fluid Mind & Banter'):mercHits.length?t('Canlı ve Keskin Fikir Alışverişi','Sharp, Lively Exchange'):t('Farklı Bakış Açıları','Contrasting Perspectives');
 const mindSummary=(mercHits.length
  ?t(`${mercHits.map(fmt).join(' ve ')} açısı konuşma ve karar alma biçiminizi doğrudan şekillendirir. `,`${mercHits.map(fmt).join(' and ')} shapes how you talk, reason and decide together. `)
  :t('Merkür yerleşimleriniz farklı odaklardan çalışır; birbirinizi dinlerken özetlemek iletişimi hızla netleştirir. ','Your Mercuries operate from distinct angles; checking understanding keeps talks effortless. '))
  +(rxMerc||(mercSoft?t('Zor meseleleri konuşarak sadeleştirmek sizin en büyük avantajınızdır.','Talking through tough topics cleanly is one of your strongest assets.'):t('Haklı çıkmak yerine birbirinizin niyetini merak etmek bütün tartışmaları yumuşatır.','Focusing on intent rather than winning the point smooths every debate fast.')));

 // 4. Loyalty, Commitment & Marriage Cement Axis (Saturn-Venus, Saturn-Mars, Saturn-Sun, Saturn-Moon, Jupiter-Venus, Jupiter-Mars)
 const satHits=[...findPair(3,6),...findPair(4,6),...findPair(0,6),...findPair(1,6)];
 const jupHits=[...findPair(3,5),...findPair(4,5),...findPair(0,5)];
 const satSoft=satHits.some(([,,ang])=>ang===60||ang===120||ang===0);
 const satHard=satHits.some(([,,ang])=>ang===90||ang===180);
 const loyHits=[...satHits,...jupHits].slice(0,2);
 const loyBadge=(satSoft||jupHits.length)&&!satHard?t('Sağlam Bağlılık Çimentosu','Solid Long-Term Cement'):satHard?t('Ciddi Bağ · Güven ve Özen Sınavı','Serious Tie · Trust & Care Test'):t('Esnek ve Özgür Bağlılık','Flexible, Free Commitment');
 const loySummary=(loyHits.length
  ?t(`${loyHits.map(fmt).join(' ve ')} bağlantısı bu ilişkinin uzun vadeli dayanıklılığını belirler. `,`${loyHits.map(fmt).join(' and ')} anchors the long-term staying power of this bond. `)
  :t('İki harita arasında keskin bir Satürn kilidi yoktur; bağınızı zorunluluk değil bilinçli seçim ve ortak hedefler ayakta tutar. ','No tight Saturn lock binds the two charts; shared goals and active choice sustain your path. '))
  +(satHard
   ?t('Satürn gerilimi eleştiri ve mesafe tuzağına karşı açık takdir, şeffaf sınırlar ve adil sorumluluk paylaşımı ister.','Saturn tension calls for open appreciation, clear boundaries and fair duties to keep coldness away.')
   :satSoft
   ?t('Verilen sözlerin tutulması, sadakat ve zor günlerde sırt sırta durma gücü ilişkinize kalıcı bir omurga verir.','Kept promises, quiet loyalty and standing firm in rough seasons give your union a lasting spine.')
   :t('Jüpiter desteği büyüme ve neşe getirir; ortak planları net takvime bağladığınızda uzun ömürlü bir düzen kurarsınız.','Jupiter support brings warmth and growth; pairing vision with steady follow-through secures longevity.'));

 return [
  {id:'emo',title:t('Duygu Ekseni (Ay)','Emotional Axis (Moon)'),badge:emoBadge,tone:emoSoft||mSame?'tr-good':'tr-sat',summary:emoSummary},
  {id:'chem',title:t('Çekim ve Ten (Venüs – Mars)','Chemistry & Passion (Venus – Mars)'),badge:chemBadge,tone:vm.length||hotHouses.length?'tr-ur':'tr-good',summary:chemSummary},
  {id:'mind',title:t('Akıl ve İletişim (Merkür)','Mind & Dialogue (Mercury)'),badge:mindBadge,tone:mercSoft?'tr-good':'tr-nep',summary:mindSummary},
  {id:'loy',title:t('Sadakat ve Uzun Vade (Satürn – Jüpiter)','Loyalty & Longevity (Saturn – Jupiter)'),badge:loyBadge,tone:satHard?'tr-sat':'tr-good',summary:loySummary}
 ];
}

// 7th-House Ruler Cross-Links & Cross-Chart Mutual Receptions!
export function analyzeSeventhAndReceptions(a,b,hasTimeA,hasTimeB,nameA,nameB,c){
 const {t,en,name,zodiac,kinds,areas}=c;
 const seventh=[];
 const checkSeventh=(src,dst,srcName,dstName,dstHasT)=>{
  const r7=owner(src.c[6]);
  const rSign=sign(src.x[r7]),rHouse=src.h[r7];
  const targets=dstHasT?[0,1,3,4,16]:[0,1,3,4];
  let best=null;
  for(const k of targets){
   const d=Math.abs(diff(src.x[r7],dst.x[k]));
   for(const [ang,orb] of [[0,6],[120,5],[60,4],[180,6],[90,5]]){
    const err=Math.abs(d-ang);
    if(err<=orb&&(!best||err<best.err))best={k,ang,err};
   }
  }
  const ovHouse=dstHasT?houseAt(src.x[r7],dst.c)+1:null;
  seventh.push({
   title:t(`${srcName} 7. Ev Yöneticisi: ${name[r7]} (${zodiac[rSign]})`,`${srcName}’s 7th-House Ruler: ${name[r7]} (${zodiac[rSign]})`),
   sub:t(`Kendi ${rHouse}. evinde (${areas[rHouse-1]})`,`In own H${rHouse} (${areas[rHouse-1]})`)+(ovHouse?` · ${dstName} ${t(`${ovHouse}. evinde`,`H${ovHouse}`)}`:''),
   text:best
    ?t(
     `${srcName} kişisinin evlilik ve eş evini yöneten ${name[r7]}, ${dstName} haritasındaki ${name[best.k]} ile ${kinds[best.ang]} açısı kurar. Bu doğrudan temas iki kişi arasında ciddi ortaklık ve kalıcı bağ potansiyelini belirgin biçimde güçlendirir.`,
     `${srcName}’s marriage-house ruler ${name[r7]} forms a ${kinds[best.ang]} to ${dstName}’s ${name[best.k]}. This direct ruler tie distinctly strengthens lasting partnership potential.`
    )
    :t(
     `${srcName} kişisinin eş evini yöneten ${name[r7]}, ${zodiac[rSign]} burcunun niteliklerini ilişkide arar. Karşılıklı beklentileri açık konuşmak bu alandaki uyumu hızla büyütür.`,
     `${srcName}’s marriage-house ruler ${name[r7]} seeks ${zodiac[rSign]} qualities in a partner. Speaking plainly about relationship expectations builds strong alignment here.`
    )
  });
 };
 if(hasTimeA)checkSeventh(a,b,nameA,nameB,hasTimeB);
 if(hasTimeB)checkSeventh(b,a,nameB,nameA,hasTimeA);

 // Cross-chart Mutual Receptions among personal planets [0..4] (A's planet p in sign ruled by q, B's planet q in sign ruled by p)
 const receptions=[];
 const seenR=new Set();
 for(const pA of [0,1,2,3,4]){
  const rA=owner(a.x[pA]);
  for(const pB of [0,1,2,3,4]){
   if(pA===pB)continue;
   const rB=owner(b.x[pB]);
   if(rA===pB&&rB===pA){
    const key=keyOf(pA,pB);
    if(seenR.has(key))continue;
    seenR.add(key);
    receptions.push(t(
     `Karşılıklı Ağırlama: ${nameA} ${name[pA]} (${zodiac[sign(a.x[pA])]}) ile ${nameB} ${name[pB]} (${zodiac[sign(b.x[pB])]}) birbirinin burç yöneticisi konumundadır; bu nadir yerleşim aranızda doğal bir destek ve anında anlaşma köprüsü kurar.`,
     `Mutual Reception: ${nameA}’s ${name[pA]} (${zodiac[sign(a.x[pA])]}) and ${nameB}’s ${name[pB]} (${zodiac[sign(b.x[pB])]}) host each other by rulership, forming a rare bridge of natural mutual support.`
    ));
   }
  }
 }
 return {seventh,receptions};
}

// Couple Element & Modality Distribution across all 10 planets of both charts (20 placements total)
export function analyzeElements(a,b,c){
 const {t,en}=c;
 const elems=[0,0,0,0],mods=[0,0,0];
 for(const ch of [a,b])for(let p=0;p<10;p++){
  const s=sign(ch.x[p]);
  elems[s%4]++;mods[s%3]++;
 }
 const eNames=['Ateş|Fire','Toprak|Earth','Hava|Air','Su|Water'];
 const mNames=['Öncü|Cardinal','Sabit|Fixed','Değişken|Mutable'];
 const domE=elems.indexOf(Math.max(...elems));
 const minE=elems.indexOf(Math.min(...elems));
 const domM=mods.indexOf(Math.max(...mods));
 return {
  elems:elems.map((v,i)=>({label:say(eNames[i],en),count:v,pct:Math.round(v/20*100)})),
  mods:mods.map((v,i)=>({label:say(mNames[i],en),count:v,pct:Math.round(v/20*100)})),
  dominantLabel:say(eNames[domE],en),
  missingLabel:say(eNames[minE],en),
  dominantMod:say(mNames[domM],en),
  dominantText:say(elemDominantText[domE],en),
  missingText:elems[minE]<=3?say(elemMissingText[minE],en):t('Dört element de haritalarınızda dengeli dağıldığı için hem heyecan, hem güven, hem iletişim hem de şefkat tarafında birbirinizi doğal biçimde tamamlarsınız.','All four elements sit cleanly balanced across your two charts, supporting spark, stability, talk and empathy together.')
 };
}

// Dual Secondary Progressed Cycle Synergy (compares Person A's & Person B's current 29.5-yr cycle & Progressed Moon!)
export function analyzeDualProgress(progA,progB,hasTimeA,hasTimeB,nameA,nameB,c){
 if(!progA||!progB)return null;
 const {t,en,zodiac,areas}=c;
 const phA=say(progPhaseMeta[progA.phase].name,en).split(' · ')[0];
 const phB=say(progPhaseMeta[progB.phase].name,en).split(' · ')[0];
 const growA=progA.phase<4,growB=progB.phase<4;
 const relHouses=[4,5,7,8];
 const hitA=hasTimeA&&relHouses.includes(progA.moonHouse);
 const hitB=hasTimeB&&relHouses.includes(progB.moonHouse);
 const syncNote=(growA&&growB)
  ?t('İkiniz de şu an yaşam döngünüzün kurulum ve büyüme yarısındasınız; yeni hedefler, ortak projeler ve geleceğe yönelik cesur adımlar konusunda aynı dalga boyundasınız.','Both of you currently stand in the building half of your progressed life cycles, aligning naturally around fresh starts and shared expansion.')
  :(!growA&&!growB)
  ?t('İkiniz de şu an yaşam döngünüzün hasat, olgunlaşma ve sadeleşme yarısındasınız; gereksiz gürültüyü ayıklayıp kalıcı huzura odaklanmanız çok kolay akar.','Both of you currently move through the harvest and refining half of your progressed cycles, making calm clarity and durable peace come naturally.')
  :t('İkiniz şu an farklı yaşam döngüsü ritimlerindesiniz: biriniz yeni kapılar açıp hızlanırken diğeriniz mevcut düzeni olgunlaştırıp ayıklıyor. Bu tempo farkını rekabet değil denge olarak okuduğunuzda birbirinizi harika tamamlarsınız.','You currently move through complementary progressed tempos: one launches fresh chapters while the other refines and consolidates. Treating that contrast as teamwork keeps you balanced.');
 const relPulse=(hitA||hitB)
  ?' '+t(
   `${hitA?`${nameA} (${progA.moonHouse}. ev · ${areas[progA.moonHouse-1]})`:''}${hitA&&hitB?' ve ':''}${hitB?`${nameB} (${progB.moonHouse}. ev · ${areas[progB.moonHouse-1]})`:''} şu an İlerletilmiş Ay’ın doğrudan aşk, yuva veya ortaklık evinden geçtiği hassas bir dönemdedir.`,
   `${hitA?`${nameA} (H${progA.moonHouse} · ${areas[progA.moonHouse-1]})`:''}${hitA&&hitB?' and ':''}${hitB?`${nameB} (H${progB.moonHouse} · ${areas[progB.moonHouse-1]})`:''} currently walks with the Progressed Moon directly inside a core relationship or home house.`
  ):'';
 return {
  aLine:`${nameA}: ${phA} · ${t('Progress Ay','Prog. Moon')} ${zodiac[progA.moonSign]}${hasTimeA?` (${t(`${progA.moonHouse}. ev`,`H${progA.moonHouse}`)})`:''}`,
  bLine:`${nameB}: ${phB} · ${t('Progress Ay','Prog. Moon')} ${zodiac[progB.moonSign]}${hasTimeB?` (${t(`${progB.moonHouse}. ev`,`H${progB.moonHouse}`)})`:''}`,
  text:syncNote+relPulse
 };
}

// Format upcoming Solar & Lunar Eclipses hitting the couple's Composite or personal relationship points!
export function analyzeEclipses(eclipses=[],nameA,nameB,c){
 const {t,en,name,zodiac,kinds}=c;
 const toIso=jd=>new Date((jd-2440587.5)*864e5).toISOString().slice(0,10);
 return eclipses.slice(0,4).map(e=>{
  const whoLbl=e.who==='comp'?t('Kompozit','Composite'):e.who==='a'?nameA:nameB;
  const ptLbl=e.k===16?t('Yükselen / Eş ekseni','Rising / Partner axis'):name[e.k];
  return {
   t:e.t,
   kind:e.kind,
   when:month(toIso(e.t),en),
   badge:e.kind==='solar'?t('Güneş Tutulması','Solar Eclipse'):t('Ay Tutulması','Lunar Eclipse'),
   signName:zodiac[sign(e.lon)],
   target:`${whoLbl} ${ptLbl} (${kinds[e.ang]})`,
   text:say(eclipseText[e.kind],en)
  };
 });
}

// Dual-Chart BiWheel SVG (Person A inner ring, Person B outer ring, top cross-chart aspect chords in center).
export function biWheelSvg(a,b,cross,hasTimeA,hasTimeB,nameA,nameB,c){
 const {zodiac,name,t}=c;
 const icon=['☉','☽','☿','♀','♂','♃','♄','♅','♆','♇','☊'];
 const asc=hasTimeA&&a.x[16]!=null?a.x[16]:0;
 const rad=Math.PI/180;
 const xy=(ang,r)=>[-Math.cos((ang-asc)*rad)*r,Math.sin((ang-asc)*rad)*r].map(v=>+v.toFixed(1));
 const line=(u,r1,v,r2,cls)=>`<path class="${cls}" d="M${xy(u,r1)}L${xy(v,r2)}"/>`;
 const spread=(lons,minSep)=>{
  const pts=lons.map((l,i)=>({l,i,a:l}));
  for(let pass=0;pass<55;pass++){
   for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    const d=diff(pts[i].a,pts[j].a),step=(minSep-Math.abs(d))/2;
    if(step>0){pts[i].a+=Math.sign(d||1)*step;pts[j].a-=Math.sign(d||1)*step}
   }
  }
  return pts;
 };
 let svg=`<svg viewBox="-264 -264 528 528" class="wheel biwheel" role="img" aria-label="${esc(nameA)} & ${esc(nameB)} ${t('Sinastri Çift Çemberi','Synastry BiWheel')}">`;
 svg+='<circle r="236" class="zband"/><circle r="206" class="paper"/><circle r="158" class="biRing"/><circle r="110" class="paper"/>';
 for(let i=0;i<360;i+=10)svg+=line(i,206,i,i%30?201:236,'tick');
 zodiac.forEach((z,i)=>{
  const [x,y]=xy(i*30+15,221),rot=wrap(360+asc-(i*30+15))%180-90;
  svg+=`<text class="sign" x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})">${z}</text>`;
 });
 if(hasTimeA&&a.c){
  a.c.forEach((cusp,i)=>{
   svg+=line(cusp,110,cusp,206,'spoke');
   const [hx,hy]=xy(cusp+wrap(a.c[(i+1)%12]-cusp)/2,118);
   svg+=`<text class="house" x="${hx}" y="${hy}">${i+1}</text>`;
  });
  [asc,a.x[17],asc+180,a.x[17]+180].forEach((ang,i)=>{
   svg+=line(ang,110,ang,206,'axis');
   const [ax,ay]=xy(ang,244);
   svg+=`<text class="axname" x="${ax}" y="${ay}">${['AS','MC','DS','IC'][i]}</text>`;
  });
 }
 // Top 12 tightest cross-chart aspects as central chords
 for(const [pA,pB,ang] of cross.filter(([p,q])=>p<=10&&q<=10).slice(0,12)){
  const hard=ang===90||ang===180;
  svg+=line(a.x[pA],108,b.x[pB],108,'aspect '+(hard?'hard':'soft')+' lit');
 }
 // Inner ring: Person A planets
 for(const {l,a:ang,i} of spread(a.x.slice(0,11),13)){
  const [x,y]=xy(ang,135);
  svg+=line(l,110,ang,135,'leader')+`<g class="biDot biA" transform="translate(${x} ${y})"><title>${esc(nameA)} · ${name[i]}</title><circle r="11.5"/><text y="1">${icon[i]}</text></g>`;
 }
 // Outer ring: Person B planets
 for(const {l,a:ang,i} of spread(b.x.slice(0,11),11)){
  const [x,y]=xy(ang,182);
  svg+=line(l,206,ang,182,'leader')+`<g class="biDot biB" transform="translate(${x} ${y})"><title>${esc(nameB)} · ${name[i]}</title><circle r="11.5"/><text y="1">${icon[i]}</text></g>`;
 }
 svg+='</svg>';
 return `<div class="biWrap">${svg}<div class="biKey"><span class="biKeyA">● ${t('İç çember:','Inner ring:')} ${esc(nameA)}</span><span class="biKeyB">● ${t('Dış çember:','Outer ring:')} ${esc(nameB)}</span><span class="biKeySoft">━ ${t('Uyumlu açı','Soft aspect')}</span><span class="biKeyHard">━ ${t('Gerilim & çekim','Hard aspect')}</span></div></div>`;
}

// Closed technical positions table (degrees stay strictly inside <details class="tech"> per CLAUDE.md!)
export function techTableHtml(a,b,comp,hasTimeA,hasTimeB,nameA,nameB,c){
 const {name,degree,t}=c;
 const rows=[0,1,2,3,4,5,6,7,8,9,10,12,13,15,16,17].map(i=>{
  const cell=(ch,hasT)=>{
   if(!ch||ch.x[i]==null||((i===15||i===16||i===17)&&!hasT))return '—';
   const rx=ch.v?.[i]<0?' ℞':'';
   const h=hasT&&ch.h?.[i]?` · ${t(`${ch.h[i]}. ev`,`H${ch.h[i]}`)}`:'';
   return `${degree(ch.x[i])}${rx}${h}`;
  };
  return `<tr><th>${name[i]}</th><td>${cell(a,hasTimeA)}</td><td>${cell(b,hasTimeB)}</td><td>${cell(comp,comp?.hasAsc)}</td></tr>`;
 }).join('');
 const jCell=(ch,hasT)=>{
  if(!ch?.juno)return '—';
  const rx=ch.juno.v<0?' ℞':'';
  const h=hasT&&ch.juno.h?` · ${t(`${ch.juno.h}. ev`,`H${ch.juno.h}`)}`:'';
  return `${degree(ch.juno.lon)}${rx}${h}`;
 };
 const jRow=(a?.juno||b?.juno)?`<tr><th>Juno</th><td>${jCell(a,hasTimeA)}</td><td>${jCell(b,hasTimeB)}</td><td>${jCell(comp,comp?.hasAsc)}</td></tr>`:'';
 return `<details class="tech syncTech"><summary>${t('Teknik konum tablosu (Dereceler, Retrolar ve Kompozit)','Technical positions table (Degrees, Retrogrades & Composite)')}</summary><div class="syncTableWrap"><table class="syncTable"><thead><tr><th>${t('Nokta','Point')}</th><th>${esc(nameA)}</th><th>${esc(nameB)}</th><th>${t('Kompozit','Composite')}</th></tr></thead><tbody>${rows}${jRow}</tbody></table></div></details>`;
}

// Export every prose entry for automated evidence.test.js auditing!
export const allSynastryProTexts=()=>[
 ...Object.values(deepPointNotes).flatMap(([,g,h])=>h?[g,h]:[g]),
 ...compSunHouse,
 ...compNodeSign,
 ...elemDominantText,
 ...elemMissingText,
 ...Object.values(eclipseText),
 ...junoSignText,
 ...compJunoSign,
 ...Object.values(junoAspectText).flatMap(([,g,h])=>h?[g,h]:[g])
];
