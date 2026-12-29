// Los objetos que se mueven, la mochila y las sorpresas. Los datos y los dibujos están en objetos-datos.js.
// Se engancha solo a la portada de cada sitio de la ciudad (el svg de .hubS), por el nombre de su imagen. En la casa los
// objetos son como los juguetes: los pinta y los mueve casa-ui.js, que pide aquí el dibujo y el nombre.
//   s.obj   {k:{id:clase} de los que no vienen de una escena, l:{id:{sc,x,y,en,hu,per,ma}} de los que ya no están donde empezaron
//            (sc:'#' si se los han llevado), m:[id] lo que hay en la mochila, ab:{caja:1} las cajas abiertas, n: contador}
//   s.sorp  {proximo: cuándo sale la del día, r: retos hacia la siguiente, dia, n: las que han salido hoy por retos,
//            pend:[{id,por,sc}] las que esperan a que las abran, tengo:[números de surpriseCatalog]}
const Objetos=(()=>{
const $=i=>document.getElementById(i),Z=.62,FUERA='fuera',HAB_=()=>Object.keys(HABS);
let s,api,O;
/* ---------- qué es cada cosa ---------- */
// Los de la ciudad se llaman 'ob_farmacia_3' o, dentro de una caja, 'ob_farmacia_bot_1'; los de la casa, 'ob_dorm_2' y 'ob_dorm_caja_1'.
// Si uno de la casa (o un juguete) sale de ella, se le añade de qué casa es: 'ob_dorm_2__casa'.
const DE={},DECASA={},SITIOS=Object.keys(APOYOS);
for(const sc of SITIOS){SCENE_ITEMS[sc].forEach(([k,x,y],i)=>DE[`ob_${sc}_${i}`]={k,sc,x,y});
  for(const[c,o]of Object.entries(openableContainers[sc]))o.dentro.forEach((k,i)=>DE[`ob_${sc}_${c}_${i}`]={k,sc,en:c,hu:i,x:o.x,y:o.y})}
// Las cajas de la casa son muebles
for(const h of HAB_()){const c=openableContainers[h],m='caja_'+h;if(!c)continue;const T_=CAJAS[c.tipo];
  MUEBLES[m]={hab:h,n:c.n,c:c.c,x:c.x,y:c.y,s:'suelo',w:T_.w/2,abre:1,cont:1,sup:c.tipo==='taquilla'?[[-40,40,-150],[-40,40,-16]]:[[-70,70,-52]],a:(c_,e,on,oc,EST)=>T_.f(c_,EST?.['ab_'+m])[0]||' ',f:(c_,e,on,oc,EST)=>T_.f(c_,EST?.['ab_'+m])[1]};
  SCENE_ITEMS[h].forEach((x,i)=>DECASA[`ob_${h}_${i}`]={k:x[0],h,...(typeof x[1]==='string'?{m:x[1],dx:x[2],dy:x[3]}:{x:x[1],y:x[2]})});
  c.dentro.forEach((k,i)=>DECASA[`ob_${h}_caja_${i}`]={k,h,m,dx:T_.huecos[i][0],dy:T_.huecos[i][1]})}
const base=u=>u.split('__')[0],suya=u=>u.split('__')[1];
const clase=u=>O?.k[u]||DE[u]?.k||DECASA[base(u)]?.k||(JUGUETES[base(u)]?base(u):null);
const es=u=>!!(O?.k[u]||DE[u]||DECASA[base(u)]||suya(u)&&JUGUETES[base(u)]);
const BRILLO=[[-34,-62,9,0],[36,-34,8,.5],[24,-84,7,1]].map(([x,y,r,t])=>`<g class="chispa" style="animation-delay:${t}s">${estrella(x,y,r,'#fff3a8')}</g>`).join('');
const tipo=k=>OBJ[k][2]||'';
const dibK=k=>OBJ[k]?OBJ[k][1]+(tipo(k).includes('x')?BRILLO:''):cosa(k)||'';
const dib=u=>{if(u==='sorpresa')return G('scale(.9)',CAJA_S);const k=clase(u);return k?dibK(k):''},nombre=u=>{const k=clase(u);return u==='sorpresa'?'Sorpresa. Ábrela':OBJ[k]?.[0]||NJ[k]};
const comida=u=>{const k=clase(u);return OBJ[k]?tipo(k).includes('c'):!!(COMIDA[k]||PLATOS[k])};
const copia=u=>/^c\d+$/.test(u); // comida sacada de la cocina: allí hay más, así que al comerla se acaba
const guarda=()=>api.guardar(),art=t=>`<b>${t}</b>`,uno=l=>l[Math.random()*l.length|0];
const ver=(k,vb='-62 -122 124 130')=>`<svg viewBox="${vb}" aria-hidden="true">${dibK(k)}</svg>`;
/* ---------- la partida ---------- */
function repara(){
  O=s.obj;if(O?.v!==1)O=s.obj={v:1,k:{},l:{},m:[],ab:{},n:0};
  const casas=s.houses.filter(h=>h.estado?.q),en=new Set();
  O.m=[...new Set(O.m)].filter(u=>clase(u));for(const u of O.m){en.add(u);if(O.l[u])O.l[u]={sc:'#'}}
  for(const h of casas)for(const k of Object.keys(h.estado.q))if(es(k)&&!(DECASA[k]))en.has(k)?delete h.estado.q[k]:en.add(k);
  for(const[u,o]of Object.entries(O.l))if(o.sc==='#'?!en.has(u):en.has(u)||!clase(u)||!SITIOS.includes(o.sc))delete O.l[u];
  // Lo que no aparece por ningún lado: los regalos vuelven a la mochila; las copias de comida se olvidan
  for(const u in O.k)if(!en.has(u)&&!O.l[u]){if(copia(u)||!clase(u))delete O.k[u];else O.m.push(u)}
  // Lo de la casa que está apuntado como prestado y no lo tiene nadie, vuelve a casa
  for(const h of casas)for(const[k,o]of Object.entries(h.estado.q))if(o.h===FUERA&&(DECASA[k]||JUGUETES[k])){const u=k+'__'+h.houseId;if(!en.has(u)&&!O.l[u])delete h.estado.q[k]}}
// Pone en una casa los objetos que aún no tenga; con una habitación, coloca los suyos como al principio
function siembra(H,h){if(H.q.sorpresa&&S&&!S.pend.some(p=>p.sc==='casa:'+s.houseId))delete H.q.sorpresa;for(const[k,d]of Object.entries(DECASA)){if(H.q[k]&&(!h||d.h!==h||H.q[k].h===FUERA))continue;
  const m=d.m&&H.m[d.m],t=m?.t||1;H.q[k]=!d.m?{x:d.x,y:d.y,h:d.h}:!m||m.g&&!MUEBLES[d.m].cont?{x:Math.max(80,(m?.x||800)+d.dx),y:940,h:d.h}:{x:m.x+d.dx*t,y:m.y+d.dy*t,h:d.h,en:d.m}}}
/* ---------- la escena de un sitio ---------- */
let svg=null,sc='',arr=null;
const NS='http://www.w3.org/2000/svg',cont=()=>openableContainers[sc]||{},abierta=c=>!!O.ab[sc+':'+c];
const sitio=u=>O.l[u]||(DE[u]?{...DE[u]}:null);
const aqui=()=>[...Object.keys(DE).filter(u=>DE[u].sc===sc&&!O.l[u]),...Object.keys(O.l).filter(u=>O.l[u].sc===sc)];
const escalaEn=c=>/taq|vit/.test(cont()[c].tipo)?.68:.86;
const cosaG=(u,x,y,k=Z,ex='')=>`<g data-ob="${u}" class="ob" transform="translate(${x} ${y}) scale(${k})" role="button" aria-label="${nombre(u)}"${ex}><rect x="-46" y="-90" width="92" height="98" fill="#0000"/><g class="cu">${dib(u)}</g></g>`;
// Los personajes de la portada: quien.js los pinta con data-per, su sitio y su tamaño
const gente=()=>[...svg.querySelectorAll('[data-per]')].map(g=>{const[x,y,k]=g.dataset.en.split(',').map(Number);return{id:g.dataset.per,g,x,y,k,perro:esPerro(g.dataset.per),alto:(esPerro(g.dataset.per)?85*2.4:1000)*k}});
const mano=(p,ma)=>[p.x+ma*158*p.k,p.y-206*p.k];
function pinta(salta){
  if(!svg)return;const l=aqui(),per=gente(),cs=cont();let g='';const pisos=[],manos=[];
  for(const[c,o]of Object.entries(cs)){const T_=CAJAS[o.tipo],on=abierta(c),[a,f]=T_.f(o.c,on),d=on||T_.ver?l.filter(u=>sitio(u).en===c).map(u=>{const[hx,hy]=T_.huecos[sitio(u).hu]||T_.huecos[0];return[hy,cosaG(u,hx,hy,escalaEn(c),on?'':' pointer-events="none"')]}).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join(''):'';
    pisos.push([o.y,`<g data-co="${c}" class="ob" transform="translate(${o.x} ${o.y}) scale(${Z})" role="button" aria-label="${o.n}, ${on?'abierta':'cerrada'}"><rect x="${-T_.w/2}" y="${-T_.h}" width="${T_.w}" height="${T_.h}" fill="#0000"/><g class="cu">${a}${d}${f}</g></g>`])}
  for(const u of l){const o=sitio(u);if(o.en&&cs[o.en])continue;const p=o.per&&per.find(p=>p.id===o.per);p?manos.push(cosaG(u,...mano(p,o.ma),Z*.9)):pisos.push([o.y,cosaG(u,o.x,o.y)])}
  const r=S.pend.find(p=>p.sc===sc);if(r){const[x,y]=regaloEn();pisos.push([y,`<g data-so="${r.id}" class="ob" transform="translate(${x} ${y}) scale(.6)" role="button" tabindex="0" aria-label="Sorpresa. Ábrela">${CAJA_S}</g>`])}
  g=pisos.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')+manos.join('');
  let c=svg.querySelector('.objs');if(!c){c=document.createElementNS(NS,'g');c.setAttribute('class','objs');svg.append(c);escucha(c)}
  c.innerHTML=g;if(salta)brinca(salta)}
const brinca=(u,cl='hop')=>{const e=svg?.querySelector(`[data-ob="${u}"] .cu,[data-co="${u}"] .cu`);if(!e)return;e.classList.remove(cl);e.getBoundingClientRect();e.classList.add(cl)};
const punto=(x,y)=>{const m=svg.getScreenCTM();return{x:(x-m.e)/m.a,y:(y-m.f)/m.d}},lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const rueda=()=>svg.closest('.pasv');
function globo(x,y,t){const w=t.length*9+26,g=document.createElementNS(NS,'g');x=lim(x,w/2+6,1226-w/2);g.setAttribute('transform',`translate(${x} ${Math.max(40,y)})`);g.setAttribute('pointer-events','none');
  g.innerHTML=`<g class="pop">${R(-w/2,-22,w,34,16,'#fff',3,'#43203a')}<text y="2" text-anchor="middle" font-size="19" font-weight="600" fill="#43203a">${t}</text></g>`;svg.append(g);setTimeout(()=>g.remove(),1500)}
/* ---------- tocar y arrastrar en la escena ---------- */
function escucha(c){
  c.addEventListener('touchstart',e=>{if(e.target.closest('.ob'))e.preventDefault()},{passive:false}); // que el dedo no deslice la escena
  c.addEventListener('click',e=>e.stopPropagation());
  c.addEventListener('keydown',e=>{const r=e.target.closest('[data-so]');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();abreSorpresa(+r.dataset.so)}});
  c.addEventListener('pointerdown',e=>{if(arr||e.button)return;const g=e.target.closest('[data-ob],[data-co],[data-so]');if(!g)return;e.stopPropagation();c.setPointerCapture(e.pointerId);cierraBandeja();
    arr={id:e.pointerId,u:g.dataset.ob,co:g.closest('[data-co]')?.dataset.co,so:g.dataset.so,px:e.clientX,py:e.clientY,cx:e.clientX,cy:e.clientY,l:rueda().scrollLeft}});
  c.addEventListener('pointermove',e=>{if(!arr||e.pointerId!==arr.id||arr.dedo)return;arr.cx=e.clientX;arr.cy=e.clientY;
    if(!arr.ya){if(Math.hypot(arr.cx-arr.px,arr.cy-arr.py)<7)return;arr.ya=1;if(arr.u)coge()}
    if(arr.u)lleva();else rueda().scrollLeft=arr.l+arr.px-arr.cx});
  const fin=e=>{if(!arr||e.pointerId!==arr.id||arr.dedo)return;const a=arr;arr=null;cancelAnimationFrame(a.raf);
    if(a.ya){if(a.u)suelta(a,e.type==='pointercancel');return}if(e.type==='pointercancel')return;
    if(a.so)return abreSorpresa(+a.so);if(a.u)return toca(a.u);if(a.co)abreCaja(a.co)};
  c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin)}
