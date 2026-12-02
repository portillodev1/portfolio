# STATE

## Decisions

| ID | Decisão | Motivo | Data |
|---|---|---|---|
| AD-001 | Astro 7 + `@astrojs/node` standalone num projeto único; páginas pré-renderizadas, API on-demand no mesmo processo (ADR-0001) | Pedido do dono: front e back em Node + TS num projeto só | 2026-12-02 |
| AD-002 | TypeScript fixo em 6.0.x | `typescript-eslint` aceita `<6.1.0`; `@astrojs/check` aceita `^5 \|\| ^6` | 2026-12-02 |
| AD-003 | `content.json` validado por Zod estrito; `tokens.css` gerado de `figma-export.json` com check de drift; fontes `@fontsource` (ADR-0002) | Conteúdo e tokens viram sensores; sem request a terceiros | 2026-12-02 |
| AD-004 | Gates: `scripts/verify.sh quick` (tipos, lint, format, tokens, unit) e `full` (+ build e e2e/axe no Chromium) | Sensores baratos primeiro; e2e só onde precisa do servidor | 2026-12-02 |
| AD-005 | Bootstrap direto na `main`, um commit por tarefa, autor Gabriel, sem atribuição a IA; push só com pedido explícito | Pedido do dono | 2026-12-02 |

## Handoff

- **Feature:** bootstrap — concluída; T1–T8 + 3 commits de correção; Verifier PASS na iteração 2 (19/19 ACs, 42 testes, 15/15 mutantes mortos). Relatório: `.specs/features/bootstrap/validation.md`
- **Branch:** `main` (remote `origin` = github.com/portillodev1/portfolio, ainda sem push)
- **Próximo passo:** push da `main` com aprovação do dono e conferir o primeiro run do CI (BOOT-19); depois, apagar `tasks.md` e começar a F1 (`fundacao-ui`) pelo `ROADMAP.md`
- **Bloqueios:** nenhum
