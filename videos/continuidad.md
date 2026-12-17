# Continuidad: que la película parezca una sola

Para anuncios y presentaciones de más de 8 s. Si choca con el estilo elegido (editorial y muestra viven del corte seco), manda el estilo. Adaptado de otras skills: créditos al final.

## 1. El corte lleva la velocidad

Se corta **a mitad del movimiento**, no cuando ya paró. Lo que entra sigue con el mismo eje, sentido y velocidad de lo que sale.

| Cambio | Sale | Entra | Para |
|---|---|---|---|
| **Lateral** (por defecto) | 0 → −230 px, 0,3 s, acelera | +230 → 0 px, 0,3 s, frena | Entre escenas |
| **Hacia dentro** | escala 1 → 1,2, desenfoque 0 → 10 px, 0,2 s | 0,75 → 1, 10 → 0 px, 0,5 s | Seguir con la misma idea |
| **Hacia fuera** | 1 → 0,8 | 1,25 → 1 | Llegada: el remate, el logo |
| **Palabra a palabra** | cada palabra sale 0,022 s después de la anterior | entran cada 0,05 s y cada vez más juntas | De un titular a otro |
| **Reenfoque** | desenfoque 0 → 10 px sin perder opacidad | 10 → 0 px | Cambio de estado de la misma pantalla, una vez cada 8 s como mucho |

- **En profundidad manda el signo.** Si lo que sale se encoge, lo que entra también llega encogiéndose (desde 1,25). Salir alejándose y entrar creciendo desde pequeño es el error más común: se nota raro y nadie sabe por qué.
- 230 px es el 12 % de un cuadro de 1920: escala con el lienzo. No hace falta salir del todo.
- La opacidad de lo que sale acaba al 25-30 % de su recorrido, con su propia curva lineal; lo que entra empieza en 0,35, no en 0.
- Desenfoque: 10 px en textos, 18-20 px en pantallas completas. Se aplica al contenedor.
- **Fondo siempre opaco** detrás de las escenas: en el cruce se ve un instante de blanco si no.
- La distancia de salida y de entrada, y su duración, iguales: son las dos mitades de una misma curva.

## 2. Una corriente por película

Elige una dirección dominante (casi siempre hacia la izquierda) y reserva las demás: **arriba** para concluir, **hacia dentro** para profundizar, **hacia fuera** para llegar. Rompe la corriente una sola vez y con motivo. Dos o tres tipos de transición en toda la película, no uno distinto por corte.

Antes de animar, una línea por corte en el guion: `12,4 s · sale: tarjeta, izquierda · entra: titular, izquierda · quién los une: el punto rojo`. Si no puedes llenarla, el corte aún no está pensado.

## 3. Todo tiene una causa

- Nada empieza porque sí: un clic, un golpe o una palabra lo provoca, **en el mismo cuadro**.
- Nada flota para parecer vivo. En una pausa larga, lo que mueve el cuadro es la historia: contenido que sigue llegando, una cámara con destino, la interfaz que trabaja.
- Antes del momento cumbre, de 0,3 a 0,75 s de quietud. Sin ella no hay cumbre.
- Entradas de hasta 0,8 s, salidas a un 75 % de eso, y un grupo entero en menos de 0,5 s de desfase.

## 4. Cursor protagonista

Un cursor a tamaño real desaparece en un video. Grande (7 % del ancho del cuadro; 5 % dentro de una interfaz), con sombra.

- Entra **desde fuera del cuadro** en un solo trazo, 0,4-0,9 s, frenando. Nunca aparece con un fundido.
- La **punta** cae en el centro del objetivo y es el centro de la pulsación: 1 → 0,84 en 0,1 s, de vuelta en 0,22 s. El botón reacciona aparte, al mismo tiempo.
- Cuando no le toca, se aparta; no tiembla ni tapa.
- Sale del cuadro, o empieza en el último 0,3 s el viaje hacia el clic de la escena siguiente y lo termina allí: une las dos.

## 5. Explicar algo largo (más de 60 s)

Un gráfico nuevo cada pocos segundos obliga a empezar de cero a entender cada vez. En su lugar:

- **Un solo mundo** que no se borra: lo dibujado se queda donde estaba y la cámara viaja entre tres alturas (mundo, zona, detalle), de una a la vecina. Arriba, abajo, izquierda y derecha significan algo siempre igual.
- **Un solo elemento encendido**; lo demás, visible pero apagado (1,0 el activo; 0,56 el contexto; 0,33 lo ya dicho). La etiqueta lleva el brillo de su pieza.
- **Promesas a la vista**: deja un hueco vacío al principio, vuelve a enseñarlo en cada cambio de sección, llénalo delante del espectador y termina en la imagen con la que empezaste.
- Unas 20 palabras en pantalla por sección. Si una forma no merece una palabra, no se dibuja.
- Un objeto que viaja y cambia de estado lleva la historia; nunca salta de sitio.
- La cámara se mueve primero y la cortina después, o las dos en un solo gesto. Un movimiento, una pausa y otro sobre lo mismo se leen como un fallo.

## 6. Ritmo

- Lo que se tiene que recordar queda quieto: 1 s el logo, 0,5 s tras una entrada en grupo. La apertura completa, 3 s o más.
- Interacciones a la velocidad de una persona: quien mira tiene que poder repetirlas.
- Un grupo entra **cada vez más rápido**, con una imagen física detrás (repartir cartas), nunca a paso constante.
- Un efecto protagonista por plano, y ninguno repetido como protagonista en la misma película.
- Con música: el corte a menos de 3 cuadros del golpe, y como mucho 3 sacudidas de todo el cuadro en la película. Los demás golpes mueven solo una pieza.

## 7. Revisión antes de entregar

- [ ] Cada corte, con `--hoja` de 4 cuadros (2 antes y 2 después): mismo sentido a los dos lados, y en profundidad, mismo signo.
- [ ] Ningún cuadro blanco ni vacío en un cruce.
- [ ] Ningún movimiento de toda la pantalla al ritmo de la música.
- [ ] Cada clic provoca algo en su cuadro.
- [ ] El último cuadro está quieto y sirve de portada.

## Créditos

Reescrito y adaptado a `render(t)`; los originales usan otras herramientas.
- Partes 1 a 4: [hyperframes](https://github.com/heygen-com/hyperframes) (HeyGen), skills `motion-doctrine`, `seam-craft`, `cut-the-curve` y `oversized-cursor`. [Apache 2.0](licencias/APACHE-2.0.txt).
- Parte 5: [herk-edit-kit](https://github.com/nateherkai/herk-edit-kit), skill `video-storytelling`. [MIT](licencias/herk-edit-kit-MIT.txt).
- Parte 6: `video-shotcraft`. [Apache 2.0](licencias/APACHE-2.0.txt).
