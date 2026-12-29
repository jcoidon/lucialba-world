// Monedas, retos, tienda y regalo.
const MON='<svg class="mo" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#f7c531" stroke="#8a5a12" stroke-width="2"/><polygon transform="translate(12 12.4) scale(.62)" points="0,-10 2.9,-4 9.5,-3.1 4.7,1.5 5.9,8.1 0,5 -5.9,8.1 -4.7,1.5 -9.5,-3.1 -2.9,-4" fill="#fff3c4"/></svg>';
// Lo que no sale aquí es gratis desde el principio. Los colores también lo son.
const PRECIO={
pelo:{rizos:30,alta:20,deLado:20,trenzas:25,corona:40,liso:40,coletasRizadas:35,rizos80:30,tupe:30,rizosArriba:30,despeinado:20,cinta:30},
cara:{picaro:15,morritos:15,gatito:20,sorpresa:15},
arriba:{arcoiris:25,volantes:25,jersey:25,futRayas:25,futBanda:30,futMitad:30,futAros:30,basket:25},
chaqueta:{vaquera:35,beisbol:40,rebeca:30,chandal:35},
abajo:{tutu:30,tenis:20,cargo:25,campana:30,peto:35,patinaje:25},
vestido:{pichi:35,marinero:45,fiesta:60},
calcetin:{rayas:15,lunares:20,arcoiris:25},
zapatos:{mocasines:20,sandalias:20,gordas:30,botines:30,tacones:35,princesa:50},
extra:{sudor:15,gorro:25,boina:25,pescador:25,gato:40,cascos:45,corona:60},
gafas:{gatas:25,sol:25,estrella:35,corazon:35},
pendiente:{estrella:15,perla:20,corazon:20},
collar:{amistad:20,bufanda:25,perlas:30},
espalda:{bolso:30,alas:70,mariposa:80},
pelaje:{manchas:25,dalmata:30,husky:35,estrellas:45},orejas:{largas:20,redondas:20,pompon:30},cola:{pompon:25,zorro:30,rizo:20},ojos:{pestanas:15,sueno:15,estrella:25,corazon:25},dcara:{hueso:20,bigote:25,timido:15},
dcollar:{panuelo:20,pajarita:25,flores:30,cascabel:20},ropa:{chubasquero:30,futbol:30,capa:40,tutu:35,alas:50},gorro:{reno:25,lana:25,gorra:20,corona:45,flor:15},dgafas:{redondas:20,corazon:30},
barba:{poblada:15,perilla:15,bigote:15},
sombra:{dosTonos:15,rabillo:15,brillantina:25},labios:{brillo:15},colorete:{corazon:15,estrellitas:20},
pintura:{rayo:20,estrella:20,flor:20,tigre:25,mariposa:35},
juguete:{pato:20,cohete:30,unicornio:40},
mueble:{puf:40,canasta:40,guirnalda:45,colgante:20,cuco:25,tostadora:30,batidora:35,carrito:60,tocadiscos:45,pecera:40,chimenea:50,piano:60},
};
const RETOS=[
{id:'perro',t:'Acuesta al perro en su camita',m:15,ev:'camita',ok:()=>1},
{id:'nombre',t:'Ponle nombre al perro en el vestidor',m:15,ev:'nombre',ok:s=>[s.perro,...s.perros].some(p=>p.nombre&&!p.fuera)},
{id:'ropaperro',t:'Ponle un jersey al perro',m:15,ev:'viste',ok:s=>[s.perro,...s.perros].some(p=>p.ropa[0]==='jersey'&&!p.fuera)},
{id:'juguetes',t:'Saca dos juguetes de la caja',m:20,ev:'saca',n:2},
{id:'tortilla',t:'En la cocina: haz una tortilla con huevo y patata',m:25,ev:'cocina',ok:(s,H,d)=>d==='tortilla'},
{id:'merienda',t:'Dale algo de comer a la niña y al niño',m:20,ev:'come',dist:2,n:2,si:d=>d==='p0'||d==='p1'},
{id:'cine',t:'En el salón: sienta a alguien en el sofá y enciende la tele',m:20,ev:'sienta tele',ok:(s,H)=>H.tele>0&&Object.values(H.q).some(o=>o.en==='sofa'&&o.s>=0)},
{id:'armario',t:'Abre el armario, saca una prenda y pónsela a alguien',m:20,ev:'percha',ok:()=>1},
{id:'canta',t:'Toca a alguien y haz que cante',m:15,ev:'canta',ok:()=>1},
{id:'pijama',t:'Ponle el pijama a alguien con los circulitos',m:15,ev:'pijama',ok:()=>1},
{id:'cuenco',t:'Llena el cuenco y lleva a comer al perro',m:20,ev:'perrocome',ok:()=>1},
{id:'peluches',t:'Ordena el oso, el conejo y el dinosaurio en la estantería',m:20,ev:'pon',ok:(s,H)=>['oso','conejo','dino'].every(q=>H.q[q].en==='estante')},
{id:'lluvia',t:'Viste a la niña para la lluvia: chubasquero y botas',m:25,ev:'viste',ok:s=>s.p[0].chaqueta[0]==='impermeable'&&s.p[0].zapatos[0]==='botas'},
{id:'pijamas',t:'Fiesta de pijamas: haz de noche y acuesta a los dos niños',m:30,ev:'duerme noche',ok:(s,H)=>H.noche&&['p0','p1'].every(k=>H.q[k].en==='cama'||H.q[k].en==='saco')},
{id:'partido',t:'Viste al niño para el partido: camiseta de fútbol con el 10 y botas de fútbol',m:25,ev:'viste',ok:s=>/^fut/.test(s.p[1].arriba[0])&&+s.p[1].num===10&&s.p[1].zapatos[0]==='botasFutbol'},
{id:'recetas',t:'Descubre tres recetas nuevas',m:40,ev:'receta',dist:3,n:3},
{id:'familia',t:'Sienta a toda la familia en el salón',m:30,ev:'sienta',ok:(s,H)=>['p0','p1','p2','p3'].every(k=>H.q[k].h==='salon'&&H.q[k].s>=0&&H.q[k].en)},
{id:'despierta',t:'Despierta a alguien con el despertador',m:15,ev:'despierta',ok:()=>1},
{id:'saluda',t:'Saluda a la niña, al niño y al perro',m:15,ev:'saluda',dist:3,n:3,si:d=>['p0','p1','perro'].includes(d)},
{id:'escritorio',t:'Pon un juguete en el escritorio',m:15,ev:'pon',ok:(s,H,d)=>d==='escritorio'},
{id:'arcoiris',t:'Ponle a alguien algo de color arcoíris',m:20,ev:'viste',ok:s=>s.p.some(c=>Object.values(c).some(v=>Array.isArray(v)&&v[0]!=='nada'&&v[1]===ARCO))},
{id:'luz',t:'Apaga la lámpara del techo y enciende otra',m:15,ev:'luz',ok:(s,H)=>!H.luz.techo&&(H.luz.pie||H.luz.escritorio||H.luz.guirnalda)},
{id:'pared',t:'Cambia el color de la pared',m:15,ev:'pared',ok:()=>1},
{id:'pintura',t:'Píntale la cara a alguien',m:15,ev:'viste',ok:s=>s.p.some(c=>c.pintura[0]!=='nada')},
{id:'mueve',t:'Cambia dos muebles de sitio',m:20,ev:'mueve',dist:2,n:2},
{id:'gira',t:'Mira a alguien de espaldas',m:10,ev:'gira',ok:()=>1},
];
{
const $=i=>document.getElementById(i),HORA=36e5;let s,j,api;
// En el vestidor el 2 es el perro; mamá y papá van detrás
const yo=()=>s.p[s.who===2||s.who<0?0:s.who>2?s.who-1:s.who];
// El perro que se está vistiendo o, si no, el de la casa
const can=()=>{const k=s.who<0?'perro'+-s.who:s.who===2?'perro':Viviendas.actual(s).characters.find(esPerro)||'perro';return Viviendas.perro(s,k)||s.perro};
const dia=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const clave=(k,i)=>k+':'+i, precio=(k,i)=>PRECIO[k]?.[i]||0, tiene=(k,i)=>!precio(k,i)||j.tengo.includes(clave(k,i));
const nom=(k,i)=>k==='juguete'?NJ[i]:k==='mueble'?MUEBLES[i].n:PZ(k)[i].n;
const NOMCAT={extra:'Para la cabeza',juguete:'Juguetes',mueble:'Muebles',cara:'Caras',pelaje:'Perro: pelo',orejas:'Perro: orejas',cola:'Perro: cola',ojos:'Perro: ojos',dcara:'Perro: cara',dcollar:'Perro: collares',ropa:'Perro: ropa',gorro:'Perro: gorros',dgafas:'Perro: gafas'};
const colorDe=(k,i)=>{const p=['#f57fae','#45b0b8','#f7c531','#8a5cc2','#e23b4e','#4fae62','#3f9fe0','#f58a2c'];return k==='pelaje'||k==='cola'?can().pelaje[1]:k==='orejas'?can().orejas[1]:k==='pelo'?'#8a5540':k==='cara'?'#96502f':k==='pendiente'||k==='collar'?'#f7c531':p[[...i].reduce((a,c)=>a+c.charCodeAt(0),0)%p.length]};
const dibujo=(k,i)=>k==='juguete'?`<svg viewBox="-75 -130 150 140" aria-hidden="true">${JUGUETES[i]}</svg>`:k==='mueble'?`<svg viewBox="${MUEBLES[i].vb}" aria-hidden="true">${MUEBLES[i].f(MUEBLES[i].c,{},true)}</svg>`:PERRO[k]?miniPerro(k,i,colorDe(k,i),can()):miniatura(k,i,colorDe(k,i),PIEZAS[k][i].soloNina||k==='vestido'?s.p[0]:k==='barba'?s.p[3]:yo());
const faltan=()=>Object.entries(PRECIO).flatMap(([k,o])=>Object.keys(o).filter(i=>!tiene(k,i)).map(i=>[k,i]));
const hayBebe=()=>s.p.some(c=>c.edad==='bebe'&&!c.fuera);
function nuevos(){while(j.act.length<3){let l=RETOS.filter(r=>(!r.bb||hayBebe())&&!j.act.some(a=>a.id===r.id)&&!j.hechos.includes(r.id));if(!l.length){j.hechos=[];continue}j.act.push({id:l[0].id,v:[]})}}
function pinta(){
  document.querySelectorAll('.mon').forEach(e=>e.innerHTML=MON+`<span>${j.mon}</span>`);
  const q=espera(),b=$('irregalo');b.querySelector('span').textContent=q===0?'Regalo':q===Infinity?'Mañana':`${Math.ceil(q/6e4)} min`;b.classList.toggle('ya',q===0);
}
let tt;function aviso(t){const a=$('aviso');a.innerHTML=t;a.classList.remove('ver');a.getBoundingClientRect();a.classList.add('ver');clearTimeout(tt);tt=setTimeout(()=>a.classList.remove('ver'),3200)}
function ev(n,d){
  if(!j)return;let hay=false;
  for(const a of[...j.act]){const r=RETOS.find(r=>r.id===a.id);if(!r.ev.split(' ').includes(n))continue;
    let ok;if(r.si&&!r.si(d))continue;if(r.n){if(!r.dist||!a.v.includes(d)){a.v.push(d??1);hay=true}ok=a.v.length>=r.n}else ok=r.ok(s,s.casa,d);
    if(ok){Objetos.reto();j.act.splice(j.act.indexOf(a),1);j.hechos.push(r.id);j.mon+=r.m;hay=true;setTimeout(()=>Son.toca('reto'),250);aviso(`<b>¡Reto conseguido!</b> +${r.m} ${MON}`)}}
  nuevos();if(hay){pinta();api.guardar()}
}
/* ---------- ventanas ---------- */
const dlg=$('dlg');let alComprar=null;
const abre=h=>{dlg.innerHTML=h;if(!dlg.open)dlg.showModal()};
const cierra=()=>dlg.open&&dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)return cierra();const b=e.target.closest('button');if(!b)return;
  if(b.dataset.si!==undefined){const[k,i]=b.dataset.si.split(':');cierra();paga(k,i)}else if(b.dataset.abre!==undefined)premio();else if(b.dataset.retos!==undefined)retos();else if(b.dataset.cierra!==undefined)cierra()});
