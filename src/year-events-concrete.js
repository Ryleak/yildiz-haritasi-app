// Concrete real-life annual event synthesizer for "Yıl yıl hayatın".
// Translates each birthday year's exact Solar Return houses, Annual Profection, Progressed Moon/Lunation,
// Annual Eclipses and active Outer Transits into tangible life scenarios across Love/Home, Work/Money,
// Move/Lifestyle + a chronological month-by-month calendar — zero generic boilerplate or cross-year repetition.
import {month,contactName,headOf} from './periods.js';
import {lunationMeta} from './year-synthesis.js';

const say=(v,en)=>v.split('|')[+en];

// Vivid concrete life scenarios per house (1..12), used in dynamic year-specific synthesis & domain cards.
export const houseConcrete=[
 'kişisel imaj, yeni başlangıçlar ve kendi kararların|personal image, fresh starts and independent decisions',
 'gelir artışı, fiyatlama ve somut maddi birikim|income growth, fair pricing and tangible savings',
 'sözleşmeler, yeni eğitim ve yakın çevre trafiği|contracts, fresh study and close-circle movement',
 'taşınma, ev alımı–tadilat ve aile düzeni|relocating, home upgrades and family footing',
 'aşk, flört, yaratıcı projeler ve çocuk gündemi|romance, creative launches and joyful play',
 'iş değişikliği, çalışma düzeni ve günlük verim|job upgrades, daily routines and workflow order',
 'ciddi ilişki, nişan, evlilik veya iş ortaklığı|committed love, marriage steps or business partnerships',
 'borç–kredi düzeni, miras ve ortak bütçe kararları|shared finances, debt clearing and joint assets',
 'yurt dışı, uzun seyahat, akademi veya hukuki süreç|international moves, long travel, study or legal steps',
 'terfi, yeni unvan, kariyer çıkışı ve görünür itibar|promotion, a fresh title, career leap and public standing',
 'yeni dostluk çevresi, ekip projeleri ve büyük hedefler|fresh networks, team ventures and big future aims',
 'yoran bir düzeni kapatma, dinlenme ve perde arkası hazırlık|closing draining chapters, rest and private preparation'
];

// Concrete domain summaries by intensity level (anchored per year with exact triggers so no two years read alike).
export const domainVerdicts={
 love:{
  marriage:'Nişan, evlilik, aynı eve taşınma ya da ilişkinin adını netleştirme gündemi öne çıkar; bekarsan kalıcı bir tanışma kapı çalar.|Engagement, marriage, moving in together or formalising love moves forward; if single, a serious match stands out.',
  romance:'Aşkta taze heyecan, romantik tatiller ve yeni tanışmalar artar; mevcut bağda rutin kırılıp keyif öne geçer.|Fresh romantic spark, dates and shared getaways rise; existing bonds break routine through real joy.',
  test:'İlişkide gizlenen beklentiler ve sorumluluk dengesi masaya gelir; sağlam bağlar netleşir, yoran şartlar yenilenir.|Unspoken expectations and fairness come onto the table; solid bonds deepen while one-sided terms reset.',
  steady:'İlişkilerde dışarıdan sert bir sarsıntı yoktur; bağı düzenli özen, açık sohbet ve ortak günlük ritimle büyütürsün.|Close ties stay free of outside storms; steady affection, honest talk and shared daily rhythm nourish love.'
 },
 work:{
  peak:'Terfi, yeni unvan, yönetici sorumluluğu ya da kendi işini büyütme fırsatı doğrudan sahneye çıkar.|Promotion, a sharper title, leadership duties or scaling your own venture steps directly into view.',
  money:'Maaş artışı, yeni gelir kanalı, borç yapılandırma ya da ortak bütçeyi sağlamlaştırma somut kazanç getirir.|Pay raises, fresh income, clearing debt or strengthening joint budgets brings measurable financial gain.',
  rebuild:'İş ortamını, çalışma saatlerini ya da uzmanlık alanını yenileyerek önündeki birkaç yılın mesleki temelini kurarsın.|Upgrading your job setup, schedule or core speciality lays sturdy career ground for years ahead.',
  steady:'Kariyerde ani sıçrama yerine mevcut uzmanlığı derinleştirme ve bir sonraki büyük çıkışa hazırlanma dönemidir.|Career favours quiet mastery and steady delivery, storing leverage for your next major visible push.'
 },
 move:{
  home:'Taşınma, ev alımı–kiralama, tadilat ya da ailede yeni bir yerleşim düzeni somut karara bağlanır.|Relocating, buying or leasing a home, renovating or reshaping family living arrangements turns concrete.',
  abroad:'Uzak şehir, yurt dışı başvurusu, uzun seyahat, yüksek eğitim ya da uluslararası iş kapısı açılır.|Distant cities, international plans, long travel, higher study or cross-border work opens real doors.',
  close:'Kısa yolculuklar, sözleşmeler, araç–evrak işleri ve yeni sosyal bağlantılar yıl boyunca hızlanır.|Short trips, contracts, paperwork, transport upgrades and lively new contacts accelerate all year.',
  rest:'Sürekli adres değiştirmek yerine yaşam alanını sadeleştirme, dinlenme ve gereksiz yükleri bırakma yılıdır.|Rather than uprooting, simplifying your base, resting and trimming stale obligations restores strength.'
 }
};

