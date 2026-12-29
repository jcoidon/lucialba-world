// Manejo de la casa: mover, tocar, decorar.
{
const $=i=>document.getElementById(i),esc=$('escena'),rol=$('rol');
let H,vest,modo='jugar',sel=null,ultimo=0;
const MCOL=['#f7a8c0','#f58a8a','#f8bf8a','#fbe3b0','#a9d8a0','#8fd6cf','#9cc9f0','#c9b2ee','#e6b588','#b98560','#fff6e6','#8b8398',ARCO];
const PCOL=['#fdeeb5','#e7d3f3','#fbd3de','#cfeae6','#cfe3f7','#fdf0c0','#fbd9bd','#d8ecc8','#f4efe8'], SCOL=['#e8bd90','#efb595','#c98f62','#d9c3ae','#a9d8d0','#f2b8c6','#c7b6e2'];
// Los perros que viven en esta casa, y los que caben en la camita
const canes=()=>vest.viven().filter(esPerro), camitaLibre=k=>!canes().some(q=>q!==k&&H.q[q].en==='camita');
const PERS=['p0','p1','p2','p3','p4'], NOMP={p4:'Hermana',p0:'Niña',p1:'Niño',p2:'Mamá',p3:'Papá',perro:'Perro'}, esPersona=i=>PERS.includes(i), dat=i=>/^p\d+$/.test(i)&&vest.persona(+i.slice(1))||{}, mayor=i=>i==='p2'||i==='p3'||/mayor|abu/.test(dat(i).edad||''), esc_=i=>(dat(i).cr?EDADES[dat(i).edad][2]:mayor(i)?.43:.36)*(dat(i).alt||1), alto=i=>dat(i).edad==='bebe'?760*esc_(i):(1190+200*((dat(i).pie||1)-1))*esc_(i), quienEs=k=>+k.slice(1)+(+k.slice(1)>1?1:0), esBebe=i=>dat(i).edad==='bebe', esChico=i=>i==='p1'||i==='p3'||!!(dat(i).cr&&dat(i).chico);
// Da de alta en la casa a un personaje creado en el vestidor
function alta(k,x){const d=dat(k),E=EDADES[d.edad];Habla.prepara([k]);if(!PERS.includes(k)){PERS.push(k);PERSONAS.push(k)}NOMP[k]=d.nom||E[d.chico?0:1];PIJ[k]=d.chico?'#9cc9f0':'#f7a8c0';FRASES[k]=FRASE_EDAD[d.edad];Son.tono(k,E[3]*(d.chico?.82:1),d.edad==='mayor'?(d.chico?.7:1.15):d.edad==='abu'?(d.chico?.6:1):d.edad==='peque'?1.95:d.chico?1.45:1.7);if(!H.q[k])H.q[k]={x:x??800,y:955,h:H.h||'dorm'};if(d.edad==='bebe'){H.bebe=1;ponBB(d);cosasBebe();if(DORMIR[H.q[k].en]&&H.q[k].en!=='cuna')H.q[k].en=null}else{delete H.q[k].br;if(['cuna','trona'].includes(H.q[k].en))H.q[k].en=null}}
// La cuna, la trona, el biberón y el sonajero salen con el primer bebé
function cosasBebe(){if(!H.bebe){H.m.cuna.g=H.m.trona.g=1;return}if(H.bebe===1){H.bebe=2;delete H.m.cuna.g;delete H.m.trona.g}
  if(H.q.bibe.g){const t=H.m.mesa,a=t.t||1;H.q.bibe=t.g?{x:800,y:930,h:'cocina'}:{x:t.x+70*a,y:t.y-196*a,en:'mesa',h:'cocina'}}if(H.q.sona.g)H.q.sona={x:1890,y:955,h:'padres'}}
const cont=()=>{for(const k in DEF)H.q[k]??=mayor(k)?(([x,y])=>({x,y,h:H.h||'dorm'}))(HABS[H.h||'dorm'].pos[k]):{...DEF[k]};for(const k in MUEBLES)H.m[k]??={x:MUEBLES[k].x,y:MUEBLES[k].y,c:MUEBLES[k].c,...(MUEBLES[k].precio?{g:1}:{})}};
// Habitación en la que estamos y qué hay en ella
const hab=()=>H.h||'dorm', mio=k=>(MUEBLES[k].hab||'dorm')===hab(), aqui=q=>!!H.q[q]&&(H.q[q].h||'dorm')===hab(), piel=()=>hab()==='dorm'?H:((H.hs??={})[hab()]??={pared:HABS[hab()].pared,suelo:HABS[hab()].suelo});
// Estado de un rato, que no se guarda: puerta abierta, fuego, agua...
const EST={}, techo=()=>Object.keys(MUEBLES).find(k=>mio(k)&&MUEBLES[k].s==='techo');
const lados=()=>HABS[hab()].x||[0,1600];
const guarda=()=>vest.guardar(), tam=k=>H.m[k]?.t||1;
// Dónde se duerme y cómo se coloca la cabeza en cada sitio
const ROP={armario:1,armarioP:1}, DORMIR={cama:[-251,-172],saco:[-252,-84],camaP:[-262,-156],cuna:[-196,-190]}, CAMAS=['cama','camaP','saco'], camasDe=k=>esBebe(k)?['cuna']:CAMAS, dentro=c=>PERS.filter(k=>H.q[k].en===c), cabe=c=>dentro(c).length<(MUEBLES[c].plazas||1), ev=(n,d)=>Juego.ev(n,d);
const enCama=c=>Object.keys(H.q).find(k=>esPersona(k)&&(c?H.q[k].en===c:DORMIR[H.q[k].en]));
const estiloPared=()=>{const c=piel().pared,s=piel().suelo,l=osc(c,.35),A=HABS[hab()],[iz,de]=A.lados||['#a9ddd6','#fbe6a2'],[a,b]=lados(),p=a+150,q=b-150,W=b-a,m=(a+b)/2;
 if(A.fuera)return(A.fondo||fondoJardin)(c,s,H,a,b);
 const Y=[700,765,832,910,1000],X=(x,y)=>(m+(x-m)*(1+(y-700)/300*(150/(W/2-150)))).toFixed(0),tablas=A.losas?Array.from({length:Math.round((q-p)/108)+1},(_,i)=>`M${p+i*108} 700L${X(p+i*108,1000)} 1000`).join(''):[0,1,2,3].map(f=>Array.from({length:Math.ceil((q-p)/300)},(_,i)=>{const x=p+[180,50,150,290][f]+i*300;return x<q?`M${X(x,Y[f])} ${Y[f]}L${X(x,Y[f+1])} ${Y[f+1]}`:''}).join('')).join('');
 const teja=g=>Array.from({length:Math.ceil((q-p)/1300)+1},(_,i)=>G(`translate(${(Math.floor((p-150)/1300)+i)*1300} 0)`,g)).join('');
 return `<rect x="${a}" width="${W}" height="1000" fill="${cla(c,.55)}"/><path d="M${p} 90H${q}V700H${p}Z" fill="${c}"/>`+recorte(`M${p} 90H${q}V700H${p}Z`,A.losas?Array.from({length:6*Math.ceil((q-p)/108+1)},(_,i)=>{const n=Math.ceil((q-p)/108+1);return C(p+40+i%n*108+(i/n|0)%2*54,170+(i/n|0)*112,7,cla(c,.7),0)}).join(''):teja([[230,190],[620,170],[330,560],[610,520],[1000,190],[1260,220],[1380,150],[960,520],[1220,560],[210,520]].map(([x,y],i)=>G(`translate(${x} ${y}) rotate(${i*23}) scale(${1.1+i%3*.35})`,`<polygon points="${PUNTAS}" fill="#fff0a8" opacity=".8"/>`)).join('')+[[540,130],[260,300],[660,430],[1190,150],[1040,300],[1400,330],[700,620]].map(([x,y])=>C(x,y,6,cla(c,.7),0)).join('')))+`<path d="M${a} 0L${p} 90V700L${a} 830Z" fill="${iz}"/><path d="M${b} 0L${q} 90V700L${b} 830Z" fill="${de}"/>
 ${A.losas?[[40,150],[110,210],[50,300],[110,380],[45,470],[105,560],[45,640]].map(([x,y])=>C(a+x,y,6,cla(iz,.6),0)).join(''):''}
 <path d="M${p} 90H${q}L${b} 0V-2H${a}V0Z" fill="${cla(c,.75)}"/><path d="M${a} 0L${p} 90H${q}L${b} 0V24L${q-0} 112H${p}L${a} 24Z" fill="#fff8ef" stroke="${l}" stroke-width="4"/>
 ${A.techo?fondoDesvan(a,b):''}<path d="M${p} 700H${q}L${b} 830V1000H${a}V830Z" fill="${s}"/><path d="M${a+75} 765H${b-75}M${a} 832H${b}M${a} 910H${b}${tablas}" stroke="${osc(s,.25)}" stroke-width="4" fill="none" opacity=".55"/>
 <path d="M${a} 806L${p} 676H${q}L${b} 806V834L${q} 702H${p}L${a} 834Z" fill="#fff8ef" stroke="${l}" stroke-width="4"/>`};
// Pone un punto de la habitación en el centro de la pantalla
const centra=x=>{const[a,b]=lados();rol.scrollLeft=(x-a)/(b-a)*rol.scrollWidth-rol.clientWidth/2};
const mueble=(k,capa)=>{const f=MUEBLES[k],o=H.m[k],on=!!H.luz[k],oc=DORMIR[k]&&enCama(k);const d=capa==='a'?f.a?.(o.c,H,on,oc,EST):f.f(o.c,H,on,oc,EST);
 return d?`<g data-m="${k}" transform="translate(${o.x} ${o.y}) scale(${tam(k)})"${sel===k?' class="sel"':''}><g class="cu">${d}</g></g>`:''};
// Asientos
const asientos=()=>Object.keys(MUEBLES).filter(n=>mio(n)&&!H.m[n].g&&MUEBLES[n].asientos).flatMap(n=>MUEBLES[n].asientos.map(([a,b],i)=>({n,i,x:H.m[n].x+a*tam(n),y:H.m[n].y+b*tam(n)})));
const libres=k=>asientos().filter(z=>(k&&esBebe(k)?!/bici|casaArbol/.test(z.n):!MUEBLES[z.n].bebe)&&!PERS.some(q=>H.q[q].en===z.n&&H.q[q].s===z.i)), sentado=o=>!!(o.en&&MUEBLES[o.en]?.asientos&&o.s>=0);
const ponSitio=(k,z)=>Object.assign(H.q[k],{en:z.n,s:z.i,x:z.x,y:z.y+252*esc_(k)});
function sienta(k,z){ponSitio(k,z);Son.toca('sienta');pinta();salto(`[data-q=${k}] .cu`,'aterriza');ev('sienta');guarda();
  if(z.n==='columpio'||(z.n==='casaArbol'&&z.i===2)||z.n==='caballito'){Son.toca('fiu');frase(k,z.n==='caballito'?['yuju','corre']:['yuju','alto','otra'],.6);if(z.n==='columpio')ev('columpio')}
  if(z.n==='bici')setTimeout(()=>{if(!arr&&H.q[k].en==='bici'&&hab()==='entrada')COCINA.bici(H.m.bici)},350);
  if(z.n==='tobogan'){const baja_=()=>{if(H.q[k].en!=='tobogan'||hab()!=='jardin'||modo!=='jugar')return;if(arr)return setTimeout(baja_,300);COCINA.tobogan(H.m.tobogan)};setTimeout(baja_,450)}}
const levanta=k=>{const o=H.q[k],m=H.m[o.en];o.en=null;delete o.s;o.y=Math.min(985,m.y+80)};
// Bebé en brazos: dónde queda respecto a los pies de quien lo lleva
const enBrazos=(k,q)=>{const r=esc_(q)/esc_(k);return[(40+165*r)*esc_(k),-(282-200*r)*esc_(k)].map(v=>Math.round(v))};
// Lo que cambia en el dibujo del bebé según lo que esté haciendo
const conChupete=k=>H.q[k].chup??dat(k).bb?.mouth?.id==='chupete';
const deBebe=k=>({chup:H.q[k].chup,bebiendo:EST.bibe?.[k],desnudo:!!EST.panal?.[k]||menu===k&&cual_==='panal'});
// Pañal nuevo: se ve un momento sin la ropita y luego se vuelve a vestir solo
function cambiaPanal(k,p){const o=H.q[k];dat(k).bb.diaper={...dat(k).bb.diaper,color:p.color,estampado:p.estampado};calma(k,'panal');Son.toca('panal');rato('panal',k,BEBE_ESQUEMA.cambiar_panal.vuelve_a_los_ms);salto(`[data-q=${k}] .cu`);globo(o.x,cabezaY(k),any(['¡Qué limpito!','¡A-gú!','¡Pañal nuevo!']),1800);ev('panal',k);guarda()}
const bebeSuelto=q=>{const o=H.q[q],per=dat(q),wa=EST.llora?.[q];return G(`scale(${esc_(q)}) translate(-448 -1062)`,capas({...per,...deBebe(q),manta:0,cara:wa?['lloro',per.cara[1]]:o.cara?[o.cara,per.cara[1]]:per.cara},false).replace(/<ellipse[^>]*opacity=".2"\/>/,''))+(wa?G(`translate(78 ${-alto(q)-24})`,P('M-44-44C-44-70 44-70 44-44V14C44 38 6 38-8 38L-30 62L-26 36C-44 34-44 24-44 10Z','#fff',5,{l:'#43203a'})+G('translate(0 -12) scale(.95)',ICO[wa]())):'')};
const brazoD=(k,q)=>{const e=esc_(k),[a,b]=enBrazos(k,q),p=dat(k).piel,w=108*esc_(q),d=`M${a+w} ${b-86*esc_(q)*1.6}C${a+w*1.1} ${b-10} ${a} ${b+4} ${a-w*.75} ${b-26}`;return L(d,tintaPiel(p),46*e)+L(d,p,34*e)+C(a-w*.8,b-28,21*e,p,4,tintaPiel(p))};
// Antes de pintar, cada bebé en brazos sigue a quien lo lleva
function sigueBebes(){
  // Lo que alguien lleva en la mano va con él; si se acuesta o se marcha, se cae al suelo
  for(const k in H.q){const o=H.q[k];if(!o.mano)continue;const c=H.q[o.mano];if(!PERS.includes(o.mano)||!c||c.h===FUERA||DORMIR[c.en]){o.y=lim(o.y+90,790,985);delete o.mano;delete o.ma;continue}const[a,b]=enMano(o.mano,o.ma);o.h=c.h||'dorm';o.x=c.x+a;o.y=c.y+b}for(const q of PERS){const o=H.q[q];if(!o.br)continue;const c=H.q[o.br];if(!c||!esBebe(q)||esBebe(o.br)||DORMIR[c.en]){if(c){o.x=c.x;o.y=960}delete o.br;continue}const[a,b]=enBrazos(o.br,q);o.en=null;delete o.s;o.h=c.h||'dorm';o.x=c.x+a;o.y=c.y+b}}
const enMano=(k,ma)=>[Math.round(ma*158*esc_(k)),-Math.round(206*esc_(k))];
// Le da algo a alguien: a la mano libre más cercana; si tiene las dos ocupadas, suelta lo que llevaba en esa
function aMano(k,q){const o=H.q[k],lleva=m=>Object.keys(H.q).find(x=>x!==k&&H.q[x].mano===q&&H.q[x].ma===m),ma=o.x<H.q[q].x?-1:1,m=!lleva(ma)?ma:!lleva(-ma)?-ma:ma,x=lleva(m);if(x){const z=H.q[x];delete z.mano;delete z.ma;z.x=lim(z.x+m*70,lados()[0]+60,lados()[1]-60);z.y=Math.min(985,H.q[q].y+10)}
  o.en=null;o.mano=q;o.ma=m;Son.toca('magia');pinta();salto(`[data-q=${k}] .cu`);globo(H.q[q].x,cabezaY(q),any(['¡Para mí!','¡Gracias!','¡Qué chulo!','¡Me encanta!']));ev('mano',q);guarda()}
const puedeBrazos=(c,q)=>c!==q&&aqui(c)&&!esBebe(c)&&dat(c).edad!=='peque'&&!DORMIR[H.q[c].en]&&!PERS.some(z=>z!==q&&H.q[z].br===c);
function aBrazos(q,c){Object.assign(H.q[q],{br:c,en:null});delete H.q[q].s;Son.toca('magia');pinta();calma(q,'brazos');salto(`[data-q=${q}] .cu`);frase(c,['quiero'],.7,0,'libre');ev('brazos',c);guarda()}
/* ---------- el bebé llora y se calma ---------- */
function llora(q,w){(EST.llora??={})[q]=w;pinta();w==='biberon'&&Habla.playIntent(q,'hambre',{ya:1})||Son.toca('llanto');let n=0;clearInterval(llora[q]);llora[q]=setInterval(()=>{if(!EST.llora?.[q]||!aqui(q)||++n>7){clearInterval(llora[q]);if(EST.llora?.[q]){delete EST.llora[q];BIEN[q]=Date.now();if(!arr)pinta()}return}if(n%2===0&&hayCasa())Son.toca('llanto')},4500);globo(H.q[q].x,cabezaY(q)-125,DESEO[w][0],2200)}
const BIEN={},hayCasa=()=>!$('casa').hidden&&$('ciudad').hidden&&!document.hidden&&!document.querySelector('dialog[open]')&&$('portada').hidden;
// Cualquier mimo le vale; si es justo lo que pedía, el globo lo celebra
function calma(q,c){BIEN[q]=Date.now();const w=EST.llora?.[q],o=H.q[q];if(w){delete EST.llora[q];clearInterval(llora[q])}if(DORMIR[o.en])return w&&ev('calma',c);o.cara='risa';clearTimeout(toca['t'+q]);toca['t'+q]=setTimeout(()=>{delete o.cara;if(!arr)pinta()},2000);if(!arr)pinta();setTimeout(()=>Habla.playIntent(q,c==='biberon'?'rico':'risa',{ya:1})||Son.toca('risita'),250);if(w){globo(o.x,cabezaY(q),w===c?'¡Era eso!':'¡Ya está!');ev('calma',c)}else if(c==='brazos')globo(o.x,cabezaY(q),any(['¡Aúpa!','¡A-gú!']))}
setInterval(()=>{if(!H||modo!=='jugar'||arr||menu||!hayCasa()||Object.keys(EST.llora||{}).length)return;for(const q of PERS){const o=H.q[q];if(!esBebe(q)||!aqui(q))continue;BIEN[q]??=Date.now();if(DORMIR[o.en]||o.br||conChupete(q)||EST.gatea?.[q]||EST.bibe?.[q]||Date.now()-BIEN[q]<8e4||Math.random()>.3)continue;return llora(q,any(['biberon','chupete','brazos',...(hab()==='padres'?['dormir']:[])]))}},8000);
function tomaBibe(q){if(EST.bibe?.[q])return;const o=H.q[q];delete o.chup;if(EST.llora?.[q]){delete EST.llora[q];clearInterval(llora[q]);var w=1}Son.toca('chupa');rato('bibe',q,2600);setTimeout(()=>{if(!aqui(q))return;if(w)(EST.llora??={})[q]='biberon';calma(q,'biberon');if(!w)globo(H.q[q].x,cabezaY(q),any(['¡Qué rico!','¡Más, más!','¡Burp!']));ev('biberon');guarda()},2650)}
function gatea(q){const o=H.q[q],[A,B]=lados();o.en=null;delete o.s;delete o.br;const x0=o.x,de=o.x>(A+B)/2?-1:1,s=Math.random()<.7?de:-de,x1=lim(x0+s*330,A+130,B-130),t0=performance.now(),D=2700;(EST.gatea??={})[q]=x1>x0?1:-1;pinta();Son.toca('risita');ev('gatea');
  const fin=()=>{delete EST.gatea?.[q];if(!arr)pinta();asoma();BIEN[q]=Date.now();guarda()},f=t=>{if(arr||!aqui(q)||!EST.gatea?.[q])return fin();const u=Math.min(1,Math.max(0,(t-t0)/D));o.x=x0+(x1-x0)*u;esc.querySelector(`[data-q=${q}]`)?.setAttribute('transform',`translate(${o.x} ${o.y})`);u<1?requestAnimationFrame(f):fin()};requestAnimationFrame(f)}
function quien(k){
  const o=H.q[k],m=o.en&&H.m[o.en],bl=EST.baila?.[k];let x=o.x,y=o.y,d,espalda='';
  if(esPersona(k)){const per=vest.persona(+k.slice(1));
    if(DORMIR[o.en]&&esBebe(k)){const t=tam(o.en);x=m.x+DORMIR.cuna[0]*t;y=m.y+DORMIR.cuna[1]*t;d=G(`scale(${t})`,G(`rotate(-90) scale(${esc_(k)}) translate(-448 -470)`,capas({...per,sentado:0,manta:0,cara:['dormida',per.cara[1]]},false).replace(/^<ellipse[^>]*>/,''))+`<g class="zz">${L('M60-90h22l-22 22h22',tinta('#8a5cc2'),6)}${L('M98-124h28l-28 28h28',tinta('#8a5cc2'),7)}</g>`)}
    else if(DORMIR[o.en]){const t=tam(o.en);x=m.x+DORMIR[o.en][0]*t;y=m.y+(DORMIR[o.en][1]-(o.en==='camaP'&&dentro('camaP')[0]===k?92:0))*t;d=G(`scale(${t})`,G(`rotate(-90) scale(${esc_(k)}) translate(-448 0)`,capas({...per,cara:['dormida',per.cara[1]],espalda:['nada',''],extra:/gorr|pesc|boina|cascos|corona|pirata|mago|vikingo/.test(per.extra[0])?['nada','']:per.extra,gafas:['nada',''],pulsera:['nada','']},false).replace(/^<ellipse[^>]*>/,''))+`<g class="zz">${L('M40-120h26l-26 26h26',tinta('#8a5cc2'),7)}${L('M86-160h36l-36 36h36',tinta('#8a5cc2'),8)}</g>`)}
    else{// Con un bebé en brazos se baila sin soltar las manos; al dar la vuelta se ve la espalda
    bailando=!!bl&&!PERS.some(q=>H.q[q].br===k);if(bl?.b==='vueltas')espalda=G(`scale(${esc_(k)}) translate(-448 -1062)`,capas({...per,manta:0},true));
    d=G(`scale(${esc_(k)}) translate(-448 -1062)`,capas({...per,...(esBebe(k)?{gatea:EST.gatea?.[k]&&1,...deBebe(k),...(bl?{manta:0}:{})}:{}),sentado:sentado(o)&&(o.en==='tobogan'?'rampa':true),cara:EST.llora?.[k]?['lloro',per.cara[1]]:EST.canta?.[k]||bl?['risa',per.cara[1]]:o.cara?[o.cara,per.cara[1]]:per.cara},false))
    bailando=false}
    if(EST.canta?.[k])d+=[[-84,0],[70,.5],[96,1]].map(([a,t])=>G(`translate(${a} ${-alto(k)*.82})`,`<g class="sube nota" style="animation-delay:${t}s">${G('scale(1.25)',ICO.cantar())}</g>`)).join('');
    if(EST.gatea?.[k]>0)d=G('scale(-1 1)',d);
    const wa=EST.llora?.[k];if(wa&&!DORMIR[o.en])d+=G(`translate(78 ${-alto(k)-34})`,`<g class="pop">${P('M-44-44C-44-70 44-70 44-44V14C44 38 6 38-8 38L-30 62L-26 36C-44 34-44 24-44 10Z','#fff',5,{l:'#43203a'})}${G('translate(0 -12) scale(.95)',ICO[wa]())}</g>`);
    // El bebé en brazos va dentro de quien lo lleva, así se mueven juntos
    if(!DORMIR[o.en])for(const q of PERS)if(H.q[q].br===k){const[a,b]=enBrazos(k,q);d+=G(`translate(${a} ${b})`,`<g data-q="${q}" role="img" aria-label="${NOMP[q]}"><g class="cu">${bebeSuelto(q)}</g></g>`)+brazoD(k,q)}
    if(!DORMIR[o.en])for(const q in H.q)if(H.q[q].mano===k){const[a,b]=enMano(k,H.q[q].ma);d+=G(`translate(${a} ${b})`,`<g data-q="${q}" role="img" aria-label="${NJ[q]||Objetos.nombre(q)}"><g class="cu">${G('scale(.85)',cosa(q))}</g></g>`)}}
  else if(esPerro(k)){const s=o.en==='camita';if(s){x=m.x+14*(vest.perro(k).dir<0?-1:1);y=m.y-26*tam('camita')}d=(s?'':E(8,-2,96,12,'#3a1028',0).replace('/>',' opacity=".18"/>'))+(s?G(`scale(${tam('camita')})`,perroDir(vest.perro(k),s)):perroDir(vest.perro(k),s))}
  else if(o.r){d=prenda(o.r);if(ROP[o.en]){const t=tam(o.en),z=PERCHA[+k.slice(1)];x=m.x+z[0]*t;y=m.y+z[1]*t;d=G(`scale(${t})`,d)}}
  else{d=cosa(k);if(o.en==='nevera'){const t=tam('nevera');x=m.x+HUECO[k][0]*t;y=m.y+HUECO[k][1]*t;d=G(`scale(${.84*t})`,d)}}
  {const c=o.en&&FLOTA(o,tam(o.en));if(c)d=recorte(`M-400-900H400V${(m.y+c-o.y).toFixed(0)}H-400Z`,d)}
  if(o.en==='tipi'&&sentado(o)&&!mayor(k)){const t=tam('tipi'),a=m.x-o.x,b=m.y-o.y;d=recorte(`M${a} ${b-540*t}L${a+228*t} ${b}H${a-228*t}Z`,d)}
  if(o.en==='casaArbol'&&o.s===2){const t=tam('casaArbol');d=GIRO((m.x+238*t-o.x).toFixed(0),(m.y-318*t-o.y).toFixed(0),10,d,1.8)}
  if(o.en==='columpio'&&sentado(o)){const t=tam('columpio');d=GIRO(0,(m.y-430*t-o.y).toFixed(0),9,d,1.7)}
  if(o.en==='caballito'&&sentado(o))d=GIRO((m.x-o.x).toFixed(0),(m.y-20*tam('caballito')-o.y).toFixed(0),8,d,1.3);
  if(EST.baila?.[k])d=Baile.monta(d,EST.baila[k],espalda);
  return `<g data-q="${k}" transform="translate(${x} ${y})" role="img" aria-label="${esPerro(k)?vest.perro(k).nombre||'Perro':NOMP[k]||(o.r?PIEZAS[o.r[0]][o.r[1]].n:NJ[k]||Objetos.nombre(k))}"><g class="cu${EST.canta?.[k]&&!EST.baila?.[k]?' canta':''}${o.en==='bici'&&EST.bici?' paseo':''}">${d}</g></g>`;
}
function pinta(){
  if(!H)return;sigueBebes();const[LA,LB]=lados(),vb=`${LA} 0 ${LB-LA} 1000`;if(esc.getAttribute('viewBox')!==vb){esc.setAttribute('viewBox',vb);esc.style.aspectRatio=(LB-LA)/1000}
  let g=estiloPared();
  const ms=Object.keys(MUEBLES).filter(k=>mio(k)&&!H.m[k].g),qs=Object.keys(H.q).filter(k=>aqui(k)&&!H.q[k].g&&(H.q[k].en!=='nevera'||EST.abierta&&!H.m.nevera.g)&&(!ROP[H.q[k].en]||EST['arm'+PERCHA[+k.slice(1)][2]]&&!H.m[H.q[k].en].g)&&(!MUEBLES[H.q[k].en]?.cont||EST['ab_'+H.q[k].en]||H.m[H.q[k].en].g)),tc=techo();
  const sobre=k=>qs.filter(q=>H.q[q].en===k).sort((a,b)=>(MUEBLES[k].mesa?esPersona(b)-esPersona(a):0)||H.q[a].x-H.q[b].x).map(quien).join('');
  for(const k of ms.filter(k=>MUEBLES[k].s!=='suelo'))g+=mueble(k)+sobre(k);
  for(const k of ms.filter(k=>MUEBLES[k].alf))g+=mueble(k);
  const pisos=[...ms.filter(k=>MUEBLES[k].s==='suelo'&&!MUEBLES[k].alf).map(k=>({y:H.m[k].y,d:()=>MUEBLES[k].a?mueble(k,'a')+sobre(k)+mueble(k):mueble(k)+sobre(k)})),...qs.filter(q=>!H.q[q].br&&!H.q[q].mano&&(!H.q[q].en||H.m[H.q[q].en]?.g)).map(q=>({y:H.q[q].y+.5,d:()=>quien(q)}))].sort((a,b)=>a.y-b.y);
  for(const p of pisos)g+=p.d();
  const luces=ms.filter(k=>MUEBLES[k].luz&&H.luz[k]);
  if(H.noche)g+=`<rect x="${LA}" width="${LB-LA}" height="1000" fill="#1d1a52" opacity="${H.luz[tc]&&!H.m[tc].g?.15:.48}" pointer-events="none"/>`;
  g+=`<defs><radialGradient id="brillo"><stop stop-color="#fff0b0" stop-opacity=".75"/><stop offset="1" stop-color="#ffdf80" stop-opacity="0"/></radialGradient></defs>`+luces.map(k=>{const[a,b,r]=MUEBLES[k].luz;return`<circle cx="${H.m[k].x+a*tam(k)}" cy="${H.m[k].y+b*tam(k)}" r="${r*tam(k)}" fill="url(#brillo)" opacity="${H.noche?.8:.28}" pointer-events="none"/>`}).join('');
  esc.innerHTML=g+circulos()+'<g id="globo" pointer-events="none"></g>';
  $('casa').dataset.modo=modo;$('nav').hidden=modo!=='jugar';panel();
}
/* ---------- circulitos alrededor de la cabeza ---------- */
let menu=null,cual_=false;// cual_: el corro enseña los bailes o los pañales para elegir
const visto=()=>{const r=rol.getBoundingClientRect(),a=punto({clientX:r.left,clientY:0}).x,b=punto({clientX:r.right,clientY:0}).x;const[c,d]=lados();return[Math.max(c,a),Math.min(d,b)]};
function acciones(k){const o=H.q[k];if(cual_==='panal')return PANALES.map((p,i)=>['n_'+i,p.n]);if(cual_)return Object.keys(BAILES).map(b=>['b_'+b,BAILES[b].n]);
  if(esPerro(k))return[['ropa','Ropa'],['caricia','Mimos'],['hablar','Ladrar'],['truco','Truco'],...(mio('camita')&&!H.m.camita.g&&camitaLibre(k)?[['dormir','Dormir']]:[])];
  if(esBebe(k)){const cu=mio('cuna')&&!H.m.cuna.g&&cabe('cuna');return[['ropa','Ropa'],...(o.br?[['bajar','Al suelo']]:[['gatear','Gatear']]),['hablar','Hablar'],['biberon','Biberón'],['panal','Pañal'],['chupete',conChupete(k)?'Quitar':'Chupete'],...(!o.br&&PERS.some(c=>puedeBrazos(c,k))?[['brazos','Brazos']]:[]),...(cu?[['dormir','Dormir']]:[])]}
  const cama=CAMAS.some(c=>mio(c)&&!H.m[c].g&&cabe(c));
  return[['ropa','Ropa'],[vest.persona(+k.slice(1)).dia?'dia':'pijama',vest.persona(+k.slice(1)).dia?'Vestirse':'Pijama'],['cantar','Cantar'],['hablar','Hablar'],['bailar','Bailar'],...(sentado(o)?[['levantar','Arriba']]:cama?[['dormir','Dormir']]:libres(k).length?[['sentar','Sentarse']]:[])]}
function circulos(){
  if(!menu||modo!=='jugar'||!aqui(menu)||DORMIR[H.q[menu].en])return'';const k=menu,o=H.q[k],l=acciones(k),pe=esPerro(k),[a,b]=visto(),r=Math.min(pe?190:mayor(k)?238:218,(b-a)/2-58),
   x=lim(o.x-(pe?62*(vest.perro(k).dir<0?-1:1):0),a+r+52,Math.max(a+r+52,b-r-52)),y=Math.max(r+130,o.y-(pe?(o.en==='camita'?90:128):esBebe(k)?130:712*esc_(k)));
  const n=l.length,ini=n>7?-197:n>5?-172:-160,fin=-180-ini;
  return `<g id="menu">${l.map(([id,t],i)=>{const g=(ini+(fin-ini)*i/(n-1))*Math.PI/180,X=x+r*Math.cos(g),Y=y+r*Math.sin(g);return`<g data-acc="${id}" transform="translate(${X.toFixed(0)} ${Y.toFixed(0)})" role="button" aria-label="${t}"><g class="pop" style="animation-delay:${i*.03}s"><circle r="51" fill="#fffdf8" stroke="#43203a" stroke-width="5"/>${G('translate(0 -11)',ICO[id]())}<text y="33" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="18" fill="#43203a">${t}</text></g></g>`}).join('')}</g>`}
// Lleva la vista hasta el personaje y abre sus circulitos
function abreMenu(k){
  const o=H.q[k],[a,b]=visto(),e=rol.scrollLeft,m=esc.getScreenCTM().a,fin=lim(e+(o.x-(esPerro(k)?40:0)-(a+b)/2)*m,0,rol.scrollWidth-rol.clientWidth),ya=()=>{if(arr||!aqui(k))return;menu=k;cual_=false;pinta();salto(`[data-q=${k}] .cu`)};
  pinta();if(Math.abs(fin-e)<4||b-a>1100)return ya();
  const t0=performance.now(),dur=matchMedia('(prefers-reduced-motion:reduce)').matches?1:200,f=t=>{if(arr)return;const u=Math.max(0,Math.min(1,(t-t0)/dur));rol.scrollLeft=e+(fin-e)*u*(2-u);u<1?requestAnimationFrame(f):ya()};requestAnimationFrame(f)}
// Frase grabada de una de las niñas, con su globo. Devuelve si ha podido decirla
const nena=k=>k==='p0'||k==='p4';
function frase(k,ks,a=0,y,modo){const r=Habla.deLista(k,ks,{a,modo});if(!r)return false;if(r.text&&!r.cola)setTimeout(()=>{if(aqui(k)&&!arr)globo(H.q[k].x,y||cabezaY(k),r.text,Math.max(1500,r.ms-a*1000))},a*1000);return true}
const yuju=(k,a)=>frase(k,['yuju'],a); // el grito de alegría de quien se tira, se columpia o monta en bici
const algunNene=()=>{const l=CON_VOZ.filter(aqui);return any(l.length?l:CON_VOZ)};
function charlaPapa(){const h=hab(),n=['p0','p4'].some(aqui),l=['equipo','jugar','chiste','risa'];if(n)l.push('cinco','orgullo','quiero','quiero','chicas');if(canes().some(aqui))l.push('perrito');if(h==='cocina')l.push('tortilla','tortilla','huele','comer');if(h==='patio')l.push('huele','comer','agua');if(H.noche)l.push('noches',...(n?['cama','cama']:[]));const v=l.filter(x=>x!==charla.p3);return charla.p3=any(v)}
// Papá ronca un ratito después de dormirse
const ronca=()=>{clearTimeout(ronca.t);ronca.t=setTimeout(()=>{if(aqui('p3')&&DORMIR[H.q.p3.en])frase('p3',['ronca'],0,520)},3600)};
// Lo que dice el niño según dónde esté y con quién
function charlaNino(){const h=hab(),l=['hola','casa','hoy','idea','corre'];if(PERSONAS.some(q=>q!=='p1'&&aqui(q)))l.push('equipo','mirad','venid','risa');if(canes().some(aqui))l.push('perrito','bueno');if(h==='cocina')l.push('hambre','hambre','hambre');if(h==='patio')l.push('agua','fria');if(h==='jardin')l.push('rapido','otra');if(H.noche)l.push('sueno','sueno','noches');const v=l.filter(x=>x!==charla.p1&&CORTE.p1[x]);return charla.p1=any(v)}
// Lo que puede decir cualquiera de los demás: mamá y los personajes creados
function charlaDe(k){const h=hab(),l=['hola','casa','hoy','idea','corre','happy'],otros=PERS.some(q=>q!==k&&aqui(q));if(otros)l.push('equipo','risa','mirad','quiero','quiero','venid');if(canes().some(aqui))l.push('perrito','bueno');if(h==='cocina')l.push('hambre','hambre','huele');if(h==='patio')l.push('agua','fria','huele');if(h==='jardin')l.push('rapido','otra');if(h==='salon')l.push('dance');if(H.noche)l.push('sueno','sueno','noches');return l}
function charla(k){if(k==='p3')return charlaPapa();if(k==='p1')return charlaNino();const otra=k==='p0'?'p4':'p0',h=hab(),l=['hola','casa','hoy','risa','corre'];if(aqui(otra))l.push('amiga','amiga');if(aqui('p2'))l.push('mama','mama');if(aqui('p3'))l.push('papa','papa');if(canes().some(aqui))l.push('perrito','bueno');if(h==='cocina')l.push('hambre','hambre','hambre');if(h==='patio')l.push('agua','fresca');if(h==='jardin')l.push('alto','otra');if(H.noche)l.push('sueno','sueno','noches');if(h==='padres')l.push('nova');const v=l.filter(x=>x!==charla[k]);return charla[k]=any(v.length?v:l)}
const rato=(que,k,ms)=>{(EST[que]??={})[k]=1;pinta();clearTimeout(rato[que+k]);rato[que+k]=setTimeout(()=>{delete EST[que]?.[k];if(!arr)pinta()},ms)};
const cabezaY=k=>H.q[k].y-(esPerro(k)?210:alto(k));
// Pone a bailar: quien, qué baile y desde cuándo
const baila=l=>{const t=performance.now();EST.baila={...EST.baila,...Object.fromEntries(l.map(([k,b])=>[k,{b,t,bebe:esBebe(k),perro:esPerro(k)}]))};for(const[k]of l){clearTimeout(rato['baila'+k]);rato['baila'+k]=setTimeout(()=>{delete EST.baila?.[k];if(!arr)pinta()},Baile.DURA)}pinta();Baile.anima(esc,()=>EST.baila)};
function accion(id){const k=menu,o=H.q[k];menu=null;if(!k)return;
  if(id==='bailar'){menu=k;cual_=true;Son.toca('tic');return pinta()}
  if(id==='panal'){menu=k;cual_='panal';Son.toca('suelta');return pinta()}
  if(id.startsWith('n_'))return cambiaPanal(k,PANALES[+id.slice(2)]);
  if(id.startsWith('b_')){if(sentado(o))levanta(k);Son.toca('ritmo');baila([[k,id.slice(2)]]);if(!esPerro(k))frase(k,['dance'],.1);ev('baila',k);return guarda()}
  const F_={
   gatear(){gatea(k)}, biberon(){tomaBibe(k)}, bajar(){const c=H.q[o.br];delete o.br;o.y=Math.min(985,Math.max(900,c.y+40));o.x=lim(c.x+130,lados()[0]+80,lados()[1]-80);Son.toca('suelta');pinta();salto(`[data-q=${k}] .cu`,'aterriza');BIEN[k]=Date.now();guarda()},
   chupete(){if(conChupete(k)){o.chup=0;Son.toca('pop');BIEN[k]=Date.now();pinta();salto(`[data-q=${k}] .cu`)}else{o.chup=1;Son.toca('chupa');pinta();calma(k,'chupete')}guarda()},
   brazos(){const c=PERS.filter(c=>puedeBrazos(c,k)).sort((a,b)=>Math.abs(H.q[a].x-o.x)-Math.abs(H.q[b].x-o.x)+(mayor(b)-mayor(a))*150)[0];if(c)aBrazos(k,c)},
   ropa(){Son.toca('armario');vest.abrir(k)},
   pijama(){const p=vest.persona(+k.slice(1));p.dia=Object.fromEntries(SLOTR.map(s=>[s,p[s]]));Object.assign(p,{arriba:['pijama',PIJ[k]],abajo:['pijama',PIJ[k]],zapatos:['conejitos','#fff6e6'],vestido:['nada','#f57fae'],chaqueta:['nada','#3f9fe0'],calcetin:['nada','#f4efe8'],extra:['nada','#f7c531'],espalda:['nada','#8a5cc2'],collar:['nada','#f7c531'],gafas:['nada','#e23b4e']});Son.toca('viste');pinta();salto(`[data-q=${k}] .cu`);globo(o.x,cabezaY(k),'¡Qué calentito!');ev('pijama');ev('viste');guarda()},
   dia(){const p=vest.persona(+k.slice(1));for(const s of SLOTR)if(PIEZAS[s][p.dia[s]?.[0]])p[s]=p.dia[s];delete p.dia;Son.toca('viste');pinta();salto(`[data-q=${k}] .cu`);globo(o.x,cabezaY(k),'¡Listo!');ev('viste');guarda()},
   cantar(){if(EST.canta?.[k]){Habla.calla();clearTimeout(rato['canta'+k]);delete EST.canta[k];return pinta()}for(const q in EST.canta||{}){clearTimeout(rato['canta'+q]);delete EST.canta[q]}const r=Habla.playIntent(k,'cancion',{ya:1,alCortar(){clearTimeout(rato['canta'+k]);if(EST.canta?.[k]){delete EST.canta[k];if(!arr)pinta()}}});if(!r)Son.canta(k);rato('canta',k,r?.ms||4100);ev('canta',k)},
   hablar(){if(esBebe(k)){const r=Habla.deLista(k,['hola','risa','yuju'],{ya:1});o.cara='risa';clearTimeout(toca['t'+k]);toca['t'+k]=setTimeout(()=>{delete o.cara;if(!arr)pinta()},1800);pinta();globo(o.x,cabezaY(k),r?.text||any(FRASE_EDAD.bebe));return ev('habla',k)}if(esPerro(k)){vest.ladra(k);Son.ladra();pinta();salto(`[data-q=${k}] .cu`);return globo(o.x-40,cabezaY(k),any(['¡Guau, guau!','¡Guau!','¡Grrr, guau!']))}
     if(CORTE[k]&&Son.lista_(k)){const f=charla(k),d=(Habla.playIntent(k,f,{ya:1})?.ms||0)/1000;if(d){if(f==='chiste')setTimeout(()=>{if(aqui(k))frase(k,['risa'])},d*1000+500);o.cara=any(['risa','guino']);clearTimeout(toca['t'+k]);toca['t'+k]=setTimeout(()=>{delete o.cara;if(!arr)pinta()},d*1000);pinta();globo(o.x,cabezaY(k),texto(k,f),d*1000+200);return ev('habla',k)}}
     const suave=Habla.perfil(k).voicePresetId==='suave',r=Habla[suave?'contexto':'deLista'](k,suave?'greet':charlaDe(k),{ya:1,...(suave?{texts:[...FRASES[k],...(H.noche?FRASES.noche:[]),...(FRASES[hab()]||[]),...(o.en==='sofa'||o.en==='sillon'?FRASES.sofa:[])]}:{})}),t=r?.text||any(FRASES[k]),dura=Math.max(1800,r?.ms||0);o.cara=any(['risa','sorpresa','guino']);clearTimeout(toca['t'+k]);toca['t'+k]=setTimeout(()=>{delete o.cara;if(!arr)pinta()},dura);pinta();globo(o.x,cabezaY(k),t,dura+200);ev('habla',k)},
   dormir(){if(esPerro(k)){o.en='camita'}else{delete o.br;o.en=camasDe(k).find(c=>mio(c)&&!H.m[c].g&&cabe(c));delete o.s}if(esBebe(k)){calma(k,'dormir');delete EST.llora?.[k]}Son.toca('duerme');pinta();if(esPerro(k))Habla.playIntent(k,'goodnight',{a:.9});else frase(k,['noches','sueno'],.2,560);if(k==='p3')ronca();ev(esPerro(k)?'camita':'duerme');guarda()},
   sentar(){const z=libres(k).sort((a,b)=>Math.abs(a.x-o.x)-Math.abs(b.x-o.x))[0];if(z)sienta(k,z)},
   levantar(){levanta(k);Son.toca('suelta');pinta();salto(`[data-q=${k}] .cu`);guarda()},
   caricia(){Son.toca('magia');{const l=PERS.filter(q=>aqui(q)&&!esBebe(q)&&!DORMIR[H.q[q].en]);if(l.length)frase(any(l),['bueno'],.3);Habla.playIntent(k,'good_dog',{a:.3,modo:'cola'})}pinta();salto(`[data-q=${k}] .cu`);$('globo').innerHTML=[[-70,-30],[0,-70],[66,-24]].map(([a,b],i)=>G(`translate(${o.x-50+a} ${o.y-210+b})`,`<g class="sube" style="animation-delay:${i*.15}s">${P(corazon(0,0,1.5),'#e5396f',4)}</g>`)).join('');clearTimeout(globo.t);globo.t=setTimeout(()=>{const g=$('globo');if(g)g.innerHTML=''},1600)},
   truco(){Son.toca('truco');pinta();salto(`[data-q=${k}] .cu`,'voltereta')},
  };F_[id]?.()}
/* ---------- tocar ---------- */
function globo(x,y,t,ms=1500){const[a,b]=visto(),w=t.length*9.6+34;x=lim(x,a+w,Math.max(a+w,b-w));$('globo').innerHTML=G(`translate(${x} ${Math.max(70,y)})`,`<g class="pop">${R(-t.length*9.6-26,-44,t.length*19.2+52,66,30,'#fff',5,'#43203a')}<text y="2" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="36" fill="#43203a">${t}</text></g>`);clearTimeout(globo.t);globo.t=setTimeout(()=>{const g=$('globo');if(g)g.innerHTML=''},ms)}
const salto=(s,c='hop')=>{const e=esc.querySelector(s);if(!e)return;e.classList.remove(c);e.getBoundingClientRect();e.classList.add(c)};
const any=a=>a[Math.random()*a.length|0];
function toca(k,tipo,accion){
  const abierto=menu;menu=null;if(abierto&&(tipo!=='q'||abierto===k))pinta();if(abierto===k&&tipo==='q')return Son.toca('tic');
  if(tipo==='q'){const o=H.q[k];if(esPerro(k))vest.ladra(k);Son.toca(esPerro(k)?'guau':esBebe(k)?'gugu':/^p([5-9]|\d\d)$/.test(k)?(mayor(k)?esChico(k)?'p3':'p2':esChico(k)?'p1':'p0'):k);
    if(esPersona(k)){ultimo=quienEs(k);
      if(EST.gatea?.[k])return;if(DORMIR[o.en]){despierta(k);if(frase(k,['dias']))return;return globo(o.x,560,'¡Buenos días!')}ev('saluda',k);
      o.cara=any(['risa','guino','gatito','sorpresa']);abreMenu(k);clearTimeout(toca['t'+k]);toca['t'+k]=setTimeout(()=>{delete o.cara;if(!arr)pinta()},1600);return}
    if(esPerro(k)){ultimo=k;ev('saluda','perro');const s=o.en==='camita';if(s){o.en=null;o.y=Math.min(985,H.m.camita.y+10);o.x=H.m.camita.x+150>1540?H.m.camita.x-150:H.m.camita.x+150;pinta();guarda();salto(`[data-q=${k}] .cu`);return globo(o.x-40,o.y-210,'¡Guau!')}return abreMenu(k)}
    if(k==='sorpresa'){const p=Objetos.sorpresaDe(vest.casa());if(p)return Objetos.abreSorpresa(p.id);delete H.q[k];return pinta()}
    if(Objetos.es(k))globo(o.x,o.y-130,Objetos.nombre(k));
    return salto(`[data-q=${k}] .cu`)}
  if(/^n\d$/.test(accion||'')){Son.nota(+accion[1]);salto(`[data-a=${accion}]`,'pulsa');return ev('piano')}
  if(accion==='reloj'){Son.toca('reloj');salto('[data-a=reloj]','tiembla');globo(H.m[k].x,H.m[k].y-280,'¡Ring, ring!');if(PERS.some(q=>aqui(q)&&DORMIR[H.q[q].en]))setTimeout(()=>{despierta();ev('despierta')},900);return}
  if(MUEBLES[k].luz){H.luz[k]=!H.luz[k];Son.toca('luz');pinta();ev('luz');return guarda()}
  if(k==='ventana'||MUEBLES[k].vent){H.noche=!H.noche;Son.toca(H.noche?'noche':'dia');Son.noche(H.noche);pinta();ev('noche');return guarda()}
  if(MUEBLES[k].pta){if(EST.pta)return;const de=hab(),a=MUEBLES[k].pta;EST.pta=k;Son.toca('puerta');pinta();return void setTimeout(()=>{if(EST.pta===k&&hab()===de&&modo==='jugar'){if(arr)arr=null;ir(a,de)}else{delete EST.pta;pinta()}},MUEBLES[k].libre?180:380)}
  if(ROP[k]){
    if(accion==='probador'){Son.toca('armario');return vest.abrir(ultimo)}
    const z={caj1:'arm1',caj2:'arm2'}[accion]||'armp';EST[z]=!EST[z];if(EST[z])llena(z.slice(3));Son.toca(EST[z]?(z==='armp'?'armario':'abre'):'cierra');pinta();return guarda()}
  if(MUEBLES[k].abre&&!COCINA[k]){EST['ab_'+k]=!EST['ab_'+k];Son.toca(EST['ab_'+k]?'abre':'cierra');return pinta()}
  if(k==='caja'){const q=Object.keys(JUGUETES).find(j=>H.q[j].g&&Juego.tiene('juguete',j));if(!q)return Son.toca('no'),globo(H.m.caja.x,H.m.caja.y-170,'¡Vacía!');
    H.q[q]={x:Math.max(60,H.m.caja.x-130-Math.random()*90|0),y:Math.min(985,H.m.caja.y+20)};pinta();salto(`[data-q=${q}] .cu`);globo(H.q[q].x,H.q[q].y-120,NJ[q]);Son.toca('pop');ev('saca');return guarda()}
  if(accion==='puertas'){EST['ab_'+k]=!EST['ab_'+k];Son.toca(EST['ab_'+k]?'abre':'cierra');return pinta()}
  if(COCINA[k])return COCINA[k](H.m[k],accion);
  Son.toca('tic');salto(`[data-m=${k}] .cu`,'tiembla');
}
/* ---------- ropa del armario ---------- */
// Cada vez que se abre salen prendas distintas de las que ya tienen
function llena(z){const pa=hab()==='padres';PERCHA.forEach(([,,q],i)=>{const k=(pa?'v':'w')+i,o=H.q[k];if(q!==z||(o&&!ROP[o.en]))return;const s=DEPERCHA[i],ya=Object.values(H.q).filter(x=>x.r?.[0]===s&&x!==o).map(x=>x.r[1]),l=Object.keys(PIEZAS[s]).filter(n=>!PIEZAS[s][n].nada&&!PIEZAS[s][n].oculta&&Juego.tiene(s,n)),b=l.filter(n=>!ya.includes(n));H.q[k]={x:0,y:0,h:pa?'padres':'dorm',en:pa?'armarioP':'armario',r:[s,any(b.length?b:l),any(COLR)]}})}
const cuelga=k=>Object.assign(H.q[k],{x:0,y:0,...(k[0]==='v'?{en:'armarioP',h:'padres'}:{en:'armario',h:'dorm'})});
function viste(k,q){const[s,i,c]=H.q[k].r,p=vest.persona(+q.slice(1)),o=H.q[q];
  if(esBebe(q)){cuelga(k);Son.toca('no');pinta();return globo(o.x,cabezaY(q),'¡Me queda enorme!')}
  if(esChico(q)&&(s==='vestido'||PIEZAS[s][i].soloNina)){cuelga(k);Son.toca('no');pinta();frase(q,['nova'],.1)||globo(o.x,cabezaY(q),'¡Eso no me va!');return guarda()}
  p[s]=[i,c];if(s==='abajo'||(s==='arriba'&&VESTIDO[p.vestido[0]].cubre))p.vestido=['nada',p.vestido[1]];delete p.dia;cuelga(k);
  o.cara=any(['risa','guino']);clearTimeout(toca['t'+q]);toca['t'+q]=setTimeout(()=>{delete o.cara;if(!arr)pinta()},1600);
  Son.toca('viste');pinta();salto(`[data-q=${q}] .cu`);frase(q,['guapa'],.15)||globo(o.x,cabezaY(q),any(['¡Me encanta!','¡Qué chulo!','¡Me queda genial!']));ev('percha');ev('viste');guarda()}
/* ---------- cocina ---------- */
const un=(k,ms,f)=>{EST[k]=1;pinta();setTimeout(()=>{delete EST[k];if(!arr)pinta();f?.()},ms)};
// Saca una cosa nueva y la deja caer sobre lo que haya debajo
const saca=(q,m,dx,dy)=>{H.q[q]={x:lim(m.x+dx,lados()[0]+60,lados()[1]-60),y:m.y+dy,h:hab()};pinta();globo(H.q[q].x,H.q[q].y-150,NJ[q]);cae(q,H.q[q],true)};
const vuelve=k=>{H.q[k]={x:0,y:0,en:'nevera',h:'cocina'}};
const COCINA={
  cuna(m,a){const d=dentro('cuna')[0];if(d&&a!=='movil'){Son.toca('gugu');despierta(d);return globo(H.q[d].x,cabezaY(d),'¡A-gú!')}Son.toca('nana');un('movil',3200);salto('[data-m=cuna] .cu','mece');globo(m.x,m.y-620*tam('cuna'),'♪ ♫ ♪',2400);for(const q of PERS)if(esBebe(q)&&aqui(q)&&EST.llora?.[q])calma(q,'nana')},
  trona(m){Son.toca('tic');salto('[data-m=trona] .cu','tiembla')},
  nevera(){EST.abierta=!EST.abierta;Son.toca(EST.abierta?'abre':'cierra');pinta()},
  fregadero(m){Son.toca('agua');un('agua',2200)},
  fogones(m){if(EST.fuego)return;Son.toca('tic');globo(m.x,m.y-400,H.olla?.length?'¡Falta uno!':'¡Pon 2 cosas!');salto('[data-m=fogones] .cu','tiembla')},
  recetario(){Son.toca('tic');const v=k=>`<svg viewBox="-60 -100 120 112" aria-hidden="true">${cosa(k)}</svg>`,no='<b class="duda">?</b>',si=H.recetas||[];
    Juego.abre(`<h2>Recetas</h2><p>Mete dos ingredientes en la olla.</p><div class="recs">${RECETA.map(([a,b,p])=>{const s=si.includes(p);return`<div>${v(a)}<i>+</i>${s?v(b):no}<i>=</i>${s?v(p):no}</div>`}).join('')}</div><p>${si.filter(x=>x!=='potaje').length} de ${RECETA.length} descubiertas</p><div class="bts"><button class="g" data-cierra>¡A cocinar!</button></div>`)},
  cuenco(m){if(H.cuenco)return globo(m.x,m.y-90,'¡Lleno!');H.cuenco=true;Son.toca('croc');pinta();guarda()},
  tostadora(m){if(EST.tosta)return;Son.toca('tostada');un('tosta',900);saca('tostada',m,95,-60)},
  batidora(m){if(EST.bate)return;Son.toca('bate');un('bate',1300,()=>H.h==='cocina'&&!arr&&saca('batido',m,75,-60))},
  carrito(m){Son.toca('magia');saca('helado',m,-150,-130)},
  tele(m){H.tele=((H.tele||0)+1)%(TELE.length+1);Son.toca(H.tele?'tele':'tic');pinta();ev('tele');guarda()},
  telefono(m){if(EST.ring)return;Son.toca('telefono');un('ring',1300,()=>{const t=any(['¿Diga?','¡Es la abuela!','¡Hola, abuelo!','¡Hay pizza para cenar!','¡Se han equivocado!']);globo(m.x,m.y-270,t,2200);Son.habla('p2',t)})},
  pecera(m){Son.toca('agua');salto('[data-m=pecera] .cu','tiembla');globo(m.x,m.y-270,'¡Glu, glu!')},
  tocadiscos(m){if(EST.disco)return;for(const q of PERS)if(aqui(q)&&!DORMIR[H.q[q].en]&&sentado(H.q[q]))levanta(q);Son.toca('ritmo');EST.disco=1;const b=Object.keys(BAILES),i=Math.random()*b.length|0;baila([...PERS,...canes()].filter(q=>aqui(q)&&!H.q[q].br&&!DORMIR[H.q[q].en]&&H.q[q].en!=='camita').map((q,n)=>[q,b[(i+n)%b.length]]));setTimeout(()=>{delete EST.disco;if(!arr)pinta();guarda()},Baile.DURA)},
  arbolJ(m,a){const q=k=>H.q[k],col=MANZ.map((_,i)=>'mz'+i).filter(k=>q(k).g);let k=/^mz\d$/.test(a||'')?a:any(col);
    if(!k){Son.toca('mueve');salto('[data-m=arbolJ] .cu','tiembla');return globo(m.x,m.y-480,'¡No quedan!')}
    const[x,y]=MANZ[+k[2]],t=tam('arbolJ');H.q[k]={x:m.x+x*t,y:m.y+(y+17)*t,h:'jardin'};Son.toca('pop');pinta();if(a!==k)salto('[data-m=arbolJ] .cu','tiembla');baja(k,H.q[k],Math.min(985,m.y+25+Math.random()*70));ev('manzana')},
  columpio(m){const l=PERS.filter(q=>H.q[q].en==='columpio');Son.toca('mueve');EST.mece=1;clearTimeout(EST.t1);pinta();if(l.length){Son.toca('fiu');yuju(l[0],.8);ev('columpio')}EST.t1=setTimeout(()=>{delete EST.mece;if(!arr)pinta()},6800)},
  caballito(m){Son.toca('mueve');{const q=PERS.find(q=>H.q[q].en==='caballito');if(q)yuju(q,.2)}EST.galopa=1;clearTimeout(EST.t2);pinta();globo(m.x,m.y-PERS.some(q=>H.q[q].en==='caballito')*230-300,'¡Arre, caballito!');EST.t2=setTimeout(()=>{delete EST.galopa;if(!arr)pinta()},5200)},
  tobogan(m){const q=PERS.find(q=>H.q[q].en==='tobogan');if(!q){Son.toca('tic');return globo(m.x+90*tam('tobogan'),m.y-420*tam('tobogan'),'¡Sube a alguien!')}
    if(EST.desliza)return;EST.desliza=1;const o=H.q[q],t=tam('tobogan'),g=esc.querySelector(`[data-q=${q}]`),pie=252*esc_(q),t0=performance.now(),d=matchMedia('(prefers-reduced-motion:reduce)').matches?1:1150,cu=g.firstElementChild;Son.toca('fiu');
    // Baja sentado siguiendo la curva de la rampa y se queda un momento sentado abajo
    const B=(u,a,b,c,e)=>(1-u)**3*a+3*(1-u)**2*u*b+3*(1-u)*u*u*c+u**3*e,fin=()=>{delete EST.desliza};
    const f=n=>{if(arr||hab()!=='jardin'||o.en!=='tobogan'||!g.isConnected){fin();const otra=()=>{if(o.en!=='tobogan'||H.q[q]!==o||hab()!=='jardin'||EST.desliza)return;arr?setTimeout(otra,300):COCINA.tobogan(m)};setTimeout(otra,300);return}
      const u=Math.min(1,Math.max(0,(n-t0)/d)),e=u<.18?u/.18:1,v=u<.18?0:((u-.18)/.82)**1.5,x=u<.18?96-52*e:B(v,44,-14,-66,-185),y=u<.18?-296+10*e:B(v,-286,-240,-60,-34);
      g.setAttribute('transform',`translate(${m.x+x*t} ${m.y+y*t+pie}) rotate(${(u<.18?8*e:8+10*Math.sin(Math.PI*v)).toFixed(1)} 0 ${-pie})`);if(u<1)return requestAnimationFrame(f);
      frase(q,['yuju','yuju','otra','logro'],0,m.y-34*t+pie-alto(q))||(globo(m.x-185*t,m.y-34*t+pie-alto(q),any(['¡Yujuuu!','¡Iujuuu!'])));
      setTimeout(()=>{fin();if(o.en!=='tobogan'||hab()!=='jardin')return;o.en=null;delete o.s;o.x=m.x-190*t;o.y=Math.min(985,m.y+45);if(arr)return guarda();o.y=Math.min(985,m.y+45);pinta();asoma();salto(`[data-q=${q}] .cu`,'aterriza');ev('tobogan',q);guarda()},650)};requestAnimationFrame(f)},
  piscina(m){Son.toca('agua');un('chapuzon',1700);globo(m.x,m.y-PERS.some(q=>H.q[q].en==='piscina')*330-190,any(['¡Al agua!','¡Chof!','¡Qué fresquita!']))},
  piscinaG(m){Son.toca('salpica');un('chapuzon',1700);globo(m.x,m.y-PERS.some(q=>H.q[q].en==='piscinaG')*290-240,any(['¡Al agua!','¡Chof!','¡Qué fresquita!']))},
  casaArbol(m,a){
    if(a==='rueda'){{const q=PERS.find(q=>H.q[q].en==='casaArbol'&&H.q[q].s===2);Son.toca(q?'fiu':'mueve');if(q)yuju(q,.8)}EST.rueda=1;clearTimeout(EST.t3);pinta();EST.t3=setTimeout(()=>{delete EST.rueda;if(!arr)pinta()},5500);return}
    const arriba=PERS.filter(q=>H.q[q].en==='casaArbol'&&H.q[q].s<2),z=libres().filter(z=>z.n==='casaArbol'&&z.i<2)[0],q=PERS.filter(q=>aqui(q)&&!esBebe(q)&&!sentado(H.q[q])).sort((a,b)=>mayor(a)-mayor(b)||Math.abs(H.q[a].x-m.x)-Math.abs(H.q[b].x-m.x))[0];
    // Suben mientras haya sitio y gente; después, bajan
    if(z&&q){sienta(q,z);return globo(H.q[q].x,Math.max(90,cabezaY(q)),any(['¡Qué alto!','¡Sube, sube!','¡Mi guarida!']))}
    if(!arriba.length)return Son.toca('no');arriba.forEach((q,i)=>{levanta(q);H.q[q].x=m.x-60+i*150;H.q[q].y=Math.min(985,m.y+90+i*20)});Son.toca('suelta');pinta();arriba.forEach(q=>salto(`[data-q=${q}] .cu`,'aterriza'));guarda()},
  barbacoa(m,a){
    if(a==='boton'){H.brasa=!H.brasa;if(!H.brasa)delete EST.brasa;Son.toca(H.brasa?'fuego':'cierra');pinta();if(H.brasa&&aqui('p3'))frase('p3',['huele'],.8);return guarda()}
    if(!H.brasa){Son.toca('tic');salto('[data-a=boton]','pulsa');return globo(m.x,m.y-330*tam('barbacoa'),'¡Dale al botón!')}
    if(EST.brasa)return;const l=['hamburguesa','brocheta','mazorca'],li=l.filter(k=>H.q[k].g||!aqui(k)),p=any(li.length?li:l);EST.asa=p;Son.toca('hierve');un('brasa',2400,()=>{if(hab()!=='patio'||arr||!H.brasa)return;const t=H.m.mesaPic,s=tam('mesaPic');H.asado=1;Son.toca('listo');
    H.q[p]=t.g?{x:m.x,y:880,h:'patio'}:{x:t.x+({hamburguesa:-130,brocheta:0,mazorca:130})[p]*s,y:t.y-166*s,en:'mesaPic',h:'patio'};pinta();salto(`[data-q=${p}] .cu`);globo(H.q[p].x,H.q[p].y-150,NJ[p]);if(aqui('p3'))frase('p3',['comer'],.5);ev('barbacoa');guarda()})},
  huerto(m){const l=['zanahoria','tomate','patata'].filter(k=>!(H.olla||[]).includes(k)&&!(aqui(k)&&!H.q[k].g));if(!l.length){Son.toca('tic');return globo(m.x,m.y-270,'¡Ya está todo!')}const k=any(l);Son.toca('pop');saca(k,m,({zanahoria:165,tomate:235,patata:300})[k],{zanahoria:70,tomate:110,patata:65}[k]);ev('huerto',k);guarda()},
  pajarera(m){if(EST.pio)return;Son.toca('cuco');un('pio',1700);globo(m.x,m.y-440,'¡Pío, pío!')},
  flores(m){if(EST.riega)return;Son.toca('agua');un('riega',1300,()=>{H.flores=((H.flores||0)+1)%4;Son.toca('magia');if(!arr)pinta();ev('flor');guarda()})},
  trastos(m){if(EST.raton)return;Son.toca('pop');un('raton',1800);globo(m.x-30,m.y-280,'¡Iiiic!')},
  guitarra(m){const f=any([[0,2,4,7],[4,3,2,0],[0,4,5,4],[7,4,2,0]]);f.forEach((n,i)=>setTimeout(()=>Son.nota(n),i*220));salto('[data-m=guitarra] .cu','tiembla')},
  telescopio(m){Son.toca('magia');salto('[data-m=telescopio] .cu','tiembla');globo(m.x,m.y-350,H.noche?any(['¡Una estrella fugaz!','¡Veo Saturno!','¡Qué cerca está la luna!']):'¡Mejor de noche!',2200)},
  baul(m){const q=PERS.filter(q=>aqui(q)&&!esBebe(q)&&!DORMIR[H.q[q].en]).sort((a,b)=>Math.abs(H.q[a].x-m.x)-Math.abs(H.q[b].x-m.x))[0];Son.toca('abre');un('baul',1500);if(!q)return;
    const p=vest.persona(+q.slice(1)),d=any(DISFRAZ.filter(d=>d.extra[0]!==p.extra[0])),o=H.q[q];p.dia??=Object.fromEntries(SLOTR.map(s=>[s,p[s]]));Object.assign(p,{extra:[...d.extra],arriba:[...d.arriba],vestido:['nada',p.vestido[1]],chaqueta:['nada',p.chaqueta[1]]});if(p.abajo[0]==='pijama')p.abajo=['vaqueroLargo','#3f5fae'];
    o.cara='risa';clearTimeout(toca['t'+q]);toca['t'+q]=setTimeout(()=>{delete o.cara;if(!arr)pinta()},1800);setTimeout(()=>Son.toca('viste'),200);pinta();salto(`[data-q=${q}] .cu`);globo(o.x,cabezaY(q)-30,d.t);ev('disfraz');ev('viste');guarda()},
  cofre(m){if(EST.cofre)return;Son.toca('tic');salto('[data-m=cofre] .cu','tiembla');if(H.tes?.dia===HOY())return globo(m.x,m.y-240,'¡Mañana habrá más!');
    Juego.abre(`<h2>El cofre del tesoro</h2><svg viewBox="-30 -72 60 84" aria-hidden="true" style="height:96px">${SUELTOS.llave}</svg><p>Está cerrado. Hay que encontrar la llave y traerla hasta aquí.</p><p><b>Pista:</b> ${H.q.llave.en===ESCONDE[H.tes.i][1]?ESCONDE[H.tes.i][4]:'¡Ya la has encontrado! Está en: '+HABS[H.q.llave.h].n+'.'}</p><div class="bts"><button class="g" data-cierra>¡A buscar!</button></div>`)},
  caballete(m){H.dibujo=((H.dibujo||0)+1)%4;Son.toca('viste');pinta();salto('[data-m=caballete] .cu');guarda()},
  cesta(m){const l=[0,1,2,3,4].map(i=>'bola'+i),q=l.find(k=>H.q[k].g);
    if(!q){l.forEach(k=>{H.q[k]={g:1,h:'juegos'}});Son.toca('regalo');pinta();salto('[data-m=cesta] .cu');globo(m.x,m.y-230,'¡Recogidas!');ev('recoge');return guarda()}
    const i=l.indexOf(q);H.q[q]={x:m.x+(i-2)*20,y:m.y-170,h:'juegos'};Son.toca('pelota');pinta();baja(q,H.q[q],Math.min(985,m.y+70+Math.random()*100));H.q[q].x+=(i-2)*62+Math.random()*30-15},
  mesaJue(m){H.hoja=((H.hoja||0)+1)%4;Son.toca('viste');pinta();salto('[data-m=corchoJue] .cu');globo(m.x,m.y-250,any(['¡Qué bonito!','¡Un dibujo nuevo!','¡Al corcho!']));guarda()},
  corchoJue(m){COCINA.mesaJue(H.m.mesaJue)},
  estanJue(m,a){if(a==='coche'){Son.toca('coche');return salto('[data-a=coche]','tiembla')}Son.nota(Math.random()*8|0);salto('[data-m=estanJue] .cu','tiembla')},
  bloques(m){if(EST.derrumbe)return;const n=(H.bloques||1)+1;if(n>7){H.bloques=1;Son.toca('derrumbe');un('derrumbe',1500);globo(m.x,m.y-190,'¡Patapum!')}else{H.bloques=n;Son.nota(n);pinta();if(n===7){Son.toca('magia');globo(m.x,m.y-350,'¡Torre lista!');ev('torre')}}guarda()},
  solJue(m){Son.toca('dia');salto('[data-m=solJue] .cu','tiembla')},
  espejoDes(){Son.toca('armario');vest.abrir(ultimo)},
  consola(m){Habla.cambiaEscena();ayudaMini.sitio='';Son.toca('magia');ev('consola');Mini.abre(H,ayudaMini)},
  tocador(m,a){if(a==='perfume'){Son.toca('magia');salto('[data-a=perfume]','tiembla');$('globo').innerHTML=[[-20,-30],[20,-60],[60,-26]].map(([a,b],i)=>G(`translate(${m.x+110+a} ${m.y-300+b})`,`<g class="sube" style="animation-delay:${i*.15}s">${P(corazon(0,0,1.2),'#f58aa5',4)}</g>`)).join('');clearTimeout(globo.t);globo.t=setTimeout(()=>{const g=$('globo');if(g)g.innerHTML=''},1700);return}Son.toca('armario');vest.abrir(aqui('p2')?3:ultimo)},
  cestaR(m){if(EST.ropa)return;Son.toca('viste');un('ropa',1300);globo(m.x,m.y-260,any(['¡A la lavadora!','¡Falta un calcetín!','¡Huele a limpio!']))},
  cartelCiu(){Ciudad.abre()},
  timbre(m){Son.toca('timbre');salto('[data-m=timbre] .cu');globo(m.x-60,m.y-110,any(['¡Ding, dong!','¿Quién es?','¡Ya voy!']));ev('timbre')},
  pajEnt(m){if(EST.pio)return;Son.toca('cuco');un('pio',1700);globo(m.x,m.y-440,'¡Pío, pío!')},
  bici(m){Son.toca('bici');if(EST.bici)return;const q=PERS.find(q=>H.q[q].en==='bici');if(!q)return globo(m.x,m.y-270,'¡Rin, rin!');EST.bici=1;yuju(q,.9);pinta();ev('bici');setTimeout(()=>{delete EST.bici;if(!arr)pinta()},4000)},
  tulipanes(m){if(EST.riega2)return;Son.toca('agua');un('riega2',1300,()=>{H.tulip=((H.tulip??2)+1)%3;Son.toca('magia');if(!arr)pinta();guarda()})},
  buzon(m){Son.toca('abre');const[d,t]=CARTAS[Math.floor(Date.now()/864e5)%CARTAS.length],ya=H.carta===HOY();un('buzon',900);H.carta=HOY();
    Juego.abre(`<h2>${ya?'La carta de hoy':'¡Ha llegado una carta!'}</h2><div class="carta"><p>${t}</p><p class="de">${d}</p></div><div class="bts"><button class="g" data-cierra>¡Qué ilusión!</button></div>`);ev('carta');guarda()},
  tren(m){if(EST.tren)return;Son.toca('tren');un('tren',3800);globo(m.x,m.y-130,'¡Chu, chuuu!')},
  peonza(m){if(EST.peonza)return;Son.toca('fiu');un('peonza',2600)},
  estanDes(m){if(EST.gira)return;Son.toca('mueve');un('gira',2400);globo(m.x+80,m.y-350,any(['¡El mundo!','¿Dónde vamos?','¡Aquí está España!']))},
  cuco(m){Son.toca('cuco');salto('[data-m=cuco] .cu','tiembla');globo(m.x,m.y-160,new Date().toLocaleTimeString('es-ES',{hour:'numeric',minute:'2-digit'}))},
};
function meter(k){(H.olla??=[]).push(/^mz/.test(k)?'manzana':k);H.q[k].g=1;H.q[k].en=null;Son.toca('plop');
  if(H.olla.length<2){pinta();globo(H.m.fogones.x,H.m.fogones.y-400,'¡Y otro más!');return guarda()}
  EST.fuego=1;Son.toca('hierve');pinta();guarda();setTimeout(servir,2700)}
function servir(){delete EST.fuego;if(!(H.olla?.length>1))return;const[a,b]=H.olla,p=guiso(a,b);H.olla=[];vuelve(a);vuelve(b);
  const t=H.m.mesa,s=tam('mesa');H.q[p]=t.g?{x:H.m.fogones.x,y:880,h:'cocina'}:{x:t.x+(Math.random()*200-100)*s,y:t.y-196*s,en:'mesa',h:'cocina'};
  const nueva=!(H.recetas??=[]).includes(p);if(nueva)H.recetas.push(p);
  if(hab()==='cocina'&&!arr){pinta();salto(`[data-q=${p}] .cu`);globo(H.q[p].x,430,NJ[p])}
  Son.toca('listo');ev('cocina',p);if(nueva&&p!=='potaje')ev('receta',p);guarda()}
function come(k,q,antes){const o=H.q[q];
  // Los objetos sueltos dan un bocado y vuelven a donde estaban; los que salen de la mochila, a la mochila
  if(Objetos.es(k)){if(Objetos.copia(k)){delete H.q[k];Objetos.olvida(k)}else if(antes)H.q[k]=antes;else aMochila(k,H.q[k])}else if(COMIDA[k])vuelve(k);else H.q[k]={g:1,h:'cocina'};
  Son.toca('come');if(esPersona(q)){o.cara=any(['risa','gatito']);clearTimeout(toca['t'+q]);toca['t'+q]=setTimeout(()=>{delete o.cara;if(!arr)pinta()},1800)}
  pinta();salto(`[data-q=${q}] .cu`);frase(q,['rico'],.45)||globo(o.x,o.y-(esPerro(q)?210:alto(q)),any(['¡Qué rico!','¡Ñam, ñam!','¡Mmm!']));ev('come',esPerro(q)?'perro':q);guarda()}
// Cambia de cuarto. Solo pasa quien se arrastra hasta la puerta (q); los demás se quedan donde estaban
function ir(h,de,q){const pt=de&&Object.keys(MUEBLES).find(k=>(MUEBLES[k].hab||'dorm')===h&&MUEBLES[k].pta===de&&!H.m[k].g),[A,B]=HABS[h].x||[0,1600],px=pt?H.m[pt].x:800,v=pt&&px>(A+B)/2?-1:1;
  if(q){const o=H.q[q];H.q[q]={x:lim(px+v*(esPersona(q)||esPerro(q)?165:150),A+110,B-110),y:esPerro(q)?975:esPersona(q)?905:890,h,...(o.r?{r:o.r}:{})}}
  menu=null;for(const e in EST)if(/^arm|^ab_/.test(e))delete EST[e];for(const e of['abierta','baila','canta','pta','mece','galopa','baul','rueda','brasa','chapuzon','desliza','bici','ropa','buzon'])delete EST[e];H.h=h;sel=null;Habla.cambiaEscena();if(!de)Son.toca('puerta');pinta();
  const gente=[...PERS,...canes()].filter(aqui),uno=gente[0];centra(pt?px+v*170:uno?H.q[uno].x:800);asoma();if(q){salto(`[data-q=${q}] .cu`,'aterriza');ev('pasa',q+'>'+h)}ev('ir',h);if(de)ev('puerta',h);
  if(!gente.length&&!H.sabe&&vest.viven().length){Juego.aviso('Aquí no hay nadie. Trae a alguien arrastrándolo hasta una puerta.');H.vacio=(H.vacio||0)+1;if(H.vacio>3)H.sabe=1}guarda()}
// Puerta que hay debajo del dedo mientras se arrastra algo
const puertaEn=p=>Object.keys(MUEBLES).find(k=>MUEBLES[k].pta&&mio(k)&&!H.m[k].g&&Math.abs(p.x-H.m[k].x)<84*tam(k)&&p.y>H.m[k].y-400*tam(k)&&p.y<H.m[k].y+6);
function pasa(pu){const a=arr;if(!a)return;clearTimeout(a.pt);cancelAnimationFrame(a.raf);arr=null;const de=hab();Son.toca('puerta');ir(MUEBLES[pu].pta,de,a.k)}
function miraPuerta(p){const pu=Objetos.sobre(arr.cx,arr.cy)?null:puertaEn(p);if(pu===arr.pu)return;clearTimeout(arr.pt);if(arr.pu)esc.querySelector(`[data-m=${arr.pu}]`)?.classList.remove('llama');arr.pu=pu;if(!pu)return;esc.querySelector(`[data-m=${pu}]`)?.classList.add('llama');Son.toca('tic');const yo=arr;arr.pt=setTimeout(()=>{if(arr===yo)pasa(pu)},420)}
$('irhab').onclick=()=>{Son.toca('tic');Juego.abre(`<h2>¿A dónde vamos?</h2><div class="habs">${Object.entries(HABS).map(([k,a])=>`<button data-hab="${k}" aria-pressed="${k===hab()}" style="background:${a.c}"><svg viewBox="${a.vb}" aria-hidden="true">${(MUEBLES[a.ico].a?.(MUEBLES[a.ico].c,H)||'')+MUEBLES[a.ico].f(MUEBLES[a.ico].c,{})}</svg>${a.n}<span class="quien">${[...PERS,...canes()].filter(q=>(H.q[q].h||'dorm')===k).map(q=>`<i>${vest.cara(q)}</i>`).join('')}</span></button>`).join('')}${PRONTO.map(n=>`<div class="pr0">${n}<small>Muy pronto</small></div>`).join('')}</div><p>Para llevar a alguien, arrástralo hasta una puerta.</p><div class="bts"><button data-cierra>Cerrar</button></div>`)};
$('dlg').addEventListener('click',e=>{const b=e.target.closest('[data-hab]');if(b){$('dlg').close();ir(b.dataset.hab)}});
function despierta(q){for(const k of PERS){const m=H.m[H.q[k].en];if(DORMIR[H.q[k].en]&&(q?q===k:aqui(k)))H.q[k]={...(H.q[k].en!=='saco'?H.q[k].en==='cuna'?{x:m.x-250,y:Math.min(985,m.y+70)}:{x:Math.min(1500,m.x+(H.q[k].en==='camaP'?k==='p3'?600:430:390)),y:Math.min(985,m.y+50)}:{x:Math.max(120,m.x-260),y:Math.max(760,m.y-70)}),h:hab()}}pinta();guarda()}
/* Nada se queda escondido: si un mueble tapa a alguien o algo, pasa delante */
function asoma(){
  if(modo!=='jugar'||!esc.getBoundingClientRect().width)return;let hay=false;
  for(let v=0;v<3;v++){let mov=false;
    for(const q in H.q){const o=H.q[q];if(!aqui(q)||o.g||o.br||o.mano||EST.gatea?.[q]||(q==='llave'&&o.en)||o.en==='nevera'||ROP[o.en]||DORMIR[o.en]||o.en==='camita'||sentado(o)||(esPerro(q)&&o.en))continue;
      const g=esc.querySelector(`[data-q="${q}"]`);if(!g)continue;const a=g.getBoundingClientRect(),tope=esPersona(q)?.55:esPerro(q)?.4:.3;let y=0;
      for(const k in MUEBLES){const f=MUEBLES[k],m=H.m[k];if(!mio(k)||m.g||f.s!=='suelo'||f.alf||k===o.en||(!o.en&&m.y<=o.y)||(o.en&&MUEBLES[o.en].s==='suelo'&&m.y<=H.m[o.en].y))continue;
        for(const n of esc.querySelectorAll(`[data-m="${k}"]`)){const b=n.getBoundingClientRect(),w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>0&&h>0&&w*h/(a.width*a.height)>tope)y=Math.max(y,m.y+3)}}
      // Un juguete tampoco se queda debajo de una persona o del perro
      if(!y&&!o.en&&!esPersona(q)&&!esPerro(q))for(const n of[...PERS,...canes()]){const z=H.q[n],b=aqui(n)&&!z.en&&z.y>o.y&&esc.querySelector(`[data-q="${n}"]`)?.getBoundingClientRect();if(!b)continue;const w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>0&&h>0&&w*h/(a.width*a.height)>.5)y=Math.max(y,z.y+2)}
      if(y){o.en=null;delete o.s;o.y=y;mov=hay=true}}
    if(!mov)break;pinta()}
  if(hay)guarda()}
