#!/usr/bin/env bash
# Prueba instalar.sh contra un repositorio local, con HOME temporal y sin instalar programas.
set -eu
aqui="$(cd "$(dirname "$0")" && pwd)"; T="$(mktemp -d)"; trap 'cmd //c rmdir /s /q "$(cygpath -w "$T")" 2>/dev/null || rm -rf "$T"' EXIT; cd "$T"
export GIT_AUTHOR_NAME=p GIT_AUTHOR_EMAIL=p@p GIT_COMMITTER_NAME=p GIT_COMMITTER_EMAIL=p@p SIN_PAQUETES=1 APPDATA="$T/appdata" XDG_CONFIG_HOME="$T/appdata"
ok() { if eval "$2"; then echo "ok    $1"; else echo "FALLA $1"; exit 1; fi; }
git init -q --bare -b main origen; git init -q -b main semilla; cd semilla
mkdir -p hooks skills/memoria/plantilla obsidian projects/C--Users-otro/memory
cp "$aqui/sincronizar.sh" hooks/; cp "$aqui/../memoria/plantilla/_indice.md" skills/memoria/plantilla/; cp "$aqui/../memoria/plantilla/_indice.md" obsidian/_indice.md
echo "- [x](x.md) — recuerdo" > projects/C--Users-otro/memory/MEMORY.md; echo '{}' > settings.json
printf '/*\n!/.gitignore\n!/settings.json\n!/hooks/\n!/skills/\n!/obsidian/\n!/projects/\n/projects/*\n!/projects/C--Users-otro/\n' > .gitignore
git add -A; git commit -qm semilla; git push -q "$T/origen" main; cd ..
mkdir -p casa/.claude; echo '{"viejo":1}' > casa/.claude/settings.json; echo secreto > casa/.claude/.credentials.json
corre() { HOME="$T/casa" CLAUDE_REPO_URL="$T/origen" bash "$aqui/instalar.sh" "$1" > salida.txt 2>&1 || { cat salida.txt; return 1; }; }
corre basico; C="$T/casa/.claude"
ok "basico: baja la configuración" '[ "$(cat $C/settings.json)" = "{}" ] && [ -f $C/hooks/sincronizar.sh ]'
ok "basico: guarda los ajustes que había" 'grep -q viejo $C/backups/antes-de-instalar-*/settings.json && [ -f $C/.credentials.json ]'
ok "basico: sin la memoria guardada" '[ ! -e $C/obsidian ] && [ ! -e $C/projects ] && [ -f $C/obsidian-local/_indice.md ]'
ok "basico: nombre del equipo" '[ -s $C/dispositivo ] && grep -q "Listo: modo basico" salida.txt'
ok "basico: no toca Codex" '[ ! -e $T/casa/.codex ]'
corre completo
ok "completo: instrucciones para Codex y Antigravity" 'grep -q "editado_por: codex" $T/casa/.codex/AGENTS.md && grep -q antigravity $T/casa/.gemini/GEMINI.md && [ -d $T/casa/.agents/skills/memoria ]'
ok "completo: anota lo que falta" 'grep -q real-sfx $C/pendiente.txt'
echo "mío" > $T/casa/.codex/AGENTS.md; corre todo
ok "todo: no pisa unas instrucciones ajenas" '[ "$(cat $T/casa/.codex/AGENTS.md)" = mío ]'
ok "todo: trae la memoria" '[ -f $C/obsidian/_indice.md ] && [ -f $C/projects/C--Users-otro/memory/MEMORY.md ]'
slug="$(cd $T/casa && pwd -W | sed "s#[^A-Za-z0-9]#-#g")"
ok "todo: enlaza la memoria automática a esta carpeta de usuario" 'grep -q recuerdo "$C/projects/$slug/memory/MEMORY.md"'
ok "todo: registra la bóveda en Obsidian" 'grep -q obsidian "$T/appdata/obsidian/obsidian.json"'
ok "todo: el índice se muestra al iniciar" 'CLAUDE_SYNC_DIR=$C bash $C/hooks/sincronizar.sh inicio | grep -q "/obsidian$"'
ok "nada privado sube" '! git -C origen ls-tree -r --name-only main | grep -qE "credentials|dispositivo|pendiente|local|backups"'
corre todo
ok "se puede repetir" 'grep -q "Listo: modo todo" salida.txt'
echo "Todo bien"
