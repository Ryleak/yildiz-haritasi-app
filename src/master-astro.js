// Master-astrologer natal & annual layers:
// 1. Natal Sect (Day vs Night chart), Essential Dignities (Domicile/Exaltation), Mutual Receptions, Stelliums & Personal Retrogrades
// 2. Annual Natal Solar & Lunar Eclipses (12 houses × Solar/Lunar) for Year-by-Year readings. Turkish|English.
import {owner,sign} from './evidence.js';
import {month} from './periods.js';

const say=(v,en)=>v.split('|')[+en];

// Classical essential dignities for the 7 traditional planets (0 Sun .. 6 Saturn)
const domicile=[[4],[3],[2,5],[1,6],[0,7],[8,11],[9,10]];
const exaltation=[0,1,5,11,9,3,6];

export const sectText={
 day:'Güneş ufuk üstünde doğduğun için gündüz haritasına sahipsin. Jüpiter en rahat destekçin ve Satürn daha yapıcı bir öğretmen olarak çalışır; Mars’ın hızlı tepkileri ise bilinçli yön ister.|Born with the Sun above the horizon, you carry a Day Chart. Jupiter serves as your warmest ally and Saturn builds constructively, while Mars asks for steady direction.',
 night:'Güneş ufuk altında doğduğun için gece haritasına sahipsin. Venüs en doğal destekçin ve Mars daha odaklı bir güç olarak çalışır; Satürn’ün sınırları ise ekstra sabır ister.|Born with the Sun below the horizon, you carry a Night Chart. Venus acts as your sweetest natural ally and Mars works cleanly, while Saturn asks for patient discipline.'
};

export const natalRetroNotes={
 2:'Merkür geri harekette doğduğun için kararlarını içinden süzerek verir, ayrıntıları çoğu kişiden derin okursun.|Born with Mercury retrograde, you process decisions inwardly and catch subtle details others overlook.',
 3:'Venüs geri harekette doğduğun için sevgide yüzeysel ilgiye kanmaz, gerçek değeri ve sadakati zamana yayarak tartarsın.|Born with Venus retrograde, you look past surface charm and test genuine value and loyalty over time.',
 4:'Mars geri harekette doğduğun için öfkeni hemen dışa vurmaz, enerjini doğru anı bekleyen keskin bir stratejiye dönüştürürsün.|Born with Mars retrograde, you hold fire rather than reacting impulsively, turning drive into sharp strategy.'
};

// Annual Solar & Lunar Eclipse concise house verdicts (12 houses each, zero hedges/cliches, <=24 words/sent)
export const natalEclipseSolar=[
 'Güneş tutulması birinci evinde kişisel imajını, kararlarını ve hayata duruşunu yenileyen güçlü bir başlangıç açar.|A Solar Eclipse in your first house opens a bold fresh start for identity, appearance and personal direction.',
 'Güneş tutulması ikinci evinde yeni bir gelir kapısı, fiyatlama netliği ve somut maddi düzen kurma fırsatı getirir.|A Solar Eclipse in your second house launches a new income stream, clearer worth and firmer financial footing.',
 'Güneş tutulması üçüncü evinde yeni bir eğitim, sözleşme, yakın çevre girişimi ya da ifade projesi başlatır.|A Solar Eclipse in your third house sparks fresh study, contracts, writing or lively local movement.',
 'Güneş tutulması dördüncü evinde taşınma, ev yenileme, mülk adımı ya da yeni bir aile düzeni kapısını aralar.|A Solar Eclipse in your fourth house opens a fresh chapter around home, relocation, property or family roots.',
 'Güneş tutulması beşinci evinde taze bir aşk heyecanı, yaratıcı proje ya da sahnede görünür olma şansı doğurur.|A Solar Eclipse in your fifth house ignites fresh romance, creative output or joyful personal visibility.',
 'Güneş tutulması altıncı evinde yeni bir çalışma rutini, iş düzeni ve verimli günlük alışkanlıklar kurmanı sağlar.|A Solar Eclipse in your sixth house initiates cleaner daily habits, upgraded workflows and fresh work duties.',
 'Güneş tutulması yedinci evinde ciddi bir ilişki başlangıcı, evlilik adımı ya da güçlü bir iş ortaklığı getirir.|A Solar Eclipse in your seventh house opens the door to committed love, marriage steps or key alliances.',
 'Güneş tutulması sekizinci evinde ortak bütçe, kredi, miras ya da derin güven alanında temiz bir sayfa açar.|A Solar Eclipse in your eighth house resets shared finances, debts, investments or deeper intimate trust.',
 'Güneş tutulması dokuzuncu evinde uzak yolculuk, yurt dışı bağlantısı, yüksek eğitim ya da yayıncılık kapısı açar.|A Solar Eclipse in your ninth house launches travel, international links, higher learning or wide new horizons.',
 'Güneş tutulması onuncu evinde yeni bir unvan, terfi, kariyer çıkışı ya da kendi işini görünür kılma dönemi başlatır.|A Solar Eclipse in your tenth house kicks off a visible career leap, fresh title or public milestone.',
 'Güneş tutulması on birinci evinde yeni dostluk çevreleri, güçlü ekip ortaklıkları ve taze gelecek hedefleri getirir.|A Solar Eclipse in your eleventh house opens doors to fresh networks, team ventures and big future plans.',
 'Güneş tutulması on ikinci evinde eski yükleri sessizce bırakıp perde arkasında yeni bir döneme hazırlanmanı sağlar.|A Solar Eclipse in your twelfth house clears outdated weight quietly while preparing your next major launch.'
];