/* ---------- la llave y el cofre: cada día en un sitio ---------- */
function escondeLlave(){const T=H.tes??={n:0};if(T.dia===HOY()||(T.puesta&&!H.q.llave.g))return;const n=T.n%ESCONDE.length,[h,m,x,y]=ESCONDE[n],b=H.m[m],t=tam(m);T.i=n;T.puesta=1;H.q.llave=b.g?{x:800,y:930,h}:{x:b.x+x*t,y:b.y+y*t,h,en:m}}
function abreCofre(){{const q=algunNene();setTimeout(()=>frase(q,['logro']),900)}H.q.llave={g:1,h:'patio'};H.tes={n:H.tes.n+1,dia:HOY()};EST.cofre=1;Son.toca('abre');setTimeout(()=>Son.toca('regalo'),250);pinta();setTimeout(()=>{delete EST.cofre;if(!arr)pinta()},2600);Juego.premio(30,'¡Has abierto el cofre!');ev('tesoro');guarda()}
/* ---------- arrastrar ---------- */
let arr=null;
const punto=e=>{const m=esc.getScreenCTM();return{x:(e.clientX-m.e)/m.a,y:(e.clientY-m.f)/m.d}};
rol.addEventListener('pointerdown',e=>{
  if(arr||e.button)return;const p=punto(e),acc=e.target.closest('[data-acc]')?.dataset.acc,g=e.target.closest('[data-q],[data-m]'),k=g?.dataset.q||g?.dataset.m,tipo=g?.dataset.q?'q':'m';
  let mueve=false,o=null;
  if(g&&(tipo==='q'?modo==='jugar':modo==='decorar')){mueve=true;o=tipo==='q'?H.q[k]:H.m[k]}
  arr={id:e.pointerId,acc,k,tipo:g?tipo:null,g,mueve,o,a:e.target.closest('[data-a]')?.dataset.a,px:e.clientX,py:e.clientY,sl:rol.scrollLeft,cx:e.clientX,cy:e.clientY,p,v:0};
  rol.setPointerCapture(e.pointerId);
});
rol.addEventListener('pointermove',e=>{
  if(!arr||e.pointerId!==arr.id)return;
  if(!arr.ya&&Math.hypot(e.clientX-arr.px,e.clientY-arr.py)<8)return;
  if(!arr.ya){arr.ya=true;if(arr.mueve)coge()}
  arr.v=arr.cx-e.clientX;arr.cx=e.clientX;arr.cy=e.clientY;
  if(arr.mueve){lleva();if(!arr.raf)borde()}else rol.scrollLeft=arr.sl+arr.px-e.clientX;
});
function coge(){Son.toca('coge');menu=null;
  const{k,tipo,o,p}=arr;
  if(tipo==='q'){arr.antes={...o};if(o.mano){delete o.mano;delete o.ma;o.x=p.x;o.y=p.y+30}
    if(k==='llave'&&H.tes&&!H.tes.vista){H.tes.vista=1;frase(algunNene(),['llave'],.1)}
    if(o.en==='nevera'||ROP[o.en]){o.x=p.x;o.y=p.y+(o.r?46:30)}
    if(DORMIR[o.en]||o.en==='camita'){o.x=p.x;o.y=p.y+(esPerro(k)?90:190)}
    if(sentado(o)){o.x=p.x;o.y=p.y+(p.y>o.y-120?60:190)}delete o.s;
    if(o.br){delete o.br;o.x=p.x;o.y=p.y+90}if(EST.gatea)delete EST.gatea[k];o.en=null;pinta();arr.g=esc.querySelector(`[data-q=${k}]`);esc.insertBefore(arr.g,$('globo'));arr.partes=[arr.g];if(!esPerro(k))arr.g.classList.add('coge')}
  else{sel=k;pinta();arr.partes=[...esc.querySelectorAll(`[data-m=${k}]`)];arr.hijos=Object.keys(H.q).filter(q=>H.q[q].en===k).map(q=>[q,H.q[q].x-o.x,H.q[q].y-o.y,esc.querySelector(`[data-q=${q}]`)])}
  arr.dx=p.x-o.x;arr.dy=p.y-o.y;
}
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
function lleva(){
  const p=punto({clientX:arr.cx,clientY:arr.cy}),{o,k,tipo}=arr;let x=p.x-arr.dx,y=p.y-arr.dy;
  if(tipo==='q'){miraPuerta(p);const[A,B]=lados();x=lim(x,A+60,B-60);y=lim(y,60,985)}
  else{const f=MUEBLES[k],[A,B]=lados();x=f.rx?lim(x,...f.rx):f.pta?lim(x,A+250,B-250):lim(x,A+f.w*.75,B-f.w*.75);y=f.pta?704:f.sol?lim(y,190,480):f.s==='suelo'?lim(y,f.alf?870:735,995):f.s==='techo'?200*tam(k):lim(y,k==='ventana'||f.vent?510:260,660)}
  const ax=x-o.x,ay=y-o.y;o.x=x;o.y=y;arr.partes.forEach(g=>g.setAttribute('transform',`translate(${x} ${y})${tipo==='m'?` scale(${tam(k)})`:''}`));
  arr.hijos?.forEach(([q,a,b,g])=>{H.q[q].x=x+a;H.q[q].y=y+b;const m=g?.transform.baseVal.consolidate()?.matrix;if(m)g.setAttribute('transform',`translate(${m.e+ax} ${m.f+ay})`)});
}
function borde(){
  if(!arr?.mueve){return}
  const r=rol.getBoundingClientRect(),m=56,d=arr.pu||Objetos.sobre(arr.cx,arr.cy)?0:arr.cx<r.left+m?-1:arr.cx>r.right-m?1:0;
  if(d){const a=rol.scrollLeft;rol.scrollLeft+=d*9;if(rol.scrollLeft!==a)lleva()}
  arr.raf=requestAnimationFrame(borde);
}
function suelta(e){
  if(!arr||e.pointerId!==arr.id)return;if(arr.pu&&e.type!=='pointercancel')return pasa(arr.pu);const a=arr;clearTimeout(a.pt);cancelAnimationFrame(a.raf);arr=null;
  if(!a.ya){if(e.type==='pointercancel')return;
    if(modo==='jugar'){if(a.acc)accion(a.acc);else if(a.k)toca(a.k,a.tipo,a.a);else if(menu){menu=null;pinta()}}else{sel=a.tipo==='m'?a.k:null;pinta()}return}
  if(!a.mueve){let v=a.v;const f=()=>{if(arr||Math.abs(v)<.6)return;rol.scrollLeft+=v;v*=.93;requestAnimationFrame(f)};return f()}
  if(a.tipo==='m'){Son.toca('mueve');pinta();ev('mueve',a.k);return guarda()}
  if(e.type!=='pointercancel'&&Objetos.sobre(a.cx,a.cy)&&aMochila(a.k,a.antes))return;
  cae(a.k,a.o,false,a.antes);
}
// Guarda algo en la mochila para llevarlo a otro sitio. Los personajes, la ropa, la llave y lo del bebé se quedan
function aMochila(k,antes){if(esPersona(k)||esPerro(k))return false;const o=H.q[k],atras=()=>{H.q[k]=antes;pinta();return true};
  if(o.r||['llave','bibe','sona','sorpresa'].includes(k)||/^bola/.test(k)){Juego.aviso('Eso se queda en casa.');Son.toca('no');return atras()}
  if(Objetos.llena()){Objetos.noCabe();return atras()}
  const u=Objetos.sale(k);if(!u)return atras();
  if(COMIDA[k])vuelve(k);else if(PLATOS[k])H.q[k]={g:1,h:/^mz/.test(k)?'jardin':'cocina'};else if(u===k)delete H.q[k];else H.q[k]={x:0,y:0,h:FUERA};
  pinta();Objetos.mete(u);return true}
