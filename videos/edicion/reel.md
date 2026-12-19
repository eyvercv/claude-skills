# Reel a cámara y video de lanzamiento

## Gancho (primer segundo)

Escribe 10 ganchos de menos de 12 palabras, cada uno con uno de estos siete tipos, y elige 3 para probar:

| Tipo | Forma |
|---|---|
| Llamada | Señala a quién va: «Si haces X, para» |
| Error | «Estás haciendo X mal» |
| El final primero | Muestra el resultado y luego cómo |
| Hueco de curiosidad | Promete algo que solo se cierra al final |
| Lista con número | «3 cosas que…», y se cumple el número |
| Antes y después | Los dos estados en el mismo plano |
| Reto | «Intenta X sin Y» |

Cada gancho debe parar el pulgar, prometer algo concreto y abrir una pregunta. Lo dicho y lo escrito en pantalla coinciden.

## Editar un reel en cinco pasadas

Clip en bruto 1080p; entrega 1080×1920, 30 fps, H.264, −14 LUFS y picos bajo −1 dB.

1. **Transcribir** a palabras con tiempos (`words.json`). Cortar pausas de más de 0,4 s dejando 0,1 s de respiración ([limpieza](limpieza.md)).
2. **Recorte de la persona** con matting de video (Robust Video Matting) para poner texto detrás. Sin contorno ni brillo.
3. **Subtítulos**: 1-3 palabras, la clave más grande, cada grupo al menos 0,4 s.
4. **Movimiento**: tabla de qué palabra dispara qué escena, aprobada antes de hacerla; entrada rápida (0,2-0,35 s), quieto, salida limpia; acercamientos de 6 % como mucho.
5. **Sonido**: golpe, toques, barrido y campana en su cuadro; mezcla con `mezclar.mjs`.

Zona segura en 9:16: nada importante en los 220 px de arriba, los 380 de abajo ni los 140 de la derecha. Dos familias como mucho, sin emojis.

## Lanzamiento de 30 a 90 s

Cinco tiempos: **problema, presentación, cómo funciona, prueba, llamada**. El problema se entiende en 10 s.

- Unas 2 palabras por segundo (90 para 45 s); un explicador con narrador, ~2,5.
- Cada frase de la voz tiene su imagen; el corte cae justo **antes** de la frase.
- Una sola acción por capa en cada escena. Pantallas reales y nítidas.
- Revisión con notas con tiempo exacto; verlo tres veces y en el teléfono antes de entregar.
- Voz de radio o teléfono: paso banda 300 Hz-3,4 kHz.
- Logo en bucle: calca el logo, no lo redibujes; el último cuadro igual al primero.

Fuente: «The Hook Code», «Claude is a video editor now», «Create launch videos», «$1,200 video» y «3D logo reveal» de [Upscale Creative Club](https://upscalecreativeclub.com/guides), resumidos con palabras propias.
