// Master-Astrologer Couple Synthesis Engine.
// Takes ALL calculated synastry data (cross-aspects, 7th-house rulers, mutual receptions, Juno,
// Chiron/Lilith/Vertex, house overlays, Composite chart, elements, retrogrades) and distills them
// into ONE sharp, readable, zero-repetition human consultation:
//   1. Straight-talking relationship verdict ("Bu ilişki nasıl bir ilişki?")
//   2. Concrete strengths holding the couple together (3-4 distinct bullets)
//   3. Exact sensitive spots & fight triggers (3-4 distinct bullets)
//   4. 4 synthesized life pillars (Passion/Chemistry · Home/Emotion · Talk/Conflict · Marriage/Longevity)
//   5. 4 concrete "what you must actually do" action rules tailored to THIS couple's exact blind spots!
//   6. Unified, deduplicated 24-month chronological calendar (Commitment Windows + Eclipses + Key Transits).
import {owner,sign} from './evidence.js';
import {houseAt} from './periods.js';

const say=(v,en)=>v.split('|')[+en];
const keyOf=(a,b)=>a<=b?a+'-'+b:b+'-'+a;

// Concrete, plain-Turkish/English action rules keyed by detected blind spot (zero fluff, zero clichés, <=24 words/sent).
export const coupleActionRules={
 saturnHard:'Sevgiyi yalnız görev ve fedakârlıkla göstermeyin; haftada bir kez sorumlulukları bırakıp birbirinizi açıkça takdir edin.|Do not express love only through duty; pause chores once a week to show warm, explicit appreciation.',
 marsClash:'Tartışma alevlendiğinde o an haklı çıkmaya çalışmayın; yirmi dakika mola verip ses düşünce tek konuyu konuşun.|Never fight to win while heated; take a twenty-minute pause and return to one single topic once voices drop.',
 moonGap:'Biriniz konuşarak, diğeriniz susarak rahatlıyor; zor günlerde küsmeden önce "biraz dinlenip konuşalım" cümlesini alışkanlık yapın.|One heals by talking while the other needs quiet; say "let me recharge, then let us talk" instead of going silent.',
 plutoPull:'Kıskançlık ve ima ile birbirinizi sınamayı bırakın; güveni kontrol ederek değil tam şeffaflık ve açık sınırla koruyun.|Stop testing each other through jealousy or hints; protect trust with total candour instead of quiet surveillance.',
 uranusSpace:'Yakınlık ile özgürlük alanını birbirine düşman etmeyin; ikinizin de kendine ait haftalık bir zaman dilimi baştan belli olsun.|Keep closeness and personal freedom on the same team; protect a clear weekly solo slot for each partner.',
 neptuneFog:'Para, ortak plan ve beklentileri varsayıma bırakmayın; kırılmasın diye susmak yerine her önemli kararı açıkça netleştirin.|Never leave money, plans or promises vague; clarify important terms kindly instead of hoping the other guesses.',
 mercClash:'Tartışmada cümlelere takılıp niyeti kaçırmayın; karşındakinin sözünü kesmeden dinleyip ne anladığını tek cümleyle teyit edin.|Focus on intent instead of dissecting phrasing; let your partner finish cleanly and reflect back what you heard.',
 chironSpot:'Eski yaralar tetiklendiğinde savunma duvarı örmeyin; sert çıkış yerine "bu söz bana eski bir yerden dokundu" diyebilmek bağı kurtarır.|When an old bruise gets hit, skip sharp defence; saying "that touched an old tender spot" disarms tension fast.',
 lowFire:'Rutin ağırlaşınca çekim sessizce söner; takvime ayda en az bir spontane buluşma, kısa kaçamak ya da yeni ortak deneyim ekleyin.|Quiet routines dim spark fast; put at least one spontaneous outing, getaway or fresh shared activity on your monthly calendar.',
 lowEarth:'Güzel hayaller pratik düzen olmadan yorar; ortak bütçe, ev işleri ve takvimi sade bir haftalık plana bağlamak huzurunuzu katlar.|Big dreams fray without practical footing; a simple weekly plan for bills, chores and schedules multiplies peace.',
 lowAir:'Duygular birikip patlamadan önce ayda bir sakin masa sohbeti yapın; neyin iyi gittiğini, neyin zorladığını kavgasız konuşun.|Hold one calm monthly check-in before feelings pile up; review what works and what pinches without blame.',
 lowWater:'İcraat ve mantığın yanında şefkati sözle de gösterin; kırılgan anlarda çözüm üretmeden önce sarılıp dinlemek yakınlığı büyütür.|Show tenderness openly alongside practical action; hug and listen before jumping straight into problem-solving.',
 steadyDefault:'İlişkinizin doğal uyumu güçlü olsa da emek ister; birbirinizi garanti görmeden küçük özen ve ortak hedefleri canlı tutun.|Even natural harmony needs real care; avoid taking each other for granted and keep small courtesies and shared goals alive.'
};

