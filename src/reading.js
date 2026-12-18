const sign=x=>Math.floor(x/30);
const ruler=[4,3,2,1,0,2,3,4,5,6,6,5];
const adjectives=['Cesur','Sabırlı','Meraklı','Sezgisel','Işıltılı','Titiz','Zarif','Derin','Özgür','Kararlı','Özgün','Hayalperest'];
const roles=['Öncü','Bahçıvan','Anlatıcı','Koruyucu','Sahne Ustası','Zanaatkâr','Arabulucu','Dedektif','Kâşif','Mimar','Mucit','Şair'];
const verbs=[
 'başlamak için kimseden işaret beklemiyorsun','emek verdiğin şeye kök salacak zaman tanıyorsun','uzak görünen fikirleri bir soruyla buluşturuyorsun','insanların yanında rahat edebileceği bir alan kuruyorsun',
 'içinden geleni görünür kılıyorsun','küçük bir ayrıntının bütünü nasıl değiştirdiğini görüyorsun','ayrı sesler arasında ortak bir dil arıyorsun','bir cevabın ardındaki ikinci soruyu fark ediyorsun',
 'tanıdık dünyanın dışına çıkmak istiyorsun','uzun yolu küçük ve sağlam adımlara bölüyorsun','yerleşik bir kuralı sorgulamaktan çekinmiyorsun','birinin söylemekte zorlandığı duyguyu sezmeye çalışıyorsun'];
const needs=['hareket alanı','süreklilik','sohbet','aidiyet','takdir','düzen','karşılıklılık','güven','keşif','yön duygusu','bağımsızlık','anlaşılmak'];
const style=[
 'Bir fikri hızlıca deneyerek ne düşündüğünü keşfedebilirsin. Başkasının yanıt vereceği kadar bekle.',
 'Acele etmeden, somut bir sonuç görerek ilerlemek isteyebilirsin. Alıştığın yöntem hangi koşulda değişmeli?',
 'Karşılıklı sorular ve farklı kaynaklar zihnini besleyebilir. Konu değiştirmeden önce bir sonucu kendi cümlelerinle toparla.',
 'Geçmiş deneyimleri ve bağları hesaba katabilirsin. Eski bir kırgınlığın bugünkü kararı ne kadar etkilediğine bak.',
 'Kişisel imzanı taşımayan bir iş heyecanını azaltabilir. Alkış olmasa bile sürdürmek istediğin kısmı bul.',
 'İyileştirilecek küçük parçaları hemen görebilirsin. Hangi noktada yeterince iyi olduğunu önceden belirle.',
 'İki tarafı gözetmek doğal gelebilir. Uyum uğruna dile getirmediğin kendi tercihini de masaya koy.',
 'Görünenden fazlasını anlamayı isteyebilirsin. Sezdiğin bir şeyi gerçek kabul etmeden önce karşı tarafa sor.',
 'Yeni bir çevre veya fikir seni harekete geçirebilir. Büyük hedefe yer açarken bugün verdiğin küçük sözü unutma.',
 'Sorumluluk alarak güven kurabilirsin. Her işi üstlenmek zorunda olmadığın bir örneği düşün.',
 'Farklı bir yolu ilk deneyen olmak ilgini çekebilir. Yeni yönteme alışması gereken kişiyi de dinle.',
 'Hayal gücün ve başkalarının duygularına duyarlılığın devreye girebilir. Kendi isteğini ayırt etmek için biraz yalnız kal.'];
const experiments=[
 'Kendini bir unvan kullanmadan tanıt. İlk söylediğin cümle ne?',
 'Son üç alışverişini hatırla. Hangisi uzun süre işine yaradı, hangisi o an iyi hissettirdi?',
 'Öğrendiğin bir konuyu iki dakikada anlat. Dinleyenden ne anladığını kendi sözleriyle söylemesini iste.',
 'Eve döndüğünde ilk on dakikada neye ihtiyaç duyduğunu gözle. O ihtiyaca yer aç.',
 'Bir akşamı sonucunu ölçmediğin bir uğraşa ayır. Yeniden yapmak istiyor musun?',
 'Her gün tekrarladığın bir işten tek bir gereksiz adımı çıkar. Kazandığın vakti neye ayırdın?',
 'Birlikte karar verdiğin kişiye önce onun hayalindeki sonucu sor. Kendi beklentini de aynı açıklıkta paylaş.',
 'Paylaştığın bir gider veya sorumluluk için hangi sınırı açıkça konuşmadığını düşün.',
 'Bir şehir ya da eğitim hakkında inandığın bir şeyi orada yaşayan veya okuyan birine sor.',
 'Yaptığın işin bir başkasının gününü nasıl değiştirdiğini gösterecek kısa bir örnek hazırla.',
 'Düzenli görüştüğün insanlardan kimin yanında rahatça yardım isteyebildiğine bak.',
 'Kendinle kalacağın bir saati planla. Telefonu bıraktığında zihnin hangi konuya dönüyor?'];
