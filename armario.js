// Catálogo ampliado. Añade piezas a las categorías de piezas.js y crea las nuevas.
const G=(t,g)=>`<g transform="${t}">${g}</g>`, espejo=g=>G(`matrix(-1 0 0 1 ${M} 0)`,g);
const C=(x,y,r,c,w=4,l)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${w?` stroke="${l||tinta(c)}" stroke-width="${w}"`:''}/>`;
const E=(x,y,a,b,c,w=4,g=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${tinta(c)}" stroke-width="${w}" transform="rotate(${g} ${x} ${y})"/>`;
const T=(x,y,k,c,w=1.4)=>`<polygon transform="translate(${x} ${y}) scale(${k})" points="${PUNTAS}" fill="${c}" stroke="${tinta(c)}" stroke-width="${w}" stroke-linejoin="round"/>`;

/* ---------- flequillos ---------- */
const FLEQUILLO={
cortina:{n:'Cortina',f:()=>''},
recto:{n:'Recto',f:c=>F('M448 128C380 134 312 190 290 326H606C584 190 516 134 448 128Z',c)+(z=>F(z+'L606 250H290Z',c)+L(z,tinta(c),5))('M290 326C302 322 314 316 322 308C326 318 332 324 340 326C350 320 362 312 370 302C374 314 382 320 392 322C404 316 414 308 420 298C428 312 438 320 450 322C460 316 470 306 476 296C484 312 494 320 504 322C514 316 522 308 528 300C534 314 544 322 556 326C564 320 572 314 576 308C584 318 594 324 606 326')
  +L('M420 298C416 260 420 220 432 186M476 296C482 260 478 220 466 186M370 302C360 262 364 226 380 194M528 300C538 262 534 226 518 194M322 308C314 274 320 240 336 212M576 308C584 274 578 240 562 212',tinta(c),3,.4)},
lado:{n:'De lado',f:c=>F('M548 128C440 128 312 180 286 334L610 330C616 230 600 150 548 128Z',c)+(z=>F('M296 315H600V200H296Z',c)+F(z+'L610 420V500H290V420Z','#0000')+L(z,tinta(c),5))('M286 334C330 326 380 312 414 288C408 302 398 314 388 324C450 312 520 272 550 220C556 262 578 300 610 330'),
  z:'M286 334C330 326 380 312 414 288C408 302 398 314 388 324C450 312 520 272 550 220C556 262 578 300 610 330'},
};
// El de lado necesita el borde inferior como relleno, no un rectángulo.
FLEQUILLO.lado.f=c=>F(FLEQUILLO.lado.z+'C612 230 600 150 548 128C440 128 312 180 286 334Z',c)+L(FLEQUILLO.lado.z,tinta(c),5)+L('M414 288C450 256 490 206 516 160M330 312C370 270 430 200 480 156M550 220C552 196 550 176 542 156',tinta(c),3,.4);

