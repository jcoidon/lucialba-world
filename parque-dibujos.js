// Los dibujos del parque: carteles de madera, tesoros de la arena, balones, canasta, dianas y lo del monopatín.
const PARQUE_D=(()=>{
const{tubo}=GIMNASIO.ut,TX='font-family="Fredoka,sans-serif" font-weight="600" text-anchor="middle"';
/* ---------- cartel de madera; (x,y) es el centro de la tabla y `lado` es -1 (izquierda) o 1 (derecha) ---------- */
const cartel=(x,y,t,lado,w=t.length*12+78)=>{const a=w/2,f=`M${-a}-27H${a-26}L${a+8} 0L${a-26} 27H${-a}Q${-a-5} 0 ${-a}-27Z`;
  return G(`translate(${x} ${y})`,G(lado<0?'scale(-1 1)':'',P(f,'#dfa56c',4,{l:'#5e3a22'})+L(`M${-a+12}-15H${a-70}M${a-60}-13H${a-34}M${-a+30} 17H${a-40}`,'#a96f40',2.4,.6)+C(-a+13,0,3.4,'#7a4f36',0))+`<text x="${lado*4}" y="8" ${TX} font-size="23" fill="#3b1f10">${lado<0?'← ':''}${t}${lado>0?' →':''}</text>`)};
const poste=(x,y,h)=>R(x-9,y,18,h,4,'#b97c4c',4,'#5e3a22')+L(`M${x-2} ${y+12}V${y+h-8}`,'#8f5b34',2.4,.6);
/* ---------- tesoros: el origen es el centro y miden unos 60 x 60 ---------- */
const concha=c=>P('M-8 26H8L12 16C34 12 38-10 26-22C14-34-14-34-26-22C-38-10-34 12-12 16Z',c,4)+L('M0 14V-26M-5 14L-17-22M5 14L17-22M-9 13L-28-10M9 13L28-10',osc(c,.25),3);
const caracola=c=>P('M-26 14C-32-16-8-32 12-26C32-20 34 4 18 16L30 28C8 32-20 32-26 14Z',c,4)+L('M20 14C28-2 18-18 2-18C-14-17-18 0-8 8C2 14 12 6 8-2C5-8-3-7-3-1',osc(c,.3),3.6);
const estrellaM=c=>P('M0-32C6-32 8-14 12-11C16-9 32-12 33-6C34 0 19 7 18 12C17 17 26 28 21 32C16 35 5 23 0 23C-5 23-16 35-21 32C-26 28-17 17-18 12C-19 7-34 0-33-6C-32-12-16-9-12-11C-8-14-6-32 0-32Z',c,4)+[[0,-18],[0,-3],[-17,-4],[17,-4],[-11,17],[11,17]].map(([x,y])=>C(x,y,2.8,cla(c,.6),0)).join('');
const TESOROS={
rosa:['Concha rosa','conchas rosas',concha('#f79bb5'),'azul'],azul:['Concha azul','conchas azules',concha('#7cc3ee'),'rosa'],
naranja:['Estrella naranja','estrellas naranjas',estrellaM('#f7923a'),'morada'],morada:['Estrella morada','estrellas moradas',estrellaM('#a884dc'),'naranja'],
caracola:['Caracola','caracolas',caracola('#f3c893'),'verdosa'],verdosa:['Caracola verde','caracolas verdes',caracola('#8fd0a8'),'caracola'],
cubito:['Molde de cubo','moldes de cubo',P('M-24-20H24L17 28H-17Z','#e8505b',4)+R(-28,-28,56,12,5,cla('#e8505b',.25),4)+T(0,6,1.1,'#fff',0),'castillo'],
castillo:['Molde de castillo','moldes de castillo',P('M-28 28V-22H-17V-12H-7V-22H7V-12H17V-22H28V28Z','#5fbf76',4)+P('M-8 28V12C-8 2 8 2 8 12V28Z',osc('#5fbf76',.25),3),'cubito'],
pez:['Molde de pez','moldes de pez',P('M-30 0C-18-24 10-24 18-3L31-17V19L18 5C10 26-18 24-30 0Z','#ffd23f',4)+C(-14,-4,4,'#43203a',0)+L('M-2-11Q6 1-2 13',osc('#ffd23f',.25),3),null],
};
// Lo que también aparece al cavar y no es un tesoro
const NADA_={piedra:['Una piedra',P('M-24 12C-32-10-12-24 4-22C22-20 32 0 24 14C10 22-12 22-24 12Z','#aeb0b4',4)+L('M-10-10Q-2-16 8-12','#fff',3,.6)],palo:['Un palito',G('rotate(-24)',R(-32,-5,64,10,5,'#a9744a',4)+L('M8-4L16-18','#7a4f36',5))],hojita:['Una hoja',G('rotate(30)',P('M0 30C-26 12-22-18 0-32C22-18 26 12 0 30Z','#9ac96c',4)+L('M0 34V-20',osc('#9ac96c',.3),3))]};
const bandera=G('scale(.9)',L('M-10 28V-30',tinta('#fff'),8)+L('M-10 28V-30','#fff',4)+P('M-8-30L26-18L-8-4Z','#e5396f',3.5));
const pala=G('rotate(38)',R(-4,-46,8,46,4,'#f7c531',3.5)+R(-13,-54,26,10,5,'#f7c531',3.5)+P('M-14-4H14V14C14 30-14 30-14 14Z','#e8505b',4));
/* ---------- deportes ---------- */
const balonC=r=>C(0,0,r,'#f08a3c',r/6)+L(`M${-r} 0H${r}M0 ${-r}V${r}M${-r*.72} ${-r*.7}Q${-r*.15} 0 ${-r*.72} ${r*.7}M${r*.72} ${-r*.7}Q${r*.15} 0 ${r*.72} ${r*.7}`,'#7a3614',r/8);
const pent=(x,y,r,g=0)=>`<path d="M${[0,1,2,3,4].map(i=>{const a=(i*72+g-90)*Math.PI/180;return`${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)}`}).join('L')}Z" fill="#3b2f45"/>`;
const balonF=r=>C(0,0,r,'#fff',r/6,'#3b2f45')+pent(0,0,r*.4)+[0,1,2,3,4].map(i=>{const a=(i*72-90)*Math.PI/180,x=Math.cos(a),y=Math.sin(a);return L(`M${x*r*.4} ${y*r*.4}L${x*r*.72} ${y*r*.72}`,'#3b2f45',r/9)+pent(x*r*.82,y*r*.82,r*.2,i*72+180)}).join('');
// La canasta: (0,0) es el centro del aro. `w`, medio ancho del aro
const tablero=w=>tubo(`M${w+62} 300V-20Q${w+62}-44 ${w+38}-44`,'#5fb3a8',13)+R(w+10,-104,14,112,4,'#fffaf0',4)+R(w+10,-56,14,34,2,'#e8705a',3)+L(`M${w-2} 0H${w+12}`,'#8a3a22',9);
const red=(w,k=0)=>L([-1,-.5,0,.5,1].map(i=>`M${i*w} 2L${i*w*.55+k} 46`).join('')+`M${-w*.86+k*.3} 14Q0 22 ${w*.86+k*.3} 14M${-w*.72+k*.6} 28Q0 36 ${w*.72+k*.6} 28`,'#fff',3);
const aroD=w=>L(`M${-w} 0Q0 12 ${w} 0`,'#8a3a22',10)+L(`M${-w} 0Q0 12 ${w} 0`,'#f0643c',5.5),aroT=w=>L(`M${-w} 0Q0-11 ${w} 0`,'#8a3a22',9)+L(`M${-w} 0Q0-11 ${w} 0`,'#d9522e',5);
const COLD={rojo:'#e8505b',azul:'#3f8fe0',amarillo:'#ffd23f',verde:'#4fae62',morado:'#9a6bd0'};
const diana=(c,t='')=>C(0,0,34,'#fff',4,'#43203a')+C(0,0,26,c,0)+C(0,0,18,'#fff',0)+(t===''?C(0,0,9,c,0):`<text y="9" ${TX} font-size="${String(t).length>2?21:26}" fill="#43203a">${t}</text>`);
/* ---------- monopatín ---------- */
// El equipo tiene dos dibujos: el del estante y el que se ve puesto, en el lienzo del personaje (896 x 1152)
const rod=(x,y,c,k=1)=>G(`translate(${x} ${y}) scale(${k})`,R(-26,-28,52,58,18,c,5)+R(-16,-17,32,34,13,cla(c,.55),4));
const EQUIPO={
casco:['Casco',P('M-42 6C-46-42 46-42 42 6C30 0-30 0-42 6Z','#5fc3b5')+L('M-20-26Q-24-14-22-4M0-31V-6M20-26Q24-14 22-4',osc('#5fc3b5',.3),5)+L('M-34 6Q-30 30 0 32Q30 30 34 6','#5a5464',4),P('M214 366C176 116 330 80 448 80C566 80 720 116 682 366C650 316 560 294 448 294C336 294 246 316 214 366Z','#5fc3b5',9)+L('M322 130Q290 190 302 264M448 106V258M574 130Q606 190 594 264',osc('#5fc3b5',.3),17)+L('M300 112Q256 138 244 190','#fff',12,.6)],
rodilleras:['Rodilleras',rod(-20,0,'#f58ab0',.75)+rod(20,0,'#f58ab0',.75),rod(398,926,'#f58ab0',1.15)+rod(498,926,'#f58ab0',1.15)],
coderas:['Coderas',rod(-20,0,'#8f7be0',.62)+rod(20,0,'#8f7be0',.62),''],
munequeras:['Muñequeras',[-20,20].map(x=>R(x-15,-20,30,40,8,'#f7c531',4)+L(`M${x-9}-8H${x+9}M${x-9} 6H${x+9}`,'#fff',4)).join(''),''],
};
const NOVALE={
chanclas:['Chanclas',[-20,20].map(x=>G(`translate(${x} 0)`,E(0,0,15,30,'#6fb1ec')+L('M0-14L-9 2M0-14L9 2','#fff',5))).join(''),'Con chanclas se resbala el pie.'],
sombrero:['Sombrero de paja',E(0,10,44,13,'#f3d07e')+P('M-24 8C-24-34 24-34 24 8Z','#f3d07e')+L('M-24 2Q0 10 24 2','#e5396f',7),'Da sombra, pero no protege de los golpes.'],
corona:['Corona',P('M-34 22L-38-20L-16-2L0-30L16-2L38-20L34 22Z','#ffd23f')+C(0,8,6,'#e5396f',3),'Muy elegante, pero no protege.'],
gafasol:['Gafas de sol',[-20,20].map(x=>R(x-17,-14,34,28,11,'#43405a')).join('')+L('M-4-6H4','#43203a',5),'Para patinar hacen falta protecciones.'],
};
const tabla=c=>P('M-62-20Q-54-9-42-9H42Q54-9 62-20Q60 0 44 0H-44Q-60 0-62-20Z',c,4)+[-32,32].map(x=>C(x,8,8.5,'#fffaf0',4)+C(x,8,2.4,'#5a5464',0)).join('');
const cono=P('M-9-50H9L22-6H-22Z','#f7923a',4)+F('M-13.5-32H13.5L17.500-20H-17.500Z','#fff')+R(-29,-8,58,10,4,'#f7923a',4);
const giro=G('',C(0,0,27,'#f58ab0',4)+L('M-12 4A13 13 0 1 1 1 14','#fff',6)+P('M4 5L-8 15L6 23Z','#fff',0)),salto=T(0,0,2.5,'#f7d25c',1.2),duda=C(0,0,27,'#8f7be0',4)+`<text y="12" ${TX} font-size="34" fill="#fff">?</text>`;
return{cartel,poste,TESOROS,NADA_,bandera,pala,balonC,balonF,tablero,red,aroD,aroT,COLD,diana,EQUIPO,NOVALE,tabla,cono,giro,salto,duda,TX};
})();
