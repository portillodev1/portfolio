# Bootstrap Tasks

Execute com a skill `tlc-spec-driven` (ative pelo nome; se não ativar, PARE).
**Design**: `.specs/features/bootstrap/design.md` · **Status**: In Progress

## Test Coverage Matrix

> Guidelines found: `rules/tests.md`, `AGENTS.md`.

| Code Layer | Required Test Type | Coverage Expectation | Location Pattern | Run Command |
|---|---|---|---|---|
| Lib (conteúdo, tokens, hook) | unit | 1:1 com os ACs + casos de borda | `tests/unit/*.test.ts` | `scripts/test.sh` |
| Rotas e página | e2e | Toda rota: sucesso + erro; tema e a11y | `tests/e2e/*.spec.ts` | `scripts/test.sh --e2e` |
| Config / CI | none | gate de build | - | `scripts/verify.sh quick` |

## Gate Check Commands

| Gate Level | When to Use | Command |
|---|---|---|
| Quick | Tarefas só com unit | `scripts/verify.sh quick` |
| Full | Tarefas com e2e | `scripts/verify.sh full` |
| Build | Config e fim de fase | `scripts/verify.sh quick` (inclui build de tipos) |

## Execution Plan

### Phase 1: Fundação e sensores de dados
```
T1 → T2 → T3 → T4
```
### Phase 2: Página, API e CI
```
T5 → T6 → T7 → T8
```

## Task Breakdown
### T1: Scaffold do toolchain ✅
**What**: `package.json` com Astro, adaptador Node, TS 6.0.x, ESLint, Prettier, Vitest e Playwright, mais as configs.
**Where**: `package.json`
**Depends on**: None
**Requirement**: BOOT-15
**Done when**: `npm ci` instala; `astro check`, `eslint` e `prettier --check` passam.
**Tests**: none
**Gate**: build
### T2: Gates e hook de commit ✅
**What**: `scripts/verify.sh quick|full` com `FAIL [sensor]`, `bootstrap.sh`, hook `commit-msg` e teste do hook.
**Where**: `scripts/verify.sh`
**Depends on**: T1
**Requirement**: BOOT-15, BOOT-16, BOOT-17, BOOT-18
**Done when**: `tests/unit/commit-msg.test.ts` cobre ACs 17–18; `verify.sh quick` sai 0.
**Tests**: unit
**Gate**: quick
### T3: Gerador de tokens com modo check ✅
**What**: `gen-tokens.mjs` como módulo + CLI `--write|--check`; `src/styles/tokens.css` gerado.
**Where**: `scripts/tokens/gen-tokens.mjs`
**Depends on**: T2
**Requirement**: BOOT-08, BOOT-09
**Done when**: `tests/unit/tokens.test.ts` cobre ACs 8–9; sensor no `verify.sh quick`.
**Tests**: unit
**Gate**: quick
### T4: Schema de conteúdo ✅
**What**: Schema Zod estrito do `content.json` e `parseContent`.
**Where**: `src/lib/content.ts`
**Depends on**: T3
**Requirement**: BOOT-05, BOOT-06, BOOT-07
**Done when**: `tests/unit/content.test.ts` cobre ACs 5–7 com o caminho do campo na mensagem.
**Tests**: unit
**Gate**: quick
### T5: Layout base e home mínima ✅
**What**: `Base.astro` (lang, tema inline, link de pular, `main#conteudo`), fontes, `index.astro` com o h1.
**Where**: `src/layouts/Base.astro`
**Depends on**: None (fase 1 concluída)
**Requirement**: BOOT-01, BOOT-04, BOOT-10, BOOT-11, BOOT-12, BOOT-13
**Done when**: `tests/e2e/home.spec.ts` cobre ACs 1, 4, 10–13.
**Tests**: e2e
**Gate**: full
### T6: Health e 404 ✅
**What**: `GET /api/health` on-demand e 404 para rota inexistente.
**Where**: `src/pages/api/health.ts`
**Depends on**: T5
**Requirement**: BOOT-02, BOOT-03
**Done when**: `tests/e2e/api.spec.ts` cobre ACs 2–3.
**Tests**: e2e
**Gate**: full
### T7: Sensor de acessibilidade ✅
**What**: axe (`wcag2a`, `wcag2aa`) nos temas claro e escuro.
**Where**: `tests/e2e/a11y.spec.ts`
**Depends on**: T6
**Requirement**: BOOT-14
**Done when**: zero violações nos dois temas.
**Tests**: e2e
**Gate**: full
### T8: CI ✅
**What**: GitHub Actions rodando `scripts/verify.sh full` em push e PR para `main`.
**Where**: `.github/workflows/verify.yml`
**Depends on**: T7
**Requirement**: BOOT-19
**Done when**: o workflow existe, é YAML válido e chama o gate `full`.
**Tests**: none
**Gate**: build
