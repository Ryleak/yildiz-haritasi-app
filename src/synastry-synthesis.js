import {commonGround,interaction} from './pair-dynamics.js';
import {pairContext} from './relationship-pair.js';
import {sign} from './evidence.js';
import {coupleCalendar} from './couple-calendar.js';

// The opening describes what the two do together. Each everyday situation
// then owns its own example, possible misunderstanding and way to resolve it.
const together=[
 'Birlikteyken aklınızdan geçeni hayata geçirmek kolaylaşıyor. Birinizin uzun süredir ertelediği bir deneme için öteki hemen kolları sıvıyor.|You make it easier for each other to act on an idea. When one of you finally tries something long postponed, the other is ready to help.',
 'Birbirinize ne kadar değer verdiğiniz en iyi küçük tercihlerinizde anlaşılıyor. Örneğin sıradan bir alışverişte bile ötekinin neyi sevdiğini hatırlıyorsunuz.|Small choices reveal how much attention you pay each other. Even on an ordinary shopping trip you remember what the other likes.',
 'Günün en sıradan ayrıntısını bile ilk birbirinize anlatmak istiyorsunuz. Birlikte olmadığınız saatlerde de birbirinizin hayatına böyle katılıyorsunuz.|You want to tell each other even the smallest detail of your day first. That keeps you involved in each other’s lives when you are apart.',
 'Aranızdaki yakınlık en çok baş başa kaldığınızda belli oluyor. Dışarıda herkese iyi görünmeye çalıştığınız bir günün sonunda birbirinizin yanında rahatlıyorsunuz.|You feel closest in private. After a day of putting on a brave face for everyone else, you can finally relax around each other.',
 'Birbirinizin yanında daha oyuncu bir tarafınız ortaya çıkıyor. Sıradan bir akşamı ikinizin de yıllarca hatırlayacağı bir anıya çevirmekte iyisiniz.|You bring out a playful side in each other. You have a knack for turning an ordinary evening into a memory that stays with you both.',
 'İyi bir ekip olduğunuzu en çok işler ters gittiğinde görüyorsunuz. Birinizin yetişemediği işi diğeri fark edip üstleniyor, böylece zor bir gün hafifliyor.|You work particularly well as a team when things go wrong. One notices what the other cannot get to and steps in to make a hard day easier.',
 'Birbirinizin fikrini gerçekten merak ediyorsunuz. Tek başınıza kolayca alacağınız bir kararı bile birlikte tartınca daha önce aklınıza gelmeyen bir yol buluyorsunuz.|You genuinely want to know each other’s opinion. Even a decision you could easily make alone takes a new direction when you put your ideas together.',
 'Sizi yakınlaştıran şey, başkasına söylemekten çekindiğiniz konuları birbirinize açmanız. Utandığınız bir anıyı anlatıp hâlâ kabul gördüğünüzü hissetmek aranızdaki güveni artırıyor.|You grow close by sharing things you hesitate to tell anyone else. Being accepted after telling an embarrassing story builds trust between you.',
 'Birlikte yeni bir şey öğrenirken birbirinize daha çok ilgi duyuyorsunuz. Daha önce gitmediğiniz bir yerde karşınızdakinin hiç tanımadığınız bir yönünü keşfediyorsunuz.|You find each other especially interesting when learning something new together. Visiting an unfamiliar place brings out a side of your partner you have never seen.',
 'Birbirinizin başarmak istediği şeyleri ciddiye alıyorsunuz. Önemli bir görüşmenin nasıl geçtiğini sormanız bile diğerine verdiği emeğin fark edildiğini hissettiriyor.|You take each other’s ambitions seriously. Just remembering to ask how an important interview went shows that the work behind it mattered to you too.',
 'Bu ilişkide arkadaşlık güçlü. Kalabalıkta ayrı insanlarla sohbet ederken bile bir bakışla aynı şeye gülebiliyor, dönüş yolunda birbirinize anlatacak çok şey buluyorsunuz.|There is a strong friendship here. Even across a crowded room you can catch each other’s eye at the same joke and still have plenty to share on the way home.',
 'Birbirinizin yanında sürekli bir şey anlatmak zorunda hissetmiyorsunuz. Aynı odada herkesin kendi işiyle uğraştığı bir akşam bile size birlikte vakit geçirmiş olma duygusu veriyor.|You feel no pressure to fill every silence. An evening spent on separate interests in the same room still feels like time together.'
];
const affection=[
 'beklenmedik bir davet|a spontaneous invitation to do something together',
 'sevdiği bir yemeğin özenle hazırlanması|a favourite meal prepared with care',
 'gün içinde sırf güldürmek için gelen bir mesaj|a message sent just to make them laugh',
 'özel bir günün hatırlanması|someone remembering a meaningful date',
 'başkalarının yanında da takdir görmek|being appreciated in front of others',
 'yoğun bir günde yükünü hafifleten küçük bir yardım|a helping hand on a busy day',
 'baş başa geçirilen özenle planlanmış bir akşam|a thoughtfully planned evening for two',
 'kimseyle paylaşılmayan bir sırrın kendisine emanet edilmesi|being trusted with a private thought',
 'hiç gitmediği bir yere davet edilmek|an invitation to explore somewhere new',
 'haftalar öncesinden verilen bir sözün tutulması|a promise kept weeks after it was made',
 'kendi başına yapmak istediği bir şey için destek görmek|support for an independent interest',
 'sevdiği bir şarkının hatırlanması|someone remembering a favourite song'
];
const comfort=[
 'biraz hareket etmek|getting up and moving',
 'tanıdık bir düzene dönmek|returning to a familiar routine',
 'olanları sesli düşünerek anlatmak|talking through what happened',
 'yargılanmadan konuşabilmek|being heard without judgement'
];

