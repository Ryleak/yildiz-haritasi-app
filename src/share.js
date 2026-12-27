import {en,T} from './language.js';
import {drawCard,excerpt,fontsReady,picture,zodiacLook} from './card.js';
import {makePdf} from './pdf.js';
import {sign} from './evidence.js';
const $=id=>document.getElementById(id);
const clean=s=>(s||'').replace(/\s+/g,' ').trim();
const site=()=>location.host+location.pathname.replace(/\/(index\.html)?$/,'');
const link=()=>location.origin+location.pathname+(en?'?lang=en':'');
const brand=()=>T('Yıldız Haritası','Natal Chart');
const blocks='#overview,.portrait,.period,#cityReading,#timeline .folds>details,#windows .folds>details,#askAnswer,.syncTop';
const subjects={love:['heart','love','love'],work:['peak','earth','brave'],money:['gem','gold','wow']};
const doors={18:['heart','love','love'],17:['peak','earth','brave'],3:['heart','love','wink'],20:['home','gold','happy'],19:['plane','air','happy'],5:['sprout','earth','happy']};
const planetMoods={0:'happy',1:'sleepy',2:'wink',3:'love',4:'brave',5:'wow',6:'brave',7:'wink',8:'sleepy',9:'wow',16:'smile'};
// What the card of one block of the report shows.
export function describe(el,birth){
 const summary=el.querySelector(':scope>summary'),small=clean((summary||el).querySelector('small')?.textContent);
 let title=clean((summary?.querySelector('b')||el.querySelector('h2,h3,h4'))?.textContent),kicker=small,figure='star',tone='night',mood='smile';
 const text=excerpt(clean(el.querySelector('p:not(.inside)')?.textContent)),look=i=>({figure,tone}=zodiacLook(sign(birth.x[i])));
 if(summary&&el.dataset.turn)title=clean(summary.textContent).replace(/^.*? · /,'');
 const planet=/^p(\d+)$/.exec(el.id);
 if(el.id==='overview'){look(0);mood='happy';kicker=T('Haritam benim için ne diyor?','What does my chart say about me?')}
 else if(planet){look(+planet[1]);mood=planetMoods[planet[1]]||'smile'}
 else if(subjects[el.id]){[figure,tone,mood]=subjects[el.id];kicker=T('Haritamda','In my chart')}
 else if(el.dataset.pair){figure='link';tone='water';mood='wink'}
 else if(el.closest('#timeline')){
  figure='bolt';tone='turn';mood='wow';
  const live=el.querySelector('.when li.now strong')||el.querySelector('.when li:not(.gone) strong')||el.querySelector('.when strong');
  kicker=[clean(live?.textContent),clean(el.querySelector('.turn')?.textContent)].filter(Boolean).join(' · ');
 }else if(el.closest('#windows')){
  [figure,tone,mood]=doors[el.dataset.key]||doors[5];
  kicker=T('Kapıların açıldığı yaş','The age when doors open')+' · '+clean(el.querySelector('.when strong')?.textContent);
 }else if(el.closest('#yearText')){
  const year=clean($('year').selectedOptions[0].textContent).slice(0,4),event='event' in el.dataset;
  [figure,tone,mood]=event?['bolt','turn','wow']:['star','gold','happy'];
  if(event||!small)kicker=year+' · '+small.split(' · ')[0];else{kicker=year+' · '+title;title=small.split(' · ')[0]}
 }
 else if(el.id==='cityReading'){figure='pin';tone='air';mood='wow';kicker=T('Bana iyi gelen şehirler','Cities and me')}
 else if(el.id==='askAnswer'){figure=el.dataset.figure||'star';tone=el.dataset.tone||'night';mood=el.dataset.mood||'smile';kicker=el.dataset.kicker||T('Haritama sordum','I asked my chart');const raw=el.dataset.share;if(raw)return {title,kicker,text:excerpt(raw),figure,tone,mood}}
 else if(el.classList.contains('syncTop')){figure='heart';tone='love';mood='love';kicker=el.dataset.kicker||T('Harita uyumu','Chart compatibility')}
 return {title,kicker,text,figure,tone,mood};
}
const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7 8l5-5 5 5M5 13v7h14v-7"/></svg>';
function decorate(){
 for(const el of document.querySelectorAll('#text :is('+blocks+')')){
  if(el.id==='overview'||el.querySelector(':scope>.share')||!el.querySelector('p'))continue;
  const b=document.createElement('button');
  b.type='button';b.className='share';b.innerHTML=icon;b.title=T('Kartını paylaş','Share as a card');
  b.setAttribute('aria-label',T('Kartını paylaş: ','Share as a card: ')+clean((el.querySelector('summary')||el.querySelector('h3,h4')).textContent));
  el.append(b);
 }
}
const save=(blob,name)=>{
 const a=document.createElement('a'),url=URL.createObjectURL(blob);
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
};
const slug=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)||'kart';
const canShare=file=>{try{return !!navigator.canShare?.({files:[file]})}catch{return false}};
let file=null,card=null,format='post',ticket=0,latest=()=>null;
const say=s=>{$('shareStatus').textContent=s};
async function send(){
 try{await navigator.share({files:[file],...(card?{text:card.title+'. '+link()}:{})})}
 catch(e){if(e.name!=='AbortError')say(T('Paylaşım açılamadı. Dosyayı indirip uygulamadan ekle.','Sharing did not open. Download the file and add it from the app.'))}
}
function ready(){
 $('shareSend').hidden=!canShare(file);$('shareSave').disabled=$('shareSend').disabled=false;
 const save=!card||$('shareSend').hidden;
 $('shareSave').classList.toggle('primary',save);$('shareSend').classList.toggle('primary',!save);
}
function wait(){file=null;$('shareSave').disabled=$('shareSend').disabled=true;say('')}
function labels(){
 $('shareSend').textContent=T('Paylaş','Share');$('shareSave').textContent=T('İndir','Download');$('shareClose').setAttribute('aria-label',T('Kapat','Close'));
 $('sharePost').textContent=T('Gönderi','Post');$('shareStory').textContent=T('Hikâye','Story');$('shareNameText').textContent=T('Adım kartta görünsün','Show my name on the card');
 $('shareCopy').textContent=T('Metni kopyala','Copy text');
}
async function paint(){
 const turn=++ticket;wait();
 try{
  await fontsReady();
  const canvas=document.createElement('canvas'),who=latest()?.profile.who||'';
  drawCard(canvas,{...card,name:$('shareName').checked?who:''},format,{brand:brand(),site:site()});
  if(turn!==ticket)return;
  const {url,bytes}=picture(canvas,'image/png');
  file=new File([bytes],slug(brand()+'-'+card.title)+(format==='story'?'-hikaye':'')+'.png',{type:'image/png'});
  // A real picture, so a long press saves it where downloads are blocked.
  $('sharePicture').src=url;$('sharePicture').alt=card.kicker+'. '+card.title+'. '+card.text;$('sharePicture').hidden=false;
  ready();
 }catch(e){if(turn!==ticket)return;console.error(e);say(T('Kart hazırlanamadı. Sayfayı yenileyip yeniden dene.','The card could not be made. Reload the page and try again.'))}
}
function open(kind){
 labels();$('shareCard').hidden=kind!=='card';$('sharePicture').hidden=true;$('sharePicture').removeAttribute('src');
 $('shareTitle').textContent=kind==='card'?T('Kartın','Your card'):T('PDF raporun','Your PDF report');
 $('shareHint').textContent=kind==='card'?T('Kartta doğum tarihin, saatin ve yerin yazmaz.','Your birth date, time and place are not on the card.'):T('Dosyada doğum tarihin, saatin ve yerin de yazar. Paylaşırken bunu göz önünde tut.','The file also contains your birth date, time and place. Keep this in mind when you share it.');
 if(!$('share').open)$('share').showModal();
}
export function openCustomCard(data){
 card={title:data.title,kicker:data.kicker,text:excerpt(data.text),figure:data.figure||'star',tone:data.tone||'night',mood:data.mood||'happy'};
 $('shareNameRow').hidden=!latest()?.profile?.who;
 const text=card.title+'. '+T('Benim haritam böyle diyor. Seninki ne diyor?','That is what my chart says. What does yours say?');
 $('shareWhatsapp').href='https://wa.me/?text='+encodeURIComponent(text+' '+link());
 $('shareX').href='https://twitter.com/intent/tweet?text='+encodeURIComponent(text)+'&url='+encodeURIComponent(link());
 $('shareLinkedin').href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(link());
 open('card');return paint();
}
export function openCard(el){
 return openCustomCard(describe(el,latest().sky.natal[1]));
}
export async function openPdf(){
 const turn=++ticket,{profile,sky,turns}=latest();
 card=null;open('pdf');wait();
 if(!turns){say(T('Yaş dönemlerin hesaplanıyor. Birkaç saniye sonra yeniden dene.','Your periods are being calculated. Try again in a few seconds.'));return}
 say(T('PDF hazırlanıyor…','Preparing the PDF…'));
 try{
  const name=$('chartTitle').textContent,plain=T('Doğum haritan','Natal chart'),title=name===plain?name:name+T(' · Doğum haritası',' · Natal chart'),blob=await makePdf($('text'),{
   title,info:$('birthInfo').textContent,brand:brand(),site:site(),link:link(),look:zodiacLook(sign(sky.natal[1].x[0])),
   three:[...$('bigThree').children].map(a=>['span','b'].map(q=>a.querySelector(q).textContent)),
   note:T('Bu rapor eğlence ve kendini tanıma içindir. Sağlık, hukuk ve para konusunda karar vermek için kullanılmaz.','This report is for enjoyment and self-knowledge. Do not use it to decide on health, legal or money matters.')
  },n=>{if(turn!==ticket)throw Error('cancelled');say(T(`PDF hazırlanıyor… ${n}. sayfa`,`Preparing the PDF… page ${n}`))});
  if(turn!==ticket)return;
  file=new File([blob],slug(brand()+'-'+(profile.who||T('raporum','report')))+'.pdf',{type:'application/pdf'});
  say(T('PDF hazır','Your PDF is ready')+' · '+(blob.size/1048576).toFixed(1).replace('.',en?'.':',')+' MB');ready();
 }catch(e){if(turn!==ticket)return;console.error(e);say(T('PDF hazırlanamadı. Sayfayı yenileyip yeniden dene.','The PDF could not be made. Reload the page and try again.'))}
}
export function setupShare(get){
 latest=get;
 new MutationObserver(decorate).observe($('text'),{childList:true,subtree:true});
 $('text').addEventListener('click',e=>{
  if(e.target.closest('#pdf'))return void openPdf();
  if(e.target.closest('#shareTop'))return void openCard($('overview'));
  const b=e.target.closest('.share');if(b)openCard(b.parentNode);
 });
 $('shareSave').onclick=()=>{if(file){save(file,file.name);say(T('İndirme başladı: ','Download started: ')+file.name)}};
 $('shareSend').onclick=()=>{if(file)send()};
 $('shareClose').onclick=()=>$('share').close();
 $('share').onclick=e=>{if(e.target===$('share'))$('share').close()};
 // The event arrives late. By then another card can already be open.
 $('share').onclose=()=>{if($('share').open)return;ticket++;file=null;$('sharePicture').removeAttribute('src')};
 for(const [id,f] of [['sharePost','post'],['shareStory','story']])$(id).onclick=()=>{format=f;for(const x of ['sharePost','shareStory'])$(x).setAttribute('aria-pressed',x===id);paint()};
 $('shareName').onchange=paint;
 $('shareCopy').onclick=async()=>{
  try{await navigator.clipboard.writeText(card.title+'\n'+card.text+'\n'+link());say(T('Metin kopyalandı.','Text copied.'))}
  catch{say(T('Tarayıcın kopyalamaya izin vermedi.','Your browser did not allow copying.'))}
 };
}
