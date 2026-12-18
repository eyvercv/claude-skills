#!/usr/bin/env bash
# Sincroniza ~/.claude con su repositorio privado de GitHub, en ambos sentidos.
#   inicio  (hook SessionStart): baja lo nuevo e imprime el índice de la memoria
#   sin nada (hooks Stop y SessionEnd): sube lo cambiado
cd "${CLAUDE_SYNC_DIR:-$HOME/.claude}" || exit 0
export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never GIT_EDITOR=true GIT_HTTP_LOW_SPEED_LIMIT=1000 GIT_HTTP_LOW_SPEED_TIME=15
modo="${1:-}"

aviso() {
  if [ "$modo" = inicio ]; then printf 'Aviso para el usuario, copia de .claude: %s\n' "$1"
  else printf '{"systemMessage":"Copia de .claude: %s"}\n' "$1"; fi
  exit 0
}

# Modelo exacto del equipo. Se averigua una vez y queda en ~/.claude/dispositivo, que no se sube y se puede editar.
dispositivo() {
  if [ ! -s dispositivo ]; then
    case "$(uname -s)" in
      MINGW*|MSYS*) powershell.exe -NoProfile -Command '$c=Get-CimInstance Win32_ComputerSystem; $m=$c.Model; if ($c.Manufacturer -match "LENOVO") { $m=(Get-CimInstance Win32_ComputerSystemProduct).Version }; $f=($c.Manufacturer -split " ")[0]; if ($m -notlike "$f*") { $m="$f $m" }; $m' ;;
      Darwin) sysctl -n hw.model ;;
      *) cat /sys/devices/virtual/dmi/id/product_name 2>/dev/null ;;
    esac 2>/dev/null | tr -d '\r"\\[]' | sed 's/^ *//; s/ *$//' | head -1 > dispositivo
    [ -s dispositivo ] || hostname > dispositivo
  fi
  head -1 dispositivo
}

git_vivo() {
  case "$(uname -s)" in
    MINGW*|MSYS*) tasklist 2>/dev/null | grep -qi '^git\.exe' ;;
    *) pgrep -x git >/dev/null ;;
  esac
}

# Deja en su sitio lo de este equipo y guarda la versión del otro en conflictos/, para no perder ninguna.
resolver() {
  local copia="conflictos/$(date +%Y-%m-%d-%H%M%S)" f lista
  lista="$(git -c core.quotePath=false diff --name-only --diff-filter=U)"
  [ -n "$lista" ] || return 1
  while IFS= read -r f; do
    if ! git cat-file -e ":2:$f" 2>/dev/null; then git checkout -q --theirs -- "$f"   # aquí se borró, allá se cambió
    else
      if git cat-file -e ":3:$f" 2>/dev/null; then
        mkdir -p "$copia/$(dirname "$f")"; git show ":3:$f" > "$copia/$f"
      fi
      git checkout -q --ours -- "$f"
    fi
    git add -- "$f"
  done <<< "$lista"
  [ -d "$copia" ] && git add -- "$copia"
  git commit -qm "[$equipo] Une cambios de otro equipo, con conflictos guardados"
}

sincronizar() {
  # Una sesión a la vez. Un candado de más de 10 minutos es de un hook que se cortó.
  find .git/sincronizar.lock -maxdepth 0 -mmin +10 -exec rmdir {} \; 2>/dev/null
  mkdir .git/sincronizar.lock 2>/dev/null || exit 0
  trap 'rmdir .git/sincronizar.lock' EXIT
  if [ -n "$(find .git/index.lock -mmin +15 2>/dev/null)" ] && ! git_vivo; then rm -f .git/index.lock; fi
  equipo="$(dispositivo)"
  [ -f .git/MERGE_HEAD ] && { resolver || aviso 'hay una unión a medias en ~/.claude; no se sincroniza hasta terminarla.'; }

  # Si la bóveda desaparece de golpe es un accidente, no un cambio: se recupera.
  [ -f obsidian/_indice.md ] || git checkout -q -- obsidian 2>/dev/null

  git add -A 2>/dev/null || exit 0
  if ! git diff --cached --quiet; then
    claves='\b(AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}|xkeysib-[a-z0-9]{20,}|APP_USR-[0-9]{6,}|sk-[A-Za-z0-9_-]{30,}|sk_[a-z0-9]{40,})|BEGIN [A-Z ]*PRIVATE KEY-'
    if git diff --cached -U0 --no-color | grep -aE '^\+' | grep -qaE "$claves"; then
      git reset -q; aviso 'no se subió, un archivo nuevo parece llevar una clave.'
    fi
    git commit -qm "[$equipo] Sincroniza $(git -c core.quotePath=false diff --cached --name-only | cut -d/ -f1-2 | sort -u | head -3 | paste -sd, - | sed 's/,/, /g')" || aviso 'falló el commit.'
  fi

  for _ in 1 2; do
    git fetch -q origin main 2>/dev/null || { [ "$modo" = inicio ] && exit 0; aviso 'sin conexión con GitHub; se reintenta en la próxima respuesta.'; }
    if ! git merge-base --is-ancestor origin/main HEAD; then
      if ! git merge -q --no-edit -m "[$equipo] Une cambios de otro equipo" origin/main >/dev/null 2>&1; then
        resolver || { git merge --abort 2>/dev/null; aviso 'no se pudieron unir los cambios de otro equipo; no se perdió nada.'; }
      fi
    fi
    [ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] && exit 0
    git push -q origin HEAD:main 2>/dev/null && exit 0
  done
  git fetch -q origin main 2>/dev/null   # a veces la subida llega y solo se corta la respuesta
  git merge-base --is-ancestor HEAD origin/main || aviso 'falló la subida; se reintenta en la próxima respuesta.'
}

[ -d .git ] && ( sincronizar )
[ "$modo" = inicio ] || exit 0

# Memoria: la bóveda sincronizada o, en un equipo sin ella, una propia que empieza vacía y no se sube.
boveda=obsidian
if [ ! -d obsidian ]; then
  boveda=obsidian-local
  if [ ! -f "$boveda/_indice.md" ]; then
    mkdir -p "$boveda"/{Errores,Decisiones,Patrones,Tentativas,Proyectos,Tecnologías,Sesiones}
    cp skills/memoria/plantilla/_indice.md "$boveda/_indice.md"
  fi
fi
echo "Bóveda: $PWD/$boveda"
[ -d conflictos ] && [ -n "$(ls -A conflictos)" ] && echo "Hay versiones de otro equipo en $PWD/conflictos: une cada una con su archivo, borra la copia y díselo al usuario."
[ -s pendiente.txt ] && { echo "Pendiente en este equipo (díselo al usuario una vez y quita cada línea de pendiente.txt cuando esté hecha):"; cat pendiente.txt; }
cat "$boveda/_indice.md"