function preferences(a,b,labels,names,c,home){
 const {t,en}=c,read=i=>labels[i].split('|')[+en];
 const [x,y]=names,first=read(a),second=read(b);
 const who=n=>n==='Sen'?'Senin':n==='You'?'you':n;
 if(a===b)return home
  ?t('Yorucu bir günün sonunda ikinize de '+first+' iyi geliyor. Yine de aynı şeye farklı saatlerde ihtiyaç duyabilirsiniz.',
     'After a hard day, you both find comfort in '+first+'. You can still need it at different times.')
  :t('İkiniz için de '+first+' sevginin en açık işaretlerinden biri. Sizde karşılık bulan bu davranışı birbirinize de kolayca gösteriyorsunuz.',
     'For both of you, '+first+' is a clear sign of affection. You recognise that gesture as easily as you offer it.');
 return home
  ?t('Günün yorgunluğunu farklı şekillerde atıyorsunuz. '+who(x)+' için '+first+', '+(y==='Diğer kişi'?'diğer kişi':y)+' içinse '+second+' rahatlatıcı.',
     'You unwind in different ways. For '+who(x)+', relief comes from '+first+', while for '+y+' it comes from '+second+'.')
  :t(who(x)+' için '+first+' bir sevgi işareti. '+y+' içinse '+second+' daha anlamlı.',
     'For '+who(x)+', '+first+' is a sign of love. For '+y+', '+second+' means more.');
}

