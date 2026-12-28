import {houseAt} from './periods.js';
import {fold} from './search.js';
import {natalQuestions} from './natal-questions.js';
import {pairQuestions} from './pair-questions.js';
import {contextQuestions} from './context-questions.js';
import {owner,sign} from './evidence.js';
import {crossAspects} from './synastry.js';

// Each leaf is one answer to a specific choice. No report paragraphs are used.
const topics=[
 {
  label:'Bir iş teklifini nasıl tartayım?|How should I weigh a job offer?',
  factors:[[9,0],[5,6],[1,3]],
  choices:[
   ['İki teklif arasında kaldım|I have two offers',
    'İki işten hangisinde bir yıl sonra kendi başına daha zor bir karar alabileceğine bak. Unvan değiştiği hâlde her adımda onay beklemek seni çabuk yorar. Görüşmede, o işi yapan birinin geçen hafta kendi başına aldığı bir kararı sor. Verilen örnek sana yetkinin sınırını gösterir.|Compare the decisions you could make independently a year into each job. A new title loses its appeal if every step needs approval. Ask for a decision someone in the role made independently last week. The example reveals the actual scope.',
    'Kararı iki sıradan iş günü üzerinden ver. Bir işin en heyecanlı projesi, her hafta tekrarlanan toplantıların ve bölünen çalışma saatlerinin etkisini gizler. İki ekipten de son yoğun günlerini anlatmalarını iste. Hangi düzende işini eve taşımadan bitirdiğini düşünmek seçimi kolaylaştırır.|Compare two ordinary working days. An exciting flagship project can hide the effect of constant interruptions. Ask both teams to describe a recent busy day. Notice where you could finish your work without bringing it home.',
    'İki teklifin de sana bıraktığı zamanı ve geliri aynı döneme göre karşılaştır. Yol, hazırlık ve işten sonra gelen talepler bir araya gelince ilk bakışta yüksek görünen ücretin anlamı değişir. Özellikle hangi işlerin ücrete dahil olduğunu yazılı sor. Pazarlıkta hangi koşulun senin için değer taşıdığını böyle görürsün.|Compare the time and income left by each offer over the same period. Travel, preparation and requests after hours can change the appeal of a higher figure. Ask in writing which tasks the fee covers. That tells you which condition is worth negotiating.'],
   ['Mevcut işimde kalmayı düşünüyorum|I am considering staying',
    'Kalmaya karar vermeden önce şu anki işinde sana bir sonraki adımı atma fırsatı verecek tek bir sorumluluk seç. Bunu kimin devredebileceğini ve ne zaman başlayacağını konuş. “İleride bakarız” cevabı ile tarihi belli küçük bir deneme arasında önemli bir fark var. Değerlendirmeni somut teklife göre yap.|Choose one responsibility that would let you grow in your current job. Ask who can hand it over and when. A small trial with a date gives you different evidence from an indefinite assurance. Base the choice on what is actually offered.',
    'Aynı işin daha iyi bir düzen içinde seni hâlâ tatmin edip etmeyeceğini sınayabilirsin. Haftanın en çok bölündüğün saatini bulup bir süre toplantısız geçirmeyi öner. O saat geri geldiğinde işten aldığın keyif de dönüyorsa neyin değişmesi gerektiği netleşir.|Test whether the same job would suit you under better conditions. Find the most interrupted hour of the week and try protecting it from meetings. If the pleasure returns with that hour, you have identified a specific change worth asking for.',
    'Son ücret görüşmenden beri üstlendiğin işleri ilk görev tanımınla karşılaştır. Bir kerelik yardım diye başlayan hangi işi bugün düzenli yapıyorsun? Görüşmeye o işin sonucunu ve aldığı zamanı götür. Böylece kalmak için beklediğin karşılığı somut biçimde anlatırsın.|Compare the work you do now with the responsibilities at your last pay review. Which one-off favour is now routine? Bring the result and time cost of that work to the conversation. That makes your terms for staying concrete.']
  ]
 },
 {
  label:'Kendi planlarım neden hep erteleniyor?|Why do my own plans keep slipping?',
  factors:[[2,2],[10,1],[11,6]],
  choices:[
   ['Başlamakta zorlanıyorum|Getting started is hard',
    'Bir sonraki adımı tarif etmek yerine konu hakkında yeni şeyler okumaya dönüyorsan, hazırlık çalışmanın yerini alıyor. Bugün üretmek istediğin küçük bir sonucu seç. Örneğin bir sayfa daha araştırmadan önce üç cümlelik bir taslak yaz. Taslaktaki boşluk sana gerçekten hangi bilgiye ihtiyaç duyduğunu söyler.|If you keep reading instead of naming the next step, preparation is taking over. Choose a small result for today. Draft three sentences before opening another source. The gap in that draft tells you what you actually need to learn.',
    'Bir arkadaşınla yaptığın plana yetişirken kendi başına yapacağın işi sürekli ileri atıyorsan, sana yardımcı olan şey birinin seni beklemesi. Güvendiğin biriyle aynı saatte ayrı işler üzerinde çalışmayı dene. Bitirince ne kadar yol aldığınızı paylaşın. Sorumluluk duygunu kendi planın için de kullanmış olursun.|If you keep plans with friends but postpone personal ones, having someone expect you is useful. Work on separate tasks at the same time with a friend. Compare progress afterwards. This puts your sense of responsibility to work for your own plans.',
    'Kendine ayırdığın işi hep günün sonuna bırakıyorsan başlamak için gereken dikkati o saate kadar tüketiyorsun. Dinlenme ihtiyacını ertelemeden küçük bir deneme yap. En dinç olduğun saatin ilk on dakikasını bu işe ayır. Aynı işin farklı bir saatte nasıl hissettirdiğine bak.|Leaving a project until the end of the day can use up the attention you need to begin. Keep your rest and change the timing. Give it the first ten minutes of your most alert hour. Notice how the same task feels then.'],
   ['Başlıyorum ama yarım kalıyor|I start but lose momentum',
    'Bir işin ortasında aklına yeni bir fikir geldiğinde ilk taslağı baştan kurmak isteyebilirsin. Yeni fikri ayrı bir yere kaydet ve mevcut sürüm için bir bitiş ölçüsü belirle. Önce o ölçüye ulaş. İki sürümü ancak elinde tamamlanmış bir iş varken sağlıklı karşılaştırırsın.|A new idea halfway through can make you restart. Save it separately and decide what counts as finished for the current version. Reach that point first. A complete draft gives you something real to compare with the alternative.',
    'Başkalarına söz verdiğin işler araya girdikçe kendi planına geri dönmek zorlaşıyor. Bir sonraki yardım isteğinde önce o işin gerçekten ne zamana yetişmesi gerektiğini sor. Her isteğin hemen karşılanması gerekmediğini gördüğünde başladığın işi bitirmek için yer açılır.|Other people’s requests make it hard to return to your own work. Ask when the next favour actually needs to be done. Once you know which requests can wait, you have room to finish what you started.',
    'Bir işi bıraktığında bütün ayrıntılarını zihninde tutmaya çalışmak yorucu. Tekrar başlamak için önce nerede kaldığını hatırlaman gerekiyor. Ara vermeden önce bir sonraki hareketi tarif eden tek satır bırak. Geri döndüğünde planı baştan kurmadan devam edersin.|Holding every detail in mind between sessions is tiring. Returning means first remembering where you left off. Before a break, write one line describing the next physical step. You can resume without reconstructing the plan.']
  ]
 },
 {
  label:'Konuşma neden çıkmaza giriyor?|Why does the conversation stall?',
  pairs:[[2,4],[2,1],[2,6]],
  choices:[
   ['Konuşurken sözümüz kesiliyor|We interrupt each other',
    'İtirazı duyar duymaz cevabı vermek ikinize de zaman kazandırıyor gibi görünür. Oysa cümlenin sonundaki gerekçeyi kaçırınca aynı tartışmayı baştan yaparsınız. Söz alan kişi önce diğerinin hangi noktaya itiraz ettiğini kendi sözleriyle anlatsın. Yanlış anlaşılan yer daha savunmaya geçmeden ortaya çıkar.|Answering the instant you hear an objection feels fast. Missing the reason at the end of the sentence costs you another round. Before replying, restate the objection in your own words. Misunderstandings surface before either of you has to defend a position.',
    'Biriniz yaşadığını anlatırken diğeri onu rahatlatmak için araya giriyor. “O kadar kötü geçmemiş” gibi iyi niyetli bir söz, anlatan kişiye henüz duyulmadığını hissettirir. Önce hikâyenin nerede zorlaştığını sorun. Cevap bitince desteğin nasıl karşılandığını daha iyi görürsünüz.|One person steps in to comfort the storyteller. Saying it went better than they think can leave them feeling unheard. First ask where it got difficult. Letting them finish helps you understand what comfort would mean.',
    'Ayrıntıyı düzeltme isteği konuşmanın ana konusunu geride bırakıyor. Günün salı mı çarşamba mı olduğunu tartışırken neden buluşamadığınızı unutuyorsanız önce üzerinde anlaştığınız kısmı söyleyin. Sonra yalnızca kararı değiştirecek ayrıntıyı kontrol edin. Böylece konuşma gereksiz bir sınava dönüşmez.|Correcting details can displace the main issue. If a discussion of a missed meeting turns into a debate over Tuesday or Wednesday, name the facts you agree on. Check only the detail that changes your decision. That keeps the conversation from feeling like a test.'],
   ['Birimiz susuyor|One of us goes quiet',
    'Biriniz hızla cevap aradıkça diğerinin sözünü toparlaması zorlaşıyor. Üst üste sorular geldiğinde kısa bir ara isteyin ve konuşmaya döneceğiniz zamanı birlikte belirleyin. Döndüğünüzde tek bir konuyla başlayın. Böylece mola, tartışmayı yarım bırakma anlamına gelmez.|The faster one of you asks for an answer, the harder it gets for the other to form one. Pause and agree on when to return. Restart with a single issue. A break then feels different from abandoning the conversation.',
    'Sessizliğin ne anlama geldiğini tahmin etmek yerine o anda neyin ağır geldiğini anlamak daha yararlı. “Anlattığım şey mi zor geldi, söyleyiş biçimim mi?” sorusu iki farklı ihtiyacı ayırır. Cevap için zaman tanıyın. Birinizin duyduğu kırgınlığı ötekinin niyetiyle karıştırmadan konuşabilirsiniz.|Rather than guessing at silence, ask whether the subject or the way it was raised felt difficult. Those call for different responses. Allow time to answer. A hurt feeling and the speaker’s intent can then be discussed separately.',
    'Bir konuşmada daha önce söyledikleriniz tek tek önünüze getiriliyorsa ağzınızdan yanlış bir söz çıkmasından çekinirsiniz. Önce hangi kararın bugün alınması gerektiğini belirleyin. Emin olmadığınız kısma “bunu henüz bilmiyorum” diyebilmek, sessizliğin yerini daha dürüst bir cevaba bırakmasını sağlar.|When every earlier remark is brought back, it gets harder to speak freely. Identify the decision that needs to be made today. Allow either person to say they do not know yet. That gives an honest answer somewhere to begin.']
  ]
 },
 {
  label:'Birlikte plan yapmak neden zorlaşıyor?|What makes planning together difficult?',
  pairs:[[3,4],[3,6],[1,7]],
  choices:[
   ['Karar veremiyoruz|We cannot decide',
    'Planı ilk öneren kişi diğerinden hemen aynı hevesi beklediğinde fikir söylemek zorlaşıyor. Önce ikiniz de o gün en çok ne yapmak istediğinizi ayrı ayrı seçin. Birinin istediği hareket, diğerinin istediği baş başa vakitse kısa bir yürüyüş iki isteği de karşılar. Önce beklentiyi konuşmak seçenekleri azaltır.|When the first suggestion demands instant enthusiasm, alternatives are hard to voice. Each describe what you want from the day. A short walk can satisfy a wish for movement and a wish for time together. Knowing the purpose narrows the options.',
    'Bir planın keyifli yanını konuşurken masrafı ya da süresi belirsiz kalıyorsa birinizin geri durması anlaşılır. En başta ikinize de uyan zaman ve harcama sınırını söyleyin. Ardından o sınır içinde iki seçenek bulun. Bu kez karar verirken sonradan ne çıkacağını hesaplamak zorunda kalmazsınız.|A plan can sound appealing while its cost or duration is uncertain. State the time and cost you each feel comfortable with first. Find two options within both limits. The decision becomes easier once there are fewer unknowns.',
    'Biriniz günü önceden bilmek, diğeriniz o gün nasıl hissettiğine göre seçmek istiyor. Bütün ayrıntılara aynı anda karar vermeniz gerekmiyor. Buluşma saatini kesinleştirip etkinliği o güne bırakmayı deneyin. İkiniz de neyin kesin, neyin esnek olduğunu bilirsiniz.|One person wants advance notice and the other wants to choose on the day. You need not settle every detail at once. Set the meeting time and leave the activity open. Both know which part is firm.'],
   ['Son anda plan değişiyor|Plans change at the last minute',
    'İptal edilen bir planın hemen yerine yenisini önermek ilk hevesi korumaya yardımcı olur. Fakat diğer kişi bütün gün o buluşmayı beklediyse yeni teklif önceki hayal kırıklığını gidermeyebilir. Önce neyi kaçırdığına kulak verin. Yeniden planlarken onun en çok istediği kısmı koruyun.|An immediate alternative keeps enthusiasm alive but can overlook the disappointment of waiting all day. First hear what the other person missed. When you reschedule, keep the part they most looked forward to.',
    'Son dakika değişikliği birinizin yaptığı görünmeyen hazırlığı boşa çıkarır. Bir rezervasyonu değiştirmekten önce kimin izin aldığını, yolunu ayarladığını veya başka bir fırsatı geri çevirdiğini konuşun. Yeni düzenlemeyi değişikliği isteyenin üstlenmesi, kaybedilen emeğin fark edildiğini gösterir.|A late change can waste invisible preparation. Before rebooking, notice who took time off, arranged travel or declined something else. Having the person who requested the change handle the new arrangements recognises that effort.',
    'Plan değiştiğinde en yorucu kısım günün geri kalanını nasıl kullanacağını bilememek. İkinizin de haber beklemeyi bırakacağı bir saat belirleyin. O saate kadar kesinleşmeyen planı başka güne bırakın. Böylece bütün gününüzü tek bir ihtimal için boş tutmanız gerekmez.|The hardest part of a change can be not knowing how to use the rest of the day. Agree on when to stop waiting for confirmation. Move an unconfirmed plan to another day after that point. Neither person has to keep the whole day free.']
  ]
 }
];

