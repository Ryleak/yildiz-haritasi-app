// Instant, zero-AI answers drawn strictly from the reader's calculated chart, transits, solar returns and cities.
import {owner,sign} from './evidence.js';
import {days,grouped,month} from './periods.js';

const say=(v,en)=>v.split('|')[+en];
const near=150;

export const questions=[
 {id:'marriage',label:'Ne zaman evlenirim?|When will I marry?',kicker:'Evlilik ve kalıcı bağ|Marriage and commitment',figure:'heart',tone:'love',mood:'love'},
 {id:'love',label:'Aradığım aşk ne zaman gelir?|When does real love arrive?',kicker:'Aşk ve çekim dönemlerin|Your love windows',figure:'heart',tone:'love',mood:'wink'},
 {id:'breakup',label:'İlişkide ayrılık sınavı ne zaman?|When are relationship tests?',kicker:'İlişkide yüzleşme ve karar|Relationship turning points',figure:'bolt',tone:'turn',mood:'brave'},
 {id:'family',label:'Yuva, aile ve çocuk teması|Home, family and children',kicker:'Yuva ve ebeveynlik|Home and family rhythm',figure:'home',tone:'gold',mood:'happy'},
 {id:'career',label:'İş ve parada sıçrama ne zaman?|When do work and money open?',kicker:'Kariyer ve kazanç kapıları|Career and income windows',figure:'peak',tone:'earth',mood:'brave'},
 {id:'cities',label:'Hangi şehirde parlarım?|Which city suits me best?',kicker:'Sana iyi gelen şehirler|Your strongest cities',figure:'pin',tone:'air',mood:'wow'}
];

// Personalized style notes by element (fire, earth, air, water) — zero clichés, zero hedges, distinct from #love/#work.
const marriageStyle=[
 'Senin haritanda kalıcı ortaklık uzun süren belirsizlikten değil, karşılıklı netlikten doğar. İki taraf da ne istediğini açıkça masaya koyduğunda karar hızlanır. Hayatı tekdüzeleştirmeyen, kendi yönü olan bir eşle evlilik canlı kalır. Birlikte yeni hedefler koydukça bağınız yıllar içinde daha da sağlamlaşır.|In your chart, lasting partnership grows from plain clarity rather than drawn-out guessing. Once both sides put their intentions on the table, the decision settles fast. Marriage stays alive beside an equal who keeps a direction of their own. Setting fresh goals together strengthens the bond year after year.',
 'Senin haritanda evlilik büyük sözlerden çok güvenilir davranışla kurulur. Sözünü tutan, ortak sorumluluğu adilce paylaşan ve kriz anında sakin kalan biriyle uzun yol yürürsün. Karar vermen zaman alır ama gönlün oturduğunda kolay kolay geri adım atmazsın. Somut düzen kurdukça ilişkinin huzuru belirgin biçimde artar.|In your chart, marriage builds through dependable action rather than grand speeches. You go the distance with someone who keeps promises, shares duties fairly and stays calm under stress. Deciding takes time, yet once your mind settles you rarely look back. Building concrete daily habits steadily deepens the peace between you.',
 'Senin haritanda ciddi birliktelik önce zihinsel yakınlıkla başlar. Gün boyu konuşabildiğin, merakını paylaşan ve seni sıkıştırmayan bir eşle evlilik nefes alır. Çevrenle bağın koptuğunda bunalırsın, bu yüzden ortak bir sosyal alan kurmak ilişkinin omurgasıdır. Sorunları büyütmeden açık sohbetle çözdüğünüzde bağınız kolay dağılmaz.|In your chart, serious partnership begins with mental closeness. Marriage breathes freely beside someone you enjoy talking with daily, who shares your curiosity and gives you room. Isolation drains you, so keeping a lively shared circle anchors the bond. Talking snags through openly keeps your footing solid.',
 'Senin haritanda evlilik dışarıdan nasıl göründüğünden çok içeride kurulan güvenle ayakta durur. Yanında gardını indirebildiğin, duygusal ritmini anlayan ve yuvayı ciddiye alan biriyle kalıcı bağ kurarsın. Kırgınlıkları içine atmak yerine zamanında dile getirdiğinde aradaki yakınlık hiç soğumaz. Sıcak bir ev düzeni ikiniz için de gerçek sığınak olur.|In your chart, marriage stands on inner safety rather than outside appearances. You build for the long run with someone beside whom you drop your guard and who takes home seriously. Speaking hurt feelings before they pile up keeps warmth intact. A steady, welcoming home turns into real shelter for both of you.'
];

