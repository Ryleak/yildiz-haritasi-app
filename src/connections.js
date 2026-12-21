import {love,work,money,study} from './life.js';
import {sign} from './evidence.js';
import {pointReading} from './points.js';
// Each subject is read from the house of the planet that rules it.
const subjects=[
 ['love','Aşk ve evlilik|Love and marriage',love,6],['work','İş ve kariyer|Work and career',work,9],
 ['money','Para|Money',money,1],['study','Eğitim ve yurt dışı|Study and life abroad',study,8]
];
export function topics(b,paths,c){
 const say=v=>v.split('|')[+c.en];
 return subjects.map(([id,title,list,house])=>({id,title:say(title),text:[say(list[paths[house]]),...(id==='work'?[pointReading(17,sign(b.x[17]),b.h[17],c)]:[])]}));
}