rol.addEventListener('pointerup',suelta);rol.addEventListener('pointercancel',suelta);
function cae(k,o,solo,antes){
  if(esBebe(k)){const C_=n=>mio(n)&&!H.m[n].g&&H.m[n],c=C_('cuna'),t=C_('trona'),lib=n=>!PERS.some(q=>q!==k&&H.q[q].en===n);
    if(c&&lib('cuna')&&Math.abs(o.x-c.x)<240*tam('cuna')&&o.y>c.y-380*tam('cuna')&&o.y<c.y+30){o.en='cuna';calma(k,'dormir');Son.toca('duerme');pinta();ev('duerme');ev('cuna');return guarda()}
    if(t&&lib('trona')&&Math.abs(o.x-t.x)<120*tam('trona')&&o.y>t.y-430*tam('trona')&&o.y<t.y-20){sienta(k,asientos().find(z=>z.n==='trona'));BIEN[k]=Date.now();return}
    const b=PERS.filter(q=>puedeBrazos(q,k)&&Math.abs(H.q[q].x-o.x)<105&&o.y<H.q[q].y-25&&o.y>H.q[q].y-alto(q)).sort((a,b)=>Math.abs(H.q[a].x-o.x)-Math.abs(H.q[b].x-o.x))[0];if(b)return aBrazos(k,b)}
  if((k==='bibe'||k==='sona')&&!solo){const q=PERS.find(q=>esBebe(q)&&aqui(q)&&!DORMIR[H.q[q].en]&&Math.abs(H.q[q].x-o.x)<95&&o.y>H.q[q].y-alto(q)-30&&o.y<H.q[q].y+40);
    if(q){if(!o.en){o.x=lim(H.q[q].x+(H.q[q].x>o.x?-125:125),lados()[0]+60,lados()[1]-60);o.y=Math.min(985,Math.max(800,(H.q[q].br?H.q[H.q[q].br].y:H.q[q].y)+20))}if(k==='bibe')tomaBibe(q);else{Son.toca('sona');pinta();calma(q,'sona')}return guarda()}}
  const M=n=>mio(n)&&!H.m[n].g&&H.m[n],c=M('cama'),d=M('camita'),cj=M('caja');
  const sc=M('saco');
  if(esPersona(k)&&!esBebe(k)&&sc&&!enCama('saco')&&Math.abs(o.x-sc.x)<200*tam('saco')&&o.y>sc.y-30){o.en='saco';Son.toca('duerme');pinta();frase(k,['noches','sueno'],.2,560);if(k==='p3')ronca();ev('duerme');return guarda()}
  if(esPersona(k)&&!esBebe(k)&&c&&!enCama('cama')&&Math.abs(o.x-c.x)<270*tam('cama')&&o.y>c.y-300*tam('cama')&&o.y<c.y+50){o.en='cama';Son.toca('duerme');pinta();frase(k,['noches','sueno'],.2,560);if(k==='p3')ronca();ev('duerme');return guarda()}
  {const g=M('camaP');if(esPersona(k)&&!esBebe(k)&&g&&cabe('camaP')&&Math.abs(o.x-g.x)<320*tam('camaP')&&o.y>g.y-380*tam('camaP')&&o.y<g.y+50){o.en='camaP';Son.toca('duerme');pinta();frase(k,['noches','sueno'],.2,560);if(k==='p3')ronca();ev('duerme');return guarda()}}
  if(esPerro(k)&&d&&camitaLibre(k)&&Math.abs(o.x-d.x)<130&&o.y>d.y-170&&o.y<d.y+20){o.en='camita';Son.toca('duerme');pinta();ev('camita');return guarda()}
  // En la piscina grande vale soltarlos en cualquier parte del agua
  const pg=M('piscinaG');if(esPersona(k)&&pg&&Math.abs(o.x-pg.x)<360*tam('piscinaG')&&o.y>pg.y-190*tam('piscinaG')){const z=libres(k).filter(z=>z.n==='piscinaG').sort((a,b)=>Math.abs(a.x-o.x)-Math.abs(b.x-o.x))[0];if(z){sienta(k,z);Son.toca('salpica');un('chapuzon',1700);if(frase(k,['agua','fresca','yuju'],.35))return;yuju(k,.45);return globo(o.x,cabezaY(k),any(['¡Al agua!','¡Bomba!','¡Qué fresquita!']))}}
  if(esPersona(k)){const z=libres(k).map(z=>({z,d:Math.hypot(z.x-o.x,(z.y-(o.y-252*esc_(k)))*1.1)})).sort((a,b)=>a.d-b.d)[0];if(z&&z.d<(z.z.n==='caballito'||z.z.n==='bici'?140:z.z.n==='casaArbol'?120:85))return sienta(k,z.z)}
  if(esPerro(k))for(const n of['sofa','sillon','piscinaG','nido','tipi','bancoP','bancoE']){const m=M(n),z=MUEBLES[n].perro,t=tam(n);if(m&&Math.abs(o.x-m.x)<(z[1]+80)*t&&o.y>m.y-230*t&&o.y<m.y+(n==='piscinaG'?5:-10)){o.en=n;o.x=lim(o.x,m.x+z[0]*t,m.x+z[1]*t);o.y=m.y+z[2]*t;Son.toca(n==='piscinaG'?'salpica':'sienta');pinta();return guarda()}}
  const cu=M('cuenco');
  if(esPerro(k)&&cu&&H.cuenco&&Math.abs(o.x-cu.x)<190&&o.y>cu.y-150){const v=vest.perro(k).dir<0?-1:1;o.x=lim(cu.x+150*v,lados()[0]+130,lados()[1]-130);o.y=Math.min(985,cu.y+4);Son.toca('croc');pinta();globo(o.x,o.y-210,'¡Ñam, ñam!');setTimeout(()=>{H.cuenco=false;if(!arr)pinta();guarda()},1100);ev('perrocome');return guarda()}
  {const t=M('cesta');if(/^bola/.test(k)&&t&&Math.abs(o.x-t.x)<95*tam('cesta')&&o.y>t.y-260*tam('cesta')&&o.y<t.y+15){H.q[k]={g:1,h:'juegos'};Son.toca('pop');pinta();salto('[data-m=cesta] .cu');if([0,1,2,3,4].every(i=>H.q['bola'+i].g))ev('recoge');return guarda()}}
  if(k==='llave'){const t=M('cofre');if(t&&Math.abs(o.x-t.x)<150*tam('cofre')&&o.y>t.y-260*tam('cofre')&&o.y<t.y+90)return abreCofre()}
  if((COMIDA[k]||PLATOS[k]||Objetos.es(k)&&Objetos.comida(k))&&!solo){
    const q=PERS.find(q=>aqui(q)&&!DORMIR[H.q[q].en]&&!H.q[q].br&&Math.abs(H.q[q].x-o.x)<85&&Math.abs(H.q[q].y-190*esc_(q)/.36-o.y)<150)||canes().find(q=>aqui(q)&&H.q[q].en!=='camita'&&Math.abs(H.q[q].x-o.x)<120&&o.y>H.q[q].y-240&&o.y<H.q[q].y+5);
    if(q)return come(k,q,antes);
    const fg=M('fogones'),nv=M('nevera');
    if((COMIDA[k]||/^mz/.test(k))&&fg&&!EST.fuego&&Math.abs(o.x-fg.x)<115*tam('fogones')&&o.y>fg.y-460&&o.y<fg.y+10)return meter(k);
    if(COMIDA[k]&&nv&&EST.abierta&&Math.abs(o.x-nv.x)<125*tam('nevera')&&o.y>nv.y-520*tam('nevera')&&o.y<nv.y+10){vuelve(k);Son.toca('suelta');pinta();return guarda()}
  }
  if(o.r){
    const q=PERS.find(q=>aqui(q)&&!DORMIR[H.q[q].en]&&Math.abs(H.q[q].x-o.x)<95&&o.y>H.q[q].y-(mayor(q)?470:390)&&o.y<H.q[q].y+45),arN=k[0]==='v'?'armarioP':'armario',ar=M(arN);
    if(q)return viste(k,q);
    if(ar&&Math.abs(o.x-ar.x)<175*tam(arN)&&o.y>ar.y-540*tam(arN)&&o.y<ar.y+10){cuelga(k);Son.toca('suelta');pinta();return guarda()}
  }
  if(!solo&&(JUGUETES[k]||Objetos.es(k)&&!Objetos.comida(k))){const q=PERS.filter(q=>aqui(q)&&!esBebe(q)&&!DORMIR[H.q[q].en]&&Math.abs(H.q[q].x-o.x)<80&&o.y<H.q[q].y-25&&o.y>H.q[q].y-alto(q)*.72).sort((a,b)=>Math.abs(H.q[a].x-o.x)-Math.abs(H.q[b].x-o.x))[0];if(q)return aMano(k,q)}
  if(cosa(k)||o.r){
    if(JUGUETES[k]&&cj&&Math.abs(o.x-cj.x)<90&&o.y>cj.y-240&&o.y<cj.y+10){o.g=1;Son.toca('pop');pinta();salto('[data-m=caja] .cu');return guarda()}
    let mejor=null;for(const n in MUEBLES){const f=MUEBLES[n];if(!f.sup||f.cont&&!EST['ab_'+n])continue;const m=M(n);if(m)for(const[a,b,y]of f.sup.map(z=>z.map(v=>v*tam(n))))if(o.x>=m.x+a-20&&o.x<=m.x+b+20&&o.y<=m.y+y+30&&o.y<m.y&&(!mejor||m.y+y<mejor.y))mejor={y:m.y+y,n,x:lim(o.x,m.x+a,m.x+b)}}
    if(mejor){o.en=mejor.n;o.x=mejor.x;return baja(k,o,mejor.y)}
  }
  baja(k,o,Math.max(o.y,745+(o.y<745?Math.random()*60|0:0)));
}
function baja(k,o,y){
  const y0=o.y,t0=performance.now(),d=document.documentElement,q=matchMedia('(prefers-reduced-motion:reduce)').matches,dur=q?0:Math.min(380,90+Math.abs(y-y0)*.8);
  const g=esc.querySelector(`[data-q=${k}]`);
  const f=t=>{if(arr){o.y=y;return}const u=dur?Math.min(1,(t-t0)/dur):1;o.y=y0+(y-y0)*u*u;g?.setAttribute('transform',`translate(${o.x} ${o.y})`);if(u<1)requestAnimationFrame(f);else{pinta();asoma();salto(`[data-q=${k}] .cu`,'aterriza');Son.toca('suelta');if(cosa(k))ev('pon',o.en);guarda()}};
  requestAnimationFrame(f);
}
/* ---------- decorar ---------- */
const fila=(cs,act,a,n)=>`<div class="cols">${cs.map((c,i)=>`<button data-${a}="${c}" style="background:${bg(c)}" aria-label="${n} ${i+1}" aria-pressed="${c===act}"></button>`).join('')}</div>`;
function panel(){
  const p=$('deco');p.hidden=modo!=='decorar';$('modo').textContent=modo==='jugar'?'Decorar':'Listo';
  if(p.hidden)return;const gu=Object.keys(MUEBLES).filter(k=>mio(k)&&H.m[k].g&&(!MUEBLES[k].bb||H.bebe)&&Juego.tiene('mueble',k));
  p.innerHTML=(sel?`<div class="fila"><h2>${MUEBLES[sel].n}</h2><button class="quita" data-quita="${sel}">Guardar en el trastero</button></div>${sel==='planta'?'':fila([...new Set([MUEBLES[sel].c,...MCOL])],H.m[sel].c,'mc','Color')}<h2>Tamaño</h2><div class="num"><button data-tam="-1" aria-label="Más pequeño"${tam(sel)<=.7?' disabled':''}>−</button><button data-tam="1" aria-label="Más grande"${tam(sel)>=1.3?' disabled':''}>+</button></div>`:`<h2>Pared</h2>${fila(PCOL,piel().pared,'pared','Pared')}<h2>Suelo</h2>${fila(SCOL,piel().suelo,'suelo','Suelo')}<p>Toca un mueble para cambiarle el color. Arrástralo para moverlo.</p>`)
   +(gu.length?`<h2>Trastero</h2><div class="tr">${gu.map(k=>`<button data-saca="${k}">${MUEBLES[k].n}</button>`).join('')}</div>`:'')+(sel?'':`<button class="quita" id="orden">Colocar todo como al principio</button>`);
}
$('deco').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,st=$('deco').scrollTop;
  if(d.mc)H.m[sel].c=d.mc;else if(d.tam){const o=H.m[sel],a=tam(sel),t=Math.max(.7,Math.min(1.3,Math.round((a+d.tam*.15)*100)/100));o.t=t;if(MUEBLES[sel].s==='techo')o.y=200*t;for(const q in H.q)if(H.q[q].en===sel){H.q[q].x=o.x+(H.q[q].x-o.x)*t/a;H.q[q].y=o.y+(H.q[q].y-o.y)*t/a}for(const q of PERS)if(H.q[q].en===sel&&H.q[q].s>=0){const z=asientos().find(z=>z.n===sel&&z.i===H.q[q].s);if(z)ponSitio(q,z)}Son.toca('pop')}else if(d.pared){piel().pared=d.pared;ev('pared')}else if(d.suelo)piel().suelo=d.suelo;
  else if(d.quita){H.m[sel].g=1;if(sel==='fogones'){(H.olla||[]).forEach(vuelve);H.olla=[]}for(const q in H.q)if(H.q[q].en===sel&&sel!=='nevera'&&!ROP[sel]){H.q[q].en=null;H.q[q].y=Math.max(780,Math.min(985,H.m[sel].y+20))}sel=null}
  else if(d.saca){delete H.m[d.saca].g;sel=d.saca;if(MUEBLES[sel].s==='suelo'){const r=rol.getBoundingClientRect();H.m[sel].x=lim(punto({clientX:r.left+r.width/2,clientY:0}).x,lados()[0]+MUEBLES[sel].w,lados()[1]-MUEBLES[sel].w)}}
  else if(b.id==='orden'){for(const k in MUEBLES)if(mio(k))Object.assign(H.m[k],{x:MUEBLES[k].x,y:MUEBLES[k].y}),delete H.m[k].t,MUEBLES[k].precio||delete H.m[k].g;for(const k in DEF){if(HABS.dorm.pos[k]){if(aqui(k)){const[x,y]=HABS[hab()].pos[k];H.q[k]={x,y,h:hab()}}}else if(k!=='llave'&&(DEF[k].h||'dorm')===hab()&&H.q[k]?.h!==FUERA)H.q[k]={...DEF[k]}}Objetos.siembra(H,hab());for(const k in H.q)if(H.q[k].r&&aqui(k))cuelga(k);cosasBebe()}
  pinta();$('deco').scrollTop=st;guarda()});
