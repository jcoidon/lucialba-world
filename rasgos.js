// Facciones y cuerpos: con esto cada personaje puede tener su propia cara.
// `rasgo` es el personaje que se está dibujando (lo pone capas() en armario.js).
const FORMAS={
normal:['De corazón',[[330,130,288,230,288,360],[284,506,344,602,448,602]]],
redonda:['Redonda',[[330,130,286,230,284,360],[270,548,356,610,448,610]]],
ovalada:['Ovalada',[[330,130,288,230,288,360],[290,540,364,626,448,626]]],
fina:['Fina',[[330,130,290,230,292,360],[300,512,388,618,448,618]]],
cuadrada:['Cuadrada',[[330,130,288,230,286,360],[284,590,336,606,448,606]]],
mofletes:['Mofletes',[[330,130,290,230,290,350],[232,520,320,612,448,612]]],
};
for(const k in FORMAS)FORMAS[k].d=sim([448,130],FORMAS[k][1]);
/* ---------- ojos ---------- */
const gira=(x,g,sx,sy,d)=>G(`translate(${x} 406) rotate(${g}) scale(${sx} ${sy}) translate(${-x} -406)`,d);
const OJOS={
normal:['Brillantes',(x,c,p)=>ojoBase(x,c,p)],
grandes:['Enormes',(x,c,p)=>gira(x,0,1.17,1.15,ojoBase(x,c,p))],
pequenos:['Pequeños',(x,c,p)=>gira(x,0,.78,.76,ojoBase(x,c,p))],
rasgados:['Rasgados',(x,c,p,i)=>gira(x,-7*-i,1.08,.68,ojoBase(x,c,p))],
gatunos:['De gato',(x,c,p,i)=>gira(x,13*i,1.02,.86,ojoBase(x,c,p))+P(`M${x-44*i} 384L${x-78*i} 352L${x-34*i} 366Z`,'#2e1016',2)],
dulces:['Dulces',(x,c,p,i)=>gira(x,-10*i,1.02,.94,ojoBase(x,c,p))],
dormilones:['Dormilones',(x,c,p,i)=>ojoBase(x,c,0)+F(`M${x-56} 410C${x-52} 340 ${x+52} 340 ${x+56} 410C${x+30} 396 ${x-30} 396 ${x-56} 410Z`,rasgo.piel||'#fcdcc3')+L(`M${x-52} 408C${x-28} 394 ${x+28} 394 ${x+52} 408`,'#2e1016',11)+(p?L(`M${x-50*i} 406L${x-66*i} 400M${x-44*i} 400L${x-56*i} 388`,'#2e1016',6):'')],
puntitos:['De botón',(x,c,p,i)=>E(x,408,21,29,mix(c,'#260a12',.62),0)+E(x,414,14,17,c,0)+E(x,406,10,15,'#260a12',0)+C(x-7,394,8,'#fff',0)+C(x+8,420,4,'#fff',0)+(p?L(`M${x-17*i} 388L${x-32*i} 378M${x-21*i} 398L${x-36*i} 394`,'#2e1016',6):'')],
risuenos:['Risueños',(x,c,p,i)=>L(`M${x-42} 420C${x-26} 376 ${x+26} 376 ${x+42} 420`,'#2e1016',14)+(p?L(`M${x-42*i} 418L${x-58*i} 410M${x-36*i} 404L${x-50*i} 392`,'#2e1016',6):'')],
};
/* ---------- cejas, nariz y marcas ---------- */
const cejaL=(d,w)=>c=>L(d,c,w);
const CEJAS={
normal:['Normales',c=>F('M302 326C326 292 366 288 402 300C404 306 402 312 398 314C366 304 332 306 302 326Z',c)],
finas:['Finas',cejaL('M304 322C328 296 366 292 400 304',7)],
gruesas:['Gruesas',cejaL('M310 318C332 298 366 294 396 304',21)],
altas:['Arqueadas',cejaL('M302 330C318 284 350 272 400 308',11)],
rectas:['Rectas',cejaL('M306 308L398 306',14)],
traviesas:['Traviesas',cejaL('M304 292C334 294 368 302 400 318',14)],
tristonas:['Tiernas',cejaL('M306 326C332 312 366 298 398 292',11)],
};
const NARIZ={
normal:['Chiquitita',p=>L('M438 468C434 478 440 484 446 482',osc(p,.5),4)],
boton:['De botón',p=>E(448,474,15,11,mix(p,'#f08a7a',.3),4)+E(443,470,4,3,'#fff',0)],
chata:['Chata',p=>L('M428 472C426 484 440 486 448 481C456 486 470 484 468 472',osc(p,.5),4.5)],
larga:['Larga',p=>L('M456 430C458 452 466 470 460 478C454 486 440 484 436 478',osc(p,.5),4.5)],
grande:['Grandota',p=>P('M424 474C418 492 436 496 448 488C460 496 478 492 472 474C466 456 430 456 424 474Z',mix(p,'#f08a7a',.18),4.5)],
puntita:['Respingona',p=>L('M438 454C432 466 428 474 436 480C446 486 460 482 460 474',osc(p,.5),4.5)],
};
const pecasD=p=>dos([[340,474],[360,484],[348,498],[374,472],[326,488]].map(([x,y])=>C(x,y,4.5,osc(p,.38),0)).join(''))+C(436,456,3.5,osc(p,.38),0)+C(460,458,3.5,osc(p,.38),0);
const arrugasD=p=>dos(L('M300 440C290 446 284 454 280 462M302 452C294 460 290 466 288 474',osc(p,.38),4,.8)+L('M396 494C384 506 380 520 382 534',osc(p,.38),4.5,.75)+L('M326 462C340 470 366 470 382 462',osc(p,.38),4,.6))+L('M392 258C420 250 476 250 504 258M404 278C430 272 466 272 492 278',osc(p,.38),4,.45);
const MARCA={
nada:['Nada',()=>''],pecas:['Pecas',pecasD],
lunar:['Lunar',p=>C(376,526,6,'#4a2a22',0)],lunarOjo:['Lunar de ojo',p=>C(594,456,5.5,'#4a2a22',0)],
hoyuelos:['Hoyuelos',p=>dos(L('M384 512C378 518 378 526 383 531',osc(p,.45),5))],
tirita:['Tirita',p=>G('translate(540 494) rotate(-18)',R(-32,-13,64,26,12,'#f2b98a',4)+R(-12,-11,24,22,3,'#ffe0c2',0)+[[-5,-4],[5,-4],[-5,5],[5,5]].map(([x,y])=>C(x,y,2,'#d99a68',0)).join(''))],
arrugas:['Arruguitas',arrugasD],
};
const RASGOS={forma:['Forma de la cara',FORMAS,'normal'],ojo:['Ojos',OJOS,'normal'],ceja:['Cejas',CEJAS,'normal'],nariz:['Nariz',NARIZ,'normal'],marca:['Detalles',MARCA,'nada']};
const cual=(t,k)=>RASGOS[t][1][k[t]]||RASGOS[t][1][RASGOS[t][2]];
/* ---------- bocas nuevas ---------- */
Object.assign(CARA,{
dientes:{n:'Paletas',f:(c,h,p)=>base(c,h,p,rasgo.chico?0:1)+P('M400 508C430 516 466 516 496 508C492 540 472 554 448 554C424 554 404 540 400 508Z','#a8344a',4)+R(427,511,20,20,4,'#fff',2.5)+R(449,511,20,20,4,'#fff',2.5)},
lengua:{n:'Lengua fuera',f:(c,h,p)=>base(c,h,p,rasgo.chico?0:1)+P('M430 522C430 560 470 560 468 522Z','#f28a94',4)+L('M449 526V542','#c4596a',3)+L('M404 512C430 528 466 528 492 512',osc(p,.65),5)},
timida:{n:'Tímida',f:(c,h,p)=>base(c,h,p,rasgo.chico?0:1)+L('M430 520C440 529 456 529 466 520',osc(p,.65),5)},
});
/* ---------- tipos de personaje ---------- */
const EDADES={peque:['Pequeño','Pequeña',.3,1.18],nene:['Niño','Niña',.36,1],mayor:['Mayor','Mayor',.43,.72],abu:['Abuelo','Abuela',.415,.66]};
const FRASE_EDAD={
peque:['¡Yo quiero!','¡Mío!','¿Por qué?','¡Mira, mira!','¡Aúpa!','¡Más, más!'],
nene:['¡Hola!','¿Jugamos?','¡Qué divertido!','¡Yo también quiero!','¿Me enseñas tu cuarto?','¡Eres genial!'],
mayor:['¡Hola a todos!','¡Qué casa tan bonita!','¿Os ayudo en algo?','¡Qué bien lo paso aquí!','¿Quién quiere merendar?'],
abu:['¡Ay, qué ricos sois!','¡Dame un beso!','Os traigo croquetas.','¡Cómo habéis crecido!','En mis tiempos…'],
};
// Cara suelta para los botones del vestidor
const carita=(k,entera)=>{rasgo=k;cabeza=cual('forma',k).d;const p=k.piel;return`<svg viewBox="${entera?'220 110 456 540':'266 250 364 364'}" aria-hidden="true">${entera?CUERPO.orejas(p):''}${CUERPO.cabeza(p)}${CARA[k.cara[0]].f(k.cara[1],k.pelo[1],p)}${cual('marca',k)[1](p)}</svg>`};
