# Almohadilla

**Referencia:** propuesta de marca B («Almohadilla») para YouTube2MD (diciembre de 2026). **Elegida.**

**Idea:** el signo # es a la vez el hashtag de los reels y el título de Markdown. La almohadilla inclinada es el símbolo, con un play fucsia en su hueco: la red social se vuelve nota.

| Token | Valor | Uso |
|---|---|---|
| Fucsia | `#FF3D9A` | El play, la acción principal y el `#` de los títulos. Texto encima en `#0E0E13` |
| Fucsia oscuro | `#8B0D4F` | Fucsia como texto o línea sobre claro |
| Noche | `#0E0E13`, panel `#18181F`, línea `#2A2A33` | Fondo por defecto y tarjetas |
| Nieve | `#FAF7F9` | Texto sobre noche y fondo claro |
| Apagado | `#A3A0AB` sobre noche | Datos secundarios |

- **Tipo:** Bricolage Grotesque en una familia: 800 con `opsz` 96 y `wdth` 90 para marca y titulares; 400 y 600 con `opsz` 14 para texto. El nombre va en minúsculas: «youtube2md».
- **Forma:** radios de 16 px en tarjetas y botones de píldora.
- **Composición:** oscuro, titular enorme con una sola palabra en fucsia, notas en tarjetas con su `#` delante y el Markdown visible en mono pequeña.
- **Firma:** la almohadilla con el play. A 16 px se usa la almohadilla sola, gruesa.

**Movimiento**
- Las tarjetas suben 3 px al pasar (180 ms, `cubic-bezier(.2,.8,.2,1)`).
- El play entra al hueco del # con un empujón corto; nunca gira.
- Movimiento reducido: sin desplazamientos.

**No:** rojo de YouTube, degradados morados, fucsia como fondo de página, play fuera del #, más de una palabra en fucsia por titular.

## Piezas

```html
<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="#FAF7F9" fill-rule="evenodd" d="M28 8L40 8L38.333 22L64.333 22L66 8L78 8L76.333 22L92 22L92 34L74.905 34L71.095 66L90 66L90 78L69.667 78L68 92L56 92L57.667 78L31.667 78L30 92L18 92L19.667 78L6 78L6 66L21.095 66L24.905 34L8 34L8 22L26.333 22ZM36.905 34L33.095 66L59.095 66L62.905 34L36.905 34Z"/><path fill="#FF3D9A" d="M40 39L59 50L40 61Z"/></svg>
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Propuestas | https://claude.ai/artifact/Qwh5zYNBcb7fSncfFNzrst |
