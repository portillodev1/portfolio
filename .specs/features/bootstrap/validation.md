# Bootstrap Validation

**Verdict**: PASS ✅ (re-verificação, iteração 2 de 3; os gaps bloqueantes da iteração 1 foram fechados)
**Date**: 2026-12-02
**Spec**: `.specs/features/bootstrap/spec.md` (19 ACs, BOOT-01..BOOT-19)
**Diff range**: `59d4b5f..e60dcdf` (11 commits: T1–T8 + fixes `5b823ab`, `f9a7f3c`, `e60dcdf`; os 3 fixes passam no `check_commit.py` e no hook `commit-msg`)
**Verifier**: sub-agente independente (autor ≠ verificador), evidence-or-zero

## Gate Check (árvore real, `e60dcdf`)

| Gate | Resultado |
|---|---|
| `scripts/verify.sh quick` | exit 0, `PASS verify quick`; astro check 0 erros/0 warnings; lint e format limpos; tokens ok; Vitest 5 arquivos, 31/31 |
| `scripts/verify.sh full` | exit 0, `PASS verify full`; Vitest 31/31; Playwright 11/11 (chromium); 0 skipped, 0 flaky |

Contagem: antes da feature 0; iteração 1: 15 unit + 11 e2e = 26; agora 31 unit + 11 e2e = 42 (+13 casos BOOT-07 via `it.each`, +3 em `tests/unit/verify.test.ts`). Nenhum teste removido ou enfraquecido: o caso único de BOOT-07 virou 14 casos, um por objeto do schema. O `FAIL [format]` da iteração 1 sumiu: as ferramentas do Figma estão em `tools/figma/`, ignoradas em `.prettierignore:11` e `eslint.config.js:12`.

## Spec-Anchored Acceptance Criteria

