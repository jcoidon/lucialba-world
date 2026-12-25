// El bebé: sentado de frente, por capas (bebe-datos.js), con su cuna, trona, biberón y sonajero.
// Se dibuja en un lienzo propio de 1024 (eje x=512, suelo y=925) y `enSuelo` lo lleva al de los demás (eje x=448, suelo y=1062).
EDADES.bebe=['Bebé','Bebé',.32,1.55];FRASE_EDAD.bebe=['¡Gu, gu!','¡A-gú!','¡Ta-ta!','¡Ba, ba, ba!','¡Ajo!'];
const BR=BEBE_ESQUEMA.ranuras, CT='#7b4a3c', PASTEL=BEBE_ESQUEMA.paletas.pastel, VIVOS=BEBE_ESQUEMA.paletas.vivos;
const dosB=g=>g+`<g transform="matrix(-1 0 0 1 1024 0)">${g}</g>`;
const brazosB=g=>bailando?`<g class="bzI">${g}</g><g transform="matrix(-1 0 0 1 1024 0)"><g class="bzD">${g}</g></g>`:dosB(g);
const simB=(p,l)=>{const q=[p,...l.map(s=>[s[4],s[5]])];let r=`M${p}`+l.map(s=>'C'+s).join('');for(let i=l.length-1;i>=0;i--){const s=l[i];r+=`C${1024-s[2]} ${s[3]} ${1024-s[0]} ${s[1]} ${1024-q[i][0]} ${q[i][1]}`}return r+'Z'};
// Una pieza tintable: base de color, sombras y brillos translúcidos, y contorno fijo
const tinte=(d,c,{s='',l='',g='',w=5.5,ct=CT,cl='#fff'}={})=>`<path class="tinte" d="${d}" fill="${c}"/>`+(s||l||g?recorte(d,g+(s?F(s,'#6b2a3a',.13):'')+(l?F(l,cl,cl==='#fff'?.42:.75):'')):'')+P(d,'none',w,{l:ct});
const pliegue=(d,w=3.5,o=.6)=>L(d,CT,w,o);
/* ---------- estampados ---------- */
const palido=c=>{const h=hex(c);return[1,3,5].reduce((a,i)=>a+parseInt(h.slice(i,i+2),16),0)>705};
function estampa(id,c,x0,y0,x1,y1){
  if(!id||id==='liso')return'';const t=palido(c)?'#f5a9c0':'#fffdf4';let g='';
  if(id==='rayas'){for(let y=y0+12;y<y1;y+=30)g+=L(`M${x0} ${y}Q${(x0+x1)/2} ${y+14} ${x1} ${y}`,t,10,.85);return g}
  let f=0;for(let y=y0+14;y<y1;y+=34,f++)for(let x=x0+12+f%2*24;x<x1;x+=48)
    g+=id==='lunares'?C(x,y,7.5,t,0):id==='corazones'?F(corazon(x,y,.75),t):id==='lunas'?G(`translate(${x} ${y}) rotate(${f*25}) scale(.8)`,F('M0-14A14 14 0 1 0 13 7A11 11 0 1 1 0-14Z',t)):G(`translate(${x} ${y}) rotate(${(x+y)%40-20}) scale(1.05)`,`<polygon points="${PUNTAS}" fill="${t}"/>`);
  return g}
/* ---------- z-10 y z-100: mantita ---------- */
const MANTA_ROLLO='M650 768C676 746 700 734 726 738C752 742 768 756 798 762C826 766 850 768 870 782C884 792 890 804 888 822C882 828 882 832 888 838C896 850 894 862 884 866L776 898C746 902 716 886 690 862Z';
const ondas=(x0,y0,x1,y1,n,h)=>{let d='';const a=(x1-x0)/n,b=(y1-y0)/n;for(let i=0;i<n;i++)d+=`q${(a/2-b/a*h).toFixed(1)} ${(b/2+h).toFixed(1)} ${a.toFixed(1)} ${b.toFixed(1)}`;return d};
const MANTA_SUELO='M292 838C420 816 604 816 732 838C764 868 786 900 796 928'+ondas(796,928,228,928,15,16)+'C238 900 260 868 292 838Z';
const MANTAB={nada:()=>'',
enrollada:(c,e)=>tinte(MANTA_ROLLO,c,{g:estampa(e,c,660,740,890,900),s:'M650 768L700 780C706 820 716 856 760 892L776 910L660 900ZM764 800C800 790 830 786 860 790C830 800 800 806 764 800Z',l:'M684 756C704 744 726 744 746 752C730 762 706 764 684 756ZM740 812C752 806 764 808 768 816C758 824 744 824 740 812Z'})
 // El canto enrollado, con su puntilla
 +tinte('M758 872C750 842 762 824 790 812C818 800 846 806 872 800C886 802 890 812 888 822C876 836 868 832 862 842C872 846 884 836 890 844C896 856 892 864 882 866L776 898C766 894 760 884 758 872Z',c,{w:4,s:'M776 880C770 852 784 838 806 830C830 822 856 820 876 808L880 826C850 842 820 836 800 850C820 858 850 846 884 842V852C850 862 810 876 776 880Z'})
 +pliegue('M784 878C776 858 786 846 808 840C826 834 842 830 858 822M800 866C822 862 850 850 880 848')+L('M764 866'+ondas(764,866,790,820,4,-5)+ondas(790,820,868,800,6,6),CT,3,.55)+pliegue('M740 800C756 796 776 792 788 790M724 838C720 850 724 862 732 870',3,.45),
extendida:(c,e)=>tinte(MANTA_SUELO,c,{g:estampa(e,c,220,820,800,940),s:'M228 928C400 906 624 906 796 928V960H228Z',l:'M306 846C400 830 470 828 520 828C460 840 380 848 310 862Z'})+pliegue('M250 916C420 896 604 896 774 916',3,.45)};
const TAPA='M322 800C360 772 430 764 512 764C594 764 664 772 702 800C734 826 746 880 744 922'+ondas(744,922,280,922,14,13)+'C278 880 290 826 322 800Z';
const mantaDelante=(c,e)=>tinte(TAPA,c,{g:estampa(e,c,280,800,744,940),s:'M270 894C420 876 604 876 754 894V950H270ZM430 812C452 846 452 886 436 924H470C480 880 470 840 452 806ZM594 812C572 846 572 886 588 924H554C544 880 554 840 572 806Z',l:'M322 836C340 818 372 812 396 816C372 832 340 848 316 872C312 856 314 846 322 836ZM628 816C652 812 680 820 696 838C676 834 650 830 628 816Z'})
 +tinte('M330 786C390 752 634 752 694 786C708 794 710 808 700 816C640 786 384 786 324 816C314 808 316 794 330 786Z',cla(c,.55),{w:5});
