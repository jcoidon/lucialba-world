// Los minijuegos del parque, por edades (ver `edades` en minijuegos.js). Cada uno recibe (edad 1 a 3, caja, fin, reto).
// Los números de cada nivel están en las listas NIV_…; `perdona` es cuántos fallos se permiten sin perder la racha.
const PARQUE_J=(()=>{
const{espera,pon,uno,az,ayuda}=Mini.ut,{arrastra,marcoC,no,al}=SUPERMERCADO.ut,{tanda,pag,reloj,conReloj,para,TARDE}=FARMACIA.ut,{atleta,manos,tubo,toque}=GIMNASIO.ut,{bucle,mayus}=LAGO.ut;
const{cartel,TESOROS,NADA_,bandera,pala,balonC,balonF,tablero,red,aroD,aroT,COLD,diana,EQUIPO,NOVALE,tabla,cono,giro,salto,duda,TX}=PARQUE_D;
const{sin,cos,min,max,abs,hypot,sign,atan2,PI}=Math,NS='http://www.w3.org/2000/svg',NINOS=[0,1,4],marco=(c,a,b,z='')=>marcoC(c,a,b,'far lag par '+z),ico=(g,k=40)=>pon('',g,`${-k} ${-k} ${2*k} ${2*k}`);
const letrero=(x,y,t,c='#e5396f',s=26)=>G(`translate(${x} ${y})`,`<g class="sube"><text ${TX} font-size="${s}" fill="${c}" stroke="#fff" stroke-width="7" paint-order="stroke">${t}</text></g>`);
// Pone un dibujo suelto que se quita solo
const fugaz=($,g,ms=900)=>{const f=$('fx');if(!f)return;f.insertAdjacentHTML('beforeend',g);const n=f.lastChild;espera(()=>n.remove(),ms)};
const puede=(n,f)=>n-f>0?`Puedes fallar ${n-f>1?`${n-f} veces`:'1 vez'}`:'Sin más fallos';
// El punto del dibujo (en unidades del viewBox) que se ha tocado
const punto=(s,ev)=>{const m=s.getScreenCTM();return m?[(ev.clientX-m.e)/m.a,(ev.clientY-m.f)/m.d]:[0,0]};
/* ---------- 1. tesoros en la arena ---------- */
// Pequeños y Medio cepillan la arena; en Reto se cava donde dice el mapa. r: grosor del cepillo; g: casillas por lado
const NIV_ARE=[
[{n:2,otros:1,r:38},{n:3,otros:2,r:36},{n:4,otros:3,r:34}],
[{pide:[2,1],otros:2,r:32},{pide:[2,2],otros:3,r:30},{pide:[2,2,1],otros:4,r:28}],
[{n:3,g:5,pista:'casilla'},{n:3,g:5,pista:'pasos',tramos:2},{n:4,g:6,pista:'pasos',tramos:3,s:90}],
];
const AW=400,AH=330;
function arena(e,c,fin,reto){tanda((ro,nv,acaba)=>(e===3?mapa:cepilla)(e,c,ro,nv,acaba),fin,reto)}
// Un cajón de arena: el dibujo de abajo y, encima, una capa de arena que se borra
function cajonA(e,c,debajo,encima,abajo,s){
  const m=marco(c,`${s?reloj(s):''}<div class="arena" id="ar" tabindex="0" role="application" aria-label="Cajón de arena"><svg viewBox="0 0 ${AW} ${AH}" aria-hidden="true"><rect width="${AW}" height="${AH}" fill="#cfa468"/>${[[60,70],[330,40],[190,170],[90,280],[300,260]].map(([x,y])=>E(x,y,46,20,'#c0935a',0)).join('').replace(/stroke="[^"]*"/g,'')}${debajo}</svg><canvas width="${AW*2}" height="${AH*2}"></canvas><svg class="enc" id="fx" viewBox="0 0 ${AW} ${AH}" aria-hidden="true">${encima}</svg></div>`,abajo);
  const cv=c.querySelector('canvas'),k=cv.getContext('2d');k.scale(2,2);k.fillStyle='#f3dca4';k.fillRect(0,0,AW,AH);
  for(let i=0;i<9;i++){k.strokeStyle=i%2?'#e6c988':'#fbeabf';k.lineWidth=5;k.beginPath();const y=24+i*36;k.moveTo(-10,y);for(let x=0;x<=AW;x+=50)k.quadraticCurveTo(x+12,y-10*sin(x+i),x+50,y+6*cos(x*2+i));k.stroke()}
  for(let i=0;i<1300;i++){k.fillStyle=['#d9b776','#fff3cf','#cda562','#ecd092'][i%4];k.fillRect(Math.random()*AW,Math.random()*AH,1.6,1.6)}
  const monton=(x,y)=>{k.fillStyle='#e2c281';k.beginPath();k.ellipse(x,y+7,36,22,0,0,7);k.fill();k.fillStyle='#fbe9bd';k.beginPath();k.ellipse(x,y,33,20,0,0,7);k.fill()};
  const borra=(x0,y0,x,y,r)=>{k.save();k.globalCompositeOperation='destination-out';k.lineCap='round';for(const[w,a]of[[2,.5],[1.75,1]]){k.globalAlpha=a;k.lineWidth=r*w;k.beginPath();k.moveTo(x0,y0);k.lineTo(x+.01,y);k.stroke()}k.restore()};
  const donde=ev=>{const b=cv.getBoundingClientRect();return[(ev.clientX-b.left)/b.width*AW,(ev.clientY-b.top)/b.height*AH]};
  return{...m,monton,borra,donde,ar:m.$('ar')}}
function cepilla(e,c,ro,nv,acaba){const N=NIV_ARE[e-1][nv-1],claros=az(Object.keys(TESOROS)),pide={};let mal=false,hecho=false,cosas=[];
  const par=k=>TESOROS[k][3],elige=n=>{const l=[];for(const k of claros)if(l.length<n&&!l.some(x=>par(x)===k))l.push(k);return l};
  if(e===1)for(const k of elige(N.n))pide[k]=1;else elige(N.pide.length).forEach((k,i)=>pide[k]=N.pide[i]);
  const ks=Object.keys(pide),TOT=ks.reduce((s,k)=>s+pide[k],0),llevo=Object.fromEntries(ks.map(k=>[k,0]));
  // En Medio, lo que sobra se parece a lo que se pide
  const sobra=e===2?az([...ks.map(par).filter(Boolean),...az(Object.keys(NADA_)).slice(0,1)]):az(Object.keys(NADA_)),otros=Array.from({length:N.otros},(_,i)=>sobra[i%sobra.length]);
  const sitios=az(Array.from({length:12},(_,i)=>[(i%4+.5)*AW/4+al(-13,13),((i/4|0)+.5)*AH/3+al(-14,14)]));
  cosas=[...ks.flatMap(k=>Array(pide[k]).fill(k)),...otros].map((k,i)=>({k,p:sitios[i],g:al(-35,35),busco:k in pide,pts:[[0,0],[15,0],[-15,0],[0,15],[0,-15],[11,11],[-11,11],[11,-11],[-11,-11]].map(([a,b])=>[a,b,0])}));
  const D=k=>(TESOROS[k]?.[2]||NADA_[k][1]),{$,di,monton,borra,donde,ar}=cajonA(e,c,cosas.map((o,i)=>G(`translate(${o.p}) rotate(${o.g})`,`<g id="t${i}">${D(o.k)}</g>`)).join(''),'<g id="ce" visibility="hidden"></g>','<div class="busca" id="bu"></div>');
  $('ce').innerHTML=G('translate(8 -8)',pala);
  if(e===1)cosas.forEach(o=>monton(...o.p));
  const ver=()=>$('bu').innerHTML=ks.map(k=>`<span class="${llevo[k]>=pide[k]?'ya':''}">${ico(D(k))}<small>${mayus(TESOROS[k][pide[k]>1?1:0])}</small>${e===1?'':`<b>${llevo[k]} de ${pide[k]}</b>`}</span>`).join('');ver();
  di(pag(ro,nv,e===1?'Quita la arena con el dedo y toca los tesoros.':'Limpia la arena y toca solo lo que pide la lista.'));
  const visible=o=>o.pts.filter(p=>p[2]).length>=7;
  const pasa=(x0,y0,x,y)=>{borra(x0,y0,x,y,N.r);const L2=(x-x0)**2+(y-y0)**2;for(const o of cosas)if(!o.ya&&!o.v){for(const p of o.pts){const a=o.p[0]+p[0],b=o.p[1]+p[1],t=L2?max(0,min(1,((a-x0)*(x-x0)+(b-y0)*(y-y0))/L2)):0;if(hypot(x0+t*(x-x0)-a,y0+t*(y-y0)-b)<N.r*.9)p[2]=1}
      if(visible(o)){o.v=1;$('t'+cosas.indexOf(o)).classList.add('pop');Son.toca('pop');di(o.busco&&e===1?`¡${TESOROS[o.k][0]}! Toca para guardar el tesoro.`:TESOROS[o.k]?`¡${TESOROS[o.k][0]}! ¿Está en la lista?`:`${NADA_[o.k][0]}. ¡Sigue buscando!`)}}};
  const toca=(x,y)=>{const o=cosas.filter(o=>o.v&&!o.ya).sort((a,b)=>hypot(a.p[0]-x,a.p[1]-y)-hypot(b.p[0]-x,b.p[1]-y))[0];if(!o||hypot(o.p[0]-x,o.p[1]-y)>42)return false;const i=cosas.indexOf(o),nom=(TESOROS[o.k]||NADA_[o.k])[0];
    if(!o.busco||llevo[o.k]>=pide[o.k]){mal=true;no($('t'+i));di(TESOROS[o.k]?`${nom}: no está en la lista. ¡Mira bien!`:`${nom}: eso no es un tesoro.`);return true}
    o.ya=1;llevo[o.k]++;const n=ks.reduce((s,k)=>s+llevo[k],0);$('t'+i).innerHTML='';Son.nota(min(7,n));Son.toca('coge');fugaz($,G(`translate(${o.p})`,`<g class="sube">${D(o.k)}</g>`));ver();
    if(n<TOT)di(`¡Al cubo! ${TOT-n>1?`Quedan ${TOT-n}`:'Queda 1'}.`);else{hecho=true;acaba(!mal,di,'¡Todos los tesoros!')}return true};
  let a=null,cur=[AW/2,AH/2],suena=0;const pinta=(x,y)=>{$('ce').setAttribute('visibility','visible');$('ce').setAttribute('transform',`translate(${x} ${y})`)};
  ar.onpointerdown=ev=>{if(hecho||a)return;ev.preventDefault();ar.focus({preventScroll:true});try{ar.setPointerCapture(ev.pointerId)}catch{}const p=donde(ev);a={id:ev.pointerId,p,p0:p,habia:cosas.some(o=>o.v&&!o.ya&&hypot(o.p[0]-p[0],o.p[1]-p[1])<42),m:0};if(!a.habia){pasa(...p,...p);pinta(...p)}};
  ar.onpointermove=ev=>{if(!a||ev.pointerId!==a.id||hecho)return;const p=donde(ev);a.m+=hypot(p[0]-a.p[0],p[1]-a.p[1]);if(a.habia&&a.m<12)return;pasa(...a.p,...p);pinta(...p);a.p=p;const t=performance.now();if(t-suena>170){suena=t;Son.toca('viste')}};
  ar.onpointerup=ar.onpointercancel=ev=>{if(!a||ev.pointerId!==a.id)return;if(a.habia&&a.m<12&&!hecho&&ev.type==='pointerup')toca(...a.p0);a=null;$('ce').setAttribute('visibility','hidden')};
  // Con teclado: las flechas mueven la pala y la barra espaciadora coge lo que haya debajo
  ar.onkeydown=ev=>{const d={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-18],ArrowDown:[0,18]}[ev.key];if(hecho||!d&&ev.key!==' '&&ev.key!=='Enter')return;ev.preventDefault();if(!d)return toca(...cur);const n=[max(5,min(AW-5,cur[0]+d[0])),max(5,min(AH-5,cur[1]+d[1]))];pasa(...cur,...n);cur=n;pinta(...n)}}
// Reto: el mapa del tesoro, por casillas o contando pasos desde la bandera
function mapa(e,c,ro,nv,acaba){const N=NIV_ARE[2][nv-1],g=N.g,mx=30,my=28,cw=(AW-mx-6)/g,ch=(AH-my-6)/g,cen=([x,y])=>[mx+(x+.5)*cw,my+(y+.5)*ch],nom=([x,y])=>'ABCDEF'[x]+(y+1),ks=az(Object.keys(TESOROS)).slice(0,N.n);let mal=false,hecho=false,i=0,ban=[al(1,g-2),al(1,g-2)],quieto=false;
  const libres=az(Array.from({length:g*g},(_,j)=>[j%g,j/g|0])),usadas=new Set([nom(ban)]),plan=[];
  // Los pasos: cada tramo va en una dirección y nunca se sale del mapa
  const DIR=[['a la derecha',1,0],['a la izquierda',-1,0],['hacia abajo',0,1],['hacia arriba',0,-1]];
  let desde=ban;for(const k of ks){if(N.pista==='casilla'){const p=libres.find(p=>!usadas.has(nom(p)));usadas.add(nom(p));plan.push({k,p,t:`Cava en la casilla <b>${nom(p)}</b>.`});continue}
    for(;;){let p=[...desde],t=[],ant=-1;for(let j=0;j<N.tramos;j++){const l=az([0,1,2,3]).filter(d=>j===0||d>>1!==ant>>1),d=l[0],cab=d===0?g-1-p[0]:d===1?p[0]:d===2?g-1-p[1]:p[1];if(cab<1)break;const n=al(1,min(3,cab));p=[p[0]+DIR[d][1]*n,p[1]+DIR[d][2]*n];t.push(`${n} ${DIR[d][0]}`);ant=d}
      if(t.length<N.tramos||usadas.has(nom(p)))continue;usadas.add(nom(p));plan.push({k,p,t:`Desde la bandera: ${t.slice(0,-1).join(', ')} y ${t.at(-1)}.`});desde=p;break}}
  const pasos=N.pista==='pasos',lin=Array.from({length:g+1},(_,j)=>`M${mx+j*cw} ${my}V${my+g*ch}M${mx} ${my+j*ch}H${mx+g*cw}`).join('');
  const{$,di,borra,donde,ar}=cajonA(e,c,plan.map(o=>G(`translate(${cen(o.p)}) scale(.86)`,TESOROS[o.k][2])).join(''),`${L(lin,'#a5763f',2,.75)}${Array.from({length:g},(_,j)=>`<text x="${mx+(j+.5)*cw}" y="21" ${TX} font-size="21" fill="#5e3a22">${'ABCDEF'[j]}</text><text x="15" y="${my+(j+.5)*ch+8}" ${TX} font-size="21" fill="#5e3a22">${j+1}</text>`).join('')}<g id="ba"></g><g id="cu"></g>`,'<div class="busca" id="bu"></div>',N.s);
  const ver=()=>{$('bu').innerHTML=plan.map((o,j)=>`<span class="${j<i?'ya':j===i?'aqui':''}">${j<i?ico(TESOROS[o.k][2]):`<b class="int">${j+1}</b>`}</span>`).join('')+(i<plan.length?`<p>${plan[i].t}</p>`:'');$('ba').innerHTML=pasos?G(`translate(${cen(ban)}) scale(.8)`,bandera):''};ver();
  di(pag(ro,nv,pasos?'Cuenta los pasos desde la bandera y cava.':'Primero la letra, después el número. ¡A cavar!'));
  if(N.s)conReloj($,N.s,()=>{if(!hecho){mal=true;Son.toca('timbre');di(TARDE)}});
  const cavadas=new Set();let cur=[...ban];
  const cava=p=>{const n=nom(p);if(hecho||quieto||cavadas.has(n)||pasos&&n===nom(ban))return;const[x,y]=cen(p),o=plan[i],ok=n===nom(o.p),luego=plan.slice(i+1).some(q=>nom(q.p)===n);
    if(luego){mal=true;no(ar);return di(`Has tocado ${n}. ${pasos?'Cuenta otra vez desde la bandera.':'Mira bien la letra y el número.'}`)}
    cavadas.add(n);quieto=true;Son.toca('croc');for(let j=0;j<6;j++)espera(()=>borra(x+al(-6,6),y+al(-5,5),x+al(-6,6),y+al(-5,5),min(cw,ch)*(.2+j*.055)),j*55);fugaz($,G(`translate(${x+6} ${y-6})`,`<g class="tiembla">${pala}</g>`),420);
    espera(()=>{quieto=false;if(!ok){mal=true;Son.toca('no');return di(`Aquí no hay nada: has cavado en ${n}. ${pasos?'Cuenta otra vez desde la bandera.':''}`)}
      i++;Son.nota(i);Son.toca('coge');fugaz($,G(`translate(${x} ${y})`,`<g class="sube">${T(0,-10,2,'#fff',1)}</g>`));if(pasos)ban=o.p;ver();
      if(i<plan.length)return di(pasos?'¡Tesoro! La bandera se mueve hasta aquí.':'¡Tesoro! A por el siguiente.');hecho=true;if(N.s)para($);acaba(!mal,di,'¡Has seguido el mapa entero!')},420)};
  const casilla=([x,y])=>{const a=Math.floor((x-mx)/cw),b=Math.floor((y-my)/ch);return a>=0&&b>=0&&a<g&&b<g?[a,b]:null};
  ar.onclick=ev=>{const p=casilla(donde(ev));if(p&&ev.detail)cava(p)};
  ar.onkeydown=ev=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ev.key];if(!d&&ev.key!==' '&&ev.key!=='Enter')return;ev.preventDefault();if(!d)return cava(cur);cur=[max(0,min(g-1,cur[0]+d[0])),max(0,min(g-1,cur[1]+d[1]))];$('cu').innerHTML=R(mx+cur[0]*cw+3,my+cur[1]*ch+3,cw-6,ch-6,8,'none',4,'#e5396f')}}
