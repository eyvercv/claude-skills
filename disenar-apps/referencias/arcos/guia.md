# Arcos

**Referencia:** propuesta de marca C («Progresión») para Monad (diciembre de 2026). **Elegida** el 2026-12-16 y puesta en Monad 3.2.0: solo símbolo, colores y piezas de marca; la app conserva Geist y los componentes de monolito.

**Idea:** el segundo arco supera al primero. Todo lo que avanza se dibuja como un arco que crece desde el suelo: una m que sube, un día, una semana.

| Token | Valor | Uso |
|---|---|---|
| Bosque | `#0F4A3C` | Portada, botón principal (texto blanco), lo hecho |
| Rosa | `#F2A7B5` | Lo de ahora y lo que dice una persona. Sobre bosque, el logo. Nunca como texto sobre claro |
| Libreta | `#F1F4F3` | Fondo claro |
| Noche | `#07120F`, superficie `#16251F` | Tema oscuro; ahí el botón principal pasa a rosa |
| Tinta | `#111F1B` | Texto |
| Por venir | `#C5D3CE` | Lo que todavía no ha llegado |
| Apagado | `#4A5954`, oscuro `#9AA4A1` | Datos secundarios |

- **Tipo:** Bitter 700 para marca, titulares y cifras, con −0,02 em; Hanken Grotesk 400 y 700 para el texto. Frases enteras, con punto.
- **Forma:** arriba redondo, abajo recto: `border-radius: 999px 999px 0 0` en lo que crece; de 14 a 28 px en las tarjetas.
- **Composición:** portada en bosque con el arco grande apoyado en el borde inferior; debajo, en libreta, la fila de arcos a la izquierda y la nota rosa a la derecha.
- **Firma:** la fila de arcos apoyada en una línea de suelo común. Una por pantalla.

**Movimiento**
- Los arcos crecen desde el suelo con `scaleY` y origen abajo (420 ms, 40 ms entre vecinos).
- Al cambiar de semana, solo cambia de color el arco elegido; los demás no se mueven.
- Movimiento reducido: sin crecer.

**No:** arcos flotando sin suelo, rosa para errores, verde claro como éxito, más de una nota rosa a la vista.

## Piezas

```html
<svg viewBox="0 0 100 100" aria-hidden="true" fill="#0F4A3C"><path d="M3 88V62A23 23 0 0 1 49 62V88H35V62A9 9 0 0 0 17 62V88Z"/><path d="M35 88V43A31 31 0 0 1 97 43V88H83V43A17 17 0 0 0 49 43V88Z"/></svg>
```

```css
.suelo { display: flex; align-items: end; gap: 10px; } .arco { flex: 1; border-radius: 999px 999px 0 0; background: #0f4a3c; transform-origin: bottom; animation: crece 420ms cubic-bezier(.22, 1, .36, 1) both; }
@keyframes crece { from { transform: scaleY(.2); } }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Lienzo | Identidad, portada y app con esta marca: https://claude.ai/artifact/Sw3p9WVqYpHCTGFY6CRNvB |