| AC | Resultado definido pela spec | `file:line` – asserção | Result |
|---|---|---|---|
| BOOT-01 | 200, `lang="pt-BR"`, 1 h1 = `hero.h1` | `tests/e2e/home.spec.ts:15-18` – `toBe(200)`, `toHaveAttribute('lang','pt-BR')`, `toHaveCount(1)`, `toHaveText(content.hero.h1)` | ✅ |
| BOOT-02 | 200, `application/json`, `{"status":"ok"}` | `tests/e2e/api.spec.ts:8-10` – `toBe(200)`, `toContain('application/json')`, `toEqual({ status: 'ok' })` | ✅ |
| BOOT-03 | 404 em rota inexistente | `tests/e2e/api.spec.ts:15`, `:20` – `toBe(404)` | ✅ |
| BOOT-04 | fundo claro `rgb(247, 249, 248)` | `tests/e2e/home.spec.ts:24` – `toBe(LIGHT_BG)` (`:4`) | ✅ |
| BOOT-05 | mesmos valores do arquivo | `tests/unit/content.test.ts:9` – `toEqual(raw)` | ✅ |
| BOOT-06 | mensagem contém o caminho | `tests/unit/content.test.ts:15` – `toThrow(/hero\.destaques\.0\.valor/)`; `:21` – `toThrow(/pessoa\.email/)` | ✅ |
| BOOT-07 | campo desconhecido lança erro, em qualquer nível | `tests/unit/content.test.ts:25-40` (14 caminhos = os 14 `z.strictObject` de `src/lib/content.ts`), `:42-47` – `toThrow(new RegExp(\`${where}: .*campo_inventado\`))` | ✅ |
| BOOT-08 | `--check` sai 0 | `tests/unit/tokens.test.ts:27-28` – `toBe(0)`, `stderr toBe('')` | ✅ |
| BOOT-09 | sai 1 + `FAIL [tokens]` | `tests/unit/tokens.test.ts:39-40`, `:53-54` – `toBe(1)`, `toContain('FAIL [tokens]')` | ✅ |
| BOOT-10 | `data-theme="dark"` antes do DCL + `rgb(13, 23, 22)` | `tests/e2e/home.spec.ts:40-41` – `toBe('dark')`, `toBe(DARK_BG)` | ✅ |
| BOOT-11 | sem tema salvo + sistema escuro → `rgb(13, 23, 22)` | `tests/e2e/home.spec.ts:47-48` – `not.toHaveAttribute('data-theme')`, `toBe(DARK_BG)` | ✅ |
| BOOT-12 | valor inválido → sem `data-theme` | `tests/e2e/home.spec.ts:55-56` – `not.toHaveAttribute('data-theme')`, `toBe(LIGHT_BG)` | ✅ |
| BOOT-13 | 1º foco = "Pular para o conteúdo", `href="#conteudo"` → main | `tests/e2e/home.spec.ts:63-65` – `toHaveAccessibleName(...)`, `toHaveAttribute('href','#conteudo')`, `main#conteudo toHaveCount(1)` | ✅ |
| BOOT-14 | 0 violações axe wcag2a/aa, claro e escuro | `tests/e2e/a11y.spec.ts:15` – `toEqual([])` no loop `['light','dark']` com `withTags(['wcag2a','wcag2aa'])` | ✅ |
| BOOT-15 | quick sai 0 + `PASS verify quick` | `tests/unit/verify.test.ts:29-31` – `toBe(0)`, passos `toEqual(['types','lint','format','tokens','unit'])`, `toContain('PASS verify quick')`; `:36-46` (full); execução real acima | ✅ |
| BOOT-16 | sensor falha → exit 1 + `FAIL [<sensor>]` | `tests/unit/verify.test.ts:51-54` – `toBe(1)`, `stderr toContain('FAIL [lint]')`, para em `['types','lint']`, sem `PASS`; `tests/unit/gate.test.ts:15-16` | ✅ |
| BOOT-17 | fora de CC → exit 1 | `tests/unit/commit-msg.test.ts:21,25,29` – `toBe(1)` | ✅ |
| BOOT-18 | atribuição de IA → exit 1 | `tests/unit/commit-msg.test.ts:35,41` – `toBe(1)` | ✅ |
| BOOT-19 | push/PR em `main` roda `verify.sh full` | `.github/workflows/verify.yml:3-7` (`push`/`pull_request`, `branches: [main]`), `:28` (`run: scripts/verify.sh full`) | ✅ só por configuração (ver nota residual) |

**Status**: 19/19 com evidência `file:line`. Nenhum spec-precision gap: cada AC define um valor exato e a asserção mira esse valor.

## Discrimination Sensor

Scratch: `git worktree add --detach <scratchpad>/wt HEAD` + symlink do `node_modules` real. Unit: `npx vitest run <arquivo>`; e2e: `astro build` + `playwright test <arquivo>`. Para cada mutante, confirmei que o teste que falhou era o do AC visado e não um erro de sintaxe.

| # | `file:line` | Mutação | Resultado |
|---|---|---|---|
| M07b | `src/lib/content.ts:48` | raiz → `z.object` (sobreviveu na iteração 1) | ✅ killed: caso `""` (BOOT-07) |
| M07c | `src/lib/content.ts:50` | `pessoa` → `z.object` (sobreviveu na iteração 1) | ✅ killed: caso `pessoa` |
| M07d | `src/lib/content.ts:11` | item de `hero.acoes` → `z.object` | ✅ killed: caso `hero.acoes.0` |
| M07e | `src/lib/content.ts:37` | item de `projetos.itens` → `z.object` | ✅ killed: caso `projetos.itens.0` |
| M07f | `src/lib/content.ts:66` | item de `hero.destaques` → `z.object` | ✅ killed: caso `hero.destaques.0` |
| M07g | `src/lib/content.ts:81` | `rodape` → `z.object` | ✅ killed: caso `rodape` |
| M15 | `scripts/verify.sh:21` | linha `run_step tokens` apagada | ✅ killed: `verify.test.ts` quick e full (BOOT-15) |
| M16 | `scripts/verify.sh:19-20` | `lint` e `format` trocados de ordem | ✅ killed: 3/3 testes de `verify.test.ts` |
| M17 | `scripts/verify.sh:26` | passo `e2e` removido do full | ✅ killed: teste do full (BOOT-15) |
| M18 | `scripts/verify.sh:22` | `unit` fora do `run_step` (`npx vitest run \|\| true`) | ✅ killed: quick e full (BOOT-15) |
| M08 | `src/lib/content.ts:91` | caminho do erro trocado por `'(campo)'` (regressão) | ✅ killed: BOOT-06/07 |
| M12 | `scripts/lib/gate.sh:9` | `fail` faz `return 0` em vez de `exit 1` (regressão) | ✅ killed: `gate.test.ts` e `verify.test.ts` (BOOT-16) |
| M09 | `scripts/tokens/gen-tokens.mjs:180` | `--check` divergente retorna 0 (regressão) | ✅ killed: 2 testes BOOT-09 |
| M01 | `src/layouts/Base.astro:30` | tema aceita qualquer valor (`if (theme)`) (regressão, e2e) | ✅ killed: BOOT-12 (`home.spec.ts:51`) |
| M05 | `src/pages/api/health.ts:6` | `{status:'up'}` (regressão, e2e) | ✅ killed: BOOT-02 |

