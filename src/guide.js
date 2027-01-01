import {terms,cityOf} from './evidence.js';
import {themes,cityMatches,cityReading,nowCard,ownTurns,periodRows,personal,strength,lineLabel} from './periods.js';
import {yearRows} from './years.js';
import {lifeLine} from './lifeline.js';
import {readChart} from './analysis.js';
import {roleReading} from './captions.js';
import {en} from './language.js';
import {reach} from './find.js';
import {figures} from './card.js';
import {openCustomCard} from './share.js';
const $=id=>document.getElementById(id);
export const english={İstanbul:'Istanbul',İzmir:'Izmir',Selanik:'Thessaloniki',Atina:'Athens',Barselona:'Barcelona',Lizbon:'Lisbon',Londra:'London',Münih:'Munich',Singapur:'Singapore',Varşova:'Warsaw',Viyana:'Vienna',Zürih:'Zurich'};
const soften=el=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.25},{opacity:1}],{duration:220,easing:'ease-out'})};
const miniStar=s=>{
 const f=figures[s];
 if(!f)return '';
 const ls=f.lines.map(([a,b])=>`<line x1="${f.points[a][0]}" y1="${f.points[a][1]}" x2="${f.points[b][0]}" y2="${f.points[b][1]}"/>`).join('');
 const ps=f.points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===f.face?7.5:4.5}"/>`).join('');
 return `<svg class="miniStar" viewBox="0 0 100 100" aria-hidden="true">${ls}${ps}</svg>`;
};
const esc=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function skyGuide(sky,profile,preview=false){
 const {natal,rel,solar,places,events}=sky, birth=natal[1];
 const own=[profile.home,profile.base,profile.other].filter(s=>s?.names);
 const display=city=>{const site=own.find(s=>s.city===city);return site?cityOf(site,en):en&&Object.hasOwn(english,city)?english[city]:city};
 const context=terms(en);
 const {name,zodiac,kinds,t,house,degree,num,areas}=context;
 const icon=['☉','☽','☿','♀','♂','♃','♄','♅','♆','♇','☊','☋','⚷','⚸','⊗','Vx','AS','MC'];
 const options=(items,start)=>items.map((x,i)=>`<option value="${i}" ${i===start?'selected':''}>${x}</option>`).join('');
 const wrap=x=>(x%360+360)%360, signed=x=>wrap(x+180)-180, rad=Math.PI/180;
 const date=x=>x.slice(0,10)+' · '+x.slice(11).replace('.',':');
 const title=(ch,i)=>degree(ch.x[i])+(ch.v[i]<0?' ℞':'')+' · '+house(ch.h[i]);
 function wheel(ch,idx){
  const asc=ch.x[16], c=ch.c;
  const xy=(a,r)=>[-Math.cos((a-asc)*rad)*r,Math.sin((a-asc)*rad)*r].map(x=>+x.toFixed(2));
  const txt=(a,r,t,cls)=>{
   const [x,y]=xy(a,r),rot=cls.startsWith('sign')?wrap(360+asc-a)%180-90:0;
   return `<text class="${cls}" x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})">${t}</text>`;
  };
  const line=(a,r,b,s,cls)=>`<path class="${cls}" d="M${xy(a,r)}L${xy(b,s)}"/>`;
  let svg=`<svg viewBox="-246 -246 492 492" class="wheel" role="img" aria-label="${display(ch.city)}, ${date(ch.date)} · ${name[idx]} · ${title(ch,idx)}"><circle r="224" class="zband"/><circle r="191" class="paper"/>`;
  for(let i=0;i<360;i+=5)svg+=line(i,191,i,i%30?i%10?187:183:224,'tick');
  zodiac.forEach((t,i)=>{
   svg+=txt(i*30+15,207,t,'sign'+(i===Math.floor(ch.x[idx]/30)?' chosen':''));
   svg+=line(c[i],0,c[i],182,'spoke')+txt(c[i]+wrap(c[(i+1)%12]-c[i])/2,174,i+1,'house');
  });
  svg+='<circle r="116" class="paper"/>';
  [asc,ch.x[17],asc+180,ch.x[17]+180].forEach((a,i)=>{svg+=line(a,117,a,191,'axis')+txt(a,236,['AS','MC','DS','IC'][i],'axname')});
  for(const [a,b,ang] of ch.aspects){
   const on=a===idx||b===idx||(idx===11&&b===10);
   if(b>=10&&!on)continue;
   const opposite=idx===11&&b===10,shown=opposite?180-ang:ang;
   svg+=line(ch.x[a],115,ch.x[opposite?11:b],115,'aspect '+(shown===90||shown===180?'hard':'soft')+(on?' lit':''));
  }
  // Ayrık etiketler gerçek dereceye ince çizgilerle bağlıdır.
  const dots=ch.x.slice(0,10).map((l,i)=>({l,i,a:l}));
  if(idx>=10)dots.push({l:ch.x[idx],i:idx,a:ch.x[idx]});
  for(let pass=0;pass<65;pass++)dots.forEach((u,i)=>dots.slice(i+1).forEach(v=>{
   const d=signed(u.a-v.a),step=(13.6-Math.abs(d))/2;
   if(step>0){u.a+=Math.sign(d||1)*step;v.a-=Math.sign(d||1)*step}
  }));
  for(const {l,a,i} of dots){
   const [x,y]=xy(a,144);
   svg+=line(l,116,a,144,i===idx?'axis':'leader')+`<circle cx="${xy(l,116)[0]}" cy="${xy(l,116)[1]}" r="2.6" class="exact"/>`;
   svg+=`<g data-dot="${i}" class="glyph ${i===idx?'selected':''}" transform="translate(${x} ${y})"><title>${name[i]} · ${title(ch,i)}</title><circle r="16"/><text y="1">${icon[i]}</text></g>`;
  }
  return svg+'</svg>';
 }
 if(preview)return wheel(birth,0);
 readChart(sky,profile,context);
 $('bigThree').innerHTML=[0,1,16].map(i=>{const s=Math.floor(birth.x[i]/30);return `<a href="#p${i}">${miniStar(s)}<span>${name[i]}</span><b>${zodiac[s]}</b></a>`}).join('');

 // The wheel shows where a planet stands. Its reading has one place in the report.
 $('natal').innerHTML=`<div class="skygrid"><div class="orbit"></div><div class="readingbox"><label>${t('Gezegen veya nokta','Planet or point')}<select id="planet">${options(name.slice(0,18),0)}</select></label><div class="explain" aria-live="polite"></div></div></div>
  <p class="wheelkey"><span>━</span> ${t('Zorlayan açı','Challenging aspect')} · <span>━</span> ${t('Destekleyen açı','Supporting aspect')} · ${t('Çemberdeki bir sembole dokun','Tap a symbol on the wheel')}</p>`;
 const pick=$('planet');
 function render(){
  const i=+pick.value,target=i===17?'work':[0,1,2,3,4,6,16].includes(i)?'p'+i:'';
  const met=(i===11?birth.aspects.filter(([,b])=>b===10).map(([a,b,k])=>[a,11,180-k]):birth.aspects.filter(([a,b])=>a===i||b===i)).slice(0,6);
  $('natal').querySelector('.orbit').innerHTML=wheel(birth,i);
  $('natal').querySelector('.explain').innerHTML=`<strong>${name[i]} · ${zodiac[Math.floor(birth.x[i]/30)]}</strong><p>${roleReading(i,en)}</p><small class="cap">${areas[birth.h[i]-1]} · ${house(birth.h[i])}</small>${target?`<a class="jump" href="#${target}">${t('Yorumunu oku','Read about it')} ↓</a>`:''}${met.length?`<div class="miniangles">${met.map(([a,b,k])=>`<button data-dot="${a===i?b:a}">${name[a===i?b:a]} · ${kinds[k]}</button>`).join('')}</div>`:''}`;
 }
 pick.onchange=render;
 $('natal').onclick=e=>{const el=e.target.closest('[data-dot]');if(el){pick.value=el.dataset.dot;render();if(el.tagName==='BUTTON')pick.focus({preventScroll:true})}};
 render();

 // Birthdays. The list is drawn once at first with the subject alone, then with the meetings of each year.
 const present=Math.max(0,solar.findIndex(ch=>ch.year>=profile.start));
 let years=[];
 function drawYears(turns,marks){
  const kept=$('year')?.value??present;
  years=yearRows(solar,turns?.own||[],turns?ownTurns(turns,birth,ageAt):[],marks||[],birth,profile.start,context);
  const option=(ch,i)=>`<option value="${i}">${ch.year} · ${ch.age}${t(' yaş',' years old')}${years[i].mark?' · '+t('kırılma','turning point'):''}</option>`;
  const group=(title,past)=>{const list=solar.map((ch,i)=>years[i].past===past?option(ch,i):'').join('');return list&&`<optgroup label="${title}">${list}</optgroup>`};
  const row=(ch,i)=>`<button data-year="${i}"${years[i].mark?' class="mark"':''}><b>${ch.year} · ${ch.age}</b><span>${years[i].title}</span></button>`;
  const rows=past=>solar.map((ch,i)=>years[i].past===past?row(ch,i):'').join('');
  const chip=(ch,i)=>`<button type="button" data-pick="${i}" title="${years[i].title}" class="${(years[i].past?'gone':'')+(years[i].mark?' mark':'')}"><b>${ch.year}</b><span>${ch.age}${t(' yaş','')}</span></button>`;
  $('returns').innerHTML=`<div class="skytools yearpick"><button type="button" class="round" id="yearBack" aria-label="${t('Önceki yıl','Previous year')}">${arrow('m15 5-7 7 7 7')}</button><label><span class="unseen">${t('Yıl','Year')}</span><select id="year">${group(t('Bu yıl ve sonrası','This year and later'),false)+group(t('Yaşadığın yıllar','Years you have lived'),true)}</select></label><button type="button" class="round" id="yearOn" aria-label="${t('Sonraki yıl','Next year')}">${arrow('m9 5 7 7-7 7')}</button><div class="yearstrip">${solar.map(chip).join('')}</div></div><div id="yearText"></div>
  <details class="more"><summary>${t('Önündeki yılları bir arada gör','See the years ahead together')}</summary><div class="rows">${rows(false)}</div></details>${present?`
  <details class="more"><summary>${t('Yaşadığın yılları bir arada gör','See the years you have lived')}</summary><div class="rows">${rows(true)}</div></details>`:''}`;
  $('year').value=kept;$('year').onchange=renderYear;renderYear();
  for(const [id,step] of [['yearBack',-1],['yearOn',1]])$(id).onclick=()=>pickYear(+$('year').value+step);
 }
 const arrow=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
 function pickYear(i){if(!solar[i])return;$('year').value=i;renderYear();soften($('yearText'))}
 function renderYear(){
  const i=+$('year').value,ch=solar[i],strip=$('returns').querySelector('.yearstrip'),chip=strip.children[i];
  for(const b of strip.children)b.setAttribute('aria-pressed',b===chip);
  strip.scrollTo({left:chip.offsetLeft-(strip.clientWidth-chip.offsetWidth)/2});
  $('yearBack').disabled=!i;$('yearOn').disabled=i===solar.length-1;
  $('yearText').innerHTML=years[i].html+`<details class="more"><summary>${ch.year} ${t('yılının haritası','chart')}</summary>${wheel(ch,0)}<small>${display(ch.city)} · ${date(ch.date)} · ASC ${degree(ch.x[16])} · MC ${degree(ch.x[17])}</small></details>`;
 }
 $('returns').onclick=e=>{
  const r=e.target.closest('[data-year]'),chip=e.target.closest('[data-pick]');
  if(chip)pickYear(+chip.dataset.pick);
  if(r){$('year').value=r.dataset.year;renderYear();$('yillar').scrollIntoView();$('year').focus({preventScroll:true})}
  visit(e);
 };
 function visit(e){
  const go=e.target.closest('[data-goto]'),el=go&&document.querySelector(`[data-turn="${go.dataset.goto}"]`);
  if(el)reach(el);
 }
 $('lifeline').onclick=visit;

 const ageAt=d=>moment.tz(d,'YYYY-MM-DD HH.mm',profile.base.zone).tz(profile.home.zone).diff(moment.tz(profile.ms,profile.home.zone),'years');
 drawYears();
 if(solar[0].year>profile.start)$('yearIntro').textContent+=' '+t('Bu yorumlar yetişkin hayatını anlattığı için on sekiz yaşından başlar.','These readings describe adult life, so they begin at the age of eighteen.');
 const waiting=`<p>${t('Yaş dönemlerin hesaplanıyor…','Calculating your periods…')}</p>`;
 $('timeline').innerHTML=waiting;$('trRows').textContent=t('Hesaplanıyor…','Calculating…');

 // Cities
 const cities=Object.keys(places),axes=['MC','IC','ASC','DSC'];
 function at(ch,i,lat){
  const [ra,dec]=ch.eq[i],u=-Math.tan(lat*rad)*Math.tan(dec*rad),mc=ra-ch.gst;
  const h=Math.abs(u)<=1?Math.acos(u)/rad:NaN;
  return [mc,mc+180,mc-h,mc+h].map(signed);
 }
 const nearest=(ch,lat,lon)=>ch.eq.flatMap((_,i)=>at(ch,i,lat).map((x,k)=>({i,k,x,d:Math.abs(signed(lon-x))}))).filter(v=>Number.isFinite(v.x)).sort((a,b)=>a.d-b.d);
 let chosen={j:0,i:0,k:0};
 $('themes').innerHTML=`<div class="skytools one"><label>${t('Konu','Topic')}<select id="topic">${options(themes.map(([v])=>v.split('|')[+en]),0)}</select></label></div><div id="picks" class="rows"></div><button type="button" id="shareCities" class="shareCities">${t('Şehir kartını paylaş','Share top cities card')}</button>`;
 $('atlas').innerHTML=`<div id="cityReading"></div><div id="carto"></div><div class="skytools one"><label>${t('Başka bir şehir seç','Choose another city')}<select id="skyCity">${cities.map((city,i)=>[display(city),i]).sort((a,b)=>a[0].localeCompare(b[0],en?'en':'tr')).map(([v,i])=>`<option value="${i}">${v}</option>`).join('')}</select></label></div>`;
 const row=({j,i,k,d})=>`<button data-city="${j}" data-body="${i}" data-line="${k}"${j===chosen.j&&i===chosen.i&&k===chosen.k?' aria-current="true"':''}><b>${display(cities[j])}</b><span>${strength(d,t)}</span></button>`;
 const find=(j,i,k)=>nearest(birth,...places[cities[j]]).find(l=>l.i===i&&l.k===k);
 function renderPicks(){$('picks').innerHTML=cityMatches(+$('topic').value,{cities,places,birth,nearest}).filter((m,n)=>n<3||n<5&&m.d<=10).map(row).join('')}
 $('shareCities').onclick=()=>{
  const ti=+$('topic').value,topicName=themes[ti][0].split('|')[+en];
  const top=cityMatches(ti,{cities,places,birth,nearest}).slice(0,3);
  if(!top.length)return;
  const list=top.map(m=>display(cities[m.j])).join(' · '),best=top[0];
  openCustomCard({
   kicker:t('Bana iyi gelen şehirler','Cities that suit me')+' · '+topicName,
   title:list,
   text:t(`Haritama göre ${topicName.toLocaleLowerCase('tr')} konusunda en güçlü şehirlerim: ${list}. `,`According to my chart, my strongest cities for ${topicName.toLowerCase()} are ${list}. `)+cityReading(best.i,best.k,best.d,context),
   figure:'pin',tone:'air',mood:'wow'
  });
 };
 function show(next){
  chosen=next;renderPicks();$('skyCity').value=chosen.j;
  const {j,i,k}=chosen,city=cities[j],[lat,lon]=places[city],best=find(j,i,k);
  $('cityReading').innerHTML=`<h3>${display(city)}</h3><small>${strength(best.d,t)} · ${lineLabel(i,k,context)}</small><p>${cityReading(i,k,best.d,context)}</p><p>${personal(birth,rel[j],i,context)}</p>`;
  let grid='',paths='';
  for(let q=-150;q<=150;q+=30)grid+=`M${q},-80V70`;
  for(let q=-60;q<=60;q+=30)grid+=`M-180,${q}H180`;
  for(let q=0;q<4;q++){
   let path='',old=NaN;
   for(let l=-70;l<=80;l+=.25){
    const x=at(birth,i,l)[q];
    if(isFinite(x))path+=(Math.abs(x-old)<180?'L':'M')+x.toFixed(2)+','+(-l);
    old=x;
   }
   paths+=`<path class="geo${q}" d="${path}"/>`;
  }
  const others=nearest(birth,lat,lon).filter(l=>l.i!==i||l.k!==k).slice(0,3);
  $('carto').innerHTML=`<div class="geo"><svg viewBox="-180 -80 360 150" role="img" aria-label="${display(city)} · ${name[i]}"><rect x="-180" y="-80" width="360" height="150" fill="#142336"/><path d="${sky.coast}" fill="#425c70" fill-rule="evenodd"/><path d="${grid}" stroke="#cce2f5" stroke-opacity=".21" stroke-width=".3" fill="none"/><g fill="none">${paths}</g><circle cx="${lon}" cy="${-lat}" r="2.8" fill="#fff" stroke="#111d2a" stroke-width="1.2"/></svg>
    <div class="geokey"><b>● ${display(city)}</b> ${t(['Meslek','Yuva','Kimlik','İlişki'],['Career','Home','Identity','Relationship']).map((a,q)=>`<span class="geo${q}">━ ${a}</span>`).join('')}</div></div>
   <h4>${display(city)} ${t('şehrinin öne çıkardığı öteki yanların','brings out these sides too')}</h4><div class="rows">${others.map(l=>`<button data-city="${j}" data-body="${l.i}" data-line="${l.k}"><b>${lineLabel(l.i,l.k,context)}</b><span>${strength(l.d,t)}</span></button>`).join('')}</div>
   <details class="tech"><summary>${t('Hesap ayrıntısı','Calculation details')}</summary>${name[i]} ${axes[k]} · ${num(best.d)}° ${t('boylam farkı','longitude difference')} · ${num(Math.abs(lat))}° ${lat<0?t('G','S'):t('K','N')}, ${num(Math.abs(lon))}° ${lon<0?t('B','W'):t('D','E')}</details>`;
 }
 const fromRow=e=>{const r=e.target.closest('[data-city]');if(!r)return;show({j:+r.dataset.city,i:+r.dataset.body,k:+r.dataset.line});$('cityReading').scrollIntoView({block:'nearest'})};
 $('picks').onclick=fromRow;$('carto').onclick=fromRow;
 const first=()=>{const [m]=cityMatches(+$('topic').value,{cities,places,birth,nearest});show(m)};
 $('topic').onchange=first;
 $('skyCity').onchange=()=>{const j=+$('skyCity').value,l=nearest(birth,...places[cities[j]])[0];show({j,i:l.i,k:l.k})};
 first();

 // The card at the top leads to the year and the period it names.
 $('nowCard').onclick=e=>{
  const yr=e.target.closest('[data-year]');
  if(yr){$('year').value=yr.dataset.year;renderYear();$('yillar').scrollIntoView();$('year').focus({preventScroll:true});return}
  visit(e);
 };

 const fill=(list,turns)=>{
  events.splice(0,events.length,...list);
  $('trRows').innerHTML=list.filter(([d])=>+d.slice(0,4)>=profile.start).map(([d,p,k,r])=>`<div class="transit"><b>${date(d)}</b><span>${name[p]} – ${name[k]}${r?' ℞':''}</span><small>${t('Yaş','Age')} ${ageAt(d)}</small></div>`).join('')||t('Bu aralıkta geçiş yok.','No transits in this range.');
  const today=new Date().toISOString().slice(0,10),alive=ageAt(today+' 12.00')<=100;
  const rows=periodRows(list,turns,birth,ageAt,context,{today:alive?today:'',from:profile.start});
  $('windows').innerHTML=rows.windows;
  $('timeline').innerHTML=rows.timeline;
  lifeLine($('lifeline'),rows.marks,ageAt,alive?ageAt(today+' 12.00'):0,t);
  drawYears(turns,rows.marks);
  const cardHtml=nowCard({solar,present,years,marks:rows.marks,today:alive?today:'',ageAt,c:context});
  if(cardHtml){$('nowCard').innerHTML=cardHtml;$('nowCard').hidden=false}
 };
 // The page restores the same reading after a change of language.
 fill.city=()=>chosen;fill.show=show;
 return fill;
}
