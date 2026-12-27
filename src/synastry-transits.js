// Extended synastry (outer planets, South Node, MC), bidirectional house overlays,
// full Midpoint Composite analysis, live & upcoming 24-month relationship transits,
// and optional Meeting / Relationship Start chart interpretation. Turkish|English.
import {sign} from './evidence.js';
import {wrap} from './engine.js';
import {houseAt,month} from './periods.js';

const say=(v,en)=>v.split('|')[+en];
const diff=(a,b)=>wrap(a-b+180)-180;
const keyOf=(a,b)=>a<=b?a+'-'+b:b+'-'+a;
const cap=(s,en)=>s?s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1):'';

// 1. Extended cross-aspect readings: Jupiter (5), Uranus (7), Neptune (8), Pluto (9), South Node (11), MC (17).
// Keyed by unordered pair "a-b" -> [headline, soft (0/60/120), hard (90/180)].
export const extraPairNotes={
 '0-5':[
  'Büyüten destek ve iyimserlik|Expansive support and optimism',
  'Birbirinizin özgüvenini büyüten cömert bir etki çalışır. Yan yana geldiğinizde hayalleriniz küçülmez, aksine yeni şehirler, eğitimler ve büyük hedefler için cesaret bulursunuz. Birbirinizi takdir etmek ve başarıyı kutlamak ilişkinizi her yıl daha bereketli kılar.|A generous boost lifts both of your confidence here. Together your aims expand towards travel, study and ambitious horizons instead of shrinking. Openly celebrating each other’s wins keeps the partnership thriving.',
  'İkiniz de büyük düşünürsünüz ama sınır ve ölçüyü kaybettiğinizde verilen sözler yarıda kalır. Aşırı iyimser planlar ya da abartılı harcamalar zamanla gerçekçi tarafı yorar. Heyecanınızı net bir takvim ve bütçeyle dengelediğinizde birbirinizi çok ileri taşırsınız.|Both of you think big, yet losing sight of practical limits leaves bold promises half-finished. Over-optimistic plans or steep spending wear down patience over time. Pair that enthusiasm with a clear budget and schedule, and you lift each other far.'
 ],
 '1-5':[
  'Sıcak neşe ve gönül ferahlığı|Warm cheer and emotional ease',
  'Birbirinizin yanında ruhunuz hızla ferahlar; evinizde kahkaha, cömertlik ve samimi bir rahatlık hâkim olur. Zor günlerde birbirinizin moralini yükseltmek için uzun konuşmalar gerekmez. Duygusal cömertlik aranızdaki güveni ve aile sıcaklığını doğal biçimde büyütür.|Your spirits lift fast in each other’s company, filling daily life with laughter, warmth and generous comfort. Lifting each other up on rough days takes zero effort. Emotional generosity deepens trust and home warmth naturally.',
  'Duygusal beklentiler zaman zaman abartılı yükselir ve küçük kırgınlıklar büyük tepkilere dönüşür. Biriniz cömertçe verirken karşılığını aynı ölçüde görmediğinde içi daralır. Büyük jestler yerine tutarlı ve sade ilgi gösterdiğinizde ev içi huzur hızla oturur.|Emotional expectations swell quickly here, turning modest slights into dramatic reactions. When one gives generously and feels under-returned, quiet hurt builds up. Consistent everyday care steadies the mood far better than grand gestures.'
 ],
 '3-5':[
  'Bereketli aşk ve ortak keyif|Abundant affection and shared joy',
  'Aşk, güzellik, keyif ve şans açısından en parlak sinastri bağlarından biridir. Birbirinizi mutlu etmek, güzel sofralar paylaşmak ve birlikte dünyayı gezmek size büyük haz verir. Küçük pürüzler büyümeden tatlılıkla çözülür ve aranızdaki beğeni uzun yıllar taze kalır.|One of synastry’s brightest ties for affection, pleasure and shared good fortune. Treating each other well, sharing good tables and exploring new places bring real delight. Minor bumps smooth over swiftly while mutual fondness stays fresh.',
  'Birlikte çok eğlenirsiniz ama konfor, harcama ve keyif öncelikleri kolayca ölçüsüzleşir. Hoş vakit geçirmek uğruna gerçek sorunları ertelemek sonradan biriken bir yük çıkarır. Tatlı yaşamı açık sorumluluklarla dengelediğinizde aranızdaki neşe kalıcılaşır.|Fun flows effortlessly between you, yet comfort, spending and leisure priorities slip past healthy bounds fast. Postponing honest talks just to keep the mood light stacks up avoidable stress. Balance shared pleasure with plain follow-through, and joy lasts.'
 ],
 '4-5':[
  'Yüksek cesaret ve ortak girişim|Bold drive and joint momentum',
  'Birlikte harekete geçtiğinizde cesaretiniz ve veriminiz anında katlanır. Spor, seyahat, ortak iş ya da fiziksel çekim konularında birbirinizi canlı biçimde ateşlersiniz. Zorlu hedeflere omuz omuza yürümek aranızdaki tutkuyu ve saygıyı sürekli diri tutar.|Action, nerve and momentum double the moment you move together. Sports, travel, joint ventures and physical chemistry fire each other up cleanly. Tackling ambitious goals side by side keeps both desire and respect sharp.',
  'İkiniz de hızlı sonuç beklediğinizde sabırsızlık ve gereksiz risk alma eğilimi artar. Tartışmalar çabuk büyür çünkü kimse geri adım atıp sakinleşmek istemez. Büyük hamleleri küçük adımlara böldüğünüzde bu güçlü ateş sizi yıpratmadan zirveye taşır.|Expecting instant results sparks impatience and reckless shortcuts between you. Disagreements escalate rapidly because neither wants to pause and cool down. Break big leaps into steady stages, and that fire drives real progress.'
 ],
 '0-7':[
  'Uyanış ve taze özgürlük|Awakening and fresh freedom',
  'Birbirinizin hayatına taze hava ve beklenmedik bir canlılık getirirsiniz. Eski kalıpları kırıp daha özgün kararlar almanıza destek olur, birbirinizin bireyselliğine gerçek saygı duyarsınız. Rutine hapsolmayan bu modern bağ yıllar geçse de heyecanını korur.|You bring fresh air and unmistakable originality into each other’s lives. Encouraging bolder choices outside stale scripts, you respect each other’s individuality cleanly. Free from dull routine, this modern bond stays electric across the years.',
  'İlk andan itibaren keskin bir elektrik doğar ama özgürlük ile bağlanma arasında ani gelgitler yaşanır. Biri kesin plan isterken diğeri kısıtlandığını hissedip birden uzaklaşır. Birbirinize nefes alanı ve açık sözler verdiğinizde bu yüksek gerilim yaratıcı bir ortaklığa döner.|Sharp electricity hits immediately, yet sudden swings between closeness and independence test stability. Just as one asks for firm plans, the other feels boxed in and pulls back. Pair clear promises with breathing room, and that voltage becomes creative.'
 ],
 '1-7':[
  'Canlı sezgi ve sıradışı bağ|Quick intuition and vivid bond',
  'Duygusal alışkanlıklarınızı tazeleyen, sizi klasik kalıpların dışına çıkaran parlak bir yakınlık kurulur. Birbirinizin ruh hâlini anında sezer, geleneksel roller olmadan samimi bir dostluk kurarsınız. Ev hayatınız sıradan değil, canlı ve nefes alan bir düzende akar.|A lively tie refreshes old emotional habits and frees you from rigid scripts. You read each other’s shifts quickly and build warm friendship beyond traditional roles. Home life feels airy, responsive and refreshingly alive.',
  'Duygusal güvence ihtiyacı ile ani mesafe isteği arasında sık sık sarsıntı yaşanır. Tam yakınlaştığınız anda beklenmedik bir tepki ya da plan değişikliği huzuru bozar. Güvenin kısıtlama olmadığını, alan istemenin de kopuş olmadığını açıkça konuştuğunuzda ritminiz sakinleşir.|Emotional security collides repeatedly with sudden urges for distance here. Just as warmth settles in, an abrupt mood swing or schedule change rattles trust. Agree plainly that space does not mean abandonment, and your rhythm steadies fast.'
 ],
 '3-7':[
  'İlk anda çarpan elektrik|Instant electric attraction',
  'Beklenmedik anda başlayan, insana canlılık ve taze heyecan veren parlak bir çekim çalışır. Sosyal hayatınız hareketli, sohbetleriniz özgün ve romantizminiz sürprizlerle doludur. Birbirinizin özgürlüğüne saygı duyduğunuz sürece aranızdaki kıvılcım hiç sıradanlaşmaz.|A bright, unexpected spark ignites here, bringing unmistakable excitement and freshness. Your social circle stays lively, banter feels original and romance thrives on pleasant surprises. Respecting each other’s freedom keeps the magnetism vivid.',
  'Çekim bir anda alevlenir ama istikrarlı bir düzene geçmekte zorlanırsınız. Kıskançlık, ani soğuma ya da belirsiz sınırlar kalbi hızla yorar. Heyecanı kopma korkusuna çevirmeden şeffaf ve özgür bir bağlılık kurduğunuzda bu kıvılcım çok keyifli akar.|Attraction flares overnight, yet settling into predictable rhythm proves tricky. Sudden cool-offs, jealousy or fuzzy boundaries drain emotional trust fast. Choose honest, transparent commitment without tight cages, and the spark stays joyful.'
 ],
 '4-7':[
  'Patlayıcı çekim ve cesur hız|High-voltage passion and pace',
  'Fiziksel kimya, spontane macera ve cesur girişimler açısından olağanüstü canlı bir bağ kurulur. Birlikte harekete geçtiğinizde kimsenin cesaret edemediği adımları hızla atarsınız. Monotonluktan uzak, aktif bir yaşam tarzı bu ikiliyi sürekli besler.|Physical chemistry, spontaneous adventure and bold momentum run remarkably high here. Teaming up pushes both of you past hesitation into daring moves. An active, non-routine lifestyle keeps this duo fired up.',
  'Tepkiler aniden yükselir; küçük bir inatlaşma saniyeler içinde sert bir kopma tehdidine büyür. İkiniz de sabırsız davrandığınızda karşılıklı gerilim birikir ve güven sarsılır. Öfke anında keskin kararlar almayıp hareketle tansiyonu düşürdüğünüzde tutkunuz sağlıklı kalır.|Tempers spike abruptly here, turning minor clashes into sudden walkout threats within seconds. Impatience piles up friction until trust takes unnecessary hits. Hold major decisions until heat drops and vent tension actively, and passion stays clean.'
 ],
 '0-8':[
  'İlham, incelik ve empati|Inspiration, grace and empathy',
  'Birbirinizin kalbine yumuşakça dokunan, yaratıcılığı ve şefkati büyüten zarif bir uyum çalışır. Sanat, müzik, sakin yolculuklar ve kelimesiz anlayış ilişkinize derin bir huzur verir. Birbirinizin en ince hayallerini desteklemek aranızda özel bir bağ kurar.|A gentle, inspiring resonance deepens tenderness and creative imagination between you. Art, music, unhurried escapes and quiet empathy fill the bond with real serenity. Supporting each other’s finest dreams builds rare warmth.',
  'İlk başta birbirinizi gerçek hâlinizden çok kafanızdaki kusursuz hayale göre okursunuz. Belirsiz sözler, gizlenen beklentiler ve yarı açık sınırlar sonradan hayal kırıklığı doğurur. Romantizmi kaybetmeden maddi ve pratik konularda açık netlik kurduğunuzda sis hızla dağılır.|Early on you project an idealised portrait onto each other instead of seeing the real person. Vague promises, hidden hopes and blurry limits invite avoidable letdowns later. Keep practical agreements plain alongside romance, and the fog clears fast.'
 ],
 '1-8':[
  'Kelimesiz sezgi ve şefkat|Wordless intuition and care',
  'Birbirinizin ruh hâlini tek kelime etmeden hisseden çok derin bir duygusal bağ oluşur. Zor günlerde yargısız bir şefkatle sarılmak ikinize de gerçek bir sığınak sunar. Sanat, deniz kenarı ve sakin akşamlar aranızdaki inceliği sürekli besler.|You sense each other’s inner mood without needing a single word. Offering non-judgemental care on heavy days turns your bond into genuine refuge. Quiet evenings, music and time near water nourish your tenderness deeply.',
  'Duygusal sınırlar çabuk karışır; birinizin kaygısı ya da yorgunluğu anında diğerinin omzuna çöker. Kırgınlıkları konuşmak yerine içine atıp sessizce uzaklaşmak aradaki güveni bulandırır. Duygularınızı tahmin oyununa bırakmadan sakin cümlelerle paylaştığınızda huzur geri gelir.|Emotional boundaries blur easily here, letting one partner’s exhaustion flood the other right away. Swallowing hurt in silence clouds trust instead of keeping peace. Share feelings in plain, calm words instead of guessing, and serenity returns.'
 ],
 '3-8':[
  'Büyülü romantizm ve sanat|Enchanted romance and artistry',
  'Aşkta incelik, şiirsel bir çekim ve gönülden adanmışlık sunan en romantik bağlardan biridir. Birbirinize zarif davranır, ortak estetik zevklerde buluşur ve sıradan günleri bile tatlı kılarsınız. Şefkat ve ilham ilişkinizi uzun yıllar yumuşak tutar.|One of synastry’s sweetest romantic ties, bringing grace, tender devotion and shared artistry. You treat each other with real refinement and turn ordinary days into cherished memories. Kindness and imagination keep affection soft across the years.',
  'Romantik beklentiler gerçeğin çok üzerine çıktığında en küçük insani kusur bile büyük kırgınlık yaratır. Hayal kırıklığından kaçmak için belirsizliği görmezden gelmek ilişkiyi sessizce yorar. Sevgiyi fedakârlık yarışına çevirmeden gerçekçi ve şeffaf kaldığınızda büyünüz korunur.|When romantic expectations climb far above real life, ordinary human flaws sting too sharply. Ignoring red flags just to preserve a dream drains trust quietly. Stay transparent and grounded instead of over-sacrificing, and your romance holds true.'
 ],
 '4-8':[
  'Yumuşak çekim ve hayal gücü|Sensual pull and imagination',
  'Aranızdaki çekim kaba bir sertlikten değil, zarif bir çekicilik ve güçlü bir hayal dünyasından beslenir. Birlikte sanatsal üretim yapmak, dans etmek ve sakin tatillere çıkmak ilişkinizi canlı tutar. İncelikli yaklaşım tutkunuzu sürekli taze ve sıcak kılar.|Attraction grows from subtle allure, tenderness and rich imagination rather than rough force. Creative projects, music and peaceful escapes keep chemistry vibrant. Gentle attentiveness keeps desire warm and enduring.',
  'İstekler ve sınırlar açıkça söylenmediğinde aranızda pasif direnç ve kafa karışıklığı büyür. Biri net adım beklerken diğerinin kararsız kalması güveni zedeler. Ne istediğinizi dolandırmadan, şefkatli ama net biçimde konuştuğunuzda belirsizlik tamamen ortadan kalkar.|Left unspoken, desires and limits drift into confusion and passive hesitation. When one waits for decisive action while the other stays vague, trust erodes. State wishes kindly and directly, and every blur dissolves fast.'
 ],
 '0-9':[
  'Derin dönüşüm ve sarsılmaz irade|Deep transformation and steel will',
  'Birbirinizin içindeki gizli gücü uyandıran, sıradan kalmayan çok etkili bir bağ kurulur. Zorlu dönemlerde sırt sırta verdiğinizde aşamayacağınız engel neredeyse yoktur. Birbirinizi büyütmeye odaklandığınızda bu ilişki ikinizin de hayatında kalıcı bir dönüm noktası olur.|A potent bond awakens hidden resilience in both of you and refuses to stay shallow. Standing shoulder to shoulder in hard seasons, you clear obstacles others fold under. Focused on mutual growth, this tie becomes a lasting milestone.',
  'Aranızdaki çekim son derece yoğundur ama kontrol ve baskı kurma eğilimi kolayca devreye girer. Biriniz yönü tek başına belirlemek istediğinde sessiz bir güç savaşı başlar. Kıskançlık ve inat yerine tam dürüstlük ve eşit güç paylaşımı seçtiğinizde bağınız olağanüstü sağlamlaşır.|Magnetism runs fiercely deep here, yet urges to steer or control creep in fast. Once either side pushes to dominate the lane, a quiet power struggle locks in. Trade jealousy and rigidity for radical honesty and equal voice, and the bond turns rock-solid.'
 ],
 '1-9':[
  'Köklü duygusal derinlik|Profound emotional depth',
  'Yüzeysel sohbetlerin çok ötesine geçen, birbirinizin en derin hislerini güvenle taşıyan güçlü bir yakınlık kurulur. Kriz anlarında paniğe kapılmadan birbirine kenetlenmek sizin en belirgin özelliğinizdir. Bu yoğun sadakat yıllar içinde sarsılmaz bir güvene dönüşür.|Moving straight past surface chatter, you hold each other’s deepest feelings with fierce steadiness. Locking arms calmly whenever life gets intense is your hallmark. Over time this profound loyalty grows into unshakable trust.',
  'Duygusal yoğunluk kıskançlığa, sahipleniciliğe ya da eski kırgınlıkları canlı tutmaya kaydığında ikiniz de yorulursunuz. Susarak karşısındakini sınamak aradaki güveni hızla aşındırır. Kırılganlığınızı güç oyununa çevirmeden açıkça paylaştığınızda iyileştirici bir derinlik yakalarsınız.|When emotional intensity tilts towards possessiveness or replaying old hurts, both sides drain fast. Testing each other through heavy silence erodes safety quickly. Share vulnerability openly without control games, and depth becomes deeply healing.'
 ],
 '3-9':[
  'Manyetik aşk ve derin tutku|Magnetic love and deep passion',
  'Sinastride unutulması en zor, derin ve mıknatıs gibi çeken aşk bağlarından biridir. Birbirinize duyduğunuz arzu, hayranlık ve bağlılık zamanla sönmez, aksine katman katman derinleşir. Tam güven ve açık yüreklilik içinde yaşadığınızda eşsiz bir yakınlık sunar.|One of synastry’s most unforgettable, magnetic ties of love and deep devotion. Desire, admiration and loyalty deepen layer by layer instead of fading with routine. Lived in open trust, it offers rare intimacy.',
  'Aşk ve tutku çok yüksektir ancak kıskançlık, sahiplenme ve ya hep ya hiç tepkileri ilişkiyi gerer. Kaybetme korkusu kontrol davranışına döndüğünde aradaki sıcaklık baskıya dönüşür. Güveninizi korkuyla değil açık dürüstlükle koruduğunuzda bu yoğun bağ sizi çok güçlendirir.|Passion runs unmistakably strong, yet jealousy, possessiveness and all-or-nothing tests strain peace. When fear of loss morphs into control, warmth turns heavy fast. Protect trust with plain honesty instead of surveillance, and this intensity empowers both of you.'
 ],
 '4-9':[
  'Yüksek tutku ve kararlı güç|Fierce passion and resolute strength',
  'Fiziksel çekim, dayanıklılık ve ortak hedeflere kilitlenme gücü olağanüstü yüksektir. Zorlu bir işi birlikte sırtlandığınızda kararlılığınız çevrenizdeki herkesi etkiler. Gücünüzü birbirinizle çatışmaya değil ortak üretime verdiğinizde durdurulamaz bir ikili olursunuz.|Physical chemistry, stamina and single-minded determination run extraordinarily high here. Taking on a demanding challenge together produces results that impress everyone around. Channel that drive into joint goals instead of clashes, and you are unstoppable.',
  'İki güçlü irade çarpıştığında tartışmalar sertleşir ve geri adım atmak gurur meselesine dönüşür. Bastırılan öfke birikip ani bir patlamayla çıktığında güven zarar görür. Güç gösterisini bırakıp sınırları sakin anlarda konuştuğunuzda bu yoğun ateş temiz bir tutkuya dönüşür.|When two fierce wills collide, arguments turn sharp and backing down feels like defeat. Bottled frustration eventually breaks out hard enough to bruise trust. Drop dominance contests and set clear terms while calm, and that heat stays clean.'
 ],
 '0-11':[
  'Tanıdık geçmiş ve denge dersi|Familiar past and balance lesson',
  'Daha ilk karşılaşmada eski bir tanışıklık ve hızla ısınma duygusu belirir. Birbirinizin alışkanlıklarını çabuk çözersiniz ama eski rahat kalıplara takılıp büyümeden kalmamak önem taşır. Geçmişin sıcaklığını koruyup yeni ortak hedefler koyduğunuzda bağınız çok sağlıklı ilerler.|An immediate sense of old familiarity makes you warm up right away. You read each other’s habits effortlessly, yet coasting inside old comfort zones stalls real growth. Keep the warmth while setting fresh shared goals, and the tie thrives.'
 ],
 '1-11':[
  'Eski alışkanlık ve duygusal denge|Old comfort and emotional balance',
  'İlk günden itibaren birbirinizin duygusal dilini yıllardır biliyormuş gibi hissedersiniz. Zor anlarda otomatik olarak eski tepkilere dönmek yerine yeni ve yapıcı bir iletişim kurmak ilişkinizi büyütür. Konforu gelişimle birleştirdiğinizde sıcak ve olgun bir güven oluşur.|From day one you recognise each other’s emotional shorthand instinctively. Choosing fresh, constructive responses instead of repeating old defensive loops lifts the whole bond. Pair familiar comfort with steady growth, and mature trust follows.'
 ],
 '3-11':[
  'Tanıdık sevgi ve yeni sayfa|Familiar affection and fresh page',
  'Aranızda zahmetsiz bir beğeni ve eski bir dostluk sıcaklığı ilk andan itibaren çalışır. Sevgiyi tek taraflı fedakârlığa ya da eski alışkanlıklara bırakmadan eşit paylaşımda tutmak bu bağın anahtarıdır. Karşılıklı özenle yürüdüğünüzde tatlı ve uzun ömürlü bir yakınlık kurarsınız.|Effortless fondness and warm recognition spark right from your first meetings. Keeping affection balanced rather than drifting into one-sided giving is the exact key here. Walk forward with equal care, and your bond stays sweet and durable.'
 ],
 '4-11':[
  'Eski kıvılcım ve sabır dengesi|Instant spark and patience balance',
  'Bir araya geldiğinizde hızla yükselen bir çekim ve tanıdık bir hareket ritmi ortaya çıkar. Küçük kıvılcımlarda hemen savunmaya geçmek yerine soğukkanlı kalmayı seçmek eski sürtüşmeleri bitirir. Enerjinizi ortak hedeflere yönelttiğinizde güçlü bir takım olursunuz.|Quick attraction and a familiar active tempo ignite as soon as you pair up. Choosing calm clarity over snap defensiveness clears repetitive friction fast. Aim your momentum at shared projects, and you form a capable team.'
 ],
 '0-17':[
  'Ortak itibar ve görünür hedefler|Shared standing and visible goals',
  'Birbirinizin toplumsal hedeflerini, kariyer duruşunu ve saygınlığını doğrudan parlatan güçlü bir bağdır. Yan yana durduğunuzda dışarıya güven veren, başarılı ve uyumlu bir çift imajı çizersiniz. Birbirinizin başarısını kıskanmadan desteklediğinizde hem aşkta hem işte yükselirsiniz.|A bright connection lifts each other’s career path, public standing and long-term aims directly. Side by side you project quiet competence and mutual backing to the world. Championing each other’s milestones raises both love and work together.',
  'Kariyer öncelikleri ile özel hayat dengesi zaman zaman aranızda görünür bir çekişme yaratır. İkiniz de dışarıdaki statü ve zaman baskısını eve taşıdığınızda yakınlık soğur. İş hedeflerini rekabete değil ortak plana bağladığınızda çok sağlam bir dayanışma kurarsınız.|Career demands and private life compete openly for oxygen here at times. Carrying public pressure and tight schedules through the front door cools warmth quickly. Turn ambition into a shared plan instead of rivalry, and solidarity holds firm.'
 ],
 '3-17':[
  'Zarif çift görüntüsü ve ortak başarı|Graceful presence and joint success',
  'Sosyal çevrede ve iş hayatında birbirine çok yakışan, zarif ve destekleyici bir ortaklık doğar. Birbirinizin zevkine ve duruşuna duyduğunuz beğeni ortak kapıları kolayca açar. Hem romantik sıcaklık hem toplumsal uyum el ele yürür.|A polished, supportive partnership shines effortlessly in both social circles and public life. Admiring each other’s taste and presence opens doors smoothly together. Romantic warmth and outer respect walk hand in hand.'
 ]
};

