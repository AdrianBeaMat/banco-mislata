#!/usr/bin/env bash
# Crea un issue en GitHub, con su etiqueta, y lo deja en la columna Todo del tablero.
# Uso: scripts/issue_create.sh "<título>" "<descripción>" [feature|bug]
# Escribe en la última línea el número del issue creado.

source "$(dirname "${BASH_SOURCE[0]}")/issue_lib.sh"

[ $# -ge 2 ] && [ $# -le 3 ] \
  || error 'uso: scripts/issue_create.sh "<título>" "<descripción>" [feature|bug]'

titulo="$1"
descripcion="$2"
etiqueta="${3:-feature}"

[ -n "$titulo" ] || error "el título no puede estar vacío."
[ "$etiqueta" = "feature" ] || [ "$etiqueta" = "bug" ] \
  || error "la etiqueta tiene que ser feature o bug, no '$etiqueta'."

url=$(gh issue create --title "$titulo" --body "$descripcion" --label "$etiqueta")
numero="${url##*/}"

mover_issue "$numero" "Todo"

echo "Issue #$numero creado en Todo: $url"
echo "$numero"