function toca(u){const k=clase(u);brinca(u);Son.toca(/basket|futbol|playa|xPelota|pelota/.test(k)?'pelota':/tambor|xilo|maracas|flauta/.test(k)?'ritmo':/patito|pato/.test(k)?'pato':/x$/.test(OBJ[k]?.[2]||'')?'magia':'pop');
  const g=svg.querySelector(`[data-ob="${u}"]`).getBoundingClientRect(),p=punto(g.left+g.width/2,g.top);globo(p.x,p.y-8,nombre(u))}
function abreCaja(c){const k=sc+':'+c;if(O.ab[k])delete O.ab[k];else O.ab[k]=1;Son.toca(O.ab[k]?'abre':'cierra');pinta(c);guarda()}
// Al cogerlo sale de donde esté (una caja, una mano) y va encima de todo
function coge(){const u=arr.u,p=punto(arr.px,arr.py),b=svg.querySelector(`[data-ob="${u}"]`).getBoundingClientRect(),q=punto(b.left+b.width/2,b.bottom);arr.antes=O.l[u]?{...O.l[u]}:null;Son.toca('coge');
  arr.dx=lim(p.x-q.x,-28,28);arr.dy=lim(p.y-q.y,-50,-8);O.l[u]={sc,x:p.x-arr.dx,y:p.y-arr.dy};pinta();arr.g=svg.querySelector(`[data-ob="${u}"]`);arr.g.parentNode.append(arr.g);arr.g.classList.add('coge');borde()}
