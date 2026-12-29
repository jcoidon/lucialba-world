// Las voces de todos los personajes. Cada uno tiene un perfil de voz y, para cada intención («saludar», «ganar», «qué rico»…),
// suena lo primero que haya, en este orden:
//   custom     su grabación (o la de quien le presta la voz): voces.js, VOZ_DE y CORTE
//   generic    el archivo de su perfil (assets/audio/profiles) o, si falta, el de respaldo de su arquetipo (assets/audio/generics)
//   tts        la voz del aparato, solo niños y adultos y si está activada
//   sfx, soft_blip   un sonido suave hecho con código (son.js)
// Los textos, archivos y pausas están en los JSON; aquí solo está la lógica. El perfil de un personaje creado se guarda con él:
//   c.voz = {archetype, voiceProfileId, voicePresetId:'familia'|'generica'|'suave', customVoicePack:'p0'|…|null}
const VOICE_PACKS={};
// Frases agrupadas por contexto: Habla.contexto(quien,'win') elige una. También admite textos propios: {texts:['¡Olé!']}
const VOICE_LINES={
greet:['greet_play','what_today'],go:['go','faster','catch_me'],win:['win','cheer','happy','team_win'],oops:['oops','almost'],
eat_yummy:['eat_yummy','smells'],sleep:['sleepy','goodnight'],tired:['tired','sleepy'],love:['love','good_dog'],
};
// Lo que se oye en cada sitio de la ciudad: al entrar, al acertar un reto (además de las frases de siempre) y al bordarlo
const VOCES_SITIO={
Colegio:{entra:['bathroom','bathroom','bathroom','break_time'],bien:['ten','know_it','happy'],gana:['ten','happy']},
Supermercado:{entra:['cart','hungry'],bien:['all_bought','happy','thanks'],gana:['all_bought']},
'Panadería':{entra:['smells','hungry'],bien:['smells','thanks','happy'],gana:['happy']},
'Cafetería':{entra:['smells','hungry'],bien:['smells','thanks','happy'],gana:['happy','team_win']},
Farmacia:{entra:['greet_play','go'],bien:['better','thanks','happy'],gana:['better','happy']},
Gimnasio:{entra:['go','team'],bien:['strong','team_win','tired'],gana:['champions','team_win','strong']},
'El lago':{entra:['go','look_at_me'],bien:['happy','win'],gana:['happy','cheer']},
'El parque':{entra:['go','catch_me'],bien:['team_win','happy','win'],gana:['champions','team_win']},
};
const Habla=(()=>{
  const AQUI='assets/audio/',V=/\?v=\d+/.exec(document.currentScript?.src||'')?.[0]||'';
  let man={generics:{},similar:{}},datos=()=>null,ahora=null,cola=[],orden=0;
  /* ---------- claves antiguas (voces.js) e intenciones (JSON) ---------- */
  const CLAVE={greet_play:['hola'],house_cool:['casa'],what_today:['hoy'],idea:['idea'],team:['equipo'],catch_me:['corre'],cheer:['yuju'],again:['otra'],faster:['rapido'],splash:['agua'],cold_water:['fria','fresca'],win:['logro'],almost:['casi'],key_found:['llave'],outfit_good:['guapa','guapo'],outfit_bad:['nova'],eat_yummy:['rico'],hungry:['hambre'],sleepy:['sueno'],goodnight:['noches'],goodmorning:['dias'],call_dog:['perrito'],good_dog:['bueno'],look_at_me:['mirad'],come_all:['venid'],laugh:['risa'],sing_sea:['cancion'],smells:['huele'],love:['quiero'],go:['alla']},INTENCION={};
  for(const i in CLAVE)for(const c of CLAVE[i])INTENCION[c]=i;
  const intencion=c=>INTENCION[c]||c,claves=i=>CLAVE[i]||[i];
  /* ---------- perfiles ---------- */
  const FIJO={p0:['kid','girl',1],p1:['kid','boy',1],p2:['adult','girl',0],p3:['adult','boy',1],p4:['kid','girl',1]},
    PERFIL={kid:{girl:'kid_girl_default',boy:'kid_boy_default'},adult:{girl:'adult_woman_default',boy:'adult_man_default'},baby:{girl:'baby_default',boy:'baby_default'}};
  const arquetipo=c=>c.edad==='bebe'?'baby':/mayor|abu/.test(c.edad)?'adult':'kid',genero=c=>c.chico?'boy':'girl';
  // De quién puede coger la voz grabada: alguien de su edad y su sexo que tenga grabaciones
  const familia=c=>Object.keys(FIJO).filter(k=>CORTE[k]&&FIJO[k][0]===arquetipo(c)&&FIJO[k][1]===genero(c));
  // Pone la voz a un personaje nuevo, o la corrige si ha cambiado de edad o de chica a chico
  function asigna(c){const a=arquetipo(c),id=PERFIL[a][genero(c)],v=c.voz,l=familia(c);
    const p=/^(familia|generica|suave)$/.test(v?.voicePresetId)?v.voicePresetId:'generica',f=p==='familia'&&!l.length?'generica':p;
    return c.voz={archetype:a,voiceProfileId:id,voicePresetId:f,customVoicePack:f==='familia'?l.includes(v.customVoicePack)?v.customVoicePack:l[0]:null}}
  function perfil(k){
    if(esPerro(k))return{archetype:'dog',voiceProfileId:'dog_default',voicePresetId:'generica',customVoicePack:null};
    if(FIJO[k]){const[a,g,v]=FIJO[k];return{archetype:a,voiceProfileId:PERFIL[a][g],voicePresetId:v?'familia':'generica',customVoicePack:v?k:null}}
    const c=datos(k);return c?c.voz||asigna(c):{archetype:'kid',voiceProfileId:'kid_girl_default',voicePresetId:'generica',customVoicePack:null}}
  // Cada uno habla un poquito más agudo o más grave, siempre igual, y nunca dos veces exactamente igual
  function tono(k,prestada){let h=7;for(const x of k)h=(h*31+x.charCodeAt(0))%997;const c=datos(k)||{},u=(h%9-4)/100;
    const r=esPerro(k)?({peque:1.28,grande:.8}[c.voz]||1):prestada?1+(u<0?-.05:.05)+u/4:FIJO[k]?1:1+u;
    return r*({peque:1.09,abu:.93}[c.edad]||1)*(1+(Math.random()-.5)*.02)}
  /* ---------- carga y caché: los mp3 se guardan sin descomprimir y solo se tienen listos los últimos que han sonado ---------- */
  const bytes=new Map(),listos=new Map(),LISTOS=24;
  const baja=u=>{if(!bytes.has(u))bytes.set(u,fetch(AQUI+u).then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).catch(e=>{bytes.delete(u);throw e}));return bytes.get(u)};
  async function sonido(u){let b=listos.get(u);if(b)listos.delete(u);else b=await Son.descomprime((await baja(u)).slice(0));listos.set(u,b);if(listos.size>LISTOS)listos.delete(listos.keys().next().value);return b}
  const json=u=>fetch(AQUI+u+V).then(r=>r.ok?r.json():Promise.reject(r.status));
  const lista=json('manifest.json').then(m=>{man=m;return Promise.all(m.profiles.map(id=>json(`profiles/${id}/voice_pack.json`).then(p=>{p.de=Object.fromEntries(p.lines.map(l=>[l.intent,l]));VOICE_PACKS[id]=p}).catch(()=>{})))}).catch(()=>{});
  // Va bajando, de tres en tres, las frases de quien vive en la casa. Las canciones se dejan para cuando hagan falta
  const pedidos=new Set();
  async function prepara(ks){await lista;const l=[];for(const id of new Set(ks.map(k=>perfil(k)).filter(p=>p.voicePresetId!=='suave').map(p=>p.voiceProfileId)))if(!pedidos.has(id)&&VOICE_PACKS[id]){pedidos.add(id);for(const x of VOICE_PACKS[id].lines)if(!x.interruptible)l.push(`profiles/${id}/${x.file}`)}
    const uno=async()=>{while(l.length)await baja(l.shift()).catch(()=>{})};uno();uno();uno()}
  /* ---------- qué puede sonar ---------- */
  const grabada=(p,i)=>p.voicePresetId==='familia'&&claves(i).find(c=>CORTE[p.customVoicePack]?.[c]);
  const linea=(p,i)=>VOICE_PACKS[p.voiceProfileId]?.de[i];
  function respaldo(p,i){const g=man.generics[p.archetype]||{},s=VOICE_PACKS[p.voiceProfileId]?.genderHint;
    for(const x of[i,...(man.similar[i]||[])]){const l=(g[x]||[]).filter(f=>!f.genderHint||f.genderHint===s);if(l.length)return{...l[Math.random()*l.length|0],de:x}}}
  // Si tiene esa frase de verdad (grabada o en su perfil), no una parecida
  const tiene=(k,c)=>{const p=perfil(k),i=intencion(c);return !!(grabada(p,i)||linea(p,i))};
  const hasta=new Map(),fria=(k,c)=>(hasta.get(k+intencion(c))||0)>performance.now();
  /* ---------- decir algo ---------- */
  const SFX={babble:'gugu',giggle:'risita',clap_happy:'risita',yum:'chupa',soft_whine:'llanto',hum_lullaby:'nana'},PERRO_SFX={eat_yummy:'jadeo',laugh:'jadeo',sleepy:'jadeo',goodnight:'jadeo'};
  // Los pasos posibles, por orden. Cada uno es {via, ms, text, toca()}; toca() devuelve falso o una promesa si no ha podido sonar
  function pasos(k,i,o){
    const p=perfil(k),pack=VOICE_PACKS[p.voiceProfileId],l=linea(p,i),r=[],a=o.a||0,propio=o.texts?.length?o.texts[Math.random()*o.texts.length|0]:'',t=propio||l?.text||'',canta=i==='sing_sea';
    const archivo=(x,u,via)=>{const v=tono(k);return{via,ms:x.ms/v,text:x.text||t,toca:n=>sonido(u).then(b=>n===orden&&Son.pon(b,{a:Math.max(0,a-(performance.now()-ahora.t0)/1000),rate:v,detune:(Math.random()-.5)*30}))}};
    if(!propio){
      const c=grabada(p,i),d=p.customVoicePack;if(c&&Son.lista_(d)){const v=d===k?1:tono(k,1);r.push({via:'custom',ms:CORTE[d][c][1]*1000/v,text:canta?'':texto(d,c),toca:()=>Son.di(d,c,a,v)>0})}
      if(p.voicePresetId!=='suave'){if(l?.ms)r.push(archivo(l,`profiles/${p.voiceProfileId}/${l.file}`,'generic'));
        const g=!canta&&respaldo(p,i);if(g)r.push(archivo({...g,text:g.de===i?t||g.text:g.text||t},`generics/${p.archetype}/${g.file}`,'generic'))}}
    if(canta)return r;
    if(t&&/kid|adult/.test(p.archetype))r.push({via:'tts',ms:Math.max(1100,t.length*75),text:t,toca:()=>Son.lee(k,t,pack?.ttsDefaults,a)});
    r.push({via:'soft_blip',ms:900,text:t,toca:()=>{const s=p.archetype==='dog'?PERRO_SFX[i]||'guau':p.archetype==='baby'?SFX[l?.sfxHint]||'gugu':'';setTimeout(()=>s?Son.toca(s):Son.blip(k),a*1000);return true}});
    return r}
  /* Dice algo. o.a: retraso en segundos; o.texts: textos propios; o.ya: aunque lo acabe de decir;
     o.modo: 'corta' (calla al que hable), 'cola' (espera su turno) o 'libre' (solo si nadie habla); o.alCortar: aviso si se interrumpe.
     Devuelve {text, ms, via, intent} con lo que va a sonar, o null */
  function playIntent(k,clave,o={}){
    const i=intencion(clave);if(!Son.activo()||!o.ya&&fria(k,i))return null;
    if(ahora&&o.modo==='libre')return null;
    const l=pasos(k,i,o);if(!l.length)return null;const p=l[0],x=linea(perfil(k),i),frena=()=>hasta.set(k+i,performance.now()+(x?.cooldownMs||2500));
    if(ahora&&o.modo==='cola'){if(cola.length>=2)return null;frena();cola.push({k,i,o:{...o,ya:1,modo:'corta'},t:performance.now()});return{...p,intent:i,cola:true}}
    corta();frena();suena(k,i,l,o,!!x?.interruptible||i==='sing_sea');return{text:p.text,ms:(o.a||0)*1000+p.ms,via:p.via,intent:i}}
  function suena(k,i,l,o,inter){const n=++orden,yo=ahora={k,i,inter,t0:performance.now(),alCortar:o.alCortar};
    const fin=ms=>{clearTimeout(yo.t);yo.t=setTimeout(()=>{if(ahora===yo){ahora=null;sigue()}},ms)};
    const va=j=>{if(n!==orden)return;const p=l[j];if(!p)return fin(0);let pasado=false;const falla=()=>{if(!pasado){pasado=true;clearTimeout(tarda);va(j+1)}};
      // Si el archivo tarda en bajar, no se queda esperando: pasa a lo siguiente
      const tarda=setTimeout(falla,inter?6000:1500+(o.a||0)*1000),r=p.toca(n);
      if(r?.then)r.then(s=>{if(pasado||n!==orden)return;pasado=true;clearTimeout(tarda);yo.via=p.via;fin(s*1000)},falla);else if(r){clearTimeout(tarda);yo.via=p.via;fin((o.a||0)*1000+p.ms)}else falla()};
    va(0)}
  function sigue(){let q;while((q=cola.shift()))if(performance.now()-q.t<6000){playIntent(q.k,q.i,{...q.o,a:.1});return}}
  function corta(){const x=ahora;ahora=null;orden++;if(x){clearTimeout(x.t);if(x.inter)hasta.delete(x.k+x.i);x.alCortar?.()}Son.calla()}
  function calla(){cola=[];corta()}
  // Una frase de la lista (claves de voces.js o intenciones). Quien tiene grabaciones usa antes las suyas, dichas a su manera
  function deLista(k,ks,o={}){const d=perfil(k).customVoicePack,suyas=d?ks.map(c=>A_SU_MODO[d]?.[c]||c).filter(c=>CORTE[d][c]):[],l=(suyas.length?suyas:ks.filter(c=>tiene(k,c))).filter(c=>o.ya||!fria(k,c)),b=l.filter(c=>intencion(c)!==ult[k]),m=b.length?b:l;
    if(!m.length)return null;const c=m[Math.random()*m.length|0];ult[k]=intencion(c);return playIntent(k,c,o)}
  const ult={};
  return{lista,playIntent,deLista,contexto:(k,c,o={})=>o.texts?playIntent(k,VOICE_LINES[c]?.[0]||c,o):deLista(k,VOICE_LINES[c]||[c],o),
    tiene,fria,intencion,perfil,asigna,familia,prepara,calla,
    // Bocadillo para cuando no hay un personaje dibujado encima del que ponerlo
    bocadillo(r){const b=document.getElementById('bocadillo');if(!r?.text)return;b.textContent=r.text;b.classList.add('ve');clearTimeout(b.t);b.t=setTimeout(()=>b.classList.remove('ve'),Math.max(1500,r.ms))},
    // Al cambiar de habitación, de pantalla o de casa se corta lo que se pueda cortar: la canción
    cambiaEscena(){if(ahora?.inter)calla()},
    ahora:()=>ahora&&{quien:ahora.k,intent:ahora.i,via:ahora.via},
    iniciar(f){datos=f}};
})();
