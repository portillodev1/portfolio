#!/usr/bin/env bash
# Funções compartilhadas pelos gates. Uso: source scripts/lib/gate.sh
# Todo sensor que falha imprime uma linha "FAIL [sensor] o que fazer" e sai 1.

step() { printf '\n==> %s\n' "$1"; }

fail() {
  printf '\nFAIL [%s] %s\n' "$1" "$2" >&2
  exit 1
}

# run_step <sensor> <como corrigir> <comando...>
run_step() {
  local sensor="$1" fix="$2"
  shift 2
  step "$sensor"
  "$@" || fail "$sensor" "$fix"
}
