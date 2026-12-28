const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const capName=(s,en)=>String(s||'').trim().replace(/\S+/g,w=>w[0].toLocaleUpperCase(en?'en':'tr')+w.slice(1));

const actions={
 0:'kendi kararını açıkça dile getirdiğinde|speaks up about a personal choice',
 1:'duygularını saklamadan anlattığında|shares a feeling openly',
 3:'sevgisini küçük bir jestle gösterdiğinde|shows affection with a small gesture',
 4:'beklemeden harekete geçtiğinde|takes the initiative',
 6:'bir konuda sınırını belirttiğinde|sets a limit'
};
const impacts=[
 'kendini ne kadar özgürce ifade ettiğine dikkat kesilir. Yeni bir ortama girdiğinizde ikiniz de kendinizi tanıtmak için alan buluyor musunuz?|notices how freely they can be themselves. When meeting new people, do both of you get space to introduce yourselves?',
 'kendi emeğinin nasıl karşılandığını düşünür. Özellikle birinizin zaman, diğerinin para harcadığı bir planda ikinizin de katkısını görün.|thinks about how their effort is valued. Notice both contributions when one person invests time and the other spends money.',
 'aklında tuttuğu bir konuyu açmaya daha yatkın olur. Birlikte yürürken konuşmak ikinizin de sözünü tamamlamasını kolaylaştırır.|is more inclined to bring up a lingering thought. Talking on a walk can give each of you time to finish a thought.',
 'evde öğrendiği alışkanlıkları hatırlar. Misafir ağırlamak gibi basit bir konuda bile ailelerinizden farklı beklentiler getirebilirsiniz.|recalls habits learned at home. Even hosting guests can bring out different expectations from your families.',
 'içinden geldiği gibi davranmaya cesaret eder. Birlikte neyi iyi yaptığınızdan çok neye güldüğünüzü fark edin.|feels freer to be playful. Notice what makes you laugh together even when neither of you is good at it.',
 'günlük işlerin nasıl paylaşıldığını fark eder. Bir işi hatırlatmakla o işi yapmak arasındaki yükü de konuşun.|notices how everyday work is divided. Include the effort of remembering tasks when you divide them.',
 'ortak kararlarda kendi sesinin duyulup duyulmadığını tartar. Bir teklife hemen yanıt vermeden önce birbirinize düşünme payı bırakın.|weighs whether their voice counts in shared decisions. Leave each other time to think before responding to an offer.',
 'ne kadarını paylaşmaya hazır olduğunu düşünür. Hassas bir konuşmada biriniz durmak isterse konuya ne zaman döneceğinizi birlikte belirleyin.|considers how much they are ready to share. If one of you needs a pause, agree when to resume a sensitive discussion.',
 'kendi doğrularını yeniden gözden geçirir. İkiniz için de yabancı bir yerde günü nasıl geçirmek istediğiniz bu farkı ortaya çıkarır.|reconsiders a familiar belief. Planning a day in a place new to both of you brings this difference into focus.',
 'kendi hedeflerine ne kadar zaman ayırabildiğine bakar. Bir iş fırsatı konuşulurken diğer kişinin planını da masaya getirin.|looks at the time available for personal goals. When discussing a job opportunity, include the other person’s plans.',
 'ortak çevrenizdeki yerini düşünür. Kalabalık bir davete ikinizin de aynı sıklıkta katılmak isteyip istemediğini sorun.|considers their place in your wider circle. Check whether both of you want to attend group events as frequently.',
 'olanları kendi içinde tartmaya ihtiyaç duyar. Sessiz kaldığınız anlarda yalnız kalmak mı, yan yana oturmak mı iyi geliyor?|needs quiet time to process things. In silence, do you prefer to be alone or to sit beside each other?'
];
function sharedHouses(res,a,b,{t,en,name,house}){
 const used=new Set(),parts=[];
 let lastPlanet;
 for(const [items,from,to] of [[res.overlays.aInB,a,b],[res.overlays.bInA,b,a]]){
  const hit=items.find(x=>!used.has(x.h)&&x.p!==lastPlanet)||items.find(x=>!used.has(x.h))||items[0];
  if(!hit)continue;
  const {h,p}=hit,action=actions[p].split('|')[+en],impact=impacts[h-1].split('|')[+en];
  const text=used.has(h)?t('Aynı konu ters yönde de öne çıkıyor. İkinizden biri ilk adımı attığında diğerinin nasıl karşılık verdiğine bakın.','The same topic stands out in reverse. Notice how you each respond when the other person takes the lead.')
    :t(`${from} ${action} ${to} ${impact}`,`When ${from} ${action}, ${to} ${impact}`);
  lastPlanet=p;used.add(h);
  parts.push(`<section><h4>${from} · ${name[p]} → ${to} · ${house(h)}</h4><p>${text}</p></section>`);
 }
 return parts.length?`<details class="more pairHouses"><summary>${t('Birbirinizin hangi evlerini etkiliyorsunuz?','Which houses do you activate for each other?')}</summary>${parts.join('')}</details>`:'';
}

export function renderSynastryReport(res,rawNameA,rawNameB,c,{shareBtn=true}={}){
 const {t,en}=c;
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
  ${start?section(t('Tanışma tarihiniz','Your meeting date')+' · '+res.meeting.dateStr,start):''}
  ${current?section(t('Şu anki öncelikleriniz','Current priorities'),current):''}
  ${sharedHouses(res,a,b,c)}
  ${unifiedTimeline.length?`<details class="more optionalDates"><summary>${t('İlişki takvimini incele','Explore the relationship calendar')}</summary>
   ${unifiedTimeline.map(it=>`<div class="coupleDate"><strong>${it.title}</strong><small>${it.when}</small><p>${it.text}</p></div>`).join('')}</details>`:''}
  ${!res.hasTimeA||!res.hasTimeB?`<small>${t('Doğum saati bilinmeyen kişi için öğle saati kullanıldı.','Unknown birth times were set to noon.')}</small>`:''}
 </div>
 <section class="chartQuestions"></section>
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
