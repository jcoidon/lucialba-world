// Los objetos que se mueven, las cajas que se abren y las sorpresas: solo datos y dibujos. El manejo está en objetos.js.
//   OBJ                 {clase: [nombre, dibujo, tipo]}; tipo: 'c' se come o se bebe, '' se lleva en la mano
//   SCENE_ITEMS         {escena: [[clase, x, y], ...]}. En los sitios de la ciudad, píxeles de la imagen (1232 x 644);
//                       en la casa, [clase, mueble, dx, dy] o [clase, x, y] si está en el suelo
//   openableContainers  {escena: {id: {tipo, n, c, x, y, dentro: [clases]}}}
//   APOYOS              {escena: {sup: [[x1, x2, y]], suelo: [[x1, x2, y]]}}: mesas y estantes donde se posan, y dónde empieza el suelo
//   surpriseCatalog     [[nombre, [clases]], ...]; lo que hay en las cajas sorpresa
//   dropTimer           cada cuánto salen
// La escena es el nombre de su imagen, sin .jpg; para dar objetos a un sitio nuevo basta con ponerlo en SCENE_ITEMS y en APOYOS.
/* ---------- dibujos: origen en el centro de la base, unos 80 x 80 ---------- */
const OBJ=(()=>{
const D=PANADERIA.ut.DULCE,F_=FARMACIA.COSA,Q=COLE_MOTOR.COSA,W='#fffdf8',N='#43203a',de=(o,t='')=>[o[0],o[1],t];
const baja=(g,k=1,y=-34)=>G(`translate(0 ${y}) scale(${k})`,g); // dibujos que tienen el origen en el centro
const taza=(c,g='')=>L('M22-34C44-38 44-10 20-12',tinta(c),13)+L('M22-34C44-38 44-10 20-12',c,5)+P('M-28-44H26C26-14 20 0 10 0H-12C-22 0-28-14-28-44Z',c)+E(-1,-44,27,7,'#8a5a3a',4)+g;
const vaso=(c,top='')=>P('M-22-62H22L16 0H-16Z',c)+L('M-14-50L-11-14','#fff',5,.6)+top+R(-26,-70,52,12,6,W,4);
const paja=(c='#e5396f')=>L('M6-66L18-102',tinta(c),9)+L('M6-66L18-102',c,4);
const nata=c=>C(-11,-70,12,W,4)+C(11,-70,12,W,4)+C(0,-81,12,W,4)+(c?C(0,-95,7,c,3):'');
const batido=(c,g)=>P('M-24-64H24L17 0H-17Z',c)+L('M-15-52L-11-14','#fff',5,.55)+paja('#45b0b8')+(g||nata('#e8505b'));
const botella=c=>R(-10,-88,20,14,4,osc(c,.2),4)+P('M-9-74H9C10-66 20-64 20-52V-6Q20 0 14 0H-14Q-20 0-20-6V-52C-20-64-10-66-9-74Z',c)+R(-20,-40,40,16,0,cla(c,.65),3)+L('M-12-56V-46','#fff',5,.7);
const mochila=(c,d=T(0,-22,1.4,'#ffe27a',1.4))=>L('M-14-76C-14-94 14-94 14-76',tinta(c),12)+L('M-14-76C-14-94 14-94 14-76',osc(c,.1),6)+R(-44,-40,14,32,6,osc(c,.12),4)+R(30,-40,14,32,6,osc(c,.12),4)+P('M-34-8V-52C-34-90 34-90 34-52V-8Q34 0 26 0H-26Q-34 0-34-8Z',c)+L('M-24-56H24',osc(c,.35),4)+R(-24,-42,48,36,8,cla(c,.3),4)+d;
const libro=(c,g=P(corazon(4,-40,1),W,0))=>R(-28,-72,60,72,5,c)+R(-28,-8,60,8,3,W,3)+L('M-18-70V-10',osc(c,.3),4)+g;
const libreta=c=>R(-26,-66,56,66,5,c)+R(-10,-52,30,16,3,W,3)+[-56,-42,-28,-14].map(y=>L(`M-34 ${y}H-20`,'#8b93a5',5)).join('');
const estuche=(c,g=T(0,-16,1.2,'#fff',0))=>P('M-44-6V-28Q-44-38-32-38H32Q44-38 44-28V-6Q44 0 38 0H-38Q-44 0-44-6Z',c)+L('M-36-30H36','#fff',4)+C(30,-30,5,'#f7c531',3)+g;
const gafas=(c,k='#cfeaf7')=>L('M-8-22Q0-30 8-22',tinta(c),9)+C(-24,-20,18,k,8,c)+C(24,-20,18,k,8,c)+L('M-32-26L-24-32M16-26L24-32','#fff',4);
const lapiz=c=>G('rotate(38 0 -36)',P('M-8-70H8V-12L0 4L-8-12Z',c)+F('M-6-12H6L0 0Z','#f6dcb8')+R(-9,-80,18,12,4,'#f7a8b8',4));
const regla=G('rotate(-16 0 -20)',R(-46,-30,92,20,3,'#ffe27a')+L('M-36-29V-20M-24-29V-17M-12-29V-20M0-29V-17M12-29V-20M24-29V-17M36-29V-20',N,2.5));
const tizas=R(-30,-24,60,24,4,'#8fd6cf')+[['#fff',-20],['#f7a8c0',-7],['#ffe27a',6],['#9cc9f0',19]].map(([c,x])=>R(x-5,-44,10,26,3,c,3)).join('')+R(-30,-24,60,24,4,'#8fd6cf');
const plato=c=>E(0,-9,44,9,c)+E(0,-12,30,5,cla(c,.5),0);
const bandeja=c=>P('M-52-14H52L46 0H-46Z',c)+E(0,-14,52,7,cla(c,.25),4);
const tetera=(c,g='')=>L('M28-36C52-44 50-8 26-12',tinta(c),12)+L('M28-36C52-44 50-8 26-12',c,5)+P('M-28-26L-54-46L-46-52L-24-40Z',c,4)+P('M-32-24C-32-60 32-60 32-24C32-6 20 0 0 0C-20 0-32-6-32-24Z',c)+E(0,-50,18,5,osc(c,.15),4)+C(0,-60,7,cla(c,.2),4)+(g||flor(0,-24,1.4,'#fff'));
const jarra=(c,g='#ffd34d')=>L('M22-60C46-60 44-18 20-20',tinta(c),12)+L('M22-60C46-60 44-18 20-20',c,5)+P('M-26-74L-36-80L-22-82H24L20 0H-20Z','#eaf6fb')+F('M-22-50H21L18-4H-18Z',g)+L('M-14-64V-14','#fff',5,.7);
const cajita=c=>P('M-38-44H38L34 0H-34Z',c)+R(-42,-58,84,18,5,cla(c,.25))+L('M0-58V0',W,8)+P('M0-58C-26-84-34-58 0-58C34-58 26-84 0-58Z',W,4);
const bolsa=c=>L('M-12-60C-12-82 12-82 12-60',tinta(c),5)+P('M-28-60H28L30 0H-30Z',c)+P(corazon(0,-26,1.2),'#e5396f',3);
const galleta=(c='#d9a05f',p='#6b4632')=>C(0,-30,30,c)+[[-12,-40],[10,-42],[14,-22],[-8,-20],[0,-32]].map(([x,y])=>C(x,y,4.5,p,0)).join('');
const muffin=(c,p)=>P('M-26-32H26L19 0H-19Z','#f3d9b8')+L('M-12-30L-9-3M0-30V-3M12-30L9-3',osc('#f3d9b8',.25),3)+P('M-34-32C-44-56-18-68 0-66C18-68 44-56 34-32C20-26-20-26-34-32Z',c)+manch(p,[-14,-48,4],[4,-56,4],[16,-44,4],[-2,-40,4]);
const macar=c=>P('M-36-34C-36-64 36-64 36-34Z',c)+P('M-36-20C-36 4 36 4 36-20Z',c)+R(-34,-37,68,18,8,'#fff6e6',4);
const tarta=(c,d)=>P('M-40-46L30-58L42-44V-4L-40 0Z',c)+P('M-40-46L30-58L42-44Z',cla(c,.4),4)+L('M-40-24L42-26','#fff',7)+C(10,-62,9,d,3.5);
const bocata=P('M-46-24C-48-50 48-50 46-24Z','#e9a95c')+P('M-48-22Q-36-12-24-22T0-22T24-22T48-22L44-14H-44Z','#7cc95e',3)+R(-44,-20,88,8,3,'#ffd84d',3)+P('M-46-14H46C46 2-46 2-46-14Z','#e9a95c');
const cono=PARQUE_D.cono,cuerda=(a,b)=>`<path d="M-26-22C-46-70-6-84 0-48C6-84 46-70 26-22" fill="none" stroke="${tinta(a)}" stroke-width="10"/><path d="M-26-22C-46-70-6-84 0-48C6-84 46-70 26-22" fill="none" stroke="${a}" stroke-width="5"/>`+R(-32,-28,12,28,5,b,4)+R(20,-28,12,28,5,b,4);
const toalla=c=>[0,1,2].map(i=>R(-38,-18-i*17,76,18,8,i%2?W:c,4)).join('')+L('M-24-9H20M-24-43H20',cla(c,.6),3);
const estera=c=>R(-46,-34,92,34,16,c)+C(-31,-17,16,cla(c,.3),4)+L('M-31-17C-31-25-22-22-24-15C-26-8-38-10-38-18',osc(c,.35),3.5)+L('M8-34V0M28-34V0',osc(c,.3),5);
const patin=c=>baja(PARQUE_D.tabla(c),.9,-15),casco=(c,g='')=>P('M-42-14C-46-64 46-64 42-14C30-8-30-8-42-14Z',c)+L('M-18-46Q-22-34-20-22M0-51V-24M18-46Q22-34 20-22',osc(c,.3),5)+L('M-34-14Q-30 0-6 0','#5a5464',4)+g;
const patinete=(c)=>L('M26-8L38-84',tinta(c),11)+L('M26-8L38-84',c,6)+L('M22-86L54-80',tinta('#5a5464'),11)+L('M22-86L54-80','#7a7488',6)+R(-44,-18,74,9,4,c,4)+C(-36,-8,9,'#fff',5,'#43405a')+C(28,-8,9,'#fff',5,'#43405a');
const cubo=(c,g=T(0,-22,1.4,'#fff',0))=>`<path d="M-28-46C-26-84 26-84 28-46" fill="none" stroke="${tinta(c)}" stroke-width="6"/>`+P('M-30-46H30L22 0H-22Z',c)+E(0,-46,30,8,cla(c,.35),4)+g;
const pala=(c,d)=>G('rotate(26 0 -36)',R(-5,-60,10,42,4,d,4)+R(-14,-72,28,12,6,d,4)+P('M-16-22H16V-6C16 8-16 8-16-6Z',c,4));
const cana=c=>L('M-34 0L34-92',tinta(c),9)+L('M-34 0L34-92',c,4)+C(-18,-20,8,'#c7ccd8',4)+L('M34-92V-44','#8b93a5',2)+C(34,-40,6,'#e8505b',3);
const cometa=c=>P('M0-96L30-60L0-16L-30-60Z',c)+L('M0-94V-18M-28-60H28',W,4)+L('M0-16C-14-8 12-4-4 2',N,3)+P('M-12-10L0-4L-10 2Z','#ffe27a',3);
const globo=c=>L('M0-36C-10-22 8-14 0 0',N,3)+P('M0-36C-52-64-30-108 0-88C30-108 52-64 0-36Z',c)+L('M-22-78C-22-86-16-90-10-88','#fff',5,.7);
const varita=c=>L('M-20 0L8-50',tinta('#c9b2ee'),11)+L('M-20 0L8-50','#c9b2ee',5)+T(16,-66,2.8,c,1.3);
const corona=c=>P('M-38 0L-44-46L-20-24L0-58L20-24L44-46L38 0Z',c)+C(0,-14,6,'#e5396f',3)+C(-22,-12,5,'#5cb0ea',3)+C(22,-12,5,'#4fae62',3);
const planta=c=>P('M-22-32H22L16 0H-16Z','#d98a62')+P('M0-32C-34-34-36-62-28-70C-10-66 0-52 0-32C0-52 10-66 28-70C36-62 34-34 0-32Z','#6dbb74',4)+flor(0,-70,1.7,c);
const cascos=c=>`<path d="M-32-22C-36-88 36-88 32-22" fill="none" stroke="${tinta(c)}" stroke-width="13"/><path d="M-32-22C-36-88 36-88 32-22" fill="none" stroke="${c}" stroke-width="6"/>`+R(-44,-36,20,34,9,c)+R(24,-36,20,34,9,c);
const cojin=c=>P('M-42-6C-36-20-36-44-42-60C-20-54 20-54 42-60C36-44 36-20 42-6C20-12-20-12-42-6Z',c)+flor(0,-33,1.9,'#fff');
const linterna=G('rotate(-24 0 -20)',P('M14-36L36-44V4L14-4Z','#ffe27a')+R(-40,-32,56,24,7,'#e8505b')+R(-18,-38,14,8,3,W,3));
const flotador=c=>`<ellipse cy="-24" rx="32" ry="17" fill="none" stroke="${tinta(c)}" stroke-width="25"/><ellipse cy="-24" rx="32" ry="17" fill="none" stroke="${c}" stroke-width="16"/>`+L('M-34-34L-40-42M34-34L40-42M-26-10L-32-2M26-10L32-2','#fff',7);
const cesto=P('M-40-34H40L34 0H-34Z','#d9a05f')+L('M-36-18H36M-20-34L-17 0M0-34V0M20-34L17 0',osc('#d9a05f',.3),3)+L('M-32-36C-30-84 30-84 32-36',tinta('#d9a05f'),10)+L('M-32-36C-30-84 30-84 32-36','#d9a05f',5)+P('M-40-36L-10-34L-24-20Z','#f58ab0',3);
const unicornio=JUGUETES.unicornio;
return{
// comer y beber
galleta:['Galleta',galleta(),'c'],galletaE:['Galleta de estrella',baja(T(0,0,3.6,'#f0c070',1.4)),'c'],galletaR:['Galleta rosa',galleta('#f9b6cb','#e5396f'),'c'],
croissant:de(D.croissant,'c'),donutR:de(D.donutR,'c'),donutC:de(D.donutC,'c'),cupcake:de(D.cupcake,'c'),caracola:de(D.caracola,'c'),petisu:de(D.petisu,'c'),tartaleta:de(D.tartaleta,'c'),
muffin:['Magdalena de choco',muffin('#a86a3a','#4a2a1a'),'c'],muffinA:['Magdalena de arándanos',muffin('#f0c070','#4f5fae'),'c'],
macaron:['Macaron rosa',macar('#f58ab0'),'c'],macaronV:['Macaron verde',macar('#a5d88a'),'c'],macaronL:['Macaron lila',macar('#c0a4ec'),'c'],
tarta:['Trozo de tarta',tarta('#f9b6cb','#e8505b'),'c'],tartaC:['Tarta de chocolate',tarta('#7a4630','#e8505b'),'c'],pan:de(Q.pan,'c'),bocata:['Bocadillo',bocata,'c'],
batidoF:['Batido de fresa',batido('#f9b6cb'),'c'],batidoM:['Batido de mango',batido('#ffc64d'),'c'],batidoK:['Batido de kiwi',batido('#a5d88a'),'c'],
te:['Taza de té',taza('#8fd6cf'),'c'],cafe:['Taza rosa',taza('#f7a8c0'),'c'],llevar:['Vaso para llevar',vaso('#e9c39a',R(-19,-46,38,22,3,'#8fd6cf',3)),'c'],
zumo:de(Q.zumo,'c'),manzana:de(Q.manzana,'c'),platano:de(Q.platano,'c'),naranja:de(Q.naranja,'c'),pera:de(Q.pera,'c'),fresa:de(Q.fresa,'c'),uvas:de(Q.uvas,'c'),sandia:de(Q.sandia,'c'),yogur:de(Q.yogur,'c'),leche:de(Q.leche,'c'),queso:de(Q.queso,'c'),helado:['Helado',PLATOS.helado,'c'],
aguaA:['Botella azul',botella('#7cc3ee'),'c'],aguaV:['Botella verde',botella('#8ad08a'),'c'],aguaR:['Botella rosa',botella('#f58ab0'),'c'],
// cafetería y panadería
plato:['Plato rosa',plato('#f7a8c0')],platoA:['Plato azul',plato('#9cc9f0')],jarra:['Jarra de limonada',jarra('#8fd6cf')],jarraL:['Jarra de leche',jarra('#f7a8c0','#fffdf8')],tetera:['Tetera',tetera('#8fd6cf')],cajaR:['Caja rosa',cajita('#f58ab0')],bolsa:['Bolsa de papel',bolsa('#e8c99a')],bandeja:['Bandeja',bandeja('#d9a066')],bandejaR:['Bandeja roja',bandeja('#e8737c')],florero:['Maceta',planta('#f58ab0')],florA:['Maceta amarilla',planta('#ffd23f')],
// colegio
mochilaR:['Mochila roja',mochila('#e8505b')],mochilaA:['Mochila azul',mochila('#5cb0ea')],mochilaL:['Mochila lila',mochila('#b48ae6',P(corazon(0,-24,1),'#fff',0))],
libreta:['Libreta rosa',libreta('#f58ab0')],libretaV:['Libreta verde',libreta('#6dbb74')],estuche:['Estuche',estuche('#8f7be0')],estucheA:['Estuche amarillo',estuche('#f7c531',P(corazon(0,-14,.9),'#e5396f',0))],gafas:['Gafas',gafas('#e5396f')],gafasS:['Gafas de sol',gafas('#43405a','#6a6a8a')],lapiz:['Lápiz',lapiz('#ffc93c')],lapizA:['Lápiz azul',lapiz('#5cb0ea')],regla:['Regla',regla],tizas:['Tizas',tizas],libro:['Libro rojo',libro('#e8505b')],libroA:['Libro azul',libro('#4f8fd6',T(4,-40,1.6,'#ffe27a',0))],globoT:['Bola del mundo',C(0,-46,28,'#7cc6f0')+F('M-20-62C-10-74 6-66 0-54C-8-46-10-44-14-34C-26-42-26-54-20-62ZM10-44C20-48 26-40 20-30C14-20 8-24 6-30Z','#6dbb6a')+L('M0-18V-6','#a5701c',7)+E(0,-4,20,5,'#e6b27a')],
osito:['Osito',oso('#d9a066')],conejito:['Conejito',conejo('#c9b2ee')],dinito:['Dinosaurio azul',G('scale(.86)',dino('#7cb8e8'))],futbol:de(Q.futbol),basket:de(Q.baloncesto),playa:de(Q.playa),robot:de(Q.robot),
// farmacia
...Object.fromEntries(['tirita','termometro','venda','gasas','panuelos','jrojo','jverde','jazul','crosa','cverde','vnaranja','toallitas','chupete','biberon','sonajero','gel'].map(k=>[k,de(F_[k])])),
// gimnasio
mancu:['Mancuerna rosa',GIMNASIO.manc('#f0649a',.84)],mancuA:['Mancuerna azul',GIMNASIO.manc('#3f9fe0',.84)],rusa:['Pesa lila',GIMNASIO.rusa('#b48ae6',.86)],rusaA:['Pesa amarilla',GIMNASIO.rusa('#f7c531',.86)],toalla:['Toallas',toalla('#8fd6cf')],toallaR:['Toallas rosas',toalla('#f7a8c0')],estera:['Esterilla',estera('#b48ae6')],esteraV:['Esterilla verde',estera('#7cc9a8')],comba:['Comba',cuerda('#f58ab0','#ffd84d')],cono:['Cono',cono],
// parque y piscina
pala:['Pala',pala('#e8505b','#f7c531')],cubo:['Cubo',cubo('#5cb0ea')],cuboR:['Cubo rosa',cubo('#f58ab0')],concha:['Concha',baja(PARQUE_D.TESOROS.rosa[2],1.1,-30)],conchaA:['Concha azul',baja(PARQUE_D.TESOROS.azul[2],1.1,-30)],estrellaMar:['Estrella de mar',baja(PARQUE_D.TESOROS.naranja[2],1.1,-32)],castillo:['Molde de castillo',baja(PARQUE_D.TESOROS.castillo[2],1.1,-30)],patin:['Monopatín',patin('#f58ab0')],patinA:['Monopatín azul',patin('#5cb0ea')],patinete:['Patinete',patinete('#4fb0a8')],casco:['Casco',casco('#5fc3b5')],cascoR:['Casco rosa',casco('#f58ab0')],cana:['Caña de pescar',cana('#a56a43')],cesto:['Cesta de pícnic',cesto],cometa:['Cometa',cometa('#e8505b')],patito:['Patito',JUGUETES.pato],flotador:['Flotador',flotador('#f58ab0')],
// casa
cascos:['Cascos de música',cascos('#8f7be0')],cojin:['Cojín',cojin('#f7a8c0')],cojinV:['Cojín verde',cojin('#8fd6cf')],linterna:['Linterna',linterna],camara:de(Q.camara),tableta:de(Q.tableta),cajita:['Cajita azul',cajita('#7cc0cc')],xilo:de(Q.xilofono),tambor:de(Q.tambor),maracas:de(Q.maracas),flauta:de(Q.flauta),regadera:['Regadera',L('M22-40C54-60 46-2 20-8',tinta('#6dbb74'),11)+L('M22-40C54-60 46-2 20-8','#6dbb74',5)+P('M-22-22L-50-52L-42-60L-20-40Z','#6dbb74',4)+P('M-24-48H24V0H-24Z','#6dbb74')+E(0,-48,24,6,osc('#6dbb74',.2),4)+flor(0,-20,1.3,'#ffe27a')],sobre:de(Q.sobre),
// solo salen en las sorpresas: llevan brillitos
xGalleta:['Galleta arcoíris',galleta(ARCO,'#fff'),'cx'],xBatido:['Batido de unicornio',batido(ARCO,nata()+P('M-6-90L2-122L10-90Z','#ffe27a',3.5)+P('M-20-84L-16-100L-8-88ZM24-84L20-100L12-88Z',W,3)),'cx'],xDonut:['Dónut galaxia',G('translate(0 -28)',E(0,0,42,28,'#4a3f8f')+manch('#ffe27a',[-26,-6,3],[20,-12,3],[28,6,2.5],[-14,14,3])+manch('#f58ab0',[-8,-18,4],[10,16,3],[-32,6,2.5])+E(0,-2,12,7,'#fff6e6',4)),'cx'],xCupcake:['Cupcake de la suerte',P('M-28-34H28L20 0H-20Z','#ffe27a')+P('M-34-34C-40-50-24-54-20-54C-18-74 18-74 20-54C24-54 40-50 34-34Z',ARCO)+T(0,-78,1.6,'#f7c531',1.4),'cx'],xHelado:['Helado de nubes',P('M-18-42H18L0 0Z','#e9b06a')+C(-13,-52,16,'#cfe6f9')+C(13,-52,16,'#f9d3e6')+C(0,-72,17,W)+T(0,-94,1.3,'#ffe27a',1.4),'cx'],xMacaron:['Macaron dorado',macar('#f7c531'),'cx'],xTarta:['Tarta de cumpleaños',tarta(ARCO,'#ffe27a'),'cx'],
xMochila:['Mochila de estrellas',mochila('#4a4fa8',T(0,-22,1.6,'#ffe27a',1.2)+T(-20,-60,.8,'#ffe27a',0)+T(18,-64,.8,'#ffe27a',0)),'x'],xEstuche:['Estuche arcoíris',estuche(ARCO),'x'],xLapiz:['Lápiz mágico',lapiz(ARCO),'x'],xLibro:['Libro de magia',libro('#6b4fb0',T(4,-40,2.2,'#ffe27a',1.2)),'x'],xGafas:['Gafas de fiesta',gafas('#f7c531','#ffb3cf'),'x'],
xCasco:['Casco brillante',casco('#f7c531',T(0,-36,1.6,'#fff',1.2)),'x'],xPatin:['Monopatín arcoíris',patin(ARCO),'x'],xPatinete:['Patinete de princesa',patinete('#f58ab0')+P(corazon(38,-98,1),'#e5396f',3),'x'],xPelota:['Pelota arcoíris',C(0,-34,34,ARCO)+T(0,-36,2,W,1),'x'],xCometa:['Cometa arcoíris',cometa(ARCO),'x'],xGlobo:['Globo corazón',globo('#e5396f'),'x'],xCubo:['Cubo de sirena',cubo('#4fc3c0',G('translate(0 -22) scale(.5)',PARQUE_D.TESOROS.rosa[2])),'x'],xPala:['Pala dorada',pala('#f7c531','#f58ab0'),'x'],xConcha:['Concha con perla',baja(PARQUE_D.TESOROS.rosa[2].replaceAll('#f79bb5','#c9b2ee'),1.2,-32)+C(0,-22,8,W,3),'x'],
xPeluche:['Peluche secreto',G('scale(.95)',conejo('#8fd6f5'))+T(0,-24,1.3,'#ffe27a',1),'x'],xOso:['Oso de nube',oso('#f3e8ff')+P(corazon(0,-22,.9),'#f58ab0',0),'x'],xDino:['Dinosaurio rosa',G('scale(.86)',dino('#f58ab0')),'x'],xUnicornio:['Unicornio de noche',unicornio.replaceAll('#fff8ff','#8f8be0'),'x'],
xVarita:['Varita mágica',varita('#f7c531'),'x'],xCorona:['Corona',corona('#f7c531'),'x'],xTaza:['Taza de gatito',taza('#f7a35c',P('M-26-44L-24-62L-10-46ZM24-44L22-62L8-46Z','#f7a35c',4)+C(-10,-26,3,N,0)+C(8,-26,3,N,0)+L('M-6-18Q-1-13 4-18',N,3)),'cx'],xTetera:['Tetera mágica',tetera('#b48ae6',T(0,-26,1.8,'#ffe27a',1.2)),'x'],xBotiquin:['Botiquín de peluches',R(-14,-66,28,14,5,'#f58ab0')+R(-40,-56,80,56,10,'#f58ab0')+R(-7,-44,14,34,3,W,0)+R(-17,-34,34,14,3,W,0),'x'],xMancu:['Mancuerna de oro',GIMNASIO.manc('#f7c531',.84),'x'],xComba:['Comba arcoíris',cuerda('#8f7be0','#ffe27a')+T(0,-48,1.5,'#ffe27a',1.2),'x'],xCascos:['Cascos de gatito',cascos('#f58ab0')+P('M-28-66L-30-92L-10-76ZM28-66L30-92L10-76Z','#f58ab0',4),'x'],
};
})();
/* ---------- cajas que se abren: [lo de detrás, lo de delante], con el origen en el centro de la base ---------- */
// ver: se ve lo de dentro aunque esté cerrada. h: alto que se toca
const CAJAS={
baul:{w:190,h:125,huecos:[[-60,-52],[-20,-50],[20,-52],[60,-50],[-40,-66],[40,-66]],f:(c,on)=>on?[P('M-92-76C-92-150 92-150 92-76Z',osc(c,.12))+R(-80,-84,160,40,6,osc(c,.6),4),R(-92,-60,184,60,8,c)+R(-68,-60,18,60,0,'#f7d25c',4)+R(50,-60,18,60,0,'#f7d25c',4)+T(0,-30,1.8,'#fff6d6',1.2)]:['',R(-92,-66,184,66,8,c)+P('M-96-60C-96-124 96-124 96-60Z',cla(c,.15))+R(-68,-104,18,104,0,'#f7d25c',4)+R(50,-104,18,104,0,'#f7d25c',4)+R(-15,-76,30,32,6,'#f7d25c',4)+C(0,-62,4.5,'#5a3a1a',0)]},
cesta:{w:180,h:120,huecos:[[-54,-50],[-18,-48],[18,-50],[54,-48],[-36,-62],[36,-62]],f:(c,on)=>{const t=P('M-84-58H84L72 0H-72Z','#d9a05f')+L('M-78-30H78M-54-58L-48 0M-27-58L-24 0M0-58V0M27-58L24 0M54-58L48 0',osc('#d9a05f',.3),4)+P(corazon(0,-32,1.7),c,4),a=L('M-66-58C-62-150 62-150 66-58',tinta('#c98f55'),17)+L('M-66-58C-62-150 62-150 66-58','#c98f55',9);return on?[a+P('M-84-60L-122-104L-52-116L-10-64Z','#c98f55')+P('M84-60L122-104L52-116L10-64Z','#c98f55')+E(0,-58,80,12,osc('#d9a05f',.55),4),t]:[a,t+P('M-90-58C-88-84 88-84 90-58Z',c)+L('M-60-70H60',cla(c,.6),5)]}},
neverita:{w:170,h:120,huecos:[[-50,-52],[-17,-50],[17,-52],[50,-50],[-33,-64],[33,-64]],f:(c,on)=>on?[R(-84,-142,168,34,10,'#fffdf8')+L('M-60-108V-70M60-108V-70','#8b93a5',6)+R(-74,-84,148,34,6,'#bfe6f7',4),R(-82,-66,164,66,12,c)+L('M-64-46H64','#fff',6,.8)+[-34,0,34].map(x=>estrella(x,-22,11,'#fff')).join('')]:['',L('M-52-90C-50-126 50-126 52-90',tinta('#fffdf8'),15)+L('M-52-90C-50-126 50-126 52-90','#fffdf8',8)+R(-82,-70,164,70,12,c)+[-34,0,34].map(x=>estrella(x,-30,11,'#fff')).join('')+R(-88,-94,176,32,10,'#fffdf8')]},
taquilla:{w:140,h:260,huecos:[[-30,-150],[30,-150],[-30,-16],[30,-16],[0,-150],[0,-16]],f:(c,on)=>on?[R(-68,-262,136,262,8,c)+R(-56,-248,112,236,4,osc(c,.55),4)+R(-56,-142,112,9,0,cla(c,.2),3)+L('M-30-236V-226M30-236V-226','#dfe5ee',6),P('M-68-256L-112-240V-8L-68-6Z',cla(c,.2))+L('M-100-206L-80-212M-100-190L-80-196',osc(c,.35),5)+C(-104,-118,5,'#f7d25c',3)]:['',R(-68,-262,136,262,8,c)+R(-56,-248,112,236,6,cla(c,.2),4)+L('M-30-222H30M-30-206H30M-30-190H30',osc(c,.3),6)+C(38,-120,9,'#f7d25c',4)+T(-8,-120,2.6,'#fff',0)]},
vitrina:{ver:1,w:190,h:190,huecos:[[-54,-104],[0,-104],[54,-104],[-54,-18],[0,-18],[54,-18]],f:(c,on)=>{const a=R(-92,-190,184,190,10,c)+R(-80,-178,160,166,4,'#fff8ec',4)+R(-80,-100,160,9,0,cla(c,.25),3),v=(x,s)=>`<rect x="${x}" y="-178" width="${s}" height="166" fill="#cfeaf7" opacity=".4"/>`+L(`M${x+14}-120L${x+s-20}-160`,'#fff',6,.8);
 return on?[a,P('M-92-184L-122-170V-14L-92-6Z',cla(c,.3))+P('M92-184L122-170V-14L92-6Z',cla(c,.3))]:[a,v(-80,79)+v(1,79)+L('M0-178V-12',tinta(c),11)+L('M0-178V-12',c,5)+C(-13,-94,6,'#f7d25c',3)+C(13,-94,6,'#f7d25c',3)]}},
};
/* ---------- los sitios de la ciudad ---------- */
const SCENE_ITEMS={
farmacia:[['tirita',612,466],['jrojo',690,458],['jverde',745,458],['crosa',800,458],['vnaranja',858,458],['chupete',1150,480],['toallitas',1095,482],['panuelos',165,512],['termometro',235,506],['osito',660,628]],
gimnasio:[['mancu',330,600],['mancuA',395,625],['rusa',1010,622],['aguaA',745,566],['aguaR',850,566],['toalla',870,622],['cono',690,470],['cono',545,500],['comba',290,626],['esteraV',395,560],['futbol',890,500]],
panaderia:[['te',178,478],['cupcake',235,478],['bandeja',385,392],['macaronL',460,392],['cajaR',1020,466],['llevar',1150,470],['croissant',650,366],['donutR',760,366],['galletaE',850,466],['jarraL',500,625],['platoA',120,560],['muffin',250,625]],
cajas:[['manzana',100,466],['zumo',180,466],['platano',290,440],['leche',360,412],['queso',870,440],['yogur',935,440],['pan',1110,466],['bolsa',1160,470],['sandia',360,622],['osito',730,625]],
'cole-aula':[['libro',292,425],['tizas',412,422],['globoT',450,424],['libreta',545,488],['lapiz',700,488],['estuche',250,540],['regla',420,600],['estucheA',500,540],['lapizA',560,540],['libretaV',705,540],['gafas',965,540],['libroA',1040,392]],
'cole-comedor':[['manzana',345,492],['yogur',400,492],['bandejaR',300,550],['bocata',260,544],['aguaV',345,544],['platano',522,492],['plato',500,550],['cupcake',775,492],['zumo',740,492],['naranja',820,540],['bandeja',370,414],['leche',1120,500]],
'cole-gimnasio':[['futbol',430,520],['basket',500,585],['playa',850,560],['cono',560,480],['cono',690,480],['comba',620,610],['aguaA',1040,600],['toallaR',130,540],['estera',220,612],['aguaV',340,422]],
'cole-patio':[['mochilaR',955,412],['libreta',1000,410],['futbol',400,560],['cubo',690,470],['pala',860,470],['patinete',1060,600],['casco',1120,612],['aguaR',780,390],['cometa',240,600],['comba',560,520],['bocata',905,410]],
'parque-infantil':[['cubo',400,590],['pala',560,540],['concha',470,560],['castillo',520,585],['playa',640,480],['osito',990,372],['cometa',250,590],['aguaV',950,372],['patinete',1030,600],['manzana',800,330],['comba',200,600]],
'parque-deportes':[['futbol',300,450],['basket',950,430],['cono',390,440],['cono',430,520],['aguaA',560,455],['aguaR',640,610],['toalla',560,320],['comba',430,610],['playa',300,610],['casco',900,600]],
'parque-skate':[['patin',520,540],['patinA',620,570],['casco',760,412],['cascoR',560,410],['aguaA',800,408],['patinete',500,600],['cono',900,520],['toalla',165,290],['zumo',205,290],['basket',1010,585]],
lago:[['bocata',90,470],['manzana',225,490],['uvas',150,500],['cana',420,450],['cubo',480,480],['patito',560,590],['cometa',330,340],['patinete',1040,400],['concha',800,560],['playa',700,330],['osito',212,400],['gafasS',255,478]],
cafeteria:[['te',170,470],['cupcake',235,468],['galleta',330,496],['cafe',420,496],['donutR',625,494],['batidoF',720,494],['macaron',555,412],['llevar',650,412],['croissant',760,414],['jarra',378,412],['platoA',450,412],['cajaR',1090,600],['bandeja',500,412],['tarta',603,412]],
'cafeteria-terraza':[['batidoM',165,480],['galletaR',255,480],['cupcake',322,402],['te',368,402],['macaronV',600,402],['caracola',665,402],['batidoK',785,498],['tartaleta',855,498],['cafe',900,400],['jarra',430,470],['bolsa',1060,440],['plato',500,470],['florero',695,600]],
};
const openableContainers={
farmacia:{bot:{tipo:'vitrina',n:'Botiquín',c:'#7cc9a8',x:345,y:560,dentro:['venda','gasas','jazul','cverde','gel']},beb:{tipo:'baul',n:'Baúl del bebé',c:'#f7a8c0',x:250,y:628,dentro:['biberon','sonajero','conejito','patito']}},
gimnasio:{taq:{tipo:'taquilla',n:'Taquilla',c:'#5fb3a8',x:905,y:480,dentro:['toallaR','aguaV','mochilaA','gafas']},bau:{tipo:'baul',n:'Baúl del gimnasio',c:'#8f7be0',x:750,y:628,dentro:['estera','comba','rusaA','basket']}},
panaderia:{vit:{tipo:'vitrina',n:'Vitrina de dulces',c:'#d98aa0',x:940,y:612,dentro:['tarta','tartaleta','donutC','petisu','caracola','galleta']},ces:{tipo:'cesta',n:'Cesta del pan',c:'#f58ab0',x:1090,y:626,dentro:['pan','bocata','muffinA','macaron']}},
cajas:{nev:{tipo:'neverita',n:'Nevera',c:'#7cc3ee',x:470,y:628,dentro:['helado','aguaA','batidoF','naranja']},ces:{tipo:'cesta',n:'Cesta de la fruta',c:'#6dbb74',x:960,y:628,dentro:['pera','fresa','uvas','manzana']}},
'cole-aula':{ta1:{tipo:'taquilla',n:'Taquilla rosa',c:'#f58ab0',x:52,y:600,dentro:['mochilaL','aguaR','conejito','gafasS']},ta2:{tipo:'taquilla',n:'Taquilla azul',c:'#6fb1e0',x:1140,y:636,dentro:['mochilaA','futbol','libreta','estuche']},cof:{tipo:'baul',n:'Baúl de los juguetes',c:'#f7a35c',x:620,y:622,dentro:['robot','dinito','osito','xilo']}},
'cole-comedor':{nev:{tipo:'neverita',n:'Nevera',c:'#7cc3ee',x:690,y:628,dentro:['helado','sandia','aguaA','yogur']},vit:{tipo:'vitrina',n:'Vitrina',c:'#e8a0a8',x:985,y:622,dentro:['pera','galleta','macaronL','tarta','queso']}},
'cole-gimnasio':{ta1:{tipo:'taquilla',n:'Taquilla verde',c:'#6dbb74',x:500,y:470,dentro:['mochilaR','aguaR','gafas','toalla']},ta2:{tipo:'taquilla',n:'Taquilla amarilla',c:'#f2c14e',x:420,y:470,dentro:['mochilaL','bocata','osito','libretaV']}},
'cole-patio':{bau:{tipo:'baul',n:'Baúl del recreo',c:'#5fb3a8',x:180,y:626,dentro:['basket','cuboR','estrellaMar','patin']}},
'parque-infantil':{ces:{tipo:'cesta',n:'Cesta de pícnic',c:'#e8505b',x:790,y:500,dentro:['bocata','naranja','zumo','muffin']},bau:{tipo:'baul',n:'Baúl de la arena',c:'#7cc3ee',x:120,y:618,dentro:['cuboR','conchaA','estrellaMar','flotador']}},
'parque-deportes':{bau:{tipo:'baul',n:'Baúl de los balones',c:'#e0815a',x:738,y:606,dentro:['basket','futbol','playa','cometa']},nev:{tipo:'neverita',n:'Nevera',c:'#7cc3ee',x:620,y:425,dentro:['aguaV','naranja','helado','platano']}},
'parque-skate':{taq:{tipo:'taquilla',n:'Taquilla',c:'#8f7be0',x:300,y:400,dentro:['mochilaR','cascos','aguaR','gafasS']},bau:{tipo:'baul',n:'Baúl de los patinadores',c:'#f58ab0',x:990,y:470,dentro:['patin','casco','comba','toallaR']}},
lago:{ces:{tipo:'cesta',n:'Cesta de pícnic',c:'#f58ab0',x:300,y:460,dentro:['sandia','galleta','zumo','queso']},bau:{tipo:'baul',n:'Baúl del pescador',c:'#5f9fd6',x:750,y:420,dentro:['cuboR','conchaA','flotador','linterna']}},
cafeteria:{vit:{tipo:'vitrina',n:'Vitrina de cookies',c:'#8fcfc0',x:120,y:632,dentro:['galletaE','galletaR','donutC','muffin','macaronV','tartaC']},ces:{tipo:'cesta',n:'Cesta de meriendas',c:'#f7a35c',x:530,y:626,dentro:['bocata','muffinA','zumo','fresa']}},
'cafeteria-terraza':{nev:{tipo:'neverita',n:'Nevera de los helados',c:'#f58ab0',x:1130,y:628,dentro:['helado','aguaA','sandia','yogur']},bau:{tipo:'baul',n:'Baúl de los juegos',c:'#8f7be0',x:470,y:636,dentro:['conejito','playa','libroA','cometa']}},
/* En la casa son un mueble más: se pueden mover, pintar y guardar en el trastero */
dorm:{x:-265,y:905,tipo:'baul',n:'Baúl de los secretos',c:'#f58ab0',dentro:['libretaV','linterna','conejito','gafas']},
cocina:{x:60,y:930,tipo:'cesta',n:'Cesta de la merienda',c:'#f58ab0',dentro:['bocata','galleta','zumo','fresa']},
salon:{x:1710,y:930,tipo:'baul',n:'Baúl del salón',c:'#8f7be0',dentro:['camara','tableta','cojinV','tambor']},
juegos:{x:-170,y:930,tipo:'baul',n:'Baúl de los inventos',c:'#4fb0a8',dentro:['robot','xilo','dinito','patin']},
padres:{x:1335,y:950,tipo:'baul',n:'Baúl de papá y mamá',c:'#f7a35c',dentro:['cascos','libroA','cajita','gafasS']},
jardin:{x:640,y:960,tipo:'cesta',n:'Cesta de pícnic',c:'#e8505b',dentro:['sandia','bocata','naranja','jarra']},
patio:{x:240,y:955,tipo:'neverita',n:'Nevera de la piscina',c:'#7cc3ee',dentro:['helado','aguaA','uvas','batidoK']},
desvan:{x:330,y:955,tipo:'baul',n:'Baúl de los recuerdos',c:'#a9764c',dentro:['maracas','osito','libro','camara']},
entrada:{x:150,y:985,tipo:'taquilla',n:'Taquilla de la entrada',c:'#6fb1e0',dentro:['mochilaR','casco','aguaR','comba']},
};
const APOYOS={
farmacia:{sup:[[555,625,466],[655,925,458],[930,1190,482],[125,285,512],[392,530,398]],suelo:[[0,545,500],[545,1232,622]]},
gimnasio:{sup:[[705,880,566],[1035,1165,440]],suelo:[[0,1232,470]]},
panaderia:{sup:[[130,280,478],[352,482,392],[505,845,366],[852,1190,470],[980,1175,236],[985,1175,322],[342,500,242]],suelo:[[0,468,500],[468,1232,622]]},
cajas:{sup:[[50,235,466],[1005,1185,468],[245,370,440],[850,990,440],[560,675,452],[560,675,386]],suelo:[[0,360,622],[360,860,470],[860,1232,622]]},
'cole-aula':{sup:[[280,475,425],[300,410,490],[484,584,490],[648,745,490],[800,912,490],[212,362,542],[448,592,542],[660,800,542],[840,990,542],[1008,1185,392],[800,918,386]],suelo:[[0,1232,470]]},
'cole-comedor':{sup:[[324,424,494],[508,588,494],[704,790,494],[238,368,548],[474,574,550],[730,842,548],[280,460,414],[890,1000,440],[1070,1190,502]],suelo:[[0,1060,500],[1060,1232,622]]},
'cole-gimnasio':{sup:[[325,400,422],[60,225,540],[950,1050,540],[1005,1165,440]],suelo:[[0,1232,470]]},
'cole-patio':{sup:[[918,1035,412],[655,905,475],[745,870,390]],suelo:[[0,1232,400]]},
'parque-infantil':{sup:[[930,1040,372],[340,610,570]],suelo:[[0,1232,330]]},
'parque-deportes':{sup:[[450,582,322]],suelo:[[0,1232,350]]},
'parque-skate':{sup:[[145,225,290],[726,818,412],[450,585,410]],suelo:[[0,1232,290]]},
lago:{sup:[[150,240,350],[765,830,325],[340,580,462]],suelo:[[0,1232,310]]},
cafeteria:{sup:[[130,285,470],[310,444,496],[605,740,494],[525,800,414],[355,460,412],[790,1015,340],[548,692,248],[548,692,296],[780,905,248],[936,1018,268]],suelo:[[0,1232,520]]},
'cafeteria-terraza':{sup:[[140,275,480],[322,418,402],[582,684,402],[868,968,400],[752,888,498],[405,555,466],[1030,1215,480]],suelo:[[0,1232,470]]},
};
// En la casa: [clase, mueble, dx, dy] encima de un mueble, o [clase, x, y] en el suelo
Object.assign(SCENE_ITEMS,{
dorm:[['libro','escritorio',-20,-206],['estuche','escritorio',60,-206],['tableta','estante',100,0],['mochilaL',1240,960],['cojin',1800,985],['tambor',1720,930],['patin',1650,985]],
cocina:[['te','mesa',-120,-196],['galletaE','mesa',-40,-196],['naranja','mesa',40,-196],['cupcake','mesa',120,-196],['jarra','armarito',0,-188],['pera','cajones',-40,-188],['aguaV','cajones',40,-188],['llevar','rincon',0,-188],['bandejaR',1600,955],['donutR',1660,985]],
salon:[['libroA','mesita',-70,-96],['te','mesita',0,-96],['croissant','mesita',70,-96],['conejito',400,960],['cojin',300,975],['maracas',1180,985],['camara','libreria',0,-508],['robot',1560,985],['cometa',2080,940],['globoT',-200,930]],
juegos:[['lapiz','mesaJue',-80,-176],['libreta','mesaJue',80,-176],['osito',140,960],['playa',260,985],['maracas',1640,960],['cubo',1900,980],['castillo',1980,985],['conejito',2000,900],['basket',2480,960],['comba',20,985]],
padres:[['florero','tocador',-95,-206],['cafe',150,950],['libro',250,975],['cojinV',620,985],['cascos',1450,960],['tableta',1720,930],['cajita',1660,985],['conejito',2000,985],['patito',2380,970],['toallitas',2440,985],['camara',1230,985]],
jardin:[['regadera',760,960],['cubo',820,900],['pala',900,930],['futbol',480,930],['cometa',300,900],['patinete',240,970],['florero',960,900],['florA',1330,965],['casco',1840,970],['basket',1950,940],['aguaR',80,960]],
patio:[['flotador',1420,975],['patito',1300,985],['toalla',1380,880],['gafasS','mesaPic',-120,-166],['jarra','mesaPic',0,-166],['sandia','mesaPic',120,-166],['cubo',480,975],['concha',560,985],['estrellaMar',690,975],['playa',800,960],['conchaA',2420,970],['regadera',2300,880]],
desvan:[['globoT','estanDes',-60,-206],['linterna',120,930],['dinito',560,975],['xilo',1000,985],['sobre',170,985],['cascos',1900,970],['maracas',1650,960],['cojinV',-200,900],['cometa',1960,900],['tambor',930,900],['flauta',1290,960]],
entrada:[['florero',820,860],['florA',1190,870],['regadera',540,975],['futbol',900,975],['patinete',1180,975],['sobre',1510,960],['cometa',1880,930],['cascoR',290,985],['comba',760,960],['osito',1690,985],['patin',1960,985]],
});
/* ---------- las sorpresas ---------- */
const surpriseCatalog=[
['Galleta arcoíris',['xGalleta']],['Batido de unicornio',['xBatido']],['Mochila de estrellas',['xMochila']],['Casco brillante',['xCasco']],['Peluche secreto',['xPeluche']],
['Pack de merienda mágica',['xDonut','xCupcake']],['Pack del cole',['xEstuche','xLapiz','xLibro']],['Pack de la playa',['xCubo','xPala','xConcha']],['Pack de fiesta',['xGlobo','xGafas','xTarta']],['Pack del gimnasio',['xMancu','xComba']],
['Helado de nubes',['xHelado']],['Macaron dorado',['xMacaron']],['Monopatín arcoíris',['xPatin']],['Patinete de princesa',['xPatinete']],['Pelota arcoíris',['xPelota']],['Cometa arcoíris',['xCometa']],['Oso de nube',['xOso']],['Dinosaurio rosa',['xDino']],['Unicornio de noche',['xUnicornio']],['Varita mágica',['xVarita']],['Corona',['xCorona']],['Taza de gatito',['xTaza']],['Tetera mágica',['xTetera']],['Botiquín de peluches',['xBotiquin']],['Cascos de gatito',['xCascos']],
];
// La del día sale a medianoche, como las monedas de los minijuegos. Las otras, cada dos retos, hasta dos al día
const dropTimer={cadaHoras:24,retosPorSorpresa:2,maxPorRetosAlDia:2,mochila:8,monedasSiYaTieneTodo:10};
