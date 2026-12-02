# Hero Tasks

Execute com a skill `tlc-spec-driven` (ative pelo nome; se não ativar, PARE).
**Design**: `.specs/features/hero/design.md` · **Status**: Approved

## Test Coverage Matrix
> Guidelines found: `rules/tests.md`, `rules/implementation.md`, `AGENTS.md`.

| Code Layer | Required Test Type | Coverage Expectation | Location Pattern | Run Command |
|---|---|---|---|---|
| Funções e componentes (markup/props) | unit | 1:1 com os ACs da tarefa | `tests/unit/**/*.test.ts` | `scripts/test.sh` |
| Seção montada (layout, animação, a11y) | e2e | Todo AC de comportamento: sucesso + borda | `tests/e2e/*.spec.ts` | `scripts/test.sh --e2e` |

## Gate Check Commands
| Gate Level | When to Use | Command |
|---|---|---|
| Quick | Tarefas só com unit | `scripts/verify.sh quick` |
| Full | Tarefas com e2e | `scripts/verify.sh full` |

## Execution Plan
### Phase 1: Componentes
```
T1 → T2
```
### Phase 2: Seção
```
T3 → T4 → T5
```

## Task Breakdown
### T1: Photo ✅
**What**: Foto com espaço reservado 4:5 quando não há `src` (HERO-12, HERO-13).
**Where**: `src/components/Photo.astro`
**Depends on**: None
**Tests**: unit
**Gate**: quick
### T2: Metric ✅
**What**: Item de métrica com valor, descrição e fonte (HERO-08, HERO-10).
**Where**: `src/components/Metric.astro`
**Depends on**: T1
**Tests**: unit
**Gate**: quick
### T3: Hero montado ✅
**What**: `splitHeading` + `Hero.astro` na Home: Tag, h1 em 2 linhas, texto, CTAs, foto, métricas, layout desktop e mobile (HERO-01..07, HERO-09, HERO-14).
**Where**: `src/components/Hero.astro`
**Depends on**: None (fase 1 concluída)
**Tests**: e2e
**Gate**: full
### T4: Entrada em cascata ✅
**What**: Animação de entrada, reduced motion e sem JS (HERO-15..18).
**Where**: `src/components/Hero.astro`
**Depends on**: T3
**Tests**: e2e
**Gate**: full
### T5: A11y do hero ✅
**What**: Ordem de foco até os CTAs do hero e alvos ≥ 44px em `main` (HERO-11, HERO-19).
**Where**: `tests/e2e/a11y.spec.ts`
**Depends on**: T4
**Tests**: e2e
**Gate**: full
