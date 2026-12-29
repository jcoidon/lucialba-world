// La farmacia: la entrada (farmacia.jpg) y sus cuatro misiones, por edades (ver `edades` en minijuegos.js).
// Cada misión recibe (edad 1 a 3, caja, fin, reto): reto.nivel va de 1 a 3 y sube solo al acertar tres retos seguidos.
const FARMACIA=(()=>{
const{espera,pon,uno,az,ayuda,edades}=Mini.ut,{arrastra,marcoC,no,din,cajon,suma,enBandeja,eu,al,cliente,anima}=SUPERMERCADO.ut,{eligeYpon}=PANADERIA.ut;
const marco=(c,a,b)=>marcoC(c,a,b,'far'),VB='-54 -90 108 96',dib=(g,k=1)=>pon('',k===1?g:G(`scale(${k})`,g),VB);
/* ---------- las zonas de la imagen, en píxeles de farmacia.jpg ---------- */
const ZONAS={
mostrador_caja:{n:'Mostrador y caja',x:915,y:380,w:245,h:92,juego:'cob'},
vitrina_botiquin:{n:'Vitrina del botiquín',x:648,y:462,w:284,h:126,juego:'ped'},
estante_frascos:{n:'Estante de frascos',x:566,y:221,w:374,h:180,juego:'ord'},
zona_bebe:{n:'Rincón del bebé',x:1030,y:185,w:160,h:216,juego:'beb'},
dispensador_agua:{n:'Dispensador de agua',x:322,y:318,w:64,h:154,juego:null},
};
/* ---------- productos: origen en el centro de la base, unos 90 x 80 ---------- */
const COL={rojo:'#e8505b',verde:'#5fbf76',azul:'#4f9fe0',amarillo:'#ffd23f',naranja:'#f7923a',rosa:'#f58ab0'};
const frasco=c=>P('M-24-42C-24-52-13-52-13-60H13C13-52 24-52 24-42V-6Q24 0 18 0H-18Q-24 0-24-6Z',c)+R(-17,-78,34,18,5,'#fffdf8',4)+R(-24,-36,48,24,2,'#fffdf8',3.5)+P('M0-34C8-24 6-16 0-16C-6-16-8-24 0-34Z',c,2.5)+L('M-17-46C-16-50-12-52-10-54','#fff',4,.6);
const bote=c=>R(-30,-54,60,54,10,c)+R(-34,-72,68,20,6,'#fffdf8',4)+L('M-20-69V-56M-8-69V-56M4-69V-56M16-69V-56','#d9cfc4',3)+C(0,-26,18,'#fffdf8',3.5)+T(0,-26,1.05,c,1.4);
const tubo=c=>P('M-26-74H26L18-18H-18Z',c)+R(-30,-82,60,11,3,cla(c,.35),4)+R(-15,-18,30,18,5,'#fffdf8',4)+P(corazon(0,-46,1),'#fffdf8',3);
const carita=(x,y,k=1)=>C(x,y,15*k,'#fcdcc3',3.5)+C(x-5*k,y-1,2*k,'#43203a',0)+C(x+5*k,y-1,2*k,'#43203a',0)+L(`M${x-4*k} ${y+5*k}Q${x} ${y+9*k} ${x+4*k} ${y+5*k}`,'#43203a',2);
// Nombre, dibujo y categoría
const COSA={
tirita:['Tiritas',G('rotate(-28 0 -36)',R(-44,-50,88,30,15,'#f3b98c')+R(-15,-50,30,30,3,'#fbe0c6',3)+[[-6,-41],[6,-41],[-6,-29],[6,-29]].map(([x,y])=>C(x,y,2.4,'#c98a5e',0)).join('')),'bot'],
termometro:['Termómetro',G('rotate(32 0 -38)',R(-10,-86,20,72,10,'#fffdf8')+R(-4,-62,8,50,4,'#e8505b',0)+C(0,-10,14,'#e8505b')+L('M4-74H9M4-64H9M4-54H9M4-44H9','#5a5464',2.5)),'bot'],
venda:['Venda',P('M4-10H46V0H-4Z','#fff6e6',4)+C(-8,-30,30,'#fff6e6')+C(-8,-30,18,'#fbe6cc',3)+C(-8,-30,7,'#e2c29c',3)+L('M34-10V0','#e8505b',4),'bot'],
algodon:['Algodón',R(-32,-46,64,46,8,'#bfe6f7')+[[-20,-52],[0,-60],[20,-52],[-10,-46],[11,-46]].map(([x,y])=>C(x,y,14,'#fff',3.5)).join('')+R(-32,-38,64,38,8,'#bfe6f7',4)+P(corazon(0,-18,.8),'#fff',0),'bot'],
gasas:['Gasas',R(-38,-58,76,58,6,'#8fd6cf')+R(-26,-48,52,38,3,'#fff',3)+L('M-14-46V-12M0-46V-12M14-46V-12M-24-38H24M-24-28H24M-24-18H24','#c9d6de',2.5),'bot'],
panuelos:['Pañuelos',P('M-16-44C-24-70-8-66-4-84C6-70 22-76 16-44Z','#fff',4)+R(-42,-46,84,46,7,'#c9b2ee')+E(0,-44,22,6,'#8a5cc2',3)+T(0,-20,1.2,'#fff',0),'bot'],
spray:['Espray de agua de mar',R(-18,-52,36,52,9,'#7cc8ee')+P('M-9-52V-66H9V-52Z','#fffdf8',4)+P('M-7-66L-3-86H3L7-66Z','#fffdf8',3.5)+L('M-10-26q5-7 10 0t10 0M-10-15q5-7 10 0t10 0','#fff',3.5)+L('M14-88L22-94M16-80H26M14-72L22-68','#7cc8ee',3.5),'bot'],
jrojo:['Jarabe rojo',frasco(COL.rojo),'jar'],jverde:['Jarabe verde',frasco(COL.verde),'jar'],jazul:['Jarabe azul',frasco(COL.azul),'jar'],
crosa:['Crema rosa',tubo(COL.rosa),'cre'],cverde:['Crema verde',tubo(COL.verde),'cre'],cazul:['Crema azul',tubo(COL.azul),'cre'],
vnaranja:['Vitaminas naranjas',bote(COL.naranja),'vit'],vverde:['Vitaminas verdes',bote(COL.verde),'vit'],vamarilla:['Vitaminas amarillas',bote(COL.amarillo),'vit'],
cremab:['Crema de pañal',R(-34,-44,68,44,10,'#fbe9a9')+R(-38,-60,76,18,6,'#fffdf8',4)+carita(0,-21),'beb'],
toallitas:['Toallitas',P('M-16-40C-22-60-8-58-4-74C8-62 18-64 14-40Z','#fff',4)+P('M-46-8C-50-36-42-42 0-42C42-42 50-36 46-8C46 0-46 0-46-8Z','#8fd6e6')+R(-22,-42,44,11,5,'#fffdf8',3.5)+carita(0,-15,.72),'beb'],
biberon:['Biberón',G('scale(.6)',BIBE()),'beb'],
panales:['Pañales',P('M-44-52C-20-44 20-44 44-52V-32C28-30 22-14 20-4C10 2-10 2-20-4C-22-14-28-30-44-32Z','#fffdf8')+R(-44,-50,16,13,4,'#8fd6cf',3)+R(28,-50,16,13,4,'#8fd6cf',3)+T(0,-26,1.1,'#f7c531',1.4),'beb'],
chupete:['Chupete',[[tinta('#8fd6cf'),11],['#8fd6cf',5]].map(([k,w])=>`<circle cx="0" cy="-16" r="14" fill="none" stroke="${k}" stroke-width="${w}"/>`).join('')+P('M-34-42C-34-56 34-56 34-42C34-28-34-28-34-42Z','#f58ab0')+P('M-11-52C-18-84 18-84 11-52Z','#ffe2b0',4),'beb'],
sonajero:['Sonajero',G('rotate(24 0 -40)',R(-6,-44,12,40,6,'#f7c531')+C(0,-2,9,'#8fd6cf',4)+C(0,-60,25,'#c9b2ee')+T(0,-60,1.4,'#fff',0)),'beb'],
gel:['Gel de baño',P('M-6-62V-78H20V-70H8V-62Z','#fffdf8',4)+R(-24,-62,48,62,12,'#f9b6cb')+C(-6,-26,9,'#fff',3)+C(8,-34,6,'#fff',3)+C(7,-18,5,'#fff',3),'beb'],
};
const nom=k=>COSA[k][0],dd=k=>dib(COSA[k][1]),TODO=Object.keys(COSA),BEBE=TODO.filter(k=>COSA[k][2]==='beb'),MAYOR=TODO.filter(k=>COSA[k][2]!=='beb');
const CATE={bot:['Botiquín','tirita'],beb:['Cuidado del bebé','biberon'],jar:['Jarabes','jrojo'],cre:['Cremas','crosa'],vit:['Vitaminas','vnaranja']};
/* ---------- piezas comunes ---------- */
const bebe=()=>G('translate(0 0) scale(.42) translate(-448 -1062)',capas({edad:'bebe',cr:1,piel:'#fcdcc3',cara:['risa','#96502f'],bb:{...BB0,mouth:{...BB0.mouth,id:'risa'}}},false));
// Quien viene a comprar: 0 a 4, de la familia; 'bb', el bebé
const quien=(q,t)=>q==='bb'?`<div class="cliente"><svg viewBox="-125 -262 250 240" aria-hidden="true">${bebe()}</svg><div class="boca" id="bo">${t}</div></div>`:cliente(q,t);
const pag=(ro,nv,t)=>`<small>Nivel ${nv} · ${ro+1} de ${RO}</small> ${t}`,RO=3;
const reloj=s=>`<div class="reloj" id="re"><i style="animation-duration:${s}s"></i></div>`;
// Tres retos seguidos. ronda(número, nivel, acaba); acaba(sin fallos, letrero, mensaje, quién habla) pasa al siguiente
function tanda(ronda,fin,reto,bono=0){let ro=0,ok=0;const sig=()=>ronda(ro,reto.nivel,(limpio,di,t,q)=>{const sube=reto.acaba(limpio);if(limpio)ok++;Son.toca(sube?'reto':'magia');
    const[v,ms]=anima(q==='bb'?null:q);di(sube?`${t} <b class="sube">${sube}</b>`:`${t} ${v}`);ro++;espera(()=>ro<RO?sig():fin(Math.max(1,ok),ok===RO?bono:0),ms+(sube?500:0))});sig()}
// Balda con reloj: si se acaba el tiempo no se pierde nada, pero ese reto ya no cuenta como perfecto
const conReloj=($,s,tarde)=>{const r=$('re');espera(()=>{if(r?.isConnected&&!r.dataset.fin){r.hidden=true;tarde()}},s*1000)},para=$=>{const r=$('re');if(r){r.dataset.fin=1;r.firstChild.style.animationPlayState='paused'}};
const TARDE='¡Se acabó el tiempo! Termina con calma.';
/* ---------- 1. el pedido del cliente ---------- */
const NECES=[
{t:'Me he hecho un rasguño.',k:['tirita','gasas','algodon','venda','cverde']},
{t:'Creo que tengo fiebre.',k:['termometro','panuelos','jrojo','jazul']},
{t:'¡Achís! Estoy resfriado.',f:'¡Achís! Estoy resfriada.',k:['panuelos','spray','jverde','termometro']},
{t:'Quiero crecer fuerte.',k:['vnaranja','vverde','vamarilla']},
{t:'¡Gu, gu! Es para el bebé.',k:['cremab','toallitas','biberon','panales','chupete'],bb:1},
];
const CHICAS=[0,2,4];
function pedido(e,c,fin,reto){const gente=az([0,1,2,3,4]),ne=az(NECES);
  tanda((ro,nv,acaba)=>{const N=ne[ro],q=N.bb?'bb':gente[ro],frase=N.f&&CHICAS.includes(q)?N.f:N.t;let mal=false,hecho=false;const falla=z=>{mal=true;no(z)};
    // Artículos del pedido: primero lo que pide el cliente y luego, si hacen falta más, de cualquier estante
    const cuantos=e===1?[2,2,3][nv-1]:e===2?[3,4,4][nv-1]:[4,5,6][nv-1],prop=e===1?N.k:[...az(N.k).slice(0,3),...az(TODO).filter(k=>!N.k.includes(k))];
    const pide=Object.fromEntries(prop.slice(0,cuantos).map(k=>[k,e===3?al(1,nv===1?2:3):1])),ks=Object.keys(pide),llevo=[];
    // En la bandeja, además de lo pedido, cosas que se parecen: el mismo frasco en otro color
    const parec=e===1?[]:TODO.filter(k=>!ks.includes(k)&&ks.some(x=>COSA[x][2]===COSA[k][2]&&'jar cre vit'.includes(COSA[k][2]))),TOT=e===1?[4,6,6][nv-1]:[6,8,9][nv-1],ofe=az([...new Set([...ks,...az(parec),...az(TODO)])].filter(k=>e>1||ks.includes(k)||!N.k.includes(k)).slice(0,TOT));
    const S=[75,80,85][nv-1],nota=()=>`<div class="receta ${e===1?'dibus':''}">${ks.map(k=>`<span class="${llevo.filter(x=>x===k).length>=pide[k]&&e<3?'ya':''}">${e===1||e===2&&nv===1?dd(k):''}${e===3?`<b>${pide[k]} ×</b> `:''}${nom(k)}</span>`).join('')}</div>`;
    const{$,di}=marco(c,`${e===3?reloj(S):''}${quien(q,`${frase}<div id="no">${nota()}</div>`)}<div class="papel" data-z="1" id="ca" aria-label="Bolsa de papel"></div>`,`<div class="vitri far3" style="--c:${e===1&&ofe.length>4?3:Math.min(5,Math.ceil(ofe.length/2))}">${ofe.map(k=>`<button data-d="${k}" aria-label="${nom(k)}">${dd(k)}${e===1?nom(k):''}</button>`).join('')}</div>${e===3?'<button class="darv" id="dar">¡Pedido listo!</button>':''}`);
    if(N.bb)Son.toca('gugu');
    const ver=()=>{$('ca').innerHTML=llevo.length?llevo.map((k,i)=>`<button data-q="${i}" ${e<3?'disabled':''} aria-label="${e<3?'':'Quitar: '}${nom(k)}">${dd(k)}</button>`).join(''):'<span>Bolsa de papel</span>';$('no').innerHTML=nota()};ver();
    di(pag(ro,nv,e===1?'Pon en la bolsa lo que necesita.':e===2?'Lee la receta y fíjate en el color.':'Cantidades exactas, ¡y ojo al reloj!'));
    const lista=()=>{hecho=true;para($);$('bo').innerHTML='<b>¡Muchas gracias!</b>';acaba(!mal,di,'¡Pedido perfecto!',q)};
    if(e===3)conReloj($,S,()=>{if(!hecho){mal=true;Son.toca('timbre');di(TARDE)}});
    arrastra(c,b=>{if(hecho)return;const k=b.dataset.d;
      if(e===3){if(llevo.length>=20)return no($('ca'));llevo.push(k);Son.toca('plop');return ver()}
      if(!pide[k]){falla(b);return di(`${nom(k)}: eso no lo ha pedido.`)}
      if(llevo.includes(k)){no(b);return di(`${nom(k)}: ya está en la bolsa.`)}
      llevo.push(k);Son.toca('plop');ver();di('¡Eso es!');if(llevo.length===ks.length)lista()});
    if(e===3){$('ca').onclick=ev=>{const b=ev.target.closest('[data-q]');if(b&&!hecho){llevo.splice(+b.dataset.q,1);Son.toca('tic');ver()}};
      $('dar').onclick=()=>{if(hecho)return;const hay=k=>llevo.filter(x=>x===k).length,sobra=llevo.find(k=>hay(k)>(pide[k]||0)),falta=ks.find(k=>hay(k)<pide[k]);if(!sobra&&!falta)return lista();
        falla($('ca'));di(!llevo.length?'La bolsa está vacía.':sobra?`Sobra algo: ${nom(sobra).toLowerCase()}`:`Falta algo: ${nom(falta).toLowerCase()}`)}}
  },fin,reto)}
/* ---------- 2. la caja: contar, pagar justo y dar el cambio ---------- */
const cent=l=>Math.round(suma(l)*100),euc=v=>eu(v/100).replace(' ','\u00a0');
function cobra(e,c,fin,reto){const gente=az([0,1,2,3,4]);let antes=0;
  tanda((ro,nv,acaba)=>{let mal=false,hecho=false;const falla=z=>{mal=true;no(z)},bien=(di,t)=>{hecho=true;Son.toca('compra');acaba(!mal,di,t,gente[ro])};
    // Botones con respuestas; al acertar sigue `f`
    const pregunta=(op,ok,txt,di,pista,f)=>{$c('cb').innerHTML=`<div class="opc">${op.map(v=>`<button data-r="${v}">${txt(v)}</button>`).join('')}</div>`;let ya=false;$c('cb').onclick=ev=>{const b=ev.target.closest('[data-r]');if(!b||ya||b.disabled)return;if(+b.dataset.r!==ok){falla(b);b.disabled=true;return di(pista)}ya=true;b.classList.add('bien');f()}},$c=i=>c.querySelector('#'+i);
    if(e===1){let t;do t=nv===1?al(1,3):nv===2?al(2,6):al(5,10);while(t===antes);antes=t;const ks=az(MAYOR).slice(0,nv===3?2:1),a=nv===3?al(2,t-2):t,l=Array.from({length:t},(_,i)=>i<a?ks[0]:ks[1]);
      const{$,di}=marco(c,`<div class="pant tot">Artículos<b id="to">?</b></div><div class="mostr">${l.map((k,i)=>`<button data-n="${i}" aria-label="${nom(k)}">${dd(k)}</button>`).join('')}</div>`,'');di(pag(ro,nv,nv===3?'¿Cuántas cosas hay en total?':'¿Cuántas cosas compra?'));
      // Al tocar cada cosa se marca, para contar sin perderse
      let van=0;c.querySelector('.mostr').onclick=ev=>{const b=ev.target.closest('[data-n]');if(!b||hecho||b.dataset.v)return;b.dataset.v=++van;Son.nota(Math.min(7,van-1))};
      const op=new Set(nv===1?[1,2,3]:[t]);while(op.size<(nv===3?4:3)){const v=t+uno([-2,-1,1,2]);if(v>0)op.add(v)}
      return pregunta([...op].sort((x,y)=>x-y),t,v=>v,di,'Casi. Toca las cosas una a una para contarlas.',()=>{$('to').textContent=t;bien(di,'¡Bien contado!')})}
    const N=e===2?[2,3,3][nv-1]:[2,2,3][nv-1],ks=az(TODO.filter(k=>COSA[k][2]!=='vit')).slice(0,N),dto=e===3&&nv>1,pr={};
    if(e===2){const[a,b,tope]=[[2,6,12],[2,8,20],[4,15,40]][nv-1];do ks.forEach(k=>pr[k]=al(a,b)*100);while(ks.reduce((s,k)=>s+pr[k],0)>tope*100)}
    else{ks.forEach(k=>pr[k]=nv<3?al(1,7)*100+50:al(10,59)*10);if(dto){ks[0]=uno(TODO.filter(k=>COSA[k][2]==='vit'));pr[ks[0]]=nv===2?uno([500,1000,1500]):uno([250,350,450,750,850])}az(ks)}
    const lleno=ks.reduce((s,k)=>s+pr[k],0),reb=dto?pr[ks[0]]/5:0,t=lleno-reb,ticket=`${dto?'<b class="oferta">¡Hoy, 20 % menos en vitaminas!</b>':''}<div class="pant"><ol>${(dto?[...ks].reverse():ks).map(k=>`<li>${dd(k)}<span>${nom(k)}</span><b>${euc(pr[k])}</b></li>`).join('')}</ol><div id="to"></div></div>`;
    const m=[],monto=(di,vs,meta,boton,frase,corto,largo,f)=>{const ver=()=>c.querySelector('#ba').innerHTML=enBandeja(m,frase);ver();
      arrastra(c,b=>{if(hecho)return;if(m.length>=14)return no($c('ba'));m.push(+b.dataset.d);Son.toca('pop');ver()});$c('ba').onclick=ev=>{const b=ev.target.closest('[data-q]');if(b&&!hecho){m.splice(+b.dataset.q,1);Son.toca('tic');ver()}};
      $c('dar').onclick=()=>{if(hecho)return;const s=cent(m);if(s===meta)return f();falla($c('ba'));di(!s?'Pon el dinero en la bandeja.':s<meta?corto:largo)}};
    if(e===2){const{di}=marco(c,`${ticket}<div class="bandeja" data-z="1" id="ba"></div>`,cajon(nv===3?[1,2,5,10,20]:[1,2,5,10])+'<button class="darv" id="dar">Pagar</button>');di(pag(ro,nv,'Suma los precios y paga con el dinero justo.'));
      return monto(di,0,t,'Pagar','Pon aquí el dinero','Falta un poco. Suma otra vez los precios.','Es demasiado. Quita algo de la bandeja.',()=>{$c('to').innerHTML=`<p>Total: ${euc(t)}</p>`;bien(di,'¡Pago exacto!')})}
    // Reto: primero el total, con céntimos y descuento, y luego la vuelta
    const{di}=marco(c,ticket,'');di(pag(ro,nv,dto?'Quita el 20 % a las vitaminas y suma todo.':'Suma los precios con céntimos.'));
    const op=new Set([t]);if(dto)op.add(lleno);while(op.size<4){const v=t+uno(nv===3?[-100,-50,-10,10,50,100]:[-150,-100,-50,50,100,150]);if(v>0)op.add(v)}
    pregunta(az([...op]),t,euc,di,dto?`El 20 % es la quinta parte: divide ${euc(pr[ks[0]])} entre 5 y réstaselo.`:'Casi. Suma primero los euros y luego los céntimos.',()=>{Son.toca('compra');di('¡Ese es el total! Ahora, la vuelta.');
      espera(()=>{const con=[1000,2000,5000].find(v=>v>t),q=gente[ro],{di}=marco(c,`${quien(q,`Son <b>${euc(t)}</b> y te doy <b>${euc(con)}</b><span class="doy">${din(con/100)}</span>`)}<div class="bandeja" data-z="1" id="ba"></div>`,`${cajon(nv===3?[.1,.2,.5,1,2,5,10,20]:[.5,1,2,5,10,20])}<button class="darv" id="dar">Dar la vuelta</button>`);di(pag(ro,nv,'¿Cuánto le devuelves?'));
        monto(di,0,con-t,'','Pon aquí la vuelta',`Falta un poco. Cuenta desde ${euc(t)} hasta ${euc(con)}.`,'Es demasiado. Quita algo de la bandeja.',()=>{$c('bo').innerHTML='<b>¡Gracias!</b>';bien(di,'¡Vuelta exacta!')})},1300)})
  },fin,reto)}
/* ---------- 3. los estantes ---------- */
const HIERBAS=['Anís','Azahar','Boldo','Caléndula','Eucalipto','Hinojo','Jengibre','Lavanda','Manzanilla','Melisa','Menta','Miel','Romero','Salvia','Tila','Tomillo'],MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],TARRO=[frasco,bote,tubo];
function ordena(e,c,fin,reto){tanda((ro,nv,acaba)=>{let mal=false;if(e===3)return enFila(ro,nv,acaba);
    let baldas,l; // baldas: [clave, letrero, dibujo]; l: [clave, nombre, dibujo, tamaño]
    if(e===1&&nv===2){const f=uno(TARRO),k=uno(Object.values(COL)),TA=[['p','Pequeños',.5],['m','Medianos',.75],['g','Grandes',1.05]];baldas=TA.map(([a,n,z])=>[a,n,dib(f(k),z)]);l=TA.flatMap(([a,n,z])=>[0,1].map(()=>[a,n,f(k),z]))}
    else if(e===1){const cs=az(['rojo','verde','azul','amarillo']).slice(0,nv===1?3:4);baldas=cs.map(k=>[k,k[0].toUpperCase()+k.slice(1),`<i class="gota" style="--k:${COL[k]}"></i>`]);l=cs.flatMap(k=>az(TARRO).slice(0,2).map(f=>[k,`Frasco ${k}`,f(COL[k]),1]))}
    else{const cs=nv===3?['bot','beb','jar','cre']:['bot','beb','jc'],de=k=>TODO.filter(x=>k==='jc'?'jar cre'.includes(COSA[x][2]):COSA[x][2]===k);baldas=az(cs).map(k=>k==='jc'?[k,'Jarabes y cremas',dd('jverde')]:[k,CATE[k][0],dd(CATE[k][1])]);l=cs.flatMap(k=>az(de(k)).slice(0,nv===1?2:3).map(x=>[k,nom(x),COSA[x][1],1]))}
    l=az(l);let q=l.length;
    const{$,di}=marco(c,`<div class="baldas" style="--c:${baldas.length===4?2:1}">${baldas.map(([k,n,d])=>`<div class="balda" data-z="${k}" aria-label="Balda: ${n}"><b>${d}${n}</b><div id="t${k}"></div></div>`).join('')}</div>`,`<div class="cinta mad">${l.map(([,n,g,z],i)=>`<button data-d="${i}" aria-label="${n}">${dib(g,z)}</button>`).join('')}</div>`);
    di(pag(ro,nv,e===2?'Cada cosa en la balda de su grupo.':nv===2?'Ordena por tamaño: pequeños, medianos y grandes.':'Pon cada frasco en la balda de su color.'));
    eligeYpon(c,(b,z)=>{const[k,n,g,t]=l[+b.dataset.d];if(z.dataset.z!==k){mal=true;no(z);return di(e===2?`${n}: ese no es su grupo. ¡Prueba en otra balda!`:nv===2?'Mira bien el tamaño. ¡Prueba en otra balda!':'Mira bien el color. ¡Prueba en otra balda!')}
      b.disabled=true;b.style.visibility='hidden';$('t'+k).insertAdjacentHTML('beforeend',`<i class="pop">${dib(g,t)}</i>`);Son.toca('suelta');q--;di('¡En su sitio!');if(!q)acaba(!mal,di,'¡Qué ordenado está todo!')},b=>di(`${e===2?l[+b.dataset.d][1]+': ¿':'¿'}en qué balda va?`))
  },fin,reto);
  // Reto: por caducidad (lo que antes caduca, delante) o por orden alfabético, con reloj. En el nivel 3, dos baldas a la vez
  function enFila(ro,nv,acaba){let mal=false,hecho=false;const doble=nv===3,abc=!doble&&ro%2===1,N=[4,5,3][nv-1],S=[60,65,75][nv-1],A=new Date().getFullYear()+1;
    const CAD=TODO.filter(k=>!['termometro','chupete','sonajero','biberon'].includes(k)),fechas=n=>{const s=new Set();if(doble){const m=al(0,11);while(s.size<2)s.add((A*12+m)*31+al(1,28));while(s.size<n)s.add((A*12+al(0,11))*31+al(1,28))}else while(s.size<n)s.add((A*12+al(0,nv===1?11:23))*31);return[...s].sort((a,b)=>a-b)};
    const pinta=v=>{const d=v%31,m=(v-d)/31;return`${d?d+' ':''}${MES[m%12]} ${Math.floor(m/12)}`};
    let filas,l;
    if(abc){const ps=az(HIERBAS).slice(0,N);if(nv===2){const par=uno([['Manzanilla','Menta'],['Melisa','Menta'],['Tila','Tomillo'],['Anís','Azahar']]);ps.splice(0,N,...par,...az(HIERBAS.filter(x=>!par.includes(x))).slice(0,N-2))}ps.sort((a,b)=>a.localeCompare(b,'es'));filas=[['x','De la A a la Z']];l=ps.map((t,o)=>({f:'x',o,t,g:uno(TARRO)(uno(Object.values(COL)))}))}
    else{const cs=doble?az(['bot','beb','jar']).slice(0,2):['x'];filas=cs.map(k=>[k,k==='x'?'':CATE[k][0]]);l=cs.flatMap(k=>{const ks=az(k==='x'?CAD:CAD.filter(x=>COSA[x][2]===k));return fechas(N).map((v,o)=>({f:k,o,t:pinta(v),g:COSA[ks[o]][1]}))})}
    l=az(l);let q=l.length;
    const{$,di}=marco(c,`${reloj(S)}${filas.map(([k,n])=>`<div class="filaF"><p><span>${abc?'A':doble?'← Antes':'← Caduca antes'}</span><b>${abc?'':n}</b><span>${abc?'Z':doble?'Después →':'Caduca después →'}</span></p><div style="--c:${N}">${Array.from({length:N},(_,i)=>`<div data-z="${k}${i}" aria-label="Hueco ${i+1}${n?', '+n:''}"></div>`).join('')}</div></div>`).join('')}`,`<div class="cinta mad">${l.map((x,i)=>`<button data-d="${i}" aria-label="${x.t}">${dib(x.g)}${x.t}</button>`).join('')}</div>`);
    di(pag(ro,nv,abc?'Coloca los frascos por orden alfabético.':doble?'Cada cosa en su balda, y lo que antes caduca, delante.':'Lo que antes caduca va delante, a la izquierda.'));conReloj($,S,()=>{if(!hecho){mal=true;Son.toca('timbre');di(TARDE)}});
    eligeYpon(c,(b,z)=>{const x=l[+b.dataset.d],f=z.dataset.z.slice(0,-1),h=+z.dataset.z.at(-1);if(z.firstChild)return no(z);
      if(f!==x.f||h!==x.o){mal=true;no(z);return di(f!==x.f?'Esa no es su balda.':abc?`${x.t} va ${h>x.o?'antes':'después'}.`:h>x.o?'Ese caduca antes: va más a la izquierda.':'Ese caduca después: va más a la derecha.')}
      b.disabled=true;b.style.visibility='hidden';z.innerHTML=dib(x.g)+`<small>${x.t}</small>`;z.firstChild.classList.add('pop');Son.toca('suelta');q--;di('¡En su sitio!');if(!q){hecho=true;para($);acaba(!mal,di,'¡Estante perfecto!')}},b=>di(`${l[+b.dataset.d].t}: ¿en qué hueco va?`))}}
/* ---------- 4. la cesta del bebé ---------- */
const BONO=3;
function cesta(e,c,fin,reto){tanda((ro,nv,acaba)=>{let i=0,mal=false,hecho=false,visto=true,vez=0;
    // Pequeños: en cualquier orden. Medio: en orden (en el nivel 3 se esconde). Reto: de memoria
    const num=[[3,3,4],[3,4,4],[4,5,6]][e-1][nv-1],base=['cremab','toallitas','biberon'],pide=ro===0&&num===3?az(base):az(ro===0?[...base,...az(BEBE.filter(k=>!base.includes(k))).slice(0,num-3)]:BEBE).slice(0,num);
    const memo=e===3||e===2&&nv===3,ofe=az([...pide,...az([...BEBE,'jrojo','tirita']).filter(k=>!pide.includes(k))].slice(0,e===1?[4,6,6][nv-1]:e===2?6:8)),llevo=new Set();
    const nota=()=>visto||hecho?`<div class="icos">${pide.map((k,j)=>`<span class="${llevo.has(k)?'ya':''}">${dd(k)}${e>1?`<b>${j+1}</b>`:''}</span>`).join('')}</div>`:'<button class="repi" id="rep">Mirar otra vez</button>';
    const{$,di}=marco(c,`${quien('bb',nota())}<div class="cestaP" data-z="1" id="ce"><span>La cesta del bebé</span></div>`,`<div class="vitri far3" style="--c:${e===1&&ofe.length>4?3:Math.min(5,Math.ceil(ofe.length/2))}">${ofe.map(k=>`<button data-d="${k}" aria-label="${nom(k)}">${dd(k)}${e===1?nom(k):''}</button>`).join('')}</div>`),bb=c.querySelector('.cliente>svg'),salta=k=>{bb.classList.remove('salta','fiesta');bb.getBoundingClientRect();bb.classList.add(k)};
    const ver=()=>$('bo').innerHTML=nota(),ensena=ms=>{const v=++vez;visto=true;ver();if(memo)espera(()=>{if(v===vez&&!hecho){visto=false;ver();di('¿Qué pedía el bebé? Acuérdate del orden.')}},ms)};ensena(2500+num*900);Son.toca('gugu');
    di(pag(ro,nv,e===1?'Pon en la cesta lo que pide el bebé.':memo?'¡Apréndete lo que pide y ponlo en orden!':'Pon las cosas en orden: 1, 2, 3…'));
    $('bo').onclick=ev=>{if(ev.target.closest('#rep')&&!hecho){mal=true;Son.toca('tic');ensena(3500)}};
    arrastra(c,b=>{if(hecho)return;const k=b.dataset.d;if(e===1?!pide.includes(k)||llevo.has(k):k!==pide[i]){mal=true;no(b);return di(llevo.has(k)?`${nom(k)}: ya está en la cesta.`:pide.includes(k)&&!memo?'Eso va después. Mira los números.':memo?'Eso no toca ahora. ¿Qué iba antes?':`${nom(k)}: eso no lo pide el bebé.`)}
      i++;llevo.add(k);b.disabled=true;b.style.opacity=.3;$('ce').querySelector('span')?.remove();$('ce').insertAdjacentHTML('beforeend',dd(k));Son.toca('plop');salta('salta');ver();
      if(i<num)return di('¡Muy bien!');hecho=true;ver();salta('fiesta');Son.toca('risita');$('bo').innerHTML=`<b>¡Gu, gu!</b> <svg viewBox="-20 -18 40 36" class="cora" aria-hidden="true">${P(corazon(0,0,1.2),'#e5396f',3)}</svg>`;espera(()=>acaba(!mal,di,'¡El bebé está feliz!','bb'),500)})
  },fin,reto,BONO)}
/* ---------- la entrada ---------- */
const juegos=[
{id:'far_ped',n:'El pedido',ev:'far',c:'#fbd3de',f:pedido,vb:'-60 -92 120 100',ico:G('translate(-20 0) scale(.9)',COSA.jrojo[1])+G('translate(20 6) scale(.8)',COSA.tirita[1]),t:['Mira lo que necesita el cliente y ponlo en la bolsa.','Lee la receta y busca cada cosa. ¡Fíjate en el color del frasco!','Prepara los pedidos con la cantidad exacta antes de que acabe el reloj.']},
{id:'far_cob',n:'Cobra en la caja',ev:'far',c:'#cfe6f3',f:cobra,vb:'-40 -40 80 80',ico:din(1).replace(/<\/?svg[^>]*>/g,''),t:['Cuenta cuántas cosas compra y toca el número.','Suma los precios y paga con el dinero justo.','Suma con céntimos y descuentos, y devuelve la vuelta exacta.']},
{id:'far_ord',n:'Ordena estantes',ev:'far',c:'#d8efcf',f:ordena,vb:'-64 -84 128 96',ico:G('translate(-34 0) scale(.72)',frasco(COL.verde))+G('translate(4 0) scale(.72)',bote(COL.naranja))+G('translate(42 0) scale(.72)',tubo(COL.rosa))+R(-64,0,128,9,3,'#c98f62',3),t:['Pon cada frasco en su balda, por colores o por tamaños.','Agrupa las cosas: botiquín, bebé, jarabes y cremas.','Ordena por fecha de caducidad o por el abecedario, ¡con reloj!']},
{id:'far_beb',n:'La cesta del bebé',ev:'far',c:'#fbe9a9',f:cesta,vb:'-54 -92 108 100',ico:COSA.biberon[1],t:[`Prepara la cesta con lo que pide el bebé. Si no fallas, ¡${BONO} monedas de bonus!`,`Pon las cosas en el orden que pide el bebé. Si no fallas, ¡${BONO} monedas de bonus!`,`Memoriza lo que pide el bebé y ponlo en orden. Si no fallas, ¡${BONO} monedas de bonus!`]},
].map(g=>({...g,edades:1}));
const ROT={ped:[790,612],cob:[1050,362],ord:[752,204],beb:[1108,166]};
function hub(){return`${edades()}<div class="hubS"><div class="pasv"><svg viewBox="0 0 1232 644" role="group" aria-label="Farmacia"><image href="farmacia.jpg" width="1232" height="644"/><text x="616" y="131" text-anchor="middle" font-size="52" font-weight="600" fill="#43203a">Farmacia</text><g pointer-events="none">${ayuda().mu(2,440,628,.2)+ayuda().mu(0,535,634,.19)}</g><g id="vaso" pointer-events="none"></g>
${Object.values(ZONAS).map(o=>`<rect ${o.juego?`data-g="far_${o.juego}"`:'data-agua="1" role="button" tabindex="0" aria-label="Dispensador de agua"'} class="rothub" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="#0000"/>`).join('')}${juegos.map(g=>{const[a,b]=ROT[g.id.slice(4)],W=g.n.length*10.5+28;return`<g data-g="${g.id}" class="rothub">${R(a-W/2,b-18,W,36,18,'#e5396f',3,'#fff')}<text x="${a}" y="${b+7}" text-anchor="middle" font-size="19" font-weight="600" fill="#fff">${g.n}</text></g>`}).join('')}</svg></div></div>
<div class="hubB hubG">${juegos.map(g=>`<button data-g="${g.id}" style="background:${g.c}">${pon('',g.ico,g.vb)}<b>${g.n}</b></button>`).join('')}</div>`}
// El dispensador no da monedas: sirve un vaso de agua a quien espera
const VASO=P('M-22-62H22L16 0H-16Z','#eaf7fd')+F('M-18-44H18L14-4H-14Z','#7cc8ee')+L('M-10-38L-8-12','#fff',4,.8);
function agua(c){const v=c.querySelector('#vaso');if(!v||v.innerHTML)return;Son.toca('agua');v.innerHTML=G('translate(356 452) scale(.55)',VASO);
  espera(()=>{const[t]=anima(0,['fresca','yuju']);v.innerHTML=G('translate(596 560) scale(.55)',VASO)+R(440,360,196,44,18,'#fff',3.5,'#43203a')+`<text x="538" y="388" text-anchor="middle" font-size="19" font-weight="600" fill="#43203a">¡Qué fresquita!</text>`},1500);espera(()=>v.innerHTML='',4300)}
function alAbrir(c){SUPERMERCADO.alAbrir(c);const z=c.querySelector('[data-agua]');z.onclick=()=>agua(c);z.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();agua(c)}}}
return{ut:{tanda,pag,reloj,conReloj,para,TARDE},n:'Farmacia',juegos,hub,alAbrir,ZONAS,BONO,COSA};
})();
RETOS.splice(16,0,{id:'farmacia',t:'En la ciudad: juega a una misión de la farmacia',m:15,ev:'far',ok:()=>1},{id:'farcuatro',t:'Prueba las cuatro misiones de la farmacia',m:25,ev:'far',dist:4,n:4});