/* ---------- z-20: cuerpo ---------- */
const TORSO=simB([512,556],[[470,556,424,562,408,592],[412,640,402,670,401,706],[400,764,420,806,446,836],[456,868,480,884,512,884]]),
 PIERNA='M414 770C356 758 306 784 305 828C305 864 326 888 352 900L436 884C454 862 456 826 446 806C440 790 430 778 414 770Z',
 BRAZO='M446 568C404 560 372 598 356 648C336 690 332 730 346 752C352 764 360 770 368 772L412 752C404 732 405 712 409 692C411 668 411 644 412 620C418 600 430 584 446 568Z',
 MANO='M364 768C364 784 372 797 381 798C387 800 392 799 396 796C402 801 410 799 414 794C421 794 425 787 424 778C434 776 441 769 434 762C428 758 425 753 420 748C411 739 398 738 386 743C373 747 364 756 364 768Z',
 PIE='M352 872C358 858 380 854 398 855C424 855 446 868 450 890C454 914 440 930 414 930C392 931 366 930 354 918C344 906 345 886 352 872Z';
const tonos=p=>({ct:tintaPiel(p),s:mix(p,'#cf5a4a',.27),l:cla(p,.45),r:'#f4716f'});
const carne=(d,p,s='',l='',w=5.5,x='')=>{const t=tonos(p);return F(d,p)+recorte(d,(s?F(s,t.s,.55):'')+(l?F(l,t.l,.7):'')+x)+P(d,'none',w,{l:t.ct})};
const mancha=(x,y,a,b,o=.4)=>{const g='m'+(++uid);return`<radialGradient id="${g}"><stop stop-color="#f4716f" stop-opacity="${o}"/><stop offset="1" stop-color="#f4716f" stop-opacity="0"/></radialGradient><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${g})"/>`};
const piernasB=p=>dosB(carne(PIERNA,p,'M305 846C322 880 350 884 380 860C404 842 432 838 460 846V910H300ZM446 806C430 800 418 812 412 838L450 850Z','M322 800C332 786 350 778 368 778C350 790 338 802 332 820C324 818 320 810 322 800Z',5.5,mancha(330,826,36,34))+L('M372 806C392 811 408 824 414 840M414 806C412 816 408 822 404 827',tonos(p).ct,3.5,.75));
const pieB=(p,dedos)=>dosB((dedos?[[368,862,11],[385,853,10.5],[402,850,10.5],[418,853,10],[433,861,9]].map(([x,y,r])=>C(x,y,r,p,5,tonos(p).ct)).join(''):'')+carne(PIE,p,'M346 906C370 926 420 926 454 896V940H340Z','',5.5,mancha(398,900,34,24,.45))+(dedos?[[368,862,8.5],[385,853,8],[402,850,8],[418,853,7.5],[433,861,6.5]].map(([x,y,r])=>C(x,y,r,p,0)).join(''):''));
const tripa=(p,b)=>carne(TORSO,p,'M400 700C404 790 440 850 512 850C584 850 620 790 624 700V900H400ZM460 556C480 590 544 590 564 556V540H460Z','M450 650C462 632 490 626 512 630C484 640 466 656 458 680C450 676 446 664 450 650Z')+(b?'':L('M512 742V752',tonos(p).ct,5,.7)+L('M448 640C458 650 474 652 484 646M540 646C550 652 566 650 576 640',tonos(p).ct,3,.35));
const brazoP=p=>carne(BRAZO,p,'M412 640C408 700 384 720 344 742L370 780L420 760Z','M362 660C368 640 378 622 392 612C384 640 370 670 362 700C354 690 356 674 362 660Z')+L('M374 682C388 682 399 688 404 698',tonos(p).ct,3.5,.7);
const manoP=p=>carne(MANO,p,'M366 776C384 790 410 788 430 772V804H366Z','',5)+L('M383 774C385 784 389 792 396 796M401 771C403 781 408 790 414 794M416 766C418 772 421 776 424 778',tonos(p).ct,3.2,.85);
/* ---------- z-30: pañal ---------- */
const PANAL_D=simB([512,790],[[474,792,430,784,406,764],[402,784,408,800,420,810],[448,822,456,852,448,882],[466,891,490,893,512,893]]);
const cuerpoPanal=(c,e)=>tinte(PANAL_D,c,{g:estampa(e,c,400,770,626,900),s:'M440 860C470 884 554 884 584 860V900H440ZM406 764C440 790 584 790 618 764V778C580 802 444 802 406 780Z',l:'M462 812C482 818 510 820 530 818C510 830 478 832 464 826Z'})+dosB(pliegue('M420 816C444 826 450 852 444 876',3,.5));
const PANALB={clasico:(c,e,b)=>cuerpoPanal(c,e)+(b?'':dosB(P('M410 778L442 788C448 790 448 806 440 808L418 802C410 796 408 786 410 778Z','#fff',4,{l:CT}))),
braguita:(c,e)=>cuerpoPanal(c,e)+L('M408 772C450 798 574 798 616 772',CT,15)+L('M408 772C450 798 574 798 616 772',cla(c,.6),8)+dosB(L('M420 812C448 824 454 852 448 880',CT,13)+L('M420 812C448 824 454 852 448 880',cla(c,.6),7)),
volantes:(c,e)=>cuerpoPanal(c,e)+[816,842,868].map((y,i)=>{const a=436+i*8,z=1024-a;return P(`M${a} ${y}Q512 ${y+14} ${z} ${y}L${z+2} ${y+14}`+ondas(z+2,y+14,a-2,y+14,7,9)+'Z','#fffdf6',3.5,{l:CT})}).join('')};
/* ---------- z-40: ropita. cuerpo (debajo de los brazos), manga y detalles fijos ---------- */
const CAMISA=simB([512,604],[[482,604,462,588,457,556],[440,558,408,564,402,590],[404,625,402,655,401,692],[396,738,406,768,430,788],[448,802,458,820,470,834],[486,838,500,838,512,838]]),
 MONO=simB([512,604],[[482,604,462,588,457,556],[440,558,408,564,402,590],[404,625,402,655,401,692],[396,738,400,772,420,796],[442,818,448,850,444,884],[466,894,490,896,512,896]]),
 PERNIL='M416 766C354 754 301 782 301 828C301 862 320 886 341 898C338 878 344 858 360 848C384 834 424 838 444 858C456 838 456 818 448 800C440 784 430 772 416 766Z',
 MANGAC='M456 556C420 558 398 572 384 592C370 608 356 622 347 633C362 652 384 668 410 675C411 650 414 626 420 606C430 588 446 572 456 556Z',
 MANGAL='M456 556C420 556 388 578 370 612C348 652 326 700 336 738C340 752 348 762 356 766C364 750 386 738 414 744C406 730 407 712 412 692C418 670 418 640 422 610C432 588 446 572 456 556Z';
