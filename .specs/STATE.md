# STATE

## Decisions

| ID | Decisão | Motivo | Data |
|---|---|---|---|
| AD-001 | Astro 7 + `@astrojs/node` standalone num projeto único; páginas pré-renderizadas, API on-demand no mesmo processo (ADR-0001) | Pedido do dono: front e back em Node + TS num projeto só | 2026-12-02 |
| AD-002 | TypeScript fixo em 6.0.x | `typescript-eslint` aceita `<6.1.0`; `@astrojs/check` aceita `^5 \|\| ^6` | 2026-12-02 |
| AD-003 | `content.json` validado por Zod estrito; `tokens.css` gerado de `figma-export.json` com check de drift; fontes `@fontsource` (ADR-0002) | Conteúdo e tokens viram sensores; sem request a terceiros | 2026-12-02 |
| AD-004 | Gates: `scripts/verify.sh quick` (tipos, lint, format, tokens, unit) e `full` (+ build e e2e/axe no Chromium) | Sensores baratos primeiro; e2e só onde precisa do servidor | 2026-12-02 |
| AD-005 | Bootstrap direto na `main`, um commit por tarefa, autor Gabriel, sem atribuição a IA; push só com pedido explícito | Pedido do dono | 2026-12-02 |
| AD-006 | F1 executada por sub-agents em 2 lotes (fase 1: T1–T8; fase 2: T9–T12), direto na `main`, um commit por tarefa | Escolha do dono | 2026-12-02 |
| AD-007 | Microcopy da interface no bloco `ui` do `content.json` (aprovado pelo dono) | Texto visível só vem do `content.json` | 2026-12-02 |

## Handoff

- **Feature:** fundacao-ui (F1) — spec, design e tasks aprovados; execução por sub-agents (AD-006)
- **Branch:** `main`
- **Próximo passo:** lote 1 (T1–T8), depois lote 2 (T9–T12), depois Verifier
- **Bloqueios:** nenhum
