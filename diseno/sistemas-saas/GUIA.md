# Sistemas SaaS

Medidas de dos referencias de interfaz SaaS ya leídas, para no volver a abrir sus webs. Están escritas con palabras propias. Los colores y la letra siempre son los de la marca del proyecto; de aquí se toman tamaños, radios, estados y composición. Catálogo visual: `marca/catalogo/index.html` (filtro «Sistemas»).

## Cuándo usar cada una

| Referencia | Úsala para | Sensación |
|---|---|---|
| **AgenticUI** (agenticui.dev, de pago) | Paneles de agentes, bandejas, chats con IA, tablas de estado | Denso, preciso, azul de estado sobre neutros |
| **fish.audio** (fish.audio/es) | Landing y app de producto creativo o de IA de consumo | Papel cálido, titulares finos, pastillas negras, lienzo pintado |

AgenticUI es un sistema **de pago** (registro npm privado y tokens cerrados): no se copia su código ni sus tokens. Solo se usan las medidas públicas de su documentación, que están aquí. fish.audio es una web: se toma su lenguaje, no su contenido ni su marca.

## AgenticUI

### Fundamentos
- **Letra**: Inter Tight para titulares (display 500, h1 600, h2 y h3 300: titulares finos y grandes), Inter para cuerpo y botones, JetBrains Mono para código. Tamaños de cuerpo 16 (tracking −0.3), 14, 13 (etiqueta de botón md y cuerpo de aviso) y 12.
- **Radios**: 4, 6, 8, 12, 16, 20, 30, 50, 9999. Regla: **controles en píldora (9999); superficies en 20–30** (tarjeta y modal 30, chat y barra lateral 20, menú y tabla 16, tooltip de varias líneas 10).
- **Espacio**: 2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 32, 40, 48, 64, 96, 128, 200. Gap entre chips 4.
- **Superficies**: sin borde, separadas por sombra (tarjeta, desplegable, cajón, modal, botón). Borde de 0.5–1 px solo en menús y listas.
- **Color**: grupos semánticos (fondo, contenido, borde, campo, capa, botón, insignia, aviso). Un único acento azul marca el estado: encima de un control (`Hover Blue`), borde activo y texto de acento. Neutros en 12 pasos; rojo, verde, naranja, amarillo, morado, verde azulado y rosa solo para insignias y avisos. Transparencias del negro al 5/10/20 % para capas.
- **Iconos**: 13, 14, 16, 20, 22 (navegación), 24, 32. Siempre del mismo catálogo, nunca redibujados.
- **Movimiento**: solo transform y opacidad; con movimiento reducido, instantáneo. Barra lateral: 250 ms al entrar, 200 ms al salir.

### Primitivas
| Pieza | Medidas y reglas |
|---|---|
| Botón | lg 44 (por defecto), md 36, sm 24; padding con icono 20/16/12. Estilos: primario, destructivo, destructivo suave, secundario, secundario con borde, fantasma. Grupo de botones: mismo ancho, gap 8 |
| Botón de icono | fantasma por defecto, secundario o con borde; mismos tres altos |
| Desplegable | 44/36/24, fantasma o con borde, chevron que gira |
| Campo de texto | md 56 con **etiqueta flotante**, sm 32; prefijo («$») y sufijo («px»). Lleno, el borde se refuerza al pasar encima |
| Select | 240 de ancho; simple o múltiple; los elegidos como insignias (hasta 3 y «+N»); lista con scroll a partir de 10 opciones |
| Casilla, radio | anillo de 16 dentro de un objetivo de 24×24; casilla con estado indeterminado; grupo de radios de 2 a 7 con flechas que dan la vuelta |
| Interruptor | sm 18, lg 24; con aspecto de vidrio líquido |
| Pestañas | píldora (por defecto), píldora con acento, recta, subrayada; sm 24, lg 36 |
| Grupo de alternancia | md 36 (icono 16), sm 24 (icono 13); selección única |
| Insignia | sm 20, lg 24; suave (por defecto) o sólida; 10 colores; solo la X es pulsable |
| Avatar | 16–64 (por defecto 32); foto, iniciales, «+N» o 3D; esqueleto hasta que carga |
| Progreso | barra de **ticks segmentados** (48, 20, 12 o 10 ticks de 8 de alto con gap 2) y el porcentaje al lado |
| Esqueleto | antes de **toda** imagen o carga: imagen 96, botón 96×36, título 180×20, línea 12 |
| Tooltip | abajo por defecto; píldora de una línea o caja de radio 10; ancho máximo 128 |
| Enlace | al pasar encima se subraya y la flecha se desplaza |
| Imagen | 1:1, 4:3, 16:9, 21:9; radio 30 |