// 2. Composite Moon, Venus, Mars & Ascendant sign readings (12 signs each, 2 crisp sentences).
export const compMoonSign=[
 'Ortak duygu ikliminiz canlı, doğrudan ve beklemeye gelmeyen bir sıcaklıktadır. Kırgınlıkları günlerce saklamak yerine o an konuşup hızla barışmak evinizi hep taze tutar.|Your shared emotional climate runs vivid, direct and allergic to stalling. Airing hurts promptly instead of nursing grudges keeps home life bright.',
 'İlişkinizin duygusal kalbi sakinlik, güven, güzel sofralar ve tutarlı alışkanlıklarda atar. Evinizde huzurlu bir rutin kurduğunuzda dışarıdaki fırtınalar sizi kolay kolay sarsmaz.|The emotional heart of your bond beats for calm, reliability, good meals and steady habits. Anchoring a peaceful home routine keeps outside storms at bay.',
 'Ortak duygularınız konuşarak, dertleşerek ve birlikte gülerek ferahlar. İletişim kesildiğinde huzursuzluk artar; günlük küçük sohbetler aranızdaki yakınlığı anında onarır.|Shared feelings breathe through open talk, trading stories and laughing together. Silence breeds unease quickly, whereas daily chats restore closeness right away.',
 'İlişkinizde güçlü bir yuva kurma, koruma ve aile sıcaklığı ön plandadır. Birbirinize güvenli bir sığınak olduğunuzda dış dünyaya karşı olağanüstü dayanıklı bir bağ kurarsınız.|Nest-building, protectiveness and genuine family warmth sit right at the centre of your bond. Acting as each other’s safe harbour builds remarkable resilience.',
 'Ortak duygu dünyanız cömert, sıcak, gururlu ve oyun doludur. Birbirinize açıkça sevgi ve takdir gösterdiğinizde evinizde coşkulu bir neşe hâkim olur.|Your shared mood is big-hearted, proud, playful and expressive. Showing open affection and sincere praise fills your home with bright cheer.',
 'İlişkinizin huzuru pratik özen, temiz düzen ve birbirinin hayatını kolaylaştıran küçük jestlerle büyür. Eleştiri yerine emeği fark ettiğinizde aranızda derin bir güven oluşur.|Emotional peace grows through thoughtful care, clean order and small deeds that lighten each other’s day. Choosing appreciation over nitpicking builds quiet trust.',
 'Ortak duygusal ihtiyacınız zarafet, nezaket, adil paylaşım ve kavgasız bir dengedir. Zor konuları kibar ama açık bir dille konuştuğunuzda aranızdaki uyum hiç bozulmaz.|Your shared emotional need is grace, fairness, courtesy and balanced calm. Discussing hard topics kindly yet plainly keeps harmony intact.',
 'İlişkinizin duygu derinliği sıradan değildir; tam dürüstlük ve sarsılmaz mahremiyet üzerine kurulur. Yarı açık sözler yerine tam şeffaflık seçtiğinizde birbirinize çelik gibi bağlanırsınız.|Your shared emotions run deep, resting on complete honesty and fierce privacy. Choosing total transparency over half-truths forges steel-strong trust.',
 'Ortak ruh hâliniz iyimserlik, özgürlük, seyahat ve geleceğe umutla bakmaktan beslenir. Ev içine sıkışıp bunalmak yerine yeni yerler görmek aranızdaki neşeyi hızla tazeler.|Your shared spirit thrives on optimism, open skies, travel and hopeful plans. Stepping outside stale routines into fresh horizons revives your warmth fast.',
 'İlişkinizin duygusal omurgası sadakat, soğukkanlı sorumluluk ve verilen sözü tutmaktır. Zor zamanlarda dağılmadan omuz omuza durmak aranızdaki saygıyı her yıl büyütür.|Your emotional backbone is loyalty, calm steadiness and keeping every word. Standing firm together under pressure deepens mutual respect year after year.',
 'Ortak duygu düzeniniz dostluk, bireysel alanlara saygı ve özgün bir anlayış üzerine oturur. Baskısız ve samimi bir arkadaşlık zemini sevginizi yıllar boyu diri tutar.|Your shared mood rests on true friendship, respected independence and unforced acceptance. Pressure-free companionship keeps affection fresh across decades.',
 'İlişkinizin duygusal iklimi şefkatli, sezgisel, romantik ve sanatla beslenen bir yumuşaklıktadır. Kırıcı sertlikten uzak durup sade sınırlar koyduğunuzda birbirinize gerçek huzur verirsiniz.|Your emotional climate is tender, intuitive, romantic and deeply soothing. Keeping harshness out while holding simple limits gives both of you real peace.'
];