export const natalEclipseLunar=[
 'Ay tutulması birinci evinde artık sana uymayan eski rollerden sıyrılıp kendi çizgini netleştirmeni sağlar.|A Lunar Eclipse in your first house clears outgrown roles and clarifies your personal boundaries sharply.',
 'Ay tutulması ikinci evinde gelir–gider dengesini ve emeğinin gerçek karşılığını tam berraklıkla görünür kılar.|A Lunar Eclipse in your second house brings spending habits and fair compensation into unmistakable focus.',
 'Ay tutulması üçüncü evinde bir süredir bekleyen konuşmayı, anlaşmayı ya da öğrenme sürecini sonuca bağlar.|A Lunar Eclipse in your third house brings a pending talk, contract or learning phase to clear completion.',
 'Ay tutulması dördüncü evinde ev, aile ve yaşam alanı konularında biriken duyguları çözerek yeni denge kurar.|A Lunar Eclipse in your fourth house resolves building home or family feelings to restore inner peace.',
 'Ay tutulması beşinci evinde aşk hayatındaki gerçek hisleri ve yaratıcı emeğinin sonucunu açıkça ortaya çıkarır.|A Lunar Eclipse in your fifth house reveals true romantic feelings and brings a creative effort to harvest.',
 'Ay tutulması altıncı evinde seni yoran dağınık iş alışkanlıklarını kapatıp daha sağlıklı bir ritme geçmeni sağlar.|A Lunar Eclipse in your sixth house closes draining work routines so a cleaner daily rhythm takes hold.',
 'Ay tutulması yedinci evinde ilişkideki gerçek dengeyi görünür kılar; sağlam bağlar derinleşir, yoran şartlar yenilenir.|A Lunar Eclipse in your seventh house highlights partnership balance plainly, deepening true ties and resetting uneven terms.',
 'Ay tutulması sekizinci evinde ortak para, borç ya da gizli bir güven meselesini net bir kararla kapatır.|A Lunar Eclipse in your eighth house brings a joint financial account or deep trust question to crisp closure.',
 'Ay tutulması dokuzuncu evinde uzun süren bir eğitim, hukuki süreç ya da uzak şehir planını somut sonuca ulaştırır.|A Lunar Eclipse in your ninth house brings an academic, legal or distant-travel plan to concrete outcome.',
 'Ay tutulması onuncu evinde uzun süredir verdiğin mesleki emeğin karşılığını ve kariyer yönündeki net sonucu gösterir.|A Lunar Eclipse in your tenth house puts career milestones and the real harvest of your work into clear light.',
 'Ay tutulması on birinci evinde gerçek dostlarını ve seni taşıyan hedefleri ayıklayıp sosyal çevreni sadeleştirir.|A Lunar Eclipse in your eleventh house refines your social circle, keeping true allies and sharp future aims.',
 'Ay tutulması on ikinci evinde zihnini yoran eski bir defteri tamamen kapatıp derin bir içsel ferahlama getirir.|A Lunar Eclipse in your twelfth house closes an exhausting inner chapter cleanly, bringing genuine relief.'
];

