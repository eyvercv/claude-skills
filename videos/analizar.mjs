// node analizar.mjs referencia.mp4 carpeta   → mide un video para aprender su estilo
// Deja: hoja.jpg (todo el video), cortes.jpg (un cuadro por escena), entrada.jpg (primeros 3 s a 8 fps) y datos.json (con ritmo: segundos por escena y duración de cada transición).
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ffmpeg } from './navegador.mjs';

const [video, carpeta] = process.argv.slice(2);
if (!video || !carpeta) { console.error('uso: node analizar.mjs referencia.mp4 carpeta'); process.exit(1); }
mkdirSync(carpeta, { recursive: true });
const ff = (...a) => execFileSync(ffmpeg(), ['-v', 'error', '-y', ...a], { maxBuffer: 1 << 28 });

// A content key also works when a reference was moved or renamed.
const digest = createHash('sha256');
for await (const chunk of createReadStream(video)) digest.update(chunk);
const key = digest.update(readFileSync(new URL(import.meta.url))).digest('hex');
const stamp = join(carpeta, 'analisis.sha256');
const outputs = ['datos.json', 'hoja.jpg', 'entrada.jpg', 'cortes.jpg'];
function report(datos) {
  if (!process.argv.includes('--breve')) return console.log(JSON.stringify(datos, null, 2));
  const { ancho, alto, fps, duracion, cortes, dominantes, acentos, audio, ritmo } = datos;
  const colors = xs => xs.slice(0, 3).map(x => x.hex).join(' ');
  console.log('' + ancho + '×' + alto + ' · ' + fps + ' fps · ' + duracion + ' s · ' +
    (audio ? 'con audio' : 'sin audio') + ' · ' + cortes.length + ' cortes ' +
    cortes.slice(0, 12).join(' ') + (cortes.length > 12 ? ' …' : '') +
    (ritmo ? ' · ' + ritmo.escena_media + ' s por escena, transición ' + ritmo.transicion_media + ' s' : '') +
    ' · base ' + colors(dominantes) + ' · acentos ' + colors(acentos));
}
if (!process.argv.includes('--forzar') && existsSync(stamp) && readFileSync(stamp, 'utf8') === key &&
    outputs.every(name => existsSync(join(carpeta, name)))) {
  report(JSON.parse(readFileSync(join(carpeta, 'datos.json'), 'utf8')));
  process.exit(0);
}
// Invalidate before writing any frame so an interrupted job cannot look complete.
writeFileSync(stamp, '');
const info = JSON.parse(execFileSync(ffmpeg('ffprobe'), ['-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate:format=duration', '-of', 'json', video]));
const pista = info.streams.find((s) => s.codec_type === 'video');
const dur = Number(info.format.duration);

const cuadros = Math.max(20, Math.min(40, Math.ceil(dur)));
ff('-i', video, '-vf', `fps=${cuadros / dur},scale=480:-1,tile=4x${Math.ceil(cuadros / 4)}:padding=6:color=red`, '-frames:v', '1', join(carpeta, 'hoja.jpg'));
ff('-t', '3', '-i', video, '-vf', 'fps=8,scale=480:-1,tile=4x6:padding=6:color=red', '-frames:v', '1', join(carpeta, 'entrada.jpg'));

// Cortes duros. Los fundidos suaves no los detecta: se leen en la hoja.
const result = spawnSync(ffmpeg(), ['-i', video, '-vf', "select='gt(scene,0.12)',showinfo", '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1 << 28 });
if (result.status !== 0) throw result.error || new Error(result.stderr.slice(-600));
const reg = result.stderr;
const cortes = [...reg.matchAll(/pts_time:([\d.]+)/g)].map((m) => +Number(m[1]).toFixed(2)).filter((t, i, a) => !i || t - a[i - 1] > .5);
const tiempos = [0, ...cortes].slice(0, 20);

// Ritmo: cuánto cambia cada cuadro; alrededor de cada corte, cuánto dura la transición (cambio > 2× la mediana).
const dif = spawnSync(ffmpeg(), ['-i', video, '-an', '-vf', 'scale=320:-2,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1 << 28 });
const cambio = [...dif.stdout.matchAll(/YAVG=([\d.]+)/g)].map((m) => +m[1]);
const fpsN = eval(pista.r_frame_rate); // "60/1" de ffprobe
const umbral = 2 * ([...cambio].sort((a, b) => a - b)[cambio.length >> 1] || 1);
const transiciones = cortes.map((t) => {
  const c = Math.round(t * fpsN);
  let a = c, b = c;
  while (a > 0 && cambio[a - 1] > umbral) a--;
  while (b + 1 < cambio.length && cambio[b + 1] > umbral) b++;
  return { t, dur: +((b - a + 1) / fpsN).toFixed(2), pico: +(Math.max(...cambio.slice(a, b + 1), 0) ).toFixed(1) };
});
const med = (xs) => [...xs].sort((a, b) => a - b)[xs.length >> 1] ?? 0;
const escenas = [0, ...cortes, dur].slice(1).map((t, i, a) => t - (i ? a[i - 1] : 0));
ff('-i', video, '-vf', `select='${tiempos.map((t) => `between(t,${t + .4},${t + .4 + 1 / 20})`).join('+')}',scale=480:-1,tile=4x5:padding=6:color=red`, '-frames:v', '1', '-fps_mode', 'vfr', join(carpeta, 'cortes.jpg'));

// Paleta: colores dominantes de 24 cuadros, agrupados por cercanía.
const px = ff('-i', video, '-vf', `fps=${24 / dur},scale=64:36`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-');
const grupos = new Map();
for (let i = 0; i + 2 < px.length; i += 3) {
  const k = [0, 1, 2].map((c) => px[i + c] >> 4).join();
  const g = grupos.get(k) || grupos.set(k, [0, 0, 0, 0]).get(k);
  g[0] += px[i]; g[1] += px[i + 1]; g[2] += px[i + 2]; g[3]++;
}
const total = px.length / 3;
const todos = [...grupos.values()].map(([r, g, b, n]) => ({ c: [r, g, b].map((v) => Math.round(v / n)), n }));
const hex = ({ c, n }) => ({ hex: '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''), parte: +(n / total).toFixed(4) });
const sat = ({ c }) => (Math.max(...c) - Math.min(...c)) / (Math.max(...c) || 1);
const datos = {
  ancho: pista.width, alto: pista.height, fps: pista.r_frame_rate, duracion: dur, audio: info.streams.some((s) => s.codec_type === 'audio'), cortes,
  ritmo: { escena_media: +med(escenas).toFixed(2), transicion_media: +med(transiciones.map((x) => x.dur)).toFixed(2), transiciones },
  dominantes: [...todos].sort((a, b) => b.n - a.n).slice(0, 6).map(hex),
  acentos: todos.filter((g) => sat(g) > .45 && Math.max(...g.c) > 90).sort((a, b) => b.n * sat(b) - a.n * sat(a)).slice(0, 5).map(hex),
};
writeFileSync(join(carpeta, 'datos.json'), JSON.stringify(datos, null, 2));
writeFileSync(stamp, key);
report(datos);
