// El lago: la entrada (lago.jpg) y sus cuatro misiones, por edades (ver `edades` en minijuegos.js). Los dibujos están en lago-dibujos.js.
// Las escenas de cerca (lago-arbol, lago-orilla, lago-puente, lago-muelle y lago-barca) son trozos ampliados de la misma imagen.
const LAGO=(()=>{
const{espera,pon,uno,az,ayuda,edades,vivo}=Mini.ut,{arrastra,marcoC,no,al,cliente,anima}=SUPERMERCADO.ut,{eligeYpon}=PANADERIA.ut,{tanda,pag,reloj,conReloj,para,TARDE}=FARMACIA.ut;
const{ANI,TAPA,LILA,COLP,pez,BASURA,barca,PIEDRA,TRONCO,FLOR,MAMA,patito,RICO,SUELO,CUBO,BALDE,OLAS}=LAGO_D;
const{sin,cos,min,max,abs,hypot,PI}=Math,marco=(c,a,b)=>marcoC(c,a,b,'far lag'),NS='http://www.w3.org/2000/svg',dib=(g,k=1)=>pon('',k===1?g:G(`scale(${k})`,g),'-54 -92 108 98'),dani=k=>pon('',ANI[k][1],'-52 -98 104 104');
const mayus=t=>t[0].toUpperCase()+t.slice(1);
// Un bucle de animación que se para solo al salir del juego. f(segundos desde el cuadro anterior, segundos en total) devuelve true para acabar
function bucle(el,f){const mio=vivo();let ult=0,T_=0;const g=t=>{if(mio!==vivo()||!el.isConnected)return;const dt=min(.05,(t-(ult||t))/1000);ult=t;T_+=dt;if(!f(dt,T_))requestAnimationFrame(g)};requestAnimationFrame(g)}
/* ---------- las zonas de la imagen, en píxeles de lago.jpg ---------- */
const ZONAS={
embarcadero_pesca:{n:'Embarcadero de pesca',x:328,y:372,w:262,h:160,juego:'pes'},
barcas_lago:{n:'Barcas del lago',x:592,y:450,w:166,h:128,juego:'bar'},
zona_picnic:{n:'Manta de pícnic',x:48,y:400,w:232,h:122,juego:'pic'},
puente_madera:{n:'Puente de madera',x:826,y:314,w:186,h:88,juego:'bar'},
arboles_escondite:{n:'Árboles para esconderse',x:0,y:90,w:206,h:308,juego:'ani'},
juncos_nenufares:{n:'Juncos y nenúfares',x:816,y:500,w:210,h:144,juego:'ani'},
casita_pajaros:{n:'Casita de pájaros',x:1130,y:404,w:82,h:150,juego:'ani'},
};
/* ---------- 1. animales escondidos ---------- */
// Cada sitio: x, y de la base, tamaño, quién cabe (t tierra, a agua, f flores, p pájaros) y qué lo tapa: una mata de TAPA, `lila` (va encima de la hoja), un hueco [ancho, alto] o nada
const ESCENAS=[
{f:'lago-arbol.jpg',n:'junto al árbol',s:[[97,162,.42,'t',[14,19]],[30,132,.55,'t','mata'],[193,97,.42,'t','mata'],[386,128,.45,'t','hierba'],[202,206,.6,'t','hierba'],[290,296,.6,'t','hierba'],[176,346,.66,'t','flores'],
 [272,372,.66,'a','juncos'],[384,412,.6,'a','lila'],[384,196,.46,'a','agua'],[300,424,.62,'a','agua'],
 [90,400,.5,'f'],[26,160,.36,'f'],[158,396,.46,'f'],[228,258,.42,'f'],[330,330,.44,'f'],[352,44,.42,'p'],[128,74,.44,'p']]},
{f:'lago-orilla.jpg',n:'en la orilla',s:[[75,102,.45,'t','mata'],[150,122,.45,'t','hierba'],[190,162,.45,'t','hierba'],[30,430,.72,'t','flores'],[84,226,.5,'t','hierba'],[196,114,.36,'t','hierba'],
 [226,160,.46,'a','juncos'],[216,200,.42,'a','lila'],[352,236,.58,'a','agua'],[182,238,.5,'a','juncos'],[150,412,.66,'a','lila'],[312,404,.72,'a','agua'],[28,366,.66,'a','juncos'],
 [94,366,.48,'f'],[300,96,.42,'f'],[56,318,.42,'f'],[402,190,.36,'f'],[318,196,.42,'f'],[302,252,.36,'f'],[258,58,.4,'p'],[142,30,.42,'p']]},
{f:'lago-puente.jpg',n:'junto al puente',s:[[206,110,.45,'t','mata'],[312,88,.4,'t','hierba'],[358,146,.52,'t','mata'],[292,228,.5,'t','hierba'],[330,366,.74,'t','mata'],[52,124,.42,'t','mata'],[222,162,.45,'t','hierba'],
 [54,372,.7,'a','juncos'],[182,362,.58,'a','lila'],[120,350,.5,'a','lila'],[252,312,.6,'a','juncos'],[36,300,.55,'a','agua'],[126,398,.55,'a','agua'],
 [245,394,.46,'f'],[286,386,.46,'f'],[366,424,.52,'f'],[398,386,.48,'f'],[404,160,.38,'f'],[156,50,.44,'f'],[349,262,.32,'p',[11,11]],[70,56,.42,'p']]},
];
// asoma: cuánto se ve (1, entero); z: tamaño. En «Reto», `pide` son las cantidades de cada especie y `pares`, cuántos que se parecen hay de más
const NIV_ANI=[
[{n:3,asoma:.95,z:1.12},{n:3,otros:2,asoma:.88,z:1.05},{n:4,otros:3,asoma:.82,z:1}],
[{n:5,otros:0,asoma:.8,z:.96},{n:5,otros:2,asoma:.76,z:.93,pistas:1},{n:5,otros:5,asoma:.72,z:.9,pistas:1}],
[{pide:[3,2,2],pares:3,asoma:.74,z:.92,s:70},{pide:[3,3,2],pares:4,asoma:.71,z:.9,s:65},{pide:[3,3,2],pares:4,asoma:.69,z:.88,s:65,cuenta:1}],
];
// Los más bajitos se ponen un poco más arriba para que la mata no los tape del todo
const BAJITO={tortuga:26,patito:10,pollo:10,rana:10,sapo:10};
const escondido=([x,Y,s,,tapa],k,i,N)=>{const z=max(s,tapa?.5:.4)*N.z,cu='lk'+(++uid),hueco=Array.isArray(tapa),libre=!tapa||tapa==='lila',baja=libre?0:tapa==='agua'?8:hueco?(1-N.asoma)*30:(1-N.asoma)*78-(BAJITO[k]||0),vuela=!tapa&&'fp'.includes(ANI[k][2]);
  const g=ANI[k][1],mov=`<g class="bicho${vuela?' vuelab':''}" style="animation-delay:-${(i*.7%3).toFixed(1)}s">${g}</g>`;
  const dentro=hueco?E(0,-tapa[1]/z*.82,tapa[0]/z,tapa[1]/z,'#5b3a28',3)+`<clipPath id="${cu}"><ellipse cx="0" cy="${-tapa[1]/z*.82}" rx="${tapa[0]/z-2}" ry="${tapa[1]/z-2}"/></clipPath><g clip-path="url(#${cu})">${G(`translate(0 ${baja}) scale(${min(1,tapa[0]/z/34).toFixed(2)})`,mov)}</g>`
   :libre?(tapa?G('scale(.95)',LILA):'')+G(`translate(0 ${tapa?-1:0})`,mov):`<clipPath id="${cu}"><rect x="-80" y="-130" width="160" height="${130+3}"/></clipPath><g clip-path="url(#${cu})">${G(`translate(0 ${baja})`,mov)}</g>`+TAPA[tapa];
  return`<g class="escon" data-b="${i}" role="button" tabindex="0" aria-label="Algo se mueve" transform="translate(${x} ${Y}) scale(${z.toFixed(3)})">${dentro}<circle cx="0" cy="-32" r="${(24/z).toFixed(0)}" fill="#0000"/></g>`};
function animales(e,c,fin,reto){const orden=az(ESCENAS);
  tanda((ro,nv,acaba)=>{const Z=orden[ro],N=NIV_ANI[e-1][nv-1];let mal=false,hecho=false,quieto=0,vez=0;const falla=()=>{mal=true;Son.toca('no')};
    // Se reparten los animales por los sitios donde pueden estar
    const sitios=az(Z.s),puestos=[],cabe=k=>sitios.findIndex(s=>s[3]===ANI[k][2]),pon1=(k,busco)=>{const j=cabe(k);if(j<0)return false;puestos.push({k,s:sitios.splice(j,1)[0],busco});return true};
    const deTipo=(t,l)=>uno(l.filter(k=>ANI[k][2]===t)),claros=Object.keys(ANI);let pide={};
    if(e===3){const ks=az([deTipo('t',['conejo','liebre','ardilla','gris']),deTipo('a',['rana','sapo','patito','pollo']),deTipo('f',['rosa','azul','mariquita','amarilla'])]),n=N.pide;
      // El que está en más sitios lleva la cantidad mayor
      ks.forEach((k,i)=>{pide[k]=0;for(let j=0;j<n[i];j++)if(pon1(k,1))pide[k]++});for(let j=0;j<N.pares;j++)pon1(ANI[ks[j%3]][5],0)}
    else{const ks=az(['t','a','f','p']).flatMap(t=>az(claros.filter(k=>ANI[k][2]===t)).slice(0,2)),l=[];for(const k of[...ks.filter((_,i)=>i%2===0),...ks.filter((_,i)=>i%2)])if(l.length<N.n&&!l.includes(ANI[k]?.[5])&&!l.includes(k))l.push(k);
      l.forEach(k=>{if(pon1(k,1))pide[k]=1});
      // Los demás: en «Medio», primero los que se parecen
      const resto=az(claros.filter(k=>!l.includes(k))),pares=l.map(k=>ANI[k][5]).filter(Boolean),mas=e===2?[...az(pares),...resto.filter(k=>!pares.includes(k))]:resto.filter(k=>!pares.includes(k));let q=N.otros||0;for(const k of mas)if(q>0&&pon1(k,0))q--}
    const ks=az(Object.keys(pide)),llevo=Object.fromEntries(ks.map(k=>[k,0])),TOT=ks.reduce((s,k)=>s+pide[k],0),van=()=>ks.reduce((s,k)=>s+llevo[k],0),toca=()=>N.pistas?ks.find(k=>!llevo[k]):null;
    puestos.sort((a,b)=>a.s[1]-b.s[1]);
    const{$,di}=marco(c,`${N.s?reloj(N.s):''}<svg class="escena" id="es" viewBox="0 0 418 449" aria-label="Escena ${Z.n}"><image href="${Z.f}" width="418" height="449"/>${puestos.map((p,i)=>escondido(p.s,p.k,i,N)).join('')}<g id="enc" pointer-events="none"></g></svg>`,`<div class="busca" id="bu"></div>`);
    const ver=()=>$('bu').innerHTML=N.pistas?ks.map((k,i)=>{const ya=llevo[k];return`<span class="${ya?'ya':k===toca()?'aqui':''}">${ya?dani(k):`<b class="int">${i+1}</b>`}</span>`}).join('')+(toca()?`<p>${ANI[toca()][4]}</p>`:''):ks.map(k=>`<span class="${llevo[k]>=pide[k]?'ya':''}">${dani(k)}${e===3?`<small>${ANI[k][0]}</small><b>${llevo[k]} de ${pide[k]}</b>`:e===1?'':`<small>${ANI[k][0]}</small>`}</span>`).join('');ver();
    di(pag(ro,nv,e===1?`Busca ${TOT} animales ${Z.n}.`:e===2?N.pistas?'Lee la pista y encuentra al animal.':`Encuentra estos ${TOT} animales.`:`Encuentra ${TOT}. ¡Ojo con los que se parecen!`));
    // Si se tarda, uno de los que faltan se mueve; a los pequeños, además, los llama
    const pista=()=>{const v=++vez;espera(()=>{if(v!==vez||hecho)return;const t=toca(),i=puestos.findIndex(p=>p.busco&&!p.ya&&(!t||p.k===t));if(i>=0){const g=$('es').querySelector(`[data-b="${i}"] .bicho`);g.classList.remove('llama');g.getBoundingClientRect();g.classList.add('llama');if(e===1)Son.toca(ANI[puestos[i].k][3])}pista()},e===1?5500:e===2?13000:quieto?7000:22000)};pista();
    if(N.s)conReloj($,N.s,()=>{if(!hecho){mal=true;quieto=1;Son.toca('timbre');di(TARDE);pista()}});
    const listo=()=>{hecho=true;if(N.s)para($);if(!N.cuenta)return acaba(!mal,di,e===3?'¡Vista de lince!':'¡Los has encontrado a todos!');
      // Último nivel: recordar cuántos había de una especie, contando también los que no se buscaban
      const k=uno(ks),par=ANI[k][5],q=uno([k,par]),n=puestos.filter(p=>p.k===q).length,op=new Set([n]);while(op.size<4){const v=max(0,n+al(-2,3));op.add(v)}
      espera(()=>{$('es').classList.add('tapada');di(`<small>De memoria</small> ¿Cuántos había de este tipo: ${ANI[q][0].toLowerCase()}?`);$('bu').className='opc';$('bu').innerHTML=[...op].sort((a,b)=>a-b).map(v=>`<button data-r="${v}">${v}</button>`).join('');let ya=false;
        $('bu').onclick=ev=>{const b=ev.target.closest('[data-r]');if(!b||ya||b.disabled)return;if(+b.dataset.r!==n){mal=true;no(b);b.disabled=true;return di('Casi. ¡Haz memoria!')}ya=true;b.classList.add('bien');$('es').classList.remove('tapada');acaba(!mal,di,'¡Qué buena memoria!')}},900)};
    const prueba=g=>{if(hecho)return;const p=puestos[g.dataset.b];if(p.ya)return;const k=p.k,t=toca();
      if(!p.busco||t&&t!==k){falla();const b=g.querySelector('.bicho');b.classList.remove('llama');b.getBoundingClientRect();b.classList.add('llama');return di(`${ANI[k][0]}: ${p.busco?'ese viene después. Lee la pista.':e===3||ANI[k][5]&&ks.includes(ANI[k][5])?'se parece, pero no es.':'a ese no lo buscamos.'}`)}
      p.ya=1;llevo[k]++;Son.toca(ANI[k][3]);Son.nota(min(7,van()));g.classList.add('visto');g.setAttribute('aria-label',ANI[k][0]);const[x,Y,s]=p.s;
      $('enc').insertAdjacentHTML('beforeend',G(`translate(${x} ${Y-20*s})`,`<circle r="${26*s+8}" fill="none" stroke="#f7c531" stroke-width="4"/>`+G(`translate(${22*s+6} ${-22*s-6})`,`<g class="pop">${T(0,0,1.1,'#f7c531',1.4)}</g>`)));
      ver();pista();if(van()<TOT)return di(uno([`¡${ANI[k][0]}!`,'¡Lo has visto!','¡Muy bien!'])+` Quedan ${TOT-van()}.`);listo()};
    $('es').onclick=ev=>{const g=ev.target.closest('[data-b]');g?prueba(g):!hecho&&Son.toca('tic')};$('es').onkeydown=ev=>{const g=ev.target.closest('[data-b]');if(g&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();prueba(g)}};
  },fin,reto)}
/* ---------- 2. día de pesca ---------- */
// pide: cuántos peces; ventana: segundos para tirar; amagos: tirones de mentira antes de picar
const NIV_PES=[
[{pide:3,ventana:3,amagos:0},{pide:3,ventana:2.3,amagos:1},{pide:4,ventana:1.8,amagos:2}],
[{pide:3,ventana:2.6,amagos:0,por:'color'},{pide:3,ventana:2.2,amagos:1,por:'tamaño'},{pide:3,ventana:1.9,amagos:1,por:'los dos'}],
[{pide:2,ventana:2,amagos:1,zona:.36,vel:.55},{pide:3,ventana:1.8,amagos:1,zona:.31,vel:.7,puntos:5},{pide:3,ventana:1.6,amagos:2,zona:.27,vel:.85,puntos:5,raros:1}],
];
const PUNTA=[155,164],CUBETA=[126,238],nomPez=p=>p.trasto?BASURA[p.trasto][0]:`Pez ${COLP[p.c][0]}${p.t?p.t==='g'?' grande':' pequeño':''}`,dPez=(p,z=1)=>p.trasto?G(`scale(${z*.8})`,BASURA[p.trasto][1]):G(`scale(${z*(p.t==='p'?.62:p.t==='g'?1.12:.95)})`,pez(COLP[p.c][1],p.raro));
function pesca(e,c,fin,reto){const quien=uno([0,1,4]);
  tanda((ro,nv,acaba)=>{const N=NIV_PES[e-1][nv-1],cs=az(Object.keys(COLP));let mal=false,hecho=false,cubo=[],est='libre',t=0,pica=0,amagos=[],cap=null,boya=[270,300],aprieta=false,mar=.4,vm=0,zo=.5,fuerza=.35,avisado=false;
    /* qué hay en el agua */
    let pide=[],cola=[];
    if(e===2){const A={c:cs[0],t:N.por==='color'?'':uno(['p','g'])},B={c:cs[1],t:N.por==='los dos'?uno(['p','g']):''};
      // Por color: dos de uno y uno de otro. Por tamaño: del mismo tamaño, da igual el color
      pide=N.por==='color'?[[A,2],[B,1]]:N.por==='tamaño'?[[{c:'',t:A.t},N.pide]]:[[A,2],[B,1]]}
    const vale=(p,q)=>!p.trasto&&(!q.c||p.c===q.c)&&(!q.t||p.t===q.t),falta=()=>pide.find(([q,n])=>cubo.filter(p=>vale(p,q)).length<n),sirve=p=>pide.some(([q,n])=>vale(p,q)&&cubo.filter(x=>vale(x,q)).length<n);
    const tam=()=>N.por==='color'?'':uno(['p','g']),suelto=()=>({c:uno(cs),t:tam()});
    const llena=()=>{if(e!==2){cola=Array.from({length:N.pide},(_,i)=>({c:cs[i%5],kg:al(2,nv===1?9:6),raro:N.raros&&i===0?1:0}));return az(cola)}
      const buenos=pide.flatMap(([q,n])=>Array.from({length:max(0,n-cubo.filter(p=>vale(p,q)).length)},()=>({c:q.c||uno(cs),t:q.t||tam()}))),otros=[];while(otros.length<(nv>1?2:1)){const p=suelto();if(!pide.some(([q])=>vale(p,q)))otros.push(p)}
      return az([...buenos,...otros,...az(Object.keys(BASURA)).slice(0,1).map(k=>({trasto:k}))])};cola=llena();
    const carta=()=>`<div class="busca">${pide.map(([q,n])=>{const v=cubo.filter(p=>vale(p,q)).length;return`<span class="${v>=n?'ya':''}">${q.c?dib(dPez(q)):dib(G('translate(0 0)',dPez({c:'azul',t:q.t}))).replace('<svg','<svg style="filter:grayscale(1)"')}<small>${q.c?COLP[q.c][0]:'de cualquier color'}${q.t?q.t==='g'?', grande':', pequeño':''}</small><b>${v}/${n}</b></span>`}).join('')}</div>`;
    const{$,di}=marco(c,`<svg class="escena${e===2?' conCarta':''}" id="es" viewBox="0 0 400 430" role="button" tabindex="0" aria-label="Caña de pescar"><image href="lago-muelle.jpg" width="400" height="430"/>${L('M148 280Q160 285 172 280M144 284Q160 292 177 284','#fff',2.5,.8)}<g pointer-events="none">${ayuda().mu(quien,40,262,.12)}</g><g id="mo"></g><path id="se" fill="none" stroke="#5a4a58" stroke-width="1.6"/><g id="bo"></g><g id="cu"></g><g id="pz"></g>${e===3?`<g id="ten" visibility="hidden">${R(338,40,40,340,18,'#fff',4)}<rect id="zo" x="343" width="30" rx="9" fill="#4fae62"/><g id="ma">${dib(pez('#f7923a')).replace('<svg','<svg x="334" y="-24" width="48" height="44"')}</g>${R(60,18,250,24,12,'#fff',4)}<rect id="fu" x="64" y="22" height="16" rx="8" fill="#f7c531"/></g>`:''}</svg>`,`${e===2?`<div id="car">${carta()}</div>`:''}<div class="pesB" id="pb"></div>`);
    const es=$('es'),boton=(txt)=>{$('pb').innerHTML=`${e===2?'':`<p class="marca">En el cubo: <b>${cubo.length}</b> de ${N.pide}</p>`}<button class="darv" id="go">${txt}</button>`;const b=$('go');b.onpointerdown=ev=>{ev.preventDefault();pulsa()};b.onkeydown=ev=>{if((ev.key===' '||ev.key==='Enter')&&!ev.repeat){ev.preventDefault();pulsa()}}};
    const intro=pag(ro,nv,e===1?'Toca la caña para lanzar el sedal.':e===2?'Pesca solo lo que pide la tarjeta.':'Lanza, espera a que pique y no pierdas al pez.');di(intro);boton('¡Lanzar!');
    const verCubo=()=>$('cu').innerHTML=cubo.slice(-5).map((p,i)=>G(`translate(${CUBETA[0]-10+i*5} ${CUBETA[1]-3}) rotate(-90) scale(.2)`,pez(COLP[p.c][1],p.raro))).join('');
    const lanza=()=>{if(!cola.length)cola=llena();est='vuela';t=0;boya=[al(225,330),al(250,350)];Son.toca('viste');boton('Espera…');di('Espera a que la boya se hunda…')};
    const escapa=(txt)=>{est='pausa';mal=true;cola.push(cola.shift());Son.toca('salpica');di(txt);aprieta=false;$('ten')?.setAttribute('visibility','hidden');espera(()=>{est='libre';boton('¡Lanzar!')},1100)};
    const sube=()=>{cap=cola.shift();est='sale';t=0;Son.toca('salpica');ayuda().dice('fish','libre');$('ten')?.setAttribute('visibility','hidden');di(e===3?`¡${cap.raro?'Un pez raro':'Pescado'}! Pesa ${cap.kg} kilos.`:`¡${nomPez(cap)}!`)};
    const pulsa=()=>{if(hecho)return;if(est==='libre')return lanza();
      if(est==='espera'){Son.toca('tic');return di('Todavía no. Espera a que se hunda del todo.')}
      if(est==='pica'){if(e<3)return sube();est='tira';t=0;mar=.35;vm=0;zo=.5;fuerza=.35;aprieta=true;$('ten').setAttribute('visibility','visible');boton('¡Mantén y suelta!');return di('Mantén pulsado para subir y suelta para bajar. ¡Que el pez siga en lo verde!')}
      if(est==='tira')aprieta=true};
    es.onpointerdown=ev=>{ev.preventDefault();pulsa()};es.onkeydown=ev=>{if((ev.key===' '||ev.key==='Enter')&&!ev.repeat){ev.preventDefault();pulsa()}};
    const suelta=()=>aprieta=false,caja=c.querySelector('.tpv');for(const n of['pointerup','pointercancel','pointerleave','keyup'])caja.addEventListener(n,suelta);
    /* después de sacarlo */
    const guarda=()=>{cubo.push(cap);cap=null;Son.toca('plop');verCubo();$('pz').innerHTML='';if(e===2)$('car').innerHTML=carta();
      if(e===2?!falta():cubo.length>=N.pide){hecho=true;$('pb').innerHTML='';return e===3?cuentas():acaba(!mal,di,'¡Cubo lleno!',quien)}
      est='libre';boton('¡Lanzar!');di(e===1?`¡Al cubo! Quedan ${N.pide-cubo.length}.`:'¡Al cubo! Lanza otra vez.')};
    // En «Medio» se elige: al cubo, al agua o a la papelera
    const elige=()=>{est='elige';$('pz').innerHTML='';const D=[['cubo','Al cubo',BALDE],['agua','Al agua',OLAS],['pap','Papelera',CUBO.papelera[2]]];
      $('pb').innerHTML=`<button class="captura pop" data-d="1" aria-label="${nomPez(cap)}">${dib(dPez(cap))}<span>${nomPez(cap)}</span></button><div class="destinos">${D.map(([k,n,g])=>`<button data-z="${k}">${dib(g)}${n}</button>`).join('')}</div>`;
      di('¿Qué haces con esto?');const va=z=>{if(est!=='elige')return;const k=z.dataset.z,ok=cap.trasto?'pap':sirve(cap)?'cubo':'agua';
        if(k!==ok){mal=true;no(z);return di(cap.trasto?'Eso es basura. ¿Dónde se tira?':k==='pap'?'¡Que es un pez! A la papelera, no.':ok==='cubo'?'¡Ese sí lo pide la tarjeta!':'Ese no lo pide la tarjeta. ¡Que vuelva a nadar!')}
        if(k==='cubo')return guarda();Son.toca(k==='agua'?'salpica':'suelta');di(k==='agua'?'¡Adiós, pez!':'¡El lago, más limpio!');cap=null;est='libre';boton('¡Lanzar!')};
      arrastra(c,(b,z)=>va(z),()=>{di('Elige dónde va.');return null});c.querySelector('.destinos').onclick=ev=>{const z=ev.target.closest('[data-z]');if(z)va(z)}};
    // En «Reto», al final se suman los puntos según el peso y la rareza
    const cuentas=()=>{const p=N.puntos||1,val=x=>x.kg*p*(x.raro?2:1),tot=cubo.reduce((s,x)=>s+val(x),0),op=new Set([tot]);const sinR=cubo.reduce((s,x)=>s+x.kg*p,0);op.add(sinR);while(op.size<4){const v=tot+uno([-2,-1,1,2])*(N.puntos||uno([1,2]));if(v>0)op.add(v)}
      espera(()=>{const{di}=marco(c,`<div class="pant"><ol>${cubo.map(x=>`<li>${dib(dPez(x))}<span>Pez ${COLP[x.c][0]}${x.raro?' raro':''}</span><b>${x.kg} kg</b></li>`).join('')}</ol></div><p class="marca">${p===1?'Cada kilo vale 1 punto.':`Cada kilo vale ${p} puntos.`}${N.raros?' Los peces raros valen el doble.':''}</p>`,`<div class="opc">${az([...op]).map(v=>`<button data-r="${v}">${v}</button>`).join('')}</div>`);di('¿Cuántos puntos suman todos?');let ya=false;
        c.querySelector('.opc').onclick=ev=>{const b=ev.target.closest('[data-r]');if(!b||ya||b.disabled)return;if(+b.dataset.r!==tot){mal=true;no(b);b.disabled=true;return di(N.raros&&+b.dataset.r===sinR?'¿Y el pez raro? Ese vale el doble.':p===1?'Casi. Suma los kilos uno a uno.':`Casi. Multiplica los kilos de cada pez por ${p} y luego suma.`)}ya=true;b.classList.add('bien');acaba(!mal,di,'¡Cuenta perfecta!',quien)}},900)};
    /* la animación */
    const dB=(x,Y,h)=>G(`translate(${x} ${Y})`,`<ellipse cy="3" rx="${15+h*8}" ry="${4+h*2}" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/><clipPath id="cb"><rect x="-20" y="-40" width="40" height="43"/></clipPath><g clip-path="url(#cb)">${G(`translate(0 ${h*20})`,L('M0-15V-26','#43203a',3)+C(0,-4,11,'#fff',3)+P('M-11-4A11 11 0 0 1 11-4Z','#e5396f',3))}</g>`);
    bucle(es,(dt,T_)=>{if(hecho&&est!=='sale')return $('bo')&&($('bo').innerHTML='',$('se').setAttribute('d','')),true;t+=dt;const[px,py]=PUNTA,sedal=(x,Y,k)=>$('se').setAttribute('d',`M${px} ${py}Q${(px+x)/2} ${(py+Y)/2+k} ${x} ${Y}`);
      if(est==='libre'||est==='elige'||est==='pausa'){$('bo').innerHTML=est==='libre'?`<circle cx="${px-45}" cy="${py+48}" r="${44+4*sin(T_*5)}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 9" opacity=".95"/>`:'';$('se').setAttribute('d',`M${px} ${py}V${py+20}`)}
      else if(est==='vuela'){const u=min(1,t/.55),x=px+(boya[0]-px)*u,Y=py+(boya[1]-py)*u-70*sin(u*PI);$('bo').innerHTML=G(`translate(${x} ${Y}) scale(.9)`,C(0,-4,11,'#fff',3)+P('M-11-4A11 11 0 0 1 11-4Z','#e5396f',3));sedal(x,Y-12,-10);
        if(u===1){est='espera';t=0;avisado=false;Son.toca('plop');pica=1.2+Math.random()*1.6+N.amagos*.6;amagos=Array.from({length:al(0,N.amagos)},(_,i)=>.8+i*1.1)}}
      else if(est==='espera'){let h=.12+.06*sin(T_*3);for(const a of amagos)if(t>a&&t<a+.35){h=.38+.12*sin(t*50);if(!avisado||avisado!==a){avisado=a;Son.toca('bibe')}}$('bo').innerHTML=dB(...boya,h);sedal(boya[0],boya[1]-22,30);
        if(t>pica){est='pica';t=0;Son.toca('plop');di('¡Ha picado! ¡Tira ya!');boton('¡Tira!');$('go').classList.add('ya')}}
      else if(est==='pica'){$('bo').innerHTML=dB(boya[0]+3*sin(T_*40),boya[1],1+.12*sin(T_*30))+G(`translate(${boya[0]} ${boya[1]-44})`,`<text text-anchor="middle" font-size="38" font-weight="600" fill="#e5396f" stroke="#fff" stroke-width="7" paint-order="stroke">¡!</text>`);sedal(boya[0],boya[1]-4,4);
        if(t>N.ventana)escapa('¡Uy, se ha soltado! Tira en cuanto se hunda.')}
      else if(est==='tira'){// La marca sube si se mantiene pulsado y baja si se suelta; lo verde se va moviendo
        vm+=(aprieta?2.3:-2)*dt;vm*=1-1.6*dt;mar+=vm*dt;if(mar<0){mar=0;vm=0}if(mar>1){mar=1;vm=0}zo=.5+.3*sin(t*N.vel*2)*min(1,t/1.5);const dentro=abs(mar-zo)<=N.zona/2+.02;fuerza+=(dentro?.3:t<1.5?0:-.17)*dt;
        const Yb=v=>368-v*316;$('zo').setAttribute('y',Yb(zo+N.zona/2).toFixed(1));$('zo').setAttribute('height',(N.zona*316).toFixed(1));$('zo').setAttribute('fill',dentro?'#4fae62':'#a9d8b0');$('ma').setAttribute('transform',`translate(0 ${Yb(mar).toFixed(1)})`);$('fu').setAttribute('width',max(1,242*min(1,fuerza)).toFixed(1));
        const k=max(0,min(1,fuerza)),x=boya[0]+(185-boya[0])*k+4*sin(T_*18),Y=boya[1]+(285-boya[1])*k;$('bo').innerHTML=dB(x,Y,1)+G(`translate(${x+14} ${Y+2})`,L('M-20 0Q-10-10 0-2M4-4Q14-12 22 0','#fff',3));sedal(x,Y-3,2);
        if(fuerza>=1)sube();else if(fuerza<=0)escapa('¡Se ha escapado! Mantén al pez en lo verde.')}
      else if(est==='sale'){const u=min(1,t/.6),v=e===2?0:max(0,min(1,(t-1.05)/.5)),x=boya[0]+(205-boya[0])*u,Y=boya[1]+(215-boya[1])*u,X=x+(CUBETA[0]-x)*v,W=Y+(CUBETA[1]-Y)*v-50*sin(v*PI),z=(.5+1.2*u)*(1-v*.8);$('bo').innerHTML='';$('se').setAttribute('d',v?'':`M${px} ${py}L${x} ${Y-40*z}`);
        $('pz').innerHTML=G(`translate(${X.toFixed(1)} ${W.toFixed(1)}) rotate(${(8*sin(T_*14)).toFixed(1)})`,(u>.9&&!v?`<circle r="80" cy="-30" fill="#fff" opacity=".45"/>`:'')+G(`scale(${z.toFixed(2)})`,dPez(cap))+(cap.raro&&u===1&&!v?`<text y="70" text-anchor="middle" font-size="26" font-weight="600" fill="#e5396f" stroke="#fff" stroke-width="6" paint-order="stroke">¡Raro!</text>`:''));
        if(e===2?t>1:v>=1)(est='pausa',e===2?elige:guarda)()}
    });
  },fin,reto)}
/* ---------- 3. paseo en barca ---------- */
// que: estrellas, puntos (hasta el puente), flores, patitos, orden (números) o color; s: segundos del circuito
const NIV_BAR=[
[{que:'estrellas',n:5},{que:'puntos',n:4},{que:'estrellas',n:5,piedras:2,puente:1}],
[{que:'flores',n:4,piedras:3},{que:'patitos',n:3,piedras:3,troncos:1},{que:'patitos',n:4,piedras:3,troncos:2}],
[{que:'orden',n:6,piedras:2,s:35},{que:'color',n:6,piedras:2,troncos:1,s:38},{que:'orden',n:6,salto:1,sobran:2,piedras:1,troncos:2,s:45}],
];
const COLE={rojo:'#ef5350',azul:'#4f9fe0',verde:'#5fbf76',amarillo:'#ffd23f'},PUENTE=[322,176];
// Hasta dónde hay agua en lago-barca.jpg (400 x 440)
const orilla=x=>x<88?82:x<165?82+(x-88)*.68:x<290?134:158,hayAgua=(x,Y)=>x>34&&x<368&&Y>orilla(x)+14&&Y<(x>296?300:x>262?384:412);
function paseo(e,c,fin,reto){const quien=uno([0,1,4]),COL=uno(['#f58f9d','#8fd6c0','#f7cf6a']);
  tanda((ro,nv,acaba)=>{const N=NIV_BAR[e-1][nv-1];let mal=false,hecho=false,b=[62,350],meta=[62,350],mira=1,golpe=0,pasos=[],fila=[],resta=N.s||0,tarde=false,sig=0,cerca=null;
    const ocup=[[62,350,70]],hueco=(r,m=orilla)=>{for(let k=0;k<900;k++){const x=al(44,356),Y=al(96,404),d=r*(k<500?1:.72);if(hayAgua(x,Y)&&hayAgua(x,Y-14)&&ocup.every(([a,o,s])=>hypot(a-x,o-Y)>(s+d)/2+(k<500?12:4))){ocup.push([x,Y,r]);return[x,Y]}}return[al(60,240),al(180,380)]};
    if(N.que==='puntos'||N.puente||N.que==='patitos')ocup.push([...PUENTE,70]);
    const NOM={estrellas:'estrellas',flores:'flores',patitos:'patitos'},base=N.salto?uno([3,4,6,7]):1;let cosas=[];
    if(N.que==='puntos'){cosas=[[130,300],[215,350],[232,245],[140,180]].map(([x,Y],i)=>({p:[x+al(-14,14),Y+al(-12,12)],i,t:i+1}))}
    else{const cols=N.que==='color'?az([...Object.keys(COLE),...az(Object.keys(COLE)).slice(0,2)]):[];cosas=Array.from({length:N.n},(_,i)=>({p:hueco(52),i,t:N.que==='orden'?base*(i+1):'',c:cols[i]}));
      if(N.sobran){const s=new Set(cosas.map(o=>o.t));while(cosas.length<N.n+N.sobran){const v=al(2,base*N.n);if(!s.has(v)){s.add(v);cosas.push({p:hueco(50),i:99,t:v})}}}}
    const piedras=Array.from({length:N.piedras||0},()=>hueco(56)),troncos=Array.from({length:N.troncos||0},(_,i)=>({y:[222,318][i],x:al(90,240),v:(i?-1:1)*(22+6*nv)}));
    const DIB={estrellas:()=>T(0,-8,2,'#f7d25c',1.2),puntos:o=>C(0,0,20,'#fff',4,'#e5396f')+`<text y="8" text-anchor="middle" font-size="23" font-weight="600" fill="#43203a">${o.t}</text>`,flores:()=>G('scale(.95)',FLOR),patitos:()=>G('scale(.52)',patito),orden:o=>T(0,-2,2.7,'#f7d25c',1)+`<text y="7" text-anchor="middle" font-size="19" font-weight="600" fill="#43203a">${o.t}</text>`,color:o=>T(0,-6,2.2,COLE[o.c],1.2)}[N.que];
    const TOT=N.n,lista=()=>N.que==='color'?`<div class="seq">${cosas.map(o=>`<svg viewBox="-22 -22 44 44" class="${o.i<sig?'ya':o.i===sig?'aqui':''}" role="img" aria-label="${o.c}">${T(0,0,1.8,COLE[o.c],1.2)}</svg>`).join('')}</div>`:N.que==='orden'?`<p class="marca">Siguiente: <b>${sig<TOT?sig===0||!N.salto?base*(sig+1):'?':'✓'}</b>${N.salto?` · de ${base} en ${base}`:''}</p>`:N.que==='puntos'?`<p class="marca">Punto <b>${min(sig+1,TOT)}</b> de ${TOT}, ¡y al puente!</p>`:`<p class="marca">${mayus(NOM[N.que])}: <b>${N.que==='patitos'?fila.length:sig}</b> de ${TOT}</p>`;
    const{$,di}=marco(c,`${N.s?'<div class="reloj"><i id="tk"></i></div>':''}<svg class="escena" id="es" viewBox="0 0 400 440" tabindex="0" role="application" aria-label="El lago. Mueve la barca con el dedo o con las flechas"><image href="lago-barca.jpg" width="400" height="440"/><g id="pu"></g><g id="ob"></g><g id="fi"></g><g id="ba"></g><g id="fx"></g></svg>`,`<div id="li"></div>`);
    const es=$('es'),ver=()=>$('li').innerHTML=lista();ver();
    di(pag(ro,nv,{estrellas:N.puente?'Recoge las estrellas y ve al puente. ¡Cuidado con las piedras!':'Arrastra la barca hasta las 5 estrellas.',puntos:'Lleva la barca por los puntos hasta el puente.',flores:'Recoge las flores sin tocar las piedras.',patitos:'Recoge a los patitos y llévalos con su mamá.',orden:N.salto?`Cuenta de ${base} en ${base}. ¡Sobran números!`:'Recoge los números en orden, ¡contra el reloj!',color:'Recoge las estrellas en el orden de los colores.'}[N.que]));
    const el=(o,g,z=1)=>{const n=document.createElementNS(NS,'g');n.innerHTML=g;$('ob').append(n);o.e=n;return n},en=(o,x,Y)=>o.e.setAttribute('transform',`translate(${x.toFixed(1)} ${Y.toFixed(1)})`);
    for(const p of piedras){const o={};el(o,G('scale(.8)',PIEDRA));en(o,...p)}
    for(const o of troncos)el(o,G('scale(.9)',TRONCO));for(const o of cosas){el(o,`<g class="flota" style="animation-delay:-${(o.i%5)*.4}s">${DIB(o)}</g>`);en(o,...o.p)}
    const alPuente=N.que==='puntos'||N.puente,meta2=()=>N.que==='patitos'?fila.length>=TOT:alPuente&&sig>=TOT;
    $('pu').innerHTML=N.que==='patitos'?G(`translate(${PUENTE[0]} ${PUENTE[1]+16}) scale(-.62 .62)`,MAMA):alPuente?G(`translate(${PUENTE[0]+14} ${PUENTE[1]+4})`,L('M0 0V-44',tinta('#fff'),7)+L('M0 0V-44','#fff',3)+P('M2-44L34-34L2-22Z','#e5396f',3)):'';
    $('ba').innerHTML=`<g id="bv">${barca(COL,`<clipPath id="cpb"><rect x="-60" y="-120" width="120" height="112"/></clipPath><g clip-path="url(#cpb)">${ayuda().mu(quien,0,12,.092)}</g>`)}</g>`;
    const chispa=(x,Y,g)=>{$('fx').insertAdjacentHTML('beforeend',G(`translate(${x} ${Y})`,`<g class="sube">${g||T(0,-10,1.6,'#fff',1)}</g>`));const n=$('fx').lastChild;espera(()=>n.remove(),900)};
    const gana=t=>{hecho=true;acaba(!mal&&!tarde,di,t,quien)};
    const coge=o=>{o.ya=1;o.e.remove();sig++;Son.nota(min(7,sig));chispa(...o.p);ver();if(sig<TOT)return;if(alPuente)return di('¡Ahora, al puente!');gana({estrellas:'¡Todas las estrellas!',flores:'¡Qué ramo tan bonito!'}[N.que]||'¡Circuito completado!')};
    /* control: la barca va hacia el dedo */
    let baja=false;const va=ev=>{const m=es.getScreenCTM();if(m)meta=[max(30,min(370,(ev.clientX-m.e)/m.a)),max(70,min(415,(ev.clientY-m.f)/m.d))]};
    es.onpointerdown=ev=>{ev.preventDefault();es.focus({preventScroll:true});baja=true;try{es.setPointerCapture(ev.pointerId)}catch{}va(ev)};es.onpointermove=ev=>{if(baja)va(ev)};es.onpointerup=es.onpointercancel=()=>baja=false;
    const tec={ArrowLeft:[-46,0],ArrowRight:[46,0],ArrowUp:[0,-46],ArrowDown:[0,46]};es.onkeydown=ev=>{const d=tec[ev.key];if(d){ev.preventDefault();meta=[max(30,min(370,b[0]+d[0])),max(70,min(415,b[1]+d[1]))]}};
    const VEL=[120,135,165][e-1];
    bucle(es,(dt,T_)=>{if(hecho)return true;
      if(N.s){resta-=dt;$('tk').style.cssText=`animation:none;transform:scaleX(${max(0,resta/N.s)})`;if(resta<=0&&!tarde){tarde=true;mal=true;c.querySelector('.reloj').hidden=true;Son.toca('timbre');di(TARDE)}}
      for(const o of troncos){o.x+=o.v*dt;if(o.x<74||o.x>(o.y>290?235:300))o.v=abs(o.v)*(o.x<74?1:-1);en(o,o.x,o.y+3*sin(T_*2+o.y))}
      if(golpe>0)golpe-=dt;
      const dx=meta[0]-b[0],dy=meta[1]-b[1],d=hypot(dx,dy);
      if(d>3&&golpe<.75){const p=min(d,VEL*dt),nx=b[0]+dx/d*p,ny=b[1]+dy/d*p;if(hayAgua(nx,ny))b=[nx,ny];else if(hayAgua(nx,b[1]))b=[nx,b[1]];else if(hayAgua(b[0],ny))b=[b[0],ny];if(abs(dx)>6)mira=dx>0?1:-1;
        if(!pasos.length||hypot(pasos[0][0]-b[0],pasos[0][1]-b[1])>4)pasos.unshift([...b]);if(pasos.length>90)pasos.pop()}
      $('ba').setAttribute('transform',`translate(${b[0].toFixed(1)} ${(b[1]+2*sin(T_*3)).toFixed(1)}) rotate(${(golpe>0?8*sin(T_*30):2*sin(T_*2.4)).toFixed(1)})`);$('bv').setAttribute('transform',`scale(${.8*mira} .8)`);$('ba').setAttribute('opacity',golpe>0&&sin(T_*36)>0?.55:1);
      // Los patitos van en fila detrás
      fila.forEach((o,i)=>{const p=pasos[min(pasos.length-1,9+i*7)]||b;o.p[0]+=(p[0]-o.p[0])*min(1,dt*7);o.p[1]+=(p[1]-o.p[1])*min(1,dt*7);en(o,o.p[0],o.p[1]+2*sin(T_*4+i))});
      if(golpe<=0){const malo=piedras.find(p=>hypot((p[0]-b[0])*.85,p[1]-4-b[1])<30)||troncos.map(o=>[o.x,o.y]).find(p=>abs(p[0]-b[0])<56&&abs(p[1]-b[1])<19);
        if(malo){golpe=1.3;if(e<3)mal=true;else resta-=3;Son.toca('cierra');const k=hypot(b[0]-malo[0],b[1]-malo[1])||1,q=[b[0]+(b[0]-malo[0])/k*26,b[1]+(b[1]-malo[1])/k*26];if(hayAgua(...q))b=q;meta=[...b];di(e===3?'¡Pum! Pierdes 3 segundos.':'¡Pum! Rodea las piedras y los troncos.');chispa(...b,`<text text-anchor="middle" y="-46" font-size="26" font-weight="600" fill="#e5396f" stroke="#fff" stroke-width="6" paint-order="stroke">¡Pum!</text>`)}}
      const o=cosas.find(o=>!o.ya&&hypot((o.p[0]-b[0])*.9,o.p[1]-b[1])<(e===1?38:32));
      if(o&&o!==cerca){if(N.que==='patitos'){o.ya=1;fila.push(o);$('fi').append(o.e);Son.toca('pato');ver();di(fila.length<TOT?'¡Un patito a la fila!':'¡Ya están todos! Llévalos con su mamá.')}
        else if(N.que==='estrellas'||N.que==='flores'||o.i===sig)coge(o);
        else if(N.que==='color'&&o.c===cosas.find(x=>x.i===sig).c){const w=cosas.find(x=>x.i===sig);[o.i,w.i]=[w.i,o.i];cosas.sort((p,q)=>p.i-q.i);coge(o)}
        else{Son.toca('no');if(N.s){resta-=2;chispa(...o.p,`<text text-anchor="middle" y="-20" font-size="22" font-weight="600" fill="#e5396f" stroke="#fff" stroke-width="6" paint-order="stroke">−2 s</text>`);di(N.salto&&o.i===99?`El ${o.t} no sale contando de ${base} en ${base}.`:'Ese todavía no toca. Pierdes 2 segundos.')}else di(`Primero, el punto ${sig+1}.`)}}
      cerca=o||null;
      if(!hecho&&meta2()&&hypot(PUENTE[0]-b[0],PUENTE[1]-b[1])<46){if(N.que==='patitos')Son.toca('pato');gana(N.que==='patitos'?'¡Cua, cua! ¡Ya están con su mamá!':'¡Has llegado al puente!');return true}
    });
  },fin,reto)}
/* ---------- 4. pícnic y cuidado del parque ---------- */
const BONO=3,plu=(k,n)=>`${n} ${RICO[k][n===1?0:1]}`,FEM=['manzana','fresa','galleta','agua'];
const NIV_PIC=[
[{pide:2,opciones:4,recoge:5},{pide:3,opciones:6,recoge:6},{pide:4,opciones:6,recoge:8}],
[{pide:3,hasta:2,opciones:6,recoge:6,cubos:3},{pide:3,hasta:3,opciones:8,recoge:8,cubos:3},{pide:4,hasta:3,opciones:8,recoge:9,cubos:4}],
[{pide:2,recoge:8,cubos:4,s:45},{pide:3,recoge:10,cubos:4,s:50},{pide:4,recoge:12,cubos:5,s:60}],
];
function picnic(e,c,fin,reto){const gente=az([0,1,2,3,4]);tanda((ro,nv,acaba)=>ro<2?manta(ro,nv,acaba):limpia(ro,nv,acaba),fin,reto,BONO);
  // Primero, la manta. En «Reto» hay que calcular cuánto hace falta para todos
  function manta(ro,nv,acaba){const N=NIV_PIC[e-1][nv-1],ks=az(Object.keys(RICO)).slice(0,N.pide);let mal=false,hecho=false,llevo=[],frases=[],pide={},P_=0;
    if(e===3){P_=nv===1?al(3,4):uno([4,6]);const[a,b,d,f]=ks,cada=k=>FEM.includes(k)?'cada una':'cada uno',doble=nv>1?1:al(1,2);
      pide[a]=P_*(nv===1?2:1);frases.push(nv===1?`${mayus(plu(a,2))} para cada persona`:`${mayus(plu(a,1))} para cada persona`);
      if(nv===1){pide[b]=P_*doble;frases.push(`${mayus(plu(b,doble))} para cada persona`)}
      else{pide[b]=P_/2;frases.push(`${mayus(plu(b,1))} para cada dos personas`);if(nv===2){pide[d]=pide[b]+al(1,2);frases.push(`${mayus(RICO[d][1])}: ${pide[d]-pide[b]} más que ${RICO[b][1]}`)}else{pide[d]=pide[b]*2-1;frases.push(`${mayus(RICO[d][1])}: el doble que ${RICO[b][1]}, menos 1`);const x=al(1,2);pide[f]=P_-x;frases.push(`${mayus(RICO[f][1])}: ${x} menos que personas`)}}}
    else ks.forEach(k=>{pide[k]=e===1?1:al(nv>1&&ks.indexOf(k)<2?2:1,N.hasta)});
    const ofe=az([...ks,...az(Object.keys(RICO)).filter(k=>!ks.includes(k))].slice(0,e===3?8:N.opciones)),hay=k=>llevo.filter(x=>x===k).length,libre=e>1;
    const nota=()=>`<div class="receta ${e===1?'dibus':''}">${e===3?frases.map(f=>`<span>${f}</span>`).join(''):ks.map(k=>`<span class="${e===1&&hay(k)?'ya':''}">${e===1||nv===1?dib(RICO[k][2]):''}${e===1?mayus(RICO[k][0]):mayus(plu(k,pide[k]))}</span>`).join('')}</div>`;
    const{$,di}=marco(c,`${cliente(gente[ro],`<b>${e===3?`¡Somos ${P_} personas!`:ro?'¡Tengo hambre!':'¡Vamos de pícnic!'}</b><div id="no">${nota()}</div>`)}<div class="mantel" data-z="1" id="ca" aria-label="Manta de pícnic"></div>`,`<div class="vitri far3" style="--c:${e===1&&ofe.length>4?3:max(2,ofe.length/2)}">${ofe.map(k=>`<button data-d="${k}" aria-label="${mayus(RICO[k][0])}">${dib(RICO[k][2])}${e===1?mayus(RICO[k][0]):''}</button>`).join('')}</div>${libre?'<button class="darv" id="dar">¡A comer!</button>':''}`);
    const ver=()=>{$('ca').innerHTML=llevo.length?llevo.map((k,i)=>`<button data-q="${i}" ${libre?'':'disabled'} aria-label="${libre?'Quitar: ':''}${RICO[k][0]}">${dib(RICO[k][2])}</button>`).join(''):'<span>Pon aquí la comida</span>';if(e===1)$('no').innerHTML=nota()};ver();
    di(pag(ro,nv,e===1?'Pon en la manta lo que piden.':e===2?'Lee la lista y pon la cantidad justa.':'Calcula cuánto hace falta para todos.'));
    const listo=()=>{hecho=true;Son.toca('come');acaba(!mal,di,'¡Qué rico!',gente[ro])};
    arrastra(c,b=>{if(hecho)return;const k=b.dataset.d;
      if(libre){if(llevo.length>=24)return no($('ca'));llevo.push(k);Son.toca('plop');return ver()}
      if(!pide[k]||hay(k)){if(!pide[k])mal=true;no(b);return di(pide[k]?'Eso ya está en la manta.':`${mayus(RICO[k][0])}: eso no lo han pedido.`)}
      llevo.push(k);Son.toca('plop');ver();di('¡Muy bien!');if(llevo.length===ks.length)listo()});
    if(libre){$('ca').onclick=ev=>{const b=ev.target.closest('[data-q]');if(b&&!hecho){llevo.splice(+b.dataset.q,1);Son.toca('tic');ver()}};
      $('dar').onclick=()=>{if(hecho)return;const sobra=llevo.find(k=>hay(k)>(pide[k]||0)),falta=ks.find(k=>hay(k)<pide[k]);if(!sobra&&!falta)return listo();mal=true;no($('ca'));di(!llevo.length?'La manta está vacía.':sobra?pide[sobra]?`Hay demasiad${FEM.includes(sobra)?'as':'os'} ${RICO[sobra][1]}.`:`Nadie ha pedido ${RICO[sobra][1]}.`:`Faltan ${RICO[falta][1]}.`)}}}
  // Después de comer, el parque se queda limpio
  function limpia(ro,nv,acaba){const N=NIV_PIC[e-1][nv-1],todo=Object.keys(SUELO);let mal=false,hecho=false,l;
    const cubos=e===1?['hojas','papelera']:['marron','amarillo','azul','verde','gris'].slice(0,N.cubos),va=k=>e===1?k.startsWith('hoja')?'hojas':'papelera':SUELO[k][2];
    if(e===1){const h=Math.ceil(N.recoge/2);l=[...Array.from({length:h},()=>uno(['hoja1','hoja2','hoja3'])),...az(['lata','botella','papel','brik','caja']).slice(0,N.recoge-h)]}
    else{const raro=['servilleta'],de=q=>az(todo.filter(k=>SUELO[k][2]===q&&(e===3||!raro.includes(k))));l=cubos.map(q=>de(q)[0]);if(e===3&&!l.includes('servilleta'))l.push('servilleta');const mas=az(cubos.flatMap(de));while(l.length<N.recoge)l.push(mas.length?mas.pop():uno(['hoja1','hoja2','hoja3']))}
    l=az(l);let q=l.length;
    // Repartidas por el césped, en rejilla con algo de desorden
    const co=l.length>9?4:3,fi=Math.ceil(l.length/co),pos=az(Array.from({length:co*fi},(_,i)=>[(i%co+.5)/co*100+al(-3,3),((i/co|0)+.5)/fi*100+al(-3,3)]));
    const{$,di}=marco(c,`${N.s?reloj(N.s):''}<div class="cubosL" style="--c:${cubos.length}">${cubos.map(k=>`<button data-z="${k}" aria-label="${CUBO[k][0]}">${dib(CUBO[k][2])}<b>${CUBO[k][0]}</b></button>`).join('')}</div>`,`<div class="cesped" style="--f:${fi}">${l.map((k,i)=>`<button data-d="${i}" aria-label="${SUELO[k][0]}" style="left:${pos[i][0]}%;top:${pos[i][1]}%;--g:${al(-24,24)}deg">${dib(SUELO[k][1])}</button>`).join('')}</div>`);
    di(pag(ro,nv,e===1?'¡A recoger! Las hojas a la cesta y lo demás a la papelera.':'¡A recoger! Cada cosa en su contenedor.'));
    if(N.s)conReloj($,N.s,()=>{if(!hecho){mal=true;Son.toca('timbre');di(TARDE)}});
    const PISTA={marron:'es resto de comida, hoja o servilleta usada: va a la orgánica.',amarillo:'es un envase: va al amarillo.',azul:'es papel o cartón: va al azul.',verde:'es de vidrio: va al verde.',gris:'no se puede reciclar: va al resto.',hojas:'las hojas van a la cesta.',papelera:'eso va a la papelera.'};
    eligeYpon(c,(b,z)=>{const k=l[+b.dataset.d];if(z.dataset.z!==va(k)){mal=true;no(z);return di(`${SUELO[k][0]}: ${PISTA[va(k)]}`)}
      b.disabled=true;b.style.visibility='hidden';z.classList.remove('salta');z.getBoundingClientRect();z.classList.add('salta');Son.toca(k.startsWith('hoja')?'viste':'suelta');q--;di(q?`¡Eso es! Quedan ${q}.`:'¡Listo!');if(!q){hecho=true;if(N.s)para($);acaba(!mal,di,'¡El parque, como nuevo!')}},b=>di(`${SUELO[l[+b.dataset.d]][0]}: ¿dónde va?`))}}
/* ---------- la entrada ---------- */
const juegos=[
{id:'lag_ani',n:'Animales escondidos',ev:'lag',c:'#d8efcf',f:animales,vb:'-56 -84 112 100',ico:`<g transform="translate(0 6)">${ANI.conejo[1]}</g>`+G('translate(0 6)',TAPA.mata),t:['Busca los animales que asoman entre las matas. Si tardas un poco, ¡te llaman!','Sigue los dibujos y las pistas para encontrarlos a todos.','Encuentra los que se piden sin confundirte con los que se parecen, ¡con reloj!']},
{id:'lag_pes',n:'Día de pesca',ev:'lag',c:'#cfe6f3',f:pesca,vb:'-58 -72 116 86',ico:pez('#f7923a'),t:['Lanza el sedal y tira en cuanto se hunda la boya.','Pesca lo que pide la tarjeta. Los demás peces, al agua, y la basura, a la papelera.','Mantén al pez en la zona verde para que no se escape y suma los puntos.']},
{id:'lag_bar',n:'Paseo en barca',ev:'lag',c:'#fbd3de',f:paseo,vb:'-64 -56 128 84',ico:barca('#f58f9d',T(0,-34,1.8,'#f7d25c',1.2)),t:['Arrastra la barca por el lago para recoger las estrellas y llegar al puente.','Rodea las piedras y los troncos, recoge flores y lleva a los patitos con su mamá.','Circuito contra el reloj: recoge las estrellas en orden, por números o por colores.']},
{id:'lag_pic',n:'Pícnic y limpieza',ev:'lag',c:'#fbe9a9',f:picnic,vb:'-56 -76 112 86',ico:RICO.bocadillo[2],t:[`Pon en la manta lo que piden y deja el parque limpio. Si no fallas, ¡${BONO} monedas de bonus!`,`Prepara la cantidad justa y recicla cada cosa en su contenedor. Si no fallas, ¡${BONO} monedas de bonus!`,`Calcula la comida para todos y recicla con reloj. Si no fallas, ¡${BONO} monedas de bonus!`]},
].map(g=>({...g,edades:1}));
const ROT={ani:[136,300],pes:[448,540],bar:[690,430],pic:[170,532]};
function hub(){return`${edades()}<div class="hubS"><div class="pasv"><svg viewBox="0 0 1232 644" role="group" aria-label="El lago"><image href="lago.jpg" width="1232" height="644"/><text x="616" y="131" text-anchor="middle" font-size="52" font-weight="600" fill="#43203a">El lago</text><g pointer-events="none">${ayuda().mu(0,1040,626,.2)+ayuda().mu(1,1130,632,.2)}</g>
${Object.values(ZONAS).map(o=>`<rect data-g="lag_${o.juego}" class="rothub" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="#0000"/>`).join('')}${juegos.map(g=>{const[a,b]=ROT[g.id.slice(4)],W=g.n.length*10.5+28;return`<g data-g="${g.id}" class="rothub">${R(a-W/2,b-18,W,36,18,'#e5396f',3,'#fff')}<text x="${a}" y="${b+7}" text-anchor="middle" font-size="19" font-weight="600" fill="#fff">${g.n}</text></g>`}).join('')}</svg></div></div>
<div class="hubB hubG">${juegos.map(g=>`<button data-g="${g.id}" style="background:${g.c}">${pon('',g.ico,g.vb)}<b>${g.n}</b></button>`).join('')}</div>`}
return{ut:{bucle,mayus},ROT,escondido,n:'El lago',juegos,hub,alAbrir:SUPERMERCADO.alAbrir,ZONAS,BONO,NIVELES:{lag_ani:NIV_ANI,lag_pes:NIV_PES,lag_bar:NIV_BAR,lag_pic:NIV_PIC}};
})();
RETOS.splice(18,0,{id:'lago',t:'En la ciudad: juega a una misión del lago',m:15,ev:'lag',ok:()=>1},{id:'lagocuatro',t:'Prueba las cuatro misiones del lago',m:25,ev:'lag',dist:4,n:4});
