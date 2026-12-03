# Sobre Tasks

Execute com a skill `tlc-spec-driven` (ative pelo nome; se não ativar, PARE).
**Spec**: `.specs/features/sobre/spec.md` · **Design**: inline (sem `design.md`) · **Status**: Done

## Test Coverage Matrix
> Guidelines found: `rules/tests.md`, `rules/implementation.md`, `AGENTS.md`.

| Code Layer | Required Test Type | Coverage Expectation | Location Pattern | Run Command |
|---|---|---|---|---|
| Schema do conteúdo | unit | 1:1 com os ACs da tarefa | `tests/unit/*.test.ts` | `scripts/test.sh` |
| Seção montada (conteúdo, semântica, layout, a11y) | e2e | Todo AC de comportamento: sucesso + borda | `tests/e2e/*.spec.ts` | `scripts/test.sh --e2e` |

## Gate Check Commands
| Gate Level | When to Use | Command |
|---|---|---|
| Quick | Tarefas só com unit | `scripts/verify.sh quick` |
| Full | Tarefas com e2e | `scripts/verify.sh full` |

## Design inline
- `src/components/About.astro`: `section#sobre.about` com `aria-labelledby="sobre-titulo"`;
  SectionHeader (`id="sobre-titulo"`); `.intro` (bio + `ul` da formação) e `.stack` (um grupo
  por chave: `p.t-label#stack-N` + `ul[aria-labelledby]` de `li > Tag stack`).
- Espaços só por token: padding `--layout-section-padding`; cabeçalho→colunas
  `--layout-section-gap`; colunas `--space-16` (desktop) e `--space-10` (mobile); formação
  `--space-8`; grupos `--space-10`; tags `--space-2`. Coluna esquerda `35rem` (560px).
- Breakpoint `64rem` (1024px), igual ao hero.

## Execution Plan
### Phase 1: Conteúdo
```
T1 → T2 → T3 → T4
```

## Task Breakdown
### T1: Stack exige ao menos 1 grupo ✅
**What**: `sobre.stack` sem grupos falha na validação, com o caminho do campo (SOBRE-07).
**Where**: `src/lib/content.ts`, `tests/unit/content.test.ts`
**Depends on**: None
**Tests**: unit
**Gate**: quick

### T2: Seção Sobre na Home ✅
**What**: `About.astro` logo depois do hero, com SectionHeader, bio, formação, grupos de tags e âncora da nav (SOBRE-01..06, SOBRE-08, SOBRE-15..17).
**Where**: `src/components/About.astro`, `src/pages/index.astro`, `tests/e2e/sobre.spec.ts`, `tests/e2e/a11y.spec.ts`
**Depends on**: T1
**Tests**: e2e
**Gate**: full

### T3: Layout da seção ✅
**What**: Duas colunas ≥ 1024px, uma coluna abaixo, espaços do handoff, borda superior, sem rolagem horizontal em 390px (SOBRE-09..14).
**Where**: `src/components/About.astro`, `tests/e2e/sobre.spec.ts`
**Depends on**: T2
**Tests**: e2e
**Gate**: full

### T4: Correções do Verifier (iteração 1) ✅
**What**: ACs e testes para a coluna de 560px, o padding da seção e a tipografia da formação; mata os mutantes M6, M9 e M14 (SOBRE-18..20).
**Where**: `tests/e2e/sobre.spec.ts`
**Depends on**: T3
**Tests**: e2e
**Gate**: full
