// Quién está dónde. Cada personaje está en su casa o de visita en un sitio de la ciudad.
//   s.sitios   {personaje: id de LUGARES}; quien no sale aquí está en la casa en la que vive
// En el mapa, cada sitio y cada casa enseña las caras y los nombres de quien está. Al tocar una se elige en el propio mapa a dónde va.
// Dentro de un sitio, una tira dice quién ha venido y deja traer a más. Para una casa o un sitio nuevo no hay que tocar nada:
// salen todos los de LUGARES que se pueden abrir.
{
const $=i=>document.getElementById(i);let s,api,donde_='',foco='';
const todos=()=>s.houses.flatMap(h=>h.characters),casaDe=k=>Viviendas.de(s,k),fuera=k=>s.sitios[k]||null;
const lugar=id=>LUGARES.find(l=>l.id===id),abiertos=()=>LUGARES.filter(l=>l.abre);
const donde=k=>fuera(k)||casaDe(k)?.houseId,en=id=>todos().filter(k=>donde(k)===id);
const art=l=>(/a$|ía$/.test(l.n.split(' ')[0])?'la ':'el ')+l.n.toLowerCase(),sitio=id=>{const l=lugar(id);return l.casa?Viviendas.busca(s,id).name:art(l)};
const al=t=>t.startsWith('el ')?'al '+t.slice(3):'a '+t,cara=k=>`<i class="busto">${api.cara(k)}</i>`,nom=k=>Casas.nombre(k);
/* ---------- el mapa ---------- */
// Caras de un sitio: caben más o menos según lo ancho que sea; si no caben todas, la última dice cuántas faltan
function grupo(l){let g=en(l.id);if(!g.length)return'';if(g.includes(foco))g=[foco,...g.filter(k=>k!==foco)];
  const caben=Math.max(2,Math.min(5,l.w/66|0)),ve=g.length>caben?g.slice(0,caben-1):g;
  return`<div data-sitio="${l.id}" class="gente${l.casa?' encasa':''}" style="left:${l.r[0]/MAPA[0]*100}%;top:${l.r[1]/MAPA[1]*100}%">${ve.map(k=>`<button data-quien="${k}" class="${k===foco?'foco':''}" aria-label="${nom(k)}, en ${sitio(l.id)}">${cara(k)}<span>${nom(k)}</span></button>`).join('')}${ve.length<g.length?`<button data-grupo="${l.id}" aria-label="Ver a todos los que están en ${sitio(l.id)}"><i class="busto mas">+${g.length-ve.length}</i><span>más</span></button>`:''}</div>`}
const mapa=()=>LUGARES.map(l=>l.casa&&!Viviendas.busca(s,l.id)?'':grupo(l)).join('');
/* ---------- elegir a dónde va ---------- */
// Al tocar una cara en el mapa se pasa a elegir destino: arriba la pregunta, brillan los sitios a los que puede ir y el siguiente
// toque en uno de ellos la lleva. «Ver todos» enseña los mismos sitios en una cuadrícula, que es lo que sale también fuera del mapa
let va='',tiraDe=null; // va: a quién se está llevando; tiraDe: sitio del que enseña caras la franja ('' son todos; null, cerrada)
const casa=k=>casaDe(k).houseId,destinos=k=>[lugar(casa(k)),...abiertos()],enMapa=()=>$('mini').hidden&&!$('ciudad').hidden;
// Trocito del mapa con el edificio, del ancho que tenga el hueco. a: ancho entre alto; el cuadrado (1) es el de las caras de la franja y va más de cerca
const dibujo=(l,a=1.45)=>{const w=a===1?Math.min(l.w,l.h)*.85:Math.max(l.w,l.h*a),h=w/a,p=(c,z,t)=>Math.max(0,Math.min(t-z,c-z/2))/(t-z)*100;
  return`<i class="lug" style="aspect-ratio:${a};background-size:${MAPA[0]/w*100}% auto;background-position:${p(l.x+l.w/2,w,MAPA[0])}% ${p(l.y+l.h/2,h,MAPA[1])}%"></i>`};
const pregunta=k=>`<b>¿A dónde va ${nom(k)}?</b>`;
function ficha(k){if(!casaDe(k))return;Son.toca('tic');if(!enMapa())return abreHoja(k);
  const antes=va;va=k;foco='';tiraDe=null;pintaFranja();$('ciudad').classList.add('destino');
  $('qva').innerHTML=`${cara(k)}${pregunta(k)}<button data-no="1" aria-label="Cancelar">✕</button>`;$('qva').hidden=$('qtodos').hidden=false;
  $('halos').innerHTML=destinos(k).filter(l=>l.id!==donde(k)).map(l=>`<div class="halo" style="left:${l.x/MAPA[0]*100}%;top:${l.y/MAPA[1]*100}%;width:${l.w/MAPA[0]*100}%;height:${l.h/MAPA[1]*100}%"></div>`).join('');
  document.querySelectorAll('#placas [data-quien]').forEach(b=>b.classList.toggle('elegido',b.dataset.quien===k))}
function cancela(){if(!va)return false;va='';$('ciudad').classList.remove('destino');$('qva').hidden=$('qtodos').hidden=true;$('halos').innerHTML='';document.querySelectorAll('#placas .elegido').forEach(b=>b.classList.remove('elegido'));return true}
// Toque en un sitio mientras se elige destino
function toca(id){const k=va,l=lugar(id);if(!k)return;
  if(id===donde(k)){Son.toca('no');return Juego.aviso(`<b>${nom(k)}</b> ya está en ${sitio(id)}`)}
  if(!destinos(k).includes(l)){Son.toca('no');return Juego.aviso(l.casa?`Solo puede ir a su casa: ${casaDe(k).name}`:`${l.n}: ¡próximamente!`)}
  viaja(k,l)}
// La cara va de un sitio a otro y el mapa la sigue
function viaja(k,l){const a=lugar(donde(k)),m=$('cmapa'),x0=m.scrollLeft,y0=m.scrollTop,dur=matchMedia('(prefers-reduced-motion:reduce)').matches?0:Math.min(1300,500+Math.hypot(a.x-l.x,a.y-l.y));cancela();$('aviso').classList.remove('ver');
  const c=document.createElement('div');c.className='vuela';c.innerHTML=cara(k);m.firstElementChild.append(c);document.querySelector(`#placas [data-quien="${k}"]`)?.classList.add('ido');
  const fx=Math.max(0,Math.min(m.scrollWidth-m.clientWidth,(l.x+l.w/2)/MAPA[0]*m.scrollWidth-m.clientWidth/2)),fy=Math.max(0,Math.min(m.scrollHeight-m.clientHeight,(l.y+l.h/2)/MAPA[1]*m.scrollHeight-m.clientHeight/2));
  $('ciudad').style.pointerEvents='none';Son.toca('fiu');const t0=performance.now();
  const f=t=>{const u=dur?Math.max(0,Math.min(1,(t-t0)/dur)):1,e=u*u*(3-2*u);c.style.left=(a.r[0]+(l.r[0]-a.r[0])*e)/MAPA[0]*100+'%';c.style.top=(a.r[1]+(l.r[1]-a.r[1])*e-Math.sin(Math.PI*u)*50)/MAPA[1]*100+'%';m.scrollLeft=x0+(fx-x0)*e;m.scrollTop=y0+(fy-y0)*e;
    if(u<1)return requestAnimationFrame(f);c.remove();$('ciudad').style.pointerEvents='';lleva(k,l.casa?'':l.id)};requestAnimationFrame(f)}
/* ---------- la cuadrícula de sitios ---------- */
document.body.insertAdjacentHTML('beforeend','<dialog id="qhoja"></dialog>');
function abreHoja(k){const a=donde(k);$('qhoja').innerHTML=`<header>${cara(k)}${pregunta(k)}<button data-no="1" aria-label="Cerrar">✕</button></header><div class="lugares">${destinos(k).map(l=>`<button data-va="${l.id}"${l.id===a?' disabled':''}>${dibujo(l)}<span>${l.casa?'Su casa':l.n}</span>${l.id===a?'<small>Está aquí</small>':''}</button>`).join('')}</div>`;$('qhoja').dataset.k=k;if(!$('qhoja').open)$('qhoja').showModal();$('qhoja').scrollTop=0}
$('qhoja').addEventListener('click',e=>{const h=$('qhoja');if(e.target===h||e.target.closest('[data-no]')){Son.toca('tic');return h.close()}const b=e.target.closest('[data-va]');if(!b)return;const l=lugar(b.dataset.va),k=h.dataset.k;h.close();enMapa()?viaja(k,l):lleva(k,l.casa?'':l.id)});
/* ---------- la franja de caras ---------- */
function pintaFranja(){const f=$('qfranja');if(!f)return;const abre=tiraDe!==null;f.hidden=!abre;$('cquien').setAttribute('aria-expanded',abre);if(!abre)return;const l=tiraDe?en(tiraDe):todos();
  f.innerHTML=`<header><b>${tiraDe?`Están en ${sitio(tiraDe)}`:'Toca a quien quieras llevar'}</b><button data-no="1" aria-label="Cerrar">✕</button></header><div class="caras">${l.length?l.map(k=>`<button data-quien="${k}" aria-label="${nom(k)}, en ${sitio(donde(k))}"><span class="par">${cara(k)}${dibujo(lugar(donde(k)),1)}</span><b>${nom(k)}</b></button>`).join(''):'<p>Todavía no hay nadie.</p>'}</div>`}
function lista(id=''){Son.toca('tic');cancela();tiraDe=tiraDe===id?null:id;pintaFranja();const c=$('qfranja').querySelector('.caras');if(c)c.scrollLeft=0}
// Lo que se pone encima del mapa al montarlo
function monta(){$('ciudad').insertAdjacentHTML('beforeend','<div id="qva" role="status" hidden></div><button id="qtodos" hidden>Ver todos</button><div id="qfranja" hidden></div>');$('cmapa').firstElementChild.insertAdjacentHTML('beforeend','<div id="halos"></div>');
  $('qva').onclick=e=>{if(e.target.closest('[data-no]')){Son.toca('tic');cancela()}};$('qtodos').onclick=()=>{Son.toca('tic');abreHoja(va)};
  $('qfranja').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.no)return lista(tiraDe);const k=b.dataset.quien;Ciudad.mira(donde(k));ficha(k)}}
