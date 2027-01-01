// What each point tells, shown as a caption under the heading. Statements, never questions.
const roles=[
 'Özün|Your core','İç dünyan|Your inner world','Düşünme ve konuşma biçimin|How you think and talk','Sevme biçimin|How you love','Harekete geçişin ve öfken|How you act and get angry','Şansının açıldığı yer|Where your luck opens','Zor yoldan öğrendiğin|What you learn the hard way','Kural tanımadığın yer|Where you break the rules','Hayale kapıldığın yer|Where you get carried away','Yıkıp yeniden kurduğun yer|Where you tear down and rebuild',
 'Büyüdüğün yön|The way you grow','Bırakman gereken|What you need to drop','Yaran|Your wound','Boyun eğmediğin yer|Where you refuse to bow','Kolay mutlu olduğun yer|Where happiness comes easily','Hayatını değiştiren karşılaşmalar|Meetings that change your life','İnsanların gözündeki hâlin|How people see you','Yükseldiğin iş|The work that takes you up'
];
export const roleReading=(p,en)=>roles[p].split('|')[+en];
