#!/usr/bin/env bash
# Regenera os tokens a partir do export do Figma. Uso: scripts/tokens.sh [--check]
set -euo pipefail
cd "$(dirname "$0")/.."
exec node scripts/tokens/gen-tokens.mjs "${1:---write}"
