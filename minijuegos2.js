// Juegos con muchos niveles y tres vidas: tornillos, vuelo y cartas relámpago.
// Cuando se acaban las vidas de un juego, vuelven las tres a los veinte minutos.
(()=>{
const{marco,menu,espera,hoy,pon,uno,az,MO,TOPE,falta,vivo,ayuda}=Mini.ut,REC=20*6e4,$=i=>document.getElementById(i);
const vidas=g=>{const m=hoy(),v=(m.vd??={})[g.id]??={v:3};if(v.v<=0&&Date.now()-v.t>=REC)v.v=3;return v},nivel=g=>(hoy().nv??={})[g.id]||1;
const cor=(n,k=28)=>`<span class="cors">${[1,2,3].map(i=>`<svg viewBox="-18 -16 36 34" width="${k}" height="${k}" aria-hidden="true">${P(corazon(0,2,1),i<=n?'#e5396f':'#e6d8cf',2.5)}</svg>`).join('')}</span>`;
const quedan=v=>{const s=Math.max(0,Math.ceil((v.t+REC-Date.now())/1000));return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
/* ---------- mapa de niveles ---------- */
function mapa(g){const v=vidas(g),n=nivel(g);marco(g.n,`<div class="mcar mapa">${pon('',g.ico,g.vb)}<p>${g.t}</p><p class="vid">${v.v>0?cor(v.v):`${cor(0)}<br>Vidas nuevas en <b id="cta">${quedan(v)}</b>`}</p><div class="nivs">${Array.from({length:g.N},(_,i)=>`<button data-n="${i+1}" ${i+1>n||v.v<=0?'disabled':''} class="${i+1===n?'ya':i+1<n?'ok':''}">${i+1}</button>`).join('')}</div></div>`,1);
  if(v.v<=0){const t=()=>{const e=$('cta');if(!e)return;if(vidas(g).v>0)return mapa(g);e.textContent=quedan(v);espera(t,1000)};t()}
  $('mc').onclick=e=>{const b=e.target.closest('[data-n]');if(b&&!b.disabled){Son.toca('pop');juega(g,+b.dataset.n)}}}
function juega(g,n){marco(`${g.k||g.n} · ${n}`,'',1);$('matras').textContent='Niveles';$('matras').onclick=()=>{Son.toca('tic');mapa(g)};$('mc').onclick=null;g.f(n,$('mc'),ok=>fin(g,n,ok))}
function fin(g,n,ok){const m=hoy(),v=vidas(g),nuevo=ok&&nivel(g)===n;let gana=0;
  if(ok){gana=Math.min(nuevo?3+Math.floor(n/3):1,TOPE-m.n);m.n+=gana;if(gana)Juego.suma(gana);if(nuevo&&n<g.N)m.nv[g.id]=n+1}else{v.v--;if(v.v<=0)v.t=Date.now()}
  ayuda().guarda();if(ok)Juego.ev('mini',g.id);if(ok&&nuevo)Juego.ev('nivel',g.id+n);
  marco(g.n,`<div class="mcar"><div class="mgr pop">${ok?pon('',T(0,0,3.6,'#f7c531',1.2),'-60 -60 120 120'):cor(v.v,54)}</div><h2>${ok?(n===g.N&&nuevo?'¡Te lo has pasado entero!':'¡Nivel superado!'):v.v>0?'¡Uy, casi!':'¡Sin vidas!'}</h2><p>${ok?(gana?`Has ganado <b>${gana}</b> ${MO}`:`Ya tienes las ${TOPE} monedas de hoy. Habrá más en ${falta()}.`):v.v>0?`Te ${v.v===1?'queda 1 vida':`quedan ${v.v} vidas`}.`:'Dentro de 20 minutos tendrás tres vidas nuevas. Mientras, puedes jugar a otro.'}</p><div class="bts"><button data-x="mapa">${ok||v.v>0?'Niveles':'Volver'}</button>${ok&&n<g.N?'<button class="g" data-x="mas">Siguiente</button>':v.v>0?'<button class="g" data-x="rep">Otra vez</button>':'<button class="g" data-x="otros">Otro juego</button>'}</div></div>`,1);
  if(ok){Son.toca('reto');ayuda().dice(uno(['yuju','logro']))}else{Son.toca('no');ayuda().dice('casi')}
  $('mc').onclick=e=>{const x=e.target.closest('[data-x]')?.dataset.x;if(!x)return;Son.toca('tic');x==='mapa'?mapa(g):x==='otros'?menu():juega(g,x==='mas'?n+1:n)}}
/* ---------- tornillos ---------- */
const TOR=['#e8424f','#f7c531','#4fae62','#3f8fe0','#8a5cc2','#f7923a'], r=(x,y,w,h,g=0,c)=>({x,y,w,h,g,c}),o=(x,y,q,c)=>({x,y,q,c});
const FIG=[
 [r(200,255,210,170,0,'#fbe3b0'),r(200,300,70,90,0,'#a56a43'),r(125,225,62,62,0,'#a9dcf7'),r(275,225,62,62,0,'#a9dcf7'),r(135,130,180,48,-35,'#e58a7a'),r(265,130,180,48,35,'#e58a7a')],
 [r(200,200,110,230,0,'#eef1f6'),r(125,295,84,48,-50,'#f58aa5'),r(275,295,84,48,50,'#f58aa5'),o(200,85,58,'#f58aa5'),o(200,190,46,'#a9dcf7'),r(200,330,96,48,0,'#f7923a')],
 [r(200,175,180,84,0,'#a9dcf7'),r(200,250,310,92,0,'#7cc0cc'),o(110,305,50,'#5a5464'),o(290,305,50,'#5a5464'),r(200,245,90,44,0,'#fbe3b0')],
 [r(200,300,40,180,0,'#6dbb74'),o(200,85,56,'#f58aa5'),o(115,140,56,'#f7a8c0'),o(285,140,56,'#f7a8c0'),o(145,225,56,'#f58aa5'),o(255,225,56,'#f58aa5'),o(200,155,52,'#ffe27a')],
 [r(200,265,170,150,0,'#b9c2d0'),r(200,120,150,110,0,'#cfd8e6'),r(88,255,54,150,10,'#8fd6cf'),r(312,255,54,150,-10,'#8fd6cf'),o(165,115,28,'#fff'),o(235,115,28,'#fff'),r(200,265,110,54,0,'#f58aa5')],
 [r(200,175,34,210,0,'#a56a43'),r(265,150,120,110,0,'#fffaf0'),r(135,170,100,90,0,'#fbd3de'),r(200,300,290,84,0,'#7cc0cc'),r(200,245,140,46,0,'#fbe3b0'),o(300,300,30,'#fff')],
 [o(115,140,78,'#f7a8c0'),o(285,140,78,'#f7a8c0'),o(130,275,62,'#c9b2ee'),o(270,275,62,'#c9b2ee'),o(115,140,40,'#ffe27a'),o(285,140,40,'#ffe27a'),r(200,200,48,270,0,'#6b5a7a')],
 [r(200,290,90,170,0,'#e6b588'),o(145,165,62,'#f7a8c0'),o(255,165,62,'#a9ddd6'),o(200,95,62,'#fff1dc'),r(200,220,200,46,0,'#d9a05f'),o(200,42,28,'#e8424f')],
 [r(215,235,230,116,0,'#fbf0dc'),r(145,325,52,96,0,'#f3e2c4'),r(290,325,52,96,0,'#f3e2c4'),r(335,165,44,120,35,'#fbf0dc'),o(115,150,78,'#fbf0dc'),r(55,170,50,116,10,'#c98f62'),r(172,170,50,116,-12,'#c98f62'),o(112,180,32,'#fff')],
 [r(200,275,250,140,0,'#e6d5f0'),r(90,210,84,210,0,'#d9c2ee'),r(310,210,84,210,0,'#d9c2ee'),r(200,185,96,120,0,'#f3e6fa'),r(200,310,84,96,0,'#a56a43'),r(90,95,110,46,0,'#f58aa5'),r(310,95,110,46,0,'#f58aa5')],
];
const loc=(p,x,y)=>{const a=-(p.g||0)*Math.PI/180,dx=x-p.x,dy=y-p.y;return[dx*Math.cos(a)-dy*Math.sin(a),dx*Math.sin(a)+dy*Math.cos(a)]},glo=(p,x,y)=>{const a=(p.g||0)*Math.PI/180;return[p.x+x*Math.cos(a)-y*Math.sin(a),p.y+x*Math.sin(a)+y*Math.cos(a)]};
const tapa=(p,x,y,k=8)=>{if(p.q)return Math.hypot(x-p.x,y-p.y)<p.q+k;const[a,b]=loc(p,x,y);return Math.abs(a)<p.w/2+k&&Math.abs(b)<p.h/2+k};
const sitios=(p,d)=>{if(p.q){const e=p.q-21,n=p.q<38?1:p.q<55?2:d>1?4:3;return n===1?[[p.x,p.y]]:Array.from({length:n},(_,i)=>{const a=i/n*6.283+(n===2?0:.5);return[p.x+e*Math.cos(a),p.y+e*Math.sin(a)]})}
  const a=p.w/2-20,b=p.h/2-20,L=[];if(a>24&&b>24){L.push([-a,-b],[a,b]);if(d>0)L.push([a,-b],[-a,b])}else if(a>=b){L.push([-a,0],[a,0]);if(d>0&&a>62)L.push([0,0])}else{L.push([0,-b],[0,b]);if(d>0&&b>62)L.push([0,0])}return L.map(([x,y])=>glo(p,x,y))};
// Se decide primero un orden en el que se puede desmontar entero, y los colores salen de ahí: siempre tiene solución
function monta(n){const d=n<4?0:n<10?1:2,F=FIG[(n-1)%FIG.length].map(p=>({...p})),ex=Math.min(9,Math.floor(n/2));
  for(let i=0;i<ex;i++)F.push(r(90+Math.random()*220,90+Math.random()*220,150+Math.random()*60,42,uno([-40,-20,0,25,45,90]),uno(['#d9a878','#c98f62','#e6b588'])));
  let S=[];F.forEach((p,i)=>{p.i=i;sitios(p,d).forEach(([x,y])=>{if(x>16&&x<384&&y>16&&y<384&&!S.some(s=>s.p===i&&Math.hypot(s.x-x,s.y-y)<36))S.push({p:i,x,y})})});
  // Dos tornillos a la vista no pueden estar pegados
  S=S.filter((s,k)=>!S.some((t,j)=>j>k&&t.p!==s.p&&Math.hypot(s.x-t.x,s.y-t.y)<33)||S.filter(t=>t.p===s.p).length<2);
  while(S.length%3){const c={};S.forEach(s=>c[s.p]=(c[s.p]||0)+1);const m=+Object.keys(c).sort((a,b)=>c[b]-c[a])[0];if(c[m]<2){S.pop();continue}S.splice(S.findIndex(s=>s.p===m),1)}
  const vv=F.filter(p=>S.some(s=>s.p===p.i));S.forEach((s,k)=>s.k=k);
  const q=new Set(S.map(s=>s.k)),ord=[];while(q.size){const viv=new Set([...q].map(k=>S[k].p)),l=[...q].filter(k=>!vv.some(p=>p.i>S[k].p&&viv.has(p.i)&&tapa(p,S[k].x,S[k].y)));const k=uno(l);ord.push(k);q.delete(k)}
  // Por tandas: dos colores en los niveles fáciles y tres a partir del 6, que obliga a usar los huecos
  const nc=Math.min(6,3+Math.floor(n/4)),cola=[],nb=n<8?2:1,tan=n<6||n>=15?6:n<8?9:n<12?3:6;for(let i=0;i<ord.length;i+=tan){const tr=ord.slice(i,i+tan),k=tr.length/3,co=az([...Array(nc).keys()]).slice(0,k),cs=az(co.flatMap(c=>[c,c,c]));cola.push(...co);tr.forEach((t,j)=>S[t].c=cs[j])}
  return{F:vv,S,cola,nb,cap:n<9?5:n<15?4:3}}
const torni=(c,k=1)=>`<g transform="scale(${k})">${C(0,0,15,c,4.5)}<circle cx="-4" cy="-5" r="4" fill="#fff" opacity=".55"/>${L('M-7 0H7M0-7V7',osc(c,.4),4.5)}</g>`;
function tornillos(n,c,fin){const J=monta(n);let cajas=[],huecos=[],fuera=false;const nueva=i=>{cajas[i]=J.cola.length?{c:J.cola.shift(),n:0}:null};for(let i=0;i<J.nb;i++)nueva(i);
  c.innerHTML=`<p class="mt" id="mt">Quita los tornillos de los colores de las cajas</p><div class="cajas" id="cj"></div><div class="hue" id="hu"></div><svg class="tab" id="tb" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">${J.F.map(p=>`<g class="pla" data-p="${p.i}">${p.q?C(p.x,p.y,p.q,p.c,5):`<g transform="translate(${p.x} ${p.y}) rotate(${p.g||0})">${R(-p.w/2,-p.h/2,p.w,p.h,12,p.c,5)}${L(`M${-p.w/2+14} ${-p.h/2+9}H${p.w/2-14}`,cla(p.c,.5),5,.7)}</g>`}${J.S.filter(s=>s.p===p.i).map(s=>`<g data-s="${s.k}" transform="translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})"><g class="to">${torni(TOR[s.c])}</g><circle r="21" fill="#0000"/></g>`).join('')}</g>`).join('')}</svg>`;
  const pin=()=>{$('cj').innerHTML=cajas.map(b=>b?`<div class="caja" style="background:${cla(TOR[b.c],.35)};border-color:${TOR[b.c]}">${[0,1,2].map(i=>`<svg viewBox="-20 -20 40 40" aria-hidden="true">${i<b.n?torni(TOR[b.c]):C(0,0,13,osc(TOR[b.c],.25),0)}</svg>`).join('')}</div>`:'').join('');$('hu').innerHTML=Array.from({length:J.cap},(_,i)=>`<svg viewBox="-20 -20 40 40" aria-hidden="true">${huecos[i]!==undefined?torni(TOR[huecos[i]]):C(0,0,14,'#e3cdb0',0)}</svg>`).join('')};pin();
  const viva=()=>new Set(J.S.filter(s=>!s.f).map(s=>s.p)),libre=s=>{const v=viva();return!J.F.some(p=>p.i>s.p&&v.has(p.i)&&tapa(p,s.x,s.y))};
  const llena=()=>{let hay=true;while(hay){hay=false;cajas.forEach((b,i)=>{if(!b)return;while(b.n<3&&huecos.includes(b.c)){huecos.splice(huecos.indexOf(b.c),1);b.n++;hay=true}if(b.n===3){nueva(i);hay=true;Son.toca('magia')}})}};
  $('tb').onclick=e=>{const g=e.target.closest('[data-s]');if(!g||fuera)return;const s=J.S[+g.dataset.s];if(s.f)return;
    if(!libre(s)){Son.toca('no');const t=g.querySelector('.to');t.classList.remove('tiembla');t.getBoundingClientRect();t.classList.add('tiembla');return}
    s.f=1;g.classList.add('sale');g.style.pointerEvents='none';Son.toca('tornillo');const b=cajas.find(b=>b&&b.c===s.c&&b.n<3);if(b)b.n++;else huecos.push(s.c);llena();pin();
    if(!J.S.some(t=>t.p===s.p&&!t.f)){const p=c.querySelector(`[data-p="${s.p}"]`);p.classList.add('cae2');Son.toca('suelta')}
    if(J.S.every(s=>s.f)){fuera=true;$('mt').textContent='¡Desmontado!';return espera(()=>fin(true),900)}
    if(huecos.length>=J.cap&&!J.S.some(t=>!t.f&&libre(t)&&cajas.some(b=>b&&b.c===t.c))){fuera=true;$('mt').textContent='¡No caben más tornillos!';espera(()=>fin(false),1300)}else if(huecos.length>=J.cap-1)$('mt').textContent='¡Cuidado, casi no quedan huecos!';else $('mt').textContent=`Quedan ${J.S.filter(s=>!s.f).length} tornillos`};
  tornillos.J=J}
/* ---------- vuelo ---------- */
function vuelo(n,c,fin){const W=400,Hh=560,DUR=22+n*1.6,vel=135+n*13,cada=Math.max(.62,1.45-n*.065),mio=vivo();let y=280,ty=280,t0=0,ult=0,sig=1,hue=3,inv=0,est=0,cosas=[],fuera=false;const noche=n%3===0,PX=315;
  c.innerHTML=`<div class="vtop"><span id="vh"></span><span class="vbar"><i id="vb"></i></span><b id="ve">0</b></div><svg class="campo" id="campo" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="vcl"><rect width="${W}" height="${Hh}" rx="22"/></clipPath></defs><g clip-path="url(#vcl)"><rect width="400" height="560" fill="${noche?'#2b2f6b':n%3===1?'#a9dcf7':'#f9c9b6'}"/>${(noche?[[60,60],[160,120],[300,50],[350,170],[90,240],[230,200]]:[]).map(([x,y])=>estrella(x,y,8,'#fff')).join('')}<g id="fo"></g><g id="co"></g><g id="pe"><g transform="scale(.36) translate(0 120)">${perroDir({...ayuda().datosPerro(),dir:1,ropa:['alas','#ffffff']})}</g></g></g></svg>`;
  const s=$('campo'),co=$('co'),pe=$('pe'),nuevo=(k,h)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=h;co.append(e);return e},ph=()=>$('vh').innerHTML=[1,2,3].map(i=>`<svg viewBox="-24 -14 48 28" width="38" height="24" aria-hidden="true">${P('M-12-5C-22-14-26-2-18 0C-26 2-22 14-12 5H12C22 14 26 2 18 0C26-2 22-14 12-5Z',i<=hue?'#fffaf0':'#d9c7bb',3.5)}</svg>`).join('');ph();
  // fondo: montes que pasan
  $('fo').innerHTML=[0,400,800].map(x=>`<path d="M${x-400} 560V470C${x-340} 410 ${x-260} 420 ${x-200} 468C${x-130} 400 ${x-60} 420 ${x} 470V560Z" fill="${noche?'#3f5a6e':'#8ccf8b'}"/>`).join('');
  const mv=e=>{const m=s.getScreenCTM();if(m)ty=Math.max(50,Math.min(510,(e.clientY-m.f)/m.d))};s.onpointerdown=e=>{s.setPointerCapture(e.pointerId);mv(e)};s.onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')mv(e)};s.setAttribute('tabindex','0');s.onkeydown=e=>{if(e.key==='ArrowUp')ty=Math.max(50,ty-46);if(e.key==='ArrowDown')ty=Math.min(510,ty+46)};
  const DIB={nube:P('M-40 16C-62 16-62-14-40-14C-36-42 8-46 18-24C48-32 60 16 34 16Z','#8f97ae',4)+P('M-6 16L-16 38H-4L-12 60L14 30H2L10 16Z','#ffe27a',3.5),pajaro:E(0,0,24,18,'#6fb1e0')+P('M22-4L38 2L22 8Z','#f7a35c',3.5)+C(10,-5,4,'#2b1a1e',0)+`<g class="ala">${P('M-6-4C-20-34-34-30-30-10C-24 0-14 2-6-4Z','#5a97c9',4)}</g>`,globo:P('M0-52C40-52 44-4 14 18H-14C-44-4-40-52 0-52Z','#f58aa5')+P('M0-52C14-40 14 0 5 18H-5C-14 0-14-40 0-52Z','#ffe27a',3)+L('M-12 18L-9 34M12 18L9 34','#6b4a3a',3)+R(-12,34,24,18,4,'#c98f62',4),cometa:P('M0-34L24 0L0 34L-24 0Z','#8a5cc2')+L('M0-34V34M-24 0H24','#fff',3)+L('M0 34C-14 48 12 56-4 74','#e5396f',4)};
  const pon_=()=>{const q=Math.random();if(n>=4&&q<.24+n*.012){const gap=Math.max(168,235-n*6),g=130+Math.random()*(Hh-260),a=g-gap/2,b=g+gap/2;cosas.push({t:'col',x:-50,a,b,v:vel,e:nuevo('c',P(`M-32-20V${a-14}C-32 ${a+8} 32 ${a+8} 32 ${a-14}V-20Z`,'#b9c2d8',5)+P(`M-22 580V${b+40}H22V580Z`,'#a56a43',5)+P(`M-46 ${b+58}C-66 ${b+10} 66 ${b+10} 46 ${b+58}C30 ${b+76}-30 ${b+76}-46 ${b+58}Z`,'#6dbb74',5))});return}
    if(q>.72){const y0=80+Math.random()*400,m=3+(Math.random()*2|0);for(let i=0;i<m;i++)cosas.push({t:'est',x:-40-i*44,y:y0+Math.sin(i*.9)*26,q:20,v:vel,e:nuevo('e',T(0,0,1.5,'#ffd84d',1.2))});return}
    const k=uno(n<2?['nube','globo']:n<3?['nube','globo','cometa']:['nube','globo','pajaro','cometa']);cosas.push({t:'mal',k,x:-60,y:70+Math.random()*420,q:{nube:34,globo:32,pajaro:22,cometa:26}[k],v:vel*(k==='pajaro'?1.45:1),am:k==='pajaro'?34:k==='cometa'?52:0,f:Math.random()*6,e:nuevo('m',DIB[k])})};
  const golpe=()=>{if(inv>0)return;hue--;inv=1.5;ph();Son.toca('no');if(hue<=0){fuera=true;espera(()=>fin(false),900)}};
  vuelo.st=()=>({y,cosas,PX,ty:v=>ty=v});
  const f=t=>{if(mio!==vivo()||!s.isConnected)return;if(!t0)t0=ult=t;const dt=Math.min(.05,(t-ult)/1000),Z=(t-t0)/1000;ult=t;
    if(!fuera){y+=(ty-y)*Math.min(1,dt*8);if(Z>sig&&Z<DUR-2.2){sig=Z+cada*(.8+Math.random()*.4);pon_()}}else y+=dt*260;
    inv-=dt;pe.setAttribute('transform',`translate(${PX} ${y.toFixed(1)}) rotate(${((ty-y)*-.07+Math.sin(t/220)*2).toFixed(1)})`);pe.style.opacity=inv>0&&Math.sin(t/45)>0?.35:1;$('fo').setAttribute('transform',`translate(${(Z*vel*.35)%400-0} 0)`);$('vb').style.width=Math.min(100,Z/DUR*100)+'%';
    cosas=cosas.filter(o=>{o.x+=o.v*dt;const oy=o.t==='col'?0:o.y+(o.am?Math.sin(t/420+o.f)*o.am:0);o.e.setAttribute('transform',`translate(${o.x.toFixed(1)} ${oy.toFixed(1)})`);
      if(!fuera){if(o.t==='col'){if(Math.abs(o.x-PX)<32+24&&(y-20<o.a||y+20>o.b+14))golpe()}else{const d=Math.hypot(o.x-(PX-6),oy-y);if(o.t==='est'){if(d<48){est++;$('ve').textContent=est;Son.nota(est%8);o.e.remove();if(est%10===0&&hue<3){hue++;ph();Son.toca('magia')}return false}}else if(d<o.q+24)golpe()}}
      if(o.x>470){o.e.remove();return false}return true});
    if(!fuera&&Z>=DUR){fuera=true;espera(()=>fin(true),500);return}requestAnimationFrame(f)};requestAnimationFrame(f)}
/* ---------- cartas relámpago ---------- */
const CAR=[[4,5],[6,5],[8,6],[8,5],[10,6],[12,6],[12,5],[14,6],[16,6],[16,5],[18,6],[20,6]];
function cartas(n,c,fin){const[N,seg]=CAR[n-1],cols=N<=4?2:N<=6?3:N<=9||N===12&&0?4:N===10?5:4,co=N===10?4:cols,fil=Math.ceil(N/co),F=[...Object.keys(COMIDA).map(k=>COMIDA[k]),...['oso','pelota','coche','pato','cohete','unicornio','conejo','dino'].filter(k=>JUGUETES[k]).map(k=>JUGUETES[k])],l=az(F).slice(0,N/2),m=az([...l.keys(),...l.keys()]),MAX=n<3?3:3+Math.floor(N/8);let a=null,fal=0,ok=0,no=true;
  c.innerHTML=`<p class="mt" id="mt">¡Míralas bien! <b id="sg">${seg}</b></p><p class="fal" id="fa"></p><div class="cartas rel" style="--c:${co};--f:${fil}">${m.map((k,i)=>`<button data-i="${i}" class="ve" aria-label="Carta ${i+1}"><i class="dor">${pon('',T(0,0,2.6,'#fff',0),'-40 -40 80 80')}</i><i class="car">${pon('',l[k])}</i></button>`).join('')}</div>`;
  const pf=()=>$('fa').textContent=`Puedes fallar ${MAX-fal} ${MAX-fal===1?'vez':'veces'} más`;pf();
  for(let i=1;i<seg;i++)espera(()=>{$('sg').textContent=seg-i;Son.toca('tic')},i*1000);espera(()=>{c.querySelectorAll('.cartas button').forEach(b=>b.classList.remove('ve'));no=false;$('mt').textContent='¿Dónde estaban las parejas?';Son.toca('viste')},seg*1000);
  c.onclick=e=>{const b=e.target.closest('[data-i]');if(!b||no||b.classList.contains('ve')||b.classList.contains('fu'))return;b.classList.add('ve');Son.toca('tic');if(!a){a=b;return}const x=a;a=null;
    if(m[x.dataset.i]===m[b.dataset.i]){ok++;Son.nota(Math.min(7,ok));espera(()=>{x.classList.add('fu');b.classList.add('fu')},420);if(ok===N/2){no=true;$('mt').textContent='¡No queda ninguna!';espera(()=>fin(true),1000)}}
    else{fal++;pf();no=true;Son.toca('no');if(fal>MAX||fal===MAX){$('mt').textContent='¡Se acabaron los fallos!';c.querySelectorAll('.cartas button').forEach(b=>b.classList.add('ve'));return espera(()=>fin(false),1600)}espera(()=>{x.classList.remove('ve');b.classList.remove('ve');no=false},900)}}}
const G2=[
 {id:'tor',n:'Tornillos',N:20,c:'#ffd9c2',t:'Quita los tornillos hasta que la figura se deshaga. Llena las cajas con su color. Si te quedas sin huecos, pierdes una vida.',f:tornillos,vb:'-80 -80 160 150',ico:R(-62,-14,124,40,10,'#e6b588')+R(-20,-62,40,124,10,'#a9dcf7')+[[-44,6,'#e8424f'],[44,6,'#4fae62'],[0,-44,'#f7c531'],[0,44,'#3f8fe0']].map(([x,y,k])=>G(`translate(${x} ${y})`,torni(k,.95))).join('')},
 {id:'vue',n:'A volar',N:12,c:'#c9e8fa',t:'Mueve el dedo arriba y abajo para esquivarlo todo. Aguantas tres golpes. Cada diez estrellas recuperas un hueso.',f:vuelo,vb:'-80 -80 160 150',ico:P('M-50 34C-76 34-76 4-50 4C-46-26 0-30 12-8C44-16 58 34 28 34Z','#fff')+P('M10-40C-8-66-44-70-52-54C-40-52-40-46-44-42C-30-42-30-36-32-30C-16-30-2-32 10-40Z','#ffe27a',4)+T(46,-46,1.6,'#f7d25c',1.2)},
 {id:'rel',n:'Cartas relámpago',k:'Cartas',N:12,c:'#e3d6f7',t:'Las cartas se ven solo unos segundos. Memorízalas, y luego toca las parejas para que desaparezcan.',f:cartas,vb:'-80 -80 160 150',ico:R(-66,-46,60,84,8,'#fffdf8')+P(corazon(-36,-4,1.3),'#e5396f',3)+R(6,-46,60,84,8,'#8a5cc2')+P('M40-36L20 4H34L28 32L54-10H40L48-36Z','#ffe27a',4)},
];
Mini.juegos.unshift(...G2.map(g=>({...g,abre:()=>mapa(g),info:()=>{const v=vidas(g);return`<span>Nivel ${nivel(g)}</span>${cor(Math.max(0,v.v),20)}`}})));
Mini.prueba={tornillos,vuelo,monta};
RETOS.push({id:'torni5',t:'En Tornillos, llega al nivel 5',m:25,ev:'nivel',ok:(s,H)=>(H.mini?.nv?.tor||1)>=5},{id:'vuela4',t:'En A volar, llega al nivel 4',m:25,ev:'nivel',ok:(s,H)=>(H.mini?.nv?.vue||1)>=4},{id:'rel6',t:'En Cartas relámpago, llega al nivel 6',m:25,ev:'nivel',ok:(s,H)=>(H.mini?.nv?.rel||1)>=6});
})();