// Growth compass by North Node sign (12 signs, 1 crisp actionable sentence each — zero clichés/hedges!).
export const nodeAdvice=[
 'Başkalarının onayını beklemeden kendi kararını hızla verip cesurca öne çıkmak seni büyütür.|Stepping forward boldly and trusting your own fast decisions without waiting for approval grows your path.',
 'Gereksiz krizlerden sıyrılıp sabırlı birikim, sade düzen ve somut güven kurmak sana gerçek huzur getirir.|Stepping past needless drama into patient craft, steady savings and calm footing brings real peace.',
 'Varsayım yapmak yerine merakla soru sormak, dinlemek ve fikrini açıkça anlatmak önündeki kapıları açar.|Asking curious questions, listening closely and expressing ideas plainly unlocks your biggest doors.',
 'Dışarıdaki yarıştan nefes alıp evine, yakınlarına ve kendi iç huzuruna yer açtığında köklerin güçlenir.|Making real room for home, loved ones and private calm alongside outer goals builds lasting strength.',
 'Geri planda saklanmayı bırakıp yaratıcılığını, kalbini ve özgün duruşunu cesurca görünür kılmak seni parlatır.|Stepping out of the wings to share your warmth, creativity and personal mark lets you truly shine.',
 'Dağınık hayalleri günlük somut adımlara, temiz düzene ve pratik ustalığa bağladığında hedefin hızla büyür.|Translating big dreams into clean daily habits and steady practical craft turns vision into results.',
 'Tek başına inat etmek yerine adil iş birliği, diplomasi ve karşılıklı söz hakkı kurmak seni ileri taşır.|Trading solo stubbornness for fair teamwork, tact and equal partnership moves your life forward.',
 'Yüzeysel konforun ötesine geçip tam dürüstlük, derin güven ve ortak kaynakları şeffaf yönetmek gücünü artırır.|Moving beyond surface comfort into radical honesty and transparent shared trust multiplies your power.',
 'Küçük ayrıntılarda boğulmadan geniş vizyona, yeni şehirlere ve büyük öğrenmelere açılmak ufkunu ferahlatır.|Looking past petty details towards travel, higher learning and wide horizons refreshes your direction.',
 'Ev içi alışkanlıklara sığınmak yerine sorumluluk alıp mesleğinde kalıcı ve saygın bir yapı kurmak seni yükseltir.|Owning visible responsibility and building durable professional standing lifts your whole trajectory.',
 'Kişisel ego yarışından çıkıp ortak amaçlar, sağlam dostluklar ve özgün projeler üretmek sana özgürlük kazandırır.|Stepping beyond ego contests into true friendship, shared ideals and original teams brings real freedom.',
 'Her ayrıntıyı kusursuzlaştırma baskısını bırakıp sezgine, şefkate ve yaratıcı akışa güvenmek seni rahatlatır.|Releasing harsh perfectionism to trust intuition, empathy and creative flow restores inner ease.'
];

