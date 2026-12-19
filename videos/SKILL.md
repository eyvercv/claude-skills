---
name: videos
description: Crea y edita videos de producto y marca - motion graphics (MP4) desde HTML animado por tiempo, en uno de treinta y un estilos, y montaje de material grabado o generado con IA (guion, cortes, raccord, diseño sonoro, música, mezcla, subtítulos). También replica el estilo de un video de referencia y lo guarda como estilo nuevo. Usar también para el banner animado del inicio de un README (PNG animado por idioma). Usar con "start motion design", "crea un video motion de X" (un tema o un proyecto), y para promo, teaser, anuncio, demo, loop o presentación en video de una app o marca, loop de interfaz, "haz un video como este", rehacer uno tras un cambio de marca, animación SaaS en 3D, toma de producto, personaje o ilustración animada, guion gráfico, efectos de sonido o música, ritmo ("se siente lento"), transiciones entre escenas, tipografía cinética, integrar un anuncio en video grabado, o "edita este video", "haz el guion de un reel", "que enganche". La voz se hace con `voces`; el concepto de campaña, con `marca`.
---

# Videos

## Primero: qué video y con qué voz

**1. Ruta.** Se dibuja en pantalla (interfaz, textos, producto animado) → **motion**, esta página. Ya hay planos, grabados o
de IA → **edición**, [edicion/montaje.md](edicion/montaje.md). Si mezcla las dos, manda el montaje y el motion entra como un plano más.

**2. Voz.** Antes de escribir guion, escenas o sonido tiene que estar claro si el video lleva **voz en off**, **diálogo creado por
IA** o una combinación razonada por escena, porque cambia el guion entero. Búscalo en lo que ya dijo el usuario. Si falta,
detente y pregunta solo eso, en una frase; mientras tanto puedes adelantar concepto, material y estilo.
- Si pidió el video sin voz, o es un bucle sin guion (monitor, galería, cambio de tema), no preguntes: declara «sin voz» en una línea.
- Con voz, sigue con la skill `voces`: las dos llenan el mismo `guion.json`, y ella hace casting, tomas y subtítulos.

**3. Estilo: lo elige el usuario en el catálogo.** Si va a editar o crear un video y no nombró estilo, abre el catálogo (si existe `catalogo/`) y sigue
con el guion mientras elige: `node catalogo/elegir.mjs --tarea "<qué video>" --tipo <anuncio|lanzamiento|voz|tutorial|explicar|demo|camara|historia|marca|producto|portfolio> [--emocion <calma|energia|humor|lujo|confianza|asombro|cercania|nostalgia|urgencia>]`
en segundo plano, y dile en una línea que el catálogo está abierto. Imprime una línea JSON al elegir o a los 5 minutos (`--minutos`):
`tipo` `estilo` (un id) o `mezcla` (tres ids: ritmo y cortes, transiciones, letra y color, de la misma emoción); `origen`
`usuario`, `azar` (pulsó «Elige tú») o `ninguno` (no eligió: sale un estilo al azar que encaja con el tipo, o una mezcla).
Usa `guias` y di en una línea qué salió. Sin navegador o si el usuario dice que elijas tú: `node catalogo/elegir.mjs --azar --tipo X`.
Cada estilo nuevo entra también en `catalogo/datos.js` con su clip de 6 s en `catalogo/pv/` (480 px, CRF 31, sin audio) y se pasa `node catalogo/elegir.mjs --prueba`.

**4. Límites.** El porqué de la campaña, la oferta y la identidad son de `marca`; quién habla y cómo, de `voces`. Aquí, todo lo que
se ve, la música y la mezcla. Un proyecto que necesita las tres sigue [proyecto-completo](../marca/references/proyecto-completo.md).

## Motion

