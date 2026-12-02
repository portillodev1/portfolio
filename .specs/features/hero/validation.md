# Hero (F2) Validation

**Verdict**: PASS ✅ (re-verificação, iteração 2 de 3). Os 5 sobreviventes da iteração 1 (M01, M04, M11, M21, M22) agora morrem, cada um no teste do AC pretendido; 4 mutantes de regressão continuam mortos; gates verdes; 19/19 ACs com evidência `file:line` que verifica o valor definido na spec.
**Date**: 2026-12-02 · **Spec**: `.specs/features/hero/spec.md` · **Verifier**: sub-agente independente (autor ≠ verificador)
**Diff range**: `288f6e9..2e06e1b` (T1 `bc1d47e`, T2 `152f29e`, fonte `1ae9bf2`, T3 `cda26b4`, T4 `2fbb7ad`, T5 `bedebfc`; correções `39c76a2`, `2e06e1b`). T1–T5 ✅ em `tasks.md`.

## Gates (árvore real, HEAD `2e06e1b`)
- `scripts/verify.sh quick` → `PASS verify quick`: types, lint, format, tokens, design OK; unit **109 passed** (17 arquivos).
- `scripts/verify.sh full` → `PASS verify full`: build + e2e **52 passed**, 0 failed, 0 skipped.
- Iteração 1: unit 106, e2e 51. Delta das correções: +3 unit (`TitleLines` 2, `heading` 1), +1 e2e (métricas). Antes da feature (F1): unit 99, e2e 34. Nenhum teste apagado, pulado ou enfraquecido (o teste de HERO-01 ganhou uma asserção).

## O que as correções mudaram
- `39c76a2`: o conteúdo do h1 saiu para `src/components/TitleLines.astro:10-16` (mesmo markup de antes, agora com `text` por prop); `Hero.astro:23` usa `<TitleLines text={hero.h1} />`. Refactor sem mudança de saída: HERO-02/03 seguem verdes.
- `2e06e1b`: e2e das métricas no hero montado, classe da Tag e AD-009 em `.specs/STATE.md:15` (regra do axe depois das animações, `rules/tests.md:19`). A pendência de processo da iteração 1 está fechada.

## Spec-Anchored Acceptance Criteria
| AC | Saída definida na spec | `file:line` – asserção | Resultado |
|---|---|---|---|
| HERO-01 | Tag `availability` com `pessoa.disponibilidade` | `tests/e2e/hero.spec.ts:26-27` – `toBeVisible()`, `toHaveClass(/\bavailability\b/)` | ✅ |
| HERO-02 | 1 `h1`, texto = `hero.h1` | `hero.spec.ts:33,35` – `toHaveCount(1)`, `toBe(content.hero.h1)` | ✅ |
| HERO-03 | 136px, 2 linhas, 2ª começa em "desenvolvedor" | `hero.spec.ts:43,45` – `height).toBe(136)`, `toEqual(['Gabriel Portillo,', 'desenvolvedor back-end .NET'])` | ✅ |
| HERO-04 | sem vírgula → sem `<br>`; quebra na **primeira** vírgula | `tests/unit/components/TitleLines.test.ts:13,19-20` – `not.toContain('<br')`, `match(/<br/)).toHaveLength(1)` + `toMatch(/Portillo,\s*<br…>\s*desenvolvedor/)`; `tests/unit/heading.test.ts:13` – `splitHeading('A, B, C')).toEqual(['A,', 'B, C'])` | ✅ |
| HERO-05 | máx. 640px | `hero.spec.ts:52` – `width).toBeLessThanOrEqual(640)` | ✅ |
| HERO-06 | ordem, label, href, variante, ícone, `download` | `hero.spec.ts:63-68` – `toHaveAccessibleName`, `toHaveAttribute('href')`, `toHaveClass(\bestilo\b)`, assinatura do svg, `toHaveAttribute('download')` / `not` | ✅ |
| HERO-07 | < 1024: largura total | `hero.spec.ts:78` – `toBe(390 - 2*20)` | ✅ |
| HERO-08 | lista de 3, valor → descrição → fonte | `hero.spec.ts:88-92` – `items).toHaveText([3 regex ancoradas valor\s*descrição\s*fonte])` no hero montado; componente em `Metric.test.ts:18,23-24` | ✅ |
| HERO-09 | ≥1024 mesma linha e larguras iguais; <1024 empilhadas | `hero.spec.ts:103-105` – `toHaveLength(3)`, `size).toBe(1)` ×2; `:113-115` – `toBeGreaterThan` | ✅ |
| HERO-10 | "−90%" com U+2212 | `hero.spec.ts:90` – `/^\s*−90%…Bellosoft\s*$/` na página; `Metric.test.ts:29,31-32` | ✅ |
| HERO-11 | Tab: "Ver experiência" → "Baixar CV (PDF)" | `tests/e2e/a11y.spec.ts:129-130` – `toHaveAccessibleName(name)` + foco dentro de `section.hero` | ✅ |
| HERO-12 | sem `src`: `aria-hidden`, sem `<img>`, 4:5 | `tests/unit/components/Photo.test.ts:15-16`; 4:5 via `hero.spec.ts:125,134` | ✅ |
| HERO-13 | `<img>` com alt, `loading="eager"`, width, height | `Photo.test.ts:23-27` – `toContain('loading="eager"')` etc. | ✅ |
| HERO-14 | 320×400 à direita, bases alinhadas; 96×120 acima da Tag | `hero.spec.ts:125-127` – `toEqual([320, 400])`, `x > h1`, `≤ 1`; `:134-135` – `toEqual([96, 120])`, `≤ tag.y` | ✅ |
| HERO-15 | opacity 0→1, translateY 8px, 400ms, atrasos 0/40/90/130/180 | `hero.spec.ts:165,167-169` – `toEqual(ENTER_DELAYS)`, `toBe(400)`, `{opacity:'0'}`, `/translateY\((8px\|0\.5rem)\)/` | ✅ |
| HERO-16 | reduce: só opacity | `hero.spec.ts:180-181` – `every(k => !('transform' in k))`, `{opacity:'0'}` | ✅ |
| HERO-17 | sem JS: opacity 1, sem animação | `hero.spec.ts:202-203` – `duration).toBe(-1)`, `opacity).toBe('1')` | ✅ |
| HERO-18 | fim: opacity 1 | `hero.spec.ts:191` – `toEqual(ENTER_DELAYS.map(() => '1'))` | ✅ |
| HERO-19 | ≥ 44×44 em 390 e 1440 | `a11y.spec.ts:152-153` – `toHaveLength(2)`, `small).toEqual([])` | ✅ |

