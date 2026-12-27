# Voces de los personajes

La lógica está en `audio.js`; aquí solo hay sonidos y textos.

- `manifest.json`: qué perfiles hay (`profiles`), qué intención se parece a cuál (`similar`) y el repertorio de respaldo (`generics`).
- `profiles/<voiceProfileId>/voice_pack.json`: las frases de cada perfil, con sus mp3 al lado.
- `generics/<arquetipo>/<intención>_01.mp3`: exclamaciones sueltas por si falta un archivo.

## Orden en que se busca el sonido

`custom` (grabación propia, en `voces.js`), `generic` (perfil y, si falta, respaldo), `tts` (voz del aparato, solo niños y adultos) y `soft_blip`.

## Una frase del voice_pack

| Campo | Qué es |
| --- | --- |
| `id`, `category` | Nombre y grupo |
| `intent` | Lo que pide el juego: `Habla.playIntent(quién, intent)` |
| `text` | Lo que sale en el bocadillo (la canción lleva `lyrics`) |
| `file`, `ms` | El mp3 y lo que dura en milisegundos |
| `cooldownMs` | Tiempo mínimo antes de repetirla |
| `sfxHint` | Qué ruido es: `yawn`, `giggle`, `happy_bark`… |
| `interruptible` | Se corta al cambiar de escena |

## El perfil de un personaje creado

Se guarda con él, en `c.voz`:

```json
{"archetype": "kid", "voiceProfileId": "kid_girl_default", "voicePresetId": "familia", "customVoicePack": "p0"}
```

`voicePresetId` es `familia`, `generica` o `suave`. `customVoicePack` dice de quién es la grabación, o `null`.

## Cambiar o añadir una frase

Para cambiar un sonido, se pone otro mp3 con el mismo nombre y se corrige `ms`. Para una frase nueva se añade la línea en los perfiles que la digan. Dónde se dice cada una en la ciudad está en `VOCES_SITIO` (`audio.js`).

## De dónde salen

Las frases de niños, adultos y bebé están hechas con Piper y la voz «sharvard» (es_ES), entrenada con el Sharvard Corpus de la Universidad de Edimburgo, con licencia [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Se han cambiado el tono y el tamaño de la voz para cada personaje. Los ladridos salen de las grabaciones CC0 de `ladridos.js`. Los jadeos, quejidos y palmas están hechos con código. La melodía de la canción es la tradicional «Twinkle, Twinkle, Little Star».