export const compVenusSign=[
 'Ortak sevgi diliniz cesur jestler, canlı flört ve beklemeden atılan sıcak adımlardır. Rutine düşmeden yeni heyecanlar ürettiğinizde aranızdaki beğeni hep parlak kalır.|Your shared love language is bold gestures, lively flirting and direct warmth. Inventing fresh adventures keeps admiration bright past the early spark.',
 'Sevgiyi dokunuşla, güzel sofralarla, özenli hediyelerle ve tutarlı şefkatle yaşarsınız. Kaliteli ve sakin zaman ayırmak ilişkinizin romantizmini her yıl güçlendirir.|You live love through touch, good food, thoughtful gifts and steady affection. Guarding unhurried quality time deepens romance year after year.',
 'Ortak cazibeniz zeki sohbetler, tatlı mesajlar, mizah ve birlikte keşfettiğiniz fikirlerdir. Merakınız canlı kaldıkça flört duygusu yıllar sonra bile taze kalır.|Your shared charm runs on sharp banter, playful notes, humour and fresh ideas. Keeping curiosity awake keeps flirting alive for years.',
 'Sevginiz koruyucu, şefkatli, evcimen ve küçük ayrıntıları hatırlayan bir sıcaklıktadır. Baş başa kurduğunuz sıcak ritüeller ilişkinizi her zaman besler.|Your affection is protective, tender, home-loving and attentive to small details. Private rituals built side by side keep romance well fed.',
 'Ortak romantizminiz parlak, cömert, şık ve kutlamaya yakışan bir coşku taşır. Birbirinizi özel hissettiren jestler ve samimi övgüler ilişkinizin kalbini ısıtır.|Your shared romance carries warm flair, generosity and joyful celebration. Making each other feel cherished and openly admired keeps passion glowing.',
 'Sevginizi süslü laflarla değil, birbirinin yükünü azaltan ince özen ve güvenilirlikle gösterirsiniz. Küçük emekleri takdir etmek aranızdaki yakınlığı hızla büyütür.|You show love through steady thoughtfulness and practical help rather than grand speeches. Noticing and thanking those small efforts deepens closeness fast.',
 'Ortak sevgi diliniz zarafet, estetik uyum, nezaket ve eşit bir ortaklıktır. Güzel mekanlar, sanat ve adil kararlar ilişkinizin romantik dengesini hep diri tutar.|Your shared love style prizes grace, aesthetics, courtesy and fair give-and-take. Lovely outings, culture and balanced choices keep romance smooth.',
 'Sevginiz derin, tutkulu, sahiplenici ve sıradan flörtlerden uzak bir yoğunluktadır. Tam güven içinde baş başa kaldığınızda aranızdaki çekim baş döndürücü bir güce ulaşır.|Your affection runs intense, passionate, loyal and far beyond surface charm. Alone inside full trust, your magnetism reaches extraordinary depth.',
 'Ortak aşk diliniz kahkaha, yolculuk, açık sözlülük ve özgürce paylaşılan maceralardır. Birlikte yeni ufuklara açılmak romantizminizi hiç eskitmez.|Your shared love language is laughter, travel, candour and open-road adventure. Exploring wider horizons together keeps affection permanently fresh.',
 'Sevginiz ciddi, sadık, zamana dayanan ve gelecek kuran sağlam bir karakter taşır. Birlikte kurduğunuz güven ve saygı yıllar geçtikçe romantizminizi daha da derinleştirir.|Your love is steady, faithful, grounded and built to last across time. Shared respect and reliability deepen romance as the years roll on.',
 'Ortak çekiminiz güçlü bir dostluk, özgürlük ve kendi tarzınızı yaratan özgün bir bağdır. Kalıplara sıkışmadan birbirini seçmek ilişkinizi hep taze tutar.|Your shared attraction blends deep friendship, open air and original style. Choosing each other freely outside rigid moulds keeps the spark bright.',
 'Sevginiz ince, şefkatli, romantik ve kalpten empati kuran bir yumuşaklıktadır. Müzik, sanat ve sessiz anlayış aranızdaki büyüyü hiç kaybetmeden korur.|Your affection is soulful, tender, imaginative and deeply compassionate. Music, artistry and quiet empathy keep your romance softly glowing.'
];

