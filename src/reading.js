const sign=x=>Math.floor(x/30);
const ruler=[4,3,2,1,0,2,3,4,5,6,6,5];
const adjectives=['Cesur','Sabırlı','Meraklı','Sezgisel','Işıltılı','Titiz','Zarif','Derin','Özgür','Kararlı','Özgün','Hayalperest'];
const roles=['Öncü','Bahçıvan','Anlatıcı','Koruyucu','Sahne Ustası','Zanaatkâr','Arabulucu','Dedektif','Kâşif','Mimar','Mucit','Şair'];
const verbs=[
 'başlamak için kimseden işaret beklemiyorsun','emek verdiğin şeye kök salacak zaman tanıyorsun','uzak görünen fikirleri bir soruyla buluşturuyorsun','insanların yanında rahat edebileceği bir alan kuruyorsun',
 'içinden geleni görünür kılıyorsun','küçük bir ayrıntının bütünü nasıl değiştirdiğini görüyorsun','ayrı sesler arasında ortak bir dil arıyorsun','bir cevabın ardındaki ikinci soruyu fark ediyorsun',
 'tanıdık dünyanın dışına çıkmak istiyorsun','uzun yolu küçük ve sağlam adımlara bölüyorsun','yerleşik bir kuralı sorgulamaktan çekinmiyorsun','birinin söylemekte zorlandığı duyguyu sezmeye çalışıyorsun'];