function lleva(){const o=O.l[arr.u],p=punto(arr.cx,arr.cy);o.x=lim(p.x-arr.dx,26,1206);o.y=lim(p.y-arr.dy,60,636);arr.g.setAttribute('transform',`translate(${o.x} ${o.y}) scale(${Z})`);document.querySelectorAll('.mochi').forEach(b=>b.classList.toggle('sobre',sobre(arr.cx,arr.cy)))}
// Cerca del borde de la pantalla, la escena se desliza sola
function borde(){if(!arr)return;const v=rueda(),r=v.getBoundingClientRect(),d=sobre(arr.cx,arr.cy)?0:arr.cx<r.left+44?-1:arr.cx>r.right-44?1:0;if(d){const a=v.scrollLeft;v.scrollLeft+=d*8;if(a!==v.scrollLeft&&arr.g)lleva()}arr.raf=requestAnimationFrame(borde)}
function vuelve(u,antes){if(antes)O.l[u]=antes;else delete O.l[u]}
function suelta(a,nada){const u=a.u;document.querySelectorAll('.mochi').forEach(b=>b.classList.remove('sobre'));
  if(nada){vuelve(u,a.antes);return pinta()}
  if(sobre(a.cx,a.cy)){if(llena()){vuelve(u,a.antes);pinta();return noCabe()}if(O.k[u])delete O.l[u];else O.l[u]={sc:'#'};mete(u);pinta();return}
  posa(u,a.antes,a)}
