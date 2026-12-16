# Barra

**Referencia:** propuesta de marca D («La barra») para Monad (diciembre de 2026). Pendiente: el usuario aún no ha elegido.

**Idea:** el nombre es el logo y una barra lo atraviesa. Cuanto más peso, más se dobla el corte: la letra enseña el dato.

| Token | Valor | Uso |
|---|---|---|
| Cinturón | `#6B1023` | La superficie grande: portada, cabecera y bloque activo |
| Coral | `#FF7A66` | La acción que sigue y el dato que cambia. Siempre con texto en `#170C0D` |
| Hierro | `#251818`, fondo oscuro `#170C0D` | Filas, texto y tema oscuro |
| Tiza | `#F5F2F2` | Fondo claro y texto sobre oscuro |
| Apagado | `#605151` sobre tiza | Datos secundarios |

- **Tipo:** Anybody 900 a lo ancho (wdth 150) para marca, titulares cortos y cifras; Instrument Sans 400 y 700 para el texto. La letra ancha ocupa mucho: de una a tres palabras por línea.
- **Forma:** todo recto, radio 0. Separadores de 4 px del color del fondo.
- **Composición:** el nombre a todo el ancho de la portada; debajo, palabras enormes en filas que se tocan, con el detalle al lado.
- **Firma:** el corte curvo dentro del nombre. En tamaños pequeños (48 px o menos) se usa la M cortada por una línea recta.

**Movimiento**
- El corte se dobla al mover la cantidad, siguiendo el dedo sin retraso; al soltar no rebota.
- Las filas cambian de color en 120 ms; no se desplazan.
- Movimiento reducido: el corte cambia de una vez.

**No:** símbolo al lado del nombre, esquinas redondas, coral como fondo de página, párrafos en Anybody, más de un corte por pantalla.

## Piezas

```html
<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="#6B1023" d="M4 14H33L50 40 67 14H96V62H69V50L58 62H42L31 50V62H4ZM31 69V86H4V69ZM96 69V86H69V69Z"/></svg>
```

```js
// Corte curvo sobre un nombre de 900 × 100: se pinta del color del fondo. k va de 0 (recto) a 1 (cargado).
const corte = (k) => `M-10 64Q450 ${64 - 48 * k} 910 64V73Q450 ${73 - 48 * k} -10 73Z`;
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Lienzo | Identidad, portada y app con esta marca: https://claude.ai/artifact/Sw3p9WVqYpHCTGFY6CRNvB |
