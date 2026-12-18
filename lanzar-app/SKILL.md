---
name: lanzar-app
description: Lleva una app de la idea al producto publicado - nombre y marca, interfaz, animaciones, instalador animado, pruebas, video, documentación en tres idiomas, repositorio público, Release y portfolio - y dice qué skill usar en cada paso. Incluye la receta de escritorio en Rust puro (egui, Direct2D, instalador propio) y cómo rehacer un programa de código abierto más rápido y con otra marca. Usar SIEMPRE que el usuario pida una app completa o de escritorio, "rehaz esta app", "pásala a Rust", "hazla más rápida", un instalador o un onboarding animado, "que sea un producto terminado", "publícala a mi nombre", "despliega todo" o "como hiciste con Alvuelo".
---

# De la idea al producto publicado

Nace de hacer Alvuelo (dictado por voz, Windows, Rust). Su código es la base que se copia: [github.com/eyvercv/alvuelo](https://github.com/eyvercv/alvuelo).

| Si toca | Lee |
|---|---|
| App de escritorio en Rust, ventana flotante, velocidad, trampas | [escritorio-rust](referencias/escritorio-rust.md) |
| Onboarding, instalador, movimiento dentro de la app | [animaciones](referencias/animaciones.md) |
| Video, web, repositorio, Release, portfolio | [publicar](referencias/publicar.md) |

## El orden

Cada fila deja algo que la siguiente necesita. Saltarse el orden es lo que más tiempo cuesta: rehacer capturas porque cambió la marca, o la web porque cambió el nombre.

| # | Fase | Skill | Queda |
|---|---|---|---|
| 1 | **Entender**: qué hace, para quién, de qué parte y con qué licencia | — | Lista de todo lo que debe seguir funcionando |
| 2 | **Preguntar una sola vez**: nombre (10 opciones), versiones de marca, qué se puede instalar | `marca` (naming) | Decisiones cerradas |
| 3 | **Medir antes de decidir**: el mismo caso real en la app original y en los candidatos | — | Una tabla con tiempos y errores |
| 4 | **Marca**: 2-3 propuestas en un artifact, la elegida completa | `marca` | Logo, colores con contraste medido, letra |
| 5 | **App** con la marca puesta desde el primer botón | `diseno` → `disenar-apps` (estilo), la ficha de escritorio | Compila y pasa pruebas |
| 6 | **Animaciones** de la app, el primer uso y el instalador | `animaciones` (varias a la vez, interrupción), la ficha | Nada bloquea ni salta |
| 7 | **Probar de verdad**: usarla de punta a punta, no solo los tests | `scripts/` | Defectos corregidos |
| 8 | **Empaquetar**: instalar, actualizar, desinstalar en este equipo | la ficha | Instalador final |
| 9 | **Capturas reales** con datos de ejemplo, por idioma | `scripts/ventana.py` | Imágenes a 2x |
| 10 | **Video, banner y web** | `videos` (continuidad), `diseno` → `liquid-glass`, `humanizer` | Medios y textos |
| 11 | **Publicar**: repositorio, Release, web, portfolio, perfil | la ficha | Enlaces que abren |
| 12 | **Guardar lo aprendido** | `memoria`, y un estilo nuevo en `diseno/disenar-apps` por cada propuesta de marca | |

Adelanta en paralelo: mientras compila la versión final (20 min o más con `lto`), se escriben los textos, la web y el video con capturas provisionales.

## Cuándo usar cada cosa

| Duda | Respuesta |
|---|---|
| ¿Web o escritorio? | Escritorio solo si necesita atajos globales, micrófono en segundo plano, archivos o el hardware. Si no, web: se publica sin instalador |
| ¿Rust puro o con navegador dentro (Tauri, Electron)? | Puro si importan arranque, memoria o una ventana flotante que no tiemble. Con navegador si hay mucho texto, idiomas de derecha a izquierda o la interfaz ya existe en web |
| ¿Reescribir o conservar? | Conserva el motor que ya funciona y rehaz lo que se ve y lo que tarda. Mide: casi nunca el lenguaje es el freno |
| ¿Hace falta REA? | Solo si falta el código. Si el repositorio es abierto, leerlo es más rápido y más fiel |
| ¿`rust-anything`? | Pasar a Rust funciones o programas de TS, Python, Go… comparando con el original caso a caso. Para una interfaz no sirve |
| ¿Instalador propio? | Cuando es un producto de consumo y la primera impresión cuenta. Para una herramienta interna, un ZIP |
| ¿Qué animar? | Lo que explica (cómo se usa, qué está pasando, terminó). Lo que se usa cien veces al día, casi nada |

## Partir de un proyecto de código abierto

- **Licencia primero.** MIT, BSD y Apache permiten otro nombre y vender, pero obligan a conservar su aviso. GPL y AGPL obligan a publicar el código: dilo antes de empezar.
- El aviso va en `licencias/` y en `LICENCIAS-TERCEROS.txt`, que también se instala. Fuera de ahí, la marca es solo la propia. Quitar el aviso no es una opción aunque lo pida el usuario: solo quien tiene los derechos de todo el código puede darlo por escrito, y tarda menos dejarlo en su archivo.
- Nombre, logo, imágenes y sonidos del original **no** se reutilizan.
- No digas «escrito desde cero» si parte de otro código.
- Los nombres técnicos que hacen que funcione (paquetes, servidores de modelos) se quedan: no son marca.
- Importar los ajustes de la app original, solo leyendo, y solo si el usuario acepta.

## Terminado significa

- [ ] Se instaló, se usó, se actualizó y se desinstaló en un equipo real, y no dejó restos.
- [ ] Cada cifra publicada sale de una medición guardada, con el equipo en que se hizo.
- [ ] Textos en los idiomas prometidos, leídos por `humanizer`, sin rutas, correos ni nombres reales en código, capturas o metadatos.
- [ ] El enlace de descarga, la web y el video abren desde una ventana sin sesión.
- [ ] El repositorio está limpio, con etiqueta y Release, y el portfolio y el perfil enlazan.
- [ ] Se dijo lo que no se comprobó: marcas registradas, firma digital, otros equipos.

Antes de hacer público un repositorio o de cambiar la configuración del equipo, que el usuario lo haya pedido.
