// Piezas del juego. Lienzo 896 x 1152, eje del cuerpo en x = 448.
// Cada pieza recibe su color y devuelve el dibujo de frente (f) y de espaldas (b).
const hex=c=>c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c;
// El color arcoíris es un degradado; sus tonos oscuros y claros son otros dos degradados.
const ARCO='url(#arcN)', bg=c=>c===ARCO?'conic-gradient(#ff6b7d,#ffb04d,#ffe45c,#6fd48a,#5cb8f2,#a77bea,#ff6b7d)':c;
const claro=c=>parseInt(hex(c).slice(1,3),16)>150;
const mix=(a,b,t)=>{
  if(a[0]==='u')return t<.08?a:claro(b)?'url(#arcL)':t>.5?'#5b2a55':'url(#arcO)';
  const A=hex(a),B=hex(b);return'#'+[1,3,5].map(i=>Math.round(parseInt(A.slice(i,i+2),16)*(1-t)+parseInt(B.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')};
let equipo={n:10,c2:'#ffffff'};
const osc=(c,t=.25)=>mix(c,'#3a1028',t), cla=(c,t=.3)=>mix(c,'#fff4e4',t), tinta=c=>mix(c,'#2e0d1c',.62), tintaPiel=p=>mix(p,'#6a1f16',.66);
let uid=0, sinMangas=false, conCalcetin=false;
const M=896;
// Silueta simétrica: se dibuja la mitad izquierda y se refleja.
function sim(p,segs){
  const all=[p],a=`M${p} `+segs.map(s=>'C'+s.join(' ')).join(' ');let pts=[p,...segs.map(s=>[s[4],s[5]])],r='';
  for(let i=segs.length-1;i>=0;i--){const s=segs[i],q=pts[i];r+=` C${M-s[2]} ${s[3]} ${M-s[0]} ${s[1]} ${M-q[0]} ${q[1]}`}
  return a+` L${M-pts.at(-1)[0]} ${pts.at(-1)[1]}`+r+'Z';
}
const P=(d,c,w=5,ex='')=>`<path d="${d}" fill="${c}" stroke="${ex.l||tinta(c)}" stroke-width="${w}" stroke-linejoin="round"/>`;
const L=(d,c,w=4,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
const F=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
const dos=g=>g+`<g transform="matrix(-1 0 0 1 ${M} 0)">${g}</g>`;
// Los dos brazos (o las dos mangas). Bailando, cada uno va en su grupo para que bailes.js pueda girarlo desde el hombro.
// De frente se guardan en `delante` y capas() los pinta al final, para que el pelo no tape las manos al subirlas.
let bailando=false, delante=null;
const luego=g=>delante?(delante.push(g),''):g;
const brazos2=g=>bailando?luego(`<g class="bzI">${g}</g><g transform="matrix(-1 0 0 1 ${M} 0)"><g class="bzD">${g}</g></g>`):dos(g);
const recorte=(d,g)=>{const i='r'+(++uid);return`<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${g}</g>`};

/* ---------- pelo ---------- */
const flequillo=[[330,300,345,298,354,288],[405,272,436,228,448,180]];
const casco=[[330,90,236,180,226,330],[228,365,236,385,252,396]];
const brillo=c=>dos(F('M300 262C326 214 372 186 420 178C396 200 384 216 376 236C366 226 356 232 344 254C336 242 320 246 300 262Z',cla(c,.38),.75)+F('M250 300C254 268 264 246 276 232C274 258 270 280 266 304C260 292 256 292 250 300Z',cla(c,.38),.6));
const mechas=c=>dos(L('M440 150C380 160 318 214 292 306',tinta(c),3,.55)+L('M352 128C300 160 262 220 250 300',tinta(c),3,.4)+L('M446 186C426 236 396 262 362 280',osc(c,.35),6,.5));
const nucaD=sim([448,110],[[330,90,236,180,226,330],[228,380,238,400,250,410],[250,470,268,520,300,548],[310,566,316,580,318,590],[336,584,350,580,362,574],[380,592,390,598,398,604],[408,596,430,590,448,590]]);
const nuca=(c,raya)=>P(nucaD,c)+recorte(nucaD,F('M200 470C330 560 566 560 700 470V640H200Z',osc(c,.22),.7))+dos(F('M262 300C290 220 350 184 430 180C400 210 392 236 386 262C374 246 360 254 346 284C332 268 300 272 262 300Z',cla(c,.35),.7)+L('M400 130C330 190 296 320 318 480',tinta(c),3,.4)+L('M430 300C400 400 396 480 404 560',tinta(c),3,.35))+(raya?L('M448 116C446 260 450 420 448 586',tinta(c),4,.7):'');
const frenteCorta=[...casco,[266,410,276,432,282,462],[284,400,286,350,296,315],...flequillo];
const mata=[[330,90,232,190,226,350],[222,480,216,560,203,640],[198,700,216,734,241,747],[232,732,229,716,230,702],[238,745,252,775,257,785],[276,780,281,762,279,746]];
const conRaya=(c,p,q)=>{const d=sim([448,110],frenteCorta);return P(d,c)+(q||'')+brillo(c)+(q?'':mechas(c))};
const mono=c=>dos(P('M236 236C176 226 160 150 204 112C250 74 322 96 326 152C328 200 290 240 236 236Z',c)+L('M218 200C196 164 224 122 266 128C300 134 304 176 274 190C250 200 234 178 250 164',tinta(c),4,.55)+F('M206 150C214 128 230 116 250 114C236 126 226 138 220 158Z',cla(c,.4),.8));
const coleta=c=>dos(P('M246 330C190 318 140 372 140 460C140 540 176 590 160 660C200 652 226 626 234 596C236 616 234 630 228 646C268 612 284 540 270 470C262 420 268 370 246 330Z',c)+L('M232 356C190 420 206 520 196 610',tinta(c),3,.5)+L('M250 380C236 450 252 520 240 590',tinta(c),3,.4)+F('M160 450C164 410 184 380 206 366C192 400 188 430 188 470C178 452 170 448 160 450Z',cla(c,.38),.75));
const goma=c=>dos(`<ellipse cx="246" cy="336" rx="15" ry="22" transform="rotate(28 246 336)" fill="${c}" stroke="${tinta(c)}" stroke-width="4"/>`);

const PELO={
larga:{n:'Melena lisa',
  t:c=>P(sim([448,110],[...mata,[310,800,380,806,448,806]]),osc(c,.2),5),
  f:(c,p,q)=>{const d=sim([448,110],[...casco,[258,500,276,564,323,608],[300,540,288,430,296,315],...flequillo]);
    return P(d,c)+(q||'')+brillo(c)+(q?'':mechas(c))+dos(L('M272 330C268 420 276 500 300 566',tinta(c),3,.45))},
  // mechones que caen por fuera, delante de los hombros
  m:c=>dos(P('M228 440C224 540 214 580 203 640C198 700 216 734 241 747C232 732 229 716 230 702C238 745 252 775 257 785C276 780 281 762 279 746C300 690 270 640 268 560C266 510 262 480 262 460Z',c)+F('M216 640C222 612 232 596 242 590C240 620 250 640 262 668C244 652 230 640 216 640Z',cla(c,.38),.7)+L('M246 500C246 600 236 660 262 748',tinta(c),3,.4)),
  b:c=>{const d=sim([448,110],[...mata,[296,790,312,800,330,806],[330,792,334,784,342,776],[356,800,376,814,398,820],[400,806,406,796,414,788],[424,802,436,812,448,816]]);
    return P(d,c)+recorte(d,F('M190 640C330 700 566 700 720 640V840H190Z',osc(c,.2),.55))+dos(F('M252 330C280 240 350 196 430 190C402 224 392 252 384 284C372 266 358 276 344 306C330 290 296 296 252 330Z',cla(c,.36),.75)+L('M410 130C320 200 270 400 288 700',tinta(c),3,.45)+L('M432 200C370 360 360 560 372 770',tinta(c),3,.4)+L('M442 420C424 560 430 680 428 780',tinta(c),3,.35))}},
corto:{n:'Corto',sinFlequillo:1,t:()=>'',
  f:c=>P('M286 438C270 420 246 412 236 400C226 370 226 340 230 312C220 320 208 322 200 320C225 300 232 270 245 240C258 212 275 195 292 186C270 188 248 180 236 166C275 168 300 150 330 128C380 95 450 92 512 118C512 104 502 94 486 86C515 86 535 108 535 128C550 120 575 118 595 132C578 130 565 133 556 140C620 170 655 235 664 288C672 304 680 312 694 317C682 322 672 320 666 318C670 350 668 375 655 400C635 405 620 420 610 438C612 410 606 385 600 365C590 348 584 334 580 320C550 290 535 260 526 230C520 265 495 300 462 312C475 295 485 278 488 262C470 290 435 315 400 325C415 305 425 290 430 270C395 300 340 300 305 325C296 340 292 350 290 368C284 395 284 415 286 438Z',c)
    +F('M286 262C306 226 344 206 392 204C376 214 370 224 368 236C350 226 340 238 330 250C318 240 304 246 286 262Z',cla(c,.38),.75)+F('M412 212C440 198 476 200 504 214C490 220 484 230 482 242C466 228 452 230 442 244C436 226 426 218 412 212Z',cla(c,.38),.75)+F('M560 214C590 224 616 248 628 280C614 270 606 270 600 276C592 252 578 232 560 214Z',cla(c,.38),.7)
    +L('M526 228C526 190 516 164 494 146',tinta(c),4,.6)+L('M430 270C440 236 460 210 486 194M330 300C338 262 360 232 392 216M580 318C570 280 556 252 540 232M262 330C262 290 272 260 288 238M636 336C632 300 622 272 606 250',tinta(c),3,.4),
  b:c=>P('M486 118C500 104 500 92 486 82C516 82 536 104 534 128ZM300 176C276 184 250 180 236 166C266 168 290 158 306 142Z',c)+nuca(c)},
monos:{n:'Moños',t:c=>mono(c),f:conRaya,b:c=>mono(c)+nuca(c,1)},
coletas:{n:'Coletas',t:c=>coleta(c),f:(c,p,q)=>conRaya(c,p,q)+goma('#f7c531'),b:c=>nuca(c,1)+coleta(c)+goma('#f7c531')},
};

/* ---------- cara ---------- */
const estrella=(x,y,r,c)=>`<path transform="translate(${x} ${y}) scale(${r})" d="M0-1C.12-.25.25-.12 1 0 .25.12.12.25 0 1-.12.25-.25.12-1 0-.25-.12-.12-.25 0-1Z" fill="${c}"/>`;
let rasgo={};
function ojo(x,c,pest){if(rasgo.cr&&rasgo.chico)pest=0;return typeof OJOS==='undefined'?ojoBase(x,c,pest):cual('ojo',rasgo)[1](x,c,pest,x<448?1:-1)}
function ojoBase(x,c,pest){
  const g='o'+(++uid),y=406,i=x<448?1:-1;
  return`<linearGradient id="${g}" x2="0" y2="1"><stop offset=".15" stop-color="${mix(c,'#260a12',.78)}"/><stop offset=".62" stop-color="${mix(c,'#260a12',.25)}"/><stop offset="1" stop-color="${mix(c,'#ffc9a0',.5)}"/></linearGradient>
  <g transform="translate(${x} ${y})"><path d="M${-46*i}-6C${-42*i}-44 ${-18*i}-54 ${4*i}-54C${34*i}-52 ${46*i}-26 ${46*i} 4C${44*i} 34 ${26*i} 48 ${2*i} 48C${-24*i} 48 ${-42*i} 28 ${-46*i}-6Z" fill="#fff"/>
  <path d="M${-46*i}-8C${-40*i}-46 ${-16*i}-52 ${4*i}-52C${32*i}-50 ${44*i}-28 ${46*i}-6C${30*i}-30 ${-20*i}-32 ${-46*i}-8Z" fill="#cfc3d6" opacity=".6"/>
  <ellipse cx="${4*i}" rx="37" ry="47" fill="url(#${g})" stroke="#3a1018" stroke-width="4"/><ellipse cx="${4*i}" cy="-2" rx="18" ry="24" fill="#260a12"/>
  <ellipse cx="-10" cy="-22" rx="11" ry="13" fill="#fff"/><circle cx="-14" cy="22" r="6" fill="#fff" opacity=".85"/>${estrella(24,22,12,'#ffe9a8')}${estrella(5,-8,8,'#ffe9a8')}
  <path d="M${-52*i}-4C${-48*i}-42 ${-20*i}-58 ${4*i}-58C${32*i}-58 ${46*i}-38 ${50*i}-22C${30*i}-46 ${-20*i}-50 ${-52*i}-4Z" fill="#2e1016" stroke="#2e1016" stroke-width="5" stroke-linejoin="round"/>
  ${pest?`<path d="M${-50*i}-10L${-68*i}-16L${-49*i}-22L${-62*i}-34L${-42*i}-36L${-50*i}-50L${-28*i}-48Z" fill="#2e1016" stroke="#2e1016" stroke-width="3" stroke-linejoin="round"/><path d="M${-38*i} 36L${-46*i} 42M${-28*i} 44L${-34*i} 51" stroke="#2e1016" stroke-width="4" stroke-linecap="round"/>`:''}</g>`}
const rubor=(pk)=>{const g='b'+(++uid);return`<radialGradient id="${g}"><stop stop-color="#f4716f" stop-opacity="${pk}"/><stop offset="1" stop-color="#f4716f" stop-opacity="0"/></radialGradient>`+dos(`<ellipse cx="342" cy="490" rx="50" ry="38" fill="url(#${g})"/><ellipse cx="322" cy="470" rx="9" ry="5" fill="#fff" opacity=".6"/>`)};
const base=(c,pelo,piel,pest)=>rubor(.62)+ojo(354,c,pest)+ojo(542,c,pest)
  +dos(L('M318 352C334 338 362 336 384 346',osc(piel,.35),3,.7)+cual('ceja',rasgo)[1](mix(pelo,'#2e1016',.3)))
  +cual('nariz',rasgo)[1](piel);
const CARA={
pestanas:{n:'Pestañas',f:(c,h,p)=>base(c,h,p,1)+F('M408 514C424 512 434 506 448 512C462 506 472 512 488 514C478 532 466 543 448 543C430 543 418 532 408 514Z','#ec7f8d')+L('M402 511C420 520 434 521 448 520C462 521 476 520 494 511',osc('#b0455a',.3),4)+L('M438 533H458','#ffc3c4',4,.9)},
sencilla:{n:'Sencilla',f:(c,h,p)=>base(c,h,p,0)+L('M402 512C430 528 466 528 494 512',osc(p,.65),5)+F('M434 540C442 546 454 546 462 540C456 549 440 549 434 540Z',osc(p,.3),.6)},
risa:{n:'Risa',f:(c,h,p)=>base(c,h,p,1)+P('M404 508C430 516 466 516 492 508C490 544 470 562 448 562C426 562 406 544 404 508Z','#a8344a',4)+F('M414 512C434 518 462 518 482 512L480 524C460 530 436 530 416 524Z','#fff')+F('M424 548C434 536 462 536 472 548C464 558 432 558 424 548Z','#f28a94')},
pecas:{n:'Pecas',f:(c,h,p)=>base(c,h,p,0)+dos([[352,476],[372,486],[356,498],[384,470]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="${osc(p,.4)}" opacity=".75"/>`).join(''))+L('M412 512C434 530 462 530 484 512',osc(p,.65),5)},
};

/* ---------- cuerpo ---------- */
let cabeza=sim([448,130],[[330,130,288,230,288,360],[284,506,344,602,448,602]]);
const CUERPO={
  piernas:p=>dos(P('M382 880C378 950 394 980 391 1040H434C432 980 440 950 438 880Z',p,5,{l:tintaPiel(p)})+F('M424 900C428 960 420 1000 424 1036H432C430 980 438 950 436 900Z',osc(p,.18),.6)),
  brazos:p=>brazos2(P('M356 662C344 740 322 775 302 808C292 824 276 836 271 856C274 866 284 862 288 858C288 868 300 866 304 858C318 850 322 836 326 822C338 790 358 760 376 730V662Z',p,5,{l:tintaPiel(p)})+L('M288 858C292 848 298 842 304 838',osc(p,.5),3)),
  cuello:p=>P('M420 570V640C430 662 466 662 476 640V570Z',p,5,{l:tintaPiel(p)})+F('M422 596C440 618 460 618 474 596V612C458 632 438 632 422 612Z',osc(p,.25),.8),
  orejas:(p,b)=>dos(P('M310 398C272 372 234 386 235 428C236 466 264 498 310 484Z',p,5,{l:tintaPiel(p)})+(b?'':L('M276 412C254 398 244 424 258 442C264 450 262 462 272 466',osc(p,.4),4))),
  cabeza:p=>P(cabeza,p,5,{l:tintaPiel(p)})+recorte(cabeza,F('M270 420C290 560 380 590 448 590C516 590 606 560 626 420V640H270Z',osc(p,.12),.45)),
};

/* ---------- ropa ---------- */
const mangas=g=>sinMangas?'':brazos2(g);
const torso=(b,h=826)=>sim([448,b?634:658],[[420,b?634:658,408,640,404,621],[394,621,386,624,376,630],[377,690,366,760,353,h-21],[380,h-4,414,h,448,h]]);
const cuelloR=(b,c)=>L(b?'M405 624C416 640 480 640 491 624':'M405 624C412 664 484 664 491 624',tinta(c),16)+L(b?'M405 624C416 640 480 640 491 624':'M405 624C412 664 484 664 491 624','#fff',8);
const rayas=(w='#fff')=>[694,740,786].map(y=>L(`M340 ${y-4}C400 ${y+4} 496 ${y+4} 556 ${y-4}`,w,20)).join('');
const costura=(c,y=812)=>L(`M360 ${y-14}C400 ${y} 496 ${y} 536 ${y-14}`,osc(c,.4),3).replace('/>',' stroke-dasharray="9 8"/>');
const arrugas=c=>F('M362 770C376 756 384 740 386 716C392 748 384 776 360 794Z',osc(c,.3),.35)+F('M534 770C520 756 512 740 510 716C504 748 512 776 536 794Z',osc(c,.3),.35)+L('M430 742C446 762 462 772 478 778',osc(c,.35),4,.4);
const mCorta='M386 624C360 628 344 656 321 702C334 718 352 727 370 729L382 680Z';
const cuerpoT=(c,b,dib,m)=>{const d=torso(b);return (sinMangas?'':brazos2(m))+P(d,c)+recorte(d,dib+arrugas(c))+costura(c)+P(d,'none',5,{l:tinta(c)})};
const manga=(d,c,g)=>P(d,c)+recorte(d,g)+P(d,'none',5,{l:tinta(c)});
const ARRIBA={
camiseta:{n:'Camiseta',v:(c,b)=>cuerpoT(c,b,rayas(),manga(mCorta,c,L('M336 654L386 684','#fff',18)+L('M322 690L372 718',osc(c,.35),3)))+cuelloR(b,c)},
blusa:{n:'Mangas globo',v:(c,b)=>cuerpoT(c,b,rayas(),P('M334 700L322 714C330 728 342 722 350 732C358 724 368 732 376 722L374 704Z',c)+P('M388 624C346 616 320 662 332 704C346 714 362 716 376 710L384 670Z',c)+L('M350 702C346 686 350 676 356 668M364 706C362 694 366 684 370 678',osc(c,.4),3)+F('M340 660C346 644 356 636 366 634C356 648 350 660 348 676Z',cla(c,.5),.7))+cuelloR(b,c)},
sudadera:{n:'Sudadera',v:(c,b)=>{const d=torso(b,832);return mangas(P('M388 624C352 624 346 690 334 736C322 772 306 796 292 816L326 836C342 806 364 772 380 736Z',c)+P('M294 808L286 822C296 836 310 842 322 844L330 830Z',osc(c,.18))+L('M364 690C362 716 354 734 344 752',osc(c,.4),3,.6))+P(d,c)+recorte(d,arrugas(c)+F('M340 800C400 822 496 822 556 800V840H340Z',osc(c,.18)))+P(d,'none',5,{l:tinta(c)})
  +(b?P('M392 622C376 700 410 742 448 744C486 742 520 700 504 622C470 640 426 640 392 622Z',cla(c,.1))+L('M448 650V738',osc(c,.4),3)
    :P('M394 620C386 650 420 680 448 682C476 680 510 650 502 620C500 640 474 660 448 660C422 660 396 640 394 620Z',cla(c,.12))+L('M430 676V716M466 676V716','#fff',6)+P('M400 800L412 748H484L496 800Z',osc(c,.08),4)
    +F(corazon(448,714,1),'#fff',.95))}},
tirantes:{n:'Estrella',v:(c,b)=>cuerpoT(c,b,b?'':`<polygon transform="translate(448 740) scale(3.6)" points="${PUNTAS}" fill="#ffe27a" stroke="${tinta(c)}" stroke-width="1.1" stroke-linejoin="round"/>`,manga(mCorta,c,L('M320 696L374 726',osc(c,.2),22)))+cuelloR(b,c)},
};
const cuadrosD=sim([448,800],[[410,800,390,800,362,800],[350,832,334,862,320,884],[332,896,346,902,360,906],[360,912,360,914,360,918],[378,926,396,928,416,928],[426,930,438,930,448,930]]);
const vaq=(l)=>sim([448,800],[[410,800,390,800,362,800],[358,830,358,870,356,l-10],[380,l,414,l,442,l-4],[444,930,446,900,448,868]]);
const bolsillos=(c,b)=>dos(b?P('M380 836H428V868L404 880L380 868Z',c,3):L('M366 846C386 848 396 836 398 818',osc(c,.45),4))+(b?'':L('M448 812V866M462 814C462 838 458 852 450 858',osc(c,.45),3));
const ABAJO={
falda:{n:'Falda',soloNina:1,v:(c)=>P(cuadrosD,c)+recorte(cuadrosD,dos(L('M430 800L424 940M400 800L380 940M374 800L334 920',osc(c,.4),13,.6)+L('M414 800L402 940M386 800L356 930',cla(c,.4),3,.7))+L('M448 800V940',osc(c,.4),13,.6)+L('M330 850C400 866 496 866 566 850M310 890C400 908 496 908 586 890',osc(c,.4),13,.6)+L('M330 870C400 886 496 886 566 870',cla(c,.4),3,.7)+dos(L('M396 816L360 916M426 816L416 928',tinta(c),4)))+P(cuadrosD,'none',5,{l:tinta(c)})},
corto:{n:'Vaquero corto',v:(c,b)=>{const j=mix(c,'#33405c',.4);return P(vaq(916),j)+F('M372 850C384 870 400 872 420 868C404 884 384 884 368 876Z',cla(j,.3),.35)+bolsillos(j,b)+dos(P('M357 896C384 904 416 904 445 900V922C416 928 384 928 357 920Z',cla(j,.22)))}},
largo:{n:'Pantalón largo',v:(c,b)=>P(vaq(1030),c)+dos(F('M424 900C432 950 422 990 426 1024H440C440 980 446 940 446 890Z',osc(c,.3),.5)+L('M374 930C388 940 400 940 412 936',osc(c,.4),3,.7)+P('M357 1004C384 1010 414 1010 441 1008V1026C414 1032 384 1030 357 1022Z',osc(c,.12)))+bolsillos(c,b)},
tutu:{n:'Tutú',soloNina:1,v:(c)=>[[.32,16],[0,0]].map(([t,y])=>P(sim([448,800],[[410,800,390,800,362,800],[340,830,310,850,292,868+y],[296,886+y,316,888+y,322,880+y],[330,902+y,356,904+y,362,892+y],[374,914+y,400,914+y,406,900+y],[416,916+y,438,916+y,448,906+y]]),t?osc(c,.12):cla(c,.3))).join('')+dos(L('M380 822L334 872M406 822L380 886M432 822L424 894',osc(c,.25),3,.6)+estrella(352,858,9,'#fff')+estrella(410,872,8,'#fff'))+L('M364 808C400 822 496 822 532 808',c,14)},
};
const ZAPATOS={
merceditas:{n:'Merceditas',v:(c,b,p)=>dos(P('M389 1032C386 1012 400 1016 414 1016C430 1016 441 1012 440 1036C446 1058 436 1066 414 1066C392 1066 382 1058 389 1032Z',c)+(b?L('M414 1020V1050',osc(c,.4),3):P('M398 1032C400 1022 430 1022 432 1032C430 1044 400 1044 398 1032Z',p,3)+F('M394 1050C396 1046 402 1044 406 1046C402 1050 398 1054 396 1056Z','#fff',.7))+L('M389 1058C404 1064 426 1064 440 1058',cla(c,.4),4))},
zapatillas:{n:'Zapatillas',v:(c,b)=>dos((conCalcetin?'':P('M389 990H435V1022H389Z','#fff',4,{l:'#8f8794'}))+P('M390 1012C396 1004 430 1004 436 1012C442 1030 444 1044 440 1060H384C380 1044 384 1026 390 1012Z',c)+(b?P('M402 1006H424V1044H402Z',cla(c,.3),3):L('M402 1022H426M400 1034H428','#fff',7)+P('M386 1054C390 1040 434 1040 438 1054V1060H386Z','#fff',3,{l:tinta(c)}))+P('M382 1054C400 1058 426 1058 442 1054C444 1064 440 1067 412 1067C384 1067 380 1064 382 1054Z','#fff',4,{l:tinta(c)}))},
botas:{n:'Botas',v:(c)=>dos(P('M386 972C400 978 426 978 440 972L438 1030C446 1056 438 1066 414 1066C388 1066 380 1056 388 1030Z',c)+P('M382 966C400 974 426 974 444 966V986C426 994 400 994 382 986Z',cla(c,.55))+L('M388 1056C404 1062 426 1062 440 1056',tinta(c),4)+F('M396 1010C396 1000 400 996 404 996C402 1010 402 1022 404 1034C398 1030 396 1020 396 1010Z','#fff',.45))},
};
const PUNTAS='0,-10 2.9,-4 9.5,-3.1 4.7,1.5 5.9,8.1 0,5 -5.9,8.1 -4.7,1.5 -9.5,-3.1 -2.9,-4';
function corazon(x,y,k){const q=(a,b)=>`${x+a*k} ${y+b*k}`;return`M${q(0,16)}C${q(-26,-2)} ${q(-16,-20)} ${q(0,-8)}C${q(16,-20)} ${q(26,-2)} ${q(0,16)}Z`}
const NADA={n:'Nada',nada:1,f:()=>'',b:()=>'',v:()=>''};
const EXTRA={
nada:NADA,
estrellas:{n:'Estrellas',b:()=>'',f:c=>[[300,216,-8],[596,216,8]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(3.2)"><polygon points="${PUNTAS}" fill="${c}" stroke="${tinta(c)}" stroke-width="1.5" stroke-linejoin="round"/><path d="M-1-5L-3-1-6-1" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/></g>`).join('')},
lazo:{n:'Lazo',f:c=>lazo(c),b:c=>lazo(c)},
corona:{n:'Corona',f:c=>corona(c),b:c=>corona(c)},
};
function lazo(c){return dos(P('M440 118C400 60 350 52 340 82C334 112 342 150 356 160C384 164 420 146 440 128Z',c)+L('M430 118C404 106 384 102 366 104M430 126C408 128 390 134 376 142',osc(c,.4),4))+P('M424 104C436 96 460 96 472 104C478 118 478 132 472 144C460 150 436 150 424 144C418 132 418 118 424 104Z',cla(c,.15))}
function corona(c){return P('M352 146L334 56L396 98L448 34L500 98L562 56L544 146C486 128 410 128 352 146Z',c)+dos(`<circle cx="334" cy="54" r="11" fill="#ff7fa8" stroke="${tinta(c)}" stroke-width="4"/>`)+`<circle cx="448" cy="34" r="12" fill="#5cc8d8" stroke="${tinta(c)}" stroke-width="4"/>`+F(corazon(448,104,1.1),'#e5396f')+F('M362 124L352 84L364 92Z','#fff',.6)}