// Dónde se queda: en un personaje, en una caja abierta, en una mesa o en el suelo. antes: de dónde venía; deMo: salió de la mochila
function posa(u,antes,deMo){const o=O.l[u],y=o.y-22,per=gente(),cerca=(p,m)=>Math.abs(p.x-o.x)<m&&o.y>p.y-p.alto&&y<p.y-8;
  if(comida(u)){const p=per.filter(p=>cerca(p,p.perro?60:44)).sort((a,b)=>Math.abs(a.x-o.x)-Math.abs(b.x-o.x))[0];if(p)return come(u,p,antes,deMo===true)}
  for(const[c,b]of Object.entries(cont())){if(!abierta(c))continue;const T_=CAJAS[b.tipo];if(Math.abs(o.x-b.x)>T_.w*Z*.55||o.y<b.y-(T_.h+30)*Z||o.y>b.y+6)continue;
    const no=aqui().filter(q=>q!==u&&sitio(q).en===c).map(q=>sitio(q).hu),l=T_.huecos.map((h,i)=>[i,Math.hypot(b.x+h[0]*Z-o.x,b.y+h[1]*Z-o.y)]).filter(([i])=>!no.includes(i)).sort((a,b)=>a[1]-b[1]);
    if(!l.length){Son.toca('no');globo(b.x,b.y-T_.h*Z-20,'¡Está llena!');break}O.l[u]={sc,x:b.x,y:b.y,en:c,hu:l[0][0]};Son.toca('suelta');pinta(u);return guarda()}
  if(!comida(u)){const p=per.filter(p=>!p.perro&&!p.g.dataset.bebe&&cerca(p,46)).sort((a,b)=>Math.abs(a.x-o.x)-Math.abs(b.x-o.x))[0];
    if(p){const lleno=m=>aqui().find(q=>q!==u&&O.l[q]?.per===p.id&&O.l[q].ma===m),ma=o.x<p.x?-1:1,m=!lleno(ma)?ma:!lleno(-ma)?-ma:ma,q=lleno(m);if(q){const[x]=mano(p,m);O.l[q]={sc,x:x+m*30,y:Math.min(630,p.y+4)}}
      O.l[u]={sc,x:o.x,y:p.y,per:p.id,ma:m};Son.toca('magia');pinta(u);globo(p.x,p.y-p.alto-12,uno(['¡Para mí!','¡Gracias!','¡Qué chulo!','¡Me encanta!']));alegra(p);return guarda()}}
  const A=APOYOS[sc],su=A.suelo.find(([a,b])=>o.x>=a&&o.x<b)?.[2]??600,bajo=A.sup.filter(([a,b,h])=>o.x>=a-14&&o.x<=b+14&&h>=o.y-26&&h<su+60&&o.y<h+14).sort((a,b)=>a[2]-b[2])[0];
  // Si ya está a la altura del suelo se queda donde lo dejan; si no, cae hasta lo primero que encuentra
  const enSuelo=o.y>=su&&!(bajo&&bajo[2]-o.y<14),Y=enSuelo?o.y:bajo?bajo[2]:Math.min(636,su+6+Math.random()*18);if(bajo&&!enSuelo)o.x=lim(o.x,bajo[0]+8,bajo[1]-8);
  cae(u,o,Y)}
