// Clean 3-tab master-astrologer renderer for Synastry + Composite + Relationship Transits.
// Tab 1 ("İlişki Özeti"): One synthesized, zero-repetition human reading (Verdict, Strengths, Sensitive Spots,
//   4 Real-Life Pillars, 4 Concrete Action Rules, and Next Timing Highlight).
// Tab 2 ("Zamanlama & Takvim"): Dual Progress + Active Sky + Optional Meeting Sky + ONE deduplicated 24-month timeline.
// Tab 3 ("Harita & Teknik"): BiWheel SVG + Compact Composite summary + Merged Love Profiles + Closed Technical Table.
const esc=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function renderSynastryReport(res,rawNameA,rawNameB,c,{activeTab='overview',shareBtn=true}={}){
 const {t,en}=c;
 const nameA=esc(rawNameA||t('1. Kişi','Person 1'));
 const nameB=esc(rawNameB||t('2. Kişi','Person 2'));
 const syn=res.synthesis;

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

 // =========================================================================
 // TAB 1: SYNTHESIZED HUMAN CONSULTATION (6 crisp sections, zero repetition!)
 // =========================================================================
 const spot=syn.nextSpot;
 const timingTeaser=spot
  ?`<div class="syncCallout">
     <div class="syncCalloutTop"><span class="syncPill ${spot.cls}">${spot.badge||spot.tag}</span><strong>${spot.when||t('Şu an aktif','Active now')} · ${spot.title}</strong></div>
     <p>${spot.text}</p>
     <button type="button" class="syncJumpBtn" data-stab-jump="timing">${t('24 aylık tüm ilişki takvimini aç →','Open full 24-month relationship timeline →')}</button>
    </div>`:'';

 const tabOverview=`
  <section class="syncVerdictBox">
   <h3>${t('Bu ilişki nasıl bir ilişki?','What kind of relationship is this?')}</h3>
   <p>${syn.verdict}</p>
  </section>

  <div class="coupleDynGrid">
   <section class="coupleDynCard isGood">
    <h4>${t('Sizi bir arada tutan güçlü yanlar','Strengths holding you together')}</h4>
    <ul>${syn.strengths.map(s=>`<li>${s}</li>`).join('')}</ul>
   </section>
   <section class="coupleDynCard isWarn">
    <h4>${t('Hassas noktalarınız ve kavga tetikleri','Sensitive spots & friction triggers')}</h4>
    <ul>${syn.watchouts.map(w=>`<li>${w}</li>`).join('')}</ul>
   </section>
  </div>

  <div class="coreAxesGrid">
   ${syn.fourPillars.map(ax=>`
    <section class="coreAxisCard">
     <div class="coreAxisTop"><strong>${ax.title}</strong><span class="syncPill ${ax.tone}">${ax.badge}</span></div>
     <p>${ax.text}</p>
    </section>`).join('')}
  </div>

  <section class="coupleActionBox">
   <h4>${t('İlişkiyi sağlam yürütmek için yapmanız gereken 4 şey','4 concrete things to do for this relationship')}</h4>
   <ol>${syn.actions.map(a=>`<li>${a}</li>`).join('')}</ol>
  </section>

  ${timingTeaser}`;

 // =========================================================================
 // TAB 2: CLEAN UNIFIED TIMING & 24-MONTH CALENDAR (Zero duplicates!)
 // =========================================================================
 const tr=res.transits;
 const dp=res.dualProgress;
 const dualProgHtml=dp
  ?`<div class="syncTrBlock dualProgBox">
     <h4 class="syncSubHead">${t('Şu an ikinizin yaşam döngüsü','Your current life cycles right now')}</h4>
     <div class="dualProgLines"><span>${dp.aLine}</span><span>${dp.bLine}</span></div>
     <p>${dp.text}</p>
    </div>`:'';

 const liveHtml=tr?.live?.length
  ?`<div class="syncTrBlock">
     <h4 class="syncSubHead">${t('Bu günlerde gökyüzünden doğrudan aktif etkiler','Active sky triggers right now')}</h4>
     <ul class="lunationList">${tr.live.slice(0,3).map(h=>`
      <li class="lunationItem${h.dual?' isNow':''}">
       <div class="lunTop"><span class="syncPill ${h.cls}">${h.tag}</span><strong>${h.title}</strong><small>${h.sub}</small></div>
       <div class="lunVerdict">${h.text}</div>
      </li>`).join('')}</ul>
    </div>`
  :`<div class="syncTrBlock"><h4 class="syncSubHead">${t('Bugün gökyüzü sakin','Calm current sky')}</h4><p class="syncEmpty">${t('Bu günlerde ilişkinizin üzerinde sert bir dış gezegen baskısı yok; kendi doğal ritminizde ilerliyorsunuz.','No tight outer-planet transit presses your bond today; your own natural rhythm leads.')}</p></div>`;

 const meet=res.meeting;
 const meetHtml=meet
  ?`<div class="syncTrBlock meetBox">
     <h4 class="syncSubHead">${t('Tanışma / Başlangıç Günü İmzası','Meeting / Start Date Signature')} · ${esc(meet.dateStr)}</h4>
     <small class="meetStrip">${meet.phaseName} · ${meet.skyStrip}</small>
     <p>${meet.phaseText}</p>
     ${meet.retroNotes.map(r=>`<p class="meetRetro">${r}</p>`).join('')}
     ${meet.topHits.length?`<div class="meetHits"><small>${t('O gün haritalarınıza değen en keskin noktalar:','Tightest sky hits on your charts that day:')}</small><ul>${meet.topHits.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}
    </div>`:'';

 const calHtml=syn.unifiedTimeline.length
  ?`<div class="syncTrBlock">
     <h4 class="syncSubHead">${t('Önümüzdeki 24 Ayın Dönüm Noktaları (Evlilik · Tutulma · Sınav)','Next 24 Months Milestones (Commitment · Eclipses · Shifts)')}</h4>
     <ul class="lunationList">${syn.unifiedTimeline.map(it=>`
      <li class="lunationItem${it.isNow?' isNow':it.hot?' eclipseCard':''}">
       <div class="lunTop"><span class="syncPill ${it.cls}">${it.badge}</span><strong>${it.when}</strong>${it.isNow?`<b class="lunState now">${t('Şu an aktif','Active now')}</b>`:''}</div>
       <div class="lunWhere">${it.title}</div>
       <div class="lunVerdict">${it.text}</div>
      </li>`).join('')}</ul>
    </div>`:'';

 const tabTiming=dualProgHtml+liveHtml+calHtml+meetHtml;

 // =========================================================================
 // TAB 3: CHART DRAWING, COMPACT COMPOSITE, MERGED PROFILES & TECH DETAILS
 // =========================================================================
 const comp=res.composite;
 const juno=res.juno;
 const biBlock=res.biWheel
  ?`<details class="more syncBiDetails" open><summary>${t('Çift Çember Sinastri Haritası (BiWheel)','Dual-Chart Synastry BiWheel')}</summary>${res.biWheel}</details>`:'';

 const compSummary=`<div class="syncTrBlock">
  <h4 class="syncSubHead">${t('Ortak Haritanız (Kompozit Özet)','Your Shared Chart (Composite Summary)')}</h4>
  <ul class="yrGrid compGrid">
   <li><small>${t('Kompozit Güneş','Composite Sun')}</small><b>${comp.sunSign}${comp.sunHouse?` · ${t(`${comp.sunHouse}. ev`,`H${comp.sunHouse}`)}`:''}</b><span>${t('Ortak kimliğiniz','Shared couple identity')}</span></li>
   <li><small>${t('Kompozit Ay','Composite Moon')}</small><b>${comp.moonSign}${comp.moonHouse?` · ${t(`${comp.moonHouse}. ev`,`H${comp.moonHouse}`)}`:''}</b><span>${t('Ev içi duygu iklimi','Domestic emotional tone')}</span></li>
   <li><small>${t('Kompozit Venüs & Mars','Composite Venus & Mars')}</small><b>${comp.venusSign}${comp.venusHouse?` (${t(`${comp.venusHouse}. ev`,`H${comp.venusHouse}`)})`:''} · ${comp.marsSign}${comp.marsHouse?` (${t(`${comp.marsHouse}. ev`,`H${comp.marsHouse}`)})`:''}</b><span>${t('Ortak sevgi ve tutku','Shared love & drive')}</span></li>
   <li><small>${t('Yükselen · KAD · Juno','Rising · Node · Juno')}</small><b>${comp.ascSign||t('Saat gerekli','Times needed')}${juno?.compSign?` · Juno ${juno.compSign}`:''}</b><span>${comp.nodeSign?`${t('KAD','Node')}: ${comp.nodeSign}`:t('Dış imaj ve yön','Image & direction')}</span></li>
  </ul>
  <p class="compBriefText">${comp.sunText}${juno?.compText?' '+juno.compText:''}</p>
 </div>`;

 const elemCompact=res.elements
  ?`<div class="elemBox">
     <div class="elemHead"><h4>${t('Çift Element Dengesi','Couple Element Balance')}</h4><small>${t('Baskın:','Dominant:')} ${res.elements.dominantLabel} · ${res.elements.dominantMod}</small></div>
     <div class="elemStrip">${res.elements.elems.map(el=>`<div class="syncBar"><span><b>${el.label}</b><em>${el.count}/20</em></span><div class="syncMeter"><i data-pct="${el.pct}"></i></div></div>`).join('')}</div>
    </div>`:'';

 const profilesMerged=`<div class="catTwoCol sideProfileGrid">
   <section class="portrait sideProfile">
    <h4>${t(`${nameA} ilişkide ve evlilikte ne arar?`,`What ${nameA} needs in love & marriage`)}</h4>
    <small>${t('Venüs','Venus')} ${res.selfSigns.venus} · ${t('Ay','Moon')} ${res.selfSigns.moon} · ${t('Mars','Mars')} ${res.selfSigns.mars}${juno?` · Juno ${juno.aSign}`:''}</small>
    <p>${res.selfProfile}</p>
    ${juno?`<p class="junoMini"><b>Juno (${juno.aSign}):</b> ${juno.aText}</p>`:''}
   </section>
   <section class="portrait sideProfile">
    <h4>${t(`${nameB} ilişkide ve evlilikte ne arar?`,`What ${nameB} needs in love & marriage`)}</h4>
    <small>${t('Venüs','Venus')} ${res.partnerSigns.venus} · ${t('Ay','Moon')} ${res.partnerSigns.moon} · ${t('Mars','Mars')} ${res.partnerSigns.mars}${juno?` · Juno ${juno.bSign}`:''}</small>
    <p>${res.partnerProfile}</p>
    ${juno?`<p class="junoMini"><b>Juno (${juno.bSign}):</b> ${juno.bText}</p>`:''}
   </section>
  </div>`;

 const keyContactsHtml=`<details class="more syncContactsDetails">
  <summary>${t(`Öne Çıkan Harita Açıları & Ev Bindirmeleri (${res.highlights.length})`,`Key Cross-Aspects & House Overlays (${res.highlights.length})`)}</summary>
  <ul class="syncMiniList">
   ${res.highlights.slice(0,6).map(h=>`<li><span class="syncPill ${h.soft?'tr-good':'tr-sat'}">${h.soft?t('Uyum','Harmony'):t('Sınav','Tension')}</span><b>${h.cap}</b> — ${h.title}${h.role?`<small>${h.role}</small>`:''}</li>`).join('')}
   ${(juno?.hits||[]).slice(0,2).map(h=>`<li><span class="syncPill ${h.soft?'tr-good':'tr-sat'}">Juno</span><b>${h.cap}</b> — ${h.title}</li>`).join('')}
  </ul>
  ${(res.overlays?.bInA?.length||res.overlays?.aInB?.length)?`<div class="catTwoCol syncOvGrid">
   ${res.overlays?.bInA?.length?`<div class="syncOvCol"><h4>${t(`${nameB} → ${nameA} haritası`,`${nameB} → ${nameA}’s houses`)}</h4><ul class="syncOvList">${res.overlays.bInA.slice(0,3).map(it=>`<li><strong>${it.title}</strong><small>${it.sub}</small></li>`).join('')}</ul></div>`:''}
   ${res.overlays?.aInB?.length?`<div class="syncOvCol"><h4>${t(`${nameA} → ${nameB} haritası`,`${nameA} → ${nameB}’s houses`)}</h4><ul class="syncOvList">${res.overlays.aInB.slice(0,3).map(it=>`<li><strong>${it.title}</strong><small>${it.sub}</small></li>`).join('')}</ul></div>`:''}
  </div>`:''}
 </details>`;

 const tabChart=biBlock+compSummary+elemCompact+profilesMerged+keyContactsHtml+(res.techTable||'');

 const timingCount=syn.unifiedTimeline.length+(meet?1:0);
 const tabs=[
  ['overview',t('İlişki Özeti','Relationship Verdict')],
  ['timing',t('Zamanlama & Takvim','Timing & Calendar')+(timingCount?` · ${timingCount}`:'')],
  ['chart',t('Harita & Teknik','Chart & Technical')]
 ].map(([k,lbl])=>`<button type="button" role="tab" data-stab="${k}" aria-selected="${activeTab===k}">${lbl}</button>`).join('');

 return `${hero}
  <div class="yrTabs syncTabs" role="tablist" aria-label="${t('Uyum analizi bölümleri','Compatibility sections')}">${tabs}</div>
  <div class="syncPanel" data-spanel="overview"${activeTab==='overview'?'':' hidden'}>${tabOverview}</div>
  <div class="syncPanel" data-spanel="timing"${activeTab==='timing'?'':' hidden'}>${tabTiming}</div>
  <div class="syncPanel" data-spanel="chart"${activeTab==='chart'?'':' hidden'}>${tabChart}</div>`;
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
