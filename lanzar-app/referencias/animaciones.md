# Animaciones de la app, el primer uso y el instalador

## Antes: un solo objeto

De la marca sale **un** objeto que hace todo el trabajo (en Alvuelo, las comillas que son alas). Se abre al empezar, late con la voz, se junta al terminar. El mismo en la app, el instalador, el video y la web: así se diseña una vez.

## Cómo se hacen en egui

- Un valor animado guarda de dónde sale, a dónde va y cuándo empezó (`anim.rs`). Un destino nuevo **parte de donde está ahora**: por eso se puede cambiar de idea a mitad.
- Curva de llegada `cubic-bezier(.22, 1, .36, 1)`; salidas, un 25 % más cortas.
- `request_repaint` solo mientras algo se mueve. Una app quieta gasta 0 % de procesador: compruébalo.
- Respeta «Efectos de animación» de Windows (`SPI_GETCLIENTAREAANIMATION`): con ellos apagados, duración 0, no pantallas vacías.
- Textos y formas se dibujan; nada de GIF ni video dentro de la app.

| Qué | Duración |
|---|---|
| Pulsar, pasar por encima | 120-150 ms |
| Cambio de página | 200-250 ms, 8 px |
| Paso del primer uso | 350-450 ms, piezas con 40-60 ms entre ellas |
| Entrada del logo | 700-900 ms, una sola vez |

## Primer uso

Cada pantalla **hace** algo, no lo cuenta. Orden probado: bienvenida → permiso, con el nivel del micrófono vivo → descarga con el tamaño y el tiempo reales → **prueba real** («mantén Ctrl+Espacio y di algo») con su texto en pantalla → listo, con el atajo a la vista.

- Se puede volver atrás y saltar. Lo que tarda (una descarga) sigue mientras se avanza.
- El error de cada paso tiene su propia pantalla y su salida.
- La demostración animada enseña el gesto y el resultado en 4-6 s, en bucle, y calla en cuanto el usuario prueba.

## Instalador

Un ejecutable pequeño en el mismo lenguaje, con la app dentro (ZIP en `include_bytes!`). Cinco estados: bienvenida, dónde, trabajando, listo, error; y los mismos para actualizar y quitar.

- **Por usuario, sin administrador**: `%LOCALAPPDATA%\Programs\<App>`, accesos en Inicio y, si quiere, escritorio y arranque.
- La barra cuenta bytes escritos. Nunca un avance inventado.
- Guarda la lista de archivos que escribió; al quitar borra **esos** y nada más. Los datos del usuario, solo si marca la casilla.
- Cierra la app antes de reemplazarla y la vuelve a abrir al terminar.
- Actualizar abre el mismo instalador, sin preguntas ya contestadas.
- Pruébalo con una carga de mentira mientras se diseña, y **bórrala después**: deja accesos y registro reales.
- Mira cada estado en una captura. El que no se mira siempre tiene un defecto.