export const compMarsSign=[
 'Ortak hareket ritminiz hızlı, cesur ve doğrudan sonuca giden bir canlılıktadır. Tartışmaları uzatmadan enerjinizi spora ve ortak hedeflere akıtmak size çok iyi gelir.|Your joint pace is fast, bold and eager for immediate action. Keeping spats short and aiming energy at active shared projects suits you both.',
 'Birlikte sabırlı, kararlı ve başladığı işi bitiren sağlam bir tempo kurarsınız. Acele ettirilmeden kendi ritminizde ilerlediğinizde hem tutkunuz hem üretiminiz çok güçlü olur.|Together you build a patient, tenacious rhythm that finishes what it starts. Moving steadily without panic fuels both passion and real output.',
 'Ortak enerjiniz hareketli, meraklı, çok yönlü ve konuşarak çözüm üreten bir hızdadır. Aynı anda dağılmadan seçtiğiniz ortak planlara odaklanmak veriminizi katlar.|Your joint drive is brisk, versatile, curious and sparked by sharp exchange. Focusing on two shared priorities instead of scattering multiplies results.',
 'Birbirinizi ve kurduğunuz düzeni koruma konusunda son derece kararlı davranırsınız. Dolaylı sitemler yerine isteğinizi açıkça söylediğinizde tutkunuz çok sağlıklı akar.|You act with fierce loyalty to protect each other and what you build. Naming wishes plainly instead of hinting lets passion flow cleanly.',
 'Ortak enerjiniz sıcak, yaratıcı, gururlu ve yüksek bir fiziksel canlılık taşır. Oyun, dans, cesur projeler ve karşılıklı takdir aranızdaki ateşi hep yüksek tutar.|Your shared drive brings warmth, creative pride and high physical spark. Play, bold projects and open admiration keep your fire bright.',
 'Birlikte düzenli, çalışkan ve ayrıntıları ustaca çözen pratik bir takım olursunuz. Kusur aramak yerine ortak hedefe odaklandığınızda hayatı kolayca sırtlarsınız.|Together you form a sharp, industrious team skilled at solving real problems. Aiming focus at shared aims rather than petty flaws works wonders.',
 'Ortak hareket biçiminiz iş birliği, diplomasi ve birbirini dinleyerek adım atmaktır. Kararsızlıkta oyalanmadan adil bir karar verdiğinizde enerjiniz hızla açılır.|Your joint style favours teamwork, tact and checking in before leaping. Making crisp fair choices instead of stalling unlocks real momentum.',
 'Ortak tutkunuz ve iradeniz olağanüstü yoğun, kararlı ve derin bir odak taşır. Güç yarışına düşmeden aynı hedefe kilitlendiğinizde aşamayacağınız eşik yoktur.|Your shared passion and resolve run remarkably focused, deep and tenacious. Locking onto one goal instead of competing makes you unstoppable.',
 'Birlikte maceracı, yüksek tempolu, seyahat ve keşif dolu bir hareket ritmi kurarsınız. Açık havada vakit geçirmek ve büyük planlar yapmak aranızdaki dinamizmi hep korur.|Together you carry an adventurous, lively pace built for travel and discovery. Staying active outdoors and chasing wide goals keeps momentum high.',
 'Ortak enerjiniz disiplinli, planlı ve uzun vadeli başarıya kilitlenen bir güçtedir. Görev listesinin arasına keyifli molalar koyduğunuzda hem güçlü hem tutkulu kalırsınız.|Your joint drive is disciplined, strategic and built for long-range milestones. Scheduling genuine play alongside ambition keeps passion alive.',
 'Birlikte yenilikçi, özgür, sürprizli ve kalıpları kıran canlı bir tempo yakalarsınız. Eski alışkanlıkları taze yöntemlerle değiştirmek ilişkinize sürekli elektrik katar.|Together you move with inventive speed, spontaneity and clean independence. Refreshing stale routines with original ideas keeps electricity high.',
 'Ortak enerjiniz sert yarıştan çok yumuşak uyum, sezgi ve yaratıcı akışla çalışır. Dinlenmeye ve ilham veren uğraşlara yer açtığınızda hem huzurunuz hem çekiminiz artar.|Your shared pace prefers creative flow, intuition and gentle timing over harsh contests. Making room for rest and inspiration lifts both calm and desire.'
];

export const compAscSign=[
 'Dışarıya enerjik, cesur, doğrudan ve birlikte yeni yollar açan canlı bir çift olarak görünürsünüz. İnsanlar yanınızdayken hareket, samimiyet ve yüksek tempo hisseder.|To the world you appear bold, lively and ready to blaze fresh trails together. People around you feel immediate warmth, candour and forward pace.',
 'Çevrenize huzurlu, güven veren, zevkli ve ayakları yere basan sağlam bir çift görüntüsü verirsiniz. İnsanlar sofranızda ve yanınızda kendilerini anında rahat hisseder.|Outsiders read you as grounded, tasteful, dependable and deeply comforting. Friends relax instantly around your table and steady presence.',
 'Dışarıya konuşkan, esprili, genç ruhlu ve her ortamda kolayca kaynaşan bir ikili olarak yansırsınız. Sosyal çevrenizde sohbeti en keyifli çiftlerden biri olursunuz.|You come across as witty, curious, youthful and effortless in any crowd. Friends count on your lively banter to brighten every room.',
 'İnsanlar size baktığında sıcak bir aile duygusu, samimiyet ve birbirini kollayan güvenli bir bağ görür. Eviniz ve birlikteliğiniz çevrenize gerçek bir huzur yayar.|People see genuine warmth, protectiveness and close family comfort between you. Your shared home and loyalty radiate calm to everyone around.',
 'Dışarıya parlak, özgüvenli, cömert ve girdiği ortamda hemen fark edilen bir çift olarak çıkarsınız. Birlikte yarattığınız neşe çevrenizdeki insanlara da bulaşır.|You step into rooms with unmistakable warmth, pride and generous presence. The cheer between you lifts the whole atmosphere around you.',
 'Çevrenize düzenli, zarif, güvenilir ve birbirinin hayatını incelikle kolaylaştıran bir takım olarak görünürsünüz. Sözünüzün eri duruşunuz herkesten sessiz bir saygı toplar.|To others you look thoughtful, tidy, dependable and quietly capable as a team. Your steady follow-through earns natural respect everywhere.',
 'Dışarıya uyumlu, şık, nazik ve birbirine çok yakışan zarif bir çift imajı verirsiniz. Sosyal davetlerde dengeli tavrınız ve nezaketiniz hemen dikkat çeker.|You project effortless grace, style, tact and balanced partnership outwardly. People notice how naturally you complement one another in any room.',
 'Çevrenize gizemli, derin, kenetlenmiş ve kendi özel alanını koruyan güçlü bir çift olarak görünürsünüz. Dışarıdan gelen rüzgârların kolay kolay sarsamadığı net bir duruşunuz vardır.|Outsiders sense quiet intensity, deep loyalty and tight privacy around your bond. You project a united front that outside noise cannot easily shake.',
 'Dışarıya neşeli, gezgin, açık fikirli ve ufku geniş bir yol arkadaşı çifti olarak yansırsınız. Hikâyeleriniz ve iyimserliğiniz çevrenizdeki herkese ferahlık verir.|You appear adventurous, open-minded, cheerful and built for shared journeys. Your stories and optimism bring fresh oxygen to everyone you meet.',
 'Çevrenize ciddi, saygın, hedef odaklı ve geleceği sağlam kuran güçlü bir ortaklık olarak görünürsünüz. Birlikte duruşunuz hem iş hem sosyal hayatta güven uyandırır.|People see a dignified, capable, long-range alliance with real staying power. Standing side by side inspires immediate confidence socially and professionally.',
 'Dışarıya özgün, modern, önce harika dost olan ve kalıplara sığmayan özgür bir çift olarak yansırsınız. Samimi ve baskısız tarzınız çevrenize ilham verir.|You look modern, original, genuinely friendly and free from rigid scripts. Your unforced style quietly inspires the people around you.',
 'Çevrenize yumuşak, romantik, ince ruhlu ve birbirine şefkatle bakan huzurlu bir çift olarak görünürsünüz. Yanınızda bulunan insanlar sakinlik ve sıcaklık hisseder.|Outsiders read you as gentle, romantic, empathetic and deeply kind together. People around you feel an immediate sense of warmth and calm.'
];

