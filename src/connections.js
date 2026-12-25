import {love,money,workPath} from './life.js';
import {sign} from './evidence.js';
import {pointReading} from './points.js';
// Love, career and money: each subject appears once, without repeating or contradicting itself.
export function topics(b,paths,c){
 const say=v=>v.split('|')[+c.en];
 return [
  {id:'love',title:say('Aşk ve evlilik|Love and marriage'),text:[say(love[paths[6]])]},
  {id:'work',title:say('İş ve kariyer|Work and career'),text:[pointReading(17,sign(b.x[17]),c)+' '+say(workPath[paths[9]])]},
  {id:'money',title:say('Para|Money'),text:[say(money[paths[1]])]}
 ];
}
