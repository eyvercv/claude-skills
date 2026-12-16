# Discos

**Referencia:** propuesta de marca B para Monad (diciembre de 2026). Pendiente: el usuario aún no ha elegido.

**Idea:** los discos de una barra vistos de canto. Cada color es una cantidad, siempre la misma, y la interfaz se lee como una barra cargada.

| Token | Valor | Uso |
|---|---|---|
| Rojo | `#D3202A`; sobre oscuro, en el logo, `#F3524E` | La cantidad mayor y el botón principal (texto blanco) |
| Azul | `#1C55C4`; sobre oscuro `#6192EC` | La segunda cantidad, enlaces y selección |
| Amarillo | `#F4B800` | La tercera cantidad y los avisos. Siempre con texto en hierro |
| Fondo | `#FFFFFF`, oscuro `#170C0B` | |
| Magnesia | `#F5F2F2`, oscuro `#251816` | Superficies |
| Hierro | `#251816` | Texto y la barra |
| Apagado | `#605150`, oscuro `#AA9F9D` | Datos secundarios |

- **Tipo:** solo Archivo. Ancha (wdth 125) y 800 para marca, titulares y cifras; normal, 400 y 700, para el texto.
- **Forma:** rectángulos con 3 a 8 px de radio. Los discos van juntos, con 2 px entre ellos.
- **Composición:** centrada y simétrica alrededor de una barra horizontal que cruza toda la pantalla. Debajo, bloques planos a sangre, uno por color.
- **Firma:** la barra cargada. Su suma tiene que ser exacta: lo dibujado es el dato.

**Movimiento**
- Al subir la cantidad, los discos entran desde fuera hacia el centro, de mayor a menor (160 ms cada uno, 40 ms de diferencia).
- Movimiento reducido: aparecen en su sitio.

**No:** un color fuera de su cantidad, degradados, los tres colores en un mismo texto. Rojo y azul pegados y con la misma claridad vibran: sepáralos con blanco.

**Aviso:** rojo, azul y amarillo es una combinación muy vista. Solo se sostiene si el color significa algo medible en el producto.

## Piezas

```html
<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#D3202A"><rect x="6" y="10" width="16" height="80" rx="3"/><rect x="78" y="10" width="16" height="80" rx="3"/></g><g fill="#1C55C4"><rect x="24" y="30" width="16" height="60" rx="3"/><rect x="60" y="30" width="16" height="60" rx="3"/></g><rect x="42" y="50" width="16" height="40" rx="3" fill="#F4B800"/></svg>
```

```css
.barra { display: flex; align-items: center; justify-content: center; gap: 2px; background: linear-gradient(#251816, #251816) center / 100% 6px no-repeat; }
.disco { width: 28px; border-radius: 4px; } .titulo { font: 800 clamp(38px, 6.6vw, 84px)/1 Archivo; font-stretch: 125%; letter-spacing: -.025em; }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Lienzo | Identidad, portada y app con esta marca: https://claude.ai/artifact/Sw3p9WVqYpHCTGFY6CRNvB |
