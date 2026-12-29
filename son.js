// Sonidos y música hechos con código: no se descarga ningún archivo.
const Son=(()=>{
  let c,sal,mus,vz,pref={m:true,s:true},timer,prox=0,paso=0,noche=false,frase=[];
  const cta=()=>{
    if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;c=new A();sal=c.createGain();sal.gain.value=.5;const lim=c.createDynamicsCompressor();sal.connect(lim);lim.connect(c.destination);mus=c.createGain();mus.gain.value=0;mus.connect(lim);vz=c.createGain();vz.gain.value=pref.v??1;vz.connect(sal)}
    if(c.state==='suspended'&&!document.hidden)c.resume().catch(()=>{});return c};
  // f nota, d duración, v volumen, a retraso, h nota final, t timbre, q filtro
  function n(f,d,o={}){const{v=.3,a=0,h,t='sine',q,out=sal}=o,T=c.currentTime+a,g=c.createGain(),x=c.createOscillator();x.type=t;x.frequency.setValueAtTime(f,T);if(h)x.frequency.exponentialRampToValueAtTime(h,T+d);
    g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+Math.min(.015,d/4));g.gain.exponentialRampToValueAtTime(.0001,T+d);
    let u=x;if(q){const b=c.createBiquadFilter();b.type='lowpass';b.frequency.value=q;x.connect(b);u=b}u.connect(g);g.connect(out);x.start(T);x.stop(T+d+.03)}
  let ru;function r(d,o={}){const{v=.2,a=0,q=1200,h,tipo='bandpass'}=o,T=c.currentTime+a;if(!ru){ru=c.createBuffer(1,c.sampleRate,c.sampleRate);const b=ru.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1}
    const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=ru;s.loop=true;b.type=tipo;b.frequency.setValueAtTime(q,T);if(h)b.frequency.exponentialRampToValueAtTime(h,T+d);g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+.02);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(b);b.connect(g);g.connect(sal);s.start(T);s.stop(T+d+.03)}
  const arp=(l,p=.08,o={})=>l.forEach((f,i)=>n(f,.35,{v:.18,t:'triangle',...o,a:(o.a||0)+i*p}));
  // Ladridos grabados (ladridos.js). El normal ya trae dos seguidos; los otros se repiten.
  const buf={};let perroVoz=()=>'medio',colaL=[];
  function carga(){for(const k in LADRIDO)if(!buf[k]){buf[k]=1;try{const b=Uint8Array.from(atob(LADRIDO[k]),x=>x.charCodeAt(0)).buffer;c.decodeAudioData(b,x=>{buf[k]=x;const l=colaL;colaL=[];l.forEach(f=>f())},()=>{delete buf[k]})}catch{delete buf[k]}}}
  function lad(a=0,una,vel=1){let k=perroVoz();if(!LADRIDO[k])k='medio';carga();const b=buf[k];if(!b?.duration){if(colaL.length<2)colaL.push(()=>lad(a,una,vel));return}
    const uno=(t,d)=>{const x=c.createBufferSource(),g=c.createGain(),T=c.currentTime+t;x.buffer=b;x.playbackRate.value=vel;g.gain.value=1.5;x.connect(g);g.connect(sal);x.start(T);if(d){g.gain.setValueAtTime(1.5,T+d-.04);g.gain.linearRampToValueAtTime(0,T+d);x.stop(T+d+.01)}};
    if(k==='medio')uno(a,una?.31:0);else{uno(a);if(!una)uno(a+.36)}}
  // Silbido que sube y baja: fiuuuu
  function fiu(a=0,o={}){const{d=.95,f0=700,f1=2300,f2=620,p=.32,v=.3}=o,T=c.currentTime+a,x=c.createOscillator(),y=c.createOscillator(),yg=c.createGain(),g=c.createGain();x.type='sine';x.frequency.setValueAtTime(f0,T);x.frequency.exponentialRampToValueAtTime(f1,T+d*p);x.frequency.exponentialRampToValueAtTime(f2,T+d);y.frequency.value=7;yg.gain.value=22;y.connect(yg);yg.connect(x.frequency);
    g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+.05);g.gain.setValueAtTime(v,T+d*.72);g.gain.exponentialRampToValueAtTime(.0001,T+d);x.connect(g);g.connect(sal);for(const o of[x,y]){o.start(T);o.stop(T+d+.03)}r(d,{v:.05,a,q:f1,h:f2})}
  // Grito de alegría: iu-juuuu, con la voz de cada uno
  function yuju(k,a=0){const t={p0:1.12,p1:1,p2:.86,p3:.5,p4:1.18}[k]||TONO[k]||1,sil=(a,d,fs,f2s,v)=>{const T=c.currentTime+a,x=c.createOscillator(),y=c.createOscillator(),yg=c.createGain(),g=c.createGain(),A=c.createBiquadFilter(),B=c.createBiquadFilter(),bg=c.createGain();x.type='sawtooth';y.frequency.value=6;yg.gain.value=9*t;y.connect(yg);yg.connect(x.frequency);
      fs.forEach(([u,f],i)=>i?x.frequency.exponentialRampToValueAtTime(f*t,T+d*u):x.frequency.setValueAtTime(f*t,T));A.type='bandpass';A.frequency.value=520*Math.max(t,.75);A.Q.value=1.6;B.type='bandpass';B.Q.value=5;f2s.forEach(([u,f],i)=>i?B.frequency.exponentialRampToValueAtTime(f,T+d*u):B.frequency.setValueAtTime(f,T));bg.gain.value=.55;
      g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+.04);g.gain.setValueAtTime(v,T+d*.65);g.gain.exponentialRampToValueAtTime(.0001,T+d);x.connect(A);x.connect(B);A.connect(g);B.connect(bg);bg.connect(g);g.connect(sal);for(const o of[x,y]){o.start(T);o.stop(T+d+.03)}};
    sil(a,.24,[[0,430],[1,560]],[[0,2500],[.7,1000]],.55);r(.1,{v:.09,a:a+.22,q:1300});sil(a+.28,.75,[[0,640],[.25,860],[1,520]],[[0,1050],[1,800]],.62)}
  const S={
    guau(){lad(0,1)}, fiu(){fiu()}, tornillo(){for(let i=0;i<5;i++)n(500+i*90,.05,{h:760+i*90,v:.16,t:'square',q:2200,a:i*.045});n(1500,.1,{v:.2,a:.24})}, tren(){for(let i=0;i<12;i++)r(.1,{v:.22,q:i%2?700:1100,a:.7+i*.24});[0,.35].forEach((a,i)=>[523,659,784].forEach(f=>n(f,i?.55:.22,{t:'square',q:1600,v:.1,a})))}, derrumbe(){for(let i=0;i<8;i++){const a=i*.07+Math.random()*.03;n(300+Math.random()*300,.09,{h:120,v:.3,t:'triangle',a});r(.05,{v:.2,q:900,a})}}, timbre(){n(659,.7,{v:.4,t:'triangle'});n(1318,.4,{v:.1});n(523,1.1,{v:.4,t:'triangle',a:.45});n(1046,.6,{v:.1,a:.45})}, bici(){[0,.09,.18,.42,.51,.6].forEach(a=>{n(2100,.16,{v:.2,t:'triangle',a});n(3150,.1,{v:.08,a})})}, fuego(){n(900,.04,{v:.2,t:'square',q:3000});r(.7,{v:.45,a:.08,q:250,h:900});for(let i=0;i<9;i++)r(.03,{v:.2,q:1800+Math.random()*1500,a:.35+i*.09+Math.random()*.04})}, truco(){fiu(0,{d:.8});lad(.85,1)}, salpica(){r(.5,{v:.4,q:900,h:2600});r(.9,{v:.16,a:.15,q:2400,h:1300});n(220,.16,{h:80,v:.5})}, jadeo(){for(let i=0;i<5;i++)r(.08,{v:.13,a:i*.13,q:1700})},
    p0(){n(620,.1,{h:820,t:'triangle',v:.25});n(820,.16,{h:660,t:'triangle',v:.25,a:.11})}, p1(){n(400,.1,{h:540,t:'triangle',v:.3});n(540,.16,{h:430,t:'triangle',v:.3,a:.11})},
    p2(){n(500,.1,{h:640,t:'triangle',v:.28});n(640,.18,{h:520,t:'triangle',v:.28,a:.11})}, p3(){n(230,.12,{h:300,t:'triangle',v:.4});n(300,.2,{h:220,t:'triangle',v:.4,a:.13})},
    coge(){n(320,.12,{h:640,v:.25})}, suelta(){n(170,.13,{h:70,v:.5});r(.05,{v:.07,q:500})}, tic(){n(900,.04,{v:.1,t:'triangle'})},
    luz(){n(1500,.03,{v:.2,t:'square',q:3000});n(700,.05,{v:.15,a:.04})}, noche(){arp([988,784,659,523,392],.13)}, dia(){arp([392,523,659,784,1047],.1)},
    reloj(){for(let i=0;i<14;i++)n(i%2?1500:1900,.05,{v:.14,t:'square',q:4000,a:i*.055})},
    duerme(){[523,440,392,330].forEach((f,i)=>n(f,.6,{v:.16,a:i*.28}))}, armario(){r(.35,{v:.12,q:400,h:1200});arp([659,880],.1,{a:.2})},
    viste(){r(.13,{v:.12,q:2500,h:5000});n(660,.1,{h:990,v:.13,a:.05})}, magia(){arp([1047,1319,1568,2093,2637],.05,{v:.1,t:'sine'})},
    reto(){arp([523,659,784],.1,{v:.22});[784,1047,1319].forEach(f=>n(f,.7,{v:.15,t:'triangle',a:.34}))}, compra(){arp([880,1109,1319],.07,{v:.2})},
    regalo(){for(let i=0;i<6;i++)r(.04,{v:.1,a:i*.06,q:900+i*200});arp([523,784,1047,1568],.07,{a:.36,v:.2})}, no(){n(300,.12,{h:240,t:'triangle',v:.2});n(240,.18,{h:190,t:'triangle',v:.2,a:.13})},
    oso(){n(240,.25,{h:150,t:'triangle',v:.35})}, conejo(){n(1300,.08,{h:1800,v:.15});n(1500,.1,{h:1100,v:.15,a:.1})}, dino(){n(150,.5,{h:70,t:'sawtooth',v:.4,q:600});r(.45,{v:.12,q:350})},
    pelota(){[0,.2,.35,.45].forEach((a,i)=>n(200,.1,{h:330,v:.35-i*.07,a}))}, coche(){n(440,.12,{t:'square',q:1400,v:.18});n(440,.22,{t:'square',q:1400,v:.18,a:.17})}, cojin(){r(.2,{v:.15,q:500,h:200});arp([1319,1760],.08,{v:.08,a:.05})},
    pato(){[0,.2].forEach(a=>{n(520,.13,{h:380,t:'sawtooth',v:.25,q:1500,a});n(1040,.1,{h:800,t:'square',v:.06,a})})}, cohete(){r(.9,{v:.2,q:300,h:2600});fiu(0,{d:1,f0:400,f1:2600,f2:2000,p:.85,v:.22})}, unicornio(){S.magia()},
    abre(){r(.12,{v:.15,q:500});n(180,.12,{h:260,v:.2});arp([1047,1319],.07,{v:.08,a:.08})}, cierra(){n(140,.12,{h:70,v:.5});r(.08,{v:.15,q:400})}, puerta(){r(.25,{v:.1,q:300,h:700});n(130,.12,{h:80,v:.4,a:.22});arp([523,659],.09,{a:.3,v:.12})},
    agua(){r(2,{v:.16,q:1800,h:1500});for(let i=0;i<10;i++)n(500+Math.random()*700,.07,{h:900,v:.05,a:i*.19})}, plop(){n(500,.14,{h:140,v:.4});n(260,.1,{h:420,v:.15,a:.12})},
    hierve(){r(2.6,{v:.07,q:700});for(let i=0;i<18;i++)n(180+Math.random()*260,.09,{h:420+Math.random()*200,v:.13,a:.1+i*.14})}, listo(){n(1568,.5,{v:.22,t:'triangle'});n(2093,.7,{v:.16,t:'triangle',a:.12})},
    come(){for(let i=0;i<4;i++){r(.07,{v:.3,q:900+i*120,a:i*.17});n(220,.06,{h:140,v:.15,a:i*.17})}n(660,.15,{h:880,t:'triangle',v:.15,a:.75})}, croc(){for(let i=0;i<7;i++)r(.05,{v:.25,q:1600+Math.random()*900,a:i*.13})},
    tostada(){n(300,.06,{h:900,t:'triangle',v:.35});n(1900,.3,{v:.12,a:.08})}, bate(){n(110,1.2,{h:150,t:'sawtooth',v:.22,q:900});r(1.2,{v:.12,q:1200})}, cuco(){[0,.55].forEach(a=>{n(784,.2,{t:'triangle',v:.25,a});n(622,.28,{t:'triangle',v:.25,a:a+.2})})},
    sienta(){r(.18,{v:.14,q:420,h:220});n(150,.12,{h:90,v:.3})}, tele(){n(1200,.04,{v:.12,t:'square',q:2500});arp([523,659,784,659],.09,{a:.08,v:.14})}, telefono(){[0,.7].forEach(b=>{for(let i=0;i<9;i++)n(i%2?1000:1250,.05,{v:.16,t:'square',q:2600,a:b+i*.05})})},
    ritmo(){for(let i=0;i<16;i++){const a=i*.25;if(i%2===0)n(150,.14,{h:50,v:.5,a});else r(.06,{v:.14,q:5000,a});n([131,131,165,196,175,175,147,196][i>>1],.2,{t:'triangle',v:.22,a});if([0,3,4,6,8,11,12,14].includes(i))n([523,659,784,659,698,880,784,1047][[0,3,4,6,8,11,12,14].indexOf(i)],.2,{t:'square',q:1800,v:.1,a})}},
    llanto(){[0,.75,1.4].forEach((a,i)=>{for(const f of[1,2.02])n(560*f,.55,{h:380*f,t:'sawtooth',q:1500,v:.13/f,a});r(.12,{v:.05,q:1800,a:a+.55})})}, panal(){for(let i=0;i<4;i++)r(.09,{v:.07,q:3200+i*500,a:i*.11});arp([784,988,1175,1568],.11,{a:.42,v:.13,t:'triangle'});n(2093,.6,{v:.07,a:.9})}, risita(){[0,.13,.26,.42].forEach((a,i)=>n(700+i*60,.1,{h:960+i*40,t:'triangle',v:.22,a}))}, gugu(){[0,.24,.5].forEach((a,i)=>n([520,620,560][i],.19,{h:[640,520,760][i],t:'triangle',q:1700,v:.3,a}))}, chupa(){for(let i=0;i<6;i++){n(260,.09,{h:420,v:.16,a:i*.3});r(.05,{v:.07,q:900,a:i*.3+.1})}}, sona(){for(let i=0;i<6;i++)r(.05,{v:.2,q:3800+i%2*900,a:i*.09})}, bibe(){n(620,.1,{h:420,v:.2})}, nana(){[659,587,523,587,659,659,523].forEach((f,i)=>n(f*2,.7,{t:'sine',v:.12,a:i*.34}))},
    rana(){[0,.28].forEach(a=>{for(let i=0;i<5;i++)n(210+i*9,.04,{h:300,t:'sawtooth',q:1300,v:.26,a:a+i*.036})})}, sapo(){[0,.4].forEach(a=>{for(let i=0;i<6;i++)n(120+i*4,.05,{h:165,t:'sawtooth',q:800,v:.34,a:a+i*.045})})}, pajaro(){[0,.16,.3,.62,.76].forEach((a,i)=>n([2300,2700,2500,2900,2600][i],.11,{h:[3000,2300,3200,2400,3300][i],v:.14,a}))}, ardilla(){for(let i=0;i<5;i++)n(1500+i%2*350,.05,{h:1100,t:'triangle',v:.2,a:i*.085})}, aleteo(){for(let i=0;i<6;i++)r(.04,{v:.12,q:2600+i%2*900,a:i*.07});arp([1568,2093],.08,{a:.2,v:.07})},
    bip(){n(1760,.11,{t:'square',q:4000,v:.2})}, pop(){n(420,.09,{h:900,v:.3})}, mueve(){r(.18,{v:.1,q:300,h:500});n(120,.1,{h:70,v:.3,a:.1})},
  };
  /* Música: melodía propia que se inventa cada vuelta sobre cuatro acordes. De noche va más lenta. */
  const AC=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]],PEN=[523.3,587.3,659.3,784,880,1046.5];
  function compas(){let i=2;frase=Array.from({length:16},(_,k)=>{if(k%16===15||Math.random()<(k%2?.62:.22))return 0;i=Math.max(0,Math.min(5,i+[-2,-1,-1,0,1,1,2][Math.random()*7|0]));return PEN[i]})}
  function toca(){if(!c||c.state!=='running')return;const cor=noche?.44:.31;if(prox<c.currentTime)prox=c.currentTime+.05;
    while(prox<c.currentTime+.5){const a=prox-c.currentTime,k=paso%32,A=AC[k>>3];if(paso%16===0)compas();
      if(k%8===0){n(A[0]/2,cor*7,{v:.2,out:mus,a});A.forEach(f=>n(f,cor*7.5,{v:.05,out:mus,a,t:'triangle',q:900}))}
      if(!noche&&k%2===0)n(A[(k/2)%3],cor*1.8,{v:.09,out:mus,a,t:'triangle'});
      const f=frase[paso%16];if(f&&(!noche||paso%2===0)){n(noche?f/2:f,cor*3,{v:.13,out:mus,a});if(!noche)n(f*4,.06,{v:.018,out:mus,a})}
      paso++;prox+=cor}}
  function nivel(){if(!c)return;mus.gain.cancelScheduledValues(c.currentTime);mus.gain.setTargetAtTime(pref.m?(noche?.16:.2):0,c.currentTime,.4);if(pref.m&&!timer)timer=setInterval(toca,180);if(!pref.m&&timer){clearInterval(timer);timer=null}}
  const arranca=()=>{if((pref.m||pref.s)&&cta()){carga();bajaVoz();nivel()}};
  for(const e of['pointerup','click','keydown'])document.addEventListener(e,arranca,true);
  document.addEventListener('visibilitychange',()=>{if(c)document.hidden?c.suspend():c.resume().catch(()=>{})});
  // Canto: la misma melodía con la voz de cada uno. Nota: teclas del piano. Voz: balbuceo si el aparato no tiene voz en español
  const TONO={p0:1,p1:.8,p2:.75,p3:.42,p4:1.06},PIT={p0:1.7,p1:1.4,p2:1.1,p3:.6,p4:1.6};
  function voz(f,d,a,v=.26){const T=c.currentTime+a,x=c.createOscillator(),y=c.createOscillator(),yg=c.createGain(),b=c.createBiquadFilter(),g=c.createGain();x.type='sawtooth';x.frequency.value=f;y.frequency.value=5.5;yg.gain.value=f*.012;y.connect(yg);yg.connect(x.frequency);b.type='bandpass';b.frequency.value=950;b.Q.value=1.1;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+.05);g.gain.setValueAtTime(v,T+d*.7);g.gain.exponentialRampToValueAtTime(.0001,T+d);x.connect(b);b.connect(g);g.connect(sal);for(const o of[x,y]){o.start(T);o.stop(T+d+.05)}}
  const canta=k=>{let a=0;for(const[f,d]of[[523,.3],[587,.3],[698,.45],[659,.3],[523,.3],[587,.6],[784,.3],[698,.3],[587,.45],[523,.7]]){voz(f*TONO[k],d,a);a+=d}};
  const nota=i=>{const f=[261.6,293.7,329.6,349.2,392,440,493.9,523.3][i];n(f,1.1,{t:'triangle',v:.4});n(f*2,.6,{v:.12})};
  // La voz del aparato, si está activada y habla español. Devuelve si ha podido
  function lee(k,t,q={},a=0){const S_=window.speechSynthesis,es=(S_?.getVoices?.()||[]).filter(v=>/^es/i.test(v.lang));if(pref.tts===false||!es.length)return false;
    try{S_.cancel();const u=new SpeechSynthesisUtterance(t.replace(/Gooo+l/,'gol'));u.lang='es-ES';u.voice=es.find(v=>/es[-_]ES/i.test(v.lang))||es[0];u.pitch=q.pitch??PIT[k]??1.4;u.rate=q.rate??1.05;u.volume=Math.min(1,(q.volume??.9)*(pref.v??1));clearTimeout(lee.t);lee.t=setTimeout(()=>S_.speak(u),a*1000);return true}catch{return false}}
  // Un murmullo suave, para cuando no hay ninguna voz: nunca un pitido
  const blip=k=>[0,.17].forEach((a,i)=>voz((i?300:350)*(TONO[k]||1),.17,a,.13));
  function habla(k,t){if(lee(k,t))return;
    for(let i=0;i<Math.min(9,t.length/2.4);i++)voz((330+Math.random()*160)*(TONO[k]||1)*1.2,.11,i*.125,.24)}
  // Una palabra o frase en inglés con la voz inglesa del aparato. Si no tiene, no suena nada y devuelve falso
  function ingles(t){const S_=window.speechSynthesis,en=(S_?.getVoices?.()||[]).filter(v=>/^en/i.test(v.lang));if(!pref.s||!en.length)return false;
    try{calla();S_.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=en.find(v=>/en[-_]GB/i.test(v.lang))||en[0];u.lang=u.voice.lang;u.rate=.85;u.pitch=1.2;S_.speak(u);return true}catch{return false}}
  window.speechSynthesis?.getVoices?.();
  /* Voces grabadas: se bajan la primera vez que hay sonido; hasta entonces habla la voz del móvil */
  const vb={};let dice=null;
  function bajaVoz(){if(typeof VOZ_DE==='undefined')return;for(const p in VOZ_DE)if(!vb[p]){vb[p]=1;fetch(VOZ_DE[p]).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((s,n)=>c.decodeAudioData(b,s,n))).then(b=>vb[p]=b).catch(()=>setTimeout(()=>{delete vb[p]},15e3))}}
  const baja=(on)=>{mus.gain.cancelScheduledValues(c.currentTime);mus.gain.setTargetAtTime(!pref.m?0:on?.05:(noche?.16:.2),c.currentTime,.15)};
  function calla(){clearTimeout(lee.t);window.speechSynthesis?.cancel?.();if(dice){const d=dice;dice=null;try{d.g.gain.cancelScheduledValues(c.currentTime);d.g.gain.setTargetAtTime(0,c.currentTime,.03);d.x.stop(c.currentTime+.12)}catch{}baja(false)}}
  // Hace sonar una voz ya descomprimida y baja la música mientras habla. o: a retraso, de y dura (trozo), rate, detune. Devuelve lo que tarda en acabar, o 0
  function pon(b,{a=0,de=0,dura=b.duration,rate=1,detune=0}={}){if(!pref.s||!cta())return 0;calla();const x=c.createBufferSource(),g=c.createGain(),yo={x,g};x.buffer=b;x.playbackRate.value=rate;if(x.detune)x.detune.value=detune;g.gain.value=1.25;x.connect(g);g.connect(vz);x.start(c.currentTime+a,de,dura);
    dice=yo;setTimeout(()=>{if(dice===yo)baja(true)},a*1000);x.onended=()=>{if(dice===yo){dice=null;baja(false)}};return a+dura/rate}
  // Dice la frase grabada si la voz está lista. Devuelve lo que dura, o 0
  function di(p,k,a=0,rate=1){if(!pref.s||!cta())return 0;bajaVoz();const b=vb[p],q=typeof CORTE!=='undefined'&&CORTE[p]?.[k];return b?.duration&&q?pon(b,{a,de:q[0],dura:q[1],rate}):0}
  const si=(f,...a)=>{if(pref.s&&cta())try{f(...a)}catch{}};
  return{tono(k,t,p){TONO[k]=t;PIT[k]=p},ladra:()=>si(()=>lad(0)),yuju:(k,a)=>{if(!di(k,'yuju',a))si(yuju,k,a)},di,pon,calla,lee,blip:k=>si(blip,k),activo:()=>!!(pref.s&&cta()),descomprime:b=>new Promise((s,n)=>c.decodeAudioData(b,s,n)),lista_:p=>!!vb[p]?.duration,voz(f){perroVoz=f},canta:k=>{const d=di(k,'cancion');if(!d)si(canta,k);return d},nota:i=>si(nota,i),habla:(k,t)=>si(habla,k,t),ingles,toca(x){if(pref.s&&S[x]&&cta())try{S[x]()}catch{}},pref(p){pref=p;if(vz)vz.gain.value=p.v??1;if(c||p.m)nivel()},noche(x){noche=x;nivel()},lista:Object.keys(S),ctx:()=>c};
})();
