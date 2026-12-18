import {readChart,reading,yearly,cityReading} from './reading.js';
const $=id=>document.getElementById(id);
export function skyGuide(sky,profile,preview=false){
 const {natal,rel,solar,places,events}=sky, birth=natal[1];
 const name='Güneş Ay Merkür Venüs Mars Jüpiter Satürn Uranüs Neptün Plüton Kuzey•düğümü Güney•düğümü Kiron Lilith Şans•noktası Vertex Yükselen Tepe•noktası Alçalan'.split(' ').map(t=>t.replace('•',' '));
 const zodiac='Koç Boğa İkizler Yengeç Aslan Başak Terazi Akrep Yay Oğlak Kova Balık'.split(' ');
 const icon=['☉','☽','☿','♀','♂','♃','♄','♅','♆','♇','☊','☋','⚷','⚸','⊗','Vx','AS','MC'];
 const kinds={0:'Kavuşum',60:'Altmışlık',90:'Kare',120:'Üçgen',180:'Karşıtlık'};
 const key=['Kendini ortaya koyma','Güven ve yakınlık','Düşünme ve iletişim','İlişki ve değerler','Harekete geçme','Gelişim ve öğretme','Sınır ve sorumluluk','Yenilik ve bağımsızlık','Hayal gücü','Güç ve dönüşüm','Yeni bir yön','Tanıdık alışkanlık','Hassasiyet ve öğrenme','Söylenmeyen istek','Rahatlık ve kaynaklar','Karşılaşmalar','İlk yaklaşım','Kamusal rol'];
 const mode=['ilk adımı atmak','istikrar aramak','farklı yollar denemek','kollayıp korumak','kendini göstermek','ayrıntıları düzeltmek','denge gözetmek','derine inmek','ufku genişletmek','yapı kurmak','alışılmışı sorgulamak','bağ kurmak'];
 const area=['benlik ve duruş','para ve özdeğer','iletişim ve yakın çevre','ev ve kökler','oyun, flört ve yaratıcılık','günlük emek ve alışkanlıklar','eş ve ortaklık','ortak kaynaklar ve mahremiyet','yurt dışı ve yüksek öğrenim','meslek ve görünürlük','arkadaşlar ve topluluk','yalnızlık ve dinlenme'];
 const options=(items,start)=>items.map((x,i)=>`<option value="${i}" ${i===start?'selected':''}>${x}</option>`).join('');
 const wrap=x=>(x%360+360)%360, signed=x=>wrap(x+180)-180, rad=Math.PI/180;
 const num=n=>n.toFixed(2).replace('.',','), pad=n=>String(n).padStart(2,'0');
 const dm=x=>{const m=Math.round(x*60);return Math.floor(m/60)+'°'+pad(m%60)+'′'};
 function degree(x){const m=Math.round(wrap(x)*60)%21600;return zodiac[Math.floor(m/1800)]+' '+dm((m%1800)/60)}
 const date=x=>x.slice(8,10)+' '+('Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ')[Number(x.slice(5,7))-1])+' '+x.slice(0,4)+' · '+x.slice(11);
 const title=(ch,i,hs)=>degree(ch.x[i])+(ch.v[i]<0?' ℞':'')+' · '+ch[hs][i]+'. ev';
 function wheel(ch,idx,hs){
  const asc=ch.x[16], c=hs==='h'?ch.c:zodiac.map((_,i)=>wrap(Math.floor(asc/30)*30+i*30));
  const xy=(a,r)=>[-Math.cos((a-asc)*rad)*r,Math.sin((a-asc)*rad)*r].map(x=>+x.toFixed(2));
  const txt=(a,r,t,cls)=>{
   const [x,y]=xy(a,r),rot=cls.startsWith('sign')?wrap(360+asc-a)%180-90:0;
   return `<text class="${cls}" x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})">${t}</text>`;
  };
  const line=(a,r,b,s,cls)=>`<path class="${cls}" d="M${xy(a,r)}L${xy(b,s)}"/>`;
  let svg=`<svg viewBox="-246 -246 492 492" class="wheel" role="img" aria-label="${ch.city}, ${date(ch.date)} · ${name[idx]} · ${title(ch,idx,hs)}"><circle r="224" class="zband"/><circle r="191" class="paper"/>`;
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
 const context={name,zodiac,key,mode,area,degree,dm,date,num,title,kinds,wrap};
 readChart(sky,profile,context);
 const years=solar.map(ch=>yearly(ch,context));
 const annualTable=$('annualNotes');
 annualTable.innerHTML='<details><summary>31 yılın tümünü karşılaştır</summary>'+years.map(([year,label,comment])=>`<p><b>${year} · ${label}</b><br>${comment}</p>`).join('')+'</details>';
 function chartUI(id,charts,labels,initial,focus,desc){
  const host=$(id);
  host.innerHTML=`<div class="skytools"><label>${labels[0]}<select id="${id}Select">${options(labels.slice(1),initial)}</select></label><label>Ev sistemi<select class="sys"><option value="h">Placidus</option><option value="w">Tam burç</option></select></label></div>
   <div class="skygrid"><div class="orbit"></div><div class="readingbox">
    <label>Gösterge<select class="planet">${options(name.slice(0,18),focus)}</select></label>
    <div class="explain" aria-live="polite"></div></div></div>
    <div class="wheelkey">Sembol seçerek incele · <span>━</span> Kare ve karşıtlık · <span>━</span> Diğer açılar · ℞ Görünür geri hareket</div>
    <div class="note"></div><details><summary>Konumlar ve 12 ev başlangıcı</summary><div class="positions"></div></details>`;
  const get=q=>host.querySelector(q), pick=get('#'+id+'Select'), sys=get('.sys'),planet=get('.planet');
  function render(){
   const ch=charts[+pick.value],i=+planet.value,hs=sys.value,h=ch[hs][i],l=ch.x[i];
   const asp=i===11?ch.aspects.filter(([,b])=>b===10).map(([a,b,ang,e,m])=>[a,11,180-ang,e,m]):ch.aspects.filter(([a,b])=>a===i||b===i);
   get('.orbit').innerHTML=wheel(ch,i,hs);
   sys.options[0].textContent=ch.fallback?'Porphyry':'Placidus';
   const msg=reading(ch,i,hs,context);
   get('.explain').innerHTML=`<small>${ch.city} · ${date(ch.date)}</small><strong>${title(ch,i,hs)}</strong><div>${msg}</div><div class="miniangles">${asp.map(([a,b,ang,e])=>`<button data-dot="${a===i?b:a}">${name[a===i?b:a]} · ${kinds[ang]} <small>${dm(e)}</small></button>`).join('')||'<small>Bu seçimde gösterilen bir açı yok.</small>'}</div>`;
   get('.note').innerHTML=desc(ch,+pick.value,hs);
   get('.positions').innerHTML=`<div class="values">${ch.x.map((x,j)=>`<div><b>${name[j]}</b> ${title(ch,j,hs)}</div>`).join('')}</div><div class="values">${ch.c.map((x,j)=>`<div><b>${j+1}. ev</b> ${degree(hs==='h'?x:Math.floor(ch.x[16]/30)*30+30*j)}</div>`).join('')}</div>`;
  }
  host.onchange=render;
  host.onclick=e=>{const el=e.target.closest('[data-dot]');if(el){planet.value=el.dataset.dot;render();if(el.tagName==='BUTTON')planet.focus({preventScroll:true})}};
  render();
  return pick;
 }

 chartUI('natal',natal,['Doğum saati',hours[0]+' · 10 dk önce',hours[1]+' · Doğum',hours[2]+' · 10 dk sonra'],1,2,(ch,t,hs)=>{
  const moved=name.slice(0,14).map((n,i)=>ch[hs][i]!==birth.h[i]?n+' '+birth.h[i]+' → '+ch[hs][i]:'').filter(Boolean);
  return `<b>Yükselen</b> ${degree(ch.x[16])} &nbsp; <b>MC</b> ${degree(ch.x[17])}<br>${moved.length?'Ana hesaba göre ev değişimleri · '+moved.join(' · '):'Ay '+ch[hs][1]+'. evde, Neptün '+ch[hs][8]+'. evde. Saati veya ev sistemini değiştirip sonucu karşılaştır.'}`;
 });
 $('angles').innerHTML=`<div class="skytools"><label>Açıları süz<select id="angleFilter"><option value="all">Bütün göstergeler</option><option value="main">On ana gökcismi</option>${options(name.slice(0,18),-1)}</select></label></div><div id="angleRows"></div>`;
 function renderAngles(){
  const f=$('angleFilter').value,rows=+f===11?birth.aspects.filter(([,b])=>b===10).map(([a,b,ang,e,m])=>[a,11,180-ang,e,m]):birth.aspects.filter(([a,b])=>f==='all'||(f==='main'?b<10:a===+f||b===+f));
  $('angleRows').innerHTML=`<small>${rows.length} açı · Sapma küçükten büyüğe · ${hours[1]}</small>`+rows.map(([a,b,ang,e,m])=>`<div class="angle"><b>${name[a]} – ${name[b]}</b><span>${kinds[ang]} ${ang}°</span><span>${dm(e)}</span><small>${m>0?'Yaklaşan':m<0?'Ayrılan':'Sabit nokta'}</small></div>`).join('')+(rows.length?'':'Seçilen sınırlar içinde açı yok.')+(+f===11?'Güney düğümünü seçtiğin için karşı uçtaki açıların eşdeğerlerini görüyorsun.':'');
 }
 $('angleFilter').onchange=renderAngles;renderAngles();

 const chapters=[
 'Kimliğinde neyi kendi kararınla değiştirmek istiyorsun?','Hangi harcama veya beceri sana kalıcı bir değer sağlıyor?','Kime neyi daha açık anlatabilirsin?','Günün sonunda dönmek istediğin evi tarif et.','Takvime sadece keyif için ne koyacaksın?','Hangi günlük işi daha iyi bir yöntemle yapabilirsin?','Kararı tek başına vermek yerine kiminle müzakere edeceksin?','Ortak bir yükü paylaşmak için hangi açık anlaşmaya ihtiyacın var?','Hangi yabancı dil veya eğitim deneyimini yerinde sınayabilirsin?','Hangi işinin sonucunu görünür kılacaksın?','Kimlerle ortak bir proje üreteceksin?','Dinlenebilmek için hangi sorumluluğu bırakacaksın?'];

 chartUI('returns',solar,[profile.base.city+' · Güneş dönüşü',...solar.map(c=>c.year+' · '+c.age+' yaş')],0,0,(ch,i,hs)=>
  `<b>${years[i][0]} · ${years[i][1]}</b><br>${years[i][2]}<br><br><b>Dönüşün sorusu</b> · ${chapters[ch[hs][0]-1]}<br>Güneş ${ch[hs][0]}. evde, Ay ${ch[hs][1]}. evde. Ay’ın alanı ${area[ch[hs][1]-1]}.<br><b>İkincil ilerletim</b> · Doğumdan ${ch.age} gün sonraki Güneş ${degree(ch.progress[0])}, Ay ${degree(ch.progress[1])}.`);
 const pairs={'6-6':'Sorumluluk','6-16':'Kişisel sınırlar','6-17':'Yetki ve görev','5-5':'Eğitim','5-3':'Değerler ve yakınlık','5-17':'Görünürlük','5-18':'Ortaklık','7-16':'Yeni yön','7-17':'Meslekte yenilik','9-17':'Güç ve meslek'};
 $('transits').innerHTML=`<div class="skytools"><label>Geçiş konusu<select id="trFilter"><option value="">Tüm geçişler</option>${Object.entries(pairs).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select></label></div><div id="trRows"></div>`;
 function renderTransit(){
  const f=$('trFilter').value;if(!events.length){$('trRows').textContent='Geçişler hesaplanıyor…';return}
  $('trRows').innerHTML=events.filter(([,p,k])=>!f||f===p+'-'+k).map(([t,p,k,r])=>`<div class="transit"><b>${date(t)}</b><span>${name[p]} – ${name[k]} ${r?'℞':''}</span><small>${pairs[p+'-'+k]}</small></div>`).join('');
 }
 $('trFilter').onchange=renderTransit;$('trFilter').disabled=true;renderTransit();
 const cities=Object.keys(places);
 const placePick=chartUI('relocate',rel,['Haritanın taşındığı şehir',...cities],1,0,(ch,i,hs)=>{
  const diff=name.slice(0,10).map((n,j)=>ch[hs][j]!==birth[hs][j]?n+' '+birth[hs][j]+' → '+ch[hs][j]:'').filter(Boolean);
  return `<b>Yükselen</b> ${degree(ch.x[16])} &nbsp; <b>MC</b> ${degree(ch.x[17])}<br>${diff.length?'Doğum yerine göre ev değişimleri · '+diff.join(' · '):'On ana gökcismi doğum yeriyle aynı evlerde.'}`;
 });
 const axes=['MC','IC','ASC','DSC'],topics=['meslekte görünürlük','ev ve aidiyet','kendini sunma','ortaklıklar'];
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
 $('compare').innerHTML='<details><summary>Her şehrin en yakın hattını karşılaştır</summary><p>Doğum saatine göre sıralanır. Bir satıra dokunarak ana haritada incele.</p>'+nearBy.sort((a,b)=>a.d-b.d).map(({city,i,k,d})=>`<button class="georow" data-city="${cities.indexOf(city)}"><b>${city}</b> ${name[i]} ${axes[k]} <span>${num(d)}° fark</span></button>`).join('')+'</details>';
 $('compare').onclick=e=>{
  const row=e.target.closest('[data-city]');if(!row)return;
  $('skyBody').value='auto';$('mapHour').value=1;$('skyCity').value=row.dataset.city;
  $('atlas').onchange();$('atlas').scrollIntoView();$('skyCity').focus({preventScroll:true});
 };
 const tests=[
 'İş dışındaki kimliğini hangi çevrede gösterebilirsin?', 'Seni evinde hissettirecek üç şey orada ne kadar erişilebilir?', 'Haftada kaç kez yerel dilde gerçekten konuşacaksın?', 'Ortak ilgi duyduğun bir etkinliğin saatini ve maliyetini araştır.', 'Yeni tempoda spor ve dinlenme için kaç akşamın kalır?', 'Hangi ekipte biri sana mentorluk edebilir?', 'İlk altı ayda hangi sorumlulukları tek başına üstleneceksin?', 'Deneme süresinde yön değiştirebilmen için ne gerekli?', 'Orada çalışan birinden hayalindeki sıradan günü doğrulamasını iste.', 'Sana verilen yetkiyle hesap vereceğin sonuçlar dengeli mi?'];
 $('atlas').innerHTML=`<div class="skytools"><label>Şehir<select id="skyCity">${options(cities,1)}</select></label><label>Gökyüzü hatları<select id="skyBody"><option value="auto">En yakın hattı izle</option>${options(name.slice(0,10),-1)}</select></label><label>Doğum saati<select id="mapHour">${options(hours,1)}</select></label></div><div id="carto"></div><div id="cityReading"></div>`;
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
  $('cityReading').innerHTML=cityReading(name[i],axes[best.k],city,rel[+$('skyCity').value],best.d,context);
  const marker=(r)=>`<circle cx="${lon}" cy="${-lat}" r="${r}" fill="#fff" stroke="#111d2a" stroke-width="${r/2}"/>`;
  const geo=x=>num(Math.abs(x))+'° '+(x<0?'B':'D');
  $('carto').innerHTML=`<div class="geo"><svg viewBox="-180 -80 360 150" role="img" aria-label="${city} ve ${name[i]} hatları">${earth}${marker(2.5)}</svg>
    <div class="geokey"><b>● ${city}</b> ${axes.map((a,j)=>`<span class="geo${j}">━ ${a}</span>`).join('')}</div></div>
   <div class="closemap"><svg viewBox="${Math.max(-180,Math.min(140,lon-20))} ${Math.min(42,Math.max(-80,-lat-14))} 40 28" role="img" aria-label="${city} çevresi, 40 boylam derecesi">${earth}${marker(.8)}</svg>
   <div><b>${city} · ${name[i]} ${axes[best.k]}</b><br>${num(best.d)}° boylam farkı · ${topics[best.k]}<br>${tests[i]}<br><small>Yakın görünüm 40° · Haritadaki beyaz nokta şehir merkezi.</small></div></div>
   <details><summary>${name[i]} hatlarının bu enlemdeki boylamları</summary>${lineRows.map(({k,x,d})=>`<div class="georow"><b>${axes[k]}</b> ${geo(x)} <span>${num(d)}° fark</span></div>`).join('')}</details>
   <b>${city} için en yakın üç hat</b>${lines.slice(0,3).map(({i,k,x,d})=>`<button class="georow" data-line="${i}"><b>${name[i]} ${axes[k]}</b> ${geo(x)} <span>${num(d)}° fark</span></button>`).join('')}
   <small>Şehir ${num(Math.abs(lat))}° ${lat<0?'G':'K'} · ${geo(lon)}. On gökcismi ve dört hat tarandı. Yakınlık, yaşam kalitesini ölçmez.</small>`;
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
  $('trCount').textContent=list.length+' temas';
  for(const op of [...$('trFilter').options])if(op.value&&!list.some(([,p,k])=>op.value===p+'-'+k))op.remove();
  if(!list.length)$('trRows').textContent='Bu aralıkta seçilen temas yok.';else renderTransit();
  $('timeline').innerHTML=Object.entries(pairs).map(([k,label])=>{
    const hits=list.filter(([,p,t])=>p+'-'+t===k);
    if(!hits.length)return '';
    const [,p,t]=hits[0];
    const advice={'6-6':'Sürdürmek istediğin sorumlulukları yeniden seç. Üstlendiğin bir işi devretmenin koşullarını yaz.','6-16':'Sana ait olmayan bir beklentiyle kendi sınırını ayır.','6-17':'Yetkinle taşıdığın sorumluluk dengeli mi? Görev tanımını yeniden oku.','5-5':'Öğrendiğin bir konuyu birine öğret ve sonraki eğitimini ona göre seç.','5-3':'Yakınlık ve cömertlik üzerine düşün. Keyifli bir plana para ve zaman sınırını baştan ekle.','5-17':'Sergileyebileceğin bir çalışmayı tamamla ve güvenilir birinden görüş al.','5-18':'Bir kişiye ortak bir deneyim öner. İlişkide veya ortaklıkta iki tarafın beklentisini dinle.','7-16':'Kendini farklı tanıtabileceğin küçük bir deneme yap.','7-17':'Bir iş değişikliğini önce kısa bir projede sına.','9-17':'Karar gücünü kiminle paylaşıyorsun? Yerini bir gün devredebileceğin bir kişiye alan aç.'};
    return `<p><b>${label} · ${name[p]} ve ${name[t]}</b><br>${hits.map(([d])=>date(d).split(' · ')[0]).join(' / ')}<br>${advice[k]}</p>`;
  }).join('');
 };
}
