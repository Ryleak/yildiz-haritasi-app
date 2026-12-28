import {sign} from './evidence.js';
const examples={
 "14": [
  "{a} yorucu bir günü anlatırken {b} hemen sorunu çözmeye girişebilir. Örneğin işteki bir sıkıntıya verilen ilk tavsiye, hikâyeyi yarıda kesebilir. “Bir şey yapmamı ister misin, biraz dinleyeyim mi?” sorusu hızınızı birbirine yaklaştırır.|As {a} describes a hard day, {b} can rush to solve it. Early advice about work can cut a story short. Ask if listening or action would be welcome.",
  "{b} bir işe el attığında {a} dinlenmek için alan bulabilir. Biriken işi sessizce üstlenmek kadar neyin yarına kalabileceğini fark etmek de kıymetli. Akşamı kurtaran yardımın hangisi olduğunu ertesi gün birbirinize söyleyin.|When {b} takes action, {a} can find room to rest. Knowing what can wait matters as much as taking over a task. Share what actually helped the next day."
 ],
 "16": [
  "{a} henüz günün etkisinden çıkamamışken {b} yapılacakları sıralayabilir. Pratik bir hatırlatma böyle bir anda eleştiri gibi duyulabilir. Önce neyin acil olduğunu ayırın ve gerisini dinlendikten sonra ele alın.|Before {a} has unwound, {b} can start listing tasks. A reminder can sound critical then. Separate urgent matters and leave the rest until later.",
  "{b} günün kalanını öngörülebilir kıldığında {a} daha kolay gevşeyebilir. Akşam kimin hangi işi bitireceğinin belli olması tekrar tekrar sorma ihtiyacını azaltır. İkinizin de kesintisiz dinleneceği bir aralık bırakın.|Predictability from {b} can help {a} unwind. Knowing who will finish each task reduces checking. Protect uninterrupted rest for both."
 ],
 "24": [
  "{a} bir ihtimali sesli düşünürken {b} bunu hemen uygulama çağrısı gibi duyabilir. Tartışma, fikir henüz tamamlanmadan nasıl yapılacağına kayabilir. “Şu an seçenek arıyorum” diye başlamak karar baskısını azaltır.|While {a} explores a possibility aloud, {b} can hear a call to action. The conversation jumps to logistics too soon. Saying that you are exploring options eases pressure.",
  "{a} sorunu tarif ettiğinde {b} sınanabilecek bir çözüm önerebilir. Özellikle iki yol arasında kaldığınızda bu iş bölümü işe yarar. Hangi sonucu görürseniz fikrinizi değiştireceğinizi baştan konuşun.|When {a} defines the problem, {b} can offer a trial. This helps when torn between two paths. Decide what result would change your minds."
 ],
 "26": [
  "{a} ilk fikrini paylaştığında {b} eksik noktaları hemen görebilir. Sorular daha en başta gelirse önerinin reddedildiği sanılabilir. Önce fikrin korunmaya değer kısmını söyleyin, ardından tek bir itirazı ele alın.|When {a} shares a first idea, {b} can spot gaps. Early questions can sound like rejection. First name what is worth keeping and then raise one concern.",
  "{a} dağınık düşünceleri söze dökerken {b} konuşmanın hangi karara bağlandığını hatırlatabilir. Konu yeniden açıldığında neyin gerçekten değiştiğini bulmanız kolaylaşır. Konuşmayı kapatmadan yalnızca açık kalan soruyu not edin.|As {a} puts thoughts into words, {b} can recall earlier agreements. This helps identify what changed. Note the one question still open."
 ],
 "34": [
  "{b} bir buluşma teklif ettiğinde {a} henüz nasıl hissettiğini anlamaya çalışabilir. Davetteki heyecanı hemen bir cevaba bağlamak, düşünmek isteyen kişiyi aceleye getirir. Bir teklifin açık kalabileceği zamanı birlikte seçin.|When {b} suggests a date, {a} can still be sorting out feelings. The excitement of an invitation can rush a reply. Agree how long the offer stays open.",
  "{b} bir fikri ortaya attığında {a} onu ikinize özel kılacak ayrıntıyı kolayca bulabilir. Bir yürüyüş önerisinin sevdiğiniz bir semti yeniden keşfetmeye dönüşmesi gibi. Sonraki buluşmada daveti yapanla ayrıntıyı seçen yer değiştirsin.|When {b} proposes an idea, {a} can add a personal touch. A walk becomes a chance to rediscover a favourite street. Switch the roles of inviting and choosing details next time."
 ],
 "36": [
  "{a} bir jest yaparken {b} henüz yetişmesi gereken işleri düşünüyor olabilir. Teşekkürün gecikmesi, gösterilen özenin görülmediği izlenimini yaratabilir. Meşgulken bile tam olarak neyin hoşunuza gittiğini söylemek bu boşluğu kapatır.|While {a} offers affection, {b} can still be thinking about deadlines. A late thank-you can look like indifference. Even when busy, name the detail you appreciated.",
  "{a} küçük bir isteğini dile getirdiğinde {b} onu günler sonra bile hatırlayabilir. Bir defalık ilginin düzenli bir alışkanlığa dönüşmesi yakınlığı güçlendirir. Arada alışkanlığın hâlâ ikinize de iyi gelip gelmediğini sorun.|When {a} mentions a small wish, {b} can remember it days later. Turning care into a habit builds closeness. Occasionally check that the habit still feels welcome."
 ],
 "45": [
  "{b} ortak bir hedefin imkânlarını gördükçe {a} hemen harekete geçmek isteyebilir. Böyle anlarda ikiniz de hazırlığın kime kalacağını atlayabilirsiniz. Yeni bir söz vermeden önce mevcut planınızdan ne çıkaracağınızı belirleyin.|As {b} sees possibilities, {a} can rush ahead. Both can overlook the preparation. Before committing, decide what to drop.",
  "{b} daha geniş bir ihtimali gösterdiğinde {a} bunu denenebilir bir adıma çevirebilir. Birlikte öğrenmek istediğiniz bir şey için önce tek bir ders seçmek buna örnek. Sonraki kararı deneyimden ne aldığınızı karşılaştırdıktan sonra verin.|When {b} sees a wider possibility, {a} can turn it into a trial. Choose one lesson in a shared interest. Compare what each gained before deciding to continue."
 ],
 "46": [
  "{a} başlamak için hazır olduğunda {b} önce yükün nasıl paylaşılacağını bilmek isteyebilir. Örneğin uzun sürecek bir işi kabul etmekle onu her hafta yürütmek farklı emek ister. İlk günün ve son haftanın sorumluluklarını ayrı konuşun.|While {a} feels ready to start, {b} can need clarity about workload. Accepting a project differs from keeping it running. Discuss the first day and last week separately.",
  "{a} ilk adımı atarken {b} bunun sürdürülebilmesi için gereken zamanı hesaplayabilir. Bir hedefi takvime yerleştirdiğinizde bu fark avantaj sağlar. Gidişatı değerlendirme görevini hep aynı kişiye bırakmayın.|As {a} starts, {b} can budget time to sustain the effort. This helps schedule a goal. Take turns checking the results."
 ]
};

