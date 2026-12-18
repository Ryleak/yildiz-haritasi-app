import {skyGuide} from './guide.js';
import {localTimes} from './engine.js';
const $=id=>document.getElementById(id);
const json=async key=>{const response=await fetch('./'+key+'.json');if(!response.ok)throw Error(key);return response.json()};
const fold=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const alias={londra:'london',paris:'paris',viyana:'vienna',munih:'munich',munchen:'munich',wien:'vienna',lizbon:'lisbon',prag:'prague',tiflis:'tbilisi',kiev:'kyiv',kocaeli:'izmit',hatay:'antakya',sakarya:'adapazari',urfa:'sanliurfa',maras:'kahramanmaras',antep:'gaziantep',icel:'mersin',atina:'athens',barselona:'barcelona',varsova:'warsaw',warszawa:'warsaw',zurih:'zurich',roma:'rome',bruksel:'brussels',moskova:'moscow',newyork:'new york',selanik:'thessaloniki',kahire:'cairo',lefkosa:'nicosia',baku:'baku',singapur:'singapore'};
const countries=new Intl.DisplayNames(['tr'],{type:'region'});
const label=r=>[r[0],r[5]&&r[5]!==r[0]?r[5]:'',countries.of(r[1])].filter(Boolean).join(' · ');
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const localNames={London:'Londra',Athens:'Atina',Munich:'Münih',Vienna:'Viyana',Zurich:'Zürih',Warsaw:'Varşova',Barcelona:'Barselona',Singapore:'Singapur',Lisbon:'Lizbon','New York City':'New York','Frankfurt am Main':'Frankfurt',Rome:'Roma',Brussels:'Brüksel',Moscow:'Moskova',Tbilisi:'Tiflis',Baku:'Bakü',Nicosia:'Lefkoşa',Prague:'Prag'};
const rowSite=r=>({city:esc(Object.hasOwn(localNames,r[0])&&r[1]!=='US'?localNames[r[0]]:r[0]),lat:r[2],lon:r[3],zone:r[4]});
let rows=[],presets,coast,job,rendered=false,lastHash='harita';
const fields={};
function addField(id,title,hint){
 const host=$(id+'Field');
 host.className='field';
 host.innerHTML=`<label for="${id}">${title}</label><input id="${id}" placeholder="${hint}" role="combobox" autocomplete="off" aria-expanded="false" aria-controls="${id}List" aria-autocomplete="list"><div class="list" role="listbox" id="${id}List" hidden></div>`;
 const input=$(id),list=$(id+'List');
 let active=0,results=[];
 const field=fields[id]={site:null,select(r){field.site=rowSite(r);input.value=label(r);close();showZone()}};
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
   el.textContent=label(r)+' · '+r[2].toFixed(2)+'°, '+r[3].toFixed(2)+'°';
   el.onmousedown=e=>e.preventDefault();el.onclick=()=>field.select(r);list.append(el);
  }
  if(!results.length)list.textContent='Yer bulunamadı. Şehrin yerel adını veya yakın bir merkezi dene.';
  list.hidden=false;input.setAttribute('aria-expanded','true');highlight();
 }
 input.oninput=()=>{field.site=null;showZone();show()};
 input.onfocus=show;input.onblur=()=>{setTimeout(close,150)};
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
   else{if(id!=='home')$('advanced').open=true;input.focus();throw Error('Aynı isimli yerleri ayırt etmek için şehir listesinden bir satır seç.')}
  }
  return field.site;
 };
}
addField('home','Doğum yeri','Şehir veya ilçe ara');
addField('base','Yıllık haritaların şehri','Doğum yeriyle aynı');
addField('other','Karşılaştırmak istediğin şehir','İsteğe bağlı');
const day=$('day'),time=$('time');
function custom(){return {city:'Özel konum',lat:Number($('lat').value),lon:Number($('lon').value),zone:$('zone').value}}
function showZone(){
 const site=$('manual').checked?custom():fields.home.site;
 $('foldRow').hidden=true;
 $('zoneInfo').textContent=site?site.zone+' · '+site.lat+'°, '+site.lon+'°':'';
 if(!site||!day.value||!time.value)return;
 const times=localTimes(moment,day.value,time.value,site.zone);
 if(times.length>1){
  const selected=$('fold').value;
  $('fold').replaceChildren(new Option('Saat farkını seç',''),...times.map(t=>new Option('UTC'+moment.tz(t,site.zone).format('Z'),String(t))));
  if(times.some(t=>String(t)===selected))$('fold').value=selected;
  $('foldRow').hidden=false;
 }
 $('zoneInfo').textContent+=times.length?' · UTC'+times.map(t=>moment.tz(t,site.zone).format('Z')).join(' / '):' · Bu saat geçersiz';
}
for(const el of [day,time,$('zone'),$('lat'),$('lon')])el.onchange=showZone;
$('manual').onchange=()=>{
 const on=$('manual').checked;$('coords').hidden=!on;$('homeField').hidden=on;
 $('lat').required=$('lon').required=on;
 $('lat').disabled=$('lon').disabled=!on;showZone();
};
function message(s){$('problem').textContent=s}
function busy(v){$('submit').disabled=v;$('submit').firstChild.textContent=v?'Hesaplanıyor… ':'Haritamı oluştur ';$('demo').disabled=v}
function reset(){
 job?.terminate();job=null;$('birthForm').reset();for(const field of Object.values(fields))field.site=null;
 $('manual').onchange();$('advanced').open=false;message('');busy(false);
 for(const l of document.querySelectorAll('.list')){l.replaceChildren();l.hidden=true}
 $('text').innerHTML=template;rendered=false;entry();$('who').focus();
}
function entry(){
 document.body.classList.remove('report');closeMenu();
 $('entry').hidden=false;$('output').hidden=true;
 for(const key of ['menu','edit','reset'])$(key).hidden=true;
 $('info').hidden=false;history.replaceState(null,'',location.pathname);window.scrollTo(0,0);
}
function closeMenu(){$('rail').classList.remove('open');$('menu').setAttribute('aria-expanded','false');$('veil').hidden=true}
$('veil').onclick=closeMenu;
$('menu').onclick=()=>{if($('rail').classList.contains('open'))return closeMenu();$('rail').classList.add('open');$('veil').hidden=false;$('menu').setAttribute('aria-expanded','true')};
$('reset').onclick=reset;$('edit').onclick=entry;
document.querySelector('.brand').onclick=e=>{e.preventDefault();if(rendered)entry();else window.scrollTo(0,0)};
$('info').onclick=()=>$('help').showModal();
$('theme').onclick=()=>{const dark=document.documentElement.classList.toggle('dark');$('theme').setAttribute('aria-pressed',dark);$('theme').setAttribute('aria-label',dark?'Açık tema':'Koyu tema')};
document.onkeydown=e=>{if(e.key==='Escape')closeMenu()};
$('references').innerHTML=$('about').innerHTML;
const template=$('text').innerHTML;
window.addEventListener('pageshow',e=>{if(e.persisted)reset()});
function navigate(){
 const groups={0:'Haritam',8:'Hayatım',10:'Zaman ve yer',14:'Hesaplama'};
 const links=[['harita','Doğum haritası'],...[...document.querySelectorAll('article h2')].map(el=>[el.id,el.textContent])];
 $('links').innerHTML=links.map(([id,t],i)=>(groups[i]?'<strong>'+groups[i]+'</strong>':'')+`<a href="#${id}">${t}</a>`).join('');
 $('links').onclick=closeMenu;
 function track(){
  if($('output').hidden)return;
  const id=links.filter(([id])=>$(id).getBoundingClientRect().top<145).at(-1)?.[0]||'harita';
  if(id===lastHash)return;
  lastHash=id;
  for(const a of $('links').children)if(a.tagName==='A'){if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
 }
 lastHash='';window.onscroll=track;track();
}
function draw(sky,profile){
 $('text').innerHTML=template;
 $('chartTitle').textContent=profile.who?profile.who+' · Doğum haritası':'Doğum haritan';
 $('birthInfo').textContent=moment.tz(profile.ms,profile.home.zone).format('DD.MM.YYYY · HH.mm')+' · '+profile.home.city+' · Tropikal zodyak';
 const fill=skyGuide(sky,profile);
 $('print').onclick=()=>window.print();
 $('whyBtn').onclick=()=>{$('why').hidden=!$('why').hidden;$('whyBtn').setAttribute('aria-expanded',!$('why').hidden)};
 $('copy').onclick=async()=>{
  const summary=$('character').textContent+' — '+$('sentence').textContent+' '+location.origin+location.pathname;
  try{await navigator.clipboard.writeText(summary);$('feedback').textContent='Unvan, yorum ve boş uygulama bağlantısı kopyalandı.'}
  catch{$('feedback').textContent=summary}
 };
 rendered=true;document.body.classList.add('report');
 $('entry').hidden=true;$('output').hidden=false;$('info').hidden=true;
 for(const key of ['menu','edit','reset'])$(key).hidden=false;
 history.replaceState(null,'',location.pathname);window.scrollTo(0,0);navigate();$('chartTitle').focus({preventScroll:true});return fill;
}
const toLocal=(t,z)=>moment.tz(Math.round((t-2440587.5)*1440)*60000,z).format('YYYY-MM-DD HH.mm');
function start(profile,preview=false){
 job?.terminate();
 const w=job=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});
 let fill;
 function fail(){
  w.terminate();busy(false);
  const msg='Hesap tamamlanamadı. Bağlantını ve konumu kontrol edip yeniden dene.';
  if(fill)$('trRows').textContent=msg;else message(msg);
 }
 w.onerror=fail;
 w.onmessage=e=>{
  if(w!==job)return;
  try{
   const {sky,events,failed}=e.data;
   if(failed)return fail();
   if(sky){
    for(const ch of [...sky.natal,...sky.rel])ch.date=toLocal(ch.t,profile.home.zone);
    for(const ch of sky.solar)ch.date=toLocal(ch.t,profile.base.zone);
    if(preview){$('sampleChart').innerHTML=skyGuide(sky,profile,true);w.terminate();busy(false);return}
    sky.coast=coast;sky.events=[];fill=draw(sky,profile);busy(false);
   }else if(events){
    fill(events.map(([t,...a])=>[toLocal(t,profile.base.zone),...a]));w.terminate();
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
  if(!home){$('home').focus();throw Error('Doğduğun şehri listeden seç.')}
  const base=fields.base.read()||home,other=fields.other.read();
  showZone();
  const times=localTimes(moment,day.value,time.value,home.zone);
  if(!times.length)throw Error('Bu yerel saat saat dilimi değişiminde atlanmış olabilir. Doğum kaydındaki tarihi ve saati kontrol et.');
  if(times.length>1&&!$('fold').value)throw Error('Bu saat iki kez yaşandığı için UTC farkını da seç.');
  const ms=times.length>1?Number($('fold').value):times[0];
  if(ms>Date.now())throw Error('Doğum anı gelecekte olamaz.');
  const birthYear=Number(day.value.slice(0,4));
  const offset=moment.tz(ms,home.zone).format('Z'),utc=moment.utc(ms).format('DD.MM.YYYY HH.mm');
  busy(true);
  start({ms,home,base,other,birthYear,offset,utc,who:$('who').value.trim(),start:Math.max(birthYear,new Date().getFullYear())});
 }catch(err){busy(false);message(err.message)}
};
async function init(){
 [rows,presets,coast]=await Promise.all(['cities','places','coast'].map(json));
 rows=rows.filter(r=>r[2]>=-69&&r[2]<=79&&moment.tz.zone(r[4]));
 for(const r of rows){r.key=fold(r[0]);r.province=fold(r[5])}
 day.max=moment().add(1,'day').format('YYYY-MM-DD');
 $('zone').replaceChildren(...moment.tz.names().map(n=>new Option(n,n,false,n==='Europe/Istanbul')));
 const ist=rows.find(r=>r[0]==='İstanbul'&&r[1]==='TR'),home=rowSite(ist);
 $('demo').onclick=()=>{
  reset();day.value='2000-01-01';time.value='12:00';fields.home.select(ist);$('who').value='Örnek';$('birthForm').requestSubmit();
 };
 start({ms:Date.UTC(2000,0,1,10),home,base:home,birthYear:2000,start:2000},true);
}
init().catch(e=>{console.error(e);message('Şehir veya saat verisi yüklenemedi. Sayfayı yenile.')});