function cae(u,o,Y){const g=svg.querySelector(`[data-ob="${u}"]`),y0=o.y,t0=performance.now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches?0:Math.min(380,80+Math.abs(Y-y0)*1.2);o.y=Math.round(Y);o.x=Math.round(o.x);guarda();
  const f=t=>{if(!g?.isConnected)return;const v=D?Math.min(1,Math.max(0,(t-t0)/D)):1;g.setAttribute('transform',`translate(${o.x} ${y0+(Y-y0)*v*v}) scale(${Z})`);if(v<1)return requestAnimationFrame(f);Son.toca('suelta');if(!arr?.ya)pinta(u)};requestAnimationFrame(f)}
const alegra=p=>{p.g.classList.remove('alegre');p.g.getBoundingClientRect();p.g.classList.add('alegre')};
// Comer: da un bocado y el objeto vuelve a donde estaba, para que siempre haya
function come(u,p,antes,deMo){Son.toca('come');alegra(p);globo(p.x,p.y-p.alto-12,p.perro?'¡Guau, qué rico!':uno(['¡Ñam, ñam!','¡Qué rico!','¡Mmm!']));
  if(copia(u)){delete O.l[u];delete O.k[u]}else if(deMo){if(O.k[u])delete O.l[u];else O.l[u]={sc:'#'};O.m.push(u);botones()}else vuelve(u,antes);
  pinta();const g=svg.querySelector(`[data-ob="${u}"]`);if(g){g.style.visibility='hidden';setTimeout(()=>{g.style.visibility='';brinca(u)},900)}guarda()}
/* ---------- la mochila ---------- */
const MOCHI=`<svg viewBox="-52 -98 104 104" aria-hidden="true">${OBJ.mochilaR[1]}</svg>`,llena=()=>O.m.length>=dropTimer.mochila;
const visible=b=>$('mini').hidden?!!b.closest('#casa')&&$('casa').dataset.modo!=='decorar':!!b.closest('#mini');
const sobre=(x,y)=>[...document.querySelectorAll('.mochi')].some(b=>{if(!visible(b))return false;const r=b.getBoundingClientRect();return x>r.left-14&&x<r.right+14&&y>r.top-14&&y<r.bottom+14});
const noCabe=()=>{Son.toca('no');Juego.aviso('La mochila está llena. Saca algo antes de guardar más.')};
function mete(u){O.m.push(u);Son.toca('plop');botones(1);guarda()}
function botones(salta){for(const b of document.querySelectorAll('.mochi')){b.querySelector('span').textContent=O.m.length||'';b.setAttribute('aria-label',`Mochila: ${O.m.length} de ${dropTimer.mochila}`);if(salta){b.classList.remove('hop');b.getBoundingClientRect();b.classList.add('hop')}}
  const t=document.querySelector('.bandm');if(t)t.innerHTML=dentro()}