function compra(k,i,f){alComprar=f||null;const p=precio(k,i),ll=j.mon>=p;Son.toca(ll?'tic':'no');
  const pr=f&&PERRO[k]?retratoPerro({...can(),[k]:[i,can()[k][1]||colorDe(k,i)]}):f&&PIEZAS[k]?personaje({...yo(),[k]:[i,yo()[k][1]||colorDe(k,i)],...(k==='abajo'?{vestido:['nada','']}:{})},k==='espalda'):dibujo(k,i);
  abre(`<div class="gr">${pr}</div><h2>${nom(k,i)}</h2>${ll?`<p>Cuesta ${p} ${MON} y tienes ${j.mon}.</p><div class="bts"><button data-cierra>Ahora no</button><button class="g" data-si="${k}:${i}">Comprar</button></div>`:`<p>Cuesta ${p} ${MON} y tienes ${j.mon}. Te faltan ${p-j.mon}.</p><div class="bts"><button data-cierra>Cerrar</button><button class="g" data-retos>Ver retos</button></div>`}`)}
const donde=k=>k==='juguete'?'Está en la caja de juguetes.':k==='mueble'?'Está en el trastero de su habitación, dentro de Decorar.':'Está en el vestidor.';
function paga(k,i){const p=precio(k,i);if(tiene(k,i)||j.mon<p)return;j.mon-=p;j.tengo.push(clave(k,i));Son.toca('compra');aviso(`<b>¡Ya es tuyo!</b> ${alComprar?'':donde(k)}`);if(alComprar)alComprar();alComprar=null;pinta();api.guardar();if(!$('tienda').hidden)tienda()}
function retos(){Son.toca('tic');abre(`<h2>Retos</h2><ul class="re">${j.act.map(a=>{const r=RETOS.find(r=>r.id===a.id);return`<li><span>${can().nombre?r.t.replace('al perro','a '+can().nombre):r.t}${r.n?` <b>(${a.v.length} de ${r.n})</b>`:''}</span><b class="pz">${r.m} ${MON}</b></li>`}).join('')}</ul><p>Cuando consigues uno, sale otro nuevo.</p><div class="bts"><button class="g" data-cierra>¡Vamos!</button></div>`)}
/* ---------- regalo: uno cada hora, tres al día ---------- */
function espera(){const r=j.reg,a=Date.now();if(r.dia!==dia()){r.dia=dia();r.n=0}if(r.n>=3)return Infinity;if(!r.t||r.t>a)return 0;return Math.max(0,r.t+HORA-a)}
const CAJA=`<svg viewBox="-110 -200 220 210" aria-hidden="true">${R(-80,-110,160,110,10,'#f57fae')+R(-14,-110,28,110,0,'#ffe27a')+R(-92,-138,184,36,8,'#f9a3c6')+R(-16,-138,32,36,0,'#ffe27a')+G('translate(0 -156) scale(.85) translate(-448 -124)',lazo('#ffe27a'))}</svg>`;
function regalo(){const q=espera();
  if(q)return abre(`<div class="gr peq">${CAJA}</div><h2>${q===Infinity?'Hasta mañana':'Todavía no'}</h2><p>${q===Infinity?'Ya has abierto los tres regalos de hoy. Mañana hay más.':`El próximo regalo se abre en ${Math.ceil(q/6e4)} min.`}</p><div class="bts"><button data-retos>Ver retos</button><button class="g" data-cierra>Vale</button></div>`);
  abre(`<div class="gr tiembla">${CAJA}</div><h2>¡Tienes un regalo!</h2><div class="bts"><button class="g" data-abre>Abrir</button></div>`)}
