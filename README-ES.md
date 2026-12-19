<p align="center">
  <img src="./.github/banner-es.png" alt="claude-skills" width="100%">
</p>

<p align="center">
  <b>Las skills de Claude Code con las que diseño, animo y documento mis proyectos.</b><br>
  <i>Para que una app nueva nunca salga simple.</i>
</p>

<p align="center">
  <a href="#qué-hay">Qué hay</a> ·
  <a href="#instalar">Instalar</a> ·
  <a href="#cómo-se-usan">Cómo se usan</a> ·
  <a href="#créditos-y-licencias">Créditos</a>
</p>

<p align="center"><sub><a href="README.md">English</a> · Español</sub></p>

<p align="center">
  <img src="./imagenes/estilos.webp" alt="La misma app de reservas en los seis estilos: Tira, Monolito, Obsidiana, Editorial, Abisal y Suizo" width="900"><br>
  <sub>El mismo encargo en los seis estilos: Tira, Monolito, Obsidiana; Editorial, Abisal y Suizo</sub>
</p>

## Qué hay

Una skill es una carpeta con un `SKILL.md`: instrucciones que Claude lee solo cuando la tarea las necesita.

### Diseño

| Skill | Qué hace |
|---|---|
| [`diseno`](diseno/SKILL.md) | **Todo el diseño en una skill.** Claude solo carga una página corta con lo que vale siempre y una tabla que dice qué guía abrir: estilos propios, Apple, vidrio, componentes, datos extremos, móvil, scroll. Las de abajo son guías suyas |
| [`animaciones`](animaciones/SKILL.md) | **Todo el movimiento en una skill**: curvas, duraciones, gestos, interrupción, cuadros perdidos y revisión. Resume las guías de Emil Kowalski y enlaza cada una |
| [`disenar-apps`](diseno/disenar-apps/GUIA.md) | Crea y rediseña apps y webs: direcciones limpias, espacio, movimiento, portada, acceso, lista de entrega, [páginas que se cuentan al bajar](diseno/disenar-apps/scroll.md) y veintidós estilos |
| [`lanzar-app`](lanzar-app/SKILL.md) | Lleva una app de la idea al producto publicado: marca, interfaz, animaciones, instalador, pruebas, video, repositorio, Release y portfolio. Dice qué skill toca en cada paso y trae la receta de escritorio en Rust que salió de Alvuelo |
| [`diseno-apple`](diseno/diseno-apple/GUIA.md) | Revisa y crea interfaces con las Human Interface Guidelines de Apple. Le sumé [`web-motion.md`](diseno/diseno-apple/references/web-motion.md): espacio, curvas y escenas para la web |
| [`marca`](marca/SKILL.md) | Logo, tipografía y paleta juntos y medidos, con manual de marca. Le sumé [campañas](marca/references/creative-direction.md) y [percepción y dirección de arte](marca/references/perception.md), [fuentes](marca/references/fuentes.md) y el [orden de un proyecto completo](marca/references/proyecto-completo.md). También resuelve partes sueltas: [nombre](marca/references/naming.md), [voz](marca/references/voice.md), [moodboard](marca/references/moodboard.md), [iconos](marca/references/icons.md) con auditoría, [jerarquía visual](marca/references/hierarchy.md) y el brief para un diseñador externo. Para una app sin marca, estudia la competencia en internet, pregunta cuántas versiones mostrar, las presenta en un artifact y guarda cada una como estilo. Tarjetas, tableros y manuales salen en inglés, español o turco. |
| [`principios`](diseno/principios/GUIA.md) | Los 52 principios de diseño de RPDC (Fitts, Hick, Miller, Doherty, Tesler, Gestalt…) resumidos por mí: cada uno como regla para interfaces con su límite, y una revisión rápida antes de entregar |
| [`sistemas-saas`](diseno/sistemas-saas/GUIA.md) | Medidas de dos referencias SaaS con palabras propias, para no volver a abrirlas: AgenticUI (controles en píldora, búsqueda de 56, progreso en ticks, avisos oscuros) y fish.audio (papel cálido, titulares finos, pastillas negras, héroe pintado). Colores y letra siempre de la marca del proyecto |
| [`estados`](diseno/estados/GUIA.md) | Todos los estados que puede necesitar un botón o control (cargando, error, confirmar, mantener…) y sus reglas. Resumido con mis palabras de [Upscale Creative Club](https://upscalecreativeclub.com/guides), igual que `gusto`, el movimiento de landing, las guías de reel, efectos y video con IA, y la ficha de pitch deck y LinkedIn de `marca` |
| [`gusto`](diseno/gusto/GUIA.md) | Escribe el gusto antes de diseñar (lista de nunca, números exactos, referencias) y seis paletas de 3 colores y 1 letra |
| [`liquid-glass`](diseno/liquid-glass/GUIA.md) | Vidrio que curva lo que tiene detrás, para barras de navegación, botones y tarjetas en la web |
| [`uso`](mods/uso/hooks/register.tsx) | Mod de Claude Code, siempre a la vista junto al prompt. Barras con el uso de 5 horas, de la semana y del gasto extra del mes, y una fila con el modelo, el esfuerzo, el contexto frente al límite de `/autocompact`, los tokens de la sesión (con los de los subagentes) y un consejo para gastar menos. Se instala poniendo la carpeta en `CLAUDE_CODE_PLUGIN_DIRS` de `~/.claude/settings.json` |
| [`uso` para Codex](codex/uso/uso.js) | Las mismas barras de 5 horas y de la semana, con cuenta atrás, en la barra de estado de Codex. Copia `uso.js`, regístralo con `codex mcp add uso -- node /ruta/uso.js`, actívalo con `codex features enable tui_extensions_statusline` y pon `status_line_provider = { server = "uso", tool = "uso" }` bajo `[tui]` en `~/.codex/config.toml` |

### Estilos

Los treinta estilos viven en [`disenar-apps`](diseno/disenar-apps/GUIA.md). Cada uno tiene guía (colores, tipo, composición, movimiento, lo que no se hace), ejemplo que abre en el navegador y captura del proyecto real.

| Estilo | Se reconoce por | Para | Referencia | Ejemplo |
|---|---|---|---|---|
| [tira](diseno/disenar-apps/referencias/tira/guia.md) | Claro, silencioso, un objeto del oficio | Comercio, uso diario | App de caja para tiendas | [HTML](diseno/disenar-apps/referencias/tira/ejemplo.html) |
| [monolito](diseno/disenar-apps/referencias/monolito/guia.md) | Negro frío, un acento cobalto, Geist | Paneles, SaaS, deporte | Monad | [HTML](diseno/disenar-apps/referencias/monolito/ejemplo.html) |
| [obsidiana](diseno/disenar-apps/referencias/obsidiana/guia.md) | Grafito, dorado mate, símbolo de trazo | Acceso, seguridad, lujo | Jano Gate | [HTML](diseno/disenar-apps/referencias/obsidiana/ejemplo.html) |
| [editorial](diseno/disenar-apps/referencias/editorial/guia.md) | Mayúsculas anchas, bloques planos | Utilidades, extensiones | Media Downloader | [HTML](diseno/disenar-apps/referencias/editorial/ejemplo.html) |
| [abisal](diseno/disenar-apps/referencias/abisal/guia.md) | Azul profundo, serif con cursiva, vidrio | Lectura, notas, IA | YouTube2MD (antes de su marca de 2026) | [HTML](diseno/disenar-apps/referencias/abisal/ejemplo.html) |
| [suizo](diseno/disenar-apps/referencias/suizo/guia.md) | Blanco, mono pequeña, un solo rojo | Portfolios, estudios | eyvercv | [HTML](diseno/disenar-apps/referencias/suizo/ejemplo.html) |
| [grabo](diseno/disenar-apps/referencias/grabo/guia.md) | Blanco, un punto naranja con ranura, Bricolage en minúsculas | Herramientas de consumo, descargas | Grabo (antes Media Downloader) | [HTML](diseno/disenar-apps/referencias/grabo/ejemplo.html) |
| [toma](diseno/disenar-apps/referencias/toma/guia.md) | Sala oscura, lima, Unbounded ancha, esquinas rectas | Vídeo, cine, medios | Media Downloader (propuesta de marca B) | [HTML](diseno/disenar-apps/referencias/toma/ejemplo.html) |
| [luces](diseno/disenar-apps/referencias/luces/guia.md) | Tarima oscura, tres luces de juez, condensada enorme | Deporte, eventos, estados en vivo | Monad (propuesta de marca A) | [HTML](diseno/disenar-apps/referencias/luces/ejemplo.html) |
| [discos](diseno/disenar-apps/referencias/discos/guia.md) | Rojo, azul y amarillo con valor fijo, Archivo ancha, una barra | Cantidades, gimnasio, inventario | Monad (propuesta de marca B) | [HTML](diseno/disenar-apps/referencias/discos/ejemplo.html) |
| [arcos](diseno/disenar-apps/referencias/arcos/guia.md) | Verde bosque, rosa, Bitter, arcos que crecen del suelo | Progreso, salud, hábitos | Monad (propuesta de marca C) | [HTML](diseno/disenar-apps/referencias/arcos/ejemplo.html) |
| [barra](diseno/disenar-apps/referencias/barra/guia.md) | Borgoña y coral, letra ancha cortada por una barra que se dobla | Marcas sin símbolo, deporte, carteles | Monad (propuesta de marca D) | [HTML](diseno/disenar-apps/referencias/barra/ejemplo.html) |
| [cerradura](diseno/disenar-apps/referencias/cerradura/guia.md) | Grafito y una luz ámbar, placa con una persona recortada | Acceso, recepción, seguridad sin azul | Rostra Pro (antes de su marca Llave) | [HTML](diseno/disenar-apps/referencias/cerradura/ejemplo.html) |
| [paso](diseno/disenar-apps/referencias/paso/guia.md) | Superficies en voltio, tinta, mayúsculas condensadas, esquinas rectas | Gimnasio, torniquetes, carteles | Rostra Pro (propuesta de marca B) | [HTML](diseno/disenar-apps/referencias/paso/ejemplo.html) |
| [renglon](diseno/disenar-apps/referencias/renglon/guia.md) | Papel claro, Azeret Mono, resaltador detrás del texto | Documentos, transcripciones, notas | YouTube2MD (propuesta de marca A) | [HTML](diseno/disenar-apps/referencias/renglon/ejemplo.html) |
| [almohadilla](diseno/disenar-apps/referencias/almohadilla/guia.md) | Noche y fucsia, el # como título y hashtag | Redes a texto, extensiones, creadores | YouTube2MD | [HTML](diseno/disenar-apps/referencias/almohadilla/ejemplo.html) |
| [llave](diseno/disenar-apps/referencias/llave/guia.md) | Negro, acero y luz blanca sin color propio; lo pone la foto | Acceso, identidad, producto serio con caras | Rostra Pro | [HTML](diseno/disenar-apps/referencias/llave/ejemplo.html) |
| [brazo](diseno/disenar-apps/referencias/brazo/guia.md) | Noche verde, una sola pieza encendida en verde, Anybody muy ancha | Entradas, estados en vivo, logística | Rostra Pro (propuesta de marca 2026 B) | [HTML](diseno/disenar-apps/referencias/brazo/ejemplo.html) |
| [caucho](diseno/disenar-apps/referencias/caucho/guia.md) | Rosa plano, ciruela, Gabarito en minúsculas, todo redondo | Gimnasio de barrio, apps amables, comunidad | Rostra Pro (propuesta de marca 2026 C) | [HTML](diseno/disenar-apps/referencias/caucho/ejemplo.html) |
| [cursor](diseno/disenar-apps/referencias/cursor/guia.md) | Berenjena y una forma cóncava en menta sobre un eje vertical | Voz, escritura, herramientas nocturnas | Alvuelo (propuesta de marca A) | [HTML](diseno/disenar-apps/referencias/cursor/ejemplo.html) |
| [comillas](diseno/disenar-apps/referencias/comillas/guia.md) | Portada roja, dos comillas que son alas, Gabarito y una tarjeta blanca que sube | Voz, mensajes, apps de escritorio | Alvuelo | [HTML](diseno/disenar-apps/referencias/comillas/ejemplo.html) |
| [tecla](diseno/disenar-apps/referencias/tecla/guia.md) | Papel, carbón y amarillo; todo es una tecla que se hunde | Atajos, utilidades, paneles con pocas acciones | Alvuelo (propuesta de marca C) | [HTML](diseno/disenar-apps/referencias/tecla/ejemplo.html) |
| [vocales](diseno/disenar-apps/referencias/vocales/guia.md) | Cobalto y rosa, una boca que dice cada vocal, Bowlby One | Voz, creadores, carteles | Talvoz 1.4.0 | [Captura](diseno/disenar-apps/referencias/vocales/ejemplo.webp) |
| [timbre](diseno/disenar-apps/referencias/timbre/guia.md) | Salmón y petróleo, sellos con rosetas hechas con el sonido, Gloock | Narración, archivo, certificados | Talvoz (propuesta de rediseño) | [Captura](diseno/disenar-apps/referencias/timbre/ejemplo.webp) |
| [silabas](diseno/disenar-apps/referencias/silabas/guia.md) | Blanco y cinco colores con significado, un bloque por sílaba | Texto y audio, idiomas, educación | Talvoz | [Captura](diseno/disenar-apps/referencias/silabas/ejemplo.webp) |
| [cabina](diseno/disenar-apps/referencias/cabina/guia.md) | Espuma acústica roja que se enciende, letrero «Al aire» | Audio, pódcast, trabajo nocturno | Talvoz (propuesta de rediseño) | [Captura](diseno/disenar-apps/referencias/cabina/ejemplo.webp) |
| [tamiz](diseno/disenar-apps/referencias/tamiz/guia.md) | Papel y salvia, puntos e interruptores con Hanken Grotesk | Extensiones y herramientas de uso diario | Tamiz | [HTML](diseno/disenar-apps/referencias/tamiz/ejemplo.html) |

### Video

| Skill | Qué hace |
|---|---|
| [`videos`](videos/SKILL.md) | Videos de producto en MP4 desde un HTML que dibuja cada segundo, en treinta y un [estilos](videos/estilos). Cada uno documenta tiempos, valores, cómo lograrlo y errores a evitar. También [monta](videos/edicion/montaje.md) planos grabados o de IA, elige la [música](videos/edicion/musica.md) y [mezcla](videos/edicion/entrega.md) También hace el [banner animado del README](videos/banner-readme/LEEME.md), un PNG por idioma que se ve en modo claro y oscuro. Con [Cinetic](videos/cinetic/LEEME.md) dirige lanzamientos, une escenas con ocho efectos, encuentra los segundos lentos, compara con una referencia y revisa el color del MP4; y guarda un índice de [42 películas de ejemplo](videos/cinetic/peliculas.md). Une escenas [sin que se noten los cortes](videos/continuidad.md) y [quita silencios y errores](videos/edicion/limpieza.md) a una persona hablando. Integra el flujo de Motion Design y renderiza sus proyectos HTML. Reutiliza el análisis de cada referencia por su contenido, mide cuánto dura cada escena y cada transición, y exporta fotogramas clave para sacar clips sin repetir el render. Antes de editar abre un catálogo privado de 35 estilos con preview y espera la elección; si no llega, aplica un estilo al azar que encaje o una mezcla de tres con la misma emoción. Elige una canción por mood de la biblioteca propia sin repetirla ([canciones](videos/edicion/canciones.mjs): marca las que no tienen mood y suma nuevas) y mezcla varias con cambio de emoción y efectos en su segundo a -14 LUFS ([banda](videos/edicion/banda.mjs)); antes de mezclar, [sincronizar](videos/edicion/sincronizar.py) busca los golpes visuales del video, pone en ellos el ataque de cada efecto, alinea las canciones a los cortes y comprueba la mezcla final, rellenando los golpes que queden sin sonido; una [tabla de estilos usados](videos/estilos/USADOS.md) hace que cada proyecto lleve uno distinto. |
| [`voces`](voces/SKILL.md) | Voz en off o diálogo con ElevenLabs desde un solo guion: revisa tiempos, genera tomas, comprueba que digan lo escrito y entrega la pista con subtítulos. No gasta créditos sin `--gasta` |
| [`reanimate`](reanimate/SKILL.md) | Mide y reconstruye animaciones de una web o de un video de cualquier duración, y compara el clon cuadro a cuadro. Lee el código con REA y anota lo que [aprende](reanimate/aprendido.md). Verifica grabaciones de ventanas nativas usando las marcas de tiempo de la captura. |
| [`real-sfx`](real-sfx/SKILL.md) | Pone efectos de sonido grabados en el cuadro exacto de un video (HyperFrames, grabaciones de pantalla, cualquier MP4), los mezcla y puntúa el resultado |
| [`earshot`](earshot/SKILL.md) | Escucha un render y dice si los sonidos caen en sincronía y qué corregir; también crea en código los sonidos que falten |
| [`sonidos`](sonidos/README.md) | Efectos de sonido para esas dos, con la licencia y la atribución de cada archivo |

<p align="center">
  <img src="./imagenes/videos.webp" alt="Seis estilos de video: cápsula, bloque, relato y pasos; estela y foco" width="900"><br>
  <sub>Cápsula, Bloque, Relato y Pasos; Estela y Foco</sub>
</p>

| Estilo | Se reconoce por | Para | Video |
|---|---|---|---|
| [capsula](videos/estilos/capsula.md) | Píldora que cambia de texto y un punto que la golpea | Problema y solución con humor | [MP4](videos/ejemplos/capsula.mp4) · [HTML](videos/ejemplos/capsula.html) |
| [bloque](videos/estilos/bloque.md) | Palabra gigante, un solo azul, olas que tapan la pantalla | Anuncio directo | [MP4](videos/ejemplos/bloque.mp4) · [HTML](videos/ejemplos/bloque.html) |
| [estela](videos/estilos/estela.md) | Velocidad con rastro y saltos de cámara | Función nueva | [MP4](videos/ejemplos/estela.mp4) · [HTML](videos/ejemplos/estela.html) |
| [relato](videos/estilos/relato.md) | Narración palabra a palabra y mascota de pixeles | Explicar una idea | [MP4](videos/ejemplos/relato.mp4) · [HTML](videos/ejemplos/relato.html) |
| [foco](videos/estilos/foco.md) | Negro con un foco de color; cada objeto se vuelve el siguiente | Lanzamiento | [MP4](videos/ejemplos/foco.mp4) · [HTML](videos/ejemplos/foco.html) |
| [pasos](videos/estilos/pasos.md) | Titular enorme y láminas numeradas | Tutorial | [MP4](videos/ejemplos/pasos.mp4) · [HTML](videos/ejemplos/pasos.html) |
| [collage](videos/estilos/collage.md) | Papel rasgado y recortes; una barra de órdenes cambia la escena | Historia, cultura, viajes | [MP4](videos/ejemplos/collage.mp4) · [HTML](videos/ejemplos/collage.html) |
| [monitor](videos/estilos/monitor.md) | Esquina de un monitor; el tema se derrama desde el clic | Una interacción | [MP4](videos/ejemplos/monitor.mp4) · [HTML](videos/ejemplos/monitor.html) |
| [galeria](videos/estilos/galeria.md) | Teléfonos que avanzan uno por segundo | Pantallas de una app | [MP4](videos/ejemplos/galeria.mp4) · [HTML](videos/ejemplos/galeria.html) |
| [orbita](videos/estilos/orbita.md) | Una silueta que se transforma sin cortes y vuelve a ser el logo | Intro de marca, bucle de íconos | [MP4](videos/ejemplos/orbita.mp4) · [HTML](videos/ejemplos/orbita.html) |
| [vitrina](videos/estilos/vitrina.md) | Luz de ventana, flores en sombra y el producto que llega girando | Producto físico: comida, cosmética, bebidas | [MP4](videos/ejemplos/vitrina.mp4) · [HTML](videos/ejemplos/vitrina.html) |
| [eclipse](videos/estilos/eclipse.md) | Dos arcos de luz que pasan del teléfono al fondo, en negro y en blanco | Lanzamiento de una app, una sola promesa | [MP4](videos/ejemplos/eclipse.mp4) · [HTML](videos/ejemplos/eclipse.html) |
| [animo](videos/estilos/animo.md) | Cada frase cambia el color del mundo y el ánimo del protagonista | Antes y después, hábitos, bienestar | [MP4](videos/ejemplos/animo.mp4) · [HTML](videos/ejemplos/animo.html) |
| [muestra](videos/estilos/muestra.md) | Cortes secos, una microinteracción por plano y cierre con vidrio | Portfolio, sistema de diseño, detalles de interfaz | [MP4](videos/ejemplos/muestra.mp4) · [HTML](videos/ejemplos/muestra.html) |
| [macro](videos/estilos/macro.md) | Cámara pegada a la interfaz, pieza a pieza, que entra en un botón | Presentar una app real sin enseñarla entera hasta el final | [MP4](videos/ejemplos/macro.mp4) · [HTML](videos/ejemplos/macro.html) |
| [brisa](videos/estilos/brisa.md) | Avisos que se amontonan y una gota de luz que los borra | Problema y solución con calma | [MP4](videos/ejemplos/brisa.mp4) · [HTML](videos/ejemplos/brisa.html) |
| [verso](videos/estilos/verso.md) | Cada palabra se mueve como lo que significa | Manifiesto, voz, evento, cultura | [MP4](videos/ejemplos/verso.mp4) · [HTML](videos/ejemplos/verso.html) |
| [pulso](videos/estilos/pulso.md) | Alterna oscuro y claro, y un círculo se vuelve cada cosa | Explicar un servicio por pasos, 15-40 s | [MP4](videos/ejemplos/pulso.mp4) · [HTML](videos/ejemplos/pulso.html) |
| [cronica](videos/estilos/cronica.md) | Un mundo por frase (madera, papel, neón) y un «NO» que apaga el color | Contar un hecho real, historia de una marca | [MP4](videos/ejemplos/cronica.mp4) · [HTML](videos/ejemplos/cronica.html) |
| [aura](videos/estilos/aura.md) | Fondo casi blanco, palabras que se enfocan una a una y la interfaz con un halo de color que gira | Función de IA o SaaS, lanzamiento con tono de keynote, video de README | — |
| [encargo](videos/estilos/encargo.md) | Una mascota que va de encargo en encargo, cada uno un mundo con su color, unidos por latigazos de cámara | Agente o asistente de IA que hace cosas por el usuario | — |
| [pedestal](videos/estilos/pedestal.md) | Cada forma se vuelve la siguiente y el producto acaba en un pedestal negro, una cualidad por ángulo | Hardware o producto de gama alta con cifras cortas | — |

<p align="center">
  <a href="videos/ejemplos/monitor.mp4"><img src="./videos/ejemplos/monitor.webp" alt="Monitor: un menú cambia la pantalla de claro a oscuro" height="380"></a>
  <a href="videos/ejemplos/galeria.mp4"><img src="./videos/ejemplos/galeria.webp" alt="Galería: pantallas de una app sobre una cancha" height="380"></a>
</p>

### Trabajo

| Skill | Qué hace |
|---|---|
| [`memoria`](memoria/SKILL.md) | Guarda errores, decisiones y patrones en una bóveda de Obsidian, en notas de 3 líneas enlazadas. Cada nota dice qué IA la editó por última vez, y [AGENTS.md](memoria/AGENTS.md) explica a Codex, Antigravity, Gemini y otras cómo leer y cambiar la bóveda y usar estas skills |
| [`ingenieria`](ingenieria/SKILL.md) | Depurar, pruebas primero, planes, revisión, traspaso y Rust. Resume lo mejor de superpowers y de las skills de Matt Pocock |
| [`seguridad`](seguridad/SKILL.md) | Repaso de seguridad de lo propio y qué herramienta abrir para cada caso, también para evaluar una IA |
| [`biblioteca`](biblioteca/SKILL.md) | Índice de unas 640 skills de terceros que no ocupan contexto: Claude busca el tema y abre solo una. `bajar.py` las descarga, cada repositorio fijado a un commit |
| [`Explore`](agents/Explore.md) | Subagente que busca en muchos archivos con Haiku y devuelve solo la conclusión. Va en `~/.claude/agents/`; con `"CLAUDE_CODE_SUBAGENT_MODEL": "sonnet"` en `env` de `settings.json`, los demás usan Sonnet |
| [`tareas`](tareas/SKILL.md) | Resuelve actividades en Word, Excel o PDF a partir de las instrucciones de una carpeta |
| [`descargar`](descargar/SKILL.md) | Descarga videos, audio, fotos o archivos desde uno o varios enlaces |
| [`organizar-favoritos`](organizar-favoritos/SKILL.md) | Ordena tus estrellas de GitHub en cinco listas según para qué sirven; si aparece una categoría nueva, fusiona dos parecidas y la crea |
| [`adaptar-cv`](adaptar-cv/SKILL.md) | Busca vacantes en Computrabajo, LinkedIn, Jooble, Workable o los sitios que digas, adapta un CV a cada una, en español o inglés, y genera el PDF. Lo que aún se está aprendiendo sale rotulado así, y una clave mal escrita detiene la generación |

## Mi configuración en otro equipo

Una línea instala Claude Code (o lo salta si ya está), lo que falte y mi configuración desde mi repositorio **privado** `eyvercv/.claude`. Pide iniciar sesión en GitHub con la cuenta dueña; sin ella no baja nada. Para usarla con tu propio repositorio, define antes `CLAUDE_REPO=tu-usuario/tu-repo` (en PowerShell, `$env:CLAUDE_REPO='…'`).

| Modo | Qué instala |
|---|---|
| `basico` | Claude Code, Git, GitHub CLI, skills, hooks, agentes y ajustes. Empieza una memoria vacía en `~/.claude/obsidian-local`, solo de ese equipo |
| `completo` | Lo anterior, Node, Python, ffmpeg, Chrome, yt-dlp, earshot y lo que piden las skills, y las instrucciones para Codex y Antigravity |
| `todo` | Lo anterior, Obsidian y la memoria guardada |

Windows (PowerShell):

```powershell
$env:MODO='todo'; irm https://raw.githubusercontent.com/eyvercv/claude-skills/main/instalar/instalar.ps1 | iex
```

macOS o Linux:

```bash
curl -fsSL https://raw.githubusercontent.com/eyvercv/claude-skills/main/instalar/instalar.sh | bash -s -- todo
```

Después, [`sincronizar.sh`](instalar/sincronizar.sh) mantiene iguales todos los equipos: baja al abrir Claude Code y sube al terminar cada respuesta. Cada commit empieza por el modelo del equipo, como `[HP Laptop 14-cf3xxx]`. Si dos equipos cambian el mismo archivo, gana el local y la otra versión queda en `~/.claude/conflictos/`. Lo que la instalación no pudo hacer sola (iniciar sesión, una clave) queda en `~/.claude/pendiente.txt` y Claude lo recuerda al empezar. Pruebas: `bash instalar/probar-instalar.sh` y `bash instalar/probar-sincronizar.sh instalar/sincronizar.sh memoria/plantilla/_indice.md`.

## Instalar

Todas, en Windows (PowerShell):

```powershell
git clone https://github.com/eyvercv/claude-skills.git
Copy-Item claude-skills\* "$HOME\.claude\skills\" -Recurse -Force -Exclude README*, CLAUDE.md, LICENSE, imagenes, .git*
```

En macOS o Linux:

```bash
git clone https://github.com/eyvercv/claude-skills.git
mkdir -p ~/.claude/skills && cp -R claude-skills/*/ ~/.claude/skills/ && rm -rf ~/.claude/skills/imagenes
```

Reemplaza las skills que tengan el mismo nombre. Para una sola, copia su carpeta a `~/.claude/skills/`. Después:

- **Si ya las tenías**: borra `disenar-apps`, `diseno-apple` y `liquid-glass` de `~/.claude/skills/`; ahora viven dentro de `diseno`.
- **`biblioteca`**: `python -I ~/.claude/skills/biblioteca/bajar.py` (unos 24 MB). `ingenieria` y `seguridad` enlazan a ella; sin bajarla, su resumen sirve igual.
- **`diseno-apple`**: descarga las páginas de Apple con `node ~/.claude/skills/diseno/diseno-apple/scripts/pull-hig.mjs`. No están aquí porque son texto de Apple. Sin ellas funciona, pero cita de memoria y lo dice.
- **`memoria`**: cambia `<RUTA DE TU BÓVEDA>` en su `SKILL.md`. Para que el índice se cargue solo en cada sesión, agrega en `~/.claude/settings.json`: `"hooks": {"SessionStart": [{"hooks": [{"type": "command", "command": "cat \"<BÓVEDA>/_indice.md\""}]}]}`.
- **[`CLAUDE.md`](CLAUDE.md)**: mis reglas globales. Copia las que quieras a `~/.claude/CLAUDE.md`.
- **`descargar`**: necesita `python -m pip install --user yt-dlp gallery-dl` y ffmpeg.
- **`adaptar-cv`**: necesita Node y Chrome. Copia `ejemplo/` a `~/Documents/CV por vacante/` y pon tu perfil; no lo subas a ningún repositorio.
- **`videos`**: necesita Node 22+, Chrome y ffmpeg. Para `cinetic/`, Python 3.10+ y `python -m pip install --user numpy scipy skia-python uharfbuzz opencv-python-headless`.
- **`organizar-favoritos`**: necesita `gh` con sesión iniciada y Claude in Chrome con tu cuenta de GitHub abierta.
- **`voces`**: necesita Node 22+, ffmpeg y tu clave en la variable `ELEVENLABS_API_KEY`. Nunca la escribas en un archivo.
- **`reanimate`**: necesita Node 24.2+, Chrome y ffmpeg. Una vez: `cd ~/.claude/skills/reanimate/scripts && npm run preparar`.

`diseno` enlaza tres guías ajenas que no están copiadas aquí: [impeccable](https://github.com/pbakaus/impeccable), [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) y [Meng To](https://github.com/MengTo/Skills) (en la carpeta `mengto`). Son opcionales: copia cada una en `~/.claude/skills/diseno/` y cambia el nombre de su `SKILL.md` a `GUIA.md`.

## Cómo se usan

Claude las activa solo según lo que pidas. También puedes llamarlas por su nombre con `/`.

| Si escribes | Se usa |
|---|---|
| «Crea una app para reservar canchas» | `diseno`, y el estilo que mejor encaje |
| «Haz esta app de escritorio y publícala» | `lanzar-app`, que llama a las demás |
| «Rediséñala como Jano» | `diseno`, obsidiana |
| «Revisa esta pantalla según Apple» | `diseno/diseno-apple` |
| «Esta animación salta si pulso rápido» | `animaciones` |
| «No sé por qué falla» | `ingenieria` |
| «¿Es seguro publicar esto?» | `seguridad` |
| «Haz un video de mi app» | `videos` |
| «Haz un loop del cambio de tema» | `videos`, estilo monitor |
| «Haz un video como este» y adjuntas el MP4 | `videos`: lo mide, guarda el estilo y lo aplica |
| «Crea un video motion de mi app» | `videos`, con el estilo que encaje |
| «Ponle una voz que suene humana» | `voces` |
| «Planea el lanzamiento: marca, video y locución» | `marca`, después `videos` y `voces` |
| «Clona esta animación» y pegas el enlace | `reanimate` |
| «Este video se siente lento» | `videos`: mide el ritmo y corrige los tramos flojos |
| «Organiza mis repos favoritos» | `organizar-favoritos` |
| «dl» y uno o varios enlaces | `descargar` |
| «Adapta mi CV a esta vacante» y el enlace | `adaptar-cv` |
| «Busca vacantes de IA en remoto de los últimos 7 días» | `adaptar-cv` |

Para un video con la mano:

```bash
node videos/analizar.mjs referencia.mp4 medidas      # cortes, paleta y hojas de contactos
node videos/render.mjs video.html hoja.jpg --hoja    # ver antes de codificar
node videos/render.mjs video.html final.mp4 --lang es --poster final.webp --at 2
```

## Créditos y licencias

| Carpeta | Autor | Licencia |
|---|---|---|
| `diseno/diseno-apple` | [Peilin Wu](https://github.com/dickwu/apple-design-skill), con `web-motion.md` de eyvercv | MIT, ver [LICENSE](diseno/diseno-apple/LICENSE) y [NOTICE](diseno/diseno-apple/NOTICE.md) |
| `animaciones` y varias guías de `diseno` | [Emil Kowalski](https://github.com/emilkowalski/skills); solo cambian nombres y enlaces. La página de entrada es de eyvercv | MIT, en cada carpeta |
| `diseno/scroll-craft` | [Nate Herk](https://github.com/nateherkai/scroll-craft) | MIT, ver [LICENSE](diseno/scroll-craft/LICENSE) |
| `ingenieria` | Resumen de eyvercv sobre [superpowers](https://github.com/obra/superpowers) y [Matt Pocock](https://github.com/mattpocock/skills); `write-swift`, de Emil Kowalski | MIT |
| `biblioteca/INDICE.md` | Descripciones de cada autor, ver [procedencia](biblioteca/PROCEDENCIA.md) | La de cada repositorio |
| `marca` | Fatih Aydost, con `creative-direction.md`, `perception.md`, `fuentes.md`, `proyecto-completo.md` e `icon_audit.py` de eyvercv y fichas adaptadas de [Skill Me](https://github.com/SkillMedev/brand-visual-identity) | MIT, ver [LICENSE](marca/LICENSE) y [avisos](marca/THIRD_PARTY_NOTICES.md) |
| `reanimate` | [Niaz Morshed](https://github.com/NiazMorshed2007/reanimate), adaptada y ampliada por eyvercv | MIT, ver [LICENSE](reanimate/LICENSE) y [NOTICE](reanimate/NOTICE.md) |
| `real-sfx` | [Clipwing](https://github.com/Clipwing/skills) | Scripts MIT, según su [README](real-sfx/README.md); uisfx incluido: código MIT, sonidos CC0 |
| `videos/edicion/limpieza` | [Nate Herk](https://github.com/nateherkai/herk-edit-kit) | MIT, ver [LICENSE](videos/licencias/herk-edit-kit-MIT.txt) |
| `videos/continuidad.md` | eyvercv, con ideas adaptadas de [hyperframes](https://github.com/heygen-com/hyperframes), video-shotcraft y herk-edit-kit | Apache 2.0 y MIT, ver [licencias](videos/licencias) |
| `diseno/disenar-apps/scroll.md` | Adaptado por eyvercv de scroll-craft | MIT, ver [LICENSE](diseno/disenar-apps/licencias/scroll-craft-MIT.txt) |
| `diseno/liquid-glass` | [tombanaszek1-sketch](https://github.com/tombanaszek1-sketch/liquid-glass-skill) | MIT, ver [LICENSE](diseno/liquid-glass/LICENSE) |
| `earshot` | [Leon Lin](https://github.com/Leonxlnx/earshot) | MIT, ver [LICENSE](earshot/LICENSE) |
| `sonidos` | Kenney, autores de Openverse, earshot | Por archivo: CC0, CC BY, CC BY-NC o CC BY-SA, ver [sonidos](sonidos/README.md). No entra en la licencia MIT |
| `videos/avanzado` | Adaptado de la skill `saas-animation` v2 por eyvercv | Publicado con permiso del autor. No entra en la licencia MIT |
| `videos/cinetic` | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic), con `LEEME.md` y `peliculas.md` de eyvercv | MIT, ver [LICENSE](videos/cinetic/LICENSE.txt) |
| El resto | [eyvercv](https://github.com/eyvercv) | MIT, ver [LICENSE](LICENSE) |

`memoria` toma ideas de [obs-memory](https://github.com/adamtylerlynch/obsidian-agent-memory-skills), [Claudeception](https://github.com/blader/Claudeception) y [self-improvement](https://github.com/pskoett/pskoett-ai-skills), sin copiar su código. Las Human Interface Guidelines son de Apple; este repositorio no está afiliado a Apple ni a Anthropic.
