# 42 películas de ejemplo, por lo que enseñan

De [Leonxlnx/cinetic-films](https://github.com/Leonxlnx/cinetic-films) (código MIT). Duran unos 45 s, a 1080p y 60 fps.
No están copiadas: con los videos pesan 3,8 GB. Elige **una o dos** por el problema que resuelven y baja solo su código.

El grupo sale de la descripción de cada película, no de haberlas visto todas. Se toma la decisión de montaje, nunca la marca, el dibujo
ni la música: son de terceros. La mayoría son conceptos sin relación con la empresa.

| Quieres | Mira |
|---|---|
| Un gesto mínimo cambia todo | `airpods` (un toque calla la calle), `shazam`, `rive`, `affinity` (un punto redibuja la página) |
| Una forma o texto viaja y se vuelve otra cosa | `figma` (pelota entre dos carteles), `framer` (una letra acaba en un cañón), `zero` (código en pétalo), `air`, `blender` (cubo en cámara) |
| Instrucción a la IA y resultado | `codex`, `claudecode`, `codexapp`, `cursor`, `copilot`, `askgrok`, `gemini` |
| De un fallo a su arreglo | `cycles` (tres PDF vacíos, un error), `linear` (falta una parada), `codex` |
| Explicar ciencia o una idea | `mindmap` (luz amarilla), `study` (triángulo), `perplexity` (burbuja), `stellarium` (eclipse), `resolve` (altura de lava) |
| El sonido manda la imagen | `ableton`, `logic`, `spotify`, `descript`, `sylloom` (se entiende sin sonido) |
| Texto y lenguaje | `writing` (extraer lo importante), `deepl`, `lens`, `cast` |
| Foto, dibujo y color | `lightroom`, `photos`, `procreate`, `huekin` (contraste), `raycast`, `nothing` |
| Viaje o mapa | `strava`, `lens`, `firefox` |
| Trabajo y calendario | `notion`, `slack` |

## Bajar una sin los videos

En una carpeta temporal. Sin `/` inicial en las rutas: Git Bash las convierte en rutas de Windows y no baja nada.

```bash
P=figma
git clone -q --filter=blob:none --depth 1 --no-tags --no-checkout https://github.com/Leonxlnx/cinetic-films.git pelis && cd pelis
git sparse-checkout set --no-cone "projects/$P/" "catalog/cues/$P.json" catalog/films.json tools/ '!*.mp4' && git checkout -q main
python tools/films.py cues $P      # cada acción en su cuadro
```

- Lee `projects/<nombre>/README.md`, luego `render.py` o `edit.py`. `codex` está en `film/`, no en `projects/`.
- Para verla, abre el enlace «Film» de ese README. Pesa unos 45 MB o más: `study.py` la mide si hace falta.
- Reconstruirla entera puede fallar: faltan grabaciones, fuentes y marcas que no se publican.
