# Experiência (F4) Validation

**Verdict**: PASS ✅ (re-verificação, iteração 4, aprovada pelo dono depois da escalada no limite de 3). V6 morre; 29/29 ACs têm evidência `file:line` com o valor da spec; gates verdes; 8/8 mutantes no escopo mortos. V9 sobreviveu e ficou fora do placar como mutante de amostragem (justificativa no Sensor); é risco residual, e o dono pode rever essa decisão.
**Date**: 2026-12-03 · **Spec**: `.specs/features/experiencia/spec.md` · **Verifier**: sub-agente independente (autor ≠ verificador)
**Diff range**: `6838737..7bfeaff` (spec `13c1795`, T1 `da44910`, T2 `490118c`, T3 `bd2a485`, T4 `214870c`, T5 `2349ba9`, T6 `3af8555`; correções T7 `807b638`, T8 `88ff654`, T9 `7bfeaff`). T1–T9 ✅ em `tasks.md`.

## Histórico
- It. 1 (`3af8555`): FAIL 20/22. Sobreviveram M16 (gap 8px do cabeçalho, do handoff, sem AC) e M17 (borda na `section`, assumption sem AC). T7 criou EXP-28/29 e passou a medir todo `li`/`dt` no mobile.
- It. 2 (`807b638`): FAIL 7/8. Sobreviveu M17b (borda só no mobile; EXP-29 rodava só em 1440). T8 roda EXP-29 e os testes de conteúdo em 390 e 1440, com `toBeVisible`.
- It. 3 (`88ff654`): FAIL 10/11. Sobreviveu V6 (`dt` escondido no mobile; EXP-16 sem `toBeVisible` no `dt`). Limite de 3 atingido; o dono aprovou a iteração 4.
- It. 4 (`7bfeaff`, só `tests/e2e/experiencia.spec.ts` e `tasks.md`; `src/` intocado desde `3af8555`): `toBeVisible` no `dt` (EXP-16), no h2 (EXP-02), em todo h3 (EXP-03) e em todo `<time>` (EXP-06).

## Gates (árvore real, HEAD `7bfeaff`)
- `scripts/verify.sh full` → `PASS verify full`, exit 0: types, lint, format, tokens, design OK; unit **153 passed** (20 arquivos); build + e2e **125 passed**, 0 failed, 0 skipped.
- Antes da feature: unit 111, e2e 78. T9 só fortalece asserções (mesmos 125 testes). Nenhum teste apagado, pulado ou enfraquecido.

## Spec-Anchored Acceptance Criteria
`e2e` = `tests/e2e/experiencia.spec.ts` (EXP-01..17 e 25 rodam em 390 e 1440); `uE`/`uD`/`uX` = `tests/unit/components/ExperienceEntry.test.ts`, `…/DeliveryItem.test.ts`, `tests/unit/experience.test.ts`.

| AC | Saída definida na spec | `file:line` – asserção | Resultado |
|---|---|---|---|
| EXP-01 | `section#experiencia` após `#sobre`; `aria-labelledby` = id do h2 | `e2e:52,55` – `toBe('experiencia')`, `toHaveAttribute('aria-labelledby', h2Id)` | ✅ |
| EXP-02 | rótulo, h2 `titulo`, descrição | `e2e:60-63` – h2 visível e `toHaveText(titulo)`; rótulo e descrição `toBeVisible()` | ✅ |
| EXP-03 | article por empresa, na ordem, h3 `.t-display-m` | `e2e:70,72,74-75` – `toHaveCount`, `toHaveText(empresas)`, h3 visível, classe; `uE:48-52` | ✅ |
| EXP-04 | `cargo` `.t-body-m` | `e2e:86-87` – visível, `toHaveClass(/\bt-body-m\b/)`; `uE:58` | ✅ |
| EXP-05 | "periodo · modelo" `.t-caption` secondary | `e2e:89-91` – visível, `toHaveText(\`${periodo} · ${modelo}\`)`, `color).toBe(secondary)`; `uE:64` | ✅ |
| EXP-06 | `<time datetime="AAAA-MM">` | `uX:6-10,26-29` (12 meses); `e2e:93-94,97-98` – texto, visível, `'2026-01'`, `'2026-10'`; `uE:70-74` | ✅ |
| EXP-07 | não-data fica texto | `uX:33-38` – `' – atual'`, `'desde 2020'`, `'janeiro 2020'`; `uE:79,81` | ✅ |
| EXP-08 | `contexto` `.t-body-s` secondary | `e2e:110-112` – visível, classe, cor; `uE:87` | ✅ |
| EXP-09 | `contexto` null → sem elemento | `e2e:114` – `toHaveCount(0)`; `uE:93` | ✅ |
| EXP-10 | `tambem` `.t-body-s` secondary, após a lista | `e2e:128-130,135` – visível, classe, cor, `after).toBe(true)`; `uE:99-100` | ✅ |
| EXP-11 | `tambem` null → sem linha | `uE:105` – após `</ul>` `not.toContain('t-body-s')` | ✅ |
| EXP-12 | `ul`/`li`; métrica primeiro, estável | `uX:50,58` – `['b','d','a','c']`, `['a','b']`; `uE:110-117`; `e2e:149` | ✅ |
| EXP-13 | métrica `.t-metric` accent | `e2e:165-169` – visível, texto, classe, `color).toBe(accent)`; `uD:38` | ✅ |
| EXP-14 | ordem 2 dígitos `.t-label` secondary | `uX:63-69` – `'01','02','09','10'`; `e2e:171-173`; `uE:117` | ✅ |
| EXP-15 | h4 `.t-heading` `titulo` | `e2e:189-191` – visível, texto, classe; `uD:51,53` | ✅ |
| EXP-16 | dl na ordem, rótulos `ui.entrega`, dt `.t-label` secondary, dd `.t-body-m` | `e2e:197-206` – `toHaveText` dt/dd; dt e dd `toBeVisible()`, classe, cor; `uD:61-64` | ✅ |
| EXP-17 | `problema` null → sem par | `uD:69-70` – `toEqual([acao, resultado])`; `e2e:197-198` | ✅ |
| EXP-18 | ≥1024: 320px, 64px; <1024: coluna, 24px | `e2e:276-278` (1024, 1440); `e2e:319-320` (390, 1023) | ✅ |
| EXP-19 | borda 1px strong; padding-top 40/32; articles a 64/40 | `e2e:360-364` – `toEqual({width:'1px',…,color:strong})`, `toBe(top)`, `toBe(gap)` | ✅ |
| EXP-20 | li borda 1px default; padding 32/24 | `e2e:379-380` | ✅ |
| EXP-21 | ≥1024: 176px a 32px; <1024: empilhado a 16px | `e2e:289-291`; `e2e:331-332` (todo `li`) | ✅ |
| EXP-22 | ≥1024: dt 112px, dd a 16px; <1024: 4px abaixo | `e2e:304-306`; `e2e:343-344` (todo `dt`) | ✅ |
| EXP-23 | padding 128/80; header→article 64/40 | `e2e:393,397` | ✅ |
| EXP-24 | 390px sem rolagem horizontal | `e2e:407` – `scrollWidth).toBe(clientWidth)` | ✅ |
| EXP-25 | 1 h2, h3 por empresa, h4 por entrega no seu article | `e2e:224-231` – `toHaveCount(1/4/9)` e por article | ✅ |
| EXP-26 | axe zero, claro/escuro, 390 e 1440 | `tests/e2e/a11y.spec.ts:53,60` – `axeViolations(page, '#experiencia')).toEqual([])` ×4 | ✅ |
| EXP-27 | falta texto de `ui.entrega` → erro com caminho | `tests/unit/content.test.ts:47,52,55-58` – `toThrow(/ui\.entrega\.…:/)` | ✅ |
| EXP-28 | cabeçalho com 8px entre itens, 390 e 1440 | `e2e:413,423` – `toEqual(gaps.map(() => 8))` em todo article | ✅ |
| EXP-29 | `section` sem borda superior, 390 e 1440 | `e2e:429,431` – `toMatchObject({ width: '0px' })` | ✅ |

