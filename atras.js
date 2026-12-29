// El botón Atrás del móvil vuelve a la pantalla anterior en vez de salir del juego.
// Se guardan unos cuantos pasos falsos en el historial: cada Atrás gasta uno y el siguiente toque los repone.
// Se ponen con un toque de verdad (isTrusted), nunca al cargar ni al volver: Chrome se salta los pasos que una
// página añade sin que nadie la toque, y entonces Atrás saldría del juego.
{
const PASOS=20,$=i=>document.getElementById(i),ve=i=>$(i)&&!$(i).hidden;
const paso=()=>history.state?.atras||0;
let en=paso();
function repone(){for(let n=paso();n<PASOS;)history.pushState({atras:++n},'');en=PASOS}
// De lo que está más arriba a lo que está más abajo. Cada pantalla se cierra con su propio botón de volver.
function vuelve(){
  if(ve('portada')&&!$('portada').classList.contains('va'))return;
  const d=document.querySelector('dialog[open]');
  if(d)return d.close();
  if(ve('mini'))return PARQUE.atras()||CAFETERIA.atras()||$('matras')?.click(); // en el parque y la cafetería, primero a la zona de la que se venía
  if(ve('ciudad'))return Quien.atras()||$('catras').click();
  if(ve('tienda'))return $('tvolver').click();
  if(ve('vestidor'))return $('volver').click();
  if(Casa.cierraMenu())return;
  if($('casa').dataset.modo==='decorar')return $('modo').click();
  Juego.aviso('Ya estás en casa. Para salir, usa el botón de inicio del móvil');
}
for(const n of['pointerup','click'])addEventListener(n,e=>{if(e.isTrusted)repone()},true);
addEventListener('popstate',()=>{const n=paso(),atras=n<en;en=n;if(atras&&!Objetos.cierraBandeja())vuelve()});
}