### Componentes
| Pieza | Medidas y reglas |
|---|---|
| Búsqueda | **lg 320×56, sm 240×36**, píldora sin borde, atajo de teclado como chip; puede plegarse a un círculo de 56/36 y abrirse al enfocar |
| Tarjeta | radio 30, fondo secundario, sombra de tarjeta, padding 32/24/8; un botón al pie ocupa la fila, dos se reparten |
| Modal | sm 400, md 480; en móvil hoja inferior; radio 30, padding 32, gap 24; cierre con botón de icono md |
| Fila de lista | alto 56, padding 8/16, punto de no leído, insignias; encima: fondo azul suave con radio 16 |
| Menú | cuenta, simple, con atajos, con imagen (400 de ancho); radio 16 |
| Barra lateral | 247 de ancho, radio 20; enlaces con icono, secciones o árbol |
| Menú de navegación | icono 22, texto 16, el activo en píldora |
| Tabla | 960 de ancho, radio 16; columnas tipo agente, estado, confianza, coste, tareas, responsable; las flexibles bajan hasta 136 |
| Chat | caja de 128 de alto con radio 20 o compacta de 48; adjuntos, plegados y arrastrar y soltar |
| Contexto usado | medidor 0/15/50/75/100 con color por tramo |
| Pasos | barra de 180×8 |
| Paginación | simple o numerada; pastillas de 24×8 la actual y 8×8 las demás |
| Aviso (toast) | info, éxito, advertencia, destructivo; **tarjeta oscura con degradado hacia el color del tono** |
| Banner | info, advertencia, error; grande con icono o pequeño sin él |
| Acordeón | sm (título 13) o lg (cuerpo 14); signo + o chevron |
| Vacío | icono 24, título h3, gap 8, padding 24, `role=status` |
| Archivo | tarjeta lg de 156 de ancho; documento, código, video, imagen, audio |
| Cuestionario | suelto (padding 16, radio 20) o en página (32, radio 30) |
| Slider | barra fina de 8, de 36 con etiqueta, con 3 o 5 paradas |

### Pantallas tipo
- **Chat con agente** (1280×800): barra lateral, conversación con pasos del agente, compositor abajo y botón para bajar al final.
- **Bandeja**: búsqueda, pestañas, tabla con casillas, insignias y avatares; el detalle se abre en modal.

### Lo que lo hace reconocible
Píldoras para todo lo que se pulsa y radios de 20–30 para lo que contiene; superficies sin borde separadas por sombra; un solo azul para el estado; titulares grandes en peso fino; esqueleto antes de cualquier carga; progreso en ticks; avisos oscuros con degradado; accesibilidad escrita en cada pieza (tabulación itinerante, `aria-*`, foco visible).

## fish.audio (medido en diciembre de 2026)
- **Fondo** papel cálido `rgb(250,248,245)`; texto casi negro `#0F0E0D`. Letra **Onest** (variable, OFL): h1 48 en peso 400, h2 36 en 400. Titulares finos, nunca negrita.
- **Botones**: píldora negra `rgb(29,29,28)`, radio 9999, 14 px peso 500; el secundario, píldora blanca con borde fino.
- **Héroe**: un **lienzo pintado** de pasteles (manchas suaves tipo acuarela) con una tarjeta blanca flotante encima que contiene la herramienta real; nada de capturas falsas.
- **Pestañas segmentadas** en píldora para cambiar de modo dentro de la tarjeta.
- **Barra de anuncio** arriba con una etiqueta «Novedad» en píldora.
- Mucho aire: secciones separadas por 96–128, cuadrículas de tarjetas con radio 16–24 y sombra apenas visible.

## Cómo aplicarlas en una marca propia
1. Toma de aquí medidas, radios, estados y composición. Colores, letra y logo, de la marca (skill `marca`).
2. Mezcla: la búsqueda de 56 y los ticks de AgenticUI caben dentro del papel cálido y las píldoras de fish.audio (así se hizo en la app de música de diciembre de 2026).
3. Pasa después la revisión de `principios` y lo de «Lo que vale siempre» de `diseno`.
