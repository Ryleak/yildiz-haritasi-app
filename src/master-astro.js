// Master-astrologer natal & annual layers:
// 1. Natal Sect (Day vs Night chart), Essential Dignities (Domicile/Exaltation), Mutual Receptions, Stelliums & Personal Retrogrades
// 2. Annual Natal Solar & Lunar Eclipses (12 houses × Solar/Lunar) for Year-by-Year readings. Turkish|English.
import {month} from './periods.js';

const say=(v,en)=>v.split('|')[+en];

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
