// Lo que se ve de las viviendas: estrenarlas, cambiarles el nombre y llevar su familia. Los datos están en casas.js.
const LAPIZ='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.200-5L15.500 4.700a2 2 0 0 1 2.800 0l1 1a2 2 0 0 1 0 2.800L9 18.800Z" fill="#f7c531" stroke="#43203a" stroke-width="2" stroke-linejoin="round"/><path d="M13.500 6.700l3.800 3.800" stroke="#43203a" stroke-width="2"/></svg>';
{
const $=i=>document.getElementById(i);let s,api;
const cierra=()=>$('dlg').open&&$('dlg').close(), aqui=()=>Viviendas.actual(s), rol=(r,chico)=>ROLES[r]?.n[chico?1:0]||'';
const FIJOS={p0:'Niña',p1:'Niño',p2:'Mamá',p3:'Papá',p4:'Hermana',perro:'Perro'}, per=k=>esPerro(k)?Viviendas.perro(s,k):s.p[+k.slice(1)], propio=k=>esPerro(k)?per(k).nombre:per(k).nom;
const papel=k=>FIJOS[k]||(esPerro(k)?'Perro':'')||rol(per(k).rol,per(k).chico), nombre=k=>propio(k)||papel(k)||'Personaje';
// Para meterlo en una frase: su nombre propio, o «mamá», «la prima», «el perro»
const conArt=k=>{const n=propio(k),p=papel(k);if(n)return n;if(!p)return'este personaje';return(/^(Mam|Pap)á$/.test(p)?'':esPerro(k)||per(k).chico||k==='p1'?'el ':'la ')+p.toLowerCase()};
const frase=(...t)=>{const f=t.join('').replace(/\ba el /g,'al ');return f[0].toUpperCase()+f.slice(1)}, fuerte=k=>`<b>${frase(conArt(k))}</b>`;
const cara=k=>`<i class="busto">${api.cara(k)}</i>`;
/* ---------- nombre de la casa ---------- */
const campo=(v,auto)=>`<input id="nomC" maxlength="${NOMBRE_CASA}" autocomplete="off" enterkeyhint="done" placeholder="Escribe su nombre" value="${v}" aria-label="Nombre de la casa" aria-describedby="malC"${auto?' autofocus':''}><div class="cuenta"><span id="malC" role="alert"></span><span id="cuC"></span></div>`;
function conNombre(f){const i=$('nomC'),c=()=>$('cuC').textContent=`${i.value.length} de ${NOMBRE_CASA}`;c();
  i.oninput=()=>{const v=Viviendas.limpia(i.value);if(v!==i.value)i.value=v;$('malC').textContent='';c()};
  $('fnomC').onsubmit=e=>{e.preventDefault();if(!i.value.trim()){Son.toca('no');$('malC').textContent='Ponle un nombre';return i.focus()}f(i.value)};
  return v=>{i.value=v;i.oninput()}}
function renombrar(id){const h=Viviendas.busca(s,id);if(!h)return;Son.toca('tic');
  Juego.abre(`<h2>¿Cómo se llama esta casa?</h2><form id="fnomC">${campo(h.name,1)}<div class="bts"><button type="button" data-cierra>Cancelar</button><button class="g">Guardar</button></div></form>`);
  conNombre(v=>{Viviendas.renombra(s,id,v);api.guardar();pinta();cierra();Son.toca('magia')});$('nomC').select()}
/* ---------- estrenar y entrar ---------- */
function estrenar(id){Son.toca('timbre');
  Juego.abre(`${Ciudad.foto(id,'<b class="vacia">Vacía</b>')}<h2>Esta casa está vacía</h2><p>Ponle un nombre y será vuestra.</p><form id="fnomC">${campo('')}<div class="ideas">${SOLARES[id].ideas.map(n=>`<button type="button" data-idea="${n}">${n}</button>`).join('')}</div><div class="bts"><button type="button" data-cierra>Ahora no</button><button class="g" autofocus>¡Estrenar!</button></div></form>`);
  const pon=conNombre(v=>{if(!Viviendas.crea(s,id,v))return;cierra();Son.toca('reto');entra(id)});
  $('fnomC').querySelectorAll('[data-idea]').forEach(b=>b.onclick=()=>{Son.toca('tic');pon(b.dataset.idea)})}
function entra(id){
  if(!Viviendas.busca(s,id))return estrenar(id);
  const primera=!Viviendas.busca(s,id).estado;
  if(s.houseId!==id){s.houseId=id;const h=aqui();h.estado=Casa.cambia(h.estado,SOLARES[id].pared);if(primera)for(const k of h.characters)if(!Quien.fuera(k))h.estado.q[k].x+=1330} // si ya vive alguien, espera junto a la puerta
  Ciudad.cierra();pinta();Casa.ir('salon','entrada');Casa.saluda();api.guardar();if(id===CASA0)Juego.ev('ciudad');
  if(!aqui().characters.length)nuevo();
  if(primera)Juego.ev('estrena')}
/* ---------- familia ---------- */
function familia(){const l=aqui().characters;if(!l.length)return nuevo();Son.toca('tic');
  Juego.abre(`<h2>${aqui().name}</h2><p>${l.length===1?'Vive 1':`Viven ${l.length}`} en esta casa.</p><ul class="fam">${l.map(k=>`<li>${cara(k)}<span><b>${nombre(k)}</b>${papel(k)&&papel(k)!==nombre(k)?`<small>${papel(k)}</small>`:''}${Quien.fuera(k)?`<small class="vis">Está en ${Quien.sitio(Quien.fuera(k))}</small>`:''}</span>${Quien.fuera(k)?`<button class="trae" data-w="lleva:${k}:">Que vuelva a casa</button>`:''}<button data-f="editar:${k}">Editar</button><button data-f="mudar:${k}">Mudar</button>${FIJOS[k]?'':`<button data-f="borrar:${k}" aria-label="Borrar a ${nombre(k)}">Borrar</button>`}</li>`).join('')}</ul><div class="bts fijo"><button data-cierra>Cerrar</button><button class="g" data-f="nuevo">Añadir a alguien</button></div>`)}
const lleno=()=>aqui().characters.length>=TOPE_FAMILIA&&(Son.toca('no'),Juego.abre(`<h2>¡Casa llena!</h2><p>Aquí ya viven ${TOPE_FAMILIA}. Alguien tendría que mudarse antes.</p><div class="bts"><button data-cierra>Vale</button></div>`),true);
function nuevo(){if(lleno())return;Son.toca('tic');const vacia=!aqui().characters.length;
  Juego.abre(`<h2>${vacia?`¿Quién vive en ${aqui().name}?`:'¿A quién añadimos?'}</h2><p>Elige y luego ponle nombre y cámbiale todo lo que quieras.</p><div class="roles">${Object.keys(ROLES).flatMap(r=>(r==='bebe'?[0]:[0,1]).map(c=>`<button data-f="crear:${r}:${c}"><i class="busto">${api.muestra(r,c)}</i>${rol(r,c)}</button>`).concat(r==='bebe'?`<button data-f="crear:perro:0"><i class="busto">${api.muestra('perro')}</i>Perro</button>`:[])).join('')}</div><div class="bts fijo"><button data-cierra>Ahora no</button><button data-f="traer">Traer de otra casa</button></div>`);$('dlg').scrollTop=0}
function traer(){if(lleno())return;Son.toca('tic');const l=s.houses.filter(h=>h!==aqui()&&h.characters.length);
  Juego.abre(`<h2>¿Quién se muda aquí?</h2>${l.length?'':'<p>En las otras casas no vive nadie.</p>'}${l.map(h=>`<h3>${h.name}</h3><div class="roles">${h.characters.map(k=>`<button data-f="viene:${k}">${cara(k)}${nombre(k)}</button>`).join('')}</div>`).join('')}<div class="bts"><button data-f="familia">Volver</button></div>`);$('dlg').scrollTop=0}
function mudar(k){Son.toca('tic');const l=s.houses.filter(h=>h!==aqui());
  Juego.abre(`<div class="uno">${cara(k)}</div><h2>¿A qué casa va ${conArt(k)}?</h2>${l.length?`<div class="ideas col">${l.map(h=>`<button data-f="va:${k}:${h.houseId}"${h.characters.length>=TOPE_FAMILIA?' disabled':''}>${h.name}${h.characters.length>=TOPE_FAMILIA?' (llena)':''}</button>`).join('')}</div>`:'<p>Todavía no hay más casas. Sal a la ciudad y estrena una de las vacías.</p>'}<div class="bts"><button data-f="familia">Volver</button></div>`)}
// Al volver a casa después de crear a alguien, se puede seguir con el siguiente
function otro(k){const lleno=aqui().characters.length>=TOPE_FAMILIA;
  Juego.abre(`<div class="uno">${cara(k)}</div><h2>${frase(conArt(k))} ya vive en ${aqui().name}</h2>${lleno?'':'<p>¿Creamos a alguien más?</p>'}<div class="bts"><button data-cierra>${lleno?'¡A jugar!':'No, a jugar'}</button>${lleno?'':'<button class="g" data-f="nuevo">Sí, crear otro</button>'}</div>`)}
const F={familia,nuevo,traer,mudar,
  editar(k){cierra();api.editar(k)},
  crear(r,c){cierra();api.crear(r,+c)},
  viene(k){if(!Viviendas.asigna(s,k,s.houseId))return;Casa.alta(k);api.mudado();pinta();cierra();Son.toca('magia');Juego.aviso(`${fuerte(k)} ya vive aquí`);Juego.ev('muda')},
  va(k,id){if(!Viviendas.asigna(s,k,id))return;Casa.baja(k);api.mudado();pinta();cierra();Son.toca('puerta');Juego.aviso(`${fuerte(k)} se ha mudado a ${Viviendas.busca(s,id).name}`);Juego.ev('muda')},
  borrar(k){Son.toca('tic');Juego.abre(`<h2>${frase('¿Borrar a ',conArt(k),'?')}</h2><p>Desaparece de la casa y no se puede recuperar.</p><div class="bts"><button data-f="familia">No, se queda</button><button class="g" data-f="borrasi:${k}">Sí, borrar</button></div>`)},
  borrasi(k){cierra();Viviendas.quita(s,k);Casa.baja(k);per(k).fuera=1;Son.toca('cierra');api.mudado();pinta()},
};
$('dlg').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;const[f,...a]=b.dataset.f.split(':');F[f](...a)});
/* ---------- carteles ---------- */
function pinta(){const h=aqui();$('nomcasa').innerHTML=`<span>${h.name}</span>${LAPIZ}`;$('nomcasa').setAttribute('aria-label',`${h.name}. Cambiar nombre`);Ciudad.placas();const v=!h.characters.length;$('irfam').classList.toggle('llama0',v);$('irfam').querySelector('span').textContent=v?'Crear familia':'Familia'}
$('nomcasa').onclick=()=>renombrar(s.houseId);$('irfam').onclick=familia;
window.Casas={iniciar(e,a){s=e;api=a;Quien.iniciar(s,a);pinta()},entra,renombrar,nuevo,otro,borrar:F.borrar,pinta,nombre,de:id=>Viviendas.busca(s,id),donde:()=>s.houseId};
}