// Compare named partners within a specific question, without inferring a relationship.
const speech=[
 'doğrudan konuya girmeyi|get to the point',
 'yaşanmış bir örnekle anlatmayı|give an example',
 'farklı açıklamaları tartmayı|explore different explanations',
 'önce duygularını anlatmayı|describe feelings first'
];
const action=[
 'ilk adımı kimin atacağı|who starts',
 'işi kimin tamamlayacağı|who will finish the task',
 'başka hangi seçeneklerin olduğu|what other choices are available',
 'sonucun ikinizi nasıl etkileyeceği|how the outcome affects both of you'
];
function compareNeeds(mode,a,b,names,c,restSigns){
 const frames={
  general:['Yakınlık kurarken|In closeness','Günün sonunda|At the end of the day','Bir anlaşmazlık çıktığında|In a disagreement','Karar aşamasında|When making a decision'],
  married:['Evliliğinizde|In your marriage','Eve yorgun döndüğünüzde|When you get home tired','Eşinizle bir konuyu çözerken|When resolving a concern with your spouse','Ortak bir sorumluluk alırken|When sharing a responsibility'],
  dating:['İlişkinizde|In your relationship','Birlikte sakin bir akşam geçirirken|On a quiet evening together','Partnerinizle anlaşamadığınızda|When you disagree with your partner','Geleceği konuşurken|When discussing the future'],
  single:['İlk tanışmada|When getting acquainted','Yeni birinin yanında|Around someone new','Farklı düşündüğünüz bir konuda|When your views differ','Bir plan yapmadan önce|Before making plans']
 };
 if(!Object.hasOwn(frames,mode))return [];
 const {t,en}=c,read=x=>x.split('|')[+en];
 return [affection,comfort,speech,action].map((list,i)=>{
  const p=[3,1,2,4][i];
  const [x,y]=i===1?restSigns:[sign(a.x[p])%list.length,sign(b.x[p])%list.length];
  const f=read(list[x]),s=read(list[y]),when=read(frames[mode][i]),[u,v]=names;
  if(x===y)return [
   t(`${when} ikiniz de ${f} gibi bir jesti önemsiyorsunuz.`,`${when}, both of you value ${f}.`),
   t(`${when} ikinize de ${f} iyi geliyor.`,`${when}, you both find comfort in ${f}.`),
   t(`${when} ikiniz de ${f} tercih ediyorsunuz.`,`${when}, you both prefer to ${f}.`),
   t(`${when} ikinizin de aklına gelen ilk soru, ${f}.`,`${when}, the first thing you both consider is ${f}.`)
  ][i];
  return [
   t(`${when} ${u} için ${f} bir ilgi işareti. ${v} içinse ${s} daha anlamlı.`,`${when}, ${u} values ${f}. For ${v}, ${s} means more.`),
   t(`${when} ${u} için ${f}, ${v} içinse ${s} rahatlatıcı.`,`${when}, ${u} finds comfort in ${f}, while ${v} prefers ${s}.`),
   t(`${when} ${u} ${f} tercih ediyor. ${v} ise ${s} seçiyor.`,`${when}, ${u} prefers to ${f}. ${v} would like to ${s}.`),
   t(`${when} ${u} için ${f} önemli. ${v} için öncelik ${s}.`,`${when}, ${u} considers ${f}. ${v} pays attention to ${s}.`)
  ][i];
 });
}

