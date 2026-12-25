# Lucialba World

Un juego de casa de muñecas para el navegador.

Los ladridos son grabaciones de dominio público (CC0) de freesound.org: Jace, fabiopx y UnderlinedDesigns.

## Publicar

Cada vez que se publique un cambio hay que subir el número `?v=` de los scripts en `index.html` (año, mes, día, hora y minuto). `actualiza.js` lo usa para saber que hay una versión nueva y recargar el juego en los móviles que lo tengan abierto.

## Casas y familias

Todas las casas usan las mismas habitaciones y muebles (`HABS`, `MUEBLES` y `casaNueva()`). `casas.js` lleva los datos: qué casas hay (`SOLARES`), sus nombres, quién vive en cada una y la conversión de las partidas antiguas. `casas-ui.js` lleva las ventanas. Para añadir otra casa basta con ponerla en `SOLARES` y, con el mismo id, en `LUGARES` de `ciudad.js`. Las casas que ya vienen con nombre para todos (la de Sofía y la de Candela) están en `VECINAS`.
