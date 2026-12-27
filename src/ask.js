import {sign,owner,structure} from './evidence.js';
import {cuspReading} from './house-cusps.js';
import {houseLink} from './house-links.js';
import {placementNote} from './placements.js';
import {outer} from './outer-placements.js';
import {signReading} from './sign-readings.js';
import {pointReading} from './points.js';

export const questions=[
 ['first','İlk izlenim|First impressions','Yeni bir ortamda nasıl bir izlenim bırakıyorsun?|How do you come across at first?'],
 ['money','Para ve emek|Money and worth','Para kararlarında neye öncelik veriyorsun?|What guides your choices about money?'],
 ['p2','İletişim|Communication','Kendini nasıl anlatıyorsun?|How do you get your point across?'],
 ['family','Ev ve aile|Home and family','Bir yeri sana yuva yapan ne?|What makes a place feel like home?'],
 ['love','Aşk ve keyif|Love and joy','Seni ne heyecanlandırıyor?|What brings you joy?'],
 ['routine','Günlük düzen|Daily routine','Nasıl bir düzende rahat çalışıyorsun?|What kind of routine suits you?'],
 ['marriage','İlişki ve evlilik|Partnership','Bir ilişkide bağlılık senin için ne demek?|What does commitment mean to you?'],
 ['trust','Güven ve paylaşım|Shared resources','Hangi koşullarda paylaşmak sana güven veriyor?|When do you feel safe sharing?'],
 ['travel','Eğitim ve seyahat|Study and travel','Bakış açını ne değiştiriyor?|What changes your perspective?'],
 ['work','Kariyer|Career','İşinde neyle tanınmak istiyorsun?|What do you want to be known for at work?'],
 ['friends','Arkadaşlık|Friendship','Kimlerle ortak bir amaç buluyorsun?|Who shares your sense of purpose?'],
 ['rest','İç dünya|Inner life','Yalnız kaldığında nasıl toparlanıyorsun?|How do you recharge on your own?']
].map(([id,label,prompt],h)=>({id,label,prompt,h}));

