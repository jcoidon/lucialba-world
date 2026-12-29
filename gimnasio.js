// El gimnasio: la entrada (gimnasio.jpg) y sus cuatro minijuegos. El arrastre, el marco y las voces son los de cajas.js.
const GIMNASIO=(()=>{
const{espera,pon,uno,az,hoy,vivo,ayuda}=Mini.ut,{arrastra,marcoC,no,al,pagina,anima}=SUPERMERCADO.ut,{eligeYpon}=PANADERIA.ut;
const{sin,cos,PI,min,max,abs,atan2,hypot}=Math,marco=(c,a,b)=>marcoC(c,a,b,'gym'),NINOS=[0,1,4];
/* ---------- los objetos de la imagen: zona que se toca (x,y,w,h) en píxeles de gimnasio.jpg y minijuego que abren ---------- */
const OBJETOS={
rig_calistenia:{n:'Barras y anillas',x:455,y:205,w:402,h:302,juego:'rig'},
cinta_bici:{n:'Cinta y bici',x:80,y:385,w:345,h:250,juego:'car'},
dispensador_agua:{n:'Dispensador de agua',x:858,y:320,w:100,h:152,juego:'agu'},
esterillas:{n:'Esterillas',x:698,y:512,w:182,h:122,juego:'agu'},
banco_barra:{n:'Banco y barra',x:884,y:525,w:150,h:112,juego:'pes'},
estante_pesas:{n:'Estante de pesas',x:1010,y:425,w:180,h:205,juego:'pes'},
};
/* ---------- personajes que se mueven, en su lienzo de 896 x 1152 ---------- */
// Se dibujan con los brazos sueltos, como en los bailes. `piernas` los parte por la rodilla para poder subir un pie u otro
function atleta(q,ex,piernas){let d;bailando=true;try{d=ayuda().mu(q,448,1062,1,{pie:1,anc:1,...ex})}finally{bailando=false}
  d=d.replace(/<ellipse[^>]*opacity=".2"\/>/,'');if(!piernas)return d;
  const id='gy'+(++uid),y=piernas,v=(s,x,Y,w,h,cl)=>`<clipPath id="${id+s}"><rect x="${x}" y="${Y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id+s})"><g class="${cl}">${d}</g></g>`;
  return v('i',-300,y,748,500,'pI')+v('d',448,y,748,500,'pD')+v('a',-300,-300,1496,y+301,'pA')}
// Lleva cada mano a un punto del lienzo: gira el brazo desde el hombro y lo estira lo que haga falta
function manos(g,[ix,iy],[dx,dy]){const f=(s,h,m,x,y)=>{const a=atan2(176,m)*180/PI,b=atan2(y-662,x-h)*180/PI,k=hypot(x-h,y-662)/hypot(m,176);
    for(const e of g.querySelectorAll(s))e.setAttribute('transform',`translate(${h} 662) rotate(${b.toFixed(1)}) scale(${k.toFixed(3)} ${(1+(k-1)*.3).toFixed(3)}) rotate(${(-a).toFixed(1)}) translate(${-h} -662)`)};
  f('.bzI',372,-84,ix,iy);f('.bzD',372,-84,896-dx,dy);f('.bzR',524,84,dx,dy)}
const fondo=(x,y,z,o=.3)=>`<image href="gimnasio.jpg" x="${x}" y="${y}" width="${1232*z}" height="${644*z}"/><rect x="-800" y="-100" width="2000" height="700" fill="#fff8ef" opacity="${o}"/>`;
const est3=(f,a,b)=>f<=a?3:f<=b?2:1,tubo=(d,c,w)=>L(d,tinta(c),w+5)+L(d,c,w);
const toque=(els,f)=>els.forEach(b=>{b.onpointerdown=e=>{e.preventDefault();f(b)};b.onclick=e=>{if(!e.detail)f(b)};b.onkeydown=e=>{if(b.tagName!=='BUTTON'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();f(b)}}});
/* ---------- 1. barras y anillas: primero dominadas con la barra de energía, luego anillas al compás de las estrellas ---------- */
function rig(n,c,fin){const q=uno(NINOS),DO=6;let bien=0;
  const escena=g=>`<svg class="escena" id="es" viewBox="0 0 400 430" role="button" tabindex="0" aria-label="Tocar en el momento justo">${fondo(-862,-295,1.7)}${g}</svg>`;
  function dominadas(){const mio=vivo(),zo=[.3,.23,.17][n-1],vel=[.62,.85,1.1][n-1];let i=0,fase=0,ult=0,cen=.6,t0=-1,ok=false,fuera=false;
    const{$,di}=marco(c,escena(tubo('M60 150H315','#cfd4de',9)+`<g id="pe">${atleta(q)}</g>`+R(345,40,34,350,17,'#fff',4)+`<rect id="zo" x="349" width="26" rx="8" fill="#4fae62"/><g id="ma">${P('M338 0L320-12V12Z','#e5396f',3)+L('M342 0H380','#e5396f',7)}</g>`),`<p class="marca">Dominadas: <b id="pt">0</b> de ${DO}</p><button class="darv" id="go">¡Arriba!</button>`);
    di(pagina(0,2,'Toca cuando la flecha esté en lo verde.'));const Y=v=>380-v*330,pe=$('pe'),K=.26;
    const zona=()=>{cen=n===1?.62:.35+Math.random()*.45;$('zo').setAttribute('y',Y(cen+zo/2));$('zo').setAttribute('height',zo*330)};zona();
    const val=()=>.5-.5*cos(fase*PI);
    // u: 0 colgando, 1 con la barbilla en la barra. Las manos no se mueven de la barra
    const pone=(u,x=0)=>{const b=300+u*300;pe.setAttribute('transform',`translate(${200+x} 150) scale(${K}) translate(-448 ${-b})`);manos(pe,[448-300,b],[448+300,b])};pone(0);
    toque([$('es'),$('go')],()=>{if(t0>=0||fuera)return;ok=abs(val()-cen)<=zo/2+.025;t0=0;i++;if(ok){bien++;$('pt').textContent=+$('pt').textContent+1;Son.nota(i%8);Son.toca('coge');di(uno(['¡Arriba!','¡Qué fuerza!','¡Eso es!','¡Barbilla a la barra!']))}else{Son.toca('no');di(val()<cen?'¡Uy! Un poquito antes de tiempo.':'¡Uy! La flecha estaba muy arriba.')}});
    const es=$('es'),f=t=>{if(mio!==vivo()||!es.isConnected)return;const dt=min(.05,(t-(ult||t))/1000);ult=t;
      if(t0>=0){t0+=dt/(ok?1:.6);const s=sin(min(1,t0)*PI);pone(ok?min(1,s*1.25):s*.22,ok?0:sin(t0*30)*4);if(t0>=1){t0=-1;pone(0);if(i>=DO){fuera=true;di('¡Ahora, a las anillas!');Son.toca('magia');return espera(anillas,1300)}zona()}}
      else fase+=dt*vel*2;
      $('ma').setAttribute('transform',`translate(0 ${Y(val())})`);requestAnimationFrame(f)};requestAnimationFrame(f)}
  function anillas(){const mio=vivo(),N=[10,13,16][n-1],PA=[1,.82,.68][n-1],VE=[.24,.2,.16][n-1],BAJA=1.9,LY=352,NO=[0,2,4,5,4,2,4,7];let t=-.6,ult=0,amp=5,meta=5,cola=[],hechas=0,ok=0,seg=0;
    // Las estrellas caen a compás; a partir de medio, a veces se salta un golpe
    for(let k=0,b=2;k<N;k++){cola.push({t:b*PA+BAJA-1,k});b+=n>1&&Math.random()<.25?2:1}
    const{$,di}=marco(c,escena(tubo('M60 48H315','#ef8f95',9)+`<g id="co">${tubo('M130 48V205M270 48V205','#5a5464',6)}<g id="pe">${atleta(q)}</g>${[130,270].map(x=>`<circle cx="${x}" cy="222" r="19" fill="none" stroke="${tinta('#e6b27a')}" stroke-width="12"/><circle cx="${x}" cy="222" r="19" fill="none" stroke="#e6b27a" stroke-width="7"/>`).join('')}</g>`+`<rect x="332" y="14" width="58" height="402" rx="26" fill="#2b2f6b" opacity=".88"/><circle id="di" cx="361" cy="${LY}" r="25" fill="#fff3" stroke="#fff" stroke-width="5"/><g id="ca"></g>`),`<p class="marca">Estrellas: <b id="pt">0</b> de ${N}</p><button class="darv" id="go">¡Ahora!</button>`);
    di(pagina(1,2,'Toca cuando la estrella llegue al círculo.'));const pe=$('pe'),K=.25,ca=$('ca');
    pe.setAttribute('transform',`translate(200 222) scale(${K}) translate(-448 -330)`);manos(pe,[448-280,330],[448+280,330]);
    for(const o of cola){o.e=document.createElementNS('http://www.w3.org/2000/svg','g');o.e.innerHTML=T(0,0,1.9,'#f7d25c',1.2);o.e.setAttribute('visibility','hidden');ca.append(o.e)}
    const quita=o=>{o.e.remove();cola=cola.filter(x=>x!==o);hechas++};
    toque([$('es'),$('go')],()=>{const o=cola[0];if(!o||t<o.t-BAJA*.75)return;const d=t-o.t;if(abs(d)>VE){if(d<0&&d>-VE*2.2){quita(o);meta=max(4,meta-4);Son.toca('no');di('¡Un poquito más tarde!')}return}
      quita(o);ok++;seg++;bien++;meta=min(24,meta+3);Son.nota(NO[o.k%8]);$('pt').textContent=ok;$('di').setAttribute('fill','#4fae62');espera(()=>$('di')?.setAttribute('fill','#fff3'),180);di(seg>=4?`¡${seg} seguidas!`:uno(['¡Eso es!','¡A compás!','¡Muy bien!']))});
    const es=$('es'),f=T_=>{if(mio!==vivo()||!es.isConnected)return;const dt=min(.05,(T_-(ult||T_))/1000);ult=T_;t+=dt;amp+=(meta-amp)*min(1,dt*2);$('co').setAttribute('transform',`rotate(${(amp*sin(PI*t/PA)).toFixed(2)} 200 48)`);
      for(const o of[...cola]){const p=1-(o.t-t)/BAJA;if(p<0)continue;if(t-o.t>VE){seg=0;meta=max(4,meta-4);quita(o);Son.toca('tic');di('¡Se ha escapado una!');continue}o.e.setAttribute('visibility','visible');o.e.setAttribute('transform',`translate(361 ${(36+(LY-36)*p).toFixed(1)})`)}
      if(hechas>=N){const r=bien/(DO+N),e=r>=.8?3:r>=.55?2:r>=.25?1:0,[v,ms]=e?anima(q):['',900];di(`¡Has hecho ${bien} de ${DO+N}! ${v}`);meta=4;hechas=-99;return espera(()=>fin(e),max(1200,ms))}
      requestAnimationFrame(f)};requestAnimationFrame(f)}
  dominadas()}
/* ---------- 2. ordena las pesas ---------- */
const TONOS=['#f0649a','#3f9fe0','#2fa58c','#8a5cc2','#f0803c'],pastel=(c,p)=>p<.6?cla(c,.78*(1-p/.6)):osc(c,.34*(p-.6)/.4);
const manc=(c,s)=>G(`translate(0 -32) scale(${s})`,R(-22,-7,44,14,4,'#cfd4de',4)+R(-50,-20,13,40,5,c,4)+R(37,-20,13,40,5,c,4)+R(-39,-29,17,58,6,c,4)+R(22,-29,17,58,6,c,4)+L('M-34-20V-6M27-20V-6','#fff',4,.6));
const rusa=(c,s,kg)=>G(`scale(${s})`,L('M-17-44C-30-82 30-82 17-44',tinta(c),17)+L('M-17-44C-30-82 30-82 17-44',c,9)+P('M-24-4C-46-22-32-54 0-54C32-54 46-22 24-4C16 2-16 2-24-4Z',c)+L('M-24-32C-22-40-16-45-10-46','#fff',4,.6)+(kg?C(0,-26,17,'#fff',3)+`<text y="-19" text-anchor="middle" font-size="20" font-weight="600" fill="#43203a">${kg}</text>`:''));
const VP='-56 -84 112 92',VR='-36 -84 72 92'; // mancuernas y pesas rusas
function pesas(n,c,fin){const RO=3;let ro=0,fallos=0;
  const sigue=(di,t)=>{Son.toca('magia');const[v,ms]=anima();di(t+' '+v);ro++;espera(()=>ro<RO?sig():fin(est3(fallos,n-1,n+2)),max(1200,ms))};
  const suelo=l=>`<div class="suelo">${l.map((x,i)=>`<button data-d="${i}" aria-label="${x.n}" style="--g:${al(-14,14)}deg">${pon('',x.g,x.v||VP)}</button>`).join('')}</div>`;
  // Rondas 1 y 3: de la más ligera a la más pesada. Con pesas rusas se miran los kilos
  function orden(kilos){const N=[3,4,5][n-1]+(kilos?1:0),col=uno(TONOS),kgs=[];if(kilos){let k=0;while(kgs.length<N)kgs.push(k+=n===1?2:al(1,n===2?3:4))}
    const l=az(Array.from({length:N},(_,i)=>{const p=i/(N-1),s=.58+.42*p;return{o:i,v:kilos?VR:VP,n:kilos?`Pesa de ${kgs[i]} kilos`:`Mancuerna ${i+1}, de clara a oscura`,g:kilos?rusa(n===3?uno(TONOS):pastel(col,p),n===3?.85:s,kgs[i]):manc(pastel(col,p),s)}}));let q=N;
    const{$,di}=marco(c,`<div class="rack"><p><span>← Más ligera</span><span>Más pesada →</span></p><div style="--c:${N}">${l.map((_,i)=>`<div data-z="${i}" aria-label="Hueco ${i+1}"></div>`).join('')}</div></div>`,suelo(l));
    di(pagina(ro,RO,kilos?(n===3?'¡Ojo, el color engaña! Ordena por los kilos.':'Ordena las pesas rusas por sus kilos.'):'De la más clara y ligera a la más oscura y pesada.'));
    eligeYpon(c,(b,z)=>{const x=l[+b.dataset.d],h=+z.dataset.z;if(z.firstChild)return no(z);if(h!==x.o){fallos++;no(z);return di(h>x.o?'Esa pesa menos: va más a la izquierda.':'Esa pesa más: va más a la derecha.')}
      b.disabled=true;b.style.visibility='hidden';z.innerHTML=pon('',x.g,x.v);z.firstChild.classList.add('pop');Son.toca('suelta');Son.nota(min(7,h));q--;di('¡En su sitio!');if(!q)sigue(di,'¡Estante ordenado!')},()=>di('¿En qué hueco va?'))}
  // Ronda 2: parejas de color y tamaño
  function parejas(){const N=[3,4,6][n-1],cs=az(TONOS),TA=[.58,.78,1],ps=az(n===1?[0,1,2].map(i=>[cs[i],TA[i]]):n===2?[[cs[0],.6],[cs[0],1],[cs[1],.6],[cs[1],1]]:[cs[0],cs[1]].flatMap(k=>TA.map(s=>[k,s]))),l=az(ps.map(([k,s],i)=>({o:i,n:`Mancuerna ${s<.7?'pequeña':s<.9?'mediana':'grande'}`,g:manc(pastel(k,.45),s)})));let q=N;
    const{$,di}=marco(c,`<div class="rack"><p><span>Cada una con su pareja</span></p><div style="--c:${N>4?3:N}">${ps.map(([k,s],i)=>`<div data-z="${i}" aria-label="Hueco de una mancuerna ${s<.7?'pequeña':s<.9?'mediana':'grande'}">${pon('',manc(pastel(k,.45),s),VP).replace('<svg','<svg class="eco"')}</div>`).join('')}</div></div>`,suelo(l));
    di(pagina(ro,RO,n===1?'Pon cada mancuerna con su pareja.':'¡Mira el color y el tamaño! Busca su pareja.'));
    eligeYpon(c,(b,z)=>{const x=l[+b.dataset.d],[k,s]=ps[x.o],h=ps[+z.dataset.z];if(+z.dataset.z!==x.o){if(z.dataset.ok)return no(z);fallos++;no(z);return di(h[0]!==k?'No son del mismo color.':h[1]>s?'El color sí, pero ese hueco es para una más grande.':'El color sí, pero ese hueco es para una más pequeña.')}
      b.disabled=true;b.style.visibility='hidden';z.dataset.ok=1;z.innerHTML=pon('',G('translate(-9 -12) scale(.86)',x.g)+G('translate(9 4) scale(.86)',x.g),VP);z.firstChild.classList.add('pop');Son.toca('plop');q--;di('¡Pareja hecha!');if(!q)sigue(di,'¡Todas con su pareja!')},()=>di('¿Dónde está su pareja?'))}
  const sig=()=>ro===1?parejas():orden(ro===2);sig()}
/* ---------- 3. la cinta y la bici: un pie, el otro pie ---------- */
const ZAPA=(c,m)=>G(m?'scale(-1 1)':'',P('M-34-8C-36-30-30-46-14-48C-6-38 2-34 12-30C30-26 38-20 36-8Z',c)+R(-37,-11,76,12,6,'#fff',4)+L('M-6-34L-12-26M4-30L-2-21M14-26L8-17','#fff',4));
function carrera(n,c,fin){const q=uno(NINOS),META=[26,38,50][n-1],DUR=20;let fallos=0,llega=0,hecho=0;
  function tramo(bici){const mio=vivo(),PIES=['i','d'];let pasos=0,pie=null,ult=0,resta=DUR,fase=0,sube={i:0,d:0},empieza=false,fuera=false,cinta=0,trop=0;
    const cintaG=P('M120 268H280L330 408H70Z','#5a5560')+`<g id="ra"></g>`+tubo('M104 268L48 408M296 268L352 408','#a9b4c4',12)+tubo('M78 338V214H104M322 338V214H296','#8fb7b0',9)+R(66,204,46,18,9,'#5a5464',4)+R(288,204,46,18,9,'#5a5464',4);
    const biciA=tubo('M200 300V398M140 402H260','#8fcfc0',12)+R(164,288,72,18,9,'#5a5464',4),
     biciD=E(200,346,15,54,'#f2a0b4',7)+E(200,346,5,38,'#fff',3)+tubo('M200 292V262M186 292L184 350M214 292L216 350','#8fcfc0',8)+tubo('M126 246C132 262 160 262 200 262C240 262 268 262 274 246','#8fcfc0',8)+tubo('M122 238L128 252M278 238L272 252','#5a5464',11)+R(182,248,36,24,8,'#f7dd7a',4)+`<g id="pd"></g>`;
    const{$,di}=marco(c,`<div class="reloj"><i id="re"></i></div><svg class="escena" id="es" viewBox="0 0 400 430" aria-hidden="true">${bici?fondo(-70,-190,1.1,.38):fondo(-390,-150,1.1,.38)}${bici?biciA:cintaG}<g id="so"></g><g id="pe">${atleta(q,bici?{sentado:true}:{},bici?850:930)}</g>${bici?biciD:''}</svg>`,`<div class="avance"><i id="av"></i><b id="at">¡A la meta!</b></div><div class="pasos"><button data-p="i" style="--k:#3f9fe0">${pon('',ZAPA('#3f9fe0',1),'-50 -56 100 64')}Un pie</button><button data-p="d" style="--k:#e5396f">${pon('',ZAPA('#e5396f'),'-50 -56 100 64')}El otro</button></div>`);
    const pe=$('pe'),bs=[...c.querySelectorAll('[data-p]')],b=p=>bs[p==='i'?0:1],guia=()=>bs.forEach(x=>x.classList.toggle('toca',n<3&&!fuera&&x.dataset.p===(pie==='i'?'d':'i')));
    di(pagina(bici?1:0,2,bici?'¡A pedalear! Un pie y luego el otro.':'¡A correr! Un pie y luego el otro, sin parar.'));guia();
    toque(bs,x=>{const p=x.dataset.p;if(fuera)return;x.classList.add('dale');espera(()=>x.classList.remove('dale'),110);
      if(p===pie){fallos++;trop=.45;pasos=max(0,pasos-1);Son.toca('no');ayuda().dice('near_fall','libre');return di('¡Ese pie ya ha pisado! Toca el otro.')}
      empieza=true;pie=p;pasos++;sube[p]=1;Son.toca(bici?'tic':'suelta');guia();if(pasos===META>>1)di('¡Ya vas por la mitad!');
      if(pasos>=META){fuera=true;llega++;hecho+=1;Son.toca('magia');acaba('¡Meta!')}});
    const acaba=t=>{guia();const[v,ms]=t==='¡Meta!'?anima(q):['',1000];di(t+' '+v);espera(()=>bici?fin(llega===2?(fallos<=3?3:2):hecho>=1?1:0):tramo(true),max(1300,ms))};
    const es=$('es'),f=T_=>{if(mio!==vivo()||!es.isConnected)return;const dt=min(.05,(T_-(ult||T_))/1000);ult=T_;
      if(empieza&&!fuera){resta-=dt;if(resta<=0){fuera=true;hecho+=pasos/META;Son.toca('timbre');acaba('¡Se acabó el tiempo! Casi llegas.')}}
      $('re').style.cssText=`animation:none;transform:scaleX(${max(0,resta/DUR)})`;$('av').style.width=pasos/META*100+'%';
      for(const p of PIES)sube[p]=max(0,sube[p]-dt*3.4);const m=sube.i-sube.d;fase+=(m-fase)*min(1,dt*18);if(trop>0)trop-=dt;
      const K=bici?.25:.24,suelo=bici?342:356,bote=bici?abs(fase)*2:abs(fase)*9,r=fase*3+(trop>0?sin(T_/30)*5:0),s=(p,x)=>pe.querySelector('.'+p).setAttribute('transform',`translate(0 ${-x})`);
      pe.setAttribute('transform',`translate(200 ${suelo-bote}) rotate(${r.toFixed(2)}) scale(${K}) translate(-448 -1062)`);
      if(bici){s('pI',30*fase+30);s('pD',30-30*fase);const h=y=>1062-(suelo-y)/K;manos(pe,[448-292,h(244)],[448+292,h(244)]);$('pd').innerHTML=[[-1,fase],[1,-fase]].map(([x,v])=>R(200+x*24-15,334-v*8,30,9,4,'#5a5464',3)).join('')}
      else{s('pI',70*max(0,fase));s('pD',70*max(0,-fase));manos(pe,[250+30*fase,800-150*max(0,-fase)],[646+30*fase,800-150*max(0,fase)]);cinta=(cinta+dt*(sube.i+sube.d)*2.2)%1;
        $('ra').innerHTML=[0,1,2,3].map(i=>{const u=1-(i+cinta)/4,y=268+140*u*u,w=80+50*u*u;return L(`M${200-w+8} ${y}H${200+w-8}`,'#7d7886',2+4*u)}).join('');$('so').innerHTML=`<ellipse cx="200" cy="358" rx="${44-bote}" ry="8" fill="#2b222c" opacity=".35"/>`}
      requestAnimationFrame(f)};requestAnimationFrame(f)}
  tramo(false)}
/* ---------- 4. agua y estiramientos ---------- */
const vaso=P('M-22-62H22L16 0H-16Z','#eaf7fd')+F('M-18-44H18L14-4H-14Z','#7cc8ee')+L('M-10-38L-8-12','#fff',4,.8);
const COSA={agua:['Agua',vaso],esterilla:['Esterilla',P('M-44-30C-44-52-16-52-16-30V0H44C52-14 48-30 36-34H-20','#b79ae6')+C(-30,-26,20,'#c9b2ee')+C(-30,-26,10,'#e3d6f7',3)+L('M6-32V-2',osc('#b79ae6',.3),4)],
toalla:['Toalla',R(-38,-56,76,56,9,'#8fd6cf')+L('M-38-40H38M-38-16H38','#fff',6)+L('M-26 0V6M-13 0V6M0 0V6M13 0V6M26 0V6',tinta('#8fd6cf'),4)],platano:['Plátano',PROD.platano[1]],
refresco:['Refresco',R(-20,-66,40,66,7,'#e23b4e')+E(0,-66,20,6,'#dfe4ea',4)+C(0,-32,11,'#fff',3)+C(-3,-34,3,'#e23b4e',0)+C(4,-29,2.5,'#e23b4e',0)],piruleta:['Piruleta',L('M0-30V2',tinta('#fff'),9)+L('M0-30V2','#fff',4)+C(0,-50,25,'#f58ab0')+L('M0-50C8-56 14-46 6-40C-8-34-18-48-12-58C-4-70 18-66 18-50','#fff',5)]};
const DICE_G={agua:['¡Qué sed tengo!','¿Me das agua?'],esterilla:['Quiero estirar en el suelo sin hacerme daño.','¿Me das una esterilla?'],toalla:['¡Uf, cuánto he sudado!','¿Me das una toalla?'],platano:['Necesito comer algo sano para tener energía.','¿Me das un plátano?']};
// Posturas: dónde va cada mano (en el lienzo del personaje), cuánto se inclina y cuánto se agacha
const POSTURA={
arriba:{n:'Brazos arriba',i:[190,250],d:[706,250],ico:'M0-4V12M-15-28L0-4L15-28M-9 28L0 12L9 28',c:[0,-17]},
cruz:{n:'En cruz',i:[130,640],d:[766,640],ico:'M0-8V12M-24-4H24M-9 28L0 12L9 28',c:[0,-18]},
izq:{n:'A un lado',i:[340,800],d:[640,230],r:-13,ico:'M-3-7L2 12M-3-4L-16 5L-1 9M-3-4L6-20L-14-33M-7 28L2 12L12 28',c:[-8,-16]},
der:{n:'Al otro',i:[256,230],d:[556,800],r:13,ico:'M3-7L-2 12M3-4L16 5L1 9M3-4L-6-20L14-33M7 28L-2 12L-12 28',c:[8,-16]},
cadera:{n:'En jarras',i:[326,790],d:[570,790],ico:'M0-8V12M0-5L-17 4L-2 12M0-5L17 4L2 12M-9 28L0 12L9 28',c:[0,-18]},
baja:{n:'Agacharse',i:[150,720],d:[746,720],a:.8,ico:'M0 2V16M-24 8L0 5L24 8M-8 28L-17 17L0 16L17 17L8 28',c:[0,-8]},
};
const icoP=k=>pon('',G('translate(0 2)',L(POSTURA[k].ico,'#43203a',6)+C(...POSTURA[k].c,8.5,'#f58a2c',3.5)),'-32 -38 64 74');
function cuida(n,c,fin){const RO=2,gente=az(NINOS);let ro=0,fallos=0;
  const sig=()=>{const q=gente[ro],mio=vivo(),pide=[['agua','esterilla'],['agua','toalla','esterilla'],['agua','platano','toalla','esterilla']][n-1],tray=az(['agua','esterilla','toalla','refresco',...(n===1?[]:['platano','piruleta'])]),EST=[3,4,5][n-1],TOT=pide.length+EST;
    let i=0,j=0,ener=0,hecho=false,vez=0,visto=true,ult=0,obj='cadera',feliz=0,bebe=0;const P0=k=>POSTURA[k],act={i:[...P0('cadera').i],d:[...P0('cadera').d],r:0,a:1};
    const{$,di}=marco(c,`<div class="cuida" data-z="1"><svg class="escena" id="es" viewBox="0 0 400 400" aria-hidden="true">${fondo(-690,-190,1.05,.35)}<g id="em"></g><ellipse cx="150" cy="368" rx="46" ry="9" fill="#3a1028" opacity=".2"/><g id="pe">${atleta(q,{gesto:'timida'})}</g><g id="bo"></g><g id="mo"></g>${R(14,14,372,24,12,'#fff',4)}<rect id="en" x="18" y="18" height="16" rx="8" fill="#f7c531"/><text x="200" y="32" text-anchor="middle" font-size="15" font-weight="600" fill="#43203a">Energía</text></svg></div>`,`<div class="cosas" id="ti" style="--c:${tray.length===4?4:3}">${tray.map(k=>`<button data-d="${k}" aria-label="${COSA[k][0]}">${pon('',COSA[k][1],'-54 -84 108 92')}${COSA[k][0]}</button>`).join('')}</div>`);
    const pe=$('pe'),da=d=>{ener+=d};
    // Fácil: pide las cosas de una en una. Medio: hay que entender lo que necesita. Difícil: lo pide todo seguido y hay que recordarlo
    const boca=g=>$('bo').innerHTML=g?P('M236 96H378Q388 96 388 106V214Q388 224 378 224H262L228 246L240 220Q226 222 226 212V106Q226 96 236 96Z','#fff',4,{l:'#43203a'})+g:'';
    const pinta=()=>{if(i>=pide.length)return boca('');if(n===3){boca(visto?pide.map((k,x)=>G(`translate(${280+(x%2)*74} ${150+(x>>1)*58}) scale(.5)`,COSA[k][1])+`<text x="${238+(x%2)*74}" y="${118+(x>>1)*58}" font-size="16" font-weight="600" fill="#43203a">${x+1}</text>`).join(''):`<text x="307" y="182" text-anchor="middle" font-size="60" font-weight="600" fill="#e5396f">${i+1}.º</text>`)}else boca(n===1?G('translate(307 194) scale(1.1)',COSA[pide[i]][1]):'<text x="307" y="184" text-anchor="middle" font-size="70" font-weight="600" fill="#e5396f">?</text>')};
    const ensena=ms=>{const v=++vez;visto=true;pinta();espera(()=>{if(v===vez&&i<pide.length){visto=false;pinta()}},ms)};
    const dice=()=>di(n===3?pagina(ro,RO,'¡Apréndete lo que pide y dáselo en orden!'):pagina(ro,RO,n===1?DICE_G[pide[i]][1]:DICE_G[pide[i]][0]));
    dice();if(n===3){ensena(6000);c.querySelector('.cuida').insertAdjacentHTML('beforeend','<button class="repi" id="rep">Mirar otra vez</button>');$('rep').onclick=()=>{if(visto||i>=pide.length)return;fallos++;Son.toca('tic');ensena(3000)}}else pinta();
    arrastra(c,b=>{if(i>=pide.length||hecho)return;const k=b.dataset.d;
      if(k!==pide[i]){fallos++;no(b);return di(k==='refresco'?'El refresco tiene mucho azúcar. Para la sed, ¡agua!':k==='piruleta'?'Las chuches, para otro día. ¡Algo sano!':n===3?'Eso no toca ahora. ¿Qué iba antes?':`${COSA[k][0]}: ahora no le hace falta.`)}
      i++;da(1);Son.toca(k==='agua'?'agua':k==='platano'?'come':'viste');b.disabled=true;b.style.opacity=.35;
      if(k==='agua'||k==='platano'){bebe=1.5;$('mo').innerHTML=G('translate(196 252) scale(.5)',COSA[k][1]);espera(()=>{if($('mo'))$('mo').innerHTML=''},1500)}
      if(k==='esterilla')$('em').innerHTML=P('M62 352H240L262 390H40Z','#c9b2ee')+L('M70 360H234','#e3d6f7',4);
      pinta();if(i<pide.length){if(n===3)di('¡Gracias! ¿Y ahora?');else espera(()=>{if(!hecho)dice()},700);return}
      $('rep')?.remove();di('¡Gracias! Ahora, a estirar.');Son.toca('magia');espera(estira,1300)});
    // Estirar: el monitor hace una postura y hay que elegir la misma
    let mon=null,ultima='cadera';
    const estira=()=>{$('bo').innerHTML=`<g transform="translate(306 366) scale(.24) translate(-448 -1062)" id="mt2">${atleta(3)}</g>`;$('ti').className='cosas pos';mon=$('mt2');nueva()};
    const nueva=()=>{let k;do k=uno(Object.keys(POSTURA));while(k===ultima);ultima=k;const p=P0(k);manos(mon,p.i,p.d);mon.setAttribute('transform',`translate(306 366) rotate(${p.r||0}) scale(.24 ${.24*(p.a||1)}) translate(-448 -1062)`);Son.toca('viste');
      // Los dos lados van siempre juntos, para que haya que mirar bien
      const lado=k==='izq'?'der':k==='der'?'izq':null,op=[k,...(lado?[lado]:[])];for(const x of az(Object.keys(POSTURA)))if(op.length<4&&!op.includes(x))op.push(x);
      di(pagina(ro,RO,`Estiramiento ${j+1} de ${EST}: ¡haz lo mismo!`));$('ti').innerHTML=az(op).map(x=>`<button data-e="${x}" aria-label="${P0(x).n}">${icoP(x)}${P0(x).n}</button>`).join('');let listo=false;
      $('ti').onclick=e=>{const b=e.target.closest('[data-e]');if(!b||listo||b.disabled)return;if(b.dataset.e!==k){fallos++;no(b);b.disabled=true;return di('Mira bien los brazos y hacia dónde se inclina.')}
        listo=true;obj=k;j++;da(1);Son.nota(min(7,j+1));di(uno(['¡Estira, estira!','¡Qué flexible!','Respira hondo…','¡Eso es!']));espera(j<EST?nueva:premio,1200)}};
    const premio=()=>{hecho=true;obj='arriba';feliz=1;pe.innerHTML=atleta(q);mon.innerHTML='';Son.toca('listo');espera(()=>Son.toca('timbre'),250);const[v,ms]=anima(q,['yuju','equipo','orgullo']);di('¡Energía al máximo! '+v);$('ti').innerHTML='';ro++;espera(()=>ro<RO?sig():fin(est3(fallos,n===3?1:0,n+1),premioSed()),max(2600,ms))};
    const f=T_=>{if(mio!==vivo()||!pe.isConnected)return;const dt=min(.05,(T_-(ult||T_))/1000);ult=T_;const p=P0(obj),v=min(1,dt*7);if(bebe>0)bebe-=dt;
      const D=bebe>0?[640,560]:p.d;for(const x of[0,1]){act.i[x]+=(p.i[x]-act.i[x])*v;act.d[x]+=(D[x]-act.d[x])*v}act.r+=((p.r||0)-act.r)*v;act.a+=((p.a||1)-act.a)*v;
      manos(pe,act.i,act.d);const y=feliz?abs(sin(T_/170))*34:0,s=1+(ener<1?.012*sin(T_/160):.006*sin(T_/420));
      pe.setAttribute('transform',`translate(150 ${366-y}) rotate(${(act.r+(feliz?sin(T_/170)*4:0)).toFixed(2)}) scale(.27 ${(.27*act.a*s).toFixed(4)}) translate(-448 -1062)`);
      const w=+$('en').getAttribute('width')||0,m=364*ener/TOT;$('en').setAttribute('width',(w+(m-w)*min(1,dt*5)).toFixed(1));$('en').setAttribute('fill',ener>=TOT?'#4fae62':'#f7c531');requestAnimationFrame(f)};requestAnimationFrame(f)};
  sig()}
/* ---------- premio por cuidarse: beber y estirar después de entrenar da 2 monedas más, dentro del límite del día ---------- */
const SED=2,sed=()=>{const m=hoy();return m.sed===m.dia},premioSed=()=>{const s=sed();delete hoy().sed;return s?SED:0};
const entrena=f=>(n,c,fin)=>f(n,c,(e,x)=>{const m=hoy();m.sed=m.dia;fin(e,x)});
/* ---------- la entrada ---------- */
const juegos=[
{id:'gim_rig',n:'Barras y anillas',ev:'gim',c:'#cfe6f3',t:'Toca en el momento justo para hacer dominadas y balancearte en las anillas al compás.',f:entrena(rig),vb:'-60 -78 120 96',ico:tubo('M-52-62H52','#ef8f95',8)+tubo('M-26-62V-28M26-62V-28','#5a5464',5)+[-26,26].map(x=>`<circle cx="${x}" cy="-10" r="17" fill="none" stroke="${tinta('#e6b27a')}" stroke-width="12"/><circle cx="${x}" cy="-10" r="17" fill="none" stroke="#e6b27a" stroke-width="7"/>`).join('')},
{id:'gim_pes',n:'Ordena las pesas',ev:'gim',c:'#fbd3de',t:'Las pesas están por el suelo. Ordénalas de la más ligera a la más pesada y busca las parejas.',f:entrena(pesas),vb:'-60 -74 120 84',ico:manc('#f58ab0',1)},
{id:'gim_car',n:'Cinta y bici',ev:'gim',c:'#d8efcf',t:'Un pie, el otro pie… ¡Mantén el paso y llega a la meta antes de que se acabe el tiempo!',f:entrena(carrera),vb:'-50 -60 100 72',ico:ZAPA('#3f9fe0')},
{id:'gim_agu',n:'Agua y estirar',ev:'gim',c:'#e3d6f7',t:'Después de entrenar hay que beber agua y estirar. Si acabas de entrenar, ¡2 monedas de bonus!',f:cuida,vb:'-50 -74 100 84',ico:vaso}];
const ROT={rig:[640,190],pes:[1092,408],car:[250,560],agu:[905,302]};
function hub(){return`<div class="hubS"><div class="pasv"><svg viewBox="0 0 1232 644" role="group" aria-label="Gimnasio"><image href="gimnasio.jpg" width="1232" height="644"/><text x="616" y="131" text-anchor="middle" font-size="52" font-weight="600" fill="#43203a">Gimnasio</text><g pointer-events="none">${ayuda().mu(1,480,632,.19)+ayuda().mu(0,610,636,.19)}</g>
${Object.values(OBJETOS).map(o=>`<rect data-g="gim_${o.juego}" class="rothub" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="#0000"/>`).join('')}${juegos.map(g=>{const[a,b]=ROT[g.id.slice(4)],W=g.n.length*10.5+28;return`<g data-g="${g.id}" class="rothub">${R(a-W/2,b-18,W,36,18,'#e5396f',3,'#fff')}<text x="${a}" y="${b+7}" text-anchor="middle" font-size="19" font-weight="600" fill="#fff">${g.n}</text></g>`}).join('')}
${sed()?`<g data-g="gim_agu" class="rothub">${P('M668 330H800Q812 330 812 342V398Q812 410 800 410H700L668 440L676 410H668Q656 410 656 398V342Q656 330 668 330Z','#fff',4,{l:'#43203a'})}<text x="734" y="364" text-anchor="middle" font-size="21" font-weight="600" fill="#43203a">¡Qué sed!</text><text x="734" y="392" text-anchor="middle" font-size="18" font-weight="600" fill="#e5396f">+${SED} monedas</text></g>`:''}</svg></div></div>
<div class="hubB hubG">${juegos.map(g=>`<button data-g="${g.id}" style="background:${g.c}">${pon('',g.ico,g.vb)}<b>${g.n}</b></button>`).join('')}</div>`}
return{ut:{atleta,manos,tubo,toque},n:'Gimnasio',juegos,hub,alAbrir:SUPERMERCADO.alAbrir,OBJETOS,SED,manc,rusa};
})();
RETOS.splice(14,0,{id:'gimnasio',t:'En la ciudad: entrena en el gimnasio',m:15,ev:'gim',ok:()=>1},{id:'gimcuatro',t:'Prueba los cuatro minijuegos del gimnasio',m:25,ev:'gim',dist:4,n:4});