const sombraC='M400 700C404 780 450 800 512 800C574 800 620 780 624 700V900H400ZM404 600C420 650 412 700 400 740L396 600Z',luzC='M446 640C462 624 486 622 506 628C480 640 462 660 454 690C444 680 440 656 446 640Z';
const cuelloB=(c,b)=>L(b?'M459 562C480 576 544 576 565 562':'M459 562C466 604 558 604 565 562',CT,19)+L(b?'M459 562C480 576 544 576 565 562':'M459 562C466 604 558 604 565 562',c,9.5);
const mangaCorta=(c,e)=>tinte(MANGAC,c,{g:estampa(e,c,340,560,460,680),s:'M424 590C412 620 410 650 412 680L392 672C396 640 402 610 424 590Z',l:'M384 606C396 590 410 580 426 574C414 590 398 606 388 624Z'})+pliegue('M360 626C374 642 392 654 411 660',3.2);
const mangaLarga=(c,e)=>tinte(MANGAL,c,{g:estampa(e,c,330,560,460,770),s:'M424 600C416 660 404 700 384 720C370 732 350 742 338 744L356 770L420 750Z',l:'M368 640C376 620 390 604 406 594C392 620 376 650 364 686C358 672 360 656 368 640Z'})+L('M343 744C360 730 386 726 408 732',CT,3.2,.7);
const boton=(x,y,r=6.5)=>C(x,y,r,'#fffdf6',3.2,CT)+C(x-1.5,y-1.5,1.8,'#e3cdbb',0);
const perniles=(c,e)=>dosB(tinte(PERNIL,c,{g:estampa(e,c,300,760,460,900),s:'M301 846C316 872 340 860 356 842C390 822 430 826 460 846V900H300Z',l:'M320 804C330 788 348 778 368 776C350 790 338 806 330 824C322 820 318 812 320 804Z'})+pliegue('M376 800C396 806 410 816 418 830',3.2,.5));
const mono_=(c,e)=>perniles(c,e)+tinte(MONO,c,{g:estampa(e,c,396,600,630,900),s:sombraC.replace(/800/g,'850')+'M440 860H584V900H440Z',l:luzC})+pliegue('M470 690C490 684 530 684 548 688',3,.4);
const FALDA='M436 700C390 736 330 800 312 852'+ondas(312,852,712,852,10,16)+'C694 800 634 736 588 700C540 710 484 710 436 700Z';
const ROPAB={
body:{f:(c,e,b)=>tinte('M442 878C450 862 454 842 470 830C490 826 534 826 554 830C570 842 574 862 582 878C578 885 566 883 560 878C556 862 550 852 540 850C522 846 502 846 484 850C474 852 468 862 464 878C458 883 446 885 442 878Z',cla(c,.1),{w:4.5})
  +tinte(CAMISA,c,{g:estampa(e,c,396,600,630,840),s:sombraC,l:luzC})+dosB(pliegue('M408 764C424 790 446 806 460 832',3.2,.55))+pliegue('M470 690C490 684 530 684 548 688',3,.45)+cuelloB(c,b)+(b?'':dosB(pliegue('M446 566C442 586 430 602 415 612',4,.8))),
  m:mangaCorta,d:b=>b?'':[480,512,544].map(x=>boton(x,839,5.5)).join('')},
pelele:{f:(c,e,b)=>mono_(c,e)+(b?cuelloB('#fffdf6',b):dosB(P('M512 594C490 594 470 584 458 560C444 574 440 592 446 608C470 622 500 618 512 602Z','#fffdf6',4.5,{l:CT}))),m:mangaLarga,d:b=>b?'':L('M512 606V876',CT,3.2,.5)+[640,684,728,772,816].map(y=>boton(512,y)).join('')},
pijama:{f:(c,e,b)=>mono_(c,e)+cuelloB(cla(c,.6),b)+dosB(L('M345 892C342 872 350 858 364 850C388 838 420 842 440 860',CT,17)+L('M345 892C342 872 350 858 364 850C388 838 420 842 440 860',cla(c,.6),9)),
  m:(c,e)=>mangaLarga(c,e)+L('M350 756C364 742 388 736 410 740',CT,17)+L('M350 756C364 742 388 736 410 740',cla(c,.6),9),
  d:b=>b?'':P('M476 640H548C552 670 540 690 512 700C484 690 472 670 476 640Z','#fffdf6',4,{l:CT})+C(512,664,13,'#c98d62',3)+C(501,652,6,'#c98d62',3)+C(523,652,6,'#c98d62',3)+C(507,662,2,'#43203a',0)+C(517,662,2,'#43203a',0)+E(512,669,4,3,'#7b4a3c',0)},
peto:{f:(c,e,b)=>tinte(CAMISA,'#fffaf0',{s:sombraC,l:luzC})+cuelloB('#fffaf0',b)+perniles(c,e)
  +tinte(simB([512,640],[[494,640,474,640,458,640],[454,680,444,706,402,722],[398,762,404,780,420,798],[442,818,448,850,444,884],[466,894,490,896,512,896]]),c,{g:estampa(e,c,396,640,630,900),s:'M400 740C430 830 594 830 624 740V910H400Z',l:'M470 654C486 648 500 648 510 652C492 664 480 680 474 700C466 690 464 668 470 654Z'})+dosB(L('M464 652L440 566',CT,19)+L('M464 652L440 566',c,10)),
  m:c=>mangaCorta('#fffaf0'),d:b=>b?'':boton(466,656,8)+boton(558,656,8)+P('M482 706H542V740C530 756 494 756 482 740Z','#fffdf6',4,{l:CT})+F(corazon(512,728,.95),'#f58aa5')},
vestido:{soloNina:1,f:(c,e,b)=>tinte(FALDA,c,{g:estampa(e,c,310,700,714,880),s:'M312 836C420 800 604 800 712 836V890H312ZM470 710C462 760 452 810 436 870H460C474 810 480 760 482 710ZM560 710C566 760 576 810 592 870H568C554 810 548 760 546 710Z',l:'M424 730C400 754 372 790 358 822C346 816 348 804 356 794C374 768 398 744 424 730Z'})
  +tinte(simB([512,604],[[482,604,462,588,457,556],[440,558,424,566,414,580],[418,620,414,660,428,704],[456,716,490,716,512,716]]),c,{g:estampa(e,c,400,600,624,720),l:luzC})+cuelloB(cla(c,.6),b),
  m:(c,e)=>tinte('M456 556C414 548 376 574 366 616C362 634 368 648 378 652C392 660 404 660 414 652C418 636 420 620 424 604C432 588 446 572 456 556Z',c,{g:estampa(e,c,360,550,460,660),s:'M366 630C384 646 404 648 420 636V664H366Z',l:'M384 602C394 584 408 574 424 570C410 584 398 600 392 618Z'}),
  // Volante y lazo fijos: no cambian al teñir el vestido
  d:b=>P('M322 832C420 808 604 808 702 832L714 854'+ondas(714,854,310,854,11,14)+'Z','#fffdf6',4,{l:CT})+L('M430 704C470 718 554 718 594 704',CT,15)+L('M430 704C470 718 554 718 594 704','#fffdf6',8)+(b?'':G('translate(512 710)',P('M0 0C-14-20-38-18-36 0C-38 18-14 20 0 0C14 20 38 18 36 0C38-18 14-20 0 0Z','#fffdf6',4,{l:CT})+C(0,0,7,'#fffdf6',3.5,CT)))},
panal:{f:()=>'',m:()=>'',d:()=>''},
};
/* ---------- z-50: patucos ---------- */
const CALZA='M351 866C356 856 372 854 382 852C394 846 420 846 432 856C436 868 452 886 455 904C456 924 440 934 420 931C396 927 372 929 356 922C341 912 341 884 351 866Z';
const PATUB={descalzo:()=>'',
calcetines:c=>dosB(tinte(CALZA,c,{s:'M344 900C370 920 420 920 456 890V940H340Z',l:'M372 884C390 874 414 876 424 886C408 894 386 896 374 900C366 896 366 888 372 884Z'})+pliegue('M384 853C394 864 416 872 436 868M392 850L396 858M404 848L407 862M417 849L419 865M428 853L429 866M366 868C360 878 366 884 358 894',3,.5)),
patucos:c=>dosB(tinte(CALZA,c,{s:'M344 900C370 920 420 920 456 890V940H340Z',l:'M368 888C386 876 406 878 416 888C400 896 382 898 372 904Z'})+pliegue('M360 906C388 916 424 916 446 900M366 890L374 898L382 890L390 898L398 890L406 898L414 890L422 898L430 890',3,.4)
 +P('M348 868C352 848 380 840 400 840C424 840 440 850 440 864C436 876 424 874 416 870C408 878 398 876 392 872C384 880 372 880 366 874C358 880 348 878 348 868Z','#fffdf6',4.5,{l:CT})+C(396,884,11,'#fffdf6',4,CT)),
zapatitos:c=>dosB(tinte(CALZA,c,{s:'M344 900C370 920 420 920 456 890V940H340Z',l:'M424 892C436 890 444 898 444 908C434 912 424 906 424 892Z'})+P('M376 858C390 852 414 852 426 860C430 874 420 882 404 882C388 882 374 874 376 858Z','#fffdf6',4,{l:CT})+L('M362 878C384 896 420 894 444 880',CT,15)+L('M362 878C384 896 420 894 444 880',cla(c,.25),8)+boton(434,886,6))};
/* ---------- z-60: cabeza ---------- */
const CRANEO=simB([512,160],[[408,160,336,226,337,326],[337,382,356,420,361,462],[368,526,430,566,512,566]]);
const cabezaB=(p,b)=>{const t=tonos(p),g='h'+(++uid);return dosB(carne('M366 408C342 390 317 402 320 436C322 470 344 494 376 484Z',p,b?'':'M352 420C334 416 334 446 344 460C350 470 358 474 366 474V420Z')+(b?'':L('M354 424C338 415 330 430 339 444C345 453 342 462 351 467',t.ct,3.5,.6)))
 +F(CRANEO,p)+recorte(CRANEO,`<radialGradient id="${g}" cx=".5" cy=".36" r=".62"><stop stop-color="${t.l}" stop-opacity=".75"/><stop offset=".6" stop-color="${t.l}" stop-opacity="0"/><stop offset="1" stop-color="${t.s}" stop-opacity=".6"/></radialGradient><rect x="330" y="150" width="364" height="420" fill="url(#${g})"/>`)+P(CRANEO,'none',5.5,{l:t.ct})};