// 3. Composite internal aspect templates (keyed by unordered pair "p-q" -> [title, soft, hard])
export const compAspectText={
 '0-1':[
  'Kompozit Güneş – Ay|Composite Sun – Moon',
  'İlişkinizin dışarıya gösterdiği yön ile ev içindeki duygusal iklimi birebir örtüşür. Birlikte aldığınız kararlar ikinizin de kalbine siner; bu en sağlam uzun vadeli çift göstergelerinden biridir.|Your couple’s outer direction and private emotional climate move in complete harmony. Decisions feel right in both head and heart—one of the strongest markers of lasting union.',
  'İlişkinizin dış hedefleri ile iç huzur ihtiyacı arasında zaman zaman belirgin bir gerilim doğar. İş ve sosyal tempo ile ev içi dinlenme arasında bilinçli denge kurduğunuzda bu dinamizm sizi büyütür.|Outer couple goals and private emotional needs pull opposite ways at times. Building clear balance between public pace and quiet home rest turns that tension into growth.'
 ],
 '0-3':[
  'Kompozit Güneş – Venüs|Composite Sun – Venus',
  'Ortak kimliğinizin kalbinde sevgi, nezaket, ortak zevk ve sıcak bir beğeni durur. Birlikte vakit geçirmek ve birbirini mutlu etmek ilişkinizin en doğal hâlidir.|Affection, grace, shared taste and genuine fondness sit at the very core of your partnership. Enjoying each other’s company stays effortless across the years.',
  'İlişkinizde sevgi yüksektir ama beklenti ve öncelik farkları zaman zaman küçük sitemler üretir. Açık takdir ve adil paylaşım bu bağı hızla yumuşatır.|Fondness runs high here, yet contrasting priorities stir small disappointments at times. Open praise and fair compromise keep warmth steady.'
 ],
 '0-4':[
  'Kompozit Güneş – Mars|Composite Sun – Mars',
  'Birlikte hareket etme cesaretiniz, fiziksel enerjiniz ve ortak hedeflere yürüme hızınız çok yüksektir. Durağan kalmayan bu canlı ortaklık birlikte büyük işler başarır.|Joint initiative, physical drive and courage to act together run remarkably high. This active partnership thrives when aiming momentum at concrete shared milestones.',
  'Ortak enerjiniz çok güçlüdür ama iki lider aynı anda direksiyona geçtiğinde kıvılcım çabuk büyür. Görevleri adil paylaştığınızda rekabet yerini güçlü bir dayanışmaya bırakır.|Shared vitality runs fierce, yet sparks flare fast when both grab the wheel at once. Dividing responsibilities cleanly turns rivalry into powerhouse teamwork.'
 ],
 '0-6':[
  'Kompozit Güneş – Satürn|Composite Sun – Saturn',
  'İlişkiniz geçici bir heves değil; sağlam sorumluluk, sadakat ve yıllara dayanan ciddi bir omurga taşır. Birlikte kurduğunuz düzen zaman geçtikçe değer kazanır.|This bond carries real staying power, quiet loyalty and durable long-term structure. What you build side by side gains solid strength with every passing year.',
  'Dış koşullar ve sorumluluklar ilişkinizi zaman zaman ciddiyetle sınar. Yalnız görevlere gömülmeden birbirinize şefkat ve oyun alanı bıraktığınızda her eşikten daha sağlam çıkarsınız.|Outer duties and timelines test your patience together at times. Protecting warmth and humour alongside responsibility helps you clear every hurdle stronger.'
 ],
 '1-3':[
  'Kompozit Ay – Venüs|Composite Moon – Venus',
  'Evinizde şefkat, yumuşaklık, sıcak sohbet ve karşılıklı özen kendiliğinden akar. Zor günlerin ardından birbirinizin yanında hızla dinlenir ve iyileşirsiniz.|Tenderness, soft care, warmth and everyday comfort flow effortlessly under one roof. Even after tough weeks, simply being together restores you both fast.',
  'Sevgi güçlüdür ama ilgi ve şefkat ölçüsünde zaman zaman küçük dengesizlikler hissedilir. İhtiyaçları siteme dönüştürmeden açıkça konuşmak ev içi tatlılığı korur.|Affection runs warm, yet appetites for closeness slip slightly out of step at times. Naming emotional needs gently keeps everyday sweetness intact.'
 ],
 '1-6':[
  'Kompozit Ay – Satürn|Composite Moon – Saturn',
  'Duygusal sadakat, koruma ve zor günlerde birbirini yalnız bırakmama kararlılığı çok güçlüdür. Zaman içinde sakin ve sarsılmaz bir aile güveni kurarsınız.|Emotional loyalty, steady care and refusing to bail during hard seasons stand rock-solid. Over time you build calm, unshakable domestic trust.',
  'Duygularınızı rahatça göstermek yerine görev duygusunun arkasına saklandığınızda araya soğukluk girer. Küçük şefkat jestlerini ihmal etmediğinizde bu bağ çok dayanıklı olur.|Hiding tender feelings behind duty lets quiet distance creep in. Keeping simple affection active every week turns this tie remarkably enduring.'
 ],
 '3-4':[
  'Kompozit Venüs – Mars|Composite Venus – Mars',
  'İlişkinizin romantik çekimi ve fiziksel kimyası doğal bir uyum içinde akarak birbirini besler. Şefkatle tutku dengede yürüdüğü için aranızdaki ateş uzun yıllar canlı kalır.|Romantic charm and physical chemistry reinforce each other naturally here. Because tenderness and desire stay balanced, attraction remains vivid over the long haul.',
  'Aranızdaki tutku son derece canlıdır ama sevgi beklentisiyle hareket hızı sık sık çarpışır. Kıvılcımı kavgaya değil yaratıcı heyecanlara yönelttiğinizde çekiminiz hep diri kalır.|Passion runs unmistakably vivid, yet tenderness and impatience collide at times. Steering that heat towards shared fun instead of clashes keeps chemistry electric.'
 ],
 '3-6':[
  'Kompozit Venüs – Satürn|Composite Venus – Saturn',
  'Sadakat, sözünün arkasında durma ve uzun ömürlü bağlılık açısından çok güçlü bir temel vardır. Sevgi yalnız güzel günlerde değil, sorumluluk anlarında da sabit kalır.|Loyalty, kept promises and lasting devotion form a remarkably sturdy foundation. Affection holds steady through real duties just as warmly as on sunny days.',
  'İlişkide değer görme ve takdir ihtiyacı özel özen ister; eleştiri ve mesafe sevgiyi çabuk soğutur. Açık beğeni, dürüst sınırlar ve karşılıklı özen bu sınavı kalıcı bir güvene çevirir.|Mutual appreciation needs active care here because cold critique dims warmth fast. Honest boundaries paired with open admiration turn this test into lasting fidelity.'
 ],
 '3-8':[
  'Kompozit Venüs – Neptün|Composite Venus – Neptune',
  'İlişkinizde ince bir romantizm, sanatsal zevk ve kalpten gelen şefkat çalışır. Birlikte hayal kurmak ve güzelliği paylaşmak bağınızı sürekli yumuşatır.|Refined romance, artistic taste and gentle compassion colour your life together. Sharing dreams and beauty keeps your affection deeply tender.',
  'Romantik ideallerle gündelik gerçeklik arasındaki fark zaman zaman sis yaratır. Para, plan ve beklentilerde tam şeffaflık kurduğunuzda aranızdaki zarafet korunur.|Gaps between romantic ideals and daily facts stir avoidable fog at times. Keeping money, plans and promises crystal clear protects your natural grace.'
 ],
 '3-9':[
  'Kompozit Venüs – Plüton|Composite Venus – Pluto',
  'İlişkinizin çekimi ve bağlılığı yüzeyde kalmaz; ikinizi de dönüştüren derin bir tutku çalışır. Açık güven içinde yaşadığınızda kolay kolay sarsılmayan bir yakınlık doğar.|Attraction and loyalty run deep here, transforming both of you past surface habits. Lived in open honesty, this tie builds rare, unshakable closeness.',
  'Yoğun tutku kıskançlık ya da kontrol yarışına kaydığında aradaki güven hızla gerilir. Korku yerine tam açıklık seçtiğinizde bu derin çekim sizi olağanüstü güçlendirir.|Intense passion strains trust fast whenever jealousy or control sneaks in. Choosing radical candour over fear turns this depth into true strength.'
 ],
 '4-8':[
  'Kompozit Mars – Neptün|Composite Mars – Neptune',
  'Ortak enerjiniz kaba çatışma yerine yaratıcı iş birliği, sanat ve sezgiyle akar. Ortak bir ideal etrafında birleştiğinizde ilham verici işler üretirsiniz.|Your joint energy flows through creative teamwork, artistry and intuition rather than harsh fights. Uniting around a shared vision produces inspiring results.',
  'Kararsızlık, yarı açık niyetler ya da gizlenen kırgınlıklar aranızda güven yorgunluğu yaratır. Her adımı şeffaf konuşup somutlaştırdığınızda gereksiz belirsizlik tamamen dağılır.|Mixed signals, hesitation or unspoken resentment drain trust quickly here. Putting intentions into clear words and concrete steps clears every blur.'
 ],
 '4-9':[
  'Kompozit Mars – Plüton|Composite Mars – Pluto',
  'Birlikte koyduğunuz hedeflerde olağanüstü bir irade, dayanıklılık ve tutku çalışır. Zorlukları birlikte aşma gücünüz ilişkinize büyük bir ağırlık kazandırır.|Remarkable willpower, stamina and shared passion power every goal you choose together. Clearing hard hurdles side by side gives your union real weight.',
  'Tartışmalar güç mücadelesine döndüğünde gerilim hızla yükselir ve kimse geri adım atmak istemez. Sınırları sakin zamanda netleştirip enerjinizi ortak üretime verdiğinizde uyum oturur.|Disagreements escalate fast into power contests where neither yields. Agreeing on fair ground while calm channels that fierce strength cleanly.'
 ],
 '0-5':[
  'Kompozit Güneş – Jüpiter|Composite Sun – Jupiter',
  'İlişkinizde büyüme, şans, seyahat ve birbirinin ufkunu açan cömert bir destek vardır. Birlikteyken hayata daha cesur ve umutlu bakarsınız.|Growth, good fortune, travel and generous mutual encouragement shine through your union. Together you face life with wider vision and bright nerve.',
  'Büyük planlar ve yüksek beklentiler gerçekçi bütçe olmadan yorgunluk çıkarır. Ayaklarınız yere basarken büyük hayaller kurduğunuzda bereketli bir ortaklık yaşarsınız.|Grand plans and stretched promises tire both sides without practical footing. Pairing big vision with realistic steps keeps your bond richly rewarding.'
 ],
 '1-9':[
  'Kompozit Ay – Plüton|Composite Moon – Pluto',
  'Duygusal bağınız sıradan değil; birbirinizin iç dünyasını derinden anlayan güçlü bir kenetlenme vardır. Krizlerden birlikte güçlenerek çıkmak sizin en büyük dayanağınızdır.|Your emotional tie runs remarkably deep, gripping inner truths with steady loyalty. Walking out of tough seasons stronger together is your signature gift.',
  'Bastırılan duygular ve kıskançlık biriktiğinde ev içi atmosfer hızla ağırlaşır. Hislerinizi suçlamadan açıkça paylaştığınızda aradaki gerilim derin bir güvene dönüşür.|Bottled hurt and possessiveness weigh down home life fast. Naming vulnerable feelings without blame turns raw intensity into deep safety.'
 ],
 '1-7':[
  'Kompozit Ay – Uranüs|Composite Moon – Uranus',
  'İlişkinizin duygusal ritmi canlı, özgür, sıradışı ve rutinden uzak bir tazelik taşır. Birbirinizin alanına saygı duyduğunuzda heyecanınız yıllarca sönmez.|Your shared emotional rhythm feels fresh, independent and allergic to dull scripts. Respecting each other’s breathing room keeps excitement alive for years.',
  'Ani plan değişiklikleri ve gelgitli tepkiler ev içi huzuru zaman zaman sarsar. Özgürlükle güveni aynı çatıda buluşturacak sade anlaşmalar ilişkinizi hemen rahatlatır.|Abrupt mood turns and sudden changes unsettle domestic calm at times. Simple agreements balancing freedom with dependability steady you right away.'
 ]
};

