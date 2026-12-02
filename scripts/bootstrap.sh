#!/usr/bin/env bash
# Reconstrói o contexto de uma sessão nova em poucas linhas, sem reler o repositório.
set -uo pipefail
cd "$(dirname "$0")/.."

echo "## Git"
echo "branch: $(git branch --show-current)"
git log --oneline -5
changes=$(git status --porcelain)
[[ -n "$changes" ]] && { echo "alterações não commitadas:"; echo "$changes"; } || echo "working tree limpo"
[[ "$(git config core.hooksPath)" == "scripts/hooks" ]] || echo "hooks NÃO instalados: rode scripts/install-hooks.sh"

echo
echo "## Handoff (.specs/STATE.md)"
sed -n '/^## Handoff/,/^## /p' .specs/STATE.md | sed '$d'

echo
echo "## Tasks pendentes"
found=0
for t in .specs/features/*/tasks.md; do
  [[ -f "$t" ]] || continue
  found=1
  pending=$(grep -E '^### T[0-9]+:' "$t" | grep -v '✅' || true)
  echo "$t"
  [[ -n "$pending" ]] && echo "$pending" || echo "  todas concluídas"
done
[[ $found -eq 0 ]] && echo "(nenhuma feature com tasks.md)"

echo
echo "## Ambiente"
echo "node $(node -v) (esperado: $(cat .nvmrc))"
[[ -d node_modules ]] && echo "node_modules ok" || echo "rode: npm ci"