const local=(s,c)=>s.split('|')[+c.en];
function individual({a},topic,c){
 const choices=topic.factors.map(([h,p],index)=>{
  const ruler=owner(a.c[h]);
  const members=a.h.slice(0,10).flatMap((n,j)=>n===h+1?[j]:[]);
  const link=a.aspects.find(([i,j])=>i!==j&&((i===ruler&&j===p)||(i===p&&j===ruler)));
  const score=Number(members.includes(p))*3+Number(members.includes(ruler))*2+Math.min(2,members.length)+(link?2:0);
  const evidence=[c.house(h+1)+' · '+c.areas[h],c.name[ruler]+' → '+c.house(a.h[ruler])];
  if(members.length)evidence.push(members.map(j=>c.name[j]).join(', '));
  if(link)evidence.push(c.name[p]+' – '+c.name[ruler]+' · '+c.kinds[link[2]]);
  const area=c.areas[a.h[ruler]-1];
  const meaning=c.t(`Bu soruda ${c.areas[h]} öne çıkıyor. Bu evin yöneticisi ${c.name[ruler]}, ${area} ile ilgili ${c.house(a.h[ruler])}de.`,`The focus here is ${c.areas[h]}. Its ruler, ${c.name[ruler]}, is in ${c.house(a.h[ruler])}, associated with ${area}.`);
  return {index,score,meaning,evidence:evidence.join(' / ')};
 });
 return choices.sort((a,b)=>b.score-a.score)[0];
}
function couple({a,b,hasTimeA,hasTimeB},topic,c){
 const contacts=crossAspects(a,b,hasTimeB,hasTimeA);
 const valid=p=>p!==1||hasTimeA&&hasTimeB;
 const candidates=topic.pairs.flatMap(([x,y],index)=>!valid(x)||!valid(y)?[]:
  contacts.filter(([p,q])=>p===x&&q===y||p===y&&q===x).map(([p,q,k,err])=>({index,p,q,k,err})));
 const best=candidates.sort((a,b)=>a.err-b.err)[0];
 if(best){
  const {p,q,k,index}=best;
  const cue=topic.pairs[0][0]===2?c.t(['cevap verme hızı','sözün nasıl hissettirdiği','yanlış anlaşılma kaygısı'],['pace of replies','emotional impact of words','concern about being misunderstood']):c.t(['teklif ve karşılık','planın gerektirdiği emek','özgürlük ve düzen ihtiyacı'],['initiative and response','effort a plan requires','freedom and routine']);
  const meaning=c.t(`İki harita arasında bu soruyla ilgili en yakın açı seçildi. Burada öne çıkan konu ${cue[index]}.`,`The closest relevant contact between your charts points to the ${cue[index]}.`);
  return {index,meaning,evidence:`A · ${c.name[p]} / B · ${c.name[q]} / ${c.kinds[k]}`};
 }
 // No matching cross-aspect. Compare signs without claiming an aspect.
 const p=topic.pairs[0][0],x=sign(a.x[p]),y=sign(b.x[p]);
 const index=[x%4,y%4].includes(0)?0:[x%4,y%4].includes(1)?(p===2?2:1):p===2?1:2;
 const meaning=c.t(`Bu soruya özel belirgin bir açı bulunmadığı için iki haritadaki ${c.name[p]} burçları karşılaştırıldı.`,`No direct contact matched this question, so the two ${c.name[p]} signs were compared.`);
 return {index,meaning,evidence:`${c.name[p]} · A · ${c.zodiac[x]} / B · ${c.zodiac[y]}`};
}

