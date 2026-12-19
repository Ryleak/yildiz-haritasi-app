import {owner} from './evidence.js';

const relationship=[
'İlişkilerde ortak kararın kişisel seçimlerle nasıl bağdaştığı öne çıkar. Birlikteliğin iki tarafa da kendi yönünü belirleme alanı tanıması bu bağın merkezindedir.|Partnership brings individual choices into focus. The central theme is how two people can reach a shared decision while each retains a sense of direction.',
'Yakınlık ile maddi güvence aynı alanda kesişir. Ortak kararların kişisel kaynaklar üzerindeki etkisi ve iki tarafın neye değer verdiği birlikte önem kazanır.|Closeness meets the need for material security. Shared decisions draw attention to each person’s resources and to what each considers valuable.',
'Bağın nasıl kurulduğunu anlamak için gündelik konuşmalara bakılır. Bir anlaşmazlığın nasıl dile getirildiği, üzerinde uzlaşılan konu kadar önem taşır.|Everyday conversation becomes central to partnership. The way a disagreement is expressed matters as much as the point on which both people agree.',
'Bir ilişkinin özel hayatta nasıl bir yer edindiği öne çıkar. Aynı evi paylaşmak, aileden gelen alışkanlıklarla birlikte yeni bir düzen kurmayı da gündeme getirir.|The focus is on how a relationship becomes part of private life. Making a home together brings inherited habits into contact with a new shared routine.',
'İlk çekimin uzun vadeli bir bağa nasıl dönüştüğü öne çıkar. Birlikte geçirilen zamandan keyif almak ve yaratıcı uğraşları paylaşmak bu iki evi birbirine bağlar.|The emphasis falls on how initial attraction develops into partnership. Shared enjoyment and creative pursuits connect the two houses.',
'Birlikteliğin gündelik işleyişi önem kazanır. İş bölümü ve iki ayrı çalışma düzenini uzlaştırma çabası, karşılıklı desteğin günlük hayattaki karşılığını gösterir.|The everyday workings of a relationship come into focus. Reciprocity takes shape through shared responsibilities and the coordination of two working routines.',
'Yedinci evin yöneticisi yine bu evde bulunuyor. Bu yüzden ortaklığın kendi koşulları, özellikle karşılıklı beklentiler ve karar hakkı, yorumun merkezinde kalıyor.|The ruler remains in the seventh house. The focus stays on the terms of the partnership itself, particularly mutual expectations and the right to make decisions.',
'İlişkide güvenin nasıl kurulduğu, iki kişinin neyi paylaşmaya hazır olduğuyla yakından ilişkilidir. Mahremiyet ve ortak yükümlülükler bu bağın iki ayrı yönüdür.|The reading centres on trust and what two people are prepared to share. Intimacy and joint obligations are distinct sides of this connection.',
'Bir bağın dünya görüşünü nasıl etkilediği öne çıkar. Farklı kültürlere ve düşüncelere yaklaşım, ortak bir gelecek tasarlarken anlam kazanır.|Partnership is linked to the development of a worldview. Attitudes to different cultures and beliefs become relevant to imagining a future together.',
'İlişkiyle mesleki sorumlulukların kesiştiği noktalar önem kazanır. Bir tarafın üstlendiği kamusal rolün ortak kararları nasıl etkilediği bu bağlantıyı açıklar.|Partnership intersects with professional responsibility. This link concerns how a public role taken on by one person shapes decisions made together.',
'Dostluk ile ortaklık arasında belirgin bir bağ var. İki kişinin birbirine duyduğu yakınlığın yanında, aynı çevreye katılmaları ve ortak bir amaç etrafında buluşmaları da önem kazanır.|Friendship and partnership share a common thread. Alongside personal closeness, the reading gives weight to belonging to a community and pursuing a common aim.',
'İlişkide birlikte geçirilen zamanla yalnız kalma ihtiyacı yan yana gelir. Özel alanın nasıl korunduğu, kurulan bağın sınırlarını anlamaya yardımcı olur.|Time together is considered alongside the need for solitude. How private space is protected helps define the boundaries of the relationship.'
];
const profession=[
'Mesleki rol, kişisel girişimle yakından bağlantılıdır. Bir işe yön vermekle o işin sorumluluğunu kendi adına taşımak aynı temada buluşur.|Professional life is closely linked with personal initiative. Setting the direction of a project and taking responsibility for it go together.',
'Mesleki konumun kişisel kaynaklara nasıl dönüştüğü öne çıkar. Bir beceriye biçilen değerle o becerinin kazanca dönüşmesi arasındaki bağ burada önemlidir.|Professional standing is linked to personal resources. The reading distinguishes the value placed on a skill from the income it can generate.',
'Mesleğin iletişim boyutu öne çıkıyor. Bilginin derlenmesi, anlaşılır hâle getirilmesi ve başkalarına aktarılması aynı çalışma sürecinin parçaları olarak okunuyor.|Communication is central to the professional role. Gathering information, making it clear and passing it on form parts of a single process.',
'Mesleki yön ile yaşam düzeni aynı eksende buluşur. Yerleşim ve aileye ilişkin kararlar çalışma koşullarıyla birlikte ele alınır.|Professional direction and home life meet on one axis. Decisions about where and how to live are considered alongside working conditions.',
'Kişisel üretimin başkaları tarafından tanınması önem kazanır. Bir uğraşın mesleki kimliğin parçası hâline gelmesi bu bağlantının bir ifadesidir.|Creative work and public recognition come together. A pursuit becoming part of a professional identity is one expression of this link.',
'Mesleki konum, günlük işin nasıl yürütüldüğüyle doğrudan bağlantılıdır. Tekrarla gelişen bir becerinin zamanla görünür bir sorumluluğa dönüşmesi bu ilişkiyi açıklar.|The professional role is closely tied to daily practice. A skill developed through repetition can become a visible responsibility.',
'Mesleki rolün bire bir ilişkilerde nasıl şekillendiği öne çıkar. Ortaklıklar, anlaşmalar ve karşılıklı beklentiler işin kapsamını belirleyen temalardır.|Professional identity takes shape in one-to-one dealings. Partnerships, agreements and mutual expectations help define the scope of the work.',
'Mesleki sorumluluk ile başkaları adına yönetilen kaynaklar arasında bağ kurulur. Bir kararın etkisini paylaşan kişilere karşı hesap verme konusu önem kazanır.|Professional responsibility extends to resources held on behalf of others. Accountability matters when several people share the consequences of a decision.',
'Mesleki rolün yüksek öğrenimle bağı öne çıkar. Uzmanlık bilgisinin geliştirilmesi, öğretilmesi veya farklı kültürler arasında aktarılması bu alanları birleştirir.|Professional life is linked with higher education. Developing expertise, teaching it or carrying it across cultures connects these areas.',
'Onuncu evin yöneticisi kendi evinde. Bu nedenle kamusal sorumluluk, karar yetkisi ve bir görevin nasıl temsil edildiği aynı alanda yoğunlaşır.|The ruler stays in the tenth house. Public responsibility, decision-making authority and representation of a role converge here.',
'Bir mesleğin içinde yer aldığı toplulukla bağı öne çıkar. Meslek çevresinde üstlenilen bir sorumluluk, bireysel çalışmanın ortak bir amaca nasıl bağlandığını gösterir.|The profession is read in the context of its community. Responsibility within a professional network connects individual work to a common aim.',
'Mesleki konumla görünmeyen emek arasında bir bağ var. Bir işin dışarıdan görülen sonucu ile o sonuca ulaşmak için arka planda yürütülen hazırlık birlikte değerlendirilir.|The public role is linked to work done out of view. The visible result is read alongside the preparation that makes it possible.'
];
const context=[
'kişisel seçimlerle|personal choices','kişisel kaynaklarla|personal resources','öğrenme ve iletişimle|learning and communication','ev ve aile düzeniyle|home and family life','yaratıcı ifadeyle|creative expression','gündelik çalışma düzeniyle|daily work','yakın ilişkilerle|close relationships','ortak sorumluluklarla|shared obligations','yüksek öğrenim ve dünya görüşüyle|higher education and worldview','mesleki konumla|public and professional roles','dostluklar ve ortak amaçlarla|friendships and shared goals','iç dünyayla|private life'
];
const subject=[
'Kendini ifade etme biçimi|Self-presentation','Kişisel kaynakların kullanımı|The use of personal resources','İletişim biçimi|Communication','Ev düzeni|Home life','Yaratıcı uğraşlar|Creative expression','Gündelik emeğin karşılığı|The rewards of daily work','Birlikte alınan kararlar|Decisions made together','Güven ve paylaşım|Trust and sharing','Öğrenimin yönü|The direction of study','Mesleki rol|The professional role','Grup içindeki sorumluluklar|Responsibilities within a group','Özel alan ihtiyacı|The need for privacy'
];
const pick=(v,c)=>v.split('|')[+c.en];
export function connection(i,j,c){
 const a=pick(subject[i],c);
 if(i===0&&j===5)return c.t('Yükselenin yöneticisi altıncı evde. Bu bağlantı, kişinin kendini nasıl ifade ettiğini anlamak için gündelik işlere nasıl yaklaştığına, hangi becerileri geliştirdiğine ve ortak bir işe nasıl katkı sunduğuna bakar.','The ruler of the Ascendant is in the sixth house. This links self-expression to the way everyday tasks are approached, skills are developed and a contribution is made to shared work.');
 if(i===0&&j===8)return c.t('Yükselenin yöneticisi dokuzuncu evde. Kişinin kendini tanımlarken dayandığı düşüncelerle yeni bir bilgi ya da farklı bir kültür karşısında o düşünceleri nasıl gözden geçirdiği birlikte okunur.','With the Ascendant ruler in the ninth house, identity is read through the ideas that shape it and how those ideas are reconsidered in the light of new knowledge or another culture.');
 if(i===0&&j===3)return c.t('Yükselenin yöneticisi dördüncü evde. Dışarıya yansıyan kimliğin arka planında, aileden devralınan alışkanlıklarla özel hayatta kurulan düzen yer alır.','With the Ascendant ruler in the fourth house, family patterns and the rhythms of private life provide a background to the identity presented in public.');
 if(i===0&&j===11)return c.t('Yükselenin yöneticisi on ikinci evde. İlk izlenim ile yalnızken gelişen, başkalarının hemen göremediği yönler arasındaki fark önem kazanır.','With the Ascendant ruler in the twelfth house, the first impression is read alongside qualities developed in private that may be less immediately apparent.');
 if(i===j)return c.t('Bu evin yöneticisi yine burada yer alıyor. '+a+' doğrudan bu evdeki yerleşimlerle açıklanıyor.', 'The ruler remains in this house. '+a+' is central to the reading.');
 const target=pick(context[j],c);
 const tr=[
  `İlk izlenimin nasıl oluştuğu ${target} bağlantılı.`,
  `Kişisel imkânların nasıl değerlendirildiği, ${target} birlikte anlam kazanıyor.`,
  `Üçüncü evin yöneticisi, bilgiyi edinme ve aktarma biçimini ${target} ilişkilendiriyor.`,
  `Ev ve aile düzeninin ${target} kesiştiği noktalar bu yerleşimin odağında.`,
  `Yaratıcılığın hangi alanda karşılık bulduğunu anlamak için bu haritada ${target} kurulan bağ önem taşıyor.`,
  `Gündelik işlerin nasıl yürütüldüğü, ${target} birlikte ele alınıyor.`,
  `Ortak kararların ${target} ilişkisi bu evin ana teması.`,
  `Birlikte üstlenilen yükümlülükler, ${target} yakından bağlantılı.`,
  `Öğrenim olanaklarının ve dünya görüşünün ${target} nasıl şekillendiği öne çıkıyor.`,
  `Mesleki rolün ${target} bağlantısı, bu evin yöneticisinin konumundan geliyor.`,
  `Dostlukları ve ortak amaçları bir araya getiren on birinci ev, bu haritada ${target} bağlantı kuruyor.`,
  `Dışarıdan görünmeyen hazırlıkların ve kendi başına geçirilen zamanın ${target} ilişkisi öne çıkıyor.`
 ][i];
 return c.t(tr,a+' is linked to '+target+'.');
}
export function topics(b,paths,c){
 const {t,name,house}=c;
 const explain=(i)=>{
  const p=owner(b.c[i]),j=paths[i];
  return t(`${i+1}. evin yöneticisi ${name[p]}, ${j+1}. evde.`,`${(p<2?'The ':'')+name[p]} rules House ${i+1} and occupies House ${j+1}.`);
 };
 const common=owner(b.c[8])===owner(b.c[9]);
 const shared=paths[8]===paths[9];
 const study=common?t(`Öğrenim ve meslek evlerini aynı gezegen yönetiyor. Her iki konunun da ${paths[8]+1}. ev üzerinden okunmasının nedeni bu ortak yönetici.`,`Study and career share a ruler. This explains why both lead to ${house(paths[8]+1)}.`):shared?t(`Öğrenim ve meslek evlerinin yöneticileri farklı olsa da ikisi de ${paths[8]+1}. evde buluşuyor. Ortak tema, ${c.areas[paths[8]]}.`,`Different planets rule study and career, but both occupy ${house(paths[8]+1)}. The common thread is ${c.areas[paths[8]]}.`):connection(8,paths[8],c);
 return {love:explain(6)+' '+pick(relationship[paths[6]],c),work:explain(9)+' '+pick(profession[paths[9]],c),study};
}
