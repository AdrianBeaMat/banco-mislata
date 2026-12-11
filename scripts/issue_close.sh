#!/usr/bin/env bash
# Pasa un issue a la columna Done del tablero y lo cierra.
# Uso: scripts/issue_close.sh <N>

source "$(dirname "${BASH_SOURCE[0]}")/issue_lib.sh"

[ $# -eq 1 ] || error "uso: scripts/issue_close.sh <N>"
es_numero "$1" || error "'$1' no es un número de issue."

gh issue view "$1" --json number >/dev/null 2>&1 || error "no existe el issue #$1."

mover_issue "$1" "Done"
estado=$(gh issue view "$1" --json state -q '.state')
if [ "$estado" = "OPEN" ]; then
  gh issue close "$1" >/dev/null
fi

echo "Issue #$1 cerrado y en Done."