const sections={
 self:'Kişilik ve sınırlar|Personality and boundaries',love:'Aşk ve evlilik|Love and marriage',
 career:'İş ve para|Work and money',family:'Aile ve çevre|Family and friends',growth:'Gelişim|Growth',
 spark:'Çekim ve yakınlık|Attraction and intimacy',talk:'İletişim|Communication',trust:'Güven ve sınırlar|Trust and boundaries',
 future:'Evlilik ve gelecek|Marriage and future',home:'Ortak yaşam ve para|Home and money'
};
// House groups follow the topic ruler into self-expression, practical life,
// relationships or private life. These are examples, never inferred biography.
const followUps=[
 [
  "Tekliflerden hangisinde kendi fikrini denemek için bütçe isteyebileceğini öğren.|Find out which offer gives you resources to test your ideas.",
  "Yol ile mesai dışı talepleri de hesaba katınca hangi teklif sana daha fazla serbest zaman bırakıyor?|Which offer leaves more free time after commuting and after-hours demands?",
  "Anlaşmazlıkta son kararı kimin verdiğini iki ekibe de sor.|Ask both teams who has the last word in a disagreement.",
  "İzin aldığında işleri kimin devralacağını sormak, işten gerçekten uzaklaşabileceğin zamanı gösterir.|Ask who covers leave to learn how fully you can disconnect."
 ],
 [
  "Kalmanın sana hangi yeni beceriyi kazandıracağını netleştir.|Clarify which skill staying would add.",
  "Aynı tempoyu altı ay daha sürdürmenin özel zamanına etkisini düşün.|Consider what six more months at this pace would cost in personal time.",
  "Kalman için verilen sözü uygulayacak kişiyle doğrudan konuş.|Talk directly to whoever would implement the promise.",
  "İş yerinde seni tutan güveni başka bir ekipte kurmanın hangi şartlara bağlı olduğunu düşün.|What would it take to build similar trust in another team?"
 ],
 [
  "İlk adımı kimseye göstermeden denemek üzerindeki baskıyı azaltabilir.|A private first attempt may ease the pressure.",
  "Hazırlık için ayrı zaman harcamamak üzere gerekli araçları akşamdan hazırla.|Set out your tools the night before.",
  "Başlamadan önce bir arkadaşına ne göstereceğini söylemek sana bir başlangıç saati verebilir.|Promising a preview to a friend can give you a starting time.",
  "İlk on dakikada başka kimsenin talebine cevap vermeyeceğin bir yer seç.|Choose somewhere free of demands for the first ten minutes."
 ],
 [
  "Son aşamayı da ilk fikir kadar ilginç kılacak küçük bir deneme seç.|Choose a small experiment that keeps the last step interesting.",
  "Ara verdiğinde dosyada bir sonraki işlemi işaretle.|Mark the next operation in the file before pausing.",
  "İlk sürümü kime teslim edeceğini baştan belirle.|Choose the recipient of your first draft in advance.",
  "Yarım kalanı açarken suçluluk hissediyorsan yalnızca son yaptığın kısmı gözden geçirerek başla.|If guilt makes returning difficult, begin by reviewing only the most recent step."
 ],
 [
  "hemen bir çözüm önermek|an immediate solution",
  "bir ayrıntıyı düzeltmek|a factual correction",
  "benzer bir örnek anlatmak|a related story",
  "karşıdakini teselli etmek|reassurance"
 ],
 [
  "kendi fikrini açıkça savunmak|speaking frankly",
  "düşünmek için zaman kazanmak|time to think",
  "soruyu başka türlü duymak|a rephrased question",
  "önce kırgınlığın anlaşılması|recognition of hurt"
 ],
 [
  "yeni bir deneyim|a new experience",
  "masrafı belli bir seçenek|a predictable cost",
  "birlikte karar vermek|shared choice",
  "rahat bir ortam|a relaxed setting"
 ],
 [
  "hızlıca yeni bir seçenek bulmak|an immediate alternative",
  "boşa giden emeği telafi etmek|recognition of lost effort",
  "değişikliğin nedenini duymak|an explanation",
  "hayal kırıklığının görülmesi|acknowledgement of disappointment"
 ]
];
const followFrames=[
 'konuşmada araya girme nedeni|a reason to interrupt',
 'sessizliği aşmaya yardımcı olan şey|what helps break silence',
 'planı cazip kılan şey|the appeal of a plan',
 'plan değiştiğinde öncelik|a priority after plans change'
];
function compareNeeds(frame,needs,x,y,c,contrast,shared){
 const key=local(frame,c),left=local(needs[x],c),right=local(needs[y],c);
 if(!c.en&&contrast){
  const sentence=(x===y?shared:contrast).replace('{a}',left).replace('{b}',right);
  return sentence[0].toLocaleUpperCase('tr')+sentence.slice(1);
 }
 if(x===y)return c.t(`İkiniz için de ${key} ${left} olabilir.`,`For both of you, ${key} may be ${left}.`);
 return c.t(`İlk kişi için ${key} ${left} olabilir. İkinci kişi içinse ${right} daha önemli görünüyor.`,`For the first person, ${key} may be ${left}. For the second, ${right} may matter more.`);
}
function guidedAnswer(data,topic,i,j,c,result){
 const {a,b}=data;
 const row=topic.choices[j],base=local(row[result.index+1],c);
 const slot=2*i+j;
 if(!b){
  const houseIndex=topic.factors[result.index][0];
  const dest=a.h[owner(a.c[houseIndex])];
  return base+' '+local(followUps[slot][(dest-1)%4],c);
 }
 const p=i===0?2:3;
 const detail=compareNeeds(followFrames[slot],followUps[slot+4],sign(a.x[p])%4,sign(b.x[p])%4,c);
 return base+' '+detail;
}
const challenging=([p,q,k])=>k===90||k===180||k===0&&[4,6,7,9].some(x=>x===p||x===q);
const nearest=(rows,p,q)=>rows.filter(([i,j])=>i===p&&j===q||i===q&&j===p).sort((x,y)=>x[3]-y[3])[0];
function reading(data,{group,h,p,q,lines,overlay,scenes,frame,needs,contrast,shared,alternative},c,contacts){
 const {a,b,hasTimeA,hasTimeB}=data;
 const {t,name,zodiac,house,areas,kinds}=c;
 const placement=(chart,i)=>name[i]+' · '+zodiac[sign(chart.x[i])];
 let first,tense,meaning,evidence,focus,detail,useAlternative;
 if(b){
  if(!hasTimeA||!hasTimeB){
   if(p===1)p=q===3?0:3;
   if(q===1)q=p===3?0:3;
  }
  const link=nearest(contacts,p,q);
  const anchor=p>=5&&q<5?q:p;
  const x=sign(a.x[anchor]),y=sign(b.x[anchor]);
  first=x%4===y%4;
  const secondary=anchor===p?q:p;
  useAlternative=sign(a.x[secondary])%2===sign(b.x[secondary])%2;
  detail=compareNeeds(frame,needs,x%4,y%4,c,contrast,shared);
  const style=t(['harekete geçmek','somut bir sonuç görmek','konuşarak anlamak','duyguyu paylaşmak'],['taking action','seeing a concrete result','talking it through','sharing feelings']);
  meaning=t(`İlk kişinin eğilimi ${style[x%4]}, ikinci kişinin eğilimi ${style[y%4]}.`,`The first person leans towards ${style[x%4]}, the second towards ${style[y%4]}.`);
  evidence=['A · '+placement(a,anchor),'B · '+placement(b,anchor)];
  if(overlay){
   for(const i of [p,q]){
    if(hasTimeA&&houseAt(b.x[i],a.c)===h-1){
     focus=overlay;
     evidence.push('B · '+name[i]+' → A · '+house(h)+' · '+areas[h-1]);
    }
    if(hasTimeB&&houseAt(a.x[i],b.c)===h-1){
     focus=overlay;
     evidence.push('A · '+name[i]+' → B · '+house(h)+' · '+areas[h-1]);
    }
   }
  }
  evidence.push('A · '+placement(a,secondary),'B · '+placement(b,secondary));
  if(link){
   tense=challenging(link);
   evidence.push(`A · ${name[link[0]]} – B · ${name[link[1]]} · ${kinds[link[2]]}`);
  }else{
   tense=x%2!==sign(b.x[secondary])%2||y%2!==sign(a.x[secondary])%2;
  }
 }else{
  const ruler=owner(a.c[h-1]),dest=a.h[ruler];
  detail=local(scenes[(dest-1)%4],c);
  const link=nearest(a.aspects,p,q)||nearest(a.aspects,p,ruler);
  const outward=i=>sign(a.x[i])%2===0;
  first=p===ruler?outward(p):[outward(p),outward(ruler),sign(a.c[h-1])%2===0].filter(Boolean).length>=2;
  tense=link?challenging(link):outward(q)!==first;
  meaning=t(`${areas[h-1]} konusunu ${areas[dest-1]} ile birlikte düşün. Bu iki alanı birbirine bağlayan gezegen ${name[ruler]}.`,`Consider ${areas[h-1]} alongside ${areas[dest-1]}. The connection is through ${name[ruler]}.`);
  if(dest===h)meaning=t(`${name[ruler]} yönettiği evde. Bu yüzden yorumun odağında ${areas[h-1]} var.`,`${name[ruler]} is in its own house, highlighting ${areas[h-1]}.`);
  evidence=[house(h)+' · '+zodiac[sign(a.c[h-1])],placement(a,ruler)+' → '+house(dest),placement(a,p),placement(a,q)];
  if(link)evidence.push(name[link[0]]+' – '+name[link[1]]+' · '+kinds[link[2]]);
 }
 const label=local(lines[0],c);
 const lead=local(focus||lines[first?1:2],c),practice=local(useAlternative?alternative:lines[3],c);
 const action=local(lines[tense?4:5],c);
 // Keep the example tied to the advice. Where two different styles are
 // already described, don't assign a second, unrelated set of roles.
 const answer=b?[detail+' '+lead,practice,action].join('\n\n')
  :[lead,detail+' '+practice,action].join('\n\n');
 return {label,group,meaning,evidence:[...new Set(evidence)].join(' / '),direct:true,choices:[{label,answer}]};
}
export function questionSet(data,c){
 const pair=!!data.b;
 const contacts=pair?crossAspects(data.a,data.b,data.hasTimeB,data.hasTimeA):null;
 const guided=topics.filter(topic=>!!topic.pairs===pair).map((topic,i)=>{
  const result=pair?couple(data,topic,c):individual(data,topic,c);
  let {evidence,meaning}=result;
  if(pair){
   const p=i===0?2:3;
   evidence+=' / '+c.name[p]+' · A · '+c.zodiac[sign(data.a.x[p])]+' / B · '+c.zodiac[sign(data.b.x[p])];
  }
  const group=(pair?['talk','future']:['career','growth'])[i];
  return {group,label:local(topic.label,c),meaning,evidence,choices:topic.choices.map((row,j)=>({label:local(row[0],c),answer:guidedAnswer(data,topic,i,j,c,result)}))};
 });
 const bank=pair?pairQuestions:natalQuestions;
 return guided.concat(bank.map(topic=>{
  if(pair&&topic.group==='spark'&&topic.h===11&&['dating','married'].includes(data.relationship))topic=contextQuestions[0];
  if(!pair&&topic.group==='love'&&topic.p===1&&topic.h===8&&data.relationship==='married')topic=contextQuestions[1];
  return reading(data,topic,c,contacts);
 }));
}
export function mountQuestions(host,data,c){
 const questions=questionSet(data,c),{t}=c;
 const groups=Object.keys(sections).filter(k=>questions.some(q=>q.group===k));
 const title=data.b?t('İkiniz için bir soru seç','A question for both of you'):t('Haritana bir soru sor','Ask your chart');
 const search=t('Sorularda ara','Search questions');
 host.innerHTML=`<h3>${title}</h3><input class="qaSearch" type="search" aria-label="${search}" placeholder="${search} · ${data.b?t('güven, evlilik, para','trust, marriage, money'):t('aşk, iş, aile','love, work, family')}"><div class="qaContent"></div>`;
 const input=host.querySelector('input'),body=host.querySelector('.qaContent');
 let group='',current=-1,choice=-1,all=false;
 function render(){
  const q=questions[current];
  if(q){
   body.innerHTML=`<button type="button" data-back>← ${t('Sorulara dön','Back to questions')}</button><strong tabindex="-1">${q.label}</strong>
   ${q.direct?'':`<div class="questionStep">${t('Hangisi sana daha yakın?','Which sounds closer?')}<div class="askChips">${q.choices.map((row,i)=>`<button type="button" data-choice="${i}" aria-pressed="${choice===i}">${row.label}</button>`).join('')}</div></div>`}
   <div role="status">${choice>=0?`${q.choices[choice].answer.split('\n\n').map(s=>`<p>${s}</p>`).join('')}<details><summary>${t('Bu yorum neye dayanıyor?','Chart connection')}</summary><small>${q.meaning}<br>${q.evidence}</small></details>`:''}</div>`;
   return;
  }
  const term=fold(input.value);
  const matches=questions.map((q,i)=>({...q,i})).filter(q=>(!group||q.group===group)&&term.split(/\s+/).every(word=>fold(q.label+' '+local(sections[q.group],c)).includes(word))).sort((x,y)=>Number(fold(y.label).includes(term))-Number(fold(x.label).includes(term)));
  const rows=term||group||all?matches:groups.map(k=>matches.find(q=>q.group===k));
  body.innerHTML=`<div class="askChips">${['',...groups].map(k=>`<button type="button" data-category="${k}" aria-pressed="${group===k}">${k?local(sections[k],c):t('Tümü','All')+' ('+questions.length+')'}</button>`).join('')}</div>
   <div class="qaRows">${rows.map(({label,i})=>`<button type="button" data-subject="${i}">${label}</button>`).join('')}</div>
   ${!rows.length?`<button type="button" data-reset>${t('Sonuç yok. Aramayı temizle','No results. Clear search')}</button>`:matches.length>rows.length?`<button type="button" data-all>${t('Tüm soruları gör','Show all questions')} (${questions.length})</button>`:''}`;
 }
 input.oninput=()=>{group='';current=choice=-1;render()};
 host.onclick=e=>{
  const btn=e.target.closest('button');if(!btn)return;
  const d=btn.dataset,prev=current;
  let target='strong';
  if('subject' in d){current=+d.subject;choice=questions[current].direct?0:-1}
  else if('choice' in d){choice=+d.choice;target=`[data-choice="${choice}"]`}
  else if('back' in d){current=choice=-1;target=`[data-subject="${prev}"]`}
  else {group=d.category||'';input.value='';all=!group;target=`[data-category="${group}"]`}
  render();
  const el=body.querySelector(target);
  el.focus({preventScroll:true});
  if(el.getBoundingClientRect().top<80||el.getBoundingClientRect().bottom>innerHeight)el.scrollIntoView({block:'center'});
 };
 render();
}
