# Pedestal

**Referencia:** anuncio de un portátil hecho como animación web y grabado de una pantalla, 22 s, vertical, medido el
16/12/2026. **Gesto:** cada forma se convierte en la siguiente (punto → logo → palabra → objetos → tarjeta → producto), y el
producto acaba sobre un pedestal oscuro, enseñando una cualidad por ángulo con una palabra enorme detrás.

## Cuándo
Hardware, producto físico de gama alta, una app o un dispositivo con especificaciones que se puedan decir en dos palabras
(«1 mm», «6 altavoces», «20 h»). Tono de presentación de producto, sin voz o con música sola. No sirve si no hay un objeto
que girar (una app sin dispositivo va mejor en aura o macro), ni si las cifras no se pueden probar.

## Valores
| | |
|---|---|
| Fondo | Abre en claro (`#F2F2F2`) y pasa a negro (`#050505`) cuando aparece el pedestal; el cambio es una tarjeta que crece y oscurece |
| Texto y acento | Negro sobre claro; sobre negro, la palabra de la cualidad en gris `#3A3A3C`-`#8E8E93` con degradado vertical, y una línea pequeña en gris claro debajo |
| Tipografía | Sans de la marca, 600-700; palabra de cualidad gigante (200-280 px a 1080p, tracking −0,04em) detrás del objeto; apoyo 28-32 px |
| Luz o textura | Pedestal: cilindro oscuro con un brillo elíptico arriba y degradado lateral; un foco suave desde arriba. Nada de partículas salvo en la apertura |

## Tiempos (medidos, ~1 s de resolución)
| Segundo (ref.) | Qué pasa |
|---|---|
| 0-1 | Puntos que convergen en uno y el punto se vuelve el logo, sobre blanco |
| 1-2 | El logo se aparta y se teclea el nombre con cursor |
| 2-3 | La palabra se deshace en los objetos de la marca, que flotan girando despacio |
| 3-5 | Los objetos se juntan en una tarjeta blanca con el producto; la tarjeta crece y se oscurece (muestras de color debajo) |
| 6 | Negro: el producto sobre el pedestal |
| 7-11 | Una cualidad cada 1-1,3 s: cambia el ángulo del producto y la palabra gigante de detrás; una vez, el producto se despieza en capas |
| 12-17 | La cámara entra en la pantalla del producto; ventanas de la interfaz flotan en 3D |
| 18-19 | El fondo de pantalla baja y deja espacio arriba |
| 20-22 | Cierre: logo, nombre del producto y el producto asomando abajo |

- Texto: la palabra de cualidad entra con desenfoque y escala de 1,08 a 1 (0,4 s, `sale`) detrás del objeto, y se va hacia
  arriba desenfocándose mientras entra la siguiente. El nombre del inicio se escribe con `teclea`.
- Corte entre escenas: ninguno seco. Cada escena es la anterior transformada (forma que crece, se junta o se deshace).
- Cámara: el producto gira sobre su eje (`rotateY` 25-40° por cualidad, `mueve`) en lugar de mover la cámara; la única
  entrada de cámara es hacia la pantalla del producto.

## Cómo lograrlo
```js
// Palabra gigante detrás del producto: cambia con cada ángulo.
const CUALIDADES = [['1 mm', 'más delgado'], ['6', 'altavoces'], ['20 h', 'de batería']];
const paso = 1.2, i = Math.min(CUALIDADES.length - 1, Math.floor(lt / paso)), l = lt - i * paso;
const e = sale(P(l, 0, .4)), s = entra(P(l, paso - .3, .3));
pon('#cualidad', { opacity: e * (1 - s), filter: `blur(${(1 - e + s) * 16}px)`, transform: `translateY(${-s * 40}px) scale(${lerp(1.08, 1, e)})` });
pon('#producto', { transform: `rotateY(${lerp(i ? ANG[i - 1] : 0, ANG[i], mueve(P(l, 0, .7)))}deg)` });
```
- Pedestal en CSS: un `div` de 900×260 con `border-radius: 50% / 18%` para la tapa (degradado radial gris a negro) sobre
  un cuerpo con degradado horizontal `#0b0b0c → #1c1c1e → #0b0b0c`; sombra elíptica difusa debajo.
- El producto es una imagen recortada con fondo transparente (render de Blender en `avanzado/blender.md`, o la foto del
  usuario sin fondo). Despiece: 3-4 capas de la misma imagen separadas en `translateZ` con `perspective`.
- Apertura: los puntos son `div` que viajan con `ruta` hacia el centro; al llegar, el logo se traza con `traza`. La palabra
  que se deshace: `trozos` por letra, cada letra viaja a la posición de un objeto mientras el objeto aparece en ese punto.
- La tarjeta que oscurece: el mismo elemento cambia `background` de blanco a `#1c1c1e` con `tinte` mientras crece; al llenar
  la pantalla ya es el fondo negro de la escena del pedestal.
- Las ventanas en 3D son capturas reales de la interfaz del producto, nunca inventadas.

## Errores a evitar
- Usar logos, productos o el fondo de pantalla de otra marca: del original se toma el ritmo y el pedestal, nada más.
- Cifras que el usuario no puede probar en la palabra gigante.
- Cortes secos entre la apertura y el pedestal: el gesto es que nada aparece de la nada.
- Palabra gigante delante del producto: va detrás y más oscura, para que el objeto la tape en parte.
