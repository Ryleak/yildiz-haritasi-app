// Solar Return (rising natal house, Ascendant Lord, Sun/Moon houses & aspects) +
// Secondary Progression (29.5-year life cycle, Progressed Moon house, Sun threshold & stations) +
// Transit × Progress × Life Cycle synthesis engine. Turkish|English.
import {owner,sign} from './evidence.js';
import {wrap} from './engine.js';

const say=(v,e)=>v.split('|')[+e];
const diff=(a,b)=>wrap(a-b+180)-180;
const houseAt=(lon,c)=>1+c.findIndex((z,i)=>wrap(lon-z)<wrap(c[(i+1)%12]-z));

// Extract key Solar Return indicators for one birthday chart relative to the natal chart.
export function solarDetails(b,ch){
 const ascSign=sign(ch.x[16]);
 const ascNatalHouse=houseAt(ch.x[16],b.c);
 const lord=owner(ch.x[16]);
 const lordHouse=ch.h[lord];
 const sunHouse=ch.h[0],moonHouse=ch.h[1],moonSign=sign(ch.x[1]);
 const sep=wrap(ch.x[1]-ch.x[0]);
 const sunMoon=sep<=16||sep>=344?'new':Math.abs(sep-180)<=16?'full':Math.abs(sep-90)<=10||Math.abs(sep-270)<=10?'square':Math.abs(sep-60)<=8||Math.abs(sep-120)<=8||Math.abs(sep-240)<=8||Math.abs(sep-300)<=8?'soft':'';
 // Tightest Solar Return Sun aspect within 5-degree orb (exact events emerge inside 0-5 degrees).
 let sunAspect=null;
 for(const [a,p,ang,err] of ch.aspects){
  if(a!==0||p<2||p>9||err>5)continue;
  sunAspect=[p,ang,err];
  break;
 }
 // Direct link between Solar Return Sun and Ascendant Lord ties their two houses tightly together.
 const lordSunLink=lord===0||lordHouse===sunHouse||ch.aspects.some(([a,p,,err])=>err<=5&&(a===0&&p===lord||a===lord&&p===0));
 return {ascSign,ascNatalHouse,lord,lordHouse,sunHouse,moonHouse,moonSign,sunMoon,sunAspect,lordSunLink};
}

// 1. Natal House rising on the Solar Return Ascendant (1..12) — "Bu yıl hangi evin yükselmiş?"
export const srAscHouseText=[
 'Doğum haritanın birinci evi yükseldiği için bu yılın ana başlığı doğrudan sensin. Kararları başkalarının beklentisine göre değil, kendi isteğine göre verir ve dış görünüşünden yaşam düzenine kadar belirgin bir tazelenme yaparsın. Yeni bir dönemin ilk adımını tek başına atmak sana güçlü bir özgüven kazandırır. Ertelediğin kişisel hedefleri masaya koyduğunda yıl sonunda bambaşka bir duruşla çıkarsın.|Your natal first house rises this year, placing your own direction right at the front. You make decisions around your own aims rather than outside expectations and refresh your style, habits and pace. Stepping forward independently builds unmistakable momentum. Putting long-postponed personal goals first reshapes how you stand by year’s end.',
 'Doğum haritanın ikinci evi yükseldiği için bu yıl kazanç, öz değer ve elindeki kaynakları büyütme meselesi öne çıkar. Emeğinin karşılığını net konuşur, gelirini sağlamlaştıracak somut becerilere ve bütçe düzenine odaklanırsın. Harcamalarını sadeleştirip kalıcı olana yöneldiğinde yıl içinde belirgin bir maddi rahatlama kurarsın. Kendi değerini küçültmeden fiyat ve sınır koymak bütün yılın anahtarıdır.|Your natal second house rises, putting income, self-worth and tangible resources at the top of the year. You state the value of your work plainly and focus on skills and clean budgeting that steady your earnings. Trimming scattered expenses in favour of durable assets creates real relief. Naming clear terms without underselling yourself anchors the year.',
 'Doğum haritanın üçüncü evi yükseldiği için bu yıl iletişim, öğrenme, yazışmalar ve yakın çevre temposu hızlanır. Kısa yolculuklar, yeni bir eğitim, sözleşmeler ya da kardeş ve komşularla yürütülen ortak işler takvimini doldurur. Fikirlerini açıkça anlatmak ve yeni bağlantılar kurmak beklemediğin kapılar açar. Aynı anda fazla konuya dağılmadan seçtiğin iki projeyi tamamladığında somut kazanç alırsın.|Your natal third house rises, accelerating communication, study, contracts and local movement. Short trips, fresh skills, paperwork or joint matters with siblings and neighbours fill your calendar. Speaking plainly and expanding your network opens doors you did not expect. Focusing on two core threads instead of scattering brings real payoff.',
 'Doğum haritanın dördüncü evi yükseldiği için bu yıl ev, aile, taşınma ve iç huzur bütün kararlarının merkezine oturur. Yaşadığın yeri yenilemek, yeni bir eve geçmek ya da aile içi eski bir meseleyi çözüme bağlamak gündeminin ilk sırasındadır. Dışarıdaki koşturmadan çok, sırtını yaslayacağın sağlam bir yuva kurmak sana gerçek güç verir. Temelini sağlamlaştırdığın bu yıl, sonraki yılların sıçrama tahtasına dönüşür.|Your natal fourth house rises, placing home, family, relocation and inner footing at the heart of every choice. Upgrading where you live, moving or settling a longstanding family matter moves straight to the front. Building a calm, solid base matters more now than outer applause. Strengthening your roots turns this year into a launchpad for what comes next.',
 'Doğum haritanın beşinci evi yükseldiği için bu yıl aşk, yaratıcılık, keyif ve kendini özgürce ortaya koyma isteği başroldedir. Gönlünü ısıtan bir ilişki, kendi imzanı taşıyan yaratıcı bir iş ya da çocuklarla ilgili canlı gelişmeler yılın rengini belirler. Görev listesinin arkasında saklanmak yerine sahneye çıkıp zevk aldığın şeyi görünür kılarsın. Cesaretle attığın adımlar yıl boyu hem neşeni hem çekiciliğini yükseltir.|Your natal fifth house rises, putting romance, creative expression, joy and bold visibility front and centre. A lively love story, a signature personal project or bright moments with children colour your months. Rather than hiding behind chores, you step forward and show what you truly enjoy. Bold choices lift both your spirits and your appeal all year.',
 'Doğum haritanın altıncı evi yükseldiği için bu yıl günlük düzen, iş verimi ve çalışma koşulların baştan şekillenir. İş yerinde yeni sorumluluklar alır, çalışma saatlerini ve alışkanlıklarını daha akılcı bir sisteme bağlarsın. Küçük aksaklıkları ertelemeden yerinde çözmek seni yıl boyu büyük yüklerden kurtarır. Emeğini düzenli bir takvime oturttuğunda hem iş kaliten hem günlük huzurun gözle görülür biçimde yükselir.|Your natal sixth house rises, reshaping your daily rhythm, workflow and practical habits from the ground up. New duties arrive at work while you build a smarter schedule and cleaner systems. Fixing minor snags early saves you from heavier trouble down the road. Pairing steady effort with clear daily boundaries boosts both craft and calm.',
 'Doğum haritanın yedinci evi yükseldiği için bu yıl ilişkiler, evlilik, iş ortaklıkları ve imzalanan anlaşmalar merkezdedir. Tek başına yürümekten çok, karşına çıkan güçlü bir eş ya da güvenilir bir ortakla yolunu birleştirirsin. Mevcut bağlarda şartlar açıkça konuşulur; dengeli olanlar resmiyet ve derinlik kazanır, yıpranmış olanlar net bir kararla yenilenir. Karşılıklı adil denge kurduğun iş birlikleri seni çok ileri taşır.|Your natal seventh house rises, putting marriage, committed relationships, business partnerships and formal agreements first. Walking beside a capable equal or trusted partner carries you further than going solo. Existing ties face honest talk: solid bonds deepen or formalise while uneven ones reset cleanly. Fair give-and-take unlocks major progress.',
 'Doğum haritanın sekizinci evi yükseldiği için bu yıl ortak paralar, borç–alacak dengesi ve köklü dönüşüm kararları öne çıkar. Kredi, vergi, miras ya da eşle paylaşılan bütçeyi şeffaf bir düzene sokmak yılın en önemli adımıdır. Artık işine yaramayan eski alışkanlıkları ve yarıda kalmış hesapları kapatıp hafiflersin. Yüzeysel çözümler yerine meselenin köküne indiğinde yıl sonunda çok daha güçlü bir zemine geçersin.|Your natal eighth house rises, focusing the year on shared finances, debts, deeper trust and decisive renewal. Sorting loans, taxes, joint budgets or family assets transparently becomes your key move. Closing outdated habits and unsettled accounts clears heavy weight off your shoulders. Facing root issues directly leaves you standing on far stronger ground.',
 'Doğum haritanın dokuzuncu evi yükseldiği için bu yıl ufuk genişletme, uzak yolculuklar, yüksek eğitim ve yurt dışı bağlantıları hızlanır. Yeni bir şehir, yabancı bir ekip, akademik bir adım ya da yayıncılık gibi geniş ölçekli hedefler kapını çalar. Dar rutinlerin dışına çıkıp farklı bakış açıları tanıdıkça özgüvenin hızla büyür. Büyük resmi görerek attığın adımlar hayatına taze bir yön ve ferahlık getirir.|Your natal ninth house rises, accelerating travel, higher study, international ties and broader horizons. A distant city, global team, academic goal or publishing venture steps into focus. Stepping out of tight routines into unfamiliar perspectives expands your confidence fast. Acting on the wider view brings fresh oxygen and direction.',
 'Doğum haritanın onuncu evi yükseldiği için bu yıl kariyer, statü, görünürlük ve toplumsal sorumluluk en belirgin sahnedir. Yaptığın iş herkesin gözü önüne çıkar; yeni bir unvan, terfi, kendi işini kurma ya da önemli bir projenin liderliği gündeme gelir. Attığın her adım itibarını doğrudan etkilediği için planlı ve sözünün eri davranmak büyük kazanç sağlar. Emeğini saklamadan ortaya koyduğunda kalıcı bir yer edinirsin.|Your natal tenth house rises, placing career, public standing, leadership and major milestones right in the spotlight. Your work becomes unmistakable—bringing promotion, a fresh title, launching your own venture or leading a visible project. Because every step shapes your name, steady follow-through pays off handsomely. Claiming your effort builds durable authority.',
 'Doğum haritanın on birinci evi yükseldiği için bu yıl arkadaş çevresi, ekipler, topluluklar ve geleceğe dönük büyük hedefler öne çıkar. Yeni insanlarla tanışır, ortak bir amaç etrafında güçlü ittifaklar kurar ve uzun süredir bekleyen bir hayalini somut takvime dökersin. Tek başına zorlanacağın kapılar doğru çevrenin desteğiyle hızla açılır. Seni gerçekten besleyen dostlukları seçtiğinde yılın verimi katlanır.|Your natal eleventh house rises, foregrounding friends, teams, communities and long-range goals. Fresh faces enter your orbit, strong alliances form around shared aims and a long-held plan moves onto a real calendar. Doors that felt heavy solo open rapidly through the right network. Investing in true allies multiplies the year’s gains.',
 'Doğum haritanın on ikinci evi yükseldiği için bu yıl geri çekilip toparlanma, eski defterleri kapatma ve perde arkasında hazırlık yapma dönemidir. Gürültülü yarışlardan uzaklaşıp yalnız kaldığın saatlerde yaratıcı işler, derin araştırma ve içsel düzenleme çok verimli akar. Biten bir işin ya da yoran bir alışkanlığın vedasını sakin biçimde yaparsın. Bu dingin hazırlık, bir sonraki doğum gününde başlayacak yeni çıkışın temelini atar.|Your natal twelfth house rises, marking a year of quiet recovery, closing old chapters and preparing behind the scenes. Stepping back from noisy competition makes solo creative work, research and private planning remarkably productive. You part calmly with finished roles or draining habits. This restorative stretch lays clean ground for the fresh launch ahead.'
];

