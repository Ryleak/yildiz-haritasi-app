// Angles, lunar phase, calculated points, distribution and solar returns.
// Every entry is [Turkish, English].
const rising=[
 ['Hayata önce adım atıp sonra yolu öğrenerek yaklaşırsın. İlk izlenimin doğrudan ve hareketlidir. Beklemek, yanılmaktan daha zor gelebilir.','You meet life by moving first and learning the way afterwards. The first impression is direct and energetic. Waiting can be harder than being wrong.'],
 ['Temponu kolay kolay bozmazsın. İnsanlar duruşunda güvenilir bir zemin bulur. Değişime ikna olman zaman ister.','You keep a calm pace that is not easily disturbed. Others find steady ground in it. Being persuaded to change takes time.'],
 ['Dünyaya soru sorarak açılırsın. Konuşkanlığın kadar çabuk kavrayışın da dikkat çeker. İlgin dağıldığında yarım kalan işler çoğalır.','You open to the world by asking questions. Quick understanding stands out as much as talkativeness. Scattered interest can leave things half done.'],
 ['Önce ortamın güvenli olup olmadığını yoklarsın. Mesafeli başlayan bir tanışma, güven oluştuğunda sıcak ve koruyucu bir bağa dönüşür.','You first check whether a place feels safe. An acquaintance that starts with distance becomes warm and protective once trust is there.'],
 ['Bir odaya girdiğinde fark edilirsin. Cömertlik ve gurur sende yan yana durur. Takdir görmek seni yumuşatır, görmezden gelinmek sertleştirir.','Heads turn when you enter a room. Generosity and pride stand side by side. Appreciation softens you and being ignored hardens you.'],
 ['Ayrıntıyı herkesten önce görürsün. Yardım etmek, yakınlık kurmanın doğal yoludur. Aynı dikkat kendine çevrildiğinde fazla eleştirel olabilir.','You see the detail before anyone else. Helping is a natural way of getting close. Turned inward, the same attention can become overly critical.'],
 ['Ortamın dengesini hemen hissedersin. İlk izlenimini nezaketin belirler. Herkesi memnun etme isteği, kendi tercihini söylemeni geciktirebilir.','You sense the balance of a room at once. Courtesy shapes the first impression. The wish to please everyone can delay stating your own preference.'],
 ['Az konuşup çok gözlemlersin. İnsanlar sende bir yoğunluk hisseder ama nedenini hemen bulamaz. Güveni yavaş verir, ciddiye alırsın.','You say little and observe a great deal. People sense an intensity they cannot immediately explain. Trust is given slowly and taken seriously.'],
 ['İyimserliğinle kapıları açarsın. Yeni bir yer, yeni bir fikir veya uzak bir yol seni canlandırır. Verdiğin sözler bazen elindeki zamanı aşar.','You open doors with optimism. A new place, a new idea or a long road brings you to life. Promises sometimes outrun the time available.'],
 ['Yaşından olgun görünebilirsin. Sorumluluk almak ilk izleniminin parçasıdır. Yıllar geçtikçe bu ciddiyet rahatlar ve mizahın öne çıkar.','You can come across as older than your years. Responsibility is part of the first impression. With time the seriousness relaxes and your humour comes through.'],
 ['Arkadaşça davranır, kendine özgü bir mesafeyi de korursun. Kalabalığın içinde farklı düşünmekten çekinmezsin. Yakınlaşmak için özgür hissetmeye ihtiyaç duyarsın.','You keep things friendly and hold a distance of your own. Thinking differently in a crowd does not trouble you. Closeness grows where there is freedom.'],
 ['Ortamın duygusunu kolayca içine alırsın. Yumuşaklığın insanların içini açmasını sağlar. Sınırların belirsizleştiğinde yorgunluk kendini gösterir.','You absorb the feeling of a room. Your gentleness invites people to open up. Tiredness appears when boundaries grow vague.']
];
const career=[
 ['Meslekte öncülük etme isteğin belirgin. Kendi kararını verebildiğin bir alan, hazır bir kariyer yolundan daha çekici gelir.','The wish to lead at work is clear. A field that allows independent decisions appeals more than a ready-made career path.'],
 ['Emeğinin somut bir karşılığı olmasını istersin. Finans, üretim, gıda ve sanat gibi elle tutulur alanlar bu temaya yakın.','You want effort to produce something tangible. Finance, production, food and the arts sit close to this theme.'],
 ['Birden fazla uğraşı bir arada taşıyabilirsin. Yazı, eğitim, medya ve ticaret mesleki zeminine uyar.','You can carry more than one occupation at once. Writing, teaching, media and trade suit your professional ground.'],
 ['Mesleğinde bakım ve koruma öne çıkar. İnsanların kendini güvende hissettiği bir ortam kurmak kariyerinin gücü olur.','Care and protection come forward in your profession. Creating a setting where people feel safe becomes a strength.'],
 ['Yaptığın işte kişisel bir imza ararsın. Sahne, yönetim ve yaratıcı projeler bu görünürlük ihtiyacını karşılar.','You look for a personal signature in your work. The stage, management and creative projects answer the need to be seen.'],
 ['Ustalığınla tanınmak istersin. Sağlık, analiz, yazılım ve kalite gerektiren işlerde titizliğin itibara dönüşür.','You seek recognition through skill. In health, analysis, software and quality work, precision turns into reputation.'],
 ['Mesleğinde insanlar arasında köprü kurarsın. Hukuk, danışmanlık, tasarım ve diplomasi bu yeteneğe alan açar.','You build bridges between people at work. Law, consulting, design and diplomacy give this talent room.'],
 ['Yüzeyde kalmayan işlere yönelirsin. Araştırma, psikoloji, güvenlik ve kriz yönetimi bu derinliğe yakışır.','You turn towards work that goes below the surface. Research, psychology, security and crisis management suit this depth.'],
 ['Mesleğinde bir anlam ve geniş bir alan ararsın. Akademi, yayıncılık, turizm ve yurt dışı bağlantılı işler öne çıkar.','You want meaning and room to roam in your profession. Academia, publishing, travel and work with links abroad come forward.'],
 ['Basamakları tek tek çıkarsın. Yönetim, mühendislik ve kamu gibi yapısı belli alanlarda zamanla ağırlık kazanırsın.','You climb one step at a time. Your weight grows over the years in structured fields such as management, engineering and public service.'],
 ['Alışılmış unvanlara sığmayabilirsin. Teknoloji, sivil toplum ve yeni kurulan alanlar özgün fikirlerine yer verir.','Conventional titles may not fit you. Technology, civic work and emerging fields leave room for original ideas.'],
 ['Mesleğine sezgi ve şefkat katarsın. Sanat, müzik, sağlık ve yardım alanları, sınırların net olduğunda seni besler.','You bring intuition and compassion to work. Art, music, health and the helping professions nourish you when boundaries are clear.']
];
// North Node by house. The South Node occupies the opposite house.
const node=[
 ['Gelişim yönün kendi adına karar vermeyi öğrenmek. Alışkanlığın ise önce karşındakinin ne isteyeceğini düşünmek.','Your direction of growth is learning to decide for yourself. The habit is to think first of what the other person wants.'],
 ['Gelişim yönün kendi emeğine ve kaynaklarına güvenmek. Başkasının desteğine yaslanmak tanıdık gelse de kalıcı huzuru kendi kazandığın verir.','Your direction of growth is trust in your own effort and resources. Leaning on others feels familiar, while lasting ease comes from what you earn.'],
 ['Gelişimin, büyük doğrular yerine yakındaki insanları dinlemekten geçer. Soru sormak sana cevap vermekten daha çok şey öğretir.','Growth comes from listening to the people nearby. Asking teaches you more than having the answer.'],
 ['Gelişim yönün, başarıdan önce bir iç zemin kurmak. Dışarıdaki rolünün ağırlığı, eve ayırdığın zamanla dengelenir.','Your direction of growth is to build an inner foundation before success. Time given to home balances the weight of the public role.'],
 ['Gelişim yönün, kalabalığın arkasından çıkıp kendi eserini ortaya koymak. Oynamaya ve sevmeye izin vermek bu yolun parçası.','Your direction of growth is to step out from the crowd and show your own creation. Permission to play and love is part of the path.'],
 ['Gelişimin, bir hayali günlük düzene dönüştürmekten geçer. Küçük ve tekrarlanan adımlar kaçma isteğini yatıştırır.','Growth means turning a dream into a daily routine. Small repeated steps calm the wish to escape.'],
 ['Gelişim yönün, her şeyi tek başına çözme alışkanlığından ortaklığa doğru. Dinlemek ve uzlaşmak burada bir güç kaynağı.','Your growth runs from handling everything alone towards partnership. Listening and compromise are sources of strength.'],
 ['Gelişim yönün, biriktirdiğine tutunmaktan paylaşmaya geçmek. Güvenmek, kontrolün bir kısmını bırakmanı gerektirir.','Your growth moves from holding on to sharing. Trust asks for some control to be given up.'],
 ['Gelişim yönün, bilgi toplamaktan kendi bakışını oluşturmaya uzanır. Yolculuk ve yükseköğrenim bu temayı besler.','Your growth leads from gathering facts to forming a view of your own. Travel and higher education feed the theme.'],
 ['Gelişim yönün, tanıdık olanın rahatlığından görünür bir sorumluluğa doğru. Geçmişe bağlılık yeni bir rol almanı geciktirebilir.','Your growth leads from familiar comfort towards visible responsibility. Attachment to the past can delay taking a new role.'],
 ['Gelişim yönün, kişisel alkıştan ortak bir amaca katılmaya uzanır. Yeteneğin, onu paylaşan bir topluluk içinde büyür.','Your growth moves from personal applause to a shared aim. Talent develops within a community.'],
 ['Gelişim yönün, her ayrıntıyı düzeltme ihtiyacını bırakıp sessizliğe yer açmak. İç dünyana ayırdığın zaman üretkenliğini besler.','Your growth lies in letting go of fixing every detail and making room for silence. Time given to inner life feeds your productivity.']
];
const chiron=[
 ['görünmek ve yer kaplamak','being seen and taking up space'],['kendi değerine güvenmek','trusting your own worth'],['sesini duyurmak','making your voice heard'],['bir yere ait hissetmek','feeling that you belong'],['yarattığını göstermek','showing what you create'],['yaptığını yeterli bulmak','feeling that what you do is enough'],['bir ilişkide eşit olmak','being an equal in a relationship'],['güvenip paylaşmak','trusting and sharing'],['kendi doğrunu bulmak','finding your own truth'],['otorite karşısında durmak','standing before authority'],['bir gruba kabul edilmek','being accepted by a group'],['yalnızlıkla barışmak','making peace with solitude']
];
const phases=[
 ['Yeniay','New Moon','Henüz adı konmamış bir şeye başlama cesaretini simgeler. Yönün, yürüdükçe belli olur.','It symbolises the courage to begin something without a name yet. Direction appears along the way.'],
 ['Büyüyen hilal','Waxing crescent','Geçmişin çekimine rağmen ilerleme çabasını anlatır. Her küçük adım yeni yönünü biraz daha sağlamlaştırır.','It describes the effort to move forward against the pull of the past. Each small step makes the new direction firmer.'],
 ['İlk dördün','First quarter','Karar ve eylem evresidir. Engeller, neyi gerçekten istediğini ortaya çıkarır.','This is a phase of decision and action. Obstacles show what you truly want.'],
 ['Büyüyen şişkin ay','Waxing gibbous','Geliştirme ve inceltme evresidir. Bir işi bitti saymadan önce daha iyisini arama isteğin güçlüdür.','This phase belongs to refinement. The wish to improve something before calling it finished is strong.'],
 ['Dolunay','Full Moon','Kendini başkalarının aynasında tanımayı simgeler. İlişkilerin, iç dünyandaki zıtlıkları görünür kılar.','It symbolises self-knowledge through the mirror of others. Relationships bring inner contrasts to light.'],
 ['Küçülen şişkin ay','Waning gibbous','Öğrendiğini paylaşma isteği öne çıkar. Deneyimin, anlattıkça anlam kazanır.','The wish to share what you have learned comes forward. Experience gains meaning in the telling.'],
 ['Son dördün','Last quarter','Eski bir düşünceyi sorgulama evresidir. Dışarıda düzen sürerken içinde yeni bir bakış olgunlaşır.','This phase questions an old belief. While outer order continues, a new view ripens within.'],
 ['Küçülen hilal','Waning crescent','Bir döngünün kapanışını simgeler. Bırakmayı bilmek ve sezgiyle hareket etmek bu evrenin gücüdür.','It symbolises the close of a cycle. Its strength lies in letting go and moving by intuition.']
];
const returns=[
 ['Yılın odağında kişisel bir başlangıç var. Görünüşünü, yönünü veya önceliklerini yenileme isteğin güçlenir.','A personal beginning stands at the centre of the year. The wish to renew your image, direction or priorities grows.'],
 ['Kazanç, birikim ve emeğinin karşılığı yılın ana konusu. Neye değer verdiğini bütçen de gösterir.','Income, savings and the reward for effort lead the year. Your budget also shows what you value.'],
 ['Öğrenmek, yazmak ve yakın çevrenle konuşmak yılın temposunu belirler. Kısa yolculuklar ve eğitimler öne çıkar.','Learning, writing and talking with those nearby set the pace. Short trips and courses come forward.'],
 ['Ev, aile ve kökler yılın merkezinde. Taşınma, yerleşme veya aileyle ilgili bir karar bu temaya uyar.','Home, family and roots hold the centre. Moving, settling or a family decision fits the theme.'],
 ['Aşk, yaratıcılık ve çocuklarla ilgili konular ısınıyor. Keyif aldığın bir uğraşa ciddi bir yer açma yılı.','Love, creativity and matters involving children warm up. It is a year to give real space to something you enjoy.'],
 ['Günlük düzen, çalışma koşulları ve alışkanlıklar ön planda. Küçük iyileştirmeler yılın sonunda büyük fark yaratır.','Daily order, working conditions and habits are in front. Small improvements add up by the end of the year.'],
 ['Eş, ortak ve bire bir ilişkiler yılın sahnesinde. Bir bağı resmileştirme veya koşullarını yeniden konuşma teması güçlü.','Partners and one-to-one relationships take the stage. Formalising a bond or renegotiating its terms is a strong theme.'],
 ['Ortak para, güven ve derin değişim yılın konuları. Bir şeyi geride bırakmak sana yeni bir alan açar.','Shared money, trust and deep change are the subjects. Leaving something behind opens new space.'],
 ['Yurt dışı, yükseköğrenim ve uzak yollar yılın ufkunu genişletiyor. Yeni bir bakış açısı eski bir soruyu çözebilir.','Life abroad, higher education and long roads widen the horizon. A new view can settle an old question.'],
 ['Meslek ve görünürlük yılın zirvesinde. Sorumluluğun artarken adının neyle anılacağı da belirginleşir.','Profession and visibility peak. As responsibility grows, it becomes clearer what your name stands for.'],
 ['Dostlar, ekipler ve geleceğe dair planlar yılı taşıyor. Doğru çevre, tek başına verdiğin çabadan daha hızlı ilerletir.','Friends, teams and future plans carry the year. The right circle moves things faster than solitary effort.'],
 ['Geri çekilme, dinlenme ve bir dönemi kapatma yılı. Sessizce yapılan hazırlık sonraki başlangıcı besler.','A year for retreat, rest and closing a chapter. Quiet preparation feeds the next beginning.']
];
const elements=[
 ['Haritanda ateş ağır basıyor. Heves seni harekete geçiren ilk güç, sabır ise sonradan öğrenilen bir beceri.','Fire leads in your chart. Enthusiasm is what sets you in motion, while patience is a skill learned later.'],
 ['Haritanda toprak ağır basıyor. Bir fikrin değerini, işe yarayıp yaramadığına bakarak ölçersin. Güven, elle tutulur sonuçlardan gelir.','Earth leads in your chart. You measure an idea by whether it works. Confidence comes from tangible results.'],
 ['Haritanda hava ağır basıyor. Yaşadığını anlamak için konuşmaya ve düşünmeye ihtiyaç duyarsın. Duyguyu söze dökmek bazen onu yaşamanın önüne geçer.','Air leads in your chart. You need to talk and think in order to understand what happens. Putting a feeling into words can sometimes get ahead of feeling it.'],
 ['Haritanda su ağır basıyor. Ortamın duygusunu söylenenlerden önce sezersin. Sınırlarını korumak, bu duyarlılığı bir güce çevirir.','Water leads in your chart. You sense the mood before anything is said. Protecting your boundaries turns that sensitivity into strength.']
];
const missing=[
 ['Ateş burçlarında hiç gezegen yok. Harekete geçmek için dışarıdan bir kıvılcım sana iyi gelir.','No planet falls in a fire sign. A spark from outside helps you get moving.'],
 ['Toprak burçlarında hiç gezegen yok. Basit bir takvim ve düzenli bir rutin sana sağlam bir zemin verir.','No planet falls in an earth sign. A simple calendar and a steady routine give you firm ground.'],
 ['Hava burçlarında hiç gezegen yok. Bir konuya dışarıdan bakan bir arkadaş sana farklı bir açı kazandırır.','No planet falls in an air sign. A friend who looks at things from outside lends you another angle.'],
 ['Su burçlarında hiç gezegen yok. Duygunu fark etmek için yavaşlamak sana alan açar.','No planet falls in a water sign. Slowing down gives you room to notice a feeling.']
];
const modes=[
 ['Başlatma enerjin yüksek. Yeni bir işi açmak sana kolay gelir, sürdürmek için ise düzen gerekir.','Your starting energy is high. Opening something new comes easily, and keeping it going takes structure.'],
 ['Bir şeye karar verdiğinde kolay vazgeçmezsin. Bu kararlılık sonuç getirir, yön değiştirmeyi ise zorlaştırabilir.','Once decided, you do not give up easily. That persistence brings results and can make a change of course harder.'],
 ['Koşullara hızla uyum sağlarsın. Birden fazla seçeneği açık tutmak seni rahatlatır, seçim yapmak ise zaman alabilir.','You adapt quickly. Keeping several options open feels comfortable, while choosing one can take time.']
];
const shapes={
 '0/0/0':['Üç gezegen aynı noktada toplanmış. Enerjin tek bir konuya yoğunlaşıyor. Bu bir uzmanlık gücü verir, diğer alanları ihmal etme riski de taşır.','Three planets gather at one point. Energy concentrates on a single subject, which lends expertise and can leave other areas neglected.'],
 '90/90/180':['Haritanda bir gerilim üçgeni var. İki ayrı isteğin baskısı üçüncü bir noktada birikir. Seni zorlayan bu yapı, çoğu zaman en çok ilerlediğin alanı da gösterir.','Your chart holds a triangle of tension. The pressure of two demands builds at a third point. The pattern that challenges you often marks where you advance the most.'],
 '60/60/120':['Üç yeteneğin birbirine kolayca destek oluyor. Küçük bir girişim, üçünü birden çalıştırmaya yeter.','Three abilities support each other easily. A small initiative is enough to put all of them to work.'],
 '120/120/120':['Doğuştan gelen bir akıcılık var. Kolay geldiği için farkına varmayabilirsin. Bir hedef koyduğunda bu yetenek gerçek bir üretime dönüşür.','There is a natural fluency here. Because it comes easily, you may overlook it. With a goal, the talent turns into real work.'],
 '0/60/60':['Birlikte çalışan iki gücün, üçüncü bir alandan destek alıyor. Oradan gelen bir fırsat ikisini de harekete geçirir.','Two forces working together receive support from a third. An opening there sets both in motion.']
};
export const shapeReading=(pattern,en)=>shapes[pattern]?.[+en];
export function pointReading(p,sign,h,c){
 const L=+c.en,area=c.areas[h-1],{t}=c;
 if(p===10)return node[h-1][L];
 if(p===11)return t(`Kolayca yaptığın, bu yüzden fazla yaslandığın tarafı gösterir. Sende bu alışkanlığın alanı: ${area}.`,`This marks what comes easily to you and is therefore leaned on too much. In your chart the habit belongs to ${area}.`);
 if(p===12)return t(`Hassas bir noktanı ve oradan doğan bilgeliği simgeler. Sende bu konu ${chiron[h-1][0]}. Zorlandığın yerde edindiğin deneyim bir başkasına yol gösterebilir.`,`This symbolises a sore point and the wisdom that grows from it. For you the subject is ${chiron[h-1][1]}. Experience gained in a difficult place can guide someone else.`);
 if(p===13)return t(`Bastırdığın isteği ve boyun eğmeyen yanını anlatır. Bu ses sende en çok şu alanda duyulur: ${area}.`,`This describes suppressed desire and the part of you that refuses to yield. Its voice is heard most in the area of ${area}.`);
 if(p===14)return t(`Bedenin, duygun ve yönün birbirine uyduğu yeri simgeler. Rahatlığı ve bereketi aradığın alan: ${area}.`,`This symbolises the place where body, feeling and direction agree. You look for ease and abundance in the area of ${area}.`);
 if(p===15)return t(`Planlamadan karşına çıkan ve iz bırakan insanlarla ilişkilendirilir. Sende öne çıkan alan: ${area}.`,`This is associated with unplanned encounters that leave a mark. The area highlighted in your chart is ${area}.`);
 return (p===16?rising:career)[sign][L];
}
export function moonPhase(angle,c){
 const p=phases[Math.floor((((angle%360)+360)%360+22.5)/45)%8];
 return {name:p[+c.en],text:p[2+ +c.en]};
}
export function balance(x,en){
 const count=n=>Array.from({length:n},(_,i)=>x.filter(v=>Math.floor((((v%360)+360)%360)/30)%n===i).length);
 const e=count(4),m=count(3),top=v=>{const high=Math.max(...v);return v.filter(q=>q===high).length===1?v.indexOf(high):-1};
 const a=top(e),b=top(m),out=[];
 if(a>=0)out.push(elements[a][+en]);
 else out.push(en?'No single element dominates your chart. You can draw on enthusiasm, practicality, ideas or feeling as the situation asks.':'Haritanda tek bir element baskın değil. Duruma göre hevese, pratikliğe, fikre ya da duyguya başvurabilirsin.');
 if(b>=0)out.push(modes[b][+en]);
 e.forEach((n,i)=>{if(!n)out.push(missing[i][+en])});
 return out.join(' ');
}
export function returnReading(ch,hs,c){
 const moon=c.areas[ch[hs][1]-1];
 return returns[ch[hs][0]-1][+c.en]+' '+c.t(`Duygusal ağırlığın bu yıl şu tarafta: ${moon}.`,`Emotionally, the year leans towards ${moon}.`);
}