Un HTML es todo el video: `render(t)` dibuja el segundo `t`. Sin animaciones CSS ni temporizadores, así cada
render da los mismos cuadros. Solo necesita Node 22+, Chrome y ffmpeg.
Si ya existe un HTML de Motion Design, reutilízalo. El render también acepta `window.renderAt(t)`, `window.TOTAL` y la promesa opcional `window.ready`. Conserva la estructura relativa de sus assets y verifica un cuadro antes de renderizar el video.

| Archivo | Para qué |
|---|---|
| `plantilla.html` + `base.js` | Punto de partida y piezas: `escena`, `palabras`, `aparece`, `traza`, `camara`, `cursor`, `ruta`, `revela`, `carrusel`, `curva`, `muelle`, `trozos` + `reparte`, `dicta`, `veloz`, `borra`, `cuenta`, `teclea`, `pon`, `tinte`, `tine`, `ranura`, `orbita`, `enfoca` |
| `render.mjs` | HTML → MP4, póster, hoja de contactos o un cuadro |
| `analizar.mjs` | Mide un video de referencia: duración, cortes, ritmo (segundos por escena y duración de cada transición), paleta, hojas de contactos |
| `navegador.mjs` | Chrome sin ventana; sirve también para capturar la app |
| `avanzado/` | 3D, personajes, Blender, sonido y video grabado. Se abre solo si el video lo pide. Adaptado de la skill `saas-animation` v2, publicado con permiso de su autor; no entra en la licencia MIT |
| `edicion/` | Montaje de planos ([montaje](edicion/montaje.md)), limpieza de silencios y errores al hablar ([limpieza](edicion/limpieza.md)), música por bloques ([musica](edicion/musica.md)), y mezcla, control y métricas ([entrega](edicion/entrega.md)) con `mezclar.mjs`; ganchos, reel a cámara y lanzamiento en cinco tiempos ([reel](edicion/reel.md)), efectos sobre una persona grabada y gradación ([efectos](edicion/efectos.md)), y cómo pedir planos a un modelo de video ([video-ia](edicion/video-ia.md)) |
| `cinetic/` | Dirección de lanzamientos, ocho efectos entre escenas, medidor de ritmo, música con licencia y revisión del MP4 ([LEEME](cinetic/LEEME.md)), y [42 películas de ejemplo](cinetic/peliculas.md) por lo que enseñan. De Leonxlnx, MIT |
| `continuidad.md` | Cómo se unen las escenas: dirección, velocidad en el corte, cursor, ritmo, un solo mundo para explicar |
| `estilos/` | Un archivo por estilo: cuándo usarlo, valores, tiempos y cómo lograrlo |
| `catalogo/` | El catálogo de estilos con preview, filtros por tipo y emoción, mezclas y el selector `elegir.mjs` (privado: no se sube a claude-skills) |
| `ejemplos/` | Videos completos y listos para adaptar: diecinueve HTML, cada uno con su MP4 y su captura |

## Elegir estilo

| Estilo | Se reconoce por | Para |
|---|---|---|
| [tira](estilos/tira.md) | Claro tipo Apple, un objeto físico protagonista | Comercio, herramientas cotidianas |
| [monolito](estilos/monolito.md) | Negro frío, una luz que viaja, capturas en perspectiva | SaaS, paneles, deporte |
| [obsidiana](estilos/obsidiana.md) | Negro y dorado, trazos que se dibujan, partículas | Acceso, seguridad, lujo, marca con mito |
| [editorial](estilos/editorial.md) | Mayúsculas anchas, cortes secos, bloques de color | Utilidades, extensiones, código abierto |
| [abisal](estilos/abisal.md) | Azul profundo, serif con cursiva, vidrio | Conocimiento, lectura, IA |

Anuncios para redes, de 10 a 60 s, con su ejemplo:

