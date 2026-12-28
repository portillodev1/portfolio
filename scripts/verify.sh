#!/usr/bin/env bash
# Sensores computacionais do repo (eval gates). Uso: scripts/verify.sh [quick|full]
#   quick: tipos, lint, formatação, drift de tokens, cores/curvas literais e testes unitários
#   full:  quick + build da Vercel conferido + build Node + e2e (Playwright)
# Sai 0 só se tudo passar. A primeira falha para e diz o que fazer.
set -euo pipefail
cd "$(dirname "$0")/.."
source scripts/lib/gate.sh

mode="${1:-quick}"
if [[ "$mode" != "quick" && "$mode" != "full" ]]; then
  echo "uso: scripts/verify.sh [quick|full]" >&2
  exit 2
fi

[[ -d node_modules ]] || fail deps "rode 'npm ci' antes do gate."

run_step types "corrija os erros de tipo acima (arquivo:linha)." npx astro check --minimumSeverity warning
run_step lint "corrija as regras acima ou rode 'scripts/lint.sh --fix'." npx eslint . --max-warnings 0
run_step format "rode 'scripts/lint.sh --fix' e confira o diff." npx prettier --check .
run_step tokens "rode 'scripts/tokens.sh' (tokens.css é gerado do Figma; não edite à mão)." scripts/tokens.sh --check
run_step design "troque a cor ou curva literal pelo token de src/styles/tokens.css." node scripts/design/check-design.mjs
run_step unit "um teste falhou; corrija o código, não o teste (rules/tests.md)." npx vitest run

if [[ "$mode" == "full" ]]; then
  # Antes do build Node: os dois escrevem em dist/, e o e2e usa o do Node.
  run_step vercel-build "o build da Vercel falhou; leia o erro acima." env VERCEL=1 npx astro build
  run_step vercel "a Home ou a API daria 404 na Vercel; veja a linha acima (ADR-0005)." node scripts/deploy/check-vercel-output.mjs
  run_step build "o build falhou; leia o erro acima (conteúdo inválido aparece com o caminho do campo)." npx astro build
  run_step e2e "um e2e falhou; veja o trace em test-results/ (npx playwright show-trace)." npx playwright test
fi

printf '\nPASS verify %s\n' "$mode"
