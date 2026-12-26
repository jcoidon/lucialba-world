// Los dibujos del lago: animales, matas para esconderlos, peces, la barca y lo del pícnic.
// Todo tiene el origen en el centro de la base. Los animales miden unos 70 x 75.
const LAGO_D=(()=>{
const ojos=(x,y,r=5,d=x)=>[-d,x].map(a=>C(a,y,r,'#2b1a26',0)+C(a-r*.3,y-r*.35,r*.38,'#fff',0)).join('');
const risa=(y,w=6)=>L(`M${-w} ${y}Q0 ${y+w} ${w} ${y}`,'#43203a',2.6),col=(x,y,c='#f58aa5')=>[-x,x].map(a=>E(a,y,5,3.4,c,0)).join('');
/* ---------- animales ---------- */
const rana=(c,m)=>P('M-34-6C-44-18-34-28-24-26M34-6C44-18 34-28 24-26',c)+P('M0 0C-34 0-38-22-30-36C-24-48 24-48 30-36C38-22 34 0 0 0Z',c)+E(0,-10,20,10,cla(c,.6),0)+C(-17,-48,12,c)+C(17,-48,12,c)+C(-17,-49,7.5,'#fff',2)+C(17,-49,7.5,'#fff',2)+C(-16,-48,4,'#2b1a26',0)+C(16,-48,4,'#2b1a26',0)+L('M-18-28Q0-16 18-28','#43203a',3)+(m||'')+E(-22,-1,10,4,c,3)+E(22,-1,10,4,c,3);
const conejo=(c,o,i)=>G('rotate(-9 -12 -46)',E(-13,-68,8,24*o,c)+E(-13,-66,3.6,16*o,i,0))+G('rotate(9 12 -46)',E(13,-68,8,24*o,c)+E(13,-66,3.6,16*o,i,0))+P('M0 0C-30 0-32-20-28-32C-24-54 24-54 28-32C32-20 30 0 0 0Z',c)+E(0,-14,15,11,cla(c,.6),0)+ojos(12,-32)+col(20,-22)+P('M-4-24H4L0-19Z','#f58aa5',2)+L('M0-19V-15','#43203a',2.4)+R(-3.5,-15,7,6,1.5,'#fff',2);
const ardilla=c=>P('M18-2C54-4 52-40 36-46C52-52 46-84 22-78C2-72 8-50 18-40C26-30 20-16 12-8Z',c)+L('M26-14C38-24 34-36 26-44C20-54 22-66 32-68',cla(c,.4),5)+P('M-22-44L-24-60L-10-52M6-52L18-60L16-44',c)+P('M-4 0C-30 0-30-18-24-30C-28-54 20-54 16-30C22-18 22 0-4 0Z',c)+E(-4,-12,12,11,cla(c,.65),0)+G('translate(-4 0)',ojos(9,-36,4.6)+C(0,-28,3,'#43203a',0)+risa(-25,4))+P('M-10-20C-12-10 4-10 2-20Z','#c98f4e',2.5)+P('M-13-19C-12-26 4-26 5-19Z','#8a5a35',2.5);
const pato=(c,pico)=>P('M-34-22C-46-30-42-14-34-8C-26 4 24 4 32-10C38-26 20-32 8-28C-6-24-22-20-34-22Z',c)+C(14,-44,19,c)+P('M30-46C46-48 48-38 32-36C28-38 28-44 30-46Z',pico,3)+C(18,-48,4,'#2b1a26',0)+C(17,-49.5,1.5,'#fff',0)+P('M-18-16C-10-22 8-20 8-12C2-2-14-4-18-16Z',osc(c,.12),3)+E(12,-37,4,2.6,'#f58aa5',0);
const mariposa=(a,b)=>P('M-2-34C-22-66-46-58-40-38C-38-26-20-26-4-30C-26-26-32-4-18-4C-8-4-4-18-2-26Z',a,4)+G('scale(-1 1)',P('M-2-34C-22-66-46-58-40-38C-38-26-20-26-4-30C-26-26-32-4-18-4C-8-4-4-18-2-26Z',a,4))+[-1,1].map(s=>C(27*s,-42,6,b,0)+C(17*s,-13,4,b,0)).join('')+L('M-2-42C-4-52-8-56-12-58M2-42C4-52 8-56 12-58','#43203a',2.6)+E(0,-26,4.5,17,'#5a4458',2.5);
const mariquita=(c,l)=>C(0,-38,13,'#3a2a3a',3)+L('M-6-49L-12-58M6-49L12-58','#3a2a3a',3)+P('M0-2C-30-2-32-40 0-40C32-40 30-2 0-2Z',c)+L('M0-40V-3','#3a2a3a',3)+l.map(([x,y])=>C(x,y,4.6,'#3a2a3a',0)+C(-x,y,4.6,'#3a2a3a',0)).join('')+ojos(5,-41,3.4)+C(-5,-41,1.4,'#fff',0)+C(5,-41,1.4,'#fff',0);
const pajaro=(c,b)=>P('M-24-14L-44-4L-40-18Z',c,4)+P('M0 0C-30 0-32-24-26-36C-20-58 20-58 26-36C32-24 30 0 0 0Z',c)+E(4,-14,17,13,b,0)+P('M-4-54L-2-66L6-55',c,4)+G('translate(4 0)',ojos(10,-36)+P('M-6-30H6L0-21Z','#f7a531',2.5))+P('M-24-26C-16-28-8-20-12-8C-22-8-26-16-24-26Z',osc(c,.15),3);
const erizo=P('M0 0C-44 0-46-26-36-40L-40-50L-28-50L-26-62L-14-56L-6-68L2-57L14-64L18-52L30-54L28-42L38-38C46-22 40 0 0 0Z','#8a6248')+P('M2 0C-24 0-28-18-22-30C-12-44 20-42 26-26C30-10 26 0 2 0Z','#f0cfa8',4)+G('translate(2 0)',ojos(10,-25,4.4)+C(0,-17,4,'#43203a',0)+risa(-13,5)+col(15,-15));
const tortuga=P('M26-14C40-34 54-26 50-14C48-4 34-2 24-4Z','#a9d47a')+C(42,-20,3.4,'#2b1a26',0)+P('M-28 0V-10H-14V0ZM10 0V-10H24V0Z','#a9d47a',4)+P('M-38-8C-38-50 32-52 32-8Z','#5f9e62')+L('M-20-9L-12-28H6L14-9M-12-28L-18-37M6-28L13-36',osc('#5f9e62',.3),3);
// Nombre, dibujo, dónde vive (t tierra, a agua, f flores, p pájaros), sonido, pista y el que se le parece
const ANI={
conejo:['Conejo',conejo('#fbf6f1',1,'#f9b6cb'),'t','conejo','Tiene las orejas largas y el pelo blanco.','liebre'],
liebre:['Liebre',conejo('#c39a72',1.12,'#efcfae'),'t','conejo','Tiene las orejas largas y el pelo marrón.','conejo'],
ardilla:['Ardilla',ardilla('#d9824a'),'t','ardilla','Guarda bellotas y tiene la cola muy esponjosa.','gris'],
gris:['Ardilla gris',ardilla('#a3a0ab'),'t','ardilla','Es gris y le encantan las bellotas.','ardilla'],
erizo:['Erizo',erizo,'t','ardilla','Pincha si lo tocas y se hace una bola.',null],
rana:['Rana',rana('#7cc45e'),'a','rana','Busca lo que croa: es verde y salta.','sapo'],
sapo:['Sapo',rana('#b08a5e',[[-14,-36],[12,-37],[0,-41],[-25,-18],[24,-17]].map(([x,y])=>C(x,y,2.6,osc('#b08a5e',.3),0)).join('')),'a','sapo','Croa como una rana, pero es marrón.','rana'],
patito:['Patito',pato('#ffd84d','#f7923a'),'a','pato','Es amarillo, nada y dice «cua, cua».','pollo'],
pollo:['Cría de cisne',pato('#bdbac4','#6b6470'),'a','pato','Es gris y de mayor será un cisne.','patito'],
tortuga:['Tortuga',tortuga,'a','plop','Va despacio y lleva la casa a cuestas.',null],
rosa:['Mariposa rosa',mariposa('#f58ab0','#fff3b8'),'f','aleteo','Vuela de flor en flor y es rosa.','azul'],
azul:['Mariposa azul',mariposa('#6fb1ec','#fff'),'f','aleteo','Vuela de flor en flor y es azul.','rosa'],
mariquita:['Mariquita roja',mariquita('#ea4b4b',[[12,-28],[15,-14]]),'f','aleteo','Es roja, pequeña y tiene lunares.','amarilla'],
amarilla:['Mariquita amarilla',mariquita('#f7c531',[[12,-28],[15,-14]]),'f','aleteo','Tiene lunares y es amarilla.','mariquita'],
pajarito:['Pajarito',pajaro('#5fb0e8','#fff3df'),'p','pajaro','Canta y hace su casa en los árboles.',null],
};
/* ---------- lo que tapa a los animales; la línea de la base es y=0 ---------- */
const V1='#7fb45f',V2='#5f9a55',hoja=(x,y,g,l,c)=>G(`translate(${x} ${y}) rotate(${g})`,P(`M-4 6C-9-${l*.5} -3-${l*.85} 0-${l}C4-${l*.8} 9-${l*.5} 4 6Z`,c,2.6));
const TAPA={
mata:P('M-46 14C-60 6-54-10-42-9C-42-24-22-25-17-15C-10-28 12-27 15-15C22-25 42-22 41-9C54-10 60 6 46 14Z',V2,3.4)+L('M-30-2q5-6 10 0M-4-8q5-6 10 0M18 0q5-6 10 0M-14 5q5-6 10 0',osc(V2,.28),2.4),
hierba:[[-34,-38,24],[-24,-20,32],[-12,-10,26],[0,4,34],[12,10,27],[24,22,33],[34,40,24]].map(([x,g,l],i)=>hoja(x,8,g,l,i%2?V1:'#9ac96c')).join(''),
juncos:[[-36,-24,42],[-25,-12,56],[-12,-8,27],[0,3,23],[12,8,27],[25,12,56],[36,24,42]].map(([x,g,l],i)=>hoja(x,8,g,l,i%2?V1:V2)).join('')+L('M-30 6L-37-60M31 6L38-56',V2,3.4)+G('rotate(-6 -37 -60)',R(-41,-76,8,24,4,'#a8683f',2.6))+G('rotate(6 38 -56)',R(34,-72,8,24,4,'#a8683f',2.6)),
flores:[[-34,-30,26],[-14,-10,30],[8,8,30],[30,26,26]].map(([x,g,l],i)=>hoja(x,10,g,l,i%2?V1:V2)).join('')+flor(-26,-6,1.25,'#fff')+flor(2,-2,1.35,'#f58aa5')+flor(28,-7,1.2,'#ffe27a','#f7923a'),
agua:E(0,2,44,7,'#8fd0e6',0)+L('M-44 1Q-20 9 0 8T44 1M-30 10Q-8 15 16 12','#fff',3,.85),
};
const LILA=P('M-42 0C-42-12 42-12 42 0C42 13 6 14 2 2C-4 14-42 12-42 0Z','#86bd62',3.4);
/* ---------- peces: miran a la derecha ---------- */
const COLP={rojo:['rojo','#ef5350'],azul:['azul','#4f9fe0'],amarillo:['amarillo','#ffd23f'],verde:['verde','#5fbf76'],morado:['morado','#a77bd8']};
const pez=(c,raro)=>P('M-26-28L-50-46C-46-34-46-22-50-10Z',c,4)+P('M-8-50C0-62 14-60 16-48Z',osc(c,.12),4)+P('M-32-28C-20-60 34-60 46-28C34 4-20 4-32-28Z',c)+F('M-22-20C-8-2 22-2 36-18C22-10-4-10-22-20Z',cla(c,.55),.8)+(raro?[[-6,-36],[8,-22],[-14,-26]].map(([x,y])=>estrella(x,y,8,'#fff8c8')).join('')+P('M22-55L20-70L28-62L34-74L38-62L46-68L42-51Z','#f7c531',3):L('M-10-44C-4-34-4-22-10-12M2-46C8-36 8-20 2-10',osc(c,.18),3))+C(28,-34,7,'#fff',2.5)+C(30,-34,3.8,'#2b1a26',0)+L('M36-20Q32-15 27-17','#43203a',2.6);
const BASURA={
bota:['Bota',P('M-22-66H8V-28C24-26 38-20 38-4V0H-22Z','#a5764c')+R(-26,-74,38,14,5,'#c79a6a',4)+R(-24,-6,64,9,3,'#5a4458',3)+L('M-2-44H8M-2-34H8','#f7e3c4',3.5)],
lata:['Lata',R(-22,-60,44,60,6,'#e2574c')+E(0,-60,22,7,'#dfe4ea',4)+R(-22,-42,44,20,0,'#fff',3)+E(0,-61,7,2.5,'#8b8398',0)],
botella:['Botella de plástico',P('M-9-66H9V-52C22-46 20-30 20-22V-4Q20 0 16 0H-16Q-20 0-20-4V-22C-20-30-22-46-9-52Z','#bfe6f2')+R(-11,-78,22,13,3,'#4f9fe0',4)+R(-20,-32,40,15,0,'#7cc8ee',3)+L('M-12-44C-15-40-15-38-15-36','#fff',4)],
};
/* ---------- la barca: `quien` es alguien ya dibujado, con la cintura en (0,-10) ---------- */
const barca=(c,quien='')=>P('M-46-14C-20-22 20-22 46-14L38-6H-38Z','#c98f62',3.5)+quien+P('M-54-20C-30-10 30-10 56-22C52 0 42 12 28 13H-26C-42 12-50 0-54-20Z',c,4)+L('M-50-11C-28-2 30-2 52-13',cla(c,.5),4)+L('M-42 13Q-20 20 0 17T44 12','#fff',3,.8);
const PIEDRA=P('M-32 4C-36-14-20-30-4-30C14-32 32-14 32 4C20 12-22 12-32 4Z','#aeb0b4')+F('M-20-8C-16-20-4-24 6-22C-2-16-8-12-10-2Z','#fff',.35)+L('M8-28C4-16 12-8 8 2','#7f8288',3)+L('M-40 8Q-18 17 2 14T40 7','#fff',3,.8);
const TRONCO=P('M-38-16H34C42-16 42 6 34 6H-38Z','#b07a4e')+E(-38,-5,8,11,'#e6b98a',3.5)+E(-38,-5,3.4,5,'#c98f62',2)+L('M-20-8H4M12-2H28M-14 1H-4',osc('#b07a4e',.3),3)+L('M-44 10Q-18 17 2 14T42 8','#fff',3,.8);
const FLOR=P('M-30 2C-30-8 30-8 30 2C30 12-30 12-30 2Z','#86bd62',3)+[[-14,-34],[14,34]].map(([a,b])=>G(`rotate(${b})`,P('M0 0C-10-8-8-24 0-30C8-24 10-8 0 0Z','#f9a8c4',3))+G(`rotate(${a})`,P('M0 0C-10-8-8-26 0-32C8-26 10-8 0 0Z','#fbc6d8',3))).join('')+P('M0 0C-8-8-7-24 0-30C7-24 8-8 0 0Z','#fde0ea',3)+C(0,-3,4,'#ffd84d',0);
const MAMA=G('scale(1.25)',pato('#fffdf6','#f7923a'));
/* ---------- pícnic ---------- */
const RICO={
bocadillo:['bocadillo','bocadillos',P('M-44-24C-46-6 46-6 44-24Z','#e3a860')+P('M-46-26L-32-20L-18-27L-4-20L10-27L26-20L46-27L42-34H-42Z','#8ccf6b',3)+R(-42,-38,84,8,3,'#ef6a5a',3)+P('M-46-38C-46-64 46-64 46-38Z','#efbd76')+L('M-22-48L-14-54M-2-50L6-56M18-48L26-53',osc('#efbd76',.25),4)],
zumo:['zumo','zumos',R(-22,-60,44,60,5,'#f7923a')+P('M-22-60L-14-72H30L22-60Z','#fbb878',4)+L('M8-68L14-88L26-90','#fff',5)+C(0,-28,14,'#fff',3)+C(0,-28,9,'#f7923a',2)],
manzana:['manzana','manzanas',COMIDA.manzana],platano:['plátano','plátanos',COMIDA.platano],
fresa:['fresa','fresas',PROD.fresa[1]],sandia:['trozo de sandía','trozos de sandía',PROD.sandia[1]],
galleta:['galleta','galletas',C(0,-30,30,'#dda15e')+[[-12,-40],[8,-46],[14,-26],[-6,-18],[-18,-24],[2,-32]].map(([x,y])=>C(x,y,4.5,'#6b4226',0)).join('')],
agua:['botella de agua','botellas de agua',BASURA.botella[1]],
};
/* ---------- lo que se recoge, y en qué cubo va ---------- */
const hojaS=c=>P('M0-2C-34-10-36-44-8-66C-2-70 2-70 6-66C34-44 32-10 0-2Z',c)+L('M0 4V-52M0-20L-14-32M0-20L14-32M0-36L-10-46M0-36L10-46',osc(c,.3),3);
const SUELO={
hoja1:['Hoja seca',hojaS('#e9973e'),'marron'],hoja2:['Hoja seca',hojaS('#d8693c'),'marron'],hoja3:['Hoja seca',hojaS('#e8c04a'),'marron'],
corazonM:['Corazón de manzana',P('M-20-58C-8-50 8-50 20-58C8-38 8-26 20-6C8 0-8 0-20-6C-8-26-8-38-20-58Z','#fff0c8')+P('M-22-60C-8-50 8-50 22-60C12-68-12-68-22-60Z','#e8505b',4)+L('M0-64V-74',MAD,4)+E(-2,-32,2.5,4,'#6b4226',0),'marron'],
piel:['Piel de plátano',P('M-4-60C-10-36-30-22-44-14C-30-2-10-10 0-26C8-8 28 0 44-10C30-20 10-36 6-60Z','#ffd84d')+R(-6,-72,12,14,3,'#8a6a3a',3),'marron'],
lata:[...BASURA.lata,'amarillo'],botella:[...BASURA.botella,'amarillo'],brik:['Brik de zumo',RICO.zumo[2],'amarillo'],
papel:['Papel arrugado',P('M-30-8L-36-30L-20-52L4-56L30-44L34-18L18-2L-10 0Z','#fff')+L('M-20-40L-4-30L-14-12M-4-30L16-42M-4-30L18-16','#bfc4d0',3),'azul'],caja:['Caja de cartón',R(-34,-44,68,44,3,'#cf9d68')+P('M-34-44L-20-60H20L34-44Z','#e2b684',4)+L('M0-60V-26','#a97f4b',4),'azul'],periodico:['Periódico',R(-30,-58,60,58,4,'#f6f3ec')+R(-22,-50,44,10,2,'#6b6470',0)+L('M-22-32H-2M-22-24H-2M-22-16H-2M-22-8H22','#a9a4b0',3)+R(4,-34,18,18,2,'#a9cfe6',0),'azul'],
tarro:['Tarro de cristal',P('M-22-52C-28-48-28-4-22 0H22C28-4 28-48 22-52Z','#d8f3ea')+R(-24,-64,48,13,4,'#c9ccd6',4)+L('M-14-40V-14','#fff',5),'verde'],vidrio:['Botella de cristal',P('M-7-80H7V-54C20-46 18-34 18-26V-4Q18 0 14 0H-14Q-18 0-18-4V-26C-18-34-20-46-7-54Z','#4f9e68')+R(-18,-32,36,18,0,'#fff3d0',3),'verde'],
servilleta:['Servilleta manchada',P('M-34-6L-26-48L30-52L36-10Z','#fff')+E(4,-28,12,8,'#e8734a',0)+E(-12,-18,6,4,'#e8734a',0),'marron'],globo:['Globo roto',P('M-6-20C-34-30-32-56-14-60L-8-48L2-64L10-48L26-54C32-34 20-24 6-20Z','#ea5a8a')+L('M0-18C10-10-8-6 2 2','#8a8494',3),'gris'],juguete:['Juguete roto',G('scale(.8)',R(-30,-34,40,24,6,'#f7c531')+C(-18,-8,9,'#43405a')+L('M10-34L16-24L10-18L16-10','#43203a',4)+C(34,-8,9,'#43405a')),'gris'],
};
const cubo=(c,d)=>P('M-34-62H34L28 0H-28Z',c)+R(-40,-74,80,14,6,osc(c,.15))+(d||'');
const reci=L('M-10-22L0-40L10-22M-14-14H14','#fff',5);
const CUBO={marron:['Orgánica','#a5764c',cubo('#a5764c',G('translate(0 -14) scale(.5)',hojaS('#9ac96c')))],amarillo:['Envases','#f2c02e',cubo('#f7cb3a',G('translate(0 -10) scale(.62)',BASURA.lata[1]))],azul:['Papel y cartón','#3f88c9',cubo('#4f9fe0',G('translate(0 -12) scale(.62)',R(-22,-54,44,54,3,'#fff')+L('M-12-40H12M-12-28H12M-12-16H4','#a9a4b0',4)))],verde:['Vidrio','#3f9457',cubo('#5fb06f',G('translate(0 -8) scale(.6)',P('M-7-80H7V-54C20-46 18-34 18-26V0H-18V-26C-18-34-20-46-7-54Z','#d8f3ea')))],gris:['Resto','#7f7c88',cubo('#9b98a4',reci)],
hojas:['Hojas','#a5764c',P('M-40-50H40L30 0H-30Z','#d9a05f')+L('M-36-34H36M-33-18H33M-18-50L-14 0M0-50V0M18-50L14 0','#a56a43',3.5)+G('translate(-12 -40) scale(.45)',hojaS('#e9973e'))+G('translate(14 -40) scale(.45)',hojaS('#d8693c'))],
papelera:['Papelera','#5f9a7a',cubo('#7dbb98',reci)]};
const BALDE=P('M-28-52H28L20 0H-20Z','#c3cad6')+E(0,-52,28,8,'#7cc8ee',4)+L('M-28-50C-20-20 20-20 28-50','#8b93a4',4),OLAS=P('M-44-34Q-33-46-22-34T0-34T22-34T44-34V0H-44Z','#7cc8ee')+L('M-34-16Q-26-24-18-16T-2-16M10-10Q18-18 26-10','#fff',4);
return{ANI,TAPA,LILA,COLP,pez,BASURA,barca,PIEDRA,TRONCO,FLOR,MAMA,patito:ANI.patito[1],RICO,SUELO,CUBO,BALDE,OLAS};
})();