// La cara usa los ojos, cejas y nariz de la familia, a la medida del bebé
const enCara=g=>G('translate(131.2 73) scale(.85)',g);
/* ---------- z-70 y z-80: ojos y boca ---------- */
const ojosB=(k,h,modo)=>{const c=k.cara[1],p=k.piel,ce=dos(cual('ceja',k)[1](mix(h,'#4a2018',.35))),par=dos(L('M318 350C334 337 362 335 384 345',osc(p,.35),3.5,.7));
 if(modo==='durmiendo')return G('translate(0 14)',ce)+dos(L('M308 412C326 436 372 440 398 416','#2e1016',9)+L('M312 418L298 426M324 428L314 440M340 434L336 448','#2e1016',5.5));
 if(modo==='lloro')return dos(L('M312 420C336 392 372 392 396 420','#2e1016',11)+L('M306 334C334 316 368 300 394 292',mix(h,'#2e1016',.3),11)+P('M330 432C318 462 318 482 332 484C346 482 346 462 330 432Z','#8fd3f7',3,{l:'#4aa3d6'}));
 return par+ce+ojo(354,c,1)+ojo(542,c,1)};
const LENGUA=(x,y,a,b)=>E(x,y,a,b,'#f28a94',0);
const BOCAB={
sonrisa:p=>recorte('M404 508C432 514 464 514 492 508C486 534 470 546 448 546C426 546 410 534 404 508Z',F('M400 500H496V550H400Z','#8e3035')+LENGUA(448,545,26,13))+P('M404 508C432 514 464 514 492 508C486 534 470 546 448 546C426 546 410 534 404 508Z','none',4,{l:tintaPiel(p)})+L('M392 503C398 503 402 505 406 508C434 514 462 514 490 508C494 505 498 503 504 503',tintaPiel(p),4.5)+L('M434 558C442 562 454 562 462 558','#f0a093',5,.8),
risa:p=>recorte('M396 502C430 510 466 510 500 502C500 548 478 570 448 570C418 570 396 548 396 502Z',F('M390 496H506V576H390Z','#8e3035')+LENGUA(448,568,34,18)+R(436,500,24,15,5,'#fff',0))+P('M396 502C430 510 466 510 500 502C500 548 478 570 448 570C418 570 396 548 396 502Z','none',4.5,{l:tintaPiel(p)}),
sorpresa:p=>E(448,530,17,21,'#8e3035',0)+LENGUA(448,542,10,7)+`<ellipse cx="448" cy="530" rx="17" ry="21" fill="none" stroke="${tintaPiel(p)}" stroke-width="4.5"/>`,
durmiendo:p=>E(448,526,9,7,'#8e3035',4)+L('M428 520C434 516 438 517 442 520',tintaPiel(p),3,.5),
lloro:p=>P('M404 552C400 502 424 494 448 494C472 494 496 502 492 552C478 566 418 566 404 552Z','#8e3035',4.5,{l:tintaPiel(p)})+F('M420 554C428 536 468 536 476 554C464 562 432 562 420 554Z','#f28a94'),
};
const chupeteD=c=>G('translate(448 526)',P('M-46 0C-46-26-24-28 0-22C24-28 46-26 46 0C46 26 24 28 0 22C-24 28-46 26-46 0Z',c,5,{l:CT})+F('M-36-4C-34-16-20-18-8-15C-18-10-28-4-32 4Z','#fff',.5)+C(0,0,15,cla(c,.45),4,CT)+L('M-13 6C-20 34 20 34 13 6',CT,12)+L('M-13 6C-20 34 20 34 13 6',cla(c,.3),6));
/* ---------- z-90: pelito ---------- */
const PELO_LISO='M313 373C325 370 331 358 330 342C324 302 330 250 362 212C386 186 416 172 447 167C440 156 441 146 445 137C447 150 456 157 473 158C466 142 470 126 484 116C480 132 488 144 502 148C530 154 566 150 590 173C594 160 586 150 573 146C592 146 602 160 601 178C612 170 626 172 638 181C628 178 618 180 611 184C660 210 692 252 696 306C698 328 692 346 697 360C700 370 706 374 712 376C706 380 698 380 692 376C692 386 690 394 687 402L671 392C674 366 670 346 670 330L659 323C660 292 646 262 614 236C618 248 624 258 631 267C606 260 592 240 588 215C580 240 562 256 540 262C556 250 566 234 567 217C556 246 512 270 470 266C484 262 494 254 500 247C478 264 450 272 423 269C442 262 452 248 457 230C448 246 432 254 415 255C426 250 434 242 437 235C412 242 392 260 385 283C382 276 382 270 383 263C364 284 358 306 360 331C356 324 354 316 353 307C356 330 354 344 352 362C352 376 354 386 354 394L338 402C334 392 332 384 331 376C326 380 318 378 313 373Z';
const luzPelo='M390 232C396 216 412 204 428 200C424 208 428 212 434 212C420 222 404 230 390 232ZM466 226C468 208 480 196 490 192C490 202 500 204 512 202C502 216 484 226 466 226ZM524 224C532 206 548 198 560 200C552 212 540 222 524 224ZM634 226C630 214 638 206 646 210C662 224 672 244 676 262C660 254 644 244 634 226ZM344 268C348 248 356 234 366 226C364 244 356 260 350 276Z';
const lineasPelo=pliegue('M500 172C476 176 456 188 448 204M584 214C574 200 560 190 540 188M508 172C486 184 466 206 457 230M612 236C604 216 596 202 590 190M342 300C346 270 360 244 384 226M684 300C680 270 668 246 650 226',3.2,.5);
const sombraPelo='M330 300C334 330 332 350 330 400H356C352 360 350 320 366 286C350 290 340 290 330 300ZM694 300C690 330 692 350 694 400H670C672 360 672 320 658 286C674 290 684 290 694 300Z';
const lisoF=c=>tinte(PELO_LISO,c,{ct:tinta(c),s:sombraPelo,l:luzPelo,cl:cla(c,.4)})+lineasPelo;
// Pelusilla: el cuero cabelludo apenas teñido
const PELUSA='M338 330C334 228 408 160 512 160C616 160 690 228 686 330C676 280 650 240 612 224C560 206 464 206 412 224C374 240 348 280 338 330Z';
const pelusaF=(c,o=.38)=>recorte(CRANEO,F(PELUSA,c,o)+L('M420 214C430 200 440 192 452 188M470 206C478 194 488 186 500 184M530 204C540 194 552 188 564 188M580 214C590 206 600 204 610 206',tinta(c),3,.35));
const NUCA='M337 326C336 226 408 158 512 158C616 158 688 226 687 326C690 400 664 470 630 506C600 530 424 530 394 506C360 470 334 400 337 326Z';
const nucaB=c=>tinte(NUCA,c,{ct:tinta(c),s:'M350 440C420 500 604 500 674 440V540H350Z',l:'M390 250C410 214 450 196 486 194C450 214 424 240 412 280C404 268 394 262 390 250ZM560 200C600 208 634 232 650 268C628 256 588 236 560 200Z',cl:cla(c,.4)})+pliegue('M512 176C450 220 410 320 412 440M520 180C540 260 540 360 520 460M560 190C620 260 630 340 612 440',3,.4);
const rizoB=(x,y,s,c)=>G(`translate(${x} ${y}) scale(${s})`,L('M0 34C-26 30-34-4-10-20C16-34 40-10 26 10C16 24-6 18-4 2',tinta(c),17)+L('M0 34C-26 30-34-4-10-20C16-34 40-10 26 10C16 24-6 18-4 2',c,9));
const coletita=c=>dosB(tinte('M392 196C366 192 338 172 330 138C324 112 340 100 352 114C356 96 376 92 384 112C396 124 412 158 408 186Z',c,{ct:tinta(c),l:'M350 132C358 126 368 130 372 140C364 146 354 144 350 132Z'})+pliegue('M356 116C368 140 382 164 398 184',3,.5)+P('M400 192C384 176 366 182 370 196C372 208 388 208 400 196C402 212 420 218 426 206C430 192 414 186 400 192Z','#f58aa5',4,{l:CT})+C(400,194,7,'#ffd3de',3,CT));
const palmera=c=>tinte('M512 172C484 140 462 96 432 88C466 74 492 92 504 110C502 76 510 58 520 44C530 64 532 88 526 110C544 88 568 78 592 92C566 100 542 142 512 172Z',c,{ct:tinta(c),l:'M508 120C510 104 514 92 520 84C522 104 520 124 516 140Z'})+P('M512 162C492 142 468 146 470 162C468 180 494 180 512 166C530 180 556 180 554 162C556 146 532 142 512 162Z','#f58aa5',4.5,{l:CT})+C(512,164,9,'#ffd3de',3.5,CT);
const bolitas=(c,l)=>l.map(([x,y,r])=>C(x,y,r,c,6,tinta(c))).join('')+l.map(([x,y,r])=>C(x,y,r-2,c,0)+L(`M${x-r*.45} ${y+r*.15}C${x-r*.4} ${y-r*.55} ${x+r*.4} ${y-r*.5} ${x+r*.35} ${y+r*.15}C${x+r*.2} ${y+r*.45} ${x-r*.1} ${y+r*.35} ${x-r*.05} ${y+r*.05}`,tinta(c),3,.45)+L(`M${x-r*.6} ${y-r*.2}C${x-r*.5} ${y-r*.6} ${x-r*.2} ${y-r*.75} ${x} ${y-r*.75}`,'#fff',4,.4)).join('');
const RIZOSB=[[340,356,24],[338,312,28],[350,264,32],[380,222,34],[422,190,36],[470,172,36],[520,166,36],[570,174,36],[616,196,34],[654,232,32],[680,276,30],[688,322,26],[684,362,22],[412,236,28],[460,222,30],[512,216,30],[562,222,30],[610,242,26]];
const PELOB={
liso:{f:lisoF,b:c=>nucaB(c)+tinte('M447 167C440 156 441 146 445 137C447 150 456 157 473 158C466 142 470 126 484 116C480 132 488 144 502 148C530 154 566 150 590 173L560 200H460Z',c,{ct:'none'})+L('M447 167C440 156 441 146 445 137C447 150 456 157 473 158C466 142 470 126 484 116C480 132 488 144 502 148C530 154 556 154 576 166',tinta(c),5.5)},
ricito:{f:c=>pelusaF(c,.3)+rizoB(512,146,1.5,c),b:c=>recorte(CRANEO,F(NUCA,c,.3))+rizoB(512,146,1.5,c)},
ricitos:{f:c=>bolitas(c,RIZOSB),b:c=>nucaB(c)+bolitas(c,[...RIZOSB.slice(0,13),...[[380,300],[440,280],[512,270],[584,280],[644,300],[370,370],[430,350],[512,340],[594,350],[654,370],[390,440],[450,420],[512,410],[574,420],[634,440],[430,490],[512,480],[594,490]].map(([x,y])=>[x,y,40])])},
coletitas:{f:c=>coletita(c)+lisoF(c),b:c=>coletita(c)+nucaB(c)},
coquito:{f:c=>lisoF(c)+palmera(c),b:c=>nucaB(c)+palmera(c)},
calvito:{f:c=>pelusaF(c,.34)+L('M494 162C488 146 492 134 502 128M514 160C512 142 520 130 532 126M534 163C536 150 544 142 554 142',tinta(c),7)+L('M494 162C488 146 492 134 502 128M514 160C512 142 520 130 532 126M534 163C536 150 544 142 554 142',c,3.5),b:c=>recorte(CRANEO,F(NUCA,c,.34))},
};
/* ---------- z-95: lazos y gorritos ---------- */
const orejasB=(c,d)=>dosB(tinte('M340 190C322 150 344 118 378 122C410 126 424 156 412 184Z',c)+F('M356 178C344 154 358 136 378 138C396 142 404 160 398 178Z',d));
const CAPOTA='M342 470C300 380 306 250 372 184C440 122 584 122 652 184C718 250 724 380 682 470C676 484 660 486 652 476C676 400 676 320 640 278C590 232 434 232 384 278C348 320 348 400 372 476C364 486 348 484 342 470Z';
const capota=c=>tinte(CAPOTA,c,{s:'M330 300C324 400 340 460 360 490H330L300 300ZM694 300C700 400 684 460 664 490H694L724 300ZM384 278C434 226 590 226 640 278L652 262C590 208 434 208 372 262Z',l:'M372 240C392 200 440 176 490 172C446 192 414 216 396 246C388 238 378 236 372 240Z'})+pliegue('M356 452C338 390 340 320 372 268C430 214 594 214 652 268C684 320 686 390 668 452',3,.5);
const capotaB=c=>tinte('M342 470C300 380 306 250 372 184C440 122 584 122 652 184C718 250 724 380 682 470C650 560 374 560 342 470Z',c,{s:'M340 440C420 520 604 520 684 440V560H340Z',l:'M372 240C392 200 440 176 490 172C446 192 414 216 396 246Z'})+pliegue('M512 140V526',3,.4);
const largas=c=>dosB(tinte('M390 180C358 110 356 34 384 26C416 20 444 90 446 162Z',c,{s:'M430 60C446 100 450 140 446 170H430Z'})+F('M400 156C378 106 376 56 390 48C408 48 422 104 424 146Z','#ffc3d4'));
const cinta=c=>L('M352 262C420 178 604 178 672 262',CT,22)+L('M352 262C420 178 604 178 672 262',c,12);
const GORROB={
nada:{f:()=>'',b:()=>''},
lazo:{f:c=>cinta(c)+G('translate(600 194) rotate(22) scale(1.05)',tinte('M0 0C-24-34-66-32-62 0C-66 32-24 34 0 0C24 34 66 32 62 0C66-32 24-34 0 0Z',c,{l:'M-50-10C-44-20-32-20-24-14C-32-8-42-4-48 2ZM20-12C28-20 40-20 46-14C38-10 30-6 24 0Z'})+C(0,0,13,cla(c,.4),4.5,CT)),b:cinta},
gorrito:{tapa:1,asoma:1,f:c=>tinte('M338 300C330 180 404 122 512 122C620 122 694 180 686 300Z',c,{s:'M338 300C400 262 624 262 686 300V240C640 220 384 220 338 240Z',l:'M372 220C388 180 424 156 468 148C432 172 408 200 396 232C388 226 378 224 372 220Z'})+tinte('M328 278C436 244 588 244 696 278C704 300 702 318 692 330C590 296 434 296 332 330C322 318 320 300 328 278Z',cla(c,.55))+pliegue('M380 270V306M430 262V296M484 258V292M540 258V292M594 262V296M644 270V306',3.2,.45)+C(512,114,28,'#fffdf6',5,CT)+pliegue('M498 108C504 100 514 98 522 102M506 124C514 126 524 124 528 116',3,.4),
 b:c=>tinte('M334 340C328 180 404 122 512 122C620 122 696 180 690 340Z',c)+tinte('M328 318C436 344 588 344 696 318C704 340 702 358 692 370C590 396 434 396 332 370C322 358 320 340 328 318Z',cla(c,.55))+C(512,114,28,'#fffdf6',5,CT)},
osito:{tapa:1,f:c=>orejasB(c,cla(c,.55))+capota(c),b:c=>orejasB(c,c)+capotaB(c)},
conejito:{tapa:1,f:c=>largas(c)+capota(c),b:c=>largas(c)+capotaB(c)},
};
/* ---------- biberón y sonajero ---------- */
const BIBE=(x=1)=>G(`scale(${x})`,P('M-22-96H22V-10C22-2 16 0 10 0H-10C-16 0-22-2-22-10Z','#eaf7ff',4.5)+F('M-20-66H20V-10C20-4 14-2 10-2H-10C-14-2-20-4-20-10Z','#fffdf4')+L('M8-26H20M8-44H20M8-62H20','#8fb7cf',3)+R(-27,-112,54,20,6,'#f57fae',4.5)+P('M-16-112C-16-128-8-128-7-140C-6-150 6-150 7-140C8-128 16-128 16-112Z','#f7c98f',4.5));
const SONA=L('M0-58V-8',tinta('#8fd6cf'),17)+L('M0-58V-8','#8fd6cf',9)+C(0,-4,12,'#f7c531',4.5)+C(0,-86,32,'#f58aa5',4.5)+`<path d="M-31-92C-14-82 14-82 31-92" fill="none" stroke="#fff" stroke-width="7"/>`+C(-10,-102,5,'#fff',0)+dos0_(C(34,-86,9,'#f7c531',4));
function dos0_(g){return g+`<g transform="scale(-1 1)">${g}</g>`}
/* ---------- datos del bebé ---------- */
const BB0=(({blanket_back,diaper,onesie_clothes,booties,mouth,hair,hair_accessory})=>({v:2,blanket_back,diaper,onesie_clothes,booties,mouth,hair,hair_accessory}))(BEBE_ESQUEMA.ejemplo);
// Completa un bebé guardado. Los de la versión anterior conservan sus colores, su ropita y su gorrito
function ponBB(c){
  let b=c.bb;
  if(!b||!b.v){const n=structuredClone(BB0);if(b?.pelo){
    n.hair={id:{calvo:'calvito',pelusa:'calvito',rizo:'ricito',coquito:'coquito',mata:'liso',rizitos:'ricitos'}[b.pelo[0]]||'liso',color:b.pelo[1]};
    n.onesie_clothes={id:b.ropa[0],color:b.ropa[1],estampado:b.ropa[2]};n.hair_accessory={id:b.gorro[0],color:b.gorro[1]};n.mouth={id:/risa|dientes/.test(c.cara?.[0])?'risa':'sonrisa',color_chupete:b.chu}}b=n}
  for(const r in BB0)if(r!=='v'){b[r]={...BB0[r],...b[r]};if(!BR[r].piezas[b[r].id])b[r].id=BB0[r].id}
  c.bb=b;if(c.cara)c.cara=['sencilla',c.cara[1]];return c}
