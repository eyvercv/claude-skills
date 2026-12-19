# Dar gusto a un proyecto

Para que varias sesiones no converjan en lo mismo (casi negro, acento naranja, flecha abajo a la derecha), el gusto se escribe en archivos que la IA lee antes de diseñar. Complementa a `learn-taste`, que recoge correcciones; esto se hace **antes** de empezar.

## Los archivos

En la carpeta del proyecto (o en el estilo de `disenar-apps/referencias/<nombre>/`):

- **referencias**: de 3 a 5, distintas entre sí, y qué se toma de cada una (no «me gusta»).
- **nunca.md**: cada valor por defecto prohibido con su sustituto. Ej.: Inter o Poppins → la familia elegida; degradado → un acento en ~10 % de la superficie; todo centrado → rejilla a la izquierda; tres tarjetas iguales → una pieza protagonista.
- **numeros.md**: valores exactos, no adjetivos. Familia y pesos, tamaño del titular y su `letter-spacing` e interlineado, reparto de color (60/30/10 o 65/25/10), curva, duración y escalonado.
- **voz.md** y **comprobar.md** si hacen falta: cómo se escribe y qué se mide antes de entregar.

## Trabajar con ellos

1. Pide **cinco direcciones** distintas antes de elegir una (con `prototype`).
2. Después, **un cambio por mensaje**: «Cambia solo esto: [nota]. Por qué: [razón]. Deja el resto igual». Varios cambios a la vez esconden cuál mejoró.
3. Lo que el usuario corrija dos veces pasa a `nunca.md` o `numeros.md`.

## Tres colores y una letra

60 % fondo, 30 % segundo color, 10 % el que grita; una sola familia por página. Paletas probadas para partir:

| Nombre | 60 / 30 / 10 | Letra |
|---|---|---|
| Lowtide | Oat #F2E6D4 · Oxblood #5A010E · Sun #F5C542 | Fraunces |
| Tidelog | Midnight #0A0E17 · Frost #DCE3EE · Mint #45F0AE | Geist |
| Northbank | Ice #B8D5E6 · Navy #0F1E3C · Coral #E8544A | Newsreader |
| Halden | Limestone #E8E5DE · Graphite #1B1B1A · Klein #1F3BFF | Manrope |
| Waypoint | Tile #F5F3EC · Cobalt #2B45E0 · Tram #FFD23C | Unbounded |
| Tailwise | Butter #FFEEBD · Plum #211634 · Violet #7556FF | Bricolage Grotesque |

Mide el contraste de cada pareja con `diseno-apple/scripts/contrast.mjs` antes de usarla para texto.

Fuente: «Give Claude your taste» y «3 colours + 1 font» de [Upscale Creative Club](https://upscalecreativeclub.com/guides), resumidos con palabras propias.
