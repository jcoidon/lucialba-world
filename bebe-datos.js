// Esquema del bebé: ranuras por capas (z), piezas y paletas. El vestidor y el dibujo (bebe.js) salen de aquí.
const BEBE_ESQUEMA={
"version":2,
"lienzo":{"ancho":1024,"alto":1024,"eje_x":512,"suelo_y":925,"pose":"sentado de frente"},
"tintado":"Cada pieza tintable lleva tres capas separadas: base neutra (clase tinte, la única que cambia de color), sombras y brillos translúcidos, y contorno marrón fijo.",
"paletas":{
"pastel":["#fbe9a9","#fcd0b0","#f9bfd0","#d3c4f2","#b5dcf4","#bfe9d6","#fffaf0"],
"vivos":["#f7c531","#f58a2c","#f57fae","#e23b4e","#8a5cc2","#3f9fe0","#4fae62"],
"pelo":["#b98d66","#8a5540","#4a2c26","#2b222c","#e8b95a","#f5d272","#c9502e"],
"ojos":{"marron":"#96502f","miel":"#c98a2e","azul":"#3a7fc4","verde":"#3f8f5a"}
},
"estampados":{"liso":"Liso","estrellas":"Estrellas","lunares":"Lunares","rayas":"Rayas","corazones":"Corazones","lunas":"Lunitas"},
"ranuras":{
"blanket_back":{"z":10,"nombre":"Mantita","tintable":true,"paletas":["pastel","vivos"],"estampados":true,"piezas":{"nada":"Sin mantita","enrollada":"Enrollada","extendida":"Extendida"}},
"body_base":{"z":20,"nombre":"Cuerpo","tintable":"piel","piezas":{"sentado":"Sentado, con manos y pies"}},
"diaper":{"z":30,"nombre":"Pañal","tintable":true,"paletas":["pastel","vivos"],"estampados":true,"piezas":{"clasico":"Con cierres","braguita":"Braguita","volantes":"Con volantes"}},
"onesie_clothes":{"z":40,"nombre":"Ropita","tintable":true,"paletas":["pastel","vivos"],"estampados":true,"detalles_fijos":["botones","volantes"],"piezas":{"body":"Body","pelele":"Pelele","pijama":"Pijama","peto":"Petito","vestido":"Vestidito","panal":"Solo pañal"}},
"booties":{"z":50,"nombre":"Patucos","tintable":true,"paletas":["pastel","vivos"],"piezas":{"descalzo":"Descalzo","calcetines":"Calcetines gorditos","patucos":"Patucos","zapatitos":"Zapatitos"}},
"head_base":{"z":60,"nombre":"Cabeza","tintable":"piel","piezas":{"mofletes":"Mofletes con rubor"}},
"eyes_brows":{"z":70,"nombre":"Ojos y cejas","tintable":true,"paletas":["ojos"],"piezas":{"normal":"Brillantes","grandes":"Enormes","pequenos":"Pequeños","rasgados":"Rasgados","gatunos":"De gato","dulces":"Dulces","dormilones":"Dormilones","puntitos":"De botón","risuenos":"Risueños"},"cejas":{"normal":"Normales","finas":"Finas","gruesas":"Gruesas","altas":"Arqueadas","rectas":"Rectas","traviesas":"Traviesas","tristonas":"Tiernas"}},
"mouth":{"z":80,"nombre":"Boca","piezas":{"sonrisa":"Sonrisa","risa":"Risa","chupete":"Chupete","sorpresa":"Sorpresa","durmiendo":"Durmiendo"}},
"hair":{"z":90,"nombre":"Pelito","tintable":true,"paletas":["pelo"],"piezas":{"liso":"Liso","ricito":"Un ricito","ricitos":"Ricitos","coletitas":"Dos coletitas","coquito":"Coquito","calvito":"Casi calvito"}},
"hair_accessory":{"z":95,"nombre":"Lazos y gorritos","tintable":true,"paletas":["pastel","vivos"],"piezas":{"nada":"Nada","lazo":"Lazo","gorrito":"Gorrito","osito":"Osito","conejito":"Conejito"}},
"blanket_front":{"z":100,"nombre":"Mantita de dormir","usa_color_de":"blanket_back","solo_en":"modo dormir","piezas":{"tapado":"Tapándole las piernas"}}
},
"ejemplo":{
"piel":"#fcdcc3",
"blanket_back":{"id":"enrollada","color":"#bfe9d6","estampado":"liso"},
"diaper":{"id":"clasico","color":"#fffaf0","estampado":"liso"},
"onesie_clothes":{"id":"body","color":"#fbe9a9","estampado":"liso"},
"booties":{"id":"calcetines","color":"#fffaf0"},
"eyes_brows":{"id":"normal","color":"#96502f","cejas":"normal"},
"mouth":{"id":"sonrisa","color_chupete":"#f7c531"},
"hair":{"id":"liso","color":"#b98d66"},
"hair_accessory":{"id":"nada","color":"#f9bfd0"}
},
"cambiar_panal":{"oculta":["onesie_clothes"],"vuelve_a_los_ms":2600,"sonido":"panal","opciones":[["#f9bfd0","estrellas"],["#b5dcf4","lunares"],["#bfe9d6","rayas"],["#f7c531","estrellas"],["#d3c4f2","lunares"],["#f58a2c","rayas"]]}
};
