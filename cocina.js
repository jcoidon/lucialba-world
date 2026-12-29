// Habitaciones de la casa. Los muebles sin "hab" son del dormitorio.
const HABS={
dorm:{n:'Dormitorio',ico:'cama',vb:'-300 -320 600 330',c:'#e7d3f3',pos:{p0:[760,900],p1:[930,930],p2:[590,875],p3:[1105,880],perro:[480,985]}},
cocina:{n:'Cocina',ico:'nevera',vb:'-140 -520 280 530',c:'#fdf0c0',pared:'#fdeeb5',suelo:'#efb595',lados:['#b9e3d3','#fbd0b0'],losas:1,pos:{p0:[712,885],p1:[888,885],p2:[395,890],p3:[1200,890],perro:[480,988]}},
};
const PRONTO=['Salón','Cuarto de juegos','Cuarto de papá y mamá'];
/* ---------- comida ---------- */
const plato=(g,c='#fff')=>E(0,-7,48,11,c,4)+E(0,-10,34,6,osc(c,.08),0)+g;
const bol=(c,g)=>g+P('M-46-40H46C44-12 26 0 0 0C-26 0-44-12-46-40Z',c)+L('M-34-26C-30-16-24-10-16-8',cla(c,.5),4);
const COMIDA={
manzana:C(-1,-30,28,'#e8505b')+F('M-20-42C-16-50-8-52-4-50C-12-44-14-38-14-32C-20-32-22-38-20-42Z','#fff',.5)+L('M0-54C0-62 3-68 8-72',tinta(MAD),5)+P('M6-62C12-76 28-76 32-70C28-58 14-56 6-62Z','#6dbb74',3),
platano:P('M-38-52C-34-14 0 4 38-10C44-12 44-22 38-24C12-22-14-34-22-60C-26-66-38-62-38-52Z','#ffd84d')+L('M-28-44C-20-22 2-10 28-14',osc('#ffd84d',.25),4,.7)+P('M-38-54L-36-68L-24-68L-22-58Z','#8a6a3a',3),
leche:P('M-22 0V-62L-14-80H14L22-62V0Z','#f7fbff')+R(-12,-92,24,14,3,'#5fa8e0')+P('M-22-44H22V-18H-22Z','#5fa8e0',3)+P(corazon(0,-32,.55),'#fff',0),
queso:P('M-44-8V-34L30-58C42-50 46-40 44-8Z','#ffd25e')+P('M-44-34L30-58C42-50 46-42 44-34Z','#ffe59a',3)+C(-22,-20,6,osc('#ffd25e',.2),0)+C(8,-24,8,osc('#ffd25e',.2),0)+C(28,-14,5,osc('#ffd25e',.2),0),
huevo:P('M0-66C20-66 30-38 28-22C26-6 14 0 0 0C-14 0-26-6-28-22C-30-38-20-66 0-66Z','#fff1e0')+F('M-14-44C-12-52-6-56-2-56C-8-48-8-40-10-34C-16-36-16-40-14-44Z','#fff'),
zanahoria:G('rotate(-24 0 -20)',P('M34-34C44-22 40-6 30-4L-50-12C-54-14-54-18-50-20Z','#f7923a')+L('M6-26L2-18M22-28L18-16M-12-22L-16-15',osc('#f7923a',.25),4)+P('M34-30C48-48 60-46 60-38C70-34 66-24 58-24C64-14 52-8 38-12Z','#6dbb74',3)),
tomate:C(0,-28,28,'#ef4b3f')+F('M-20-38C-16-46-10-48-6-48C-12-40-14-36-14-30C-20-30-22-34-20-38Z','#fff',.5)+P('M0-54L-16-60L-8-48L-18-42L0-44L18-42L8-48L16-60Z','#5da860',3),
patata:P('M-34-20C-38-44-14-58 10-52C34-48 42-26 34-12C24 4-30 4-34-20Z','#d9a566')+C(-12,-34,3,osc('#d9a566',.35),0)+C(12,-22,3,osc('#d9a566',.35),0)+C(18,-40,2.5,osc('#d9a566',.35),0)+C(-16,-14,2.5,osc('#d9a566',.35),0),
arroz:P('M-28 0C-34-24-32-46-24-66H24C32-46 34-24 28 0Z','#f7f1e2')+P('M-26-66L-20-80L-8-72L0-82L8-72L20-80L26-66Z','#e5396f',3)+R(-20,-48,40,30,5,'#e5396f',3)+manch('#fff',[-8,-38,5,3],[7,-36,5,3],[0,-28,5,3]),
};
const PLATOS={
tortilla:plato(P('M-34-14V-24C-34-36 34-36 34-24V-14C34-6-34-6-34-14Z','#f5c443')+E(0,-26,34,9,'#ffd968',3)+manch('#d99a2e',[-12,-27,6,2.5],[10,-24,7,2.5],[2,-30,4,2])),
pizza:plato(P('M-38-12L30-26C40-20 42-10 36-6Z','#f3b95f')+P('M-34-14L28-28C34-24 36-16 32-13Z','#ffdf7a',3)+C(6,-19,5,'#e0453a',2)+C(24,-19,5,'#e0453a',2)+C(-10,-16,3.5,'#5da860',1.5)),
tortitas:plato([0,1,2].map(i=>P(`M-32-${10+i*11}C-32-${20+i*11} 32-${20+i*11} 32-${10+i*11}C32-${3+i*11}-32-${3+i*11}-32-${10+i*11}Z`,'#e9a95c',3.5)).join('')+F('M-22-42C-10-46 14-46 24-40C28-30 24-22 20-22C16-22 18-32 12-32C4-32 4-24-2-24C-8-24-6-34-14-34C-22-34-26-38-22-42Z','#9a4b22')+R(-7,-50,14,9,2,'#fff0a0',2.5)),
sopa:bol('#7cc0cc',E(0,-41,42,10,'#f7a24a',4)+manch('#ffd98a',[-14,-42,6,3],[12,-40,7,3])+manch('#6dbb74',[2,-44,4,2],[-24,-40,3,2])),
macedonia:bol('#f7a8c0',C(-22,-46,12,'#e8505b',3)+C(20,-46,12,'#8ccf6b',3)+P('M-10-44C-8-60 10-60 12-44Z','#ffe27a',3)+C(0,-46,8,'#f7923a',3)),
paella:P('M-60-22H60C58-6 40 0 0 0C-40 0-58-6-60-22Z','#4a4458')+E(0,-23,58,14,'#f5c443',4)+L('M-60-22C-72-26-72-16-58-14M60-22C72-26 72-16 58-14','#4a4458',6)+manch('#e0453a',[-26,-26,8,3],[22,-22,8,3])+manch('#5da860',[-6,-20,4,3],[6,-28,4,3],[36,-26,4,2.5],[-40,-22,4,2.5])+manch('#f7923a',[0,-24,5,3]),
arrozleche:bol('#c9b2ee',E(0,-41,42,10,'#fffaf0',4)+manch('#a86a3a',[-10,-42,3,1.6],[4,-44,3,1.6],[14,-40,3,1.6],[-20,-39,2.5,1.4])+L('M16-44L36-62','#a86a3a',6)),
potaje:bol('#8fd6cf',E(0,-41,42,10,ARCO,4)+estrella(-12,-42,7,'#fff')+estrella(14,-41,7,'#fff')),
tostada:plato(P('M-26-10V-36C-36-44-28-56-16-56H16C28-56 36-44 26-36V-10Z','#e9b06a')+P('M-18-16V-36C-24-42-18-48-12-48H12C18-48 24-42 18-36V-16Z','#ffe0a0',2.5)+P(corazon(0,-30,.6),'#e5396f',0)),
batido:P('M-22-64H22L16 0H-16Z','#f9b6cb')+E(0,-64,24,7,'#fff',3)+C(-8,-72,11,'#fff',3)+C(9,-72,11,'#fff',3)+C(0,-82,10,'#fff',3)+C(2,-94,6,'#e8505b',3)+L('M14-76L26-110','#45b0b8',6),
helado:P('M-18-42H18L0 0Z','#e9b06a')+L('M-12-32L6-14M12-32L-6-14',osc('#e9b06a',.3),2.5)+C(-11,-52,16,'#f9b6cb')+C(12,-52,16,'#fff3c4')+C(0,-72,16,'#a8dcd4')+C(2,-90,6,'#e8505b',3),
};
const NCOM={manzana:'Manzana',platano:'Plátano',leche:'Leche',queso:'Queso',huevo:'Huevo',zanahoria:'Zanahoria',tomate:'Tomate',patata:'Patata',arroz:'Arroz',tortilla:'Tortilla de patatas',pizza:'Pizza',tortitas:'Tortitas',sopa:'Sopa de verduras',macedonia:'Macedonia',paella:'Paella',arrozleche:'Arroz con leche',potaje:'Potaje sorpresa',tostada:'Tostada',batido:'Batido',helado:'Helado'};
Object.assign(NJ,NCOM);
const RECETA=[['huevo','patata','tortilla'],['queso','tomate','pizza'],['leche','huevo','tortitas'],['zanahoria','patata','sopa'],['manzana','platano','macedonia'],['arroz','zanahoria','paella'],['arroz','leche','arrozleche']];
const guiso=(a,b)=>RECETA.find(r=>r.slice(0,2).includes(a)&&r.slice(0,2).includes(b)&&a!==b)?.[2]||'potaje';
const SUELTOS={}; // cosas que no salen de la caja de juguetes ni se comen
const cosa=k=>JUGUETES[k]||COMIDA[k]||PLATOS[k]||SUELTOS[k]||Objetos.dib(k);
const HUECO=Object.fromEntries(Object.keys(COMIDA).map((k,i)=>[k,[-62+i%3*62,[-372,-256,-140][i/3|0]]]));
for(const k in COMIDA)DEF[k]={x:0,y:0,en:'nevera',h:'cocina'};
for(const k in PLATOS)DEF[k]={g:1,h:'cocina'};

