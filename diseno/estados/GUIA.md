# Estados de un control

Un botón no es un dibujo: es una lista de estados. Elige solo los que el control necesita, pero los cinco primeros van siempre.

| Estado | Cuándo | Cómo |
|---|---|---|
| Reposo | Siempre | Objetivo de 44×44 como mínimo |
| Encima | Solo con ratón | Dentro de `@media (hover: hover) and (pointer: fine)` |
| Foco | Teclado | Anillo visible con `:focus-visible`, nunca quitado |
| Pulsado | Al presionar | `scale(0.96)` o un tono más oscuro, 100-160 ms |
| Desactivado | No se puede usar | Dice por qué (texto cercano o `title`), no solo gris |
| Cargando | Espera al servidor | Indicador dentro y **el mismo ancho**: la etiqueta no salta |
| Hecho | Terminó bien | Marca o texto breve y vuelta al reposo |
| Error | Falló | Qué pasó y cómo arreglarlo, junto al control |
| Elegido | Interruptor | `aria-pressed` |
| Abierto | Despliega algo | `aria-expanded` |
| Actual | Navegación | `aria-current="page"` |
| Arrastrado | Se mueve con el dedo | Sombra y escala leve, sigue 1:1 |
| Progreso | Tarea larga | Porcentaje o barra dentro del botón |
| Espera | No se puede repetir aún | Cuenta atrás visible |
| Confirmar | Acción que no se deshace | Segundo toque con texto que cambia, nunca `confirm()` |
| Mantener | Acción grave | Mantener pulsado con la carga a la vista |

Reglas: ancho de etiqueta fijo entre estados; transiciones de 150-250 ms con salida suave; `prefers-reduced-motion`; el color nunca es la única señal (icono o texto); contraste 4,5:1 en cada estado, en claro y oscuro.

Comprobar: recorre cada estado con teclado, ratón y táctil; fuerza cargando y error con la red lenta.

Idea tomada de «One button. Sixteen states.» de [Upscale Creative Club](https://upscalecreativeclub.com/button-states), escrita con palabras propias.
