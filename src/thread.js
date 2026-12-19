import {owner} from './evidence.js';
import {wantReading} from './points.js';
import {meetingReading} from './portrait.js';

// The chart ruler and the planets it meets. Each aspect is read in full in its own section.
export function thread(b,linked,main,c){
 if(!linked.length)return '';
 const {t,en,name}=c,m=owner(b.x[16]);
 const up=s=>s[0].toLocaleUpperCase(en?'en':'tr')+s.slice(1);
 const out=[up(wantReading(m,en))+'.'];
 linked.forEach(([a,p,k],i)=>{
  const other=a===m?p:a,same=i>0&&linked[0][2]===k;
  out.push(i?t('Yanına bir ses daha katılıyor: ','Another voice joins in: ')+wantReading(other,en)+'.':t('Hayatta en çok şu sesle karşılaşıyor: ','The voice it meets most often: ')+wantReading(other,en)+'.');
  out.push(same?t('Onunla da aynı şekilde anlaşıyor.','It gets along with this one in the same way.'):meetingReading(k,en));
 });
 out.push(t(`Haritanı yöneten ${name[m]} olduğu için bu konuşmayı hayatının her yerinde duyarsın.`,`Because ${m<2?'the ':''}${name[m]} rules your chart, you hear this conversation everywhere in your life.`));
 return '<p class="symbol">'+out.join(' ')+'</p>';
}
