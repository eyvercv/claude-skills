# Limpiar a una persona hablando

Para una toma larga a cámara o una pantalla narrada: primero se quitan los silencios, luego los errores. Los tres guiones de `limpieza/` son de [herk-edit-kit](https://github.com/nateherkai/herk-edit-kit) (Nate Herk, MIT, sin cambios). Piden Node y ffmpeg.

Parte de una transcripción **con el tiempo de cada palabra**: `{ "words": [{ "text", "start", "end" }] }`. Sale de ElevenLabs Scribe (gasta créditos: solo si el usuario lo pide) o de un reconocedor local que dé tiempos por palabra.

## 1. Silencios (automático)

```bash
node edicion/limpieza/cut-silences.mjs toma.json --video toma.mp4 --out-dir corte           # solo el plan
node edicion/limpieza/cut-silences.mjs toma.json --video toma.mp4 --out-dir corte --apply   # corta
```

Recorta las pausas de más de 0,55 s y deja siempre un respiro de 0,14 a 0,24 s: nunca pega dos palabras. `--gap` más bajo da más ritmo; más alto, más calma. En una toma normal a cámara se va un 15-20 %.

## 2. Errores (con revisión)

```bash
node edicion/limpieza/find-cut-candidates.mjs corte/toma.silence-transcript.json --out-dir corte
```

Señala tartamudeos, frases que se abandonan y tomas repetidas. **No corta**: «nunca, nunca» a propósito y un tartamudeo se ven igual. Lee cada candidato con su contexto, enseña la lista al usuario con tu propuesta y guarda lo aprobado en `aprobados.json` (`{ "cuts": [{ "start", "end", "reason" }] }`).

```bash
node edicion/limpieza/apply-cuts.mjs corte/toma.silence-transcript.json --cuts aprobados.json --video corte/toma.silenced.mp4 --output corte/limpia.mp4 --apply
```

Los dos pasos dejan la transcripción con los tiempos nuevos: sirve para los subtítulos y para colocar gráficos. Que no haya nada que cortar también es un resultado. Escucha o mira cada unión; si una suena a golpe, un fundido de 20-30 ms.