/* ---------- 2. impulso en los columpios ---------- */
// w: margen para acertar el momento (en radianes del vaivén); paso: grados que sube cada impulso; dos: vale en los dos lados.
// En Reto hay que llegar justo hasta la estrella: tol son los grados de margen
const NIV_COL=[
[{n:3,w:.85,paso:6,luz:1,perdona:3},{n:4,w:.75,paso:5.5,luz:1,perdona:3},{n:5,w:.65,paso:5,luz:1,perdona:2}],
[{n:5,w:.62,paso:4,dos:1,luz:1,perdona:2},{n:6,w:.55,paso:3.6,dos:1,perdona:2},{n:7,w:.48,paso:3.4,dos:1,perdona:1}],
[{n:3,w:.55,paso:5,dos:1,tol:5,s:60,perdona:3},{n:4,w:.5,paso:5,dos:1,tol:4.5,s:70,perdona:2},{n:5,w:.45,paso:5,dos:1,tol:4,s:75,perdona:2}],
];
const PIV=[220,46],LAR=250;
function columpio(e,c,fin,reto){const quien=uno(NINOS);
  tanda((ro,nv,acaba)=>{const N=NIV_COL[e-1][nv-1],justo=e===3;let A=justo?16:13,fase=PI,hecho=false,fallos=0,tarde=false,usado=-9,van=0,freno=-9,ult=PI+4;
    // Las estrellas, cada vez más altas y a un lado y al otro. En Reto suben y bajan
    let ang;if(justo){ang=[];let a=al(24,30);for(let i=0;i<N.n;i++){ang.push(a);let b;do b=al(18,43);while(abs(b-a)<8);a=b}}else ang=Array.from({length:N.n},(_,i)=>20+i*(23/(N.n-1)));
    const est=ang.map((a,i)=>({a,l:i%2?1:-1})),pos=(a,l,r)=>[PIV[0]+l*sin(a*PI/180)*r,PIV[1]+cos(a*PI/180)*r],RE=justo?LAR+22:150;
    const{$,di}=marco(c,`${N.s?reloj(N.s):''}<svg class="escena" id="es" viewBox="0 0 440 420" role="button" tabindex="0" aria-label="Columpio: toca para dar impulso"><image href="parque-columpio.jpg" width="440" height="420"/><rect width="440" height="420" fill="#fff8ef" opacity=".3"/>
<ellipse cx="220" cy="392" rx="150" ry="20" fill="#e8c98c"/>${tubo('M36 46L10 404','#5fb3a8',13)+tubo('M404 46L430 404','#f08a96',13)+tubo('M28 46H412','#f7cf6a',14)}
${justo?L(`M${pos(48,-1,RE)}A${RE} ${RE} 0 0 0 ${pos(48,1,RE)}`,'#fff',5,.75).replace('/>',' stroke-dasharray="3 12"/>'):''}<g id="st"></g><g id="co"><g id="luz" opacity="0">${C(220,LAR+20,88,'#8be08b',0)}</g>${L(`M184 46V${LAR+42}M256 46V${LAR+42}`,'#5a5464',5)}${R(168,LAR+38,104,14,6,'#ffd23f',4)}<g id="pe">${atleta(quien,{sentado:true})}</g></g><g id="fx"></g></svg>`,
     `<p class="marca" id="ma"></p><div class="pesB"><button class="darv" id="go">¡Impulso!</button>${justo?'<button class="darv fren" id="fr">Frenar</button>':''}</div>`);
    const pe=$('pe'),K=.2;pe.setAttribute('transform',`translate(220 ${LAR+44}) scale(${K}) translate(-448 -905)`);{const h=y=>905-(LAR+44-y)/K;manos(pe,[448-36/K,h(LAR-38)],[448+36/K,h(LAR-38)])}
    di(pag(ro,nv,e===1?'Toca cuando el columpio brille, arriba a la izquierda.':justo?'Llega justo hasta la estrella, sin pasarte.':'Toca cuando esté arriba del todo, a los dos lados.'));
    const ver=()=>{$('st').innerHTML=est.map((s,i)=>s.ya||justo&&i!==van?'':G(`translate(${pos(s.a,s.l,RE)})`,(justo?C(0,0,25,'#8be08b',0).replace('/>',' opacity=".7"/>'):'')+`<g class="flota">${T(0,0,1.9,'#f7d25c',1.2)}</g>`)).join('');$('ma').innerHTML=`Estrellas: <b>${van}</b> de ${N.n} <small>${tarde?'':puede(N.perdona,fallos)}</small>`};ver();
    if(N.s)conReloj($,N.s,()=>{if(!hecho){tarde=true;Son.toca('timbre');di(TARDE);ver()}});
    // cerca: cuánto falta (o sobra) para el extremo que vale; vuelta: qué extremo es, para no contar dos impulsos seguidos
    const cerca=()=>{const f=fase/PI-.5,k=Math.round(f),izq=((k%2)+2)%2===1;return{d:abs(f-k)*PI,k,ok:N.dos||izq}};
    const da=()=>{if(hecho)return;const q=cerca();if(usado===q.k)return;usado=q.k;if(q.ok&&q.d<=N.w){A=min(justo?48:46,A+N.paso*(q.d<N.w*.45?1.25:1));Son.toca('viste');di(q.d<N.w*.45?uno(['¡Perfecto!','¡Justo a tiempo!']):uno(['¡Arriba!','¡Más alto!']))}
      else{fallos++;A=max(10,A-(justo?2:3));Son.toca('no');di(q.ok?'¡Uy! Espera a que esté arriba del todo.':'Ahora no: el impulso se da a la izquierda.');ver()}};
    const frena=()=>{const k=cerca().k;if(hecho||freno===k)return;freno=k;A=max(10,A-5);Son.toca('suelta');di('Más despacio…')};
    toque([$('es'),$('go')],da);if(justo)toque([$('fr')],frena);
    const coge=s=>{s.ya=1;van++;Son.nota(min(7,van));fugaz($,G(`translate(${pos(s.a,s.l,RE)})`,`<g class="sube">${T(0,-10,2,'#fff',1)}</g>`));ver();if(van<N.n)return di(justo?'¡Justo! Ahora, la siguiente.':'¡Estrella!');hecho=true;if(N.s)para($);acaba(fallos<=N.perdona&&!tarde,di,'¡Hasta el cielo!',quien)};
    bucle($('es'),dt=>{const an=fase;fase+=dt*2*PI/2.5;if(!hecho)A=max(justo?14:11,A-dt*(justo?.35:.6));const th=A*sin(fase);$('co').setAttribute('transform',`rotate(${(-th).toFixed(2)} ${PIV})`);
      const q=cerca(),dentro=!hecho&&q.ok&&q.d<=N.w&&usado!==q.k;$('luz').setAttribute('opacity',N.luz&&dentro?.6:0);$('go')?.classList.toggle('ya',!!N.luz&&dentro);if(hecho)return;
      if(justo){if(Math.floor(an/PI-.5)!==Math.floor(fase/PI-.5)){const s=est[van],l=sign(th),v=A-s.a;if(l===s.l){if(abs(v)<=N.tol)coge(s);else if(fase-ult>4){ult=fase;di(v>0?'Te has pasado de la estrella. ¡Frena un poco!':'Aún no llegas. ¡Impulso!')}}}}
      else for(const s of est)if(!s.ya&&th*s.l>=s.a-3){coge(s);break}});
  },fin,reto)}
