// Armario que se abre, con ropa de verdad, y cajones y puertas del resto de la casa.
const COLR=['#f57fae','#e23b4e','#f58a2c','#f7c531','#4fae62','#45b0b8','#3f9fe0','#3f5fae','#8a5cc2','#a56a43','#f4efe8',ARCO];
// Base y escala con que se dibuja cada prenda suelta
const SUELTA={arriba:[836,.38],chaqueta:[850,.38],vestido:[946,.36],abajo:[1010,.38],calcetin:[1050,.62],zapatos:[1070,.66]};
function prenda(r){
  const [s,i,c]=r,[yb,k]=SUELTA[s];equipo={n:10,c2:'#ffffff'};let g=PIEZAS[s][i].v(c,false,'#f3d9c4')+(PIEZAS[s][i].encima?.(c,false)||''),b=yb;
  if(s==='calcetin')g=recorte(`M360 ${{tobillo:986,lunares:866,arcoiris:866}[i]||926}H536V1070H360Z`,g);
  if(s==='abajo'&&!/largo|pijama|chandal|campana|mallas|peto|Largo/.test(i))b=936;
  const an=s==='calcetin'||s==='zapatos'?88:100,al=s==='calcetin'||s==='zapatos'?70:96;
  return `<rect x="${-an/2}" y="${-al}" width="${an}" height="${al}" fill="#0000"/>`+G(`scale(${k}) translate(-448 ${-b})`,g)}