// 2. Solar Return Ascendant Lord (Classical ruler of SR Ascendant: 0..6)
export const srLordText=[
 'Yılın yöneticisi Güneş olduğu için görünürlük, net liderlik ve kendi adını öne çıkarma cesareti bütün yıla yön verir. Arka planda beklemek yerine inisiyatif aldığın ve kararını açıkça ortaya koyduğun yerde kapılar hızla açılır.|With the Sun ruling your Solar Return, visibility, clear leadership and putting your own name forward drive the whole year. Doors swing open wherever you take initiative directly instead of waiting in the wings.',
 'Yılın yöneticisi Ay olduğu için duygusal güven, ev–aile düzeni ve yer değişimi isteği yıl boyunca belirleyici çalışır. Kararlarını yalnız soğuk hesapla değil, nerede huzurlu ve ait hissettiğine bakarak verdiğinde en isabetli yolu seçersin.|With the Moon ruling your Solar Return, emotional safety, family life and urges to move or reshape home steer your choices. Trusting where you genuinely feel at peace alongside practical facts guides your sharpest calls.',
 'Yılın yöneticisi Merkür olduğu için anlaşmalar, öğrenme, yazışmalar, ticaret ve kısa yolculuklar yılın ana motorudur. Fikirlerini yazılı hâle getirmek, yeni bir beceri kazanmak ve doğru insanlarla konuşmak seni hızla öne taşır.|With Mercury ruling your Solar Return, contracts, study, trade, writing and short trips power the year. Putting plans on paper, mastering fresh skills and sharpening conversations move you ahead fast.',
 'Yılın yöneticisi Venüs olduğu için ilişkiler, uzlaşma, estetik zevk ve keyifli kazanç yolları yıl boyunca öne çıkar. Sert mücadele yerine zarif diplomasi, uyumlu iş birlikleri ve değerini bilen çevreler sana en büyük verimi getirir.|With Venus ruling your Solar Return, love, diplomacy, refined taste and harmonious partnerships lead the year. Tactful collaboration and valuing your craft bring far stronger rewards than harsh battles.',
 'Yılın yöneticisi Mars olduğu için hız, cesaret, rekabet ve doğrudan harekete geçme gücü yılın ritmini belirler. Ertelediğin zorlu bir işi tek hamlede başlatırsın; sabırsız çatışmalar yerine enerjini somut hedefe yönelttiğinde büyük mesafe alırsın.|With Mars ruling your Solar Return, speed, courage, competition and decisive action set the pace. You finally launch a tough postponed goal; aiming drive at concrete targets rather than needless clashes wins major ground.',
 'Yılın yöneticisi Jüpiter olduğu için büyüme, genişleme, yeni ufuklar, eğitim ve cesur fırsatlar yılın tonunu taşır. Küçük hedeflerle yetinmeyip ufkunu açtığında ve aşırılığa kaçmadan plan kurduğunda yıl bereketli ilerler.|With Jupiter ruling your Solar Return, expansion, travel, learning and generous opportunities colour your months. Thinking wider while keeping spending and promises realistic brings rich, lasting growth.',
 'Yılın yöneticisi Satürn olduğu için disiplin, kalıcı sorumluluk, sabırlı inşa ve net sınırlar yılın temel omurgasıdır. Hızlı ama geçici hevesler yerine yıllarca ayakta kalacak sağlam bir yapı kurduğunda emeğinin karşılığını fazlasıyla alırsın.|With Saturn ruling your Solar Return, discipline, durable responsibility, patient craft and firm boundaries anchor the year. Choosing lasting structure over quick shortcuts earns solid, long-term rewards.'
];

