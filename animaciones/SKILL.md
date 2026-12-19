---
name: animaciones
description: Todo el movimiento de una interfaz web o React Native en una sola skill - animar un componente, coordinar varios, gestos de arrastre y hojas, que no salte al interrumpirla, que no pierda cuadros, revisar o auditar el movimiento, encontrar qué animar y quitar lo que sobra. Usar SIEMPRE que se diga "anima esto", transición, hover, entrada, salida, stagger, muelle, curva, "va a tirones", "se siente lento", "salta al hacer clic", "¿qué se podría animar?", "hay demasiado movimiento", "¿cómo se llama ese efecto?" o se use Motion, GSAP, Reanimated o @keyframes. Copiar una animación de una referencia es `reanimate`; un video, `videos`.
---

# Animaciones

Resumen de las guías de Emil Kowalski, con el detalle en cada carpeta. Para una animación suelta basta con esta página; **abre solo la guía que toque**.

## Qué abrir

| Tarea | Guía |
|---|---|
| Receta lista: botón, menú, tooltip, diálogo, hoja, aviso, acordeón, pestañas | [animate/RECIPES](animate/RECIPES.md); el razonamiento, en [animate](animate/GUIA.md) |
| Varios elementos a la vez: lista, portada, cambio de vista | [choreograph](choreograph/GUIA.md) y sus [recetas](choreograph/RECIPES.md) |
| Arrastrar, deslizar, hojas, reordenar | [gestures](gestures/GUIA.md) |
| React Native o Expo | [animate-expo](animate-expo/GUIA.md) |
| Va a tirones o pierde cuadros | [animation-performance](animation-performance/GUIA.md) |
| Salta, se reinicia o bloquea al pulsar rápido | [interrupt-ui](interrupt-ui/GUIA.md) |
| Revisar las animaciones de un cambio | [review-animations](review-animations/GUIA.md) |
| Auditar toda la app y dejar un plan | [improve-animations](improve-animations/GUIA.md) |
| Dónde falta movimiento | [find-animation-opportunities](find-animation-opportunities/GUIA.md) |
| Sobra movimiento | [remove-animations](remove-animations/GUIA.md) |
| Cómo se llama un efecto | [animation-vocabulary](animation-vocabulary/GUIA.md): búscalo con Grep |
| Movimiento de una landing: hero, cifras, bento, precios, antes y después | [landing](landing/GUIA.md); 50 animaciones cortas en canvas, en [canvas](landing/canvas.md) |
| Efecto con scroll, 3D o shader | `diseno` → `mengto` o `scroll-craft` |

## Las decisiones, en orden

**1. ¿Debe moverse?** Más de 100 veces al día o con el teclado: **no**. Decenas de veces: casi nada. De vez en cuando (diálogo, aviso): normal. Primera vez o logro: ahí va el detalle especial.

**2. ¿Para qué?** Respuesta, de dónde viene o a dónde va, cambio de estado, evitar un salto, o explicar. Si no se puede nombrar, no se anima.

**3. La herramienta más barata que sirva:** transición CSS → `@starting-style` → animación CSS → WAAPI → Motion. No se instala una librería para un fundido.

**4. Propiedades:** `transform` y `opacity`; `clip-path` si hace falta. `height` solo en acordeones. Nunca desde `scale(0)`: desde 0,95 con opacidad 0. El origen es el botón que lo abre, salvo en un diálogo. Nunca `transition: all`.

**5. Curva y duración:**

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);      /* entra o sale */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);  /* se mueve en pantalla */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);   /* hojas, como iOS */
```

| Elemento | Duración |
|---|---|
| Pulsar | 100-160 ms |
| Tooltip | 125-200 ms |
| Menú, selector | 150-250 ms |
| Diálogo, hoja | 200-500 ms |

Nunca `ease-in` en una interfaz. Si el proyecto ya tiene sus curvas, se usan esas. Muelle para lo que se arrastra o se interrumpe: `{ type: "spring", duration: 0.5, bounce: 0.2 }`; rebote solo al soltar un arrastre.

**6. Interrumpir:** lo que se pulsa rápido va con transiciones, no con `@keyframes`, que empiezan de cero. Nada de bloquear con `isAnimating`. Sale por donde entró.

**7. Varios a la vez:** una sola entrada por contenedor. El protagonista primero, 30-80 ms entre los demás y sin retardo idéntico. Todo se puede pulsar desde que se ve.

**8. Gestos:** con el dedo puesto, la pieza va 1:1, sin curva. Al soltar, muelle con la velocidad del gesto. Se cierra por distancia **o** por velocidad.

**9. Siempre incluido:** `prefers-reduced-motion` (opacidad, sin desplazamiento) y los `:hover` dentro de `@media (hover: hover) and (pointer: fine)`.

## Comprobar

Míralo a 2-5 veces la duración en el inspector de animaciones, ábrelo y ciérralo a mitad, púlsalo cinco veces en un segundo y prueba con movimiento reducido. Los 60 cuadros se prueban en un teléfono medio, no en el portátil: si no se probó, dilo.

## Procedencia

Guías de [Emil Kowalski](https://github.com/emilkowalski/skills), MIT, con la licencia en cada carpeta. Solo cambia el nombre `SKILL.md` por `GUIA.md` y sus enlaces.