// 4. Concrete, non-echoing Bidirectional House Overlay readings (5 core planets × 12 houses).
const planetOverlayRole={
 0:'kişiliği, kararlılığı ve yaşam yönü|personality, confidence and life direction',
 1:'duygusal tepkileri, şefkati ve alışkanlıkları|emotional rhythm, care and daily habits',
 3:'sevgisi, beğenisi ve zarafeti|affection, taste and charm',
 4:'tutkusu, hızı ve cesareti|desire, pace and initiative',
 6:'ciddiyeti, sadakati ve sınır anlayışı|steadiness, loyalty and clear limits'
};
const houseOverlayImpact=[
 'doğrudan dış duruşunu, özgüvenini ve hayata başlangıç cesaretini hareketlendirir; yanında kendini daha görünür hissedersin.|stirs outward confidence, presence and fresh personal nerve directly; you feel more visible side by side.',
 'maddi güvence, ortak konfor ve değer görme hissini besler; birlikte somut birikim ve rahat bir yaşam kurma isteği artar.|strengthens financial grounding, comfort and self-worth; urges to build tangible security grow fast.',
 'günlük sohbeti, merakı ve kısa yolculuk trafiğini canlandırır; konuşarak çözüm bulmak aranızda çok doğal akar.|energises everyday talk, curiosity and short trips; sorting ideas through lively dialogue comes naturally.',
 'aynı çatı altında yuva kurma, aile sıcaklığı ve iç huzur ihtiyacını uyandırır; ev ortamı ilişkinin kalbine dönüşür.|awakens deep comfort, family warmth and urges to build a calm sanctuary under one roof.',
 'romantik flörtü, kahkahayı, oyun alanını ve yaratıcı kıvılcımı ateşler; yan yana kaldıkça neşeniz ve çekiminiz yükselir.|sparks lively romance, playfulness, laughter and creative chemistry whenever you spend time together.',
 'günlük işleri paylaşmayı, hayatı kolaylaştırmayı ve pratik emeği öne çıkarır; sevgi somut yardımlarla hissedilir.|focuses love on practical teamwork, clean daily rhythm and thoughtful everyday support.',
 'doğrudan ciddi eş seçimi, evlilik ve eşit ortaklık eksenine oturur; aranızdaki bağ geçici flört yerine kalıcı söz ister.|lands squarely on the marriage and equal partnership axis, nudging the bond towards lasting commitment.',
 'yoğun tensel çekimi, tam mahremiyeti ve ortak bütçe paylaşımını tetikler; yüzeysel kalmayan derin bir güven bağı doğar.|triggers intense magnetism, private intimacy and deep shared trust far beyond polite surface chat.',
 'birlikte seyahat etme, yeni şehirler görme ve ufkunu genişletme isteğini büyütür; birbirinize yeni bakış açıları kazandırırsınız.|expands travel, broader horizons and learning together, opening fresh perspectives for both sides.',
 'kariyer hedeflerini, toplumsal itibarı ve dışarıda güçlü bir çift duruşunu destekler; başarıyı omuz omuza büyütürsünüz.|lifts career milestones, public respect and a visible joint presence that backs each other’s ambitions.',
 'sarsılmaz dostluk, ortak arkadaş çevreleri ve geleceğe yönelik büyük hayalleri canlandırır; ekip ruhunuz çok güçlü akar.|fuels genuine friendship, shared social circles and forward-looking plans with effortless team spirit.',
 'kelimesiz sezgiyi, mahrem duyguları ve şefkatli anlayışı derinleştirir; açık konuştukça birbirinize gerçek sığınak olursunuz.|deepens quiet intuition, private empathy and gentle healing once feelings stay spoken cleanly.'
];

export function bidirectionalOverlays(a,b,hasTimeA,hasTimeB,nameA,nameB,c){
 const {t,en,name,areas}=c;
 const rank=[7,5,4,8,1,10,11,2,3,9,6,12];
 const build=(src,dst,srcName,dstName)=>{
  const items=[0,1,3,4,6].map(p=>{
   const h=houseAt(src.x[p],dst.c)+1;
   return {p,h,pri:rank.indexOf(h)+(p===3||p===1?-.5:p===0?-.3:0)};
  }).sort((u,v)=>u.pri-v.pri);
  const seenH=new Set(),picked=[];
  for(const it of items){
   if(seenH.has(it.h)&&picked.length>=2)continue;
   seenH.add(it.h);picked.push(it);
   if(picked.length===4)break;
  }
  return picked.map(({p,h})=>({
   p,h,
   title:`${srcName} ${name[p]} → ${dstName} ${t(`${h}. evi`,`H${h}`)}`,
   sub:cap(areas[h-1],en),
   text:t(
    `${srcName} kişisinin ${say(planetOverlayRole[p],false)}, ${dstName} haritasının ${h}. evinde ${say(houseOverlayImpact[h-1],false)}`,
    `${srcName}’s ${say(planetOverlayRole[p],true)} lands in ${dstName}’s house ${h} and ${say(houseOverlayImpact[h-1],true)}`
   )
  }));
 };
 return {
  bInA:hasTimeA?build(b,a,nameB,nameA):[],
  aInB:hasTimeB?build(a,b,nameA,nameB):[]
 };
}

// 5. Relationship Transit Readings (5 outer planets × [soft (0/120), hard (90/180)] for relationship timing).
export const relTransitMeta={
 5:{tag:'Fırsat ve Büyüme|Opportunity & Growth',cls:'tr-good'},
 6:{tag:'Ciddiyet, Söz ve Sınav|Commitment & Test',cls:'tr-sat'},
 7:{tag:'Sürpriz ve Yenilenme|Breakthrough & Shift',cls:'tr-ur'},
 8:{tag:'Romantizm ve Netlik|Romance & Clarity',cls:'tr-nep'},
 9:{tag:'Derin Dönüşüm|Deep Transformation',cls:'tr-plu'}
};

// Target-specific concrete focus added to general outer-planet transits so two hits by the same planet never read identically!
const relTargetFocus={
 0:'Etki doğrudan çift olarak ortak hedeflerinize, dış dünyadaki görünürlüğünüze ve büyük kararlarınıza yansır.|This lands squarely on your shared direction, outer visibility and biggest joint decisions.',
 1:'Etki doğrudan ev içi duygusal iklime, şefkat dengesine ve aynı çatı altındaki huzurunuza dokunur.|This touches your domestic emotional mood, everyday comfort and peace under one roof directly.',
 3:'Etki romantik çekim, sevgi dili, ortak bütçe ve birbirine duyulan beğeni alanında kendini gösterir.|This plays out through romance, affection, shared spending and how warmly you appreciate one another.',
 4:'Etki tutku, fiziksel enerji, karar hızı ve tartışma biçiminizde belirgin bir hareketlilik yaratır.|This stirs desire, physical momentum, pace of action and how you handle heated moments.',
 16:'Etki doğrudan eş eksenine oturarak ilişkinin statüsünü, ortak yaşam kararlarını ve dış imajınızı öne çıkarır.|This hits the partnership axis directly, spotlighting relationship status and joint life steps.',
 19:'Etki evlilik sözü, uzun vadeli bağlılık şartları ve adil ortaklık dengesi üzerinde somut sonuç üretir.|This brings concrete developments around marriage vows, long-term fairness and lasting commitment.'
};

// 5. Relationship Transit Readings (5 outer planets × [soft (0/120), hard (90/180)] — 1 punchy core sentence paired with relTargetFocus).
export const relTransitText={
 5:[
  'Jüpiter geçişi ilişkinize bereket, neşe, ortak yolculuklar ve büyüyen bir güven getirir.|A Jupiter transit brings warmth, shared travel, optimism and expanding trust to your bond.',
  'Jüpiter’in gerilimli açısı beklentileri ve harcamaları hızla yükseltir; ölçüyü koruyup gerçekçi plan kurduğunuzda fırsat kaçmaz.|A stretching Jupiter angle inflates expectations and spending quickly; realistic plans capture real growth cleanly.'
 ],
 6:[
  'Satürn’ün destekleyici geçişi ilişkiye kalıcı ciddiyet, sağlam güven ve uzun ömürlü bir düzen kazandırır.|A steady Saturn transit anchors lasting seriousness, quiet trust and durable structure in your bond.',
  'Satürn’ün sınayan açısı ilişkideki gerçek temeli ve sorumluluk paylaşımını test eder; eksikleri dürüstçe onardığınızda bağ çelikleşir.|A testing Saturn angle examines real trust and fairness plainly; fixing weak spots makes your bond sturdier.'
 ],
 7:[
  'Uranüs’ün canlı geçişi ilişkinize taze heyecan, sürpriz gelişmeler ve eski rutini kıran özgür bir soluk getirir.|A lively Uranus transit injects fresh excitement, welcome surprises and liberating air into tired routines.',
  'Uranüs’ün keskin geçişi sıkışmış kuralları ani bir sarsıntıyla masaya koyar; birbirinize yeni alan açtığınızda ilişki yenilenir.|A sharp Uranus angle shakes up tight rules abruptly; opening fresh breathing room lets your bond upgrade cleanly.'
 ],
 8:[
  'Neptün’ün yumuşak geçişi ilişkinizde romantizmi, şefkati, empatiyi ve ortak hayal gücünü belirgin biçimde güçlendirir.|A flowing Neptune transit deepens romance, tenderness, empathy and shared imagination noticeably.',
  'Neptün’ün sisli açısı belirsiz beklentiler ve yanlış anlamalar üretir; maddi ve duygusal her konuyu şeffaf konuştuğunuzda sis dağılır.|A misty Neptune angle breeds mixed signals and assumptions; keeping practical and emotional terms transparent clears fog fast.'
 ],
 9:[
  'Plüton’un destekleyici geçişi aranızdaki tutkuyu, sadakati ve birlikte güçlenme iradesini zirveye taşır.|A potent Pluto transit raises passion, loyalty and shared resilience to a decisive peak.',
  'Plüton’un sert açısı bastırılmış meseleleri ve kontrol mücadelelerini yüzeye çıkarır; güç yarışını bırakıp tam dürüstlükle yenilendiğinizde bağ sağlamlaşır.|A hard Pluto angle pulls buried resentments and power contests up; choosing radical honesty forges deeper strength.'
 ]
};

