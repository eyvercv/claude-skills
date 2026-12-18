---
name: ingenieria
description: Métodos de trabajo para programar, en una sola skill - depurar un fallo difícil o una lentitud, pruebas primero (TDD), aclarar una idea antes de construir, escribir una especificación o un plan y partirlo en tareas, refactorizar la arquitectura, revisar cambios, recibir una revisión, worktrees, redactar un PR, investigar con fuentes, traspasar el trabajo a otra sesión, escribir skills y pasar código a Rust. Usar cuando algo falla sin causa clara, "depura", "por qué falla", "va lento", "haz un plan", "interrógame", "con TDD", "mejora la arquitectura", "porta esto a Rust", Swift, o una tarea larga de varias partes. Un cambio pequeño y claro no la necesita. Seguridad es `seguridad`.
---

# Ingeniería

Lo mejor de [superpowers](https://github.com/obra/superpowers) y de las skills de [Matt Pocock](https://github.com/mattpocock/skills) (MIT las dos). El original completo está en `../biblioteca/`; ábrelo solo si este resumen no alcanza.

Ponytail manda en el tamaño del cambio: el mínimo que resuelve todo. Estos métodos ponen el orden, no más código. Lo que diga el usuario o `CLAUDE.md` gana siempre: si una guía pide confirmar cada paso, no se pregunta lo que ya está decidido.

## Qué abrir

Las rutas parten de `../biblioteca/`.

| Situación | Resumen | Original |
|---|---|---|
| Un fallo o una lentitud | Depurar | `mattpocock/skills/engineering/diagnosing-bugs`, `superpowers/skills/systematic-debugging` |
| Función nueva con lógica, o un fallo que no debe volver | Pruebas primero | `mattpocock/skills/engineering/tdd` |
| Idea vaga con varias salidas | Aclarar | `mattpocock/skills/productivity/grilling` |
| Trabajo de varias sesiones | Plan | `superpowers/skills/writing-plans`, `mattpocock/skills/engineering/to-spec`, `to-tickets`, `wayfinder` |
| Módulos enredados | — | `mattpocock/skills/engineering/codebase-design`, `improve-codebase-architecture` |
| Vocabulario del negocio, decisiones escritas | — | `mattpocock/skills/engineering/domain-modeling` |
| Revisar un cambio | `/code-review` o `ponytail-review` | `mattpocock/skills/engineering/code-review` |
| Llega una revisión | Comprueba cada punto antes de aplicarlo; si es falso, dilo con pruebas | `superpowers/skills/receiving-code-review` |
| Trabajo aislado en paralelo | — | `superpowers/skills/using-git-worktrees`, `dispatching-parallel-agents` |
| Texto de un PR | — | `mattpocock/skills/engineering/pr` |
| Investigar con fuentes primarias | — | `mattpocock/skills/engineering/research` |
| Pasar el trabajo a otra sesión | Traspaso | `mattpocock/skills/productivity/handoff` |
| Escribir o mejorar una skill | — | `mattpocock/skills/productivity/writing-for-agents`, `superpowers/skills/writing-skills` |
| Portar código a Rust | — | `rust-anything` (CLI: `cargo install rust-anything`) |
| Probar una app móvil con varios agentes | — | `mobile-agent-testers` |
| Swift o iOS | — | [write-swift](write-swift/GUIA.md); más en `apple/` |
| Un lenguaje, framework o tema concreto | — | Grep en `INDICE.md` (`ecc` tiene 329) |

## Depurar

1. **Una señal que falle.** Antes de mirar causas, consigue una orden rápida que falle por *este* fallo: una prueba, un `curl`, un guion de navegador, una captura repetida. Es lo más importante: sin ella no se arregla nada. Tapa los secretos al mostrar salidas.
2. Lee el error completo y qué cambió (`git log`, `git diff`, dependencias, configuración).
3. Reduce el caso hasta que quitar cualquier pieza lo haga desaparecer.
4. Escribe de 3 a 5 causas posibles, en orden, cada una con algo que se pueda comprobar. Prueba **una cosa a la vez**.
5. Arregla la causa en el código compartido, no el síntoma en un sitio. Si tres arreglos fallan, la duda es el diseño: para y revísalo.
6. La señal pasa, queda una prueba y se quita lo que se añadió para mirar.

Lentitud: mide antes, cambia una cosa y vuelve a medir.

## Pruebas primero

Prueba que falla por lo esperado → el código mínimo que la pasa → limpiar. De una en una, no todas al principio. Se prueba lo que hace desde fuera, no cómo está hecho; el valor esperado no se calcula con el mismo código. Si la prueba pasa antes de escribir nada, no prueba nada.

## Aclarar

Busca primero lo que se puede averiguar en el código. Pregunta solo lo que decide el usuario y cambia el resultado, con una respuesta recomendada. Si hay un valor razonable, úsalo y dilo.

## Plan

Solo si son varias partes o varias sesiones. Cada tarea es un corte completo que se puede probar sola, con sus archivos, su comprobación y de qué depende. Nada de «añadir manejo de errores» sin decir cuál.

## Comprobar antes de decir «listo»

Ejecuta la orden que lo demuestra, **ahora**, y lee la salida entera. «Debería funcionar» no vale. Si algo no se comprobó, se dice.

## Traspaso

Un documento con el objetivo, lo decidido y por qué, el estado real, lo que falta y los archivos. Enlaza lo que ya está escrito en otro sitio en lugar de copiarlo. Sin secretos.
