// A whole life on one line: the reader's own turning points above, the thresholds everyone crosses below.
const FROM=10,TO=90,GAP=3.1;
// Ages that stand too close to each other move to the next lane.
export function lanes(ages,gap=GAP){
 const ends=[];
 return ages.map(a=>{let k=ends.findIndex(end=>a-end>=gap);if(k<0)k=ends.length;ends[k]=a;return k});
}
export function points(marks,ageAt){
 const list=marks.filter(m=>!m.door).map(m=>({id:m.id,title:m.title,own:!!m.own,age:ageAt(m.dates[0])})).filter(m=>m.age>=FROM&&m.age<=TO).sort((a,b)=>a.age-b.age);
 return [true,false].flatMap(own=>{const row=list.filter(m=>m.own===own),lane=lanes(row.map(m=>m.age));return row.map((m,i)=>({...m,lane:lane[i]}))});
}
export function lifeLine(host,marks,ageAt,now,t){
 const all=points(marks,ageAt),place=a=>(a-FROM)/(TO-FROM)*100+'%',alive=now>=FROM&&now<=TO;
 const add=(parent,tag,cls,text='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el};
 host.replaceChildren();host.className='lifeline';
 const key=add(host,'p','linekey');
 add(key,'span','own',t('Yalnız sana ait','Yours alone'));add(key,'span','all',t('Yaşıtlarınla ortak','Shared with your age group'));
 const scroll=add(host,'div','linescroll'),track=add(scroll,'div','track');
 scroll.tabIndex=0;scroll.setAttribute('role','group');scroll.setAttribute('aria-label',t('Hayatının kırılma yaşları','The turning ages of your life'));
 const above=Math.max(1,...all.filter(p=>p.own).map(p=>p.lane+1)),below=Math.max(1,...all.filter(p=>!p.own).map(p=>p.lane+1));
 track.style.setProperty('--above',above);track.style.setProperty('--below',below);
 const line=add(track,'div','axisline');
 if(alive){const lived=add(line,'i','lived');lived.style.width=place(now)}
 for(let a=20;a<TO;a+=10){const el=add(track,'span','decade',a);el.style.left=place(a);el.setAttribute('aria-hidden','true')}
 if(alive){const el=add(track,'span','today',t('Bugün','Today'));el.style.left=place(now)}
 for(const p of all){
  const b=add(track,'button',(p.own?'own':'all')+(alive&&p.age<now?' gone':''),p.age);
  b.type='button';b.dataset.goto=p.id;b.title=p.title;b.setAttribute('aria-label',t(p.age+' yaş: ','Age '+p.age+': ')+p.title);
  b.style.left=place(p.age);b.style.setProperty('--lane',p.lane);
 }
 add(host,'p','linehint',t('Bir yaşa dokun, o dönemin yorumuna git.','Tap an age to go to its reading.'));
 // On a narrow screen the line opens at the reader's own age.
 if(alive)scroll.scrollLeft=track.offsetWidth*(now-FROM)/(TO-FROM)-scroll.clientWidth/2;
}
