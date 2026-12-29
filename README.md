# Lucialba World

Un juego de casa de muñecas para el navegador.

Los ladridos son grabaciones de dominio público (CC0) de freesound.org: Jace, fabiopx y UnderlinedDesigns.

Las voces genéricas son artificiales, hechas por ordenador con Supertonic 3; más en `assets/audio/README.md`.

## Voces

`audio.js` decide qué suena cuando un personaje dice algo: `Habla.playIntent(quién, intención)`. Un minijuego no lo llama directamente: usa `anima()` al acertar un reto y `ayuda().dice('near_fall')` para una frase suelta. Las frases de cada sitio están en `VOCES_SITIO`. Los archivos y sus formatos, en `assets/audio/README.md`.

## Publicar

Cada vez que se publique un cambio hay que subir el número `?v=` de los scripts en `index.html` (año, mes, día, hora y minuto). `actualiza.js` lo usa para saber que hay una versión nueva y recargar el juego en los móviles que lo tengan abierto.

## Botón Atrás del móvil

`atras.js` hace que Atrás vuelva a la pantalla anterior en vez de salir del juego. Una pantalla nueva que no se abra con `Casa.juega` ni sea una ventana (`dialog`) hay que añadirla a `vuelve()`.

## Casas y familias

Todas las casas usan las mismas habitaciones y muebles (`HABS`, `MUEBLES` y `casaNueva()`). `casas.js` lleva los datos: qué casas hay (`SOLARES`), sus nombres, quién vive en cada una (también los perros, `s.perros`) y la conversión de las partidas antiguas. `casas-ui.js` lleva las ventanas. Para añadir otra casa basta con ponerla en `SOLARES` y, con el mismo id, en `LUGARES` de `ciudad.js`. Las casas que ya vienen con nombre para todos (la de Sofía, la de Candela y la de Marta) están en `VECINAS`; si llevan `familia`, salen ya habitadas.

## Dónde está cada personaje

`quien.js` guarda en `s.sitios` quién está de visita en un sitio de la ciudad; los demás están en su casa. Pone las caras en el mapa, el modo de elegir destino tocando el mapa, la cuadrícula «Ver todos», la franja «¿Dónde están?» y, en la portada de cada sitio, la tira «Han venido». Vale solo con que el sitio tenga `abre` en `LUGARES`. Quien ha salido no se ve en su casa hasta que vuelve.

## Juegos por edades

Un minijuego con `edades:1` (ver `farmacia.js`) lleva selector de edad: Pequeños (5 a 7), Medio (8 y 9) y Reto (10 a 12). Dentro de cada edad hay tres niveles, que suben solos al acertar tres retos seguidos sin fallar, aunque sean de partidas distintas. El juego recibe `(edad, caja, fin, reto)`: lee la dificultad en `reto.nivel` y, al terminar cada reto, llama a `reto.acaba(sinFallos)`. `t` es una lista con la explicación de cada edad. Todo está en `minijuegos.js`.

## El lago

`lago.js` lleva las cuatro misiones y sus niveles (`NIV_…`), y `lago-dibujos.js`, los animales, los peces y lo demás. Las escenas de cerca (`lago-arbol`, `lago-orilla`, `lago-puente`, `lago-muelle` y `lago-barca`) son trozos ampliados de `lago.jpg`; en las dos últimas se han borrado las barcas para poder moverlas. Para esconder animales en otro sitio basta con añadir una línea a `ESCENAS`.

## El parque

`parque.js` une cuatro zonas (columpios, deportes, monopatín y lago) con carteles de madera. En `ZONAS` están los enlaces (`leftTarget`, `rightTarget`), el sitio de cada cartel y lo que se toca. `parque-juegos.js` lleva los minijuegos y sus niveles (`NIV_…`), y `parque-dibujos.js`, los dibujos. El lago sigue en `lago.js`: el parque le pone la escena y los carteles. Cada zona tiene un reto del día que da `PREMIO` monedas más, dentro del tope diario. El botón Atrás vuelve primero a la zona de la que se venía (`PARQUE.atras()`).

## La cafetería

`cafeteria.js` lleva dos zonas, el interior y la terraza, unidas por la puerta y los carteles (`ZONAS`), y sus cuatro minijuegos por edades: batidos, servir mesas, la caja y ordenar la vitrina. La dificultad está en las listas `NIV_…`. `cafeteria-dibujos.js` lleva los dibujos, la carta con sus precios (`CARTA`) y las recetas de los batidos (`RECETAS`): para añadir una receta basta con otra línea. El botón Atrás vuelve primero a la zona de la que se venía (`CAFETERIA.atras()`).

## Objetos, mochila y sorpresas

`objetos-datos.js` tiene los datos: `OBJ` (nombre, dibujo y tipo de cada objeto: `c` se come, `x` es de sorpresa), `SCENE_ITEMS` (qué hay en cada sitio y dónde), `openableContainers` (las cajas que se abren y lo que guardan), `APOYOS` (mesas, estantes y suelo donde se posan las cosas), `surpriseCatalog` y `dropTimer`. `objetos.js` tiene el motor, que se engancha solo a la portada de cada sitio por el nombre de su imagen. En la casa, las cajas son muebles y los objetos funcionan como los juguetes (`casa-ui.js`).

- Para un sitio nuevo basta con añadirlo a `SCENE_ITEMS`, `openableContainers` y `APOYOS` con el nombre de su imagen, sin `.jpg`. Los personajes de la portada deben dibujarse con `ayuda().mu`.
- Añadir objetos siempre al final de cada lista: su número es su nombre en las partidas guardadas.
- Se guarda en `s.obj` (posiciones, cajas abiertas y mochila) y `s.sorp` (sorpresas y cuándo sale la próxima). Al abrir el juego, `repara()` devuelve a su sitio lo que se haya perdido.
