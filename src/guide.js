import {terms,aspectReport} from './evidence.js';
import {annual,placement,readChart} from './analysis.js';
import {en} from './language.js';
const $=id=>document.getElementById(id);
export function skyGuide(sky,profile,preview=false){
 const {natal,rel,solar,places,events}=sky, birth=natal[1];
 const display=city=>en?({Atina:'Athens',Barselona:'Barcelona',Lizbon:'Lisbon',Londra:'London',Münih:'Munich',Singapur:'Singapore',Varşova:'Warsaw',Viyana:'Vienna',Zürih:'Zurich'})[city]||city:city;
 const context=terms(en);
 const {name,zodiac,kinds,t,house,degree,dm,num}=context;
 const icon=['☉','☽','☿','♀','♂','♃','♄','♅','♆','♇','☊','☋','⚷','⚸','⊗','Vx','AS','MC'];
 const options=(items,start)=>items.map((x,i)=>`<option value="${i}" ${i===start?'selected':''}>${x}</option>`).join('');
 const wrap=x=>(x%360+360)%360, signed=x=>wrap(x+180)-180, rad=Math.PI/180;
 const date=x=>x.slice(0,10)+' · '+x.slice(11).replace('.',':');
 const title=(ch,i,hs)=>degree(ch.x[i])+(ch.v[i]<0?' ℞':'')+' · '+house(ch[hs][i]);
 function wheel(ch,idx,hs){
  const asc=ch.x[16], c=hs==='h'?ch.c:zodiac.map((_,i)=>wrap(Math.floor(asc/30)*30+i*30));
  const xy=(a,r)=>[-Math.cos((a-asc)*rad)*r,Math.sin((a-asc)*rad)*r].map(x=>+x.toFixed(2));
  const txt=(a,r,t,cls)=>{
   const [x,y]=xy(a,r),rot=cls.startsWith('sign')?wrap(360+asc-a)%180-90:0;
   return `<text class="${cls}" x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})">${t}</text>`;
  };
  const line=(a,r,b,s,cls)=>`<path class="${cls}" d="M${xy(a,r)}L${xy(b,s)}"/>`;
  let svg=`<svg viewBox="-246 -246 492 492" class="wheel" role="img" aria-label="${display(ch.city)}, ${date(ch.date)} · ${name[idx]} · ${title(ch,idx,hs)}"><circle r="224" class="zband"/><circle r="191" class="paper"/>`;
  for(let i=0;i<360;i+=5)svg+=line(i,191,i,i%30?i%10?187:183:224,'tick');
  zodiac.forEach((t,i)=>{
   const angle=i*30+15;
   svg+=txt(angle,207,t,'sign'+(i===Math.floor(ch.x[idx]/30)?' chosen':''));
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
   svg+=`<g data-dot="${i}" class="glyph ${i===idx?'selected':''}" transform="translate(${x} ${y})"><title>${name[i]} · ${title(ch,i,hs)}</title><circle r="16"/><text y="1">${icon[i]}</text></g>`;
  }
  return svg+'</svg>';
 }

 if(preview)return wheel(birth,0,'h');
 const hours=natal.map(c=>c.date.slice(11));
 readChart(sky,profile,context);
 const years=solar.map(ch=>annual(ch,context));
 const annualTable=$('annualNotes');
 annualTable.innerHTML=`<details><summary>${t('31 yılın tümünü karşılaştır','Compare all 31 years')}</summary>`+years.map(([year,label,comment])=>`<p><b>${year} · ${label}</b><br>${comment}</p>`).join('')+'</details>';
 function chartUI(id,charts,labels,initial,focus,desc){
  const host=$(id);
  host.innerHTML=`<div class="skytools"><label>${labels[0]}<select id="${id}Select">${options(labels.slice(1),initial)}</select></label><label>${t('Ev sistemi','House system')}<select class="sys"><option value="h">Placidus</option><option value="w">${t('Tam burç','Whole sign')}</option></select></label></div>
   <div class="skygrid"><div class="orbit"></div><div class="readingbox">
    <label>${t('Gösterge','Body or point')}<select class="planet">${options(name.slice(0,18),focus)}</select></label>
    <div class="explain" aria-live="polite"></div></div></div>
    <div class="wheelkey">${t('Sembol seçerek incele','Select a symbol')} · <span>━</span> ${t('Kare ve karşıtlık','Square and opposition')} · <span>━</span> ${t('Diğer açılar','Other aspects')} · ℞ ${t('Görünür geri hareket','Apparent retrograde motion')}</div>
    <div class="note"></div><details><summary>${t('Konumlar ve 12 ev başlangıcı','Positions and 12 house cusps')}</summary><div class="positions"></div></details>`;
  const get=q=>host.querySelector(q), pick=get('#'+id+'Select'), sys=get('.sys'),planet=get('.planet');
  function render(){
   const ch=charts[+pick.value],i=+planet.value,hs=sys.value,h=ch[hs][i],l=ch.x[i];
   const asp=i===11?ch.aspects.filter(([,b])=>b===10).map(([a,b,ang,e,m])=>[a,11,180-ang,e,m]):ch.aspects.filter(([a,b])=>a===i||b===i);
   get('.orbit').innerHTML=wheel(ch,i,hs);
   sys.options[0].textContent=ch.fallback?'Porphyry':'Placidus';
   const nearest=asp.find(([,p])=>p<10)||asp[0];
   const chart=hs==='w'?{...ch,h:ch.w}:ch;
   const related=nearest?`<details><summary>${t('Açı ayrıntısı','Aspect details')}</summary>${aspectReport(chart,nearest,context)}</details>`:'';
   const msg=placement(ch,i,hs,context)+related;
   get('.explain').innerHTML=`<small>${display(ch.city)} · ${date(ch.date)}</small><strong>${title(ch,i,hs)}</strong><div>${msg}</div><div class="miniangles">${asp.map(([a,b,ang,e])=>`<button data-dot="${a===i?b:a}">${name[a===i?b:a]} · ${kinds[ang]} <small>${dm(e)}</small></button>`).join('')||`<small>${t('Bu seçimde gösterilen bir açı yok.','No aspects for this selection.')}</small>`}</div>`;
   get('.note').innerHTML=desc(ch,+pick.value,hs);
   get('.positions').innerHTML=`<div class="values">${ch.x.map((x,j)=>`<div><b>${name[j]}</b> ${title(ch,j,hs)}</div>`).join('')}</div><div class="values">${ch.c.map((x,j)=>`<div><b>${house(j+1)}</b> ${degree(hs==='h'?x:Math.floor(ch.x[16]/30)*30+30*j)}</div>`).join('')}</div>`;
  }
  host.onchange=render;
  host.onclick=e=>{const el=e.target.closest('[data-dot]');if(el){planet.value=el.dataset.dot;render();if(el.tagName==='BUTTON')planet.focus({preventScroll:true})}};
  render();
  return pick;
 }

 chartUI('natal',natal,[t('Doğum saati','Birth time'),hours[0]+' · '+t('10 dakika önce','10 min earlier'),hours[1]+' · '+t('Doğum','Birth'),hours[2]+' · '+t('10 dakika sonra','10 min later')],1,2,(ch,index,hs)=>{
  const moved=name.slice(0,14).map((n,i)=>ch[hs][i]!==birth.h[i]?n+' '+birth.h[i]+' → '+ch[hs][i]:'').filter(Boolean);
  return `<b>ASC</b> ${degree(ch.x[16])} &nbsp; <b>MC</b> ${degree(ch.x[17])}<br>${moved.length?t('Ana hesaba göre ev değişimleri','House changes from baseline')+' · '+moved.join(' · '):t('İlk 14 göstergenin evi aynı.','The first 14 placements keep their houses.')}`;
 });
 $('angles').innerHTML=`<div class="skytools"><label>${t('Açıları süz','Filter aspects')}<select id="angleFilter"><option value="all">${t('Bütün göstergeler','All points')}</option><option value="main">${t('On ana gökcismi','Ten main bodies')}</option>${options(name.slice(0,18),-1)}</select></label></div><div id="angleRows"></div>`;
 function renderAngles(){
  const f=$('angleFilter').value,rows=+f===11?birth.aspects.filter(([,b])=>b===10).map(([a,b,ang,e,m])=>[a,11,180-ang,e,m]):birth.aspects.filter(([a,b])=>f==='all'||(f==='main'?b<10:a===+f||b===+f));
  $('shapeNotes').hidden=f!=='all'&&f!=='main';
  const ids=new Set(rows.map(([a,b])=>a+'-'+b));
  for(const el of $('aspectNotes').children)el.hidden=!ids.has(el.dataset.pair);
  const points=rows.filter(([,b])=>b>=10);
  $('pointNotes').innerHTML=points.length?`<details${f==='all'?'':' open'}><summary>${t('Eksenler ve yardımcı noktalar','Angles and additional points')} · ${points.length}</summary>${points.map(r=>aspectReport(birth,r,context)).join('')}</details>`:'';
  $('angleRows').innerHTML=`<small>${rows.length} ${t('açı · Artan sapma','aspects · Increasing orb')} · ${hours[1]}</small>`+rows.map(([a,b,ang,e,m])=>`<div class="angle"><b>${name[a]} – ${name[b]}</b><span>${kinds[ang]} ${ang}°</span><span>${dm(e)}</span><small>${m>0?t('Yaklaşan','Applying'):m<0?t('Ayrılan','Separating'):t('Sabit nokta','Fixed point')}</small></div>`).join('')+(rows.length?'':t('Bu sınırlar içinde açı yok.','No aspects within these orbs.'));
 }
 $('angleFilter').onchange=renderAngles;renderAngles();

 chartUI('returns',solar,[profile.base.city+' · '+t('Güneş dönüş haritası','Solar return'),...solar.map(c=>c.year+' · '+c.age+t(' yaşında',' years'))],0,0,(ch,i,hs)=>
  `<b>${ch.year} · ${annual(ch,context,hs)[1]}</b><br>${annual(ch,context,hs)[2]}`);
 const pairs=Object.fromEntries(['5-19','5-20','6-6','6-16','6-17','5-5','5-3','5-17','5-18','7-16','7-17','9-17'].map(k=>[k,k.split('-').map(i=>name[i]).join(' → ')]));
 $('transits').innerHTML=`<div class="skytools"><label>${t('Geçiş konusu','Transit pair')}<select id="trFilter"><option value="">${t('Tüm geçişler','All transits')}</option>${Object.entries(pairs).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select></label></div><div id="trRows"></div>`;
 const ageAt=d=>moment.tz(d,'YYYY-MM-DD HH.mm',profile.base.zone).tz(profile.home.zone).diff(moment.tz(profile.ms,profile.home.zone),'years');
 function renderTransit(){
  const f=$('trFilter').value;if(!events.length){$('trRows').textContent=t('Geçiş hesabı sürüyor…','Calculating transits…');return}
  $('trRows').innerHTML=events.filter(([,p,k])=>!f||f===p+'-'+k).map(([d,p,k,r])=>`<div class="transit"><b>${date(d)}</b><span>${name[p]} – ${name[k]} ${r?'℞':''}</span><small>${t('Yaş','Age')} ${ageAt(d)}</small></div>`).join('');
 }
 $('trFilter').onchange=renderTransit;$('trFilter').disabled=true;renderTransit();
 const cities=Object.keys(places);

 const placePick=chartUI('relocate',rel,[t('Haritanın taşındığı şehir','Relocation city'),...cities.map(display)],1,0,(ch,i,hs)=>{
  const diff=name.slice(0,10).map((n,j)=>ch[hs][j]!==birth[hs][j]?n+' '+birth[hs][j]+' → '+ch[hs][j]:'').filter(Boolean);
  return `<b>ASC</b> ${degree(ch.x[16])} &nbsp; <b>MC</b> ${degree(ch.x[17])}<br>${diff.length?t('Doğum yerine göre ev değişimleri','Changes from birthplace')+' · '+diff.join(' · '):t('On gökcisminin evleri değişmiyor.','All ten placements retain their houses.')}`;
 });
 const axes=['MC','IC','ASC','DSC'],topics=t(['üst meridyen','alt meridyen','doğuş','batış'],['upper meridian','lower meridian','rising','setting']);
 function at(ch,i,lat){
  const [ra,dec]=ch.eq[i],u=-Math.tan(lat*rad)*Math.tan(dec*rad),mc=ra-ch.gst;
  const h=Math.abs(u)<=1?Math.acos(u)/rad:NaN;
  return [mc,mc+180,mc-h,mc+h].map(signed);
 }
 function nearest(ch,lat,lon){
  return ch.eq.flatMap((_,i)=>at(ch,i,lat).map((x,k)=>({i,k,x,d:Math.abs(signed(lon-x))}))).filter(v=>Number.isFinite(v.x)).sort((a,b)=>a.d-b.d);
 }
 const nearBy=cities.map(city=>{
  const [lat,lon]=places[city];
  const {i,k,d}=nearest(birth,lat,lon)[0];return {city,i,k,d};
 });
 $('compare').innerHTML=`<details><summary>${t('Her şehrin en yakın hattını karşılaştır','Compare the nearest line for each city')}</summary><p>${t('Doğum saatine göre sıralanır. Bir satıra dokunarak ana haritada incele.','Based on the birth time. Select a row to inspect the map.')}</p>`+nearBy.sort((a,b)=>a.d-b.d).map(({city,i,k,d})=>`<button class="georow" data-city="${cities.indexOf(city)}"><b>${display(city)}</b> ${name[i]} ${axes[k]} <span>${num(d)}${t('° fark','° difference')}</span></button>`).join('')+'</details>';
 $('compare').onclick=e=>{
  const row=e.target.closest('[data-city]');if(!row)return;
  $('skyBody').value='auto';$('mapHour').value=1;$('skyCity').value=row.dataset.city;
  $('atlas').onchange();$('atlas').scrollIntoView();$('skyCity').focus({preventScroll:true});
 };
 const choices=[[[0,0],[5,0],[2,0],[6,0]],[[5,0],[2,2],[2,0],[5,2]],[[3,3],[1,3],[5,3],[0,3]],[[1,1],[3,1],[5,1],[0,1]]];
 $('themes').innerHTML=`<div class="skytools"><label>${t('Hat grubu','Line group')}<select id="topic">${options(t(['MC · Güneş, Jüpiter, Merkür, Satürn','MC / ASC · Jüpiter, Merkür','DSC · Venüs, Ay, Jüpiter, Güneş','IC · Ay, Venüs, Jüpiter, Güneş'],['MC · Sun, Jupiter, Mercury, Saturn','MC / ASC · Jupiter, Mercury','DSC · Venus, Moon, Jupiter, Sun','IC · Moon, Venus, Jupiter, Sun']),0)}</select></label></div><div id="picks"></div>`;
 function picks(){
  const group=choices[+$('topic').value];
  const hits=cities.map((city,j)=>({j,city,line:nearest(birth,...places[city]).find(l=>group.some(([i,k])=>i===l.i&&k===l.k))})).filter(r=>r.line).sort((a,b)=>a.line.d-b.line.d);
  $('picks').innerHTML=hits.slice(0,3).map(({j,city,line:{i,k,d}})=>`<button class="citypick" data-city="${j}" data-body="${i}"><b>${display(city)} · ${name[i]} ${axes[k]}</b><span>${num(d)}°</span><small>${house(rel[j].h[i])}</small></button>`).join('')+'<small>'+t('Uygulamanın seçtiği hatlar','Editorial line selection')+' · '+group.map(([i,k])=>name[i]+' '+axes[k]).join(', ')+'</small>';
 }
 $('topic').onchange=picks;picks();
 $('picks').onclick=e=>{const r=e.target.closest('[data-city]');if(!r)return;$('skyCity').value=r.dataset.city;$('skyBody').value=r.dataset.body;$('mapHour').value=1;$('atlas').onchange()};
 $('atlas').innerHTML=`<div class="skytools"><label>${t('Şehir','City')}<select id="skyCity">${options(cities.map(display),1)}</select></label><label>${t('Gökyüzü hatları','Planetary lines')}<select id="skyBody"><option value="auto">${t('En yakın hattı izle','Follow nearest line')}</option>${options(name.slice(0,10),-1)}</select></label><label>${t('Doğum saati','Birth time')}<select id="mapHour">${options(hours,1)}</select></label></div><div id="carto"></div><div id="cityReading"></div>`;
 function renderMap(){
  const city=cities[+$('skyCity').value],[lat,lon]=places[city],ch=natal[+$('mapHour').value];
  const lines=nearest(ch,lat,lon), choice=$('skyBody').value,i=choice==='auto'?lines[0].i:+choice;
  const lineRows=lines.filter(l=>l.i===i), best=lineRows[0];
  let grid='', paths='';
  for(let k=-150;k<=150;k+=30)grid+=`M${k},-80V70`;
  for(let k=-60;k<=60;k+=30)grid+=`M-180,${k}H180`;
  for(let k=0;k<4;k++){
   let path='',old=NaN;
   for(let l=-70;l<=80;l+=.25){
    const x=at(ch,i,l)[k];
    if(isFinite(x))path+=(Math.abs(x-old)<180?'L':'M')+x.toFixed(2)+','+(-l);
    old=x;
   }
   paths+=`<path class="geo${k}" d="${path}"/>`;
  }
  const earth=`<rect x="-180" y="-80" width="360" height="150" fill="#142336"/><path d="${sky.coast}" fill="#425c70" fill-rule="evenodd"/><path d="${grid}" stroke="#cce2f5" stroke-opacity=".21" stroke-width=".3" fill="none"/><g fill="none">${paths}</g>`;
  $('cityReading').innerHTML=`<p>${display(city)} · ${name[i]} · ${axes[best.k]} · ${num(best.d)}°</p>`;
  const marker=(r)=>`<circle cx="${lon}" cy="${-lat}" r="${r}" fill="#fff" stroke="#111d2a" stroke-width="${r/2}"/>`;
  const geo=x=>num(Math.abs(x))+'° '+(x<0?t('B','W'):t('D','E'));
  $('carto').innerHTML=`<div class="geo"><svg viewBox="-180 -80 360 150" role="img" aria-label="${display(city)} · ${name[i]} ${t('hatları','lines')}">${earth}${marker(2.5)}</svg>
    <div class="geokey"><b>● ${display(city)}</b> ${axes.map((a,j)=>`<span class="geo${j}">━ ${a}</span>`).join('')}</div></div>
   <div class="closemap"><svg viewBox="${Math.max(-180,Math.min(140,lon-20))} ${Math.min(42,Math.max(-80,-lat-14))} 40 28" role="img" aria-label="${display(city)}${t(' çevresi, 40 boylam derecesi',' area, 40 degrees of longitude')}">${earth}${marker(.8)}</svg>
   <div><b>${display(city)} · ${name[i]} ${axes[best.k]}</b><br>${num(best.d)}° ${t('boylam farkı','longitude difference')} · ${topics[best.k]}<br><small>${t('Yakın görünüm 40° · Haritadaki beyaz nokta şehir merkezi.','Detail 40° · White dot marks the city centre.')}</small></div></div>
   <details><summary>${name[i]}${t(' hatlarının bu enlemdeki boylamları',' lines at this latitude')}</summary>${lineRows.map(({k,x,d})=>`<div class="georow"><b>${axes[k]}</b> ${geo(x)} <span>${num(d)}${t('° fark','° difference')}</span></div>`).join('')}</details>
   <b>${display(city)}${t(' için en yakın üç hat',' · three closest lines')}</b>${lines.slice(0,3).map(({i,k,x,d})=>`<button class="georow" data-line="${i}"><b>${name[i]} ${axes[k]}</b> ${geo(x)} <span>${num(d)}${t('° fark','° difference')}</span></button>`).join('')}
   <small>${t('Şehir','City')} ${num(Math.abs(lat))}° ${lat<0?t('G','S'):t('K','N')} · ${geo(lon)}. ${t('On gökcismi ve dört hat tarandı. Yakınlık, yaşam kalitesini ölçmez.','Ten bodies and four lines per body. Proximity does not measure quality of life.')}</small>`;
 }
 $('atlas').onchange=()=>{
  placePick.value=$('skyCity').value;
  placePick.dispatchEvent(new Event('change',{bubbles:true}));renderMap();
 };
 $('atlas').onclick=e=>{const row=e.target.closest('[data-line]');if(row){$('skyBody').value=row.dataset.line;renderMap();$('skyBody').focus({preventScroll:true});$('atlas').scrollIntoView()}};
 placePick.onchange=()=>{$('skyCity').value=placePick.value;renderMap()};
 renderMap();
 $('natal').insertAdjacentHTML('beforebegin','<div id="bigThree">'+[0,1,16].map(i=>'<button data-key="'+i+'"><span>'+name[i]+'</span><b>'+degree(birth.x[i])+'</b></button>').join('')+'</div>');
 $('bigThree').onclick=e=>{
  const btn=e.target.closest('button');if(!btn)return;
  $('natalSelect').value=1;
  const p=$('natal').querySelector('.planet');
  p.value=btn.dataset.key;p.dispatchEvent(new Event('change',{bubbles:true}));
  $('natal').scrollIntoView({block:'nearest'});
 };

 return (list)=>{
  events.splice(0,events.length,...list);$('trFilter').disabled=false;
  $('trCount').textContent=list.length+t(' temas',' contacts');
  for(const op of [...$('trFilter').options])if(op.value&&!list.some(([,p,k])=>op.value===p+'-'+k))op.remove();
  if(!list.length)$('trRows').textContent=t('Bu aralıkta seçili temas yok.','No selected contacts in this period.');else renderTransit();
  const byTarget=Object.entries(pairs).map(([key,label])=>{
   const dates=list.filter(([,p,k])=>key===p+'-'+k);
   return dates.length?`<p><b>${label}</b><br>${dates.map(([d])=>date(d)+' ('+t('yaş','age')+' '+ageAt(d)+')').join('<br>')}</p>`:'';
  });
  $('windows').innerHTML=byTarget.slice(0,2).join('');
  $('timeline').innerHTML=byTarget.slice(2).join('');
 };
}
