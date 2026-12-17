# Cinetic dentro de `videos`

Dirección de lanzamientos y herramientas de ritmo, efectos, sonido y revisión. Son de [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic)
(Cinetic Studio v3, commit `ba59853`), MIT, ver [LICENSE.txt](LICENSE.txt). `guia.md` es su `SKILL.md` original; este archivo y
[peliculas.md](peliculas.md) son propios. Para actualizar, vuelve a copiar `references/`, `scripts/` y `assets/` de `skills/cinetic-studio`.

## Qué abrir

| Necesitas | Abre |
|---|---|
| Dirigir un anuncio o lanzamiento: texto, primeros 2 s, transiciones, qué revisar | [references/launch.md](references/launch.md) |
| Elegir un efecto y sus tiempos | [references/effects.md](references/effects.md) |
| Recorrido por una interfaz real | [references/directing.md](references/directing.md) |
| Tipografía en movimiento, máscaras, foco | [references/type-and-vfx.md](references/type-and-vfx.md) |
| La orden exacta de una herramienta | [references/tools.md](references/tools.md): busca el título, es largo |
| Ver cómo se resolvió algo parecido | [peliculas.md](peliculas.md) |

## Qué manda cuando chocan

- El **estilo elegido** manda sobre sus gustos: «solo sans serif», una línea centrada, sin títulos gigantes.
- La pregunta de la voz y la aprobación del guion gráfico siguen siendo las de `videos`.
- `style-rules` pide calma y Cinetic pide ritmo. No se contradicen: rápido el cambio, quieta la lectura.
- El motor por defecto sigue siendo `plantilla.html` + `render.mjs`. Skia (`stage.py`, `kinetic.py`) solo si hace falta lo que el HTML no da.

## Herramientas

`C` es la ruta de `cinetic/scripts`. Piden ffmpeg y `python -m pip install --user numpy scipy skia-python uharfbuzz opencv-python-headless`
(si ya hay `opencv-python`, no instales la versión `headless`). En Windows, con `PYTHONUTF8=1`. Cada salida va a una ruta nueva.

| Para | Orden |
|---|---|
| Dónde se cae el ritmo | `python C/tempo.py video.mp4 --out ritmo.json --tail 1.2` |
| Medir una referencia | `python C/study.py ref.mp4 --out estudio.json` |
| Comparar una transición con la referencia | `python C/study.py --pair 120 96 --out par ref.mp4 mio.mp4` (cuadros desde 0) |
| Ver los ocho efectos | `python C/fx_preview.py --sheet efectos.png` |
| Candidatas de música con licencia y crédito | `python C/sound.py suggest music --prefer "warm piano" --shortlist 4` |
| Oír dos músicas al mismo volumen con la misma imagen | `python C/listen.py a.wav b.wav --compare --picture video.mp4 --out sala` |
| Pulso y golpes de una canción | `python C/rhythm.py tema.mp3 --fps 30 --out pulso` |
| Color del MP4 | `python C/review.py video.mp4 --color-only` |
| Revisar el MP4 final | `python C/review.py video.mp4 --silent --out prueba` (sin `--silent` si lleva audio) |

Son avisos de dónde mirar, no notas de calidad. Confirma la licencia de cada canción en su página antes de usarla.

## Un efecto de `fx.py` entre dos escenas del HTML

Saca los cuadros de los dos lados con `render.mjs --cuadro`, une con `fx.py` y mete la secuencia como plano. `fx` trabaja en RGB y OpenCV en BGR:

```python
import sys; sys.path.insert(0, C)
import cv2, fx
a, b = [cv2.cvtColor(cv2.imread(p), cv2.COLOR_BGR2RGB) for p in ("a.png", "b.png")]
for i in range(18):
    q = fx.coarse_cut(a, b, i / 17, origin=(a.shape[1] / 2, a.shape[0] / 2), cell=48, peak=7 / 17)
    cv2.imwrite(f"corte-{i:02}.png", cv2.cvtColor(q, cv2.COLOR_RGB2BGR))
```

El primer y el último cuadro son idénticos a los originales, así que el empalme no salta.
