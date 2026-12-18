# Brazo

**Referencia:** propuesta de marca B («Brazo»), para Rostra Pro (diciembre de 2026). Pendiente de elección.

**Idea:** la R se arma con las tres piezas de una entrada: poste, cara y brazo del torniquete. El brazo es lo único verde y lo único que se mueve: verde es «pasa».

| Token | Valor | Uso |
|---|---|---|
| Paso | `#2BEE7C` | El brazo, el estado «abre» y el botón. Texto encima en `#0B110E` (12,4:1) |
| Verde de texto | `#087C3C` | Enlaces y texto verde sobre blanco (5,3:1) |
| Noche | `#08110C` | Fondo |
| Panel | `#161E19`, línea `#3B433E` | Tarjetas |
| Apagado | `#9DA3A0` | Datos secundarios |

- **Tipo:** Anybody 800 con `font-stretch: 125%` solo en marca, titulares y horas; Hanken Grotesk 400 y 600 para leer. Cifras tabulares en horas y dinero.
- **Forma:** radio 6 px; la parte baja de cada tarjeta es una barra de 6 px que se enciende.
- **Composición:** titular muy ancho de dos palabras, símbolo a un lado y tres tarjetas abajo.
- **Firma:** el brazo que gira desde el poste y se queda abierto.

**Movimiento**
- El brazo gira 44° con `cubic-bezier(.4,0,.1,1)`, unos 700 ms, y espera abierto.
- La barra de la tarjeta cambia en 200 ms.
- Movimiento reducido: todo queda fijo.

**No:** verde en fondos grandes o en dos piezas a la vez; verde claro como texto sobre blanco (1,5:1); Anybody en párrafos; flechas.

## Piezas

```html
<svg viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" class="p0" d="M87 31C87 44.807 75.807 56 62 56C48.193 56 37 44.807 37 31C37 17.193 48.193 6 62 6C75.807 6 87 17.193 87 31ZM17 6L30 6C31.657 6 33 7.343 33 9L33 91C33 92.657 31.657 94 30 94L17 94C15.343 94 14 92.657 14 91L14 9C14 7.343 15.343 6 17 6Z"/><path fill-rule="evenodd" class="p1" d="M39 63.5L60.5 63.5L89 94L67 94Z"/></svg>
<!-- .p0 poste y cara; .p1 brazo: el único con color -->
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Propuestas | https://claude.ai/artifact/AZaKw84RJPgi4ikSccEs8G |
