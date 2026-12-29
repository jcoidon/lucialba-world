// Los dibujos de la cafetería: dulces, tazas, batidos, la batidora, las mesas y la bandeja.
// Los dulces y las tazas tienen el origen en el centro de su base y miden unos 90 x 80, como los de la panadería.
const CAFE_D=(()=>{
const{DULCE,donut}=PANADERIA.ut,TX=PARQUE_D.TX;
/* ---------- los cuatro tipos de la vitrina, en cinco colores ---------- */
const COLOR={rosa:['rosa','rosa','#f58ab0','Rosa'],choco:['de chocolate','de chocolate','#7a4630','Chocolate'],verde:['verde','verde','#86cf9c','Verde'],amarillo:['amarillo','amarilla','#ffd84d','Amarillo'],lila:['lila','lila','#b79ae8','Lila']};
const MASA='#e3ab66',chispas=(l,cs=['#fff','#ffe27a','#8fd6cf'])=>l.map(([x,y],i)=>L(`M${x-3} ${y}l6 ${i%2?3:-3}`,cs[i%cs.length],4)).join('');
const cookie=c=>C(0,-32,33,MASA)+P('M-25-36C-28-60 4-62 14-54C32-48 30-24 20-16C10-4-12-6-18-14C-28-20-24-28-25-36Z',c,3.5)+chispas([[-10,-44],[8,-46],[16,-32],[-14,-26],[4,-18],[0,-33]]);
const muffin=c=>P('M-27-36H27L20 0H-20Z','#fff3dc')+L('M-13-32L-10-4M0-32V-4M13-32L10-4','#d9b98a',3)+P('M-36-34C-46-52-28-58-24-60C-20-80 20-80 24-60C28-58 46-52 36-34C24-26-24-26-36-34Z',c)+chispas([[-18,-46],[-4,-60],[12,-52],[24,-42],[0,-42]]);
const taza=(c,g='')=>`<path d="M26-42C48-46 48-14 22-16" fill="none" stroke="${tinta(c)}" stroke-width="13"/><path d="M26-42C48-46 48-14 22-16" fill="none" stroke="${c}" stroke-width="5"/>`+P('M-32-52H32C32-20 24 0 12 0H-12C-24 0-32-20-32-52Z',c)+E(0,-52,32,9,cla(c,.55),4)+g+L('M-22-38C-21-26-18-18-14-12','#fff',4,.55);
const VAPOR='<g class="vapor">'+L('M-10-68C-16-74-4-80-10-88M10-68C4-74 16-80 10-88','#fff',4,.95)+'</g>';
const TIPO={cookie:['Cookie','Cookies',cookie,1],muffin:['Muffin','Muffins',muffin,0],donut:['Dónut','Dónuts',donut,0],taza:['Taza','Tazas',taza,1]};
const pieza=(t,c)=>TIPO[t][2](COLOR[c][2]),nomPieza=(t,c)=>`${TIPO[t][0]} ${COLOR[c][TIPO[t][3]]}`;
/* ---------- la carta: nombre, dibujo, plural, si es femenino y precio en céntimos ---------- */
const chocoCookie=C(0,-32,33,MASA)+[[-14,-44],[8,-48],[17,-30],[-16,-24],[2,-14],[0,-34]].map(([x,y])=>C(x,y,5,'#6b3a28',0)).join('');
const tarta=P('M-44-34L34-58C44-52 46-44 44-36V0H-44Z','#ffe0ea')+L('M-42-17H42',tinta('#f58ab0'),9)+L('M-42-17H42','#f58ab0',5)+P('M-44-34L34-58C44-52 46-44 44-36Z','#fffaf2',4)+G('translate(16 -46) scale(.42)',NUEVOS.fresa[1]);
const CARTA={
cookie:['Cookie',chocoCookie,'cookies',1,100],
croissant:['Cruasán',DULCE.croissant[1],'cruasanes',0,200],
donut:['Dónut',donut('#f58ab0'),'dónuts',0,200],
muffin:['Muffin',muffin('#7a4630'),'muffins',0,200],
cupcake:['Cupcake',DULCE.cupcake[1],'cupcakes',0,300],
tarta:['Trozo de tarta',tarta,'trozos de tarta',0,400],
cafe:['Café',taza('#fffaf2',E(0,-52,25,6,'#7a4630',0))+VAPOR,'cafés',0,200],
te:['Té',taza('#8fd6cf',E(0,-52,25,6,'#d98a3c',0)+L('M12-52V-28','#fff',3)+R(5,-30,14,15,2,'#ffe27a',3))+VAPOR,'tés',0,200],
};
const TAZASUCIA=E(0,-2,46,9,'#fffaf2',4)+G('translate(0 -4) scale(.8)',taza('#fffaf2',E(0,-52,24,6,'#d9c2ae',0)+F('M-14-49C-6-45 8-45 14-49C10-46-8-46-14-49Z','#7a4630')))+[[-34,-6],[34,-5],[28,-9]].map(([x,y])=>C(x,y,3,MASA,0)).join('');
/* ---------- los batidos ---------- */
const hielo=P('M-30-40L-6-52L16-40L-8-28Z','#eefaff',3.5)+P('M-30-40L-8-28V0L-30-12Z','#cdeefb',3.5)+P('M16-40L-8-28V0L16-12Z','#b5e2f6',3.5)+G('translate(26 0) scale(.62)',P('M-26-40L0-52L26-40L0-28Z','#eefaff',5)+P('M-26-40L0-28V0L-26-12Z','#cdeefb',5)+P('M26-40L0-28V0L26-12Z','#b5e2f6',5));
const INGR={
fresa:['Fresas',NUEVOS.fresa[1]],platano:['Plátano',COMIDA.platano],leche:['Leche',COMIDA.leche],yogur:['Yogur',NUEVOS.yogur[1]],pina:['Piña',NUEVOS.pina[1]],naranja:['Naranja',NUEVOS.naranja[1]],
mango:['Mango',P('M-38-26C-40-52-10-66 12-60C36-54 42-28 28-12C12 6-34 4-38-26Z','#ffb23f')+F('M4-58C32-54 40-30 28-14C20-6 6-2-6-3C22-14 28-36 4-58Z','#f2705a',.75)+L('M8-60L12-72',MAD,5)+manch('#ffd98a',[-20,-36,6,9])],
arandanos:['Arándanos',[[-20,-16],[20,-16],[0,-44],[0,-17]].map(([x,y])=>C(x,y,17,'#5a68bd',4)+T(x,y-2,.62,'#323d8a',0)).join('')],
kiwi:['Kiwi',C(0,-32,32,'#a9794f')+C(0,-32,26,'#9ad455',0)+E(0,-32,8,10,'#f3f7d0',0)+[0,45,90,135,180,225,270,315].map(a=>G(`rotate(${a} 0 -32)`,E(0,-48,1.8,3.6,'#43203a',0))).join('')],
cacao:['Cacao',R(-28,-58,56,58,7,'#8a5a3c')+R(-32,-70,64,16,5,'#fff3dc',4)+R(-20,-44,40,28,4,'#fff3dc',3)+E(0,-30,8,11,'#7a4630',3)+L('M0-39V-21','#fff3dc',2)],
hielo:['Hielo',hielo],
miel:['Miel',P('M-30-48C-38-30-36-4-24 0H24C36-4 38-30 30-48Z','#f7b32f')+R(-30,-64,60,17,5,'#fff3dc',4)+R(-20,-34,40,20,4,'#fffaf2',3)+P(corazon(0,-24,.55),'#f7923a',0)],
};
// Cada receta: nombre, ingredientes en orden y color. Los niveles fáciles usan solo los primeros
const RECETAS=[
{n:'Nube rosa',i:['fresa','leche','platano','hielo'],c:'#f9a3c2'},
{n:'Isla tropical',i:['pina','mango','yogur','hielo'],c:'#ffc94f'},
{n:'Bosque morado',i:['arandanos','yogur','platano','miel'],c:'#a58ce0'},
{n:'Dragón verde',i:['kiwi','platano','leche','miel'],c:'#a6d767'},
{n:'Choco loco',i:['cacao','leche','platano','hielo'],c:'#b07a54'},
{n:'Sol naranja',i:['naranja','mango','yogur','hielo'],c:'#ffa54a'},
];
const TOPIN={
nata:['Nata',P('M-30-4C-42-20-24-32-20-32C-20-50 0-52 4-64C10-52 20-46 20-32C26-32 42-20 30-4C18 2-18 2-30-4Z','#fffdf8')],
virutas:['Virutas',[[-22,-10],[-6,-6],[14,-10],[26,-20],[-14,-26],[6,-24],[-26,-30],[18,-38],[-6,-42]].map(([x,y],i)=>L(`M${x-6} ${y}l12 ${i%2?6:-6}`,tinta('#f58ab0'),10)+L(`M${x-6} ${y}l12 ${i%2?6:-6}`,['#f58ab0','#ffd84d','#5ec4bb','#a57be0'][i%4],6)).join('')],
cereza:['Cereza',L('M0-34C2-52 10-60 22-66','#5da860',5)+C(0,-20,19,'#e23b4e')+C(-6,-26,4,'#fff',0)],
galleta:['Galleta',G('rotate(18 0 -30)',P('M-26-60H26L20-4C10 0-10 0-20-4Z','#d9a05f')+L('M-14-56L-10-8M4-56L4-6M20-56L14-8M-24-42H24M-21-24H21',osc('#d9a05f',.28),3))],
};
// Un batido servido: color, 'g' o 'p' (vaso grande o pequeño) y lo que lleva encima. Con color '' sale el vaso vacío
const batido=(c,t='g',top='')=>{const h=t==='g'?112:72,a=t==='g'?31:27,b=t==='g'?21:20,cima=-h;
  return(c?L(`M8 ${cima+10}L20 ${cima-34}`,tinta('#e5396f'),9)+L(`M8 ${cima+10}L20 ${cima-34}`,'#ff7aa2',5):'')+P(`M${-a} ${cima}H${a}L${b} 0H${-b}Z`,'#eef9fd')+(c?F(`M${-a+4} ${cima+9}H${a-4}L${b-3}-4H${-b+3}Z`,c):'')+L(`M${-a+9} ${cima+18}L${-b+5}-16`,'#fff',5,.75)
  +(top==='nata'?G(`translate(0 ${cima+8}) scale(.92)`,TOPIN.nata[1]):top==='virutas'?E(0,cima+4,a-3,9,cla(c,.4),4)+G(`translate(0 ${cima+6}) scale(.62 .4)`,TOPIN.virutas[1]):top==='cereza'?E(0,cima+4,a-3,8,cla(c,.4),4)+G(`translate(-6 ${cima+6}) scale(.8)`,TOPIN.cereza[1]):top==='galleta'?G(`translate(-12 ${cima+16}) scale(.8)`,TOPIN.galleta[1]):'')};
// La batidora. `dentro`: claves de INGR; con `c` ya está batido
const batidora=(dentro,c='')=>{const J='M-52-196H52L40-62H-40Z';
  return L('M52-176C84-172 80-98 46-96',tinta('#8fd6cf'),17)+L('M52-176C84-172 80-98 46-96','#8fd6cf',9)+P(J,'#eef9fd')
  +recorte(J,(c?F('M-60-150C-40-160-20-142 0-150C20-160 40-142 60-150V-50H-60Z',c)+C(-18,-122,6,cla(c,.5),0)+C(14,-104,5,cla(c,.5),0)+C(22,-132,4,cla(c,.5),0):dentro.map((k,i)=>G(`translate(${[-19,20,-15,19][i]} ${[-64,-68,-112,-114][i]}) scale(.6)`,INGR[k][1])).join('')))
  +P(J,'none',5,{l:tinta('#8fd6cf')})+L('M-40-184L-31-80','#fff',6,.8)+R(-58,-210,116,18,8,'#f58ab0')+R(-14,-222,28,14,5,'#f58ab0',4)+P('M-46-62H46L58 0H-58Z','#f58ab0')+C(0,-28,15,'#fffaf2',4)+C(0,-28,6,c?'#4fae62':'#f7c531',0)};
/* ---------- las mesas ---------- */
const MANTEL={rosa:['rosa','#f9a3c2'],azul:['azul','#7cb8ec'],amarillo:['amarillo','#ffd84d'],verde:['verde','#8fd08a']};
// Una mesa vista de frente, con quien se sienta detrás. `gente` es el dibujo de la persona, con los pies en 0,0 y a escala .4
const mesa=(gente,m,num,cosas)=>`<g>${gente}</g>`+R(-13,-150,26,60,4,'#a9744a')+E(0,-172,118,27,'#c98f62')+P('M-104-176C-60-158 60-158 104-176L96-128C82-136 74-116 58-122C42-128 34-110 14-116C-6-122-14-108-34-116C-52-122-60-110-74-120C-84-126-92-122-96-128Z',MANTEL[m][1])+E(0,-178,104,20,MANTEL[m][1])+cosas+C(0,-138,17,'#fffaf2',4,'#43203a')+`<text y="-130" ${TX} font-size="24" fill="#43203a">${num}</text>`;
const enMesa=l=>l.map((g,i)=>G(`translate(${(i-(l.length-1)/2)*(l.length>3?46:56)} -170) scale(${l.length>3?.55:.66})`,g)).join('');
const bandeja=l=>E(0,4,130,20,'#a9744a')+E(0,-1,118,14,'#d9a878',3)+l.map((g,i)=>G(`translate(${(i-(l.length-1)/2)*54} 2) scale(.68)`,g)).join('');
return{COLOR,TIPO,pieza,nomPieza,CARTA,INGR,RECETAS,TOPIN,batido,batidora,MANTEL,mesa,enMesa,bandeja,TAZASUCIA,VAPOR,taza,TX};
})();
