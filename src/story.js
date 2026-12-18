import {houseLink} from './house-stories.js';
import {planetTexts} from './interpret.js';
const sign=x=>Math.floor(x/30);
const rulers=[4,3,2,1,0,2,3,4,5,6,6,5];
const houses=[
'İlk karşılaşmada insanlara gösterdiğin tarafın',
'Para kazanırken seni en çok motive eden şey',
'Bir konuyu öğrenirken sana en iyi gelen yol',
'Bir yere yuva diyebilmen için aradığın şey',
'Aşkta ve oyunlarda seni heyecanlandıran şey',
'Bir iş gününü senin için verimli kılan şey',
'Uzun süreli bir ilişkide seni en çok etkileyen özellik',
'Birine güvenebilmen için aradığın güvence',
'Başka bir ülkede eğitim görmenin en çekici yanı',
'Mesleğinde tanınmak istediğin özellik',
'Bir arkadaş grubunda üstlendiğin rol',
'Kendinle baş başa kaldığında sana iyi gelen şey'];
const how=[
'öne çıkıp ilk adımı atan yanın|sakin ve sağlam duruşun|sohbeti bir anda canlandıran merakın|karşısındakini kollayan yanın|kendinden emin tavrın|ayrıntıları sessizce gözleyen yanın|ortamın havasını yumuşatan inceliğin|kolay okunmayan, dikkatli tarafın|yeni insanlara duyduğun ilgi|mesafeli ve ölçülü tavrın|kendine özgü bakışın|karşındakinin duygusunu sezme becerin',
'kimseye bağımlı kalmamak|birikiminin kalıcı olması|birden fazla beceriden gelir elde etmek|ailene ve kendine güvenli bir hayat kurmak|emeğinin değerinin bilinmesi|ustalaştıkça gelirinin artması|hakkaniyetli bir ortaklık kurmak|zor günlerde kontrolü kaybetmemek|seyahat edebilecek özgürlüğe kavuşmak|uzun vadeli bir hedefi finanse etmek|başkalarından farklı bir iş modeli kurmak|inandığın bir işe kaynak ayırabilmek',
'hemen uygulamak|acele etmeden tekrar etmek|konuşarak bağlantı kurmak|bilgiyi kişisel bir anıya bağlamak|başkasına göstermek|konuyu küçük parçalara ayırmak|iki farklı görüşü karşılaştırmak|ilk cevabın arkasındaki nedeni araştırmak|büyük resmi görmek|basamakları belirli bir program izlemek|alışılmış yöntemin dışına çıkmak|bir sahne veya hikâye hayal etmek',
'kendi kurallarını koyabilmek|değişmeyen bir düzen|uzun sohbetler|aile sıcaklığı|sevdiklerini ağırlayabileceğin bir alan|işlevsel ve düzenli bir ortam|ortak zevklerle kurulmuş bir ev|mahremiyet|dünyaya açılan bir kapı|yıllarca güvenebileceğin sağlam bir temel|alışılmış aile rollerinden bağımsızlık|dışarıdaki gürültüden uzaklaşmak',
'ilk adımın heyecanı|aceleye gelmeyen bir yakınlık|zekice bir karşılık|tanıdık ve sıcak bir ortam|beğenildiğini hissetmek|küçük ayrıntılarda birbirini tanımak|iki tarafın aynı ritmi yakalaması|yoğun bir çekim|birlikte bilinmeyene açılmak|emek verdikçe ustalaşmak|beklenmedik bir sürpriz|ortak bir hayalin içinde kaybolmak',
'hızlı karar alabilmek|istikrarlı bir tempo|çeşitlilik|güvendiğin bir ekip|inisiyatifinin görülmesi|işleyen bir yöntem|adil görev dağılımı|çetrefilli bir sorunun köküne inmek|yeni bir beceri edinmek|sonucu belli bir plan|yöntemini kendin seçmek|birinin hayatını kolaylaştırmak',
'doğrudanlık|sadakat|zihinsel canlılık|şefkat|cömertlik|günlük hayattaki özen|kararları paylaşabilmek|duygusal dürüstlük|birlikte büyürken birbirine özgürlük tanımak|sözünün arkasında durmak|farklılıklara saygı|söze dökülmeyeni de anlayabilmek',
'zor durumda hızla yanında durması|tutarlı davranması|konuşulması zor konulardan kaçmaması|kırılgan tarafını koruması|yanında olduğunu açıkça göstermesi|küçük sözleri bile unutmaması|yükü adil bölüşmesi|sırlarını saklaması|açık sözlülüğü|uzun vadeli yükümlülüklerini yerine getirmesi|sınırlarına saygı duyması|hata yaptığında anlayış gösterebilmesi',
'tek başına yeni bir hayat başlatmak|kalıcı bir meslek edinmek|bir dili yerinde öğrenmek|uzakta da kendine bir aile kurmak|yeteneğini daha geniş bir çevreye göstermek|uygulamalı bir alanda derinleşmek|başka kültürlerle ortaklık kurmak|araştırma kaynaklarına erişmek|dünya görüşünü genişletmek|uluslararası geçerliliği olan bir uzmanlık kazanmak|öncü araştırmalara katılmak|başka bir kültürün sanatını içeriden tanımak',
'karar cesaretin|güvenilirliğin|karmaşık şeyleri anlatabilmen|insanlara güven vermen|yaratıcı liderliğin|işçiliğindeki titizlik|uzlaştırıcı tavrın|krizleri çözebilmen|öğretme becerin|stratejik sabrın|yerleşik sistemlere yeni bir yöntem getirebilmen|insanların dile getirmediği ihtiyaçları sezmen',
'ilk adımı atan kişi|istikrarı sağlayan dost|insanları tanıştıran kişi|sırdaş|gruba neşe katan kişi|organizasyonu toparlayan kişi|arabulucu|zor günde yanında kalan dost|yeni maceralar öneren yol arkadaşı|uzun vadeli planları üstlenen kişi|farklı fikirleri savunan kişi|kimsenin fark etmediği bir kırgınlığı sezen dost',
'bedenini hareket ettirmek|sevdiğin tatlara ve tanıdık seslere dönmek|zihnindekileri yazıya dökmek|eski anılara dönmek|kendin için bir şey yaratmak|dağınık kalan işleri toparlamak|güzel ve sakin bir çevrede bulunmak|saklı tuttuğun duyguları anlamlandırmak|yeni bir yolculuk düşlemek|yarının planını netleştirmek|başkasına açıklama yapmadan düşünmek|hayal gücüne alan bırakmak'].map(t=>t.split('|'));
export function house(b,i,{name,degree},summary={}){
 const s=sign(b.c[i]),r=rulers[s],j=b.h[r]-1;
 const opening=[
 `İnsanların sende ilk fark ettiği özellik ${how[i][s]}.`,
 `Para konusunda seni harekete geçiren en güçlü istek ${how[i][s]}.`,
 `Yeni bir konuyu kavramanın sana en doğal gelen yolu ${how[i][s]}.`,
 `Bir yere yerleşirken senin için önemli olan ${how[i][s]}.`,
 `Seni birine yaklaştıran şey ${how[i][s]} olabilir.`,
 `İşinin en tatmin edici yanı çoğu zaman ${how[i][s]}.`,
 `Birlikte hayat kuracağın kişide aradığın özellikler arasında ${how[i][s]} öne çıkıyor.`,
 `Güvenini kazanan birinin en belirgin özelliği ${how[i][s]} olabilir.`,
 `Başka bir ülkede okuma fikrinin sana en çekici gelen yanı ${how[i][s]}.`,
 `İşinde seni başkalarından ayıran özellik ${how[i][s]}.`,
 `Arkadaşların arasında genellikle “${how[i][s]}” olarak tanınabilirsin.`,
 `Günün gürültüsü geride kaldığında ${how[i][s]} sana iyi gelebilir.`
 ];
 const members=name.slice(0,14).filter((n,k)=>b.h[k]===i+1);
 const link=houseLink(i,j);
 const marks=b.h.slice(0,10).flatMap((n,p)=>n===i+1?[p]:[]);
 const together=b.aspects.find(([a,p,k])=>p<10&&marks.includes(a)&&marks.includes(p)&&k===0);
 const memberText=marks.map(p=>`<b>${name[p]} · ${degree(b.x[p])}</b><br>${reading(b,p,'h')}`).join('<br><br>');
 const close=together?`<br><small>${name[together[0]]} ve ${name[together[1]]} bu evde kavuşumda.</small>`:'';
 const more=marks.length?`<details><summary>${marks.map(p=>name[p]).join(' · ')} bu evde</summary>${memberText}${close}</details>`:'';
 return `<p><b>${i+1}. ev · ${degree(b.c[i])}</b><br>${opening[i]} ${link===summary.narrative?'<a href="#baglar">Bu bağ ana temalarda anlatılıyor ↑</a>':link}<br><small>Yönetici · ${name[r]} (${j+1}. ev)${members.length?' &nbsp; | &nbsp; Yerleşimler · '+members.join(', '):''}</small></p>${more}`;
}
export function reading(ch,i,hs){
 const h=ch[hs][i]-1,s=sign(ch.x[i]);
 if(i===16||i===17)return houses[i===16?0:9]+' '+how[i===16?0:9][s]+' olabilir.';

 if(i>=10)return [
 'Alıştığın rolün dışına çıkmanın yolu burada kendi isteğini daha açık dile getirmekten geçebilir.',
 'Zorlandığında kendini iyi bildiğin bu role dönerken bulabilirsin.',
 'Başlangıçta acemilik hissettiğin bir alanda başkalarının zorlandığı noktaları herkesten önce fark edebilirsin.',
 'İçinden geldiği gibi davranmakla çevrenin beklentisini karşılamak arasında kaldığın anlar bu noktayı görünür kılar.',
 'Kendini zorlamadan yapabildiğin bir işin başkasına ne kadar değerli geldiğini sonradan fark edebilirsin.',
 'Sıradan görünen bir karşılaşmanın anlamını ancak yıllar sonra kavrayabilirsin.'
 ][i-10]+' '+houses[h]+' '+how[h][s]+' olabilir.';
 const copy=planetTexts[i][h];
 if(i<7)return copy;
 if(i===8&&h===8&&s===10&&ch.aspects.some(([a,b,k])=>a===6&&b===8&&k===90))
  return 'Yabancı bir şehirde okumayı düşündüğünde, hayalinde sınıftan önce orada tanışacağın insanlar canlanabilir. Satürn ile Neptün arasındaki kare, o çevreye duyduğun özlemin okulun gerçek imkânlarını nasıl gölgeleyebileceğini anlatır.';
 if(i===9&&h===5&&ch.aspects.some(([a,b,k])=>a===2&&b===9&&k===0))
  return 'Bir hatanın her seferinde başka bir yerde belirdiğini gördüğünde bütün süreci geriye doğru izleyebilirsin. Merkür ile Plüton’un kavuşumu, aksaklığın nerede başladığını bulup bunu başkalarına da anlatma isteğine işaret eder.';
 return copy;
}
