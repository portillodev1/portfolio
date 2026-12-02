#!/usr/bin/env bash
# Build de produção. Saída: dist/ (rode com 'node dist/server/entry.mjs').
set -euo pipefail
cd "$(dirname "$0")/.."
npx astro build
