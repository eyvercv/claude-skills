# Corchete

**Referencia:** Rajz, «Let me know when Opus can do this» (x.com), 2026-12-19, 30 s, 1080p 25 fps, 9 cortes, 1,7 s por escena. **Gesto:** frases finas entre llaves «{ in one place }» que se abren y cierran con cuatro puntos negros en las esquinas, sobre degradados borrosos y fotos que se apilan en 3D.

## Cuándo
Plataforma de IA creativa, moda, fotografía, herramientas de imagen. Tono editorial y suave. No para datos ni para productos técnicos.

## Valores
| | |
|---|---|
| Fondo | Gris claro (#e5e5e5) alternado con degradados borrosos (lila, naranja, fucsia) y cielo con nubes en trama de puntos |
| Texto y acento | Negro fino; acento degradado en una palabra |
| Tipografía | Grotesca light 34-90 px; nombre gigante en serif con transparencia sobre el cielo |
| Luz o textura | Trama de semitono en las nubes, interferencias horizontales en los degradados |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0-2 | Silueta borrosa en degradado y frase que se escribe |
| 2-6 | «{ in }» → «{ in one place }»: las llaves se separan, cuatro puntos marcan el encuadre |
| 6-9 | Foto de un espacio que vira de color (mapa térmico) y la pantalla del producto |
| 9-14 | Barra de prompt sobre el cielo con el nombre gigante detrás; el texto se teclea con zoom extremo |
| 14-17 | Lista de pasos «Processing / Generating / Assemble» que se marcan |
| 17-23 | Puntos de color que se ordenan y forman una foto; fotos que se apilan en abanico 3D con palabras alrededor |
| 23-30 | Degradado y lema entre corchetes de puntos; tarjeta final |

- Texto: aparece por letras con desenfoque, a veces con una imagen pequeña dentro de la palabra.
- Corte: seco y rápido (0,12 s de transición media).
- Cámara: zoom de 1 a 4 sobre la barra de prompt mientras se escribe.

## Cómo lograrlo
`teclea` para el prompt con `camara` muy cerca; las llaves son dos `span` que se separan con `sale`; las fotos en abanico con `rotateY` y `translateZ` escalonados.

## Errores a evitar
- Llaves sin los cuatro puntos: sin ellos no se reconoce.
- Degradados saturados: deben estar muy borrosos (blur 80 px o más).
