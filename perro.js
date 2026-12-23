// El perro por piezas. Origen en el centro de la base, mirando a la izquierda. La cabeza tiene su propio origen.
const cuerpoRiz=[[-62,-44],[-66,-76],[-40,-98],[-6,-102],[30,-102],[64,-98],[92,-78],[94,-48],[70,-32],[40,-30],[10,-28],[-20,-30],[-62,-44]];
const cabRiz=[[-52,30],[-62,6],[-58,-20],[-40,-42],[-14,-54],[14,-54],[40,-42],[58,-20],[62,6],[52,30],[30,46],[0,52],[-30,46],[-52,30]];
const durmRiz=[[-70,-14],[-60,-54],[-30,-74],[10,-80],[50,-72],[84,-50],[94,-20],[70,-4],[30,-2],[-20,-2],[-70,-14]];
const LISO={cuerpo:'M-62-44C-74-84-46-104-6-103H50C84-103 98-80 95-52C92-34 70-29 40-29H-20C-44-28-58-32-62-44Z',cab:'M-60 6C-64-38-32-56 0-56C32-56 64-38 60 6C56 40 28 52 0 52C-28 52-56 40-60 6Z',durm:'M-70-14C-72-58-30-80 10-80C56-80 96-54 94-22C90-2 60-1 30-1H-20C-44-1-66-2-70-14Z'};
const RIZ={cuerpo:nube(cuerpoRiz),cab:nube(cabRiz),durm:nube(durmRiz)};
const manch=(c,...l)=>l.map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b||a}" fill="${c}"/>`).join('');
const PELAJE={
rizado:{n:'Rizado',d:RIZ},
liso:{n:'Liso',d:LISO},
manchas:{n:'Con manchas',d:LISO,cu:()=>manch('#a56a43',[60,-90,30,24],[0,-60,20,15],[-54,-74,14,18]),ca:()=>manch('#a56a43',[29,-8,25,28])},
dalmata:{n:'Lunares',d:LISO,cu:()=>manch('#3b3546',[-30,-84,8],[-8,-56,7],[14,-86,9],[36,-60,8],[58,-86,7],[74,-58,9],[-48,-56,6],[50,-40,5]),ca:()=>manch('#3b3546',[-38,-28,7],[8,-42,8],[40,-26,6],[46,14,6],[-46,20,5])},
husky:{n:'Husky',d:LISO,cu:c=>F('M-70-28C-30-60 40-56 100-34V-20H-70Z','#fffaf2'),ca:()=>F('M-64 60V6C-52-14-40-22-26-18C-14-16-6-6 0-24C6-6 14-16 26-18C40-22 52-14 64 6V60Z','#fffaf2')},
estrellas:{n:'De estrellas',d:RIZ,cu:c=>[[-34,-76],[4,-54],[34,-84],[70,-62]].map(([x,y])=>T(x,y,1.1,'#fff3a8',.8)).join(''),ca:()=>T(0,-34,1.1,'#fff3a8',.8)},
};
const OREJAS={
caidas:{n:'Caídas',a:c=>espejo0(P('M-52-34C-86-36-92 6-84 34C-78 50-58 48-52 32C-46 10-44-14-52-34Z',c))},
punta:{n:'De punta',a:c=>espejo0(P('M-54-14C-66-50-66-76-56-92C-36-84-18-66-12-46Z',c)+P('M-48-32C-54-52-54-66-50-76C-38-70-28-60-24-50Z','#f7b5c0',3))},
largas:{n:'Largas',a:c=>espejo0(P('M-46-40C-84-44-96 0-96 40C-96 74-70 86-58 66C-46 44-44-6-46-40Z',c)+L('M-70-14C-80 10-80 34-76 54',osc(c,.35),4,.5))},
redondas:{n:'Redondas',a:c=>espejo0(C(-46,-46,24,c,5)+C(-46,-46,12,cla(c,.4),0))},
pompon:{n:'Con pompón',a:c=>espejo0(P('M-52-34C-74-38-82-14-78 8H-52C-46-6-46-20-52-34Z',c)+P(nube([[-92,34],[-94,12],[-78,0],[-58,2],[-46,18],[-52,38],[-72,48],[-92,34]]),c))},
};
const COLA={
normal:{n:'Normal',f:c=>P('M78-86C96-92 98-118 114-128C128-132 134-116 126-104C118-86 104-68 84-62Z',c)},
pompon:{n:'Con pompón',f:c=>L('M82-76C96-84 104-98 108-112',tinta(c),17)+L('M82-76C96-84 104-98 108-112',c,8)+P(nube([[92,-120],[92,-142],[108,-156],[128,-152],[138,-134],[130,-116],[110,-108],[92,-120]]),c)},
zorro:{n:'De zorro',f:c=>{const d='M76-70C96-58 126-70 134-100C140-126 134-150 120-164C112-146 88-136 84-112C82-100 80-86 76-70Z';return P(d,c)+recorte(d,F('M80-126L144-116V-170H80Z','#fffaf2'))+P(d,'none',5,{l:tinta(c)})}},
corta:{n:'Cortita',f:c=>P(nube([[84,-92],[92,-108],[110,-106],[116,-90],[104,-76],[84,-78],[84,-92]]),c)},
rizo:{n:'En espiral',f:c=>L('M82-78C112-74 134-94 126-116C118-134 94-128 98-112C102-102 114-106 112-114',tinta(c),20)+L('M82-78C112-74 134-94 126-116C118-134 94-128 98-112C102-102 114-106 112-114',c,11)},
};
const iris=(c,f)=>espejo0(f)+'';
const bri=[-29,21].map(x=>C(x,-8,4.4,'#fff',0)).join('')+C(-21,2,2,'#fff',0)+C(29,2,2,'#fff',0);
const DOJOS={
boton:{n:'Botones',f:c=>espejo0(C(-25,-3,11,mix(c,'#2b1a1e',.62),0))+bri},
grandes:{n:'Grandes',f:c=>espejo0(C(-26,-4,17,'#fff',4,'#3b2a24')+C(-25,-3,12,c,0)+C(-25,-3,6.5,'#2b1a1e',0))+[-31,19].map(x=>C(x,-10,4.6,'#fff',0)).join('')},
pestanas:{n:'Con pestañas',f:c=>DOJOS.boton.f(c)+espejo0(L('M-36-9L-46-14M-34-14L-42-22M-28-17L-32-26','#2b1a1e',4))},
sueno:{n:'Con sueño',f:c=>espejo0(P('M-38 4C-34-4-22-9-13-8C-8 4-16 13-25 13C-32 13-38 10-38 4Z',mix(c,'#2b1a1e',.5),4,{l:'#2b1a1e'}))+[-30,20].map(x=>C(x,2,3,'#fff',0)).join('')},
estrella:{n:'Estrellas',f:c=>espejo0(T(-25,-3,1.7,c,1.6))+[-29,21].map(x=>C(x,-7,3,'#fff',0)).join('')},
corazon:{n:'Corazones',f:c=>espejo0(P(corazon(-25,-3,.95),c,3))+[-31,19].map(x=>C(x,-8,3,'#fff',0)).join('')},
};
const nariz=P('M-10 12C-6 7 6 7 10 12C8 20 4 23 0 23C-4 23-8 20-10 12Z','#3b2a24',0)+E(-3,13,3,1.8,'#fff',0), morro=L('M0 23V31M-13 29Q-7 36 0 31Q7 36 13 29','#3b2a24',4);
const DCARA={
lengua:{n:'Lengua fuera',f:()=>P('M-7 32H7V42C7 52-7 52-7 42Z','#f58aa5',3)+morro},
sonrisa:{n:'Sonrisa',f:()=>L('M0 23V30M-20 26C-14 42 14 42 20 26','#3b2a24',4)},
risa:{n:'Boca abierta',f:()=>P('M-17 28C-8 32 8 32 17 28C16 46 8 52 0 52C-8 52-16 46-17 28Z','#a8344a',4)+F('M-9 45C-5 38 5 38 9 45C5 51-5 51-9 45Z','#f58aa5')},
hueso:{n:'Con un hueso',f:()=>morro+G('translate(0 40) rotate(-8)',P('M-26-5H26C28-14 42-12 40-3C46 2 40 13 32 10C30 12 27 9 26 6H-26C-28 14-42 12-40 3C-46-2-40-13-32-10C-30-12-27-9-26-5Z','#fffaf2',4,{l:'#7a6a60'}))},
bigote:{n:'Con bigote',f:()=>L('M-8 40Q0 45 8 40','#3b2a24',4)+P('M0 24C-10 20-24 22-34 34C-22 38-8 36 0 29C8 36 22 38 34 34C24 22 10 20 0 24Z','#5a3a24',3)},
timido:{n:'Tímido',f:()=>L('M-7 32Q0 27 7 32','#3b2a24',4)},
};
const DCOLLAR={nada:NADA,
liso:{n:'Con chapa',f:c=>R(-104,-92,84,16,8,c,4),g:()=>C(-62,-70,10,'#f7d25c',4)},
panuelo:{n:'Pañuelo',f:c=>R(-104,-92,84,14,7,c,4),g:c=>P('M-100-80C-80-72-44-72-24-80L-60-34Z',c,4)+[[-74,-68],[-50,-68],[-62,-54]].map(([x,y])=>C(x,y,4,'#fff',0)).join('')},
pajarita:{n:'Pajarita',f:c=>R(-104,-90,84,12,6,osc(c,.15),4),g:c=>G('translate(-62 -72) scale(.4) translate(-448 -124)',lazo(c))},
flores:{n:'De flores',f:()=>'',g:c=>[-98,-80,-62,-44,-26].map((x,i)=>flor(x,-74+[-8,0,3,0,-8][i],1.05,i%2?cla(c,.4):c)).join('')},
cascabel:{n:'Cascabel',f:c=>R(-104,-92,84,16,8,c,4),g:()=>C(-62,-68,13,'#f7d25c',4)+L('M-74-68H-50M-62-66V-58','#7a5a12',3.5)},
};
// La ropa se recorta con la silueta del cuerpo
const abrigo=(d,c,dib='',x0=-46,x1=58)=>{const f=`M${x0}-130H${x1}V0H${x0}Z`;return recorte(d,F(f,c)+recorte(f,dib)+L(`M${x0}-120C${x0-6}-80 ${x0-6}-50 ${x0}-10M${x1}-120C${x1+6}-80 ${x1+6}-50 ${x1}-10`,tinta(c),5))+recorte(f,`<path d="${d}" fill="none" stroke="${tinta(c)}" stroke-width="5"/>`)};
const manguitas=c=>[-44,-12].map(x=>R(x-17,-48,34,24,8,c,4.5)).join('');
const ROPA={nada:NADA,
jersey:{n:'Jersey',m:manguitas,f:(c,d)=>abrigo(d,c,[-30,-6,18,42].map(x=>L(`M${x}-120V-10`,'#fff',9)).join(''))},
chubasquero:{n:'Chubasquero',m:manguitas,f:(c,d)=>abrigo(d,c,F('M-40-96C-20-104 20-104 50-98V-88C20-94-20-94-40-86Z','#fff',.5)+R(0,-66,30,22,4,osc(c,.1),3))},
futbol:{n:'De fútbol',equipo:1,m:manguitas,f:(c,d,k,inv)=>abrigo(d,c,[-34,-2,30].map(x=>`<rect x="${x}" y="-120" width="15" height="120" fill="${k.c2}"/>`).join(''))+G(`translate(6 -52)${inv?' scale(-1 1)':''}`,`<text text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="40" fill="#fff" stroke="#33203a" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${k.num}</text>`)},
capa:{n:'Capa',m:()=>'',f:c=>P('M-58-88C-20-112 40-116 84-124C110-108 130-84 140-54C120-60 108-52 98-44C84-54 70-50 58-42C44-54 28-50 16-42C-10-60-40-62-58-88Z',c)+T(52,-82,2,'#ffe27a')},
tutu:{n:'Tutú',m:()=>'',f:c=>[[8,.35],[0,0]].map(([x,t])=>P(nube([[22,-108],[46,-128+x/2],[72+x,-118],[86+x,-96],[88+x,-70],[84+x,-44],[70+x,-22],[44,-12-x/2],[22,-26]]),t?osc(c,.15):cla(c,.25),4)).join('')+L('M30-92C48-100 60-104 70-106M32-70H80M30-46C48-38 58-34 70-32',osc(c,.3),3,.6)+estrella(56,-86,9,'#fff')+estrella(62,-52,9,'#fff')+R(14,-110,16,86,7,c,4)},
alas:{n:'Alas',m:()=>'',f:c=>P('M-6-92C-20-140 10-176 60-178C64-164 58-154 50-150C64-146 66-134 54-128C64-122 60-108 46-106C34-92 10-86-6-92Z',c)+L('M50-150C36-150 22-144 12-134M54-128C40-130 28-126 18-118',osc(c,.4),4,.6)},
};
const GORRO={nada:NADA,
lazo:{n:'Lazo',f:c=>G('translate(26 -54) rotate(16) scale(.42) translate(-448 -124)',lazo(c))},
navidad:{n:'Papá Noel',f:c=>P('M-46-36C-44-78-10-108 34-104C58-100 74-84 76-62C66-72 56-74 48-72C50-58 48-46 44-36Z',c)+C(76,-54,13,'#fff',4,'#8f8794')+P(nube([[-58,-26],[-56,-44],[-34,-52],[-8,-55],[18,-54],[42,-48],[58,-34],[48,-22],[22,-32],[-6,-34],[-34,-32],[-58,-26]]),'#fff',4,{l:'#8f8794'})},
reno:{n:'Cuernos de reno',f:()=>espejo0(L('M-26-48C-30-70-36-84-46-100M-34-74L-58-80M-40-88L-34-106',tinta('#a56a43'),14)+L('M-26-48C-30-70-36-84-46-100M-34-74L-58-80M-40-88L-34-106','#b9824f',7))},
lana:{n:'Gorro de lana',f:c=>C(0,-100,14,cla(c,.45),4)+P('M-50-34C-52-104 52-104 50-34Z',c)+P('M-58-42C-30-58 30-58 58-42L56-20C28-36-28-36-56-20Z',cla(c,.25))},
gorra:{n:'Gorra',f:c=>P('M-48-36C-50-100 50-100 48-36C20-48-20-48-48-36Z',c)+P('M-44-42C-70-46-92-38-98-26C-80-22-56-26-36-34Z',osc(c,.12))+T(4,-66,1.2,'#fff')},
corona:{n:'Corona',f:c=>P('M-30-46L-38-92L-16-72L0-100L16-72L38-92L30-46C12-54-12-54-30-46Z',c)+C(0,-66,6,'#e5396f',3)},
flor:{n:'Flor',f:c=>flor(34,-44,2.1,c)},
};
const DGAFAS={nada:NADA,
sol:{n:'De sol',f:c=>L('M-8-6H8',c,8)+espejo0(P('M-48-18H-6C-4 6-14 18-28 18C-42 18-50 4-48-18Z','#33243a',6,{l:c})+L('M-38-10L-30 0','#fff',4,.6))},
redondas:{n:'Redondas',f:c=>L('M-6-4H6',c,6)+espejo0(`<circle cx="-26" cy="-3" r="21" fill="#fff" fill-opacity=".2" stroke="${tinta(c)}" stroke-width="10"/><circle cx="-26" cy="-3" r="21" fill="none" stroke="${c}" stroke-width="5"/>`)},
corazon:{n:'Corazón',f:c=>L('M-6-6H6',c,7)+espejo0(P(corazon(-27,-3,1.35),'#b3264f',6,{l:c}))},
};
const PERRO={pelaje:PELAJE,orejas:OREJAS,cola:COLA,ojos:DOJOS,dcara:DCARA,dcollar:DCOLLAR,ropa:ROPA,gorro:GORRO,dgafas:DGAFAS};
const PERRO0={nombre:'',voz:'medio',num:10,c2:'#ffffff',pelaje:['rizado','#fbf0dc'],orejas:['caidas','#c89468'],cola:['normal','#fbf0dc'],ojos:['boton','#5a3a24'],dcara:['lengua',''],dcollar:['liso','#e23b4e'],ropa:['nada','#3f9fe0'],gorro:['nada','#e23b4e'],dgafas:['nada','#3b3546']};
const PZ=k=>PIEZAS[k]||PERRO[k];
function perro(k,dormido){
  const [pi,p]=k.pelaje,A=PELAJE[pi],z=(t,...a)=>PERRO[t][k[t][0]].f(k[t][1],...a),bajo=dormido?A.d.durm:A.d.cuerpo;
  const cabeza=G(dormido?'translate(-62 -84)':'translate(-62 -128)',OREJAS[k.orejas[0]].a(k.orejas[1])+P(A.d.cab,p)+(A.ca?recorte(A.d.cab,A.ca(p)):'')+E(0,24,28,20,'#fffaf0',0)
   +(dormido?L('M-34 0Q-24 9-14 0M14 0Q24 9 34 0','#3b2a24',5):z('ojos'))+espejo0(E(-40,16,9,6,'#f7a8a8',0))+nariz+(dormido?L('M-8 31Q0 36 8 31','#3b2a24',4):z('dcara'))+(dormido?'':z('dgafas')+z('gorro')));
  const cu=P(bajo,p)+(A.cu?recorte(bajo,A.cu(p)):''),co=DCOLLAR[k.dcollar[0]];
  if(dormido)return G('translate(6 34)',z('cola'))+cu+E(-20,-10,26,11,p,4)+cabeza;
  const patas=[-44,-12,44,76].map((x,i)=>R(x-15,-46,30,46,13,i%2?p:osc(p,.1),4.5)).join('');
  const RO=ROPA[k.ropa[0]];
  return `<g class="cola">${z('cola')}</g>`+patas+(RO.m?RO.m(k.ropa[1]):'')+cu+z('ropa',bajo,k,k.dir<0)+(co.nada?'':co.f(k.dcollar[1]))+cabeza+(co.g?co.g(k.dcollar[1]):'');
}
const perroDir=(k,d)=>k.dir<0?G('scale(-1 1)',perro(k,d)):perro(k,d);
const retratoPerro=(k,vb='-190 -330 380 370',cls='')=>`<svg viewBox="${vb}" role="img" aria-label="Perro"><g class="${cls}">${E(8,-2,96,12,'#3a1028',0).replace('/>',' opacity=".18"/>')}${perroDir(k)}</g></svg>`;
const DMARCO={pelaje:'-165 -200 320 215',ropa:'-165 -200 320 215',cola:'40 -180 120 130',dcollar:'-140 -140 160 120'};
const miniPerro=(t,i,c,k)=>PERRO[t][i].nada?miniatura('extra','nada',c,{piel:'#fff'}):`<svg viewBox="${DMARCO[t]||'-172 -250 220 190'}" aria-hidden="true">${perro({...k,dir:1,...(t==='gorro'||t==='dgafas'||t==='ojos'||t==='dcara'||t==='orejas'?{gorro:['nada',''],dgafas:['nada','']}:{}),[t]:[i,c]})}</svg>`;
