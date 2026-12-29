// La cafetería: el interior (cafeteria.jpg) y la terraza (cafeteria-terraza.jpg), unidos por la puerta y los carteles de madera.
// Lleva cuatro minijuegos por edades (ver `edades` en minijuegos.js); cada uno recibe (edad 1 a 3, caja, fin, reto).
// La dificultad está en las listas NIV_…: una fila por edad y, en cada una, los tres niveles. Los dibujos, en cafeteria-dibujos.js.
const CAFETERIA=(()=>{
const{espera,pon,uno,az,ayuda,edades}=Mini.ut,{arrastra,marcoC,no,din,cajon,suma,enBandeja,eu,al,cliente}=SUPERMERCADO.ut,{eligeYpon}=PANADERIA.ut,{tanda,pag,reloj,conReloj,para,TARDE}=FARMACIA.ut,{cartel}=PARQUE_D;
const{COLOR,TIPO,pieza,nomPieza,CARTA,INGR,RECETAS,TOPIN,batido,batidora,MANTEL,mesa,enMesa,bandeja,TAZASUCIA,VAPOR,TX}=CAFE_D;
const ANCHO=1232,ALTO=644,BONO=3,dib=(g,k=1)=>pon('',k===1?g:G(`scale(${k})`,g),'-54 -90 108 96'),dd=k=>dib(CARTA[k][1]),nom=k=>CARTA[k][0],VENTA=Object.keys(CARTA);
/* ---------- las dos zonas, en píxeles de la imagen (1232 x 644) ---------- */
// ir: a qué zona lleva cada cartel (o 'ciudad'); lado: hacia dónde apunta. zonas: lo que se toca (juego, o `hace` si no es un minijuego); rot: sitio del rótulo
const ZONAS={
interior:{n:'Cafetería',corto:'Interior',img:'cafeteria.jpg',foco:.5,titulo:[616,132],
 signs:[{x:1136,y:531,lado:1,ir:'terraza'}],puerta:{x:1050,y:114,w:122,h:360,ir:'terraza',lado:1},
 zonas:{vitrina_dulces:{n:'Vitrina de dulces',x:784,y:346,w:236,h:166,juego:'caf_ord',rot:[904,418]},batidora_smoothies:{n:'Batidos',x:792,y:292,w:130,h:54,juego:'caf_bat',rot:[846,284]},
  caja_registradora:{n:'Caja registradora',x:526,y:326,w:114,h:90,juego:'caf_cob',rot:[590,432]},maquina_cafe:{n:'Máquina de café',x:684,y:314,w:106,h:72,hace:'cafe'},mesas_interior:{n:'Mesas de dentro',x:92,y:422,w:712,h:206,juego:'caf_ser',rot:[380,612]}},
 gente:[[0,872,622,.2],[1,966,630,.2]]},
terraza:{n:'Terraza',corto:'Terraza',img:'cafeteria-terraza.jpg',foco:.5,titulo:[616,132],
 signs:[{x:116,y:226,lado:1,ir:'interior'},{x:112,y:286,lado:-1,ir:'ciudad'}],
 zonas:{mesas_terraza:{n:'Mesas de la terraza',x:84,y:360,w:934,h:264,juego:'caf_ser',rot:[812,606]},carrito_batidos:{n:'Carrito de batidos',x:390,y:404,w:170,h:206,juego:'caf_bat',rot:[476,386]},vitrina_terraza:{n:'Vitrina de la terraza',x:1026,y:370,w:206,h:240,juego:'caf_ord',rot:[1112,356]},pizarra_menu:{n:'Pizarra del menú',x:288,y:510,w:100,h:126,hace:'menu'}},
 gente:[[4,626,616,.2],[2,1000,626,.2]]},
};
let zona='interior',camino=[];
const marco=(c,a,b,z='')=>marcoC(c,a,b,`far caf ${zona==='terraza'?'ter ':''}${z}`),persona=q=>ayuda().mu(q,0,0,.4);
/* ---------- 1. el batido ---------- */
// i: ingredientes; ofe: cuántos se ofrecen; cli: clientes seguidos; s: segundos; dib: la receta lleva dibujos
const NIV_BAT=[
[{i:2,ofe:4,dib:1},{i:2,ofe:6,dib:1},{i:3,ofe:8,dib:1}],
[{i:3,ofe:6,dib:1},{i:3,ofe:8},{i:4,ofe:8}],
[{i:3,ofe:8,cli:2,s:75},{i:4,ofe:8,cli:2,s:80},{i:4,ofe:8,cli:3,s:110}],
];
function licua(e,c,fin,reto){let antes=[];const familia=az([0,1,2,3,4]);let turno=0;
  tanda((ro,nv,acaba)=>{const N=NIV_BAT[e-1][nv-1],CLI=N.cli||1,rs=az(RECETAS.filter(r=>!antes.includes(r))).slice(0,CLI),orden=e===3;antes=rs;let mal=false,k=0,q=0;
    const{$,di}=marco(c,`${N.s?reloj(N.s):''}<div id="cl"></div><div class="licua" data-z="1" id="li"></div>`,'','bat');
    if(N.s)conReloj($,N.s,()=>{mal=true;Son.toca('timbre');di(TARDE)});
    const sirve=()=>{const r=rs[k],pide=r.i.slice(0,N.i),dentro=[],copa=uno(['g','p']),top=uno(Object.keys(TOPIN)),ofe=az([...pide,...az(Object.keys(INGR).filter(x=>!pide.includes(x))).slice(0,N.ofe-N.i)]);let paso='mete',vaso='',ya=false;q=familia[turno++%5];
      const nota=()=>`<div class="receta ${N.dib&&e===1?'dibus':''}"><b>${r.n}</b>${pide.map((x,j)=>`<span class="${dentro.includes(x)?'ya':''}">${orden?`<i>${j+1}</i>`:''}${N.dib?dib(INGR[x][1]):''}${INGR[x][0]}</span>`).join('')}${e>1?`<span class="${vaso?'ya':''}">${orden?`<i>${N.i+1}</i>`:''}Vaso ${copa==='g'?'grande':'pequeño'}</span><span class="${paso==='fin'?'ya':''}">${orden?`<i>${N.i+2}</i>`:''}Con ${TOPIN[top][0].toLowerCase()}</span>`:''}</div>`;
      const ver=()=>{$('bo').innerHTML=nota()},maquina=(col='',bate='')=>$('li').innerHTML=`<svg viewBox="-100 -230 200 240" aria-hidden="true"><g class="${bate}">${batidora(dentro,col)}</g></svg>`;
      const copaEn=t=>$('li').innerHTML=`<svg viewBox="-100 -176 200 186" aria-hidden="true"><g class="pop">${batido(r.c,vaso||'g',t)}</g></svg>`;
      const falla=(b,t)=>{mal=true;no(b);di(t)};
      $('cl').innerHTML=cliente(q,nota());maquina();
      $('cb').innerHTML=`<div class="ingre">${ofe.map(x=>`<button data-d="${x}" aria-label="${INGR[x][0]}">${dib(INGR[x][1])}${INGR[x][0]}</button>`).join('')}</div><button class="darv" id="mez">¡Mezclar!</button>`;
      di(pag(ro,nv,CLI>1?`Cliente ${k+1} de ${CLI}: sigue el orden exacto.`:e===1?'Pon los ingredientes y toca ¡Mezclar!':'Sigue la receta. Después, el vaso y el adorno.'));
      arrastra(c,b=>{if(paso!=='mete')return;const x=b.dataset.d;
        if(dentro.includes(x)){no(b);return di(`${INGR[x][0]}: ya está dentro.`)}
        if(!pide.includes(x))return falla(b,`${INGR[x][0]}: eso no va en esta receta.`);
        if(orden&&x!==pide[dentro.length])return falla(b,'Eso va después. Mira los números.');
        dentro.push(x);b.style.opacity=.35;Son.toca('plop');maquina();ver();di(dentro.length<N.i?'¡Muy bien!':'¡Ya está todo! Toca ¡Mezclar!');$('mez').classList.toggle('sigue',dentro.length===N.i)});
      const listo=()=>{if(ya)return;ya=true;paso='fin';ver();copaEn(e>1?top:'');Son.toca('chupa');$('bo').innerHTML='<b>¡Mmm, qué rico!</b>';k++;
        if(k<CLI){di('¡Batido listo! Que pase el siguiente.');return espera(sirve,1300)}
        if(N.s)para($);espera(()=>acaba(!mal,di,'¡Qué batido tan rico!',q),500)};
      const topin=()=>{paso='top';ver();copaEn('');di('Y ahora, ¿qué lleva encima?');$('cb').innerHTML=`<div class="cosas" style="--c:2">${az(Object.keys(TOPIN)).map(t=>`<button data-t="${t}" aria-label="${TOPIN[t][0]}">${dib(TOPIN[t][1])}${TOPIN[t][0]}</button>`).join('')}</div>`};
      const vasos=()=>{paso='vaso';ver();di('¿En qué vaso va?');$('cb').innerHTML=`<div class="vasos">${az(['g','p']).map(t=>`<button data-c="${t}" aria-label="Vaso ${t==='g'?'grande':'pequeño'}">${pon('',batido('',t),'-60 -122 120 128')}</button>`).join('')}</div>`};
      $('cb').onclick=ev=>{const b=ev.target.closest('button');if(!b||paso==='fin'||paso==='bate')return;
        if(b.id==='mez'){if(dentro.length<N.i){no($('li'));return di('Todavía falta algo. Mira la receta.')}
          paso='bate';b.disabled=true;Son.toca('bate');maquina(r.c,'bate');di('¡Brrrrrr!');return espera(()=>{maquina(r.c);e===1?listo():vasos()},1100)}
        if(b.dataset.c&&paso==='vaso'){if(b.dataset.c!==copa)return falla(b,`Ese no es. Pide el vaso ${copa==='g'?'grande':'pequeño'}.`);vaso=copa;Son.toca('pop');return topin()}
        if(b.dataset.t&&paso==='top'){if(b.dataset.t!==top)return falla(b,`${TOPIN[b.dataset.t][0]}: eso no lo ha pedido.`);Son.toca('plop');listo()}}};
    sirve()},fin,reto)}
/* ---------- 2. servir las mesas ---------- */
// m: mesas; k: cosas por mesa; ofe: cuántas se ofrecen; pista: cómo se dice la mesa; v: viajes; cli: clientes; pac: segundos de paciencia
const NIV_SER=[
[{m:2,k:1,ofe:2},{m:3,k:1,ofe:4},{m:3,k:2,ofe:6}],
[{m:3,k:3,ofe:6,pista:'num',v:1},{m:3,k:3,ofe:6,pista:'mantel',v:2},{m:4,k:4,ofe:8,pista:'cuenta',v:2}],
[{m:3,k:1,cli:4,pac:28,ofe:4},{m:3,k:2,cli:5,pac:30,ofe:6},{m:4,k:2,cli:7,pac:32,ofe:6}],
];
const PERDONA=1,VBM='-124 -404 248 312';
const cuantas=(l,k)=>l.filter(x=>x===k).length;
function sirve(e,c,fin,reto){tanda((ro,nv,acaba)=>[null,facilS,viajeS,horaS][e](NIV_SER[e-1][nv-1],c,ro,nv,acaba),fin,reto)}
const vitrina=l=>`<div class="vitri far3" style="--c:${l.length>6?4:l.length>4?3:l.length}">${l.map(k=>`<button data-d="${k}" aria-label="${nom(k)}">${dd(k)}${nom(k)}</button>`).join('')}</div>`;
const mesasH=(n,dentro)=>`<div class="mesas ${n===4?'cuatro':''}" style="--c:${n===4?2:n}" id="ms">${Array.from({length:n},(_,i)=>`<button class="mesa" data-z="${i}" id="m${i}" aria-label="Mesa ${i+1}">${dentro(i)}</button>`).join('')}</div>`;
const puesto=l=>enMesa(l.map(k=>CARTA[k][1])),dibMesa=(q,m,i,g)=>pon('',mesa(q===null?'':persona(q),m,i+1,g),VBM);
// Lo que pide una mesa: se apaga lo que ya tiene
const pideH=(pide,hay)=>{const v=[...hay];return pide.map(k=>{const j=v.indexOf(k);if(j>=0)v.splice(j,1);return`<span class="${j>=0?'ya':''}">${dd(k)}</span>`}).join('')};
const oferta=(pide,n)=>{const s=[...new Set(pide)];return az([...s,...az(VENTA.filter(k=>!s.includes(k))).slice(0,Math.max(0,n-s.length))])};
// Pequeños: cada dulce a la mesa que lo pide
function facilS(N,c,ro,nv,acaba){const gente=az([0,1,2,3,4]),man=az(Object.keys(MANTEL)),ks=az(VENTA),pide=Array.from({length:N.m},(_,i)=>ks.slice(i*N.k,i*N.k+N.k)),hay=pide.map(()=>[]);let mal=false,quedan=N.m*N.k;
  const dentro=i=>`<span class="pidem">${pideH(pide[i],hay[i])}</span>${dibMesa(gente[i],man[i],i,puesto(hay[i]))}`;
  const{$,di}=marco(c,mesasH(N.m,dentro),vitrina(oferta(pide.flat(),N.ofe)));di(pag(ro,nv,'Lleva a cada mesa lo que ha pedido.'));
  eligeYpon(c,(b,z)=>{const k=b.dataset.d,i=+z.dataset.z;if(!quedan)return;if(!pide[i].includes(k)){mal=true;no(z);return di(`${nom(k)}: esta mesa no lo ha pedido.`)}
    if(hay[i].includes(k)){no(z);return di('Eso ya está en la mesa.')}
    hay[i].push(k);z.innerHTML=dentro(i);Son.toca('plop');di('¡Buen provecho!');if(!--quedan)acaba(!mal,di,'¡Todas las mesas servidas!')},b=>di(`${nom(b.dataset.d)}: ¿a qué mesa va?`))}
// Medio: se llena la bandeja con el pedido y se lleva entera a su mesa
function viajeS(N,c,ro,nv,acaba){const gente=az([0,1,2,3,4]),man=az(Object.keys(MANTEL)),van=az([...Array(N.m).keys()]).slice(0,N.v),hay=Array.from({length:N.m},()=>[]);let mal=false,v=0,m,pide,lleva;
  const dentro=i=>dibMesa(gente[i],man[i],i,puesto(hay[i]));
  const{$,di}=marco(c,`<div class="boca" id="bo"></div>${mesasH(N.m,dentro)}`,'<div id="vi" style="width:100%"></div><div class="llevar" data-z="T" id="tr"></div>');
  const cuenta=n=>{const a=al(1,5);return uno([0,1])||n===1?`${n+a} − ${a}`:(()=>{const b=al(1,n-1);return`${n-b} + ${b}`})()};
  const llena=()=>lleva.length===pide.length,ver=()=>{$('nt').innerHTML=pideH(pide,lleva);$('tr').innerHTML=`<button data-d="T" class="${llena()?'lista2':''}" aria-label="Bandeja">${pon('',bandeja(lleva.map(k=>CARTA[k][1])),'-138 -66 276 96')}</button>`};
  const viaje=()=>{m=van[v];lleva=[];const ks=az(VENTA);pide=nv===3?az([ks[0],ks[0],ks[1],ks[2]]):ks.slice(0,N.k);
    $('bo').innerHTML=`Para la <b>${N.pista==='num'?`mesa ${m+1}`:N.pista==='mantel'?`mesa del mantel ${MANTEL[man[m]][0]}`:`mesa ${cuenta(m+1)}`}</b><div class="pidem" id="nt"></div>`;$('vi').innerHTML=vitrina(oferta(pide,N.ofe));ver();
    di(pag(ro,nv,'Llena la bandeja y llévala a su mesa.'))};
  viaje();
  const cae=(b,z)=>{const k=b.dataset.d,d=z.dataset.z;if(v>=N.v)return;
    if(k!=='T'){if(d!=='T')return di('Primero, a la bandeja.');if(cuantas(lleva,k)>=cuantas(pide,k)){if(!pide.includes(k))mal=true;no(b);return di(pide.includes(k)?`${nom(k)}: ya hay bastante.`:`${nom(k)}: eso no lo han pedido.`)}
      lleva.push(k);Son.toca('plop');ver();return di(llena()?'¡Bandeja completa! ¿A qué mesa va?':'¡Eso es!')}
    if(d==='T')return;if(!llena()){no($('tr'));return di('A la bandeja todavía le falta algo.')}
    if(+d!==m){mal=true;no(z);return di('¡Uy! Esa no es la mesa. Lee otra vez el pedido.')}
    hay[m]=lleva;z.innerHTML=dentro(m);$('tr').innerHTML='';Son.toca('timbre');v++;if(v<N.v){di('¡Servida! Otro pedido.');return espera(viaje,1100)}acaba(!mal,di,'¡Ni una mesa confundida!',gente[m])};
  arrastra(c,cae,b=>{if(b.dataset.d!=='T')return $('tr');if(llena()){b.classList.toggle('eleg');Son.toca('tic');di('¿A qué mesa la llevas?')}else{no(b);di('A la bandeja todavía le falta algo.')}return null});
  $('ms').onclick=ev=>{const z=ev.target.closest('[data-z]'),b=c.querySelector('.llevar .eleg');if(z&&b)cae(b,z);else if(z&&lleva.length&&llena())di('Toca antes la bandeja para cogerla.')}}
// Reto: van llegando clientes, cada uno con su paciencia, y al terminar hay que recoger la taza
function horaS(N,c,ro,nv,acaba){const man=az(Object.keys(MANTEL)),M=Array.from({length:N.m},()=>({est:'libre',vez:0})),ofe=az(VENTA).slice(0,N.ofe);let entran=0,recogidas=0,fallos=0,tarde=0,hecho=false;
  const dentro=i=>{const o=M[i];return`<span class="pidem">${o.est==='espera'?pideH(o.pide,o.hay):o.est==='sucia'?'¡Recoge!':o.est==='come'?'¡Qué rico!':'Libre'}</span>${dibMesa('espera come'.includes(o.est)?o.q:null,man[i],i,o.est==='sucia'?G('translate(0 -170) scale(.8)',TAZASUCIA):o.est==='libre'?'':puesto(o.hay))}`};
  const{$,di}=marco(c,mesasH(N.m,()=>''),`${vitrina(ofe)}<p class="marca" id="ma"></p>`);
  // La barra de paciencia va aparte para que no vuelva a empezar cada vez que se redibuja la mesa
  for(let i=0;i<N.m;i++)$('m'+i).innerHTML=`<div id="d${i}" style="width:100%"></div><div class="reloj" id="p${i}" style="visibility:hidden"><i></i></div>`;
  const pinta=i=>{$('d'+i).innerHTML=dentro(i);$('m'+i).className='mesa '+M[i].est;$('m'+i).setAttribute('aria-label',`Mesa ${i+1}: ${{libre:'libre',espera:'quiere '+(M[i].pide||[]).map(nom).join(' y '),come:'comiendo',sucia:'recoger la taza'}[M[i].est]}`)};
  const marca=()=>$('ma').innerHTML=`Tazas recogidas: <b>${recogidas}</b> de ${N.cli} <small>${tarde?'':PERDONA-fallos>0?'Puedes fallar 1 vez':'Sin más fallos'}</small>`;
  const llega=i=>{if(entran>=N.cli)return;entran++;const o=M[i],aqui=M.map(x=>x.est==='espera'||x.est==='come'?x.q:-1);o.vez++;const v=o.vez;Object.assign(o,{est:'espera',hay:[],pide:az(ofe).slice(0,N.k===1?1:al(1,N.k)),q:uno([0,1,2,3,4].filter(q=>!aqui.includes(q)))});
    pinta(i);const p=$('p'+i);p.style.visibility='';p.className='reloj';p.innerHTML=`<i style="animation-duration:${N.pac}s"></i>`;Son.toca('timbre');
    espera(()=>{if(o.vez===v&&o.est==='espera'){tarde++;p.classList.add('tarde');Son.toca('no');di(`La mesa ${i+1} ha esperado mucho. ¡Sírvela ya!`);marca()}},N.pac*1000)};
  for(let i=0;i<N.m;i++){pinta(i);espera(()=>llega(i),400+i*2600)}marca();di(pag(ro,nv,'Sirve antes de que baje la barrita y recoge las tazas.'));
  eligeYpon(c,(b,z)=>{const k=b.dataset.d,i=+z.dataset.z,o=M[i];if(hecho)return;if(o.est!=='espera'){no(z);return di(o.est==='sucia'?'Antes hay que recoger la taza: toca la mesa.':'Esa mesa no espera nada.')}
    if(!o.pide.includes(k)||o.hay.includes(k)){fallos++;no(z);marca();return di(`${nom(k)}: la mesa ${i+1} no quiere eso.`)}
    o.hay.push(k);Son.toca('plop');if(o.hay.length<o.pide.length){pinta(i);return di('¡Bien! Le falta otra cosa.')}
    o.est='come';pinta(i);$('p'+i).style.visibility='hidden';di('¡Servida!');espera(()=>{o.est='sucia';pinta(i);Son.toca('pop')},2600)},b=>di(`${nom(b.dataset.d)}: ¿a qué mesa va?`));
  // Tocar una mesa con la taza vacía la recoge, aunque haya algo elegido
  c.querySelector('.mesas').addEventListener('click',ev=>{const z=ev.target.closest('[data-z]'),o=z&&M[z.dataset.z];if(!o||o.est!=='sucia')return;ev.stopPropagation();const i=+z.dataset.z;o.est='libre';recogidas++;Son.nota(Math.min(7,recogidas));pinta(i);marca();
    if(recogidas>=N.cli){hecho=true;return acaba(!tarde&&fallos<=PERDONA,di,'¡Qué servicio más rápido!')}di('¡Mesa limpia!');espera(()=>llega(i),900)})}
/* ---------- 3. la caja ---------- */
const cent=l=>Math.round(suma(l)*100),euc=v=>eu(v/100).replace(' ','\u00a0');
// Las ofertas: dos cosas juntas, con lo que se descuenta en céntimos
const COMBOS=[['cafe','croissant',100],['te','cookie',100],['cafe','donut',100],['te','tarta',150]];
// n: cosas distintas; max: total más alto en euros; dos: puede haber dos iguales; suelto: qué se añade al precio; of: ofertas anunciadas; vs: monedas
const NIV_COB=[
[{de:1,a:4,tec:5},{de:3,a:7,tec:10},{de:6,a:10,tec:10,dos:1}],
[{n:2,max:7,vs:[1,2,5]},{n:3,max:10,vs:[1,2,5,10]},{n:3,max:15,dos:1,vs:[1,2,5,10]}],
[{n:2,of:1,suelto:()=>0,vs:[1,2,5,10]},{n:3,of:1,suelto:()=>uno([0,50]),vs:[.5,1,2,5,10]},{n:4,of:2,suelto:()=>al(0,9)*10,vs:[.1,.2,.5,1,2,5,10]}],
];
function cobra(e,c,fin,reto){const gente=az([0,1,2,3,4]);let antes=0;
  tanda((ro,nv,acaba)=>{const N=NIV_COB[e-1][nv-1],q=gente[ro],$c=i=>c.querySelector('#'+i);let mal=false,hecho=false;const falla=z=>{mal=true;no(z)},bien=(di,t)=>{hecho=true;Son.toca('compra');acaba(!mal,di,t,q)};
    // Botones con respuestas: al acertar sigue `f`
    const pregunta=(ok,di,pista,f)=>{let ya=false;$c('cb').onclick=ev=>{const b=ev.target.closest('[data-r]');if(!b||ya||b.disabled)return;if(+b.dataset.r!==ok){falla(b);b.disabled=true;return di(pista)}ya=true;b.classList.add('bien');f()}};
    if(e===1){let t;do t=al(N.de,N.a);while(t===antes);antes=t;const ks=az(VENTA.filter(k=>k!=='cafe'&&k!=='te')).slice(0,N.dos?2:1),a=N.dos?al(2,t-2):t;
      const{$,di}=marco(c,`<div class="pant tot">Dulces<b id="to">?</b></div><div class="mostr">${az(Array.from({length:t},(_,i)=>i<a?ks[0]:ks[1])).map(k=>`<button data-n="1" aria-label="${nom(k)}">${dd(k)}</button>`).join('')}</div>`,`<div class="tecl">${Array.from({length:N.tec},(_,i)=>`<button data-r="${i+1}">${i+1}</button>`).join('')}</div>`);
      di(pag(ro,nv,'¿Cuántos dulces hay? Márcalo en la caja.'));let van=0;c.querySelector('.mostr').onclick=ev=>{const b=ev.target.closest('[data-n]');if(!b||hecho||b.dataset.v)return;b.dataset.v=++van;Son.nota(Math.min(7,van-1))};
      return pregunta(t,di,'Casi. Toca los dulces uno a uno para contarlos.',()=>{$('to').textContent=t;bien(di,'¡Bien contado!')})}
    const dinero=(di,meta,frase,corto,f)=>{const m=[],ver=()=>$c('ba').innerHTML=enBandeja(m,frase);ver();
      arrastra(c,b=>{if(hecho)return;if(m.length>=14)return no($c('ba'));m.push(+b.dataset.d);Son.toca('pop');ver()});$c('ba').onclick=ev=>{const b=ev.target.closest('[data-q]');if(b&&!hecho){m.splice(+b.dataset.q,1);Son.toca('tic');ver()}};
      $c('dar').onclick=()=>{if(hecho)return;const s=cent(m);if(s===meta)return f();falla($c('ba'));di(!s?'Pon el dinero en la bandeja.':s<meta?corto:'Es demasiado. Quita algo de la bandeja.')}};
    const ticket=(l,extra='')=>`${extra}<div class="pant"><ol>${l.map(([k,p,n])=>`<li>${dd(k)}<span>${n>1?`${n} ${CARTA[k][2]}`:nom(k)}</span><b>${n>1?`${n} × `:''}${euc(p)}</b></li>`).join('')}</ol><div id="to"></div></div>`;
    if(e===2){let l,t;do{l=az(VENTA).slice(0,N.dos?2:N.n).map((k,i)=>[k,CARTA[k][4],N.dos&&!i?2:1]);if(N.dos)l.push([VENTA.find(k=>!l.some(x=>x[0]===k)),0,1]);l.forEach(x=>x[1]=CARTA[x[0]][4]);t=l.reduce((s,[,p,n])=>s+p*n,0)}while(t>N.max*100||t<200||t===antes);antes=t;
      const{di}=marco(c,`${ticket(l)}<div class="bandeja" data-z="1" id="ba"></div>`,cajon(N.vs)+'<button class="darv" id="dar">Pagar</button>');di(pag(ro,nv,'Suma los precios y paga con el dinero justo.'));
      return dinero(di,t,'Pon aquí el dinero','Falta un poco. Suma otra vez los precios.',()=>{$c('to').innerHTML=`<p>Total: ${euc(t)}</p>`;bien(di,'¡Pago exacto!')})}
    // Reto: el total con la oferta (a veces falta algo para que valga) y luego la vuelta
    const of=az(COMBOS).filter((o,i,l)=>!l.slice(0,i).some(x=>x[0]===o[0])).slice(0,N.of),trampa=nv>1&&ro===1,vale=trampa?of.slice(1):of,ks=[...new Set(vale.flatMap(o=>o.slice(0,2)))];if(trampa)ks.push(of[0][0]);
    const solto=x=>of.every(o=>x!==o[0]&&x!==o[1]);for(const k of az(VENTA.filter(solto)))if(ks.length<N.n)ks.push(k);
    const l=az(ks.map(k=>[k,CARTA[k][4]+N.suelto(),1])),lleno=l.reduce((s,x)=>s+x[1],0),des=o=>o.reduce((s,x)=>s+x[2],0),t=lleno-des(vale);
    const anuncio=`<b class="oferta">${of.map(o=>`${nom(o[0])} + ${nom(o[1]).toLowerCase()}: ${euc(o[2])} menos`).join('<br>')}</b>`,op=new Set([t,lleno]);if(des(of)!==des(vale))op.add(lleno-des(of));while(op.size<4){const v=t+uno(nv===3?[-100,-50,-10,10,50,100]:nv===2?[-150,-100,-50,50,100,150]:[-200,-100,100,200]);if(v>0)op.add(v)}
    const{di}=marco(c,ticket(l,anuncio),`<div class="opc">${az([...op]).map(v=>`<button data-r="${v}">${euc(v)}</button>`).join('')}</div>`);di(pag(ro,nv,'Mira si vale la oferta y calcula el total.'));
    pregunta(t,di,trampa&&!vale.length?'Mira bien la oferta: hacen falta las dos cosas.':'Suma todo y luego quita el descuento de la oferta.',()=>{Son.toca('compra');di('¡Ese es el total! Ahora, la vuelta.');
      espera(()=>{const con=[500,1000,2000,5000].find(v=>v>t),{di}=marco(c,`${cliente(q,`Son <b>${euc(t)}</b> y te doy <b>${euc(con)}</b><span class="doy">${din(con/100)}</span>`)}<div class="bandeja" data-z="1" id="ba"></div>`,`${cajon(N.vs)}<button class="darv" id="dar">Dar la vuelta</button>`);di(pag(ro,nv,'¿Cuánto le devuelves?'));
        dinero(di,con-t,'Pon aquí la vuelta',`Falta un poco. Cuenta desde ${euc(t)} hasta ${euc(con)}.`,()=>{$c('bo').innerHTML='<b>¡Gracias!</b>';bien(di,'¡Vuelta exacta!')})},1300)})
  },fin,reto)}
/* ---------- 4. la vitrina y los tarros ---------- */
// por: tipo, color, talla o los dos a la vez; g: grupos; k: cosas por grupo. En Reto, cuadro de doble entrada (f filas, col columnas) o pistas (n puestos)
const NIV_ORD=[
[{por:'tipo',g:3,k:2},{por:'color',g:3,k:2},{por:'talla',g:3,k:2}],
[{por:'tipo',g:4,k:2},{por:'color',g:4,k:2},{por:'dos',g:4,k:2}],
[{f:2,col:3,s:50},{f:3,col:3,s:70},{n:4,s:110}],
];
const TALLA=[['Pequeños',.5],['Medianos',.76],['Grandes',1.04]],COLES=Object.keys(COLOR),plural=c=>c.startsWith('de ')?c:c+'s',TIPOS=Object.keys(TIPO);
function ordena(e,c,fin,reto){tanda((ro,nv,acaba)=>{const N=NIV_ORD[e-1][nv-1];if(e===3)return(N.n?pistas:cuadro)(N,ro,nv,acaba);let mal=false,baldas,l; // baldas: [clave, letrero, dibujo]; l: [clave, tipo, color, tamaño]
    if(N.por==='tipo'){const ts=az(TIPOS).slice(0,N.g);baldas=ts.map(t=>[t,TIPO[t][1],dib(pieza(t,'rosa'))]);l=ts.flatMap(t=>az(COLES).slice(0,N.k).map(x=>[t,t,x,1]))}
    else if(N.por==='color'){const cs=az(COLES).slice(0,N.g);baldas=cs.map(x=>[x,COLOR[x][3],`<i class="gota" style="--k:${COLOR[x][2]}"></i>`]);l=cs.flatMap(x=>az(TIPOS).slice(0,N.k).map(t=>[x,t,x,1]))}
    else if(N.por==='talla'){const t=uno(TIPOS),x=uno(COLES),f=TIPO[t][3];baldas=TALLA.map(([n,z],i)=>[''+i,f?n.replace(/os$/,'as'):n,dib(pieza(t,x),z)]);l=TALLA.flatMap(([,z],i)=>Array.from({length:N.k},()=>[''+i,t,x,z]))}
    else{const ts=az(TIPOS).slice(0,2),cs=az(COLES).slice(0,2);baldas=az(ts.flatMap(t=>cs.map(x=>[t+x,`${TIPO[t][1]} ${plural(COLOR[x][TIPO[t][3]])}`,dib(pieza(t,x))])));l=ts.flatMap(t=>cs.flatMap(x=>Array.from({length:N.k},()=>[t+x,t,x,1])))}
    l=az(l);let q=l.length;
    const{$,di}=marco(c,`<div class="baldas" style="--c:${baldas.length===4?2:1}">${baldas.map(([k,n,d])=>`<div class="balda" data-z="${k}" aria-label="Balda: ${n}"><b>${d}${n}</b><div id="t${k}"></div></div>`).join('')}</div>`,`<div class="cinta mad">${l.map(([,t,x,z],i)=>`<button data-d="${i}" aria-label="${nomPieza(t,x)}">${dib(pieza(t,x),z)}</button>`).join('')}</div>`);
    const que={tipo:'el tipo',color:'el color',talla:'el tamaño',dos:'el tipo y el color'}[N.por];di(pag(ro,nv,`Mira ${que} y pon cada cosa en su balda.`));
    eligeYpon(c,(b,z)=>{const[k,t,x,s]=l[+b.dataset.d];if(z.dataset.z!==k){mal=true;no(z);return di(`Mira bien ${que}. ¡Prueba en otra balda!`)}
      b.disabled=true;b.style.visibility='hidden';$('t'+k).insertAdjacentHTML('beforeend',`<i class="pop">${dib(pieza(t,x),s)}</i>`);Son.toca('suelta');di('¡En su sitio!');if(!--q)acaba(!mal,di,'¡Qué vitrina tan bonita!')},b=>di(`${nomPieza(l[+b.dataset.d][1],l[+b.dataset.d][2])}: ¿en qué balda va?`))
  },fin,reto,BONO);
  // Cada cosa va donde se cruzan su fila (tipo) y su columna (color)
  function cuadro(N,ro,nv,acaba){const ts=az(TIPOS).slice(0,N.f),cs=az(COLES).slice(0,N.col),l=az(ts.flatMap(t=>cs.map(x=>[t,x])));let mal=false,q=l.length;
    const{$,di}=marco(c,`${reloj(N.s)}<div class="cuadro" style="--c:${N.col}"><b></b>${cs.map(x=>`<b><i class="gota" style="--k:${COLOR[x][2]}"></i></b>`).join('')}${ts.map(t=>`<b>${TIPO[t][1]}</b>${cs.map(x=>`<div data-z="${t}-${x}" aria-label="Hueco: ${TIPO[t][1]}, ${COLOR[x][3]}"></div>`).join('')}`).join('')}</div>`,`<div class="cinta mad">${l.map(([t,x],i)=>`<button data-d="${i}" aria-label="${nomPieza(t,x)}">${dib(pieza(t,x))}</button>`).join('')}</div>`);
    di(pag(ro,nv,'Busca dónde se cruzan el tipo y el color.'));conReloj($,N.s,()=>{mal=true;Son.toca('timbre');di(TARDE)});
    eligeYpon(c,(b,z)=>{const[t,x]=l[+b.dataset.d];if(z.firstChild)return no(z);if(z.dataset.z!==`${t}-${x}`){mal=true;no(z);return di(z.dataset.z.startsWith(t+'-')?'La fila está bien. Mira la columna.':z.dataset.z.endsWith('-'+x)?'La columna está bien. Mira la fila.':'Mira la fila y la columna.')}
      b.disabled=true;b.style.visibility='hidden';z.innerHTML=dib(pieza(t,x));z.firstChild.classList.add('pop');Son.toca('suelta');di('¡En su sitio!');if(!--q){para($);acaba(!mal,di,'¡Vitrina perfecta!')}},b=>di(`${nomPieza(...l[+b.dataset.d])}: ¿en qué hueco va?`))}
  // Pistas de lógica: solo hay un orden que las cumple todas
  function pistas(N,ro,nv,acaba){const cs=az(COLES),sol=az(TIPOS).slice(0,N.n).map((t,i)=>[t,cs[i]]),{lista}=creaPistas(N.n),el=i=>`${TIPO[sol[i][0]][3]?'la':'el'} ${TIPO[sol[i][0]][0].toLowerCase()}`,may=t=>t[0].toUpperCase()+t.slice(1),ORD=['primer','segundo','tercer','cuarto'];let mal=false,q=N.n;
    const texto=([p,a,b])=>may(p==='izq'?`${el(a)} está justo a la izquierda de ${el(b)}.`:p==='antes'?`${el(a)} está más a la izquierda que ${el(b)}.`:p==='lejos'?`${el(a)} y ${el(b)} no están ${TIPO[sol[a][0]][3]&&TIPO[sol[b][0]][3]?'juntas':'juntos'}.`:p==='punta'?`${el(a)} está en una punta.`:p==='nopunta'?`${el(a)} no está en ninguna punta.`:`${el(a)} no está en el ${ORD[b]} puesto.`),l=az(sol.map((x,i)=>i));
    const{$,di}=marco(c,`${reloj(N.s)}<ol class="pistas">${lista.map(p=>`<li>${texto(p)}</li>`).join('')}</ol><div class="hilera" style="--c:${N.n}">${sol.map((_,i)=>`<div data-z="${i}" data-n="${i+1}" aria-label="Puesto ${i+1}"></div>`).join('')}</div>`,`<div class="cinta mad">${l.map(i=>`<button data-d="${i}" aria-label="${TIPO[sol[i][0]][0]}">${dib(pieza(...sol[i]))}${TIPO[sol[i][0]][0]}</button>`).join('')}</div>`);
    di(pag(ro,nv,'Lee las pistas y averigua el orden de la balda.'));conReloj($,N.s,()=>{mal=true;Son.toca('timbre');di(TARDE)});
    eligeYpon(c,(b,z)=>{const i=+b.dataset.d;if(z.firstChild)return no(z);if(+z.dataset.z!==i){mal=true;no(z);return di('Ahí no puede ir. Lee otra vez las pistas.')}
      b.disabled=true;b.style.visibility='hidden';z.innerHTML=dib(pieza(...sol[i]));z.firstChild.classList.add('pop');Son.toca('suelta');di('¡Bien pensado!');if(!--q){para($);acaba(!mal,di,'¡Misterio resuelto!')}},b=>di(`${TIPO[sol[+b.dataset.d][0]][0]}: ¿en qué puesto va?`))}}
// Pistas verdaderas para el orden 0, 1, 2… Se añaden hasta que solo vale ese orden y se quitan las que sobran
function creaPistas(n){const idx=[...Array(n).keys()],perms=l=>l.length<2?[l]:l.flatMap((x,i)=>perms([...l.slice(0,i),...l.slice(i+1)]).map(p=>[x,...p])),todas=perms(idx);
  const vale=([p,a,b],o)=>{const A=o.indexOf(a),B=o.indexOf(b);return p==='izq'?B-A===1:p==='antes'?A<B:p==='lejos'?Math.abs(A-B)>1:p==='punta'?A===0||A===n-1:p==='nopunta'?A>0&&A<n-1:A!==b};
  const cand=az([...idx.flatMap(a=>idx.filter(b=>b!==a).flatMap(b=>[['izq',a,b],['antes',a,b],...(a<b?[['lejos',a,b]]:[])])),...idx.flatMap(a=>[['punta',a],['nopunta',a],...idx.map(b=>['no',a,b])])].filter(p=>vale(p,idx)));
  let lista=[];const quedan=l=>todas.filter(o=>l.every(p=>vale(p,o))).length;for(const p of cand){if(quedan(lista)===1)break;if(quedan([...lista,p])<quedan(lista))lista.push(p)}
  for(const p of[...lista])if(quedan(lista.filter(x=>x!==p))===1)lista=lista.filter(x=>x!==p);return{lista,quedan:quedan(lista)}}
/* ---------- los cuatro minijuegos ---------- */
const juegos=[
{id:'caf_bat',n:'Prepara batidos',c:'#fbd3de',f:licua,vb:'-70 -160 140 170',ico:batido('#f9a3c2','g','nata'),t:['Mira el dibujo, pon los ingredientes en la batidora y mézclalos.','Sigue la receta, elige el vaso grande o pequeño y pon el adorno.','Prepara varios batidos seguidos, en el orden exacto de cada cliente y con reloj.']},
{id:'caf_ser',n:'Sirve las mesas',c:'#d8efcf',f:sirve,vb:'-138 -120 276 160',ico:bandeja([CARTA.cupcake[1],CARTA.cafe[1],CARTA.croissant[1]]),t:['Lleva a cada mesa el dulce que ha pedido.','Llena la bandeja con el pedido y llévala a su mesa sin confundirte.','Atiende varias mesas a la vez, antes de que se les acabe la paciencia, y recoge las tazas vacías.']},
{id:'caf_cob',n:'Cobra en la caja',c:'#cfe6f3',f:cobra,vb:'-40 -40 80 80',ico:din(2).replace(/<\/?svg[^>]*>/g,''),t:['Cuenta los dulces de la bandeja y marca el número en la caja.','Suma los precios y paga con el dinero justo.','Aplica las ofertas y devuelve la vuelta exacta.']},
{id:'caf_ord',n:'Ordena la vitrina',c:'#fbe9a9',f:ordena,vb:'-62 -84 124 96',ico:G('translate(-32 0) scale(.72)',pieza('donut','lila'))+G('translate(8 0) scale(.72)',pieza('muffin','rosa'))+G('translate(42 0) scale(.62)',pieza('cookie','verde'))+R(-62,0,124,9,3,'#c98f62',3),t:[`Pon cada cosa en su balda, por tipo, color o tamaño. Si no fallas, ¡${BONO} monedas de bonus!`,`Ordena por tipo, por color o por las dos cosas a la vez. Si no fallas, ¡${BONO} monedas de bonus!`,`Coloca cada dulce donde se cruzan su fila y su columna, o descubre el orden con pistas. Si no fallas, ¡${BONO} monedas de bonus!`]},
].map(g=>({...g,ev:'caf',edades:1})),juego=id=>juegos.find(g=>g.id===id);
/* ---------- la escena: carteles, puerta y lo que se toca ---------- */
const destino=ir=>ir==='ciudad'?'Ciudad':ZONAS[ir].corto,atr=o=>o.ir==='ciudad'?'data-ciudad="1"':`data-va="${o.ir}" data-lado="${o.lado}"`,caja_=o=>`x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="#0000"`;
function escena(){const z=ZONAS[zona],zs=Object.values(z.zonas);
  return`<svg viewBox="0 0 ${ANCHO} ${ALTO}" role="group" aria-label="${z.n}"><image href="${z.img}" width="${ANCHO}" height="${ALTO}"/><text x="${z.titulo[0]}" y="${z.titulo[1]}" ${TX} font-size="50" fill="#43203a">${z.n}</text>${zona==='terraza'?G('translate(343 556) skewY(5)',`<text ${TX} font-size="19" fill="#fff">Menú</text>`+L('M-18 14H18M-18 27H10M-18 40H15','#fff',3,.7)):''}
${z.puerta?`<rect class="rothub" ${atr(z.puerta)} ${caja_(z.puerta)}/>`:''}${zs.map(o=>o.juego?`<rect class="rothub" data-g="${o.juego}" ${caja_(o)}/>`:`<rect class="rothub" data-hace="${o.hace}" role="button" tabindex="0" aria-label="${o.n}" ${caja_(o)}/>`).join('')}<g pointer-events="none">${z.gente.map(g=>ayuda().mu(...g)).join('')}</g><g id="efe" pointer-events="none"></g>
${zs.filter(o=>o.rot).map(o=>{const n=juego(o.juego).n,[a,b]=o.rot,W=n.length*10.5+28;return`<g data-g="${o.juego}" class="rothub">${R(a-W/2,b-18,W,36,18,'#e5396f',3,'#fff')}<text x="${a}" y="${b+7}" ${TX} font-size="19" fill="#fff">${n}</text></g>`}).join('')}
${z.signs.map(s=>`<g ${atr(s)} class="rothub senal" role="button" tabindex="0" aria-label="Ir a ${s.ir==='ciudad'?'la ciudad':s.ir==='terraza'?'la terraza':'dentro'}">${cartel(s.x,s.y,destino(s.ir),s.lado)}<rect x="${s.x-96}" y="${s.y-29}" width="192" height="58" fill="#0000"/></g>`).join('')}</svg>`}
// Cartel pegado al lado de la pantalla: solo se ve cuando el del dibujo queda fuera (móvil en vertical)
const hub=()=>{const s=ZONAS[zona].signs.find(s=>s.ir!=='ciudad');return`${edades()}<div class="hubS parq"><div class="pasv">${escena()}</div><button class="pfle de" ${atr(s)} hidden>${destino(s.ir)} →</button></div><div class="hubB hubP" style="--n:${juegos.length}">${juegos.map(g=>`<button data-g="${g.id}" style="background:${g.c}">${pon('',g.ico,g.vb)}<b>${g.n}</b></button>`).join('')}</div>`};
function coloca(c){const v=c.querySelector('.parq>.pasv'),mira=()=>{const b=v.getBoundingClientRect(),f=c.querySelector('.pfle'),s=v.querySelector(`.senal[data-va="${f.dataset.va}"]`).getBoundingClientRect(),x=s.left+s.width/2;f.hidden=x>b.left+8&&x<b.right-8};
  v.scrollLeft=v.scrollWidth*ZONAS[zona].foco-v.clientWidth/2;v.onscroll=mira;mira()}
// La zona que se deja sale por un lado y la nueva entra por el otro
function va(c,ir,lado,vuelta){if(!ZONAS[ir]||ir===zona)return;const antes=c.querySelector('.parq>.pasv'),x=antes.scrollLeft;if(!vuelta){if(camino.at(-1)===ir)camino.pop();else camino.push(zona)}
  zona=ir;Quien.entra('cafeteria');Son.toca('puerta');c.innerHTML=hub();const s=c.querySelector('.parq'),n=s.querySelector('.pasv');coloca(c);
  antes.onscroll=null;antes.classList.remove('entraP','entraN');antes.classList.add('fuera',lado>0?'saleI':'saleD');antes.setAttribute('aria-hidden','true');antes.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));s.prepend(antes);antes.scrollLeft=x;n.classList.add(lado>0?'entraP':'entraN');setTimeout(()=>antes.remove(),520)}