// Atrás: deja de elegir o cierra la franja. Devuelve false si no había nada que cerrar
function atras(){if(cancela())return true;if(tiraDe===null)return false;tiraDe=null;pintaFranja();return true}
/* ---------- traer y llevar ---------- */
// Los que pueden venir al sitio en el que se está
function traer(){const id=donde_,l=todos().filter(k=>donde(k)!==id);Son.toca('tic');
  Juego.abre(`<h2>¿Quién viene ${al(sitio(id))}?</h2>${l.length?`<div class="roles">${l.map(k=>`<button data-w="lleva:${k}:${id}">${cara(k)}${nom(k)}</button>`).join('')}</div>`:'<p>¡Ya están todos aquí!</p>'}<div class="bts"><button data-cierra>Cerrar</button></div>`);$('dlg').scrollTop=0}
// Manda a alguien a un sitio; sin sitio, a su casa. Si es de la casa que está abierta, sale de ella o vuelve a entrar
function lleva(k,id){if(!casaDe(k)||id&&!lugar(id)?.abre)return;const suya=casaDe(k).houseId===s.houseId,estaba=!fuera(k);
  if(id)s.sitios[k]=id;else delete s.sitios[k];
  if(suya&&id&&estaba)Casa.baja(k);if(suya&&!id&&!estaba)Casa.alta(k);
  if($('dlg').open)$('dlg').close();Son.toca(id?'puerta':'magia');api.mudado();
  foco=k;Ciudad.placas();if($('visitas'))Mini.ut.menu();if($('mini').hidden){if(!$('ciudad').hidden)Ciudad.mira(donde(k));Juego.aviso(`<b>${nom(k)}</b> está en ${sitio(donde(k))}`)}}
