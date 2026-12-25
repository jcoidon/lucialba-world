// Los motores del colegio: cada uno sirve para varias asignaturas. Todos reciben (nivel, caja, fin) como los demás minijuegos.
const COLE_MOTOR=(()=>{
const{espera,pon,uno,az,vivo,ayuda}=Mini.ut,{arrastra,no,al,pagina,cliente,anima}=SUPERMERCADO.ut,{ANIMAL,INSTR,BASURA,letra}=COLE_DIB;
const VB='-58 -94 116 102',D=COLE_DATOS;
const balon=(c,g)=>C(0,-34,33,c)+g;
const BALON={futbol:['Balón de fútbol',balon('#fff',P('M0-48L13-38L8-23H-8L-13-38Z','#3d3a48',2)+L('M0-48V-66M13-38L31-44M8-23L19-8M-8-23L-19-8M-13-38L-31-44','#3d3a48',4))],
baloncesto:['Balón de baloncesto',balon('#f08a3c',L('M0-67V-1M-33-34H33M-23-57C-8-44-8-24-23-11M23-57C8-44 8-24 23-11','#6b3a1e',3.5))],
playa:['Balón de playa',balon('#fff',F('M0-34C-10-50-6-62 0-65C-18-66-30-52-31-40ZM0-34C16-36 28-30 31-26C26-10 14-4 6-3Z','#e8505b')+F('M0-34C16-44 26-50 28-52C20-62 10-66 0-65C-6-62-10-50 0-34ZM0-34C-2-18 4-6 6-3C-12 0-26-12-29-22Z','#5cb0ea')+C(0,-34,6,'#fff6d6',2.5))]};
const COSA={...PROD,...ANIMAL,...INSTR,...BASURA,...BALON,robot:['Robot',COLE_DIB.robot]};
const svg=k=>pon('',COSA[k][1],VB),est=f=>f===0?3:f<=2?2:1;
// Cada juego sabe en qué zona se juega (el fondo) y de qué asignatura es (el rótulo de la pizarra)
let sitio='aula',rot='';const en=(z,r)=>{sitio=z;rot=r};
function marco(c,arriba,abajo){c.classList.add('ancho');c.innerHTML=`<div class="tpv cole ${sitio}"><p class="cartel" id="mt" role="status"></p><div class="cj"><div class="cjA">${arriba}</div><div class="cjB" id="cb">${abajo}</div></div></div>`;const $=i=>c.querySelector('#'+i);return{$,di:t=>$('mt').innerHTML=t}}
const pizarra=g=>`<div class="piz"><b>${rot}</b><div class="pizc">${g}</div></div>`,dibu=k=>`<span class="dibu">${typeof COSA[k]==='object'?svg(k):k}</span>`;
// Acaba una ronda: habla alguien de la familia y se pasa a la siguiente
const sigue=(di,t,f,antes=0)=>espera(()=>{const[v,ms]=anima();di(t+' '+v);espera(f,ms)},antes);
const BIEN=['¡Muy bien!','¡Correcto!','¡Eso es!','¡Lo sabes todo!','¡Genial!'];
/* ---------- preguntas con varias respuestas, tocando o arrastrando al hueco ---------- */
// gen(nivel, ronda) da {k: clave, t: enunciado, q: pizarra, o: [[contenido, acierta, nombre]], hueco, ingles, luego, pista}
const quiz=(gen,RO=5)=>(n,c,fin)=>{let ro=0,fallos=0;const vistos=new Set();
  const sig=()=>{let p,i=0;do p=gen(n,ro);while(vistos.has(p.k)&&++i<60);vistos.add(p.k);let hecho=false;const o=az(p.o),larga=o.some(x=>!x[0].includes('<')&&x[0].length>9);
    const{$,di}=marco(c,pizarra(p.q),`<div class="opc ${larga?'larga':''} ${p.hueco?'hu':''}">${o.map(([h,,a],i)=>`<button ${p.hueco?'data-d':'data-r'}="${i}" ${a?`aria-label="${a}"`:''}>${p.hueco?letra(h):h}</button>`).join('')}</div>`);di(pagina(ro,RO,p.t));
    const mira=b=>{if(hecho||b.disabled)return;const x=o[+(b.dataset.r??b.dataset.d)];
      if(!x[1]){fallos++;no(b);b.disabled=true;return di(p.pista||uno(['Casi. ¡Prueba otra!','Esa no es. ¡Tú puedes!','Mira bien la pizarra.']))}
      hecho=true;b.classList.add('bien');const g=c.querySelector('.hueq');if(g){g.innerHTML=x[0];g.classList.add('lleno');b.style.visibility='hidden'}Son.toca('magia');ro++;
      const habla=p.ingles&&Son.ingles(p.ingles),t=p.luego||uno(BIEN);di(t);sigue(di,t,()=>ro<RO?sig():fin(est(fallos)),habla?1900:p.luego?900:0)};
    if(p.hueco)arrastra(c,b=>mira(b));else $('cb').onclick=e=>{const b=e.target.closest('[data-r]');if(b)mira(b)}};
  sig()};
const HUECO='<span class="hueq" data-z="1">?</span>';
const banco=l=>quiz(n=>{const[q,r,m]=uno(l[n-1]);return{k:q,t:'Elige la respuesta correcta.',q:`<p>${q}</p>`,o:[[r,1],...m.split('|').map(x=>[x,0])]}});
/* ---------- unir con flechas: se arrastra de una palabra a la otra, o se tocan las dos ---------- */
const flechas=(datos,{t,ingles})=>(n,c,fin)=>{const RO=2,N=[4,5,6][n-1];let ro=0,fallos=0,pool=az(datos[n-1]);
  const sig=()=>{if(pool.length<N)pool=az(datos[n-1]);const l=pool.splice(0,N),der=az([...l.keys()]),hechas=[];let sel=null,a=null;
    const{$,di}=marco(c,`<div class="unir" id="un"><svg class="lin" aria-hidden="true"><g id="gl"></g></svg><div>${l.map((x,i)=>`<button data-l="${i}">${x[2]?svg(x[2]):''}${x[0]}</button>`).join('')}</div><div>${der.map(i=>`<button data-m="${i}">${l[i][1]}</button>`).join('')}</div></div>`,'');$('cb').remove();
    c.querySelector('.cjA').classList.add('solo');di(pagina(ro,RO,t));const un=$('un'),gl=$('gl');
    const lado=(b,d)=>{const r=b.getBoundingClientRect(),u=un.getBoundingClientRect();return[(d?r.left:r.right)-u.left,r.top+r.height/2-u.top]},COL=['#e5396f','#3f8fe0','#4fae62','#8a5cc2','#f08a2c','#2a9a98'];
    const flecha=([x,y],[X,Y],k)=>{const g=Math.atan2(Y-y,X-x),p=d=>`${X-16*Math.cos(g+d)} ${Y-16*Math.sin(g+d)}`;return L(`M${x} ${y}L${X} ${Y}M${p(.5)}L${X} ${Y}L${p(-.5)}`,'#fff',11)+L(`M${x} ${y}L${X} ${Y}M${p(.5)}L${X} ${Y}L${p(-.5)}`,k,6)};
    const b=(q,i)=>un.querySelector(`[data-${q}="${i}"]`),pinta=x=>{gl.innerHTML=hechas.map(i=>flecha(lado(b('l',i),0),lado(b('m',i),1),COL[i])).join('')+(x||'')};
    const ro_=new ResizeObserver(()=>un.isConnected?pinta():ro_.disconnect());ro_.observe(un);
    const elige=i=>{sel=i;un.querySelectorAll('.eleg').forEach(x=>x.classList.remove('eleg'));if(i!=null)b('l',i).classList.add('eleg')};
    const une=(i,j)=>{elige(null);const B=b('m',j);if(B.disabled)return pinta();
      if(l[i][1]!==l[j][1]){fallos++;no(B);pinta();return di('Esos dos no van juntos. ¡Prueba otra vez!')}
      hechas.push(i);b('l',i).disabled=B.disabled=true;b('l',i).style.setProperty('--k',COL[i]);B.style.setProperty('--k',COL[i]);pinta();Son.toca('plop');const habla=ingles&&Son.ingles(l[i][1]);di(`${l[i][0]} → ${l[i][1]}`);
      if(hechas.length===N){ro++;sigue(di,'¡Todas unidas!',()=>ro<RO?sig():fin(est(fallos)),habla?1500:500)}};
    un.onpointerdown=e=>{const x=e.target.closest('[data-l]');if(x&&!x.disabled&&!a){e.preventDefault();a={i:+x.dataset.l,x:e.clientX,y:e.clientY,id:e.pointerId};elige(a.i);Son.toca('coge');try{un.setPointerCapture(e.pointerId)}catch{}}};
    un.onpointermove=e=>{if(!a||e.pointerId!==a.id)return;if(!a.m&&Math.hypot(e.clientX-a.x,e.clientY-a.y)<10)return;a.m=1;const u=un.getBoundingClientRect();pinta(flecha(lado(b('l',a.i),0),[e.clientX-u.left,e.clientY-u.top],COL[a.i]))};
    un.onpointerup=e=>{if(!a)return;const{i,m}=a;a=null;if(!m)return;const z=[...un.querySelectorAll('[data-m]')].find(z=>{const r=z.getBoundingClientRect();return e.clientX>r.left-24&&e.clientX<r.right+14&&e.clientY>r.top&&e.clientY<r.bottom});z?une(i,+z.dataset.m):pinta()};
    un.onpointercancel=()=>{a=null;pinta()};
    un.onclick=e=>{const L_=e.target.closest('[data-l]'),M_=e.target.closest('[data-m]');if(L_&&!e.detail)elige(+L_.dataset.l);if(M_&&!M_.disabled){if(sel==null)return di('Primero toca una palabra de la izquierda.');une(sel,+M_.dataset.m)}}};
  sig()};
/* ---------- clasificar en grupos; con `tiempo`, antes de que suene el timbre ---------- */
const COLOR_G={Envases:'#f7c531',Papel:'#4a90d0',Vidrio:'#4fae62',Orgánico:'#a56a43',Mar:'#4aa8d8',Granja:'#a5c85a',Polo:'#b9d8ee',Desierto:'#e9bd6a',Charca:'#6dbb8a'};
const saca=(l,k)=>{l=l.split(' ');const r=az(l);while(r.length<k)r.push(uno(l));return r.slice(0,k)};
const clasifica=(datos,{tiempo}={})=>(n,c,fin)=>{const RO=tiempo?1:2,{t,k,g}=datos[n-1],gr=Object.keys(g);let ro=0,fallos=0;
  const sig=()=>{const l=az(gr.flatMap(x=>saca(g[x],k).map(y=>[x,y])));let q=l.length,acabado=false;const pal=datos===D.palabras,dib=y=>pal?letra(y):svg(y),nom=y=>pal?y:COSA[y][0];
    const{$,di}=marco(c,`${tiempo?'<div class="reloj"><i id="ba"></i></div>':''}<div class="tarros cubos" style="--c:${gr.length}">${gr.map((x,i)=>`<div class="tarro" data-z="${x}" style="--k:${COLOR_G[x]||['#e58aa5','#6fb1e0','#a5c85a','#c9a2ee'][i]}"><b>${x}</b><div id="t${i}"></div></div>`).join('')}</div>`,`<div class="cinta ${pal?'pal':''}">${l.map(([,y],i)=>`<button data-d="${i}" aria-label="${nom(y)}">${dib(y)}${pal?'':`<span>${nom(y)}</span>`}</button>`).join('')}</div>`);
    di(tiempo?t:pagina(ro,RO,t));const limpia=()=>c.querySelectorAll('.eleg').forEach(x=>x.classList.remove('eleg'));
    if(tiempo){const s=tiempo[n-1];$('ba').style.animationDuration=s+'s';espera(()=>{if(acabado)return;acabado=true;Son.toca('timbre');di('¡Riiing! Ha sonado el timbre.');const r=1-q/l.length;espera(()=>fin(r>=.6?1:0),1600)},s*1000)}
    const cae=(b,z)=>{limpia();if(acabado||b.disabled)return;const[x,y]=l[+b.dataset.d];if(z.dataset.z!==x){fallos++;no(z);return di(`${nom(y)}: ahí no va. ¡Prueba en otro!`)}
      b.disabled=true;b.style.visibility='hidden';$('t'+gr.indexOf(x)).insertAdjacentHTML('beforeend',`<i class="pop">${dib(y)}</i>`);Son.toca('plop');q--;di(`¡Eso es! ${nom(y)}: ${x.toLowerCase()}.`);
      if(!q){acabado=true;ro++;$('ba')?.style.setProperty('animation-play-state','paused');Son.toca('magia');sigue(di,uno(BIEN),()=>ro<RO?sig():fin(est(fallos)),300)}};
    // Un toque elige la cosa y el siguiente, el sitio: así tocar no da la respuesta
    arrastra(c,cae,b=>{limpia();b.classList.add('eleg');Son.toca('tic');di(`${nom(l[+b.dataset.d][1])}: ¿dónde va?`);return null});
    c.querySelector('.cjA').onclick=e=>{const z=e.target.closest('[data-z]'),b=c.querySelector('.eleg');if(z&&b)cae(b,z)}};
  sig()};
/* ---------- sílabas y frases en orden ---------- */
const silabas=(n,c,fin)=>{const RO=4,l=az(D.silabas[n-1]).slice(0,RO),frase=n===3;let ro=0,fallos=0;
  const sig=()=>{const x=l[ro],s=frase?x.split(' '):x[1].split('-'),f=frase?s:[...s];if(n===2)f.push(uno(['bo','di','ña','lu','fe','ju'].filter(y=>!s.includes(y))));let i=0;let m;do m=az(f);while(m.slice(0,s.length).join()===s.join());
    const{$,di}=marco(c,pizarra((frase?'':dibu(x[0]))+`<div class="hus ${frase?'fr':''}" data-z="1">${s.map((_,j)=>`<span id="h${j}"></span>`).join('')}</div>`),`<div class="opc hu">${m.map(y=>`<button data-d="${y}">${letra(y,frase?26:34)}</button>`).join('')}</div>`);
    di(pagina(ro,RO,frase?'Ordena las palabras y forma la frase.':n===2?'Forma la palabra. ¡Sobra una sílaba!':'Pon las sílabas en orden.'));
    arrastra(c,b=>{if(i>=s.length||b.disabled)return;if(b.dataset.d!==s[i]){fallos++;no(b);return di(frase?(i?'Esa palabra va después.':'Busca la palabra que empieza con mayúscula.'):i?'Esa sílaba no toca ahora.':'¿Cómo empieza la palabra?')}
      $('h'+i).textContent=s[i];$('h'+i).className='pop';b.disabled=true;b.style.visibility='hidden';Son.toca('plop');i++;if(i===s.length){Son.toca('magia');ro++;const t=frase?'¡Frase completa!':`¡${s.join('').replace(/^./,y=>y.toUpperCase())}!`;sigue(di,t,()=>ro<RO?sig():fin(est(fallos)),500)}})};
  sig()};
return{VB,D,COSA,svg,est,en,marco,pizarra,dibu,sigue,BIEN,quiz,HUECO,banco,flechas,clasifica,silabas};
})();