$('modo').onclick=()=>{const[a,b]=visto();modo=modo==='jugar'?'decorar':'jugar';sel=null;delete EST.pta;pinta();centra((a+b)/2);asoma()};
$('irvest').onclick=()=>vest.abrir(ultimo);
rol.addEventListener('keydown',e=>{const d={ArrowLeft:-120,ArrowRight:120}[e.key];if(d){rol.scrollLeft+=d;e.preventDefault()}});
let centrado=false;
const ayudaMini={sitio:'',guarda,vuelve(){this.sitio='';Habla.calla();pinta()},perro(){return perroDir(this.datosPerro())},datosPerro:()=>vest.perro(canes()[0]||'perro'),mu:(i,x,y,k,ex)=>G(`translate(${x} ${y}) scale(${k}) translate(-448 -1062)`,capas({...vest.persona(i),cara:[ex?.gesto||'risa',vest.persona(i).cara[1]],...ex},false)),
  // Una frase suelta de alguien de la casa, con su bocadillo: al acabar un juego, al fallar por poco… f: una clave o una lista
  dice(f,modo){const l=[].concat(f),ex=f==='logro'||f==='yuju'?VOCES_SITIO[this.sitio]?.gana||[]:[],q=az_(hablan()).find(k=>[...ex,...l].some(c=>Habla.tiene(k,c)));if(q)Habla.bocadillo(Habla.deLista(q,ex.length&&Math.random()<.6?ex:l,{a:.35,modo})||0)},
  // Alguien de la casa (o el que se diga: 0 a 4) dice en voz alta una de las frases, más las del sitio donde se juega. No repite la frase anterior. Devuelve [lo que dice, cuánto esperar]
  anima(i,ks){ks=[...ks,...(VOCES_SITIO[this.sitio]?.bien||[])];const l=(i==null?hablan():['p'+i]).flatMap(k=>ks.map(c=>[k,A_SU_MODO[Habla.perfil(k).customVoicePack]?.[c]||c])).filter(([k,c])=>Habla.tiene(k,c)),
    l1=l.filter(([k,c])=>!Habla.fria(k,c)&&Habla.intencion(c)!==this.ult),[k,c]=any(l1.length?l1:l.length?l:[['p0','logro']]),r=Habla.playIntent(k,c,{a:.3,ya:1});this.ult=Habla.intencion(c);return[r?.text||texto('p0','logro'),Math.max(1500,(r?.ms||1800)+250)]}};
