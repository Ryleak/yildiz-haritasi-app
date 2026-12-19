export let en=new URLSearchParams(location.search).get('lang')==='en';
export const T=(a,b)=>en?b:a;
export function swap(){en=!en}
export const base=()=>location.pathname+(en?'?lang=en':'');
const labels=Object.fromEntries([
'Yıldız Haritası|Natal Chart','Bölümler|Sections','Bilgileri düzenle|Edit','Yeni harita|New chart','Nasıl çalışır?|How it works','Koyu tema|Dark theme','Açık tema|Light theme','Doğum haritanı çıkar|Calculate a birth chart',
'Konumları, açıları ve zaman içindeki değişimleri hesapla. Haritanın ana temalarını ve aralarındaki bağlantıları keşfet.|Calculate positions, aspects and changes over time. Explore the main themes and how they connect.',
'Adın|Name','İsteğe bağlı|Optional','Nasıl hitap edelim?|Display name','Doğum tarihi|Birth date','Doğum saati|Birth time','Bu saat iki kez yaşanmış. Birini seç|This time occurred twice. Choose an offset','Başka şehir veya koordinat seç|Other locations or coordinates','Doğum yerini koordinatla gir|Enter birth coordinates','Enlem|Latitude','Boylam|Longitude','Saat dilimi|Time zone','Boş bırakırsan yıllık haritalarda doğum yerini kullanırız.|Annual charts use the birthplace unless you select a different city.','Bu şehir dünya haritasına ve yer değişimi listesine eklenir.|This adds the city to the world map and relocation list.','Haritamı oluştur|Calculate chart','Doğum bilgilerin bu tarayıcıda kalır.|Your data stays in this browser.','Örnek haritayı incele|View sample chart','4 Ocak 1881 · 11.33 · Selanik|4 January 1881 · 11:33 · Thessaloniki','Kesin doğum kaydı yok. Tarih ve saat varsayılmıştır.|No exact birth record exists. The date and time are assumed.','Menüyü kapat|Close menu','Harita bölümleri|Chart sections','Haritaya dön ↑|Back to chart ↑','Yöntem|Method','Özeti kopyala|Copy summary','Yazdır|Print','Kısa yollar|Shortcuts','Ana temalar|Findings','Evler|Houses','Açılar|Aspects','İlişkiler|Relationships','Yaş dönemleri|Transits','Güneş dönüşü|Solar return','Dünya haritası|World map',
'Göstergeleri çemberden veya listeden seç. AS doğu ufku, DS batı ufku, MC üst meridyen, IC alt meridyendir.|Select a symbol on the wheel or in the list. AS is the eastern horizon, DS the western horizon, MC the upper meridian and IC the lower meridian.',
'Çemberdeki kontroller yalnızca o çemberi değiştirir. Rapor, girilen saate ve ana ev sistemine dayanır.|The controls affect only their own wheel. The report uses the entered time and primary house system.',
'Haritanın ana bağlantıları|Main chart connections','Güneş, Ay ve yükselen|Sun, Moon and Ascendant','Yöneticiler ve dağılım|Rulers and distribution','Merkür’den Plüton’a|Mercury to Pluto','On iki ev|The twelve houses','Açılar ve yorumları|Aspects and notes','Düğümler ve özel noktalar|Nodes and calculated points','İlişki göstergeleri|Relationship indicators','Meslek, kaynaklar ve öğrenim|Work, resources and education','Güneş dönüşleri|Solar returns','Yaş dönemleri ve geçişler|Ages and transits','Yer değişimi haritası|Relocation chart','Saat ve ev sistemi|Time and house systems','Hesap yöntemi|Calculation method',
'Konum değişirken aynı evrensel an korunur. Ufuk, evler, Vertex ve Şans noktası değişebilir. Saat doğum yerinin saatidir.|The instant stays fixed. Horizon, houses, Vertex and Part of Fortune can change. Times refer to the birthplace.',
'Placidus evleri eşit genişlikte değildir. Tam burç sisteminde yükselen burcun ilk derecesi birinci evi başlatır.|Placidus houses can span unequal arcs. Whole signs start the first house at the beginning of the rising sign.',
'Sembolik yorumlar bilimsel öngörü değildir.|Symbolic readings are not scientific predictions.','Kaynak kodu|Source code','Kapat|Close','Yalnızca hesaplar|Measurements only','Harita yorumu|Chart reading',
'Doğum yeri|Birthplace','Şehir veya ilçe ara|Search city or district','Yıllık haritaların şehri|Solar return city','Doğum yeriyle aynı|Same as birthplace','Karşılaştırmak istediğin şehir|Comparison city'
].map(x=>x.split('|')));
const originals=new WeakMap();
export function translate(root){
 document.documentElement.lang=en?'en':'tr';
 document.title=T('Yıldız Haritası · Kişisel doğum haritan','Natal Chart · Your personal birth chart');
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 for(let n=walker.nextNode();n;n=walker.nextNode()){
  if(n.parentElement.closest('option,.list,script,style'))continue;
  const text=originals.get(n)??n.nodeValue;
  const key=text.trim();
  if(!Object.hasOwn(labels,key))continue;
  originals.set(n,text);
  n.nodeValue=en?text.replace(key,labels[key]):text;
 }
 for(const el of root.querySelectorAll('[placeholder],[aria-label]')){
  for(const a of ['placeholder','aria-label']){
   const key=originals.get(el)??el.getAttribute(a);
   if(key&&el.hasAttribute(a)&&Object.hasOwn(labels,key)){
    originals.set(el,key);el.setAttribute(a,en?labels[key]:key);
   }
  }
 }
}
export function about(){
 return T(`<p>Doğum yerinin yerel saati tarihsel saat dilimi kurallarıyla UTC’ye çevrilir. Şehir merkezi yaklaşık konumdur. Saat belirsizse yükselen, evler ve dünya hatları da belirsizdir. Girilen bilgiler tarayıcı belleğinde kalır. Kopyalama düğmesi açı özetini ve boş uygulama bağlantısını paylaşır.</p>
 <p>Tropikal, yer merkezli boylamlar kullanılır. Placidus tanımsızsa Porphyry uygulanır. Evler boylam aralıklarına göre atanır. Kavuşum ve karşıtlık için 6°, kare ve üçgen için 5°, altmışlık için 4° alınır. Güneş ve Ay’a 1° eklenir. Ek noktalarda sınır 3°’dir. Bunlar uygulamanın seçimleridir.</p>
 <p>Takvimde seçili kavuşumlar günlük taranıp geçiş saati aralık daraltılarak bulunur. Çok kısa dönüşler atlanabilir. Gelecekte saat dilimi kuralları değişebilir. Haritada doğuş ve batış geometriktir. Atmosfer ve arazi hesaba katılmaz.</p>`,
 `<p>Local birth time is converted to UTC using historical time zone rules. City centres are approximate. An uncertain time affects the Ascendant, houses and world lines. Entries stay in browser memory. Copy shares the aspect summary and a link to a blank form.</p>
 <p>Longitudes are tropical and geocentric. Porphyry is used where Placidus cannot be calculated. Houses are assigned by longitude intervals. The app uses 6° for conjunctions and oppositions, 5° for squares and trines, and 4° for sextiles. The Sun and Moon add 1°. Additional points use 3°.</p>
 <p>Selected transits are scanned daily and refined by bisection. Very brief reversals may be missed. Future time zone rules may change. Rising and setting are geometric, without refraction or terrain corrections.</p>`)+
 `<p><a href="https://www.astro.com/swisseph/swephprg.htm">Swiss Ephemeris</a> · <a href="https://github.com/prolaxu/swisseph-wasm">WebAssembly</a> · <a href="https://www.iana.org/time-zones">IANA</a> · <a href="https://momentjs.com/timezone/">Moment Timezone</a> · <a href="https://www.geonames.org/">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>) · <a href="https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/">Natural Earth</a> · <a href="https://aa.usno.navy.mil/faq/alt_az">USNO</a></p>`;
}
export function library(){
 return about()+`<h3>${T('Yorumun sınırları','Limits of interpretation')}</h3>
 <p>${T('Doğum haritasındaki konumlar hesaplanabilir. Sembolik yorumlarla kişilik, meslek veya aile hayatı hakkında güvenilir öngörüler yapılamaz.','Chart positions can be calculated. Symbolic readings cannot reliably predict personality, career outcomes or family life.')}</p>`;
}