/* ---------- 3. tiros a canasta ---------- */
// aro: medio ancho; ve: segundos de trayectoria que se dibujan; mueve: vaivén de la canasta; viento: fuerza máxima; suma y tiros: puntos justos en Reto
const NIV_CAN=[
[{n:2,aro:42,ve:2,perdona:3},{n:3,aro:39,ve:2,perdona:3,cambia:1},{n:3,aro:36,ve:1,perdona:2,cambia:1}],
[{n:3,aro:35,ve:.8,perdona:2,cambia:1},{n:3,aro:34,ve:.65,perdona:2,cambia:1,mueve:16},{n:4,aro:33,ve:.55,perdona:2,cambia:1,mueve:26}],
[{tiros:3,aro:33,ve:.6,perdona:2},{tiros:4,aro:33,ve:.5,perdona:2,viento:90},{tiros:5,aro:32,ve:.45,perdona:2,viento:130}],
];
const GRA=900,RB=17,FUE=7.4,TIRA=112,LINEA={1:196,2:140,3:88};
function canasta(e,c,fin,reto){const quien=uno(NINOS);
  tanda((ro,nv,acaba)=>{const N=NIV_CAN[e-1][nv-1],TIROS=N.tiros||N.n,suma=N.tiros?al(TIROS+2,TIROS*3-1):0;let hecho=false,fallos=0,van=0,pts=0,vale=2,sx=e===1?150:128,sy=292,hx=330,hy=168,bal=null,d=null,tira=null,vi=0,redK=0,t0=0;
    const{$,di}=marco(c,`<svg class="escena" id="es" viewBox="0 0 440 430" tabindex="0" role="application" aria-label="Arrastra el balón hacia atrás para apuntar. Con teclado: flechas e Intro"><svg width="440" height="430"><image href="parque-cancha.jpg" width="440" height="430"/><rect width="440" height="430" fill="#fff8ef" opacity=".28"/><g id="vi"></g><g id="ca0"></g><g id="pe">${atleta(quien)}</g><g id="tr"></g><g id="bo">${balonC(RB)}</g><g id="ca1" pointer-events="none"></g><g id="fx"></g></svg></svg>`,
      `<p class="marca" id="ma"></p>${suma?`<div class="lineas" id="li">${[1,2,3].map(v=>`<button data-v="${v}"><b>${v}</b> ${v>1?'puntos':'punto'}</button>`).join('')}</div>`:''}`,'dep');
    const es=$('es'),pe=$('pe'),K=.165,en=()=>[sx,sy];
    const ver=()=>{$('ma').innerHTML=suma?`Llevas <b>${pts}</b> de ${suma} puntos · ${TIROS-van>1?`quedan ${TIROS-van} canastas`:'última canasta'} <small>${puede(N.perdona,fallos)}</small>`:`Canastas: <b>${van}</b> de ${N.n} <small>${puede(N.perdona,fallos)}</small>`;if(suma)for(const b of $('li').children)b.classList.toggle('ya',+b.dataset.v===vale)};
    const aroEn=()=>{const y=hy+(N.mueve?N.mueve*sin(t0*1.3):0);return[hx,y]};
    const coloca=()=>{if(N.cambia){hx=al(300,346);hy=al(150,200);if(e===2)sx=al(104,156)}if(suma)sx=LINEA[vale];if(N.viento){vi=uno([-1,1])*al(4,10)/10*N.viento;const f=abs(vi)>N.viento*.75?3:abs(vi)>N.viento*.55?2:1;
        $('vi').innerHTML=G('translate(116 34)',R(-104,-22,208,44,18,'#fff',3.5,'#43203a')+`<text x="-34" y="8" ${TX} font-size="21" fill="#43203a">Viento</text>`+L(Array.from({length:f},(_,i)=>`M${20+i*24-sign(vi)*7}-9L${20+i*24+sign(vi)*5} 0L${20+i*24-sign(vi)*7} 9`).join(''),'#3f8fe0',6))}
      pe.setAttribute('transform',`translate(${sx-42} 408) scale(${K}) translate(-448 -1062)`);mano();ver()};
    const mano=(x=sx,y=sy)=>{const f=(a,b)=>[448+(a-(sx-42))/K,1062-(408-b)/K];manos(pe,f(sx-68,y+34),f(x-RB+2,y+8))};
    const vel=()=>{const m=hypot(...d)||1,k=min(1,TIRA/m);return[-d[0]*k*FUE,-d[1]*k*FUE]};
    // Los puntos blancos enseñan por dónde irá el balón, sin contar el viento
    const guia=()=>{if(!d||hypot(...d)<14){$('tr').innerHTML='';return}const[vx,vy]=vel(),l=[];for(let t=.06;t<N.ve;t+=.06){const x=sx+vx*t,y=sy+vy*t+GRA*t*t/2;if(x<0||x>440||y>420)break;l.push(C(x,y,max(2.4,6-t*3.4),'#fff',2,'#43203a'))}const m=hypot(...d),k=min(1,TIRA/m);$('tr').innerHTML=l.join('')+L(`M${sx} ${sy}L${sx+d[0]*k*.5} ${sy+d[1]*k*.5}`,'#e5396f',5,.8)};
    const lanza=()=>{const f=d&&hypot(...d);$('tr').innerHTML='';if(!d||f<22){d=null;$('bo').removeAttribute('data-x');return di('Arrastra el balón hacia atrás y suéltalo.')}const[vx,vy]=vel();bal={x:sx,y:sy,vx,vy,g:0,t:0};d=null;Son.toca('coge')};
    const falla=()=>{fallos++;Son.toca('no');ayuda().dice('casi','libre');di(uno(['¡Casi! Prueba otra vez.','¡Uy, por poco!','¡Otra vez, que entra!']));ver()};
    // Con lo que queda, ¿se puede llegar justo a la suma?
    const posible=(p,q)=>p>=q&&p<=q*3;
    const entra=()=>{redK=1;Son.toca('viste');Son.nota(min(7,van+1));fugaz($,letrero(hx-6,aroEn()[1]-40,suma?`+${vale}`:'¡Dentro!'));
      if(suma&&!posible(suma-pts-vale,TIROS-van-1)){fallos++;Son.toca('no');di(`¡Qué canasta! Pero con ${vale} ya no sumas ${suma} justos. No cuenta.`);return ver()}
      van++;pts+=vale;ver();if(van<TIROS)return di(uno(['¡Canasta!','¡Limpia!','¡Qué puntería!']));hecho=true;acaba(fallos<=N.perdona,di,suma?`¡${suma} puntos justos!`:'¡Todas dentro!',quien)};
    di(pag(ro,nv,suma?`Suma ${suma} puntos justos en ${TIROS} canastas.`:'Arrastra el balón hacia atrás, apunta y suelta.'));coloca();
    es.onpointerdown=ev=>{if(hecho||bal||tira)return;ev.preventDefault();es.focus({preventScroll:true});try{es.setPointerCapture(ev.pointerId)}catch{}tira={id:ev.pointerId,p:punto(es,ev)};d=[0,0]};
    es.onpointermove=ev=>{if(!tira||ev.pointerId!==tira.id)return;const p=punto(es,ev);d=[p[0]-tira.p[0],p[1]-tira.p[1]];guia()};
    es.onpointerup=ev=>{if(tira&&ev.pointerId===tira.id){tira=null;lanza()}};es.onpointercancel=()=>{tira=null;d=null;$('tr').innerHTML=''};
    es.onkeydown=ev=>{const q={ArrowLeft:[-4,0],ArrowRight:[4,0],ArrowUp:[0,-4],ArrowDown:[0,4]}[ev.key];if(hecho||bal||!q&&ev.key!==' '&&ev.key!=='Enter')return;ev.preventDefault();if(!q)return lanza();d=d||[-34,84];d=[d[0]+q[0],d[1]+q[1]];guia()};
    if(suma)$('li').onclick=ev=>{const b=ev.target.closest('[data-v]');if(!b||bal||hecho)return;vale=+b.dataset.v;Son.toca('tic');d=null;$('tr').innerHTML='';coloca()};
    bucle(es,dt=>{if(!bal||!N.mueve)t0+=dt;const[ax,ay]=aroEn(),w=N.aro;redK=max(0,redK-dt*2);
      $('ca0').innerHTML=G(`translate(${ax} ${ay})`,tablero(w)+aroT(w));$('ca1').innerHTML=G(`translate(${ax} ${ay})`,red(w,redK?sin(redK*18)*9*redK:0)+aroD(w));
      if(!bal){const k=d?min(1,TIRA/(hypot(...d)||1))*.4:0,x=sx+(d?d[0]*k:0),y=sy+(d?d[1]*k:2*sin(t0*3));$('bo').setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);mano(x,y);return}
      // Vuelo en pasos cortos, para que el balón no atraviese el aro
      for(let i=0;i<4&&bal;i++){const h=dt/4,b=bal,y0=b.y;b.t+=h;b.vy+=GRA*h;b.vx+=vi*h;b.x+=b.vx*h;b.y+=b.vy*h;b.g+=b.vx*h*2.4;
        const golpea=(px,py,r)=>{const m=hypot(b.x-px,b.y-py),s=RB*.86+r;if(m>=s||!m)return;const nx=(b.x-px)/m,ny=(b.y-py)/m,v=b.vx*nx+b.vy*ny;b.x=px+nx*s;b.y=py+ny*s;if(v<0){b.vx-=1.55*v*nx;b.vy-=1.55*v*ny;if(v<-60)Son.toca('tic')}};
        if(!b.ok){golpea(ax-w,ay,3);golpea(ax+w,ay,3);const tx=ax+w+10;if(b.x+RB>tx&&b.x<tx+14&&b.y>ay-104&&b.y<ay+10&&b.vx>0){b.x=tx-RB;b.vx*=-.5;Son.toca('suelta')}
          if(y0<ay&&b.y>=ay&&b.vy>0&&abs(b.x-ax)<w-4){b.ok=1;b.vx*=.12;b.vy*=.45;entra()}}
        if(b.y>404-RB&&b.vy>0){b.y=404-RB;b.vy*=-.55;b.vx*=.7;b.bote=(b.bote||0)+1;Son.toca('suelta')}
        if(b.bote>1||b.x<-40||b.x>480||b.t>4){const ok=b.ok;bal=null;$('bo').setAttribute('transform',`translate(${sx} ${sy})`);if(!ok)falla();if(!hecho&&(ok||N.viento))coloca()}}
      if(bal)$('bo').setAttribute('transform',`translate(${bal.x.toFixed(1)} ${bal.y.toFixed(1)}) rotate(${bal.g.toFixed(0)})`)});
  },fin,reto)}
