#!/usr/bin/env bash
# Funciones comunes de los scripts de issues. No se ejecuta solo: lo cargan
# issue_create.sh, issue_in_progress.sh e issue_close.sh con `source`.
# Necesita gh autenticado con el permiso `project` (gh auth refresh -s project).

set -euo pipefail

# Todos los scripts trabajan desde la raíz del repositorio, se lancen desde donde se lancen.
cd "$(dirname "${BASH_SOURCE[0]}")/.."

error() {
  echo "ERROR: $*" >&2
  exit 1
}

command -v gh >/dev/null 2>&1 || error "no está instalado gh (GitHub CLI)."

# Deja en OWNER y PROYECTO el dueño y el número del único Project vinculado al repositorio.
cargar_proyecto() {
  OWNER=$(gh repo view --json owner -q '.owner.login') \
    || error "gh no encuentra el repositorio de GitHub de esta carpeta."
  local numeros
  numeros=$(gh repo view --json projectsV2 -q '(.projectsV2.Nodes // .projectsV2.nodes // [])[].number')
  local cuantos
  cuantos=$(printf '%s\n' "$numeros" | grep -c '[0-9]' || true)
  [ "$cuantos" -eq 1 ] \
    || error "el repositorio tiene que tener un único Project vinculado y tiene $cuantos."
  PROYECTO="$numeros"
}

# mover_issue <N> <estado>: mete el issue en el Project (si ya está, no lo duplica)
# y pone su columna Status a <estado> (Todo, In Progress o Done).
mover_issue() {
  local numero="$1" estado="$2" url
  url=$(gh issue view "$numero" --json url -q '.url') || error "no existe el issue #$numero."
  cargar_proyecto
  gh project item-add "$PROYECTO" --owner "$OWNER" --url "$url" >/dev/null
  gh project item-edit "$PROYECTO" --owner "$OWNER" --url "$url" --field "Status" --value "$estado" >/dev/null
}

# es_numero <valor>: falla si <valor> no es un número entero positivo.
es_numero() {
  [[ "$1" =~ ^[1-9][0-9]*$ ]]
}