// Analyze natal Sect, Dignities, Mutual Receptions, Stelliums & Personal Retrogrades + Synthesized 3-Part Life Verdict for #overview!
export function natalSignatureHtml(b,c){
 const {t,en,name,zodiac,kinds,areas}=c;
 const isDay=b.alt>=0;
 const dom=[],ex=[];
 for(let p=0;p<7;p++){
  const s=sign(b.x[p]);
  if(domicile[p].includes(s))dom.push(`${name[p]} (${zodiac[s]})`);
  else if(exaltation[p]===s)ex.push(`${name[p]} (${zodiac[s]})`);
 }
 const receps=[],seenR=new Set();
 for(let p=0;p<7;p++){
  const r=owner(b.x[p]);
  if(r===p||r>6)continue;
  if(owner(b.x[r])===p){
   const k=p<r?`${p}-${r}`:`${r}-${p}`;
   if(!seenR.has(k)){seenR.add(k);receps.push(`${name[p]} ↔ ${name[r]}`)}
  }
 }
 const bySign=Array.from({length:12},()=>[]),byHouse=Array.from({length:12},()=>[]);
 const elems=[0,0,0,0];
 for(let p=0;p<10;p++){const s=sign(b.x[p]);bySign[s].push(p);byHouse[b.h[p]-1].push(p);elems[s%4]++}
 const signStel=bySign.map((ps,i)=>ps.length>=3?`${zodiac[i]} (${ps.length})`:'').filter(Boolean);
 const houseStel=byHouse.map((ps,i)=>ps.length>=3?`${t(`${i+1}. ev`,`H${i+1}`)} (${ps.length})`:'').filter(Boolean);
 const retros=[2,3,4].filter(p=>b.v?.[p]<0);
 const ascRuler=owner(b.x[16]),ascRulerH=b.h[ascRuler],mcSign=sign(b.x[17]);

 // Synthesize 3 Concrete Strengths
 const strengths=[];
 if(dom.length||ex.length){
  strengths.push(t(
   `Güçlü asaletli yerleşimlerin (${[...dom,...ex].slice(0,2).join(', ')}) bu alanlarda sana doğal bir ustalık ve sağlam özgüven verir.`,
   `Strong dignified placements (${[...dom,...ex].slice(0,2).join(', ')}) give you natural mastery and steady footing in those arenas.`
  ));
 }
 const softAsp=b.aspects.find(([a,p,ang])=>a<5&&p<10&&(ang===120||ang===60||(ang===0&&p!==6&&p!==9)));
 if(softAsp){
  const [pa,pb,ang]=softAsp;
  strengths.push(t(
   `${name[pa]} – ${name[pb]} (${kinds[ang]}) bağı zihnini, sevgini ve karar hızını birbirini yormadan aynı yöne toplar.`,
   `Your ${name[pa]}–${name[pb]} (${kinds[ang]}) aligns clarity, affection and momentum in the same direction effortlessly.`
  ));
 }
 if(houseStel.length){
  const hi=byHouse.findIndex(ps=>ps.length>=3);
  strengths.push(t(
   `${hi+1}. evindeki (${areas[hi]}) stelyum bütün enerjini tek sahneye odaklar; en görünür başarıların bu alandan gelir.`,
   `Your stellium in house ${hi+1} (${areas[hi]}) concentrates your drive onto one main stage where top results grow.`
  ));
 }else{
  const domEl=elems.indexOf(Math.max(...elems));
  const elLabel=[t('Ateş (cesaret ve hız)','Fire (nerve and speed)'),t('Toprak (sabır ve somut sonuç)','Earth (patience and tangible results)'),t('Hava (akıl ve iletişim)','Air (clarity and dialogue)'),t('Su (sezgi ve derin bağ)','Water (intuition and empathy)')][domEl];
  strengths.push(t(`Haritanda baskın ${elLabel} vurgusu zor dönemlerde bile seni ayakta tutan ana güçtür.`,`Dominant ${elLabel} energy anchors you firmly even through demanding seasons.`));
 }
 if(receps.length&&strengths.length<3){
  strengths.push(t(`Karşılıklı ağırlama (${receps[0]}) tıkandığın anlarda beklenmedik destek ve çıkış yolu açar.`,`Mutual reception (${receps[0]}) opens unexpected backing and practical workarounds whenever a lane tightens.`));
 }

 // Synthesize 3 Concrete Sensitive Spots (zero forbidden clichés!)
 const watchouts=[];
 const hardAsp=b.aspects.find(([a,p,ang])=>a<5&&p<10&&(ang===90||ang===180||(ang===0&&(p===6||p===9))));
 if(hardAsp){
  const [pa,pb,ang]=hardAsp;
  watchouts.push(t(
   `${name[pa]} – ${name[pb]} (${kinds[ang]}) gerilimi baskı altında sabırsızlık veya aşırı yüklenme çıkarır; tempo düşürüp tek konuya odaklanmak bu düğümü çözer.`,
   `Your ${name[pa]}–${name[pb]} (${kinds[ang]}) stirs impatience or overload under pressure; slowing down to one priority resolves it cleanly.`
  ));
 }
 watchouts.push(isDay
  ?t(`Gündüz haritanda Mars (${areas[b.h[4]-1]}) en hassas sınav noktan; ani öfke yerine planlı hareket büyük kayıpları önler.`,`In your Day Chart, Mars (${areas[b.h[4]-1]}) is your sharpest edge; deliberate pacing beats snap reactions.`)
  :t(`Gece haritanda Satürn (${areas[b.h[6]-1]}) en ağır sorumluluk alanın; ertelemeden düzenli emek verdiğinde sağlam güvene döner.`,`In your Night Chart, Saturn (${areas[b.h[6]-1]}) demands steady discipline; regular follow-through turns weight into authority.`)
 );
 const lowEl=elems.indexOf(Math.min(...elems));
 if(elems[lowEl]<=1){
  const missTip=[
   t('Haritanda ateş eksikliği yüzünden ilk adımı erteleme eğilimi olur; küçük başlangıç tarihleri koymak seni anında hızlandırır.','Low Fire brings hesitation before starting; setting small firm start dates wakes up momentum fast.'),
   t('Haritanda toprak eksikliği yüzünden büyük fikirleri günlük bütçe ve takvime bağlamak özel disiplin ister.','Low Earth means turning big ideas into steady budgets and weekly routines asks for conscious structure.'),
   t('Haritanda hava eksikliği yüzünden duygular yükselince durup dışarıdan bakmak ve konuşarak çözmek ekstra özen ister.','Low Air means pausing to talk things out objectively during emotional moments takes deliberate care.'),
   t('Haritanda su eksikliği yüzünden kırılganlığını saklayıp yalnız mantıkla yürüme alışkanlığı yakın bağları soğutur.','Low Water means hiding tender feelings behind pure logic can leave close relationships feeling cool.')
  ][lowEl];
  watchouts.push(missTip);
 }else if(retros.length){
  watchouts.push(say(natalRetroNotes[retros[0]],en));
 }

 // 3 Concrete Action Rules for This Person's Life!
 const nodeSign=b.x[10]!=null?sign(b.x[10]):sign(b.x[0]);
 const actions=[
  t(`Haritanın yöneticisi ${name[ascRuler]} ${ascRulerH}. evde (${areas[ascRulerH-1]}) duruyor; büyük kararlarını bu eksen üzerine kurduğunda önün hızla açılır.`,`Your chart ruler ${name[ascRuler]} stands in house ${ascRulerH} (${areas[ascRulerH-1]}); anchoring major choices here opens your clearest lane.`),
  t(`Kariyer ve itibar noktan ${zodiac[mcSign]} burcunda; işinde bu burcun tarzını öne çıkardığında kalıcı saygınlık kazanırsın.`,`Your Midheaven stands in ${zodiac[mcSign]}; leaning into this sign’s signature style builds durable career standing.`),
  say(nodeAdvice[nodeSign],en)
 ];

 const pills=[
  `<span class="syncPill ${isDay?'tr-good':'tr-nep'}">${isDay?t('Gündüz Haritası','Day Chart'):t('Gece Haritası','Night Chart')}</span>`,
  `<span class="syncPill tr-good">${t('Yönetici:','Chart Ruler:')} ${name[ascRuler]} (${t(`${ascRulerH}. ev`,`H${ascRulerH}`)})</span>`,
  dom.length?`<span class="syncPill tr-good">${t('Asalet:','Dignified:')} ${dom.slice(0,2).join(', ')}</span>`:'',
  ex.length?`<span class="syncPill tr-good">${t('Yücelimde:','Exalted:')} ${ex.slice(0,2).join(', ')}</span>`:'',
  receps.length?`<span class="syncPill tr-live">${t('Karşılıklı Ağırlama:','Mutual Reception:')} ${receps[0]}</span>`:'',
  houseStel.length?`<span class="syncPill tr-ur">${t('Stelyum:','Stellium:')} ${houseStel[0]}</span>`:signStel.length?`<span class="syncPill tr-ur">${t('Stelyum:','Stellium:')} ${signStel[0]}</span>`:'',
  retros.length?`<span class="syncPill tr-sat">${t('Retro:','Retrograde:')} ${retros.map(p=>name[p]).join(', ')}</span>`:''
 ].filter(Boolean).join('');

 return `<div class="natalSigBox">
  <div class="natalSigPills">${pills}</div>
  <p class="natalSigText">${say(isDay?sectText.day:sectText.night,en)}</p>
  <div class="coupleDynGrid natalDynGrid">
   <section class="coupleDynCard isGood">
    <h4>${t('Güçlü yanların','Your core strengths')}</h4>
    <ul>${strengths.slice(0,3).map(s=>`<li>${s}</li>`).join('')}</ul>
   </section>
   <section class="coupleDynCard isWarn">
    <h4>${t('Hassas noktaların','Your sensitive spots')}</h4>
    <ul>${watchouts.slice(0,3).map(w=>`<li>${w}</li>`).join('')}</ul>
   </section>
  </div>
  <div class="natalActionRow">
   <strong>${t('Seni ileri taşıyacak 3 net adım:','3 concrete steps that move you forward:')}</strong>
   <ol>${actions.map(a=>`<li>${a}</li>`).join('')}</ol>
  </div>
 </div>`;
}