| Estilo | Se reconoce por | Para |
|---|---|---|
| [cápsula](estilos/capsula.md) | Píldora que cambia de texto y un punto que la golpea | Problema y solución con humor |
| [bloque](estilos/bloque.md) | Palabra gigante, un solo azul y olas que tapan la pantalla | Anuncio directo de servicios y pymes |
| [estela](estilos/estela.md) | Velocidad con rastro y saltos de cámara | Función nueva de software o IA |
| [relato](estilos/relato.md) | Narración palabra a palabra y mascota de pixeles | Explicar una idea, con voz o sin ella |
| [foco](estilos/foco.md) | Negro con un foco de color; cada objeto se vuelve el siguiente | Lanzamiento, portada, evento |
| [pasos](estilos/pasos.md) | Titular enorme tras el protagonista y láminas numeradas | Tutorial, guía |
| [collage](estilos/collage.md) | Papel rasgado y recortes; una barra de órdenes cambia la escena | Historia, cultura, viajes, o un producto que transforma algo |
| [vitrina](estilos/vitrina.md) | Luz de ventana, flores en sombra y el producto que llega girando | Producto físico: comida, cosmética, bebidas |
| [eclipse](estilos/eclipse.md) | Dos arcos de luz que pasan del teléfono al fondo, en negro y en blanco | Lanzamiento de una app, una sola promesa |
| [ánimo](estilos/animo.md) | Cada frase cambia el color del mundo y el ánimo del protagonista | Antes y después, hábitos, bienestar |
| [macro](estilos/macro.md) | Cámara pegada a la interfaz, pieza a pieza, que entra en un botón | Presentar una app real sin enseñarla entera hasta el final |
| [brisa](estilos/brisa.md) | Avisos que se amontonan y una gota de luz que los borra | Problema y solución con calma |
| [verso](estilos/verso.md) | Cada palabra se mueve como lo que significa | Manifiesto, voz, evento, cultura |
| [pulso](estilos/pulso.md) | Alterna oscuro y claro, y un círculo se vuelve cada cosa | Explicar un servicio por pasos, 15-40 s |
| [crónica](estilos/cronica.md) | Un mundo por frase (madera, papel, neón) y un «NO» que apaga el color | Contar un hecho real, historia de una marca |
| [aura](estilos/aura.md) | Fondo casi blanco, palabras que se enfocan una a una y la interfaz con un halo de color que gira | Función de IA o SaaS, lanzamiento con tono de keynote, video de README |
| [encargo](estilos/encargo.md) | Una mascota que va de encargo en encargo, cada uno un mundo con su color, unidos por latigazos de cámara | Agente o asistente de IA que hace cosas por el usuario |
| [pedestal](estilos/pedestal.md) | Cada forma se vuelve la siguiente y el producto acaba en un pedestal negro, una cualidad por ángulo | Hardware o producto de gama alta con cifras cortas |
| [punto](estilos/punto.md) | Anuncio tipo Apple: un punto de color sobre negro que es el punto final, el símbolo y el logo | Marca con un símbolo simple, tono keynote |
| [forma](estilos/forma.md) | Escultura 3D de láminas sobre gris de estudio y un prompt que se escribe y la transforma | IA, sonido o herramienta creativa que convierte una entrada en algo |
| [corchete](estilos/corchete.md) | Frases finas «{ entre llaves }», degradados borrosos, cielo en trama y fotos en abanico 3D | IA creativa, moda, fotografía |
| [escritorio](estilos/escritorio.md) | Reel vertical: portátil en un escritorio a oscuras, la interfaz es la única luz, titular fijo arriba | Demo rápida o «hecho con IA» en redes |

Piezas cortas, en bucle y sin guion, para redes, portfolio o cabecera:

| Estilo | Se reconoce por | Para |
|---|---|---|
| [monitor](estilos/monitor.md) | Esquina de un monitor en perspectiva; el tema claro se derrama desde el clic | Una sola interacción, vista de cerca |
| [galería](estilos/galeria.md) | Teléfonos que avanzan uno por segundo sobre un fondo de arte | Todas las pantallas de una app móvil |
| [órbita](estilos/orbita.md) | Una silueta que se transforma sin cortes y vuelve a ser el logo | Intro de marca, bucle de íconos |
| [muestra](estilos/muestra.md) | Cortes secos, una microinteracción por plano y cierre con vidrio | Portfolio, sistema de diseño, detalles de interfaz |