const boton=()=>`<button class="mochi" type="button">${MOCHI}<span></span></button>`;
const dentro=()=>`<div class="hm">${O.m.map(u=>`<button data-mo="${u}" aria-label="Sacar: ${nombre(u)}">${ver(clase(u))}<b>${nombre(u)}</b></button>`).join('')}${O.m.length?'':'<p>La mochila está vacía. Arrastra algo hasta ella y llévatelo a otro sitio.</p>'}</div><p class="pie">${O.m.length} de ${dropTimer.mochila} · ${cuando()}</p>`;
function cierraBandeja(){const t=document.querySelector('.bandm');if(!t)return false;t.remove();return true}
document.addEventListener('click',e=>{const b=e.target.closest('.mochi');if(!b)return;e.stopPropagation();Son.toca('tic');if(cierraBandeja())return;const t=document.createElement('div');t.className='bandm';t.setAttribute('role','group');t.setAttribute('aria-label','Lo que hay en la mochila');t.innerHTML=dentro();b.after(t)},true);
document.addEventListener('pointerdown',e=>{if(document.querySelector('.bandm')&&!e.target.closest('.bandm,.mochi'))cierraBandeja()},true);
// Sacar algo: se arrastra hasta la escena o, con un toque, aparece en medio
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('[data-mo]');if(!b||arr||e.button)return;arr={id:e.pointerId,mo:b.dataset.mo,dedo:1,px:e.clientX,py:e.clientY}});
document.addEventListener('pointermove',e=>{if(!arr?.dedo||e.pointerId!==arr.id)return;if(!arr.v){if(Math.hypot(e.clientX-arr.px,e.clientY-arr.py)<9)return;Son.toca('coge');const v=document.createElement('div');v.className='lleva';v.innerHTML=ver(clase(arr.mo));document.body.append(v);arr.v=v;const t=document.querySelector('.bandm');if(t)t.style.opacity=0}
  arr.v.style.left=e.clientX+'px';arr.v.style.top=e.clientY+'px'});