// 3. Solar Return Sun–Moon relationship (K0264 notes: New Moon launch, Full Moon culmination, Square tension, Soft flow)
export const srSunMoonText={
 new:'Güneş dönüşü haritanda Güneş ile Ay yan yana durduğu için bu yıl yeni bir döngünün temiz başlangıcıdır. Aklındaki hedef ile içindeki istek aynı noktada birleşir ve beklemeden ilk adımı atarsın. Bu yıl ektiğin tohumlar önündeki birkaç yılın ana yönünü belirler.|Your Solar Return opens on a New Moon, marking a crisp personal fresh start. Mind and heart align on the exact same goal so you step forward without inner drag. Seeds planted this year set the trajectory for the next several years.',
 full:'Güneş dönüşü haritanda Güneş ile Ay tam karşı karşıya durduğu için bu yıl sonuç alma, yüzleşme ve iki alan arasında denge kurma dönemidir. Bir yanın dışarıdaki hedefe koşarken diğer yanın iç huzurunu ve yakın bağlarını korumak ister. İkisinden birini feda etmeden adil bir denge kurduğunda uzun süredir verdiğin emeğin karşılığını net biçimde görürsün.|Your Solar Return falls on a Full Moon, bringing culmination, clarity and a clear balancing test between two life areas. One side pulls towards outer aims while the other guards private needs and close ties. Balancing both cleanly delivers visible harvest from years of effort.',
 square:'Güneş dönüşü haritanda Güneş ile Ay dik açıda durduğu için bu yıl kararlı bir yön değişikliği ve harekete geçme gerilimi taşır. Alıştığın konfor ile gitmek istediğin yeni hedef birbiriyle çakışır ve seni ertelediğin seçimi yapmaya iter. Rahatsız eden bu kıvılcımı oyalanmadan somut bir karara çevirdiğinde yılın en büyük sıçramasını yaparsın.|Your Solar Return forms a Sun–Moon square, sparking decisive tension that pushes you off the fence. Familiar comfort collides with a sharper goal, forcing a clear choice you kept delaying. Turning that friction into concrete action triggers your biggest leap of the year.',
 soft:'Güneş dönüşü haritanda Güneş ile Ay uyumlu açıda buluştuğu için dışarıdaki adımlarınla iç dünyan birbirini yormadan destekler. Önemli kararları zorlanmadan verir, çevrendeki insanlarla iş birliğini kolayca kurarsın. Bu akıcı zemini rehavete bırakmadan somut bir hedefe bağladığında yıl çok verimli geçer.|Your Solar Return places the Sun and Moon in easy harmony, letting outer decisions and inner feelings reinforce each other smoothly. Cooperation flows with little resistance around key plans. Coupling this ease with an ambitious goal makes the year remarkably fruitful.'
};

// 4. Solar Return Sun tight aspect (0-5 deg orb, planets 2..9) -> [soft (0/60/120), hard (90/180)]
export const srSunAspectText={
 2:[
  'Güneş dönüşünde Güneş ile Merkür yakın bağ kurduğu için bu yıl imzalar, eğitim, sunum ve kritik görüşmeler hızlı sonuç verir. Aklındaki planı yazıya ve sözleşmeye dökmek sana net avantaj sağlar.|With the Solar Return Sun linked closely to Mercury, contracts, study, talks and pitches click rapidly. Putting ideas into writing and clear agreements gives you an unmistakable edge.',
  'Güneş dönüşünde Güneş ile Merkür sert açıda durduğu için sözleşmeleri, tarihleri ve yanlış anlaşılmaları iki kez kontrol etmek gerekir. Acele verilen sözler yerine yazılı ve net iletişim yıl boyu işini kolaylaştırır.|With the Solar Return Sun pressed by Mercury, double-checking contracts, schedules and wording prevents needless snags. Clear written terms beat rushed assumptions all year.'
 ],
 3:[
  'Güneş dönüşünde Güneş ile Venüs uyumlu bağ kurduğu için aşk, ortaklık, sanat ve gelir akışında tatlı bir rahatlama yaşanır. Çevrenden sıcak destek görür ve emeğini zarafetle parlatırsın.|With the Solar Return Sun joined warmly with Venus, love, partnership, aesthetics and income flow more smoothly. Genuine goodwill surrounds you and lifts your work effortlessly.',
  'Güneş dönüşünde Güneş ile Venüs gerilimli açıda durduğu için ilişkilerde beklenti farkı ve bütçede keyif harcamaları dikkat ister. Değerini ve harcama sınırını açık tuttuğunda uyum hızla yerine oturur.|With the Solar Return Sun challenged by Venus, mismatched relationship expectations and impulse spending ask for clear limits. Holding your worth and budget steady restores ease fast.'
 ],
 4:[
  'Güneş dönüşünde Güneş ile Mars destekleyici açıda durduğu için cesaretin, iş bitirme hızın ve rekabet gücün yıl boyu çok yüksektir. Uzun süredir beklettiğin girişimi kararlı adımlarla hayata geçirirsin.|With the Solar Return Sun backed by Mars, nerve, stamina and execution speed surge all year. You move decisively on a bold venture that waited long enough.',
  'Güneş dönüşünde Güneş ile Mars keskin açıda durduğu için sabırsızlık, sert tartışmalar ve aceleci çıkışlar yılın en belirgin sınavıdır. Hızını kavgaya değil planlı üretime ve spora akıttığında büyük güç kazanırsın.|With the Solar Return Sun squared or opposed by Mars, impatience and sharp clashes test your cool. Channelling that fire into structured projects and exercise turns heat into real strength.'
 ],
 5:[
  'Güneş dönüşünde Güneş ile Jüpiter güçlü bir uyum kurduğu için yeni fırsatlar, büyüme, yolculuk ve takdir yıl boyunca kapını çalar. Cesaretle öne çıkıp büyük adımı attığında karşılığını fazlasıyla alırsın.|With the Solar Return Sun supported by Jupiter, fresh opportunities, travel, growth and recognition arrive readily. Stepping forward boldly pays off generously across the year.',
  'Güneş dönüşünde Güneş ile Jüpiter gerilimli açıda durduğu için aynı anda fazla yük almak ve bütçeyi aşmak seni zorlar. Sözlerini ve masraflarını gerçekçi sınırda tuttuğunda büyüme fırsatını kaçırmazsın.|With the Solar Return Sun stretched by Jupiter, overcommitting and overspending can thin your focus. Keeping promises and budgets realistic lets you capture real growth cleanly.'
 ],
 6:[
  'Güneş dönüşünde Güneş ile Satürn uyumlu bağ kurduğu için sabırlı emeğin kalıcı itibar, sağlam görev ve uzun vadeli güvene dönüşür. Planlı ilerleyişin çevrendeki karar vericilerden net saygı toplar.|With the Solar Return Sun steadied by Saturn, patient effort crystallises into lasting authority, sound structure and genuine trust. Methodical execution earns deep respect from key people.',
  'Güneş dönüşünde Güneş ile Satürn sert açıda durduğu için gecikmeler, artan sorumluluklar ve yüksek beklentiler sabrını sınar. Kestirme aramadan eksikleri tek tek kapattığında yıl sonunda sarsılmaz bir temel kurarsın.|With the Solar Return Sun tested by Saturn, heavier duties and slower timelines demand steady patience. Fixing weak links cleanly without shortcuts leaves you standing on rock-solid footing.'
 ],
 7:[
  'Güneş dönüşünde Güneş ile Uranüs uyumlu açıda durduğu için yenilikçi fikirler, özgürleşen koşullar ve taze açılımlar seni canlandırır. Alışılmış kalıbı bırakıp modern çözümlere geçmek yılını hızla ileri taşır.|With the Solar Return Sun sparked by Uranus, inventive breakthroughs, freer routines and welcome surprises energise you. Upgrading stale habits for fresh methods accelerates everything.',
  'Güneş dönüşünde Güneş ile Uranüs sert açıda durduğu için beklenmedik plan değişiklikleri ve ani yön kırılmaları rutini sarsar. Eski düzene inatla tutunmak yerine esnek kaldığında yeni özgürlük kapısı açılır.|With the Solar Return Sun jolted by Uranus, sudden schedule shifts and unexpected pivots shake up fixed routines. Staying adaptable instead of fighting change opens a freer lane.'
 ],
 8:[
  'Güneş dönüşünde Güneş ile Neptün uyumlu bağ kurduğu için sezgin, yaratıcı hayal gücün ve sanatsal inceliğin belirgin biçimde güçlenir. Kalbine sinen anlamlı bir uğraş yıl boyu sana ilham ve huzur verir.|With the Solar Return Sun flowing with Neptune, intuition, creative imagination and quiet grace run high. Pouring heart into meaningful craft brings deep inspiration and calm.',
  'Güneş dönüşünde Güneş ile Neptün gerilimli açıda durduğu için belirsiz vaatler ve fazla iyimser varsayımlar hayal kırıklığı doğurur. Her anlaşmayı yazılı tutup gerçek veriye baktığında sis hızla dağılır.|With the Solar Return Sun clouded by Neptune, vague promises and wishful assumptions blur judgement. Verifying facts and putting agreements in writing clears the fog fast.'
 ],
 9:[
  'Güneş dönüşünde Güneş ile Plüton uyumlu bağ kurduğu için iraden, odaklanma gücün ve krizden kârlı çıkma becerin zirveye çıkar. Hayatında kalıcı ağırlığı olan stratejik bir yenilenme gerçekleştirirsin.|With the Solar Return Sun backed by Pluto, willpower, razor focus and strategic renewal peak. You carry out a deep upgrade that adds lasting weight to your path.',
  'Güneş dönüşünde Güneş ile Plüton sert açıda durduğu için kontrol mücadeleleri ve bitmiş bir düzeni zorla tutma çabası yorucu olur. Gücünü başkasıyla didişmeye değil kendi hayatını yenilemeye harcadığında ferahlarsın.|With the Solar Return Sun locked with Pluto, power struggles and clinging to outdated structures drain stamina. Directing intensity towards self-renewal rather than control contests frees you fast.'
 ]
};