const loveStyle=[
 'Kalbin durağanlıktan değil, canlılıktan ve cesur bir ilk adımdan etkilenir. Bir ortamda enerjisi yüksek, kendi ışığı olan insanlar hemen dikkatini çeker. Heyecan yükseldiğinde hızlı bağlanırsın, ama gerçek uyum birkaç sakin hafta geçip gündelik ritminiz tutunca belli olur. Birlikte yeni yerler keşfettiğinizde aradaki çekim kolay sönmez.|Your heart answers to vitality and a bold first move rather than stillness. People with clear presence and warmth catch your eye immediately. Attraction builds fast, and true compatibility shows once a few quiet weeks test your daily rhythm. Exploring new ground together keeps the spark steady.',
 'Aşk sende gösterişli jestlerle değil, düzenli özen ve fiziksel sıcaklıkla büyür. Birinin seni gerçekten dinlemesi, küçük ayrıntıları hatırlaması ve tutarlı kalması kalbini açar. Güveni hızlı harcamazsın, ancak bir kez bağlandığında sadakatin çok güçlüdür. Sade ve huzurlu alışkanlıklar ilişkinin en sağlam yakıtıdır.|Love grows in you through steady care and physical warmth rather than loud theatrics. Someone who listens closely, remembers small details and stays consistent opens your heart. You guard trust carefully, yet once committed your loyalty runs deep. Quiet, dependable routines are the strongest fuel for your bond.',
 'Aşka giden yol sende keskin bir zekâdan ve akan bir sohbetten geçer. Seni güldüren, yeni fikirler açan ve merakını diri tutan biriyle zamanın nasıl geçtiğini anlamazsın. Tekdüze ilişkilerde ilgin çabuk dağılır, bu yüzden ortak öğrenme ve hareket bağınızı taze tutar. Sözün davranışla örtüştüğü yerde kalbin tam olarak yerleşir.|The road to love in you runs through quick wit and effortless conversation. Hours fly beside someone who makes you laugh, sparks new ideas and keeps curiosity alive. Routine boredom cools your interest fast, so shared projects and movement keep affection fresh. Where words match deeds, your heart settles in completely.',
 'Sevgide derinlik ve ruhsal yakınlık ararsın; yüzeysel flörtler seni çabuk yorar. Seni anlamak için çaba gösteren, duygularını küçümsemeyen ve zor gününde yanında duran biri kalbini kazanır. Geçmiş kırgınlıklar başta mesafe koymana yol açar, ancak güven kurulduğunda şefkatin sınır tanımaz. Samimiyet ve mahremiyet ilişkinin gerçek direğidir.|You look for emotional depth and genuine intimacy; shallow flirting drains you fast. Someone who respects your feelings and stands close on rough days wins your heart. Past bruises make you cautious at first, yet once trust holds your warmth runs deep. Honesty and shared privacy form the backbone of your love.'
];