// The first digit owns the first role, irrespective of input order.
const endings=[
 "Eşinizin eskiden hoşlandığı bir jestin bugün de aynı etkiyi yaratıp yaratmadığını son örnek üzerinden konuşun.|Check a recent gesture with your spouse to see if an old favourite still feels welcome.",
 "Evde dinlenmeye ayrılan süreyi ikinizin de kullanabildiği bir akşamın nasıl geçtiğini hatırlayın.|Recall an evening at home when you both had time to rest.",
 "Bir sonraki anlaşmazlıkta önce eşinizin hangi kısmı hâlâ konuşmak istediğini sorun.|Next time ask which part your spouse still wants to discuss.",
 "Bu sorumluluk bir ay sürse evinizde hangi işi yeniden bölüşmeniz gerekeceğini birlikte hesaplayın.|If this lasted a month, which household duty would you need to redistribute?",
 "Partnerinize bir sonraki buluşmada neyi tekrar yaşamak istediğinizi bir anıyla anlatın.|Tell your partner about one moment you want to recreate on your next date.",
 "Görüşeceğiniz gün yorulduğunuzda planı hafifletmenin ikinize de uyacak bir yolunu bulun.|Agree on a lighter version of a date for tiring days.",
 "Partnerinizle hangi konuyu mesajlaşmayı bırakıp yüz yüze konuşmak istediğinizi belirleyin.|Choose a subject to move from messages to a conversation in person.",
 "Ortak bir takvim yaparken ilişkinin dışında sürdürmek istediğiniz planları da hesaba katın.|When planning together, include commitments outside your relationship.",
 "Tanışmayı sürdürmek istiyorsanız bir daveti ertelediğinizde de aynı özeni görüp görmediğinize bakın.|If you wish to keep meeting, notice how a postponed invitation is received.",
 "Bu kişinin yanında keyifsiz olduğunuzu saklamadan da rahat edip edemediğinize bakın.|Notice if you can have a low day around this person without hiding it.",
 "Birini tanırken anlaşamadığınız bir noktayı açık bırakabilmek de size konuşma biçiminiz hakkında bilgi verir.|Leaving a difference unresolved can reveal how you communicate while getting acquainted.",
 "Henüz birbirinize söz vermeden küçük bir planı nasıl paylaştığınızı gözlemleyin.|Observe how you share a small plan before making commitments."
];
export function interaction(cross,index,names,en,mode){
 const keys=[['34','36'],['14','16'],['24','26'],['46','45']][index];
 const key=(p,q)=>String(Math.min(p,q))+Math.max(p,q);
 const contact=cross.filter(([a,b])=>keys.includes(key(a,b))).sort((a,b)=>a[3]-b[3])[0];
 if(!contact)return '';
 const [p,q,k]=contact;
 const hard=k===90||k===180||k===0&&[4,6].includes(Math.max(p,q));
 const scene=examples[key(p,q)][hard?0:1].split('|')[+en];
 const context=['married','dating','single'].indexOf(mode);
 const result=context<0?scene:scene.slice(0,scene.lastIndexOf('. ')+2)+endings[context*4+index].split('|')[+en];
 const roles=p<q?{a:names[0],b:names[1]}:{a:names[1],b:names[0]};
 return result.replace(/\{([ab])\}/g,(_,id)=>roles[id]);
}

