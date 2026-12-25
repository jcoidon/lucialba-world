// El enlace de siempre se pone al día solo. Al abrir el juego, al volver a él y cada cinco minutos mira si hay
// una versión publicada más nueva (el número ?v= de los scripts de index.html) y, si la hay, recarga la página.
// Nunca recarga en mitad de un minijuego o de una ventana abierta: espera a la siguiente ocasión.
{
const V=/\.js\?v=(\d+)/,mia=V.exec(document.querySelector('script[src*=".js?v="]')?.getAttribute('src')||'')?.[1];
const url=location.href.split('#')[0],CADA=3e5;
let nueva='',mirando=false;
const portada=()=>{const p=document.getElementById('portada');return !!p&&!p.hidden&&!p.classList.contains('va')};
const libre=()=>!document.querySelector('dialog[open]');
// Un solo intento por versión, para no entrar en bucle si el servidor aún reparte la página antigua.
function recarga(){
  try{if(sessionStorage.getItem('puestaAlDia')===nueva)return;sessionStorage.setItem('puestaAlDia',nueva)}catch{return}
  location.reload();
}
async function mira(vuelve){
  if(!mia||mirando||document.hidden)return;
  mirando=true;
  // 'reload' se salta la copia guardada en el móvil y la sustituye por la nueva
  try{const r=await fetch(url,{cache:'reload'});if(r.ok){const v=V.exec(await r.text())?.[1];nueva=v&&+v>+mia?v:''}}catch{}
  mirando=false;
  if(nueva&&!document.hidden&&(portada()||vuelve&&libre()))recarga();
}
addEventListener('DOMContentLoaded',()=>mira());
addEventListener('pageshow',e=>{if(e.persisted)mira(true)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)mira(true)});
setInterval(mira,CADA);
}
