import {month} from './periods.js';

const topics={
 decision:['Gelecek planı|Future plans','İş ya da şehir değişikliği gündeme gelirse ikinizin de kazanacağı ve vazgeçeceği şeyleri yan yana yazın. Özellikle günlük hayatınızın nasıl değişeceğine bakın.|If a job change or move comes up, compare what each of you gains and gives up. Pay particular attention to the effect on an ordinary weekday.'],
 home:['Ev düzeni|Home life','Aile ziyaretleriyle kendi dinlenme zamanınız çakışıyor. Bir davete ikiniz adına yanıt vermeden önce takvimleri karşılaştırın.|Family visits compete with time to rest. Compare calendars before accepting an invitation for both of you.'],
 promise:['Ortak sözler|Shared commitments','Birbirinize verdiğiniz bir sözü seçin. Bugünkü koşullarınızda o sözü tutmak için kimin neye ihtiyacı olduğunu konuşun.|Pick a promise you made to each other. Discuss what each of you needs to keep it under current circumstances.'],
 costs:['Ortak masraflar|Shared costs','Uzun süre devam edecek bir masrafı üstlenmeden önce gelirleriniz değişirse ne yapacağınızı konuşun. Bugün rahat gelen bir paylaşım ileride birinizi zorlayabilir.|Before taking on a recurring cost, decide how to handle a change in income. A split that feels comfortable today can put pressure on one of you later.'],
 space:['Kendi planlarınız|Independent plans','Birinizin yeni bir uğraşa ayıracağı zaman ortak planları etkiliyor. Haftanın hangi akşamını birlikte geçireceğinizi seçip diğer günleri serbest bırakın.|A new interest takes time away from joint plans. Pick one evening to spend together and keep the rest flexible.'],
 trust:['Belirsiz kalan bir söz|An unclear promise','Bir konuşmadan farklı sonuçlar çıkardığınızı fark ediyorsunuz. Üzerinde anlaştığınızı düşündüğünüz konuyu somut bir örnekle yeniden ele alın.|You discover that you took different things from a conversation. Revisit the agreement with a specific example of what each person meant.'],
 repair:['Eski bir kırgınlık|An old disagreement','Tekrar açılan bir meselede özrün ardından neyin değiştiği önem kazanıyor. İkinizin de fark edebileceği somut bir davranış üzerinde anlaşın.|When an old issue returns, what changed after the apology matters. Agree on one concrete change you can both recognise.'],
 fun:['Baş başa zaman|Time together','Sürekli ertelediğiniz bir geziyi ya da ortak bir uğraşı planlamak için uygun bir dönem. Boş zamanınızın kendiliğinden çakışmasını beklemeden bir gün seçin.|This is a good time to plan an outing or activity you have kept postponing. Set a day instead of waiting for your free time to coincide.']
};
function topic(h){
 if(h.commitKind||h.k===19)return 'promise';
 if(h.kind)return ({1:'home',3:'fun',4:'repair',16:'promise'})[h.k]||'decision';
 if(h.p===7)return 'space';
 if(h.p===8)return 'trust';
 if(h.p===9||h.p===4)return 'repair';
 if(h.p===6)return h.k===1?'home':'costs';
 return h.k===1?'home':[3,4].includes(h.k)?'fun':'decision';
}

export function coupleCalendar(transits,eclipses,rel,meeting,{t,en},scenes={}){
 const read=v=>v.split('|')[+en];
 const now=rel?.now?.t;
 const date=jd=>month(new Date((jd-2440587.5)*864e5).toISOString().slice(0,10),en);
 // A month and a subject each get one place. Prefer the closest shared
 // contacts. Do not restate a discussion already covered in the portrait.
 const used=new Set();
 if(scenes.relationship==='married')used.add('repair');
 if(scenes.relationship==='single')for(const k of ['repair','promise','costs','home','decision'])used.add(k);
 if(scenes.marriage==='control')used.add('costs');
 if(scenes.marriage==='plan')used.add('promise');
 if(scenes.domestic==='space')used.add('space');
 if(scenes.passion==='date')used.add('fun');
 if(scenes.talk==='easy')used.add('trust');
 const candidates=[...transits?.live||[],...transits?.commitmentWindows||[],...transits?.timeline||[],...eclipses||[]];
 const ranked=candidates.map(h=>({
  key:topic(h),
  t:h.t==null?now:(h.dates||[h.t]).find(d=>!(d<now))??(h.isNow?now:null),
  priority:(h.pri||5)+(h.commitKind?2:0)+(h.dual?1:0)
 })).filter(h=>h.t!=null).sort((a,b)=>b.priority-a.priority||a.t-b.t);
 const months=new Set(),unifiedTimeline=[];
 for(const h of ranked){
  const when=date(h.t);
  if(used.has(h.key)||months.has(when))continue;
  const [title,text]=topics[h.key].map(read);
  unifiedTimeline.push({dedupKey:h.key,title,text,when,t:h.t});
  used.add(h.key);
  months.add(when);
  if(unifiedTimeline.length===4)break;
 }
 unifiedTimeline.sort((a,b)=>a.t-b.t);
 let current='',start='';
 if(rel?.progA&&rel.progB&&scenes.relationship!=='single'){
  const a=rel.progA.phase<4,b=rel.progB.phase<4;
  current=a!==b?t('Biriniz yeni bir başlangıca hazırken diğeriniz önce yarım kalan işleri bitirmek istiyor. Bir deneme süresi belirlemek ikinize de düşünme fırsatı verir.','One of you is ready to start something new while the other wants to finish outstanding tasks. A trial period gives you both room to think.')
   :a?t('İkiniz de bu aralar yeni bir şey denemeye açıksınız. Birkaç hedefe birden yetişmeye çalışırsanız birbirinize ayıracak vaktiniz azalır.','You are both keen to try something new. Taking on too many goals at once leaves little time for each other.')
   :t('Bu aralar ikiniz de üzerinizdeki yükü hafifletmek istiyorsunuz. Sırf alışkanlıktan sürdürdüğünüz bir işi bırakmak size iyi gelir.','You both want fewer demands on your time. Letting go of a commitment kept purely out of habit brings relief.');
 }
 if(meeting){
  start=read({
   new:'Tanışma tarihiniz merak ve ilk izlenimlerle ilişkilendiriliyor. İlk konuşmanızda aklınızda kalan sorunun cevabını bugün nasıl verirdiniz?|Your meeting date highlights curiosity and first impressions. Think of a question from that first conversation. How would you answer it today?',
   first:'Başlangıçta kimin neye emek verdiğini düşünün. İlk görüşmelerinizi kolaylaştıran küçük bir davranış bugün de aynı anlamı taşıyor mu?|Think about the effort each of you brought to the beginning. Does a small gesture that made it easier to meet still mean as much today?',
   full:'İlk karşılaşmada dikkatinizi çeken farklılıkları hatırlayın. O gün size yabancı gelen bir özelliği şimdi nasıl yorumluyorsunuz?|Recall differences you noticed at your first meeting. How do you now understand a trait that seemed unfamiliar then?',
   last:'İlk izleniminizi geçmişteki deneyimlerinizle karşılaştırın. O günkü beklentilerinizden hangileri bu kişiyi daha iyi tanıdıkça değişti?|Compare your first impressions with earlier experiences. Which expectations changed as you got to know this person?'
  }[meeting.phaseKey]);
 }
 return {current,start,unifiedTimeline};
}