const point=[
 'Güneş bilinçli yönünü ve ortaya koymak istediğin şeyi temsil eder.',
 'Ay rahatlama biçimini ve duygusal güven ihtiyacını anlatır.',
 'Merkür fikirleri nasıl düzenlediğini, öğrendiğini ve aktardığını simgeler.',
 'Venüs yakınlıkta, zevklerde ve seçimlerinde değer verdiğin şeylere bakar.',
 'Mars isteğini eyleme dönüştürme ve sınır savunma biçimini simgeler.',
 'Jüpiter hangi deneyimlerle ufkunun genişlediğini düşündürür.',
 'Satürn sabır, kural ve uzun süre taşımaya razı olduğun sorumluluklarla ilgilidir.',
 'Uranüs kuşağınla paylaştığın yenilik ve bağımsızlık temasını taşır.',
 'Neptün idealler, hayal gücü ve belirsizlikle kurulan ilişkiyi anlatır.',
 'Plüton yavaş ilerleyen bir kuşak göstergesidir. Güç ve dönüşüm temasına işaret eder.',
 'Gerçek kuzey Ay düğümü, Ay yörüngesinin ekliptiği kuzeye geçerken kestiği noktadır. Denemeye açık bir yön gibi oku.',
 'Güney düğümü kuzey ucunun tam karşısında. İyi bildiğin ama bazen fazla yaslandığın yolu düşün.',
 'Kiron, hassas olduğun bir konuda öğrenmeyi sürdürmenin simgesi olarak ele alınan küçük bir gökcismi.',
 'Kara Ay Lilith için Ay yörüngesinin ortalama apojesini kullanıyoruz. Söze dökülmesi güç bir isteği düşün.',
 'Şans noktası yükselen, Ay ve Güneş ile hesaplanır. Rahatlık ve kaynaklar üzerine düşünmek içindir.',
 'Vertex, asal düşey ile ekliptiğin batıdaki kesişimidir. Fikrini değiştiren karşılaşmaları hatırla.',
 'Yükselen, doğu ufkunda yükselen ekliptik derecesidir. Yeni bir ortama nasıl girdiğini düşün.',
 'MC üst meridyenin ekliptikle kesişimidir. Dışarıdan tanınmak istediğin rolle ilgilidir.'];
