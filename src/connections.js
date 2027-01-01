import {love,money,workPath} from './life.js';
import {sign} from './evidence.js';
import {pointReading} from './points.js';
// Love, career and money: each subject appears once, without repeating or contradicting itself.
export function topics(b,paths,c,tell){
 const say=v=>v.split('|')[+c.en],told=v=>tell(...v.split('|'),c.en);
 return [
  {id:'love',title:say('Aşk ve evlilik|Love and marriage'),text:[told(love[paths[6]])]},
  {id:'work',title:say('İş ve kariyer|Work and career'),text:[told([false,true].map(en=>pointReading(17,sign(b.x[17]),{en})).join('|'))+' '+say(workPath[paths[9]])]},
  {id:'money',title:say('Para|Money'),text:[told(money[paths[1]])]}
 ];
}