/* ---------- pelo ---------- */
const cola='M506 128C520 56 624 34 686 106C742 186 694 270 720 350C730 398 750 420 768 446C728 456 694 442 674 416C676 440 684 458 698 470C642 456 612 384 628 300C640 226 604 172 544 170Z';
const colaAlta=c=>P(cola,c)+L('M548 108C620 90 680 160 664 260C656 330 676 380 700 420M560 136C620 140 650 200 644 280C640 340 650 380 668 410',tinta(c),3,.5)+F('M590 74C640 80 676 120 684 172C668 156 658 154 650 160C644 122 624 94 590 74Z',cla(c,.38),.8);
const lazoP=(x,y,k,c,g=0)=>G(`translate(${x} ${y}) rotate(${g}) scale(${k}) translate(-448 -124)`,lazo(c));
const eslabon=(x,y,g,k,c)=>G(`translate(${x} ${y}) rotate(${g}) scale(${k})`,P('M0-30C-38-34-44 8-2 34C-14 8-12-10 0-30Z',c)+P('M0-30C38-34 44 8 2 34C14 8 12-10 0-30Z',c)+L('M-26-14C-26 0-20 10-12 20M26-14C26 0 20 10 12 20',osc(c,.4),3,.5));
const trenza=c=>dos(P('M222 716C206 750 210 776 222 800C230 790 236 786 240 780C246 790 252 796 262 798C270 770 262 740 250 716Z',c)+L('M238 356V690',osc(c,.35),24)+[6,5,4,3,2,1,0].map(i=>eslabon(238-(i>3?i-3:0),372+i*50,0,1-i*.03,c)).join('')+E(236,712,20,10,'#f57fae'));
const corTrenza=c=>Array.from({length:13},(_,i)=>i).map(i=>{const a=Math.PI*(1.06-i*1.12/12);return eslabon(448+212*Math.cos(a),322-196*Math.sin(a),i*9-54+ (i<6?-24:24)*0+0+ (90-(1.06-i*1.12/12)*180)*.0+90,.86,c)}).join('');
const onda=[[330,86,226,190,222,350],[190,400,232,450,202,510],[168,560,212,610,184,664],[158,714,196,744,192,786],[222,796,242,780,250,758],[256,800,286,820,310,826],[318,812,322,802,324,790],[350,828,400,836,448,830]];
const nube=(pts,cierra=true)=>'M'+pts[0]+pts.slice(1).map((q,i)=>{const p=pts[i],r=(Math.hypot(q[0]-p[0],q[1]-p[1])*.56).toFixed(1);return`A${r} ${r} 0 0 1 ${q}`}).join('')+(cierra?'Z':'');
const rizoL=[[290,610],[224,584],[186,522],[168,444],[172,366],[190,290],[224,222],[276,164],[342,124],[448,104]];
const rizoTodo=(y=0)=>nube([...rizoL,...rizoL.slice(0,-1).reverse().map(([x,q])=>[M-x,q]),...(y?[[530,628],[448,634],[366,628],[290,610]]:[])]);
const bucles=(c,l)=>l.map(([x,y,r])=>L(`M${x} ${y}C${x-r} ${y-r*.4} ${x-r*.6} ${y+r} ${x+r*.3} ${y+r*.7}C${x+r} ${y+r*.3} ${x+r*.5} ${y-r*.4} ${x+r*.1} ${y+r*.1}`,tinta(c),3.5,.5)).join('');
const bobD=sim([448,110],[[330,90,232,190,226,340],[222,440,226,540,212,596],[250,616,300,620,340,612],[380,616,420,616,448,614]]);
const sh=(c,p)=>mix(c,p||'#fcdcc3',.42);
Object.assign(PELO,{
ondas:{n:'Ondas',t:c=>P(sim([448,110],onda),osc(c,.2)),f:(c,p,q)=>PELO.larga.f(c,p,q),
  m:c=>dos(P('M230 400C190 440 232 480 202 520C168 566 212 610 184 664C158 714 196 744 192 786C222 796 242 780 250 758C262 784 276 790 290 792C316 740 268 710 284 660C300 610 250 570 268 520C276 480 262 440 260 420Z',c)+L('M242 440C216 480 250 530 226 570C204 620 240 660 222 700C214 730 226 756 236 772M262 540C246 590 276 640 262 690C256 720 268 750 280 770',tinta(c),3,.45)+F('M206 560C214 540 226 528 238 520C228 552 240 580 234 612C224 594 212 584 206 560Z',cla(c,.4),.75)),
  b:c=>{const d=sim([448,110],onda);return P(d,c)+recorte(d,F('M150 650C330 710 566 710 746 650V860H150Z',osc(c,.2),.55))+dos(F('M252 330C280 240 350 196 430 190C402 224 392 252 384 284C372 266 358 276 344 306C330 290 296 296 252 330Z',cla(c,.36),.75)+L('M410 130C300 220 300 320 268 400C236 480 280 520 250 600C230 660 260 700 246 750M432 200C360 340 390 440 350 540C320 640 370 700 340 780M442 420C410 520 440 620 414 700C400 750 420 780 414 806',tinta(c),3,.45))}},
bob:{n:'Media melena',t:c=>P(bobD,osc(c,.2)),
  f:(c,p,q)=>P(sim([448,110],[...casco.slice(0,1),[220,440,226,540,212,596],[250,614,296,612,330,588],[300,540,286,430,296,315],...flequillo]),c)+(q||'')+brillo(c)+(q?'':mechas(c))+dos(L('M262 330C254 430 260 510 250 596M282 360C278 450 286 520 300 584',tinta(c),3,.4)+F('M230 470C236 446 246 436 256 430C254 456 260 474 270 494C252 484 240 476 230 470Z',cla(c,.38),.7)),
  b:c=>P(bobD,c)+recorte(bobD,F('M190 500C330 570 566 570 710 500V640H190Z',osc(c,.2),.55))+dos(F('M252 330C280 240 350 196 430 190C402 224 392 252 384 284C372 266 358 276 344 306C330 290 296 296 252 330Z',cla(c,.36),.75)+L('M410 130C310 220 280 400 276 600M432 200C370 330 356 480 360 606M444 300C430 420 428 520 430 606',tinta(c),3,.45))},
rizos:{n:'Rizos',t:c=>P(rizoTodo(1),osc(c,.18)),
  f:(c,p,q)=>P(sim([448,104],[[330,84,232,180,220,340],[232,380,250,400,276,408],[290,380,288,350,296,315],...flequillo]),c)+(q||'')+brillo(c)+dos(P(nube([[318,596],[262,618],[208,588],[180,528],[166,458],[178,388],[216,340],[272,348],[294,400],[282,456],[296,520],[318,596]]),c)+bucles(c,[[226,400,26],[214,470,28],[246,540,28],[264,440,18]])+F('M190 440C194 410 208 390 226 380C216 404 214 424 216 444C206 438 198 436 190 440Z',cla(c,.4),.8)),
  b:c=>P(rizoTodo(1),c)+dos(bucles(c,[[250,300,34],[230,400,32],[250,500,32],[330,220,34],[340,330,34],[330,440,34],[350,550,32],[420,170,28],[430,280,30],[426,390,32],[430,500,32]])+F('M236 270C254 220 300 176 350 160C322 192 310 216 304 244C284 236 262 246 236 270Z',cla(c,.38),.7))},
alta:{n:'Coleta alta',t:c=>colaAlta(c),f:(c,p,q)=>conRaya(c,p,q)+lazoP(528,122,.42,'#f7a35c',22),b:c=>nuca(c)+espejo(colaAlta(c))+lazoP(368,122,.42,'#f7a35c',-22)},
deLado:{n:'Coleta de lado',t:c=>espejo(mitad(coleta(c))),f:(c,p,q)=>conRaya(c,p,q)+lazoP(652,338,.36,'#f57fae',60),b:c=>nuca(c)+mitad(coleta(c))+lazoP(244,338,.36,'#f57fae',-60)},
trenzas:{n:'Trenzas',t:()=>'',m:trenza,f:conRaya,b:c=>nuca(c,1)+trenza(c)},
corona:{n:'Corona trenzada',t:()=>'',f:(c,p,q)=>conRaya(c,p,q)+corTrenza(c),b:c=>nuca(c)+corTrenza(c)},
rapado:{n:'Degradado',sinFlequillo:1,t:()=>'',
  f:(c,p)=>P(sim([448,150],[[340,140,252,220,246,330],[246,360,262,410,284,440],[288,390,290,340,300,300],[340,240,400,210,448,205]]),sh(c,p),4)
   +P('M262 292C226 232 250 152 322 128C310 118 306 106 306 92C336 110 356 106 384 94C420 76 500 70 560 102C574 102 590 96 604 84C606 106 602 122 594 134C660 164 668 232 634 292C620 268 602 254 584 246C540 266 480 264 432 240C438 256 446 266 458 274C400 274 350 264 316 240C296 250 280 264 262 292Z',c)
   +F('M300 214C330 166 390 142 450 144C430 158 420 170 416 186C398 172 380 182 366 206C350 190 326 194 300 214ZM480 150C530 150 580 172 604 212C584 204 572 206 562 214C544 184 516 164 480 150Z',cla(c,.38),.75)+L('M432 240C420 210 424 176 444 150M316 240C316 206 332 174 360 152M584 246C590 210 576 176 548 150',tinta(c),3,.4),
  b:(c,p)=>P(sim([448,110],[[330,90,246,180,242,330],[242,400,262,480,310,540],[350,560,400,562,448,562]]),sh(c,p))+P(sim([448,96],[[330,76,232,170,236,300],[250,324,262,332,276,336],[300,330,316,322,326,312],[342,336,362,346,384,350],[404,342,420,334,430,324],[438,334,442,338,448,340]]),c)+dos(F('M262 280C290 200 350 166 430 164C400 190 392 214 386 238C374 224 360 230 346 256C332 242 300 246 262 280Z',cla(c,.35),.7))},
});
// dos() pinta una mitad y su reflejo: aquí se usa solo la primera.
function mitad(g){return g.slice(0,g.indexOf(`<g transform="matrix(-1 0 0 1 ${M} 0)">`))}

