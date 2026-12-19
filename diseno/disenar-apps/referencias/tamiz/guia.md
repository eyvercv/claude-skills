# Tamiz

**Idea.** Un filtro deja pasar solo lo que el usuario elige. Los puntos dibujan un objeto reconocible y el cambio de estado se ve en la misma pantalla.

| Uso | Claro | Oscuro |
| --- | --- | --- |
| Fondo | `#F6F7F4` | `#0F1513` |
| Texto | `#0F1513` | `#F6F7F4` |
| Texto auxiliar | `#5E6B65` | `#93A19A` |
| Acción y selección | `#1C7A50` | `#5FD39A` |
| Punto decorativo | `#2E9E6B` | `#5FD39A` |

- **Tipo.** Hanken Grotesk a 700, con espaciado de −0,045 em para titulares y 400 a 500 para cuerpo.
- **Forma.** Listas sobre una sola superficie con esquinas de 20 a 24 px, filas separadas por una línea e interruptores con perilla circular.
- **Composición.** El resultado ocupa la izquierda y los ajustes la derecha. En móvil, el resultado queda encima. Reserva el verde para la acción o el estado que cambió.
- **Firma.** En Tamiz, seis puntos forman el botón de reproducción. Para las canchas, los puntos ocupan el campo y el filtro oculta horarios ocupados.
- **Movimiento.** Entrada escalonada de los puntos, 60 ms entre ellos. La perilla se desplaza en 200 ms. Al reducir el movimiento se muestra el estado final de inmediato.
- **Evita** usar el verde del símbolo para texto sobre claro, depender solo del color para señalar la selección o copiar el símbolo de la extensión en otro producto.

```css
.campo { background: radial-gradient(circle, var(--salvia) 3px, transparent 3.6px) center / 18px 18px }
[aria-checked=true] i::after { transform: translateX(20px) }
```

[Reserva de canchas](ejemplo.html) · [Captura](ejemplo.webp) · [Tamiz](https://eyver.my/tamiz/)