const HACE={
  // La cafetera echa vapor y sirve un café
  cafe(c){const g=c.querySelector('.pasv:not(.fuera) #efe');if(!g||g.innerHTML)return;Son.toca('agua');g.innerHTML=G('translate(738 376) scale(.5)',VAPOR+G('translate(-34 0)',VAPOR)+G('translate(34 0)',VAPOR));
    espera(()=>{Son.toca('timbre');g.innerHTML=G('translate(738 452) scale(.9)',CARTA.cafe[1])},1300);espera(()=>g.innerHTML='',4000)},
  // La pizarra enseña las recetas de los batidos
  menu(){Son.toca('tic');Juego.abre(`<h2>Batidos de hoy</h2><ul class="carta">${RECETAS.map(r=>`<li><b>${r.n}</b>${r.i.map(k=>INGR[k][0].toLowerCase()).join(', ')}</li>`).join('')}</ul><div class="bts"><button class="g" data-cierra>¡Qué ricos!</button></div>`)}};
let caja=null;
function alAbrir(c){caja=c;c.classList.add('ancho');coloca(c);
  const pulsa=e=>{if(!c.querySelector('.parq'))return false;const v=e.target.closest('[data-va]'),h=e.target.closest('[data-hace]');
    if(v){va(c,v.dataset.va,+v.dataset.lado);return true}if(e.target.closest('[data-ciudad]')){document.getElementById('matras').click();return true}if(h){HACE[h.dataset.hace](c);return true}return false};
  c.addEventListener('click',pulsa);c.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('g[data-va],g[data-ciudad],rect[data-hace]')){e.preventDefault();pulsa(e)}})}
return{n:'Cafetería',juegos,hub,alAbrir,ZONAS,BONO,creaPistas,NIVELES:{caf_bat:NIV_BAT,caf_ser:NIV_SER,caf_cob:NIV_COB,caf_ord:NIV_ORD},
  // Entra desde el mapa de la ciudad
  abre(id){zona=id;camino=[];Casa.juega(CAFETERIA)},
  // El botón Atrás del móvil: a la zona de la que se venía. Devuelve false si no hay ninguna o si no se está en la escena
  atras(){if(!camino.length||!caja?.isConnected||!caja.querySelector('.parq'))return false;va(caja,camino.pop(),-1,1);return true}};
})();
RETOS.splice(22,0,{id:'cafeteria',t:'En la ciudad: juega a una misión de la cafetería',m:15,ev:'caf',ok:()=>1},{id:'cafecuatro',t:'Prueba las cuatro misiones de la cafetería',m:25,ev:'caf',dist:4,n:4});