const W={lleva};
$('dlg').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;const[f,...a]=b.dataset.w.split(':');W[f](...a)});
/* ---------- dentro de un sitio ---------- */
// La tira de quien ha venido, debajo de la cabecera de la portada del sitio
function tira(){const t=$('visitas');if(!t)return;const l=en(donde_);
  t.innerHTML=`<b>${l.length?'Han venido:':'¿Quién viene?'}</b>${l.map(k=>`<button data-quien="${k}" aria-label="${nom(k)}">${cara(k)}<span>${nom(k)}</span></button>`).join('')}<button class="trae" data-trae="1">+ Traer</button>`}
function portada(){if(!donde_)return;$('mc').insertAdjacentHTML('beforebegin','<div id="visitas"></div>');tira();
  $('visitas').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.dataset.trae?traer():ficha(b.dataset.quien)}}
// En el dibujo de la portada salen los que han venido, en el hueco de los que ya estaban pintados. Si no ha venido nadie, los de siempre
// Cada uno va marcado con quién es, dónde pisa y su tamaño, para poder darle cosas (objetos.js)
let hueco=0;
const marca=(q,x,y,k,d)=>`<g data-per="${q}" data-en="${x},${y},${k}"${s.p[+q.slice(1)]?.edad==='bebe'?' data-bebe="1"':''}>${d}</g>`;
const enDibujo=A=>Object.assign(Object.create(A),{mu(i,x,y,k,ex){const l=en(donde_);if(!l.length)return marca('p'+i,x,y,k,A.mu(i,x,y,k,ex));if(!hueco)queueMicrotask(()=>hueco=0);const q=l[hueco++];if(!q)return'';
  if(/^p\d+$/.test(q)){const p=s.p[+q.slice(1)],e=k*(p.cr?EDADES[p.edad][2]/.36:1);return marca(q,x,y,e,A.mu(+q.slice(1),x,y,e,ex))}
  return marca(q,x,y,k,G(`translate(${x} ${y}) scale(${k*2.4})`,perroDir(Viviendas.perro(s,q))))}});
window.Quien={fuera,sitio,visitas:()=>donde_?en(donde_):[],mapa,lista,ficha,portada,enDibujo,monta,atras,toca,pintaFranja,elige:()=>!!va,
  iniciar(e,a){s=e;api=a},
  // Sitio de la ciudad en el que se entra; vacío al volver al mapa
  entra(id){donde_=id;tira()}};
}