const breakupStyle=[
 'İlişkide kırılma dönemlerin sessizce biriken gerilimlerden çok, özgürlük ve denge ihtiyacıyla tetiklenir. Tek taraflı yük taşıdığında ya da sınırların yok sayıldığında sabrın aniden taşar. Bu dönemler her bağı bitirmez; karşılıklı saygıyı yenileyen ilişkiler daha dürüst bir zemine geçer. Çürüyen ve seni küçülten düzenler ise bu eşiklerde net biçimde sona erer.|Relationship tests in your chart trigger around fairness and breathing room rather than quiet drift. Carrying one-sided weight or having your boundaries ignored snaps your patience quickly. These periods do not end every bond; relationships that restore mutual respect move onto cleaner ground. Ties that shrink you come to a clear close here.',
 'İlişkide sınandığın dönemler, verilen sözlerin günlük hayatta karşılık bulup bulmadığını ortaya koyar. Maddi düzen, ortak sorumluluk ve güven konuları ertelenemez hâle gelir. Yüzeyde uyumlu görünen ama temeli zayıf kalan bağlar bu baskıda çözülür. Gerçek emek verilen ilişkiler ise net kurallar kurularak daha sağlam bir evreye taşınır.|Your relationship tests expose whether promises hold up inside ordinary daily life. Shared finances, practical duties and reliability stop being negotiable. Bonds that looked smooth on the surface yet lacked real footing come apart under this weight. Relationships backed by steady effort emerge stronger with clearer terms.',
 'İlişkide zorlandığın eşikler iletişimin koptuğu, beklentilerin konuşulmadan varsayıldığı anlarda açılır. İki taraf ayrı yönlere gitmeye başladığında eski düzen artık taşınmaz olur. Açık bir konuşmayla yeni bir anlaşma kuran çiftler bu dönemden tazelenerek çıkar. Konuşmayı reddeden ve seni yalnız bırakan bağlar ise burada kopar.|Your relationship turning points surface whenever real communication dries up and expectations go unspoken. Once two people start pulling in separate directions, the old arrangement stops working. Couples who renegotiate honestly come out refreshed. Ties that dodge hard talks and leave you lonely break off cleanly here.',
 'İlişkide kırılma zamanların duygusal güvenin ve sadakatin sınandığı dönemlerdir. Uzun süre içine attığın kırgınlıklar artık saklanamaz ve gerçek yüzleşme başlar. Duygularını ciddiye alan bir partnerle aradaki duvarlar yıkılıp bağ derinleşir. Seni sürekli savunmada bırakan, yorucu ilişkiler ise bu eşiklerde geride kalır.|Your relationship tests strike right at emotional trust and loyalty. Resentments tucked away for years stop staying quiet and force an honest reckoning. Beside a partner who meets your feelings squarely, old walls drop and closeness deepens. Draining bonds that keep you constantly on guard end at these thresholds.'
];

const familyStyle=[
 'Yuva kurma ve aile olma isteğin sende canlı, sıcak ve koruyucu bir enerjiyle çalışır. Çocuklarla ve gençlerle oyun kurmak, onlara cesaret vermek ve kendi ayakları üzerinde durmalarını desteklemek doğanda var. Evin sıkıcı kurallarla değil, hareketle ve neşeyle dolduğunda kendini tamam hissedersin. Harita aile sıcaklığının ve yuva kurma zamanlarının ritmini gösterir; kaç çocuk olacağını ya da tıbbi sonuçları belirlemez.|Your drive to build a home and family carries lively warmth and active encouragement. Playing with children, cheering their nerve and helping them stand on their own feet comes naturally to you. You feel complete when home buzzes with life rather than stiff rules. A birth chart shows family warmth and timing windows; it never fixes a child count or predicts medical outcomes.',
 'Aile ve ebeveynlik senin için sağlam bir düzen, güven ve geleceği düşünerek adım atmak demektir. Sevdiğin insanlara maddi ve manevi olarak dayanıklı bir çatı sunmak seni derinden mutlu eder. Çocuklara sabırla beceri öğretir, istikrarlı bir ev ortamı kurarsın. Harita yuva kurma dönemlerini ve aile yaklaşımını anlatır; kesin çocuk sayısı ya da hamilelik hükmü vermez.|Home and parenting mean steady structure, reliability and planning ahead for you. Giving the people you love a secure, well-tended roof brings deep quiet satisfaction. You teach children real-world skills patiently and keep household life grounded. A birth chart reflects family atmosphere and timing; it never dictates a child count or pregnancy outcome.',
 'Aile içinde senin en güçlü yönün merakı beslemek, konuşmak ve her bireyin kendi sesini bulmasına izin vermektir. Evde kitapların, sohbetin ve gezilerin eksik olmadığı açık fikirli bir ortam kurarsın. Çocuklarla arkadaşça ama net bir bağ kurmak sana çok yakışır. Harita yuva ve aile dönemlerini gösterir; kaç çocuğun olacağını veya sağlık sonuçlarını söylemez.|Inside family life your real gift is nurturing curiosity, open talk and space for each person to find their own voice. You build a bright household full of conversation, books and shared outings. Warm, articulate connection with children suits you effortlessly. A birth chart maps family seasons and style; it does not predict child counts or medical results.',
 'Yuva ve aile senin haritanda duygusal aidiyetin en derin kaynağıdır. Sevdiklerini koruyan, sofrayı ve sıcaklığı önemseyen, şefkatli bir ev ortamı kurarsın. Çocuklara ve yakınlarına koşulsuz güven vermek sende doğal bir içgüdüdür; kendi sınırlarını da koruduğunda bu sevgi hiç yorulmaz. Harita aile kurma pencerelerini ve ebeveynlik dokunuşunu anlatır; çocuk sayısı ya da hamilelik tahmini yapmaz.|Home and family sit at the emotional heart of your chart. You build a tender, protective household built around warmth, shared meals and genuine care. Giving children and loved ones deep emotional security comes instinctively, and keeping your own boundaries keeps that care fresh. A birth chart illuminates family windows and warmth; it never forecasts child counts or pregnancies.'
];

