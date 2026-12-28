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
export function questionSet(data,c){
 return topics.filter(topic=>Boolean(topic.pairs)===Boolean(data.b)).map(topic=>{
  const {index,evidence,meaning}=data.b?couple(data,topic,c):individual(data,topic,c);
  return {label:local(topic.label,c),meaning,evidence,choices:topic.choices.map(row=>({label:local(row[0],c),answer:local(row[index+1],c)}))};
 });
}
export function mountQuestions(host,data,c){
 const questions=questionSet(data,c),{t}=c;
 let current=-1,choice=-1;
 function render(){
  const buttons=(rows,attr,selected)=>`<div class="askChips">${rows.map(({label},i)=>`<button type="button" data-${attr}="${i}" aria-pressed="${selected===i}">${label}</button>`).join('')}</div>`;
  const q=questions[current];
  host.innerHTML=`<h3>${data.b?t('İkiniz için bir soru seç','A question for both of you'):t('Haritana bir soru sor','Ask your chart')}</h3>${buttons(questions,'subject',current)}
  ${q?`<div class="questionStep"><strong>${t('Hangisi sana daha yakın?','Which sounds closer?')}</strong>${buttons(q.choices,'choice',choice)}</div>`:''}
  <div role="status">${choice>=0?`<p>${q.choices[choice].answer}</p><details><summary>${t('Bu yorum neye dayanıyor?','Chart connection')}</summary><small>${q.meaning}<br>${q.evidence}</small></details>`:''}</div>`;
 }
 host.onclick=e=>{
  const btn=e.target.closest('[data-subject],[data-choice]');if(!btn)return;
  const attr=btn.hasAttribute('data-subject')?'subject':'choice',n=+btn.dataset[attr];
  if(attr==='subject'){current=current===n?-1:n;choice=-1}else choice=choice===n?-1:n;
  render();
  host.querySelector(`[data-${attr}="${n}"]`).focus({preventScroll:true});
 };
 render();
}
