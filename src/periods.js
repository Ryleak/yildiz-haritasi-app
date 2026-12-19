import {owner} from './evidence.js';
// City lines and dated contacts by life area. Every entry is [Turkish, English].
const $=id=>document.getElementById(id);
// House is the natal house that describes the same life area, counted from zero.
const themes=[
 {title:['Kariyer','Career'],house:9,lines:[
  [0,0,['Yaptığın işin adınla anılması ve karar veren kişi olarak görünmen','Being known by name for your work and being the person who decides']],
  [5,0,['Daha geniş bir yetki alanı, uluslararası ekipler ve mentorluk','Wider authority, international teams and mentoring']],
  [2,0,['Yazı, ticaret, danışmanlık ve bilgi aktarımı','Writing, trade, consulting and passing on knowledge']],
  [6,0,['Uzun vadeli sorumluluk ve kurumsal uzmanlık','Long-term responsibility and expertise within an institution']]]},
 {title:['Evlilik ve ilişkiler','Marriage and relationships'],house:6,lines:[
  [3,3,['Karşılıklı çekim ve birlikte geçirilen zamandan zevk alma','Mutual attraction and pleasure in time spent together']],
  [1,3,['Gündelik yakınlık ve duygusal güven','Everyday closeness and emotional security']],
  [5,3,['Farklı çevrelerden insanlarla tanışma ve ortak hedefler','Meeting people from different circles and building shared aims']],
  [0,3,['Bir ortaklığın içinde kendi kimliğini keşfetme','Discovering your own identity within a partnership']]]},
 {title:['Okul ve yurt dışı','Study and life abroad'],house:8,lines:[
  [5,0,['Üniversite, akademik unvan ve uluslararası kurumlarla bağ kurma','University, academic standing and ties with international institutions']],
  [2,2,['Yeni bir dili günlük hayatta kullanma ve öğrenci çevresine girme','Using a new language every day and finding a place in student life']],
  [2,0,['Araştırma, ders verme ve yayıncılık','Research, teaching and publishing']],
  [5,2,['Başka bir kültürde kendine yeni bir yön bulma','Finding a new direction in another culture']]]},
 {title:['Yuva ve yerleşim','Home and settling down'],house:3,lines:[
  [1,1,['Bir mahalleye alışmak ve aile sıcaklığını yeniden kurmak','Growing used to a neighbourhood and recreating the warmth of family']],
  [3,1,['Ev içinde huzur ve ortak zevklerle şekillenen bir yaşam','Peace at home and a life shaped by shared tastes']],
  [5,1,['Evi büyütme ve yakın çevreye yenilerini katma','A larger home and a widening inner circle']],
  [0,1,['Kendi düzenini kurmak ve kök salmak','Setting up life on your own terms and putting down roots']]]}
];
// Ten bodies by four lines: profession, home, self and partnership.
const lines=[
 [
  ['Burada yaptığın iş görünür olur. Adının arkasında durabileceğin bir görevi üstlenmek ve karar veren kişi olarak tanınmak bu şehrin ana teması.','Your work comes into view here. Taking on a role you can put your name to, and being recognised as the one who decides, is the main theme of this city.'],
  ['Bu şehir kök salma isteğini uyandırır. Önemli olan, kimsenin görmediği saatlerde nasıl bir hayat kurduğun.','This city awakens the wish to put down roots. What matters is the life you build when nobody is watching.'],
  ['Burada kendini ortaya koymak kolaylaşır. Yeni tanıştığın insanlar seni geçmişinle değil, bugünkü duruşunla tanır.','Presenting yourself comes more easily here. New acquaintances meet who you have become, without reference to the past.'],
  ['Bu şehirde güçlü karakterli insanlar hayatına girebilir. Böyle biriyle kurulan bağ, kendi isteklerini de netleştirir.','Strong characters can enter your life in this city. A bond with such a person sharpens your sense of what you want.']
 ],
 [
  ['İnsanların neye ihtiyaç duyduğunu sezmek burada işine yarar. Halkla iç içe, bakım ve güven isteyen görevler bu şehre yakışır.','Sensing what people need becomes useful here. Work with the public that calls for care and trust suits this city.'],
  ['Evinde hissetmeye en yatkın yerlerden biri. Tanıdık kokular, düzenli akşamlar ve bir mahalleye ait olmak bu şehrin özü.','One of the places most likely to feel like home. Familiar smells, regular evenings and belonging to a neighbourhood are its essence.'],
  ['Çevrenin havasını burada hızla içine çekersin. Şehir sıcak gelebilir, ama başkalarının duygusunu taşımamak için yalnız kalacak zaman da gerekir.','The mood of a place is absorbed quickly here. The city can feel warm, though time alone helps keep other people’s feelings at a distance.'],
  ['Gündelik yakınlık öne çıkar. Birinin gününün nasıl geçtiğini sorması, büyük jestlerden daha değerli hâle gelir.','Everyday closeness comes forward. Being asked how the day went can matter more than any grand gesture.']
 ],
 [
  ['Söz burada mesleğe dönüşür. Yazmak, anlatmak, pazarlık etmek veya insanları birbirine bağlamak işin ta kendisi olabilir.','Words turn into a profession here. Writing, explaining, negotiating or connecting people can become the job itself.'],
  ['Ev bir çalışma odasına dönüşür. Kitaplar, uzun sohbetler ve komşularla sık görüşmek bu şehre uyar.','Home turns into a study. Books, long conversations and frequent contact with neighbours fit this city.'],
  ['Merak öne geçer. Yeni bir dil öğrenmek ve sokakları soru sorarak tanımak için canlı bir yer.','Curiosity leads. It is a lively place to learn a language and get to know the streets by asking questions.'],
  ['Burada konuşabildiğin insanlarla karşılaşırsın. Bir ilişkinin gidişatını, anlaşmazlıkların nasıl konuşulduğu belirler.','This city brings people you can talk to. The course of a relationship depends on how disagreements are discussed.']
 ],
 [
  ['Zevkin burada mesleğine katkı sağlar. Tasarım, sanat, diplomasi ve insanları bir araya getiren işler karşılık bulabilir.','Taste becomes a professional asset here. Design, art, diplomacy and work that brings people together can find a response.'],
  ['Evi güzelleştirme ve huzuru koruma isteği artar. Sakin bir sofra ve ortak zevkler bu şehrin en sade ifadesi.','The wish to make a home beautiful and peaceful grows. A calm table and shared tastes are this city’s simplest expression.'],
  ['İnsanlarla kaynaşmak kolaylaşır. Giyimden akşam yürüyüşüne kadar hayatın keyifli yanlarına daha çok yer açılır.','Mixing with people comes easily. From clothes to an evening walk, more room opens for pleasure.'],
  ['Geleneğin aşk ve evlilik için en çok önemsediği şehir türü bu. Karşılıklı çekim, birlikte iyi vakit geçirmenin verdiği güvenle derinleşir.','This is the kind of city tradition values most for love and marriage. Attraction deepens through the trust that comes from enjoying time together.']
 ],
 [
  ['Hırsın burada görünür olur. Rekabetin yoğun olduğu bir alanda hızlı ilerleyebilirsin, ama üstlerle çatışmanın bedeli de yükselir.','Ambition becomes visible here. Progress can be quick in a competitive field, though clashes with authority carry a higher price.'],
  ['Evin içi hareketlenir. Tadilat ve taşınma bu enerjiye yön verir. Konuşulmayan öfke ise duvarların içinde kalır.','Things stir at home. Renovating or moving gives that energy a direction, while unspoken anger stays within the walls.'],
  ['Cesaretin artar, sabrın kısalır. Spor yapmak veya kendi işini başlatmak için itici bir güç, dinlenmek için fazla hareketli bir yer.','Courage grows and patience shortens. The place gives a push to sport or a new venture and leaves little room for rest.'],
  ['Tutku ve tartışma aynı kapıdan girer. Açıkça söylenen bir itiraz, ilişkiyi biriken kırgınlıktan daha iyi korur.','Passion and argument come in through the same door. An objection voiced openly protects a bond better than stored resentment.']
 ],
 [
  ['Mesleki ufkun genişler. Seni destekleyen bir yönetici ya da hoca, uluslararası bir ekip ve daha büyük bir sorumluluk bu şehrin klasik temaları.','Professional horizons widen. A supportive manager or mentor, an international team and greater responsibility are the classic themes of this city.'],
  ['Evin kapısı açık kalır. Geniş bir yaşam alanı, kalabalık sofralar ve aileye katılan yeni insanlar öne çıkar.','The front door stays open. Space, full tables and new faces joining the family come forward.'],
  ['Bu şehir sana daha büyük düşünme cesareti verir. Eğitim ve yurt dışı için umut verici. Verdiğin sözleri ölçülü tutman yerinde olur.','This city encourages you to think bigger. It is hopeful for study and life abroad, and best paired with measured promises.'],
  ['Sana yeni kapılar açan insanlarla tanışma teması güçlü. Farklı bir kültürden gelen bir eş veya cömert bir ortak buna uyar.','Meeting people who open new doors is a strong theme. A partner from another culture or a generous associate fits it.']
 ],
 [
  ['Yavaş ama kalıcı bir yükseliş anlatır. Bu şehir hızlı alkış vermez. Yıllar içinde oluşan uzmanlığın ise kolay sarsılmaz.','A slow and lasting climb. This city is sparing with applause, but expertise built here over years is hard to shake.'],
  ['Ev konusu ağırlaşır. Ailevi sorumluluklar artabilir, yalnızlık hissedilebilir. Sağlam bir düzen kurmak bu yükü hafifletir.','Home carries more weight. Family duties can increase and isolation can be felt. A solid routine lightens the load.'],
  ['İnsanlar seni olduğundan mesafeli görebilir. Disiplin isteyen bir dönem için uygun. Dostluk kurmak biraz zaman alır.','Others may find you more reserved than you feel. The place suits a disciplined period, and friendships take time.'],
  ['Bağlılık burada ciddiye alınır. Geç başlayan veya yaş farkı olan bir ilişki, koşulları açık konuşulduğunda uzun ömürlü olabilir.','Commitment is taken seriously here. A relationship that starts late or spans an age gap can last when its terms are clear.']
 ],
 [
  ['Kariyerin burada düz bir çizgide ilerlemez. Teknoloji, serbest çalışma ve alan değiştirme bu şehrin doğasına uyar.','A career rarely moves in a straight line here. Technology, freelance work and a change of field suit this city.'],
  ['Yerleşik düzen sık sık değişir. Geçici bir ev veya alışılmışın dışında bir yaşam biçimi özgürlük hissi verebilir.','Settled arrangements keep changing. A temporary home or an unusual way of living can bring a sense of freedom.'],
  ['Kendini yeniden tanımlamak kolaylaşır. Şehir heyecan verir, sinirlerini de yorar. Kısa ve yoğun kalışlara yakışır.','Reinvention becomes easier. The city excites and also tires the nerves, which makes it well suited to short, intense stays.'],
  ['Beklenmedik tanışmaların şehri. Bağın sürmesi, iki tarafın da kendi alanını koruyabilmesine bağlı.','A city of unexpected meetings. A bond lasts when both sides can keep a space of their own.']
 ],
 [
  ['Sanat, sinema, müzik ve şifa alanlarına çağırır. Görev tanımını yazılı hâle getirmek, hayal kırıklığını azaltır.','It calls towards art, film, music and healing. Putting the job description in writing reduces disappointment.'],
  ['Ev bir sığınağa dönüşür. Suya yakın, sessiz bir yer ilham verir. Kira ve tapu gibi konularda ise net belge istemek gerekir.','Home turns into a refuge. A quiet place near water inspires, while leases and deeds call for clear paperwork.'],
  ['Sınırların incelir. Yaratıcı bir inziva için güzel. Uzun süre kalmak yön duygunu bulanıklaştırabilir.','Boundaries grow thin. It is lovely for a creative retreat, though a long stay can blur your sense of direction.'],
  ['Romantizm güçlü, ama karşındakini olduğu gibi görmek zorlaşır. Tanımak için zaman ayırmak bağı korur.','Romance runs high, yet seeing the other person clearly takes effort. Time spent getting acquainted protects the bond.']
 ],
 [
  ['Güç ve etki konuları mesleğin merkezine yerleşir. Kriz yönetimi, araştırma ve finans bu şehre yakışır. Görünmeyen çekişmelere dikkat etmek gerekir.','Power moves to the centre of professional life. Crisis work, research and finance suit this city, with an eye on hidden rivalries.'],
  ['Ailenin konuşulmayan konuları yüzeye çıkar. Geçmişle yüzleşmek için derin, dinlenmek için yoğun bir yer.','Unspoken family matters come to the surface. The place is deep enough for facing the past and intense for resting.'],
  ['Varlığın daha yoğun hissedilir. Eski bir kimliği geride bırakmak isteyen biri için güçlü bir durak.','Your presence is felt more strongly. It is a powerful stop for anyone ready to leave an old identity behind.'],
  ['İnsanı değiştiren ilişkilerin şehri. Çekim güçlü. Kıskançlık ve denetim konularını baştan konuşmak gerekir.','A city of relationships that change people. The pull is strong, so jealousy and control deserve an early conversation.']
 ]
];
const lineNames=[['meslek hattı','career line'],['yuva hattı','home line'],['kimlik hattı','identity line'],['ilişki hattı','relationship line']];
const the=(i,c)=>(c.en&&i<2?'the ':'')+c.name[i];
export const lineLabel=(i,k,c)=>c.name[i]+' · '+lineNames[k][+c.en];
export const strength=(d,t)=>d<=2?t('Çok güçlü','Very strong'):d<=5?t('Güçlü','Strong'):d<=10?t('Hafif','Mild'):t('Zayıf','Faint');
const caution=(d,t)=>d<=5?'':d<=10?' '+t('Etkisi hafif, arka planda hissedilir.','The influence is mild and stays in the background.'):' '+t('Bu şehirle bağın zayıf, belirgin bir tema beklenmez.','Your link with this city is faint, so no marked theme is expected.');
const gifts=[
 ['kendini gösterme gücün','your power to shine'],['duygusal ihtiyacın','your emotional need'],['aklın ve sözün','your mind and words'],['sevgin ve zevkin','your affection and taste'],['cesaretin ve hırsın','your courage and ambition'],['şansın ve büyüme isteğin','your luck and wish to grow'],['sabrın ve sorumluluk duygun','your patience and sense of duty'],['özgürlük isteğin','your wish for freedom'],['hayal gücün ve sezgin','your imagination and intuition'],['dönüşüm gücün','your power to transform']
];
// Natal house, house after relocation and rulership make each reading personal.
export function personal(birth,moved,i,c){
 const {t,areas}=c,a=birth.h[i],n=moved.h[i],p=gifts[i][+c.en];
 return a===n?t(`Doğum haritanda ${p} zaten şu alanda kendini gösteriyor: ${areas[a-1]}. Bu şehir onu büyütüyor.`,`In your birth chart, the setting for ${p} is already ${areas[a-1]}. This city amplifies it.`):
  t(`Doğum haritanda ${p} en çok şu alanda: ${areas[a-1]}. Bu şehirde ağırlık değişiyor, öne çıkan alan ${areas[n-1]} oluyor.`,`In your birth chart, the main setting for ${p} is ${areas[a-1]}. In this city the emphasis moves to ${areas[n-1]}.`);
}
export const cityReading=(i,k,d,c)=>lines[i][k][+c.en]+caution(d,c.t);
export function cityMatches(topic,{cities,places,birth,nearest}){
 const group=themes[topic].lines;
 return cities.flatMap((city,j)=>{
  const line=nearest(birth,...places[city]).find(l=>group.some(([a,b])=>a===l.i&&b===l.k));
  return line?[{city,j,...line,text:group.find(([a,b])=>a===line.i&&b===line.k)[2]}]:[];
 }).sort((a,b)=>a.d-b.d);
}
export function atlasTopics(data,c){
 const {t,en,name,num}=c,{birth,rel,axes,display}=data,L=+en,host=$('themes');
 host.innerHTML=`<div class="skytools"><label>${t('Hangi konu için şehir arıyorsun?','What are you looking for in a city?')}<select id="topic">${themes.map(({title},i)=>`<option value="${i}">${title[L]}</option>`).join('')}</select></label></div><div id="picks"></div>`;
 function refresh(){
  const index=+$('topic').value,{title,house}=themes[index],hits=cityMatches(index,data).slice(0,3);
  $('picks').innerHTML=(hits.length?`<p><b>${t('Senin haritanda öne çıkan şehir','The city that stands out in your chart')} · ${display(hits[0].city)}</b></p>`:'')+hits.map(({city,j,i,k,d,text})=>{
   const story=t(`${text[0]} bu şehrin hikâyesinde öne çıkıyor.`,`The story of this city is about ${text[1][0].toLowerCase()+text[1].slice(1)}.`);
   const ruler=owner(birth.c[house])===i?' '+t(`Üstelik ${name[i]} senin haritanda doğrudan bu konuyu yönetiyor, bu yüzden buradaki bağ sende daha da anlamlı.`,`On top of that, ${the(i,c)} rules this very subject in your chart, which gives the link extra meaning.`):'';
   return `<button class="citypick" data-city="${j}" data-body="${i}"><b>${display(city)}</b><span>${strength(d,t)}</span><small class="symbol">${story} ${personal(birth,rel[j],i,c)}${ruler}${caution(d,t)}</small><small>${lineLabel(i,k,c)}</small></button>`;
  }).join('')+`<details class="tech"><summary>${t('Hesap ayrıntısı','Calculation details')}</summary>${hits.map(({city,i,k,d})=>`${display(city)} · ${name[i]} ${axes[k]} · ${num(d)}${t('° boylam farkı','° of longitude')}`).join('<br>')}<br>${t('Bu konuda kullanılan hatlar','Lines used for this topic')} · ${themes[index].lines.map(([p,a])=>name[p]+' '+axes[a]).join(' · ')}</details>`;
 }
 $('topic').onchange=refresh;
 refresh();
}
// Keys are transiting body and natal target, in the chart engine order.
export const transitWords={
 '6-6':['Uzun zamandır taşıdığın bir sorumluluğun sana hâlâ uyup uymadığı belirginleşebilir. Başkalarının beklentisiyle kendi seçimini ayırma ve hayatını daha sağlam bir temele oturtma zamanı.','It can become clear whether a long-carried responsibility still fits. This is a time to separate other people’s expectations from your own choices and put life on firmer ground.'],
 '6-16':['Kendi zamanını koruma isteğin artabilir. Başkalarının senden beklediği rolü yeniden tanımlaman gerekebilir.','The wish to protect your own time can grow. The role others expect from you may need redefining.'],
 '6-17':['Yetkiyle birlikte hesap verme yükünün de arttığı bir görev bu dönemin mesleki hikâyesine uyuyor.','A position that brings more authority and more accountability fits the professional story of this period.'],
 '5-5':['Yaklaşık on iki yılda bir açılan bir büyüme kapısı. Yıllar önce öğrendiğin bir şey, bu kez başkasına aktarabileceğin bir uzmanlığa dönüşebilir.','A door to growth that opens about every twelve years. Something learned long ago can turn into expertise you pass on.'],
 '5-3':['Yeni bir sosyal çevre, bir arkadaşlığın derinleşmesi veya birlikte uzun zamandır hayalini kurduğunuz bir yolculuk bu dönemin ilişki temasına uyuyor.','A new social circle, a friendship growing deeper or a trip long imagined together fits the relationship theme of this period.'],
 '5-17':['Bir çalışmanın daha geniş bir çevreye ulaşması, iş değişikliği kadar mevcut işinde görünür bir sorumluluğu da anlatabilir.','Work reaching a wider audience can point to a change of job or to a more visible responsibility in the current one.'],
 '5-18':['Karşına çıkan birinin sana yeni bir çevre açması öne çıkıyor. Bu kişi bir hayat arkadaşı, iş ortağı ya da danışman olabilir. Evlilik konusunda geleneğin en çok önem verdiği dönemlerden biri.','The emphasis is on someone who introduces you to a new world. This person could be a life partner, a business partner or an adviser. Tradition gives this period particular weight in questions of marriage.'],
 '7-16':['Dışarıdan ani görünen bir yön değişikliğinin arkasında uzun süredir biriken bağımsızlık isteği olabilir.','A change of direction that looks sudden from outside can have a long-building wish for independence behind it.'],
 '7-17':['Yeni bir teknik alan ya da alıştığından farklı bir çalışma düzeni, meslekteki yönünü değiştirebilir.','A new technical field or an unfamiliar way of working can change your professional direction.'],
 '9-17':['Bir kurumun geçirdiği dönüşüm sırasında karar yetkisinin kimde olduğunu daha yakından görebilirsin. Mesleğinle kurduğun bağ kökten değişebilir.','While an institution goes through deep change, it can become easier to see who holds the power to decide. Your own tie to your profession can change at the root.'],
 '5-19':['Bu dönem yabancı dil, üniversite, değişim programı veya başka bir ülkede uzmanlaşma fikrinin öne çıktığı bir hikâyeye uyuyor.','The period fits a story of foreign languages, university, an exchange programme or specialising in another country.'],
 '5-20':['Bir yerde daha kalıcı bir düzen kurma, ev değiştirme veya aileyle yeniden yakınlaşma teması güçleniyor.','The theme of settling somewhere more permanently, moving house or growing closer to family again gains strength.']
};
// Where the subject tends to open in this chart, by the ruler's natal house.
const doors=[
 ['kendi attığın ilk adım','a first step you take yourself'],['kazancın ve elindeki bir beceri','your income and a skill you already have'],['bir yazışma, bir kurs, kardeşin ya da bir komşun','a message, a course, a sibling or a neighbour'],['ailen ya da büyüdüğün yer','your family or the place where you grew up'],['bir hobi, bir etkinlik ya da yaratıcı bir uğraş','a hobby, an event or a creative pursuit'],['iş yerin ve günlük düzenin','your workplace and daily routine'],['bire bir tanıştığın biri, bir ortak ya da danışman','someone met one to one, a partner or an adviser'],['ortak bir para konusu ya da derin bir güven ilişkisi','shared money or a bond of deep trust'],['yurt dışı, üniversite ya da farklı bir kültür','life abroad, university or another culture'],['mesleğin ve yöneticilerin','your profession and the people you report to'],['arkadaş çevren ve birlikte çalıştığın ekipler','your friends and the teams you work with'],['tek başına yürüttüğün bir hazırlık ya da perde arkasındaki biri','quiet preparation or someone behind the scenes']
];
const areas=[[19,['Eğitim ve yurt dışı','Study and life abroad'],8],[17,['İş ve görünürlük','Work and visibility'],9],[18,['Eş, evlilik ve ortaklık','Marriage and partnership'],6],[3,['Aşk ve sosyal çevre','Love and social life'],-1],[20,['Ev ve taşınma','Home and moving'],3]];
const others=[['5-5',['Büyüme ve yeni fırsatlar','Growth and new openings']],['6-6',['Olgunlaşma ve büyük kararlar','Maturity and major decisions']],['6-16',['Kendi sınırlarını çizme','Drawing your own boundaries']],['6-17',['Meslekte ağır sorumluluk','Serious responsibility at work']],['7-16',['Yön değiştirme ve özgürleşme','A change of direction']],['7-17',['Meslekte beklenmedik değişim','Unexpected change at work']],['9-17',['Meslekte köklü dönüşüm','Deep change in profession']]];
// Repeated passes within 450 days belong to the same period.
export function grouped(dates,days){
 const groups=[];
 for(const d of dates){
  const last=groups.at(-1);
  if(last&&days(last.at(-1),d)<=450)last.push(d);else groups.push([d]);
 }
 return groups;
}
const plain=(s,en)=>new Intl.DateTimeFormat(en?'en-GB':'tr-TR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(s.slice(0,10)+'T12:00:00Z'));
const days=(a,b)=>(Date.parse(b.slice(0,10))-Date.parse(a.slice(0,10)))/864e5;
export function periodRows(list,birth,ageAt,c){
 const {t,en,name}=c,L=+en;
 const block=(key,title,note)=>{
  const dates=list.filter(([,p,k])=>key===p+'-'+k).map(r=>r[0]);
  if(!dates.length)return '';
  const rows=grouped(dates,days).map(g=>{
   const a=ageAt(g[0]),z=ageAt(g.at(-1)),age=a===z?a:a+'–'+z;
   return `<strong>${t(age+' yaş','Age '+age)}</strong> · ${g.map(d=>plain(d,en)).join(', ')}`;
  }).join('<br>');
  return `<p><b>${title[L]}</b><br>${rows}<br><span class="symbol">${transitWords[key][L]} ${note}</span></p>`;
 };
 const door=house=>{
  const p=house<0?3:owner(birth.c[house]);
  return t(`Senin haritanda bu konunun kapısı: ${doors[birth.h[p]-1][0]}.`,`In your chart, the way into this subject is ${doors[birth.h[p]-1][1]}.`);
 };
 const focus=p=>t(`Senin haritanda ${name[p]} en çok şu alanda çalışıyor: ${c.areas[birth.h[p]-1]}. Değişimi önce orada arayabilirsin.`,`In your chart ${name[p]} works mainly through ${c.areas[birth.h[p]-1]}, so that is the first place to look for change.`);
 return {
  windows:areas.map(([k,title,house])=>block('5-'+k,title,door(house))).join(''),
  timeline:others.map(([key,title])=>block(key,title,focus(+key[0]))).join('')
 };
}