const needs=['hareket alanı','süreklilik','sohbet','aidiyet','takdir','düzen','karşılıklılık','güven','keşif','yön duygusu','bağımsızlık','anlaşılmak'];
const $=id=>document.getElementById(id);
import {reading,house} from './story.js';
export {reading};
export function yearly(ch,{area,zodiac,name,dm},hs='h'){
 const a=sign(ch.x[16]),h=ch[hs][0]-1;
 const pair=ch.aspects.find(([p,m])=>m<10);
 const tone=['Kendi hayatının yönü üzerinde daha fazla söz sahibi olma isteği öne çıkıyor.','Kendi kazancın, birikimlerin ve emeğine biçtiğin değer aynı masaya geliyor.','Görüşmeler, kısa yolculuklar ve yeni bir beceriyi öğrenmek günlerinin ritmini değiştirebilir.','Evinin nerede olacağı veya kimlerle aynı hayatı paylaşmak istediğin önem kazanabilir.','Bir ilişkiye, yaratıcı bir projeye veya çocuklarla geçen zamana daha geniş bir yer açabilirsin.','İşinin gündelik yükü ve zamanını neye ayırdığın daha görünür hale geliyor.','Bir ortaklığın şartları kişisel planlarını da şekillendirebilir.','Ortak kaynakların nasıl yönetileceği ve kimin neyi üstleneceği önem kazanıyor.','Üniversite, yabancı dil veya başka bir ülkeyle bağ kurma isteği güçlenebilir.','Sorumluluğunu üstlendiğin bir iş daha geniş bir çevre tarafından fark edilebilir.','Ortak bir amaçla bir araya geldiğin insanlar uzun vadeli hedeflerini etkileyebilir.','Önceki yıllardan kalan bir dönemi kapatma ve kendine zaman ayırma isteği ağır basabilir.'];
 return [ch.year,zodiac[a]+' yükselen · '+area[h],tone[h]+(pair?' Yılın en dar gezegen açısı '+name[pair[0]]+' ile '+name[pair[1]]+' arasında ('+pair[2]+'°, sapma '+dm(pair[3])+').':'')];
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
 const top=b.aspects.find(([a,m])=>m<10);
 const score=Array(10).fill(0);
 score[master]+=4;score[ruler[sun]]+=2;score[ruler[moon]]+=2;
 for(const [a,m,,e] of b.aspects){score[a]+=1/(e+1);if(m<10)score[m]+=1/(e+1)}
 for(let i=0;i<10;i++)if([1,4,7,10].includes(b.h[i]))score[i]+=1;
 const lead=score.indexOf(Math.max(...score));
 const role=['Yaratıcı','Koruyucu','Hikâye Anlatıcısı','Sanatçı','Öncü','Kâşif','Mimar','Mucit','Hayalperest','Araştırmacı'][lead];
 const title=adjectives[sun]+' '+(adjectives[sun]===role?roles[asc]:role);
 const summary=`${verbs[sun][0].toLocaleUpperCase('tr')+verbs[sun].slice(1)} ve en çok ${['özgürce hareket edebildiğinde','düzeninin sağlam olduğunu hissettiğinde','aklındakileri paylaşabildiğinde','bir yere ait hissettiğinde','emeğin takdir gördüğünde','günün belli bir ritmi olduğunda','karşılıklı anlayış bulduğunda','güvenebildiğin insanlarla birlikteyken','yeni yerler keşfederken','önündeki yolu görebildiğinde','kendi kararını verebildiğinde','anlaşıldığını hissettiğinde'][moon]} kendin gibi hissediyorsun.`;
 $('character').textContent=title;$('sentence').textContent=summary;
 $('why').textContent=`İlk sözcük Güneş burcundan, rol ise ${name[lead]} temasından geldi. Harita yöneticisine 4, Güneş ve Ay’ın yöneticilerine ikişer, köşe evdeki gökcisimlerine birer puan ekledik. Açıların her biri 1 / (1 + derece sapması) kadar katkı yaptı. Bu eğlenceli bir lakap, kişilik testi sonucu değil.`;
 $('signature').innerHTML=[0,1,16].map(i=>paragraph(describe(i),reading(b,i,'h',ctx))).join('');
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
  if(j>i&&b.h[owners[j]]===i+1)cross.push(`${i+1}. evin yöneticisi ${name[owners[i]]} ${j+1}. evde, ${j+1}. evin yöneticisi ${name[owners[j]]} ise ${i+1}. evde. ${area[i][0].toLocaleUpperCase('tr')+area[i].slice(1)} ile ${area[j]} arasında iki yönlü bir bağlantı kurabilirsin.`);
 }
 $('figureNotes').innerHTML=paragraph('Dengenin ağırlık merkezi',`En sık görülen element grubu · ${strongest(el,['ateş','toprak','hava','su'])}. En sık görülen nitelik · ${strongest(mod,['öncü','sabit','değişken'])}. ${['Bir işe girişirken ilk kıvılcım çoğu kez heyecandan gelir.','Bir fikrin işe yaradığını gözünle görmek güven verir.','Fikirlerin çoğu karşılıklı konuşurken şekillenebilir.','Bir kararın içine sinmesi, mantığına yatması kadar önem taşır.'][el.indexOf(Math.max(...el))]}`)
 +(dignity.length?paragraph('Geleneksel konumlar',dignity.join(' · ')+'. Bu terimler eski bir sınıflandırmadan gelir. Bir yeteneğin varlığını veya eksikliğini ölçmez. '+(tie.length?'Yönetici zincirlerinde kendi burcuna dönenler · '+tie.join(', ')+'.':'')):'')
 +(cross.length?paragraph('Birbirine bağlanan evler',cross.join('<br>')):'')
 +(axis.length?paragraph('Doğum saatine duyarlı yakınlıklar',axis.join('<br>')+' Bu taramada dört ana eksene 4° içinde kalanları gösteriyoruz. On dakikalık değişim bile sıralamayı oynatabilir.'):'');
 const clusters=zodiac.map((z,i)=>[z,name.slice(0,10).filter((_,j)=>signs[j]===i)]).filter(([,v])=>v.length>=3);
 $('pattern').innerHTML+=clusters.map(([z,g])=>paragraph(z+' kümesi',g.join(', ')+'. Aynı burçtaki bu göstergeleri tek bir kavuşum saymadan derecelerini karşılaştır.')).join('');
 $('allplanets').innerHTML=name.slice(2,10).map((_,i)=>paragraph(describe(i+2),reading(b,i+2,'h',ctx))).join('');
 $('houses').innerHTML=b.c.map((_,i)=>house(b,i,ctx).replace('<b>','<b>'+area[i][0].toLocaleUpperCase('tr')+area[i].slice(1)+' · ')).join('');
 const meaning=['kendini gösterme','güven arayışı','iletişim','yakınlık','harekete geçme','gelişme','sorumluluk','bağımsızlık','hayal gücü','değişim','yeni yön','alışkanlık','hassasiyet','bastırılan istek','rahatlık','karşılaşmalar','ilk izlenim','kamusal rol'];
 const specific={'2-4':'Aklından geçenle ağzından çıkan arasındaki mesafe kısa olabilir. Bir tartışmada asıl meseleyi başkalarından önce dile getirebilirsin.','2-9':'Bir açıklamanın içinde eksik bırakılan ayrıntı dikkatini çeker. Çoğu kişinin cevabı yeterli bulduğu yerde sen araştırmaya yeni başlıyor olabilirsin.','3-5':'Birlikte yaşanacak güzel anları hayal etmek kolaylaşırken bunların gerektirdiği zaman ve masraf gözden kaçabilir.','1-4':'Duygularınla harekete geçme hızın birbirini etkiliyor. Seni inciten bir şeye verdiğin ilk tepki gerçek ihtiyacını her zaman anlatmayabilir.','6-8':'Hayal ettiğin hayatın gündelik şartlarıyla yüzleştiğinde hangi arzunun kalıcı olduğu daha iyi anlaşılır.'};
 const main=b.aspects.filter(([,m])=>m<10);
 $('aspectNotes').innerHTML=main.map(([p,m,k,e])=>paragraph(name[p]+' – '+name[m]+' · '+kinds[k]+' · '+dm(e),specific[p+'-'+m]||`${meaning[p][0].toLocaleUpperCase('tr')+meaning[p].slice(1)} ve ${meaning[m]} ${({0:'aynı davranışta iç içe geçebilir',60:'birbirine fırsat açabilir',90:'zaman zaman birbiriyle çatışabilir',120:'birbirini doğal biçimde besleyebilir',180:'seni zaman zaman iki farklı yöne çekebilir'})[k]}.`)).join('');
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
 $('extra').innerHTML=[10,11,12,13,14,15].map(i=>paragraph(describe(i),reading(b,i,'h',ctx))).join('')+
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