/* ---------- 4. penaltis ---------- */
// por: qué diana vale (libre, color o la de la cuenta); amp y vel: hasta dónde y cómo de rápido se mueve el portero; fuerza: tamaño de la zona verde
const NIV_PEN=[
[{n:3,d:3,por:'libre',amp:80,vel:.9,perdona:2},{n:3,d:4,por:'color',amp:95,vel:1.05,perdona:2},{n:4,d:5,por:'color',amp:110,vel:1.3,perdona:2}],
[{n:3,d:4,por:'suma',amp:105,vel:1.3,perdona:1},{n:3,d:4,por:'tabla',amp:115,vel:1.5,perdona:1},{n:4,d:5,por:'tabla2',amp:125,vel:1.75,perdona:1}],
[{n:3,d:4,por:'tabla2',amp:115,vel:1.6,fuerza:.34,perdona:1},{n:3,d:5,por:'divide',amp:125,vel:1.8,fuerza:.28,perdona:1},{n:4,d:5,por:'doble',amp:130,vel:2,fuerza:.24,perdona:1}],
];
const SITIO=[[84,142],[356,142],[220,128],[84,236],[356,236]];
const cuenta={suma(){return uno([0,1])?(()=>{const a=al(4,12),b=al(3,8);return[`${a} + ${b}`,a+b]})():(()=>{const a=al(10,20),b=al(2,9);return[`${a} − ${b}`,a-b]})()},
tabla(){const a=uno([2,3,4,5,10]),b=al(2,9);return[`${a} × ${b}`,a*b]},tabla2(){const a=al(3,9),b=al(3,9);return[`${a} × ${b}`,a*b]},
divide(){const a=al(3,9),b=al(3,9);return[`${a*b} ÷ ${a}`,b]},doble(){const a=al(3,8),b=al(3,8),k=al(2,9);return uno([0,1])?[`${a} × ${b} + ${k}`,a*b+k]:[`${a} × ${b} − ${k}`,a*b-k]}};
function penaltis(e,c,fin,reto){const portero=uno([1,3,2]),COLES=Object.keys(COLD);
  tanda((ro,nv,acaba)=>{const N=NIV_PEN[e-1][nv-1];let hecho=false,fallos=0,van=0,ds=[],pide=null,fase=Math.random()*6,kx=220,vuela=null,elegida=null,fz=0,salta_=0,antes='';
    const{$,di}=marco(c,`<svg class="escena" id="es" viewBox="0 0 440 430" role="group" aria-label="Portería"><image href="parque-campo.jpg" width="440" height="430"/><rect width="440" height="430" fill="#fff8ef" opacity=".2"/>${F('M34 92H406V288H34Z','#fff',.35)+L(Array.from({length:16},(_,i)=>`M${40+i*24} 92V288`).join('')+Array.from({length:8},(_,i)=>`M36 ${100+i*25}H404`).join(''),'#fff',2,.85)+L('M0 290H440','#fff',5)+tubo('M34 290V90H406V290','#fff',11)}<g id="ds"></g><g id="po" pointer-events="none"><ellipse cx="0" cy="0" rx="42" ry="8" fill="#2b222c" opacity=".25"/><g id="pe">${atleta(portero)}</g></g><ellipse cx="220" cy="398" rx="26" ry="7" fill="#2b222c" opacity=".25"/><g id="bo"></g>${N.fuerza?`<g id="fu" visibility="hidden">${R(96,318,248,30,14,'#fff',4,'#43203a')+R(220-N.fuerza*120,322,N.fuerza*240,22,8,'#4fae62',0)}<g id="fm">${P('M-9-24H9L0-6Z','#e5396f',3)+L('M0-6V30','#e5396f',5)}</g></g>`:''}<g id="fx"></g></svg>`,
      `<div class="orden2" id="or"></div><p class="marca" id="ma"></p>${N.fuerza?'<div class="pesB"><button class="darv" id="go" disabled>¡Chuta!</button></div>':''}`,'dep');
    const K=.17,pe=$('pe'),ver=()=>$('ma').innerHTML=`Goles: <b>${van}</b> de ${N.n} <small>${puede(N.perdona,fallos)}</small>`;ver();pe.setAttribute('transform',`scale(${K}) translate(-448 -1062)`);
    di(pag(ro,nv,N.por==='libre'?'Toca una diana cuando no esté el portero.':N.por==='color'?'Dale a la diana del color que toca. ¡Ojo al portero!':N.fuerza?'Elige la diana del resultado y chuta en lo verde.':'Dale a la diana del resultado. ¡Ojo al portero!'));
    const saque=()=>{const st=az(SITIO.slice(0,max(3,N.d))).slice(0,N.d),cs=az(COLES);let vs=[];elegida=null;
      if(N.por==='color'){let k;do k=uno(cs.slice(0,N.d));while(k===antes);antes=k;pide=k;$('or').innerHTML=`<svg viewBox="-38 -38 76 76" aria-hidden="true">${diana(COLD[k])}</svg><b>Diana ${{rojo:'roja',amarillo:'amarilla',morado:'morada'}[k]||k}</b>`}
      else if(N.por==='libre'){pide=null;$('or').innerHTML='<b>¡Cualquier diana vale!</b>'}
      else{let q;do q=cuenta[N.por]();while(q[0]===antes);antes=q[0];pide=q[1];const s=new Set([pide]);while(s.size<N.d){const v=pide+uno(pide>20?[-10,-2,-1,1,2,10,-3,3]:[-3,-2,-1,1,2,3]);if(v>0)s.add(v)}vs=az([...s]);$('or').innerHTML=`<b>${q[0]} = ?</b>`}
      ds=st.map((p,i)=>({p,c:cs[i],v:vs[i]??''}));$('ds').innerHTML=ds.map((o,i)=>`<g data-i="${i}" class="rothub dia" role="button" tabindex="0" aria-label="Diana ${o.v===''?o.c:o.v}" transform="translate(${o.p})"><g>${diana(COLD[o.c],o.v)}</g><circle r="44" fill="#0000"/></g>`).join('');
      $('bo').innerHTML=balonF(21);$('bo').setAttribute('transform','translate(220 384)');vuela=null;$('fu')?.setAttribute('visibility','hidden');if($('go')){$('go').disabled=true;$('go').classList.remove('ya')}};
    const falla=t=>{fallos++;Son.toca('no');if(fallos%2)ayuda().dice('penalty','libre');di(t);ver()};
    const chuta=(o,modo='')=>{const p=modo==='alto'?[o.p[0],34]:o.p;vuela={o,p,modo,t:0};Son.toca('suelta')};
    const llega=()=>{const{o,p,modo}=vuela,para_=modo==='flojo'||!modo&&abs(kx-p[0])<47;vuela.fin=1;
      if(modo==='alto')falla('¡Muy fuerte! Por encima del larguero.');else if(para_){salta_=1;fugaz($,letrero(kx,96,'¡Parada!','#2a8583'));falla(modo==='flojo'?'Muy flojo: lo para el portero.':'¡Parada! Espera a que se aparte.')}
      else if(pide!==null&&(N.por==='color'?o.c!==pide:o.v!==pide)){fugaz($,letrero(p[0],p[1]-34,'¡Uy!'));falla(N.por==='color'?'Ha entrado, pero esa diana no era.':`Ha entrado, pero el resultado no es ${o.v}.`)}
      else{van++;Son.toca('magia');Son.nota(min(7,van+1));fugaz($,letrero(220,78,'¡GOL!','#e5396f',44),1300);ayuda().dice('goal','libre');ver();if(van>=N.n){hecho=true;return acaba(fallos<=N.perdona,di,'¡Goleada!')}di(uno(['¡Golazo!','¡Por toda la escuadra!','¡Qué puntería!']))}
      espera(()=>{if(!hecho)saque()},1000)};
    const elige=g=>{const o=ds[g.dataset.i];if(hecho||vuela||!o)return;if(!N.fuerza)return chuta(o);elegida=o;fz=0;for(const x of $('ds').children)x.classList.toggle('eleg',x===g);$('fu').setAttribute('visibility','visible');$('go').disabled=false;$('go').classList.add('ya');Son.toca('tic');di('Ahora, la fuerza: chuta en lo verde.')};
    $('ds').addEventListener('click',ev=>{const g=ev.target.closest('[data-i]');if(g)elige(g)});$('ds').onkeydown=ev=>{const g=ev.target.closest('[data-i]');if(g&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();elige(g)}};
    if(N.fuerza)toque([$('go')],()=>{if(!elegida||vuela||hecho)return;const v=sin(fz);$('go').classList.remove('ya');$('go').disabled=true;chuta(elegida,abs(v)<=N.fuerza+.03?'':v>0?'alto':'flojo')});
    saque();
    bucle($('es'),(dt,T_)=>{fase+=dt*N.vel*(vuela&&!vuela.fin?.55:1);kx=220+N.amp*sin(fase);if(salta_>0)salta_=max(0,salta_-dt*1.4);const s=sin(salta_*PI)*22;$('po').setAttribute('transform',`translate(${kx.toFixed(1)} 292)`);pe.setAttribute('transform',`translate(0 ${-s.toFixed(1)}) rotate(${(5*cos(fase)).toFixed(1)}) scale(${K}) translate(-448 -1062)`);
      const m=14*sin(T_*6);manos(pe,[170,560+m],[726,560-m]);
      if(N.fuerza&&elegida&&!vuela){fz+=dt*(2.2+nv*.3);$('fm').setAttribute('transform',`translate(${(220+120*sin(fz)).toFixed(1)} 318)`)}
      if(vuela&&!vuela.fin){vuela.t+=dt/.5;const u=min(1,vuela.t),[x,y]=vuela.p;$('bo').setAttribute('transform',`translate(${(220+(x-220)*u).toFixed(1)} ${(384+(y-384)*u-34*sin(u*PI)).toFixed(1)}) scale(${(1-.38*u).toFixed(2)}) rotate(${(u*540).toFixed(0)})`);if(u===1)llega()}});
  },fin,reto)}
