---
name: diseno
description: Todo el diseño de interfaces en una sola skill - crear, rediseñar, revisar o pulir apps, webs, paneles, landings y componentes; 30 estilos propios (tira, monolito como Monad, obsidiana, editorial, abisal, suizo como el portfolio, grabo, toma, tecla, tamiz…), Apple HIG y Liquid Glass, barras de vidrio, páginas que se cuentan al hacer scroll, efectos 3D, Three.js, WebGL y shaders, paletas y tipografías por sector, accesibilidad, datos extremos, saltos de diseño, web en el móvil, librerías de UI y avisos con Sonner. Usar SIEMPRE que se cree o cambie algo que se ve en pantalla, se pida que sea más premium, profesional o bonito, se nombre un estilo, "estilo Apple", "critica", "audita", "varias opciones", "en mi teléfono se ve mal" o "la página salta". Si lo que falla o falta es el movimiento, `animaciones`; logo y marca, `marca`.
---

# Diseño

Esta página decide; el detalle está en la guía de cada fila. **Abre solo la guía que toque** (una, dos como mucho) y, dentro de ella, solo los archivos a los que remita. Las rutas son relativas a esta carpeta.

## Qué abrir

| Tarea | Guía |
|---|---|
| Crear o rediseñar una app, web, panel o landing; elegir o guardar un estilo propio | [disenar-apps](disenar-apps/GUIA.md) (**por defecto**) |
| Decidir qué mostrar y cómo ordenarlo, o revisar una pantalla con los 52 principios (Fitts, Hick, Gestalt, Tesler…) | [principios](principios/GUIA.md): lee la sección que toque o la revisión del final |
| Criticar, auditar o dar el último pulido; hacerlo más atrevido o más sobrio; textos de interfaz; crear `DESIGN.md` | [impeccable](impeccable/GUIA.md): lee solo la referencia de su tabla de órdenes |
| Interfaz iOS o macOS, revisión contra las guías de Apple, «estilo Apple» | [diseno-apple](diseno-apple/GUIA.md) |
| Principios de Apple llevados a la web: materiales, profundidad, letra | [apple-design](apple-design/GUIA.md) |
| Barra o pieza de vidrio que refracta (toda app propia la lleva en la navegación) | [liquid-glass](liquid-glass/GUIA.md) |
| Paleta, pareja de letras, tipo de gráfica o reglas para un sector o framework | [ui-ux-pro-max](ui-ux-pro-max/GUIA.md): consulta con su buscador, no lo leas entero |
| Página que se cuenta al bajar | Resumen en [scroll.md](disenar-apps/scroll.md); producción completa en [scroll-craft](scroll-craft/GUIA.md) |
| Efecto 3D, shader, partículas, ilustración o juego en el navegador | [mengto](mengto/GUIA.md): busca con Grep en `mengto/INDICE.md` (301 recetas) |
| Todos los estados de un botón o control (cargando, error, confirmar, mantener…) | [estados](estados/GUIA.md) |
| Escribir el gusto antes de diseñar (nunca, números, referencias), paletas de 3 colores y 1 letra | [gusto](gusto/GUIA.md) |
| Detalles de un componente: estados, foco, origen de un menú, arrastre | [emil-design-eng](emil-design-eng/GUIA.md) |
| Medidas de un sistema SaaS de referencia (AgenticUI, fish.audio): búsqueda, tarjetas, modales, tablas, chats con IA | [sistemas-saas](sistemas-saas/GUIA.md) |
| Elegir librería para un diálogo, menú, hoja, tabla o gráfica | [pick-ui-library](pick-ui-library/GUIA.md) |
| Avisos (toasts) con Sonner | [ask-sonner](ask-sonner/GUIA.md) |
| Ver varias versiones distintas antes de decidir | [prototype](prototype/GUIA.md) |
| Probar con nombres largos, listas vacías, cifras enormes | [break-ui](break-ui/GUIA.md) |
| Algo salta al cargar o al pulsar | [fix-layout-shift](fix-layout-shift/GUIA.md) |
| Web que en el teléfono no se siente nativa | [mobile-native](mobile-native/GUIA.md) |
| El usuario corrige el gusto una y otra vez: guardar la regla | [learn-taste](learn-taste/GUIA.md) |
| Modelo 3D para imprimir o exportar | `biblioteca/sculta` |

