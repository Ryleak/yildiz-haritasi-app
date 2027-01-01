// The birth fields shared by the compatibility page and the birth time page.
import {T,en} from './language.js';
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad=v=>String(v).padStart(2,'0');
export const monthName=i=>new Intl.DateTimeFormat(en?'en-GB':'tr-TR',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2020,i,15)));
const numbers=(n,from,chosen,two)=>Array.from({length:n},(_,i)=>{const v=two?pad(i+from):String(i+from);return `<option value="${v}"${v===String(chosen)?' selected':''}>${v}</option>`}).join('');
export const dateFields=(id,v,needDay=true)=>`<div class="dates"><select id="${id}D" aria-label="${T('Gün','Day')}"${needDay?' required':''}><option value="">${T('Gün','Day')}</option>${numbers(31,1,v.d)}</select><select id="${id}M" aria-label="${T('Ay','Month')}"><option value="">${T('Ay','Month')}</option>${Array.from({length:12},(_,i)=>`<option value="${i+1}"${String(i+1)===String(v.m)?' selected':''}>${monthName(i)}</option>`).join('')}</select><input id="${id}Y" aria-label="${T('Yıl','Year')}" placeholder="${T('Yıl','Year')}" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" value="${esc(v.y)}"></div>`;
export const clockFields=(id,v)=>`<div class="times"><select id="${id}H" aria-label="${T('Saat','Hour')}"><option value="">${T('Saat','Hour')}</option>${numbers(24,0,v.hh,true)}</select><b aria-hidden="true">:</b><select id="${id}N" aria-label="${T('Dakika','Minute')}"><option value="">${T('Dakika','Minute')}</option>${numbers(60,0,v.mm,true)}</select></div>`;
export const nameField=(id,v,own)=>`<label>${own?T('Adın','Name'):T('Adı','Name')} <small>${T('İsteğe bağlı','Optional')}</small><input id="${id}Who" value="${esc(v.who)}" placeholder="${T('Örneğin Deniz','For example Alex')}" maxlength="45"></label>`;
export const cityField=(id,v)=>`<div class="field"><label for="${id}City">${T('Doğum yeri','Birthplace')}</label><input id="${id}City" value="${esc(v.city)}" placeholder="${T('Şehir veya ilçe ara','Search city or district')}" autocomplete="off"><div class="list" id="${id}CityList" hidden></div></div>`;
export const blank=()=>({who:'',d:'',m:'',y:'',hh:'',mm:'',city:'',site:null,row:null,noTime:false});
export function read(host,id,v){
 for(const [key,end] of [['d','D'],['m','M'],['y','Y'],['hh','H'],['mm','N'],['who','Who'],['city','City']]){
  const el=host.querySelector('#'+id+end);
  if(el)v[key]=el.value.trim();
 }
 const none=host.querySelector('#'+id+'None');if(none)v.noTime=none.checked;
}
// A real calendar day as YYYY-MM-DD, or an empty text.
export function dayOf(v,fallback){
 const d=+(v.d||fallback||0),m=+v.m,y=+v.y,date=new Date(Date.UTC(y,m-1,d));
 return d&&m&&y>=1881&&y<=new Date().getFullYear()&&date.getUTCMonth()===m-1&&date.getUTCDate()===d?`${y}-${pad(m)}-${pad(d)}`:'';
}
export {esc};
