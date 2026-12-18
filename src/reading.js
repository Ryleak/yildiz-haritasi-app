import {companionText} from './combined.js';
import {signStory} from './sign-stories.js';
import {synthesize,aspectText} from './synthesis.js';
const sign=x=>Math.floor(x/30);
const ruler=[4,3,2,1,0,2,3,4,5,6,6,5];
const adjectives=['Cesur','Sabırlı','Meraklı','Sezgisel','Işıltılı','Titiz','Zarif','Derin','Özgür','Kararlı','Özgün','Hayalperest'];
const roles=['Öncü','Bahçıvan','Anlatıcı','Koruyucu','Sahne Ustası','Zanaatkâr','Arabulucu','Dedektif','Kâşif','Mimar','Mucit','Şair'];
const needs=['hareket alanı','süreklilik','sohbet','aidiyet','takdir','düzen','karşılıklılık','güven','keşif','yön duygusu','bağımsızlık','anlaşılmak'];
const $=id=>document.getElementById(id);
import {reading,house} from './story.js';
export {reading};
export function yearly(ch,{area,zodiac,name,dm},hs='h'){
 const a=sign(ch.x[16]),h=ch[hs][0]-1;
 const pair=ch.aspects.find(([p,m])=>m<10);
 const tone=['Kendi hayatının yönü üzerinde daha fazla söz sahibi olma isteği öne çıkıyor.','Kendi kazancın, birikimlerin ve emeğine biçtiğin değer aynı masaya geliyor.','Görüşmeler, kısa yolculuklar ve yeni bir beceriyi öğrenmek günlerinin ritmini değiştirebilir.','Evinin nerede olacağı veya kimlerle aynı hayatı paylaşmak istediğin önem kazanabilir.','Bir ilişkiye, yaratıcı bir projeye veya çocuklarla geçen zamana daha geniş bir yer açabilirsin.','İşinin gündelik yükü ve zamanını neye ayırdığın daha görünür hale geliyor.','Bir ortaklığın şartları kişisel planlarını da şekillendirebilir.','Ortak kaynakların nasıl yönetileceği ve kimin neyi üstleneceği önem kazanıyor.','Üniversite, yabancı dil veya başka bir ülkeyle bağ kurma isteği güçlenebilir.','Sorumluluğunu üstlendiğin bir iş daha geniş bir çevre tarafından fark edilebilir.','Ortak bir amaçla bir araya geldiğin insanlar uzun vadeli hedeflerini etkileyebilir.','Önceki yıllardan kalan bir dönemi kapatma ve kendine zaman ayırma isteği ağır basabilir.'];
 const axis=ch[hs][1]===h+1?'Güneş ve Ay aynı evde. Hem iradeni hem duygusal enerjini aynı konuya yöneltmen kolaylaşabilir.':ch[hs][1]===((h+6)%12)+1?'Ay ve Güneş karşı evlerde. Bir alana ayırdığın zaman diğerindeki ihtiyacı daha görünür hale getirebilir.':'';
 const exact=pair?`${name[pair[0]]} ile ${name[pair[1]]} (${pair[2]}°, sapma ${dm(pair[3])})`:'';
 return [ch.year,zodiac[a]+' yükselen · '+area[h],[tone[h],axis,exact?'En dar açı · '+exact:''].filter(Boolean).join(' ')];

}
export function cityReading(n,k,city,ch,d,{degree}){
 return `<p><b>${city} · ${n} ${k}</b><br>Bu konumda yükselen ${degree(ch.x[16])}, MC ${degree(ch.x[17])}. ${d>5?'Seçili hatla şehir arasındaki fark geniş.':''}</p>`;
}
export function readChart({natal,solar,rel},profile,ctx){
 const b=natal[1],{name,zodiac,key,area,degree,dm,kinds,date,num,wrap}=ctx;
 const signs=b.x.map(sign),[sun,moon]=signs,asc=signs[16],master=ruler[asc];
 const count=n=>Array.from({length:n},(_,k)=>signs.slice(0,10).filter(s=>s%n===k).length);
 const el=count(4),mod=count(3);
 const describe=i=>`${name[i]} · ${degree(b.x[i])} · ${b.h[i]}. ev`;
 const paragraph=(title,copy)=>`<p><b>${title}</b><br>${copy}</p>`;
 const synthesis=synthesize(b,ctx);
 const portrait=i=>[reading(b,i,'h',ctx),(synthesis.aspect||i!==synthesis.anchor)&&signStory(b,i)].filter(Boolean).join(' ');
 const shift=namesChanged();
 function namesChanged(){
  return name.slice(0,14).filter((n,i)=>natal.some(c=>c.h[i]!==b.h[i]));
 }
 const moonLink=ownerMoon();
 function ownerMoon(){
  const h=b.h[ruler[moon]]-1;
  return [
   'Kendi kararını kendin verebildiğin anlarda içindeki gerginlik daha çabuk çözülebilir.',
   'Önündeki ayı nasıl geçireceğini bilmek, bugünkü küçük değişikliklere daha rahat uyum sağlamana yardım edebilir.',
   'Güvendiğin birinden gelen kısa bir mesaj bütün günün duygusunu değiştirebilir.',
   'Kendine ait bir köşede bildiğin eşyaların arasında olmak, dışarıdaki belirsizliğin etkisini hafifletebilir.',
   'Sırf keyif aldığın için yaptığın bir işe döndüğünde kendini yeniden tanıdığını hissedebilirsin.',
   'Zihnini kurcalayan bir mesele varken ellerini tanıdık bir işle meşgul etmek sana iyi gelebilir.',
   'Birinin günün nasıl geçtiğini gerçekten dinlemesi, kendi içinden çıkamadığın bir duyguyu hafifletebilir.',
   'İçinden geçen en zor düşünceyi bile taşıyabilecek birine güvenmek senin için yakınlığın dönüm noktası olabilir.',
   'Sıkıştığını hissettiğinde içinde bulunduğun çevrenin dışında hayatın nasıl aktığını görmek sana ferahlık verebilir.',
   'Bir işi sana emanet eden kişinin güvenini boşa çıkarmadığını görmek, özel hayatına da huzur taşıyabilir.',
   'Bir gruba her defasında yeniden davet edilmeyi beklemeden katılabilmek, sana oraya ait olduğunu hissettirebilir.',
   'Bir duyguyu hemen açıklamak zorunda kalmadığın sessiz bir aralıkta neye ihtiyacın olduğunu daha iyi anlayabilirsin.'
  ][h];
 }
 const layers=[
 [synthesis.title,synthesis.narrative,synthesis.note],
 ['Duygusal ritmin',moonLink,`Ay · ${degree(b.x[1])} · ${b.h[1]}. ev. Yöneticisi ${name[ruler[moon]]} · ${b.h[ruler[moon]]}. ev. Aydınlık oranı %${num(b.light*100)}.`],
 ['Doğum saatinin payı',shift.length?`On dakika erken veya geç hesaplandığında ev değiştiren göstergeler · ${shift.join(', ')}. Bu göstergelere bağlı yorumlar doğum saatine özellikle duyarlı.`:'On dakika önce ve sonra yapılan hesapta ilk on dört göstergenin evleri değişmiyor. Yükselen ve tepe noktasının dereceleri yine de değişiyor.',natal.map(c=>c.date.slice(11)+' · '+degree(c.x[16])).join(' / ')]
 ];
 $('connections').innerHTML=layers.map(([head,body,why])=>`<section><h3>${head}</h3><p>${body}</p><details><summary>Haritadaki dayanağı</summary>${why}</details></section>`).join('');
 const score=Array(10).fill(0);
 score[master]+=4;score[ruler[sun]]+=2;score[ruler[moon]]+=2;
 for(const [a,m,,e] of b.aspects){score[a]+=1/(e+1);if(m<10)score[m]+=1/(e+1)}
 for(let i=0;i<10;i++)if([1,4,7,10].includes(b.h[i]))score[i]+=1;
 const lead=score.indexOf(Math.max(...score));
 const role=['Yaratıcı','Koruyucu','Hikâye Anlatıcısı','Sanatçı','Öncü','Kâşif','Mimar','Mucit','Hayalperest','Araştırmacı'][lead];
 const title=adjectives[sun]+' '+(adjectives[sun]===role?roles[asc]:role);
 const summary=synthesis.text;
 const other=synthesis.companion;
 if(other){
  const [a,p,k,e]=other;
  const note=`${name[a]} – ${name[p]} · ${kinds[k]} · ${dm(e)} sapma · ${name[a]} ${b.h[a]}. evde, ${name[p]} ${b.h[p]}. evde`;
  const link=[
   'Kendini ortaya koyuşun','Duygularını yaşayışın','Düşünme biçimin','Yakınlık kurma biçimin','İlk adımı atışın','Fırsatları değerlendirişin','Sorumluluk duygun'
  ][synthesis.anchor];
  const peer=a===synthesis.anchor?p:a;
  const heading=['kendini ifade etme isteğin','duyguların','sözcüklerin','beğenilerin','eyleme geçme hızın','yeni ihtimaller','kendine koyduğun ölçüler','özgürlük ihtiyacın','hayal gücün','derine inme isteğin'][peer];
  $('second').innerHTML=`<h3>${link} ve ${heading}</h3><p>${companionText(synthesis)}</p><small>${note}</small>`;
 }else $('second').replaceChildren();
 $('basis').textContent=synthesis.proof;
 $('character').textContent=title;$('sentence').textContent=summary;
 $('why').textContent=`İlk sözcük Güneş burcundan, rol ise ${name[lead]} temasından geldi. Harita yöneticisine 4, Güneş ve Ay’ın yöneticilerine ikişer, köşe evdeki gökcisimlerine birer puan ekledik. Açıların her biri 1 / (1 + derece sapması) kadar katkı yaptı. Bu eğlenceli bir lakap, kişilik testi sonucu değil.`;
 $('signature').innerHTML=[0,1,16].map(i=>paragraph(describe(i),portrait(i))).join('');
 const phase=wrap(b.x[1]-b.x[0]),phaseName=['Yeniay','Büyüyen hilal','İlk dördün','Büyüyen şişkin Ay','Dolunay','Küçülen şişkin Ay','Son dördün','Küçülen hilal'][Math.round(phase/45)%8];
 $('signature').innerHTML+=paragraph(phaseName,`Ay, Güneş’in ekliptik boylamından ${num(phase)}° ileride. Görünür diskin yaklaşık %${num(b.light*100)} kadarı aydınlık. Evre adı en yakın sekiz evreden biri.`);
 const chain=i=>{const seen=[];while(!seen.includes(i)){seen.push(i);i=ruler[signs[i]]}
  return seen.map(j=>name[j]).join(' → ')+(seen.at(-1)===i?' · kendi burcunda':' → '+name[i]+' · döngü')};
 $('pattern').innerHTML=paragraph('Harita yöneticisi · '+name[master],`Yükselen ${zodiac[asc]}. Geleneksel yöneticisi ${name[master]}, ${zodiac[signs[master]]} burcunda, ${b.h[master]}. evde. `)
 +paragraph('Elementler ve nitelikler',`Ateş ${el[0]} · Toprak ${el[1]} · Hava ${el[2]} · Su ${el[3]}<br>Öncü ${mod[0]} · Sabit ${mod[1]} · Değişken ${mod[2]}<br>On ana gökcismini birer kez saydık. Ateşi harekete geçme, toprağı somutlaştırma, havayı düşünce paylaşımı, suyu duygusal bağ olarak oku. Öncü başlatır, sabit sürdürür, değişken uyarlar. Sıfır, bir becerinin eksik olduğunu göstermez.`)
 +'<details><summary>Geleneksel yönetici zincirleri</summary>'+signs.slice(0,10).map((_,i)=>'<div>'+chain(i)+'</div>').join('')+'</details>';
 const domicile=['Güneş','Ay','Merkür','Venüs','Mars','Jüpiter','Satürn'];
 const exalts=[0,1,5,11,9,3,6];
 const dignity=domicile.map((n,i)=>{
  const z=signs[i],opp=(z+6)%12;
  const type=ruler[z]===i?'kendi burcunda':exalts[i]===z?'yücelimde':ruler[opp]===i?'karşıt burçta':exalts[i]===opp?'düşüşte':'';
  return type?`${n} (${zodiac[z]}) ${type}`:'';
 }).filter(Boolean);
 const strongest=(a,labels)=>a.map((n,i)=>n===Math.max(...a)?labels[i]:'').filter(Boolean).join(' ve ');
 const axis=[3,6,9,0].map(i=>{
  const close=b.x.slice(0,16).map((x,j)=>[j,Math.abs(wrap(x-b.c[i]+180)-180)]).filter(([,d])=>d<=4);
  return close.map(([j,d])=>`${name[j]} ile ${['AS','','','IC','','','DS','','','MC'][i]} arasında ${dm(d)} var. ${key[j]} teması ${area[i]} alanında öne çıkıyor.`).join(' ');
 }).filter(Boolean);
 const tie=signs.slice(0,10).map((z,i)=>ruler[z]===i?name[i]:'').filter(Boolean);
 const owners=b.c.map(c=>ruler[sign(c)]),cross=[];
 for(let i=0;i<12;i++){
  const j=b.h[owners[i]]-1;
  if(j>i&&b.h[owners[j]]===i+1&&i!==synthesis.relation[0])cross.push(`${i+1}. evin yöneticisi ${name[owners[i]]} ${j+1}. evde, ${j+1}. evin yöneticisi ${name[owners[j]]} ise ${i+1}. evde. ${area[i][0].toLocaleUpperCase('tr')+area[i].slice(1)} ile ${area[j]} arasında iki yönlü bir bağlantı kurabilirsin.`);
 }
 $('figureNotes').innerHTML=paragraph('Dengenin ağırlık merkezi',`En sık görülen element grubu · ${strongest(el,['ateş','toprak','hava','su'])}. En sık görülen nitelik · ${strongest(mod,['öncü','sabit','değişken'])}. ${['Bir işe girişirken ilk kıvılcım çoğu kez heyecandan gelir.','Bir fikrin işe yaradığını gözünle görmek güven verir.','Fikirlerin çoğu karşılıklı konuşurken şekillenebilir.','Bir kararın içine sinmesi, mantığına yatması kadar önem taşır.'][el.indexOf(Math.max(...el))]}`)
 +(dignity.length?paragraph('Geleneksel konumlar',dignity.join(' · ')+'. Bu terimler eski bir sınıflandırmadan gelir. Bir yeteneğin varlığını veya eksikliğini ölçmez. '+(tie.length?'Yönetici zincirlerinde kendi burcuna dönenler · '+tie.join(', ')+'.':'')):'')
 +(cross.length?paragraph('Birbirine bağlanan evler',cross.join('<br>')):'')
 +(axis.length?paragraph('Doğum saatine duyarlı yakınlıklar',axis.join('<br>')+' Dört ana eksene en fazla 4° uzaklıktaki göstergeler listelenir. On dakikalık değişim bile sıralamayı oynatabilir.'):'');
 const clusters=zodiac.map((z,i)=>[z,name.slice(0,10).filter((_,j)=>signs[j]===i)]).filter(([,v])=>v.length>=3);
 $('pattern').innerHTML+=clusters.map(([z,g])=>paragraph(z+' kümesi',g.join(', ')+'. Aynı burcu paylaşan bu göstergelerin hepsi birbirine kavuşum yapmayabilir.')).join('');
 $('allplanets').innerHTML=name.slice(2,10).map((_,i)=>paragraph(describe(i+2),portrait(i+2))).join('');
 $('houses').innerHTML=b.c.map((_,i)=>house(b,i,ctx,synthesis).replace('<b>','<b>'+area[i][0].toLocaleUpperCase('tr')+area[i].slice(1)+' · ')).join('');
 const main=b.aspects.filter(([,m])=>m<10);
 const tone={0:'Birleşen işlevler',60:'Birbirine alan açan beceriler',90:'Çatışan ihtiyaçlar',120:'Kendiliğinden gelen uyum',180:'İki uç arasında denge'};
 $('aspectNotes').innerHTML=main.map(pair=>{
  const [p,m,k,e]=pair;
  const intro=`${name[p]} – ${name[m]} · ${kinds[k]} · ${dm(e)}`;
  const focus=pair===synthesis.aspect,second=pair===other;
  return `<p data-pair="${p}-${m}"><b>${intro}</b><br><small>${tone[k]} · ${b.h[p]===b.h[m]?b.h[p]+'. ev':b.h[p]+'. ve '+b.h[m]+'. evler'}</small><br>${focus?'<a href="#persona">Açılış yorumunun ana açısı ↑</a>':second?'<a href="#second">İkinci açının yorumu ↑</a>':aspectText(p,m,k)}</p>`;
 }).join('');
 const triples=[];
 const find=(a,m)=>b.aspects.find(([i,j])=>i===a&&j===m)?.[2];
 for(let a=0;a<8;a++)for(let m=a+1;m<9;m++)for(let k=m+1;k<10;k++){
  const edges=[find(a,m),find(a,k),find(m,k)].sort((i,j)=>i-j).join('/');
  const description={
   '120/120/120':'Büyük üçgen · Üçü arasındaki uyum, bir yeteneğin sana çok sıradan görünmesine yol açabilir.',
   '90/90/180':'T-kare · İki beklentinin gerilimi üçüncü bir alanda kendini gösterebilir.',
   '60/60/120':'Küçük yetenek üçgeni · Doğal bir yatkınlığı bir uğraşa dönüştürme teması öne çıkar.',
   '0/60/60':'Kavuşum ve iki altmışlık · İki eğilim üçüncüsü üzerinden kendine ifade alanı buluyor.',
   '0/0/0':'Üçlü kavuşum · Bu göstergelerin ihtiyaçlarını birbirinden ayırmak zorlaşabilir.'
  }[edges];
  if(description)triples.push(paragraph([name[a],name[m],name[k]].join(' · '),description+' İlgili temalar · '+[key[a],key[m],key[k]].join(', ')+'.'));
 }
 $('shapeNotes').innerHTML=triples.join('');
 $('extra').innerHTML=[10,11,12,13,14,15].map(i=>paragraph(describe(i),portrait(i))).join('')+
 paragraph('Şans noktasının hesabı',`Güneş merkezinin geometrik yüksekliği ${num(b.alt)}°. ${b.alt>=0?'Gündüz için yükselen + Ay − Güneş':'Gece için yükselen + Güneş − Ay'} kullandık. Bu hesap kazanç öngörüsü vermez.`);
 const paired=ruler[sign(b.c[6])],career=ruler[sign(b.x[17])],abroad=ruler[sign(b.c[8])];
 const story=['kendi hayatını yeniden kurma','gelirini güvenceye alma','iletişim ve dil becerileri','aile düzeni ve yerleşim','yaratıcılık ve kişisel ilgi alanları','günlük çalışma düzeni','eş veya yakın bir ortak','burslar ve ortak kaynaklar','yurt dışı ve yükseköğrenim','meslekte ilerleme','arkadaş çevresi ve mesleki topluluklar','gözden uzak yürüttüğün hazırlıklar'];
 $('love').innerHTML=paragraph('İlk çekim ve kalıcı bağ',`Venüs ${zodiac[signs[3]]} burcunda, ${b.h[3]}. evde. ${['Hızlı başlayan bir tanışmanın heyecanı seni içine çekebilir.','Sende iz bırakan şey karşı tarafın zaman geçtikçe gösterdiği tutarlılık.','Sohbetin kendiliğinden uzadığı biri sana çekici gelebilir.','Birinin sana evindeymiş gibi hissettirmesi aranızdaki mesafeyi kısaltabilir.','Sevdiğin insanın seni hayatında gururla görünür kılması sana iyi gelir.','Küçük bir ihtiyacını sen söylemeden fark eden birini kolay unutmayabilirsin.','Birlikte karar alırken gösterilen nezaket aranızdaki çekimi güçlendirebilir.','Birinin sana en savunmasız tarafını açması yakınlık duygunu derinleştirebilir.','Birlikte yeni bir şehir keşfetmek veya bilmediğin bir konu üzerine saatlerce konuşmak sana romantik gelebilir.','Duygularını davranışlarıyla gösteren biri zamanla güvenini kazanır.','Kendi hayatı olan ve senin alanını da koruyan biriyle arkadaşlık aşka dönüşebilir.','Aynı hayali paylaşmak sende güçlü bir bağ duygusu uyandırabilir.'][signs[3]]} Ay’ın işaret ettiği duygusal ihtiyaç ise ${needs[moon]}.`)+paragraph('Birlikte kuracağın hayat',`7. evin yöneticisi ${name[paired]}, ${b.h[paired]}. evde. İlişkinin geleceğinde ${story[b.h[paired]-1]} önemli bir yer tutabilir. ${b.h[paired]===10?'Birinizin kariyer fırsatı, hangi şehirde birlikte yaşayacağınız sorusunu da gündeme getirebilir.':''} 5. evin yöneticisi ${name[ruler[sign(b.c[4])]]} ise ${b.h[ruler[sign(b.c[4])]]}. evde. Çocuklarla kurulan bağ bu evin konularından biri olsa da haritadan çocuk sayısı veya doğum tarihi çıkarılamaz.`);
 $('work').innerHTML=paragraph('Meslekte seni görünür kılan taraf',`Tepe noktan ${degree(b.x[17])}. ${['Yeni bir işi sıfırdan başlatmak','Somut ve kalıcı bir ürün ortaya koymak','Karmaşık bir bilgiyi aktarabilmek','İnsanlara güven veren bir ortam kurmak','Ekip önünde sorumluluk almak','Hataları erken fark edip süreci düzeltmek','Farklı çıkarları uzlaştırmak','Kriz anında saklı nedeni bulmak','Uluslararası ortamlarda bilgi aktarmak','Uzun vadeli planları yürütmek','Birden fazla ekibin kullandığı sistemi daha iyi işler hale getirmek','İnsanların dile getiremedikleri ihtiyaçları fark etmek'][signs[17]]} sana mesleki itibar kazandırabilir. ${name[career]} bu noktanın geleneksel yöneticisi ve ${b.h[career]}. evde. ${b.h[career]===11?'Adının, beraber çalıştığın birinin seni başka bir ekibe önermesiyle duyulması bu bağlantının güzel bir örneği.':'Burada kariyerinle '+story[b.h[career]-1]+' arasında bir bağ var.'}`);
 $('jobNotes').innerHTML=paragraph('Eğitimden işe uzanan yol',`9. evin yöneticisi ${name[abroad]}, ${b.h[abroad]}. evde. ${career===abroad?'Aynı gezegen hem yükseköğrenim hem meslek alanını yönetiyor. Okulda tanıdığın insanlarla yıllar sonra aynı projede çalışma ihtimali bu iki alanın nasıl birleşebileceğini anlatıyor.':'Eğitim kararlarını etkileyebilecek konulardan biri '+story[b.h[abroad]-1]+'.'} Gelir alanını yöneten ${name[ruler[sign(b.c[1])]]} ise ${b.h[ruler[sign(b.c[1])]]}. evde.`);
 $('variation').innerHTML=natal.map(c=>paragraph(date(c.date),`Yükselen ${degree(c.x[16])} · MC ${degree(c.x[17])}. ${name.slice(0,14).filter((n,i)=>c.h[i]!==b.h[i]).join(', ')||'Hiçbir gösterge'} ev değiştirmedi.`.replace(/(.*\. )(.+)( ev değiştirmedi\.)$/,(_,a,v,f)=>a+v+(v==='Hiçbir gösterge'?f:' ev değiştirdi.')))).join('')
 +paragraph('Tam burca geçince',name.slice(0,14).map((n,i)=>b.h[i]!==b.w[i]?n+' '+b.h[i]+' → '+b.w[i]:'').filter(Boolean).join(' · ')||'İlk 14 göstergenin evleri aynı kaldı.')
 +paragraph('Ev başlangıcına denk gelmeyen burçlar',zodiac.filter((_,i)=>!b.c.some(l=>sign(l)===i)).join(', ')||'Her burçta bir ev başlıyor.');
 $('coordinates').textContent=`${profile.home.lat}°, ${profile.home.lon}° · ${profile.home.zone} · UTC${profile.offset} · Evrensel saat ${profile.utc} · ${b.fallback?'Porphyry':'Placidus'}`;
 $('yearIntro').textContent=`Konum varsayımı her yıl ${profile.base.city}. Dönüş, Güneş’in doğum boylamına tekrar geldiği an. Seçici doğum günü yılını gösterir. Gerçek dönüş komşu güne veya yıla denk gelebilir. İlerletim için bir yaşa doğumdan sonraki bir gün karşılık gelir. Saatler ${profile.base.zone} bölgesine göre.`;
 $('period').textContent=`${profile.start}–${profile.start+30} · UTC takvim yılları, yerel gösterim ${profile.base.zone}. İlk gökcismi hareket eden, ikincisi doğum hedefi. Geri hareket yüzünden bir temas tekrarlanabilir.`;
 $('citiesInfo').textContent=`${rel.length} konum · Beyaz nokta şehri gösterir. Aynı enlemdeki boylam farkını ölçüyoruz. Bu bir mesafe veya mutluluk puanı değildir. Haritanın saat seçimi yalnızca hatları değiştirir.`;
}
