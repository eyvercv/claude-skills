#!/usr/bin/env node
// Catálogo de canciones por mood. El mood vive en el nombre: "[Hype] Título.mp3".
// node canciones.mjs actualizar            escanea, mide duración y energía, escribe catalogo.json
// node canciones.mjs listar [mood]         lista; ⚠ marca las que no tienen mood
// node canciones.mjs moods                 cuántas hay por mood
// node canciones.mjs agregar <ruta> <Mood> copia una canción nueva con su mood
// node canciones.mjs mood <archivo> <Mood> pone o cambia el mood (renombra el archivo)
// node canciones.mjs elegir <Mood> <proyecto>  la menos usada de ese mood, y la anota como usada
// node canciones.mjs tramo <archivo> <segundos> el tramo de más energía de esa duración (inicio y fin)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const DIR = process.env.CANCIONES_DIR || path.join(os.homedir(), 'Sonidos', 'canciones');
const CAT = path.join(DIR, 'catalogo.json');
const USOS = path.join(DIR, 'usados.json');
const leer = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const guardar = (f, x) => fs.writeFileSync(f, JSON.stringify(x, null, 1));
const SIN = 'Sin mood';

const partes = (archivo) => {
  const m = archivo.match(/^\[([^\]]+)\]\s*(.+)\.[^.]+$/);
  return m ? { mood: m[1].trim(), titulo: m[2].trim() } : { mood: SIN, titulo: archivo.replace(/\.[^.]+$/, '') };
};

// energía por segundo, 0..1, del audio mono a 4 kHz
function energia(f) {
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', '4000', '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
  const n = pcm.length >> 1, out = [];
  for (let s = 0; s < n; s += 4000) {
    let acc = 0, c = 0;
    for (let i = s; i < Math.min(n, s + 4000); i++) { const v = pcm.readInt16LE(i * 2) / 32768; acc += v * v; c++; }
    out.push(Math.sqrt(acc / c));
  }
  const max = Math.max(...out, 1e-9);
  return out.map((v) => +(v / max).toFixed(2));
}

function actualizar() {
  const viejo = Object.fromEntries(leer(CAT, []).map((c) => [c.archivo, c]));
  const cat = fs.readdirSync(DIR).filter((f) => /\.(mp3|wav|m4a|flac|ogg)$/i.test(f)).map((archivo) => {
    const tam = fs.statSync(path.join(DIR, archivo)).size;
    if (viejo[archivo]?.tam === tam) return { ...viejo[archivo], ...partes(archivo) };
    const e = energia(path.join(DIR, archivo));
    process.stderr.write('.');
    return { archivo, ...partes(archivo), dur: e.length, tam, energia: e };
  });
  guardar(CAT, cat);
  const sin = cat.filter((c) => c.mood === SIN).length;
  console.log(`\n${cat.length} canciones en ${DIR}${sin ? ` · ⚠ ${sin} sin mood` : ''}`);
}

const catalogo = () => { const c = leer(CAT, null); if (!c) { actualizar(); return leer(CAT, []); } return c; };

function tramo(c, seg) {
  const e = c.energia; let mejor = 0, ini = 0;
  for (let i = 0; i + seg <= e.length; i++) {
    const s = e.slice(i, i + seg).reduce((a, b) => a + b, 0);
    if (s > mejor) { mejor = s; ini = i; }
  }
  return { inicio: ini, fin: ini + seg };
}

const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'actualizar') actualizar();
else if (cmd === 'listar') {
  const usos = leer(USOS, {});
  for (const c of catalogo().filter((c) => !a || c.mood.toLowerCase() === a.toLowerCase()))
    console.log(`${c.mood === SIN ? '⚠ ' : ''}[${c.mood}] ${c.titulo} · ${c.dur}s${usos[c.archivo] ? ` · usada en ${usos[c.archivo].join(', ')}` : ''}`);
} else if (cmd === 'moods') {
  const n = {}; for (const c of catalogo()) n[c.mood] = (n[c.mood] || 0) + 1;
  for (const [m, k] of Object.entries(n).sort((x, y) => y[1] - x[1])) console.log(`${m === SIN ? '⚠ ' : ''}${m}: ${k}`);
} else if (cmd === 'agregar' || cmd === 'mood') {
  if (!a || !b) throw new Error(`uso: ${cmd} <archivo> <Mood>`);
  const origen = cmd === 'agregar' ? a : path.join(DIR, a);
  const destino = path.join(DIR, `[${b}] ${partes(path.basename(a)).titulo}${path.extname(a)}`);
  cmd === 'agregar' ? fs.copyFileSync(origen, destino) : fs.renameSync(origen, destino);
  actualizar();
} else if (cmd === 'elegir') {
  if (!a || !b) throw new Error('uso: elegir <Mood> <proyecto>');
  const usos = leer(USOS, {});
  const op = catalogo().filter((c) => c.mood.toLowerCase() === a.toLowerCase());
  if (!op.length) throw new Error(`no hay canciones con mood ${a}`);
  // la menos usada; entre empatadas, una al azar para no repetir siempre la misma
  const min = Math.min(...op.map((c) => (usos[c.archivo] || []).length));
  const libres = op.filter((c) => (usos[c.archivo] || []).length === min);
  const c = libres[Math.floor(Math.random() * libres.length)];
  usos[c.archivo] = [...(usos[c.archivo] || []), b]; guardar(USOS, usos);
  console.log(JSON.stringify({ ruta: path.join(DIR, c.archivo), dur: c.dur, tramo: tramo(c, 20) }));
} else if (cmd === 'tramo') {
  const c = catalogo().find((c) => c.archivo === a || c.titulo === a);
  if (!c) throw new Error('no está en el catálogo: ' + a);
  console.log(JSON.stringify(tramo(c, +b || 20)));
} else console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 10).join('\n'));