**Status**: 19/19 ✅, sem spec-precision gaps. Os literais das métricas em `hero.spec.ts:89-91` repetem `content.json` de propósito: a spec exige U+2212 e a ordem, e o teste não pode derivá-los do próprio dado que verifica.

## Discrimination Sensor
Worktree em `HEAD` (`git worktree add`), `node_modules` por symlink, baseline sem mutação verde (unit 109, e2e hero+a11y 30). Mutantes e2e rodaram `npx astro build` antes de `playwright test tests/e2e/hero.spec.ts tests/e2e/a11y.spec.ts`; mutantes unit rodaram `npx vitest run`.

| # | Mutação | Morto? – teste que matou |
|---|---|---|
| M01 | `src/lib/heading.ts:7` `indexOf(',')` → `lastIndexOf(',')` | ✅ `tests/unit/heading.test.ts:12` (HERO-04, várias vírgulas) |
| M04 | `src/components/TitleLines.astro:15` `<br />` incondicional | ✅ `TitleLines.test.ts:11` (HERO-04, sem vírgula) |
| M11 | `Hero.astro:44` `valor.replace('−', '-')` | ✅ `hero.spec.ts:83` (HERO-10) |
| M21 | `Hero.astro:44` descrição ↔ fonte trocadas | ✅ `hero.spec.ts:83` (HERO-08) |
| M22 | `Hero.astro:20` Tag `status` em vez de `availability` | ✅ `hero.spec.ts:23` (HERO-01) |
| R-M15 | `Hero.astro:25` atraso 90 → 100ms | ✅ `hero.spec.ts:160` (HERO-15) |
| R-M16 | bloco `prefers-reduced-motion` (`Hero.astro:120-125`) removido | ✅ `hero.spec.ts:173` (HERO-16) |
| R-M14 | `Hero.astro:140` `.photo-slot` 20rem → 19rem | ✅ `hero.spec.ts:118` (HERO-14) |
| R-M06 | `Hero.astro:35` `download={acao.download}` removido | ✅ `hero.spec.ts:55` (HERO-06) |

**Sensor depth**: re-run dos 5 sobreviventes + amostra de regressão de 4 mutantes mortos na iteração 1 (os outros 15 da iteração 1 não foram reexecutados; o código deles não mudou desde `bedebfc`, exceto o h1, coberto por M01/M04 e HERO-02/03).
**Result**: 9/9 killed – PASS ✅. Cada mutante falhou exatamente 1 teste, o do AC visado. Worktree removida (`git worktree remove --force` + `git worktree prune`); `git status --porcelain` da árvore real idêntico ao baseline pré-sensor (` M .specs/LESSONS.md`, ` M .specs/lessons.json`, `?? .specs/features/hero/validation.md`).

## Code Quality
Mudanças mínimas e no escopo. `TitleLines.astro` é um componente de uso único, mas se justifica: é a única forma de testar o ramo sem vírgula pela Container API sem mexer no `content.json`. Testes por papel/nome, exceto `section.hero`, `a.button` e `.photo` (classe), tolerável para medir layout. Guia: `rules/tests.md`.

## Gaps restantes (menores, não bloqueiam)
1. `src/components/Hero.astro:36` – a prop `full` é redundante com `.acoes { align-self: stretch }` (M08 equivalente na iteração 1). Sem efeito no comportamento; pode ficar.
2. `tests/unit/heading.test.ts:12` – o teste de várias vírgulas não leva a tag `(HERO-04)` no nome, ao contrário dos vizinhos. Só rastreabilidade.
3. Critério de sucesso da spec ("sem rolar" em 1440×900 e 390×844) não tem asserção de dobra (nenhum teste compara o `bottom` das métricas/CTAs com a altura da viewport). Não é AC numerado; fica para a checagem visual do dono.