// Score active houses & concrete life domains from all 5 layers (SR Rising, SR Sun/Moon/Lord, Profection, Progress, Eclipses, Transits).
export function analyzeYearDomains(b,ch,sr,fresh,breaks,c){
 const {t,en,areas,name,zodiac}=c;
 const p=ch.prog;
 const profH=(ch.age%12)+1;
 const w=Array(13).fill(0);
 const add=(h,pts)=>{if(h>=1&&h<=12)w[h]+=pts};

 add(sr.ascNatalHouse,4.0);
 add(sr.sunHouse,3.2);
 add(sr.moonHouse,2.0);
 add(sr.lordHouse,2.2);
 add(profH,2.8);
 if(p){
  add(p.moonHouse,2.6);
  if(p.lunation)add(p.lunation.house,3.5);
 }
 for(const e of (ch.eclipses||[]))add(e.house,e.hit?3.4:1.6);

 const toIso=jd=>new Date((jd-2440587.5)*864e5).toISOString().slice(0,10);
 const firstMonthOf=(houses)=>{
  const ecl=(ch.eclipses||[]).find(e=>houses.includes(e.house));
  if(ecl)return month(toIso(ecl.t),en);
  return '';
 };

 const relTr=fresh.find(e=>[3,16,1].includes(e.k));
 const workTr=fresh.find(e=>[17,0,6].includes(e.k));
 const hasHardRel=fresh.some(e=>[3,16,1].includes(e.k)&&(e.p===6||e.p===7||e.p===9)&&(e.ang===90||e.ang===180));
 const hasSoftRel=fresh.some(e=>[3,16].includes(e.k)&&(e.p===5||(e.p===6&&e.ang!==90&&e.ang!==180)));
 const hasCareerTr=fresh.some(e=>[17,0].includes(e.k)&&(e.p===5||e.p===6||e.p===9));

 // 1. Love & Relationships
 let loveKey='steady',loveTag=t('Sakin & Dengeli','Calm & Steady');
 if(w[7]>=5||hasSoftRel){loveKey='marriage';loveTag=t('Ciddi Adım & Evlilik','Commitment & Marriage')}
 else if(hasHardRel||((w[7]>=3||w[8]>=4)&&fresh.some(e=>e.p===6||e.p===7||e.p===9))){loveKey='test';loveTag=t('Netleşme & Denge Sınavı','Clarity & Balance Test')}
 else if(w[5]>=4){loveKey='romance';loveTag=t('Aşk, Flört & Canlılık','Romance & Vitality')}
 const loveWhen=relTr?month(relTr.dates[0],en):firstMonthOf([5,7,8]);
 const loveLead=loveWhen?t(`${loveWhen} civarı öne çıkar: `,`Peaks around ${loveWhen}: `):t(`${ch.year} (${zodiac[sr.moonSign]} Ay) ritmi: `,`${ch.year} (${zodiac[sr.moonSign]} Moon) tone: `);

 // 2. Work, Career & Money
 let workKey='steady',workTag=t('İstikrarlı İlerleyiş','Steady Craft');
 if(w[10]>=4.5||hasCareerTr){workKey='peak';workTag=t('Terfi, Unvan & Görünürlük','Promotion & Visibility')}
 else if(w[2]>=4||w[8]>=4.5){workKey='money';workTag=t('Gelir, Bütçe & Yatırım','Income & Finances')}
 else if(w[6]>=4||w[3]>=4.5){workKey='rebuild';workTag=t('İş Düzeni & Uzmanlaşma','Workflow & Skills')}
 const workWhen=workTr?month(workTr.dates[0],en):firstMonthOf([2,6,8,10]);
 const workLead=workWhen?t(`${workWhen} civarı hızlanır: `,`Gains speed around ${workWhen}: `):t(`Yıl lordu ${name[sr.lord]} (${sr.lordHouse}. ev): `,`Year lord ${name[sr.lord]} (H${sr.lordHouse}): `);

 // 3. Home, Move & Horizon
 let moveKey='rest',moveTag=t('Sadeleşme & Denge','Simplifying & Rest');
 if(w[4]>=4.2){moveKey='home';moveTag=t('Taşınma, Ev & Aile','Move, Home & Family')}
 else if(w[9]>=4.2){moveKey='abroad';moveTag=t('Yurt Dışı, Seyahat & Eğitim','Abroad, Travel & Study')}
 else if(w[3]>=4||w[11]>=4.5){moveKey='close';moveTag=t('Sözleşme, Trafik & Çevre','Contracts, Trips & Circle')}
 const moveWhen=firstMonthOf([3,4,9,12]);
 const moveLead=moveWhen?t(`${moveWhen} tutulmasıyla hareketlenir: `,`Activated by the ${moveWhen} eclipse: `):t(`${ch.age} yaş yaşam ritmi: `,`Age ${ch.age} rhythm: `);

 // Chronological month-by-month calendar for THIS birthday year!
 const cal=[];
 for(const e of (ch.eclipses||[])){
  const iso=toIso(e.t);
  cal.push({
   date:iso,
   when:month(iso,en),
   badge:e.kind==='solar'?t('Güneş Tutulması','Solar Eclipse'):t('Ay Tutulması','Lunar Eclipse'),
   cls:e.kind==='solar'?'tr-ur':'tr-plu',
   title:e.hit
    ?t(`${say(houseConcrete[e.house-1],false)} · Doğrudan ${name[e.hit[0]]} tetiği`,`${say(houseConcrete[e.house-1],true)} · Direct ${name[e.hit[0]]} hit`)
    :say(houseConcrete[e.house-1],en),
   hot:!!e.hit
  });
 }
 for(const e of fresh){
  const iso=e.dates[0].slice(0,10);
  const past=ch.year<new Date().getFullYear();
  cal.push({
   date:iso,
   when:[...new Set(e.dates.map(d=>month(d,en)))].slice(0,2).join(' · '),
   badge:e.p===5?t('Fırsat Transiti','Opportunity Transit'):e.p===6?t('Yapı & Sınav','Structure & Test'):t('Büyük Dönüşüm','Major Shift'),
   cls:e.p===5?'tr-good':e.p===6?'tr-sat':'tr-ur',
   title:`${say(headOf(e.p,e.k,e.ang,past,ch.age),en)} · ${contactName(e,c)}`,
   hot:e.p>=6
  });
 }
 for(const m of breaks){
  const iso=m.dates[0].slice(0,10);
  cal.push({
   date:iso,
   when:month(iso,en),
   badge:t('Büyük Kırılma','Major Turning Point'),
   cls:'tr-plu',
   title:m.title,
   hot:true
  });
 }
 if(p?.lunation){
  cal.push({
   date:ch.date.slice(0,10),
   when:t(`${ch.year} yılı içi`,`During ${ch.year}`),
   badge:say(lunationMeta[p.lunation.kind].badge,en),
   cls:'tr-live',
   title:t(`İlerletilmiş ${say(lunationMeta[p.lunation.kind].badge,false)} · ${say(houseConcrete[p.lunation.house-1],false)}`,`Progressed ${say(lunationMeta[p.lunation.kind].badge,true)} · ${say(houseConcrete[p.lunation.house-1],true)}`),
   hot:true
  });
 }
 cal.sort((a,b)=>a.date.localeCompare(b.date));

 const ranked=Array.from({length:12},(_,i)=>({h:i+1,v:w[i+1]})).sort((a,b)=>b.v-a.v);
 return {
  top1:ranked[0].h,top2:ranked[1].h,
  domains:[
   {id:'love',head:t('Aşk, İlişki & Evlilik','Love, Partner & Marriage'),tag:loveTag,cls:loveKey==='marriage'||loveKey==='romance'?'tr-good':loveKey==='test'?'tr-sat':'tr-nep',text:loveLead+say(domainVerdicts.love[loveKey],en)},
   {id:'work',head:t('İş, Kariyer & Para','Work, Career & Money'),tag:workTag,cls:workKey==='peak'||workKey==='money'?'tr-good':workKey==='rebuild'?'tr-ur':'tr-nep',text:workLead+say(domainVerdicts.work[workKey],en)},
   {id:'move',head:t('Ev, Şehir & Yaşam','Home, Move & Lifestyle'),tag:moveTag,cls:moveKey==='home'||moveKey==='abroad'?'tr-ur':moveKey==='close'?'tr-good':'tr-nep',text:moveLead+say(domainVerdicts.move[moveKey],en)}
  ],
  calendar:cal.slice(0,6)
 };
}

