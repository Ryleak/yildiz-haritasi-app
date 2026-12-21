// What each point answers, shown as a caption under the heading.
const roles=[
 'Sen kimsin?|Who are you?','İçinde ne yaşıyorsun?|What goes on inside you?','Nasıl düşünür, nasıl konuşursun?|How do you think and talk?','Nasıl seversin?|How do you love?','Nasıl harekete geçer, nasıl kızarsın?|How do you act and get angry?','Şansın nerede?|Where is your luck?','Neyi zor yoldan öğrenirsin?|What do you learn the hard way?','Nerede kural tanımazsın?|Where do you break the rules?','Nerede hayale kapılırsın?|Where do you get carried away?','Nerede yıkıp yeniden kurarsın?|Where do you tear down and rebuild?',
 'Nereye doğru büyüyorsun?|Which way do you grow?','Neyi bırakman gerekiyor?|What do you need to drop?','Yaran nerede?|Where is your wound?','Nerede boyun eğmezsin?|Where do you refuse to bow?','Nerede kolay mutlu olursun?|Where does happiness come easily?','Hayatını değiştiren insan nereden gelir?|Where does the person who changes your life come from?','İnsanlar seni nasıl görür?|How do people see you?','Hangi işte yükselirsin?|Which work takes you up?'
];
export const roleReading=(p,en)=>roles[p].split('|')[+en];
