# Sobre (F3) Validation

**Verdict**: PASS ✅ (re-verificação, iteração 2 de 3). Os 3 sobreviventes da iteração 1 (M6, M9, M14) agora morrem, cada um no teste do AC novo; 4 mutantes de regressão continuam mortos e 2 variantes novas também; gates verdes; 20/20 ACs com evidência `file:line` que verifica o valor definido na spec.
**Date**: 2026-12-03 · **Spec**: `.specs/features/sobre/spec.md` · **Verifier**: sub-agente independente (autor ≠ verificador)
**Diff range**: `6963086..2d06b7c` (spec `4ab7521`, T1 `6a215ef`, T2 `7cd9aa8`, T3 `d45a042`; correção T4 `2d06b7c`). T1–T4 ✅ em `tasks.md`.

## Iteração 1 → 2
- Iteração 1 (`d45a042`): FAIL, 11/14 mortos. Sobreviveram M6 (sem `padding-block`), M9 (coluna 480px; SOBRE-03 só testa `≤ 560`) e M14 (`.quando` em `text-primary`): decisões confirmadas na tabela de Assumptions sem AC.
- `2d06b7c` (só spec, `tasks.md` e `tests/e2e/sobre.spec.ts`; `src/` intocado desde `d45a042`): novos SOBRE-18 (coluna = 560px em ≥ 1024), SOBRE-19 (padding 128px em 1440, 80px em 390) e SOBRE-20 (classe e cor de `curso`/`quando`). SOBRE-03 segue como teto para todas as larguras; SOBRE-18 fixa o valor exato.

## Gates (árvore real, HEAD `2d06b7c`)
- `scripts/verify.sh full` → `PASS verify full`, exit 0: types, lint, format, tokens, design OK; unit **111 passed** (17 arquivos); build + e2e **78 passed**, 0 failed, 0 skipped.
- Antes da feature: unit 109, e2e 52. Iteração 1: 111 / 73. Delta de T4: +5 e2e (SOBRE-18 ×2, SOBRE-19 ×2, SOBRE-20). Nenhum teste apagado, pulado ou enfraquecido.

## Spec-Anchored Acceptance Criteria
| AC | Saída definida na spec | `file:line` – asserção | Resultado |
|---|---|---|---|
| SOBRE-01 | `section#sobre` logo após o hero no `main`, `aria-labelledby` = id do h2 | `tests/e2e/sobre.spec.ts:29,33-34` – `order[hero + 1]).toBe('sobre')`, `toHaveAttribute('aria-labelledby', h2Id)` | ✅ |
| SOBRE-02 | rótulo + h2 = `sobre.titulo`, sem descrição | `sobre.spec.ts:40,42-43` – `toHaveText(sobre.titulo)`, `children.length).toBe(2)` | ✅ |
| SOBRE-03 | bio em `.t-body-l`, máx. 560px | `sobre.spec.ts:50-51` – `toHaveClass(/\bt-body-l\b/)`, `toBeLessThanOrEqual(560)`; valor exato em SOBRE-18 | ✅ |
| SOBRE-04 | lista na ordem; `curso` e depois `quando` | `sobre.spec.ts:63,66` – `toHaveCount(formacao.length)`, `toEqual([entry.curso, entry.quando])` | ✅ |
| SOBRE-05 | 1 grupo por chave, na ordem, `.t-label` | `sobre.spec.ts:76,78` – `toHaveText(Object.keys(sobre.stack))`, `toHaveClass(/\bt-label\b/)` | ✅ |
| SOBRE-06 | Tag `stack` por item, na ordem, `ul[aria-labelledby]` | `sobre.spec.ts:88,90,92,94` – `getByRole('list', { name })`, `toHaveText(items)`, `toHaveClass(/\bstack\b/)` | ✅ |
| SOBRE-07 | stack sem grupo → validação falha | `tests/unit/content.test.ts:105,111` – `toThrow(/sobre\.stack/)`; 1 grupo aceito | ✅ |
| SOBRE-08 | URL `#sobre`; h2 na viewport, abaixo do header | `sobre.spec.ts:104,106-112` – `toHaveURL(/#sobre$/)`, `toBeInViewport()`, `title.y >= header.y + header.height` | ✅ |
| SOBRE-09 | ≥1024: lado a lado, 64px | `sobre.spec.ts:151-152` (1024, 1440) – `b.y).toBe(a.y)`, `toBe(64)` | ✅ |
| SOBRE-10 | formação 32px abaixo da bio; grupos a 40px | `sobre.spec.ts:166,169,173` – `toBe(32)`, `count > 1`, `toBe(40)` | ✅ |
| SOBRE-11 | <1024: mesma coluna, 40px | `sobre.spec.ts:185-186` (390, 1023) – `b.x).toBe(a.x)`, `toBe(40)` | ✅ |
| SOBRE-12 | tags a 8px, quebram linha | `sobre.spec.ts:198,203,205` – `rows.size > 1`, `toBe(8)` ×2 | ✅ |
| SOBRE-13 | borda 1px `--color-border-default` | `sobre.spec.ts:226-228` – `toBe('1px')`, `toBe('solid')`, cor = sonda do token | ✅ |
| SOBRE-14 | 390px sem rolagem horizontal | `sobre.spec.ts:237` – `scrollWidth).toBe(clientWidth)` | ✅ |
| SOBRE-15 | 1 h2, 0 h3 | `sobre.spec.ts:120-121` – `toHaveCount(1)`, `toHaveCount(0)` | ✅ |
| SOBRE-16 | nenhum focável | `sobre.spec.ts:129` – `toHaveCount(0)` | ✅ |
| SOBRE-17 | axe zero, claro/escuro, 390 e 1440 | `tests/e2e/a11y.spec.ts:41,48` – `axeViolations(page, '#sobre')).toEqual([])` ×4 | ✅ |
| SOBRE-18 | ≥1024: coluna = 560px | `sobre.spec.ts:255,257` (1024, 1440) – `width).toBe(560)` | ✅ |
| SOBRE-19 | padding-top/bottom 128px (1440), 80px (390) | `sobre.spec.ts:265,273-274` – `top).toBe(padding)`, `bottom).toBe(padding)` | ✅ |
| SOBRE-20 | `curso` `.t-body-m` primary; `quando` `.t-caption` secondary | `sobre.spec.ts:284,289-292` – `primary).not.toBe(secondary)`, `toHaveClass`, `toHaveCSS('color', …)` | ✅ |

