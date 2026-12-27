// Measurement-free filterable Signs, Moon, Rising & Deep Compatibility Guide (#guideView).
// Lets anyone explore 12 Sun × 12 Moon × 12 Rising × Women/Men/General + all 78 Sun pairs deeply without endless scrolling.
import {en,T} from './language.js';
import {terms} from './evidence.js';
import {figures,zodiacLook} from './card.js';
import {openCustomCard} from './share.js';
import {signRelation,synastry} from './synastry.js';
import {hydrateSynastryReport,renderSynastryReport} from './synastry-view.js';
import {ascOptions,careerOptions,formatRectifyHit,rectifyEvents,rectifyNotes} from './rectify.js';
import {
 hobbiesLife,loveDynamics,loveGeneral,loveMen,loveWomen,moneyStyle,moonGuide,
 risingMask,signCareers,signCharacter,signFacts,signHobbies,signStrengths,
 signTemperament,signWatchouts,sunInRising,sunMoonBlend,workMoney
} from './catalog-data.js';
import {deepPairMatch} from './catalog-match.js';

const say=(v,e)=>v.split('|')[+e];
const miniStar=s=>{
 const f=figures[s];
 if(!f)return '';
 const ls=f.lines.map(([a,b])=>`<line x1="${f.points[a][0]}" y1="${f.points[a][1]}" x2="${f.points[b][0]}" y2="${f.points[b][1]}"/>`).join('');
 const ps=f.points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===f.face?7.5:4.5}"/>`).join('');
 return `<svg class="miniStar" viewBox="0 0 100 100" aria-hidden="true">${ls}${ps}</svg>`;
};
const elemNames=['Ateş|Fire','Toprak|Earth','Hava|Air','Su|Water'];
const modNames=['Öncü|Cardinal','Sabit|Fixed','Değişken|Mutable'];
const topMatches=s=>[(s+4)%12,(s+8)%12,(s+6)%12,(s+2)%12,(s+10)%12];

