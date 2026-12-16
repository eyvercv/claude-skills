# Luces

**Referencia:** propuesta de marca A para Monad (diciembre de 2026). Pendiente: el usuario aún no ha elegido.

**Idea:** tres jueces encienden tres luces y el intento vale. La pantalla es una tarima a oscuras; la luz blanca es lo que cuenta y la roja, lo que no.

| Token | Valor | Uso |
|---|---|---|
| Tarima | `#110F0A` | Fondo en oscuro, que es el tema principal |
| Panel | `#221F18` | Superficies sobre la tarima |
| Luz blanca | `#FFF3D1` | Botón principal (texto en tinta), lo hecho, lo libre, el logo sobre oscuro. Sobre claro no se ve: ahí, tinta |
| Luz roja | `#F0402F`; con texto blanco `#C9281B` | Solo lo nulo o lo ocupado. Nunca decora |
| Papel | `#F4F3F1` | Bandas claras y tema claro |
| Tinta | `#1E1C15` | Texto sobre claro |
| Apagado | `#C9C6C0` sobre tarima, `#58554E` sobre papel | Datos secundarios |

- **Tipo:** Sofia Sans Extra Condensed 800 para titulares y cifras, muy grandes (de 72 a 190 px) y con interlínea 0,9; Sofia Sans 400 y 700 para el texto.
- **Forma:** círculos y píldoras. Nada de esquinas rectas en lo que se toca.
- **Composición:** una cifra o un titular enorme a la izquierda, las tres luces debajo y una banda de papel que corta la tarima para lo que se edita.
- **Firma:** las tres luces en fila. Siempre tres, siempre con su veredicto escrito al lado: el color solo no basta.

**Movimiento**
- Las luces se encienden de izquierda a derecha, con 90 ms entre una y otra y 180 ms cada una.
- Al fallar, la luz cambia a roja sin rebote.
- Movimiento reducido: las tres cambian a la vez.

**No:** más de tres luces, resplandor en otra cosa que no sea una luz, rojo para borrar o para vender, texto pequeño en la letra condensada.

## Piezas

```html
<svg viewBox="0 0 100 100" aria-hidden="true" fill="#FFF3D1"><rect x="9" y="14" width="23" height="72" rx="11.5"/><circle cx="50" cy="25.5" r="11.5"/><rect x="68" y="14" width="23" height="72" rx="11.5"/></svg>
```

```css
.luz { aspect-ratio: 1; border: 0; border-radius: 50%; background: #fff3d1; box-shadow: 0 0 48px rgba(255, 243, 209, .35); transition: background-color 180ms; } .luz[aria-pressed=false] { background: #f0402f; box-shadow: none; }
.cifra { font: 800 clamp(72px, 14vw, 190px)/.9 'Sofia Sans Extra Condensed'; font-variant-numeric: tabular-nums; }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Lienzo | Identidad, portada y app con esta marca: https://claude.ai/artifact/Sw3p9WVqYpHCTGFY6CRNvB |
