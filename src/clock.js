import {en,T} from './language.js';
// Date and time as plain lists and a number, so that phones open their own large pickers.
const $=id=>document.getElementById(id);
const two=n=>String(n).padStart(2,'0');
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const parts=ids=>ids.map($);
const dateFields=parts(['birthDay','birthMonth','birthYear']),timeFields=parts(['birthHour','birthMinute']);
const [d,m,y]=dateFields,[h,n]=timeFields;
export const day={
 fields:dateFields,
 get value(){return d.value&&m.value&&/^\d{4}$/.test(y.value)?`${y.value}-${m.value}-${d.value}`:''},
 set value(v){[y.value,m.value,d.value]=v.split('-')},
 get valid(){
  if(!this.value||+y.value<1881)return false;
  const x=new Date(this.value+'T00:00:00Z');
  return !isNaN(x)&&x.toISOString().slice(0,10)===this.value;
 }
};
export const time={
 fields:timeFields,
 get value(){return h.value&&n.value?h.value+':'+n.value:''},
 set value(v){[h.value,n.value]=v.split(':')}
};
function fill(select,title,rows){
 const old=select.value;
 select.replaceChildren(new Option(title,''),...rows.map(([v,label])=>new Option(label,v)));
 select.value=old;
}
export function fillClock(){
 const month=new Intl.DateTimeFormat(en?'en-GB':'tr-TR',{month:'long',timeZone:'UTC'});
 fill(d,T('Gün','Day'),range(1,31).map(x=>[two(x),x]));
 fill(m,T('Ay','Month'),range(1,12).map(x=>[two(x),month.format(new Date(Date.UTC(2000,x-1,1)))]));
 fill(h,T('Saat','Hour'),range(0,23).map(x=>[two(x),two(x)]));
 fill(n,T('Dakika','Minute'),range(0,59).map(x=>[two(x),two(x)]));
}
y.addEventListener('input',()=>{y.value=y.value.replace(/\D/g,'').slice(0,4);if(y.value.length===4)y.dispatchEvent(new Event('change'))});
