// Las voces grabadas. Cada archivo lleva todas las frases seguidas; aquí está dónde empieza y cuánto dura cada una.
const VOZ_DE={p0:'voz-a.mp3',p4:'voz-b.mp3',p3:'voz-c.mp3',p1:'voz-d.mp3'},CORTE={
p1:{hola:[0.12,1.2],casa:[1.57,1.45],hoy:[3.27,1.14],idea:[4.66,1.13],equipo:[6.04,1.52],corre:[7.81,1.67],yuju:[9.73,1.47],otra:[11.45,1.32],rapido:[13.02,1.13],agua:[14.4,1.43],fria:[16.08,1.63],logro:[17.96,1.56],casi:[19.77,1.38],llave:[21.4,1.72],guapo:[23.37,1.38],nova:[25.0,1.26],rico:[26.51,1.75],hambre:[28.51,1.22],sueno:[29.98,1.48],noches:[31.71,1.41],dias:[33.37,1.38],perrito:[35.0,1.36],bueno:[36.61,1.03],mirad:[37.89,1.31],venid:[39.45,1.26],risa:[40.96,1.2],cancion:[42.41,11.14]},
p0:{hola:[0.12,2.01],casa:[2.38,2.39],hoy:[5.02,1.63],risa:[6.9,1.87],amiga:[9.02,1.83],corre:[11.1,1.38],yuju:[12.73,1.69],otra:[14.67,2.32],alto:[17.24,2.05],agua:[19.54,3.14],fresca:[22.93,2.42],logro:[25.6,1.9],casi:[27.75,1.72],llave:[29.72,3.29],guapa:[33.26,2.14],nova:[35.65,2.19],rico:[38.09,2.04],hambre:[40.38,1.28],sueno:[41.91,1.82],noches:[43.98,2.03],dias:[46.26,1.93],perrito:[48.44,1.68],bueno:[50.37,2.18],mama:[52.8,3.08],papa:[56.13,1.84],cancion:[58.22,21.93]},
p4:{hola:[0.12,2.0],casa:[2.37,2.32],hoy:[4.94,1.59],risa:[6.78,1.79],amiga:[8.82,2.59],corre:[11.66,2.13],yuju:[14.04,1.59],otra:[15.88,2.5],alto:[18.63,2.08],agua:[20.96,2.04],fresca:[23.25,2.15],logro:[25.65,2.07],casi:[27.97,1.61],llave:[29.83,2.63],guapa:[32.71,1.98],nova:[34.94,2.21],rico:[37.4,1.95],hambre:[39.6,1.7],sueno:[41.55,3.12],noches:[44.92,2.29],dias:[47.46,1.93],perrito:[49.64,2.23],bueno:[52.12,2.07],mama:[54.44,1.83],papa:[56.52,1.63],cancion:[58.4,20.26]},
p3:{equipo:[0.12,1.68],cinco:[2.05,1.81],chiste:[4.11,1.66],orgullo:[6.02,2.62],quiero:[8.89,2.2],jugar:[11.34,1.76],yuju:[13.35,2.12],alla:[15.72,2.27],fuerte:[18.24,2.72],agua:[21.21,2.41],fria:[23.87,2.3],logro:[26.42,2.5],casi:[29.17,2.87],comer:[32.29,2.06],tortilla:[34.6,2.13],huele:[36.98,2.96],rico:[40.19,2.64],guapo:[43.08,2.04],nova:[45.37,1.29],cama:[46.91,2.46],noches:[49.62,2.74],dias:[52.61,2.57],ronca:[55.43,2.96],perrito:[58.64,2.09],chicas:[60.98,2.05],risa:[63.28,2.65],cancion:[66.18,16.24]}};
const DICE={hola:'¡Hola! ¿Jugamos?',casa:'¡Me encanta mi casa!',hoy:'¿Qué hacemos hoy?',risa:'¡Qué risa!',amiga:'¡Eres mi mejor amiga!',corre:'¡Ven, corre!',yuju:'¡Iujuuu!',otra:'¡Otra vez, otra vez!',alto:'¡Más alto!',agua:'¡Al agua, patos!',fresca:'¡Qué fresquita!',logro:'¡Lo conseguí!',casi:'¡Casi, casi!',llave:'¡He encontrado la llave!',guapa:'¡Qué guapa estoy!',nova:'¡Eso no me va!',rico:'¡Mmm, qué rico!',hambre:'¡Tengo hambre!',sueno:'¡Qué sueño tengo!',noches:'¡Buenas noches!',dias:'¡Buenos días!',perrito:'¡Ven aquí, perrito!',bueno:'¡Perrito bueno!',mama:'¡Mamá, mira!',papa:'¡Papá, ven!',
equipo:'¡Venga, equipo!',cinco:'¡Choca esos cinco!',chiste:'¿Os cuento un chiste?',orgullo:'¡Qué orgulloso estoy!',quiero:'¡Os quiero mucho!',jugar:'¿Quién quiere jugar?',alla:'¡Allá voy!',fuerte:'¡Agarraos fuerte!',fria:'¡Uy, qué fría!',comer:'¡A comer!',tortilla:'¿Quién quiere tortilla?',huele:'¡Qué bien huele!',guapo:'¡Qué guapo estoy!',cama:'¡A la cama, campeonas!',ronca:'Zzzzz…',chicas:'¡Venid, chicas!',
idea:'¡Tengo una idea!',rapido:'¡Más rápido!',mirad:'¡Mirad lo que hago!',venid:'¡Venid todos!'};
// Lo que cada uno dice a su manera
const A_SU_MODO={p1:{fresca:'fria',guapa:'guapo',alto:'rapido',amiga:'equipo',mama:'mirad',papa:'mirad'},p3:{fresca:'fria',guapa:'guapo',alto:'fuerte',otra:'alla',corre:'alla',sueno:'noches',bueno:'perrito',risa:'risa'}},DICE_P={p1:{casa:'¡Cómo mola esta casa!',equipo:'¡Somos un equipazo!',corre:'¡A que no me pillas!',yuju:'¡Yujuuuu!',fria:'¡Qué fría está!',logro:'¡Toma, lo conseguí!',casi:'¡Uy, casi!',bueno:'¡Buen chico!',risa:'¡Ja, ja, ja!'},p3:{logro:'¡Lo conseguimos!',casi:'¡Casi, casi! ¡Otra vez!',risa:'¡Ja, ja, ja!',dias:'¡Buenos días, familia!'}},texto=(k,f)=>DICE_P[k]?.[f]||DICE[f];
// Los niños que tienen voz grabada: dicen las frases de premio y las de los minijuegos
const CON_VOZ=['p0','p4','p1'].filter(k=>CORTE[k]);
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
RETOS.push({id:'bbbrazos',t:'Pon al bebé en brazos de alguien',m:20,ev:'brazos',ok:()=>1,bb:1},{id:'bbbibe',t:'Dale el biberón al bebé',m:20,ev:'biberon',ok:()=>1,bb:1},{id:'bbcuna',t:'Acuesta al bebé en su cuna',m:20,ev:'cuna',ok:()=>1,bb:1});
RETOS.splice(3,0,{id:'crea',t:'Crea un personaje nuevo en el vestidor',m:20,ev:'crea',ok:()=>1});
R('familia',{t:'Sienta a cuatro de la familia en el salón',ok:(s,H)=>PERSONAS.filter(k=>H.q[k].h==='salon'&&H.q[k].s>=0&&H.q[k].en).length>=4});
RETOS.splice(2,0,{id:'coro',t:'Haz cantar a las dos hermanas',m:15,ev:'canta',dist:2,n:2,si:d=>d==='p0'||d==='p4'})}