// Render annual Solar & Lunar Eclipses inside a Solar Return year tab!
export function yearEclipsesHtml(eclipses=[],c){
 if(!eclipses.length)return '';
 const {t,en,name,zodiac,kinds,areas}=c;
 const toIso=jd=>new Date((jd-2440587.5)*864e5).toISOString().slice(0,10);
 // Prioritize eclipses with direct natal angle/light hits, then up to 4 per birthday year chronologically
 const ranked=[...eclipses].sort((u,v)=>(v.hit?1:0)-(u.hit?1:0)||u.t-v.t).slice(0,4).sort((u,v)=>u.t-v.t);
 const items=ranked.map(e=>{
  const badge=e.kind==='solar'?t('Güneş Tutulması','Solar Eclipse'):t('Ay Tutulması','Lunar Eclipse');
  const hitTag=e.hit
   ?`<b class="lunState now">${t(`${name[e.hit[0]]} ${kinds[e.hit[1]]}`,`${name[e.hit[0]]} ${kinds[e.hit[1]]}`)}</b>`
   :'';
  const line=say((e.kind==='solar'?natalEclipseSolar:natalEclipseLunar)[e.house-1],en);
  return `<li class="lunationItem${e.hit?' isNow':''}">
   <div class="lunTop"><span class="syncPill ${e.kind==='solar'?'tr-ur':'tr-plu'}">${badge}</span><strong>${month(toIso(e.t),en)}</strong><small>${zodiac[e.sign]}</small>${hitTag}</div>
   <div class="lunWhere">${t(`Doğum haritanın ${e.house}. evi`,`Natal house ${e.house}`)} (${areas[e.house-1]})</div>
   <div class="lunVerdict">${line}</div>
  </li>`;
 }).join('');
 return `<div class="yrEclipseBox">
  <h4 class="syncSubHead">${t('Bu Yılın Güneş & Ay Tutulmaları','Solar & Lunar Eclipses This Year')}</h4>
  <ul class="lunationList">${items}</ul>
 </div>`;
}

export const allMasterAstroTexts=()=>[
 sectText.day,sectText.night,
 ...Object.values(natalRetroNotes),
 ...nodeAdvice,
 ...natalEclipseSolar,
 ...natalEclipseLunar
];
