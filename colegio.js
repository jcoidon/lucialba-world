// El colegio: cuatro zonas (aula, comedor, gimnasio y patio) con las imágenes de Jose. El aula es una sola:
// al elegir asignatura cambian el cartel y la pizarra. Un juego nuevo es una línea en LISTA.
const COLEGIO=(()=>{
const{pon,hoy,ayuda}=Mini.ut,{VB,COSA,en}=COLE_MOTOR,{letra,reloj,robot}=COLE_DIB,i=k=>COSA[k][1],txt=(t,c,fs=44)=>`<text y="-24" text-anchor="middle" font-size="${fs}" font-weight="600" fill="${c}">${t}</text>`,doble=(a,b)=>G('translate(-25 -14) scale(.62)',a)+G('translate(26 4) scale(.62)',b);
const ZONAS=[['aula','Aula'],['comedor','Comedor'],['gimnasio','Gimnasio'],['patio','Patio']];
const ASIG=[
['mates','Matemáticas','#cfe6f3',txt('2+3','#3f7fe0')],['lengua','Lengua','#fbd3de',txt('Aa','#e5396f',56)],['ingles','Inglés','#d9d3f7',txt('ABC','#7a5cc8')],['naturales','Ciencias naturales','#cdeec0',i('rana')],['sociales','Ciencias sociales','#fbe9a9',C(0,-42,34,'#7cc6f0')+F('M-24-62C-10-74 6-66 0-54C-8-46-14-50-18-38C-30-40-32-52-24-62ZM10-44C26-50 34-40 28-28C22-14 12-12 8-22C4-32 2-40 10-44Z','#6dbb6a')],
['musica','Música','#f8d6b8',i('guitarra')],['pintura','Pintura','#ffd9e6',P('M-44-34C-44-70 40-76 44-40C46-20 24-26 18-16C14-6 20 0 4 0C-24 2-44-10-44-34Z','#e6b588')+C(-22,-46,8,'#e8505b',3)+C(0,-56,8,'#ffd83d',3)+C(23,-46,8,'#3f8fe0',3)+C(-20,-22,8,'#4fae62',3)],['arte','Arte','#d6f0ea',R(-40,-76,80,64,4,'#f2c14e')+R(-30,-66,60,44,2,'#bfe6f7',3)+F('M-28-24L-8-48L4-34L14-44L28-24Z','#6dbb6a')+C(16,-56,6,'#ffe27a',0)],['robotica','Robótica','#dfe3ee',robot],['gim','Gimnasia y deportes','#ffe0c2',i('baloncesto')],
];
// id, zona, asignatura, nombre, explicación, icono y sitio del rótulo en la imagen (menos en el aula, que van en la pizarra)
const LISTA=[
['cuentas','aula','mates','Cuentas','Suma y resta con frutas. En difícil, ¡tablas y problemas!',txt('2+3','#3f7fe0')],
['series','aula','mates','El número que falta','Lleva al hueco el número que falta en la serie.',txt('5 ? 7','#e5396f',38)],
['reloj','aula','mates','¿Qué hora es?','Mira las agujas y di la hora.',reloj(3,0)],
['silabas','aula','lengua','Sílabas locas','Ordena las sílabas y forma la palabra. En difícil, ordena la frase.',txt('ga·to','#e5396f',36)],
['letras','aula','lengua','La letra que falta','¿Con b o con v? ¿Con g o con j? Completa la palabra.',txt('_ato','#8a5cc2')],
['palabras','aula','lengua','Palabras en su sitio','El o la, nombres, verbos y adjetivos: cada palabra en su grupo.',txt('el / la','#2a9a98',36)],
['fingles','aula','ingles','Une con flechas','Lleva una flecha de la palabra en español a la palabra en inglés.',txt('→','#e5396f',80)],
['dice','aula','ingles','¿Cómo se dice?','Mira el dibujo y elige la palabra en inglés.',i('gato')],
['frases','aula','ingles','Completa la frase','Lleva al hueco la palabra que falta en la frase en inglés.',txt('I ? you','#7a5cc8',32)],
['vertebrados','aula','naturales','Los animales','Vertebrados, invertebrados, mamíferos, aves, reptiles… ¡cada uno en su grupo!',i('tortuga')],
['habitats','aula','naturales','Cada uno a su casa','Lleva a los animales y las plantas al sitio donde viven.',i('ballena')],
['recicla','aula','naturales','A reciclar','Pon cada cosa en su contenedor.',i('botellaP')],
['naturales','aula','naturales','Preguntas y planetas','El cuerpo, las plantas, los planetas… Elige la respuesta correcta.',txt('?','#4fae62',80)],
['fsociales','aula','sociales','Une con flechas','Oficios, sitios de la ciudad y capitales del mundo.',txt('→','#3f8fe0',80)],
['sociales','aula','sociales','Preguntas y mapas','La ciudad, los mapas y la historia. Elige la respuesta correcta.',txt('?','#f08a2c',80)],
['cancion','aula','musica','Toca la canción','Escucha y toca las notas en orden. En difícil, ¡con pentagrama de verdad!',i('xilofono')],
['instrumentos','aula','musica','Los instrumentos','¿Cuerda, viento o percusión?',i('tambor')],
['mezcla','aula','pintura','Mezcla colores','Junta dos pinturas para conseguir el color que se pide.',C(-18,-44,28,'#ffd83d')+C(18,-44,28,'#3f8fe0')+F('M0-65.500C9-60 9-28 0-22.500C-9-28-9-60 0-65.500Z','#4fae62')],
['colorea','aula','pintura','Colorea el dibujo','Pinta a tu gusto. En medio, por números; en difícil, haciendo cuentas.',i('mariposa')],
['espejo','aula','arte','El espejo','Pinta la otra mitad del dibujo para que quede igual.',P(corazon(0,-42,2.4),'#e5396f')+L('M0-84V0','#43203a',4)],
['sombras','aula','arte','Las sombras','Mira la silueta y adivina de quién es.',`<g style="filter:brightness(0)">${i('gato')}</g>`],
['programa','aula','robotica','Programa al robot','Pon las flechas en orden y manda al robot hasta la estrella.',robot],
['circuito','aula','robotica','La bombilla','Gira los cables para que llegue la luz.',C(0,-50,30,'#ffe45c')+R(-13,-22,26,20,4,'#a9b0c0',4)],
['bandeja','comedor','','La bandeja','Prepara un menú sano para cada uno. En difícil, ¡cuidado con las alergias!',i('manzana'),[500,392],[280,330,460,95]],
['tickets','comedor','','La cuenta','Suma lo que cuesta la comida. En difícil, di también la vuelta.',txt('€','#4fae62',72),[1040,372],[960,380,220,140]],
['despensa','comedor','','La despensa','Coloca cada alimento con los suyos.',i('zanahoria'),[640,300],[500,235,320,90]],
['canasta','gimnasio','','Tiro a canasta','Tira cuando la flecha esté en la zona verde.',i('baloncesto'),[182,240],[90,245,150,140]],
['comba','gimnasio','','La comba','Salta justo cuando la cuerda pase por los pies. ¡Cada vez va más deprisa!',L('M-40-60C-50 20 50 20 40-60',tinta('#f58ab0'),10)+L('M-40-60C-50 20 50 20 40-60','#f58ab0',5)+R(-46,-84,12,30,5,'#ffd84d')+R(34,-84,12,30,5,'#ffd84d'),[616,548],[480,500,270,110]],
['aros','gimnasio','','Circuito de aros','Salta a los aros en el orden de los colores.',E(-22,-24,28,14,'none',7).replace(/stroke="[^"]*"/,'stroke="#e8505b"')+E(22,-24,28,14,'none',7).replace(/stroke="[^"]*"/,'stroke="#3f8fe0"')+E(0,-46,28,14,'none',7).replace(/stroke="[^"]*"/,'stroke="#4fae62"'),[985,512],[915,335,150,170]],
['balones','gimnasio','','Atrapa balones','Mueve la cesta y coge todos los balones. ¡Los cactus, no!',i('futbol'),[840,336],[760,345,150,130]],
['busca','patio','','Busca en el patio','Encuentra las cosas perdidas. En difícil, solo leyendo su nombre.',C(-8,-50,26,'#dff3fb',7)+L('M12-30L34-6',tinta('#a56a43'),14)+L('M12-30L34-6','#a56a43',7),[540,232],[375,225,260,245]],
['falta','patio','','¿Qué falta?','Mira la manta: algo va a desaparecer. ¿Qué era?',txt('?','#8a5cc2',80),[770,440],[640,440,280,100]],
['recreo','patio','','¡Suena el timbre!','Recoge los juguetes en su caja antes de que acabe el recreo.',L('M0-80V-70',MAD,6)+P('M-30-16C-20-28-24-70 0-70C24-70 20-28 30-16Z','#ffd84d')+C(0,-10,8,'#f58a2c',4),[1110,520],[1060,300,170,230]],
];
const nomA=id=>ASIG.find(a=>a[0]===id)?.[1];
const juegos=LISTA.map(([id,z,a,n,t,ico,r,q])=>({id:'cole_'+id,zona:z,asig:a,n,t,ico,vb:VB,r,q,ev:'cole',c:'#fff',f:(nv,c,fin)=>{en(z,a?nomA(a):ZONAS.find(x=>x[0]===z)[1]);COLE_JUEGOS[id](nv,c,fin)}}));
let zona='aula',asig='mates';
// Estrellas ganadas de las que se pueden ganar: nueve por juego (tres niveles)
const nota=l=>{const e=hoy().est;return[l.reduce((s,g)=>s+[1,2,3].reduce((t,n)=>t+(e[g.id+n]||0),0),0),l.length*9]},EST=`<svg viewBox="-16 -16 32 32" aria-hidden="true">${T(0,0,1.35,'#f7c531',1)}</svg>`,marca=l=>{const[a,b]=nota(l);return`<small>${EST}${a}/${b}</small>`};
const aqui=()=>juegos.filter(g=>g.zona===zona&&(zona!=='aula'||g.asig===asig));
function hub(){const l=aqui(),tit=zona==='aula'?nomA(asig):ZONAS.find(z=>z[0]===zona)[1];
  const rot=g=>{const[a,b]=g.r,W=g.n.length*10.5+28,[x,y,w,h]=g.q;return`<g data-g="${g.id}" class="rothub"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0000"/>${R(a-W/2,b-18,W,36,18,'#e5396f',3,'#fff')}<text x="${a}" y="${b+7}" text-anchor="middle" font-size="19" font-weight="600" fill="#fff">${g.n}</text></g>`};
  // En la pizarra, los juegos de la asignatura escritos con tiza
  const tiza=l.map((g,k)=>{const h=136/l.length,y=233+h*k;return`<g data-g="${g.id}" class="rothub"><rect x="458" y="${y}" width="316" height="${h}" fill="#0000"/><text x="616" y="${y+h/2+7}" text-anchor="middle" font-size="${l.length>3?21:24}" font-weight="600" fill="#fff" opacity=".94">${g.n}</text></g>`}).join('');
  return`<div class="zonas">${ZONAS.map(([id,n])=>`<button data-zona="${id}" class="${id===zona?'ya':''}" aria-pressed="${id===zona}">${n}</button>`).join('')}</div>
<div class="hubS"><div class="pasv"><svg viewBox="0 0 1232 644" role="group" aria-label="${tit}"><image href="cole-${zona}.jpg" width="1232" height="644"/><text x="616" y="126" text-anchor="middle" font-size="${tit.length>13?32:46}" font-weight="600" fill="#43203a">${tit}</text>${zona==='aula'?tiza:l.map(rot).join('')}<g pointer-events="none">${zona==='aula'?ayuda().mu(0,350,632,.22)+ayuda().mu(1,880,634,.22):zona==='comedor'?ayuda().mu(4,600,634,.2):zona==='gimnasio'?ayuda().mu(1,330,634,.2):ayuda().mu(0,470,630,.19)+ayuda().mu(4,920,632,.19)}</g></svg></div></div>
${zona==='aula'?`<div class="asigs">${ASIG.map(([id,n,c,ico])=>`<button ${id==='gim'?'data-zona="gimnasio"':`data-asig="${id}"`} class="${id===asig?'ya':''}" style="background:${c}">${pon('',ico,VB)}<b>${id==='mates'?'Mates':n}</b></button>`).join('')}</div>`:''}
<div class="hubB hubC" style="--n:${l.length}">${l.map(g=>`<button data-g="${g.id}">${pon('',g.ico,g.vb)}<b>${g.n}</b>${marca([g])}</button>`).join('')}</div>`}
function alAbrir(c){const pinta=()=>{SUPERMERCADO.ut&&c.classList.add('ancho','colehub');const v=c.querySelector('.pasv');v.scrollLeft=(v.scrollWidth-v.clientWidth)/2};pinta();
  c.addEventListener('click',e=>{const z=e.target.closest('[data-zona]'),a=e.target.closest('[data-asig]');if(!z&&!a||!c.querySelector('.zonas'))return;Son.toca(z?'puerta':'tic');if(z)zona=z.dataset.zona;else asig=a.dataset.asig;c.innerHTML=hub();pinta()})}
return{n:'Colegio',juegos,hub,alAbrir,ASIG,ZONAS};
})();
RETOS.splice(12,0,{id:'colegio',t:'En la ciudad: juega a algo en el colegio',m:15,ev:'cole',ok:()=>1},{id:'colecinco',t:'Prueba cinco juegos distintos del colegio',m:25,ev:'cole',dist:5,n:5});