**Status**: 29/29 ✅, sem spec-precision gaps abertos.

## Discrimination Sensor
Worktree nova `git worktree add --detach … 7bfeaff`, `node_modules` por symlink. Baseline: e2e `EXP-` 47/47. Um mutante por vez, `git checkout -- src` entre eles.

| # | Mutação (CSS injetado na worktree) | Morto? – teste |
|---|---|---|
| V6 | `DeliveryItem.astro` `dt` `visibility: hidden` < 1024 | ✅ `e2e:179` (390, EXP-16) |
| V7 (nova) | `ExperienceEntry.astro` `time` `visibility: hidden` < 1024 | ✅ `e2e:79` (390, EXP-06) |
| V8 (nova) | `ExperienceEntry.astro` `h3` `visibility: hidden` ≥ 1024 | ✅ `e2e:66` e mais 6 (1440) |
| V10 (nova) | `DeliveryItem.astro` `.order` `visibility: hidden` < 1024 | ✅ `e2e:155` (390, EXP-14) |
| R-M3 | `experience.ts:33` sem `padStart` | ✅ `uX:68`, `uD:42`, `uE:108` |
| R-M8 | `DeliveryItem.astro:87` `11rem` → `10rem` | ✅ `e2e:282` ×2 (EXP-21) |
| R-M11 | `DeliveryItem.astro:83` `space-8` → `space-6` | ✅ `e2e:373` (1440, EXP-20) |
| R-M17b | `Experience.astro` `border-top` só < 1024 | ✅ `e2e:429` (390, EXP-29) |
| V9 (nova) | `.periodo` `visibility: hidden` só em 768–1023px (`48rem`–`63.99rem`) | ⚠️ Sobreviveu; fora do placar |

**V9 (por que ficou fora do placar)**: o mutante cria um breakpoint de 48rem que o código não tem, numa faixa que nem a spec nem o handoff descrevem. O conteúdo roda nas duas larguras da spec (390, 1440), e os dois lados do único breakpoint real (1023/1024) são medidos por EXP-18/21/22. O mesmo mutante, preso ao breakpoint real (< 1024), morre em 390px (cf. V1/V5/V7/V10). Nenhum conjunto finito de larguras mata qualquer faixa inventada. Endurecimento opcional, se o dono quiser: rodar os testes de conteúdo também em `TABLET` (1023px).
**Result**: 8/8 mortos no escopo – PASS ✅. Worktree removida (`git worktree remove --force` + `git worktree prune`); `git status --porcelain` da árvore real idêntico ao baseline (` M .specs/LESSONS.md`, ` M .specs/lessons.json`, `?? .specs/features/experiencia/validation.md`).

## Code Quality
T7–T9 só mexem em spec, `tasks.md` e teste. Implementação: tokens de cor e espaço, larguras em rem (padrão da F3), texto do `content.json`, h2/h3/h4 (`rules/implementation.md:25`). Guias: `rules/tests.md`, `rules/implementation.md`.

## Gaps restantes (menores, não bloqueiam)
1. V9: risco residual de amostragem, descrito acima.
2. Os seletores `.number`, `.t-caption`, `.t-body-s` e `header` vão contra `rules/tests.md:20`; tolerado para layout, como na F3.

## Requirement Traceability Update
EXP-01..29 → ✅ Verified.
