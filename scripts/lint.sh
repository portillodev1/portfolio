#!/usr/bin/env bash
# Lint + formatação. Uso: scripts/lint.sh [--fix]
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ "${1:-}" == "--fix" ]]; then
  npx eslint . --fix
  npx prettier --write . --log-level warn
else
  npx eslint . --max-warnings 0
  npx prettier --check .
fi