/* ---------- muebles de la cocina ---------- */
const ENC='#e0b084';
const modulo=(c,w,g='')=>R(-w/2+8,-14,w-16,14,2,osc(c,.45),3)+R(-w/2,-168,w,156,5,c)+g+R(-w/2-5,-188,w+10,24,6,ENC);
const tirador=(x,y,w=26)=>L(`M${x-w/2} ${y}H${x+w/2}`,tinta(MAD),11)+L(`M${x-w/2} ${y}H${x+w/2}`,'#e8c07a',5);
const puertas=(c,w,y=-154,h=130)=>espejo0(R(-w/2+10,y,w/2-14,h,5,cla(c,.18),4)+R(-w/2+22,y+12,w/2-38,h-24,4,c,3)+C(-14,y+h/2,5,'#e8c07a',3));
const taza=(x,y,c)=>G(`translate(${x} ${y})`,`<path d="M12-16C26-18 26-2 11-4" fill="none" stroke="${tinta(c)}" stroke-width="5"/>`+P('M-14-22H14L11 0H-11Z',c,3.5));
const tarro=(x,y,c,h=40)=>R(x-14,y-h,28,h,5,'#eef8fb',3.5,'#6d7f8c')+R(x-11,y-h*.65,22,h*.65-3,3,c,0)+R(x-15,y-h-8,30,11,3,MAD,3);
const plat=(x,y,r,c)=>C(x,y-r,r,'#fff',4,'#8a7f93')+C(x,y-r,r*.62,c,3);
Object.assign(MUEBLES,{
ventCocina:{hab:'cocina',vent:1,n:'Ventana',c:'#a8d4f5',x:700,y:560,s:'pared',w:200,f:(c,e)=>MUEBLES.ventana.f(c,e)+espejo0([-330,-290,-250,-210].map(y=>L(`M-176 ${y}C-150 ${y+6} -120 ${y+6} -100 ${y}`,'#fff',7,.45)).join('')+[-96,-56,-16].map(y=>L(`M-184 ${y}H-126`,'#fff',7,.45)).join(''))},
techoCocina:{hab:'cocina',n:'Lámpara de techo',c:'#ffd3dc',x:800,y:200,s:'techo',w:90,luz:[0,-10,560],f:(c,e,on)=>MUEBLES.techo.f(c,e,on)},
alfCocina:{hab:'cocina',alf:1,n:'Alfombra',c:'#8fd6cf',x:800,y:992,s:'suelo',w:330,f:c=>P('M-300-120H300L350 0H-350Z',PAPEL,5,{l:tinta(c)})+P('M-292-108H292L304-84H-304ZM-326-32H326L336-10H-336Z',c,0)+[-240,-160,-80,0,80,160,240].map((x,i)=>G(`translate(${x*1.12} -58) scale(1.5 1)`,flor(0,0,1.1,['#f58aa5','#f7c875','#8fd6cf'][i%3],'#fff'))).join('')},
platero:{hab:'cocina',n:'Estante de platos',c:'#e6b588',x:395,y:420,s:'pared',w:130,sup:[[-105,105,-110]],f:c=>espejo0(P('M-86 14V44L-62 14ZM-86-96V-66L-62-96Z',osc(c,.12),4))+R(-120,-110,240,17,5,c)+R(-120,0,240,17,5,c)+plat(-84,0,27,'#c9e6f5')+plat(-22,0,32,'#fbd3de')+[0,1,2,3].map(i=>E(62,-7-i*11,38,8,['#f7a8c0','#8fd6cf','#ffe27a','#c9b2ee'][i],3)).join('')},
tacero:{hab:'cocina',n:'Estante de tazas',c:'#e6b588',x:1010,y:400,s:'pared',w:130,sup:[[-105,105,-110]],f:c=>espejo0(P('M-86 14V44L-62 14ZM-86-96V-66L-62-96Z',osc(c,.12),4))+R(-120,-110,240,17,5,c)+R(-120,0,240,17,5,c)+tarro(-88,0,'#d9905a',46)+tarro(-46,0,'#8a5a3a',40)+tarro(-6,0,'#f7c875',46)+P('M34 0C22-14 26-40 52-42C80-40 82-14 70 0ZM78-30L96-44L90-18Z','#f9b6cb',4)+C(52,-46,6,'#f9b6cb',3)+[[-70,'#8fd6cf'],[-6,'#f7a8c0'],[58,'#ffe27a']].map(([x,k])=>L(`M${x} 16V26`,tinta(MAD),4)+taza(x,50,k)).join('')},
recetario:{hab:'cocina',n:'Recetario',c:'#f58a8a',x:1215,y:440,s:'pared',w:70,f:c=>R(-60,-160,120,160,8,c)+R(-46,-146,92,132,5,PAPEL,3)+G('translate(0 -86) scale(.95)',PLATOS.tortilla)+['M-30-60H30','M-30-46H30','M-30-32H14'].map(d=>L(d,'#c9b8a8',4)).join('')+C(0,-160,9,'#ffe27a',3)},
nevera:{hab:'cocina',n:'Nevera',c:'#f7a8c0',x:165,y:810,s:'suelo',w:130,f:(c,e,on,oc,est={})=>espejo0(R(-96,-14,26,14,3,osc(c,.5),3))+R(-118,-512,236,502,26,c)+(est.abierta
  ?R(-102,-496,204,472,14,'#f3fbff',4,tinta(c))+[-368,-252,-136].map(y=>R(-102,y,204,9,2,'#bfdfee',2.5,'#7fa6b8')).join('')+espejo0(R(-88,-110,82,66,8,'#d9eef7',3,'#7fa6b8'))+P('M-118-486L-196-506V-6L-118-26Z',osc(c,.12))+L('M-180-300V-240',tinta(MAD),12)+L('M-180-300V-240','#fff',6)
  :L('M-116-344H116',tinta(c),5)+L('M-88-420V-372M-88-316V-248',tinta(c),17)+L('M-88-420V-372M-88-316V-248','#fff',9)+F('M-92-484C-60-494 20-494 60-490C20-482-50-480-92-466Z','#fff',.45)+R(-24,-456,46,56,3,'#fff',2.5)+L('M-14-440H12M-14-428H12M-14-416H2','#9ab8d8',3)+T(68,-436,1.6,'#ffe27a')+P(corazon(64,-296,1),'#e5396f',3)+flor(12,-268,1.3,'#8fd6cf','#fff'))},
cajones:{hab:'cocina',n:'Cajonera',c:'#a9dccb',x:395,y:790,s:'suelo',w:115,sup:[[-85,85,-188]],f:c=>modulo(c,210,[-156,-108,-60].map(y=>R(-92,y,184,42,5,cla(c,.18),4)+tirador(0,y+21,40)).join(''))},
fregadero:{hab:'cocina',n:'Fregadero',c:'#fff6e6',x:615,y:790,s:'suelo',w:120,f:(c,e,on,oc,est={})=>L('M0-186V-236C0-264 40-264 40-240',tinta('#9fc3cf'),18)+L('M0-186V-236C0-264 40-264 40-240','#b7d8e2',10)+espejo0(L('M-34-190V-206M-46-208H-24',tinta('#9fc3cf'),12)+L('M-34-190V-206M-46-208H-24','#b7d8e2',6))+modulo(c,220,puertas(c,220,-104,82))+(est.agua?L('M40-236V-178','#8fd0f2',11)+C(24,-184,7,'#fff',2.5,'#8fd0f2')+C(56,-186,9,'#fff',2.5,'#8fd0f2'):'')+R(-86,-184,172,70,12,'#fffdf8')+L('M-72-172H72',osc('#fffdf8',.15),4)},
armarito:{hab:'cocina',n:'Armarito',c:'#a9dccb',x:825,y:790,s:'suelo',w:105,sup:[[-75,75,-188]],f:c=>modulo(c,190,R(-82,-156,164,38,5,cla(c,.18),4)+tirador(0,-137,40)+puertas(c,190,-110,88))},
fogones:{hab:'cocina',n:'Cocina',c:'#f58a8a',x:1025,y:790,s:'suelo',w:115,f:(c,e,on,oc,est={})=>{const n=(e.olla||[]).length;return R(-92,-14,184,14,2,osc(c,.45),3)+R(-100,-170,200,158,8,c)+R(-78,-112,156,82,10,est.fuego?'#ffb04d':'#5a4a58')+L('M-60-96L-34-50M-44-98L-26-66','#fff',5,.35)+L('M-70-124H70',tinta(c),12)+L('M-70-124H70','#fff',6)+[-66,-22,22,66].map(x=>C(x,-146,9,'#fff',3.5,tinta(c))).join('')+R(-108,-188,216,20,5,'#5a5464')
   +(est.fuego?[-34,-12,12,34].map(x=>P(`M${x-10}-190C${x-12}-204 ${x-2}-206 ${x}-216C${x+4}-206 ${x+12}-204 ${x+10}-190Z`,'#ff9a3c',0)).join(''):'')+(y=>R(-66,y-20,20,14,6,'#5a4a58')+R(46,y-20,20,14,6,'#5a4a58')+(n||est.fuego?[-26,0,26].map((x,i)=>C(x,y-66-(i%2)*8,13,['#ffe27a','#8ccf8b','#f7923a'][i],3)).join(''):'')+P(`M-54 ${y-62}H54L48 ${y}H-48Z`,'#ff8f7a')+F(`M-42 ${y-52}H-30L-28 ${y-12}H-36Z`,'#fff',.45)+(n||est.fuego?E(0,y-62,56,9,'none',0)+L(`M-54 ${y-62}H54`,tinta('#ff8f7a'),9):E(0,y-64,60,11,'#ffab99')+C(0,y-80,8,'#5a4a58',3))+(est.fuego?`<g class="vapor">${L(`M-20 ${y-96}C-34 ${y-112} -8 ${y-124} -20 ${y-142}M18 ${y-92}C4 ${y-110} 32 ${y-122} 18 ${y-142}`,'#fff',9,.85)}</g>`:''))(-194)}},
rincon:{hab:'cocina',n:'Mueble pequeño',c:'#fff6e6',x:1207,y:790,s:'suelo',w:85,sup:[[-55,55,-188]],f:c=>modulo(c,150,R(-64,-156,128,38,5,cla(c,.18),4)+tirador(0,-137,36)+puertas(c,150,-110,88))},
vajillero:{hab:'cocina',n:'Vajillero',c:'#fbe3c8',x:1430,y:810,s:'suelo',w:140,f:c=>R(-60,-560,58,40,5,'#f7a8c0')+R(-64,-568,66,15,4,'#fbbfd0')+R(8,-552,62,34,5,'#7cc0cc')+R(4,-560,70,15,4,'#98d4dc')+espejo0(R(-118,-18,24,18,3,osc(c,.35)))+R(-112,-508,224,310,7,c)+R(-122,-522,244,22,7,cla(c,.3))+espejo0(R(-100,-490,96,276,6,'#e4f4f7',4,tinta(c)))+[-400,-310].map(y=>R(-98,y,196,8,2,MAD,2.5)).join('')+taza(-66,-400,'#f7a8c0')+taza(-32,-400,'#ffe27a')+taza(34,-400,'#8fd6cf')+taza(70,-400,'#c9b2ee')+plat(-52,-310,24,'#c9e6f5')+plat(52,-310,24,'#fbd3de')+[0,1,2].map(i=>E(-52,-224-i*11,34,8,['#8fd6cf','#ffe27a','#f7a8c0'][i],3)+E(52,-224-i*11,34,8,['#f7a8c0','#c9b2ee','#8fd6cf'][i],3)).join('')+L('M0-490V-214',tinta(c),5)+C(-14,-350,5,'#e8c07a',3)+C(14,-350,5,'#e8c07a',3)+R(-126,-204,252,20,6,ENC)+R(-120,-184,240,166,6,c)+espejo0(R(-108,-172,102,38,5,cla(c,.3),4)+tirador(-57,-153,30))+puertas(c,232,-126,98)},
sillaIzq:{hab:'cocina',n:'Silla rosa',c:'#f7a8c0',x:590,y:940,s:'suelo',w:75,f:c=>MUEBLES.silla.f(c)},
sillaDer:{hab:'cocina',n:'Silla verde',c:'#a9dccb',x:1010,y:940,s:'suelo',w:75,f:c=>MUEBLES.silla.f(c)},
mesa:{hab:'cocina',n:'Mesa',c:'#9cc9f0',x:800,y:965,s:'suelo',w:200,sup:[[-165,165,-196]],f:c=>espejo0(P('M-150-176H-122L-128 0H-146Z',c))+R(-150,-180,300,24,4,c)+E(0,-184,196,30,MAD)+E(0,-190,196,28,cla(MAD,.3))},
cuenco:{hab:'cocina',n:'Cuenco del perro',c:'#8fd6cf',x:120,y:985,s:'suelo',w:80,f:(c,e)=>E(0,-6,84,14,PAPEL,3)+(e.cuenco?[[-26,-44],[-8,-50],[10,-48],[28,-44],[0,-42]].map(([x,y])=>C(x,y,10,'#a86a3a',3)).join(''):'')+P('M-46-40H46L60-6H-60Z',c)+(e.cuenco?'':E(0,-40,46,8,osc(c,.35),4))+G('translate(0 -20) scale(.62) translate(0 0)',P('M-26-5H26C28-14 42-12 40-3C46 2 40 13 32 10C30 12 27 9 26 6H-26C-28 14-42 12-40 3C-46-2-40-13-32-10C-30-12-27-9-26-5Z','#fff',0))},
/* de la tienda */
tostadora:{hab:'cocina',n:'Tostadora',c:'#9cc9f0',x:350,y:606,s:'pared',w:60,precio:1,vb:'-70 -110 140 120',f:(c,e,on,oc,est={})=>[-20,20].map(x=>R(x-15,est.tosta?-98:-78,30,34,8,'#e9b06a',4)).join('')+R(-54,-68,108,66,16,c)+F('M-42-56C-20-62 10-62 24-60C4-52-24-50-40-40Z','#fff',.5)+L('M46-48H60',tinta(c),9)+C(34,-22,7,'#fff',3)},
batidora:{hab:'cocina',n:'Batidora',c:'#f58a8a',x:1200,y:606,s:'pared',w:50,precio:1,vb:'-60 -160 120 170',f:(c,e,on,oc,est={})=>P('M-32-58L-38-138H38L32-58Z','#e8f6fa',5,{l:'#6d7f8c'})+P(`M-34-64L-37-${est.bate?118:100}C-14-${est.bate?108:104} 12-${est.bate?126:98} 37-${est.bate?114:100}L34-64Z`,'#f9b6cb',0)+R(-42,-152,84,18,6,c)+P('M-34-58H34L44 0H-44Z',c)+C(0,-26,11,'#fff',3.5)},
cuco:{hab:'cocina',n:'Reloj de pared',c:'#8fd6cf',x:1120,y:275,s:'pared',w:60,precio:1,vb:'-70 -140 140 150',f:c=>{const d=new Date(),m=d.getMinutes()*6,h=d.getHours()%12*30+m/12;return C(0,-65,60,c)+C(0,-65,46,'#fffdf6',4)+[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>G(`translate(0 -65) rotate(${a})`,L('M0-38V-33','#43203a',a%90?3:5))).join('')+G(`translate(0 -65) rotate(${h.toFixed(1)})`,L('M0 4V-20','#43203a',6))+G(`translate(0 -65) rotate(${m})`,L('M0 5V-31','#e5396f',4))+C(0,-65,4,'#43203a',0)}},
colgante:{hab:'cocina',n:'Planta colgante',c:'#d98a62',x:440,y:215,s:'pared',w:60,precio:1,vb:'-80 -190 160 240',f:c=>L('M0-190L-40-70M0-190L40-70M0-190V-70',tinta(MAD),4)+P('M-46-74H46L34-6H-34Z',c)+[[-50,20],[-24,44],[4,28],[30,48],[52,14]].map(([x,y])=>L(`M${x*.6}-74C${x}-90 ${x*1.2}-40 ${x} ${y-10}`,'#5da860',5)+[0,.35,.7].map(t=>E(x+(t?6:0),y-12-t*70,9,6,'#6dbb74',2.5,30)).join('')).join('')+espejo0(E(-20,-82,16,9,'#7cc887',3,20))},
carrito:{hab:'cocina',n:'Carrito de helados',c:'#f7a8c0',x:1290,y:985,s:'suelo',w:120,precio:1,vb:'-140 -330 280 340',f:c=>L('M-88-120V-262M88-120V-262',tinta(MAD),11)+L('M-88-120V-262M88-120V-262','#fff',5)+[-90,-54,-18,18,54].map((x,i)=>P(`M${x-10} -300H${x+46}L${x+40}-250C${x+34}-236 ${x+4}-236 ${x-4}-250Z`.replace(/M-100/,'M-112'),i%2?'#fff':c,4)).join('')+R(-108,-140,216,100,14,PAPEL,5,tinta(c))+R(-112,-152,224,20,8,c)+G('translate(-46 -56) scale(.75)',PLATOS.helado)+['#f9b6cb','#fff3c4','#a8dcd4'].map((k,i)=>C(14+i*30,-94,13,k,3)).join('')+espejo0(C(-62,-26,26,'#fff',5,tinta(c))+C(-62,-26,8,c,3))},
});