// Render concrete Domain Cards (<ul> so structured telemetry stays distinct from prose essays) + Month-by-Month Calendar!
export function renderYearConcreteHtml(dom,ch,c){
 const {t}=c;
 const cards=`<ul class="yrDomainGrid">${dom.domains.map(d=>`
  <li class="yrDomainCard">
   <div class="yrDomainTop"><strong>${d.head}</strong><span class="syncPill ${d.cls}">${d.tag}</span></div>
   <div class="yrDomainTxt">${d.text}</div>
  </li>`).join('')}</ul>`;
 const calHtml=dom.calendar.length
  ?`<div class="yrCalBox">
     <h4 class="syncSubHead">${t(`${ch.year} Ay Ay Kritik Tarihler (Transit & Tutulma)`,`${ch.year} Key Months Calendar (Transits & Eclipses)`)}</h4>
     <ul class="yrCalList">${dom.calendar.map(it=>`
      <li class="${it.hot?'isHot':''}">
       <span class="syncPill ${it.cls}">${it.badge}</span>
       <b>${it.when}</b>
       <span>${it.title}</span>
      </li>`).join('')}</ul>
    </div>`:'';
 return cards+calHtml;
}

export const allYearConcreteTexts=()=>[
 ...Object.values(domainVerdicts.love),
 ...Object.values(domainVerdicts.work),
 ...Object.values(domainVerdicts.move)
];
