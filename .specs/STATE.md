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
| AD-008 | Source Serif 4 variável com `opsz` (ADR-0003), aprovado pelo dono | O estático deixava os títulos mais largos que o Figma (h1 em 3 linhas) | 2026-12-02 |
| AD-009 | Testes de axe e de layout rodam depois que `document.getAnimations()` terminam (`rules/tests.md`) | A entrada do hero (F2) deixa opacidade parcial por 580ms; o leitor avalia o estado final. HERO-17/18 protegem os estados sem JS e final | 2026-12-02 |
| AD-010 | A partir da F2: uma branch por feature (`feat/<slug>`) e PR para a `main`; o dono revisa e faz o merge. Nada direto na `main` (ADR-0004) | Pedido do dono | 2026-12-02 |
| AD-011 | Host = Vercel: `@astrojs/vercel` quando `VERCEL` existe no build, `@astrojs/node` no local e no CI; `verify.sh full` confere os dois (ADR-0005), aprovado pelo dono | Com o adaptador Node, `/` e `/api/health` davam 404 em produção | 2026-12-28 |

## Handoff

- **Feature:** contato (F6), só links (sem formulário, escolha do dono). Código e testes em `9a186ce`
- **Validação:** Verifier independente PASS na iteração 0 (`validation.md`): 20/20 ACs com evidência, `verify.sh full` verde
- **Branch:** `feat/contato` → PR para a `main` (AD-010)
- **Pendência do dono (F5):** decidir se o AC 16 passa a citar `::before` (a área clicável usa `::before` porque o `::after` do Ghost é o sublinhado; `SPEC_DEVIATION` em `ProjectCard.astro`)
- **Próximo passo:** dono revisa e faz o merge → spec da F7 (`polimento`), incluindo a rolagem horizontal com só o texto a 200% (`validation.md` da F6, gap 4)
- **Bloqueios:** nenhum