// 6. Meeting / Relationship Start Lunar Phase & Retrograde verdicts (optional user input!)
export const meetPhaseText={
 new:'Karşılaşma gününde gökyüzü Yeni Ay fazındaydı; bu bağ eski hesapların devamı değil, sıfırdan açılan taze bir başlangıç enerjisi taşır. İlk günden belirgin bir merak ve birlikte yeni bir hikâye kurma isteği öne çıkar.|The sky stood in a New Moon phase on your meeting date, giving this bond clean fresh-start momentum rather than old baggage. Curiosity and the pull to write a new chapter show right from the start.',
 first:'Karşılaşma gününde gökyüzü İlk Dördün fazındaydı; bu ilişki ilk andan itibaren somut karar, hareket ve karşılıklı çaba isteyen dinamik bir ritimle başlamıştır. Küçük engelleri birlikte aştıkça bağınız hızla güçlenir.|The sky stood in a First Quarter phase on your meeting date, launching the bond with active momentum and clear decision points. Clearing early practical hurdles side by side strengthens trust quickly.',
 full:'Karşılaşma gününde gökyüzü Dolunay fazındaydı; daha ilk görüşte güçlü bir çekim, yüksek görünürlük ve iki farklı dünyayı dengeleme ihtiyacı sahneye çıkmıştır. Birbirinize ayna tutan bu canlı bağ kolay kolay unutulmaz.|The sky stood in a Full Moon phase on your meeting date, lighting up vivid attraction, clarity and a magnetic balancing act right away. Acting as bright mirrors for each other makes this bond hard to forget.',
 last:'Karşılaşma gününde gökyüzü Son Dördün fazındaydı; bu karşılaşma ikinizin de eski kalıplarını geride bırakıp daha olgun bir ilişki anlayışına geçtiği bir dönüm noktasına denk gelmiştir. Olgunluk ve net sınırlar bağınızın en güçlü güvencesidir.|The sky stood in a Last Quarter phase on your meeting date, landing right as both of you outgrew older scripts for a more mature bond. Clear boundaries and honest perspective anchor your path forward.'
};

export const meetRetroText={
 venus:'Karşılaşma gününde Venüs geri hareketteydi; bu durum sevgi beklentilerini, değer duygusunu ve geçmişten taşınan alışkanlıkları yeniden gözden geçirme teması getirir. İlişki aceleyle değil, güveni adım adım test ederek olgunlaştığında kalıcılaşır.|Venus stood retrograde on your meeting date, inviting a thoughtful review of love expectations, self-worth and past patterns. Allowing trust to deepen steadily instead of rushing builds lasting footing.',
 mercury:'Karşılaşma gününde Merkür geri hareketteydi; ilk dönemlerde yanlış anlaşılmalar, plan değişiklikleri ya da yarım kalan konuşmalar öne çıkar. Sözleri ve kararları açıkça teyit ederek yürümek aradaki iletişimi hızla sağlamlaştırır.|Mercury stood retrograde on your meeting date, spotlighting early misreadings, shifting schedules or unfinished conversations. Confirming plans and intentions clearly turns communication into a real asset.'
};

// 7. Special Target-Specific Commitment & Marriage Timing Windows (Jupiter / Saturn × Sun, Venus, Mars, Rising/7th, Juno).
export const commitmentText={
 'jupiter-0':'Jüpiter’in Güneş’e yaptığı bu destekleyici geçiş ilişkinize açık gurur, görünürlük ve geleceğe cesurca adım atma neşesi getirir. Birlikteliği resmîleştirmek, ortak yeni bir düzene geçmek ve büyük planları kutlamak için son derece parlak bir penceredir.|Jupiter activating the Sun brings shared pride, clear visibility and joyful momentum towards a bigger future together. This is a bright window for formalising commitment, upgrading your lifestyle or celebrating major joint plans.',
 'jupiter-3':'Jüpiter’in Venüs’e dokunuşu romantik uyum, karşılıklı beğeni ve nişan–evlilik coşkusu açısından takvimin en tatlı fırsatlarından biridir. Sevgiyi açıkça büyütmek, aynı eve taşınmak ya da güzel bir kutlama yapmak bu dönemde kendiliğinden akar.|Jupiter meeting Venus opens one of the calendar’s sweetest windows for romance, engagement and heartfelt celebration. Moving in together, deepening affection or sharing a joyful milestone flows effortlessly now.',
 'jupiter-4':'Jüpiter’in Mars’ı ateşlemesi uzun süredir konuşulan ortak hedefleri ve ciddi adımları beklemeden harekete geçirir. Taşınma, ortak girişim ya da ilişkiyi yeni bir seviyeye taşıma cesareti bu pencerede hızla somut sonuç üretir.|Jupiter firing up Mars turns long-discussed relationship plans into bold, decisive action right away. Relocating, launching a joint venture or taking the next serious step gains rapid traction in this window.',
 'jupiter-16':'Jüpiter’in Yükselen ve 7. Ev evlilik eksenine teması birebir ortaklık, nişan ve evlilik fırsatlarını doğrudan sahneye taşır. İlişki dış dünyaya daha güçlü, uyumlu ve resmi bir kimlikle yansır.|Jupiter touching the Rising and 7th-house marriage axis brings committed partnership, vows and shared milestones directly onto the stage. Your union steps forward with unmistakable warmth and public clarity.',
 'jupiter-19':'Jüpiter’in evlilik asteroiti Juno ile buluşması kalıcı eş seçimi, söz, nikâh ve uzun vadeli ortaklık bereketi için çok özel bir göstergedir. Birlikte kurmak istediğiniz geleceği neşeyle resmîleştirmek için en elverişli pencerelerden biridir.|Jupiter linking with the marriage asteroid Juno is a classic marker for vows, lasting partnership and shared abundance. This window strongly favours turning long-term devotion into an official new chapter.',
 'saturn-0':'Satürn’ün Güneş’e verdiği bu sağlam destek ilişkiye ciddi bir omurga, karşılıklı saygı ve yıllara dayanan kalıcı bir yön kazandırır. Geçici heveslerin ötesine geçip birlikte sağlam bir gelecek kurma kararları bu pencerede taş gibi oturur.|Saturn steadying the Sun lays a durable spine of respect, maturity and clear long-range direction beneath your union. Choices to build a permanent shared future lock firmly into place during this period.',
 'saturn-3':'Satürn’ün Venüs’ü desteklemesi sevgiyi sadakatle mühürleyen, söz ve evlilik kararlarını uzun ömürlü kılan en sağlam çimento geçişidir. Birlikte kurduğunuz maddi ve duygusal düzen yılların sınavına dayanacak sağlamlığa ulaşır.|Saturn harmonising with Venus acts as classic lasting cement, sealing affection with real loyalty and durable promises. The emotional and practical structure you commit to now holds steady across the years.',
 'saturn-4':'Satürn’ün Mars ile uyumlu açısı ortak iradeyi, sabrı ve zorlu hedefleri omuz omuza başarma gücünü zirveye taşır. Ev kurmak, uzun vadeli yatırım yapmak ya da ciddi sorumluluk paylaşmak için son derece verimli bir dönemdir.|Saturn steadying Mars aligns shared willpower, patience and calm follow-through behind concrete goals. Setting up a home, planning long-range commitments or dividing real duties clicks solidly now.',
 'saturn-16':'Satürn’ün Yükselen ve 7. Ev eksenine uyumlu teması ilişkinin statüsünü netleştiren, ciddi ortaklık ve kalıcı söz getiren güçlü bir eşiktir. Dışarıdan da güven veren, oturaklı ve uzun soluklu bir birliktelik temeli atılır.|Saturn anchoring the Rising and 7th-house axis marks a mature threshold that clarifies partnership status and lasting vows. You build a grounded, dependable alliance built to stand the test of time.',
 'saturn-19':'Satürn’ün Juno ile yaptığı bu sağlam açı evlilik ve uzun vadeli ortaklık sözlerini zaman testine dayanıklı hâle getirir. Karşılıklı haklara ve emeğe dayalı, sarsılmaz bir sadakat sözleşmesi bu pencerede kökleşir.|Saturn reinforcing Juno strengthens marriage vows and long-term partnership agreements against every future test. Mutual loyalty grounded in fairness and real follow-through takes deep root in this window.'
};