const careerStyle=[
 'Kariyerde sıçrama dönemlerin bekleyerek değil, sorumluluğu üstüne alıp görünür olduğun anlarda açılır. Kendi inisiyatifinle başlattığın işler ve cesur teklifler gelirini hızla yukarı taşır. Bu eşiklerde hızını net bir teslim planıyla birleştirdiğinde kalıcı bir itibar kazanırsın. Doğru zaman geldiğinde ertelemeden masaya oturmak seni rakiplerinin önüne geçirir.|Career breakthroughs in your chart open when you step forward visibly rather than waiting to be picked. Projects you initiate and bold offers lift both your name and income quickly. Pairing that speed with clean follow-through builds lasting authority. Moving promptly when these windows open puts you well ahead of the crowd.',
 'İş ve parada kalıcı yükselişin, biriktirdiğin ustalığın somut bir teklife dönüşmesiyle gelir. Güvenilirliğin ve temiz iş disiplinin bu dönemlerde doğrudan kazanca ve terfiye çevrilir. Emeğinin değerini küçültmeden piyasa karşılığını talep ettiğinde sıçrama çok net olur. Bu pencereler yıllar boyu sürecek sağlam bir gelir omurgası kurar.|Lasting career and income growth arrives when steady craft converts into a concrete offer. Reliability and clean execution turn directly into raises, contracts or leadership during these windows. Asking for true market value instead of discounting yourself makes the leap unmistakable. These seasons build an income foundation that lasts for years.',
 'Mesleki açılımların bağlantıların, iletişim gücün ve yeni fikirleri doğru insanlarla buluşturman üzerinden büyür. Bir konuşma, öneri ya da ortak proje seni tek başına açamayacağın kapılara taşır. Aynı anda dağılmak yerine en kazançlı iki hatta odaklandığında hızlı sonuç alırsın. Adını ve yaptığın işi görünür kıldıkça fırsatlar zincirleme gelir.|Your professional breakthroughs grow through contacts, sharp communication and linking fresh ideas with the right people. A single referral, pitch or collaboration unlocks doors solo grinding never reaches. Focusing on your top two paying paths instead of scattering energy delivers fast results. Keeping your work visible sets off a chain of offers.',
 'İş hayatında yükselişin, insanların güvenini kazandığın ve sezginle ihtiyacı önceden gördüğün alanlarda hızlanır. Daha önce emeğini bilen kişiler bu dönemlerde sana yeni görevler ve kazançlı yollar açar. Sıcak ilişkilerini net ücret ve sınırlarla koruduğunda hem saygınlığın hem gelirin birlikte büyür. İçine sinen bir alanda uzun soluklu başarı kurarsın.|Work momentum climbs fastest where people trust your judgement and you sense real needs early. Contacts who already respect your effort open lucrative roles and referrals during these seasons. Backing your warmth with clear fees and boundaries lifts both respect and income together. You build durable success in work that genuinely fits you.'
];

const phaseOf=(g,today,from)=>!today?(+g.at(-1).slice(0,4)<from?0:2):days(g.at(-1),today)>near?0:days(today,g[0])>near?2:1;

