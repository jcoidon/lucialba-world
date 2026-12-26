// Las cajas del supermercado: la entrada (cajas.jpg) y sus cuatro misiones. Todo se puede arrastrar o, más fácil, tocar.
const SUPERMERCADO=(()=>{
const{espera,pon,uno,az,ayuda}=Mini.ut,VB='-54 -90 108 96',al=(a,b)=>a+(Math.random()*(b-a+1)|0);
const eu=v=>(v%1?v.toFixed(2).replace('.',','):v)+' €', dib=k=>pon('',PROD[k][1],VB);
const NOTA={5:'#b9cfc4',10:'#f0a59a',20:'#9cc4ee',50:'#f3b66d'};
const din=v=>v>=5?`<svg viewBox="-46 -28 92 56" class="bil" aria-hidden="true">${R(-43,-25,86,50,6,NOTA[v],4)+C(0,0,18,'#fff',3)}<text y="7" text-anchor="middle" font-size="20" font-weight="600" fill="#43203a">${v}</text><text x="-32" y="-10" text-anchor="middle" font-size="12" font-weight="600" fill="#43203a">€</text></svg>`
 :`<svg viewBox="-32 -32 64 64" aria-hidden="true">${C(0,0,v<1?25:28,v===1?'#f7d25c':v===2?'#d9dce4':'#f2c14e',4)+(v>=1?C(0,0,18,v===1?'#e3e6ec':'#f7d25c',0):'')}<text y="7" text-anchor="middle" font-size="${v<1?15:19}" font-weight="600" fill="#43203a">${v<1?Math.round(v*100)+' c':v+' €'}</text></svg>`;
const nomDin=v=>v>=5?`Billete de ${v} euros`:v<1?`Moneda de ${Math.round(v*100)} céntimos`:`Moneda de ${v} euro${v>1?'s':''}`;
const marcoC=(c,arriba,abajo,sitio='')=>{c.classList.add('ancho');c.innerHTML=`<div class="tpv ${sitio}"><p class="cartel" id="mt" role="status"></p><div class="cj"><div class="cjA">${arriba}</div><div class="cjB" id="cb">${abajo}</div></div></div>`;const $=i=>c.querySelector('#'+i);return{$,di:t=>$('mt').innerHTML=t}};
const no=el=>{Son.toca('no');if(!el)return;el.classList.remove('uy');el.getBoundingClientRect();el.classList.add('uy')};
// Arrastrar [data-d] hasta [data-z]. Un toque sin arrastrar vale igual: va a la zona `facil`, o a la primera
function arrastra(c,cae,facil){let a=null;
  const zona=(x,y)=>[...c.querySelectorAll('[data-z]')].find(z=>{const r=z.getBoundingClientRect();return x>r.left-14&&x<r.right+14&&y>r.top-8&&y<r.bottom+8});
  const fuera=()=>{if(!a)return;a.f?.remove();a.b.style.opacity='';a.z?.classList.remove('sobre');a=null};
  const caja=c.querySelector('.tpv');
  caja.onpointerdown=e=>{const b=e.target.closest('[data-d]');if(!b||a||b.disabled)return;e.preventDefault();a={b,x:e.clientX,y:e.clientY,id:e.pointerId};try{caja.setPointerCapture(e.pointerId)}catch{}};
  caja.onpointermove=e=>{if(!a||e.pointerId!==a.id)return;if(!a.f){if(Math.hypot(e.clientX-a.x,e.clientY-a.y)<8)return;const r=a.b.getBoundingClientRect(),s=a.b.querySelector('svg').getBoundingClientRect();a.f=a.b.querySelector('svg').cloneNode(true);a.f.setAttribute('class','vuela');a.f.style.width=s.width*1.15+'px';a.f.style.height=s.height*1.15+'px';caja.append(a.f);a.b.style.opacity='.25';Son.toca('coge')}
    a.f.style.left=e.clientX+'px';a.f.style.top=e.clientY+'px';const z=zona(e.clientX,e.clientY);if(z!==a.z){a.z?.classList.remove('sobre');z?.classList.add('sobre');a.z=z}};
  caja.onpointerup=e=>{if(!a||e.pointerId!==a.id)return;const{b,f}=a,z=f?zona(e.clientX,e.clientY):facil?facil(b):c.querySelector('[data-z]');fuera();if(z)cae(b,z)};
  caja.onpointercancel=fuera;
  // Con teclado: Intro sobre lo que se quiere mover
  caja.onclick=e=>{const b=e.target.closest('[data-d]');if(b&&!e.detail&&!b.disabled){const z=facil?facil(b):c.querySelector('[data-z]');if(z)cae(b,z)}}}
// Alguien de la familia (0 a 4) con su bocadillo
const cliente=(i,t)=>`<div class="cliente"><svg viewBox="-120 -400 240 230" aria-hidden="true">${ayuda().mu(i,0,0,.4)}</svg><div class="boca" id="bo">${t}</div></div>`;
// Lo que se oye al terminar bien una ronda
const BRAVO=['yuju','equipo','orgullo','cinco','risa'],anima=(i,ks=BRAVO)=>ayuda().anima(i,ks);
const pagina=(ronda,de,t)=>`<small>${ronda+1} de ${de}</small> ${t}`;
/* ---------- 1. escanea y suma, con ofertas ---------- */
const VENTA=['manzana','platano','naranja','fresa','tomate','lechuga','pan','leche','huevo','queso','galletas','zumo','yogur','arroz','mermelada','atun','salchicha','oso','pelota'];
const LECTOR=`<svg viewBox="-80 -60 160 100" aria-hidden="true">${R(-74,-44,148,78,12,'#5f7f95')+R(-60,-32,120,54,6,'#2f3a48',4)+L('M-52-5H52M0-26V16','#ff4d5e',4)+[-44,-36,-22,-14,10,24,32,44].map((x,i)=>L(`M${x} -24V-14`,'#8fb4c9',i%3?2:4)).join('')}</svg>`;
function escanea(n,c,fin){const RO=3;let ro=0,fallos=0;
  const sig=()=>{const N=[2,3,4][n-1],ps=az(VENTA).slice(0,N),pr={};ps.forEach(k=>pr[k]=al(1,n===1?5:6));
    // Oferta: a mitad de precio (medio y difícil) o 2x1 (solo difícil)
    const of=n===1?null:n===3&&ro%2===1?'2x1':'mitad',k0=ps[0];let l=ps;
    if(of==='mitad')pr[k0]=2*al(1,3);if(of==='2x1')l=[k0,k0,...ps.slice(1,3)];l=az(l);
    const coste=k=>of==='mitad'&&k===k0?pr[k]/2:pr[k],lleno=l.reduce((s,k)=>s+pr[k],0),total=of==='mitad'?lleno-pr[k0]/2:of==='2x1'?lleno-pr[k0]:lleno;
    const nm=PROD[k0][0].toLowerCase(),anuncio=of==='mitad'?`<b class="oferta">¡Oferta! Hoy, a mitad de precio: ${nm}</b>`:of==='2x1'?`<b class="oferta">¡Oferta! Compra 2 y paga 1: ${nm}</b>`:'';
    const{$,di}=marcoC(c,`${anuncio}<div class="pant"><ol id="tk"></ol></div><div class="lector" data-z="1">${LECTOR}<span>Pasa aquí los productos</span></div>`,`<div class="cinta">${l.map((k,i)=>`<button data-d="${i}" aria-label="${PROD[k][0]}">${dib(k)}</button>`).join('')}</div>`);
    di(pagina(ro,RO,'Pasa cada producto por el lector.'));let van=0,dos=0;
    arrastra(c,b=>{const k=l[+b.dataset.d];b.disabled=true;b.style.visibility='hidden';Son.toca('bip');van++;$('tk').parentNode.parentNode.querySelector('.lector').classList.add('bip');espera(()=>c.querySelector('.lector')?.classList.remove('bip'),260);
      const gratis=of==='2x1'&&k===k0&&++dos===2,t=gratis?'¡gratis!':of==='mitad'&&k===k0?`mitad de ${eu(pr[k])}`:eu(coste(k));
      $('tk').insertAdjacentHTML('beforeend',`<li class="pop">${dib(k)}<span>${PROD[k][0]}</span><b>${t}</b></li>`);if(van===l.length)espera(pregunta,600)});
    const pregunta=()=>{const o=new Set([total]);if(lleno!==total)o.add(lleno);while(o.size<3){const v=total+uno([-3,-2,-1,1,2,3]);if(v>0)o.add(v)}
      di(pagina(ro,RO,'¿Cuánto suma todo?'));c.querySelector('.lector').hidden=true;$('cb').innerHTML=`<div class="opc">${az([...o]).map(v=>`<button data-r="${v}">${eu(v)}</button>`).join('')}</div>`;let hecho=false;
      $('cb').onclick=e=>{const b=e.target.closest('[data-r]');if(!b||hecho)return;if(+b.dataset.r!==total){fallos++;no(b);b.disabled=true;return di('Casi. Mira la pantalla y suma otra vez.')}
        hecho=true;b.classList.add('bien');Son.toca('compra');const[v,ms]=anima();di(uno(['¡Exacto!','¡Suma perfecta!','¡Qué bien sumas!'])+' '+v);ro++;espera(()=>ro<RO?sig():fin(fallos===0?3:fallos<=2?2:1),ms)}}};
  sig()}
/* ---------- dinero: bandeja y cajón ---------- */
const cajon=vs=>`<div class="cajon">${vs.map(v=>`<button data-d="${v}" aria-label="${nomDin(v)}">${din(v)}</button>`).join('')}</div>`;
const suma=l=>l.reduce((a,b)=>a+b,0);
const enBandeja=(m,vacio)=>m.length?m.map((v,i)=>`<button data-q="${i}" aria-label="Quitar: ${nomDin(v)}">${din(v)}</button>`).join(''):`<span>${vacio}</span>`;
/* ---------- 2. pagar justo ---------- */
function paga(n,c,fin){const RO=4;let ro=0,fallos=0,antes=0;
  const sig=()=>{let t;do t=n===1?al(3,9):n===2?al(8,18):al(3,12)+.5;while(t===antes);antes=t;const m=[],vs=n===1?[1,2,5]:n===2?[1,2,5,10]:[.5,1,2,5];let hecho=false;
    const{$,di}=marcoC(c,`<div class="pant tot">Total<b>${eu(t)}</b></div><div class="bandeja" data-z="1" id="ba"></div>${n===1?'<p class="llevas" id="ll"></p>':''}`,cajon(vs));
    const ver=()=>{$('ba').innerHTML=enBandeja(m,'Pon aquí el dinero');if(n===1)$('ll').textContent=`Llevas ${eu(suma(m))}`};ver();di(pagina(ro,RO,'Paga con el dinero justo.'));
    arrastra(c,b=>{if(hecho)return;const v=+b.dataset.d;if(suma(m)+v>t){fallos++;no($('ba'));return di(`Con ${v<1?'esa moneda':eu(v)} más te pasas. Prueba con algo más pequeño.`)}
      m.push(v);Son.toca('pop');ver();if(suma(m)===t){hecho=true;Son.toca('compra');const[v,ms]=anima();di(uno(['¡Justo, justo!','¡Pago exacto!'])+' '+v);ro++;espera(()=>ro<RO?sig():fin(fallos<=1?3:fallos<=4?2:1),ms)}});
    $('ba').onclick=e=>{const b=e.target.closest('[data-q]');if(b&&!hecho){m.splice(+b.dataset.q,1);Son.toca('tic');ver()}}};
  sig()}
/* ---------- 3. dar la vuelta ---------- */
function vuelta(n,c,fin){const RO=3,gente=az([0,1,2,3,4]).slice(0,RO),est=[];let ro=0,fallos=0;
  const estrellas=()=>Array.from({length:RO},(_,i)=>`<svg viewBox="-16 -16 32 32" aria-hidden="true">${T(0,0,1.35,est[i]?'#f7c531':'#e6d8cf',1)}</svg>`).join('');
  const sig=()=>{const con=n===1?uno([5,10]):n===2?uno([10,20]):10,t=n===1?al(1,con-1):n===2?al(con-9,con-3):al(3,8)+.5,dev=con-t,m=[],vs=n===3?[.5,1,2,5]:n===2?[1,2,5]:[1,2,5];let hecho=false,mal=false;
    
    const{$,di}=marcoC(c,`${cliente(gente[ro],`Son <b>${eu(t)}</b> y te doy <b>${eu(con)}</b><span class="doy">${din(con)}</span>`)}<div class="bandeja" data-z="1" id="ba"></div>`,`${cajon(vs)}<div class="fvu"><span class="ests" id="es" aria-label="Estrellas">${estrellas()}</span><button class="darv" id="dar">Dar la vuelta</button></div>`);
    const ver=()=>$('ba').innerHTML=enBandeja(m,'Pon aquí la vuelta');ver();di(pagina(ro,RO,'¡Ahora la cajera eres tú! ¿Cuánto le devuelves?'));
    arrastra(c,b=>{if(hecho)return;if(m.length>=12)return no($('ba'));m.push(+b.dataset.d);Son.toca('pop');ver()});
    $('ba').onclick=e=>{const b=e.target.closest('[data-q]');if(b&&!hecho){m.splice(+b.dataset.q,1);Son.toca('tic');ver()}};
    $('dar').onclick=()=>{if(hecho)return;const s=suma(m);if(s!==dev){fallos++;mal=true;no($('ba'));return di(!s?'Pon alguna moneda en la bandeja.':s<dev?'Falta un poco. Cuenta desde '+eu(t)+' hasta '+eu(con)+'.':'Es demasiado. Quita algo de la bandeja.')}
      hecho=true;est[ro]=!mal;$('es').innerHTML=estrellas();Son.toca(mal?'compra':'magia');const[v,ms]=anima(gente[ro]);$('bo').innerHTML=`<b>${v}</b>`;di(mal?'¡Ahora sí! Muchas gracias.':'¡Vuelta perfecta! Ganas una estrella.');ro++;espera(()=>ro<RO?sig():fin(fallos===0?3:fallos<=2?2:1),ms)}};
  sig()}
/* ---------- 4. empaquetar: lo pesado abajo, lo frágil arriba ---------- */
const PESA=['leche','zumo','mermelada','atun','patata','sandia','calabaza','arroz'],FRAGIL=['pan','huevo','fresa','uvas','tomate','platano','galletas','lechuga'];
function empaqueta(n,c,fin){const RO=2;let ro=0,fallos=0;
  const sig=()=>{const k2=n+1,l=az([...az(PESA).slice(0,k2),...az(FRAGIL).slice(0,k2)]),pes=k=>PESA.includes(k),bolsa={a:[],b:[]};let quedan=l.length;
    // Fácil y medio: dos huecos en la bolsa. Difícil: una sola boca, así que cuenta el orden
    const una=n===3,zo=(z,t)=>`<div class="hueco" data-z="${z}"><span>${t}</span><div id="h${z}"></div></div>`;
    const{$,di}=marcoC(c,`<div class="bolsa"><svg class="asas" viewBox="-60 -44 120 48" aria-hidden="true">${L('M-30 4C-34-48 34-48 30 4',tinta('#d9b382'),13)+L('M-30 4C-34-48 34-48 30 4','#ecd0a4',7)}</svg>${una?`<div class="hueco una" data-z="u"><span>Bolsa</span><div id="ha"></div><div id="hb"></div></div>`:zo('a',n===1?'Arriba, lo frágil':'Arriba')+zo('b',n===1?'Abajo, lo pesado':'Abajo')}</div>`,`<div class="cinta">${l.map((k,i)=>`<button data-d="${i}" aria-label="${PROD[k][0]}">${dib(k)}<span>${PROD[k][0]}</span></button>`).join('')}</div>`);
    di(pagina(ro,RO,una?'Solo hay una boca: mete primero lo pesado y al final lo frágil.':'Lo pesado va abajo y lo frágil, arriba.'));
    const mete=(b,k)=>{const d=pes(k)?'b':'a';bolsa[d].push(k);b.disabled=true;b.style.visibility='hidden';$('h'+d).insertAdjacentHTML('beforeend',`<i class="pop">${dib(k)}</i>`);Son.toca('plop');quedan--;di('¡Muy bien!');
      if(!quedan){Son.toca('compra');const[v,ms]=anima();di(uno(['¡Bolsa perfecta!','¡No se ha roto nada!','¡Qué bien empaquetas!'])+' '+v);ro++;espera(()=>ro<RO?sig():fin(fallos===0?3:fallos<=2?2:1,fallos===0?3:0),ms)}};
    arrastra(c,(b,z)=>{const k=l[+b.dataset.d],nm=PROD[k][0];
      if(una){if(!pes(k)&&bolsa.b.length<k2){fallos++;no(z);return di(`¡Crac! ${nm} se aplastaría. Antes va lo pesado.`)}return mete(b,k)}
      if(pes(k)!==(z.dataset.z==='b')){fallos++;no(z);return di(pes(k)?`${nm} pesa mucho: mejor abajo.`:`${nm} es frágil: mejor arriba.`)}mete(b,k)},
      // Tocar sin arrastrar no puede dar la respuesta: con dos huecos se elige producto y luego hueco
      una?null:b=>{c.querySelectorAll('.eleg').forEach(x=>x.classList.remove('eleg'));b.classList.add('eleg');Son.toca('tic');di(`${PROD[l[+b.dataset.d]][0]}: ¿arriba o abajo?`);return null});
    if(!una)c.querySelector('.bolsa').onclick=e=>{const z=e.target.closest('[data-z]'),b=c.querySelector('.eleg');if(!z||!b||b.disabled)return;b.classList.remove('eleg');const k=l[+b.dataset.d];if(pes(k)!==(z.dataset.z==='b')){fallos++;no(z);return di(pes(k)?`${PROD[k][0]} pesa mucho: mejor abajo.`:`${PROD[k][0]} es frágil: mejor arriba.`)}mete(b,k)}};
  sig()}
/* ---------- la entrada, con las cajas ---------- */
const IC={esc:G('scale(.8)',LECTOR.replace(/<\/?svg[^>]*>/g,'')),pag:din(5).replace(/<\/?svg[^>]*>/g,'')+G('translate(26 26) scale(.8)',din(2).replace(/<\/?svg[^>]*>/g,'')),vue:G('translate(-22 -14)',din(1).replace(/<\/?svg[^>]*>/g,''))+G('translate(22 16)',din(2).replace(/<\/?svg[^>]*>/g,'')),bol:L('M-18-26C-20-62 20-62 18-26',tinta('#d9b382'),6)+P('M-36-28H36L32 44H-32Z','#ecd0a4')+P(corazon(0,8,1.1),'#e5396f',3)};
const juegos=[SUPER,
{id:'esc',n:'Escanea y suma',ev:'caja',c:'#cfe6f3',t:'Pasa los productos por el lector y di cuánto suman. En medio y difícil hay ofertas sorpresa.',f:escanea,vb:'-80 -80 160 160',ico:IC.esc},
{id:'pag',n:'Paga justo',ev:'caja',c:'#d8efcf',t:'Pon en la bandeja el dinero exacto. En difícil también hay céntimos.',f:paga,vb:'-80 -80 160 160',ico:IC.pag},
{id:'vue',n:'Da la vuelta',ev:'caja',c:'#fbe9a9',t:'Ahora la cajera eres tú: devuelve lo que sobra. Cada vuelta perfecta gana una estrella.',f:vuelta,vb:'-80 -80 160 160',ico:IC.vue},
{id:'bol',n:'Empaqueta',ev:'caja',c:'#f8d6b8',t:'Lo pesado abajo y lo frágil arriba. Si no te equivocas, ganas 3 monedas de bonus.',f:empaqueta,vb:'-80 -80 160 160',ico:IC.bol}];
// Sitio de cada misión en la imagen: zona que se toca y rótulo
const SITIO={sup:[[546,318,140,150],[616,312],'Ir a los pasillos'],esc:[[190,276,135,155],[256,268]],pag:[[330,340,160,160],[402,478]],vue:[[908,276,120,150],[950,268]],bol:[[1030,318,130,150],[1100,488]]};
function hub(){return`<div class="hubS"><div class="pasv"><svg viewBox="0 0 1232 644" role="group" aria-label="Entrada del supermercado"><image href="cajas.jpg" width="1232" height="644"/><text x="616" y="128" text-anchor="middle" font-size="42" font-weight="600" fill="#43203a">Supermercado</text>${juegos.map(g=>{const[[x,y,w,h],[a,b],t]=SITIO[g.id],r=t||g.n,W=r.length*10.5+28;return`<g data-g="${g.id}" class="rothub"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0000"/>${R(a-W/2,b-18,W,36,18,'#e5396f',3,'#fff')}<text x="${a}" y="${b+7}" text-anchor="middle" font-size="19" font-weight="600" fill="#fff">${r}</text></g>`}).join('')}<g pointer-events="none">${ayuda().mu(0,570,628,.19)+ayuda().mu(4,650,632,.19)}</g></svg></div></div>
<div class="hubB">${juegos.map(g=>`<button data-g="${g.id}" style="background:${g.c}">${pon('',g.ico,g.vb)}<b>${SITIO[g.id][2]||g.n}</b></button>`).join('')}</div>`}
return{ut:{arrastra,marcoC,no,din,cajon,suma,enBandeja,eu,al,pagina,cliente,anima},n:'Supermercado',juegos,hub,alAbrir(c){c.classList.add('ancho');const v=c.querySelector('.pasv');v.scrollLeft=(v.scrollWidth-v.clientWidth)/2}};
})();
RETOS.splice(8,0,{id:'suma',t:'En el supermercado: juega a una misión de las cajas',m:15,ev:'caja',ok:()=>1},{id:'cajas',t:'Prueba las cuatro misiones de las cajas del supermercado',m:25,ev:'caja',dist:4,n:4});
