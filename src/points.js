// Yardımcı noktalar için eylem ve eksen ayrı seçilir. Ana tezi puanlamazlar.
const expression=[
'kendi tercihini açıkça ortaya koymak','duygusal güvenini korumak','ne düşündüğünü söylemek','sevdiğin şeye zaman ayırmak','kendi kararınla harekete geçmek','önüne çıkan fırsatı değerlendirmek','verdiğin sözün sorumluluğunu taşımak','bağımsız hareket etmek','hayaline yer açmak','kontrolü elinde tutmak'
];
const point=[
'yeni bir rolü benimsemek','bildiğin yoldan ilerlemek','acemi olduğun bir konuda yardım kabul etmek','genellikle sakladığın bir isteği dile getirmek','elindeki imkândan yararlanmak','beklenmedik bir karşılaşmaya açık kalmak','ilk anda nasıl görünmek istediğine karar vermek','mesleğinde nasıl hatırlanacağını belirlemek'
];
const upper=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);
export function pointAspect(p,q,k){
 const x=expression[p],y=point[q-10];
 if(!x||!y)return;
 return ({
  0:()=>`${upper(x)} senin için aynı zamanda ${y} anlamına gelebilir.`,
  60:()=>`${upper(x)}, ${y} için sana küçük bir fırsat verebilir.`,
  90:()=>`${upper(x)} isterken ${y} zorlaşabilir. İkisine de aynı anda ihtiyaç duyduğunda bu gerilimi daha çok hissedebilirsin.`,
  120:()=>`${upper(x)} ve ${y} birbirini doğal biçimde destekleyebilir.`,
  180:()=>`Bir yanda ${x}, diğer yanda ${y} var. Yakınındaki biri senin geri planda bıraktığın tarafı görünür kılabilir.`
 })[k]?.();
}
