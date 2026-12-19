// Readings for a single year or another city. Birth traits stay in the birth chart.
// {a} is the area of life. Turkish|English, in the order of the chart points.
import {wantReading} from './points.js';
import {meetingReading} from './portrait.js';
const year=[
 'Bu yılın ışığı şu konuda: {a}. Enerjini buraya verdiğinde kendini canlı hissedersin, burayı ihmal ettiğinde yıl sana ağır gelir.|This year the light falls on {a}. Energy given here makes you feel alive, and neglecting it makes the year feel heavy.',
 'Bu yıl duyguların en çok şu konuda hareketli: {a}. Moralin sebepsiz değiştiğinde önce burada neye ihtiyacın olduğuna bak.|This year your feelings move most around {a}. When your mood shifts for no clear reason, look first at what you need here.',
 'Bu yıl aklın sık sık şu konuya gider: {a}. Konuşmalar, yazışmalar, belgeler ve kararlar burada toplanır. Önemli bir şeyi yazıya dökmek işini kolaylaştırır.|This year your mind often turns to {a}. Talks, messages, papers and decisions gather here. Putting something important in writing helps.',
 'Bu yıl hoşuna giden şeyler ve sana iyi gelen insanlar şu alandan gelir: {a}. Burada nazik bir adım, zorlamaktan daha iyi sonuç verir.|This year what pleases you and the people who do you good come through {a}. A gentle step works better here than pushing.',
 'Bu yıl en çok çabayı şu konuda harcarsın: {a}. Burada sabrın da çabuk tükenebilir. Enerjini tek bir hedefe verdiğinde hızlı sonuç alırsın.|This year you put most effort into {a}. Patience may also run out fastest here. One clear goal brings quick results.',
 'Bu yıl kapıların daha kolay aralandığı alan: {a}. Burada gelen bir teklifi ya da daveti ciddiye al, yalnızca altından kalkabileceğin kadarına evet de.|This year doors open more easily around {a}. Take an offer or invitation here seriously, and say yes only to as much as you can carry.',
 'Bu yıl senden emek isteyen konu: {a}. İşler burada yavaş yürüyebilir. Kısa yol aramadan yaptığın şey yıl bittiğinde de ayakta kalır.|This year {a} asks for work. Things may move slowly here. What you build without shortcuts still stands when the year ends.',
 'Bu yıl sürprizlerin geldiği alan: {a}. Planın değişirse hemen geri çevirme. Takviminde biraz boşluk bırakman değişimi kolaylaştırır.|This year surprises arrive through {a}. Do not reject a change of plan at once. A little space in the calendar makes it easier.',
 'Bu yıl hayallerin ve belirsizliklerin toplandığı alan: {a}. İlham bol olabilir. Bir söz ya da imza vermeden önce ayrıntıyı iki kez sor.|This year dreams and uncertainty gather around {a}. Inspiration may be plentiful. Ask about the details twice before you promise or sign.',
 'Bu yıl içten içe değişen alan: {a}. Artık işe yaramayan bir şeyi burada bırakabilirsin. Zorla tutmadığında yerine daha sağlamı gelir.|This year something changes deep down in {a}. You may let go of what no longer works here. When you do not cling, something firmer takes its place.',
 'Bu yıl seni büyüten adım şu alanda: {a}. Biraz acemi hissetmen normal. Küçük bir deneme bile bu yıl için yeterli.|This year the step that helps you grow lies in {a}. Feeling like a beginner is natural. Even a small attempt is enough for this year.',
 'Bu yıl eski alışkanlığın şu alanda kendini gösterir: {a}. Kolay geldiği için yaptığın şey ile gerçekten istediğin şeyi ayırmayı dene.|This year an old habit shows itself in {a}. Try to separate what you do because it is easy from what you truly want.',
 'Bu yıl hassaslaşabileceğin konu: {a}. Eski bir kırgınlık akla gelirse kendine karşı yumuşak ol. Bunu güvendiğin biriyle konuşmak iyi gelir.|This year you may feel more tender around {a}. If an old hurt comes to mind, be gentle with yourself. Talking to someone you trust helps.',
 'Bu yıl “artık susmayacağım” dediğin konu: {a}. Sınırını sakin bir dille söylediğinde sözün daha çok yerini bulur.|This year the subject on which you no longer stay silent is {a}. A boundary stated calmly lands better.',
 'Bu yıl kendini rahat hissedeceğin alan: {a}. Yorulduğunda buraya dön. Keyif aldığın küçük bir şey seni hızla toparlar.|This year you feel at ease around {a}. Return here when tired. A small pleasure restores you quickly.',
 'Bu yıl iz bırakan bir karşılaşma şu alandan gelebilir: {a}. Tesadüf gibi duran bir tanışmaya biraz zaman ayır.|This year a memorable encounter may come through {a}. Give a little time to a meeting that looks like chance.',
 'Bu yıla nasıl başladığını ve insanların seni bu yıl nasıl gördüğünü anlatır. Yılın ilk haftalarında attığın adımlar bütün yılın havasını belirler.|This shows how you begin the year and how people see you during it. Steps taken in the first weeks set the mood for the rest.',
 'Bu yıl dışarıdan en çok neyle görüneceğini anlatır. Tek bir hedef seçip ona görünür bir emek vermek, yılın sonunda adını öne çıkarır.|This shows what people see in you this year. Choosing one goal and working on it visibly brings your name forward by the end.'
];
export const yearReading=(p,area,en)=>year[p].split('|')[+en].replace('{a}',area);
export function yearMeeting(a,p,k,en){
 const s=wantReading(a,en)+(en?', and ':', ')+wantReading(p,en)+'. ';
 return (en?'This year ':'Bu yıl ')+s+meetingReading(k,en);
}
export const moveIntro=(p,en)=>p<10?(en?'Your sign stays the same in every city. What changes is the area of life. Lived here, this side comes forward:':'Burcun hiçbir şehirde değişmez, değişen yaşam alanıdır. Burada yaşasaydın şu yanın öne çıkardı:'):(en?'In this city, this point is read as follows:':'Bu göstergenin bu şehirdeki yorumu şöyle:');