Para estos diecinueve, copia su archivo de `ejemplos/` en lugar de la plantilla y cambia contenido, colores e imágenes.

### Por contexto

| Contexto | Primero | También | Formato | Voz |
|---|---|---|---|---|
| Anuncio pagado en redes, que enganche en 1 s | cápsula | bloque, estela | 9:16 o 4:5, 10-20 s | Sin voz o una frase |
| Lanzamiento de una app | eclipse | aura, foco, punto | 16:9 y 9:16, 15-30 s | Sin voz |
| Anuncio de marca tipo Apple, «comercial con motion por código» | punto | forma, pedestal | 16:9, 20-30 s | Música |
| Producto de IA o de voz que transforma una entrada | forma | aura, corchete | 16:9, 20-30 s | Música |
| Reel de demo «hecho con IA» | escritorio | muestra | 9:16, 10-15 s | Música |
| Agente de IA que compra, paga o actúa solo | encargo | estela, aura | 16:9, 25-40 s | Sin voz |
| Función nueva de IA o SaaS | aura | estela, macro | 16:9 y 9:16, 15-30 s | Sin voz |
| Demo de SaaS o panel | monolito | macro, aura | 16:9, 25-40 s | Opcional |
| Video de README o portfolio | el estilo de la marca (aura en claro, monolito en oscuro, tira con objeto) | muestra | 16:9, 20-30 s | Sin voz |
| Bucle de cabecera o portfolio | monitor | galería, órbita, muestra | 5-10 s en bucle | Sin voz |
| Intro de marca, logo animado | órbita | obsidiana, foco | 3-8 s | Sin voz |
| Explicar una idea | relato | pulso, brisa | 30-60 s | Voz en off |
| Servicio local o pyme | bloque | cápsula, pulso | 9:16, 10-20 s | Opcional |
| Producto físico cotidiano | vitrina | tira | 9:16, 15-25 s | Música |
| Hardware o producto de gama alta | pedestal | foco, vitrina | 16:9 y 9:16, 20-30 s | Música |
| Tutorial o guía | pasos | macro | 20-60 s | Voz en off |
| Historia, manifiesto, cultura | crónica, verso | collage | 30-60 s | Voz en off |
| Antes y después, hábitos, bienestar | ánimo | brisa | 15-30 s | Opcional |
| Acceso, seguridad, lujo | obsidiana | pedestal | 16:9, 20-30 s | Sin voz |
| Utilidad, extensión, código abierto | editorial | muestra | 16:9, 15-30 s | Sin voz |
| Conocimiento, lectura | abisal | relato | 16:9, 20-40 s | Opcional |

**Si el usuario no elige** en el catálogo, vale lo que devuelve `elegir.mjs`; sin catálogo, escoge con esta tabla y dilo en una línea, sin preguntar; después ajusta a la marca que ya tiene.

**Variedad, siempre.** Nunca el mismo estilo, el mismo formato ni la misma canción para todos los proyectos. Antes de elegir,
mira [estilos/USADOS.md](estilos/USADOS.md): si el estilo ya lo usa otro proyecto del mismo portfolio, toma el de la columna «También» o
crea una variante, y anota ahí el nuevo. Cambia también la estructura (orden de escenas, claro u oscuro, duración), no solo los colores.
Los colores, la letra y el objeto son siempre los del proyecto; del estilo se toman el ritmo y los gestos. Con solo un tema,
sin proyecto, busca qué tiene de propio ese mundo y saca de ahí el objeto, la paleta y las palabras.

## Elegir técnica

La plantilla normal basta para casi todo. Sube de nivel solo si la idea lo pide; el render es el mismo para todas.

