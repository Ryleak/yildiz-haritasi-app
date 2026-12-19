import {thread} from './thread.js';
import {aspectReading} from './aspect-readings.js';
import {signReading} from './sign-readings.js';
import {houseReading} from './houses.js';
import {topics,connection} from './connections.js';
import {overview} from './overview.js';
import {placementNote} from './placements.js';
import {pointReading,moonPhase,balance,shapeReading,returnReading} from './points.js';
import {owner,sign,structure,aspectReport,theme,tech} from './evidence.js';
const $=id=>document.getElementById(id);
const paragraph=(head,text)=>`<p><b>${head}</b><br>${text}</p>`;
const notes=text=>`<span class="symbol">${text}</span>`;
const houseThemes=[
'Yükselen, birinci evin başlangıcını gösterir. Bu ev ilk izlenim ve kişinin dış dünyaya yaklaşımıyla ilişkilidir.|The Ascendant marks the starting point. This house concerns the theme of presenting oneself to the outside world.',
'Kişinin elindeki kaynaklar ve bunlara biçilen değer ele alınır. Sekizinci evde kaynakların paylaşımı öne çıkar.|This house concerns personal resources and how they are valued. The eighth shifts the emphasis to sharing resources.',
'Bilginin edinilmesi, aktarılması ve yakın çevreyle alışveriş burada birlikte incelenir.|This house connects acquiring information, communicating it and exchanging ideas with the immediate environment.',
'Yerleşim, köken ve özel hayat aynı başlıkta toplanır. Karşı uçta kamusal rolü simgeleyen onuncu ev bulunur.|Home, roots and private life share this house. Its opposite is the tenth house of public roles.',
'Yaratıcı ifade, oyun ve çocuklar bu evin geleneksel konularıdır. Yerleşimler ebeveynlik, çocuk sayısı veya doğum tarihi hakkında veri vermez.|Creative expression, play and children are traditional topics here. Placements cannot establish parenthood, number of children or birth dates.',
'Gündelik işin yürütülmesi ve hizmet ele alınır. Bu alanın mesleki unvandan ayrılması, altıncı ve onuncu evlerin ayrı okunmasını sağlar.|The focus is on everyday tasks and service. The distinction between practice and public office separates this house from the tenth.',
'İkili ilişkilerde karşılıklılık, ortaklık ve anlaşmalar öne çıkar. Aynı semboller farklı birliktelik biçimlerinde kullanılır.|Reciprocity and agreements apply to partnerships of several kinds. This house does not distinguish a particular relationship outcome.',
'Ortak kaynaklar ve güven birlikte değerlendirilir. Kişisel varlıkları konu alan ikinci ev bu eksenin diğer ucudur.|Shared resources and trust are read together. Personal assets belong to the opposite end of this axis.',
'Yüksek öğrenim, dünya görüşü ve uzaklarla bağlantı bu evin konularıdır. Buradan ülke, okul veya kabul tarihi seçilemez.|Higher education, worldview and distant places fall within this house. A chart cannot select a country, school or admission date.',
'Toplumdaki konum ve mesleki sorumluluk ele alınır. Buradaki gösterge belirli bir meslek ya da gelir düzeyi tayin etmez.|Public standing and professional responsibility are considered here. A placement cannot determine an occupation or income.',
'Grup üyeliği, arkadaşlıklar ve ortak amaçlar bu alanda buluşur. Beşinci evin bireysel üretimiyle aynı eksendedir.|Group membership, friendship and shared aims occupy the opposite end of the axis from individual creativity.',
'Görünür faaliyetin dışında kalan süreçler ve geri çekilme bu evle ilişkilendirilir. Bu sembollerden psikolojik tanı çıkarılamaz.|This house concerns withdrawal and processes outside public view. These symbols cannot support a psychological diagnosis.'
];
const pick=(s,en)=>s.split('|')[+en];
export function placement(b,p,hs,c){
 const {en,t,name,areas,house,degree}=c;
 const h=b[hs][p],s=sign(b.x[p]);
 if(p>=10){
  const detail=[
   'Ay yörüngesinin ekliptiği kuzeye doğru kestiği nokta.|The ascending intersection of the Moon’s orbit with the ecliptic.',
   'Kuzey düğümünün tam karşısında yer alır.|Exactly opposite the North Node.',
   'Kiron’un hesaplanan ekliptik boylamı kullanılır.|This uses the calculated ecliptic longitude of Chiron.',
   'Ortalama Ay apojesi kullanılır. Fiziksel bir gökcismi değildir.|The mean lunar apogee is a calculated point.',
   'Gündüz ASC + Ay − Güneş, gece ASC + Güneş − Ay formülü uygulanır.|The formula is ASC + Moon − Sun by day and ASC + Sun − Moon by night.',
   'Ekliptiğin asal düşeyle batıdaki kesişimidir.|The western intersection of the ecliptic and prime vertical.',
   'Ekliptiğin doğu ufkuyla kesişimidir.|The ecliptic intersects the eastern horizon here.',
   'Ekliptiğin yerel üst meridyenle kesişimidir.|The intersection of the ecliptic with the upper meridian.'
  ][p-10];
  return `<p>${notes(pointReading(p,s,h,c))}</p>${tech(degree(b.x[p])+' · '+house(h)+'<br>'+pick(detail,en),t)}`;
 }
 const ruler=owner(b.x[p]);
 const base=h-1;
 const text=placementNote(p,h,en);
 const signText=signReading(p,s,en)||'';
 const left=hs==='h'?b.c[base]:s*30;
 const right=hs==='h'?b.c[h%12]:(s+1)*30;
 const distance=x=>c.dm((x+360)%360);
 const nearer=(b.x[p]-left+360)%360<=(right-b.x[p]+360)%360;
 const d=nearer?distance(b.x[p]-left):distance(right-b.x[p]);
 return `<p>${notes(text+(signText?' '+signText:''))}</p>${tech(`${degree(b.x[p])}${b.v[p]<0?' ℞':''}<br>${t('En yakın ev sınırı','Nearest cusp')} · ${house(nearer?h:h%12+1)} · ${d}<br>${t('Geleneksel burç yöneticisi','Traditional sign ruler')} · ${name[ruler]} · ${degree(b.x[ruler])} · ${house(b[hs][ruler])}`,t)}`;
}
export function annual(ch,c,hs='h'){
 const {t,degree,house,name,areas}=c,area=areas[ch[hs][0]-1];
 return [ch.year,area[0].toLocaleUpperCase(c.en?'en':'tr')+area.slice(1),
  '<p>'+notes(returnReading(ch,hs,c))+'</p>'+tech(`ASC ${degree(ch.x[16])} · MC ${degree(ch.x[17])}<br>`+[0,1,5,6].map(i=>name[i]+' · '+house(ch[hs][i])).join(' / ')+'<br>'+t('İkincil ilerletim','Secondary progression')+' · '+name[0]+' '+degree(ch.progress[0])+' · '+name[1]+' '+degree(ch.progress[1]),t)];
}
export function readChart({natal},profile,c){
 const {t,en,name,zodiac,kinds,dm,degree,num,areas,house}=c;
 const b=natal[1],{groups,loops,main,chains,paths}=structure(b);
 $('overview').innerHTML=overview(b,main,c);
 const master=owner(b.x[16]), near=main[0];
 const item=i=>`${name[i]} · ${degree(b.x[i])}${b.v[i]<0?' ℞':''} · ${house(b.h[i])}`;
 const aspectName=([a,p,k,e])=>name[a]+' – '+name[p]+' · '+kinds[k]+' '+k+'° · '+t('sapma','orb')+' '+dm(e);
 const peak=Math.max(...groups.map(v=>v.length));
 const strongest=groups.flatMap((v,i)=>v.length===peak?[house(i+1)+' ('+v.map(p=>name[p]).join(', ')+')']:[]);
 const change=natal.map(ch=>name.slice(0,10).flatMap((n,i)=>ch.h[i]===b.h[i]?[]:[n+' '+b.h[i]+' → '+ch.h[i]]));
 const unique=[...new Set(change.flat().map(x=>x.split(' ')[0]))];
 const diff=b.h.slice(0,10).flatMap((v,i)=>v===b.w[i]?[]:[name[i]+' '+v+' → '+b.w[i]]);
 const asp=near?aspectName(near):item(master);
 $('character').textContent=t('Haritanın ölçülebilir özellikleri','Chart measurements');
 $('sentence').textContent=(near?t('On gökcismi arasındaki en dar açı','Closest aspect among ten bodies'):t('Yükselen yöneticisi','Ascendant ruler'))+' · '+asp;
 $('basis').textContent=t('En fazla yerleşim','Highest count')+' · '+strongest.join(' / ');
 $('why').textContent=t('Açılar, hedef açıdan mutlak uzaklığa göre sıralanır. Bu bir önem veya kişilik puanı değildir.','Aspects are sorted by absolute deviation from the target angle. The ranking carries no personality score.');
 const shifts=natal.flatMap(ch=>[16,17].flatMap(p=>sign(ch.x[p])===sign(b.x[p])?[]:[ch.date.slice(11)+' · '+(p===16?'ASC':'MC')+' · '+zodiac[sign(b.x[p])]+' → '+zodiac[sign(ch.x[p])]+' · '+name[owner(b.x[p])]+' → '+name[owner(ch.x[p])]]));
 const others=unique.length?t(`On dakikalık bir fark ${unique.join(', ')} için yaşam alanını değiştiriyor. Doğum saatinden tam emin değilsen bu başlıkların ev yorumlarını esnek oku.`,`A ten-minute difference moves ${unique.join(', ')} to another area of life. If the birth time is uncertain, read those house notes loosely.`):t('Doğum saatin on dakika oynasa bile gezegenlerin yaşam alanları aynı kalıyor. Yorumun bu yönden sağlam.','Even if the birth time shifts by ten minutes, the planets keep their areas of life. The reading is steady in this respect.');
 const layers=[
  [t('Doğum saatin ne kadar belirleyici?','How much does the birth time matter?'),others,natal.map(ch=>ch.date.slice(11)+' · ASC '+degree(ch.x[16])+' · MC '+degree(ch.x[17])).join('<br>')+'<br>'+t('Tam burç evlerine geçince','Under whole sign houses')+' · '+(diff.join(' · ')||t('değişiklik yok','no change'))]
 ];
 if(shifts.length)layers.push([t('Saat değişince eksen burcu da değişiyor','A chart angle changes sign'),t('Birkaç dakikalık fark yükselenini ya da mesleki yönünü başka bir burca taşıyabiliyor. Nüfus kaydındaki saati kontrol etmek sende gerçekten fark yaratır.','A few minutes can move your Ascendant or professional angle into another sign. Checking the recorded birth time makes a real difference for you.'),shifts.join('<br>')]);
 $('connections').innerHTML=layers.map(([title,body,why])=>`<section><h3>${title}</h3><p>${body}</p>${tech(why,t)}</section>`).join('');
 const connected=main.filter(row=>row.slice(0,2).includes(master));
 const linked=connected.slice(0,2);
 const linkText=linked.map(r=>aspectName(r)).join('<br>');
 $('second').innerHTML=`<h3>${t('Haritanı yöneten gezegen','The planet that rules your chart')} · ${name[master]}</h3>${thread(b,linked,main,c)||`<p class="symbol">${t(name[master]+' diğer gezegenlerle belirgin bir bağ kurmuyor. Bu, kendi yolunu başkalarının desteğine az yaslanarak çizdiğini anlatır.',(master<2?'The ':'')+name[master]+' stands apart from the other planets. It suggests a path drawn with little reliance on others.')}</p>`}${tech(degree(b.x[16])+' → '+item(master)+(linkText?'<br>'+linkText:''),t)}`;
 const portrait=i=>`<section class="portrait"><h3>${name[i]} · ${zodiac[sign(b.x[i])]}</h3><small class="cap">${areas[b.h[i]-1]} · ${house(b.h[i])}</small>${placement(b,i,'h',c)}</section>`;
 const phase=moonPhase(b.x[1]-b.x[0],c);
 $('signature').innerHTML=[0,1,16].map(portrait).join('')+`<section class="portrait"><h3>${t('Doğduğun günün Ay’ı','The Moon on the day you were born')} · ${phase.name}</h3><p>${notes(phase.text)}</p>${tech(t('Ay ile Güneş’in yönlü boylam farkı','Directed Moon–Sun longitude difference')+' '+num((b.x[1]-b.x[0]+360)%360)+'° · '+t('aydınlık oranı','illuminated fraction')+' '+num(b.light*100)+'%',t)}</section>`;
 $('allplanets').innerHTML=[2,3,4,5,6].map(portrait).join('')+'<p class="symbol"><small>'+t('Uranüs, Neptün ve Plüton bir burçta yıllarca kalır. Burçları bütün bir kuşakta ortak olduğu için, burada senin haritandaki yaşam alanlarına bakıyoruz.','Uranus, Neptune and Pluto spend years in a sign. A whole generation shares those signs, so these notes focus on the areas of life they touch in your chart.')+'</small></p>'+[7,8,9].map(portrait).join('');
 $('extra').innerHTML=[10,11,12,13,14,15,17].map(portrait).join('');
 const counts=(labels,n)=>labels.map((v,i)=>v+' '+b.x.slice(0,10).filter(x=>sign(x)%n===i).length).join(' · ');
 const patternTech=paragraph(t('On gökcisminin burçlara dağılımı','Signs occupied by the ten bodies'),counts(t(['Ateş','Toprak','Hava','Su'],['Fire','Earth','Air','Water']),4)+'<br>'+counts(t(['Öncü','Sabit','Değişken'],['Cardinal','Fixed','Mutable']),3))+
  paragraph(t('Geleneksel yönetici zincirleri','Traditional rulership chains'),t('Her ok, göstergenin bulunduğu burcun yöneticisine gider. İlk tekrar zinciri bitirir.','Each arrow leads to the traditional ruler of the occupied sign. The chain ends at the first repetition.')+'<br>'+chains.map(chain=>chain.map(i=>name[i]).join(' → ')).join('<br>'));
 $('pattern').innerHTML=`<p>${notes(balance(b.x.slice(0,10),en))}</p>`;
 const path=i=>house(i+1)+' · '+degree(b.c[i])+' → '+name[owner(b.c[i])]+' → '+house(paths[i]+1);
 const exchange=(i,j)=>{
  if(i===4&&j===5)return t('Beşinci ev oyunu ve yaratıcı ifadeyi, altıncı ev bir işi düzenli biçimde sürdürmeyi anlatır. İki ev birbirinin yöneticisini ağırladığında, bir uğraştan alınan keyif ile o uğraşta ustalaşmak için gereken tekrar aynı bağın iki yönü olarak okunur.','The fifth house concerns play and creative expression, the sixth the regular work of developing a skill. With each ruler in the other house, enjoyment of a pursuit and the practice needed to refine it become two sides of one theme.');
  if(i===9&&j===10)return t('Onuncu evdeki mesleki rol ile on birinci evdeki ortak amaçlar arasında çift yönlü bir bağ var. Bir topluluk içinde üstlenilen görev, mesleki konuma anlam katarken o konum da grubun ortak çalışmalarındaki sorumluluğu biçimlendirir.','The tenth house of professional roles and the eleventh house of shared aims form a two-way connection. Work within a group gives context to a public role, while that role shapes the responsibilities taken on within the group.');
  if(i===0&&j===6)return t('Birinci ev kişinin kendi yönünü, yedinci ev bir başkasıyla kurulan ortaklığı anlatır. İki yönetici karşılıklı yerleştiğinde, kişisel seçimlerin ilişkiye ve ortak kararların kişisel alana nasıl yansıdığı öne çıkar.','The first house represents individual direction and the seventh a partnership. The exchange brings out how individual choices affect a partnership and how joint decisions affect personal autonomy.');
  if(i===1&&j===7)return t('Kişisel imkânlar ve paylaşılan kaynaklar aynı eksenin iki ucunda yer alır. Yöneticilerin karşılıklı yerleşimi, bir paylaşımın kişisel karar alanını nasıl etkilediğine dikkat çeker.','Personal and shared resources occupy opposite ends of the same axis. The exchange highlights how sharing can affect an individual’s freedom to decide.');
  return t(`Bu iki ev birbirinin yöneticisini ağırlıyor. Böylece ${areas[i]} ile ${areas[j]} arasında iki yönlü bir bağlantı kuruluyor.`,`Each house contains the ruler of the other, creating a two-way link between ${areas[i]} and ${areas[j]}.`);
 };
 $('figureNotes').innerHTML=loops.map(([i,j])=>paragraph(t('Birbirini besleyen iki alan','Two areas that feed each other'),notes(exchange(i,j)))+tech(path(i)+'<br>'+path(j),t)).join('');
 $('houses').innerHTML=(en?'':'<p class="symbol">Her ev hayatının bir bölümünü anlatır. İçinde gezegen olmayan bir ev boş ya da sorunlu değildir. O konu sende daha sakin yürür ve bağlandığı alandan beslenir.</p>')+groups.map((g,i)=>{
  const h=i+1, cusp=b.c[i],width=(b.c[h%12]-cusp+360)%360;
  const guests=g.length?t('Bu alanda yer alan gezegenlerin','Planets in this area')+' · '+g.map(p=>name[p]).join(', '):'';
  return `<section><h3 class="cap">${areas[i]}</h3><small>${house(h)}</small>${en?`<p>${notes(connection(i,paths[i],c,paths.slice(0,i).filter((v,k)=>v===paths[i]&&v!==k).length))}${guests?'<br><small>'+guests+'</small>':''}</p>`:`<div class="symbol">${houseReading(b,i,paths,g,c)}</div>`}`+tech(house(h)+' · '+degree(cusp)+' · '+t('genişlik','span')+' '+dm(width)+'<br>'+path(i)+(g.length?'<br>'+g.map(p=>name[p]+' '+degree(b.x[p])).join(' / '):'')+'<br>'+pick(houseThemes[i],en),t)+'</section>';
 }).join('');
 const shapes=[];
 for(let a=0;a<8;a++)for(let m=a+1;m<9;m++)for(let p=m+1;p<10;p++){
  const edges=[[a,m],[a,p],[m,p]].map(([x,y])=>main.find(r=>r[0]===x&&r[1]===y));
  if(edges.some(r=>!r))continue;
  const pattern=edges.map(r=>r[2]).sort((x,y)=>x-y).join('/');
  const label={'0/0/0':t('Üçlü kavuşum','Triple conjunction'),'90/90/180':t('T-kare','T-square'),'60/60/120':t('İki altmışlık ve bir üçgen','Two sextiles and a trine'),'120/120/120':t('Büyük üçgen','Grand trine'),'0/60/60':t('Kavuşum ve iki altmışlık','Conjunction and two sextiles')}[pattern];
  if(label)shapes.push(paragraph(label+' · '+[a,m,p].map(i=>name[i]).join(', '),notes(shapeReading(pattern,en)))+tech(edges.map(aspectName).join('<br>'),t));
 }
 $('shapeNotes').innerHTML=shapes.join('');
 $('aspectNotes').innerHTML=main.map(row=>aspectReport(b,row,c,true)).join('');
 const axes=[[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]];
 const byHouse=axes.map(([i,j])=>({
  label:house(i+1)+' ↔ '+house(j+1),
  sum:groups[i].length+groups[j].length,
  text:[i,j].map(q=>house(q+1)+' · '+groups[q].length).join(' / ')
 })).sort((a,b)=>b.sum-a.sum);
 $('pattern').innerHTML+=tech(patternTech+paragraph(t('Karşılıklı evlerin dağılımı','Distribution by opposite houses'),byHouse.map(r=>r.text+' · '+t('toplam ','total ')+r.sum).join('<br>')),t);
 const own=b.x.slice(0,7).flatMap((x,i)=>owner(x)===i?[name[i]]:[]);
 if(own.length)$('figureNotes').innerHTML+=paragraph(t('Kendi evinde olan gezegenlerin','Planets at home in your chart')+' · '+own.join(', '),notes(t('Bir gezegen kendi burcundayken en rahat hâliyle çalışır. Bu başlıklarda başkasından öğrenmeden önce kendi yöntemine güvenebilirsin.','A planet in its own sign works at its most natural. In these matters, your own method is a good place to start.')));
 const themes=ids=>ids.map(i=>path(i)).join('<br>');
 const reading=topics(b,paths,c);
 $('love').innerHTML=paragraph(t('Birliktelik ve karşılıklılık','Partnership and reciprocity'),notes(reading.love+' '+t('Sevgiyi gösterme biçimin için Venüs’e bakılır.','Venus shows how affection is expressed.')+' '+signReading(3,sign(b.x[3]),en)))+tech(themes([4,6,7])+'<br>'+item(3)+'<br>'+main.filter(r=>r.slice(0,2).includes(3)).map(aspectName).join('<br>'),t);
 $('work').innerHTML=paragraph(t('Çalışma hayatı ve mesleki rol','Work and professional identity'),notes(reading.work+' '+pointReading(17,sign(b.x[17]),b.h[17],c)))+tech(themes([1,5,9,10]),t);
 $('jobNotes').innerHTML=paragraph(t('Öğrenim ile meslek arasındaki bağ','Education and professional roles'),notes(reading.study))+tech(themes([8,9]),t);
 $('variation').innerHTML=tech(natal.map((ch,i)=>paragraph(ch.date+' · ASC '+degree(ch.x[16])+' · MC '+degree(ch.x[17]),change[i].join(' · ')||t('Ana hesaba göre değişen ev yok.','No house change relative to the primary chart.'))).join(''),t);
 const crossPairs=[[4,5],[9,10],[6,9],[8,9]];
 for(const [i,j] of crossPairs){
  const x=owner(b.c[i]),y=owner(b.c[j]);
  if(x===y)continue;
  const edge=main.find(r=>r[0]===Math.min(x,y)&&r[1]===Math.max(x,y));
  if(!edge)continue;
  const dest=i===6?'love':i===8?'jobNotes':i===4?'figureNotes':'work';
  const [p,q,k]=edge;
  $(dest).innerHTML+=`<p><b class="cap">${theme(p,q,en)}</b><span class="symbol">${aspectReading(p,q,k,en)||''}</span></p>`+tech(house(i+1)+' ↔ '+house(j+1)+' · '+t('yöneticiler arasındaki açı','aspect between rulers')+'<br>'+aspectName(edge),t);
 }
 $('coordinates').textContent=profile.home.lat+'°, '+profile.home.lon+'° · '+profile.home.zone+' · UTC'+profile.offset+' · '+profile.utc+' UTC · '+(b.fallback?'Porphyry':'Placidus');
 $('yearIntro').textContent=profile.base.city+' · '+t('Her doğum gününde Güneş doğduğun andaki yerine döner. O anın haritası, önündeki yılın ana konusunu anlatır.','Each birthday the Sun returns to where it stood when you were born. The chart of that moment describes the main subject of the year ahead.');
 $('period').textContent=profile.start+'–'+(profile.start+30)+' · '+t('Hangi yaşta hangi konunun öne çıktığını gösterir. Yan yana birkaç tarih varsa aynı konu o dönemde birden fazla kez gündeme gelir. Tarihler kesin olay değil, temanın en belirgin olduğu günlerdir.','This shows which subject comes forward at which age. Several dates side by side mean the subject returns more than once in that period. The dates mark when a theme is strongest and do not fix events.');
 $('citiesInfo').textContent=t('Haritan dünyanın her yerinde aynı çalışmaz. Kimi şehirde işin, kimi şehirde aşk ya da yuva teması öne çıkar. Bir konu seç, sana en yakın duran şehirleri gör.','Your chart does not work the same way everywhere. In one city work comes forward, in another love or home. Choose a subject to see the cities that stand closest to you.');
}
