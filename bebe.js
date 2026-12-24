// El bebé: cuerpo propio, ropita, cuna, trona, biberón y sonajero.
// Se dibuja en el mismo lienzo que los demás (eje x=448, suelo y=1062) para que todo encaje igual.
EDADES.bebe=['Bebé','Bebé',.32,1.55];FRASE_EDAD.bebe=['¡Gu, gu!','¡A-gú!','¡Ta-ta!','¡Ba, ba, ba!','¡Ajo!'];
const PELB=['#8a5540','#4a2c26','#2b222c','#b5713d','#e8b95a','#f5d272','#c9502e'];
/* ---------- pelitos: f delante, b detrás ---------- */
const gorra_=(c,b)=>P(b?'M292 380C286 220 340 128 448 128C556 128 610 220 604 380C600 470 560 520 448 524C336 520 296 470 292 380Z':'M290 352C286 214 342 126 448 126C554 126 610 214 606 352C590 300 560 262 520 246C480 274 420 276 380 248C336 262 306 300 290 352Z',c,5);
const rizo_=(x,y,s,c)=>G(`translate(${x} ${y}) scale(${s})`,L('M0 34C-26 30-34-4-10-20C16-34 40-10 26 10C16 24-6 18-4 2',tinta(c),17)+L('M0 34C-26 30-34-4-10-20C16-34 40-10 26 10C16 24-6 18-4 2',c,9));
const bolas_=(l,c)=>l.map(([x,y,r])=>C(x,y,r,c,5)).join('')+l.map(([x,y,r])=>C(x,y,r-3,c,0)).join('')+l.map(([x,y,r])=>L(`M${x-r*.4} ${y+r*.1}C${x-r*.3} ${y-r*.5} ${x+r*.4} ${y-r*.4} ${x+r*.3} ${y+r*.2}`,osc(c,.25),4,.7)).join('');
const PELOB={
calvo:{n:'Calvito',f:()=>'',b:()=>''},
pelusa:{n:'Pelusilla',f:c=>L('M412 142C404 110 414 92 428 84M440 134C436 100 448 78 466 70M470 138C474 112 488 98 506 96',tinta(c),13)+L('M412 142C404 110 414 92 428 84M440 134C436 100 448 78 466 70M470 138C474 112 488 98 506 96',c,7),b:c=>PELOB.pelusa.f(c)},
rizo:{n:'Un ricito',f:c=>rizo_(448,128,1.7,c),b:c=>rizo_(448,128,1.7,c)},
coquito:{n:'Coquito',f:c=>P('M448 150C420 120 400 70 372 62C404 48 428 66 440 84C438 52 446 34 456 20C466 40 468 62 462 84C478 64 502 54 526 66C500 74 478 120 448 150Z',c,5)+gorra_(c)+P('M448 134C426 112 400 116 402 134C400 154 428 154 448 138C468 154 496 154 494 134C496 116 470 112 448 134Z','#f57fae',4.5)+C(448,136,10,'#f57fae',4),b:c=>P('M448 150C420 120 400 70 372 62C404 48 428 66 440 84C438 52 446 34 456 20C466 40 468 62 462 84C478 64 502 54 526 66C500 74 478 120 448 150Z',c,5)+gorra_(c,1)},
mata:{n:'Pelito corto',f:c=>P('M440 134C430 104 452 84 478 90C464 100 464 118 470 134Z',c,5)+gorra_(c)+L('M360 214C380 176 410 160 440 156',cla(c,.5),9,.55),b:c=>gorra_(c,1)},
rizitos:{n:'Ricitos',f:c=>bolas_([[312,300,34],[326,244,38],[362,192,42],[414,160,44],[470,156,44],[524,180,42],[566,230,40],[584,290,34],[390,232,34],[448,222,36],[506,234,34]],c),b:c=>gorra_(c,1)+bolas_([[312,420,36],[306,350,38],[316,270,40],[362,192,42],[414,160,44],[470,156,44],[524,180,42],[576,260,40],[590,350,38],[582,420,36],[360,480,38],[420,500,38],[480,500,38],[536,480,38],[400,300,46],[500,300,46],[448,400,48]],c)},
};
/* ---------- gorritos y lazos (sobre la cabeza) ---------- */
const orejasB=(c,d,y=190)=>dos(C(330,y,44,c,5)+C(330,y,24,d,0));
const capotaB=c=>P('M282 420C262 240 320 104 448 104C576 104 634 240 614 420C606 440 594 446 584 440C604 300 560 214 448 214C336 214 292 300 312 440C302 446 290 440 282 420Z',c,5);
const GORROB={
nada:{n:'Nada',nada:1,f:()=>'',b:()=>''},
lazo:{n:'Diadema con lazo',f:c=>L('M300 262C360 190 536 190 596 262',tinta(c),20)+L('M300 262C360 190 536 190 596 262',c,12)+G('translate(520 196) rotate(20)',P('M0 0C-24-32-62-30-58 0C-62 30-24 32 0 0C24 32 62 30 58 0C62-30 24-32 0 0Z',c,5)+C(0,0,13,cla(c,.3),4)),b:c=>L('M300 262C360 200 536 200 596 262',tinta(c),20)+L('M300 262C360 200 536 200 596 262',c,12)},
gorrito:{n:'Gorrito',f:c=>P('M292 282C288 160 350 96 448 96C546 96 608 160 604 282Z',c,5)+P('M282 256C380 226 516 226 614 256C620 280 618 296 610 306C516 276 380 276 286 306C278 296 276 280 282 256Z',cla(c,.4),5)+C(448,88,26,'#fff6e6',5),b:c=>P('M292 330C288 160 350 96 448 96C546 96 608 160 604 330Z',c,5)+C(448,88,26,'#fff6e6',5)},
osito:{n:'Capucha de osito',f:c=>orejasB(c,cla(c,.5),158)+capotaB(c),b:c=>orejasB(c,c,158)+P('M282 420C262 240 320 104 448 104C576 104 634 240 614 420C600 560 520 600 448 602C376 600 296 560 282 420Z',c,5)},
conejito:{n:'Capucha de conejito',f:c=>dos(P('M352 140C318 60 318-20 350-30C384-36 408 50 412 124Z',c,5)+P('M362 116C344 60 342 8 356 4C374 4 388 60 392 110Z','#ffc3d4',0))+capotaB(c),b:c=>dos(P('M352 140C318 60 318-20 350-30C384-36 408 50 412 124Z',c,5))+P('M282 420C262 240 320 104 448 104C576 104 634 240 614 420C600 560 520 600 448 602C376 600 296 560 282 420Z',c,5)},
};
/* ---------- ropita ---------- */
const ROPAB={pijama:{n:'Pijamita',pie:1,man:1},body:{n:'Body'},peto:{n:'Petito'},vestido:{n:'Vestidito',soloNina:1},panal:{n:'En pañal'}};
const DIBB={liso:['Liso',()=>''],
estrellas:['Estrellas',c=>[[400,900],[470,884],[520,930],[372,970],[440,956],[500,1000],[410,1024]].map(([x,y],i)=>G(`translate(${x} ${y}) rotate(${i*20}) scale(1.7)`,`<polygon points="${PUNTAS}" fill="${c==='#fff6e6'?'#f7c531':'#fff3b8'}"/>`)).join('')],
corazones:['Corazones',c=>[[404,900],[478,892],[524,944],[376,968],[446,954],[498,1006],[416,1022]].map(([x,y])=>F(corazon(x,y,1.15),c==='#e5396f'?'#fff':'#ffd9e6')).join('')],
rayas:['Rayas',()=>[892,930,968,1006,1044].map(y=>L(`M330 ${y}C400 ${y+10} 496 ${y+10} 566 ${y}`,'#fff',13,.85)).join('')],
lunas:['Lunitas',()=>[[402,908],[484,896],[526,960],[380,984],[452,972],[500,1024]].map(([x,y],i)=>G(`translate(${x} ${y}) rotate(${i*25})`,F('M0-16A16 16 0 1 0 14 8A13 13 0 1 1 0-16Z','#fff3b8'))).join('')]};
/* ---------- caras propias ---------- */
Object.assign(CARA,{
bebeRisa:{n:'Risa de bebé',oculta:true,f:(c,h,p)=>base(c,h,p,0)+P('M408 506C432 514 464 514 488 506C486 544 468 558 448 558C428 558 410 544 408 506Z','#a8344a',4)+F('M428 546C436 534 460 534 468 546C460 556 436 556 428 546Z','#f28a94')+R(440,509,16,13,4,'#fff',2)},
bebe:{n:'Sonrisita',oculta:true,f:(c,h,p)=>base(c,h,p,0)+L('M424 514C436 526 460 526 472 514',osc(p,.65),5)},
lloro:{n:'Llorando',oculta:true,f:(c,h,p)=>rubor(.75)+dos(L('M312 420C336 392 372 392 396 420','#2e1016',11)+L('M306 334C334 316 368 300 394 292',mix(h,'#2e1016',.3),11)+P('M330 432C318 462 318 482 332 484C346 482 346 462 330 432Z','#8fd3f7',3,{l:'#4aa3d6'}))+cual('nariz',rasgo)[1](p)+P('M404 552C400 502 424 494 448 494C472 494 496 502 492 552C478 566 418 566 404 552Z','#a8344a',4)+F('M420 554C428 536 468 536 476 554C464 562 432 562 420 554Z','#f28a94')},
});
const chupeteD=c=>G('translate(448 522)',P('M-46 0C-46-26-24-28 0-22C24-28 46-26 46 0C46 26 24 28 0 22C-24 28-46 26-46 0Z',c,5)+C(0,0,15,cla(c,.45),4)+L('M-13 6C-20 34 20 34 13 6',tinta(c),12)+L('M-13 6C-20 34 20 34 13 6',cla(c,.3),6));
const BIBE=(x=1)=>G(`scale(${x})`,P('M-22-96H22V-10C22-2 16 0 10 0H-10C-16 0-22-2-22-10Z','#eaf7ff',4.5)+F('M-20-66H20V-10C20-4 14-2 10-2H-10C-14-2-20-4-20-10Z','#fffdf4')+L('M8-26H20M8-44H20M8-62H20','#8fb7cf',3)+R(-27,-112,54,20,6,'#f57fae',4.5)+P('M-16-112C-16-128-8-128-7-140C-6-150 6-150 7-140C8-128 16-128 16-112Z','#f7c98f',4.5));
const SONA=L('M0-58V-8',tinta('#8fd6cf'),17)+L('M0-58V-8','#8fd6cf',9)+C(0,-4,12,'#f7c531',4.5)+C(0,-86,32,'#f58aa5',4.5)+`<path d="M-31-92C-14-82 14-82 31-92" fill="none" stroke="#fff" stroke-width="7"/>`+C(-10,-102,5,'#fff',0)+dos0_(C(34,-86,9,'#f7c531',4));
function dos0_(g){return g+`<g transform="scale(-1 1)">${g}</g>`}
const BB0={pelo:['rizo','#8a5540'],ropa:['pijama','#9cc9f0','estrellas'],gorro:['nada','#f57fae'],chu:'#f7c531'};
/* ---------- montaje. pose: sentado, gatea o busto ---------- */
function capasBebe(k,b,sway){
  rasgo=k;cabeza=cual('forma',k).d;
  const bb=k.bb||BB0,p=k.piel,T=tintaPiel(p),[rop,c,di]=bb.ropa,Z=ROPAB[rop]||ROPAB.pijama,H=PELOB[bb.pelo[0]]||PELOB.rizo,O=GORROB[bb.gorro[0]]||GORROB.nada,hc=bb.pelo[1],pa=rop==='panal';
  const cr={risa:'bebeRisa',guino:'bebeRisa',gatito:'bebe',sorpresa:'sorpresa',pestanas:'bebe',sencilla:'bebe',dientes:'bebeRisa'}[k.cara[0]]||k.cara[0],dor=cr==='dormida',ll=cr==='lloro',w=g=>`<g${sway?' class="sway"':''}>${g}</g>`;
  const tapa=/gorrito|osito|conejito/.test(bb.gorro[0]),cara=b?CUERPO.orejas(p,1)+CUERPO.cabeza(p)+(tapa?'':H.b(hc))+O.b(bb.gorro[1]):CUERPO.orejas(p)+CUERPO.cabeza(p)+CARA[cr].f(k.cara[1],hc,p)+cual('marca',k)[1](p)+(tapa?'':H.f(hc))+O.f(bb.gorro[1])+(k.chup&&!ll&&!k.bebiendo?chupeteD(bb.chu):'')+(k.bebiendo?G('translate(452 520) rotate(-42)',G('translate(0 160) scale(1.15)',BIBE())):'');
  const testa=(x,y,s=.93,v=.76)=>G(`translate(${(448*(1-s)+x).toFixed(0)} ${y}) scale(${s} ${v})`,w(cara));
  const tela=Z.pie||Z.man?c:p,tl=Z.pie?tinta(c):T,man=Z.man?c:p,ml=Z.man?tinta(c):T;
  if(k.busto)return testa(0,90,1,.82);
  const dib=d=>recorte(d,(DIBB[di]||DIBB.liso)[1](c)),arr=pa?p:c,al=pa?T:tinta(c);
  if(k.gatea){
    const pata=(x,y,o)=>P(`M${x-34} ${y-90}C${x-46} ${y-30} ${x-40} ${y} ${x-10} ${y+6}L${x+86} ${y+10}C${x+112} ${y+8} ${x+112} ${y-26} ${x+88} ${y-28}L${x+34} ${y-34}L${x+40} ${y-90}Z`,o?osc(tela,.12):tela,5,{l:tl}),
     mano=(x,y,o)=>P(`M${x-26} ${y-120}C${x-30} ${y-60} ${x-34} ${y-30} ${x-40} ${y-14}C${x-60} ${y-10} ${x-62} ${y+10} ${x-40} ${y+10}H${x+12}C${x+24} ${y-30} ${x+30} ${y-70} ${x+30} ${y-120}Z`,o?osc(man,.12):man,5,{l:ml}),
     tr='M340 880C380 820 520 800 600 822C676 842 700 910 672 956C640 1000 440 1010 372 984C330 960 322 920 340 880Z';
    return E(490,1060,230,20,'#3a1028',0).replace('/>',' opacity=".2"/>')+`<g class="ga1">${mano(446,1046,1)}</g><g class="ga2">${pata(560,1048,1)}</g>`+P(tr,arr,5,{l:al})+dib(tr)+(pa?P('M556 824C640 820 706 880 680 950C650 990 590 990 560 980C540 930 536 870 556 824Z','#fff',5,{l:'#b9b3bd'}):P(tr,'none',5,{l:al}))+`<g class="ga2">${mano(392,1050)}</g><g class="ga1">${pata(620,1050)}</g>`+testa(-92,534);
  }
  const tr='M384 838C346 900 326 990 346 1036C400 1064 496 1064 550 1036C570 990 550 900 512 838C480 826 416 826 384 838Z';
  const pierna=dos(P('M400 990C356 972 300 976 274 1000C250 1024 262 1058 300 1060C350 1064 396 1062 420 1052Z',tela,5,{l:tl})+(b?'':E(280,1026,25,31,Z.pie?cla(c,.35):cla(p,.25),5)+(Z.pie?'':[[-12,-20],[0,-24],[12,-20]].map(([x,y])=>C(280+x,1026+y+4,4,osc(p,.15),0)).join('')))),
   brazo=brazos2(P('M392 846C350 866 318 910 304 946C292 976 334 992 350 964C366 936 388 912 408 900Z',man,5,{l:ml})+C(318,968,23,p,5));
  const falda=rop==='vestido'?P('M392 916C340 950 306 1010 300 1040C390 1070 506 1070 596 1040C590 1010 556 950 504 916Z',c,5)+L('M306 1034C396 1060 500 1060 590 1034',cla(c,.6),9):'';
  const peto=rop==='peto'?P('M384 838C366 868 352 912 346 950H550C544 912 530 868 512 838C480 826 416 826 384 838Z','#fff6e6',5)+dos(L('M404 838L410 930',tinta(c),20)+L('M404 838L410 930',c,12))+P('M396 900H500V960H396Z',c,4)+C(410,914,7,'#f7c531',3)+C(486,914,7,'#f7c531',3):'';
  const cuerpo=pierna+P(tr,arr,5,{l:al})+dib(tr)+(pa?(b?'':L('M446 930V938',osc(p,.4),6))+P('M338 976C400 960 496 960 558 976C566 1010 556 1036 550 1040C496 1066 400 1066 346 1040C338 1030 330 1010 338 976Z','#fff',5,{l:'#b9b3bd'})+(b?'':dos(R(346,980,26,16,5,'#8fd6cf',3))):'')+peto+(rop==='vestido'?recorte(tr,''):'')+falda+(Z.pie&&!b?[880,920,960].map(y=>C(448,y,7,'#fff',3)).join(''):'')+brazo+(pa?'':dos(''));
  return(k.sentado?'':E(448,1058,200,22,'#3a1028',0).replace('/>',' opacity=".2"/>'))+G(k.sentado?'translate(0 -240)':'',cuerpo+testa(0,398));
}
/* ---------- muebles y cosas ---------- */
HABS.padres.x=[-330,2520];
const barrote=(x,c)=>R(x-7,-250,14,170,6,c,4);
Object.assign(MUEBLES,{
cuna:{hab:'padres',bb:1,n:'Cuna',c:'#fff6e6',x:2160,y:880,s:'suelo',w:230,
 a:(c,e,on,oc,est={})=>L('M150-470C150-560 40-590 0-560',tinta('#e6b588'),17)+L('M150-470C150-560 40-590 0-560','#e6b588',9)+L('M158-470V-240',tinta('#e6b588'),19)+L('M158-470V-240','#e6b588',11)+`<g class="${est.movil?'movil':''}" data-a="movil">${R(-92,-566,184,12,6,'#e6b588',4)}${[[-80,'#f7c531',0],[-26,'#f58aa5',1],[28,'#8fd6cf',2],[80,'#c9b2ee',0]].map(([x,q,t])=>L(`M${x}-556V-500`,'#8b8398',3)+(t===1?P(corazon(x,-482,1.1),q,4):t===2?E(x,-482,26,15,'#fff',4)+E(x-6,-492,14,12,'#fff',0):G(`translate(${x} -480) scale(1.7)`,`<polygon points="${PUNTAS}" fill="${q}" stroke="${tinta(q)}" stroke-width="2.4" stroke-linejoin="round"/>`))).join('')}</g>`
  +R(-206,-300,412,30,12,c)+[-150,-90,-30,30,90,150].map(x=>barrote(x,c)).join('')+R(-196,-150,392,60,14,'#cfe9f7')+(oc?'':P('M-176-196C-150-214-92-214-74-196C-66-178-70-160-80-150H-172C-184-164-186-182-176-196Z','#fff',4.5)),
 f:(c,e,on,oc)=>P(oc?'M-72-96V-196C-70-262-20-262 60-260C140-258 176-240 196-206V-96Z':'M-40-164C40-176 130-176 196-166V-96H-40Z','#f7b9cb',5)+(oc?[[0,-176],[60,-150],[110,-184],[160,-140]]:[[20,-130],[80,-144],[140,-126]]).map(([x,y])=>F(corazon(x,y,.8),'#fff')).join('')+[-150,-90,-30,30,90,150].map(x=>R(x-7,-164,14,80,6,c,4)).join('')+R(-206,-186,412,24,11,c)+R(-206,-92,412,34,12,c)+dos0_(R(-222,-330,30,320,12,c)+C(-207,-336,20,cla(c,.4))+C(-207,-10,17,'#8b8398',5))},
trona:{hab:'cocina',bb:1,bebe:1,n:'Trona',c:'#8fd6cf',x:1475,y:968,s:'suelo',w:110,asientos:[[0,-226]],
 a:c=>P('M-66-226C-86-330-74-410-52-424C-20-436 20-436 52-424C74-410 86-330 66-226Z',c,5)+P('M-48-250C-60-330-52-388-38-398C-14-406 14-406 38-398C52-388 60-330 48-250Z',cla(c,.45),4)+dos0_(L('M-54-200L-84-12',tinta('#e6b588'),21)+L('M-54-200L-84-12','#e6b588',13))+L('M-74-70H74',tinta('#e6b588'),17)+L('M-74-70H74','#e6b588',9)+R(-78,-240,156,40,14,c),
 f:(c,e)=>P('M-116-262C-60-278 60-278 116-262C126-250 122-232 108-228C50-216-50-216-108-228C-122-232-126-250-116-262Z','#fff6e6',5)+P('M-98-256C-50-266 50-266 98-256C100-248 96-244 90-242C44-234-44-234-90-242C-96-244-100-248-98-256Z','#fffdf8',0)+R(-60,-222,120,18,8,osc(c,.12),4)},
});
SUELTOS.bibe=BIBE(.62);SUELTOS.sona=SONA;Object.assign(NJ,{bibe:'Biberón',sona:'Sonajero'});
DEF.bibe={g:1,h:'cocina'};DEF.sona={g:1,h:'padres'};
Object.assign(ICO,{gatear:()=>G('translate(0 22) scale(.075) translate(-448 -1062)',capasBebe({piel:'#fcdcc3',cara:['bebe','#96502f'],gatea:1,bb:BB0,cr:1,chico:1})),biberon:()=>G('translate(0 26) scale(.36)',BIBE()),chupete:()=>G('translate(0 -4) scale(.62) translate(-448 -522)',chupeteD('#f7c531')),
 brazos:()=>P(corazon(0,0,1.25),'#e5396f',4),bajar:()=>L('M0-22V14M-14 2L0 18L14 2','#43203a',7)});
const DESEO={biberon:['¡Tiene hambre!'],chupete:['¡Quiere el chupete!'],brazos:['¡Quiere brazos!'],dormir:['¡Tiene sueño!']};
