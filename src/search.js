// Finding a reading by any word: a topic, a feeling, an age, a year or a city. No page needed, so the tests can run it.
export const fold=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const flat=s=>' '+fold(s).replace(/[^a-z0-9]+/g,' ').trim()+' ';
// Words people type that the title itself does not contain.
export const extra={
 uclu:'kişilik karakter character',gezegenler:'gezegen planet',evler:'ev evler on iki ev house',acilar:'açı kare üçgen kavuşum karşıt aspect',dugumler:'düğüm kiron lilith şans node',gecisler:'yaş kırılma dönem period turning point',yillar:'yıl year',dunya:'şehir ülke taşınma yurt dışı city country',yontem:'derece hesap method',
 love:'aşk sevgi sevgili evlilik eş partner ilişki flört ayrılık love marriage partner relationship dating',
 work:'iş meslek kariyer patron yönetici çalışma job career boss profession',
 money:'para maaş borç kazanç gelir harcama money salary debt income',
 study:'eğitim okul üniversite sınav ders bölüm education school university exam study',
 p0:'kimlik öz identity',p1:'duygu ihtiyaç feelings mood',p2:'konuşma iletişim zihin talk mind',p3:'zevk beğeni aşk taste love',p4:'öfke kavga istek cesaret anger courage',p5:'şans büyüme luck growth',p6:'sorumluluk sabır duty patience',p7:'özgürlük değişim freedom change',p8:'hayal sezgi dream intuition',p9:'güç dönüşüm power',p16:'dış görünüş ilk izlenim appearance first impression'
};
const filler=new Set(['yas','yasi','yasinda','yasim','yili','yilinda','age','year','ve','ile','and','the','my']);
// A Turkish word carries its endings, so the end may fall away while the stem has to stay.
function forms(word){
 if(/^\d+$/.test(word))return [word+' '];
 const out=[word];
 for(let n=word.length-1;n>=Math.max(4,word.length-4);n--)out.push(word.slice(0,n));
 // Short stems count only as whole words: aşkım finds aşk, işim finds iş.
 for(let n=Math.min(3,word.length-1);n>=Math.max(2,word.length-4);n--)out.push(word.slice(0,n)+' ');
 return out;
}
const hit=(text,word)=>forms(word).findIndex(f=>text.includes(' '+f));
export function prepare(item){return {...item,head:flat(item.title),also:flat((item.words||'')+' '+(item.when||'')),group:flat(item.page||''),body:flat(item.text||'')}}
export function rank(items,query,limit=14){
 const all=flat(query).trim().split(' ').filter(Boolean),words=all.filter(w=>!filler.has(w));
 if(!words.length)return [];
 return items.map((item,order)=>{
  let score=0;
  for(const w of words){
   const best=[[item.head,100],[item.also,80],[item.group,40],[item.body,20]].reduce((top,[text,value])=>{const n=hit(text,w);return n<0?top:Math.max(top,value-n*4)},0);
   if(!best)return null;
   score+=best;
  }
  return {item,score,order};
 }).filter(Boolean).sort((a,b)=>b.score-a.score||a.order-b.order).slice(0,limit).map(x=>x.item);
}
// The sentence that holds the word, so the reader sees why this reading was found.
export function glimpse(text,query,limit=120){
 const words=flat(query).trim().split(' ').filter(w=>w&&!filler.has(w)),list=text.replace(/\s+/g,' ').trim().split(/(?<=[.?!][”"]?)\s+/);
 const line=list.find(s=>words.some(w=>hit(flat(s),w)===0))||list.find(s=>words.some(w=>hit(flat(s),w)>=0))||list[0]||'';
 return line.length>limit?line.slice(0,line.lastIndexOf(' ',limit)).replace(/[,;:]$/,'')+'…':line;
}
