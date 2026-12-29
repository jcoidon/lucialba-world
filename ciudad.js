// La ciudad: un mapa de fondo con zonas que se tocan. Para abrir un sitio nuevo basta con darle `abre` en LUGARES.
const MAPA=[1344,756];
// x,y,w,h: zona que se toca, en píxeles del mapa; r: sitio del rótulo; t: lo que se podrá hacer; abre: lo que pasa al tocarlo
const LUGARES=[
{id:'cole',n:'Colegio',x:35,y:92,w:490,h:246,r:[290,112],abre(){Casa.juega(COLEGIO)}},
{id:'super',n:'Supermercado',x:585,y:82,w:312,h:176,r:[768,100],abre(){Casa.juega(SUPERMERCADO)}},
{id:'lago',n:'Lago',x:965,y:92,w:335,h:205,r:[1125,190],abre(){PARQUE.abre('lago')}},
{id:'parque',n:'Parque',x:338,y:236,w:384,h:256,r:[535,300],abre(){PARQUE.abre('infantil')}},
{id:'piscina',n:'Piscina municipal',x:768,y:270,w:372,h:186,r:[950,375],t:'Habrá que atrapar flotadores y estrellas.'},
{id:'panaderia',n:'Panadería',x:636,y:396,w:236,h:166,r:[712,452],abre(){Casa.juega(PANADERIA)}},
{id:'gimnasio',n:'Gimnasio',x:1058,y:405,w:282,h:200,r:[1180,440],abre(){Casa.juega(GIMNASIO)}},
{id:'cafeteria',n:'Cafetería',x:780,y:496,w:226,h:166,r:[905,532],abre(){CAFETERIA.abre('interior')}},
{id:'farmacia',n:'Farmacia',x:984,y:540,w:152,h:146,r:[1062,580],abre(){Casa.juega(FARMACIA)}},
{id:'morada',n:'Casa del tejado morado',x:0,y:280,w:150,h:142,r:[84,284],casa:1},
{id:'amarilla',n:'Casa amarilla',x:180,y:358,w:180,h:158,r:[262,366],casa:1},
{id:'verde',n:'Casa verde',x:0,y:420,w:180,h:176,r:[104,440],casa:1},
{id:'roja',n:'Casa roja',x:42,y:572,w:330,h:184,r:[196,590],casa:1},
{id:'casa',n:'Casa de Lucialba',x:275,y:474,w:345,h:212,r:[444,500],casa:1},
];
Object.assign(MUEBLES,{
cartelCiu:{hab:'entrada',n:'Cartel de la ciudad',c:'#ffe27a',x:1245,y:800,s:'suelo',w:110,f:c=>R(-9,-190,18,190,4,osc(MAD,.1))+P('M-92-196H70L104-162L70-128H-92Z',c)+`<text x="-6" y="-152" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="31" fill="#43203a">Ciudad</text>`+flor(-14,-14,1.4,'#f58aa5')+flor(12,-8,1.2,'#fff')},
});
RETOS.splice(3,0,{id:'ciudad',t:'Sal a la ciudad y vuelve a la casa de Lucialba',m:10,ev:'ciudad',ok:()=>1},{id:'estrena',t:'Estrena una de las casas de la ciudad',m:25,ev:'estrena',ok:()=>1},{id:'familiar',t:'Crea a alguien para una de tus casas',m:15,ev:'crea',ok:()=>1});
{
const $=i=>document.getElementById(i),pc=(v,t)=>(v/t*100).toFixed(3)+'%';
const CANDADO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="#43203a" stroke-width="2.6"/><rect x="4.5" y="10.5" width="15" height="11" rx="3.5" fill="#f7c531" stroke="#43203a" stroke-width="2"/><path d="M12 18.600C9.4 16.9 8.9 15.7 9.4 14.700C10 13.6 11.5 13.9 12 14.900C12.5 13.9 14 13.6 14.6 14.700C15.1 15.7 14.6 16.9 12 18.600Z" fill="#e5396f"/></svg>';
function monta(){
  $('ciudad').innerHTML=`<div id="cmapa" tabindex="0" aria-label="Mapa de la ciudad. Arrastra para verlo entero"><div class="plano"><img src="mapa.jpg" alt="" draggable="false">${LUGARES.map((l,i)=>l.casa?'':`<button data-lugar="${i}" class="${l.abre?'abierto':''}" aria-label="${l.n}${l.abre?'':', próximamente'}" style="left:${pc(l.x,MAPA[0])};top:${pc(l.y,MAPA[1])};width:${pc(l.w,MAPA[0])};height:${pc(l.h,MAPA[1])}"><span class="rot" style="left:${pc(l.r[0]-l.x,l.w)};top:${pc(l.r[1]-l.y,l.h)}">${l.abre?'':CANDADO}${l.n}</span></button>`).join('')}<div id="placas"></div></div></div><button id="catras">Volver</button><button id="cquien">¿Dónde están?</button>`;
  Quien.monta();placas();$('catras').onclick=()=>{Son.toca('tic');Ciudad.cierra()};$('cquien').onclick=()=>Quien.lista();
  const m=$('cmapa');let a=null,movido=false;
  // Con el dedo el mapa se desliza solo; con el ratón hay que arrastrarlo
  m.addEventListener('pointerdown',e=>{movido=false;if(e.pointerType==='mouse'&&e.button===0)a={x:e.clientX,y:e.clientY,l:m.scrollLeft,t:m.scrollTop}});
  addEventListener('pointermove',e=>{if(!a)return;const dx=e.clientX-a.x,dy=e.clientY-a.y;if(Math.hypot(dx,dy)>6)movido=true;if(movido){m.scrollLeft=a.l-dx;m.scrollTop=a.t-dy}});
  for(const n of['pointerup','pointercancel'])addEventListener(n,()=>a=null);
  m.addEventListener('click',e=>{if(movido&&e.detail)return;
    if(Quien.elige()){const g=e.target.closest('[data-sitio],[data-lugar]');if(g)Quien.toca(g.dataset.sitio||LUGARES[g.dataset.lugar].id);return}
    const q=e.target.closest('[data-quien],[data-grupo]');if(q)return q.dataset.quien?Quien.ficha(q.dataset.quien):Quien.lista(q.dataset.grupo);const b=e.target.closest('[data-lugar]');if(!b)return;const l=LUGARES[b.dataset.lugar];if(b.dataset.lapiz)return Casas.renombrar(l.id);l.casa?Casas.entra(l.id):l.abre?(Quien.entra(l.id),l.abre()):pronto(l)});
}
// Las casas: la zona que se toca y, encima, su cartel. Las estrenadas llevan su nombre y un lápiz; las demás, «Vacía»
function placas(){if(!$('placas'))return;$('placas').innerHTML=LUGARES.map((l,i)=>{if(!l.casa)return'';const h=Casas.de(l.id);
  return`<button data-lugar="${i}" tabindex="-1" aria-hidden="true" style="left:${pc(l.x,MAPA[0])};top:${pc(l.y,MAPA[1])};width:${pc(l.w,MAPA[0])};height:${pc(l.h,MAPA[1])}"></button><div class="placa${h?'':' libre'}${h&&l.id===Casas.donde()?' estoy':''}" style="left:${pc(l.r[0],MAPA[0])};top:${pc(l.r[1],MAPA[1])}"><button data-lugar="${i}" class="entra" aria-label="${h?`Entrar en ${h.name}`:`${l.n}, vacía. Estrenarla`}">${h?h.name:'Vacía'}</button>${h?`<button data-lugar="${i}" data-lapiz="1" class="lapiz" aria-label="Cambiar el nombre de ${h.name}">${LAPIZ}</button>`:''}</div>`}).join('')+Quien.mapa()+Objetos.mapa();Quien.pintaFranja()}
// Trocito del mapa en el que está un sitio
function foto(l,extra=''){const W=270,H=170,k=Math.max(W/l.w,H/l.h),q=(c,z,t)=>-Math.max(0,Math.min(t*k-z,c*k-z/2));return`<div class="foto" style="background-size:${MAPA[0]*k}px ${MAPA[1]*k}px;background-position:${q(l.x+l.w/2,W,MAPA[0])}px ${q(l.y+l.h/2,H,MAPA[1])}px">${extra}</div>`}
// Aviso amable de los sitios que aún no se pueden visitar, con su trocito de mapa
function pronto(l){Son.toca('timbre');
  Juego.abre(`${foto(l,CANDADO)}<h2>${l.n}</h2><p><b>¡Próximamente!</b></p><p>${l.t}</p><div class="bts"><button class="g" data-cierra>¡Vale!</button></div>`)}
window.Ciudad={placas,foto:(id,extra)=>foto(LUGARES.find(l=>l.id===id),extra),
  // Pone un sitio en el centro de la pantalla
  mira(id){const m=$('cmapa'),z=LUGARES.find(l=>l.id===id);m.scrollLeft=(z.x+z.w/2)/MAPA[0]*m.scrollWidth-m.clientWidth/2;m.scrollTop=(z.y+z.h/2)/MAPA[1]*m.scrollHeight-m.clientHeight/2},
  abre(){if(!$('ciudad').innerHTML)monta();else placas();const c=$('ciudad'),m=$('cmapa');Habla.cambiaEscena();Son.toca('puerta');c.hidden=false;$('casa').inert=true;c.classList.toggle('noche',Casa.noche());
    Ciudad.mira(Casas.donde());m.focus({preventScroll:true});
    c.style.pointerEvents='none';setTimeout(()=>c.style.pointerEvents='',350)}, // el toque que abre no debe pulsar nada dentro
  cierra(){while(Quien.atras());$('ciudad').hidden=true;$('casa').inert=false},
};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('ciudad').hidden&&$('mini').hidden&&!document.querySelector('dialog[open]')&&!Quien.atras())Ciudad.cierra()});
$('irciudad').onclick=()=>Ciudad.abre();
}
