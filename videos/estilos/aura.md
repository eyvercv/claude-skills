# Aura

**Referencia:** anuncio de un asistente de IA grabado de un monitor, 21 s, vertical, medido el 16/12/2026. Implementación de
referencia: Monad (`marca/video/video.html`), 27,5 s. **Gesto:** sobre un fondo casi blanco, cada palabra llega
desenfocada y se enfoca, y la interfaz flota con un borde de luz de colores que gira despacio.

## Cuándo
Funciones de IA, SaaS y apps con interfaz limpia; lanzamientos con tono de keynote, tranquilo y luminoso. Sirve para
anuncios de redes y para el video de un README o portfolio. No sirve para una marca oscura o ruidosa (usa monolito o
estela), ni cuando la interfaz es pobre: aquí la captura es la protagonista y se mira de cerca.

## Valores
| | |
|---|---|
| Fondo | `#F5F5F7` con un radial blanco al centro; una mancha de color de la marca, muy difusa (`blur(60px)`), que deriva abajo |
| Texto y acento | Gris `#8B9099` para el texto; el acento es el mismo texto en tinta (`#1C1F25`, peso 600), no un color |
| Tipografía | Sans geométrica de la marca, 500/600, 76-120 px a 1080p, tracking −0,035 a −0,045em; verbos sueltos 150 px |
| Luz o textura | Halo: `conic-gradient` de 4-5 tonos de la marca detrás de la tarjeta, con `blur(36px)` y un borde nítido de 4 px. Gira `t·40°` |

## Tiempos (medidos)
| Segundo (ref.) | Qué pasa |
|---|---|
| 0-2 | Título y una tarjeta con halo, inclinada en 3D, que se asienta |
| 2-3 | La cámara entra a la barra de entrada; el cursor pulsa y deja un anillo de luz |
| 3-6 | «Conoce ✦ X» palabra a palabra desde el desenfoque; luego se encoge y sube para dar paso a la frase |
| 6-12 | Tarjetas e imágenes que flotan alrededor de una frase central; cada una deriva distinto |
| 13-16 | Un teléfono sube desde abajo con la frase encima |
| 16-19 | Verbos sueltos, uno cada 0,6 s, que entran y salen desenfocándose |
| 20-21 | «Con X» en gris y tinta; fundido |

- Texto: `enfoca` con paso 0,08-0,09 s, 0,6 s por palabra, desenfoque 14 px y 22 px de deslizamiento. Solo las palabras
  marcadas con `*` van en tinta.
- Corte entre escenas: desenfoque (`escena(..., { salida: 'desenfoca' })`), 0,3-0,4 s. Los verbos, corte seco.
- Cámara y cursor: la tarjeta entra con `translateY(340) rotateX(42°) scale(.9)` → plano, `expo` en 1,7 s; después,
  un solo acercamiento al punto del clic (×1,85). El clic deja un anillo que crece de 0,25 a 1,25 en 0,7 s.

## Cómo lograrlo
```js
// Halo que gira; fuerza baja de 1 a ~0,35 cuando la tarjeta ya se asentó, para no competir con la interfaz.
const halo = (sel, t, fuerza) => { const g = `conic-gradient(from ${t * 40}deg, #f2a7b5, #fbd5dc, #e88ea3, #e5b3e6, #f7c3a8, #f2a7b5)`;
  for (const el of $$(sel + ' .halo, ' + sel + ' .borde')) { el.style.background = g; el.style.opacity = fuerza * (el.classList.contains('halo') ? .75 : 1); } };
// La tarjeta: .aura > .halo (inset -18px, blur 36) + .borde (inset -4px) + .marco (radio 30, blanco, sombra amplia, la captura dentro).
const k = expo(P(lt, .2, 1.7));
pon('#p1', { transform: `translateY(${(1 - k) * 340}px) rotateX(${lerp(42, 0, k)}deg) scale(${lerp(.9, 1, k)})` });
```
- Las tarjetas flotantes son recortes de capturas reales con `background-image`, `background-size` y
  `background-position` calculados del recorte; entran con `expo` desde `blur(14px)` y `scale(.86)`, 0,1 s entre una y otra,
  y derivan 4-9 px por segundo cada una en una dirección distinta.
- «Conoce ✦ X»: el imagotipo va en línea con el texto (mide los anchos con `offsetWidth` y céntralos); el logo se traza con
  `traza`, no aparece.
- El punto del clic se toma de `getBoundingClientRect` de la captura después de la cámara, en fracciones de la captura por idioma.
- Capturas en tema claro de la propia app; si la app tiene tema oscuro, captúrala en claro para este estilo.

## Errores a evitar
- Halo saturado o fijo: parece un borde de juego. Debe ser pastel, girar despacio y bajar cuando se lee la interfaz.
- Desenfocar todo a la vez: el gesto es palabra por palabra; una frase entera con fundido se ve barata.
- Más de un color de acento. El color vive solo en el halo, la mancha y el anillo del clic.
- `--size` más pequeño no escala la página: renderiza a 1920×1080 y reduce el MP4 con ffmpeg.
