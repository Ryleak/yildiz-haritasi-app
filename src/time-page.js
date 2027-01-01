// The birth time page: dated life events narrow the hour. It lists choices and never claims certainty.
import {T,en} from './language.js';
import {terms} from './evidence.js';
import {pointReading} from './points.js';
import {rectifyEvents} from './rectify.js';
import {blank,cityField,clockFields,dateFields,dayOf,esc,nameField,read} from './person.js';
const say=v=>v.split('|')[+en];
const LEAST=3,MOST=12;
const ranges={all:[0,1439],night:[0,359],morning:[360,719],noon:[720,1079],evening:[1080,1439]};
export function setupTime(host,{bindCity,compute,back,open}){
 const first=['marriage','firstjob','move'];
 const fresh=()=>({who:blank(),range:'all',from:{hh:'',mm:''},to:{hh:'',mm:''},events:first.map(type=>({type,d:'',m:'',y:''})),result:null,problem:'',busy:false});
 let state=fresh();
 const $=id=>host.querySelector('#'+id);
 function results(){
  const c=terms(en),{zodiac}=c,{candidates,separation}=state.result,shown=new Set();
  return `<h2>${T('Sana en uygun saatler','Your best matching times')}</h2>
   <p>${separation==='clear'?T('İlk saat diğerlerinden belirgin biçimde önde.','The first time is clearly ahead of the others.'):T('İlk saatler birbirine yakın. Bir iki tarih daha eklemek sonucu netleştirir.','The first times are close together. One or two more dates make the result clearer.')}</p>
   <div class="hours">${candidates.map((r,i)=>{
    const text=shown.has(r.ascSign)?'':pointReading(16,r.ascSign,c).split(/(?<=[.!?])\s+/).slice(0,3).join(' ');shown.add(r.ascSign);
    return `<section class="hour${i?'':' best'}"><div><strong>${r.timeStr}</strong><span>${T(`${i+1}. aday`,`Match ${i+1}`)} · ${T('Yükselen','Rising')} ${zodiac[r.ascSign]}</span></div>${text?`<p>${text}</p>`:''}<button type="button" data-hour="${i}"${i?'':' class="primary"'}>${T('Haritamı bu saatle aç','Open my chart with this time')}</button></section>`;
   }).join('')}</div>
   <p class="quiet">${T('Yükselen anlatımlarını oku, sana uyan saati seç. Bu sonuç astrolojik bir tahmindir. Doğum belgende saat yazıyorsa her zaman onu kullan.','Read the rising-sign descriptions and choose the time that fits you. This result is an astrological estimate. If your birth certificate shows a time, always use that one.')}</p>`;
 }
 function render(){
  const windows=[['all',T('Hiç bilmiyorum','No idea')],['night',T('Gece 00–06','Night 00–06')],['morning',T('Sabah 06–12','Morning 06–12')],['noon',T('Öğleden sonra 12–18','Afternoon 12–18')],['evening',T('Akşam 18–24','Evening 18–24')],['own',T('Aralığı ben gireyim','Enter my own range')]];
  host.innerHTML=`<div class="catHead"><button type="button" class="catBack" id="timeBack">← ${T('Doğum haritasına dön','Back to birth chart')}</button>
   <h1>${T('Doğum saatini bul','Find your birth time')}</h1><p>${T('Hayatındaki en az üç önemli olayın tarihini gir. Uygulama doğduğun günün saatlerini bu olaylarla karşılaştırır ve en uygun üç saati gösterir.','Enter the dates of at least three important events. The app compares every stretch of your birth day with them and shows the three best matching times.')}</p></div>
   <form id="timeForm" class="calcForm" autocomplete="off">
   <fieldset><legend>${T('Doğum bilgilerin','Your birth details')}</legend>${nameField('tp',state.who,true)}<div class="when-field"><span>${T('Doğum tarihi','Birth date')}</span>${dateFields('tp',state.who)}</div>${cityField('tp',state.who)}</fieldset>
   <fieldset><legend>${T('Tahmini saat','Approximate time')}</legend><div class="choices">${windows.map(([k,l])=>`<button type="button" data-range="${k}" aria-pressed="${state.range===k}">${l}</button>`).join('')}</div>
   ${state.range==='own'?`<div class="when-field"><span>${T('En erken','Earliest')}</span>${clockFields('tf',state.from)}</div><div class="when-field"><span>${T('En geç','Latest')}</span>${clockFields('tt',state.to)}</div>`:''}</fieldset>
   <fieldset><legend>${T('Hayatındaki olaylar','Events in your life')}</legend><p class="quiet">${T('Ay ve yıl yeter, günü biliyorsan ekle. Beş ve üzeri olay daha net sonuç verir.','Month and year are enough; add the day if you know it. Five or more events give a clearer result.')}</p>
   ${state.events.map((ev,i)=>`<div class="event"><div class="eventHead"><select id="te${i}Type" aria-label="${T('Olay','Event')} ${i+1}">${rectifyEvents.map(o=>`<option value="${o.id}"${o.id===ev.type?' selected':''}>${say(o.label)}</option>`).join('')}</select>${LEAST<state.events.length?`<button type="button" class="round" data-drop="${i}" aria-label="${T('Olayı sil','Remove event')}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button>`:''}</div>${dateFields('te'+i,ev,false)}</div>`).join('')}
   ${state.events.length<MOST?`<button type="button" id="moreEvents">+ ${T('Olay ekle','Add an event')}</button>`:''}</fieldset>
   <div class="problem" role="alert">${esc(state.problem)}</div><button type="submit" class="primary"${state.busy?' disabled':''}>${state.busy?T('Saatler karşılaştırılıyor…','Comparing the times…'):T('Saatimi bul','Find my time')}</button></form>
   <div id="timeResult">${state.result?results():''}</div>`;
  bindCity($('tpCity'),$('tpCityList'),(site,row)=>{state.who.site=site;state.who.row=row});
  $('timeBack').onclick=back;$('timeForm').onsubmit=submit;
 }
 function keep(){
  if(!$('timeForm'))return;
  read(host,'tp',state.who);read(host,'tf',state.from);read(host,'tt',state.to);
  state.events.forEach((ev,i)=>{read(host,'te'+i,ev);ev.type=$('te'+i+'Type').value});
 }
 host.onclick=e=>{
  const range=e.target.closest('[data-range]'),drop=e.target.closest('[data-drop]'),more=e.target.closest('#moreEvents'),hour=e.target.closest('[data-hour]');
  if(hour){const r=state.result;open({...r.who,hh:r.candidates[+hour.dataset.hour].hh,mm:r.candidates[+hour.dataset.hour].mm});return}
  if(!range&&!drop&&!more)return;
  keep();
  if(range)state.range=range.dataset.range;
  if(drop)state.events.splice(+drop.dataset.drop,1);
  if(more){const used=state.events.map(ev=>ev.type);state.events.push({type:rectifyEvents.find(o=>!used.includes(o.id)).id,d:'',m:'',y:''})}
  render();
  if(range)host.querySelector(`[data-range="${state.range}"]`).focus({preventScroll:true});
  if(more)$('te'+(state.events.length-1)+'Type').focus();
 };
 async function submit(e){
  e.preventDefault();keep();state.problem='';
  try{
   const day=dayOf(state.who);
   if(!day)throw Error(T('Doğum tarihini kontrol et.','Check the birth date.'));
   if(!state.who.site)throw Error(T('Doğum yerini listeden seç.','Choose the birthplace from the list.'));
   const events=[],today=new Date().toISOString().slice(0,10);
   for(const ev of state.events){
    if(!ev.d&&!ev.m&&!ev.y)continue;
    const when=dayOf(ev,15);
    if(!when||when<=day||when>today&&ev.d)throw Error(T('Olay tarihleri doğumdan sonra ve bugünden önce olmalı. Ayı ve yılı kontrol et.','Event dates have to fall between birth and today. Check the month and year.'));
    events.push({type:ev.type,day:when,approxDay:!ev.d});
   }
   if(events.length<LEAST)throw Error(T('En az üç olayın ayını ve yılını gir.','Enter the month and year of at least three events.'));
   let [startMin,endMin]=ranges[state.range]||[+state.from.hh*60+ +state.from.mm,+state.to.hh*60+ +state.to.mm];
   if(state.range==='own'&&(!state.from.hh||!state.to.hh||endMin<=startMin))throw Error(T('En geç saat, en erken saatten sonra olmalı.','The latest time has to come after the earliest.'));
   state.busy=true;render();
   state.result={...await compute({day,site:state.who.site,startMin,endMin,events}),who:{...state.who}};
  }catch(err){state.problem=err.message;state.result=null}
  state.busy=false;render();
  (state.result?$('timeResult'):host.querySelector('.problem')).scrollIntoView({block:state.result?'start':'center'});
 }
 return {keep,render,own(v){if(!state.result)Object.assign(state.who,blank(),v,{hh:'',mm:''})},clear(){state=fresh()}};
}