/* ---------- 5. pista de monopatín ---------- */
// v: velocidad; cada: segundos entre señales; que: qué señales salen (e estrella, c cono, g giro); memo: hay que recordar los trucos
const NIV_SKA=[
[{n:5,v:140,cada:2.5,que:'e',luz:1,perdona:2},{n:6,v:150,cada:2.3,que:'eec',luz:1,perdona:2},{n:7,v:160,cada:2.1,que:'ec',luz:1,perdona:2}],
[{n:7,v:175,cada:2.1,que:'eecg',luz:1,perdona:2},{n:8,v:190,cada:1.9,que:'ecg',perdona:2},{n:9,v:205,cada:1.75,que:'ecgg',perdona:1}],
[{n:10,v:215,cada:1.65,que:'ecg',perdona:1},{n:12,v:235,cada:1.5,que:'ecgg',perdona:1},{n:7,v:220,cada:1.75,que:'eg',memo:1,perdona:1}],
];
const BONO=3,PIDE_EQ=[['casco','rodilleras'],['casco','rodilleras','coderas'],['casco','rodilleras','coderas','munequeras']];
// Lo que se ve puesto. Coderas y muñequeras van con los brazos: se pintan en los puntos por donde pasan
const brazo=(q,[hx,hy],[x,y])=>(q.includes('coderas')?G(`translate(${hx+(x-hx)*.52} ${hy+(y-hy)*.52})`,R(-27,-27,54,54,20,'#8f7be0',5)+R(-15,-15,30,30,12,cla('#8f7be0',.55),4)):'')+(q.includes('munequeras')?G(`translate(${hx+(x-hx)*.84} ${hy+(y-hy)*.84})`,R(-23,-19,46,38,12,'#f7c531',5)):'');
const puesto=(q,I,D)=>(q.includes('rodilleras')?EQUIPO.rodilleras[2]:'')+(q.includes('casco')?EQUIPO.casco[2]:'')+brazo(q,[372,662],I)+brazo(q,[524,662],D);
// Primero, las protecciones: del estante al personaje. Sin fallos, BONO monedas
function equipa(e,c,quien,sigue){const pide=PIDE_EQ[e-1],l=az([...pide,...az(Object.keys(NOVALE)).slice(0,e===1?2:e===2?3:4)]),I=[180,820],D=[716,820],lleva=[];let mal=false;const de=k=>EQUIPO[k]||NOVALE[k];
  const{$,di}=marco(c,`<svg class="escena vist" id="es" data-z="1" viewBox="0 0 440 400" aria-label="Quien va a patinar"><svg width="440" height="400"><image href="parque-pista.jpg" x="-1330" y="-70" width="2279" height="400"/><rect y="329" width="440" height="80" fill="#dfe6e8"/><rect width="440" height="400" fill="#fff8ef" opacity=".25"/><g transform="translate(220 384)">${G('translate(0 -6)',tabla('#f58ab0'))}</g><g transform="translate(220 374) scale(.32) translate(-448 -1062)"><g id="pe">${atleta(quien)}</g><g id="eq"></g></g><g id="fx"></g></svg></svg>`,
    `<div class="estante" style="--c:${Math.ceil(l.length/(l.length>4?2:1))}">${l.map(k=>`<button data-d="${k}" aria-label="${de(k)[0]}">${ico(de(k)[1],46)}${de(k)[0]}</button>`).join('')}</div>`,'ska');
  manos($('pe'),I,D);di(`<small>Seguridad primero</small> ${e===3?'Ponte todas las protecciones: son cuatro.':'Ponte las protecciones antes de patinar.'}`);let fuera=false;
  arrastra(c,b=>{if(fuera)return;const k=b.dataset.d;if(!EQUIPO[k]){mal=true;no(b);return di(`${NOVALE[k][0]}: ${NOVALE[k][2][0].toLowerCase()+NOVALE[k][2].slice(1)}`)}
    lleva.push(k);b.disabled=true;b.style.opacity=.3;$('eq').innerHTML=puesto(lleva,I,D);Son.toca('viste');Son.nota(lleva.length+1);if(lleva.length<pide.length)return di(`¡${de(k)[0]}! ${pide.length-lleva.length>1?`Faltan ${pide.length-lleva.length} cosas`:'Falta una cosa'}.`);
    fuera=true;Son.toca('magia');di(mal?'¡Ya llevas todo puesto! ¡A patinar!':`¡Seguridad perfecta! <b class="sube">+${BONO} monedas de bonus</b>`);espera(()=>sigue(!mal,lleva),1700)})}