// Each alternative addresses a different source of friction. The final
// sentence belongs to this paragraph only, never to a second advice list.
const scenes={
 slow:'Biriniz karşılık vermekte gecikince öteki hevesinin boşa çıktığını düşünüyor. Bir jest hoşunuza gittiyse bunu söylemeniz yeterli.|A slow response leaves the other person wondering if their effort fell flat. Say when a gesture delights you, even if you need time to reciprocate.',
 spark:'Biriniz yakınlaşmak istediğinde diğerinin de aynı anda hazır olduğunu varsaymak baskı yaratabilir. Küçük bir davette bulunun ve cevabı bekleyin.|Attraction is strong, but you can mistake your own excitement for your partner’s readiness. Make a small invitation and give the other person time to respond.',
 date:'Günlük işler arttıkça flörtü ilk günlerde bıraktığınız oluyor. Sıradaki buluşmada birbirinizi şaşırtmak için sırayla plan yapmayı deneyin.|Flirting gets lost as the errands pile up. Take turns planning a date that gives the other person a pleasant surprise.',
 missed:'Kendi sevdiğiniz jesti karşınızdaki de bekliyor sanınca çabanız gözden kaçıyor. Son zamanlarda sizi en çok mutlu eden davranışı birbirinize anlatın.|Offering what you would love to receive can leave your effort unnoticed. Tell each other which recent gesture made you happiest.',
 space:'Biriniz yalnız kalmak istediğinde diğeri kendini dışlanmış hissediyor. “Biraz dinleneyim, yemekten sonra yanına gelirim” demek bu bekleyişi kolaylaştırır.|When one person wants time alone, the other feels shut out. Saying “I need a rest and I’ll join you after dinner” makes the wait easier.',
 care:'Ancak ikiniz de yorgunken önce kimin dinleneceği sorun oluyor. O akşam en acil işi birlikte bitirip geri kalanını sabaha bırakın.|When you are both tired, each waits for the other to notice. Finish the one urgent task together and leave the rest until morning.',
 comfort:'İyi niyetle sunduğunuz yardım karşı tarafın o anki ihtiyacına uymadığında geri çevriliyor. “Şimdi sana ne iyi gelir?” diye sormak gereksiz bir kırgınlığı önler.|Help gets turned down when it misses what your partner needs in the moment. A simple “What would help right now?” can spare you both hurt feelings.',
 notice:'Bu rahatlığın bir bedeli var. Birinizin alışkanlığı değiştiğinde öteki eski beklentiyle davranmayı sürdürüyor. Özellikle yoğun haftalarda akşamı nasıl geçirmek istediğinizi önceden konuşun.|Familiarity has a downside. When one person’s needs change, the other keeps doing what used to work. On busy weeks, discuss how you want to spend the evening ahead of time.',
 heat:'Rahatsız olduğunuz şeyi hemen söylemeniz konunun birikmesini önlüyor. Ama cevap vermek için acele ettiğinizde birbirinizin sözünü kesiyorsunuz. Birkaç dakika sonra tartışma ilk konudan kopuyor. Son sözü söylemeye çalıştığınızı fark ettiğinizde ara verip ne zaman devam edeceğinizi kararlaştırın.|Speaking up early keeps grievances from piling up. In the rush to reply, you interrupt each other. Within minutes the original point gets lost. When you catch yourselves fighting for the last word, take a break and agree when to return.',
 tone:'Söylenen sözün ayrıntısını ikiniz de iyi hatırlıyorsunuz. Biriniz şaka yaptığını düşünürken diğeri herkesin içinde küçümsendiğini hissediyor. Sonra konuşma kimin tam olarak ne dediğine takılıyor. “O anda yanımda durmanı bekledim” demek, kırgınlığın nedenini çok daha iyi anlatır.|You both remember the exact words. What one meant as a joke left the other feeling belittled in public. Soon you are debating the wording. “I wanted you on my side in that moment” gets to the hurt more directly.',
 review:'Bir konuyu yeniden ele almak ikinize de ilk anda kaçırdığınız ayrıntıları görme şansı veriyor. Ancak kapanmış bir mesele yeniden açıldığında öteki şaşırıyor. Özellikle önemli bir teklife o anda cevap verme baskısını kaldırın. Kararı hangi gün kesinleştireceğinizi konuşmanız yeterli.|Returning to a subject helps you notice details you missed at first. But reopening a settled matter catches the other person off guard. Take the pressure off giving an immediate answer to an important offer. Agree on a day to make it final.',
 easy:'Biriniz bir fikir ortaya attığında diğeri onu geliştirecek bir şey buluyor. Bu sayede zor meseleleri bile rahatça konuşuyorsunuz. Yalnız, bir fikri beğenmekle ona onay vermeyi karıştırıyorsunuz. Bir planı başkalarına duyurmadan önce ikinizin de kesin kararını sorun.|One person suggests an idea and the other finds a way to improve it. Even difficult conversations come easily. The catch is mistaking enthusiasm for agreement. Check that both of you have decided before announcing a plan to others.',
 debate:'Bir kararı iki farklı yönden incelemeniz hataları erken görmenizi sağlıyor. Biriniz hemen sonuca varmak isterken öteki seçenekleri karşılaştırmaya devam ediyor. Bu yüzden basit bir seçim bile uzuyor. Önce ikinizin de vazgeçemeyeceği birer koşul belirleyip geri kalan seçenekleri eleyin.|Two perspectives help you catch mistakes early. One wants a conclusion while the other is still comparing options. Even a simple choice drags on. Pick one essential condition each and rule out options that fail either test.',
 control:'Birbirinize bağlılığınız, önemli kararlardan haberdar olma isteğinizi artırıyor. Fakat her harcama için açıklama beklemek zamanla güvensizlik yaratıyor. Ortak bir bütçe kullanıyorsanız ikinizin de serbestçe kullanacağı bir pay olsun. Hangi tutarın üstünde birlikte karar vereceğinizi baştan belirleyin.|Being close makes you want a say in important decisions. Accounting for every purchase soon breeds mistrust. A shared household budget works better with some personal spending for each of you. Agree on the amount above which you decide together.',
 load:'Zor bir iş çıktığında sorumluluğu üstlenmekten kaçınmıyorsunuz. Ancak hep aynı kişi ne yapılacağını düşünüp diğerine hatırlatırsa yük eşit dağılmıyor. Faturayı ödemek kadar son tarihini takip etmek de emek. İşleri paylaşırken takibini de işi üstlenen kişiye bırakın.|You step up when there is work to do. In a marriage, the load gets uneven if one person always has to remember and remind. Tracking a bill takes effort as well as paying it. Whoever takes on the task should own the follow-up too.',
 plan:'Ortak bir hedef bulduğunuzda ikiniz de heyecanlanıyorsunuz. Ayrıntıya girince biriniz hemen başlamak isterken diğeriniz önce koşulları görmek istiyor. Bu farkı isteksizlik sanmak kırgınlık yaratıyor. İkinizin de rahatça üstlenebileceği ilk işi seçin ve gerisi için neye ihtiyaç duyduğunuzu konuşun.|You both enjoy having a shared goal. Once you get into the details one of you wants to begin while the other needs more information. Reading that difference as reluctance hurts. Choose a first task you can both take on comfortably and discuss what you need before going further.',
 lasting:'Uzun vadede güçlü yanınız, verdiğiniz sözü günlük hayatta da tutmanız. Birinizin işi yoğunlaştığında diğeri ortak işleri üstleniyor. Geçici bir çözüm kalıcı bir beklentiye dönüşünce kırgınlık başlıyor. Yoğunluk geçtiğinde iş bölümünü yeniden gözden geçirin.|Your strength in marriage is following through on everyday promises. When work gets busy for one of you, the other takes on more at home. Resentment sets in if temporary help becomes a permanent expectation. Revisit the arrangement once the rush passes.',
 family:'Ev düzeni konusunda ailelerinizden taşıdığınız alışkanlıklar önem kazanıyor. Biriniz için haber vermeden gelen misafir evin neşesi, diğeri içinse bozulan bir akşam planı. Kendi evinizin kurallarını birlikte belirlemek ikinizi de rahatlatır. Ailenize bu kararları anlatırken herkes kendi yakınlarıyla konuşsun.|Living together brings family habits into focus. An unannounced visitor delights one person and disrupts the other’s evening. You both feel more at ease setting your own house rules together. Each of you can explain those choices to your own relatives.'
};

