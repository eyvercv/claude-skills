# Punto

**Referencia:** anuncio de Apple hecho con código (x.com/el.cine, «make an Apple commercial using code-driven motion graphics»), 2026-12-19, 30 s, 4K 60 fps, 9 cortes, 2,7 s por escena. **Gesto:** un punto de color sobre negro que se vuelve cada cosa: el punto final de una frase, un botón, un anillo, una lente, el logo.

## Cuándo
Anuncio de marca o lanzamiento con tono de keynote, cuando el producto tiene un símbolo simple (punto, círculo, forma). No sirve si el producto no tiene una forma que se pueda repetir.

## Valores
| | |
|---|---|
| Fondo | Negro casi puro (#050605); a veces un plano entero del color del punto |
| Texto y acento | Blanco; el acento es solo el punto |
| Tipografía | Grotesca bold, 104-150 px, tracking -0,045 em; frases de 1-3 palabras con punto final |
| Luz o textura | Ninguna: el punto es la única luz. Mosaico de capturas con viñeta al principio |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0-1,3 | La marca letra a letra (desenfoque 16 px → 0, paso 0,07 s) |
| 1,3-3 | Mosaico de capturas que se cruzan en diagonal, la cámara se aleja |
| 3-5,5 | Frase corta; el punto cae desde arriba y es su punto final, con un rebote |
| 5,5-8 | El punto va al centro y se abre en el símbolo; luego crece y llena la pantalla de color |
| 8-12 | Antes y después del producto sobre ese color (cambio de emoción de la música aquí) |
| 18-20 | Tres palabras-golpe de 0,6 s, cortes secos en el pulso |
| 20-24 | El punto cae, se abre en el logo y aparece la URL |

- Texto: máscara palabra a palabra (`palabras`) o letras con desenfoque; nunca más de 3 palabras en pantalla.
- Corte: seco, salvo el punto que crece (entra con curva `entra`, 0,45 s) y es el corte de la escena.
- Cámara: alejarse en el mosaico; acercarse en las capturas; nada más.

## Cómo lograrlo
Ejemplo completo: `tamiz\marca\video\punto\tamiz.html` (Tamiz, 2026-12-19). Un `#dot` fijo encima de todas las escenas; cada escena lo coloca con `punto(x, y, radio, color)`. Para que caiga en el punto final, mide un `<span>` hueco con `getBoundingClientRect()` en cada cuadro.

## Errores a evitar
- Dos acentos de color: el punto es el único.
- Frases largas: si no cabe en una línea, no es punto.
- Logo que aparece sin más: se construye desde el punto.
