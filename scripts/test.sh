#!/usr/bin/env bash
# Roda os testes. Uso: scripts/test.sh [--e2e] [--watch] [--filter <padrão>]
#   sem flag: unitários (Vitest) · --e2e: Playwright contra o servidor buildado
set -euo pipefail
cd "$(dirname "$0")/.."

E2E=0; WATCH=0; FILTER=""
while [[ $# -gt 0 ]]; do case "$1" in
  --e2e) E2E=1 ;;
  --watch) WATCH=1 ;;
  --filter) FILTER="$2"; shift ;;
  *) echo "arg desconhecido: $1" >&2; exit 2 ;;
esac; shift; done

if [[ $E2E -eq 1 ]]; then
  npx astro build >/dev/null
  exec npx playwright test ${FILTER:+-g "$FILTER"}
fi
if [[ $WATCH -eq 1 ]]; then
  exec npx vitest ${FILTER:+-t "$FILTER"}
fi
exec npx vitest run ${FILTER:+-t "$FILTER"}
