#!/usr/bin/env bash
# Simula GitHub y dos equipos en una carpeta temporal. Uso: bash probar-sincronizar.sh sincronizar.sh ../memoria/plantilla/_indice.md
set -eu
guion="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"; plantilla="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT; cd "$T"
export GIT_AUTHOR_NAME=p GIT_AUTHOR_EMAIL=p@p GIT_COMMITTER_NAME=p GIT_COMMITTER_EMAIL=p@p
ok() { if eval "$2"; then echo "ok    $1"; else echo "FALLA $1"; exit 1; fi; }
sube() { CLAUDE_SYNC_DIR="$T/$1" bash "$guion" ${2:-}; }
git init -q --bare -b main origen
git init -q -b main A; cd A
mkdir -p obsidian skills/memoria/plantilla; cp "$plantilla" skills/memoria/plantilla/; cp "$plantilla" obsidian/_indice.md
printf '/*\n!/.gitignore\n!/.gitattributes\n!/skills/\n!/obsidian/\n!/conflictos/\n!/ajustes\n' > .gitignore
printf '* -text\nobsidian/_indice.md merge=union\n' > .gitattributes
echo 1 > ajustes; echo nota > 'obsidian/Niño.md'; echo "Equipo A" > dispositivo
git remote add origin "$T/origen"; git add .gitignore; git commit -qm inicial; git push -q origin main; cd ..
sube A
ok "sube con el nombre del equipo" '[[ "$(git -C origen log -1 --format=%s)" == "[Equipo A] Sincroniza"* ]]'
ok "no sube el archivo del nombre" '! git -C origen ls-tree -r --name-only main | grep -q dispositivo'
git clone -q origen B; echo "Equipo B" > B/dispositivo
echo 2 > A/ajustes; sube A; sube B inicio > s
ok "baja al iniciar e imprime el índice" '[ "$(cat B/ajustes)" = 2 ] && grep -q "# Índice" s && grep -q "/B/obsidian$" s'
echo deA > A/ajustes; echo "- A" >> A/obsidian/_indice.md; sube A
echo deB > B/ajustes; echo "- B" >> B/obsidian/_indice.md; sube B
ok "conflicto: gana lo local y se guarda lo otro" '[ "$(cat B/ajustes)" = deB ] && [ "$(cat B/conflictos/*/ajustes)" = deA ]'
ok "el índice conserva las dos líneas" 'grep -q -- "- A" B/obsidian/_indice.md && grep -q -- "- B" B/obsidian/_indice.md'
sube A inicio > s
ok "el otro equipo recibe la unión y el aviso" '[ "$(cat A/ajustes)" = deB ] && grep -q "versiones de otro equipo" s'
rm 'A/obsidian/Niño.md'; sube A; echo mas >> 'B/obsidian/Niño.md'; sube B
ok "borrado contra cambiado: se conserva" 'grep -q mas "B/obsidian/Niño.md" && sube A && [ -f "A/obsidian/Niño.md" ]'
rm -rf A/obsidian; sube A
ok "bóveda borrada por accidente: vuelve" '[ -f A/obsidian/_indice.md ]'
printf 'ghp_%s\n' "$(printf 'a%.0s' {1..36})" > A/ajustes; sube A > s
ok "una clave no se sube" 'grep -q clave s && [ "$(git -C origen show main:ajustes)" = deB ]'
git clone -q --no-checkout origen C; cd C; printf '/*\n!/obsidian/\n' | git sparse-checkout set --no-cone --stdin; git checkout -q; cd ..; echo "Equipo C" > C/dispositivo
sube C inicio > s
ok "equipo sin memoria: crea la suya vacía" '[ ! -d C/obsidian ] && [ -d C/obsidian-local/Errores ] && grep -q "obsidian-local" s'
echo x > C/obsidian-local/Errores/x.md; echo deC > C/ajustes; sube C
ok "equipo sin memoria: sube ajustes, no notas, ni borra las tuyas" '[ "$(git -C origen show main:ajustes)" = deC ] && git -C origen cat-file -e main:obsidian/_indice.md && ! git -C origen ls-tree -r --name-only main | grep -q local'
touch B/.git/index.lock; touch -t 202001010000 B/.git/index.lock; echo otra > B/obsidian/otra.md; 
if command -v pgrep >/dev/null || ! tasklist 2>/dev/null | grep -qi '^git\.exe'; then sube B; ok "candado huérfano: se recupera" 'git -C origen cat-file -e main:obsidian/otra.md'; fi
git -C B remote set-url origin "$T/nada"; echo off > B/obsidian/off.md; sube B > s
ok "sin conexión: avisa y guarda" 'grep -q "sin conexión" s && git -C B cat-file -e HEAD:obsidian/off.md'
echo "Todo bien"
