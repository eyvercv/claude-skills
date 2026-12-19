# 50 animaciones cortas en canvas

Para portfolio, redes, cabecera de README o como plano de un video. Una pide una frase al estilo de la tabla y estas reglas.

## Plantilla común

- Un solo HTML: CSS en línea, JS sin librerías y canvas 2D (el 3D se proyecta a mano).
- Espacio fijo de 912×600 y una función `draw(ctx, t)` con `t` de 0 a 1: 2 s de movimiento, 1 s quieto y repetir.
- Tres curvas: salida `cubic-bezier(0.16,1,0.3,1)`, deslizar `(0.65,0,0.35,1)` y aterrizar con rebote `(0.34,1.56,0.64,1)`.
- Paleta de cuatro: tinta, hueso, blanco y un acento; colores y letra los del proyecto. Las fuentes cargan antes del primer cuadro.
- Nada se corta en el borde y el último cuadro sirve como imagen fija.
- Variantes: otro acento y otras letras; 4 s en vez de 2; lienzo de 1080×1350 para Instagram; textos y cifras reales; un botón que grabe un bucle y lo descargue (`MediaRecorder` sobre `canvas.captureStream()`). Para MP4 exacto, el `render(t)` de `videos`.

## Catálogo

**Letra**
- Tipografía cinética: palabras que entran una a una con peso y escala distintos.
- Anillo de texto: letras en un círculo de ~296 de radio que gira; las de atrás al 16 %.
- Panel de aletas: cada letra cae como en un tablero de estación.
- Máquina de escribir: el texto se teclea en mono con cursor y luego se pulsa enviar con onda.
- Descifrar: palabras que empiezan como símbolos cambiantes (~15 por segundo) y se resuelven de izquierda a derecha.
- Rotulador: un titular y trazos a mano que rodean, subrayan y señalan la palabra clave.
- Bandas que corren: dos franjas inclinadas en sentidos opuestos con texto en bucle.
- Contador grande: un número que sube a su cifra con dígitos de ancho fijo, frenando al llegar.
- Extrusión: un número con ~46 capas de profundidad cuya dirección gira como una luz.
- Cifra de píxeles: el número se arma con cuadritos que llegan girando; sus posiciones salen de dibujar el número en un canvas oculto.

**Interfaz**
- Teléfono en órbita y trío de teléfonos (laterales girados ~30°) que suben uno tras otro.
- Teléfono que se desplaza: la app sube ~320 px con barra de pestañas fija y marca de dedo.
- Recorrido con cursor: el cursor viaja, pulsa (escala al 86 %) y abre algo.
- Avisos que caen y empujan a los anteriores; el último dibuja su marca.
- Conversación: burbuja, escribiendo… y la respuesta crece hasta una tarjeta de video.
- Paleta de órdenes: se teclea una búsqueda y la barra de selección baja de fila en fila.
- Tarjeta que se voltea 180° en perspectiva, de un texto a un video.
- Abanico de cartas: cinco cartas apiladas que se abren de −36° a +36°.
- Carrusel en anillo 3D con nueve tarjetas y puntos que marcan la activa.
- Capas que se separan en isométrico: fondo, maquetación, letra y movimiento, cada una con su etiqueta.
- Antes y después: un tirador revela el diseño terminado sobre el esquema gris.
- Rejilla de baldosas que aterriza desde el centro con un leve rebote.
- Barrido con punto: una barra de progreso termina y un punto crece hasta llenar el cuadro y dice «Hecho».

**Datos**
- Línea que se dibuja por nueve puntos con brillo en la punta, cifra que cuenta y píldora de porcentaje.
- Anillo que se llena hasta el 86 % encendiendo 72 marcas mientras cuenta el número.
- Barras 3D en ola diagonal con la cámara orbitando ~30°.
- Radar de seis ejes cuya forma pasa de unos valores a otros.
- Proceso en escalera: tres tarjetas unidas por una línea que las activa y marca como hechas.
- Enjambre de agentes: un centro, nodos que se conectan y pulsos que viajan por las líneas.
- Globo con rejilla y arcos de rutas que se dibujan escalonados.

**Formas y 3D**
- Ciudad isométrica en 5×5 que sube en ola diagonal; la torre del centro, en acento.
- Pila de 27 cubos, cubo que se despliega y se cierra, y plano técnico que se dibuja con medidas.
- Terreno de malla (46×24), campo de puntos con olas y semitono con onda circular.
- Toro de alambre, hélice de ADN, cinta que se enrosca y túnel de cuadros que avanza en bucle.
- Esfera de ~1.100 partículas que pasa de rejilla plana a esfera (espiral de ángulo áureo).
- Anillos en órbita alrededor de una esfera, delante brillantes y detrás tenues.
- Gotas líquidas que se funden, forma que muta (círculo, cuadrado, triángulo, flor con 200 puntos) y collage de papel con cinta.
- Póster suizo que se arma sobre una rejilla.

**Marca**
- Sello que gira con texto en anillo y aterriza el logo en el centro.
- Logo trazado con barridos de máscara y un punto que cae, rebota y suelta una onda.

Pon en profundidad lo cercano más grande y brillante y dibuja primero lo lejano. Escalonado típico: 0,045-0,17 de `t` entre piezas.

Fuente: «50 Claude animations» de [Upscale Creative Club](https://upscalecreativeclub.com/claude-animations), resumido con palabras propias.
