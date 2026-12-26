// Measurement-free filterable Signs, Rising & Compatibility Guide (#guideView).
// Lets anyone explore 12 signs × 12 rising signs × Women/Men/General + all 78 Sun-sign pairs instantly.
import {en,T} from './language.js';
import {terms} from './evidence.js';
import {figures,zodiacLook} from './card.js';
import {openCustomCard} from './share.js';
import {pairCompatibility} from './synastry.js';
import {loveGeneral,loveMen,loveWomen,risingMask,signCharacter,sunInRising,workMoney} from './catalog-data.js';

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

// Best natural matches for a sign: same element (2), opposite magnet (1), complementary sextiles (2).
const topMatches=s=>[(s+4)%12,(s+8)%12,(s+6)%12,(s+2)%12,(s+10)%12];

export function setupCatalog(host,onBackToForm){
 const state={tab:'sign',sun:1,rising:2,lens:'woman',topic:'all',aSun:8,aRising:-1,aLens:'man',bSun:2,bRising:-1,bLens:'woman'};

 const loveBy=(s,lens)=>say((lens==='woman'?loveWomen:lens==='man'?loveMen:loveGeneral)[s],en);
 const lensTag=lens=>lens==='woman'?T('Kadın','Woman'):lens==='man'?T('Erkek','Man'):T('Genel','General');

 function render(){
  const c=terms(en),{zodiac,t}=c;
  const opts=(sel,allowNone)=>
   (allowNone?`<option value="-1"${sel===-1?' selected':''}>${t('Yükselen seçme (isteğe bağlı)','No rising sign (optional)')}</option>`:'')+
   zodiac.map((z,i)=>`<option value="${i}"${sel===i?' selected':''}>${z}</option>`).join('');

  const head=`<div class="catHead">
   <button type="button" class="catBack" id="catBack">← ${t('Doğum haritasına dön','Back to birth chart')}</button>
   <h1>${t('Burç, Yükselen ve Uyum Rehberi','Signs, Rising & Compatibility Guide')}</h1>
   <p>${t('Doğum saati ya da hesaplama gerekmeden bütün burç ve yükselen kombinasyonlarını, kadın–erkek ilişkide davranış tarzlarını, kariyer eğilimlerini ve burçlar arası uyumu filtreleyerek incele.','Explore every Sun and Rising sign combination, love and relationship styles, career tendencies and sign-by-sign compatibility—no birth chart calculation needed.')}</p>
   <div class="catTabs" role="tablist">
    <button type="button" role="tab" data-tab="sign" aria-selected="${state.tab==='sign'}">${t('Burç & Yükselen Rehberi','Signs & Rising Guide')}</button>
    <button type="button" role="tab" data-tab="match" aria-selected="${state.tab==='match'}">${t('Burçlar Arası Uyum','Sign Compatibility')}</button>
   </div>
  </div>`;

  let body='';
  if(state.tab==='sign'){
   const s=state.sun,r=state.rising,hasR=r>=0;
   const title=hasR
    ?`${zodiac[s]} ${t('Burcu','Sun')} · ${zodiac[r]} ${t('Yükselen','Rising')}${state.lens==='general'?'':' ('+lensTag(state.lens)+')'}`
    :`${zodiac[s]} ${t('Burcu','Sign')}${state.lens==='general'?'':' ('+lensTag(state.lens)+')'}`;
   const meta=`${say(elemNames[s%4],en)} · ${say(modNames[s%3],en)}`+(hasR?` · ${t('Karşıt eş burcu:','Opposite marriage sign:')} ${zodiac[(r+6)%12]}`:` · ${t('Karşıt burç:','Opposite sign:')} ${zodiac[(s+6)%12]}`);
   const charText=say(signCharacter[s],en);
   const comboText=hasR?say(sunInRising[(s-r+12)%12],en):'';
   const loveText=loveBy(s,state.lens);
   const workText=say(workMoney[s],en);
   const risingText=hasR?say(risingMask[r],en):say(risingMask[s],en);
   const show=k=>state.topic==='all'||state.topic===k;
   const chips=zodiac.map((z,i)=>`<button type="button" data-sun="${i}" aria-pressed="${s===i}">${z}</button>`).join('');
   const topics=[
    ['all',t('Tümü','All')],
    ['character',t('Karakter','Character')],
    ['love',t('Aşk ve evlilik','Love & marriage')],
    ['work',t('İş ve meslek','Work & career')],
    ['rising',t('Yükselen ve eş','Rising & partner')]
   ].map(([k,lbl])=>`<button type="button" data-topic="${k}" aria-pressed="${state.topic===k}">${lbl}</button>`).join('');
   const lensButtons=[
    ['general',t('Genel','General')],
    ['woman',t('Kadın','Women')],
    ['man',t('Erkek','Men')]
   ].map(([k,lbl])=>`<button type="button" data-lens="${k}" aria-pressed="${state.lens===k}">${lbl}</button>`).join('');
   const matches=topMatches(s).map(m=>`<button type="button" data-pair="${m}">${zodiac[s]} – ${zodiac[m]} →</button>`).join('');

   body=`<div class="catFilters">
    <div class="catRow"><span>${t('Burç seç','Choose sign')}</span><div class="askChips">${chips}</div></div>
    <div class="catGrid">
     <label>${t('Yükselen burç (144 kombinasyon)','Rising sign (144 combinations)')}<select id="catRising">${opts(r,true)}</select></label>
     <div class="catRow"><span>${t('Bakış açısı','Perspective')}</span><div class="askChips">${lensButtons}</div></div>
    </div>
    <div class="catRow"><span>${t('Konu filtresi','Topic filter')}</span><div class="askChips">${topics}</div></div>
   </div>
   <article class="catArticle">
    <div class="catBanner">
     ${miniStar(s)}
     <div><small>${meta}</small><h2>${title}</h2></div>
     <button type="button" id="catShare" class="shareCities">${t('Kartını paylaş','Share card')}</button>
    </div>
    ${show('character')?`<section class="portrait"><h3>${t('Karakter ve temel duruş','Character and core nature')}</h3><p>${charText}</p>${comboText?`<h4>${t(`${zodiac[s]} burcu + ${zodiac[r]} yükselen birleşimi`,`${zodiac[s]} Sun + ${zodiac[r]} Rising blend`)}</h4><p>${comboText}</p>`:''}</section>`:''}
    ${show('love')?`<section class="portrait"><h3>${t('Aşk, ilişki ve evlilikte nasıl davranır?','In love, relationships and marriage')}</h3><small>${zodiac[s]} · ${lensTag(state.lens)}</small><p>${loveText}</p></section>`:''}
    ${show('work')?`<section class="portrait"><h3>${t('İş, meslek ve para yaklaşımı','Work, career and money')}</h3><p>${workText}</p></section>`:''}
    ${show('rising')?`<section class="portrait"><h3>${hasR?t(`${zodiac[r]} yükselenin ilk izlenimi ve çekildiği eş`,`${zodiac[r]} Rising impression and partner magnet`):t(`${zodiac[s]} yükselen olsaydı nasıl görünürdü?`,`If ${zodiac[s]} were the Rising sign`)}</h3><p>${risingText}</p></section>`:''}
    <div class="catMatchBar">
     <h3>${t(`${zodiac[s]} burcunun en dikkat çeken uyumları`,`Standout matches for ${zodiac[s]}`)}</h3>
     <p>${t('Bir çifte dokun; aralarındaki uyumu, ilişkide nasıl davrandıklarını ve ortak paydada ne yaptıklarını anında gör.','Tap any pair to read their exact match, love styles and shared rhythm.')}</p>
     <div class="askChips">${matches}</div>
    </div>
   </article>`;
  }else{
   const aS=state.aSun,bS=state.bSun,aR=state.aRising,bR=state.bRising;
   const res=pairCompatibility(aS,bS,aR>=0?aR:null,bR>=0?bR:null,c);
   const aName=`${zodiac[aS]}${state.aLens==='general'?'':' ('+lensTag(state.aLens)+')'}`;
   const bName=`${zodiac[bS]}${state.bLens==='general'?'':' ('+lensTag(state.bLens)+')'}`;
   const lensOpts=sel=>`<option value="general"${sel==='general'?' selected':''}>${t('Genel','General')}</option><option value="woman"${sel==='woman'?' selected':''}>${t('Kadın','Woman')}</option><option value="man"${sel==='man'?' selected':''}>${t('Erkek','Man')}</option>`;

   body=`<div class="catFilters">
    <div class="catCompareGrid">
     <div class="catSide">
      <strong>${t('1. Kişi','Person 1')}</strong>
      <label>${t('Burç','Sun sign')}<select id="matchASun">${opts(aS,false)}</select></label>
      <label>${t('Yükselen','Rising')}<select id="matchARising">${opts(aR,true)}</select></label>
      <label>${t('Cinsiyet / Odak','Perspective')}<select id="matchALens">${lensOpts(state.aLens)}</select></label>
     </div>
     <div class="catSide">
      <strong>${t('2. Kişi','Person 2')}</strong>
      <label>${t('Burç','Sun sign')}<select id="matchBSun">${opts(bS,false)}</select></label>
      <label>${t('Yükselen','Rising')}<select id="matchBRising">${opts(bR,true)}</select></label>
      <label>${t('Cinsiyet / Odak','Perspective')}<select id="matchBLens">${lensOpts(state.bLens)}</select></label>
     </div>
    </div>
   </div>
   <article class="catArticle">
    <div class="catBanner">
     ${miniStar(aS)}
     <div><small>${res.relLabel}</small><h2>${aName} & ${bName}</h2></div>
     <button type="button" id="catShare" class="shareCities">${t('Uyum kartını paylaş','Share match card')}</button>
    </div>
    <section class="portrait"><h3>${res.title} · ${t('Nasıl anlaşırlar?','How do they get along?')}</h3><p>${res.signText}</p></section>
    ${res.risingText?`<section class="portrait"><h3>${t('Yükselen karşılaştırması','Rising-sign comparison')} · ${res.risingTitle}</h3><p>${res.risingText}</p></section>`:''}
    <section class="portrait"><h3>${t('Ortak paydada ne yaparsınız?','What do you build together?')}</h3><small>${t('Ortak burç enerjisi: ','Shared midpoint sign: ')+res.midName}</small><p>${res.sharedText}</p></section>
    <div class="catTwoCol">
     <section class="portrait"><h3>${aName} · ${t('İlişkide nasıl?','In a relationship')}</h3><p>${loveBy(aS,state.aLens)}</p></section>
     <section class="portrait"><h3>${bName} · ${t('İlişkide nasıl?','In a relationship')}</h3><p>${loveBy(bS,state.bLens)}</p></section>
    </div>
    <div class="catCta">
     <p>${t('Doğum tarihi ve saatini biliyorsan, Venüs–Ay–Mars ve çapraz açılarla gerçek kişisel sinastri çıkarabilirsin.','If you know birth dates and times, run full astronomical synastry with Venus, Moon, Mars and cross-aspects.')}</p>
     <button type="button" id="catGoFull" class="primary">${t('Doğum haritası çıkar →','Create full birth chart →')}</button>
    </div>
   </article>`;
  }

  host.innerHTML=head+body;
 }

 host.onclick=e=>{
  if(e.target.closest('#catBack,#catGoFull')){onBackToForm();return}
  const tab=e.target.closest('[data-tab]');
  if(tab){state.tab=tab.dataset.tab;render();return}
  const sun=e.target.closest('[data-sun]');
  if(sun){state.sun=+sun.dataset.sun;render();return}
  const topic=e.target.closest('[data-topic]');
  if(topic){state.topic=topic.dataset.topic;render();return}
  const lens=e.target.closest('[data-lens]');
  if(lens){state.lens=lens.dataset.lens;render();return}
  const pair=e.target.closest('[data-pair]');
  if(pair){state.aSun=state.sun;state.bSun=+pair.dataset.pair;state.aRising=state.rising;state.bRising=-1;state.tab='match';render();host.scrollIntoView({block:'start'});return}
  if(e.target.closest('#catShare')){
   const c=terms(en),{zodiac,t}=c;
   if(state.tab==='sign'){
    const s=state.sun,r=state.rising,look=zodiacLook(s);
    openCustomCard({
     kicker:t('Burç & Yükselen Rehberi','Signs & Rising Guide'),
     title:r>=0?`${zodiac[s]} · ${zodiac[r]} ${t('Yükselen','Rising')}`:zodiac[s],
     text:loveBy(s,state.lens),
     figure:look.figure,tone:look.tone,mood:'happy'
    });
   }else{
    const res=pairCompatibility(state.aSun,state.bSun,state.aRising>=0?state.aRising:null,state.bRising>=0?state.bRising:null,c);
    openCustomCard({
     kicker:t('Burçlar Arası Uyum','Sign Compatibility')+' · '+res.relLabel,
     title:res.title,
     text:res.signText,
     figure:'heart',tone:'love',mood:'love'
    });
   }
  }
 };

 host.onchange=e=>{
  const id=e.target.id,v=e.target.value;
  if(id==='catRising'){state.rising=+v;render()}
  else if(id==='matchASun'){state.aSun=+v;render()}
  else if(id==='matchBSun'){state.bSun=+v;render()}
  else if(id==='matchARising'){state.aRising=+v;render()}
  else if(id==='matchBRising'){state.bRising=+v;render()}
  else if(id==='matchALens'){state.aLens=v;render()}
  else if(id==='matchBLens'){state.bLens=v;render()}
 };

 return {render,openPair(a,b){state.aSun=a;state.bSun=b;state.tab='match';render()}};
}
