# Tecla

**Referencia:** propuesta de marca C para Alvuelo, dictado por voz (diciembre de 2026). No elegida: ganó Comillas.

**Idea:** todo el producto es una tecla: se pulsa, se usa y se suelta. El botón, el icono y la animación son la misma pieza.

| Token | Valor | Uso |
|---|---|---|
| Amarillo | `#FFD02E` | La tecla pulsada y la principal, con texto carbón (12:1). Nunca como texto ni línea sobre papel (1,3:1) |
| Carbón | `#1B1A17` | Texto, borde de 3 px y canto de la tecla |
| Papel | `#F6F4EE` | Fondo |
| Blanco | `#FFFFFF` | Teclas sin pulsar |
| Gris | `#66625A` | Datos secundarios (5,5:1) |

- **Tipo:** Martian Mono 700, interletra -0,06 em, para titulares y lo grabado en las teclas; Golos Text 400 y 600 para el texto.
- **Composición:** un teclado: rejilla de teclas iguales y, abajo, la barra espaciadora a todo el ancho con la acción principal.
- **Firma:** el canto de 10 px. Todo lo que se puede pulsar lo tiene; lo que no, no.

**Movimiento**
- Al pulsar, la tecla baja 7 px y su canto se queda en 3 px, en 90 ms.
- Lo elegido se queda hundido y amarillo.
- Movimiento reducido: hundida sin transición.

**No:** sombras difusas, teclas que no hacen nada, otro color de acento o la mono en textos largos.

## Piezas

```html
<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="8" y="22" width="84" height="72" rx="18" fill="#1B1A17"/><rect x="8" y="6" width="84" height="74" rx="18" fill="#FFD02E"/><path d="M28 38h9v14h26V38h9v23H28z" fill="#1B1A17"/></svg>
```

```css
.t { border: 0; border-radius: 18px; background: #fff; box-shadow: 0 10px 0 #1b1a17, inset 0 0 0 3px #1b1a17; transition: transform 90ms, box-shadow 90ms; }
.t:active, .t[aria-pressed=true] { transform: translateY(7px); box-shadow: 0 3px 0 #1b1a17, inset 0 0 0 3px #1b1a17; }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Lienzo | Las tres propuestas para Alvuelo: https://claude.ai/artifact/DCKfqEYRYHeMKcJeCzkNcE |