// Quién habla en los juegos: los que han venido al sitio; si no, los que están en esta casa, y si no hay nadie, los de siempre. Los bebés y los perros no
const hablan=()=>{const habla=k=>!esPerro(k)&&!esBebe(k),v=(ayudaMini.sitio?Quien.visitas():[]).filter(habla),l=v.length?v:PERS.filter(habla);return l.length?l:['p0','p1','p3','p4']},az_=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
// Los de siempre tienen sitio en todas las casas; donde no viven están FUERA, un cuarto que no existe
const DE_SIEMPRE=['p0','p1','p2','p3','p4','perro'], FUERA='fuera';
// Alguien llega a esta casa, creado o de mudanza
function llega(k,x){if(!DE_SIEMPRE.includes(k)&&!esPerro(k))return alta(k,x);if(!esPerro(k)){if(!PERS.includes(k))PERS.push(k);NOMP[k]=dat(k).nom||NOM0[k]}if(!H.q[k]||H.q[k].h===FUERA)H.q[k]={x:x??800,y:esPerro(k)?975:930,h:hab()}}
const NOM0={...NOMP};
function carga(h,pared){
  const nueva=!(h?.v===1&&h.m&&h.q),viven=vest.viven();H=nueva?casaNueva():h;
  if(nueva&&pared){H.h='salon';H.pared=pared;H.hs={salon:{pared,suelo:HABS.salon.suelo}}}
  Object.defineProperty(H,'mini',{configurable:true,enumerable:false,get:vest.mini,set:vest.ponMini}); // los minijuegos son los mismos en todas las casas y no se guardan aquí
  PERS.splice(0,PERS.length,...DE_SIEMPRE.filter(k=>k!=='perro'&&viven.includes(k)));PERSONAS.splice(0,PERSONAS.length,...DE_SIEMPRE.slice(0,5));
  cont();if(!HABS[H.h])H.h='dorm';for(const k of DE_SIEMPRE)if(!viven.includes(k))H.q[k]={x:0,y:0,h:FUERA};for(const k in H.q)if(/^p(erro)?\d+$/.test(k)&&!viven.includes(k)&&!DE_SIEMPRE.includes(k))delete H.q[k];
  Objetos.siembra(H);cosasBebe();viven.forEach((k,i)=>llega(k,800+[0,-190,190,-360,360][i%5]+(i/5|0)*60));
  H.luz.techoCocina??=true;H.luz.techoSalon??=true;H.luz.techoDesvan??=true;H.luz.farol??=true;H.luz.farolPatio??=true;H.luz.lucesDes??=true;if(H.hs?.desvan?.pared==='#f4dfc0')H.hs.desvan.pared='#ecdcf0';if(!H.cofreJ){H.cofreJ=1;Object.assign(H.m.cofre,{x:1735,y:850});delete H.m.cofre.g}H.luz.nubeJue??=true;H.luz.techoPad??=true;H.luz.farolEnt??=true;escondeLlave();H.luz.arbol??=true;if(H.olla?.length>1){H.olla.forEach(vuelve);H.olla=[]}setTimeout(()=>Son.noche(H.noche));Habla.prepara([...PERS,'perro']);pinta();return H}