// 5. 29.5-Year Progressed Lunation Life Cycle (8 distinct stages, 0..7)
export const progPhaseMeta=[
 {name:'Yeni Ay Fazı · Tohum|New Phase · Seeding',short:'Yeni 30 yıllık döngü başlar|New 30-year cycle begins'},
 {name:'Hilal Fazı · İlk Çaba|Crescent Phase · Emerging',short:'İlk engelleri aşıp kök salma|Clearing early resistance'},
 {name:'İlk Dördün · Karar ve İnşa|First Quarter · Building',short:'Net karar ve somut kurulum|Crisp action and building'},
 {name:'Büyüyen Faz · Olgunlaşma|Gibbous Phase · Refining',short:'Ustalık ve ince ayar dönemi|Mastery and refinement'},
 {name:'Dolunay Fazı · Görünür Hasat|Full Phase · Harvest',short:'Yılların emeği görünür olur|Years of effort show clearly'},
 {name:'Küçülen Faz · Paylaşım|Disseminating · Sharing',short:'Deneyimi aktarma ve büyütme|Teaching and sharing value'},
 {name:'Son Dördün · Ayıklama|Last Quarter · Realigning',short:'Eski kalıpları bırakıp yenilenme|Trimming old forms cleanly'},
 {name:'Balsamik Faz · Kapanış|Balsamic Phase · Closing',short:'Defter kapama ve yeni hazırlık|Closing chapters for renewal'}
];

export const progPhaseText=[
 'Yirmi dokuz buçuk yıllık ilerletilmiş yaşam döngünün tam başındasın; eski dönemin kalıpları geride kalır ve yepyeni bir sayfa açılır. Önündeki her ayrıntı henüz netleşmemiş olsa da içindeki taze merak seni yeni bir kimliğe ve yeni hedeflere çeker. Küçük ama cesur denemeler yaptığın bu evrede attığın tohumlar uzun yıllar boyunca büyüyecek ana yolu çizer.|You stand at the opening of a fresh twenty-nine-and-a-half-year progressed life cycle, leaving older scripts behind for a clean new page. Even before every detail comes clear, fresh curiosity pulls you towards a renewed identity and bold aims. Early experiments planted in this stretch shape the road you will walk for decades.',
 'İlerletilmiş yaşam döngünde hilal aşamasındasın; başlattığın yeni yön artık eski alışkanlıkların direnciyle karşılaşır ve senden kararlı çaba ister. Geri dönmek yerine seçtiğin yolda ısrar ettiğinde ilk somut becerileri ve sağlam bağlantıları bu dönemde kazanırsın. Sabırla kök saldığın her adım, ilerideki büyük yükselişin gerçek yakıtına dönüşür.|You are moving through the Crescent stage of your progressed life cycle, where your new direction meets early resistance from older habits and asks for steady grit. Pressing forward instead of retreating builds core skills and reliable allies right now. Every patient root laid here fuels the bigger climb ahead.',
 'İlerletilmiş yaşam döngünde ilk dördün evresindesin; artık fikir aşaması biter, somut karar alma ve yapıyı kurma zamanı başlar. Önüne çıkan pratik engeller seni yıldırmak için değil, işini ve ilişkini sağlam zemine oturtman için hızlandırıcı görevi görür. Net tercihler yapıp sorumluluk aldığında hayatında gözle görülür bir sıçrama yaratırsın.|You have reached the First Quarter of your progressed life cycle, where planning turns into decisive building and concrete choices. Practical hurdles serve not to block you but to sharpen your structure in work and relationships. Owning clear commitments right now creates unmistakable forward momentum.',
 'İlerletilmiş yaşam döngünde büyüyen evredesin; kurduğun düzeni derinleştirme, eksikleri ayıklama ve işinde gerçek ustalık kazanma zamanıdır. Büyük zirveye yaklaşırken ayrıntılara özen göstermek ve kaliteyi yükseltmek sonuçları kat kat büyütür. Sabırla incelttiğin emeğin, yaklaşan hasat döneminin en sağlam garantisi olur.|You sit in the Gibbous stage of your progressed life cycle—a stretch dedicated to refining your craft, tightening loose ends and building true mastery. Elevating quality right before the peak multiplies what comes back to you. Patient polish now secures the richest harvest ahead.',
 'İlerletilmiş yaşam döngünde dolunay evresindesin; son on dört yılda verdiğin emeğin, kurduğun bağların ve aldığın kararların sonucu artık herkesin gözü önüne çıkar. Neyin gerçekten işlediğini ve neyin ömrünü tamamladığını tam berraklıkla görürsün. Başarıyı gururla sahiplenip dengesiz yükleri geride bıraktığında hayatında güçlü bir olgunluk kapısı açılır.|You stand at the Full stage of your progressed life cycle, where the last fourteen years of effort, choices and relationships step into clear public light. You see with sharp clarity what genuinely thrives and what has run its course. Claiming your achievements while releasing uneven weight opens a mature new chapter.',
 'İlerletilmiş yaşam döngünde paylaşım evresindesin; bugüne kadar biriktirdiğin deneyimi başkalarına aktarmak, öğretmek ve daha geniş çevrelere ulaşmak sana büyük anlam verir. Tek başına yarışmaktan çok, bildiğini paylaşan ve insanları bir araya getiren bir role yerleşirsin. Emeğin yalnız kendi hayatını değil çevrendekilerin yolunu da aydınlatır.|You move through the Disseminating stage of your progressed life cycle, where sharing earned wisdom, mentoring and reaching wider circles bring deep satisfaction. Moving beyond solo striving, you step into a role that connects and guides others. Your experience now lifts the people around you as much as yourself.',
 'İlerletilmiş yaşam döngünde son dördün evresindesin; uzun yıllardır taşıdığın yöntemleri, görevleri ve bakış açılarını dürüstçe gözden geçirip gereksiz olanları ayıklarsın. Dışarıdaki kalıplardan çok kendi iç pusulana göre yeni bir yön belirlersin. Eski kabuğu cesaretle soyduğunda omuzlarındaki gereksiz ağırlık hızla hafifler.|You stand in the Last Quarter of your progressed life cycle, reviewing long-held methods, duties and loyalties honestly to clear out what no longer fits. Internal clarity outweighs outside expectations as you reorient your compass. Shedding outdated shells lifts heavy drag off your shoulders fast.',
 'İlerletilmiş yaşam döngünde balsamik kapanış evresindesin; yaklaşık otuz yıllık büyük bir bölüm sessizce tamamlanır ve yeni döngü için yer açılır. Zorla yeni işler açmaktan çok yarım kalan hesapları kapatmak, dinlenmek ve sezgine kulak vermek bu dönemin en verimli adımıdır. Gereksiz yükleri geride bıraktığında yaklaşan yeni başlangıca berrak bir zihinle girersin.|You move through the Balsamic closing stage of your progressed life cycle, bringing a nearly thirty-year chapter to calm completion while clearing space for renewal. Rather than forcing premature launches, closing loose ends, resting and listening closely to intuition pay off most. Leaving old baggage behind lets you enter the coming new cycle light and clear.'
];

