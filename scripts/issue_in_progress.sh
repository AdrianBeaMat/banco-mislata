#!/usr/bin/env bash
# Pasa un issue a la columna In Progress del tablero.
# Uso: scripts/issue_in_progress.sh <N>

source "$(dirname "${BASH_SOURCE[0]}")/issue_lib.sh"

[ $# -eq 1 ] || error "uso: scripts/issue_in_progress.sh <N>"
es_numero "$1" || error "'$1' no es un número de issue."

estado=$(gh issue view "$1" --json state -q '.state') || error "no existe el issue #$1."
[ "$estado" = "OPEN" ] || error "el issue #$1 está cerrado."

mover_issue "$1" "In Progress"

echo "Issue #$1 en In Progress."