const ageSpan=(g,ageAt,t)=>{
 const a=ageAt(g[0]),z=ageAt(g.at(-1));
 return a===z?t(a+' yaş','Age '+a):t(a+'–'+z+' yaş','Ages '+a+'–'+z);
};

const monthSpan=(g,en)=>{
 const m=[...new Set(g.map(d=>month(d,en)))];
 return m.length>3?m[0]+' – '+m.at(-1):m.join(', ');
};

// Collects matching personal windows from scan list, encounters and solar returns, deduplicated by period.
function gatherWindows({list=[],own=[],solar=[],start,today,ageAt,c},spec){
 const {t,en}=c,items=[];
 const push=(dates,label,kind,goto,minAge=18,maxAge=82)=>{
  if(!dates.length)return;
  const age=ageAt(dates[0]);
  if(age<minAge||age>maxAge)return;
  const ph=phaseOf(dates,today,start);
  items.push({dates,age,ph,label:say(label,en),kind,goto});
 };
 for(const [k,label] of spec.doors||[]){
  const rows=list.filter(([,p,q])=>p===5&&q===k).map(r=>r[0]);
  for(const g of grouped(rows,days))push(g,label,'door','door-'+k,18,75);
 }
 for(const [ps,ks,angs,label] of spec.transits||[]){
  const rows=own.filter(([,p,k,ang])=>ps.includes(p)&&ks.includes(k)&&angs.includes(ang));
  for(const [,p,k,ang] of rows.filter((r,i,a)=>a.findIndex(x=>x[1]===r[1]&&x[2]===r[2]&&x[3]===r[3])===i)){
   const matched=rows.filter(r=>r[1]===p&&r[2]===k&&r[3]===ang).map(r=>r[0]);
   for(const g of grouped(matched,days))push(g,label,'transit','',18,78);
  }
 }
 // Add strongest upcoming solar-return years if we have fewer than 3 upcoming transit windows.
 const upcomingCount=items.filter(x=>x.ph>0).length;
 if(spec.houses?.length&&upcomingCount<3){
  for(let i=0;i<solar.length;i++){
   const ch=solar[i];
   if(ch.year<start||ch.age<18||ch.age>75)continue;
   if(spec.houses.includes(ch.h[0])){
    const already=items.some(x=>Math.abs(x.age-ch.age)<=0);
    if(!already)push([ch.date],spec.solarLabel,'year','year:'+i,18,75);
   }
  }
 }
 // Deduplicate near-identical periods (within 180 days) keeping the richer label (door > transit > year).
 const rank={door:3,transit:2,year:1};
 items.sort((a,b)=>a.dates[0]<b.dates[0]?-1:1);
 const clean=[];
 for(const item of items){
  const prev=clean.find(x=>Math.abs(days(x.dates[0],item.dates[0]))<180&&x.label===item.label);
  if(prev){if(rank[item.kind]>rank[prev.kind])Object.assign(prev,item);continue}
  clean.push(item);
 }
 const live=clean.filter(x=>x.ph===1),ahead=clean.filter(x=>x.ph===2),past=clean.filter(x=>x.ph===0).reverse();
 return {live,ahead:ahead.slice(0,4),past:past.slice(0,2)};
}

function renderList(items,ageAt,c){
 const {t,en}=c;
 return items.map(x=>{
  const tag=x.ph===1?` <b>${t('Şu an açık','Open now')}</b>`:x.ph===0?` <b>${t('Geride kaldı','Behind you')}</b>`:'';
  const cls=x.ph===1?' class="now"':x.ph===0?' class="gone"':'';
  const btn=x.goto?x.goto.startsWith('year:')?` <button type="button" class="askJump" data-year="${x.goto.slice(5)}">${t('Yılı aç','Open year')} →</button>`:` <button type="button" class="askJump" data-goto="${x.goto}">${t('Detaya git','Go to detail')} →</button>`:'';
  return `<li${cls}><strong>${ageSpan(x.dates,ageAt,t)}</strong> ${monthSpan(x.dates,en)} · <em>${x.label}</em>${tag}${btn}</li>`;
 }).join('');
}

