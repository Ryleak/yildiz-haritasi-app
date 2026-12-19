// Source and target follow the chart engine order. Interpretations cover the
// conjunction, sextile, square, trine and opposition in that order.
const readings={
 '01':[
  ["Amaç ve duygusal ihtiyaç aynı noktada birleşir. Alışılmış olana yönelmekle yeni bir başlangıç istemek birbirinden zor ayrılabilir.","Purpose and emotional need meet at one point. The pull of the familiar can be hard to separate from the wish to begin again."],
  ["Güven veren bir düzen yeni bir hedefe yönelmeyi kolaylaştırabilir. Hedefe doğru atılan küçük adımlar da güveni pekiştirebilir.","A dependable routine can support a new aim. Small steps towards that aim can in turn build confidence."],
  ["Bir amacın peşinden gitmek, huzur veren düzenin değişmesini gerektirebilir. Gerilim, değişim isteğiyle süreklilik ihtiyacının aynı anda güçlenmesinden doğar.","Pursuing an aim can disturb a reassuring routine. The tension lies in wanting change and continuity at the same time."],
  ["Güneş’in anlattığı yönelim Ay’ın temsil ettiği alışkanlıklarda doğal bir karşılık bulur. Gündelik ritim uzun vadeli amacı destekler.","The direction set by the Sun finds a natural counterpart in the habits symbolised by the Moon. Daily rhythms support a longer aim."],
  ["Dolunay çevresindeki bu karşıtlıkta görünür bir amaçla özel hayatın ihtiyaçları iki ayrı uçta belirir. Birine ayrılan zaman diğerinin değerini de açığa çıkarır.","Near the full moon, a visible goal and private needs occupy opposite poles. Time devoted to one can reveal the importance of the other."]
 ],
 '02':[
  ["Güneş ile Merkür birbirine yaklaştığında bir görüşü ifade etmekle kendini ifade etmek iç içe geçer. Fikrin kişisel anlamı, onu savunma biçimine de yansır.","With the Sun and Mercury close together, expressing an idea becomes a form of self-expression. The personal meaning of a belief colours how it is defended."]
 ],
 '03':[
  ["Bir şeyi güzel ya da değerli bulmak, kimliğin nasıl ifade edildiğine dair ipucu verir. Güneş ve Venüs aynı noktada buluştuğunda zevkler kişisel bir imzaya dönüşür.","The meeting of the Sun and Venus makes taste a form of self-expression. What is considered beautiful or valuable can become a personal signature."]
 ],
 '04':[
  ["Bir amaca bağlanmakla o uğurda harekete geçmek tek bir dürtü gibi çalışır. Girişimin sonucu bu yüzden kişisel bir anlam kazanabilir.","Committing to a goal and acting on it can feel like one impulse. The outcome of the undertaking can acquire personal significance."],
  ["Küçük bir girişim, henüz düşünce aşamasındaki bir amacın uygulanabilir yönünü ortaya çıkarabilir.","A small initiative can reveal which part of an emerging goal is ready to be put into practice."],
  ["Hemen harekete geçme isteği, asıl hedefi gözden kaçıracak kadar güçlenebilir. Çabanın yoğunluğu ile yönü arasındaki fark burada belirgindir.","The urge to move can become strong enough to obscure the original aim. Intensity and direction are distinct issues here."],
  ["Bir kararın eyleme dönüşmesi görece kolaydır. Güneş yönü belirlerken Mars o yönde ilerleyecek enerjiyi simgeler.","Decisions translate readily into action. The Sun represents direction and Mars the energy to pursue it."],
  ["Karşılıklı iki irade aynı konuyu farklı yönlere çekebilir. Bir itiraz, kendi amacının hangi kısmından vazgeçmek istemediğini belirginleştirebilir.","Two wills can pull in different directions. Opposition can clarify which part of a goal matters most."]
 ],
 '05':[
  ["Kişisel amaç büyüme isteğiyle birleşir. Tek bir hedefin çevresinde giderek daha geniş bir anlam ve sorumluluk alanı oluşabilir.","Purpose meets the wish to grow. One goal can gradually take on a wider meaning and a larger set of responsibilities."],
  ["Bir bilgiyi paylaşmak veya yeni bir çevreye açılmak, kişisel hedefin daha geniş bir karşılık bulmasına yardım edebilir.","Sharing knowledge or entering a new circle can bring a personal goal within reach of a wider audience."],
  ["Hedef büyüdükçe verilen sözlerin kapsamı mevcut imkânları aşabilir. İyimserlikle ölçü duygusu arasındaki gerilim buradadır.","As an aim expands, commitments can outgrow available resources. The challenge is to keep optimism in proportion."],
  ["Bir deneyimden çıkarılan ders, daha geniş bir hedefe güvenle yönelmeyi kolaylaştırır.","Lessons drawn from experience lend confidence to the pursuit of a broader aim."],
  ["Başkalarının sunduğu geniş imkânlarla kişinin seçtiği yön her zaman örtüşmez. Bir fırsatın çekiciliği ve amaca uygunluğu ayrı ayrı önem kazanır.","An opportunity offered by others can lead away from a chosen direction. Its appeal and its relevance need separate consideration."]
 ],
 '06':[
  ["Sorumluluğu üstlenmek, kimliği ifade etmenin bir yolu hâline gelir. Bir görevin ölçüleri zamanla kişinin kendinden beklentilerini de şekillendirebilir.","Taking responsibility becomes a form of self-expression. The standards of a role can come to shape personal expectations."],
  ["Uzun vadeli bir hedef, aşamaları ve sınırları belirlendiğinde erişilebilir bir biçim kazanır.","A long-term aim takes a workable form when its stages and limits become clear."],
  ["Bir hedefe yönelme isteği ile kendini o hedef için yeterli görme arasında zaman farkı olabilir. Satürn’ün ölçütleri, Güneş’in ortaya koyduğu iradeyi sınar.","The desire to pursue an aim can precede the feeling of being ready for it. Saturn’s standards test the resolve represented by the Sun."],
  ["Seçilen yönü korumak için gereken disiplin, amacın kendisinden beslenir. Süreklilik bu üçgenin ana fikridir.","The goal itself supplies much of the discipline needed to stay on course. Continuity is central to this trine."],
  ["Dışarıdan beklenen sorumlulukla kişisel yönelim farklı uçlarda durabilir. Otoritenin koyduğu ölçü ile kişinin kendi ölçüsü ayrışır.","An externally assigned duty can pull against a personal aim. An authority’s standards may differ from one’s own."]
 ],
 '07':[
  ["Bağımsızlık kimliğin belirgin bir parçası hâline gelir. Bir seçimin kişiye ait olması, seçimin sonucu kadar önem taşıyabilir.","Independence becomes part of identity. Ownership of a choice can matter as much as its outcome."],
  ["Alışılmış bir yöntemi değiştirme fırsatı, kişisel bir yaklaşım geliştirmeye yer açar.","An opening to revise an established method makes room for a more individual approach."],
  ["Kendi yönünü belirleme isteği, uzun süredir üstlenilen bir rolle çatışabilir. Değişim ihtiyacı en çok hareket alanı daraldığında görünür olur.","The wish for self-direction can conflict with a long-established role. The need for change becomes most apparent as freedom of action narrows."],
  ["Yeni bir yaklaşımı benimsemekle kişisel çizgiyi korumak birbirini destekler.","Adopting a new approach and remaining true to a personal direction can reinforce each other."],
  ["Başka birinin bağımsız seçimi, kişinin kendi hayatında hangi özgürlüklere yer açmak istediğini belirginleştirebilir.","Another person’s independent choice can bring unclaimed freedoms in one’s own life into focus."]
 ],
 '08':[
  ["İdeal bir kimlik imgesi ile bugünkü benlik algısı birbirine yaklaşır. Hayal gücü kendini ifade etmenin güçlü bir parçası olur.","An ideal image of the self comes close to present identity. Imagination becomes a powerful medium for expression."],
  ["Bir ideali görünür kılacak yaratıcı bir araç bulmak, kişisel amacın netleşmesine yardım edebilir.","Finding a creative way to express an ideal can clarify a personal aim."],
  ["Olmak istenen kişiyle mevcut koşulların izin verdiği rol arasındaki mesafe büyüyebilir. Beklenti ve gözlem burada kolayca karışır.","An ideal identity can feel distant from the role that present circumstances allow. Expectation can colour observation."],
  ["İmge ve sezgi, bir amacın başkalarının da anlayabileceği bir dille aktarılmasını kolaylaştırır.","Imagery and intuition help convey a personal aim in terms others can understand."],
  ["Başkasında hayranlık uyandıran bir özellik, kişinin kendine henüz yakıştırmadığı bir ideali taşıyabilir.","A quality admired in someone else can embody an ideal not yet recognised in oneself."]
 ],
 '09':[
  ["Bir amacı sahiplenmekle onu dönüştürme gücünü elde tutmak iç içe geçer. Hedef değiştiğinde kimlik algısı da gündeme gelebilir.","Identifying with a goal and retaining the power to change it become closely linked. A turn in direction can raise questions of identity."],
  ["Kararların nasıl alındığını anlamak, yönünü değiştirebileceğin noktaları görünür kılar.","Understanding how decisions are made reveals where a change of direction is possible."],
  ["Kendi kararını savunmakla sürecin her ayrıntısını denetlemek arasındaki çizgi baskı altında incelir.","Under pressure, defending a decision can spill over into trying to control every part of the process."],
  ["Eski bir rolü geride bırakırken o rolden edinilen gücü yeni bir amaca aktarmak kolaylaşır.","Experience gained in an earlier role can become a source of strength in a new direction."],
  ["Yetkinin iki taraf arasında nasıl paylaşıldığı, kişisel iradenin nerede başlayıp bittiğini görünür kılar.","The division of authority between two parties reveals the limits of individual choice."]
 ],
 '12':[
  ["Duyguyu anlamak ve ona ad vermek aynı anda gelişebilir. Konuşma sırasında beliren bir anı, o anki tepkiyi anlamlandırır.","Understanding a feeling and naming it can happen together. A memory that surfaces in conversation can illuminate a present response."],
  ["Bir deneyimi anlatmak, en çok hangi ayrıntının duygusal iz bıraktığını ayırt etmeyi kolaylaştırır.","Talking through an experience can reveal the detail that left the strongest emotional impression."],
  ["Akıl bir açıklamayı yeterli bulsa bile duygu aynı hızda yatışmayabilir. Söylenecek söz ile hissedilen şey farklı zamanlarda netleşir.","An explanation can make sense before a feeling settles. Knowing what to say and knowing what one feels can come at different times."],
  ["Bir konuşmanın içeriğiyle duygusal tonu hafızada birbirini tamamlar. Duyguyu söze dökmek kolaylaşır.","The content and emotional tone of a conversation reinforce each other in memory. Feelings lend themselves readily to words."],
  ["Bir taraf yaşananı açıklamaya çalışırken diğeri önce anlaşılmak isteyebilir. Dinlemekle çözüm önermek arasındaki ayrım belirginleşir.","One side may seek an explanation while the other wants to feel heard. Listening and offering solutions serve different needs."]
 ],
 '13':[
  ["Sevgi gösterme biçimiyle güvende hissetme ihtiyacı aynı yerde buluşur. Karşılıklı özen, aidiyetin başlıca ifadelerinden biridir.","Affection and emotional security meet. Mutual care becomes one expression of belonging."],
  ["Küçük bir yakınlık göstergesi, söze dökülmesi zor bir duygunun paylaşılmasına alan açabilir.","A small gesture of affection can make it easier to share a difficult feeling."],
  ["Uyumu koruma isteği, kişinin kendi ihtiyacını söylemesini geciktirebilir. Görünürdeki huzurla iç rahatlığı aynı anda oluşmayabilir.","The wish to preserve harmony can delay the expression of a need. Outward peace and inner comfort may arrive at different times."],
  ["Yakınlık göstermek ve karşılık almak doğal bir akış kazanır. Güven duygusu bu alışverişle beslenir.","Giving and receiving affection flow easily together. The exchange strengthens a sense of security."],
  ["Çekici bulunan özelliklerle huzur veren özellikler farklılaşabilir. İlk beğeni ile kalıcı yakınlığın ölçüleri ayrışır.","What attracts attention and what feels reassuring can differ. Initial attraction and lasting closeness may rest on different qualities."]
 ],
 '14':[
  ["Duygunun ortaya çıkmasıyla harekete geçme dürtüsü arasındaki süre kısalır. Koruma isteği doğrudan davranışa yansıyabilir.","Feeling and action come close together. A protective impulse can find immediate expression."],
  ["Bir sıkıntı karşısında yapılabilecek somut bir şey bulmak duyguyu düzenlemeye yardımcı olabilir.","Finding a practical response to a difficulty can help settle the feeling behind it."],
  ["Hızlı bir tepki, altında yatan güven ihtiyacını gölgede bırakabilir. Duyguyu anlamak ile onu savunmak farklı hızlarda ilerler.","A quick reaction can obscure the need for security behind it. Understanding a feeling and defending it move at different speeds."],
  ["Bir ihtiyacı fark etmekten onun için adım atmaya geçiş kolaydır. Ay’ın koruyucu yönü Mars’ın hareketiyle karşılık bulur.","Recognising a need leads readily to action. The Moon’s protective symbolism finds expression through Mars."],
  ["Bir tarafın hemen harekete geçme isteği diğerinin önce güvende hissetme ihtiyacıyla karşılaşır. Zamanlama ilişkinin önemli bir parçasıdır.","One person’s urgency can meet another’s need to feel secure first. Timing becomes central to the exchange."]
 ],
 '15':[
  ["Duygusal doyum, sevincin ya da eldeki imkânların paylaşılmasıyla büyüyebilir.","Emotional satisfaction can grow through sharing good news or available resources."],
  ["Tanıdık bir destek, alışılmış çevrenin ötesine çıkmak için güven verebilir.","A familiar source of support can provide confidence to venture beyond familiar surroundings."],
  ["Bir yakınına destek olma isteği, taşınabilecek sorumluluğun sınırını aşabilir. Cömertlik ile kapasite arasındaki fark önem kazanır.","The wish to help someone can exceed the capacity to sustain that help. Generosity and available resources can diverge."],
  ["Farklı bir çevrede aidiyet kurabilme fikri, değişimle gelen belirsizliği hafifletir.","The prospect of finding a sense of belonging elsewhere softens the uncertainty of change."],
  ["Yakın çevreye bağlılık ile daha geniş bir hayatı keşfetme arzusu farklı yönlere çekebilir.","Attachment to familiar people can pull against the wish to explore a wider world."]
 ],
 '16':[
  ["Duygusal güveni sağlamakla sorumluluk almak birbirine yaklaşır. Özen, düzenli ve güvenilir bir tutum üzerinden ifade bulur.","Providing security and assuming responsibility converge. Care takes the form of consistency and dependability."],
  ["Küçük ama düzenli bir desteğin zaman içinde güven oluşturması bu açının temel fikridir.","The central theme is how modest but consistent support can build trust over time."],
  ["Güçlü durma beklentisi, desteğe ihtiyaç duyulduğunu söylemeyi zorlaştırabilir.","The expectation of staying strong can make it difficult to express a need for support."],
  ["Zor bir duygunun hemen çözülmesini beklemeden ona zaman tanımak, güvenin korunmasına yardımcı olur.","Allowing time for a difficult feeling to settle helps preserve trust."],
  ["Yakınlık arayışı ile görevlerin gerektirdiği mesafe iki taraf arasında gidip gelebilir.","The need for closeness and the distance required by duty may alternate between two people."]
 ],
 '17':[
  ["Güvende hissetmenin bir koşulu, yakınlık ile kişisel alan arasındaki mesafeyi özgürce ayarlayabilmek olabilir.","Feeling secure may depend on the freedom to adjust the distance between closeness and personal space."],
  ["Gündelik düzende küçük bir yenilik, duygusal canlılığı tazeleyebilir.","A small change in routine can renew emotional engagement."],
  ["Sürekliliğe ihtiyaç duyulan yerde değişim isteği de güçlenebilir. Aynı düzen hem güven hem sıkışmışlık hissi taşıyabilir.","A wish for change can grow within a need for continuity. The same routine can feel both safe and restrictive."],
  ["Tanıdık alışkanlıkları yeni koşullara uyarlamak, değişirken aidiyet hissini korumaya yardım eder.","Adapting familiar routines to new circumstances helps preserve belonging through change."],
  ["Birinin yakınlık ihtiyacıyla diğerinin yalnız kalma isteği farklı zamanlarda öne çıkabilir.","One person may seek closeness just as the other needs time alone."]
 ],
 '18':[
  ["Bir ortamın duygusal havasıyla kişisel izlenimler arasındaki sınır incelir. Anılar güçlü imgelerle birleşebilir.","The line between a shared atmosphere and a personal impression grows thin. Memories can become closely linked with imagery."],
  ["Bir imge ya da çağrışım, henüz adı konmamış bir duygunun anlaşılmasına aracılık edebilir.","An image or association can help bring an unnamed feeling into focus."],
  ["Belirsiz bir durumda sezilen duygu ile zihnin eksik kalan yerleri nasıl tamamladığı birbirine karışabilir.","In an uncertain situation, a sensed emotion can blend with the mind’s attempt to fill in missing information."],
  ["Duygusal tonu sezmekle onu hayal gücü aracılığıyla ifade etmek birbirini besler.","Sensitivity to emotional tone and imaginative expression reinforce each other."],
  ["Karşıdaki kişinin hissettikleriyle ona atfedilen duygular arasındaki fark, yakınlık içinde önem kazanır.","A close bond brings out the difference between another person’s feelings and those attributed to them."]
 ],
 '19':[
  ["Bağlanma ile kaybetme ihtimalinin uyandırdığı duygular aynı odakta yoğunlaşır.","Attachment and the feelings aroused by possible loss come into sharp focus together."],
  ["Eski bir duygunun kaynağını anlamak, bugünkü bir tepkinin anlamını değiştirebilir.","Tracing an old feeling to its source can change the meaning of a present reaction."],
  ["Yakınlığı korumak için belirsizliği bütünüyle ortadan kaldırma çabası, bağ üzerinde baskı yaratabilir.","Trying to remove every uncertainty in order to protect a bond can put pressure on it."],
  ["Güçlü bir duyguyla temas hâlinde kalabilmek, geçmiş deneyimlere yeni bir anlam vermeyi kolaylaştırır.","Staying with an intense feeling can make it easier to reinterpret earlier experiences."],
  ["Bir ilişkide güç dengesi değiştiğinde, güven ihtiyacı ile kontrol arzusu farklı taraflarda görünür olabilir.","As power shifts in a relationship, the need for trust and the wish for control can appear on different sides."]
 ],
 '23':[
  ["Bir fikrin nasıl söylendiği, taşıdığı anlamın parçası olur. Sözcük seçimi düşünceyle ilişki kurma biçimini birleştirir.","How an idea is expressed becomes part of its meaning. Word choice links thought with the way a connection is made."],
  ["Ortak bir beğeni üzerinden başlayan konuşma, farklı görüşlerin dile gelmesini kolaylaştırabilir.","A conversation grounded in a shared interest can make room for different views."]
 ],
 '24':[
  ["Düşünce daha biçimlenirken ona karşılık verme dürtüsü de doğar. Söz bir eylem biçimine dönüşebilir.","The impulse to respond arises as a thought takes shape. Speech itself can become a form of action."],
  ["Bir düşünceyi uygulamada sınamak, eksik kalan ayrıntıyı açığa çıkarabilir. Deneyim de fikrin bir sonraki biçimine yön verir.","Testing an idea in practice can reveal a missing detail. Experience then shapes the next version of the idea."],
  ["Cevap verme hızı, karşı tarafın sözünü tam olarak anlama ihtiyacının önüne geçebilir.","The speed of a reply can overtake the need to understand what the other person meant."],
  ["Bir işi açıklarken izlenen sıra ile uygularken izlenen sıra birbirini doğal biçimde tamamlar.","The sequence used to explain a task fits naturally with the sequence used to carry it out."],
  ["Bir fikre yöneltilen itiraz, o fikrin henüz açıkça söylenmemiş gerekçelerini ortaya çıkarabilir.","A challenge can bring the unspoken reasoning behind an idea to the surface."]
 ],
 '25':[
  ["Tek bir ayrıntıdan geniş bir sonuca ulaşma eğilimi öne çıkar. Bilginin ne anlama geldiği, kendisi kadar önemlidir.","One observation can lead towards a broad conclusion. The significance of information matters as much as its content."],
  ["Bir konuyu öğretmeye çalışmak, dağınık bilgileri birleştiren ana fikri bulmaya yardım eder.","Explaining a subject to someone else can reveal the principle linking scattered details."],
  ["Büyük resmi hızla kurmak, eldeki açıklamaya uymayan bir ayrıntının atlanmasına yol açabilir.","A broad explanation formed too quickly can leave an inconvenient detail out of view."],
  ["Somut bir örnekle genel bir ilke arasında gidip gelmek, karmaşık bilgiyi anlaşılır kılar.","Moving easily between a concrete example and a general principle makes complex information accessible."],
  ["Bir taraf ayrıntıların doğruluğuna odaklanırken diğeri bütünün anlamını korumaya çalışabilir.","One side may defend the accuracy of details while the other tries to preserve the meaning of the whole."]
 ],
 '26':[
  ["Düşünceye biçim vermekle onu sınamak aynı anda gerçekleşir. Bir cümle söylenmeden önce birçok ölçüden geçebilir.","Forming and testing a thought happen together. A sentence may pass through several checks before it is spoken."],
  ["Zor bir konuyu aşamalara ayırmak, onu hem öğrenmeyi hem başkasına aktarmayı kolaylaştırır.","Dividing a difficult subject into stages can make it easier both to learn and to teach."],
  ["Hata yapmama isteği, henüz oluşmakta olan bir düşünceyi dile getirmeyi geciktirebilir.","A wish to avoid error can delay the expression of an idea still taking shape."],
  ["Bilgiyi sıraya koyma alışkanlığı uzun süreli çalışmayı destekler. Yapı, düşüncenin akışını kolaylaştırır.","Organising information supports sustained study. A clear structure helps thought flow."],
  ["Beklenen eleştiri ile söylemek istenen düşünce iki ayrı ses hâline gelebilir. Kimin ölçüsünün belirleyici olduğu önem kazanır.","Anticipated criticism and the thought waiting to be expressed can become two distinct voices. Whose standards prevail matters."]
 ],
 '27':[
  ["Yeni bir bağlantı zihinde bir anda kurulabilir. Sonuca götüren adımları sonradan söze dökmek ayrı bir süreçtir.","A connection can appear all at once. Putting the steps behind it into words is a separate process."],
  ["Bir alanda öğrenilen yöntemin alışılmadık bir soruna uygulanması yeni bir çözüm yolu açabilir.","Applying a familiar method to an unfamiliar problem can open a fresh line of inquiry."],
  ["Yeni fikirlerin geliş hızı, bir açıklamayı başından sonuna kadar takip etmeyi güçleştirebilir.","The pace of new ideas can make it hard to follow one explanation through to its conclusion."],
  ["Birbirinden uzak görünen bilgiler arasında bağ kurmak, alışılmış açıklamanın dışında bir yol görmeyi kolaylaştırır.","Linking apparently distant observations makes it easier to see a way beyond a familiar explanation."],
  ["Yerleşik bir görüşü savunan biri ile onu sorgulayan biri arasındaki alışveriş, her iki görüşün de varsayımlarını görünür kılar.","An exchange between a defender and a critic of an established view can reveal the assumptions on both sides."]
 ],
 '28':[
  ["Bir düşünce önce bir görüntü ya da çağrışım olarak belirebilir. Onu sözcüklere aktarmak yorumun önemli bir parçasıdır.","A thought may first arrive as an image or association. The act of translating it into words is central here."],
  ["Yerinde bir benzetme, soyut bir düşünceyle tanıdık bir deneyim arasında köprü kurabilir.","An apt analogy can connect an abstract idea with a familiar experience."],
  ["Söylenen söz ile o sözden çıkarılan anlam birbirinden uzaklaşabilir. Belirsiz kalan bir ayrıntı, yorumu beklenmedik ölçüde etkileyebilir.","The words spoken and the meaning inferred can drift apart. One ambiguous detail may carry disproportionate weight."],
  ["Bir duyguyu taşıyan görüntü ile onu ifade eden sözcük arasında doğal bir akış kurulur.","The image that carries a feeling and the word that expresses it come together naturally."],
  ["Bir konuşmada açıkça söylenenlerle ima edildiği düşünülenler iki farklı anlatı oluşturabilir.","What was said and what was believed to be implied can become two accounts of the same conversation."]
 ],
 '29':[
  ["Bir açıklamanın gerisinde kalan nedenlere yoğunlaşma teması öne çıkar. İlk yanıt, daha derin bir sorgulamanın başlangıcı olabilir.","Attention turns to the causes behind an explanation. The first answer can be the start of a deeper inquiry."],
  ["Doğru noktaya yöneltilen kısa bir soru, uzun süre kapalı kalmış bir konunun konuşulmasını sağlayabilir.","A carefully placed question can open a subject that has long remained unspoken."],
  ["Bir çelişkiyi çözme isteği güçlendikçe konuşma karşı taraf için bir sorguya dönüşebilir.","As the drive to resolve an inconsistency grows, a conversation can begin to feel like an interrogation."],
  ["Farklı ayrıntılarda aynı örüntüyü görmek, bir sorunun kökenini anlaşılır biçimde açıklamaya yardım eder.","Recognising the same pattern in different details helps make the roots of a problem intelligible."],
  ["Bilgiyi elinde tutanla ona ulaşmaya çalışan arasındaki güç farkı konuşmanın yönünü belirleyebilir.","An imbalance of power between the person holding information and the one seeking it can shape a conversation."]
 ],
 '34':[
  ["Beğeni ile yakınlaşma isteği aynı anda görünür olur. Çekim, ilk adımın da kaynağıdır.","Attraction and the urge to approach arise together. Desire supplies the impulse to take the first step."],
  ["Ortak bir uğraş, karşılıklı ilgiyi davranışa dökmeyi kolaylaştırabilir.","A shared activity can make it easier to give mutual interest a tangible form."],
  ["Birine yaklaşma isteğinin hızı ile karşılıklı güvenin oluşma hızı farklı olabilir.","The desire to move closer can develop faster than mutual trust."],
  ["İlgi göstermekle karşı tarafın ritmini gözetmek kolayca bir arada yürür.","Expressing interest comes easily alongside sensitivity to the other person’s pace."],
  ["Çekimi başlatan girişkenlik, iki taraf da yön vermek istediğinde bir çekişme konusu olabilir.","The initiative behind an attraction can become a point of contention when both people want to lead."]
 ],
 '35':[
  ["Bir bağın değeri, birlikte mümkün görülenlerin genişliğiyle yakından ilişkilidir.","The value of a bond becomes closely linked with the possibilities imagined together."],
  ["Ortak zevklerin peşinden gitmek, yeni bir çevreyle tanışmaya ve karşılıklı öğrenmeye alan açabilir.","Following shared interests can introduce a wider circle and create opportunities to learn from one another."],
  ["Bir ilişkiye yüklenen beklentiler, henüz birlikte yaşanan deneyimin önüne geçebilir.","Expectations of a relationship can run ahead of the experience the two people have actually shared."],
  ["Bir tarafın gelişmesinden duyulan sevinç, ortak bir hedefe güveni pekiştirebilir.","Taking pleasure in one another’s growth can strengthen confidence in a shared aim."],
  ["Birlikte büyüme arzusu ile kişisel bir fırsatı değerlendirme isteği farklı yönlere çekebilir.","The wish to grow together can pull against the opportunity to pursue an individual path."]
 ],
 '36':[
  ["Yakınlık zamanla ve verilen sözlerin tutulmasıyla anlam kazanır. Sevginin sürekliliği bağlılığın bir ifadesidir.","Closeness gains meaning through time and promises kept. Consistency becomes an expression of affection."],
  ["Birlikte üstlenilen küçük bir sorumluluk, aradaki güveni somutlaştırabilir.","A modest shared responsibility can give trust a tangible form."],
  ["İncinmekten korunma isteği, yakınlık aranan anda mesafeli görünmeye yol açabilir.","Self-protection can create an impression of distance precisely when closeness is wanted."],
  ["Özenli ve tutarlı davranışlar, ilişkinin değişen koşullara uyum sağlamasını kolaylaştırır.","Consistent care helps a relationship adapt as circumstances change."],
  ["Yakınlık için ayrılan zaman ile başka sorumluluklara ayrılması gereken zaman karşı karşıya gelebilir.","Time set aside for intimacy can compete with the demands of other commitments."]
 ],
 '37':[
  ["Farklılık, çekimin doğrudan bir parçası olur. Bağ kurarken bağımsız kalabilmek özel önem kazanır.","Difference itself becomes part of attraction. Preserving independence within a bond carries particular weight."],
  ["Paylaşılan yeni bir deneyim, tanıdık birinin daha önce görülmemiş bir yönünü açığa çıkarabilir.","A new experience together can reveal an unfamiliar side of someone well known."],
  ["Yakınlığı koruyan alışkanlıklar zamanla özgürlük alanını daraltıyor gibi hissedilebilir.","Routines that sustain closeness may gradually come to feel restrictive."],
  ["Farklı ilgi alanları, birlikte geçirilen zamana yenilik taşıyabilir.","Separate interests can bring freshness to the time two people spend together."],
  ["Başlangıçta çekici gelen bağımsızlık, ortak bir düzen kurarken iki taraf için farklı anlamlar kazanabilir.","The independence that first drew two people together can take on different meanings when they build a shared routine."]
 ],
 '38':[
  ["Bir kişiye duyulan yakınlık ile onun temsil ettiği ideal iç içe geçebilir.","Affection for a person can become intertwined with the ideal they represent."],
  ["Sanat veya hayal gücü aracılığıyla paylaşılan bir duygu, doğrudan söylemenin zor olduğu bir yakınlığı ifade edebilir.","A creative exchange can communicate a feeling of closeness that is difficult to express directly."],
  ["İlişkinin taşıdığı potansiyel, bugün gerçekten karşılanan ihtiyaçların önüne geçebilir.","The promise of a relationship can overshadow the needs actually being met today."],
  ["Bir başkasının duygusal inceliklerini sezmek, yakınlığı küçük davranışlarla ifade etmeyi kolaylaştırır.","Sensitivity to emotional nuances helps affection find expression in small gestures."],
  ["İdeal bir birliktelik imgesi, iki kişinin birbirinden farklı beklentilerini görmeyi geciktirebilir.","An ideal image of partnership can delay recognition of differences in expectation."]
 ],
 '39':[
  ["Yakınlık ile duygusal yoğunluk aynı odakta birleşir. Savunmasız kalabilmek bağın anlamını derinleştirebilir.","Closeness and emotional intensity converge. Allowing vulnerability can deepen the meaning of a bond."],
  ["Zor bir konunun birlikte konuşulması, ilişkide güvene yeni bir zemin verebilir.","Talking through a difficult subject can give trust a new foundation."],
  ["Bağlılığı sınama isteği, güven ararken ilişkinin üzerindeki baskıyı artırabilir.","Testing a bond in search of reassurance can place it under greater strain."],
  ["Değişen koşullara rağmen yakınlığın yeniden biçim kazanmasına alan açılır.","Closeness can take a new form as circumstances change."],
  ["Güçlü bir çekimle başlayan bağda, kararları kimin etkilediği iki taraf için de önem kazanabilir.","In a bond marked by intense attraction, the balance of influence over decisions can become especially important."]
 ],
 '45':[
  ["Yeni bir olasılığa inanmak harekete geçme isteğini de büyütür. Bir girişimin kapsamı başlangıçtaki niyetin ötesine taşabilir.","Belief in a possibility strengthens the urge to act. An undertaking can expand beyond its original scope."],
  ["İlk adımın verdiği deneyim, daha büyük bir hedefin hangi kısmına ulaşılabileceğini gösterir.","Experience gained from a first step reveals which part of a larger ambition is within reach."],
  ["Başlangıçtaki coşku, eldeki zaman ve gücün izin verdiğinden daha fazlasını üstlenmeye yol açabilir.","Early enthusiasm can lead to commitments that exceed the time and energy available."],
  ["Bir amacın ulaşılabilir olduğuna güvenmek, gereken çabayı sürdürmeyi kolaylaştırır.","Confidence that an aim is attainable helps sustain the effort it requires."],
  ["Harekete geçmek isteyen tarafla hedefi büyütmek isteyen tarafın öncelikleri ayrışabilir.","The person ready to act and the person keen to expand the goal may have different priorities."]
 ],
 '46':[
  ["Harekete geçme isteği ile harcanacak gücü denetleme ihtiyacı birlikte çalışır. Başlangıç anı dikkatle seçilebilir.","The impulse to act comes together with the need to conserve effort. Timing the first move becomes important."],
  ["Çabayı belirli aşamalara bölmek, uzun süre emek isteyen bir işi yürütmeyi kolaylaştırır.","Dividing effort into stages can make a demanding task more manageable."],
  ["Hızlanma isteği bir sınıra çarptığında, engeli zorlamak ile gücü korumak arasında gerilim oluşur.","When an urge to accelerate meets a limit, pushing harder competes with conserving energy."],
  ["Tempoyu korumak ve gücü zamana yaymak dayanıklılığı destekler.","Maintaining a rhythm and distributing effort over time support endurance."],
  ["Birinin koyduğu sınır diğerinin harekete geçme isteğini keskinleştirebilir. Yetki ve zamanlama birlikte öne çıkar.","One person’s limit can sharpen another’s urge to act. Authority and timing come into focus together."]
 ],
 '47':[
  ["Başka bir yolun mümkün olduğunu görmek, alışılmış yöntemi hemen değiştirme dürtüsü yaratabilir.","Seeing a possible alternative can spark an immediate urge to change course."],
  ["Yeni bir yöntemi küçük ölçekte denemek, alışılmış bir engelin aşılmasını sağlayabilir.","A small trial of a new method can offer a way around a familiar obstacle."],
  ["Bir engeli hızla ortadan kaldırma isteği, birlikte hareket edenlerin yeni düzene uyum süresini kısaltabilir.","An urgent wish to clear an obstacle can leave little time for others to adjust."],
  ["Beklenmedik bir değişiklik karşısında hareket biçimini yenilemek kolaylaşır.","A sudden change can bring out an ability to improvise."],
  ["Aynı anda iki ayrı yön değişikliği gündeme geldiğinde, her iki tarafın bağımsız hareket ihtiyacı görünür olur.","Competing changes of direction can reveal how much autonomy each side needs."]
 ],
 '48':[
  ["Çabanın yönü, ilham veren bir hayale sıkıca bağlanabilir. Amaç bulanıklaştığında enerjinin nereye gittiği de belirsizleşir.","Effort can become closely tied to an inspiring vision. As the aim blurs, the direction of that energy can become less clear."],
  ["Sezilen bir ihtiyaca küçük bir eylemle karşılık vermek, bir ideali uygulanabilir hâle getirebilir.","A small response to a perceived need can turn an ideal into something practical."],
  ["Bir uğraşın sınırları belirsiz kaldığında emek artarken ilerlemeyi değerlendirmek zorlaşabilir.","When a task lacks clear boundaries, effort can increase even as progress becomes harder to judge."],
  ["Bir hareketi zihinde canlandırmak, onu uygularken ritim bulmayı kolaylaştırabilir.","Imagining a movement can make it easier to find its rhythm in practice."],
  ["Bir taraf eyleme hazırken diğerinin niyeti henüz netleşmemiş olabilir. Niyet ile harekete geçme zamanı ayrışır.","One person may be ready to act before the other has clarified an intention. Timing and motivation can diverge."]
 ],
 '49':[
  ["Tek bir amaç çevresinde yoğunlaşan çaba, sürecin gidişatını değiştirme isteğiyle birleşir.","Concentrated effort merges with a desire to alter the course of events."],
  ["Bir sorunun en etkili müdahale noktasını bulmak, küçük bir adımın sonucunu büyütebilir.","Identifying a point of leverage can magnify the effect of a small intervention."],
  ["Direnç arttıkça harcanan güç de artabilir. İşi bitirme amacıyla geri adım atmama isteği birbirine karışabilir.","Resistance can provoke greater effort. Completing the task can become entangled with refusing to yield."],
  ["Yoğun bir çabayı sonuca en fazla etki edecek noktaya yöneltmek kolaylaşır.","Intense effort can be directed towards the point where it makes the greatest difference."],
  ["Yetki çekişmesi, başlangıçta iki tarafı harekete geçiren ortak amacı geri plana itebilir.","A struggle for control can eclipse the goal that originally brought both sides into action."]
 ],
 '56':[
  ["Bir fırsatın kapsamı ile onu sürdürecek düzen aynı anda düşünülür. Genişleme kendi sınırlarını da gündeme getirir.","An opportunity and the structure required to sustain it come into focus together. Growth brings its own limits into view."],
  ["Daha önce küçük ölçekte sınanmış bir yöntem, yeni bir fırsatın değerlendirilmesine zemin hazırlayabilir.","A method tested on a small scale can provide a foundation for a new opportunity."],
  ["Daha geniş bir hedefe yönelme isteği ile mevcut düzeni güvenceye alma ihtiyacı yarışır.","Ambition to expand competes with the need to secure what is already in place."],
  ["Gerçekçi bir zaman planı, uzun vadeli bir hedefe duyulan güveni besler.","A realistic timetable helps maintain confidence in a long-term goal."],
  ["Bir taraf fırsatları genişletirken diğeri uygulanabilir sınırları koruyabilir. İki rol birbirine ihtiyaç duyar.","One side may open possibilities while the other protects practical limits. Each role needs the other."]
 ],
 '57':[
  ["Yeni bir bakış açısı, önceden mümkün görülmeyen seçenekleri bir anda görünür kılabilir.","A fresh perspective can suddenly reveal options that previously seemed out of reach."],
  ["Farklı çevrelerden gelen fikirlerin buluşması öğrenme alanını genişletir.","An exchange between different circles can open new ground for learning."],
  ["Bir fırsatın sıra dışı oluşu, mevcut hedeflerle ne kadar uyuştuğunu değerlendirmeyi güçleştirebilir.","The novelty of an opportunity can obscure how well it fits existing aims."],
  ["Alışılmış bir düşünceyi değiştirmek, daha geniş bir dünya görüşüne geçişi kolaylaştırır.","Revising a familiar idea can open the way to a broader worldview."],
  ["Beklenmedik bir itiraz, uzun süredir savunulan bir görüşün dayandığı varsayımları açığa çıkarabilir.","An unexpected challenge can reveal assumptions behind a long-held belief."]
 ],
 '58':[
  ["Bir ideale duyulan inançla geleceğe dair hayaller birbirini büyütür. Ortak bir anlam arayışı öne çıkar.","Faith in an ideal and visions of the future amplify one another. A shared search for meaning comes into focus."],
  ["Birlikte yürütülen bir çalışma, ortak bir idealin gündelik hayattaki karşılığını gösterebilir.","A shared undertaking can reveal how a common ideal translates into daily life."],
  ["Bir sonucun gerçekleşmesini çok istemek, küçük bir işarete gereğinden fazla anlam yüklemeye yol açabilir.","A strong wish for an outcome can lead to reading too much into a small sign."],
  ["Ortak bir umut, farklı deneyimlerden gelen kişilerin birbirini anlamasını kolaylaştırabilir.","A common hope can foster understanding across different experiences."],
  ["Başkasının sunduğu ideal ile kişinin kendi inançları arasındaki ayrım ilk bakışta görünmeyebilir.","The distinction between an ideal presented by another person and one’s own beliefs can take time to emerge."]
 ],
 '59':[
  ["Bir görüşün doğruluğuna duyulan inanç, kararları etkileme isteğini de güçlendirebilir.","Conviction in an idea can strengthen the desire to influence decisions."],
  ["Bir yapının nasıl işlediğini anlamak, daha geniş bir amaç için kullanılabilecek imkânları açığa çıkarır.","Understanding how a system operates can reveal resources available for a wider purpose."],
  ["Bir amacın önemine duyulan güçlü inanç, başkalarının çekincelerine yeterince yer bırakmayabilir.","Strong conviction in a cause can leave little room for other people’s reservations."],
  ["Bir değişimin daha geniş bir çevreye nasıl yarar sağlayabileceğini görmek kolaylaşır.","The wider benefits of a change can come into view more readily."],
  ["Bir ilkeyi savunmak ile etkili bir çevrenin sunduğu imkânları korumak farklı seçimler gerektirebilir.","Defending a principle and retaining opportunities offered by influential people may call for different choices."]
 ],
 '67':[
  ["Bir düzeni koruma ve yenileme sorumlulukları aynı dönemde bir araya gelir.","Preserving a structure and renewing it become responsibilities of the same period."],
  ["Yerleşik deneyim, bir yeniliğin önce sınırlı bir alanda denenmesine imkân verebilir.","Established experience can give an innovation a place to be tested."],
  ["Sürekliliği güvenceye alan kurallar, değişim hızlandığında bir engel gibi görünebilir.","Rules that preserve continuity can feel restrictive as change gathers pace."],
  ["Yeni bir yöntemi yerleşik bir yapıya uyarlamak, yeniliğe kalıcılık kazandırabilir.","Adapting a new method to an established structure can give innovation staying power."],
  ["Bir tarafın güvence saydığı sınır, diğer tarafın bağımsızlık ihtiyacıyla çatışabilir.","A boundary that reassures one side may restrict the independence sought by the other."]
 ],
 '68':[
  ["Bir idealin somut bir yapıya dönüşmesi ile mevcut sınırların çözülmesi aynı dönemde öne çıkabilir.","An ideal taking tangible form can coincide with the dissolution of existing boundaries."],
  ["Hayal edilen bir düzenin küçük bir parçasını uygulamak, idealin sürdürülebilir yönünü gösterebilir.","Putting one part of a vision into practice can reveal what is sustainable."],
  ["Bir idealin çekiciliği, onu hayata geçirmek için gereken koşulları gölgeleyebilir. Beklenti ile uygulanabilirlik arasındaki gerilim burada belirginleşir.","The appeal of an ideal can overshadow the conditions required to realise it. Expectations and feasibility can diverge."],
  ["Soyut bir fikri düzenli bir uygulamaya dönüştürmek görece kolaylaşır.","An abstract idea can find expression in a sustainable practice."],
  ["Kuralların açık olmasıyla özel koşullara esneklik tanınması farklı tarafların önceliği hâline gelebilir.","One side may value clear rules while the other seeks flexibility for individual circumstances."]
 ],
 '69':[
  ["Baskı altında hangi yapıların ayakta kalabildiği ve hangilerinin kökten değiştiği önem kazanır.","Pressure reveals which structures can endure and which undergo fundamental change."],
  ["Mevcut bir yetki alanı, derin bir değişimin ilk adımına imkân verebilir.","Existing authority can provide a starting point for substantial reform."],
  ["Yerleşik bir yapı değişime direndikçe arka plandaki güç ilişkileri daha belirgin hâle gelebilir.","Resistance to change can expose the power relations behind an established structure."],
  ["Kapsamlı bir dönüşümü aşamalara bölmek kalıcı sonuçlara ulaşmayı kolaylaştırabilir.","Dividing a major transformation into stages can support lasting results."],
  ["Resmî sorumluluk ile kararları fiilen etkileyen güç farklı ellerde toplanabilir.","Formal responsibility and effective influence may rest in different hands."]
 ],
 '78':[
  ["Yenilik ile ortak hayaller aynı dönemin kültürel arayışında birleşir.","Innovation and shared visions converge in the cultural concerns of a period."],
  ["Yeni ifade araçları, ortak bir idealin farklı çevrelere ulaşmasına yardım edebilir.","New forms of expression can carry a shared ideal across communities."],
  ["Bir yeniliğe yüklenen umut, değişimin gerçek etkileriyle çatışabilir.","Hopes invested in innovation can conflict with its actual effects."],
  ["Hayal gücü ve yenilik, bir dönemin kültüründe birbirine ifade alanı açabilir.","Imagination and innovation can give each other room in the culture of a period."],
  ["Bir topluluğa özgürlük hissi veren gelişme, bir başkasında ortak anlamın kaybolduğu duygusunu uyandırabilir.","A change experienced as liberation by one group may feel like a loss of shared meaning to another."]
 ],
 '79':[
  ["Özgürleşme arayışı ile güç dengelerinin yeniden kurulması aynı tarihsel döngüde buluşur.","The search for freedom coincides with a redistribution of power."],
  ["Yeni örgütlenme biçimleri, karar süreçlerine daha önce katılamayan çevrelere alan açabilir.","New forms of organisation can give previously excluded groups a voice in decisions."],
  ["Köklü bir değişim talebi yerleşik gücün direnciyle karşılaşabilir.","Demands for fundamental change can encounter resistance from established power."],
  ["Yeni yöntemlerin benimsenmesi, karar yetkisinin kimde olduğunu zaman içinde değiştirebilir.","The gradual adoption of new methods can shift who holds authority."],
  ["Bağımsızlık arayanlarla mevcut gücü koruyanlar birbirlerini daha keskin tutumlara itebilir.","Groups seeking autonomy and those defending established power can push each other towards sharper positions."]
 ],
 '89':[
  ["Ortak imgelerin ve inançların derin biçimde değiştiği uzun bir döngüyü simgeler.","This symbolises a long cycle of change in shared beliefs and imagery."],
  ["Kolektif ideallerin yavaşça dönüşmesi ve bu değişimin kültüre yerleşmesi uzun yıllara yayılır.","The gradual transformation of collective ideals can take many years to become embedded in culture."],
  ["Bir dönemin idealleriyle o idealleri biçimlendiren güçler arasındaki çelişki belirginleşebilir.","A period’s ideals can come into conflict with the forces shaping them."],
  ["Ortak hayallerdeki değişim, kültürel yapılara yavaş ve kesintisiz biçimde yansıyabilir.","Changes in collective imagination can gradually find their way into cultural structures."],
  ["Bir dönemin ortak umutları ile onları yönlendirmek isteyen güçler karşıt uçlarda yer alabilir.","Collective hopes can stand in opposition to the powers seeking to direct them."]
 ]
};
export function aspectReading(a,b,angle,en){
 const key=String(Math.min(a,b))+Math.max(a,b);
 return readings[key]?.[[0,60,90,120,180].indexOf(angle)]?.[+en];
}