const modes={general:'Genel|General',single:'Bekârım|Single',dating:'İlişkim var|In a relationship',married:'Evliyim|Married'};
const local=(v,en)=>v.split('|')[+en];
// The reader supplies the context. Venus, the seventh house ruler and the Moon
// select a different practical question in each of the three relevant houses.
const situations={
 single:[
  'Birini tanırken sana da bir plan önermesi için yer bırak.|When getting to know someone, leave room for them to suggest a plan too.',
  'İlk buluşmada rahat ettiğin tanıdık bir yer seç. Böylece karşındakiyle nasıl hissettiğine daha kolay odaklanırsın.|A familiar setting lets you notice how you feel with someone new.',
  'Yeni tanıştığın biriyle merak ettiğin bir konuyu aç. Farklı fikirlerin sohbeti nasıl etkilediğine bak.|Bring up a subject you care about and see how a new acquaintance handles a difference of opinion.',
  'Birine ilgi duyduğunda onun yanında kendin gibi davranabildiğin anlara dikkat et.|With someone new, notice when you feel free to be yourself.',
  'Yeni bir bağ kurarken ilk anlaşmazlıkta kararın nasıl alındığına bak.|In a new bond, notice how you reach a decision the first time you disagree.',
  'Yeni tanıştığın birinin küçük bir sözü tutması sana büyük vaatlerden daha fazla bilgi verir.|With someone new, a small promise kept tells you more than a grand one.',
  'Bir ilişkiye başlamadan önce ikinizin de “ciddi ilişki” derken ne kastettiğini konuşmak işini kolaylaştırır.|Before committing, compare what a serious relationship means to each of you.',
  'Yeni tanıştığın birine bir sınır koyduğunda verdiği tepki, yanında ne kadar rahat edebileceğini gösterir.|How someone new responds to a boundary tells you how safe it feels to be yourself.',
  'Biriyle yakınlaşırken yardımı hangi noktada kabul edeceğine kendin karar ver.|As you grow close to someone, decide for yourself when to accept help.',
  'Yeni bir ilişkide masrafları nasıl paylaşmayı tercih ettiğini ilk ortak planda söyle.|When making a first plan together, say how you like to split costs.',
  'Yeni tanıştığın biriyle özel bir anını paylaşırken bunun aranızda kalmasını istiyorsan söyle.|When sharing a personal story with someone new, say if you want it kept private.',
  'Yeni birine güvenmek için her şeyi bir anda anlatman gerekmiyor. Küçük bir paylaşımın nasıl karşılandığına bak.|You can build trust gradually. Notice how a small disclosure is received.'
 ],
 dating:[
  'Partnerinle sırayla birer buluşma planlayın. İkinizin de hevesini neyin artırdığını görürsünüz.|Take turns planning dates to discover what excites each of you.',
  'Partnerinle tekrarlamaktan keyif aldığınız küçük bir alışkanlığa bu hafta yer açın.|Make time this week for a small ritual you both enjoy.',
  'Partnerinle birbirinize daha önce hiç sormadığınız birer soru seçin.|Pick a question each of you has never asked the other.',
  'Partnerine en çok hangi ortak anınızı sevdiğini anlat. Onun aklında neyin kaldığını da sor.|Share a favourite memory with your partner and ask what stood out for them.',
  'Partnerinle bir sonraki planınızı yaparken önce ikiniz de kendi tercihinizi söyleyin.|When you plan something together, each state a preference before deciding.',
  'Partnerinle sık sık ertelediğiniz bir plan için ikinizin de ayırabileceği zamanı konuşun.|For a plan you keep postponing, compare the time each of you can give it.',
  'Partnerinle ilişkinin yönünü konuşurken aynı kelimelerden ne anladığınızı birer örnekle anlatın.|When discussing where things are going, give examples of what your words mean.',
  'Partnerine zor bir günde nasıl destek istediğini söyle. Onun için de neyin işe yaradığını sor.|Tell your partner what helps on a hard day and ask what helps them.',
  'Ortak bir karar alırken tek başına karar vermek istediğin konuları da belirt.|When making a shared decision, name what you want to decide independently.',
  'Birlikte yaptığınız bir planın maliyeti birinize ağır geliyorsa bütçeyi yeniden konuşun.|If a joint plan stretches one person’s budget, revisit the cost together.',
  'Partnerinle hangi özel konuların arkadaşlara anlatılabileceğini konuşun.|Agree on which private matters you feel comfortable sharing with friends.',
  'Partnerinle bir kırgınlığı konuşurken kendini yeniden güvende hissetmen için neye ihtiyaç duyduğunu anlat.|When discussing hurt, tell your partner what would help restore trust.'
 ],
 married:[
  'Eşinle uzun zamandır denemek istediğiniz bir şeyi seçin. Bu kez ilk adımı kimin atacağını da konuşun.|Choose something you and your spouse have wanted to try and agree who will start it.',
  'Eşinle bir zamanlar keyifle yaptığınız küçük bir şeyi günlük düzene yeniden ekleyin.|Bring back a small pleasure you and your spouse used to share.',
  'Eşinle evin işlerini konuşmadan geçireceğiniz bir akşamda birbirinize son zamanlarda neye merak sardığınızı anlatın.|Spend an evening away from household logistics and compare what has caught your curiosity lately.',
  'Eşine hâlâ hatırladığın küçük bir jestini anlat. Bugün seni neyin mutlu edeceğini de söyle.|Tell your spouse about a gesture you still remember and what would delight you now.',
  'Eşinle sıradaki ortak kararınızda biriniz çözüm önermeden önce ikinizin de ne istediğini dinleyin.|Before proposing a solution, give each other time to say what you want from the next joint decision.',
  'Eşinle yıllar önce yaptığınız bir iş bölümünün bugünkü koşullarınıza hâlâ uyup uymadığına bakın.|Check whether an old division of responsibilities still suits your marriage today.',
  'Eşinle aynı konuda tekrar tekrar tartışıyorsanız ikiniz de adil bulduğunuz çözümü ayrı ayrı tarif edin.|If an argument keeps returning, each describe what a fair outcome looks like.',
  'Eşine en son hangi davranışının sana yalnız olmadığını hissettirdiğini söyle.|Tell your spouse which recent act made you feel supported.',
  'Eşinle hangi harcamalar için birbirinize danışacağınızı, hangilerini ayrı kararlaştıracağınızı belirleyin.|Agree with your spouse which purchases need a joint decision and which can stay individual.',
  'Eşinle ortak giderlere katkınızı değerlendirirken ücretsiz emeği de hesaba katın.|Include unpaid work when you and your spouse review contributions to the household.',
  'Eşinle özel hayatınızın hangi kısmını ailelerinizle paylaşmak istediğinizi konuşun.|Agree with your spouse what you want to share with your families.',
  'Eşinle hassas bir konuyu açarken o anda dinlenmek mi, birlikte çözüm bulmak mı istediğini söyle.|When raising a sensitive issue with your spouse, say whether you want a listener or help finding a solution.'
 ]
};
export function answerQuestion(id,{birth:b,c,context='general',chart=structure(b)}){
 const {h,label,prompt}=questions.find(q=>q.id===id),{name,zodiac,house,en,t}=c;
 const s=sign(b.c[h]),r=owner(b.c[h]),dest=chart.paths[h],planets=chart.groups[h];
 const i=[4,6,7].indexOf(h),planet=[3,r,1][i];
 const example=i>=0&&Object.hasOwn(situations,context)?local(situations[context][4*i+sign(b.x[planet])%4],en):'';
 const text=[cuspReading(h,s,en),houseLink(h,dest,en),example].filter(Boolean).join(' ');
 const origin=`${house(h+1)} · ${local(label,en)}`;
 const why=t(`${origin} — ${zodiac[s]} burcunun yöneticisi ${name[r]}, ${house(dest+1)}de (${c.areas[dest]}).`,
 `${origin} — ${zodiac[s]} is ruled by ${name[r]} in ${house(dest+1)} (${c.areas[dest]}).`);
 return {id,h,label:local(label,en),title:local(prompt,en),s,r,dest,planets,text,why,example};
}
export function houseMenu(c,mode){
 const {en,t}=c;
 return `<fieldset><legend>${t('İlişki yorumunu sana göre uyarla','Personalise your relationship reading')}</legend><div class="askChips">${Object.entries(modes).map(([key,val])=>`<button type="button" data-mode="${key}" aria-pressed="${key===mode}">${local(val,en)}</button>`).join('')}</div><small>${t('Seçimin 5, 7 ve 8. evdeki örnekleri değiştirir.','Your choice changes the examples in houses 5, 7 and 8.')}</small></fieldset>
 <nav class="houseLinks" aria-label="${t('Evlere git','Jump to a house')}">${questions.map(({id,label,h})=>`<a href="#${id}"><b>${h+1}</b>${local(label,en)}</a>`).join('')}</nav>`;
}
export function houseHtml(b,c,mode,chart){
 const {name,house,zodiac,en,t}=c;
 function reading(p,h){
  const s=sign(b.x[p]),texts=p>9?[pointReading(p,s,c)]:[placementNote(p,h+1,en)||outer[p][h][+en],signReading(p,s,en)];
  return `<details id="placement-${p}" class="placement"><summary>${name[p]} · ${zodiac[s]}${p<10?' · '+house(h+1):''}</summary>${texts.filter(Boolean).map(v=>`<p>${v}</p>`).join('')}</details>`;
 }
 return questions.map(({id})=>{
  const {h,title,label,s,planets,text,why}=answerQuestion(id,{birth:b,c,context:mode,chart});
  return `<section class="portrait house" id="${id}" data-house="${h+1}"><small>${house(h+1)} · ${label} · ${zodiac[s]}</small><h3>${title}</h3><p>${text}</p>
  <details class="basis"><summary>${t('Bu yorum neye dayanıyor?','What is this based on?')}</summary><p>${why}</p></details>
  ${planets.map(p=>reading(p,h)).join('')}${h===0?reading(16,h):h===9?reading(17,h):''}</section>`;
 }).join('');
}
