# Paso

**Referencia:** propuesta de marca B («Paso») para Rostra Pro (diciembre de 2026). No elegida: ganó Cerradura (`cerradura`).

**Idea:** el torniquete que se abre al pasar. Una ranura vertical corta una letra del nombre; la letra condensada en mayúsculas se lee como hileras de barras y el amarillo voltio marca el paso libre.

| Token | Valor | Uso |
|---|---|---|
| Voltio | `#D6FF3F` | Superficies enteras: portada y fila activa. Texto encima en `#0F1216` |
| Tinta | `#0F1216`, panel `#191D22` | Filas, texto y tema oscuro |
| Tiza | `#F2F3EE` | Fondo claro |
| Oliva | `#646D06` | Voltio como texto o línea sobre claro |
| Apagado | `#5D6168` sobre tiza | Datos secundarios |

- **Tipo:** Sofia Sans Condensed 900 en mayúsculas (interlínea 0,9) para nombre, horas y botones; Sofia Sans 400 y 600 para texto. En la condensada, I, l y 1 se parecen: no la uses para códigos.
- **Forma:** todo recto, radio 0. Separaciones de 6 px.
- **Composición:** el nombre enorme sobre voltio; debajo, filas de tinta que se tocan como barras de un torniquete.
- **Firma:** la ranura vertical en una letra. A 48 px o menos, un estadio macizo partido por la ranura.

**Movimiento**
- Al pasar, la ranura se recoge hacia arriba en 300 ms (`cubic-bezier(.2,.8,.2,1)`): el paso queda libre.
- Las filas cambian de color sin moverse.
- Movimiento reducido: la ranura cambia de una vez.

**No:** esquinas redondas, voltio como texto sobre claro, párrafos en la condensada, más de una ranura por pantalla, azul.

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Propuestas | https://claude.ai/artifact/Qwh5zYNBcb7fSncfFNzrst |