let recien=0;
for(const n of['pointerup','pointercancel'])document.addEventListener(n,e=>{if(!arr?.dedo||e.pointerId!==arr.id)return;const a=arr;arr=null;if(!a.v)return;recien=Date.now();a.v.remove();cierraBandeja();if(n==='pointerup'&&!sobre(e.clientX,e.clientY))saca(a.mo,e.clientX,e.clientY+18)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-mo]');if(!b||Date.now()-recien<300)return;cierraBandeja();const r=(enSitio()?rueda():$('rol')).getBoundingClientRect();saca(b.dataset.mo,r.left+r.width/2,r.top+r.height*.62)});
const enSitio=()=>!$('mini').hidden&&svg?.isConnected;
function saca(u,x,y){const i=O.m.indexOf(u);if(i<0)return;
  if(!enSitio()){O.m.splice(i,1);botones();Casa.recibe(u,x,y);return guarda()}
  if(aqui().length>=TOPE_ESC){Son.toca('no');return Juego.aviso('Aquí ya no caben más cosas.')}
  O.m.splice(i,1);botones();const p=punto(x,y);O.l[u]={sc,x:lim(p.x,26,1206),y:lim(p.y,60,636)};pinta();posa(u,null,true);guarda()}
const TOPE_ESC=40;
// Devolverlo a su sitio de siempre, si es de aquí, es dejarlo donde caiga: por eso no hay botón de ordenar
/* ---------- de la casa a la mochila y al revés; casa-ui.js pone y quita ---------- */
// Con qué nombre entra en la mochila algo de una casa. null: no se puede sacar
function sale(k){if(COMIDA[k]||PLATOS[k]){const u='c'+(++O.n);O.k[u]=/^mz/.test(k)?'manzana':k;return u}if(JUGUETES[k]||DECASA[k])return k+'__'+s.houseId;return es(k)?k:null}
// Con qué nombre se queda en la casa abierta: si es de aquí, con el suyo
function llega(u,H){if(suya(u)===s.houseId){return base(u)}const k=O.k[u];
  if(copia(u)&&(COMIDA[k]?H.q[k]?.en==='nevera':PLATOS[k]&&H.q[k]?.g)){delete O.k[u];return k}return u}
/* ---------- las sorpresas ---------- */
let S;const PAPEL='#8a5cc2';
const CAJA_S=`<g class="luz_"><circle cy="-60" r="104" fill="#fff3a8" opacity=".35"/><circle cy="-60" r="80" fill="#fff3a8" opacity=".5"/></g><rect x="-90" y="-150" width="180" height="156" fill="#0000"/><g class="bote">${R(-58,-78,116,78,8,PAPEL)+R(-11,-78,22,78,0,'#ffe27a')+R(-66,-100,132,28,7,cla(PAPEL,.25))+R(-12,-100,24,28,0,'#ffe27a')+P('M0-100C-46-140-56-92 0-100C56-92 46-140 0-100Z','#ffe27a',4)}${[[-34,-50],[34,-28],[-30,-18],[36,-56]].map(([x,y])=>estrella(x,y,9,'#fff')).join('')}</g><g class="chispa">${estrella(-74,-112,15,'#fff3a8')}</g><g class="chispa" style="animation-delay:.6s">${estrella(78,-84,12,'#fff3a8')}</g>`;
const medianoche=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()+1).getTime()};
const lugarDe=x=>x.startsWith('mapa:')?x.slice(5):x.startsWith('casa:')?x.slice(5):x.startsWith('cole-')?'cole':x.startsWith('parque-')?'parque':x==='cajas'?'super':x.startsWith('cafeteria')?'cafeteria':x;
const nomLugar=p=>{const id=lugarDe(p.sc);return p.sc.startsWith('casa:')?Viviendas.busca(s,id)?.name||'casa':Quien.sitio(id)};
function preparaSorpresas(){S=s.sorp;if(!Array.isArray(S?.pend))S=s.sorp={proximo:0,r:0,dia:'',n:0,pend:[],tengo:[],id:0};S.pend=S.pend.filter(p=>LUGARES.some(l=>l.id===lugarDe(p.sc)));mira()}
// La del día espera en un sitio de la ciudad. Mientras no se abra no sale otra. Si se cambia la hora del móvil, no se queda bloqueada
function mira(){if(S.proximo>medianoche())S.proximo=medianoche();if(Date.now()<S.proximo||S.pend.some(p=>p.por==='dia'))return;const l=LUGARES.filter(l=>l.abre&&!l.casa);S.pend.push({id:++S.id,por:'dia',sc:'mapa:'+uno(l).id});guarda();Ciudad.placas();avisa()}
const avisa=()=>{const p=S.pend.find(p=>p.por==='dia');if(p&&$('portada').hidden&&!$('casa').hidden&&$('mini').hidden&&!document.querySelector('dialog[open]')&&avisa.id!==p.id){avisa.id=p.id;Juego.aviso(`¡Hay una sorpresa en la ciudad! Mira el mapa.`)}};
function cuando(){if(S.pend.length)return`Hay una sorpresa: ${nomLugar(S.pend[0])}`;const m=Math.max(1,Math.ceil((S.proximo-Date.now())/6e4));return`Próxima sorpresa en ${m>=60?`${Math.floor(m/60)} h y ${m%60} min`:`${m} min`}`}
// Cada dos retos de la casa o minijuegos con dos estrellas o más
function reto(){if(!S)return;if(S.dia!==HOY()){S.dia=HOY();S.n=0}if(S.n>=dropTimer.maxPorRetosAlDia||++S.r<dropTimer.retosPorSorpresa)return;S.r=0;S.n++;
  const p={id:++S.id,por:'retos',sc:!$('mini').hidden&&sc&&SITIOS.includes(sc)&&Mini.enSitio()?sc:'casa:'+s.houseId};S.pend.push(p);if(p.sc.startsWith('casa:'))Casa.sorpresa();guarda();
  setTimeout(()=>Juego.aviso(`¡Has ganado una sorpresa! Está en ${nomLugar(p)}.`),3400)}
