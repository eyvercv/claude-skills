"""Pone el sonido sobre la imagen. banda.mjs lo llama solo, antes y después de mezclar.

  python sincronizar.py banda.json            ajusta el JSON en su sitio
  python sincronizar.py --comprobar banda.json  mide la mezcla final y falla (código 3) si no está en sincronía
  python sincronizar.py --comprobar-y-rellenar banda.json  además pone efecto en los golpes sin sonido (código 4: volver a mezclar)

Ajuste (sobre los golpes visuales: picos de diferencia entre cuadros del video):
1. Efectos: cada uno se mueve para que su pico (no su inicio) caiga en el golpe más cercano (±0,45 s).
   Las texturas largas (tecleo, latido, temporizador, carga) no se mueven.
2. Música: por tramo, el `desde` (±4 s del actual, cada 10 ms) que deja más golpes con un ataque de la
   canción a ≤40 ms, con el corte de entrada valiendo doble; se descartan los tramos con huecos de silencio.
3. Relleno: los golpes fuertes que siguen sin sonido reciben un woosh (o un clic si son pequeños), con el pico en el golpe.
   Se desactiva con "relleno": false en el JSON. "sincronizar": false salta todo el ajuste.
"""
import json, os, subprocess, sys
import numpy as np

SR, HOP = 22050, 220  # 10 ms por paso
TEXTURAS = ('typing', 'heartbeat', 'timer', 'charging', 'riser', 'crash')
VENTANA = 4  # ±40 ms
SFX = '~/Sonidos/gumroad-harrisonniap/sfx-essentials/Essentials SFX Pack/'


def ruta(f, base):
    return os.path.join(os.path.expanduser('~'), f[2:]) if f.startswith('~/') else os.path.normpath(os.path.join(base, f))


