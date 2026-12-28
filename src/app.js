import {en,T,base as route,swap,translate,about,library} from './language.js';
import {skyGuide,english} from './guide.js';
import {cityOf} from './evidence.js';
import {setupShare} from './share.js';
import {setupFinder,unfold} from './find.js';
import {setupCatalog} from './catalog.js';
import {localTimes,firstYear} from './engine.js';
import {day,time,fillClock} from './clock.js';
const $=id=>document.getElementById(id);
const json=async key=>{const response=await fetch('./'+key+'.json');if(!response.ok)throw Error(key);return response.json()};
const fold=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const alias={londra:'london',paris:'paris',viyana:'vienna',munih:'munich',munchen:'munich',wien:'vienna',lizbon:'lisbon',prag:'prague',tiflis:'tbilisi',kiev:'kyiv',kocaeli:'izmit',hatay:'antakya',sakarya:'adapazari',urfa:'sanliurfa',maras:'kahramanmaras',antep:'gaziantep',icel:'mersin',atina:'athens',barselona:'barcelona',varsova:'warsaw',warszawa:'warsaw',zurih:'zurich',roma:'rome',bruksel:'brussels',moskova:'moscow',newyork:'new york',selanik:'thessaloniki',kahire:'cairo',lefkosa:'nicosia',baku:'baku',singapur:'singapore'};
const countries=['tr','en'].map(l=>new Intl.DisplayNames([l],{type:'region'}));
const label=r=>[r[0],r[5]&&r[5]!==r[0]?r[5]:'',countries[+en].of(r[1])].filter(Boolean).join(' · ');
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// The exact birth record is unknown. The page states that the date and time are assumed.
const example={who:'Mustafa Kemal Atatürk',day:'1881-01-04',time:'11:33',city:'Thessaloníki',country:'GR'};
const localNames={Thessaloníki:'Selanik',London:'Londra',Athens:'Atina',Munich:'Münih',Vienna:'Viyana',Zurich:'Zürih',Warsaw:'Varşova',Barcelona:'Barselona',Singapore:'Singapur',Lisbon:'Lizbon','New York City':'New York','Frankfurt am Main':'Frankfurt',Rome:'Roma',Brussels:'Brüksel',Moscow:'Moskova',Tbilisi:'Tiflis',Baku:'Bakü',Nicosia:'Lefkoşa',Prague:'Prag'};
const rowSite=r=>{
 const names=[r[1]!=='US'&&Object.hasOwn(localNames,r[0])?localNames[r[0]]:r[0],Object.hasOwn(english,r[0])?english[r[0]]:r[0]].map(esc);
 return {city:names[+en],names,lat:r[2],lon:r[3],zone:r[4]};
};
let rows=[],presets,coast,job,rendered=false,lastHash='harita';
const fields={};
function addField(id,title,hint){
 const host=$(id+'Field');
 host.className='field';
 host.innerHTML=`<label for="${id}">${title}</label><input id="${id}" placeholder="${hint}" role="combobox" autocomplete="off" aria-expanded="false" aria-controls="${id}List" aria-autocomplete="list"><div class="list" role="listbox" id="${id}List" hidden></div>`;
 const input=$(id),list=$(id+'List');
 let active=0,results=[];
 const field=fields[id]={site:null,select(r){field.site=rowSite(r);field.row=r;input.value=label(r);close();showZone()}};
 function close(){list.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')}
 function highlight(){
  [...list.children].forEach((el,i)=>el.setAttribute('aria-selected',i===active));
  const el=list.children[active];
  if(el){input.setAttribute('aria-activedescendant',el.id);el.scrollIntoView({block:'nearest'})}
 }
 function show(){
  if(field.site&&input.value)return;
  const t=fold(input.value),q=Object.hasOwn(alias,t)?alias[t]:t;
  results=(q?rows.filter(r=>r.key.startsWith(q)||r.province.startsWith(q)).sort((a,b)=>(b.key===q)-(a.key===q)||(b[1]==='TR')-(a[1]==='TR')):rows.filter(r=>r[1]==='TR')).slice(0,12);
  list.replaceChildren();active=0;
  for(const [i,r] of results.entries()){
   const el=document.createElement('div');el.id=id+'Opt'+i;el.setAttribute('role','option');
   el.textContent=label(r);
   el.onmousedown=e=>e.preventDefault();el.onclick=()=>field.select(r);list.append(el);
  }
  if(!results.length)list.textContent=T('Yer bulunamadı. Şehrin yerel adını veya yakın bir merkezi dene.','No match. Try the local name or a nearby city.');
  list.hidden=false;input.setAttribute('aria-expanded','true');highlight();
 }
 input.oninput=()=>{field.site=null;showZone();show()};
 input.onfocus=()=>{show();if(matchMedia('(max-width:760px)').matches)setTimeout(()=>host.scrollIntoView({block:'start',behavior:'smooth'}),250)};input.onblur=()=>{setTimeout(close,150)};
 input.onkeydown=e=>{
  if(e.key==='Escape'){close();return}
  if(list.hidden||!results.length)return;
  if(e.key==='Enter'){e.preventDefault();field.select(results[active])}
  if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();active=(active+(e.key==='ArrowDown'?1:-1)+results.length)%results.length;highlight()}
 };
 field.read=()=>{
  if(!field.site&&input.value){
   const key=fold(input.value),found=rows.filter(r=>r.key===(alias[key]||key));
   if(found.length===1)field.select(found[0]);
   else{if(id!=='home')$('advanced').open=true;input.focus();throw Error(!found.length?T('Bu yer bulunamadı. Yakındaki daha büyük bir şehri yaz ve listeden seç.','This place was not found. Type a larger city nearby and choose it from the list.'):T('Aynı isimli yerleri ayırt etmek için şehir listesinden bir satır seç.','Choose a city from the list to disambiguate the location.'))}
  }
  return field.site;
 };
}
addField('home','Doğum yeri','Şehir veya ilçe ara');
addField('base','Yıllık haritaların şehri','Doğum yeriyle aynı');
addField('other','Karşılaştırmak istediğin şehir','İsteğe bağlı');
function custom(){return {city:T('Özel konum','Custom location'),names:['Özel konum','Custom location'],lat:Number($('lat').value),lon:Number($('lon').value),zone:$('zone').value}}
function showZone(){
 const site=$('manual').checked?custom():fields.home.site;
 $('foldRow').hidden=true;
 $('zoneInfo').textContent='';
 if(!site||!day.valid||!time.value)return;
 const times=localTimes(moment,day.value,time.value,site.zone);
 if(times.length>1){
  const selected=$('fold').value;
  $('fold').replaceChildren(new Option(T('Saat farkını seç','Choose offset'),''),...times.map(t=>new Option('UTC'+moment.tz(t,site.zone).format('Z'),String(t))));
  if(times.some(t=>String(t)===selected))$('fold').value=selected;
  $('foldRow').hidden=false;
 }
 $('zoneInfo').textContent=times.length?'UTC'+times.map(t=>moment.tz(t,site.zone).format('Z')).join(' / '):T('Bu saat, saat değişimi yüzünden o gün yaşanmadı.','The clocks skipped this time on that day.');
}
for(const el of [...day.fields,...time.fields,$('zone'),$('lat'),$('lon')])el.addEventListener('change',showZone);
$('manual').onchange=()=>{
 const on=$('manual').checked;$('coords').hidden=!on;$('homeField').hidden=on;
 $('lat').required=$('lon').required=on;
 $('lat').disabled=$('lon').disabled=!on;showZone();
};
// A required field inside a closed panel cannot show its own warning.
$('submit').addEventListener('click',()=>{if($('manual').checked)$('advanced').open=true});
function message(s){$('problem').textContent=s}
function busy(v){$('submit').disabled=v;$('submit').firstChild.textContent=v?T('Hesaplanıyor… ','Calculating… '):T('Haritamı oluştur ','Calculate chart ');$('demo').disabled=v}
function reset(){
 job?.terminate();job=null;latest=null;$('birthForm').reset();for(const field of Object.values(fields))field.site=null;
 $('manual').onchange();$('advanced').open=false;message('');busy(false);
 for(const l of document.querySelectorAll('.list')){l.replaceChildren();l.hidden=true}
 $('text').innerHTML=template;rendered=false;entry();$('who').focus();
}
const pageHashes={home:'',sign:'#burclar',match:'#uyum-hesapla',rectify:'#saat-bul'};
const hashToPage=h=>h==='#burclar'||h==='#rehber'?'sign':h==='#uyum-hesapla'?'match':h==='#saat-bul'?'rectify':'home';
let activePage='home';
function syncNav(page){
 activePage=page;
 for(const a of document.querySelectorAll('#topNav [data-page]')){
  if(a.dataset.page===page)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 }
}
function entry(pushHash=false){
 document.body.classList.remove('report');closeMenu();syncNav('home');
 $('entry').hidden=false;$('guideView').hidden=true;$('output').hidden=true;
 $('menu').hidden=$('find').hidden=true;$('here').textContent='';
 $('info').hidden=false;
 history[pushHash?'pushState':'replaceState'](null,'',route());
 window.scrollTo(0,0);
}
function openPage(page,pushHash=true){
 if(page==='home'){
  if(rendered&&latest){reveal();syncNav('home');history[pushHash?'pushState':'replaceState'](null,'',route());window.scrollTo(0,0)}
  else entry(pushHash);
  return;
 }
 document.body.classList.remove('report');closeMenu();syncNav(page);
 $('entry').hidden=true;$('output').hidden=true;$('guideView').hidden=false;
 $('menu').hidden=$('find').hidden=true;$('here').textContent='';
 $('info').hidden=false;
 catalog.openPage(page);
 history[pushHash?'pushState':'replaceState'](null,'',route()+pageHashes[page]);
 window.scrollTo(0,0);
}
// The drawer follows the finger and goes where the movement was heading. Its open and closed states live in the style sheet.
function setMenu(open){
 $('rail').style.transform=$('veil').style.opacity='';$('rail').classList.remove('held');
 $('rail').classList.toggle('open',open);$('veil').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open);
}
const closeMenu=()=>setMenu(false);
{
 const rail=$('rail');let from=null,trail=[];
 rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&rail.classList.contains('open')){from={x:e.clientX,y:e.clientY,on:false};trail=[]}});
 rail.addEventListener('pointermove',e=>{
  if(!from)return;
  const dx=e.clientX-from.x;
  if(!from.on){
   if(Math.abs(e.clientY-from.y)>10&&Math.abs(e.clientY-from.y)>Math.abs(dx)){from=null;return}
   if(Math.abs(dx)<10)return;
   from.on=true;from.x=e.clientX;rail.setPointerCapture(e.pointerId);rail.classList.add('held');return;
  }
  const w=rail.offsetWidth,x=dx>0?dx*w*.55/(w+.55*dx)*.4:dx;
  rail.style.transform=`translateX(${x}px)`;$('veil').style.opacity=Math.max(0,1+Math.min(0,x)/w);
  trail=[...trail.slice(-4),[e.timeStamp,e.clientX]];
 });
 const release=e=>{
  if(!from?.on){from=null;return}
  const [t0,x0]=trail[0]||[0,0],[t1,x1]=trail.at(-1)||[1,0],speed=t1>t0&&e.timeStamp-t1<80?(x1-x0)/(t1-t0):0,end=e.clientX-from.x+speed*99;
  from=null;setMenu(e.type==='pointercancel'||end>-rail.offsetWidth/2);
 };
 rail.addEventListener('pointerup',release);rail.addEventListener('pointercancel',release);
}
$('veil').onclick=closeMenu;
$('menu').onclick=()=>setMenu(!$('rail').classList.contains('open'));
$('rail').onclick=e=>{if(e.target.closest('a'))closeMenu()};
$('reset').onclick=reset;$('edit').onclick=()=>{history.pushState(null,'',route());entry()};
document.querySelector('.brand').onclick=e=>{e.preventDefault();if(activePage!=='home')openPage('home',true);else if(rendered)entry(true);else window.scrollTo(0,0)};
$('up').onclick=()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});$('chartTitle').focus({preventScroll:true})};
// A link may point into a closed list. It opens before the browser goes there.
$('text').addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),el=a&&document.getElementById(a.hash.slice(1));if(el)unfold(el)});
$('info').onclick=()=>$('help').showModal();
$('theme').onclick=()=>{const dark=document.documentElement.classList.toggle('dark');$('theme').setAttribute('aria-pressed',dark);themeLabel()};
const themeLabel=()=>$('theme').setAttribute('aria-label',document.documentElement.classList.contains('dark')?T('Açık tema','Light theme'):T('Koyu tema','Dark theme'));
document.onkeydown=e=>{if(e.key==='Escape')closeMenu()};
let latest=null,sample=null;
const template=$('text').innerHTML;
setupShare(()=>latest);setupFinder();
const catalog=setupCatalog($('guideView'),()=>openPage('home',true),{
 relationship:()=>latest?.fill?.state().relationship,
 setRelationship:mode=>latest?.fill?.selectMode(mode),
 bindCity,computeSynastry,computeRectify,defaultSite:()=>fallbackSite(),
 onNavigate(page){syncNav(page);history.pushState(null,'',route()+pageHashes[page])},
 applyBirthTime({who,dayStr,timeStr,site}){
  reset();
  if(who)$('who').value=who;
  day.value=dayStr;time.value=timeStr;
  if(site){
   const found=rows.find(r=>r[0]===site.names?.[0]||r[0]===site.city||(Math.abs(r[2]-site.lat)<.02&&Math.abs(r[3]-site.lon)<.02));
   if(found)fields.home.select(found);
   else{fields.home.site=site;$('home').value=site.city}
  }
  showZone();
  $('birthForm').requestSubmit();
 }
});
$('topNav').onclick=e=>{
 const a=e.target.closest('[data-page]');
 if(!a)return;
 e.preventDefault();
 openPage(a.dataset.page,true);
};
$('openRectify').onclick=()=>{catalog.openRectify({who:$('who').value.trim(),dayStr:day.value,site:fields.home.site,cityText:$('home').value});openPage('rectify',true)};
function controls(){
 $('language').textContent=T('EN','TR');
 $('language').ariaLabel=T('Switch to English','Türkçeye geç');
 $('about').innerHTML=about();fillClock();
 translate($('entry'));translate(document.querySelector('header'));translate(document.querySelector('footer'));translate($('rail'));$('up').setAttribute('aria-label',T('Başa dön','Back to top'));translate($('help'));translate($('finder'));
 themeLabel();$('veil').setAttribute('aria-label',T('Menüyü kapat','Close menu'));
}
controls();
$('language').onclick=()=>{
 const active=document.body.classList.contains('report');
 const target=lastHash;
 const state=active?[...$('text').querySelectorAll('select:not(#synastryForm select)')].map(s=>s.value):[];
 swap();controls();for(const [id,f] of Object.entries(fields))if(f.site&&f.row)$(id).value=label(f.row);history.replaceState(null,'',route()+(pageHashes[activePage]||''));
 if(sample)$('sampleChart').innerHTML=skyGuide(sample.sky,sample.profile,true);
 if(active&&latest){
  const {sky,profile,list,turns}=latest;
  const city=latest.fill.city(),saved=latest.fill.state?.()||{};
  const callback=draw(sky,profile,saved);latest.fill=callback;
  if(list)callback(list,turns);
  [...$('text').querySelectorAll('select:not(#synastryForm select)')].forEach((el,i)=>{
   if(state[i]!==undefined&&Array.from(el.options).some(o=>o.value===state[i])){
    el.value=state[i];el.dispatchEvent(new Event('change',{bubbles:true}));
   }
  });
  callback.show(city);
  if(target!=='harita')$(target)?.scrollIntoView();
 }else if(!$('guideView').hidden){catalog.render()}
 else {busy($('demo').disabled);showZone();message('')}
};
window.addEventListener('pageshow',e=>{if(e.persisted)reset()});
function navigate(){
 const groups={harita:T('Sen','You'),uyum:T('İlişkiler, yer ve zaman','Relationships, place and time'),yontem:T('Hesaplama','Method')};
 const links=[['harita',T('Haritan','Your chart')],...[...document.querySelectorAll('article h2[id]')].map(el=>[el.id,el.textContent])];
 $('links').innerHTML=links.map(([id,t])=>(groups[id]?'<strong>'+groups[id]+'</strong>':'')+`<a href="#${id}">${t}</a>`).join('');
 function track(){
  $('up').classList.toggle('on',scrollY>innerHeight);
  if($('output').hidden)return;
  const id=links.filter(([id])=>$(id).getBoundingClientRect().top<145).at(-1)?.[0]||'harita';
  if(id===lastHash)return;
  lastHash=id;$('here').textContent=links.find(l=>l[0]===id)[1];
  for(const a of $('links').children)if(a.tagName==='A'){if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
 }
 lastHash='';window.onscroll=track;track();
}
function reveal(){
 document.body.classList.add('report');syncNav('home');
 $('entry').hidden=true;$('guideView').hidden=true;$('output').hidden=false;$('info').hidden=true;
 $('menu').hidden=$('find').hidden=false;
}
// Back / Forward and direct URL hashes route cleanly across dedicated pages.
function applyHash(){
 const p=hashToPage(location.hash);
 if(p!=='home'){openPage(p,false);return}
 if(!$('guideView').hidden){if(rendered&&latest)reveal();else entry(false);return}
 if(!rendered||!$('output').hidden)return;
 reveal();
 const el=location.hash&&document.querySelector('#text '+location.hash);
 if(el)el.scrollIntoView();else window.scrollTo(0,0);
}
window.addEventListener('popstate',applyHash);
window.addEventListener('hashchange',applyHash);
// Paper has no closed sections to open.
let unfolded=[];
window.addEventListener('beforeprint',()=>{unfolded=[...$('text').querySelectorAll('details:not([open]):not(.tech)')];for(const el of unfolded)el.open=true});
window.addEventListener('afterprint',()=>{for(const el of unfolded)el.open=false;unfolded=[]});
function bindCity(input,list,onPick){
 let active=0,results=[];
 const close=()=>{list.hidden=true};
 const show=()=>{
  const t=fold(input.value),q=Object.hasOwn(alias,t)?alias[t]:t;
  results=(q?rows.filter(r=>r.key.startsWith(q)||r.province.startsWith(q)).sort((a,b)=>(b.key===q)-(a.key===q)||(b[1]==='TR')-(a[1]==='TR')):rows.filter(r=>r[1]==='TR')).slice(0,10);
  list.replaceChildren();active=0;
  for(const [i,r] of results.entries()){
   const el=document.createElement('div');el.textContent=label(r);
   el.onmousedown=e=>e.preventDefault();
   el.onclick=()=>{input.value=label(r);onPick(rowSite(r));close()};
   list.append(el);
  }
  if(!results.length)list.textContent=T('Yer bulunamadı.','No match.');
  list.hidden=false;
 };
 input.oninput=()=>{onPick(null);show()};
 input.onfocus=show;input.onblur=()=>setTimeout(close,150);
 input.onkeydown=e=>{
  if(e.key==='Escape')close();
  if(!list.hidden&&results.length&&e.key==='Enter'){e.preventDefault();input.value=label(results[active]);onPick(rowSite(results[active]));close()}
 };
}
function fallbackSite(){
 const ist=rows.find(r=>r[0]==='İstanbul'||r[0]==='Istanbul');
 return ist?rowSite(ist):{city:'İstanbul',names:['İstanbul','Istanbul'],lat:41.0082,lon:28.9784,zone:'Europe/Istanbul'};
}
function toJd(dayStr,timeStr,site){
 const times=localTimes(moment,dayStr,timeStr,site.zone);
 if(!times.length)throw Error(T('Bu saat o gün saat değişimi yüzünden yaşanmadı.','The clock skipped this local time on that day.'));
 const ms=times[0];
 if(ms>Date.now())throw Error(T('Doğum anı gelecekte olamaz.','Birth time cannot be in the future.'));
 return ms/86400000+2440587.5;
}
function computeRectify({day:dayStr,site,startMin,endMin,events,career,ascHint}){
 return new Promise((resolve,reject)=>{
  try{
   const home=site||fallbackSite();
   // Compute birth-day midnight via local noon minus 12h so historical midnight DST jumps never fail!
   const noonTimes=localTimes(moment,dayStr,'12:00',home.zone);
   if(!noonTimes.length)throw Error(T('Doğum tarihi bu konum için geçersiz.','Birth date is invalid for this location.'));
   const dayStartJd=(noonTimes[0]-43200000)/86400000+2440587.5;
   const evRows=events.map(ev=>{
    const ts=localTimes(moment,ev.day,'12:00',home.zone);
    if(!ts.length)throw Error(T('Olay tarihlerinden biri geçersiz.','One of the event dates is invalid.'));
    return {...ev,jd:ts[0]/86400000+2440587.5};
   });
   const w=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});
   w.onerror=()=>{w.terminate();reject(Error(T('Rektifikasyon tamamlanamadı.','Rectification failed.')))};
   w.onmessage=e=>{w.terminate();if(e.data?.rectifyData)resolve(e.data.rectifyData);else reject(Error(T('Rektifikasyon tamamlanamadı.','Rectification failed.')))};
   w.postMessage({mode:'rectify',dayStartJd,site:home,startMin,endMin,events:evRows,career,ascHint});
  }catch(err){reject(err)}
 });
}
function computeSynastry({chartA=null,hasTimeA=true,a=null,b,meet=null}){
 return new Promise((resolve,reject)=>{
  try{
   const homeA=a?.site||fallbackSite(),homeB=b.site||fallbackSite();
   const jdA=chartA?null:toJd(a.day,a.time,homeA);
   const jdB=toJd(b.day,b.time,homeB);
   const nowJd=Date.now()/86400000+2440587.5;
   let meetJd=null;
   if(meet?.day){
    const mSite=meet.site||homeA;
    const mTimes=localTimes(moment,meet.day,meet.time||'12:00',mSite.zone);
    if(mTimes.length)meetJd=mTimes[0]/86400000+2440587.5;
   }
   const w=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});
   w.onerror=()=>{w.terminate();reject(Error(T('Hesap tamamlanamadı.','Calculation failed.')))};
   w.onmessage=e=>{w.terminate();if(e.data?.synastryData)resolve(e.data.synastryData);else reject(Error(T('Hesap tamamlanamadı.','Calculation failed.')))};
   w.postMessage({mode:'synastry',chartA,jdA,homeA,hasTimeA,jdB,homeB,hasTimeB:b.hasTime!==false,nowJd,meetJd});
  }catch(err){reject(err)}
 });
}
function computePartner({day:dayStr,time:timeStr,site}){
 const times=localTimes(moment,dayStr,timeStr,site.zone);
 if(!times.length)return Promise.reject(Error(T('Bu saat o gün saat değişimi yüzünden yaşanmadı.','The clock skipped this local time on that day.')));
 const ms=times[0];
 if(ms>Date.now())return Promise.reject(Error(T('Doğum anı gelecekte olamaz.','Birth time cannot be in the future.')));
 return new Promise((resolve,reject)=>{
  const w=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});
  w.onerror=()=>{w.terminate();reject(Error(T('Hesap tamamlanamadı.','Calculation failed.')))};
  w.onmessage=e=>{w.terminate();if(e.data?.single)resolve(e.data.single);else reject(Error(T('Hesap tamamlanamadı.','Calculation failed.')))};
  w.postMessage({mode:'chart',jd:ms/86400000+2440587.5,home:site});
 });
}
function draw(sky,profile,saved={}){
 $('text').innerHTML=template;translate($('text'));
 $('references').innerHTML=library();
 $('chartTitle').textContent=profile.who||T('Doğum haritan','Natal chart');
 $('birthInfo').textContent=moment.tz(profile.ms,profile.home.zone).format('DD.MM.YYYY · HH.mm')+' · '+cityOf(profile.home,en)+(profile.assumed?T(' · Varsayılan tarih ve saat',' · Assumed date and time'):'');
 const fill=skyGuide({...sky,events:[]},profile,false,{bindCity,computePartner,computeSynastry,...saved});
 $('copy').onclick=async()=>{
  const summary=$('overview').querySelector('h2').textContent+' '+$('overview').querySelector('p').textContent+' '+location.origin+route();
  try{await navigator.clipboard.writeText(summary);$('feedback').textContent=T('Özet ve boş formun bağlantısı kopyalandı.','Summary and blank form link copied.')}
  catch{$('feedback').textContent=summary}
 };
 rendered=true;reveal();
 history.replaceState(null,'',route());window.scrollTo(0,0);navigate();$('chartTitle').focus({preventScroll:true});return fill;
}
// Round in local time. Old local mean times have offsets with seconds.
const toLocal=(t,z)=>moment.tz(Math.round((t-2440587.5)*86400)*1000,z).add(30,'s').format('YYYY-MM-DD HH.mm');
function start(profile,preview=false){
 if(!preview)job?.terminate();
 const w=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});
 if(!preview)job=w;
 let fill;
 function fail(){
  w.terminate();if(!preview)busy(false);else $('demo').disabled=false;
  const msg=T('Hesap tamamlanamadı. Bağlantını ve konumu kontrol edip yeniden dene.','Calculation failed. Check the connection and coordinates.');
  if(fill)$('trRows').textContent=msg;else if(!preview)message(msg);
 }
 w.onerror=fail;
 w.onmessage=e=>{
  if(!preview&&w!==job)return;
  try{
   const {sky,events,turns,failed}=e.data;
   if(failed)return fail();
   if(sky){
    for(const ch of [...sky.natal,...sky.rel])ch.date=toLocal(ch.t,profile.home.zone);
    for(const ch of sky.solar)ch.date=toLocal(ch.t,profile.base.zone);
    if(preview){sample={sky,profile};$('sampleChart').innerHTML=skyGuide(sky,profile,true);w.terminate();if(!job)busy(false);else $('demo').disabled=false;return}
    sky.coast=coast;sky.events=[];latest={sky,profile};fill=draw(sky,profile);latest.fill=fill;busy(false);
   }else if(events){
    const local=rows=>rows.map(([t,...a])=>[toLocal(t,profile.base.zone),...a]);
    latest.list=local(events);latest.turns=Object.fromEntries(Object.entries(turns).map(([k,v])=>[k,local(v)]));latest.fill(latest.list,latest.turns);w.terminate();
   }
  }catch(error){console.error(error);fail()}
 };
 const locations=[];
 for(const r of [profile.home,profile.base,profile.other,...Object.entries(presets).map(([city,[lat,lon]])=>({city,lat,lon}))].filter(Boolean)){
  if(locations.some(v=>Math.hypot(v.lat-r.lat,v.lon-r.lon)<.04&&v.zone!==undefined&&!r.zone))continue;
  const same=locations.find(v=>v.city===r.city);
  if(same&&Math.hypot(same.lat-r.lat,same.lon-r.lon)<.08)continue;
  locations.push({...r,city:same?r.city+' ('+r.lat+', '+r.lon+')':r.city});
 }
 const {ms,home,base,start,birthYear}=profile;
 w.postMessage({jd:ms/86400000+2440587.5,home,base,start,birthYear,locations});
}
$('birthForm').onsubmit=e=>{
 e.preventDefault();message('');
 try{
  const home=$('manual').checked?custom():fields.home.read();
  if(!home){$('home').focus();throw Error(T('Doğduğun şehri listeden seç.','Select a birthplace from the list.'))}
  const base=fields.base.read()||home,other=fields.other.read();
  if(+$('birthYear').value<1881)throw Error(T('1881 ve sonrası için hesap yapılır. Yılı kontrol et.','Charts start from 1881. Check the year.'));
  if(!day.valid)throw Error(T('Bu tarih takvimde yok. Günü, ayı ve yılı kontrol et.','This date does not exist. Check the day, month and year.'));
  showZone();
  const times=localTimes(moment,day.value,time.value,home.zone);
  if(!times.length)throw Error(T('Bu saat, saat değişimi yüzünden o gün yaşanmadı. Doğum kaydındaki tarihi ve saati kontrol et.','The clock skipped this local time. Check the birth record.'));
  if(times.length>1&&!$('fold').value)throw Error(T('Bu saat iki kez yaşandığı için UTC farkını da seç.','This time occurred twice. Select the UTC offset.'));
  const ms=times.length>1?Number($('fold').value):times[0];
  if(ms>Date.now())throw Error(T('Doğum anı gelecekte olamaz.','The birth time cannot be in the future.'));
  const birthYear=Number(day.value.slice(0,4));
  const offset=moment.tz(ms,home.zone).format('Z'),utc=moment.utc(ms).format('DD.MM.YYYY HH.mm');
  busy(true);
  start({ms,home,base,other,birthYear,offset,utc,who:$('who').value.trim(),start:firstYear(birthYear,moment().diff(moment.tz(ms,home.zone),'years')),assumed:$('who').value.trim()===example.who&&day.value===example.day&&time.value===example.time});
 }catch(err){busy(false);message(err.message)}
};
async function init(){
 [rows,presets,coast]=await Promise.all(['cities','places','coast'].map(json));
 rows=rows.filter(r=>r[2]>=-69&&r[2]<=79&&moment.tz.zone(r[4]));
 for(const r of rows){r.key=fold(r[0]);r.province=fold(r[5])}
 $('zone').replaceChildren(...moment.tz.names().map(n=>{const d=n==='Europe/Istanbul';return new Option(n,n,d,d)}));
 const row=rows.find(r=>r[0]===example.city&&r[1]===example.country),home=rowSite(row),birthYear=Number(example.day.slice(0,4));
 $('demo').onclick=()=>{
  reset();day.value=example.day;time.value=example.time;fields.home.select(row);$('who').value=example.who;$('birthForm').requestSubmit();
 };
 start({ms:localTimes(moment,example.day,example.time,home.zone)[0],home,base:home,birthYear,start:birthYear},true);
 const initPage=hashToPage(location.hash);
 if(initPage!=='home')openPage(initPage,false);
}
init().catch(e=>{console.error(e);message(T('Şehir veya saat verisi yüklenemedi. Sayfayı yenile.','Location or time data unavailable. Reload the page.'))});
