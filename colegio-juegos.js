// Los juegos propios de cada clase, del comedor, del gimnasio y del patio.
const COLE_JUEGOS=(()=>{
const{espera,pon,uno,az,vivo,ayuda}=Mini.ut,{arrastra,no,al,pagina,cliente,anima,eu}=SUPERMERCADO.ut,{letra,reloj,robot,agua}=COLE_DIB,{VB,D,COSA,svg,est,marco,pizarra,dibu,sigue,BIEN,quiz,HUECO}=COLE_MOTOR;
const J={};
const cerca=(r,ds,k=3)=>{const s=new Set([r]);for(let i=0;s.size<k&&i<200;i++){const v=r+uno(ds);if(v>=0)s.add(v)}return[...s].map(v=>[String(v),v===r?1:0])};
/* ---------- matemáticas ---------- */
J.cuentas=quiz(n=>{
  if(n===1){const f=uno(['manzana','fresa','naranja','pera']),s=(k,x=0)=>`<span class="monton">${Array.from({length:k},(_,i)=>`<i class="${i>=k-x?'tacha':''}">${svg(f)}</i>`).join('')}</span>`;
    if(Math.random()<.5){const a=al(1,5),b=al(1,5);return{k:a+'+'+b,t:'¿Cuántas hay en total?',q:`${s(a)}<b class="sg">+</b>${s(b)}<p class="cta">${a} + ${b} = ?</p>`,o:cerca(a+b,[-2,-1,1,2]),pista:'Cuenta las frutas una a una.'}}
    const a=al(4,9),b=al(1,3);return{k:a+'-'+b,t:'¿Cuántas quedan?',q:`${s(a,b)}<p class="cta">${a} − ${b} = ?</p>`,o:cerca(a-b,[-2,-1,1,2]),pista:'Cuenta las que no están tachadas.'}}
  if(n===2){const m=Math.random()<.5,a=al(12,60),b=m?al(5,39):al(3,a-2),r=m?a+b:a-b;return{k:a+(m?'+':'-')+b,t:'Haz la cuenta de la pizarra.',q:`<p class="cta">${a} ${m?'+':'−'} ${b} = ?</p>`,o:cerca(r,[-10,-2,-1,1,2,10]),pista:'Suma o resta primero las decenas.'}}
  const a=al(2,9),b=al(3,9);if(Math.random()<.5)return{k:a+'x'+b,t:'¿Te sabes las tablas?',q:`<p class="cta">${a} × ${b} = ?</p>`,o:cerca(a*b,[-a,a,-b,b,-1,1],4),pista:`Suma ${b} veces el ${a}.`};
  const[x,y]=uno([['bolsas','manzanas'],['cajas','lápices'],['mesas','platos'],['estantes','libros']]);return{k:x+a+b,t:'Lee el problema y calcula.',q:`<p>Hay ${a} ${x} con ${b} ${y} en cada una. ¿Cuántos ${y} hay?</p>`.replace(/cada una\. ¿Cuántos libros/,'cada uno. ¿Cuántos libros').replace('Cuántos manzanas','Cuántas manzanas'),o:cerca(a*b,[-a,a,-b,b],4),pista:`Son ${a} veces ${b}.`}});
J.series=quiz(n=>{const p=n===1?uno([1,2]):n===2?uno([3,5,10]):uno([-3,-4,-5,6,7]),a=p<0?al(35,60):al(1,n===1?9:20),l=Array.from({length:5},(_,i)=>a+p*i),h=al(n===1?2:1,4);
  return{k:l.join(),t:'¿Qué número falta en la serie?',hueco:1,q:`<p class="serie">${l.map((v,i)=>i===h?HUECO:`<span>${v}</span>`).join('')}</p>`,o:cerca(l[h],[-2,-1,1,2,p,-p].filter(Boolean),n===3?4:3),pista:p<0?'Va bajando. ¿De cuánto en cuánto?':'Va subiendo. ¿De cuánto en cuánto?'}});
const HORA=['','la una','las dos','las tres','las cuatro','las cinco','las seis','las siete','las ocho','las nueve','las diez','las once','las doce'],MIN={0:' en punto',5:' y cinco',10:' y diez',15:' y cuarto',20:' y veinte',25:' y veinticinco',30:' y media',35:' menos veinticinco',40:' menos veinte',45:' menos cuarto',50:' menos diez',55:' menos cinco'};
const dice=(h,m)=>'Son '.replace('Son',(m>30?h%12+1:h)===1?'Es':'Son')+HORA[m>30?h%12+1:h]+MIN[m];
J.reloj=quiz(n=>{const ms=n===1?[0,30]:n===2?[0,15,30,45]:[5,10,20,25,35,40,50,55],h=al(1,12),m=uno(ms),r=dice(h,m),o=new Set([r]);while(o.size<(n===3?4:3))o.add(dice(uno([h,h,h%12+1]),uno(ms)));return{k:r,t:'¿Qué hora es?',q:`<span class="dibu gr">${pon('',reloj(h,m),'-46 -86 92 92')}</span>`,o:[...o].map(x=>[x,x===r]),pista:'La aguja corta y rosa dice la hora.'}});
/* ---------- lengua e inglés ---------- */
J.silabas=COLE_MOTOR.silabas;
J.letras=quiz(n=>{const[k,w,r,m]=uno(D.letras[n-1]);return{k:w,t:'¿Qué falta en la palabra?',hueco:1,q:`${dibu(k)}<p class="pal">${w.replace('_',HUECO)}</p>`,o:[[r,1],...m.split('|').map(x=>[x,0])]}});
J.palabras=COLE_MOTOR.clasifica(D.palabras);
J.fingles=COLE_MOTOR.flechas(D.fingles,{t:'Une cada palabra con su flecha en inglés.',ingles:1});
J.dice=quiz(n=>{const[k,r,m]=uno(D.dice[n-1]);return{k,t:n===3?'¿Cómo se escribe bien en inglés?':'¿Cómo se dice en inglés?',ingles:r,q:dibu(k)+`<p>${COSA[k][0]}</p>`,o:[[r,1],...m.split('|').map(x=>[x,0])]}});
J.frases=quiz(n=>{const[f,r,m,e]=uno(D.frases[n-1]);return{k:f,t:'Completa la frase en inglés.',hueco:1,ingles:f.replace('___',r),luego:n===3?e:0,q:`<p class="frase">${f.replace('___',HUECO)}</p>${n<3?`<p class="tra">${e}</p>`:''}`,o:[[r,1],...m.split('|').map(x=>[x,0])],pista:n===3?`Quiere decir: ${e}`:0}});
/* ---------- ciencias ---------- */
J.vertebrados=COLE_MOTOR.clasifica(D.vertebrados);J.habitats=COLE_MOTOR.clasifica(D.habitats);J.recicla=COLE_MOTOR.clasifica(D.recicla);J.naturales=COLE_MOTOR.banco(D.naturales);
J.sociales=COLE_MOTOR.banco(D.sociales);J.fsociales=(n,c,f)=>COLE_MOTOR.flechas(D.fsociales,{t:['Une a cada persona con lo que usa.','Une cada sitio con lo que hay allí.','Une cada país con su capital.'][n-1]})(n,c,f);
/* ---------- música ---------- */
J.instrumentos=COLE_MOTOR.clasifica(D.instrumentos);
const NOTA=['Do','Re','Mi','Fa','Sol','La','Si','Do'],CN=['#e8505b','#f58a2c','#f7c531','#4fae62','#2a9a98','#3f8fe0','#7a5cc8','#e5396f'];
J.cancion=(n,c,fin)=>{const l=D.canciones[n-1];let ro=0,fallos=0;
  const sig=()=>{const[tit,s]=l[ro];let i=0,oye=false,vez=0;const W=60+s.length*38;
    // Fácil: notas con nombre y color. Medio: pentagrama con colores. Difícil: pentagrama de verdad
    const parti=n===1?`<div class="notas">${s.map((v,j)=>`<span id="n${j}" style="--k:${CN[v]}">${NOTA[v]}</span>`).join('')}</div>`:`<svg class="penta" viewBox="0 0 ${W} 104" aria-label="Pentagrama">${[0,1,2,3,4].map(k=>L(`M6 ${24+k*12}H${W-6}`,'#8b8398',2)).join('')}<text x="22" y="74" text-anchor="middle" font-size="62" fill="#43203a" font-family="serif">𝄞</text>${s.map((v,j)=>{const x=62+j*38,y=84-v*6,k=n===2?CN[v]:'#43203a',ar=v>5;return`<g id="n${j}">${v===0?L(`M${x-13} ${y}H${x+13}`,'#8b8398',2):''}${L(ar?`M${x-7} ${y}V${y+32}`:`M${x+7} ${y}V${y-32}`,'#43203a',2.5)}${E(x,y,8.5,6.5,k,2,-18)}</g>`}).join('')}</svg>`;
    const{$,di}=marco(c,`<div class="partit"><b>${tit}</b>${parti}</div><button class="campa" id="oye">Escuchar otra vez</button>`,`<div class="xilo">${NOTA.map((x,v)=>`<button data-v="${v}" style="--k:${CN[v]};--h:${100-v*6}%" aria-label="${x}${v===7?' agudo':''}"><b>${x}</b></button>`).join('')}</div>`);
    const marca=()=>s.forEach((_,j)=>{$('n'+j).classList.toggle('ya',j<i);$('n'+j).classList.toggle('toca',j===i&&!oye)});
    const suena=()=>{const v=++vez;oye=true;i=0;marca();di('Escucha la canción…');s.forEach((x,j)=>espera(()=>{if(v!==vez)return;Son.nota(x);const e=$('n'+j);e?.classList.add('suena');espera(()=>e?.classList.remove('suena'),330)},500+j*430));espera(()=>{if(v!==vez)return;oye=false;marca();di(pagina(ro,l.length,'¡Ahora tú! Toca las notas en orden.'))},700+s.length*430)};suena();
    $('oye').onclick=()=>{if(i<s.length)suena()};
    c.querySelector('.xilo').onpointerdown=e=>{const b=e.target.closest('[data-v]');if(b)toca(b)};c.querySelector('.xilo').onclick=e=>{const b=e.target.closest('[data-v]');if(b&&!e.detail)toca(b)};
    const toca=b=>{if(oye||i>=s.length)return;const v=+b.dataset.v;if(v!==s[i]){fallos++;no(b);return di(n===1?`Ahora toca ${NOTA[s[i]]}.`:'Esa no. Mira la altura de la nota.')}
      Son.nota(v);b.classList.remove('dale');b.getBoundingClientRect();b.classList.add('dale');i++;marca();if(i===s.length){ro++;sigue(di,'¡Bravo, qué concierto!',()=>ro<l.length?sig():fin(est(fallos)),500)}}};
  sig()};
/* ---------- pintura ---------- */
const BOTE={rojo:['Rojo','#e8424f'],azul:['Azul','#3f7fe0'],amarillo:['Amarillo','#ffd83d'],blanco:['Blanco','#ffffff'],negro:['Negro','#3a3540'],verde:['Verde','#4fae62']};
const MEZCLA={'amarillo+rojo':['Naranja','#f78a2c'],'amarillo+azul':['Verde','#4fae62'],'azul+rojo':['Morado','#8a5cc2'],'blanco+rojo':['Rosa','#f799b4'],'azul+blanco':['Azul cielo','#9cc9f5'],'blanco+negro':['Gris','#a5a3ad'],'negro+rojo':['Granate','#7d2434'],'azul+negro':['Azul marino','#26376b'],'blanco+verde':['Verde menta','#a9dcae'],'negro+verde':['Verde bosque','#2c5b3a'],'amarillo+verde':['Verde lima','#a8cf3f'],'amarillo+blanco':['Amarillo pálido','#fff0a0']};
const mancha=c=>P('M-38-30C-48-58-14-52-8-66C4-84 26-66 30-54C52-50 48-24 34-20C30 2 4-8-8-2C-28 6-40-10-38-30Z',c),bote=c=>P('M-28-46H28L24 0H-24Z','#e9ecf4')+E(0,-46,28,10,c)+P('M-20-42C-20-20-10-20-10-34C-8-16 4-16 4-36Z',c,3);
J.mezcla=(n,c,fin)=>{const RO=4,bs=n===1?['rojo','azul','amarillo']:n===2?['rojo','azul','amarillo','blanco']:Object.keys(BOTE),ps=Object.keys(MEZCLA).filter(k=>k.split('+').every(x=>bs.includes(x))),l=[];while(l.length<RO)for(const x of az(ps))if(l.length<RO&&x!==l.at(-1))l.push(x);let ro=0,fallos=0;
  const sig=()=>{const k=l[ro],[nm,col]=MEZCLA[k];let m=[];let q=false;
    const{$,di}=marco(c,`<div class="paleta"><span>${pon('',mancha(col),VB)}<b>${nm}</b></span><i>=</i><div class="pal2" data-z="1" id="pa"></div></div>`,`<div class="botes">${bs.map(b=>`<button data-d="${b}">${pon('',bote(BOTE[b][1]),VB)}${BOTE[b][0]}</button>`).join('')}</div>`);
    const ver=r=>$('pa').innerHTML=r?pon('',mancha(r),VB):[0,1].map(i=>m[i]?pon('',mancha(BOTE[m[i]][1]),VB):'<em>?</em>').join('<i>+</i>');ver();di(pagina(ro,RO,`¿Qué dos colores hacen ${nm.toLowerCase()}?`));
    arrastra(c,b=>{if(q)return;const x=b.dataset.d;if(m[0]===x)return di('Ese ya está. Pon otro color distinto.');m.push(x);Son.toca('plop');ver();if(m.length<2)return;q=true;const y=[...m].sort().join('+');
      espera(()=>{const r=MEZCLA[y]||['Marrón','#8a6248'];ver(r[1]);Son.toca('magia');if(y===k){ro++;return sigue(di,`¡${nm}! ¡Lo has conseguido!`,()=>ro<RO?sig():fin(est(fallos)),300)}
        fallos++;Son.toca('no');di(`Ha salido ${r[0].toLowerCase()}. ¡Prueba otra mezcla!`);espera(()=>{m=[];q=false;ver()},1700)},700)})};
  sig()};
// Cada dibujo: zonas [trazo, color, x e y del número]
const LAM=[
['Una casa',['#8fd0f5','#6dbb6a','#e8505b','#ffe27a','#a5693f'],[['M0 0H300V190H0Z',0,150,28],['M0 190H300V260H0Z',1,40,234],['M70 110H230V220H70Z',3,100,140],['M50 112L150 40L250 112Z',2,150,88],['M132 160H172V220H132Z',4,152,194],['M88 156H118V188H88ZM186 156H216V188H186Z',0,103,172],['M262 20C286 20 296 40 290 56C282 74 252 74 244 56C238 38 246 20 262 20Z',3,267,48]]],
['Un pez',['#9adcf0','#f78a2c','#ffe27a','#e3c48a','#5fbf7a'],[['M0 0H300V210H0Z',0,30,30],['M0 210C60 196 110 222 160 208C220 196 260 216 300 206V260H0Z',3,150,240],['M200 120L262 70C252 104 252 136 262 170Z',2,240,122],['M50 120C80 50 170 50 210 120C170 190 80 190 50 120Z',1,170,122],['M118 70C124 40 156 38 172 52L160 78Z',2,146,62],['M112 73C128 102 128 138 112 167C96 162 84 156 76 148C92 128 92 112 76 92C84 84 96 78 112 73Z',2,106,121],['M262 212C244 190 278 172 262 146C290 168 266 190 280 212Z',4,268,200],['M30 212C12 186 44 168 26 136C58 162 34 188 48 212Z',4,35,192]]],
['Una flor',['#a9dcf7','#f58ab0','#ffd83d','#5fbf6a','#b07a4a'],[['M0 0H300V214H0Z',0,34,34],['M0 214C80 200 220 200 300 214V260H0Z',4,150,240],['M142 130H158V216H142Z',3,150,180],['M142 206C96 214 66 190 58 156C104 150 136 168 142 206Z',3,102,184],['M158 206C204 214 234 190 242 156C196 150 164 168 158 206Z',3,198,184],['M118 40a32 32 0 1 0 64 0a32 32 0 1 0-64 0ZM158 69a32 32 0 1 0 64 0a32 32 0 1 0-64 0ZM143 116a32 32 0 1 0 64 0a32 32 0 1 0-64 0ZM93 116a32 32 0 1 0 64 0a32 32 0 1 0-64 0ZM78 69a32 32 0 1 0 64 0a32 32 0 1 0-64 0Z',1,150,36],['M122 82a28 28 0 1 0 56 0a28 28 0 1 0-56 0Z',2,150,82],['M220 40C214 26 232 16 242 26C250 12 272 18 270 32C286 34 284 52 270 52H228C214 52 212 42 220 40Z','#ffffff']]],
['Un cohete',['#33407a','#f4efe8','#e8505b','#ffd83d','#7cc6f0'],[['M0 0H300V260H0Z',0,34,34],['M112 170L70 224L116 210ZM188 170L230 224L184 210Z',2,100,202],['M126 210H174L150 256Z',3,150,226],['M150 20C200 70 204 150 184 210H116C96 150 100 70 150 20Z',1,150,186],['M150 20C170 40 182 62 188 86H112C118 62 130 40 150 20Z',2,150,70],['M150 106C168 106 176 118 176 132C176 146 168 158 150 158C132 158 124 146 124 132C124 118 132 106 150 106Z',4,150,138],['M236 40C252 40 262 52 262 64C262 78 250 88 236 88C222 88 210 78 210 64C210 52 220 40 236 40Z',3,236,70]]]];
J.colorea=(n,c,fin)=>{const RO=n===1?1:2,l=az(LAM);let ro=0,fallos=0;const LIBRE=['#e8505b','#f78a2c','#ffd83d','#5fbf6a','#8fd0f5','#3f7fe0','#a57be0','#f799b4','#a5693f','#ffffff'];
  const sig=()=>{const[nm,cs,zs0]=l[ro],zs=zs0.filter(z=>typeof z[1]==='number'),fijo=zs0.filter(z=>typeof z[1]!=='number'),hecho=zs.map(()=>null);let col=0;const ps=n===1?LIBRE:cs,num=cs.map((_,i)=>i+(n===3?al(4,5)+i*2:1));
    const pide=zs.map(z=>{if(n<3)return num[z[1]];const v=num[z[1]],a=al(1,v-1);return Math.random()<.6?`${a}+${v-a}`:`${v+a}−${a}`});
    const{$,di}=marco(c,`<div class="lamina" id="la"></div>`,`<div class="tubos">${ps.map((x,i)=>`<button data-c="${i}" class="${i?'':'eleg'}" style="--k:${x}" aria-label="Color ${n===1?i+1:num[i]}">${n===1?'':num[i]}</button>`).join('')}</div>${n===1?'<button class="darv" id="ya">¡Terminado!</button>':''}`);
    const ver=()=>$('la').innerHTML=`<svg viewBox="-3 -3 306 266" aria-label="${nm}">${zs.map((z,i)=>`<g data-i="${i}" tabindex="0" role="button" aria-label="Zona ${i+1}"><path d="${z[0]}" fill="${hecho[i]||'#fff'}" stroke="#43203a" stroke-width="4" stroke-linejoin="round"/>${n>1&&!hecho[i]?`<text x="${z[2]}" y="${z[3]+6}" text-anchor="middle" font-size="${n===3?17:21}" font-weight="600" fill="#43203a">${pide[i]}</text>`:''}</g>`).join('')}${fijo.map(z=>P(z[0],z[1],4)).join('')}</svg>`;ver();
    di(n===1?`${nm}. ¡Píntalo como quieras!`:pagina(ro,RO,n===2?'Pinta cada número con su color.':'Haz la cuenta y pinta con ese color.'));
    const acaba=()=>{ro++;Son.toca('magia');sigue(di,'¡Qué obra de arte!',()=>ro<RO?sig():fin(n===1?3:est(fallos)),400)};
    const zona=g=>{const i=+g.dataset.i;if(n===1){hecho[i]=ps[col];Son.toca('plop');return ver()}if(hecho[i])return;if(zs[i][1]!==col){fallos++;Son.toca('no');return di(n===3?'Repasa la cuenta de esa zona.':'Ese número es de otro color.')}
      hecho[i]=ps[col];Son.toca('plop');ver();di('¡Muy bien!');if(hecho.every(Boolean))acaba()};
    $('la').onclick=e=>{const g=e.target.closest('[data-i]');if(g)zona(g)};$('la').onkeydown=e=>{const g=e.target.closest('[data-i]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();zona(g)}};
    $('cb').onclick=e=>{const b=e.target.closest('[data-c]');if(b){col=+b.dataset.c;c.querySelectorAll('.tubos .eleg').forEach(x=>x.classList.remove('eleg'));b.classList.add('eleg');Son.toca('tic')}
      if(e.target.closest('#ya')&&!ro){if(hecho.some(x=>!x))return di('Todavía quedan zonas en blanco.');if(new Set(hecho).size<3)return di('¡Usa al menos tres colores!');acaba()}}};
  sig()};
/* ---------- arte ---------- */
J.espejo=(n,c,fin)=>{const RO=2,l=az(D.espejo[n-1]).slice(0,RO),PA=[['#e5396f'],['#8a5cc2','#ffd83d'],['#3f8fe0','#ffd83d','#e8505b']][n-1];let ro=0,fallos=0;
  const sig=()=>{const f=l[ro],w=f[0].length,h=f.length,mio=Array(w*h).fill(0),quiere=f.flatMap(r=>[...r].reverse().map(Number));let col=1,ok=false;
    const{$,di}=marco(c,`<div class="espejo" id="es" style="--c:${w*2};--f:${h}"></div>`,`<div class="tubos">${PA.map((x,i)=>`<button data-c="${i+1}" class="${i?'':'eleg'}" style="--k:${x}" aria-label="Color ${i+1}"></button>`).join('')}<button data-c="0" class="goma" aria-label="Goma">Goma</button></div><button class="darv" id="ya">¡Listo!</button>`);
    const ver=()=>$('es').innerHTML=f.map((r,y)=>[...r].map(v=>`<i style="background:${PA[v-1]||'#fff'}"></i>`).join('')+Array.from({length:w},(_,x)=>`<button data-i="${y*w+x}" class="${x?'':'eje'}" style="background:${PA[mio[y*w+x]-1]||'#fff'}" aria-label="Fila ${y+1}, casilla ${x+1}"></button>`).join('')).join('');ver();
    di(pagina(ro,RO,'Completa el otro lado, como en un espejo.'));
    $('es').onclick=e=>{const b=e.target.closest('[data-i]');if(!b||ok)return;const i=+b.dataset.i;mio[i]=mio[i]===col?0:col;b.style.background=PA[mio[i]-1]||'#fff';Son.toca('tic')};
    $('cb').onclick=e=>{const b=e.target.closest('[data-c]');if(b){col=+b.dataset.c;c.querySelectorAll('.tubos .eleg').forEach(x=>x.classList.remove('eleg'));b.classList.add('eleg');return Son.toca('tic')}
      if(!e.target.closest('#ya')||ok)return;const mal=mio.map((v,i)=>v!==quiere[i]?i:-1).filter(i=>i>=0);if(mal.length){fallos++;Son.toca('no');mal.forEach(i=>{const b=$('es').querySelector(`[data-i="${i}"]`);b.classList.remove('uy');b.getBoundingClientRect();b.classList.add('uy')});return di(mal.length===1?'¡Casi! Hay una casilla distinta.':`Hay ${mal.length} casillas distintas. Mira cuáles se mueven.`)}
      ok=true;ro++;Son.toca('magia');$('es').classList.add('pop');sigue(di,'¡Igualito que en un espejo!',()=>ro<RO?sig():fin(est(fallos)),300)}};
  sig()};
const SOMB='gato vaca leon cerdo mono raton camello ballena delfin pajaro gallina pinguino buho serpiente tortuga cocodrilo rana mariposa caracol arana abeja guitarra arpa trompeta saxofon tambor maracas cactus coche cohete dino unicornio botellaP pina platano'.split(' ');
J.sombras=quiz(n=>{const l=az(SOMB).slice(0,n===1?3:4),r=l[0],g=n===3?uno(['rotate(90deg)','rotate(180deg)','scaleX(-1) rotate(60deg)','rotate(-70deg)']):n===2?'scaleX(-1)':'none';return{k:r,t:n===3?'¡La sombra está girada! ¿De quién es?':'¿De quién es esta sombra?',q:`<span class="dibu gr sombra" style="--g:${g}">${svg(r)}</span>`,o:l.map(k=>[svg(k),k===r,COSA[k][0]])}});
/* ---------- robótica ---------- */
const DIR=[[0,-1],[1,0],[0,1],[-1,0]],NDIR=['Arriba','Derecha','Abajo','Izquierda'],fl=d=>`<svg viewBox="-20 -20 40 40" aria-hidden="true"><g transform="rotate(${d*90})">${L('M0 13V-12M-10-3L0-13L10-3','currentColor',6)}</g></svg>`;
const pilaD=R(-14,-62,28,56,5,'#4fae62')+R(-7,-72,14,10,2,'#c3cbd8',4)+P('M4-52L-9-32H-1L-5-14L9-36H1Z','#ffe27a',2.5);
J.programa=(n,c,fin)=>{const RO=3;let ro=0,fallos=0;
  const camino=(W,H,p,a,b)=>{const d={[a]:0},q=[a];for(let i=0;i<q.length;i++){const[x,y]=[q[i]%W,q[i]/W|0];for(const[u,v]of DIR){const X=x+u,Y=y+v,k=Y*W+X;if(X<0||Y<0||X>=W||Y>=H||p.has(k)||k in d)continue;d[k]=d[q[i]]+1;q.push(k)}}return d[b]??-1};
  const sig=()=>{const W=n===1?4:5,H=n===3?5:4,N=W*H,min=[2,4,4][n-1]+ro;let ini,fi,pila,p,larg,t=0;
    do{const l=az([...Array(N).keys()]);[ini,fi,pila]=l;p=new Set(l.slice(3,3+[2,5,6][n-1]));larg=n===3?(x=>x[0]<1||x[1]<1?-1:x[0]+x[1])([camino(W,H,p,ini,pila),camino(W,H,p,pila,fi)]):camino(W,H,p,ini,fi)}while((larg<min||larg>11)&&++t<900);
    const prog=[];let corre=false;
    const{$,di}=marco(c,`<div class="tablero" id="ta" style="--c:${W};--f:${H}">${Array.from({length:N},(_,i)=>`<i class="${p.has(i)?'muro':''}">${i===fi?pon('',T(0,-40,4,'#f7c531',1.1),VB):n===3&&i===pila?`<span id="pi">${pon('',pilaD,VB)}</span>`:''}</i>`).join('')}<b id="ro">${pon('',robot,VB)}</b></div>`,`<div class="progr" id="pr"></div><div class="mandos">${[3,0,2,1].map(d=>`<button data-m="${d}" aria-label="${NDIR[d]}">${fl(d)}</button>`).join('')}</div><button class="darv" id="go">¡Adelante, robot!</button>`);
    const va=i=>{$('ro').style.left=i%W/W*100+'%';$('ro').style.top=(i/W|0)/H*100+'%'},ver=(k=-1)=>$('pr').innerHTML=prog.length?prog.map((d,i)=>`<button data-q="${i}" class="${i===k?'eleg':''}" aria-label="Quitar: ${NDIR[d]}">${fl(d)}</button>`).join(''):'<span>Aquí irá tu programa</span>';va(ini);ver();
    di(pagina(ro,RO,n===3?'Lleva al robot a por la pila y luego a la estrella.':'Pon las flechas para llevar al robot a la estrella.'));
    const mal=t=>{fallos++;Son.toca('no');di(t);espera(()=>{va(ini);$('pi')&&($('pi').style.opacity=1);corre=false;ver()},1300)};
    $('cb').onclick=e=>{if(corre)return;const m=e.target.closest('[data-m]'),q=e.target.closest('[data-q]');if(m){if(prog.length>=16)return no($('pr'));prog.push(+m.dataset.m);Son.toca('tic');return ver()}if(q){prog.splice(+q.dataset.q,1);Son.toca('tic');return ver()}
      if(!e.target.closest('#go'))return;if(!prog.length)return di('Primero pon alguna flecha.');corre=true;let i=0,pos=ini,carga=n<3;di('Bip, bip… ¡en marcha!');
      const paso=()=>{if(i>=prog.length)return pos===fi&&carga?0:mal(pos===fi?'¡Le falta la pila! Pasa antes a por ella.':'El robot se ha quedado a medias. Revisa el programa.');
        const[u,v]=DIR[prog[i]],X=pos%W+u,Y=(pos/W|0)+v,k=Y*W+X;ver(i);i++;if(X<0||Y<0||X>=W||Y>=H)return mal('¡Uy! El robot se sale del tablero.');if(p.has(k)){no($('ro'));return mal('¡Pum! Ahí hay un muro.')}
        pos=k;va(k);Son.toca('bip');if(n===3&&k===pila&&!carga){carga=true;$('pi').style.opacity=0;di('¡Pila conseguida!')}
        if(pos===fi&&carga){ro++;Son.toca('magia');return sigue(di,'¡El robot ha llegado!',()=>ro<RO?sig():fin(est(fallos)),500)}espera(paso,480)};
      espera(paso,300)}};
  sig()};
// Cables: 0 arriba, 1 derecha, 2 abajo, 3 izquierda
J.circuito=(n,c,fin)=>{const RO=2,W=[3,4,5][n-1],H=[3,4,4][n-1];let ro=0,dem=0;
  const sig=()=>{let cam;const busca=(k,v)=>{if(k%W===W-1&&v.length>=[4,7,9][n-1])return v;for(const d of az([0,1,2,3])){const X=k%W+DIR[d][0],Y=(k/W|0)+DIR[d][1],q=Y*W+X;if(X<0||Y<0||X>=W||Y>=H||v.includes(q))continue;const r=busca(q,[...v,q]);if(r)return r}return null};
    let ent;do{ent=al(0,H-1)*W;cam=busca(ent,[ent])}while(!cam);const sal=cam.at(-1),T_=Array.from({length:W*H},()=>[uno('IL'),al(0,3)]);let min=0;
    const hacia=(a,b)=>DIR.findIndex(([x,y])=>a+x+y*W===b);cam.forEach((k,i)=>{const e=i?(hacia(cam[i-1],k)+2)%4:3,s=i<cam.length-1?hacia(k,cam[i+1]):1,rec=(e+2)%4===s;let g=rec?e%2:[0,1,2,3].find(r=>[r,(r+1)%4].includes(e)&&[r,(r+1)%4].includes(s));const q=rec?al(0,1):al(0,3);T_[k]=[rec?'I':'L',(g-q+8)%4];min+=q});
    const lados=([t,g])=>t==='I'?[g%4,(g+2)%4]:[g%4,(g+1)%4];
    const sigueCable=()=>{const v=new Set();let k=ent,d=3;for(;;){const l=lados(T_[k]);if(!l.includes(d)||v.has(k))return[v,0];v.add(k);const s=l.find(x=>x!==d);if(k===sal&&s===1)return[v,1];const X=k%W+DIR[s][0],Y=(k/W|0)+DIR[s][1];if(X<0||Y<0||X>=W||Y>=H)return[v,0];k=Y*W+X;d=(s+2)%4}};
    if(sigueCable()[1])return sig();let to=0,ok=false;
    const bomb=o=>pon('',C(0,-50,30,o?'#ffe45c':'#eef1f6')+L('M-9-46L-4-56L4-46L9-56',o?'#f58a2c':'#a5a3ad',4)+R(-13,-22,26,20,4,'#a9b0c0',4)+(o?L('M-44-50H-52M44-50H52M-32-80L-38-86M32-80L38-86','#f7a82c',5):''),VB);
    const{$,di}=marco(c,`<div class="circ" style="--c:${W};--f:${H}"><span style="grid-row:${(ent/W|0)+1}">${pon('',pilaD,VB)}</span><div class="red" id="re">${T_.map(([t],i)=>`<button data-i="${i}" aria-label="Cable ${i+1}"><svg viewBox="-50 -50 100 100" aria-hidden="true">${['#43203a','currentColor'].map((k,j)=>`<path d="${t==='I'?'M0-50V50':'M0-50C0-14 14 0 50 0'}" fill="none" stroke="${k}" stroke-width="${j?14:24}"/>`).join('')}</svg></button>`).join('')}</div><span id="bo" style="grid-row:${(sal/W|0)+1}">${bomb(0)}</span></div>`,'');$('cb').remove();c.querySelector('.cjA').classList.add('solo');
    const ver=()=>{const[v,f]=sigueCable();$('re').childNodes.forEach((b,i)=>{b.firstChild.style.transform=`rotate(${T_[i][1]*90}deg)`;b.classList.toggle('luz',v.has(i))});return f};ver();di(pagina(ro,RO,'Gira los cables y lleva la luz de la pila a la bombilla.'));
    $('re').onclick=e=>{const b=e.target.closest('[data-i]');if(!b||ok)return;T_[+b.dataset.i][1]++;to++;Son.toca('tic');if(ver()){ok=true;$('bo').innerHTML=bomb(1);dem+=to<=min*1.5+3?0:to<=min*3+6?1:2;ro++;Son.toca('luz');sigue(di,'¡Se hizo la luz!',()=>ro<RO?sig():fin(dem?dem<3?2:1:3),500)}}};
  sig()};
/* ---------- comedor ---------- */
COSA.agua=['Agua',agua];
const PLATO={verdura:['zanahoria','lechuga','brocoli','tomate'],segundo:['pollo','sardina','huevo','filete','salmon'],fruta:['manzana','platano','pera','fresa','uvas'],bebida:['agua']},NP={verdura:'Verdura',segundo:'Plato principal',fruta:'Fruta',bebida:'Bebida'},CAP=['galletas','mermelada','bacon','zumo'],DEP={huevo:'el huevo',sardina:'el pescado',pollo:'el pollo'};
J.bandeja=(n,c,fin)=>{const RO=3,gente=az([0,1,2,3,4]);let ro=0,fallos=0;
  const sig=()=>{const hs=Object.keys(PLATO),op={},pide={},mal={},puesto={};let ale=null;
    if(n===3)ale=uno(Object.keys(DEP));
    for(const h of hs){const l=az(PLATO[h].filter(x=>!(ale==='sardina'&&x==='salmon')));if(h==='segundo'&&n===3){pide[h]=null;op[h]=[ale,...l.filter(x=>x!==ale).slice(0,1)]}else{pide[h]=n===1?l[0]:null;op[h]=l.slice(0,n===1?2:1)}}
    const est_=az([...Object.values(op).flat(),...az(CAP).slice(0,n===1?1:n+1)]).slice(0,12);
    const nota=n===1?`<div class="pide">${hs.map(h=>`<span>${svg(pide[h])}</span>`).join('')}</div>`:n===2?'Quiero un menú sano: <b>verdura, plato principal, fruta y agua</b>.':`Quiero un menú completo y sano. ¡No puedo comer <b>${DEP[ale]}</b>!`;
    const{$,di}=marco(c,`${cliente(gente[ro],nota)}<div class="band">${hs.map(h=>`<div data-z="${h}" id="b_${h}"><span>${NP[h]}</span></div>`).join('')}</div>`,`<div class="vitri">${est_.map(k=>`<button data-d="${k}" aria-label="${COSA[k][0]}">${svg(k)}${COSA[k][0]}</button>`).join('')}</div>`);
    di(pagina(ro,RO,n===1?'Prepara la bandeja con lo de la tarjeta.':'Prepara una bandeja sana y equilibrada.'));
    // Al tocar un plato va él solo a su hueco; lo que hay que pensar es cuál elegir
    arrastra(c,b=>{const k=b.dataset.d,h=hs.find(h=>PLATO[h].includes(k));if(hs.every(x=>puesto[x]))return;
      if(!h){fallos++;no(b);return di(`${COSA[k][0]}: eso es para de vez en cuando.`)}if(puesto[h])return di(`Ya hay ${NP[h].toLowerCase()} en la bandeja.`);
      if(k===ale){fallos++;no(b);return di(`¡Cuidado! No puede comer ${DEP[ale]}.`)}if(pide[h]&&pide[h]!==k){fallos++;no(b);return di('Eso no está en la tarjeta.')}
      puesto[h]=k;$('b_'+h).innerHTML=`<i class="pop">${svg(k)}</i>`;b.style.visibility='hidden';b.disabled=true;Son.toca('plop');di('¡A la bandeja!');
      if(hs.every(x=>puesto[x])){const g=gente[ro];ro++;Son.toca('compra');espera(()=>{const[v,ms]=anima(g,['rico','rico','huele','yuju']);$('bo').innerHTML=`<b>${v}</b>`;di('¡Menú perfecto!');espera(()=>ro<RO?sig():fin(est(fallos)),ms)},300)}},()=>c.querySelector('[data-z]'))};
  sig()};
J.tickets=quiz(n=>{const l=az(['pollo','sardina','lechuga','manzana','yogur','pan','brocoli','platano','queso','filete']).slice(0,n===1?2:3).map(k=>[k,al(1,n===1?4:5)]),s=l.reduce((a,x)=>a+x[1],0),da=n===3?(s<10?10:20):0,r=da?da-s:s;
  return{k:l.join('|'),t:n===3?`Pagan con ${da} €. ¿Cuánto les devuelves?`:'¿Cuánto cuesta toda la comida?',q:`<div class="tick">${l.map(([k,v])=>`<div>${svg(k)}<span>${COSA[k][0]}</span><b>${eu(v)}</b></div>`).join('')}${da?`<div class="tot"><span>Pagan con</span><b>${eu(da)}</b></div>`:''}</div>`,o:cerca(r,[-3,-2,-1,1,2,3]).map(([v,o])=>[eu(+v),o]),pista:n===3?'Suma la comida y réstala del billete.':'Suma los precios otra vez.'}});
J.despensa=COLE_MOTOR.clasifica(D.despensa);
/* ---------- gimnasio ---------- */
const quien=(x,y,k,i=0)=>ayuda().mu(i,x,y,k);
J.canasta=(n,c,fin)=>{const TI=8,mio=vivo(),zo=[.17,.13,.1][n-1],vel=[.75,1.05,1.35][n-1];let tiro=0,met=0,fase=0,ult=0,cen=.5,vuela=null;
  const{$,di}=marco(c,`<svg class="escena" id="ca" viewBox="0 0 400 470" role="button" tabindex="0" aria-label="Tirar a canasta"><image href="cole-gimnasio.jpg" x="-480" y="-215" height="700" width="1339"/><rect width="400" height="470" fill="#fff8ef" opacity=".35"/>${R(125,20,150,104,8,'#fff')+R(170,58,60,44,3,'none',5,'#e5593a')}<g id="ba"></g>${L('M160 122H240','#9c3a24',11)+L('M160 122H240','#f0703c',6)}<path d="M164 126L176 168H224L236 126M178 126L188 168M200 126V168M222 126L212 168M168 142H232M173 156H227" fill="none" stroke="#fff" stroke-width="3"/>${R(40,420,320,26,13,'#f7d9d0',4)}<rect id="zo" y="423" height="20" rx="6" fill="#4fae62"/><g id="ma">${P('M0 418L-11 402H11Z','#e5396f',3)+L('M0 420V446','#e5396f',5)}</g></svg>`,`<p class="marca"><b id="pt">0</b> canastas · tiro <b id="ti">1</b> de ${TI}</p><button class="darv" id="go">¡Tira!</button>`);
  const zona=()=>{cen=n===1?.5:zo+.04+Math.random()*(1-2*zo-.08);$('zo').setAttribute('x',40+(cen-zo)*320);$('zo').setAttribute('width',zo*640)};zona();di('Toca cuando la flecha esté en lo verde.');
  const tira=()=>{if(vuela||tiro>=TI)return;const p=(1-Math.cos(fase))/2,d=(p-cen)/zo;vuela={t:0,d,ok:Math.abs(d)<=1};Son.toca('coge')};
  $('ca').onpointerdown=e=>{e.preventDefault();tira()};$('ca').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tira()}};$('go').onclick=tira;
  const bola=(x,y,k,g)=>$('ba').innerHTML=G(`translate(${x} ${y+34*k}) rotate(${g} 0 ${-34}) scale(${k})`,COSA.baloncesto[1]);
  const f=t=>{if(mio!==vivo()||!$('ca'))return;const dt=Math.min(.05,(t-(ult||t))/1000);ult=t;if(!vuela){fase+=dt*vel*Math.PI;bola(200,360,1,0)}else{vuela.t+=dt/.95;const u=vuela.t,x1=vuela.ok?200+vuela.d*9:200+Math.sign(vuela.d)*(48+Math.min(60,Math.abs(vuela.d)*16));
      if(u<1)bola(200+(x1-200)*u,360-238*u-Math.sin(u*Math.PI)*120,1-.36*u,u*300);else if(u<1.5)bola(x1+(vuela.ok?0:Math.sign(vuela.d)*(u-1)*90),122+(u-1)*(vuela.ok?150:330),.64,300);
      if(u>=1&&!vuela.v){vuela.v=1;if(vuela.ok){met++;$('pt').textContent=met;Son.nota(Math.min(7,met));di(uno(['¡Canasta!','¡Dentro!','¡Limpia!','¡Qué puntería!']))}else{Son.toca('no');di(vuela.d<0?'¡Uy! Un poquito antes de tiempo o muy a la izquierda.':'¡Uy! Se ha ido a la derecha.')}}
      if(u>=1.5){vuela=null;tiro++;if(tiro>=TI){const e=met>=7?3:met>=5?2:met>=2?1:0;di(`¡${met} canastas de ${TI}!`);espera(()=>fin(e),900);return}$('ti').textContent=tiro+1;zona()}}
    $('ma').setAttribute('transform',`translate(${40+(1-Math.cos(fase))/2*320} 0)`);requestAnimationFrame(f)};requestAnimationFrame(f)};
J.comba=(n,c,fin)=>{const TOT=[14,18,24][n-1],mio=vivo(),PER=[1.5,1.2,1][n-1];let fa=Math.PI,ult=0,hechos=0,ok=0,alt=0,salto=-1,para=1.2,q=az([0,1,4])[0];
  const{$,di}=marco(c,`<svg class="escena" id="co" viewBox="0 0 400 400" role="button" tabindex="0" aria-label="Saltar"><image href="cole-gimnasio.jpg" x="-415" y="-150" height="550" width="1052"/><g id="so"></g><g id="cu"></g><g id="pe">${quien(200,340,.2,q)}</g><g id="cd"></g></svg>`,`<p class="marca"><b id="pt">0</b> saltos · <b id="qu">${TOT}</b> vueltas</p><button class="darv" id="go">¡Salta!</button>`);
  di('Toca para saltar cuando la cuerda llegue a los pies.');const salta=()=>{if(salto<0&&para<=0)salto=0};
  $('co').onpointerdown=e=>{e.preventDefault();salta()};$('go').onpointerdown=e=>{e.preventDefault();salta()};$('go').onclick=e=>{if(!e.detail)salta()};$('co').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();salta()}};
  const DU=.52;
  const f=t=>{if(mio!==vivo()||!$('co'))return;const dt=Math.min(.05,(t-(ult||t))/1000);ult=t;if(salto>=0){salto+=dt/DU;alt=Math.sin(Math.min(1,salto)*Math.PI)*62;if(salto>=1){salto=-1;alt=0}}
    if(para>0)para-=dt;else{const per=PER*(1-.18*hechos/TOT),an=fa;fa+=dt*2*Math.PI/per;if(an<2*Math.PI&&fa>=2*Math.PI){fa-=2*Math.PI;hechos++;$('qu').textContent=TOT-hechos;if(alt>12){ok++;$('pt').textContent=ok;Son.nota(ok%8);if(ok%5===0)di(`¡${ok} saltos! ¡Sigue así!`)}else{Son.toca('no');ayuda().dice('near_fall','libre');di('¡Uy! La cuerda se ha enganchado.');fa=.02;para=.75;if(hechos<TOT)espera(()=>{fa=Math.PI*.6},600)}
        if(hechos>=TOT){const r=ok/TOT;espera(()=>fin(r>=.85?3:r>=.6?2:r>=.3?1:0),900);para=9e9}}}
    // La cuerda gira: abajo pasa por los pies y arriba, por encima de la cabeza
    const y=235+Math.cos(fa)*245,cuerda=L(`M112 235Q200 ${y*2-235} 288 235`,'#8a3a5a',9)+L(`M112 235Q200 ${y*2-235} 288 235`,'#f58ab0',5)+C(112,235,8,'#ffd84d',3)+C(288,235,8,'#ffd84d',3),del=Math.sin(fa)<0;
    $('cu').innerHTML=del?'':cuerda;$('cd').innerHTML=del?cuerda:'';$('pe').setAttribute('transform',`translate(0 ${-alt})`);$('so').innerHTML=`<ellipse cx="200" cy="342" rx="${46-alt*.3}" ry="9" fill="#43203a" opacity=".22"/>`;requestAnimationFrame(f)};requestAnimationFrame(f)};