// Rizos largos: tirabuzones hasta la cintura, por detrás y por delante de los hombros
{const tira=(x,y0,y1,w,c,d=1)=>{const n=Math.round((y1-y0)/42);let g='';for(let i=n;i>=0;i--){const u=i/n,a=w*(u>.72?1-(u-.72)*1.75:1)*(.92+.08*Math.cos(i)),y=y0+i*42,k=x+Math.sin(i*1.25+x)*5;
   g+=G(`translate(${k.toFixed(0)} ${y}) rotate(${-24*d})`,P(`M${-a} -8C${-a*.9} -34 ${a*.7} -36 ${a} -10C${a*1.12} 12 ${a*.5} 34 ${-a*.15} 32C${-a*.8} 30 ${-a*1.15} 12 ${-a} -8Z`,c,4)+L(`M${-a*.62} -6C${-a*.3} -20 ${a*.4} -20 ${a*.66} -6`,cla(c,.5),6,.85)+L(`M${-a*.5} 16C${-a*.1} 24 ${a*.4} 20 ${a*.62} 8`,osc(c,.25),3.5,.55))}return g},
 capa=sim([448,104],[[330,84,232,180,218,340],[206,420,200,500,214,560],[250,600,330,610,448,612]]);
PELO.rizosLargos={n:'Rizos largos',t:c=>P(capa,osc(c,.2))+dos(tira(330,540,740,34,osc(c,.16))+tira(392,560,720,34,osc(c,.2))),
 m:c=>dos(tira(300,470,700,27,osc(c,.07))+tira(214,390,720,34,osc(c,.04),-1)+tira(258,400,790,36,c)),
 f:(c,p,q)=>P(sim([448,104],[[330,84,232,180,220,340],[222,384,238,412,262,424],[290,400,288,350,296,315],...flequillo]),c)+(q||'')+brillo(c),
 b:c=>P(capa,c)+dos(tira(214,420,730,36,osc(c,.08),-1)+tira(320,470,800,40,osc(c,.05))+tira(266,440,780,40,c,-1)+tira(376,480,790,40,c)+F('M236 290C254 230 300 180 356 160C322 200 308 232 300 270C282 260 260 268 236 290Z',cla(c,.4),.7))+tira(448,490,810,40,osc(c,.03))+dos(L('M420 130C330 200 290 300 280 430M438 200C400 290 372 370 372 470',tinta(c),3,.4))}}
