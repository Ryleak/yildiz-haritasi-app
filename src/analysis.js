import {terms,owner,sign,structure,aspectReport,theme} from './evidence.js';
const $=id=>document.getElementById(id);
const paragraph=(head,text)=>`<p><b>${head}</b><br>${text}</p>`;
const notes=text=>`<span class="symbol">${text}</span>`;
const meanings=[
'Kişisel irade ve kendini ifade etme|Identity and self-expression',
'Duygusal güven ve alışkanlıklar|Emotional security and habits',
'Düşünce, öğrenme ve iletişim|Thought, learning and communication',
'Yakınlık, değerler ve uyum|Affection, values and harmony',
'Girişim, mücadele ve eylem|Initiative, competition and action',
'Genişleme, anlam arayışı ve öğrenim|Growth, meaning and study',
'Sınırlar, süre ve sorumluluk|Limits, time and responsibility',
'Bağımsızlık ve değişim|Independence and change',
'İdeal, imgelem ve belirsizlik|Ideals, imagination and uncertainty',
'Güç ve dönüşüm|Power and transformation'
];
const houseThemes=[
'Başlangıç noktası yükselendir. Buradaki inceleme, kişinin kendini dış dünyaya nasıl sunduğu temasıyla sınırlıdır.|The Ascendant marks the starting point. This house concerns the theme of presenting oneself to the outside world.',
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
const special={
 '1-2':'Ay’ın güven teması, ikinci evde kişisel kaynakların sürekliliği üzerinden ele alınır. Bu eşleşme birikim miktarını göstermez.|The Moon’s security theme is framed in terms of continuity of personal resources. No amount of savings can be inferred.',
 '2-6':'Merkür’ün bilgiyi sınıflandırma işlevi, altıncı evin iş düzeniyle birlikte okunur. Buradaki ortak konu bilginin uygulamada nasıl düzenlendiğidir.|Mercury brings the organisation of information into the sixth house of daily work. The shared theme is how information is structured in practice.',
 '3-7':'Venüs ile yedinci evde yakınlık ve karşılıklı alışveriş temaları örtüşür. Bu örtüşme ilişkinin niteliğini ya da süresini ölçmez.|Venus and the seventh house overlap in the themes of affection and reciprocity. That overlap measures neither relationship quality nor duration.',
 '4-5':'Mars’ın eylem ilkesi, beşinci evde oyunun rekabet yönünü belirginleştirir. Buradan belirli bir spor dalı çıkarılamaz.|Mars brings the competitive aspect of play into the fifth-house reading. The placement does not identify a particular activity.',
 '5-10':'Jüpiter’in genişleme teması onuncu evde kamusal görevlerin kapsamıyla ilişkilendirilir. Bu, kariyer sonucuna ilişkin bir olasılık hesabı değildir.|Jupiter’s expansion theme concerns the scope of public responsibilities here. It carries no probability of a career outcome.',
 '6-11':'Satürn’ün sınır ve sorumluluk temaları on birinci evde grup içindeki yükümlülükler ve üyelik koşulları üzerinden okunur.|In the eleventh house, Saturn’s themes of boundaries and responsibility concern commitments and conditions of group membership.',
 '7-9':'Uranüs’ün bağımsızlık teması, dokuzuncu evde yerleşik görüşleri sorgulama ve düşünce özgürlüğü başlıklarını öne çıkarır.|Uranus in the ninth house brings intellectual independence and the questioning of established ideas into the reading.',
 '8-9':'Dokuzuncu evin öğrenim ve inanç konuları, Neptün’ün ideal oluşturma ve belirsizlik temalarıyla kesişir. Bir öğretinin ideali ile dayanakları arasındaki ayrım burada önem kazanır.|The ninth house links study and belief with Neptune’s themes of idealisation and uncertainty. This reading distinguishes the appeal of an ideal from its supporting evidence.',
 '9-6':'Altıncı evde Plüton, işin arka planında etkili olan güç ilişkileri ile yöntemlerin dönüşümü açısından ele alınır.|Pluto in the sixth house is interpreted through power relations behind work processes and changes in working methods.'
};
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
  return pick(detail,en);
 }
 const ruler=owner(b.x[p]);
 const base=h-1,desc=special[p+'-'+h];
 const text=desc?pick(desc,en):pick(meanings[p],en)+' · '+areas[base]+'.';
 const sunSigns=['başlangıç ve girişim|initiative and beginnings','süreklilik ve koruma|continuity and preservation','karşılıklı bilgi alışverişi|exchange of ideas','koruma ve aidiyet|care and belonging','yaratıcı ifade|creative expression','ayrıştırma ve düzen|discernment and order','uyum ve karşılıklılık|balance and reciprocity','yoğunluk ve dönüşüm|intensity and transformation','anlam arayışı ve geniş bakış|the search for meaning and breadth of perspective','yapı ve sorumluluk|structure and responsibility','bağımsızlık ve topluluk|independence and community','imgelem ve duyarlılık|imagination and sensitivity'];
 const signText=p>=7?t('Yavaş hareketi nedeniyle burç konumu kuşak düzeyinde ortaktır.','The sign placement is shared across a generation.'):t('Burç teması','Sign theme')+' · '+pick(sunSigns[s],en)+'.';
 const left=hs==='h'?b.c[base]:s*30;
 const right=hs==='h'?b.c[h%12]:(s+1)*30;
 const distance=x=>c.dm((x+360)%360);
 const nearer=(b.x[p]-left+360)%360<=(right-b.x[p]+360)%360;
 const d=nearer?distance(b.x[p]-left):distance(right-b.x[p]);
 return `${notes(text+' '+signText)}<br><small>${t('En yakın ev sınırı','Nearest cusp')} · ${house(nearer?h:h%12+1)} · ${d}<br>${t('Geleneksel burç yöneticisi','Traditional sign ruler')} · ${name[ruler]} · ${degree(b.x[ruler])} · ${house(b[hs][ruler])}</small>`;
}
export function annual(ch,c,hs='h'){
 const {t,degree,house,name}=c;
 return [ch.year,`ASC ${degree(ch.x[16])} · MC ${degree(ch.x[17])}`,
  [0,1,5,6].map(i=>name[i]+' · '+house(ch[hs][i])).join(' / ')+'<br>'+t('İkincil ilerletim','Secondary progression')+' · '+name[0]+' '+degree(ch.progress[0])+' · '+name[1]+' '+degree(ch.progress[1])];
}
export function readChart({natal},profile,c){
 const {t,en,name,zodiac,kinds,dm,degree,num,areas,house}=c;
 const b=natal[1],{groups,loops,main,chains,paths}=structure(b);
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
 const layers=[
  [t('Doğum saatine duyarlılık','Sensitivity to birth time'),unique.length?t('On dakika erken ya da geç hesaplandığında ev değiştirenler','Changes of house within the two ten-minute comparisons')+' · '+unique.join(', '):t('Her iki kontrol saatinde de on gökcisminin evleri aynı kalır.','All ten bodies retain their houses at both comparison times.'),natal.map(ch=>ch.date.slice(11)+' · ASC '+degree(ch.x[16])+' · MC '+degree(ch.x[17])).join('<br>')],
  [t('Ev sistemi değişince','Changing the house system'),diff.length?diff.join(' · '):t('On gökcisminin evi değişmiyor.','All ten placements keep their house.'),t('Okun solunda ana sistem, sağında tam burç evleri var. Boylamlar ve açılar aynı kalır.','The arrow goes from the primary system to whole signs. Longitudes and aspects remain unchanged.')]
 ];
 $('connections').innerHTML=layers.map(([title,body,why])=>`<section><h3>${title}</h3><p>${body}</p><details><summary>${t('Hesap ayrıntısı','Calculation details')}</summary>${why}</details></section>`).join('');
 const connected=main.filter(row=>row.slice(0,2).includes(master));
 const linked=connected.slice(0,2);
 const linkText=linked.map(r=>aspectName(r)+'<br>'+notes(theme(r[0],r[1],en))).join('<br>');
 $('second').innerHTML=`<h3>${t('Yükselen ve yöneticisi','Ascendant and its ruler')}</h3><p>${degree(b.x[16])} → ${item(master)}</p>${linkText}`;
 if(master===2&&linked.some(([a,p,k])=>a===2&&p===4&&k===60)&&linked.some(([a,p,k])=>a===2&&p===9&&k===0)){
  $('second').innerHTML+=`<p class="symbol">${t('İki açının ortak göstergesi Merkür. Mars ile altmışlık, bir düşüncenin uygulamaya aktarılmasını gündeme getirir. Plüton ile kavuşumda ise dikkatin bir konu üzerinde yoğunlaşması öne çıkar. İlki düşünceyle eylem arasındaki bağı, ikincisi incelemenin derinliğini tarif eder. Bu ayrım zihinsel hız veya yetenek ölçümü değildir.','Mercury connects the two aspects. The sextile to Mars concerns putting an idea into practice. The conjunction with Pluto centres on sustained attention to a subject. The first concerns the link between thought and action, the second the depth of inquiry. Neither measures cognitive speed or ability.')}</p>`;
 }
 const portrait=i=>paragraph(item(i),placement(b,i,'h',c));
 $('signature').innerHTML=[0,1,16].map(portrait).join('')+paragraph(t('Ay evresi','Lunar phase'),t('Ay ile Güneş’in yönlü boylam farkı','Directed Moon–Sun longitude difference')+' '+num((b.x[1]-b.x[0]+360)%360)+'° · '+t('aydınlık oranı','illuminated fraction')+' '+num(b.light*100)+'%');
 $('allplanets').innerHTML=[2,3,4,5,6,7,8,9].map(portrait).join('');
 $('extra').innerHTML=[10,11,12,13,14,15,17].map(portrait).join('');
 const counts=(labels,n)=>labels.map((v,i)=>v+' '+b.x.slice(0,10).filter(x=>sign(x)%n===i).length).join(' · ');
 $('pattern').innerHTML=paragraph(t('On gökcisminin burçlara dağılımı','Signs occupied by the ten bodies'),counts(t(['Ateş','Toprak','Hava','Su'],['Fire','Earth','Air','Water']),4)+'<br>'+counts(t(['Öncü','Sabit','Değişken'],['Cardinal','Fixed','Mutable']),3))+
  paragraph(t('Geleneksel yönetici zincirleri','Traditional rulership chains'),t('Her ok, göstergenin bulunduğu burcun yöneticisine gider. İlk tekrar zinciri bitirir.','Each arrow leads to the traditional ruler of the occupied sign. The chain ends at the first repetition.')+'<br>'+chains.map(chain=>chain.map(i=>name[i]).join(' → ')).join('<br>'));
 const path=i=>house(i+1)+' · '+degree(b.c[i])+' → '+name[owner(b.c[i])]+' → '+house(paths[i]+1);
 $('figureNotes').innerHTML=loops.map(([i,j])=>paragraph(t('Karşılıklı ev bağlantısı','Reciprocal house link')+' · '+(i+1)+' ↔ '+(j+1),path(i)+'<br>'+path(j)+'<br>'+notes(areas[i]+' ↔ '+areas[j]))).join('');
 $('houses').innerHTML=groups.map((g,i)=>{
  const h=i+1, cusp=b.c[i],width=(b.c[h%12]-cusp+360)%360;
  return paragraph(house(h)+' · '+degree(cusp)+' · '+t('genişlik','span')+' '+dm(width),
   notes(pick(houseThemes[i],en))+'<br>'+path(i)+'<br>'+notes(i===paths[i]?t('Bu evin yöneticisi aynı evde.','The ruler occupies its own house.'):areas[i]+' → '+areas[paths[i]])+
   '<br><small>'+t('On gökcisminden bu evde bulunanlar','Occupants among the ten bodies')+' · '+(g.map(p=>name[p]+' '+degree(b.x[p])).join(' / ')||t('yok','none'))+'</small>');
 }).join('');
 const shapes=[];
 for(let a=0;a<8;a++)for(let m=a+1;m<9;m++)for(let p=m+1;p<10;p++){
  const edges=[[a,m],[a,p],[m,p]].map(([x,y])=>main.find(r=>r[0]===x&&r[1]===y));
  if(edges.some(r=>!r))continue;
  const pattern=edges.map(r=>r[2]).sort((x,y)=>x-y).join('/');
  const label={'0/0/0':t('Üçlü kavuşum','Triple conjunction'),'90/90/180':t('T-kare','T-square'),'60/60/120':t('İki altmışlık ve bir üçgen','Two sextiles and a trine'),'120/120/120':t('Büyük üçgen','Grand trine'),'0/60/60':t('Kavuşum ve iki altmışlık','Conjunction and two sextiles')}[pattern];
  if(label)shapes.push(paragraph(label,edges.map(aspectName).join('<br>')));
 }
 $('shapeNotes').innerHTML=shapes.join('');
 $('aspectNotes').innerHTML=main.map(row=>aspectReport(b,row,c,true)).join('');
 const axes=[[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]];
 const byHouse=axes.map(([i,j])=>({
  label:house(i+1)+' ↔ '+house(j+1),
  sum:groups[i].length+groups[j].length,
  text:[i,j].map(q=>house(q+1)+' · '+groups[q].length).join(' / ')
 })).sort((a,b)=>b.sum-a.sum);
 $('pattern').innerHTML+=paragraph(t('Karşılıklı evlerin dağılımı','Distribution by opposite houses'),byHouse.map(r=>r.text+' · '+t('toplam ','total ')+r.sum).join('<br>'));
 const own=b.x.slice(0,7).flatMap((x,i)=>owner(x)===i?[name[i]+' · '+degree(x)]:[]);
 if(own.length)$('figureNotes').innerHTML+=paragraph(t('Kendi burcundaki geleneksel yöneticiler','Traditional rulers in their own signs'),own.join(' / '));
 const themes=ids=>ids.map(i=>path(i)).join('<br>');
 $('love').innerHTML=paragraph(t('Yaratıcılık, ortaklık ve ortak kaynaklar','Creativity, partnerships and shared resources'),themes([4,6,7])+'<br>'+notes(t('Beşinci evin konuları, yedinci evdeki ortaklık ve sekizinci evdeki paylaşım konularından ayrı tutulur. Aynı göstergenin birden fazla evle bağlantısı bağımsız kanıt sayılmaz.','The fifth house is considered separately from partnerships in the seventh and sharing in the eighth. Multiple roles of one planet do not count as independent evidence.'))+'<br>'+item(3)+'<br>'+main.filter(r=>r.slice(0,2).includes(3)).map(aspectName).join('<br>'));
 $('work').innerHTML=paragraph(t('Kaynaklar, çalışma ve kamusal rol','Resources, daily work and public roles'),themes([1,5,9,10])+'<br>'+notes(t('İkinci ev kaynakları, altıncı ev yapılan işi, onuncu ev toplumdaki konumu ve on birinci ev ortak amaçları ele alır.','The second house concerns resources, the sixth daily work, the tenth public roles and the eleventh shared aims.')));
 const shared=owner(b.c[8])===owner(b.c[9]);
 $('jobNotes').innerHTML=paragraph(t('Öğrenim ile meslek arasındaki bağ','Education and professional roles'),themes([8,9])+'<br>'+notes(shared?t('İki evin yöneticisi aynı olduğundan öğrenim ve meslek başlıkları aynı evde bir araya gelir.','The two houses have the same ruler. Study and professional roles therefore converge in a single house.'):paths[8]===paths[9]?t('İki farklı yönetici aynı evde yer alıyor.','Two different rulers occupy the same house.'):t('İki evin yöneticileri farklı evlerde yer alıyor.','The two rulers occupy different houses.')));
 $('variation').innerHTML=natal.map((ch,i)=>paragraph(ch.date+' · ASC '+degree(ch.x[16])+' · MC '+degree(ch.x[17]),change[i].join(' · ')||t('Ana hesaba göre değişen ev yok.','No house change relative to the primary chart.'))).join('');
 const crossPairs=[[4,5],[9,10],[6,9],[8,9]];
 for(const [i,j] of crossPairs){
  const x=owner(b.c[i]),y=owner(b.c[j]);
  if(x===y)continue;
  const edge=main.find(r=>r[0]===Math.min(x,y)&&r[1]===Math.max(x,y));
  if(!edge)continue;
  const dest=i===6?'love':i===8?'jobNotes':i===4?'figureNotes':'work';
  $(dest).innerHTML+=paragraph(house(i+1)+' ↔ '+house(j+1)+' · '+t('yöneticiler arasındaki açı','aspect between rulers'),aspectName(edge)+'<br>'+notes(theme(...edge.slice(0,2),en)));
 }
 $('coordinates').textContent=profile.home.lat+'°, '+profile.home.lon+'° · '+profile.home.zone+' · UTC'+profile.offset+' · '+profile.utc+' UTC · '+(b.fallback?'Porphyry':'Placidus');
 $('yearIntro').textContent=profile.base.city+' · '+t('Güneş’in doğum boylamına yeniden geldiği an hesaplanır. İlerletimde her yaş için doğum anından bir gün ileri gidilir.','A return is the instant the Sun reaches its natal longitude. Secondary progressions use one day after birth per year of age.');
 $('period').textContent=profile.start+'–'+(profile.start+30)+' · '+profile.base.zone+' · '+t('Seçili boylam kavuşumları. Tekrarlanan tarihler aynı hedefe birden fazla geçişi gösterir.','Selected conjunctions in longitude. Repeat dates mark multiple crossings of one target.');
 $('citiesInfo').textContent=t('Aynı enlemdeki coğrafi boylam farkı gösterilir. Şehir kalitesi ve olay olasılıkları ölçülmez.','The comparison uses geographic longitude differences at the same latitude. It does not measure quality of life or predict events.');
}
