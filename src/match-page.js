// The compatibility page: two people, one reading. It stands apart from the report.
import {T,en} from './language.js';
import {terms} from './evidence.js';
import {synastry} from './synastry.js';
import {openCustomCard} from './share.js';
import {blank,cityField,clockFields,dateFields,dayOf,esc,nameField,read} from './person.js';
export function setupMatch(host,{bindCity,compute,back}){
 const state={a:blank(),b:blank(),result:null,problem:'',busy:false};
 const $=id=>host.querySelector('#'+id);
 function person(id,title,v,free){
  return `<fieldset><legend>${title}</legend>${nameField(id,v,!free)}
   <div class="when-field"><span>${T('Doğum tarihi','Birth date')}</span>${dateFields(id,v)}</div>
   <div class="when-field" id="${id}Time"${v.noTime?' hidden':''}><span>${T('Doğum saati','Birth time')}</span>${clockFields(id,v)}</div>
   ${free?`<label class="check"><input id="${id}None" type="checkbox"${v.noTime?' checked':''}> ${T('Doğum saati bilinmiyor','Birth time unknown')}</label>`:`<a class="sideLink" href="#saat" data-page="time">${T('Saatini bilmiyorsan buradan bul','Find the time here if you do not know it')} →</a>`}
   ${cityField(id,v)}</fieldset>`;
 }
 function reading(){
  const {a,b,chartA,chartB,hasTime}=state.result,c=terms(en),{t}=c,res=synastry(chartA,chartB,hasTime,c);
  const nameA=esc(a||T('Sen','You')),nameB=esc(b||T('Karşındaki kişi','Your partner')),cap=s=>s?s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1):'';
  const strip=(name,s)=>`${name}: ${t('Güneş','Sun')} ${s[0]} · ${t('Ay','Moon')} ${s[1]}${s[2]?` · ${t('Yükselen','Rising')} ${s[2]}`:''} · ${t('Venüs','Venus')} ${s[3]}`;
  const block=(title,small,text)=>`<section class="portrait"><h3>${title}</h3><small>${small}</small><p>${text}</p></section>`;
  const area=t(`Hayatında canlandırdığı alan: ${cap(res.overlayArea)}`,`Area of your life it lights up: ${cap(res.overlayArea)}`);
  return `<div class="syncTop"><button type="button" class="share" id="matchShare" aria-label="${T('Kartını paylaş','Share as a card')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7 8l5-5 5 5M5 13v7h14v-7"/></svg></button>
   <div class="syncBadge"><strong>${res.overall}%</strong><span>${t('Genel uyum','Overall harmony')}</span></div>
   <h3>${res.signTitle} · ${res.headline}</h3><p class="syncPairs">${strip(nameA,res.pairSigns.a)}<br>${strip(nameB,res.pairSigns.b)}</p><p>${res.summary}</p>
   <div class="syncBars">${res.pillars.map(p=>`<div class="syncBar"><span><b>${p.label}</b><em>${p.score}%</em></span><div class="syncMeter"><i data-pct="${p.score}"></i></div></div>`).join('')}</div></div>
   ${res.risingText?block(t('Yükselen karşılaştırması','Rising-sign comparison')+' · '+res.risingTitle,t('İlk izlenim, sosyal tempo ve günlük ritim','First impression, social pace and daily rhythm'),res.risingText):''}
   ${block(area,t(`${nameB} hayatına girince`,`When ${nameB} enters your life`),res.overlayText)}
   ${block(t(`${nameB} ilişkide`,`${nameB} in a relationship`),`${t('Venüs','Venus')} ${res.partnerSigns.venus} · ${t('Ay','Moon')} ${res.partnerSigns.moon} · ${t('Mars','Mars')} ${res.partnerSigns.mars}`,res.partnerProfile)}
   ${block(t('Ortak paydanız','Your shared ground'),t('Ortak burç enerjisi: ','Composite midpoint sign: ')+res.compSign,res.sharedText)}
   ${res.highlights.length?`<h3 class="band">${t('Haritalarınız arasındaki en güçlü bağlar','Strongest cross-chart connections')}</h3>${res.highlights.map(h=>block(h.title,h.cap,h.text)).join('')}`:''}`;
 }
 function render(){
  host.innerHTML=`<div class="catHead"><button type="button" class="catBack" id="matchBack">← ${T('Doğum haritasına dön','Back to birth chart')}</button>
   <h1>${T('Eş uyumu','Compatibility')}</h1><p>${T('İki kişinin doğum bilgilerini gir, ilişkinizi tek sayfada oku. Bilgiler bu tarayıcıda kalır.','Enter the birth details of two people and read the relationship on one page. The details stay in this browser.')}</p></div>
   <form id="matchForm" class="calcForm" autocomplete="off"><div class="pair">${person('ma',T('Sen','You'),state.a)}${person('mb',T('Karşındaki kişi','Your partner'),state.b,true)}</div>
   <div class="problem" role="alert">${esc(state.problem)}</div><button type="submit" class="primary"${state.busy?' disabled':''}>${state.busy?T('Hesaplanıyor…','Calculating…'):T('Uyumu hesapla','Calculate compatibility')}</button></form>
   <div id="matchResult">${state.result?reading():''}</div>`;
  for(const el of host.querySelectorAll('[data-pct]'))el.style.width=el.dataset.pct+'%';
  for(const [id,v] of [['ma',state.a],['mb',state.b]])bindCity($(id+'City'),$(id+'CityList'),(site,row)=>{v.site=site;v.row=row});
  $('matchBack').onclick=back;
  $('mbNone').onchange=e=>{$('mbTime').hidden=e.target.checked};
  $('matchForm').onsubmit=submit;
  const share=$('matchShare');
  if(share)share.onclick=()=>openCustomCard({title:$('matchResult').querySelector('h3').textContent,kicker:`${state.result.a||T('Sen','You')} & ${state.result.b||T('Karşındaki kişi','Your partner')} · ${$('matchResult').querySelector('.syncBadge strong').textContent}`,text:$('matchResult').querySelector('.syncTop>p:not(.syncPairs)').textContent,figure:'heart',tone:'love',mood:'love'});
 }
 const keep=()=>{if($('matchForm')){read(host,'ma',state.a);read(host,'mb',state.b)}};
 async function submit(e){
  e.preventDefault();keep();state.problem='';
  const people=[[state.a,T('Senin','Your')],[state.b,T('Karşındaki kişinin','Your partner’s')]];
  try{
   for(const [v,whose] of people){
    if(!dayOf(v))throw Error(whose+T(' doğum tarihini kontrol et.',' birth date needs checking.'));
    if(!v.noTime&&(!v.hh||!v.mm))throw Error(whose+T(' doğum saatini seç.',' birth time is missing.'));
    if(!v.site)throw Error(whose+T(' doğum yerini listeden seç.',' birthplace has to be chosen from the list.'));
   }
   state.busy=true;render();
   const [chartA,chartB]=await Promise.all(people.map(([v])=>compute({day:dayOf(v),time:v.noTime?'12:00':v.hh+':'+v.mm,site:v.site})));
   state.result={a:state.a.who,b:state.b.who,chartA,chartB,hasTime:!state.b.noTime};
  }catch(err){state.problem=err.message;state.result=null}
  state.busy=false;render();
  (state.result?$('matchResult'):host.querySelector('.problem')).scrollIntoView({block:state.result?'start':'center'});
 }
 return {keep,render,own(v){Object.assign(state.a,blank(),v)},clear(){state.a=blank();state.b=blank();state.result=null;state.problem=''}};
}
