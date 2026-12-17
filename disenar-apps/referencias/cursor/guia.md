# Cursor

**Referencia:** propuesta de marca A para Alvuelo, dictado por voz (diciembre de 2026). No elegida: ganó Comillas.

**Idea:** la voz entra por los dos lados y se estrecha hasta ser el cursor de texto. Una sola forma cóncava en menta sobre berenjena.

| Token | Valor | Uso |
|---|---|---|
| Berenjena | `#1E0B24` | Fondo. Es una marca oscura |
| Alta | `#2F1638` | Fila elegida, superficies |
| Menta | `#7FE3B4` | El símbolo, lo elegido y la acción principal (texto en berenjena, 12:1). No usar como texto sobre claro |
| Claro | `#F3ECF5` | Texto |
| Gris | `#BBA7C1` | Datos secundarios (8:1) |

- **Tipo:** Bricolage Grotesque 700, interletra -0,03 em, para titulares y horas; Schibsted Grotesk 400 y 600 para el texto.
- **Composición:** simétrica respecto a un eje vertical: lo que se dice a la izquierda, alineado a la derecha; lo que queda escrito, al otro lado. Mucho vacío alrededor.
- **Firma:** el cursor cóncavo en el eje, del alto del bloque de texto.

**Movimiento**
- El cursor late como un cursor real: opacidad a saltos cada 550 ms, sin curva.
- Al hablar, las dos curvas se abren con el volumen (`scaleX` de 1 a 1,4) y vuelven al callar.
- Movimiento reducido: cursor fijo.

**No:** un segundo acento, degradados, ondas de sonido dibujadas o el símbolo repetido como adorno.

## Piezas

```html
<svg viewBox="20 6 60 88" aria-hidden="true"><path d="M20 6H80A54.5 54.5 0 0 0 80 94H20A54.5 54.5 0 0 0 20 6Z" fill="#7FE3B4"/></svg>
```

```css
.cursor { animation: late 1.1s steps(1) infinite; } @keyframes late { 50% { opacity: .25; } }
.principal { min-height: 56px; border: 0; border-radius: 14px; background: #7fe3b4; color: #1e0b24; font: 600 17px 'Schibsted Grotesk'; }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Lienzo | Las tres propuestas para Alvuelo: https://claude.ai/artifact/DCKfqEYRYHeMKcJeCzkNcE |
