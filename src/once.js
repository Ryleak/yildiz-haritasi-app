// Each subject is told once per report. A later text that returns to a told subject ends before it.
// The Turkish half decides, so both languages lose the same closing sentences.
const subjects={
 rest:/dinlen(?!di)|soluklan|(?<!\p{L})mola|tükenme|bitiş saati/iu,
 home:/özel hayat|zirve|takviminde gerçek|akşam yemeğ|yakınlarının zaman/iu,
 load:/(?:yük|dert|derd|acı|kede?r|suçluluk)\p{L}* (?:\p{L}+ ){0,3}(?:taşı|omuz|üstlen|sırtlan)|herkesin yükü|taşıma, yanında|kimi taşıyaca|yardıma koş/iu,
 alone:/yalnız kal(?:ma|an)|kendi alanın|mesafe koy|ne zaman döneceğ/iu,
 ask:/tahmin edilmesini|imayı|ima etme|ihtiyacını|düz cümleyle|ne istediğini söyle|isteğini (?:tek|açık)/iu,
 hurt:/kırıldığını|kırgınlığ|neye kırıl|rahatsızlığını|itirazını ilk/iu,
 temper:/sesini alçalt|öfkeyle yaz|o mesajı gönderme|gerginken cevap|haklı çık|tartışmayı kazan|tempo/iu,
 doubt:/kıskan|telefonu kurcala|kuşku|iz sür/iu,
 refuse:/“hayır”|geri çevir|sınır koy|sınırını söyle|herkesle arkadaş/iu,
 price:/fiyat|ücret|piyasa|emeğin(?:in)? (?:ucuz|karşılı|değer)/iu,
 finish:/yarım bırak|(?:bir|ikisini de|onu) bitir|en çok iki proje|tek (?:bir )?(?:hedef|iş|uzmanlık|amaç|konuya)|haftalık işlere/iu,
 publish:/adınla|yayımla|paylaşılmayan bilgi|bir yazıya, derse/iu,
 saving:/birikim|kenara|harcamanı|bütçe|borç|borcu/iu,
 thirties:/otuz\p{L}* yaş|yıllar geçtikçe|yıllar ilerledikçe|otuzundan/iu,
 friends:/dostluktan|arkadaş(?:lık)? (?:ortam|çevre)|ortak (?:bir )?proje/iu
};
const split=x=>x.split(/(?<=[.!?][”"’]?)\s+/);
const LAST=4,KEEP=3;
export function once(){
 const told=new Set();
 // Takes both halves and returns the one that is read.
 return (tr,en,english)=>{
  const a=split(tr),found=a.map(s=>Object.keys(subjects).filter(k=>subjects[k].test(s)));
  let cut=a.length;
  for(let i=Math.max(KEEP,a.length-LAST);i<a.length;i++)if(found[i].some(k=>told.has(k))){cut=i;break}
  found.slice(0,cut).flat().forEach(k=>told.add(k));
  if(!english)return a.slice(0,cut).join(' ');
  const b=split(en);
  return b.slice(0,Math.max(Math.min(KEEP,b.length),b.length-(a.length-cut))).join(' ');
 };
}
// The part of life is told by the first planet there. Love, work and money have their own section,
// and a planet in the house that matches its sign has already said the same thing through the sign, as has the ruler of the Ascendant in the first.
export function housesTold(paths,signs,ruler){
 const told=new Set([2,7,10,paths[1]+1,paths[6]+1]);
 return (p,h)=>{
  if(told.has(h)||signs[p]+1===h||h===1&&p===ruler)return true;
  told.add(h);return false;
 };
}