// Synthesize the complete plain-language consultation from all computed synastry structures!
export function buildCoupleSynthesis({a,b,cross,pillars,coreAxes,seventhAndReceptions,juno,elements,composite,overlays,transits,eclipses,hasTimeA,hasTimeB,nameA,nameB,sunRelLabel,signSummary,c}){
 const {t,en,name,zodiac,kinds}=c;
 const isSoft=([p,q,ang])=>{
  const hi=Math.max(p,q);
  return ang===60||ang===120||hi===10||(ang===0&&![4,6,7,8,9,12,13].includes(hi))||(ang===0&&hi===5);
 };
 const isHard=([p,q,ang])=>ang===90||ang===180||(ang===0&&[6,7,8,9,12,13].includes(Math.max(p,q)));
 const hasPair=(p,q,mode='any')=>cross.some(([x,y,ang])=>((x===p&&y===q)||(x===q&&y===p))&&(mode==='any'||(mode==='soft'?isSoft([x,y,ang]):isHard([x,y,ang]))));
 const hasAnyHard=(setP,setQ)=>cross.some(([x,y,ang])=>isHard([x,y,ang])&&((setP.includes(x)&&setQ.includes(y))||(setP.includes(y)&&setQ.includes(x))));

 // --- 1. SHARP OVERALL VERDICT ("Bu ilişki nasıl bir ilişki?") ---
 const overall=Math.round(pillars.reduce((s,p)=>s+p.score,0)/pillars.length);
 const topP=[...pillars].sort((u,v)=>v.score-u.score)[0];
 const lowP=[...pillars].sort((u,v)=>u.score-v.score)[0];
 const compStage=composite.sunHouse
  ?t(`Ortak haritanızda ana sahne ${composite.sunSign} (${composite.sunHouse}. ev) üzerinden çalışır.`,`Your shared chart puts its main stage in ${composite.sunSign} (house ${composite.sunHouse}).`)
  :t(`İlişkinizin ortak kimliği ${composite.sunSign} burcunun doğasını taşır.`,`Your shared couple identity carries a ${composite.sunSign} signature.`);
 const verdictLead=overall>=78
  ?t(
   `${nameA} ile ${nameB} arasında doğal akan, birbirini yormadan besleyen güçlü bir uyum var. En parlak tarafınız ${topP.label.toLocaleLowerCase('tr')}, en fazla özen isteyen alan ise ${lowP.label.toLocaleLowerCase('tr')}. `,
   `${nameA} and ${nameB} share an easy, naturally reinforcing bond. Your brightest strength is ${topP.label.toLowerCase()}, while ${lowP.label.toLowerCase()} asks for the most care. `
  )
  :overall>=64
  ?t(
   `${nameA} ile ${nameB} arasında hem canlı çekim hem de birbirini büyüten belirgin farklar var. Bu bağı taşıyan ana güç ${topP.label.toLocaleLowerCase('tr')}; asıl sınav ise ${lowP.label.toLocaleLowerCase('tr')} tarafında çıkıyor. `,
   `${nameA} and ${nameB} blend real pull with distinct differences that keep both sides growing. ${topP.label} anchors the bond, while ${lowP.label.toLowerCase()} is where your main work sits. `
  )
  :t(
   `${nameA} ile ${nameB} arasında kayıtsız kalınmayan keskin bir çekim ama iki ayrı ritim çalışıyor. Kolay akan bir masal yerine açık iletişimle kurulan olgun bir ortaklık gerektiriyor; en sağlam dayanağınız ${topP.label.toLocaleLowerCase('tr')}. `,
   `${nameA} and ${nameB} feel undeniable magnetism paired with two contrasting tempos. This bond rewards candid effort rather than autopilot, anchored best by ${topP.label.toLowerCase()}. `
  );
 const verdict=verdictLead+compStage+' '+signSummary.split(/(?<=[.?!])\s+/).slice(0,2).join(' ');

 // --- 2. STRENGTHS ("Sizi bir arada tutan 3-4 somut güç") — ZERO REPETITION ---
 const strengths=[];
 const addStr=(s)=>{if(s&&strengths.length<4)strengths.push(s)};
 if(hasPair(3,4,'soft')||hasPair(3,3,'soft')){
  addStr(t('Romantik beğeni ve fiziksel kimya kendiliğinden akıyor; yan yana kaldıkça aradaki kıvılcım kolay sönmüyor.','Romantic fondness and physical chemistry flow naturally; attraction stays bright without forced effort.'));
 }else if(hasPair(3,5,'soft')||hasPair(0,3,'soft')){
  addStr(t('Birbirinizin yanında ortam yumuşuyor; ortak keyif, neşe ve karşılıklı takdir aranızdaki sıcaklığı hep diri tutuyor.','You soften each other’s mood fast; shared pleasure, warmth and open admiration keep affection vivid.'));
 }
 if(hasPair(0,1,'soft')||hasPair(1,1,'soft')||hasPair(1,3,'soft')||sign(a.x[1])%4===sign(b.x[1])%4){
  addStr(t('Duygusal ritminiz ve ev içi huzur anlayışınız birbirine çok yakın; aynı çatı altında birbirinizi yormadan rahat edersiniz.','Your emotional rhythms and home needs align smoothly; relaxing under one roof comes naturally.'));
 }
 if(hasPair(0,6,'soft')||hasPair(1,6,'soft')||hasPair(3,6,'soft')||juno?.hits?.some(h=>h.soft)){
  addStr(t('Bu bağ geçici bir heves değil; sadakat, verilen sözü tutma ve zor günde sırt sırta durma gücü ilişkinize kalıcı bir omurga veriyor.','This bond goes beyond passing thrills; loyalty, kept promises and standing firm in rough seasons give you lasting backbone.'));
 }
 if(hasPair(2,2,'soft')||hasPair(0,2,'soft')||hasPair(1,2,'soft')||hasPair(2,3,'soft')){
  addStr(t('Sohbetiniz kolay kolay tıkanmıyor; sorunları kavgaya büyütmeden konuşarak sadeleştirme beceriniz büyük avantaj.','Conversation flows easily between you; talking problems down before they escalate is a real superpower.'));
 }
 if(seventhAndReceptions?.receptions?.length){
  addStr(t('Haritalarınız arasında nadir görülen Karşılıklı Ağırlama var; farklı davransanız bile birbirinizin iyi niyetini hızla okuyup destek olursunuz.','Rare Mutual Reception links your charts, helping you grasp each other’s intent and back each other instinctively.'));
 }
 if(hasPair(0,10,'any')||hasPair(1,10,'any')||hasPair(3,10,'any')||cross.some(([p,q])=>p===15||q===15)){
  addStr(t('Karşılaşmanız sıradan değil; yan yana geldiğinizde ikinizin de hayat yönü açılıyor ve birbirinizi cesaretle büyütüyorsunuz.','Your meeting carries real turning-point weight; together you unlock bolder direction and mutual growth.'));
 }
 if(strengths.length<3){
  addStr(t(`İki haritada baskın olan ${elements.dominantLabel} vurgusu size doğal bir ortak tempo ve canlılık veriyor.`,`Dominant ${elements.dominantLabel} energy across your two charts gives you an unmistakable shared tempo.`));
 }

 // --- 3. SENSITIVE SPOTS & FIGHT TRIGGERS ("Hassas noktalarınız ve nerede tıkanırsınız?") ---
 const watchouts=[];
 const ruleKeys=[];
 const addWarn=(txt,rk)=>{if(txt&&watchouts.length<4)watchouts.push(txt);if(rk&&!ruleKeys.includes(rk))ruleKeys.push(rk)};

 if(hasPair(4,6,'hard')||hasPair(0,6,'hard')||hasPair(1,6,'hard')||hasPair(3,6,'hard')){
  addWarn(t('Eleştiri, mesafe ya da birinin gaza basarken diğerinin frene basması en belirgin sürtüşme noktanız. Görev duygusu sıcaklığın önüne geçince aranız çabuk soğuyor.','Criticism, cool distance or one pushing forward while the other brakes is your sharpest pinch point. When duty crowds out warmth, affection chills fast.'),'saturnHard');
 }
 if(hasAnyHard([4],[0,1,4,16])){
  addWarn(t('Tepkileriniz yükseldiğinde sabırsızlık ve gurur devreye giriyor; küçük bir anlaşmazlık dakikalar içinde sert bir inatlaşmaya büyür.','When tempers flare, impatience and pride lock in fast; a minor disagreement escalates into a stubborn standoff within minutes.'),'marsClash');
 }
 if(hasAnyHard([9,13],[0,1,3,4])){
  addWarn(t('Çekim derin ama kıskançlık, sahiplenme ve sessiz kontrol dürtüsü hassas damarınız. Susarak sınamak ya da eski kırgınlığı saklamak güveni hızla aşındırır.','Desire runs deep, yet jealousy, possessiveness and silent testing are tender triggers. Withholding words to test loyalty erodes safety fast.'),'plutoPull');
 }
 if(hasPair(1,1,'hard')||hasPair(0,1,'hard')||sign(a.x[1])%4!==sign(b.x[1])%4&&(sign(a.x[1])%4+sign(b.x[1])%4)%2!==0){
  addWarn(t('Duygusal rahatlama ritminiz farklı çalışıyor: biriniz hemen konuşup açılmak isterken diğeriniz içine çekilip yalnız sindiriyor; bu fark ilgisizlik sanıldığında kırgınlık büyüyor.','Your emotional recharge clocks differ: one heals through immediate talk while the other retreats quietly. Misreading that pace as coldness breeds avoidable hurt.'),'moonGap');
 }
 if(hasAnyHard([7],[0,1,3,4])){
  addWarn(t('Yakınlık ile özgürlük alanı arasında ani gelgitler yaşanıyor; biriniz net plan isterken diğeriniz kısıtlandığını hissedip birden mesafe koyar.','Sudden swings between closeness and independence test stability; just as one asks for firm plans, the other feels boxed in and pulls back.'),'uranusSpace');
 }
 if(hasAnyHard([8],[0,1,3,4])){
  addWarn(t('Birbirinizi gerçek hâlinizden çok kafanızdaki beklentiye göre okuduğunuzda hayal kırıklığı doğuyor; konuşulmadan geçiştirilen maddi ve duygusal detaylar sis yaratıyor.','Projecting ideals instead of facing real facts invites letdowns; glossing over practical or financial details lets confusion pile up.'),'neptuneFog');
 }
 if(hasAnyHard([2],[0,1,2,4])){
  addWarn(t('Sohbetiniz canlı ama fikir ayrılıkları çabuk kişisel algılanıyor; biri bütüne bakarken diğeri cümle ayrıntısına takılıp savunmaya geçiyor.','Conversation stays sharp, yet differences turn personal quickly; one sees the big picture while the other dissects phrasing and turns defensive.'),'mercClash');
 }
 if(hasAnyHard([12],[0,1,3,4])){
  addWarn(t('Birbirinizin en eski özgüven ve değer görme hassasiyetine kolay dokunuyorsunuz; sıradan bir cümle bile beklenenden derin yankılanır.','You easily touch each other’s oldest sensitivities around worth and pride, making casual remarks sting far deeper than intended.'),'chironSpot');
 }
 // Add missing-element blind spot if room remains
 const lowElIdx=elements.elems.reduce((m,el,i,arr)=>el.count<arr[m].count?i:m,0);
 const lowElKey=['lowFire','lowEarth','lowAir','lowWater'][lowElIdx];
 if(elements.elems[lowElIdx].count<=3){
  if(watchouts.length<4){
   const missLine=[
    t('İki haritada da ateş vurgusu düşük; bilinçli heyecan ve sürpriz eklenmezse ilişki fazla alışkanlığa teslim olur.','Fire runs low across both charts; without deliberate novelty and surprises, daily routine can grow overly flat.'),
    t('İki haritada da toprak vurgusu düşük; büyük planları düzenli bütçe ve günlük takvime bağlamak özel çaba ister.','Earth runs low across both charts; anchoring big dreams into steady budgets and routines needs conscious effort.'),
    t('İki haritada da hava vurgusu düşük; duygular yükseldiğinde durup sakince konuşmak yerine içine atma riski artar.','Air runs low across both charts; pausing to talk calmly during emotional storms takes extra care.'),
    t('İki haritada da su vurgusu düşük; sevgiyi mantık ve icraatla gösterip açık şefkat cümlelerini ihmal etme eğilimi olur.','Water runs low across both charts; you show care through action while keeping tender feelings tucked away.')
   ][lowElIdx];
   addWarn(missLine,lowElKey);
  }else if(!ruleKeys.includes(lowElKey)){
   ruleKeys.push(lowElKey);
  }
 }
 if(!watchouts.length){
  addWarn(t('Haritalarınız arasında sert bir çatışma ekseni yok; asıl risk rehavete kapılıp küçük beklentileri konuşmadan ertelemek.','No harsh friction axis sits between your charts; the main risk is coasting on autopilot and postponing small honest talks.'),'steadyDefault');
 }

 // --- 4. FOUR CRYSTAL-CLEAR SYNTHESIZED REAL-LIFE PILLARS (Merges Axes + Overlays + Juno + 7th Rulers + Composite!) ---
 const h58Note=(()=>{
  const hits=[];
  if(hasTimeA){for(const p of [3,4]){const h=houseAt(b.x[p],a.c)+1;if(h===5||h===8)hits.push(t(`${nameB} ${name[p]} → ${nameA} ${h}. evi`,`${nameB} ${name[p]} → ${nameA} H${h}`))}}
  if(hasTimeB){for(const p of [3,4]){const h=houseAt(a.x[p],b.c)+1;if(h===5||h===8)hits.push(t(`${nameA} ${name[p]} → ${nameB} ${h}. evi`,`${nameA} ${name[p]} → ${nameB} H${h}`))}}
  return hits.length?t(` Tutku evlerine düşen yerleşim (${hits[0]}) aradaki tensel çekimi doğrudan yükseltiyor.`,` Direct placement in a passion house (${hits[0]}) noticeably intensifies physical attraction.`):'';
 })();
 const rxChem=(a.v?.[3]<0||b.v?.[3]<0)?t(' Doğumda Venüs retrosu sevgi ve güvenin aceleyle değil zamana yayılarak derinleştiğini gösterir.',' Natal Venus retrograde means affection and deep trust unfold steadily rather than overnight.')
  :(a.v?.[4]<0||b.v?.[4]<0)?t(' Doğumda Mars retrosu tutkunun ani patlamadan çok sabırlı ve derin bir ritimle açıldığını gösterir.',' Natal Mars retrograde means desire opens with patient depth rather than quick flashes.'):'';

 const passionText=t(
  `Venüs–Mars ve ortak çekim haritanız (${composite.venusSign} Venüs · ${composite.marsSign} Mars) `,
  `Your chemistry and shared romance (${composite.venusSign} Venus · ${composite.marsSign} Mars) `
 )+(hasPair(3,4,'any')||hasPair(3,9,'any')
  ?t('güçlü ve kolay sönmeyen bir fiziksel çekim üretiyor; ilgisiz kalmak bu ikili için neredeyse imkânsız.','generates unmistakable physical magnetism that keeps attraction vivid over time.')
  :t('sert patlamalardan çok karşılıklı beğeni, estetik uyum ve sıcak yakınlıkla besleniyor.','grows warmly through shared taste, tenderness and steady mutual admiration.'))+h58Note+rxChem;

 const homeText=t(
  `Aynı evde yaşama ve duygu ikliminiz (${zodiac[sign(a.x[1])]} & ${zodiac[sign(b.x[1])]} Ay · Kompozit Ay ${composite.moonSign}) `,
  `Your home rhythm and emotional climate (${zodiac[sign(a.x[1])]} & ${zodiac[sign(b.x[1])]} Moons · Composite Moon ${composite.moonSign}) `
 )+(hasPair(1,1,'soft')||hasPair(0,1,'soft')||sign(a.x[1])%4===sign(b.x[1])%4
  ?t('birbirinizin hâlinden hızla anlayan, günün yorgunluğunu birlikte atan huzurlu bir ev düzeni kurmayı kolaylaştırıyor.','makes unwinding together and reading each other’s needs at home genuinely effortless.')
  :t('iki ayrı dinlenme ve ev alışkanlığı getiriyor; kimin ne zaman yalnız kalmaya, ne zaman sohbete ihtiyaç duyduğunu bilmek huzurun anahtarı.','brings two different domestic rhythms; respecting when each person needs quiet or closeness keeps home peaceful.'));

 const talkText=t(
  `İletişim ve karar mekanizmanız (${zodiac[sign(a.x[2])]} & ${zodiac[sign(b.x[2])]} Merkür) `,
  `Your communication and decision style (${zodiac[sign(a.x[2])]} & ${zodiac[sign(b.x[2])]} Mercuries) `
 )+(hasPair(2,2,'soft')||hasPair(0,2,'soft')||hasPair(1,2,'soft')
  ?t('zor meseleleri bile konuşarak sadeleştiren açık bir zihin dostluğu sunuyor.','gives you an open mental friendship that simplifies even complex decisions cleanly.')
  :t('olaylara farklı pencerelerden bakmanızı sağlıyor; tartışmada haklı çıkmak yerine birbirinin niyetini sormak düğümü anında çözüyor.','brings contrasting viewpoints; asking about intent instead of debating tone clears friction fast.'))
 +(a.v?.[2]<0||b.v?.[2]<0?t(' Doğumda Merkür retrosu bulunduğu için kritik kararları ve tarihleri kısa bir özetle teyit etmek yanlış anlamaları bitirir.',' With natal Mercury retrograde present, confirming key plans plainly prevents misreadings.'):'');

 const r7List=[];
 if(hasTimeA)r7List.push(name[owner(a.c[6])]);
 if(hasTimeB)r7List.push(name[owner(b.c[6])]);
 const r7Note=r7List.length
  ?t(` 7. ev yöneticiniz (${r7List.join(' ve ')}) `,` Your 7th-house ruler (${r7List.join(' and ')}) `)
   +(seventhAndReceptions?.seventh?.some(s=>s.text.includes('açısı kurar')||s.text.includes('forms a'))
    ?t('diğer haritayla doğrudan bağ kurarak ciddi ortaklık potansiyelini belirgin biçimde güçlendiriyor.','links directly across your charts, strengthening serious partnership potential clearly.')
    :t('ilişkide net beklenti ve adil paylaşım kurulduğunda uzun vadeli güveni sağlamlaştırıyor.','builds steady long-term security once expectations and fairness stay explicit.'))
  :'';
 const junoNote=juno
  ?t(
   ` Evlilik göstergesi Juno (${nameA} ${juno.aSign}, ${nameB} ${juno.bSign}; ortak Juno ${juno.compSign}) `,
   ` Marriage indicator Juno (${nameA} ${juno.aSign}, ${nameB} ${juno.bSign}; composite ${juno.compSign}) `
  )+(juno.hits.some(h=>h.soft)
   ?t('uzun vadeli eş beklentilerinizin birbirini doğrudan desteklediğini gösteriyor.','confirms that your long-term spouse expectations reinforce each other cleanly.')
   :t('evlilikte rollerin ve özgürlük sınırlarının baştan dürüstçe konuşulmasını istiyor.','asks for honest early agreements around marriage roles and personal boundaries.'))
  :'';
 const marriageText=(hasPair(0,6,'soft')||hasPair(1,6,'soft')||hasPair(3,6,'soft')
  ?t('Uzun vadeli sadakat ve söz tutma temeliniz güçlü; zor dönemlerde hemen vazgeçmek yerine birlikte onarma refleksiniz öne çıkıyor.','Your long-term loyalty foundation stands firm; in rough seasons you repair side by side rather than walking out.')
  :t('Bu bağ zorunluluktan değil bilinçli seçim ve ortak hedeflerle uzun ömürlü olur; geleceği aynı takvime bağlamak bağı sağlamlaştırır.','This bond lasts through conscious choice and shared milestones rather than inertia; aligning long-range plans cements it.'))+r7Note+junoNote;

 const fourPillars=[
  {id:'passion',title:t('Aşk ve Ten Çekimi','Romance & Chemistry'),badge:coreAxes[1]?.badge||'',tone:coreAxes[1]?.tone||'tr-good',text:passionText},
  {id:'home',title:t('Aynı Evde & Duygusal Ritim','Home & Emotional Rhythm'),badge:coreAxes[0]?.badge||'',tone:coreAxes[0]?.tone||'tr-good',text:homeText},
  {id:'talk',title:t('İletişim ve Kavga Dili','Talk & Conflict Style'),badge:coreAxes[2]?.badge||'',tone:coreAxes[2]?.tone||'tr-good',text:talkText},
  {id:'marriage',title:t('Evlilik, Sadakat ve Uzun Vade','Marriage, Loyalty & Longevity'),badge:coreAxes[3]?.badge||'',tone:coreAxes[3]?.tone||'tr-good',text:marriageText}
 ];

 // --- 5. FOUR CONCRETE ACTION RULES ("Bu ilişkiyi yürütmek için yapmanız gerekenler") ---
 if(ruleKeys.length<4){
  for(const fallback of [lowElKey,'steadyDefault','lowAir','lowEarth']){
   if(!ruleKeys.includes(fallback))ruleKeys.push(fallback);
   if(ruleKeys.length===4)break;
  }
 }
 const actions=ruleKeys.slice(0,4).map(k=>say(coupleActionRules[k],en));
 // Add composite North Node shared-future compass as the 4th tailored action when available!
 if(composite.nodeText&&actions.length>=4){
  actions[3]=composite.nodeText.split(/(?<=[.?!])\s+/)[0];
 }

 // --- 6. UNIFIED, ZERO-DUPLICATE 24-MONTH CHRONOLOGICAL CALENDAR ---
 const unifiedTimeline=[];
 const seenT=new Set();
 const pushCal=(item)=>{
  const k=item.dedupKey;
  if(seenT.has(k))return;
  seenT.add(k);
  unifiedTimeline.push(item);
 };
 for(const w of (transits?.commitmentWindows||[])){
  pushCal({
   t:w.t,when:w.when,isNow:w.isNow,
   badge:w.commitBadge,cls:w.cls,
   title:w.title,sub:w.sub,text:w.text,
   dedupKey:`tr-${w.p}-${w.who}-${w.k}-${w.ang}-${w.when}`,
   hot:true
  });
 }
 for(const e of (eclipses||[])){
  pushCal({
   t:e.t||0,when:e.when,isNow:false,
   badge:e.badge,cls:e.kind==='solar'?'tr-ur':'tr-plu',
   title:`${e.badge} (${e.signName}) · ${e.target}`,
   sub:t('Dönüm noktası tutulması','Turning-point eclipse'),
   text:e.text,
   dedupKey:`ecl-${e.kind}-${e.when}`,
   hot:true
  });
 }
 for(const h of (transits?.timeline||[])){
  pushCal({
   t:h.t,when:h.when,isNow:h.isNow,
   badge:h.tag,cls:h.cls,
   title:h.title,sub:h.sub,text:h.text,
   dedupKey:`tr-${h.p}-${h.who}-${h.k}-${h.ang}-${h.when}`,
   hot:h.who==='comp'
  });
 }
 unifiedTimeline.sort((u,v)=>(u.t||9e15)-(v.t||9e15));

 // Top 1 headline timing teaser for Overview tab
 const nextSpot=unifiedTimeline.find(x=>x.hot)||transits?.live?.[0]||unifiedTimeline[0]||null;

 return {
  verdict,
  strengths,
  watchouts,
  fourPillars,
  actions,
  unifiedTimeline:unifiedTimeline.slice(0,8),
  nextSpot
 };
}

export const allCoupleSynthesisTexts=()=>Object.values(coupleActionRules);
