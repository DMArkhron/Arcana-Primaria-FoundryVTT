export const attributes = {for:'Força',des:'Destreza',con:'Constituição',int:'Inteligência',sab:'Sabedoria',car:'Carisma'};
export const ancestry = ['Humano','Elfo','Meio-elfo','Anão','Pequenino','Gnomo','Orc','Goblin'];
export const bonus = n => n <= 3 ? -3 : n <= 5 ? -2 : n <= 8 ? -1 : n <= 12 ? 0 : n <= 15 ? 1 : n <= 17 ? 2 : 3;
export const levelBonus = n => Math.ceil(Math.max(0,n)/2);
export const saveIndex = n => n<=2?0:n<=4?1:n<=6?2:n<=8?3:n<=10?4:n<=13?5:n<=20?6:7;
const warrior=[[12,13,16],[11,12,15],[10,11,14],[9,10,12],[8,9,10],[6,7,9],[5,6,7],[4,4,6]];
const monk=[[13,12,15],[12,11,14],[11,10,13],[10,8,12],[9,6,10],[8,5,8],[7,5,6],[4,4,5]];
const cx=(group,die,post,primary,saves)=>({group,die,post,primary,saves});
export const classes={
 'Legionário':cx('Guerreiro',8,2,'for',warrior),'Arqueiro':cx('Guerreiro',8,1,'des',warrior),'Bárbaro':cx('Guerreiro',8,2,'for',warrior),'Gladiador':cx('Guerreiro',8,1,'for',warrior),'Lanceiro':cx('Guerreiro',8,1,'for',warrior),
 'Clérigo':cx('Divino',6,1,'sab',[[12,14,13],[11,13,12],[10,12,11],[9,11,10],[8,9,9],[7,7,7],[6,6,6],[5,5,4]]),
 'Paladino':cx('Divino',8,2,'for',[[13,13,14],[12,12,13],[11,11,12],[8,8,11],[7,7,10],[6,6,8],[5,5,7],[4,4,5]]),
 'Druida':cx('Divino',6,1,'sab',[[12,14,13],[11,13,12],[10,12,11],[9,11,10],[7,9,9],[5,7,8],[5,6,7],[4,5,5]]), 'Monge':cx('Divino',6,1,'int',monk),
 'Ladrão':cx('Ladino',4,1,'des',[[14,12,17],[13,11,16],[12,10,15],[11,9,14],[9,7,12],[7,6,10],[6,5,8],[5,4,7]]),
 'Assassino':cx('Ladino',4,1,'des',[[12,12,17],[11,11,16],[10,10,15],[9,9,14],[8,7,12],[6,6,10],[5,5,8],[4,4,7]]),
 'Bardo':cx('Ladino',4,1,'car',[[17,14,13],[16,13,12],[15,12,11],[14,11,10],[12,9,8],[10,7,6],[8,5,5],[6,4,4]]), 'Desbravador':cx('Ladino',6,2,'des',monk),
 'Espião':cx('Ladino',4,1,'des',[[14,12,14],[13,11,13],[12,10,12],[11,9,11],[9,7,9],[7,6,7],[6,5,6],[5,4,5]]),
 'Mago':cx('Arcano',4,1,'int',[[15,17,12],[14,16,11],[13,15,10],[13,14,9],[12,12,7],[12,10,5],[11,8,4],[10,6,4]]),
 'Ilusionista':cx('Arcano',4,1,'int',[[15,14,13],[14,13,12],[13,12,11],[13,11,10],[12,10,9],[12,9,8],[11,8,7],[10,7,6]]),
 'Necromante':cx('Arcano',4,1,'int',[[13,17,13],[12,16,12],[11,15,11],[10,14,10],[8,12,9],[6,10,8],[4,8,7],[4,6,6]]),
 'Psiônico':cx('Arcano',4,1,'int',[[15,14,13],[14,13,12],[13,12,11],[13,11,10],[12,10,9],[12,8,8],[11,6,7],[10,5,6]])
};
export const capacity=n=>n<=3?160:n<=5?330:n<=8?650:n<=12?1500:n<=15?2000:n<=17?2300:2500;
export function protections(name,level){return level===0?[17,17,17]:classes[name]?.saves[saveIndex(level)]??[17,17,17]}