def audio(path, ss=0, t=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(ss)] + (['-t', str(t)] if t else []) + ['-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32)


def ataques(x):
    """fuerza de ataque cada 10 ms (flujo espectral en log, sin el fondo), 1 = percentil 98"""
    n = 2048
    x = np.pad(x, (n // 2, n))
    fr = np.lib.stride_tricks.sliding_window_view(x, n)[::HOP] * np.hanning(n)
    m = np.log1p(30 * np.abs(np.fft.rfft(fr, axis=1)))
    f = np.r_[0, np.maximum(m[1:] - m[:-1], 0).sum(1)]
    f = np.maximum(f - np.convolve(f, np.ones(30) / 30, 'same'), 0)
    return f / (np.percentile(f, 98) + 1e-9)


def nivel(x):
    """nivel en dB cada 10 ms"""
    k = len(x) // HOP
    return 10 * np.log10((x[:k * HOP].reshape(k, HOP) ** 2).mean(1) + 1e-12)


def maxf(a, r):
    p = np.pad(a, r, mode='edge')
    return np.lib.stride_tricks.sliding_window_view(p, 2 * r + 1).max(1)


def golpes(video, fps=30):
    w, h = 96, 54
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', video, '-vf', f'fps={fps},scale={w}:{h},format=gray', '-f', 'rawvideo', '-'],
                         capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.float32)
    d = np.r_[0, np.abs(np.diff(v, axis=0)).mean((1, 2))]
    umbral = max(np.median(d) * 2.5, np.percentile(d, 99) * .1, .6)
    pk = (d >= umbral) & (d == maxf(d, 4))
    idx = np.flatnonzero(pk)
    if not len(idx):
        return []
    ref = np.percentile(d[idx], 80)
    return [(i / fps, float(min(1, d[i] / ref))) for i in idx if i > 0]


_picos = {}
def pico(path):
    if path not in _picos:
        x = audio(path)
        e = np.convolve(x * x, np.ones(441) / 441, 'same')
        # el oído sincroniza con el ataque, no con el máximo: primer instante a la mitad de la energía máxima
        _picos[path] = float(np.argmax(e >= e.max() * .5) / SR)
    return _picos[path]


def cubiertos(hits, env_max, off, umbral=.5):
    """máscara: golpes con ataque fuerte (>0,5) a ≤40 ms; off pasa de tiempo de video a índice de env"""
    i = np.round((np.array([t for t, _ in hits]) + off) * 100).astype(int)
    ok = (i >= 0) & (i < len(env_max))
    out = np.zeros(len(hits), bool)
    out[ok] = env_max[i[ok]] > umbral
    return out


def ajustar(src):
    base = os.path.dirname(os.path.abspath(src))
    b = json.load(open(src, encoding='utf8'))
    if b.get('sincronizar') is False:
        print('sincronizar: desactivado en el JSON'); return
    b['efectos'] = [e for e in b.get('efectos', []) if not e.get('relleno')]  # el relleno se recalcula
    hits = golpes(ruta(b['video'], base))
    print(f'sincronizar: {len(hits)} golpes visuales')

    for e in b['efectos']:
        if e.get('fijo') or any(k in os.path.basename(e['archivo']).lower() for k in TEXTURAS):
            continue
        pk = pico(ruta(e['archivo'], base))
        cerca = [t for t, _ in hits if abs(t - (e['t'] + pk)) <= .45]
        if cerca:
            e['t'] = round(max(0, min(cerca, key=lambda c: abs(c - e['t'] - pk)) - pk), 3)

    cubierta = np.zeros(len(hits), bool)
    for m in b.get('musica', []):
        en, hasta = m.get('en', 0), m['hasta']
        sel = [k for k, (t, _) in enumerate(hits) if en - .05 <= t <= hasta - .3]
        hs = [hits[k] for k in sel] + [(en, 2.0)]
        t = np.array([x for x, _ in hs]); w = np.array([x for _, x in hs])
        d0 = m['desde']; lo = 0; largo = hasta - en
        x = audio(ruta(m['archivo'], base))  # la canción entera, una vez
        env = ataques(x)[:len(x) // HOP]; emax = maxf(env, VENTANA); env2 = maxf(env, 2); db = nivel(x)
        # tramos con hueco: 0,25 s de 0,3 s a 12 dB por debajo de la mediana de la canción (Sweetly tiene uno de 14 dB)
        n = int(largo * 100)
        hueco = (np.convolve((db < np.median(db) - 12).astype(float), np.ones(30), 'valid') >= 25).astype(int)
        acum = np.r_[0, np.cumsum(hueco)]
        def evalua(cand):
            idx = np.clip(np.round((cand[:, None] + t[None] - en) * 100).astype(int), 0, len(env) - 1)
            a = np.clip((cand * 100).astype(int), 0, len(hueco)); z = np.clip(a + n - 30, 0, len(hueco))
            malo = (acum[z] - acum[a]) > 0
            return ((emax[idx] > .5) @ w) * 1000 + env2[idx] @ w - malo * 1e7
        fin = len(x) / SR - largo - .5
        cand = np.arange(max(0, d0 - 4), min(fin, d0 + 4) + .001, .01)
        nota = evalua(cand)
        if nota.max() < -1e6:  # todo el entorno tiene huecos: se busca en toda la canción
            cand = np.arange(0, fin, .01); nota = evalua(cand)
            print(f'  música {os.path.basename(m["archivo"])[:38]}: huecos cerca de {d0:.2f}, se busca en toda la canción')
        k = int(np.argmax(nota))
        antes = int(cubiertos(hs, emax, d0 - lo - en).sum())
        m['desde'] = round(float(cand[k]), 3)
        despues = cubiertos(hs, emax, m['desde'] - lo - en)
        cubierta[sel] |= cubiertos(hs, emax, m['desde'] - lo - en, .8)[:-1]  # solo un ataque muy claro de la música evita el relleno
        print(f'  música {os.path.basename(m["archivo"])[:38]:38s} desde {d0:.2f} -> {m["desde"]:.2f}  golpes con ataque {antes} -> {int(despues.sum())} de {len(hs)}')

    if b.get('relleno', True):
        picos = [e['t'] + pico(ruta(e['archivo'], base)) for e in b['efectos']]
        nuevos = 0
        for k, (t, w) in enumerate(hits):
            if cubierta[k] or w < .35 or any(abs(p - t) < .15 for p in picos) or t < .2:
                continue
            f, db = (SFX + 'Woosh.WAV', -10) if w >= .7 else (SFX + 'Mouse Click.WAV', -6)  # más bajo se pierde bajo la música
            b['efectos'].append({'archivo': f, 't': round(max(0, t - pico(ruta(f, base))), 3), 'db': db, 'relleno': True})
            picos.append(t); nuevos += 1
        print(f'  relleno: {nuevos} efectos en golpes sin sonido')
    json.dump(b, open(src, 'w', encoding='utf8'), ensure_ascii=False, indent=1)


def comprobar(src, rellenar=False):
    base = os.path.dirname(os.path.abspath(src))
    b = json.load(open(src, encoding='utf8'))
    final = ruta(b['salida'], base)
    hits = [(t, w) for t, w in golpes(final) if w >= .35 and t >= .2]
    emax = maxf(ataques(audio(final))[:int(b['dura'] * 100) + 1], VENTANA)
    ok = cubiertos(hits, emax, 0, .3)  # en la mezcla entera los efectos suben la referencia: umbral más bajo
    # un woosh no tiene ataque: cuenta su pico, que se colocó exacto
    picos = [e['t'] + pico(ruta(e['archivo'], base)) for e in b.get('efectos', [])]
    ok |= np.array([any(abs(p - t) <= .04 for p in picos) for t, _ in hits], bool)
    pct = 100 * ok.mean() if len(ok) else 100
    fuera = ' '.join(f'{t:.2f}' for (t, _), o in zip(hits, ok) if not o)
    print(f'sincronía: {ok.sum()} de {len(ok)} golpes visuales con un ataque a ≤40 ms ({pct:.0f} %)' + (f'; sin sonido: {fuera}' if fuera else ''))
    if rellenar and fuera and b.get('relleno', True):
        for (t, w), o in zip(hits, ok):
            if not o:
                f, db = (SFX + 'Woosh.WAV', -10) if w >= .7 else (SFX + 'Mouse Click.WAV', -6)  # más bajo se pierde bajo la música
                b['efectos'].append({'archivo': f, 't': round(max(0, t - pico(ruta(f, base))), 3), 'db': db, 'relleno': True})
        json.dump(b, open(src, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
        print('  relleno añadido: se vuelve a mezclar')
        return -1
    return pct


if __name__ == '__main__':
    if sys.argv[1] in ('--comprobar', '--comprobar-y-rellenar'):
        pct = comprobar(sys.argv[2], sys.argv[1].endswith('rellenar'))
        sys.exit(4 if pct < 0 else 0 if pct >= 80 else 3)  # 4 = rellenó, hay que mezclar otra vez
    ajustar(sys.argv[1])