// 6. Secondary Progressed Moon through Natal Houses (1..12) — ~2.5-year inner pull (K0263 notes!)
export const progMoonHouseText=[
 'İlerletilmiş Ay doğum haritanın birinci evinden geçtiği için iki buçuk yıllık bu dönemde bütün odak kendi kimliğine, bedenine ve yeni başlangıçlarına çevrilir. Başkalarını idare etmekten yorulur, kendi çizgini ve önceliğini açıkça öne koyarsın. Dış görünüşünden günlük ritmine kadar kendini yenilediğin canlı bir tazelenme içindesin.|With your Progressed Moon travelling through your natal first house, this two-and-a-half-year window puts personal identity, vitality and fresh starts front and centre. Tired of accommodating everyone else, you claim your own lane plainly. Refreshing your style, habits and priorities revives your whole outlook.',
 'İlerletilmiş Ay ikinci evinden geçtiği için bu dönemde iç huzurun doğrudan maddi güvene, emeğinin karşılığına ve somut istikrara bağlanır. Gelirini artırmak, birikim düzeni kurmak ve sahip olduklarını korumak için sakin ama kararlı adımlar atarsın. Öz değerini yükselttiğin bu süreçte elinde kalıcı sonuç görmek seni derinden rahatlatır.|With your Progressed Moon crossing your natal second house, emotional ease ties straight to financial footing, fair pay and tangible steadiness. You take calm, persistent steps to build savings, refine skills and protect what you earn. Watching concrete security grow brings genuine inner peace.',
 'İlerletilmiş Ay üçüncü evinden geçtiği için merakın, öğrenme iştahın ve iletişim trafiğin belirgin biçimde artar. Yeni bir dil, eğitim, yazı projesi, yakın çevre bağları ya da sık kısa yolculuklar zihnini canlı tutar. Konuşarak ve yazarak düğümleri çözdüğün, yeni bağlantılarla ufkunu açtığın hareketli bir dönemdesin.|With your Progressed Moon moving through your natal third house, curiosity, learning and daily communication pick up brisk speed. Fresh courses, writing, sibling or neighbour ties and short trips keep your mind buzzing. Clarifying thoughts in conversation and building smart links opens lively options.',
 'İlerletilmiş Ay dördüncü evinden geçtiği için kalbin eve, aileye, köklerine ve sakin bir sığınak kurmaya yönelir. Taşınma, evi güzelleştirme, aile bağlarını onarma ya da duygusal temellerini güçlendirme ihtiyacı her şeyin önüne geçer. Dışarıdaki alkıştan çok kapını kapattığında hissettiğin huzur bu iki buçuk yılın gerçek ölçüsüdür.|With your Progressed Moon resting in your natal fourth house, your heart turns towards home, family, roots and genuine shelter. Moving, upgrading your living space or tending close family ties takes clear priority. Quiet peace behind your own front door matters far more now than noisy outside applause.',
 'İlerletilmiş Ay beşinci evinden geçtiği için içinde neşe, romantizm, oyun ve yaratıcı üretim isteği güçlü biçimde uyanır. Aşk hayatın canlanır, yeteneğini görünür kılacak bir uğraşa ya da çocuklarla paylaşılan sıcak anlara yönelirsin. Hayatı yalnız görev listesi gibi yaşamayı bırakıp kalbini ısıtan şeylere yer açtıkça parlıyorsun.|With your Progressed Moon lighting up your natal fifth house, romance, playfulness, warmth and creative expression rise strongly. Love feels more vivid while hobbies, artistic output or joyful moments with children draw your focus. Making real room for delight instead of pure chores makes you shine.',
 'İlerletilmiş Ay altıncı evinden geçtiği için günlük çalışma düzenin, verimliliğin ve kendine gösterdiğin özen ana gündemine yerleşir. Dağınık alışkanlıkları toparlar, iş yöntemini geliştirir ve yaşam kaliteni yükselten pratik bir rutin kurarsın. Küçük ama düzenli adımlarla hayatını sadeleştirdiğinde hem işin hem zihnin hafifler.|With your Progressed Moon traversing your natal sixth house, everyday craft, workflow efficiency and daily self-care take the lead. You tidy scattered routines, upgrade practical tools and build healthier habits that actually stick. Consistent small improvements leave both your work and mind noticeably lighter.',
 'İlerletilmiş Ay yedinci evinden geçtiği için bütün dikkatin birebir ilişkilere, eş seçimine, evliliğe ve adil ortaklıklara çevrilir. Hayatı tek başına sırtlamak yerine güvenilir bir eşle ya da iş ortağıyla paylaşma ihtiyacı belirginleşir. Açık diyalog ve karşılıklı saygı üzerine kurduğun bağlar bu dönemde kalıcı bir zemine oturur.|With your Progressed Moon crossing your natal seventh house, committed love, marriage and one-to-one alliances stand right at the core. Sharing the road with a dependable equal feels far more vital than going solo. Honest dialogue and fair agreements anchor lasting partnerships now.',
 'İlerletilmiş Ay sekizinci evinden geçtiği için yüzeysel gündemler seni tatmin etmez; derin güven, ortak bütçe ve köklü iç dönüşüm öne çıkar. Borç–alacak, yatırım planı ya da duygusal mahremiyet konularında netlik kurmak seni özgürleştirir. Eski korkularla dürüstçe yüzleştiğinde bu dönemden çok daha dayanıklı ve keskin bir sezgiyle çıkarsın.|With your Progressed Moon passing through your natal eighth house, shallow distractions lose appeal as deep trust, shared resources and true renewal step forward. Bringing full transparency to joint finances and intimate boundaries frees up huge energy. Meeting old fears honestly leaves you far stronger and sharper.',
 'İlerletilmiş Ay dokuzuncu evinden geçtiği için uzak şehirler, yeni kültürler, yüksek öğrenim ve geniş vizyon güçlü biçimde seni çağırır. Alıştığın dar çevrenin ötesine bakmak, eğitim almak, yayımlamak ya da uluslararası işlere açılmak ruhunu besler. Bakış açın genişledikçe yıllardır çözülmez sandığın meselelere yepyeni yollar bulursun.|With your Progressed Moon travelling through your natal ninth house, distant places, higher study, fresh cultures and big horizons beckon strongly. Expanding past familiar limits through travel, education, publishing or global work refreshes your spirit. A wider lens reveals answers to problems that once looked stuck.',
 'İlerletilmiş Ay onuncu evinden geçtiği için mesleki hedefler, toplumsal görünürlük ve uzun vadeli itibar ana odağına yerleşir. İşinde söz sahibi olmak, emeğinin karşılığını görünür kılmak ve kariyer yönünü netleştirmek için kararlı adımlar atarsın. Sorumluluk almaktan çekinmediğin bu iki buçuk yıl, adını kalıcı biçimde öne çıkarır.|With your Progressed Moon crossing your natal tenth house, career ambition, public visibility and lasting standing rise to the top. You step forward to claim responsibility, clarify professional direction and make your work seen. Steady dedication across these two and a half years builds unmistakable reputation.',
 'İlerletilmiş Ay on birinci evinden geçtiği için dostluklar, ekipler, topluluklar ve geleceğe dair büyük hayaller kalbini doldurur. Aynı vizyonu paylaştığın insanlarla bir araya gelir, tek başına açamayacağın kapıları ortak çabayla aralarsın. Yeni çevreler ve taze idealler sana sonraki yıllar için güçlü bir ilham kaynağı olur.|With your Progressed Moon moving through your natal eleventh house, friendships, teams, communities and forward-looking dreams move front and centre. Joining forces with like-minded allies opens doors solo effort could not budge. Fresh circles and shared ideals spark lasting momentum for the years ahead.',
 'İlerletilmiş Ay on ikinci evinden geçtiği için iki buçuk yıllık sessiz bir içe dönüş, dinlenme ve eski yüklerden arınma evresi başlar. Kalabalıktan biraz uzaklaşıp tek başına düşündüğünde, yazıp ürettiğinde ya da uzun süredir yoran bir bağı kapattığında büyük ferahlık bulursun. Bu dingin bekleme boşa gitmez; yaklaşan yeni birinci ev çıkışının bütün gücünü burada toplarsın.|With your Progressed Moon gliding through your natal twelfth house, a quiet two-and-a-half-year stretch of rest, reflection and clearing old weight unfolds. Stepping away from noise for private craft, deeper perspective and calm closure restores your spirit deeply. This quiet pause gathers full strength for the fresh first-house launch right ahead.'
];

