# Experiência Tasks

Execute com a skill `tlc-spec-driven` (ative pelo nome; se não ativar, PARE).
**Spec**: `.specs/features/experiencia/spec.md` · **Design**: inline (sem `design.md`) · **Status**: Done

## Test Coverage Matrix
> Guidelines found: `rules/tests.md`, `rules/implementation.md`, `AGENTS.md`.

| Code Layer | Required Test Type | Coverage Expectation | Location Pattern | Run Command |
|---|---|---|---|---|
| Schema e funções puras | unit | 1:1 com os ACs da tarefa, com os casos de borda | `tests/unit/*.test.ts` | `scripts/test.sh` |
| Componentes (markup e ramos `null`) | unit | Todo ramo opcional, inclusive os que o JSON atual não tem | `tests/unit/components/*.test.ts` | `scripts/test.sh` |
| Seção montada (conteúdo, layout, a11y) | e2e | Todo AC de comportamento com o valor da spec | `tests/e2e/*.spec.ts` | `scripts/test.sh --e2e` |

## Gate Check Commands
| Gate Level | When to Use | Command |
|---|---|---|
| Quick | Tarefas só com unit | `scripts/verify.sh quick` |
| Full | Tarefas com e2e | `scripts/verify.sh full` |

## Design inline
- `src/lib/experience.ts`: `orderDeliveries` (com métrica primeiro, estável), `orderNumber`
  (posição com 2 dígitos) e `periodParts` (divide "mmm aaaa – mmm aaaa" em texto e datas
  `AAAA-MM`).
- `DeliveryItem.astro` (`li`): número (métrica ou ordem), `h4`, `dl` com rótulos de `ui.entrega`.
- `ExperienceEntry.astro` (`article`): cabeçalho (`h3`, cargo, período · modelo, contexto),
  `ul` de DeliveryItem, linha "Também".
- `Experience.astro` (`section#experiencia`): SectionHeader com descrição + um ExperienceEntry por empresa.
- Espaços só por token; larguras fixas do handoff em `rem` (320px = 20rem, 176px = 11rem, 112px = 7rem).

## Execution Plan
### Phase 1: Dados e componentes
```
T1 → T2 → T3 → T4
```
### Phase 2: Seção
```
T5 → T6 → T7 → T8 → T9
```

## Task Breakdown
### T1: Rótulos das entregas no conteúdo ✅
**What**: Bloco `ui.entrega` (`problema`, `acao`, `resultado`) no `content.json` e no schema (EXP-27).
**Where**: `src/content/content.json`, `src/lib/content.ts`
**Depends on**: None
**Tests**: unit
**Gate**: quick

### T2: Ordem, número e período ✅
**What**: Funções puras de ordem das entregas, número de ordem e datas do período (EXP-06, EXP-07, EXP-12, EXP-14).
**Where**: `src/lib/experience.ts`
**Depends on**: T1
**Tests**: unit
**Gate**: quick

### T3: DeliveryItem ✅
**What**: Entrega com métrica ou número, `h4` e `dl`, sem o par Problema quando `null` (EXP-13..17).
**Where**: `src/components/DeliveryItem.astro`
**Depends on**: T2
**Tests**: unit
**Gate**: quick

### T4: ExperienceEntry ✅
**What**: Empresa com `h3`, cargo, período · modelo com `<time>`, contexto e "Também" opcionais e lista ordenada de entregas (EXP-03..12).
**Where**: `src/components/ExperienceEntry.astro`
**Depends on**: T3
**Tests**: unit
**Gate**: quick

### T5: Seção Experiência na Home ✅
**What**: `Experience.astro` depois de Sobre, com SectionHeader e as empresas; conteúdo, hierarquia e axe na página (EXP-01..17, EXP-25, EXP-26).
**Where**: `src/components/Experience.astro`, `src/pages/index.astro`
**Depends on**: None (fase 1 concluída)
**Tests**: e2e
**Gate**: full

### T6: Layout da seção ✅
**What**: Colunas, bordas, paddings e espaços de desktop e mobile; sem rolagem horizontal (EXP-18..24).
**Where**: `src/components/Experience.astro`, `src/components/ExperienceEntry.astro`, `src/components/DeliveryItem.astro`
**Depends on**: T5
**Tests**: e2e
**Gate**: full

### T7: Correções do Verifier (iteração 1) ✅
**What**: ACs e testes para o gap de 8px do cabeçalho e a seção sem borda (mata M16 e M17); EXP-21/22 no mobile passam a medir todas as entregas (EXP-28, EXP-29).
**Where**: `tests/e2e/experiencia.spec.ts`
**Depends on**: T6
**Tests**: e2e
**Gate**: full

### T8: Correções do Verifier (iteração 2) ✅
**What**: EXP-29 testado em 390px e 1440px (mata M17b); os testes de conteúdo (EXP-01..17, EXP-25) rodam nas duas larguras e exigem visibilidade (lição L-012).
**Where**: `tests/e2e/experiencia.spec.ts`
**Depends on**: T7
**Tests**: e2e
**Gate**: full

### T9: Correção do Verifier (iteração 3, aprovada pelo dono) ✅
**What**: `toBeVisible` no `dt` do EXP-16 (mata V6) e, pela lição L-013, no h2, nos h3 e nos `<time>` (EXP-02, EXP-03, EXP-06).
**Where**: `tests/e2e/experiencia.spec.ts`
**Depends on**: T8
**Tests**: e2e
**Gate**: full