/* ---------- montaje. pose: sentado, gatea o busto ---------- */
const capaZ=(r,g)=>g?`<g data-z="${BR[r].z}" data-slot="${r}">${g}</g>`:'';
const enSuelo=(g,y=0)=>G(`translate(79.4 ${396+y}) scale(.72)`,g);
// k.desnudo quita la ropita (cambio de pañal); k.manta===0 guarda la mantita (en brazos, en la trona, gateando…)
function capasBebe(k,b,sway){
  rasgo={...k,chico:0};
  const bb=k.bb?.v?k.bb:ponBB({bb:k.bb}).bb,p=k.piel,{blanket_back:MA,diaper:PA,onesie_clothes:RO,booties:PT,mouth:BO,hair:PE,hair_accessory:GO}=bb,
   Z=ROPAB[k.desnudo?'panal':RO.id]||ROPAB.body,H=PELOB[PE.id]||PELOB.liso,O=GORROB[GO.id]||GORROB.nada,w=g=>sway?`<g class="sway">${g}</g>`:g,
   // La casa puede pedir una expresión un momento; si no, manda la boca elegida
   gesto={dormida:'durmiendo',lloro:'lloro',risa:'risa',guino:'risa',dientes:'risa',sorpresa:'sorpresa'}[k.cara?.[0]],elegida=BO.id==='chupete'?'sonrisa':BO.id,boca=gesto||elegida,
   chupa=!k.bebiendo&&boca!=='lloro'&&(k.chup??BO.id==='chupete'),dor=boca==='durmiendo';
  const cara=b?'':capaZ('eyes_brows',enCara(rubor(.7)+ojosB(k,PE.color,boca)+cual('nariz',k)[1](p)+cual('marca',k)[1](p)))
    +capaZ('mouth',enCara(k.bebiendo?G('translate(452 520) rotate(-42)',G('translate(0 160) scale(1.15)',BIBE())):chupa?chupeteD(BO.color_chupete):BOCAB[boca](p))),
   testa=w(capaZ('head_base',cabezaB(p,b))+cara+(O.tapa?O.asoma?capaZ('hair',recorte(`M290 286H734V${b?540:480}H290Z`,H[b?'b':'f'](PE.color))):'':capaZ('hair',H[b?'b':'f'](PE.color)))+capaZ('hair_accessory',O[b?'b':'f'](GO.color)));
  if(k.busto)return G('translate(-105 -6) scale(1.08)',testa);
  if(k.gatea)return gateaB(p,Z,RO,PA,PT,testa,k);
  // Los brazos van sobre la ropita (con su manga); bailando, por delante de todo
  const brazos=brazosB(brazoP(p)+Z.m(RO.color,RO.estampado)+(b?'':manoP(p))),pie=b?'':PATUB[PT.id]?.(PT.color)||'';
  const g=(k.manta===0||k.sentado||dor&&MA.id==='enrollada'?'':capaZ('blanket_back',MANTAB[MA.id](MA.color,MA.estampado)))
   +capaZ('body_base',piernasB(p)+(b?brazos:pieB(p,PT.id==='descalzo'))+tripa(p,b))+capaZ('diaper',PANALB[PA.id](PA.color,PA.estampado,b))
   +capaZ('onesie_clothes',Z.f(RO.color,RO.estampado,b)+Z.d(b))+(bailando||b?'':brazos)+capaZ('booties',pie)+testa+(bailando&&!b?brazos:'')
   +(dor&&!b&&!k.sentado?capaZ('blanket_front',mantaDelante(MA.color,MA.estampado)):'');
  return(k.sentado?'':E(448,1058,176,20,'#3a1028',0).replace('/>',' opacity=".2"/>'))+enSuelo(g,k.sentado?-240:0)}