// 7. Progressed Mercury/Venus/Mars direction shifts (K0256 notes!)
export const progShiftText={
 '2-1':'İlerletilmiş haritanda Merkür bu yıl geri hareketten ileriye dönüyor; yıllardır zihninde bekleyen projeler, eğitim adımları ve ifade düğümleri belirgin biçimde açılır. Sözünü ve fikrini dışarıya çok daha akıcı, net ve anlaşılır biçimde aktarmaya başlarsın.|Progressed Mercury turns direct this year, clearing longstanding knots around study, writing, agreements and plain expression. Ideas that stayed bottled inside now flow outward with crisp clarity.',
 '2--1':'İlerletilmiş haritanda Merkür bu yıl ileri hareketten geriye dönüyor; hızlı kararlar yerine derin araştırma, yeniden yazma ve içsel muhasebe öne çıkar. Konuşmadan önce tartmak ve eski bilgileri yeniden düzenlemek sana çok keskin bir bakış kazandırır.|Progressed Mercury turns retrograde this year, shifting focus from quick talk towards deep research, editing and thoughtful review. Pausing before major commitments sharpens your judgement.',
 '3-1':'İlerletilmiş haritanda Venüs bu yıl geri hareketten ileriye dönüyor; aşkta, öz değerde ve maddi bereket akışında uzun süredir içe kapalı kalan kapılar açılır. Hem yakın ilişkilerde hem yaratıcı zevklerinde çok daha rahat, açık ve karşılıklı bir döneme girersin.|Progressed Venus turns direct this year, opening doors in love, self-worth and material flow that stayed guarded for years. Relationships and creative gifts step into warmer, freer reciprocity.',
 '3--1':'İlerletilmiş haritanda Venüs bu yıl ileri hareketten geriye dönüyor; ilişkilerden ve harcamalardan gerçekten ne beklediğini derinden sorguladığın bir dönem başlar. Yüzeysel beğeniler yerine kalbine gerçekten değen insanlara ve kalıcı değerlere yönelirsin.|Progressed Venus turns retrograde this year, prompting an honest reassessment of what truly matters in love and personal finances. Passing attractions fade as genuine worth takes centre stage.',
 '4-1':'İlerletilmiş haritanda Mars bu yıl geri hareketten ileriye dönüyor; uzun süredir içinde tuttuğun cesaret ve kararlılık artık dışarıda somut adımlara dönüşür. Çekindiğin girişimlerde, ilişkilerde ve hedeflerde kendi gücünü doğrudan ortaya koymaya başlarsın.|Progressed Mars turns direct this year, releasing long-held courage and initiative into unmistakable outward action. Hesitation clears as you step boldly into goals and relationships.',
 '4--1':'İlerletilmiş haritanda Mars bu yıl ileri hareketten geriye dönüyor; aceleci hamleler yerine strateji kurmak, sabırlı plan yapmak ve gücünü doğru hedefe saklamak öne çıkar. Öfkeni ve enerjini bilinçle yönettiğinde uzun vadeli çok daha sağlam sonuçlar alırsın.|Progressed Mars turns retrograde this year, trading rushed leaps for quiet strategy, endurance and smarter timing. Directing drive with deliberate patience delivers far sturdier results.'
};

const cap=(s,e)=>s?s[0].toLocaleUpperCase(e?'en':'tr')+s.slice(1):'';
const ord=['birinci|first','ikinci|second','üçüncü|third','dördüncü|fourth','beşinci|fifth','altıncı|sixth','yedinci|seventh','sekizinci|eighth','dokuzuncu|ninth','onuncu|tenth','on birinci|eleventh','on ikinci|twelfth'];
const hOrd=(h,e)=>say(ord[h-1],e);

// Personalised Solar Return essays weaving exact sign, rising natal house, Year Lord house & Sun/Moon houses.
export function buildSrAscReading(sr,c){
 const {t,en,areas,zodiac,name}=c;
 const base=say(srAscHouseText[sr.ascNatalHouse-1],en).split(/(?<=[.?!])\s+/);
 const s1=t(
  `Bu yıl Güneş dönüşünde ${zodiac[sr.ascSign]} yükselirken doğum haritanın ${hOrd(sr.ascNatalHouse,false)} evi (${areas[sr.ascNatalHouse-1]}) öne çıkıyor.`,
  `With ${zodiac[sr.ascSign]} rising on your Solar Return, natal ${hOrd(sr.ascNatalHouse,true)} house (${areas[sr.ascNatalHouse-1]}) takes the lead.`
 );
 const s2=t(
  `Yükselen yöneticisi ${name[sr.lord]} ise ${hOrd(sr.lordHouse,false)} evde (${areas[sr.lordHouse-1]}) durarak bu başlığı somut adımlara bağlıyor.`,
  `Its ruler ${name[sr.lord]} stands in Solar Return ${hOrd(sr.lordHouse,true)} house (${areas[sr.lordHouse-1]}), channelling this focus into concrete steps.`
 );
 return [s1,base[1],s2].filter(Boolean).join(' ');
}

