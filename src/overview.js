import {owner,sign,theme,tech} from './evidence.js';
import {aspectReading} from './aspect-readings.js';
import {aspectExample} from './aspect-examples.js';
import {signReading} from './sign-readings.js';

// Choose only from the calculated aspects. Give an angle involving the
// traditional ascendant ruler priority, then either light, then a personal planet.
const focus=[
 ['kendini ortaya koyma','self-expression'],['duygusal güven','emotional security'],
 ['düşünme ve anlatma','thought and communication'],['değer verme ve yakınlık kurma','affection and values'],
 ['eyleme geçme','action'],['gelişme ve anlam arama','growth and the search for meaning'],
 ['sorumluluk ve sınır koyma','responsibility and limits']
];
const titleCase=(s,en)=>s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1);
const english=n=>n==='Sun'||n==='Moon'?'the '+n:n;
const ordinal=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'];
const turkish=['birinci','ikinci','üçüncü','dördüncü','beşinci','altıncı','yedinci','sekizinci','dokuzuncu','onuncu','on birinci','on ikinci'];
export function overview(b,main,c){
 const {en,t,name,zodiac,dm,kinds}=c;
 const m=owner(b.x[16]),h=b.h[m],z=zodiac[sign(b.x[16])];
 const selected=main.find(([a,p])=>a===m||p===m)||main.find(([a])=>a<2)||main.find(([a])=>a<5);
 const rulerSign=sign(b.x[m]);
 const intro=t(`Yükselenin ${z}. Haritanın yöneticisi ${name[m]}, ${zodiac[rulerSign]} burcunda ve ${turkish[h-1]} evde.`,
 `With ${z} rising, ${english(name[m])} rules your chart. It occupies ${zodiac[rulerSign]} in the ${ordinal[h-1]} house.`)+' '+signReading(m,rulerSign,en);
 let heading=focus[m][+en],body='',measure='';
 if(selected){
  const [a,p,k,e]=selected;
  heading=theme(a,p,en);
  body=((aspectReading(a,p,k,en)||'')+' '+aspectExample(a,p,k,en)).trim();
  if(![a,p].includes(m))body=t(`Yükselen yöneticisinden ayrı olarak, ${name[a]} ile ${name[p]} arasındaki açı da dikkate değer. `,`A separate thread connects ${english(name[a])} and ${english(name[p])}. `)+body;
  const one=b.h[a],two=b.h[p];
  const other=a===m?p:a;
  if([a,p].includes(m)&&one!==two){
   const partner=b.h[other];
    const areas=t(`${name[m]} için ${c.areas[h-1]}, ${name[other]} için ${c.areas[partner-1]}`,`${c.areas[h-1]} and ${c.areas[partner-1]}`);
    body+=' '+t(`Bu bağlantının iki ucu, ${areas} alanında belirginleşiyor.`,`In this chart the connection runs between ${areas}.`);
  }else if(one===two){
   body+=' '+t(`İki gösterge de ${turkish[one-1]} evde. Bu nedenle iki tema aynı alanda, ${c.areas[one-1]} konusunda buluşuyor.`,`Both placements fall in the ${ordinal[one-1]} house, bringing these themes together in the area of ${c.areas[one-1]}.`);
  }
  if([a,p].includes(m))body=t(`${name[a]} ile ${name[p]} arasındaki ${kinds[k].toLocaleLowerCase('tr')} bu temaya ikinci bir boyut katıyor. `,`The ${kinds[k].toLowerCase()} between ${english(name[a])} and ${english(name[p])} adds another dimension. `)+body;
  measure=name[a]+' – '+name[p]+' · '+kinds[k]+' '+k+'° · '+t('sapma ','orb ')+dm(e);
 }
 return `<h3>${titleCase(heading,en)}</h3><p>${intro}</p>${body?'<p>'+body+'</p>':''}${measure?tech(measure,t):''}`;
}