export function answerQuestion(id,{birth,list,turns,solar,start,today,ageAt,cityPicks,c}){
 const {t,en}=c,q=questions.find(x=>x.id===id)||questions[0];
 if(id==='cities'){
  const rows=(cityPicks||[]).map(({topic,city,j,i,k,strength})=>
   `<li><strong>${topic}</strong> ${city} · <em>${strength}</em> <button type="button" class="askJump" data-city="${j}" data-body="${i}" data-line="${k}">${t('Haritada gör','See on map')} →</button></li>`
  ).join('');
  const topNames=(cityPicks||[]).slice(0,3).map(x=>x.city).join(', ');
  const text=topNames
   ?t(`Haritanda en güçlü hatların şu şehirlerde toplanır: ${topNames}. Her biri hayatının ayrı bir kapısını öne çıkarır. Aşağıdan istediğin şehre dokunup dünya haritasındaki etkisini hemen okuyabilirsin.`,`Your strongest planetary lines gather in these cities: ${topNames}. Each city lights up a different side of life. Tap any city below to open its full map and personal reading.`)
   :t('Şehir eşleşmelerin hesaplanıyor.','Your city matches are being calculated.');
  return {title:say(q.label,en),kicker:say(q.kicker,en),figure:q.figure,tone:q.tone,mood:q.mood,text,html:rows?`<ul class="askDates">${rows}</ul>`:''};
 }
 const ready=!!turns;
 const own=turns?.own||[];
 const specs={
  marriage:{
   doors:[[18,'Evlilik ve ciddi ortaklık kapısı|Marriage and serious partnership door']],
   transits:[
    [[6],[16],[180],'Kalıcı söz ve ciddi bağlılık dönemi|Lasting commitment period'],
    [[6],[3],[0,120],'İlişkinin resmileşme ve olgunlaşma dönemi|Relationship formalising period'],
    [[5],[3],[0,120],'Aşk ve ortaklıkta destekleyici dönem|Supportive love and partnership period']
   ],
   houses:[7],
   solarLabel:'İlişki ve ortaklık odaklı yıl|Partnership-focused year',
   style:marriageStyle[sign(birth.c[6])%4]
  },
  love:{
   doors:[[3,'Aşk ve yeni tanışma kapısı|Love and meeting door'],[18,'Ciddi ilişki kapısı|Serious relationship door']],
   transits:[
    [[7],[3],[0,120],'Beklenmedik ve güçlü çekim dönemi|Sudden magnetic attraction period'],
    [[8],[3],[0,120],'Derin romantizm ve yakınlık dönemi|Deep romance and closeness period'],
    [[9],[3],[0,120],'Hayatı değiştiren tutkulu bağ dönemi|Transformative love period']
   ],
   houses:[5],
   solarLabel:'Aşk, flört ve heyecan yılı|Year of romance and spark',
   style:loveStyle[sign(birth.x[3])%4]
  },
  breakup:{
   doors:[],
   transits:[
    [[6,7,8,9],[16],[180],'İlişkide yüzleşme ve büyük karar dönemi|Relationship reckoning and decision'],
    [[6,7,8,9],[3],[90,180],'Sevgi ve bağın dayanıklılık sınavı|Test of love and bond durability'],
    [[7,9],[3],[0],'İlişki düzeninde köklü değişim dönemi|Deep shift in relationship structure']
   ],
   houses:[],
   solarLabel:'',
   style:breakupStyle[sign(birth.c[6])%4]
  },
  family:{
   doors:[[20,'Ev, yuva ve aile kapısı|Home and family door']],
   transits:[
    [[6,7,9],[17],[180],'Yuva ve aile düzeninde yeni dönem|New chapter in home and family'],
    [[5],[1],[0,120],'Aile sıcaklığı ve büyüme dönemi|Family warmth and growth period'],
    [[6],[1],[0],'Aile sorumluluğu ve kök salma dönemi|Rooting and family responsibility']
   ],
   houses:[4,5],
   solarLabel:'Yuva ve aile odaklı yıl|Home and family year',
   style:familyStyle[sign(birth.c[4])%4]
  },
  career:{
   doors:[[17,'İş ve kariyer kapısı|Work and career door'],[5,'On iki yıllık yeni büyüme dönemi|Twelve-year growth cycle']],
   transits:[
    [[6,7,9],[17],[0],'Meslekte zirve ve yön değişimi|Career peak and new direction'],
    [[5],[0],[0,120],'Görünürlük ve başarı artışı|Rising visibility and recognition']
   ],
   houses:[10,2],
   solarLabel:'Kariyer ve kazanç yılı|Career and income year',
   style:careerStyle[sign(birth.x[17])%4]
  }
 };
 const sp=specs[id]||specs.marriage;
 const styleText=say(sp.style,en);
 if(!ready){
  return {title:say(q.label,en),kicker:say(q.kicker,en),figure:q.figure,tone:q.tone,mood:q.mood,text:styleText,html:`<p class="askWait">${t('Kişisel tarihlerin hesaplanıyor, birkaç saniye içinde burada görünecek.','Your personal dates are being calculated and will appear here in a few seconds.')}</p>`};
 }
 const found=gatherWindows({list,own,solar,start,today,ageAt,c},sp);
 const upcoming=[...found.live,...found.ahead];
 let html='';
 if(upcoming.length){
  html+=`<p class="askSub"><b>${t('Önündeki ve şu an açık dönemler','Current and upcoming periods')}</b></p><ul class="askDates">${renderList(upcoming,ageAt,c)}</ul>`;
 }else{
  html+=`<p class="askSub">${t('Önündeki yıllarda bu başlıkta sert bir dış geçiş görünmüyor; yönü kendi seçimlerin ve yıllık hedeflerin belirler.','No sharp outer-planet transit stands under this heading ahead; your own choices and yearly plans set the pace.')}</p>`;
 }
 if(found.past.length){
  html+=`<details class="askPast"><summary>${t('Geride bıraktığın benzer dönemler','Similar periods behind you')} (${found.past.length})</summary><ul class="askDates">${renderList(found.past,ageAt,c)}</ul></details>`;
 }
 // Build a crisp share-ready summary combining the next personal window + first 2 sentences of style.
 const lead=upcoming[0]?t(`Sıradaki öne çıkan dönem: ${ageSpan(upcoming[0].dates,ageAt,t)} (${monthSpan(upcoming[0].dates,en)}). `,`Next standout window: ${ageSpan(upcoming[0].dates,ageAt,t)} (${monthSpan(upcoming[0].dates,en)}). `):'';
 return {title:say(q.label,en),kicker:say(q.kicker,en),figure:q.figure,tone:q.tone,mood:q.mood,text:lead+styleText,html};
}

