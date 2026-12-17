# Comillas

**Referencia:** marca de [Alvuelo](https://github.com/eyvercv/alvuelo), dictado por voz para Windows (diciembre de 2026). **Elegida.** Está aplicada en la app, el instalador y la web.

**Idea:** las comillas marcan lo que alguien dijo, y aquí son dos alas que despegan. El rojo tomate llena la portada y lo dicho va en una tarjeta blanca.

| Token | Valor | Uso |
|---|---|---|
| Rojo | `#BF2508` | Fondo de portada y acción principal, con texto blanco (6:1) |
| Tomate | `#E23A1E` | Solo el símbolo y superficies grandes; con texto blanco no llega a 4,5:1 |
| Vino | `#4A0F2A` | Segundo color: ala menor, fila elegida |
| Tinta | `#251815` | Texto sobre claro |
| Suave | `#FBEEEA` | Filas y tarjetas sobre blanco |
| Oscuro | `#170C0A` | Fondo en modo oscuro; el acento pasa a `#F9674D` |

- **Tipo:** Gabarito 800, interletra -0,035 em, para titulares; Hanken Grotesk 400 y 700 para el texto. En la web se sirven dos pesos, no la variable.
- **Composición:** el titular abajo a la izquierda, muy grande; la tarjeta sube desde el borde inferior a la derecha. Radios de 16 y 28.
- **Firma:** las dos alas: `ala-menor` y `ala-mayor`, siempre en ese orden y con la diagonal hacia arriba.

**Movimiento**
- Entrada: cada ala sube 18 px y avanza 14 px, 900 ms con `cubic-bezier(.2,.8,.2,1)`, la mayor 90 ms después.
- Escuchando: las alas laten con el volumen real del micrófono, no con un bucle.
- Las palabras aparecen de a una, 8 px desde abajo y 180 ms; las ya puestas no se mueven.
- Al terminar, despegan hacia arriba a la derecha en 350 ms.
- Movimiento reducido: solo opacidad.

**No:** comillas tipográficas normales junto al símbolo, degradados, el tomate con texto pequeño encima o alas sueltas como adorno.

## Piezas

```html
<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M4 46H38A34 34 0 0 1 4 80Z" fill="#4A0F2A"/><path d="M42 16H96A54 54 0 0 1 42 70Z" fill="#E23A1E"/></svg>
```

```css
.alas path { animation: despega 900ms cubic-bezier(.2,.8,.2,1) both; } .alas path + path { animation-delay: 90ms; }
@keyframes despega { from { transform: translate(-14px, 18px); opacity: 0; } }
.principal { min-height: 60px; border: 0; border-radius: 16px; background: #bf2508; color: #fff; font: 700 17px 'Hanken Grotesk'; }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Lienzo | Las tres propuestas para Alvuelo: https://claude.ai/artifact/DCKfqEYRYHeMKcJeCzkNcE |
