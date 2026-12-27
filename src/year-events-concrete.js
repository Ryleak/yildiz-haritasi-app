// Vivid concrete life scenarios per house (1..12), used in dynamic year-specific synthesis & domain cards.
export const houseConcrete=[
 'kişisel imaj, yeni başlangıçlar ve kendi kararların|personal image, fresh starts and independent decisions',
 'gelir artışı, fiyatlama ve somut maddi birikim|income growth, fair pricing and tangible savings',
 'sözleşmeler, yeni eğitim ve yakın çevre trafiği|contracts, fresh study and close-circle movement',
 'taşınma, ev alımı–tadilat ve aile düzeni|relocating, home upgrades and family footing',
 'aşk, flört, yaratıcı projeler ve çocuk gündemi|romance, creative launches and joyful play',
 'iş değişikliği, çalışma düzeni ve günlük verim|job upgrades, daily routines and workflow order',
 'ciddi ilişki, nişan, evlilik veya iş ortaklığı|committed love, marriage steps or business partnerships',
 'borç–kredi düzeni, miras ve ortak bütçe kararları|shared finances, debt clearing and joint assets',
 'yurt dışı, uzun seyahat, akademi veya hukuki süreç|international moves, long travel, study or legal steps',
 'terfi, yeni unvan, kariyer çıkışı ve görünür itibar|promotion, a fresh title, career leap and public standing',
 'yeni dostluk çevresi, ekip projeleri ve büyük hedefler|fresh networks, team ventures and big future aims',
 'yoran bir düzeni kapatma, dinlenme ve perde arkası hazırlık|closing draining chapters, rest and private preparation'
];

// Combine signals before choosing the subject. An eclipse can reinforce
// a house already emphasised elsewhere, without creating a second reading.
export function rankYearSubjects(ch,sr,events){
 const weights=Array(13).fill(0);
 const add=(h,n)=>{if(h>=1&&h<=12)weights[h]+=n};
 add(sr.ascNatalHouse,4);
 add(sr.sunHouse,sr.lordSunLink?4:3.2);
 add(sr.moonHouse,2);
 add(sr.lordHouse,2.2);
 add(ch.age%12+1,2.8);
 add(ch.prog?.moonHouse,2.6);
 add(ch.prog?.lunation?.house,3.5);
 for(const e of ch.eclipses||[])add(e.house,e.hit?3.4:1.6);
 for(const e of events)add(({0:1,1:4,2:3,3:7,4:6,16:e.ang?7:1,17:e.ang?4:10})[e.k],1.5);
 return Array.from({length:12},(_,i)=>i+1).sort((a,b)=>weights[b]-weights[a]||a-b);
}

export const pastFocus=[
 'Kendi başına aldığın bir karar, başkalarının senden ne beklediğini yeniden düşünmene yol açtı.|A decision you made on your own led you to reconsider what others expected of you.',
 'Emeğinin karşılığını alıp almadığını sorguladın. Neye para ayırdığın da bu bakışla değişti.|You questioned whether your work was fairly rewarded. It changed how you chose to spend your money.',
 'Sık görüştüğün insanlarla yaptığın konuşmalar, yeni bir beceri edinme isteğini güçlendirdi.|Conversations with people you saw regularly strengthened your desire to learn a new skill.',
 'Evdeki düzen ve aile içinde üstlendiğin sorumluluklar, kendi planlarına ayırdığın zamanı etkiledi.|Your home life and the responsibilities you took on for relatives affected the time left for your own plans.',
 'Kendine vakit ayırdıkça kiminle eğlendiğini ve hangi uğraşı gerçekten sevdiğini daha iyi gördün.|Making time for yourself showed you whose company you enjoyed and which interests you genuinely loved.',
 'Gün içinde neye yetişemediğin, çalışma düzeninde neyi değiştirmen gerektiğini açıkça gösterdi.|The things you ran out of time for during the day showed you what needed to change in your routine.',
 'Yakın bir ilişkide karşılıklı beklentiler önem kazandı. Hangi kararları birlikte alacağınızı düşündün.|Expectations on both sides of a close relationship mattered more. You considered which decisions belonged to both of you.',
 'Başkalarıyla paylaştığın giderler, kimin hangi sorumluluğu üstlendiğini gözden geçirmene neden oldu.|Costs shared with others prompted you to look again at who was responsible for what.',
 'Alıştığın çevrenin dışındaki imkânları araştırdın. Öğrenmek istediğin bir konu planlarını etkiledi.|You explored possibilities beyond your familiar surroundings. Something you wanted to learn influenced your plans.',
 'Yaptığın işin nasıl değerlendirildiğini önemsedin. Üstlenmek istediğin görevler daha belirgin hâle geldi.|You cared how your work was judged. You got a clearer idea of which responsibilities you wanted to take on.',
 'Birlikte emek verdiğin insanlarla yakınlaştın. Hangi arkadaşlıkları sürdürmek istediğini daha iyi anladın.|Working towards a shared goal brought you closer to people and helped you decide which friendships to keep.',
 'Yalnız kaldığın saatlerde kendine vakit ayırmanı engelleyen alışkanlıkları fark edip önceliklerini yeniden düşündün.|Time alone helped you notice the habits that left you little room for yourself and reconsider your priorities.'
];
export const allYearConcreteTexts=()=>pastFocus;

