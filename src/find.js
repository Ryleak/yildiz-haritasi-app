// The search window. It reads the page itself, so whatever is in the report can be found.
import {T} from './language.js';
import {boundary,extra,glimpse,prepare,rank} from './search.js';
const $=id=>document.getElementById(id);
const clean=s=>(s||'').replace(/\s+/g,' ').trim();
let items=[];
export function unfold(el){for(let box=el;box;box=box.parentElement)if(box.tagName==='DETAILS')box.open=true}
// Opens what holds the reading, goes there and marks it for a moment, so the eye finds it after the jump.
export function reach(el){
 unfold(el);
 el.scrollIntoView({block:'start'});
 for(const old of document.querySelectorAll('.found'))old.classList.remove('found');
 void el.offsetWidth;el.classList.add('found');
 const goal=el.tagName==='DETAILS'?el.firstElementChild:el;if(goal===el)el.tabIndex=-1;goal.focus({preventScroll:true});
}
function gather(){
 const list=[];let section='';
 for(const el of document.querySelectorAll('#text>h2,#text :is(.portrait,.period,.folds>details)')){
  if(el.tagName==='H2'){section=clean(el.textContent);list.push({title:section,words:extra[el.id],go:()=>reach(el)});continue}
  if(el.closest('#yearText,.tech'))continue;
  const summary=el.querySelector(':scope>summary'),head=summary||el.querySelector('h3,h4');
  if(!head)continue;
  const small=clean((summary||el).querySelector('small')?.textContent);
  list.push({title:clean([...head.childNodes].filter(n=>n.nodeName!=='SMALL').map(n=>n.textContent).join('')),page:section,words:(extra[el.id]||'')+' '+small,when:clean(el.querySelector('.when')?.textContent),text:clean([...el.querySelectorAll('p:not(.inside)')].map(p=>p.textContent).join(' ')),go:()=>reach(el)});
 }
 for(const btn of document.querySelectorAll('#ask [data-ask]')){
  const id=btn.dataset.ask;
  const words={marriage:'ne zaman evlenirim evlilik eş ortaklık marriage wedding spouse',love:'aradığım aşk ne zaman sevgili ilişki flört love romance partner',breakup:'boşanma ayrılık kriz sınav ilişki breakup divorce crisis',family:'çocuk aile yuva ebeveynlik ev children family home parenting',career:'iş kariyer para kazanç terfi sıçrama career money promotion',cities:'şehir ülke taşınma astrokartografi city move abroad'}[id]||'';
  list.push({title:clean(btn.textContent),page:T('Haritana hızlı sor','Quick questions'),words,text:clean(btn.textContent),go:()=>{btn.click();reach($('ask'))}});
 }
 for(const row of document.querySelectorAll('#returns [data-year]')){
  const [when,title]=[...row.children].map(x=>clean(x.textContent)),[year,age]=when.split(' · ');
  list.push({title:T(`${year}, ${age} yaş`,`${year}, age ${age}`),page:$('yillar').textContent,words:title,text:title,go:()=>row.click()});
 }
 for(const o of $('skyCity').options)list.push({title:o.text,page:$('dunya').textContent,go:()=>{$('skyCity').value=o.value;$('skyCity').dispatchEvent(new Event('change'));reach($('cityReading'))}});
 return list.map(prepare);
}
function show(){
 const q=$('findText').value,guard=boundary(q),found=rank(items,q);
 const nodes=found.map(x=>{
  const b=document.createElement('button'),name=document.createElement('b'),line=document.createElement('span');
  b.type='button';name.textContent=x.title;line.textContent=x.text?glimpse(x.text,q):x.page||'';
  b.append(name);if(line.textContent)b.append(line);
  b.onclick=()=>{$('finder').close();x.go()};
  return b;
 });
 if(guard){
  const box=document.createElement('div');box.className='findGuard';
  const copy={
   life:T('Doğum haritası ölüm ya da yaşam süresi hakkında öngörü vermez. Bunun yerine hayatındaki gerçek dönüşüm ve kırılma yıllarına bakabilirsin.','A birth chart never predicts death or lifespan. Instead, you can explore the real turning points and chapters of your life.'),
   family:T('Doğum haritası kaç çocuğun olacağını ya da hamilelik tarihini belirlemez. Bunun yerine yuva kurma, aile sıcaklığı ve ebeveynlik dönemlerine bakabilirsin.','A birth chart never fixes a child count or predicts pregnancy. Instead, you can read your home, family and parenting windows.'),
   health:T('Doğum haritası tıbbi tanı koymaz ve hastalık öngörüsü vermez. Sağlık kararları için hekime danış; haritanda ise yoğun çalışma ve dinlenme dönemlerini inceleyebilirsin.','A birth chart is not medical advice and does not predict illness. Consult a doctor for health matters, and use your chart for personal timing.')
  }[guard];
  box.innerHTML=`<p>${copy}</p><div class="askChips"></div>`;
  const chips=box.querySelector('.askChips');
  const jump=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{$('finder').close();fn()};chips.append(b)};
  if(guard==='family'){
   jump(T('Yuva, aile ve çocuk teması →','Home, family and children →'),()=>{document.querySelector('#ask [data-ask="family"]')?.click();reach($('ask'))});
  }else{
   jump(T('Yaş dönemlerine git →','Go to life periods →'),()=>reach($('gecisler')));
  }
  nodes.unshift(box);
 }
 $('findList').replaceChildren(...nodes);
 $('findList').scrollTop=0;
 $('findNote').textContent=!q.trim()?T('Bir konu, yaş, yıl ya da şehir yaz.','Type a topic, an age, a year or a city.'):found.length?T(found.length+' sonuç',found.length+(found.length>1?' results':' result')):guard?T('Sınır notu','Note'):T('Bunu bulamadım. Daha kısa bir sözcük yaz.','I could not find that. Type a shorter word.');
}
export function setupFinder(){
 $('find').onclick=()=>{
  items=gather();
  $('findText').placeholder=T('Örneğin aşk, 29 ya da Londra','For example love, 29 or London');
  $('findText').value='';show();$('finder').showModal();$('findText').focus();
 };
 $('findText').oninput=show;
 $('findClose').onclick=()=>$('finder').close();
 $('finder').onclick=e=>{if(e.target===$('finder'))$('finder').close()};
 $('finder').onkeydown=e=>{
  const all=[$('findText'),...$('findList').children],i=all.indexOf(document.activeElement);
  if(e.key==='Enter'&&i===0){e.preventDefault();$('findList').firstElementChild?.click()}
  if(['ArrowDown','ArrowUp'].includes(e.key)&&i>=0){e.preventDefault();all[Math.max(0,Math.min(all.length-1,i+(e.key==='ArrowDown'?1:-1)))].focus()}
 };
}