const ARO=[['rojo','#e8505b'],['azul','#3f8fe0'],['amarillo','#ffd83d'],['verde','#4fae62'],['morado','#8a5cc2'],['naranja','#f58a2c'],['rosa','#f799b4'],['blanco','#fff']];
J.aros=(n,c,fin)=>{const RO=4,q=uno([0,1,4]);let ro=0,fallos=0;
  const sig=()=>{const N=[4,6,8][n-1],hs=az(ARO.slice(0,N)),larg=[3,3,4][n-1]+(ro>>(n===1?1:0)),s=[];while(s.length<larg){const x=al(0,N-1);if(x!==s.at(-1))s.push(x)}let i=0,oculto=false,vez=0,fin_=false;
    const{$,di}=marco(c,`<div class="orden aroO" id="or"></div>`,`<div class="aros" style="--c:${N===6?3:N===8?4:2}">${hs.map(([a,k],j)=>`<button data-h="${j}" style="--k:${k}" aria-label="Aro ${a}"></button>`).join('')}</div>`);
    const ver=()=>$('or').innerHTML=oculto?'<button class="repi" id="rep">Mirar otra vez</button>':s.map((x,j)=>`<i class="${j<i?'ya':''}" style="--k:${hs[x][1]}">${j+1}</i>`).join('');
    const ensena=ms=>{const v=++vez;oculto=false;ver();if(n>1)espera(()=>{if(v===vez&&!fin_){oculto=true;ver()}},ms)};ensena(2200+larg*650);di(pagina(ro,RO,n===1?'Salta a los aros en el orden de la tarjeta.':'¡Apréndete el camino antes de que se esconda!'));
    $('or').onclick=e=>{if(e.target.closest('#rep')){fallos++;Son.toca('tic');ensena(2500)}};
    c.querySelector('.aros').onclick=e=>{const b=e.target.closest('[data-h]');if(!b||fin_)return;if(+b.dataset.h!==s[i]){fallos++;no(b);return di(`Al ${hs[+b.dataset.h][0]} no toca ahora.`)}
      c.querySelectorAll('.aros svg').forEach(x=>x.remove());b.innerHTML=`<svg class="pop" viewBox="-100 -215 200 225" aria-hidden="true">${quien(0,0,.2,q)}</svg>`;Son.nota(i%8);i++;if(!oculto)ver();
      if(i===s.length){fin_=true;ro++;sigue(di,'¡Circuito superado!',()=>ro<RO?sig():fin(est(fallos)),400)}}};
  sig()};
