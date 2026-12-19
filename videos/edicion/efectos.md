# Efectos sobre una persona grabada

Efectos con código sobre un clip a cámara (trípode, una persona centrada, 10-20 s), sin editor de video.

## Preparación, una vez

Sacar del clip, y enseñar una hoja de control antes de seguir:
- cuadros sueltos y audio;
- máscara suave de la persona (Robust Video Matting);
- fondo limpio: media de los píxeles que la persona no tapa y relleno del resto;
- máscara de lo que va delante (mesa, portátil, taza) para que el efecto pase detrás;
- profundidad (Depth Anything V2 Small, suavizada) y normales;
- malla de la cara (MediaPipe Face Landmarker: 478 puntos y giro de cabeza);
- volumen de la voz en ~32 bandas.

## Reglas

Mismo tamaño, cuadros por segundo y audio que el original. El efecto solo en el tramo pedido (p. ej. 0:04-0:06) y de 1,5-2 s. Cada cuadro depende solo de su número. Tres fotogramas de prueba antes del render; revisar al 200 % pelo, hombros y manos, y saltos cuadro a cuadro. Encadenar varios al ritmo y con un sonido cada uno.

## Catálogo

Con fondo y profundidad: cambio de decorado, capas 3D que se abren, efecto vértigo (el fondo crece mientras la persona queda igual), rayos de luz, reiluminar.
Con la máscara: semitono, papel rasgado, troquel con borde blanco, plano técnico con medidas, cristal acanalado, cuerpo hecho de código, malla de alambre, cromado, neón que recorre el contorno, cristales que se rompen, disolución en partículas.
Con la cara: malla con giro de cabeza a la vista. Con la voz: aura de barras que sigue la voz.

## Gradación

Efectos de luz, de más suave a más fuerte: desenfoque de fondo, luz de foco, luz de ventana, halo, borde, resplandor, bloom, look de cine, blanco y negro. El **grano siempre al final**. Antes del clip entero, una prueba de 3 s; las correcciones en palabras («la cara está oscura» → más luz de ventana). Entregar el clip y un antes y después.

Fuente: «20 video effects» y «Make your video look expensive» de [Upscale Creative Club](https://upscalecreativeclub.com/guides), resumidos con palabras propias.