// Analyze live sky right now + upcoming 24-month relationship transits + Commitment/Marriage Windows!
export function analyzeRelationshipTransits(rel,a,b,hasTimeA,hasTimeB,nameA,nameB,c){
 if(!rel)return null;
 const {t,en,name,kinds}=c;
 const comp=rel.comp;
 const targetLabel=(who,k)=>{
  const pt=k===19?'Juno':k===16?t('Yükselen / Eş ekseni','Rising / Partner axis'):name[k];
  if(who==='comp')return t(`Kompozit ${pt}`,`Composite ${pt}`);
  return `${who==='a'?nameA:nameB} ${pt}`;
 };

 // A. Live Sky Right Now (tight hits within 3.5 deg for outer planets, 2.5 deg for Venus/Mars)
 const nowHits=[];
 const liveTargets=[
  ...(comp.hasAsc?[0,1,3,4,16]:[0,1,3,4]).filter(k=>comp.x[k]!=null).map(k=>({who:'comp',k,lon:comp.x[k]})),
  ...(comp.juno?[{who:'comp',k:19,lon:comp.juno.lon}]:[]),
  ...(hasTimeA?[0,1,3,4,16]:[0,1,3,4]).map(k=>({who:'a',k,lon:a.x[k]})),
  ...(a.juno?[{who:'a',k:19,lon:a.juno.lon}]:[]),
  ...(hasTimeB?[0,1,3,4,16]:[0,1,3,4]).map(k=>({who:'b',k,lon:b.x[k]})),
  ...(b.juno?[{who:'b',k:19,lon:b.juno.lon}]:[])
 ];
 for(const p of [5,6,7,8,9,3,4,10]){
  const orb=p>=5&&p<=9?3.5:2.5;
  for(const tgt of liveTargets){
   if(tgt.k===19&&p!==5&&p!==6)continue;
   const angs=tgt.k===19?[0,120]:p>=5&&p<=9?[0,90,120,180]:[0,120,180];
   const d=Math.abs(diff(rel.now.x[p],tgt.lon));
   for(const ang of angs){
    const err=Math.abs(d-ang);
    if(err<=orb){
     const pri=(tgt.who==='comp'?3:1.2)+(p>=6&&p<=9?2.5:p===5?2:1.2)-err*.5;
     nowHits.push({p,who:tgt.who,k:tgt.k,ang,err,pri});
     break;
    }
   }
  }
 }
 nowHits.sort((u,v)=>v.pri-u.pri);
 // Check if any outer planet simultaneously activates both partners or Composite + a partner!
 const byPlanet=new Map();
 for(const h of nowHits){if(!byPlanet.has(h.p))byPlanet.set(h.p,new Set());byPlanet.get(h.p).add(h.who)}
 const live=[];
 const seenLive=new Set();
 for(const h of nowHits){
  const key=h.p+'-'+h.who+'-'+h.k;
  if(seenLive.has(key))continue;
  seenLive.add(key);
  const hard=h.ang===90||h.ang===180?1:0;
  const dual=byPlanet.get(h.p).size>=2;
  const meta=relTransitMeta[h.p]||{tag:'Canlı Tetik|Live Trigger',cls:'tr-live'};
  const baseText=relTransitText[h.p]
   ?say(relTransitText[h.p][hard],en)+' '+say(relTargetFocus[h.k]||relTargetFocus[0],en)
   :t(
    `Gökyüzündeki ${name[h.p]} şu an ${targetLabel(h.who,h.k)} noktasına ${kinds[h.ang]} açısıyla değerek bu günlerde ilişkinizdeki duygu ve çekim akışını doğrudan hızlandırır.`,
    `Transiting ${name[h.p]} currently forms a ${kinds[h.ang]} to ${targetLabel(h.who,h.k)}, stirring immediate momentum in feelings and attraction.`
   );
  live.push({
   ...h,dual,
   tag:dual?t('Çifte Eşzamanlı Etki','Dual Shared Trigger'):say(meta.tag,en),
   cls:meta.cls,
   title:`${t('Transit','Transiting')} ${name[h.p]} – ${targetLabel(h.who,h.k)}`,
   sub:`${kinds[h.ang]}${dual?' · '+t('İki haritayı birden tetikliyor','Activating both sides now'):''}`,
   text:baseText
  });
  if(live.length===4)break;
 }

 // B. Upcoming 24-month exact timeline (group retrograde passes within 200 days)
 const toIso=jd=>new Date((jd-2440587.5)*864e5).toISOString().slice(0,10);
 const groups=new Map();
 for(const h of rel.upcoming){
  const key=`${h.p}-${h.who}-${h.k}-${h.ang}`;
  const list=groups.get(key)||[];
  const last=list.at(-1);
  if(last&&h.t-last.at(-1)<=200)last.push(h.t);
  else list.push([h.t]);
  groups.set(key,list);
 }
 const timeline=[],commitPool=[];
 const commitPts=new Set([0,3,4,16,19]);
 for(const [key,spans] of groups){
  const [pStr,who,kStr,angStr]=key.split('-');
  const p=+pStr,k=+kStr,ang=+angStr;
  for(const ts of spans){
   const isJupCommit=p===5&&commitPts.has(k)&&(ang===0||ang===120||ang===180);
   const isSatCommit=p===6&&commitPts.has(k)&&(ang===0||ang===120);
   const commitKind=isJupCommit?'jupiter':isSatCommit?'saturn':null;
   const pri=(who==='comp'?4:1.6)+({9:3.2,7:2.8,6:2.6,8:2.4,5:2.2}[p]||1)+(ang===0?1:ang===180||ang===90?.6:.4)+(k===19?1.1:0)+(commitKind?.8:0);
   const hard=ang===90||ang===180?1:0;
   const months=[...new Set(ts.map(x=>month(toIso(x),en)))].join(' · ');
   const isNow=ts[0]-45<=rel.now.t&&ts.at(-1)+45>=rel.now.t;
   const meta=relTransitMeta[p];
   const commitBadge=commitKind==='jupiter'
    ?t('Ciddi Adım & Evlilik Penceresi (Jüpiter)','Commitment & Marriage Window (Jupiter)')
    :commitKind==='saturn'
    ?t('Kalıcı Söz & Çimento Penceresi (Satürn)','Lasting Vows & Structure Window (Saturn)')
    :'';
   const item={
    t:ts[0],dates:ts,p,who,k,ang,pri,isNow,commitKind,commitBadge,
    when:months,
    tag:commitBadge||say(meta.tag,en),
    cls:commitKind==='jupiter'?'tr-good':commitKind==='saturn'?'tr-sat':meta.cls,
    title:`${t('Transit','Transiting')} ${name[p]} – ${targetLabel(who,k)}`,
    sub:`${kinds[ang]} · ${who==='comp'?t('Ortak Kompozit Harita','Shared Composite Chart'):t('Kişisel İlişki Noktası','Personal Relationship Point')}`,
    text:commitKind?say(commitmentText[commitKind+'-'+k]||commitmentText[commitKind+'-3'],en):say(relTransitText[p][hard],en)+' '+say(relTargetFocus[k]||relTargetFocus[0],en)
   };
   timeline.push(item);
   if(commitKind)commitPool.push(item);
  }
 }
 // Pick top 4 Commitment/Marriage windows first (preferring distinct targets so copy never repeats!),
 // then exclude those exact items AND already-shown live items from the general 24-month timeline so ZERO cards duplicate!
 const commitSeen=new Set(),commitmentWindows=[];
 for(const item of commitPool.sort((u,v)=>v.pri-u.pri)){
  const tKey=`${item.commitKind}-${item.k}`;
  if(commitSeen.has(tKey)&&commitmentWindows.length>=2)continue;
  commitSeen.add(tKey);commitmentWindows.push(item);
  if(commitmentWindows.length===4)break;
 }
 commitmentWindows.sort((u,v)=>u.t-v.t);
 const shownCommit=new Set(commitmentWindows.map(x=>`${x.p}-${x.who}-${x.k}-${x.ang}-${x.when}`));
 const shownLive=new Set(live.map(x=>`${x.p}-${x.who}-${x.k}-${x.ang}`));
 const picked=timeline
  .filter(x=>!shownCommit.has(`${x.p}-${x.who}-${x.k}-${x.ang}-${x.when}`)&&!(x.isNow&&shownLive.has(`${x.p}-${x.who}-${x.k}-${x.ang}`)))
  .sort((u,v)=>v.pri-u.pri).slice(0,8).sort((u,v)=>u.t-v.t);
 return {live,timeline:picked,commitmentWindows};
}

// Analyze optional Meeting / Relationship Start Date sky against A, B & Composite!
export function analyzeMeetingChart(meet,a,b,comp,hasTimeA,hasTimeB,nameA,nameB,meetDateStr,c){
 if(!meet)return null;
 const {t,en,name,zodiac,kinds}=c;
 const sep=wrap(meet.x[1]-meet.x[0]);
 const phaseKey=sep<45||sep>=315?'new':sep<135?'first':sep<225?'full':'last';
 const phaseName={
  new:t('Yeni Ay fazında başlangıç','New Moon opening'),
  first:t('İlk Dördün fazında başlangıç','First Quarter opening'),
  full:t('Dolunay fazında başlangıç','Full Moon opening'),
  last:t('Son Dördün fazında başlangıç','Last Quarter opening')
 }[phaseKey];
 const retros=[];
 if(meet.v[3]<0)retros.push(say(meetRetroText.venus,en));
 if(meet.v[2]<0)retros.push(say(meetRetroText.mercury,en));

 // Find tightest meeting-day hits on Composite, Person A, and Person B
 const targets=[
  ...(comp?.hasAsc?[0,1,3,4,16]:[0,1,3,4]).filter(k=>comp?.x[k]!=null).map(k=>({who:'comp',k,lon:comp.x[k]})),
  ...(hasTimeA?[0,1,3,4,16]:[0,1,3,4]).map(k=>({who:'a',k,lon:a.x[k]})),
  ...(hasTimeB?[0,1,3,4,16]:[0,1,3,4]).map(k=>({who:'b',k,lon:b.x[k]}))
 ];
 const hits=[];
 for(const p of [0,1,3,4,5,6,7,8,9,10]){
  for(const tgt of targets){
   const d=Math.abs(diff(meet.x[p],tgt.lon));
   for(const ang of [0,120,180,90]){
    const err=Math.abs(d-ang);
    if(err<=3.2){
     const pri=(tgt.who==='comp'?2.5:1.5)+(p===3||p===5||p===6||p===10?2:1.2)+(ang===0?1.2:.4)-err*.4;
     hits.push({p,who:tgt.who,k:tgt.k,ang,err,pri});
     break;
    }
   }
  }
 }
 hits.sort((u,v)=>v.pri-u.pri);
 const topHits=[],seen=new Set();
 for(const h of hits){
  const k=h.p+'-'+h.who;
  if(seen.has(k))continue;
  seen.add(k);
  const whoLbl=h.who==='comp'?t('Kompozit','Composite'):h.who==='a'?nameA:nameB;
  const ptLbl=h.k===16?t('Yükselen','Rising'):name[h.k];
  topHits.push(`${name[h.p]} (${zodiac[sign(meet.x[h.p])]}) – ${whoLbl} ${ptLbl} (${kinds[h.ang]})`);
  if(topHits.length===4)break;
 }

 const skyStrip=`${t('Güneş','Sun')} ${zodiac[sign(meet.x[0])]} · ${t('Ay','Moon')} ${zodiac[sign(meet.x[1])]} · ${t('Venüs','Venus')} ${zodiac[sign(meet.x[3])]} · ${t('Mars','Mars')} ${zodiac[sign(meet.x[4])]}`;
 return {
  dateStr:meetDateStr,phaseKey,
  phaseName,
  skyStrip,
  phaseText:say(meetPhaseText[phaseKey],en),
  retroNotes:retros,
  topHits
 };
}

// Export every prose entry for automated evidence.test.js auditing!
const joinBi=(a,b)=>`${a.split('|')[0]} ${b.split('|')[0]}|${a.split('|')[1]} ${b.split('|')[1]}`;
export const allSynastryTransitTexts=()=>[
 ...Object.values(extraPairNotes).flatMap(([,g,h])=>h?[g,h]:[g]),
 ...compMoonSign,
 ...compVenusSign,
 ...compMarsSign,
 ...compAscSign,
 ...Object.values(compAspectText).flatMap(([,g,h])=>h?[g,h]:[g]),
 ...Object.values(relTransitText).flat().map((x,i)=>joinBi(x,Object.values(relTargetFocus)[i%6])),
 ...Object.values(meetPhaseText),
 ...Object.values(meetRetroText),
 ...Object.values(commitmentText)
];
