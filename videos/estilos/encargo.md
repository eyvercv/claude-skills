# Encargo

**Referencia:** lanzamiento de un agente de IA con tarjeta de pago (nistal, X, 2026-12; 35,8 s, 1920x1080, 60 fps). **Gesto:** una mascota que es el producto va de encargo en encargo; cada encargo es un mundo con su color y su objeto 3D, y se pasa al siguiente con un latigazo de cámara desenfocado.

## Cuándo
Un agente, asistente o servicio que **hace cosas por el usuario** (compra, paga, invierte, responde, publica) y se puede mostrar en 6-10 casos concretos. Tono rápido y con humor, para X o LinkedIn.
No sirve sin mascota o símbolo con ojos (usa [estela](estela.md)), ni para un solo caso (usa [aura](aura.md)) o para explicar paso a paso (usa [pulso](pulso.md)).

## Valores
| | |
|---|---|
| Formato | 1920x1080 a 60 fps; a 30 el latigazo se vuelve un salto |
| Mascota | Esfera negra brillante con dos ojos en píldora blanca y un borde del acento. Cambia de gesto según el encargo: ojos `^ ^` al acertar, entrecerrados al vigilar, uno guiñado al terminar. 120-180 px; protagonista solo en la apertura y el cierre |
| Mundos | Uno por encargo, según su ánimo: negro `#020203` con halo verde abajo (ganar, abrir, cierre), gris claro `#e6e8ec`→`#f7f7f7` (comprar), negro con halo rojo `#c60c28` (alerta, pérdida, rechazo), rosa (afecto), beige (oficio). El halo es un radial grande desde una esquina, nunca un plano |
| Texto y acento | Blanco o negro según el fondo; la segunda línea del titular, en el acento `#03f764`. El acento cambia a rojo solo cuando el encargo sale mal |
| Tipografía | Grotesca redonda (SF Pro Display, Inter Display) 600 a 64-80 px, tracking −1 %; cifras de la interfaz en monoespaciada pequeña |
| Objeto | Uno por encargo, en 3D o con sombra de contacto (tarjeta, moneda, chip, candado, flores), a la derecha y girado 15-25°. Junto a él, una pieza real de la interfaz: chat, gráfico, recibo, aviso |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0-0,4 | La mascota llena la pantalla y se aleja hasta su tamaño (cámara de 8x a 1x, `sale`) |
| 0,6-1,1 | Las dos palabras de la marca entran a sus lados con desenfoque y se asientan |
| 1,7-2 | Latigazo: todo sube y se aleja, entra la segunda línea y el objeto girando desde abajo |
| 2-5,3 | Plano de lectura: el objeto sigue girando 3-5° y la luz cruza su superficie |
| 5,3 | Latigazo a un mundo claro: la tarjeta llena el cuadro desenfocada y se vuelve un abanico de cuatro |
| 7,5-30 | Un encargo cada 1,9-3,7 s (mediana 2,2 s): titular de dos líneas, objeto, pieza de interfaz que responde y la mascota que reacciona |
| 31,3-32,7 | Túnel: líneas del acento que pasan hacia el borde y la mascota que viene hacia la cámara |
| 33,6-35,8 | Pregunta final en dos líneas, y logo de la marca × la del socio con la URL |

- Latigazo entre encargos: 0,3-0,5 s (mediana medida 0,38 s). Acelera 0,25 s hacia el corte, corta en el cuadro más rápido y frena 0,15-0,3 s en el nuevo. El desenfoque va en la dirección del giro, de 40-80 px en el pico.
- La cámara gira además de moverse: el plano entrante llega inclinado 6-12° en Z y endereza mientras frena.
- Puente opcional: un objeto del encargo crece hasta llenar la pantalla (el visto bueno se vuelve el logo, el logo pasa a la moneda). Uno de cada tres cortes, no todos.
- Texto: palabra a palabra, 0,12-0,18 s entre palabras, entrando 40-60 px de lado con desenfoque direccional, en perspectiva (girado unos 10° en Y), y endereza al frenar.
- Dentro del plano, una sola consecuencia: la cifra sube, el gráfico avanza con la mascota montada en su punta, llega un mensaje, sale «Aprobado» o «Rechazado».

## Cómo lograrlo
```js
// Latigazo: el plano que sale acelera hacia arriba y gira; el que entra frena desde abajo.
const A = 7.52, W = .38;                                  // instante del corte y duración
veloz(sale1, (s) => [0, -entra(P(s, A - W * .65, W * .65)) * 900], t);
veloz(entra1, (s) => [0, (1 - sale(P(s, A, W * .5))) * 700], t);
entra1.style.rotate = `${(1 - sale(P(t, A, W))) * -10}deg`;

// Titular en perspectiva, palabra a palabra, con desenfoque de llegada.
enfoca('.e3 .w', t - E3, .1, { paso: .15, dur: .45, x: 50, blur: 16 });

// Mascota: la mirada cambia con un cuadro clave, no con un muelle.
ojos.dataset.gesto = t > E3 + 1.2 ? 'feliz' : 'atenta';
```
El túnel final son 40-60 rayas finas en `canvas` que salen del centro con `entra` y velocidad creciente; la mascota escala de 0,6 a 3 con `mueve`.

## Errores a evitar
- Un fundido o un deslizamiento lento entre encargos: el estilo es el golpe del latigazo.
- Mundos que cambian de color sin motivo. El color dice si el encargo salió bien, mal o es personal.
- Mascota en todos los planos a la misma escala: es más fuerte si aparece pequeña dentro de la interfaz y solo llena la pantalla al principio y al final.
- Más de dos líneas de titular o más de 6 palabras: a 2,2 s por encargo no se leen.
- Inventar productos ajenos (marcas de tarjetas, acciones, cromos) para un video real: usa los objetos del propio producto o genéricos.
