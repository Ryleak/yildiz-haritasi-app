export let en=new URLSearchParams(location.search).get('lang')==='en';
export const T=(a,b)=>en?b:a;
export function swap(){en=!en}
export const base=()=>location.pathname+(en?'?lang=en':'');
const labels=Object.fromEntries([
'Yıldız Haritası|Natal Chart','Bölümler|Sections','Bilgileri düzenle|Edit','Yeni harita|New chart','Nasıl çalışır?|How it works','Koyu tema|Dark theme','Açık tema|Light theme','Doğum haritanı çıkar|Get your birth chart',
'Doğum haritandaki 12 evin kişiliğin, ilişkilerin ve iş hayatın hakkında ne anlattığını keşfet.|Explore what the 12 houses of your birth chart say about your personality, relationships and work.',
'Adın|Name','İsteğe bağlı|Optional','Nasıl hitap edelim?|What should we call you?','Doğum tarihi|Birth date','Doğum saati|Birth time','Gün|Day','Ay|Month','Yıl|Year','Saat|Hour','Dakika|Minute','Bu saat iki kez yaşanmış. Birini seç|This time occurred twice. Choose one','Başka şehir veya koordinat seç|Other locations or coordinates','Doğum yerini koordinatla gir|Enter birth coordinates','Enlem|Latitude','Boylam|Longitude','Saat dilimi|Time zone','Boş bırakırsan yıllık haritalarda doğum yerini kullanırız.|Leave it empty and the yearly charts use your birthplace.','Bu şehir dünya haritasına ve yer değişimi listesine eklenir.|This city is added to your list of cities.','Bu şehir, şehirler bölümüne eklenir.|This city is added to your list of cities.','Haritamı oluştur|Create my chart','Doğum bilgilerin bu tarayıcıda kalır.|Your birth details stay in this browser.','Örnek haritayı incele|View a sample chart','4 Ocak 1881 · 11.33 · Selanik|4 January 1881 · 11:33 · Thessaloniki','Kesin doğum kaydı yok. Tarih ve saat varsayılmıştır.|No exact birth record exists. The date and time are assumed.','Menüyü kapat|Close menu','Harita bölümleri|Chart sections','Haritaya dön ↑|Back to top ↑','Özeti kopyala|Copy summary','Kartını paylaş|Share my card','PDF indir|Download PDF','Kısa yollar|Shortcuts','Başa dön|Back to top','Haritanın çizimini gör|See the drawing of your chart',
'Günlük hayat|Daily life','Günlük hayat ve ilişkiler|Daily life and relationships','Güçlü yanların ve zorlandığın konular|Strengths and challenges','12 ev|12 houses','Haritandaki 12 ev|Your 12 houses','İç dengelerin|Inner dynamics','Dönemler|Periods','Konulara göre dönemleri incele|Explore periods by topic','Belirli bir yılı incele|Explore a specific year','Kişiliğin|Your character','Aşk, iş ve para|Love, work and money','Aşk, iş, para ve eğitim|Love, work, money and study','Gezegenlerin|Your planets','On iki ev|Twelve houses','Hayatının on iki alanı|Twelve areas of your life','İçindeki uyum ve çatışmalar|Harmony and conflict within you','Özel noktaların|Your special points','Yaş dönemlerin|Periods of your life','Yıl yıl hayatın|Your life year by year','Şehirlerin|Your cities','Biriyle uyumun|Compatibility with someone','Hesap ve yöntem|Calculation and method','Hesap ayrıntısı|Calculation details','Bütün geçişlerin takvimi|Calendar of all transits',
'Sembolik yorumlar bilimsel öngörü değildir.|Symbolic readings are not scientific predictions.','Kaynak kodu|Source code','Kapat|Close','Ara|Search','Burçlar|Signs','Raporda ara|Search the report',
'Doğum yeri|Birthplace','Şehir veya ilçe ara|Search city or district','Yıllık haritaların şehri|City for the yearly charts','Doğum yeriyle aynı|Same as birthplace','Karşılaştırmak istediğin şehir|A city you want to compare','Saatini bilmiyor musun? Kırılımlardan bul →|Don’t know your birth time? Find it from milestones →','Doğum Haritası|Birth Chart','Burç Rehberi|Signs Guide','Eş & Harita Uyumu|Compatibility','Doğum Saati Bul|Birth Time Finder','Ana menü|Main menu','Bu haritayı başka biriyle karşılaştır|Compare this chart with someone else'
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
 return T(`<p>Harita, doğduğun andaki gökyüzünü hesaplar ve gelenekteki anlamlarıyla yorumlar. Yorumlar eğlence ve kendini tanıma içindir; sağlık, hukuk ve para konusunda karar vermek için kullanılmaz.</p><p>Doğum yerinin yerel saati tarihsel saat dilimi kurallarıyla UTC’ye çevrilir. Şehir merkezi yaklaşık konumdur. Saat belirsizse yükselen, evler ve dünya hatları da belirsizdir. Girilen bilgiler tarayıcı belleğinde kalır.</p>
 <p>Tropikal, yer merkezli boylamlar kullanılır. Placidus tanımsızsa Porphyry uygulanır. Evler boylam aralıklarına göre atanır. Kavuşum ve karşıtlık için 6°, kare ve üçgen için 5°, altmışlık için 4° alınır. Güneş ve Ay’a 1° eklenir. Ek noktalarda sınır 3°’dir. Bunlar uygulamanın seçimleridir.</p>
 <p>Takvimde seçili kavuşumlar günlük taranıp geçiş saati aralık daraltılarak bulunur. Çok kısa dönüşler atlanabilir. Gelecekte saat dilimi kuralları değişebilir. Haritada doğuş ve batış geometriktir. Atmosfer ve arazi hesaba katılmaz.</p>`,
 `<p>The chart calculates the sky at the moment you were born and reads it through its traditional meanings. The readings are for enjoyment and self-knowledge. Do not use them to decide on health, legal or money matters.</p><p>Local birth time is converted to UTC using historical time zone rules. City centres are approximate. An uncertain time affects the Ascendant, houses and world lines. Entries stay in browser memory.</p>
 <p>Longitudes are tropical and geocentric. Porphyry is used where Placidus cannot be calculated. Houses are assigned by longitude intervals. The app uses 6° for conjunctions and oppositions, 5° for squares and trines, and 4° for sextiles. The Sun and Moon add 1°. Additional points use 3°.</p>
 <p>Selected transits are scanned daily and refined by bisection. Very brief reversals may be missed. Future time zone rules may change. Rising and setting are geometric, without refraction or terrain corrections.</p>`)+
 `<p><a href="https://www.astro.com/swisseph/swephprg.htm">Swiss Ephemeris</a> · <a href="https://github.com/prolaxu/swisseph-wasm">WebAssembly</a> · <a href="https://www.iana.org/time-zones">IANA</a> · <a href="https://momentjs.com/timezone/">Moment Timezone</a> · <a href="https://www.geonames.org/">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>) · <a href="https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/">Natural Earth</a> · <a href="https://aa.usno.navy.mil/faq/alt_az">USNO</a></p>`;
}
export function library(){return about()}