| Si el video necesita | Parte de | Lee |
|---|---|---|
| Interfaz real, titulares, cursor | `plantilla.html` | El estilo elegido |
| Interfaz volando en 3D, modelos GLB | `avanzado/template-3d.html` + `scripts/gl3d.js` | [engine-3d](avanzado/engine-3d.md) |
| Ilustraciones o personajes que se mueven | `avanzado/template-2d.html` + `scripts/puppet.js` | [engine-2d-puppet](avanzado/engine-2d-puppet.md) |
| Producto físico con luz de estudio, silueta | `avanzado/scripts/blender/` (pide Blender) | [blender](avanzado/blender.md) |
| Terminar dentro de un video grabado | `avanzado/scripts/compose_into_clip.py` | [into-footage](avanzado/into-footage.md) |
| Efectos en su instante exacto | `avanzado/scripts/mix.py` | [sound-and-music](avanzado/sound-and-music.md) |
| Un cambio entre dos escenas que no sea corte ni fundido | `cinetic/scripts/fx.py` | [effects](cinetic/references/effects.md) |
| Lanzamiento o anuncio con mucho ritmo | El estilo elegido | [launch](cinetic/references/launch.md) |
| Elegir la música | El mapa por bloques; candidatas con `cinetic/scripts/sound.py` | [musica](edicion/musica.md) |
| Juntar voz, música, ambiente y efectos | `edicion/mezclar.mjs` | [entrega](edicion/entrega.md) |

Antes de animar más de dos escenas seguidas lee [continuidad](continuidad.md). Antes de diseñar un anuncio lee [style-rules](avanzado/style-rules.md); si algo se ve mal, [pitfalls](avanzado/pitfalls.md).
Si una regla choca con el estilo elegido, manda el estilo.

Los `.py` piden `python -m pip install --user numpy scipy pillow opencv-python`. En Windows usa `python`, no `python3`,
con `PYTHONUTF8=1`. Si falta algo, dilo antes de empezar.

## Crear un video

1. **Material real.** Logo, colores y fuentes del proyecto, y capturas de la app con datos de ejemplo a escala 2.
   Nunca dibujes una interfaz que el producto no tiene ni inventes cifras, clientes o reseñas.
2. **Decide el final**: qué debe hacer quien lo ve (URL, tienda, registro). El resto se diseña hacia ahí.
3. **Guion numerado** antes de animar: segundo, escena, texto, qué se mueve y cómo se convierte en la siguiente.
   Anuncio, 8-20 s: 5-10 planos. Presentación, 25-35 s: logo y lema (3-4 s),
   3-5 funciones (4-6 s cada una, una sola idea y una sola acción), prueba o lista (3-4 s), cierre con lema y URL (4 s).
   En un anuncio continuo, anota qué elemento se conserva entre planos, a qué lado sale y por dónde entra el siguiente. Define el cierre y su llamada a la acción antes de fijar el primer plano. Aprovecha el material y las decisiones ya confirmadas para adelantar la revisión.
   Antes de los cuadros, tres pruebas: los **2 primeros segundos** ya muestran un cambio propio del producto (dibuja tres aperturas
   y elige una); **solo los textos**, leídos a su ritmo, explican qué hace; **sin los textos**, se ve qué cambió. Si un texto
   serviría para otra app, reescríbelo.
   Llena `avanzado/storyboard.html` con cuadros hechos con material real, captúralo
   (`node render.mjs storyboard.html guion.png --cuadro 0 --size 1920x1400`), muéstralo y **espera la aprobación**. Las notas
   no son aprobación: corrige y vuelve a mostrar. Sin guion solo los bucles cortos, los ajustes de tiempo o estilo, y si
   el usuario pide expresamente saltarlo.
4. **Copia** `plantilla.html` y `base.js` al proyecto (`marca/video/`). Los textos van en `T`, uno por idioma.
5. **Anima** con el archivo del estilo abierto. Usa sus tiempos, no los inventes. Pon todos los tiempos en un bloque arriba.
6. **Mira antes de codificar**: `node render.mjs video.html hoja.jpg --hoja`, `--cuadro 12.5` para un instante y
   `--hoja 3.1,3.2,3.3,3.4` para cada transición. Incluye el inicio, dos puntos del movimiento y la llegada. Revisa el centro visual, la dirección de cámara, los cruces de piezas y que el objeto que une los planos siga siendo reconocible.
