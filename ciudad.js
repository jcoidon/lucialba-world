// La ciudad: un mapa de fondo con zonas que se tocan. Para abrir un sitio nuevo basta con darle `abre` en LUGARES.
const MAPA=[1344,756];
// x,y,w,h: zona que se toca, en píxeles del mapa; r: sitio del rótulo; t: lo que se podrá hacer; abre: lo que pasa al tocarlo
const LUGARES=[
{id:'cole',n:'Colegio',x:35,y:92,w:490,h:246,r:[290,112],t:'Habrá juegos de letras, de números y de parejas de colores.'},
{id:'super',n:'Supermercado',x:585,y:82,w:312,h:176,r:[768,100],t:'Habrá que llenar la cesta con lo que pida la lista de la compra.'},
{id:'lago',n:'Lago',x:965,y:92,w:335,h:205,r:[1125,190],t:'Podréis dar de comer a los patos y buscar animales escondidos.'},
{id:'parque',n:'Parque',x:338,y:236,w:384,h:256,r:[535,300],t:'Podréis recoger flores y jugar junto a la fuente.'},
{id:'piscina',n:'Piscina municipal',x:768,y:270,w:372,h:186,r:[950,375],t:'Habrá que atrapar flotadores y estrellas.'},
{id:'panaderia',n:'Panadería',x:636,y:396,w:236,h:166,r:[712,452],t:'Prepararéis pedidos de pasteles, poniendo cada cosa en su orden.'},
{id:'gimnasio',n:'Gimnasio',x:1058,y:405,w:282,h:200,r:[1180,440],t:'Habrá que seguir el ritmo tocando la pantalla.'},
{id:'cafeteria',n:'Cafetería',x:780,y:496,w:226,h:166,r:[905,532],t:'Prepararéis batidos tocando los ingredientes en orden.'},
{id:'farmacia',n:'Farmacia',x:984,y:540,w:152,h:146,r:[1062,580],t:'Cuidaréis a un peluche malito y prepararéis el botiquín.'},
{id:'morada',n:'Casa del tejado morado',x:0,y:280,w:150,h:142,r:[60,322],vecinos:1},
{id:'amarilla',n:'Casa amarilla',x:180,y:358,w:180,h:158,r:[240,402],vecinos:1},
{id:'verde',n:'Casa verde',x:0,y:420,w:180,h:176,r:[104,466],vecinos:1},
{id:'roja',n:'Casa roja',x:42,y:572,w:330,h:184,r:[196,622],vecinos:1},
{id:'casa',n:'Casa de Lucialba',x:275,y:474,w:345,h:212,r:[444,512],abre(){Ciudad.cierra();Casa.ir('salon','entrada')}},
];
Object.assign(MUEBLES,{
cartelCiu:{hab:'entrada',n:'Cartel de la ciudad',c:'#ffe27a',x:1245,y:800,s:'suelo',w:110,f:c=>R(-9,-190,18,190,4,osc(MAD,.1))+P('M-92-196H70L104-162L70-128H-92Z',c)+`<text x="-6" y="-152" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="31" fill="#43203a">Ciudad</text>`+flor(-14,-14,1.4,'#f58aa5')+flor(12,-8,1.2,'#fff')},
});
RETOS.splice(3,0,{id:'ciudad',t:'Sal a la ciudad y vuelve a la casa de Lucialba',m:10,ev:'ciudad',ok:()=>1});
{
const $=i=>document.getElementById(i),pc=(v,t)=>(v/t*100).toFixed(3)+'%';
const CANDADO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="#43203a" stroke-width="2.6"/><rect x="4.5" y="10.5" width="15" height="11" rx="3.5" fill="#f7c531" stroke="#43203a" stroke-width="2"/><path d="M12 18.600C9.4 16.9 8.9 15.7 9.4 14.700C10 13.6 11.5 13.9 12 14.900C12.5 13.9 14 13.6 14.6 14.700C15.1 15.7 14.6 16.9 12 18.600Z" fill="#e5396f"/></svg>';
const CASITA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.500L12 4l9 7.500M5.5 10v10h13V10M10 20v-6h4v6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function monta(){
  $('ciudad').innerHTML=`<div id="cmapa" tabindex="0" aria-label="Mapa de la ciudad. Arrastra para verlo entero"><div class="plano"><img src="mapa.jpg" alt="" draggable="false">${LUGARES.map((l,i)=>`<button data-lugar="${i}" class="${l.abre?'abierto':''}" aria-label="${l.n}${l.abre?'':', próximamente'}" style="left:${pc(l.x,MAPA[0])};top:${pc(l.y,MAPA[1])};width:${pc(l.w,MAPA[0])};height:${pc(l.h,MAPA[1])}"><span class="rot" style="left:${pc(l.r[0]-l.x,l.w)};top:${pc(l.r[1]-l.y,l.h)}">${l.abre?CASITA:CANDADO}${l.vecinos?'':l.n}</span></button>`).join('')}</div></div><button id="catras">Volver</button>`;
  $('catras').onclick=()=>{Son.toca('tic');Ciudad.cierra()};
  const m=$('cmapa');let a=null,movido=false;
  // Con el dedo el mapa se desliza solo; con el ratón hay que arrastrarlo
  m.addEventListener('pointerdown',e=>{movido=false;if(e.pointerType==='mouse'&&e.button===0)a={x:e.clientX,y:e.clientY,l:m.scrollLeft,t:m.scrollTop}});
  addEventListener('pointermove',e=>{if(!a)return;const dx=e.clientX-a.x,dy=e.clientY-a.y;if(Math.hypot(dx,dy)>6)movido=true;if(movido){m.scrollLeft=a.l-dx;m.scrollTop=a.t-dy}});
  for(const n of['pointerup','pointercancel'])addEventListener(n,()=>a=null);
  m.addEventListener('click',e=>{const b=e.target.closest('[data-lugar]');if(!b||movido&&e.detail)return;const l=LUGARES[b.dataset.lugar];if(l.abre){l.abre();return Juego.ev('ciudad')}pronto(l)});
}
// Aviso amable de los sitios que aún no se pueden visitar, con su trocito de mapa
function pronto(l){Son.toca('timbre');const W=270,H=170,k=Math.max(W/l.w,H/l.h),q=(c,z,t)=>-Math.max(0,Math.min(t*k-z,c*k-z/2));
  Juego.abre(`<div class="foto" style="background-size:${MAPA[0]*k}px ${MAPA[1]*k}px;background-position:${q(l.x+l.w/2,W,MAPA[0])}px ${q(l.y+l.h/2,H,MAPA[1])}px">${CANDADO}</div><h2>${l.n}</h2><p><b>¡Próximamente!</b></p><p>${l.vecinos?'Aquí vivirán vuestros nuevos vecinos.':l.t}</p><div class="bts"><button class="g" data-cierra>¡Vale!</button></div>`)}
window.Ciudad={
  abre(){if(!$('ciudad').innerHTML)monta();const c=$('ciudad'),m=$('cmapa'),z=LUGARES.find(l=>l.id==='casa');Son.toca('puerta');c.hidden=false;$('casa').inert=true;c.classList.toggle('noche',Casa.noche());
    m.scrollLeft=(z.x+z.w/2)/MAPA[0]*m.scrollWidth-m.clientWidth/2;m.scrollTop=(z.y+z.h/2)/MAPA[1]*m.scrollHeight-m.clientHeight/2;m.focus({preventScroll:true});
    c.style.pointerEvents='none';setTimeout(()=>c.style.pointerEvents='',350)}, // el toque que abre no debe pulsar nada dentro
  cierra(){$('ciudad').hidden=true;$('casa').inert=false},
};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('ciudad').hidden&&!$('dlg').open)Ciudad.cierra()});
$('irciudad').onclick=()=>Ciudad.abre();
}
