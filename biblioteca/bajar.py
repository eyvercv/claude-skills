"""Descarga la biblioteca: cada repositorio en su commit fijado, solo las carpetas de skills, y rehace INDICE.md.

python -I bajar.py            todo
python -I bajar.py ecc apple  solo esas carpetas (el índice conserva las demás)

Para actualizar una, cambia su commit aquí, lee qué cambió y vuelve a ejecutarlo.
"""
import os, re, shutil, subprocess, sys, tempfile, time

AQUI = os.path.dirname(os.path.abspath(__file__))
REPOS = [  # carpeta, repositorio, commit, licencia, [(origen, destino)]
    ('superpowers', 'obra/superpowers', '522986dabe61efd8bee711a6ffe30df679cf6195', 'MIT',
     [('skills', 'skills')]),
    ('mattpocock', 'mattpocock/skills', '349eb107553f051004ac8fb48323ba4e0e804193', 'MIT',
     [('skills', 'skills')]),
    ('ecc', 'affaan-m/ECC', '5c9d7b2f71b99dfc99c86f7a1cca25ac32156ff9', 'MIT',
     [('skills', 'skills')]),
    ('apple', 'rshankras/claude-code-apple-skills', 'b0ae414a3765452a7f16760f740e30b862ff7f30', 'MIT',
     [('skills', 'skills')]),
    ('hyperframes', 'heygen-com/hyperframes', 'e016f899da3beb8c3ab10fb436b242cf1fbfaa01', 'Apache-2.0',
     [('skills', 'skills'), ('.claude/skills', 'internas')]),
    ('herk-edit-kit', 'nateherkai/herk-edit-kit', '10511e5af86fc47756ea89803b397422e2d89284', 'MIT',
     [('.claude/skills', 'skills'), ('docs', 'docs'), ('licenses', 'licenses')]),
    ('video-shotcraft', 'Vincentwei1021/video-shotcraft', '94b137823f3ecc727b72b15bab47877f99f4d2b2', 'Apache-2.0',
     [('SKILL.md', 'SKILL.md'), ('references', 'references'), ('template', 'template')]),
    ('openfilm', 'openfilm/openfilm', '8c509d6441ac461ea37a049705600dd2296e7309', 'MIT',
     [('skills', 'skills'), ('plugins/film/skills/film', 'skills/film'), ('plugins/cut/skills/cut', 'skills/cut'), ('plugins/media/skills/media', 'skills/media'), ('plugins/canvas/skills/canvas', 'skills/canvas'), ('plugins/browser/skills/browser', 'skills/browser'), ('plugins/blender/skills/blender', 'skills/blender'), ('plugins/davinci-resolve/skills/davinci-resolve', 'skills/davinci-resolve')]),
    ('videos-opus', 'yihui-dev/awesome-opus5-5-videos', 'dcceee1701cd544a9a73b7d381543a73806d2c69', 'MIT',
     [('README.md', 'README.md')]),
    ('defending-code', 'anthropics/defending-code-reference-harness', 'd3bea6b5793b5f3d59a75ebe69a58efa88383145', 'Apache-2.0',
     [('.claude/skills', 'skills'), ('docs', 'docs')]),
    ('security-review', 'anthropics/claude-code-security-review', '0c6a49f1fa56a1d472575da86a94dbc1edb78eda', 'MIT',
     [('.claude/commands', 'commands'), ('docs', 'docs'), ('README.md', 'README.md')]),
    ('strix', 'usestrix/strix', '352d8da049f565b261fb0d9c90e52542358e51be', 'Apache-2.0',
     [('skills', 'skills')]),
    ('promptfoo', 'promptfoo/promptfoo', 'dbe6ad589809e413c476295c2cf910f733be9011', 'MIT',
     [('plugins/promptfoo/skills', 'skills')]),
    ('mobile-agent-testers', 'pierridotite/mobile-agent-testers', '9fdd7afba5a0a64a1547b6cfe3b638f8517c8f71', 'MIT',
     [('skills/mobile-agent-testers', '.')]),
    ('rust-anything', 'erkamyaman/rust-anything', 'f57b90b844c370835ce39470c5e1acc623cac78f', 'MIT',
     [('skills/rust-anything', '.')]),
    ('sculta', 'wrong-nebula/sculta', 'bdf85539a2b458ba50e2acd92ec8a15d3bbc048b', 'GPL-3.0',
     [('SKILL.md', 'SKILL.md')]),
    ('tastecode', 'Leonxlnx/tastecode', '43165920e68a9165b174cfa37a13d686329384b2', 'Apache-2.0',
     [('packages/default-skills/patches/design-taste-frontend', 'design-taste-frontend')]),
]


