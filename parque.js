// El parque: cuatro zonas unidas por carteles de madera. El lago es la última y trae sus propias misiones (lago.js).
// Los minijuegos nuevos están en parque-juegos.js y los dibujos en parque-dibujos.js. Para añadir una zona basta con ponerla en ZONAS y enlazarla.
const PARQUE=(()=>{
const{pon,ayuda,edades,hoy}=Mini.ut,{cartel,poste,TESOROS,balonC,balonF,tabla,TX}=PARQUE_D,J=PARQUE_J,ANCHO=1232,ALTO=644;
/* ---------- las zonas: enlaces, carteles y lo que se toca, en píxeles de la imagen (1232 x 644) ---------- */
// leftTarget y rightTarget: zona vecina. signs: centro de cada cartel y, si la imagen no lo trae, su poste. titulo: centro del cartel colgante.
// zonas: rectángulos que abren un minijuego (rot es el sitio del rótulo). foco: parte que se ve primero en el móvil, de 0 a 1
const ZONAS={
infantil:{n:'Columpios y arenero',corto:'Columpios',img:'parque-infantil.jpg',leftTarget:null,rightTarget:'deportes',foco:.5,titulo:[616,127,270],
 signs:{right:{x:1090,y:318},salida:{x:1082,y:386,t:'Ciudad'}},
 zonas:{columpios:{n:'Columpios',x:88,y:302,w:304,h:226,juego:'par_col',rot:[240,292]},arenero:{n:'Arenero',x:312,y:486,w:328,h:146,juego:'par_are',rot:[476,476]}},
 gente:[[0,700,470,.13],[1,905,612,.2]],
 toca:[{n:'Fuente',x:726,y:196,w:154,h:128,s:'agua',e:'gota'},{n:'Tiovivo',x:728,y:388,w:126,h:84,s:'pajaro',e:'nota'},{n:'Caballito',x:640,y:446,w:74,h:112,s:'conejo',e:'estrella'},{n:'Tobogán',x:484,y:330,w:136,h:120,s:'fiu',e:'estrella'},{n:'Rayuela',x:894,y:410,w:236,h:120,s:'pop',e:'estrella'}]},
deportes:{n:'Fútbol y baloncesto',corto:'Deportes',img:'parque-deportes.jpg',leftTarget:'infantil',rightTarget:'skate',foco:.5,titulo:[616,112,290],
 signs:{left:{x:112,y:520},right:{x:1130,y:520}},
 zonas:{porteria:{n:'Portería',x:70,y:286,w:330,h:170,juego:'par_pen',rot:[246,470]},canasta:{n:'Canasta',x:860,y:196,w:372,h:270,juego:'par_can',rot:[940,476]}},
 gente:[[1,505,476,.17],[4,790,480,.16]],
 toca:[{n:'Fuente de agua',x:640,y:270,w:60,h:94,s:'agua',e:'gota'},{n:'Balones',x:306,y:272,w:98,h:78,s:'pelota',e:'estrella'},{n:'Baúl',x:672,y:506,w:138,h:88,s:'abre',e:'estrella'}]},
skate:{n:'Pista de monopatín',corto:'Skate',img:'parque-skate.jpg',leftTarget:'deportes',rightTarget:'lago',foco:.5,titulo:[616,110,296],
 signs:{left:{x:132,y:522},right:{x:1118,y:548,poste:[548,84]}},
 zonas:{rampas:{n:'Rampas',x:200,y:226,w:710,h:270,juego:'par_ska',rot:[600,512]},estante:{n:'Protecciones',x:940,y:278,w:152,h:134,juego:'par_ska'}},
 gente:[[0,470,456,.15],[1,850,560,.17]],
 toca:[{n:'Máquina de bebidas',x:1096,y:296,w:92,h:138,s:'bip',e:'estrella'},{n:'Fuente',x:404,y:196,w:52,h:64,s:'agua',e:'gota'}]},
lago:{n:'Lago y pícnic',corto:'Lago',img:'lago.jpg',leftTarget:'skate',rightTarget:null,foco:.5,titulo:[616,112,290],
 signs:{left:{x:98,y:588,poste:[588,60]}},
 zonas:Object.fromEntries(Object.entries(LAGO.ZONAS).map(([k,z])=>[k,{...z,juego:'lag_'+z.juego}])),
 gente:[[0,1040,626,.2],[1,1130,632,.2]],toca:[]},
};
for(const g of LAGO.juegos){const[z]=Object.values(ZONAS.lago.zonas).filter(z=>z.juego===g.id);z.rot=LAGO.ROT[g.id.slice(4)]}
const ORDEN=Object.keys(ZONAS);
/* ---------- los minijuegos ---------- */
const propios=[
{id:'par_col',n:'Columpios al cielo',c:'#fbe9a9',f:J.columpio,vb:'-60 -70 120 100',ico:GIMNASIO.ut.tubo('M-46-62H46','#f7cf6a',9)+L('M-24-60V0M24-60V0','#5a5464',5)+R(-34,-4,68,13,6,'#e8505b',4)+T(0,-30,1.7,'#f7d25c',1.2),t:['Cuando el columpio brille, dale impulso para subir y coger las estrellas.','Da impulso a los dos lados, justo cuando esté arriba del todo.','Llega justo a la altura de cada estrella: impulso para subir y freno para bajar.']},
{id:'par_are',n:'Tesoros en la arena',c:'#f8d6b8',f:J.arena,vb:'-46 -46 92 92',ico:C(0,0,42,'#f3dca4',4)+TESOROS.rosa[2],t:['Aparta la arena con el dedo y guarda los tesoros que encuentres.','Limpia la arena y guarda solo lo que pide la lista. ¡Hay cosas que se parecen!','Sigue el mapa: casillas como B3 o pasos contados desde la bandera.']},
{id:'par_pen',n:'Penaltis',c:'#d8efcf',f:J.penaltis,vb:'-46 -46 92 92',ico:balonF(38),t:['Toca una diana cuando no esté el portero. ¡Gol!','Resuelve la cuenta, busca la diana del resultado y esquiva al portero.','Multiplica o divide, elige la diana y chuta con la fuerza justa.']},
{id:'par_can',n:'Tiros a canasta',c:'#fbd3de',f:J.canasta,vb:'-46 -46 92 92',ico:balonC(38),t:['Arrastra el balón hacia atrás y suéltalo. Los puntos te enseñan por dónde irá.','Apunta con menos ayuda. ¡A veces la canasta se mueve!','Elige desde dónde tirar para sumar los puntos justos, ¡y cuidado con el viento!']},
{id:'par_ska',n:'Equilibrio y trucos',c:'#e3d6f7',f:J.skate,vb:'-72 -44 144 72',ico:G('translate(0 6)',tabla('#f58ab0'))+T(-28,-22,1.3,'#f7d25c',1.2)+T(28,-22,1.3,'#f7d25c',1.2),t:[`Ponte el casco y las rodilleras, y salta para coger las estrellas. Si te equipas sin fallos, ¡${J.BONO} monedas de bonus!`,`Ponte las protecciones, salta los conos y haz giros. Si te equipas sin fallos, ¡${J.BONO} monedas de bonus!`,`Ponte todas las protecciones y encadena trucos cada vez más rápido. Si te equipas sin fallos, ¡${J.BONO} monedas de bonus!`]},
].map(g=>({...g,ev:'par',edades:1}));
/* ---------- el reto del día: en cada zona, un minijuego distinto cada día. Con dos estrellas, PREMIO monedas más (dentro del tope diario) ---------- */
const PREMIO=3,deZona=id=>[...new Set(Object.values(ZONAS[id].zonas).map(z=>z.juego))];
const numDia=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const retoZona=id=>{const l=deZona(id);return l[(numDia()+ORDEN.indexOf(id))%l.length]},hechos=()=>{const m=hoy();if(m.parque?.dia!==m.dia)m.parque={dia:m.dia,z:[]};return m.parque.z};
const premia=(id,est)=>{const z=ORDEN.find(z=>deZona(z).includes(id)),h=hechos();if(est<2||h.includes(z)||retoZona(z)!==id)return 0;h.push(z);return PREMIO};
const juegos=[...propios,...LAGO.juegos].map(g=>({...g,f:(e,c,fin,reto)=>g.f(e,c,(est,x=0)=>fin(est,x+premia(g.id,est)),reto)})),juego=id=>juegos.find(g=>g.id===id);
/* ---------- la escena ---------- */
let zona='infantil',camino=[];
const letrero=(o,lado,ir)=>{const t=ir==='ciudad'?o.t:ZONAS[ir].corto;return`${o.poste?poste(o.x,...o.poste):''}<g data-${ir==='ciudad'?'ciudad="1"':`va="${ir}"`} data-lado="${lado}" class="rothub senal" role="button" tabindex="0" aria-label="Ir a ${ir==='ciudad'?'la ciudad':ZONAS[ir].n}">${cartel(o.x,o.y,t,lado)}<rect x="${o.x-104}" y="${o.y-38}" width="208" height="76" fill="#0000"/></g>`};
function escena(){const z=ZONAS[zona],[tx,ty,tw]=z.titulo,ya=hechos().includes(zona),reto=juego(retoZona(zona)).n,corto=z.n.length>17?29:36,L2=ya?'¡Reto del día conseguido!':`Reto del día: ${reto}`,s=z.signs;
  return`<svg viewBox="0 0 ${ANCHO} ${ALTO}" role="group" aria-label="${z.n}"><image href="${z.img}" width="${ANCHO}" height="${ALTO}"/><text x="${tx}" y="${ty-4}" ${TX} font-size="${corto}" fill="#43203a">${z.n}</text><text x="${tx}" y="${ty+27}" ${TX} font-size="21" ${L2.length*10.6>tw?`textLength="${tw}" lengthAdjust="spacingAndGlyphs"`:''} fill="${ya?'#2a7a4a':'#c2255a'}">${L2}</text>
${z.toca.map((t,i)=>`<rect data-toca="${i}" class="rothub" x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" fill="#0000"/>`).join('')}<g pointer-events="none">${z.gente.map(g=>ayuda().mu(...g)).join('')}</g>
${Object.values(z.zonas).map(o=>`<rect data-g="${o.juego}" class="rothub" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="#0000"/>`).join('')}${Object.values(z.zonas).filter(o=>o.rot).map(o=>{const n=juego(o.juego).n,[a,b]=o.rot,W=n.length*10.5+28,hoyT=o.juego===retoZona(zona)&&!ya;return`<g data-g="${o.juego}" class="rothub">${R(a-W/2,b-18,W,36,18,'#e5396f',3,'#fff')}<text x="${a}" y="${b+7}" text-anchor="middle" font-size="19" font-weight="600" fill="#fff">${n}</text>${hoyT?T(a-W/2,b-14,1.5,'#f7c531',1.4):''}</g>`}).join('')}
${s.left?letrero(s.left,-1,z.leftTarget):''}${s.right?letrero(s.right,1,z.rightTarget):''}${s.salida?letrero(s.salida,-1,'ciudad'):''}<g id="efe" pointer-events="none"></g></svg>`}
// Carteles pequeños pegados a los lados de la pantalla: solo se ven cuando el cartel del dibujo queda fuera (móvil en vertical)
const flecha=(ir,lado)=>ir?`<button class="pfle ${lado<0?'iz':'de'}" data-va="${ir}" data-lado="${lado}" hidden>${lado<0?'← ':''}${ZONAS[ir].corto}${lado>0?' →':''}</button>`:'';
const botones=()=>{const l=deZona(zona).map(juego);return`<div class="hubB hubP" style="--n:${l.length}">${l.map(g=>`<button data-g="${g.id}" style="background:${g.c}">${pon('',g.ico,g.vb)}<b>${g.n}</b></button>`).join('')}</div>`};
const hub=()=>`${edades()}<div class="hubS parq"><div class="pasv">${escena()}</div>${flecha(ZONAS[zona].leftTarget,-1)}${flecha(ZONAS[zona].rightTarget,1)}</div>${botones()}`;
const EFE={gota:P('M0-14C9-2 9 9 0 9C-9 9-9-2 0-14Z','#7cc8ee',3),nota:L('M-4 10V-14L10-18V6','#8a5cc2',4)+C(-9,10,5.5,'#8a5cc2',0)+C(5,6,5.5,'#8a5cc2',0),estrella:T(0,0,1.4,'#f7d25c',1.2)};
function coloca(c){const v=c.querySelector('.parq>.pasv'),mira=()=>{const b=v.getBoundingClientRect();for(const f of c.querySelectorAll('.pfle')){const s=v.querySelector(`.senal[data-va="${f.dataset.va}"]`).getBoundingClientRect(),x=s.left+s.width/2;f.hidden=x>b.left+8&&x<b.right-8}};
  v.scrollLeft=(v.scrollWidth-v.clientWidth?v.scrollWidth*ZONAS[zona].foco-v.clientWidth/2:0);v.onscroll=mira;mira()}
// Cambio de escena: la que se deja sale por un lado y la nueva entra por el otro
function va(c,ir,lado,vuelta){if(!ZONAS[ir]||ir===zona)return;const antes=c.querySelector('.parq>.pasv'),x=antes.scrollLeft;if(!vuelta){if(camino.at(-1)===ir)camino.pop();else camino.push(zona)}
  zona=ir;Quien.entra(ir==='lago'?'lago':'parque');Son.toca('puerta');c.innerHTML=hub();const s=c.querySelector('.parq'),n=s.querySelector('.pasv');coloca(c);
  antes.onscroll=null;antes.classList.remove('entraP','entraN');antes.classList.add('fuera',lado>0?'saleI':'saleD');antes.setAttribute('aria-hidden','true');antes.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));s.prepend(antes);antes.scrollLeft=x;n.classList.add(lado>0?'entraP':'entraN');setTimeout(()=>antes.remove(),520)}
let caja=null;
function alAbrir(c){caja=c;c.classList.add('ancho');coloca(c);
  const pulsa=e=>{if(!c.querySelector('.parq'))return false;const v=e.target.closest('[data-va]'),t=e.target.closest('[data-toca]');
    if(v){va(c,v.dataset.va,+v.dataset.lado);return true}if(e.target.closest('[data-ciudad]')){document.getElementById('matras').click();return true}
    if(t){const o=ZONAS[zona].toca[t.dataset.toca],g=c.querySelector('.parq>.pasv:not(.fuera) #efe');Son.toca(o.s);if(g.childElementCount<18)g.insertAdjacentHTML('beforeend',[.25,.5,.75].map((k,i)=>G(`translate(${o.x+o.w*k} ${o.y+o.h*(.3+.12*(i%2))})`,`<g class="sube" style="animation-delay:${i*.12}s">${EFE[o.e]}</g>`)).join(''));const l=[...g.children].slice(-3);setTimeout(()=>l.forEach(x=>x.remove()),1900);return true}return false};
  c.addEventListener('click',pulsa);c.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('g[data-va],g[data-ciudad]')){e.preventDefault();pulsa(e)}})}
return{n:'El parque',juegos,hub,alAbrir,ZONAS,ORDEN,PREMIO,retoZona,
  // Entra en una zona desde el mapa de la ciudad
  abre(id){zona=id;camino=[];Casa.juega(PARQUE)},
  // El botón Atrás del móvil: a la zona de la que se venía. Devuelve false si no hay ninguna o si no se está en la escena
  atras(){if(!camino.length||!caja?.isConnected||!caja.querySelector('.parq'))return false;const ir=camino.pop();va(caja,ir,ORDEN.indexOf(ir)>ORDEN.indexOf(zona)?1:-1,1);return true}};
})();
RETOS.splice(20,0,{id:'parque',t:'En la ciudad: juega a una misión del parque',m:15,ev:'par',ok:()=>1},{id:'parquecinco',t:'Prueba los cinco juegos del parque: arena, columpios, canasta, penaltis y monopatín',m:30,ev:'par',dist:5,n:5});