export function buildSrLordReading(sr,c){
 const {t,en,areas,name,zodiac}=c;
 const base=say(srLordText[sr.lord],en).split(/(?<=[.?!])\s+/);
 const s1=t(
  `${zodiac[sr.ascSign]} yükseleninin yöneticisi ${name[sr.lord]} bu yılın lordu olarak ${hOrd(sr.lordHouse,false)} evinde (${areas[sr.lordHouse-1]}) çalışır.`,
  `Ruling your ${zodiac[sr.ascSign]} Solar Return Ascendant, ${name[sr.lord]} leads the year from the ${hOrd(sr.lordHouse,true)} house (${areas[sr.lordHouse-1]}).`
 );
 const s2=sr.lordSunLink
  ?t(
   `Güneş’in bulunduğu ${hOrd(sr.sunHouse,false)} ev (${areas[sr.sunHouse-1]}) ile doğrudan bağ kurduğu için iki konu yıl boyu birlikte ilerler.`,
   `Because it links directly with your Solar Return Sun in the ${hOrd(sr.sunHouse,true)} house (${areas[sr.sunHouse-1]}), both areas move together all year.`
  )
  :t(
   `Güneş’in durduğu ${hOrd(sr.sunHouse,false)} ev (${areas[sr.sunHouse-1]}) ana hedefi çizerken ${name[sr.lord]} günlük sonucu ${hOrd(sr.lordHouse,false)} evde toplar.`,
   `While the Sun in the ${hOrd(sr.sunHouse,true)} house (${areas[sr.sunHouse-1]}) sets the aim, ${name[sr.lord]} gathers daily results in the ${hOrd(sr.lordHouse,true)} house.`
  );
 return [s1,base[1],s2].filter(Boolean).join(' ');
}

export function buildSrLunationReading(sr,c){
 const {t,en,areas,zodiac}=c;
 const base=say(srSunMoonText[sr.sunMoon],en).split(/(?<=[.?!])\s+/);
 const s1=t(
  `Güneş dönüşünde Güneş ${hOrd(sr.sunHouse,false)} evde (${areas[sr.sunHouse-1]}), ${zodiac[sr.moonSign]} burcundaki Ay ise ${hOrd(sr.moonHouse,false)} evde (${areas[sr.moonHouse-1]}) buluşur.`,
  `In this Solar Return, the Sun in the ${hOrd(sr.sunHouse,true)} house (${areas[sr.sunHouse-1]}) meets a ${zodiac[sr.moonSign]} Moon in the ${hOrd(sr.moonHouse,true)} house (${areas[sr.moonHouse-1]}).`
 );
 return [s1,base[1]].filter(Boolean).join(' ');
}

export function buildProgPhaseReading(p,c){
 const {t,en,areas,zodiac}=c;
 const base=say(progPhaseText[p.phase],en).split(/(?<=[.?!])\s+/);
 const ph=say(progPhaseMeta[p.phase].name,en);
 const s1=t(
  `Yirmi dokuz buçuk yıllık ilerletilmiş döngünde ${ph} sürerken Progress Güneş ${zodiac[p.sunSign]} burcunda ${hOrd(p.sunHouse,false)} evinde (${areas[p.sunHouse-1]}) ilerler.`,
  `In your progressed life cycle, the ${ph} unfolds as your Progressed Sun in ${zodiac[p.sunSign]} travels through the ${hOrd(p.sunHouse,true)} house (${areas[p.sunHouse-1]}).`
 );
 const s2=t(
  `Bu evrenin günlük duygusal ritmini ise ${zodiac[p.moonSign]} burcundaki Progress Ay’ın (${hOrd(p.moonHouse,false)} ev · ${areas[p.moonHouse-1]}) belirler.`,
  `Its day-to-day inner pulse is steered by your Progressed Moon in ${zodiac[p.moonSign]} inside the ${hOrd(p.moonHouse,true)} house (${areas[p.moonHouse-1]}).`
 );
 return [s1,base[1],s2].filter(Boolean).join(' ');
}

export function buildProgMoonReading(p,c){
 const {t,en,areas,zodiac}=c;
 const base=say(progMoonHouseText[p.moonHouse-1],en).split(/(?<=[.?!])\s+/);
 const s1=t(
  `İlerletilmiş Ay yaklaşık iki buçuk yıl boyunca ${zodiac[p.moonSign]} burcunda ve doğum haritanın ${hOrd(p.moonHouse,false)} evinde (${areas[p.moonHouse-1]}) yürür.`,
  `For roughly two and a half years, your Progressed Moon moves through ${zodiac[p.moonSign]} in the natal ${hOrd(p.moonHouse,true)} house (${areas[p.moonHouse-1]}).`
 );
 const s2=t(
  `İçten gelen bu ${zodiac[p.moonSign]} itilimi, Progress Güneş’in ${hOrd(p.sunHouse,false)} evdeki (${areas[p.sunHouse-1]}) uzun vadeli hedefiyle yan yana çalışır.`,
  `This inner ${zodiac[p.moonSign]} pull works alongside your Progressed Sun’s long-term focus in the ${hOrd(p.sunHouse,true)} house (${areas[p.sunHouse-1]}).`
 );
 return [s1,base[1],s2].filter(Boolean).join(' ');
}

