#!/usr/bin/env bash
# Instala Claude Code y la configuración guardada en tu repositorio privado de GitHub.
#   curl -fsSL https://raw.githubusercontent.com/eyvercv/claude-skills/main/instalar/instalar.sh | bash -s -- todo
# Modos:
#   basico    Claude Code, Git, GitHub CLI y la configuración (skills, hooks, agentes, ajustes). Empieza una memoria vacía.
#   completo  lo anterior, las herramientas que piden las skills e instrucciones para Codex y Antigravity.
#   todo      lo anterior, Obsidian y la memoria guardada.
# En Windows se usa instalar.ps1, que instala los programas y llama a este.
set -u
modo="${1:-${MODO:-basico}}"
case "$modo" in basico|completo|todo) ;; *) echo "Modo desconocido: $modo. Usa basico, completo o todo."; exit 1 ;; esac
repo="${CLAUDE_REPO:-eyvercv/.claude}"
url="${CLAUDE_REPO_URL:-https://github.com/$repo.git}"
dir="${CLAUDE_DIR:-$HOME/.claude}"
pend=()
falta() { pend+=("$1"); }
tiene() { command -v "$1" >/dev/null 2>&1; }
paso() { printf '\n== %s\n' "$1"; }
windows=; case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) windows=1 ;; esac
[ "$modo" = basico ] || completo=1

# Mac y Linux. En Windows los programas ya los puso instalar.ps1.
pkg() {  # <nombre en brew> <nombre en apt, dnf y pacman> [--cask]
  if [ -n "$windows" ] || [ -n "${SIN_PAQUETES:-}" ]; then return 0; fi
  if tiene brew; then brew install ${3:-} "$1"
  elif tiene apt-get; then sudo apt-get install -y "$2"
  elif tiene dnf; then sudo dnf install -y "$2"
  elif tiene pacman; then sudo pacman -S --noconfirm "$2"
  else return 1; fi
}
enlazar() {  # <destino> <enlace>: una carpeta visible en dos sitios
  if [ -n "$windows" ]; then MSYS_NO_PATHCONV=1 cmd /c mklink /J "$(cygpath -w "$2")" "$(cygpath -w "$1")" >/dev/null
  else ln -s "$1" "$2"; fi
}

paso "Programas básicos"
tiene git || pkg git git || falta "Instala Git: https://git-scm.com"
tiene gh || pkg gh gh || falta "Instala GitHub CLI: https://cli.github.com"
if ! tiene claude && [ -z "$windows" ] && [ -z "${SIN_PAQUETES:-}" ]; then
  curl -fsSL https://claude.ai/install.sh | bash
  export PATH="$HOME/.local/bin:$PATH"
fi
tiene claude && echo "Claude Code: $(claude --version 2>/dev/null)" || falta "Instala Claude Code: https://claude.ai/install.sh"
tiene git || { printf 'Sin Git no se puede seguir.\n'; exit 1; }

