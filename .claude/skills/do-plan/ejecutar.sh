#!/usr/bin/env bash
# Lanza un script de Python de esta carpeta con el Python que haya en el ordenador.
# Uso: ejecutar.sh planes.py hojas
# En Windows, python3 suele ser un acceso directo a la Microsoft Store que no
# ejecuta nada: por eso se prueba cada uno antes de usarlo.
export PYTHONUTF8=1 PYTHONDONTWRITEBYTECODE=1
aqui="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
script="$1"; shift
for py in python3 python; do
    if "$py" -c 'import sys; sys.exit(sys.version_info < (3, 8))' >/dev/null 2>&1 </dev/null; then
        exec "$py" "$aqui/$script" "$@"
    fi
done
echo "Falta Python 3.8 o posterior" >&2
exit 1