J.balones=(n,c,fin)=>{const W=400,DUR=35,mio=vivo(),vel=[150,200,255][n-1],cada=[.9,.7,.56][n-1],q=uno([0,1,4]);let x=200,t0=0,ult=0,prox=.4,pts=0,buenas=0,perd=0,cosas=[],pin=0;
  const{$,di}=marco(c,`<svg class="escena" id="co" viewBox="0 0 400 520" tabindex="0" aria-label="Mueve la cesta con el dedo o las flechas"><image href="cole-gimnasio.jpg" x="-560" y="-225" height="760" width="1454"/><g id="cae"></g><g id="pc">${quien(0,506,.17,q)}<g transform="translate(-44 318)">${P('M0 0H88L74 48H14Z','#e6b588')+L('M5 16H83M10 32H78','#c98f62',4)}</g></g></svg>`,`<p class="marca"><b id="pt">0</b> balones · <b id="se">${DUR}</b> s</p>`);di('Mueve la cesta y atrapa los balones. ¡Los cactus no!');
  const s=$('co'),g=$('cae'),lim=v=>Math.max(50,Math.min(350,v)),mueve=e=>{const m=s.getScreenCTM();if(m)x=lim((e.clientX-m.e)/m.a)};s.onpointerdown=e=>{s.setPointerCapture(e.pointerId);mueve(e)};s.onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')mueve(e)};s.onkeydown=e=>{if(e.key==='ArrowLeft')x=lim(x-34);if(e.key==='ArrowRight')x=lim(x+34)};
  const f=t=>{if(mio!==vivo()||!s.isConnected)return;if(!t0)t0=ult=t;const dt=Math.min(.05,(t-ult)/1000),T_=(t-t0)/1000;ult=t;$('se').textContent=Math.max(0,Math.ceil(DUR-T_));
    if(T_>prox&&T_<DUR-2){prox=T_+cada*(.75+Math.random()*.5);const mal=Math.random()<.12+.06*n,k=mal?'cactus':uno(['futbol','baloncesto','playa','pelota']),e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=G('scale(.7) translate(0 34)',COSA[k][1]);g.append(e);cosas.push({e,mal,x:al(45,355),y:-30,v:vel*(.85+Math.random()*.35)});if(!mal)buenas++}
    if(pin>0)pin-=dt;$('pc').setAttribute('transform',`translate(${x} 0)${pin>0?` rotate(${Math.sin(t/40)*4} 0 500)`:''}`);
    cosas=cosas.filter(o=>{o.y+=o.v*dt;o.e.setAttribute('transform',`translate(${o.x} ${o.y}) rotate(${o.mal?0:o.y*.6})`);const d=o.y>304&&o.y<350&&Math.abs(o.x-x)<56;if(!d&&o.y<520)return true;o.e.remove();if(d){if(o.mal){pts=Math.max(0,pts-2);pin=.6;Son.toca('no');di('¡Ay, pincha!')}else{pts++;Son.nota(pts%8)}$('pt').textContent=pts}else if(!o.mal)perd++;return false});
    if(T_<DUR||cosas.length)return requestAnimationFrame(f);const r=(buenas-perd)/Math.max(1,buenas);fin(r>=.8?3:r>=.55?2:r>=.25?1:0)};requestAnimationFrame(f)};