// Dynamic Transit × Progress × Life Cycle × Solar Return synthesis for a single year.
// Every sentence weaves year-specific Solar Return, Progress, Life Cycle and Transit variables together (zero cross-year repetition).
export function buildYearSynthesis(b,ch,sr,fresh,breaks,c){
 const {t,en,areas,name,zodiac,kinds}=c;
 const p=ch.prog;
 const risingArea=areas[sr.ascNatalHouse-1];
 const sunArea=areas[sr.sunHouse-1];
 const moonArea=areas[sr.moonHouse-1];
 const lordName=name[sr.lord];
 const lordArea=areas[sr.lordHouse-1];
 const parts=[];

 // Sentence 1: Solar Return stage anchored to this exact age (Rising natal house + SR Sun & Moon houses)
 if(sr.sunHouse===sr.ascNatalHouse){
  parts.push(t(
   `${ch.age} yaşında Güneş dönüşünde ${zodiac[sr.ascSign]} yükselir; doğum haritanın ${hOrd(sr.ascNatalHouse,false)} evi ile Güneş aynı konuda birleşir (${sunArea}).`,
   `At age ${ch.age}, ${zodiac[sr.ascSign]} rises on your Solar Return and locks both your natal ${hOrd(sr.ascNatalHouse,true)} house and Sun onto ${sunArea}.`
  ));
 }else{
  parts.push(t(
   `${ch.age} yaşında Güneş dönüşünde ${zodiac[sr.ascSign]} yükselir; doğum haritanın ${hOrd(sr.ascNatalHouse,false)} evi (${risingArea}) sahneye çıkar.`,
   `At age ${ch.age}, ${zodiac[sr.ascSign]} rises on your Solar Return and brings your natal ${hOrd(sr.ascNatalHouse,true)} house (${risingArea}) to the front.`
  ));
  parts.push(t(
   `${ch.year} takviminde Güneş ${hOrd(sr.sunHouse,false)} evde (${sunArea}), Ay ${hOrd(sr.moonHouse,false)} evde (${moonArea}), yıl lordu ${lordName} ise ${hOrd(sr.lordHouse,false)} evde (${lordArea}) çalışır.`,
   `Across ${ch.year}, the Sun works in the ${hOrd(sr.sunHouse,true)} house (${sunArea}), the Moon in the ${hOrd(sr.moonHouse,true)} house (${moonArea}) and year ruler ${lordName} in the ${hOrd(sr.lordHouse,true)} house (${lordArea}).`
  ));
 }

 // Sentence 2: Secondary Progress + 29.5-year life cycle linked to this exact Solar Return
 if(p){
  const phName=say(progPhaseMeta[p.phase].name,en).split(' · ')[0];
  const pmArea=areas[p.moonHouse-1];
  const aligned=p.moonHouse===sr.ascNatalHouse||p.moonHouse===sr.sunHouse||p.moonHouse===sr.moonHouse;
  parts.push(aligned
   ?t(
    `${ch.year} boyunca ilerletilmiş haritanda ${phName} sürer; ${zodiac[p.moonSign]} Progress Ay’ın (${hOrd(p.moonHouse,false)} ev) Güneş dönüşüyle aynı konuyu işaretler.`,
    `Through ${ch.year}, your progressed ${phName} pairs a ${zodiac[p.moonSign]} Progressed Moon (${hOrd(p.moonHouse,true)} house) with the exact same Solar Return theme.`
   )
   :t(
    `${ch.year} yılında ilerletilmiş ${phName} sürerken ${zodiac[p.moonSign]} Progress Ay’ın ${hOrd(p.moonHouse,false)} evini (${pmArea}) içeriden besler.`,
    `Through ${ch.year}, your progressed ${phName} works alongside a ${zodiac[p.moonSign]} Progressed Moon stirring your ${hOrd(p.moonHouse,true)} house (${pmArea}) from within.`
   ));

  // Sentence 3: Transit × Progress × Life Cycle convergence
  const lead=fresh[0];
  const growing=p.phase<4;
  if(breaks.length){
   const bTitle=breaks[0].title;
   parts.push(growing
    ?t(
     `${bTitle} kırılması ${ch.age} yaşında yaşam döngünün kurulum evresine düştüğü için dış baskıyı kalıcı yapıya çevirirsin.`,
     `At age ${ch.age}, the ${bTitle} turning point lands in your building cycle and turns outer pressure into durable structure.`
    )
    :t(
     `${bTitle} kırılması ${ch.age} yaşında olgunluk ve ayıklama evresine düştüğü için eski yükleri bırakıp net sonuç alırsın.`,
     `At age ${ch.age}, the ${bTitle} turning point hits your harvest and clearing cycle, delivering crisp results as old weight drops.`
    ));
  }else if(lead){
   const tPlanet=name[lead.p],tPoint=name[lead.k],tKind=kinds[lead.ang];
   const hard=lead.ang===90||lead.ang===180;
   parts.push(hard
    ?t(
     `${ch.year} gökyüzündeki ${tPlanet} – ${tPoint} (${tKind}) geçişi, Progress’teki ${pmArea} odağını sınayarak seni net karara iter.`,
     `The ${ch.year} ${tPlanet}–${tPoint} (${tKind}) transit tests your progressed focus on ${pmArea}, pushing a clear choice.`
    )
    :t(
     `${ch.year} gökyüzündeki ${tPlanet} – ${tPoint} (${tKind}) geçişi, Progress’teki ${pmArea} yönelimini destekleyerek adımlarını hızlandırır.`,
     `The ${ch.year} ${tPlanet}–${tPoint} (${tKind}) transit backs your progressed pull towards ${pmArea}, speeding up real results.`
    ));
  }else if(p.hit){
   const [hp,hk,hang]=p.hit;
   parts.push(t(
    `${ch.year} yılında büyük dış geçişler sakinleşirken Progress ${name[hp]}, doğum haritandaki ${name[hk]} noktasına (${kinds[hang]}) dokunarak içsel dönüşüm başlatır.`,
    `With outer transits quieter in ${ch.year}, Progressed ${name[hp]} meets natal ${name[hk]} (${kinds[hang]}) to spark an inner shift.`
   ));
  }

  // Optional 27-28° Progressed Sun threshold alert (only on the exact entry year into 27 deg so it never repeats!)
  if(p.sunDeg>=27&&p.sunDeg<28.1){
   const nextSign=zodiac[(p.sunSign+1)%12];
   parts.push(t(
    `Progress Güneş’in ${zodiac[p.sunSign]} burcunun son eşiğine ulaştığı için yaklaşan ${nextSign} döneminin ilk işaretleri şimdiden belirir.`,
    `Your Progressed Sun reaches the final edge of ${zodiac[p.sunSign]}, bringing the first clear signals of the ${nextSign} chapter.`
   ));
  }
 }

 return parts.join(' ');
}

// Transit × Progress × Life Cycle synthesis attached to each personal turning point (Kırılma) in periods.js.
export function buildTurnSynthesis(e,ch,b,c){
 if(!ch||!ch.prog)return '';
 const {t,en,areas,name,zodiac}=c;
 const p=ch.prog,sr=solarDetails(b,ch);
 const ph=say(progPhaseMeta[p.phase].name,en).split(' · ')[0];
 const pmArea=areas[p.moonHouse-1];
 const srArea=areas[sr.ascNatalHouse-1];
 const growing=p.phase<4;
 if(e.kind){
  return t(
   `${ch.age} yaşındaki bu eşikte yaşam döngün ${ph} aşamasında; Progress Ay ${zodiac[p.moonSign]} burcunda ${hOrd(p.moonHouse,false)} evini (${pmArea}) çalıştırır. ${ch.year} Güneş dönüşünde ${hOrd(sr.ascNatalHouse,false)} evin (${srArea}) yükselir.`,
   `At age ${ch.age}, your life cycle sits in the ${ph}, with the Progressed Moon in ${zodiac[p.moonSign]} activating the ${hOrd(p.moonHouse,true)} house (${pmArea}). In ${ch.year}, your natal ${hOrd(sr.ascNatalHouse,true)} house (${srArea}) rises in your Solar Return.`
  );
 }
 const outer=name[e.p],target=name[e.k];
 const matchArea=p.moonHouse===sr.ascNatalHouse||p.moonHouse===sr.sunHouse;
 return matchArea
  ?t(
   `${ch.year} yılındaki ${outer} – ${target} etkisi, içerideki ${ph} ve ${hOrd(p.moonHouse,false)} ev (${pmArea}) Progress Ay döneminle aynı eksende buluşur. ${ch.age} yaşında yükselen ${hOrd(sr.ascNatalHouse,false)} evin bu değişimi doğrudan hızlandırır.`,
   `The ${ch.year} ${outer}–${target} transit aligns with your inner ${ph} and Progressed Moon in the ${hOrd(p.moonHouse,true)} house (${pmArea}). Rising natal ${hOrd(sr.ascNatalHouse,true)} house at age ${ch.age} speeds up the shift.`
  )
  :growing
  ?t(
   `${ch.year} yılındaki ${outer} – ${target} geçişi, yaşam döngünün ${ph} evresinde ve Progress Ay’ın ${hOrd(p.moonHouse,false)} evinde (${pmArea}) gelir. ${ch.age} yaşında yükselen ${hOrd(sr.ascNatalHouse,false)} evin (${srArea}) bu sarsıntıyı yeni bir kuruluşa çevirir.`,
   `The ${ch.year} ${outer}–${target} transit arrives during your ${ph} with the Progressed Moon in the ${hOrd(p.moonHouse,true)} house (${pmArea}). Rising natal ${hOrd(sr.ascNatalHouse,true)} house (${srArea}) at age ${ch.age} turns the shift into fresh building.`
  )
  :t(
   `${ch.year} yılındaki ${outer} – ${target} geçişi, yaşam döngünün ${ph} evresine ve Progress Ay’ın ${hOrd(p.moonHouse,false)} evine (${pmArea}) denk gelir. ${ch.age} yaşında yükselen ${hOrd(sr.ascNatalHouse,false)} evinle (${srArea}) eski kalıpları temizleyip sonuca varırsın.`,
   `The ${ch.year} ${outer}–${target} transit lands during your ${ph} with the Progressed Moon in the ${hOrd(p.moonHouse,true)} house (${pmArea}). Rising natal ${hOrd(sr.ascNatalHouse,true)} house (${srArea}) at age ${ch.age} clears old forms into lasting results.`
  );
}

export const allYearSynthesisTexts=()=>[
 ...srAscHouseText,
 ...srLordText,
 ...Object.values(srSunMoonText),
 ...Object.values(srSunAspectText).flat(),
 ...progPhaseText,
 ...progMoonHouseText,
 ...Object.values(progShiftText)
];
