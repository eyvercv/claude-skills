# Forma

**Referencia:** «motion graphics made with GPT 6.3 astra» (x.com/whizz), 2026-12-19, 25 s, 1080p 60 fps, 13 cortes, 1,2 s por escena y transiciones de 0,85 s. **Gesto:** una escultura 3D hecha de láminas que gira sobre gris de estudio, y un prompt que se escribe y la transforma.

## Cuándo
Producto de IA, de sonido o creativo, que convierte una entrada (texto, voz, archivo) en algo. Tono de lanzamiento premium y claro. No para utilidades sin «resultado» visible.

## Valores
| | |
|---|---|
| Fondo | Gris de estudio radial (#fff → #e9e8e6); dos tramos en negro (intro y cumbre) |
| Texto y acento | Tinta casi negra; el acento son los colores de la escultura |
| Tipografía | Grotesca 60-170 px, -0,05 em en titulares; prompt a 50 px |
| Luz o textura | Láminas con degradado blanco→color→sombra; sombra suave de tarjeta |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0-2,6 | Primer plano oscuro de la escultura + «Presentamos» que se enfoca |
| 2,6-5,4 | Nombre a la izquierda, escultura a la derecha |
| 5,4-9,6 | Tarjeta de prompt con audio adjunto; se teclea; el cursor pulsa enviar (la cámara se acerca al botón) |
| 9,6-13,2 | Las láminas pasan de tira plana (onda) a anillo; pastilla con la siguiente orden |
| 13,2-16,8 | La app real en un marco de navegador, la cámara entra en la zona clave |
| 16,8-20 | Cumbre oscura: la escultura enorme gira rápido |
| 20-24 | Logo y nombre centrados sobre claro, URL |

- Texto: `enfoca` (desenfoque por palabra) y `teclea` a 16 caracteres/s.
- Corte: seco entre escenas; el cambio grande es el paso claro→oscuro.
- Cámara: acercamiento con `mueve` hacia el botón o la zona de la captura.

## Cómo lograrlo
Ejemplo completo: `talvoz\media\video\forma\talvoz.html` (Talvoz). La escultura son 96 `div` con `transform-style: preserve-3d`; cada uno interpola entre posición en línea y en anillo (`k` 0→1), con altura de onda que cambia con `t`. Barato y sin WebGL.

## Errores a evitar
- Escultura gris sin los colores de la marca: pierde identidad.
- Prompt que dice lo que la app no hace.
- Más de 120 láminas: el render se vuelve lento.
