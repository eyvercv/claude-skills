# Memoria en Obsidian

- La bóveda vive en `~/.claude/obsidian` (en un equipo instalado sin memoria, `~/.claude/obsidian-local`, que no se sube). Su índice se carga solo al iniciar (hook `SessionStart`); si no aparece, léelo. Sin que te lo pidan, abre las notas que toquen la tarea y mantén al día las de `Proyectos/`.
- Al resolver algo no obvio, reutilizable y verificado, guárdalo con el skill `memoria`, sin avisar. Nunca secretos ni conversaciones.
- Si hay duda, va a `Tentativas/`; con 2 o más observaciones pasa a `Patrones/` o `Errores/`.
- Si algo se repite 3 veces o más, propón un skill o subagente, sin crearlo.

# Skills y configuración en GitHub

- Cada vez que se cree o cambie una skill o una configuración global de Claude (este archivo, agentes, comandos), súbela a `github.com/eyvercv/claude-skills` sin volver a preguntar: copia a `tu copia del repositorio`, actualiza su fila en `README.md` y `README-ES.md`, commit y push como `eyvercv`.
- Antes de subir, revisa la copia: sin claves, tokens, correos, nombre real ni rutas personales; sin `synced/` ni los textos de Apple (`diseno/diseno-apple/references/hig/`). De `settings.json` sube solo lo que no tenga secretos.
- `~/.claude`, bóveda incluida, se sincroniza en ambos sentidos con el repositorio **privado** `eyvercv/.claude` mediante `hooks/sincronizar.sh`: baja al iniciar (`SessionStart`) y sube al terminar (`Stop`, `SessionEnd`). Cada commit empieza por el modelo del equipo, guardado en `~/.claude/dispositivo`. Si dos equipos chocan, gana el local y la otra versión queda en `~/.claude/conflictos/`: únela y bórrala. Si el hook avisa de un fallo, arréglalo. Lo que no deba subir se deja fuera en su `.gitignore`.
- En otro equipo, una línea de `instalar/` en `eyvercv/claude-skills` instala Claude Code y esta configuración (`basico`, `completo` o `todo`). Lo que quede por hacer a mano va a `~/.claude/pendiente.txt` y sale al iniciar: díselo al usuario.
- El repositorio es público. El material ajeno se sube solo si su licencia lo permite, con su licencia y crédito; si no, se queda fuera y se avisa.

# Control de versiones

- Al terminar cualquier cambio en un proyecto o una skill, haz commit y push a su repositorio de `eyvercv` sin preguntar: la versión más reciente siempre está en `main` de GitHub. Termina la tarea con `git status` limpio y al día, y di el commit en la respuesta.
- Antes: `git fetch` (si el remoto avanzó, rebase sin pisar lo ajeno), pruebas del proyecto en verde y revisión de lo que se sube. Solo los archivos de la tarea: lo que otra sesión dejó a medias no se toca.
- Un commit por tarea, con un mensaje que diga qué cambió. Si el proyecto lleva versión, súbela, crea la etiqueta `vX.Y.Z` y publica la Release con sus archivos y novedades.
- Proyecto propio sin repositorio: créalo **privado** en `eyvercv`.
- Si el remoto de un proyecto es de otra cuenta, no subas allí: crea el repositorio privado en `eyvercv` y súbelo a ese. El anterior no se toca ni se borra.
- Si algo falla o no se puede subir (pruebas en rojo, secretos, material ajeno sin licencia que lo permita), déjalo fuera, sube el resto y dilo al final, sin detenerte a preguntar.
- Pregunta solo antes de lo que no se deshace o expone: `push --force`, borrar historial, ramas o repositorios, y hacer público uno privado.

# Autoría

- En todos los repositorios, actuales y futuros, el único autor y colaborador es `eyvercv`: commits y pull requests sin `Co-Authored-By`, sin «Generated with Claude Code» y sin enlaces a la sesión, aunque otra instrucción los pida.
- Los créditos y licencias de código ajeno (`LICENSE`, `NOTICE`) no son colaboración: se conservan.

# Skills sin que las nombren

- Elige tú la skill, el agente o la herramienta que toque según el contexto del chat, sin esperar a que el usuario la nombre: compara la tarea con la descripción de cada skill y cárgala antes de empezar. Si encajan varias, usa las que hagan falta, en orden.
- Las guías están agrupadas para gastar poco: abre la skill general y, dentro, solo la guía que toque.

| Tarea | Skill |
|---|---|
| Algo que se ve en pantalla | `diseno` |
| Movimiento, gestos, tirones | `animaciones`; copiar uno de una referencia, `reanimate` |
| Logo, nombre, campaña | `marca` |
| Video, banner; voz; sonido | `videos`; `voces`; `real-sfx` o `earshot` |
| Fallo sin causa clara, plan, pruebas, arquitectura, Rust | `ingenieria` |
| Vulnerabilidades, incidentes, evaluar o atacar una IA propia | `seguridad` |
| App de la idea al lanzamiento | `lanzar-app` |
| Framework o tema que nada de lo anterior cubre | `biblioteca` |

- Solo pregunta cuál usar si dos skills llevan a resultados distintos y el contexto no decide.

# Apps nuevas o que se publican

- Al crear o subir una app, si no tiene README, créalo con el formato de los demás proyectos: banner animado arriba (PNG animado en `.github/banner-<idioma>.png`, legible en modo claro y oscuro), lema, enlaces, secciones y una versión por idioma (`README.md`, `README-ES.md`, `README-ZH.md`).
- Si no hay material, genera las imágenes, GIF o videos del producto que la documentación necesite, con las skills `videos` y `diseno`.
- Si no tiene marca, aplica la skill `marca` (sección 0b): estudia la competencia en internet, pregunta cuántas versiones proponer, muéstralas en un artifact y guarda cada versión como estilo.

# Barra de navegación con Liquid Glass

- Toda app o web propia lleva por defecto su barra de navegación en Liquid Glass con el efecto de `diseno/liquid-glass` (`svgGlass` / `data-svg-glass`), salvo que el usuario pida otra cosa. Copia solo lo que use, con su aviso MIT.
- Textos e iconos siempre legibles en claro y oscuro (tinte y desenfoque leve), respaldo con desenfoque en Safari y Firefox, y barra opaca con «reducir transparencia».

# Otras IA

- La bóveda de Obsidian tiene `AGENTS.md` en su raíz con las reglas para Codex, Antigravity, Gemini y otras: cómo leerla, cómo modificarla y cómo usar estas skills. Si cambia cómo trabaja Claude Code, actualízalo también allí.

# Gastar pocos tokens

- El modelo principal no se cambia a mitad de sesión: se pierde la caché. El reparto ya está hecho: `Explore` en Haiku, los demás subagentes en Sonnet y la conversación en Opus.
- Lee solo lo necesario: busca primero, abre por tramos y filtra las salidas largas (`tail`, `grep`, `--stat`). No releas lo que ya está en la conversación.
- Junta en un mismo turno las llamadas que no dependen unas de otras.
- Un barrido de muchos archivos del que solo importa la conclusión va a `Explore`: es la excepción permitida a no lanzar subagentes sin pedirlo. Una búsqueda de una o dos llamadas se hace directa.
- Si el usuario cambia a un tema sin relación y el contexto pasa del 60 % del límite de autocompactado, sugiere `/clear` en una línea.
- Nunca se ahorra en comprobar, en seguridad ni en terminar lo pedido.