**Status**: 20/20 ✅, sem spec-precision gaps abertos.

## Discrimination Sensor
Worktree nova `git worktree add --detach … 2d06b7c`, `node_modules` por symlink. Baseline sem mutação: unit `SOBRE` 2/2, e2e `scripts/test.sh --e2e --filter SOBRE` 26/26. Um mutante por vez, `git checkout -- src` entre eles.

| # | Mutação | Morto? – teste que matou |
|---|---|---|
| M6 | `About.astro:52` `padding-block` removido | ✅ `sobre.spec.ts:265` ×2 (SOBRE-19) |
| M9 | `About.astro:76,120` `35rem` → `30rem` | ✅ `sobre.spec.ts:255` ×2 (SOBRE-18) |
| M14 | `About.astro:92` `.quando` → `text-primary` | ✅ `sobre.spec.ts:278` (SOBRE-20) |
| M9b (nova) | `About.astro:120` só a trilha do grid → `30rem` | ✅ `sobre.spec.ts:255` ×2 (SOBRE-18) |
| M15 (nova) | `About.astro:19` `curso` `t-body-m` → `t-body-l` | ✅ `sobre.spec.ts:278` (SOBRE-20) |
| R-M1 | `src/lib/content.ts:72-74` `.refine` removido | ✅ `content.test.ts:102` (SOBRE-07) |
| R-M2 | `About.astro:122` `--space-16` → `--space-12` | ✅ `sobre.spec.ts:146` ×2 (SOBRE-09) |
| R-M8 | `About.astro:19-20` `quando` antes de `curso` | ✅ `sobre.spec.ts:54` (SOBRE-04) |

**Sensor depth**: re-run dos 3 sobreviventes + 2 variantes novas + 3 mutantes de regressão (os outros 8 mortos da iteração 1 não foram reexecutados; `src/` não mudou desde `d45a042`).
**Result**: 8/8 killed – PASS ✅. Worktree removida (`git worktree remove --force` + `git worktree prune`); `git status --porcelain` da árvore real idêntico ao baseline pré-sensor (` M .specs/LESSONS.md`, ` M .specs/lessons.json`, `?? .specs/features/sobre/validation.md`).

## Code Quality
T4 só acrescenta spec e testes. `tokenColor` repete a sonda do teste de SOBRE-13 (`sobre.spec.ts:212-217`); pode virar helper único, sem efeito no comportamento. Texto só do `content.json`; espaços por token; h2 único (`rules/implementation.md:25`). Guias: `rules/tests.md`, `rules/implementation.md`.

## Gaps restantes (menores, não bloqueiam)
1. `spec.md`: os ACs 18–20 estão listados entre o 14 e o 15 (na história "Layout"). Só ordem de leitura; a rastreabilidade está correta.
2. `tests/e2e/sobre.spec.ts`: `[id^="stack-"]` e `.tag` acoplam ao markup, contra `rules/tests.md:20`; tolerável para medir layout.

## Requirement Traceability Update
SOBRE-01..20 → ✅ Verified.