const esc=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function setupCatalog(host,onBackToForm,tools={}){
 const state={
  tab:'sign',
  sun:8,
  moon:-1,
  rising:-1,
  lens:'general',
  signSection:'character',
  matchMode:'chart',
  aSun:8,aMoon:-1,aRising:-1,aLens:'man',
  bSun:4,bMoon:-1,bRising:-1,bLens:'woman',
  matchSection:'overview',
  chartForm:{
   aWho:'',aD:'',aM:'',aY:'',aH:'12',aMin:'00',aNoTime:false,aCity:'',aSite:null,
   bWho:'',bD:'',bM:'',bY:'',bH:'12',bMin:'00',bNoTime:false,bCity:'',bSite:null,
   mD:'',mM:'',mY:''
  },
  chartResult:null,
  chartBusy:false,
  chartErr:'',
  rectForm:{
   who:'',d:'',m:'',y:'',city:'',site:null,
   window:'all',startH:'17',startMin:'40',endH:'17',endMin:'59',career:'none',ascHint:'none',
   events:[
    {type:'marriage',d:'',m:'',y:'',note:''},
    {type:'firstjob',d:'',m:'',y:'',note:''},
    {type:'promotion',d:'',m:'',y:'',note:''},
    {type:'move',d:'',m:'',y:'',note:''},
    {type:'study',d:'',m:'',y:'',note:''}
   ]
  },
  rectResult:null,
  rectBusy:false,
  rectErr:''
 };

 const loveBy=(s,lens)=>say((lens==='woman'?loveWomen:lens==='man'?loveMen:loveGeneral)[s],en);
 const lensTag=lens=>lens==='woman'?T('Kadın','Woman'):lens==='man'?T('Erkek','Man'):T('Genel','General');

 function render(){
  const c=terms(en),{zodiac,t}=c;
  const opts=(sel,noneLabel)=>
   (noneLabel?`<option value="-1"${sel===-1?' selected':''}>${noneLabel}</option>`:'')+
   zodiac.map((z,i)=>`<option value="${i}"${sel===i?' selected':''}>${signFacts[i].sym} ${z}</option>`).join('');
  const segLens=(attr,cur)=>[
   ['general',t('Genel','General')],
   ['woman',t('Kadın','Woman')],
   ['man',t('Erkek','Man')]
  ].map(([k,lbl])=>`<button type="button" ${attr}="${k}" aria-pressed="${cur===k}">${lbl}</button>`).join('');

  const pageMeta={
   sign:{
    h:t('Burç, Ay & Yükselen Rehberi','Signs, Moon & Rising Guide'),
    p:t('12 burcun karakterini, huyunu, aşkını, işini, hobilerini ve isteğe bağlı Ay ile Yükselen birleşimlerini sekmelerle incele.','Explore all 12 signs across character, temperament, love, career, hobbies, and optional Moon and Rising blends.')
   },
   match:{
    h:t('Eş & Harita Uyumu','Partner & Chart Compatibility'),
    p:t('İki kişinin doğum tarihi, saati ve şehriyle gerçek harita açıları, BiWheel çift çemberi, Kompozit harita, tutulmalar ve 24 aylık ilişki transitlerini çıkar.','Run full two-chart synastry, dual BiWheel, Midpoint Composite chart, eclipses and 24-month relationship transits using exact birth dates and times.')
   },
   rectify:{
    h:t('Doğum Saati Bul (Rektifikasyon)','Find Your Birth Time (Rectification)'),
    p:t('Doğum saatini bilmiyor ya da dar bir dakika aralığından emin olmak istiyorsan hayatındaki kırılımlardan sekiz ayrı astroloji tekniğiyle en tutarlı aday saatleri hesapla.','Estimate an unknown birth time or narrow a tight minute window by cross-checking major life milestones across eight astrological methods.')
   }
  }[state.tab];

  const head=`<div class="catHead">
   <h1>${pageMeta.h}</h1>
   <p>${pageMeta.p}</p>
  </div>`;

  let body='';
  if(state.tab==='sign'){
   const s=state.sun,m=state.moon,r=state.rising,hasM=m>=0,hasR=r>=0;
   const fact=signFacts[s];
   const layers=[`${zodiac[s]} ${t('Burcu','Sun')}`];
   if(hasM)layers.push(`${zodiac[m]} ${t('Ay','Moon')}`);
   if(hasR)layers.push(`${zodiac[r]} ${t('Yükselen','Rising')}`);
   const title=layers.join(' · ')+(state.lens==='general'?'':' ('+lensTag(state.lens)+')');

   const signTiles=zodiac.map((z,i)=>{
    const f=signFacts[i];
    return `<button type="button" class="signTile elem${i%4}" data-sun="${i}" aria-pressed="${s===i}">
     <span class="signSym" aria-hidden="true">${f.sym}</span>
     <span class="signName">${z}</span>
     <small>${say(f.dates,en)}</small>
    </button>`;
   }).join('');

   const activeLayers=1+(hasM?1:0)+(hasR?1:0);
   const filterBar=`<div class="catFilters">
    <div class="catFilterHead">
     <span>${t('Güneş burcunu seç','Choose your Sun sign')}</span>
     <small>${say(elemNames[s%4],en)} · ${say(modNames[s%3],en)}</small>
    </div>
    <div class="signGrid">${signTiles}</div>
    <div class="catControlBar">
     <label class="catField">
      <span>${t('Ay burcu','Moon sign')} <em>${t('İsteğe bağlı','Optional')}</em></span>
      <select id="catMoon">${opts(m,t('Ay burcu seçme','No Moon sign'))}</select>
     </label>
     <label class="catField">
      <span>${t('Yükselen burç','Rising sign')} <em>${t('İsteğe bağlı','Optional')}</em></span>
      <select id="catRising">${opts(r,t('Yükselen seçme','No Rising sign'))}</select>
     </label>
     <div class="catField">
      <span>${t('Bakış açısı','Perspective')}</span>
      <div class="catSeg" role="group" aria-label="${t('Bakış açısı','Perspective')}">${segLens('data-lens',state.lens)}</div>
     </div>
    </div>
    ${activeLayers>1?`<div class="catActiveStrip"><span>${t(`${activeLayers} katman aktif · Kişiselleştirilmiş birleşim gösteriliyor`,`${activeLayers} layers active · Personalised blend shown`)}</span><button type="button" id="catClearOpt" class="catClearBtn">${t('İsteğe bağlı seçimleri temizle','Clear optional signs')}</button></div>`:''}
   </div>`;

   const factItems=[
    [t('Tarih','Dates'),say(fact.dates,en)],
    [t('Element','Element'),`${say(elemNames[s%4],en)} · ${say(modNames[s%3],en)}`],
    [t('Yönetici','Ruler'),say(fact.ruler,en)],
    [t('Karşıt burç','Opposite'),`${signFacts[(s+6)%12].sym} ${zodiac[(s+6)%12]}`],
    [t('Doğal ev','Natural house'),say(fact.house,en)],
    [t('Mizaç','Tone'),say(fact.tone,en)]
   ].map(([k,v])=>`<div class="factItem"><small>${k}</small><strong>${v}</strong></div>`).join('');

   const subTabs=[
    ['character',t('Karakter ve Huy','Character & Quirks')],
    ['love',t('Aşk ve İlişki','Love & Marriage')],
    ['work',t('İş, Meslek ve Para','Work & Money')],
    ['hobbies',t('Hobiler ve Yaşam','Hobbies & Life')],
    ['moon',hasM?`${t('Ay','Moon')}: ${zodiac[m]}`:t('Ay Burcu','Moon Sign')],
    ['rising',hasR?`${t('Yükselen','Rising')}: ${zodiac[r]}`:t('Yükselen','Rising Sign')]
   ].map(([k,lbl])=>`<button type="button" role="tab" data-ssec="${k}" aria-selected="${state.signSection===k}">${lbl}</button>`).join('');

   let panel='';
   if(state.signSection==='character'){
    const strChips=signStrengths[s].map(x=>`<li>${say(x,en)}</li>`).join('');
    const watChips=signWatchouts[s].map(x=>`<li>${say(x,en)}</li>`).join('');
    const smRel=hasM?signRelation(s,m):null;
    const smText=hasM?say(sunMoonBlend[smRel],en):'';
    const srText=hasR?say(sunInRising[(s-r+12)%12],en):'';
    panel=`<section class="portrait">
     <h3>${t('Karakter ve temel duruş','Character and core nature')}</h3>
     <p>${say(signCharacter[s],en)}</p>
    </section>
    <section class="portrait">
     <h3>${t('Huyu, suyu, tuzu ve günlük hâli','Everyday temperament, quirks and habits')}</h3>
     <p>${say(signTemperament[s],en)}</p>
    </section>
    <div class="catTwoCol traitPair">
     <div class="traitBox goodBox"><h4>${t('Güçlü yanları','Core strengths')}</h4><ul>${strChips}</ul></div>
     <div class="traitBox warnBox"><h4>${t('Zorlandığı alışkanlıklar','Everyday blind spots')}</h4><ul>${watChips}</ul></div>
    </div>
    ${hasM?`<section class="portrait blendCard"><h3>${t(`${zodiac[s]} Güneş + ${zodiac[m]} Ay iç dengesi`,`${zodiac[s]} Sun + ${zodiac[m]} Moon inner balance`)}</h3><p>${smText}</p></section>`:''}
    ${hasR?`<section class="portrait blendCard"><h3>${t(`${zodiac[s]} Güneş + ${zodiac[r]} Yükselen birleşimi`,`${zodiac[s]} Sun + ${zodiac[r]} Rising blend`)}</h3><p>${srText}</p></section>`:''}`;
   }else if(state.signSection==='love'){
    const matches=topMatches(s).map((mIdx,idx)=>{
     const tag=idx<2?t('Aynı element','Same element'):idx===2?t('Karşıt çekim','Opposite pull'):t('Uyumlu bağ','Lively match');
     return `<button type="button" class="matchChip" data-pair="${mIdx}"><span>${signFacts[mIdx].sym} ${zodiac[s]} – ${zodiac[mIdx]}</span><small>${tag} →</small></button>`;
    }).join('');
    panel=`<section class="portrait">
     <h3>${t('Aşk, ilişki ve evlilikte nasıl davranır?','In love, relationships and marriage')}</h3>
     <small>${zodiac[s]} · ${lensTag(state.lens)}</small>
     <p>${loveBy(s,state.lens)}</p>
    </section>
    <section class="portrait">
     <h3>${t('Flört, kıskançlık, tartışma ve barışma tarzı','Flirting, jealousy, conflict and making up')}</h3>
     <p>${say(loveDynamics[s],en)}</p>
    </section>
    <div class="catMatchBar">
     <h3>${t(`${zodiac[s]} burcunun en dikkat çeken uyumları`,`Standout matches for ${zodiac[s]}`)}</h3>
     <p>${t('Bir çifte dokun; evlilik, huy, anlaşma ve zıtlaşma analizini hemen aç.','Tap any pair to open their deep marriage, temperament and compatibility breakdown.')}</p>
     <div class="matchChipGrid">${matches}</div>
    </div>`;
   }else if(state.signSection==='work'){
    const jobs=signCareers[s].map(x=>`<span class="tagPill">${say(x,en)}</span>`).join('');
    panel=`<section class="portrait">
     <h3>${t('İş hayatı, liderlik ve kariyer eğilimi','Work style, leadership and career path')}</h3>
     <p>${say(workMoney[s],en)}</p>
    </section>
    <section class="portrait">
     <h3>${t('Para, harcama ve birikim alışkanlığı','Money, spending and saving habits')}</h3>
     <p>${say(moneyStyle[s],en)}</p>
    </section>
    <section class="tagSection">
     <h4>${t('En çok yakışan meslek ve alanlar','Best-fitting professions and fields')}</h4>
     <div class="tagCloud">${jobs}</div>
    </section>`;
   }else if(state.signSection==='hobbies'){
    const hobs=signHobbies[s].map(x=>`<span class="tagPill">${say(x,en)}</span>`).join('');
    panel=`<section class="portrait">
     <h3>${t('Hobiler, tatil tarzı, ev düzeni ve arkadaşlık','Hobbies, travel style, home and friendship')}</h3>
     <p>${say(hobbiesLife[s],en)}</p>
    </section>
    <section class="tagSection">
     <h4>${t('Öne çıkan hobi ve ilgi alanları','Standout hobbies and pastimes')}</h4>
     <div class="tagCloud">${hobs}</div>
    </section>`;
   }else if(state.signSection==='moon'){
    const targetM=hasM?m:s;
    const smRel=hasM?signRelation(s,m):'same';
    panel=`${!hasM?`<div class="inlinePick">
     <div><strong>${t('Ay burcunu seçerek kişiselleştir','Select a Moon sign to personalise')}</strong><small>${t(`Şu an ${zodiac[s]} burcunun Ay konumundaki hâlini okuyorsun. Kendi Ay burcunu seçersen ${zodiac[s]} Güneş ile iç dengesini de görürsün.`,`Currently viewing ${zodiac[s]} as a Moon sign. Pick your Moon sign to see how it blends with ${zodiac[s]} Sun.`)}</small></div>
     <select id="catMoonInline" aria-label="${t('Ay burcu','Moon sign')}">${opts(m,t('Ay burcu seç...','Choose Moon sign...'))}</select>
    </div>`:''}
    <section class="portrait">
     <h3>${t(`${signFacts[targetM].sym} ${zodiac[targetM]} Ay burcu · Duygu dünyası ve ev içi huyu`,`${signFacts[targetM].sym} ${zodiac[targetM]} Moon · Emotional world and home habits`)}</h3>
     <p>${say(moonGuide[targetM],en)}</p>
    </section>
    <section class="portrait blendCard">
     <h3>${hasM?t(`${zodiac[s]} Güneş + ${zodiac[m]} Ay birleşimi`,`${zodiac[s]} Sun + ${zodiac[m]} Moon blend`):t('Güneş ve Ay aynı burçta buluştuğunda','When Sun and Moon share the same sign')}</h3>
     <p>${say(sunMoonBlend[smRel],en)}</p>
    </section>`;
   }else{
    const targetR=hasR?r:s;
    const partnerSign=(targetR+6)%12;
    panel=`${!hasR?`<div class="inlinePick">
     <div><strong>${t('Yükselen burcunu seçerek 144 kombinasyonu aç','Select a Rising sign to unlock 144 combinations')}</strong><small>${t(`Şu an ${zodiac[s]} burcunun Yükselen konumunu okuyorsun. Farklı bir Yükselen seçerek ilk izlenim ve Güneş birleşimini gör.`,`Currently viewing ${zodiac[s]} as a Rising sign. Pick any Rising sign to see its exact blend with ${zodiac[s]} Sun.`)}</small></div>
     <select id="catRisingInline" aria-label="${t('Yükselen burç','Rising sign')}">${opts(r,t('Yükselen seç...','Choose Rising sign...'))}</select>
    </div>`:''}
    <section class="portrait">
     <h3>${t(`${signFacts[targetR].sym} ${zodiac[targetR]} Yükselen · İlk izlenim ve çekildiği eş`,`${signFacts[targetR].sym} ${zodiac[targetR]} Rising · First impression and partner magnet`)}</h3>
     <small>${t('7. Ev Karşıt Eş Ekseni:','7th-House Partner Axis:')} ${signFacts[partnerSign].sym} ${zodiac[partnerSign]}</small>
     <p>${say(risingMask[targetR],en)}</p>
    </section>
    ${hasR?`<section class="portrait blendCard">
     <h3>${t(`${zodiac[s]} Güneş + ${zodiac[r]} Yükselen birleşimi`,`${zodiac[s]} Sun + ${zodiac[r]} Rising blend`)}</h3>
     <p>${say(sunInRising[(s-r+12)%12],en)}</p>
    </section>`:''}`;
   }

   body=`${filterBar}
   <article class="catArticle">
    <div class="catBanner">
     ${miniStar(s)}
     <div class="catBannerMain">
      <small>${say(elemNames[s%4],en)} · ${say(modNames[s%3],en)}${hasR?` · ${t('Eş ekseni:','Partner axis:')} ${zodiac[(r+6)%12]}`:''}</small>
      <h2><span class="bannerSym" aria-hidden="true">${fact.sym}</span> ${title}</h2>
     </div>
     <button type="button" id="catShare" class="shareCities">${t('Kartını paylaş','Share card')}</button>
    </div>
    <div class="factStrip">${factItems}</div>
    <div class="catSubNav" role="tablist" aria-label="${t('Burç bölümleri','Sign sections')}">${subTabs}</div>
    <div class="catPanel">${panel}</div>
   </article>`;
  }else if(state.tab==='rectify'){
   const rf=state.rectForm;
   const months=Array.from({length:12},(_,i)=>new Intl.DateTimeFormat(en?'en-GB':'tr-TR',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2020,i,15))));
   const numOpts=(n,off,pad,cur)=>Array.from({length:n},(_,i)=>{
    const v=pad?String(i+off).padStart(2,'0'):String(i+off);
    return `<option value="${v}"${String(cur)===v?' selected':''}>${v}</option>`;
   }).join('');
   const monthOpts=cur=>months.map((m,i)=>`<option value="${i+1}"${String(cur)===String(i+1)?' selected':''}>${m}</option>`).join('');
   const winBtns=[
    ['all',t('Tüm 24 Saat','Full 24h')],
    ['night',t('Gece 00–06','Night 00–06')],
    ['morning',t('Sabah 06–12','Morning 06–12')],
    ['afternoon',t('Öğle 12–18','Afternoon 12–18')],
    ['evening',t('Akşam 18–24','Evening 18–24')],
    ['custom',t('Dakika Aralığı','Minute Range')]
   ].map(([k,lbl])=>`<button type="button" data-rwin="${k}" aria-pressed="${rf.window===k}">${lbl}</button>`).join('');

   const filledCount=rf.events.filter(e=>e.m&&/^\d{4}$/.test(String(e.y||''))).length;
   const tierBadge=filledCount>=8?`<span class="syncPill tr-good">${filledCount} ${t('kırılım · Çok yüksek hassasiyet','milestones · Peak accuracy')}</span>`
    :filledCount>=5?`<span class="syncPill tr-good">${filledCount} ${t('kırılım · Yüksek doğruluk','milestones · High accuracy')}</span>`
    :filledCount>=3?`<span class="syncPill tr-sat">${filledCount} ${t('kırılım · Temel tarama hazır','milestones · Ready to scan')}</span>`
    :`<span class="syncPill tr-nep">${filledCount}/3 ${t('kırılım · En az 3 tarih gir','milestones · Enter at least 3')}</span>`;

   const customSpan=(+rf.endH*60+ +rf.endMin)-(+rf.startH*60+ +rf.startMin);
   const customInfo=customSpan>=0&&customSpan<=90
    ?t(`${customSpan+1} dakikalık dar aralık · Her dakika tek tek ölçülür`,`${customSpan+1}-minute narrow window · Every single minute is tested`)
    :customSpan>90
    ?t(`${Math.round(customSpan/60*10)/10} saatlik aralık · Zirveler 1 dakikalık adımla netleştirilir`,`${Math.round(customSpan/60*10)/10}-hour window · Peaks refined to 1-minute precision`)
    :t('Bitiş saati başlangıçtan büyük olmalıdır','End time must be later than start time');

   const evRowsHtml=rf.events.map((ev,i)=>`<div class="rectEvRow" data-rev="${i}">
    <div class="rectEvMain">
     <span class="rectNum">${i+1}</span>
     <label class="catField"><span>${t('Olay türü','Milestone type')}</span>
      <select id="rf_evType_${i}">${rectifyEvents.map(opt=>`<option value="${opt.id}"${ev.type===opt.id?' selected':''}>${say(opt.label,en)}</option>`).join('')}</select>
     </label>
     <label class="catField"><span>${t('Kısa not','Short note')} <em>${t('Opsiyonel','Opt.')}</em></span>
      <input id="rf_evNote_${i}" value="${esc(ev.note)}" placeholder="${t('Örn. nikâh, yeni şehir, terfi','e.g. wedding, relocation, promotion')}" maxlength="60">
     </label>
     ${rf.events.length>3?`<button type="button" class="rectDelBtn" data-rdel="${i}" aria-label="${t('Kırılımı sil','Remove milestone')}">✕</button>`:'<span class="rectDelSpacer" aria-hidden="true"></span>'}
    </div>
    <div class="rectEvDateRow">
     <div class="when-field"><span>${t('Olay tarihi','Event date')} <small>${t('Günü hatırlamıyorsan boş bırakabilirsin','Leave day blank if you only know month & year')}</small></span>
      <div class="dates">
       <select id="rf_evD_${i}" aria-label="${t('Gün','Day')}"><option value="">${t('Gün','Day')}</option>${numOpts(31,1,false,ev.d)}</select>
       <select id="rf_evM_${i}" aria-label="${t('Ay','Month')}"><option value="">${t('Ay','Month')}</option>${monthOpts(ev.m)}</select>
       <input id="rf_evY_${i}" value="${esc(ev.y)}" placeholder="${t('Yıl','Year')}" inputmode="numeric" pattern="[0-9]{4}" maxlength="4">
      </div>
     </div>
    </div>
   </div>`).join('');

   const rectFormCard=`<form id="rectifyForm" class="modernForm astroForm" autocomplete="off">
    <div class="formHero">
     <h3>${t('Hayatındaki Kırılımlardan Doğum Saati Bul (Rektifikasyon)','Find Your Birth Time from Life Milestones (Rectification)')}</h3>
     <p>${say(rectifyNotes.intro,en)}</p>
    </div>

    <div class="formSection">
     <div class="formSecHead"><span class="stepDot">1</span><strong>${t('Doğum bilgilerin','Your birth details')}</strong></div>
     <div class="formRow2">
      <label class="catField"><span>${t('Ad','Name')} <em>${t('Opsiyonel','Opt.')}</em></span><input id="rf_who" value="${esc(rf.who)}" placeholder="${t('Örneğin Muhammed','For example Alex')}" maxlength="45"></label>
      <div class="field syncCityField"><label for="rf_city">${t('Doğum yeri','Birthplace')}</label><input id="rf_city" value="${esc(rf.city)}" placeholder="${t('Şehir veya ilçe ara (boşsa İstanbul)','Search city (defaults to Istanbul)')}" autocomplete="off"><div class="list" id="rf_cityList" hidden></div></div>
     </div>
     <div class="formRow2">
      <div class="when-field"><span>${t('Doğum tarihi','Birth date')}</span>
       <div class="dates">
        <select id="rf_d" aria-label="${t('Gün','Day')}" required><option value="">${t('Gün','Day')}</option>${numOpts(31,1,false,rf.d)}</select>
        <select id="rf_m" aria-label="${t('Ay','Month')}" required><option value="">${t('Ay','Month')}</option>${monthOpts(rf.m)}</select>
        <input id="rf_y" value="${esc(rf.y)}" placeholder="${t('Yıl','Year')}" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required>
       </div>
      </div>
      <label class="catField"><span>${t('İlk izlenim / Mizaç (Yükselen kalibrasyonu)','First impression / Temperament (Rising)')} <em>${t('Opsiyonel','Opt.')}</em></span>
       <select id="rf_ascHint">${ascOptions.map(o=>`<option value="${o.id}"${rf.ascHint===o.id?' selected':''}>${say(o.label,en)}</option>`).join('')}</select>
      </label>
     </div>
     <div class="formRow2">
      <label class="catField"><span>${t('Meslek / Kariyer alanı (MC kalibrasyonu)','Career / Field (MC calibration)')} <em>${t('Opsiyonel','Opt.')}</em></span>
       <select id="rf_career">${careerOptions.map(o=>`<option value="${o.id}"${rf.career===o.id?' selected':''}>${say(o.label,en)}</option>`).join('')}</select>
      </label>
      <div></div>
     </div>
    </div>

    <div class="formSection">
     <div class="formSecHead"><span class="stepDot">2</span><strong>${t('Tahmini doğum zamanı aralığı','Estimated birth time window')}</strong><small>${t('Dakika aralığı biliyorsan "Dakika Aralığı" seç (ör. 17:40–17:59)','Choose "Minute Range" for exact windows like 17:40–17:59')}</small></div>
     <div class="rectWinPills">${winBtns}</div>
     <div class="rectRangeCard" id="rf_customWrap"${rf.window==='custom'?'':' hidden'}>
      <div class="rectRangeGrid">
       <div class="when-field"><span>${t('Başlangıç saati','Start time')}</span>
        <div class="times">
         <select id="rf_startH" aria-label="${t('Başlangıç saati','Start hour')}">${numOpts(24,0,true,rf.startH)}</select>
         <b aria-hidden="true">:</b>
         <select id="rf_startMin" aria-label="${t('Başlangıç dakikası','Start minute')}">${numOpts(60,0,true,rf.startMin)}</select>
        </div>
       </div>
       <span class="rangeArrow" aria-hidden="true">→</span>
       <div class="when-field"><span>${t('Bitiş saati','End time')}</span>
        <div class="times">
         <select id="rf_endH" aria-label="${t('Bitiş saati','End hour')}">${numOpts(24,0,true,rf.endH)}</select>
         <b aria-hidden="true">:</b>
         <select id="rf_endMin" aria-label="${t('Bitiş dakikası','End minute')}">${numOpts(60,0,true,rf.endMin)}</select>
        </div>
       </div>
      </div>
      <small class="rectRangeHint" id="rf_rangeHint">${customInfo}</small>
     </div>
    </div>

    <div class="formSection">
     <div class="formSecHead"><span class="stepDot">3</span><strong>${t('Hayatındaki büyük kırılmalar','Major life milestones')}</strong><div class="rectMeterWrap">${tierBadge}</div></div>
     <p class="rectHint">${say(rectifyNotes.honesty,en)}</p>
     <div class="rectEvList">${evRowsHtml}</div>
     ${rf.events.length<15?`<button type="button" id="rectAddEv" class="addRowBtn">+ ${t(`Yeni kırılım ekle (${rf.events.length}/15)`,`Add another milestone (${rf.events.length}/15)`)}</button>`:''}
    </div>

    <div id="rectErr" class="syncErr" role="alert">${esc(state.rectErr)}</div>
    <button type="submit" id="rectSubmit" class="primary"${state.rectBusy?' disabled':''}>${state.rectBusy?t('8 teknikle dakikalar taranıyor…','Scanning minutes across 8 methods…'):t('Doğum Saatimi 8 Teknikle Tara','Scan My Birth Time Across 8 Methods')}</button>
   </form>`;

   let rectResultHtml='';
   if(state.rectResult){
    const rr=state.rectResult,evLabels=Object.fromEntries(rectifyEvents.map(e=>[e.id,say(e.label,en)]));
    const sepBanner=rr.separation==='close'
     ?`<div class="rectSepNote">${t('İlk iki aday skor olarak birbirine oldukça yakın. Emin olmak için farklı bir alandan (ör. taşınma, iş değişimi veya aile olayı) 1–2 kırılım daha ekleyip yeniden tarayabilirsin.','The top two candidates sit close in score. Adding 1–2 milestones from a different life area will separate them more sharply.')}</div>`
     :`<div class="rectSepNote isClear">${t('1. aday diğer saat dilimlerinden belirgin biçimde ayrışıyor. Aşağıdaki harita yöneticisi, Güneş ve Ay evlerini kendi hayatınla karşılaştırarak son teyidi yapabilirsin.','Candidate #1 pulls clearly ahead of alternative times. Compare the chart ruler, Sun house and Moon house below with your real life to confirm.')}</div>`;
    const minChart=rr.minuteProfile?.length
     ?`<div class="minProfileBox">
        <div class="minProfileHead"><strong>${t('Dakika Bazlı Uyum Dağılımı','Minute-by-Minute Match Profile')}</strong><small>${t('Seçtiğin aralıktaki her dakika tek tek ölçüldü','Every single minute inside your selected range was tested')}</small></div>
        <div class="minProfileBars">${rr.minuteProfile.map(pt=>`<div class="minBar${pt.best?' isBest':''}" title="${pt.timeStr} · %${pt.pct}"><div class="minBarTrack"><i data-hpct="${pt.pct}"></i></div><span>${pt.timeStr.slice(3)}</span></div>`).join('')}</div>
       </div>`:'';
    const cards=rr.candidates.map((cand,idx)=>{
     const rankTag=idx===0?t('1. En Güçlü Aday','Top Candidate #1'):idx===1?t('2. Güçlü Alternatif','Candidate #2'):t('3. Alternatif Aday','Candidate #3');
     const pills=[
      cand.counts.sa?`Solar Arc: ${cand.counts.sa}/${rr.eventCount}`:'',
      cand.counts.transit?`Transit: ${cand.counts.transit}/${rr.eventCount}`:'',
      cand.counts.prog?`Progress: ${cand.counts.prog}/${rr.eventCount}`:'',
      cand.counts.sr?`Solar Return: ${cand.counts.sr}/${rr.eventCount}`:'',
      cand.counts.ruler?`${t('Ev Yöneticisi','House Ruler')}: ${cand.counts.ruler}/${rr.eventCount}`:'',
      cand.counts.firdaria?`Firdaria: ${cand.counts.firdaria}/${rr.eventCount}`:'',
      cand.counts.eclipse?`${t('Tutulma','Eclipse')}: ${cand.counts.eclipse}`:'',
      cand.careerHit?t('MC Meslek ✓','MC Career ✓'):'',
      cand.ascHit?t('Yükselen Mizaç ✓','Rising Vibe ✓'):''
     ].filter(Boolean).map(x=>`<span class="syncPill tr-good">${x}</span>`).join('');
     const checkStrip=`<div class="rectChartCheck">
      <span><b>${t('Doğum Vakti','Sect')}:</b> ${cand.isDay?t('Gündüz Doğumu','Day Birth'):t('Gece Doğumu','Night Birth')}</span>
      <span><b>${t('Harita Yöneticisi','Chart Ruler')}:</b> ${c.name[cand.ascRuler]} (${zodiac[cand.ascRulerSign]} · ${t(`${cand.ascRulerHouse}. ev`,`H${cand.ascRulerHouse}`)})</span>
      <span><b>${t('Güneş','Sun')}:</b> ${t(`${cand.sunHouse}. ev`,`H${cand.sunHouse}`)} (${c.areas[cand.sunHouse-1]})</span>
      <span><b>${t('Ay','Moon')}:</b> ${t(`${cand.moonHouse}. ev`,`H${cand.moonHouse}`)} (${c.areas[cand.moonHouse-1]})</span>
     </div>`;
     const proofItems=cand.proofs.map(pr=>{
      const lines=pr.hits.map(h=>formatRectifyHit(h,c)).filter(Boolean);
      return `<li><strong>${pr.dateStr} · ${evLabels[pr.evId]||pr.evId}${pr.note?` (${esc(pr.note)})`:''}</strong>${lines.length?`<ul>${lines.map(l=>`<li>${l}</li>`).join('')}</ul>`:`<small>${t('Bu olay için yakın köşe açısı yok','No tight angle contact on this event')}</small>`}</li>`;
     }).join('');
     return `<section class="rectCandCard${idx===0?' isTop':''}">
      <div class="rectCandTop">
       <div class="syncBadge"><strong>${cand.timeStr}</strong><span>${en?cand.confidence+'%':'%'+cand.confidence} ${t('uyum','match')}</span></div>
       <div class="rectCandMain">
        <small class="matchRelTag">${rankTag}</small>
        <h3>${t('Yükselen','Rising')}: ${zodiac[cand.ascSign]} · ${t('Kariyer (MC)','Midheaven (MC)')}: ${zodiac[cand.mcSign]}</h3>
        <div class="rectPills">${pills}</div>
       </div>
       <button type="button" class="primary rectUseBtn" data-ruse="${cand.timeStr}">${t('Bu saatle haritamı aç →','Open chart with this time →')}</button>
      </div>
      ${checkStrip}
      <details class="more rectProofs"${idx===0?' open':''}>
       <summary>${t('Olay bazlı 8 teknik kanıtları gör','See event-by-event 8-method proofs')} (${cand.proofs.length})</summary>
       <ul class="rectProofList">${proofItems}</ul>
      </details>
      <details class="tech"><summary>${t('Teknik derece ayrıntısı','Technical degree details')}</summary><small>ASC ${c.degree(cand.asc)} · MC ${c.degree(cand.mc)}</small></details>
     </section>`;
    }).join('');
    rectResultHtml=`<article class="catArticle syncArticle" id="rectifyResult">
     <div class="rectResHead">
      <h2>${t('En Tutarlı Aday Doğum Saatlerin','Your Strongest Candidate Birth Times')}</h2>
      <small>${t(`${rr.scanned} aday zaman dilimi 8 teknikle tarandı (${rr.coarseStep===1?'her dakika tek tek':'zirveler 1 dakikalık adımlarla netleştirildi'} · ${rr.eventCount} kırılım).`,`Scanned ${rr.scanned} time points across 8 methods (${rr.coarseStep===1?'every single minute tested':'peaks refined to 1-minute precision'} · ${rr.eventCount} milestones).`)}</small>
     </div>
     ${sepBanner}
     ${minChart}
     <div class="rectCandGrid">${cards}</div>
    </article>`;
   }
   body=rectFormCard+rectResultHtml;
  }else{
   const modeSwitch=`<div class="syncModeSwitch" role="tablist" aria-label="${t('Uyum modu','Compatibility mode')}">
    <button type="button" role="tab" data-mmode="chart" aria-selected="${state.matchMode==='chart'}">${t('Tam Harita, Kompozit & Transit (Tarih · Saat)','Full Chart, Composite & Transits (Date · Time)')}</button>
    <button type="button" role="tab" data-mmode="quick" aria-selected="${state.matchMode==='quick'}">${t('Hızlı Burç, Ay & Yükselen','Quick Sun, Moon & Rising')}</button>
   </div>`;

   if(state.matchMode==='chart'){
    const f=state.chartForm;
    const months=Array.from({length:12},(_,i)=>new Intl.DateTimeFormat(en?'en-GB':'tr-TR',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2020,i,15))));
    const numOpts=(n,off,pad,cur)=>Array.from({length:n},(_,i)=>{
     const v=pad?String(i+off).padStart(2,'0'):String(i+off);
     return `<option value="${v}"${String(cur)===v?' selected':''}>${v}</option>`;
    }).join('');
    const monthOpts=cur=>months.map((m,i)=>`<option value="${i+1}"${String(cur)===String(i+1)?' selected':''}>${m}</option>`).join('');
    const personSection=(p,stepNum,titleLabel,whoPh)=>{
     const noT=f[p+'NoTime'];
     return `<div class="formSection">
      <div class="formSecHead"><span class="stepDot">${stepNum}</span><strong>${titleLabel}</strong><small>${esc(f[p+'Who'])||t('Doğum bilgileri','Birth details')}</small></div>
      <div class="formRow2">
       <label class="catField"><span>${t('Ad','Name')} <em>${t('Opsiyonel','Opt.')}</em></span><input id="cs_${p}Who" value="${esc(f[p+'Who'])}" placeholder="${whoPh}" maxlength="45"></label>
       <div class="field syncCityField"><label for="cs_${p}City">${t('Doğum yeri','Birthplace')}</label><input id="cs_${p}City" value="${esc(f[p+'City'])}" placeholder="${t('Şehir veya ilçe ara (boşsa İstanbul)','Search city (defaults to Istanbul)')}" autocomplete="off"><div class="list" id="cs_${p}CityList" hidden></div></div>
      </div>
      <div class="formRowDate">
       <div class="when-field"><span>${t('Doğum tarihi','Birth date')}</span>
        <div class="dates">
         <select id="cs_${p}D" aria-label="${t('Gün','Day')}" required><option value="">${t('Gün','Day')}</option>${numOpts(31,1,false,f[p+'D'])}</select>
         <select id="cs_${p}M" aria-label="${t('Ay','Month')}" required><option value="">${t('Ay','Month')}</option>${monthOpts(f[p+'M'])}</select>
         <input id="cs_${p}Y" value="${esc(f[p+'Y'])}" placeholder="${t('Yıl','Year')}" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required>
        </div>
       </div>
       <div class="when-field">
        <div class="timeLabelRow"><span>${t('Doğum saati','Birth time')}</span><label class="inlineCheck"><input id="cs_${p}NoTime" type="checkbox"${noT?' checked':''}> ${t('Saatini bilmiyorum','Time unknown')}</label></div>
        <div class="times" id="cs_${p}TimeWrap"${noT?' hidden':''}>
         <select id="cs_${p}H" aria-label="${t('Saat','Hour')}">${numOpts(24,0,true,f[p+'H'])}</select>
         <b aria-hidden="true">:</b>
         <select id="cs_${p}Min" aria-label="${t('Dakika','Minute')}">${numOpts(60,0,true,f[p+'Min'])}</select>
        </div>
        ${noT?`<div class="noTimeNote">${t('Öğlen saatiyle hesaplanır (yükselen ve evler hariç)','Calculated with midday (excluding Rising & houses)')}</div>`:''}
       </div>
      </div>
     </div>`;
    };

    const formCard=`<form id="catSyncForm" class="modernForm astroForm" autocomplete="off">
     <div class="formHero">
      <h3>${t('Gerçek Doğum Haritası, Kompozit ve Transit Uyumu','Full Birth Chart, Composite & Transit Compatibility')}</h3>
      <p>${t('İki kişinin kesin gezegen açıları, BiWheel çift çemberi, çift yönlü ev bindirmeleri, tam Kompozit harita, çift ikincil progress, yaklaşan tutulmalar ve 24 aylık ilişki transitleri tarayıcında hesaplanır.','Exact cross-chart aspects, dual BiWheel, bidirectional house overlays, full Midpoint Composite, dual Secondary Progressions, upcoming eclipses and 24-month relationship transits computed locally.')}</p>
     </div>
     ${personSection('a','1',t('1. Kişi','Person 1'),t('Örneğin Ahmet','For example Alex'))}
     ${personSection('b','2',t('2. Kişi','Person 2'),t('Örneğin Deniz','For example Jordan'))}
     <div class="formSection">
      <div class="formSecHead"><span class="stepDot optDot">+</span><strong>${t('Tanışma veya ilişki başlangıç tarihi','Meeting or relationship start date')}</strong><small>${t('Opsiyonel · O günün gökyüzünü haritalarınızla karşılaştırır','Optional · Compares that day’s sky to both charts')}</small></div>
      <div class="when-field meetDateField">
       <div class="dates">
        <select id="cs_mD" aria-label="${t('Tanışma günü','Meeting day')}"><option value="">${t('Gün','Day')}</option>${numOpts(31,1,false,f.mD)}</select>
        <select id="cs_mM" aria-label="${t('Tanışma ayı','Meeting month')}"><option value="">${t('Ay','Month')}</option>${monthOpts(f.mM)}</select>
        <input id="cs_mY" value="${esc(f.mY)}" placeholder="${t('Yıl','Year')}" inputmode="numeric" pattern="[0-9]{4}" maxlength="4">
       </div>
      </div>
     </div>
     <div id="catSyncErr" class="syncErr" role="alert">${esc(state.chartErr)}</div>
     <button type="submit" id="catSyncSubmit" class="primary"${state.chartBusy?' disabled':''}>${state.chartBusy?t('Haritalar ve transitler hesaplanıyor…','Calculating charts & transits…'):t('Harita, Kompozit ve Transit Uyumunu Hesapla','Calculate Chart, Composite & Transit Match')}</button>
    </form>`;

    let resultHtml='';
    if(state.chartResult){
     const cr=state.chartResult;
     const res=synastry(cr.a,cr.b,cr.hasTimeB,c,{hasTimeA:cr.hasTimeA,nameA:cr.nameA,nameB:cr.nameB,rel:cr.rel,meet:cr.meet,meetDateStr:cr.meetDateStr});
     resultHtml=`<article class="catArticle syncArticle" id="catSyncResult">${renderSynastryReport(res,cr.nameA,cr.nameB,c)}</article>`;
    }
    body=modeSwitch+formCard+resultHtml;
   }else{
   const aS=state.aSun,bS=state.bSun,aM=state.aMoon,bM=state.bMoon,aR=state.aRising,bR=state.bRising;
   const res=deepPairMatch(aS,bS,aM>=0?aM:null,bM>=0?bM:null,aR>=0?aR:null,bR>=0?bR:null,c);
   const aName=`${zodiac[aS]}${state.aLens==='general'?'':' ('+lensTag(state.aLens)+')'}`;
   const bName=`${zodiac[bS]}${state.bLens==='general'?'':' ('+lensTag(state.bLens)+')'}`;

   const extraTags=[];
   if(aM>=0||bM>=0)extraTags.push(`${t('Ay:','Moon:')} ${aM>=0?zodiac[aM]:'—'} & ${bM>=0?zodiac[bM]:'—'}`);
   if(aR>=0||bR>=0)extraTags.push(`${t('Yükselen:','Rising:')} ${aR>=0?zodiac[aR]:'—'} & ${bR>=0?zodiac[bR]:'—'}`);

   const compareStudio=`${modeSwitch}<div class="catFilters">
    <div class="catCompareWrap">
     <div class="catSide">
      <div class="catSideHead"><span class="sideTag">${t('1. Kişi','Person 1')}</span><strong>${signFacts[aS].sym} ${zodiac[aS]}</strong></div>
      <label class="catField"><span>${t('Güneş burcu','Sun sign')}</span><select id="matchASun">${opts(aS,'')}</select></label>
      <div class="catOptRow">
       <label class="catField"><span>${t('Ay','Moon')} <em>${t('Opsiyonel','Opt.')}</em></span><select id="matchAMoon">${opts(aM,t('Seçme','None'))}</select></label>
       <label class="catField"><span>${t('Yükselen','Rising')} <em>${t('Opsiyonel','Opt.')}</em></span><select id="matchARising">${opts(aR,t('Seçme','None'))}</select></label>
      </div>
      <div class="catField"><span>${t('Bakış açısı','Perspective')}</span><div class="catSeg">${segLens('data-alens',state.aLens)}</div></div>
     </div>
     <button type="button" id="catSwap" class="catSwapBtn" aria-label="${t('İki kişiyi yer değiştir','Swap Person 1 and Person 2')}" title="${t('Yer değiştir','Swap')}">⇄</button>
     <div class="catSide">
      <div class="catSideHead"><span class="sideTag">${t('2. Kişi','Person 2')}</span><strong>${signFacts[bS].sym} ${zodiac[bS]}</strong></div>
      <label class="catField"><span>${t('Güneş burcu','Sun sign')}</span><select id="matchBSun">${opts(bS,'')}</select></label>
      <div class="catOptRow">
       <label class="catField"><span>${t('Ay','Moon')} <em>${t('Opsiyonel','Opt.')}</em></span><select id="matchBMoon">${opts(bM,t('Seçme','None'))}</select></label>
       <label class="catField"><span>${t('Yükselen','Rising')} <em>${t('Opsiyonel','Opt.')}</em></span><select id="matchBRising">${opts(bR,t('Seçme','None'))}</select></label>
      </div>
      <div class="catField"><span>${t('Bakış açısı','Perspective')}</span><div class="catSeg">${segLens('data-blens',state.bLens)}</div></div>
     </div>
    </div>
   </div>`;

   const pillars=[
    [t('Aşk ve çekim','Love & attraction'),res.scores.love],
    [t('Evlilik ve uzun vade','Marriage & longevity'),res.scores.marriage],
    [t('İletişim ve zihin','Communication & mind'),res.scores.talk],
    [t('Huy ve günlük ritim','Temperament & rhythm'),res.scores.rhythm]
   ].map(([lbl,val])=>`<div class="syncBar"><span><b>${lbl}</b><i>${en?val+'%':'%'+val}</i></span><div class="syncMeter"><i data-pct="${val}"></i></div></div>`).join('');

   const mTabs=[
    ['overview',t('Genel Bakış','Overview')],
    ['love',t('Aşk ve İlişki','Love & Conflict')],
    ['marriage',t('Evlilik ve Aile','Marriage & Home')],
    ['layers',t('Huy, Ay & Yükselen','Moon & Rising')],
    ['work',t('Arkadaşlık ve İş','Friends & Work')]
   ].map(([k,lbl])=>`<button type="button" role="tab" data-msec="${k}" aria-selected="${state.matchSection===k}">${lbl}</button>`).join('');

   let mPanel='';
   if(state.matchSection==='overview'){
    mPanel=`<section class="portrait">
     <h3>${res.title} · ${t('Nasıl anlaşırlar?','How do they get along?')}</h3>
     <small>${res.elemPair} · ${res.modPair}</small>
     <p>${res.signText}</p>
    </section>
    <div class="catTwoCol compareCards">
     <section class="cmpCard agreeCard">
      <h4>${t('Huy olarak nerede anlaşırlar?','Where their temperaments click')}</h4>
      <p>${res.agree}</p>
     </section>
     <section class="cmpCard clashCard">
      <h4>${t('Huy olarak nerede zıtlaşırlar?','Where friction builds up')}</h4>
      <p>${res.clash}</p>
     </section>
    </div>`;
   }else if(state.matchSection==='love'){
    mPanel=`<section class="portrait">
     <h3>${t('Romantik çekim, flört ve tutku dinamiği','Romantic pull, flirting and passion')}</h3>
     <small>${res.elemPair}</small>
     <p>${res.chemistry}</p>
    </section>
    <section class="portrait">
     <h3>${t('Tartışma, karar alma ve barışma ritmi','How they argue, decide and make up')}</h3>
     <small>${res.modPair}</small>
     <p>${res.conflict}</p>
    </section>
    <div class="catTwoCol sideProfileGrid">
     <section class="portrait sideProfile">
      <h3>${signFacts[aS].sym} ${aName} · ${t('İlişkide nasıl?','In a relationship')}</h3>
      <p>${loveBy(aS,state.aLens)}</p>
     </section>
     <section class="portrait sideProfile">
      <h3>${signFacts[bS].sym} ${bName} · ${t('İlişkide nasıl?','In a relationship')}</h3>
      <p>${loveBy(bS,state.bLens)}</p>
     </section>
    </div>`;
   }else if(state.matchSection==='marriage'){
    mPanel=`<section class="portrait">
     <h3>${t('Evlilikte ve aynı evde nasıl bir hayat kurarlar?','Marriage and life under one roof')}</h3>
     <small>${res.relLabel}</small>
     <p>${res.marriage}</p>
    </section>
    <section class="portrait">
     <h3>${t('Ortak paydada ne yaparsınız?','What do you build together?')}</h3>
     <small>${t('Ortak burç enerjisi: ','Shared midpoint sign: ')}${signFacts[res.midSign].sym} ${res.midName}</small>
     <p>${res.sharedText}</p>
    </section>
    <section class="portrait">
     <h3>${t('Ev düzeni, para ve sorumluluk paylaşımı','Home order, money and shared responsibility')}</h3>
     <p>${res.moneyHome}</p>
    </section>`;
   }else if(state.matchSection==='layers'){
    const needMoon=aM<0||bM<0;
    const needRising=aR<0||bR<0;
    mPanel=`${res.axisNote?`<section class="portrait axisCard"><h3>${t('7. Ev Evlilik Ekseni Çekimi','7th-House Marriage Axis Pull')}</h3><p>${res.axisNote}</p></section>`:''}
    <section class="portrait">
     <h3>${t('Ay Burçları · Duygusal ve ev içi uyum','Moon Signs · Emotional and domestic rhythm')}${res.moonTitle?` · ${res.moonTitle}`:''}</h3>
     ${res.moonText
      ?`<p>${res.moonText}</p>
        <div class="catTwoCol sideProfileGrid">
         <div class="sideProfile"><h4>${signFacts[aM].sym} ${t('1. Kişi Ay','Person 1 Moon')}: ${zodiac[aM]}</h4><p>${say(moonGuide[aM],en)}</p></div>
         <div class="sideProfile"><h4>${signFacts[bM].sym} ${t('2. Kişi Ay','Person 2 Moon')}: ${zodiac[bM]}</h4><p>${say(moonGuide[bM],en)}</p></div>
        </div>`
      :`<div class="inlinePick stackPick">
         <div><strong>${t('Ay burçlarını ekle, aynı evdeki duygu uyumunu gör','Add both Moon signs to unlock domestic emotional compatibility')}</strong><small>${t('Ay burçları seçildiğinde kırılma, şefkat ve ev içi huzur uyumu puanlara ve yoruma anında eklenir.','Selecting Moon signs updates your scores and unlocks how you handle stress, comfort and home life together.')}</small></div>
         <div class="inlinePairSelects">
          <select id="matchAMoonInline" aria-label="${t('1. Kişi Ay burcu','Person 1 Moon')}">${opts(aM,t('1. Kişi Ay...','Person 1 Moon...'))}</select>
          <select id="matchBMoonInline" aria-label="${t('2. Kişi Ay burcu','Person 2 Moon')}">${opts(bM,t('2. Kişi Ay...','Person 2 Moon...'))}</select>
         </div>
        </div>`}
    </section>
    <section class="portrait">
     <h3>${t('Yükselen Karşılaştırması · Dış tempo ve ilk izlenim','Rising Comparison · Lifestyle pace and first impression')}${res.risingTitle?` · ${res.risingTitle}`:''}</h3>
     ${res.risingText
      ?`<p>${res.risingText}</p>`
      :`<div class="inlinePick stackPick">
         <div><strong>${t('Yükselen burçları ekle, sosyal tempo ve eş eksenini gör','Add both Rising signs to check social pace and partner axis')}</strong><small>${t('Yükselen uyumu günlük yaşam hızınızı ve birbirinizin evlilik eksenine oturup oturmadığınızı gösterir.','Rising signs show how your lifestyles mesh and whether either sign hits the other’s marriage axis.')}</small></div>
         <div class="inlinePairSelects">
          <select id="matchARisingInline" aria-label="${t('1. Kişi Yükselen','Person 1 Rising')}">${opts(aR,t('1. Kişi Yükselen...','Person 1 Rising...'))}</select>
          <select id="matchBRisingInline" aria-label="${t('2. Kişi Yükselen','Person 2 Rising')}">${opts(bR,t('2. Kişi Yükselen...','Person 2 Rising...'))}</select>
         </div>
        </div>`}
    </section>
    ${needMoon&&needRising?`<div class="catTwoCol sideProfileGrid">
     <section class="sideProfile"><h4>${signFacts[aS].sym} ${zodiac[aS]} · ${t('Günlük huyu','Daily temperament')}</h4><p>${say(signTemperament[aS],en)}</p></section>
     <section class="sideProfile"><h4>${signFacts[bS].sym} ${zodiac[bS]} · ${t('Günlük huyu','Daily temperament')}</h4><p>${say(signTemperament[bS],en)}</p></section>
    </div>`:''}`;
   }else{
    mPanel=`<section class="portrait">
     <h3>${t('Arkadaşlık ve iş ortaklığı uyumu','Friendship and business partnership')}</h3>
     <small>${res.elemPair} · ${res.modPair}</small>
     <p>${res.friendsWork}</p>
    </section>
    <div class="catTwoCol sideProfileGrid">
     <section class="sideProfile">
      <h4>${signFacts[aS].sym} ${zodiac[aS]} · ${t('İş ve çalışma tarzı','Work style')}</h4>
      <p>${say(workMoney[aS],en)}</p>
     </section>
     <section class="sideProfile">
      <h4>${signFacts[bS].sym} ${zodiac[bS]} · ${t('İş ve çalışma tarzı','Work style')}</h4>
      <p>${say(workMoney[bS],en)}</p>
     </section>
    </div>`;
   }

   body=`${compareStudio}
   <article class="catArticle">
    <div class="catMatchHero">
     <div class="catMatchTop">
      <div>
       <small class="matchRelTag">${res.relLabel}</small>
       <h2>${signFacts[aS].sym} ${aName} & ${signFacts[bS].sym} ${bName}</h2>
       <p class="matchVerdict">${res.verdict}${extraTags.length?' · '+extraTags.join(' · '):''}</p>
      </div>
      <div class="matchScoreWrap">
       <div class="matchScorePill"><strong>${en?res.scores.overall+'%':'%'+res.scores.overall}</strong><small>${t('Genel uyum','Overall')}</small></div>
       <button type="button" id="catShare" class="shareCities">${t('Uyum kartını paylaş','Share match card')}</button>
      </div>
     </div>
     <div class="syncBars">${pillars}</div>
    </div>
    <div class="catSubNav" role="tablist" aria-label="${t('Uyum bölümleri','Compatibility sections')}">${mTabs}</div>
    <div class="catPanel">${mPanel}</div>
    <div class="catCta">
     <p>${t('Doğum tarihi ve saatlerini biliyorsan sadece burçlarla kalma: gerçek harita açıları, Kompozit harita ve 24 aylık ilişki transitlerini hemen hesapla.','Know their birth dates and times? Go beyond signs with exact cross-aspects, Composite chart and 24-month relationship transits right here.')}</p>
     <button type="button" data-mmode="chart" class="primary">${t('Tarih & Saatle Transit Uyumu →','Full Chart & Transit Match →')}</button>
    </div>
   </article>`;
   }
  }

  host.innerHTML=head+body;
  for(const el of host.querySelectorAll('[data-pct]'))el.style.width=el.dataset.pct+'%';
  for(const el of host.querySelectorAll('[data-hpct]'))el.style.height=el.dataset.hpct+'%';

  // Wire live city autocomplete, form submission and tabbed synastry viewer when in chart match mode.
  if(state.tab==='match'&&state.matchMode==='chart'){
   const f=state.chartForm;
   if(tools.bindCity){
    const aIn=host.querySelector('#cs_aCity'),aList=host.querySelector('#cs_aCityList');
    const bIn=host.querySelector('#cs_bCity'),bList=host.querySelector('#cs_bCityList');
    if(aIn&&aList)tools.bindCity(aIn,aList,site=>{f.aSite=site;f.aCity=aIn.value});
    if(bIn&&bList)tools.bindCity(bIn,bList,site=>{f.bSite=site;f.bCity=bIn.value});
   }
   const syncBox=host.querySelector('#catSyncResult');
   if(syncBox&&state.chartResult){
    const cr=state.chartResult;
    const res=synastry(cr.a,cr.b,cr.hasTimeB,c,{hasTimeA:cr.hasTimeA,nameA:cr.nameA,nameB:cr.nameB,rel:cr.rel,meet:cr.meet,meetDateStr:cr.meetDateStr});
    hydrateSynastryReport(syncBox,{
     onShare:()=>openCustomCard({
      kicker:`${cr.nameA} & ${cr.nameB} · ${en?res.overall+'%':'%'+res.overall}`,
      title:`${res.signTitle} · ${res.headline}`,
      text:res.summary,
      figure:'heart',tone:'love',mood:'love'
     })
    });
   }
   const formEl=host.querySelector('#catSyncForm');
   if(formEl)formEl.onsubmit=async ev=>{
    ev.preventDefault();
    readChartForm(host,f);
    state.chartErr='';
    const validDate=(d,m,y)=>{
     if(!d||!m||y<1881||y>new Date().getFullYear())return false;
     const dt=new Date(Date.UTC(y,m-1,d));
     return dt.getUTCMonth()===m-1&&dt.getUTCDate()===d;
    };
    const aD=+f.aD,aM=+f.aM,aY=+f.aY,bD=+f.bD,bM=+f.bM,bY=+f.bY;
    if(!validDate(aD,aM,aY)){state.chartErr=t('1. kişi için geçerli bir doğum tarihi gir (1881 sonrası).','Enter a valid birth date for Person 1 (1881 or later).');render();return}
    if(!validDate(bD,bM,bY)){state.chartErr=t('2. kişi için geçerli bir doğum tarihi gir (1881 sonrası).','Enter a valid birth date for Person 2 (1881 or later).');render();return}
    const mD=+f.mD,mM=+f.mM,mY=+f.mY;
    let meetObj=null,meetDateStr='';
    if(mD||mM||mY){
     const mt=new Date(Date.UTC(mY,mM-1,mD));
     if(!mD||!mM||mY<1900||mY>new Date().getFullYear()+1||mt.getUTCMonth()!==mM-1||mt.getUTCDate()!==mD){
      state.chartErr=t('Tanışma tarihini tam ve geçerli gir ya da boş bırak.','Enter a valid meeting date or leave it blank.');render();return;
     }
     meetObj={day:`${mY}-${String(mM).padStart(2,'0')}-${String(mD).padStart(2,'0')}`,time:'12:00',site:f.aSite||tools.defaultSite?.()};
     meetDateStr=`${String(mD).padStart(2,'0')}.${String(mM).padStart(2,'0')}.${mY}`;
    }
    if(!tools.computeSynastry)return;
    state.chartBusy=true;render();
    try{
     const hasTimeA=!f.aNoTime,hasTimeB=!f.bNoTime;
     const dayA=`${aY}-${String(aM).padStart(2,'0')}-${String(aD).padStart(2,'0')}`;
     const dayB=`${bY}-${String(bM).padStart(2,'0')}-${String(bD).padStart(2,'0')}`;
     const data=await tools.computeSynastry({
      hasTimeA,
      a:{day:dayA,time:hasTimeA?`${f.aH}:${f.aMin}`:'12:00',site:f.aSite||tools.defaultSite?.()},
      b:{day:dayB,time:hasTimeB?`${f.bH}:${f.bMin}`:'12:00',hasTime:hasTimeB,site:f.bSite||tools.defaultSite?.()},
      meet:meetObj
     });
     state.chartResult={
      ...data,hasTimeA,hasTimeB,meetDateStr,
      nameA:f.aWho.trim()||t('1. Kişi','Person 1'),
      nameB:f.bWho.trim()||t('2. Kişi','Person 2')
     };
     state.chartBusy=false;render();
     host.querySelector('#catSyncResult')?.scrollIntoView({block:'start',behavior:'smooth'});
    }catch(err){
     state.chartBusy=false;state.chartErr=err.message||t('Uyum hesaplanamadı.','Could not calculate compatibility.');render();
    }
   };
  }

  // Wire Rectification (Birth Time Finder) form, city autocomplete & "Open chart with this time" buttons.
  if(state.tab==='rectify'){
   const rf=state.rectForm;
   if(tools.bindCity){
    const cIn=host.querySelector('#rf_city'),cList=host.querySelector('#rf_cityList');
    if(cIn&&cList)tools.bindCity(cIn,cList,site=>{rf.site=site;rf.city=cIn.value});
   }
   const rForm=host.querySelector('#rectifyForm');
   if(rForm)rForm.onsubmit=async ev=>{
    ev.preventDefault();
    readRectForm(host,rf);
    state.rectErr='';
    const validDate=(d,m,y)=>{
     if(!d||!m||y<1881||y>new Date().getFullYear())return false;
     const dt=new Date(Date.UTC(y,m-1,d));
     return dt.getUTCMonth()===m-1&&dt.getUTCDate()===d;
    };
    const bd=+rf.d,bm=+rf.m,by=+rf.y;
    if(!validDate(bd,bm,by)){state.rectErr=t('Geçerli bir doğum tarihi gir (1881 sonrası).','Enter a valid birth date (1881 or later).');render();return}
    const birthDay=`${by}-${String(bm).padStart(2,'0')}-${String(bd).padStart(2,'0')}`;
    const validEvents=[];
    for(const e of rf.events){
     const ed=+e.d,em=+e.m,ey=+e.y;
     if(!ed&&!em&&!ey)continue;
     const approxDay=!ed;
     const dayNum=approxDay?15:ed;
     if(!validDate(dayNum,em,ey)){state.rectErr=t('Kırılım tarihlerinden biri geçersiz. Ay ve yılı (varsa günü) kontrol et.','One of the milestone dates is invalid. Check month, year and day.');render();return}
     const evDay=`${ey}-${String(em).padStart(2,'0')}-${String(dayNum).padStart(2,'0')}`;
     if(evDay<=birthDay){state.rectErr=t('Kırılım tarihleri doğum tarihinden sonra olmalıdır.','Milestone dates must be after the birth date.');render();return}
     const dateStr=approxDay?`${String(em).padStart(2,'0')}.${ey}`:`${String(dayNum).padStart(2,'0')}.${String(em).padStart(2,'0')}.${ey}`;
     validEvents.push({type:e.type,day:evDay,dateStr,approxDay,note:e.note.trim()});
    }
    if(validEvents.length<3){
     state.rectErr=t('Güvenilir hesap için en az 3 tarihli kırılım gir (ideal 5–8 olay).','Enter at least 3 dated life milestones for a reliable scan (ideally 5–8).');
     render();return;
    }
    const winRanges={all:[0,1439],night:[0,360],morning:[360,720],afternoon:[720,1080],evening:[1080,1439]};
    let [startMin,endMin]=winRanges[rf.window]||[0,1439];
    if(rf.window==='custom'){
     startMin=(+rf.startH)*60+(+rf.startMin);
     endMin=(+rf.endH)*60+(+rf.endMin);
     if(endMin<=startMin){state.rectErr=t('Bitiş zamanı başlangıç zamanından büyük olmalıdır (ör. 17:40 → 17:59).','End time must be later than start time (e.g. 17:40 → 17:59).');render();return}
    }
    if(!tools.computeRectify)return;
    state.rectBusy=true;render();
    try{
     const site=rf.site||tools.defaultSite?.();
     const data=await tools.computeRectify({day:birthDay,site,startMin,endMin,events:validEvents,career:rf.career,ascHint:rf.ascHint});
     state.rectResult={...data,birthDay,site,who:rf.who.trim()};
     state.rectBusy=false;render();
     host.querySelector('#rectifyResult')?.scrollIntoView({block:'start',behavior:'smooth'});
    }catch(err){
     state.rectBusy=false;state.rectErr=err.message||t('Rektifikasyon hesaplanamadı.','Could not run rectification.');render();
    }
   };
  }
 }

 function readRectForm(root,rf){
  const g=id=>root.querySelector('#'+id);
  if(g('rf_who'))rf.who=g('rf_who').value;
  if(g('rf_d'))rf.d=g('rf_d').value;
  if(g('rf_m'))rf.m=g('rf_m').value;
  if(g('rf_y'))rf.y=g('rf_y').value;
  if(g('rf_city'))rf.city=g('rf_city').value;
  if(g('rf_startH'))rf.startH=g('rf_startH').value;
  if(g('rf_startMin'))rf.startMin=g('rf_startMin').value;
  if(g('rf_endH'))rf.endH=g('rf_endH').value;
  if(g('rf_endMin'))rf.endMin=g('rf_endMin').value;
  if(g('rf_career'))rf.career=g('rf_career').value;
  if(g('rf_ascHint'))rf.ascHint=g('rf_ascHint').value;
  rf.events.forEach((ev,i)=>{
   if(g(`rf_evType_${i}`))ev.type=g(`rf_evType_${i}`).value;
   if(g(`rf_evD_${i}`))ev.d=g(`rf_evD_${i}`).value;
   if(g(`rf_evM_${i}`))ev.m=g(`rf_evM_${i}`).value;
   if(g(`rf_evY_${i}`))ev.y=g(`rf_evY_${i}`).value;
   if(g(`rf_evNote_${i}`))ev.note=g(`rf_evNote_${i}`).value;
  });
 }

 function readChartForm(root,f){
  const g=id=>root.querySelector('#'+id);
  for(const p of ['a','b']){
   if(g(`cs_${p}Who`))f[p+'Who']=g(`cs_${p}Who`).value;
   if(g(`cs_${p}D`))f[p+'D']=g(`cs_${p}D`).value;
   if(g(`cs_${p}M`))f[p+'M']=g(`cs_${p}M`).value;
   if(g(`cs_${p}Y`))f[p+'Y']=g(`cs_${p}Y`).value;
   if(g(`cs_${p}H`))f[p+'H']=g(`cs_${p}H`).value;
   if(g(`cs_${p}Min`))f[p+'Min']=g(`cs_${p}Min`).value;
   if(g(`cs_${p}NoTime`))f[p+'NoTime']=g(`cs_${p}NoTime`).checked;
   if(g(`cs_${p}City`))f[p+'City']=g(`cs_${p}City`).value;
  }
  if(g('cs_mD'))f.mD=g('cs_mD').value;
  if(g('cs_mM'))f.mM=g('cs_mM').value;
  if(g('cs_mY'))f.mY=g('cs_mY').value;
 }

 host.onclick=e=>{
  if(e.target.closest('#catSyncResult'))return;
  if(e.target.closest('#catBack,#catGoFull')){onBackToForm();return}
  const ruse=e.target.closest('[data-ruse]');
  if(ruse&&state.rectResult&&tools.applyBirthTime){
   tools.applyBirthTime({who:state.rectResult.who,dayStr:state.rectResult.birthDay,timeStr:ruse.dataset.ruse,site:state.rectResult.site});
   return;
  }
  const rwin=e.target.closest('[data-rwin]');
  if(rwin){readRectForm(host,state.rectForm);state.rectForm.window=rwin.dataset.rwin;render();return}
  if(e.target.closest('#rectAddEv')){
   readRectForm(host,state.rectForm);
   if(state.rectForm.events.length<15)state.rectForm.events.push({type:'promotion',d:'',m:'',y:'',note:''});
   render();return;
  }
  const rdel=e.target.closest('[data-rdel]');
  if(rdel){
   readRectForm(host,state.rectForm);
   state.rectForm.events.splice(+rdel.dataset.rdel,1);
   render();return;
  }
  const tab=e.target.closest('[data-tab]');
  if(tab){
   if(state.tab==='match'&&state.matchMode==='chart')readChartForm(host,state.chartForm);
   if(state.tab==='rectify')readRectForm(host,state.rectForm);
   state.tab=tab.dataset.tab;render();return;
  }
  const mmode=e.target.closest('[data-mmode]');
  if(mmode){if(state.matchMode==='chart')readChartForm(host,state.chartForm);state.matchMode=mmode.dataset.mmode;render();return}
  const sun=e.target.closest('[data-sun]');
  if(sun){state.sun=+sun.dataset.sun;render();return}
  const ssec=e.target.closest('[data-ssec]');
  if(ssec){state.signSection=ssec.dataset.ssec;render();return}
  const msec=e.target.closest('[data-msec]');
  if(msec){state.matchSection=msec.dataset.msec;render();return}
  const lens=e.target.closest('[data-lens]');
  if(lens){state.lens=lens.dataset.lens;render();return}
  const alens=e.target.closest('[data-alens]');
  if(alens){state.aLens=alens.dataset.alens;render();return}
  const blens=e.target.closest('[data-blens]');
  if(blens){state.bLens=blens.dataset.blens;render();return}
  if(e.target.closest('#catClearOpt')){state.moon=-1;state.rising=-1;render();return}
  if(e.target.closest('#catSwap')){
   [state.aSun,state.bSun]=[state.bSun,state.aSun];
   [state.aMoon,state.bMoon]=[state.bMoon,state.aMoon];
   [state.aRising,state.bRising]=[state.bRising,state.aRising];
   [state.aLens,state.bLens]=[state.bLens,state.aLens];
   render();return;
  }
  const pair=e.target.closest('[data-pair]');
  if(pair){
   state.aSun=state.sun;state.bSun=+pair.dataset.pair;
   state.aMoon=state.moon;state.bMoon=-1;
   state.aRising=state.rising;state.bRising=-1;
   state.aLens=state.lens;state.matchSection='overview';
   state.matchMode='quick';
   state.tab='match';tools.onNavigate?.('match');render();host.scrollIntoView({block:'start'});return;
  }
  if(e.target.closest('#catShare')){
   const c=terms(en),{zodiac,t}=c;
   if(state.tab==='sign'){
    const s=state.sun,m=state.moon,r=state.rising,look=zodiacLook(s);
    const parts=[zodiac[s]];
    if(m>=0)parts.push(`${zodiac[m]} ${t('Ay','Moon')}`);
    if(r>=0)parts.push(`${zodiac[r]} ${t('Yükselen','Rising')}`);
    openCustomCard({
     kicker:t('Burç, Ay & Yükselen Rehberi','Signs, Moon & Rising Guide'),
     title:parts.join(' · '),
     text:state.signSection==='hobbies'?say(hobbiesLife[s],en):state.signSection==='work'?say(workMoney[s],en):state.signSection==='moon'&&m>=0?say(moonGuide[m],en):loveBy(s,state.lens),
     figure:look.figure,tone:look.tone,mood:'happy'
    });
   }else{
    const res=deepPairMatch(state.aSun,state.bSun,state.aMoon>=0?state.aMoon:null,state.bMoon>=0?state.bMoon:null,state.aRising>=0?state.aRising:null,state.bRising>=0?state.bRising:null,c);
    openCustomCard({
     kicker:`${t('Burçlar Arası Uyum','Sign Compatibility')} · %${res.scores.overall}`,
     title:res.title,
     text:res.signText,
     figure:'heart',tone:'love',mood:'love'
    });
   }
  }
 };

 host.onchange=e=>{
  const id=e.target.id;
  if(id==='cs_aNoTime'||id==='cs_bNoTime'){
   readChartForm(host,state.chartForm);
   render();
   return;
  }
  if(id.startsWith('cs_')){readChartForm(host,state.chartForm);return}
  if(id==='rf_startH'||id==='rf_startMin'||id==='rf_endH'||id==='rf_endMin'||id.startsWith('rf_evM_')||id.startsWith('rf_evY_')){
   readRectForm(host,state.rectForm);render();return;
  }
  if(id.startsWith('rf_')){readRectForm(host,state.rectForm);return}
  const v=+e.target.value;
  if(id==='catMoon'||id==='catMoonInline'){state.moon=v;render()}
  else if(id==='catRising'||id==='catRisingInline'){state.rising=v;render()}
  else if(id==='matchASun'){state.aSun=v;render()}
  else if(id==='matchBSun'){state.bSun=v;render()}
  else if(id==='matchAMoon'||id==='matchAMoonInline'){state.aMoon=v;render()}
  else if(id==='matchBMoon'||id==='matchBMoonInline'){state.bMoon=v;render()}
  else if(id==='matchARising'||id==='matchARisingInline'){state.aRising=v;render()}
  else if(id==='matchBRising'||id==='matchBRisingInline'){state.bRising=v;render()}
 };

 return {
  render,
  currentPage:()=>state.tab,
  openPage(page){
   if(state.tab==='match'&&state.matchMode==='chart')readChartForm(host,state.chartForm);
   if(state.tab==='rectify')readRectForm(host,state.rectForm);
   state.tab=page;
   render();
  },
  openPair(a,b){state.aSun=a;state.bSun=b;state.matchSection='overview';state.matchMode='quick';state.tab='match';tools.onNavigate?.('match');render()},
  openRectify({who='',dayStr='',site=null,cityText=''}={}){
   const rf=state.rectForm;
   if(who&&!rf.who)rf.who=who;
   if(dayStr&&!rf.y){const [y,m,d]=dayStr.split('-');rf.y=y;rf.m=String(+m);rf.d=String(+d)}
   if(site&&!rf.site){rf.site=site;rf.city=cityText||site.city}
   state.tab='rectify';
   render();
  }
 };
}
