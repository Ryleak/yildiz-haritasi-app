const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const capName=(s,en)=>String(s||'').trim().replace(/\S+/g,w=>w[0].toLocaleUpperCase(en?'en':'tr')+w.slice(1));

export function renderSynastryReport(res,rawNameA,rawNameB,{t,en},{shareBtn=true}={}){
 const a=esc(capName(rawNameA,en)||t('Birinci kişi','Person 1'));
 const b=esc(capName(rawNameB,en)||t('İkinci kişi','Person 2'));
 const {verdict,fourPillars,current,start,unifiedTimeline}=res.synthesis;
 const section=(title,text)=>`<section><h4>${esc(title)}</h4><p>${esc(text)}</p></section>`;
 const score=n=>en?n+'%':'%'+n;
 const measurements=res.pillars.map(p=>`<li>${p.label} · ${score(p.score)}</li>`).join('');
 const contacts=[...res.highlights,...res.juno?.hits||[]].map(h=>`<li>${esc(h.cap)}</li>`).join('');
 return `<div class="coupleReading">
  <div class="coupleHeader"><h3>${a} &amp; ${b}</h3>
  ${shareBtn?`<button type="button" class="shareCities" data-sync-share="1">${t('Uyum kartını paylaş','Share match card')}</button>`:''}</div>
  <p class="coupleLead">${esc(verdict)}</p>
  ${fourPillars.map(p=>section(p.title,p.text)).join('')}
  ${start?section(t('İlk günleriniz','How it began')+' · '+res.meeting.dateStr,start):''}
  ${current?section(t('Bugünlerde','Right now'),current):''}
  ${unifiedTimeline.length?`<section><h4>${t('Önümüzdeki iki yıl','The next two years')}</h4>
   ${unifiedTimeline.map(it=>`<div class="coupleDate"><strong>${it.title}</strong><small>${it.when}</small><p>${it.text}</p></div>`).join('')}</section>`:''}
  ${!res.hasTimeA||!res.hasTimeB?`<small>${t('Doğum saati bilinmeyen kişi için öğle saati kullanıldı.','Unknown birth times were set to noon.')}</small>`:''}
 </div>
 <details class="tech coupleData"><summary>${t('Haritalar ve hesap ayrıntıları','Charts and calculations')}</summary>
  <p>${t('Genel uyum','Overall compatibility')} · ${score(res.overall)}</p><ul>${measurements}</ul>
  ${res.biWheel||''}
  <ul>${contacts}</ul>
  ${res.dualProgress?`<p>${esc(res.dualProgress.aLine)}<br>${esc(res.dualProgress.bLine)}</p>`:''}
  ${res.meeting?`<p>${esc(res.meeting.skyStrip)}</p><ul>${res.meeting.topHits.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`:''}
  ${res.techTable||''}
 </details>`;
}

export function hydrateSynastryReport(container,{onShare}={}){
 const button=container?.querySelector('[data-sync-share]');
 if(button)button.onclick=()=>onShare?.();
}
