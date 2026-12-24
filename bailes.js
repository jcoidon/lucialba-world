// Los bailes. Cada uno es una postura según el compás p (un golpe de tambor = 1):
// i, d = cuánto suben los brazos (0 abajo, 100 en alto; con más tapan la cara) · x, y = paso y salto · r = se inclina · k = se tuerce · a = se agacha (1 = de pie)
const BAILES=(()=>{
  const{sin,abs,cos,PI,floor,min}=Math,s=p=>sin(PI*p),
  // Pasa de una postura a la siguiente de golpe y se para, como un robot
  pasos=(l,p)=>{const n=floor(p),u=min(1,(p-n)*4),a=l[(n+l.length-1)%l.length],b=l[n%l.length];return a.map((v,j)=>v+(b[j]-v)*u)},
  mono=g=>L(g,'#43203a',6), cab=(x,y,c='#f58a2c')=>C(x,y,8,c,3.5);
  return{
  arriba:{n:'¡Arriba!',f:p=>({i:95+14*s(p),d:95-14*s(p),y:-34*abs(s(p)),r:4*s(p)}),ico:()=>cab(0,-12)+mono('M0-2V10M-16-24L0 0L16-24M-10 26L0 10L10 26')},
  vueltas:{n:'Vueltas',f:p=>({i:72,d:72,y:-10*abs(s(p))}),vueltas:3,ico:()=>cab(0,-20,'#8a5cc2')+mono('M0-10V6M-18-6H18M-6 18L0 6L6 18')+L('M-22 14C-22 30 22 30 22 14M22 14L14 18M22 14L27 22','#8a5cc2',5)},
  ola:{n:'La ola',f:p=>({i:58+44*s(p),d:58-44*s(p),r:7*s(p),x:16*s(p)}),ico:()=>cab(2,-20,'#3f9fe0')+mono('M0-10L-2 8M-20 6C-12 8-8-6 0-4C8-2 12-18 20-18M-10 26L-2 8L8 26')},
  robot:{n:'Robot',f:p=>{const[i,d,r,x]=pasos([[90,20,-5,-18],[90,90,0,0],[20,90,5,18],[102,102,0,0]],p);return{i,d,r,x}},ico:()=>R(-9,-28,18,15,3,'#8fd6cf',3.5)+mono('M0-12V8M-18-20V-6H18V8M-9 26V8H9V26')},
  pollito:{n:'Pollito',f:p=>({i:42-34*cos(2*PI*p),d:42-34*cos(2*PI*p),a:1-.09*abs(s(p)),x:14*s(p/2),r:3*s(p)}),ico:()=>cab(0,-18,'#f7c531')+mono('M0-8V10M0-4L-16-10L-20 6M0-4L16-10L20 6M-8 26L0 10L8 26')+P('M7-19L17-16L7-13Z','#f58a2c',2.5)},
  twist:{n:'Twist',f:p=>({i:48+30*s(p),d:48-30*s(p),k:9*s(p),x:12*s(p),a:1-.05*abs(s(p))}),ico:()=>cab(8,-20,'#e5396f')+mono('M6-10C2-4-8 0-4 8M-16-6L4-4L18 4M-4 8L8 14L2 26M-4 8L-14 26')},
  };
})();
const Baile=(()=>{
  const DURA=4000,GOLPE=500,quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  // Prepara el dibujo: b lleva la espalda si el baile da vueltas
  const monta=(d,b,espalda)=>`<g class="bzC"><g class="bzF">${d}</g>${espalda?`<g class="bzE" display="none">${espalda}</g>`:''}</g>`;
  function coloca(g,b,ms){
    const u=Math.max(0,Math.min(1,ms/DURA)),e=Math.min(1,u/.07,(1-u)/.07),B=BAILES[b.b],q=B.f(ms/GOLPE),n=quieto(),v=k=>n?0:(q[k]||0)*e,c=b.bebe?[392,856]:[372,662],
     // Las vueltas salen y acaban despacio, siempre mirando al frente
     w=B.vueltas&&!n?Math.cos(2*Math.PI*B.vueltas*u*u*(3-2*u)):1,ancho=b.perro?Math.sign(w||1)*Math.max(.06,Math.abs(w)):Math.max(.06,Math.abs(w));
    g.querySelector('.bzC')?.setAttribute('transform',`translate(${v('x').toFixed(1)} ${v('y').toFixed(1)}) rotate(${v('r').toFixed(2)}) skewX(${v('k').toFixed(2)}) scale(${ancho.toFixed(3)} ${(1-(1-(n?1:q.a??1))*e).toFixed(3)})`);
    const E_=g.querySelector('.bzE');if(E_){const atras=w<0;E_.setAttribute('display',atras?'inline':'none');g.querySelector('.bzF').setAttribute('display',atras?'none':'inline')}
    const gira=(s,a,x)=>{for(const z of g.querySelectorAll(s))z.setAttribute('transform',`translate(${x} ${c[1]}) rotate(${a.toFixed(1)}) scale(${(1+.24*Math.min(1,Math.abs(a)/100)).toFixed(3)}) translate(${-x} ${-c[1]})`)};
    gira('.bzI',q.i*e,c[0]);gira('.bzD',q.d*e,c[0]);if(g.querySelector('.bzD'))gira('.bzR',-q.d*e,896-c[0]);
  }
  // Un solo reloj para todos. Se busca el dibujo en cada paso porque la casa se repinta entera
  let raf=0;
  function anima(svg,lee){cancelAnimationFrame(raf);const f=t=>{const l=Object.entries(lee()||{});if(!l.length)return;for(const[k,b]of l){const g=svg.querySelector(`[data-q="${k}"]`);if(g)coloca(g,b,t-b.t)}raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
  return{DURA,monta,anima,coloca};
})();
for(const b in BAILES)ICO['b_'+b]=BAILES[b].ico;
