// El supermercado de la ciudad: siete pasillos con el mismo dibujo de fondo (super.jpg) y los estantes llenos de lo suyo.
// Cada producto se dibuja con el origen en el centro de su base y mide unos 90 de ancho por 75 de alto.
const caraP=(x,y,k=1)=>C(x-8*k,y,3*k,'#43203a',0)+C(x+8*k,y,3*k,'#43203a',0)+L(`M${x-4*k} ${y+6*k}Q${x} ${y+10*k} ${x+4*k} ${y+6*k}`,'#43203a',2.5*k);
const pezP=(c,b,g='')=>P('M26-32L48-54C44-38 44-24 48-8L26-26Z',c,4)+P('M-46-30C-30-58 12-56 30-30C12-4-30-4-46-30Z',c,4)+F('M-40-26C-24-8 8-8 24-26C8-18-24-18-40-26Z',b)+C(-28,-34,4,'#fff',2)+C(-28,-34,2,'#2b222c',0)+L('M-14-44Q-8-30-14-16',osc(c,.3),3)+g;
const lataP=(c,g)=>P('M-34-6V-42H34V-6C20 2-20 2-34-6Z',c,4)+E(0,-42,34,10,'#dfe4ea',4)+g;
const NUEVOS={
naranja:['Naranja',C(0,-28,28,'#f7923a')+manch(cla('#f7923a',.4),[-10,-38,8,5])+P('M2-56C8-72 26-70 28-64C22-54 8-52 2-56Z','#6dbb74',3)],
pera:['Pera',P('M0 0C-28 0-34-20-24-34C-16-46-16-66 0-66C16-66 16-46 24-34C34-20 28 0 0 0Z','#b9d45a')+L('M0-64L6-78',MAD,5)+manch(cla('#b9d45a',.5),[-10,-20,5,8])],
fresa:['Fresa',P('M0 0C-24-12-36-34-26-50C-16-60 16-60 26-50C36-34 24-12 0 0Z','#ef4b5f')+[[-12,-38],[10,-40],[-2,-24],[14,-24],[-14,-22],[2,-10]].map(([x,y])=>E(x,y,2,3,'#ffe27a',0)).join('')+P('M0-48L-24-56L-10-64L0-74L10-64L24-56Z','#6dbb74',3)],
uvas:['Uvas',[[-22,-52],[0,-54],[22,-52],[-12,-34],[12,-34],[0,-15]].map(([x,y])=>C(x,y,14,'#8a5cc2',3.5)+C(x-4,y-5,3,'#fff',0)).join('')+L('M0-66V-80',MAD,5)+P('M2-72C14-86 28-80 28-72C20-66 8-66 2-72Z','#6dbb74',3)],
sandia:['Sandía',P('M-46-46H46C46-14 26 0 0 0C-26 0-46-14-46-46Z','#4fae62')+F('M-37-45H37C36-20 20-9 0-9C-20-9-36-20-37-45Z','#ff6b7d')+[[-18,-34],[0,-34],[18,-34],[-9,-22],[9,-22]].map(([x,y])=>E(x,y,2.5,4,'#43203a',0)).join('')],
pina:['Piña',P('M0-46C-14-60-22-74-14-82L-4-68L0-88L4-68L14-82C22-74 14-60 0-46Z','#5da860',3.5)+E(0,-26,25,27,'#f5b93a')+L('M-20-40L14-4M-10-50L22-16M20-40L-14-4M10-50L-22-16',osc('#f5b93a',.25),3)],
limon:['Limón',P('M-44-26C-34-30-30-50 0-50C30-50 34-30 44-26C34-20 30-2 0-2C-30-2-34-20-44-26Z','#ffe24d')+manch('#fff7b8',[-10,-36,10,5])],
lechuga:['Lechuga',P('M0 0C-34 0-46-18-40-34C-48-50-28-62-20-56C-14-72 14-72 20-56C28-62 48-50 40-34C46-18 34 0 0 0Z','#8ccf6b')+P('M0 0C-20-4-24-26-14-42C-6-50 6-50 14-42C24-26 20-4 0 0Z','#b9e59a',3)+L('M0-4V-36M0-16L-10-26M0-16L10-26','#fff',3,.8)],
pimiento:['Pimiento',P('M0-50C-10-58-34-54-32-30C-30-6-18 2-8 0C-4-3 4-3 8 0C18 2 30-6 32-30C34-54 10-58 0-50Z','#e23b4e')+L('M0-48C2-34 0-20 0-8',osc('#e23b4e',.25),4)+P('M-6-50V-62L6-72L10-64L6-50Z','#5da860',3)],
berenjena:['Berenjena',G('rotate(24 0 -30)',P('M0 4C-26 4-28-20-16-36C-10-46-10-54-8-60H10C12-52 12-44 18-34C28-16 24 4 0 4Z','#7a4a9e')+P('M-14-52L-8-68H10L16-52L4-58Z','#5da860',3)+L('M-12-10C-14-20-10-28-6-34','#fff',4,.5))],
brocoli:['Brócoli',P('M-10 0L-12-28H12L10 0Z','#a9d47a')+[[-22,-38],[22,-38],[0,-52],[-12,-30],[12,-30]].map(([x,y])=>C(x,y,17,'#4fae62',3.5)).join('')+manch(cla('#4fae62',.35),[-24,-42,5,4],[2,-58,6,4],[20,-42,5,4])],
maiz:['Maíz',P('M0-78C20-66 20-20 10-4H-10C-20-20-20-66 0-78Z','#ffd84d')+[-60,-48,-36,-24].map(y=>[-8,0,8].map(x=>C(x,y,3,osc('#ffd84d',.18),0)).join('')).join('')+P('M-4 0C-34-6-32-40-22-52C-20-30-10-18-4 0ZM4 0C34-6 32-40 22-52C20-30 10-18 4 0Z','#6dbb74',4)],
calabaza:['Calabaza',E(-22,-27,22,27,'#f58a2c')+E(22,-27,22,27,'#f58a2c')+E(0,-27,20,29,'#f7a24a')+P('M-5-54L-2-70L10-70L6-54Z','#5da860',3)],
sardina:['Sardina',pezP('#8fb4d9','#e4eef7')],
salmon:['Salmón',P('M-44-10C-46-40-10-56 40-48C48-34 44-14 34-6C6 0-24 0-44-10Z','#ff9a7a')+L('M-28-32C-20-24-20-14-24-8M-6-44C4-32 4-16-2-6M18-48C28-34 28-18 20-6','#ffe0d2',5)],
gamba:['Gamba',P('M30-58C-10-66-44-44-34-18C-26 2 2 0 16-4L8-18C-6-14-14-18-12-28C-8-40 14-40 30-40Z','#ff8f7a')+L('M-30-34L-12-30M-20-50L-8-38M-24-8L-10-20',osc('#ff8f7a',.3),3)+C(20,-50,3.5,'#2b222c',0)+L('M30-52C44-62 46-74 40-80M30-48C46-50 50-58 50-66',tinta('#ff8f7a'),3)+P('M14-4L30-12L32 2Z','#ff8f7a',3)],
pulpo:['Pulpo',L('M-20-22C-24-4-38-4-44-10M-8-20C-8 0-20 0-24-2M8-20C8 0 20 0 24-2M20-22C24-4 38-4 44-10',tinta('#c58ae0'),15)+L('M-20-22C-24-4-38-4-44-10M-8-20C-8 0-20 0-24-2M8-20C8 0 20 0 24-2M20-22C24-4 38-4 44-10','#c58ae0',8)+P('M-28-20C-38-80 38-80 28-20C14-14-14-14-28-20Z','#c58ae0')+caraP(0,-40,1.1)],
mejillon:['Mejillones',[[-20,0,-14],[20,0,14],[0,-22,0]].map(([x,y,g])=>G(`translate(${x} ${y}) rotate(${g})`,P('M0 0C-22-8-24-34 0-44C24-34 22-8 0 0Z','#4a4f7a')+P('M0-6C-12-12-12-28 0-36C12-28 12-12 0-6Z','#f7a35c',3))).join('')],
cangrejo:['Cangrejo',L('M-28-20L-46-8M-26-12L-40 0M28-20L46-8M26-12L40 0',tinta('#ef5a4a'),7)+L('M-26-34L-38-48M26-34L38-48',tinta('#ef5a4a'),8)+P('M-38-46C-54-52-50-74-34-72L-38-60L-26-66C-22-54-28-46-38-46ZM38-46C54-52 50-74 34-72L38-60L26-66C22-54 28-46 38-46Z','#ef5a4a',4)+E(0,-22,34,22,'#ef5a4a')+caraP(0,-26,1.1)],
calamar:['Calamar',L('M-14-20V-2M-5-20V0M5-20V0M14-20V-2',tinta('#f9b6cb'),9)+L('M-14-20V-2M-5-20V0M5-20V0M14-20V-2','#f9b6cb',4)+P('M0-84L30-56L18-54C22-40 20-26 16-18H-16C-20-26-22-40-18-54L-30-56Z','#f9b6cb')+caraP(0,-34)],
atun:['Atún',lataP('#3f9fe0',G('translate(0 -4) scale(.55)',pezP('#dff1fb','#fff')))],
langosta:['Langosta',L('M-10-60C-20-76-30-80-36-80M10-60C20-76 30-80 36-80',tinta('#e23b3b'),3)+P('M-16-44C-44-40-48-66-34-74L-30-62L-20-68C-14-58-14-50-16-44ZM16-44C44-40 48-66 34-74L30-62L20-68C14-58 14-50 16-44Z','#e23b3b',4)+P('M0-66C18-62 20-40 14-16L22 0H-22L-14-16C-20-40-18-62 0-66Z','#ef5a4a')+L('M-16-40H16M-15-28H15M-14-16H14',osc('#ef5a4a',.3),3)+C(-6,-54,3,'#2b222c',0)+C(6,-54,3,'#2b222c',0)],
pollo:['Pollo',E(0,-6,46,8,'#fff',4)+P('M-36-14C-44-48-8-60 14-48C40-46 44-22 34-10C14-4-20-4-36-14Z','#e9a95c')+P('M12-24C24-40 40-36 40-26C36-14 20-12 12-24Z','#d98f42',3.5)+L('M36-34L46-48',tinta('#fff6e6'),10)+L('M36-34L46-48','#fff6e6',5)],
salchicha:['Salchichas',[[0,0],[0,-20],[0,-40]].map(([x,y])=>P(`M-40 ${y-14}C-40 ${y-24} -30 ${y-22} 0 ${y-18}C30 ${y-22} 40 ${y-24} 40 ${y-14}C42 ${y-4} 30 ${y+1} 0 ${y+1}C-30 ${y+1} -42 ${y-4} -40 ${y-14}Z`,'#e8806a',4)).join('')],
hamburguesa:['Hamburguesa',P('M-40-6C-40 0-30 0 0 0C30 0 40 0 40-6V-14H-40Z','#e9b06a',4)+R(-42,-26,84,13,6,'#8a4a32',4)+P('M-44-28L-30-20L-16-28L0-20L16-28L30-20L44-28V-34H-44Z','#8ccf6b',3)+P('M-40-34C-40-70 40-70 40-34Z','#e9b06a')+[[-16,-50],[2,-56],[18,-48]].map(([x,y])=>E(x,y,3.5,2,'#fff6e6',0)).join('')],
filete:['Filete',P('M-42-22C-46-50-10-62 16-54C44-48 48-24 34-10C10 4-34 4-42-22Z','#fff0ea')+P('M-32-22C-34-42-6-52 14-45C34-40 38-24 26-15C8-4-28-4-32-22Z','#e0505f',0)+L('M-18-30C-6-38 6-34 14-26M-14-16C-4-20 8-18 16-14','#ffc9c9',4)],
jamon:['Jamón',P('M-44-20C-44-50-8-60 14-44C26-38 34-40 42-44L48-34C40-28 36-20 30-12C10 2-40 4-44-20Z','#c9604f')+E(-26,-22,13,17,'#ffb3a6',4,-10)+C(-26,-22,5,'#fff6e6',2.5)],
chorizo:['Chorizo',P('M-34-58C-50-10-20 2 4 0C30-2 46-20 40-54L22-54C26-32 18-20 2-20C-14-20-20-32-16-58Z','#c43c32')+L('M-26-60L-30-72M32-56L36-70','#e6c79c',5)+manch('#f7b0a0',[-28,-38,3,3],[-22,-16,3,3],[2,-10,3,3],[24,-18,3,3],[33,-40,3,3])],
chuleta:['Chuleta',L('M12-34L42-62',tinta('#fff6e6'),17)+L('M12-34L42-62','#fff6e6',9)+P('M-40-22C-40-48-10-54 12-44C32-34 28-8 6-2C-18 2-40-4-40-22Z','#fff0ea')+P('M-31-22C-30-40-8-44 6-36C20-28 16-13 2-9C-16-6-31-10-31-22Z','#e8707a',0)],
albondiga:['Albóndigas',P('M-44-14H44L34 0H-34Z','#fff')+[[-24,-22],[0,-22],[24,-22],[-12,-42],[12,-42]].map(([x,y])=>C(x,y,14,'#9a5638',4)+manch('#c98362',[x-4,y-5,4,3])).join('')],
bacon:['Beicon',[-24,0,24].map(x=>P(`M${x-10}-2C${x-18}-20 ${x-2}-36 ${x-10}-66H${x+10}C${x+18}-46 ${x+2}-30 ${x+10}-2Z`,'#d9534a',4)+L(`M${x}-6C${x-8}-22 ${x+8}-36 ${x}-62`,'#ffd9c9',5)).join('')],
robot:['Robot',L('M0-72V-84',tinta('#9cc9f0'),5)+C(0,-84,5,'#e23b4e',3)+R(-22,-72,44,30,7,'#9cc9f0')+C(-9,-58,5,'#ffe27a',3)+C(9,-58,5,'#ffe27a',3)+R(-34,-36,9,24,4,'#c5a6e6',3.5)+R(25,-36,9,24,4,'#c5a6e6',3.5)+R(-22,-40,44,30,5,'#c5a6e6')+P(corazon(0,-25,.7),'#e5396f',0)+R(-18,-11,13,11,3,'#5a5464',3)+R(5,-11,13,11,3,'#5a5464',3)],
portatil:['Portátil',R(-36,-62,72,48,6,'#5a5464')+R(-29,-56,58,36,3,'#8fd6f5',0)+T(0,-38,1.4,'#fff',0)+P('M-36-14H36L46 0H-46Z','#c9ccd6',4)+L('M-24-8H24','#8b8398',4)],
tableta:['Tableta',G('rotate(8 0 -34)',R(-27,-74,54,74,8,'#43405a')+R(-20,-66,40,56,3,'#bfe6f7',0)+F('M-20-24C-8-36 6-20 20-30V-10H-20Z','#8ccf6b')+C(8,-50,7,'#ffd84d',0))],
raton:['Ratón',L('M0-54C0-72 20-66 26-78',tinta('#8b8398'),4)+P('M-24-28C-24-64 24-64 24-28C24 8-24 8-24-28Z','#f57fae')+L('M0-54V-32M-24-32H24',osc('#f57fae',.3),3)+R(-4,-48,8,13,4,'#fff',2.5)],
teclado:['Teclado',R(-46,-40,92,40,7,'#c9b2ee')+[-32,-21].map(y=>[-36,-22,-8,6,20].map(x=>R(x,y,11,8,2,'#fff',0)).join('')).join('')+R(-22,-10,44,6,2,'#fff',0)],
cascos:['Auriculares',L('M-28-26C-34-84 34-84 28-26',tinta('#45b0b8'),14)+L('M-28-26C-34-84 34-84 28-26','#45b0b8',7)+R(-40,-36,19,34,8,'#2a9a98')+R(21,-36,19,34,8,'#2a9a98')],
impresora:['Impresora',R(-24,-70,48,30,2,'#fffdf8',4)+L('M-14-60H14M-14-52H6','#9ab8d8',3)+R(-42,-46,84,36,7,'#9aa3b5')+C(30,-36,3.5,'#8ccf6b',0)+R(-28,-18,56,18,3,'#fffdf8',4)+P(corazon(0,-7,.5),'#e5396f',0)],
movil:['Móvil',R(-20,-72,40,72,8,'#e5396f')+R(-14,-62,28,48,3,'#ffe9f1',0)+C(0,-7,3.5,'#fff',0)+P(corazon(0,-38,.9),'#f57fae',0)],
altavoz:['Altavoz',R(-26,-74,52,74,9,'#8a5cc2')+C(0,-54,9,'#d9c6f2',3.5)+C(0,-25,17,'#d9c6f2',4)+C(0,-25,7,'#5a3b86',0)],
camara:['Cámara',R(-20,-60,28,14,4,'#e79c4a',4)+R(-42,-50,84,50,9,'#f7c531')+C(0,-25,18,'#5a5464')+C(0,-25,10,'#8fd6f5',3)+C(30,-40,4,'#e23b4e',0)],
pan:['Pan',P('M-46-14C-60-40-30-58 0-58C30-58 60-40 46-14C40 0-40 0-46-14Z','#e0a35c')+L('M-24-46L-14-28M-2-50L8-30M20-46L28-30',osc('#e0a35c',.3),5)],
zumo:['Zumo',L('M8-66L14-84H26',tinta('#f58aa5'),8)+L('M8-66L14-84H26','#f58aa5',4)+R(-25,-68,50,68,6,'#f7a35c')+R(-25,-68,50,14,5,'#fff6e6',4)+C(0,-27,15,'#ffd84d',4)+L('M0-39V-15M-12-27H12','#f7a35c',3)],
galletas:['Galletas',P('M-40-70H40L34-60L40-50V0H-40V-50L-34-60Z','#8fc4f0')+C(0,-28,19,'#d9a05f',4)+[[-7,-34],[7,-30],[-2,-20]].map(([x,y])=>C(x,y,3.5,'#6b4632',0)).join('')],
yogur:['Yogur',P('M-26-50H26L19 0H-19Z','#fff')+P('M-24-36H24L21-14H-21Z','#f7a8c0',3)+R(-30,-58,60,10,4,'#e5396f',4)+P(corazon(0,-25,.6),'#e5396f',0)],
mermelada:['Mermelada',R(-26,-54,52,54,10,'#d9405f')+R(-28,-68,56,16,4,'#ffe27a',4)+R(-18,-40,36,24,3,'#fffaf2',3)+P(corazon(0,-28,.6),'#d9405f',0)],
};
const PROD={...NUEVOS,...Object.fromEntries(['manzana','platano','leche','queso','huevo','zanahoria','tomate','patata','arroz'].map(k=>[k,[NCOM[k],COMIDA[k]]])),
...Object.fromEntries([['oso',.75],['conejo',.68],['dino',.68],['pelota',.95],['coche',.68],['cohete',.62],['pato',.72],['unicornio',.58]].map(([k,z])=>[k,[NJ[k],G(`scale(${z})`,JUGUETES[k])]]))};
// Un pasillo nuevo es una línea más: nombre, giro de color del fondo y sus nueve productos
const PASILLOS=[
{id:'fruta',n:'Fruta',h:0,p:['manzana','platano','naranja','pera','fresa','uvas','sandia','pina','limon']},
{id:'verdura',n:'Verdura',h:35,p:['tomate','zanahoria','patata','lechuga','pimiento','berenjena','brocoli','maiz','calabaza']},
{id:'pescado',n:'Pescadería',h:130,p:['sardina','gamba','cangrejo','pulpo','mejillon','calamar','salmon','atun','langosta']},
{id:'carne',n:'Carnicería',h:-30,p:['chorizo','jamon','hamburguesa','albondiga','salchicha','chuleta','pollo','filete','bacon']},
{id:'despensa',n:'Despensa',h:15,p:['pan','galletas','arroz','mermelada','huevo','zumo','leche','queso','yogur']},
{id:'juguetes',n:'Juguetes',h:-60,p:['oso','conejo','pelota','coche','pato','dino','robot','cohete','unicornio']},
{id:'info',n:'Informática',h:180,p:['portatil','tableta','teclado','raton','movil','camara','cascos','impresora','altavoz']},
];
PASILLOS.forEach(a=>a.p.forEach(k=>PROD[k].pas=a));
const SUPER=(()=>{
const{espera,pon,uno,az,ayuda}=Mini.ut,VB='-54 -90 108 96',N=PASILLOS.length;
/* ---------- los estantes, en píxeles de super.jpg ---------- */
const BALDA=[[244,256],[326,307],[409,356],[494,407],[582,460]],yB=(l,x)=>{const[a,b]=BALDA[l];return x<132?a:a+(b-a)*(x-132)/199};
const lado=(ls,der)=>ls.flatMap(l=>[291,250,203,150,92].map(x=>[der?1236-x:x,yB(l,x)-3,.66-(x-92)/199*.24]));
const fila=(x0,x1,y,n,z)=>Array.from({length:n},(_,i)=>[x0+(x1-x0)*(i+.5)/n,y,z]);
// Cada hueco: dónde va cada unidad [x,y,tamaño], dónde va la etiqueta y qué zona se toca
const HUECOS=[
{u:lado([0,1]),e:[190,333],z:'M60 185L330 235V312L60 338Z'},{u:lado([2,3,4]),e:[196,512],z:'M60 340L330 314V462L60 585Z'},
{u:fila(336,488,299,3,.72),e:[412,305],z:'M332 235H490V308H332Z'},{u:fila(500,660,299,3,.72),e:[580,305],z:'M494 235H664V308H494Z'},
{u:[...fila(336,488,380,3,.72),...fila(336,488,421,5,.34)],e:[412,386],z:'M332 312H490V436H332Z'},{u:[...fila(500,660,380,3,.72),...fila(500,660,421,5,.34)],e:[580,386],z:'M494 312H664V436H494Z'},
{u:[...fila(696,780,314,2,.5),...fila(794,876,314,2,.5),...fila(696,780,387,2,.5),...fila(794,876,387,2,.5)],e:[786,411],z:'M688 240H882V424H688Z',vidrio:1},
{u:lado([0,1],1),e:[1046,333],z:'M1176 185L906 235V312L1176 338Z'},{u:lado([2,3,4],1),e:[1040,512],z:'M1176 340L906 314V462L1176 585Z'},
];
const etiqueta=(t,[x,y])=>{const w=t.length*10+20;return R(x-w/2,y-13,w,26,8,'#fffdf8',2.5,'#43203a')+`<text x="${x}" y="${y+6.5}" text-anchor="middle" font-size="18" font-weight="600" fill="#43203a">${t}</text>`};
const VIDRIO=[771,798].map(x=>L(`M${x+2} 304V332`,'#5a5464',8)+L(`M${x+2} 305V331`,'#c3c7d6',4)).join('')+'<path d="M722 386L772 248H756L706 386ZM820 386L868 250H846L798 386Z" fill="#fff" opacity=".3"/>';
// Las etiquetas van encima de todo para que ningún estante vecino las tape
const dibuja=a=>`<svg viewBox="2 2 1232 644" role="group" aria-label="Pasillo: ${a.n}"><image href="super.jpg" width="1236" height="648" style="filter:hue-rotate(${a.h}deg)"/><text x="618" y="${a.n.length>9?128:131}" text-anchor="middle" font-size="${a.n.length>9?50:58}" font-weight="600" fill="#43203a">${a.n}</text>${HUECOS.map((h,i)=>{const k=a.p[i],[n,g]=PROD[k];return`<g data-k="${k}" role="button" tabindex="0" aria-label="${n}"><path d="${h.z}" fill="#0000"/>${h.u.map(([x,y,z])=>G(`translate(${x} ${y}) scale(${z})`,g)).join('')}${h.vidrio?VIDRIO:''}</g>`}).join('')}${HUECOS.map((h,i)=>`<g data-k="${a.p[i]}" aria-hidden="true">${etiqueta(PROD[a.p[i]][0],h.e)}</g>`).join('')}<g pointer-events="none">${ayuda().mu(0,650,632,.2)}</g></svg>`;
/* ---------- la compra: 1 lista a la vista, 2 lista escondida, 3 además hay que contar ---------- */
function juego(n,c,fin){
  const RONDAS=2;let ronda=0,fallos=0,pa=0;c.classList.add('ancho','compra');
  c.innerHTML=`<p class="mt" id="mt" role="status"></p><div class="lista" id="li"></div><div class="pasi"><div class="pasv" id="ps"></div><button class="fle iz" data-va="-1"></button><button class="fle de" data-va="1"></button></div><div class="cestaS" id="ce" aria-label="Cesta"></div>`;
  const $=i=>c.querySelector('#'+i),di=t=>$('mt').textContent=t,FL=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M20 12H5M11 5l-7 7 7 7':'M4 12h15M13 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // Se entra al pasillo por el lado de la flecha que se ha tocado
  function pasillo(d){pa=(pa+d+N)%N;const v=$('ps'),a=PASILLOS[pa];v.innerHTML=dibuja(a);v.firstChild.classList.add(d<0?'entraI':d>0?'entraD':'quieta');v.scrollLeft=d>0?0:d<0?v.scrollWidth:(v.scrollWidth-v.clientWidth)/2;
    c.querySelector('.iz').innerHTML=FL(-1)+PASILLOS[(pa-1+N)%N].n;c.querySelector('.de').innerHTML=PASILLOS[(pa+1)%N].n+FL(1);Juego.ev('pasillo',a.id)}
  const noCabe=()=>$('ps').scrollWidth>$('ps').clientWidth+40;
  let pide,falta,llevo,oculta,quieto,vez=0;
  const lista=()=>$('li').innerHTML=oculta?'<button data-mira>Mirar la lista otra vez</button>':pide.map(k=>`<span class="${llevo[k]===falta[k]?'ya':''}">${pon('',PROD[k][1],VB)}<b>${PROD[k][0]+(n===3?' × '+falta[k]:'')}</b>${n===1?`<small>${PROD[k].pas.n}</small>`:''}</span>`).join('');
  const cesta=()=>$('ce').innerHTML=pide.flatMap(k=>Array(llevo[k]).fill(pon('',PROD[k][1],VB))).join('')||'<span>La cesta está vacía</span>';
  const ensena=ms=>{const v=++vez;oculta=false;lista();if(n>1){quieto=true;di(`Compra ${ronda+1} de ${RONDAS}. ¡Apréndete la lista!`);espera(()=>{if(v!==vez)return;oculta=true;quieto=false;lista();di('¿Qué había que comprar?')},ms)}else di(ronda?`Compra ${ronda+1} de ${RONDAS}. Busca lo de la lista.`:noCabe()?"Desliza el pasillo para verlo entero.":`Compra 1 de ${RONDAS}. Busca lo de la lista.`)};
  // Tres productos, cada uno de un pasillo distinto
  function compra(){pide=az(PASILLOS).slice(0,3).map(a=>uno(a.p));falta=Object.fromEntries(pide.map(k=>[k,n===3?1+(Math.random()*3|0):1]));if(n===3&&pide.every(k=>falta[k]===1))falta[pide[0]]=2;llevo=Object.fromEntries(pide.map(k=>[k,0]));quieto=false;cesta();ensena(n===3?6500:5000)}
  function coge(k){const b=v.querySelector(`[role=button][data-k="${k}"]`),nom=PROD[k][0];
    if(!(llevo[k]<falta[k])){fallos++;Son.toca('no');b.classList.remove('uy');b.getBoundingClientRect();b.classList.add('uy');return di(k in falta?`Ya llevas bastante: ${nom.toLowerCase()}`:`${nom}: no está en la lista`)}
    llevo[k]++;Son.toca('plop');cesta();if(!oculta)lista();di('¡Eso es!');
    if(pide.every(k=>llevo[k]===falta[k])){quieto=true;oculta=false;lista();Son.toca('compra');const[v,ms]=SUPERMERCADO.ut.anima();di(uno(['¡Lista completa!','¡Todo en la cesta!'])+' '+v);ronda++;espera(()=>ronda<RONDAS?compra():fin(fallos<=1?3:fallos<=4?2:1),ms)}}
  // El ratón arrastra el pasillo cuando no cabe entero; con el dedo se desliza solo
  let a=null,movido=false;const v=$('ps');
  v.onpointerdown=e=>{movido=false;if(e.pointerType==='mouse')a={x:e.clientX,l:v.scrollLeft}};v.onpointermove=e=>{if(!a)return;if(!e.buttons)return a=null;const dx=e.clientX-a.x;if(Math.abs(dx)>6)movido=true;if(movido)v.scrollLeft=a.l-dx};v.onpointerup=()=>a=null;
  c.onclick=e=>{const f=e.target.closest('[data-va]');if(f){Son.toca('mueve');return pasillo(+f.dataset.va)}if(quieto)return;
    if(e.target.closest('[data-mira]')){fallos++;Son.toca('tic');return ensena(3000)}
    const b=e.target.closest('[data-k]');if(b&&!movido)coge(b.dataset.k)};
  v.onkeydown=e=>{const b=e.target.closest('[data-k]');if(b&&!quieto&&(e.key==='Enter'||e.key===' ')){e.preventDefault();coge(b.dataset.k)}};
  pasillo(0);compra()}
return{id:'sup',n:'Supermercado',ev:'super',c:'#cdeec0',t:'Recorre los pasillos y llena la cesta con los tres productos de la lista. En medio y difícil, ¡la lista se esconde!',f:juego,vb:'-80 -92 160 150',ico:G('translate(-26 4) scale(.7)',PROD.leche[1])+G('translate(26 4) scale(.8)',PROD.manzana[1])+L('M-46 0C-40-84 40-84 46 0',tinta('#e5396f'),12)+L('M-46 0C-40-84 40-84 46 0','#e5396f',6)+P('M-60-4H60L48 50H-48Z','#e5396f')+L('M-30 8L-26 38M0 8V38M30 8L26 38','#fff',5,.8)};
})();
RETOS.splice(6,0,{id:'compra',t:'En la ciudad: haz la compra en el supermercado',m:15,ev:'super',ok:()=>1},{id:'pasillos',t:'Recorre los siete pasillos del supermercado',m:15,ev:'pasillo',dist:7,n:7});
