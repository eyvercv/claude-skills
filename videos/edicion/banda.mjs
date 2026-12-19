#!/usr/bin/env node
// Banda sonora de un video sin voz: una o varias canciones (cambio de emoción con fundido cruzado) + efectos en su segundo.
//   node banda.mjs banda.json [--sin-sincronizar]
// banda.json:
// { "video": "silencioso.mp4", "salida": "final.mp4", "dura": 24, "lufs": -14,
//   "musica":  [{ "archivo": "~/Sonidos/canciones/a.mp3", "desde": 32, "en": 0, "hasta": 8, "fundido": 0.8, "db": 0 }, ...],   // tramos en la línea de tiempo
//   "efectos": [{ "archivo": "woosh.wav", "t": 1.3, "db": -8 }, ...] }
// Las rutas relativas se leen desde la carpeta del json. El mood de cada tramo sale de `canciones.mjs elegir`.
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const cfgPath = process.argv[2];
if (!cfgPath) { console.error('uso: node banda.mjs banda.json'); process.exit(1); }
// antes de mezclar, sincronizar.py pone los picos de los efectos y los ataques de la música sobre los golpes del video
const py = (args) => spawnSync('python', ['-X', 'utf8', path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), 'sincronizar.py'), ...args], { stdio: 'inherit' }).status;
const pre = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
if (pre.video && pre.sincronizar !== false && !process.argv.includes('--sin-sincronizar') && py([cfgPath]) !== 0) { console.error('sincronizar.py falló'); process.exit(1); }
const c = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const base = path.dirname(path.resolve(cfgPath)), R = (f) => f.startsWith('~/') ? path.join(os.homedir(), f.slice(2)) : path.resolve(base, f); // ~/ = carpeta personal, para que el JSON no lleve rutas propias
const dura = c.dura, lufs = c.lufs ?? -14;
if (!(dura > 0) || !c.musica?.length) { console.error('faltan dura o musica'); process.exit(1); }

const ins = [], fil = [], et = [];
c.musica.forEach((m, i) => {
  const f = m.fundido ?? .6, largo = m.hasta - m.en + f;
  ins.push('-i', R(m.archivo));
  // cada tramo entra y sale con fundido; el siguiente empieza f segundos antes del corte para cruzarse
  const ent = Math.max(0, m.en - (i ? f : 0));
  fil.push(`[${i}:a]atrim=start=${m.desde}:duration=${largo + (i ? f : 0)},asetpts=N/SR/TB,aformat=sample_rates=48000:channel_layouts=stereo,` +
    `afade=t=in:d=${i ? f : .05},afade=t=out:st=${largo + (i ? f : 0) - f}:d=${f},volume=${m.db ?? 0}dB,adelay=${Math.round(ent * 1000)}:all=1[m${i}]`);
  et.push(`[m${i}]`);
});
(c.efectos || []).forEach((e, j) => {
  const i = c.musica.length + j;
  ins.push('-i', R(e.archivo));
  fil.push(`[${i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=${e.db ?? -8}dB,adelay=${Math.round(e.t * 1000)}:all=1[e${j}]`);
  et.push(`[e${j}]`);
});
// la base es un silencio de la duración exacta: con duration=longest, amix corta el final si la primera entrada lleva adelay (ffmpeg 9)
ins.push('-f', 'lavfi', '-t', String(dura), '-i', 'anullsrc=r=48000:cl=stereo');
fil.push(`${['[' + (ins.filter(x => x === '-i').length - 1) + ':a]', ...et].join('')}amix=inputs=${et.length + 1}:normalize=0:duration=first,afade=t=out:st=${dura - 1.2}:d=1.2[a]`);

const ff = (args) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-v', 'error', '-y', ...args], { encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status) { console.error(r.stderr.slice(-1500)); process.exit(1); } };
const mide = (f) => {
  const m = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-map', '0:a', '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.split('Summary:').at(-1);
  return { I: +m.match(/I:\s+(-?[\d.]+)/)?.[1], TP: +m.match(/Peak:\s+(-?[\d.]+)/)?.[1] };
};
// 1) mezcla cruda  2) se mide  3) ganancia al objetivo + limitador a -2 dBTP, y se une al video
const out = R(c.salida), crudo = out + '.crudo.wav';
ff([...ins, '-filter_complex', fil.join(';'), '-map', '[a]', '-c:a', 'pcm_s24le', crudo]);
const g = lufs - mide(crudo).I;
const fin = `volume=${g.toFixed(2)}dB,alimiter=limit=${10 ** (-2 / 20)}:level=disabled,aresample=48000`;
if (c.video) ff(['-i', R(c.video), '-i', crudo, '-map', '0:v', '-map', '1:a', '-af', fin, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', out]);
else ff(['-i', crudo, '-af', fin, out]);
fs.rmSync(crudo);
const { I, TP } = mide(out);
console.log(`ok ${out} · ${I} LUFS · pico ${TP} dBTP`);
if (Math.abs(I - lufs) > 2 || TP > -0.5) { console.error('fuera de nivel'); process.exit(2); }
// después, se mide la mezcla final: menos del 80 % de golpes visuales con sonido a ≤40 ms es un fallo
if (c.video && c.sincronizar !== false) {
  const otra = !process.argv.includes('--remezcla');
  const st = py([otra ? '--comprobar-y-rellenar' : '--comprobar', cfgPath]);
  if (st === 4) process.exit(spawnSync(process.execPath, [process.argv[1], cfgPath, '--sin-sincronizar', '--remezcla'], { stdio: 'inherit' }).status);
  if (st === 3) { console.error('fuera de sincronía: revisa los golpes sin sonido'); process.exit(3); }
}