// A concrete consequence links the main decision to its everyday consequence.
const decisions=[
 'Kendi başına yeni bir işe girişirken|When you start something on your own',
 'Gelirini nasıl kullanacağına karar verirken|When you decide how to use your income',
 'Yeni bir eğitime zaman ayırırken|When you set aside time for a course',
 'Evdeki düzeni değiştirirken|When you change your living arrangements',
 'Sevdiğin bir uğraşa daha fazla vakit ayırırken|When you make more time for a personal interest',
 'Çalışma saatlerini düzenlerken|When you set your working hours',
 'Biriyle uzun vadeli bir plan yaparken|When you make a long-term plan with someone',
 'Ortak bir masrafı üstlenirken|When you take on a shared expense',
 'Başka bir şehirdeki imkânları değerlendirirken|When you explore opportunities in another city',
 'İşinde daha fazla sorumluluk alırken|When you take on more responsibility at work',
 'Bir ekibe katılırken|When you join a team',
 'Üzerindeki yükü hafifletmeye çalışırken|When you try to reduce your commitments'
];
const tradeoffs=[
 'kendi kararını savunman gereken anlar öne çıkıyor.|you need to explain why the decision is yours to make.',
 'hangi harcamadan vazgeçeceğini belirlemek seçim yapmanı kolaylaştırıyor.|deciding which expense to give up makes the choice easier.',
 'önceden edindiğin bilgiler seni son dakika telaşından kurtarıyor.|checking the facts early saves a last-minute scramble.',
 'evde kimin neyi üstleneceği belirleyici oluyor.|who takes on which task at home becomes a deciding factor.',
 'sana keyif veren şeylere vakit ayırmak isteğini canlı tutuyor.|making room for something you enjoy keeps you motivated.',
 'günlük işlerden birkaçını devretmen gerekiyor.|you need to hand over a few daily tasks.',
 'sana en yakın kişinin de kararda söz sahibi olması önem kazanıyor.|giving the person closest to you a say matters more.',
 'ortak ödemelerde sana düşen payı yeniden hesaplıyorsun.|you reconsider your share of joint expenses.',
 'eğitim ve yolculuk planlarını da hesaba katıyorsun.|you also take travel and study plans into account.',
 'mesleğinde nereye varmak istediğin seçimini etkiliyor.|your career ambitions influence the choice.',
 'bir arkadaşının deneyimi işini kolaylaştırıyor.|a friend’s experience helps you find a way forward.',
 'dinlenme saatlerini korumak için bazı isteklere hayır demen gerekiyor.|you need to turn down some requests to protect your time off.'
];
export function yearLink(first,second,en){
 return decisions[first-1].split('|')[+en]+(en?', ':' ')+tradeoffs[second-1].split('|')[+en];
}