const actions=['bir başlangıcı duyurmak','bir şeyi kalıcı hâle getirmek','fikir alışverişinde bulunmak','güvenli bir alan hazırlamak','emeğini göstermek','bir süreci onarmak','ortak karar almak','gizli bir varsayımı açığa çıkarmak','yeni bir kültürü tanımak','uzun vadeli plan yapmak','farklı bir yol denemek','hayalini somutlaştırmak'];
const $=id=>document.getElementById(id);
export function reading(ch,i,hs,{area}){
 return point[i]+' '+style[sign(ch.x[i])]+' Bu evde odak, '+area[ch[hs][i]-1]+'.'+(ch.v[i]<0&&i<10?' ℞ işareti görünür geri hareketi gösterir. Bu alanda tekrar gözden geçirmenin sana nasıl geldiğini düşün.':'');
}
export function yearly(ch,{area,zodiac}){
 const s=sign(ch.x[1]),a=sign(ch.x[16]),h=ch.h[0]-1;
 return [ch.year,zodiac[a]+' yükselen · '+area[h],`Bu yılın hikâyesinde ilk adım ${actions[a]}. Ay ${zodiac[s]} burcunda, ${ch.h[1]}. evde. Kendine “${needs[s]} benim için ne ifade ediyor?” diye sor. ${experiments[h]}`];
}
export function cityReading(n,k,city,ch,d,{degree}){
 const test={MC:'İstediğin işteki birinden sıradan bir çalışma gününü tarif etmesini iste.',IC:'Kira, eve ulaşım ve yakınlarına ayıracağın zamanı birlikte incele.',ASC:'Yeni biriyle tanışmayı deneyeceğin bir gündelik ortam seç.',DSC:'Orada sürdürebileceğin bir dostluğu veya yüz yüze topluluğu araştır.'};
 return `<p><b>${city} ve ${n} · ${k}</b> · ${d>5?'En yakın seçili hat bile 5°’den uzak. ':''}${test[k]}  Doğum anı burada yaşansaydı yükselen ${degree(ch.x[16])}, MC ${degree(ch.x[17])} olurdu.</p>`;
}
const angleAdvice={0:'İkisini aynı anda yapmak kolay gelebilir. Birine ara verdiğinde diğerinin nasıl işlediğini gözle.',60:'Bu iki ihtiyaca birlikte yer açmak için küçük, bilinçli bir fırsat yarat.',90:'İkisi aynı anda zaman istediğinde hangisini ertelediğini ve bunun bedelini düşün.',120:'Aralarında kendiliğinden yürüyen bir alışkanlığı fark et. Bunu başkasına nasıl öğretirdin?',180:'Bir uçtan diğerine gidip geldiğin anları düşün. İki ihtiyaca da ayrı birer zaman tanı.'};
const pairNotes={
 '0-1':'İstediğin hayatla kendini güvende hissettiğin hayat nerede kesişiyor?',
 '0-5':'Büyük hedefinle bugün verebileceğin sözün boyunu karşılaştır.',
 '0-9':'Bir şeyi dönüştürmeye çalışırken bütün kimliğini o işe bağladığın oluyor mu?',
 '1-3':'Sana iyi gelen şeyle sevgini gösterme biçimin aynı mı?',
 '1-4':'Kırıldığında hemen harekete mi geçiyorsun, önce ne hissettiğini mi anlıyorsun?',
 '2-4':'Bir tartışmada ilk cevabı vermeden önce karşındakinin söylediğini bir kez özetle.',
 '2-9':'Araştırmaya başlamadan önce hangi kanıtın seni durduracağını belirle.',
 '3-4':'İlişkide sevgini gösterme biçiminle bir şey isteme biçiminin farkını gör.',
 '3-5':'Bir planın heyecanına kapıldığında ortak bütçe ve vakit sınırını birlikte konuş.',
 '3-6':'Yavaş ilerlemek ile ilgiyi geri çekmek karşı taraf için nasıl ayırt edilebilir?',
 '4-6':'Hızlanmak istediğin bir konuda yapıyı güçlendirecek tek bir kural belirle.',
 '6-8':'İdealindeki düzen için gerçekte kimin hangi işi yürüteceğini yaz.'};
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
 const summary=`${verbs[sun][0].toLocaleUpperCase('tr')+verbs[sun].slice(1)}, yeni bir ortamda ${actions[asc]} sana çekici gelebilir ve iç dünyanda en çok aradığın şey ${needs[moon]}.`;
 $('character').textContent=title;$('sentence').textContent=summary;
 $('why').textContent=`İlk sözcük Güneş burcundan, rol ise ${name[lead]} temasından geldi. Harita yöneticisine 4, Güneş ve Ay’ın yöneticilerine ikişer, köşe evdeki gökcisimlerine birer puan ekledik. Açıların her biri 1 / (1 + derece sapması) kadar katkı yaptı. Bu eğlenceli bir lakap, kişilik testi sonucu değil.`;
 $('signature').innerHTML=[0,1,16].map(i=>paragraph(describe(i),reading(b,i,'h',ctx)+' '+experiments[b.h[i]-1])).join('');
 const phase=wrap(b.x[1]-b.x[0]),phaseName=['Yeniay','Büyüyen hilal','İlk dördün','Büyüyen şişkin Ay','Dolunay','Küçülen şişkin Ay','Son dördün','Küçülen hilal'][Math.round(phase/45)%8];
 $('signature').innerHTML+=paragraph(phaseName,`Ay, Güneş’in ekliptik boylamından ${num(phase)}° ileride. Görünür diskin yaklaşık %${num(b.light*100)} kadarı aydınlık. Evre adı en yakın sekiz evreden biri.`);
 const chain=i=>{const seen=[];while(!seen.includes(i)){seen.push(i);i=ruler[signs[i]]}
  return seen.map(j=>name[j]).join(' → ')+(seen.at(-1)===i?' · kendi burcunda':' → '+name[i]+' · döngü')};
 $('pattern').innerHTML=paragraph('Harita yöneticisi · '+name[master],`Yükselen ${zodiac[asc]}. Geleneksel yöneticisi ${name[master]}, ${zodiac[signs[master]]} burcunda, ${b.h[master]}. evde. İlk yaklaşımını ${area[b.h[master]-1]} üzerinden düşün. ${experiments[b.h[master]-1]}`)
 +paragraph('Elementler ve nitelikler',`Ateş ${el[0]} · Toprak ${el[1]} · Hava ${el[2]} · Su ${el[3]}<br>Öncü ${mod[0]} · Sabit ${mod[1]} · Değişken ${mod[2]}<br>On ana gökcismini birer kez saydık. Ateşi harekete geçme, toprağı somutlaştırma, havayı düşünce paylaşımı, suyu duygusal bağ olarak oku. Öncü başlatır, sabit sürdürür, değişken uyarlar. Sıfır, bir becerinin eksik olduğunu göstermez.`)
 +'<details><summary>Geleneksel yönetici zincirleri</summary>'+signs.slice(0,10).map((_,i)=>'<div>'+chain(i)+'</div>').join('')+'</details>';
 const clusters=zodiac.map((z,i)=>[z,name.slice(0,10).filter((_,j)=>signs[j]===i)]).filter(([,v])=>v.length>=3);
 $('pattern').innerHTML+=clusters.map(([z,g])=>paragraph(z+' kümesi',g.join(', ')+'. Aynı burçtaki bu göstergeleri tek bir kavuşum saymadan derecelerini karşılaştır.')).join('');
 $('allplanets').innerHTML=name.slice(0,10).map((_,i)=>paragraph(describe(i),reading(b,i,'h',ctx))).join('');
 $('houses').innerHTML=b.c.map((l,i)=>{
  const r=ruler[sign(l)],members=name.slice(0,16).filter((_,k)=>b.h[k]===i+1);
  return paragraph(`${i+1}. ev · ${area[i]} · ${degree(l)}`,`${members.length?'Bu evde '+members.join(', ')+' var.':'Bu evde listelenen bir gökcismi veya nokta yok. Bu alanın hayatında eksik olduğu anlamına gelmez.'} Yönetici ${name[r]}, ${b.h[r]}. evde. ${area[i][0].toLocaleUpperCase('tr')+area[i].slice(1)} konusunu ${area[b.h[r]-1]} ile birlikte düşün. ${experiments[i]}`);
 }).join('');
 $('aspectNotes').innerHTML=(top?paragraph('Ana gökcisimleri arasında en dar açı',name[top[0]]+' ve '+name[top[1]]+' · '+dm(top[3])+' sapma. Sapma, tam açıdan uzaklıktır. Yaklaşma ve ayrılma, doğum anındaki hızlardan hesaplanır.'):'')+b.aspects.map(([a,m,k,e])=>paragraph(`${name[a]} – ${name[m]} · ${kinds[k]} · ${dm(e)}`,`${key[a]} ile ${key[m].toLocaleLowerCase('tr')} yan yana. ${angleAdvice[k]} ${pairNotes[a+'-'+m]||experiments[b.h[a]-1]}`)).join('');
 $('extra').innerHTML=[10,11,12,13,14,15].map(i=>paragraph(describe(i),reading(b,i,'h',ctx))).join('')+
 paragraph('Şans noktası nasıl bulundu?',`Güneş merkezinin geometrik yüksekliği ${num(b.alt)}°. ${b.alt>=0?'Gündüz için yükselen + Ay − Güneş':'Gece için yükselen + Güneş − Ay'} kullandık. Bu hesap kazanç öngörüsü vermez.`);
 const focus=(h,advice)=>{
  const r=ruler[sign(b.c[h-1])];
  return paragraph(`${h}. ev · ${degree(b.c[h-1])}`,`${name[r]} yönetiminde, ${area[b.h[r]-1]} temasıyla bağlantılı. Bu alanda ${actions[sign(b.c[h-1])]} fikrini dene. ${advice}`)};
 $('love').innerHTML=paragraph('Yakınlık ve kişisel alan',`Venüs ${zodiac[signs[3]]}, Mars ${zodiac[signs[4]]}. İlgini göstermek için ${actions[signs[3]]}, isteğini dile getirirken ${actions[signs[4]]} sana çekici gelebilir. Bir ilişkide ${needs[moon]} ihtiyacının nasıl karşılandığını düşün.`)+focus(5,'Flörtte, oyun oynarken veya bir çocukla zaman geçirirken ne kadar sonuç odaklısın? Çocuk isteğini ve bakım yükünü açıkça konuş.')+focus(7,'Hayatını paylaşacağın biriyle başka şehre taşınma, aile ziyaretleri ve yalnız zaman hakkında ayrı ayrı konuş.')+focus(8,'Birlikte para harcarken kimin ne kadar katkıda bulunacağı ve kişisel harcamaların sınırı nedir?')+focus(4,'Evinizde bir pazar sabahını ayrı ayrı tarif edin. Hangi ayrıntılar ikiniz için de vazgeçilmez?')+'<p>Geçişlerde “Ortaklık” ve “Değerler ve yakınlık” satırlarına bakabilirsin. Onları tanışma ve paylaşma üzerine düşünme zamanı olarak kullan. Evlilik tarihi, doğurganlık ve çocuk sayısı haritadan belirlenemez.</p>';
 $('work').innerHTML=paragraph('Meslek ve görünürlük · '+degree(b.x[17]),`MC için ${actions[signs[17]]}, günlük emek için ${actions[sign(b.c[5])]} öne çıkıyor. Bir çalışma haftasında ikisine de yer var mı?`)+focus(2,'Daha yüksek gelir ile kendine kalan süreyi aynı tabloda karşılaştır.')+focus(6,'Bir gün boyunca hangi işlerden sonra enerjinin arttığını kaydet.')+focus(10,'Üç rol dene. Kendi başına üret, birine öğret, sonra küçük bir ekibi koordine et. Hangisini tekrarlamak istedin?')+focus(11,'Sana geri bildirim veren insanlara sen hangi konuda destek olabilirsin?');
 $('variation').innerHTML=natal.map(c=>paragraph(date(c.date),`Yükselen ${degree(c.x[16])} · MC ${degree(c.x[17])}. ${name.slice(0,14).filter((n,i)=>c.h[i]!==b.h[i]).join(', ')||'Hiçbir gösterge'} ev değiştirmedi.`.replace(/(.*\. )(.+)( ev değiştirmedi\.)$/,(_,a,v,f)=>a+v+(v==='Hiçbir gösterge'?f:' ev değiştirdi.')))).join('')
 +paragraph('Tam burca geçince',name.slice(0,14).map((n,i)=>b.h[i]!==b.w[i]?n+' '+b.h[i]+' → '+b.w[i]:'').filter(Boolean).join(' · ')||'İlk 14 göstergenin evleri aynı kaldı.')
 +paragraph('Ev başlangıcına denk gelmeyen burçlar',zodiac.filter((_,i)=>!b.c.some(l=>sign(l)===i)).join(', ')||'Her burçta bir ev başlıyor.');
 $('coordinates').textContent=`${profile.home.lat}°, ${profile.home.lon}° · ${profile.home.zone} · UTC${profile.offset} · Evrensel saat ${profile.utc} · ${b.fallback?'Porphyry':'Placidus'}`;
 $('yearIntro').textContent=`Konum varsayımı her yıl ${profile.base.city}. Dönüş, Güneş’in doğum boylamına tekrar geldiği an. Seçici doğum günü yılını gösterir. Gerçek dönüş komşu güne veya yıla denk gelebilir. İlerletim için bir yaşa doğumdan sonraki bir gün karşılık gelir. Saatler ${profile.base.zone} bölgesine göre.`;
 $('period').textContent=`${profile.start}–${profile.start+30} · UTC takvim yılları, yerel gösterim ${profile.base.zone}. İlk gökcismi hareket eden, ikincisi doğum hedefi. Geri hareket yüzünden bir temas tekrarlanabilir.`;
 $('citiesInfo').textContent=`${rel.length} konum · Beyaz nokta şehri gösterir. Aynı enlemdeki boylam farkını ölçüyoruz. Bu bir mesafe veya mutluluk puanı değildir. Haritanın saat seçimi yalnızca hatları değiştirir.`;
}