def git(*a, cwd=None):
    # GitHub corta conexiones a ratos: se reintenta antes de rendirse.
    for i in range(6):
        r = subprocess.run(['git', *a], cwd=cwd, capture_output=True, text=True, encoding='utf-8', errors='replace')
        if r.returncode == 0:
            return
        time.sleep(2 * (i + 1))
    sys.exit(f'git {a[0]} falló: {r.stderr.strip()[-300:]}')


def bajar(d, repo, commit, partes):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as t:
        git('init', '-q', cwd=t)
        git('config', 'core.longpaths', 'true', cwd=t)
        git('remote', 'add', 'origin', f'https://github.com/{repo}', cwd=t)
        patrones = [f'/{a}' for a, _ in partes] + ['/LICENSE*', '/LICENCE*', '/NOTICE*', '/COPYING*']
        git('sparse-checkout', 'set', '--no-cone', *patrones, cwd=t)
        git('fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', commit, cwd=t)
        git('checkout', '-q', 'FETCH_HEAD', cwd=t)
        nuevo = os.path.join(AQUI, d + '.nuevo')
        shutil.rmtree(nuevo, ignore_errors=True)
        os.makedirs(nuevo)
        for a, b in partes:
            o = os.path.join(t, a)
            if os.path.isdir(o):
                shutil.copytree(o, os.path.join(nuevo, b), dirs_exist_ok=True)
            else:
                shutil.copy2(o, os.path.join(nuevo, b))
        lic = [f for f in os.listdir(t) if re.match('LICEN[SC]E|NOTICE|COPYING', f, re.I) and os.path.isfile(os.path.join(t, f))]
        if not lic:
            sys.exit(f'{repo}: sin licencia en este commit, no se copia')
        for f in lic:
            shutil.copy2(os.path.join(t, f), nuevo)
    # La copia anterior solo se quita cuando la nueva está completa.
    shutil.rmtree(os.path.join(AQUI, d), ignore_errors=True)
    os.rename(nuevo, os.path.join(AQUI, d))


def descripcion(p):
    m = re.match(r'---\r?\n(.*?)\r?\n---', open(p, encoding='utf-8', errors='replace').read(), re.S)
    m = m and re.search(r'^description:[ \t]*(?:[>|][+-]?[ \t]*\r?\n)?(.*?)(?=^\S[\w-]*:|\Z)', m[1], re.S | re.M)
    d = re.sub(r'\s+', ' ', m[1]).strip().strip('"\'') if m else ''
    return d if len(d) <= 170 else d[:167].rsplit(' ', 1)[0] + '…'


def indice():
    out = ['# Índice de la biblioteca', '', 'Búscalo con Grep (descripciones en inglés); no lo leas entero. Cada línea: ruta y para qué sirve.', '']
    for d, *_ in REPOS:
        filas = []
        for base, _, fs in os.walk(os.path.join(AQUI, d)):
            for f in fs:
                if f == 'SKILL.md' or (f.endswith('.md') and os.path.basename(base) == 'commands'):
                    p = os.path.join(base, f)
                    filas.append(f"- `{os.path.relpath(p, AQUI).replace(os.sep, '/')}`: {descripcion(p)}")
        if filas:
            out += [f'## {d}', '', *sorted(filas), '']
    with open(os.path.join(AQUI, 'INDICE.md'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out))


if __name__ == '__main__':
    pedidos = set(sys.argv[1:])
    if malos := pedidos - {r[0] for r in REPOS}:
        sys.exit(f'No existe: {", ".join(sorted(malos))}')
    for d, repo, commit, _, partes in REPOS:
        if not pedidos or d in pedidos:
            print(d, flush=True)
            bajar(d, repo, commit, partes)
    indice()
