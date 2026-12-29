// Las viviendas: datos y reglas, sin nada de pantalla. Todas comparten las habitaciones y los muebles de HABS y MUEBLES
// (la plantilla es casaNueva()); cada una guarda aparte su propio estado, su nombre y la lista de quien vive en ella.
//   s.houseId   casa en la que se está
//   s.houses    [{houseId, name, characters:['p0','perro',...], estado:{...}}]; la que no está en la lista sigue vacía
//   s.vecinas   nombres de VECINAS que ya se han repartido: se hace una sola vez y luego ellas pueden cambiarlos
//   s.sitios    quién está de visita en un sitio de la ciudad: {personaje: sitio}; los demás están en su casa
//   s.p         los personajes; el que se llama 'p7' es s.p[7]
//   s.perros    los perros creados en las casas; 'perro1' es s.perros[0]. 'perro' es el de siempre, s.perro
//   s.mini      niveles y monedas de los minijuegos, iguales en todas las casas
const NOMBRE_CASA=20, TOPE_FAMILIA=15, CASA0='casa', FAMILIA0=['p0','p1','p2','p3','p4','perro'];
// Casas del mapa. El id es el mismo que en LUGARES; pared: color con el que se estrena; ideas: nombres que se proponen
const SOLARES={
casa:{n:'Casa de Lucialba'},
morada:{n:'Casa del tejado morado',pared:'#e7d3f3',ideas:['Villa Lavanda','Casa de los Abuelos']},
amarilla:{n:'Casa amarilla',pared:'#fbd9bd',ideas:['Villa Sol','Casa de las Amigas']},
verde:{n:'Casa verde',pared:'#cfeae6',ideas:['Villa Menta','Casa de los Primos']},
roja:{n:'Casa roja',pared:'#fbd3de',ideas:['Villa Arcoíris','Casa de los Vecinos']},
};
// Casas de amigas que ya vienen con nombre en todos los móviles. busca: si alguna casa ya se llama así, no se repite;
// sitios: se queda con el primero que esté vacío, para no quitarle la casa a nadie; familia: quien vive ya dentro (si no
// se pone, sale sin nadie). De cada uno solo hace falta lo que lo distingue: lo demás lo completa ponerAlDia()
const VECINAS=[
{n:'Casa de Candela',busca:'candela',sitios:['amarilla','verde','morada','roja']},
{n:'Casa de Sofía',busca:'sofi',sitios:['roja','morada','verde','amarilla']},
{n:'Casa de Marta',busca:'marta',sitios:['verde','morada','amarilla','roja'],familia:[
  {nom:'Marta',rol:'hija',edad:'nene',chico:0,piel:'#ffe9da',pelo:['ondas','#f5d272'],flequillo:['recto',''],cara:['risa','#3a7fc4'],gafas:['redondas','#e5396f'],arriba:['camiseta','#8a5cc2'],abajo:['falda','#3f77ae'],zapatos:['zapatillas','#f57fae'],extra:['nada','#f7c531']},
  {nom:'',rol:'madre',edad:'mayor',chico:0,piel:'#ffe9da',pelo:['larga','#e8b95a'],flequillo:['lado',''],cara:['pestanas','#3f8f5a'],arriba:['blusa','#45b0b8'],abajo:['vaqueroLargo','#3f5fae'],zapatos:['bailarinas','#f4efe8'],extra:['nada','#f7c531'],pendiente:['bolita','#f7c531']},
  {nom:'',rol:'madre',edad:'mayor',chico:1,piel:'#fcdcc3',forma:'cuadrada',pelo:['raya','#4a2c26'],cara:['sencilla','#4a2f28'],barba:['corta','#4a2c26'],arriba:['lisa','#3f9fe0'],abajo:['largo','#3b3546'],zapatos:['zapatillas','#f4efe8'],extra:['nada','#f7c531'],pulsera:['reloj','#3b3546']},
]},
];
// Papel en la familia: nombre en chica y en chico, y edades que le van (la primera es con la que se crea)
const ROLES={
madre:{n:['Mamá','Papá'],edades:['mayor','abu']},
bebe:{n:['Bebé','Bebé'],edades:['bebe']},
hija:{n:['Hija','Hijo'],edades:['nene','peque','mayor']},
hermana:{n:['Hermana','Hermano'],edades:['nene','peque','mayor']},
abuela:{n:['Abuela','Abuelo'],edades:['abu']},
tia:{n:['Tía','Tío'],edades:['mayor','abu']},
prima:{n:['Prima','Primo'],edades:['nene','peque','mayor']},
amiga:{n:['Amiga','Amigo'],edades:['nene','peque','mayor','abu']},
vecina:{n:['Vecina','Vecino'],edades:['mayor','abu','nene','peque']},
};
const esPerro=k=>/^perro\d*$/.test(k);
const Viviendas={
  perro:(s,k)=>k==='perro'?s.perro:s.perros[+k.slice(5)-1],
  // Solo letras, números y signos sencillos, sin espacios de más
  limpia:(t,max=NOMBRE_CASA)=>String(t??'').replace(/[^\p{L}\p{N} .'’-]/gu,'').replace(/'/g,'’').replace(/ +/g,' ').trimStart().slice(0,max),
  busca:(s,id)=>s.houses.find(h=>h.houseId===id),
  actual:s=>Viviendas.busca(s,s.houseId),
  de:(s,k)=>s.houses.find(h=>h.characters.includes(k)),
  // Casa nueva a partir de la plantilla. El estado (muebles, colores, objetos) se crea al entrar por primera vez
  crea(s,id,name){name=Viviendas.limpia(name).trim();if(!SOLARES[id]||Viviendas.busca(s,id)||!name)return null;const h={houseId:id,name,characters:[],estado:null};s.houses.push(h);return h},
  renombra(s,id,name){const h=Viviendas.busca(s,id);name=Viviendas.limpia(name).trim();if(!h||!name)return false;h.name=name;return true},
  // Pone a alguien a vivir en una casa; si vivía en otra, se muda
  asigna(s,k,id){const h=Viviendas.busca(s,id);if(!h||!h.characters.includes(k)&&h.characters.length>=TOPE_FAMILIA)return false;if(!h.characters.includes(k)){Viviendas.quita(s,k);h.characters.push(k)}return true},
  quita(s,k){delete s.sitios?.[k];for(const h of s.houses)h.characters=h.characters.filter(q=>q!==k)},
  // Pone su nombre a las casas de las amigas que falten, con su familia. No toca ninguna casa que ya esté estrenada, salvo
  // para meter a la familia si ya se llamaba así y no vivía nadie
  vecinas(s){
    const llano=t=>t.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase(),dadas=Array.isArray(s.vecinas)?s.vecinas:[];
    for(const v of VECINAS){if(dadas.includes(v.busca))continue;
      let h=s.houses.find(h=>llano(h.name).includes(v.busca));
      if(!h){const id=v.sitios.find(i=>!Viviendas.busca(s,i));if(id)h=Viviendas.crea(s,id,v.n)}
      if(h&&!h.characters.length)for(const c of v.familia||[])h.characters.push('p'+(s.p.push(structuredClone(c))-1));
      dadas.push(v.busca)}
    s.vecinas=dadas},
  // Revisa lo guardado. Las partidas de antes tenían una sola casa en s.casa: pasa a ser la primera, tal como estaba
  prepara(s){
    const vale=k=>FAMILIA0.includes(k)||/^perro[1-9]\d*$/.test(k)&&s.perros[+k.slice(5)-1]&&!s.perros[+k.slice(5)-1].fuera||/^p\d+$/.test(k)&&+k.slice(1)>4&&s.p[+k.slice(1)]&&!s.p[+k.slice(1)].fuera, vistos=new Set(), ids=new Set();
    s.houses=(Array.isArray(s.houses)?s.houses:[]).filter(h=>h&&SOLARES[h.houseId]&&!ids.has(h.houseId)&&ids.add(h.houseId));
    if(!ids.has(CASA0)){s.houses.unshift({houseId:CASA0,name:SOLARES.casa.n,characters:[...FAMILIA0],estado:s.casa||null});if(s.casa?.mini)s.mini??=s.casa.mini}
    delete s.casa;
    for(const h of s.houses){h.name=Viviendas.limpia(h.name).trim()||SOLARES[h.houseId].n;h.characters=(Array.isArray(h.characters)?h.characters:[]).filter(k=>vale(k)&&!vistos.has(k)&&vistos.add(k))}
    Viviendas.vecinas(s);
    // Nadie se queda sin casa
    const todos=[...FAMILIA0,...s.perros.map((_,i)=>'perro'+(i+1)).filter(vale),...s.p.map((_,i)=>'p'+i).filter(k=>!FAMILIA0.includes(k)&&vale(k))];
    Viviendas.busca(s,CASA0).characters.push(...todos.filter(k=>!Viviendas.de(s,k)));
    if(!Viviendas.actual(s))s.houseId=CASA0;
    // De visita en la ciudad (quien.js): solo personajes que siguen existiendo y sitios que se pueden abrir
    s.sitios=Object.fromEntries(Object.entries(s.sitios||{}).filter(([k,id])=>Viviendas.de(s,k)&&LUGARES.some(l=>l.id===id&&l.abre)));
    // s.casa es siempre el estado de la casa en la que se está; no se guarda dos veces
    Object.defineProperty(s,'casa',{configurable:true,get:()=>Viviendas.actual(s).estado});
    return s;
  },
};
