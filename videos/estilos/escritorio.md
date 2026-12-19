# Escritorio

**Referencia:** reel de Instagram DgPzBIGIfig, «This took claude just 10 mins», 2026-12-19, 12 s, 720×1280, sin cortes. **Gesto:** un portátil o monitor en un escritorio a oscuras, la interfaz brillando en la pantalla como única luz, y un titular fijo arriba durante todo el reel.

## Cuándo
Reel vertical para enseñar una interfaz «hecha con IA», un rediseño o una demo rápida; tono de creador, no de marca. No para anuncios de lanzamiento formales.

## Valores
| | |
|---|---|
| Fondo | Habitación oscura con listones de madera, la pantalla ilumina la mesa |
| Texto y acento | Titular blanco bold con emoji, 2 líneas, fijo en la zona segura superior; acento del color de la app (verde en la referencia) |
| Tipografía | Sans bold 44-48 px a 1080 de ancho, centrada |
| Luz o textura | Reflejo de la pantalla en la mesa, una esfera de luz del color de acento al lado |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0-3 | La interfaz en la pantalla, con un filtro que se activa (pastilla de color) |
| 3-6 | Se despliega una tarjeta y luego otra |
| 6-9 | Lema que se escribe palabra a palabra en la pantalla |
| 9-12 | El logo de la app se construye en la pantalla |

- Texto: dentro de la pantalla, palabra a palabra; el titular de arriba no se mueve nunca.
- Corte: ninguno; todo cambia dentro de la pantalla.
- Cámara: fija, con un acercamiento muy lento.

## Cómo lograrlo
Lienzo 1080×1920. Una foto o render del escritorio de fondo; la pantalla es un `div` con `transform: perspective() rotateX()` que contiene la interfaz animada. Respeta la zona segura de Instagram y TikTok: `~\Sonidos\gumroad-harrisonniap\safe-zone\`.

## Errores a evitar
- Mover el titular: es el ancla del reel.
- Interfaz ilegible: la pantalla debe ocupar al menos el 60 % del ancho.