// Gateando: cuerpo de lado y la cara mirando al frente
function gateaB(p,Z,RO,PA,PT,testa,k){
  const c=RO.color,e=RO.estampado,solo=Z===ROPAB.panal,larga=/pelele|pijama|peto/.test(RO.id)&&!solo,ml=/pelele|pijama/.test(RO.id)&&!solo,arriba=RO.id==='peto'?'#fffaf0':c,ct=tonos(p).ct,W={w:4.2},
   suela=(x,y)=>PT.id==='descalzo'?P(`M${x+58} ${y-26}C${x+84} ${y-44} ${x+116} ${y-34} ${x+116} ${y-10}C${x+114} ${y+10} ${x+80} ${y+12} ${x+56} ${y+8}Z`,p,4.2,{l:ct}):tinte(`M${x+52} ${y-28}C${x+80} ${y-46} ${x+118} ${y-38} ${x+120} ${y-10}C${x+118} ${y+12} ${x+80} ${y+14} ${x+50} ${y+9}Z`,PT.color,W),
   pata=(x,y,o)=>{const d=`M${x-36} ${y-96}C${x-50} ${y-34} ${x-42} ${y} ${x-10} ${y+6}L${x+62} ${y+9}C${x+78} ${y+4} ${x+76} ${y-28} ${x+60} ${y-30}L${x+38} ${y-36}L${x+46} ${y-96}Z`;return suela(x,y)+(larga?tinte(d,o?osc(c,.1):c,{...W,g:estampa(e,c,x-50,y-100,x+80,y+10)}):P(d,o?osc(p,.08):p,4.2,{l:ct}))},
   mano=(x,y,o)=>{const d=`M${x-28} ${y-124}C${x-32} ${y-64} ${x-34} ${y-40} ${x-34} ${y-22}H${x+22}C${x+28} ${y-60} ${x+32} ${y-80} ${x+32} ${y-124}Z`;return P(`M${x-32} ${y-34}C${x-60} ${y-18} ${x-62} ${y+10} ${x-40} ${y+10}H${x+10}C${x+26} ${y+6} ${x+26} ${y-20} ${x+20} ${y-34}Z`,p,4.2,{l:ct})+L(`M${x-46} ${y+8}V${y-4}M${x-30} ${y+9}V${y-4}`,ct,3,.7)+(ml?tinte(d,o?osc(c,.1):c,W):P(d,o?osc(p,.08):p,4.2,{l:ct}))},
   tr='M344 880C384 820 520 800 600 822C678 842 702 910 674 956C642 1000 444 1008 376 984C334 960 326 922 344 880Z',cu='M556 822C640 818 708 880 682 952C652 994 592 992 560 982C538 930 534 870 556 822Z',
   panal=tinte(cu,PA.color,{...W,g:estampa(PA.estampado,PA.color,540,820,700,990),s:'M550 950C600 970 660 960 690 920V1000H550Z'});
  return E(500,1060,220,18,'#3a1028',0).replace('/>',' opacity=".2"/>')+`<g class="ga1">${mano(446,1046,1)}</g><g class="ga2">${pata(560,1048,1)}</g>`
   +(solo?carne(tr,p,'M330 930C440 980 600 980 690 920V1010H330Z','',4.2)+panal:tinte(tr,RO.id==='peto'?arriba:c,{...W,g:RO.id==='peto'?'':estampa(e,c,330,800,700,1000),s:'M330 940C440 984 600 984 690 930V1010H330Z',l:'M470 836C510 824 560 824 596 836C560 842 510 848 470 852Z'})+(RO.id==='body'?panal.replace(cu,cu)+tinte('M548 818C600 812 650 830 676 866C640 868 580 860 546 900Z',c,W):RO.id==='peto'?tinte(cu,c,{...W,g:estampa(e,c,540,820,700,990)}):RO.id==='vestido'?P('M540 816C620 800 712 850 716 930'+ondas(716,930,552,968,5,12)+'C532 920 530 860 540 816Z',c,4.2,{l:CT})+L('M556 958C610 960 670 944 706 920','#fffdf6',9):''))
   +`<g class="ga2">${mano(392,1050)}</g><g class="ga1">${pata(620,1050)}</g>`+G('translate(-14 536) scale(.7)',testa)}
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
Object.assign(ICO,{gatear:()=>G('translate(0 22) scale(.075) translate(-448 -1062)',capasBebe({piel:'#fcdcc3',cara:['sencilla','#96502f'],gatea:1,bb:BB0,cr:1})),biberon:()=>G('translate(0 26) scale(.36)',BIBE()),chupete:()=>G('translate(0 -4) scale(.62) translate(-448 -522)',chupeteD('#f7c531')),
 panal:()=>G('translate(0 -4) scale(.24) translate(-512 -830)',PANALB.clasico('#f9bfd0','estrellas')),
 brazos:()=>P(corazon(0,0,1.25),'#e5396f',4),bajar:()=>L('M0-22V14M-14 2L0 18L14 2','#43203a',7)});
const DESEO={biberon:['¡Tiene hambre!'],chupete:['¡Quiere el chupete!'],brazos:['¡Quiere brazos!'],dormir:['¡Tiene sueño!']};
// Pañales para elegir en el corro de «Cambiar pañal»
const PANALES=BEBE_ESQUEMA.cambiar_panal.opciones.map(([color,estampado])=>({color,estampado,n:BEBE_ESQUEMA.estampados[estampado]}));
PANALES.forEach((p,i)=>ICO['n_'+i]=()=>G('translate(0 -4) scale(.24) translate(-512 -830)',PANALB.clasico(p.color,p.estampado)));
