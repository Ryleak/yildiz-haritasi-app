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

// Analyze natal Sect, Dignities, Mutual Receptions, Stelliums & Personal Retrogrades for #overview!
export function natalSignatureHtml(b,c){
 const {t,en,name,zodiac,areas}=c;
 const isDay=b.alt>=0;
 const dom=[],ex=[];
 for(let p=0;p<7;p++){
  const s=sign(b.x[p]);
  if(domicile[p].includes(s))dom.push(`${name[p]} (${zodiac[s]})`);
  else if(exaltation[p]===s)ex.push(`${name[p]} (${zodiac[s]})`);
 }
 // Mutual Receptions among classical 0..6
 const receps=[],seenR=new Set();
 for(let p=0;p<7;p++){
  const r=owner(b.x[p]);
  if(r===p||r>6)continue;
  if(owner(b.x[r])===p){
   const k=p<r?`${p}-${r}`:`${r}-${p}`;
   if(!seenR.has(k)){seenR.add(k);receps.push(`${name[p]} ↔ ${name[r]}`)}
  }
 }
 // Stelliums (3+ planets from 0..9 in same sign OR same house)
 const bySign=Array.from({length:12},()=>[]),byHouse=Array.from({length:12},()=>[]);
 for(let p=0;p<10;p++){bySign[sign(b.x[p])].push(p);byHouse[b.h[p]-1].push(p)}
 const signStel=bySign.map((ps,i)=>ps.length>=3?`${zodiac[i]} (${ps.length})`:'').filter(Boolean);
 const houseStel=byHouse.map((ps,i)=>ps.length>=3?`${t(`${i+1}. ev`,`H${i+1}`)} (${ps.length})`:'').filter(Boolean);
 const retros=[2,3,4].filter(p=>b.v?.[p]<0);

 const pills=[
  `<span class="syncPill ${isDay?'tr-good':'tr-nep'}">${isDay?t('Gündüz Haritası (Sect)','Day Chart (Sect)'):t('Gece Haritası (Sect)','Night Chart (Sect)')}</span>`,
  dom.length?`<span class="syncPill tr-good">${t('Yönetici:','Domicile:')} ${dom.join(', ')}</span>`:'',
  ex.length?`<span class="syncPill tr-good">${t('Yücelimde:','Exalted:')} ${ex.join(', ')}</span>`:'',
  receps.length?`<span class="syncPill tr-live">${t('Karşılıklı Ağırlama:','Mutual Reception:')} ${receps.join(', ')}</span>`:'',
  signStel.length?`<span class="syncPill tr-ur">${t('Burç Stelyumu:','Sign Stellium:')} ${signStel.join(', ')}</span>`:'',
  houseStel.length?`<span class="syncPill tr-ur">${t('Ev Stelyumu:','House Stellium:')} ${houseStel.join(', ')}</span>`:'',
  retros.length?`<span class="syncPill tr-sat">${t('Doğumda Retro:','Natal Retrograde:')} ${retros.map(p=>name[p]).join(', ')}</span>`:''
 ].filter(Boolean).join('');

 const extraLines=[];
 if(houseStel.length){
  const hi=byHouse.findIndex(ps=>ps.length>=3);
  extraLines.push(t(
   `Haritanda ${hi+1}. evde (${areas[hi]}) güçlü bir stelyum toplanmış; hayatındaki en belirgin odak ve tekrar eden başarı alanı burasıdır.`,
   `A strong stellium gathers in your house ${hi+1} (${areas[hi]}), making this life area your central stage of focus and achievement.`
  ));
 }
 if(retros.length)extraLines.push(say(natalRetroNotes[retros[0]],en));

 return `<div class="natalSigBox">
  <div class="natalSigPills">${pills}</div>
  <p class="natalSigText">${say(isDay?sectText.day:sectText.night,en)}${extraLines.length?' '+extraLines.join(' '):''}</p>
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
 ...natalEclipseSolar,
 ...natalEclipseLunar
];
