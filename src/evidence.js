// No biographical input enters these functions.
export const ruler=[4,3,2,1,0,2,3,4,5,6,6,5];
export const sign=x=>Math.floor(((x%360)+360)%360/30);
export const owner=x=>ruler[sign(x)];
export function structure(b){
 const paths=b.c.map(x=>b.h[owner(x)]-1);
 const groups=b.c.map((_,h)=>b.h.slice(0,10).flatMap((n,p)=>n===h+1?[p]:[]));
 const main=b.aspects.filter(([,p])=>p<10).sort((a,b)=>a[3]-b[3]);
 const chains=b.x.slice(0,10).map((_,p)=>{
  const chain=[];
  while(!chain.includes(p)){chain.push(p);p=owner(b.x[p])}
  return [...chain,p];
 });
 return {paths,groups,main,chains};
}
export const cityOf=(site,en)=>site.names?.[+en]??site.city;
export function terms(en){
 const t=(tr,eng)=>en?eng:tr;
 const names=t('Güneş|Ay|Merkür|Venüs|Mars|Jüpiter|Satürn|Uranüs|Neptün|Plüton|Kuzey Ay düğümü|Güney Ay düğümü|Kiron|Lilith|Şans noktası|Vertex|Yükselen|Tepe noktası|Evlilik evi|Eğitim evi|Yuva evi','Sun|Moon|Mercury|Venus|Mars|Jupiter|Saturn|Uranus|Neptune|Pluto|North Node|South Node|Chiron|Lilith|Part of Fortune|Vertex|Ascendant|Midheaven|House of marriage|House of study|House of home').split('|');
 const zodiac=t('Koç Boğa İkizler Yengeç Aslan Başak Terazi Akrep Yay Oğlak Kova Balık','Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces').split(' ');
 const kinds=en?{0:'Conjunction',60:'Sextile',90:'Square',120:'Trine',180:'Opposition'}:{0:'Kavuşum',60:'Altmışlık',90:'Kare',120:'Üçgen',180:'Karşıtlık'};
 const areas=t('kimlik ve ilk izlenim|para ve öz değer|konuşma ve öğrenme|ev ve aile|aşk, keyif ve yaratıcılık|günlük iş ve düzen|eş ve ortaklık|ortak para ve derin güven|yurt dışı ve yükseköğrenim|meslek ve hedefler|arkadaşlar ve gelecek planları|iç dünya ve yalnızlık','identity and first impressions|money and self-worth|speech and learning|home and family|love, joy and creativity|daily work and routine|marriage and partnership|shared money and deep trust|study and life abroad|career and goals|friends and future plans|inner life and solitude').split('|');
 const house=h=>en?'House '+h:h+'. ev';
 const dm=x=>{const m=Math.round(x*60);return Math.floor(m/60)+'°'+String(m%60).padStart(2,'0')+'′'};
 const degree=x=>{const m=Math.round(((x%360+360)%360)*60)%21600;return zodiac[Math.floor(m/1800)]+' '+dm(m%1800/60)};
 const num=x=>x.toFixed(2).replace('.',en?'.':',');
 return {name:names,zodiac,kinds,areas,house,dm,degree,num,t,en};
}