window.Casa={
  juega(g){Habla.cambiaEscena();ayudaMini.sitio=g.n;Mini.abre(H,ayudaMini,g);const l=VOCES_SITIO[g.n]?.entra;if(l)setTimeout(()=>{if(ayudaMini.sitio===g.n)ayudaMini.dice(l,'libre')},500)},
  iniciar(h,v,c){vest=v;return carga(h,c)},
  // Pasa a otra casa: se deja lo que se estaba haciendo y se carga su estado (o uno nuevo, desde la plantilla)
  cambia(h,c){Habla.calla();arr=null;menu=null;sel=null;modo='jugar';cual_=false;ultimo=0;for(const q in llora)clearInterval(llora[q]);for(const e in EST)delete EST[e];for(const q in BIEN)delete BIEN[q];return carga(h,c)},
  alta(k){if(!vest.viven().includes(k))return;const nuevo=!H.q[k]||H.q[k].h===FUERA;llega(k,nuevo?lim((visto().reduce((a,b)=>a+b)/2||800),lados()[0]+200,lados()[1]-200)+([0,-190,190,-360,360][+k.match(/\d+/)%5]||0):undefined);guarda()},
  baja(k){delete EST.llora?.[k];for(const q of PERS)if(H.q[q].br===k){delete H.q[q].br;H.q[q].y=950}for(const l of DE_SIEMPRE.includes(k)?[PERS]:[PERS,PERSONAS]){const i=l.indexOf(k);if(i>=0)l.splice(i,1)}if(DE_SIEMPRE.includes(k))H.q[k]={x:0,y:0,h:FUERA};else delete H.q[k];if(menu===k)menu=null;ultimo=0;guarda()},
  // Al llegar a casa saluda alguien de los que están en la habitación
  saluda(){setTimeout(()=>{const l=PERS.filter(k=>aqui(k)&&!DORMIR[H.q[k].en]);if(l.length&&!arr&&!$('casa').hidden)frase(any(l),H.noche?['hola','casa']:['hola','casa','dias'],0,0,'libre')},900)},
  ir,noche:()=>!!H.noche,
  // Algo que sale de la mochila y cae en la habitación, en ese punto de la pantalla
  recibe(u,cx,cy){const p=punto({clientX:cx,clientY:cy}),[A,B]=lados(),k=Objetos.llega(u,H);H.q[k]={x:lim(p.x,A+60,B-60),y:lim(p.y,60,985),h:hab()};menu=null;pinta();cae(k,H.q[k]);guarda()},
  // La caja sorpresa que se gana con los retos espera en la habitación en la que se está
  sorpresa(){const[a,b]=visto();H.q.sorpresa={x:lim((a+b)/2+60,lados()[0]+120,lados()[1]-120),y:975,h:hab()};if(!arr)pinta()},
  sinSorpresa(id){if(id===vest.casa()&&!Objetos.sorpresaDe(id)){delete H.q.sorpresa;pinta()}},
  cierraMenu(){if(!menu)return false;menu=null;cual_=false;pinta();return true},
  mostrar(){pinta();asoma();if(!centrado&&rol.clientWidth){centrado=true;centra(800)}},
};
}