if [[ "$url" == https://github.com/* ]]; then
  if ! gh auth status >/dev/null 2>&1 && [ -r /dev/tty ]; then
    echo "Inicia sesión en GitHub para leer $repo:"
    gh auth login -h github.com -p https -w </dev/tty
  fi
  gh auth setup-git >/dev/null 2>&1
fi

paso "Configuración desde $repo"
mkdir -p "$dir" && cd "$dir" || exit 1
if [ ! -d .git ]; then
  git init -q -b main && git remote add origin "$url"
  git fetch -q origin main || { echo "No se pudo leer $repo. ¿Iniciaste sesión en GitHub con la cuenta dueña?"; rm -rf .git; exit 1; }
  respaldo="backups/antes-de-instalar-$(date +%Y%m%d-%H%M%S)"
  for f in settings.json CLAUDE.md keybindings.json; do
    [ -f "$f" ] && mkdir -p "$respaldo" && cp "$f" "$respaldo/"
  done
  [ -d "$respaldo" ] && echo "Tus ajustes anteriores quedan en $dir/$respaldo"
  nuevo=1
fi
# Sin la memoria guardada, salvo en modo todo. Patrones por stdin: Git Bash cambia los argumentos que empiezan por /.
if [ "$modo" = todo ]; then git sparse-checkout disable 2>/dev/null
else printf '/*\n!/obsidian/\n!/projects/\n' | git sparse-checkout set --no-cone --stdin; fi
if [ -n "${nuevo:-}" ]; then
  git checkout -q -f -B main origin/main && git branch -q -u origin/main
fi
if [ -z "$(git config user.name)" ] && tiene gh && gh auth status >/dev/null 2>&1; then
  yo="$(gh api user -q .login)"; id="$(gh api user -q .id)"
  git config user.name "$yo"; git config user.email "$id+$yo@users.noreply.github.com"
fi

if [ "$modo" = todo ]; then
  # La memoria automática de Claude depende de la carpeta de usuario; aquí se enlaza la guardada.
  origen="$(git ls-files projects | grep -m1 '/memory/' | cut -d/ -f2)"
  slug="$(cd ~ && { pwd -W 2>/dev/null || pwd; } | sed 's#[^A-Za-z0-9]#-#g')"
  if [ -n "$origen" ] && [ "$slug" != "$origen" ] && [ ! -e "projects/$slug/memory" ]; then
    mkdir -p "projects/$slug" && enlazar "$dir/projects/$origen/memory" "projects/$slug/memory"
  fi
fi

if [ -n "${completo:-}" ]; then
  paso "Herramientas de las skills"
  tiene node || pkg node nodejs || falta "Instala Node.js 22 o más: https://nodejs.org"
  tiene ffmpeg || pkg ffmpeg ffmpeg || falta "Instala ffmpeg: https://ffmpeg.org"
  py="$(command -v python3 || command -v python)"
  [ -n "$py" ] || { pkg python python3 && py="$(command -v python3)"; } || falta "Instala Python 3.10 o más: https://python.org"
  if [ -z "${SIN_PAQUETES:-}" ]; then
    pipi() { "$py" -m pip install -q --user -U "$@" 2>/dev/null || "$py" -m pip install -q --user -U --break-system-packages "$@"; }
    [ -n "$py" ] && { pipi yt-dlp gallery-dl numpy scipy pillow opencv-python-headless skia-python uharfbuzz || falta "Paquetes de Python de videos y descargar: $py -m pip install --user yt-dlp gallery-dl numpy scipy pillow opencv-python-headless skia-python uharfbuzz"; }
    if [ -n "$py" ] && ! "$py" -c 'import earshot' 2>/dev/null; then
      echo "earshot (escuchar y crear sonidos; descarga grande)..."
      pipi "earshot[listen,mcp] @ git+https://github.com/Leonxlnx/earshot" || falta "earshot: $py -m pip install --user \"earshot[listen,mcp] @ git+https://github.com/Leonxlnx/earshot\""
    fi
    if tiene claude && [ -n "$py" ] && "$py" -c 'import earshot' 2>/dev/null && ! claude mcp get earshot >/dev/null 2>&1; then
      claude mcp add -s user earshot -- "$py" -m earshot mcp >/dev/null || falta "Registra earshot: claude mcp add -s user earshot -- $py -m earshot mcp"
    fi
    if tiene npm; then
      for d in skills/reanimate/scripts skills/real-sfx/vendor; do
        [ -f "$d/package.json" ] && [ ! -d "$d/node_modules" ] && { (cd "$d" && npm install --silent) || falta "npm install en $dir/$d"; }
      done
    fi
    if [ -z "$windows" ] && ! ls /Applications/Google\ Chrome.app >/dev/null 2>&1 && ! tiene google-chrome && ! tiene chromium; then
      pkg google-chrome chromium --cask || falta "Instala Chrome (videos, reanimate y adaptar-cv lo usan)"
    fi
  fi
  [ -f "$HOME/.config/real-sfx/config.json" ] || falta "real-sfx: falta tu biblioteca de sonidos; prepárala con python $dir/skills/real-sfx/scripts/setup.py --help y apunta REAL_SFX_CONFIG a su config.json"

  paso "Codex y Antigravity"
  [ -e "$HOME/.agents/skills" ] || { mkdir -p "$HOME/.agents" && enlazar "$dir/skills" "$HOME/.agents/skills"; }
  for f in .codex/AGENTS.md:codex .gemini/GEMINI.md:antigravity; do
    archivo="$HOME/${f%%:*}"; firma="${f##*:}"
    if [ ! -f "$archivo" ] || grep -q 'Configuración compartida con Claude Code' "$archivo"; then
      mkdir -p "$(dirname "$archivo")"
      cat > "$archivo" <<EOF
# Configuración compartida con Claude Code

Este equipo tiene una sola configuración para todas las IA, en \`~/.claude\`. Aquí solo se enlaza.

Al empezar cada conversación, sin anunciarlo, lee completos (UTF-8):

1. \`~/.claude/CLAUDE.md\`: instrucciones del usuario. Síguelas como si estuvieran escritas aquí.
2. \`~/.claude/obsidian/_indice.md\` (o \`~/.claude/obsidian-local/_indice.md\` si no existe): índice de la memoria. Abre solo las notas que toquen la tarea.
3. \`~/.claude/obsidian/AGENTS.md\`, si existe: cómo leer, modificar y firmar notas.
4. \`~/.claude/plugins/marketplaces/ponytail/skills/ponytail/SKILL.md\`, si existe: modo de trabajo al programar, nivel \`full\`.

Las skills están en \`~/.agents/skills\`, enlace a \`~/.claude/skills\`. Elige la que toque por su \`description:\` y lee su \`SKILL.md\` entero. Los agentes están en \`~/.claude/agents/\`. Si una instrucción nombra una herramienta de Claude Code que no tienes, usa tu equivalente. No toques \`~/.claude/skills/synced\` ni \`~/.claude/plugins\`.

Después de cambiar algo en \`~/.claude\`, ejecuta \`bash ~/.claude/hooks/sincronizar.sh\` para subirlo. En las notas que cambies pon \`editado_por: $firma\` y la fecha en \`editado\`.
EOF
    fi
  done
  tiene codex && { codex login status >/dev/null 2>&1 || falta "Inicia sesión en Codex: codex login"; }
fi

if [ "$modo" = todo ]; then
  paso "Obsidian"
  if [ -z "$windows" ] && [ -z "${SIN_PAQUETES:-}" ] && [ ! -d /Applications/Obsidian.app ] && ! tiene obsidian; then
    if tiene brew; then brew install --cask obsidian; elif tiene flatpak; then flatpak install -y flathub md.obsidian.Obsidian; else false; fi || falta "Instala Obsidian: https://obsidian.md"
  fi
  case "$(uname -s)" in
    Darwin) conf="$HOME/Library/Application Support/obsidian" ;;
    MINGW*|MSYS*|CYGWIN*) conf="${APPDATA:-$HOME/AppData/Roaming}/obsidian" ;;
    *) conf="${XDG_CONFIG_HOME:-$HOME/.config}/obsidian" ;;
  esac
  boveda="$dir/obsidian"; [ -n "$windows" ] && boveda="$(cygpath -w "$boveda" | sed 's#\\#\\\\#g')"
  if [ ! -f "$conf/obsidian.json" ]; then
    mkdir -p "$conf" && printf '{"vaults":{"claude":{"path":"%s","ts":%s000,"open":true}}}\n' "$boveda" "$(date +%s)" > "$conf/obsidian.json"
  elif ! grep -qF "$boveda" "$conf/obsidian.json"; then
    falta "Obsidian: abre como bóveda la carpeta $dir/obsidian"
  fi
fi

paso "Primera sincronización"
CLAUDE_SYNC_DIR="$dir" bash "$dir/hooks/sincronizar.sh" inicio | grep '^Bóveda: '
tiene claude && { claude auth status >/dev/null 2>&1 || falta "Inicia sesión en Claude Code: ejecuta claude"; }
gh auth status >/dev/null 2>&1 || falta "Inicia sesión en GitHub: gh auth login (sin eso la configuración no se sincroniza)"
grep -rqs ELEVENLABS_API_KEY "$dir/settings.json" || [ -n "${ELEVENLABS_API_KEY:-}" ] || falta "voces: falta ELEVENLABS_API_KEY como variable de entorno; sin ella solo entrega guiones"

if [ ${#pend[@]} -gt 0 ]; then printf -- '- %s\n' "${pend[@]}" > "$dir/pendiente.txt"; else rm -f "$dir/pendiente.txt"; fi
paso "Listo: modo $modo en $(head -1 "$dir/dispositivo" 2>/dev/null)"
echo "Los commits de este equipo llevan ese nombre; cámbialo en $dir/dispositivo si quieres otro."
if [ ${#pend[@]} -gt 0 ]; then
  echo "Falta hacer a mano (Claude te lo recordará al abrir una sesión):"; printf '  - %s\n' "${pend[@]}"
fi
