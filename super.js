// El supermercado de la ciudad: llenar la cesta con los tres productos de la lista.
// Fácil: la lista se queda a la vista. Medio: se esconde. Difícil: se esconde y además hay que contar.
const COMPRA={...Object.fromEntries(['manzana','platano','leche','queso','huevo','zanahoria','tomate','patata','arroz'].map(k=>[k,[NCOM[k],COMIDA[k]]])),
pan:['Pan',P('M-46-14C-60-40-30-58 0-58C30-58 60-40 46-14C40 0-40 0-46-14Z','#e0a35c')+L('M-24-46L-14-28M-2-50L8-30M20-46L28-30',osc('#e0a35c',.3),5)],
zumo:['Zumo',L('M10-78L18-104H34',tinta('#f58aa5'),9)+L('M10-78L18-104H34','#f58aa5',4)+R(-28,-80,56,80,6,'#f7a35c')+R(-28,-80,56,16,5,'#fff6e6',4)+C(0,-32,17,'#ffd84d',4)+L('M0-46V-18M-14-32H14','#f7a35c',3)],
galletas:['Galletas',P('M-40-70H40L34-60L40-50V0H-40V-50L-34-60Z','#8fc4f0')+C(0,-28,19,'#d9a05f',4)+C(-7,-34,3.5,'#6b4632',0)+C(7,-30,3.5,'#6b4632',0)+C(-2,-20,3.5,'#6b4632',0)]};
const SUPER=(()=>{
const{espera,pon,uno,az}=Mini.ut,VB='-62 -112 124 122';
function juego(n,c,fin){
  const RONDAS=3;let ronda=0,fallos=0;
  const compra=()=>{
    const est=az(Object.keys(COMPRA)),pide=az(est).slice(0,3),falta=Object.fromEntries(pide.map(k=>[k,n===3?1+(Math.random()*3|0):1]));if(n===3&&pide.every(k=>falta[k]===1))falta[pide[0]]=2;
    const llevo=Object.fromEntries(pide.map(k=>[k,0]));let oculta=false,quieto=false;
    c.innerHTML=`<p class="mt" id="mt" role="status"></p><div class="lista" id="li"></div><div class="estan">${est.map(k=>`<button data-k="${k}">${pon('',COMPRA[k][1],VB)}<span>${COMPRA[k][0]}</span></button>`).join('')}</div><div class="cestaS" id="ce" aria-label="Cesta"></div>`;
    const $=i=>c.querySelector('#'+i),di=t=>$('mt').textContent=t;
    const lista=()=>$('li').innerHTML=oculta?`<button data-mira>Mirar la lista otra vez</button>`:pide.map(k=>`<span class="${llevo[k]===falta[k]?'ya':''}">${pon('',COMPRA[k][1],VB)}<b>${COMPRA[k][0]+(n===3?' × '+falta[k]:'')}</b></span>`).join('');
    const cesta=()=>$('ce').innerHTML=pide.flatMap(k=>Array(llevo[k]).fill(pon('',COMPRA[k][1],VB))).join('')||'<span>La cesta está vacía</span>';
    let vez=0;const ensena=ms=>{const v=++vez;oculta=false;lista();if(n>1){quieto=true;di(`Compra ${ronda+1} de ${RONDAS}. ¡Apréndete la lista!`);espera(()=>{if(v!==vez)return;oculta=true;quieto=false;lista();di('¿Qué había que comprar?')},ms)}else di(`Compra ${ronda+1} de ${RONDAS}. Busca lo de la lista.`)};
    cesta();ensena(n===3?6500:5000);
    c.onclick=e=>{const b=e.target.closest('button');if(!b||quieto)return;
      if(b.dataset.mira!==undefined){fallos++;Son.toca('tic');return ensena(3000)}
      const k=b.dataset.k;if(!k)return;
      if(!(llevo[k]<falta[k])){fallos++;Son.toca('no');b.classList.remove('uy');b.getBoundingClientRect();b.classList.add('uy');return di(k in falta?`Ya llevas bastante: ${COMPRA[k][0].toLowerCase()}`:`${COMPRA[k][0]} no está en la lista`)}
      llevo[k]++;Son.toca('plop');cesta();if(!oculta)lista();di('¡Eso es!');
      if(pide.every(k=>llevo[k]===falta[k])){quieto=true;oculta=false;lista();Son.toca('compra');di(uno(['¡Lista completa!','¡Todo en la cesta!','¡Muy bien, a pagar!']));ronda++;espera(()=>ronda<RONDAS?compra():fin(fallos<=1?3:fallos<=4?2:1),1500)}};
  };
  compra()}
return{id:'sup',n:'Supermercado',ev:'super',c:'#cdeec0',t:'Llena la cesta con los tres productos de la lista. En medio y difícil, ¡la lista se esconde!',f:juego,vb:'-80 -92 160 150',ico:G('translate(-26 4) scale(.7)',COMPRA.leche[1])+G('translate(26 4) scale(.8)',COMPRA.manzana[1])+L('M-46 0C-40-84 40-84 46 0',tinta('#e5396f'),12)+L('M-46 0C-40-84 40-84 46 0','#e5396f',6)+P('M-60-4H60L48 50H-48Z','#e5396f')+L('M-30 8L-26 38M0 8V38M30 8L26 38','#fff',5,.8)};
})();
RETOS.splice(6,0,{id:'compra',t:'En la ciudad: haz la compra en el supermercado',m:15,ev:'super',ok:()=>1});