const RUM=110,SUE=322,GR={e:salto,c:cono,g:giro},NOMT={e:'salto',g:'giro'};
function skate(e,c,fin,reto){const quien=uno(NINOS),COL=uno(['#f58ab0','#5fc3b5','#8f7be0']);
  equipa(e,c,quien,(bien,lleva)=>tanda(pista(e,c,quien,COL,lleva),(est,x=0)=>fin(est,x+(bien?BONO:0)),reto))}
const pista=(e,c,quien,COL,lleva)=>(ro,nv,acaba)=>{const N=NIV_SKA[e-1][nv-1],J=e===1?.95:e===2?.85:.78,ALT=e===1?112:104;let hecho=false,fallos=0,ok=0,s=0,truco=null,golpe=0,ini=!N.memo,fin_=false,espX=0;
  const sep=N.v*N.cada,M=[];for(let i=0;i<N.n;i++){let k=uno([...N.que]);if(N.que.includes('g')&&!N.memo&&i===1&&!M.some(m=>m.k==='g'))k='g';if(i>1&&M[i-1].k===k&&M[i-2].k===k)k=uno([...N.que].filter(x=>x!==k).concat(N.que==='e'?['e']:[]));M.push({k,x:560+i*sep+al(-14,14)})}
  const META=M.at(-1).x+sep*.9;
  // Rampas: una loma entre señal y señal, sin llegar a ellas
  const lomas=M.slice(1).map((m,i)=>({x:(m.x+M[i].x)/2,w:min(190,sep*.52),h:al(20,40)})).filter((_,i)=>i%2===0||e>1),alto=x=>{let y=0;for(const l of lomas){const u=(x-l.x)/(l.w/2);if(abs(u)<1)y+=l.h*(1+cos(u*PI))/2}return y};
  const loma=l=>{let d=`M${l.x-l.w/2} ${SUE+2}`;for(let i=0;i<=16;i++){const x=l.x-l.w/2+l.w*i/16;d+=`L${x.toFixed(1)} ${(SUE-alto(x)).toFixed(1)}`}return P(d+'Z','#e0ae74',4)+L(`M${l.x-l.w*.2} ${SUE-4}V${(SUE-alto(l.x-l.w*.2)+5).toFixed(0)}M${l.x} ${SUE-4}V${SUE-l.h+6}M${l.x+l.w*.2} ${SUE-4}V${(SUE-alto(l.x+l.w*.2)+5).toFixed(0)}`,'#b98149',3)};
  const yM=m=>m.k==='c'?SUE:SUE-ALT-32,dos_=N.que.includes('g');
  const{$,di}=marco(c,`<svg class="escena" id="es" viewBox="0 0 440 400" role="button" tabindex="0" aria-label="Pista: toca para saltar"><svg width="440" height="400"><g id="fo"><image href="parque-pista.jpg" x="0" y="-70" width="2279" height="400"/></g><rect width="440" height="400" fill="#fff8ef" opacity=".25"/><rect y="${SUE}" width="440" height="90" fill="#cfd8dc"/>${L(`M0 ${SUE}H440`,'#7d8a92',4)}<g id="mu">${L(Array.from({length:Math.ceil(META/90)+6},(_,i)=>`M${i*90} ${SUE+34}h44`).join(''),['#f58ab0','#5fc3b5','#f7c531'][ro%3],7)}${lomas.map(loma).join('')}${M.map((m,i)=>`<g id="m${i}" transform="translate(${m.x} ${yM(m)})">${N.memo?duda:GR[m.k]}</g>`).join('')}${L(`M${META} ${SUE}V${SUE-170}`,'#43203a',8)+L(`M${META} ${SUE}V${SUE-170}`,'#fff',4)+Array.from({length:12},(_,i)=>F(`M${META+(i%4)*18} ${SUE-170+(i/4|0)*18}h18v18h-18Z`,(i+(i/4|0))%2?'#fff':'#43203a')).join('')}</g><g id="ju"><g id="gi">${G('translate(0 -6)',tabla(COL))}<g transform="translate(0 -14) scale(.15) translate(-448 -1062)"><g id="pe">${atleta(quien)}</g>${puesto(lleva,[150,690],[746,690])}</g></g></g><g id="me"></g><g id="fx"></g></svg></svg>`,
    `<p class="marca" id="ma"></p><div class="pesB">${dos_?`<button class="darv" id="sa">${ico(salto,34)}Salto</button><button class="darv gir" id="gr">${ico(giro,34)}Giro</button>`:'<button class="darv" id="sa">¡Salta!</button>'}</div>`,'ska');
  manos($('pe'),[150,690],[746,690]);const ver=()=>$('ma').innerHTML=`Conseguido: <b>${ok}</b> de ${N.n} <small>${puede(N.perdona,fallos)}</small>`;ver();
  di(pag(ro,nv,N.memo?'Memoriza los trucos. ¡Luego no se ven!':dos_?'Salta los conos y las estrellas. Haz un giro en las flechas rosas.':N.que==='e'?'Toca para saltar y coger las estrellas.':'Coge las estrellas y salta los conos.'));
  // Reto, nivel 3: primero se enseña la lista de trucos
  if(N.memo){const W=54;$('me').innerHTML=R(220-N.n*W/2-10,88,N.n*W+20,84,20,'#fff',4,'#43203a')+M.map((m,i)=>G(`translate(${220+(i-(N.n-1)/2)*W} 126) scale(.8)`,GR[m.k])+`<text x="${220+(i-(N.n-1)/2)*W}" y="165" ${TX} font-size="15" fill="#43203a">${i+1}</text>`).join('');espera(()=>{$('me').innerHTML='';ini=true;di('¡Allá vamos! ¿Te acuerdas?')},6000)}
  const hace=k=>{if(!ini||truco||hecho||golpe>0||fin_)return;truco={k,t:0};Son.toca(k==='g'?'fiu':'coge')};
  toque([$('es'),$('sa')],()=>hace('e'));if(dos_)toque([$('gr')],()=>hace('g'));
  const bienM=(m,i)=>{m.ya=1;ok++;Son.nota(ok%8);$('m'+i).innerHTML=m.k==='c'?cono:'';if(m.k!=='c')fugaz($,letrero(RUM+26,SUE-ALT-54,m.k==='g'?'¡Giro!':'¡Bien!',m.k==='g'?'#c2255a':'#2a8583'));ver()};
  const malM=(m,i,t)=>{m.ya=1;fallos++;golpe=.7;Son.toca('no');ayuda().dice('near_fall','libre');if(m.k==='c')$('m'+i).innerHTML=G('rotate(78)',cono);else $('m'+i).setAttribute('opacity','.35');di(t);ver()};
  bucle($('es'),(dt,T_)=>{if(ini)s+=N.v*dt*(golpe>0?.72:1)*(fin_?max(0,1-(espX+=dt)):1);if(golpe>0)golpe-=dt;let off=0,rot=0;const X=s+RUM;
    if(truco){truco.t+=dt/J;const u=min(1,truco.t);off=4*ALT*(truco.k==='g'?.86:1)*u*(1-u);if(truco.k==='g')rot=-360*(u*u*(3-2*u));if(u===1){truco=null;off=0;rot=0;Son.toca('suelta')}}
    $('mu').setAttribute('transform',`translate(${(-s).toFixed(1)} 0)`);$('fo').setAttribute('transform',`translate(${(-min(1820,s*.22+ro*200)).toFixed(1)} 0)`);
    const h=alto(X),inc=atan2(alto(X-14)-alto(X+14),28)*180/PI,y=SUE-14-max(h,off+h*.6);$('ju').setAttribute('transform',`translate(${RUM} ${y.toFixed(1)}) rotate(${(truco?-7*cos(truco.t*PI):inc+(golpe>0?sin(T_*34)*9:0)).toFixed(1)})`);$('gi').setAttribute('transform',`rotate(${rot.toFixed(1)} 0 -72)`);
    if(hecho||!ini)return;
    const prox=M.find(m=>!m.ya),fal=prox?(prox.x-X)/N.v:9;$('sa').classList.toggle('ya',!!N.luz&&!truco&&prox&&prox.k!=='g'&&fal<J*.62&&fal>J*.22);$('gr')?.classList.toggle('ya',!!N.luz&&!truco&&prox?.k==='g'&&fal<J*.62&&fal>J*.22);
    M.forEach((m,i)=>{if(m.ya)return;const d=m.x-X;
      if(m.k==='c'){if(abs(d)<20&&off<30)malM(m,i,'¡Uy, el cono! Salta un poquito antes.');else if(d<-22)bienM(m,i)}
      else if(abs(d)<34&&truco&&off>ALT*.42&&truco.k===m.k)bienM(m,i);
      else if(d<-36){const t=truco?.k;malM(m,i,N.memo?`Ahí tocaba ${NOMT[m.k]}.`:t&&t!==m.k?`Ahí tocaba ${NOMT[m.k]}.`:m.k==='g'?'¡Se ha escapado! Pulsa Giro un poco antes.':'¡Se ha escapado! Salta un poco antes.')}});
    if(X>META&&!fin_){fin_=true;hecho=true;acaba(fallos<=N.perdona,di,fallos?'¡Has llegado a la meta!':'¡Circuito perfecto!',quien)}});
};
return{arena,columpio,canasta,penaltis,skate,BONO,PIDE_EQ,NIVELES:{par_are:NIV_ARE,par_col:NIV_COL,par_can:NIV_CAN,par_pen:NIV_PEN,par_ska:NIV_SKA}};
})();
