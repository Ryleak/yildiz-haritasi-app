import {houseRoute} from './house-routes.js';
import {houseStory,houseFocus} from './house-stories.js';
import {dailyReading,focus} from './daily-reading.js';
import {bond,placementContext} from './bond.js';
import {contextual,relationshipHouse} from './relationship-houses.js';
import {sign,owner,structure} from './evidence.js';
import {cuspReading} from './house-cusps.js';
import {houseLink} from './house-links.js';
import {placementNote} from './placements.js';
import {outer} from './outer-placements.js';
import {signReading} from './sign-readings.js';
import {pointReading} from './points.js';

export const questions=[
 ['first','İlk izlenim|First impressions','Yeni bir ortamda nasıl bir izlenim bırakıyorsun?|How do you come across at first?'],
 ['money','Para ve emek|Money and worth','Para kararlarında neye öncelik veriyorsun?|What guides your choices about money?'],
 ['p2','İletişim|Communication','Kendini nasıl anlatıyorsun?|How do you get your point across?'],
 ['family','Ev ve aile|Home and family','Bir yeri sana yuva yapan ne?|What makes a place feel like home?'],
 ['love','Aşk ve keyif|Love and joy','Seni ne heyecanlandırıyor?|What brings you joy?'],
 ['routine','Günlük düzen|Daily routine','Nasıl bir düzende rahat çalışıyorsun?|What kind of routine suits you?'],
 ['marriage','İlişki ve evlilik|Partnership','Bir ilişkide bağlılık senin için ne demek?|What does commitment mean to you?'],
 ['trust','Güven ve paylaşım|Shared resources','Hangi koşullarda paylaşmak sana güven veriyor?|When do you feel safe sharing?'],
 ['travel','Eğitim ve seyahat|Study and travel','Bakış açını ne değiştiriyor?|What changes your perspective?'],
 ['work','Kariyer|Career','İşinde fark yarattığın yer|Where you make a difference at work'],
 ['friends','Arkadaşlık|Friendship','Arkadaşlık senin için ne zaman derinleşiyor?|What deepens a friendship?'],
 ['rest','İç dünya|Inner life','Yalnız kaldığında nasıl toparlanıyorsun?|How do you recharge on your own?']
].map(([id,label,prompt],h)=>({id,label,prompt,h}));

const modes={general:'Genel|General',single:'Bekârım|Single',dating:'İlişkim var|In a relationship',married:'Evliyim|Married'};
const local=(v,en)=>v.split('|')[+en];
export function modePicker(c,mode,attr='data-mode'){
 const {en,t}=c;
 return `<fieldset class="relationshipPicker"><legend>${t('İlişki durumun','Relationship status')}</legend><div class="askChips">${Object.entries(modes).map(([key,val])=>`<button type="button" ${attr}="${key}" aria-pressed="${key===mode}">${local(val,en)}</button>`).join('')}</div></fieldset>`;
}
export function answerQuestion(id,{birth:b,c,context='general',chart=structure(b)}){
 const {h,label,prompt}=questions.find(q=>q.id===id),{name,zodiac,house,en,t}=c;
 const s=sign(b.c[h]),r=owner(b.c[h]),dest=chart.paths[h],planets=chart.groups[h];
 const reading=contextual(context,h)?relationshipHouse(context,h,b,chart,c):null;
 const daily=dailyReading(b,h,c)||(!reading&&h>=3&&h<=7?houseStory(b,h,en):'');
 const indicator=focus[h]??houseFocus[h-3];
 const application=houseRoute(h,dest,en);
 const text=reading?[reading.intro,application,reading.response].join(' '):daily+' '+application;
 const detail=reading?reading.topic:houseLink(h,dest,en);
 const explanation=daily?cuspReading(h,s,en):'';
 const origin=`${house(h+1)} · ${local(label,en)}${daily?' · '+name[indicator]+' · '+zodiac[sign(b.x[indicator])]:''}`;
 const why=t(`${origin} — ${zodiac[s]} burcunun yöneticisi ${name[r]}, ${house(dest+1)}de (${c.areas[dest]}).`,
 `${origin} — ${zodiac[s]} is ruled by ${name[r]} in ${house(dest+1)} (${c.areas[dest]}).`);
 return {id,h,label:local(label,en),title:reading?.title||local(prompt,en),s,r,dest,planets,text,detail,explanation,why:reading?why.slice(0,-1)+' · '+reading.factor:why};
}
export function houseMenu(c,mode,b){
 const {en,t}=c;
 return `${modePicker(c,mode)}<div id="bondReading" aria-live="polite">${bond(b,c,mode)}</div>
 <nav class="houseLinks" aria-label="${t('Evlere git','Jump to a house')}">${questions.map(({id,label,h})=>`<a href="#${id}"><b>${h+1}</b>${local(label,en)}</a>`).join('')}</nav>`;
}
export function houseHtml(b,c,mode,chart){
 const {name,house,zodiac,en,t}=c;
 function reading(p,h){
  const s=sign(b.x[p]),custom=placementContext(mode,p,h,s,c);
  const texts=p>9?[pointReading(p,s,c)]:[
   h===6&&custom?custom:placementNote(p,h+1,en)||outer[p][h][+en],
   p===3&&custom?(h===6?placementContext(mode,3,-1,s,c):custom):signReading(p,s,en)
  ];
  return `<details id="placement-${p}" class="placement"><summary>${name[p]} · ${zodiac[s]}${p<10?' · '+house(h+1):''}</summary>${texts.filter(Boolean).map(v=>`<p>${v}</p>`).join('')}</details>`;
 }
 const flow=[0,2,10,3,4,6,7,5,9,1,8,11];
 const chapter={0:t('İnsanlarla ilişkilerin','Connecting with others'),3:t('Ev hayatın ve yakınlık','Home and intimacy'),5:t('Emek, iş ve para','Work and money'),8:t('Öğrenmek ve dinlenmek','Learning and rest')};
 return flow.map(index=>{
  const {id}=questions[index];
  const {h,title,label,s,planets,text,why,detail,explanation}=answerQuestion(id,{birth:b,c,context:mode,chart});
  return `${chapter[h]?`<h3 class="chapterTitle">${chapter[h]}</h3>`:""}<section class="portrait house" id="${id}" data-house="${h+1}"><small>${house(h+1)} · ${label} · ${zodiac[s]}</small><h3>${title}</h3><p>${text}</p>
  <details class="basis"><summary>${t('Bu evin diğer bağlantıları','House connections')}</summary><small>${why}</small>${explanation?`<p>${explanation}</p>`:""}<p>${detail}</p></details>
  ${planets.map(p=>reading(p,h)).join('')}${h===0?reading(16,h):h===9?reading(17,h):''}</section>`;
 }).join('');
}