7. Para un anuncio con clips derivados usa un solo render. Añade «--rapido --cortes 3,8.5,14» para insertar fotogramas clave en los inicios de plano. Recorta sin volver a dibujar con «ffmpeg -ss 3 -i out.mp4 -t 5.5 -an -c:v copy -movflags +faststart loop.mp4». Alinea los cortes con fotogramas enteros y revisa el primero y el último de cada clip. El modo rápido puede aumentar el tamaño, compara el peso antes de publicar.
   **Render**: `node render.mjs video.html out.mp4 --lang es --poster out.webp --at 2`. Tarda unas 3 veces la duración.
   Otro formato: `--size 1080x1350 --fps 60` (cambia el lienzo, no escala: la página debe adaptarse; para una copia más pequeña del mismo video, reduce el MP4 con ffmpeg). 4K: `--escala 2`, máximo dos a la vez. Fondo transparente: `salida.mov --alfa`.
8. **Revisa el MP4 final** con `analizar.mjs`, que muestra lo que de verdad quedó, y con
   `python cinetic/scripts/tempo.py out.mp4 --out ritmo.json --tail 1.2`: mira los tramos que marca y, si ya se entendieron, córtalos o
   mete otra consecuencia; si son una pausa a propósito, déjalos. Di qué comprobaste: los cuadros no son la reproducción.
9. **Música por mood.** Todo video lleva al menos una canción, o una mezcla de varias si la emoción cambia (por ejemplo tensión → hype
   en el giro). Las canciones están en `~\Sonidos\canciones`, con el mood en el nombre (`[Hype] Título.mp3`):
   `node edicion/canciones.mjs elegir <Mood> <proyecto>` da la menos usada de ese mood y la anota, para no repetir; `moods` y `listar` muestran
   el catálogo (⚠ = sin mood: escúchala con earshot `describe` y ponle uno con `mood <archivo> <Mood>`); `agregar <ruta> <Mood>` suma una nueva
   y `actualizar` relee la carpeta si se copian canciones a mano. El catálogo guarda la energía por segundo: busca el salto más grande para que
   caiga en el giro del video. Moods: Chill, Cinematic, Dark - Intense, Epic, Hype, Motivational, Mysterious - Ambient, Playful, Sad, Suspense.
   `node edicion/banda.mjs banda.json` arma los tramos con fundido cruzado y los efectos en su segundo, normaliza a -14 LUFS en dos pasadas y lo une
   al video (ejemplos: `banda-es.json` junto a los videos de Tamiz y Talvoz). **Sincronía, sola y obligatoria:** antes de mezclar llama a
   `edicion/sincronizar.py`, que lee los golpes visuales del video (picos de cambio entre cuadros), pone el *ataque* de cada efecto en el golpe
   más cercano (±0,45 s), elige el `desde` de cada canción que deja más golpes con un ataque a ≤40 ms (sin tramos con huecos; si no hay, busca
   en toda la canción) y rellena con woosh o clic los golpes fuertes que se quedan sin sonido. Después mide la mezcla final; si falta alguno,
   lo rellena y vuelve a mezclar una vez, y falla (código 3) por debajo del 80 %. Unos 10-20 s por video. No pongas los tiempos a ojo con las
   escenas del HTML: la escena empieza antes de que el elemento aterrice. Usa rutas `~/` en el JSON. Texturas (tecleo, latido, riser) no se mueven;
   `"fijo": true` deja un efecto donde está y `"sincronizar": false` o `--sin-sincronizar` saltan todo. Efectos listos: `~\Sonidos\gumroad-harrisonniap\sfx-essentials`
   (Woosh, Cinematic Impact, Metallic Riser, Reverse Crash, Mac Typing, Mouse Click, Ding, clics de cámara) y las bibliotecas de `real-sfx`.
   Revisa con earshot `timeline` (con `cues` = los golpes que imprime) que el cambio de emoción y los cortes coincidan, y que ningún tramo quede más de 6 LU por debajo del resto.
   Son canciones comerciales: solo para los videos propios del usuario; nunca se suben al repositorio público de skills.
