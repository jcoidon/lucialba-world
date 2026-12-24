// Las voces de las niñas. Cada archivo lleva todas las frases seguidas; aquí está dónde empieza y cuánto dura cada una.
const VOZ_DE={p0:'voz-a.mp3',p4:'voz-b.mp3'},CORTE={
p0:{hola:[0.12,2.01],casa:[2.38,2.39],hoy:[5.02,1.63],risa:[6.9,1.87],amiga:[9.02,1.83],corre:[11.1,1.38],yuju:[12.73,1.69],otra:[14.67,2.32],alto:[17.24,2.05],agua:[19.54,3.14],fresca:[22.93,2.42],logro:[25.6,1.9],casi:[27.75,1.72],llave:[29.72,3.29],guapa:[33.26,2.14],nova:[35.65,2.19],rico:[38.09,2.04],hambre:[40.38,1.28],sueno:[41.91,1.82],noches:[43.98,2.03],dias:[46.26,1.93],perrito:[48.44,1.68],bueno:[50.37,2.18],mama:[52.8,3.08],papa:[56.13,1.84],cancion:[58.22,21.93]},
p4:{hola:[0.12,2.0],casa:[2.37,2.32],hoy:[4.94,1.59],risa:[6.78,1.79],amiga:[8.82,2.59],corre:[11.66,2.13],yuju:[14.04,1.59],otra:[15.88,2.5],alto:[18.63,2.08],agua:[20.96,2.04],fresca:[23.25,2.15],logro:[25.65,2.07],casi:[27.97,1.61],llave:[29.83,2.63],guapa:[32.71,1.98],nova:[34.94,2.21],rico:[37.4,1.95],hambre:[39.6,1.7],sueno:[41.55,3.12],noches:[44.92,2.29],dias:[47.46,1.93],perrito:[49.64,2.23],bueno:[52.12,2.07],mama:[54.44,1.83],papa:[56.52,1.63],cancion:[58.4,20.26]}};
const DICE={hola:'¡Hola! ¿Jugamos?',casa:'¡Me encanta mi casa!',hoy:'¿Qué hacemos hoy?',risa:'¡Qué risa!',amiga:'¡Eres mi mejor amiga!',corre:'¡Ven, corre!',yuju:'¡Iujuuu!',otra:'¡Otra vez, otra vez!',alto:'¡Más alto!',agua:'¡Al agua, patos!',fresca:'¡Qué fresquita!',logro:'¡Lo conseguí!',casi:'¡Casi, casi!',llave:'¡He encontrado la llave!',guapa:'¡Qué guapa estoy!',nova:'¡Eso no me va!',rico:'¡Mmm, qué rico!',hambre:'¡Tengo hambre!',sueno:'¡Qué sueño tengo!',noches:'¡Buenas noches!',dias:'¡Buenos días!',perrito:'¡Ven aquí, perrito!',bueno:'¡Perrito bueno!',mama:'¡Mamá, mira!',papa:'¡Papá, ven!'};
// La hermana: rizos y diadema turquesa, como en el dibujo que eligieron
PERSONAS.push('p4');PIJ.p4='#a9ddd6';DEF.p4={x:1290,y:915};
FRASES.p4=['¡Hola! ¿Jugamos?','¡Me encanta mi casa!','¡Ven, corre!','¡Qué risa!'];
for(const h in HABS){const p=HABS[h].pos;p.p4=[p.p0[0]+80,Math.min(975,p.p0[1]+62)]}
HABS.dorm.pos.p4=[1290,915];
const NENES=['p0','p1','p4'],dosNenes=f=>(s,H)=>NENES.filter(k=>f(H.q[k])).length>=2;
{const R=(id,o)=>Object.assign(RETOS.find(r=>r.id===id)||{},o);
R('pijamas',{t:'Fiesta de pijamas: haz de noche y acuesta a dos niños',ok:(s,H)=>H.noche&&dosNenes(o=>DORMIR[o.en])(s,H)});
R('tipi',{t:'Mete a dos niños en la tienda del cuarto de juegos',ok:dosNenes(o=>o.en==='tipi')});
R('casaarbol',{t:'Sube a dos niños a la casa del árbol',ok:dosNenes(o=>o.en==='casaArbol'&&o.s<2)});
R('tobogan',{t:'Tira a dos niños por el tobogán',si:d=>NENES.includes(d)});
R('merienda',{t:'Dale algo de comer a dos niños',si:d=>NENES.includes(d)});
R('saluda',{t:'Saluda a los tres niños',si:d=>NENES.includes(d)});
R('familia',{t:'Sienta a cuatro de la familia en el salón',ok:(s,H)=>PERSONAS.filter(k=>H.q[k].h==='salon'&&H.q[k].s>=0&&H.q[k].en).length>=4});
RETOS.splice(2,0,{id:'coro',t:'Haz cantar a las dos hermanas',m:15,ev:'canta',dist:2,n:2,si:d=>d==='p0'||d==='p4'})}