// Builds the "What is open for you right now?" card at the top of the report.
export function nowCard({solar,present,years,marks,today,ageAt,c}){
 const {t,en}=c,ch=solar[present],yr=years[present];
 if(!ch||!yr)return '';
 const alive=!!today;
 const live=marks.find(m=>m.own&&alive&&phaseOf(m.dates,today,ch.year)===1)||marks.find(m=>m.door&&alive&&phaseOf(m.dates,today,ch.year)===1);
 const next=!live&&marks.filter(m=>phaseOf(m.dates,today,ch.year)>0).sort((a,b)=>a.dates[0]<b.dates[0]?-1:1)[0];
 const pick=live||next;
 const pill=pick
  ?`<div class="nowRow"><span>${live?t('Şu an açık dönem','Open right now'):t('Sıradaki dönüm noktası','Next turning point')}</span><b>${pick.title}</b><small>${ageSpan(pick.dates,ageAt,t)} · ${monthSpan(pick.dates,en)}</small><button type="button" class="askJump" data-goto="${pick.id}">${t('Dönemi oku','Read this period')} →</button></div>`
  :'';
 return `<div class="nowHead"><span>${t('Şu an senin için ne açık?','What is open for you right now?')}</span></div>
  <div class="nowGrid">
   <div class="nowRow"><span>${ch.year} · ${t(ch.age+' yaş','Age '+ch.age)}</span><b>${yr.title}</b><small>${t('Bu doğum günü yılının ana başlığı','Main theme of this birthday year')}</small><button type="button" class="askJump" data-year="${present}">${t('Bu yılı oku','Read this year')} →</button></div>
   ${pill}
  </div>`;
}