/* ---------- caras ---------- */
const labio='#ec7f8d';
const cejas=(h,p)=>dos(F('M302 326C326 292 366 288 402 300C404 306 402 312 398 314C366 304 332 306 302 326Z',mix(h,'#2e1016',.3)))+L('M438 468C434 478 440 484 446 482',osc(p,.5),4);
Object.assign(CARA,{
guino:{n:'Guiño',f:(c,h,p)=>rubor(.62)+ojo(354,c,1)+L('M496 412C516 436 566 436 590 408M590 408L606 404M582 418L598 420','#2e1016',8)+cejas(h,p)+P('M412 510C430 518 470 518 488 506C486 538 468 550 450 550C430 550 416 536 412 510Z','#a8344a',4)+F('M430 540C440 530 460 530 470 538C462 548 440 548 430 540Z','#f28a94')},
sorpresa:{n:'Sorpresa',f:(c,h,p)=>G('translate(0 -12)',cejas(h,p).replace(/<path d="M438 468.*$/,''))+rubor(.5)+ojo(354,c,1)+ojo(542,c,1)+L('M438 468C434 478 440 484 446 482',osc(p,.5),4)+E(448,532,18,23,'#a8344a')+F('M436 542C442 534 454 534 460 542C456 552 440 552 436 542Z','#f28a94')},
morritos:{n:'Morritos',f:(c,h,p)=>base(c,h,p,1)+P('M424 526C430 512 442 510 448 516C454 510 466 512 472 526C464 542 432 542 424 526Z',labio,3)+L('M430 526C440 522 456 522 466 526','#b0455a',3)+F('M440 533H456V536H440Z','#fff',.7)},
gatito:{n:'Gatito',f:(c,h,p)=>base(c,h,p,1)+L('M414 512C416 532 442 534 448 514C454 534 480 532 482 512',osc(p,.7),5)},
picaro:{n:'Pícara',f:(c,h,p)=>base(c,h,p,1)+L('M412 524C440 532 470 526 490 504M484 500C490 500 494 504 496 508',osc('#b0455a',.3),5)+C(500,536,4,osc(p,.6),0)},
});

/* ---------- partes de arriba ---------- */
const mLarga='M388 624C352 624 346 690 334 736C322 772 306 796 292 816L326 836C342 806 364 772 380 736Z';
const puno='M294 808L286 822C296 836 310 842 322 844L330 830Z';
const flor=(x,y,k,c,m='#ffe27a')=>G(`translate(${x} ${y}) scale(${k})`,[0,72,144,216,288].map(a=>`<ellipse cy="-8" rx="6" ry="8" fill="${c}" transform="rotate(${a})"/>`).join('')+`<circle r="5" fill="${m}"/>`);
Object.assign(ARRIBA,{
arcoiris:{n:'Arcoíris',v:(c,b)=>cuerpoT(c,b,b?'':['#e23b4e','#f7a835','#ffe27a','#4fae62','#3f9fe0'].map((k,i)=>L(`M${398+i*9} 762C${398+i*9} ${694+i*11} ${498-i*9} ${694+i*11} ${498-i*9} 762`,k,9.5).replace('stroke-linecap="round"','')).join('')+E(402,766,24,12,'#fff',3)+E(494,766,24,12,'#fff',3),manga(mCorta,c,L('M320 696L374 726',osc(c,.2),22)))+cuelloR(b,c)},
futbol:{n:'Fútbol',v:(c,b)=>cuerpoT(c,b,dos(L('M384 640L366 826','#fff',12))+`<text x="448" y="${b?772:770}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="${b?96:62}" fill="#fff" stroke="${tinta(c)}" stroke-width="3" paint-order="stroke">${b?10:10}</text>`,manga(mCorta,c,L('M326 686L378 716','#fff',10)))+cuelloR(b,c)},
volantes:{n:'Volantes',v:(c,b)=>{const d=torso(b,800),v=P(sim([448,788],[[420,788,390,786,362,780],[352,800,344,820,338,836],[350,850,364,850,374,840],[386,854,402,854,412,844],[424,856,438,856,448,846]]),cla(c,.15));return mangas(P('M392 622C350 612 318 640 314 676C326 672 332 680 334 690C344 684 352 690 354 702C364 694 372 698 376 708L388 660Z',cla(c,.15))+L('M384 636C360 640 344 656 334 676M386 652C372 660 364 676 360 690',osc(c,.35),3,.6))+v+dos(L('M392 796L380 832M424 798L418 836',osc(c,.35),3,.6))+P(d,c)+recorte(d,arrugas(c))+P(d,'none',5,{l:tinta(c)})+cuelloR(b,c)+(b?'':L('M446 690L426 748M450 690L470 748',tinta(c),13)+L('M446 690L426 748M450 690L470 748',cla(c,.4),7)+lazoP(448,684,.4,cla(c,.4)))}},
jersey:{n:'Jersey',v:(c,b)=>{const d=torso(b,834);return mangas(P(mLarga,c)+P(puno,cla(c,.35))+L('M344 716L374 730','#fff',9))+P(d,c)+recorte(d,L('M340 716C400 724 496 724 556 716','#fff',10)+[376,412,448,484,520].map(x=>L(`M${x-9} 742L${x} 752L${x+9} 742M${x} 734V764M${x-10} 754L${x+10} 744`,'#fff',4)).join('')+L('M340 782C400 790 496 790 556 782','#fff',10)+F('M340 806C400 824 496 824 556 806V850H340Z',cla(c,.35))+arrugas(c))+P(d,'none',5,{l:tinta(c)})+L(b?'M405 624C416 640 480 640 491 624':'M405 624C412 664 484 664 491 624',tinta(c),24)+L(b?'M405 624C416 640 480 640 491 624':'M405 624C412 664 484 664 491 624',cla(c,.35),16)}},
});

/* ---------- chaquetas (encima de la camiseta) ---------- */
const abierta=(c,g='',hem=836,ml=c)=>brazos2(P(mLarga,ml)+P(puno,osc(c,.12))+L('M364 690C362 716 354 734 344 752',osc(ml,.35),3,.6))+(d=>dos(P(d,c)+recorte(d,g)+P(d,'none',5,{l:tinta(c)})))(`M398 616C390 622 384 626 374 632C376 690 362 770 346 ${hem-8}C366 ${hem+2} 390 ${hem+4} 408 ${hem+4}C414 780 420 720 414 668Z`);
const espaldaCh=(c,g,ml=c,hem=840)=>brazos2(P(mLarga,ml)+P(puno,osc(c,.12)))+(d=>P(d,c)+recorte(d,g+arrugas(c))+P(d,'none',5,{l:tinta(c)}))(sim([448,630],[[424,630,408,628,398,616],[390,622,384,626,374,632],[376,690,362,770,346,hem-8],[380,hem+4,414,hem+6,448,hem+6]]));
const elast=(c,y=806)=>F(`M330 ${y}C400 ${y+18} 496 ${y+18} 566 ${y}V860H330Z`,osc(c,.2))+[360,380,400,420,440,460,480,500,520,540].map(x=>L(`M${x} ${y+16}V850`,osc(c,.45),2.5,.6)).join('');
const CHAQUETA={nada:NADA,
vaquera:{n:'Vaquera',v:(c,b)=>{const j=mix(c,'#33405c',.28),p='#f2c98a';return b?espaldaCh(j,L('M340 690C400 704 496 704 556 690',osc(j,.45),4)+L('M340 698C400 712 496 712 556 698',p,2.5)+L('M410 712L402 850M486 712L494 850',osc(j,.45),4)+P(corazon(448,764,1.9),'#f57fae',4)):abierta(j,L('M350 690L420 700',osc(j,.45),4)+P('M364 704H400V736L382 746L364 736Z',cla(j,.12),3)+L('M364 714H400',osc(j,.45),3)+C(382,722,3,p,0)+L('M352 816L410 824',osc(j,.45),4)+L('M404 680L398 836',p,2.5)+P(corazon(374,782,.6),'#f57fae',3))+dos(P('M400 614L380 640L402 672L424 640Z',cla(j,.15),4))}},
beisbol:{n:'Béisbol',v:(c,b)=>b?espaldaCh(c,elast(c)+T(448,734,5.4,'#fff'),'#fff8ef'):abierta(c,elast(c)+[700,736,772].map(y=>C(408,y,4,'#fff',0)).join(''),836,'#fff8ef')+T(500,706,1.9,'#ffe27a')+dos(L('M398 618C396 640 402 660 414 676',tinta(c),13)+L('M398 618C396 640 402 660 414 676','#fff',6))},
rebeca:{n:'Rebeca',v:(c,b)=>{const p=[[366,700],[390,730],[364,760],[388,790]].map(([x,y])=>flor(x,y,.8,'#fff')).join('');return b?espaldaCh(c,p+[[448,680],[420,740],[476,740],[448,800],[506,700],[530,730],[504,770],[534,800]].map(([x,y])=>flor(x,y,.8,'#fff')).join(''),c,848):abierta(c,p+[700,740,780].map(y=>C(409,y,4.5,'#fff',2)).join(''),846)}},
impermeable:{n:'Chubasquero',v:(c,b)=>b?espaldaCh(c,'',c,866)+P('M392 618C370 700 410 760 448 772C486 760 526 700 504 618C470 640 426 640 392 618Z',cla(c,.15)):abierta(c,P('M360 768H402V800H358Z',osc(c,.1),3)+[704,744].map(y=>L(`M396 ${y}H414`,tinta(c),7)).join('')+F('M378 660C380 700 374 730 366 750C366 720 370 690 368 660Z','#fff',.45),864)+dos(P('M400 612C380 624 378 650 398 676C410 668 418 656 420 640Z',cla(c,.15),4))},
};

/* ---------- pantalones y faldas ---------- */
const bajoP=(xo,y,xi=442)=>sim([448,800],[[410,800,390,800,362,800],[358,850,358,900,xo,y-12],[xo+20,y,xi-20,y,xi,y-6],[444,950,446,900,448,868]]);
const tirante=(c,b)=>dos(L(b?'M418 806C410 740 400 680 396 624':'M404 700C398 670 394 646 392 624',tinta(c),20)+L(b?'M418 806C410 740 400 680 396 624':'M404 700C398 670 394 646 392 624',c,11));
const babero=(c,b)=>tirante(c,b)+(b?'':P('M400 692H496L508 806H388Z',c)+P('M424 728H472V764L448 774L424 764Z',osc(c,.1),3)+dos(C(405,702,7,'#ffe27a',3)));
Object.assign(ABAJO,{
tenis:{n:'Falda tenis',soloNina:1,v:c=>P(cuadrosD,c)+recorte(cuadrosD,L('M318 866C400 906 496 906 578 866','#fff',7)+dos(L('M396 816L360 916M426 816L416 928M374 814L336 900',tinta(c),3.5,.7))+L('M360 806C400 818 496 818 536 806',osc(c,.15),16))+P(cuadrosD,'none',5,{l:tinta(c)})},
chandal:{n:'Chándal',v:(c,b)=>{const d=bajoP(362,1024,438);return P(d,c)+recorte(d,dos(L('M368 806L364 1020','#fff',5)+L('M379 806L375 1020','#fff',5)+F('M350 1000H446V1040H350Z',osc(c,.2)))+L('M360 806C400 816 496 816 536 806',osc(c,.2),18))+P(d,'none',5,{l:tinta(c)})+(b?'':L('M440 822V852M456 822V846','#fff',5))}},
cargo:{n:'Cargo',v:(c,b)=>{const d=bajoP(350,934,444);return P(d,c)+bolsillos(c,b)+dos(P('M346 862H392V908H346Z',cla(c,.1),4)+P('M343 856H395V874H343Z',c,4))+(b?'':L('M440 816V850M456 816V844','#fff',5))}},
campana:{n:'Campana',v:(c,b)=>{const d=sim([448,800],[[410,800,390,800,362,800],[362,870,382,920,340,1030],[370,1044,410,1044,440,1034],[432,960,444,910,448,868]]);return P(d,c)+recorte(d,dos(F('M330 1010C370 1026 410 1026 444 1016V1060H330Z',cla(c,.3))+flor(384,990,1,'#fff')+flor(406,960,.7,'#ffb3cf')))+P(d,'none',5,{l:tinta(c)})+bolsillos(c,b)}},
peto:{n:'Peto',v:(c,b)=>{const j=c;return P(vaq(1030),j)+dos(P('M357 1004C384 1010 414 1010 441 1008V1026C414 1032 384 1030 357 1022Z',cla(j,.3)))+bolsillos(j,b)},encima:(c,b)=>babero(c,b)},
});

/* ---------- vestidos ---------- */
const cuerpoV=b=>sim([448,b?634:658],[[420,b?634:658,408,640,404,621],[394,621,386,624,376,630],[378,690,370,740,366,780],[390,792,420,794,448,794]]);
const vuelo=(x,y)=>sim([448,776],[[420,776,390,774,366,770],[346,820,x+20,860,x,y-40],[x+16,y-22,x+34,y-18,x+46,y-22],[x+66,y-6,x+90,y-4,x+104,y-12],[x+124,y,430,y,448,y-6]]);
const vestido=(c,b,g,mg,x=276,y=944,falda=c)=>{const v=vuelo(x,y),t=cuerpoV(b);return brazos2(mg)+P(v,falda)+recorte(v,g+dos(L('M392 790L348 930M424 794L410 940',osc(falda,.35),4,.55)))+P(v,'none',5,{l:tinta(falda)})+P(t,c)};
const mAlita='M390 622C356 616 330 640 324 676C342 690 362 694 378 690Z';
const VESTIDO={nada:NADA,
flores:{n:'Flores',cubre:1,v:(c,b)=>{const fl=[[330,850,'#fff'],[380,830,'#ffe27a'],[430,870,'#fff'],[356,900,'#ffb3cf'],[400,914,'#fff'],[320,908,'#ffe27a'],[448,820,'#ffb3cf']].map(([x,y,k])=>flor(x,y,1.15,k,k==='#ffe27a'?'#fff':'#ffe27a')).join('');return vestido(c,b,dos(fl),P(mAlita,c))+[[410,690],[486,690],[448,734],[404,756],[492,756]].map(([x,y])=>flor(x,y,.8,'#fff')).join('')+L('M368 780C400 792 496 792 528 780',tinta(c),17)+L('M368 780C400 792 496 792 528 780',cla(c,.5),10)+cuelloR(b,c)+(b?lazoP(448,786,.5,cla(c,.5)):'')}},
fiesta:{n:'Fiesta',cubre:1,v:(c,b)=>vestido(c,b,dos(estrella(330,880,13,'#fff')+estrella(380,840,10,'#ffe27a')+estrella(410,900,13,'#fff')+estrella(360,916,9,'#ffe27a'))+L('M240 916C340 960 556 960 656 916','#fff',9,.7),P('M388 624C340 612 312 656 330 700C346 712 362 714 376 708L384 670Z',cla(c,.25))+L('M350 700C346 684 350 674 356 666M364 704C362 692 366 682 370 676',osc(c,.4),3),262,950,cla(c,.25))+estrella(448,712,17,'#fff')+L('M368 780C400 792 496 792 528 780',tinta(c),20)+L('M368 780C400 792 496 792 528 780','#ffe27a',12)+(b?lazoP(448,786,.7,'#ffe27a'):lazoP(500,784,.36,'#ffe27a'))+cuelloR(b,c)},
marinero:{n:'Marinero',cubre:1,v:(c,b)=>vestido('#fffaf2',b,L('M270 884C350 926 546 926 626 884','#fff',7),P(mCorta,'#fffaf2')+L('M326 690L376 716',c,8),296,932,c)+(b?P('M396 620C392 660 392 690 390 712H506C504 690 504 660 500 620C470 640 426 640 396 620Z',c)+L('M402 700H494','#fff',5):dos(P('M402 616C384 630 382 660 388 682L446 716L448 690C424 672 408 646 402 616Z',c)+L('M394 672L440 700','#fff',4))+lazoP(448,722,.44,'#e23b4e'))},
pichi:{n:'Pichi',v:(c,b)=>{const v=sim([448,782],[[420,782,400,780,374,776],[356,830,336,880,326,918],[370,938,410,940,448,940]]);return P(v,c)+recorte(v,L('M320 900C400 926 496 926 576 900',cla(c,.5),4).replace('/>',' stroke-dasharray="10 9"/>')+dos(L('M352 846C368 852 384 844 392 826',osc(c,.45),4))+L('M448 800V940',osc(c,.45),3))+P(v,'none',5,{l:tinta(c)})+babero(c,b)+L('M378 788C410 798 486 798 518 788',osc(c,.4),4)}},
};

/* ---------- calcetines y medias ---------- */
const pierna='M382 880C378 950 394 980 391 1040H434C432 980 440 950 438 880Z';
const calc=(y,c,g='',puñ=1)=>dos(recorte(pierna,F(`M370 ${y}H450V1050H370Z`,c)+g+F(`M428 ${y}H450V1050H430Z`,'#3a1028',.12)+(puñ?F(`M370 ${y}H450V${y+12}H370Z`,cla(c,.45))+L(`M370 ${y+12}H450`,tinta(c),2.5,.6):'')+L(`M370 ${y}H450`,tinta(c),4))+P(pierna,'none',5,{l:'#7a4a48'}));
const CALCETIN={nada:NADA,
tobillo:{n:'Tobilleros',v:c=>calc(990,c)},
rodilla:{n:'Hasta la rodilla',v:c=>calc(944,c)},
rayas:{n:'De rayas',v:c=>calc(944,c,[966,986,1006].map(y=>L(`M370 ${y}H450`,'#fff',9)).join(''))},
lunares:{n:'Leotardos lunares',v:c=>calc(870,c,[[392,930],[418,920],[404,950],[428,960],[396,976],[416,988],[402,1008],[424,1016]].map(([x,y])=>C(x,y,5,'#fff',0)).join(''),0)},
arcoiris:{n:'Leotardos arcoíris',v:c=>calc(870,c,[['#ff9fc4',870],['#ffd27a',934],['#fff3a0',960],['#a9e6b4',984],['#9fd4ff',1008],['#cdb6ff',1030]].map(([k,y])=>F(`M370 ${y}H450V1060H370Z`,k)).join(''),0)},
};

/* ---------- zapatos ---------- */
Object.assign(ZAPATOS,{
gordas:{n:'Zapas gordas',v:(c,b)=>dos(P('M388 1016C398 1004 428 1004 438 1016C446 1032 448 1044 446 1054H380C376 1044 380 1030 388 1016Z','#fff',5,{l:tinta(c)})+F('M384 1034C400 1026 426 1026 442 1034L444 1052H382Z',c)+F('M390 1018L404 1010V1030L386 1034Z',mix(c,'#ffe27a',.6))+(b?P('M402 1010H424V1034H402Z',c,3):L('M402 1020H426M400 1032H428','#fff',7))+P('M376 1050C400 1056 426 1056 450 1050C454 1066 446 1072 412 1072C380 1072 372 1066 376 1050Z','#fff',4,{l:tinta(c)})+L('M390 1056V1068M404 1058V1070M420 1058V1070M434 1057V1069',cla(c,.2),4))},
mocasines:{n:'Mocasines',v:(c,b,p)=>dos(P('M388 1030C386 1014 400 1018 414 1018C430 1018 442 1014 441 1034C446 1058 436 1066 414 1066C392 1066 382 1058 388 1030Z',c)+(b?L('M414 1022V1050',osc(c,.4),3):P('M396 1028C400 1020 430 1020 434 1028C434 1036 396 1036 396 1028Z',p,3)+P('M394 1040C404 1034 426 1034 436 1040V1050C426 1046 404 1046 394 1050Z',cla(c,.2),3)+F('M400 1056C408 1052 416 1054 420 1058Z','#fff',.7))+P('M382 1058C400 1064 428 1064 444 1058V1070H382Z',osc(c,.4),3))},
sandalias:{n:'Sandalias',v:(c,b,p)=>dos(P('M390 1030C390 1020 400 1024 414 1024C430 1024 438 1020 438 1032C444 1056 436 1062 414 1062C392 1062 384 1056 390 1030Z',p,4,{l:tintaPiel(p)})+L('M388 1050C400 1040 428 1040 440 1050M390 1024C402 1032 426 1032 438 1024',tinta(c),13)+L('M388 1050C400 1040 428 1040 440 1050M390 1024C402 1032 426 1032 438 1024',c,7)+(b?'':flor(414,1044,.8,'#fff'))+P('M382 1060C400 1064 428 1064 444 1060V1069H382Z',osc(c,.15),3))},
botines:{n:'Botines',v:(c,b)=>dos(P('M386 992C400 998 426 998 440 992L439 1030C446 1056 438 1066 414 1066C388 1066 380 1056 388 1030Z',c)+(b?L('M414 1000V1050',osc(c,.45),4):L('M402 1010H426M402 1024H426M400 1038H428',cla(c,.55),5))+P('M381 1056C400 1062 428 1062 444 1056V1069H381Z',osc(c,.45),3))},
});

/* ---------- cabeza ---------- */
const copa=(y=262)=>sim([448,66],[[330,62,222,130,212,y],[300,y-34,380,y-42,448,y-42]]);
const gomaD='M206 232C300 188 596 188 690 232L698 288C596 240 300 240 198 288Z';
const arco='M240 262C268 92 628 92 656 262';
Object.assign(EXTRA,{
diadema:{n:'Diadema',f:c=>L(arco,tinta(c),32)+L(arco,c,23)+lazoP(448,118,.62,cla(c,.12)),b:c=>L(arco,tinta(c),32)+L(arco,c,23)},
gorro:{n:'Gorro de lana',f:c=>gorro(c),b:c=>gorro(c)},
gorra:{n:'Gorra',f:c=>gorra(c)+P('M258 244C300 186 596 186 638 244C650 296 560 310 448 304C336 310 246 296 258 244Z',osc(c,.1))+L('M282 262C330 222 566 222 614 262',osc(c,.4),3,.7)+T(448,160,3.6,'#fff'),b:c=>gorra(c)+P('M372 224C376 160 520 160 524 224Z',osc(c,.55))+L('M366 232C410 224 486 224 530 232',cla(c,.2),13)},
boina:{n:'Boina',f:c=>boina(c),b:c=>espejo(boina(c))},
pescador:{n:'Pescador',f:c=>pescador(c),b:c=>pescador(c)},
gato:{n:'Orejas de gato',f:c=>L(arco,tinta(c),18)+L(arco,c,10)+dos(P('M262 196C244 140 246 82 262 40C308 58 352 92 374 128Z',c)+P('M276 170C266 134 266 104 272 78C300 90 328 112 344 130Z','#ffb3cf',3)),b:c=>L(arco,tinta(c),18)+L(arco,c,10)+dos(P('M262 196C244 140 246 82 262 40C308 58 352 92 374 128Z',c))},
cascos:{n:'Cascos',f:c=>cascos(c),b:c=>cascos(c)},
});
function gorro(c){return C(448,46,44,cla(c,.45),5)+[[424,30],[452,22],[474,44],[440,56],[462,68]].map(([x,y])=>L(`M${x-7} ${y}L${x+7} ${y+5}`,osc(c,.2),4,.5)).join('')+P(copa(),c)+dos(L('M300 216C304 160 336 110 380 84M366 206C368 160 388 116 416 88',osc(c,.35),5,.6)+F('M250 214C256 164 288 122 330 100C300 136 286 170 282 206Z',cla(c,.4),.6))+L('M448 204V90',osc(c,.35),5,.6)+P(gomaD,cla(c,.15))+[240,280,320,364,406,448,490,532,576,616,656].map(x=>{const k=((x-448)/242)**2*34;return L(`M${x} ${212+k}V${236+k*1.1}`,osc(c,.35),4,.6)}).join('')}
function gorra(c){return P(copa(272),c)+dos(L('M330 236C330 160 372 100 440 74',osc(c,.35),4,.7)+F('M244 226C250 170 284 122 330 98C300 136 286 176 284 214Z',cla(c,.4),.6))+E(448,68,18,9,osc(c,.15))}
function boina(c){return P('M210 210C150 130 250 48 430 44C620 36 740 110 700 196C676 238 580 210 470 214C360 218 250 250 210 210Z',c)+F('M250 160C262 110 330 82 410 76C350 100 310 124 290 164C276 156 262 154 250 160Z',cla(c,.4),.7)+L('M436 46C434 34 440 24 450 18',tinta(c),12)+L('M230 214C320 226 560 190 690 200',osc(c,.4),4,.6)}
function pescador(c){return P('M236 220C250 150 268 100 290 74C340 48 556 48 606 74C628 100 646 150 660 220Z',c)+L('M294 82C350 104 546 104 602 82',osc(c,.35),4,.7)+P('M238 194C320 172 576 172 658 194C690 220 716 260 730 300C610 252 286 252 166 300C180 260 206 220 238 194Z',cla(c,.12))+L('M200 268C300 224 596 224 696 268M218 240C310 202 586 202 678 240',osc(c,.35),3,.6)+dos(flor(330,140,1.5,'#fff'))+flor(448,146,1.5,'#fff')}
function cascos(c){const a='M226 390C196 30 700 30 670 390';return L(a,tinta(c),36)+L(a,c,26)+L('M270 210C300 120 380 84 440 80',cla(c,.5),6,.7)+dos(P('M206 366C250 350 268 372 268 432C268 492 250 512 206 498C188 480 188 384 206 366Z',c)+P('M200 384C216 380 224 396 224 432C224 468 216 484 200 480C190 466 190 398 200 384Z',cla(c,.5),4))}

/* ---------- gafas ---------- */
const montura=(l,c,tin,op)=>dos(`<path d="${l}" fill="${tin}" fill-opacity="${op}" stroke="${tinta(c)}" stroke-width="18" stroke-linejoin="round"/><path d="${l}" fill="none" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>`+L('M318 392L340 368M326 412L364 370','#fff',7,.55))+L('M424 398C436 386 460 386 472 398',tinta(c),17)+L('M424 398C436 386 460 386 472 398',c,9);
const est=(x,y,k)=>'M'+PUNTAS.split(' ').map(q=>{const[a,b]=q.split(',').map(Number);return`${x+a*k} ${y+b*k}`}).join('L')+'Z';
const GAFAS={nada:NADA,
redondas:{n:'Redondas',f:c=>montura('M285 410A69 69 0 0 1 423 410A69 69 0 0 1 285 410Z',c,'#fff',.14)},
gatas:{n:'Ojo de gato',f:c=>montura('M264 356C310 350 400 352 420 372C432 420 410 470 356 472C300 472 284 420 264 356Z',c,'#fff',.14)},
sol:{n:'De sol',f:c=>montura('M280 366C320 354 390 354 424 368C432 430 406 468 352 468C298 468 276 430 280 366Z',c,'#33243a',.88)},
estrella:{n:'Estrella',f:c=>montura(est(354,414,8.6),c,'#5a3560',.82)},
corazon:{n:'Corazón',f:c=>montura(corazon(354,408,3.7),c,'#b3264f',.8)},
};
for(const k in GAFAS)GAFAS[k].b??=()=>'';

/* ---------- joyas ---------- */
const pend=g=>dos(g),PENDIENTE={nada:NADA,
bolita:{n:'Bolitas',f:c=>pend(C(252,482,10,c)+C(249,479,3,'#fff',0))},
estrella:{n:'Estrellas',f:c=>pend(C(252,480,6,c,3)+L('M252 486V500',tinta(c),3)+T(252,518,2,c))},
perla:{n:'Perlas',f:c=>pend(C(252,478,5,c,3)+C(252,500,13,'#fff6ea',4,'#a08a8a')+C(248,496,4,'#fff',0))},
aro:{n:'Aros',f:c=>pend(`<circle cx="252" cy="500" r="19" fill="none" stroke="${tinta(c)}" stroke-width="11"/><circle cx="252" cy="500" r="19" fill="none" stroke="${c}" stroke-width="5"/>`)},
corazon:{n:'Corazones',f:c=>pend(C(252,480,5,c,3)+P(corazon(252,506,1),c,3))},
};
const cadena='M410 636C416 690 480 690 486 636';
const COLLAR={nada:NADA,
corazon:{n:'Corazón',f:c=>L(cadena,tinta(c),7)+L(cadena,c,3.5)+P(corazon(448,690,1),'#e5396f',3)},
perlas:{n:'Perlas',f:()=>[...Array(9)].map((_,i)=>{const t=i/8,u=1-t;return C(410*u**3+3*416*u*u*t+3*480*u*t*t+486*t**3,636*(u**3+t**3)+3*690*(u*u*t+u*t*t),7.5,'#fff6ea',3,'#a08a8a')}).join('')},
amistad:{n:'Colores',f:()=>[...Array(11)].map((_,i)=>{const t=i/10,u=1-t;return C(410*u**3+3*416*u*u*t+3*480*u*t*t+486*t**3,636*(u**3+t**3)+3*690*(u*u*t+u*t*t),6.5,['#e23b4e','#f7a835','#ffe27a','#4fae62','#3f9fe0','#8a5cc2'][i%6],2.5)}).join('')},
bufanda:{n:'Bufanda',f:c=>P('M470 660C480 720 478 770 470 812H512C520 760 514 700 504 652Z',c)+L('M474 780H514M476 756H516','#fff',7)+P('M378 628C400 612 496 612 518 628C526 656 510 676 448 678C386 676 370 656 378 628Z',c)+L('M390 648C420 664 476 664 506 648',osc(c,.35),5,.7)},
};
for(const o of[PENDIENTE,COLLAR])for(const k in o)o[k].b??=()=>'';
COLLAR.bufanda.b=c=>P('M378 628C400 612 496 612 518 628C526 656 510 676 448 678C386 676 370 656 378 628Z',c)+L('M390 648C420 664 476 664 506 648',osc(c,.35),5,.7);

/* ---------- espalda: a = detrás del cuerpo (de frente), f = delante, e = de espaldas ---------- */
const pluma=(c)=>dos(P('M400 690C340 560 220 510 96 540C92 580 104 606 124 624C112 640 116 668 144 684C134 704 150 730 182 738C182 760 208 776 240 770C300 780 370 750 400 720Z',c)+L('M124 624C180 618 230 630 270 656M144 684C190 674 240 680 280 700M182 738C220 722 260 718 300 726',osc(c,.4),5,.6));
const maripo=(c)=>dos(P('M410 700C360 560 230 480 110 520C80 600 130 700 240 716C170 740 150 810 190 860C270 880 370 800 410 730Z',c)+P('M380 670C330 580 240 530 156 552C146 606 180 664 260 684Z',cla(c,.45),3)+P('M370 736C310 732 230 760 212 828C270 836 340 796 370 736Z',cla(c,.45),3)+C(150,540,0,c,0)+C(210,600,14,'#fff',0)+C(262,632,9,'#fff',0)+C(256,794,10,'#fff',0));
const corr=(d,c)=>L(d,tinta(c),19)+L(d,c,11);
const ESPALDA={nada:{...NADA,a:()=>'',e:()=>''},
mochila:{n:'Mochila',a:c=>P('M352 660C360 640 536 640 544 660L560 830H336Z',osc(c,.15)),f:c=>dos(corr('M396 626C378 680 372 740 366 790',c)+P('M366 700H392V716H366Z','#ffe27a',3)),
  e:c=>P('M352 690C352 630 544 630 544 690L556 836C530 852 366 852 340 836Z',c)+L('M424 648C424 624 472 624 472 648',tinta(c),12)+P('M372 756C400 748 496 748 524 756L530 830C500 840 396 840 366 830Z',cla(c,.15),4)+L('M372 720C420 706 476 706 524 720',osc(c,.4),5)+P(corazon(448,792,1.5),'#fff',4,{l:tinta(c)})},
bolso:{n:'Bolso',a:()=>'',f:c=>corr('M400 626C440 700 500 760 540 800',c)+bolsoG(c),e:c=>espejo(corr('M400 626C440 700 500 760 540 800',c)+bolsoG(c,1))},
alas:{n:'Alas de plumas',a:pluma,f:()=>'',e:pluma},
mariposa:{n:'Alas de mariposa',a:maripo,f:()=>'',e:maripo},
};
function bolsoG(c,l){return P('M508 796H600L608 872C580 882 528 882 500 872Z',c)+(l?'':P('M506 794H602L592 836C570 846 538 846 516 836Z',cla(c,.2),4)+T(554,838,1.5,'#ffe27a'))}

const PIEZAS={pelo:PELO,flequillo:FLEQUILLO,cara:CARA,arriba:ARRIBA,chaqueta:CHAQUETA,abajo:ABAJO,vestido:VESTIDO,calcetin:CALCETIN,zapatos:ZAPATOS,extra:EXTRA,gafas:GAFAS,pendiente:PENDIENTE,collar:COLLAR,espalda:ESPALDA};

/* ---------- montaje por capas ---------- */
function capas(k,b,sway){
  if(k.edad==='bebe')return capasBebe(k,b,sway);
  equipo={n:k.num??10,c2:k.c2||'#ffffff'};rasgo=k;cabeza=cual('forma',k).d;
  delante=bailando&&!b?[]:null;
  const mk=t=>k[t]&&k[t][0]!=='nada'?PIEZAS[t][k[t][0]].f(k[t][1],k.cara[0]):'';
  const [h,hc]=k.pelo,H=PELO[h],p=k.piel,X=t=>PIEZAS[t][k[t][0]],v=(t,q=p)=>X(t).v(k[t][1],b,q),z=(t,c='f')=>X(t)[c](k[t][1]);
  const w=g=>`<g${sway?' class="sway"':''}>${g}</g>`,V=X('vestido');
  conCalcetin=k.calcetin[0]!=='nada';sinMangas=k.chaqueta[0]!=='nada';
  const fl=H.sinFlequillo?'':FLEQUILLO[k.flequillo[0]].f(hc),d=b?'b':'f';
  const zap=v('zapatos',conCalcetin?k.calcetin[1]:p);
  const bajo=V.nada?zap+v('abajo'):zap;
  const bz=CUERPO.brazos(p)+(b?'':mk('pulsera'));// antes que la ropa: las mangas van encima
  const alto=V.cubre?v('vestido'):v('arriba')+(V.nada?(X('abajo').encima?.(k.abajo[1],b)||''):v('vestido'));
  // Sentado: se acortan las piernas y suben los pies
  const pies=k.sentado==='rampa'?G('translate(448 822) rotate(46) scale(1 .86) translate(-448 -822)',CUERPO.piernas(p)+v('calcetin')+bajo):k.sentado?G('translate(0 307.8) scale(1 .62)',CUERPO.piernas(p)+v('calcetin'))+G('translate(0 -96)',zap)+(V.nada?G('translate(0 307.8) scale(1 .62)',v('abajo')):''):CUERPO.piernas(p)+v('calcetin')+bajo;
  // Cuerpo a medida: ancho, y piernas más cortas o más largas (todo lo de arriba sube o baja con ellas)
  const an=k.anc||1,pi=k.sentado?1:k.pie||1,dy=Math.round(-200*(pi-1)),A=g=>an===1?g:G(`translate(${448*(1-an)} 0) scale(${an} 1)`,g),U=g=>dy?G(`translate(0 ${dy})`,g):g;
  const piesA=A(pi===1?pies:G(`translate(0 ${1050*(1-pi)}) scale(1 ${pi})`,pies)),cuerpo=bz+CUERPO.cuello(p)+alto+v('chaqueta')+(k.collar[0]==='nada'?'':z('collar',d)),cu=A(cuerpo);
  conCalcetin=sinMangas=false;
  const brazosD=delante?U(A(delante.join(''))):'';delante=null;
  const alas=/alas|mariposa/.test(k.espalda[0]);
  return (k.sentado?'':`<ellipse cx="448" cy="1056" rx="130" ry="24" fill="#3a1028" opacity=".2"/>`)+(b
   ?piesA+U(cu+(alas?z('espalda','e'):'')+CUERPO.orejas(p,1)+CUERPO.cabeza(p)+w(H.b(hc,p)+z('extra','b'))+(alas?'':z('espalda','e')))
   :U(z('espalda','a')+w(H.t(hc)))+piesA+U(cu+z('espalda')+(H.m?w(H.m(hc)):'')+CUERPO.orejas(p)+CUERPO.cabeza(p)+mk('sombra')+CARA[k.cara[0]].f(k.cara[1],hc,p)+mk('colorete')+mk('labios')+cual('marca',k)[1](p)+mk('barba')+mk('pintura')+w(H.f(hc,p,fl))+z('gafas')+w(z('extra')+z('pendiente'))))+brazosD;
}
function personaje(k,b,sway){if(k.edad==='bebe')return`<svg viewBox="110 340 676 760" role="img" aria-label="Bebé">${capasBebe(k,b,sway)}</svg>`;const a=k.alt||1,q=Math.max(0,1072*(a-1)+200*((k.pie||1)-1)*a);return`<svg viewBox="60 ${-10-q} 776 ${1100+q}" role="img" aria-label="Personaje ${b?'de espaldas':'de frente'}">${a===1?capas(k,b,sway):G(`translate(${448*(1-a)} ${1062*(1-a)}) scale(${a})`,capas(k,b,sway))}</svg>`}
const MARCO={pelo:'90 10 716 840',flequillo:'200 80 496 540',cara:'270 270 356 340',arriba:'250 590 396 280',chaqueta:'250 590 396 290',abajo:'270 660 356 390',vestido:'240 590 416 380',calcetin:'350 850 196 220',zapatos:'350 950 196 130',extra:'150 -10 596 540',gafas:'240 290 416 240',pendiente:'190 440 130 130',collar:'350 590 196 236',espalda:'80 490 736 400'};
function miniatura(t,id,c,k){
  equipo={n:k.num??10,c2:k.c2||'#ffffff'};rasgo=k;cabeza=cual('forma',k).d;
  const Z=PIEZAS[t][id],p=k.piel,cab=CUERPO.orejas(p)+CUERPO.cabeza(p);let g;
  if(Z.nada)return`<svg viewBox="0 0 100 100" aria-hidden="true">${L('M32 32L68 68M68 32L32 68','#d9bfae',9)}</svg>`;
  if(t==='pelo')g=Z.t(c)+(Z.m?Z.m(c):'')+cab+Z.f(c,p,Z.sinFlequillo?'':FLEQUILLO[k.flequillo[0]].f(c));
  else if(t==='flequillo')g=cab+conRaya(k.pelo[1],p,Z.f(k.pelo[1]));
  else if(t==='cara')g=CUERPO.cabeza(p)+Z.f(c,k.pelo[1],p);
  else if(t==='sombra')g=CUERPO.cabeza(p)+Z.f(c)+CARA[k.cara[0]].f(k.cara[1],k.pelo[1],p);
  else if(t==='labios'||t==='colorete'||t==='pintura'||t==='barba')g=CUERPO.cabeza(p)+CARA[k.cara[0]].f(k.cara[1],k.pelo[1],p)+Z.f(c,k.cara[0]);
  else if(t==='pulsera')g=CUERPO.brazos(p)+Z.f(c);
  else if(t==='espalda')g=Z.e(c);
  else if(t==='calcetin')g=CUERPO.piernas(p)+Z.v(c);
  else if(Z.f)g=Z.f(c);
  else g=Z.v(c,false,p)+(Z.encima?Z.encima(c,false):'');
  return`<svg viewBox="${MARCO[t]}" aria-hidden="true">${g}</svg>`;
}
