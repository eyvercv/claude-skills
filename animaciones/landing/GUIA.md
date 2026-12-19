# Movimiento de una landing

Doce piezas que una landing suele necesitar, con valores de partida. Cada una en bucle (si es demo) o una sola vez al entrar, con `prefers-reduced-motion` (solo opacidad). Curvas de la página principal de `animaciones`.

| Pieza | Cómo |
|---|---|
| Entrada del hero | Titular sube ~28 px desde desenfoque de ~14 px, 90 ms entre palabras; la captura del producto llega girada (`rotateX` ~30°) y se endereza |
| Palabra que rota | Una palabra cambia cada ~1,8 s dentro de una píldora que ajusta su ancho con transición |
| Avisos de venta | Notificaciones que entran cada ~1,1 s y se apilan; marcadas como datos de ejemplo |
| Reseñas que barajan | Tarjetas desplazadas ~26 px que rotan cada ~1,75 s; solo reseñas reales |
| Cifras que cuentan | Anillo de porcentaje y números que suben al entrar en pantalla, una vez |
| Bento | Rejilla de 3×2 que se arma con 120 ms entre celdas, la protagonista primero |
| Recorrido con cursor | Un cursor escribe, pulsa y la cámara se acerca ~1,4× a lo que importa |
| Proceso | Una línea se dibuja (`stroke-dashoffset`) y enciende cada paso al pasar |
| Antes y después | Deslizador arrastrable con `clip-path`, también con teclado |
| Precio | Mensual/anual con los números rodando en vertical |
| Nosotros contra ellos | Filas que aparecen cada ~450 ms, marca y cruz |
| Llamada final | Botón que confirma con éxito y confeti con semilla fija (reproducible) |

Animaciones sueltas en canvas (portfolio, redes, plano de un video): plantilla y catálogo de 50 en [canvas](canvas.md).

Fuente: «Landing Page Motion Pack» y «50 Claude animations» de [Upscale Creative Club](https://upscalecreativeclub.com/guides), resumidos con palabras propias. Nunca cifras ni reseñas inventadas: si faltan, se dice que son de ejemplo.