export function buildCoupleSynthesis({a,b,hasTimeA=true,hasTimeB=true,cross:allContacts,seventhAndReceptions:ties,juno,elements,composite,overlays,transits,eclipses,nameA,nameB,c,rel,meeting,relationship}){
 const {t,en}=c;
 const timed=hasTimeA&&hasTimeB;
 const cross=allContacts.filter(([p,q])=>(hasTimeA||p!==1)&&(hasTimeB||q!==1));
 const pair=(left,right,hard)=>cross.some(([p,q,angle])=>{
  if(!(left.includes(p)&&right.includes(q)||left.includes(q)&&right.includes(p)))return false;
  const tense=angle===90||angle===180||angle===0&&[6,7,8,9,12,13].includes(Math.max(p,q));
  return hard==null||hard===tense;
 });
 const shared=(planet,hard)=>composite.raw.aspects.some(([p,q,k,err])=>
  (timed||p!==1&&q!==1)&&err<=4&&(p===planet||q===planet)&&Math.min(p,q)<=4&&hard===(k===90||k===180));
 const retro=p=>a.v?.[p]<0||b.v?.[p]<0;
 const houses=[...overlays.aInB,...overlays.bInA].map(o=>o.h);
 const focus=composite.sunHouse??(sign(composite.raw.x[0])+1);
 const verdict=together[focus-1].split('|')[+en];
 const names=[nameA,nameB].map((n,i)=>!n||n==='Sen'||n==='You'||n===nameA&&nameA===nameB||['Diğer Kişi','Partner','1. Kişi','2. Kişi','Person 1','Person 2'].includes(n)
  ?[t('İlk kişi','the first person'),t('Diğer kişi','the other person')][i]:n);
 const va=sign(a.x[3]),vb=sign(b.x[3]),ma=sign(a.x[hasTimeA?1:0])%4,mb=sign(b.x[hasTimeB?1:0])%4;
 const romance=preferences(va,vb,affection,names,c,false);
 const home=preferences(ma,mb,comfort,names,c,true);
 const passion=retro(3)||pair([3],[6],true)?'slow'
  :pair([3],[4,9,13])||houses.some(h=>h===5||h===8)||shared(3,true)?'spark'
  :va===vb||elements.elems[0].count<=3?'date':'missed';
 const domestic=pair([1],[7],true)||shared(7,true)?'space'
  :pair([1],[1,4,6],true)||shared(1,true)?'care':ma===mb?'notice':'comfort';
 const talk=pair([2],[4],true)||pair([4],[0,4],true)||shared(4,true)?'heat'
  :pair([2],[0,1,2,6,12],true)||shared(2,true)?'tone'
  :retro(2)?'review':pair([2],[0,1,2,3],false)||ties.receptions.length||sign(a.x[2])%4===sign(b.x[2])%4?'easy':'debate';
 const committed=juno?.hits.some(h=>h.soft)||ties.seventh.some(s=>s.contact&&!([90,180].includes(s.contact.ang)))||
  pair([6],[0,1,3],false)||houses.includes(7)||shared(6,false);
 const marriage=pair([9],[0,1,4],true)||shared(9,true)?'control'
  :pair([6],[0,4],true)||shared(6,true)||elements.elems[1].count<=3?'load'
  :pair([8],[0,1,3],true)||juno?.hits.some(h=>!h.soft)?'plan':committed?'lasting':'family';
 const section=(id,title,key,opening='')=>{
  const text=(opening?opening+' ':'')+scenes[key].split('|')[+en];
  return {id,title,text};
 };
 const fourPillars=[
  section('passion',t('Sevginizi nasıl gösteriyorsunuz?','How you show affection'),passion,romance),
  section('home',t('Günün yorgunluğu','After a long day'),domestic,home),
  section('talk',t('Fikir ayrılıkları','When you disagree'),talk),
  section('marriage',t('Ortak kararlar','Shared decisions'),marriage)
 ];
 const signals=[['slow','spark'].includes(passion),['care','space'].includes(domestic),['heat','tone','review'].includes(talk),['control','plan'].includes(marriage)];
 const openings=compareNeeds(relationship||'general',a,b,names,c,[ma,mb]);
 const custom=pairContext(relationship,c,focus,signals,openings);
 const report=custom||{verdict,fourPillars};
 report.verdict+=' '+commonGround(a,b,en);
 report.fourPillars.forEach((part,i)=>{
  const example=interaction(cross,i,names,en,relationship);
  if(custom){
   if(example)part.text=openings[i]+' '+example;
  }else{
   const intro=[romance,home,openings[2],openings[3]][i];
   if(example)part.text=intro+' '+example;
   else if(i>=2)part.text=intro+' '+part.text;
  }
 });
 const calendar=coupleCalendar(transits,eclipses,rel,meeting,c,{marriage,talk,domestic,passion,relationship});
 return {...report,...calendar,relationship};
}
export const allCoupleSynthesisTexts=()=>[...together,...Object.values(scenes)];

export function quickReading(res,a,b,moonA,moonB,risingA,risingB,c){
 const {t,en,zodiac}=c,read=s=>s.split('|')[+en];
 const names=a===b?[t('İlk kişi','the first person'),t('Diğer kişi','the other person')]:[zodiac[a],zodiac[b]];
 const emotional=moonA>=0&&moonB>=0;
 const home=emotional?preferences(moonA%4,moonB%4,comfort,names,c,true)+' '+read(scenes[moonA%4===moonB%4?'notice':'comfort']):'';
 const [first,second]=risingA>=0&&risingB>=0?[risingA,risingB]:[a,b];
 const gap=Math.abs(first-second);
 const talk=gap===3||gap===9?'heat':gap%2===1||gap===6?'debate':'easy';
 return [
  [t('Aşk ve yakınlık','Affection'),res.chemistry],
  [t('Günlük hayat','Daily life'),home],
  [t('Fikir ayrılıkları','Disagreements'),read(scenes[talk])],
  [t('Evlilik ve ortak bütçe','Marriage and shared finances'),res.moneyHome],
  [t('Arkadaşlık ve iş','Friends and work'),res.friendsWork]
 ].filter(([,text])=>text);
}
