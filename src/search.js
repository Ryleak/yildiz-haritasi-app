// Finding a reading by any word: a topic, a feeling, an age, a year or a city. No page needed, so the tests can run it.
export const fold=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const flat=s=>' '+fold(s).replace(/[^a-z0-9]+/g,' ').trim()+' ';
// Words people type that the title itself does not contain.
export const extra={
 uclu:'kişilik karakter character',gezegenler:'gezegen planet',golge:'huysuz olumsuz kötü kusur karanlık zayıf negative flaws dark',evler:'ev evler house houses',
 ev2:'para kazanç money',ev3:'kardeş komşu okul sibling',ev4:'anne baba aile yuva mother father family',ev5:'aşk çocuk hobi flört love children hobby',ev6:'iş düzen sağlık work routine',ev7:'evlilik eş ortak marriage spouse',ev8:'miras borç cinsellik tutku inheritance debt',ev9:'yurt dışı üniversite inanç abroad university faith',ev10:'kariyer meslek ün career fame',ev11:'arkadaş dost hayal friends dreams',ev12:'yalnızlık rüya sır solitude secrets',
 g0:'inat ego gurur stubborn pride',g1:'küs alıngan üzgün sad',g4:'öfke sinir kavga anger',g3:'kıskançlık aşk jealousy',g2:'laf söz kırıcı words',g16:'ilk izlenim first impression',acilar:'açı kare üçgen kavuşum karşıt aspect',gecisler:'yaş kırılma dönem period turning point',yillar:'yıl year',dunya:'şehir ülke taşınma yurt dışı city country',match:'uyum sinastri sevgili eş arkadaş ilişki uyumu compatibility synastry partner match',yontem:'derece hesap method',
 love:'aşk sevgi sevgili evlilik evlen evlenme eş partner ilişki flört ayrılık boşanma love marriage partner relationship dating breakup divorce',
 work:'iş meslek kariyer patron yönetici çalışma job career boss profession',
 money:'para maaş borç kazanç gelir harcama money salary debt income',
 p0:'kimlik öz identity',p1:'duygu ihtiyaç aile yuva anne feelings mood family home',p2:'konuşma iletişim zihin talk mind',p3:'zevk beğeni aşk taste love',p4:'öfke kavga istek cesaret anger courage',p6:'sorumluluk sabır duty patience',p16:'dış görünüş ilk izlenim appearance first impression'
};
// Sensitive topics that birth charts cannot predict: death, lifespan, illness, pregnancy or exact child counts.
export function boundary(query){
 const q=flat(query);
 if(!q.trim())return null;
 if(/\b(olum\w*|olecek\w*|oleceg\w*|omur\w*|omru\w*|ne zaman olur\w*|death|die|lifespan)\b/.test(q))return 'life';
 if(/\b(kac cocu\w*|hamile\w*|bebek ne zaman|dogurgan\w*|pregnant|pregnancy|how many children|how many kids)\b/.test(q))return 'family';
 if(/\b(hastali\w*|kanser\w*|ameliyat\w*|tedavi\w*|illness|disease|cancer|surgery)\b/.test(q))return 'health';
 return null;
}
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