/* ---------- patio ---------- */
// Escondites en cole-patio.jpg: x, y y tamaño
const RINC=[[60,330,.6],[250,330,.55],[180,395,.6],[330,470,.6],[110,520,.62],[395,560,.62],[255,575,.6],[60,585,.6],[520,400,.55],[470,238,.5],[560,340,.5],[640,455,.55],[690,372,.5],[770,365,.5],[855,350,.5],[985,372,.6],[930,400,.55],[1060,250,.55],[1050,140,.55],[1190,370,.55],[1090,520,.6],[930,600,.62],[1010,560,.6],[1200,580,.6],[765,505,.6],[840,480,.55],[640,590,.62],[60,180,.6],[290,215,.5],[420,175,.5],[1000,170,.5],[900,175,.5]];
const PERD='oso conejo dino pelota coche pato cohete unicornio futbol baloncesto playa guitarra trompeta tambor manzana platano rana caracol mariposa mariquita gato tortuga buho pajaro raton cascos camara movil galletas zumo sobre lata'.split(' ');
J.busca=(n,c,fin)=>{const RO=2;let ro=0,fallos=0;c.classList.add('ancho','compra');
  const sig=()=>{const k=[3,4,6][n-1],dist=[4,9,16][n-1],l=az(PERD).slice(0,k+dist),pide=l.slice(0,k),sit=az(RINC).slice(0,l.length),z=[1.15,.95,.8][n-1],ya=new Set();
    c.innerHTML=`<p class="mt" id="mt" role="status"></p><div class="lista" id="li"></div><div class="pasi"><div class="pasv"><svg viewBox="0 0 1232 644" role="group" aria-label="Patio"><image href="cole-patio.jpg" width="1232" height="644"/><text x="616" y="128" text-anchor="middle" font-size="46" font-weight="600" fill="#43203a">Patio</text>${l.map((x,i)=>[x,...sit[i]]).sort((a,b)=>a[2]-b[2]).map(([x,X,Y,s])=>`<g data-k="${x}" role="button" tabindex="0" aria-label="${COSA[x][0]}"><g transform="translate(${X} ${Y}) scale(${(s*z).toFixed(2)}) rotate(${n===3?al(-25,25):0} 0 -34)"><rect x="-55" y="-90" width="110" height="100" fill="#0000"/>${COSA[x][1]}</g></g>`).join('')}</svg></div></div>`;
    const $=i=>c.querySelector('#'+i),di=t=>$('mt').textContent=t,v=c.querySelector('.pasv');v.scrollLeft=(v.scrollWidth-v.clientWidth)/2;
    // En difícil solo se lee el nombre
    const lista=()=>$('li').innerHTML=pide.map(x=>`<span class="${ya.has(x)?'ya':''}">${n===3?'':svg(x)}<b>${COSA[x][0]}</b></span>`).join('');lista();di(v.scrollWidth>v.clientWidth+40&&!ro?'Desliza el patio y busca lo de la lista.':`Búsqueda ${ro+1} de ${RO}. ¿Dónde están?`);
    const mira=g=>{const x=g.dataset.k;if(ya.has(x)||ya.size===k)return;if(!pide.includes(x)){fallos++;no(g);return di(`${COSA[x][0]}: no está en la lista.`)}
      ya.add(x);g.style.transition='opacity .4s';g.style.opacity=0;g.style.pointerEvents='none';Son.toca('plop');lista();di(`¡Encontrado! ${COSA[x][0]}.`);if(ya.size===k){ro++;Son.toca('magia');sigue(di,'¡Todo encontrado!',()=>ro<RO?sig():fin(est(fallos)),300)}};
    v.onclick=e=>{const g=e.target.closest('[data-k]');if(g)mira(g)};v.onkeydown=e=>{const g=e.target.closest('[data-k]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();mira(g)}}};
  sig()};
J.falta=(n,c,fin)=>{const RO=4,k=[4,6,8][n-1];let ro=0,fallos=0;
  const sig=()=>{const l=az(PERD),h=l.slice(0,k),r=uno(h),o=az([r,...l.slice(k,k+(n===1?2:3))]);let fuera=false,hecho=false;
    const{$,di}=marco(c,`<div class="manta" id="ma">${h.map(x=>`<span>${svg(x)}</span>`).join('')}</div>`,`<div class="opc" id="op"></div>`);di(pagina(ro,RO,'Mira bien todo lo que hay en la manta…'));
    espera(()=>{$('ma').classList.add('tapa');Son.toca('mueve');di('¡Abracadabra!');espera(()=>{$('ma').innerHTML=(n===1?h:az(h)).filter(x=>x!==r).map(x=>`<span>${svg(x)}</span>`).join('');$('ma').classList.remove('tapa');fuera=true;di(pagina(ro,RO,'¿Qué ha desaparecido?'));$('op').innerHTML=o.map(x=>`<button data-x="${x}" aria-label="${COSA[x][0]}">${svg(x)}</button>`).join('')},1100)},[4500,6000,7000][n-1]);
    $('cb').onclick=e=>{const b=e.target.closest('[data-x]');if(!b||!fuera||hecho)return;if(b.dataset.x!==r){fallos++;no(b);b.disabled=true;return di('Eso no estaba. ¡Piensa un poquito!')}hecho=true;b.classList.add('bien');Son.toca('magia');ro++;sigue(di,'¡Qué memoria!',()=>ro<RO?sig():fin(est(fallos)))}};
  sig()};
J.recreo=COLE_MOTOR.clasifica(D.recreo,{tiempo:[50,45,40]});
return J;
})();