10. **Sonido, con la imagen ya aprobada.** Guarda el master silencioso. Si hay mezcla, usa eventos con nombres estables para que un cambio de ritmo desplace también las señales. La página expone `window.EVENTS` (`[{ name, t }]`) hecho con los mismos tiempos;
   `node render.mjs video.html eventos.json --eventos` lo saca y `mix.py` coloca cada efecto en su momento. Con voz o música, la mezcla final es de `edicion/mezclar.mjs`, que comprueba niveles. No puedes oírla: dilo.
11. **Notas**: copia la página antes de cada ronda, aplica todas y guarda una versión nueva sin borrar las del usuario.

## Recursos de encuadre (Gumroad, @harrisonniap, gratis)

En `~\Sonidos\gumroad-harrisonniap\`: `frame-overlays` (30 marcos: película dañada, negro, binoculares, cerradura, polaroid),
`safe-zone` (zonas seguras de Instagram y TikTok para 9:16), `composition-guides` (tercios, proporción áurea, líneas guía, simetría),
`cinematic-fonts.pdf` (fuentes y el truco: tracking -1 y sombra suave) y `sfx-essentials`. Uso personal; no se suben al repositorio público.

## Banner animado de README

Para el inicio de un README (una app nueva o un banner por idioma), usa `banner-readme/`: genera un PNG animado de 1280×400 en el estilo del proyecto, legible en modo claro y oscuro. Los pasos están en `banner-readme/LEEME.md`.

## Replicar una referencia

1. `node analizar.mjs referencia.mp4 carpeta --breve`. Reutiliza la misma carpeta. Se comprueban las huellas del vídeo y del analizador antes de repetir el análisis. El resumen limita la paleta y los cortes, y conserva el detalle en datos.json. Usa --forzar si editaste las hojas. El resumen da el ritmo: segundos por escena y cuánto dura cada transición (`ritmo.transiciones` en datos.json); úsalo como tiempos del estilo. Si es un enlace, bájalo con la skill `descargar`; si la ruta tiene corchetes, cópiala antes a una sin ellos.
   Si dura más de un minuto, mídelo por tramos con `video.ts` de la skill `reanimate`.
2. Abre `hoja.jpg`, `entrada.jpg` (los 3 primeros segundos a 8 fps) y `cortes.jpg`. Los fundidos suaves no salen en
   `cortes`: se leen en la hoja.
3. Si el gesto es una sola curva, mídela: `ffmpeg -i ref.mp4 -vf "tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null -`
   da cuánto cambia cada cuadro. Donde sube y baja está la duración; el pico dice qué tan asimétrica es la curva. Haz lo mismo con tu render y compara.
   `python cinetic/scripts/study.py ref.mp4 --out estudio.json` señala cambios de escala y cuadros que mirar, y con `--pair A B` pone
   tu transición al lado de la original.
4. Anota: ritmo (segundos por escena), tipo de corte, cómo entra el texto, qué hace la cámara, fondo, tipografía,
   color de acento y el gesto que lo hace reconocible.
5. Compara el gesto con los estilos de arriba. Si coincide el gesto principal (no solo el color), **adapta** ese estilo: suma
   la variante en su archivo, con su referencia y lo que cambia. Si no coincide ninguno, **crea** uno con
   [estilos/_PLANTILLA.md](estilos/_PLANTILLA.md), nombre de una palabra, y suma su fila a la tabla de estilos y a la de
   contexto. Hazlo siempre, aunque el usuario solo pida el video: la referencia queda para la próxima vez.
