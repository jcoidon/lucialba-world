// La panadería: la entrada (panaderia.jpg) y sus cinco misiones. El arrastre, el dinero y los clientes son los de cajas.js.
const PANADERIA=(()=>{
const{espera,pon,uno,az,ayuda,hoy}=Mini.ut,{arrastra,marcoC,no,din,cajon,suma,enBandeja,eu,al,pagina,cliente,anima}=SUPERMERCADO.ut;
/* ---------- dulces: origen en el centro de la base, unos 90 x 75 ---------- */
const MASA='#e9a95c',virut=(ps)=>ps.map(([x,y],i)=>L(`M${x-3} ${y}l6 ${i%2?3:-3}`,['#fff','#ffe27a','#8fd6cf','#c9b2ee'][i%4],4)).join('');
const donut=(c)=>E(0,-28,42,28,MASA)+P('M-38-32C-40-62 40-62 38-32C32-20 24-30 16-20C8-14 0-24-10-18C-20-14-30-22-38-32Z',c,3.5)+virut([[-24,-38],[-10,-46],[10,-45],[25,-38],[-16,-28],[18,-29]])+E(0,-34,11,6,'#fff6e6',4);
const macaron=c=>P('M-36-34C-36-64 36-64 36-34Z',c)+P('M-36-20C-36 4 36 4 36-20Z',c)+R(-34,-37,68,18,8,'#fff6e6',4)+E(-12,-50,8,3,cla(c,.5),0);
const DULCE={
croissant:['Cruasán',P('M-46-8C-50-40-24-58 0-58C24-58 50-40 46-8C38-2 28-8 26-18C18-26-18-26-26-18C-28-8-38-2-46-8Z',MASA)+L('M-26-18L-34-44M-10-24L-14-56M10-24L14-56M26-18L34-44',osc(MASA,.25),4)],
donutR:['Dónut rosa',donut('#f58ab0')],donutC:['Dónut de choco',donut('#7a4630')],
cupcake:['Cupcake',P('M-28-34H28L20 0H-20Z','#8fd6cf')+L('M-14-32L-10-3M0-32V-3M14-32L10-3',osc('#8fd6cf',.25),3)+P('M-34-34C-40-50-24-54-20-54C-18-70 18-70 20-54C24-54 40-50 34-34Z','#ffd0dd')+C(0,-70,8,'#e23b4e',3)],
caracola:['Caracola',E(0,-27,42,27,MASA)+L('M-28-26C-26-48 28-48 26-26C24-10-14-10-14-26C-14-36 12-36 10-26',osc(MASA,.35),5)+L('M-30-16L-18-42M-6-10L10-46M18-12L32-34','#fff',4,.9)],
petisu:['Petisú',P('M-46-14C-50-34-38-40 0-40C38-40 50-34 46-14C40 0-40 0-46-14Z',MASA)+P('M-40-26C-40-46 40-46 40-26C30-18 20-28 8-20C-4-16-14-28-24-20C-32-18-38-20-40-26Z','#6b3a28',3.5)+L('M-22-36L-14-28M0-38L8-30M20-36L28-28','#e9c9a0',3)],
tartaleta:['Tartaleta',P('M-42-26H42L32 0H-32Z','#d99a50')+E(0,-28,42,12,'#fff3c4')+[[-22,-36],[0,-42],[22,-36]].map(([x,y])=>G(`translate(${x} ${y+14}) scale(.5)`,NUEVOS.fresa[1])).join('')],
macaron:['Macaron',macaron('#c9b2ee')],
};
const HORNEA={bollo:P('M-42-12C-48-50-20-60 0-60C20-60 48-50 42-12C34 0-34 0-42-12Z',MASA)+L('M-18-48C-8-38 8-38 18-48',osc(MASA,.3),4)+manch(cla(MASA,.4),[-20,-36,8,4]),croissant:DULCE.croissant[1],pan:PROD.pan[1],
 lazo:L('M-30-10C-60-50-10-76 8-34C14-18 26-8 34-6M30-10C60-50 10-76-8-34C-14-18-26-8-34-6',tinta('#c9793a'),17)+L('M-30-10C-60-50-10-76 8-34C14-18 26-8 34-6M30-10C60-50 10-76-8-34C-14-18-26-8-34-6','#d98a45',10)};
const VB='-54 -86 108 92',dib=g=>pon('',g,VB),dd=k=>dib(DULCE[k][1]);
const TIMBRE=`<svg viewBox="-34 -42 68 50" aria-hidden="true">${R(-30,-6,60,10,4,'#5a5464',3)+P('M-24-6C-24-38 24-38 24-6Z','#ffd84d')+C(0,-33,5,'#ffd84d',3)}</svg>`;
// Con varios sitios donde soltar, un toque elige la cosa y el siguiente toque, el sitio. Así tocar no da la respuesta
function eligeYpon(c,cae,frase){const limpia=()=>c.querySelectorAll('.eleg').forEach(x=>x.classList.remove('eleg'));
  arrastra(c,(b,z)=>{limpia();cae(b,z)},b=>{limpia();b.classList.add('eleg');Son.toca('tic');frase(b);return null});
  c.querySelector('.cjA').onclick=e=>{const z=e.target.closest('[data-z]'),b=c.querySelector('.eleg');if(z&&b&&!b.disabled){limpia();cae(b,z)}}}
/* ---------- 1. el pedido de la vitrina ---------- */
function pedido(n,c,fin){const RO=3,gente=az([0,1,2,3,4]);let ro=0,fallos=0;
  const sig=()=>{const ks=az(Object.keys(DULCE)),pide=Object.fromEntries(ks.slice(0,n===1?2:3).map(k=>[k,al(1,n===1?2:3)])),m=[];let hecho=false,vez=0;
    const nota=`<div class="pide">${Object.entries(pide).map(([k,v])=>`<span>${v} × ${dd(k)}</span>`).join('')}</div>`;
    const{$,di}=marcoC(c,`${cliente(gente[ro],nota)}<div class="cajaR" data-z="1" id="ca" aria-label="Caja"></div>`,`<div class="vitri">${az(Object.keys(DULCE)).map(k=>`<button data-d="${k}" aria-label="${DULCE[k][0]}">${dd(k)}${DULCE[k][0]}</button>`).join('')}</div><button class="campa" id="tin">${TIMBRE}¡Listo!</button>`,'pan');
    const ver=()=>$('ca').innerHTML=m.length?m.map((k,i)=>`<button data-q="${i}" aria-label="Quitar: ${DULCE[k][0]}">${dd(k)}</button>`).join(''):'<span>Pon aquí el pedido</span>';ver();
    // En difícil el pedido se dice una vez y se esconde
    const dice=ms=>{const v=++vez;$('bo').innerHTML=nota;if(n===3)espera(()=>{if(v===vez&&!hecho)$('bo').innerHTML='<button class="repi" id="rep">¿Me lo repites?</button>'},ms)};dice(6500);
    di(pagina(ro,RO,n===3?'¡Apréndete el pedido y prepara la caja!':'Prepara la caja y toca la campanilla.'));
    arrastra(c,b=>{if(hecho)return;if(m.length>=12)return no($('ca'));m.push(b.dataset.d);Son.toca('plop');ver()});
    c.querySelector('.cjA').onclick=e=>{if(hecho)return;if(e.target.closest('#rep')){fallos++;Son.toca('tic');return dice(3500)}const b=e.target.closest('[data-q]');if(b){m.splice(+b.dataset.q,1);Son.toca('tic');ver()}};
    $('tin').onclick=()=>{if(hecho)return;Son.toca('timbre');const hay=k=>m.filter(x=>x===k).length,sobra=m.find(k=>hay(k)>(pide[k]||0)),falta=Object.keys(pide).find(k=>hay(k)<pide[k]);
      if(sobra||falta){fallos++;espera(()=>no($('ca')),250);return di(!m.length?'La caja está vacía.':sobra?`Sobra algo: ${DULCE[sobra][0].toLowerCase()}`:n===3?'Todavía falta algo.':`Falta algo: ${DULCE[falta][0].toLowerCase()}`)}
      hecho=true;const[v,ms]=anima(gente[ro],['rico','rico','huele','yuju']);$('bo').innerHTML=`<b>${v}</b>`;di('¡Pedido perfecto!');ro++;espera(()=>ro<RO?sig():fin(fallos===0?3:fallos<=2?2:1),ms)}};
  sig()}
/* ---------- 2. cobrar: elegir el total o, en difícil, poner el dinero ---------- */
function cobra(n,c,fin){const RO=4;let ro=0,fallos=0;
  const sig=()=>{let l,t;do{l=az(Object.keys(DULCE)).slice(0,n===1?2:3).map(k=>[k,al(1,n===1?6:5)]);t=suma(l.map(x=>x[1]))}while(t>12);const m=[];let hecho=false;
    const op=new Set([t]);while(op.size<3){const v=t+uno([-3,-2,-1,1,2,3]);if(v>0)op.add(v)}
    const{$,di}=marcoC(c,`<div class="pant"><ol>${l.map(([k,v])=>`<li>${dd(k)}<span>${DULCE[k][0]}</span><b>${eu(v)}</b></li>`).join('')}</ol></div>${n===3?'<div class="bandeja" data-z="1" id="ba"></div>':`<div class="cajaR">${l.map(([k])=>dd(k)).join('')}</div>`}`,n===3?cajon([1,2,5])+'<button class="darv" id="dar">Cobrar</button>':`<div class="opc">${az([...op]).map(v=>`<button data-r="${v}">${eu(v)}</button>`).join('')}</div>`,'pan');
    di(pagina(ro,RO,n===3?'Suma el pedido y pon el dinero exacto.':'¿Cuánto cuesta todo el pedido?'));
    const bien=()=>{hecho=true;Son.toca('compra');const[v,ms]=anima();di(uno(['¡Cobrado!','¡Cuenta perfecta!','¡Exacto!'])+' '+v);ro++;espera(()=>ro<RO?sig():fin(fallos===0?3:fallos<=2?2:1,fallos===0?3:0),ms)};
    if(n<3)$('cb').onclick=e=>{const b=e.target.closest('[data-r]');if(!b||hecho)return;if(+b.dataset.r===t){b.classList.add('bien');return bien()}fallos++;no(b);b.disabled=true;di('Casi. Suma otra vez los precios.')};
    else{const ver=()=>$('ba').innerHTML=enBandeja(m,'Pon aquí el dinero');ver();
      arrastra(c,b=>{if(hecho)return;if(m.length>=12)return no($('ba'));m.push(+b.dataset.d);Son.toca('pop');ver()});
      $('ba').onclick=e=>{const b=e.target.closest('[data-q]');if(b&&!hecho){m.splice(+b.dataset.q,1);Son.toca('tic');ver()}};
      $('dar').onclick=()=>{if(hecho)return;const s=suma(m);if(s===t)return bien();fallos++;no($('ba'));di(!s?'Pon el dinero en la bandeja.':s<t?'Falta un poco. Suma otra vez.':'Es demasiado. Quita algo.')}}};
  sig()}
/* ---------- 3. ordenar tarros y bandejas ---------- */
const galleta=C(0,-30,30,'#d9a05f')+[[-12,-40],[10,-42],[14,-22],[-8,-20],[0,-32]].map(([x,y])=>C(x,y,4.5,'#6b4632',0)).join(''),estrellaG=G('translate(0 -32)',T(0,0,3.3,'#f0c070',1.5));
const COSA={mr:['Macaron rosa',macaron('#f58ab0')],mv:['Macaron verde',macaron('#a5d88a')],ml:['Macaron lila',macaron('#c0a4ec')],ma:['Macaron amarillo',macaron('#ffe07a')],ga:['Galleta',galleta],es:['Galleta de estrella',estrellaG],ta:['Tartaleta',DULCE.tartaleta[1]],cu:['Cupcake',DULCE.cupcake[1]]};
function ordena(n,c,fin){const RO=2;let ro=0,fallos=0;
  const sig=()=>{const gr=n===1?az(['mr','ga','ta','cu','es']).slice(0,3):n===2?az(['mr','mv','ml','ma']).slice(0,3):[...az(['mr','mv','ml','ma']).slice(0,2),'ga','es'],k=n===1?2:3,l=az(gr.flatMap(g=>Array(k).fill(g)));let q=l.length;
    const{$,di}=marcoC(c,`<div class="tarros" style="--c:${gr.length===4?4:3}">${az(gr).map(g=>`<div class="tarro" data-z="${g}">${dib(COSA[g][1])}${COSA[g][0]}<div id="t${g}"></div></div>`).join('')}</div>`,`<div class="cinta">${l.map((g,i)=>`<button data-d="${i}" aria-label="${COSA[g][0]}">${dib(COSA[g][1])}</button>`).join('')}</div>`,'pan');
    di(pagina(ro,RO,n===2?'¡Qué lío! Pon cada color en su tarro.':'¡Qué lío! Pon cada dulce en su tarro.'));
    eligeYpon(c,(b,z)=>{const g=l[+b.dataset.d];if(z.dataset.z!==g){fallos++;no(z);return di('Ese no es su tarro. ¡Prueba en otro!')}
      b.disabled=true;b.style.visibility='hidden';$('t'+g).insertAdjacentHTML('beforeend',`<i class="pop">${dib(COSA[g][1])}</i>`);Son.toca('plop');q--;di('¡En su sitio!');
      if(!q){Son.toca('magia');const[v,ms]=anima();di('¡Qué ordenado está todo! '+v);ro++;espera(()=>ro<RO?sig():fin(fallos===0?3:fallos<=2?2:1),ms)}},b=>di(`${COSA[l[+b.dataset.d]][0]}: ¿en qué tarro va?`))};
  sig()}
/* ---------- 4. decorar tartas ---------- */
const fresa=(x,y,k=.42)=>G(`translate(${x} ${y}) scale(${k})`,NUEVOS.fresa[1]);
// Cada adorno: nombre, dibujo del botón y lo que añade a la tarta
const ADORNO={
crema:['Crema',P('M-30-6C-40-26-20-34-18-36C-16-56 0-60 4-72C8-58 18-52 18-36C22-34 40-26 30-6C20 0-20 0-30-6Z','#fffaf2'),[-78,-52,-26,0,26,52,78].map(x=>C(x,-8+Math.abs(x)*-.06,15,'#fffaf2',3.5)).join('')],
choco:['Chocolate',R(-30,-64,60,60,6,'#7a4630')+L('M0-62V-6M-28-34H28',osc('#7a4630',.35),4),P('M-88-96C-88-124 88-124 88-96C84-70 70-60 66-84C58-90 50-86 46-70C40-52 26-56 24-78C14-84 4-82 0-62C-6-48-20-52-22-76C-32-84-42-80-46-66C-52-54-64-58-66-82C-76-72-86-78-88-96Z','#7a4630')],
virutas:['Virutas',[[-24,-14],[-6,-8],[14,-12],[26,-24],[-16,-28],[4,-26],[-28,-34],[16,-40],[-6,-44],[0,-58]].map(([x,y],i)=>L(`M${x-5} ${y}l10 ${i%2?5:-5}`,tinta('#f58ab0'),9)+L(`M${x-5} ${y}l10 ${i%2?5:-5}`,['#f58ab0','#ffd84d','#5ec4bb','#a57be0'][i%4],5)).join(''),[[-68,-46],[-48,-34],[-30,-50],[-10,-36],[12,-48],[32,-34],[52,-48],[70,-38],[-58,-60],[0,-58],[58,-62]].map(([x,y],i)=>L(`M${x-5} ${y}l10 ${i%2?6:-6}`,['#e5396f','#ffb000','#2a9a98','#8a5cc2'][i%4],6)).join('')],
fresas:['Fresas',fresa(-16,-4,.75)+fresa(16,-4,.75)+fresa(0,-28,.75),fresa(-54,-92)+fresa(-20,-86)+fresa(20,-86)+fresa(54,-92)],
moras:['Arándanos',[[-18,-16],[18,-16],[0,-38]].map(([x,y])=>C(x,y,16,'#4f5fae',4)+T(x,y-2,.6,'#2f3a80',0)).join(''),[[-38,-104],[0,-108],[38,-104],[-68,-100],[68,-100]].map(([x,y])=>C(x,y,9,'#4f5fae',3)).join('')],
velas:['Velas',[-18,0,18].map((x,i)=>R(x-5,-46,10,46,3,['#f58ab0','#8fd6cf','#c9b2ee'][i],3)+P(`M${x}-66C${x+9}-54 ${x+6}-48 ${x}-48C${x-6}-48 ${x-9}-54 ${x}-66Z`,'#ffb000',2.5)).join(''),[-30,0,30].map((x,i)=>R(x-5,-152,10,46,3,['#f58ab0','#8fd6cf','#c9b2ee'][i],3)+P(`M${x}-174C${x+9}-162 ${x+6}-155 ${x}-155C${x-6}-155 ${x-9}-162 ${x}-174Z`,'#ffb000',2.5)).join('')],
};
const tarta=(c,ads)=>E(0,2,112,16,'#fff',4)+P('M-88-98V-10C-88 10 88 10 88-10V-98Z',c)+E(0,-98,88,20,cla(c,.35))+ads.map(k=>ADORNO[k][2]).join('');
function decora(n,c,fin){const RO=3;let ro=0,fallos=0;
  const sig=()=>{const ks=az(Object.keys(ADORNO)).slice(0,n+2),col=uno(['#ffd0dd','#fff0c2','#d9c8f5','#c5ebe4']),puesto=[];let hecho=false,vez=0;
    const nota=()=>`<svg viewBox="-118 -182 236 206" aria-hidden="true">${tarta(col,ks)}</svg>${ks.map((k,i)=>`<span class="${i<puesto.length?'ya':''}">${dib(ADORNO[k][1])}${i+1}</span>`).join('')}`;
    const{$,di}=marcoC(c,`<div class="orden" id="or"></div><div class="lienzo" id="li"></div>`,`<div class="ingre">${az(Object.keys(ADORNO)).map(k=>`<button data-i="${k}">${dib(ADORNO[k][1])}${ADORNO[k][0]}</button>`).join('')}</div>`,'pan');
    let tapada=false;const ver=()=>{$('or').innerHTML=tapada?'<button class="repi" id="rep">Mirar el dibujo otra vez</button>':nota();$('li').innerHTML=`<svg viewBox="-120 -184 240 208" aria-hidden="true">${tarta(col,puesto)}</svg>`};
    const ensena=ms=>{const v=++vez;tapada=false;ver();if(n===3)espera(()=>{if(v===vez&&!hecho){tapada=true;ver()}},ms)};ensena(7000);
    di(pagina(ro,RO,n===3?'¡Apréndete el orden y decora la tarta!':'Pon los adornos en orden: 1, 2, 3…'));
    $('or').onclick=e=>{if(e.target.closest('#rep')){fallos++;Son.toca('tic');ensena(3500)}};
    $('cb').onclick=e=>{const b=e.target.closest('[data-i]');if(!b||hecho)return;const k=b.dataset.i;if(k!==ks[puesto.length]){fallos++;no(b);return di(puesto.includes(k)?`${ADORNO[k][0]}: ya está puesto.`:'Ese no toca ahora. Mira el orden.')}
      puesto.push(k);Son.toca('plop');ver();if(puesto.length<ks.length)return di('¡Qué bonita va quedando!');
      hecho=true;tapada=false;ver();$('li').classList.add('pop');Son.toca('magia');const[v,ms]=anima(null,['rico','yuju','huele','orgullo']);di(uno(['¡Qué tarta tan bonita!','¡Una tarta de campeonato!'])+' '+v);ro++;espera(()=>ro<RO?sig():fin(fallos<=1?3:fallos<=4?2:1),Math.max(1900,ms))}};
  sig()}
/* ---------- 5. ¡recién horneado! Bonus de 5 monedas, una vez al día ---------- */
const HUMO='<g class="vapor">'+L('M-20-66C-28-74-12-78-20-86M0-68C-8-76 8-80 0-88M20-66C12-74 28-78 20-86','#fff',4,.9)+'</g>';
function hornea(n,c,fin){const TOT=[8,12,14][n-1],DUR=[4200,3300,2700][n-1],CADA=[2300,1500,1200][n-1];let sale=0,vistos=0,bien=0,fallos=0,ult=-1;
  const{$,di}=marcoC(c,`<div class="horno">${[0,1,2,3,4,5].map(i=>`<div class="hu" id="u${i}"></div>`).join('')}</div>`,`<div class="cestaP" data-z="1" id="ce"><span>La cesta</span></div>`,'pan');
  di(n===3?'¡Ding! Coge lo recién hecho, pero no lo quemado.':'¡Ding! Coge lo recién hecho antes de que se enfríe.');
  const cuenta=()=>di(`¡En la cesta! Llevas ${bien}.`);
  const acaba=()=>{if(sale<TOT||vistos<TOT)return;const r=(bien-fallos)/buenos,e=r>=.85?3:r>=.6?2:r>=.3?1:0,m=hoy(),bono=e>=2&&m.horno!==m.dia?5:0;if(bono)m.horno=m.dia;espera(()=>fin(e,bono),900)};
  // En difícil, uno de cada cuatro sale quemado y hay que dejarlo
  const quem=az(Array.from({length:TOT},(_,i)=>n===3&&i<TOT/4)),buenos=quem.filter(q=>!q).length;
  const saca=()=>{if(sale>=TOT)return;const li=[0,1,2,3,4,5].filter(i=>i!==ult&&!$('u'+i).innerHTML);if(!li.length)return espera(saca,300);const i=ult=uno(li),q=quem[sale++],k=uno(Object.keys(HORNEA)),u=$('u'+i);
    u.innerHTML=`<button data-d="${k}" class="pop"${q?' data-mal':''} aria-label="${q?'Quemado':'Recién horneado'}">${dib(q?`<g style="filter:brightness(.32) saturate(.5)">${HORNEA[k]}</g>`:HORNEA[k]+HUMO)}</button><i class="tiem" style="animation-duration:${DUR}ms"></i>`;const yo=u.firstChild;Son.toca('listo');
    espera(()=>{if(u.firstChild===yo){u.innerHTML='';vistos++;if(!q)di('¡Uy, ese se ha enfriado!');acaba()}},DUR);if(sale<TOT)espera(saca,CADA)};
  arrastra(c,b=>{const u=b.closest('.hu');if(!u||u.firstChild!==b)return;const k=b.dataset.d,mal=b.dataset.mal!==undefined;u.innerHTML='';vistos++;
    if(mal){fallos++;Son.toca('no');di('¡Puaj, está quemado!')}else{bien++;const s=$('ce').querySelector('span');s?.remove();$('ce').insertAdjacentHTML('beforeend',dib(HORNEA[k]));Son.toca('plop');cuenta()}acaba()});
  espera(saca,900)}
/* ---------- la entrada ---------- */
const juegos=[
{id:'ped',n:'El pedido',ev:'pan',c:'#fbd3de',t:'Pon en la caja rosa los dulces que te pidan y toca la campanilla. En difícil, ¡el pedido se esconde!',f:pedido,vb:'-54 -90 108 100',ico:DULCE.cupcake[1]},
{id:'cob',n:'Cobra en la caja',ev:'pan',c:'#cfe6f3',t:'Suma el pedido. En difícil, pon tú el dinero. Si no fallas, ganas 3 monedas de bonus.',f:cobra,vb:'-40 -40 80 80',ico:din(2).replace(/<\/?svg[^>]*>/g,'')},
{id:'ord',n:'Ordena los tarros',ev:'pan',c:'#e3d6f7',t:'Los dulces se han mezclado. Pon cada uno en su tarro.',f:ordena,vb:'-54 -80 108 90',ico:macaron('#a5d88a')},
{id:'tar',n:'Decora tartas',ev:'pan',c:'#fbe9a9',t:'Pon los adornos en el mismo orden que en el dibujo del cliente.',f:decora,vb:'-120 -184 240 210',ico:tarta('#ffd0dd',['choco','fresas','velas'])},
{id:'hor',n:'¡Recién horneado!',ev:'pan',c:'#f8d6b8',t:'Coge lo que sale del horno antes de que se enfríe. La primera vez que lo hagas bien cada día, ¡5 monedas de bonus!',f:hornea,vb:'-54 -92 108 100',ico:HORNEA.pan+HUMO}];
const SITIO={ped:[[472,366,370,180],[655,570]],cob:[[895,350,125,110],[957,335]],ord:[[978,145,215,190],[1086,132]],tar:[[700,315,120,52],[757,300]],hor:[[340,195,370,135],[430,345]]};
function hub(){return`<div class="hubS"><div class="pasv"><svg viewBox="0 0 1232 644" role="group" aria-label="Panadería"><image href="panaderia.jpg" width="1232" height="644"/><text x="616" y="130" text-anchor="middle" font-size="50" font-weight="600" fill="#43203a">Panadería</text>${juegos.map(g=>{const[[x,y,w,h],[a,b]]=SITIO[g.id],W=g.n.length*10.5+28;return`<g data-g="${g.id}" class="rothub"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0000"/>${R(a-W/2,b-18,W,36,18,'#e5396f',3,'#fff')}<text x="${a}" y="${b+7}" text-anchor="middle" font-size="19" font-weight="600" fill="#fff">${g.n}</text></g>`}).join('')}<g pointer-events="none">${ayuda().mu(0,340,626,.19)+ayuda().mu(4,425,630,.19)}</g></svg></div></div>
<div class="hubB">${juegos.map(g=>`<button data-g="${g.id}" style="background:${g.c}">${pon('',g.ico,g.vb)}<b>${g.n}</b></button>`).join('')}</div>`}
return{ut:{eligeYpon,DULCE,donut},n:'Panadería',juegos,hub,alAbrir:SUPERMERCADO.alAbrir};
})();
RETOS.splice(10,0,{id:'panaderia',t:'En la ciudad: juega a una misión de la panadería',m:15,ev:'pan',ok:()=>1},{id:'panaderas',t:'Prueba las cinco misiones de la panadería',m:25,ev:'pan',dist:5,n:5});