// Sitio de cada percha: 0-3 arriba, 4-6 en medio, 7-9 calcetines, 10-12 zapatos
const PERCHA=[[-100,-352,'p'],[-34,-352,'p'],[34,-352,'p'],[98,-330,'p'],[-84,-226,'p'],[0,-226,'p'],[84,-226,'p'],[-84,-104,'1'],[0,-104,'1'],[84,-104,'1'],[-84,-40,'2'],[0,-40,'2'],[84,-40,'2']];
const DEPERCHA=['arriba','arriba','chaqueta','vestido','abajo','abajo','abajo','calcetin','calcetin','calcetin','zapatos','zapatos','zapatos'];
const hondo=(x,y,w,h)=>R(x,y,w,h,5,osc(MAD,.5),4,tinta(MAD));
const cajonF=(c,y,ab,a)=>`<g data-a="${a}">${ab?R(-140,y+44,280,42,6,cla(c,.1)):R(-134,y,268,58,6,c)}${espejo0(C(-60,y+(ab?65:29),8,MAD,4))}</g>`;
Object.assign(MUEBLES.armario,{
a:(c,e,on,oc,est={})=>R(-110,-560,110,52,6,'#f7a8c0')+R(-116,-568,122,18,5,'#fbbfd0')+R(8,-552,110,44,6,'#7cc0cc')+R(2,-562,122,18,5,'#98d4dc')+espejo0(R(-140,-22,26,22,4,osc(MAD,.15)))+R(-150,-496,300,480,8,MAD)+R(-162,-512,324,24,7,cla(MAD,.15))
 +(est.armp?hondo(-134,-476,268,310)+L('M-128-456H128M-128-318H128',tinta('#cfd3dc'),9)+L('M-128-456H128M-128-318H128','#cfd3dc',4)+PERCHA.slice(0,7).map(([x],i)=>L(`M${x} ${i<4?-456:-318}V${i<4?-442:-304}M${x-22} ${i<4?-430:-292}L${x} ${i<4?-442:-304}L${x+22} ${i<4?-430:-292}`,'#cfd3dc',4)).join(''):'')
 +(est.arm1?hondo(-134,-156,268,70):'')+(est.arm2?hondo(-134,-90,268,66):''),
f:(c,e,on,oc,est={})=>(est.armp
  ?espejo0(P('M-134-476L-196-498V-148L-134-166Z',c)+L('M-184-484V-164',cla(c,.5),4,.7)+L('M-180-344V-300',tinta(MAD),11)+L('M-180-344V-300',cla(MAD,.2),5))+T(-165,-400,1.7,'#f7d25c')+P(corazon(165,-396,.9),'#f58aa5',3)
   +`<g data-a="probador">${R(-78,-212,156,40,18,'#e5396f',4)}<text y="-185" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="24" fill="#fff">Vestidor</text></g>`
  :R(-134,-476,131,310,6,c)+R(3,-476,131,310,6,c)+espejo0(L('M-18-340V-300',tinta(MAD),13)+L('M-18-340V-300',cla(MAD,.2),6)+L('M-122-462V-180',cla(c,.5),4,.7))+T(-70,-400,2.4,'#f7d25c')+P(corazon(74,-420,1.3),'#f58aa5',4)+flor(-84,-240,1.6,'#fff')+flor(80,-230,1.4,'#fff2a8','#f58aa5'))
 +cajonF(c,-156,est.arm1,'caj1')+cajonF(c,-90,est.arm2,'caj2'),
});
/* ---------- puertas y cajones que se abren en los demás muebles ---------- */
const abre2=(w,y,h,c,dentro)=>hondo(-w/2+10,y,w-20,h)+dentro+espejo0(P(`M${-w/2+10} ${y}L${-w/2-16} ${y-9}V${y+h+9}L${-w/2+10} ${y+h}Z`,cla(c,.18),4));
const olla=(x,y,c,k=1)=>G(`translate(${x} ${y}) scale(${k})`,R(-34,-28,68,28,7,c,4)+R(-40,-36,80,10,5,cla(c,.25),4)+C(0,-40,5,'#5a4a58',2.5)+L('M-34-20H-44M34-20H44',tinta(c),6));
const cubierto=x=>L(`M${x} -34V-6`,'#eef1f6',5)+E(x,-38,6,9,'#eef1f6',2.5);
const conAbierto=(k,f)=>{const viejo=MUEBLES[k].f;MUEBLES[k].abre=1;MUEBLES[k].f=(c,e,on,oc,est={})=>est['ab_'+k]?f(c,viejo(c,e,on,oc,est)):viejo(c,e,on,oc,est)};
conAbierto('mesilla',(c,v)=>v+hondo(-62,-150,124,46)+libros(-46,-112,['#f58aa5','#8fd6cf'],30)+G('translate(24 -112) rotate(-14)',R(-24,-14,34,13,4,'#f7c531',3.5)+P('M10-18H22V3H10Z','#5a5464',3))+R(-68,-118,136,42,5,cla(c,.15))+C(0,-97,8,MAD,4));
conAbierto('cajones',(c,v)=>v+hondo(-92,-156,184,46)+G('translate(0 -106)',[-70,-50,-30].map(cubierto).join('')+[-6,14,34].map(x=>L(`M${x} -40V-6M${x-6} -44V-32M${x+6} -44V-32M${x-6} -32H${x+6}`,'#eef1f6',4)).join('')+[58,74].map(x=>P(`M${x-4}-6V-40C${x+8}-36 ${x+6}-20 ${x+4}-6Z`,'#eef1f6',2.5)).join(''))+R(-98,-124,196,44,5,cla(c,.25),4)+tirador(0,-102,40));
conAbierto('armarito',(c,v)=>v+abre2(190,-110,88,c,olla(-34,-26,'#f58a8a')+olla(42,-26,'#7cc0cc',.8)+olla(-34,-66,'#f7c875',.7)));
conAbierto('rincon',(c,v)=>v+abre2(150,-110,88,c,tarro(-34,-26,'#c98f62',44)+tarro(2,-26,'#f58aa5',36)+tarro(38,-26,'#8ccf8b',44)));
conAbierto('fregadero',(c,v)=>v+abre2(220,-104,82,c,[['#8fd6cf',-54],['#f7c875',-14],['#f58aa5',26]].map(([k,x])=>P(`M${x-13} -26V-58H${x-6}V-70H${x+6}V-58H${x+13}V-26Z`,k,3.5)+R(x-9,-78,18,9,3,'#fff',3)).join('')+P('M52-26V-50C60-60 78-60 84-50V-26Z','#ffe27a',3.5)));
conAbierto('vajillero',(c,v)=>v+abre2(232,-126,98,c,[0,1,2,3].map(i=>E(-52,-36-i*12,38,8,['#8fd6cf','#ffe27a','#f7a8c0','#c9b2ee'][i],3)).join('')+olla(46,-28,'#a9dccb')+taza(26,-74,'#f58aa5')+taza(66,-74,'#7cc0cc')));
conAbierto('tele',(c,v)=>v+[-1,1].map(s=>hondo(s<0?-142:52,-96,90,72)+libros(s<0?-128:66,-30,s<0?['#f58aa5','#8fd6cf','#f7c875','#c5a6e6']:['#6fb1e0','#f2996e','#8ccf8b'],50)).join(''));
// En el fregadero y la tele se toca abajo para abrir las puertas; arriba siguen el grifo y la pantalla
for(const[k,x,y,w,h]of[['fregadero',-105,-108,210,96],['tele',-150,-108,300,96]]){const v=MUEBLES[k].f;MUEBLES[k].f=(...a)=>v(...a)+`<rect data-a="puertas" x="${x}" y="${y}" width="${w}" height="${h}" fill="#0000"/>`}