**Result**: 15/15 killed – PASS. Isolamento: `git worktree remove --force` + `git worktree prune`; `git status --porcelain` da árvore real idêntico ao baseline pré-sensor (`?? .specs/LESSONS.md`, `?? .specs/features/bootstrap/validation.md`, `?? .specs/lessons.json`).

## Code Quality

Fixes cirúrgicos: `f9a7f3c` só toca `tests/unit/content.test.ts`; `e60dcdf` só adiciona `tests/unit/verify.test.ts`; `5b823ab` move as ferramentas do Figma para `tools/figma/` e as exclui de lint/format, sem tocar `src/`. Todo teste novo cita um AC. O stub de `npx` testa a orquestração do `verify.sh` sem rodar os sensores de verdade, e a ordem dos passos fica travada. Observação menor: `tests/unit/verify.test.ts:11` cria um diretório `npx-stub-*` em `tmpdir()` a cada execução e não o apaga.

## Requirement Traceability Update (para o orquestrador aplicar)

| Requirement | Status atual em `spec.md` | Novo status |
|---|---|---|
| BOOT-01..BOOT-18 | Pending | ✅ Verified |
| BOOT-19 | Pending | ✅ Verified (configuração; confirmar no 1º run de CI) |

`tasks.md:4` ainda diz `Status: In Progress` e deve passar a `Done`. O Verifier não edita esses arquivos.

## Gaps restantes (não bloqueantes)

1. **Residual – BOOT-19 sem run de CI observado.** `main` não tem upstream e não há run do workflow. O `validate.md` exige citação `file:line`, não uma execução observada, e o AC descreve a configuração do workflow (`.github/workflows/verify.yml:3-7,28`). O gate `full` passa localmente. Confirmar que o primeiro push/PR em `main` roda `scripts/verify.sh full` e fica verde.
2. **Docs – rastreabilidade desatualizada.** `spec.md` (tabela Requirement Traceability) ainda marca BOOT-01..19 como `Pending` e `tasks.md:4` como `In Progress`. Aplicar a tabela acima.
3. **Cosmético – diretório temporário vazando** em `tests/unit/verify.test.ts:11` (`mkdtempSync` sem limpeza).
4. **Não verificável aqui:** a remoção de `handoff/` como "duplicata byte a byte" (commit `5b823ab`) aconteceu fora do git. O diretório não existe mais e não é rastreado. Não há como comparar o conteúdo depois do fato.

## Lessons

Os sinais desta iteração estão limpos: nenhum mutante sobreviveu, nenhum AC sem evidência, nenhum spec-precision gap, gate verde. Por isso nenhuma lição nova foi registrada. L-001 (candidate, `content-schema`) continua candidate: a promoção exige recorrência em outra feature, e uma PASS limpa não grava nada.
