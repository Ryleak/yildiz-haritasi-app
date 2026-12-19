import {owner,sign,tech} from './evidence.js';
import {rulerReading,lightsReading} from './portrait.js';

// The opening portrait: where the chart ruler stands and how Sun and Moon get along.
const focus=[
 ['Kendi yolunu çizen biri','Someone who draws their own path'],['Duygusuyla yol bulan biri','Someone guided by feeling'],
 ['Merakıyla yol bulan biri','Someone guided by curiosity'],['Uyum ve sevgi arayan biri','Someone who seeks love and harmony'],
 ['Harekete geçen biri','Someone who takes action'],['Ufkunu genişleten biri','Someone who widens their horizon'],
 ['Emekle kuran biri','Someone who builds through effort']
];
const english=n=>n==='Sun'||n==='Moon'?'the '+n:n;
const ordinal=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'];
const turkish=['birinci','ikinci','üçüncü','dördüncü','beşinci','altıncı','yedinci','sekizinci','dokuzuncu','onuncu','on birinci','on ikinci'];
export function overview(b,main,c){
 const {en,t,name,zodiac,degree,house}=c;
 const m=owner(b.x[16]),h=b.h[m],z=i=>zodiac[sign(b.x[i])];
 const ruler=t(`Yükselenin ${z(16)}. Bu yüzden haritanı ${name[m]} yönetiyor ve sende ${turkish[h-1]} evde duruyor.`,`With ${z(16)} rising, ${english(name[m])} rules your chart and stands in the ${ordinal[h-1]} house.`);
 const lights=t(`Güneşin ${z(0)}, Ayın ${z(1)} burcunda.`,`Your Sun is in ${z(0)} and your Moon in ${z(1)}.`);
 return `<h3>${focus[m][+en]}</h3><p>${ruler} ${rulerReading(h,en)}</p><p>${lights} ${lightsReading(sign(b.x[0]),sign(b.x[1]),en)}</p>`+tech([16,m,0,1].filter((x,i,a)=>a.indexOf(x)===i).map(i=>name[i]+' · '+degree(b.x[i])+' · '+house(b.h[i])).join('<br>'),t);
}