const regaloEn=()=>({farmacia:[375,632],gimnasio:[250,625],panaderia:[210,630],cajas:[560,560],'cole-aula':[170,630],'cole-comedor':[170,632],'cole-gimnasio':[760,610],'cole-patio':[330,625],'parque-infantil':[840,625],'parque-deportes':[230,590],'parque-skate':[600,625],lago:[650,360],cafeteria:[230,628],'cafeteria-terraza':[260,625]})[sc]||[616,620];
// En el mapa se ven todas las que esperan
const mapa=()=>!S?'':LUGARES.map(l=>{const p=S.pend.filter(p=>lugarDe(p.sc)===l.id);return p.length?`<button class="sorp" data-sorpresa="${p[0].id}" style="left:${(l.x+l.w*.5+(l.casa?70:-l.w*.3))/MAPA[0]*100}%;top:${(l.y+l.h*.72)/MAPA[1]*100}%" aria-label="Sorpresa en ${l.n}. Ábrela"><svg viewBox="-100 -165 200 175" aria-hidden="true">${CAJA_S}</svg></button>`:''}).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-sorpresa]');if(b)abreSorpresa(+b.dataset.sorpresa)});
const GR='<svg viewBox="-112 -172 224 184" aria-hidden="true">';
function abreSorpresa(id){const p=S.pend.find(p=>p.id===id);if(!p||document.querySelector('dialog[open]'))return;Son.toca('magia');
  Juego.abre(`<div class="gr sorpG">${GR}${CAJA_S}</svg></div><h2>¡Una sorpresa!</h2><div class="bts"><button class="g" id="sorpya">Abrir</button></div>`);$('sorpya').onclick=()=>daSorpresa(p)}
function daSorpresa(p){if(!S.pend.includes(p))return;S.pend=S.pend.filter(x=>x!==p);if(p.por==='dia')S.proximo=medianoche();if(p.sc.startsWith('casa:'))Casa.sinSorpresa(p.sc.slice(5));Son.toca('regalo');
  const l=surpriseCatalog.map((_,i)=>i).filter(i=>!S.tengo.includes(i));
  if(l.length){const i=uno(l),[n,ks]=surpriseCatalog[i];S.tengo.push(i);for(const k of ks){const u='r'+(++O.n);O.k[u]=k;O.m.push(u)}
    Juego.abre(`<div class="gr pop packs">${ks.map(k=>ver(k,'-54 -104 108 110')).join('')}</div><h2>¡${n}!</h2><p>${ks.length>1?'Están':'Está'} en tu mochila. Puedes ${ks.length>1?'llevarlos':'llevarlo'} a cualquier sitio.</p><p class="nota">Sorpresas: ${S.tengo.length} de ${surpriseCatalog.length}</p><div class="bts"><button class="g" data-cierra>¡Qué bien!</button></div>`);botones(1)}
  else{Juego.suma(dropTimer.monedasSiYaTieneTodo);Juego.abre(`<div class="gr pop">${MON}</div><h2>¡${dropTimer.monedasSiYaTieneTodo} monedas!</h2><p>Ya tienes todas las sorpresas.</p><div class="bts"><button class="g" data-cierra>¡Qué bien!</button></div>`)}
  guarda();if(enSitio())pinta();Ciudad.placas()}
/* ---------- engancharse a las portadas ---------- */
function engancha(){const v=[...document.querySelectorAll('#mini .hubS .pasv:not(.fuera)>svg')].at(-1);if(!v){if(svg&&!svg.isConnected)svg=null;return}if(v.querySelector('.objs'))return;
  const n=v.querySelector('image')?.getAttribute('href')?.replace(/\.jpg.*$/,'');if(!SITIOS.includes(n))return;svg=v;sc=n;arr=null;pinta();
  const h=v.closest('.hubS');if(!h.querySelector('.mochi'))h.insertAdjacentHTML('beforeend',boton());botones()}
return{es,comida,dib,nombre,sobre,llena,noCabe,mete,sale,llega,siembra,copia,reto,mapa,abreSorpresa,cierraBandeja,clase,
  sorpresaDe:c=>S.pend.find(p=>p.sc==='casa:'+c),olvida:u=>{delete O.k[u];delete O.l[u]},CAJA_S,
  prepara(e,a){s=e;api=a;repara()},
  iniciar(){preparaSorpresas();new MutationObserver(engancha).observe($('mini'),{childList:true,subtree:true});$('casa').insertAdjacentHTML('beforeend',boton());botones();setInterval(()=>{mira();avisa()},5000)}};
})();
