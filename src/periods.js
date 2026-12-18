const $=id=>document.getElementById(id);
const themes=[
 ['Kariyer',[[0,0,'Yaptığın işin adınla anılması ve karar veren kişi olarak görünmen'],[5,0,'Daha geniş bir yetki alanı, uluslararası ekipler ve mentorluk'],[2,0,'Yazı, ticaret, danışmanlık ve bilgi aktarımı'],[6,0,'Uzun vadeli sorumluluk ve kurumsal uzmanlık']]],
 ['Okul ve yurt dışı',[[5,0,'Üniversite, akademik unvan ve uluslararası kurumlarla bağ kurma'],[2,2,'Yeni bir dili günlük hayatta kullanma ve öğrenci çevresine girme'],[2,0,'Araştırma, ders verme ve yayıncılık'],[5,2,'Başka bir kültürde kendine yeni bir yön bulma']]],
 ['İlişkiler',[[3,3,'Karşılıklı çekim ve birlikte geçirilen zamandan zevk alma'],[1,3,'Gündelik yakınlık ve duygusal güven'],[5,3,'Farklı çevrelerden insanlarla tanışma ve ortak hedefler'],[0,3,'Bir ortaklığın içinde kendi kimliğini keşfetme']]],
 ['Yuva ve yerleşim',[[1,1,'Bir mahalleye alışmak ve aile sıcaklığını yeniden kurmak'],[3,1,'Ev içinde huzur ve ortak zevklerle şekillenen bir yaşam'],[5,1,'Evi büyütme ve yakın çevreye yenilerini katma'],[0,1,'Kendi düzenini kurmak ve kök salmak']]]
];
export function atlasTopics(cities,places,ch,nearest,names,axes,rel,num){
 const host=$('themes');
 host.innerHTML='<div class="skytools"><label>Şehirleri karşılaştır<select id="topic">'+themes.map(([n],i)=>`<option value="${i}">${n}</option>`).join('')+'</select></label></div><div id="picks"></div><small>Bu sıralama doğum saatindeki seçili hatlara boylam yakınlığını gösterir. İş ilanı, okul kalitesi, kabul veya eş bulma olasılığı ölçmez. Satırı seçince ilgili harita açılır.</small>';
 function refresh(){
  const selected=+$('topic').value,group=themes[selected][1];
  const hits=cities.map((city,j)=>{
   const line=nearest(ch,...places[city]).find(l=>group.some(([a,b])=>a===l.i&&b===l.k));
   const {i,k,d}=line;
   return {city,j,i,k,d,text:group.find(([a,b])=>a===i&&b===k)[2]};
  }).sort((a,b)=>a.d-b.d);
  $('picks').innerHTML=hits.slice(0,3).map(({city,j,i,k,d,text})=>{
   const h=rel[j].h[i];
   return `<button class="citypick" data-city="${j}" data-body="${i}"><b>${city} · ${names[i]} ${axes[k]}</b><span>${num(d)}° fark</span><small>${text} bu şehrin hikâyesinde öne çıkıyor. Yer değişimi haritasında ${names[i]} ${h}. evde.${d>5?' Hat şehirden uzak, bağlantı zayıf.':''}</small></button>`;
  }).join('')+'<details><summary>Bu konuda kullanılan hatlar</summary>'+group.map(([p,a])=>names[p]+' '+axes[a]).join(' · ')+'</details>';
 }
 $('topic').onchange=refresh;
 host.onclick=e=>{const row=e.target.closest('[data-city]');if(!row)return;
  $('skyBody').value=row.dataset.body;$('skyCity').value=row.dataset.city;$('mapHour').value='1';$('atlas').onchange();$('atlas').scrollIntoView()};
 refresh();
}
export const transitWords={
 '6-6':'Satürn doğum derecesine dönerken uzun zamandır taşıdığın bir sorumluluğun sana hâlâ uyup uymadığı belirginleşebilir.',
 '6-16':'Kendi zamanını koruma isteğin artabilir. Başkalarının senden beklediği rolü yeniden tanımlaman gerekebilir.',
 '6-17':'Yetkiyle birlikte hesap verme yükünün de arttığı bir görev bu dönemin mesleki hikâyesine uyuyor.',
 '5-5':'Jüpiter dönüşü yıllar önce öğrendiğin bir şeyin bu kez başkasına aktarabileceğin bir uzmanlığa dönüşmesini çağrıştırıyor.',
 '5-3':'Yeni bir sosyal çevre, bir arkadaşlığın derinleşmesi veya birlikte uzun zamandır hayalini kurduğunuz bir yolculuk bu dönemin ilişki temasına uyuyor.',
 '5-17':'Bir çalışmanın daha geniş bir çevreye ulaşması, iş değişikliği kadar mevcut işinde görünür bir sorumluluğu da anlatabilir.',
 '5-18':'Karşına çıkan birinin sana yeni bir çevre açması öne çıkıyor. Bu kişi bir hayat arkadaşı, iş ortağı ya da danışman olabilir.',
 '7-16':'Dışarıdan ani görünen bir yön değişikliğinin arkasında uzun süredir biriken bağımsızlık isteği olabilir.',
 '7-17':'Yeni bir teknik alan ya da alıştığından farklı bir çalışma düzeni, meslekteki yönünü değiştirebilir.',
 '9-17':'Bir kurumun geçirdiği dönüşüm sırasında karar yetkisinin kimde olduğunu daha yakından görebilirsin.',
 '5-19':'Jüpiter doğum haritandaki 9. evin başlangıcına geliyor. Bu dönem yabancı dil, üniversite, değişim programı veya başka bir ülkede uzmanlaşma fikrinin öne çıktığı bir hikâyeye uyuyor.',
 '5-20':'Jüpiter’in ev ve kökler eksenine gelişi bir yerde daha kalıcı bir düzen kurma, ev değiştirme veya aileyle yeniden yakınlaşma temasını taşır.'
};
export function windowsFor(list,profile,date){
 const labels=[[19,'Eğitim ve yurt dışı'],[17,'İş ve görünürlük'],[18,'Eş ve ortaklık'],[3,'Aşk ve sosyal çevre'],[20,'Ev ve taşınma']];
 const home=moment.tz(profile.ms,profile.home.zone);
 const at=t=>moment.tz(t,'YYYY-MM-DD HH.mm',profile.base.zone).tz(profile.home.zone);
 const year=t=>at(t).diff(home,'years');
 $('windows').innerHTML=labels.map(([k,label])=>{
  const matches=list.filter(([,p,m])=>p===5&&m===k);
  if(!matches.length)return '';
  const groups=[];
  for(const [d] of matches){
   if(!groups.length||at(d).diff(at(groups.at(-1).at(-1)),'days')>450)groups.push([]);
   groups.at(-1).push(d)
  }
  return `<p><b>${label}</b><br>${groups.map(group=>{
   const first=year(group[0]),last=year(group.at(-1));
   return `<strong>${first}${first===last?'':'–'+last} yaş</strong> · ${group.map(d=>date(d).split(' · ')[0]).join(', ')}`
  }).join('<br>')}<br>${transitWords['5-'+k]}</p>`
 }).join('')+'<small>Tarihler Jüpiter’in seçili noktalardan geçtiği anlar. Tekrarlanan tarihler geri hareketten kaynaklanabilir. Yaş doğum yerine göre hesaplanır. Bunlar kabul, evlilik veya göç tarihleri değildir.</small>';
}