const differences={
 '00':'İkinizi de yeni bir başlangıç heyecanlandırıyorsa ilk heves azaldığında kimin geri döndüğü bağın devamı açısından önemli.|When fresh starts excite both of you, notice who returns after the first excitement fades.',
 '01':'İçinizden biri yeniliğin heyecanına, diğeri sonucunun kalıcı olmasına bakıyor. Bir denemenin ne kadar süreceğini bilmek bu iki isteği bir araya getirir.|One values novelty and the other lasting results. A trial with a clear length can serve both.',
 '02':'Bir fikir ortaya atıldığında biriniz deneyerek, diğeriniz konuşarak ilerlemek istiyor. En iyi işleyen yol küçük bir denemenin ardından fikri yeniden tartmak.|One explores by doing and the other by talking. Revisit an idea after a small trial.',
 '03':'Cesaret vermek için söylenen bir söz, anlaşılmak isteyen kişiye acele ettiriliyormuş gibi gelebilir. Aranızdaki yakınlık, beklemenin de destek sayıldığı anlarda belirginleşiyor.|Encouragement can feel rushed to someone seeking understanding. Waiting can be a form of support too.',
 '11':'İkinizin de emek verdiği şeylerden vazgeçmekte zorlanmanız, artık size iyi gelmeyen bir alışkanlığı sürdürmenize yol açabilir.|Shared respect for past effort can keep an outdated habit in place.',
 '12':'Biriniz somut bir sonuç gördüğünde, diğeriniz yeni bir bakış kazandığında birlikte geçen zamanı değerli buluyor. İkinizin de fikrini değiştiren bir deneyim sizi yakınlaştırabilir.|One values a tangible result and the other a new perspective. An experience that changes both minds can bring you closer.',
 '13':'Biriniz desteğini işe el atarak, diğeriniz duyguyu paylaşarak gösteriyor. Özellikle bir aksilikte, sessizce yapılan yardımla söylenen sözün birbirini tamamlaması önemli.|One helps by doing and the other by sharing feelings. Quiet help and spoken care can complement each other in a setback.',
 '22':'Yeni bir konuya geçmek ikinize de kolay geldiğinde bir önceki sohbetin sizde nasıl bir iz bıraktığı gözden kaçabilir.|When moving to a new subject comes easily to both, the effect of the previous conversation can go unnoticed.',
 '23':'Biriniz anlattıkça ne hissettiğini daha iyi anlıyor, diğeriniz ne hissettiğini anlayınca konuşmaya hazır oluyor. Aynı anda açılmayı beklememek size iyi gelebilir.|One understands feelings through talking and the other talks after understanding. Allow different starting times.',
 '33':'Birbirinizin ruh hâlini hızla fark ettiğinizde sebebini de bildiğinizi sanabilirsiniz. Bir tahmini soru olarak dile getirmek yanlış anlaşılmayı erkenden önler.|Noticing each other’s mood can create confidence about its cause. Turn a guess into a question.'
};
export function commonGround(a,b,en){
 const key=[a,b].map(v=>sign(v.x[0])%4).sort().join('');
 return differences[key].split('|')[+en];
}