function premio(){if(espera())return cierra();Son.toca('regalo');j.reg.t=Date.now();j.reg.n++;let l=faltan().filter(([k,i])=>precio(k,i)<=45);if(!l.length)l=faltan();
  if(l.length){const[k,i]=l[Math.random()*l.length|0];j.tengo.push(clave(k,i));abre(`<div class="gr pop">${dibujo(k,i)}</div><h2>¡${nom(k,i)}!</h2><p>${donde(k)}</p><div class="bts"><button class="g" data-cierra>¡Bien!</button></div>`)}
  else abre('<h2>¡Ya lo tienes todo!</h2><p>No queda nada por descubrir.</p><div class="bts"><button class="g" data-cierra>¡Bien!</button></div>');
  pinta();api.guardar()}
/* ---------- tienda ---------- */
let cat='nov',gru='pers';
const GRU={pers:'Personajes',perro:'Perro',casa:'Casa'},deG=k=>PERRO[k]?'perro':k==='juguete'||k==='mueble'?'casa':'pers';
// Los muebles se separan por habitación
const sub=([k,i])=>k==='mueble'?'mueble/'+(MUEBLES[i].hab||'dorm'):k;
function tienda(){
  const f=faltan().filter(x=>deG(x[0])===gru),cs=[...new Set(f.map(sub))],n=k=>k.startsWith('mueble/')?HABS[k.slice(7)].n:(NOMCAT[k]||api.cat(k)).replace(/^Perro: (.)/,(_,c)=>c.toUpperCase());
  $('tgru').innerHTML=Object.entries(GRU).map(([k,t])=>`<button data-gru="${k}" aria-pressed="${k===gru}">${t}</button>`).join('');if(cat!=='nov'&&!cs.includes(cat))cat='nov';
  const baratas=[...f].sort((a,b)=>precio(...a)-precio(...b)).filter(([k,i])=>precio(k,i)<=Math.max(j.mon,20)),st=$('ttabs').scrollLeft;
  $('ttabs').innerHTML=(f.length?[['nov','Puedo comprar'],...cs.map(k=>[k,n(k)])]:[]).map(([k,t])=>`<button data-cat="${k}" aria-pressed="${k===cat}">${t}</button>`).join('');$('ttabs').scrollLeft=st;
  const l=cat==='nov'?baratas:f.filter(x=>sub(x)===cat);
  $('tlista').innerHTML=!f.length?'<h2>¡Aquí ya lo tienes todo!</h2>':l.length?`<div class="items">${l.map(([k,i])=>`<button data-c="${k}:${i}">${dibujo(k,i)}${nom(k,i)}<span class="pr">${precio(k,i)} ${MON}</span></button>`).join('')}</div>`:'<p>Todavía no te llega para nada. ¡Haz un reto y vuelve!</p>';
}
$('tienda').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.gru){gru=b.dataset.gru;cat='nov';$('ttabs').scrollLeft=0;tienda()}else if(b.dataset.cat){cat=b.dataset.cat;tienda()}else if(b.dataset.c)compra(...b.dataset.c.split(':'))});
function sonido(){const o=s.son,f=(k,t)=>`<button class="int" data-son="${k}" role="switch" aria-checked="${o[k]}"><span>${t}</span><i></i></button>`;abre(`<h2>Sonido</h2>${f('m','Música')}${f('s','Sonidos')}<div class="reg"><label for="volv">Volumen de las voces</label><input type="range" id="volv" min="0" max="1.4" step=".1" value="${o.v}"></div>${f('tts','Voz del móvil')}<p style="font-size:.9em;margin:.4em 0">Hay frases grabadas por la familia y otras hechas por ordenador.</p><div class="bts"><button class="g" data-cierra>Listo</button></div>`)}
dlg.addEventListener('click',e=>{const b=e.target.closest('[data-son]');if(!b)return;const k=b.dataset.son;s.son[k]=!s.son[k];Son.pref(s.son);b.setAttribute('aria-checked',s.son[k]);icono();Son.toca('tic');api.guardar()});
dlg.addEventListener('input',e=>{if(e.target.id==='volv'){s.son.v=+e.target.value;Son.pref(s.son);api.guardar()}});dlg.addEventListener('change',e=>{if(e.target.id==='volv')Habla.playIntent('p0','hola',{ya:1})});
const icono=()=>$('irson').classList.toggle('mudo',!s.son.m&&!s.son.s);
$('irson').onclick=sonido;$('irretos').onclick=retos;$('irregalo').onclick=regalo;$('irtienda').onclick=()=>{api.ver('tienda');tienda()};$('tvolver').onclick=()=>api.ver('casa');
window.Juego={
  iniciar(e,a){s=e;api=a;j=s.j;
    if(!j||j.v!==1||!Array.isArray(j.tengo)){j=s.j={v:1,mon:50,tengo:[],act:[],hechos:[],reg:{n:0}};
      // Lo que ya llevaban puesto se lo quedan.
      for(const c of s.p)for(const k in PRECIO)if(c[k]&&precio(k,c[k][0])&&!j.tengo.includes(clave(k,c[k][0])))j.tengo.push(clave(k,c[k][0]))}
    j.act=j.act.filter(a=>RETOS.some(r=>r.id===a.id&&(!r.bb||hayBebe())));nuevos();s.son={v:1,tts:true,...(typeof s.son?.m==='boolean'?s.son:{m:true,s:true})};Son.pref(s.son);icono();pinta();setInterval(pinta,15e3)},
  ev,tiene,precio,compra,abre,aviso,
  regala(k,i){const c=clave(k,i);if(!j.tengo.includes(c))j.tengo.push(c)},
  suma(n){j.mon+=n;pinta();api.guardar()},
  premio(n,t){j.mon+=n;pinta();setTimeout(()=>Son.toca('reto'),700);aviso(`<b>${t}</b> +${n} ${MON}`);api.guardar()}};
}