Si dos guías se contradicen, manda en este orden: lo que pidió el usuario, la marca del proyecto, el estilo elegido en `disenar-apps`, y después las demás.

## Lo que vale siempre

Basta con esto para un cambio pequeño, sin abrir nada más.

1. **Una idea por producto** y material real: ni cifras, ni clientes, ni reseñas inventadas.
2. Si ya existe un sistema (variables, componentes), úsalo. No se crea otro en paralelo.
3. Espacio en 4, 8, 12, 16, 24, 32, 48, 64, 96, con `gap` en el contenedor: lo relacionado cerca, lo distinto lejos.
4. Una familia tipográfica o dos. El tamaño y el peso marcan la jerarquía; el color, la acción. Un solo acento.
5. Contraste 4,5:1 en texto y 3:1 en iconos y bordes que informan, en claro y oscuro: `node ~/.claude/skills/diseno/diseno-apple/scripts/contrast.mjs --fg "#hex" --bg "#hex"`.
6. Todo control tiene reposo, encima, pulsado, foco visible, desactivado y cargando. Toda vista tiene vacío, error y carga.
7. Objetivo táctil de 44×44, teclado completo, `prefers-reduced-motion` y `prefers-reduced-transparency`.
8. Móvil (390) y escritorio (1280) son dos composiciones. Nada se sale del ancho.
9. Evita lo que delata a una IA: degradado morado, todo centrado, tres tarjetas iguales con icono, una etiqueta encima de cada título, emojis como iconos.
10. Rutas limpias, sin `.html` ni `#`.
11. **Ningún control con el aspecto del navegador**: ni `<select>` abierto, ni `confirm()`, `alert()` o `prompt()`. El `<select>` queda oculto como dato y encima va un botón `combobox` con su `listbox` de la marca; las confirmaciones, en `<dialog>`. Búscalos con grep antes de entregar.
12. La pantalla de trabajo de una app (estudio, editor, panel) cabe entera sin desplazar la página: columnas en escritorio, pestañas en móvil. Solo se desplazan por dentro los textos largos y las listas.
13. **Principios antes que gusto**: lo principal, más grande, cerca y contrastado (Pareto, Fitts); pocas opciones a la vista y el resto a un paso (Hick, divulgación progresiva); respuesta en menos de 400 ms o señal inmediata (Doherty); todo se deshace (tolerancia); la complejidad la carga el sistema (Tesler). Revisión completa en [principios](principios/GUIA.md).

## Antes de entregar

Mira capturas reales en móvil y escritorio, en claro y oscuro. Prueba un texto muy largo y una lista vacía, recorre con el teclado y revisa la consola. Pasa la revisión rápida de [principios](principios/GUIA.md). Abre cada menú y cada confirmación y míralos en captura. Mide el alto a 1280×600 y 390×664 con todos los estados llenos. Di qué comprobaste y qué no.

## Procedencia

`disenar-apps` es propio. `estados` y `gusto` resumen con palabras propias guías de Upscale Creative Club. `principios` es un resumen propio de [52 Design Principles](https://rpdc.xiaohongshu.com/52-design-principles) de RPDC, sin copiar su texto. Las demás guías conservan su autor y su licencia en su carpeta: Emil Kowalski (MIT), Meng To (MIT), impeccable (Apache 2.0), ui-ux-pro-max (MIT), apple-design-skill (MIT), scroll-craft (MIT) y liquid-glass (MIT). Cuando una guía nombre otra como `/animate` o `pick-ui-library`, búscala aquí o en `animaciones`.
