// Shared compact 5-tab renderer for full astronomical Synastry + Composite + Relationship Transits.
// Used identically in both the standalone Compatibility Studio (catalog.js) and report's #uyum section (guide.js).
const esc=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const cap=(s,en)=>s?s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1):'';

export function renderSynastryReport(res,rawNameA,rawNameB,c,{activeTab='overview',shareBtn=true}={}){
 const {t,en}=c;
 const nameA=esc(rawNameA||t('1. Kişi','Person 1'));
 const nameB=esc(rawNameB||t('2. Kişi','Person 2'));

 const stripA=`${nameA}: ${t('Güneş','Sun')} ${res.pairSigns.a[0]} · ${t('Ay','Moon')} ${res.pairSigns.a[1]}${res.pairSigns.a[2]?` · ${t('Yükselen','Rising')} ${res.pairSigns.a[2]}`:''} · ${t('Venüs','Venus')} ${res.pairSigns.a[3]}`;
 const stripB=`${nameB}: ${t('Güneş','Sun')} ${res.pairSigns.b[0]} · ${t('Ay','Moon')} ${res.pairSigns.b[1]}${res.pairSigns.b[2]?` · ${t('Yükselen','Rising')} ${res.pairSigns.b[2]}`:''} · ${t('Venüs','Venus')} ${res.pairSigns.b[3]}`;
 const bars=res.pillars.map(p=>`<div class="syncBar"><span><b>${p.label}</b><em>${en?p.score+'%':'%'+p.score}</em></span><div class="syncMeter"><i data-pct="${p.score}"></i></div></div>`).join('');

 // Hero header
 const hero=`<div class="syncTop" data-kicker="${esc(rawNameA+' & '+rawNameB+' · '+res.overall+'%')}">
  <div class="syncHeroRow">
   <div class="syncBadge"><strong>${en?res.overall+'%':'%'+res.overall}</strong><span>${t('Genel uyum','Overall harmony')}</span></div>
   <div class="syncHeroMain">
    <small class="matchRelTag">${res.sunRelLabel}</small>
    <h3>${res.signTitle} · ${res.headline}</h3>
    <p class="syncPairs">${stripA}<br>${stripB}</p>
   </div>
   ${shareBtn?`<button type="button" class="shareCities syncShareBtn" data-sync-share="1">${t('Uyum kartını paylaş','Share match card')}</button>`:''}
  </div>
  <div class="syncBars">${bars}</div>
 </div>`;

 // Tab 1: Overview + live sky teaser + optional meeting teaser
 const leadLive=res.transits?.live?.[0];
 const liveTeaser=leadLive
  ?`<div class="syncCallout">
     <div class="syncCalloutTop"><span class="syncPill ${leadLive.cls}">${leadLive.tag}</span><strong>${leadLive.title}</strong><small>${leadLive.sub}</small></div>
     <p>${leadLive.text}</p>
     <button type="button" class="syncJumpBtn" data-stab-jump="transits">${t('Tüm canlı ve 24 aylık ilişki transitlerini gör →','See all live and 24-month relationship transits →')}</button>
    </div>`
  :res.transits?.timeline?.[0]
  ?`<div class="syncCallout">
     <div class="syncCalloutTop"><span class="syncPill ${res.transits.timeline[0].cls}">${t('Yaklaşan Transit','Upcoming Transit')}</span><strong>${res.transits.timeline[0].title}</strong><small>${res.transits.timeline[0].when}</small></div>
     <p>${res.transits.timeline[0].text}</p>
     <button type="button" class="syncJumpBtn" data-stab-jump="transits">${t('24 aylık ilişki takvimini aç →','Open 24-month relationship timeline →')}</button>
    </div>`:'';

 const meetTeaser=res.meeting
  ?`<div class="syncCallout meetCallout">
     <div class="syncCalloutTop"><span class="syncPill tr-good">${res.meeting.phaseName}</span><strong>${t('Karşılaşma Günü Gökyüzü','Meeting Day Sky')} · ${esc(res.meeting.dateStr)}</strong></div>
     <p>${res.meeting.phaseText}</p>
     <button type="button" class="syncJumpBtn" data-stab-jump="transits">${t('Karşılaşma anı detaylarını gör →','View meeting chart details →')}</button>
    </div>`:'';

 const coreAxesHtml=res.coreAxes?.length
  ?`<h4 class="syncSubHead">${t('Dört Ana Eksen Teşhisi (Duygu · Ten · Akıl · Sadakat)','Four-Axis Core Diagnostic (Emotion · Chemistry · Mind · Loyalty)')}</h4>
    <div class="coreAxesGrid">${res.coreAxes.map(ax=>`
     <section class="coreAxisCard">
      <div class="coreAxisTop"><strong>${ax.title}</strong><span class="syncPill ${ax.tone}">${ax.badge}</span></div>
      <p>${ax.summary}</p>
     </section>`).join('')}</div>`:'';

 const elemHtml=res.elements
  ?`<div class="elemBox">
     <div class="elemHead"><h4>${t('Çift Element ve Nitelik Dengesi','Couple Element & Modality Balance')}</h4><small>${t('Baskın:','Dominant:')} ${res.elements.dominantLabel} · ${res.elements.dominantMod}</small></div>
     <div class="elemStrip">${res.elements.elems.map(el=>`<div class="syncBar"><span><b>${el.label}</b><em>${el.count}/20</em></span><div class="syncMeter"><i data-pct="${el.pct}"></i></div></div>`).join('')}</div>
     <p>${res.elements.dominantText} ${res.elements.missingText}</p>
    </div>`:'';

 const dynHtml=res.dynamics
  ?`<div class="coupleDynGrid">
     <section class="coupleDynCard isGood">
      <h4>${t('Bu Bağı Taşıyan Somut Güçler','Concrete Strengths Holding You Together')}</h4>
      <ul>${res.dynamics.strengths.map(s=>`<li>${s}</li>`).join('')}</ul>
     </section>
     <section class="coupleDynCard isWarn">
      <h4>${t('En Sık Çıkacak Sürtüşme ve Çözüm Anahtarı','Main Friction Points & Practical Fix')}</h4>
      <ul>${res.dynamics.frictions.map(f=>`<li>${f}</li>`).join('')}</ul>
     </section>
    </div>
    <section class="portrait coupleHomeCard">
     <h4>${t('Evlilik ve Aynı Çatı Altında Yaşam Gerçeği','Marriage & Life Under One Roof')}</h4>
     <p>${res.dynamics.homeMarriage}</p>
    </section>`:'';

 const tabOverview=`<section class="portrait">
   <h3>${res.signTitle} · ${t('Haritalarınızın genel özeti','Overall chart synthesis')}</h3>
   <small>${res.sunRelLabel}</small>
   <p>${res.summary}</p>
  </section>
  ${dynHtml}
  ${coreAxesHtml}
  ${elemHtml}
  ${liveTeaser}
  ${meetTeaser}`;

 // Tab 2: BiWheel SVG + Cross-chart aspects (Personal + Outer planets + Nodes + Chiron/Lilith/Vertex + MC) + Closed Tech Table
 const biBlock=res.biWheel
  ?`<details class="more syncBiDetails" open><summary>${t('Çift Çember Sinastri Haritası (BiWheel)','Dual-Chart Synastry BiWheel')}</summary>${res.biWheel}</details>`:'';
 const aspectCards=res.highlights.map(h=>`
  <section class="portrait syncAspectCard">
   <div class="syncAspHead"><h3>${h.title}</h3><span class="syncPill ${h.soft?'tr-good':'tr-sat'}">${h.soft?t('Destekleyen bağ','Supporting tie'):t('Çekim ve sınav','Spark & growth')}</span></div>
   <small>${h.cap}</small>
   ${h.role?`<p class="syncRoleLine">${h.role}</p>`:''}
   <p>${h.text}</p>
  </section>`).join('');
 const tabAspects=biBlock+(aspectCards||`<p class="look">${t('Haritalar arasında keskin bir temel açı oluşmuyor; burç, ev ve kompozit etkileşimi daha belirleyicidir.','No tight major cross-aspects appear; sign, house overlay and composite ties carry the main weight.')}</p>`)+(res.techTable||'');

 // Tab 3: Bidirectional House Overlays + Rising comparison + Two-sided Love Profiles
 const renderOvList=(list,head,emptyNote)=>list.length
  ?`<div class="syncOvCol"><h4>${head}</h4><ul class="syncOvList">${list.map(it=>`<li><strong>${it.title}</strong><small>${it.sub}</small><p>${it.text}</p></li>`).join('')}</ul></div>`
  :`<div class="syncOvCol"><h4>${head}</h4><p class="syncEmpty">${emptyNote}</p></div>`;

 const ovBlock=`<div class="catTwoCol syncOvGrid">
   ${renderOvList(res.overlays?.bInA||[],t(`${nameB} gezegenleri → ${nameA} haritasında`,`${nameB}’s planets → ${nameA}’s houses`),t(`${nameA} için doğum saati girildiğinde ev bindirmeleri açılır.`,`Enter ${nameA}’s birth time to unlock house overlays.`))}
   ${renderOvList(res.overlays?.aInB||[],t(`${nameA} gezegenleri → ${nameB} haritasında`,`${nameA}’s planets → ${nameB}’s houses`),t(`${nameB} için doğum saati girildiğinde ev bindirmeleri açılır.`,`Enter ${nameB}’s birth time to unlock house overlays.`))}
  </div>`;

 const risingBlock=res.risingText
  ?`<section class="portrait"><h3>${t('Yükselen karşılaştırması','Rising-sign comparison')} · ${res.risingTitle}</h3><small>${t('İlk izlenim, sosyal tempo ve günlük ritim','First impression, social pace and daily rhythm')}</small><p>${res.risingText}</p></section>`
  :(res.overlayText?`<section class="portrait"><h3>${t(`Haritanda canlandırdığı ana alan: ${cap(res.overlayArea,en)}`,`Primary area lit up: ${cap(res.overlayArea,en)}`)}</h3><small>${t('İki kişinin de doğum saati girildiğinde yükselen karşılaştırması eklenir','Enter both birth times to unlock the Rising-to-Rising comparison')}</small><p>${res.overlayText}</p></section>`:'');

 const profilesBlock=`<div class="catTwoCol sideProfileGrid">
   <section class="portrait sideProfile">
    <h4>${t(`${nameA} ilişkide nasıldır?`,`How is ${nameA} in love?`)}</h4>
    <small>${t('Venüs','Venus')} ${res.selfSigns.venus} · ${t('Ay','Moon')} ${res.selfSigns.moon} · ${t('Mars','Mars')} ${res.selfSigns.mars}</small>
    <p>${res.selfProfile}</p>
   </section>
   <section class="portrait sideProfile">
    <h4>${t(`${nameB} ilişkide nasıldır?`,`How is ${nameB} in love?`)}</h4>
    <small>${t('Venüs','Venus')} ${res.partnerSigns.venus} · ${t('Ay','Moon')} ${res.partnerSigns.moon} · ${t('Mars','Mars')} ${res.partnerSigns.mars}</small>
    <p>${res.partnerProfile}</p>
   </section>
  </div>`;

 const seventhHtml=res.seventhAndReceptions?.seventh?.length
  ?`<h4 class="syncSubHead">${t('Evlilik Ekseni · 7. Ev Yöneticisi Bağları','Marriage Axis · 7th-House Ruler Links')}</h4>
    <div class="catTwoCol sideProfileGrid">${res.seventhAndReceptions.seventh.map(s=>`
     <section class="portrait sideProfile"><h4>${s.title}</h4><small>${s.sub}</small><p>${s.text}</p></section>`).join('')}</div>`:'';
 const recepHtml=res.seventhAndReceptions?.receptions?.length
  ?`<div class="receptionNote">${res.seventhAndReceptions.receptions.map(r=>`<p>${r}</p>`).join('')}</div>`:'';

 const juno=res.juno;
 const junoHtml=juno
  ?`<div class="junoBlock">
     <h4 class="syncSubHead">${t('Juno · Evlilik, Sadakat ve Eş Modeli','Juno · Marriage, Devotion & Partner Ideal')}</h4>
     <div class="catTwoCol sideProfileGrid">
      <section class="portrait sideProfile">
       <h4>${nameA} Juno: ${juno.aSign}${juno.aHouse?` · ${t(`${juno.aHouse}. ev`,`H${juno.aHouse}`)}`:''}</h4>
       <small>${t('Uzun vadede aradığı eş modeli','Long-term spouse ideal')}</small>
       <p>${juno.aText}</p>
      </section>
      <section class="portrait sideProfile">
       <h4>${nameB} Juno: ${juno.bSign}${juno.bHouse?` · ${t(`${juno.bHouse}. ev`,`H${juno.bHouse}`)}`:''}</h4>
       <small>${t('Uzun vadede aradığı eş modeli','Long-term spouse ideal')}</small>
       <p>${juno.bText}</p>
      </section>
     </div>
     ${juno.hits.length?`<div class="junoHits">${juno.hits.map(h=>`
      <section class="portrait syncAspectCard">
       <div class="syncAspHead"><h3>${h.title}</h3><span class="syncPill ${h.soft?'tr-good':'tr-sat'}">${h.soft?t('Evlilik uyumu','Marriage harmony'):t('Sınır & özen dersi','Boundary & care')}</span></div>
       <small>${h.cap}</small>
       <p>${h.text}</p>
      </section>`).join('')}</div>`:''}
    </div>`:'';

 const tabHouses=seventhHtml+recepHtml+junoHtml+ovBlock+risingBlock+profilesBlock;

 // Tab 4: Full Midpoint Composite Chart (Sun Sign + House, Moon, Venus, Mars, Ascendant, North Node & Internal Aspects)
 const comp=res.composite;
 const compGrid=`<ul class="yrGrid compGrid">
   <li><small>${t('Kompozit Güneş','Composite Sun')}</small><b>${comp.sunSign}${comp.sunHouse?` · ${t(`${comp.sunHouse}. ev`,`H${comp.sunHouse}`)}`:''}</b><span>${t('İlişkinin ortak kimliği ve sahnesi','Shared couple identity & stage')}</span></li>
   <li><small>${t('Kompozit Ay','Composite Moon')}</small><b>${comp.moonSign}${comp.moonHouse?` · ${t(`${comp.moonHouse}. ev`,`H${comp.moonHouse}`)}`:''}</b><span>${t('Evin duygusal iklimi','Domestic emotional mood')}</span></li>
   <li><small>${t('Kompozit Venüs & Mars','Composite Venus & Mars')}</small><b>${comp.venusSign}${comp.venusHouse?` (${t(`${comp.venusHouse}. ev`,`H${comp.venusHouse}`)})`:''} · ${comp.marsSign}${comp.marsHouse?` (${t(`${comp.marsHouse}. ev`,`H${comp.marsHouse}`)})`:''}</b><span>${t('Ortak sevgi ve tutku dili','Shared love & drive')}</span></li>
   <li><small>${t('Kompozit Yükselen & KAD','Composite Rising & Node')}</small><b>${comp.ascSign||t('Saat gerekli','Times needed')}${comp.nodeSign?` · ${t('KAD','Node')} ${comp.nodeSign}`:''}</b><span>${t('Dış imaj ve ortak yön','Outward image & growth path')}</span></li>
  </ul>`;

 const compAspHtml=comp.aspects?.length
  ?`<h4 class="syncSubHead">${t('Kompozit haritanın en keskin iç açıları','Tightest internal Composite aspects')}</h4>`+
   comp.aspects.map(a=>`<section class="portrait syncAspectCard"><div class="syncAspHead"><h3>${a.title}</h3><span class="syncPill ${a.soft?'tr-good':'tr-sat'}">${a.cap}</span></div><p>${a.text}</p></section>`).join('')
  :'';

 const tabComposite=`${compGrid}
  <section class="portrait"><h3>${t('Ortak paydanız: Birlikte ne kurarsınız?','Your shared ground: What do you build?')}</h3><small>${t('Kompozit Güneş','Composite Sun')}: ${comp.sunSign}${comp.sunHouse?` · ${t(`${comp.sunHouse}. ev`,`H${comp.sunHouse}`)}`:''}</small><p>${comp.sunText}</p>${comp.sunHouseText?`<p>${comp.sunHouseText}</p>`:''}</section>
  <div class="catTwoCol sideProfileGrid">
   <section class="portrait sideProfile"><h4>${t('Ortak duygu iklimi','Shared emotional mood')} · ${comp.moonSign}</h4><p>${comp.moonText}</p></section>
   <section class="portrait sideProfile"><h4>${t('Ortak sevgi dili','Shared love language')} · ${comp.venusSign}</h4><p>${comp.venusText}</p></section>
  </div>
  <div class="catTwoCol sideProfileGrid">
   <section class="portrait sideProfile"><h4>${t('Ortak hareket ve tutku','Shared drive & passion')} · ${comp.marsSign}</h4><p>${comp.marsText}</p></section>
   ${comp.ascText?`<section class="portrait sideProfile"><h4>${t('Dışarıya nasıl görünürsünüz?','How others see you')} · ${comp.ascSign}</h4><p>${comp.ascText}</p></section>`:''}
  </div>
  ${comp.nodeText?`<section class="portrait blendCard"><h3>${t('Ortak büyüme yönünüz · Kompozit Kuzey Ay Düğümü','Your shared growth direction · Composite North Node')} (${comp.nodeSign})</h3><p>${comp.nodeText}</p></section>`:''}
  ${juno?.compText?`<section class="portrait blendCard"><h3>${t('Ortak bağlılık ve evlilik dili · Kompozit Juno','Shared marriage & commitment style · Composite Juno')} (${juno.compSign}${juno.compHouse?` · ${t(`${juno.compHouse}. ev`,`H${juno.compHouse}`)}`:''})</h3><p>${juno.compText}</p></section>`:''}
  ${compAspHtml}`;

 // Tab 5: Dual Secondary Progress + Live Sky + Eclipses + Meeting Chart + 24-Month Relationship Transits
 const tr=res.transits;
 const dp=res.dualProgress;
 const dualProgHtml=dp
  ?`<div class="syncTrBlock dualProgBox">
     <h4 class="syncSubHead">${t('Şu An İkinizin İkincil Progress Döngüsü','Your Dual Secondary Progressed Cycles Right Now')}</h4>
     <div class="dualProgLines"><span>${dp.aLine}</span><span>${dp.bLine}</span></div>
     <p>${dp.text}</p>
    </div>`:'';

 const liveHtml=tr?.live?.length
  ?`<div class="syncTrBlock">
     <h4 class="syncSubHead">${t('Şu an gökyüzünde aktif ilişki transitleri','Live relationship transits active right now')}</h4>
     <ul class="lunationList">${tr.live.map(h=>`
      <li class="lunationItem${h.dual?' isNow':''}">
       <div class="lunTop"><span class="syncPill ${h.cls}">${h.tag}</span><strong>${h.title}</strong><small>${h.sub}</small></div>
       <div class="lunVerdict">${h.text}</div>
      </li>`).join('')}</ul>
    </div>`
  :`<div class="syncTrBlock"><h4 class="syncSubHead">${t('Şu an gökyüzünde sakin akış','Calm current transit sky')}</h4><p class="syncEmpty">${t('Bugün kompozit ve kişisel ilişki noktalarınızda sert bir ağır gezegen baskısı yok; kendi doğal ritminizde ilerliyorsunuz.','No tight outer-planet transit presses your Composite or personal relationship points today; your natural rhythm leads.')}</p></div>`;

 const eclHtml=res.eclipses?.length
  ?`<div class="syncTrBlock">
     <h4 class="syncSubHead">${t('İlişkinizi tetikleyen yaklaşan tutulmalar (24 ay)','Upcoming Eclipses activating your relationship (24 months)')}</h4>
     <ul class="lunationList">${res.eclipses.map(e=>`
      <li class="lunationItem eclipseCard">
       <div class="lunTop"><span class="syncPill ${e.kind==='solar'?'tr-ur':'tr-plu'}">${e.badge}</span><strong>${e.when}</strong><small>${e.signName}</small></div>
       <div class="lunWhere">${e.target}</div>
       <div class="lunVerdict">${e.text}</div>
      </li>`).join('')}</ul>
    </div>`:'';

 const meet=res.meeting;
 const meetHtml=meet
  ?`<div class="syncTrBlock meetBox">
     <h4 class="syncSubHead">${t('Karşılaşma / İlişki Başlangıç Haritası','Meeting / Relationship Start Sky')} · ${esc(meet.dateStr)}</h4>
     <small class="meetStrip">${meet.phaseName} · ${meet.skyStrip}</small>
     <p>${meet.phaseText}</p>
     ${meet.retroNotes.map(r=>`<p class="meetRetro">${r}</p>`).join('')}
     ${meet.topHits.length?`<div class="meetHits"><small>${t('O gün gökyüzünün haritalarınıza yaptığı en keskin dokunuşlar:','Tightest sky contacts hitting your charts on that day:')}</small><ul>${meet.topHits.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}
    </div>`:'';

 const commitHtml=tr?.commitmentWindows?.length
  ?`<div class="syncTrBlock commitBox">
     <h4 class="syncSubHead">${t('Önümüzdeki 24 Ayda Öne Çıkan Ciddi Adım, Söz & Evlilik Pencereleri','Standout Commitment, Vows & Marriage Windows (Next 24 Months)')}</h4>
     <ul class="lunationList">${tr.commitmentWindows.map(h=>`
      <li class="lunationItem${h.isNow?' isNow':''}">
       <div class="lunTop"><span class="syncPill ${h.cls}">${h.commitBadge}</span><strong>${h.when}</strong>${h.isNow?`<b class="lunState now">${t('Şu an aktif','Active now')}</b>`:''}</div>
       <div class="lunWhere">${h.title} · <small>${h.sub}</small></div>
       <div class="lunVerdict">${h.text}</div>
      </li>`).join('')}</ul>
    </div>`:'';

 const upHtml=tr?.timeline?.length
  ?`<div class="syncTrBlock">
     <h4 class="syncSubHead">${t('Önümüzdeki 24 ayın diğer kritik ilişki transitleri','Other key relationship transits over the next 24 months')}</h4>
     <ul class="lunationList">${tr.timeline.map(h=>`
      <li class="lunationItem${h.isNow?' isNow':''}">
       <div class="lunTop"><span class="syncPill ${h.cls}">${h.tag}</span><strong>${h.when}</strong>${h.isNow?`<b class="lunState now">${t('Şu an aktif','Active now')}</b>`:''}</div>
       <div class="lunWhere">${h.title} · <small>${h.sub}</small></div>
       <div class="lunVerdict">${h.text}</div>
      </li>`).join('')}</ul>
    </div>`:'';

 const tabTransits=dualProgHtml+commitHtml+liveHtml+eclHtml+meetHtml+upHtml;

 const liveCount=(tr?.live?.length||0)+(tr?.commitmentWindows?.length||0)+(res.eclipses?.length||0)+(meet?1:0);
 const tabs=[
  ['overview',t('Genel Bakış','Overview')],
  ['aspects',t(`Harita Açıları (${res.highlights.length})`,`Cross-Aspects (${res.highlights.length})`)],
  ['houses',t('Evler & Profil','Houses & Profiles')],
  ['composite',t('Kompozit Harita','Composite Chart')],
  ['transits',t('İlişki Transitleri','Relationship Transits')+(liveCount?` · ${liveCount}`:'')]
 ].map(([k,lbl])=>`<button type="button" role="tab" data-stab="${k}" aria-selected="${activeTab===k}">${lbl}</button>`).join('');

 return `${hero}
  <div class="yrTabs syncTabs" role="tablist" aria-label="${t('Uyum analizi bölümleri','Compatibility sections')}">${tabs}</div>
  <div class="syncPanel" data-spanel="overview"${activeTab==='overview'?'':' hidden'}>${tabOverview}</div>
  <div class="syncPanel" data-spanel="aspects"${activeTab==='aspects'?'':' hidden'}>${tabAspects}</div>
  <div class="syncPanel" data-spanel="houses"${activeTab==='houses'?'':' hidden'}>${tabHouses}</div>
  <div class="syncPanel" data-spanel="composite"${activeTab==='composite'?'':' hidden'}>${tabComposite}</div>
  <div class="syncPanel" data-spanel="transits"${activeTab==='transits'?'':' hidden'}>${tabTransits}</div>`;
}

export function hydrateSynastryReport(container,{onShare}={}){
 if(!container)return;
 for(const el of container.querySelectorAll('[data-pct]'))el.style.width=el.dataset.pct+'%';
 const setTab=id=>{
  const btn=container.querySelector(`[data-stab="${id}"]`);
  if(!btn)return;
  for(const b of container.querySelectorAll('[data-stab]'))b.setAttribute('aria-selected',b===btn);
  for(const p of container.querySelectorAll('[data-spanel]'))p.hidden=p.dataset.spanel!==id;
 };
 container.onclick=e=>{
  const tab=e.target.closest('[data-stab]');
  if(tab){setTab(tab.dataset.stab);return}
  const jump=e.target.closest('[data-stab-jump]');
  if(jump){setTab(jump.dataset.stabJump);container.querySelector('.syncTabs')?.scrollIntoView({block:'nearest',behavior:'smooth'});return}
  if(e.target.closest('[data-sync-share]')&&onShare)onShare();
 };
}
