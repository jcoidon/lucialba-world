// Quién está dónde. Cada personaje está en su casa o de visita en un sitio de la ciudad.
//   s.sitios   {personaje: id de LUGARES}; quien no sale aquí está en la casa en la que vive
// En el mapa, cada sitio y cada casa enseña las caras y los nombres de quien está. Al tocar una se le puede mandar a otro sitio.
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
  return`<div class="gente${l.casa?' encasa':''}" style="left:${l.r[0]/MAPA[0]*100}%;top:${l.r[1]/MAPA[1]*100}%">${ve.map(k=>`<button data-quien="${k}" class="${k===foco?'foco':''}" aria-label="${nom(k)}, en ${sitio(l.id)}">${cara(k)}<span>${nom(k)}</span></button>`).join('')}${ve.length<g.length?`<button data-grupo="${l.id}" aria-label="Ver a todos los que están en ${sitio(l.id)}"><i class="busto mas">+${g.length-ve.length}</i><span>más</span></button>`:''}</div>`}
const mapa=()=>LUGARES.map(l=>l.casa&&!Viviendas.busca(s,l.id)?'':grupo(l)).join('');
/* ---------- las fichas ---------- */
const filas=l=>`<ul class="fam lugs">${l.map(k=>`<li><button data-w="ficha:${k}">${cara(k)}<span><b>${nom(k)}</b><small>En ${sitio(donde(k))}</small></span></button></li>`).join('')}</ul>`;
function lista(id){Son.toca('tic');const l=id?en(id):todos();
  Juego.abre(`<h2>${id?`Están en ${sitio(id)}`:'¿Dónde está cada uno?'}</h2>${l.length?filas(l):'<p>Todavía no hay nadie.</p>'}<div class="bts"><button class="g" data-cierra>Cerrar</button></div>`);$('dlg').scrollTop=0}
function ficha(k){if(!casaDe(k))return;Son.toca('tic');const a=donde(k),h=casaDe(k);
  Juego.abre(`<div class="uno">${cara(k)}</div><h2>${nom(k)}</h2><p>Está en <b>${sitio(a)}</b>.</p><h3>¿A dónde va ahora?</h3><div class="ideas col">${a===h.houseId?'':`<button class="g" data-w="lleva:${k}:">A su casa (${h.name})</button>`}${abiertos().filter(l=>l.id!==a).map(l=>`<button data-w="lleva:${k}:${l.id}">${l.n}</button>`).join('')}</div><div class="bts"><button data-cierra>Se queda</button></div>`);$('dlg').scrollTop=0}
// Los que pueden venir al sitio en el que se está
function traer(){const id=donde_,l=todos().filter(k=>donde(k)!==id);Son.toca('tic');
  Juego.abre(`<h2>¿Quién viene ${al(sitio(id))}?</h2>${l.length?`<div class="roles">${l.map(k=>`<button data-w="lleva:${k}:${id}">${cara(k)}${nom(k)}</button>`).join('')}</div>`:'<p>¡Ya están todos aquí!</p>'}<div class="bts"><button data-cierra>Cerrar</button></div>`);$('dlg').scrollTop=0}
// Manda a alguien a un sitio; sin sitio, a su casa. Si es de la casa que está abierta, sale de ella o vuelve a entrar
function lleva(k,id){if(!casaDe(k)||id&&!lugar(id)?.abre)return;const suya=casaDe(k).houseId===s.houseId,estaba=!fuera(k);
  if(id)s.sitios[k]=id;else delete s.sitios[k];
  if(suya&&id&&estaba)Casa.baja(k);if(suya&&!id&&!estaba)Casa.alta(k);
  if($('dlg').open)$('dlg').close();Son.toca(id?'puerta':'magia');api.mudado();
  foco=k;Ciudad.placas();if($('visitas'))Mini.ut.menu();if($('mini').hidden){if(!$('ciudad').hidden)Ciudad.mira(donde(k));Juego.aviso(`<b>${nom(k)}</b> está en ${sitio(donde(k))}`)}}
const W={ficha,lleva,traer};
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
window.Quien={fuera,sitio,visitas:()=>donde_?en(donde_):[],mapa,lista,ficha,portada,enDibujo,
  iniciar(e,a){s=e;api=a},
  // Sitio de la ciudad en el que se entra; vacío al volver al mapa
  entra(id){donde_=id;tira()}};
}