6. Haz una escena de 5 s, compárala con la referencia lado a lado y corrige el archivo del estilo.

Se copia el **lenguaje** (ritmo, curvas, encuadre), no el contenido: ni logos, ni música, ni planos, ni personajes ajenos.

## Reglas que separan lo premium de lo simple

- **Una idea por escena** y un solo acento de color por titular.
- **Lo que entra frena** (`expo`, `sale`), **lo que se va acelera** (`entra`), **la cámara hace ambas** (`mueve`). Nada lineal, y nada rebota salvo que el estilo lo pida (cápsula, relato).
- **Solapa**: cada elemento arranca 60-120 ms después del anterior, antes de que termine.
- **Nada quieto del todo**, salvo la pausa antes del momento cumbre y el logo final: la cámara o la luz siguen con destino mientras se lee. Temblar o flotar sin motivo no cuenta.
- **Tiempo de lectura**: 0,3 s por palabra más 1 s. Si no alcanza, sobra texto.
- **La captura se ve grande**: acércate a la zona de la acción; si el texto de la interfaz no se lee a 480 px, acércate más.
- **El logo se construye**, no aparece: se traza, se abre, se imprime.
- **Cada plano se convierte en el siguiente**: una forma de este crece y es la próxima. Es el corte por defecto de un anuncio.
- **La dirección no se invierte**: nada de acercar y luego alejar. Un movimiento, una sola curva.
- **Rápido y luego lento por más tiempo**: la primera versión casi siempre va demasiado rápida.
- **Lo importante, al centro**; el logo final se centra por lo que se ve, no por el borde del archivo.
- **Principio y final limpios**: el primer y el último cuadro deben servir de miniatura.

## Antes de publicar

- **Marcas**: solo propias o con permiso. Un ejercicio para otra marca termina con «Ejercicio. Sin relación con <marca>.».
- **Material** con licencia para ese uso (video, fuentes, sonidos, modelos) y **afirmaciones** que el usuario pueda probar.
- **Privacidad**: quita datos personales y notificaciones de las capturas; pide permiso a quien aparezca.
- **ElevenLabs, Suno y otros de pago** gastan créditos del usuario: genera solo si lo pide.

## Entregar

Antes, la lista de [entrega](edicion/entrega.md). MP4 sin audio salvo que lo pidan (`--audio`, solo música con licencia), `.srt` si alguien habla, póster `.webp` y la fuente HTML junto
al video. GitHub no reproduce MP4 dentro de un README: enlaza el póster al archivo o usa un WebP animado corto.

## Ver también

| Si hace falta | Está en |
|---|---|
| Escenas 3D, ilustración animada, video del proceso, con código | `../diseno/mengto/INDICE.md` (búscalo con Grep) |
| El nombre exacto de un movimiento | `../animaciones/animation-vocabulary/GUIA.md` |
| 125 fichas de planos de producto, plantilla Remotion | `../biblioteca/video-shotcraft/references/shots/` |
| Uniones entre escenas con la velocidad igualada, subtítulos encima, cursor grande | `../biblioteca/hyperframes/internas/` (`cut-the-curve`, `seam-craft`, `captions-overlay`, `oversized-cursor`) |
| Proyecto hecho con HyperFrames o Remotion, diapositivas en vivo | `../biblioteca/hyperframes/skills/` |
| Persona hablando a cámara: cortar silencios y errores, reel con ritmo | `edicion/limpieza.md`, `edicion/reel.md`, `edicion/efectos.md`; más en `../biblioteca/herk-edit-kit/skills/` |
| Dirigir una película con planos generados por IA | `../biblioteca/openfilm/skills/film` (programa: `npx openfilm`) |
| Ideas y prompts de videos hechos con Opus 5.5 | `../biblioteca/videos-opus/README.md` |

Abre una sola ficha. La plantilla de esta skill va primero: lo demás es técnica o inspiración.
